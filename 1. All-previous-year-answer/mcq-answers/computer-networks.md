<!-- TOC START -->
**Table of Contents** — 13 subtopics · 476 questions

- [Application Layer Protocols (96)](#application-layer-protocols-96)
- [Networking Fundamentals & Terminology (82)](#networking-fundamentals--terminology-82)
  - [Core Networking Concepts & Protocols (70)](#core-networking-concepts--protocols-70)
  - [Network Types & Topology (12)](#network-types--topology-12)
- [Network Devices & Configuration (63)](#network-devices--configuration-63)
- [Subnetting & IP Addressing (52)](#subnetting--ip-addressing-52)
- [OSI & TCP-IP Model (33)](#osi--tcp-ip-model-33)
- [Wireless & Mobile Communication (30)](#wireless--mobile-communication-30)
- [Multiplexing & Data Rate (28)](#multiplexing--data-rate-28)
- [Physical Layer & Transmission Media (26)](#physical-layer--transmission-media-26)
- [Data Transmission & Modes (19)](#data-transmission--modes-19)
- [IPv6 Addressing (19)](#ipv6-addressing-19)
- [Routing Protocols (19)](#routing-protocols-19)
- [Error Detection & Correction (5)](#error-detection--correction-5)
- [Switching Techniques (4)](#switching-techniques-4)

<!-- TOC END -->

---

## Application Layer Protocols (96)

1. **What is the default port number of HTTPS?** *[Assistant Maintenance Engineer 28-11-2026], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   A) 22  
   B) 80  
   C) 443  
   D) 25

   answer: C — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 443।** Browser যখন নিরাপদভাবে (HTTPS দিয়ে) কোনো website খোলে, তখন সে server-এর 443 নম্বর port-এ যায়।

   **আগে বেসিকটা বুঝি**

   একটি server-কে একটি বড় বাড়ি ভাবুন। বাড়ির ঠিকানা হলো **IP address**: এটি দিয়ে কোন computer-এ যেতে হবে তা জানা যায়। কিন্তু সেই এক computer-এ অনেক program একসাথে চলে: কেউ web page দেয়, কেউ email নেয়। কোন program-এর কাছে যাব, সেটা বলে **port number**। Port হলো বাড়ির আলাদা আলাদা নম্বর দেওয়া দরজা।

   **HTTP** হলো web page আনা-নেওয়ার নিয়ম। আর **HTTPS** হলো সেই একই HTTP, শুধু তথ্যগুলো encrypt করে পাঠানো হয়, মানে এমনভাবে এলোমেলো করে দেওয়া হয় যেন পথে কেউ পড়তে না পারে। এই encryption-এর কাজটি করে **TLS** নামের আরেকটি protocol।

   ![একটি server-এর চারটি port দরজার মতো আঁকা; browser 443 নম্বর দরজায় HTTPS-এর কাছে যাচ্ছে](images/computer-networks-port-doors-0001.svg)
   *সবুজ দরজাটি দেখুন: `https://` লিখলেই browser 443 নম্বরে যায়।*

   **মনে রাখার সহজ উপায়**

   HTTP আর HTTPS দুটি আলাদা service, তাই দরজাও আলাদা। সাধারণ HTTP-র port 80, আর নিরাপদ HTTPS-এর port 443। আপনি `https://example.com` লিখলে port লিখতে হয় না, কারণ browser আগে থেকেই জানে যে HTTPS মানে 443।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 22 হলো SSH-এর port। এটি দিয়ে দূরের computer-এ নিরাপদে login করা হয়।
   - (B) 80 হলো সাধারণ HTTP-র port, যেখানে encryption নেই।
   - (D) 25 হলো SMTP-র port, মানে email পাঠানোর কাজে লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Port | Protocol | কাজ |
   |---|---|---|
   | 20 / 21 | FTP | File পাঠানো (20 = data, 21 = control) |
   | 22 / 23 | SSH / Telnet | দূর থেকে login (SSH নিরাপদ, Telnet নয়) |
   | 25 | SMTP | Email পাঠানো |
   | 53 | DNS | নাম থেকে IP address বের করা |
   | 67 / 68 | DHCP | নিজে থেকে IP দেওয়া (67 server, 68 client) |
   | 80 / 443 | HTTP / HTTPS | Web page (443 নিরাপদ) |
   | 110 / 143 | POP3 / IMAP | Email নামানো বা পড়া |

   - 0 থেকে 1023 পর্যন্ত port-গুলোকে **well-known port** বলে।
   - নিরাপদ version-এর port সাধারণত আলাদা: POP3S 995, IMAPS 993, LDAPS 636।

   </blockquote>
   </details>

2. **Which protocol automatically assigns IP addresses to network devices?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) DHCP  
   C) SMTP  
   D) FTP

   answer: B — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) DHCP।** কোনো device network-এ যুক্ত হলে DHCP নিজে থেকেই তাকে একটি IP address দিয়ে দেয়।

   **আগে বেসিকটা বুঝি**

   Network-এ কথা বলতে হলে প্রতিটি device-এর একটি ঠিকানা লাগে, এর নাম **IP address**। অফিসে 200টি computer থাকলে প্রতিটিতে হাতে IP বসানো কষ্টের কাজ, আর ভুলে দুটিতে একই IP বসে গেলে গোলমাল হয়।

   এই কাজটি যে protocol নিজে থেকে করে দেয় তার নাম **DHCP** (Dynamic Host Configuration Protocol)। একটি DHCP server-এর কাছে খালি IP-র একটি তালিকা থাকে, একে **pool** বলে। নতুন device এলে server সেখান থেকে একটি IP কিছু সময়ের জন্য ধার দেয়। এই ধার দেওয়াকে **lease** বলে।

   **এবার প্রশ্নটা সমাধান করি**

   Device আর server-এর মধ্যে চারটি বার্তা চলে। চারটির প্রথম অক্ষর মিলে হয় **DORA**।

   ![DHCP-র চারটি বার্তা: client DISCOVER পাঠায়, server OFFER দেয়, client REQUEST পাঠায়, server ACKNOWLEDGE দেয়](images/computer-networks-dhcp-dora-0002.svg)
   *উপর থেকে নিচে পড়ুন: কমলা তীর client-এর কথা, নীল তীর server-এর কথা।*

   - ধাপ ১, **Discover**: নতুন device সবাইকে ডেকে বলে, "কোনো DHCP server আছেন?"
   - ধাপ ২, **Offer**: server একটি খালি IP দিতে চায়।
   - ধাপ ৩, **Request**: device বলে, "এই IP-টাই নেব।"
   - ধাপ ৪, **Acknowledge**: server রাজি হয়, আর lease শুরু হয়।

   প্রশ্নে "automatically assigns IP addresses" বলা আছে, আর ঠিক এটাই DHCP-র কাজ।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) DNS নাম থেকে IP address খুঁজে দেয়, যেমন `www.google.com`-এর IP কত। এটি device-কে নতুন IP দেয় না।
   - (C) SMTP email পাঠায়।
   - (D) FTP file আদান-প্রদান করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - DHCP একটি Application Layer protocol, চলে **UDP** দিয়ে: server port **67**, client port **68**।
   - DHCP শুধু IP দেয় না; subnet mask, default gateway, DNS server-এর ঠিকানা আর lease time-ও দেয়।
   - অন্য subnet-এর DHCP server-এর কাছে বার্তা পৌঁছে দেয় **DHCP relay agent**।
   - হাতে বসানো IP = **static**, DHCP থেকে পাওয়া IP = **dynamic**।

   </blockquote>
   </details>

3. **Which protocol translates domain names into IP addresses?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) DNS  
   C) SNMP  
   D) SSH

   answer: B — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) DNS।** DNS একটি website-এর নামকে তার IP address-এ বদলে দেয়।

   **আগে বেসিকটা বুঝি**

   মানুষ মনে রাখে নাম, যেমন `www.google.com`। এই নামকে **domain name** বলে। কিন্তু computer একে অন্যকে খুঁজে পায় সংখ্যার ঠিকানা দিয়ে, অর্থাৎ **IP address** দিয়ে।

   তাই মাঝখানে একজন দরকার, যে নাম শুনে নম্বর বলে দেবে। Phone-এর contact list যেমন নাম দেখে নম্বর বের করে, **DNS** (Domain Name System) Internet-এর জন্য সেই কাজটি করে।

   **এবার প্রশ্নটা সমাধান করি**

   Browser-এ `www.example.com` লিখলে যা হয়:

   ![PC থেকে DNS resolver, সেখান থেকে root, TLD ও authoritative server, শেষে IP ফেরত আসে](images/computer-networks-dns-lookup-0003.svg)
   *1 থেকে 5 নম্বর তীর ধরে দেখুন (IP-টি উদাহরণ)। সবুজ ঘরের server-এর কাছেই আসল উত্তর থাকে।*

   - ধাপ ১: PC আগে নিজের **cache** দেখে, মানে আগে পাওয়া উত্তর জমা আছে কি না। না থাকলে **DNS resolver**-কে জিজ্ঞেস করে।
   - ধাপ ২: Resolver যায় **root server**-এর কাছে। সে বলে দেয় `.com`-এর দায়িত্বে কে।
   - ধাপ ৩: তারপর **TLD server** (`.com`-এর server) বলে দেয় `example.com`-এর তথ্য কার কাছে।
   - ধাপ ৪: শেষে **authoritative server** আসল IP address দেয়।
   - ধাপ ৫: Resolver সেই IP আপনার PC-কে জানায়, আর browser site-টি খোলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) FTP এক computer থেকে আরেক computer-এ file আনা-নেওয়া করে।
   - (C) SNMP router, switch এসব device-এর অবস্থা নজরে রাখে।
   - (D) SSH দূরের computer-এ encrypted login দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - DNS-এর port **53**। সাধারণ প্রশ্ন যায় UDP-তে; zone transfer আর বড় উত্তর যায় TCP-তে।
   - খোঁজার ক্রম: Root → TLD → Authoritative।
   - নাম → IP হলো **forward lookup**, IP → নাম হলো **reverse lookup** (PTR record)।
   - Record: **A** = IPv4, **AAAA** = IPv6, **MX** = mail server, **CNAME** = অন্য নাম (alias), **NS** = name server।

   </blockquote>
   </details>

4. **Which protocol is commonly used to securely access and manage a remote Linux server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Telnet  
   B) FTP  
   C) SSH  
   D) HTTP

   answer: C — SSH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) SSH।** SSH দিয়ে দূরের Linux server-এ login করা যায়, আর পথে কেউ password বা command পড়তে পারে না।

   **আগে বেসিকটা বুঝি**

   **Remote server** মানে এমন একটি computer, যা আপনার সামনে নেই, হয়তো অন্য শহরে। Admin নিজের PC থেকে network দিয়ে সেখানে ঢুকে command চালান। এজন্য এমন একটি protocol লাগে, যা দূরের computer-এর command line আপনার পর্দায় এনে দেয়।

   সমস্যা হলো, আপনার লেখা password network-এর অনেক device পার হয়ে যায়। খোলা অবস্থায় গেলে মাঝপথে কেউ পড়ে ফেলতে পারে। তাই লেখাটা **encrypt** করতে হয়, মানে এমনভাবে বদলে দিতে হয় যেন শুধু আসল প্রাপক বুঝতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   ![Telnet-এ password খোলা অবস্থায় যায়, SSH-এ encrypt হয়ে যায়](images/computer-networks-telnet-vs-ssh-0004.svg)
   *মাঝের দুটি ঘর তুলনা করুন: লাল ঘরে password পড়া যায়, সবুজ ঘরে যায় না।*

   - ধাপ ১: প্রশ্নে দুটি শর্ত আছে: remote Linux server **manage** করা, এবং **securely** করা।
   - ধাপ ২: দূর থেকে command চালাতে দেয় Telnet আর SSH, দুটোই।
   - ধাপ ৩: কিন্তু Telnet সব খোলা লেখায় পাঠায়। SSH (Secure Shell) পুরো session encrypt করে। তাই দুটি শর্তই মেলে শুধু **SSH**-এর সাথে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Telnet-ও remote login দেয়, কিন্তু password পর্যন্ত plain text-এ যায়, তাই secure নয়।
   - (B) FTP শুধু file আদান-প্রদান করে, command চালাতে দেয় না। এটিও encrypted নয়।
   - (D) HTTP web page আনে, server manage করার terminal দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - SSH = TCP port **22**, encrypted। Telnet = TCP port **23**, encrypted নয়।
   - SSH-এ password ছাড়াও **key pair** (একটি public key, একটি private key) দিয়ে login করা যায়।
   - **SFTP** ও **SCP** SSH-এর উপর দিয়ে file পাঠায়, তাই এদেরও port 22।
   - Windows-এর ছবিসহ remote desktop হলো **RDP**, port 3389।

   </blockquote>
   </details>

5. **Which protocol is used to retrieve email from a mail server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) POP3  
   C) ARP  
   D) DHCP

   answer: B — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) POP3।** Mail server-এ জমে থাকা email নিজের computer-এ নামিয়ে আনে POP3।

   **আগে বেসিকটা বুঝি**

   কেউ আপনাকে email পাঠালে সেটি সরাসরি আপনার PC-তে আসে না। আগে জমা হয় একটি **mail server**-এ, অনেকটা post office-এর মতো। পরে আপনি সেখান থেকে নিজের mail নিয়ে আসেন। তাই email-এ দুই রকম কাজ আছে:

   - **পাঠানো** (push): mail সামনে ঠেলে দেওয়া। করে **SMTP**।
   - **নামানো** (pull): server থেকে নিজের কাছে টেনে আনা। করে **POP3** বা **IMAP**।

   ![Email-এর পথ: sender থেকে দুটি mail server হয়ে receiver; প্রথম দুই ধাপে SMTP, শেষ ধাপে POP3 বা IMAP](images/computer-networks-email-path-0005.svg)
   *শেষের সবুজ তীরটি দেখুন: server থেকে mail নামানোর কাজটি POP3 / IMAP-এর।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "**retrieve** email from a mail server"। Retrieve মানে তুলে আনা, অর্থাৎ pull।
   - ধাপ ২: Pull করার protocol দুটি, POP3 আর IMAP।
   - ধাপ ৩: অপশনে IMAP নেই, আছে **POP3** (Post Office Protocol version 3)। নামের "Post Office" থেকেই মনে রাখা যায়: post office থেকে নিজের চিঠি তুলে আনা।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) SMTP email পাঠায়, server থেকে নামায় না। সবচেয়ে বেশি ভুল হয় এখানেই।
   - (C) ARP একই network-এর ভেতরে IP address থেকে MAC address (hardware-এর ঠিকানা) বের করে।
   - (D) DHCP device-কে নিজে থেকে IP address দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কাজ | Port | নিরাপদ port |
   |---|---|---|---|
   | SMTP | পাঠানো | 25 / 587 | 465 |
   | POP3 | নামানো, সাধারণত পরে server থেকে মুছে যায় | 110 | 995 |
   | IMAP | server-এ রেখেই পড়া, অনেক device-এ একই inbox | 143 | 993 |

   - তিনটিই TCP-র উপর চলে, আর তিনটিই Application Layer-এর protocol।

   </blockquote>
   </details>

6. **Which port is used by DNS by default?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 25  
   B) 80  
   C) 53  
   D) 110

   answer: C — 53  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 53।** DNS server সবসময় 53 নম্বর port-এ প্রশ্নের অপেক্ষায় থাকে।

   **আগে বেসিকটা বুঝি**

   **DNS** (Domain Name System) হলো Internet-এর নামের খাতা। আপনি `www.example.com` লিখলে সে বলে দেয় এই নামের IP address কত।

   **Port** হলো computer-এর ভেতরের একটি নম্বর দেওয়া দরজা। এই নম্বর দেখে computer বোঝে, আসা তথ্য কোন program পাবে। DNS-এর জন্য ঠিক করা দরজা 53।

   **মনে রাখার সহজ উপায়**

   DNS একই port 53-তে দুইভাবে কথা বলে:

   - **UDP 53**: রোজকার ছোট প্রশ্ন, যেমন "এই নামের IP কত?"। UDP আগে connection তৈরি করে না, তাই খুব দ্রুত।
   - **TCP 53**: উত্তর যখন অনেক বড়, অথবা যখন এক DNS server থেকে আরেকটিতে পুরো তালিকা copy করা হয়। এই copy করাকে **zone transfer** বলে। এখানে কিছু হারালে চলবে না, তাই নির্ভরযোগ্য TCP লাগে।

   মনে রাখুন: ছোট প্রশ্ন UDP, বড় কাজ TCP, দরজা একটাই: 53।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 25 হলো SMTP, email পাঠায়।
   - (B) 80 হলো HTTP, সাধারণ web page আনে।
   - (D) 110 হলো POP3, server থেকে email নামায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - DNS = 53, UDP ও TCP দুটোই। এই "দুটোই" কথাটি প্রায়ই প্রশ্নে আসে।
   - UDP-র অন্য পরিচিত port: DHCP 67/68, TFTP 69, NTP 123, SNMP 161/162।
   - TCP-র পরিচিত port: FTP 20/21, SSH 22, Telnet 23, SMTP 25, HTTP 80, HTTPS 443।

   </blockquote>
   </details>

7. **Which protocol is commonly used to synchronize network device clocks?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) LDAP  
   C) NTP  
   D) TFTP

   answer: C — NTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) NTP।** Network-এর সব device-এর ঘড়ি একই সময়ে মিলিয়ে রাখে NTP।

   **আগে বেসিকটা বুঝি**

   প্রতিটি router, switch আর server-এর ভেতরে একটি ঘড়ি থাকে। নিজের মতো চললে ঘড়িগুলো আস্তে আস্তে এগিয়ে বা পিছিয়ে যায়। তাতে সমস্যা হয়:

   - দুটি device-এর **log** (কখন কী ঘটল তার খাতা) মেলানো যায় না।
   - **Kerberos** নামের login ব্যবস্থায় ঘড়ির পার্থক্য সাধারণত 5 মিনিটের বেশি হলে login বাতিল হয়।

   তাই সবাইকে একটি ভালো ঘড়ির সাথে মিলতে হয়। সেই মেলানোর নিয়মই **NTP** (Network Time Protocol)।

   **এবার প্রশ্নটা সমাধান করি**

   NTP-তে সময় উপর থেকে নিচে ধাপে ধাপে নামে। প্রতিটি ধাপের নাম **stratum**।

   ![NTP-র ধাপ: উপরে stratum 0 atomic clock বা GPS, তার নিচে stratum 1, stratum 2 ও সাধারণ device](images/computer-networks-ntp-strata-0007.svg)
   *উপর থেকে নিচে দেখুন: আসল ঘড়ি থেকে যত দূরে, stratum-এর সংখ্যা তত বড়।*

   - ধাপ ১: একটি device NTP server-কে জিজ্ঞেস করে, "এখন কয়টা বাজে?"
   - ধাপ ২: উত্তর আসতে পথে যতটুকু দেরি হলো, সেটা সে হিসাব করে নেয়।
   - ধাপ ৩: তারপর নিজের ঘড়ি ঠিক করে।

   প্রশ্নের "synchronize clocks" মানে ঠিক এই কাজ, আর নামের মাঝেই আছে **Time**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) SMTP email পাঠায়।
   - (B) LDAP user account-এর মতো তথ্যের central তালিকা থেকে তথ্য পড়ে।
   - (D) TFTP খুব সরল একটি file transfer protocol। নামের T এখানে "Trivial", "Time" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - NTP = **UDP port 123**, Application Layer।
   - Stratum 0 = আসল ঘড়ি (atomic clock, GPS)। Stratum 1 = এর সাথে সরাসরি যুক্ত server।
   - Stratum বলে আসল ঘড়ি থেকে কত ধাপ দূরে।
   - TFTP = UDP port 69। NTP-র সাথে গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>

8. **Which protocol provides directory access and is commonly used with centralized authentication services?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DHCP  
   B) DNS  
   C) LDAP  
   D) SMTP

   answer: C — LDAP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) LDAP।** সব user-এর তথ্য এক জায়গায় রেখে সেখান থেকে তথ্য খোঁজা আর login যাচাই করার protocol হলো LDAP।

   **আগে বেসিকটা বুঝি**

   - **Directory**: এখানে directory মানে folder নয়। এটি একটি central তালিকা, যেখানে অফিসের সব user, group আর computer-এর তথ্য থাকে। উদাহরণ: Microsoft Active Directory, OpenLDAP।
   - **Authentication**: আপনি সত্যিই সেই লোক কি না, তা যাচাই করা, যেমন password মিলিয়ে দেখা।
   - **Centralized authentication**: প্রতিটি system-এ আলাদা account না রেখে সবাই এক জায়গা থেকে যাচাই করে।

   **এবার প্রশ্নটা সমাধান করি**

   ![PC, email system ও web app তিনটিই LDAP দিয়ে একই directory server-কে password যাচাই করতে বলছে](images/computer-networks-ldap-central-login-0008.svg)
   *তিনটি তীরই এক জায়গায় গেছে: account একটাই, ব্যবহার হয় সবখানে।*

   - ধাপ ১: একজন কর্মী PC, email বা web app-এ নিজের username ও password দেন।
   - ধাপ ২: সেই system directory server-কে LDAP দিয়ে জিজ্ঞেস করে, "এটা ঠিক আছে?" LDAP-তে এই যাচাইয়ের ধাপের নাম **bind**।
   - ধাপ ৩: Server হ্যাঁ বা না বলে। তাই এক account দিয়েই সবখানে ঢোকা যায়।

   প্রশ্নে "directory access" কথাটাই আছে, আর LDAP-এর পুরো নাম Lightweight **Directory Access** Protocol।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) DHCP device-কে নিজে থেকে IP address দেয়।
   - (B) DNS নাম থেকে IP address বের করে। এতে login যাচাই হয় না।
   - (D) SMTP email পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - LDAP port **389**; TLS দিয়ে নিরাপদ করা **LDAPS** port **636**।
   - প্রতিটি entry-র একটি আলাদা পুরো নাম থাকে, একে **Distinguished Name (DN)** বলে। যেমন `cn=Rahim,ou=IT,dc=bank,dc=com`।
   - `cn` = common name, `ou` = organizational unit, `dc` = domain component।
   - Active Directory-তে ticket দিয়ে login করায় **Kerberos**, port 88।
   - Network device-এর central login-এ **RADIUS** ও **TACACS+**-ও ব্যবহার হয়।

   </blockquote>
   </details>

9. **Which protocol is commonly used to send email between mail servers?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 767]*  
   (a) SMTP  
   (b) FTP  
   (c) SNMP  
   (d) DHCP

   answer: a — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) SMTP।** এক mail server থেকে আরেক mail server-এ email পৌঁছে দেয় SMTP।

   **আগে বেসিকটা বুঝি**

   ধরুন আপনার mail আছে এক অফিসের server-এ, আর বন্ধুর mail অন্য অফিসের server-এ। আপনি "Send" চাপলে চিঠিটি তিন ধাপে যায়:

   ![Email-এর পথ: sender থেকে sender-এর mail server, সেখান থেকে receiver-এর mail server, শেষে receiver](images/computer-networks-email-path-0005.svg)
   *মাঝের তীরটি দেখুন: দুটি mail server-এর মাঝখানে SMTP।*

   - Outlook-এর মতো যে program-এ আপনি email লেখেন, তাকে **user agent** বলে।
   - Server-এর যে অংশ চিঠি এগিয়ে দেয়, তাকে **MTA** (Message Transfer Agent) বলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "**send** email" এবং "**between mail servers**"। মানে মাঝের তীরটি।
   - ধাপ ২: SMTP (Simple Mail Transfer Protocol) একটি **push** protocol, সে শুধু mail সামনে ঠেলে দেয়। তাই আপনার PC থেকে server-এ, আর server থেকে server-এ, দুই জায়গাতেই SMTP চলে।
   - ধাপ ৩: বন্ধু যখন নিজের server থেকে mail নামাবেন, তখন লাগবে POP3 বা IMAP।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) FTP file আদান-প্রদান করে, email নয়।
   - (c) SNMP router, switch-এর অবস্থা নজরে রাখে। নামটি SMTP-র মতো দেখতে, তাই সাবধান।
   - (d) DHCP নিজে থেকে IP address দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - পাঠানো = SMTP; নামানো = POP3; server-এ রেখে পড়া = IMAP।
   - SMTP port: **25** (server থেকে server), **587** (client থেকে server), **465** (শুরু থেকেই TLS দিয়ে)।
   - SMTP চলে **TCP**-র উপর।
   - কোন server একটি domain-এর mail নেয়, তা বলে DNS-এর **MX record**।
   - **MIME** থাকায় email-এ ছবি, attachment ও বাংলা লেখা পাঠানো যায়।

   </blockquote>
   </details>

10. **What is the default port number for HTTPS?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 767], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 870]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 443।** HTTPS-এর জন্য ঠিক করা port হলো 443।

   **আগে বেসিকটা বুঝি**

   `https://example.com` লেখার সময় দুটি জিনিস লাগে:

   - **IP address** বলে কোন computer-এ যাব।
   - **Port number** বলে সেই computer-এর কোন program-এর কাছে যাব।

   দুটি একসাথে লিখলে হয় `192.168.1.10:443`। এর মানে "192.168.1.10 computer-এর HTTPS service"। IP আর port-এর এই জোড়াকে **socket** বলে।

   **HTTPS** মানে HyperText Transfer Protocol Secure। এটি সাধারণ HTTP-ই, তবে **TLS** দিয়ে encrypt করা। তাই password বা card-এর নম্বর পথে কেউ পড়তে পারে না।

   **মনে রাখার সহজ উপায়**

   - ধাপ ১: নামের শেষে **S** আছে কি না দেখুন। S মানে Secure।
   - ধাপ ২: S না থাকলে port 80, S থাকলে port **443**।

   অপশনে 80 আর 443 দুটোই থাকে, যেন S খেয়াল না করলে ভুল হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 21 হলো FTP-র control port, যেখানে file আদান-প্রদানের command যায়।
   - (b) 25 হলো SMTP, email পাঠায়।
   - (c) 80 হলো সাধারণ HTTP। এখানে encryption নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP = **80**, HTTPS = **443**, দুটিই TCP।
   - FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, POP3 110, IMAP 143।
   - Socket = IP address + port number।
   - Port number 16 bit-এর, তাই মান 0 থেকে 65535 পর্যন্ত হতে পারে।

   </blockquote>
   </details>

11. **Which HTTP method is commonly used to retrieve a resource from a server?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 768]*  
   (a) GET  
   (b) POST  
   (c) DELETE  
   (d) PATCH

   answer: a — GET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) GET।** Server থেকে কোনো page, ছবি বা তথ্য চেয়ে আনার জন্য GET ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   Browser আর web server কথা বলে **HTTP** নিয়মে। Browser একটি **request** (অনুরোধ) পাঠায়, server একটি **response** (উত্তর) দেয়। Server-এ থাকা page, ছবি বা তথ্যকে বলে **resource**।

   প্রতিটি request-এর শুরুতে একটি শব্দ থাকে, যা বলে আপনি কী করতে চান। এই শব্দটিই **method**।

   ![Browser GET request পাঠাচ্ছে, server 200 OK সহ page ফেরত দিচ্ছে](images/computer-networks-http-get-0011.svg)
   *কমলা তীরের প্রথম শব্দটি দেখুন: GET মানে "এটা আমাকে দিন"।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**retrieve** a resource" আছে, মানে শুধু নিয়ে আসা, কিছু বদলানো নয়।
   - ধাপ ২: GET শুধু পড়ে, server-এর কিছু বদলানোর জন্য নয়। তাই একে **safe** method বলে।
   - ধাপ ৩: অপশনের বাকি তিনটি server-এর তথ্যে বদল আনে। তাই উত্তর GET।

   GET-এর তথ্য URL-এর ভেতরেই থাকে, যেমন `/search?q=dhcp`। তাই এমন link bookmark করে রাখা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) POST server-এ তথ্য পাঠায়, যেমন form জমা দিয়ে নতুন কিছু তৈরি করা।
   - (c) DELETE একটি resource মুছে দেয়।
   - (d) PATCH আগের resource-এর কিছু অংশ বদলায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Method | কাজ | Safe? | Idempotent? |
   |---|---|---|---|
   | GET | পড়া | হ্যাঁ | হ্যাঁ |
   | HEAD | GET-এর মতো, শুধু header আসে | হ্যাঁ | হ্যাঁ |
   | POST | নতুন তৈরি | না | না |
   | PUT | পুরোটা বদলে দেওয়া | না | হ্যাঁ |
   | PATCH | কিছু অংশ বদলানো | না | নিশ্চয়তা নেই |
   | DELETE | মুছে ফেলা | না | হ্যাঁ |

   - **Idempotent** মানে একই request বারবার পাঠালেও ফল একবার পাঠানোর মতোই থাকে।
   - Status code: 200 = ঠিক আছে, 201 = তৈরি হয়েছে, 404 = পাওয়া যায়নি, 500 = server-এর ভেতরে সমস্যা।

   </blockquote>
   </details>

12. **Which protocol resolves domain names to IP addresses?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) DHCP  
   (b) DNS  
   (c) ARP  
   (d) NAT

   answer: b — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DNS।** Domain name দিলে DNS তার IP address খুঁজে বের করে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Domain name** হলো মানুষের মনে রাখার মতো নাম, যেমন `www.bb.org.bd`।
   - **IP address** হলো computer-এর বোঝার মতো ঠিকানা, যেমন `203.0.113.10`।
   - **Resolve** করা মানে একটি থেকে অন্যটি খুঁজে বের করা।

   এই খোঁজার কাজটি করে **DNS** (Domain Name System)।

   **এবার প্রশ্নটা সমাধান করি**

   `www.bb.org.bd` খুঁজতে গেলে কাজটি নামের ডান দিক থেকে শুরু হয়:

   ![PC থেকে DNS resolver, তারপর root, TLD ও authoritative server হয়ে IP ফেরত আসা](images/computer-networks-dns-lookup-0003.svg)
   *ছবিতে উদাহরণ `.com`-এর; `.bd`-এর বেলায়ও ধাপগুলো একই রকম।*

   - ধাপ ১: PC নামটি দেয় **DNS resolver**-কে, যে আপনার হয়ে খোঁজ করে।
   - ধাপ ২: **Root server** জানায় `.bd` কে দেখে।
   - ধাপ ৩: `.bd`-এর **TLD server** পরের ঠিকানা জানায়।
   - ধাপ ৪: ওই domain-এর **authoritative server** আসল IP দেয়।

   উত্তরটি কিছু সময় **cache**-এ জমা থাকে, তাই পরের বার খোঁজা আরও দ্রুত হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DHCP device-কে তার নিজের IP দেয়, অন্যের নাম থেকে IP খোঁজে না।
   - (c) ARP-ও ঠিকানা বদলায়, তবে IP address থেকে MAC address-এ (network card-এর ঠিকানায়)।
   - (d) NAT router-এ private IP-কে public IP-তে বদলায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কী থেকে | কী পাওয়া যায় |
   |---|---|---|
   | DNS | domain name | IP address |
   | ARP | IP address | MAC address |
   | RARP | MAC address | IP address |
   | NAT | private IP | public IP |

   - DNS port 53, UDP ও TCP দুটোই।
   - DNS পরীক্ষা করার command: `nslookup` ও `dig`।

   </blockquote>
   </details>

13. **Which server is used to map ip address dynamically while connecting to the internet?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) DNS  
    খ) Proxy  
    গ) DHCP  
    ঘ) All of the above

   answer: গ — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) DHCP।** Internet বা network-এ যুক্ত হওয়ার সময় DHCP server নিজে থেকেই device-কে একটি IP address দেয়।

   **আগে বেসিকটা বুঝি**

   IP address দুইভাবে পাওয়া যায়:

   - **Static**: কেউ হাতে বসিয়ে দেয়, আর সেটি একই থাকে।
   - **Dynamic**: যুক্ত হওয়ার সময় একটি server দেয়, পরে বদলেও যেতে পারে।

   প্রশ্নের "map ip address **dynamically**" মানে দ্বিতীয়টি। যে server এই কাজ করে সেটি **DHCP server** (Dynamic Host Configuration Protocol)। নামের প্রথম শব্দটিই Dynamic।

   **এবার প্রশ্নটা সমাধান করি**

   বাসার Wi-Fi দিয়ে ভাবুন, কারণ router-এর ভেতরেই সাধারণত একটি DHCP server থাকে:

   - ধাপ ১: আপনার phone Wi-Fi-তে যুক্ত হয়। তখন তার কোনো IP নেই।
   - ধাপ ২: DHCP server নিজের খালি IP-র তালিকা (**pool**) থেকে একটি তুলে দেয়।
   - ধাপ ৩: IP-টি দেওয়া হয় নির্দিষ্ট সময়ের জন্য। একে **lease** বলে।
   - ধাপ ৪: Lease শেষ হলে IP-টি আবার pool-এ ফেরে, অন্য device সেটি পেতে পারে।

   এজন্যই phone-এ কখনো হাতে IP লিখতে হয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) DNS নাম থেকে IP খুঁজে দেয়। কোনো device-কে IP বরাদ্দ করে না।
   - (খ) Proxy মাঝখানে থেকে client-এর হয়ে web request পাঠায়। এটি cache রাখা, site আটকানো বা client-কে আড়াল করার কাজে লাগে।
   - (ঘ) শুধু DHCP-ই এই কাজ করে, তাই "All of the above" ঠিক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - চার ধাপ: Discover → Offer → Request → Acknowledge (**DORA**)।
   - UDP port: server 67, client 68।
   - DHCP server সাড়া না দিলে Windows নিজেই `169.254.x.x` ঠিকানা নেয়। এর নাম **APIPA**।
   - DHCP তৈরি হয়েছে পুরোনো **BOOTP**-র উপর ভিত্তি করে।

   </blockquote>
   </details>

14. **Which protocol is primarily used to browse websites?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) FTP  
    খ) HTTP  
    গ) SMTP  
    ঘ) POP3

   answer: খ — HTTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) HTTP।** Browser আর web server-এর মধ্যে web page আনা-নেওয়ার নিয়ম হলো HTTP।

   **আগে বেসিকটা বুঝি**

   **Protocol** মানে দুটি computer-এর কথা বলার ঠিক করা নিয়ম। কাজ আলাদা হলে protocol-ও আলাদা: file-এর জন্য একটি, email-এর জন্য আরেকটি, website-এর জন্য আরেকটি।

   Website দেখার program হলো **browser** (Chrome, Firefox)। আর page যেখানে জমা থাকে সেটি **web server**। এই দুজনের কথা বলার নিয়ম **HTTP** (HyperText Transfer Protocol)। **Hypertext** মানে এমন লেখা, যার মধ্যে অন্য page-এ যাওয়ার link থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   ![Browser server-কে GET request পাঠায়, server 200 OK সহ page পাঠায়](images/computer-networks-http-get-0011.svg)
   *কমলা তীর হলো চাওয়া (request), সবুজ তীর হলো পাওয়া (response)।*

   - ধাপ ১: আপনি একটি site-এর ঠিকানা লেখেন।
   - ধাপ ২: Browser HTTP দিয়ে বলে, "`/index.html` page-টি দিন"।
   - ধাপ ৩: Server page-টি পাঠায়, browser সেটি পর্দায় দেখায়।

   এখন বেশিরভাগ site HTTPS ব্যবহার করে। সেটিও HTTP-ই, শুধু encrypt করা।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) FTP file upload ও download করার জন্য।
   - (গ) SMTP email পাঠানোর জন্য।
   - (ঘ) POP3 mail server থেকে email নামানোর জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP port 80, HTTPS port 443।
   - HTTP **stateless**: server আগের request মনে রাখে না। মনে রাখানোর জন্য **cookie** লাগে।
   - HTTP, HTML, URL তৈরি করেছেন **Tim Berners-Lee**, CERN-এ।
   - HTML হলো page লেখার ভাষা, আর HTTP হলো সেই page বয়ে আনার protocol।

   </blockquote>
   </details>

15. **Which protocol is used by network management applications to query and collect monitoring data from routers, switches, and servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) SMTP  
   (b) SNMP  
   (c) NTP  
   (d) TFTP

   answer: b — SNMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SNMP।** Router, switch আর server-এর অবস্থা জেনে নজরদারির তথ্য জোগাড় করে SNMP।

   **আগে বেসিকটা বুঝি**

   একটি ব্যাংকে শত শত router আর switch থাকতে পারে। কোনটির CPU বেশি চাপে, কোনটির সংযোগ কেটে গেছে, তা একটি একটি করে গিয়ে দেখা যায় না। তাই এক জায়গায় বসে সবার খবর নেওয়ার জন্য **SNMP** (Simple Network Management Protocol) আছে। এর তিনটি অংশ:

   - **Manager** (বা NMS): নজরদারির software, যে প্রশ্ন করে।
   - **Agent**: প্রতিটি device-এ থাকা ছোট program, যে উত্তর দেয়।
   - **MIB**: ওই device-এ কোন কোন তথ্য আছে তার সাজানো তালিকা। প্রতিটি তথ্যের আলাদা নম্বর হলো **OID**।

   ![SNMP manager router, switch ও server-এর agent-কে Get পাঠায়; server-এর agent নিজে থেকে Trap পাঠায়](images/computer-networks-snmp-manager-agents-0015.svg)
   *কালো তীরে manager জিজ্ঞেস করে। লাল দাগকাটা তীরে agent নিজে থেকেই বিপদের খবর দেয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের "network management applications" মানে SNMP manager।
   - ধাপ ২: "query" মানে manager-এর **GetRequest**: "তোমার CPU কত?"
   - ধাপ ৩: "collect monitoring data" মানে agent-এর দেওয়া উত্তর।

   আর হঠাৎ কিছু নষ্ট হলে agent প্রশ্নের অপেক্ষা না করে **Trap** পাঠায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SMTP email পাঠায়। নামে মিল আছে, তাই অক্ষরগুলো খেয়াল করুন: s**N**mp = Network, s**MT**p = Mail Transfer।
   - (c) NTP device-এর ঘড়ি মেলায়।
   - (d) TFTP খুব সরল file transfer protocol।

   **পরীক্ষার জন্য মনে রাখুন**

   - SNMP চলে **UDP**-তে: প্রশ্ন-উত্তর port **161**, Trap port **162**।
   - v1 ও v2c-তে password-এর মতো একটি খোলা লেখা থাকে, একে **community string** বলে।
   - **SNMPv3**-তে যোগ হয়েছে authentication ও encryption।
   - বার্তা: GetRequest, GetNextRequest, GetBulkRequest, SetRequest, Response, Trap, InformRequest।

   </blockquote>
   </details>

16. **What is the standard port number used by Secure Shell (SSH) for encrypted remote access?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Port 20  
   (b) Port 22  
   (c) Port 25  
   (d) Port 443

   answer: b — Port 22  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Port 22।** SSH server সাধারণত 22 নম্বর port-এ অপেক্ষা করে।

   **আগে বেসিকটা বুঝি**

   **SSH** (Secure Shell) দিয়ে আপনি নিজের PC থেকে দূরের একটি computer-এ ঢুকে command চালাতে পারেন। যা কিছু পাঠান সব **encrypt** হয়ে যায়, মানে পথে কেউ দেখলেও বুঝতে পারে না।

   দূরের computer-এ অনেক service চলে, তাই বলতে হয় কোনটির কাছে যাচ্ছি। সেই নম্বরই **port**। SSH-এর জন্য ঠিক করা আছে **TCP port 22**।

   **মনে রাখার সহজ উপায়**

   পাশাপাশি কয়েকটি port এভাবে সাজানো:

   | Port | কে | মনে রাখার সূত্র |
   |---|---|---|
   | 20, 21 | FTP | file-এর জোড়া দরজা |
   | **22** | **SSH** | নিরাপদ login |
   | 23 | Telnet | SSH-এর পাশের পুরোনো, অনিরাপদ login |
   | 25 | SMTP | চিঠি পাঠানো |

   SSH আর Telnet একই ধরনের কাজ করে, নম্বরও পাশাপাশি: 22 আর 23।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Port 20 হলো FTP-র data port, এ পথে আসল file যায়।
   - (c) Port 25 হলো SMTP, email পাঠায়।
   - (d) Port 443 হলো HTTPS। এটিও encrypted, কিন্তু web page-এর জন্য, remote login-এর জন্য নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SFTP ও SCP চলে SSH-এর উপর দিয়ে, তাই এদেরও port 22।
   - Admin চাইলে SSH-এর port বদলাতে পারেন; 22 হলো **default**।
   - RDP (Windows Remote Desktop) = port 3389।

   </blockquote>
   </details>

17. **What is the full form of DHCP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 797]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Digital Host Configuration Protocol  
   (c) Dynamic Hardware Communication Protocol  
   (d) Data Host Communication Process

   answer: a — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Dynamic Host Configuration Protocol।** DHCP-র চারটি অক্ষর এই চারটি শব্দের প্রথম অক্ষর।

   **আগে বেসিকটা বুঝি**

   DHCP হলো সেই ব্যবস্থা, যার কারণে Wi-Fi-তে যুক্ত হলেই phone নিজে থেকে একটি **IP address** (network-এর ঠিকানা) পেয়ে যায়। প্রতিটি শব্দ এই কাজের একটি অংশ বলে:

   | শব্দ | সহজ অর্থ |
   |---|---|
   | **D**ynamic | ঠিকানা নিজে থেকে দেওয়া হয়, পরে বদলাতেও পারে |
   | **H**ost | network-এর যেকোনো device: PC, phone, printer |
   | **C**onfiguration | device-এর দরকারি setting: IP address, subnet mask, default gateway, DNS server |
   | **P**rotocol | client আর server-এর কথা বলার নিয়ম |

   **মনে রাখার সহজ উপায়**

   এক বাক্যে সাজান: "**Host**-কে **dynamic**-ভাবে তার **configuration** দেওয়ার **protocol**।" কাজটি বুঝলে পুরো নামটি আর মুখস্থ করতে হয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) প্রথম শব্দ Digital নয়, **Dynamic**। ঠিকানা বদলায়, এই কথাটিই এখানে আসল।
   - (c) H মানে Hardware নয়, **Host**। আর C মানে Communication নয়, **Configuration**।
   - (d) Data ও Process, দুটি শব্দই ভুল। P মানে **Protocol**।

   **পরীক্ষার জন্য মনে রাখুন**

   - DHCP-র port: UDP 67 (server), 68 (client)।
   - চার ধাপ: Discover, Offer, Request, Acknowledge (DORA)।
   - DNS = Domain Name System, ARP = Address Resolution Protocol।
   - NAT = Network Address Translation, APIPA = Automatic Private IP Addressing।

   </blockquote>
   </details>

18. **Which protocol operates at the Application Layer to provide automatic dynamic IP address configuration to host devices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 782]*  
   (a) ARP  
   (b) DHCP  
   (c) ICMP  
   (d) IGMP

   answer: b — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DHCP।** চারটির মধ্যে শুধু DHCP-ই Application Layer-এ থেকে device-কে নিজে থেকে IP address দেয়।

   **আগে বেসিকটা বুঝি**

   - **Host device** মানে network-এ যুক্ত PC, phone বা printer।
   - **Layer** মানে network-এর কাজের ধাপ। সবচেয়ে উপরের ধাপ **Application Layer**। এখানে DHCP, DNS, HTTP-র মতো service থাকে।
   - **Network Layer** আরও নিচে। এর কাজ IP address দেখে packet ঠিক পথে পাঠানো।

   নতুন device-এর নিজের কোনো IP থাকে না। তাই তাকে আগে একটি IP চেয়ে নিতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![DHCP-র DORA: DISCOVER, OFFER, REQUEST, ACKNOWLEDGE চারটি বার্তা পরপর](images/computer-networks-dhcp-dora-0002.svg)
   *চারটি তীরের শেষে client একটি IP পেয়ে যায়।*

   - ধাপ ১: Client সবাইকে শুনিয়ে (broadcast) DHCP server খোঁজে।
   - ধাপ ২: Server একটি IP দিতে চায়।
   - ধাপ ৩: Client সেটি চায়, server রাজি হয়।
   - ধাপ ৪: প্রশ্নে দুটি শর্ত: **Application Layer** এবং **automatic IP configuration**। দুটিই মেলে DHCP-র সাথে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ARP জানা IP address থেকে MAC address (network card-এর ঠিকানা) বের করে। IP বিলি করে না।
   - (c) ICMP ভুলের খবর আর পরীক্ষার বার্তা পাঠায়, যেমন `ping`। এটি Network Layer-এর।
   - (d) IGMP ঠিক করে কোন device কোন multicast group-এ আছে। **Multicast** মানে একসাথে একটি দলকে পাঠানো। এটিও Network Layer-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | Layer | কাজ |
   |---|---|---|
   | DHCP | Application (UDP 67/68) | নিজে থেকে IP দেওয়া |
   | DNS | Application (port 53) | নাম → IP |
   | ICMP | Network | ভুলের খবর, ping |
   | IGMP | Network | multicast group |
   | ARP | Network ও Data Link-এর মাঝামাঝি | IP → MAC |

   </blockquote>
   </details>

19. **Which protocol is commonly used to securely access a remote Linux server through a command-line interface?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) Telnet  
   (b) SSH  
   (c) FTP  
   (d) SNMP

   answer: b — SSH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SSH।** SSH দূরের Linux server-এর command line দেয়, আর পুরো কথাবার্তা encrypt করে রাখে।

   **আগে বেসিকটা বুঝি**

   **Command-line interface** (CLI) মানে mouse দিয়ে click না করে লিখে লিখে কাজ করানো, যেমন `ls` বা `reboot`। Linux server বেশিরভাগ সময় এভাবেই চালানো হয়।

   Server যদি দূরের data center-এ থাকে, তাহলে network দিয়ে তার CLI খুলতে হয়। সেই পথে password যায়, তাই নিরাপত্তা খুব জরুরি।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের তিনটি শব্দ ধরে ছাঁকনি দিন:

   | Protocol | দূর থেকে CLI দেয়? | Encrypted? |
   |---|---|---|
   | Telnet | হ্যাঁ | না |
   | **SSH** | **হ্যাঁ** | **হ্যাঁ** |
   | FTP | না, শুধু file | না |
   | SNMP | না, শুধু নজরদারি | শুধু v3-তে সম্ভব |

   দুটি ঘরেই "হ্যাঁ" আছে শুধু SSH-এর।

   SSH আরেকটি কাজ করে: server-এর **host key** মিলিয়ে দেখে, আপনি আসল server-এই ঢুকছেন কি না। Command লেখা হয় এভাবে: `ssh user@host`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Telnet একই কাজ করে, কিন্তু password-ও খোলা লেখায় পাঠায়। তাই "securely" শর্তে বাদ।
   - (c) FTP file আনা-নেওয়া করে, command line দেয় না।
   - (d) SNMP router, switch-এর অবস্থা জানে। এটি login করার protocol নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SSH 22, Telnet 23, FTP 20/21, SNMP 161/162।
   - Password-এর চেয়ে নিরাপদ হলো **key pair**: public key থাকে server-এ, private key থাকে শুধু আপনার কাছে।
   - Windows-এর পরিচিত SSH client হলো PuTTY।
   - এখন চলে **SSH-2**; SSH-1 পুরোনো ও অনিরাপদ।

   </blockquote>
   </details>

20. **A bank employee uses Microsoft Outlook to receive emails. Which protocol downloads emails to the local computer and usually removes them from the mail server?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 451], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 801]*  
   (a) SMTP  
   (b) IMAP  
   (c) POP3  
   (d) SNMP

   answer: c — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) POP3।** POP3 email নিজের computer-এ নামিয়ে আনে, তারপর সাধারণত server থেকে মুছে দেয়।

   **আগে বেসিকটা বুঝি**

   আপনার নামে আসা email আগে জমা হয় **mail server**-এ। Outlook সেখান থেকে mail আনে। আনার দুটি নিয়ম আছে:

   ![উপরে POP3: mail একটি PC-তে নেমে server থেকে মুছে যায়; নিচে IMAP: mail server-এ থাকে, PC, phone ও webmail সবাই দেখে](images/computer-networks-pop3-vs-imap-0020.svg)
   *বাম দিকের দুটি server তুলনা করুন: POP3-র পরে inbox খালি, IMAP-এ mail থেকে যায়।*

   - **POP3** যেন post office থেকে চিঠি তুলে বাসায় আনা। চিঠি আর post office-এ থাকে না।
   - **IMAP** যেন post office-এ গিয়েই চিঠি পড়া। চিঠি সেখানেই থাকে, তাই যেকোনো device থেকে একই inbox দেখা যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "**receive** emails" আছে, তাই পাঠানোর protocol SMTP বাদ।
   - ধাপ ২: "**downloads** ... to the local computer" POP3-র সাথে মেলে।
   - ধাপ ৩: "**removes** them from the mail server" কথাটি IMAP-এর উল্টো। তাই উত্তর POP3।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SMTP email পাঠায়, গ্রহণ করে নামায় না।
   - (b) IMAP email আনে ঠিকই, কিন্তু আসল কপি server-এ রেখে দেয়।
   - (d) SNMP network device-এর অবস্থা দেখে, email-এর সাথে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | POP3 | IMAP |
   |---|---|---|
   | Mail কোথায় থাকে | নিজের device-এ | server-এ |
   | অনেক device-এ ব্যবহার | অসুবিধা | সুবিধা (sync হয়) |
   | Internet ছাড়া পড়া | যায় | শুধু আগে নামানো mail |
   | Port / নিরাপদ port | 110 / 995 | 143 / 993 |

   - প্রশ্নে "server থেকে মুছে যায়" থাকলে POP3, "server-এ থাকে" বা "sync" থাকলে IMAP।
   - Setting বদলে POP3-তেও server-এ কপি রাখা যায়। তাই প্রশ্নে "usually" লেখা।

   </blockquote>
   </details>

21. **What is the Port number of HTTPS?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 816]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 443।** HTTPS চলে TCP port 443-এ, আর সাধারণ HTTP চলে port 80-তে।

   **আগে বেসিকটা বুঝি**

   **HTTP** দিয়ে website-এর page আসে, কিন্তু খোলা অবস্থায়। পথে কেউ চাইলে পড়তে পারে। **HTTPS** একই কাজ করে **TLS** নামের একটি নিরাপত্তার আবরণের ভেতর দিয়ে। TLS তিনটি জিনিস দেয়:

   - **Encryption**: পথে কেউ তথ্য পড়তে পারে না।
   - **Integrity**: পথে কেউ তথ্য বদলালে ধরা পড়ে।
   - **Authentication**: site-টি আসল কি না, তা **certificate** (digital পরিচয়পত্র) দিয়ে প্রমাণ হয়।

   **Port** হলো server-এর নম্বর দেওয়া দরজা। HTTP আর HTTPS-এর দরজা আলাদা।

   **মনে রাখার সহজ উপায়**

   | বিষয় | HTTP | HTTPS |
   |---|---|---|
   | Default port | 80 | **443** |
   | Encryption | নেই | আছে (TLS) |
   | Certificate | লাগে না | লাগে |
   | ঠিকানার শুরু | `http://` | `https://` |

   একটি **S** যোগ হলেই 80 হয়ে যায় 443।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 21 হলো FTP-র control port।
   - (b) 25 হলো SMTP, email পাঠানোর port।
   - (c) 80 হলো HTTP। S ছাড়া, তাই নিরাপদ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTPS = HTTP + TLS, port 443।
   - Website-এর certificate সই করে দেয় বিশ্বস্ত প্রতিষ্ঠান, যার নাম **CA** (Certificate Authority)।
   - SSL হলো TLS-এর পুরোনো রূপ, এখন আর ব্যবহার করা উচিত নয়। এখন চলে TLS 1.2 ও 1.3।

   </blockquote>
   </details>

22. **What is DHCP?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 472], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 823]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Data Host Control Protocol  
   (c) Digital Hypertext Configuration Protocol  
   (d) Dynamic Hardware Communication Protocol

   answer: a — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Dynamic Host Configuration Protocol।** এটি DHCP-র পুরো নাম, আর এর কাজ device-কে নিজে থেকে IP setting দেওয়া।

   **আগে বেসিকটা বুঝি**

   Network-এ কাজ করতে একটি device-এর চারটি তথ্য লাগে। DHCP একবারেই চারটি দিয়ে দেয়:

   - **IP address**: device-এর নিজের ঠিকানা।
   - **Subnet mask**: ঠিকানার কোন অংশ network আর কোন অংশ device বোঝায়, তা বলে।
   - **Default gateway**: যে router দিয়ে বাইরে যেতে হয়।
   - **DNS server**: যাকে জিজ্ঞেস করলে নামের IP জানা যায়।

   **মনে রাখার সহজ উপায়**

   পুরো নামটি কাজের সাথে মিলিয়ে পড়ুন:

   - **D**ynamic: IP স্থায়ী নয়, কিছু সময়ের জন্য ধার (**lease**) দেওয়া হয়।
   - **H**ost: যে device ধার নেয়।
   - **C**onfiguration: উপরের চারটি setting।
   - **P**rotocol: নিয়ম।

   এতে admin-কে প্রতিটি device-এ হাতে কিছু লিখতে হয় না। দুটি device-এ ভুলে একই IP বসার ভয়ও কমে। একই IP দুই device-এ থাকলে তাকে **IP conflict** বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Data ও Control নয়; ঠিক শব্দ Dynamic ও Configuration।
   - (c) Hypertext আসে HTTP-র নামে। DHCP-তে H মানে Host।
   - (d) Hardware ও Communication নয়; ঠিক শব্দ Host ও Configuration।

   **পরীক্ষার জন্য মনে রাখুন**

   - DHCP = Application Layer, UDP 67 (server) ও 68 (client)।
   - DORA = Discover, Offer, Request, Acknowledge।
   - Lease-এর **অর্ধেক** সময় পার হলে client সেটি নবায়নের চেষ্টা শুরু করে।
   - একটি MAC address-কে সবসময় একই IP দিতে চাইলে **reservation** করা হয়।

   </blockquote>
   </details>

23. **HTTP stands for** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 478], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) Hyper Text Transfer Protocol  
   (b) HighText Transfer Program  
   (c) Hyper Transfer Text Process  
   (d) Hyper Tool Transfer Protocol

   answer: a — Hyper Text Transfer Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Hyper Text Transfer Protocol।** Browser আর web server-এর মধ্যে web page আনা-নেওয়ার নিয়মের নাম এটি।

   **আগে বেসিকটা বুঝি**

   নামের প্রতিটি অংশের একটি অর্থ আছে:

   | অংশ | সহজ অর্থ |
   |---|---|
   | **H**yper**T**ext | এমন লেখা, যাতে link থাকে; click করলে অন্য page-এ যাওয়া যায় |
   | **T**ransfer | এক জায়গা থেকে আরেক জায়গায় পৌঁছে দেওয়া |
   | **P**rotocol | দুই পক্ষের কথা বলার ঠিক করা নিয়ম |

   **মনে রাখার সহজ উপায়**

   একসাথে পড়লে: "link-ওয়ালা লেখা পৌঁছে দেওয়ার নিয়ম"। আপনি একটি site খুললে browser একটি request পাঠায়, আর server একটি response-এ page-টি ফেরত দেয়। এই পুরো আদান-প্রদানই HTTP।

   Network-এর নামে শেষের P প্রায় সবসময়ই **Protocol**: HTTP, FTP, SMTP, DHCP। তাই Program বা Process দেখলেই সন্দেহ করুন।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "HighText" বলে কিছু নেই, আর শেষ শব্দ Program নয়, Protocol।
   - (c) শব্দের ক্রম উল্টে গেছে (Transfer Text), আর শেষে Process লেখা।
   - (d) Text-এর জায়গায় Tool লেখা, তাই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP port 80; HTTPS (শেষের S = Secure) port 443।
   - HTML = HyperText Markup Language: page লেখার ভাষা।
   - URL = Uniform Resource Locator: page-এর ঠিকানা। WWW = World Wide Web।
   - FTP = File Transfer Protocol; SMTP = Simple Mail Transfer Protocol।
   - HTTP **stateless**, মানে server আগের request মনে রাখে না।

   </blockquote>
   </details>

24. **What is the HTTPs Port Number?** *[Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) 21  
   (b) 80  
   (c) 443  
   (d) 2

   answer: c — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 443।** নিরাপদ web protocol HTTPS-এর default port 443।

   **আগে বেসিকটা বুঝি**

   **Default port** মানে আগে থেকে ঠিক করা দরজার নম্বর। আপনি আলাদা করে কিছু না লিখলে program এই নম্বরই ধরে নেয়। তাই `https://` লিখলে browser নিজেই 443-এ যায়।

   HTTPS হলো HTTP-র নিরাপদ রূপ, যেখানে তথ্য **TLS** দিয়ে encrypt হয়, অর্থাৎ পথে পড়া যায় না এমন করে পাঠানো হয়।

   **মনে রাখার সহজ উপায়**

   অনেক protocol-এর একটি সাধারণ আর একটি নিরাপদ জোড়া আছে, আর দুটির port আলাদা। জোড়া ধরে মনে রাখলে সহজ:

   | সাধারণ | Port | নিরাপদ | Port |
   |---|---|---|---|
   | HTTP | 80 | **HTTPS** | **443** |
   | Telnet | 23 | SSH | 22 |
   | FTP | 21 | FTPS | 990 |
   | POP3 | 110 | POP3S | 995 |
   | IMAP | 143 | IMAPS | 993 |
   | LDAP | 389 | LDAPS | 636 |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 21 হলো FTP-র control port, file আদান-প্রদানের command যায়।
   - (b) 80 হলো সাধারণ HTTP-র port। প্রশ্নের শেষের "s" খেয়াল না করলে এই ভুল হয়।
   - (d) 2 কোনো পরিচিত web service-এর port নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTPS = 443, HTTP = 80।
   - SFTP আলাদা জিনিস: SSH-এর উপর দিয়ে চলে, port 22।
   - Client থেকে নিরাপদে email পাঠাতে SMTP-র port 587 বা 465।

   </blockquote>
   </details>

25. **Which protocol is used for file transfer?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) SMTP  
   (b) FTP  
   (c) NMP  
   (d) TELNET

   answer: b — FTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) FTP।** FTP-র পুরো নামই File Transfer Protocol, অর্থাৎ file আনা-নেওয়ার নিয়ম।

   **আগে বেসিকটা বুঝি**

   নিজের computer থেকে server-এ file পাঠানোকে **upload** বলে, আর server থেকে আনা হলো **download**। এই দুটি কাজের পুরোনো ও পরিচিত protocol **FTP**।

   FTP-র একটি বিশেষত্ব আছে: সে একসাথে **দুটি TCP connection** ব্যবহার করে।

   ![FTP client ও server-এর মাঝে দুটি connection: port 21 control, port 20 data](images/computer-networks-ftp-two-connections-0025.svg)
   *সবুজ তীরে শুধু কথা (command) চলে, কমলা তীরে আসল file যায়।*

   - **Control connection** (port 21): login আর command, যেমন "file-এর তালিকা দাও"।
   - **Data connection** (active mode-এ port 20): আসল file।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "file transfer" আছে।
   - ধাপ ২: FTP-র F = **File**, T = **Transfer**। কাজ আর নাম হুবহু মিলে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SMTP-তেও "Transfer" শব্দটি আছে, কিন্তু সেটি Mail Transfer। এটি email পাঠায়।
   - (c) NMP নামে পরিচিত কোনো protocol নেই। সম্ভবত এটি SNMP-র ছাপার ভুল; SNMP network device নজরে রাখে।
   - (d) TELNET দূরের computer-এ login দেয়, তা-ও encryption ছাড়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - FTP = TCP, 21 (control) ও 20 (data)।
   - Command আর data আলাদা connection-এ যায় বলে একে **out-of-band** control বলে।
   - **TFTP** = UDP 69, login নেই, খুব সরল। **SFTP** = SSH-এর উপর, port 22। **FTPS** = FTP + TLS।
   - **Passive mode**-এ দুটি connection-ই client খোলে, তাই firewall-এর পেছন থেকে সুবিধা হয়।

   </blockquote>
   </details>

26. **Which protocol is primarily used for securely browsing the web?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) HTTP  
   (b) FTP  
   (c) HTTPS  
   (d) SMTP

   answer: c — HTTPS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) HTTPS।** নিরাপদে website দেখার protocol হলো HTTPS, কারণ এতে তথ্য encrypt হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **Browsing the web** মানে browser দিয়ে website দেখা। এই কাজের protocol HTTP।
   - **Securely** মানে এমনভাবে, যেন পথে কেউ তথ্য পড়তে বা বদলাতে না পারে।

   ধরুন আপনি রেস্তোরাঁর Wi-Fi-তে বসে bank-এর site-এ password দিচ্ছেন। HTTP হলে একই network-এর কেউ সেটি পড়ে ফেলতে পারে। **HTTPS** হলে সে শুধু এলোমেলো অক্ষর দেখবে।

   **এবার প্রশ্নটা সমাধান করি**

   HTTPS = HTTP + **TLS** (নিরাপত্তার protocol)। Page আসার আগে দুই পক্ষ একটি ছোট আলাপ করে, এর নাম **TLS handshake**:

   - ধাপ ১: Server নিজের **certificate** দেখায়। এটি তার পরিচয়পত্র, যা দিয়ে বোঝা যায় site-টি আসল।
   - ধাপ ২: দুই পক্ষ একটি গোপন **key** ঠিক করে।
   - ধাপ ৩: এরপর সব HTTP তথ্য সেই key দিয়ে encrypt হয়ে যায়।

   প্রশ্নের দুটি শর্ত, web browsing আর security, একসাথে মেলে শুধু HTTPS-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) HTTP দিয়েও web browse হয়, কিন্তু encryption নেই। "securely" শব্দটির জন্যই এটি বাদ।
   - (b) FTP file আদান-প্রদান করে, আর নিজে encrypted-ও নয়।
   - (d) SMTP email পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTPS port 443, HTTP port 80।
   - TLS দেয় তিনটি জিনিস: confidentiality (গোপন রাখা), integrity (বদলানো ঠেকানো), authentication (পরিচয় প্রমাণ)।
   - Handshake-এ লাগে asymmetric (public-key) পদ্ধতি; পরে আসল তথ্যে লাগে দ্রুত symmetric key, যেমন AES।
   - চেনার উপায়: ঠিকানার শুরুতে `https://`।

   </blockquote>
   </details>

27. **A user reports the internet is down. You can Ping 8.8.8.8 but cannot browse "www.google.com". What is the most likely issue?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) The ISP gateway is down  
   (b) The DNS server is unreachable or misconfigured  
   (c) The network cable is unplugged  
   (d) The DHCP server is full

   answer: b — The DNS server is unreachable or misconfigured  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) The DNS server is unreachable or misconfigured।** সরাসরি IP-তে যাওয়া যাচ্ছে, কিন্তু নাম দিয়ে যাওয়া যাচ্ছে না, তাই সমস্যা নাম থেকে IP বের করায়।

   **আগে বেসিকটা বুঝি**

   - **Ping** একটি ছোট পরীক্ষা: "তুমি কি আছ?" বলে বার্তা পাঠায়, ওদিক থেকে reply আসে কি না দেখে।
   - `8.8.8.8` একটি **IP address** (Google-এর public DNS server)। এটি সংখ্যা, তাই এখানে নাম খোঁজার দরকার নেই।
   - `www.google.com` একটি **নাম**। এখানে যেতে হলে আগে এর IP জানতে হয়, আর সেটি বলে **DNS server**।

   অর্থাৎ নাম দিয়ে site খুলতে একটি ধাপ বেশি লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   ![উপরে ping 8.8.8.8 সফল; নিচে www.google.com-এর জন্য DNS server উত্তর দেয় না](images/computer-networks-ping-vs-dns-0027.svg)
   *লাল ঘরটি দেখুন: শুধু এই DNS ধাপটিই দ্বিতীয় পরীক্ষায় বাড়তি।*

   - ধাপ ১: `ping 8.8.8.8` কাজ করে। তাই cable, router, ISP আর Internet-এর পথ সব ঠিক।
   - ধাপ ২: `www.google.com` খোলে না। দুই পরীক্ষার পার্থক্য শুধু DNS।
   - ধাপ ৩: তাই সবচেয়ে সম্ভাব্য কারণ, DNS server সাড়া দিচ্ছে না বা তার ঠিকানা ভুল বসানো আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ISP gateway বন্ধ থাকলে 8.8.8.8 পর্যন্ত ping-ই যেত না।
   - (c) Cable খোলা থাকলে কোনো কিছুই কাজ করত না।
   - (d) DHCP server-এর IP শেষ হয়ে গেলে PC ঠিকমতো IP পেত না (হয়তো `169.254.x.x` নিত), তখনও ping হতো না।

   **পরীক্ষার জন্য মনে রাখুন**

   - IP-তে ping হয়, নামে হয় না → **DNS** সমস্যা।
   - নিজের gateway-তেই ping হয় না → cable বা ভেতরের network-এর সমস্যা।
   - DNS পরীক্ষা: `nslookup google.com`। Windows-এর DNS cache মোছা: `ipconfig /flushdns`।
   - PC কোন DNS server ব্যবহার করছে দেখতে: `ipconfig /all`।
   - Google public DNS: 8.8.8.8 ও 8.8.4.4; Cloudflare: 1.1.1.1।

   </blockquote>
   </details>

28. **Which port must be open to allow sending emails from a client to a server?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 864]*  
   (a) 25 or 587  
   (b) 110  
   (c) 143  
   (d) 443

   answer: a — 25 or 587  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 25 or 587।** Email পাঠায় SMTP, আর SMTP-র port হলো 25 ও 587।

   **আগে বেসিকটা বুঝি**

   - **Client** মানে Outlook-এর মতো program, যেখানে আপনি email লেখেন। **Server** মানে mail server, যে চিঠিটি নিয়ে এগিয়ে দেয়।
   - **Port open** থাকা মানে firewall ওই নম্বরের দরজা দিয়ে তথ্য যেতে দিচ্ছে। দরজা বন্ধ থাকলে mail আটকে যাবে।

   Email পাঠানোর protocol **SMTP**, আর নামানোর protocol POP3 ও IMAP। তাই আগে ঠিক করতে হবে প্রশ্নটি পাঠানোর, না নামানোর।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**sending** emails" আছে, তাই SMTP-র port লাগবে।
   - ধাপ ২: SMTP-র সবচেয়ে পুরোনো port **25**। এখন এটি মূলত এক mail server থেকে আরেক mail server-এ পাঠাতে লাগে। Spam ঠেকাতে অনেক ISP সাধারণ গ্রাহকের জন্য 25 বন্ধ রাখে।
   - ধাপ ৩: Client থেকে server-এ mail জমা দেওয়ার জন্য ঠিক করা port **587**। এর নাম **submission port**; এখানে সাধারণত login করে encrypted অবস্থায় mail দেওয়া হয়।
   - ধাপ ৪: দুটিই আছে অপশন (a)-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 110 হলো POP3, email নামানোর port।
   - (c) 143 হলো IMAP, server-এ রেখে email পড়ার port।
   - (d) 443 হলো HTTPS। Browser-এ Gmail খুললে এটি লাগে, কিন্তু এটি SMTP-র port নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Port | Protocol | কোন দিকে |
   |---|---|---|
   | 25 | SMTP | server → server (পাঠানো) |
   | 587 | SMTP submission (STARTTLS) | client → server (পাঠানো) |
   | 465 | SMTP, শুরু থেকেই TLS | client → server (পাঠানো) |
   | 110 / 995 | POP3 / POP3S | নামানো |
   | 143 / 993 | IMAP / IMAPS | নামানো বা পড়া |

   </blockquote>
   </details>

29. **Which of the following service use TCP?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 866]*  
   (a) DHCP  
   (b) SMTP  
   (c) CSMA  
   (d) DNS

   answer: b — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SMTP।** Email-এর কোনো অংশ হারালে চলে না, তাই SMTP নির্ভরযোগ্য TCP ব্যবহার করে।

   **আগে বেসিকটা বুঝি**

   তথ্য পাঠানোর দুটি প্রধান উপায় আছে:

   - **TCP**: আগে দুই পক্ষ connection তৈরি করে (একে **three-way handshake** বলে), তারপর তথ্য পাঠায়। কিছু হারালে আবার পাঠায়, আর ক্রম ঠিক রাখে। যেন প্রাপকের সই নেওয়া courier।
   - **UDP**: connection ছাড়াই পাঠিয়ে দেয়। দ্রুত, কিন্তু পৌঁছাল কি না তার নিশ্চয়তা নেই। যেন সাধারণ postcard।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশন কীসের উপর চলে, দেখুন:

   | অপশন | কী দিয়ে চলে |
   |---|---|
   | DHCP | UDP (67/68) |
   | **SMTP** | **TCP (25, 587)** |
   | CSMA | TCP বা UDP কোনোটিই নয় |
   | DNS | সাধারণ প্রশ্নে UDP, বিশেষ কাজে TCP (53) |

   Email-এর একটি অংশ হারালে পুরো চিঠি নষ্ট হতে পারে। তাই SMTP TCP-র উপর চলে।

   **DNS নিয়ে একটু সাবধান:** DNS-ও কখনো কখনো TCP ব্যবহার করে, যেমন zone transfer বা বড় উত্তরের সময়। তবে তার রোজকার কাজ UDP-তে। তাই এই প্রশ্নে সবচেয়ে পরিষ্কার উত্তর SMTP।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DHCP UDP-তে চলে। নতুন device-এর IP-ই নেই, তাই তাকে broadcast (সবাইকে একসাথে ডাকা) করতে হয়, আর TCP-তে broadcast হয় না।
   - (c) CSMA কোনো service নয়। এক তারে কে কখন তথ্য পাঠাবে, সেই নিয়ম, আর এটি Data Link Layer-এর।
   - (d) DNS মূলত UDP port 53 ব্যবহার করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - TCP: HTTP, HTTPS, FTP, SSH, Telnet, SMTP, POP3, IMAP।
   - UDP: DHCP, TFTP, NTP, SNMP, RIP।
   - দুটোই: **DNS**।
   - সূত্র: নির্ভুল পৌঁছানো দরকার হলে TCP, দ্রুত ছোট বার্তা হলে UDP।

   </blockquote>
   </details>

30. **Which standard TCP port is assigned for contacting SSH servers?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 866]*  
   (a) 21  
   (b) 22  
   (c) 23  
   (d) 24

   answer: b — 22  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 22।** SSH server-এর সাথে যোগাযোগের জন্য ঠিক করা TCP port হলো 22।

   **আগে বেসিকটা বুঝি**

   **SSH** (Secure Shell) দিয়ে দূরের computer-এ encrypted অবস্থায় login করা হয়। সেই computer-এ অনেক service চলে, তাই **port number** দিয়ে বলতে হয় কোনটির সাথে কথা বলব।

   কোন service কোন port পাবে, তার সরকারি খাতা রাখে **IANA** (Internet Assigned Numbers Authority)। "Standard port" মানে এই খাতায় লেখা port। সেখানে SSH-এর নামে লেখা আছে 22।

   **মনে রাখার সহজ উপায়**

   অপশনগুলো পাশাপাশি চারটি নম্বর। IANA-র খাতায় এগুলো এভাবে আছে:

   | Port | কার |
   |---|---|
   | 21 | FTP (control) |
   | **22** | **SSH** |
   | 23 | Telnet |
   | 24 | যেকোনো private mail system |

   `ssh user@server` লিখলে নিজে থেকেই port 22-তে যায়। অন্য port হলে আলাদা করে বলতে হয়, যেমন `ssh -p 2222 user@server`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 21 হলো FTP, file আদান-প্রদানের command যায়।
   - (c) 23 হলো Telnet। এটিও remote login, কিন্তু encryption নেই।
   - (d) 24 SSH-এর নয়, private mail system-এর জন্য রাখা।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রমটি মুখস্থ রাখুন: 20 FTP data, 21 FTP control, 22 SSH, 23 Telnet, 25 SMTP।
   - SCP ও SFTP-ও port 22 ব্যবহার করে।
   - Port-এর তিন ভাগ: 0–1023 **well-known**, 1024–49151 **registered**, 49152–65535 **dynamic/private**।

   </blockquote>
   </details>

31. **Which one below retrieves emails from a server?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) SMTP  
   (b) SNMP  
   (c) RIP  
   (d) POP3

   answer: d — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) POP3।** Mail server-এ জমা থাকা email নিজের কাছে নামিয়ে আনে POP3।

   **আগে বেসিকটা বুঝি**

   Email-এর যাত্রা দুই ভাগে:

   ![Email-এর পথ: প্রথম দুই ধাপে SMTP দিয়ে পাঠানো, শেষ ধাপে POP3 বা IMAP দিয়ে নামানো](images/computer-networks-email-path-0005.svg)
   *কমলা অংশ পাঠানো, সবুজ অংশ নামানো।*

   - **Push**: প্রেরক থেকে প্রাপকের mail server পর্যন্ত চিঠি ঠেলে দেওয়া। করে SMTP।
   - **Pull**: প্রাপক নিজের server থেকে চিঠি টেনে আনেন। করে POP3 বা IMAP।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "**Retrieves** emails" মানে তুলে আনা, অর্থাৎ pull অংশ।
   - ধাপ ২: Pull করার protocol POP3 ও IMAP।
   - ধাপ ৩: অপশনে আছে শুধু **POP3** (Post Office Protocol version 3)। এটি TCP port 110 দিয়ে server-এ গিয়ে mail নামায়, আর সাধারণত পরে server থেকে মুছে দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SMTP শুধু email **পাঠায়** ও এগিয়ে দেয়।
   - (b) SNMP router, switch-এর অবস্থা নজরে রাখে। নামটি SMTP-র মতো, কিন্তু email-এর সাথে সম্পর্ক নেই।
   - (c) RIP (Routing Information Protocol) দিয়ে router-রা একে অন্যকে পথের খবর দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SMTP 25/587 পাঠায়; POP3 110 (নিরাপদ 995) নামায়; IMAP 143 (নিরাপদ 993) server-এ রেখে পড়ে।
   - এক device-এ নামিয়ে পড়া = POP3। অনেক device-এ একই inbox = IMAP।
   - SNMP = UDP 161/162।
   - RIP = UDP 520, কতটি router পার হতে হয় (**hop count**) তা গুনে পথ বাছে, সর্বোচ্চ 15 hop।

   </blockquote>
   </details>

32. **Which of these is the default port number for many web servers when using HTTPS?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 896]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 443।** Web server HTTPS-এর জন্য 443 নম্বর port খোলা রাখে।

   **আগে বেসিকটা বুঝি**

   একই web server একজন visitor-কে HTTP-তে, আরেকজনকে HTTPS-এ page দিতে পারে। দুটি যেন মিশে না যায়, তাই দুটির **port** (নম্বর দেওয়া দরজা) আলাদা।

   - **HTTP**: তথ্য খোলা অবস্থায় যায়।
   - **HTTPS**: একই তথ্য **TLS** দিয়ে encrypt হয়ে যায়, তাই পথে পড়া যায় না।

   **Default** মানে আলাদা করে কিছু না বললে যেটি ধরে নেওয়া হয়।

   **মনে রাখার সহজ উপায়**

   ঠিকানা লেখার সময় browser আসলে শেষে একটি port বসিয়ে নেয়, শুধু আমাদের দেখায় না:

   - `http://example.com` আসলে `example.com:80`
   - `https://example.com` আসলে `example.com:443`

   প্রশ্নে "when using **HTTPS**" আছে, তাই দ্বিতীয়টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 80 হলো সাধারণ HTTP-র default port, encryption ছাড়া।
   - (c) 20 হলো FTP-র data port (active mode), যে পথে file যায়।
   - (d) 40 কোনো service-কে দেওয়া হয়নি; IANA-র তালিকায় এটি "Unassigned"।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP 80, HTTPS 443।
   - Port 0 থেকে 1023 হলো **well-known port**, পরিচিত service-এর জন্য রাখা।
   - FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, POP3 110, IMAP 143, RDP 3389।

   </blockquote>
   </details>

33. **মেইল করার জন্যে কোন প্রটোকল ব্যবহার করা হয়?** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 476 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: SMTP (Simple Mail Transfer Protocol)।** মেইল পাঠানোর কাজটি করে SMTP।

   **আগে বেসিকটা বুঝি**

   **Protocol** মানে দুটি computer-এর কথা বলার ঠিক করা নিয়ম। Email-এ দুই রকম কাজ আছে, তাই protocol-ও দুই রকম:

   - **Push** (পাঠানো): চিঠি সামনে ঠেলে দেওয়া। এর protocol **SMTP**।
   - **Pull** (নামানো): নিজের mailbox থেকে চিঠি নিয়ে আসা। এর protocol **POP3** বা **IMAP**।

   **এবার প্রশ্নটা সমাধান করি**

   ![Email-এর পথ: sender, দুটি mail server ও receiver; পাঠানোর দুই ধাপে SMTP](images/computer-networks-email-path-0005.svg)
   *কমলা তীর দুটি দেখুন: "Send" চাপার পর দুই জায়গাতেই SMTP চলে।*

   - ধাপ ১: আপনি "Send" চাপলে আপনার email program SMTP দিয়ে চিঠিটি আপনার mail server-এ দেয়।
   - ধাপ ২: সেই server আবার SMTP দিয়েই চিঠিটি প্রাপকের mail server-এ পৌঁছে দেয়।
   - ধাপ ৩: প্রাপক POP3 বা IMAP দিয়ে, অথবা browser-এ (যেমন Gmail) চিঠিটি পড়েন।

   প্রশ্নে "মেইল **করার** জন্যে" মানে পাঠানোর জন্য, তাই উত্তর SMTP।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কাজ | Port |
   |---|---|---|
   | SMTP | mail পাঠানো | 25, 587, 465 |
   | POP3 | mail নামানো, সাধারণত server থেকে মুছে যায় | 110 (নিরাপদ 995) |
   | IMAP | mail server-এ রেখে পড়া | 143 (নিরাপদ 993) |

   - SMTP একটি Application Layer protocol, চলে **TCP**-র উপর।
   - মূল SMTP শুধু সাধারণ ইংরেজি অক্ষর (7-bit ASCII) পাঠাতে পারত। ছবি, attachment আর বাংলা লেখা পাঠানো যায় **MIME**-এর কারণে।

   </blockquote>
   </details>

34. **DHCP কি এবং এর কাজ কি?** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 475 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: DHCP (Dynamic Host Configuration Protocol)।** এটি এমন একটি protocol, যা network-এ যুক্ত হওয়া প্রতিটি device-কে নিজে থেকে IP address ও দরকারি setting দেয়।

   **আগে বেসিকটা বুঝি**

   Network-এ কথা বলতে প্রতিটি device-এর একটি আলাদা ঠিকানা লাগে, এটিই **IP address**। শত শত computer-এ হাতে এই ঠিকানা বসানো সময়ের কাজ, ভুলও হয়। DHCP সেই ঝামেলা দূর করে।

   DHCP চলে **client-server** নিয়মে:

   - **DHCP server**-এর কাছে খালি IP-র তালিকা থাকে, একে **pool** বলে। বাসায় এই কাজটি সাধারণত Wi-Fi router করে।
   - **DHCP client** হলো যে device IP চায়, যেমন আপনার phone।
   - Server IP দেয় নির্দিষ্ট সময়ের জন্য। এই ধার দেওয়াকে **lease** বলে।

   **এবার প্রশ্নটা সমাধান করি**

   **DHCP-র কাজ** হলো device-কে এগুলো দেওয়া:

   - **IP address**: নিজের ঠিকানা।
   - **Subnet mask**: ঠিকানার কোন অংশ network বোঝায়।
   - **Default gateway**: যে router দিয়ে বাইরের network-এ যেতে হয়।
   - **DNS server**-এর ঠিকানা: যে নাম থেকে IP বলে দেয়।

   সাথে সে lease-এর হিসাব রাখে, যেন একই IP দুজনকে না দেয়, আর ফেরত আসা IP আবার কাজে লাগে।

   **কীভাবে করে:** চারটি বার্তায়, সংক্ষেপে **DORA**।

   ![DHCP client ও server-এর মধ্যে DISCOVER, OFFER, REQUEST, ACKNOWLEDGE চারটি বার্তা](images/computer-networks-dhcp-dora-0002.svg)
   *উপর থেকে নিচে পড়ুন; শেষ বার্তার পর client IP ব্যবহার করতে পারে।*

   - ধাপ ১, Discover: client সবাইকে ডেকে DHCP server খোঁজে।
   - ধাপ ২, Offer: server একটি খালি IP দিতে চায়।
   - ধাপ ৩, Request: client সেই IP চায়।
   - ধাপ ৪, Acknowledge: server রাজি হয়, lease শুরু হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Application Layer protocol, চলে UDP-তে: server port **67**, client port **68**।
   - ক্রম: Discover → Offer → Request → Acknowledge।
   - DHCP তৈরি হয়েছে পুরোনো **BOOTP**-র উপর ভিত্তি করে।
   - DHCP server না পেলে Windows নিজেই `169.254.x.x` ঠিকানা নেয় (**APIPA**)।

   </blockquote>
   </details>

35. **Expansion of FTP is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) Fine Transfer Protocol  
   b) File Transfer Protocol  
   c) First Transfer Protocol  
   d) Fast Transfer Protocol

   answer: b — File Transfer Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) File Transfer Protocol।** FTP দিয়ে এক computer থেকে আরেক computer-এ file পাঠানো হয়, নামটিও তাই বলে।

   **আগে বেসিকটা বুঝি**

   তিনটি শব্দ আলাদা করে দেখুন:

   - **File**: document, ছবি, video, যা কিছু computer-এ জমা থাকে।
   - **Transfer**: এক জায়গা থেকে আরেক জায়গায় পাঠানো।
   - **Protocol**: দুই computer-এর কথা বলার নিয়ম।

   যেমন website বানানোর পর তার file-গুলো নিজের PC থেকে server-এ তুলতে FTP ব্যবহার করা হয়।

   **মনে রাখার সহজ উপায়**

   F মানে কী, তা কাজ থেকেই বোঝা যায়: পাঠানো হচ্ছে **File**। Fast বা First কেমন পাঠানো হচ্ছে তা বলে, কী পাঠানো হচ্ছে তা বলে না।

   ![FTP-র দুটি connection: port 21 দিয়ে command, port 20 দিয়ে file](images/computer-networks-ftp-two-connections-0025.svg)
   *FTP-র বিশেষত্ব দেখুন: command আর file আলাদা পথে যায়।*

   **Control connection** (port 21) পুরো session জুড়ে খোলা থাকে। প্রতিটি file-এর জন্য আলাদা **data connection** খোলে, active mode-এ server-এর port 20 থেকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Fine Transfer Protocol নামে কোনো protocol নেই।
   - (c) First Transfer Protocol বানানো নাম।
   - (d) Fast Transfer Protocol-ও বানানো নাম। FTP দ্রুত হওয়ার জন্য নাম পায়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - FTP = TCP, port 21 (control), port 20 (data)।
   - সাধারণ FTP-তে password খোলা অবস্থায় যায়।
   - **SFTP**: SSH-এর উপর, port 22। **FTPS**: FTP + TLS, port 990।
   - **TFTP** (Trivial FTP): UDP port 69, login লাগে না।
   - **Anonymous FTP**: `anonymous` নামে login করে সবার জন্য রাখা file নামানো যায়।

   </blockquote>
   </details>

36. **What does stands for HTTPs?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) Hyper Text Transfer Protocol Secure  
   b) Hyper Text Transfer Protocol System  
   c) Hyper Text Transfer Packet System  
   d) Hyper Text Transport Protocol Secure

   answer: a — Hyper Text Transfer Protocol Secure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Hyper Text Transfer Protocol Secure।** HTTPS হলো HTTP-র নিরাপদ রূপ, তাই শেষের S মানে Secure।

   **আগে বেসিকটা বুঝি**

   আগে S বাদ দিন। থাকে **HTTP**:

   - **Hyper Text**: link-ওয়ালা লেখা, মানে web page।
   - **Transfer**: পাঠানো বা পৌঁছে দেওয়া।
   - **Protocol**: কথা বলার নিয়ম।

   সমস্যা হলো, HTTP সব কিছু খোলা অবস্থায় পাঠায়। এর সাথে **TLS** নামের নিরাপত্তা যোগ করলে হয় HTTPS। তখন তথ্য encrypt হয়ে যায়, মানে পথে কেউ দেখলেও বুঝতে পারে না।

   **মনে রাখার সহজ উপায়**

   HTTPS = HTTP + **S**ecure। অপশনগুলোতে দুটি জায়গা মিলিয়ে দেখুন:

   - ধাপ ১: শেষ শব্দ Secure কি না। এতে (b) ও (c) বাদ, কারণ সেখানে System।
   - ধাপ ২: দ্বিতীয় T মানে Transfer কি না। এতে (d) বাদ, কারণ সেখানে Transport।
   - ধাপ ৩: বাকি থাকে (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) S মানে System নয়, Secure।
   - (c) P মানে Packet নয়, Protocol; আর S মানে System নয়।
   - (d) T মানে Transport নয়, **Transfer**। TLS-এর T-তে (Transport Layer Security) Transport আছে বলে এখানে গুলিয়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP = port 80, খোলা লেখা। HTTPS = port 443, encrypted।
   - HTTPS-এ site-এর পরিচয় প্রমাণ করে **certificate**, যা দেয় CA (Certificate Authority)।
   - TLS শুরুতে public-key পদ্ধতিতে key ঠিক করে, পরে একটি symmetric session key দিয়ে তথ্য encrypt করে।
   - HTML = HyperText Markup Language, এটি protocol নয়, page লেখার ভাষা।

   </blockquote>
   </details>

37. **Which of the following is commonly used to remotely access a computer system?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 7 (ET: BIBM)]*  
   a HTTP  
   b) FTP  
   c) SSH  
   d) SMTP

   answer: c — SSH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SSH।** দূরের computer-এ login করে সেখানে command চালানোর পরিচিত ও নিরাপদ উপায় হলো SSH।

   **আগে বেসিকটা বুঝি**

   **Remote access** মানে সামনে না থেকেও network দিয়ে একটি computer চালানো। যেমন ঢাকায় বসে চট্টগ্রামের server-এ command দেওয়া।

   এর জন্য এমন protocol চাই, যা দূরের computer-এর **shell** দেয়। Shell হলো সেই জায়গা, যেখানে command লিখলে computer কাজ করে। **SSH**-এর পুরো নাম Secure **Shell**, অর্থাৎ নামেই কাজটি বলা আছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি অপশনে নিজেকে জিজ্ঞেস করুন, "এটি দিয়ে কি দূরের computer-এ command চালানো যায়?"
   - ধাপ ২: HTTP, FTP, SMTP তিনটিতেই উত্তর "না"। এরা page, file বা email নিয়ে কাজ করে।
   - ধাপ ৩: SSH-এ উত্তর "হ্যাঁ"। সাথে password আর command-ও encrypt হয়ে যায়।

   ![Telnet-এ password খোলা, SSH-এ encrypted](images/computer-networks-telnet-vs-ssh-0004.svg)
   *আগে এই কাজ করত Telnet; নিরাপত্তার জন্য এখন তার জায়গা নিয়েছে SSH।*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) HTTP web page আনে।
   - (b) FTP শুধু file আনা-নেওয়া করে, দূরের computer চালাতে দেয় না।
   - (d) SMTP email পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | উপায় | Port | Encrypted? | কেমন |
   |---|---|---|---|
   | Telnet | 23 | না | লেখা দিয়ে, পুরোনো |
   | SSH | 22 | হ্যাঁ | লেখা দিয়ে, নিরাপদ |
   | RDP | 3389 | হ্যাঁ | Windows-এর পুরো পর্দা দেখা যায় |
   | VNC | 5900 | সব সময় নয় | পর্দা দেখা যায় |

   </blockquote>
   </details>

38. **Which of the following protocols is used for receiving e-mails?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 7 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   a) SMTP  
   b) POP3  
   c) HTTP  
   d) FTP

   answer: b — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) POP3।** Mail server থেকে নিজের কাছে email গ্রহণ করতে, মানে নামিয়ে আনতে, POP3 ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   আপনার computer সব সময় চালু থাকে না। তাই কেউ email পাঠালে সেটি আগে একটি সদা-চালু **mail server**-এ আপনার **mailbox**-এ জমা হয়। পরে আপনি Outlook খুললে সেখান থেকে চিঠি নামে।

   তাই email-এ দুটি আলাদা protocol লাগে:

   | কাজ | Protocol | মনে রাখার সূত্র |
   |---|---|---|
   | পাঠানো | SMTP | **S** = Send |
   | গ্রহণ করা | POP3, IMAP | **P**OP = Post Office থেকে তোলা |

   SMTP-র S-এর আসল অর্থ Simple; "Send" শুধু মনে রাখার জন্য।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "**receiving**"। তাই SMTP বাদ।
   - ধাপ ২: SMTP শুধু সামনে ঠেলে দিতে (push) পারে, জমা চিঠি টেনে আনতে (pull) পারে না। এই কাজে লাগে POP3 বা IMAP।
   - ধাপ ৩: অপশনে আছে POP3, তাই এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SMTP email **পাঠায়**। প্রশ্নে "sending" থাকলে এটি উত্তর হতো।
   - (c) HTTP web page আনে। Browser-এ Gmail দেখতে লাগে ঠিকই, কিন্তু এটি email নামানোর নির্দিষ্ট protocol নয়।
   - (d) FTP file আদান-প্রদান করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - POP3 port 110 (নিরাপদ 995); IMAP port 143 (নিরাপদ 993); SMTP port 25 / 587।
   - POP3: নামায়, তারপর সাধারণত server থেকে মুছে দেয়। এক device-এর জন্য ভালো।
   - IMAP: mail server-এ থাকে, সব device-এ একই inbox ও folder দেখা যায়।
   - **MIME** email-এ ছবি ও attachment পাঠানোর সুযোগ দেয়।

   </blockquote>
   </details>

39. **What is the port address of Oracle Database?** *[BREB Assistant Programmer 2023 CMPCT 32 (ET: N/A)]*  
   (a) 1520  
   (b) 1521  
   (c) 1522  
   (d) 1523

   answer: b — 1521  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 1521।** Oracle Database-এ যুক্ত হওয়ার default port হলো 1521।

   **আগে বেসিকটা বুঝি**

   Database সাধারণত একটি আলাদা server-এ চলে। আপনার program (**client**) network দিয়ে তার কাছে যায়। এজন্য লাগে server-এর ঠিকানা আর **port**, মানে কোন দরজায় কড়া নাড়তে হবে তার নম্বর।

   Oracle-এর দরজায় একজন দারোয়ান বসে থাকে, তার নাম **listener**। এটি একটি আলাদা program, যার কাজ শুধু নতুন connection-এর অপেক্ষা করা। Listener সাধারণত port **1521**-এ বসে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Client যায় `host:1521` ঠিকানায়, অর্থাৎ listener-এর কাছে।
   - ধাপ ২: Client বলে কোন database service চাই।
   - ধাপ ৩: Listener তাকে সেই database-এর সাথে যুক্ত করে দেয়।

   Java program-এ ঠিকানাটি এমন দেখায়: `jdbc:oracle:thin:@host:1521:ORCL`। মাঝের 1521-ই সেই port।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1520 Oracle-এর default নয়।
   - (c) 1522-ও default নয়। তবে admin চাইলে আরেকটি listener এমন port-এ বসাতে পারেন।
   - (d) 1523-ও Oracle-এর default নয়। কাছাকাছি নম্বর দিয়ে শুধু বিভ্রান্ত করা হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Database | Default port |
   |---|---|
   | **Oracle** | **1521** |
   | Microsoft SQL Server | 1433 |
   | MySQL / MariaDB | 3306 |
   | PostgreSQL | 5432 |
   | MongoDB | 27017 |
   | Redis | 6379 |

   - IANA-র খাতায় Oracle-এর নামে 2483 (TCP) ও 2484 (TLS সহ) লেখা আছে, কিন্তু বাস্তবে ও পরীক্ষায় উত্তর 1521।

   </blockquote>
   </details>

40. **What is the port address of FTP protocol?** *[BREB Assistant Programmer 2023 CMPCT 33 (ET: N/A)]*  
   (a) 21  
   (b) 23  
   (c) 80  
   (d) 25

   answer: a — 21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 21।** FTP client প্রথমে server-এর 21 নম্বর port-এ যুক্ত হয়।

   **আগে বেসিকটা বুঝি**

   **FTP** (File Transfer Protocol) দিয়ে file upload ও download করা হয়। **Port** হলো server-এর নম্বর দেওয়া দরজা, যা বলে কোন service-এর কাছে যাচ্ছি।

   বেশিরভাগ protocol-এর একটি দরজা, কিন্তু FTP-র দুটি:

   ![FTP client ও server-এর মাঝে port 21-এ control connection, port 20-তে data connection](images/computer-networks-ftp-two-connections-0025.svg)
   *মোটা সবুজ তীরটি দেখুন: যোগাযোগ শুরু হয় port 21 দিয়ে।*

   - **Port 21, control**: login, "তালিকা দাও", "এই file দাও" এসব command যায়। পুরো সময় খোলা থাকে।
   - **Port 20, data**: active mode-এ আসল file যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনে 20 নেই, আছে শুধু 21।
   - ধাপ ২: Client প্রথমে যে port-এ যায় সেটিই FTP-র মূল port, আর তা **21**।
   - ধাপ ৩: কখনো 20 আর 21 দুটোই থাকলে প্রশ্নটি ভালো করে পড়ুন: control বা command চাইলে 21, data চাইলে 20।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 23 হলো Telnet, encryption ছাড়া remote login।
   - (c) 80 হলো HTTP, web page আনে।
   - (d) 25 হলো SMTP, email পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - FTP চলে **TCP**-র উপর, কারণ file-এর প্রতিটি অংশ ঠিকমতো পৌঁছানো চাই।
   - 21 = control, 20 = data (active mode)।
   - TFTP = UDP 69, SFTP = port 22, FTPS = port 990।
   - Command আর data আলাদা connection-এ যায়, তাই FTP-র control **out-of-band**।

   </blockquote>
   </details>

41. **DNS port number is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 53 (ET: N/A)]*  
   (ক) 63  
   (খ) 21  
   (গ) 53  
   (ঘ) 24

   answer: গ — 53  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) 53।** DNS server 53 নম্বর port-এ প্রশ্ন নেয় ও উত্তর দেয়।

   **আগে বেসিকটা বুঝি**

   আপনি লেখেন `www.example.com`, কিন্তু computer চেনে সংখ্যার ঠিকানা, অর্থাৎ **IP address**। নাম থেকে এই IP বের করে দেয় **DNS** (Domain Name System)।

   একটি server-এ একসাথে web, email, DNS সব চলতে পারে। তাই প্রতিটির আলাদা **port number** থাকে। DNS-এর নম্বর 53।

   **মনে রাখার সহজ উপায়**

   DNS-কে দিনে অসংখ্যবার ছোট ছোট প্রশ্ন করা হয়: "এই নামের IP কত?" তাই সে সাধারণত দ্রুত **UDP** ব্যবহার করে। তবে দুটি সময়ে একই 53 নম্বরে **TCP** লাগে:

   - **Zone transfer**: এক DNS server থেকে আরেকটিতে পুরো তালিকা copy করা।
   - **বড় উত্তর**: UDP-তে উত্তর ধরে না এমন হলে। আগের নিয়মে UDP-র সীমা ছিল 512 byte; এখন **EDNS** থাকলে আরও বড়ও যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 63 DNS-এর নয়। 53-এর মতো দেখতে বলে অপশনে রাখা।
   - (খ) 21 হলো FTP-র control port।
   - (ঘ) 24 রাখা আছে private mail system-এর জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   - DNS = port 53, UDP **ও** TCP দুটোই।
   - DNS over TLS (DoT) = 853; DNS over HTTPS (DoH) = 443। এ দুটিতে DNS-এর প্রশ্নও encrypt হয়ে যায়।
   - Record: A = IPv4, AAAA = IPv6, MX = mail server, CNAME = alias, NS = name server, PTR = IP থেকে নাম।

   </blockquote>
   </details>

42. **Who is controlling "Domain" in the world?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 56 (ET: N/A)]*  
   (ক) CCNA  
   (খ) WWW3  
   (গ) ICANN  
   (ঘ) ISDN

   answer: গ — ICANN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) ICANN।** সারা বিশ্বের domain name ব্যবস্থার সমন্বয় করে ICANN।

   **আগে বেসিকটা বুঝি**

   **Domain** হলো website-এর নাম, যেমন `google.com`। একই নাম দুজন পেলে browser বুঝবে না কার site-এ যেতে হবে। তাই একটি প্রতিষ্ঠান দরকার, যে নিয়ম ঠিক রাখবে যেন প্রতিটি নাম একটিই হয়।

   সেই প্রতিষ্ঠান **ICANN**, পুরো নাম Internet Corporation for Assigned **Names** and **Numbers**। Names মানে domain name, Numbers মানে IP address।

   **মনে রাখার সহজ উপায়**

   নামের "Names and Numbers" মনে রাখুন। ICANN 1998 সালে তৈরি একটি **nonprofit** (লাভের জন্য নয় এমন) প্রতিষ্ঠান, প্রধান কার্যালয় যুক্তরাষ্ট্রের Los Angeles-এ। এর কাজ:

   - DNS-এর সবচেয়ে উপরের তালিকা, অর্থাৎ **root zone**-এর সমন্বয়।
   - নতুন top-level domain অনুমোদন, যেমন `.app`।
   - যারা domain বিক্রি করে, সেই **registrar**-দের স্বীকৃতি দেওয়া।
   - **IANA**-র কাজের মাধ্যমে IP address-এর বড় বড় ভাগ বণ্টন।

   ICANN Internet-এর মালিক নয়। সে শুধু নাম আর নম্বরের শৃঙ্খলা রাখে।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) CCNA একটি Cisco-র certificate (Cisco Certified Network Associate), প্রতিষ্ঠান নয়।
   - (খ) WWW3 নামে এমন কোনো সংস্থা নেই। WWW হলো World Wide Web, আর web-এর মান ঠিক করে W3C।
   - (ঘ) ISDN (Integrated Services Digital Network) টেলিফোন লাইনে digital voice ও data পাঠানোর পুরোনো প্রযুক্তি।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংস্থা | কাজ |
   |---|---|
   | ICANN | domain name ও IP address-এর সমন্বয় |
   | IANA | root zone, IP-র ভাগ, port number-এর খাতা |
   | APNIC | এশিয়া-প্রশান্ত অঞ্চলে IP address বণ্টন |
   | IETF | Internet-এর নিয়মের দলিল (RFC) তৈরি |
   | W3C | web-এর মান, যেমন CSS |

   - বাংলাদেশের `.bd` domain-এর registry চালায় **BTCL**। IANA-র খাতায় এর manager হিসেবে আছে ডাক ও টেলিযোগাযোগ বিভাগ।

   </blockquote>
   </details>

43. **Which protocol assigns IP address to the client connected in the internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)]*  
   (ক) DHCP  
   (খ) IP  
   (গ) RFC  
   (ঘ) WWW

   answer: ক — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) DHCP।** Client network-এ যুক্ত হলে তাকে IP address দেয় DHCP।

   **আগে বেসিকটা বুঝি**

   - **Client** মানে যে device সেবা চায়, যেমন আপনার laptop বা phone।
   - **IP address** হলো network-এ তার ঠিকানা। এটি ছাড়া সে তথ্য পাঠাতে বা পেতে পারে না।
   - **Assign** করা মানে বরাদ্দ দেওয়া।

   এখানে দুটি জিনিস আলাদা করুন: **IP** হলো ঠিকানার ব্যবস্থা, আর **DHCP** (Dynamic Host Configuration Protocol) হলো যে সেই ঠিকানা বিলি করে। বাড়ির নম্বর আর নম্বর দেওয়া অফিস যেমন এক জিনিস নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নতুন client-এর IP নেই, তাই সে সবাইকে ডেকে (**broadcast**) DHCP server খোঁজে।
   - ধাপ ২: DHCP server নিজের খালি IP-র তালিকা (**pool**) থেকে একটি দিতে চায়।
   - ধাপ ৩: Client রাজি হলে IP-টি নির্দিষ্ট সময়ের জন্য তার হয়। এই মেয়াদকে **lease** বলে।
   - ধাপ ৪: সাথে subnet mask, default gateway আর DNS server-এর ঠিকানাও পায়।

   অর্থাৎ প্রশ্নে বলা কাজটি পুরোপুরি DHCP-র।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) IP (Internet Protocol) ঠিকানা দেখে packet বয়ে নেয়, কিন্তু ঠিকানা বিলি করে না।
   - (গ) RFC (Request for Comments) হলো Internet-এর নিয়ম লেখা দলিল, protocol নয়।
   - (ঘ) WWW (World Wide Web) হলো link দিয়ে জোড়া web page-এর জগৎ।

   **পরীক্ষার জন্য মনে রাখুন**

   - DORA: Discover, Offer, Request, Acknowledge।
   - UDP port 67 (server) ও 68 (client)। পুরোনো BOOTP-ও এই port দুটিই ব্যবহার করত।
   - অন্য network-এর DHCP server-এ অনুরোধ পৌঁছে দেয় **DHCP relay agent**।
   - Server সাড়া না দিলে Windows নেয় `169.254.x.x` (APIPA)।

   </blockquote>
   </details>

44. **In an email address "abc@xxx.bd", the portion 'xxx' indicate** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 486], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) Domain name  
   (খ) TCPAP layer name  
   (গ) Domain type  
   (ঘ) Protocol name

   answer: ক — Domain name  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Domain name।** `@`-এর পরের অংশে থাকে প্রতিষ্ঠানের নাম, আর `xxx` ঠিক সেই জায়গায় আছে।

   **আগে বেসিকটা বুঝি**

   `abc@xxx.bd` ঠিকানাটি তিন টুকরা করে দেখি:

   ![abc@xxx.bd ঠিকানার তিন অংশ: abc user-এর নাম, xxx domain name, bd দেশের code](images/computer-networks-email-address-parts-0044.svg)
   *সবুজ অংশটি দেখুন: প্রশ্নে এটিই জানতে চাওয়া হয়েছে।*

   - `abc` হলো **local part**, মানে যার mailbox তার নাম।
   - `@` পড়তে হয় "at"। এটি user আর mail server-এর ঠিকানাকে আলাদা করে।
   - `xxx.bd` হলো **domain**, মানে কোন প্রতিষ্ঠানের mail system-এ mailbox-টি আছে। এর ভেতরে `xxx` প্রতিষ্ঠানের নিজের নাম, আর `.bd` মানে Bangladesh।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `xxx` আছে `@`-এর পরে, তাই এটি user-এর নাম নয়, domain-এর অংশ।
   - ধাপ ২: domain-এর শেষ টুকরা `.bd` দেশ বোঝায়। একে **TLD** (Top-Level Domain) বলে।
   - ধাপ ৩: তার আগের `xxx` হলো নির্দিষ্ট প্রতিষ্ঠানের নাম, অর্থাৎ **domain name**।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) লেখাটি আসলে "TCP/IP layer name" হওয়ার কথা, ছাপায় ভুল আছে। Email address-এ কোনো layer-এর নাম লেখা হয় না।
   - (গ) Domain type বোঝায় শেষের অংশ, যেমন `.bd` (দেশ), `.com` (commercial), `.edu` (শিক্ষা প্রতিষ্ঠান)।
   - (ঘ) SMTP বা POP3-এর মতো protocol-এর নাম ঠিকানার ভেতরে থাকে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Email address-এর গঠন: `local-part@domain`।
   - Local part সর্বোচ্চ 64 character।
   - Generic TLD: `.com`, `.org`, `.net`, `.edu`, `.gov`। Country TLD: `.bd`, `.in`, `.uk`।
   - কোন server ওই domain-এর mail নেয়, তা বলে দেয় DNS-এর **MX record**।

   </blockquote>
   </details>

45. **Which protocol assigns IP addresses to clients connected to the Internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (a) DHCP  
   (b) IP  
   (c) RFC  
   (d) WWW

   answer: a — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) DHCP।** Network-এ নতুন কোনো client এলে DHCP তাকে নিজে থেকেই একটি IP address দেয়।

   **আগে বেসিকটা বুঝি**

   - **Client** মানে যে device সেবা নেয়, যেমন আপনার laptop বা phone।
   - **IP address** হলো network-এ ওই device-এর ঠিকানা। এটি ছাড়া কোনো data তার কাছে পৌঁছাবে না।
   - **Assign** মানে বরাদ্দ করা।

   বাসার Wi-Fi-তে phone যুক্ত করার সময় আপনি কখনো হাতে IP লেখেন না। তবু phone একটি IP পেয়ে যায়। সাধারণত router-এর ভেতরে থাকা একটি **DHCP server** কাজটি করে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Phone network-এ ঢুকে সবার উদ্দেশে জানতে চায়, কেউ তাকে IP দিতে পারে কি না।
   - ধাপ ২: DHCP server নিজের খালি IP-র তালিকা (**pool**) থেকে একটি বেছে দেয়।
   - ধাপ ৩: IP-টি দেওয়া হয় নির্দিষ্ট সময়ের জন্য, যাকে **lease** বলে। সময় ফুরানোর আগে renew না করলে IP আবার pool-এ ফিরে যায়।

   তাই client-কে IP address দেওয়ার protocol হলো **DHCP** (Dynamic Host Configuration Protocol)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) IP protocol ওই ঠিকানা ব্যবহার করে packet পৌঁছে দেয়, কিন্তু ঠিকানা বরাদ্দ করে না। নামে "IP" দেখে এখানেই ভুল হয়।
   - (c) RFC (Request for Comments) হলো Internet-এর নিয়ম লেখা document, কোনো protocol নয়।
   - (d) WWW (World Wide Web) হলো একে অন্যের সঙ্গে link করা web page-এর জগৎ।

   **পরীক্ষার জন্য মনে রাখুন**

   - DHCP চলে UDP-তে: server port **67**, client port **68**।
   - চার ধাপ **DORA**: Discover, Offer, Request, Acknowledge।
   - DHCP server সাড়া না দিলে Windows নিজেই `169.254.x.x` ঠিকানা নেয়। এর নাম **APIPA**।
   - ARP দেয় IP থেকে MAC address। NAT private IP-কে public IP-তে বদলায়। এরা কেউ client-কে IP বরাদ্দ করে না।

   </blockquote>
   </details>

46. **DHCP is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*  
   a) Dynamic Host Control Protocol  
   b) Distributed Host Configuration Protocol  
   c) Dynamic Host Configuration Protocol  
   d) Domain Host Configuration Protocol

   answer: c — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Dynamic Host Configuration Protocol।** DHCP-র চারটি অক্ষর এই চারটি শব্দ থেকেই এসেছে।

   **আগে বেসিকটা বুঝি**

   DHCP হলো এমন একটি protocol (কথা বলার নিয়ম), যা network-এ আসা device-কে নিজে থেকে IP address আর দরকারি setting দিয়ে দেয়। তাই কাউকে প্রতিটি computer-এ হাতে setting বসাতে হয় না।

   **মনে রাখার সহজ উপায়**

   পুরো নামটাই তার কাজের বর্ণনা:

   | অক্ষর | শব্দ | মানে |
   |---|---|---|
   | D | Dynamic | নিজে থেকে দেওয়া হয়, পরে বদলাতেও পারে |
   | H | Host | network-এর যেকোনো device: PC, phone, printer |
   | C | Configuration | setting বসানো: IP, subnet mask, gateway, DNS |
   | P | Protocol | নিয়ম |

   এক বাক্যে: "Host-এর Configuration, Dynamic-ভাবে।"

   **বাকি অপশনগুলো কেন ভুল**

   - a) এখানে C-কে **Control** করা হয়েছে। DHCP device-কে নিয়ন্ত্রণ করে না, setting দেয়, তাই Configuration।
   - b) D মানে **Distributed** (ছড়ানো) নয়, Dynamic।
   - d) **Domain** শব্দটি DNS-এর (Domain Name System), DHCP-র নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - DHCP একটি Application Layer protocol, UDP port **67** (server) ও **68** (client)।
   - বার্তার ক্রম **DORA**: Discover, Offer, Request, Acknowledge।
   - DHCP এসেছে পুরোনো **BOOTP** (Bootstrap Protocol)-এর উন্নত রূপ হিসেবে।
   - কাছাকাছি পূর্ণরূপ: DNS = Domain Name System, ARP = Address Resolution Protocol।

   </blockquote>
   </details>

47. **A DNS client is called a ____________** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 116 (ET: N/A)]*  
   a) DNS updater  
   b) DNS resolver  
   c) DNS handler  
   d) DNS host

   answer: b — DNS resolver  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DNS resolver।** আপনার computer-এর যে অংশ DNS-কে প্রশ্ন করে, তার নাম resolver।

   **আগে বেসিকটা বুঝি**

   - **DNS** (Domain Name System) নাম থেকে IP address বের করে দেয়, যেমন `www.example.com`-এর IP কত।
   - যে প্রশ্ন করে সে **client**, যে উত্তর দেয় সে **server**।
   - **Resolve** মানে সমাধান করা। নামটিকে IP address-এ "সমাধান" করে বলেই নাম **resolver**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Browser-এর একটি নামের IP দরকার। সে নিজে DNS server খোঁজে না, operating system-এর ভেতরের ছোট একটি software-কে বলে। এটিই DNS client, নাম **stub resolver**।
   - ধাপ ২: Stub resolver প্রশ্নটি পাঠায় একটি **recursive resolver**-এর কাছে। এটি সাধারণত ISP-র server, অথবা `8.8.8.8`-এর মতো public server।
   - ধাপ ৩: Recursive resolver অন্য server ঘুরে শেষ উত্তরটি এনে দেয়।

   ![PC থেকে DNS resolver, সেখান থেকে root, TLD ও authoritative server, শেষে IP ফেরত](images/computer-networks-dns-lookup-0003.svg)
   *PC-র পাঠানো 1 নম্বর তীরটি দেখুন: PC-র ভেতরের stub resolver-ই এই প্রশ্ন পাঠায়।*

   **বাকি অপশনগুলো কেন ভুল**

   - a) DNS updater: DNS-এর record বদলানোকে dynamic update বলে, কিন্তু client-এর নাম updater নয়।
   - c) DNS handler বলে DNS-এ কোনো প্রচলিত অংশ নেই।
   - d) DNS host-ও client-এর নাম নয়। Host মানে network-এর যেকোনো device।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Recursive query**: "শেষ উত্তরটাই এনে দাও।" PC সাধারণত resolver-কে এভাবে বলে।
   - **Iterative query**: server উত্তর না জানলে বলে দেয় পরে কার কাছে যেতে হবে।
   - পাওয়া উত্তর cache-এ থাকে **TTL** (Time To Live) পর্যন্ত।
   - DNS-এর port **53**।

   </blockquote>
   </details>

48. **A DNS response is classified as ____ if the information comes from a cache memory.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 932]*  
   (a) Authoritative  
   (b) Recursive  
   (c) Unauthoritative  
   (d) Iterative

   answer: c — Unauthoritative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Unauthoritative।** উত্তরটি মূল server থেকে নয়, cache-এ রাখা একটি copy থেকে এসেছে, তাই এটি unauthoritative।

   **আগে বেসিকটা বুঝি**

   - **DNS response** মানে "এই নামের IP address কত?" প্রশ্নের উত্তর।
   - **Authoritative server**: যে server-এ কোনো domain-এর আসল record রাখা থাকে। Authority মানে কর্তৃত্ব, অর্থাৎ তার কথাই আসল।
   - **Cache**: একবার পাওয়া উত্তর কিছু সময়ের জন্য জমা রাখার জায়গা। পরে একই প্রশ্ন এলে আর দূরে যেতে হয় না।

   উদাহরণ: স্কুলের অফিস থেকে result জানলে সেটি আসল উৎস। বন্ধুর খাতায় টুকে রাখা result দেখলে সেটি copy। Cache হলো বন্ধুর খাতা।

   **এবার প্রশ্নটা সমাধান করি**

   ![Authoritative server-এর উত্তর আসল, resolver-এর cache থেকে আসা উত্তর unauthoritative](images/computer-networks-dns-cache-answer-0048.svg)
   *নিচের পথটি দেখুন: resolver আসল server-এ না গিয়ে নিজের cache থেকেই উত্তর দিচ্ছে।*

   - ধাপ ১: Resolver আগে `example.com`-এর IP জেনেছিল এবং cache-এ রেখেছে।
   - ধাপ ২: আপনি একই নাম চাইলে সে cache থেকে সঙ্গে সঙ্গে উত্তর দেয়।
   - ধাপ ৩: এই resolver ওই domain-এর মালিক server নয়। তাই response-এ **AA** (Authoritative Answer) চিহ্নটি থাকে না, আর উত্তরটি হয় **unauthoritative** (বা non-authoritative)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Authoritative হতো, যদি উত্তরটি domain-এর নিজের server থেকে আসত।
   - (b) Recursive হলো **query**-র ধরন: server-কে পুরো উত্তর এনে দিতে বলা।
   - (d) Iterative-ও query-র ধরন: server পরের server-এর ঠিকানা বলে দেয়। উত্তর কোথা থেকে এল, তা এ দুটি বলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - AA flag = 1 হলে authoritative, 0 হলে নয়।
   - Record কতক্ষণ cache-এ থাকবে তা ঠিক করে **TTL** (Time To Live)।
   - `nslookup` চালালে প্রায়ই "Non-authoritative answer" দেখা যায়। এটি error নয়।
   - Cache-এর লাভ: উত্তর দ্রুত আসে, উপরের server-এ চাপ কমে।

   </blockquote>
   </details>

49. **An email contains a textual birthday greeting, a picture of a cake, and a song. The order is not important. What is the Content-type?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 932]*  
   (a) Multipart/digest  
   (b) Multipart/alternative  
   (c) Multipart/mixed  
   (d) Multipart/parallel

   answer: d — Multipart/parallel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Multipart/parallel।** Email-এ কয়েকটি আলাদা জিনিস আছে, আর তাদের ক্রমের কোনো গুরুত্ব নেই।

   **আগে বেসিকটা বুঝি**

   - শুরুতে email-এ শুধু সাধারণ text পাঠানো যেত। ছবি, গান পাঠানোর নিয়ম যোগ করেছে **MIME** (Multipurpose Internet Mail Extensions)।
   - **Content-Type** হলো email-এর header-এ লেখা একটি label, যা বলে ভেতরে কী ধরনের জিনিস আছে। লেখা হয় `type/subtype` আকারে।
   - **multipart** মানে email-টির ভেতরে একাধিক অংশ (part) আছে। Subtype বলে দেয়, অংশগুলোর মধ্যে সম্পর্ক কী।

   **এবার প্রশ্নটা সমাধান করি**

   ![Email-এর তিনটি অংশ, text, ছবি ও গান, পাশাপাশি; ক্রমের গুরুত্ব নেই](images/computer-networks-mime-parallel-0049.svg)
   *তিনটি অংশ পাশাপাশি আছে, আগে-পরে নেই। এটাই parallel।*

   - ধাপ ১: অংশ তিনটি: শুভেচ্ছার text, cake-এর ছবি, একটি গান। একাধিক অংশ, তাই `multipart`।
   - ধাপ ২: তিনটি আলাদা জিনিস, একই জিনিসের তিন রূপ নয়। তাই `alternative` বাদ।
   - ধাপ ৩: প্রশ্ন বলেছে "order is not important"। RFC 2046 অনুযায়ী `multipart/parallel`-এ অংশগুলোর ক্রমের গুরুত্ব নেই। তাই উত্তর **(d)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `digest`: অনেকগুলো আস্ত email একসঙ্গে, যেমন mailing list-এর সারসংকলন।
   - (b) `alternative`: **একই** বার্তার কয়েকটি রূপ, যেমন plain text ও HTML। পাঠকের program একটি বেছে দেখায়।
   - (c) `mixed`: আলাদা আলাদা অংশ, কিন্তু নির্দিষ্ট **ক্রমে**। "Order" কথাটি না পড়লে এখানেই ভুল হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Subtype | অংশগুলো কেমন | ক্রম জরুরি? |
   |---|---|---|
   | `mixed` | আলাদা জিনিস | হ্যাঁ |
   | `parallel` | আলাদা জিনিস | না |
   | `alternative` | একই জিনিসের নানা রূপ | হ্যাঁ, সবচেয়ে ভালোটি শেষে |
   | `digest` | অনেক email | |

   - বাস্তবে attachment-সহ email-এ বেশিরভাগ সময় `multipart/mixed` দেখা যায়।
   - ছবি বা গানের মতো binary data-কে text বানাতে সাধারণত **Base64** encoding লাগে।

   </blockquote>
   </details>

50. **_______ is a client-server program that provides and IP address, subnet mask, IP address of a router, and IP address of a name server to a computer.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 933]*  
   (a) NAT  
   (b) DHCP  
   (c) CIDR  
   (d) ISP

   answer: b — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DHCP।** একটি computer-এর network-এ চলতে যে চারটি setting লাগে, DHCP একসঙ্গে সবগুলো দিয়ে দেয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে চারটি জিনিসের নাম আছে। আগে জানি কোনটি কী কাজে লাগে:

   | Setting | সহজ কথায় |
   |---|---|
   | IP address | computer-এর নিজের ঠিকানা |
   | Subnet mask | কোন কোন ঠিকানা তার নিজের network-এর, সেটা বোঝার মাপকাঠি |
   | Router-এর IP | network-এর বাইরে যাওয়ার দরজা, একে **default gateway**-ও বলে |
   | Name server-এর IP | DNS server, যে নাম থেকে IP খুঁজে দেয় |

   **Client-server program** মানে একজন চায় (client), আরেকজন দেয় (server)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নতুন computer চালু হলো। তার এই চারটির একটিও নেই। তার DHCP client সাহায্য চায়।
   - ধাপ ২: DHCP server একটি খালি IP বেছে নেয়।
   - ধাপ ৩: IP-র সঙ্গে বাকি তিনটি setting-ও পাঠিয়ে দেয়। Computer এখন Internet চালাতে প্রস্তুত।

   ![DHCP-র চার বার্তা: DISCOVER, OFFER, REQUEST, ACKNOWLEDGE](images/computer-networks-dhcp-dora-0002.svg)
   *Client আর server-এর এই চার বার্তার মধ্যেই setting-গুলো চলে আসে।*

   **বাকি অপশনগুলো কেন ভুল**

   - (a) NAT (Network Address Translation) router-এ বসে private IP-কে public IP-তে বদলায়। Computer-এ setting বসায় না।
   - (c) CIDR (Classless Inter-Domain Routing) হলো IP address-এর ভাগ লেখার নিয়ম, যেমন `192.168.1.0/24`। এটি কোনো program নয়।
   - (d) ISP (Internet Service Provider) হলো Internet সংযোগ দেওয়া কোম্পানি।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে "IP address, subnet mask, router, name server" একসঙ্গে দেখলেই উত্তর DHCP।
   - Port: server UDP **67**, client UDP **68**।
   - DHCP তিনভাবে IP দিতে পারে: automatic (স্থায়ী), dynamic (lease-এ), manual (MAC address দেখে নির্দিষ্ট IP)।
   - অন্য subnet-এর server-এর কাছে বার্তা পৌঁছে দেয় **DHCP relay agent**।

   </blockquote>
   </details>

51. **Which of the following services uses both TCP and UDP ports?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 106 (ET: N/A)], [NPU PreliAna clouditorg exam], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 935]*  
   (a) DNS  
   (b) TFTP  
   (c) SSH  
   (d) TELNET

   answer: a — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) DNS।** ছোট প্রশ্নোত্তরে DNS UDP ব্যবহার করে, আর বড় data পাঠাতে TCP।

   **আগে বেসিকটা বুঝি**

   TCP আর UDP হলো data বহন করার দুটি উপায়:

   - **TCP**: আগে connection করে, তারপর পাঠায়। কিছু হারালে আবার পাঠায়। নির্ভরযোগ্য, তবে শুরু হতে একটু সময় লাগে। যেন registered post।
   - **UDP**: connection ছাড়াই সরাসরি পাঠায়। দ্রুত, তবে পৌঁছানোর নিশ্চয়তা দেয় না। যেন সাধারণ চিঠি।

   **Port** হলো computer-এর ভেতরে কোন service data পাবে তার নম্বর। বেশিরভাগ service এই দুই উপায়ের একটিই ব্যবহার করে।

   **এবার প্রশ্নটা সমাধান করি**

   DNS নাম থেকে IP বের করে দেয়, আর তার দুই রকম কাজ আছে:

   - ধাপ ১: সাধারণ প্রশ্ন, "এই নামের IP কত?" প্রশ্নও ছোট, উত্তরও ছোট। তাই **UDP port 53**। হারালে আবার জিজ্ঞেস করলেই হয়।
   - ধাপ ২: উত্তর একটি UDP message-এ না আঁটলে (পুরোনো সীমা 512 byte) client আবার **TCP port 53**-এ জিজ্ঞেস করে।
   - ধাপ ৩: এক DNS server আরেকটির সব record copy করলে তাকে **zone transfer** বলে। এখানে কিছু বাদ পড়া চলবে না, তাই এটিও TCP।

   অপশনগুলোর মধ্যে দুটোই ব্যবহার করে শুধু **DNS**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) TFTP শুধু UDP, port 69।
   - (c) SSH শুধু TCP, port 22।
   - (d) TELNET শুধু TCP, port 23।

   **পরীক্ষার জন্য মনে রাখুন**

   | শুধু TCP | শুধু UDP | দুটোই |
   |---|---|---|
   | HTTP 80, HTTPS 443 | DHCP 67/68 | **DNS 53** |
   | FTP 20/21, SSH 22 | TFTP 69 | |
   | Telnet 23, SMTP 25 | SNMP 161/162 | |
   | POP3 110, IMAP 143 | NTP 123, RIP 520 | |

   - সূত্র: ছোট প্রশ্ন UDP, zone transfer TCP।

   </blockquote>
   </details>

52. **What is the full form of SMTP?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945]*  
   a. Single Mail Text Protocol  
   b. Single Mail Transfer Problem  
   c. Simple Mail Transfer Protocol  
   d. Simple Mail Textual Protocol

   answer: c — Simple Mail Transfer Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Simple Mail Transfer Protocol।** Email এক জায়গা থেকে আরেক জায়গায় পাঠানোর সহজ নিয়ম, নামটির মানে এটাই।

   **আগে বেসিকটা বুঝি**

   SMTP email **পাঠানোর** protocol। আপনি Send চাপলে SMTP দুই জায়গায় কাজ করে:

   - আপনার mail program থেকে আপনার mail server পর্যন্ত,
   - তারপর আপনার mail server থেকে প্রাপকের mail server পর্যন্ত।

   **মনে রাখার সহজ উপায়**

   | অক্ষর | শব্দ | মানে |
   |---|---|---|
   | S | Simple | সহজ; কয়েকটি সাধারণ text command দিয়ে চলে |
   | M | Mail | চিঠি |
   | T | Transfer | এক জায়গা থেকে আরেক জায়গায় নেওয়া |
   | P | Protocol | নিয়ম |

   HTTP আর FTP-র T, P-ও একই: **Transfer Protocol**। তিনটি একসঙ্গে মনে রাখুন।

   **বাকি অপশনগুলো কেন ভুল**

   - a. S মানে Single নয়, Simple। আর T মানে Text নয়, Transfer।
   - b. Single ভুল, আর শেষের P কখনো Problem হতে পারে না।
   - d. শুধু একটি শব্দ আলাদা: Textual নয়, Transfer। তাড়াহুড়ায় এটাই সবচেয়ে বিভ্রান্ত করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - SMTP চলে TCP-তে: server থেকে server port **25**, client থেকে server port **587**, নিরাপদ port 465।
   - SMTP শুধু পাঠায় (push)। Mail নামায় **POP3** (110) বা **IMAP** (143)।
   - MIME = Multipurpose Internet Mail Extensions, এটি ছবি বা file attach করতে দেয়।
   - **SNMP** (Simple Network Management Protocol) আলাদা জিনিস: network device নজরে রাখে। SMTP-র সঙ্গে গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>

53. **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 175 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 946], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a. ARP  
   b. RIP  
   c. SMTP  
   d. DHCP

   answer: d — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) DHCP।** "Dynamically assign" মানে নিজে থেকে IP address দেওয়া, আর এটাই DHCP-র কাজ।

   **আগে বেসিকটা বুঝি**

   একটি computer দুইভাবে IP address পেতে পারে:

   - **Static**: কেউ হাতে লিখে দেয়। না বদলালে একই থাকে।
   - **Dynamic**: network-এ ঢোকার সময় নিজে থেকে পায়, কিছু সময়ের জন্য। পরে অন্য IP-ও পেতে পারে।

   **TCP/IP network** মানে যে network TCP/IP নিয়মে চলে। Internet, অফিসের LAN, বাসার Wi-Fi সবই এই ধরনের।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "dynamically assigns"।
   - ধাপ ২: এই কাজে একটি server লাগে, যার কাছে খালি IP-র তালিকা (**pool**) আছে। নতুন host এলে সে একটি ধার দেয়, সময় ফুরালে ফেরত নেয়।
   - ধাপ ৩: Server-টি যে নিয়মে চলে তা হলো **DHCP** (Dynamic Host Configuration Protocol)। নামের প্রথম শব্দটিই প্রশ্নে আছে।

   ধরুন pool-এ 100টি IP আছে। সকালে যারা অফিসে আসেন তারা নেন, চলে গেলে lease শেষে IP ফেরত আসে, পরে অন্যরা সেগুলো পান।

   **বাকি অপশনগুলো কেন ভুল**

   - a. ARP একটি **জানা** IP address থেকে MAC address (network card-এর ঠিকানা) বের করে। নতুন IP দেয় না।
   - b. RIP router-দের মধ্যে পথের তথ্য আদান-প্রদান করে।
   - c. SMTP email পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কাজ |
   |---|---|
   | DHCP | host-কে IP, subnet mask, gateway, DNS দেয় |
   | ARP | IP → MAC |
   | RARP | MAC → IP (পুরোনো; পরে BOOTP, তারপর DHCP এসেছে) |
   | DNS | নাম → IP |
   | NAT | private IP ↔ public IP |
   | RIP | hop গুনে পথ বাছে, সর্বোচ্চ 15 hop |

   - DHCP: UDP **67** (server), **68** (client)।

   </blockquote>
   </details>

54. **Which protocol is used to send a destination network unknown message back to the originating host?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 76 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a. TCP  
   b. ARP  
   c. ICMP  
   d. BootP

   answer: c — ICMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) ICMP।** Packet-এর গন্তব্যের পথ না পেলে router ICMP দিয়ে প্রেরককে খবরটি জানায়।

   **আগে বেসিকটা বুঝি**

   - Internet-এ data যায় ছোট ছোট **packet** হয়ে। পথে **router** ঠিক করে packet কোন দিকে যাবে।
   - **IP** শুধু packet পাঠায়। কোনো সমস্যা হলে সেটি জানানোর ব্যবস্থা তার নিজের নেই।
   - সেই খবর দেওয়ার কাজ করে **ICMP** (Internet Control Message Protocol)। এটি যেন ডাকপিয়নের ফেরত চিরকুট: "ঠিকানা পাওয়া যায়নি।"

   **এবার প্রশ্নটা সমাধান করি**

   ![Host-এর packet router-এ পৌঁছাল; router-এর কাছে পথ নেই, তাই ICMP type 3 বার্তা host-এ ফেরত](images/computer-networks-icmp-unreachable-0054.svg)
   *লাল তীরটি দেখুন: খবর ফিরছে packet যে পাঠিয়েছিল তার কাছে।*

   - ধাপ ১: একটি host এমন network-এ packet পাঠাল, যার পথ router জানে না।
   - ধাপ ২: Router packet-টি ফেলে দেয় (drop)।
   - ধাপ ৩: তারপর originating host-কে, মানে যে পাঠিয়েছে তাকে, **ICMP Destination Unreachable** বার্তা পাঠায়। এর নম্বর type 3, আর "network unreachable" হলো code 0।

   **বাকি অপশনগুলো কেন ভুল**

   - a. TCP দুই প্রান্তের program-এর মধ্যে data নির্ভরযোগ্যভাবে পৌঁছায়। Router এটি দিয়ে পথের সমস্যা জানায় না।
   - b. ARP নিজের network-এর ভেতরে IP থেকে MAC address বের করে।
   - d. BootP চালু হওয়ার সময় computer-কে IP address দিত। এটি DHCP-র আগের যুগের protocol।

   **পরীক্ষার জন্য মনে রাখুন**

   | ICMP type | মানে | কোথায় কাজে লাগে |
   |---|---|---|
   | 0 / 8 | Echo Reply / Echo Request | `ping` |
   | 3 | Destination Unreachable | পথ বা গন্তব্য নেই |
   | 5 | Redirect | আরও ভালো পথ জানানো |
   | 11 | Time Exceeded | `traceroute` |

   - Type 3-এর code: 0 = network, 1 = host, 2 = protocol, 3 = port unreachable।
   - ICMP Network Layer-এর protocol, এর বার্তা IP packet-এর ভেতরে যায়।

   </blockquote>
   </details>

55. **A receiving host has failed to receive all of the segments that is should acknowledge what can the host do the improve the reliability of this communication session?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Send a different source port number  
   b. Restart the virtual circuit  
   c. Decrease the sequence number  
   d. Decrease the window size

   answer: d — Decrease the window size  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Decrease the window size।** Receiver সামলাতে না পারলে সে বলে দেয় "একবারে কম করে পাঠাও", তাতে segment হারানো কমে।

   **আগে বেসিকটা বুঝি**

   - **Segment**: TCP বড় data-কে যে ছোট টুকরায় ভাগ করে পাঠায়।
   - **ACK** (acknowledgement): receiver-এর জানানো, "এ পর্যন্ত পেয়েছি।"
   - **Window size**: ACK না পেয়েও sender একটানা সর্বোচ্চ কতটা data পাঠাতে পারবে। এই মাপ receiver নিজে জানায়, তার **buffer**-এ (data জমা রাখার জায়গা) কতটা খালি আছে তা দেখে।

   ভাবুন, কেউ আপনার হাতে একবারে 6টি বল ছুড়ছে, আপনি ধরতে পারছেন 3টি। বাকিগুলো পড়ে যাচ্ছে। সমাধান: একবারে 3টি ছুড়তে বলা।

   **এবার প্রশ্নটা সমাধান করি**

   ![Window 6 হলে receiver তিনটি segment হারায়; window 3 হলে সব segment পায়](images/computer-networks-tcp-window-size-0055.svg)
   *উপরের আর নিচের সারি তুলনা করুন: একবারে কম segment এলে একটিও হারায় না (সংখ্যাগুলো উদাহরণ)।*

   - ধাপ ১: Receiver সব segment পায়নি, মানে তার উপর একবারে বেশি data এসে পড়ছে।
   - ধাপ ২: সে ACK-এর সঙ্গে ছোট window size পাঠায়।
   - ধাপ ৩: Sender তখন একবারে কম segment পাঠায়, তারপর ACK-এর জন্য থামে। ফলে segment হারানো কমে, session নির্ভরযোগ্য হয়।

   প্রশ্নের "that is should" আর "do the improve" ছাপার ভুল। হওয়ার কথা "that it should" ও "do to improve"।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Source port number শুধু বলে data কোন program-এর। এটি বদলালে data-র চাপ কমে না।
   - b. Virtual circuit (connection) নতুন করে চালু করলেও window একই থাকলে একই সমস্যা ফিরে আসবে।
   - c. Sequence number হলো byte-এর ক্রমিক নম্বর, গতি কমানোর উপায় নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Flow control**: receiver-কে বাঁচায়, কাজ করে receiver-এর window (**rwnd**) দিয়ে।
   - **Congestion control**: network-কে বাঁচায়, কাজ করে **cwnd** (congestion window) দিয়ে।
   - Sender একবারে পাঠাতে পারে rwnd ও cwnd-এর মধ্যে যেটি **ছোট**, ততটা।
   - Window size 0 মানে "এখন থামো"।

   </blockquote>
   </details>

56. **Which symbol must remain in e-mail address?** *[BREB Assistant Enforcement Coordinator 2021 CMPCT 140 (ET: N/A)]*  
   ক. $  
   খ. N  
   গ. @  
   ঘ. &

   answer: গ — @  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (গ) @।** User-এর নাম আর mail server-এর ঠিকানা আলাদা করতে প্রতিটি email address-এ `@` থাকতেই হয়।

   **আগে বেসিকটা বুঝি**

   Email address-এর গঠন সবসময় এমন: `user@domain`। যেমন `rahim@example.com`:

   - `rahim` = কার mailbox (একে **local part** বলে)
   - `@` = "at", মানে "এখানে আছে"
   - `example.com` = কোন mail system-এ আছে (একে **domain** বলে)

   পুরোটা পড়লে দাঁড়ায়: "rahim, যে আছে example.com-এ।"

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Mail server ঠিকানাটি `@`-এর জায়গায় দুই ভাগ করে।
   - ধাপ ২: ডান পাশ দেখে বোঝে কোন server-এ পাঠাতে হবে, আর বাম পাশ দেখে সেই server বোঝে কার mailbox-এ রাখতে হবে।
   - ধাপ ৩: `@` না থাকলে এই ভাগই করা যায় না, ঠিকানাটি অচল। তাই বাধ্যতামূলক চিহ্ন **@**।

   **বাকি অপশনগুলো কেন ভুল**

   - ক. `$` বাধ্যতামূলক নয়, সাধারণ email address-এ দেখাই যায় না।
   - খ. `N` একটি সাধারণ অক্ষর। নামে থাকতেও পারে, না-ও পারে।
   - ঘ. `&` থাকাও জরুরি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1971 সালে **Ray Tomlinson** ARPANET-এ প্রথম network email পাঠান, আর `@` চিহ্নটি তিনিই বেছে নেন।
   - Local part সর্বোচ্চ 64 character। সাধারণ ঠিকানায় space থাকে না।
   - Domain-এর অংশগুলো আলাদা হয় dot (`.`) দিয়ে, যেমন `mail.example.com.bd`।
   - CC = Carbon Copy। BCC = Blind Carbon Copy, এর প্রাপকদের অন্যরা দেখতে পায় না।

   </blockquote>
   </details>

57. **নিচের কোনটি E-mail protocol?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)]*  
   A) SMTP  
   B) USB  
   C) IOT  
   D) OTB

   answer: A — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) SMTP।** চারটির মধ্যে শুধু SMTP-ই email পাঠানোর নিয়ম।

   **আগে বেসিকটা বুঝি**

   **Protocol** মানে দুটি computer কীভাবে কথা বলবে তার ঠিক করা নিয়ম। যেসব নিয়মে email চলে, সেগুলো হলো **E-mail protocol**। এমন protocol মূলত তিনটি:

   - **SMTP** (Simple Mail Transfer Protocol): email পাঠায়।
   - **POP3** (Post Office Protocol 3): server থেকে email নামিয়ে আনে।
   - **IMAP** (Internet Message Access Protocol): email server-এ রেখেই পড়তে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশনে এই তিনটির কোনটি আছে, খুঁজুন। POP3 বা IMAP নেই।
   - ধাপ ২: আছে **SMTP**। নামের মাঝের **M** মানেই Mail, তাই চেনা সহজ।

   **বাকি অপশনগুলো কেন ভুল**

   - B) USB (Universal Serial Bus) হলো keyboard, pen drive ইত্যাদি লাগানোর সংযোগব্যবস্থা।
   - C) IOT (Internet of Things) হলো ঘরের বাতি, sensor, fridge-এর মতো জিনিসকে Internet-এ যুক্ত করার ধারণা।
   - D) OTB নামে email বা network-এর কোনো পরিচিত protocol নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কাজ | Port | নিরাপদ port |
   |---|---|---|---|
   | SMTP | পাঠানো | 25 / 587 | 465 |
   | POP3 | নামানো | 110 | 995 |
   | IMAP | server-এ রেখে পড়া | 143 | 993 |

   - MIME আলাদা কোনো পাঠানোর protocol নয়; এটি email-এ ছবি, গান বা file যোগ করার নিয়ম।
   - Browser-এ Gmail খুললে browser আর web server-এর মধ্যে চলে HTTP/HTTPS।

   </blockquote>
   </details>

58. **E-mail service এর সাথে সম্পর্কযুক্ত কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Telnet  
   B) SSH  
   C) DHCP  
   D) SMTP

   answer: D — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) SMTP।** Email পাঠানোর কাজ হয় SMTP দিয়ে, বাকি তিনটির কাজ আলাদা।

   **আগে বেসিকটা বুঝি**

   আপনি Send চাপলে email-টি কয়েক ধাপে যায়:

   ![Sender থেকে দুটি mail server হয়ে receiver; প্রথম দুই ধাপে SMTP, শেষ ধাপে POP3 বা IMAP](images/computer-networks-email-path-0005.svg)
   *কমলা তীর দুটি দেখুন: দুটিতেই কাজ করছে SMTP।*

   - আপনার mail program থেকে আপনার mail server, তারপর সেখান থেকে প্রাপকের mail server: এই পথটুকু **SMTP** (Simple Mail Transfer Protocol)।
   - প্রাপক নিজের server থেকে mail পড়েন **POP3** বা **IMAP** দিয়ে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: E-mail service-এর protocol তিনটি: SMTP, POP3, IMAP।
   - ধাপ ২: অপশনে আছে শুধু **SMTP**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Telnet দূরের computer-এ login করে command চালাতে দেয়, কিন্তু সব লেখা খোলা (encrypt ছাড়া) যায়।
   - B) SSH-ও দূর থেকে login দেয়, তবে encrypt করে। তাই এটি Telnet-এর নিরাপদ বদলি।
   - C) DHCP device-কে নিজে থেকে IP address দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SMTP = **push** (ঠেলে পাঠানো)। POP3, IMAP = **pull** (টেনে আনা)।
   - Port: SMTP 25, Telnet 23, SSH 22, DHCP 67/68।
   - যে server software mail এগিয়ে দেয় তার নাম **MTA** (Message Transfer Agent), সে SMTP-তে কথা বলে।
   - যে program-এ আপনি mail লেখেন ও পড়েন তার নাম **User Agent**, যেমন Outlook।

   </blockquote>
   </details>

59. **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 482]*  
   A) IP  
   B) TCP  
   C) UDP  
   D) SMTP

   answer: B — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) TCP।** একটি file-এর প্রতিটি byte ঠিকভাবে পৌঁছাতে হবে, আর সেই নিশ্চয়তা দেয় TCP।

   **আগে বেসিকটা বুঝি**

   - **FTP** (File Transfer Protocol) এক computer থেকে আরেক computer-এ file আনা-নেওয়া করে। এটি Application Layer-এর protocol।
   - FTP নিজে data বহন করে না। নিচের **Transport Layer**-এর একটি protocol-কে দেয়। সেখানে মূল পছন্দ দুটি: **TCP** আর **UDP**।
   - TCP হারানো data আবার পাঠায় আর ক্রম ঠিক রাখে। UDP দ্রুত, কিন্তু পৌঁছানোর নিশ্চয়তা দেয় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি software-এর file-এর মাঝখান থেকে কয়েকটি byte হারালে file-টি নষ্ট হয়ে যেতে পারে।
   - ধাপ ২: তাই এমন বাহক দরকার যে কিছুই হারাতে দেবে না। সেটি **TCP**।
   - ধাপ ৩: FTP দুটি TCP connection খোলে:

   ![FTP client ও server-এর মধ্যে দুটি connection: port 21 control, port 20 data](images/computer-networks-ftp-two-connections-0025.svg)
   *একটি পথে যায় command, অন্যটিতে আসল file।*

   **বাকি অপশনগুলো কেন ভুল**

   - A) IP আরও নিচের Network Layer-এর। TCP নিজেও IP-র উপর চলে, তাই IP পুরো ভুল কথা নয়। কিন্তু FTP সরাসরি যে protocol বেছে নেয় সেটি TCP।
   - C) UDP ব্যবহার করে **TFTP** (Trivial FTP), port 69। নাম কাছাকাছি বলে এখানে ভুল হয়।
   - D) SMTP email পাঠায়। এটি FTP-র মতোই Application Layer-এর, বাহক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | বাহক | Port |
   |---|---|---|
   | FTP | TCP | 21 (control), 20 (data) |
   | TFTP | UDP | 69 |
   | SFTP | TCP (SSH-এর ভেতরে) | 22 |

   - Port 20 লাগে **active mode**-এ। **Passive mode**-এ client নিজেই data connection খোলে।

   </blockquote>
   </details>

60. **Consider the activities A1, A2 and A3 related to email:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1002]*  
   A1: Send an email from a mail client to a mail server  
   A2: download an email from mailbox server to a mail client  
   A3: Checking email in a web browser  
   Which is the application level protocols used in each activity?  
   a) A1: HTTP A2: SMTP A3: POP  
   b) A1: SMTP A2: FTP A3: HTTP  
   c) A1: SMTP A2: POP A3: HTTP  
   d) A1: POP A2: SMTP A3: IMAP

   answer: c — A1: SMTP A2: POP A3: HTTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) A1: SMTP A2: POP A3: HTTP।** Mail পাঠায় SMTP, নামায় POP, আর browser সবসময় কথা বলে HTTP-তে।

   **আগে বেসিকটা বুঝি**

   - **Mail client**: যে program-এ mail লেখেন বা পড়েন, যেমন Outlook।
   - **Mail server**: যে computer mail গ্রহণ করে, পাঠায় ও জমা রাখে।
   - **Web browser**: Chrome বা Firefox। এটি web page দেখায়।

   কোন কাজে কে কার সঙ্গে কথা বলছে, সেটা ধরতে পারলেই protocol বের হয়ে যায়।

   **এবার প্রশ্নটা সমাধান করি**

   ![A1 তীরে SMTP client থেকে server, A2 তীরে POP server থেকে client, A3 তীরে HTTP browser ও server-এর মধ্যে](images/computer-networks-email-three-activities-0060.svg)
   *তীরের দিক দেখুন: A1 server-এর দিকে যাচ্ছে, A2 server থেকে আসছে।*

   - ধাপ ১, **A1**: client থেকে server-এ mail পাঠানো। ঠেলে পাঠানোর (push) কাজ, তাই **SMTP**।
   - ধাপ ২, **A2**: mailbox থেকে client-এ mail নামানো। টেনে আনার (pull) কাজ, তাই **POP** (বা IMAP)।
   - ধাপ ৩, **A3**: browser-এ mail দেখা, যেমন Gmail-এর website। Browser web server-এর সঙ্গে **HTTP** দিয়ে কথা বলে।
   - ধাপ ৪: তিনটি একসঙ্গে মেলে শুধু **c)**-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - a) A2-তে SMTP দেওয়া, কিন্তু SMTP mail নামাতে পারে না। A1 আর A3-ও মেলে না।
   - b) A1, A3 ঠিক, কিন্তু A2-তে FTP ভুল। FTP file আদান-প্রদান করে, mailbox থেকে mail নামায় না।
   - d) A1 আর A2 উল্টে গেছে: POP পাঠায় না, SMTP নামায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Push = SMTP (port 25)। Pull = POP3 (110), IMAP (143)।
   - "Web browser" শব্দটি দেখলেই HTTP/HTTPS (80/443)।
   - দুই mail server-এর মধ্যে সবসময় SMTP।
   - প্রায় একই প্রশ্ন GATE CS 2011-এ এসেছিল।

   </blockquote>
   </details>

61. **Which one of the following is the default port of HTTP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991]*  
   a) 23  
   b) 25  
   c) 80  
   d) 45

   answer: c — 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 80।** Web server সাধারণ HTTP-র জন্য port 80-তে অপেক্ষা করে।

   **আগে বেসিকটা বুঝি**

   - **HTTP** (HyperText Transfer Protocol): browser আর web server-এর মধ্যে web page আনা-নেওয়ার নিয়ম।
   - **Port**: একটি computer-এ একসঙ্গে অনেক service চলে। Data কোন service-এর জন্য, সেটা বলে port number। IP address যদি building-এর ঠিকানা হয়, port হলো room number।
   - **Default port**: আপনি কিছু না লিখলে যে port ধরে নেওয়া হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি লিখলেন `http://example.com`। কোনো port লেখেননি।
   - ধাপ ২: Browser ধরে নেয় আপনি `http://example.com:80` বলতে চেয়েছেন।
   - ধাপ ৩: অন্য port চাইলে নিজে লিখতে হয়, যেমন `http://example.com:8080`।

   তাই HTTP-র default port **80**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) 23 হলো Telnet-এর, যেটি দূর থেকে login দেয়।
   - b) 25 হলো SMTP-র, যেটি email পাঠায়।
   - d) 45 কোনো পরিচিত service-এর port নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Port | Service | Port | Service |
   |---|---|---|---|
   | 20 / 21 | FTP data / control | 80 | HTTP |
   | 22 | SSH | 110 | POP3 |
   | 23 | Telnet | 143 | IMAP |
   | 25 | SMTP | 443 | HTTPS |
   | 53 | DNS | 8080 | HTTP-র বিকল্প port |

   - 0 থেকে 1023 পর্যন্ত port-কে **well-known port** বলে।
   - HTTP **stateless**: server আগের request মনে রাখে না। মনে রাখানোর জন্য cookie লাগে।

   </blockquote>
   </details>

62. **DHCP means?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991]*  
   a) Dynamic Host Control Protocol  
   b) Domain Host Configuration Protocol  
   c) Distributed Host Configuration Protocol  
   d) Dynamic Host Configuration Protocol

   answer: d — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Dynamic Host Configuration Protocol।** DHCP host-কে (device-কে) নিজে থেকে network-এর setting দেয়।

   **আগে বেসিকটা বুঝি**

   Network-এ নতুন কোনো PC এলে তার IP address, subnet mask, gateway আর DNS server-এর ঠিকানা লাগে। এগুলো বসানোর কাজকে বলে **configuration**। DHCP কাজটি মানুষের বদলে নিজে করে দেয়।

   **মনে রাখার সহজ উপায়**

   নিজেকে তিনটি প্রশ্ন করুন:

   - কাকে দেয়? **Host**-কে, মানে network-এর device-কে।
   - কী করে? **Configuration**, মানে setting বসায়।
   - কীভাবে? **Dynamic**-ভাবে, মানে নিজে থেকে, আর IP পরে বদলাতেও পারে।

   সবশেষে **Protocol**। জোড়া দিলে: Dynamic Host Configuration Protocol।

   **বাকি অপশনগুলো কেন ভুল**

   - a) শুধু **Control** শব্দটি ভুল। Control আছে TCP-র নামে (Transmission Control Protocol)।
   - b) **Domain** আছে DNS-এর নামে (Domain Name System)।
   - c) **Distributed** মানে নানা জায়গায় ছড়ানো। DHCP-র D এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - অপশনে দুটি জিনিস মেলান: প্রথম শব্দ **Dynamic**, তৃতীয় শব্দ **Configuration**।
   - DHCP দেয়: IP address, subnet mask, default gateway, DNS server, lease time।
   - Port: UDP **67** (server), **68** (client)।
   - ধাপ: Discover, Offer, Request, Acknowledge (**DORA**)।
   - DHCP-র সাড়া না পেলে Windows নেয় `169.254.x.x` (APIPA)।

   </blockquote>
   </details>

63. **When a web browser interacts with a web server, which of the following actions takes place first?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 993]*  
   (a) The web browser requests a webpage using HTTP  
   (b) The web browser establishes a TCP connection with the web server  
   (c) The web server sends the requested webpage using HTTP  
   (d) The web browser resolves the domain name using DNS

   answer: d — The web browser resolves the domain name using DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) The web browser resolves the domain name using DNS।** Server-এর IP address না জেনে browser তার কাছে যেতেই পারে না, তাই আগে IP খোঁজা হয়।

   **আগে বেসিকটা বুঝি**

   আপনি browser-এ লেখেন নাম, যেমন `www.example.com`। কিন্তু network data পৌঁছায় **IP address** দেখে। তিনটি কাজের সঙ্গে পরিচিত হই:

   - **DNS**: নাম থেকে IP বের করে। যেন phone-এর contact list থেকে নম্বর বের করা।
   - **TCP connection**: দুই computer-এর মধ্যে সংযোগ তৈরি। যেন call করা, আর ওপাশ থেকে ধরা।
   - **HTTP**: page চাওয়া আর পাওয়া। যেন call ধরার পর কথা বলা।

   **এবার প্রশ্নটা সমাধান করি**

   ![চার ধাপ পরপর: DNS, TCP connection, HTTP request, HTTP response](images/computer-networks-browser-first-step-0063.svg)
   *সবার আগে সবুজ ঘরটি, মানে DNS।*

   - ধাপ ১: DNS দিয়ে নামের IP address জানা যায়। এটিই অপশন **(d)**।
   - ধাপ ২: সেই IP-তে TCP connection হয়। এর জন্য তিনটি বার্তা চলে: SYN, SYN-ACK, ACK। অপশন (b)।
   - ধাপ ৩: Browser HTTP দিয়ে page চায়। অপশন (a)।
   - ধাপ ৪: Server page পাঠায়। অপশন (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Request পাঠাতে আগে connection লাগে, তাই এটি তৃতীয়।
   - (b) Connection করতে IP address লাগে, আর সেটি দেয় DNS। তাই এটি দ্বিতীয়।
   - (c) চাওয়ার আগে পাওয়া যায় না, তাই এটি সবার শেষে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: **DNS → TCP → (HTTPS হলে TLS) → HTTP request → HTTP response**।
   - IP আগে থেকেই cache-এ থাকলে DNS server-কে আবার জিজ্ঞেস করতে হয় না।
   - DNS সাধারণত UDP 53, HTTP TCP 80, HTTPS TCP 443।

   </blockquote>
   </details>

64. **Which of the followings is the Protocol Data Unit (PDU) for the application layer in the Internet stack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 183 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 996]*  
   a) Segment  
   b) Datagram  
   c) Message  
   d) Frame

   answer: c — Message  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Message।** Application layer যে data বানায়, Internet stack-এ তাকে message বলে।

   **আগে বেসিকটা বুঝি**

   - Network-এর কাজ কয়েকটি স্তরে ভাগ করা, প্রতিটি স্তরকে **layer** বলে। **Internet stack** মানে TCP/IP-র layer-গুলো।
   - একটি layer data-র যে একক নিয়ে কাজ করে, তার নাম **PDU** (Protocol Data Unit)।
   - **Header** হলো data-র সামনে বসানো দরকারি তথ্য, যেমন খামের উপর ঠিকানা।

   একটি চিঠি খামে ঢুকল, সেই খাম আরেকটি বড় খামে ঢুকল। প্রতিটি layer এভাবেই নিজের header যোগ করে, আর জিনিসটির নামও বদলে যায়। একে বলে **encapsulation**।

   **এবার প্রশ্নটা সমাধান করি**

   ![উপর থেকে নিচে message, segment, datagram, frame; প্রতি ধাপে নতুন header যোগ](images/computer-networks-pdu-encapsulation-0064.svg)
   *উপর থেকে নিচে নামুন: প্রতি ধাপে একটি নতুন header যোগ হচ্ছে।*

   - ধাপ ১: **Application layer** সবার উপরে। Browser বা mail program এখানে যা বানায় তা **message**।
   - ধাপ ২: Transport layer TCP header যোগ করলে হয় segment।
   - ধাপ ৩: Network layer IP header যোগ করলে হয় datagram।
   - ধাপ ৪: Link layer নিজের header ও trailer (শেষের অংশ) যোগ করলে হয় frame।

   প্রশ্ন application layer নিয়ে, তাই উত্তর **Message**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Segment হলো Transport layer-এর PDU।
   - b) Datagram হলো Network layer-এর PDU। UDP-র এককও এই নামে পরিচিত।
   - d) Frame হলো Data link layer-এর PDU।

   **পরীক্ষার জন্য মনে রাখুন**

   | Layer | PDU |
   |---|---|
   | Application | Message (বা data) |
   | Transport | Segment (TCP), datagram (UDP) |
   | Network | Datagram / packet |
   | Data link | Frame |
   | Physical | Bit |

   - উপর থেকে নিচে header যোগ = encapsulation। নিচ থেকে উপরে header খোলা = decapsulation।

   </blockquote>
   </details>

65. **URL stands for-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Universal Resource Locator  
   b) Uniform Resource Locator  
   c) Unique Resource Locator  
   d) None

   answer: b — Uniform Resource Locator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Uniform Resource Locator।** URL হলো web-এর যেকোনো জিনিসের ঠিকানা লেখার একই রকম (uniform) নিয়ম।

   **আগে বেসিকটা বুঝি**

   Browser-এর উপরে যে ঠিকানা লেখেন, সেটিই URL। এটি দুটি কথা বলে: জিনিসটি **কোথায়** আছে, আর **কীভাবে** আনতে হবে।

   ![https://www.example.com:443/docs/page.html?id=5#top ঠিকানার ছয়টি অংশ](images/computer-networks-url-parts-0065.svg)
   *প্রতিটি রঙের অংশের নিচে তার নাম দেখুন।*

   - **Scheme**: কোন protocol দিয়ে আনতে হবে।
   - **Host**: কোন server-এ আছে।
   - **Port**: server-এর কোন দরজা। না লিখলে default port ধরা হয়।
   - **Path**: server-এর ভেতরে জিনিসটি কোথায়।
   - **Query**: বাড়তি তথ্য। **Fragment**: page-এর কোন জায়গা দেখাতে হবে।

   **মনে রাখার সহজ উপায়**

   - **Uniform**: সবার জন্য এক নিয়মে লেখা।
   - **Resource**: যে জিনিসটি চাই, যেমন page, ছবি, video।
   - **Locator**: যা জায়গা (location) বলে দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Universal শুনতে ঠিক লাগে, কারণ একদম শুরুর দিকে (RFC 1630) Berners-Lee "Universal" শব্দটি ব্যবহার করেছিলেন। কিন্তু 1994 সালের RFC 1738-এ URL-এর নাম লেখা হয়েছে **Uniform** Resource Locator।
   - c) Unique মানে একমাত্র। এটি URL-এর পূর্ণরূপ নয়।
   - d) b) সঠিক, তাই "None" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **URI** = Uniform Resource Identifier। এটি বড় দল, URL ও URN দুটিই এর ভেতরে পড়ে।
   - **URN** = Uniform Resource Name। এটি শুধু নাম দেয়, জায়গা বলে না, যেমন `urn:isbn:...`।
   - Default port: HTTP 80, HTTPS 443, FTP 21।

   </blockquote>
   </details>

66. **DHCP discover message টি কোন ধরনের?** *[BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)]*  
   A) Unicast  
   B) Multicast  
   C) Broadcast  
   D) Anycast

   answer: C — Broadcast  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Broadcast।** নতুন client জানে না DHCP server কোথায়, তাই সে সবাইকে একসঙ্গে ডাকে।

   **আগে বেসিকটা বুঝি**

   বার্তা কার কাছে যাবে, তার উপর নাম আলাদা:

   | ধরন | কার কাছে যায় | উদাহরণ |
   |---|---|---|
   | Unicast | নির্দিষ্ট একজন | একজনকে phone করা |
   | Multicast | একটি দলের সদস্যরা | WhatsApp group |
   | Broadcast | network-এর সবাই | মাইকে ঘোষণা |
   | Anycast | অনেকের মধ্যে কাছের একজন | নিকটতম থানায় call যাওয়া |

   **DHCP Discover** হলো DHCP-র প্রথম বার্তা। নতুন device এটি দিয়ে জানতে চায়, "এখানে কোনো DHCP server আছেন?"

   **এবার প্রশ্নটা সমাধান করি**

   ![নতুন client-এর Discover switch হয়ে সব device-এ যাচ্ছে, কিন্তু সাড়া দেবে শুধু DHCP server](images/computer-networks-dhcp-discover-broadcast-0066.svg)
   *কমলা তীর সবার কাছে গেছে, কিন্তু বার্তাটি কাজে লাগে শুধু সবুজ DHCP server-এর।*

   - ধাপ ১: Client-এর নিজের IP এখনো নেই, তাই প্রেরকের ঠিকানা লেখে `0.0.0.0`।
   - ধাপ ২: Server-এর IP-ও জানে না, তাই নির্দিষ্ট কাউকে পাঠাতে পারে না।
   - ধাপ ৩: গন্তব্য লেখে `255.255.255.255`। এর মানে "এই network-এর সবাই"। অর্থাৎ বার্তাটি **broadcast**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Unicast করতে server-এর ঠিকানা আগে থেকে জানা লাগত।
   - B) Multicast যায় একটি নির্দিষ্ট group-এর ঠিকানায়। IPv4-এর DHCP Discover তা করে না।
   - D) Anycast-এ একই ঠিকানা কয়েকটি server ভাগ করে, বার্তা যায় কাছেরটিতে। DHCP Discover এভাবে চলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Discover: source `0.0.0.0`, destination `255.255.255.255`।
   - নতুন IP নেওয়ার সময় **Request**-ও broadcast, যাতে অন্য server-রা বোঝে তাদের offer নেওয়া হয়নি।
   - Router সাধারণত broadcast পার করে না। Server অন্য subnet-এ থাকলে **DHCP relay agent** লাগে।
   - Port: UDP **67** (server), **68** (client)।

   </blockquote>
   </details>

67. **Email service এর সাথে কোনটি সম্পৃক্ত?** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) Telnet  
   B) SMTP  
   C) SSH  
   D) DHCP

   answer: B — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) SMTP।** Email পাঠানোর protocol হলো SMTP, আর নামের M মানেই Mail।

   **আগে বেসিকটা বুঝি**

   Email service-কে একটি post office ভাবুন:

   - চিঠি জমা দেওয়া ও এক post office থেকে আরেকটিতে নেওয়ার কাজ করে **SMTP** (Simple Mail Transfer Protocol)।
   - প্রাপকের নিজের চিঠি তুলে আনার কাজ করে **POP3** বা **IMAP**।

   তাই email-এর সঙ্গে সম্পর্কিত protocol বলতে এই তিনটিকেই বোঝায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "সম্পৃক্ত" মানে কোনটি email-এর কাজে লাগে।
   - ধাপ ২: SMTP, POP3, IMAP-এর মধ্যে অপশনে আছে **SMTP**। বাকি তিনটির কাজ login বা IP দেওয়া।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Telnet দিয়ে দূরের computer-এ login করা যায়। এতে password-ও খোলা অবস্থায় যায়।
   - C) SSH (Secure Shell) একই কাজ করে encrypt করে।
   - D) DHCP device-কে নিজে থেকে IP address দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কাজ | Port |
   |---|---|---|
   | SMTP | mail পাঠানো (push) | 25, client-এর জন্য 587 |
   | POP3 | mail নামানো, সাধারণত server থেকে মুছে যায় | 110 (নিরাপদ 995) |
   | IMAP | mail server-এ রেখে পড়া | 143 (নিরাপদ 993) |
   | Telnet / SSH | দূর থেকে login | 23 / 22 |
   | DHCP | IP address দেওয়া | 67 / 68 |

   - SMTP, POP3, IMAP তিনটিই Application Layer-এর, আর চলে TCP-তে।
   - শুরুর SMTP শুধু 7-bit ASCII text নিতে পারত। ছবি ও file পাঠানো সম্ভব হয় **MIME** দিয়ে।

   </blockquote>
   </details>

68. **কোনটি UDP protocol use করে?** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) SMTP  
   B) HTTP  
   C) DNS  
   D) FTP

   answer: C — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) DNS।** DNS-এর প্রশ্ন আর উত্তর দুটোই ছোট, তাই দ্রুত UDP দিয়েই কাজ চলে।

   **আগে বেসিকটা বুঝি**

   - **UDP** (User Datagram Protocol) আগে connection না করেই data পাঠায়। তাই দ্রুত, কিন্তু পৌঁছাল কি না তার নিশ্চয়তা দেয় না।
   - **TCP** আগে connection করে, হারানো data আবার পাঠায়। তাই নির্ভরযোগ্য, কিন্তু শুরুতে বাড়তি সময় লাগে।

   কোন service কোনটি নেবে? সহজ প্রশ্ন: **কিছু হারালে কি বড় ক্ষতি?** File বা email-এর জন্য হ্যাঁ, তাই TCP। এক লাইনের প্রশ্নের জন্য না, তাই UDP।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SMTP (email), HTTP (web page), FTP (file) তিনটিতেই পুরো data ঠিকমতো পৌঁছানো চাই। তাই তিনটিই TCP।
   - ধাপ ২: DNS শুধু জানতে চায় "এই নামের IP কত?" উত্তর হারালে আবার জিজ্ঞেস করলেই হয়।
   - ধাপ ৩: তাই DNS সাধারণ প্রশ্নে **UDP port 53** ব্যবহার করে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) SMTP চলে TCP port 25-এ।
   - B) HTTP চলে TCP port 80-তে। নতুন HTTP/3 UDP-র উপর চলে, তবে এ ধরনের প্রশ্নে HTTP বলতে TCP-ই ধরা হয়।
   - D) FTP চলে TCP port 20 ও 21-এ।

   **পরীক্ষার জন্য মনে রাখুন**

   - UDP-র দল: DNS (53), DHCP (67/68), TFTP (69), NTP (123), SNMP (161/162), RIP (520)।
   - TCP-র দল: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, Telnet, SSH।
   - DNS **দুটোই** ব্যবহার করে। Zone transfer (এক server থেকে আরেকটিতে সব record copy) আর বড় উত্তরে লাগে TCP।
   - প্রশ্ন "UDP কোনটি" হোক বা "TCP ও UDP দুটোই কোনটি" হোক, অপশনে DNS থাকলে আগে সেটি দেখুন।

   </blockquote>
   </details>

69. **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 449], [BPSC Assistant Network Engineer 2019 NPU PreliAna 482]*  
   A) HTTP  
   B) SMTP  
   C) DNS  
   D) Telnet

   answer: C — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) DNS।** Domain name দিলে DNS তার IP address বলে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Domain name**: মানুষের মনে রাখার মতো নাম, যেমন `google.com`।
   - **IP address**: computer-এর বোঝার মতো সংখ্যার ঠিকানা।
   - **Mapping**: কোন নামের সঙ্গে কোন IP মেলে, সেই জোড়া বের করা।

   **DNS** (Domain Name System) হলো Internet-এর phone book। পৃথিবীজুড়ে অনেক server মিলে এই তালিকা রাখে, একা কোনো server সব জানে না।

   **এবার প্রশ্নটা সমাধান করি**

   ![PC থেকে DNS resolver, সেখান থেকে root, TLD ও authoritative server, শেষে IP ফেরত](images/computer-networks-dns-lookup-0003.svg)
   *নামটি ঢোকে 1 নম্বর তীরে, IP বের হয় 5 নম্বর তীরে।*

   - ধাপ ১: PC নামটি দেয় **DNS resolver**-কে।
   - ধাপ ২: Resolver প্রথমে root server, তারপর TLD server (যেমন `.com`-এর), শেষে authoritative server-কে জিজ্ঞেস করে।
   - ধাপ ৩: Authoritative server-এর কাছে আসল record থাকে, সেখান থেকে IP ফেরত আসে।

   নাম থেকে IP পাওয়ার এই পুরো কাজটিই **DNS**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) HTTP web page আনে। তার আগেই DNS-কে IP খুঁজে দিতে হয়।
   - B) SMTP email পাঠায়।
   - D) Telnet দূরের computer-এ text দিয়ে login করতে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Record | কাজ |
   |---|---|
   | A | নাম → IPv4 |
   | AAAA | নাম → IPv6 |
   | PTR | IP → নাম (reverse lookup) |
   | CNAME | এক নামের আরেক নাম (alias) |
   | MX | ওই domain-এর mail server |
   | NS | ওই domain-এর name server |

   - DNS port **53**।
   - গুলিয়ে ফেলবেন না: DNS = নাম → IP, **ARP** = IP → MAC address।

   </blockquote>
   </details>

70. **POP3 is a protocol for-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 478], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) Email Sending  
   B) Email Composing  
   C) Email Receiving  
   D) Email Storing

   answer: C — Email Receiving  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Email Receiving।** POP3 server-এ জমা থাকা email আপনার computer-এ নামিয়ে আনে, মানে গ্রহণ করতে দেয়।

   **আগে বেসিকটা বুঝি**

   **POP3** মানে Post Office Protocol version 3। নামের "Post Office" কথাটিই চাবি। আপনার চিঠি post office-এ এসে জমা হয়, আপনি গিয়ে তুলে আনেন। এখানে post office হলো mail server, আর তুলে আনার কাজ করে POP3।

   **এবার প্রশ্নটা সমাধান করি**

   একটি email-এর জীবনে চারটি কাজ, আর চারটি অপশন ঠিক এই চারটি:

   | কাজ | কে করে |
   |---|---|
   | লেখা (composing) | mail program, যেমন Outlook |
   | পাঠানো (sending) | SMTP |
   | জমা রাখা (storing) | mail server-এর mailbox |
   | নামিয়ে আনা (receiving) | **POP3** বা IMAP |

   - ধাপ ১: POP3 দিয়ে mail program port 110-এ server-এর সঙ্গে যুক্ত হয়ে login করে।
   - ধাপ ২: নতুন mail নিজের computer-এ নামায়।
   - ধাপ ৩: সাধারণত তারপর server থেকে mail মুছে দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Email Sending করে SMTP। POP3 mail পাঠাতে পারে না।
   - B) Email Composing, মানে লেখা, করেন আপনি mail program-এ। এর জন্য protocol লাগে না।
   - D) Email Storing হয় server-এর mailbox-এ। POP3 সেখান থেকে mail বের করে আনে।

   **পরীক্ষার জন্য মনে রাখুন**

   ![POP3-এ mail একটি PC-তে নেমে server খালি হয়; IMAP-এ mail server-এ থাকে, সব device-এ দেখা যায়](images/computer-networks-pop3-vs-imap-0020.svg)
   *বামে POP3, ডানে IMAP: mail শেষে কোথায় থাকে, সেটাই পার্থক্য।*

   - POP3: TCP **110**, নিরাপদ port 995। IMAP: TCP **143**, নিরাপদ port 993।
   - POP3 এক device-এর জন্য ভালো। অনেক device হলে IMAP।
   - SMTP = push, POP3 ও IMAP = pull।

   </blockquote>
   </details>

71. **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 219 (ET: N/A)], [BREB Assistant Junior Engineer 2019 NPU PreliAna 484]*  
   A) WINS Server  
   B) WINS Power  
   C) DHCP Server  
   D) PDC

   answer: C — DHCP Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) DHCP Server।** এটি সব computer-এ TCP/IP setting নিজে বসিয়ে দেয়, তাই হাতে লেখার ভুল আর হয় না।

   **আগে বেসিকটা বুঝি**

   **TCP/IP configuration** মানে network-এ চলতে computer-এ যেসব setting লাগে: IP address, subnet mask, default gateway, DNS server।

   ধরুন অফিসে 200টি PC। একজন admin সবগুলোতে হাতে setting বসালে দুটি সমস্যা প্রায়ই হবে:

   - **লেখার ভুল**: `192.168.1.25`-এর জায়গায় `192.168.1.52`।
   - **IP conflict**: দুটি PC-তে একই IP, ফলে network-এ গোলমাল।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এই সমস্যার মূল কারণ হাতে বসানো।
   - ধাপ ২: **DHCP server** কেন্দ্রে একটি IP-র তালিকা রাখে। কে কোন IP পেয়েছে তার হিসাবও রাখে, তাই একই IP দুজনকে দেয় না।
   - ধাপ ৩: প্রতিটি PC চালু হলে সব setting নিজে থেকে পায়। কোনো setting বদলাতে হলে server-এ একবার বদলালেই হয়।

   তাই configuration-এর সমস্যা সবচেয়ে বেশি কমায় **DHCP Server**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) WINS Server (Windows Internet Name Service) পুরোনো Windows network-এর computer-এর নাম (NetBIOS name) থেকে IP বের করে। Setting বসায় না।
   - B) "WINS Power" নামে কোনো service নেই। শুধু বিভ্রান্ত করতে দেওয়া।
   - D) PDC (Primary Domain Controller) পুরোনো Windows NT network-এ user-এর account ও login সামলাত।

   **পরীক্ষার জন্য মনে রাখুন**

   - DNS: domain name → IP। WINS: NetBIOS name → IP। ARP: IP → MAC।
   - DHCP-র IP **lease**-এ দেওয়া, সময় শেষের আগে renew করতে হয়।
   - DHCP port: UDP **67** (server), **68** (client)।
   - Server বা printer-এ সাধারণত static IP দেওয়া হয়, যাতে ঠিকানা না বদলায়।

   </blockquote>
   </details>

72. **Which one is used in FTP protocol?** *[BPSC Assistant Network Engineer 2019 NPU PreliAna 485]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) TCP।** FTP-র file আস্ত আর ঠিক ক্রমে পৌঁছানো দরকার, তাই এটি TCP-র উপর চলে।

   **আগে বেসিকটা বুঝি**

   **FTP** (File Transfer Protocol) দিয়ে computer-এর মধ্যে file পাঠানো ও আনা হয়। Data-কে আসলে বহন করে নিচের layer-এর একটি protocol। সেই বাহক দুই রকম:

   - **TCP** (Transmission Control Protocol): প্রতিটি byte-এর হিসাব রাখে, কিছু হারালে আবার পাঠায়।
   - **UDP** (User Datagram Protocol): পাঠিয়ে দেয়, পৌঁছাল কি না দেখে না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ভাবুন, একটি zip file-এর মাঝের একটু অংশ পথে হারিয়ে গেল। File-টি আর খুলবে না।
   - ধাপ ২: তাই FTP নির্ভরযোগ্য বাহক **TCP** বেছে নেয়।
   - ধাপ ৩: FTP-র দুটি আলাদা TCP connection থাকে। Port 21-এ যায় login ও command (`USER`, `PASS`, `RETR`), আর অন্য connection-এ যায় file।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) IP প্রায় সব Internet protocol-এর নিচেই থাকে, তাই এটি FTP-র আলাদা পরিচয় নয়। FTP-র ঠিক নিচের বাহক TCP।
   - (c) UDP ব্যবহার করে TFTP (port 69), যা FTP-র ছোট ও সরল সংস্করণ।
   - (d) SMTP email পাঠায়, file transfer-এর বাহক নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Active mode | Passive mode |
   |---|---|---|
   | Data connection কে খোলে | server | client |
   | Server-এর data port | 20 | server যে port জানায় |
   | Firewall-এর পেছনের client | সমস্যা হতে পারে | সাধারণত সহজে চলে |

   - Control আর data আলাদা connection-এ যায় বলে FTP-কে **out-of-band** বলে।
   - **SFTP** চলে SSH-এর ভেতরে (port 22)। **FTPS** হলো FTP-র সঙ্গে SSL/TLS।

   </blockquote>
   </details>

73. **Which one is working IP-mapping from domain name?** *[BPSC Assistant Network Engineer 2019 NPU PreliAna 485]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) DNS।** Domain name থেকে IP address বের করার কাজ DNS-এর।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের ইংরেজি একটু এলোমেলো। জানতে চাওয়া হয়েছে: domain name-কে IP address-এর সঙ্গে মেলায় (mapping) কোনটি?

   আমরা লিখি `bb.org.bd`, কিন্তু network চেনে সংখ্যার ঠিকানা, মানে **IP address**। নাম আর সংখ্যার এই জোড়াগুলো রাখে **DNS** (Domain Name System)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি browser-এ একটি নাম লিখলেন।
   - ধাপ ২: Computer একটি DNS server-কে জিজ্ঞেস করে, "এই নামের IP কত?"
   - ধাপ ৩: DNS server IP address জানায়। এরপর HTTP-র মতো অন্য protocol সেই IP-তে গিয়ে কাজ শুরু করে।

   নিজে দেখতে চাইলে Windows-এর Command Prompt-এ `nslookup google.com` লিখুন। নামের পাশে IP চলে আসবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) HTTP browser আর web server-এর মধ্যে page আনা-নেওয়া করে।
   - (b) SMTP email পাঠায়।
   - (d) Telnet দূরের computer-এ login দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   কে কী থেকে কী বের করে, এই ছকটি বারবার কাজে লাগে:

   | Protocol | কী থেকে | কী পাই |
   |---|---|---|
   | DNS | domain name | IP address |
   | DNS-এর PTR record | IP address | domain name |
   | ARP | IP address | MAC address |
   | RARP | MAC address | IP address |

   - DHCP কিছু "খোঁজে" না, নতুন IP **বরাদ্দ** করে।
   - DNS চলে port **53**-এ: সাধারণ প্রশ্নে UDP, zone transfer-এ TCP।

   </blockquote>
   </details>

74. **Which server can you use to dynamically assign IP addresses to the PCs in a LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 207 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1016]*  
   A) DHCP Server  
   B) Web Server  
   C) DNS Server  
   D) FTP Server

   answer: A — DHCP Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) DHCP Server।** LAN-এর PC-গুলোকে নিজে থেকে IP address দেওয়ার server এটিই।

   **আগে বেসিকটা বুঝি**

   - **LAN** (Local Area Network): কাছাকাছি জায়গার network, যেমন একটি অফিস বা বাসা।
   - **Server**: যে computer বা software অন্যদের একটি সেবা দেয়। নাম দেখেই সেবাটি বোঝা যায়: Web Server দেয় web page, FTP Server দেয় file।
   - **Dynamically**: হাতে না লিখে, নিজে থেকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: যে সেবা দরকার, তা হলো IP address দেওয়া।
   - ধাপ ২: এই সেবা দেয় **DHCP Server**। Admin তাকে একটি সীমা বলে দেন, যেমন `192.168.1.100` থেকে `192.168.1.200`। এই সীমার খালি IP-গুলো হলো **pool**।
   - ধাপ ৩: PC চালু হলে চার বার্তায় (Discover, Offer, Request, Acknowledge) একটি IP পায়, নির্দিষ্ট সময়ের **lease**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - B) Web Server browser-কে web page দেয়, HTTP/HTTPS দিয়ে।
   - C) DNS Server নাম শুনে IP **বলে দেয়**, কিন্তু কোনো PC-কে নতুন IP **বরাদ্দ করে না**। এই দুটিই সবচেয়ে বেশি গুলিয়ে যায়।
   - D) FTP Server file রাখে, client সেখানে file upload বা download করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - চার ধাপের নাম **DORA**।
   - Port: UDP **67** (server), **68** (client)।
   - **Reservation**: একটি নির্দিষ্ট MAC address-এর PC-কে DHCP সবসময় একই IP দেয়।
   - PC-র IP `169.254.x.x` দেখালে বুঝবেন DHCP server-এর সাড়া পায়নি (APIPA)।

   </blockquote>
   </details>

75. **To cheek to see of the Web server you are trying to reach is available or is down, which command line utility should you use?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) PING  
   B) ICS  
   C) Telnet  
   D) None of these

   answer: A — PING  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) PING।** Server-কে একটি ছোট বার্তা পাঠিয়ে `ping` দেখে সেটি সাড়া দেয় কি না।

   **আগে বেসিকটা বুঝি**

   - **Command line utility**: Command Prompt-এ লিখে চালানোর ছোট program।
   - **Available না down**: server চালু আছে আর তার কাছে পৌঁছানো যাচ্ছে, নাকি যাচ্ছে না।

   প্রশ্নের "To cheek to see of" ছাপার ভুল, হবে "To check to see if"।

   `ping` অনেকটা দরজায় টোকা দিয়ে "কেউ আছেন?" বলার মতো। ভেতর থেকে উত্তর এলে বোঝা যায় লোক আছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি লেখেন `ping www.example.com`।
   - ধাপ ২: আপনার PC একটি **ICMP Echo Request** পাঠায়। ICMP হলো network-এর পরীক্ষা ও সমস্যার খবর বহনের protocol।
   - ধাপ ৩: Server পেলে **ICMP Echo Reply** ফেরত দেয়, আর `ping` দেখায় যেতে-আসতে কত millisecond লাগল।
   - ধাপ ৪: উত্তর না এলে দেখায় "Request timed out"। Server down হতে পারে, আবার firewall ICMP আটকেও দিতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - B) ICS (Internet Connection Sharing) Windows-এর একটি সুবিধা, যা এক PC-র Internet অন্য PC-র সঙ্গে ভাগ করে। পরীক্ষা করার command নয়।
   - C) Telnet দূরের computer-এ login-এর জন্য। এটি দিয়ে একটি port খোলা কি না দেখা যায়, কিন্তু "server আছে কি না" দেখার সাধারণ command `ping`।
   - D) A) সঠিক, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কী জানায় |
   |---|---|
   | `ping` | host সাড়া দেয় কি না, কত সময় লাগে |
   | `tracert` | পথে কোন কোন router আছে |
   | `ipconfig` | নিজের IP setting |
   | `nslookup` | নামের IP কত (DNS) |
   | `netstat` | কোন connection ও port খোলা |

   - `ping 127.0.0.1` দিয়ে নিজের computer-এর TCP/IP ঠিক আছে কি না দেখা যায়।

   </blockquote>
   </details>

76. **Which of the following protocol used TCP and UDP ports?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)]*  
   A) FTP  
   B) SMTP  
   C) Telnet  
   D) DNS

   answer: D — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) DNS।** অপশনের চারটির মধ্যে TCP আর UDP দুটোই ব্যবহার করে শুধু DNS।

   **আগে বেসিকটা বুঝি**

   Application-এর data বহন করে দুটি protocol:

   | | TCP | UDP |
   |---|---|---|
   | আগে connection করে? | হ্যাঁ | না |
   | হারালে আবার পাঠায়? | হ্যাঁ | না |
   | কোথায় মানায় | file, email, login | ছোট ও দ্রুত প্রশ্নোত্তর |

   FTP, SMTP, Telnet-এর data হারালে চলবে না, তাই এরা শুধু TCP নেয়। DNS-এর কাজ দুই রকম, তাই তার দুটোই লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: নামের IP জানতে চাওয়া একটি ছোট প্রশ্ন। DNS এখানে **UDP 53** নেয়, কারণ connection করার সময়টুকু বাঁচে।
   - ধাপ ২: উত্তর বড় হয়ে গেলে server জানায় "উত্তরটি কাটা পড়েছে" (**TC flag**)। Client তখন **TCP 53**-এ আবার চায়। পুরোনো নিয়মে UDP-র সীমা 512 byte।
   - ধাপ ৩: দ্বিতীয় DNS server প্রধান server-এর সব record copy করে নেয়, এর নাম **zone transfer**। পুরো তালিকা নির্ভুল আসতে হবে, তাই TCP।

   **বাকি অপশনগুলো কেন ভুল**

   - A) FTP শুধু TCP, port 20 ও 21। UDP নেয় TFTP।
   - B) SMTP শুধু TCP, port 25।
   - C) Telnet শুধু TCP, port 23।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুটোই ব্যবহার করে: **DNS, port 53**।
   - শুধু UDP: DHCP 67/68, TFTP 69, NTP 123, SNMP 161/162।
   - শুধু TCP: FTP 20/21, SSH 22, Telnet 23, SMTP 25, HTTP 80, POP3 110, HTTPS 443।
   - Encrypted DNS: DNS over TLS port 853, DNS over HTTPS port 443।

   </blockquote>
   </details>

77. **Which of the following TCP/IP address constitute the loopback address?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 236 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 127.0.0.1।** এই ঠিকানায় কিছু পাঠালে তা বাইরে যায় না, নিজের computer-এই ফিরে আসে।

   **আগে বেসিকটা বুঝি**

   **Loopback** মানে ঘুরে নিজের কাছেই ফেরা। যেন নিজেকে লেখা চিঠি নিজের হাতেই দেওয়া।

   ![127.0.0.1-এ পাঠানো packet computer-এর ভেতরেই ঘুরে আসে, network card পর্যন্ত যায় না](images/computer-networks-loopback-0077.svg)
   *সবুজ তীরটি দেখুন: packet computer-এর বাইরে বের হচ্ছে না।*

   এতে লাভ কী?

   - Network ছাড়াই পরীক্ষা করা যায় computer-এর TCP/IP software ঠিক আছে কি না: `ping 127.0.0.1`।
   - নিজের computer-এ বানানো website নিজেই খুলে দেখা যায়: `http://localhost`।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 127 দিয়ে শুরু সব ঠিকানা (`127.0.0.0/8`) loopback-এর জন্য আলাদা রাখা।
   - ধাপ ২: অপশনে 127 দিয়ে শুরু দুটি: `127.0.0.0` আর `127.0.0.1`।
   - ধাপ ৩: `127.0.0.0` পুরো block-টির নাম, মানে network address। Computer নিজেকে ডাকতে ব্যবহার করে **127.0.0.1**, আর `localhost` নামটি এটিকেই বোঝায়।

   **বাকি অপশনগুলো কেন ভুল**

   - A) `1.1.1.1` একটি সাধারণ public address, যেখানে Cloudflare-এর DNS server চলে।
   - B) `255.255.255.255` হলো limited broadcast, মানে নিজের network-এর সবাইকে পাঠানো।
   - C) `127.0.0.0` network address। D)-র সঙ্গে এটিই সবচেয়ে কাছাকাছি ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv4 loopback `127.0.0.1`, IPv6 loopback `::1`।
   - Class A-র network 1 থেকে 126। 127 বাদ, কারণ সেটি loopback।
   - `169.254.x.x` = APIPA, DHCP-র সাড়া না পেলে।
   - Private range: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`।

   </blockquote>
   </details>

78. **Which protocol is used for secure web browsing?** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) WWW  
   B) RSA  
   C) ftp  
   D) https

   answer: D — https  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) https।** HTTPS-এ browser আর website-এর মধ্যের সব কথা encrypt হয়ে যায়, তাই browsing নিরাপদ।

   **আগে বেসিকটা বুঝি**

   - **HTTP**: web page আনা-নেওয়ার নিয়ম। কিন্তু লেখা যায় খোলা অবস্থায়, যেন postcard। পথে যে কেউ পড়তে পারে।
   - **Encryption**: লেখাকে এমন রূপে বদলানো, যা চাবি ছাড়া পড়া যায় না।
   - **HTTPS** = HTTP + **TLS** (Transport Layer Security)। TLS হলো encryption-এর স্তর, আগের নাম SSL। শেষের **S** মানে Secure।

   ![HTTP-তে password খোলা দেখা যায়, HTTPS-এ একই লেখা এলোমেলো দেখায়](images/computer-networks-http-vs-https-0078.svg)
   *মাঝখানের চোরের চোখে দুই ক্ষেত্রে কী পড়ে, তুলনা করুন।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Browser একটি `https://` site-এ গেলে server তার **digital certificate** দেখায়। এটি যেন site-এর পরিচয়পত্র।
   - ধাপ ২: দুই পক্ষ মিলে একটি গোপন চাবি (session key) ঠিক করে। এই শুরুর কথাবার্তাকে বলে **TLS handshake**।
   - ধাপ ৩: এরপর সব data ওই চাবি দিয়ে encrypt হয়।

   তাই secure web browsing-এর protocol হলো **https**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) WWW (World Wide Web) হলো web page-এর পুরো জগৎ, protocol নয়।
   - B) RSA একটি encryption algorithm। TLS এটি কাজে লাগাতে পারে, কিন্তু RSA দিয়ে page আনা যায় না।
   - C) ftp file আদান-প্রদান করে, আর password-ও খোলা পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - HTTP port **80**, HTTPS port **443**।
   - HTTPS দেয় তিনটি জিনিস: **confidentiality** (অন্যে পড়তে পারে না), **integrity** (বদলালে ধরা পড়ে), **authentication** (আসল site-ই)।
   - Certificate দেয় **CA** (Certificate Authority)।
   - নিরাপদ বদলি: Telnet → SSH, FTP → SFTP/FTPS, HTTP → HTTPS।

   </blockquote>
   </details>

79. **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) telnet 192.168.1.1  
   B) ping 192.168.1.1  
   C) tracert 192.168.1.1  
   D) ftp 192.168.1.1

   answer: C — tracert 192.168.1.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) tracert 192.168.1.1।** `tracert` পথের প্রতিটি router-এর নাম দেখায়, তাই কোথায় গিয়ে আটকাল সেটা ধরা যায়।

   **আগে বেসিকটা বুঝি**

   - আপনার PC থেকে Google পর্যন্ত data একবারে যায় না। মাঝে অনেক router পার হয়। এদেরই বলা হয়েছে **intermediary device**। প্রতিটি পার হওয়াকে বলে একটি **hop**।
   - **TTL** (Time To Live) হলো packet-এর গায়ে লেখা একটি সংখ্যা। প্রতিটি router 1 করে কমায়। 0 হলে router packet ফেলে দেয় আর প্রেরককে জানায়।

   **এবার প্রশ্নটা সমাধান করি**

   `tracert` এই TTL-কেই কৌশলে ব্যবহার করে:

   ![TTL 1-এ Router 1 উত্তর দেয়, TTL 2-এ Router 2, TTL 3-এ Router 3-এর উত্তর নেই](images/computer-networks-tracert-ttl-0079.svg)
   *লাল ঘরটি দেখুন: এখান থেকে আর উত্তর আসছে না, তাই সমস্যা এর আশেপাশে।*

   - ধাপ ১: TTL = 1 দিয়ে পাঠায়। প্রথম router-এ 0 হয়, সে **ICMP Time Exceeded** ফেরত দেয়। প্রথম router চেনা গেল।
   - ধাপ ২: TTL = 2 দিলে দ্বিতীয় router উত্তর দেয়।
   - ধাপ ৩: এভাবে চলতে চলতে যেখানে উত্তর থামে (`* * *`), সেখানেই সন্দেহ।

   `ping` শুধু বলত "Google-কে পাওয়া যাচ্ছে না", কোথায় সমস্যা তা বলত না। তাই উত্তর **tracert**।

   অপশনের `192.168.1.1` একটি private IP, সাধারণত নিজের router-এর। Google পর্যন্ত পথ দেখতে আসলে লিখতে হয় `tracert www.google.com`। প্রশ্নটি command চেনার জন্য, তাই উত্তর একই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) telnet একটি device-এ login করতে দেয়, পথ দেখায় না।
   - B) ping শুধু শেষ গন্তব্যের সাড়া দেখে, মাঝের device দেখায় না।
   - D) ftp file আনা-নেওয়ার জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   - `ping`: "আছেন?" `tracert`: "কোন কোন পথে যাব?"
   - Windows-এ `tracert`, Linux-এ `traceroute`।
   - `tracert` সাধারণত সর্বোচ্চ **30 hop** পর্যন্ত দেখে।
   - `* * *` মানেই নষ্ট নয়, কিছু router ইচ্ছা করেই উত্তর দেয় না। তার পরের hop উত্তর দিলে পথ ঠিক আছে।
   - `pathping` = ping + tracert।

   </blockquote>
   </details>

80. **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [ICB Assistant Programmer 2017 NPU PreliAna 485], [Sonali Bank Ltd. Assistant Programmer 2016 NPU PreliAna 486], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023], [ICB Assistant Programmer 2017 NPU PreliAna 1031]*  
   A) SMTP  
   B) Telnet  
   C) FTP  
   D) DNS

   answer: D — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) DNS।** DNS সাধারণ প্রশ্নে UDP আর বড় data-তে TCP নেয়, দুটোরই port 53।

   **আগে বেসিকটা বুঝি**

   - **Port**: computer-এর কোন service data পাবে, তার নম্বর।
   - **TCP**: পৌঁছানোর নিশ্চয়তাসহ পাঠায়।
   - **UDP**: নিশ্চয়তা ছাড়া, কিন্তু দ্রুত পাঠায়।

   TCP আর UDP-র port আলাদা করে গোনা হয়। তাই একই 53 নম্বর TCP-তেও থাকতে পারে, UDP-তেও।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনকে জিজ্ঞেস করুন, "তোমার কাজ কত রকম?"

   - ধাপ ১: SMTP শুধু email পাঠায়, Telnet শুধু login দেয়, FTP শুধু file পাঠায়। প্রতিটিতে নিশ্চয়তা দরকার, তাই শুধু TCP।
   - ধাপ ২: DNS-এর এক কাজ, "এই নামের IP কত?" ছোট প্রশ্ন, তাই **UDP**।
   - ধাপ ৩: DNS-এর আরেক কাজ **zone transfer**, মানে এক DNS server থেকে আরেকটিতে সব record copy করা। বড় ও জরুরি, তাই **TCP**। সাধারণ প্রশ্নের উত্তর খুব বড় হলেও TCP লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) SMTP: শুধু TCP 25।
   - B) Telnet: শুধু TCP 23।
   - C) FTP: শুধু TCP 20 ও 21। UDP ব্যবহার করে TFTP, port 69।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | বাহক | Port |
   |---|---|---|
   | FTP | TCP | 20, 21 |
   | SSH / Telnet | TCP | 22 / 23 |
   | SMTP / POP3 | TCP | 25 / 110 |
   | HTTP / HTTPS | TCP | 80 / 443 |
   | DHCP | UDP | 67, 68 |
   | SNMP | UDP | 161, 162 |
   | **DNS** | **UDP ও TCP** | **53** |

   - Zone transfer দুই রকম: **AXFR** (পুরোটা) আর **IXFR** (শুধু যা বদলেছে)।
   - এই প্রশ্নটি অনেক bank পরীক্ষায় ঘুরেফিরে এসেছে।

   </blockquote>
   </details>

81. **Domain name to IP address mapping is done by-** *[Combined Bank Maintenance Engineer 2018 CMPCT 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1026]*  
   A) Web server  
   B) Database server  
   C) DNS server  
   D) Proxy Server

   answer: C — DNS server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) DNS server।** নামের পাশে IP লেখা তালিকাটি DNS server-এর কাছেই থাকে।

   **আগে বেসিকটা বুঝি**

   **Server** মানে যে অন্যের অনুরোধে একটি কাজ করে দেয়। চারটি অপশনই server, পার্থক্য শুধু কাজে। তাই প্রতিটির কাজ জানলেই উত্তর বের হয়।

   **Domain name to IP address mapping** মানে `www.example.com` দিলে তার IP address বলে দেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: PC আগে নিজের cache আর `hosts` file দেখে। `hosts` হলো computer-এর ভেতরের ছোট একটি নাম-IP তালিকা।
   - ধাপ ২: সেখানে না পেলে **DNS server**-কে জিজ্ঞেস করে।
   - ধাপ ৩: DNS server নিজের record থেকে, বা অন্য DNS server-কে জিজ্ঞেস করে, IP জানায়। IPv4 ঠিকানা থাকে **A record**-এ।
   - ধাপ ৪: এবার browser সেই IP-র web server-এ যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Web server web page দেয়। তার কাছে যাওয়ার আগেই IP জানতে হয়।
   - B) Database server data জমা রাখে ও খুঁজে দেয়, যেমন MySQL বা Oracle।
   - D) Proxy server আপনার হয়ে অন্য server-এ request পাঠায়। এটি cache করা বা site block করার কাজে লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   DNS server চার রকম:

   | Server | কাজ |
   |---|---|
   | Recursive resolver | আপনার হয়ে উত্তর খোঁজে |
   | Root | কোন TLD কার কাছে, বলে |
   | TLD | `.com`, `.bd`-এর নিচের domain কার কাছে, বলে |
   | Authoritative | আসল record রাখে |

   - Port **53**।
   - **A** = IPv4, **AAAA** = IPv6, **PTR** = IP থেকে নাম।

   </blockquote>
   </details>

82. **Which protocol can cause overload on a CPU of a managed device?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 233 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1034], [ICB Assistant Programmer 2017 NPU PreliAna 486]*  
   A) Net flow  
   B) WCCP  
   C) IP SLA  
   D) SNMP

   answer: D — SNMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) SNMP।** SNMP-তে device-কে বারবার নিজের অবস্থার হিসাব দিতে হয়, আর সেই উত্তর তৈরি করতে তার নিজের CPU খাটে।

   **আগে বেসিকটা বুঝি**

   **SNMP** (Simple Network Management Protocol) দিয়ে অনেক router ও switch-কে এক জায়গা থেকে নজরে রাখা হয়। এতে তিনটি অংশ:

   - **Manager**: কেন্দ্রের computer, যে খোঁজ নেয়।
   - **Managed device**: যার খোঁজ নেওয়া হয়, যেমন router। এর ভেতরে **agent** নামে ছোট একটি program থাকে, সে উত্তর দেয়।
   - **MIB** (Management Information Base): device-এর কোন কোন তথ্য জানা যাবে তার সাজানো তালিকা।

   Manager নিয়মিত প্রশ্ন করে, একে বলে **polling**।

   ![SNMP manager কয়েকটি device-এর agent-এর কাছ থেকে তথ্য নিচ্ছে](images/computer-networks-snmp-manager-agents-0015.svg)
   *প্রশ্ন করে manager, কিন্তু উত্তর বানানোর খাটুনি প্রতিটি device-এর agent-এর।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একজন কর্মীকে প্রতি মিনিটে report দিতে বললে সে আসল কাজ করবে কখন? Router-এরও একই দশা হয়।
   - ধাপ ২: Manager খুব ঘন ঘন poll করলে, বা বিশাল routing table কিংবা ARP table পুরোটা চাইলে, agent অনেক CPU খায়।
   - ধাপ ৩: Cisco-ও এটি high CPU-র পরিচিত কারণ হিসেবে দেখিয়েছে। Device-এ `%SNMP-3-CPUHOG` message-ও আসতে পারে।

   প্রশ্নের "managed device" শব্দটিও SNMP-রই শব্দ। তাই উত্তর **SNMP**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) NetFlow কোন traffic কত গেল তার হিসাব collector-এ পাঠায়, বিশ্লেষণ হয় সেখানে। এটিও কিছু CPU নেয়, তবে প্রশ্নের উত্তর হিসেবে ধরা হয় SNMP।
   - B) WCCP (Web Cache Communication Protocol) web traffic-কে cache server-এর দিকে ঘুরিয়ে দেয়।
   - C) IP SLA নিজে পরীক্ষামূলক traffic পাঠিয়ে delay, jitter, packet loss মাপে।

   **পরীক্ষার জন্য মনে রাখুন**

   - SNMP চলে UDP-তে: **161** (manager-এর প্রশ্ন), **162** (trap)।
   - **Trap**: device নিজে থেকেই manager-কে সমস্যা জানায়।
   - SNMPv1 ও v2c-তে community string (password-এর মতো) খোলা যায়। **SNMPv3**-তে encryption ও authentication আছে।
   - CPU-র চাপ কমাতে polling কম ঘন করা হয়, বড় table চাওয়া এড়ানো হয়।

   </blockquote>
   </details>

83. **Email is a protocol of following layer-** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 246 (ET: N/A)], [NPU PreliAna clouditorg exam], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Sonali Bank Ltd. Assistant Engineer 2016 NPU PreliAna 486], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) Physical layer  
   B) Data Link Layer  
   C) Application layer  
   D) TCP layer

   answer: C — Application layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Application layer।** Email-এর protocol-গুলো user-এর সবচেয়ে কাছের layer-এ, মানে Application layer-এ কাজ করে।

   **আগে বেসিকটা বুঝি**

   - Network-এর কাজ কয়েকটি **layer**-এ ভাগ করা। উপরের layer নিচেরটিকে কাজ দেয়।
   - **Application layer** সবার উপরে। আমরা যেসব program চালাই (browser, mail program), তাদের protocol থাকে এখানে।
   - "Email is a protocol" কথাটি একটু ঢিলেঢালা। Email একটি **service**, আর এর protocol হলো SMTP, POP3, IMAP।

   **এবার প্রশ্নটা সমাধান করি**

   একটি email পাঠালে কোন layer কী করে, দেখুন:

   | Layer | কাজ |
   |---|---|
   | **Application** | SMTP mail-টি নিজের নিয়মে সাজিয়ে দেয় |
   | Transport | TCP সেটিকে ভাগ করে নির্ভুলভাবে পৌঁছায় |
   | Network | IP গন্তব্যের পথ ধরে |
   | Data link | একই link-এর পাশের device পর্যন্ত নেয় |
   | Physical | তারে বা বাতাসে bit পাঠায় |

   "এটি একটি email" এই কথাটি বোঝে শুধু সবার উপরের layer। নিচের layer-গুলোর কাছে এটি সাধারণ data মাত্র। তাই উত্তর **Application layer**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Physical layer শুধু 0 আর 1-কে signal বানিয়ে পাঠায়।
   - B) Data Link Layer একই link-এর device-এর মধ্যে frame পাঠায়, MAC address দেখে।
   - D) "TCP layer" বলতে Transport layer বোঝানো হয়েছে। Email-এর protocol TCP-কে **ব্যবহার করে**, কিন্তু নিজেরা সেখানে থাকে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Application layer: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH।
   - Transport layer: TCP, UDP।
   - Network layer: IP, ICMP।
   - Data link layer: Ethernet, Wi-Fi, PPP।
   - Port: SMTP 25, POP3 110, IMAP 143।

   </blockquote>
   </details>

84. **How many layer internet protocol suites?** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)]*  
   A) 7  
   B) 5  
   C) 3  
   D) 4

   answer: D — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 4।** Internet protocol suite, মানে TCP/IP model, চারটি layer-এ ভাগ করা।

   **আগে বেসিকটা বুঝি**

   - **Internet protocol suite**: Internet যেসব protocol-এ চলে, তাদের পুরো দল। প্রধান দুই সদস্য TCP আর IP, তাই ডাকনাম **TCP/IP**।
   - **Layer**: কাজের একটি স্তর। একেক layer একেক দায়িত্ব নেয়।
   - **OSI model**: বোঝার ও শেখার জন্য বানানো আরেকটি model, এতে 7টি layer।

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে OSI-র 7 layer, ডানে TCP/IP-র 4 layer, রং দিয়ে মিল দেখানো](images/computer-networks-osi-tcpip-layers-0084.svg)
   *একই রঙের অংশ একই কাজ করে। ডান পাশে গুনলে পাবেন 4টি।*

   - ধাপ ১: **Application**: user-এর program-এর protocol (HTTP, SMTP, DNS)। OSI-র উপরের 3টি layer এখানে এক।
   - ধাপ ২: **Transport**: এক program থেকে আরেক program-এ data (TCP, UDP)।
   - ধাপ ৩: **Internet**: এক network থেকে আরেক network-এ পথ (IP, ICMP)।
   - ধাপ ৪: **Network Access** (বা **Link**): নিজের network-এর ভেতরে পাঠানো (Ethernet, Wi-Fi)। OSI-র নিচের 2টি layer এখানে এক।

   মোট **4**। RFC 1122-তেও এই চার ভাগ আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) 7 হলো OSI model-এর layer সংখ্যা। সবচেয়ে বেশি ভুল হয় এখানে।
   - B) 5 layer দেখা যায় কিছু বইয়ে, যেখানে Network Access-কে Data Link ও Physical-এ ভাঙা হয়। মূল TCP/IP model-এ 4।
   - C) 3 layer-এর এমন কোনো পরিচিত TCP/IP model নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - TCP/IP = **4**, OSI = **7**।
   - OSI উপর থেকে নিচে: Application, Presentation, Session, Transport, Network, Data Link, Physical।
   - মনে রাখার বাক্য: **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing।
   - TCP/IP তৈরি হয় USA-র Department of Defense-এর উদ্যোগে, তাই একে **DoD model**-ও বলে।

   </blockquote>
   </details>

85. **Which protocol is used for secured web browsing?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)]*  
   A) WWW  
   B) RSA  
   C) https  
   D) ftp

   answer: C — https  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) https।** শেষের "s" মানে Secure: HTTP-র মতোই web page আনে, তবে encrypt করে।

   **আগে বেসিকটা বুঝি**

   আপনি bank-এর website-এ password লিখলেন। সেটি অনেক router পার হয়ে server-এ যায়।

   - সাধারণ **HTTP** হলে password যায় হুবহু লেখা অবস্থায়। পথে কেউ আড়ি পাতলে পড়ে ফেলবে।
   - **HTTPS** হলে আগে **TLS** দিয়ে লেখাটি এলোমেলো (encrypt) করা হয়। আড়ি পাতলেও অর্থ বের করা যায় না। TLS-এর পুরোনো নাম SSL।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Secured web browsing"-এ দুটি শর্ত: web page আনতে হবে, আর নিরাপদও হতে হবে।
   - ধাপ ২: Web page আনে HTTP পরিবার। অপশনে সেই পরিবারের একমাত্র নাম `https`।
   - ধাপ ৩: Page আনার আগে HTTPS দেখে নেয় site-টি আসল কি না। Server একটি **certificate** দেখায়, যা একটি বিশ্বস্ত প্রতিষ্ঠান (**Certificate Authority**) sign করেছে।

   দুটি শর্তই পূরণ হয়, তাই উত্তর **https**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) WWW হলো Internet-এ থাকা web page-এর সমষ্টি। এটি protocol নয়।
   - B) RSA নিরাপত্তার কাজে লাগে ঠিকই, কিন্তু এটি encryption algorithm, web page আনার protocol নয়।
   - D) ftp file পাঠায়, আর username ও password-ও encrypt করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | HTTP | HTTPS |
   |---|---|---|
   | Port | 80 | 443 |
   | Encryption | নেই | TLS |
   | Certificate | লাগে না | লাগে |

   - এখন চালু version: TLS 1.2 ও TLS 1.3।
   - HTTPS প্রমাণ করে সংযোগ নিরাপদ আর domain-টি আসল। Site-এর মালিক সৎ কি না, তা প্রমাণ করে না।

   </blockquote>
   </details>

86. **POP3(Post Office Protocol V3) is a protocol for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) Email Sending  
   B) Email Receiving  
   C) Email Composing  
   D) Email Storing

   answer: B — Email Receiving  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Email Receiving।** POP3 mail server থেকে আপনার email নামিয়ে আনে।

   **আগে বেসিকটা বুঝি**

   আপনার computer সবসময় চালু থাকে না। তাই কেউ mail পাঠালে সেটি আগে জমা হয় সবসময় চালু থাকা একটি **mail server**-এ। পরে আপনি mail program খুললে সেখান থেকে mail আনতে হয়। এই আনার নিয়মের একটি হলো **POP3**।

   **এবার প্রশ্নটা সমাধান করি**

   ![Email-এর পথ: প্রথম দুই ধাপে SMTP, শেষ ধাপে server থেকে receiver-এ POP3 বা IMAP](images/computer-networks-email-path-0005.svg)
   *POP3 আছে শুধু শেষ ধাপে, receiver-এর পাশে।*

   - ধাপ ১: পথের শুরুতে, sender-এর দিকে, কাজ করে SMTP। তাই POP3 "sending" নয়।
   - ধাপ ২: POP3 কাজ করে শেষ ধাপে, receiver-এর দিকে। তাই এটি **receiving**।
   - ধাপ ৩: Mail নামানোর পর POP3 সাধারণত server-এর copy মুছে দেয়। পরে Internet ছাড়াও নামানো mail পড়া যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Email Sending-এর protocol SMTP।
   - C) Email Composing মানে mail লেখা। এটি হয় Outlook-এর মতো mail program-এ।
   - D) Email Storing করে mail server। POP3 সেখান থেকে শুধু mail আনে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | POP3 | IMAP |
   |---|---|---|
   | Port | 110 (নিরাপদ 995) | 143 (নিরাপদ 993) |
   | পড়ার পর mail | সাধারণত server থেকে মুছে যায় | server-এই থাকে |
   | অনেক device | অসুবিধা | সুবিধা, সবখানে একই inbox |

   - SMTP পাঠায়, POP3 ও IMAP আনে।
   - তিনটিই TCP-র উপর চলা Application Layer protocol।

   </blockquote>
   </details>

87. **What does DNS database contain?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 486]*  
   A) Name server Records  
   B) Hostname-to-address records  
   C) Hostname Aliases  
   D) All of these

   answer: D — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) All of these।** DNS database-এ name server-এর তথ্য, নাম থেকে ঠিকানা আর একটি নামের আরেকটি ডাকনাম, তিনটিই রাখা থাকে।

   **আগে বেসিকটা বুঝি**

   Computer একে অন্যকে চেনে **IP address** দিয়ে, যেমন `203.0.113.10`। মানুষ মনে রাখে নাম, যেমন `www.example.com`। নাম দিলে IP address জানিয়ে দেয় **DNS** (Domain Name System)। এটি অনেকটা মোবাইলের contact list-এর মতো।

   এই contact list-এর প্রতিটি লাইনকে বলে **resource record**। একটি record-এ মূলত তিনটি জিনিস থাকে: নাম, type (কী ধরনের তথ্য) আর মান। ধরুন `example.com`-এর database-টি এমন:

   | নাম | Type | মান | মানে কী |
   |---|---|---|---|
   | `example.com` | NS | `ns1.example.com` | এই domain-এর তথ্যের দায়িত্বে কোন server |
   | `www.example.com` | A | `203.0.113.10` | এই নামের IP address |
   | `ftp.example.com` | CNAME | `www.example.com` | এটি আরেকটি নামের ডাকনাম (alias) |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Name server records" হলো **NS** record। টেবিলের প্রথম লাইন।
   - ধাপ ২: "Hostname-to-address records" হলো **A** record। Hostname মানে computer-এর নাম, address মানে IP।
   - ধাপ ৩: "Hostname aliases" হলো **CNAME** record। Alias মানে ডাকনাম।
   - ধাপ ৪: তিনটিই DNS database-এ থাকে, তাই উত্তর "All of these"।

   **বাকি অপশনগুলো কেন ভুল**

   - A), B), C) প্রতিটি আলাদাভাবে সত্যি, কিন্তু অসম্পূর্ণ। একটি বেছে নিলে বাকি দুটি বাদ পড়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Record | কাজ |
   |---|---|
   | A | নাম থেকে IPv4 address |
   | AAAA | নাম থেকে IPv6 address |
   | CNAME | ডাকনাম থেকে আসল নাম |
   | MX | domain-এর email কোন mail server নেবে |
   | NS | domain-এর দায়িত্বে থাকা name server |
   | PTR | উল্টো কাজ: IP address থেকে নাম |
   | SOA | zone-এর মূল প্রশাসনিক তথ্য, প্রতি zone-এ একটি |

   - সহজ সূত্র: **A** = Address, **MX** = Mail eXchange, **NS** = Name Server।

   </blockquote>
   </details>

88. **Which of the following ports would be commonly used for FTP traffic?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. 23  
   b. 22  
   c. 21  
   d. 25

   answer: c — 21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 21।** FTP server 21 নম্বর port-এ client-এর নির্দেশের জন্য অপেক্ষা করে।

   **আগে বেসিকটা বুঝি**

   - **FTP** (File Transfer Protocol) দিয়ে এক computer থেকে আরেক computer-এ file পাঠানো ও নামানো হয়।
   - **Port** হলো একটি নম্বর, যা বলে দেয় computer-এর কোন program-এর কাছে data যাবে। IP address যদি বাড়ির ঠিকানা হয়, port হলো ফ্ল্যাট নম্বর।

   FTP একটু আলাদা, কারণ এটি একসঙ্গে **দুটি** connection ব্যবহার করে:

   ![FTP client ও server-এর মধ্যে দুটি connection: port 21-এ control, port 20-এ data](images/computer-networks-ftp-two-connections-0025.svg)
   *দুটি তীর আলাদা করে দেখুন: একটিতে নির্দেশ যায়, অন্যটিতে file।*

   - **Control connection (port 21):** login আর নির্দেশ যায়, যেমন "এই file-টি দাও"। পুরো সময় খোলা থাকে।
   - **Data connection:** আসল file যায়। প্রতিবার file পাঠানোর সময় খোলে, কাজ শেষে বন্ধ হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Client প্রথমেই যোগাযোগ করে port **21**-এ। তাই FTP বললে সবাই আগে 21-ই বোঝে।
   - ধাপ ২: Data-র port 20 অপশনে নেই। তাই দ্বিধারও কিছু নেই, উত্তর 21।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 23 হলো Telnet, মানে দূরের computer-এ login। এতে সবকিছু খোলা লেখা হিসেবে যায়।
   - (b) 22 হলো SSH, মানে নিরাপদ দূরবর্তী login। SFTP-ও এই port ব্যবহার করে।
   - (d) 25 হলো SMTP, মানে email পাঠানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - পরপর চারটি port: **20** FTP data, **21** FTP control, **22** SSH, **23** Telnet।
   - **Active mode:** server নিজে client-এর দিকে data connection খোলে, সাধারণত port 20 থেকে।
   - **Passive mode:** client-ই দুটি connection খোলে। Data তখন server-এর একটি বড় নম্বরের port-এ যায়, তাই port 20 লাগে না।
   - নির্দেশ আর data আলাদা পথে যায় বলে FTP-কে **out-of-band** protocol বলে।
   - TFTP আলাদা protocol: UDP port 69, কোনো login নেই।

   </blockquote>
   </details>

89. **Which of the following is a commonly used protocol for VoIP network communication?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. SNMP  
   b. SSH  
   c. DNS  
   d. RTP

   answer: d — RTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) RTP।** Internet-এ ফোনে কথা বলার সময় গলার আওয়াজটুকু বয়ে নিয়ে যায় RTP।

   **আগে বেসিকটা বুঝি**

   **VoIP** মানে Voice over IP, অর্থাৎ internet-এর মাধ্যমে কথা বলা। WhatsApp call এমনই একটি উদাহরণ। আপনার কথা ছোট ছোট টুকরো হয়ে যায়, প্রতিটি টুকরোকে বলে **packet**।

   কথা শুনতে ঠিক লাগার জন্য দুটি জিনিস জানা দরকার:

   - কোন টুকরোর পর কোনটি? নইলে শব্দ উল্টেপাল্টে যাবে।
   - কোন টুকরো কখন বাজাতে হবে? নইলে কথা কখনো তাড়াহুড়ো, কখনো থেমে থেমে শোনাবে।

   **RTP** (Real-time Transport Protocol) প্রতিটি packet-এ ঠিক এই দুটি তথ্য লিখে দেয়:

   | RTP যা যোগ করে | কাজ |
   |---|---|
   | Sequence number | কোন packet আগে, কোনটি পরে; মাঝে কোনটি হারাল |
   | Timestamp | কোন আওয়াজ কোন মুহূর্তে বাজবে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে VoIP যোগাযোগের protocol, মানে real-time আওয়াজ পাঠানোর নিয়ম।
   - ধাপ ২: নামেই মিল আছে: **R**eal-time **T**ransport **P**rotocol। তাই উত্তর RTP।
   - ধাপ ৩: RTP সাধারণত **UDP**-র উপর চলে। হারানো packet আবার পাঠাতে যে সময় লাগে, ততক্ষণে কথার সেই মুহূর্ত পার হয়ে যায়। দেরিতে পাওয়ার চেয়ে একটু বাদ পড়াই ভালো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SNMP দিয়ে router, switch-এর মতো device-এর অবস্থা দেখা ও নিয়ন্ত্রণ করা হয়।
   - (b) SSH দিয়ে নিরাপদে দূরের computer-এ login করা হয়।
   - (c) DNS নাম থেকে IP address বের করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **SIP** (port 5060, নিরাপদ হলে 5061) call শুরু ও শেষ করে; **RTP** আওয়াজ বয়; **RTCP** call-এর মান জানায়।
   - পুরোনো VoIP signalling: **H.323** (ITU-T)।
   - **Jitter** মানে packet-এর মাঝের সময়ের ফাঁক সমান না থাকা। VoIP-তে delay, jitter ও packet loss তিনটিই কম চাই।
   - RTP একা packet পৌঁছানোর নিশ্চয়তা দেয় না।

   </blockquote>
   </details>

90. **A reserved set of IP addresses in a DHCP scope is commonly assigned to which of the following network devices?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Server  
   b. Workstation  
   c. Hub  
   d. Laptop

   answer: a — Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Server।** Server-কে সবাই খুঁজে নেয় তার IP address দিয়ে, তাই তার ঠিকানা বদলানো চলে না। DHCP-তে তার জন্য একটি ঠিকানা আলাদা করে রাখা হয়।

   **আগে বেসিকটা বুঝি**

   - **DHCP** এমন একটি ব্যবস্থা, যা network-এ যুক্ত হওয়া device-কে নিজে থেকে IP address দেয়।
   - **Scope** হলো DHCP server-এর হাতে থাকা ঠিকানার ভাণ্ডার, যেমন `192.168.1.10` থেকে `192.168.1.200`।
   - **Lease** হলো ধার। Device ঠিকানাটি কিছু সময়ের জন্য পায়, পরে সেটি বদলে যেতে পারে।
   - **Reservation** মানে একটি ঠিকানা একটি নির্দিষ্ট device-এর নামে তুলে রাখা। Device চেনা হয় তার **MAC address** দিয়ে, যা network card-এর hardware ঠিকানা।

   Hotel-এর সঙ্গে মিলিয়ে ভাবুন। সাধারণ অতিথি যে ঘর খালি পান, সেটিই নেন। কিন্তু একজনের জন্য 101 নম্বর ঘর সবসময় রাখা থাকে, তিনি যখনই আসুন সেটিই পাবেন। Reservation ঠিক তাই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের "reserved set of IP addresses" মানে এমন ঠিকানা, যা বদলাবে না।
   - ধাপ ২: কার ঠিকানা না বদলানো সবচেয়ে জরুরি? যার কাছে অন্যরা আসে। File server-এর ঠিকানা আজ `.20`, কাল `.35` হলে কেউ আর তাকে খুঁজে পাবে না।
   - ধাপ ৩: তাই reserve করা ঠিকানা সাধারণত পায় **server**। Network printer-ও একই কারণে পায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Workstation মানে সাধারণ ব্যবহারকারীর PC। সে অন্যের কাছে যায়, তার কাছে কেউ আসে না। যেকোনো ঠিকানাতেই চলে।
   - (c) Hub Layer 1-এর যন্ত্র, শুধু signal ছড়ায়। তার IP address-ই লাগে না।
   - (d) Laptop আজ অফিসে, কাল বাসায়। তার জন্য বদলানো ঠিকানাই সুবিধার।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Exclusion** = যে ঠিকানা DHCP নিজে থেকে কাউকে দেবে না; **Reservation** = যা শুধু একটি MAC address পাবে।
   - DHCP-র চার ধাপ **DORA**: Discover, Offer, Request, Acknowledge।
   - UDP port: server 67, client 68।
   - স্থির ঠিকানা চাই: server, printer, router।

   </blockquote>
   </details>

91. **What is SMTP?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Simple Mail Transport protocol  
   b. Simple Mailer Transport protocol  
   c. Single Mail Transfer Protocol  
   d. None of These

   answer: a — Simple Mail Transport protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Simple Mail Transport protocol।** SMTP-র আসল পুরো নাম **Simple Mail Transfer Protocol**। অপশন (a)-তে "Transfer"-এর জায়গায় "Transport" ছাপা, তবু এটিই সবচেয়ে কাছের।

   **আগে বেসিকটা বুঝি**

   SMTP হলো email **পাঠানোর** নিয়ম। আপনি Send চাপলে:

   - আপনার mail program SMTP দিয়ে চিঠিটি আপনার mail server-কে দেয়।
   - সেই server আবার SMTP দিয়ে প্রাপকের mail server-এ পৌঁছে দেয়।

   চিঠি সামনে ঠেলে দেওয়া হচ্ছে, তাই SMTP-কে **push** protocol বলে। Mailbox থেকে চিঠি তুলে আনা এর কাজ নয়। সেই কাজ (**pull**) করে POP3 বা IMAP।

   **মনে রাখার সহজ উপায়**

   অক্ষর ধরে মিলিয়ে নিন:

   | অক্ষর | শব্দ | মানে |
   |---|---|---|
   | S | Simple | সহজ |
   | M | Mail | চিঠি |
   | T | Transfer | এক জায়গা থেকে আরেক জায়গায় নেওয়া |
   | P | Protocol | নিয়ম |

   চারটি অপশনের একটিতেও "Transfer" আর "Simple Mail" একসঙ্গে নেই। (a)-তে শুধু একটি শব্দ আলাদা, আর তার অর্থও কাছাকাছি (পরিবহন)। প্রশ্নকর্তা এটিকেই উত্তর ধরেছেন।

   **একটু সাবধান:** কড়াভাবে দেখলে কোনো অপশনই হুবহু ঠিক নয়, তাই (d) "None of These"-এর পক্ষেও যুক্তি আছে। এই প্রশ্নের দেওয়া উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "Mailer" শব্দটি নামে নেই, নামে আছে "Mail"।
   - (c) "Transfer" ঠিক আছে, কিন্তু শুরুটা "Single" নয়, "Simple"।
   - (d) শুধু তখনই ঠিক হতো, যদি "Transport"-কে ভুল ধরে (a) বাদ দেওয়া হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | পুরো নাম | কাজ | Port |
   |---|---|---|---|
   | SMTP | Simple Mail Transfer Protocol | পাঠানো | 25, 587 |
   | POP3 | Post Office Protocol version 3 | নামানো | 110 |
   | IMAP | Internet Message Access Protocol | server-এ রেখে পড়া | 143 |

   - তিনটিই TCP ব্যবহার করে।
   - MIME-এর সাহায্যে email-এ ছবি, file ও বাংলার মতো ভাষা পাঠানো যায়।

   </blockquote>
   </details>

92. **VOID stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Voice Over Internet Protocol  
   b. Voice Over Instant Protocol  
   c. Variable Optical Internet Protocol  
   d. None of these

   answer: a — Voice Over Internet Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Voice Over Internet Protocol।** প্রশ্নে "VOID" ছাপার ভুল, হবে **VoIP**। এর মানে internet-এর মাধ্যমে কথা বলা।

   **আগে বেসিকটা বুঝি**

   পুরোনো টেলিফোনে কথা বলার সময় দুজনের মধ্যে পুরো একটি লাইন আটকে থাকে, চুপ থাকলেও। এর নাম **circuit switching**।

   VoIP অন্যভাবে কাজ করে:

   - **Codec** নামের একটি অংশ আপনার গলার আওয়াজকে digital data বানায় এবং ছোট করে।
   - সেই data ছোট ছোট **packet**-এ ভাগ হয়ে অন্য সব data-র সঙ্গে একই network দিয়ে যায়। এর নাম **packet switching**।
   - ওপাশে packet-গুলো আবার সাজিয়ে আওয়াজ বানানো হয়।

   WhatsApp call বা অফিসের IP phone এভাবেই চলে। আলাদা টেলিফোন লাইন লাগে না, তাই খরচও কম।

   **মনে রাখার সহজ উপায়**

   নামটি নিজেই কাজটি বলে দেয়: **Vo** = Voice, **IP** = Internet Protocol। মানে Voice চলে IP-র উপর (over) দিয়ে। IP শব্দটি আপনি "IP address"-এ আগেই দেখেছেন, সেখানেও I মানে Internet।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "Instant Protocol" নামে এখানে কিছু নেই। I মানে Internet।
   - (c) "Variable Optical" বানানো শব্দ। V মানে Voice।
   - (d) প্রশ্নের "VOID" বানান দেখে এটি বেছে নিতে মন চাইতে পারে। কিন্তু (a)-তে VoIP-এর হুবহু পুরো নাম আছে, তাই বোঝাই যায় ভুলটি ছাপার।

   **পরীক্ষার জন্য মনে রাখুন**

   - **SIP** call শুরু ও শেষ করে, **RTP** আওয়াজের packet বয়ে নেয় (সাধারণত UDP-র উপর)।
   - **H.323** = ITU-T-র পুরোনো VoIP মান।
   - **PSTN** = প্রচলিত টেলিফোন network, circuit switching ব্যবহার করে। VoIP ব্যবহার করে packet switching।
   - VoIP-এর তিন শত্রু: delay (দেরি), jitter (দেরি কমবেশি হওয়া), packet loss (packet হারানো)। এগুলো কমাতে **QoS** দিয়ে voice-কে আগে যেতে দেওয়া হয়।

   </blockquote>
   </details>

93. **Which protocol is used to send an email over the Internet?** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 834]*  
   (a) FTP  
   (b) SMTP  
   (c) HTTP  
   (d) SNMP

   answer: b — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SMTP।** Email পাঠানোর কাজটি করে SMTP (Simple Mail Transfer Protocol)।

   **আগে বেসিকটা বুঝি**

   **Protocol** মানে দুটি computer-এর কথা বলার নিয়ম। একেক কাজের জন্য একেক নিয়ম। Email-এর বেলায় কাজ দুটি, আর নিয়মও আলাদা:

   - **পাঠানো:** চিঠি সামনে ঠেলে দেওয়া (push)।
   - **তুলে আনা:** নিজের mailbox থেকে চিঠি টেনে আনা (pull)।

   ![Email-এর পথ: sender থেকে দুটি mail server হয়ে receiver; প্রথম দুই ধাপে SMTP, শেষ ধাপে POP3 বা IMAP](images/computer-networks-email-path-0005.svg)
   *কমলা তীর দুটি দেখুন: পাঠানোর দুই ধাপেই SMTP।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি Send চাপলেন। চিঠি আপনার program থেকে আপনার mail server-এ গেল **SMTP** দিয়ে।
   - ধাপ ২: আপনার server চিঠিটি internet পার করে প্রাপকের server-এ দিল, আবারও **SMTP** দিয়ে।
   - ধাপ ৩: প্রাপক সেখান থেকে চিঠি পড়েন POP3 বা IMAP দিয়ে। প্রশ্নে চাওয়া হয়েছে "send", তাই এই ধাপটি নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FTP দিয়ে file আদান-প্রদান হয় (port 20 ও 21)।
   - (c) HTTP দিয়ে browser আর web server-এর মধ্যে web page যায় (port 80)।
   - (d) SNMP দেখতে SMTP-র মতো, কিন্তু মাঝের অক্ষর **N** মানে Network। এটি router, switch-এর মতো device-এর উপর নজর রাখে (UDP 161 ও 162)।

   **পরীক্ষার জন্য মনে রাখুন**

   - SMTP-র port: server থেকে server-এ **25**, নিজের mail program থেকে পাঠাতে **587**। দুটিই TCP।
   - তুলে আনা: POP3 (110) সাধারণত চিঠি নামিয়ে নেয়; IMAP (143) চিঠি server-এই রাখে, তাই সব device-এ একই inbox দেখা যায়।
   - Browser-এ Gmail খুললে browser আর Gmail-এর মধ্যে চলে HTTPS। কিন্তু Gmail থেকে অন্য mail server-এ যেতে সেই SMTP-ই লাগে।
   - সহজ সূত্র: **S**MTP = **S**end।

   </blockquote>
   </details>

94. **________is used to store web addresses for future use?** *[49th Special BCS (Computer Science) NPU PreliAna 826]*  
   (a) Routing  
   (b) DNS resolution  
   (c) Caching  
   (d) ARP resolution

   answer: c — Caching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Caching।** একবার পাওয়া তথ্য কাছে রেখে দেওয়া, যাতে পরের বার আবার খুঁজতে না হয়, এটাই caching।

   **আগে বেসিকটা বুঝি**

   বন্ধুর ফোন নম্বর একবার জেনে নিলে আপনি সেটি লিখে রাখেন। পরের বার আর জিজ্ঞেস করতে হয় না। Computer-ও তাই করে।

   `example.com` লিখলে computer-কে আগে জানতে হয় এর **IP address** কত। সেটি বের করার ব্যবস্থার নাম **DNS**। এই খোঁজে একটু সময় লাগে। তাই উত্তরটি পাওয়ার পর computer সেটি **DNS cache**-এ রেখে দেয়। **Cache** মানে কাছের ছোট জমার জায়গা।

   **এবার প্রশ্নটা সমাধান করি**

   | কখন | কী হয় |
   |---|---|
   | প্রথমবার `example.com` | cache-এ নেই, DNS server-কে জিজ্ঞেস করা হয়, উত্তর cache-এ জমা হয় |
   | দ্বিতীয়বার `example.com` | উত্তর cache-এই আছে, সঙ্গে সঙ্গে পাওয়া যায় |

   - ধাপ ১: প্রশ্নের মূল কথা "**store** ... for **future use**", মানে পরে লাগবে বলে জমা রাখা।
   - ধাপ ২: খোঁজা নয়, পথ ঠিক করাও নয়, শুধু জমা রাখা। এই কাজের নাম **caching**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Routing হলো packet কোন পথে যাবে তা ঠিক করা।
   - (b) DNS resolution হলো নাম থেকে IP address খুঁজে বের করা। এটিই সবচেয়ে কাছের ফাঁদ: resolution **খোঁজে**, caching সেই ফল **জমা রাখে**।
   - (d) ARP resolution হলো একই LAN-এর ভেতরে IP address থেকে MAC address (hardware-এর ঠিকানা) বের করা।

   **পরীক্ষার জন্য মনে রাখুন**

   - DNS cache থাকে তিন জায়গায়: browser, operating system আর DNS resolver।
   - **TTL** (Time To Live) বলে দেয় একটি record কত second cache-এ রাখা যাবে। সময় শেষে আবার নতুন করে খোঁজা হয়।
   - Windows-এ `ipconfig /displaydns` cache দেখায়, `ipconfig /flushdns` মুছে দেয়।
   - Cache-এ ভুয়া ঠিকানা ঢুকিয়ে দেওয়ার আক্রমণ: **DNS cache poisoning**।

   </blockquote>
   </details>

95. **A site opens by IP address but not by domain name. What is the problem?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. DNS  
   B. DHCP  
   C. NAT  
   D. ARP

   answer: A — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) DNS।** IP address দিলে site খোলে, মানে পথ আর server ঠিক আছে। শুধু নাম থেকে IP address বের করার ধাপটি কাজ করছে না, আর সেই ধাপটি DNS-এর।

   **আগে বেসিকটা বুঝি**

   Site খুলতে দুটি আলাদা কাজ লাগে:

   - **নাম থেকে ঠিকানা:** `www.example.com` লিখলে **DNS** (Domain Name System) জানায় এর IP address কত। যেন contact list থেকে নম্বর বের করা।
   - **ঠিকানায় পৌঁছানো:** সেই IP address-এর server-এর সঙ্গে যোগাযোগ করে page আনা। যেন নম্বরটিতে call করা।

   ![উপরে নাম দিলে DNS ধাপে আটকে যায়; নিচে IP address সরাসরি দিলে DNS বাদ দিয়ে server-এ পৌঁছে যায়](images/computer-networks-open-by-ip-not-name-0095.svg)
   *দুই পথের তফাত শুধু একটি ধাপে: DNS।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: IP address লিখে site খুলছে। তাহলে cable, router, internet, web server সব ঠিক।
   - ধাপ ২: নাম লিখলে খুলছে না। দুই ক্ষেত্রে তফাত কোথায়? শুধু নামকে IP address বানানোর ধাপে।
   - ধাপ ৩: তাই সমস্যা **DNS**-এ। হয় DNS server সাড়া দিচ্ছে না, নয়তো তার ঠিকানা ভুল দেওয়া, নয়তো record-টাই ভুল।

   নিজে পরীক্ষা করার উপায়:

   ```text
   nslookup example.com            আপনার DNS server-কে জিজ্ঞেস করে
   nslookup example.com 8.8.8.8    Google-এর DNS server-কে জিজ্ঞেস করে
   ipconfig /flushdns              জমে থাকা পুরোনো DNS উত্তর মোছে
   ```

   দ্বিতীয়টি উত্তর দিল কিন্তু প্রথমটি দিল না? তাহলে আপনার DNS server-ই গোলমাল করছে।

   **বাকি অপশনগুলো কেন ভুল**

   - B) DHCP device-কে IP address দেয়। এটি ব্যর্থ হলে Windows নিজে `169.254.x.x` ঠিকানা নেয়, তখন IP দিয়েও site খুলত না।
   - C) NAT private IP-কে public IP-তে বদলায়। এটি বন্ধ হলে internet-ই চলত না।
   - D) ARP একই network-এ IP থেকে MAC address বের করে। এটি না চললে router পর্যন্তই যাওয়া যেত না।

   **পরীক্ষার জন্য মনে রাখুন**

   | লক্ষণ | সম্ভাব্য কারণ |
   |---|---|
   | IP দিয়ে খোলে, নামে খোলে না | DNS |
   | IP address `169.254.x.x` | DHCP server পাওয়া যায়নি |
   | Link light নেভা | cable বা port (Physical layer) |

   - DNS port **53**: সাধারণ প্রশ্ন UDP-তে, zone transfer ও বড় উত্তর TCP-তে।
   - `hosts` file-এ হাতে নাম ও IP লেখা থাকে। Windows-এ `C:\Windows\System32\drivers\etc\hosts`, Linux-এ `/etc/hosts`।

   </blockquote>
   </details>

96. **Which protocol is primarily used to securely transfer files over the internet?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 (ET: DU)]*  
   A) FTP  
   B) HTTP  
   C) SFTP  
   D) SMTP

   answer: C — SFTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) SFTP।** SFTP file পাঠায় encrypt করে, মানে তালাবদ্ধ অবস্থায়। পথে কেউ ধরলেও পড়তে পারে না।

   **আগে বেসিকটা বুঝি**

   - **File transfer** মানে এক computer থেকে আরেক computer-এ file নেওয়া।
   - **Encryption** মানে তথ্যকে এমন সাংকেতিক রূপ দেওয়া, যা চাবি ছাড়া পড়া যায় না।
   - **SSH** (Secure Shell) দুটি computer-এর মধ্যে encrypt করা একটি পথ বানায়, যেন একটি বন্ধ সুড়ঙ্গ।

   **SFTP** (SSH File Transfer Protocol) সেই সুড়ঙ্গের ভেতর দিয়ে file পাঠায়। খোলা postcard আর সিল করা খামের তফাত ভাবুন:

   | | FTP | SFTP |
   |---|---|---|
   | Password | খোলা লেখা, পথে পড়া যায় | encrypt করা |
   | File-এর data | খোলা | encrypt করা |
   | Connection | দুটি (নির্দেশ ও data আলাদা) | একটি |
   | Port | 21 (data-র জন্য 20 বা অন্য port) | 22 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি শর্ত: "**securely**" আর "**transfer files**"।
   - ধাপ ২: File transfer-এর protocol আছে দুটি, FTP আর SFTP।
   - ধাপ ৩: নিরাপদ শুধু **SFTP**। তাই উত্তর C।

   **বাকি অপশনগুলো কেন ভুল**

   - A) FTP file পাঠায় ঠিকই, কিন্তু password-সহ সবকিছু খোলা লেখা হিসেবে যায়। "Securely" শর্তটি মেলে না।
   - B) HTTP web page আনে (port 80), আর এটিও encrypt করা নয়। নিরাপদ রূপটি HTTPS (port 443)।
   - D) SMTP email পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SFTP মানে "FTP + নিরাপত্তা" নয়। এটি আলাদা protocol, SSH-এর অংশ, port **22**।
   - **FTPS** হলো FTP + SSL/TLS। Port 21 (explicit) বা 990 (implicit)।
   - **SCP**-ও SSH দিয়ে file copy করে, port 22।
   - **TFTP**: UDP port 69, login বা নিরাপত্তা কিছুই নেই।
   - SSH (22) নিরাপদ, Telnet (23) নয়। FTP আর SFTP-র সম্পর্কও তেমনই।

   </blockquote>
   </details>

## Networking Fundamentals & Terminology (82)

### Core Networking Concepts & Protocols (70)

1. **Which command is commonly used to test network connectivity between two hosts?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) format  
   B) ping  
   C) chkdsk  
   D) netstat

   answer: B — ping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) ping।** `ping` অন্য computer-কে ছোট একটি বার্তা পাঠিয়ে দেখে, উত্তর ফিরে আসে কি না।

   **আগে বেসিকটা বুঝি**

   - **Host** মানে network-এ যুক্ত যেকোনো device: PC, server, phone।
   - **Network connectivity** মানে এক host থেকে আরেক host-এ পৌঁছানো যাচ্ছে কি না।

   অন্ধকার ঘরে ঢুকে আপনি ডাকলেন, "কেউ আছেন?" কেউ সাড়া দিলে বুঝলেন মানুষ আছে। `ping` ঠিক এভাবেই ডাক পাঠায়।

   **এবার প্রশ্নটা সমাধান করি**

   নিজের computer-কে `ping` করলে এমন দেখায়:

   ```text
   Pinging 127.0.0.1 with 32 bytes of data:
   Reply from 127.0.0.1: bytes=32 time<1ms TTL=128
   ```

   - ধাপ ১: "Reply from ..." মানে ওপাশ সাড়া দিয়েছে, তাই connection আছে।
   - ধাপ ২: `time` বলে যেতে-আসতে কত সময় লাগল। কম হলে ভালো।
   - ধাপ ৩: "Request timed out" মানে সময়ের মধ্যে কোনো উত্তর আসেনি।

   অপশনগুলোর মধ্যে এই পরীক্ষা করে শুধু **ping**।

   **একটু সাবধান:** উত্তর না এলেই host বন্ধ, এমন নয়। অনেক firewall ইচ্ছা করে `ping`-এর উত্তর আটকে রাখে।

   **বাকি অপশনগুলো কেন ভুল**

   - A) `format` disk-কে নতুন করে ব্যবহারের জন্য তৈরি করে, আগের সব file চলে যায়।
   - C) `chkdsk` (check disk) disk-এ ভুল আছে কি না দেখে।
   - D) `netstat` নিজের computer-এর চালু connection আর খোলা port-এর তালিকা দেখায়। এটিও network-এর command, তাই ফাঁদ। কিন্তু এটি অন্য host-কে ডাক দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কাজ |
   |---|---|
   | `ping` | host পর্যন্ত পৌঁছানো যায় কি না |
   | `tracert` (Linux-এ `traceroute`) | পথে কোন কোন router পড়ে |
   | `ipconfig` | নিজের IP address ও অন্যান্য setting |
   | `nslookup` | নামের IP address কত, DNS-কে জিজ্ঞেস করে |
   | `netstat` | চালু connection ও খোলা port |
   | `arp -a` | IP ও MAC address-এর জোড়া |

   - `ping` ব্যবহার করে **ICMP** protocol: Echo Request যায়, Echo Reply আসে।

   </blockquote>
   </details>

2. **Which Windows command displays the current IP configuration?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) net user  
   B) ipconfig  
   C) diskpart  
   D) ping

   answer: B — ipconfig  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) ipconfig।** Windows-এ নিজের computer-এর IP address ও সঙ্গের setting দেখায় `ipconfig`।

   **আগে বেসিকটা বুঝি**

   Network-এ চলতে একটি computer-এর তিনটি তথ্য লাগে। এগুলোকেই একসঙ্গে **IP configuration** বলে:

   | তথ্য | সহজ মানে |
   |---|---|
   | IP address | এই computer-এর ঠিকানা |
   | Subnet mask | ঠিকানার কতটুকু নিজের এলাকা (network) বোঝায় |
   | Default gateway | এলাকার বাইরে যেতে যে router দিয়ে বের হতে হয় |

   **মনে রাখার সহজ উপায়**

   নামটিই ভেঙে দেখুন: **ip** + **config** (configuration)। মানে "IP-র setting দেখাও"। Command Prompt-এ `ipconfig` লিখলেই উপরের তিনটি তথ্য চলে আসে।

   আরও কিছু কাজ:

   ```text
   ipconfig /all        সব খুঁটিনাটি: MAC address, DHCP server, DNS server
   ipconfig /release    DHCP থেকে পাওয়া ঠিকানা ফেরত দেয়
   ipconfig /renew      DHCP থেকে আবার ঠিকানা চায়
   ipconfig /flushdns   জমে থাকা DNS উত্তর মোছে
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - A) `net user` Windows-এর user account দেখায় ও বদলায়।
   - C) `diskpart` hard disk-কে ভাগ (partition) করে।
   - D) `ping` অন্য host সাড়া দেয় কি না দেখে। এটি নিজের setting দেখায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Windows-এ `ipconfig`; Linux-এ পুরোনো `ifconfig`, নতুন `ip addr`।
   - **MAC address** দেখতে চাই `ipconfig /all`। শুধু `ipconfig`-এ তা আসে না। `getmac` দিয়েও দেখা যায়।
   - ঠিকানা `169.254.x.x` দেখালে বুঝবেন DHCP server থেকে ঠিকানা পাওয়া যায়নি। একে **APIPA** বলে।

   </blockquote>
   </details>

3. **Which Windows command displays active network connections and listening ports?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) dir  
   B) copy  
   C) netstat  
   D) cls

   answer: C — netstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) netstat।** আপনার computer এখন কার কার সঙ্গে যুক্ত, আর কোন port খুলে বসে আছে, দুটিই দেখায় `netstat`।

   **আগে বেসিকটা বুঝি**

   - **Port** হলো একটি নম্বর, যা বোঝায় computer-এর কোন program-এর সঙ্গে কথা হচ্ছে।
   - **Listening port** মানে দরজা খুলে কেউ আসার অপেক্ষা করা। যেমন একটি web server port 80-তে বসে থাকে।
   - **Active connection** মানে দুই পক্ষের মধ্যে যোগাযোগ এখন চালু।

   **এবার প্রশ্নটা সমাধান করি**

   `netstat -ano` চালালে এ রকম লাইন আসে (নমুনা):

   | Local Address | Foreign Address | State | PID |
   |---|---|---|---|
   | `0.0.0.0:445` | `0.0.0.0:0` | `LISTENING` | 4 |
   | `192.168.1.10:50312` | `203.0.113.10:443` | `ESTABLISHED` | 8120 |

   - ধাপ ১: প্রথম লাইনে `LISTENING`, মানে port 445 খোলা, কেউ আসার অপেক্ষায়।
   - ধাপ ২: দ্বিতীয় লাইনে `ESTABLISHED`, মানে একটি server-এর port 443-এর সঙ্গে connection চালু আছে।
   - ধাপ ৩: প্রশ্নের দুটি জিনিসই এক জায়গায় পেলাম। নামটিও তাই: **net**work **stat**istics।

   **বাকি অপশনগুলো কেন ভুল**

   - A) `dir` একটি folder-এর ভেতরের file-এর তালিকা দেখায়।
   - B) `copy` file-এর আরেকটি কপি বানায়।
   - D) `cls` পর্দার লেখা মুছে পরিষ্কার করে (clear screen)।

   **পরীক্ষার জন্য মনে রাখুন**

   | Switch | কাজ |
   |---|---|
   | `-a` | সব connection আর listening port |
   | `-n` | নামের বদলে সংখ্যা দেখায় |
   | `-o` | কোন program-এর connection, তার PID (process-এর নম্বর) |
   | `-r` | routing table; `route print`-এর মতোই |

   - কোন program কোন port দখল করে আছে জানতে: `netstat -ano`।
   - নতুন Linux-এ একই কাজে `ss` ব্যবহার হয়।

   </blockquote>
   </details>

4. **Which protocol resolves an IPv4 address to a MAC address on a local network?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) ARP  
   C) DHCP  
   D) Default gateway

   answer: B — ARP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) ARP।** IP address জানা আছে, কিন্তু MAC address জানা নেই। সেটি জেনে দেয় ARP (Address Resolution Protocol)।

   **আগে বেসিকটা বুঝি**

   একটি computer-এর ঠিকানা দুটি:

   - **IP address**, যেমন `192.168.1.20`। এটি software-এর দেওয়া, বদলাতে পারে।
   - **MAC address**, যেমন `00:1A:2B:3C:4D:5E`। এটি network card-এর hardware ঠিকানা, 48 bit-এর।

   একই **LAN** (এক অফিস বা বাসার network)-এর ভেতরে data আসলে পৌঁছায় MAC address দেখে। অথচ আমরা সাধারণত জানি শুধু IP address। এই ফাঁকটাই ভরে ARP।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন PC-A (`192.168.1.10`) পাঠাতে চায় `192.168.1.20`-কে।

   ![PC-A সবাইকে জিজ্ঞেস করে 192.168.1.20 কার; শুধু PC-C নিজের MAC address জানিয়ে উত্তর দেয়](images/computer-networks-arp-ask-reply-0100.svg)
   *উপরে প্রশ্ন যাচ্ছে সবার কাছে, নিচে উত্তর আসছে শুধু একজনের কাছ থেকে।*

   - ধাপ ১: PC-A আগে নিজের **ARP cache** দেখে। এটি আগে জানা IP ও MAC জোড়ার তালিকা।
   - ধাপ ২: সেখানে না পেলে সবাইকে জিজ্ঞেস করে, "এই IP কার?" এটি **ARP Request**, আর সবাইকে পাঠানোকে বলে **broadcast**।
   - ধাপ ৩: যার IP, শুধু সে নিজের MAC address জানায়। এটি **ARP Reply**, শুধু একজনকে পাঠানো, মানে **unicast**।
   - ধাপ ৪: PC-A জোড়াটি cache-এ রেখে data পাঠায়।

   **বাকি অপশনগুলো কেন ভুল**

   - A) DNS **নাম** থেকে IP address বের করে, MAC নয়।
   - C) DHCP device-কে IP address **দেয়**।
   - D) Default gateway কোনো protocol নয়। এটি network-এর বাইরে যাওয়ার router।

   **পরীক্ষার জন্য মনে রাখুন**

   - ARP: IP থেকে MAC। RARP উল্টো: MAC থেকে IP (এখন অচল, জায়গা নিয়েছে DHCP)।
   - Request = broadcast, Reply = unicast।
   - IPv6-এ ARP নেই, তার কাজ করে **NDP** (Neighbor Discovery Protocol)।
   - `arp -a` দিয়ে ARP cache দেখা যায়।
   - মিথ্যা ARP reply পাঠিয়ে ঠকানোর নাম **ARP spoofing**।

   </blockquote>
   </details>

5. **Which protocol is used by the ping utility to test network reachability?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) HTTP  
   C) ICMP  
   D) SMTP

   answer: C — ICMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) ICMP।** `ping`-এর ডাক আর তার সাড়া, দুটিই ICMP বার্তা।

   **আগে বেসিকটা বুঝি**

   `ping` একটি ছোট program। এটি অন্য computer-কে ডাকে আর সাড়া এলে জানায়। কিন্তু ডাকটি কোন ভাষায় যাবে? সেই ভাষাই **ICMP** (Internet Control Message Protocol)।

   ICMP আপনার file বা email বহন করে না। এর কাজ network-এর খবর দেওয়া: পৌঁছানো গেল কি না, কোথায় আটকাল। ডাকঘরে চিঠি না পৌঁছালে যে "ফেরত" স্লিপ আসে, ভাবুন সেটির মতো।

   **এবার প্রশ্নটা সমাধান করি**

   | দিক | বার্তার নাম | Type নম্বর |
   |---|---|---|
   | আপনি থেকে ওপাশে | Echo Request ("আছেন?") | 8 |
   | ওপাশ থেকে আপনার কাছে | Echo Reply ("আছি") | 0 |

   - ধাপ ১: `ping` পাঠায় Echo Request।
   - ধাপ ২: ওপাশের host চালু থাকলে Echo Reply ফেরত দেয়।
   - ধাপ ৩: মাঝের সময়টুকু মেপে `ping` দেখায়। দুটি বার্তাই **ICMP**-র।

   **বাকি অপশনগুলো কেন ভুল**

   - A) FTP file আদান-প্রদান করে (TCP port 20 ও 21)।
   - B) HTTP web page আনে (TCP port 80)।
   - D) SMTP email পাঠায় (TCP port 25)।

   এই তিনটিই Application Layer-এর protocol, আর TCP port-এ চলে। ICMP Network Layer-এর, তাই এর **কোনো port নম্বর নেই**।

   **পরীক্ষার জন্য মনে রাখুন**

   | ICMP Type | মানে |
   |---|---|
   | 0 | Echo Reply |
   | 3 | Destination Unreachable (পৌঁছানো গেল না) |
   | 5 | Redirect (অন্য পথে যাও) |
   | 8 | Echo Request |
   | 11 | Time Exceeded (TTL শেষ) |

   - ICMP বার্তা IP packet-এর ভেতরে বসে যায়।
   - Windows-এর `tracert`-ও ICMP ব্যবহার করে। পথের router-গুলো Type 11 পাঠায়, তাতেই তাদের চেনা যায়।
   - অনেক `ping` একসঙ্গে পাঠিয়ে কাউকে অচল করার আক্রমণ: **ping flood**।

   </blockquote>
   </details>

6. **An enterprise network experiences high jitter and packet drops on VoIP calls over a WAN link. Which Quality of Service (QoS) mechanism should be deployed so prioritize voice traffic into a strict priority queue?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 783]*  
   (a) Weighted Random Early Detection (WRED)  
   (b) Low Latency Queuing (LLQ)  
   (c) Class-Based Weighted Fair Queuing (CBWFQ) without priority  
   (d) Traffic Shaping with Leaky Bucket

   answer: b — Low Latency Queuing (LLQ)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Low Latency Queuing (LLQ)।** LLQ কথা বলার packet-কে আলাদা একটি সারিতে রাখে, আর সেই সারি সবসময় আগে ছাড়া হয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের শব্দগুলো আগে সহজ করি:

   - **VoIP** = internet দিয়ে ফোনে কথা বলা।
   - **WAN link** = দূরের অফিসের সঙ্গে সংযোগ। এর গতি সাধারণত সীমিত, তাই এখানে ভিড় জমে।
   - **Jitter** = packet আসার মাঝের ফাঁক সমান না থাকা। কথা কেটে কেটে শোনায়।
   - **Packet drop** = packet হারিয়ে যাওয়া।
   - **Queue** = router-এ packet-এর অপেক্ষার সারি।
   - **QoS** (Quality of Service) = কোন traffic আগে যাবে, তা ঠিক করার ব্যবস্থা।

   রাস্তার জ্যামে ambulance-কে সবাই আগে যেতে দেয়। **Strict priority queue** সেই ambulance-এর lane। সেখানে কেউ থাকলে router আগে তাকেই ছাড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের আসল শর্ত "**strict priority queue**"।
   - ধাপ ২: **CBWFQ** traffic-কে কয়েকটি class-এ ভাগ করে প্রত্যেককে bandwidth-এর একটি ভাগ দেয়। কিন্তু কাউকে সবার আগে যেতে দেয় না।
   - ধাপ ৩: CBWFQ-র সঙ্গে একটি strict priority queue যোগ করলেই হয় **LLQ**।
   - ধাপ ৪: Voice সেই queue-তে বসলে অপেক্ষা কমে, তাই jitter-ও কমে। বাকিরা যেন একেবারে আটকে না যায়, সে জন্য এই queue-র bandwidth-এর একটি সীমাও বেঁধে দেওয়া হয় (policing)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) WRED queue পুরো ভরার আগেই এলোমেলোভাবে কিছু packet ফেলে দেয়, যাতে ভিড় না জমে। এটি কাউকে আগে পাঠায় না।
   - (c) CBWFQ-র নামেই লেখা "without priority"। প্রশ্নের শর্তই এতে নেই।
   - (d) Traffic Shaping বাড়তি packet একটু ধরে রেখে সমান গতিতে ছাড়ে। Voice-কে এটি এগিয়ে দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **LLQ = CBWFQ + strict priority queue**, voice-এর জন্য সবচেয়ে মানানসই।
   - WRED = congestion **avoidance** (ভিড় হওয়ার আগে ব্যবস্থা)।
   - Shaping বাড়তি packet জমিয়ে রাখে, Policing ফেলে দেয়।
   - Voice packet-এ সাধারণত **DSCP EF (46)** চিহ্ন দেওয়া হয়, যা দেখে router চেনে।
   - FIFO = যে আগে আসে সে আগে যায়, কোনো অগ্রাধিকার নেই।

   </blockquote>
   </details>

7. **The client in socket programming must know which information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792], [NPU PreliAna 493]*  
   (a) IP address of Server  
   (b) Port number  
   (c) Both IP address of Server & Port number  
   (d) Only its own IP address

   answer: c — Both IP address of Server & Port number  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Both IP address of Server & Port number।** Client-কে জানতে হয় কোন computer-এ যাবে, আর সেই computer-এর কোন program-এর কাছে যাবে।

   **আগে বেসিকটা বুঝি**

   - **Server** সেবা দেয় আর অপেক্ষা করে। **Client** নিজে থেকে যোগাযোগ শুরু করে।
   - **Socket** হলো দুই program-এর কথা বলার পথের এক প্রান্ত। ফোনালাপের ক্ষেত্রে যেমন দুই পাশে দুটি ফোন।

   একটি server-এ একসঙ্গে অনেক program চলতে পারে: একটি web, একটি email, একটি database। তাই শুধু computer-এর ঠিকানা যথেষ্ট নয়:

   ![একটি server-এর একই IP address-এ কয়েকটি port; browser যায় 443 নম্বর দরজায়](images/computer-networks-port-doors-0001.svg)
   *IP address নিয়ে যায় দালান পর্যন্ত, port নম্বর চেনায় কোন দরজা।*

   **এবার প্রশ্নটা সমাধান করি**

   Java-তে client-এর code-টি দেখুন:

   ```java
   Socket s = new Socket("192.168.1.10", 5000);
   ```

   - ধাপ ১: `"192.168.1.10"` = server-এর IP address। কোন computer?
   - ধাপ ২: `5000` = server-এর port। কোন program?
   - ধাপ ৩: একটি বাদ দিলে connection খোলা যায় না। তাই দুটিই লাগে, উত্তর (c)।

   Server-এর ঠিকানার জায়গায় নামও (যেমন `example.com`) দেওয়া যায়। সেটি আগে IP address-এ বদলে নেওয়া হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু IP address দিলে computer পাওয়া যায়, কোন program তা বোঝা যায় না।
   - (b) শুধু port দিলে কোন computer, সেটাই জানা যায় না।
   - (d) নিজের IP আর নিজের port operating system নিজেই বসিয়ে দেয়। তা দিয়ে server খুঁজে পাওয়া যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Socket address = IP address + port number।**
   - Server-এর ক্রম: `socket`, `bind`, `listen`, `accept`। Client-এর ক্রম: `socket`, `connect`।
   - Java-তে server-এ `ServerSocket`, client-এ `Socket`।
   - Stream socket ব্যবহার করে TCP, Datagram socket ব্যবহার করে UDP।
   - Client-এর সাময়িক port-এর নাম **ephemeral port**।

   </blockquote>
   </details>

8. **During a packet analysis using Wireshark, a sequence shows an ICMP packet with Type 3, Code 3. What does this message represent?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 782]*  
   (a) Echo Request  
   (b) Echo Reply  
   (c) Time Exceeded: TIL expired in transit  
   (d) Destination Unreachable: Port Unreachable

   answer: d — Destination Unreachable: Port Unreachable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Destination Unreachable: Port Unreachable।** Type 3 বলে "গন্তব্যে পৌঁছানো গেল না", আর Code 3 বলে কারণটা: port-এ কেউ ছিল না।

   **আগে বেসিকটা বুঝি**

   - **Wireshark** একটি program, যা network-এ চলা packet ধরে তার ভেতরটা দেখায়।
   - **ICMP** হলো network-এর খবর জানানোর protocol, বিশেষ করে সমস্যার খবর।

   প্রতিটি ICMP বার্তায় দুটি সংখ্যা থাকে। ডাক্তারের রিপোর্টের মতো ভাবুন:

   - **Type** = বড় বিভাগ ("পেটের সমস্যা")
   - **Code** = ঠিক কোনটা ("গ্যাস্ট্রিক")

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Type 3** = Destination Unreachable, মানে গন্তব্যে পৌঁছে দেওয়া গেল না।
   - ধাপ ২: কেন গেল না, সেটি বলে Code:

   | Type 3-এর Code | কী পৌঁছানো গেল না |
   |---|---|
   | 0 | Network |
   | 1 | Host (computer) |
   | 2 | Protocol |
   | **3** | **Port** |
   | 4 | Packet ভাঙা দরকার, কিন্তু ভাঙা নিষেধ করা আছে |

   - ধাপ ৩: Code 3 = Port Unreachable। মানে packet ঠিক computer-এ পৌঁছেছে, কিন্তু সেই port-এ কোনো program অপেক্ষায় ছিল না। বাড়ি খুঁজে পেলেন, কিন্তু ওই ফ্ল্যাট খালি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Echo Request হলো Type 8, `ping`-এর ডাক।
   - (b) Echo Reply হলো Type 0, `ping`-এর সাড়া।
   - (c) Time Exceeded হলো Type 11। Code 0 মানে পথেই TTL শেষ। ছাপায় "TIL" আছে, হবে **TTL** (Time To Live)।

   **পরীক্ষার জন্য মনে রাখুন**

   - মূল Type: 0 Echo Reply, 3 Unreachable, 5 Redirect, 8 Echo Request, 11 Time Exceeded।
   - Type 3-এর Code ক্রম মনে রাখুন ছোট হতে থাকা জায়গা দিয়ে: Network, Host, Protocol, Port = 0, 1, 2, 3।
   - Port Unreachable পাঠায় গন্তব্যের computer নিজে; বেশি দেখা যায় **UDP**-তে।
   - Linux-এর `traceroute` সাধারণত UDP packet পাঠায়। Port Unreachable এলে বোঝে শেষ গন্তব্যে পৌঁছে গেছে।

   </blockquote>
   </details>

9. **Which of the following is the appropriate concept of a thin client?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 879]*  
   (a) A workstation that stores all programs locally.  
   (b) A terminal that performs most processing locally.  
   (c) A computer that relies on a server to execute applications and store data.  
   (d) A computer equipped with high-end graphics and storage for standalone use.

   answer: c — A computer that relies on a server to execute applications and store data.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) A computer that relies on a server to execute applications and store data.** Thin client নিজে সামান্য কাজ করে। Program চালানো আর data রাখা, দুটিই করে server।

   **আগে বেসিকটা বুঝি**

   **Client** হলো যে computer-এর সামনে আপনি বসেন। **Server** হলো network-এর ওপাশের শক্তিশালী computer, যা অনেককে সেবা দেয়।

   **Thin** মানে পাতলা। এই client-এর processor ছোট, memory কম, অনেক সময় hard disk-ও থাকে না। TV-র সঙ্গে তুলনা করুন: অনুষ্ঠান তৈরি হয় স্টেশনে, TV শুধু দেখায়।

   ![Thin client keyboard ও mouse-এর খবর server-এ পাঠায়; server program চালিয়ে পর্দার ছবি ফেরত দেয়](images/computer-networks-thin-client-server-0105.svg)
   *আসল কাজ হচ্ছে ডান পাশে, server-এ।*

   উল্টোটি হলো **thick client** (fat client): সাধারণ PC, যা নিজেই program চালায় ও file রাখে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে একটাই প্রশ্ন করুন: কাজটা কোথায় হচ্ছে?

   - (a) "stores all programs locally": নিজের কাছে।
   - (b) "most processing locally": নিজের কাছে।
   - (c) "relies on a **server**": server-এ। এটিই thin client।
   - (d) "standalone use": একা একা, নিজের কাছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) সব program নিজের কাছে রাখে thick client।
   - (b) বেশির ভাগ processing নিজে করাও thick client-এর স্বভাব।
   - (d) এটি শক্তিশালী workstation, thin client-এর ঠিক উল্টো।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Thin client | Thick client |
   |---|---|---|
   | Processing | server-এ | নিজের কাছে |
   | Data | server-এ | নিজের disk-এ |
   | Network ছাড়া | প্রায় অচল | চলে |
   | দেখাশোনা | এক জায়গা থেকে, সহজ | প্রতিটি আলাদা করে |

   - Thin client বেশি দেখা যায় **VDI** (Virtual Desktop Infrastructure)-তে, যেখানে পুরো desktop-টাই server-এ চলে।
   - **Zero client** আরও হালকা, তাতে নিজস্ব operating system-ও নেই।
   - দুর্বলতা: server বা network বন্ধ হলে সবার কাজ থেমে যায়।

   </blockquote>
   </details>

10. **Which device is most dependent on network connectivity to function properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 881]*  
   (a) A standalone desktop with installed software  
   (b) A thin client accessing virtual desktops  
   (c) A gaming console with offline mode  
   (d) A digital camera with internal memory

   answer: b — A thin client accessing virtual desktops  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) A thin client accessing virtual desktops।** এর desktop, program, file সবই দূরের server-এ। Network গেলে তার কাছে কাজ করার মতো কিছুই থাকে না।

   **আগে বেসিকটা বুঝি**

   - **Thin client** হলো হালকা একটি computer, যা নিজে প্রায় কিছুই চালায় না। শুধু পর্দা দেখায় আর keyboard ও mouse-এর খবর পাঠায়।
   - **Virtual desktop** হলো এমন একটি Windows বা Linux desktop, যা আপনার টেবিলে নয়, দূরের server-এর ভেতরে চলে। এই ব্যবস্থার নাম **VDI** (Virtual Desktop Infrastructure)।

   দুটি মিললে দাঁড়ায় video call-এর মতো অবস্থা: ওপাশে যা হচ্ছে, আপনি শুধু তার ছবি দেখছেন। লাইন কাটলে পর্দা থেমে যায়।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি device-এর network-এর তার খুলে নিন, তারপর দেখুন কী হয়:

   | Device | Network ছাড়া |
   |---|---|
   | (a) Standalone desktop | চলে, program নিজের disk-এ |
   | (b) Thin client | **প্রায় অচল** |
   | (c) Gaming console, offline mode | চলে, offline mode তো সে জন্যই |
   | (d) Digital camera | চলে, ছবি নিজের memory-তে |

   সবচেয়ে বেশি নির্ভরশীল তাই **(b)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "Standalone" মানেই একা চলতে পারে।
   - (c) "Offline mode" মানে network ছাড়া খেলার ব্যবস্থা।
   - (d) "Internal memory" মানে ছবি রাখার জায়গা camera-র ভেতরেই।

   প্রতিটি ভুল অপশনের ভেতরেই সূত্র দেওয়া আছে: standalone, offline, internal।

   **পরীক্ষার জন্য মনে রাখুন**

   - Thin client = server ও network-এর উপর নির্ভরশীল; thick client = network ছাড়াও কাজ চলে।
   - সুবিধা: দাম ও বিদ্যুৎ কম লাগে, update ও backup এক জায়গা থেকে হয়, data চুরির ঝুঁকি কম।
   - অসুবিধা: server বন্ধ হলে সবাই বসে থাকে (single point of failure), আর গতি নির্ভর করে network-এর উপর।
   - একই ধরনের নির্ভরতা দেখা যায় web app আর cloud-এর বেলায়।

   </blockquote>
   </details>

11. **Short Questions: 5\*2=10** *[BCC Assistant Programmer/Technical Writer/Assistant Network Engineer 18.10.2025 BTBX 240]*  
   a) Which are the transmission protocols?  
   b) What is SSL?  
   c) What is DHCP?  
   d) In which layer does routing occur? e) [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) TCP ও UDP; (b) SSL = Secure Sockets Layer; (c) DHCP = Dynamic Host Configuration Protocol; (d) Network Layer।** এটি MCQ নয়, ছোট ছোট লিখিত প্রশ্ন। (e) অংশটি মূল প্রশ্নে পাওয়া যায়নি।

   **আগে বেসিকটা বুঝি**

   **Protocol** মানে computer-দের কথা বলার নিয়ম। Network-এর কাজ কয়েকটি **layer** বা স্তরে ভাগ করা, প্রতিটি স্তরের নিজের কাজ:

   | Layer | কাজ |
   |---|---|
   | Application | মানুষ যা ব্যবহার করে, যেমন web বা email |
   | Transport | এক program থেকে আরেক program-এ data পৌঁছে দেওয়া |
   | Network | এক এলাকা থেকে আরেক এলাকায় যাওয়ার পথ খোঁজা |
   | Data Link | একই এলাকার ভেতরে পাশের device-এ পৌঁছানো |

   **এবার প্রশ্নটা সমাধান করি**

   **a) Transmission protocol কোনগুলো?** Transport Layer-এর দুটি মূল protocol:

   - **TCP** (Transmission Control Protocol): আগে connection বানায়, হারানো data আবার পাঠায়, ক্রম ঠিক রাখে। একটু ধীর কিন্তু নির্ভরযোগ্য, যেন স্বাক্ষর নিয়ে দেওয়া চিঠি। Web, email ও file পাঠাতে লাগে।
   - **UDP** (User Datagram Protocol): connection ছাড়াই পাঠিয়ে দেয়, হারালে আর পাঠায় না। তাই দ্রুত, যেন ডাকবাক্সে ফেলে দেওয়া সাধারণ চিঠি। DNS, DHCP, VoIP-এ লাগে।

   **b) SSL কী?** Secure Sockets Layer। এটি browser আর server-এর মধ্যে data-কে encrypt করে, মানে সাংকেতিক বানায়, যাতে পথে কেউ পড়তে না পারে। Certificate দিয়ে server আসল কি না, তাও যাচাই করে। এখন SSL বাতিল, তার জায়গায় চলে **TLS**। তবু মুখে মুখে "SSL" নামটিই চলে। HTTPS = HTTP + SSL/TLS, port 443।

   **c) DHCP কী?** যে protocol network-এ যুক্ত device-কে নিজে থেকে IP address, subnet mask, default gateway ও DNS server-এর ঠিকানা দেয়। এটি না থাকলে প্রতিটি device-এ হাতে করে ঠিকানা বসাতে হতো। কাজটি হয় চার ধাপে: client খোঁজে, server প্রস্তাব দেয়, client সেটি চায়, server নিশ্চিত করে। ইংরেজি নামের প্রথম অক্ষর মিলিয়ে বলে **DORA**।

   **d) Routing কোন layer-এ হয়?** **Network Layer**, মানে OSI-এর Layer 3। Router destination IP address দেখে packet-এর পথ বাছে। TCP/IP model-এ এই স্তরের নাম Internet Layer।

   **বাকি অপশনগুলো কেন ভুল**

   এখানে a) থেকে d) অপশন নয়, আলাদা প্রশ্ন। যেসব ভুলে নম্বর কাটা যায়:

   - SSL-এর S-কে "Security" লেখা। ঠিক হলো **Secure** Sockets Layer।
   - DHCP-র C-কে "Control" লেখা। ঠিক হলো **Configuration**।
   - Routing-কে Data Link Layer-এ বসানো। সেখানে হয় switching, MAC address দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hub ও repeater Layer 1, switch ও bridge Layer 2, router Layer 3।
   - DHCP চলে UDP-তে: server port 67, client port 68।
   - Routing-এর তিনটি protocol: RIP, OSPF আর BGP। প্রথম দুটি একই প্রতিষ্ঠানের ভেতরে চলে, BGP চলে বড় বড় প্রতিষ্ঠানের network-এর মধ্যে।

   </blockquote>
   </details>

12. **What is the primary function of a Repeater in a computer network?** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 217]*  
   (a) To filter network traffic and manage bandwidth  
   (b) To route data packets between different networks based on IP addresses  
   (c) To regenerate and amplify signals to extend the physical length of the network  
   (d) To connect networks with different architectures or protocols

   answer: c — To regenerate and amplify signals to extend the physical length of the network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) To regenerate and amplify signals to extend the physical length of the network।** Repeater দুর্বল হয়ে যাওয়া signal নতুন করে বানিয়ে সামনে পাঠায়, তাই network আরও দূর পর্যন্ত যেতে পারে।

   **আগে বেসিকটা বুঝি**

   দূর থেকে কাউকে ডাকলে গলা ক্ষীণ হয়ে যায়। Cable-এর ভেতরে signal-এরও তাই হয়। এই দুর্বল হওয়ার নাম **attenuation**। সাধারণ Ethernet cable (UTP) এ কারণে একটানা প্রায় 100 m পর্যন্ত ব্যবহার করা হয়।

   মাঝপথে একজন দাঁড়িয়ে কথাটা শুনে আবার জোরে বলে দিলে দূরের মানুষও শুনতে পায়। **Repeater** সেই মাঝের মানুষ।

   ![Signal যেতে যেতে দুর্বল হয়, repeater সেটি নতুন করে জোরালো বানিয়ে পাঠায়](images/computer-networks-repeater-weak-strong-0178.svg)
   *Repeater-এর দুই পাশে ঢেউয়ের উচ্চতা মিলিয়ে দেখুন।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Repeater শুধু signal চেনে। কোনো ঠিকানা পড়ে না।
   - ধাপ ২: তাই যে অপশনে traffic বাছাই, IP address বা protocol বদলের কথা আছে, সেগুলো এর কাজ হতে পারে না।
   - ধাপ ৩: বাকি থাকে (c): signal পুনরায় তৈরি করা আর দূরত্ব বাড়ানো।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Traffic filter করতে ঠিকানা পড়তে হয়। সে কাজ switch, bridge বা firewall-এর।
   - (b) IP address দেখে পথ বাছে **router**।
   - (d) ভিন্ন protocol-এর network জোড়া লাগায় **gateway**।

   **পরীক্ষার জন্য মনে রাখুন**

   | Device | OSI Layer | কী দেখে |
   |---|---|---|
   | Repeater, Hub | 1 (Physical) | শুধু signal |
   | Bridge, Switch | 2 (Data Link) | MAC address |
   | Router | 3 (Network) | IP address |
   | Gateway | 7 পর্যন্ত | পুরো protocol বদলাতে পারে |

   - **Regenerate** আর **amplify** এক নয়। Amplifier noise-সহ সবকিছু বড় করে; repeater bit-গুলো চিনে পরিষ্কার নতুন signal বানায়।
   - Hub আসলে অনেক port-এর repeater।
   - Repeater collision domain ভাগ করে না, switch করে।

   </blockquote>
   </details>

13. **(b) Which transmission medium is usually used in a LAN? What is its maximum length and bit rate? Write the name of data at different layers of the TCP/IP model.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 236]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: LAN-এ সাধারণত twisted-pair cable (UTP), সর্বোচ্চ 100 m; Cat5e-এ 1 Gbps, Cat6a-এ 10 Gbps।** Layer অনুযায়ী data-র নাম: message, segment (বা datagram), packet, frame।

   **আগে বেসিকটা বুঝি**

   - **LAN** (Local Area Network) = এক ঘর, অফিস বা ভবনের network।
   - **Transmission medium** = যার ভেতর দিয়ে signal যায়: তামার cable, fiber বা বাতাস।
   - **Bit rate** = এক second-এ কত bit যায়। 1 Gbps = 100 কোটি bit প্রতি second।

   **UTP** (Unshielded Twisted Pair) cable-এ চার জোড়া তামার তার থাকে, প্রতি জোড়া পেঁচানো। পেঁচানোর ফলে বাইরের electrical noise অনেকটা কাটাকাটি হয়ে যায়। দাম কম, লাগানো সহজ, মাথায় **RJ-45** connector। তাই প্রায় সব অফিসে এটিই থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   **অংশ ১: medium, দৈর্ঘ্য ও bit rate**

   | Cable | গতি | সর্বোচ্চ দৈর্ঘ্য |
   |---|---|---|
   | Cat5 | 100 Mbps | 100 m |
   | Cat5e | 1 Gbps | 100 m |
   | Cat6 | 1 Gbps | 100 m |
   | Cat6 | 10 Gbps | প্রায় 55 m |
   | Cat6a | 10 Gbps | 100 m |

   100 m-এর বেশি হলে signal দুর্বল হয়ে যায়। তখন মাঝে switch লাগে বা fiber ব্যবহার করতে হয়।

   **অংশ ২: কোন layer-এ data-র কী নাম**

   চিঠি খামে ভরা হয়, খাম বস্তায়, বস্তা গাড়িতে। Data-ও প্রতি layer-এ নতুন মোড়ক (**header**) পায়, আর মোড়ক বদলালে নামও বদলায়। এই মোড়ানোর নাম **encapsulation**।

   ![Application থেকে Data Link পর্যন্ত প্রতি layer-এ নতুন header যোগ হয় ও data-র নাম বদলায়](images/computer-networks-pdu-encapsulation-0064.svg)
   *ডান পাশের নামগুলো দেখুন। Network layer-এ "datagram" আর "packet" দুটি নামই চলে।*

   | TCP/IP layer | Data-র নাম |
   |---|---|
   | Application | message (data) |
   | Transport | segment (TCP), datagram (UDP) |
   | Internet | packet (IP datagram) |
   | Network Access | frame, তারে গিয়ে bit |

   **পরীক্ষার জন্য মনে রাখুন**

   - উপর থেকে নিচে: **Message, Segment, Packet, Frame, Bit**। যেকোনো layer-এর data-র সাধারণ নাম **PDU** (Protocol Data Unit)।
   - লিখিত উত্তরে cable-এর category লিখে তারপর গতি লিখুন, কারণ গতি category-র উপর নির্ভর করে।
   - বেশি দূরত্ব ও গতির জন্য **fiber optic**।
   - পুরোনো coaxial Ethernet: 10BASE2 = 185 m, 10BASE5 = 500 m।

   </blockquote>
   </details>

14. **Which of these is the default port number when using HTTPS?[ HTTPS ব্যবহারের সময় ডিফল্ট পোর্ট নম্বর কোনটি? ]** *[Combined Bank Senior Officer (IT) 04.10.2024 BTBX 502 (ET: ANZA)]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 443।** ঠিকানায় `https://` থাকলে browser নিজে থেকেই server-এর 443 নম্বর port-এ যায়।

   **আগে বেসিকটা বুঝি**

   - **HTTP** = browser আর website-এর মধ্যে page আনা-নেওয়ার নিয়ম। সব খোলা লেখা হিসেবে যায়।
   - **HTTPS** = একই HTTP, কিন্তু **TLS** দিয়ে encrypt করা, মানে সাংকেতিক। Password বা card নম্বর পথে কেউ পড়তে পারে না। TLS হলো SSL-এর নতুন রূপ।
   - **Port** = server-এর একটি দরজার নম্বর। **Default port** মানে নম্বর না লিখলে যেটি ধরে নেওয়া হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![Browser https ঠিকানা খুললে server-এর port 443-এ যায়](images/computer-networks-port-doors-0001.svg)
   *নিচের সবুজ দরজাটি HTTPS-এর।*

   - ধাপ ১: আপনি লিখলেন `https://example.com`। কোনো port লেখেননি।
   - ধাপ ২: Browser `https` দেখে নিজে থেকে `443` ধরে নেয়। মানে দাঁড়াল `https://example.com:443`।
   - ধাপ ৩: `http://` লিখলে ধরত `80`। তাই HTTPS-এর উত্তর **443**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 80 হলো সাধারণ HTTP-র port। নাম দুটি কাছাকাছি বলে এখানেই বেশি ভুল হয়।
   - (c) 20 হলো FTP-র data পাঠানোর port।
   - (d) 40 কোনো পরিচিত service-এর port নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Port | Service |
   |---|---|
   | 20, 21 | FTP (data, control) |
   | 22 | SSH, SFTP |
   | 23 | Telnet |
   | 25 | SMTP |
   | 53 | DNS |
   | 67, 68 | DHCP (server, client) |
   | 80 | HTTP |
   | 110 | POP3 |
   | 143 | IMAP |
   | **443** | **HTTPS** |
   | 3389 | RDP |

   - Port-এর তিন ভাগ: 0-1023 well-known, 1024-49151 registered, 49152-65535 dynamic (ephemeral)।

   </blockquote>
   </details>

15. **In a network, the response and transit time is used to assess-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 2024 NPU PreliAna 482], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 897], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 502 (ET: ANZA)]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Performance।** Data পৌঁছাতে আর উত্তর পেতে কত সময় লাগে, তা দিয়ে বোঝা যায় network কতটা ভালো **চলছে**। সেটাই performance।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের দুটি সময় আগে চিনে নিই:

   - **Transit time** = একটি message এক device থেকে আরেক device-এ পৌঁছাতে যত সময় নেয়।
   - **Response time** = আপনি কিছু চাইলেন, আর তার উত্তর পেলেন, মাঝের সময়টুকু।

   রেস্টুরেন্টে খাবার অর্ডার দেওয়ার কথা ভাবুন। রান্নাঘর থেকে টেবিলে খাবার আসার সময় হলো transit time। অর্ডার দেওয়া থেকে খাবার পাওয়া পর্যন্ত পুরোটা response time।

   **এবার প্রশ্নটা সমাধান করি**

   একটি network ভালো কি না, তা তিন দিক থেকে মাপা হয়:

   | মাপকাঠি | কী দিয়ে মাপা হয় |
   |---|---|
   | **Performance** | transit time, response time, throughput, delay |
   | Reliability | কত ঘন ঘন বন্ধ হয়, ঠিক হতে কত সময় লাগে |
   | Security | data অন্যের হাতে পড়া থেকে কতটা সুরক্ষিত |

   প্রশ্নের দুটি সময়ই প্রথম সারিতে। তাই উত্তর **Performance**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Reliability মানে ভরসা করা যায় কি না। এটি মাপা হয় নষ্ট হওয়ার হার দিয়ে, গতি দিয়ে নয়। খুব দ্রুত network-ও বারবার বন্ধ হতে পারে।
   - (b) Longevity মানে কত দিন টিকবে। এটি network-এর তিন মাপকাঠির মধ্যে নেই।
   - (d) Security মানে সুরক্ষা। সময়ের সঙ্গে এর সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Network-এর তিন মাপকাঠি: **Performance, Reliability, Security**।
   - **Bandwidth** = সর্বোচ্চ যত data যেতে পারে; **throughput** = আসলে যত যাচ্ছে। রাস্তা কত চওড়া আর আসলে কত গাড়ি পার হচ্ছে, এই তফাত।
   - Throughput বেশি হলে ভালো, delay কম হলে ভালো।
   - Latency = propagation + transmission + queuing + processing delay।
   - Reliability-র সঙ্গে যুক্ত শব্দ: failure, recovery time।

   </blockquote>
   </details>

16. **Given, IP address: 102.168.1.50 and Subnet Mask: 255.255.255.240** *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 397 (ET: JOCL)]*  
   i. Find the range of valid host address?  
   ii. Find Network Address?  
   iii. Find Broadcast address?

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Network address 102.168.1.48; host range 102.168.1.49 থেকে 102.168.1.62; broadcast address 102.168.1.63।** এই mask-এ ঠিকানাগুলো 16টি করে ভাগ হয়, আর 50 পড়ে 48-63 ভাগে।

   **আগে বেসিকটা বুঝি**

   IP address-এ চারটি সংখ্যা থাকে, প্রতিটিকে বলে **octet**। একটি octet-এর মান 0 থেকে 255, মোট 256টি।

   **Subnet mask** বলে দেয় ঠিকানার কতটুকু **network** (কোন এলাকা) আর কতটুকু **host** (এলাকার কোন বাড়ি):

   - Mask-এ 255 মানে সেই octet পুরোটাই network।
   - এখানে প্রথম তিনটি 255, তাই `102.168.1` বদলাবে না। হিসাব শুধু শেষ octet-এ, যেখানে mask 240।

   একটি এলাকার দুটি ঠিকানা কাউকে দেওয়া যায় না:

   - একদম **প্রথমটি** = **network address**, পুরো এলাকার নাম।
   - একদম **শেষেরটি** = **broadcast address**, এলাকার সবাইকে একসঙ্গে ডাকার ঠিকানা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এক ভাগে কতটি ঠিকানা? 256 − 240 = **16**।
   - ধাপ ২: 0 থেকে 16 করে এগোই: 0, 16, 32, **48**, 64 ...
   - ধাপ ৩: 50 আছে 48 আর 64-এর মাঝে। তাই ভাগটি 48 থেকে 63।

   ![শেষ octet 16টি করে ভাগ; 50 আছে 48-63 block-এ; 48 network, 49 থেকে 62 host, 63 broadcast](images/computer-networks-subnet-28-block-0112.svg)
   *উপরে block খুঁজে নিন, নিচে সেই block-এর তিন অংশ দেখুন।*

   - ধাপ ৪: ভাগের প্রথমটি **48** = network address, শেষেরটি **63** = broadcast address।
   - ধাপ ৫: মাঝের **49 থেকে 62** host-দের। সংখ্যা 16 − 2 = 14টি।

   **Binary দিয়ে মিলিয়ে দেখা:** ঠিকানা আর mask-এ AND করলে network address আসে। AND মানে দুটিই 1 হলে তবেই 1।

   ```text
   50  = 00110010
   240 = 11110000
   AND = 00110000 = 48
   ```

   **বাকি অপশনগুলো কেন ভুল**

   এখানে i, ii, iii অপশন নয়, তিনটি আলাদা প্রশ্ন। যে ভুলগুলো বেশি হয়:

   - 48 আর 63-কেও host ধরা। প্রথম ও শেষ ঠিকানা কোনো device পায় না।
   - Network address হিসেবে `102.168.1.0` লেখা। সেটি ঠিক হতো mask `255.255.255.0` হলে।
   - Broadcast হিসেবে 64 লেখা। 64 হলো পরের ভাগের শুরু, তার এক কম 63-ই broadcast।

   **পরীক্ষার জন্য মনে রাখুন**

   | Mask-এর শেষ octet | Prefix | Block size | Host |
   |---|---|---|---|
   | 128 | /25 | 128 | 126 |
   | 192 | /26 | 64 | 62 |
   | 224 | /27 | 32 | 30 |
   | 240 | /28 | 16 | 14 |
   | 248 | /29 | 8 | 6 |
   | 252 | /30 | 4 | 2 |

   - **Block size = 256 − mask।** ব্যবহারযোগ্য host = block size − 2 = 2ʰ − 2, যেখানে h হলো host bit-এর সংখ্যা।
   - প্রথম host = network address + 1, শেষ host = broadcast address − 1।

   </blockquote>
   </details>

17. **Set of rules is called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) domain  
   b) resource locator  
   c) hypertext  
   d) protocol

   answer: d — protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) protocol।** Computer-রা একে অন্যের সঙ্গে কথা বলতে যে নিয়মগুলো মেনে চলে, তার নাম protocol।

   **আগে বেসিকটা বুঝি**

   ফোনে কথা বলার অলিখিত নিয়ম আছে: আগে "হ্যালো", তারপর কথা, শেষে বিদায়। দুজন একই ভাষা না জানলে কথাই এগোয় না। Computer-দের ক্ষেত্রে এই নিয়ম লিখে ঠিক করা থাকে, কারণ তারা আন্দাজ করতে পারে না।

   একটি protocol তিনটি বিষয় ঠিক করে দেয়:

   | অংশ | কী ঠিক করে | ফোনের উদাহরণ |
   |---|---|---|
   | **Syntax** | data কোন ছাঁচে সাজানো | বাক্য গঠনের নিয়ম |
   | **Semantics** | কোন অংশের মানে কী | কথার অর্থ |
   | **Timing** | কখন ও কত দ্রুত পাঠাবে | একজন থামলে অন্যজন বলবে |

   **মনে রাখার সহজ উপায়**

   "Rules" শব্দটি দেখলেই protocol ভাবুন। HTTP, FTP, SMTP, TCP, IP নামগুলোর শেষের **P** মানে সব জায়গায় **Protocol**। প্রতিটি একেক কাজের নিয়ম।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Domain হলো website-এর নাম, যেমন `example.com`।
   - b) Resource locator এসেছে **URL** (Uniform Resource Locator) থেকে, মানে web-এ কোনো জিনিসের ঠিকানা।
   - c) Hypertext হলো এমন লেখা, যাতে link থাকে; click করলে অন্য page-এ যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Protocol-এর তিন উপাদান: **syntax, semantics, timing**।
   - অনেক protocol একসঙ্গে কাজ করলে বলে **protocol suite**, যেমন TCP/IP।
   - **De facto** standard চলে ব্যবহারের জোরে; **de jure** standard কোনো স্বীকৃত সংস্থা অনুমোদন করে।
   - Internet-এর protocol-গুলোর দলিলের নাম **RFC**, প্রকাশ করে IETF।
   - Data communication-এর পাঁচ উপাদান: message, sender, receiver, medium, protocol।

   </blockquote>
   </details>

18. **a) Write full form: DHCP and ARP** *[Financial Reporting Council Bangladesh Junior IT Manager 10.05.2024 CMPCT 402 (ET: FRCB)]*  
   b) Answer the following question give IP  
   192. 168.10.100/26  
   (i) Find Network address.  
   (ii) Maximum Number of Host.  
   (iii) Broadcast address of the IP address  
   9. 1.5.31 and default subnet mask  
   250. 0.0.0

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: DHCP = Dynamic Host Configuration Protocol, ARP = Address Resolution Protocol।** `192.168.10.100/26`-এর network address `192.168.10.64`, host 62টি, broadcast `192.168.10.127`। `9.1.5.31`-এর network address `9.0.0.0`, broadcast `9.255.255.255`।

   **আগে বেসিকটা বুঝি**

   - **DHCP** network-এ যুক্ত device-কে নিজে থেকে IP address দেয়।
   - **ARP** IP address জানা থাকলে তার MAC address (hardware-এর ঠিকানা) বের করে।

   এবার IP-র অংশ। একটি IP address মোট **32 bit**। চারটি সংখ্যার প্রতিটি 8 bit। ঠিকানার প্রথম অংশ বলে কোন **network**, বাকি অংশ বলে কোন **host**।

   `/26` মানে প্রথম 26 bit network-এর। যে সংখ্যা দিয়ে এই ভাগ দেখানো হয়, সেটি **subnet mask**।

   **এবার প্রশ্নটা সমাধান করি**

   **প্রথম ঠিকানা: 192.168.10.100/26**

   - ধাপ ১: Host-এর জন্য থাকে 32 − 26 = **6 bit**।
   - ধাপ ২: 6 bit দিয়ে 2⁶ = **64**টি ঠিকানা হয়। তাই শেষ সংখ্যাটি 64টি করে ভাগ হয়: 0-63, 64-127, 128-191, 192-255।
   - ধাপ ৩: 100 পড়ে **64-127** ভাগে।

   ![100 আছে 64-127 block-এ; 64 subnet address, 65 থেকে 126 host, 127 broadcast](images/computer-networks-subnet-26-block-0116.svg)
   *প্রথম ঠিকানাটি network-এর, শেষেরটি broadcast-এর।*

   | প্রশ্ন | উত্তর |
   |---|---|
   | (i) Network address | `192.168.10.64` |
   | (ii) সর্বোচ্চ host | 64 − 2 = **62** |
   | (iii) Broadcast address | `192.168.10.127` |

   2 বাদ যায়, কারণ network address আর broadcast address কোনো device পায় না।

   **দ্বিতীয় ঠিকানা: 9.1.5.31, default mask**

   - ধাপ ১: প্রথম সংখ্যা 9, আছে 1-126-এর মধ্যে। তাই এটি **Class A**।
   - ধাপ ২: Class A-র default mask `255.0.0.0`, মানে শুধু প্রথম সংখ্যাটি network-এর।
   - ধাপ ৩: Host অংশে সব 0 বসালে network address `9.0.0.0`। সব 255 বসালে broadcast address `9.255.255.255`।
   - ধাপ ৪: Host = 2²⁴ − 2 = 16,777,214টি।

   প্রশ্নে mask ছাপা হয়েছে "250. 0.0.0"। এটি ছাপার ভুল, হবে `255.0.0.0`। Mask-এ বাম দিক থেকে 1-গুলো টানা থাকতে হয়, কিন্তু 250 = `11111010`, মাঝে 0 আছে।

   **বাকি অপশনগুলো কেন ভুল**

   এটি লিখিত প্রশ্ন, বাছাই করার অপশন নেই। যে ভুলগুলো বেশি হয়:

   - DHCP-র C-কে "Control" লেখা। ঠিক হলো **Configuration**।
   - Host 64 লেখা। 2 বাদ দিতে ভুলবেন না।
   - /26-এর network address-কে `192.168.10.0` লেখা। সেটি 0-63 ভাগের।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | প্রথম সংখ্যা | Default mask |
   |---|---|---|
   | A | 1-126 | `255.0.0.0` |
   | B | 128-191 | `255.255.0.0` |
   | C | 192-223 | `255.255.255.0` |

   - 127 দিয়ে শুরু ঠিকানা loopback-এর জন্য, তাই Class A থামে 126-এ।

   </blockquote>
   </details>

19. **From the given table of IP addresses, identify which address is a Loopback address. Explain the reason behind your answer and mention the standard range of loopback addresses.** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 382 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 127 দিয়ে শুরু ঠিকানাটি, সাধারণত 127.0.0.1।** Loopback-এর পুরো range হলো 127.0.0.0 থেকে 127.255.255.255। মূল প্রশ্নের table-টি আমাদের কাছে নেই, তাই table-এ যেটির প্রথম সংখ্যা 127, সেটিই উত্তর হবে।

   **আগে বেসিকটা বুঝি**

   সাধারণ IP address দিয়ে **অন্য** computer-কে ডাকা হয়। কিন্তু computer কখনো কখনো **নিজের** সঙ্গেই কথা বলতে চায়। সে জন্য আলাদা করে রাখা ঠিকানাই **loopback address**। Loop মানে ঘুরে আসা, back মানে ফেরত।

   ![127.0.0.1-এ পাঠানো packet computer-এর ভেতরেই ঘুরে আসে, network card পর্যন্ত যায় না](images/computer-networks-loopback-0077.svg)
   *Packet কখনোই বাইরের network-এ যায় না।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Table-এর প্রতিটি ঠিকানার শুধু **প্রথম সংখ্যা** দেখুন।
   - ধাপ ২: 127 পেলেই সেটি loopback। পরের তিনটি সংখ্যা যা-ই হোক।

   **কারণ হিসেবে যা লিখবেন:**

   - এই ঠিকানায় পাঠানো data operating system-এর TCP/IP software নিজের ভেতরেই ফিরিয়ে দেয়।
   - তা network card দিয়ে বের হয় না, কোনো router-এও যায় না।
   - Internet-এর নিয়মে 127 দিয়ে শুরু পুরো block এই কাজের জন্য সংরক্ষিত। লেখা হয় `127.0.0.0/8`।

   **কাজে লাগে কোথায়:**

   - `ping 127.0.0.1` দিয়ে দেখা যায়, নিজের computer-এর TCP/IP ঠিক চলছে কি না।
   - নিজের computer-এ বানানো website নিজেই দেখা যায় `http://localhost`-এ। `localhost` নামটি এই ঠিকানাকেই বোঝায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ঠিকানা | মানে |
   |---|---|
   | `127.0.0.0/8` | IPv4 loopback |
   | `::1` | IPv6 loopback |
   | `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | private (নিজেদের network-এর জন্য) |
   | `169.254.0.0/16` | APIPA, DHCP server না পেলে |
   | `255.255.255.255` | নিজের network-এর সবাইকে |
   | `0.0.0.0` | "এই host", এখনো ঠিকানা পায়নি |

   - শুধু `127.0.0.1` নয়, 127 দিয়ে শুরু **সব** ঠিকানাই loopback।
   - এ কারণে Class A-র ব্যবহারযোগ্য network 126-এ থামে।

   </blockquote>
   </details>

20. **You are given the IP address 192.168.10.100/26. Answer the following question.** *[NSDA Assistant Programmer 10.03.2024 BTBX 378 (ET: NSDA)]*  
   a) What is the subnet address?  
   b) What is the first valid host address?  
   c) What is the last valid host address?  
   d) What is the broadcast address?  
   e) What is the subnet mask?

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: subnet address 192.168.10.64; প্রথম host 192.168.10.65; শেষ host 192.168.10.126; broadcast 192.168.10.127; mask 255.255.255.192।** /26-এ ঠিকানাগুলো 64টি করে ভাগ হয়, আর 100 পড়ে 64-127 ভাগে।

   **আগে বেসিকটা বুঝি**

   একটি IP address আসলে 32টি bit (0 বা 1)। `/26` মানে বাম দিক থেকে প্রথম **26 bit network**-এর, বাকি **6 bit host**-এর।

   একটি আবাসিক এলাকার মতো ভাবুন:

   - **Subnet address** = এলাকার নাম। ভাগের প্রথম ঠিকানা।
   - **Broadcast address** = এলাকার মাইক, সবাই শোনে। ভাগের শেষ ঠিকানা।
   - **Host address** = মাঝের বাড়িগুলো, যা device পায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১ (**mask**): 26টি 1 আর 6টি 0 লিখি। 8 bit করে ভাগ করলে:

   ```text
   11111111 . 11111111 . 11111111 . 11000000
      255   .    255   .    255   .   192
   ```

   শেষ অংশে দুটি 1, মানে 128 + 64 = 192। তাই mask **255.255.255.192**।

   - ধাপ ২ (**ভাগের আকার**): 6 bit দিয়ে 2⁶ = 64টি ঠিকানা। অন্যভাবে 256 − 192 = 64, একই উত্তর।
   - ধাপ ৩ (**কোন ভাগ**): 0-63, **64-127**, 128-191, 192-255। 100 আছে দ্বিতীয়টিতে।

   ![100 আছে 64-127 block-এ; 64 subnet address, 65 থেকে 126 host, 127 broadcast](images/computer-networks-subnet-26-block-0116.svg)
   *নিচের সারিতে তিনটি রং মানে তিনটি উত্তর।*

   | প্রশ্ন | হিসাব | উত্তর |
   |---|---|---|
   | a) Subnet address | ভাগের প্রথম | `192.168.10.64` |
   | b) প্রথম host | 64 + 1 | `192.168.10.65` |
   | c) শেষ host | 127 − 1 | `192.168.10.126` |
   | d) Broadcast | ভাগের শেষ | `192.168.10.127` |
   | e) Mask | 26টি 1 | `255.255.255.192` |

   **বাকি অপশনগুলো কেন ভুল**

   a) থেকে e) এখানে অপশন নয়, পাঁচটি আলাদা প্রশ্ন। সাধারণ ভুলগুলো:

   - Subnet address-কে `192.168.10.0` ধরা। সেটি হতো /24 হলে।
   - প্রথম host হিসেবে 64 লেখা। 64 এলাকার নাম, বাড়ি নয়।
   - Broadcast হিসেবে 128 লেখা। 128 পরের ভাগের শুরু।

   **পরীক্ষার জন্য মনে রাখুন**

   - Block size: /25 = 128, /26 = 64, /27 = 32, /28 = 16, /29 = 8, /30 = 4।
   - ব্যবহারযোগ্য host = block size − 2। এখানে 64 − 2 = 62।
   - একটি /24-কে /26 করলে 2 bit ধার নেওয়া হয়, তাই 2² = 4টি subnet।
   - দুটি router-এর সরাসরি সংযোগে প্রায়ই /30 ব্যবহার হয়, তাতে host ঠিক 2টি।

   </blockquote>
   </details>

21. **Which protocol is used to send emails? [ ইমেইল পাঠানোর জন্য কোন প্রোটোকল ব্যবহৃত হয়? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 349 (ET: ANZA)]*  
   (a) FTP  
   (b) HTTP  
   (c) SMTP  
   (d) SNMP

   answer: c — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) SMTP।** ইমেইল পাঠানোর নিয়মটির নাম Simple Mail Transfer Protocol, সংক্ষেপে SMTP।

   **আগে বেসিকটা বুঝি**

   ডাকে চিঠি পাঠানোর কথা ভাবুন। আপনি চিঠি দেন কাছের ডাকঘরে, সেটি যায় প্রাপকের এলাকার ডাকঘরে, প্রাপক সেখান থেকে তুলে নেন। Email-ও এভাবেই চলে। ডাকঘরের জায়গায় থাকে **mail server**।

   | ধাপ | কোথা থেকে কোথায় | কোন protocol |
   |---|---|---|
   | ১ | আপনার mail program থেকে আপনার mail server | **SMTP** |
   | ২ | আপনার mail server থেকে প্রাপকের mail server | **SMTP** |
   | ৩ | প্রাপকের mail server থেকে প্রাপক | POP3 বা IMAP |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "send", মানে **পাঠানো**। টেবিলের প্রথম দুই ধাপ।
   - ধাপ ২: দুটিতেই SMTP। আর নামের মাঝেই আছে **Mail Transfer**।
   - ধাপ ৩: প্রশ্নে "receive" থাকলে উত্তর হতো POP3 বা IMAP।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FTP (File Transfer Protocol) file পাঠায় ও নামায়, চিঠি নয়।
   - (b) HTTP (HyperText Transfer Protocol) web page আনে।
   - (d) SNMP (Simple Network Management Protocol) network-এর device-গুলোর খোঁজখবর রাখে। SMTP আর SNMP-র বানান গুলিয়ে ফেলবেন না: **M**ail-এ **MT**, **N**etwork-এ **NM**।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | সাধারণ port | নিরাপদ port |
   |---|---|---|
   | SMTP | 25 (server থেকে server), 587 (নিজের program থেকে) | 465 |
   | POP3 | 110 | 995 |
   | IMAP | 143 | 993 |

   - SMTP চিঠি ঠেলে দেয় (**push**), POP3 ও IMAP টেনে আনে (**pull**)।
   - SMTP মূলত সাদামাটা লেখা পাঠানোর জন্য তৈরি। ছবি, file বা বাংলা লেখা জুড়তে সঙ্গে লাগে **MIME**।

   </blockquote>
   </details>

22. **When a host on network A sends a message to a host on network B, which address does the router look at?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   (a) Port  
   (b) IP  
   (c) Physical  
   (d) Subnet mask  
   Page fault occurs when *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) When a requested page is in memory  
   (b) When a requested page is not in memory  
   (c) When a page is corrupted  
   (d) When an exception is thrown

   answer: b — When a requested page is not in memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) When a requested page is not in memory।** Program যে page চাইল, সেটি RAM-এ না থাকলে page fault হয়। এখানে দুটি প্রশ্ন একসঙ্গে ছাপা হয়েছে; এই উত্তরটি দ্বিতীয়টির, মানে page fault-এর।

   **আগে বেসিকটা বুঝি**

   - **RAM** হলো computer-এর কাজের টেবিল: দ্রুত, কিন্তু জায়গা কম। **Disk** হলো আলমারি: বড়, কিন্তু ধীর।
   - একটি program-এর memory-কে সমান ছোট টুকরোয় ভাগ করা হয়। প্রতিটি টুকরো একটি **page**।
   - সব page একসঙ্গে RAM-এ রাখা হয় না। যেগুলো লাগছে সেগুলো RAM-এ, বাকিগুলো disk-এ।
   - **Page table** একটি তালিকা, যাতে লেখা থাকে কোন page RAM-এ আছে আর কোনটি নেই।

   বই খুলে পড়তে গিয়ে দেখলেন দরকারি বইটি টেবিলে নেই, আলমারিতে। উঠে গিয়ে আনতে হলো। এই "টেবিলে নেই" অবস্থাটিই **page fault**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Program একটি page চায়।
   - ধাপ ২: **MMU** (ঠিকানা বদলে দেওয়ার hardware) page table দেখে। Page RAM-এ নেই, তাই সে operating system-কে খবর দেয়। এটিই page fault।
   - ধাপ ৩: Operating system disk থেকে page-টি RAM-এ আনে। জায়গা না থাকলে পুরোনো একটি page সরায়।
   - ধাপ ৪: Page table ঠিক করে আটকে যাওয়া নির্দেশটি আবার চালায়।

   তাই page fault মানে program নষ্ট হওয়া নয়। এটি স্বাভাবিক ঘটনা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Page RAM-এ থাকলে কোনো সমস্যাই নেই, সরাসরি কাজ চলে। এটি ঠিক উল্টো অবস্থা।
   - (c) Page নষ্ট হওয়া আলাদা সমস্যা (memory বা disk-এর ত্রুটি)।
   - (d) Page fault নিজে এক ধরনের exception। কিন্তু সব exception page fault নয়, যেমন শূন্য দিয়ে ভাগ।

   প্রথম প্রশ্নটি ছিল router কোন address দেখে। তার উত্তর **(b) IP**, কারণ router destination IP address দেখে পথ বাছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Page fault **ধরে** hardware (MMU), **সামলায়** operating system।
   - দরকার হলে তবেই page আনা = **demand paging**।
   - কোন page সরবে, তা ঠিক করে FIFO, LRU, Optimal-এর মতো algorithm।
   - এত বেশি page fault যে আসল কাজ এগোয় না = **thrashing**।
   - গড় সময় = (1 − p) × memory-র সময় + p × page fault-এর সময়, p হলো page fault-এর হার।

   </blockquote>
   </details>

   answer: b — IP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) IP।** Network A থেকে network B-তে পাঠানোর সময় router packet-এর destination IP address দেখে ঠিক করে কোন দিকে পাঠাবে।

   **আগে বেসিকটা বুঝি**

   - **Host** = network-এর যেকোনো device, যেমন আপনার PC।
   - **Router** = যে যন্ত্র আলাদা আলাদা network জোড়া লাগায়, অনেকটা মোড়ের ট্রাফিক পুলিশের মতো।
   - **Packet** = data-র একটি টুকরো, যার গায়ে প্রেরক ও প্রাপকের IP address লেখা থাকে।

   ![দুটি LAN-এর মাঝে router; destination IP দেখে পথ ঠিক করে](images/computer-networks-router-two-lans-0179.svg)
   *দুই network-এর মাঝখানে router-ই একমাত্র পথ।*

   একটি packet-এ আসলে দুই রকম ঠিকানা থাকে। কুরিয়ারের প্যাকেটের সঙ্গে মেলান:

   | ঠিকানা | কুরিয়ারে যেমন | পথে বদলায়? |
   |---|---|---|
   | IP address | প্রাপকের শেষ ঠিকানা | না, শেষ পর্যন্ত একই |
   | MAC (physical) address | এখন যে শাখায় যাচ্ছে | হ্যাঁ, প্রতি router-এ |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Packet router-এ এল। Router দেখে শেষ গন্তব্যের **IP address** কী।
   - ধাপ ২: নিজের **routing table** মেলায়। এটি একটি তালিকা: কোন network কোন দিকে।
   - ধাপ ৩: মিল পেলে packet সেই দিকে পাঠায়। পরের ধাপের জন্য নতুন MAC address বসায়, কিন্তু IP address একই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Port বলে কোন program-এর কাছে যাবে। সেটি লাগে গন্তব্যে পৌঁছানোর পর।
   - (c) Physical address মানে MAC address। এটি শুধু একই network-এর ভেতরে কাজ করে। Switch এটি দেখে।
   - (d) Subnet mask packet-এ লেখা থাকে না। Router নিজের table-এ mask রাখে, মেলানোর কাজে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Switch দেখে **MAC** (Layer 2), router দেখে **IP** (Layer 3), hub কিছুই দেখে না (Layer 1)।
   - পথে NAT (IP বদলে দেওয়ার ব্যবস্থা) না থাকলে IP address শুরু থেকে শেষ একই থাকে।
   - **Default gateway** = নিজের network-এর বাইরে যেতে host যে router ব্যবহার করে।
   - একাধিক মিল পেলে router সবচেয়ে নির্দিষ্টটি নেয়: **longest prefix match**।

   </blockquote>
   </details>

23. **Mapping of a known IP address to a MAC layer address is done by which of the following protocols?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
   a) Dynamic Host Control Protocol (DHCP)  
   b) Open Shortest Path First (OSPF) Protocol  
   c) Address Resolution Protocol (ARP)  
   d) Network Address Translation (NAT)

   answer: c — Address Resolution Protocol (ARP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Address Resolution Protocol (ARP)।** জানা IP address-এর সঙ্গে MAC address মিলিয়ে দেওয়াই ARP-এর কাজ।

   **আগে বেসিকটা বুঝি**

   **Mapping** মানে একটির সঙ্গে আরেকটির জোড়া মেলানো। এখানে জোড়াটি দুটি ঠিকানার:

   | | IP address | MAC address |
   |---|---|---|
   | উদাহরণ | `192.168.1.20` | `00:1A:2B:3C:4D:5E` |
   | কোথায় থাকে | setting-এ, বদলানো যায় | network card-এ |
   | আকার | 32 bit (IPv4) | 48 bit |
   | কাজে লাগে | দূরের network-এ পৌঁছাতে | একই network-এর ভেতরে হাতে হাতে দিতে |

   পড়ানোর সময় শিক্ষক জানেন রোল 20, কিন্তু চেহারা চেনেন না। তিনি ডাকেন, "রোল 20 কে?" একজন হাত তোলে। রোল হলো IP address, মানুষটি MAC address, আর এই ডাকাডাকিই ARP।

   **এবার প্রশ্নটা সমাধান করি**

   ![PC-A সবাইকে জিজ্ঞেস করে 192.168.1.20 কার; শুধু PC-C নিজের MAC address জানিয়ে উত্তর দেয়](images/computer-networks-arp-ask-reply-0100.svg)
   *প্রশ্ন সবাইকে (broadcast), উত্তর একজনের (unicast)।*

   - ধাপ ১: প্রশ্নে **জানা** জিনিস: IP address।
   - ধাপ ২: **চাওয়া** জিনিস: MAC address।
   - ধাপ ৩: IP থেকে MAC, এই দিকে কাজ করে **ARP**। নামের "Address Resolution" মানেই ঠিকানা খুঁজে বের করা।

   **বাকি অপশনগুলো কেন ভুল**

   - a) DHCP device-কে IP address দেয়, MAC খোঁজে না। ছাপায় "Control" আছে, আসল নাম Dynamic Host **Configuration** Protocol।
   - b) OSPF router-দের সবচেয়ে ভালো পথ খুঁজতে সাহায্য করে। এটি routing protocol।
   - d) NAT private IP-কে public IP-তে বদলায়। IP থেকে IP, MAC নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কী থেকে কী |
   |---|---|
   | ARP | IP থেকে MAC |
   | RARP | MAC থেকে IP (অচল) |
   | Inverse ARP | DLCI থেকে IP (Frame Relay-তে) |
   | DNS | নাম থেকে IP |

   - **Gratuitous ARP**: host নিজে থেকেই নিজের জোড়া জানিয়ে দেয়। একই IP দুজনের আছে কি না, তাও এতে ধরা পড়ে।
   - **Proxy ARP**: অন্য network-এর host-এর হয়ে router উত্তর দেয়।

   </blockquote>
   </details>

24. **A workstation has just been installed on an Ethernet LAN, but cannot communicate with the network. What should you check first?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*  
   a) Reinstall the network protocols  
   b) Reinstall the network interface card driver  
   c) Verify the IP configuration on the workstation  
   d) Verify the link status on the computer's network card

   answer: d — Verify the link status on the computer's network card  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Verify the link status on the computer's network card।** আগে দেখুন তারের সংযোগটাই আছে কি না। সেটি না থাকলে software ঠিক করে লাভ নেই।

   **আগে বেসিকটা বুঝি**

   - **Workstation** = কাজের PC। **Ethernet LAN** = cable দিয়ে জোড়া অফিসের network।
   - **Network card (NIC)** = PC-র যে অংশে network cable লাগে।
   - **Link status** = card আর switch-এর মধ্যে signal আসছে কি না। Port-এর পাশের ছোট বাতিটি (link light) জ্বললে সংযোগ আছে।

   ঘরের fan ঘুরছে না। আপনি কি আগেই motor খুলবেন? না, আগে দেখবেন plug লাগানো আছে কি না। Network-এর বেলাতেও একই বুদ্ধি: **নিচ থেকে উপরে** যান।

   **এবার প্রশ্নটা সমাধান করি**

   | ক্রম | কী দেখব | Layer |
   |---|---|---|
   | **১** | **cable ও link light** | Physical |
   | ২ | card-এর driver | Data Link |
   | ৩ | IP configuration (`ipconfig`) | Network |
   | ৪ | `ping` দিয়ে gateway, তারপর দূরের host | Network |

   - ধাপ ১: নিচের স্তর কাজ না করলে উপরের কিছুই কাজ করে না।
   - ধাপ ২: সদ্য বসানো PC, তাই cable ঠিকমতো না লাগার সম্ভাবনা বেশি।
   - ধাপ ৩: বাতি দেখতে কয়েক second লাগে, কিছু বদলাতেও হয় না। তাই এটিই প্রথম।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Protocol আবার install করা লম্বা কাজ, আর সমস্যা সাধারণত সেখানে থাকে না।
   - b) Driver দেখার দরকার হতে পারে, কিন্তু সংযোগ আছে কি না জানার পরে।
   - c) IP configuration দেখা ভালো, তবে সেটি পরের ধাপ। তারই না লাগলে IP ঠিক থেকেও লাভ নেই। সবচেয়ে বেশি ভুল হয় এই অপশনে।

   **পরীক্ষার জন্য মনে রাখুন**

   - "**First**" শব্দ থাকলে সবচেয়ে সহজ ও সবচেয়ে নিচের স্তরের কাজটি বাছুন।
   - Link light **নেভা** = cable, connector, switch port বা card-এর সমস্যা।
   - Link light **জ্বলছে**, তবু চলছে না = driver, IP, DHCP বা VLAN দেখুন।
   - IP `169.254.x.x` হলে DHCP server পাওয়া যায়নি।
   - নিজের TCP/IP ঠিক আছে কি না: `ping 127.0.0.1`।

   </blockquote>
   </details>

25. **The combination of an IP address and a port number is known as ____.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 943]*  
    a. network number  
    b. socket address  
    c. subnet mask number  
    d. MAC address  

   answer: b — socket address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) socket address।** IP address আর port number পাশাপাশি লিখলে যা হয়, তার নাম socket address, যেমন `192.168.1.5:80`।

   **আগে বেসিকটা বুঝি**

   - **IP address** খুঁজে দেয় কোন computer।
   - **Port number** খুঁজে দেয় সেই computer-এর কোন program।

   একজনকে চিঠি দিতে শুধু দালানের ঠিকানা দিলে হয় না, ফ্ল্যাট নম্বরও লাগে। দালান হলো IP address, ফ্ল্যাট হলো port। পুরো ঠিকানাটি **socket address**।

   **এবার প্রশ্নটা সমাধান করি**

   `192.168.1.5:80` ভেঙে দেখি:

   | অংশ | কী | মানে |
   |---|---|---|
   | `192.168.1.5` | IP address | এই computer |
   | `:` | আলাদা করার চিহ্ন | |
   | `80` | port number | এর web server |

   - ধাপ ১: দুটি মিলে একটি program-এর পুরো ঠিকানা পাওয়া গেল।
   - ধাপ ২: এই জোড়ার নামই **socket address**।

   একটি TCP connection-এ দুই পাশে দুটি socket address থাকে: একটি client-এর, একটি server-এর। তাই একই server-এ হাজার জন যুক্ত হলেও কার data কোনটি, গুলিয়ে যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Network number হলো IP address-এর সেই অংশ, যা শুধু network চেনায়। Port নেই।
   - c) Subnet mask বলে IP address-এর কতটুকু network আর কতটুকু host।
   - d) MAC address হলো network card-এর hardware ঠিকানা, 48 bit। এতে IP বা port কিছুই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | ঠিকানা | Layer | আকার | কাকে চেনায় |
   |---|---|---|---|
   | MAC address | Data Link | 48 bit | network card |
   | IP address | Network | IPv4 32 bit, IPv6 128 bit | host |
   | Port number | Transport | 16 bit | program (process) |

   - 16 bit, তাই port 0 থেকে 65535।
   - ভাগ: 0-1023 well-known, 1024-49151 registered, 49152-65535 dynamic।
   - একটি TCP connection চেনা যায় চারটি মান দিয়ে: দুই পাশের IP আর দুই পাশের port।

   </blockquote>
   </details>

8.1. **An n x n array v is- defined as follows; v[i, j]=i-j for all i, j, 1<=i <=n, 1<=j <=n. The sum of the elements of the array v is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 86 (ET: N/A)]*  
    a. 0  
    b. n-1  
    c. n^2-3n+2  
    d. n^2(n+1)/2

    answer: a — 0  
    explanation: The sum of v[i,j] = i-j is 0, because every (i-j) cancels with (j-i).

26. **The combination of an IP address and a port number is known as ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Network number  
   b. Socket address  
   c. Subnet mask number  
   d. MAC address

   answer: b — Socket address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Socket address।** Computer-এর ঠিকানা (IP address) আর program-এর নম্বর (port) একসঙ্গে হলে তাকে socket address বলে। এর ঠিক উপরে ছাপা array-র প্রশ্নটি আলাদা, তার উত্তর (a) 0।

   **আগে বেসিকটা বুঝি**

   আপনার computer-এ একসঙ্গে browser, email আর game চলছে। Network থেকে একটি packet এল। কোন program সেটি পাবে?

   - **IP address** শুধু বলে packet এই computer-এর।
   - **Port number** বলে এটি browser-এর, নাকি email-এর।

   ফোনে অফিসে call করলে যেমন মূল নম্বরের পর extension চাপতে হয়। মূল নম্বর = IP address, extension = port।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: IP address ধরি `192.168.1.5`, port `80`।
   - ধাপ ২: দুটি জুড়ে লিখি `192.168.1.5:80`।
   - ধাপ ৩: এতে একটি computer-এর একটি নির্দিষ্ট program চেনা গেল। এই জোড়াটিই **socket address**।

   **উপরের array প্রশ্নটি কেন 0?** সেখানে `v[i, j] = i - j`। `n = 3` নিয়ে লিখে দেখি:

   | | j=1 | j=2 | j=3 |
   |---|---|---|---|
   | i=1 | 0 | -1 | -2 |
   | i=2 | 1 | 0 | -1 |
   | i=3 | 2 | 1 | 0 |

   কোনাকুনি ঘরগুলো 0। বাকি প্রতিটি সংখ্যার উল্টো চিহ্নের একটি জোড়া আছে: 1 ও -1, 2 ও -2। তাই সব কাটাকাটি হয়ে যোগফল **0**। `n` যা-ই হোক, ফল একই।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Network number শুধু কোন network, তা বোঝায়।
   - c. Subnet mask IP address-কে network ও host অংশে ভাগ করে।
   - d. MAC address হলো network card-এর hardware ঠিকানা। এটি IP ও port থেকে তৈরি হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Socket address = IP address + port number।**
   - Port 16 bit, তাই মান 0 থেকে 65535। 0-1023 হলো well-known port।
   - পরিচিত port: HTTP 80, HTTPS 443, SSH 22, DNS 53, SMTP 25।
   - একটি TCP connection = দুই প্রান্তের দুটি socket address।

   </blockquote>
   </details>

27. **The address resolution protocol (ARP) is used for-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Finding the IP address from the DNS  
   b. Finding the IP address of the default gateway  
   c. Finding the IP address that corresponds to a MAC address  
   d. Finding the MAC address that corresponds to an IP address

   answer: d — Finding the MAC address that corresponds to an IP address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Finding the MAC address that corresponds to an IP address।** IP address হাতে আছে, MAC address চাই। ARP সেটি খুঁজে দেয়।

   **আগে বেসিকটা বুঝি**

   একই network-এর ভেতরে data যায় **frame** নামের মোড়কে। Frame-এর গায়ে লিখতে হয় প্রাপকের **MAC address**, মানে network card-এর hardware ঠিকানা। কিন্তু আমরা সাধারণত জানি শুধু **IP address**।

   তাই frame পাঠানোর আগে একটি প্রশ্ন করতেই হয়: "এই IP-র MAC কত?" প্রশ্নটি করে ARP (Address Resolution Protocol)।

   ![PC-A সবাইকে জিজ্ঞেস করে 192.168.1.20 কার; শুধু PC-C নিজের MAC address জানিয়ে উত্তর দেয়](images/computer-networks-arp-ask-reply-0100.svg)
   *প্রশ্নে আছে IP address, উত্তরে আসছে MAC address।*

   **এবার প্রশ্নটা সমাধান করি**

   এই প্রশ্নের আসল পরীক্ষা **দিক** নিয়ে। (c) আর (d)-তে একই দুটি শব্দ, শুধু দিক উল্টো:

   - ধাপ ১: কী **জানা** আছে? IP address।
   - ধাপ ২: কী **খুঁজছি**? MAC address।
   - ধাপ ৩: "Finding the MAC address that corresponds to an IP address" ঠিক এটাই বলে। তাই (d)।

   **বাকি অপশনগুলো কেন ভুল**

   - a. নাম থেকে IP address বের করা DNS-এর কাজ।
   - b. Default gateway (বাইরে যাওয়ার router)-এর IP address হাতে বসানো হয়, অথবা DHCP দেয়।
   - c. এটি উল্টো দিক: MAC থেকে IP। এই কাজ করত **RARP**। তাড়াহুড়ায় এটি বেছে নেওয়াই সবচেয়ে সাধারণ ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - **A**RP: IP দিয়ে শুরু, MAC-এ শেষ। **R**ARP: R মানে Reverse, দিক উল্টো।
   - ARP Request যায় **broadcast**, ARP Reply আসে **unicast**।
   - অন্য network-এর কাউকে পাঠাতে ARP দিয়ে বের করা হয় **default gateway**-র MAC, শেষ প্রাপকের নয়।
   - উত্তর কিছু সময় **ARP cache**-এ জমা থাকে, বারবার জিজ্ঞেস করতে হয় না।
   - ARP কাজ করে Network Layer আর Data Link Layer-এর মাঝখানে। অনেকে একে মজা করে Layer 2.5 বলেন।

   </blockquote>
   </details>

28. **ARPANET stands for-** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. Advanced Research Project Automatic Network  
   b. Advanced Research Programmed Auto Network  
   c. Advanced Research Project Agency Network  
   d. Advanced Research Project Authorized Network

   answer: c — Advanced Research Project Agency Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Advanced Research Project Agency Network।** নামটি এসেছে যে সংস্থা এটি বানিয়েছিল তার নাম থেকে, আর সংস্থা মানে Agency।

   **আগে বেসিকটা বুঝি**

   **ARPA** (Advanced Research Projects Agency) ছিল আমেরিকার প্রতিরক্ষা বিভাগের একটি গবেষণা সংস্থা। এখন তার নাম DARPA। এই সংস্থার টাকায় বিশ্ববিদ্যালয়ের computer-গুলো জোড়া লাগানোর জন্য যে network তৈরি হয়, সেটিই **ARPANET**। আজকের internet-এর শুরু এখান থেকেই।

   **মনে রাখার সহজ উপায়**

   ARPANET = **ARPA** + **NET**। তাই শুধু ARPA মনে রাখলেই চলে:

   | অক্ষর | শব্দ |
   |---|---|
   | A | Advanced |
   | R | Research |
   | P | Projects |
   | A | **Agency** |
   | NET | Network |

   চারটি অপশনের তফাত শুধু শেষের A-তে। গবেষণা চালায় একটি **Agency**, এটুকু মনে থাকলেই উত্তর পাওয়া যায়। আসল নামে "Projects" (s সহ), অপশনে ছাপা "Project"।

   ছোট্ট গল্প: ২৯ অক্টোবর ১৯৬৯, UCLA থেকে SRI-তে প্রথম বার্তা যাচ্ছিল "LOGIN"। "LO" যেতেই system বন্ধ হয়ে যায়। তাই network-এর প্রথম বার্তা হলো "LO"।

   **বাকি অপশনগুলো কেন ভুল**

   - a. "Automatic" বানানো। A মানে Agency।
   - b. "Programmed Auto" দুটিই ভুল শব্দ। P মানে Projects।
   - d. "Authorized" শুনতে সরকারি লাগে, কিন্তু নামে নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুরু: **1969**, চারটি জায়গা নিয়ে: UCLA, SRI, UC Santa Barbara, University of Utah।
   - ARPANET **packet switching** ব্যবহার করত, মানে data ছোট ছোট packet-এ ভাগ করে পাঠানো।
   - ১ জানুয়ারি **1983**: পুরোনো NCP ছেড়ে **TCP/IP** চালু।
   - **1990**: ARPANET বন্ধ হয়।
   - TCP/IP-র দুই নকশাকার: Vint Cerf ও Bob Kahn।

   </blockquote>
   </details>

29. **কম্পিউটারকে নিম্নলিখিতভাবে Internet এর সাথে সংযুক্ত করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Phase-line modem  
   B) DSL  
   C) Cable modem  
   D) All of these

   answer: D — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) All of these।** Telephone line-এর modem, DSL আর cable modem, তিনটি দিয়েই computer-কে Internet-এ যুক্ত করা যায়।

   **আগে বেসিকটা বুঝি**

   বাসা পর্যন্ত Internet আনতে একটি তার বা বেতার পথ লাগে। নতুন তার টানার বদলে শুরুতে বাসায় আগে থেকে থাকা তারই কাজে লাগানো হয়েছিল: টেলিফোনের তার আর cable TV-র তার।

   এই তারে computer-এর data পাঠাতে লাগে **modem**। এটি computer-এর 0 ও 1-কে তারে চলার মতো signal বানায়, আর ওপাশ থেকে আসা signal-কে আবার 0 ও 1 বানায়।

   **এবার প্রশ্নটা সমাধান করি**

   | উপায় | কোন তার | কেমন |
   |---|---|---|
   | Phone-line (dial-up) modem | টেলিফোনের তার | খুব ধীর, সর্বোচ্চ 56 kbps; Internet চালালে ফোন ব্যস্ত |
   | DSL | একই টেলিফোনের তার | অনেক দ্রুত; ফোন আর Internet একসঙ্গে চলে |
   | Cable modem | cable TV-র coaxial তার | দ্রুত; এলাকার অনেকে মিলে bandwidth ভাগ করে |

   - ধাপ ১: তিনটিই Internet-এ যুক্ত হওয়ার আসল উপায়।
   - ধাপ ২: তাই একটি নয়, উত্তর **All of these**।

   অপশন A-তে ছাপা "Phase-line"। এটি ছাপার ভুল, হবে **Phone-line**।

   **বাকি অপশনগুলো কেন ভুল**

   - A), B), C) প্রতিটি সত্যি, কিন্তু একা কোনোটিই পুরো উত্তর নয়। যেকোনো দুটি ঠিক বলে চিনতে পারলেই বুঝবেন উত্তর "All of these"।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Modem** = **mo**dulator + **dem**odulator।
   - **DSL** = Digital Subscriber Line। কথা আর data আলাদা frequency-তে যায়, তাই ফোন ব্যস্ত হয় না।
   - **ADSL**-এ A মানে Asymmetric: download-এর গতি upload-এর চেয়ে বেশি।
   - **ISDN**-এও টেলিফোনের তার লাগে, গতি 128 kbps পর্যন্ত।
   - এখন সবচেয়ে দ্রুত সংযোগ optical fiber দিয়ে; বাসা পর্যন্ত fiber এলে বলে **FTTH**।

   </blockquote>
   </details>

30. **কোনটি প্রথম Network?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)]*  
   A) CNNET  
   B) NSFNET  
   C) ASPANET  
   D) ARPANET

   answer: D — ARPANET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) ARPANET।** 1969 সালে চালু হওয়া ARPANET-কেই প্রথম computer network ও Internet-এর পূর্বপুরুষ ধরা হয়।

   **আগে বেসিকটা বুঝি**

   **Network** মানে কয়েকটি computer এমনভাবে জোড়া, যাতে তারা data আদান-প্রদান করতে পারে। ষাটের দশকে computer ছিল ঘরের সমান বড় আর খুব দামি। এক বিশ্ববিদ্যালয়ের গবেষক যেন অন্যটির computer ব্যবহার করতে পারেন, সেই চিন্তা থেকে আমেরিকার প্রতিরক্ষা বিভাগের সংস্থা **ARPA** এই network-এর খরচ দেয়।

   এর নতুনত্ব ছিল **packet switching**: বড় data-কে ছোট টুকরো করে আলাদা আলাদা পাঠানো, ওপাশে আবার জোড়া লাগানো। আজকের Internet-ও এভাবেই চলে।

   **মনে রাখার সহজ উপায়**

   সময়ের ক্রমটি মনে রাখুন:

   | সাল | কী হলো |
   |---|---|
   | **1969** | ARPANET চালু, চারটি জায়গা নিয়ে |
   | 1983 | ARPANET-এ TCP/IP চালু |
   | 1980-র দশকের মাঝামাঝি | NSFNET আসে, পরে ARPANET-এর জায়গা নেয় |
   | 1989 | Tim Berners-Lee-র World Wide Web-এর প্রস্তাব |
   | 1990 | ARPANET বন্ধ |

   তালিকার সবার উপরে **ARPANET**, তাই সেটিই প্রথম।

   **বাকি অপশনগুলো কেন ভুল**

   - A) CNNET নামে পরিচিত কোনো ঐতিহাসিক network নেই।
   - B) NSFNET সত্যিকারের network (National Science Foundation-এর), কিন্তু এসেছে ARPANET-এর অনেক পরে।
   - C) ASPANET শুধু বানানের ফাঁদ: R-এর জায়গায় S। তাড়াহুড়ায় পড়লে D-এর মতোই লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ARPANET = Advanced Research Projects Agency Network।
   - প্রথম চার জায়গা: UCLA, SRI, UC Santa Barbara, University of Utah।
   - প্রথম বার্তা "LO", ২৯ অক্টোবর 1969।
   - **Internet** আর **World Wide Web** এক নয়। Internet হলো network; web হলো তার উপর চলা page ও link-এর ব্যবস্থা।

   </blockquote>
   </details>

31. **ইন্টারনেট নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   (a) CSMA/CD  
   (b) CSMA/CA  
   (c) Polling  
   (d) None

   answer: a — CSMA/CD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) CSMA/CD।** তার দিয়ে জোড়া প্রচলিত network, মানে Ethernet, এই নিয়মেই ঠিক করে কে কখন data পাঠাবে।

   **আগে বেসিকটা বুঝি**

   **Media access** মানে তার বা বাতাসের মতো একটি পথ সবাই মিলে ব্যবহার করলে কে কখন পাঠাবে, তার নিয়ম। পুরোনো Ethernet-এ সব computer একই cable-এ যুক্ত থাকত। দুজন একসঙ্গে পাঠালে signal মিশে নষ্ট হতো। এর নাম **collision**।

   একটি ঘরে সবাই গল্প করছে, ভাবুন। ভদ্র মানুষ কী করে? আগে শোনে কেউ কথা বলছে কি না। দুজন একসঙ্গে শুরু করলে দুজনেই থামে, একটু পরে আবার বলে। **CSMA/CD** ঠিক এটাই:

   | অংশ | মানে |
   |---|---|
   | Carrier Sense | পাঠানোর আগে শোনা, cable ফাঁকা কি না |
   | Multiple Access | অনেকে একই cable ব্যবহার করে |
   | Collision Detection | পাঠানোর সময়ও শুনে সংঘর্ষ ধরা |

   ![CSMA/CD-র ধাপ: শোনা, পাঠানো, collision হলে থেমে jam signal, এলোমেলো সময় অপেক্ষা, আবার চেষ্টা](images/computer-networks-csma-cd-steps-0128.svg)
   *লাল তীরটি দেখুন: collision হলে তবেই থামা ও আবার চেষ্টা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "ইন্টারনেট" শব্দটি আছে। CSMA/CD আসলে **Ethernet**-এর পদ্ধতি, তাই এখানে Ethernet বোঝানো হয়েছে বলেই ধরতে হয়।
   - ধাপ ২: Ethernet-এর (IEEE 802.3) পদ্ধতি **CSMA/CD**। উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) CSMA/CA-তে CA মানে Collision **Avoidance**, সংঘর্ষ এড়ানো। এটি **Wi-Fi**-তে লাগে, কারণ বেতারে পাঠাতে পাঠাতে সংঘর্ষ ধরা কঠিন।
   - (c) Polling-এ একটি প্রধান device সবাইকে পালা করে জিজ্ঞেস করে, "কিছু পাঠাবে?" Ethernet-এ এমন কেউ নেই।
   - (d) সঠিক উত্তর (a)-তে আছে, তাই None নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **CD = তার (Ethernet, 802.3)**, **CA = বেতার (Wi-Fi, 802.11)**।
   - Collision-এর পর অপেক্ষার নিয়ম: **binary exponential backoff**। বারবার collision হলে অপেক্ষার সীমা বাড়ে।
   - আজকের switch দেওয়া full-duplex Ethernet-এ collision হয় না, তাই CSMA/CD কাজে লাগে না।
   - Token Ring (802.5)-এ যার হাতে token, শুধু সে পাঠায়।
   - ALOHA-র সর্বোচ্চ দক্ষতা: pure 18.4%, slotted 36.8%।

   </blockquote>
   </details>

32. **IP address থেকে MAC address আনার protocol কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 466], [BPSC Assistant Programmer 2020 NPU PreliAna 484]*  
   A) RIP  
   B) BGP  
   C) ARP  
   D) TCP

   answer: C — ARP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) ARP।** IP address দিলে তার MAC address এনে দেয় ARP (Address Resolution Protocol)।

   **আগে বেসিকটা বুঝি**

   - **IP address** = network-এ device-এর ঠিকানা, যেমন `192.168.1.20`। নতুন network-এ গেলে বদলায়।
   - **MAC address** = network card-এর নিজস্ব 48 bit-এর ঠিকানা, যেমন `00:1A:2B:3C:4D:5E`।

   দূরের পথ পাড়ি দিতে লাগে IP address। কিন্তু একই LAN-এর ভেতরে শেষ হাতবদল হয় MAC address দেখে। তাই IP জেনে MAC বের করার একটি উপায় লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   ARP-এর কথোপকথনটি এমন:

   | কে | কী বলে | কাকে |
   |---|---|---|
   | PC-A | "192.168.1.20 কার? MAC জানান।" | সবাইকে (broadcast) |
   | PC-C | "আমার। MAC হলো 00:1A:2B:3C:4D:5E।" | শুধু PC-A-কে (unicast) |

   - ধাপ ১: হাতে ছিল IP address, পাওয়া গেল MAC address। প্রশ্নে ঠিক এটাই চাওয়া।
   - ধাপ ২: PC-A জোড়াটি **ARP cache**-এ রেখে দেয়, যাতে একটু পরে আবার জিজ্ঞেস করতে না হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - A) RIP (Routing Information Protocol) router-কে পথ বাছতে সাহায্য করে। এটি দেখে পথে কয়টি router পড়ে; সর্বোচ্চ 15।
   - B) BGP (Border Gateway Protocol)-ও পথ বাছার protocol, তবে বড় বড় প্রতিষ্ঠানের network-এর মধ্যে।
   - D) TCP data নির্ভুলভাবে পৌঁছানো নিশ্চিত করে। ঠিকানা খোঁজা এর কাজ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | কী করে |
   |---|---|
   | ARP | IP থেকে MAC |
   | RARP | MAC থেকে IP (এখন অচল) |
   | DNS | নাম থেকে IP |
   | DHCP | device-কে IP দেয় |
   | NAT | private IP আর public IP বদলাবদলি করে |

   - প্রশ্নটি বাংলায় বা ইংরেজিতে বারবার আসে। শুধু দেখুন কোনটি **জানা** আর কোনটি **চাওয়া**।
   - Windows-এ `arp -a` লিখলে জমা থাকা জোড়াগুলো দেখা যায়।
   - IPv6-এ ARP-এর জায়গায় **NDP**।

   </blockquote>
   </details>

33. **Handshaking procedure takes place in ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) TCP  
   b) UDP  
   c) ARP  
   d) Both A and B

   answer: a — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) TCP।** Data পাঠানোর আগে TCP দুই পক্ষের মধ্যে তিন ধাপের একটি পরিচয়পর্ব সেরে নেয়। একেই handshake বলে।

   **আগে বেসিকটা বুঝি**

   **Handshake** মানে হাত মেলানো। আসল কথা শুরুর আগে দুজন নিশ্চিত হয়, দুজনেই প্রস্তুত।

   ফোন করলে যেমন হয়: "শুনতে পাচ্ছেন?", "পাচ্ছি, আপনি আমাকে পাচ্ছেন?", "হ্যাঁ, পাচ্ছি।" তারপর আসল কথা।

   যে protocol আগে এভাবে সংযোগ তৈরি করে, তাকে বলে **connection-oriented**। যে সরাসরি পাঠিয়ে দেয়, সে **connectionless**।

   **এবার প্রশ্নটা সমাধান করি**

   ![TCP three-way handshake: client SYN পাঠায়, server SYN-ACK দেয়, client ACK দেয়, তারপর data](images/computer-networks-tcp-handshake-0309.svg)
   *উপর থেকে নিচে তিনটি তীর, তারপর data।*

   দুই পক্ষ নিজের data-র গোনা শুরু করার একটি সংখ্যা (**sequence number**) জানায়। ধরি client-এরটি 100, server-এরটি 500:

   | ধাপ | কে পাঠায় | কী পাঠায় |
   |---|---|---|
   | ১. SYN | client | seq = 100 |
   | ২. SYN-ACK | server | seq = 500, ack = 101 |
   | ৩. ACK | client | ack = 501 |

   `ack = 101` মানে "100 পেয়েছি, এবার 101 চাই"। তাই প্রতিবার 1 বেশি।

   এই পর্ব আছে শুধু **TCP**-তে, তাই উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - b) UDP connectionless। জিজ্ঞেস না করেই packet পাঠিয়ে দেয়, তাই দ্রুত।
   - c) ARP-এ একটি প্রশ্ন আর একটি উত্তর আছে বটে, কিন্তু তা দিয়ে connection তৈরি হয় না। এটি শুধু MAC address খোঁজে।
   - d) এখানে A হলো TCP আর B হলো UDP। UDP-তে handshake নেই, তাই দুটি একসঙ্গে ঠিক হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | TCP | UDP |
   |---|---|---|
   | Connection | আগে তৈরি করে | করে না |
   | হারালে | আবার পাঠায় | পাঠায় না |
   | Header | 20 থেকে 60 byte | 8 byte |
   | ব্যবহার | HTTP, FTP, SMTP, SSH | DNS, DHCP, VoIP |

   - ক্রম: **SYN, SYN-ACK, ACK**। এর নাম **three-way handshake**।
   - Connection বন্ধ করতে লাগে **FIN** ও ACK, সাধারণত চার ধাপে।
   - অনেক SYN পাঠিয়ে শেষ ACK না দেওয়ার আক্রমণ: **SYN flood**।

   </blockquote>
   </details>

34. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses is Bangladesh”- In which case is the above true?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)]*  
   A) Satellite  
   B) Fiber Optic  
   C) Twisted Pair  
   D) Radio Link

   answer: A — Satellite  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Satellite।** Satellite দিয়ে পাঠালে signal-কে আগে আকাশে উঠে আবার নামতে হয়, তাই পাশের বাসা হোক বা USA, সময় প্রায় একই লাগে।

   **আগে বেসিকটা বুঝি**

   - **Communication satellite:** আকাশে থাকা একটি relay যন্ত্র। মাটি থেকে signal নিয়ে আবার মাটিতে ফেরত পাঠায়।
   - **Geostationary (GEO) satellite:** পৃথিবীর সঙ্গে একই গতিতে ঘোরে, তাই মাটি থেকে দেখলে এক জায়গায় স্থির মনে হয়। থাকে বিষুবরেখার প্রায় 35,786 km উপরে।
   - **Propagation delay:** signal-এর পথ পার হতে যে সময় লাগে। হিসাব: দূরত্ব ÷ signal-এর গতি।

   **এবার প্রশ্নটা সমাধান করি**

   ![একই satellite হয়ে Bangladesh-এর পাশাপাশি দুই বাসা এবং USA-র মধ্যে signal-এর পথ; দুই পথই প্রায় 72,000 km](images/computer-networks-geo-satellite-path-0131.svg)
   *সবুজ আর লাল পথ তুলনা করুন: দুটিতেই একবার উঠতে আর একবার নামতে হয়।*

   - ধাপ ১: পাশের বাসায় পাঠালেও signal ওঠে প্রায় 36,000 km, নামে প্রায় 36,000 km। মোট প্রায় 72,000 km।
   - ধাপ ২: Radio signal চলে আলোর গতিতে, সেকেন্ডে প্রায় 300,000 km। সময় = 72,000 ÷ 300,000 = 0.24 সেকেন্ড।
   - ধাপ ৩: USA-তে পাঠালেও সেই একই ওঠা-নামা। তির্যক পথের জন্য দূরত্ব একটু বাড়ে, সময় হয় বড়জোর 0.28 সেকেন্ডের মতো।
   - ধাপ ৪: অর্থাৎ মাটির উপর দুই জায়গার দূরত্ব এখানে প্রায় কোনো প্রভাব ফেলে না। প্রশ্নের কথাটি তাই **satellite**-এর বেলায় সত্য।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Fiber optic cable মাটি বা সাগরের নিচ দিয়ে যায়। USA পর্যন্ত cable হাজার হাজার km, পাশের বাসায় কয়েক মিটার; সময় তাই এক নয়।
   - (C) Twisted pair-ও মাটির তার। দূরত্ব বাড়লে সময় বাড়ে, আর signal দুর্বল হয়ে যায়।
   - (D) Radio link-এ signal এক tower থেকে আরেক tower-এ যায়। দূরত্ব বেশি হলে tower-ও বেশি, সময়ও বেশি।

   **পরীক্ষার জন্য মনে রাখুন**

   - GEO satellite-এর উচ্চতা প্রায় 35,786 km, একমুখী delay প্রায় 0.24 থেকে 0.28 সেকেন্ড।
   - LEO satellite (যেমন Starlink) অনেক নিচে থাকে, প্রায় 550 km; তাই delay অনেক কম।
   - Satellite-এর delay ও খরচ মাটির দূরত্বের উপর প্রায় নির্ভর করে না। একে distance-insensitive বলে।
   - মাত্র তিনটি GEO satellite দিয়ে প্রায় পুরো পৃথিবী ঢাকা যায় (মেরু অঞ্চল বাদে)।
   - মাটি থেকে satellite-এ যাওয়া = uplink, satellite থেকে মাটিতে আসা = downlink।

   </blockquote>
   </details>

35. **Which of the following is not a standard synchronous communication protocol?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 217 (ET: AUST)], [NPU PreliAna clouditorg exam]*  
   A) SDLC  
   B) SLIP  
   C) PAS  
   D) SMTP

   answer: C — PAS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) PAS।** SDLC, SLIP আর SMTP সত্যিকারের পরিচিত protocol, কিন্তু PAS নামে কোনো standard communication protocol নেই।

   **আগে বেসিকটা বুঝি**

   - **Protocol:** দুই computer কীভাবে কথা বলবে, তার ঠিক করা নিয়ম।
   - **Synchronous transmission:** sender আর receiver একই clock-এর তালে চলে, আর অনেকগুলো bit একসঙ্গে একটি frame (data-র প্যাকেট) হিসেবে যায়।
   - **Asynchronous transmission:** একটি একটি করে character যায়। প্রতিটির আগে-পরে start bit ও stop bit থাকে, যাতে receiver বোঝে কোথায় শুরু আর কোথায় শেষ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SDLC-র পুরো নাম Synchronous Data Link Control। নামেই synchronous, IBM-এর তৈরি। তাই এটি উত্তর হতে পারে না।
   - ধাপ ২: SLIP আর SMTP ঠিক synchronous ধরনের নয়, তবে দুটিই বাস্তবে ব্যবহৃত, নথিভুক্ত protocol।
   - ধাপ ৩: PAS এই তালিকায় একমাত্র নাম, যেটি কোনো protocol-ই নয়। তাই উত্তর **PAS**।

   প্রশ্নটির ভাষা একটু ঢিলেঢালা। কড়া অর্থে শুধু SDLC-ই synchronous protocol। প্রশ্নকর্তা আসলে "কোনটি protocol-ই না" সেটাই জানতে চেয়েছেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) SDLC হলো IBM-এর bit-oriented synchronous protocol। এটি থেকেই পরে HDLC তৈরি হয়।
   - (B) SLIP (Serial Line Internet Protocol) serial line দিয়ে IP packet পাঠানোর পুরোনো নিয়ম, RFC 1055-এ লেখা।
   - (D) SMTP (Simple Mail Transfer Protocol) email পাঠানোর protocol।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | ধরন | মনে রাখার কথা |
   |---|---|---|
   | BSC (Bisync) | synchronous, character-oriented | IBM, পুরোনো |
   | SDLC | synchronous, bit-oriented | IBM |
   | HDLC | synchronous, bit-oriented | SDLC থেকে ISO-র standard |
   | SLIP | serial line-এ IP | error check নেই |
   | PPP | SLIP-এর উন্নত বিকল্প | authentication আছে |

   - **PAS** আর **PAP** গুলিয়ে ফেলবেন না। PAP (Password Authentication Protocol) সত্যিকারের protocol, PPP-তে password যাচাই করে।

   </blockquote>
   </details>

36. **The abbreviation of bps stands for-** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. bytes per second  
   B. bit per second  
   C. bandwidth per second  
   D. baud rate per second.

   answer: B — bit per second  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) bit per second।** bps বলে দেয়, এক সেকেন্ডে কতগুলো bit পাঠানো হচ্ছে।

   **আগে বেসিকটা বুঝি**

   - **Bit:** computer-এর সবচেয়ে ছোট তথ্য, হয় 0 নয় 1। ছোট হাতের **b** দিয়ে লেখা হয়।
   - **Byte:** 8টি bit মিলে 1 byte। বড় হাতের **B** দিয়ে লেখা হয়।
   - **Data rate (bit rate):** প্রতি সেকেন্ডে যত bit যায়। এর একক bps।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: bps-এর অক্ষরগুলো আলাদা করি: b = bit, p = per, s = second।
   - ধাপ ২: b ছোট হাতের, তাই bit; byte হলে লেখা হতো Bps।
   - ধাপ ৩: একটি উদাহরণ দেখুন। Internet-এর গতি 8 Mbps মানে সেকেন্ডে 80 লাখ bit। 8 দিয়ে ভাগ করলে সেকেন্ডে 1 megabyte (1 MBps)। এজন্যই 8 Mbps line-এ download-এর গতি 1 MB/s-এর মতো দেখায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) bytes per second লেখা হয় **Bps**, বড় হাতের B দিয়ে।
   - (C) Bandwidth নিজেই একটি ধারণক্ষমতার মাপ (Hz বা bps-এ মাপা হয়), "প্রতি সেকেন্ডে bandwidth" কথাটির অর্থ হয় না।
   - (D) Baud rate মানেই প্রতি সেকেন্ডে signal কতবার বদলায়। তাই "baud rate per second" বললে per second দুবার হয়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1 kbps = 1,000 bps, 1 Mbps = 10⁶ bps, 1 Gbps = 10⁹ bps। Network-এ 1024 নয়, 1000 ধরা হয়।
   - Bit rate = baud rate × প্রতি signal-এ bit সংখ্যা। যেমন 1000 baud আর প্রতি signal-এ 4 bit হলে 4000 bps।
   - MBps-কে 8 দিয়ে গুণ করলে Mbps পাওয়া যায়।
   - Dial-up modem সর্বোচ্চ 56 kbps, Fast Ethernet 100 Mbps, Gigabit Ethernet 1 Gbps।

   </blockquote>
   </details>

37. **FTP site are often called ________** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. Server  
   B. host  
   C. groups  
   D. domain

   answer: A — Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Server।** FTP site হলো এমন একটি computer, যেটি file জমা রাখে আর অন্যরা চাইলে দেয়। এমন computer-কেই server বলে।

   **আগে বেসিকটা বুঝি**

   - **FTP (File Transfer Protocol):** network দিয়ে এক computer থেকে আরেক computer-এ file পাঠানো ও আনার নিয়ম।
   - **Client:** যে চায়। যেমন আপনার computer-এ চলা FileZilla program।
   - **Server:** যে সেবা দেয়। সে সবসময় চালু থেকে অনুরোধের অপেক্ষা করে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "FTP site"-এ মানুষ যায় file নামাতে বা রাখতে। তাহলে site-টি file-এর সেবা দিচ্ছে।
   - ধাপ ২: আপনার FTP client সেখানে connect করে, login করে, তারপর file-এর তালিকা দেখে download বা upload করে।
   - ধাপ ৩: সেবা দেয় যে, সে server। তাই FTP site-কে **FTP server**-ও বলা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Host মানে network-এ যুক্ত যেকোনো computer। আপনার laptop-ও host, কিন্তু সেটি FTP site নয়।
   - (C) Groups শব্দটি newsgroup বা user group-এর মতো জায়গায় চলে, FTP-তে নয়।
   - (D) Domain হলো example.com-এর মতো একটি নাম। নাম file রাখে না, file রাখে server।

   **পরীক্ষার জন্য মনে রাখুন**

   - FTP দুটি TCP connection ব্যবহার করে: port **21** control (command), port **20** data (active mode-এ)।
   - Passive mode-এ data connection-এর জন্য server একটি বড় নম্বরের random port দেয়, আর client-ই সেটি খোলে। Firewall-এর পেছনে এটি সুবিধাজনক।
   - Anonymous FTP: নিজের account ছাড়াই "anonymous" নামে ঢুকে public file নামানো।
   - SFTP চলে SSH-এর উপর (port 22), FTPS হলো TLS দিয়ে encrypt করা FTP।
   - TFTP চলে UDP port 69-এ, এতে login নেই।

   </blockquote>
   </details>

38. **An email address has a user name, the @ symbol and the ________ computer's Name** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. Provider  
   B. Host  
   C. Server  
   D. Client

   answer: B — Host  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Host।** Email address-এ @-এর পরের অংশটি বলে দেয়, ব্যবহারকারীর mailbox কোন host computer বা domain-এ আছে।

   **আগে বেসিকটা বুঝি**

   `rahim@example.com` ঠিকানাটি তিন টুকরো করি:

   | অংশ | নাম | মানে |
   |---|---|---|
   | `rahim` | user name (local part) | কার mailbox |
   | `@` | at | "এই জায়গায়" |
   | `example.com` | host বা domain name | mailbox-টি কোথায় আছে |

   **Host** মানে network-এ যুক্ত একটি computer। Email-এ এটি সেই computer, যেখানে আপনার চিঠি জমা থাকে। ডাকঠিকানার মতো ভাবুন: আগে মানুষের নাম, পরে বাড়ির ঠিকানা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে user name আর @ দেওয়া আছে, বাকি শুধু @-এর পরের অংশ।
   - ধাপ ২: ওই অংশে থাকে mailbox রাখা computer-এর নাম, অর্থাৎ **host** computer's name।
   - ধাপ ৩: বাস্তবে চিঠি পাঠানোর সময় sender-এর server DNS-এ ওই domain-এর **MX record** খোঁজে। MX record বলে দেয়, কোন mail server ওই domain-এর চিঠি নেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Provider হলো সেবাদাতা কোম্পানি। ঠিকানায় কোম্পানির পরিচয় নয়, host বা domain-এর নাম লেখা হয়।
   - (C) Server কথাটি কাছাকাছি, কারণ host-টি mail server-ই। তবে ঠিকানার এই অংশের প্রচলিত নাম host name বা domain name।
   - (D) Client হলো আপনার mail পড়ার program বা যন্ত্র। এটি বদলালেও ঠিকানা বদলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - গঠন: `local-part@domain`।
   - Local part সর্বোচ্চ 64, domain সর্বোচ্চ 255 character।
   - MX = Mail Exchanger record, DNS-এ থাকে।
   - SMTP পাঠায়, POP3 নামায়, IMAP server-এ রেখেই পড়তে দেয়।
   - 1971 সালে Ray Tomlinson প্রথম network email পাঠান, @ চিহ্নটি তিনিই বেছে নেন।

   </blockquote>
   </details>

39. **Wi-Fi stands for the Wireless ________** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. Fidelity  
   B. Final  
   C. Fidel  
   D. Field

   answer: A — Fidelity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Fidelity।** Wi-Fi-কে প্রচলিতভাবে Wireless Fidelity বলা হয়।

   **আগে বেসিকটা বুঝি**

   - **Wi-Fi:** তার ছাড়া radio wave দিয়ে কাছাকাছি যন্ত্রগুলোকে network-এ যুক্ত করার প্রযুক্তি। এর কারিগরি নিয়মের নাম **IEEE 802.11**।
   - **Fidelity:** বিশ্বস্ততা, অর্থাৎ আসলটার মতো হুবহু থাকা। গান শোনার যন্ত্রে "Hi-Fi" (High Fidelity) মানে আসল শব্দের খুব কাছাকাছি শব্দ।

   **মনে রাখার সহজ উপায়**

   "IEEE 802.11b" নামটি সাধারণ মানুষের জন্য কঠিন ছিল। তাই 1999 সালে Interbrand নামের একটি প্রতিষ্ঠানকে সহজ নাম বানাতে বলা হয়। তারা পরিচিত "Hi-Fi"-র সঙ্গে মিলিয়ে **Wi-Fi** নামটি দেয়।

   নামটি বোঝাতে কিছুদিন একটি slogan চলে: "The Standard for Wireless Fidelity"। সেখান থেকেই Wireless Fidelity ছড়িয়ে পড়ে। Wi-Fi Alliance-এর একজন প্রতিষ্ঠাতা Phil Belanger অবশ্য পরে বলেছেন, Wi-Fi আসলে কোনো কিছুর সংক্ষিপ্ত রূপ নয়, শুধু একটি brand নাম। তবে MCQ-তে full form চাইলে উত্তর **Wireless Fidelity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Final মানে শেষ। শুধু শুরুর অক্ষর মেলে।
   - (C) Fidel শব্দটি Fidelity-র কাটা রূপ, ফাঁদ হিসেবে দেওয়া।
   - (D) Field মানে ক্ষেত্র, Wi-Fi নামের সঙ্গে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | নাম | Band | সর্বোচ্চ গতি (তাত্ত্বিক) |
   |---|---|---|---|
   | 802.11b | - | 2.4 GHz | 11 Mbps |
   | 802.11a | - | 5 GHz | 54 Mbps |
   | 802.11g | - | 2.4 GHz | 54 Mbps |
   | 802.11n | Wi-Fi 4 | 2.4 ও 5 GHz | 600 Mbps |
   | 802.11ac | Wi-Fi 5 | 5 GHz | প্রায় 6.9 Gbps |
   | 802.11ax | Wi-Fi 6 | 2.4 ও 5 GHz | 9.6 Gbps |

   - Wi-Fi-তে channel ভাগাভাগির নিয়ম **CSMA/CA**।
   - নিরাপত্তা দুর্বল থেকে শক্তিশালী: WEP, WPA, WPA2, WPA3।
   - Bluetooth = IEEE 802.15.1, WiMAX = IEEE 802.16।

   </blockquote>
   </details>

40. **Sockets and Winsock কোন ধরনের সফটওয়্যারের উদাহরণ?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. VCR  
   B. DSL  
   C. IPX  
   D. API

   answer: D — API  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) API।** Sockets আর Winsock হলো কিছু তৈরি function-এর সংগ্রহ, যেগুলো ডেকে একটি program network ব্যবহার করে। এমন সংগ্রহকে API বলে।

   **আগে বেসিকটা বুঝি**

   - **API (Application Programming Interface):** এক software আরেক software-এর কাজ চাইবার নির্দিষ্ট পথ। Restaurant-এর menu-র মতো: আপনি menu দেখে order দেন, রান্নাঘরে কীভাবে রান্না হয় জানতে হয় না।
   - **Socket:** program-এর network-এ ঢোকার দরজা। একটি IP address আর একটি port নম্বর মিলে দরজাটি চেনা যায়।
   - **Sockets API:** Berkeley-র BSD Unix থেকে আসা function-গুলো, যেমন `socket()`, `connect()`, `send()`।
   - **Winsock (Windows Sockets):** Windows-এর জন্য Microsoft-এর একই ধরনের API।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন আপনি chat program বানাচ্ছেন। TCP-র ভেতরের নিয়ম আপনাকে নিজে লিখতে হয় না।
   - ধাপ ২: আপনি শুধু `connect()` আর `send()` ডাকেন, বাকি কাজ operating system করে।
   - ধাপ ৩: অর্থাৎ Sockets ও Winsock হলো program আর network-এর মাঝখানের interface। তাই এগুলো **API**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) VCR (Video Cassette Recorder) ভিডিও ক্যাসেট চালানোর যন্ত্র, software-ই নয়।
   - (B) DSL (Digital Subscriber Line) telephone-এর তার দিয়ে internet পাওয়ার প্রযুক্তি।
   - (C) IPX (Internetwork Packet Exchange) Novell NetWare-এর network layer protocol। Protocol হলো নিয়ম, programmer-এর ডাকার function নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Server-এর ক্রম: `socket → bind → listen → accept → recv/send → close`।
   - Client-এর ক্রম: `socket → connect → send/recv → close`।
   - `SOCK_STREAM` = TCP, `SOCK_DGRAM` = UDP।
   - Winsock-এ সবার আগে `WSAStartup()` ডাকতে হয়, শেষে `WSACleanup()`।

   </blockquote>
   </details>

41. **The ratio of number of successful calls to the number of all call attempts is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. Call back rate (CBR)  
   B. Call completion rate (CCR)  
   C. Busy hour call rate (BHCR)  
   D. Effective call rate (ECR)

   answer: B — Call completion rate (CCR)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Call completion rate (CCR)।** যতবার call করার চেষ্টা হলো, তার মধ্যে কতটি সফল হলো, সেই অনুপাতই CCR।

   **আগে বেসিকটা বুঝি**

   - **Call attempt:** কেউ number dial করলেই একটি চেষ্টা গোনা হয়, সংযোগ হোক বা না হোক।
   - **Successful (completed) call:** যে call-এ সংযোগ হয়েছে।
   - **KPI (Key Performance Indicator):** সেবা কত ভালো চলছে, তা মাপার সংখ্যা। Telecom কোম্পানি CCR-এর মতো KPI দিয়ে network-এর মান দেখে।

   **এবার প্রশ্নটা সমাধান করি**

   একটি উদাহরণ ধরি। এক ঘণ্টায় 400 বার call-এর চেষ্টা হলো, সংযোগ হলো 310টিতে।

   - ধাপ ১: সফল call = 310, মোট চেষ্টা = 400।
   - ধাপ ২: অনুপাত = 310 ÷ 400 = 0.775, শতকরা 77.5%।
   - ধাপ ৩: এই "সফল ÷ মোট চেষ্টা" অনুপাতের নাম **Call completion rate**। Complete মানে সম্পূর্ণ হওয়া, নামেই ইঙ্গিত আছে।

   $$CCR = \frac{\text{successful calls}}{\text{total call attempts}} \times 100\%$$

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Call back মানে পরে ফিরতি call করা। এটি সফলতার অনুপাত নয়।
   - (C) Busy hour হলো দিনের সবচেয়ে ব্যস্ত এক ঘণ্টা। এটি call-এর চাপ বোঝায়, কত ভাগ সফল তা নয়।
   - (D) Effective call rate এই অনুপাতের প্রচলিত নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - CCR যত বেশি, network তত ভালো।
   - **ASR (Answer Seizure Ratio)** = উত্তর দেওয়া call ÷ মোট seized call। কেউ ফোন না ধরলে ASR কমে।
   - **Call drop rate** = কথা চলতে চলতে কেটে যাওয়া call-এর হার।
   - **BHCA (Busy Hour Call Attempts)** = ব্যস্ততম ঘণ্টায় call-এর চেষ্টার সংখ্যা, exchange-এর ক্ষমতা মাপে।
   - **GoS (Grade of Service)** = ব্যস্ত সময়ে call আটকে যাওয়ার সম্ভাবনা। এটি যত কম, তত ভালো।

   </blockquote>
   </details>

42. **What is the acceptance value of dividing point between the wander and jitter?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. 200 Hz  
   B. 50 Hz  
   C. 20 Hz  
   D. 10 Hz

   answer: D — 10 Hz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 10 Hz।** Signal-এর সময়ের নড়াচড়া সেকেন্ডে 10 বার বা তার বেশি হলে jitter, তার কম হলে wander।

   **আগে বেসিকটা বুঝি**

   Digital signal-এ প্রতিটি bit ঠিক নির্দিষ্ট সময়ে আসার কথা। বাস্তবে কোনোটি একটু আগে আসে, কোনোটি একটু পরে। একটি ট্রেন রোজ 10টায় আসার কথা, কিন্তু কখনো 9:59-এ, কখনো 10:01-এ আসে, অনেকটা তেমন।

   এই আগে-পরে হওয়া কত তাড়াতাড়ি বদলায়, তা দেখে দুই ভাগ করা হয়:

   - **Jitter:** দ্রুত কাঁপা। আগে-পরে হওয়াটা খুব ঘন ঘন বদলায়।
   - **Wander:** ধীরে ধীরে সরে যাওয়া। যেমন তাপমাত্রা বদলালে cable-এর ভেতর signal-এর সময় আস্তে আস্তে বদলায়।

   **Hz** মানে সেকেন্ডে কতবার। 10 Hz = সেকেন্ডে 10 বার।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দ্রুত আর ধীরের মাঝে একটি সীমা দরকার, নইলে মাপা যায় না।
   - ধাপ ২: ITU-T (telecom-এর আন্তর্জাতিক standard সংস্থা) তাদের **G.810** সুপারিশে সীমাটি ধরেছে **10 Hz**।
   - ধাপ ৩: তাই 10 Hz বা বেশি হলে jitter, 10 Hz-এর কম হলে wander।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 200 Hz, (B) 50 Hz আর (C) 20 Hz: তিনটিই 10 Hz-এর বেশি, অর্থাৎ jitter-এর এলাকার ভেতরে পড়ে। G.810 এগুলোর কোনোটিকে সীমা ধরেনি।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Jitter | Wander |
   |---|---|---|
   | বদলের গতি | দ্রুত (short-term) | ধীর (long-term) |
   | Frequency | 10 Hz বা বেশি | 10 Hz-এর কম |

   - Standard-এর নাম: ITU-T **G.810**।
   - Jitter মাপা হয় UI (Unit Interval)-তে, 1 UI = একটি bit-এর সময়।
   - VoIP-এ "jitter" মানে packet পৌঁছানোর সময়ের তারতম্য। এটি সামলায় jitter buffer।

   </blockquote>
   </details>

43. **If the voice channel is free in PSTN then what would be the maximum data rate supported by 3.1 KHz bandwidth of voice channel?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. 4000 bps  
   B. 5000 bps  
   C. 6000 bps  
   D. 8000 bps

   answer: C — 6000 bps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 6000 bps।** Noise না থাকলে সাধারণ দুই মাত্রার signal দিয়ে bandwidth-এর দ্বিগুণ bit পাঠানো যায়, আর 6000-ই তার সবচেয়ে কাছের অপশন।

   **আগে বেসিকটা বুঝি**

   - **PSTN (Public Switched Telephone Network):** সাধারণ telephone network।
   - **Voice channel-এর bandwidth:** telephone লাইন 300 Hz থেকে 3400 Hz পর্যন্ত শব্দ পাঠায়। 3400 − 300 = 3100 Hz = 3.1 kHz।
   - **Free channel:** এখানে noise (বাইরের গোলমাল) নেই, এমন আদর্শ channel ধরা হয়েছে।
   - **Signal level:** signal কয় রকম মান নিতে পারে। দুই রকম হলে (উঁচু = 1, নিচু = 0) প্রতি signal-এ 1 bit যায়।

   Nyquist দেখিয়েছিলেন, B Hz bandwidth-এর channel-এ সেকেন্ডে সর্বোচ্চ 2B বার signal বদলানো যায়। এর বেশি ঘন হলে signal একটার উপর আরেকটা পড়ে যায়, receiver আলাদা করতে পারে না।

   **এবার প্রশ্নটা সমাধান করি**

   Nyquist-এর সূত্র, যেখানে B = bandwidth আর L = signal level-এর সংখ্যা:

   $$C = 2B\log_2 L$$

   - ধাপ ১: B = 3100 Hz। L দেওয়া নেই, তাই সবচেয়ে সরল L = 2 ধরি। তখন log₂2 = 1।
   - ধাপ ২: C = 2 × 3100 × 1 = 6200 bps।
   - ধাপ ৩: অপশনে 6200 নেই। এর সবচেয়ে কাছের মান **6000 bps**।

   অনেক বইয়ে voice channel-এর bandwidth সরল করে 3000 Hz ধরা হয়। তখন 2 × 3000 = ঠিক 6000 bps আসে। প্রশ্নকর্তা সম্ভবত এভাবেই ভেবেছেন।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 4000 bps ও (B) 5000 bps সীমার অনেক নিচে, তাই "maximum" নয়।
   - (D) 8000 bps পেতে 4000 Hz bandwidth লাগত (2 × 4000)। 3.1 kHz-এ দুই level দিয়ে এটি সম্ভব নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Noise নেই: **Nyquist**, C = 2B log₂L।
   - Noise আছে: **Shannon**, C = B log₂(1 + SNR)। এখানে SNR সাধারণ অনুপাত, dB নয়। dB দেওয়া থাকলে SNR = 10^(dB/10)।
   - Level বাড়ালে একই লাইনে বেশি bit যায়: L = 4 হলে log₂4 = 2, অর্থাৎ দ্বিগুণ। Modem এভাবেই 6000 bps-এর বেশি গতি পায়।
   - Digital telephone: 8000 sample/s × 8 bit = 64 kbps।

   </blockquote>
   </details>

44. **Which one transfers data at the highest speed?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. UTP  
   B. STP  
   C. Co-axial-cable  
   D. Fiber optic cable

   answer: D — Fiber optic cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Fiber optic cable।** Fiber-এ data যায় আলো হয়ে, বাকি তিনটিতে যায় বিদ্যুৎ হয়ে। আলো দিয়ে অনেক বেশি data অনেক দূরে পাঠানো যায়।

   **আগে বেসিকটা বুঝি**

   চারটিই তার, কিন্তু ভেতরের জিনিস আলাদা:

   - **UTP (Unshielded Twisted Pair):** তামার তার জোড়ায় জোড়ায় পেঁচানো, বাইরে সুরক্ষা আবরণ (shield) নেই। অফিসের সাধারণ LAN cable।
   - **STP (Shielded Twisted Pair):** একই তার, তবে ধাতব আবরণ আছে। তাই বাইরের গোলমাল কম ঢোকে।
   - **Co-axial cable:** মাঝখানে একটি তামার তার, তাকে ঘিরে insulation ও ধাতব জাল। Dish line-এর তার।
   - **Fiber optic:** চুলের মতো সরু কাচের তার। মাঝের অংশ core, বাইরের স্তর cladding।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তামার তারে দূরত্ব বাড়লে বৈদ্যুতিক signal দ্রুত দুর্বল হয়, আর পাশের motor বা বিদ্যুতের তার থেকে গোলমাল (EMI) ঢোকে। তাই গতির একটা সীমা আছে।
   - ধাপ ২: Fiber-এ আলো core আর cladding-এর সীমানায় বারবার প্রতিফলিত হয়ে ভেতরেই থাকে। এর নাম **total internal reflection**। বিদ্যুৎ নেই, তাই EMI-ও লাগে না।
   - ধাপ ৩: আলোর bandwidth বিশাল। তাই একই সময়ে সবচেয়ে বেশি data যায় **fiber optic cable**-এ।

   এখানে "speed" মানে সেকেন্ডে কত bit যায়, signal কত জোরে ছোটে তা নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) UTP: ভালো Cat 6A তারেও 10 Gbps, তাও সর্বোচ্চ 100 m পর্যন্ত।
   - (B) STP: গোলমাল কম, কিন্তু তামার তারই, গতি UTP-র কাছাকাছি।
   - (C) Co-axial: bandwidth পুরোনো twisted pair-এর চেয়ে বেশি, তবে fiber-এর অনেক নিচে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Medium | Signal | EMI-র প্রভাব |
   |---|---|---|
   | UTP | বিদ্যুৎ | বেশি |
   | STP | বিদ্যুৎ | কম |
   | Coaxial | বিদ্যুৎ | কম |
   | Fiber | আলো | নেই |

   - Single-mode fiber: সরু core, অনেক দূরের জন্য। Multimode fiber: মোটা core, কম দূরত্বের জন্য।
   - বাংলাদেশের submarine cable SEA-ME-WE 4 ও SEA-ME-WE 5, দুটিই fiber optic।

   </blockquote>
   </details>

45. **Which one acts as the backbone of global village?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. Hardware  
   B. Software  
   C. Networks and connectivity  
   D. Data

   answer: C — Networks and connectivity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Networks and connectivity।** মানুষ আর যন্ত্রগুলো একে অপরের সঙ্গে যুক্ত বলেই পৃথিবী একটি গ্রামের মতো হতে পেরেছে।

   **আগে বেসিকটা বুঝি**

   - **Global village (বিশ্বগ্রাম):** গ্রামে যেমন সবাই সবার খবর সঙ্গে সঙ্গে পায়, তেমনি electronic যোগাযোগের কারণে পুরো পৃথিবীর মানুষ এখন একে অপরের খুব কাছে। ধারণাটি জনপ্রিয় করেন **Marshall McLuhan**।
   - **Backbone:** মেরুদণ্ড। যা না থাকলে পুরো কাঠামো দাঁড়ায় না।
   - **Connectivity:** একে অপরের সঙ্গে যুক্ত থাকা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ভাবুন, আপনার কাছে দামি computer, ভালো software আর অনেক data আছে, কিন্তু internet নেই। বিদেশের বন্ধুর সঙ্গে কথা বলতে পারবেন? না।
   - ধাপ ২: এবার internet জুড়ে দিলেন। মুহূর্তেই video call, email, খবর সব চালু।
   - ধাপ ৩: যেটা যোগ হওয়ায় দূরের মানুষ কাছে এলো, সেটাই মেরুদণ্ড: **networks and connectivity**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Hardware দরকার, কিন্তু যুক্ত না থাকলে প্রতিটি যন্ত্র আলাদা দ্বীপের মতো।
   - (B) Software যন্ত্র চালায়, দূরের যন্ত্রে পৌঁছাতে তারও network লাগে।
   - (D) Data হলো network দিয়ে যা চলাচল করে। রাস্তা আর রাস্তার গাড়ি এক জিনিস নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - McLuhan-এর বই *The Gutenberg Galaxy* (1962) global village কথাটি জনপ্রিয় করে।
   - বিশ্বগ্রামের উপাদান: hardware, software, network বা connectivity, data এবং মানুষের সক্ষমতা। এর মধ্যে মেরুদণ্ড ধরা হয় connectivity-কে।
   - উদাহরণ: e-commerce, e-learning, telemedicine, freelancing, video conferencing।

   </blockquote>
   </details>

46. **Which of the following is not standard synchronous communication protocol?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 483], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) PAS  
   B) SDLC  
   C) SLIP  
   D) SMTP

   answer: A — PAS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) PAS।** তালিকার বাকি তিনটি বাস্তব protocol; PAS নামে কোনো standard protocol পাওয়া যায় না।

   **আগে বেসিকটা বুঝি**

   Protocol হলো যোগাযোগের নিয়ম। Data পাঠানোর তাল মেলানোর দুটি পথ আছে:

   - **Synchronous:** sender ও receiver একই clock মেনে চলে। অনেক data একটানা বড় frame-এ যায়। ট্রেনের মতো: সব বগি একসঙ্গে, নির্দিষ্ট সময়ে।
   - **Asynchronous:** যখন দরকার তখন একটি character যায়, সঙ্গে start ও stop bit। রিকশার মতো: যখন যাত্রী, তখন যাত্রা।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি নামের পুরো রূপ লিখে দেখি:

   | অপশন | পুরো নাম | বাস্তব protocol? |
   |---|---|---|
   | PAS | নেই | না |
   | SDLC | Synchronous Data Link Control | হ্যাঁ, synchronous |
   | SLIP | Serial Line Internet Protocol | হ্যাঁ |
   | SMTP | Simple Mail Transfer Protocol | হ্যাঁ |

   যার পুরো নামই নেই, সেটিই দলছুট। উত্তর **PAS**।

   একটি কথা জেনে রাখুন: SLIP ও SMTP-কে আসলে "synchronous" protocol বলা হয় না। প্রশ্নটি তাই পুরোপুরি নিখুঁত নয়, কিন্তু PAS কোনো protocol-ই না হওয়ায় সবচেয়ে নিরাপদ উত্তর এটিই।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) SDLC: IBM-এর তৈরি, নামেই Synchronous আছে।
   - (C) SLIP: serial line-এ IP packet বসানোর সরল নিয়ম (RFC 1055)।
   - (D) SMTP: email পাঠায়, TCP port 25।

   **পরীক্ষার জন্য মনে রাখুন**

   - SDLC (IBM) থেকে এসেছে HDLC (ISO)। দুটিই bit-oriented ও synchronous।
   - BSC বা Bisync-ও synchronous, তবে character-oriented।
   - SLIP-এ error check ও authentication নেই, তাই তার জায়গা নিয়েছে PPP।
   - PAP ও CHAP হলো PPP-র password যাচাইয়ের protocol। PAS দেখে PAP ভাববেন না।

   </blockquote>
   </details>

47. **A path for carrying signals between a source and a destination is known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 484], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) Router  
   B) Channel  
   C) Link  
   D) Block

   answer: B — Channel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Channel।** যে পথ ধরে signal উৎস থেকে গন্তব্যে যায়, তার নাম channel।

   **আগে বেসিকটা বুঝি**

   যেকোনো যোগাযোগে কয়েকটি অংশ থাকে। ফোনে কথা বলার উদাহরণে দেখি:

   | অংশ | কাজ | ফোনের উদাহরণ |
   |---|---|---|
   | Source | তথ্য যেখান থেকে আসে | আপনি |
   | Transmitter | তথ্যকে signal বানায় | আপনার ফোন |
   | **Channel** | signal চলার পথ | তার বা বাতাসের radio wave |
   | Receiver | signal-কে আবার তথ্য বানায় | বন্ধুর ফোন |
   | Destination | তথ্য যার কাছে যায় | বন্ধু |

   **Signal** মানে তথ্যের বিদ্যুৎ, আলো বা radio রূপ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "path" (পথ) আর "carrying signals" (signal বহন)।
   - ধাপ ২: পথের এক মাথায় source, অন্য মাথায় destination।
   - ধাপ ৩: টেবিলে এই মাঝের পথটির নাম **channel**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Router একটি যন্ত্র। সে packet-কে কোন পথে পাঠাতে হবে ঠিক করে, নিজে পথ নয়।
   - (C) Link সবচেয়ে কাছের ভুল উত্তর। Link বলতে সাধারণত পাশাপাশি দুটি যন্ত্রের সরাসরি সংযোগ বোঝায়। Source থেকে destination পর্যন্ত signal-এর পথ বোঝাতে বইয়ের শব্দ channel।
   - (D) Block মানে একগুচ্ছ data, পথ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - একটি cable বা link-এ একসঙ্গে অনেক channel থাকতে পারে। একে multiplexing বলে। যেমন এক dish cable-এ অনেক TV channel।
   - Guided medium (তার আছে): twisted pair, coaxial, fiber। Unguided (তার নেই): radio, microwave, infrared।
   - Channel-এর সর্বোচ্চ data rate: noise না থাকলে Nyquist, noise থাকলে Shannon-এর সূত্র।
   - Simplex = একমুখী, half duplex = পালা করে দুমুখী, full duplex = একসঙ্গে দুমুখী।

   </blockquote>
   </details>

48. **Which of the following medium is used for broadband local networks?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) DUTP

   answer: A — Coaxial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Coaxial।** Broadband LAN-এ একটি তারে অনেক channel একসঙ্গে চলে, আর সেই কাজের প্রচলিত তার হলো coaxial।

   **আগে বেসিকটা বুঝি**

   - **Coaxial cable:** মাঝখানে তামার তার, তার উপর insulation, তার উপর ধাতব জাল, সবশেষে প্লাস্টিকের আবরণ। বাসার dish line-এ এই তারই থাকে।
   - **Baseband:** পুরো তার জুড়ে একটিই digital signal। যেমন সাধারণ Ethernet।
   - **Broadband:** তারের bandwidth-কে অনেক ভাগে কেটে প্রতিটি ভাগে আলাদা signal। এই ভাগ করার নাম **FDM (Frequency Division Multiplexing)**। FM radio-র মতো: একই বাতাসে অনেক station, কিন্তু frequency আলাদা।

   ![উপরে baseband cable-এ একটি মাত্র signal; নিচে broadband coaxial cable-এ data, voice ও video তিনটি আলাদা channel](images/computer-networks-baseband-broadband-0145.svg)
   *নিচের সবুজ cable-টি দেখুন: এক তারেই তিনটি আলাদা channel।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Broadband-এর জন্য এমন তার চাই, যা অনেক চওড়া frequency বহন করতে পারে।
   - ধাপ ২: Cable TV-র coaxial তার আগে থেকেই এভাবে অনেক channel বহন করত।
   - ধাপ ৩: তাই broadband LAN-এর standard **10BROAD36**-ও 75 ohm coaxial cable দিয়ে তৈরি হয়। উত্তর **Coaxial**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Optic fiber আজ সবচেয়ে দ্রুত, কিন্তু "broadband local network" কথাটির পুরোনো বইয়ের সংজ্ঞা coaxial-কে ধরেই লেখা।
   - (C) CATV (Community Antenna Television) হলো cable TV-র পুরো ব্যবস্থা। এটি নিজেই coaxial তার ব্যবহার করে, এটি তারের নাম নয়।
   - (D) DUTP সম্ভবত UTP-র ছাপার ভুল। UTP মূলত baseband Ethernet-এর তার।

   **পরীক্ষার জন্য মনে রাখুন**

   - 10BROAD36: 10 = 10 Mbps, BROAD = broadband, 36 = 3600 m।
   - 10BASE5 = মোটা coaxial, 500 m। 10BASE2 = চিকন coaxial, 185 m। 10BASE-T = twisted pair।
   - Coaxial: LAN-এর data-র জন্য 50 ohm, TV ও broadband-এর জন্য 75 ohm।
   - Baseband = এক signal, digital। Broadband = অনেক channel, analog, FDM।

   </blockquote>
   </details>

49. **Which of the standard protocol for network management features?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)], [Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 483], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) SNMP  
   B) SNA  
   C) FTP  
   D) SMTP

   answer: A — SNMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) SNMP।** পুরো নাম Simple Network Management Protocol, নামের মধ্যেই network management আছে।

   **আগে বেসিকটা বুঝি**

   একটি ব্যাংকে শত শত router, switch আর printer। কোনটি নষ্ট, কোনটিতে চাপ বেশি, তা ঘুরে ঘুরে দেখা অসম্ভব। এক জায়গায় বসে সব যন্ত্রের খবর নেওয়া আর setting বদলানোকে **network management** বলে।

   SNMP-তে তিনটি অংশ:

   - **Manager:** admin-এর computer-এর software। সে খবর জানতে চায়।
   - **Agent:** প্রতিটি যন্ত্রের ভেতরের ছোট program। সে খবর দেয়।
   - **MIB (Management Information Base):** কোন কোন তথ্য চাওয়া যাবে, তার সাজানো তালিকা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Manager router-এর agent-কে জিজ্ঞেস করে, "তোমার কয়টি port চালু?" এটি GetRequest।
   - ধাপ ২: Agent MIB দেখে উত্তর পাঠায়।
   - ধাপ ৩: হঠাৎ কোনো port বন্ধ হলে agent নিজে থেকেই সতর্কবার্তা পাঠায়। এর নাম **Trap**।
   - ধাপ ৪: এই পুরো কাজের standard নিয়মই **SNMP**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) SNA (Systems Network Architecture) IBM-এর নিজস্ব network-কাঠামো, 1974 সালের। নামে মিল থাকলেও management protocol নয়।
   - (C) FTP এক computer থেকে আরেকটিতে file পাঠায়।
   - (D) SMTP email পাঠায়। SNMP আর SMTP-র অক্ষর কাছাকাছি, তাই সাবধান: M-এর আগে N থাকলে Network Management।

   **পরীক্ষার জন্য মনে রাখুন**

   - SNMP চলে **UDP**-তে: port **161** (agent request শোনে), port **162** (manager trap পায়)।
   - SNMPv1 ও v2c-তে নিরাপত্তা শুধু community string। **SNMPv3**-তে authentication ও encryption যোগ হয়।
   - MIB-এর প্রতিটি তথ্যের আলাদা নম্বর আছে, তার নাম OID (Object Identifier)।
   - SNMP application layer-এর protocol।

   </blockquote>
   </details>

50. **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 485], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) Three  
   B) Seven  
   C) Four  
   D) Five

   answer: A — Three  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Three।** OSI model-এর সাতটি layer-এর মধ্যে উপরের তিনটিকে software layer বলা হয়।

   **আগে বেসিকটা বুঝি**

   Network-এ data পাঠানো বড় কাজ, তাই একে ছোট ছোট ধাপে ভাগ করা হয়েছে। প্রতিটি ধাপের নাম **layer**। আর সাত ধাপের এই কাঠামোর নাম **OSI (Open Systems Interconnection) model**। পড়ানোর সুবিধার জন্য সাতটিকে তিন ভাগে দেখানো হয়:

   | Layer | নাম | সহজ কথায় কাজ | ভাগ |
   |---|---|---|---|
   | 7 | Application | ব্যবহারকারীর program-কে network-এর সেবা দেওয়া | **Software** |
   | 6 | Presentation | data-র ভাষা বদলানো, গোপন করা, ছোট করা | **Software** |
   | 5 | Session | দুই পক্ষের কথোপকথন শুরু, চালু রাখা ও শেষ করা | **Software** |
   | 4 | Transport | data টুকরা করা ও ঠিকমতো পৌঁছানো নিশ্চিত করা | Heart (মাঝের সেতু) |
   | 3 | Network | কোন পথে যাবে তা ঠিক করা | Hardware |
   | 2 | Data Link | পাশের যন্ত্র পর্যন্ত পৌঁছানো | Hardware |
   | 1 | Physical | তার বা বাতাসে bit পাঠানো | Hardware |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Networking framework" বলতে এখানে OSI model।
   - ধাপ ২: "Software part" মানে যে layer-গুলোর কাজ user-এর program আর data নিয়ে। Browser, data-র format, login session, এসব computer-এর ভেতরে software হিসেবে চলে।
   - ধাপ ৩: টেবিলে এমন layer Application, Presentation ও Session, মোট **তিনটি**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Seven হলো OSI-র মোট layer, শুধু software অংশ নয়।
   - (C) Four হলো TCP/IP model-এর layer সংখ্যা।
   - (D) Five হলো অনেক বইয়ে ব্যবহৃত মিশ্র (hybrid) model-এর layer সংখ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - উপর থেকে নিচে: Application, Presentation, Session, Transport, Network, Data Link, Physical। মনে রাখার বাক্য: "All People Seem To Need Data Processing"।
   - Transport layer-কে OSI-র **heart** বলা হয়।
   - TCP/IP-তে এই তিনটি software layer মিলে একটিই Application layer।
   - Data-র একক: Transport-এ segment, Network-এ packet, Data Link-এ frame, Physical-এ bit।

   </blockquote>
   </details>

51. **The full form of “Wi-Fi” is-** *[Combined Bank Senior Officer (IT) 2018 CMPCT 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030]*  
   A) Wireless Internet  
   B) Wireless-Fidelity  
   C) Wireless Field  
   D) Wireless Fiction

   answer: B — Wireless-Fidelity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Wireless-Fidelity।** প্রচলিত full form এটিই, আর পরীক্ষায় এটিই চাওয়া হয়।

   **আগে বেসিকটা বুঝি**

   - **Wireless** মানে তার ছাড়া।
   - **Fidelity** মানে বিশ্বস্ততা বা হুবহু থাকা।
   - **Wi-Fi** হলো radio wave দিয়ে তৈরি তারবিহীন local network (WLAN)-এর brand নাম। এর পেছনের standard হলো IEEE **802.11**।

   **মনে রাখার সহজ উপায়**

   গান শোনার পুরোনো শব্দ **Hi-Fi** = High **Fi**delity। তার সঙ্গে মিল রেখে **Wi-Fi** = Wireless **Fi**delity। দুটিতেই "Fi" এসেছে Fidelity থেকে।

   একটি মজার তথ্য: নামটির একজন উদ্যোক্তা Phil Belanger পরে জানান, Wi-Fi কোনো কিছুর সংক্ষেপ হিসেবে বানানো হয়নি। "Wireless Fidelity" এসেছিল প্রচারের slogan থেকে। তবু বইয়ে ও পরীক্ষায় এটিই full form হিসেবে চলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Wireless Internet শুনতে ঠিক লাগে, কিন্তু Wi-Fi আর internet এক নয়। Internet ছাড়াও Wi-Fi দিয়ে দুটি যন্ত্র যুক্ত হতে পারে।
   - (C) Wireless Field-এ Field শব্দের কোনো ভিত্তি নেই।
   - (D) Wireless Fiction-এ Fiction মানে কল্পকাহিনি, একেবারেই অপ্রাসঙ্গিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - Wi-Fi = IEEE 802.11, Ethernet = 802.3, Bluetooth = 802.15.1, WiMAX = 802.16।
   - Band: 2.4 GHz (দূরে যায়, গতি কম), 5 GHz (গতি বেশি, দূরত্ব কম)। Wi-Fi 6E-তে 6 GHz-ও আছে।
   - Wi-Fi 4 = 802.11n, Wi-Fi 5 = 802.11ac, Wi-Fi 6 = 802.11ax।
   - Access control: Wi-Fi-তে CSMA/CA, পুরোনো Ethernet-এ CSMA/CD।
   - Access point-এর নামকে SSID বলে।

   </blockquote>
   </details>

52. **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 485], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) OSL  
   B) NAT  
   C) TCP  
   D) UDP

   answer: B — NAT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) NAT।** চারটি অপশনের মধ্যে শুধু NAT-এর কাজই address নিয়ে।

   **আগে বেসিকটা বুঝি**

   - **IP address:** network-এ প্রতিটি যন্ত্রের ঠিকানা।
   - **Public IP:** সারা পৃথিবীতে একটাই। এটি দিয়ে internet-এ যাওয়া যায়। IPv4-এ সংখ্যায় সীমিত।
   - **Private IP:** শুধু বাসা বা অফিসের ভেতরে চলে, যেমন 192.168.0.5। লাখো বাসায় একই নম্বর থাকতে পারে, তাই internet-এ এটি চলে না।
   - **NAT (Network Address Translation):** ভেতরের private address-কে বাইরের public address-এ বদলে দেওয়ার কাজ। সাধারণত router করে।

   অফিসের একটি ফোন নম্বর আর ভেতরে অনেক extension-এর মতো ভাবুন।

   **এবার প্রশ্নটা সমাধান করি**

   ![বাসার PC ও phone-এর private IP router-এর NAT হয়ে একটি public IP নিয়ে internet-এ যাচ্ছে](images/computer-networks-nat-private-public-0149.svg)
   *Router-এর ডান পাশে দেখুন: দুটি যন্ত্র, কিন্তু বাইরে একটিই address।*

   - ধাপ ১: PC আর phone-এর private IP নিয়ে packet router-এ আসে।
   - ধাপ ২: Router packet-এর source address বদলে নিজের public IP বসায়, আর কে পাঠিয়েছিল তা একটি table-এ লিখে রাখে।
   - ধাপ ৩: উত্তর এলে table দেখে ঠিক যন্ত্রে পৌঁছে দেয়।
   - ধাপ ৪: এভাবে অল্প address দিয়ে অনেক যন্ত্র চলে। প্রশ্নের "addressing capabilities" তাই **NAT**-এর সঙ্গে মেলে।

   প্রশ্নের ভাষা খুব স্পষ্ট নয়, তবে address নিয়ে কাজ করে এমন অপশন আর নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) OSL নামে networking-এ পরিচিত কিছু নেই, সম্ভবত OSI-র ছাপার ভুল। OSI হলো সাত layer-এর model।
   - (C) TCP নির্ভরযোগ্যভাবে data পৌঁছায়। এটি port নম্বর ব্যবহার করে, IP address ঠিক করে না।
   - (D) UDP দ্রুত কিন্তু নিশ্চয়তা ছাড়া data পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Static NAT: একটি private = একটি নির্দিষ্ট public IP।
   - Dynamic NAT: একগুচ্ছ public IP থেকে যেটি খালি, সেটি।
   - PAT (NAT overload): অনেক private = একটি public IP, আলাদা করা হয় **port নম্বর** দিয়ে। বাসার router এটিই করে।
   - Private range (RFC 1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16।
   - NAT IPv4 address-এর ঘাটতি সামলায়। IPv6-এ address এত বেশি যে এ কারণে NAT লাগে না।

   </blockquote>
   </details>

53. **RPC provides a(an) ________ on the client side, a separate one for each remote procedure.** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1019]*  
   A) stub  
   B) identifier  
   C) name  
   D) process identifier

   answer: A — stub  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) stub।** দূরের function-এর হয়ে client-এর computer-এ যে ছোট code দাঁড়িয়ে থাকে, তার নাম stub।

   **আগে বেসিকটা বুঝি**

   - **Procedure:** একটি function, যেমন `add(2, 3)`।
   - **RPC (Remote Procedure Call):** অন্য computer-এর function-কে এমনভাবে ডাকা, যেন সেটি নিজের computer-এই আছে।
   - **Stub:** আসল function-এর প্রতিনিধি। নাম আর parameter একই, কিন্তু ভেতরে আসল কাজ নেই; সে শুধু ডাকটি দূরে পৌঁছে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![Client add(2,3) ডাকে client stub-কে, stub network দিয়ে message পাঠায় server stub-এ, সেখানে আসল add() চলে](images/computer-networks-rpc-stub-0150.svg)
   *বাম দিকের সবুজ ঘরটি client stub।*

   - ধাপ ১: Client সাধারণ function-এর মতোই `add(2, 3)` ডাকে। আসলে ডাকটি যায় client stub-এ।
   - ধাপ ২: Stub 2 আর 3-কে একটি message-এ ভরে network-এ পাঠায়। এই ভরার নাম **marshalling**।
   - ধাপ ৩: Server-এর stub message খুলে (unmarshalling) আসল `add()` চালায়।
   - ধাপ ৪: ফল 5 একই পথে উল্টো ফিরে আসে।
   - ধাপ ৫: প্রতিটি দূরের function-এর parameter আলাদা, ভেতরে ডাকার ঠিকানাও আলাদা। তাই প্রতিটির জন্য একটি করে আলাদা **stub** লাগে। প্রশ্নে "a separate one for each remote procedure" কথাটি এটাই বলছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) identifier আর (C) name শুধু procedure-কে চেনায়, parameter গুছিয়ে পাঠানোর কাজ করতে পারে না।
   - (D) process identifier (PID) হলো চলমান program-এর নম্বর, operating system দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Marshalling = parameter-কে message-এ সাজানো। Unmarshalling = message খুলে parameter বের করা।
   - Server-এর দিকের stub-কে skeleton-ও বলা হয়।
   - Port mapper client-কে জানায়, কোন RPC server-এর কোন port-এ আছে।
   - দুই computer-এ data রাখার ধরন আলাদা হতে পারে, তাই মাঝে একটি সাধারণ format লাগে, যেমন XDR (External Data Representation)।
   - Java-তে একই ধারণার নাম RMI (Remote Method Invocation)।

   </blockquote>
   </details>

54. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses in Bangladesh,”- In which case is the above true?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) Fiber optic  
   B) Satellite  
   C) Twisted pair  
   D) Radio link

   answer: B — Satellite  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Satellite।** Satellite-এ signal-এর প্রায় পুরো পথটাই আকাশে ওঠা আর নামা, তাই মাটিতে দূরত্ব কম না বেশি তাতে সময় প্রায় বদলায় না।

   **আগে বেসিকটা বুঝি**

   - **Delay:** পাঠানো আর পৌঁছানোর মাঝের সময়।
   - দূরত্ব যত বেশি, signal-এর পথে তত বেশি সময় লাগে: সময় = দূরত্ব ÷ গতি।
   - **Geostationary satellite** বিষুবরেখার প্রায় 36,000 km উপরে থাকে। আকাশে এক জায়গায় স্থির দেখায় বলে dish ঘোরাতে হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   দুই পথে সময় হিসাব করে তুলনা করি।

   | পথ | পাশের বাসা | USA (ধরি 13,000 km) |
   |---|---|---|
   | মাটির fiber cable | প্রায় 0 | 13,000 ÷ 200,000 = 0.065 s |
   | Satellite (মোট 72,000 km বা একটু বেশি) | 72,000 ÷ 300,000 = 0.24 s | প্রায় 0.24 থেকে 0.28 s |

   Fiber-এ আলো চলে সেকেন্ডে প্রায় 200,000 km, বাতাসে radio signal প্রায় 300,000 km।

   - ধাপ ১: Cable-এর সারিতে দেখুন, দুই জায়গার সময়ে বিরাট তফাত।
   - ধাপ ২: Satellite-এর সারিতে সময় প্রায় সমান।
   - ধাপ ৩: প্রশ্নে বলা হয়েছে সময় একই, তাই মাধ্যমটি **satellite**।

   খেয়াল করুন, এখানে "একই সময়" মানে "দ্রুত" নয়। Satellite-এ বরং সময় বেশি লাগে, শুধু সবার জন্য সমান লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Fiber optic: cable যত লম্বা, সময় তত বেশি।
   - (C) Twisted pair: তামার তার, দূরত্ব বাড়লে সময় ও দুর্বলতা দুটিই বাড়ে। USA পর্যন্ত এভাবে যাওয়াই যায় না।
   - (D) Radio link: মাটির tower থেকে tower-এ যায়, দূরত্বের সঙ্গে সময় বাড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - GEO satellite: উচ্চতা 35,786 km, একমুখী delay প্রায় 0.25 s, যাওয়া-আসা মিলে প্রায় 0.5 s।
   - LEO satellite প্রায় 550 km উঁচুতে, delay অনেক কম, কিন্তু অনেকগুলো satellite লাগে।
   - Satellite signal broadcast ধরনের: একসঙ্গে বিশাল এলাকা পায়।
   - Bangladesh Satellite-1 (আগের নাম Bangabandhu Satellite-1) একটি GEO satellite, উৎক্ষেপণ 12 মে 2018।

   </blockquote>
   </details>

55. **Which of the following is not a standard synchronous communication protocol?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) SDLC  
   B) PAS  
   C) SLIP  
   D) SMTP

   answer: B — PAS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) PAS।** SDLC, SLIP ও SMTP আসল protocol-এর নাম, PAS কোনো standard protocol-এর নাম নয়।

   **আগে বেসিকটা বুঝি**

   - **Standard protocol:** যোগাযোগের এমন নিয়ম, যা লিখিতভাবে প্রকাশিত এবং সবাই একইভাবে মানে।
   - **Synchronous communication:** sender আর receiver-এর ঘড়ি (clock) মেলানো থাকে, তাই bit-এর লম্বা সারি একটানা পাঠানো যায়। প্রতিটি character-এর সঙ্গে start ও stop bit লাগে না।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে "not" আছে, অর্থাৎ দলছুট নামটি খুঁজতে হবে।

   - ধাপ ১: **SDLC**-র S মানেই Synchronous। IBM mainframe-এর network-এ চলত। বাদ।
   - ধাপ ২: **SLIP** serial line-এ IP চালাত, **SMTP** আজও email পাঠায়। দুটিই বাস্তব protocol। বাদ।
   - ধাপ ৩: রইল **PAS**। এই নামে কোনো প্রচলিত communication protocol নেই, তাই এটিই উত্তর।

   SLIP আর SMTP আসলে synchronous শ্রেণির protocol নয়। প্রশ্নটি এখানে একটু দুর্বল, তবে "protocol-ই নয়" এমন নাম একটিই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) SDLC (Synchronous Data Link Control) data link layer-এর synchronous protocol।
   - (C) SLIP (Serial Line Internet Protocol) শুধু IP packet-এর শেষ চিহ্নিত করে, ভুল ধরার ব্যবস্থা নেই।
   - (D) SMTP (Simple Mail Transfer Protocol) application layer-এর mail পাঠানোর protocol।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Synchronous | Asynchronous |
   |---|---|---|
   | একসঙ্গে যায় | পুরো frame | একটি character |
   | Start/stop bit | নেই | আছে |
   | গতি | বেশি | কম |
   | উদাহরণ | SDLC, HDLC, BSC | keyboard, পুরোনো serial port |

   - SDLC IBM-এর, HDLC ISO-র; HDLC তৈরি SDLC থেকে।
   - SLIP-এর পরে এসেছে PPP, যাতে error check ও authentication আছে।

   </blockquote>
   </details>

56. **Which of the following medium is used for broadband local networks?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) UTP

   answer: A — Coaxial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Coaxial।** পুরোনো broadband LAN তৈরি হতো cable TV-র মতো coaxial তার দিয়ে, কারণ এক তারে অনেক channel চালানো যায়।

   **আগে বেসিকটা বুঝি**

   - **Medium:** signal যার ভেতর দিয়ে যায়, যেমন তার।
   - **Local network (LAN):** একটি ভবন বা campus-এর ভেতরের network।
   - **Broadband (এখানে):** একটি তারকে frequency দিয়ে অনেক channel-এ ভাগ করা। এক channel-এ data, আরেকটিতে voice, আরেকটিতে video। আজকাল "দ্রুত internet" অর্থেও broadband বলা হয়, কিন্তু এই প্রশ্নে অর্থটি আলাদা।

   ![Baseband cable-এ একটি signal আর broadband coaxial cable-এ data, voice, video তিনটি channel](images/computer-networks-baseband-broadband-0145.svg)
   *Broadband cable-এর ভেতরের তিনটি channel খেয়াল করুন।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অনেক channel রাখতে হলে তারের bandwidth অনেক বেশি হতে হবে।
   - ধাপ ২: Coaxial তারের ধাতব জাল বাইরের গোলমাল আটকায়, আর তারটি উঁচু frequency-ও ভালো বহন করে।
   - ধাপ ৩: তাই broadband Ethernet **10BROAD36** 75 ohm coaxial cable বেছে নেয়। উত্তর **Coaxial**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Optic fiber-এর ক্ষমতা আরও বেশি, তাই দ্বিধা হতে পারে। কিন্তু broadband LAN-এর মূল standard ও বইয়ের সংজ্ঞা coaxial নিয়েই।
   - (C) CATV হলো cable TV ব্যবস্থার নাম, medium-এর নাম নয়। এর ভেতরেও coaxial তার চলে।
   - (D) UTP দিয়ে সাধারণ Ethernet LAN হয়, সেটি baseband: এক সময়ে একটিই signal।

   **পরীক্ষার জন্য মনে রাখুন**

   - নাম থেকেই চেনা যায়: 10**BASE**-T = baseband, 10**BROAD**36 = broadband।
   - 10BROAD36 সর্বোচ্চ 3600 m, 10BASE5 সর্বোচ্চ 500 m যায়।
   - Broadband-এ channel ভাগ হয় FDM দিয়ে।
   - Coaxial-এর connector: পুরোনো Ethernet-এ BNC, cable TV-তে F-type।
   - UTP-র connector: RJ-45।

   </blockquote>
   </details>

57. **Which of the following is an example of a client server model?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) TELNET  
   B) FTP  
   C) DNS  
   D) All

   answer: D — All  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) All।** TELNET, FTP আর DNS, তিনটিতেই একজন চায় আর একজন দেয়। এটাই client-server model।

   **আগে বেসিকটা বুঝি**

   - **Client:** যে program সেবা চায়।
   - **Server:** যে program সবসময় চালু থেকে অপেক্ষা করে, আর চাইলে সেবা দেয়।
   - **Port:** একই computer-এ অনেক server program থাকতে পারে। কোনটির কাছে যাবেন, তা বোঝায় port নম্বর।

   দোকানের মতো ভাবুন: আপনি (client) পণ্য চান, দোকানদার (server) দেন।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটিতে "কে চায়, কে দেয়" প্রশ্নটি করি:

   | Service | Client কী চায় | Server কী দেয় | Port |
   |---|---|---|---|
   | TELNET | দূরের computer-এ login | command চালানোর সুযোগ | 23 |
   | FTP | file নামাতে বা রাখতে | file | 21 (control), 20 (data) |
   | DNS | "google.com-এর IP কত?" | IP address | 53 |

   - ধাপ ১: তিনটিতেই আলাদা client আর server আছে।
   - ধাপ ২: তাই A, B, C তিনটিই সঠিক উদাহরণ।
   - ধাপ ৩: সব কটিকে একসঙ্গে ধরে **All**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) TELNET সঠিক উদাহরণ, কিন্তু একমাত্র নয়।
   - (B) FTP-ও সঠিক, কিন্তু একা একে বাছলে বাকি দুটি বাদ পড়ে।
   - (C) DNS-ও তাই: নিজে ঠিক, উত্তর হিসেবে অসম্পূর্ণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - আরও উদাহরণ: web (HTTP 80, HTTPS 443), email (SMTP 25)।
   - বিপরীত ধারণা **peer-to-peer (P2P)**: প্রতিটি computer একই সঙ্গে client ও server। যেমন BitTorrent।
   - Client-server-এর দুর্বলতা: server বন্ধ হলে সেবা বন্ধ।
   - TELNET সব কিছু, এমনকি password-ও, সাধারণ লেখা হিসেবে পাঠায়। তাই এখন তার জায়গায় SSH (port 22) ব্যবহার হয়।

   </blockquote>
   </details>

58. **In client server system what does the client program?** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 258 (ET: N/A)]*  
   a. Share data with other computer  
   b. Serve information to others computer  
   c. control others connected computers  
   d. Asked for information

   answer: d — Asked for information  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Asked for information।** Client-এর কাজ হলো তথ্য বা সেবা চাওয়া।

   **আগে বেসিকটা বুঝি**

   Client-server system-এ দুটি পক্ষ:

   - **Client:** যে চায়। যেমন আপনার phone-এর browser।
   - **Server:** যে দেয়। যেমন যে computer-এ website-টি রাখা আছে।

   Restaurant-এ আপনি client: খাবার চান। রান্নাঘর server: খাবার দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   আপনি browser-এ একটি website খুললেন। কী ঘটে দেখি:

   - ধাপ ১: Browser web server-কে বলে, "এই page-টি দাও।" এটি **request**।
   - ধাপ ২: Server page খুঁজে পাঠায়। এটি **response**।
   - ধাপ ৩: Browser page-টি দেখায়।

   কথা শুরু করে client, আর তার কাজ চাওয়া। তাই উত্তর **Asked for information**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) অন্যদের সঙ্গে data share করার কাজ মূলত server-এর। সব data তার কাছেই জমা থাকে।
   - (b) Serve information মানে তথ্য দেওয়া। Serve থেকেই server শব্দটি এসেছে, তাই এটি server-এর কাজ।
   - (c) Client অন্য computer নিয়ন্ত্রণ করে না। সে শুধু নিজের অনুরোধ পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Client request করে, server response দেয়। শুরুটা সবসময় client-এর।
   - একটি server একসঙ্গে অনেক client-কে সেবা দিতে পারে।
   - Thin client: প্রায় সব কাজ server-এ হয়। Thick (fat) client: বেশির ভাগ কাজ নিজেই করে।
   - Two-tier = client + database server। Three-tier = client + application server + database server।
   - Peer-to-peer-এ আলাদা server নেই, সবাই চায় আবার সবাই দেয়।

   </blockquote>
   </details>

59. **Typical data transfer rates in LAN are of the order of-** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) Bits per sec  
   B) Kilobits per sec  
   C) Megabits per sec  
   D) None of them

   answer: C — Megabits per sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Megabits per sec।** LAN-এর গতি সাধারণত 10, 100 বা 1000 Mbps, অর্থাৎ megabit-এর হিসাবে।

   **আগে বেসিকটা বুঝি**

   - **LAN (Local Area Network):** একটি ঘর, অফিস বা campus-এর ভেতরের network।
   - **Data transfer rate:** সেকেন্ডে কত bit যায়।
   - **"Of the order of":** মোটামুটি কোন মাপের মধ্যে পড়ে। যেমন মানুষের ওজন "kilogram"-এর মাপে, "ton"-এর নয়।

   | একক | কত bit প্রতি সেকেন্ডে |
   |---|---|
   | 1 bps | 1 |
   | 1 kbps | 1,000 |
   | 1 Mbps | 1,000,000 (10 লাখ) |
   | 1 Gbps | 1,000,000,000 (100 কোটি) |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: LAN-এর পরিচিত standard-গুলো দেখি। Token Ring: 4 ও 16 Mbps। Ethernet: 10 Mbps। Fast Ethernet: 100 Mbps। Gigabit Ethernet: 1000 Mbps।
   - ধাপ ২: সবগুলোই Mbps-এ লেখা।
   - ধাপ ৩: তাই LAN-এর গতি **megabits per sec** মাপের।

   LAN দ্রুত হয়, কারণ দূরত্ব কম। ছোট তারে signal কম দুর্বল হয়, তাই দ্রুত পাঠানো যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Bits per sec: এই গতিতে একটি ছোট ছবি যেতেও দিন পার হবে। LAN-এর চেয়ে লাখ লাখ গুণ ধীর।
   - (B) Kilobits per sec: এটি পুরোনো dial-up modem-এর মাপ (সর্বোচ্চ 56 kbps)।
   - (D) None of them: সঠিক মাপটি (C)-তে আছে, তাই এটি খাটে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - 10BASE-T = 10 Mbps, 100BASE-TX = 100 Mbps, 1000BASE-T = 1 Gbps, 10GBASE-T = 10 Gbps।
   - Ethernet-এর standard IEEE 802.3, Token Ring-এর 802.5।
   - LAN: দূরত্ব কম, গতি বেশি, ভুল কম, মালিক নিজে। WAN: দূরত্ব বেশি, সাধারণত গতি কম, line ভাড়া নিতে হয়।
   - 100 Mbps = 100 ÷ 8 = 12.5 MB/s।

   </blockquote>
   </details>

60. **What type of architecture does Skype use while conversation?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 486]*  
   A) Client Server Architecture  
   B) Peer to Peer Architecture  
   C) Service oriented architecture  
   D) MVC architecture

   answer: B — Peer to Peer Architecture  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Peer to Peer Architecture।** Skype-এর মূল নকশায় কথার data সাধারণত দুই জনের computer-এর মধ্যে সরাসরি যেত, মাঝখানের কোনো কেন্দ্রীয় server হয়ে নয়।

   **আগে বেসিকটা বুঝি**

   - **Architecture:** program-এর অংশগুলো কীভাবে সাজানো, কে কার সঙ্গে কথা বলে।
   - **Client-server:** সবাই একটি কেন্দ্রীয় server-এর মাধ্যমে কাজ করে।
   - **Peer-to-peer (P2P):** প্রতিটি computer (peer) সমান। একজন আরেকজনের সঙ্গে সরাসরি data দেয়-নেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Skype-এ ঢোকার সময় (login) একটি কেন্দ্রীয় server লাগত।
   - ধাপ ২: বন্ধুকে খুঁজে পেতে সাহায্য করত **supernode**। এরা ভালো internet-ওয়ালা কিছু সাধারণ user-এরই computer।
   - ধাপ ৩: খুঁজে পাওয়ার পর কথা চলত দুই computer-এর মধ্যে সরাসরি।
   - ধাপ ৪: প্রশ্নে আছে "while conversation", অর্থাৎ কথা বলার সময়। তাই **Peer to Peer**।

   প্রশ্নটি 2015 সালের। পরে Microsoft ধাপে ধাপে Skype-কে cloud server-এ নিয়ে যায়; P2P ব্যবস্থা 2017 সালের দিকে বন্ধ হয়। আর 5 মে 2025-এ Skype-ই বন্ধ হয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Client Server: শুধু login-এর মতো কাজে লাগত, কথার data-তে নয়।
   - (C) Service oriented architecture (SOA): বড় software-কে ছোট ছোট service-এ ভাগ করে বানানোর ধরন।
   - (D) MVC (Model-View-Controller): program-এর data, পর্দা আর নিয়ন্ত্রণের code আলাদা রাখার নিয়ম।

   **পরীক্ষার জন্য মনে রাখুন**

   - P2P-র উদাহরণ: BitTorrent, পুরোনো Skype, Bitcoin।
   - Client-server-এর উদাহরণ: web, email, FTP, DNS।
   - P2P-র সুবিধা: একটি যন্ত্র বন্ধ হলেও বাকিরা চলে। অসুবিধা: নিয়ন্ত্রণ ও নিরাপত্তা কঠিন।
   - Login কেন্দ্রীয় আর কথা সরাসরি, তাই বইয়ে পুরোনো Skype-কে hybrid P2P-ও বলা হয়।

   </blockquote>
   </details>

61. **Which approach is used in the client server model of the cluster?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1053]*  
   A) Load configuration  
   B) FIFO  
   C) LIFO  
   D) Round robin

   answer: D — Round robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Round robin।** Client-দের request একটির পর একটি server-কে পালা করে দেওয়া হয়। এই পালা করে দেওয়াই round robin।

   **আগে বেসিকটা বুঝি**

   - **Cluster:** কয়েকটি server মিলে একটি দল। বাইরে থেকে মনে হয় একটিই server।
   - **Load:** কাজের চাপ, অর্থাৎ কতগুলো request আসছে।
   - **Load balancer:** দলের সামনে দাঁড়ানো যন্ত্র বা program, যে ঠিক করে কোন request কোন server-এ যাবে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরি cluster-এ তিনটি server A, B, C। একে একে 6টি request এলো।

   ![Load balancer 1 থেকে 6 নম্বর request পালা করে Server A, B, C-কে দিচ্ছে](images/computer-networks-round-robin-cluster-0158.svg)
   *প্রতিটি server-এর পাশে তার পাওয়া request-এর নম্বর দেখুন।*

   - ধাপ ১: Request 1 পায় A, 2 পায় B, 3 পায় C।
   - ধাপ ২: তালিকা শেষ, তাই আবার শুরু থেকে: 4 পায় A, 5 পায় B, 6 পায় C।
   - ধাপ ৩: প্রত্যেকে 2টি করে পেল। কারও উপর বেশি চাপ পড়ল না। এই নিয়মই **round robin**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Load configuration নামে request ভাগ করার কোনো পরিচিত নিয়ম নেই। Load balancing-এর মতো শোনায় বলে ফাঁদ।
   - (B) FIFO (First In First Out) বলে কে আগে সেবা পাবে, কোন server দেবে তা বলে না। এটি queue-এর নিয়ম।
   - (C) LIFO (Last In First Out) stack-এর নিয়ম: শেষে এলে আগে। এতে আগের request আটকে থাকবে।

   **পরীক্ষার জন্য মনে রাখুন**

   | পদ্ধতি | কীভাবে ভাগ করে |
   |---|---|
   | Round robin | পালা করে |
   | Weighted round robin | শক্তিশালী server বেশি পালা পায় |
   | Least connections | যার হাতে কাজ সবচেয়ে কম, সে পায় |
   | IP hash | একই client সবসময় একই server পায় |

   - সব server সমান শক্তিশালী হলে round robin সবচেয়ে ভালো চলে।
   - CPU scheduling-এও round robin আছে। সেখানে প্রতিটি process পালা করে একটু সময় পায়, যার নাম time quantum।

   </blockquote>
   </details>

62. **Which type of internet connection might be compared to a regular telephone call in terms of its duration?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 486]*  
   (a) Baseband  
   (b) Broadband  
   (c) Dial up  
   (d) Satellite

   answer: c — Dial up  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Dial up।** ফোন call-এর মতোই dial-up সংযোগ dial করে শুরু হয়, আর কেটে দিলেই শেষ।

   **আগে বেসিকটা বুঝি**

   - **Dial-up:** সাধারণ telephone লাইন দিয়ে internet। Computer সত্যিই একটি ফোন নম্বরে dial করে।
   - **Modem:** computer-এর digital data-কে শব্দের মতো analog signal বানায়, যাতে ফোনের লাইনে যেতে পারে; অন্য মাথায় আবার digital করে।
   - **ISP (Internet Service Provider):** যে কোম্পানি internet দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   ফোন call আর dial-up পাশাপাশি রাখি:

   | | ফোন call | Dial-up |
   |---|---|---|
   | শুরু | নম্বর dial | modem ISP-র নম্বর dial করে |
   | চলাকালে | লাইন ব্যস্ত | লাইন ব্যস্ত, ফোনে কথা বলা যায় না |
   | শেষ | কেটে দিলে | disconnect করলে |

   - ধাপ ১: প্রশ্নের মূল কথা "duration", অর্থাৎ সংযোগ কতক্ষণ থাকে।
   - ধাপ ২: দুটিতেই শুরু আর শেষ আছে, যতক্ষণ দরকার ততক্ষণ চলে।
   - ধাপ ৩: তাই উত্তর **Dial up**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Baseband কোনো internet সংযোগ নয়। এটি তারে signal পাঠানোর ধরন, যেখানে পুরো তারে একটিই signal।
   - (b) Broadband (DSL, cable, fiber) সবসময় চালু থাকে, প্রতিবার dial করতে হয় না।
   - (d) Satellite internet-ও dish বসালে চালুই থাকে, call-এর মতো শুরু-শেষ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Dial-up-এর সর্বোচ্চ গতি **56 kbps**; বাস্তবে 40 থেকে 50 kbps।
   - Modem = **Mo**dulator + **Dem**odulator।
   - Dial-up চলে PSTN দিয়ে, যা circuit switched: কথা শেষ না হওয়া পর্যন্ত পথটি শুধু আপনার।
   - DSL-ও ফোনের তার ব্যবহার করে, কিন্তু আলাদা frequency-তে। তাই একসঙ্গে কথা ও internet দুটিই চলে।

   </blockquote>
   </details>

63. **An administrator would like to monitor the network to evaluate which employees are using an excessive amount of bandwidth on peer to peer sharing services. Which of the following monitoring techniques would be best?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. Stateful packet inspection  
   b. Load balancing  
   c. Packet sniffing  
   d. Throughput testing

   answer: c — Packet sniffing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Packet sniffing।** Network দিয়ে যাওয়া packet ধরে দেখলে বোঝা যায় কোন computer কোন program-এ কত bandwidth খরচ করছে।

   **আগে বেসিকটা বুঝি**

   - **Bandwidth:** সংযোগটি সেকেন্ডে কত data নিতে পারে। একজন বেশি নিলে বাকিরা কম পায়।
   - **Peer-to-peer (P2P) service:** user-রা একে অপরের কাছ থেকে সরাসরি file নেয়, যেমন BitTorrent। এতে প্রচুর bandwidth যায়।
   - **Packet:** network-এ data ছোট ছোট টুকরা হয়ে চলে। প্রতিটিতে লেখা থাকে কে পাঠাচ্ছে, কাকে, কোন port-এ।
   - **Packet sniffing:** চলন্ত packet-এর copy ধরে তা পরীক্ষা করা। যেমন Wireshark দিয়ে।

   **এবার প্রশ্নটা সমাধান করি**

   ![Switch-এর সব packet-এর copy যাচ্ছে packet sniffer-এ; PC 2-এর BitTorrent-এর মোটা লাইন ধরা পড়ছে](images/computer-networks-mirror-port-sniffer-0160.svg)
   *মোটা লাল লাইনটি দেখুন: PC 2 একাই অনেক data টানছে, sniffer তা দেখতে পায়।*

   - ধাপ ১: Admin switch-এর একটি port-কে **mirror port** বানান। সেখানে অন্য port-এর সব packet-এর copy আসে।
   - ধাপ ২: Sniffer প্রতিটি packet-এর source address, port আর আকার দেখে।
   - ধাপ ৩: যোগ করলে বেরিয়ে আসে: PC 2 এত MB নিয়েছে, আর তা BitTorrent-এ।
   - ধাপ ৪: অর্থাৎ **কে** আর **কী কাজে**, দুটির উত্তরই মেলে। এটি পারে **packet sniffing**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Stateful packet inspection হলো firewall-এর কাজ: চলমান connection মনে রেখে packet ঢুকতে দেবে না আটকাবে ঠিক করে। ব্যবহারের হিসাব দেওয়া এর উদ্দেশ্য নয়।
   - (b) Load balancing কাজ কয়েকটি server বা লাইনে ভাগ করে দেয়। কে বেশি ব্যবহার করছে তা খোঁজে না।
   - (d) Throughput testing মাপে লাইনটি মোট কত দ্রুত। কোন user দায়ী তা জানায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - পরিচিত sniffer: Wireshark, tcpdump।
   - অন্যের packet ধরতে network card-কে **promiscuous mode**-এ চালাতে হয়।
   - Switch packet শুধু প্রাপকের port-এ পাঠায়, তাই সেখানে mirror port (SPAN) লাগে।
   - খারাপ লোকও sniffing করে password চুরি করতে পারে। বাঁচার উপায় encryption: HTTPS, SSH, VPN।

   </blockquote>
   </details>

64. **Rules used to establish & maintain communication is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Dialogue  
   b. Protocol  
   c. Agenda  
   d. Constraint

   answer: b — Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Protocol।** যোগাযোগ শুরু করা আর চালিয়ে যাওয়ার নিয়মগুলোকে একসঙ্গে protocol বলে।

   **আগে বেসিকটা বুঝি**

   ফোনে কথা বলার অলিখিত নিয়ম আছে: আগে "হ্যালো", তারপর পরিচয়, একজন বললে অন্যজন শোনে, শেষে বিদায়। নিয়ম না মানলে কথা বোঝা যায় না।

   Computer-এরও এমন নিয়ম লাগে: কে আগে শুরু করবে, data কোন ছকে সাজানো থাকবে, ভুল হলে কী হবে, কীভাবে শেষ হবে। এই নিয়মগুলোর নাম **protocol**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "rules" (নিয়ম) আর "communication" (যোগাযোগ)।
   - ধাপ ২: TCP-র উদাহরণ দেখুন। **Establish:** আগে তিনবার বার্তা দেওয়া-নেওয়া করে সংযোগ গড়ে (three-way handshake)। **Maintain:** কোনো packet হারালে আবার পাঠায়।
   - ধাপ ৩: দুটি কাজই হয় ঠিক করা নিয়মে। সেই নিয়মের নাম **Protocol**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Dialogue মানে কথোপকথন নিজেই, কথোপকথনের নিয়ম নয়।
   - (c) Agenda মানে সভার আলোচ্য বিষয়ের তালিকা।
   - (d) Constraint মানে সীমাবদ্ধতা। যেমন database-এ "এই column খালি রাখা যাবে না"।

   **পরীক্ষার জন্য মনে রাখুন**

   Protocol-এর তিনটি মূল উপাদান:

   | উপাদান | মানে | উদাহরণ |
   |---|---|---|
   | Syntax | data-র গঠন | প্রথম 8 bit sender-এর address |
   | Semantics | প্রতিটি অংশের অর্থ ও করণীয় | এই মান এলে কী করতে হবে |
   | Timing | কখন ও কত দ্রুত পাঠাবে | receiver ধীর হলে ধীরে পাঠানো |

   - অনেকগুলো protocol একসঙ্গে কাজ করলে protocol suite বা stack বলে, যেমন TCP/IP।
   - Standard বানায় এমন সংস্থা: IETF (internet), IEEE (LAN), ISO, ITU-T (telecom)।

   </blockquote>
   </details>

65. **Which of the following does not require a computer for transmission?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. E-mail  
   b. Fax  
   c. Webiner  
   d. Video conferencing

**Starlink একটি-** *[Rural Power Company Limited (RPCL) Sub-Assistant Engineer 25.04.2025 BTBX 45 (ET: BUET)]*
   ক. কম্পিউটার
   খ. সফটওয়্যার
   গ. স্যাটেলাইট
   ঘ. ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান

   answer: ঘ — ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান।** Starlink টাকার বিনিময়ে মানুষকে internet দেয়, আর তা দেয় satellite দিয়ে।

   **আগে বেসিকটা বুঝি**

   - **ISP (Internet Service Provider):** ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান। সাধারণ ISP বাসায় fiber বা তার টেনে internet দেয়।
   - **Starlink:** মার্কিন মহাকাশ কোম্পানি **SpaceX**-এর internet সেবা। এরা তার না টেনে আকাশের satellite ব্যবহার করে।
   - **LEO (Low Earth Orbit):** পৃথিবীর কাছের কক্ষপথ। Starlink-এর satellite থাকে প্রায় 550 km উঁচুতে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: গ্রাহক ছাদে একটি ছোট dish বসান।
   - ধাপ ২: Dish মাথার উপরের satellite-এ signal পাঠায়, satellite তা মাটির একটি gateway station-এ পৌঁছায়। Gateway মূল internet-এর সঙ্গে যুক্ত।
   - ধাপ ৩: Satellite এখানে শুধু পথ। গ্রাহক যা কেনেন তা হলো internet সেবা।
   - ধাপ ৪: তাই Starlink-এর সঠিক পরিচয় **ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান**।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) কম্পিউটার: Starlink কোনো computer নয়, computer-এ internet এনে দেয়।
   - (খ) সফটওয়্যার: এর mobile app আছে, কিন্তু Starlink নিজে software নয়।
   - (গ) স্যাটেলাইট: সবচেয়ে বড় ফাঁদ। Starlink "একটি satellite" নয়, হাজার হাজার ছোট satellite-এর দল (constellation) ব্যবহার করে সেবা দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | তথ্য |
   |---|---|
   | মালিক | SpaceX (প্রতিষ্ঠাতা Elon Musk) |
   | প্রথম 60টি satellite উৎক্ষেপণ | মে 2019 |
   | কক্ষপথ | LEO, প্রায় 550 km |
   | বাংলাদেশে BTRC-র licence | 29 এপ্রিল 2025 (10 বছরের NGSO licence) |
   | বাংলাদেশে সেবা চালু | 20 মে 2025 |
   | শুরুর package | Residence মাসে 6,000 টাকা, Residence Lite মাসে 4,200 টাকা |

   - NGSO = Non-Geostationary Satellite Orbit, অর্থাৎ satellite আকাশে এক জায়গায় স্থির থাকে না।
   - কাছে থাকায় LEO-তে delay কম। GEO satellite থাকে 35,786 km উঁচুতে, delay অনেক বেশি।
   - Bangladesh Satellite-1 (আগের নাম Bangabandhu Satellite-1) একটি GEO satellite।

   </blockquote>
   </details>

   answer: b — Fax  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Fax।** Fax machine নিজেই একটি সম্পূর্ণ যন্ত্র। টেলিফোন লাইন থাকলেই সে কাগজের copy পাঠাতে পারে, আলাদা computer লাগে না।

   (এই উত্তরটি "Which of the following does not require a computer for transmission?" প্রশ্নের। ছাপায় মাঝখানে Starlink-এর প্রশ্নটি ঢুকে গেছে।)

   **আগে বেসিকটা বুঝি**

   **Fax (facsimile)** মানে হুবহু নকল। একটি fax machine-এর ভেতরে তিনটি যন্ত্র একসঙ্গে থাকে:

   - **Scanner:** কাগজের লেখা ও ছবি পড়ে।
   - **Modem:** সেই ছবিকে শব্দের মতো signal বানায়, যা ফোনের লাইনে যেতে পারে।
   - **Printer:** অন্য প্রান্তে আবার কাগজে ছাপে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি কাগজ ঢুকিয়ে অপর পক্ষের fax নম্বরে dial করেন।
   - ধাপ ২: আপনার machine কাগজ scan করে signal বানিয়ে টেলিফোন লাইনে পাঠায়।
   - ধাপ ৩: ওপারের machine signal থেকে ছবি বানিয়ে ছেপে দেয়।
   - ধাপ ৪: পুরো পথে কোথাও আলাদা computer নেই। তাই উত্তর **Fax**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) E-mail লিখতে, পাঠাতে ও পড়তে computer বা smartphone এবং internet লাগে। Mail জমাও থাকে server computer-এ।
   - (c) Webiner (সঠিক বানান webinar) হলো internet-এর seminar: web + seminar। এতে যোগ দিতে computer বা একই ধরনের যন্ত্র লাগে।
   - (d) Video conferencing-এ ছবি আর শব্দ নিয়ে, ছোট করে, internet-এ পাঠাতে computer-জাতীয় যন্ত্র লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Fax চলে **PSTN** অর্থাৎ সাধারণ টেলিফোন network দিয়ে।
   - অফিসের সাধারণ fax হলো **Group 3**, গতি সাধারণত 14.4 kbps পর্যন্ত; এক পাতা যেতে প্রায় 6 থেকে 15 সেকেন্ড।
   - Fax-এর standard: ITU-T T.4 (ছবি ছোট করা) ও T.30 (call-এর নিয়ম)।
   - Computer থেকেও fax পাঠানো যায়, তবে তা বাধ্যতামূলক নয়। প্রশ্নে "require" শব্দটিই আসল।

   </blockquote>
   </details>

66. **Answer the following short questions: 5*2=10 \*\*(Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025) \*\*** *[BTBX 242]*  
   a. What is API?  
   b. What is the port number of DNS?  
   c. Why is NAND called a universal gate?  
   d. What is the private IP address range for Class B? e. Which protocol is used to send mail?

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: ছাপানো অপশনগুলোর কোনোটি নয়।** এটি আসলে MCQ নয়, পাঁচটি ছোট লিখিত প্রশ্ন। a থেকে e হলো আলাদা আলাদা প্রশ্ন, তাই প্রতিটির উত্তর নিচে দেওয়া হলো।

   **আগে বেসিকটা বুঝি**

   | প্রশ্ন | এক কথায় উত্তর |
   |---|---|
   | a. API কী | দুই program-এর কথা বলার নির্দিষ্ট পথ |
   | b. DNS-এর port | 53 |
   | c. NAND কেন universal gate | শুধু NAND দিয়েই NOT, AND, OR বানানো যায় |
   | d. Class B-র private range | 172.16.0.0 থেকে 172.31.255.255 |
   | e. Mail পাঠানোর protocol | SMTP |

   **এবার প্রশ্নটা সমাধান করি**

   **a. What is API?** API মানে **Application Programming Interface**। এটি কিছু নিয়ম ও function-এর সংগ্রহ, যা দিয়ে এক program আরেক program-এর কাছে data বা কাজ চায়। যেমন আবহাওয়ার app অন্য একটি service-এর API ডেকে আজকের তাপমাত্রা আনে। সেই service ভেতরে কীভাবে কাজ করে, তা app-এর জানতে হয় না।

   **b. DNS-এর port নম্বর?** DNS (Domain Name System) website-এর নাম থেকে IP address বের করে। এর port **53**। সাধারণ খোঁজে UDP, আর বড় উত্তর বা zone transfer-এ TCP ব্যবহার হয়।

   **c. NAND কেন universal gate?** NAND মানে AND করে ফলটি উল্টে দেওয়া। যেকোনো digital circuit NOT, AND ও OR দিয়ে বানানো যায়। আর এই তিনটিই শুধু NAND দিয়ে হয়:

   - **NOT:** দুই input-এ একই A দিন। (A·A)' = A'।
   - **AND:** A ও B-র NAND-এর পরে আরেকটি NAND দিয়ে উল্টে দিন। ((AB)')' = AB।
   - **OR:** আগে A আর B-কে আলাদা করে উল্টান, তারপর NAND করুন। (A'·B')' = A + B।

   **d. Class B-র private IP range?** **172.16.0.0 থেকে 172.31.255.255**, সংক্ষেপে 172.16.0.0/12 (RFC 1918)। এই address শুধু ভেতরের network-এ চলে, internet-এ নয়।

   **e. Mail পাঠানোর protocol?** **SMTP (Simple Mail Transfer Protocol)**, port 25। ব্যবহারকারীর mail program থেকে server-এ জমা দিতে port 587।

   **বাকি অপশনগুলো কেন ভুল**

   এখানে a, b, c, d কোনো option নয়, তাই ভুল-ঠিক বিচারের সুযোগ নেই। পাঁচটিরই উত্তর লিখতে হতো, প্রতিটিতে 2 নম্বর (5 × 2 = 10)।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | Private range | CIDR |
   |---|---|---|
   | A | 10.0.0.0 - 10.255.255.255 | /8 |
   | B | 172.16.0.0 - 172.31.255.255 | /12 |
   | C | 192.168.0.0 - 192.168.255.255 | /16 |

   - NOR-ও universal gate। AND, OR, NOT একা universal নয়।
   - Mail আনার protocol: POP3 (110), IMAP (143)।
   - অন্য port: HTTP 80, HTTPS 443, SSH 22, Telnet 23, FTP 20/21।

   </blockquote>
   </details>

67. **Which protocol is used to find the MAC address from a given IP address?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. DHCP  
   B. ARP  
   C. DNS  
   D. RARP

   answer: B — ARP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) ARP।** IP address জানা আছে, MAC address জানা নেই; এই অজানাটি খুঁজে দেয় ARP।

   **আগে বেসিকটা বুঝি**

   প্রতিটি যন্ত্রের দুটি ঠিকানা থাকে:

   | | IP address | MAC address |
   |---|---|---|
   | কেমন | network বদলালে বদলায় | network card-এ কারখানা থেকে দেওয়া |
   | উদাহরণ | 192.168.1.20 | AA:BB:CC:11:22:33 |
   | কীসের মতো | বাসার ঠিকানা | মানুষের NID নম্বর |
   | আকার | 32 bit (IPv4) | 48 bit |

   একই LAN-এর ভেতরে data আসলে পৌঁছায় **MAC address** দেখে। তাই শুধু IP জানলে চলে না।

   **ARP** = Address Resolution Protocol। Resolution মানে এখানে খুঁজে বের করা।

   **এবার প্রশ্নটা সমাধান করি**

   PC A (192.168.1.10) data পাঠাবে 192.168.1.20-কে।

   ![ARP request সবার কাছে broadcast হচ্ছে, শুধু 192.168.1.20 নিজের MAC জানিয়ে unicast reply দিচ্ছে](images/computer-networks-arp-request-reply-0165.svg)
   *উপরে প্রশ্নটি সবাই শোনে, নিচে উত্তর দেয় শুধু একজন।*

   - ধাপ ১: A পুরো LAN-এ জিজ্ঞেস করে, "192.168.1.20 কার?" এটি **broadcast**, অর্থাৎ সবার কাছে যায়।
   - ধাপ ২: যার IP সেটি, শুধু সে উত্তর দেয়, "আমার, আর আমার MAC এই।" এটি **unicast**, শুধু A-র কাছে যায়।
   - ধাপ ৩: A উত্তরটি **ARP cache**-এ লিখে রাখে, যাতে বারবার জিজ্ঞেস করতে না হয়।

   IP থেকে MAC, এই কাজটিই **ARP**-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) DHCP নতুন যন্ত্রকে IP address দেয়, MAC খোঁজে না।
   - (C) DNS নাম থেকে IP বের করে, যেমন google.com থেকে তার IP।
   - (D) RARP ঠিক উল্টো: MAC থেকে IP। শুরুর R মানে Reverse। এটি এখন অচল, তার জায়গায় BOOTP ও পরে DHCP এসেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ARP: IP থেকে MAC। RARP: MAC থেকে IP। DNS: নাম থেকে IP।
   - ARP request = broadcast (FF:FF:FF:FF:FF:FF), reply = unicast।
   - নিজের computer-এর ARP table দেখার command: `arp -a`।
   - অন্য network-এ পাঠাতে হলে ARP খোঁজে **default gateway** (router)-এর MAC।
   - ARP উত্তরদাতাকে যাচাই করে না। এই দুর্বলতায় হয় ARP spoofing।
   - IPv6-এ ARP নেই, তার কাজ করে NDP (Neighbor Discovery Protocol)।

   </blockquote>
   </details>

### Network Types & Topology (12)

1. **Which network topology connects all nodes to a central device (such as a switch or hub), where a single cable failure affects only that node?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 783]*  
   (a) Bus Topology  
   (b) Ring Topology  
   (c) Star Topology  
   (d) Mesh Topology

   answer: c — Star Topology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Star Topology।** প্রতিটি computer-এর নিজের আলাদা তার মাঝখানের switch-এ যায়, তাই একটি তার নষ্ট হলে শুধু ওই computer-টি বাদ পড়ে।

   **আগে বেসিকটা বুঝি**

   - **Topology:** network-এর যন্ত্রগুলো কীভাবে তার দিয়ে সাজানো, তার নকশা।
   - **Node:** network-এ যুক্ত একটি যন্ত্র, যেমন computer।
   - **Hub / Switch:** মাঝখানের যন্ত্র, যেখানে সব তার এসে মেলে। একজনের data অন্যজনের কাছে এই যন্ত্র হয়ে যায়।

   **এবার প্রশ্নটা সমাধান করি**

   ![মাঝে switch, চারটি PC; PC 4-এর cable কাটা, তাই শুধু PC 4 বন্ধ, বাকি তিনটি চলছে](images/computer-networks-star-cable-cut-0166.svg)
   *লাল কাটা তারটি দেখুন: ক্ষতি শুধু PC 4-এর।*

   - ধাপ ১: প্রশ্নের প্রথম সূত্র "central device"। মাঝে একটি যন্ত্র আর চারদিকে তার, ছবিতে তারার মতো দেখায়।
   - ধাপ ২: দ্বিতীয় সূত্র "single cable failure affects only that node"। ছবিতে PC 4-এর তার কাটা, কিন্তু PC 1, 2, 3-এর তার আলাদা, তাই তারা চলছে।
   - ধাপ ৩: দুটি সূত্রই মেলে **Star Topology**-র সঙ্গে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Bus: সবাই একটিই মূল তারে (backbone) ঝোলে। সেই তার কাটলে পুরো network বন্ধ।
   - (b) Ring: প্রতিটি যন্ত্র দুই পাশের দুজনের সঙ্গে যুক্ত, গোল হয়ে। এক জায়গায় ছিঁড়লে পুরো চক্র ভেঙে যেতে পারে।
   - (d) Mesh: প্রতিটি যন্ত্র অন্যদের সঙ্গে সরাসরি যুক্ত, মাঝখানে কোনো কেন্দ্র নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Topology | কী নষ্ট হলে সব বন্ধ | n যন্ত্রে link |
   |---|---|---|
   | Bus | backbone তার | 1টি মূল তার |
   | Star | মাঝের hub / switch | n |
   | Ring | যেকোনো একটি link (single ring) | n |
   | Full mesh | একটি link-এ নয় | n(n − 1) ÷ 2 |

   - Star-এর দুর্বলতা: মাঝের যন্ত্রটি নষ্ট হলে সবাই বন্ধ। একে single point of failure বলে।
   - উদাহরণ: 5টি যন্ত্রের full mesh-এ 5 × 4 ÷ 2 = 10টি link।
   - এখনকার অফিসের Ethernet LAN সাধারণত star। কয়েকটি star জুড়লে tree হয়।

   </blockquote>
   </details>

2. **Which one is an example of hybrid network?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. LAN  
   B. RAN  
   C. WAN  
   D. TAN

   answer: C — WAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) WAN।** WAN তৈরি হয় নানা রকম ছোট network আর নানা মাধ্যম জুড়ে, তাই অপশনগুলোর মধ্যে এটিই মিশ্র বা hybrid network।

   **আগে বেসিকটা বুঝি**

   - **Hybrid** মানে মিশ্র, একের বেশি ধরন একসঙ্গে।
   - **Hybrid network:** যেখানে একাধিক ধরনের network, নকশা (topology) বা মাধ্যম মিলে একটি বড় network হয়।
   - **LAN (Local Area Network):** এক ভবন বা campus-এর network।
   - **WAN (Wide Area Network):** শহর বা দেশ জুড়ে ছড়ানো network, যা অনেক LAN-কে যুক্ত করে।

   **এবার প্রশ্নটা সমাধান করি**

   একটি ব্যাংকের কথা ভাবুন, যার শাখা সারা দেশে।

   - ধাপ ১: ঢাকা শাখার LAN star নকশায়, তামার তারে। চট্টগ্রাম শাখায় হয়তো Wi-Fi।
   - ধাপ ২: দুই শাখা যুক্ত fiber দিয়ে, দূরের কোনো শাখা satellite দিয়ে।
   - ধাপ ৩: সব মিলে একটি WAN। ভেতরে নকশা, মাধ্যম, প্রযুক্তি সবই মিশ্র। তাই **WAN** hybrid network-এর উদাহরণ।

   "WAN মানেই hybrid network" এমন কোনো আনুষ্ঠানিক সংজ্ঞা নেই। তবে চারটির মধ্যে মিশ্র হওয়ার কথা সবচেয়ে বেশি WAN-এরই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) LAN সাধারণত এক জায়গায়, এক ধরনের প্রযুক্তিতে (যেমন Ethernet) চলে।
   - (B) RAN বলতে সাধারণত Radio Access Network বোঝায়: mobile phone আর tower-এর মাঝের অংশ। এটি একটি নির্দিষ্ট অংশ, মিশ্র network নয়।
   - (D) TAN (Tiny Area Network) খুব ছোট network, দু-একটি ঘরের কয়েকটি যন্ত্র নিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ছোট থেকে বড়: PAN, LAN, MAN, WAN।
   - সবচেয়ে বড় WAN হলো internet।
   - **Hybrid topology**: দুই বা বেশি নকশা মেশানো, যেমন star-bus বা star-ring।
   - **Hybrid WAN** আজকাল বোঝায় একই WAN-এ একাধিক ধরনের সংযোগ, যেমন MPLS আর internet VPN একসঙ্গে।

   </blockquote>
   </details>

3. **What type of network provides access to the regional service providers and typically span distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) LAN  
   B) MAN  
   C) WAN  
   D) WLAN

   answer: C — WAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) WAN।** 100 mile-এর বেশি দূরত্ব আর সেবাদাতার লাইন, দুটিই WAN-এর পরিচয়।

   **আগে বেসিকটা বুঝি**

   Network-কে দূরত্ব দিয়ে ভাগ করা হয়। সীমাগুলো আনুমানিক, বইভেদে একটু আলাদা:

   | নাম | পুরো নাম | কত দূর | উদাহরণ |
   |---|---|---|---|
   | LAN | Local Area Network | এক ভবন বা campus | অফিসের network |
   | MAN | Metropolitan Area Network | একটি শহর, প্রায় 3 থেকে 30 mile | শহরের cable TV network |
   | WAN | Wide Area Network | বহু শহর, দেশ, পৃথিবী | internet |

   **Service provider** হলো যে কোম্পানি দূরের লাইন বসায় ও ভাড়া দেয়, যেমন telecom কোম্পানি বা ISP।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 100 mile = প্রায় 160 km। ঢাকা থেকে চট্টগ্রামের সরাসরি দূরত্ব মোটামুটি 200 km-এর একটু বেশি। অর্থাৎ এক শহরের সীমা পার।
   - ধাপ ২: এত দূরে কোনো অফিস নিজে তার টানে না, service provider-এর লাইন ভাড়া নেয়। প্রশ্নের "regional service providers" কথাটি এটাই বোঝায়।
   - ধাপ ৩: শহর ছাড়ানো দূরত্ব আর ভাড়া করা লাইন, দুটি মিলে **WAN**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) LAN এক ভবন বা campus-এর ভেতরেই শেষ।
   - (B) MAN একটি শহর ঢাকে, 100 mile-এর অনেক কম।
   - (D) WLAN মানে Wireless LAN, যেমন Wi-Fi। পাল্লা সাধারণত কয়েক দশক meter। নামে W থাকলেও এটি Wide নয়, Wireless।

   **পরীক্ষার জন্য মনে রাখুন**

   - দূরত্বের ক্রম: PAN < LAN < MAN < WAN।
   - LAN-এর মালিক সাধারণত নিজে; WAN-এর লাইন সাধারণত ভাড়া করা।
   - WAN-এর প্রযুক্তি: leased line, MPLS, Frame Relay, satellite।
   - LAN-এর তুলনায় WAN-এ delay বেশি, কারণ পথ লম্বা।

   </blockquote>
   </details>

4. **Which one of the following is a private network based on public network?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)], [NPU PreliAna 488]*  
   (a) Local Area Network  
   (b) Virtual Private Network  
   (c) Storage Area Network  
   (d) Enterprise Private Network

   answer: b — Virtual Private Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Virtual Private Network।** VPN সবার ব্যবহারের internet-এর উপর দিয়েই নিজের জন্য একটি গোপন পথ বানায়।

   **আগে বেসিকটা বুঝি**

   - **Public network:** সবাই ব্যবহার করে, যেমন internet।
   - **Private network:** শুধু নির্দিষ্ট লোক ব্যবহার করে, যেমন অফিসের ভেতরের network।
   - **Encryption:** data-কে এমন সংকেতে বদলানো, যা চাবি ছাড়া পড়া যায় না।
   - **Tunnel:** internet-এর ভেতর দিয়ে দুই প্রান্তের মধ্যে বানানো সুরক্ষিত পথ।

   সাধারণ রাস্তায় কালো কাচের গাড়ির কথা ভাবুন। রাস্তা সবার, কিন্তু গাড়ির ভেতরে কী আছে কেউ দেখতে পায় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি বাসা থেকে অফিসের file খুলতে চান। আলাদা তার টানা অসম্ভব, হাতে আছে শুধু internet।
   - ধাপ ২: VPN চালু করলে আপনার data আগে encrypt হয়, তারপর internet দিয়ে যায়।
   - ধাপ ৩: অফিসের VPN server data খুলে ভেতরের network-এ দেয়। মনে হয় আপনি অফিসেই বসে আছেন।
   - ধাপ ৪: পথটি public, ব্যবহারটি private। তাই "private network based on public network" মানে **VPN**। আলাদা তার নেই, software দিয়ে বানানো, তাই নাম virtual।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Local Area Network নিজের ভবনের নিজের তারে চলে, public network লাগে না।
   - (c) Storage Area Network (SAN) server-এর সঙ্গে storage যন্ত্র যুক্ত করার আলাদা দ্রুত network।
   - (d) Enterprise Private Network কোনো প্রতিষ্ঠানের নিজের বিভিন্ন অফিস যুক্ত করার private network। এর সংজ্ঞায় public network-এর উপর তৈরি হওয়ার কথা নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Remote-access VPN:** একজন ব্যক্তি থেকে অফিস। **Site-to-site VPN:** এক অফিস থেকে আরেক অফিস।
   - VPN-এর protocol: IPsec, SSL/TLS, OpenVPN, L2TP (সঙ্গে IPsec), PPTP (পুরোনো ও দুর্বল)।
   - IPsec কাজ করে network layer-এ।
   - VPN-এর সুবিধা: আলাদা leased line-এর চেয়ে খরচ কম, আবার data গোপন থাকে।

   </blockquote>
   </details>

5. **Extranet allows-** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 NPU PreliAna 485]*  
   A) insiders only  
   B) authorized outsides only  
   C) all outside  
   D) both inside and authentic outsides

   answer: D — both inside and authentic outsides  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) both inside and authentic outsides।** Extranet-এ নিজের কর্মীরা তো ঢোকেনই, অনুমতি পাওয়া বাইরের লোকও ঢুকতে পারেন।

   **আগে বেসিকটা বুঝি**

   তিনটি নাম একসঙ্গে শিখলে গুলাবে না:

   - **Internet:** সবার জন্য খোলা।
   - **Intranet:** একটি প্রতিষ্ঠানের ভেতরের network। শুধু নিজের কর্মীরা ঢোকেন।
   - **Extranet:** intranet-এর একটি অংশ, যা বাছাই করা বাইরের লোকের জন্যও খোলা। যেমন supplier বা business partner।

   ![ভেতরে Intranet, তাকে ঘিরে Extranet, সবচেয়ে বাইরে Internet; কে ঢুকতে পারে তা লেখা](images/computer-networks-intranet-extranet-0170.svg)
   *সবুজ অংশটি দেখুন: কর্মী আর অনুমতি পাওয়া বাইরের লোক, দুই দলই আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   একটি পোশাক কারখানা ভাবুন।

   - ধাপ ১: কারখানার কর্মীরা system-এ কাপড়ের মজুত দেখেন। এরা insider।
   - ধাপ ২: কাপড়ের supplier-কেও login দেওয়া হলো, যাতে তিনি দেখে সময়মতো কাপড় পাঠান। ইনি outsider, কিন্তু অনুমতি পাওয়া।
   - ধাপ ৩: রাস্তার অচেনা কেউ ঢুকতে পারে না।
   - ধাপ ৪: তাহলে ঢোকেন ভেতরের লোক এবং যাচাই করা বাইরের লোক, অর্থাৎ **(D)**। অপশনের "authentic" এখানে authorized অর্থে লেখা।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) insiders only হলো **intranet**।
   - (B) শুধু authorized outsider নয়, প্রতিষ্ঠানের নিজের লোকও extranet ব্যবহার করেন।
   - (C) all outside মানে সবার জন্য খোলা, সেটি **internet**।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Intra** = ভেতরে, **Extra** = বাইরে। Extranet মানে বাইরের দিকে বাড়ানো intranet।
   - নিরাপত্তায় লাগে: login, firewall, encryption, অনেক সময় VPN।
   - সবার অনুমতি সমান নয়: supplier আর customer আলাদা তথ্য দেখেন।
   - ব্যবহার: supplier portal, B2B (business to business) order।

   </blockquote>
   </details>

6. **Distributed Queue Dual Bus is a standard for------** *[Combined Bank Maintenance Engineer 2018 CMPCT 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1026]*  
   A) MAN  
   B) LAN  
   C) WAN  
   D) Wireless LAN

   answer: A — MAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) MAN।** DQDB হলো IEEE 802.6 standard, যা শহরজুড়ে network অর্থাৎ MAN-এর জন্য তৈরি।

   **আগে বেসিকটা বুঝি**

   - **MAN (Metropolitan Area Network):** একটি শহর বা মহানগর জুড়ে ছড়ানো network। LAN-এর চেয়ে বড়, WAN-এর চেয়ে ছোট।
   - **DQDB (Distributed Queue Dual Bus):** নামটি ভেঙে দেখি। **Dual Bus** = দুটি মূল তার। **Queue** = লাইন ধরে অপেক্ষা। **Distributed** = লাইনের হিসাব কোনো এক কেন্দ্রে নয়, সব station মিলে রাখে।
   - **Station:** network-এ যুক্ত প্রতিটি যন্ত্র।

   ![DQDB-র দুটি bus বিপরীত দিকে চলছে, তিনটি station দুটিতেই যুক্ত](images/computer-networks-dqdb-two-buses-0171.svg)
   *দুটি bus-এর তীর উল্টো দিকে, আর প্রতিটি station দুটিতেই লাগানো।*

   **এবার প্রশ্নটা সমাধান করি**

   Station 2 data পাঠাতে চায় Station 3-কে।

   - ধাপ ১: Station 3 আছে ডানে, তাই data যাবে Bus A দিয়ে।
   - ধাপ ২: Station 2 আগে Bus B-তে একটি অনুরোধ পাঠায়। তা বামের Station 1-এর কাছে পৌঁছায়: "আমার একটি খালি জায়গা লাগবে।"
   - ধাপ ৩: Station 1 তখন Bus A-তে একটি খালি slot (data রাখার খোপ) ছেড়ে দেয়।
   - ধাপ ৪: Station 2 সেই খালি slot-এ data বসায়। এভাবে সবাই পালা করে সুযোগ পায়।
   - ধাপ ৫: এই ব্যবস্থা শহরের মতো দূরত্বে চলার জন্য বানানো। তাই এটি **MAN**-এর standard।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) LAN-এর standard হলো Ethernet (802.3) বা Token Ring (802.5)।
   - (C) WAN-এ চলে Frame Relay, ATM, MPLS-এর মতো প্রযুক্তি।
   - (D) Wireless LAN-এর standard হলো 802.11 (Wi-Fi)।

   **পরীক্ষার জন্য মনে রাখুন**

   | IEEE | কী |
   |---|---|
   | 802.3 | Ethernet |
   | 802.4 | Token Bus |
   | 802.5 | Token Ring |
   | **802.6** | **DQDB, MAN** |
   | 802.11 | Wi-Fi |
   | 802.15 | PAN (Bluetooth) |
   | 802.16 | WiMAX |

   - DQDB-র slot 53 byte, ATM cell-এর সমান।
   - SMDS নামের সেবা DQDB ব্যবহার করত। 802.6 standard এখন তুলে নেওয়া হয়েছে, কিন্তু পরীক্ষায় আসে।

   </blockquote>
   </details>

7. **Distributed Queue Dual Bus is a standard for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) MAN  
   B) WAN  
   C) Wireless LAN  
   D) PAN

   answer: A — MAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) MAN।** DQDB শহর-মাপের network-এর standard, নম্বর IEEE 802.6।

   **আগে বেসিকটা বুঝি**

   নামের চারটি শব্দই DQDB-র কাজ বলে দেয়:

   | শব্দ | মানে |
   |---|---|
   | Distributed | হিসাব সব station মিলে রাখে, একটি কেন্দ্র নয় |
   | Queue | কে আগে পাঠাবে তার লাইন |
   | Dual | দুটি |
   | Bus | সবাই যুক্ত থাকে এমন মূল তার |

   **MAN (Metropolitan Area Network)** হলো মহানগর জুড়ে network, যেমন এক শহরের সব শাখা অফিস যুক্ত করা।

   ![DQDB-র দুটি বিপরীতমুখী bus-এ যুক্ত তিনটি station](images/computer-networks-dqdb-two-buses-0171.svg)
   *একটি bus ডানে যায়, অন্যটি বামে; তাই দুই দিকেই data পাঠানো যায়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি bus একমুখী। ডানে পাঠাতে একটি, বামে পাঠাতে অন্যটি লাগে।
   - ধাপ ২: কেউ পাঠাতে চাইলে উল্টো দিকের bus-এ আগাম অনুরোধ জানায়। আগের station-গুলো তার জন্য খালি খোপ ছেড়ে দেয়।
   - ধাপ ৩: এতে কারও data-র সঙ্গে কারও ধাক্কা (collision) লাগে না, শহরের মতো লম্বা দূরত্বেও পালা ঠিক থাকে।
   - ধাপ ৪: IEEE এই নকশাকে **MAN**-এর standard হিসেবে 802.6 নম্বর দেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) WAN দেশ বা পৃথিবী জুড়ে; সেখানে Frame Relay, ATM, MPLS-এর মতো প্রযুক্তি।
   - (C) Wireless LAN মানে Wi-Fi, standard 802.11। DQDB চলে তারে।
   - (D) PAN (Personal Area Network) একজন মানুষের আশপাশের কয়েক meter, যেমন Bluetooth, standard 802.15।

   **পরীক্ষার জন্য মনে রাখুন**

   - তিনটি কথা একসঙ্গে মনে রাখুন: **DQDB = IEEE 802.6 = MAN**।
   - MAN-এর অন্য প্রযুক্তি: FDDI (100 Mbps fiber ring), WiMAX (802.16), Metro Ethernet।
   - DQDB-র data খোপ বা slot 53 byte-এর।
   - Dual bus (DQDB) আর dual ring (FDDI) গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>

8. **A network that requires human intervention of route signals is called a-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) T-switched network  
   B) Bus network  
   C) Ring network  
   D) Star network

   answer: A — T-switched network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) T-switched network।** যে network-এ signal-এর পথ মানুষকে হাতে ঠিক করে দিতে হয়, প্রচলিত উত্তরমালায় তার নাম T-switched network।

   **আগে বেসিকটা বুঝি**

   - **Route:** signal কোন পথে যাবে।
   - **Switching:** এক লাইনকে আরেক লাইনের সঙ্গে জুড়ে পথ বানানো।
   - **Human intervention:** মানুষের হাত লাগা, অর্থাৎ কাজটি নিজে নিজে হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   টেলিফোনের শুরুর দিনের কথা ভাবুন।

   - ধাপ ১: আপনি ফোন তুললে exchange-এ বসা একজন operator ধরতেন।
   - ধাপ ২: আপনি বলতেন কার সঙ্গে কথা বলবেন। Operator একটি তারের মাথা switchboard-এর ঠিক ছিদ্রে ঢুকিয়ে দুই লাইন জুড়ে দিতেন।
   - ধাপ ৩: কথা শেষে তার খুলে নিতেন। অর্থাৎ প্রতিবার পথ বানাত মানুষ।
   - ধাপ ৪: বাকি তিন অপশনে data নিজে নিজেই চলে। তাই উত্তর **T-switched network**।

   নামটি মূলত MCQ-র বই ও প্রশ্নব্যাংকে পাওয়া যায়, আধুনিক networking বইয়ে এটি প্রচলিত শব্দ নয়। তাই সংজ্ঞাটি মনে রাখাই যথেষ্ট।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Bus network: সবাই এক তারে যুক্ত। Signal নিজেই সবার কাছে পৌঁছায়।
   - (C) Ring network: data গোল হয়ে এক যন্ত্র থেকে পরের যন্ত্রে নিজে নিজে যায়।
   - (D) Star network: মাঝের switch বা hub নিজেই data পৌঁছে দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bus, ring, star, mesh হলো **topology**, অর্থাৎ সাজানোর নকশা।
   - **Circuit switching:** কথা শুরুর আগে একটি পথ শুধু আপনার জন্য বরাদ্দ হয়। যেমন সাধারণ telephone।
   - **Packet switching:** data টুকরা হয়ে আলাদা আলাদা যায়। যেমন internet।
   - **Message switching:** পুরো বার্তা এক জায়গায় জমা করে পরের জায়গায় পাঠায় (store and forward)।
   - এখন পথ ঠিক করে switch ও router, মানুষ নয়।

   </blockquote>
   </details>

9. **A communication network which is used by large organizations over regional, national or global area is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)]*  
   A) LAN  
   B) WAN  
   C) MAN  
   D) Intranet

   answer: B — WAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) WAN।** অনেক দূরের অফিসগুলোকে, এমনকি এক দেশ থেকে আরেক দেশের অফিসকে, জোড়া লাগায় WAN।

   **আগে বেসিকটা বুঝি**

   Network মানে কয়েকটি computer বা device জোড়া লাগানো, যাতে তারা data আদান-প্রদান করতে পারে। কতটা জায়গা জুড়ে ছড়ানো, তা দেখে network-এর নাম আলাদা হয়:

   | নাম | পুরো রূপ | কতটা জায়গা | উদাহরণ |
   |---|---|---|---|
   | LAN | Local Area Network | একটি ঘর, ভবন বা campus | একটি ব্যাংক শাখার ভেতরের network |
   | MAN | Metropolitan Area Network | একটি শহর | এক শহরের কয়েকটি অফিসের সংযোগ |
   | WAN | Wide Area Network | বিভাগ, দেশ বা পুরো পৃথিবী | সব জেলার শাখা + head office |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে এলাকার মাপ দেওয়া আছে: "regional, national or global area"। অর্থাৎ একটি অঞ্চল, একটি দেশ বা পুরো পৃথিবী।
   - ধাপ ২: টেবিলে দেখুন, এত বড় এলাকা ধরে শুধু **WAN**।
   - ধাপ ৩: "large organizations" কথাটিও মেলে। একটি ব্যাংক নিজে সারা দেশে cable বসায় না। সে telecom company বা ISP-র কাছ থেকে line ভাড়া নেয় (**leased line**) এবং শাখাগুলোর LAN জোড়া দিয়ে WAN বানায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) LAN ছোট এলাকার জন্য, যেমন একটি ভবন। দেশজুড়ে ছড়ায় না।
   - (C) MAN একটি শহরের মধ্যে থাকে। LAN-এর চেয়ে বড়, WAN-এর চেয়ে ছোট।
   - (D) Intranet এলাকার মাপ নয়। এটি প্রতিষ্ঠানের নিজের লোকদের জন্য বানানো private network। **কে** ব্যবহার করবে সেটা বলে, **কত দূর** ছড়ানো তা বলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - ছোট থেকে বড়: PAN, LAN, MAN, WAN। PAN হলো হাতের কাছের device, যেমন Bluetooth headphone।
   - পৃথিবীর সবচেয়ে বড় WAN হলো Internet।
   - WAN-এ সাধারণত LAN-এর চেয়ে গতি কম, দেরি বেশি, খরচও বেশি।
   - WAN-এর প্রযুক্তি: leased line, MPLS, Frame Relay, ATM, satellite (VSAT)।

   </blockquote>
   </details>

10. **Whole network will break if node is defect in which network topology?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 245 (ET: N/A)]*  
   A) Star  
   B) Bus  
   C) Mesh  
   D) Hybrid

   answer: A — Star  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Star।** Star-এ সবাই মাঝের একটি device দিয়ে কথা বলে, তাই সেই মাঝের node নষ্ট হলে পুরো network বন্ধ।

   **আগে বেসিকটা বুঝি**

   - **Node:** network-এ লাগানো যেকোনো device, যেমন computer, printer বা hub।
   - **Topology:** node-গুলো কীভাবে সাজিয়ে জোড়া হয়েছে, সেই নকশা।
   - **Star topology:** মাঝখানে একটি device (hub বা switch), আর প্রতিটি computer থেকে আলাদা একটি cable এসে তাতে লাগে।

   ![Star topology-র দুটি অবস্থা: একটি cable নষ্ট হলে শুধু PC B বাদ পড়ে, মাঝের Hub নষ্ট হলে সব PC বিচ্ছিন্ন](images/computer-networks-star-hub-failure-0175.svg)
   *দুই পাশ মিলিয়ে দেখুন: এক পাশে একজন বাদ, অন্য পাশে সবাই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে শুধু "node" লেখা, কোন node তা বলা নেই। Star-এ সাধারণ একটি PC নষ্ট হলে শুধু সেটিই বাদ পড়ে, network চলে।
   - ধাপ ২: তাই প্রশ্নটি **central node**-এর কথা ধরলে তবেই মেলে। একই পরীক্ষার প্রশ্নের আরেক রূপে সরাসরি "if the central node is defective" লেখা আছে।
   - ধাপ ৩: মাঝের node দিয়েই সব data যায়। সেটি নষ্ট মানে কেউ কারও কাছে পৌঁছাতে পারে না। উত্তর **Star**।

   এমন জায়গা, যেখানে একটিমাত্র জিনিস নষ্ট হলে সব থেমে যায়, তাকে বলে **single point of failure**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Bus-এ সবাই একটি লম্বা cable-এ (backbone) ঝোলে, মাঝের কোনো node নেই। একটি PC নষ্ট হলে অন্যরা চলে। পুরো network থামে backbone cable কাটলে।
   - (C) Mesh-এ এক node থেকে আরেক node-এ যাওয়ার অনেক পথ। একটি নষ্ট হলে অন্য পথ থাকে।
   - (D) Hybrid হলো দুই বা বেশি topology-র মিশ্রণ। ক্ষতি সাধারণত একটি অংশে আটকে থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Star: central device নষ্ট = সব বন্ধ; একটি cable নষ্ট = একটি node বন্ধ।
   - Bus: backbone নষ্ট = সব বন্ধ। দুই মাথায় **terminator** লাগে, যাতে signal ফিরে না আসে।
   - Ring: এক দিকে চলা ring-এ একটি node বা link নষ্ট হলে পুরো ring থামতে পারে।
   - Mesh: সবচেয়ে নির্ভরযোগ্য। n টি node-এর full mesh-এ link লাগে n(n−1)/2 টি।

   </blockquote>
   </details>

11. **In which network topology will the whole network break down if the central node is defective?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1045]*  
   (a) Star  
   (b) Bus  
   (c) Mesh  
   (d) Hybrid

   answer: a — Star  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Star।** প্রশ্নের চারটি topology-র মধ্যে নির্দিষ্ট একটি "central node" আছে শুধু Star-এ, আর সব যোগাযোগ সেটির ভেতর দিয়েই যায়।

   **আগে বেসিকটা বুঝি**

   Topology মানে network-এর device-গুলো (node) কোন নকশায় জোড়া লাগানো। চারটি নকশা এক নজরে:

   | Topology | দেখতে কেমন | মাঝের node আছে? |
   |---|---|---|
   | Star | মাঝে hub বা switch, চারপাশে computer | হ্যাঁ |
   | Bus | একটি লম্বা cable, তাতে সবাই লাগানো | না |
   | Mesh | প্রতিটি node অনেক node-এর সাথে সরাসরি জোড়া | না |
   | Hybrid | উপরের কয়েকটি নকশার মিশ্রণ | নকশার উপর নির্ভর করে |

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন PC A একটি file পাঠাবে PC B-কে, star topology-তে।

   - ধাপ ১: File আগে যায় A থেকে মাঝের hub-এ।
   - ধাপ ২: Hub সেটি পাঠায় B-এর দিকে। A থেকে B-তে সরাসরি কোনো cable নেই।
   - ধাপ ৩: Hub নষ্ট হলে ধাপ ২ আর হয় না। শুধু A আর B নয়, **যেকোনো** দুটি PC-র বেলায় একই ঘটনা। তাই পুরো network বন্ধ।

   ![Star topology-তে cable নষ্ট হলে একটি PC বাদ, মাঝের Hub নষ্ট হলে সবাই বাদ](images/computer-networks-star-hub-failure-0175.svg)
   *ডান পাশটি এই প্রশ্নের ঘটনা: মাঝের Hub নষ্ট।*

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Bus-এ central node নেই। এর দুর্বল জায়গা হলো সবার ভাগ করা backbone cable।
   - (c) Mesh-এ একটি node গেলেও data অন্য পথে ঘুরে যেতে পারে।
   - (d) Hybrid-এ একটি অংশ নষ্ট হলে সাধারণত অন্য অংশ চলতে থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Topology | কী নষ্ট হলে সব বন্ধ |
   |---|---|
   | Star | central hub বা switch |
   | Bus | backbone cable |
   | Ring (এক দিকের) | যেকোনো node বা link |
   | Tree | root hub গেলে বড় অংশ বিচ্ছিন্ন |
   | Mesh | একটি জিনিসে সাধারণত হয় না |

   - Star-এর সুবিধা: নতুন PC লাগানো ও কোন cable নষ্ট তা খোঁজা সহজ। n টি PC-তে cable লাগে n টি।
   - Hub সব port-এ data পাঠায়; switch MAC address দেখে শুধু ঠিক port-এ পাঠায়।

   </blockquote>
   </details>

12. **Which one is false with respect to a VLAN?** *[49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 827]*  
   (a) Provides a logical separation on Layer 2  
   (b) Improves security  
   (c) VLAN tag can distinguish traffic  
   (d) Increases network management complexity

   answer: d — Increases network management complexity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Increases network management complexity।** VLAN আনা হয়েছে network চালানো সহজ করতে, তাই "জটিলতা বাড়ায়" কথাটিই মিথ্যা।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে **false** মানে মিথ্যা কথাটি খুঁজতে বলেছে।

   - **Switch:** যে device একটি অফিসের computer-গুলোকে জোড়া লাগায়।
   - **LAN:** কাছাকাছি computer-গুলোর network।
   - **VLAN (Virtual LAN):** একটি switch-কেই software দিয়ে ভাগ করে কয়েকটি আলাদা LAN-এর মতো ব্যবহার করা। "Virtual" কারণ আলাদা switch কিনতে হয় না, ভাগটা শুধু setting-এ।

   ![একটি switch-এর PC 1, PC 2 আছে VLAN 10-এ, আর PC 3, PC 4 আছে VLAN 20-এ; মাঝে অদৃশ্য দেয়াল](images/computer-networks-vlan-one-switch-0177.svg)
   *Switch একটাই, কিন্তু নীল আর কমলা দল একে অন্যের data সরাসরি পায় না।*

   **এবার প্রশ্নটা সমাধান করি**

   - (a) **সত্য।** VLAN ভাগ করে Layer 2-তে (Data Link layer, যেখানে switch কাজ করে)। তার বদলানো হয় না, তাই ভাগটা "logical"।
   - (b) **সত্য।** Accounts-এর data HR-এর PC-তে পৌঁছায় না, তাই security বাড়ে।
   - (c) **সত্য।** Switch frame-এর গায়ে VLAN-এর নম্বর লিখে দেয়। একে বলে **tag**। Tag দেখে বোঝা যায় কোন data কোন VLAN-এর।
   - (d) **মিথ্যা।** কেউ HR থেকে Accounts-এ গেলে নতুন তার টানতে হয় না, port-এর VLAN নম্বর বদলালেই হয়। তাই কাজ সহজ হয়। এটিই উত্তর।

   বাস্তবে অনেক VLAN হলে পরিকল্পনা লাগে। তবে বইয়ে "সহজ management" VLAN-এর সুবিধা হিসেবেই পড়ানো হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b), (c) তিনটিই VLAN-এর সত্য বৈশিষ্ট্য। প্রশ্ন মিথ্যাটি চেয়েছে, তাই এগুলো উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Tag-এর standard: **IEEE 802.1Q**। Tag 4 byte, তার মধ্যে VLAN ID 12 bit।
   - 12 bit-এ 2¹² = 4096টি নম্বর (0 থেকে 4095); ব্যবহার করা যায় 1 থেকে 4094।
   - প্রতিটি VLAN আলাদা **broadcast domain**, অর্থাৎ সবার উদ্দেশে পাঠানো বার্তা VLAN-এর ভেতরেই থাকে।
   - **Access port** একটি VLAN-এর; **trunk port** অনেক VLAN-এর data বয়ে নেয়।
   - এক VLAN থেকে আরেক VLAN-এ যেতে router বা Layer 3 switch লাগে।

   </blockquote>
   </details>

## Network Devices & Configuration (63)

1. **Which device regenerates network signals to extend a transmission distance?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Router  
   B) Firewall  
   C) Repeater  
   D) Gateway

   answer: C — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Repeater।** দুর্বল হয়ে যাওয়া signal-কে নতুন করে বানিয়ে আবার পাঠায় repeater, তাই data আরও দূরে যেতে পারে।

   **আগে বেসিকটা বুঝি**

   - **Signal:** cable দিয়ে data যায় বিদ্যুতের ওঠানামা হয়ে। এই ওঠানামাই signal, যা 0 আর 1 বোঝায়।
   - **Attenuation:** যত দূরে যায়, signal তত দুর্বল হয়। দূর থেকে কারও কথা আস্তে শোনার মতো। Twisted pair Ethernet cable-এ এক টানে সীমা প্রায় 100 m।
   - **Regenerate:** 0 আর 1 চিনে নিয়ে signal-টি পরিষ্কার করে আবার নতুন বানানো।

   ![PC A থেকে signal যেতে যেতে ছোট হয়; Repeater পার হয়ে আবার বড় হয়ে PC B-র দিকে যায়](images/computer-networks-repeater-weak-strong-0178.svg)
   *Repeater-এর আগে ঢেউ ছোট হয়ে গেছে, পরে আবার প্রথমের মতো।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি সূত্র: "regenerates signals" এবং "extend a transmission distance"।
   - ধাপ ২: দুটি মিলেই repeater-এর কাজ। ধরুন দুই PC-র দূরত্ব 180 m। এক cable-এ হবে না। মাঝে 90 m-এ একটি repeater দিলে দুই পাশেই 90 m থাকে, যা 100 m-এর মধ্যে।
   - ধাপ ৩: Repeater শুধু signal দেখে, কোনো address পড়ে না। তাই এটি OSI model-এর সবচেয়ে নিচের **Physical layer (Layer 1)**-এর device।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Router আলাদা আলাদা network জোড়া দেয় এবং IP address দেখে packet-এর পথ ঠিক করে।
   - (B) Firewall ঠিক করে কোন data ঢুকবে বা বের হবে। কাজ নিরাপত্তা।
   - (D) Gateway ভিন্ন protocol-এর (কথা বলার নিয়ম) দুই network-এর মধ্যে অনুবাদ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Repeater = Layer 1, সাধারণত 2 port। **Hub** = অনেক port-এর repeater।
   - Repeater নতুন করে signal বানায়; **amplifier** শুধু বড় করে, তাই noise-ও (অবাঞ্ছিত শব্দ) বড় হয়।
   - Repeater data ছাঁকে না, collision domain-ও ভাগ করে না।
   - প্রশ্নে "regenerate", "extend distance" বা "attenuation" দেখলেই repeater ভাবুন।

   </blockquote>
   </details>

2. **Which device primarily forwards packets between different IP networks?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 768]*  
   (a) Hub  
   (b) Router  
   (c) SNMP  
   (d) DHCP

   answer: b — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Router।** এক network থেকে আরেক network-এ packet পৌঁছে দেওয়াই router-এর মূল কাজ।

   **আগে বেসিকটা বুঝি**

   - **Packet:** বড় data ছোট ছোট টুকরা করে পাঠানো হয়। প্রতিটি টুকরা একটি packet, আর তার গায়ে প্রেরক ও প্রাপকের IP address লেখা থাকে।
   - **IP address:** network-এ একটি device-এর ঠিকানা, যেমন `192.168.2.5`। এর প্রথম অংশ বলে কোন network, শেষ অংশ বলে কোন device।
   - **আলাদা IP network:** যাদের ঠিকানার network অংশ আলাদা। যেমন `192.168.1.x` আর `192.168.2.x` (দুটিই /24, অর্থাৎ প্রথম তিনটি সংখ্যা network)।

   ![LAN 1 (192.168.1.0/24) ও LAN 2 (192.168.2.0/24)-এর মাঝে একটি Router](images/computer-networks-router-two-lans-0179.svg)
   *দুই LAN-এর মাঝের সবুজ device-টিই router।*

   **এবার প্রশ্নটা সমাধান করি**

   LAN 1-এর একটি PC packet পাঠাল `192.168.2.5` ঠিকানায়:

   - ধাপ ১: ঠিকানাটি নিজের network-এর নয়, তাই PC packet দেয় router-কে।
   - ধাপ ২: Router packet-এর destination IP address পড়ে।
   - ধাপ ৩: নিজের **routing table** দেখে। এটি একটি তালিকা: কোন network-এ যেতে কোন দিকে পাঠাতে হবে।
   - ধাপ ৪: LAN 2-এর দিকে packet পাঠিয়ে দেয়। এই কাজকেই বলে packet forward করা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Hub এক port-এর signal অন্য সব port-এ পাঠায়। IP address কী, তা সে জানে না।
   - (c) SNMP (Simple Network Management Protocol) দিয়ে network-এর device-গুলোর অবস্থা নজরে রাখা হয়। এটি protocol, device নয়।
   - (d) DHCP নতুন device-কে নিজে থেকে IP address দেয়। এটিও protocol।

   **পরীক্ষার জন্য মনে রাখুন**

   | Device | Layer | কী দেখে পাঠায় |
   |---|---|---|
   | Hub, Repeater | 1 | কিছুই না, শুধু signal |
   | Switch, Bridge | 2 | MAC address |
   | Router | 3 | IP address |

   - Router broadcast আটকে দেয়, তাই broadcast domain আলাদা করে।
   - Routing table ভরা যায় হাতে (**static route**) অথবা protocol দিয়ে (RIP, OSPF, BGP)।

   </blockquote>
   </details>

3. **Which technology distributes incoming requests across multiple servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 788]*  
   (a) ARP  
   (b) Load balancing  
   (c) Subnetting  
   (d) Encapsulation

   answer: b — Load balancing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Load balancing।** একসাথে আসা অনেক request কয়েকটি server-এর মধ্যে ভাগ করে দেওয়ার নামই load balancing।

   **আগে বেসিকটা বুঝি**

   - **Server:** যে computer অন্যদের সেবা দেয়, যেমন একটি website চালায়।
   - **Request:** ব্যবহারকারীর চাওয়া, যেমন "এই page-টি দাও"।
   - **Load:** server-এর উপর কাজের চাপ।

   পরীক্ষার ফল প্রকাশের দিন লাখো মানুষ একসাথে website-এ ঢোকে। একটি server এত চাপ নিতে পারে না। তাই একই website কয়েকটি server-এ রাখা হয়, আর সামনে বসানো হয় একটি **load balancer**। ব্যাংকে যেমন একজন কর্মী লাইনের মানুষকে খালি counter-এ পাঠান, এটিও তাই করে।

   ![তিনটি client-এর request load balancer হয়ে তিনটি আলাদা server-এ যাচ্ছে](images/computer-networks-load-balancer-0180.svg)
   *সব request আগে মাঝের load balancer-এ আসে, তারপর ভাগ হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল কথা "distributes incoming requests" (আসা request ভাগ করে) এবং "multiple servers" (একাধিক server)।
   - ধাপ ২: Load (চাপ) + balancing (সমান করা) নামেই এই কাজের বর্ণনা আছে।
   - ধাপ ৩: আরেকটি লাভ: load balancer নিয়মিত দেখে server বেঁচে আছে কি না (**health check**)। একটি নষ্ট হলে request অন্যগুলোতে যায়, সেবা চালু থাকে। একে বলে **high availability**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ARP একই network-এ IP address থেকে MAC address (hardware-এর ঠিকানা) বের করে।
   - (c) Subnetting একটি বড় IP network-কে ছোট ছোট network-এ ভাগ করে। ভাগ হয় ঠিকানা, request নয়।
   - (d) Encapsulation-এ data নিচের layer-এ নামার সময় প্রতি layer নিজের header জোড়ে, চিঠি খামে ভরার মতো।

   **পরীক্ষার জন্য মনে রাখুন**

   | ভাগ করার নিয়ম | কীভাবে |
   |---|---|
   | Round Robin | পালা করে: ১, ২, ৩, আবার ১ |
   | Least Connections | যার হাতে এখন সবচেয়ে কম connection |
   | IP Hash | client-এর IP থেকে হিসাব করে, তাই একই client একই server পায় |

   - **L4** load balancer দেখে IP address ও port। **L7** দেখে URL, HTTP header, cookie।
   - Nginx ও HAProxy load balancer হিসেবে খুব চলে।

   </blockquote>
   </details>

4. **When using the command tcpdump -i eth0 -n "tcp port 80 and host 192.168.1.100" on a Linux server, what packet stream is captured?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 785]*  
   (a) All UDP and TCP traffic originating from host 192.168.1.100  
   (b) Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  
   (c) ICMP and TCP port 80 broadcast frames targeting interface eth0.  
   (d) All traffic from 192.168.1.100 except port 80 HTTP requests.

   answer: b — Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled।** Command-এর প্রতিটি অংশ একটি করে শর্ত, আর (b)-তে সব শর্ত হুবহু মেলে।

   **আগে বেসিকটা বুঝি**

   `tcpdump` Linux-এর একটি command। Network দিয়ে যেসব **packet** (data-র ছোট টুকরা) যাচ্ছে, সেগুলো ধরে দেখায়। সব packet দেখলে বোঝা কঠিন, তাই **filter** দিয়ে শুধু দরকারিগুলো রাখা হয়।

   ```bash
   tcpdump -i eth0 -n "tcp port 80 and host 192.168.1.100"
   ```

   | অংশ | মানে |
   |---|---|
   | `-i eth0` | শুধু `eth0` interface (network card) দিয়ে যাওয়া packet দেখো |
   | `-n` | IP address ও port-কে নামে বদলিও না, সংখ্যাই দেখাও |
   | `tcp port 80` | TCP packet, যার source **বা** destination port 80 |
   | `and` | দুটি শর্তই সত্য হতে হবে |
   | `host 192.168.1.100` | packet-এর source **বা** destination এই address |

   Port হলো একটি device-এর ভেতরে কোন program-এর data তার নম্বর। **Port 80** মানে HTTP, অর্থাৎ সাধারণ web page।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `tcp port 80` থাকায় শুধু HTTP traffic থাকে।
   - ধাপ ২: `and host 192.168.1.100` থাকায় শুধু এই host-এর সাথে জড়িত packet থাকে। `src` বা `dst` লেখা নেই, তাই আসা ও যাওয়া দুই দিকই ধরা পড়ে। অপশনের "involving" শব্দটি এটাই বলে।
   - ধাপ ৩: `-n`-এর জন্য IP থেকে নাম খোঁজা বন্ধ। অপশনের "IP resolution disabled" মানে এটি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `tcp` লেখা আছে, তাই UDP আসবে না। আর সব TCP-ও নয়, শুধু port 80।
   - (c) ICMP (ping-এর protocol) বা broadcast-এর কথা filter-এ নেই।
   - (d) উল্টো কথা। Port 80 বাদ দিতে হলে লিখতে হতো `not port 80`।

   **পরীক্ষার জন্য মনে রাখুন**

   - দিক ঠিক করতে: `src host`, `dst host`, `src port`, `dst port`।
   - `-c 10` = 10টি packet ধরে থামো। `-w file.pcap` = file-এ রাখো। `-r file.pcap` = file থেকে পড়ো।
   - HTTPS দেখতে হলে port 443।
   - **Wireshark** একই কাজ করে ছবি-বোতামের window-তে, আর একই pcap file খুলতে পারে।

   </blockquote>
   </details>

5. **Which command-line tool provides active socket connections, listening ports, and routing tables on Linux/Windows hosts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) dig  
   (b) ipconfig  
   (c) netstat  
   (d) arp

   answer: c — netstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) netstat।** চালু connection, অপেক্ষায় থাকা port আর routing table, তিনটিই দেখাতে পারে এই এক command।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে তিনটি জিনিস চাওয়া হয়েছে:

   - **Active socket connection:** socket মানে IP address + port, যেমন `192.168.1.5:80`। IP বলে কোন computer, port বলে তার কোন program। দুই পাশের দুটি socket জুড়ে একটি connection হয়।
   - **Listening port:** যে port খুলে একটি program অপেক্ষা করছে, কেউ যোগাযোগ করবে বলে। দোকান খুলে বসে থাকার মতো।
   - **Routing table:** কোন network-এ যেতে data কোন দিকে পাঠাতে হবে, তার তালিকা।

   **এবার প্রশ্নটা সমাধান করি**

   `netstat` নামটি এসেছে **net**work **stat**istics থেকে। তিনটি চাওয়া মিলিয়ে দেখি:

   | কী চাই | Command |
   |---|---|
   | সব connection ও listening port | `netstat -a` |
   | শুধু সংখ্যায় (নাম না খুঁজে) | `netstat -n` |
   | Routing table | `netstat -r` |

   তিনটিই হলো, আর command-টি Windows ও Linux দুটিতেই আছে। ফলাফলে connection-এর অবস্থাও দেখা যায়: `LISTENING` (অপেক্ষায়) বা `ESTABLISHED` (সংযোগ চালু)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `dig` DNS server-কে প্রশ্ন করে, যেমন "এই নামের IP address কত?"
   - (b) `ipconfig` Windows-এ নিজের IP address, subnet mask ও gateway দেখায়। Connection দেখায় না।
   - (d) `arp` দেখায় কোন IP address-এর MAC address কত (ARP cache)।

   **পরীক্ষার জন্য মনে রাখুন**

   - `netstat -r` আর Windows-এর `route print` একই জিনিস দেখায়।
   - `netstat -o` (Windows) process ID দেখায়; Linux-এ `-p`।
   - নতুন Linux-এ `netstat`-এর জায়গায় `ss` command চলে।
   - `ping` = পৌঁছানো যায় কি না; `tracert` = কোন পথে যায়; `nslookup` ও `dig` = DNS।

   </blockquote>
   </details>

6. **Which device supplies power and data through a single Ethernet cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) UPS  
   (b) PoE switch  
   (c) Modem only  
   (d) Patch panel

   answer: b — PoE switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) PoE switch।** PoE মানে **Power over Ethernet**: Ethernet cable দিয়েই data-র সাথে বিদ্যুৎও পাঠানো।

   **আগে বেসিকটা বুঝি**

   - **Ethernet cable:** LAN-এর পরিচিত তার, যা computer-কে switch-এর সাথে জোড়ে। সাধারণত এতে শুধু data যায়।
   - **Switch:** অফিসের device-গুলোকে এক network-এ আনে।

   ছাদের একটি IP camera-র কথা ভাবুন। Data-র জন্য একটি তার, বিদ্যুতের জন্য আরেকটি তার ও socket লাগার কথা। PoE থাকলে একটি Ethernet cable-ই যথেষ্ট।

   ![PoE switch থেকে একটি cable দিয়ে data ও electric power দুটোই IP camera-তে যাচ্ছে](images/computer-networks-poe-one-cable-0183.svg)
   *নীল data আর কমলা power, দুটোই একই cable-এ।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে দুটি জিনিস একসাথে চাই: "power **and** data", তাও "single Ethernet cable"-এ।
   - ধাপ ২: নামেই মিল: Power over Ethernet। যে switch এই সুবিধা দেয়, সেটি PoE switch।
   - ধাপ ৩: যে power দেয় তার নাম **PSE** (Power Sourcing Equipment), যে নেয় তার নাম **PD** (Powered Device)। এখানে switch হলো PSE, camera হলো PD।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) UPS বিদ্যুৎ চলে গেলে কিছুক্ষণ battery থেকে বিদ্যুৎ দেয়। Network-এর data পাঠায় না।
   - (c) Modem ISP-র line-এর signal আর digital data-র মধ্যে বদল করে। অন্য device-কে বিদ্যুৎ দেওয়া তার কাজ নয়।
   - (d) Patch panel হলো অনেক cable গুছিয়ে লাগানোর board। এর নিজের বিদ্যুৎ বা বুদ্ধি কিছুই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | প্রচলিত নাম | PSE প্রতি port-এ সর্বোচ্চ দেয় |
   |---|---|---|
   | IEEE 802.3af | PoE | 15.4 W |
   | IEEE 802.3at | PoE+ | 30 W |
   | IEEE 802.3bt Type 3 | PoE++ | 60 W |
   | IEEE 802.3bt Type 4 | PoE++ | 90 W |

   - তারে কিছু শক্তি নষ্ট হয়, তাই PD একটু কম পায়। যেমন 802.3af-এ 12.95 W।
   - PoE-তে চলে: IP camera, VoIP phone, wireless access point।
   - Switch-এ PoE না থাকলে মাঝে **PoE injector** বসানো যায়।

   </blockquote>
   </details>

7. **Which switching technology breaks loops in Ethernet networks at Layer 2?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) Border Gateway Protocol (BGP)  
   (b) Spanning Tree Protocol (STP)  
   (c) Open Shortest Path Find (OSPF)  
   (d) Virtual Local Area Network (VLAN)

   answer: b — Spanning Tree Protocol (STP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Spanning Tree Protocol (STP)।** Switch-গুলোর মধ্যে ঘুরপথ (loop) তৈরি হলে STP একটি পথ সাময়িকভাবে বন্ধ রেখে loop ভেঙে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Layer 2:** যে স্তরে switch কাজ করে। এখানে data-র টুকরার নাম **frame**।
   - **বাড়তি link কেন?** একটি cable কাটলেও network যেন চলে, তাই switch-গুলোর মধ্যে একাধিক পথ রাখা হয়।
   - **Loop:** সেই বাড়তি পথে গোল চক্কর তৈরি হয়। কোনো PC সবার উদ্দেশে broadcast frame পাঠালে প্রতিটি switch সেটি বাকি সব দিকে পাঠায়, আর frame ঘুরতেই থাকে।

   IP packet-এ **TTL** নামে একটি গণনা থাকে, যা ফুরালে packet মারা যায়। Ethernet frame-এ এমন কিছু নেই, তাই frame নিজে থেকে থামে না। এতে network অচল হয়ে যায়। এর নাম **broadcast storm**।

   ![STP ছাড়া তিনটি switch-এর মধ্যে loop; STP থাকলে SW2 ও SW3-এর মাঝের link বন্ধ](images/computer-networks-stp-block-loop-0184.svg)
   *ডান পাশের দাগ-কাটা link-টি বন্ধ, কিন্তু backup হিসেবে তৈরি আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   STP কীভাবে loop ভাঙে:

   - ধাপ ১: Switch-গুলো নিজেদের মধ্যে **BPDU** নামের ছোট বার্তা পাঠায়।
   - ধাপ ২: যার **Bridge ID** (priority + MAC address) সবচেয়ে ছোট, সে হয় **root bridge**, অর্থাৎ প্রধান।
   - ধাপ ৩: বাকি প্রতিটি switch root-এ যাওয়ার সবচেয়ে ভালো পথটি রাখে।
   - ধাপ ৪: বাড়তি পথের port **blocking** অবস্থায় যায়। Loop শেষ।
   - ধাপ ৫: চালু link নষ্ট হলে বন্ধ port আবার খুলে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) BGP Internet-এর বড় বড় network-এর (autonomous system) মধ্যে পথ ঠিক করে। IP-র জগতের routing protocol, Layer 2-র নয়।
   - (c) OSPF একটি প্রতিষ্ঠানের ভেতরে router-দের পথ খোঁজে, Layer 3-তে। আসল নাম Open Shortest Path **First**; অপশনে ছাপার ভুলে "Find" লেখা।
   - (d) VLAN একটি switch-কে কয়েকটি আলাদা network-এ ভাগ করে। Loop ভাঙে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - STP = IEEE **802.1D**; দ্রুত রূপ RSTP = 802.1w; MSTP = 802.1s।
   - Port-এর অবস্থা: Blocking, Listening, Learning, Forwarding (আর Disabled)।
   - Default priority 32768। সবার সমান হলে ছোট MAC address জেতে।

   </blockquote>
   </details>

8. **An engineer needs to configure an access list (ACL) to block standard web traffic (HTTP) targeting a specific web server host at 172.16.1.50. Which statement represents a valid extended ACL rule syntax?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 795]*  
   (a) access-list 10 deny host 172.16.1.50 eq 80  
   (b) access-list 101 deny tep any host 172.16.1.50 eq 80  
   (c) access-list 101 block http host 172.16.1.50  
   (d) access-list 10 deny tcp host 172.16.1.50 any port 80

   answer: b — access-list 101 deny tep any host 172.16.1.50 eq 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) access-list 101 deny tep any host 172.16.1.50 eq 80।** নম্বর, protocol, source, destination আর port, extended ACL-এর সব অংশ এখানে ঠিক জায়গায় আছে। ("tep" ছাপার ভুল, আসলে `tcp`।)

   **আগে বেসিকটা বুঝি**

   **ACL (Access Control List)** হলো router-এর গায়ে লেখা নিয়মের তালিকা: কোন packet যেতে পারবে (`permit`), কোনটি পারবে না (`deny`)। গেটের দারোয়ানের হাতের তালিকার মতো।

   Cisco router-এ ACL প্রধানত দুই রকম, নম্বর দেখেই চেনা যায়:

   | ধরন | নম্বর | কী দেখে |
   |---|---|---|
   | Standard | 1–99, 1300–1999 | শুধু source IP (কে পাঠাল) |
   | Extended | 100–199, 2000–2699 | protocol, source, destination, port |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আটকাতে হবে নির্দিষ্ট একটি server-এ (`172.16.1.50`) যাওয়া HTTP traffic। মানে destination ও port দুটোই দেখতে হবে। তাই **extended** ACL লাগবে, নম্বর 100–199-এর মধ্যে।
   - ধাপ ২: HTTP চলে TCP-র উপর, port 80-তে। তাই protocol `tcp`, port `eq 80`।
   - ধাপ ৩: লেখার ক্রমে বসাই:

   ```text
   access-list 101 deny tcp any host 172.16.1.50 eq 80
   ```

   | অংশ | মানে |
   |---|---|
   | `101` | extended ACL-এর নম্বর |
   | `deny` | আটকাও |
   | `tcp` | protocol |
   | `any` | source: যে কেউ |
   | `host 172.16.1.50` | destination: ঠিক এই একটি server |
   | `eq 80` | equal, অর্থাৎ port 80 |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 10 নম্বর standard ACL। সে port চেনে না, তাই `eq 80` চলবে না।
   - (c) Cisco-তে `block` শব্দ নেই, লিখতে হয় `deny`। `http`-ও protocol হিসেবে লেখা যায় না।
   - (d) 10 নম্বর standard। তার উপর server-কে source বানানো হয়েছে, আর `port 80` লেখার নিয়ম নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রতিটি ACL-এর শেষে অদৃশ্য **deny** থাকে। তাই বাকি traffic চালু রাখতে `access-list 101 permit ip any any` যোগ করতে হয়।
   - নিয়ম মেলানো হয় উপর থেকে নিচে; প্রথম মিলেই থামে।
   - Extended ACL বসে source-এর কাছে, standard ACL destination-এর কাছে।
   - Interface-এ লাগাতে: `ip access-group 101 in` (বা `out`)। না লাগালে ACL কাজ করে না।

   </blockquote>
   </details>

9. **Which network device connects multiple computers within a Local Area Network (LAN)?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 441], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 804]*  
   (a) Modem  
   (b) Switch  
   (c) Scanner  
   (d) Printer

   answer: b — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Switch।** একটি LAN-এর সব computer-এর cable এসে যে বাক্সে লাগে, সেটিই switch।

   **আগে বেসিকটা বুঝি**

   - **LAN (Local Area Network):** একটি ঘর, অফিস বা ভবনের ভেতরের network।
   - **Switch:** অনেকগুলো port (cable লাগানোর ফুটো)-ওয়ালা একটি বাক্স। প্রতিটি computer একটি port-এ লাগে।
   - **MAC address:** প্রতিটি network card-এর নিজস্ব hardware ঠিকানা। Switch এটি দেখেই computer চেনে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি অফিসে ২০টি PC, সবগুলো একটি switch-এ লাগানো। PC 1 একটি file পাঠাবে PC 5-কে।

   - ধাপ ১: PC 1 file-এর টুকরা (frame) পাঠায় switch-এ। Frame-এর গায়ে PC 5-এর MAC address লেখা।
   - ধাপ ২: Switch নিজের **MAC address table** দেখে। সেখানে লেখা আছে কোন MAC address কোন port-এ।
   - ধাপ ৩: Frame যায় শুধু PC 5-এর port-এ, বাকি PC-গুলো পায় না।

   প্রশ্নে চাওয়া "connects multiple computers within a LAN" ঠিক এটিই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Modem ঘরের network-কে ISP-র line-এর সাথে জোড়ে। Signal-এর ধরন বদলানো তার কাজ, অনেক PC জোড়া দেওয়া নয়।
   - (c) Scanner কাগজের লেখা বা ছবি computer-এ ঢোকায়। এটি input device।
   - (d) Printer কাগজে ছাপে। এটি output device। LAN-এ লাগানো যায়, কিন্তু সে অন্যদের জোড়া দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Switch = Layer 2 (Data Link), কাজ করে MAC address দিয়ে।
   - **Hub**-ও LAN-এ PC জোড়ে, কিন্তু সবার কাছে data পাঠায়। তাই এখন switch-ই চলে।
   - Switch-এর প্রতিটি port আলাদা collision domain।
   - PC জোড়া দিতে switch, network জোড়া দিতে router।

   </blockquote>
   </details>

10. **Which command is used to find the MAC (Physical) address of a computer in Windows?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 804]*  
   (a) ping  
   (b) tracert  
   (c) ipconfig /all  
   (d) nslookup

   answer: c — ipconfig /all  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) ipconfig /all।** এই command network-এর সব তথ্য দেখায়, আর তার "Physical Address" লাইনটিই MAC address।

   **আগে বেসিকটা বুঝি**

   একটি computer-এর দুই রকম ঠিকানা থাকে:

   - **IP address:** network থেকে পাওয়া ঠিকানা, যেমন `192.168.1.5`। অন্য network-এ গেলে বদলে যায়। বাসার ঠিকানার মতো।
   - **MAC address:** network card-এ কারখানা থেকে দেওয়া ঠিকানা, যেমন `00-1A-2B-3C-4D-5E`। সাধারণত বদলায় না। Windows একে বলে **Physical Address**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Command Prompt-এ শুধু `ipconfig` লিখলে আসে IP address, subnet mask ও default gateway। MAC address আসে না।
   - ধাপ ২: `/all` যোগ করলে পুরো তথ্য আসে। ফলাফলের একটি অংশ এমন:

   ```text
   Physical Address. . . . . . . . . : 00-1A-2B-3C-4D-5E
   DHCP Enabled. . . . . . . . . . . : Yes
   IPv4 Address. . . . . . . . . . . : 192.168.1.5
   ```

   - ধাপ ৩: প্রথম লাইনটিই MAC address। তাই `/all` অংশটুকু জরুরি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `ping` পরীক্ষা করে আরেকটি device-এ পৌঁছানো যায় কি না।
   - (b) `tracert` দেখায় গন্তব্যে যেতে কোন কোন router পার হতে হয়।
   - (d) `nslookup` DNS server-কে জিজ্ঞেস করে একটি নামের IP address কত।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কাজ |
   |---|---|
   | `getmac` | শুধু MAC address দেখায় (Windows) |
   | `ipconfig /release` | DHCP থেকে পাওয়া IP ছেড়ে দেয় |
   | `ipconfig /renew` | DHCP থেকে IP নতুন করে নেয় |
   | `ipconfig /flushdns` | জমানো DNS তথ্য মুছে দেয় |
   | `ip link` বা `ifconfig` | Linux-এ MAC address দেখায় |

   - MAC address 48 bit, লেখা হয় 12টি hexadecimal অঙ্কে।

   </blockquote>
   </details>

11. **Which command is used to test connectivity between devices?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) ipconfig  
   (b) ping  
   (c) tracert  
   (d) nslookup

   answer: b — ping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) ping।** আরেকটি device-কে ছোট বার্তা পাঠিয়ে সাড়া আসে কি না দেখে `ping`।

   **আগে বেসিকটা বুঝি**

   - **Connectivity:** দুটি device একে অন্যের কাছে data পৌঁছাতে পারছে কি না।
   - **ICMP (Internet Control Message Protocol):** network-এর ভুল জানানো ও পরীক্ষা করার বার্তা পাঠানোর protocol। `ping` এটিই ব্যবহার করে।

   `ping` অনেকটা দূরের কাউকে "শুনতে পাচ্ছেন?" বলে ডাকার মতো। "হ্যাঁ" এলে বোঝা গেল পথ ঠিক আছে।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন লিখলেন `ping 192.168.1.10`:

   - ধাপ ১: আপনার PC পাঠায় **ICMP Echo Request** ("শুনতে পাচ্ছেন?")।
   - ধাপ ২: ওই device চালু ও পৌঁছানোর মতো হলে ফেরত দেয় **Echo Reply** ("হ্যাঁ")।
   - ধাপ ৩: পর্দায় আসে এমন লাইন:

   ```text
   Reply from 192.168.1.10: bytes=32 time=2ms TTL=128
   ```

   `time` মানে যেতে ও ফিরে আসতে মোট সময় (**round-trip time**)। সাড়া না এলে আসে `Request timed out`।

   তাই connectivity পরীক্ষার প্রথম command হলো `ping`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `ipconfig` শুধু নিজের IP setting দেখায়, অন্য device-এর সাথে যোগাযোগ করে না।
   - (c) `tracert` পথের প্রতিটি router দেখায়। `ping` ব্যর্থ হলে **কোথায়** সমস্যা তা খুঁজতে এটি লাগে।
   - (d) `nslookup` নাম থেকে IP address খোঁজে (DNS)।

   **পরীক্ষার জন্য মনে রাখুন**

   - Echo Request = ICMP type 8, Echo Reply = type 0।
   - Windows-এ ping পাঠায় 4টি, Linux-এ Ctrl+C না চাপা পর্যন্ত চলে।
   - `ping 127.0.0.1` নিজের computer-এর TCP/IP ঠিক আছে কি না দেখে (**loopback**)।
   - ICMP-তে port নম্বর নেই।
   - সাড়া না এলেই device বন্ধ, এমন নয়। Firewall ping আটকে রাখতে পারে।

   </blockquote>
   </details>

12. **Which is a Layer 2 Device?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) Router  
   (b) Switch  
   (c) Gateway  
   (d) Repeater

   answer: b — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Switch।** Switch চলে MAC address দেখে, আর MAC address হলো Layer 2-র জিনিস।

   **আগে বেসিকটা বুঝি**

   **OSI model** network-এর পুরো কাজকে ৭টি স্তরে (layer) ভাগ করে। নিচের তিনটি স্তর device চেনার জন্য দরকার:

   | Layer | নাম | এখানে data-র নাম | কী নিয়ে কাজ |
   |---|---|---|---|
   | 1 | Physical | bit | শুধু signal |
   | 2 | Data Link | frame | MAC address (hardware-এর ঠিকানা) |
   | 3 | Network | packet | IP address (network-এর ঠিকানা) |

   একটি device কোন layer-এর, তা বোঝার সহজ প্রশ্ন: **"পাঠানোর আগে সে কী পড়ে?"**

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Router পড়ে IP address, তাই Layer 3।
   - ধাপ ২: **Switch** পড়ে frame-এর MAC address, তাই **Layer 2**।
   - ধাপ ৩: Repeater কিছুই পড়ে না, শুধু signal আবার জোরালো করে। তাই Layer 1।
   - ধাপ ৪: Gateway দুই রকম protocol-এর মধ্যে অনুবাদ করে, যা উপরের layer পর্যন্ত যেতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Router Layer 3-এর। আলাদা network-এর মধ্যে packet পাঠায়।
   - (c) Gateway যেকোনো layer-এ কাজ করতে পারে; বইয়ে সাধারণত উপরের layer-এর device ধরা হয়।
   - (d) Repeater Layer 1-এর। Address কী, তা জানে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Layer 1: hub, repeater, cable, modem।
   - Layer 2: switch, bridge, access point। NIC (network card) Layer 1 ও 2 দুটিতেই।
   - Layer 3: router, Layer 3 switch।
   - প্রশ্নে শুধু "switch" থাকলে Layer 2 ধরবেন। "Layer 3 switch" লেখা থাকলে তবেই Layer 3।

   </blockquote>
   </details>

13. **Which command is used to display the IP configuration on a Windows host?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 863]*  
   (a) ipconfig  
   (b) route print  
   (c) netstat  
   (d) tracert

   answer: a — ipconfig  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) ipconfig।** নামটিই বলে দেয়: **IP** + **config**uration, অর্থাৎ IP-র setting দেখাও।

   **আগে বেসিকটা বুঝি**

   **Host** মানে network-এ লাগানো একটি computer। তার IP configuration-এ মূলত তিনটি তথ্য থাকে:

   | তথ্য | সহজ মানে | উদাহরণ |
   |---|---|---|
   | IP address | network-এ এই computer-এর ঠিকানা | `192.168.1.5` |
   | Subnet mask | ঠিকানার কোন অংশ network বোঝায় | `255.255.255.0` |
   | Default gateway | বাইরের network-এ যাওয়ার দরজা, অর্থাৎ router | `192.168.1.1` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Windows-এ Command Prompt খুলে `ipconfig` লিখুন।
   - ধাপ ২: প্রতিটি network adapter-এর জন্য উপরের তিনটি তথ্যই দেখাবে (IPv6 address থাকলে সেটিও)।
   - ধাপ ৩: প্রশ্নের "display the IP configuration" ঠিক এটিই।

   আরও বিস্তারিত, যেমন MAC address, DHCP server ও DNS server দেখতে `ipconfig /all` লিখতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `route print` দেখায় **routing table**: কোন network-এ যেতে data কোন পথে যাবে। নিজের IP setting-এর জন্য এটি নয়।
   - (c) `netstat` দেখায় চালু connection ও খোলা port।
   - (d) `tracert` দেখায় দূরের একটি গন্তব্যে যাওয়ার পথের router-গুলো।

   **পরীক্ষার জন্য মনে রাখুন**

   | Windows | Linux |
   |---|---|
   | `ipconfig` | `ip addr` বা `ifconfig` |
   | `tracert` | `traceroute` |
   | `route print` | `ip route` বা `route -n` |
   | `netstat` | `ss` বা `netstat` |

   - বানান খেয়াল করুন: Windows-এ **ip**config, Linux-এ **if**config (if = interface)।

   </blockquote>
   </details>

14. **Which command is used to view active connections and ports?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 865]*  
   (a) netstat  
   (b) ping  
   (c) nslookup  
   (d) ipconfig

   answer: a — netstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) netstat।** এই মুহূর্তে computer কার সাথে যুক্ত আর তার কোন port খোলা, তা দেখায় `netstat`।

   **আগে বেসিকটা বুঝি**

   একটি computer-এ একসাথে অনেক program network ব্যবহার করে: browser, email, game। কোন data কোন program-এর, তা ঠিক হয় **port** নম্বর দিয়ে। IP address যদি একটি ভবনের ঠিকানা হয়, port হলো তার ফ্ল্যাট নম্বর। যেমন HTTP-র port 80, HTTPS-এর 443।

   **Active connection** মানে দুই computer-এর মধ্যে এই মুহূর্তে চালু সংযোগ।

   **এবার প্রশ্নটা সমাধান করি**

   `netstat -an` লিখলে এমন আসে:

   ```text
   Proto  Local Address      Foreign Address      State
   TCP    0.0.0.0:80         0.0.0.0:0            LISTENING
   TCP    192.168.1.5:50512  142.250.1.10:443     ESTABLISHED
   ```

   - প্রথম লাইন: port 80 খোলা, কেউ যোগাযোগ করবে বলে **অপেক্ষায়** (`LISTENING`)।
   - দ্বিতীয় লাইন: আমার PC দূরের একটি server-এর 443 port-এর সাথে **যুক্ত** (`ESTABLISHED`)।

   Address-এর শেষে `:`-এর পরের সংখ্যাটিই port। প্রশ্নের দুটি চাওয়া, connection ও port, দুটিই পাওয়া গেল।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `ping` শুধু দেখে অন্য device সাড়া দেয় কি না। Port দেখায় না।
   - (c) `nslookup` নাম থেকে IP address খোঁজে (DNS)।
   - (d) `ipconfig` নিজের IP address, subnet mask ও gateway দেখায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - `-a` = সব connection ও listening port, `-n` = সংখ্যায়, `-r` = routing table, `-o` = process ID (Windows)।
   - Port মোট 0 থেকে 65535।
   - Well-known port 0–1023, registered 1024–49151, dynamic 49152–65535।
   - অচেনা connection বা সন্দেহজনক খোলা port ধরতে `netstat` কাজে লাগে।

   </blockquote>
   </details>

15. **An administrator is troubleshooting network connectivity and would like to view the path that packets are taking from workstation A to server: 1. Which of the following command line tools is MOST appropriate to use?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 868]*  
   a. nslookup  
   b. route  
   c. traceroute  
   d. ping

   answer: c — traceroute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) traceroute।** Packet গন্তব্যে যেতে কোন কোন router পার হয়, তা একে একে দেখায় `traceroute`।

   **আগে বেসিকটা বুঝি**

   - **Path:** workstation A থেকে server পর্যন্ত data সরাসরি যায় না, মাঝে কয়েকটি router পার হয়।
   - **Hop:** পথের প্রতিটি router পার হওয়া। বাসযাত্রার একেকটি stop-এর মতো।
   - **TTL (Time To Live):** প্রতিটি packet-এ লেখা একটি সংখ্যা। প্রতি router এটি 1 কমায়। 0 হলে router packet ফেলে দেয় এবং প্রেরককে জানায়: "ICMP Time Exceeded"।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নের মূল কথা "view the **path**"। `traceroute` TTL দিয়ে বুদ্ধি করে পথ বের করে:

   ![PC A থেকে TTL 1 দিলে Router 1, TTL 2 দিলে Router 2, TTL 3 দিলে Server উত্তর দেয়](images/computer-networks-traceroute-hops-0192.svg)
   *প্রতিবার TTL এক বাড়ে, আর এক ধাপ দূরের device নিজের পরিচয় জানায়।*

   - ধাপ ১: TTL = 1 দিয়ে packet পাঠায়। Router 1-এ TTL 0 হয়, Router 1 উত্তর দেয়। প্রথম hop জানা গেল।
   - ধাপ ২: TTL = 2। এবার Router 2 উত্তর দেয়।
   - ধাপ ৩: TTL = 3। Packet server-এ পৌঁছে যায়, পথ সম্পূর্ণ।

   প্রতি hop-এ কত সময় লাগল তাও দেখায়। তাই কোথায় গিয়ে আটকাচ্ছে বা ধীর হচ্ছে, বোঝা যায়। (প্রশ্নের "server: 1." অংশটি ছাপার গোলমাল, অর্থ বদলায় না।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `nslookup` DNS থেকে নামের IP address বের করে।
   - (b) `route` নিজের computer-এর routing table দেখায় বা বদলায়। পুরো পথ নয়, শুধু নিজের প্রথম ধাপ জানা যায়।
   - (d) `ping` বলে server-এ পৌঁছানো যায় কি না। মাঝের router-গুলো দেখায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Linux-এ নাম `traceroute` (সাধারণত UDP packet পাঠায়), Windows-এ `tracert` (ICMP Echo Request পাঠায়)।
   - দুটিতেই সাধারণত সর্বোচ্চ 30 hop।
   - `*` মানে ওই hop থেকে সময়মতো উত্তর আসেনি।
   - `pathping` (Windows) পথ দেখানোর সাথে কোথায় packet হারাচ্ছে তাও দেখায়।

   </blockquote>
   </details>

16. **Which of the following network devices extends the transmission distance by amplifying signals between segments of the same type?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 880]*  
   (a) Bridge  
   (b) Gateway  
   (c) Repeater  
   (d) Router

   answer: c — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Repeater।** একই ধরনের দুটি cable-এর মাঝে বসে দুর্বল signal আবার জোরালো করে repeater।

   **আগে বেসিকটা বুঝি**

   - **Segment:** network-এর একটি cable-অংশ।
   - **Same type:** দুই পাশে একই ধরনের network, যেমন দুই পাশেই Ethernet।
   - **Attenuation:** দূরত্ব বাড়লে signal দুর্বল হওয়া। তাই প্রতিটি cable-এর একটি সীমা আছে।
   - **Amplify:** signal বড় করা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "extends the transmission distance", অর্থাৎ বেশি দূরে পাঠানো। এটি repeater-এর কাজ।
   - ধাপ ২: "amplifying signals", অর্থাৎ কাজটা শুধু signal নিয়ে। কোনো address দেখার কথা নেই, তাই Layer 1 (Physical layer)। অপশনগুলোর মধ্যে শুধু repeater-ই Layer 1-এর।
   - ধাপ ৩: "segments of the same type"-ও মেলে। Repeater অনুবাদ করতে পারে না, তাই দুই পাশে একই ধরনের network লাগে।

   **একটি সূক্ষ্ম কথা:** repeater আসলে শুধু signal বড় করে না, 0 আর 1 চিনে নিয়ে **নতুন করে বানায়** (regenerate)। শুধু বড় করলে signal-এর সাথে মেশা noise (গোলমাল)-ও বড় হতো। অনেক বই সহজ করে "amplify" লেখে, এই প্রশ্নও তাই লিখেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Bridge MAC address দেখে দুই segment-এর মধ্যে দরকারি frame পার করে। এটি Layer 2-র।
   - (b) Gateway **ভিন্ন** ধরনের protocol-এর network জোড়ে ও অনুবাদ করে। প্রশ্নে বলা "same type"-এর উল্টো।
   - (d) Router IP address দেখে আলাদা network-এর মধ্যে packet পাঠায়। এটি Layer 3-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hub = অনেক port-এর repeater।
   - **5-4-3 নিয়ম** (পুরোনো 10 Mbps Ethernet): সর্বোচ্চ 5টি segment, 4টি repeater, আর মাত্র 3টি segment-এ computer।
   - Repeater দিয়ে জোড়া সব segment মিলে একটিই collision domain।

   </blockquote>
   </details>

17. **Which of the following network devices extends the communication range by regenerating signals?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 882]*  
   (a) Router  
   (b) Bridge  
   (c) Repeater  
   (d) Gateway

   answer: c — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Repeater।** "Regenerating signals", অর্থাৎ signal নতুন করে বানানো, কথাটি repeater-এর পরিচয়।

   **আগে বেসিকটা বুঝি**

   Cable বা বাতাস দিয়ে যেতে যেতে signal-এ দুটি সমস্যা হয়: এটি দুর্বল হয়, আর তার সাথে **noise** (বাইরের গোলমাল) মেশে। একসময় প্রাপক বুঝতেই পারে না কোনটা 0 আর কোনটা 1। তাই এক টানে যোগাযোগের একটি সীমা (communication range) আছে।

   ![PC A-র signal দুর্বল হয়ে Repeater-এ আসে, Repeater থেকে আবার জোরালো হয়ে বের হয়](images/computer-networks-repeater-weak-strong-0178.svg)
   *বাম পাশের শেষের ছোট ঢেউ আর ডান পাশের শুরুর বড় ঢেউ মিলিয়ে দেখুন।*

   **এবার প্রশ্নটা সমাধান করি**

   Repeater ঝাপসা হাতের লেখা পড়ে পরিষ্কার কাগজে আবার লিখে দেওয়ার মতো কাজ করে:

   - ধাপ ১: দুর্বল signal নেয়।
   - ধাপ ২: 0 আর 1 আলাদা করে চেনে। Noise এখানেই বাদ পড়ে।
   - ধাপ ৩: সেই 0 আর 1 দিয়ে পুরো শক্তির নতুন signal বানিয়ে পাঠায়।

   ফলে data আরও দূরে যায়, অর্থাৎ range বাড়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Router আলাদা network-এর মধ্যে packet-এর পথ ঠিক করে, IP address দেখে।
   - (b) Bridge একটি LAN-এর দুই অংশ জোড়ে এবং MAC address দেখে frame ছাঁকে।
   - (d) Gateway দুই রকম protocol-এর network-এর মধ্যে অনুবাদ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Device | মূল কাজ | Layer |
   |---|---|---|
   | Repeater | signal নতুন করে বানানো | 1 |
   | Hub | সব port-এ signal পাঠানো | 1 |
   | Bridge | দুই segment-এর মধ্যে frame ছাঁকা | 2 |
   | Switch | ঠিক port-এ frame পাঠানো | 2 |
   | Router | আলাদা network জোড়া | 3 |

   - ঘরের Wi-Fi range extender-ও একই ধারণায় তারবিহীন network-এর এলাকা বাড়ায়।

   </blockquote>
   </details>

18. **Which device operates at Layer 2 of OSI? [ কোন ডিভাইস OSI Layer 2-এ কাজ করে?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 218]*  
   (a) Switch  
   (b) Hub  
   (c) Router  
   (d) Modem

   answer: a — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Switch।** Switch frame-এর MAC address পড়ে কাজ করে, আর সেটিই OSI Layer 2-র কাজ।

   **আগে বেসিকটা বুঝি**

   **OSI model** হলো network-এর কাজকে ৭টি ধাপে ভাগ করে বোঝার একটি নকশা। নিচ থেকে উপরে: Physical (1), Data Link (2), Network (3), Transport (4), Session (5), Presentation (6), Application (7)।

   **Layer 2, Data Link layer**-এর কাজ একই LAN-এর ভেতরে এক device থেকে আরেক device-এ data পৌঁছানো। এখানে:

   - data-র টুকরার নাম **frame**।
   - ঠিকানা হলো **MAC address**, অর্থাৎ network card-এর hardware নম্বর।

   **এবার প্রশ্নটা সমাধান করি**

   একটি চিঠি দিয়ে ভাবুন:

   - ধাপ ১: Hub ও modem খাম খোলেও না, ঠিকানাও পড়ে না। শুধু signal নিয়ে কাজ করে। তাই **Layer 1**।
   - ধাপ ২: Switch খামের MAC address পড়ে এবং ঠিক port-এ দেয়। তাই **Layer 2**। এটিই উত্তর।
   - ধাপ ৩: Router আরও ভেতরের IP address পড়ে। তাই **Layer 3**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Hub Layer 1-এর। যা পায়, বাকি সব port-এ পাঠিয়ে দেয়। Switch-এর মতো দেখতে বলে ভুল হয় বেশি।
   - (c) Router Layer 3-এর। আলাদা network-এর মধ্যে packet পাঠায়।
   - (d) Modem digital data-কে line-এর উপযোগী analog signal-এ বদলায়, আবার ফিরিয়ে আনে। তাই একে Layer 1-এ ধরা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Layer | Device | ঠিকানা |
   |---|---|---|
   | 1 Physical | hub, repeater, modem | নেই |
   | 2 Data Link | switch, bridge | MAC |
   | 3 Network | router | IP |
   | 2 ও 3 | Layer 3 switch | MAC ও IP |

   - Hub-এর সব port মিলে একটি collision domain; switch-এর প্রতিটি port-এ আলাদা।
   - Data-র নাম: Layer 1 bit, Layer 2 frame, Layer 3 packet, Layer 4 segment।

   </blockquote>
   </details>

19. **Which command loads a new version of the Cisco IOS into a router** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   a) copy flash ftp  
   b) copy ftp flash  
   c) copy flash tftp  
   d) copy tftp flash

   answer: d — copy tftp flash  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) copy tftp flash।** নতুন IOS আসে TFTP server **থেকে**, আর বসে router-এর flash memory-**তে**।

   **আগে বেসিকটা বুঝি**

   - **Cisco IOS:** Cisco router-এর operating system, যেমন PC-র Windows।
   - **Flash:** router-এর যে memory-তে IOS-এর file রাখা থাকে। বিদ্যুৎ গেলেও মোছে না।
   - **TFTP (Trivial File Transfer Protocol):** file আদান-প্রদানের খুব সরল protocol, UDP port 69-এ চলে। TFTP server মানে network-এর যে computer-এ নতুন IOS file রাখা আছে।

   Cisco-র `copy` command-এর নিয়ম একটাই:

   ```text
   copy <কোথা থেকে> <কোথায়>
   ```

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "loads a new version **into a router**", অর্থাৎ file বাইরে থেকে router-এ ঢুকবে।
   - ধাপ ২: কোথা থেকে? TFTP server, তাই প্রথমে `tftp`।
   - ধাপ ৩: কোথায়? Router-এর flash, তাই শেষে `flash`।
   - ধাপ ৪: একসাথে `copy tftp flash`। Router এরপর server-এর IP address ও file-এর নাম জিজ্ঞেস করে। Copy শেষে `reload` দিলে নতুন IOS চালু হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) `copy flash ftp` উল্টো দিকের: router থেকে FTP server-এ। এটি backup নেওয়া।
   - (b) `copy ftp flash`-এর দিক ঠিক, আর অনেক router-এ এটি চলেও। তবে Cisco-র প্রচলিত ও বইয়ে শেখানো command হলো TFTP-রটি, তাই পরীক্ষার উত্তর (d)।
   - (c) `copy flash tftp` পুরোনো IOS-এর backup রাখে TFTP server-এ। (d)-র ঠিক উল্টো, ভুল হয় এখানেই বেশি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Router-এর memory | কী থাকে |
   |---|---|
   | ROM | চালু হওয়ার প্রথম program (bootstrap) |
   | Flash | IOS |
   | NVRAM | startup-config (জমা রাখা setting) |
   | RAM | running-config (এখন চলছে যে setting) |

   - `copy running-config startup-config` = setting স্থায়ীভাবে রাখা।
   - `show version` = IOS-এর version, `show flash` = flash-এ কী আছে।
   - নতুন IOS বসানোর আগে `copy flash tftp` দিয়ে backup নেওয়া ভালো।

   </blockquote>
   </details>

20. **Which device converts digital to analog signal?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) Router  
   (b) Switch  
   (c) Modem  
   (d) Hub

   answer: c — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Modem।** Computer-এর digital signal-কে telephone line-এ চলার মতো analog signal-এ বদলায় modem।

   **আগে বেসিকটা বুঝি**

   - **Digital signal:** শুধু দুটি অবস্থা, 0 আর 1। Light switch-এর মতো, হয় on নয় off। Computer এভাবে কথা বলে।
   - **Analog signal:** ঢেউয়ের মতো একটানা ওঠানামা করে। মানুষের গলার শব্দ যেমন।

   পুরোনো telephone line বানানো হয়েছিল গলার শব্দ নেওয়ার জন্য, অর্থাৎ analog। Computer-এর 0 আর 1 এতে সরাসরি ভালো চলে না। তাই মাঝে একজন অনুবাদক লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   নামেই উত্তর লুকানো: **MO**dulator + **DEM**odulator = **Modem**।

   - ধাপ ১: পাঠানোর পাশে modem 0 আর 1-কে ঢেউয়ের উপর বসায়। একে বলে **modulation** (digital থেকে analog)।
   - ধাপ ২: ঢেউটি telephone line দিয়ে যায়।
   - ধাপ ৩: অন্য পাশের modem ঢেউ থেকে 0 আর 1 বের করে নেয়। একে বলে **demodulation** (analog থেকে digital)।

   ![Computer-এর data modem হয়ে telephone line-এ যায়, অন্য পাশের modem আবার bit-এ ফেরায়](images/computer-networks-modem-telephone-line-communication.png)
   *Line-এর দুই মাথাতেই modem আছে, সেটি দেখুন। ছবি: GeeksforGeeks।*

   প্রশ্নে ধাপ ১-এর কথাই বলা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Router IP address দেখে packet-এর পথ ঠিক করে। Signal-এর ধরন বদলানো তার কাজ নয়।
   - (b) Switch MAC address দেখে LAN-এর ভেতরে frame পাঠায়।
   - (d) Hub digital signal যেমন পায় তেমনই সব port-এ পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Modulation-এর ধরন: **ASK** (ঢেউয়ের উচ্চতা বদলায়), **FSK** (frequency বদলায়), **PSK** (phase বদলায়), **QAM** (উচ্চতা ও phase দুটোই)।
   - Modem-এর গতি মাপা হয় bps (bit per second)-এ।
   - Dial-up modem-এর সর্বোচ্চ গতি 56 kbps।
   - ঘরের "Wi-Fi router"-এ অনেক সময় modem ও router একই বাক্সে থাকে, কিন্তু কাজ দুটি আলাদা।

   </blockquote>
   </details>

21. **নিচের কোনটি নেটওয়ার্ক ডিভাইস নয়? **Ans: Wi-Fi**** *[EGCB Assistant Engineer (ICT) 2022 CMPCT 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Wi-Fi।** Wi-Fi হাতে ধরা যায় এমন কোনো যন্ত্র নয়, এটি তার ছাড়া data পাঠানোর একটি প্রযুক্তি।

   **আগে বেসিকটা বুঝি**

   - **Network device:** একটি আসল যন্ত্র (hardware), যা network-এর অন্য যন্ত্রগুলোকে জোড়ে বা data পৌঁছে দেয়। যেমন router, switch, hub, repeater, bridge, modem।
   - **Wi-Fi:** radio wave (বেতার ঢেউ) দিয়ে data পাঠানোর নিয়মকানুন। এই নিয়মগুলো লেখা আছে **IEEE 802.11** নামের standard-এ।

   প্রশ্নটিতে অপশন ছাপা নেই, শুধু উত্তর Wi-Fi দেওয়া আছে।

   **এবার প্রশ্নটা সমাধান করি**

   সহজ একটি পরীক্ষা করুন: **"এটি কি টেবিলে রাখা যায়?"**

   - Router, switch, hub: যায়। তাই device।
   - Wi-Fi: যায় না। যা রাখা যায় তা হলো Wi-Fi **ব্যবহার করে** এমন যন্ত্র, যেমন wireless router বা access point।

   ভাষা আর মানুষের পার্থক্যের মতো: বাংলা একটি ভাষা, যিনি বাংলা বলেন তিনি মানুষ। Wi-Fi হলো ভাষা, access point হলো সেই ভাষায় কথা বলা যন্ত্র।

   কথাবার্তায় আমরা বলি "Wi-Fi-টা নষ্ট", আসলে নষ্ট হয় router বা তার সংযোগ। এই অভ্যাস থেকেই ভুলটা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | নাম | Band |
   |---|---|---|
   | 802.11n | Wi-Fi 4 | 2.4 ও 5 GHz |
   | 802.11ac | Wi-Fi 5 | 5 GHz |
   | 802.11ax | Wi-Fi 6 (6 GHz থাকলে 6E) | 2.4 ও 5 GHz |
   | 802.11be | Wi-Fi 7 | 2.4, 5 ও 6 GHz |

   - একই ফাঁদ আরও আছে: Bluetooth, Ethernet, TCP/IP-ও device নয়; এগুলো প্রযুক্তি বা protocol।
   - Ethernet = IEEE 802.3, Bluetooth = IEEE 802.15.1।
   - **Access point** তারবিহীন device-গুলোকে তারের LAN-এর সাথে জোড়ে।

   </blockquote>
   </details>

22. **NIC Stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) Network Interface Card  
   b) Network Interface Circuit  
   c) Network Internal Card  
   d) Network Input Card

   answer: a — Network Interface Card  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Network Interface Card।** Computer-কে network-এর সাথে জোড়ে যে card, তার নাম NIC।

   **আগে বেসিকটা বুঝি**

   Computer নিজে নিজে network-এ যুক্ত হতে পারে না, একটি আলাদা অংশ লাগে। সেটিই NIC। এতে cable লাগানোর port থাকে (Ethernet), অথবা তারবিহীন signal ধরার ব্যবস্থা থাকে (Wi-Fi)। আগে এটি আলাদা card হিসেবে লাগানো হতো, তাই নামে "Card"। এখন বেশিরভাগ computer-এর motherboard-এই থাকে।

   **মনে রাখার সহজ উপায়**

   তিনটি শব্দ ভেঙে নিন:

   - **Network:** যার সাথে জুড়বে।
   - **Interface:** দুটি জিনিসের মিলনস্থল। এখানে এক পাশে computer, অন্য পাশে network।
   - **Card:** circuit বসানো পাতলা board।

   অর্থাৎ "computer আর network-এর মাঝে বসা card"। NIC computer-এর data-কে cable বা বাতাসে চলার signal-এ বদলায়, আবার আসা signal-কে data বানায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "Circuit" শুনতে কাছাকাছি, কিন্তু প্রচলিত পূর্ণরূপ নয়।
   - (c) "Internal" ভুল। I মানে Interface। NIC বাইরেও লাগানো যায়, যেমন USB LAN adapter।
   - (d) "Input" ভুল। NIC data নেয় এবং পাঠায়, দুটোই করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - অন্য নাম: network adapter, LAN card, network interface controller।
   - প্রতিটি NIC-এ কারখানা থেকে একটি **MAC address** দেওয়া থাকে: 48 bit, যার প্রথম 24 bit নির্মাতার পরিচয় (OUI)।
   - NIC কাজ করে OSI Layer 1 ও Layer 2-তে। পরীক্ষায় একটি বেছে নিতে হলে সাধারণত Data Link (Layer 2)।
   - তারের NIC-এ যে connector লাগে তা RJ45।

   </blockquote>
   </details>

23. **Which of the following is a device that is used to connect a number of LANs?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) Bridge  
   b) Switch  
   c) Router  
   d) Repeater

   answer: c — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Router।** কয়েকটি আলাদা LAN-কে জোড়া দিয়ে তাদের মধ্যে data পৌঁছে দেয় router।

   **আগে বেসিকটা বুঝি**

   - **LAN:** একটি অফিস বা ভবনের নিজস্ব network। প্রতিটি LAN-এর সাধারণত নিজের IP address-এর সীমা থাকে, যেমন `192.168.1.x`।
   - **"Connect a number of LANs":** অনেকগুলো LAN-কে একে অন্যের সাথে কথা বলানো। খেয়াল করুন, computer জোড়া নয়, **network** জোড়া।

   ![LAN 1 ও LAN 2-এর মাঝে একটি Router, যা destination IP দেখে পথ ঠিক করে](images/computer-networks-router-two-lans-0179.svg)
   *Router-এর একেক পাশে একেকটি LAN।*

   **এবার প্রশ্নটা সমাধান করি**

   একটি ব্যাংকের Accounts, HR ও IT, তিন বিভাগের তিনটি LAN ধরুন।

   - ধাপ ১: Router-এর তিনটি port-এ তিনটি LAN লাগানো হলো। প্রতিটি port একটি আলাদা network-এ।
   - ধাপ ২: HR-এর PC packet পাঠাল IT-র PC-র জন্য। Router packet-এর IP address পড়ে।
   - ধাপ ৩: **Routing table** (কোন network কোন দিকে, তার তালিকা) দেখে IT-র port-এ পাঠিয়ে দেয়।

   LAN-গুলো জোড়া লাগল, আবার আলাদাও থাকল। এক LAN-এর broadcast অন্যটিতে যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Bridge-ও LAN জোড়ে বলে এটি নিয়ে সন্দেহ হতে পারে। তবে bridge সাধারণত একই ধরনের দুটি LAN segment জুড়ে সেগুলোকে **একটাই** network বানিয়ে ফেলে। অনেক আলাদা LAN জোড়ার কাজে MCQ-র প্রচলিত উত্তর router।
   - (b) Switch একটি LAN-এর ভেতরে অনেক **computer** জোড়ে।
   - (d) Repeater শুধু signal জোরালো করে cable-এর দূরত্ব বাড়ায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - অনেক PC জোড়া = switch; দুই LAN segment জোড়া = bridge; অনেক network জোড়া = router।
   - ভিন্ন **protocol**-এর network জোড়া = gateway।
   - Router = Layer 3, IP address; bridge ও switch = Layer 2, MAC address।
   - Router broadcast domain ভাগ করে; bridge ও সাধারণ switch করে না।

   </blockquote>
   </details>

24. **A proxy server is used as the computer–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
   a) With external access  
   b) Acting as a backup  
   c) Performing file handling  
   d) Accessing user permissions

   answer: a — With external access  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) With external access।** বাইরের network-এ (internet) যাওয়ার সুযোগ থাকে proxy server-এর, আর সে অন্যদের হয়ে সেই কাজ করে দেয়।

   **আগে বেসিকটা বুঝি**

   **Proxy** শব্দের মানে প্রতিনিধি, যে অন্যের হয়ে কাজ করে। অফিসে সবাই বাইরে না গিয়ে একজন পিয়নকে দিয়ে কাজ করালে যেমন হয়। **Proxy server** হলো ভেতরের computer আর internet-এর মাঝে বসা সেই প্রতিনিধি।

   ![অফিসের তিনটি PC Proxy server-এ request পাঠায়, Proxy server internet-এর web server থেকে reply আনে](images/computer-networks-proxy-external-access-0201.svg)
   *ভেতরের PC-গুলোর কোনো তীর সরাসরি internet-এ যায়নি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: PC 1 একটি website চায়। Request যায় proxy server-এ।
   - ধাপ ২: Proxy server নিজে internet থেকে page-টি আনে। বাইরের website দেখে শুধু proxy-র IP address, PC 1-এর নয়।
   - ধাপ ৩: Page-টি PC 1-কে দেয়।
   - ধাপ ৪: অর্থাৎ বাইরে যাওয়ার access আছে proxy server-এর। প্রশ্নের ভাষা একটু অস্পষ্ট, তবে অপশনগুলোর মধ্যে এই অর্থ মেলে শুধু (a)-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Data-র কপি রেখে দেয় **backup server**।
   - (c) File রাখা ও দেওয়ার কাজ **file server**-এর।
   - (d) কে কী ব্যবহার করতে পারবে তা ঠিক করে authentication বা directory server, যেমন Active Directory।

   **পরীক্ষার জন্য মনে রাখুন**

   - Proxy-র আরও কাজ: **cache** (একবার আনা page জমা রেখে দ্রুত দেওয়া), filter (কিছু site আটকানো), log রাখা।
   - **Forward proxy** থাকে client-এর পাশে, client-এর পরিচয় লুকায়।
   - **Reverse proxy** থাকে server-এর সামনে, server লুকায়; load balancing-ও করে।
   - **Transparent proxy** পথেই বসে থাকে, ব্যবহারকারীকে কিছু setting করতে হয় না।
   - প্রচলিত port 8080; Squid নামের proxy-তে 3128।

   </blockquote>
   </details>

25. **A single switch port is considered as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 937]*  
   (a) A separate unicast domain  
   (b) A separate broadcast domain  
   (c) A separate multicast domain  
   (d) A separate collision domain

   answer: d — A separate collision domain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) A separate collision domain।** Switch-এর এক port-এর data আরেক port-এর data-র সাথে ধাক্কা খায় না, তাই প্রতিটি port আলাদা collision domain।

   **আগে বেসিকটা বুঝি**

   - **Collision:** একই তারে দুটি device একসাথে data পাঠালে signal মিশে নষ্ট হয়। একসাথে দুজন কথা বললে যেমন কারও কথাই বোঝা যায় না।
   - **Collision domain:** network-এর যতটুকু জায়গার মধ্যে এমন ধাক্কা লাগতে পারে।
   - **Broadcast domain:** সবার উদ্দেশে পাঠানো বার্তা (broadcast) যতদূর পৌঁছায়।

   **এবার প্রশ্নটা সমাধান করি**

   ![Hub-এর তিনটি PC একটি বড় ঘরে, Switch-এর তিনটি PC তিনটি আলাদা ঘরে](images/computer-networks-hub-switch-collision-0202.svg)
   *বাম পাশে ঘর একটি, ডান পাশে প্রতি port-এ একটি করে।*

   - ধাপ ১: Hub যা পায় সব port-এ পাঠায়। তাই দুই PC একসাথে পাঠালেই ধাক্কা। সব port মিলে **একটি** collision domain।
   - ধাপ ২: Switch শুধু দরকারি port-এ পাঠায়, আর দরকার হলে frame একটু জমা রাখে। তাই এক port-এর ঝামেলা অন্য port-এ যায় না।
   - ধাপ ৩: ফলে একটি port = একটি আলাদা collision domain। 24 port-এর switch-এ collision domain 24টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unicast মানে একজনকে পাঠানো। "Unicast domain" প্রচলিত কোনো মাপ নয়।
   - (b) সবচেয়ে বড় ফাঁদ এটি। Switch broadcast সব port-এ পাঠায়, তাই সব port মিলে broadcast domain **একটিই** (VLAN না থাকলে)।
   - (c) "Multicast domain"-ও port বোঝানোর প্রচলিত শব্দ নয়। Multicast মানে একটি দলকে পাঠানো।

   **পরীক্ষার জন্য মনে রাখুন**

   | Device | Collision domain | Broadcast domain |
   |---|---|---|
   | Hub, Repeater | সব port মিলে 1টি | 1টি |
   | Switch, Bridge | প্রতি port-এ 1টি | সব মিলে 1টি |
   | Router | প্রতি port-এ 1টি | প্রতি port-এ 1টি |

   - প্রতিটি VLAN আলাদা broadcast domain।
   - **Full duplex** (একসাথে পাঠানো ও নেওয়া) চালু থাকলে switch port-এ collision হয়ই না।

   </blockquote>
   </details>

26. **An Ethernet LAN using the OSPF protocol with five attached routers can be called a _______ network.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 933]*  
   (a) Point-to-point  
   (b) Stub  
   (c) Transient  
   (d) Virtual

   answer: c — Transient  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Transient।** পাঁচটি router থাকায় data এক router দিয়ে ঢুকে আরেকটি দিয়ে বেরিয়ে যেতে পারে। এমন "পার হওয়ার" network-ই transient।

   **আগে বেসিকটা বুঝি**

   - **Router:** আলাদা network-গুলোর মধ্যে data পৌঁছে দেয়।
   - **OSPF (Open Shortest Path First):** router-দের একটি protocol। এটি দিয়ে তারা নিজেদের সংযোগের খবর একে অন্যকে জানায়, তারপর সবচেয়ে কম খরচের পথ বের করে।

   খবর দেওয়ার সময় বলতে হয় সংযোগটি কোন ধরনের। বইয়ে OSPF-এর সংযোগ চার রকম:

   | ধরন | কেমন |
   |---|---|
   | Point-to-point | দুটি router সরাসরি জোড়া, মাঝে আর কেউ নেই |
   | Transient | একটি network-এ কয়েকটি router লাগানো |
   | Stub | একটি network-এ মাত্র একটি router |
   | Virtual | administrator-এর setting দিয়ে বানানো সংযোগ, আসল তার নয় |

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে পাঁচ router লাগানো Ethernet LAN (transient), ডানে এক router লাগানো LAN (stub)](images/computer-networks-ospf-transient-stub-0203.svg)
   *Router-এর সংখ্যা গুনুন: পার্থক্যটা সেখানেই।*

   - ধাপ ১: প্রশ্নে "five attached routers"। দুটির বেশি, তাই point-to-point নয়।
   - ধাপ ২: একটির বেশি, তাই stub-ও নয়।
   - ধাপ ৩: Data যেমন Router 1 দিয়ে ঢুকে এই LAN পার হয়ে Router 4 দিয়ে বেরোতে পারে। তাই **transient**।

   OSPF-এর আসল দলিলে (RFC 2328) একই জিনিসের নাম **transit network**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Point-to-point-এ ঠিক দুটি router থাকে।
   - (b) Stub-এ একটি router। কানা গলির মতো, ঢোকা ও বেরোনো একই পথে।
   - (d) Virtual link setting-এ বানানো। Ethernet LAN আসল network।

   **পরীক্ষার জন্য মনে রাখুন**

   - Transient network-এ একজন router নেতা হয়: **DR** (Designated Router), আর সহকারী **BDR**। এতে সবাইকে সবার সাথে খবর চালাচালি করতে হয় না।
   - OSPF একটি **link-state** protocol, পথ খোঁজে **Dijkstra** algorithm দিয়ে।
   - OSPF সরাসরি IP-র উপর চলে, protocol নম্বর 89।
   - ভাগ ভাগ এলাকা (area) থাকলে area 0 হলো backbone।

   </blockquote>
   </details>

27. **Which of the following statements is FALSE regarding a bridge?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. Bridge is a layer 3 device  
   b. Bridge reduces collision domain  
   c. Bridge is used to connect two or more LAN segments  
   d. Bridge reduces broadcast domain

   answer: a — Bridge is a layer 3 device  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Bridge is a layer 3 device।** কথাটি মিথ্যা, কারণ bridge কাজ করে Layer 2-তে।

   **আগে বেসিকটা বুঝি**

   - **Bridge:** একটি LAN-এর দুই অংশের (segment) মাঝে বসে তাদের জোড়ে। নদীর দুই পাড়ের সেতুর মতো।
   - **MAC address:** network card-এর hardware ঠিকানা। এটি **Layer 2**-র জিনিস।
   - **IP address:** network-এর ঠিকানা। এটি **Layer 3**-এর জিনিস।
   - **Collision domain:** যতটুকু জায়গায় দুজনের data ধাক্কা খেতে পারে।
   - **Broadcast domain:** সবার উদ্দেশে পাঠানো বার্তা যতদূর যায়।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে **FALSE** খুঁজতে বলেছে, তাই একে একে দেখি:

   - (a) Bridge প্রতিটি frame-এর MAC address পড়ে ঠিক করে ওপারে পাঠাবে কি না। MAC address মানে Layer 2। তাই "layer 3" কথাটি **মিথ্যা**।
   - (b) Bridge-এর দুই পাশ দুটি আলাদা collision domain হয়ে যায়। একটি বড় এলাকা ভেঙে ছোট হয়, অর্থাৎ কমে। **সত্য**।
   - (c) LAN segment জোড়াই এর মূল কাজ। **সত্য**।
   - (d) এখানে খটকা আছে, নিচে দেখুন।

   **(d) নিয়ে সত্যি কথা:** bridge broadcast আটকায় না, দুই পাশেই পাঠায়। তাই broadcast domain কমে না, অর্থাৎ (d)-ও আসলে মিথ্যা। প্রশ্নে দুটি মিথ্যা কথা থেকে গেছে। দেওয়া উত্তর (a), কারণ ভুল layer বলাটা একেবারে মূল পরিচয়ের ভুল।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) ও (c) bridge-এর সত্য বৈশিষ্ট্য, তাই "false" হিসেবে বাছা যায় না।
   - (d) কঠোরভাবে ধরলে মিথ্যা, তবে প্রশ্নের দেওয়া উত্তর এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Device | Layer | Collision domain ভাগ করে? | Broadcast domain ভাগ করে? |
   |---|---|---|---|
   | Hub, Repeater | 1 | না | না |
   | Bridge, Switch | 2 | হ্যাঁ | না (VLAN ছাড়া) |
   | Router | 3 | হ্যাঁ | হ্যাঁ |

   - Switch = অনেক port-এর bridge।
   - **Brouter** = bridge + router, Layer 2 ও 3 দুটিতেই চলে।

   </blockquote>
   </details>

28. **Which of the following devices takes data sent from one network device and forward it to the destination node based on MAC address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a. Hub  
   b. Modem  
   c. Switch  
   d. Gateway

   answer: c — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Switch।** MAC address দেখে ঠিক যার data তাকেই পৌঁছে দেয় switch।

   **আগে বেসিকটা বুঝি**

   - **Node:** network-এর যেকোনো device। **Destination node** মানে যার কাছে data যাবে।
   - **MAC address:** প্রতিটি network card-এর hardware ঠিকানা, যেমন `00:1A:2B:3C:4D:5E`।
   - **Port:** switch-এ cable লাগানোর জায়গা।

   Switch-এর ভেতরে একটি তালিকা থাকে, নাম **MAC address table**:

   | MAC address | Port |
   |---|---|
   | PC A-র MAC | 1 |
   | PC B-র MAC | 2 |
   | PC C-র MAC | 3 |

   **এবার প্রশ্নটা সমাধান করি**

   তালিকাটি কেউ হাতে লেখে না, switch নিজেই শেখে। PC A data পাঠাচ্ছে PC C-কে:

   - ধাপ ১: Frame এল port 1 দিয়ে। Switch **source** MAC (কে পাঠাল) দেখে লিখে রাখে: "PC A আছে port 1-এ"। এভাবে শেখা হয়।
   - ধাপ ২: এবার **destination** MAC (কার কাছে যাবে) পড়ে তালিকায় খোঁজে। PC C আছে port 3-এ।
   - ধাপ ৩: Frame পাঠায় শুধু port 3-এ।
   - ধাপ ৪: তালিকায় না থাকলে একবার বাকি সব port-এ পাঠায়। একে বলে **flooding**।

   প্রশ্নের "based on MAC address" কথাটিই switch চেনার সূত্র।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Hub কোনো address পড়ে না, সব port-এ পাঠায়।
   - (b) Modem digital ও analog signal-এর মধ্যে বদল করে।
   - (d) Gateway দুই রকম protocol-এর network-এর মধ্যে অনুবাদ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - MAC address = switch ও bridge; IP address = router; কিছুই না = hub।
   - শেখে **source** দেখে, পাঠায় **destination** দেখে। এই জোড়াটি পরীক্ষায় উল্টে দেওয়া হয়।
   - MAC address 48 bit = 6 byte।
   - MAC address table-এর আরেক নাম CAM table।

   </blockquote>
   </details>

29. **Which layer 1 devices can be used to enlarge the area covered by a single LAN segment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 81 (ET: N/A)]*  
   a. Switch only  
   b. RF45 connector only  
   c. Switch and Hub  
   d. Hub and Repeater

   answer: d — Hub and Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Hub and Repeater।** দুটিই Layer 1-এর device, আর দুটিই signal জোরালো করে একই LAN segment-কে বড় করতে পারে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে তিনটি শর্ত একসাথে আছে:

   - **Layer 1 (Physical layer):** যে device শুধু signal নিয়ে কাজ করে, কোনো address পড়ে না।
   - **LAN segment:** LAN-এর এমন একটি অংশ, যেখানে সবাই একই মাধ্যম ভাগ করে ব্যবহার করে।
   - **Enlarge the area:** segment-টি একটাই থাকবে, শুধু আরও দূর পর্যন্ত ছড়াবে।

   দূরে ছড়াতে বাধা হলো **attenuation**, অর্থাৎ দূরত্বের সাথে signal দুর্বল হওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Repeater** দুর্বল signal নিয়ে নতুন করে জোরালো signal পাঠায়। তাই cable আরও লম্বা হতে পারে।
   - ধাপ ২: **Hub** একই কাজ করে অনেক port-এ। এক port-এ যা আসে, জোরালো করে বাকি সব port-এ পাঠায়। তাই একে বলে multiport repeater।
   - ধাপ ৩: দুটির কেউই network-কে ভাগ করে না। Segment একটাই থাকে, শুধু বড় হয়। তিনটি শর্তই মিলল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Switch Layer 2-র device। তা ছাড়া এটি network-কে port ধরে ভাগ করে ফেলে, একটি segment হিসেবে বড় করে না।
   - (b) Connector শুধু তারের মাথায় লাগানোর প্লাগ। Signal জোরালো করে না। ("RF45" ছাপার ভুল, আসলে RJ45।)
   - (c) Hub ঠিক আছে, কিন্তু switch Layer 2-র। একটি ভুল থাকলেই অপশন বাদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Layer 1: repeater, hub, cable, connector, modem।
   - Twisted pair Ethernet-এ এক segment সর্বোচ্চ 100 m।
   - Hub বা repeater লাগালে collision domain **বড়** হয়। বেশি PC = বেশি ধাক্কা = ধীর network।
   - পুরোনো 10 Mbps Ethernet-এর **5-4-3 নিয়ম**: 5 segment, 4 repeater, 3টি segment-এ PC।
   - এই কারণে এখন hub-এর জায়গায় switch ব্যবহার হয়।

   </blockquote>
   </details>

30. **Using Loopbacks (plug) which task can be done from the given list?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a) measuring voltage  
   b) Test serial and parallel port  
   c) Check series connectivity  
   d) Check resistivity

   answer: b — Test serial and parallel port  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Test serial and parallel port।** Loopback plug port-এর পাঠানো data আবার সেই port-এই ফিরিয়ে দেয়, তাই port নিজেই নিজেকে পরীক্ষা করতে পারে।

   **আগে বেসিকটা বুঝি**

   - **Port:** computer-এর গায়ে cable লাগানোর জায়গা।
   - **Serial port:** data পাঠায় এক bit-এর পেছনে এক bit, এক সারিতে।
   - **Parallel port:** একসাথে কয়েকটি bit পাঠায়, কয়েকটি তার দিয়ে। পুরোনো printer এতে লাগত।
   - **Loopback plug:** ছোট একটি প্লাগ, যার ভেতরে **পাঠানোর** pin আর **নেওয়ার** pin জোড়া দেওয়া।

   "Loop back" মানে ঘুরে ফিরে আসা। পাহাড়ে চিৎকার করে নিজের প্রতিধ্বনি শোনার মতো।

   **এবার প্রশ্নটা সমাধান করি**

   ![Serial port-এর transmit pin থেকে data বের হয়ে loopback plug ঘুরে receive pin-এ ফিরছে](images/computer-networks-loopback-plug-0207.svg)
   *লাল পথটি অনুসরণ করুন: বের হয়ে আবার একই port-এ ঢুকছে।*

   - ধাপ ১: সন্দেহ করছেন port নষ্ট। সেখানে loopback plug লাগালেন।
   - ধাপ ২: পরীক্ষার software কিছু data পাঠাল, ধরুন `HELLO`।
   - ধাপ ৩: একই `HELLO` ফিরে এলে port পাঠাতেও পারে, নিতেও পারে। না এলে port-এ সমস্যা।

   অন্য কোনো device লাগল না, তাই দোষ port-এর নাকি অন্য device-এর, তা নিয়ে সন্দেহ থাকে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Voltage মাপা হয় voltmeter বা **multimeter** দিয়ে।
   - (c) তার কোথাও ছেঁড়া কি না দেখা হয় **cable tester** বা multimeter-এর continuity mode দিয়ে।
   - (d) Resistance মাপা হয় **ohmmeter** বা multimeter দিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - RS-232 serial port-এ জোড়া হয় **pin 2 ও pin 3** (একটি পাঠায়, একটি নেয়)।
   - Network card-এর RJ45 port পরীক্ষার জন্যও loopback plug আছে।
   - **Loopback address** আলাদা জিনিস: `127.0.0.1` (IPv6-এ `::1`)। এটি software-এর পরীক্ষা, কোনো প্লাগ লাগে না।
   - `ping 127.0.0.1` সফল মানে নিজের TCP/IP ঠিক আছে।

   </blockquote>
   </details>

**Which one is the output of the above program?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)]*  
   ```c
   #include<stdio.h>
   struct Testnode {
   char x,yxz;
   }
   int main() {
   struct Testnode node1 = {'1','2','c+3'};
   struct Testnode node2 = &node1;
   printf("%c,%c",*((char*)node2+1),*((char*)node2+2));
   return 0;
   }
   ```
   a) 0, f  
   b) 0, c+3  
   c) ‘0’, ‘c+6’  
   d) ‘0’, ‘f’

   answer: a — 0, f  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 0, f।** Program-টি struct-এর দ্বিতীয় ও তৃতীয় ঘরের অক্ষর ছাপায়: `0` আর `'c'+3`, অর্থাৎ `f`।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের code-এ ছাপার ভুল আছে, যেমন লেখা আছে তেমন চলবে না। এটি GATE 2018-এর একটি পরিচিত প্রশ্নের বদলানো রূপ। উত্তর (a)-র সাথে মেলে এমন ঠিক code:

   ```c
   struct Testnode { char x, y, z; };
   struct Testnode node1 = {'1', '0', 'c'+3};
   struct Testnode *node2 = &node1;
   printf("%c,%c", *((char*)node2+1), *((char*)node2+2));
   ```

   - **struct:** কয়েকটি মান একসাথে রাখার বাক্স। এখানে তিনটি ঘর: `x`, `y`, `z`।
   - **char:** একটি অক্ষর রাখে, জায়গা নেয় 1 byte।
   - **Pointer** (`node2`): মান নয়, memory-র ঠিকানা রাখে। `&node1` মানে node1-এর ঠিকানা।
   - **`*`:** সেই ঠিকানায় গিয়ে মানটি আনো।

   | শুরু থেকে দূরত্ব | ঘর | মান |
   |---|---|---|
   | +0 | `x` | `'1'` |
   | +1 | `y` | `'0'` |
   | +2 | `z` | `'c'+3` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `'c'+3` বের করি। অক্ষর memory-তে সংখ্যা হিসেবে থাকে (ASCII)। `'c'` = 99, তাই 99 + 3 = 102, আর 102 মানে `'f'`। গুনেও দেখা যায়: c-এর পর d, e, f।
   - ধাপ ২: `(char*)node2` ঠিকানাটিকে char-এর ঠিকানা ধরে। তাই `+1` মানে ঠিক 1 byte সামনে।
   - ধাপ ৩: `*((char*)node2+1)` = `y` = `0`।
   - ধাপ ৪: `*((char*)node2+2)` = `z` = `f`।
   - ধাপ ৫: Output `0` ও `f`, অর্থাৎ (a)।

   **ছাপার ভুলগুলো:** `yxz` হবে `y,z`; struct-এর শেষে `;` নেই; `node2`-এর আগে `*` নেই; `'c+3'` হবে `'c'+3`। আর দ্বিতীয় মান ছাপা আছে `'2'`। সেটি সত্যিই `'2'` হলে output হতো `2,f`, যা কোনো অপশনে নেই। তাই ধরা হয়েছে মানটি `'0'`।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `c+3` ছাপা হয় না। যোগটি আগেই হয়ে `f` হয়ে যায়।
   - (c) ও (d)-তে quote চিহ্ন আছে। `%c` শুধু অক্ষরটি ছাপায়, quote ছাপায় না। (c)-এর `c+6` হিসাবেও নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - ASCII: `'0'` = 48, `'A'` = 65, `'a'` = 97।
   - `char`-এ সংখ্যা যোগ করলে বর্ণমালায় তত ঘর এগোয়।
   - Pointer + 1 মানে তার type-এর এক ঘর। `char*`-এ 1 byte, কিন্তু `struct Testnode*`-এ পুরো struct (এখানে 3 byte)।
   - `(char*)` cast না থাকলে `node2+1` struct-এর বাইরে চলে যেত।

   </blockquote>
   </details>

31. **Which information is wrong for Switch?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*  
   a) Stores MAC address table  
   b) Operates of Data Link Layer  
   c) Forward the packet to intendent computer  
   d) Has no memory

   answer: d — Has no memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Has no memory।** Switch-কে মনে রাখতে হয় কোন computer কোন port-এ আছে, তাই memory ছাড়া তার চলেই না।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে **wrong** অর্থাৎ ভুল তথ্যটি খুঁজতে বলেছে।

   **Switch** একটি LAN-এর computer-গুলোকে জোড়ে এবং data ঠিক computer-এ পৌঁছে দেয়। Memory-র দরকার হয় দুই কাজে:

   - **MAC address table:** কোন MAC address (network card-এর hardware ঠিকানা) কোন port-এ, তার তালিকা।
   - **Buffer:** বের হওয়ার port ব্যস্ত থাকলে frame-কে একটু অপেক্ষায় রাখার জায়গা।

   **এবার প্রশ্নটা সমাধান করি**

   - (a) MAC address table রাখে: **সত্য**। এটি দেখেই সে port ঠিক করে।
   - (b) Data Link Layer-এ কাজ করে: **সত্য**। MAC address ও frame দুটিই Layer 2-র।
   - (c) যার data তার কাছেই পাঠায়: **সত্য**। Hub-এর মতো সবাইকে দেয় না।
   - (d) Memory নেই: **মিথ্যা**। (a) সত্য হলে তালিকাটি তো কোথাও রাখতে হবে! অর্থাৎ (a) আর (d) একসাথে সত্য হতে পারে না। এই বুদ্ধিতেই উত্তর ধরা যায়।

   (অপশনে "of" ও "intendent" ছাপার ভুল; হবে "at" ও "intended"।)

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b), (c) তিনটিই switch-এর ঠিক তথ্য। প্রশ্ন ভুলটি চেয়েছে, তাই এগুলো উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - "No memory" কথাটি **hub**-এর বেলায় সত্য। Hub কিছু মনে রাখে না, সব port-এ পাঠায়।
   - Switch-এর frame পাঠানোর তিন নিয়ম:

   | নিয়ম | কতটা পড়ে পাঠায় |
   |---|---|
   | Store-and-forward | পুরো frame, ভুল আছে কি না দেখে |
   | Cut-through | শুধু destination MAC পর্যন্ত; সবচেয়ে দ্রুত |
   | Fragment-free | প্রথম 64 byte |

   - অচেনা destination বা broadcast হলে switch বাকি সব port-এ পাঠায় (**flooding**)।

   </blockquote>
   </details>

32. **Which of the following statements about connecting device between LANs is accurate?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 184 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 993]*  
   a) Gateway converts the protocols of the first to third layers of the OSI basic reference model  
   b) Bridge relays frames based on IP address  
   c) Repeater extends transmission distance by amplifying the signal between segments of the same type  
   d) Router relays frames based on MAC address

   answer: c — Repeater extends transmission distance by amplifying the signal between segments of the same type  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Repeater extends transmission distance by amplifying the signal between segments of the same type।** চারটি কথার মধ্যে শুধু এটিতেই device আর তার কাজ ঠিকমতো মিলেছে।

   **আগে বেসিকটা বুঝি**

   LAN জোড়া দেওয়ার device চারটি। প্রতিটির একটি নির্দিষ্ট স্তর (OSI layer) আছে, আর সেই স্তরের জিনিসই সে পড়তে পারে:

   | Device | Layer | কী দেখে কাজ করে |
   |---|---|---|
   | Repeater | 1, Physical | শুধু signal |
   | Bridge | 2, Data Link | MAC address |
   | Router | 3, Network | IP address |
   | Gateway | সব layer পর্যন্ত | protocol অনুবাদ |

   - **MAC address:** network card-এর hardware ঠিকানা।
   - **IP address:** network-এর ঠিকানা।
   - **Relay:** এক পাশ থেকে নিয়ে অন্য পাশে পৌঁছে দেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি কথাকে টেবিলের সাথে মেলাই:

   - ধাপ ১: (a) বলে gateway শুধু 1 থেকে 3 layer-এর protocol বদলায়। টেবিলে gateway উপরের layer পর্যন্ত যায়। মেলে না।
   - ধাপ ২: (b) বলে bridge, IP address। টেবিলে MAC address। মেলে না।
   - ধাপ ৩: (c) বলে repeater signal জোরালো করে দূরত্ব বাড়ায়, একই ধরনের segment-এর মধ্যে। **মেলে**।
   - ধাপ ৪: (d) বলে router, MAC address। টেবিলে IP address। মেলে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Gateway-র আসল কাজ ভিন্ন protocol-এর network-এর মধ্যে অনুবাদ, application layer পর্যন্ত। 3 layer-এ আটকে দেওয়াটা ভুল।
   - (b) আর (d)-তে address দুটি **অদলবদল** করা হয়েছে। Bridge-এর হবে MAC, router-এর হবে IP।

   **পরীক্ষার জন্য মনে রাখুন**

   - ছোট সূত্র: **B-MAC, R-IP**। Bridge = MAC, Router = IP।
   - Repeater আসলে signal নতুন করে বানায় (regenerate); অনেক প্রশ্নে সহজ করে "amplify" লেখা থাকে।
   - Repeater-এর দুই পাশে একই ধরনের network লাগে, কারণ সে অনুবাদ জানে না।
   - Collision domain ভাগ করে bridge, switch, router; broadcast domain ভাগ করে router।

   </blockquote>
   </details>

33. **The BNC connector is a miniature quick connect/disconnect connector that is used for ________ cable.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006]*  
   a) Ribbon Electric  
   b) Shielded/Twisted Pair  
   c) Coaxial  
   d) Fibre Optics

   answer: c — Coaxial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Coaxial।** BNC connector বানানোই হয়েছে coaxial cable-এর মাথায় লাগানোর জন্য।

   **আগে বেসিকটা বুঝি**

   - **Connector:** cable-এর মাথার প্লাগ, যা দিয়ে cable device-এ লাগে। একেক cable-এর connector একেক রকম।
   - **Coaxial cable:** মাঝখানে একটি তামার তার, তার চারপাশে প্লাস্টিকের আবরণ, তার উপর ধাতব জাল (shield), সবার উপরে বাইরের খোসা। বাসার cable TV-র মোটা গোল তারটি এই ধরনের।
   - **Quick connect/disconnect:** দ্রুত লাগানো ও খোলা যায়।

   **মনে রাখার সহজ উপায়**

   BNC-র প্রথম অক্ষর **B = Bayonet**। Bayonet মানে এমন আটকানোর ব্যবস্থা, যেখানে ঠেলে ঢুকিয়ে **সিকি পাক** ঘোরালেই আটকে যায়। পুরোনো কিছু bulb-ও এভাবে holder-এ লাগে। স্ক্রুর মতো বারবার ঘোরাতে হয় না, তাই "quick"।

   CCTV camera-র তারের মাথায় যে গোল ধাতব connector দেখেন, সেটিই BNC। আর সেই তার coaxial।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Ribbon cable চ্যাপ্টা ফিতার মতো, পুরোনো hard disk-এ লাগত। এতে থাকে চ্যাপ্টা, অনেক pin-এর IDC connector।
   - (b) Twisted pair (STP বা UTP) cable-এ লাগে **RJ45**। LAN-এর পরিচিত স্বচ্ছ প্লাগটি।
   - (d) Fibre optic cable আলো দিয়ে data পাঠায়। এতে লাগে ST, SC বা LC connector।

   **পরীক্ষার জন্য মনে রাখুন**

   | Cable | Connector |
   |---|---|
   | Coaxial (CCTV, 10BASE2) | BNC |
   | Coaxial (cable TV) | F-type |
   | Twisted pair (LAN) | RJ45, 8 pin |
   | Telephone | RJ11 |
   | Fibre optic | ST, SC, LC |

   - **10BASE2** (Thinnet) Ethernet-এ BNC ব্যবহার হতো: 10 Mbps, এক segment প্রায় 185 m।
   - BNC-র পূর্ণরূপ বইয়ে সাধারণত **Bayonet Neill–Concelman** লেখা হয়। নামের উৎস নিয়ে মতভেদ আছে।
   - BNC দুই মানে আসে: 50 ohm ও 75 ohm।

   </blockquote>
   </details>

34. **A system connects a server, two clients and a printer via LAN as shown in the figure below. This system provides access to the data stored in the server from the printer based on the commands issued by a client. If the availability of the server, each of the client and the printer is a, b and c, respectively, what is the availability of the system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 995]*  
   entire system? Note that only one of the two clients need to be in operation and the availability of the LAN is 1.
   ```
   +--------+
   | Server |
   +---+----+
   |
   +-------+-------+
   |               |
   +--+-----+   +-----+--+       +---------+
   | Client |   | Client |       | Printer |
   +--------+   +--------+       +----+----+
   ```
   a) abc  
   b) ab^2c  
   c) a(1-b)^2c  
   d) a(1-(1-b)^2)c

   answer: d — a(1-(1-b)^2)c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) a(1-(1-b)^2)c।** Server ও printer দুটোই লাগবে, কিন্তু দুই client-এর যেকোনো একটি চললেই হবে।

   **আগে বেসিকটা বুঝি**

   **Availability** মানে একটি যন্ত্র কাজ করছে এমন সম্ভাবনা, 0 থেকে 1-এর মধ্যে। যেমন 0.9 মানে ১০০ বারের মধ্যে ৯০ বার চালু পাবেন। তাহলে বন্ধ থাকার সম্ভাবনা 1 − 0.9 = 0.1।

   যন্ত্রগুলো দুইভাবে সাজানো থাকতে পারে:

   - **Series (সবাইকে লাগবে):** একটি নষ্ট হলেই সব বন্ধ। সম্ভাবনাগুলো **গুণ** হয়।
   - **Parallel (যেকোনো একটি হলেই চলে):** সবগুলো একসাথে নষ্ট হলে তবেই বন্ধ। তাই আগে "সব নষ্ট" বের করে 1 থেকে বাদ দিই।

   ![Server a, তারপর parallel-এ দুই client b, তারপর printer c](images/computer-networks-availability-blocks-0212.svg)
   *মাঝে দুটি পথ আছে, যেকোনো একটি দিয়ে গেলেই হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি client **বন্ধ** থাকার সম্ভাবনা = 1 − b।
   - ধাপ ২: দুটি client-ই একসাথে বন্ধ = (1 − b) × (1 − b) = (1 − b)²।
   - ধাপ ৩: অন্তত একটি client চালু = 1 − (1 − b)²।
   - ধাপ ৪: Server (a), client-জোড়া আর printer (c), তিনটিই লাগবে। তাই গুণ:

   $$A = a \times \left(1-(1-b)^2\right) \times c$$

   - ধাপ ৫: LAN-এর availability 1। 1 দিয়ে গুণ করলে কিছু বদলায় না।

   **সংখ্যা বসিয়ে যাচাই:** a = b = c = 0.9 ধরুন। Client-জোড়া = 1 − 0.1² = 0.99। পুরো system = 0.9 × 0.99 × 0.9 = 0.8019।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) abc = 0.729। এখানে ধরা হয়েছে client একটাই। বাড়তি client-এর সুবিধা বাদ গেছে।
   - (b) ab²c = 0.6561। এখানে দুই client-কেই চালু থাকতে হবে, কিন্তু প্রশ্নে একটি হলেই চলে।
   - (c) a(1−b)²c = 0.0081। (1−b)² হলো দুই client-ই **বন্ধ** থাকার সম্ভাবনা, অর্থাৎ উল্টোটা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Series: A₁ × A₂ × ...; যত বাড়ে, availability তত কমে।
   - Parallel, একই রকম n টি: 1 − (1 − A)ⁿ; যত বাড়ে, availability তত বাড়ে।
   - প্রশ্নে "only one needs to be in operation" মানেই parallel।
   - Availability = MTBF / (MTBF + MTTR)। MTBF = দুই নষ্ট হওয়ার মাঝের গড় সময়, MTTR = সারাতে গড় সময়।

   </blockquote>
   </details>

35. **What device separates a single network into two segments but lets the two segments appear as one to higher protocols?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 219 (ET: N/A)]*  
   A) Switch  
   B) Bridge  
   C) Gateway  
   D) Router

   answer: B — Bridge  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Bridge।** Bridge নিচের স্তরে network-কে দুই ভাগ করে, কিন্তু উপরের স্তরের কাছে সেটি একটাই network থাকে।

   **আগে বেসিকটা বুঝি**

   - **Segment:** network-এর একটি অংশ।
   - **Protocol:** device-গুলোর কথা বলার নিয়ম। **Higher protocol** মানে Layer 2-র উপরের নিয়ম, যেমন IP ও TCP।
   - **Bridge:** Layer 2-র device। MAC address (network card-এর hardware ঠিকানা) দেখে, কিন্তু IP address নিয়ে মাথা ঘামায় না।

   **এবার প্রশ্নটা সমাধান করি**

   ![Bridge-এর দুই পাশে Segment 1 ও Segment 2, বাইরে একটি দাগ দিয়ে দেখানো: IP-র চোখে একটাই network](images/computer-networks-bridge-two-segments-0213.svg)
   *ভেতরে দুটি ভাগ, বাইরের দাগ-কাটা ঘর একটাই।*

   - ধাপ ১: "separates a single network into two segments"। PC A, PC B-কে data পাঠালে bridge দেখে দুজনই এক পাশে, তাই ওপারে পাঠায় না। দুই পাশের ভিড় আলাদা হলো।
   - ধাপ ২: PC A, PC C-কে পাঠালে bridge frame ওপারে পার করে দেয়।
   - ধাপ ৩: "appear as one to higher protocols"। দুই পাশের IP network একটাই, আর PC-গুলো টেরই পায় না মাঝে bridge আছে। এ জন্য একে **transparent bridge** বলে।

   দুটি শর্তই মেলে bridge-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Switch আসলে অনেক port-এর bridge, তাই খুব কাছাকাছি। তবে "**two** segments" কথাটি বইয়ে bridge-এর পরিচয়।
   - (C) Gateway ভিন্ন protocol-এর network জোড়ে ও অনুবাদ করে। দুই পাশ আলাদাই থাকে।
   - (D) Router দুই পাশকে দুটি আলাদা IP network বানায়। তাই উপরের protocol-এর কাছে এক মনে হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bridge: collision domain **ভাগ করে**, broadcast domain **ভাগ করে না**। এই প্রশ্নটি আসলে এটাই ঘুরিয়ে বলেছে।
   - Router: দুটোই ভাগ করে।
   - Bridge নিজে নিজেই MAC address শেখে, কাউকে লিখে দিতে হয় না।
   - একাধিক bridge-এ ঘুরপথ হলে **STP** (IEEE 802.1D) loop ভাঙে।

   </blockquote>
   </details>

36. **সাধারণত Star topology LAN এর central controller কে কি বলা হয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) Node  
   B) Hub  
   C) Router  
   D) Modem

   answer: B — Hub  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Hub।** Star topology-তে সব computer-এর তার মাঝের যে যন্ত্রে এসে মেলে, বইয়ে তার নাম hub।

   **আগে বেসিকটা বুঝি**

   - **LAN:** একটি অফিস বা ভবনের ভেতরের network।
   - **Topology:** device-গুলো কোন নকশায় জোড়া লাগানো।
   - **Star topology:** মাঝে একটি যন্ত্র, চারপাশে computer। প্রতিটি computer থেকে একটি আলাদা cable মাঝখানে যায়। উপর থেকে দেখলে তারার মতো।
   - **Central controller:** মাঝের সেই যন্ত্র, যার ভেতর দিয়ে সব data যায়।

   ![পাঁচটি device আলাদা cable দিয়ে মাঝের hub-এর সাথে জোড়া](images/computer-networks-star-topology.webp)
   *মাঝের যন্ত্রটি দেখুন: সেটিই hub। ছবি: GeeksforGeeks।*

   **মনে রাখার সহজ উপায়**

   ইংরেজিতে **hub** শব্দের আসল মানে চাকার মাঝের অংশ, যেখানে সব spoke (কাঠি) এসে মেলে। Star-এর চেহারাও তাই: মাঝে hub, চারপাশে তার। "Transport hub" বলতেও আমরা এমন জায়গা বুঝি, যেখানে সব পথ এসে মেলে।

   এখনকার অফিসে মাঝে সাধারণত **switch** থাকে, কারণ সে শুধু ঠিক computer-এই data পাঠায়। কিন্তু অপশনে switch নেই, আর বইয়ের প্রচলিত উত্তর hub।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Node হলো network-এর যেকোনো device। চারপাশের computer-গুলোও node, তাই এটি মাঝের যন্ত্রের বিশেষ নাম নয়।
   - (C) Router আলাদা আলাদা network জোড়ে। একটি LAN-এর ভেতরের star-এর কেন্দ্র বোঝাতে এর নাম ব্যবহার হয় না।
   - (D) Modem line-এর জন্য digital ও analog signal-এর মধ্যে বদল করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Topology | n টি device-এ cable | দুর্বলতা |
   |---|---|---|
   | Star | n টি | hub নষ্ট = সব বন্ধ |
   | Bus | 1টি backbone | backbone কাটলে সব বন্ধ |
   | Ring | n টি | এক জায়গায় কাটলে ring থামতে পারে |
   | Full mesh | n(n−1)/2 টি | খরচ সবচেয়ে বেশি |

   - Star-এ একটি cable নষ্ট হলে শুধু একটি computer বাদ পড়ে।
   - Hub Layer 1-এর device, switch Layer 2-র।

   </blockquote>
   </details>

37. **Bridge is a ________ device.** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Layer-2  
   (b) Layer-3  
   (c) Layer-1  
   (d) Layer-2 and Layer-3

   answer: a — Layer-2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Layer-2।** Bridge MAC address দেখে সিদ্ধান্ত নেয়, আর MAC address হলো Layer 2 অর্থাৎ Data Link layer-এর ঠিকানা।

   **আগে বেসিকটা বুঝি**

   **OSI model** network-এর কাজকে ৭টি layer-এ ভাগ করে। Device-এর layer ঠিক হয় সে data-র **কতটা ভেতর পর্যন্ত পড়ে** তা দিয়ে:

   - **Layer 1 (Physical):** শুধু signal। কিছুই পড়ে না।
   - **Layer 2 (Data Link):** **MAC address** পড়ে, যা network card-এর hardware ঠিকানা। Data-র টুকরার নাম frame।
   - **Layer 3 (Network):** আরও ভেতরের **IP address** পড়ে। Data-র টুকরার নাম packet।

   **Bridge** একটি LAN-এর দুই অংশের মাঝে বসে তাদের জোড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি frame bridge-এ এল।
   - ধাপ ২: Bridge destination MAC address পড়ে। প্রাপক ওপাশে থাকলে পার করে, একই পাশে থাকলে পাঠায় না।
   - ধাপ ৩: IP address সে দেখেই না। পড়া থামল Layer 2-তে, তাই bridge **Layer-2** device।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Layer-3-এ চলে **router**, IP address দেখে।
   - (c) Layer-1-এ চলে **hub** ও **repeater**, কোনো address না দেখে।
   - (d) Layer-2 ও Layer-3 দুটিতেই চলে **brouter** বা **Layer 3 switch**। সাধারণ bridge নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Layer | Device | Data-র নাম | ঠিকানা |
   |---|---|---|---|
   | 1 | hub, repeater | bit | নেই |
   | 2 | bridge, switch | frame | MAC, 48 bit |
   | 3 | router | packet | IP (IPv4 হলে 32 bit) |

   - Bridge আর switch একই layer-এর। Switch-এ port বেশি, তাই তাকে multiport bridge বলে।
   - Bridge collision domain ভাগ করে, broadcast domain করে না।

   </blockquote>
   </details>

38. **Device which converts digital signals into sound and sound from telephone handset into digital signals is classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) digital coupler  
   B) analogue coupler  
   C) acoustic coupler  
   D) terminal coupler

   answer: C — acoustic coupler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) acoustic coupler।** Telephone-এর handset-এর সাথে **শব্দ** দিয়ে কথা বলে এই যন্ত্র, আর acoustic শব্দের মানেই "শব্দ-সংক্রান্ত"।

   **আগে বেসিকটা বুঝি**

   - **Handset:** telephone-এর যে অংশ কানে ও মুখে ধরি। এক মাথায় speaker (কানের দিক), অন্য মাথায় microphone (মুখের দিক)।
   - **Digital signal:** computer-এর 0 আর 1।
   - **Coupler:** দুটি জিনিসকে জোড়া লাগায় যা।

   আগের দিনে telephone line-এ নিজের যন্ত্রের তার লাগানো সহজ ছিল না। তাই বুদ্ধি করা হলো: তার না লাগিয়ে handset-কেই computer-এর শব্দ শোনানো হবে।

   **এবার প্রশ্নটা সমাধান করি**

   ![Computer থেকে digital signal যায় acoustic coupler-এ, সেখান থেকে শব্দ হয়ে handset-এ, তারপর phone line-এ](images/computer-networks-acoustic-coupler-0216.svg)
   *দাগ-কাটা তীরগুলো শব্দ, সেখানে কোনো তার নেই।*

   - ধাপ ১: Handset-টি যন্ত্রের দুটি রাবারের খোপে বসানো হয়।
   - ধাপ ২: **পাঠানো:** যন্ত্রটি 0 আর 1-কে আলাদা সুরে বাজায়। Handset-এর microphone তা শুনে line-এ পাঠায়। এটি প্রশ্নের "digital signals into sound"।
   - ধাপ ৩: **নেওয়া:** ওপাশের সুর handset-এর speaker-এ বাজে। যন্ত্রের microphone শুনে আবার 0 আর 1 বানায়। এটি "sound into digital signals"।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) "digital coupler" নামে এই কাজের প্রচলিত যন্ত্র নেই। Digital দিকটি কাজের অর্ধেক মাত্র।
   - (B) "analogue coupler"-ও প্রচলিত নাম নয়। শব্দ analog ঠিকই, কিন্তু যন্ত্রের নাম এসেছে acoustic থেকে।
   - (D) "terminal coupler" এই কাজের নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Acoustic coupler আসলে পুরোনো ধরনের **modem**-এর অংশ। Modem = modulator + demodulator।
   - গতি খুব কম ছিল, সাধারণত প্রায় 300 bit/s পর্যন্ত; পরে 1200।
   - আশপাশের আওয়াজ ঢুকে data নষ্ট করতে পারত।
   - পরে modem সরাসরি RJ11 cable দিয়ে line-এ লাগায় এর ব্যবহার ফুরিয়ে যায়।
   - প্রশ্নে "sound" আর "telephone handset" একসাথে দেখলেই acoustic coupler।

   </blockquote>
   </details>

39. **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484]*  
   A) analogue modem  
   B) digital modem  
   C) analogue interface  
   D) interface

   answer: D — interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) interface।** দুটি device যেখানে এসে মেলে এবং একে অন্যের সাথে তথ্য দেওয়া-নেওয়া করে, সেই সংযোগস্থলের সাধারণ নাম interface।

   **আগে বেসিকটা বুঝি**

   **Interface** মানে দুটি আলাদা জিনিসের মাঝের মিলনস্থল। যেমন দেয়ালের socket: একদিকে বিদ্যুতের লাইন, অন্যদিকে আপনার charger। Socket-টি আছে বলেই দুটো জোড়া লাগে।

   Computer-এ interface তিন রকম দেখা যায়:

   - **Hardware interface:** হাতে ধরা যায়। যেমন USB port, বা NIC (Network Interface Card, যে card দিয়ে computer network-এ যুক্ত হয়)।
   - **Software interface:** দুটি program-এর কথা বলার নিয়ম। যেমন API (Application Programming Interface)।
   - **User interface:** মানুষ আর computer-এর মাঝের অংশ। যেমন screen-এর button ও menu।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে লেখা "hardware **or** software"। তাই উত্তরটি এমন শব্দ হতে হবে যা দুটোকেই বোঝায়।
   - ধাপ ২: আরও লেখা "connect two devices", মানে কাজটি জোড়া লাগানো।
   - ধাপ ৩: Hardware আর software দুই দিকেই চলে, এমন সাধারণ শব্দ একটিই: **interface**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) ও (B) Modem একটি নির্দিষ্ট hardware device। এটি digital আর analog signal-এর মধ্যে রূপান্তর করে। যেকোনো সংযোগের সাধারণ নাম এটি নয়।
   - (C) analogue interface শুধু analog signal-এর সংযোগ। প্রশ্নে কোনো signal-এর ধরন বেঁধে দেওয়া নেই, তাই এটি বেশি সংকীর্ণ।

   **পরীক্ষার জন্য মনে রাখুন**

   - NIC = computer আর network-এর মাঝের hardware interface।
   - API = দুটি software-এর মাঝের interface।
   - Interface হলো মিলনস্থল, আর protocol হলো কথা বলার নিয়ম।
   - Serial interface-এ একবারে একটি bit যায় (যেমন USB)। Parallel interface-এ একসাথে অনেক bit যায় (যেমন পুরোনো printer port)।

   </blockquote>
   </details>

40. **কোন device টি Broadcast traffic আটকাতে পারে?** *[BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 448]*  
   A) Hub  
   B) Router  
   C) Switch  
   D) RJ45

   answer: B — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Router।** Router এক network-এর broadcast অন্য network-এ যেতে দেয় না।

   **আগে বেসিকটা বুঝি**

   **Broadcast** মানে একজনের পাঠানো message network-এর **সবাই** পাওয়া। একটি ঘরে শিক্ষক জোরে বললে যেমন সবাই শোনে। যেমন একটি PC জানতে চায় "এই IP address কার?" তখন সে সবাইকে জিজ্ঞেস করে। এই broadcast-এর ঠিকানা `FF:FF:FF:FF:FF:FF`।

   এই ডাক যতদূর পৌঁছায়, সেই এলাকার নাম **broadcast domain**। ঘরের দেয়াল যেমন শব্দ আটকায়, network-এ সেই দেয়ালের কাজ করে router।

   ![Network A-এর PC 1-এর broadcast switch পার হয়ে PC 2 ও router পর্যন্ত যায়; router সেটি Network B-তে পাঠায় না](images/computer-networks-router-stops-broadcast-0218.svg)
   *লাল ক্রসটি দেখুন: broadcast router পর্যন্ত এসে থেমে গেছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Hub আর switch একই network-এর ভেতরে কাজ করে। তাই "সবাইকে দাও" লেখা frame তারা সবাইকেই দেয়।
   - ধাপ ২: Router **আলাদা আলাদা network** জোড়া লাগায়। এক network-এর ভেতরের ডাক অন্য network-এর কাজে লাগে না।
   - ধাপ ৩: তাই router স্বাভাবিক অবস্থায় broadcast সামনে পাঠায় না। উত্তর **Router**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Hub যা পায়, বাকি সব port-এ কপি করে দেয়। Broadcast-ও ছড়ায়।
   - (C) Switch সাধারণ frame শুধু প্রাপকের port-এ দেয়, কিন্তু broadcast সব port-এ পাঠায়।
   - (D) RJ45 হলো network cable-এর মাথার connector। এটি কিছু আটকাতে বা বাছতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Router broadcast domain ভাগ করে, switch ভাগ করে collision domain।
   - Router-এর প্রতিটি interface একটি আলাদা broadcast domain।
   - Switch-এ **VLAN** (এক switch-কে কয়েকটি আলাদা network-এ ভাগ করা) বানালেও broadcast domain ভাগ হয়।
   - Switch-এর loop-এ broadcast ঘুরতে থাকলে তাকে broadcast storm বলে। এটি ঠেকায় STP।

   </blockquote>
   </details>

41. **How many pairs of stations can simultaneously communicate on Ethernet LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 483], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) 1  
   B) 2  
   C) 3  
   D) Multiple

   answer: A — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 1।** পুরোনো ধরনের Ethernet-এ সবাই একটিই তার ভাগ করে, তাই একবারে শুধু এক জোড়া station কথা বলতে পারে।

   **আগে বেসিকটা বুঝি**

   - **Station:** network-এর যেকোনো computer বা device।
   - **LAN:** একটি ঘর বা ভবনের মতো ছোট এলাকার network।
   - **Ethernet:** তার দিয়ে LAN বানানোর সবচেয়ে প্রচলিত প্রযুক্তি (IEEE 802.3)।

   শুরুর দিকের Ethernet-এ সব station একটিই তারে যুক্ত থাকত। একে বলে **shared medium**। এক মাইক্রোফোনে যেমন একসাথে দুজন কথা বললে কিছুই বোঝা যায় না, এখানেও দুজন একসাথে পাঠালে signal-এ ধাক্কা লাগে। এর নাম **collision**।

   ![একটি shared তারে পাঁচটি station; A পাঠাচ্ছে, E নিচ্ছে, বাকি B, C, D অপেক্ষা করছে](images/computer-networks-shared-ethernet-one-pair-0219.svg)
   *সবুজ পথটি দেখুন: A আর E কথা বলছে, তাই বাকিরা অপেক্ষায়।*

   **এবার প্রশ্নটা সমাধান করি**

   Shared Ethernet চলে **CSMA/CD** নিয়মে:

   - ধাপ ১ (Carrier Sense): পাঠানোর আগে শুনে দেখা, তার খালি আছে কি না।
   - ধাপ ২ (Multiple Access): অনেকে একই তার ব্যবহার করে।
   - ধাপ ৩ (Collision Detection): ধাক্কা লাগলে দুজনই থামে, এলোমেলো সময় অপেক্ষা করে আবার চেষ্টা করে।

   তাহলে এক মুহূর্তে তারে একটিই frame থাকতে পারে। একজন পাঠায়, একজন নেয়: মোট **1 জোড়া**।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 2 ও (C) 3: একাধিক জোড়া মানে একই তারে একাধিক sender, ফলে collision।
   - (D) Multiple সত্য হতো **switch** দেওয়া আধুনিক Ethernet-এ, কারণ সেখানে প্রতিটি port-এর পথ আলাদা। প্রশ্নে switch-এর কথা নেই, আর উত্তরটি পুরোনো shared Ethernet ধরে দেওয়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - Ethernet = IEEE 802.3, CSMA/CD। Wi-Fi = IEEE 802.11, CSMA/**CA** (collision এড়িয়ে চলা)।
   - Ethernet frame সবচেয়ে ছোট 64 byte, সবচেয়ে বড় 1518 byte।
   - পরপর 16 বার চেষ্টা ব্যর্থ হলে CSMA/CD frame-টি ছেড়ে দেয়।
   - Full-duplex switch-এ collision হয় না, তাই CSMA/CD লাগে না।

   </blockquote>
   </details>

42. **A device that allows one of several analog or digital input signals which are to be selected and transmits input that is selected into a single medium is called-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) signal changer  
   B) multiplexer  
   C) de-multiplexer  
   D) digital transmitter

   answer: B — multiplexer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) multiplexer।** অনেকগুলো input থেকে একটিকে বেছে একটিমাত্র output পথে পাঠায় multiplexer।

   **আগে বেসিকটা বুঝি**

   ধরুন চারটি রাস্তা এসে একটি সরু সেতুতে মিলেছে। সেতুর মুখে ট্রাফিক পুলিশ ঠিক করেন, এখন কোন রাস্তার গাড়ি যাবে। **Multiplexer** (সংক্ষেপে MUX) ঠিক এই পুলিশের মতো:

   - **Input:** অনেকগুলো, এখান থেকে signal আসে।
   - **Output:** একটিই, এখান দিয়ে বাছাই করা signal বের হয়।
   - **Select line:** যে তারের মান দেখে MUX বোঝে কোন input-টি নিতে হবে।

   ![চারটি input-এর একটি MUX; select lines = 10 হওয়ায় input 2 output-এ যাচ্ছে](images/computer-networks-multiplexer-select-0220.svg)
   *সবুজ পথটি দেখুন: select line-এ binary 10, অর্থাৎ 2। তাই input 2 পার হলো।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "one of **several** ... input signals", মানে input অনেক।
   - ধাপ ২: "are to be **selected**", মানে একটিকে বাছা হয়।
   - ধাপ ৩: "into a **single** medium", মানে output একটি।
   - ধাপ ৪: অনেক থেকে এক, এই কাজই **multiplexer**-এর। বাছাই করে বলে এর আরেক নাম *data selector*।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) signal changer নামে কোনো প্রচলিত device নেই।
   - (C) de-multiplexer উল্টো কাজ করে: একটি input নিয়ে অনেক output-এর একটিতে পাঠায়।
   - (D) digital transmitter শুধু digital signal পাঠায়, অনেক input থেকে বাছে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - MUX = many-to-one, DEMUX = one-to-many।
   - n টি select line দিয়ে $2^n$ টি input সামলানো যায়। তাই 8-to-1 MUX-এ লাগে 3টি select line।

   এক পথ ভাগ করে অনেক signal পাঠানোকে **multiplexing** বলে:

   | ধরন | কী ভাগ হয় | উদাহরণ |
   |---|---|---|
   | FDM | frequency | radio, cable TV |
   | TDM | সময় | digital telephone |
   | WDM | আলোর wavelength | optical fiber |
   | CDM | code | CDMA mobile |

   </blockquote>
   </details>

43. **Server machine is connected to—** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 245 (ET: N/A)], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1046]*  
   A) Network  
   B) Client  
   C) supercomputer  
   D) Host

   answer: B — Client  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Client।** Server-এর কাজই হলো client-এর অনুরোধের জবাব দেওয়া, তাই server যুক্ত থাকে client-এর সাথে।

   **আগে বেসিকটা বুঝি**

   রেস্তোরাঁর কথা ভাবুন। আপনি খাবার চান, রান্নাঘর খাবার দেয়।

   - **Client** হলো যে চায়। যেমন আপনার browser একটি web page চায়। এই চাওয়াকে বলে **request**।
   - **Server** হলো যে দেয়। যেমন web server সেই page পাঠায়। এই জবাবকে বলে **response**।

   একটি server একসাথে অনেক client-কে সেবা দেয়। এই ব্যবস্থার নাম **client-server model**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Server" শব্দটি এসেছে serve থেকে, মানে সেবা দেওয়া। সেবা নেওয়ার কেউ না থাকলে server-এর অর্থ থাকে না।
   - ধাপ ২: সেই সেবা যে নেয়, তার নাম **client**। Model-টির নামেও দুজনকে জোড়ায় বলা হয়: client-server।
   - ধাপ ৩: তাই প্রশ্নকর্তার চাওয়া উত্তর **Client**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Network: server অবশ্যই network-এ থাকে, তাই এটি দেখে দ্বিধা হওয়া স্বাভাবিক। তবে network হলো মাঝের পথ। প্রশ্নে চাওয়া হয়েছে পথের অন্য প্রান্তে কে আছে।
   - (C) supercomputer খুব দ্রুত এক ধরনের computer। Server-এর সাথে এর বাঁধা কোনো সম্পর্ক নেই।
   - (D) Host মানে network-এর যেকোনো computer। Server নিজেও host, client-ও host। তাই শব্দটি আলাদা করে কিছু বোঝায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Model | কে সেবা দেয় | বৈশিষ্ট্য |
   |---|---|---|
   | Client-server | কেন্দ্রীয় server | দেখাশোনা সহজ, কিন্তু server বন্ধ হলে সেবাও বন্ধ |
   | Peer-to-peer (P2P) | প্রতিটি computer | সবাই একই সাথে client ও server |

   - **Thin client:** নিজে কম কাজ করে, server-এর উপর নির্ভর করে।
   - **Thick (fat) client:** বেশির ভাগ কাজ নিজেই করে।
   - পরিচিত server: web (port 80/443), mail (SMTP 25), FTP (21), DNS (53)।

   </blockquote>
   </details>

44. **In data communication which device converts digital data to analog signal?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1054]*  
   (a) Router  
   (b) Modem  
   (c) Switch  
   (d) HUB

   answer: b — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Modem।** Computer-এর digital data-কে analog signal-এ বদলে লাইনে পাঠায় modem।

   **আগে বেসিকটা বুঝি**

   - **Digital data:** শুধু 0 আর 1। ছবিতে আঁকলে সিঁড়ির মতো খাড়া ওঠা-নামা। Computer এই ভাষাতেই কাজ করে।
   - **Analog signal:** ঢেউয়ের মতো মসৃণ, একটানা। পুরোনো telephone line মানুষের কণ্ঠ বহনের জন্য বানানো, তাই সেখানে analog signal চলে।

   Computer আর telephone line দুই ভাষায় কথা বলে। মাঝে তাই একজন দোভাষী লাগে, সেটিই **modem**। নামটি এসেছে দুটি শব্দ থেকে: **MO**dulator + **DEM**odulator।

   ![PC 1-এর digital signal প্রথম modem-এ analog ঢেউ হয়, telephone line পেরিয়ে দ্বিতীয় modem-এ আবার digital হয়ে PC 2-তে যায়](images/computer-networks-modem-modulation-0222.svg)
   *বাম দিকের modem-এ খাড়া দাগ ঢেউ হয়ে গেল, ডান দিকে আবার খাড়া দাগে ফিরল।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে digital → analog রূপান্তর।
   - ধাপ ২: এই কাজের নাম **modulation**, আর এটি করে sender-এর modem।
   - ধাপ ৩: Receiver-এর modem উল্টোটা করে, analog → digital। সেটি **demodulation**। তাই উত্তর **Modem**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Router IP address দেখে packet এক network থেকে অন্য network-এ পাঠায়।
   - (c) Switch একই LAN-এর ভেতরে MAC address দেখে frame সঠিক port-এ দেয়।
   - (d) HUB পাওয়া signal সব port-এ কপি করে। এদের কারও মূল কাজ signal-এর ধরন বদলানো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Digital → analog = modulation, analog → digital = demodulation।
   - Modulation-এর পদ্ধতি: ASK (amplitude বদলায়), FSK (frequency), PSK (phase), QAM (amplitude ও phase দুটোই)।
   - Telephone line-এর dial-up modem-এর সর্বোচ্চ download গতি 56 kbps (V.90, V.92)।
   - **Codec**-এর কাজ উল্টো ধরনের: কণ্ঠের মতো analog জিনিসকে digital করে, পরে আবার ফিরিয়ে আনে।

   </blockquote>
   </details>

45. **Which of the following devices can be used to break-up a broadcast domain?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 262 (ET: N/A)]*  
   a. Unmanaged switch  
   b. Router  
   c. DHCP Server  
   d. Bridge

   answer: b — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Router।** Router broadcast সামনে পাঠায় না, তাই একটি বড় broadcast domain ভেঙে কয়েকটি ছোট হয়।

   **আগে বেসিকটা বুঝি**

   **Broadcast domain** মানে network-এর সেই এলাকা, যেখানে একজন broadcast (সবার জন্য message) পাঠালে সবাই পায়।

   এলাকা বড় হলে সমস্যা। 500টি PC এক domain-এ থাকলে প্রতিটি broadcast 499টি PC-কে থামিয়ে পড়তে হয়, যদিও বেশির ভাগের সেটি দরকার নেই। তাই এলাকা ভেঙে ছোট করা হয়। প্রশ্নের "break-up" মানে এই ভাঙা।

   **এবার প্রশ্নটা সমাধান করি**

   কোন device broadcast পেলে কী করে, সেটা দেখলেই উত্তর বের হয়:

   | Device | Broadcast পেলে | Broadcast domain ভাঙে? |
   |---|---|---|
   | Hub | সব port-এ পাঠায় | না |
   | Bridge / Switch | সব port-এ পাঠায় | না |
   | Router | অন্য network-এ পাঠায় না | **হ্যাঁ** |

   - ধাপ ১: Switch ও bridge চলে MAC address দেখে (OSI-এর Layer 2)। Broadcast-এর ঠিকানা মানেই "সবাই", তাই তারা সবাইকে দেয়।
   - ধাপ ২: Router চলে IP address দেখে (Layer 3) এবং আলাদা network জোড়া লাগায়। তাই broadcast তার কাছেই শেষ।
   - ধাপ ৩: তিনটি interface-এর router মানে তিনটি আলাদা broadcast domain।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unmanaged switch: এতে কোনো setting করা যায় না, তাই VLAN বানানোও যায় না। Managed switch-এ VLAN দিয়ে broadcast domain ভাঙা যেত। এই ফাঁদের জন্যই "unmanaged" লেখা।
   - (c) DHCP Server device-কে IP address দেয়। Network ভাগ করা এর কাজ নয়।
   - (d) Bridge collision domain ভাঙে, broadcast domain নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Collision domain ভাঙে: bridge, switch, router। Broadcast domain ভাঙে: router এবং VLAN।
   - এক VLAN = এক broadcast domain।
   - নতুন PC DHCP server খোঁজে broadcast দিয়ে। Server router-এর ওপারে থাকলে broadcast পৌঁছায় না, তখন **DHCP relay agent** লাগে।

   </blockquote>
   </details>

46. **A media converter is also known as a-** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 262 (ET: N/A)]*  
   a. transceiver  
   b. hub  
   c. modem  
   d. repeater

   answer: a — transceiver  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) transceiver।** Media converter এক ধরনের তার থেকে signal নেয় আর অন্য ধরনের তারে পাঠায়, অর্থাৎ নেওয়া ও পাঠানো দুটোই করে।

   **আগে বেসিকটা বুঝি**

   Network-এ **media** মানে signal যাওয়ার পথ। দুটি পথ সবচেয়ে বেশি দেখা যায়:

   - **Copper cable:** তামার তার, এর ভেতরে বিদ্যুতের signal চলে।
   - **Fiber optic cable:** কাচের সরু তন্তু, এর ভেতরে আলো চলে।

   বিদ্যুৎ সরাসরি fiber-এ ঢুকতে পারে না। দুই রকম cable জুড়তে তাই মাঝে একটি ছোট যন্ত্র বসে, যেটি বিদ্যুৎকে আলো আর আলোকে বিদ্যুৎ বানায়। এটিই **media converter**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Transceiver** শব্দটি ভাঙুন: **trans**mitter (যে পাঠায়) + re**ceiver** (যে নেয়)।
   - ধাপ ২: Media converter copper দিক থেকে signal **নেয়**, fiber দিকে **পাঠায়**। উল্টো দিকেও একই কাজ করে।
   - ধাপ ৩: নেওয়া আর পাঠানো একই যন্ত্রে, তাই অপশনের মধ্যে মেলে **transceiver**।

   একটি কথা জেনে রাখুন। বাস্তবে শব্দ দুটি হুবহু এক নয়। Media converter হলো আলাদা একটি বাক্স, আর transceiver বলতে সাধারণত ছোট module বোঝায় (যেমন SFP), যেটি switch বা media converter-এর ভেতরে লাগানো হয়। তবু চারটি অপশনের মধ্যে এটিই সবচেয়ে কাছের।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) hub একই ধরনের cable-এ অনেক port-এ signal ছড়ায়, media বদলায় না।
   - (c) modem digital আর analog signal-এর মধ্যে রূপান্তর করে। Copper থেকে fiber-এ নেওয়া তার কাজ নয়।
   - (d) repeater দুর্বল signal আবার তাজা করে, যাতে বেশি দূর যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Media converter কাজ করে OSI-এর Layer 1-এ (Physical), কোনো address পড়ে না।
   - Hub, repeater, media converter, transceiver: চারটিই Layer 1।
   - **SFP** ও **GBIC** হলো switch-এ লাগানোর transceiver module।
   - Fiber-এর connector: SC, ST, LC। Copper-এর connector: RJ45।

   </blockquote>
   </details>

47. **Which of the following commands can be used to find the MAC address of a connecting router?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. arp  
   b. tracer oute  
   c. ping  
   d. ping sweep

   answer: a — arp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) arp।** `arp` command দেখায় কোন IP address-এর MAC address কোনটি, router-এরটিও সেখানে থাকে।

   **আগে বেসিকটা বুঝি**

   প্রতিটি device-এর দুটি ঠিকানা থাকে:

   - **IP address:** network-এ দেওয়া ঠিকানা, বদলানো যায়। যেমন `192.168.1.1`।
   - **MAC address:** network card-এর নিজের ঠিকানা। যেমন `00-1a-2b-3c-4d-5e`।

   একই LAN-এর ভেতরে frame পৌঁছাতে MAC address লাগে। কিন্তু PC সাধারণত জানে শুধু router-এর IP। তখন **ARP** (Address Resolution Protocol) কাজে আসে। PC সবাইকে জিজ্ঞেস করে "192.168.1.1 কার?", আর router নিজের MAC জানিয়ে দেয়।

   PC উত্তরটি একটি ছোট তালিকায় লিখে রাখে, নাম **ARP cache**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আগে router-এর সাথে একবার যোগাযোগ করুন (যেমন `ping 192.168.1.1`), যাতে তার MAC তালিকায় ওঠে।
   - ধাপ ২: তারপর তালিকাটি দেখুন:

   ```text
   C:\> arp -a
     Internet Address      Physical Address      Type
     192.168.1.1           00-1a-2b-3c-4d-5e     dynamic
   ```

   - ধাপ ৩: `Physical Address` ঘরটিই router-এর **MAC address**। তাই উত্তর `arp`।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) এটি আসলে `traceroute`, ছাপার ভুলে "tracer oute" হয়েছে। এটি গন্তব্যে যাওয়ার পথে কোন কোন router পড়ে, তাদের IP দেখায়; MAC নয়।
   - (c) `ping` দেখে অন্য device সাড়া দেয় কি না এবং কত সময় লাগে।
   - (d) ping sweep মানে অনেকগুলো IP-কে পরপর ping করে দেখা, কোনগুলো চালু আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কী দেখায় |
   |---|---|
   | `arp -a` | IP → MAC তালিকা |
   | `ipconfig /all` | নিজের IP ও MAC |
   | `getmac` | নিজের MAC |
   | `tracert` / `traceroute` | পথের router |
   | `nslookup` | নাম → IP |
   | `netstat` | চালু connection ও port |

   - ARP: IP → MAC। RARP: MAC → IP।
   - ARP request যায় broadcast হয়ে (সবার কাছে), reply আসে unicast হয়ে (শুধু একজনের কাছে)।
   - ARP শুধু নিজের LAN-এর device-এর MAC জানায়, দূরের network-এর নয়।

   </blockquote>
   </details>

48. **Which of the following commands would MOST likely be used to list the status of all established TCP connections on port 80?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. netstat-p tcp  
   b. netstat-aupn  
   c. netstat-1  
   d. netstat-p top

   answer: a — netstat-p tcp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) netstat-p tcp।** এই command শুধু TCP connection-গুলো দেখায়, সাথে প্রতিটির port ও অবস্থা।

   **আগে বেসিকটা বুঝি**

   - **TCP connection:** দুটি program-এর মধ্যে তৈরি নির্ভরযোগ্য সংযোগ। Web page আসে এই পথেই।
   - **Port 80:** server-এর কোন program-এর কাছে data যাবে, তার নম্বর হলো port। 80 হলো HTTP অর্থাৎ web server-এর port।
   - **ESTABLISHED:** সংযোগটি এখন চালু, data আসা-যাওয়া করতে পারে।
   - **`netstat`:** network statistics-এর সংক্ষেপ। নিজের computer-এর চালু সংযোগগুলোর তালিকা দেয়।

   `netstat`-এর পরে `-p`, `-a` এমন অক্ষর দিয়ে বলা হয় ঠিক কী দেখতে চাই। Windows-এ `-p`-এর পরে protocol-এর নাম লিখতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Port 80-র web traffic চলে TCP-তে। তাই এমন command চাই যা TCP দেখায়।
   - ধাপ ২: `netstat -p tcp` দিলে এমন output আসে:

   ```text
   Proto  Local Address        Foreign Address     State
   TCP    192.168.1.5:50122    93.184.216.34:80    ESTABLISHED
   ```

   - ধাপ ৩: `:80` আর `ESTABLISHED` লেখা line-গুলোই আমাদের দরকার। শুধু সেগুলো চাইলে `netstat -p tcp | find ":80"` লেখা যায়।

   প্রশ্নের অপশনে `netstat` আর `-p`-এর মাঝে ফাঁক ছাপা হয়নি, আসল command `netstat -p tcp`।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `-aupn`-এর `u` মানে UDP (Linux-এ)। আমাদের দরকার TCP।
   - (c) `-1` নামে কোনো option নেই। সম্ভবত `-l`, যা Linux-এ শুধু listening port দেখায়, চালু সংযোগ নয়।
   - (d) "top" কোনো protocol-এর নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Option | কী দেখায় |
   |---|---|
   | `-a` | সব connection ও listening port |
   | `-n` | নামের বদলে সংখ্যা |
   | `-p tcp` (Windows) | শুধু TCP |
   | `-p` (Linux) | কোন program ব্যবহার করছে |
   | `-r` | routing table |
   | `-s` | protocol অনুযায়ী পরিসংখ্যান |

   - একই `-p` Windows ও Linux-এ আলাদা অর্থ দেয়, পরীক্ষায় এটি ফাঁদ।
   - Linux-এ `netstat`-এর নতুন বিকল্প `ss`।

   </blockquote>
   </details>

49. **A new LAN switch is installed with on fiber ports. Which of the following would a technician need on the new switch to allow compatibility to the existing fiber network?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Router  
   b. Repeater  
   c. Media converter  
   d. Hub

   answer: c — Media converter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Media converter।** নতুন switch-এ fiber লাগানোর জায়গা নেই, আর media converter copper ও fiber-এর মাঝে signal বদলে দেয়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে একটি ছাপার ভুল আছে: "with **on** fiber ports" আসলে "with **no** fiber ports"। মানে নতুন switch-এ কোনো fiber port নেই।

   - **LAN switch:** একই network-এর computer-গুলোকে তার দিয়ে জোড়া লাগায়।
   - **Copper port (RJ45):** সাধারণ network cable লাগে, ভেতরে বিদ্যুতের signal।
   - **Fiber port:** কাচের cable লাগে, ভেতরে আলোর signal।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অফিসের পুরোনো network চলে fiber-এ, অর্থাৎ আলোতে।
   - ধাপ ২: নতুন switch জানে শুধু copper, অর্থাৎ বিদ্যুৎ। সরাসরি জোড়া লাগানো যাবে না।
   - ধাপ ৩: মাঝে এমন যন্ত্র চাই যার একদিকে RJ45, অন্যদিকে fiber port, আর যেটি বিদ্যুৎ ↔ আলো বদলায়।
   - ধাপ ৪: সেই যন্ত্র **media converter**।

   ```text
   নতুন switch --copper--> [Media converter] --fiber--> পুরোনো network
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Router আলাদা IP network জোড়া লাগায়। এখানে সমস্যা network-এর নয়, cable-এর ধরনের।
   - (b) Repeater দুর্বল signal আবার শক্তিশালী করে, তবে একই ধরনের cable-এ।
   - (d) Hub-ও signal শুধু কপি করে ছড়ায়, copper থেকে fiber বানায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Media converter কাজ করে Layer 1-এ (Physical)।
   - Switch-এ **SFP** slot থাকলে fiber module বসিয়েও একই সমস্যা মেটানো যায়।
   - **Single-mode fiber:** সরু core, laser, অনেক দূর যায়। **Multimode fiber:** মোটা core, কম দূরত্ব।
   - Fiber-এ আশপাশের বিদ্যুৎ বা motor-এর বাধা (EMI) লাগে না।

   </blockquote>
   </details>

50. **The task of replacing hubs with switches reduces retransmissions by increasing which of the following?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. Frequency domains  
   b. Broadcast domains  
   c. Domain kiting  
   d. Collision domains

   answer: d — Collision domains  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Collision domains।** Switch-এর প্রতিটি port আলাদা collision domain, তাই সংখ্যা বাড়ে আর ধাক্কা কমে।

   **আগে বেসিকটা বুঝি**

   - **Collision:** দুটি device একই তারে একসাথে পাঠালে signal-এ ধাক্কা লাগে, দুটি data-ই নষ্ট হয়।
   - **Retransmission:** নষ্ট data আবার পাঠানো। এতে network-এর সময় নষ্ট হয়।
   - **Collision domain:** যে এলাকার ভেতরে দুজন একসাথে পাঠালে ধাক্কা লাগবে।

   একটি ঘরে 20 জন একসাথে কথা বললে গোলমাল হবেই। 20 জনকে 20টি আলাদা ঘরে দিলে গোলমাল নেই। **ঘর বাড়ল, গোলমাল কমল**, প্রশ্নের মূল কথা এটাই।

   ![Hub-এ চারটি PC একটি collision domain-এ; switch-এ চারটি PC চারটি আলাদা collision domain-এ](images/computer-networks-hub-vs-switch-collision-0228.svg)
   *দাগ দেওয়া ঘেরগুলো গুনুন: hub-এ 1টি, switch-এ 4টি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Hub** যা পায় সব port-এ পাঠায়। তাই hub-এর সব device মিলে 1টি collision domain।
   - ধাপ ২: **Switch** frame শুধু প্রাপকের port-এ দেয়। প্রতিটি port আলাদা পথ, তাই প্রতিটি port আলাদা collision domain।
   - ধাপ ৩: Hub সরিয়ে switch বসালে domain-এর সংখ্যা 1 থেকে 4 হলো। প্রতি domain-এ device কম, collision কম, retransmission-ও কম।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Frequency domains LAN ভাগ করার কোনো পরিভাষা নয়।
   - (b) Broadcast domains: switch broadcast সব port-এ পাঠায়, তাই সংখ্যা আগের মতোই থাকে। বাড়াতে router বা VLAN লাগে।
   - (c) Domain kiting website-এর নাম নিয়ে একটি অসাধু কৌশল: ফেরত দেওয়ার 5 দিনের মধ্যে নাম মুছে আবার নিবন্ধন, যাতে টাকা না লাগে। LAN-এর সাথে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Device (n টি port) | Collision domain | Broadcast domain |
   |---|---|---|
   | Hub | 1 | 1 |
   | Switch | n | 1 |
   | Router | n | n |

   - Collision domain **বেশি** হওয়া ভালো, broadcast domain-এ device কম থাকা ভালো।
   - Full-duplex switch port-এ collision হয়ই না।

   </blockquote>
   </details>

51. **Which of the following network components would be used to create VLANs?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Routers  
   b. Gateways  
   c. Switches  
   d. Bridges

   answer: c — Switches  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Switches।** VLAN বানানো হয় switch-এর port-গুলোকে আলাদা দলে ভাগ করে।

   **আগে বেসিকটা বুঝি**

   একটি অফিসে 20 port-এর একটি switch আছে। Accounts আর HR দুই বিভাগের PC সেখানেই লাগানো। আপনি চান Accounts-এর PC আর HR-এর PC একে অন্যকে সরাসরি না দেখুক।

   এক উপায় হলো দুটি আলাদা switch কেনা। সস্তা উপায় হলো একই switch-কে setting দিয়ে দুই ভাগ করা। এই কাল্পনিক ভাগের নাম **VLAN** (Virtual LAN)।

   | Port | VLAN | বিভাগ |
   |---|---|---|
   | 1–10 | VLAN 10 | Accounts |
   | 11–20 | VLAN 20 | HR |

   যন্ত্র একটি, কিন্তু network এখন দুটি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরের table-এ দেখুন, VLAN ঠিক হচ্ছে **port** ধরে।
   - ধাপ ২: LAN-এর PC-গুলো যে port-এ লাগে, তা থাকে switch-এ।
   - ধাপ ৩: তাই VLAN বানানোর যন্ত্র **switch**। তবে setting করা যায় এমন switch লাগবে, যাকে **managed switch** বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Routers: দুই VLAN-এর মধ্যে data নিতে router লাগে (inter-VLAN routing)। কিন্তু VLAN তৈরি হয় switch-এ।
   - (b) Gateways ভিন্ন ধরনের network বা protocol-এর মাঝে অনুবাদ করে।
   - (d) Bridges দুটি LAN অংশ জোড়া লাগানোর পুরোনো যন্ত্র। VLAN-এর জন্য এটি ব্যবহার হয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রতিটি VLAN একটি আলাদা **broadcast domain**।
   - VLAN-এর standard **IEEE 802.1Q**। এটি frame-এ 4 byte-এর একটি tag বসায়।
   - VLAN নম্বরের জন্য 12 bit, তাই ব্যবহার করা যায় 1 থেকে 4094।
   - **Access port:** একটি VLAN, PC লাগে। **Trunk port:** অনেক VLAN একসাথে, দুই switch-এর মাঝে লাগে।
   - Cisco switch-এ শুরুতে সব port থাকে VLAN 1-এ।

   </blockquote>
   </details>

52. **Which of the following cables is used to connect multiple layer 2 switches?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Loopback  
   b. Crossover  
   c. Serial  
   d. Rollover

   answer: b — Crossover  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Crossover।** দুটি switch একই ধরনের device, আর একই ধরনের দুটি device জুড়তে crossover cable লাগে।

   **আগে বেসিকটা বুঝি**

   Network cable-এর ভেতরে এক জোড়া তার পাঠানোর জন্য, আরেক জোড়া নেওয়ার জন্য:

   - **TX** (transmit): এই তারে data পাঠানো হয়।
   - **RX** (receive): এই তারে data নেওয়া হয়।

   একজনের মুখ অন্যজনের কানে লাগলে তবেই কথা হয়। তাই একদিকের TX যেতে হবে অন্যদিকের RX-এ।

   - PC পাঠায় pin 1-2 দিয়ে, আর switch 1-2 দিয়ে নেয়। সোজা তারেই মিলে যায়।
   - দুটি switch কিন্তু **দুজনেই** 1-2 দিয়ে নেয় আর 3-6 দিয়ে পাঠায়। সোজা তারে TX গিয়ে TX-এ লাগবে, কেউ শুনবে না।

   ![বামে PC থেকে switch সোজা তার; ডানে দুটি switch-এর মাঝে তার আড়াআড়ি, একটির TX অন্যটির RX-এ](images/computer-networks-crossover-vs-straight-0230.svg)
   *ডান দিকের ছবিতে তার দুটি একে অন্যকে পার হয়েছে। Crossover নামটি এখান থেকেই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Layer 2 switch জুড়তে হবে Layer 2 switch-এর সাথে, অর্থাৎ একই ধরনের device।
   - ধাপ ২: দুজনের TX একই pin-এ, তাই তার আড়াআড়ি করতে হবে।
   - ধাপ ৩: সেই cable-ই **crossover**।

   এখনকার বেশির ভাগ switch-এ **Auto-MDIX** থাকে। এটি নিজেই TX ও RX বদলে নেয়, তাই সোজা cable-ও চলে। পরীক্ষায় Auto-MDIX বলা না থাকলে নিয়মের উত্তর crossover।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Loopback নিজের পাঠানো signal নিজের কাছেই ফেরত আনে, port ঠিক আছে কি না দেখতে।
   - (c) Serial cable দূরের router-এর WAN সংযোগে লাগে।
   - (d) Rollover দিয়ে PC-কে switch বা router-এর **console port**-এ লাগানো হয়, setting করার জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   | Cable | দুই মাথা | কোথায় |
   |---|---|---|
   | Straight-through | T568B – T568B | PC–switch, router–switch |
   | Crossover | T568A – T568B | switch–switch, PC–PC, router–router, PC–router |
   | Rollover | pin 1–8 পুরো উল্টো | PC–console port |

   - সহজ সূত্র: আলাদা ধরনের device-এ straight, একই ধরনের device-এ crossover। ব্যতিক্রম PC–router: ধরন আলাদা, তবু crossover।

   </blockquote>
   </details>

53. **Which of the following devices will segment a network and help cut down on network congestion?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. Switch  
   b. Repeater  
   c. Gateway  
   d. Hub

   answer: a — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Switch।** Switch network-কে ছোট ছোট অংশে ভাগ করে এবং data শুধু প্রাপকের কাছে পাঠায়, তাই ভিড় কমে।

   **আগে বেসিকটা বুঝি**

   - **Congestion:** network-এর যানজট। অনেক data একই পথে গেলে সবার গতি কমে।
   - **Segment করা:** একটি বড় network-কে ছোট অংশে ভাগ করা, যাতে এক অংশের ভিড় অন্য অংশে না যায়।

   ডাকপিয়নের কথা ভাবুন। একজন পিয়ন একটি চিঠি ফটোকপি করে 24টি বাড়িতে দেন, আরেকজন ঠিকানা দেখে শুধু সঠিক বাড়িতে দেন। প্রথমজন hub, দ্বিতীয়জন switch।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে দুটি শর্ত আছে, switch দুটিই পূরণ করে:

   - ধাপ ১ (segment করা): switch-এর প্রতিটি port আলাদা **collision domain**। মানে এক port-এর device-এর signal অন্য port-এর signal-এ ধাক্কা দেয় না।
   - ধাপ ২ (ভিড় কমানো): switch-এর কাছে একটি **MAC address table** থাকে, কোন device কোন port-এ আছে তার তালিকা। সেটি দেখে frame শুধু দরকারি port-এ যায়।
   - ধাপ ৩: ফলে একই সময়ে কয়েক জোড়া device কথা বলতে পারে। উত্তর **Switch**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Repeater দুর্বল signal তাজা করে। সব device একই অংশে থেকে যায়, ভিড় কমে না।
   - (c) Gateway দুটি ভিন্ন ধরনের network-এর মাঝে অনুবাদকের কাজ করে। LAN-এর ভিড় কমানো তার কাজ নয়।
   - (d) Hub সবকিছু সব port-এ পাঠায়, তাই ভিড় উল্টো বাড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Network ভাগ করে: bridge, switch, router, VLAN। ভাগ করে না: hub, repeater।
   - Hub-এ 100 Mbps সবাই মিলে ভাগ করে। Switch-এ প্রতিটি port নিজের পুরো 100 Mbps পায়।
   - অপশনে switch ও router দুটোই থাকলে দেখুন কী চাওয়া হয়েছে: collision কমাতে switch, broadcast কমাতে router।

   </blockquote>
   </details>

54. **Which of the following devices uses the IEEE 1394 standard?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. FireWire  
   b. USB 2.0  
   c. ISCSI  
   d. Parallel

   answer: a — FireWire  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) FireWire।** IEEE 1394 standard-টিরই বাজারের নাম FireWire।

   **আগে বেসিকটা বুঝি**

   **IEEE** একটি আন্তর্জাতিক প্রতিষ্ঠান, যারা প্রযুক্তির নিয়ম (standard) ঠিক করে এবং প্রতিটিকে একটি নম্বর দেয়। নম্বর মনে রাখা কঠিন, তাই কোম্পানিগুলো সহজ নাম দেয়। যেমন IEEE 802.11-কে আমরা বলি Wi-Fi।

   **IEEE 1394** হলো computer-এর সাথে video camera, বাইরের hard disk ইত্যাদি জোড়া লাগানোর দ্রুতগতির serial সংযোগ (একটির পর একটি bit যায়)। একে বিভিন্ন কোম্পানি বিভিন্ন নামে ডাকে:

   | কোম্পানি | নাম |
   |---|---|
   | Apple | **FireWire** |
   | Sony | i.LINK |
   | Texas Instruments | Lynx |

   **মনে রাখার সহজ উপায়**

   পুরোনো digital video camera থেকে computer-এ video নিতে FireWire খুব চলত। Video-র জন্য data একটানা সমান গতিতে আসতে হয়, নইলে ছবি আটকে যায়। FireWire সেই নিশ্চয়তা দেয়, একে বলে **isochronous transfer**। তাই "video camera-র cable" মনে রাখলে FireWire আর 1394 একসাথে মনে পড়বে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) USB 2.0-র নিয়ম বানায় USB Implementers Forum, IEEE নয়। গতি 480 Mbps।
   - (c) ISCSI হলো IETF-এর protocol। এটি TCP/IP network দিয়ে দূরের disk-এ SCSI command পাঠায়।
   - (d) Parallel port-এর standard **IEEE 1284**, আগে printer এতে লাগত। নম্বরটি কাছাকাছি, তাই গুলিয়ে ফেলবেন না।

   **পরীক্ষার জন্য মনে রাখুন**

   - FireWire 400 = 400 Mbps (1394a), FireWire 800 = 800 Mbps (1394b)।
   - এক bus-এ সর্বোচ্চ **63**টি device। USB-তে সর্বোচ্চ 127টি।
   - Computer চালু রেখেই লাগানো-খোলা যায় (hot-plug)।

   | Standard | কী |
   |---|---|
   | IEEE 1284 | Parallel port |
   | IEEE 802.3 | Ethernet |
   | IEEE 802.11 | Wi-Fi |
   | IEEE 802.15.1 | Bluetooth |
   | IEEE 802.16 | WiMAX |

   </blockquote>
   </details>

55. **Which of the following devices is used to extend the signal strength on network segment?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. Repeater  
   b. NIC  
   c. Transceiver  
   d. Modem

   answer: a — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Repeater।** দুর্বল হয়ে যাওয়া signal-কে আবার শক্তিশালী করে সামনে পাঠায় repeater।

   **আগে বেসিকটা বুঝি**

   দূর থেকে কেউ ডাকলে শব্দ ক্ষীণ শোনায়। তারের ভেতরের signal-ও তেমন, যত দূর যায় তত দুর্বল হয়। এই দুর্বল হওয়ার নাম **attenuation**।

   সাধারণ network cable (twisted pair) একটানা প্রায় **100 meter** পর্যন্ত ভালো কাজ করে। এর চেয়ে দূরে গেলে receiver আর 0 ও 1 ঠিকমতো চিনতে পারে না।

   **Network segment** মানে তারের একটি একটানা অংশ।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন দুটি PC-র দূরত্ব 180 meter:

   ```text
   PC A ----- 90 m ----- [Repeater] ----- 90 m ----- PC B
   ```

   - ধাপ ১: PC A-র signal 90 meter গিয়ে দুর্বল হয়, তবে তখনও পড়া যায়।
   - ধাপ ২: Repeater সেই signal থেকে 0 ও 1 চিনে নিয়ে একদম নতুন করে তৈরি করে।
   - ধাপ ৩: তাজা signal আরও 90 meter যায়, PC B ঠিকমতো পড়ে।
   - ধাপ ৪: Signal-এর জোর বাড়িয়ে দূরত্ব বাড়ানো, এটাই প্রশ্নের "extend the signal strength"। তাই **Repeater**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) NIC হলো computer-এর network card। এটি computer-কে network-এ যুক্ত করে, পথের মাঝে signal বাড়ায় না।
   - (c) Transceiver signal পাঠায় ও নেয়। দূরত্ব বাড়ানো এর মূল কাজ নয়।
   - (d) Modem digital আর analog-এর মধ্যে রূপান্তর করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Repeater কাজ করে OSI-এর **Layer 1**-এ, কোনো address দেখে না।
   - **Amplifier** signal-এর সাথে noise-ও বাড়ায়। Repeater signal নতুন করে বানায়, তাই noise বাদ যায়।
   - Hub = অনেক port-এর repeater।
   - Repeater collision domain ভাগ করে না, বরং বড় করে।
   - Wi-Fi range extender হলো তারবিহীন repeater।

   </blockquote>
   </details>

56. **Which of the following will list the destination MAC addresses?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. arp  
   b. ping  
   c. dig  
   d. nbtstat

   answer: a — arp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) arp।** `arp -a` দিলে গন্তব্য device-গুলোর IP address-এর পাশে তাদের MAC address-এর তালিকা আসে।

   **আগে বেসিকটা বুঝি**

   একটি frame একই LAN-এর অন্য device-এ পাঠাতে হলে উপরে লিখতে হয় **destination MAC address**, অর্থাৎ প্রাপকের network card-এর ঠিকানা।

   PC এই ঠিকানা জানে কীভাবে? **ARP** (Address Resolution Protocol) দিয়ে:

   - প্রথমে PC সবাইকে জিজ্ঞেস করে, "192.168.1.20 IP-টি কার?"
   - যার IP, সে জানায়, "আমার, আমার MAC এই।"
   - শেষে PC উত্তরটি **ARP cache**-এ লিখে রাখে, যাতে বারবার জিজ্ঞেস করতে না হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**list** the destination MAC addresses"। মানে একটি তালিকা চাই, যেখানে অন্যদের MAC লেখা।
   - ধাপ ২: সেই তালিকাই ARP cache।
   - ধাপ ৩: তালিকাটি দেখানোর command `arp -a`। যেমন:

   ```text
   Internet Address      Physical Address      Type
   192.168.1.20          3c-52-82-11-aa-07     dynamic
   192.168.1.25          a4-5e-60-c2-19-3f     dynamic
   ```

   **বাকি অপশনগুলো কেন ভুল**

   - (b) `ping` শুধু দেখে অপর প্রান্ত সাড়া দেয় কি না ও কত সময় লাগে।
   - (c) `dig` DNS-কে জিজ্ঞেস করে website-এর নামের IP address বের করে।
   - (d) `nbtstat` Windows-এর NetBIOS নামের তথ্য দেখায় (LAN-এ computer-এর পুরোনো নাম ব্যবস্থা)। `nbtstat -a` একটি নির্দিষ্ট PC-র MAC দেখাতে পারে, কিন্তু সবার তালিকা দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - `arp -a` দেখায়, `arp -d` মোছে, `arp -s` হাতে লিখে স্থায়ী (static) তথ্য যোগ করে।
   - `dynamic` = ARP নিজে শিখেছে, `static` = কেউ হাতে বসিয়েছে।
   - **ARP spoofing:** আক্রমণকারী ভুয়া ARP উত্তর দিয়ে অন্যের data নিজের দিকে টানে।
   - IPv6-এ ARP নেই, তার জায়গায় কাজ করে **NDP** (Neighbor Discovery Protocol)।

   </blockquote>
   </details>

57. **Which device operates at the network layer and is used to connect different networks?** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 830]*  
   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Router।** Router কাজ করে Network layer-এ এবং আলাদা আলাদা network জোড়া লাগায়।

   **আগে বেসিকটা বুঝি**

   Network-এর কাজকে 7টি স্তরে ভাগ করা হয়, নাম **OSI model**। এই প্রশ্নে নিচের তিনটি জানলেই চলে:

   | Layer | কী দেখে কাজ হয় | Device |
   |---|---|---|
   | 1. Physical | শুধু signal, কোনো ঠিকানা নয় | Hub, Repeater |
   | 2. Data Link | MAC address (একই network-এর ভেতরের ঠিকানা) | Switch, Bridge |
   | 3. Network | **IP address** (কোন network, কোন device) | **Router** |

   চিঠির সাথে মেলান: এক পাড়ার ভেতরে শুধু বাড়ির নাম জানলেই চলে (switch)। অন্য শহরে পাঠাতে শহরের নামও লাগে, আর সেটি দেখে পথ ঠিক করে post office (router)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "operates at the **network layer**" মানে Layer 3। Table-এ Layer 3-এর device router।
   - ধাপ ২: "connect **different networks**"। যেমন আপনার বাসার LAN আর Internet দুটি আলাদা network, মাঝে বসে router।
   - ধাপ ৩: Router packet-এর destination IP পড়ে, নিজের **routing table** (কোন network-এ কোন পথে যেতে হয় তার তালিকা) মিলিয়ে সঠিক পথে পাঠায়।

   দুটি শর্তই মেলে শুধু **Router**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Hub Layer 1-এর। একদিকে যা আসে, সব দিকে কপি করে।
   - (b) Switch Layer 2-এর। একই network-এর ভেতরে MAC address দেখে frame দেয়।
   - (d) Repeater Layer 1-এর। দুর্বল signal তাজা করে দূরে পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Data-র নাম layer অনুযায়ী: Layer 1 bit, Layer 2 frame, Layer 3 packet।
   - Router broadcast আটকায়, তাই broadcast domain আলাদা করে।
   - **Layer 3 switch**-ও routing পারে, তবে অপশনে শুধু "Switch" থাকলে Layer 2 ধরুন।
   - সম্পূর্ণ ভিন্ন protocol-এর network জুড়তে লাগে **gateway**।

   </blockquote>
   </details>

58. **The server responds to ping but the service/database is not working. How do you find which port has the problem?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Ping  
   B. Telnet  
   C. Ipconfig  
   D. Nslookup

   answer: B — Telnet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Telnet।** Telnet দিয়ে server-এর একটি নির্দিষ্ট port-এ ঢোকার চেষ্টা করা যায়, তাই কোন port সাড়া দিচ্ছে না তা ধরা পড়ে।

   **আগে বেসিকটা বুঝি**

   Server-কে একটি মার্কেট ভাবুন। **IP address** হলো মার্কেটের ঠিকানা, আর প্রতিটি **port** এক একটি দোকান। যেমন web server বসে port 80-তে, MySQL database বসে 3306-এ।

   - **Ping** শুধু দেখে মার্কেট আছে কি না। এটি ICMP নামের protocol ব্যবহার করে, যেখানে port বলে কিছু নেই।
   - দোকান খোলা কি না জানতে সেই দোকানের দরজাতেই টোকা দিতে হয়।

   ![Ping-এর উত্তর আসছে, কিন্তু telnet দিয়ে port 3306-এ টোকা দিলে দেখা যায় সেখানে কেউ শুনছে না](images/computer-networks-ping-vs-telnet-port-0236.svg)
   *Server চালু, port 80-ও চালু, সমস্যা শুধু লাল দরজাটিতে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Ping কাজ করছে, মানে server চালু এবং পথ ঠিক আছে।
   - ধাপ ২: তবু database চলছে না, তাই তার port-টি পরীক্ষা করতে হবে।
   - ধাপ ৩: `telnet`-এর পরে server-এর ঠিকানা ও port লিখুন:

   ```text
   telnet 192.168.1.10 3306
   ```

   - ধাপ ৪: ফলাফল পড়ুন:

   | যা দেখা যায় | অর্থ |
   |---|---|
   | Connected | port খোলা, program শুনছে |
   | Connection refused | server আছে, কিন্তু ওই port-এ কেউ নেই |
   | অনেকক্ষণ পর timeout | সাধারণত firewall আটকে দিচ্ছে |

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Ping port পরীক্ষা করতে পারে না। তা ছাড়া প্রশ্নেই বলা আছে ping ঠিক আছে।
   - (C) Ipconfig নিজের Windows PC-র IP, subnet mask, gateway দেখায়।
   - (D) Nslookup নাম থেকে IP বের করে। নামের সমস্যায় কাজে লাগে, port-এর সমস্যায় নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Telnet-এর নিজের port 23, আসল কাজ দূরের computer-এ login করা। Password খোলা অবস্থায় যায় বলে login-এ এখন **SSH (22)** চলে।
   - Port পরীক্ষার অন্য উপায়: `nc -zv host port`, `nmap`, PowerShell-এ `Test-NetConnection host -Port 3306`।
   - Server-এর ভেতরে বসে দেখতে `netstat` বা `ss`।
   - Database port: SQL Server 1433, MySQL 3306, PostgreSQL 5432। RDP 3389।

   </blockquote>
   </details>

59. **Which type of proxy keeps a website available when one of its back-end servers goes down?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Reverse proxy  
   B. Transparent proxy  
   C. Anonymous proxy  
   D. Forward proxy

   answer: A — Reverse proxy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Reverse proxy।** এটি অনেকগুলো server-এর সামনে বসে এবং নষ্ট server বাদ দিয়ে শুধু ভালোগুলোর কাছে visitor পাঠায়।

   **আগে বেসিকটা বুঝি**

   - **Proxy:** মাঝের লোক, যে অন্যের হয়ে অনুরোধ পৌঁছে দেয়।
   - **Back-end server:** website-এর পেছনের আসল server, যেগুলো page তৈরি করে।

   মাঝের লোকটি **কার পক্ষে** কাজ করে, সেটাই আসল পার্থক্য:

   - **Forward proxy** থাকে ব্যবহারকারীদের সামনে, তাদের হয়ে Internet-এ যায়।
   - **Reverse proxy** থাকে server-গুলোর সামনে, তাদের হয়ে visitor সামলায়।

   হাসপাতালের reception-এর মতো: রোগী শুধু reception চেনেন। এক ডাক্তার ছুটিতে থাকলে reception অন্য ডাক্তারের কাছে পাঠায়, রোগী টেরও পান না।

   ![Visitor reverse proxy-তে আসে; Server 2 down হওয়ায় proxy শুধু Server 1 ও Server 3-এ পাঠায়](images/computer-networks-reverse-proxy-one-down-0237.svg)
   *Server 2 বন্ধ, তবু visitor-এর জন্য website চালু।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Reverse proxy নিয়মিত প্রতিটি server-এর খোঁজ নেয়, "তুমি ঠিক আছ?" এর নাম **health check**।
   - ধাপ ২: Server 2 উত্তর না দিলে তাকে তালিকা থেকে সরিয়ে দেয়।
   - ধাপ ৩: নতুন সব অনুরোধ Server 1 ও 3-এ ভাগ হয়। এই ভাগ করাকে বলে **load balancing**।
   - ধাপ ৪: Server 2 ঠিক হলে আবার তালিকায় ফেরে। পুরো সময় website চালু থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Transparent proxy ব্যবহারকারীর দিকে বসে, তার computer-এ কোনো setting ছাড়াই। কাজ মূলত caching ও filtering।
   - (C) Anonymous proxy ব্যবহারকারীর আসল IP লুকায়। Server বাঁচানো এর কাজ নয়।
   - (D) Forward proxy ব্যবহারকারীদের Internet ব্যবহার নিয়ন্ত্রণ করে। Website-এর server down হলে কিছু করতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Forward proxy | Reverse proxy |
   |---|---|---|
   | কার পক্ষে | Client | Server |
   | কাকে লুকায় | Client-কে | Server-কে |
   | কাজ | filtering, caching, privacy | load balancing, failover, caching, SSL termination |
   | উদাহরণ | Squid | NGINX, HAProxy, Cloudflare |

   - **Failover:** একটি নষ্ট হলে অন্যটির কাজ তুলে নেওয়া।
   - **SSL termination:** HTTPS-এর encryption খোলার কাজ reverse proxy নিজেই করে, back-end-এর চাপ কমে।
   - Elite (high anonymity) proxy IP-ও লুকায়, নিজে যে proxy সেটিও লুকায়।

   </blockquote>
   </details>

60. **Which load-balancing algorithm takes server capacity into account?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Least Connections  
   B. IP Hash  
   C. Weighted Round Robin  
   D. Round Robin

   answer: C — Weighted Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Weighted Round Robin।** এখানে শক্তিশালী server-কে বেশি আর দুর্বল server-কে কম কাজ দেওয়া হয়।

   **আগে বেসিকটা বুঝি**

   বড় website-এ একটি server-এ কাজ হয় না, অনেকগুলো server থাকে। কোন অনুরোধ কোন server-এ যাবে তা ঠিক করে **load balancer**। যে নিয়মে ঠিক করে, তার নাম load-balancing **algorithm**।

   - **Server capacity:** server-এর কাজ করার ক্ষমতা, যেমন CPU ও RAM কত।
   - **Round Robin:** পালা করে দেওয়া। A, B, C, আবার A, B, C। সবাই সমান কাজ পায়।
   - **Weight:** প্রতিটি server-কে দেওয়া একটি সংখ্যা। ক্ষমতা যত বেশি, weight তত বেশি।

   সমস্যাটি দেখুন: নতুন শক্তিশালী server আর পুরোনো দুর্বল server সমান কাজ পেলে দুর্বলটি হাঁপিয়ে ওঠে। Weight এই সমস্যার সমাধান।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন তিনটি server-এর weight 3, 2, 1। মোট 3 + 2 + 1 = 6, তাই প্রতি 6টি অনুরোধে:

   | Server | Weight | 6টির মধ্যে পায় | ভাগ |
   |---|---|---|---|
   | A (শক্তিশালী) | 3 | 3টি | 50% |
   | B (মাঝারি) | 2 | 2টি | 33% |
   | C (দুর্বল) | 1 | 1টি | 17% |

   - ধাপ ১: প্রশ্নে "takes server **capacity** into account", মানে ক্ষমতা হিসাবে ধরতে হবে।
   - ধাপ ২: Weight বসানোই হয় ক্ষমতা দেখে।
   - ধাপ ৩: Weight আছে শুধু **Weighted Round Robin**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Least Connections দেখে এই মুহূর্তে কার connection সবচেয়ে কম। এটি বর্তমান চাপ, server-এর ক্ষমতা নয়। Weighted Least Connections হলে ক্ষমতাও ধরত।
   - (B) IP Hash client-এর IP থেকে হিসাব করে server ঠিক করে, তাই একই client বারবার একই server পায়।
   - (D) Round Robin সবাইকে সমান ধরে পালা দেয়। (C)-এর সাথে পার্থক্য শুধু "Weighted" শব্দটি।

   **পরীক্ষার জন্য মনে রাখুন**

   - সব server সমান শক্তির হলে Round Robin, অসমান হলে Weighted Round Robin।
   - একই ব্যবহারকারীকে একই server-এ রাখতে (sticky session) IP Hash।
   - **Static** নিয়ম আগে থেকে বাঁধা: Round Robin, Weighted Round Robin, IP Hash।
   - **Dynamic** নিয়ম চলতি অবস্থা দেখে: Least Connections, Least Response Time।
   - Layer 4 load balancer IP ও port দেখে, Layer 7 load balancer URL ও cookie-ও দেখতে পারে।

   </blockquote>
   </details>

61. **Which of the following describes a router’s functions?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) Packet Switching  
   B) Packet Filtering  
   C) Internet Communication  
   D) All of the above

   answer: D — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) All of the above।** Router packet এগিয়ে দেয়, দরকারে আটকায়, আবার আলাদা network-কে কথাও বলায়। তিনটিই তার কাজ।

   **আগে বেসিকটা বুঝি**

   **Router** দুটি বা তার বেশি আলাদা network-এর মাঝে বসে। যেমন আপনার বাসার network আর Internet-এর মাঝে। Data ছোট ছোট টুকরো হয়ে আসে, এক একটি টুকরোর নাম **packet**। প্রতিটি packet-এর গায়ে গন্তব্যের IP address লেখা থাকে।

   Router-এর ভেতরের একটি তালিকায় লেখা থাকে কোন network-এ কোন পথে যেতে হয়। এর নাম **routing table**।

   **এবার প্রশ্নটা সমাধান করি**

   একটি packet router-এ এলে কী কী হয়, ধাপে ধাপে দেখুন:

   - ধাপ ১ (**Packet Filtering**): Router নিয়ম মিলিয়ে দেখে packet-টি ঢুকতে দেওয়া যাবে কি না। এই নিয়মের তালিকাকে বলে **ACL** (Access Control List)। যেমন "এই IP থেকে এলে আটকাও"।
   - ধাপ ২ (পথ বাছাই): Routing table দেখে সেরা পথ ঠিক করে।
   - ধাপ ৩ (**Packet Switching**): এক interface দিয়ে আসা packet-কে সঠিক অন্য interface দিয়ে বের করে দেয়।
   - ধাপ ৪ (**Internet Communication**): ফলে এক network-এর device অন্য network-এর device-এর সাথে কথা বলতে পারে। বইয়ে একে লেখা হয় *internetwork communication*।

   তাহলে A, B, C তিনটিই ঠিক, উত্তর **All of the above**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A), (B) ও (C) আলাদা করে দেখলে কোনোটিই মিথ্যা নয়। তবে শুধু একটি বেছে নিলে বাকি দুটি কাজ বাদ পড়ে। তাই সম্পূর্ণ উত্তর (D)।
   - "Packet Switching" পড়ে switch-এর কাজ ভাববেন না। এখানে switching মানে packet-কে এক interface থেকে অন্য interface-এ সরানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Router-এর চারটি মূল কাজ: packet switching, packet filtering, internetwork communication, path selection।
   - Router-এর কাজ **নয়**: broadcast সামনে পাঠানো, broadcast domain বড় করা।
   - Router Layer 3 (IP address), switch Layer 2 (MAC address), hub Layer 1।
   - পথ শেখার protocol: RIP, OSPF, BGP।

   </blockquote>
   </details>

62. **Suppose, 10 users are plugged into a hub running 10Mbps half-duplex. There is a server connected to the switch running 10 Mbps half-duplex as well. How much bandwidth does each host have to the server?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 100 kbps  
   B) 1 Mbps  
   C) 2 Mbps  
   D) 10 Mbps

   answer: D — 10 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 10 Mbps।** Hub-এ একবারে একজনই পাঠায়, আর যে পাঠায় সে লাইনের পুরো 10 Mbps পায়।

   **আগে বেসিকটা বুঝি**

   - **Bandwidth:** লাইনে প্রতি সেকেন্ডে সর্বোচ্চ কত data যেতে পারে। এখানে 10 Mbps।
   - **Hub:** যা পায় সব port-এ কপি করে। তাই এর সব user আসলে একটিই লাইন ভাগ করে।
   - **Half-duplex:** পাঠানো আর নেওয়া একসাথে হয় না। Walkie-talkie-র মতো একজন বললে অন্যজন চুপ।
   - **Switch:** প্রতিটি port-কে আলাদা পথ দেয়। Server এখানে 10 Mbps-এ লাগানো।

   **এবার প্রশ্নটা সমাধান করি**

   এক লেনের একটি রাস্তা ভাবুন, গতিসীমা 10। দশটি গাড়ি পালা করে যায়। যে গাড়িটি যখন চলে, সে 10 গতিতেই চলে, 1 গতিতে নয়।

   - ধাপ ১: 10 জন user এক hub-এ, তাই একই মুহূর্তে একজনই data পাঠাতে পারে।
   - ধাপ ২: সেই সময়ে পুরো লাইন তার একার, গতি 10 Mbps।
   - ধাপ ৩: Hub থেকে switch হয়ে server পর্যন্ত সব লাইনই 10 Mbps, পথে কোথাও গতি কমে না।
   - ধাপ ৪: তাই প্রত্যেক host-এর server পর্যন্ত bandwidth **10 Mbps**।

   **একটি বিতর্ক জেনে রাখুন**

   অনেকে হিসাব করেন 10 Mbps ÷ 10 = 1 Mbps। হিসাবটি ভিত্তিহীন নয়: দশজন **একসাথে** ব্যস্ত থাকলে গড়ে প্রত্যেকে প্রায় 1 Mbps-ই পায়, collision ধরলে আরও কম। প্রশ্নের ভাষা এটি পরিষ্কার করে না। তবে প্রশ্নটি CCNA-র বই থেকে আসা, আর সেখানে উত্তর **10 Mbps**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 100 kbps হতে 10 Mbps-কে 100 দিয়ে ভাগ করতে হয়। প্রশ্নে 100 বলে কিছু নেই।
   - (B) 1 Mbps হলো সবাই ব্যস্ত থাকলে গড় ভাগ, লাইনের bandwidth নয়।
   - (C) 2 Mbps প্রশ্নের কোনো সংখ্যা থেকে আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Hub | Switch |
   |---|---|---|
   | Bandwidth | সবাই মিলে ভাগ করে | প্রতিটি port-এর নিজের |
   | Collision domain | সব port মিলে 1টি | প্রতি port-এ 1টি |
   | Duplex | শুধু half | half বা full |

   - Full-duplex 10 Mbps মানে একসাথে দুই দিকেই 10 Mbps, মোট 20 Mbps।

   </blockquote>
   </details>

## Subnetting & IP Addressing (52)

1. **How many usable host addresses are available in a conventional IPv4 /27 subnet?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 14  
   B) 30  
   C) 32  
   D) 62

   answer: B — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) 30।** /27 subnet-এ মোট 32টি address, এর 2টি কোনো device-কে দেওয়া যায় না।

   **আগে বেসিকটা বুঝি**

   একটি **IPv4 address** আসলে 32টি bit, মানে 32টি 0 বা 1। এই 32 bit দুই ভাগে বিভক্ত:

   - **Network bit:** কোন network, তা বলে। Phone নম্বরের এলাকা code-এর মতো।
   - **Host bit:** ওই network-এর কোন device, তা বলে।

   `/27` মানে প্রথম 27টি bit network-এর। বাকিগুলো host-এর। **Subnet** মানে বড় network কেটে বানানো ছোট network।

   ![32টি bit-এর ঘর; প্রথম 27টি network bit, শেষ 5টি host bit](images/computer-networks-slash27-bits-0241.svg)
   *ডান দিকের 5টি সবুজ ঘর দেখুন: device-এর নম্বর তৈরি হয় এগুলো দিয়েই।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Host bit = 32 − 27 = 5টি।
   - ধাপ ২: প্রতিটি bit 0 বা 1, দুই রকম হতে পারে। তাই 5টি bit-এ মোট address = 2 × 2 × 2 × 2 × 2 = 32।
   - ধাপ ৩: দুটি address আগে থেকেই বরাদ্দ:
     - প্রথমটি **network address** (সব host bit 0), যা subnet-এর নিজের নাম।
     - শেষটি **broadcast address** (সব host bit 1), যা দিয়ে সবাইকে একসাথে ডাকা হয়।
   - ধাপ ৪: Usable host = 32 − 2 = **30**।

   $$\text{usable host} = 2^{h} - 2, \quad h = 32 - \text{prefix}$$

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 14 হয় /28-এ: host bit 4টি, 16 − 2 = 14।
   - (C) 32 মোট address। 2 বাদ দিতে ভুলে গেলে এই উত্তর আসে।
   - (D) 62 হয় /26-এ: host bit 6টি, 64 − 2 = 62।

   **পরীক্ষার জন্য মনে রাখুন**

   | Prefix | Mask-এর শেষ octet | মোট | Usable |
   |---|---|---|---|
   | /24 | 0 | 256 | 254 |
   | /25 | 128 | 128 | 126 |
   | /26 | 192 | 64 | 62 |
   | /27 | 224 | 32 | 30 |
   | /28 | 240 | 16 | 14 |
   | /29 | 248 | 8 | 6 |
   | /30 | 252 | 4 | 2 |

   - Prefix 1 বাড়লে মোট address অর্ধেক হয়।
   - ব্যতিক্রম /31: দুই router-এর সরাসরি সংযোগে এর 2টি address-ই ব্যবহার করা যায় (RFC 3021)।

   </blockquote>
   </details>

2. **Which IPv4 address belongs to a private IP address range?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8.8.8.8  
   B) 172.20.10.5  
   C) 203.0.113.10  
   D) 1.1.1.1

   answer: B — 172.20.10.5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) 172.20.10.5।** এটি private-এর জন্য আলাদা করে রাখা 172.16.0.0 থেকে 172.31.255.255-এর ভেতরে পড়ে।

   **আগে বেসিকটা বুঝি**

   - **Public IP:** সারা Internet-এ চলে, পৃথিবীতে একটিই। Mobile নম্বরের মতো।
   - **Private IP:** শুধু বাসা বা অফিসের ভেতরে চলে। অফিসের intercom নম্বরের মতো: 101 নম্বর আপনার অফিসেও আছে, পাশের অফিসেও আছে, কোনো গোলমাল হয় না।

   Internet-এর router private IP-র packet এগিয়ে দেয় না। **RFC 1918** নামের নিয়মে তিনটি এলাকা private-এর জন্য রাখা:

   | শুরু | শেষ | CIDR |
   |---|---|---|
   | 10.0.0.0 | 10.255.255.255 | 10.0.0.0/8 |
   | 172.**16**.0.0 | 172.**31**.255.255 | 172.16.0.0/12 |
   | 192.168.0.0 | 192.168.255.255 | 192.168.0.0/16 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রথম সংখ্যা দেখুন। 8, 203 বা 1 দিয়ে কোনো private এলাকা শুরু হয় না। বাকি থাকে 172।
   - ধাপ ২: 172 হলেই private নয়, দ্বিতীয় সংখ্যাও দেখতে হবে। সেটি 16 থেকে 31-এর মধ্যে হতে হবে।
   - ধাপ ৩: 172.**20**.10.5-এ দ্বিতীয় সংখ্যা 20, আর 16 ≤ 20 ≤ 31। তাই এটি **private**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 8.8.8.8 Google-এর public DNS server।
   - (C) 203.0.113.10 বই ও নির্দেশিকায় উদাহরণ দেখানোর জন্য রাখা এলাকার (203.0.113.0/24)। বিশেষ address, কিন্তু private নয়।
   - (D) 1.1.1.1 Cloudflare-এর public DNS server।

   **পরীক্ষার জন্য মনে রাখুন**

   - ফাঁদ: 172.15.x.x ও 172.32.x.x **public**।
   - 127.0.0.0/8 loopback, নিজের computer-কেই বোঝায়।
   - 169.254.0.0/16 (APIPA): DHCP থেকে IP না পেলে PC নিজেই নেয়।
   - Private IP নিয়ে Internet-এ যেতে **NAT** লাগে, যা private IP-কে public IP-তে বদলে দেয়।

   </blockquote>
   </details>

3. **How many usable host addresses are there in a /26 IPv4 subnet?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) 30  
   (b) 64  
   (c) 126  
   (d) 62

   answer: d — 62  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 62।** /26 subnet-এ 64টি address থাকে, তার 2টি device-কে দেওয়া যায় না।

   **আগে বেসিকটা বুঝি**

   IPv4 address-এ মোট 32 bit। `/26` লেখাটি বলে, প্রথম 26 bit দিয়ে network চেনা যায়। বাকি bit দিয়ে ওই network-এর device (**host**) আলাদা করা হয়।

   **Usable** কথাটির দিকে নজর দিন। এর মানে যে address সত্যিই কোনো PC বা printer-কে দেওয়া যায়।

   একটি আসল উদাহরণ, `192.168.1.0/26`:

   | Address | কাজ |
   |---|---|
   | 192.168.1.0 | network address, subnet-এর নাম |
   | 192.168.1.1 – 192.168.1.62 | **device-কে দেওয়া যায়** |
   | 192.168.1.63 | broadcast address, সবাইকে একসাথে ডাকার ঠিকানা |

   মাঝের সারিতে 1 থেকে 62, মোট 62টি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Host bit = 32 − 26 = 6।
   - ধাপ ২: 6 bit-এ যত রকম address হয়: $2^6 = 64$।
   - ধাপ ৩: Network ও broadcast address বাদ: 64 − 2 = **62**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 30 হলো /27-এর উত্তর ($2^5 - 2$)।
   - (b) 64 হলো মোট address। "Usable" শব্দটি চোখ এড়ালে এই ভুল হয়।
   - (c) 126 হলো /25-এর উত্তর ($2^7 - 2$)।

   **পরীক্ষার জন্য মনে রাখুন**

   - Usable host = $2^{32-\text{prefix}} - 2$।
   - /26-এর mask 255.255.255.192। 256 − 192 = 64, এটাই এক block-এর মাপ।
   - একটি /24 থেকে চারটি /26 হয়: শুরু হয় .0, .64, .128 ও .192 থেকে।
   - মুখস্থ রাখুন: /24 → 254, /25 → 126, /26 → 62, /27 → 30, /28 → 14, /29 → 6, /30 → 2।

   </blockquote>
   </details>

4. **The network address of host 172.16.45.200/20 is —** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) 172.16.40.0  
   (b) 172.16.32.0  
   (c) 172.16.45.0  
   (d) 172.16.0.0

   answer: b — 172.16.32.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 172.16.32.0।** /20 network-এ তৃতীয় সংখ্যাটি 16 করে লাফায়, আর 45 পড়ে 32 থেকে 47-এর ঘরে, যার শুরু 32।

   **আগে বেসিকটা বুঝি**

   - **Host:** network-এর একটি device। এখানে তার IP `172.16.45.200`।
   - **/20:** 32 bit-এর প্রথম 20টি network-এর, বাকি 12টি host-এর।
   - **Network address:** যে দলে device-টি আছে, সেই দলের প্রথম address। এতে সব host bit 0 থাকে।

   IP-র চারটি সংখ্যার প্রতিটি 8 bit, একে বলে **octet**। 20 = 8 + 8 + 4, অর্থাৎ:

   | Octet | 1ম | 2য় | 3য় | 4র্থ |
   |---|---|---|---|---|
   | IP | 172 | 16 | 45 | 200 |
   | Network bit | 8 | 8 | **4** | 0 |
   | Mask | 255 | 255 | **240** | 0 |

   প্রথম দুটি octet পুরো network-এর, তাই বদলাবে না। চতুর্থটি পুরো host-এর, তাই 0 হবে। হিসাব শুধু তৃতীয়টিতে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তৃতীয় octet-এ প্রথম 4 bit 1, মানে 11110000 = 240।
   - ধাপ ২: Block-এর মাপ = 256 − 240 = 16। তাই block শুরু হয় 0, 16, 32, 48 ... থেকে।

   ![তৃতীয় octet-এর block 0–15, 16–31, 32–47, 48–63; 45 পড়েছে 32–47-এ](images/computer-networks-slash20-blocks-0244.svg)
   *45 আছে সবুজ block-এ, আর block-এর শুরু 32।*

   - ধাপ ৩: 45 আছে 32–47-এ, তাই তৃতীয় octet হবে 32।
   - ধাপ ৪: Network address = **172.16.32.0**।

   Binary-তে মিলিয়ে নিন: 45 = 0010 1101। প্রথম 4 bit রেখে বাকি 0 করলে 0010 0000 = 32।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 172.16.40.0: 40 সংখ্যাটি 16-র গুণিতক নয়, তাই এখান থেকে /20 block শুরু হতে পারে না।
   - (c) 172.16.45.0 হতো mask /24 হলে।
   - (d) 172.16.0.0 হতো mask /16 হলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Block-এর মাপ = 256 − mask-এর যে octet 255 বা 0 নয়।
   - Broadcast = পরের block শুরুর ঠিক আগের address। এখানে 172.16.47.255।
   - Usable: 172.16.32.1 থেকে 172.16.47.254, মোট $2^{12} - 2 = 4094$টি।
   - Computer এই কাজ করে IP আর mask-এর bitwise AND দিয়ে।

   </blockquote>
   </details>

5. **What is the main purpose of Network Address Translation (NAT) in modern networking?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Encrypting data packets in transit  
   (b) Conserving public IPv4 addresses by mapping private IPs to public IPs  
   (c) Automatically assigning IP addresses to end devices  
   (d) Translating domain names into IP addresses

   answer: b — Conserving public IPv4 addresses by mapping private IPs to public IPs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Conserving public IPv4 addresses by mapping private IPs to public IPs।** NAT-এর কারণে অনেক device মিলে একটিমাত্র public IP দিয়ে Internet চালাতে পারে, ফলে public IP বাঁচে।

   **আগে বেসিকটা বুঝি**

   - **Private IP:** শুধু ভেতরের network-এ চলে, যেমন `192.168.1.10`। Internet একে চেনে না।
   - **Public IP:** Internet-এ চলে, পৃথিবীতে একটিই।

   IPv4-এ মোট address প্রায় 430 কোটি। পৃথিবীর প্রতিটি phone, PC, TV-কে আলাদা public IP দিলে এতে কুলায় না। তাই বাসার 10টি device-এর জন্য ISP সাধারণত একটিই public IP দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি public IP দিয়ে অনেকে চলে কীভাবে? Router-এ থাকা **NAT** (Network Address Translation) তা করে:

   ![দুটি PC router হয়ে একই public IP 203.0.113.5 নিয়ে web server-এ যাচ্ছে; NAT table-এ প্রত্যেকের port আলাদা](images/computer-networks-nat-table-0245.svg)
   *NAT table-এ দেখুন: দুই PC-র public IP একই, শুধু শেষের port নম্বর আলাদা।*

   - ধাপ ১: PC 1 একটি packet পাঠায়, প্রেরকের ঘরে লেখা `192.168.1.10`।
   - ধাপ ২: Router সেটি মুছে নিজের public IP `203.0.113.5` লেখে, আর কে পাঠিয়েছে তা **NAT table**-এ টুকে রাখে।
   - ধাপ ৩: উত্তর এলে table দেখে সঠিক PC-কে ফেরত দেয়।
   - ধাপ ৪: অনেক private IP, একটি public IP। এভাবেই public IPv4 **বাঁচে**, যা (b)-তে লেখা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Packet encrypt (গোপন code-এ বদলানো) করে IPsec, TLS বা VPN।
   - (c) Device-কে নিজে থেকে IP address দেয় DHCP।
   - (d) Domain name থেকে IP address বের করে DNS।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | কীভাবে মেলায় | কোথায় |
   |---|---|---|
   | Static NAT | এক private ↔ এক public, স্থায়ী | বাইরে থেকে যে server-এ ঢুকতে হয় |
   | Dynamic NAT | কয়েকটি public IP থেকে খালি একটি দেয় | অনেক public IP থাকলে |
   | PAT (NAT Overload) | অনেক private → এক public, port দিয়ে আলাদা | বাসা ও অফিস |

   - বাড়তি সুবিধা: ভেতরের address বাইরে থেকে দেখা যায় না।
   - IPv4 ঘাটতির স্থায়ী সমাধান IPv6।

   </blockquote>
   </details>

6. **What is the default subnet mask for a Class B IPv4 network?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.240

   answer: b — 255.255.0.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 255.255.0.0।** Class B-তে IP address-এর প্রথম দুটি সংখ্যা network বোঝায়, তাই mask-এ দুটি 255।

   **আগে বেসিকটা বুঝি**

   IP address দেখে বোঝা যায় না কতটুকু network আর কতটুকু device। সেটি বলে দেয় **subnet mask**:

   - **255** যেখানে, সেই সংখ্যাটি **network**-এর।
   - **0** যেখানে, সেই সংখ্যাটি **host** (device)-এর।

   255 কেন? কারণ 8টি bit সব 1 হলে (11111111) তার মান 255। Mask-এ 1 মানে network bit।

   উদাহরণ:

   | | 1ম | 2য় | 3য় | 4র্থ |
   |---|---|---|---|---|
   | IP | 172 | 16 | 5 | 20 |
   | Mask | 255 | 255 | 0 | 0 |
   | অর্থ | network | network | host | host |

   **Default mask** মানে network-টি আর কাটা না হলে class অনুযায়ী যে mask থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Class A, B, C-তে network-এর জন্য যথাক্রমে 1, 2, 3টি octet (8 bit-এর অংশ) রাখা।
   - ধাপ ২: B মানে 2টি octet।
   - ধাপ ৩: প্রথম 2টি 255, বাকি 2টি 0। পাওয়া গেল **255.255.0.0**, অন্যভাবে লিখলে /16।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 255.0.0.0 Class A-র, একটি 255।
   - (c) 255.255.255.0 Class C-র, তিনটি 255।
   - (d) 255.255.255.240 হলো /28। Network কেটে ছোট করলে এমন mask হয়, এটি কোনো class-এর default নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | প্রথম octet | Default mask | প্রতি network-এ host |
   |---|---|---|---|
   | A | 1–126 | 255.0.0.0 (/8) | 16,777,214 |
   | B | 128–191 | 255.255.0.0 (/16) | 65,534 |
   | C | 192–223 | 255.255.255.0 (/24) | 254 |
   | D | 224–239 | নেই | multicast-এর জন্য |
   | E | 240–255 | নেই | গবেষণার জন্য রাখা |

   - সহজ সূত্র: A = একটি 255, B = দুটি, C = তিনটি।
   - 127 দিয়ে শুরু address loopback, তাই A-র তালিকায় ধরা হয় না।

   </blockquote>
   </details>

7. **What is the maximum number of unable host addresses in in IPv4 subnet with a mask of /27?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) 14  
   (b) 30  
   (c) 32  
   (d) 62

   answer: b — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 30।** /27 mask-এ 32টি address হয়, তার মধ্যে 30টি device-কে দেওয়া যায়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে "**unable** host addresses" ছাপা হয়েছে, আসলে হবে "**usable**", মানে ব্যবহারযোগ্য।

   /27 mask-কে দশমিকে লিখলে **255.255.255.224**। কোথা থেকে এলো?

   - 27টি bit 1 মানে: 8 + 8 + 8 + 3।
   - প্রথম তিন ভাগে 8টি করে 1, তাই 255, 255, 255।
   - শেষ ভাগে 3টি 1 আর 5টি 0: `11100000` = 128 + 64 + 32 = 224।

   শেষের ওই **5টি 0**-ই host bit, মানে device-এর নম্বরের জায়গা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Host bit 5টি, তাই মোট address $2^5 = 32$।
   - ধাপ ২: `192.168.1.0/27` নিলে address হলো .0 থেকে .31।
   - ধাপ ৩: প্রথমটি (.0) network address, শেষটি (.31) broadcast address। এ দুটি কোনো device পায় না।
   - ধাপ ৪: বাকি .1 থেকে .30, অর্থাৎ **30**টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 14 পেতে host bit লাগে 4টি, মানে /28।
   - (c) 32-তে network ও broadcast address-ও গোনা হয়েছে।
   - (d) 62 পেতে host bit লাগে 6টি, মানে /26।

   **পরীক্ষার জন্য মনে রাখুন**

   - Mask থেকে সরাসরি: 256 − 224 = 32 (মোট), তারপর − 2 = 30।
   - Mask-এর শেষ octet-এর মান মনে রাখুন: 128, 192, 224, 240, 248, 252। এগুলো যথাক্রমে /25, /26, /27, /28, /29, /30।
   - একটি /24-এ /27 subnet হয় 8টি: .0, .32, .64, .96, .128, .160, .192, .224।
   - Router-এর interface-ও একটি host address নেয়। তাই 30টির মধ্যে একটি সাধারণত gateway-র, PC-র জন্য থাকে 29টি।

   </blockquote>
   </details>

8. **You need to subnet the 10.1.0.0/16 network into small subnets that can support at least 5 host interfaces per point-to-point link or small segment with minimal wasted IP addresses. Which subnet mask offers the maximum efficiency?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 793]*  
   (a) /28  
   (b) /29  
   (c) /30  
   (d) /31

   answer: b — /29  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) /29।** এতে 6টি device বসে, যা 5-এর জন্য যথেষ্ট এবং সবচেয়ে কম address নষ্ট হয়।

   **আগে বেসিকটা বুঝি**

   লম্বা প্রশ্নটির আসল কথা দুটি:

   - প্রতিটি ছোট network-এ **কমপক্ষে 5টি** device-এর জায়গা চাই।
   - Address যেন **সবচেয়ে কম নষ্ট** হয়।

   জুতা কেনার মতো: পায়ের চেয়ে ছোট চলবে না, আবার অনেক বড়ও নয়। যেটি পায়ে ঢোকে, তার মধ্যে সবচেয়ে ছোটটি নিতে হবে।

   `10.1.0.0/16` হলো বড় network, যেটি কেটে ছোট **subnet** বানানো হবে। Subnet-এর মাপ ঠিক করে prefix: সংখ্যা যত বড়, subnet তত ছোট।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে কয়টি device বসে দেখি। Host bit = 32 − prefix:

   | Prefix | Host bit | মোট address | Usable | 5টি বসে? | বাড়তি |
   |---|---|---|---|---|---|
   | /28 | 4 | 16 | 14 | হ্যাঁ | 9 |
   | **/29** | 3 | 8 | **6** | **হ্যাঁ** | **1** |
   | /30 | 2 | 4 | 2 | না | – |
   | /31 | 1 | 2 | 2 (বিশেষ নিয়মে) | না | – |

   - ধাপ ১: 5টি বসে শুধু /28 আর /29-এ।
   - ধাপ ২: দুটির মধ্যে কম নষ্ট হয় /29-এ, মাত্র 1টি বাড়তি।
   - ধাপ ৩: তাই উত্তর **/29**, mask 255.255.255.248।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) /28-এ কাজ চলে, কিন্তু প্রতি subnet-এ 9টি address পড়ে থাকে।
   - (c) /30-এ মাত্র 2টি device বসে। "point-to-point" শব্দ দেখেই এটি বেছে নেওয়া এই প্রশ্নের ফাঁদ।
   - (d) /31-এও 2টির বেশি নয়। এটি শুধু দুই router-এর সরাসরি সংযোগের জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   - নিয়ম: $2^h - 2 \ge$ দরকারি host, এমন সবচেয়ে ছোট h নিন। তারপর prefix = 32 − h।
   - 2টি host → /30, 3–6টি → /29, 7–14টি → /28, 15–30টি → /27, 31–62টি → /26।
   - একটি /16 থেকে /29 subnet হয় $2^{29-16} = 2^{13} = 8192$টি।

   </blockquote>
   </details>

9. **A network administrator splits the network 172.16.0.0/24 into subnets of /28 how many total subnets are created, and how many usable host?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 795]*  
   (a) Total subnets: 16, Usable hosts per subnet: 14  
   (b) Total subnets: 32, Usable hosts per subnet: 30  
   (c) Total subnets: 8, Usable hosts per subnet: 6  
   (d) Total subnets: 64, Usable hosts per subnet: 62

   answer: a — Total subnets: 16, Usable hosts per subnet: 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Total subnets: 16, Usable hosts per subnet: 14।** /24 থেকে /28 করলে 16টি ছোট network হয়, প্রতিটিতে 14টি device বসে।

   **আগে বেসিকটা বুঝি**

   `172.16.0.0/24` network-এ 256টি address আছে (.0 থেকে .255)। একে একটি কেক ভাবুন। **Subnetting** মানে কেকটি সমান টুকরো করা।

   টুকরো করা হয় host bit ধার নিয়ে:

   - /24-এ network bit 24টি, host bit 8টি।
   - /28-এ network bit 28টি, host bit 4টি।
   - মাঝের 4টি bit host থেকে network-এ গেল। এগুলোই **ধার করা bit** (borrowed bits)।

   ধার করা bit ঠিক করে **কয়টি** টুকরো। বাকি host bit ঠিক করে প্রতি টুকরো **কত বড়**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধার করা bit = 28 − 24 = 4।
   - ধাপ ২: Subnet-এর সংখ্যা = $2^4$ = **16**।
   - ধাপ ৩: বাকি host bit = 32 − 28 = 4। প্রতি subnet-এ address $2^4 = 16$।
   - ধাপ ৪: Network ও broadcast address বাদে 16 − 2 = **14**।

   যাচাই: 16টি subnet × 16টি address = 256, ঠিক যত ছিল।

   | Subnet | Device-এর জন্য | Broadcast |
   |---|---|---|
   | 172.16.0.0/28 | .1 – .14 | .15 |
   | 172.16.0.16/28 | .17 – .30 | .31 |
   | ... | ... | ... |
   | 172.16.0.240/28 | .241 – .254 | .255 |

   **বাকি অপশনগুলো কেন ভুল**

   উপরের যাচাইটি এখানেও কাজে লাগে: subnet × address অবশ্যই 256 হতে হবে।

   - (b) 32 × 32 = 1024, 256-এর বেশি। অসম্ভব।
   - (c) 8 × 8 = 64, বাকি address কোথায় গেল তার হিসাব নেই।
   - (d) 64 × 64 = 4096, এটিও অসম্ভব।

   **পরীক্ষার জন্য মনে রাখুন**

   - Subnet = $2^{\text{ধার করা bit}}$। Usable host = $2^{\text{host bit}} - 2$।
   - −2 করতে হয় শুধু host-এর বেলায়। পুরোনো বইয়ে subnet থেকেও 2 বাদ দেওয়া হতো, এখন দেওয়া হয় না।
   - 172.16.x.x Class B হলেও এখানে শুরু /24 থেকে, তাই ধার গুনবেন 24 থেকে, 16 থেকে নয়।

   </blockquote>
   </details>

10. **What is the primary function of Network Address Translation (NAT)?** *[NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 810], [Officer (IT) 2026 NPU PreliAna 465]*  
   (a) Encrypt network traffic  
   (b) Convert private IP addresses into public IP addresses  
   (c) Assign MAC addresses  
   (d) Block viruses

   answer: b — Convert private IP addresses into public IP addresses  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Convert private IP addresses into public IP addresses।** NAT ভেতরের private IP বদলে public IP বসায়, যাতে device Internet-এ যেতে পারে।

   **আগে বেসিকটা বুঝি**

   নামটিই কাজ বলে দেয়: **N**etwork **A**ddress **T**ranslation, অর্থাৎ network-এর ঠিকানা অনুবাদ করা।

   দুই ধরনের ঠিকানা আছে:

   - **Private IP:** বাসা বা অফিসের ভেতরের ঠিকানা। `10.x.x.x`, `172.16.x.x`–`172.31.x.x` অথবা `192.168.x.x`। Internet-এর router এগুলো এগিয়ে দেয় না।
   - **Public IP:** Internet-এ চেনা যায় এমন ঠিকানা, ISP দেয়।

   অফিসের চিঠির মতো ভাবুন। কর্মী চিঠিতে নিজের ডেস্ক নম্বর লেখেন। বাইরে পাঠানোর আগে reception সেখানে অফিসের ঠিকানা বসায়। উত্তর এলে খাতা দেখে আবার সেই ডেস্কে পৌঁছে দেয়। Router-ই এখানে reception, আর খাতাটি **NAT table**।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | প্রেরকের ঠিকানা |
   |---|---|
   | PC থেকে বের হলো | 192.168.1.10 (private) |
   | Router পার হলো | 203.0.113.5 (public) |

   - ধাপ ১: Router বের হওয়া packet-এর private IP বদলে public IP বসায়।
   - ধাপ ২: উত্তর ফিরলে উল্টো বদল করে PC-কে দেয়।
   - ধাপ ৩: এই private → public বদলই NAT-এর মূল কাজ, অপশন **(b)**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Network traffic encrypt করে IPsec, TLS বা VPN। NAT data-কে গোপন করে না, শুধু ঠিকানা বদলায়।
   - (c) MAC address বসিয়ে দেয় network card-এর নির্মাতা।
   - (d) Virus ঠেকায় antivirus।

   **পরীক্ষার জন্য মনে রাখুন**

   - NAT-এর বড় লাভ: অনেক device একটি public IP ভাগ করে, তাই IPv4 address বাঁচে।
   - তিন ধরন: **Static** (একের সাথে এক), **Dynamic** (কয়েকটি public IP থেকে), **PAT/Overload** (অনেক device, এক public IP, port দিয়ে আলাদা)।
   - NAT চলে router বা firewall-এ।
   - গুলিয়ে ফেলবেন না: DHCP IP দেয়, DNS নাম → IP, ARP IP → MAC, NAT private ↔ public।

   </blockquote>
   </details>

11. **Which technique allows subnets of different sizes within the same network?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 810]*  
   (a) NAT  
   (b) VLSM  
   (c) VLAN  
   (d) STP

   answer: b — VLSM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) VLSM।** একই network-কে ছোট-বড় নানা মাপের subnet-এ ভাগ করার কৌশলই VLSM।

   **আগে বেসিকটা বুঝি**

   - **Subnet:** বড় network কেটে বানানো ছোট network।
   - **Subnet mask:** subnet কত বড় হবে তা ঠিক করে। /25-এ 126টি device, /27-এ 30টি।

   ধরুন আপনার এক বিভাগে 100টি PC, আরেকটিতে 50টি, আরেকটিতে 20টি। ভাগ করার দুটি উপায়:

   - **FLSM** (Fixed Length Subnet Mask): সব subnet এক মাপের।
   - **VLSM** (Variable Length Subnet Mask): যার যত দরকার, তত বড়। Variable মানেই "বদলায়"।

   ![উপরে FLSM-এ চারটি সমান /26; নিচে VLSM-এ একটি /25, একটি /26, একটি /27 ও কিছু বাকি](images/computer-networks-vlsm-vs-flsm-0251.svg)
   *দুটি লম্বা ফালিই একই /24 network। নিচেরটিতে টুকরোর মাপ আলাদা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: FLSM-এ প্রতিটি /26-এ 62টি জায়গা। 100টি PC এক subnet-এ আঁটে না, আবার 20 PC-র বিভাগে 42টি নষ্ট।
   - ধাপ ২: VLSM-এ 100 → /25, 50 → /26, 20 → /27। সবাই আঁটে, আরও 32টি address হাতে থাকে।
   - ধাপ ৩: প্রশ্নের "subnets of **different sizes**" ঠিক এটাই, তাই **VLSM**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) NAT private IP-কে public IP-তে বদলায়।
   - (c) VLAN একটি switch-কে কয়েকটি আলাদা network-এ ভাগ করে। নামটি VLSM-এর মতো, কিন্তু address-এর মাপ নিয়ে কাজ করে না।
   - (d) STP (Spanning Tree Protocol) switch-এর মাঝে data যেন গোল হয়ে না ঘোরে তা দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - VLSM করার সময় **সবচেয়ে বড়** subnet আগে বসান, তারপর ছোটগুলো।
   - VLSM-কে বলা হয় "subnet-কে আবার subnet করা"।
   - VLSM চলে এমন routing protocol: RIPv2, OSPF, EIGRP, IS-IS, BGP। এরা mask-ও পাঠায় (**classless**)।
   - VLSM চলে না: RIPv1, IGRP (**classful**)।
   - উল্টো কাজ **supernetting**: ছোট ছোট network মিলিয়ে একটি বড় route বানানো।

   </blockquote>
   </details>

12. **Which is a Class A IP Address?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 465], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 819]*  
   (a) 10.25.16.5  
   (b) 172.16.10.1  
   (c) 192.168.1.10  
   (d) 224.0.0.5

   answer: a — 10.25.16.5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 10.25.16.5।** প্রথম সংখ্যা 10, আর Class A-র প্রথম সংখ্যা 1 থেকে 126-এর মধ্যে হয়।

   **আগে বেসিকটা বুঝি**

   শুরুর দিকে IPv4 address-কে মাপ অনুযায়ী পাঁচটি দলে ভাগ করা হয়েছিল: A, B, C, D, E। Class A-র network খুব বড়, Class C-র ছোট।

   কোন address কোন class-এর, তা বুঝতে **শুধু প্রথম সংখ্যাটি** (প্রথম octet) দেখলেই হয়:

   | Class | প্রথম সংখ্যা | কাজ |
   |---|---|---|
   | **A** | **1 – 126** | খুব বড় network |
   | B | 128 – 191 | মাঝারি network |
   | C | 192 – 223 | ছোট network |
   | D | 224 – 239 | multicast (বাছাই করা একদলকে একসাথে পাঠানো) |
   | E | 240 – 255 | গবেষণার জন্য রাখা |

   127 নেই, কারণ সেটি **loopback**: computer নিজের সাথেই কথা বলার address।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: চারটি অপশনের প্রথম সংখ্যা: 10, 172, 192, 224।
   - ধাপ ২: 1 থেকে 126-এর মধ্যে আছে শুধু 10।
   - ধাপ ৩: তাই **10.25.16.5** Class A।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 172.16.10.1: 172 পড়ে 128–191-এ, Class B।
   - (c) 192.168.1.10: 192 পড়ে 192–223-এ, Class C।
   - (d) 224.0.0.5: 224 পড়ে 224–239-এ, Class D। OSPF routing protocol এই address দিয়ে সব OSPF router-কে একসাথে ডাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুরুর সীমা: A 1, B 128, C 192, D 224, E 240।
   - Class A-র default mask 255.0.0.0 (/8): 8টি network bit, 24টি host bit।
   - প্রথম কয়েকটি bit দেখেও চেনা যায়: A `0`, B `10`, C `110`, D `1110`, E `1111`।
   - 10.25.16.5 একই সাথে **private** address-ও, কারণ 10.0.0.0/8 পুরোটাই private।

   </blockquote>
   </details>

13. **Which is a Private IP Address?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 466], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) 8.8.8.8  
   (b) 172.16.5.10  
   (c) 200.1.1.1  
   (d) 150.10.10.5

   answer: b — 172.16.5.10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 172.16.5.10।** 172.16 থেকে 172.31 পর্যন্ত সব address ভেতরের network-এর জন্য রাখা, এটি তারই একটি।

   **আগে বেসিকটা বুঝি**

   **Private IP** হলো এমন address, যা যে কেউ নিজের বাসা বা অফিসে বিনা অনুমতিতে ব্যবহার করতে পারে। আপনার router-এর `192.168.0.1` হয়তো পাশের বাসার router-এও আছে। সমস্যা হয় না, কারণ এগুলো Internet-এ বের হয় না।

   RFC 1918 নিয়মে মাত্র তিনটি এলাকা private:

   - `10` দিয়ে শুরু সব address।
   - `172.16` থেকে `172.31` দিয়ে শুরু address।
   - `192.168` দিয়ে শুরু সব address।

   এর বাইরের সাধারণ address-গুলো **public**, মানে Internet-এ চলে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনের শুরু মিলিয়ে দেখি:

   | অপশন | শুরু | তিন এলাকায় আছে? |
   |---|---|---|
   | 8.8.8.8 | 8 | না |
   | **172.16.5.10** | **172.16** | **হ্যাঁ** |
   | 200.1.1.1 | 200 | না |
   | 150.10.10.5 | 150 | না |

   এখানে 172-এর পরের সংখ্যা 16, যা 16–31 সীমার একেবারে প্রথম মান। সীমার মান নিজেও ধরা হয়, তাই এটি private।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 8.8.8.8 Google-এর public DNS server, সারা পৃথিবী থেকে পৌঁছানো যায়।
   - (c) 200.1.1.1 Class C-র public address। Class C-তে private শুধু 192.168।
   - (d) 150.10.10.5 Class B-র public address। Class B-তে private শুধু 172.16–172.31।

   **পরীক্ষার জন্য মনে রাখুন**

   - CIDR-এ লেখা: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16।
   - "Class B" আর "private" এক কথা নয়। Class B-র খুব ছোট একটি অংশ private।
   - 127.x.x.x (loopback) ও 169.254.x.x (APIPA) বিশেষ address, কিন্তু RFC 1918-এর private নয়।
   - Private IP থেকে Internet-এ যেতে router-এ NAT লাগে।

   </blockquote>
   </details>

14. **What is the broadcast address of 192.168.10.1/26?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 466], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 821]*  
   (a) 192.168.10.0  
   (b) 192.168.10.62  
   (c) 192.168.10.63  
   (d) 192.168.10.255

   answer: c — 192.168.10.63  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 192.168.10.63।** /26 network-এ 64টি করে address, তাই প্রথম দলটি .0 থেকে .63, আর শেষ address-টিই broadcast।

   **আগে বেসিকটা বুঝি**

   - **Broadcast address:** একটি subnet-এর **শেষ** address। এখানে পাঠালে ওই subnet-এর সবাই পায়।
   - **Network address:** subnet-এর **প্রথম** address, subnet-এর নাম।
   - **/26:** 32 bit-এর 26টি network-এর, 6টি host-এর।

   তাহলে broadcast বের করা মানে দুটি কাজ: `192.168.10.1` কোন দলে আছে খোঁজা, তারপর সেই দলের শেষ address নেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Host bit 6টি, তাই প্রতি দলে $2^6 = 64$টি address।
   - ধাপ ২: 64 করে ভাগ করলে শেষ octet-এর দলগুলো হয় 0–63, 64–127, 128–191, 192–255।
   - ধাপ ৩: আমাদের address-এর শেষ সংখ্যা 1, তাই সে আছে প্রথম দলে, 0–63।

   ![192.168.10.0/24-এর চারটি /26 block; প্রথম block-এ .0 network, .1 থেকে .62 host, .63 broadcast](images/computer-networks-slash26-blocks-0254.svg)
   *নিচের কমলা ঘরটি দেখুন: দলের একদম শেষ address।*

   - ধাপ ৪: এই দলের শেষ address **192.168.10.63**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 192.168.10.0 দলের প্রথম address, মানে network address।
   - (b) 192.168.10.62 device-কে দেওয়া যায় এমন শেষ address। Broadcast এর ঠিক পরেরটি।
   - (d) 192.168.10.255 broadcast হতো mask /24 হলে। /26-এ এটি চতুর্থ দলের broadcast।

   **পরীক্ষার জন্য মনে রাখুন**

   - Broadcast = পরের network-এর শুরু − 1। এখানে 64 − 1 = 63।
   - প্রথম host = network + 1, শেষ host = broadcast − 1।
   - Broadcast address-এর শেষ সংখ্যা সব সময় **বিজোড়**, network address-এর **জোড়** (/30 পর্যন্ত subnet-এ)।
   - 255.255.255.255 হলো limited broadcast, শুধু নিজের network-এ থাকে। 192.168.10.63-এর মতো address-কে বলে directed broadcast।

   </blockquote>
   </details>

15. **IPv4 address size is:** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) 16-bit  
   (b) 32-bit  
   (c) 64-bit  
   (d) 128-bit

   answer: b — 32-bit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 32-bit।** IPv4 address চারটি সংখ্যা দিয়ে তৈরি, প্রতিটি 8 bit, মোট 32 bit।

   **আগে বেসিকটা বুঝি**

   - **Bit:** computer-এর সবচেয়ে ছোট তথ্য, 0 অথবা 1।
   - **IP address:** network-এ একটি device-এর ঠিকানা।
   - **IPv4:** IP-র চতুর্থ version, এখনো খুব বেশি ব্যবহার হয়।

   আমরা লিখি `192.168.1.1`, computer দেখে এভাবে:

   | 192 | 168 | 1 | 1 |
   |---|---|---|---|
   | 11000000 | 10101000 | 00000001 | 00000001 |

   প্রতিটি ভাগে 8টি bit, তাই এর নাম **octet** (octa = আট)। 8 bit-এ সবচেয়ে বড় সংখ্যা 255, এজন্যই IP-র কোনো অংশ 255-এর বেশি হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: IPv4-এ ভাগ আছে 4টি।
   - ধাপ ২: প্রতি ভাগে 8 bit।
   - ধাপ ৩: 4 × 8 = **32 bit**।

   32 bit দিয়ে $2^{32}$, মানে প্রায় 430 কোটি আলাদা address হয়। পৃথিবীর সব device-এর জন্য এটি যথেষ্ট নয়, তাই এসেছে IPv6।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 16-bit হলো TCP বা UDP port নম্বরের মাপ।
   - (c) 64-bit সাধারণত IPv6 address-এর interface ID অংশের মাপ, পুরো address-এর নয়।
   - (d) 128-bit হলো **IPv6** address। তাড়াহুড়োয় version না দেখলে এই ভুল হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | জিনিস | মাপ | লেখার ধরন |
   |---|---|---|
   | IPv4 address | 32 bit (4 byte) | দশমিক, মাঝে dot |
   | IPv6 address | 128 bit (16 byte) | hexadecimal, মাঝে colon |
   | MAC address | 48 bit (6 byte) | hexadecimal |
   | Port নম্বর | 16 bit | 0 – 65535 |

   - IPv4 header 20 থেকে 60 byte, IPv6-এর মূল header সব সময় 40 byte।
   - IPv6 address IPv4-এর চেয়ে 4 গুণ লম্বা, কিন্তু address-এর সংখ্যা $2^{96}$ গুণ বেশি।

   </blockquote>
   </details>

16. **Which statement best describes a public IP address?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 869]*  
   (a) Used only within a local network  
   (b) Not routable on the Internet  
   (c) Assigned only by local routers  
   (d) Unique and globally routable on the Internet

   answer: d — Unique and globally routable on the Internet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Unique and globally routable on the Internet।** Public IP সারা পৃথিবীতে একটিই, তাই যেকোনো জায়গা থেকে সেখানে data পৌঁছানো যায়।

   **আগে বেসিকটা বুঝি**

   অপশনের দুটি শব্দ আগে বুঝে নিন:

   - **Unique:** অনন্য, একই address দুজনের নেই।
   - **Routable:** Internet-এর router-রা ওই address-এর দিকে packet এগিয়ে দিতে রাজি।

   **Public IP** আপনার বাড়ির পূর্ণ ডাক ঠিকানার মতো, পৃথিবীর যেকোনো জায়গা থেকে চিঠি আসে। **Private IP** হলো "দোতলার বাম ঘর", শুধু বাড়ির ভেতরের লোক বোঝে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ভাবুন, দুই জায়গায় একই public IP থাকলে কী হতো? Router বুঝত না কোথায় পাঠাবে। তাই public IP **unique** হতেই হয়।
   - ধাপ ২: Website-এর server-এ পৃথিবীর সবাইকে পৌঁছাতে হয়, তাই এটি **globally routable**।
   - ধাপ ৩: দুটি গুণই আছে শুধু **(d)**-তে।

   এই অনন্যতা বজায় রাখতে address দেওয়া হয় ধাপে ধাপে: **IANA** → অঞ্চলভিত্তিক সংস্থা (**RIR**, আমাদের অঞ্চলে APNIC) → **ISP** → আপনি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) শুধু local network-এ চলে **private** IP।
   - (b) Internet-এ routable নয়, এটিও private IP-র বৈশিষ্ট্য।
   - (c) বাসার router সাধারণত DHCP দিয়ে private IP দেয়। Public IP আসে ISP থেকে।

   খেয়াল করুন, (a), (b) ও (c) তিনটিই আসলে private IP-র কথা বলছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Public IP | Private IP |
   |---|---|---|
   | কোথায় চলে | পুরো Internet | নিজের network |
   | অনন্য? | সারা পৃথিবীতে | শুধু নিজের network-এ |
   | কে দেয় | ISP | router (DHCP) বা admin |
   | উদাহরণ | 8.8.8.8 | 192.168.1.10 |

   - Private এলাকা: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16।
   - Private থেকে public-এ যাওয়ার সেতু হলো **NAT**।

   </blockquote>
   </details>

17. **** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 233]*  
   (a) You are given the network  
   128. 0.0.0/16. You need to create 492 subnets.  
   (i) Calculate the number of hosts per subnet.  
   (ii) Determine the subnet mask.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (i) প্রতি subnet-এ 126টি usable host, (ii) subnet mask 255.255.255.128 (/25)।** 492টি subnet বানাতে 9টি bit ধার নিতে হয়, তাতে /16 বেড়ে /25 হয়।

   এটি আসলে লিখিত ধরনের প্রশ্ন। (a) আর (b) বলে বাছাই করার মতো অপশন ছাপা নেই, তাই হিসাব করে উত্তর বের করতে হবে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দেওয়া আছে `128.0.0.0/16` (ছাপায় 128-এর পরে একটি ফাঁক পড়েছে)। এর মানে:

   - IP address-এর 32 bit-এর প্রথম **16টি network**-এর, এগুলো বদলানো যাবে না।
   - বাকি **16টি host bit**, এগুলো আমাদের হাতে।

   একটি বড় network কেটে ছোট network (**subnet**) বানাতে host bit থেকে কয়েকটি ধার নিতে হয়। 1 bit ধার নিলে 2টি subnet, 2 bit নিলে 4টি, 3 bit নিলে 8টি। প্রতি bit-এ সংখ্যা দ্বিগুণ হয়।

   **এবার প্রশ্নটা সমাধান করি**

   **ধাপ ১: কয়টি bit ধার নেব?** 492 বা তার বেশি subnet দরকার।

   - $2^8 = 256$, কম পড়ে।
   - $2^9 = 512$, যথেষ্ট। তাই ধার **9 bit**।

   **ধাপ ২: নতুন prefix।** 16 + 9 = 25, অর্থাৎ **/25**।

   **ধাপ ৩: Subnet mask।** 25টি 1, তারপর 7টি 0:

   ```text
   11111111.11111111.11111111.10000000
      255  .   255  .   255  .   128
   ```

   **ধাপ ৪: প্রতি subnet-এ host।** বাকি host bit = 32 − 25 = 7।

   $$2^7 - 2 = 128 - 2 = 126$$

   2 বাদ যায় কারণ প্রথম address (network) আর শেষ address (broadcast) কোনো device-কে দেওয়া যায় না।

   **ফলাফল দেখতে কেমন:**

   | Subnet | Device-এর জন্য |
   |---|---|
   | 128.0.0.0/25 | 128.0.0.1 – 128.0.0.126 |
   | 128.0.0.128/25 | 128.0.0.129 – 128.0.0.254 |
   | 128.0.1.0/25 | 128.0.1.1 – 128.0.1.126 |

   মোট 512টি subnet হয়, 492টি কাজে লাগে, 20টি হাতে থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   ছাপা প্রশ্নে বাছাই করার অপশন নেই। তবে হিসাবে এই ভুলগুলো সহজেই হয়:

   - /24 বা 255.255.255.0: এতে ধার হয় 8 bit, subnet হয় মাত্র 256টি, 492-এর কম।
   - /26 বা 255.255.255.192: এতে ধার হয় 10 bit, subnet হয় 1024টি। কাজ চলে, কিন্তু প্রতি subnet-এ host কমে 62 হয়ে যায়।
   - প্রতি subnet-এ 128 host: network আর broadcast address বাদ দিতে ভুলে গেলে এই সংখ্যা আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Subnet চাইলে: $2^s \ge$ দরকারি subnet, এমন সবচেয়ে ছোট s। নতুন prefix = পুরোনো prefix + s।
   - Host চাইলে: $2^h - 2 \ge$ দরকারি host। Prefix = 32 − h।
   - যাচাই: ধার করা bit + বাকি host bit = শুরুর host bit (9 + 7 = 16)।
   - 128 দিয়ে শুরু address Class B, default mask /16।
   - কাছাকাছি মান: /24 → 254 host, /25 → 126 host, /26 → 62 host।

   </blockquote>
   </details>

18. **An IP address is given 192.168.3.0, need to 254 useable host. What is the CIDR value and subnet mask?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 889]*  
   a) 255.255.255.0  
   b) 255.255.255.128  
   c) 255.255.255.192  
   d) 255.255.254.0

   answer: a — 255.255.255.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 255.255.255.0।** 254টি device বসাতে শেষ সংখ্যাটি পুরোটাই device-এর জন্য ছাড়তে হয়, তাই mask-এর শেষে 0।

   **আগে বেসিকটা বুঝি**

   - **Usable host:** যে address কোনো device-কে দেওয়া যায়।
   - **CIDR value:** `/24`-এর মতো লেখা, কয়টি bit network-এর তা বলে।
   - **Subnet mask:** একই কথা, চারটি সংখ্যায় লেখা। `/24` আর `255.255.255.0` একই জিনিস।

   আগের অনেক প্রশ্নে mask থেকে host বের করতে হয়। এখানে **উল্টো**: host দেওয়া, mask চাই।

   প্রতিটি subnet-এ 2টি address বরাদ্দ থাকে (প্রথমটি network, শেষটি broadcast)। তাই 254টি host মানে মোট 254 + 2 = 256টি address লাগবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 256টি address বানাতে কয়টি host bit লাগে? $2^8 = 256$, তাই 8টি।
   - ধাপ ২: Network bit = 32 − 8 = 24। **CIDR value /24**।
   - ধাপ ৩: 24 = 8 + 8 + 8, তাই mask-এ তিনটি 255 আর শেষে 0: **255.255.255.0**।

   পুরো network দাঁড়ায়:

   | | Address |
   |---|---|
   | Network | 192.168.3.0 |
   | Device-এর জন্য | 192.168.3.1 – 192.168.3.254 |
   | Broadcast | 192.168.3.255 |

   প্রশ্নে CIDR value-ও চাওয়া হয়েছে, কিন্তু অপশনে শুধু mask আছে। CIDR value হবে /24।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 255.255.255.128 (/25)-এ 126টি host, কম পড়ে।
   - (c) 255.255.255.192 (/26)-এ 62টি host, আরও কম।
   - (d) 255.255.254.0 (/23)-এ 510টি host। জায়গা হয়, কিন্তু 254-এর দ্বিগুণেরও বেশি, তাই অকারণ অপচয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Host দেওয়া থাকলে: host + 2 করুন, তারপর তার সমান বা ঠিক বড় 2-এর ঘাত নিন।
   - সীমার কাছে সাবধান: 255টি host চাইলে 257টি address লাগে, তখন /24-এ হবে না, /23 লাগবে।
   - /22 → 1022, /23 → 510, /24 → 254, /25 → 126, /26 → 62।
   - 192.168.x.x Class C, যার default mask-ও /24।

   </blockquote>
   </details>

19. **What is IP class and number of sub-networks if the subnet mask is 255.224.0.0?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)]*  
   (A) Class A, 3  
   (B) Class A, 8  
   (C) Class B, 3  
   (D) Class B, 32

   answer: B — Class A, 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Class A, 8।** Mask-এ পুরো 255 আছে শুধু একটি, তাই এটি Class A, আর 224 মানে 3টি bit ধার নিয়ে 8টি subnet।

   **আগে বেসিকটা বুঝি**

   **Subnet mask**-এ 1 মানে network bit, 0 মানে host bit। প্রতিটি class-এর একটি স্বাভাবিক (**default**) mask আছে:

   | Class | Default mask | Network bit |
   |---|---|---|
   | A | 255.0.0.0 | 8 |
   | B | 255.255.0.0 | 16 |
   | C | 255.255.255.0 | 24 |

   Network-কে ছোট ছোট **sub-network** (subnet)-এ কাটতে host bit ধার নিয়ে network-এ দেওয়া হয়। তখন default mask-এর পরে আরও কিছু 1 যোগ হয়। তাই mask কেবল default-এর চেয়ে **লম্বা** হতে পারে, ছোট নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 224-কে binary করুন: 128 + 64 + 32 = 224, তাই `11100000`। এতে 1 আছে 3টি।

   ![255.224.0.0-এর 32 bit: 8টি Class A network bit, 3টি ধার করা bit, 21টি host bit](images/computer-networks-mask-255-224-bits-0259.svg)
   *কমলা 3টি ঘর দেখুন: এগুলোই ধার করা bit, subnet তৈরি হয় এখান থেকে।*

   - ধাপ ২: মোট network bit = 8 + 3 = 11, অর্থাৎ /11।
   - ধাপ ৩: Class B-তে কমপক্ষে 16 আর Class C-তে 24টি network bit লাগে। 11 তার চেয়ে কম, তাই এটি **Class A**।
   - ধাপ ৪: ধার করা bit = 11 − 8 = 3।
   - ধাপ ৫: Subnet-এর সংখ্যা = 2 × 2 × 2 = $2^3$ = **8**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Class ঠিক, কিন্তু 3 হলো ধার করা **bit**-এর সংখ্যা, subnet-এর নয়।
   - (C) Class B-র mask কমপক্ষে 255.255.0.0। এখানে দ্বিতীয় সংখ্যা 224।
   - (D) Class ভুল, সংখ্যাও ভুল। 32টি subnet পেতে 5 bit ধার লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Octet-এর মান | 1-এর সংখ্যা | Subnet |
   |---|---|---|
   | 128 | 1 | 2 |
   | 192 | 2 | 4 |
   | 224 | 3 | 8 |
   | 240 | 4 | 16 |
   | 248 | 5 | 32 |
   | 252 | 6 | 64 |

   - পুরোনো বইয়ে subnet = $2^n - 2$ ধরা হতো, তাতে 6 আসে। এখন $2^n$ ধরা হয়, অপশনেও 6 নেই।
   - এখানে host bit 21টি, তাই প্রতি subnet-এ $2^{21} - 2$ = 2,097,150টি host।

   </blockquote>
   </details>

20. **What is the class and subnet mask if the subnet mask is 255.224.0.0? [ সাবনেট মাস্ক 255.224.0.0 হলে এর ক্লাস এবং মাস্ক বিট কত? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*  
   (A) Class A, 8  
   (B) Class A, 3  
   (C) Class B, 3  
   (D) Class B, 32

   answer: B — Class A, 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Class A, 3।** Mask-টির শুরু Class A-র মতো, আর তার পরে বাড়তি 3টি bit subnet বানাতে নেওয়া হয়েছে।

   **আগে বেসিকটা বুঝি**

   একটি IP address-এ মোট 32টি bit (0 বা 1) থাকে। এগুলো 8টি করে চার ভাগে লেখা হয়, প্রতিটি ভাগের নাম **octet**।

   **Subnet mask** বলে দেয়, address-এর কোন bit গুলো network চেনায় আর কোনগুলো সেই network-এর ভেতরের device (host) চেনায়:

   - mask-এর `1` = network-এর অংশ
   - mask-এর `0` = host-এর অংশ

   প্রতিটি class-এর একটি নিজস্ব (default) mask আছে। Class A-র default mask `255.0.0.0`, মানে প্রথম 8টি bit network। এর পরে host-এর জায়গা থেকে কিছু bit নিয়ে network-কে ছোট ছোট ভাগ করা যায়। ওই ভাগগুলোই **subnet**, আর নেওয়া bit গুলোকে বলে **borrowed bit**।

   **এবার প্রশ্নটা সমাধান করি**

   ![255.224.0.0 mask-এর 32টি bit: প্রথম 8টি Class A-র, পরের 3টি borrowed subnet bit, বাকি 21টি host bit](images/computer-networks-mask-224-borrowed-bits-0260.svg)
   *সবুজ ঘর তিনটি দেখুন: এগুলোই প্রশ্নের "3"।*

   - ধাপ ১: 255 = `11111111`, মানে প্রথম 8টি bit-ই 1। শুধু প্রথম octet পুরো 255, তাই এটি Class A-র mask থেকে শুরু।
   - ধাপ ২: 224 = 128 + 64 + 32 = `11100000`। এখানে বাড়তি **3টি** 1 আছে।
   - ধাপ ৩: তাই উত্তর Class A, আর বাড়তি mask bit 3টি।

   মোট 1 আছে 8 + 3 = 11টি, তাই পুরো mask-কে `/11` লেখা যায়। প্রশ্নে "মাস্ক বিট" বলতে মোট 11 নয়, বাড়তি 3টি bit বোঝানো হয়েছে; অপশনে 11 নেইও।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 8 হলো Class A-র নিজের default bit, বাড়তি bit নয়।
   - (C) Class B-র default mask `255.255.0.0`। এখানে দ্বিতীয় octet 224, পুরো 255 নয়।
   - (D) 32 হলো পুরো IP address-এর bit সংখ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | Default mask | Prefix |
   |---|---|---|
   | A | 255.0.0.0 | /8 |
   | B | 255.255.0.0 | /16 |
   | C | 255.255.255.0 | /24 |

   - Mask octet-এ কয়টি 1: 128 → 1, 192 → 2, 224 → 3, 240 → 4, 248 → 5, 252 → 6, 254 → 7, 255 → 8।
   - 3টি borrowed bit দিয়ে $2^3 = 8$টি subnet হয়।
   - এখানে host bit 32 − 11 = 21টি, তাই প্রতি subnet-এ $2^{21} - 2 = 2097150$টি host বসে।

   </blockquote>
   </details>

21. **Which of the following cannot be used as a public IP address?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)], [Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 76 (ET: N/A)]*  
   a. 17.0.0.1  
   b. 168.172.19.34  
   c. 172.15.29.63  
   d. 192.168.13.18

   answer: d — 192.168.13.18  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 192.168.13.18।** `192.168` দিয়ে শুরু সব address ঘর বা অফিসের ভেতরের ব্যবহারের জন্য রাখা, তাই এটি public হতে পারে না।

   **আগে বেসিকটা বুঝি**

   IP address হলো network-এ একটি device-এর ঠিকানা। ঠিকানা দুই রকম:

   - **Public IP:** পুরো Internet-এ একটিই থাকে, যেমন একটি বাড়ির পূর্ণ ডাক-ঠিকানা।
   - **Private IP:** শুধু নিজের network-এর ভেতরে চলে, যেমন অফিসের ভেতরের "রুম নম্বর 5"। হাজারটা অফিসে রুম নম্বর 5 থাকতে পারে, তাই বাইরের কেউ শুধু এটুকু দিয়ে খুঁজে পাবে না।

   একই private IP অনেক জায়গায় ব্যবহার হয় বলে Internet-এর router এগুলো বহন করে না। বাইরে যেতে হলে **NAT** (Network Address Translation) private IP-কে একটি public IP-তে বদলে দেয়।

   RFC 1918 নামের standard-এ private-এর জন্য তিনটি range ঠিক করা আছে:

   | শুরু | শেষ | CIDR |
   |---|---|---|
   | 10.0.0.0 | 10.255.255.255 | 10.0.0.0/8 |
   | 172.16.0.0 | 172.31.255.255 | 172.16.0.0/12 |
   | 192.168.0.0 | 192.168.255.255 | 192.168.0.0/16 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চায় যেটি public হতে **পারে না**, অর্থাৎ private address-টি।
   - ধাপ ২: প্রতিটি অপশনের প্রথম দুটি সংখ্যা table-এর সঙ্গে মেলান।
   - ধাপ ৩: শুধু `192.168.13.18` তৃতীয় range-এর ভেতরে পড়ে। এটাই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 17.0.0.1: 17 দিয়ে শুরু address public। Private হতে হলে প্রথম সংখ্যা 10 হতে হতো।
   - (b) 168.172.19.34: দেখতে চেনা লাগে, কিন্তু সংখ্যা উল্টো। 168.172 কোনো private range নয়।
   - (c) 172.15.29.63: একটুর জন্য বাইরে। Private range শুরু 172.**16** থেকে, 15 তার আগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ফাঁদ: 172.15.x.x, 172.32.x.x, 192.169.x.x আর 11.x.x.x সবই private range-এর বাইরে।
   - 172-এর বেলায় দ্বিতীয় সংখ্যা 16 থেকে 31 হলেই private।
   - 127.x.x.x (loopback) আর 169.254.x.x (link-local) private range নয়, তবে এগুলোও public Internet-এ চলে না।

   </blockquote>
   </details>

22. **How many address is there 200.10.10.10/20** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) 4096  
   (b) 1024  
   (c) 2048  
   (d) 1022

   answer: a — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 4096।** `/20` লেখার পর 12টি bit বদলানোর জন্য খালি থাকে, আর 12টি bit দিয়ে 4096 রকম address বানানো যায়।

   **আগে বেসিকটা বুঝি**

   `200.10.10.10/20`-এ দুটি অংশ আছে:

   - `200.10.10.10` একটি IPv4 address। এতে মোট **32 bit** থাকে।
   - `/20` হলো **prefix length**। মানে, বাম দিকের প্রথম 20টি bit network চেনায়, এগুলো পুরো block-এ একই থাকে।

   বাকি 32 − 20 = 12টি bit প্রতিটি device-এর জন্য আলাদা হয়। এগুলোর নাম **host bit**।

   এবার ভাবুন, host bit দিয়ে কয়টি address হয়? প্রতিটি bit 0 অথবা 1 হতে পারে।

   - 1টি bit → 2টি (0, 1)
   - 2টি bit → 4টি (00, 01, 10, 11)
   - 3টি bit → 8টি

   প্রতিটি নতুন bit সংখ্যাটাকে দ্বিগুণ করে। তাই $h$টি host bit-এ address হয় $2^h$টি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Host bit = 32 − 20 = 12।
   - ধাপ ২: মোট address = $2^{12}$। মনে রাখুন $2^{10} = 1024$, তাই $2^{12} = 1024 \times 4 = 4096$।
   - ধাপ ৩: প্রশ্নে "how many **address**" আছে, তাই মোট সংখ্যাটাই উত্তর: **4096**।

   এই block-টি 200.10.0.0 থেকে 200.10.15.255 পর্যন্ত। মিলিয়ে দেখুন: তৃতীয় octet-এ 0 থেকে 15 মোট 16টি মান, প্রতিটিতে 256টি address, 16 × 256 = 4096।

   "Usable host" চাইলে 2 বাদ দিতে হতো (প্রথমটি network address, শেষেরটি broadcast address)। তখন উত্তর হতো 4094।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 1024 = $2^{10}$, এটি /22 block-এর address সংখ্যা।
   - (c) 2048 = $2^{11}$, এটি /21 block-এর।
   - (d) 1022 = 1024 − 2, এটি /22-এর usable host।

   **পরীক্ষার জন্য মনে রাখুন**

   | Prefix | মোট address | Usable host |
   |---|---|---|
   | /19 | 8192 | 8190 |
   | /20 | 4096 | 4094 |
   | /21 | 2048 | 2046 |
   | /22 | 1024 | 1022 |
   | /23 | 512 | 510 |

   - Prefix 1 কমলে address দ্বিগুণ, 1 বাড়লে অর্ধেক।
   - "Address" চাইলে $2^h$, "host" চাইলে $2^h - 2$।

   </blockquote>
   </details>

23. **Which is suitable subnet mask for 200 host?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)]*  
   (a) 255.255.0.200  
   (b) 255.255.255.0  
   (c) 255.0.0.0  
   (d) 255.255.200.0

   answer: b — 255.255.255.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 255.255.255.0।** এই mask-এ একটি network-এ 254টি device বসে, তাই 200টি host সহজেই জায়গা পায়, আর খুব বেশি address নষ্টও হয় না।

   **আগে বেসিকটা বুঝি**

   **Host** মানে network-এ যুক্ত একটি device: PC, printer, phone। প্রতিটি host-এর একটি করে IP address লাগে।

   **Subnet mask** ঠিক করে একটি network কত বড় হবে। Mask-কে binary-তে লিখলে বাম দিকে টানা `1` (network-এর অংশ), তারপর টানা `0` (host-এর অংশ)। যত বেশি 0, তত বেশি host।

   $h$টি 0 থাকলে address হয় $2^h$টি। তার থেকে 2টি কাউকে দেওয়া যায় না: প্রথমটি network-এর নিজের নাম (network address), শেষেরটি সবাইকে একসঙ্গে ডাকার ঠিকানা (broadcast address)। তাই host বসে $2^h - 2$টি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 7টি host bit নিলে $2^7 - 2 = 126$। 200-এর কম, হবে না।
   - ধাপ ২: 8টি host bit নিলে $2^8 - 2 = 254$। 200-এর বেশি, চলবে।
   - ধাপ ৩: শেষ 8টি bit 0 মানে শেষ octet পুরোটা 0, বাকি তিনটি 255। Mask হলো **255.255.255.0**, ছোট করে `/24`।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 255.255.0.200 কোনো mask-ই নয়। 0-এর পরে আবার 200 এসেছে, অথচ একবার 0 শুরু হলে আর 1 আসতে পারে না।
   - (c) 255.0.0.0-তে 24টি host bit, প্রায় 1 কোটি 67 লাখ host ধরে। 200 জনের জন্য এত বড় network চরম অপচয়।
   - (d) 255.255.200.0-ও ভুল mask। 200 = `11001000`, এখানে 1-এর মাঝখানে 0 ঢুকে গেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Mask-এর octet শুধু এই নয়টি মান হতে পারে: 0, 128, 192, 224, 240, 248, 252, 254, 255। অন্য সংখ্যা দেখলেই অপশনটি বাদ।
   - Host bit ও host সংখ্যা: 2 → 2, 3 → 6, 4 → 14, 5 → 30, 6 → 62, 7 → 126, 8 → 254।
   - "Suitable" mask মানে যেটিতে সব host ধরে, আবার অপচয় সবচেয়ে কম।

   </blockquote>
   </details>

24. **Which one is Private IP address?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) 192.168.10.10  
   (b) 11.15.10.10  
   (c) 1.1.1.1  
   (d) 172.16.5.3

   answer: a — 192.168.10.10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 192.168.10.10।** `192.168` দিয়ে শুরু সব address private। তবে সাবধান, অপশন (d)-ও আসলে private; প্রশ্নটিতে ত্রুটি আছে।

   **আগে বেসিকটা বুঝি**

   **Private IP address** হলো শুধু ঘর, অফিস বা প্রতিষ্ঠানের ভেতরের network-এ ব্যবহারের ঠিকানা। আপনার বাসার Wi-Fi router phone-কে যে 192.168.x.x ঠিকানা দেয়, সেটিই এর চেনা উদাহরণ। একই ঠিকানা পাশের বাসাতেও থাকতে পারে, তাই Internet-এর router এগুলো বহন করে না। বাইরে যাওয়ার সময় **NAT** private ঠিকানাকে public ঠিকানায় বদলে দেয়।

   RFC 1918 অনুযায়ী private range তিনটি:

   - 10.0.0.0 – 10.255.255.255
   - 172.16.0.0 – 172.31.255.255
   - 192.168.0.0 – 192.168.255.255

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (a) 192.168.10.10 তৃতীয় range-এ পড়ে, তাই private।
   - ধাপ ২: (d) 172.16.5.3 দ্বিতীয় range-এ পড়ে, কারণ 172-এর পরের সংখ্যা 16। তাই এটিও private।
   - ধাপ ৩: একটি বেছে নিতে হলে (a), কারণ দেওয়া উত্তরে সেটিই আছে, আর 192.168.x.x সবচেয়ে পরিচিত private range।

   মিলিয়ে দেখার মতো ব্যাপার: BPSC 2020-এর প্রায় একই প্রশ্নে প্রথম অপশন ছিল 192.16**9**.10.10, যা private নয়। সেখানে উত্তর 172.16.5.3। এখানে সম্ভবত 169-এর জায়গায় 168 ছাপা হওয়ায় দুটি সঠিক অপশন হয়ে গেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 11.15.10.10 public। প্রথম সংখ্যা 10 হলে private হতো, 11 নয়।
   - (c) 1.1.1.1 public। এটি Cloudflare-এর DNS server-এর ঠিকানা।
   - (d) 172.16.5.3 নিয়ম অনুযায়ী ভুল নয়, এটিও private। শুধু দেওয়া উত্তরে এটি ধরা হয়নি।

   **পরীক্ষার জন্য মনে রাখুন**

   - CIDR আকারে: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16।
   - 172.16 থেকে 172.31 পর্যন্ত private; 172.15 আর 172.32 public।
   - 192.168 private, 192.169 public। এক অঙ্কের পার্থক্য খেয়াল করুন।

   </blockquote>
   </details>

25. **What is the maximum number of IP addresses that can be assigned to be the host on a local subnet that uses the 255.255.255.224 subnet mask?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) 16  
   b) 32  
   b) 31  
   d) 30

   answer: d — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 30।** এই mask-এ প্রতিটি subnet-এ 32টি address হয়, তার মধ্যে 2টি host-কে দেওয়া যায় না।

   **আগে বেসিকটা বুঝি**

   - **Subnet:** বড় network-এর একটি ছোট ভাগ।
   - **Host:** ওই subnet-এ যুক্ত একটি device, যেমন PC বা printer।
   - **Subnet mask:** 32 bit-এর একটি সংখ্যা। এর `1` গুলো network-এর অংশ, `0` গুলো host-এর অংশ দেখায়।

   তাই host কয়টি বসবে জানতে হলে mask-এ কয়টি `0` আছে, সেটাই গুনতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 255.255.255.224-এর প্রথম তিনটি octet 255, এগুলোতে কোনো 0 নেই। শুধু শেষ octet দেখুন।
   - ধাপ ২: 224 = 128 + 64 + 32, তাই binary-তে `11100000`। এখানে 0 আছে **5টি**।
   - ধাপ ৩: প্রতিটি bit 0 বা 1 হতে পারে, তাই 5টি bit-এ address হয় 2 × 2 × 2 × 2 × 2 = 32টি।
   - ধাপ ৪: দুটি address বাদ যায়।

   উদাহরণ হিসেবে 192.168.1.0 network-এর প্রথম subnet দেখুন:

   | Address | কাজ |
   |---|---|
   | 192.168.1.0 | **network address**, subnet-এর নিজের নাম |
   | 192.168.1.1 – 192.168.1.30 | host-দের জন্য, মোট 30টি |
   | 192.168.1.31 | **broadcast address**, সবাইকে একসঙ্গে message পাঠানোর ঠিকানা |

   তাই host-কে দেওয়া যায় 32 − 2 = **30**টি।

   **বাকি অপশনগুলো কেন ভুল**

   - 16 হলো 255.255.255.240 (/28) mask-এর মোট address।
   - 32 এই subnet-এর মোট address, কিন্তু প্রশ্ন চেয়েছে host-কে দেওয়ার মতো address।
   - 31 পাওয়া যায় শুধু একটি address বাদ দিলে। বাদ দিতে হয় দুটি। (প্রশ্নে 32 আর 31 দুটির পাশেই "b" ছাপা হয়েছে, এটি ছাপার ভুল।)

   **পরীক্ষার জন্য মনে রাখুন**

   | Mask-এর শেষ octet | Prefix | Usable host |
   |---|---|---|
   | 192 | /26 | 62 |
   | 224 | /27 | 30 |
   | 240 | /28 | 14 |
   | 248 | /29 | 6 |
   | 252 | /30 | 2 |

   - দ্রুত হিসাব: 256 − 224 = 32, তারপর 32 − 2 = 30।

   </blockquote>
   </details>

26. **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 483], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) /20  
   (খ) /24  
   (গ) /23  
   (ঘ) /21

   answer: খ — /24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) /24।** 10টি subnet বানাতে আরও 4টি bit লাগে, তাই prefix 20 থেকে বেড়ে 24 হয়।

   **আগে বেসিকটা বুঝি**

   একটি প্রতিষ্ঠান একগুচ্ছ IP address পেয়েছে, একে বলে **block**। `2.2.2.64/20` সেই block-এর একটি address।

   - `/20` হলো **prefix length**: address-এর 32টি bit-এর মধ্যে প্রথম 20টি নির্দিষ্ট, প্রতিষ্ঠান এগুলো বদলাতে পারে না।
   - বাকি 12টি bit প্রতিষ্ঠানের হাতে।

   এখন block-টিকে 10টি বিভাগে ভাগ করতে হবে। প্রতিটি ভাগ একটি **subnet**। কোন ভাগ কোনটা, সেটা চেনাতে হাতের 12টি bit থেকে কয়েকটি নিয়ে নম্বর দিতে হয়। 1টি bit নিলে 2টি নম্বর (0, 1), 2টি নিলে 4টি, 3টি নিলে 8টি। অর্থাৎ $n$টি bit-এ $2^n$টি subnet।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 3টি bit নিলে $2^3 = 8$টি subnet। 10টির কম, হবে না।
   - ধাপ ২: 4টি bit নিলে $2^4 = 16$টি subnet। 10টির জন্য যথেষ্ট।
   - ধাপ ৩: নতুন prefix = 20 + 4 = **/24**।

   ঠিক 10টি বানানোর উপায় নেই, কারণ সংখ্যাটা সব সময় দ্বিগুণ হয়ে বাড়ে। তাই 16টি তৈরি হবে, 10টি কাজে লাগবে, 6টি ভবিষ্যতের জন্য থাকবে।

   পুরো block-টি 2.2.0.0 থেকে 2.2.15.255। ভাগ করলে subnet গুলো হয় 2.2.0.0/24, 2.2.1.0/24, ..., 2.2.15.0/24। প্রতিটিতে 32 − 24 = 8টি host bit, মানে 256টি address, 254টি usable।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) /20 হলো শুরুর block, এখানে কোনো ভাগই হয়নি।
   - (গ) /23 মানে 3টি bit নেওয়া, subnet হয় মাত্র 8টি।
   - (ঘ) /21 মানে 1টি bit নেওয়া, subnet হয় মাত্র 2টি।

   **পরীক্ষার জন্য মনে রাখুন**

   - নতুন prefix = পুরোনো prefix + নেওয়া bit।
   - কত subnet চাই ও কত bit লাগে: 2 → 1, 3–4 → 2, 5–8 → 3, 9–16 → 4, 17–32 → 5।
   - Subnet বাড়ালে প্রতি subnet-এ host কমে।

   </blockquote>
   </details>

27. **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) 12.0.0.1  
   (খ) 168.172.19.39  
   (গ) 172.15.14.36  
   (ঘ) 192.168.24.43

   answer: ঘ — 192.168.24.43  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) 192.168.24.43।** চারটির মধ্যে শুধু এটিই private-এর জন্য রাখা range-এর ভেতরে পড়ে।

   **আগে বেসিকটা বুঝি**

   **Private IP address** মানে এমন ঠিকানা, যা যে কেউ নিজের ঘর বা অফিসের network-এ অনুমতি ছাড়াই ব্যবহার করতে পারে। বিনিময়ে একটি শর্ত আছে: এই ঠিকানা নিয়ে সরাসরি Internet-এ যাওয়া যায় না। বাইরে যেতে router-এর **NAT** সুবিধা private ঠিকানাটি বদলে একটি public ঠিকানা বসিয়ে দেয়।

   কোনগুলো private, তা RFC 1918 নামের standard-এ লেখা আছে:

   | Private range | কীভাবে চিনবেন |
   |---|---|
   | 10.0.0.0 – 10.255.255.255 | প্রথম সংখ্যা 10 |
   | 172.16.0.0 – 172.31.255.255 | প্রথমে 172, তারপর 16 থেকে 31 |
   | 192.168.0.0 – 192.168.255.255 | প্রথমে 192.168 |

   এর বাইরে কোনো address private নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রথম সংখ্যা দেখুন। 12 ও 168 table-এ নেই, তাই (ক) আর (খ) বাদ।
   - ধাপ ২: 172 table-এ আছে, তাই (গ)-এর দ্বিতীয় সংখ্যা দেখতে হবে। সেটি 15, কিন্তু দরকার 16 থেকে 31। বাদ।
   - ধাপ ৩: (ঘ) শুরু হয়েছে `192.168` দিয়ে, মিলে গেছে। শেষের 24.43 যা-ই হোক, কিছু আসে যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) 12.0.0.1 public। 10-এর কাছাকাছি দেখালেও 12 আলাদা।
   - (খ) 168.172.19.39 public। 172 আর 168 সংখ্যা দুটি দেখে ভুল হতে পারে, কিন্তু এদের জায়গা ঠিক নেই।
   - (গ) 172.15.14.36 public, private range-এর ঠিক আগেই শেষ।

   **পরীক্ষার জন্য মনে রাখুন**

   - CIDR আকারে: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16।
   - Private range-এর ভেতরে কত address: /8-এ সবচেয়ে বেশি, /16-তে সবচেয়ে কম।
   - 127.0.0.0/8 loopback, 169.254.0.0/16 link-local (APIPA)। এগুলো বিশেষ address, কিন্তু RFC 1918-এর private নয়।

   </blockquote>
   </details>

28. **What is the network address for the IP address 178.112.13.10/8?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) 178.0.0.0  
   b) 178.112.0.0  
   c) 255.0.0.0  
   d) 255.255.0.0

   answer: a — 178.0.0.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 178.0.0.0।** `/8` মানে শুধু প্রথম সংখ্যাটি network-এর, তাই বাকি তিনটি সংখ্যা 0 হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   প্রতিটি IP address-এর দুটি অংশ: সামনের অংশ বলে **কোন network**, পেছনের অংশ বলে **সেই network-এর কোন device** (host)।

   `178.112.13.10/8`-এর `/8` বলে দেয়, প্রথম 8টি bit network-এর অংশ। একটি IP address-এ প্রতিটি সংখ্যা 8 bit-এর, তাই প্রথম 8 bit মানে ঠিক প্রথম সংখ্যাটি: 178।

   **Network address** হলো পুরো network-এর নাম। এটি পেতে network-এর অংশ যেমন আছে তেমন রেখে host-এর অংশের সব bit 0 করে দিতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   `/8`-এর mask হলো 255.0.0.0। Computer IP আর mask-এর মধ্যে **AND** করে। AND-এর নিয়ম সহজ: 255-এর নিচে যা থাকে সেটাই থেকে যায়, 0-এর নিচে যা থাকে তা 0 হয়ে যায়।

   | | 1ম | 2য় | 3য় | 4র্থ |
   |---|---|---|---|---|
   | IP | 178 | 112 | 13 | 10 |
   | Mask | 255 | 0 | 0 | 0 |
   | AND | **178** | **0** | **0** | **0** |

   তাই network address = **178.0.0.0**।

   একটি খটকা লাগতে পারে: 178 তো Class B-র range-এ (128–191), আর Class B-র নিজস্ব mask /16! কথাটা ঠিক, কিন্তু প্রশ্নে `/8` স্পষ্ট বলা আছে। Prefix দেওয়া থাকলে class দেখা হয় না, prefix-ই মানতে হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 178.112.0.0 হতো `/16` থাকলে। Class B ভেবে ফেললে এই ভুল হয়।
   - (c) 255.0.0.0 হলো /8-এর subnet mask, network address নয়।
   - (d) 255.255.0.0 হলো /16-এর subnet mask।

   **পরীক্ষার জন্য মনে রাখুন**

   - Network address: host-এর সব bit 0। Broadcast address: host-এর সব bit 1। এখানে broadcast 178.255.255.255।
   - /8 → প্রথম 1টি সংখ্যা রাখুন, /16 → প্রথম 2টি, /24 → প্রথম 3টি।
   - অপশনে 255 দিয়ে শুরু সংখ্যা দেখলে সাধারণত সেটি mask, network address নয়।

   </blockquote>
   </details>

29. **Which one is the loopback address?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 255.255.255.0  
   b) 127.0.0.1  
   c) 255.0.0.0  
   d) 127.127.127.0

   answer: b — 127.0.0.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 127.0.0.1।** এই ঠিকানায় কিছু পাঠালে তা computer থেকে বের হয় না, নিজের কাছেই ফিরে আসে।

   **আগে বেসিকটা বুঝি**

   "Loop back" মানে ঘুরে ফিরে আসা। **Loopback address** হলো computer-এর নিজেকে ডাকার ঠিকানা, নিজের phone থেকে নিজেকেই call দেওয়ার মতো। Data network card বা cable পর্যন্ত যায় না; operating system-ই সেটি ধরে ফিরিয়ে দেয়।

   এটি কী কাজে লাগে?

   - **পরীক্ষা করা:** `ping 127.0.0.1` লিখলে দেখা যায় computer-এর নিজের TCP/IP software ঠিক আছে কি না। Internet না থাকলেও এটি কাজ করে।
   - **নিজের program চালানো:** website বানানোর সময় browser-এ `localhost` লিখে নিজের PC-তেই দেখা যায়। `localhost` নামটি 127.0.0.1-কেই বোঝায়।

   **মনে রাখার সহজ উপায়**

   IPv4-এ `127` দিয়ে শুরু পুরো block (127.0.0.0/8) loopback-এর জন্য রাখা। তবে বাস্তবে, বইয়ে আর পরীক্ষায় standard loopback address বলতে **127.0.0.1**-ই বোঝায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 255.255.255.0 একটি subnet mask, Class C-র default। এটি কোনো device-এর ঠিকানা নয়।
   - (c) 255.0.0.0-ও subnet mask, Class A-র default।
   - (d) 127.127.127.0 ওই loopback block-এর ভেতরেই পড়ে, কিন্তু প্রচলিত loopback address এটি নয়। দুটিই থাকলে 127.0.0.1 বেছে নিন।

   **পরীক্ষার জন্য মনে রাখুন**

   | Address | কাজ |
   |---|---|
   | 127.0.0.1 | IPv4 loopback |
   | ::1 | IPv6 loopback |
   | 255.255.255.255 | limited broadcast, নিজের local network-এর সবাই |
   | 0.0.0.0 | "এই host", এখনো কোনো address নেই |
   | 169.254.0.0/16 | link-local (APIPA), DHCP থেকে address না পেলে |

   - 127 আলাদা রাখা বলে Class A-র ব্যবহারযোগ্য network 1 থেকে 126।

   </blockquote>
   </details>

30. **On a class B network, how many hosts are available at each site with subnet mask of 248?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 924]*  
   (a) 16,382  
   (b) 8,190  
   (c) 4,094  
   (d) 2,046

   answer: d — 2,046  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 2,046।** Class B network-এ mask-এর তৃতীয় সংখ্যা 248 হলে host-এর জন্য 11টি bit থাকে, তাতে 2,046টি host বসে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে শুধু "subnet mask of 248" লেখা, পুরো mask নয়। তাই আগে পুরোটা বের করতে হবে।

   - **Class B**-র default mask হলো 255.255.0.0। প্রথম দুটি octet (সংখ্যা) network-এর, শেষ দুটি host-এর।
   - Network-কে ভাগ করতে host-এর অংশের শুরু থেকে bit নেওয়া হয়, মানে তৃতীয় octet থেকে। তাই 248 বসবে **তৃতীয়** জায়গায়।
   - পুরো mask: **255.255.248.0**।

   প্রশ্নের "each site" মানে প্রতিটি অফিস বা শাখা, যাকে একটি করে **subnet** (network-এর ছোট ভাগ) দেওয়া হয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 248 = 128 + 64 + 32 + 16 + 8 = `11111000`। এখানে 5টি `1` আর 3টি `0`।
   - ধাপ ২: Mask-এর `0` মানে host bit। তৃতীয় octet-এ 3টি, চতুর্থ octet-এ 8টি, মোট 3 + 8 = **11টি**।
   - ধাপ ৩: 11টি bit-এ address হয় $2^{11} = 2048$টি।
   - ধাপ ৪: Network address আর broadcast address বাদ: 2048 − 2 = **2,046**।

   যাচাই: prefix = 8 + 8 + 5 = /21, আর 32 − 21 = 11। মিলে গেল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 16,382 = $2^{14} - 2$, mask-এর তৃতীয় octet 192 (/18) হলে।
   - (b) 8,190 = $2^{13} - 2$, 224 (/19) হলে।
   - (c) 4,094 = $2^{12} - 2$, 240 (/20) হলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class B mask | Prefix | Subnet | প্রতি subnet-এ host |
   |---|---|---|---|
   | 255.255.192.0 | /18 | 4 | 16,382 |
   | 255.255.224.0 | /19 | 8 | 8,190 |
   | 255.255.240.0 | /20 | 16 | 4,094 |
   | 255.255.248.0 | /21 | 32 | 2,046 |
   | 255.255.252.0 | /22 | 64 | 1,022 |

   - একই 248 Class C-তে হলে সেটি বসত চতুর্থ octet-এ, আর host হতো মাত্র $2^3 - 2 = 6$টি। তাই class আগে দেখুন।

   </blockquote>
   </details>

31. **Which of the following is not a valid IP address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. 3FFE::1:200:F8FF:FE75:50DF  
   b. 10.25.26.24  
   c. ABCD::100::F8FF:FE75:50DF  
   d. 13.15.17.19

   answer: c — ABCD::100::F8FF:FE75:50DF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) ABCD::100::F8FF:FE75:50DF।** এতে `::` দুইবার আছে, অথচ একটি IPv6 address-এ `::` একবারের বেশি লেখা যায় না।

   **আগে বেসিকটা বুঝি**

   IP address-এর দুটি version আছে:

   - **IPv4:** 32 bit। চারটি সংখ্যা, মাঝে dot, প্রতিটি 0 থেকে 255। যেমন 10.25.26.24।
   - **IPv6:** 128 bit। আটটি group, মাঝে colon (`:`), প্রতিটি group-এ সর্বোচ্চ 4টি hexadecimal অঙ্ক (0–9 ও A–F)।

   IPv6 address অনেক লম্বা, তাই ছোট করার দুটি নিয়ম আছে:

   - Group-এর শুরুর 0 বাদ দেওয়া যায়: `0001` → `1`।
   - পরপর কয়েকটি group পুরো 0 হলে সেগুলোর জায়গায় শুধু `::` লেখা যায়। তবে **একবারই**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: অপশন (a)-তে `::` একবার। লেখা আছে 6টি group: 3FFE, 1, 200, F8FF, FE75, 50DF। মোট হওয়ার কথা 8টি, তাই `::` মানে 8 − 6 = 2টি শূন্য group। Address-টি পরিষ্কার: `3FFE:0:0:1:200:F8FF:FE75:50DF`।
   - ধাপ ২: অপশন (c)-তে লেখা আছে 5টি group: ABCD, 100, F8FF, FE75, 50DF। বাকি 3টি শূন্য group দুটি `::`-এর মধ্যে ভাগ হবে। কিন্তু কীভাবে?

   | প্রথম `::` | দ্বিতীয় `::` | Address |
   |---|---|---|
   | 1টি | 2টি | ABCD:0:100:0:0:F8FF:FE75:50DF |
   | 2টি | 1টি | ABCD:0:0:100:0:F8FF:FE75:50DF |

   - ধাপ ৩: একই লেখা থেকে দুটি আলাদা address হয়ে যাচ্ছে। Computer বুঝবে না কোনটা ঠিক, তাই এমন লেখা নিষেধ। RFC 4291-এ এই নিয়ম আছে।

   **বাকি অপশনগুলো কেন ভুল**

   প্রশ্ন চেয়েছে যেটি valid **নয়**। বাকি তিনটি valid:

   - (a) ঠিকঠাক IPv6 address, `::` একবার।
   - (b) 10.25.26.24 ঠিকঠাক IPv4, সব সংখ্যা 255-এর মধ্যে।
   - (d) 13.15.17.19-ও ঠিকঠাক IPv4।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv4-এ 255-এর বড় সংখ্যা থাকলে (যেমন 192.168.1.256) invalid।
   - IPv6-এ G থেকে Z পর্যন্ত কোনো অক্ষর থাকলে invalid, কারণ hexadecimal F-এ শেষ।
   - IPv6 loopback `::1`, unspecified address `::`, link-local শুরু `FE80::/10`।

   </blockquote>
   </details>

32. **Network 10.20.30.0 was assigned to the ITGod company to connect its ISP. The administrator of ITGod would like to configure one router with commands to access the internet. Which commands could be configured on the Gateway Router to allow internet access to the center network?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 82 (ET: N/A)]*  
   A. Gateway(config)# ip route 0.0.0.0 0.0.0.0 10.20.30.2  
   B. Gateway(config)# router rip  
   C. Gateway(config)# network 10.20.30.0  
   D. Gateway(config)# ip default-network 10.20.30.0  
   a. A only  
   b. C only  
   c. A, B and D  
   d. A and D

   answer: d — A and D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) A and D।** এই দুটি command-ই router-কে বলে দেয়, অচেনা ঠিকানার packet কোন দিকে পাঠাতে হবে।

   **আগে বেসিকটা বুঝি**

   **Router** হলো এমন device, যা এক network থেকে আরেক network-এ packet (data-র ছোট টুকরা) পাঠায়। কোন দিকে পাঠাবে, তা দেখে নিজের **routing table** থেকে; এটি রাস্তার তালিকার মতো।

   Internet-এ অসংখ্য network, সবার নাম তালিকায় রাখা সম্ভব নয়। তাই একটি শেষ নিয়ম রাখা হয়: "তালিকায় না পেলে এই দিকে পাঠাও"। একে বলে **default route**। Cisco router-এ এর আরেক নাম **gateway of last resort**। একটি অফিসের জন্য এই দিকটি হয় **ISP** (যে প্রতিষ্ঠান Internet সংযোগ দেয়)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: `ip route 0.0.0.0 0.0.0.0 10.20.30.2`। গঠনটা হলো `ip route <network> <mask> <next hop>`। Network ও mask দুটিই 0 মানে "যেকোনো ঠিকানা"। তাই তালিকায় নেই এমন সব packet যাবে 10.20.30.2-এর কাছে। এটি **static default route**। A চলবে।
   - ধাপ ২: `ip default-network 10.20.30.0`। এটি router-কে বলে, এই network-এর দিকে যাওয়ার পথটিকে default route-এর প্রার্থী ধরো। এটিও gateway of last resort ঠিক করার একটি Cisco উপায়। D চলবে।
   - ধাপ ৩: তাই A আর D, অপশন (d)।

   খেয়াল রাখুন, বাস্তবে `ip default-network` কাজ করতে হলে routing table-এ ওই network-এর পথ আগে থেকেই থাকতে হয়, আর command-টি classful (পুরো Class A/B/C network ধরে হিসাব করে)। তাই সহজ ও প্রচলিত উপায় হলো A-র command। প্রশ্নটি শুধু দেখতে চেয়েছে কোন command গুলো default route-এর জন্য।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) A ঠিক, কিন্তু D-ও একই উদ্দেশ্যের command, তাই "A only" অসম্পূর্ণ।
   - (b) `network 10.20.30.0` RIP-কে বলে কোন network-এর খবর অন্য router-কে জানাতে হবে। এটি Internet-এর পথ দেখায় না, আর `(config)#` নয়, `(config-router)#` mode-এ লিখতে হয়।
   - (c) B-র `router rip` শুধু RIP নামের routing protocol চালু করে, default route দেয় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কখন |
   |---|---|
   | `ip route 0.0.0.0 0.0.0.0 <next hop>` | routing চালু, static default route |
   | `ip default-network <network>` | routing চালু, default-এর প্রার্থী ঠিক করা |
   | `ip default-gateway <IP>` | routing বন্ধ, যেমন Layer 2 switch |

   - Default route: IPv4-এ `0.0.0.0/0`, IPv6-এ `::/0`।
   - দেখার command: `show ip route`।

   </blockquote>
   </details>

33. **Classless Inter Domain Routing (CIDR) receives a packet with address 131.23.151.76. The routers routing table has the following entries** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 82 (ET: N/A)]*  
   | Prefix | Output Interface |  
   |---|---|  
   | 131.16.0.0/12 | 3 |  
   | 131.28.0.0/14 | 5 |  
   | 131.19.0.0/16 | 2 |  
   | 131.22.0.0/15 | 1 |  
   In which output interface the packet is forwarded to?  
   a. 1  
   b. 2  
   c. 3  
   d. 5

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 1।** ঠিকানাটি table-এর দুটি লাইনের সঙ্গে মেলে, আর তখন router বেশি নির্দিষ্ট লাইনটি বেছে নেয়, যেটি interface 1।

   **আগে বেসিকটা বুঝি**

   - **Router** packet-এর গন্তব্য IP দেখে ঠিক করে, কোন দরজা দিয়ে পাঠাবে। এই দরজার নাম **interface**।
   - **Routing table** হলো তালিকা: কোন network-এর packet কোন interface দিয়ে যাবে।
   - **CIDR** পদ্ধতিতে network লেখা হয় `address/prefix` আকারে। `131.22.0.0/15` মানে প্রথম 15টি bit মিললেই address-টি এই network-এর।

   Prefix যত বড়, network তত ছোট আর তত নির্দিষ্ট। "ঢাকা" আর "ঢাকার মিরপুর 10" দুটি ঠিকানা মিললে পিয়ন যেমন দ্বিতীয়টি ধরে এগোয়, router-ও তেমনি বড় prefix-টি নেয়। নিয়মটির নাম **longest prefix match**।

   **এবার প্রশ্নটা সমাধান করি**

   ঠিকানা 131.23.151.76। সব লাইনের প্রথম octet 131, তাই শুধু দ্বিতীয় octet **23** নিয়ে ভাবলেই চলে।

   দ্বিতীয় octet-এ প্রতিটি network কতদূর যায়? Prefix থেকে 8 বাদ দিলে জানা যায় এই octet-এর কয়টি bit নির্দিষ্ট। বাকি bit গুলো ইচ্ছামতো বদলায়:

   | Prefix | বদলানোর bit | কয়টি মান | Range | 23 আছে? |
   |---|---|---|---|---|
   | 131.16.0.0/12 | 16 − 12 = 4 | 16 | 16 – 31 | হ্যাঁ |
   | 131.28.0.0/14 | 16 − 14 = 2 | 4 | 28 – 31 | না |
   | 131.19.0.0/16 | 0 | 1 | শুধু 19 | না |
   | 131.22.0.0/15 | 16 − 15 = 1 | 2 | 22 – 23 | হ্যাঁ |

   ![চারটি prefix-এর range দাগ আকারে; 23-এর লাল ঘরটি /12 ও /15 দুটিকেই ছোঁয়, /15 বেশি ছোট](images/computer-networks-longest-prefix-match-0273.svg)
   *লাল দাগের ঘরটি দেখুন: 23 পড়েছে নীল /12 আর সবুজ /15-এর ভেতরে।*

   মিলেছে দুটি: /12 (interface 3) আর /15 (interface 1)। 15 > 12, তাই packet যাবে **interface 1** দিয়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 2: ওই লাইনে দ্বিতীয় octet ঠিক 19 হতে হবে।
   - (c) 3: মিলেছে ঠিকই, কিন্তু /12 হলো /15-এর চেয়ে কম নির্দিষ্ট।
   - (d) 5: ওই range 28 থেকে শুরু, 23 তার আগে।

   **পরীক্ষার জন্য মনে রাখুন**

   - একাধিক লাইন মিললে সবচেয়ে বড় prefix জেতে, table-এ কে আগে লেখা তাতে কিছু আসে যায় না।
   - কোনো লাইন না মিললে packet যায় default route `0.0.0.0/0` ধরে; এর prefix 0, তাই এটি সবার শেষে।
   - প্রশ্নটি GATE CSE 2014-এর একটি প্রশ্ন থেকে নেওয়া।

   </blockquote>
   </details>

34. **Suppose you need to assign IPv4 address to two computers of your company so that the both computers belong to the subnet. 255.255.255.240. Which of the following is a valid assignment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 81 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 997]*  
   a. 172.16.5.14 and 172.16.5.17  
   b. 172.16.5.17 and 172.16.5.29  
   c. 172.16.5.29 and 172.16.5.33  
   d. 172.16.5.33 and 172.16.5.4

   answer: b — 172.16.5.17 and 172.16.5.29  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 172.16.5.17 and 172.16.5.29।** এই mask-এ প্রতি 16টি address মিলে একটি subnet, আর 17 ও 29 একই ভাগের ভেতরে পড়ে।

   **আগে বেসিকটা বুঝি**

   **Subnet** হলো network-এর একটি ছোট ভাগ, একটি ভবনের একেকটি তলার মতো। একই তলার দুজন সরাসরি কথা বলতে পারে। দুটি computer-ও একই subnet-এ থাকলে router ছাড়াই data আদান-প্রদান করতে পারে।

   কোন address কোন ভাগে পড়বে, সেটা ঠিক করে **subnet mask**। এখানে mask 255.255.255.240:

   - প্রথম তিনটি 255 মানে প্রথম তিনটি সংখ্যা (172.16.5) দুজনের একই হতে হবে। সব অপশনেই তা আছে।
   - 240 = `11110000`। শেষ 4টি `0` মানে প্রতিটি ভাগে $2^4 = 16$টি address।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতি ভাগে 16টি, তাই ভাগগুলো শুরু হয় 0, 16, 32, 48, ... থেকে।
   - ধাপ ২: অপশনের address গুলো ভাগে বসাই।

   ![তিনটি subnet: .0-.15 ঘরে .4 ও .14, .16-.31 ঘরে .17 ও .29, .32-.47 ঘরে .33](images/computer-networks-same-subnet-blocks-0274.svg)
   *সবুজ ঘরটি দেখুন: .17 আর .29 একসঙ্গে আছে।*

   - ধাপ ৩: একই ঘরে আছে শুধু .17 আর .29। আবার এরা ঘরের প্রথম (.16, network address) বা শেষ (.31, broadcast address) নয়, তাই computer-কে দেওয়া যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) .14 প্রথম ঘরে, .17 দ্বিতীয় ঘরে। সংখ্যায় কাছাকাছি, কিন্তু মাঝখানে 16-এর সীমানা।
   - (c) .29 দ্বিতীয় ঘরে, .33 তৃতীয় ঘরে।
   - (d) .33 তৃতীয় ঘরে, .4 প্রথম ঘরে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Block size = 256 − mask-এর সংখ্যা: 128 → 128, 192 → 64, 224 → 32, 240 → 16, 248 → 8, 252 → 4।
   - দ্রুত পরীক্ষা: সংখ্যাকে block size দিয়ে ভাগ করুন। 17 ÷ 16 আর 29 ÷ 16, দুটির ভাগফলই 1, তাই একই subnet।
   - /28-এ প্রতি subnet-এ usable host 16 − 2 = 14টি।

   </blockquote>
   </details>

35. **Class C IP address is for ________ bit network.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: A — 24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) 24।** Class C address-এর প্রথম 24টি bit network চেনায়, শেষ 8টি bit চেনায় ওই network-এর device।

   **আগে বেসিকটা বুঝি**

   একটি IPv4 address-এ 32টি bit থাকে। যেমন 192.168.5.20-এর চারটি সংখ্যা, প্রতিটি 8 bit-এর। এই 32টি bit দুই কাজে ভাগ হয়:

   - **Network অংশ:** কোন network, অনেকটা রাস্তার নামের মতো।
   - **Host অংশ:** ওই network-এর কোন device, অনেকটা বাড়ির নম্বরের মতো।

   ভাগটা কোথায় হবে? পুরোনো নিয়মে address-গুলোকে A, B, C, D, E পাঁচটি **class**-এ ভাগ করে সেটা বেঁধে দেওয়া ছিল। এর নাম **classful addressing**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Class C-তে প্রথম তিনটি সংখ্যা network-এর, শেষ সংখ্যাটি host-এর। যেমন 192.168.5 হলো network, 20 হলো device।
   - ধাপ ২: তিনটি সংখ্যা মানে 3 × 8 = **24 bit**। "24 bit network" বলতে এটাই বোঝানো হয়েছে।
   - ধাপ ৩: host-এর জন্য থাকে 32 − 24 = 8 bit। তাতে $2^8 = 256$টি address, আর network ও broadcast address বাদ দিলে 254টি host।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) 32 হলো পুরো IPv4 address-এর দৈর্ঘ্য, শুধু network অংশের নয়।
   - (C) 64 IPv4-এ সম্ভবই নয়। IPv6-এ সাধারণত প্রথম 64 bit network চেনায়।
   - (D) 128 হলো পুরো IPv6 address-এর দৈর্ঘ্য।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | প্রথম সংখ্যা | Network bit | Host bit | Default mask |
   |---|---|---|---|---|
   | A | 1 – 126 | 8 | 24 | 255.0.0.0 |
   | B | 128 – 191 | 16 | 16 | 255.255.0.0 |
   | C | 192 – 223 | 24 | 8 | 255.255.255.0 |

   - Class D (224 – 239) multicast-এর জন্য, Class E (240 – 255) reserved। এদের network/host ভাগ নেই।
   - সহজ ছন্দ: A, B, C → 8, 16, 24।

   </blockquote>
   </details>

36. **উল্লেখিত কোনটি Private IP address?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   A) 192.169.10.10  
   B) 11.5.10.10  
   C) 1.1.1.1  
   D) 172.16.5.3

   answer: D — 172.16.5.3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 172.16.5.3।** 172.16 থেকে 172.31 পর্যন্ত সব address private হিসেবে রাখা, আর এটি ঠিক সেখানেই পড়ে।

   **আগে বেসিকটা বুঝি**

   **Private IP address** শুধু একটি প্রতিষ্ঠান বা ঘরের ভেতরের network-এ চলে। Internet-এর router এমন ঠিকানার packet বহন করে না, কারণ একই ঠিকানা হাজারো জায়গায় একসঙ্গে ব্যবহার হচ্ছে। **Public IP address** ঠিক উল্টো: সারা Internet-এ এটি একজনেরই।

   Private device কীভাবে তাহলে website দেখে? মাঝখানে থাকা router **NAT** (Network Address Translation) করে, মানে private ঠিকানার জায়গায় নিজের public ঠিকানা বসিয়ে বাইরে পাঠায়।

   RFC 1918-এ মাত্র তিনটি range private:

   - **10**.0.0.0 – **10**.255.255.255
   - **172.16**.0.0 – **172.31**.255.255
   - **192.168**.0.0 – **192.168**.255.255

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (A) 192 দিয়ে শুরু, তাই দ্বিতীয় সংখ্যা 168 হতে হবে। আছে 16**9**। বাদ।
   - ধাপ ২: (B) ও (C)-এর প্রথম সংখ্যা 11 আর 1, কোনোটিই তালিকায় নেই। বাদ।
   - ধাপ ৩: (D) 172 দিয়ে শুরু, দ্বিতীয় সংখ্যা 16। 16 থেকে 31-এর মধ্যে, তাই private।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 192.169.10.10 হলো ফাঁদ। তাড়াহুড়োয় 192.168 পড়ে ফেললে ভুল হবে। এটি public।
   - (B) 11.5.10.10 public, কারণ শুধু 10 দিয়ে শুরু হলে private।
   - (C) 1.1.1.1 public, Cloudflare-এর বিখ্যাত DNS server।

   **পরীক্ষার জন্য মনে রাখুন**

   | Private block | Class হিসেবে |
   |---|---|
   | 10.0.0.0/8 | A |
   | 172.16.0.0/12 | B |
   | 192.168.0.0/16 | C |

   - 172.15.x.x ও 172.32.x.x public, সীমানার ঠিক বাইরে।
   - 127.0.0.1 loopback (নিজের computer), 169.254.x.x DHCP না পেলে নিজে থেকে বসে।
   - 100.64.0.0/10 ISP-দের ভাগাভাগির জন্য রাখা (shared address space)। এটিও Internet-এ সরাসরি চলে না।

   </blockquote>
   </details>

37. **A Class C IP address uses ___ bits for the network part.** *[Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   (a) 8  
   (b) 16  
   (c) 24  
   (d) 30

   answer: c — 24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 24।** Class C-তে চারটি সংখ্যার প্রথম তিনটি network-এর জন্য, আর তিনটি সংখ্যা মানে 24 bit।

   **আগে বেসিকটা বুঝি**

   IPv4 address-এর 32টি bit চারটি **octet**-এ ভাগ করা, প্রতিটি 8 bit। যেমন 200.10.5.7-এ চারটি octet।

   Address-এর সামনের দিকটা **network ID** (কোন network), পেছনের দিকটা **host ID** (ওই network-এর কোন device)। কোন class-এ কতটা কার ভাগে, ছবিতে দেখুন:

   ![Class A, B, C-র চারটি octet: A-তে 1টি, B-তে 2টি, C-তে 3টি octet network-এর, বাকিগুলো host-এর](images/computer-networks-class-abc-split-0277.svg)
   *শেষ সারির সবুজ ঘরগুলো গুনুন: Class C-তে তিনটি network octet।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Class C-তে network-এর octet 3টি।
   - ধাপ ২: 3 × 8 = **24 bit**।
   - ধাপ ৩: Mask দিয়ে মেলান। Class C-র default mask 255.255.255.0, আর 255 মানে আটটি 1। তিনটি 255-এ 24টি 1, তাই এটিকে /24-ও লেখা হয়।

   Host-এর জন্য বাকি মাত্র 8 bit। তাই এক network-এ সর্বোচ্চ $2^8 - 2 = 254$টি device।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 8 হলো Class A-র network bit।
   - (b) 16 হলো Class B-র network bit।
   - (d) 30 কোনো class-এর নয়। /30 দেখা যায় দুটি router সরাসরি জোড়া দেওয়ার ছোট subnet-এ।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | শুরুর bit | প্রথম octet | Network bit | Usable host |
   |---|---|---|---|---|
   | A | `0` | 1 – 126 | 8 | 16,777,214 |
   | B | `10` | 128 – 191 | 16 | 65,534 |
   | C | `110` | 192 – 223 | 24 | 254 |

   - Network bit বেশি হলে host bit কম, তাই Class C-র network সংখ্যায় অনেক কিন্তু আকারে ছোট।
   - Class D শুরু `1110` (multicast), Class E শুরু `1111` (reserved)।

   </blockquote>
   </details>

38. **Suppose, a Class C network address is 192.168.10.0 and subnet mask is 255.255.255.192. How many valid hosts per subnet can be obtainable?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 968]*  
   a) 62  
   b) 30  
   c) 14  
   d) 6

   answer: a — 62  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 62।** এই mask network-টিকে 64টি করে address-এর ভাগে কাটে, আর প্রতি ভাগের 2টি address host-কে দেওয়া যায় না।

   **আগে বেসিকটা বুঝি**

   `192.168.10.0` একটি Class C network। এমনিতে এর শেষ সংখ্যাটি (0 থেকে 255, মোট 256টি মান) পুরোটাই device-দের জন্য।

   Mask-এর শেষ সংখ্যা 0 না হয়ে **192** হওয়ায় network-টি কয়েকটি **subnet**-এ (ছোট ভাগে) কাটা পড়েছে। 192 = 128 + 64 = `11000000`:

   - সামনের 2টি `1`: কোন subnet, তা চেনায়।
   - পেছনের 6টি `0`: subnet-এর কোন host, তা চেনায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 2টি subnet bit-এ $2^2 = 4$টি subnet।
   - ধাপ ২: 6টি host bit-এ $2^6 = 64$টি address, প্রতি subnet-এ।
   - ধাপ ৩: প্রতি subnet-এর প্রথম address হলো **network address** (subnet-এর নাম), শেষটি **broadcast address** (সবাইকে একসঙ্গে পাঠানোর ঠিকানা)। তাই 64 − 2 = **62**টি valid host।

   চারটি subnet সাজিয়ে দেখলে:

   | Network address | Host | Broadcast |
   |---|---|---|
   | 192.168.10.0 | .1 – .62 | .63 |
   | 192.168.10.64 | .65 – .126 | .127 |
   | 192.168.10.128 | .129 – .190 | .191 |
   | 192.168.10.192 | .193 – .254 | .255 |

   প্রতি সারিতে host ঠিক 62টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 30 হতো শেষ সংখ্যা 224 (/27) হলে।
   - (c) 14 হতো 240 (/28) হলে।
   - (d) 6 হতো 248 (/29) হলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - দ্রুত উপায়: 256 − 192 = 64, এটাই প্রতি subnet-এর address। তারপর 64 − 2 = 62।
   - "Valid host", "usable host", "assignable" শব্দ থাকলে 2 বাদ দিন।
   - Class C-তে: 128 → 126 host, 192 → 62, 224 → 30, 240 → 14, 248 → 6, 252 → 2।
   - Subnet-এর সংখ্যা যত দ্বিগুণ হয়, প্রতি subnet-এর address তত অর্ধেক হয়।

   </blockquote>
   </details>

39. **How many IP addresses can be assigned using IPv4 techniques?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 167 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 952]*  
   a) 2^{32}  
   b) 2^{64}  
   c) 4^{32}  
   d) 4^{64}

   answer: a — 2^{32}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 2^{32}।** IPv4 address 32 bit লম্বা, আর 32টি bit দিয়ে এতগুলো আলাদা address-ই বানানো যায়।

   **আগে বেসিকটা বুঝি**

   **IPv4** হলো IP address লেখার সবচেয়ে প্রচলিত নিয়ম। 192.168.1.5-এর মতো চারটি সংখ্যা আমরা দেখি, কিন্তু computer-এর ভেতরে এটি 32টি **bit**-এর সারি। একটি bit শুধু 0 বা 1 হতে পারে।

   কয়টি bit-এ কয়টি আলাদা সারি হয়, ছোট করে দেখি:

   | Bit | সম্ভাব্য সারি | সংখ্যা |
   |---|---|---|
   | 1 | 0, 1 | 2 |
   | 2 | 00, 01, 10, 11 | 4 |
   | 3 | 000 থেকে 111 | 8 |

   প্রতি নতুন bit-এ সংখ্যাটা দ্বিগুণ হয়। তাই $n$টি bit-এ $2^n$টি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: IPv4-এ চারটি সংখ্যা, প্রতিটি 8 bit। 4 × 8 = 32 bit।
   - ধাপ ২: মোট address = $2^{32}$ = 4,294,967,296, প্রায় 430 কোটি।

   পৃথিবীর মানুষই এর চেয়ে বেশি, আবার একজনের একাধিক device থাকে। উপরন্তু কিছু block private, loopback, multicast ইত্যাদির জন্য আলাদা রাখা। এই ঘাটতি মেটাতেই IPv6 এসেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) $2^{64}$ হতো address 64 bit লম্বা হলে।
   - (c) $4^{32}$ দেখে IPv4-এর "4" আর "32" মনে পড়তে পারে, কিন্তু base হবে 2, কারণ bit-এর মান দুই রকম। $4^{32}$ আসলে $2^{64}$-এর সমান।
   - (d) $4^{64} = 2^{128}$। মজার ব্যাপার, এটি IPv6-এর address সংখ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   | | IPv4 | IPv6 |
   |---|---|---|
   | দৈর্ঘ্য | 32 bit (4 byte) | 128 bit (16 byte) |
   | মোট address | $2^{32}$ | $2^{128}$ |
   | লেখার ধরন | decimal, মাঝে dot | hexadecimal, মাঝে colon |
   | Header | 20 – 60 byte | 40 byte (base header) |

   - প্রতিটি IPv4 octet-এর মান 0 থেকে 255।

   </blockquote>
   </details>

40. **Which class of IP address provides a maximum of only 254 host address per network ID?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) Class A  
   (b) Class B  
   (c) Class C  
   (d) Class D

   answer: c — Class C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Class C।** Class C-তে device-দের জন্য মাত্র একটি সংখ্যা (8 bit) থাকে, তাই এক network-এ 254টির বেশি host বসে না।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের দুটি শব্দ আগে বুঝি:

   - **Network ID:** address-এর সামনের অংশ, যা network-টিকে চেনায়। যেমন 200.10.5.7-এ 200.10.5।
   - **Host address:** ওই network-এর একেকটি device-এর ঠিকানা। এখানে শেষের 7।

   পুরোনো **classful** নিয়মে class দেখেই বলা যায় host-এর জন্য কয়টি bit আছে। Class A-তে 24টি, B-তে 16টি, C-তে 8টি।

   **এবার প্রশ্নটা সমাধান করি**

   উল্টো দিক থেকে ভাবা যাক: 254 কোথা থেকে আসে?

   - ধাপ ১: 8টি host bit-এ শেষ সংখ্যাটি 0 থেকে 255 হতে পারে, মোট $2^8 = 256$টি।
   - ধাপ ২: 0 দিলে হয় network-এর নিজের ঠিকানা (200.10.5.0)। 255 দিলে হয় broadcast address (200.10.5.255), মানে সবাইকে একসঙ্গে পাঠানো। এই দুটি কোনো device পায় না।
   - ধাপ ৩: থাকে 1 থেকে 254, মোট **254**টি। 8টি host bit আছে Class C-তেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Class A-তে 24টি host bit, তাই $2^{24} - 2 = 16777214$টি host।
   - (b) Class B-তে 16টি host bit, তাই $2^{16} - 2 = 65534$টি host।
   - (d) Class D একটি দলকে একসঙ্গে data পাঠানোর জন্য (**multicast**)। এতে network আর host ভাগই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | Network সংখ্যা | প্রতি network-এ host | কাদের জন্য ভাবা হয়েছিল |
   |---|---|---|---|
   | A | $2^7$ = 128 (ব্যবহারযোগ্য 126) | 16,777,214 | খুব বড় |
   | B | $2^{14}$ = 16,384 | 65,534 | মাঝারি |
   | C | $2^{21}$ = 2,097,152 | 254 | ছোট |

   - 254 দেখলেই Class C বা /24 মনে করুন।
   - Network সংখ্যা বাড়লে প্রতি network-এর host কমে।

   </blockquote>
   </details>

41. **192.168.1.100 এই IP address টি কোন class এর অন্তর্ভুক্ত?** *[BPSC Assistant Network Engineer 2019 CMPCT 194 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 466]*  
   A) Class A  
   B) Class B  
   C) Class C  
   D) Class D

   answer: C — Class C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Class C।** Class চিনতে শুধু প্রথম সংখ্যাটি দেখতে হয়, আর 192 পড়ে Class C-র range-এ।

   **আগে বেসিকটা বুঝি**

   পুরোনো নিয়মে IPv4 address-গুলোকে পাঁচটি **class**-এ ভাগ করা হয়েছিল, যাতে প্রথম সংখ্যা দেখেই বোঝা যায় network-টি কত বড়। প্রথম সংখ্যাটিকে বলে **first octet** (octet মানে 8 bit-এর দল)।

   | Class | First octet |
   |---|---|
   | A | 1 – 126 |
   | B | 128 – 191 |
   | **C** | **192 – 223** |
   | D | 224 – 239 |
   | E | 240 – 255 |

   এই সীমানাগুলো এসেছে binary থেকে। Class C-র address সব সময় `110` দিয়ে শুরু হয়। সবচেয়ে ছোট `11000000` = 192, সবচেয়ে বড় `11011111` = 223।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 192.168.1.100-এর first octet 192। বাকি তিনটি সংখ্যা দেখার দরকার নেই।
   - ধাপ ২: 192 = `11000000`, শুরু `110` দিয়ে। Table-এও 192 – 223 সারিতে পড়ে।
   - ধাপ ৩: তাই **Class C**। 192 ঠিক সীমানার সংখ্যা, এখান থেকেই Class C শুরু।

   Class C হওয়ায় এর default mask 255.255.255.0। অর্থাৎ 192.168.1 হলো network, 100 হলো device।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Class A হতে first octet 1 – 126 লাগত, যেমন 10.0.0.1।
   - (B) Class B শেষ হয় 191-এ। 192-এর ঠিক এক ঘর আগে।
   - (D) Class D শুরু 224 থেকে, এটি multicast-এর জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   - শুধু সীমানা মুখস্থ রাখলেই হয়: 128 থেকে B, 192 থেকে C, 224 থেকে D, 240 থেকে E।
   - 127 কোনো সাধারণ network নয়, loopback-এর জন্য রাখা।
   - 192.168.1.100 একই সঙ্গে **private** address, কারণ 192.168.0.0/16 পুরোটা private।
   - Default mask: A /8, B /16, C /24।

   </blockquote>
   </details>

42. **Which of the following TCP/IP addresses constitute the loopback address?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 208 (ET: AUST)], [NPU PreliAna clouditorg exam], [ICB Assistant Programmer 2017 NPU PreliAna 486], [Sonali Bank Ltd. Assistant Programmer 2016 NPU PreliAna 486], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1016], [ICB Assistant Programmer 2017 NPU PreliAna 1032], [Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 127.0.0.1।** এটি computer-এর নিজের কাছে নিজে data পাঠানোর ঠিকানা, যার আরেক নাম `localhost`।

   **আগে বেসিকটা বুঝি**

   ধরুন আপনি জানতে চান আপনার PC-র network software ঠিক আছে কি না, কিন্তু cable খোলা, Internet নেই। তখন দরকার এমন একটি ঠিকানা, যেখানে পাঠালে data বাইরে না গিয়ে PC-র ভেতর থেকেই ফিরে আসে। এই ঠিকানাই **loopback address**।

   প্রশ্নের "TCP/IP address" মানে সাধারণ IP address। **TCP/IP** হলো সেই protocol-গুচ্ছ (যোগাযোগের নিয়মের দল), যা দিয়ে Internet চলে।

   **মনে রাখার সহজ উপায়**

   - `ping 127.0.0.1` চালালে packet নিজের PC-র TCP/IP software পর্যন্ত গিয়েই ফেরত আসে। উত্তর এলে software ঠিক আছে। তবে এতে cable বা network card পরীক্ষা হয় না।
   - Programmer-রা নিজের PC-তে website চালিয়ে browser-এ `localhost` লিখে দেখেন। সেটি 127.0.0.1-এই যায়।

   127 দিয়ে শুরু পুরো block (127.0.0.0/8) loopback-এর জন্য রাখা, তবে সবাই ব্যবহার করে 127.0.0.1।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 1.1.1.1 একটি সাধারণ public address, Cloudflare-এর DNS server।
   - (B) 255.255.255.255 হলো **limited broadcast**। এখানে পাঠালে নিজের local network-এর সবাই পায়, শুধু নিজে নয়।
   - (C) 127.0.0.0 একই block-এর ভেতরে, কিন্তু এটি block-টির প্রথম address, মানে network-এর নাম। Loopback হিসেবে ব্যবহার করার host address হলো 127.0.0.1।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv4 loopback 127.0.0.1, IPv6 loopback `::1`।
   - `localhost` = 127.0.0.1।
   - অপশনে 127.0.0.0 আর 127.0.0.1 দুটিই থাকলে শেষে **1** যেটিতে, সেটি নিন।
   - 169.254.x.x পেলে বুঝবেন PC কোনো DHCP server থেকে address পায়নি।
   - 127 আলাদা রাখা, তাই Class A-র ব্যবহারযোগ্য range 1 – 126।

   </blockquote>
   </details>

43. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask used should be:** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 209 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 246 (ET: N/A)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Sonali Bank Ltd. Assistant Engineer 2016 NPU PreliAna 486], [Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)]*  
   A) 255.255.255.0  
   B) 255.255.255.192  
   C) 255.255.255.240  
   D) 255.255.255.78

   answer: C — 255.255.255.240  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 255.255.255.240।** এই mask শেষ 8টি bit-কে সমান দুই ভাগ করে: 4টি subnet-এর জন্য, 4টি host-এর জন্য। তাতে দুই দিকেই 14 মেলে।

   **আগে বেসিকটা বুঝি**

   **Class C network**-এ প্রথম তিনটি সংখ্যা network-এর, শেষ সংখ্যার 8টি bit host-এর জন্য। এমনিতে mask 255.255.255.0।

   Network-টিকে ভাগ করতে চাইলে এই 8টি bit-এর সামনে থেকে কয়েকটি ধার নিতে হয়:

   - ধার নেওয়া bit = **subnet bit**, কোন ভাগ তা বলে।
   - বাকি bit = **host bit**, ভাগের কোন device তা বলে।

   দুটির যোগফল সব সময় 8। তাই subnet বাড়ালে host কমে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 14টি subnet চাই। 3 bit-এ $2^3 = 8$, কম। 4 bit-এ $2^4 = 16$, যথেষ্ট। ধার নিলাম 4টি।
   - ধাপ ২: host bit থাকল 8 − 4 = 4টি। Host = $2^4 - 2 = 14$। চাওয়া হয়েছিল 14, মিলে গেল।
   - ধাপ ৩: Mask-এ ধার নেওয়া bit গুলো 1 হয়: `11110000` = 128 + 64 + 32 + 16 = 240।

   ![শেষ octet-এর 8টি bit: সামনের 4টি 1 subnet-এর, পেছনের 4টি 0 host-এর; যোগফল 240](images/computer-networks-borrow-four-bits-0283.svg)
   *সবুজ 4টি bit subnet, কমলা 4টি bit host।*

   Subnet তো 16টি হলো, প্রশ্নে "maximum of 14" কেন? পুরোনো নিয়মে সব-0 ও সব-1 subnet দুটি ব্যবহার করা হতো না, তাই $2^4 - 2 = 14$। এখন এই নিয়ম আর নেই, 16টিই ব্যবহার করা যায়। দুই হিসাবেই উত্তর একই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 255.255.255.0-তে কোনো bit ধার নেওয়া হয়নি, তাই একটিই network, 254 host।
   - (B) 255.255.255.192-তে 2টি bit ধার, subnet মাত্র 4টি (প্রতিটিতে 62 host)।
   - (D) 255.255.255.78 কোনো valid mask নয়। 78 = `01001110`, কিন্তু mask-এর 1 গুলো বাম থেকে টানা থাকতে হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Subnet = $2^{\text{subnet bit}}$, host = $2^{\text{host bit}} - 2$।
   - "14 subnet, 14 host" মানেই /28, mask-এর শেষে 240।
   - Valid mask octet: 0, 128, 192, 224, 240, 248, 252, 254, 255।
   - একই ধরনের প্রশ্ন: "6 subnet, 30 host" → 224; "30 subnet, 6 host" → 248।

   </blockquote>
   </details>

44. **What is the maximum number of IP addresses that can be assigned to hosts on a local subnet that uses the 255.255.255.224 subnet mask?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a. 14  
   b. 15  
   c. 16  
   d. 30

   answer: d — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 30।** Mask-টি প্রতি subnet-এ 32টি address দেয়, আর তার প্রথম ও শেষটি কোনো device পায় না।

   **আগে বেসিকটা বুঝি**

   **Subnet mask** 255.255.255.224 দেখে দুটি কথা বোঝা যায়:

   - তিনটি 255 মানে প্রথম তিনটি সংখ্যা পুরোপুরি network-এর।
   - শেষ সংখ্যা 224 মানে শেষ octet আবার ভাগ হয়েছে। 224 = `11100000`: তিনটি `1` বলে কোন subnet, পাঁচটি `0` বলে subnet-এর কোন **host** (device)।

   প্রতি subnet-এ দুটি address আলাদা করে রাখা:

   - সব host bit 0 → **network address**, subnet-টির নিজের নাম।
   - সব host bit 1 → **broadcast address**, এতে পাঠালে subnet-এর সবাই পায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: host bit 5টি, তাই address $2^5 = 32$টি।
   - ধাপ ২: 32 − 2 = **30**টি host-কে দেওয়া যায়।

   192.168.1.32/27 subnet-এ মিলিয়ে দেখি। শেষ সংখ্যা চলে 32 থেকে 63 পর্যন্ত:

   | শেষ সংখ্যা | Binary | কাজ |
   |---|---|---|
   | 32 | 001**00000** | network address |
   | 33 – 62 | মাঝের সব | host, 62 − 33 + 1 = 30টি |
   | 63 | 001**11111** | broadcast address |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 14 হলো 240 (/28) mask-এর host সংখ্যা।
   - (b) 15 কখনোই হতে পারে না। $2^h - 2$ সব সময় জোড় সংখ্যা।
   - (c) 16 হলো /28-এর মোট address, এই mask-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - 255.255.255.224 = /27 = Class C-তে 8টি subnet, প্রতিটিতে 30 host।
   - সোজা পথ: 256 − 224 = 32, 32 − 2 = 30।
   - /30 (mask-এর শেষে 252)-তে host মাত্র 2টি। দুটি router-কে সরাসরি জোড়া দিতে এটি ব্যবহার হয়।
   - Host সংখ্যার ধারা: 2, 6, 14, 30, 62, 126, 254। এর বাইরের সংখ্যা অপশনে থাকলে সন্দেহ করুন।

   </blockquote>
   </details>

45. **You need to subnet a network that has 5 subnets, each with at least 16 hosts. Which classful subnet mask you use?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. 255.255.255.192  
   b. 255.255.255.248  
   c. 255.255.255.224  
   d. 255.255.255.240

   answer: c — 255.255.255.224  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 255.255.255.224।** এতে 8টি subnet আর প্রতিটিতে 30টি host হয়, তাই দুটি শর্তই মেটে। বাকি প্রতিটি অপশনে একটি না একটি শর্ত ভাঙে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে শর্ত দুটি:

   - কমপক্ষে **5টি subnet** (network-এর ভাগ), ধরুন 5টি বিভাগের জন্য।
   - প্রতি subnet-এ কমপক্ষে **16টি host** (device)।

   সব অপশনেই প্রথম তিনটি সংখ্যা 255, তাই হাতে আছে শুধু শেষ octet-এর 8টি bit। এই 8টি bit-কে দুই দলে ভাগ করতে হবে: কিছু subnet-এর নম্বরের জন্য, বাকিগুলো host-এর নম্বরের জন্য। একদিকে বেশি দিলে অন্যদিকে কম পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 5টি subnet-এর জন্য 2 bit দিলে $2^2 = 4$, কম। 3 bit দিলে $2^3 = 8$, চলবে।
   - ধাপ ২: বাকি 5 bit host-এর। $2^5 - 2 = 30$, যা 16-এর বেশি। চলবে। (2 বাদ যায় network আর broadcast address-এর জন্য।)
   - ধাপ ৩: 3টি subnet bit মানে `11100000` = 128 + 64 + 32 = 224।

   সব অপশন পাশাপাশি রাখলে:

   | শেষ octet | Subnet | Host | দুই শর্ত মেটে? |
   |---|---|---|---|
   | 192 | 4 | 62 | না, subnet কম |
   | **224** | **8** | **30** | **হ্যাঁ** |
   | 240 | 16 | 14 | না, host কম |
   | 248 | 32 | 6 | না, host কম |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 192-তে host প্রচুর, কিন্তু subnet মাত্র 4টি, দরকার 5টি।
   - (b) 248-এ subnet 32টি, কিন্তু প্রতিটিতে মাত্র 6 host।
   - (d) 240 হলো আসল ফাঁদ। 4টি host bit-এ address 16টি, তাই মনে হয় মিলেছে। কিন্তু host বসে 16 − 2 = 14টি।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুটি শর্ত থাকলে দুটিই পরীক্ষা করুন, একটি মিললেই থামবেন না।
   - "At least 16 host" মানে 5টি host bit, 4টি নয়।
   - Subnet bit + host bit = 8 (Class C-তে)।
   - "Classful" শব্দটি এখানে হালকা ভুল ব্যবহার, কারণ 224 কোনো class-এর default mask নয়। এতে উত্তর বদলায় না।

   </blockquote>
   </details>

46. **The network address of 172.16.0.0/19 provides how many subnets and hosts?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. 7 subnets, 30 hosts each  
   b. 8 subnets, 8190 hosts each  
   c. 8 subnets, 2046 hosts each  
   d. 7 subnets, 2046 hosts each

   answer: b — 8 subnets, 8190 hosts each  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 8 subnets, 8190 hosts each।** Class B network-এ `/19` মানে 3টি bit subnet-এর জন্য নেওয়া, আর 13টি bit host-এর জন্য থেকে যাওয়া।

   **আগে বেসিকটা বুঝি**

   `172.16.0.0/19`-কে ভেঙে দেখি:

   - প্রথম সংখ্যা 172, যা 128 – 191-এর মধ্যে। তাই এটি **Class B**।
   - Class B-র নিজস্ব **prefix** হলো /16, মানে প্রথম 16টি bit network-এর।
   - কিন্তু এখানে লেখা /19। বাড়তি bit গুলো নেওয়া হয়েছে network-টিকে ছোট ছোট **subnet**-এ ভাগ করার জন্য।

   তাই 32টি bit তিন দলে ভাগ হয়েছে:

   | Network | Subnet | Host |
   |---|---|---|
   | 16 | 19 − 16 = 3 | 32 − 19 = 13 |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 3টি subnet bit-এ $2^3 = 8$টি subnet।
   - ধাপ ২: 13টি host bit-এ $2^{13} = 8192$টি address।
   - ধাপ ৩: প্রতি subnet-এর network address ও broadcast address বাদ: 8192 − 2 = **8190**টি host।

   Mask হলো 255.255.224.0 (কারণ `11100000` = 224)। তৃতীয় octet-এ 256 − 224 = 32 করে এগোয়: 172.16.0.0, 172.16.32.0, 172.16.64.0, ..., 172.16.224.0। গুনলে ঠিক 8টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 7 subnet হয় না, কারণ সংখ্যাটা 2-এর power হতে হবে (2, 4, 8, 16)। 30 host হয় /27-এ।
   - (c) Subnet 8 ঠিক, কিন্তু 2046 host হয় 11টি host bit থাকলে, মানে /21-এ।
   - (d) 7 ও 2046 দুটিই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - Subnet = $2^{\text{দেওয়া prefix} - \text{class-এর prefix}}$, host = $2^{32 - \text{prefix}} - 2$।
   - Class-এর prefix: A /8, B /16, C /24। Subnet গুনতে class জানা লাগে, host গুনতে লাগে না।

   | Class B-তে prefix | Subnet | Host |
   |---|---|---|
   | /18 | 4 | 16,382 |
   | /19 | 8 | 8,190 |
   | /20 | 16 | 4,094 |
   | /21 | 32 | 2,046 |

   </blockquote>
   </details>

47. **What is the subnetwork number of a host with an IP address of 172.16.66.0/21?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. 172.16.36.0  
   b. 172.16.48.0  
   c. 172.16.64.0  
   d. 172.16.0.0

   answer: c — 172.16.64.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 172.16.64.0।** `/21`-এ তৃতীয় সংখ্যা 8 করে লাফিয়ে subnet শুরু হয়, আর 66 পড়ে 64 থেকে শুরু হওয়া subnet-এ।

   **আগে বেসিকটা বুঝি**

   **Subnetwork number** হলো একটি subnet-এর প্রথম address, অর্থাৎ subnet-টির নাম। প্রশ্ন আসলে জানতে চায়: এই host কোন subnet-এর সদস্য?

   `/21` মানে 32টি bit-এর প্রথম 21টি network চেনায়। প্রতিটি সংখ্যায় 8 bit, তাই 21 = 8 + 8 + 5:

   - প্রথম দুটি সংখ্যা (172.16) পুরোটা network-এর।
   - তৃতীয় সংখ্যার 5টি bit network-এর: `11111000` = 248।
   - চতুর্থ সংখ্যা পুরোটা host-এর।

   তাই mask = 255.255.248.0। হিসাব হবে তৃতীয় সংখ্যায়।

   **এবার প্রশ্নটা সমাধান করি**

   **উপায় ১, লাফ গুনে:**

   - ধাপ ১: তৃতীয় সংখ্যায় লাফ = 256 − 248 = **8**।
   - ধাপ ২: Subnet শুরু হয় 0, 8, 16, 24, 32, 40, 48, 56, **64**, 72, ... এ।
   - ধাপ ৩: 66 পড়ে 64 আর 72-এর মাঝে। তাই subnet হলো **172.16.64.0**, চলে 172.16.71.255 পর্যন্ত।

   **উপায় ২, binary দিয়ে যাচাই:** IP আর mask-এ **AND** করলে দুটোই 1 হলে তবেই 1 হয়।

   ```
   66  = 01000010
   248 = 11111000
   AND = 01000000 = 64
   ```

   একই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 36 সংখ্যাটি 8 দিয়ে ভাগ যায় না, তাই কোনো /21 subnet 36 থেকে শুরুই হয় না।
   - (b) 48 থেকে একটি subnet শুরু হয় ঠিকই, কিন্তু সেটি 55-তে শেষ। 66 তার বাইরে।
   - (d) 172.16.0.0 পুরো Class B network-এর ঠিকানা। /21 ভাগে এটি শুধু 0 থেকে 7 পর্যন্ত ধরে।

   **পরীক্ষার জন্য মনে রাখুন**

   - যে octet-এ mask 255-ও নয়, 0-ও নয়, হিসাব শুধু সেখানে।
   - লাফ = 256 − ওই octet-এর mask। Host-এর সংখ্যার সমান বা ঠিক নিচের গুণিতকটাই subnet।
   - Broadcast = পরের subnet-এর ঠিক আগের address।
   - 172.16.66.0 শেষে 0 হলেও এখানে network address নয়, সাধারণ host address।

   </blockquote>
   </details>

48. **Which of the following classes is the address 208.177.23.1?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Class A  
   b. Class B  
   c. Class C  
   d. Class D

   answer: c — Class C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Class C।** প্রথম সংখ্যা 208, আর 192 থেকে 223 পর্যন্ত সবই Class C।

   **আগে বেসিকটা বুঝি**

   IPv4 address-এর **class** হলো একটি পুরোনো শ্রেণিবিভাগ। Address-এর একদম প্রথম কয়েকটি bit দেখে class ঠিক হয়, তাই আমাদের দেখতে হয় শুধু প্রথম সংখ্যাটি (**first octet**)।

   Binary-তে প্রথম সংখ্যা কী দিয়ে শুরু, সেটাই নিয়ম:

   | শুরুর bit | First octet | Class |
   |---|---|---|
   | `0` | 1 – 126 | A |
   | `10` | 128 – 191 | B |
   | `110` | 192 – 223 | C |
   | `1110` | 224 – 239 | D |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 208.177.23.1-এর first octet **208**। 177, 23 আর 1 এখানে কোনো কাজে লাগে না।
   - ধাপ ২: 208 = 128 + 64 + 16, তাই binary `11010000`।
   - ধাপ ৩: শুরু `110` দিয়ে, তাই Class C। Range দিয়েও মেলে: 192 ≤ 208 ≤ 223।

   Class C হওয়ায় প্রথম তিনটি সংখ্যা 208.177.23 network চেনায়, শেষের 1 চেনায় device।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Class A হতে first octet 126 বা তার কম লাগত।
   - (b) Class B 191-এ শেষ। দ্বিতীয় সংখ্যা 177 দেখে Class B ভাবলে ভুল হবে।
   - (d) Class D শুরু 224 থেকে। এটি কোনো একক device-এর জন্য নয়, একটি দলকে একসঙ্গে পাঠানোর (multicast) জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   - সীমানা চারটি: 128, 192, 224, 240। এগুলো পরপর 128 + 64 + 32 + 16 যোগ করলেই পাওয়া যায়।
   - Class C-র default mask 255.255.255.0 (/24), প্রতি network-এ 254 host।
   - Class E (240 – 255) ভবিষ্যৎ ও গবেষণার জন্য reserved।

   </blockquote>
   </details>

49. **Two networks in different offices have been using DHCP set up for 192.168.00/24. After consolidating the offices networks, they have run out of IP Addresses. Which of the following is the MOST cost effect solution?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Request another class C IP scope from the ISP  
   b. Switch to static IP addressing  
   c. Change the subnet mask to 255.255.254.0  
   d. Add a router to connect both networks

   answer: c — Change the subnet mask to 255.255.254.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Change the subnet mask to 255.255.254.0।** শুধু mask বদলালেই address-এর জায়গা দ্বিগুণ হয়ে যায়, নতুন কিছু কিনতে হয় না।

   **আগে বেসিকটা বুঝি**

   - **DHCP** এমন একটি service, যা network-এ যুক্ত device-কে নিজে থেকে IP address দেয়। যে তালিকা থেকে দেয় তার নাম **scope**।
   - `192.168.0.0/24` (প্রশ্নে "192.168.00/24" ছাপা, একটি dot বাদ পড়েছে) মানে mask 255.255.255.0। এতে host-এর জন্য 8টি bit, তাই $2^8 - 2 = 254$টি device ধরে।

   দুটি অফিস এক হওয়ায় device 254-এর বেশি হয়ে গেছে, scope-এ আর address বাকি নেই। দরকার বড় network, তাও সবচেয়ে কম খরচে ("most cost effective")।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Mask-এ host bit একটি বাড়ালে address দ্বিগুণ হয়। 8 থেকে 9 করলে prefix /24 থেকে /23।
   - ধাপ ২: /23-এর mask: তৃতীয় octet-এর শেষ bit 0 হয়, 255 থেকে 254। তাই **255.255.254.0**।
   - ধাপ ৩: Host = $2^9 - 2 = 510$।

   ![192.168.0.0/24 ও 192.168.1.0/24 মিলে একটি 192.168.0.0/23, 510 host](images/computer-networks-two-24-into-23-0289.svg)
   *নিচের সবুজ ঘরটি দেখুন: পাশাপাশি দুটি /24 মিলে একটি /23।*

   খরচ শুধু settings বদলানো: router, DHCP scope আর device-গুলোর mask। 192.168.x.x private address, কারও কাছ থেকে কিনতেও হয় না। পাশাপাশি network মিলিয়ে বড় করার এই কৌশলের নাম **supernetting**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ISP থেকে নতুন address নিলে টাকা লাগে, অথচ private address বিনা খরচেই আছে।
   - (b) Static IP মানে হাতে address বসানো। এতে কাজ বাড়ে, address একটিও বাড়ে না।
   - (d) Router কিনতে খরচ আছে, আর শুধু router বসালে address-এর সংখ্যা বাড়ে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - /24 → 254 host, /23 → 510, /22 → 1022।
   - Prefix ছোট করলে network বড় (supernetting), prefix বড় করলে network ছোট ছোট ভাগ (subnetting)।
   - "Run out of IP addresses" ও "cost effective" একসঙ্গে থাকলে mask বদলানোর অপশনটি খুঁজুন।

   </blockquote>
   </details>

50. **Which of the following subnet masks identifies 192.168.7.1 and 192.168.8.1 as being on the same subnet?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. 255.255.240.0  
   b. 255.255.255.128  
   c. 255.255.255.0  
   d. 255.255.255.240

   answer: a — 255.255.240.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 255.255.240.0।** এই mask-এ তৃতীয় সংখ্যার 0 থেকে 15 পর্যন্ত সব এক subnet-এ থাকে, তাই 7 আর 8 একসঙ্গে পড়ে।

   **আগে বেসিকটা বুঝি**

   **Subnet mask** অনেকটা ছাঁকনির মতো। Address-এর যে অংশে mask-এর bit 1, সেই অংশ হলো network-এর নাম। দুটি address-এর ওই অংশ হুবহু মিললে তারা **একই subnet**-এ।

   বের করার উপায় হলো address আর mask-এ **AND** করা। Mask 255 হলে সংখ্যাটা যেমন আছে থাকে, 0 হলে 0 হয়ে যায়, মাঝামাঝি কিছু (যেমন 240) হলে binary দেখতে হয়।

   আমাদের দুটি address 192.168.**7**.1 আর 192.168.**8**.1। আসল পার্থক্য তৃতীয় সংখ্যায়, তাই mask-এর তৃতীয় সংখ্যাটিই দেখার জিনিস।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: (b), (c), (d)-তে তৃতীয় সংখ্যা 255। তখন তৃতীয় সংখ্যা হুবহু এক হতে হয়, কিন্তু 7 ≠ 8। তিনটিই বাদ।
   - ধাপ ২: (a)-তে তৃতীয় সংখ্যা 240 = `11110000`। শুধু সামনের 4টি bit মিললেই হবে।

   ```
   7 = 0000 0111
   8 = 0000 1000
   ```

   সামনের চারটি bit দুটিতেই `0000`। তাই দুটিরই subnet হলো 192.168.0.0।

   - ধাপ ৩: লাফ গুনেও মেলে। 256 − 240 = 16, তাই subnet শুরু 0, 16, 32 থেকে। 7 আর 8 দুটিই 0 – 15 ঘরে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 255.255.255.128 দিলে subnet হয় 192.168.7.0 আর 192.168.8.0, আলাদা।
   - (c) 255.255.255.0 দিলেও একই অবস্থা, 7 আর 8 আলাদা network।
   - (d) 255.255.255.240 আরও ছোট ছোট ভাগ করে, তাই মেলার প্রশ্নই আসে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - একই subnet মানে: IP AND mask-এর ফল একই।
   - তৃতীয় সংখ্যা আলাদা হলে 255.255.255.x mask কখনো উত্তর হবে না।
   - তৃতীয় octet-এ লাফ: 248 → 8, 240 → 16, 224 → 32, 192 → 64।
   - ফাঁদ: 255.255.248.0 দিলে 7 আর 8 আলাদা হয়ে যেত, কারণ ভাগ হয় 0 – 7 আর 8 – 15। পাশাপাশি সংখ্যা মানেই একই subnet নয়।

   </blockquote>
   </details>

51. **Address block 192.168.16.0/20 contains ______ IP addresses.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 832]*  
   (a) 1024  
   (b) 4096  
   (c) 2048  
   (d) 65536

   answer: b — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 4096।** `/20` block-এ 12টি bit ইচ্ছামতো বদলানো যায়, তাতে 4096টি আলাদা address হয়।

   **আগে বেসিকটা বুঝি**

   **Address block** মানে পরপর সাজানো একগুচ্ছ IP address। `192.168.16.0/20` লেখার এই ধরনকে বলে **CIDR notation**:

   - `192.168.16.0` হলো block-এর প্রথম address।
   - `/20` মানে 32টি bit-এর প্রথম 20টি block-এর সব address-এ একই।

   বাকি 32 − 20 = 12টি bit একেক address-এ একেক রকম। প্রতিটি bit-এর মান 2 রকম (0 বা 1), তাই 12টি bit মিলে $2^{12}$ রকম address।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বদলানোর bit = 12টি। এর 4টি তৃতীয় সংখ্যায়, 8টি চতুর্থ সংখ্যায় (কারণ 20 = 8 + 8 + 4)।
   - ধাপ ২: তৃতীয় সংখ্যায় $2^4 = 16$টি মান: 16 থেকে 31। চতুর্থ সংখ্যায় $2^8 = 256$টি মান: 0 থেকে 255।
   - ধাপ ৩: মোট 16 × 256 = **4096**। সরাসরি $2^{12}$-ও 4096।

   তাই block-টি চলে 192.168.16.0 থেকে 192.168.31.255 পর্যন্ত।

   প্রশ্ন শুধু "IP addresses" চেয়েছে, "host" নয়। তাই এখানে 2 বাদ দেওয়া হয় না। Usable host চাইলে হতো 4094, যা অপশনে নেইও।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1024 = $2^{10}$, মানে /22 block।
   - (c) 2048 = $2^{11}$, মানে /21 block।
   - (d) 65536 = $2^{16}$, মানে /16 block। 192.168.0.0/16-এ এত address আছে, কিন্তু এখানে prefix /20।

   **পরীক্ষার জন্য মনে রাখুন**

   - $n$ prefix-এর block-এ address = $2^{32-n}$।
   - মুখস্থ রাখার ধারা: /24 = 256, /23 = 512, /22 = 1024, /21 = 2048, /20 = 4096, /16 = 65536।
   - Block-এর প্রথম address-এ host-এর সব bit 0 হতে হয়। এখানে তৃতীয় সংখ্যা 16-এর গুণিতক, তাই 16 ঠিক আছে; 192.168.20.0/20 লিখলে সেটি block-এর শুরু হতো না।

   </blockquote>
   </details>

52. **In the IPv4 addressing format, the number of networks allowed under Class C addresses is –** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 2^14  
   B) 2^17  
   C) 2^21  
   D) 2^24

   answer: C — 2^21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 2^21।** Class C-তে network চেনায় 24টি bit, কিন্তু তার প্রথম 3টি বাঁধা। বদলানো যায় বাকি 21টি।

   **আগে বেসিকটা বুঝি**

   পুরোনো **classful** নিয়মে একটি IPv4 address দুই ভাগে ভাগ হয়: **network ID** (কোন network) আর **host ID** (ওই network-এর কোন device)। Class C-তে network ID 24 bit, host ID 8 bit।

   Computer কীভাবে বোঝে address-টি Class C? শুরুর bit দেখে। **Class C-র সব address `110` দিয়ে শুরু হয়।** এই 3টি bit বদলালে সেটি আর Class C থাকে না।

   ব্যাপারটা phone নম্বরের মতো। কোনো অপারেটরের সব নম্বর `017` দিয়ে শুরু হলে নতুন নম্বর বানানোর সময় ওই তিনটি অঙ্ক বদলানো যায় না, শুধু পরের অঙ্কগুলো বদলানো যায়।

   **এবার প্রশ্নটা সমাধান করি**

   ```
   110xxxxx . xxxxxxxx . xxxxxxxx . hhhhhhhh
   ```

   এখানে `x` হলো network-এর বদলানো যায় এমন bit, `h` হলো host bit।

   - ধাপ ১: Network bit মোট 24টি।
   - ধাপ ২: বাঁধা bit 3টি (`110`)। থাকে 24 − 3 = 21টি। ওপরে `x` গুনলেও 5 + 8 + 8 = 21।
   - ধাপ ৩: প্রতিটি `x` 0 বা 1, তাই network হয় $2^{21}$ = 2,097,152টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) $2^{14}$ হলো Class B-র network সংখ্যা। সেখানে 16টি network bit, বাঁধা 2টি (`10`)।
   - (B) $2^{17}$ কোনো class-এর হিসাবেই আসে না।
   - (D) $2^{24}$ আসে বাঁধা 3টি bit বাদ দিতে ভুলে গেলে। সবচেয়ে বেশি ভুল এখানেই হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Class | বাঁধা bit | Network সংখ্যা | প্রতি network-এ host |
   |---|---|---|---|
   | A | `0` | $2^{8-1} = 2^7$ = 128 | $2^{24} - 2$ |
   | B | `10` | $2^{16-2} = 2^{14}$ = 16,384 | $2^{16} - 2$ |
   | C | `110` | $2^{24-3} = 2^{21}$ = 2,097,152 | $2^{8} - 2$ |

   - Class A-র 128টির মধ্যে 0 আর 127 আলাদা রাখা, তাই ব্যবহারযোগ্য 126।
   - Network গুনতে 2 বাদ যায় না, host গুনতে 2 বাদ যায়।
   - 1993 সাল থেকে classful নিয়মের জায়গায় CIDR চলে।

   </blockquote>
   </details>

## OSI & TCP-IP Model (33)

1. **Which OSI layer is responsible for logical addressing and routing?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data Link layer  
   B) Network layer  
   C) Transport layer  
   D) Session layer

   answer: B — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Network layer।** IP address দেওয়া আর কোন পথে data যাবে তা ঠিক করা, দুটিই এই layer-এর কাজ।

   **আগে বেসিকটা বুঝি**

   এক computer থেকে আরেক computer-এ data পাঠানো বড় কাজ। **OSI model** কাজটিকে 7টি ধাপে ভাগ করে, প্রতিটি ধাপের নাম **layer**। একেক layer একেক দায়িত্ব নেয়।

   প্রশ্নের দুটি কথা:

   - **Logical addressing:** Network অনুযায়ী দেওয়া ঠিকানা, যেমন IP address। জায়গা বদলালে এটিও বদলায়। এর উল্টো হলো **physical (MAC) address**, যা network card-এর সঙ্গে নির্দিষ্ট থাকে।
   - **Routing:** এক network থেকে দূরের আরেক network-এ যাওয়ার পথ বেছে নেওয়া।

   Courier-এর সঙ্গে মেলান: পার্সেলের গায়ে ঠিকানা লেখা হলো logical addressing, আর কোন শহর হয়ে যাবে তা ঠিক করা হলো routing।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Logical address মানে IP address। IP হলো Network layer-এর protocol।
   - ধাপ ২: Routing করে router, আর router কাজ করে IP address দেখে, তাই সেটিও Network layer-এর device।
   - ধাপ ৩: দুটি কাজই এক জায়গায় মেলে, **Network layer** (Layer 3)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Data Link layer-ও ঠিকানা ব্যবহার করে, তবে সেটি MAC address, আর কাজ শুধু সরাসরি যুক্ত দুটি device-এর মধ্যে।
   - (C) Transport layer port number দিয়ে ঠিক করে data কোন program-এর জন্য (TCP, UDP)। পথ বাছে না।
   - (D) Session layer দুই program-এর কথোপকথন শুরু করে, চালু রাখে, শেষ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Layer | ঠিকানা | Data-র নাম | Device |
   |---|---|---|---|
   | Transport (4) | port number | segment | – |
   | Network (3) | IP address | packet | router |
   | Data Link (2) | MAC address | frame | switch, bridge |
   | Physical (1) | নেই | bit | hub, repeater |

   - "Logical address", "routing", "best path", "packet", "router" যেকোনোটি দেখলে Network layer ভাবুন।
   - Network layer-এর protocol: IP, ICMP, IGMP। Routing protocol: RIP, OSPF, BGP।

   </blockquote>
   </details>

2. **Which OSI layer is responsible for routing packets between networks?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 767]*  
   (a) Physical layer  
   (b) Data Link layer  
   (c) Network layer  
   (d) Presentation layer

   answer: c — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Network layer।** এক network থেকে আরেক network-এ packet পৌঁছানোর পথ ঠিক করে এই layer।

   **আগে বেসিকটা বুঝি**

   - **Packet:** বড় data-কে ছোট ছোট টুকরা করে পাঠানো হয়। Network layer-এ এই টুকরার নাম packet। এর গায়ে গন্তব্যের IP address লেখা থাকে।
   - **Router:** দুই বা বেশি network জোড়া দেওয়ার device।
   - **Routing table:** Router-এর ভেতরের তালিকা, কোন network-এ যেতে কোন দরজা (port) দিয়ে বের হতে হবে।
   - **Routing:** তালিকা দেখে packet-কে ঠিক দিকে এগিয়ে দেওয়ার পথ ঠিক করা।

   **এবার প্রশ্নটা সমাধান করি**

   ![Network A থেকে packet router-এ আসে; routing table-এ 10.0.2.0/24 port 2 দেখে router সেটি Network B-তে পাঠায়](images/computer-networks-router-between-networks-0294.svg)
   *কমলা লাইনটি দেখুন: routing table-এর যে সারি মিলেছে, packet সেই port দিয়ে বেরোচ্ছে।*

   - ধাপ ১: Network A-র একটি PC 10.0.2.5-এ packet পাঠাল। এটি তার নিজের network-এ নেই, তাই packet গেল router-এ।
   - ধাপ ২: Router packet-এর গন্তব্য **IP address** পড়ল।
   - ধাপ ৩: Table-এ দেখল 10.0.2.0/24 আছে port 2-এ, তাই সেদিকে পাঠাল।

   IP address পড়ে সিদ্ধান্ত নেওয়া মানেই Layer 3, অর্থাৎ **Network layer**। গন্তব্য অনেক দূরে হলে পথের প্রতিটি router এই একই কাজ করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Physical layer শুধু bit-গুলোকে বিদ্যুৎ, আলো বা radio signal করে পাঠায়। ঠিকানা বোঝে না।
   - (b) Data Link layer একই link-এ থাকা পাশের device পর্যন্ত **frame** পৌঁছায়, MAC address দেখে। অন্য network-এ নেওয়ার পথ জানে না।
   - (d) Presentation layer data-র চেহারা সামলায়: format, encryption, compression।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Between networks" → Network layer। "একই link / node-to-node" → Data Link layer। "End-to-end, process" → Transport layer।
   - Routing table হাতে লিখে দিলে static routing, router-রা নিজেরা তথ্য বিনিময় করে বানালে dynamic routing (RIP, OSPF, BGP)।
   - Router Layer 3, switch Layer 2, hub Layer 1।

   </blockquote>
   </details>

3. **What is the fundamental difference between TCP and UDP headers in terms of header size and fields?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) TCP header is bytes, UDP header is 20 bytes.  
   (b) TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  
   (c) TCP header lacks port numbers, UDP header includes sequence numbers.  
   (d) Both TCP and UDP headers are fixed at 12 bytes with mandatory options.

   answer: b — TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes।** TCP অনেক দায়িত্ব নেয় বলে তার header বড়, UDP প্রায় কিছুই নেয় না বলে তার header ছোট।

   **আগে বেসিকটা বুঝি**

   **TCP** আর **UDP** দুটিই Transport layer-এর protocol, মানে দুই computer-এর program-এর মধ্যে data পৌঁছানোর নিয়ম।

   - **TCP** registered চিঠির মতো: পৌঁছাল কি না খোঁজ রাখে, হারালে আবার পাঠায়, ক্রম ঠিক রাখে।
   - **UDP** সাধারণ postcard-এর মতো: পাঠিয়ে দেয়, আর খোঁজ রাখে না। তাই দ্রুত।

   **Header** হলো data-র সামনে বসানো তথ্য, খামের গায়ে লেখার মতো। যে protocol বেশি খোঁজ রাখে, তার খামে বেশি লিখতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![ওপরে UDP header-এর 4টি ঘর, 8 byte; নিচে TCP header-এর 5 সারি, 20 byte](images/computer-networks-tcp-udp-header-0295.svg)
   *প্রতিটি সারি 32 bit, মানে 4 byte। UDP-তে সারি 2টি, TCP-তে 5টি।*

   - ধাপ ১: UDP-তে 2 সারি × 4 byte = **8 byte**। এর বাইরে আর কিছু যোগ করা যায় না, তাই size fixed।
   - ধাপ ২: TCP-তে 5 সারি × 4 byte = **20 byte**। এর পরে দরকারমতো আরও 40 byte পর্যন্ত **options** বসতে পারে। তাই 20 হলো minimum, maximum 60।
   - ধাপ ৩: Field-এর পার্থক্য: TCP-তে বাড়তি আছে sequence number (byte-এর ক্রম), acknowledgment number (কতটুকু পেয়েছি), flags (SYN, ACK, FIN) আর window (একবারে কতটুকু নিতে পারব)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 20 byte UDP-র নয়, TCP-র। এই অপশনে TCP-র সংখ্যাটি ছাপাও হয়নি।
   - (c) উল্টো কথা। Port number দুটিতেই আছে, sequence number শুধু TCP-তে।
   - (d) কোনোটিই 12 byte নয়, আর UDP-তে options-ই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | | TCP | UDP |
   |---|---|---|
   | Header | 20 – 60 byte | 8 byte |
   | Connection | আগে handshake করে | করে না |
   | হারালে আবার পাঠায়? | হ্যাঁ | না |
   | উদাহরণ | HTTP, FTP, SMTP, SSH | DNS, DHCP, SNMP, VoIP |

   - UDP-র চারটি field: source port, destination port, length, checksum। প্রতিটি 2 byte।
   - IPv4 header 20 – 60 byte, IPv6 base header 40 byte।

   </blockquote>
   </details>

4. **What is the main purpose of ICMP-** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 788]*  
   (a) File transfer  
   (b) Hostname resolution  
   (c) Network error reporting and diagnostic messaging  
   (d) Dynamic IP address allocation

   answer: c — Network error reporting and diagnostic messaging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Network error reporting and diagnostic messaging।** Packet পৌঁছাতে সমস্যা হলে খবর দেওয়া আর network পরীক্ষা করা, এটাই ICMP-র কাজ।

   **আগে বেসিকটা বুঝি**

   **IP** protocol packet পাঠায়, কিন্তু পথে packet হারিয়ে গেলে প্রেরককে কিছু জানায় না। চিঠি ডাকে দিলেন, ঠিকানা ভুল ছিল, কিন্তু কেউ জানাল না; এমন অবস্থা।

   এই ফাঁক পূরণ করে **ICMP** (Internet Control Message Protocol)। "এই ঠিকানায় পৌঁছানো গেল না" লেখা যে চিরকুট ফেরত আসে, ICMP অনেকটা সেই চিরকুট। এটি ব্যবহারকারীর file বা message বহন করে না, শুধু network-এর অবস্থার খবর বহন করে।

   **এবার প্রশ্নটা সমাধান করি**

   ICMP-র দুই ধরনের কাজ অপশন (c)-র দুটি কথার সঙ্গে মিলে যায়:

   - ধাপ ১, **error reporting:** router packet পৌঁছাতে না পারলে প্রেরককে "Destination Unreachable" পাঠায়।
   - ধাপ ২, **diagnostic** (সমস্যা খোঁজা): `ping` command ICMP দিয়ে জিজ্ঞেস করে "আছ?" (Echo Request), ওপাশ থেকে আসে "আছি" (Echo Reply)।

   | Type | Message | কোথায় দেখা যায় |
   |---|---|---|
   | 8 / 0 | Echo Request / Echo Reply | `ping` |
   | 3 | Destination Unreachable | host বা port-এ পৌঁছানো যায়নি |
   | 11 | Time Exceeded | packet-এর TTL শেষ, `traceroute` |
   | 5 | Redirect | আরও ভালো পথ আছে |

   TTL হলো packet কয়টি router পার হতে পারবে তার সীমা। `traceroute` এই সীমা 1, 2, 3 করে বাড়িয়ে পথের router-গুলোর নাম বের করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) File transfer করে FTP, SFTP, TFTP।
   - (b) Hostname resolution, মানে `example.com`-এর মতো নাম থেকে IP বের করা, DNS-এর কাজ।
   - (d) নিজে থেকে IP address দেওয়া DHCP-র কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - ICMP Network layer-এর protocol। এটি IP packet-এর ভেতরে চলে, protocol number 1।
   - ICMP-র কোনো port number নেই, কারণ এটি TCP বা UDP ব্যবহার করে না।
   - ICMP error-এর খবর দেয়, error ঠিক করে দেয় না।
   - IPv6-এ ICMPv6 আছে, যা Neighbor Discovery দিয়ে ARP-এর কাজও করে।

   </blockquote>
   </details>

5. **An administrator executes a packet capture using Wireshark and notices TCP flags set to SYN followed by SYN-ACK, but the client repeatedly sends RST instead of ACK. What condition does this pattern most strongly indicate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 793]*  
   (a) Normal 3-way TCP handshake completion  
   (b) Port scanning or host discovery activity  
   (c) DNS cache poisoning attack  
   (d) Maximum Transmission Unit (MTU) path discovery

   answer: b — Port scanning or host discovery activity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Port scanning or host discovery activity।** Client connection শেষ না করে বারবার কেটে দিচ্ছে। মানে সে কথা বলতে আসেনি, শুধু দেখছে কোন দরজা খোলা।

   **আগে বেসিকটা বুঝি**

   - **Wireshark:** network দিয়ে যাওয়া packet ধরে দেখার software। এই কাজকে বলে packet capture।
   - **TCP flag:** TCP header-এর ছোট চিহ্ন, যা packet-এর উদ্দেশ্য বলে। **SYN** = কথা শুরু করতে চাই, **ACK** = পেয়েছি, **RST** (reset) = এখনই বন্ধ।
   - **Port:** server-এর একেকটি service-এর দরজা, যেমন website-এর জন্য 443।

   স্বাভাবিক TCP connection তিন ধাপে শুরু হয়, নাম **three-way handshake**: SYN, SYN-ACK, ACK।

   **এবার প্রশ্নটা সমাধান করি**

   ![বাঁয়ে স্বাভাবিক handshake: SYN, SYN-ACK, ACK; ডানে SYN scan: SYN, SYN-ACK, তারপর RST](images/computer-networks-syn-scan-vs-handshake-0297.svg)
   *তৃতীয় তীরটি মেলান: বাঁয়ে ACK, ডানে RST।*

   - ধাপ ১: Client পাঠাল SYN, server উত্তর দিল SYN-ACK। এতেই বোঝা গেল port-টি **খোলা**।
   - ধাপ ২: Client-এর যা জানার ছিল জানা হয়ে গেছে। তাই ACK না দিয়ে RST পাঠিয়ে কেটে দিল।
   - ধাপ ৩: একই ঘটনা "repeatedly" ঘটছে। এটি **SYN scan**-এর চেনা চেহারা। Connection অর্ধেক হয়ে থেমে যায় বলে একে **half-open scan**-ও বলে।

   দরজায় টোকা দিয়ে "কে?" শুনেই সরে যাওয়া, তারপর পরের দরজায় যাওয়ার মতো ব্যাপার। একটি-দুটি RST অন্য কারণেও আসতে পারে, তাই প্রশ্নে "most strongly" লেখা।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) স্বাভাবিক handshake শেষ হয় ACK দিয়ে, RST দিয়ে নয়।
   - (c) DNS cache poisoning মানে DNS server-এ ভুল ঠিকানা ঢুকিয়ে দেওয়া। এর সঙ্গে SYN/RST-এর এই ধারা মেলে না।
   - (d) Path MTU discovery খোঁজে পথে সবচেয়ে বড় কত size-এর packet যেতে পারে। এটি নির্ভর করে ICMP "Fragmentation Needed" message-এর ওপর।

   **পরীক্ষার জন্য মনে রাখুন**

   - SYN-এর উত্তরে SYN-ACK এলে port খোলা, RST এলে বন্ধ।
   - Nmap-এ SYN scan `-sS`, আর পুরো handshake করা connect scan `-sT`।
   - SYN flood আলাদা জিনিস: অসংখ্য SYN পাঠিয়ে ACK না দেওয়া, যাতে server আটকে যায় (DoS attack)।
   - FIN = ভদ্রভাবে connection শেষ, RST = হঠাৎ কেটে দেওয়া।

   </blockquote>
   </details>

6. **Which layer of the TCP/IP model corresponds to the combined Data Link and Physical layers of the OSI model?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Internet Layer  
   (b) Network Access Layer  
   (c) Transport Layer  
   (d) Application Layer

   answer: b — Network Access Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Network Access Layer।** TCP/IP model-এর সবচেয়ে নিচের এই layer একাই OSI-র নিচের দুটি layer-এর কাজ করে।

   **আগে বেসিকটা বুঝি**

   Network-এর কাজ ধাপে ধাপে বোঝাতে দুটি নকশা প্রচলিত:

   - **OSI model:** 7টি layer। মূলত বোঝা ও শেখানোর নকশা।
   - **TCP/IP model:** 4টি layer। Internet যে protocol-গুলোতে চলে, তার নকশা।

   কাজ একই, শুধু ভাগ করা আলাদা। তাই OSI-র কয়েকটি layer TCP/IP-তে এক হয়ে গেছে।

   **এবার প্রশ্নটা সমাধান করি**

   ![বাঁয়ে OSI-র 7টি layer, ডানে TCP/IP-র 4টি; Data Link ও Physical মিলে Network Access](images/computer-networks-osi-tcpip-layers-0084.svg)
   *একদম নিচের বেগুনি অংশ দেখুন: বাঁয়ে দুটি ঘর, ডানে একটি।*

   - ধাপ ১: **Physical layer** bit-গুলোকে cable বা বাতাসে signal করে পাঠায়।
   - ধাপ ২: **Data Link layer** bit গুছিয়ে frame বানায়, আর MAC address দেখে একই network-এর পাশের device-এ পৌঁছায়।
   - ধাপ ৩: দুটিই "নিজের local network-এ ঢুকে data পাঠানো"-র কাজ। TCP/IP এদের একসঙ্গে বলে **Network Access layer**। Ethernet আর Wi-Fi এখানেই পড়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Internet layer মেলে OSI-র Network layer-এর সঙ্গে (IP, ICMP)।
   - (c) Transport layer মেলে OSI-র Transport layer-এর সঙ্গে (TCP, UDP)। এটি দুই model-এই এক নামে আছে।
   - (d) Application layer মেলে OSI-র ওপরের তিনটির সঙ্গে: Application, Presentation, Session।

   **পরীক্ষার জন্য মনে রাখুন**

   | TCP/IP | OSI layer নম্বর |
   |---|---|
   | Application | 7, 6, 5 |
   | Transport | 4 |
   | Internet | 3 |
   | Network Access | 2, 1 |

   - এই layer-এর আরও নাম আছে: Link layer, Network Interface layer, Host-to-Network layer।
   - নামের ফাঁদ: "Network **Access**" আর OSI-র "**Network**" layer এক নয়। OSI-র Network layer-এর জোড়া হলো **Internet** layer।
   - কিছু বইয়ে TCP/IP 5 layer-এর, সেখানে Data Link আর Physical আলাদা দেখানো হয়।

   </blockquote>
   </details>

7. **Which transport layer protocol operates in a connection-oriented, connection-based, reliable, real-time streaming environment, typically associated with live communications?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 470], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 811]*  
   (a) Transmission Control Protocol (TCP)  
   (b) User Datagram Protocol (UDP)  
   (c) Internet Control Message Protocol (ICMP)  
   (d) Address Resolution Protocol (ARP)

   answer: a — Transmission Control Protocol (TCP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Transmission Control Protocol (TCP)।** অপশনগুলোর মধ্যে শুধু TCP-ই আগে connection বানায় আর data পৌঁছানো নিশ্চিত করে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের শব্দগুলো ভেঙে দেখি:

   - **Transport layer:** দুই computer-এর program-এর মধ্যে data পৌঁছানোর layer। এর প্রধান দুটি protocol TCP আর UDP।
   - **Connection-oriented:** আগে সংযোগ ঠিক করে, তারপর data পাঠায়। Phone call-এর মতো: আগে "হ্যালো", তারপর কথা।
   - **Reliable:** হারানো data আবার পাঠায়, ক্রম ঠিক রাখে, যাতে সবটুকু ঠিকঠাক পৌঁছায়।
   - **Streaming:** data টানা স্রোতের মতো আসা। TCP data-কে একটি সাজানো **byte stream** হিসেবে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Transport layer-এর protocol লাগবে। ICMP আর ARP তা নয়, তাই থাকে TCP আর UDP।
   - ধাপ ২: "Connection-oriented" ও "reliable" দুটিই TCP-র বৈশিষ্ট্য। UDP-তে একটিও নেই।
   - ধাপ ৩: তাই **TCP**।

   TCP এটা করে কীভাবে? আগে SYN, SYN-ACK, ACK দিয়ে connection বানায়। তারপর প্রতিটি byte-এর নম্বর রাখে, আর ওপাশ থেকে "পেয়েছি" (acknowledgment) না এলে আবার পাঠায়।

   **একটি খটকা:** "real-time" আর "live communications" শুনলে সাধারণত UDP মনে আসে। Voice call বা video call-এ সত্যিই UDP বেশি চলে, কারণ সেখানে দেরির চেয়ে সামান্য data হারানো ভালো। প্রশ্নের এই অংশটুকু তাই দুর্বলভাবে লেখা। তবে HLS-এর মতো অনেক live video HTTP দিয়ে TCP-র ওপরেই চলে। আর "connection-oriented, reliable" শর্ত UDP কোনোভাবেই পূরণ করে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) UDP connectionless আর unreliable: আগে সংযোগ করে না, হারালে আবার পাঠায় না।
   - (c) ICMP Network layer-এর, error জানানো আর `ping`-এর জন্য।
   - (d) ARP একই local network-এ IP address থেকে MAC address বের করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | সূত্র শব্দ | উত্তর |
   |---|---|
   | connection-oriented, reliable, acknowledgment, handshake | TCP |
   | connectionless, unreliable, fast, low overhead | UDP |

   - TCP ব্যবহার করে HTTP/HTTPS (HTTP/2 পর্যন্ত), FTP, SMTP, SSH।
   - UDP ব্যবহার করে সাধারণ DNS query, DHCP, SNMP, TFTP, VoIP, online game।
   - Header: TCP 20 – 60 byte, UDP 8 byte।

   </blockquote>
   </details>

8. **Routing is performed at which layer of the OSI model?** *[NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 819]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Network Layer  
   (d) Transport Layer

   answer: c — Network Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Network Layer।** Routing মানে এক network থেকে আরেক network-এ যাওয়ার পথ ঠিক করা, আর সেটি OSI model-এর তৃতীয় layer-এর কাজ।

   **আগে বেসিকটা বুঝি**

   **OSI model** network-এর কাজকে 7টি layer-এ ভাগ করে। নিচ থেকে প্রথম চারটিই এই প্রশ্নের অপশন। এদের মনে রাখার ভালো উপায় হলো, কে কতদূর ভাবে:

   | Layer | কতদূর ভাবে |
   |---|---|
   | Physical (1) | শুধু তার আর signal |
   | Data Link (2) | পাশের device পর্যন্ত |
   | Network (3) | শুরু থেকে শেষ গন্তব্যের network পর্যন্ত, মাঝের সব network পেরিয়ে |
   | Transport (4) | গন্তব্য computer-এর ঠিক program-টি পর্যন্ত |

   **Routing**-এ দূরের network-এর পথ বাছতে হয়। তাই এটি Network layer ছাড়া আর কারও কাজ নয়।

   **এবার প্রশ্নটা সমাধান করি**

   ঢাকা থেকে রাজশাহী যাওয়ার কথা ভাবুন। প্রতিটি মোড়ে সাইনবোর্ড দেখে ঠিক করেন, কোন রাস্তায় যাবেন। Network-এ:

   - ধাপ ১: মোড় হলো **router**, আর সাইনবোর্ড হলো **routing table**।
   - ধাপ ২: Router packet-এর গন্তব্য IP address পড়ে, table থেকে পরের router বেছে নেয়।
   - ধাপ ৩: পরের router-ও একই কাজ করে, যতক্ষণ না packet পৌঁছায়। IP address দিয়ে চলা এই পুরো কাজ **Network layer**-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Physical layer 0 আর 1-কে signal বানায়। কোথায় যাচ্ছে, জানে না।
   - (b) Data Link layer-এ যা হয় তার নাম **switching**: MAC address দেখে একই network-এর ভেতরে frame পাঠানো।
   - (d) Transport layer data ঠিক program-এ পৌঁছায় port number দিয়ে। পথ নিয়ে ভাবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Routing → Layer 3, switching → Layer 2। এই জোড়া প্রায়ই গুলিয়ে দেওয়া হয়।
   - Data-র নাম নিচ থেকে: bit, frame, packet, segment।
   - Routing protocol: RIP, OSPF, EIGRP, BGP।
   - "Layer 3 switch" এমন switch, যা routing-ও করতে পারে।

   </blockquote>
   </details>

9. **Which layer is responsible for routing in OSI model?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) Network  
   (b) Transport  
   (c) Data Link  
   (d) Session

   answer: a — Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Network।** OSI model-এ packet কোন পথে যাবে, সেই সিদ্ধান্ত নেয় Network layer (Layer 3)।

   **আগে বেসিকটা বুঝি**

   **Routing** মানে পথ বাছাই। আপনার PC থেকে অন্য দেশের একটি server-এ যেতে packet-কে অনেকগুলো network পেরোতে হয়, আর যাওয়ার পথ থাকে একাধিক। প্রতিটি জোড়ার জায়গায় বসা **router** ঠিক করে, packet এরপর কোন দিকে যাবে।

   এ জন্য packet-এর গায়ে এমন ঠিকানা লাগে, যা সারা পথেই কাজে লাগে। সেটি **IP address**, আর Network layer-ই packet-এ উৎস ও গন্তব্যের IP address বসায়।

   **মনে রাখার সহজ উপায়**

   - নামেই উত্তর আছে: **network** থেকে **network**-এ নেওয়ার কাজ **Network** layer-এর।
   - OSI layer নিচ থেকে মনে রাখার বাক্য: "**P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way", মানে Physical, Data Link, Network, Transport, Session, Presentation, Application। N আছে তিন নম্বরে, তাই Layer 3।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Transport layer দুই প্রান্তের program-এর মধ্যে data ঠিকঠাক পৌঁছানো দেখে: port number, হারালে আবার পাঠানো, গতি নিয়ন্ত্রণ। মাঝের পথ সে বাছে না।
   - (c) Data Link layer শুধু সরাসরি যুক্ত দুটি device-এর মধ্যে frame পাঠায় MAC address দেখে, আর ওই link-এ error হলো কি না দেখে।
   - (d) Session layer দুই program-এর আলাপ (session) শুরু করে, চালায়, শেষ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Network layer-এর চার কাজ: IP addressing, routing, forwarding, দরকারে packet ভাঙা (fragmentation)।
   - **Routing** আর **forwarding** এক নয়। Routing হলো পথের তালিকা বানানো, forwarding হলো তালিকা দেখে packet-টি ঠিক দরজা দিয়ে বের করা।
   - Routing protocol-এর ধরন: RIP distance vector, OSPF link state, BGP বড় বড় প্রতিষ্ঠানের network-এর (autonomous system) মধ্যে।
   - Layer-এর device: Network → router, Data Link → switch, Physical → hub।

   </blockquote>
   </details>

10. **TCP দিয়ে কোনটি বোঝানো হয়?** *[BCIC Assistant Programmer 2022 CMPCT 61 (ET: BUET)]*  
   (ক) প্রোগ্রাম  
   (খ) প্রোটোকল  
   (গ) প্রোগ্রামিং  
   (ঘ) ফ্লোচার্ট

   answer: খ — প্রোটোকল  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Protocol।** TCP-র পুরো নাম Transmission Control **Protocol**, নামের শেষ শব্দটিই উত্তর।

   **আগে বেসিকটা বুঝি**

   **Protocol** মানে আগে থেকে ঠিক করা নিয়ম। Phone-এ আমরা আগে "হ্যালো" বলি, একজন বললে আরেকজন শোনে, শেষে বিদায় নিই। এসব নিয়ম দুজনেই জানে বলে কথা চলে।

   দুটি computer-এর কথা বলতেও এমন নিয়ম লাগে: কীভাবে শুরু হবে, data কেমন করে সাজানো থাকবে, ভুল হলে কী হবে, কীভাবে শেষ হবে। এমন একেকটি নিয়মের সেটই protocol।

   **মনে রাখার সহজ উপায়**

   TCP-র প্রতিটি অক্ষর কাজটা বলে দেয়:

   - **T**ransmission: data পাঠানো।
   - **C**ontrol: পাঠানোটা নিয়ন্ত্রণে রাখা। Data-র ক্রম ঠিক রাখে, পৌঁছাল কি না খোঁজ নেয়, হারালে আবার পাঠায়।
   - **P**rotocol: এই সব কাজের নিয়ম।

   নামের শেষে P থাকলে network-এ প্রায়ই সেটি Protocol: IP, UDP, HTTP, FTP, SMTP, DHCP।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) প্রোগ্রাম হলো computer-কে দেওয়া নির্দেশের সেট, মানে software। TCP নিয়ম মাত্র; operating system-এর ভেতরের program সেই নিয়ম মেনে চলে।
   - (গ) প্রোগ্রামিং হলো program লেখার কাজ।
   - (ঘ) ফ্লোচার্ট হলো কাজের ধাপগুলো ছবিতে আঁকা।

   **পরীক্ষার জন্য মনে রাখুন**

   | সংক্ষেপ | পুরো নাম |
   |---|---|
   | TCP | Transmission Control Protocol |
   | UDP | User Datagram Protocol |
   | IP | Internet Protocol |
   | HTTP | HyperText Transfer Protocol |
   | FTP | File Transfer Protocol |
   | SMTP | Simple Mail Transfer Protocol |

   - TCP কাজ করে Transport layer-এ। এটি connection-oriented (আগে সংযোগ করে) আর reliable (পৌঁছানো নিশ্চিত করে)।
   - UDP-ও Transport layer-এর, তবে সংযোগ ছাড়া পাঠায়, তাই হালকা ও দ্রুত।
   - TCP/IP হলো Internet-এর মূল protocol-গুচ্ছের নাম।

   </blockquote>
   </details>

11. **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 445], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) IP, ICMP  
   (খ) ARP, IP  
   (গ) TCP, IP  
   (ঘ) UDP, TCP

   answer: ঘ — UDP, TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) UDP, TCP।** এই একটি জোড়াতেই দুটি protocol-ই Transport layer-এর।

   **আগে বেসিকটা বুঝি**

   - **Protocol** মানে দুটি computer কথা বলার সময় যে নিয়ম মানে।
   - **OSI model** network-এর পুরো কাজকে 7টি **layer** বা স্তরে ভাগ করে। প্রতিটি layer একটি নির্দিষ্ট কাজ করে।
   - **Transport layer** হলো নিচ থেকে 4 নম্বর layer। এর কাজ এক computer-এর একটি **program** থেকে আরেক computer-এর ঠিক **program**-এ data পৌঁছানো।

   একটি computer-এ একসাথে browser, email, game সবই চলে। কোন data কোন program-এর, সেটা চেনা যায় **port number** দিয়ে। এই port number বসায় Transport layer।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি protocol কোন layer-এর, তা লিখি।

   | Protocol | Layer | কাজ |
   |---|---|---|
   | TCP | Transport (4) | নিশ্চিতভাবে, ঠিক ক্রমে data পৌঁছানো |
   | UDP | Transport (4) | দ্রুত পাঠানো, পৌঁছাল কি না দেখে না |
   | IP | Network (3) | ঠিকানা দিয়ে packet পাঠানো |
   | ICMP | Network (3) | সমস্যার খবর ও `ping` |
   | ARP | Network ও Data Link-এর মাঝামাঝি | IP address থেকে MAC address বের করা |

   - ধাপ ২: এমন জোড়া চাই যার **দুটিই** Transport layer-এ। সেটি UDP ও TCP।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) IP ও ICMP দুটিই Network layer-এর।
   - (খ) ARP ও IP-এর কোনোটিই Transport layer-এর নয়।
   - (গ) TCP ঠিক আছে, কিন্তু IP Network layer-এর। "TCP/IP" নামটি একসাথে শুনি বলে এখানে ভুল হয়। এটি পুরো protocol দলের নাম, এক layer-এর নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Transport: TCP, UDP, SCTP।
   - Network: IP, ICMP, IGMP।
   - Application: HTTP, FTP, SMTP, DNS, DHCP, Telnet, SNMP।
   - Data Link: Ethernet, PPP, HDLC।

   </blockquote>
   </details>

12. **Major function of a transport layer in the OSI model is to perform** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 934]*  
   (a) Peer to peer message encryption  
   (b) Node to node message delivery  
   (c) Transparent transfer of data between end users  
   (d) None of the above

   answer: c — Transparent transfer of data between end users  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Transparent transfer of data between end users।** Transport layer দুই প্রান্তের মধ্যে data এমনভাবে পৌঁছে দেয় যে মাঝের ঝামেলা কেউ টের পায় না।

   **আগে বেসিকটা বুঝি**

   - **End user** বলতে এখানে দুই প্রান্তকে বোঝায়: যে পাঠাচ্ছে আর যে পাচ্ছে। মাঝের router-গুলো end user নয়।
   - **Transparent** শব্দের সাধারণ অর্থ স্বচ্ছ। Network-এর ভাষায় এর মানে, কাজটা হয়ে যাচ্ছে, কিন্তু ভেতরে কী হচ্ছে তা ব্যবহারকারীকে জানতে হচ্ছে না।

   Courier-এর কথা ভাবুন। আপনি parcel জমা দেন, বন্ধু হাতে পায়। কোন গাড়িতে, কোন পথে গেল, তা আপনাদের জানতে হয় না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Application (যেমন browser) পুরো data Transport layer-কে দিয়ে দেয়।
   - ধাপ ২: Transport layer data-কে ছোট টুকরায় ভাগ করে। একটি টুকরার নাম **segment**। প্রতিটিতে নম্বর বসে।
   - ধাপ ৩: TCP হলে কোনো টুকরা হারালে আবার পাঠায়, আর receiver ধীর হলে পাঠানোর গতি কমায়।
   - ধাপ ৪: অন্য প্রান্তে টুকরাগুলো ঠিক ক্রমে জোড়া লেগে যায়। Application পুরো data ফেরত পায়, ভেতরের কাজ দেখে না।

   প্রান্ত থেকে প্রান্তে এই লুকানো কাজটাই "transparent transfer of data between end users"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Encryption মানে data এমনভাবে বদলানো যাতে অন্য কেউ পড়তে না পারে। OSI model-এ এটি Presentation layer-এর কাজ।
   - (b) Node to node মানে পাশাপাশি দুটি device-এর মধ্যে। এটি Data Link layer-এর কাজ।
   - (d) (c) সঠিক, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Layer | কোথা থেকে কোথায় পৌঁছায় |
   |---|---|
   | Data Link | node থেকে পাশের node |
   | Network | host থেকে host |
   | Transport | process থেকে process (end-to-end) |

   - Transport layer-এর কাজ: segmentation, port number, flow control, error control, congestion control।
   - এর data unit: TCP-তে **segment**, UDP-তে **datagram**।

   </blockquote>
   </details>

13. **In the diagram shown below. L1 is an Ethernet LAN and L2 is a Token-Ring LAN. An IP packet originates from sender S and traverses to R, as shown. The link within each ISP, and across two ISPs, are all point to point optical links. The initial value of TTL is 32. The maximum possible value of TTL field when R receives the datagram is-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 76 (ET: N/A)]*  
   a. 25  
   b. 24  
   c. 26  
   d. 28

   answer: c — 26  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 26।** প্রশ্নের ছবিতে পথে 5টি router আছে। প্রচলিত সমাধানে R-কেও ধরে মোট 6 বার TTL কমে, তাই 32 থেকে 26 হয়।

   **আগে বেসিকটা বুঝি**

   - **TTL (Time To Live)**: IP packet-এর গায়ে লেখা একটি সংখ্যা। এটি packet-এর "আয়ু"।
   - প্রতিটি **router** packet সামনে পাঠানোর আগে TTL থেকে 1 কমায়। TTL 0 হলে packet ফেলে দেয়। ফলে ভুল পথে পড়লেও কোনো packet চিরকাল ঘুরতে পারে না।
   - **Router** হলো দুটি আলাদা network জোড়া দেওয়ার device। এটি IP header পড়ে, তাই TTL বদলাতে পারে।
   - **LAN** (যেমন Ethernet, Token-Ring) এবং **point-to-point link** শুধু বহন করে। এরা IP header-এ হাত দেয় না, তাই TTL কমে না।

   **এবার প্রশ্নটা সমাধান করি**

   এটি GATE CSE 2014-এর প্রশ্ন। মূল প্রশ্নে একটি ছবি ছিল, এখানে সেটি ছাপা হয়নি। ওই ছবিতে S থেকে R পর্যন্ত সবচেয়ে ছোট পথে 5টি router।

   ![S থেকে পাঁচটি router পার হয়ে R; TTL 32 থেকে 31, 30, 29, 28, 27 হয়ে শেষে 26](images/computer-networks-ttl-five-routers-0305.svg)
   *মূল ছবির সরল রূপ। প্রতিটি ঘরের নিচের সংখ্যাটি দেখুন।*

   - ধাপ ১: S পাঠায় TTL = 32 দিয়ে।
   - ধাপ ২: 5টি router 5 বার কমায়: 32 − 5 = 27।
   - ধাপ ৩: প্রচলিত সমাধানে R-এর Network layer-ও 1 কমায়: 27 − 1 = **26**।

   "Maximum possible" বলা হয়েছে, কারণ সবচেয়ে কম router-এর পথে গেলেই TTL সবচেয়ে বেশি থাকে।

   **একটি কথা:** বাস্তবে TTL কমায় router, শেষ host নয়। সেই হিসাবে 27 হতো, কিন্তু 27 অপশনে নেই। GATE-এর উত্তর 26।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 25 হতে হলে 7 বার কমতে হতো।
   - (b) 24 হতে হলে 8 বার কমতে হতো।
   - (d) 28 মানে মাত্র 4 বার কমেছে, অথচ শুধু router-ই 5টি।

   **পরীক্ষার জন্য মনে রাখুন**

   - TTL 8 bit-এর field, তাই সর্বোচ্চ মান 255।
   - Router TTL কমায়; switch, hub, bridge কমায় না।
   - TTL শেষ হলে router packet ফেলে **ICMP Time Exceeded** খবর পাঠায়। `traceroute` এই খবর ব্যবহার করে পথ বের করে।
   - IPv6-এ একই field-এর নাম **Hop Limit**।

   </blockquote>
   </details>

14. **Assume that Source S and Destination D are connected through an intermediate router R. How many times a packet has to visit the network layer and data link layer during a transmission from S to D?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Network layer -4 times, Data link layer -4 times  
   b. Network layer -4 times, Data link layer -6 times  
   c. Network layer -2 times, Data link layer -4 times  
   d. Network layer -3 times, Data link layer -4 times

   answer: d — Network layer -3 times, Data link layer -4 times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Network layer -3 times, Data link layer -4 times।** Network layer লাগে S, R আর D-তে একবার করে; Data Link layer লাগে প্রতিটি link-এর দুই মাথায়।

   **আগে বেসিকটা বুঝি**

   - **S** পাঠায়, **D** পায়, মাঝে আছে একটি router **R**। তাই পথে link দুটি: S থেকে R, আর R থেকে D।
   - **Network layer** IP address দেখে ঠিক করে packet কোন দিকে যাবে।
   - **Data Link layer** একটি মাত্র link পার করায়। এটি packet-কে **frame**-এ ভরে, অন্য মাথায় frame খুলে packet বের করে।
   - Router কাজ করে Network layer পর্যন্ত। এর উপরের layer-এ packet ওঠে না।

   **এবার প্রশ্নটা সমাধান করি**

   ![S, R, D-এর Network ও Data Link layer; packet Network layer 3 বার আর Data Link layer 4 বার পার হয়](images/computer-networks-layer-visits-one-router-0306.svg)
   *নীল তীর ধরে চলুন আর নম্বরগুলো গুনুন।*

   - ধাপ ১: S-এ packet উপর থেকে নিচে নামে: Network 1 বার, Data Link 1 বার।
   - ধাপ ২: R-এ frame ঢোকে Data Link দিয়ে, Network layer পথ ঠিক করে, আবার Data Link দিয়ে বেরিয়ে যায়। তাই Network 1 বার, Data Link 2 বার।
   - ধাপ ৩: D-তে packet নিচ থেকে উপরে ওঠে: Data Link 1 বার, Network 1 বার।

   | | S | R | D | মোট |
   |---|---|---|---|---|
   | Network layer | 1 | 1 | 1 | **3** |
   | Data Link layer | 1 | 2 | 1 | **4** |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Network layer 4 বার হতে হলে দুটি router লাগত।
   - (b) 4 ও 6 হলো **দুটি** router থাকলে উত্তর। GATE 2013-তে সেই প্রশ্নই এসেছিল, তাই মুখস্থ করলে এখানে ভুল হয়।
   - (c) Network layer 2 বার ধরলে router-এর নিজের কাজটা বাদ পড়ে যায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - মাঝে router যদি $n$ টি হয়: Network layer = $n + 2$ বার, Data Link layer = $2n + 2$ বার।
   - যাচাই: $n = 1$ হলে 3 ও 4; $n = 2$ হলে 4 ও 6।
   - Transport layer লাগে শুধু দুই প্রান্তে (S ও D), router-এ নয়।
   - Hub Layer 1, switch Layer 2, router Layer 3 পর্যন্ত কাজ করে।

   </blockquote>
   </details>

15. **Open System Interconnection (OSI) model has ________ layer.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   A) 6  
   B) 5  
   C) 9  
   D) 7

   answer: D — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 7।** OSI model-এ মোট সাতটি layer।

   **আগে বেসিকটা বুঝি**

   এক computer থেকে আরেক computer-এ data পাঠাতে অনেক রকম কাজ লাগে: পথ খোঁজা, ভুল ধরা, তারে signal পাঠানো। সব একসাথে ভাবলে জট পাকায়। তাই কাজগুলো স্তরে স্তরে ভাগ করা হয়েছে। একটি স্তরের নাম **layer**।

   **OSI (Open Systems Interconnection) model** হলো এই ভাগের একটি আদর্শ নকশা। এটি বানিয়েছে **ISO** (International Organization for Standardization)। প্রতিটি layer নিজের কাজ করে, আর তার উপরের layer-কে সেবা দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   উপর থেকে নিচে গুনে দেখি:

   | নম্বর | Layer | সহজ ভাষায় কাজ | Data unit |
   |---|---|---|---|
   | 7 | Application | user-এর program-কে network-এর সেবা দেয় | Data |
   | 6 | Presentation | format বদল, encryption, compression | Data |
   | 5 | Session | আলাপ শুরু, চালানো, শেষ করা | Data |
   | 4 | Transport | এক program থেকে আরেক program-এ পৌঁছানো | Segment |
   | 3 | Network | IP address দেখে পথ ঠিক করা | Packet |
   | 2 | Data Link | পাশের device পর্যন্ত পাঠানো, ভুল ধরা | Frame |
   | 1 | Physical | তার বা বাতাসে signal পাঠানো | Bit |

   মোট **7**টি।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 6 layer-এর পরিচিত কোনো network model নেই।
   - (B) 5 layer দেখা যায় কিছু বইয়ে, TCP/IP model-কে ভেঙে শেখানোর সময়। সেটি OSI নয়।
   - (C) 9 layer-এর কোনো পরিচিত model নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - উপর থেকে নিচে মনে রাখার বাক্য: **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing।
   - OSI = **7** layer, TCP/IP = **4** layer (Application, Transport, Internet, Network Access)।
   - সবচেয়ে উপরে Application (7), সবচেয়ে নিচে Physical (1)।

   </blockquote>
   </details>

16. **Which layer of OSI determines the interface of the system with the user?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 218 (ET: N/A)]*  
   A) Network  
   B) Application  
   C) Data-link  
   D) Session

   answer: B — Application  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) Application।** User-এর সবচেয়ে কাছের layer এটি, তাই user-এর সাথে network-এর যোগাযোগ এখানেই হয়।

   **আগে বেসিকটা বুঝি**

   - **Interface** মানে দুই পক্ষের দেখা হওয়ার জায়গা। ATM machine-এর পর্দা যেমন আপনার আর bank-এর মাঝের interface।
   - **OSI model**-এর 7টি layer নিচ থেকে উপরে সাজানো। একদম নিচে তার আর signal, একদম উপরে user-এর program।

   তাই "user-এর সাথে interface" খুঁজতে হলে তাকাতে হবে সবচেয়ে উপরে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি browser-এ একটি website খুললেন। Browser নিজে data তারে পাঠায় না, সে **Application layer**-এর HTTP protocol-কে কাজ দেয়।
   - ধাপ ২: Email পাঠালে SMTP, file নামালে FTP কাজ করে। এগুলোও Application layer-এর।
   - ধাপ ৩: অর্থাৎ user-এর যেকোনো program network-এ ঢোকে এই layer দিয়েই। তাই উত্তর **Application**।

   একটু সাবধান: browser নিজে কিন্তু Application layer নয়। Browser হলো program, আর Application layer হলো সেই program-কে সেবা দেওয়ার স্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Network layer (3) IP address দেখে পথ ঠিক করে। User এর সাথে সরাসরি কাজ করে না।
   - (C) Data-link layer (2) পাশাপাশি দুটি device-এর মধ্যে frame পাঠায়।
   - (D) Session layer (5) দুটি program-এর আলাপ খোলে ও বন্ধ করে। এটি উপরের দিকে, কিন্তু সবার উপরে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - User-এর সবচেয়ে কাছে: **Application** (7)। তারের সবচেয়ে কাছে: **Physical** (1)।
   - Application layer-এর protocol ও port: HTTP 80, HTTPS 443, FTP 20/21, SMTP 25, DNS 53, Telnet 23, SSH 22।
   - Presentation (6) = format, encryption, compression। Session (5) = আলাপ নিয়ন্ত্রণ ও checkpoint।

   </blockquote>
   </details>

17. **________ Provides a connection oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) TCP  
   B) IP  
   C) UDP  
   D) None of these

   answer: A — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) TCP।** TCP আগে connection তৈরি করে, তারপর data পৌঁছানো নিশ্চিত করে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দুটি শব্দ আছে:

   - **Connection oriented**: data পাঠানোর আগে দুই পক্ষ যোগাযোগ পাকা করে নেয়। ফোন করার মতো: ওপাশে "hello" শুনে তবেই কথা শুরু।
   - **Reliable**: data পুরোটা পৌঁছাবে, ঠিক ক্রমে পৌঁছাবে, হারালে আবার পাঠানো হবে।

   উল্টোটা হলো **connectionless**: আগে কিছু না জানিয়েই পাঠিয়ে দেওয়া, অনেকটা সাধারণ চিঠি postbox-এ ফেলার মতো।

   **এবার প্রশ্নটা সমাধান করি**

   ![Client থেকে SYN, server থেকে SYN-ACK, আবার client থেকে ACK; তারপর connection তৈরি](images/computer-networks-tcp-handshake-0309.svg)
   *তিনটি তীর দেখুন। এই তিন ধাপের নাম three-way handshake।*

   - ধাপ ১: TCP তিনটি বার্তায় connection তৈরি করে: SYN, SYN-ACK, ACK। তাই এটি **connection oriented**।
   - ধাপ ২: TCP প্রতিটি byte-এর হিসাব রাখে **sequence number** দিয়ে। Receiver পেয়েছে জানায় **ACK** দিয়ে। ACK না এলে TCP আবার পাঠায়। তাই এটি **reliable**।
   - ধাপ ৩: দুটি শর্তই মেলে শুধু TCP-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) IP connectionless। সে packet পৌঁছানোর চেষ্টা করে, কিন্তু কোনো নিশ্চয়তা দেয় না।
   - (C) UDP-তে handshake নেই, ACK নেই, আবার পাঠানোও নেই।
   - (D) TCP মিলে যায়, তাই এটি হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | | TCP | UDP |
   |---|---|---|
   | Connection | আগে তৈরি করে | করে না |
   | Reliable | হ্যাঁ | না |
   | Header | 20 থেকে 60 byte | 8 byte |

   - Connection খোলে 3 ধাপে (SYN, SYN-ACK, ACK), বন্ধ হয় সাধারণত 4 ধাপে (FIN, ACK, FIN, ACK)।
   - TCP-তে আরও আছে flow control ও congestion control।

   </blockquote>
   </details>

18. **Congestion Control কোন layer-এ করা হয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 485], [BPSC Assistant Network Engineer 2019 NPU PreliAna 468]*  
   A) Physical  
   B) Data link  
   C) Network  
   D) Transport

   answer: D — Transport  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Transport।** Network-এ ভিড় হলে পাঠানোর গতি কমায় TCP, আর TCP হলো Transport layer-এর protocol।

   **আগে বেসিকটা বুঝি**

   - **Congestion** মানে network-এ যানজট। Router-এ যত packet আসছে, সে তত সামলাতে পারছে না। Packet লাইনে জমে, জায়গা শেষ হলে হারিয়ে যায়।
   - **Congestion control** মানে এই যানজট হলে বা হওয়ার আগে sender-এর পাঠানো কমানো।

   রাস্তায় জ্যাম দেখলে যেমন নতুন গাড়ি ছাড়া কমাতে হয়, ঠিক তেমন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: গতি কমাতে হবে sender-কে, কারণ data সে-ই ছাড়ে। দুই প্রান্তে বসে পাঠানোর হিসাব রাখে Transport layer-এর **TCP**।
   - ধাপ ২: TCP একটি সীমা রাখে, নাম **congestion window** (`cwnd`)। ACK পাওয়ার আগে এর বেশি data সে ছাড়ে না।
   - ধাপ ৩: Packet হারালে TCP ধরে নেয় যানজট হয়েছে, আর `cwnd` ছোট করে। অবস্থা ভালো হলে আবার ধীরে ধীরে বড় করে।

   তাই উত্তর **Transport**। যানজট ঘটে router-এ, তাই Network layer-ও কিছু সাহায্য করে (কিছু বইয়ে সেখানেও এর আলোচনা আছে)। কিন্তু sender-এর গতি নিয়ন্ত্রণ করে Transport layer, আর পরীক্ষার উত্তরও এটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Physical layer শুধু bit-কে signal বানিয়ে পাঠায়।
   - (B) Data link layer একটি link-এর দুই মাথার গতি মেলাতে পারে (flow control), পুরো network-এর ভিড় দেখে না।
   - (C) Network layer পথ ঠিক করে। ভিড় হলে packet ফেলে দেয়, কিন্তু sender-এর গতি ঠিক করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Flow control** = **receiver**-কে বাঁচায়। **Congestion control** = **network**-কে বাঁচায়।
   - TCP-র চারটি algorithm: slow start, congestion avoidance, fast retransmit, fast recovery।
   - Slow start-এ window দ্রুত বাড়ে (প্রতি round trip-এ প্রায় দ্বিগুণ), congestion avoidance-এ বাড়ে ধীরে ধীরে।
   - UDP-তে congestion control নেই।
   - Leaky bucket ও token bucket হলো traffic shaping-এর পদ্ধতি।

   </blockquote>
   </details>

19. **Which is not work of Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 483], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1046]*  
   A) Error control  
   B) Adding MAC address  
   C) Cabling  
   D) None

   answer: C — Cabling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Cabling।** তার টানা, connector লাগানো Physical layer-এর বিষয়, Data link layer-এর নয়।

   **আগে বেসিকটা বুঝি**

   OSI model-এর একদম নিচের দুটি layer পাশাপাশি থাকে বলে গুলিয়ে যায়:

   - **Physical layer (Layer 1)**: হাত দিয়ে ছোঁয়া যায় এমন জিনিস আর signal। যেমন cable, connector, voltage।
   - **Data link layer (Layer 2)**: ওই তারের উপর দিয়ে পাশের device পর্যন্ত data ঠিকভাবে পাঠানোর নিয়ম।

   রাস্তা বানানো আর রাস্তায় ঠিক বাড়িতে চিঠি দেওয়া যেমন আলাদা কাজ, এই দুটিও তেমন।

   **এবার প্রশ্নটা সমাধান করি**

   Data link layer একটি packet পেলে যা করে:

   - ধাপ ১: Packet-কে একটি খামে ভরে। এই খামের নাম **frame**।
   - ধাপ ২: Frame-এর সামনে প্রেরক ও প্রাপকের **MAC address** লেখে। MAC address হলো network card-এর নিজস্ব ঠিকানা। এটি অপশন B।
   - ধাপ ৩: Frame-এর শেষে একটি যাচাই-সংখ্যা (সাধারণত **CRC**) বসায়। Receiver সেটি মিলিয়ে ভুল ধরে। এটি অপশন A।

   তার লাগানোর কাজ এই তালিকায় কোথাও নেই। তাই "not work of Data link layer" হলো **Cabling**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Error control Data link layer-এরই কাজ (উপরের ধাপ ৩)।
   - (B) MAC address বসানোও এর কাজ (উপরের ধাপ ২)।
   - (D) "None" হতো যদি সবগুলোই Data link layer-এর কাজ হতো। Cabling তা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Physical (1) | Data link (2) |
   |---|---|---|
   | Data unit | bit | frame |
   | বিষয় | cable, connector, signal, bit rate | MAC address, framing, error ও flow control |
   | Device | hub, repeater | switch, bridge |

   - Data link layer-এর দুই ভাগ: **LLC** (Logical Link Control) ও **MAC** (Media Access Control)।
   - MAC address 48 bit, IPv4 address 32 bit।

   </blockquote>
   </details>

20. **In TCP/IP model, which one is not a valid layer?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 258 (ET: N/A)]*  
   A) Application Layer  
   B) Internet Layer  
   C) Transport Layer  
   D) Protocol Layer

   answer: D — Protocol Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Protocol Layer।** TCP/IP model-এ এই নামে কোনো layer নেই।

   **আগে বেসিকটা বুঝি**

   - **TCP/IP model**: Internet যে নকশায় চলে। এতে পুরো কাজ চারটি **layer** বা স্তরে ভাগ করা।
   - **Protocol**: যোগাযোগের নিয়ম, যেমন HTTP, TCP, IP।

   Protocol কোনো একটি layer-এর নাম নয়। **প্রতিটি** layer-এই নিজের protocol থাকে। এই কথাটা জানলেই উত্তর বেরিয়ে আসে।

   **এবার প্রশ্নটা সমাধান করি**

   TCP/IP-এর চারটি layer লিখে অপশনের সাথে মেলাই:

   | Layer | কাজ | এর protocol |
   |---|---|---|
   | Application | ব্যবহারকারীর program-কে সেবা দেওয়া | HTTP, FTP, SMTP, DNS |
   | Transport | program থেকে program-এ data | TCP, UDP |
   | Internet | IP address দিয়ে পথ খোঁজা | IP, ICMP |
   | Network Access (বা Link) | নিজের network-এর ভেতরে পাঠানো | Ethernet, Wi-Fi |

   তালিকায় Application, Internet, Transport তিনটিই আছে। **Protocol Layer** নেই, তাই এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Application Layer সবচেয়ে উপরের layer।
   - (B) Internet Layer IP address ও routing সামলায়। নাম শুনে অচেনা লাগলেও এটি আসল layer; OSI-তে এর নাম Network layer।
   - (C) Transport Layer-এ TCP ও UDP কাজ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - TCP/IP = **4** layer, OSI = **7** layer।
   - TCP/IP-এর Application = OSI-এর Application + Presentation + Session।
   - TCP/IP-এর Internet = OSI-এর Network।
   - TCP/IP-এর Network Access = OSI-এর Data Link + Physical।
   - যুক্তরাষ্ট্রের প্রতিরক্ষা বিভাগের (Department of Defense) উদ্যোগে তৈরি, তাই একে **DoD model**-ও বলে।

   </blockquote>
   </details>

21. **In TCP/IP model which one is not a valid layer?** *[Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 486], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   (a) Application Layer  
   (b) Internet Layer  
   (c) Transport Layer  
   (d) Physical Layer

   answer: d — Physical Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Physical Layer।** মূল TCP/IP model-এর চারটি layer-এর মধ্যে Physical নামে আলাদা কোনো layer নেই।

   **আগে বেসিকটা বুঝি**

   Network-এর কাজ স্তরে ভাগ করার দুটি পরিচিত নকশা আছে:

   - **OSI model**: 7টি layer। এতে **Physical** আর **Data Link** দুটি আলাদা layer।
   - **TCP/IP model**: 4টি layer। এতে নিচের ওই দুটি কাজ মিলে একটিই layer, নাম **Network Access** (বা **Link**)।

   **এবার প্রশ্নটা সমাধান করি**

   ![বামে OSI-র 7 layer, ডানে TCP/IP-র 4 layer, রং দিয়ে মিল দেখানো](images/computer-networks-osi-tcpip-layers-0084.svg)
   *নিচের দিকটা দেখুন: বামের Data Link ও Physical ডান পাশে এক হয়ে গেছে।*

   - ধাপ ১: TCP/IP-এর চার layer: Application, Transport, Internet, Network Access।
   - ধাপ ২: অপশনের সাথে মেলাই। Application, Internet, Transport তিনটিই আছে।
   - ধাপ ৩: Physical Layer OSI-র নাম, TCP/IP-এর চার নামের মধ্যে নেই। তাই উত্তর এটি।

   **একটি বিভ্রান্তি:** কিছু বই (যেমন Forouzan) পড়ানোর সুবিধার জন্য 5 layer-এর TCP/IP দেখায়: Physical, Data Link, Network, Transport, Application। সেখানে "Physical" আছে, কিন্তু "Internet" নামটি নেই। তাই কোনো কোনো guide-এ এই প্রশ্নের উত্তর (b) দেওয়া। RFC 1122-এর মূল চার layer-এ কিন্তু Internet আছে, Physical নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Application Layer TCP/IP-এর সবচেয়ে উপরের layer।
   - (b) Internet Layer-এ IP কাজ করে, TCP/IP-এর অন্যতম প্রধান layer।
   - (c) Transport Layer-এ TCP ও UDP কাজ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - TCP/IP-এর 4 layer: Application, Transport, Internet, Network Access।
   - TCP/IP-এর **Internet** = OSI-র **Network**।
   - TCP/IP-এর **Network Access** = OSI-র **Data Link + Physical**।
   - বইয়ের 5 layer: Application, Transport, Network, Data Link, Physical।

   </blockquote>
   </details>

22. **The end-to-end delivery of the entire message is the responsibility of the ________ layer.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Presentation

   answer: b — Transport  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Transport।** এক প্রান্তের program থেকে অন্য প্রান্তের program-এ পুরো message পৌঁছানোর দায়িত্ব Transport layer-এর।

   **আগে বেসিকটা বুঝি**

   - **Message**: আপনি যা পাঠাতে চান তার পুরোটা, যেমন একটি গোটা email।
   - **End-to-end**: একদম প্রথম প্রান্ত থেকে একদম শেষ প্রান্ত। মাঝের router-গুলো এর মধ্যে পড়ে না।

   বড় message একবারে যায় না। ছোট ছোট **packet** হয়ে যায়। তাই প্রশ্ন হলো: কে খেয়াল রাখে যে সব টুকরা মিলে **পুরো** message পৌঁছেছে?

   **এবার প্রশ্নটা সমাধান করি**

   ![তিন layer-এর পৌঁছানোর সীমা: Data Link পাশের node পর্যন্ত, Network host থেকে host, Transport process থেকে process](images/computer-networks-delivery-scopes-0314.svg)
   *নিচের বেগুনি তীরটি দেখুন: browser থেকে সোজা web server program পর্যন্ত।*

   - ধাপ ১: Sender-এর Transport layer message-কে টুকরা করে আর প্রতিটিতে নম্বর দেয়।
   - ধাপ ২: Network layer প্রতিটি packet আলাদাভাবে পৌঁছায়। কোনটা কোন message-এর অংশ, সে তা জানে না।
   - ধাপ ৩: Receiver-এর Transport layer (TCP) নম্বর মিলিয়ে দেখে, হারানোটা আবার চায়, তারপর জোড়া দিয়ে **port number** দেখে ঠিক program-এ দেয়।

   পুরো message-এর খোঁজ রাখে কেবল Transport layer।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Network layer host থেকে host-এ একেকটি packet নেয়, পুরো message-এর হিসাব রাখে না।
   - (c) Session layer আলাপ শুরু, চালানো আর শেষ করা দেখে।
   - (d) Presentation layer data-র format, encryption ও compression দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **node-to-node** (বা hop-to-hop) = Data Link, unit frame।
   - **host-to-host** (বা source-to-destination) = Network, unit packet।
   - **process-to-process**, **end-to-end**, **entire message** = Transport, unit segment।
   - Port number 16 bit, তাই 0 থেকে 65535।

   </blockquote>
   </details>

23. **Which one is a layer 3 (Network Layer) protocol?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 486], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) UDP  
   (b) DNS  
   (c) TCP  
   (d) IP

   answer: d — IP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) IP।** Layer 3-এর কাজ ঠিকানা দেখে এক network থেকে আরেক network-এ packet পাঠানো, আর সেই ঠিকানা দেয় IP।

   **আগে বেসিকটা বুঝি**

   OSI model-এ layer গোনা হয় **নিচ থেকে**: 1 Physical, 2 Data Link, 3 Network, 4 Transport, 5 Session, 6 Presentation, 7 Application।

   **Network layer**-এর প্রশ্ন একটাই: "এই packet কোন পথে গেলে ঠিক computer-এ পৌঁছাবে?" এজন্য লাগে:

   - প্রতিটি device-এর একটি ঠিকানা (**IP address**)
   - সেই ঠিকানা দেখে পথ বেছে দেওয়ার device (**router**)

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: IP (Internet Protocol) প্রতিটি packet-এর header-এ প্রেরক ও প্রাপকের IP address লেখে।
   - ধাপ ২: পথের router ওই ঠিকানা পড়ে packet সামনে পাঠায়।
   - ধাপ ৩: এটাই Network layer-এর কাজ। তাই Layer 3 protocol হলো **IP**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) UDP Layer 4 (Transport)। দ্রুত পাঠায়, পৌঁছাল কি না দেখে না।
   - (b) DNS Layer 7 (Application)। `google.com`-এর মতো নাম থেকে IP address বের করে। IP address নিয়ে কাজ করে বলে একে Layer 3 মনে হতে পারে।
   - (c) TCP Layer 4 (Transport)। নিশ্চিতভাবে data পৌঁছায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Layer | Protocol |
   |---|---|
   | 7 Application | HTTP, FTP, SMTP, DNS, DHCP, SNMP |
   | 4 Transport | TCP, UDP |
   | 3 Network | IP, ICMP, IGMP, IPsec |
   | 2 Data Link | Ethernet, PPP, HDLC |

   - IPv4 address 32 bit, IPv6 address 128 bit।
   - IP connectionless, আর পৌঁছানোর নিশ্চয়তা দেয় না (**best-effort**)। নিশ্চয়তা দেয় উপরের TCP।

   </blockquote>
   </details>

24. **Which of the following BEST explains the functions of OSI layer 4?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Connecting hosts on the same segment  
   b. Specifying signal timing and amplitude  
   c. Reliable delivery of packets  
   d. Routing packets across segments

   answer: c — Reliable delivery of packets  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Reliable delivery of packets।** OSI-র 4 নম্বর layer হলো Transport layer, আর data ঠিকঠাক পৌঁছানো নিশ্চিত করা এর প্রধান কাজ।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে নামের বদলে নম্বর দেওয়া। তাই আগে নম্বর থেকে নাম বের করতে হবে। গোনা শুরু হয় **নিচ থেকে**:

   - Layer 1 = Physical
   - Layer 2 = Data Link
   - Layer 3 = Network
   - **Layer 4 = Transport**

   **Reliable delivery** মানে data পুরোটা পৌঁছাবে, ঠিক ক্রমে পৌঁছাবে, হারালে আবার পাঠানো হবে।

   **এবার প্রশ্নটা সমাধান করি**

   চারটি অপশন আসলে চারটি আলাদা layer-এর কাজ:

   | অপশন | কাজের মূল শব্দ | Layer |
   |---|---|---|
   | a | same segment, মানে একই LAN-এর ভেতরে | 2 Data Link |
   | b | signal, timing | 1 Physical |
   | **c** | **reliable** | **4 Transport** |
   | d | routing | 3 Network |

   Layer 4-এর TCP প্রতিটি টুকরায় নম্বর দেয়। Receiver পেলে জানায়, একে বলে **acknowledgement** (ACK)। ACK না এলে TCP আবার পাঠায়। এভাবেই delivery হয় reliable।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) একই segment-এর host জোড়া দেয় switch, MAC address দেখে। এটি Layer 2।
   - (b) Signal-এর সময় আর উচ্চতা (amplitude) ঠিক করে Layer 1।
   - (d) এক segment থেকে আরেক segment-এ পথ দেখায় router, Layer 3-তে।

   **পরীক্ষার জন্য মনে রাখুন**

   - "signal, cable, voltage" দেখলে Layer 1; "MAC, frame, switch" দেখলে Layer 2; "IP, routing" দেখলে Layer 3; "port, reliable, end-to-end" দেখলে Layer 4।
   - Layer 4-এ সবাই reliable নয়: **TCP** reliable, **UDP** নয়।
   - Layer 4-এর data unit-এর নাম segment। অপশনে "packets" লেখা আছে সাধারণ অর্থে।

   </blockquote>
   </details>

25. **Which of the following transport protocols should be used to avoid retransmitting lost packets?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. UDP  
   b. TCP  
   c. ARP  
   d. IGMP

   answer: a — UDP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) UDP।** UDP হারানো packet আর পাঠায় না, তাই retransmission এড়াতে চাইলে এটিই নিতে হবে।

   **আগে বেসিকটা বুঝি**

   - **Retransmission** মানে হারিয়ে যাওয়া packet আবার পাঠানো।
   - **Transport protocol** দুটি বেশি চলে: **TCP** আর **UDP**।
   - TCP হারালে আবার পাঠায়। UDP একবার পাঠিয়েই কাজ শেষ করে।

   শুনতে মনে হয়, আবার পাঠানোই তো ভালো। কেউ এটা এড়াতে চাইবে কেন?

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ধরুন video call চলছে। আধা সেকেন্ড আগের একটু শব্দ হারিয়ে গেল।
   - ধাপ ২: সেটা এখন আবার পাঠালে লাভ নেই, কথা ততক্ষণে এগিয়ে গেছে। উল্টো অপেক্ষা করতে গিয়ে call আটকে যাবে।
   - ধাপ ৩: তাই এখানে হারানোটা বাদ দিয়ে এগিয়ে যাওয়া ভালো। UDP ঠিক তা-ই করে: handshake নেই, acknowledgement নেই, retransmission নেই।

   এজন্য voice call, live video আর online game-এ UDP-র ব্যবহার বেশি।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) TCP হারানো segment আবার পাঠায়। প্রশ্নে ঠিক এটাই এড়াতে বলা হয়েছে।
   - (c) ARP transport protocol নয়। এটি LAN-এ IP address থেকে MAC address বের করে।
   - (d) IGMP Network layer-এর। কোন device কোন multicast group-এ আছে, তার হিসাব রাখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - UDP header মাত্র **8 byte**: source port, destination port, length, checksum।
   - UDP ব্যবহার করে: DNS (53), DHCP (67/68), TFTP (69), SNMP (161/162), VoIP, online game।
   - TCP ব্যবহার করে: HTTP (80), HTTPS (443), FTP (20/21), SMTP (25), SSH (22), Telnet (23)।
   - "দ্রুত, হারালে সমস্যা নেই" মানে UDP; "একটি byte-ও হারানো যাবে না" মানে TCP।

   </blockquote>
   </details>

26. **In Which layer basic packet filtering firewall works of OSI model?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Layer 1  
   b. Layer 3  
   c. Layer 7  
   d. Layer 4

   answer: b — Layer 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Layer 3।** Basic packet filtering firewall মূলত IP address দেখে সিদ্ধান্ত নেয়, আর IP address থাকে Layer 3-তে।

   **আগে বেসিকটা বুঝি**

   - **Firewall**: network-এর দারোয়ান। নিয়ম মিলিয়ে কাউকে ঢুকতে দেয়, কাউকে আটকায়।
   - **Packet**: network দিয়ে যাওয়া data-র একটি টুকরা। এর সামনে থাকে **header**, মানে ঠিকানার অংশ। ভেতরে থাকে আসল data।
   - **Packet filtering**: শুধু header দেখে packet বাছা। ভেতরের data খোলা হয় না।

   দারোয়ান যেন শুধু খামের উপরের ঠিকানা পড়ে, চিঠি খোলে না।

   **এবার প্রশ্নটা সমাধান করি**

   ![Internet থেকে আসা packet-এর source IP, destination IP ও protocol/port দেখে firewall ঢুকতে দেয় বা ফেলে দেয়](images/computer-networks-packet-filter-0318.svg)
   *মাঝের ঘরে দেখুন firewall কী কী পরীক্ষা করে।*

   - ধাপ ১: Firewall দেখে packet কোন IP address থেকে এসেছে, কোথায় যাবে।
   - ধাপ ২: এই তথ্য থাকে IP header-এ, আর IP হলো **Network layer**-এর protocol।
   - ধাপ ৩: Network layer হলো **Layer 3**। তাই উত্তর এটি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Layer 1-এ শুধু bit আর signal থাকে। ঠিকানা নেই, তাই বাছার কিছু নেই।
   - (c) Layer 7-এ কাজ করে **application gateway** বা proxy firewall। সে ভেতরের data-ও পড়ে।
   - (d) Layer 4-এর port number-ও packet filter প্রায়ই দেখে, তাই কেউ কেউ "Layer 3 ও 4" বলে। কিন্তু একটি বেছে নিতে হলে basic packet filter-কে Layer 3 ধরা হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Firewall | Layer | কী দেখে |
   |---|---|---|
   | Packet filtering | 3 (Network) | IP address, protocol, port |
   | Circuit-level gateway | 5 (Session) | connection ঠিকভাবে তৈরি হয়েছে কি না |
   | Stateful inspection | 3 ও 4 | চলমান connection-এর অবস্থা |
   | Application gateway (proxy) | 7 | ভেতরের data |

   </blockquote>
   </details>

27. **Which of the following OSI layers handles the routing of data across segments?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Data Link

   answer: a — Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Network।** এক network থেকে আরেক network-এ পথ খুঁজে data পাঠানোর নামই routing, আর এটি Network layer-এর কাজ।

   **আগে বেসিকটা বুঝি**

   - **Segment** বলতে এখানে network-এর একটি আলাদা অংশ, যেমন অফিসের এক তলার LAN।
   - **Routing** মানে গন্তব্যে যাওয়ার পথ বেছে নেওয়া।
   - "**across** segments" মানে এক অংশ **পার হয়ে** আরেক অংশে যাওয়া।

   খেয়াল রাখুন, "segment" শব্দের আরেকটি অর্থ আছে: TCP-র data-র টুকরা। সেটা ভেবে অনেকে Transport দাগিয়ে দেন। এই প্রশ্নে segment মানে network-এর অংশ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একই segment-এর ভেতরে data যায় switch দিয়ে, **MAC address** দেখে। এটি Data Link layer।
   - ধাপ ২: অন্য segment-এ যেতে লাগে **router**।
   - ধাপ ৩: Router packet-এর গন্তব্য **IP address** পড়ে, নিজের **routing table** (কোন দিকে কোন network আছে তার তালিকা) দেখে, তারপর ঠিক দিকে পাঠায়।
   - ধাপ ৪: IP address আর router দুটিই **Network layer**-এর। তাই উত্তর এটি।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Transport layer দুই প্রান্তের program-এর মধ্যে data পৌঁছানো দেখে, পথ বাছে না।
   - (c) Session layer program-এর আলাপ শুরু ও শেষ করে।
   - (d) Data Link layer একই segment-এর **ভেতরে** পাঠায়, বাইরে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | একই segment-এ | এক segment থেকে আরেকটিতে |
   |---|---|---|
   | Layer | Data Link (2) | Network (3) |
   | Device | switch | router |
   | ঠিকানা | MAC address | IP address |

   - Router **broadcast domain** আলাদা করে, switch আলাদা করে **collision domain**।
   - Static routing = admin নিজে পথ লেখে; dynamic routing = RIP, OSPF, BGP পথ শেখে।

   </blockquote>
   </details>

28. **The ______ layer of the TCP/IP model is responsible for port binding.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 836]*  
   (a) Application  
   (b) Internet  
   (c) Transport  
   (d) Network

   answer: c — Transport  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Transport।** Port number নিয়ে কাজ করে Transport layer, তাই port binding-ও এর দায়িত্ব।

   **আগে বেসিকটা বুঝি**

   - **IP address** বলে দেয় data কোন computer-এ যাবে।
   - কিন্তু এক computer-এ অনেক program চলে। data কোন **program** পাবে? সেটা বলে **port number**।

   একটি বাড়ির ঠিকানা যেন IP address, আর ভেতরের flat নম্বর যেন port।

   - **Port binding**: একটি program-কে একটি port-এর সাথে জুড়ে দেওয়া। যেমন web server চালু হয়ে বলে, "port 80-তে যা আসবে, আমাকে দিও।"

   **এবার প্রশ্নটা সমাধান করি**

   ![Destination port 80 লেখা segment Transport layer-এ আসে, সেখান থেকে port 80-এর web server-এ যায়](images/computer-networks-port-binding-0320.svg)
   *সবুজ তীরটি দেখুন: port 80 দেখে data web server-এই গেল।*

   - ধাপ ১: একটি segment এলো, তাতে লেখা destination port 80।
   - ধাপ ২: Transport layer (TCP বা UDP) এই নম্বর পড়ে।
   - ধাপ ৩: Port 80-তে যে program জুড়ে আছে, তাকে data দেয়।

   Port number থাকে TCP ও UDP header-এ। দুটিই **Transport** layer-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Application layer-এর program port **ব্যবহার** করে, কিন্তু port দেখে data ভাগ করে Transport layer।
   - (b) Internet layer IP address দেখে, port নয়।
   - (d) Network layer OSI-র নাম; TCP/IP-এ এর জায়গায় আছে Internet layer। এটিও port দেখে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - IP address চেনায় **host**, port চেনায় **process**। দুটি মিলে **socket** address।
   - Port 16 bit: 0 থেকে 1023 well-known, 1024 থেকে 49151 registered, 49152 থেকে 65535 dynamic।
   - FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443।
   - অনেক program-এর data একসাথে পাঠানো = **multiplexing**; এসে ঠিক program-এ ভাগ করা = **demultiplexing**।

   </blockquote>
   </details>

29. **The ______ OSI layer establishes, manages and terminates logical connections between applications.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 837]*  
   (a) Transport  
   (b) Network  
   (c) Session  
   (d) Data link

   answer: c — Session  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Session।** দুটি application-এর আলাপ শুরু করা, চালু রাখা আর শেষ করা Session layer-এর কাজ।

   **আগে বেসিকটা বুঝি**

   - **Session** মানে দুটি program-এর মধ্যে একটি চলমান আলাপ। যেমন একটি video call, শুরু থেকে শেষ পর্যন্ত।
   - **Logical connection**: আসল তার নয়, দুটি program-এর মধ্যে ধরে নেওয়া একটি সংযোগ।
   - প্রশ্নের তিনটি শব্দ: **establish** = শুরু করা, **manage** = চালানো, **terminate** = শেষ করা।

   **এবার প্রশ্নটা সমাধান করি**

   একটি মিটিং-এর সভাপতির কথা ভাবুন। তিনি মিটিং শুরু করেন, কে কখন বলবে ঠিক করেন, শেষে মিটিং বন্ধ করেন। OSI-র 5 নম্বর layer **Session** ঠিক এই কাজ করে:

   - ধাপ ১: আলাপ **শুরু** করে।
   - ধাপ ২: আলাপ **চালায়**। কে এখন পাঠাবে তা ঠিক করাকে বলে **dialog control**।
   - ধাপ ৩: লম্বা পাঠানোর মাঝে মাঝে **checkpoint** বসায়। মাঝপথে সংযোগ কাটলে শুরু থেকে নয়, শেষ checkpoint থেকে আবার চলে।
   - ধাপ ৪: কাজ শেষে আলাপ **বন্ধ** করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Transport-এও connection হয় (TCP handshake), তাই এটি দাগাতে ইচ্ছা করে। কিন্তু সেটি data নির্ভরযোগ্যভাবে পৌঁছানোর জন্য। **Application-এর আলাপ** সামলানো OSI-তে Session-এর কাজ।
   - (b) Network layer IP address দেখে পথ ঠিক করে।
   - (d) Data link layer পাশাপাশি দুটি device-এর মধ্যে frame পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Session layer মনে রাখার শব্দ: **session, dialog control, synchronization, checkpoint**।
   - উদাহরণ হিসেবে বইয়ে আসে: RPC, NetBIOS।
   - Presentation layer (6): translation, encryption, compression।
   - TCP/IP model-এ আলাদা Session layer নেই। OSI-র 5, 6, 7 মিলে সেখানে একটিই Application layer।

   </blockquote>
   </details>

30. **UDP is a ______ protocol.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 843]*  
   (a) Connection-less  
   (b) Connection-oriented  
   (c) Application layer  
   (d) Network access layer

   answer: a — Connection-less  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Connection-less।** UDP কোনো connection তৈরি না করেই সরাসরি data পাঠিয়ে দেয়।

   **আগে বেসিকটা বুঝি**

   - **UDP** = User Datagram Protocol। এটি **Transport layer**-এর protocol, মানে এক program থেকে আরেক program-এ data নেয়।
   - **Connection-oriented**: আগে যোগাযোগ পাকা, তারপর data। যেমন ফোন call।
   - **Connection-less**: আগে কিছু না জানিয়ে সরাসরি পাঠানো। যেমন SMS: লিখলেন, পাঠিয়ে দিলেন, ওপাশে কেউ তৈরি আছে কি না দেখলেন না।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: TCP data পাঠানোর আগে তিনটি বার্তা চালাচালি করে (three-way handshake)। UDP-তে এই ধাপ **নেই**।
   - ধাপ ২: UDP প্রতিটি বার্তা আলাদাভাবে পাঠায়। একেকটি বার্তার নাম **datagram**।
   - ধাপ ৩: পৌঁছাল কি না, তার খবরও নেয় না।

   তাই UDP হলো **connection-less**। এতে সময় বাঁচে, কিন্তু datagram হারাতে পারে, বা আগেরটা পরে পৌঁছাতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Connection-oriented হলো TCP।
   - (c) Application layer-এর protocol হলো DNS, HTTP ইত্যাদি। DNS UDP-র **উপর** চলে, কিন্তু UDP নিজে Transport layer-এর।
   - (d) Network access layer সবচেয়ে নিচের layer, যেখানে Ethernet ও Wi-Fi কাজ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | UDP | TCP |
   |---|---|---|
   | Connection | নেই | আছে |
   | নিশ্চয়তা | নেই | আছে |
   | Flow ও congestion control | নেই | আছে |
   | Header | 8 byte | 20 থেকে 60 byte |
   | Data unit | datagram | segment |

   - UDP ব্যবহার করে DNS, DHCP, TFTP, SNMP, VoIP, online game।
   - UDP-র checksum IPv4-এ ঐচ্ছিক, IPv6-এ সাধারণত বাধ্যতামূলক।

   </blockquote>
   </details>

31. **OSI model Data Link Layer’s primary function:** *[49th Special BCS NPU PreliAna 688], [49th Special BCS (Computer Science) NPU PreliAna 840]*  
   (a) Packet routing  
   (b) Error detection & correction  
   (c) End-to-end communication  
   (d) Data encryption

   answer: b — Error detection & correction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Error detection & correction।** পাশের device-এ data ঠিকভাবে পৌঁছাল কি না, সেটা পরীক্ষা করা Data Link layer-এর কাজ।

   **আগে বেসিকটা বুঝি**

   - **Data Link layer** OSI-র 2 নম্বর layer। এটি **একটি link**-এর এক মাথা থেকে অন্য মাথায় data নেয়, যেমন PC থেকে switch।
   - তারে বা বাতাসে noise থাকে। তাতে 0 বদলে 1 হয়ে যেতে পারে।
   - **Error detection** = ভুল হয়েছে সেটা ধরা। **Error correction** = ভুল ঠিক করা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Sender data-কে **frame**-এ ভরে। Data থেকে হিসাব করে একটি যাচাই-সংখ্যা বের করে frame-এর শেষে লেখে। এর সবচেয়ে পরিচিত পদ্ধতি **CRC** (Cyclic Redundancy Check)।
   - ধাপ ২: Receiver একই হিসাব আবার করে।
   - ধাপ ৩: মিললে ভালো। না মিললে frame নষ্ট, তাই ফেলে দেয়। কোনো কোনো protocol আবার পাঠাতে বলে।

   চারটি অপশনের মধ্যে Data Link layer-এর কাজ কেবল এটিই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Packet routing, মানে পথ খোঁজা, Network layer-এর (3) কাজ।
   - (c) End-to-end communication Transport layer-এর (4) কাজ। Data Link শুধু পাশের device পর্যন্ত দেখে।
   - (d) Data encryption Presentation layer-এর (6) কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Data Link layer-এর কাজ: framing, MAC addressing, error control, flow control, access control।
   - ভুল **ধরার** পদ্ধতি: parity check, checksum, CRC। ভুল **ঠিক করার** পদ্ধতি: Hamming code।
   - আবার পাঠানোর পদ্ধতি (ARQ): Stop-and-Wait, Go-Back-N, Selective Repeat।
   - একই মাধ্যম ভাগ করে ব্যবহার: CSMA/CD (Ethernet), CSMA/CA (Wi-Fi), token passing।
   - Ethernet ভুল frame শুধু ফেলে দেয়, নিজে আবার পাঠায় না।

   </blockquote>
   </details>

32. **If the link LED on an Ethernet port is off, which layer should be checked first?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Transport layer  
   B. Data link layer  
   C. Network layer  
   D. Physical layer

   answer: D — Physical layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) Physical layer।** Link LED নেভা মানে port-এ signal-ই আসছে না, আর cable ও signal হলো Physical layer-এর বিষয়।

   **আগে বেসিকটা বুঝি**

   - **Ethernet port**: যে খোপে LAN cable লাগে।
   - **Link LED**: port-এর পাশের ছোট বাতি। দুই মাথার device একে অন্যের signal পেলে এটি জ্বলে।
   - **OSI model**-এ প্রতিটি layer তার নিচেরটির উপর দাঁড়িয়ে থাকে। সবচেয়ে নিচে **Physical layer**: cable, connector, signal।

   ঘরের বাতি না জ্বললে আপনি আগে দেখেন plug লাগানো আছে কি না। এখানেও একই বুদ্ধি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: LED নেভা, তাই দুই device-এর মধ্যে সংযোগই হয়নি।
   - ধাপ ২: সংযোগ না থাকলে frame, IP address বা port number দেখার মানে নেই, কারণ কোনো data-ই যাচ্ছে না।
   - ধাপ ৩: তাই শুরু করতে হবে একদম নিচ থেকে, **Physical layer**-এ। নিচ থেকে উপরে খোঁজার এই নিয়মের নাম **bottom-up** troubleshooting।

   যা যা দেখবেন: cable দুই মাথায় ঠিকমতো লাগানো কি না, অন্য একটি ভালো cable বা port-এ চলে কি না, switch-এ power আছে কি না, network card চালু কি না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Transport layer-এ TCP/UDP ও port number। Link চালু হওয়ার পরের কথা।
   - (B) Data link layer দেখবেন যখন LED জ্বলছে, তবু frame যাচ্ছে না (যেমন ভুল VLAN)।
   - (C) Network layer দেখবেন যখন link ঠিক, কিন্তু অন্য network-এ `ping` যাচ্ছে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | লক্ষণ | আগে দেখুন |
   |---|---|
   | Link LED নেভা | Physical (1) |
   | LED জ্বলে, একই LAN-এ যোগাযোগ নেই | Data link (2) |
   | LAN চলে, বাইরের network-এ যায় না | Network (3): IP, gateway |
   | IP দিয়ে `ping` হয়, নাম দিয়ে হয় না | DNS |

   - Linux-এ `ip link` লিখলে `NO-CARRIER` দেখালে physical link নেই।
   - খোঁজার তিন নিয়ম: bottom-up, top-down, divide-and-conquer।
   - Layer 1 device: hub, repeater। Layer 2: switch, bridge। Layer 3: router।

   </blockquote>
   </details>

33. **What is the purpose of flow control?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) To ensure the data in retransmitted if an acknowledgement is not received  
   B) To assignable segments in the correct order at the destination device  
   C) To provide a means for the receiver to govern the amount of data sent by the sender  
   D) To regulate the size of each segment

   answer: C — To provide a means for the receiver to govern the amount of data sent by the sender  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) To provide a means for the receiver to govern the amount of data sent by the sender।** Receiver যতটুকু নিতে পারে, sender-কে ততটুকুই পাঠাতে দেওয়াই flow control।

   **আগে বেসিকটা বুঝি**

   - **Sender** পাঠায়, **receiver** পায়।
   - Receiver এসে পৌঁছানো data প্রথমে রাখে **buffer**-এ। Buffer হলো অল্প জায়গার একটি অস্থায়ী memory।
   - Sender খুব দ্রুত পাঠালে buffer ভরে যায়, আর নতুন data রাখার জায়গা না পেয়ে হারিয়ে যায়।

   গ্লাসে পানি ঢালার মতো: যে গ্লাস ধরে আছে, সে "থামুন" বলতে পারলে পানি উপচে পড়ে না।

   **এবার প্রশ্নটা সমাধান করি**

   TCP-তে receiver প্রতিটি ACK-এর সাথে একটি সংখ্যা পাঠায়, নাম **window**। এর মানে "এখন আর এত byte নিতে পারব"।

   ![Receiver window 3000, 0 ও 2000 জানায়; sender সেই অনুযায়ী 3000 byte পাঠায়, থামে, আবার 2000 byte পাঠায়](images/computer-networks-flow-control-window-0325.svg)
   *উপর থেকে নিচে পড়ুন। লাল তীরে receiver থামতে বলছে।*

   - ধাপ ১: Receiver বলে window = 3000, sender 3000 byte পাঠায়।
   - ধাপ ২: Buffer ভরে গেলে window = 0, sender থামে।
   - ধাপ ৩: জায়গা খালি হলে window = 2000, sender আবার পাঠায়।

   নিয়ন্ত্রণটা পুরোপুরি **receiver**-এর হাতে। অপশন C ঠিক এ কথাই বলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) ACK না এলে আবার পাঠানো হলো **error control** বা retransmission। (ছাপার ভুল: "data in" হবে "data is"।)
   - (B) Segment ঠিক ক্রমে সাজানো হলো **sequencing**। (ছাপায় "assignable" আছে, হবে "assemble"।)
   - (D) Segment-এর size ঠিক হয় **MSS** (Maximum Segment Size) দিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Flow control** = receiver-কে বাঁচানো। **Congestion control** = network-কে বাঁচানো।
   - TCP-র পদ্ধতি: **sliding window**।
   - Flow control আছে Transport layer-এ এবং Data Link layer-এও (Stop-and-Wait, Go-Back-N, Selective Repeat)।

   </blockquote>
   </details>

## Wireless & Mobile Communication (30)

1. **____ is the modulation technique used in the GSM system.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) MSK  
   (b) FSK  
   (c) ASK  
   (d) GMSK

   answer: d — GMSK  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) GMSK।** GSM-এ 0 আর 1 বাতাসে পাঠানো হয় GMSK পদ্ধতিতে।

   **আগে বেসিকটা বুঝি**

   - **GSM** (Global System for Mobile Communications): 2G mobile ফোনের ব্যবস্থা।
   - **Carrier**: একটি নিয়মিত radio wave, যার পিঠে চড়ে data যায়।
   - **Modulation**: 0 আর 1 অনুযায়ী carrier-এর কিছু একটা বদলানো।
   - **FSK**: 0 আর 1-এর জন্য আলাদা **frequency**।

   **এবার প্রশ্নটা সমাধান করি**

   নামটা ভেঙে দেখলে পুরো গল্প পাওয়া যায়: **G + MSK**।

   - ধাপ ১: **MSK** (Minimum Shift Keying) হলো এক ধরনের FSK, যেখানে wave হঠাৎ লাফ দেয় না, মসৃণভাবে বদলায়।
   - ধাপ ২: **G** মানে **Gaussian** filter। Data-কে আগে এই filter দিয়ে চালালে 0 থেকে 1-এ যাওয়ার কোণগুলো আরও গোল হয়।
   - ধাপ ৩: মসৃণ signal কম জায়গা (bandwidth) নেয়, তাই পাশের channel-এ কম ঢোকে। GSM-এর channel মাত্র 200 kHz চওড়া, তাই এটি জরুরি।
   - ধাপ ৪: GMSK-তে wave-এর উচ্চতা সমান থাকে। এতে কম battery খরচের amplifier ব্যবহার করা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) MSK হলো GMSK-র ভিত্তি, কিন্তু Gaussian filter ছাড়া। GSM-এ filter-সহটাই চলে।
   - (b) সাধারণ FSK বেশি bandwidth নেয়।
   - (c) ASK-তে wave-এর উচ্চতা বদলায়। Noise উচ্চতাই নষ্ট করে, তাই ভুল বেশি হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ব্যবস্থা | Modulation বা access |
   |---|---|
   | GSM (2G) | GMSK; FDMA + TDMA |
   | EDGE | 8-PSK |
   | UMTS (3G) | WCDMA |
   | LTE (4G) | OFDMA (downlink), SC-FDMA (uplink) |
   | Bluetooth | GFSK (মূল রূপ) |

   - GSM: channel 200 kHz, প্রতি channel-এ 8টি time slot, প্রধান band 900 ও 1800 MHz।

   </blockquote>
   </details>

2. **____ is the mostly used multiple access technique in WLAN. 41.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 859]*  
   (a) OFDMA  
   (b) TDMA  
   (c) CDMA  
   (d) TDMA + CDMA

   answer: a — OFDMA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) OFDMA।** চারটি অপশনের মধ্যে WLAN-এ, মানে Wi-Fi-তে, ব্যবহার হয় শুধু OFDMA (Wi-Fi 6 থেকে)।

   **আগে বেসিকটা বুঝি**

   - **WLAN** = Wireless LAN। সবচেয়ে পরিচিত রূপ Wi-Fi।
   - **Multiple access**: অনেক user একই বাতাস বা channel কীভাবে ভাগ করে নেবে, তার নিয়ম।

   ভাগ করার কয়েকটি উপায়:

   - **TDMA**: **সময়** ভাগ। একেকজন একেক সময়ে পাঠায়।
   - **CDMA**: সবাই একসাথে পাঠায়, আলাদা **code** দিয়ে চেনা যায়।
   - **OFDMA**: channel-কে অনেক সরু frequency-তে (**subcarrier**) ভেঙে একেক user-কে একেক ভাগ দেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   ![OFDM-এ এক সময়ে এক user পুরো channel নেয়; OFDMA-তে এক সময়ে চার user channel ভাগ করে নেয়](images/computer-networks-ofdm-vs-ofdma-0327.svg)
   *যেকোনো একটি খাড়া column দেখুন। ডান পাশে একই সময়ে চারজনই পাঠাচ্ছে।*

   - ধাপ ১: পুরোনো Wi-Fi (802.11a/g/n/ac) OFDM ব্যবহার করে। এক সময়ে একজন পুরো channel নেয়।
   - ধাপ ২: **Wi-Fi 6 (802.11ax)** আনল OFDMA। একই সময়ে কয়েকজন channel-এর আলাদা ভাগে পাঠায়, তাই ভিড়ে অপেক্ষা কমে। একেকটি ভাগের নাম **resource unit**।

   **একটু সাবধান:** Wi-Fi-র সবচেয়ে প্রচলিত access পদ্ধতি আসলে **CSMA/CA**, মানে আগে শোনা, channel ফাঁকা হলে পাঠানো। সেটি অপশনে নেই, তাই এখানে OFDMA-ই সেরা উত্তর। (প্রশ্নের শেষের "41." ছাপার ভুল।)

   **বাকি অপশনগুলো কেন ভুল**

   - (b) TDMA চলে GSM (2G)-এ।
   - (c) CDMA চলে 3G mobile-এ।
   - (d) TDMA + CDMA একসাথে কোনো Wi-Fi standard-এর পদ্ধতি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - অপশনে CSMA/CA থাকলে WLAN-এর জন্য সেটিই উত্তর। Ethernet-এ CSMA/CD।
   - FDMA = frequency (1G), TDMA = সময় (2G), CDMA = code (3G), OFDMA = subcarrier (4G, Wi-Fi 6)।

   </blockquote>
   </details>

3. **Identify wrong one w.r.t. IEEE standards.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 857]*  
   (a) 802.5  
   (b) 802.11  
   (c) 802.16  
   (d) 802.15.4

   answer: a — 802.5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 802.5।** বাকি তিনটি wireless standard, শুধু 802.5 তারের network-এর standard।

   **আগে বেসিকটা বুঝি**

   - **IEEE** প্রকৌশলীদের একটি আন্তর্জাতিক সংস্থা। এরা network-এর নিয়ম (**standard**) বানায়, যাতে এক কোম্পানির device আরেক কোম্পানির সাথে চলে।
   - **IEEE 802** হলো LAN ও কাছাকাছি ধরনের network-এর standard পরিবার। পরের সংখ্যাটি বলে কোন ধরনের network।

   প্রশ্নে "wrong one" মানে **দলের বাইরেরটি** খুঁজতে হবে। চারটি নম্বরই আসল standard, কোনোটি বানানো নয়।

   **এবার প্রশ্নটা সমাধান করি**

   | Standard | নাম | মাধ্যম |
   |---|---|---|
   | 802.11 | Wi-Fi (Wireless LAN) | বাতাস |
   | 802.16 | WiMAX (শহরজুড়ে wireless) | বাতাস |
   | 802.15.4 | ZigBee-র ভিত্তি (কম power-এর ছোট network) | বাতাস |
   | **802.5** | **Token Ring** | **তার** |

   **Token Ring** পুরোনো ধরনের LAN। এতে computer-গুলো গোল হয়ে যুক্ত থাকে, আর **token** নামের একটি বিশেষ frame ঘোরে। যার হাতে token, শুধু সে-ই পাঠাতে পারে।

   তিনটি wireless, একটি তারের। তাই আলাদাটি **802.5**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 802.11 wireless, তাই দলের ভেতরেই আছে।
   - (c) 802.16-ও wireless।
   - (d) 802.15.4-ও wireless।

   **পরীক্ষার জন্য মনে রাখুন**

   | নম্বর | কী |
   |---|---|
   | 802.1 | bridging, VLAN (802.1Q) |
   | 802.2 | LLC |
   | 802.3 | Ethernet |
   | 802.4 | Token Bus |
   | 802.5 | Token Ring |
   | 802.11 | Wi-Fi |
   | 802.15.1 | Bluetooth |
   | 802.15.4 | ZigBee |
   | 802.16 | WiMAX |

   - 802.2, 802.4 ও 802.5-এর কাজের দল এখন বন্ধ।

   </blockquote>
   </details>

4. **Frequency range of the VHF band is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) 3-30 MHz  
   (b) 30-300 MHz  
   (c) 300 MHz – 3 GHz  
   (d) 3 GHz – 30 GHz

   answer: b — 30-300 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 30-300 MHz।** VHF, মানে Very High Frequency band, 30 MHz থেকে 300 MHz পর্যন্ত।

   **আগে বেসিকটা বুঝি**

   - **Frequency**: radio wave এক সেকেন্ডে কতবার ওঠানামা করে। একক Hz। 1 MHz = সেকেন্ডে 10 লাখ বার।
   - **Band**: কাছাকাছি frequency-র একটি দল, যার আলাদা নাম আছে।

   Radio band-গুলোর নিয়ম খুব সহজ: প্রতিটি band শুরু হয় **3** দিয়ে, আর পরেরটি আগেরটির **10 গুণ**।

   **এবার প্রশ্নটা সমাধান করি**

   HF থেকে শুরু করে 10 দিয়ে গুণ করতে থাকি:

   | Band | পুরো নাম | সীমা | ব্যবহার |
   |---|---|---|---|
   | HF | High Frequency | 3 থেকে 30 MHz | shortwave radio |
   | **VHF** | **Very High Frequency** | **30 থেকে 300 MHz** | FM radio, TV, বিমানের radio |
   | UHF | Ultra High Frequency | 300 MHz থেকে 3 GHz | mobile, Wi-Fi, Bluetooth |
   | SHF | Super High Frequency | 3 থেকে 30 GHz | satellite, microwave link |

   মনে রাখার একটি খুঁটি: **FM radio** চলে 88 থেকে 108 MHz-এ। এটি 30 আর 300-এর মাঝে, তাই FM মানেই VHF।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3-30 MHz হলো HF।
   - (c) 300 MHz – 3 GHz হলো UHF।
   - (d) 3 GHz – 30 GHz হলো SHF।

   **পরীক্ষার জন্য মনে রাখুন**

   - ক্রম: LF, MF, HF, VHF, UHF, SHF, EHF। প্রতি ধাপে 10 গুণ।
   - LF = 30 থেকে 300 kHz, MF = 300 kHz থেকে 3 MHz (AM radio), EHF = 30 থেকে 300 GHz।
   - Wavelength (ঢেউয়ের দৈর্ঘ্য, m) = 300 ÷ frequency (MHz)। VHF-এ 300 ÷ 30 = 10 m থেকে 300 ÷ 300 = 1 m।
   - VHF ও তার উপরের wave মূলত সোজা পথে চলে (**line of sight**)।

   </blockquote>
   </details>

5. **Bluetooth is a type of radio wave information transmission system that is good for about-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 908], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 512 (ET: ANZA)]*  
   (a) 30 feet  
   (b) 30 yards  
   (c) 30 miles  
   (d) 300 miles

   answer: a — 30 feet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 30 feet।** সাধারণ Bluetooth device প্রায় 10 মিটার পর্যন্ত কাজ করে, যা প্রায় 30 feet।

   **আগে বেসিকটা বুঝি**

   **Bluetooth** হলো কাছাকাছি থাকা device-কে তার ছাড়া জোড়ার ব্যবস্থা, যেমন ফোন আর earphone। এটি radio wave ব্যবহার করে। Battery বাঁচাতে signal ইচ্ছা করেই দুর্বল রাখা হয়, তাই দূরত্বও কম।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ফোন, earphone-এর মতো device-এ Bluetooth-এর সাধারণ দূরত্ব প্রায় **10 m**।
   - ধাপ ২: অপশন দেওয়া feet-এ। 1 m = প্রায় 3.28 feet।
   - ধাপ ৩: 10 × 3.28 = 32.8, অর্থাৎ প্রায় **30 feet**।

   একটি মাঝারি ঘরের এক মাথা থেকে আরেক মাথা ভাবলেই দূরত্বটা মনে থাকবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 30 yards = 90 feet, প্রায় 27 m। সংখ্যা একই দেখে তাড়াহুড়ায় ভুল হয়, একক খেয়াল করুন।
   - (c) 30 miles প্রায় 48 km। এত দূরে Bluetooth যায় না।
   - (d) 300 miles প্রায় 480 km। এটি আরও অসম্ভব।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bluetooth: **IEEE 802.15.1**, **2.4 GHz** ISM band, network-এর ধরন **PAN**।
   - দূরত্ব: Class 1 প্রায় 100 m, **Class 2 প্রায় 10 m** (বেশির ভাগ ফোন), Class 3 প্রায় 1 m।
   - **Piconet** = 1টি master + সর্বোচ্চ 7টি active slave। কয়েকটি piconet জুড়লে **scatternet**।
   - নাম এসেছে ডেনমার্কের রাজা **Harald Bluetooth**-এর নাম থেকে।
   - নতুন Bluetooth 5 আরও দূরে যেতে পারে, তবে পরীক্ষার প্রচলিত উত্তর 10 m বা 30 feet।

   </blockquote>
   </details>

6. **LTE এর পূর্ণ নাম কি?** *[BTRC Assistant Director (Technical) 2022 CMPCT 64 (ET: MIST)]*  
   উত্তর: Long Term Evolution

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Long Term Evolution।** LTE হলো mobile internet-এর সেই প্রযুক্তি, যাকে আমরা সাধারণত 4G বলি।

   **আগে বেসিকটা বুঝি**

   Mobile network ধাপে ধাপে উন্নত হয়েছে। প্রতিটি বড় ধাপকে বলে **generation**, সংক্ষেপে G:

   - 2G: কথা বলা আর SMS
   - 3G: মোটামুটি গতির internet
   - 4G: দ্রুত internet, ভালো মানের video

   LTE বানিয়েছে **3GPP** (3rd Generation Partnership Project)। এটি mobile প্রযুক্তির standard তৈরির একটি জোট।

   **মনে রাখার সহজ উপায়**

   নামের তিনটি শব্দই গল্পটা বলে:

   - **Long Term** = দীর্ঘ মেয়াদের
   - **Evolution** = ধাপে ধাপে উন্নতি

   অর্থাৎ 3G-কে দীর্ঘ মেয়াদে এগিয়ে নেওয়ার পরিকল্পনা। পুরোনো 2G/3G-তে কথার জন্য আলাদা line বাঁধা থাকত (circuit switching)। LTE-তে কথা, video, data সবই **packet** হয়ে যায়।

   একটি মজার তথ্য: প্রথম LTE 4G-র সব শর্ত পূরণ করেনি। পুরোপুরি পূরণ করে **LTE-Advanced**। পরে ITU সাধারণ LTE-কেও 4G বলার অনুমতি দেয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Generation | প্রযুক্তি | পূর্ণরূপ |
   |---|---|---|
   | 2G | GSM | Global System for Mobile Communications |
   | 2.5G | GPRS | General Packet Radio Service |
   | 2.75G | EDGE | Enhanced Data rates for GSM Evolution |
   | 3G | UMTS | Universal Mobile Telecommunications System |
   | 3.5G | HSPA | High Speed Packet Access |
   | 4G | LTE | Long Term Evolution |
   | 5G | NR | New Radio |

   - LTE-র downlink (tower থেকে ফোন) **OFDMA**, uplink (ফোন থেকে tower) **SC-FDMA**।
   - **VoLTE** = Voice over LTE, মানে LTE দিয়ে কথা বলা।
   - **MIMO** = Multiple Input Multiple Output, একসাথে কয়েকটি antenna ব্যবহার।

   </blockquote>
   </details>

7. **নিচের networking technology গুলোর মধ্যে কোনটি সাধারণত সবচেয়ে কম দূরত্বে (বা সবচেয়ে কাছাকাছি) তথ্য প্রেরণের জন্য ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 61 (ET: BUET)]*  
   a) Wimax  
   b) GSM  
   c) WiFi  
   d) Bluetooth

   answer: d — Bluetooth  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Bluetooth।** চারটির মধ্যে Bluetooth-এর দূরত্ব সবচেয়ে কম, সাধারণত প্রায় 10 মিটার।

   **আগে বেসিকটা বুঝি**

   চারটিই **wireless**, মানে তার ছাড়া radio wave দিয়ে চলে। কিন্তু একেকটি একেক মাপের জায়গার জন্য বানানো:

   - **Bluetooth**: একজন মানুষের হাতের কাছের device (ফোন, earphone, mouse)
   - **WiFi**: একটি বাসা বা অফিস
   - **GSM**: mobile ফোনের 2G ব্যবস্থা; একটি tower-এর এলাকাকে বলে **cell**
   - **Wimax**: একটি শহর

   **এবার প্রশ্নটা সমাধান করি**

   ![Bluetooth প্রায় 10 m, Wi-Fi কয়েক দশ m, GSM cell সর্বোচ্চ প্রায় 35 km, WiMAX সর্বোচ্চ প্রায় 50 km](images/computer-networks-wireless-range-0332.svg)
   *সবচেয়ে ছোট সবুজ বারটি Bluetooth-এর।*

   - ধাপ ১: Wimax ও GSM-এর দূরত্ব **কিলোমিটারে**। এ দুটি বাদ।
   - ধাপ ২: বাকি WiFi ও Bluetooth। WiFi ঘরের ভেতরে প্রায় 20 m, খোলা জায়গায় আরও বেশি যায়।
   - ধাপ ৩: Bluetooth সাধারণত প্রায় 10 m। তাই সবচেয়ে কম **Bluetooth**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Wimax সবচেয়ে দূরে যায়, আদর্শ অবস্থায় প্রায় 50 km পর্যন্ত।
   - (b) GSM-এর একটি cell কয়েক শ মিটার থেকে প্রায় 35 km পর্যন্ত হতে পারে।
   - (c) WiFi কম দূরত্বের, তবে Bluetooth-এর চেয়ে বেশি।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রযুক্তি | Standard | Network-এর ধরন |
   |---|---|---|
   | Bluetooth | IEEE 802.15.1 | PAN |
   | WiFi | IEEE 802.11 | LAN |
   | Wimax | IEEE 802.16 | MAN |
   | GSM | 3GPP | WAN (cellular) |

   - কম থেকে বেশি: NFC (কয়েক cm), Bluetooth, WiFi, WiMAX।
   - অপশনে **NFC** থাকলে সেটিই হবে সবচেয়ে কম দূরত্বের।

   </blockquote>
   </details>

8. **VSAT বলতে বুঝায়?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)]*  
   (ক) Virtual Small Aperture Satellite  
   (খ) Very Small Aperture Terminal  
   (গ) Very Small Application Terminal  
   (ঘ) Vertical Satellite  
   **Ans: খ**

   answer: খ — Very Small Aperture Terminal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) Very Small Aperture Terminal।** VSAT হলো ছোট dish antenna-র একটি ground station, যা satellite দিয়ে data পাঠায় ও পায়।

   **আগে বেসিকটা বুঝি**

   পূর্ণরূপের প্রতিটি শব্দের মানে আছে:

   - **Very Small**: খুব ছোট
   - **Aperture**: antenna-র মুখ, মানে dish-টা কত চওড়া
   - **Terminal**: শেষ প্রান্তের station, যা মাটিতে থাকে

   তাই VSAT মানে "খুব ছোট মুখের dish-ওয়ালা প্রান্তিক station"। বেশির ভাগ dish **75 cm থেকে 1.2 m** চওড়া।

   **এবার প্রশ্নটা সমাধান করি**

   ![Bank শাখা, ATM, জাহাজ ও গ্রামের VSAT satellite-এর সাথে যুক্ত; মাঝে বড় hub station](images/computer-networks-vsat-star-0333.svg)
   *নিচের সবুজ ঘরগুলো VSAT। এগুলো মাটিতে, satellite নয়।*

   - ধাপ ১: VSAT মাটিতে বসে আকাশের satellite-এর সাথে কথা বলে। তাই "T" হলো **Terminal**।
   - ধাপ ২: "ছোট" কথাটা dish-এর মাপ নিয়ে। তাই "A" হলো **Aperture**।
   - ধাপ ৩: দুটিই মেলে শুধু (খ)-তে।

   যেখানে cable পৌঁছায় না, সেখানে VSAT লাগে: দূরের bank শাখা, ATM, জাহাজ, দুর্যোগের এলাকা।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) Virtual Small Aperture Satellite: VSAT নিজে satellite নয়, virtual-ও নয়।
   - (গ) Very Small Application Terminal: "Application" ভুল, হবে Aperture। সবচেয়ে কাছাকাছি ফাঁদ এটি।
   - (ঘ) Vertical Satellite: এমন কোনো পরিচিত term নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - VSAT network সাধারণত **star topology**: সবাই একটি বড় কেন্দ্র **hub** দিয়ে কথা বলে। সরাসরি কথা বললে **mesh**।
   - Band: **C**, **Ku**, **Ka**।
   - Geostationary satellite প্রায় 36,000 km উপরে। তাই signal যেতে-আসতে মোট প্রায় আধা সেকেন্ড দেরি হয়।
   - বাংলাদেশের প্রথম satellite Bangabandhu Satellite-1, উৎক্ষেপণ 2018। মার্চ 2025-এ এর নাম হয় **Bangladesh Satellite-1**।

   </blockquote>
   </details>

9. **An Access point operates in which layer of OSI model?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 938]*  
   (a) Data link Layer  
   (b) Presentation layer  
   (c) Physical layer  
   (d) Transport layer

   answer: a — Data link Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Data link Layer।** Access point MAC address দেখে frame এক পাশ থেকে আরেক পাশে দেয়, আর এটি Layer 2-এর কাজ।

   **আগে বেসিকটা বুঝি**

   - **Access point (AP)**: যে device Wi-Fi ছড়ায়। ফোন বা laptop তার ছাড়া এর সাথে যুক্ত হয়, আর AP নিজে তার দিয়ে মূল LAN-এ যুক্ত থাকে।
   - **Frame**: Data link layer-এ data যে খামে যায়।
   - **MAC address**: network card-এর নিজস্ব ঠিকানা, frame-এর গায়ে লেখা থাকে।

   AP যেন একটি সেতু: এক পাশে বাতাসের network, আরেক পাশে তারের network।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ফোন বাতাসে একটি frame পাঠাল।
   - ধাপ ২: AP frame-এর **MAC address** পড়ে বোঝে এটি তারের দিকে যাবে।
   - ধাপ ৩: AP সেটিকে Ethernet frame বানিয়ে তারে দেয়। IP address দেখার দরকার হয় না।
   - ধাপ ৪: MAC address আর frame নিয়ে কাজ মানেই **Data link layer** (Layer 2)। Switch ও bridge-ও এই layer-এর।

   AP-র antenna radio signal পাঠায়, তাই Layer 1-ও লাগে। কিন্তু device-কে চেনানো হয় তার **সবচেয়ে উপরের** কাজ দিয়ে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Presentation layer format ও encryption দেখে।
   - (c) Physical layer-এর device শুধু bit বহন করে, ঠিকানা বোঝে না, যেমন hub ও repeater। AP ঠিকানা বোঝে।
   - (d) Transport layer TCP/UDP port দেখে। AP port দেখে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Device | Layer |
   |---|---|
   | Hub, repeater | 1 Physical |
   | Switch, bridge, access point | 2 Data link |
   | Router | 3 Network |

   - IEEE 802.11 (Wi-Fi) কেবল Physical ও Data link layer-এর নিয়ম ঠিক করে।
   - বাসার **wireless router** = AP + switch + router, এক বাক্সে তিনটি।
   - Wi-Fi-তে CSMA/CA, তারের পুরোনো Ethernet-এ CSMA/CD।

   </blockquote>
   </details>

10. **Which one of the following is false with respect to 4G and 5G cellular network?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 923]*  
   (a) 5G supports faster bandwidth compared to 4G.  
   (b) Latency in 4G networks is much higher than 5G network.  
   (c) 4G uses a narrow slice of the available spectrum from 600 MHz to 2.5 GHz  
   (d) There will be data session handoff feature in 5G network which is not available in 4G network

   answer: d — There will be data session handoff feature in 5G network which is not available in 4G network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) There will be data session handoff feature in 5G network which is not available in 4G network।** কথাটি মিথ্যা, কারণ handoff 4G-তেও আছে।

   **আগে বেসিকটা বুঝি**

   - **Cellular network**: পুরো এলাকা ছোট ছোট **cell**-এ ভাগ করা, প্রতিটিতে একটি tower।
   - **Handoff** (বা handover): চলতে চলতে এক cell থেকে আরেক cell-এ গেলে call বা data না কেটে নতুন tower-এ যুক্ত হওয়া।
   - **Latency**: data যেতে-আসতে যে দেরি হয়।
   - **Spectrum**: যেসব radio frequency ব্যবহার করা যায়।

   প্রশ্নে চাওয়া হয়েছে **false** কথাটি। তাই যে তিনটি সত্য, সেগুলো বাদ যাবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: বাসে বসে 4G-তে video দেখলে tower বদলায়, কিন্তু video চলতেই থাকে। এটাই handoff।
   - ধাপ ২: 4G-তে দুটি base station নিজেদের মধ্যে **X2** নামের সংযোগ দিয়েও handoff সারে। 2G ও 3G-তেও handoff ছিল।
   - ধাপ ৩: তাই "4G-তে নেই" কথাটি **মিথ্যা**, আর এটাই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   এই তিনটি কথা সত্য, তাই উত্তর হবে না:

   - (a) 5G-র গতি 4G-র চেয়ে বেশি। ITU-র লক্ষ্য 5G-তে সর্বোচ্চ 20 Gbps, 4G-তে প্রায় 1 Gbps।
   - (b) 4G-র latency বেশি। 5G-র বিশেষ সেবায় লক্ষ্য মাত্র 1 ms।
   - (c) 4G-র জন্য মোটামুটি 600 MHz থেকে 2.5 GHz বলা হয়। দেশভেদে কিছু band এর বাইরেও আছে, তবে 5G-র তুলনায় পরিসর সত্যিই ছোট।

   **পরীক্ষার জন্য মনে রাখুন**

   | | 4G | 5G |
   |---|---|---|
   | সর্বোচ্চ গতি (লক্ষ্য) | 1 Gbps | 20 Gbps |
   | Latency (লক্ষ্য) | প্রায় 10 ms | 1 ms |
   | Spectrum | 6 GHz-এর নিচে | 6 GHz-এর নিচে + **mmWave** (24 GHz-এর উপরে) |

   - 5G-র তিন ব্যবহার: **eMBB** (দ্রুত internet), **URLLC** (খুব কম দেরি), **mMTC** (অসংখ্য IoT device)।

   </blockquote>
   </details>

11. **What is the maximum data rate in IEEE 802.11n?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 934]*  
   (a) 300 Mbps  
   (b) 600 Mbps  
   (c) 1 Gbps  
   (d) 832 Mbps

   answer: b — 600 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 600 Mbps।** 802.11n একসাথে 4টি ধারায় data পাঠাতে পারে, প্রতিটিতে 150 Mbps।

   **আগে বেসিকটা বুঝি**

   - **IEEE 802.11** হলো Wi-Fi-র standard পরিবার। শেষের অক্ষর (b, g, n, ac) বলে কোন সংস্করণ। **802.11n**-এর আরেক নাম **Wi-Fi 4**।
   - **Mbps**: সেকেন্ডে কত মিলিয়ন bit যায়।
   - **Spatial stream**: আলাদা antenna দিয়ে একই সময়ে পাঠানো data-র একেকটি ধারা। কয়েকটি antenna একসাথে ব্যবহারের এই কৌশলের নাম **MIMO**।
   - **Channel width**: রাস্তা কত চওড়া। 802.11n-এ 20 বা 40 MHz।

   **এবার প্রশ্নটা সমাধান করি**

   "Maximum" চাওয়া হয়েছে, তাই সবকিছুর সর্বোচ্চ মান নিই:

   - ধাপ ১: সবচেয়ে চওড়া channel 40 MHz। তাতে একটি stream-এর সর্বোচ্চ গতি 150 Mbps।
   - ধাপ ২: সর্বোচ্চ stream 4টি।
   - ধাপ ৩: মোট = 4 × 150 = **600 Mbps**।

   এটি কাগজের সর্বোচ্চ মান। বাস্তবে গতি অনেক কম হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 300 Mbps হয় 2টি stream-এ (2 × 150)। বাজারের অনেক router-এর গায়ে "300 Mbps" লেখা থাকে, তাই চেনা লাগে। কিন্তু এটি সর্বোচ্চ নয়।
   - (c) 1 Gbps-এর সীমা পার হয় পরের সংস্করণ 802.11ac।
   - (d) 832 Mbps 802.11n-এর কোনো গতি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | নাম | Band | সর্বোচ্চ গতি |
   |---|---|---|---|
   | 802.11b | | 2.4 GHz | 11 Mbps |
   | 802.11a | | 5 GHz | 54 Mbps |
   | 802.11g | | 2.4 GHz | 54 Mbps |
   | **802.11n** | Wi-Fi 4 | 2.4 ও 5 GHz | **600 Mbps** |
   | 802.11ac | Wi-Fi 5 | 5 GHz | প্রায় 6.9 Gbps |
   | 802.11ax | Wi-Fi 6 | 2.4 ও 5 GHz (6E-তে 6 GHz) | প্রায় 9.6 Gbps |

   - 802.11n প্রকাশিত হয় 2009 সালে। MIMO আনা প্রথম Wi-Fi standard এটি।

   </blockquote>
   </details>

12. **বিশ্ব টেলিকমিউনিকেশন দিবস কবে পালিত হয়?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. 7 May  
   B. 14 May  
   C. 17 May  
   D. 21 May

   answer: C — 17 May  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 17 May।** এই তারিখে 1865 সালে ITU-র জন্ম, তাই দিনটি টেলিযোগাযোগ দিবস।

   **আগে বেসিকটা বুঝি**

   **ITU** (International Telecommunication Union) হলো টেলিযোগাযোগের আন্তর্জাতিক সংস্থা। কোন দেশ কোন radio frequency ব্যবহার করবে, satellite কোথায় থাকবে, এমন নিয়ম এরা সমন্বয় করে। এখন এটি জাতিসংঘের একটি সংস্থা, সদর দপ্তর সুইজারল্যান্ডের **Geneva**-তে।

   **মনে রাখার সহজ উপায়**

   - ধাপ ১: 1865 সালের **17 May** প্যারিসে প্রথম International Telegraph Convention সই হয়। তখন telephone-ও আসেনি, ছিল telegraph।
   - ধাপ ২: ওই চুক্তি থেকেই ITU-র জন্ম। নামের T তখন ছিল **Telegraph**, পরে হয় Telecommunication।
   - ধাপ ৩: সংস্থার জন্মদিনটিই হলো দিবস। 1969 সাল থেকে এটি পালিত হচ্ছে।
   - ধাপ ৪: 2006 সালে World Information Society Day-র সাথে মিলে নাম হয় **World Telecommunication and Information Society Day**। তারিখ একই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 7 May, ITU-র জন্মের সাথে সম্পর্ক নেই।
   - (B) 14 May, কাছাকাছি তারিখ দিয়ে বিভ্রান্ত করার জন্য।
   - (D) 21 May, এটিও টেলিযোগাযোগ দিবস নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - দিবস: **17 May**। ITU প্রতিষ্ঠা: **1865**। সদর দপ্তর: **Geneva**।
   - প্রথম পালন 1969, বর্তমান যৌথ নাম 2006 থেকে।
   - বাংলাদেশের টেলিযোগাযোগ নিয়ন্ত্রক সংস্থা **BTRC** (Bangladesh Telecommunication Regulatory Commission)। আইন 2001 সালের, কাজ শুরু 31 January 2002।

   </blockquote>
   </details>

13. **GPRS এর পূর্ণরূপ কি?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) General Packet Ratio Server  
   b) General Purpose Reduction Service  
   c) General Packet Radio Service  
   d) General Purpose Radio Server

   answer: c — General Packet Radio Service  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) General Packet Radio Service।** GPRS হলো সেই সেবা, যা 2G ফোনে packet আকারে internet এনেছিল।

   **আগে বেসিকটা বুঝি**

   - **Packet**: data-র ছোট ছোট টুকরা।
   - **Radio**: তার ছাড়া, radio wave দিয়ে।
   - **Service**: GSM (2G) network-এর উপর একটি বাড়তি সেবা।

   আগে data পাঠাতে পুরো একটি line আপনার জন্য বাঁধা থাকত, চুপ করে থাকলেও। একে বলে **circuit switching**। GPRS আনল **packet switching**: data টুকরা হয়ে যখন দরকার তখন যায়, একই channel অনেকে ভাগ করে নেয়।

   **মনে রাখার সহজ উপায়**

   - ধাপ ১: এর মূল নতুনত্ব **Packet**। তাই P = Packet, Purpose নয়।
   - ধাপ ২: Mobile চলে radio wave-এ। তাই R = **Radio**।
   - ধাপ ৩: এটি একটি সেবা, কোনো machine নয়। তাই S = **Service**, Server নয়।

   তিনটিই মেলে শুধু (c)-তে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) "Ratio" ও "Server" ভুল।
   - (b) "Purpose" ও "Reduction" ভুল।
   - (d) "Radio" ঠিক আছে, কিন্তু "Purpose" ও "Server" ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - GPRS-কে বলে **2.5G**, কারণ এটি 2G আর 3G-র মাঝামাঝি। গতি প্রায় 56 থেকে 114 kbps।
   - **EDGE** = Enhanced Data rates for GSM Evolution, **2.75G**, সর্বোচ্চ প্রায় 384 kbps।
   - **GSM** = Global System for Mobile Communications (2G)।
   - **UMTS** = Universal Mobile Telecommunications System (3G)।
   - **SMS** = Short Message Service, **MMS** = Multimedia Messaging Service, **WAP** = Wireless Application Protocol।
   - GPRS-এ বিল হতো কত data খরচ হলো তার উপর, কতক্ষণ যুক্ত ছিলেন তার উপর নয়।

   </blockquote>
   </details>

14. **কোনটা ওয়্যারলেস নেটওয়ার্ক হটস্পট?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) Wi-Fi Hotspot  
   b) Ethernet Hotspot  
   c) Fiber Hotspot  
   d) None

   answer: a — Wi-Fi Hotspot  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Wi-Fi Hotspot।** তার ছাড়া internet পাওয়ার জায়গাকে hotspot বলে, আর সেটি চলে Wi-Fi দিয়ে।

   **আগে বেসিকটা বুঝি**

   - **Wireless** মানে তার ছাড়া।
   - **Hotspot**: এমন জায়গা, যেখানে ফোন বা laptop তার ছাড়াই internet পায়। যেমন airport, hotel, café, বিশ্ববিদ্যালয়।
   - **Access point**: hotspot-এর ভেতরে বসানো device, যা Wi-Fi signal ছড়ায়।

   সহজ করে: access point হলো বাতি, আর hotspot হলো সেই বাতির আলো পড়া জায়গা।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে শর্ত **ওয়্যারলেস**। তাই যেগুলো তারে চলে, সেগুলো বাদ।
   - ধাপ ২: **Ethernet** চলে cable-এ। বাদ।
   - ধাপ ৩: **Fiber** হলো কাচের সরু তার, ভেতরে আলো দিয়ে data যায়। এটিও তার। বাদ।
   - ধাপ ৪: থাকে **Wi-Fi**, যা radio wave-এ চলে। তাই উত্তর Wi-Fi Hotspot।

   আপনার ফোনের "hotspot" চালু করলেও একই ঘটনা: ফোন নিজের mobile data Wi-Fi দিয়ে অন্যদের ভাগ করে দেয়। এর নাম **mobile hotspot**।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Ethernet তারের LAN, তাই এটি wireless hotspot হতে পারে না।
   - (c) Fiber দিয়ে hotspot-এ internet **আসতে** পারে, কিন্তু user পর্যন্ত শেষ অংশটা Wi-Fi।
   - (d) (a) সঠিক, তাই None হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hotspot = জায়গা; access point = device।
   - Wi-Fi = **IEEE 802.11**, network-এর ধরন **WLAN**।
   - নিজের data ভাগ করে দেওয়াকে **tethering**-ও বলে।
   - Public hotspot-এ অন্য কেউ data দেখে ফেলতে পারে, তাই HTTPS বা VPN ব্যবহার নিরাপদ।
   - Wi-Fi security দুর্বল থেকে শক্তিশালী: WEP, WPA, WPA2, WPA3।

   </blockquote>
   </details>

15. **Bluetooth কোন ধরনের device?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) WAN  
   b) PAN  
   c) LAN  
   d) MAN

   answer: b — PAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) PAN।** Bluetooth একজন মানুষের আশপাশের device জোড়ে, আর এমন ছোট network-এর নাম PAN।

   **আগে বেসিকটা বুঝি**

   Network-এর নাম দেওয়া হয় কত বড় জায়গা জুড়ে তা দেখে:

   - **PAN** = Personal Area Network: একজন মানুষের হাতের কাছে
   - **LAN** = Local Area Network: একটি বাসা, অফিস বা campus
   - **MAN** = Metropolitan Area Network: একটি শহর
   - **WAN** = Wide Area Network: দেশ বা পুরো পৃথিবী

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Bluetooth দিয়ে কী করেন? ফোনের সাথে earphone, laptop-এর সাথে mouse জোড়েন।
   - ধাপ ২: সবই এক ব্যক্তির ব্যবহারের device, দূরত্ব সাধারণত প্রায় 10 m।
   - ধাপ ৩: "এক ব্যক্তি" মানেই **Personal**। তাই PAN।

   প্রশ্নে "device" লেখা থাকলেও আসলে জানতে চাওয়া হয়েছে এটি কোন ধরনের **network**-এর প্রযুক্তি।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) WAN দেশজুড়ে বা পৃথিবীজুড়ে। সবচেয়ে বড় উদাহরণ Internet।
   - (c) LAN-এ চলে Ethernet ও Wi-Fi।
   - (d) MAN শহরজুড়ে। উদাহরণ WiMAX।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | এলাকা | উদাহরণ |
   |---|---|---|
   | PAN | প্রায় 10 m | Bluetooth, ZigBee, USB, IrDA |
   | LAN | একটি ভবন বা campus | Ethernet, Wi-Fi |
   | MAN | একটি শহর | WiMAX |
   | WAN | দেশ বা পৃথিবী | Internet |

   - ছোট থেকে বড়: PAN, LAN, MAN, WAN।
   - তার ছাড়া PAN-কে বলে **WPAN**। Bluetooth = IEEE 802.15.1, 2.4 GHz।
   - **Piconet** = 1 master + সর্বোচ্চ 7 active slave = 8টি device।

   </blockquote>
   </details>

16. **Wi-fi কোন ধরনের নেটওয়ার্ক?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) Wifi LAN  
   b) Wireless PAN  
   c) Wifi MAN  
   d) Wifi WAN

   answer: a — Wifi LAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Wifi LAN।** Wi-Fi একটি বাসা বা অফিসের মতো সীমিত জায়গায় তার ছাড়া network বানায়, তাই এটি LAN।

   **আগে বেসিকটা বুঝি**

   - **LAN** (Local Area Network): একটি বাসা, অফিস বা campus-এর ভেতরের network।
   - LAN তার দিয়েও হয় (Ethernet cable), তার ছাড়াও হয়। তার ছাড়া হলে নাম **WLAN** (Wireless LAN)।
   - **Wi-Fi** হলো WLAN বানানোর সবচেয়ে পরিচিত প্রযুক্তি। এর standard **IEEE 802.11**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি router-এর Wi-Fi কত দূর পাওয়া যায়? ঘরের ভেতরে প্রায় 20 m, খোলা জায়গায় আরও কিছু বেশি।
   - ধাপ ২: অর্থাৎ একটি বাসা বা একটি তলা। পুরো শহর নয়, আবার শুধু হাতের কাছের device-ও নয়।
   - ধাপ ৩: এই মাপের network-কেই LAN বলে। তাই উত্তর **Wifi LAN**।

   রাস্তায় হাঁটলে বাসার Wi-Fi হারিয়ে যায়, কিন্তু mobile data চলতেই থাকে। কারণ একটি LAN, অন্যটি WAN।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Wireless PAN একজন মানুষের আশপাশে প্রায় 10 m। সেটি Bluetooth।
   - (c) Wireless MAN পুরো শহরে। সেটি WiMAX (802.16)।
   - (d) Wireless WAN দেশজুড়ে। সেটি 4G/5G-র মতো mobile network।

   **পরীক্ষার জন্য মনে রাখুন**

   | Network | প্রযুক্তি | Standard |
   |---|---|---|
   | WPAN | Bluetooth | 802.15.1 |
   | WPAN (কম power) | ZigBee | 802.15.4 |
   | **WLAN** | **Wi-Fi** | **802.11** |
   | WMAN | WiMAX | 802.16 |
   | WWAN | 4G, 5G | 3GPP |

   - তারের LAN = Ethernet = IEEE **802.3**। তার ছাড়া LAN = Wi-Fi = IEEE **802.11**।

   </blockquote>
   </details>

17. **Wi-Fi for?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Wireless MAN  
   b) Wireless PAN  
   c) Wireless LAN  
   d) all of these

   answer: c — Wireless LAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Wireless LAN।** Wi-Fi বানানোই হয়েছে তার ছাড়া LAN-এর জন্য।

   **আগে বেসিকটা বুঝি**

   ভাবুন অফিসে দশটি computer, সব cable দিয়ে switch-এ লাগানো। এটি একটি **LAN** (Local Area Network)। এবার cable খুলে radio wave দিয়ে একই কাজ করলে সেটি হয় **Wireless LAN**, সংক্ষেপে **WLAN**।

   **Wi-Fi** হলো এই WLAN-এর প্রচলিত নাম। নিয়ম লেখে **IEEE** (standard নম্বর 802.11), আর device ঠিকমতো চলে কি না তা পরীক্ষা করে ছাড়পত্র দেয় **Wi-Fi Alliance**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ফোন radio wave দিয়ে যুক্ত হয় **access point**-এর সাথে (বাসার Wi-Fi router-এর ভেতরেই এটি থাকে)।
   - ধাপ ২: Access point তাকে মূল LAN-এ, সেখান থেকে internet-এ যুক্ত করে।
   - ধাপ ৩: Cable-এর জায়গা নিয়েছে wave, কিন্তু এলাকা একই: বাসা বা অফিস। তাই এটি **Wireless LAN**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Wireless MAN পুরো শহরের জন্য। সেই প্রযুক্তি WiMAX (IEEE 802.16)।
   - (b) Wireless PAN একজন মানুষের হাতের কাছের device-এর জন্য। সেটি Bluetooth (IEEE 802.15.1)।
   - (d) "All of these" নয়, কারণ Wi-Fi বানানো হয়েছে LAN-এর মাপের জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুই mode: **infrastructure** (access point দিয়ে) ও **ad hoc** (device থেকে সরাসরি device)।
   - Channel ভাগ করে **CSMA/CA** দিয়ে।
   - Frequency band: 2.4 GHz, 5 GHz, আর নতুনগুলোতে 6 GHz।
   - নতুন নাম: 802.11n = Wi-Fi 4, 802.11ac = Wi-Fi 5, 802.11ax = Wi-Fi 6, 802.11be = Wi-Fi 7।

   </blockquote>
   </details>

18. **Group sms is ________** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Unicast  
   b) Multicast  
   c) Telecast  
   d) Broadcast

   answer: b — Multicast  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Multicast।** একজন পাঠায়, বাছাই করা একটি group পায়। এটাই multicast।

   **আগে বেসিকটা বুঝি**

   কতজন পাবে, তা দিয়ে পাঠানোর ধরন ঠিক হয়:

   - **Unicast**: একজন থেকে **একজনে**। "uni" মানে এক।
   - **Multicast**: একজন থেকে **বাছাই করা কয়েকজনে**। "multi" মানে একাধিক।
   - **Broadcast**: একজন থেকে network-এর **সবার** কাছে।

   ![Unicast-এ একজন, multicast-এ বাছাই করা তিনজন, broadcast-এ পাঁচজনই পায়](images/computer-networks-unicast-multicast-broadcast-0343.svg)
   *মাঝের ছবিটি দেখুন: পাঁচজনের মধ্যে শুধু group-এর তিনজন পাচ্ছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Group SMS-এ আপনি আগে কয়েকজনকে বেছে একটি group বানান।
   - ধাপ ২: একবার লিখে পাঠালে group-এর সবাই পায়, বাইরের কেউ পায় না।
   - ধাপ ৩: একজন নয়, আবার সবাইও নয়। বাছাই করা group, তাই **multicast**।

   একটু গভীরে: ভেতরে ভেতরে mobile network সাধারণত প্রত্যেককে আলাদা কপি পাঠায়। কিন্তু প্রশ্নটি করা হয়েছে "কারা পায়" সেই অর্থে, আর তাতে উত্তর multicast।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Unicast হতো শুধু একজনকে SMS পাঠালে।
   - (c) Telecast মানে television-এ অনুষ্ঠান দেখানো। এটি network-এ পাঠানোর কোনো ধরন নয়।
   - (d) Broadcast হলে এলাকার **সব** ফোনে যেত, যেমন দুর্যোগের সতর্কবার্তা (cell broadcast)।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | উদাহরণ |
   |---|---|
   | Unicast | website দেখা, একজনকে SMS |
   | Multicast | IPTV, video conference |
   | Broadcast | ARP request, DHCP discover |
   | Anycast | group-এর সবচেয়ে কাছের একজন |

   - IPv4 multicast address: **Class D**, 224.0.0.0 থেকে 239.255.255.255।
   - কে কোন multicast group-এ আছে তার হিসাব রাখে **IGMP**।
   - IPv6-এ broadcast নেই, তার বদলে multicast।

   </blockquote>
   </details>

19. **Which of the following modulation is used in data communication?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Pulse Modulation  
   b) Amplitude Modulation  
   c) Phase Modulation  
   d) Frequency Modulation

   answer: c — Phase Modulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Phase Modulation।** 0 আর 1 পাঠাতে wave-এর phase বদলানোর পদ্ধতি data communication-এ খুব বেশি চলে।

   **আগে বেসিকটা বুঝি**

   - **Carrier**: একটি নিয়মিত ঢেউ, যা data বয়ে নেয়।
   - **Modulation**: data অনুযায়ী ওই ঢেউয়ের কিছু একটা বদলানো।

   ঢেউয়ের তিনটি জিনিস বদলানো যায়:

   - **Amplitude**: ঢেউ কত উঁচু
   - **Frequency**: সেকেন্ডে কতবার ওঠানামা
   - **Phase**: ঢেউ কোন জায়গা থেকে শুরু হলো

   ![10110 পাঠাতে ASK-তে উচ্চতা, FSK-তে frequency, PSK-তে phase বদলায়](images/computer-networks-ask-fsk-psk-waves-0344.svg)
   *সবুজ ঢেউটি দেখুন: bit 1 থেকে 0 হলে ঢেউ উল্টো দিক থেকে শুরু হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Data যখন 0 আর 1, তখন তিন পদ্ধতির নাম হয় **ASK**, **FSK**, **PSK**। শেষের SK মানে Shift Keying, মানে কয়েকটি নির্দিষ্ট মানের মধ্যে বদল।
   - ধাপ ২: Noise সহজেই ঢেউয়ের **উচ্চতা** নষ্ট করে, কিন্তু phase ততটা নষ্ট করে না। তাই PSK-তে ভুল কম।
   - ধাপ ৩: PSK-তে এক ঢেউয়ে একাধিক bit দেওয়া যায়। QPSK-তে 4টি phase, তাই একবারে 2 bit।
   - ধাপ ৪: Wi-Fi, Bluetooth, RFID-তে PSK চলে। তাই প্রত্যাশিত উত্তর **Phase Modulation**।

   **একটি কথা:** প্রশ্নটি পুরো নিখুঁত নয়। ASK ও FSK দিয়েও data পাঠানো যায়। তবে একটি বাছতে হলে phase-ই দেওয়া উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Pulse Modulation মূলত কথা বা গানের মতো analog signal-কে pulse-এ বদলাতে লাগে (যেমন PCM)।
   - (b) Amplitude Modulation noise-এ বেশি নষ্ট হয়। পরিচিত ব্যবহার AM radio।
   - (d) Frequency Modulation-এর পরিচিত ব্যবহার FM radio।

   **পরীক্ষার জন্য মনে রাখুন**

   - BPSK = 1 bit, QPSK = 2 bit প্রতি symbol।
   - **QAM** = amplitude ও phase একসাথে বদলায়। 16-QAM = 4 bit, 64-QAM = 6 bit।
   - **PCM**-এর তিন ধাপ: sampling, quantization, encoding।
   - **Modem** = MOdulator + DEModulator।

   </blockquote>
   </details>

20. **When an ongoing call or data session can communicate with two base stations at the same time, the phenomenon is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 969]*  
   a) Soft Roaming  
   b) Hard Roaming  
   c) Soft Handoff  
   d) Hard Handoff

   answer: c — Soft Handoff  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Soft Handoff।** পুরোনো tower না ছেড়েই নতুন tower-এ যুক্ত হলে ফোন কিছুক্ষণ দুটির সাথেই থাকে। এটাই soft handoff।

   **আগে বেসিকটা বুঝি**

   - **Base station (BS)**: mobile-এর tower।
   - **Cell**: একটি tower যতটুকু এলাকা দেখে।
   - **Handoff** (বা handover): কথা বলতে বলতে এক cell থেকে আরেক cell-এ গেলে call না কেটে tower বদলানো।

   **এবার প্রশ্নটা সমাধান করি**

   ![Soft handoff-এ ফোন BS1 ও BS2 দুটির সাথেই যুক্ত; hard handoff-এ BS1-এর link কেটে শুধু BS2](images/computer-networks-soft-vs-hard-handoff-0345.svg)
   *বাম পাশে ফোন থেকে দুটি সবুজ link দেখুন।*

   - ধাপ ১: প্রশ্নের মূল কথা "two base stations **at the same time**"।
   - ধাপ ২: **Soft** handoff-এ ফোন আগে নতুনটির সাথে জোড়ে, তারপর পুরোনোটি ছাড়ে। একে বলে **make before break**। মাঝের সময়টায় দুটিই চালু।
   - ধাপ ৩: **Hard** handoff-এ আগে পুরোনোটি ছাড়ে, তারপর নতুনটি ধরে। একে বলে **break before make**। একসাথে দুটি কখনো থাকে না।
   - ধাপ ৪: তাই উত্তর **Soft Handoff**।

   বানরের ডাল বদলানোর মতো: নতুন ডাল ধরে তবে পুরোনোটি ছাড়লে soft, লাফ দিয়ে ধরলে hard।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Soft Roaming প্রচলিত কোনো term নয়। **Roaming** মানে অন্য operator-এর network ব্যবহার, যেমন বিদেশে গিয়ে।
   - (b) Hard Roaming-ও প্রচলিত term নয়।
   - (d) Hard Handoff-এ এক সময়ে একটিই link থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Soft handoff | Hard handoff |
   |---|---|---|
   | নিয়ম | make before break | break before make |
   | একসাথে link | 2 বা বেশি | 1 |
   | কোথায় | CDMA, WCDMA (3G) | GSM (2G) |
   | Call কাটার ভয় | কম | বেশি |
   | খরচ | বেশি channel লাগে | কম |

   - CDMA-তে পাশাপাশি cell একই frequency ব্যবহার করতে পারে, তাই soft handoff সম্ভব।
   - **Softer handoff** = একই base station-এর দুই sector-এর মধ্যে।

   </blockquote>
   </details>

21. **What is the current popular technology for Maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) Wi-Fi Star Network Systems  
   b) Wi-Fi Bus Network Systems  
   c) Wi-Fi Mesh Network Systems  
   d) Wi-Fi Ring Network Systems

   answer: c — Wi-Fi Mesh Network Systems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Wi-Fi Mesh Network Systems।** কয়েকটি device মিলে পুরো বাড়িতে একটিই Wi-Fi network বানায়, তাই দূরের ঘরেও signal ভালো থাকে।

   **আগে বেসিকটা বুঝি**

   - **Router:** যে device বাসার internet line-কে Wi-Fi বানিয়ে ছড়ায়। একটি router থেকে যত দূরে যাবেন, signal তত দুর্বল হবে।
   - **Dead zone:** যে জায়গায় signal প্রায় পৌঁছায় না, যেমন শেষের ঘর বা অন্য তলা।
   - **Throughput:** প্রতি সেকেন্ডে সত্যি সত্যি যতটুকু data পাওয়া যায়।
   - **Node:** mesh system-এর একেকটি Wi-Fi device। এগুলো বাড়ির বিভিন্ন জায়গায় বসানো হয়।

   **এবার প্রশ্নটা সমাধান করি**

   ![একটি main router ও তিনটি mesh node পরস্পরের সঙ্গে যুক্ত, সবার SSID একই, দূরের ঘরের phone কাছের node থেকে signal পাচ্ছে](images/computer-networks-wifi-mesh-home-0346.svg)
   *দেখুন, phone দূরের router-এর বদলে পাশের node-এর সঙ্গে যুক্ত।*

   - ধাপ ১: Gaming আর video streaming-এ throughput হঠাৎ কমে গেলে খেলা বা video আটকে যায়। তাই সব ঘরে ভালো signal দরকার।
   - ধাপ ২: Mesh-এ main router internet line-এ যুক্ত থাকে। বাকি node-গুলো নিজেদের মধ্যে কথা বলে signal দূরের ঘরে পৌঁছে দেয়।
   - ধাপ ৩: সব node-এর **SSID** (Wi-Fi-এর নাম) একই। তাই phone হাতে এক ঘর থেকে আরেক ঘরে গেলে নিজে থেকেই ভালো signal-এর node-এ চলে যায়।

   মনে রাখবেন, mesh আপনার internet package-এর speed বাড়ায় না। যেটুকু speed আছে, সেটি পুরো বাড়িতে ভালোভাবে ছড়ায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Star মানে সব device একটি কেন্দ্রের সঙ্গে যুক্ত। একা একটি router থাকলে এমনই হয়, আর তখনই dead zone-এর সমস্যা দেখা দেয়।
   - (b) Bus-এ সব device একটি লম্বা তারে যুক্ত থাকে। এটি পুরোনো তারের network-এর নকশা।
   - (d) Ring-এ device-গুলো গোল হয়ে যুক্ত থাকে, যেমন Token Ring। এটিও বাসার Wi-Fi-এর প্রযুক্তি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Mesh topology-তে এক node থেকে অন্য node-এ যাওয়ার একাধিক পথ থাকে, তাই একটি পথ নষ্ট হলেও কাজ চলে।
   - Full mesh-এ n টি node-এর জন্য link লাগে n(n − 1)/2 টি।
   - **Range extender** router-এর signal ধরে আবার ছড়ায়। এতে অনেক সময় আলাদা SSID হয়, আর একই radio দিয়ে নেওয়া ও পাঠানো হলে throughput প্রায় অর্ধেক হতে পারে।

   </blockquote>
   </details>

22. **Which one is TRUE for RFID?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 158 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 998]*  
   A) Uses electromagnetic signal  
   B) Uses laser beam  
   C) Uses optical signal  
   D) Uses infrared

   answer: A — Uses electromagnetic signal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Uses electromagnetic signal।** RFID কাজ করে radio wave দিয়ে, আর radio wave একধরনের electromagnetic signal।

   **আগে বেসিকটা বুঝি**

   **RFID** মানে Radio Frequency Identification, অর্থাৎ radio wave দিয়ে কোনো জিনিস চেনা। এতে দুটি অংশ থাকে:

   - **Tag:** ছোট chip আর antenna। জিনিসের গায়ে, card-এ বা পশুর কানে লাগানো থাকে, ভেতরে একটি ID number থাকে।
   - **Reader:** যে যন্ত্র tag থেকে সেই ID পড়ে।

   **Electromagnetic signal** হলো বিদ্যুৎ ও চুম্বকের ঢেউ, যা বাতাসের ভেতর দিয়ে তার ছাড়াই চলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Reader চারদিকে radio wave ছড়ায়।
   - ধাপ ২: কাছের tag সেই wave ধরে নিজের ID পাঠিয়ে দেয়।
   - ধাপ ৩: Reader সেই ID পড়ে নেয়। Tag-কে reader-এর সামনে সোজাসুজি দেখা যেতে হয় না, ব্যাগ বা প্যাকেটের ভেতর থেকেও পড়া যায়।

   পুরো কাজটি radio wave দিয়ে হলো, তাই উত্তর electromagnetic signal। নামের "Radio Frequency" অংশটুকু মনে রাখলেই উত্তর পাওয়া যায়।

   একটি সূক্ষ্ম কথা: laser আর infrared-ও বিজ্ঞানের বিচারে electromagnetic wave। কিন্তু RFID সেগুলো নয়, radio frequency ব্যবহার করে। তাই (A)-ই একমাত্র মানানসই অপশন।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Laser beam দিয়ে দোকানের barcode scanner কাজ করে।
   - (C) Optical signal মানে আলো। আলোর জন্য সামনে ফাঁকা পথ লাগে, যেমন barcode বা QR code পড়তে।
   - (D) Infrared ব্যবহার হয় TV remote-এ।

   **পরীক্ষার জন্য মনে রাখুন**

   | | RFID | Barcode |
   |---|---|---|
   | কী দিয়ে পড়ে | radio wave | আলো |
   | Line of sight (সামনে ফাঁকা পথ) | লাগে না | লাগে |

   - **Passive tag:** battery নেই, reader-এর wave থেকেই শক্তি পায়, কাছ থেকে পড়তে হয়।
   - **Active tag:** নিজের battery আছে, অনেক দূর থেকেও পড়া যায়।
   - **NFC** হলো খুব কাছের দূরত্বের RFID-জাতীয় প্রযুক্তি (13.56 MHz), যা দিয়ে contactless payment হয়।

   </blockquote>
   </details>

23. **LTE means -** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Long Term Evaluation  
   (b) Long Time Evaluation  
   (c) Long Term Evolution  
   (d) Long Terminal Evolution

   answer: c — Long Term Evolution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Long Term Evolution।** LTE হলো 4G mobile internet-এর প্রযুক্তি, আর এর পুরো নাম Long Term Evolution।

   **আগে বেসিকটা বুঝি**

   Mobile network ধাপে ধাপে উন্নত হয়েছে: 2G, 3G, 4G, 5G। এখানে G মানে generation। 3G-র পরের ধাপ হিসেবে **LTE** তৈরি হয়। তৈরি করেছে **3GPP**, অর্থাৎ যে সংস্থা mobile network-এর নিয়মকানুন (standard) ঠিক করে। LTE প্রথম আসে তাদের Release 8-এ, ২০০৮ সালের শেষে।

   **মনে রাখার সহজ উপায়**

   - **Evolution** মানে ধীরে ধীরে উন্নত হওয়া। 3G এক দিনে বদলে যায়নি, লম্বা সময়ের পরিকল্পনা নিয়ে উন্নত হয়েছে। তাই নাম Long Term Evolution।
   - **Evaluation** মানে মূল্যায়ন, যেমন পরীক্ষার খাতা দেখা। শব্দ দুটি শুনতে কাছাকাছি, তাই প্রশ্নে এভাবেই ফাঁদ পাতা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Long Term **Evaluation**: "Long Term" ঠিক আছে, কিন্তু শেষ শব্দটি ভুল।
   - (b) Long **Time Evaluation**: দ্বিতীয় ও তৃতীয় দুটি শব্দই ভুল।
   - (d) Long **Terminal** Evolution: "Term"-এর জায়গায় "Terminal" বসানো হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Generation | Base station (tower-এর যন্ত্র)-এর নাম |
   |---|---|
   | 2G | BTS |
   | 3G | NodeB |
   | 4G (LTE) | eNodeB |
   | 5G | gNodeB |

   - LTE-তে tower থেকে phone-এ data আসে (downlink) **OFDMA** দিয়ে, phone থেকে tower-এ যায় (uplink) **SC-FDMA** দিয়ে।
   - LTE-র মূল network-এর নাম **EPC** (Evolved Packet Core)। এতে সব data packet হয়ে চলে।
   - **VoLTE** = Voice over LTE, মানে 4G network দিয়েই কথা বলা।
   - **LTE-A** = LTE-Advanced, LTE-র আরও উন্নত রূপ।

   </blockquote>
   </details>

24. **What is hotspot?** *[BREB Assistant General Manager (IT) 2016 CMPCT 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   A) Special Security System  
   B) Cable connected internet system  
   C) Wireless internet system  
   D) A program

   answer: C — Wireless internet system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Wireless internet system।** Hotspot হলো এমন জায়গা বা device, যেখান থেকে তার ছাড়াই Wi-Fi দিয়ে internet পাওয়া যায়।

   **আগে বেসিকটা বুঝি**

   Hotspot-এর পেছনে থাকে একটি **access point (AP)**। এটি এমন device, যা তারের internet line-কে Wi-Fi signal বানিয়ে চারপাশে ছড়ায়। যত দূর পর্যন্ত signal পৌঁছায়, সেই এলাকাটাই hotspot। বিমানবন্দর, হোটেল বা café-তে "Free Wi-Fi" লেখা দেখলে সেটিই একটি public hotspot।

   আপনার phone-ও hotspot হতে পারে। Phone নিজের 4G/5G internet Wi-Fi দিয়ে laptop-এর সঙ্গে ভাগ করে। নিজের internet এভাবে অন্য device-কে দেওয়ার নাম **tethering**।

   **মনে রাখার সহজ উপায়**

   - দুটি বৈশিষ্ট্য খুঁজুন: **তার নেই** আর **internet পাওয়া যায়**।
   - দুটিই মেলে শুধু "Wireless internet system"-এর সঙ্গে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Hotspot কোনো security system নয়। উল্টো খোলা public hotspot-এ তথ্য চুরির ঝুঁকি থাকে।
   - (B) Cable connected মানে তার দিয়ে যুক্ত। Hotspot-এর মূল কথাই হলো তার না থাকা।
   - (D) Hotspot একটি network সুবিধা, কোনো program বা software নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Hotspot-এর প্রযুক্তি **Wi-Fi**, standard **IEEE 802.11**, network-এর ধরন **WLAN** (Wireless Local Area Network)।
   - **SSID** হলো Wi-Fi network-এর নাম, যেটা phone-এর list-এ দেখা যায়।
   - **Evil twin:** আসল Wi-Fi-এর মতো নাম দিয়ে বানানো নকল access point। এতে যুক্ত হলে তথ্য চুরি হতে পারে।
   - Public hotspot-এ **VPN** ব্যবহার করলে data encrypt হয়ে যায়, মানে অন্য কেউ পড়তে পারে না।

   </blockquote>
   </details>

25. **A frequency range 1\text{ GHz to }30\text{ GHz} is referred to as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Medium wave  
   b. Micro wave  
   c. Long wave  
   d. None

   answer: b — Micro wave  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Micro wave।** 1 GHz থেকে 30 GHz-এর wave-কে microwave বলা হয়।

   **আগে বেসিকটা বুঝি**

   **Frequency** মানে একটি wave এক সেকেন্ডে কতবার ওঠানামা করে। একক Hz (hertz)।

   - 1 kHz = এক হাজার বার
   - 1 MHz = দশ লাখ বার
   - 1 GHz = একশ কোটি বার

   Frequency যত বেশি, ঢেউ তত ছোট। একটি ঢেউয়ের দৈর্ঘ্যকে বলে **wavelength**। Radio, TV, mobile সবাই নিজের নিজের frequency range ব্যবহার করে, আর প্রতিটি range-এর আলাদা নাম আছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Wavelength = আলোর গতি ÷ frequency। আলোর গতি প্রতি সেকেন্ডে 3 × 10⁸ m।
   - ধাপ ২: 1 GHz-এ wavelength = 3 × 10⁸ ÷ 10⁹ = 0.3 m = 30 cm।
   - ধাপ ৩: 30 GHz-এ wavelength = 3 × 10⁸ ÷ (30 × 10⁹) = 0.01 m = 1 cm।
   - ধাপ ৪: Radio broadcast-এর লম্বা ঢেউয়ের তুলনায় এই ঢেউ খুব ছোট, তাই নাম **microwave** ("micro" মানে ছোট)।

   বইভেদে microwave-এর সীমা একটু আলাদা। Networking-এর অনেক বইয়ে 1 থেকে 300 GHz লেখা থাকে। প্রশ্নের 1–30 GHz সেই সীমার ভেতরেই পড়ে, তাই উত্তর একই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Medium wave হলো প্রায় 300 kHz থেকে 3 MHz। AM radio এখানে চলে।
   - (c) Long wave আরও নিচে, প্রায় 30 থেকে 300 kHz।
   - (d) সঠিক নাম অপশনে আছে, তাই None হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Wave | Range | বৈশিষ্ট্য | ব্যবহার |
   |---|---|---|---|
   | Radio wave | 3 kHz – 1 GHz | সব দিকে ছড়ায়, দেয়াল ভেদ করে | radio, TV |
   | Microwave | 1 – 300 GHz | এক দিকে সোজা যায় | satellite, mobile tower, Wi-Fi |
   | Infrared | 300 GHz – 400 THz | দেয়াল ভেদ করে না | TV remote |

   - Microwave **line-of-sight** চায়, মানে দুই antenna-র মাঝে বাধা থাকা চলে না। তাই এগুলো উঁচু tower-এ বসানো হয়।

   </blockquote>
   </details>

26. **Which of the following wireless networks is configured without an access point?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Ad-hoc  
   b. Multiport repeating  
   c. Local  
   d. Extended

   answer: a — Ad-hoc  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Ad-hoc।** Ad-hoc network-এ device-গুলো নিজেদের মধ্যে সরাসরি যুক্ত হয়, মাঝখানে কোনো access point লাগে না।

   **আগে বেসিকটা বুঝি**

   **Access point (AP)** হলো Wi-Fi-এর কেন্দ্রীয় device। বাসার router-এর ভেতরেও একটি AP থাকে। Phone, laptop সবাই এর সঙ্গে যুক্ত হয়। Wi-Fi network দুইভাবে বানানো যায়:

   - **Infrastructure mode:** মাঝখানে AP থাকে। এক laptop থেকে আরেক laptop-এ কিছু পাঠালে সেটিও AP ঘুরে যায়।
   - **Ad-hoc mode:** AP নেই। এক device সরাসরি আরেক device-এর সঙ্গে কথা বলে।

   ![বামে infrastructure mode-এ তিনটি laptop একটি AP-র সঙ্গে যুক্ত, ডানে ad-hoc mode-এ তিনটি laptop সরাসরি পরস্পরের সঙ্গে যুক্ত](images/computer-networks-adhoc-vs-infrastructure-0351.svg)
   *ডান পাশের ছবিতে মাঝখানে কোনো AP নেই, সেটিই ad-hoc।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল শব্দ "**without** an access point"।
   - ধাপ ২: AP ছাড়া চলে শুধু ad-hoc mode। যেমন meeting room-এ দুটি laptop সরাসরি যুক্ত করে file পাঠানো।
   - ধাপ ৩: "Ad-hoc" কথাটির মানেই হলো কোনো একটি কাজের জন্য সাময়িক ব্যবস্থা। আগে থেকে AP বসানোর দরকার পড়ে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Repeater দুর্বল signal আবার জোরালো করে পাঠায়। Multiport repeating কোনো Wi-Fi mode-এর নাম নয়।
   - (c) Local মানে শুধু কাছাকাছি এলাকার network। তাতে AP থাকতেও পারে।
   - (d) Extended (ESS) মানে কয়েকটি AP জুড়ে বানানো বড় network। এতে AP তো লাগেই, একাধিক লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | মানে | AP লাগে? |
   |---|---|---|
   | IBSS (Independent BSS) | ad-hoc network | না |
   | BSS (Basic Service Set) | একটি AP ও তার device-গুলো | হ্যাঁ |
   | ESS (Extended Service Set) | কয়েকটি BSS জোড়া দেওয়া | হ্যাঁ, একাধিক |

   - **SSID** = network-এর নাম। **BSSID** = সাধারণত AP-র MAC address (hardware-এর ঠিকানা)।
   - **MANET** = Mobile Ad hoc Network, **VANET** = Vehicular Ad hoc Network (গাড়িতে গাড়িতে)।

   </blockquote>
   </details>

27. **A small office home office (SOHO) wireless user reports their new laptop is 802.11h and 802.11g capable but with not wirelessly connect faster than 11mbps. Which of the following is the cause of the problem?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. The laptop wireless card is running on a different frequency  
   b. The wireless router needs a firmware update  
   c. The wireless router is 802.11b only  
   d. The Wireless router is defective

   answer: c — The wireless router is 802.11b only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) The wireless router is 802.11b only।** 802.11b-এর সর্বোচ্চ speed ঠিক 11 Mbps, তাই পুরোনো router-ই laptop-কে আটকে রাখছে।

   **আগে বেসিকটা বুঝি**

   **IEEE 802.11** হলো Wi-Fi-এর নিয়মের পরিবার। পেছনের অক্ষরটি (a, b, g, n) বলে কোন version। প্রতিটি version-এর frequency band আর সর্বোচ্চ speed আলাদা:

   | Version | Band | সর্বোচ্চ speed |
   |---|---|---|
   | 802.11b | 2.4 GHz | **11 Mbps** |
   | 802.11g | 2.4 GHz | 54 Mbps |
   | 802.11a | 5 GHz | 54 Mbps |
   | 802.11n | 2.4 / 5 GHz | 600 Mbps |

   **Backward compatible** মানে নতুন device পুরোনো device-এর সঙ্গেও কাজ করতে পারে। 802.11g device 802.11b-র সঙ্গে চলে, তবে তখন পুরোনোটির speed মেনে নিতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Laptop 802.11g পারে, অর্থাৎ 54 Mbps পর্যন্ত যাওয়ার কথা।
   - ধাপ ২: কিন্তু speed 11 Mbps-এর উপরে উঠছে না। Table-এ 11 Mbps শুধু 802.11b-র পাশে আছে।
   - ধাপ ৩: Laptop নতুন, তাই সীমাটি আসছে অপর পাশ থেকে। অর্থাৎ router শুধু 802.11b জানে।
   - ধাপ ৪: দুজন মানুষ কথা বলতে হলে দুজনের জানা ভাষাই লাগে। এখানে দুজনের জানা "ভাষা" হলো 802.11b, তাই speed 11 Mbps। নতুন router লাগালে সমস্যা মিটবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Frequency আলাদা হলে laptop router-কে খুঁজেই পেত না। এখানে যুক্ত হচ্ছে, শুধু ধীরে চলছে।
   - (b) Firmware (device-এর ভেতরের software) update সাধারণত ছোটখাটো ভুল সারায়। 802.11b radio-কে 802.11g বানায় না।
   - (d) Router নষ্ট হলে connection কাটত বা হতোই না। ঠিক 11 Mbps-এ থেমে থাকত না।

   **পরীক্ষার জন্য মনে রাখুন**

   - b = 11 Mbps, a ও g = 54 Mbps, n = 600 Mbps।
   - a চলে 5 GHz-এ, b ও g চলে 2.4 GHz-এ। তাই a আর b একে অন্যের সঙ্গে চলে না।
   - প্রশ্নে 802.11**h** লেখা আছে, সম্ভবত 802.11n বোঝানো হয়েছে। 802.11h আসলে কোনো speed-এর version নয়। এটি 5 GHz-এ radar-এর সঙ্গে সংঘর্ষ এড়াতে channel বদলানো (DFS) আর signal-এর শক্তি নিয়ন্ত্রণের (TPC) নিয়ম।
   - দুই device-এর মধ্যে যেটি ধীর, link-এর speed সেটিই ঠিক করে।

   </blockquote>
   </details>

28. **What medium is used to communicate by mobile phones?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Optical device  
   b. Laser device  
   c. LED source  
   d. Radio waves

   answer: d — Radio waves  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Radio waves।** Mobile phone তার ছাড়াই radio wave দিয়ে কাছের tower-এর সঙ্গে কথা বলে।

   **আগে বেসিকটা বুঝি**

   **Medium** মানে যে পথ বা মাধ্যম দিয়ে signal যায়। এটি দুই রকম:

   - **Guided (তারযুক্ত):** signal তারের ভেতর দিয়ে যায়, যেমন twisted pair, coaxial cable, optical fibre।
   - **Unguided (তারহীন):** signal বাতাসে ছড়ায়, যেমন radio wave, microwave, infrared।

   **Radio wave** এমন একধরনের ঢেউ, যা চোখে দেখা যায় না, চারদিকে ছড়ায় এবং দেয়ালও ভেদ করতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আপনি phone-এ কথা বললে phone সেই কথাকে signal বানিয়ে radio wave-এ তুলে দেয়।
   - ধাপ ২: কাছের tower, যার নাম **base station**, সেই wave ধরে।
   - ধাপ ৩: সেখান থেকে network হয়ে অপর phone-এর কাছের tower-এ যায়। সেই tower আবার radio wave দিয়ে অপর phone-এ পাঠায়।

   দুটি phone সরাসরি কথা বলে না, মাঝে সবসময় base station থাকে। আপনি ঘরে, পকেটে বা গাড়িতে phone রাখুন, radio wave সেখানেও পৌঁছায়। আলো দিয়ে এটা হতো না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a), (b), (c): Optical device, laser ও LED তিনটিই **আলো** ব্যবহার করে। আলো দেয়ালে আটকে যায়, তাই phone আর tower-এর মাঝে চলে না। এগুলো লাগে optical fibre cable-এ আলো পাঠাতে।

   **পরীক্ষার জন্য মনে রাখুন**

   - এক tower যতটুকু এলাকা সামলায়, তার নাম **cell**। সেখান থেকেই নাম "cellular phone"। Cell আঁকা হয় hexagon (ছয় কোনা) আকারে।
   - **Frequency reuse:** একই frequency দূরের cell-এ আবার ব্যবহার করা হয়, তাই কম frequency-তে অনেক মানুষ কথা বলতে পারে।
   - **Handoff / handover:** চলতে চলতে phone এক cell থেকে আরেক cell-এ গেলে call নিজে থেকেই নতুন tower-এ চলে যায়।
   - Phone থেকে tower = **uplink**, tower থেকে phone = **downlink**।

   </blockquote>
   </details>

29. **Which technology is used for contactless payment?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Bluetooth  
   B. Wi-Fi  
   C. NFC  
   D. Zigbee

   answer: C — NFC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) NFC।** Card বা phone machine-এর গায়ে ছোঁয়ালেই যে payment হয়, সেটি NFC দিয়ে চলে।

   **আগে বেসিকটা বুঝি**

   - **Contactless payment:** card machine-এ না ঢুকিয়ে শুধু কাছে ধরে টাকা দেওয়া, যাকে "tap to pay" বলে।
   - **NFC** মানে Near Field Communication, অর্থাৎ খুব কাছের দূরত্বে তারহীন যোগাযোগ। দূরত্ব সাধারণত প্রায় 4 cm, বড়জোর 10 cm। Frequency **13.56 MHz**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Payment machine একটি ছোট magnetic field তৈরি করে।
   - ধাপ ২: Card-এর ভেতরে একটি coil (পেঁচানো তার) থাকে। Card কাছে এলে coil সেই field থেকেই বিদ্যুৎ পায়। তাই card-এ battery লাগে না।
   - ধাপ ৩: Card-এর chip জেগে উঠে machine-কে দরকারি তথ্য দেয়, payment হয়ে যায়।

   এত কম দূরত্ব এখানে সুবিধা। আপনি নিজে card কাছে না ধরলে payment হয় না, আর দূর থেকে কারও পক্ষে card পড়া কঠিন।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Bluetooth সাধারণত 10 m-এর মতো দূরত্বে চলে। Headphone, keyboard বা file পাঠাতে লাগে।
   - (B) Wi-Fi হলো পুরো বাসা বা অফিসে internet দেওয়ার প্রযুক্তি।
   - (D) Zigbee কম বিদ্যুতে চলা ধীর network। Smart home-এর বাতি ও sensor-এ লাগে।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রযুক্তি | Standard | Frequency | দূরত্ব |
   |---|---|---|---|
   | NFC | ISO/IEC 14443, 18092 | 13.56 MHz | 4–10 cm |
   | Bluetooth | IEEE 802.15.1 (শুরুতে) | 2.4 GHz | প্রায় 10 m |
   | Zigbee | IEEE 802.15.4 | 2.4 GHz (আরও আছে) | 10–100 m |
   | Wi-Fi | IEEE 802.11 | 2.4 / 5 / 6 GHz | কয়েক দশ m |

   - NFC এসেছে **RFID** থেকে। মূল data rate 106, 212 ও 424 kbps।
   - NFC-র তিনটি mode: **card emulation** (phone নিজেই card-এর মতো কাজ করে, payment এতেই হয়), **reader/writer** (tag পড়া ও লেখা), **peer-to-peer** (দুই phone-এ data বিনিময়)।
   - QR code payment NFC নয়, সেখানে phone-এর camera ছবি পড়ে।

   </blockquote>
   </details>

30. **What is the frequency range of the IEEE 802.11a standard?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 2.4Gbps  
   B) 5 Gbps  
   C) 2.4 GHz  
   D) 5 GHz

   answer: D — 5 GHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 5 GHz।** IEEE 802.11a Wi-Fi চলে 5 GHz band-এ।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দুটি ফাঁদ আছে, তাই আগে একক দুটি চিনুন:

   - **GHz (gigahertz)** মাপে **frequency**, মানে wave সেকেন্ডে কত কোটি বার ওঠানামা করে।
   - **Gbps (gigabit per second)** মাপে **data speed**, মানে সেকেন্ডে কতগুলো bit যায়।

   **IEEE 802.11** হলো Wi-Fi-এর standard, আর শেষের অক্ষর (a, b, g, n) বলে কোন version। প্রতিটি Wi-Fi একটি নির্দিষ্ট frequency range-এ চলে, যাকে **band** বলে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চেয়েছে **frequency** range, তাই উত্তরের একক GHz হতে হবে। (A) আর (B) এখানেই বাদ।
   - ধাপ ২: বাকি থাকে 2.4 GHz আর 5 GHz। 802.11**a** চলে **5 GHz**-এ, 802.11b ও g চলে 2.4 GHz-এ।

   মনে রাখার কৌশল: "a" একা আলাদা, তাই তার band-ও আলাদা, 5 GHz।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 2.4 Gbps: এককটি speed-এর, আর 2.4 সংখ্যাটিও b ও g-এর band থেকে নেওয়া।
   - (B) 5 Gbps: সংখ্যা মিলেছে, কিন্তু একক speed-এর। 802.11a-র আসল speed সর্বোচ্চ 54 Mbps।
   - (C) 2.4 GHz: এটি 802.11b ও 802.11g-এর band।

   **পরীক্ষার জন্য মনে রাখুন**

   | Standard | সাল | Band | সর্বোচ্চ speed |
   |---|---|---|---|
   | 802.11a | 1999 | 5 GHz | 54 Mbps |
   | 802.11b | 1999 | 2.4 GHz | 11 Mbps |
   | 802.11g | 2003 | 2.4 GHz | 54 Mbps |
   | 802.11n (Wi-Fi 4) | 2009 | 2.4 / 5 GHz | 600 Mbps |
   | 802.11ac (Wi-Fi 5) | 2013 | 5 GHz | প্রায় 6.9 Gbps |
   | 802.11ax (Wi-Fi 6) | 2021 | 2.4 / 5 / 6 GHz | প্রায় 9.6 Gbps |

   - 5 GHz-এ ভিড় কম, তাই বাধা কম। কিন্তু signal কম দূরে যায় এবং দেয়ালে বেশি দুর্বল হয়।
   - 802.11a আর 802.11b-র band আলাদা, তাই এরা সরাসরি একে অন্যের সঙ্গে চলে না।

   </blockquote>
   </details>

## Multiplexing & Data Rate (28)

1. **An analog speech signal has a maximum frequency component of 3.4 kHz. If the signal is sampled at 8 kHz and quantized using 8 bits per ample, what is the resulting PCM bit rate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 795]*  
   (a) 27.2 kbps  
   (b) 56.0 kbps  
   (c) 64.0 kbps  
   (d) 128.0 kbps

   answer: c — 64.0 kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 64.0 kbps।** সেকেন্ডে 8000 বার মাপ নেওয়া হয়, প্রতিটি মাপ লিখতে 8টি bit লাগে, তাই সেকেন্ডে 64,000 bit।

   **আগে বেসিকটা বুঝি**

   আমাদের গলার আওয়াজ **analog signal**, মানে একটানা ওঠানামা করা ঢেউ। Computer বোঝে শুধু 0 আর 1। ঢেউকে 0 আর 1-এ বদলানোর একটি পদ্ধতির নাম **PCM** (Pulse Code Modulation)। এর তিনটি ধাপ:

   - **Sampling:** একটু পরপর ঢেউয়ের উচ্চতা মাপা। প্রতিটি মাপ একটি **sample**। "Sampled at 8 kHz" মানে সেকেন্ডে 8000টি sample।
   - **Quantization:** প্রতিটি মাপকে কাছের একটি নির্দিষ্ট ধাপে (level) বসানো। 8 bit দিয়ে 2⁸ = 256টি level বোঝানো যায়।
   - **Encoding:** সেই level-এর নম্বর 0 ও 1 দিয়ে লেখা।

   ![একটি ঢেউ থেকে sample নেওয়া, প্রতিটি sample 8 bit-এ লেখা, তারপর 8000 × 8 = 64000 bps](images/computer-networks-pcm-sampling-0356.svg)
   *লাল বিন্দুগুলো একেকটি sample, আর প্রতিটি sample থেকে 8টি bit হয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সেকেন্ডে sample = 8 kHz = 8000টি।
   - ধাপ ২: প্রতি sample-এ bit = 8টি।
   - ধাপ ৩: সেকেন্ডে মোট bit = 8000 × 8 = 64,000 bps = **64 kbps**।

   তাহলে 3.4 kHz কেন দেওয়া? এটি দিয়ে শুধু দেখা যায় যে sampling যথেষ্ট ঘন কি না। নিয়ম হলো, sampling rate সর্বোচ্চ frequency-র অন্তত দ্বিগুণ হতে হবে (**Nyquist theorem**)। 2 × 3.4 = 6.8 kHz, আর আমাদের আছে 8 kHz। তাই ঠিক আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 27.2 kbps আসে 3.4 × 8 করলে। এখানে sampling rate-এর বদলে signal-এর frequency বসানো হয়েছে।
   - (b) 56.0 kbps আসে 8000 × 7 করলে, মানে sample-এ 7 bit ধরলে।
   - (d) 128.0 kbps আসে 8000 × 16 করলে, মানে sample-এ 16 bit ধরলে।

   **পরীক্ষার জন্য মনে রাখুন**

   - PCM bit rate = sampling rate × প্রতি sample-এর bit।
   - Nyquist sampling rate = 2 × সর্বোচ্চ frequency।
   - n bit দিয়ে level হয় 2ⁿ টি।
   - একটি digital telephone channel = **64 kbps** (নাম DS0)। T1 = 24টি channel, 1.544 Mbps। E1 = 32টি channel, 2.048 Mbps।

   </blockquote>
   </details>

2. **If a channel has a bandwidth of 3 MHz and a Signal-to-Noise Ratio (SNR) of 31 (or approximately 15 dB), what is the theoretical maximum channel capacity according to Shannon's Capacity Theorem?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 793]*  
   (a) 3 Mbps  
   (b) 12 Mbps  
   (c) 15 Mbps  
   (d) 30 Mbps

   answer: c — 15 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 15 Mbps।** Shannon-এর নিয়মে 3 MHz-এর প্রতি Hz-এ এখানে 5 bit যেতে পারে, তাই 3 × 5 = 15 Mbps।

   **আগে বেসিকটা বুঝি**

   Channel-কে একটি রাস্তা ভাবুন, যেখানে bit চলে। কত bit যেতে পারবে তা দুটি জিনিসের উপর নির্ভর করে:

   - **Bandwidth (B):** রাস্তা কত চওড়া। মাপা হয় Hz-এ। এখানে 3 MHz = 3 × 10⁶ Hz।
   - **SNR (Signal-to-Noise Ratio):** আসল signal গোলমালের (noise) চেয়ে কত গুণ জোরালো। এখানে 31, মানে signal noise-এর 31 গুণ।

   **Channel capacity (C)** হলো ভুল ছাড়া সেকেন্ডে সর্বোচ্চ কত bit পাঠানো সম্ভব। Shannon এর সূত্র দিয়েছেন:

   $$C = B \log_2(1 + SNR)$$

   এখানে log₂ মানে: 2-কে কতবার গুণ করলে সংখ্যাটি পাওয়া যায়। যেমন 2 × 2 × 2 = 8, তাই log₂ 8 = 3।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 1 + SNR = 1 + 31 = 32।
   - ধাপ ২: 2 × 2 × 2 × 2 × 2 = 32, মানে পাঁচটি 2। তাই log₂ 32 = 5।
   - ধাপ ৩: C = 3 × 10⁶ × 5 = 15 × 10⁶ bps = **15 Mbps**।

   প্রশ্নের "15 dB" নতুন কোনো তথ্য নয়। এটি 31-কেই অন্য এককে লেখা: 10 × log₁₀ 31 ≈ 14.9 dB। সূত্রে dB মান নয়, সাধারণ সংখ্যা 31-ই বসবে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3 Mbps: শুধু bandwidth-এর সংখ্যা, 5 দিয়ে গুণ করা হয়নি।
   - (b) 12 Mbps: log₂-এর মান 4 ধরলে আসে, মানে SNR 15 হলে।
   - (d) 30 Mbps: 15-এর দ্বিগুণ। Shannon-এর সূত্রে ভুল করে Nyquist-এর 2 গুণ বসালে এটি আসে।

   **পরীক্ষার জন্য মনে রাখুন**

   | কখন | সূত্র |
   |---|---|
   | Noise আছে, SNR দেওয়া (Shannon) | $C = B\log_2(1+SNR)$ |
   | Noise নেই, signal level L দেওয়া (Nyquist) | $C = 2B\log_2 L$ |
   | SNR dB-তে দেওয়া | $SNR = 10^{dB/10}$ |

   - SNR-এর জনপ্রিয় মান 3, 7, 15, 31, 63। এতে 1 যোগ করলে 4, 8, 16, 32, 64 হয়, log₂ যথাক্রমে 2, 3, 4, 5, 6।

   </blockquote>
   </details>

3. **What is the definition of "Throughput" in networking?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 864]*  
   (a) The theoretical maximum speed of the medium  
   (b) The actual amount of data successfully transferred over a period  
   (c) The time it takes for a packet to travel to the destination  
   (d) The number of errors on the line

   answer: b — The actual amount of data successfully transferred over a period  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) The actual amount of data successfully transferred over a period।** Throughput মানে নির্দিষ্ট সময়ে সত্যি সত্যি যতটুকু data পৌঁছাল।

   **আগে বেসিকটা বুঝি**

   একটি মহাসড়ক ভাবুন। রাস্তাটি এমন যে ঘণ্টায় সর্বোচ্চ 1000টি গাড়ি যেতে পারে। কিন্তু জ্যাম আর দুর্ঘটনার কারণে আজ গেল 600টি।

   - 1000 হলো রাস্তার ক্ষমতা। Network-এ এর নাম **bandwidth**।
   - 600 হলো আসলে যা গেল। Network-এ এর নাম **throughput**।

   **এবার প্রশ্নটা সমাধান করি**

   ![100 Mbps bandwidth-এর পাইপের ভেতরে 60 Mbps আসল throughput সবুজ রঙে দেখানো](images/computer-networks-bandwidth-vs-throughput-0358.svg)
   *পুরো পাইপটি bandwidth, আর সবুজ অংশটুকু throughput।*

   - ধাপ ১: ধরুন আপনার line 100 Mbps। এটি bandwidth।
   - ধাপ ২: একটি 75 MB file নামাতে 10 সেকেন্ড লাগল। 75 MB = 75 × 8 = 600 megabit।
   - ধাপ ৩: Throughput = 600 ÷ 10 = 60 Mbps। কাগজে 100 Mbps, কিন্তু বাস্তবে 60 Mbps পেলেন।
   - ধাপ ৪: অপশনের "actual" আর "successfully transferred" কথা দুটি ঠিক এই বাস্তব হিসাবকেই বোঝায়।

   ভিড় (congestion), হারানো packet আবার পাঠানো, আর দেরির কারণে throughput সাধারণত bandwidth-এর চেয়ে কম হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Theoretical maximum speed হলো **bandwidth**।
   - (c) Packet পৌঁছাতে যত সময় লাগে তা হলো **latency** বা delay।
   - (d) Line-এ ভুলের হিসাব হয় **bit error rate** (BER) দিয়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   | শব্দ | সহজ মানে | একক |
   |---|---|---|
   | Bandwidth | সর্বোচ্চ ক্ষমতা | bps বা Hz |
   | Throughput | আসলে যা পৌঁছাল | bps |
   | Goodput | throughput থেকে header ও পুনরায় পাঠানো data বাদ দিলে যে কাজের data থাকে | bps |
   | Latency | পৌঁছানোর দেরি | ms |
   | Jitter | দেরির কমবেশি হওয়া | ms |

   - ক্রম: goodput ≤ throughput ≤ bandwidth।
   - Video call-এ jitter বেশি হলে কথা কেটে কেটে আসে।

   </blockquote>
   </details>

4. **A signal has a frequency range of 300 Hz to 3400 Hz. A Pulse Code Modulation (PCM) system is used to digitize the signal. The maximum quantization error is \\pm\\Delta/2 = \\pm 1\\% full scale, and the signal voltage ranges from -1 V to +1 V. Determine the number of bits per sample (n) and the bit rate of the PCM system.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 237]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: n = 6 bit প্রতি sample, bit rate = 40.8 kbps।** অনুমোদিত ভুলের ভেতরে থাকতে অন্তত 50টি level লাগে, সেজন্য 6 bit, আর সেকেন্ডে 6800টি sample নিতে হয়।

   **আগে বেসিকটা বুঝি**

   **PCM** (Pulse Code Modulation) analog ঢেউকে 0 ও 1-এ বদলায়। একটু পরপর ঢেউয়ের উচ্চতা মাপা হয় (**sampling**), মাপটি কাছের একটি নির্দিষ্ট ধাপে বসানো হয় (**quantization**), তারপর ধাপের নম্বর bit-এ লেখা হয় (**encoding**)।

   - **Level (L):** মোট কয়টি ধাপ আছে। n bit দিয়ে 2ⁿ টি ধাপ বোঝানো যায়।
   - **Δ (step size):** পাশাপাশি দুটি ধাপের ফাঁক।
   - **Quantization error:** আসল মান আর ধাপের মানের তফাত। দুই ধাপের ঠিক মাঝখানে মান পড়লে ভুল সবচেয়ে বেশি, আর তা ফাঁকের অর্ধেক, অর্থাৎ **Δ/2**।
   - **Full scale:** signal মোট যতখানি জুড়ে ওঠানামা করে। এখানে −1 V থেকে +1 V, মানে 2 V।

   **এবার প্রশ্নটা সমাধান করি**

   প্রথমে n:

   - ধাপ ১: সর্বোচ্চ ভুল Δ/2 = 2 V-এর 1% = 0.02 V।
   - ধাপ ২: তাহলে Δ = 2 × 0.02 = 0.04 V।
   - ধাপ ৩: 2 V-কে 0.04 V-এর ফাঁকে ভাগ করলে L = 2 ÷ 0.04 = 50টি level।
   - ধাপ ৪: 5 bit দিলে 2⁵ = 32, কম পড়ে। 6 bit দিলে 2⁶ = 64, যথেষ্ট। তাই **n = 6**।

   এবার bit rate:

   - ধাপ ৫: সর্বোচ্চ frequency 3400 Hz। **Nyquist theorem** বলে, sample নিতে হবে এর অন্তত দ্বিগুণ হারে: 2 × 3400 = 6800 sample/s।
   - ধাপ ৬: Bit rate = 6800 × 6 = 40,800 bps = **40.8 kbps**।

   **একটি সতর্কতা:** কেউ কেউ full scale বলতে শুধু এক পাশের 1 V ধরেন। তখন Δ = 0.02 V, L = 100, n = 7 এবং bit rate = 6800 × 7 = 47.6 kbps। এখানে signal-এর পুরো সীমা −1 V থেকে +1 V দেওয়া আছে, তাই 2 V ধরে 6 bit-ই মূল উত্তর। পরীক্ষার খাতায় কোনটি ধরেছেন তা লিখে দিন।

   **পরীক্ষার জন্য মনে রাখুন**

   - সর্বোচ্চ quantization error = Δ/2, আর Δ = full scale ÷ L।
   - Level-এর হিসাব 2-এর ঘাত না হলে পরের বড় ঘাত নিন, যেমন 50 → 64।
   - Bit rate = n × sampling rate।
   - 300 Hz এখানে কাজে লাগে না। সাধারণ নিয়মে শুধু সর্বোচ্চ frequency দেখা হয়।
   - একটি bit বাড়ালে level দ্বিগুণ হয়, ভুল অর্ধেক হয়।
   - বাস্তব telephone-এ 8000 sample/s × 8 bit = 64 kbps।

   </blockquote>
   </details>

5. **Which one below is the most bandwidth efficient digital modulation?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 849]*  
   (a) BPSK  
   (b) QPSK  
   (c) FSK  
   (d) 16 QAM

   answer: d — 16 QAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 16 QAM।** এটি প্রতিবারে 4টি bit পাঠায়, বাকি অপশনগুলো পাঠায় 1 বা 2টি।

   **আগে বেসিকটা বুঝি**

   Radio wave দিয়ে 0 আর 1 পাঠাতে হলে wave-এর কিছু একটা বদলাতে হয়। এই বদলানোর নাম **modulation**। বদলানো যায় তিনটি জিনিস: **amplitude** (ঢেউয়ের উচ্চতা), **frequency** (ঢেউ কত ঘন) আর **phase** (ঢেউ কোন জায়গা থেকে শুরু)।

   - **Symbol:** wave-এর একেকটি আলাদা অবস্থা। একবারে একটি symbol যায়।
   - **Bandwidth efficiency:** একই bandwidth-এ কে বেশি bit পাঠাতে পারে। একক bps/Hz।

   Symbol-এর ধরন যত বেশি, একটি symbol তত বেশি bit বোঝায়। যেমন 4 রকম symbol থাকলে সেগুলো 00, 01, 10, 11 বোঝাতে পারে, মানে symbol-প্রতি 2 bit।

   ![BPSK-তে 2টি, QPSK-তে 4টি ও 16-QAM-এ 16টি বিন্দু; bit যথাক্রমে 1, 2 ও 4](images/computer-networks-constellation-compare-0360.svg)
   *প্রতিটি বিন্দু একটি symbol। বিন্দু যত বেশি, প্রতি symbol-এ bit তত বেশি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: BPSK-তে 2টি symbol, 2¹ = 2, তাই 1 bit।
   - ধাপ ২: QPSK-তে 4টি symbol, 2² = 4, তাই 2 bit।
   - ধাপ ৩: 16-QAM-এ 16টি symbol, 2⁴ = 16, তাই **4 bit**।
   - ধাপ ৪: তিনটির symbol পাঠানোর জায়গা সমান ধরলে 16-QAM সবচেয়ে বেশি data পাঠায়, প্রায় 4 bps/Hz।

   এর দামও আছে। ছবিতে দেখুন, 16-QAM-এর বিন্দুগুলো খুব কাছাকাছি। সামান্য noise এলেই এক বিন্দুকে আরেকটি মনে হতে পারে। তাই এর জন্য পরিষ্কার ও জোরালো signal লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) BPSK: প্রায় 1 bps/Hz। Noise ভালো সামলায়, কিন্তু bit কম।
   - (b) QPSK: প্রায় 2 bps/Hz, 16-QAM-এর অর্ধেক।
   - (c) FSK: 0 ও 1-এর জন্য আলাদা frequency লাগে, তাই বরং বেশি bandwidth খরচ হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Modulation | Symbol (M) | Bit (log₂ M) |
   |---|---|---|
   | BPSK | 2 | 1 |
   | QPSK | 4 | 2 |
   | 8-PSK | 8 | 3 |
   | 16-QAM | 16 | 4 |
   | 64-QAM | 64 | 6 |
   | 256-QAM | 256 | 8 |

   - ASK বদলায় amplitude, FSK frequency, PSK phase, **QAM** amplitude ও phase দুটিই।
   - M বাড়লে bandwidth efficiency বাড়ে, কিন্তু বেশি SNR লাগে।

   </blockquote>
   </details>

6. **The main disadvantage of TDM over FDM is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) Higher BW requirement  
   (b) Noise immunity  
   (c) Complex Synchronization  
   (d) Limited frequency usage

   answer: c — Complex Synchronization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Complex Synchronization।** TDM-এ পাঠানো ও নেওয়ার দুই পাশের ঘড়ি নিখুঁতভাবে মেলাতে হয়, FDM-এ সেটা লাগে না।

   **আগে বেসিকটা বুঝি**

   **Multiplexing** মানে একটি line দিয়ে অনেকের signal পাঠানো। দুটি পরিচিত উপায়:

   - **FDM** (Frequency Division Multiplexing): সবাই একসঙ্গে পাঠায়, তবে প্রত্যেকের আলাদা frequency। যেমন radio station, একই সময়ে সবাই চলে কিন্তু frequency আলাদা।
   - **TDM** (Time Division Multiplexing): সবাই পালা করে পাঠায়। নিজের পালায় একজন পুরো line পায়। এই ছোট্ট পালার নাম **time slot**।

   ![বামে FDM: A, B, C আলাদা frequency band-এ একসঙ্গে; ডানে TDM: A, B, C পালা করে time slot-এ](images/computer-networks-fdm-vs-tdm-0361.svg)
   *বামে ভাগ হয়েছে frequency, ডানে ভাগ হয়েছে সময়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: TDM-এ line-এ আসে A, B, C, A, B, C ...। গ্রাহক যন্ত্রকে জানতে হবে এই মুহূর্তে কার পালা।
   - ধাপ ২: তার ঘড়ি সামান্য এগিয়ে বা পিছিয়ে গেলে A-র bit চলে যাবে B-র কাছে।
   - ধাপ ৩: তাই দুই পাশের ঘড়ি মিলিয়ে রাখতে হয়, এজন্য বাড়তি sync bit-ও পাঠাতে হয়। এই ঘড়ি মেলানোর কাজটিই **synchronization**, আর এটি জটিল।
   - ধাপ ৪: FDM-এ সবাই সব সময়ই পাঠাচ্ছে। নিজের frequency ধরলেই চলে, পালার হিসাব নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) বাড়তি bandwidth নষ্ট হয় বরং FDM-এ। সেখানে band-গুলোর মাঝে ফাঁকা **guard band** রাখতে হয়।
   - (b) Noise immunity মানে গোলমাল সহ্য করার ক্ষমতা। এটি সুবিধা, অসুবিধা নয়।
   - (d) Frequency ভাগ করে সীমিত অংশ দেওয়া হয় FDM-এ। TDM-এ প্রত্যেকে নিজের পালায় পুরো bandwidth পায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | FDM | TDM |
   |---|---|---|
   | কী ভাগ হয় | frequency | সময় |
   | মাঝের ফাঁকা অংশ | guard band | guard time |
   | Synchronization | লাগে না | লাগে |
   | Signal | analog | মূলত digital |
   | উদাহরণ | radio, TV | T1/E1 telephone line |

   - **WDM** হলো optical fibre-এ আলোর জন্য FDM।

   </blockquote>
   </details>

7. **Channel capacity (in kbps) of band limited Gaussian Channel (SNR = 15 bandwidth = 16 kHz) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) 32  
   (b) 64  
   (c) 18  
   (d) 128

   answer: b — 64  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 64।** Bandwidth 16 kHz, আর SNR 15 হলে প্রতি Hz-এ 4 bit যেতে পারে, তাই 16 × 4 = 64 kbps।

   **আগে বেসিকটা বুঝি**

   "Band limited Gaussian Channel" শুনতে কঠিন, কিন্তু মানে সহজ:

   - **Band limited:** channel-এর bandwidth নির্দিষ্ট, এখানে 16 kHz। এর বাইরের frequency যেতে পারে না।
   - **Gaussian:** channel-এ এলোমেলো গোলমাল (random noise) আছে।
   - **SNR = 15:** signal-এর শক্তি noise-এর 15 গুণ।
   - **Channel capacity:** ভুল ছাড়া সেকেন্ডে সর্বোচ্চ কত bit পাঠানো যায়।

   Noise থাকা channel-এর জন্য **Shannon–Hartley** সূত্র লাগে:

   $$C = B \log_2(1 + SNR)$$

   log₂ 16 মানে 2-কে কতবার গুণ করলে 16 হয়। 2 × 2 × 2 × 2 = 16, তাই 4।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 1 + SNR = 1 + 15 = 16।
   - ধাপ ২: log₂ 16 = 4।
   - ধাপ ৩: C = 16 kHz × 4 = **64 kbps**।

   উত্তর kbps-এ চাওয়া হয়েছে, আর bandwidth kHz-এ দেওয়া। তাই 16-কে 16000 বানানোর দরকার নেই, সরাসরি kbps চলে আসে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 32 আসে 16 × 2 করলে, মানে SNR-এর হিসাব বাদ দিয়ে শুধু দ্বিগুণ করলে।
   - (c) 18-এর কোনো সূত্র নেই। 16-এর সঙ্গে 2 যোগ করলে যা হয়, এটি তা-ই।
   - (d) 128 আসে 2 × 16 × 4 করলে। এখানে Nyquist-এর 2 ভুল করে Shannon-এ ঢুকে গেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রশ্নে **SNR** থাকলে Shannon: $C = B\log_2(1+SNR)$। সামনে কোনো 2 নেই।
   - প্রশ্নে **signal level** ও noiseless থাকলে Nyquist: $C = 2B\log_2 L$।
   - SNR dB-তে দেওয়া থাকলে আগে সাধারণ সংখ্যায় নিন: 10 dB = 10, 20 dB = 100, 30 dB = 1000।
   - SNR যা-ই থাকুক, 1 যোগ করতে ভুলবেন না। log₂ 15 নয়, log₂ 16।

   </blockquote>
   </details>

8. **If the and modulating signal frequencies are 1 MHz and 10 kHz respectively, what is the required bandwidth for Amplitude modulated signal?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 860]*  
   (a) 5 kHz  
   (b) 10 kHz  
   (c) 20 kHz  
   (d) 2 MHz

   answer: c — 20 kHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 20 kHz।** AM signal-এর bandwidth হলো modulating frequency-র দ্বিগুণ: 2 × 10 kHz = 20 kHz।

   **আগে বেসিকটা বুঝি**

   গলার আওয়াজের মতো কম frequency-র signal একা বাতাসে বেশি দূর যায় না। তাই একে একটি উঁচু frequency-র wave-এর "কাঁধে" চাপিয়ে পাঠানো হয়।

   - **Carrier:** বহনকারী wave। এখানে 1 MHz = 1000 kHz।
   - **Modulating signal:** আসল বার্তা। এখানে 10 kHz।
   - **AM (Amplitude Modulation):** বার্তা অনুযায়ী carrier-এর উচ্চতা (amplitude) বাড়ানো-কমানো।
   - **Bandwidth:** signal যত frequency জুড়ে থাকে, অর্থাৎ সবচেয়ে বেশি আর সবচেয়ে কম frequency-র বিয়োগফল।

   প্রশ্নে "If the and modulating" ছাপায় একটি শব্দ বাদ পড়েছে। হবে "If the **carrier** and modulating"।

   **এবার প্রশ্নটা সমাধান করি**

   AM করলে carrier-এর দুই পাশে দুটি নতুন frequency তৈরি হয়। এদের নাম **sideband**।

   ![990 kHz-এ lower sideband, 1000 kHz-এ carrier, 1010 kHz-এ upper sideband; মোট চওড়া 20 kHz](images/computer-networks-am-sidebands-0363.svg)
   *দুই sideband-এর মাঝের দূরত্বটাই bandwidth।*

   - ধাপ ১: উপরের sideband = 1000 + 10 = 1010 kHz।
   - ধাপ ২: নিচের sideband = 1000 − 10 = 990 kHz।
   - ধাপ ৩: Bandwidth = 1010 − 990 = **20 kHz**।

   লক্ষ করুন, carrier-এর 1000 বিয়োগে কেটে গেল। Carrier শুধু বলে signal কোথায় বসবে, কতটা চওড়া হবে তা নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 5 kHz হলো 10 kHz-এর অর্ধেক। AM-এ এমন নিয়ম নেই।
   - (b) 10 kHz হয় শুধু একটি sideband পাঠালে। সেই পদ্ধতির নাম SSB।
   - (d) 2 MHz আসে বার্তার বদলে carrier-কে দ্বিগুণ করলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | Bandwidth |
   |---|---|
   | AM (carrier + দুই sideband) | 2 fₘ |
   | DSB-SC (carrier ছাড়া দুই sideband) | 2 fₘ |
   | SSB (এক sideband) | fₘ |
   | FM (Carson's rule) | 2(Δf + fₘ) |

   - এখানে fₘ = বার্তার সর্বোচ্চ frequency, Δf = FM-এ carrier frequency সর্বোচ্চ যতটা সরে।

   </blockquote>
   </details>

9. **A communication channel has a signal power of P_s = 50\\text\{ mW\} and a noise power of P_n = 5\\text\{ mW\}** *[DPDC Junior Assistant Manager 27.06.2025 BTBX 85 (ET: BUET)]*  
   a) Find the Signal-to-Noise Ratio (SNR) in linear form and decibels  
   (dB) .  
   b) If the bandwidth of the channel is B=3 MHz, calculate the channel capacity using Shannon's formula.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) SNR = 10, অর্থাৎ 10 dB; (b) capacity প্রায় 10.38 Mbps।** Signal noise-এর 10 গুণ জোরালো, আর এই মান Shannon-এর সূত্রে বসালে capacity পাওয়া যায়।

   এটি লিখিত ধরনের প্রশ্ন, এখানে বেছে নেওয়ার অপশন নেই। (a) আর (b) প্রশ্নেরই দুটি অংশ।

   **আগে বেসিকটা বুঝি**

   - **Signal power (Pₛ):** আসল বার্তার শক্তি, 50 mW।
   - **Noise power (Pₙ):** গোলমালের শক্তি, 5 mW।
   - **SNR (Signal-to-Noise Ratio):** signal noise-এর কত গুণ। যত বেশি, channel তত পরিষ্কার।
   - **Linear** মানে সাধারণ সংখ্যা, যেমন 10 গুণ।
   - **Decibel (dB)** একই অনুপাত লেখার আরেকটি একক। বড় সংখ্যাকে ছোট করে লিখতে log₁₀ ব্যবহার করে। log₁₀ 10 মানে 10-কে কতবার গুণ করলে 10 হয়: 1 বার।
   - **Channel capacity:** ভুল ছাড়া সেকেন্ডে সর্বোচ্চ যত bit পাঠানো যায়।

   **এবার প্রশ্নটা সমাধান করি**

   (a) SNR:

   - ধাপ ১: SNR = 50 mW ÷ 5 mW = **10**। mW কেটে যায়, তাই কোনো একক নেই।
   - ধাপ ২: dB-তে = 10 × log₁₀ 10 = 10 × 1 = **10 dB**।

   (b) Capacity, Shannon-এর সূত্রে:

   $$C = B \log_2(1 + SNR)$$

   - ধাপ ৩: B = 3 MHz = 3 × 10⁶ Hz। 1 + SNR = 11।
   - ধাপ ৪: log₂ 11 বের করতে calculator-এ log 11 ÷ log 2 = 1.0414 ÷ 0.3010 ≈ 3.459।
   - ধাপ ৫: C = 3 × 10⁶ × 3.459 ≈ 10.38 × 10⁶ bps = **10.38 Mbps**।

   যাচাই: log₂ 8 = 3 আর log₂ 16 = 4। 11 এদের মাঝখানে, তাই 3.459 মানানসই।

   **বাকি অপশনগুলো কেন ভুল**

   ছাপা অপশন নেই, তাই এখানে যে ভুলগুলো বেশি হয় সেগুলো দেখুন:

   - 1 যোগ করতে ভুলে গেলে log₂ 10 ≈ 3.32 হয়, উত্তর আসে 9.97 Mbps। এটি ভুল।
   - Nyquist-এর 2 গুণ বসালে 20.76 Mbps আসে। Shannon-এর সূত্রে কোনো 2 নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Shannon-এর সূত্রে সবসময় **linear** SNR বসে, dB নয়। এখানে দুটিই 10 হওয়ায় ভুল ধরা পড়ে না, অন্য প্রশ্নে পড়বে।
   - dB থেকে linear: $SNR = 10^{dB/10}$। 3 dB ≈ 2, 10 dB = 10, 20 dB = 100, 30 dB = 1000।
   - Power-এর অনুপাতে 10 log₁₀, voltage-এর অনুপাতে 20 log₁₀।
   - Calculator-এ log₂ না থাকলে: log₂ x = log x ÷ log 2।

   </blockquote>
   </details>

10. **If link transmits 4000 frames per second and each slot has 8 bits, the transmission rate of circuit of this TDM is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 8 (ET: BIBM)], [NPU PreliAna 752]*  
   a) 64 Kbps  
   b) 32 Mbps  
   c) 32 Kbps  
   d) 64 MbpS

   answer: c — 32 Kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 32 Kbps।** সেকেন্ডে 4000 বার 8টি করে bit যায়, তাই 4000 × 8 = 32,000 bit।

   **আগে বেসিকটা বুঝি**

   **TDM** (Time Division Multiplexing)-এ অনেকে মিলে একটি line পালা করে ব্যবহার করে।

   - **Slot:** একজনের একটি পালা। এখানে এক পালায় 8 bit যায়।
   - **Frame:** সবার একবার করে পালা শেষ হলে একটি frame হয়। তারপর নতুন frame শুরু।
   - **Circuit:** একজনের জন্য বরাদ্দ করা পথ, অর্থাৎ প্রতিটি frame-এ তার নিজের slot-টি।

   ট্রেনের কথা ভাবুন। প্রতি frame একটি ট্রেন, আর আপনার জন্য প্রতি ট্রেনে একটি কামরা বাঁধা। সেকেন্ডে 4000টি ট্রেন যাচ্ছে, প্রতি কামরায় 8টি bit।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সেকেন্ডে frame = 4000।
   - ধাপ ২: প্রতি frame-এ এই circuit পায় একটি slot = 8 bit।
   - ধাপ ৩: সেকেন্ডে bit = 4000 × 8 = 32,000 bps = **32 Kbps**।

   প্রশ্নে "circuit of this TDM"-এর rate চাওয়া হয়েছে, মানে একটি পথের rate। এজন্যই frame-এ মোট কয়টি slot আছে, তা না জানলেও চলে। পুরো line-এর rate চাইলে slot-এর সংখ্যা দিয়েও গুণ করতে হতো। একই প্রশ্ন UGC-NET (July 2016)-এ এসেছিল, সেখানেও উত্তর 32 Kbps।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 64 Kbps পেতে সেকেন্ডে 8000 frame লাগত।
   - (b) 32 Mbps-এ সংখ্যা ঠিক, একক ভুল। 32,000 bit মানে 32 kilobit, megabit নয়।
   - (d) 64 Mbps-এ সংখ্যা আর একক দুটিই ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - একটি circuit-এর rate = frame rate × slot-এর bit।
   - পুরো line-এর rate = frame rate × (slot সংখ্যা × slot-এর bit + বাড়তি sync bit)।
   - একটি frame-এর সময় = 1 ÷ frame rate। এখানে 1 ÷ 4000 s = 250 µs।
   - T1 line-এর হিসাব: 8000 × (24 × 8 + 1) = 1.544 Mbps।
   - **Synchronous TDM:** কারও data না থাকলেও তার slot থাকে, তাই slot নষ্ট হতে পারে। **Statistical TDM:** যার data আছে শুধু সে slot পায়।

   </blockquote>
   </details>

11. **Assume we need to download text documents at the rate of 100 pages per second. A page is an average of 24 lines with 80 characters in each line and one character requires 8 bits. What is the required bit rate of the channel?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*  
   a) 25600 bps  
   b) 25800 bps  
   c) 4000 bps  
   d) 10000 bps

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 1,536,000 bps (1.536 Mbps)। ছাপা চারটি অপশনের কোনোটিই সঠিক নয়।** সেকেন্ডে 100 page-এর সব অক্ষর পাঠাতে এতগুলো bit লাগে।

   **আগে বেসিকটা বুঝি**

   - **Bit:** data-র সবচেয়ে ছোট একক, 0 বা 1।
   - **Character:** একটি অক্ষর, সংখ্যা বা চিহ্ন। প্রশ্নে বলা আছে, একটি character রাখতে 8 bit লাগে।
   - **Bit rate:** প্রতি সেকেন্ডে কত bit পাঠাতে হবে। একক bps (bits per second)।

   তাহলে কাজটা শুধু গোনা: এক সেকেন্ডে যত page, তাতে মোট কত bit?

   **এবার প্রশ্নটা সমাধান করি**

   ছোট থেকে বড়র দিকে যাই:

   - ধাপ ১: একটি line-এ 80 character, একটি page-এ 24 line। এক page-এ character = 24 × 80 = 1,920।
   - ধাপ ২: এক page-এ bit = 1,920 × 8 = 15,360।
   - ধাপ ৩: সেকেন্ডে 100 page, তাই bit = 15,360 × 100 = **1,536,000 bps**।
   - ধাপ ৪: 1 Mbps = 10 লাখ bps, তাই এটি = **1.536 Mbps**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 25600 bps, (b) 25800 bps, (d) 10000 bps: এক সেকেন্ডে দুই page-ও পাঠানো যায় না, কারণ দুই page-এই লাগে 30,720 bit।
   - (c) 4000 bps: এতে সেকেন্ডে এক page-ও হয় না।

   মনে হয় অন্য কোনো প্রশ্নের অপশন ভুল করে এখানে বসেছে। একই প্রশ্ন অন্য পরীক্ষায় 1.536 Mbps অপশনসহ এসেছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bit rate = সেকেন্ডে page × line × character × প্রতি character-এর bit।
   - 1 kbps = 1,000 bps, 1 Mbps = 1,000,000 bps। Data পাঠানোর হিসাবে 1024 নয়, 1000 ধরা হয়।
   - প্রশ্নে byte দেওয়া থাকলে আগে 8 দিয়ে গুণ করে bit বানান।
   - দ্রুত যাচাই: 100 × 24 × 80 × 8, শেষ উত্তর 15 লাখের একটু বেশি হওয়ার কথা।

   </blockquote>
   </details>

12. **What is the propagation time for a 2.5-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4 \times 10^8\text{ m/s}.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 923]*  
   (a) 50ms  
   (b) 0.020ms  
   (c) 100ms  
   (d) 0.040ms

   answer: a — 50ms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 50ms।** Propagation time হলো দূরত্ব ÷ গতি। 12,000 km পথ 2.4 × 10⁸ m/s গতিতে যেতে লাগে 0.05 সেকেন্ড।

   **আগে বেসিকটা বুঝি**

   Message পাঠাতে দুটি আলাদা সময় লাগে। একটি ট্রেনের কথা ভাবুন:

   - **Transmission time:** পুরো ট্রেনটি station থেকে বের হতে যত সময়। ট্রেন যত লম্বা (message যত বড়), সময় তত বেশি। সূত্র: message size ÷ bandwidth।
   - **Propagation time:** ট্রেনের মাথা এক শহর থেকে আরেক শহরে যেতে যত সময়। এটি শুধু **দূরত্ব** আর **গতি**র উপর নির্ভর করে।

   প্রশ্ন চেয়েছে propagation time। তাই 2.5 kbyte আর 1 Gbps এখানে কাজে লাগবে না, এগুলো বিভ্রান্ত করার জন্য দেওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: দূরত্ব = 12,000 km = 12,000 × 1000 m = 1.2 × 10⁷ m।
   - ধাপ ২: গতি = 2.4 × 10⁸ m/s।
   - ধাপ ৩: সময় = 1.2 × 10⁷ ÷ 2.4 × 10⁸ = 0.05 s।
   - ধাপ ৪: 1 s = 1000 ms, তাই 0.05 s = **50 ms**।

   তুলনার জন্য transmission time-ও দেখি: 2.5 kbyte = 2500 × 8 = 20,000 bit। 20,000 ÷ 10⁹ = 0.00002 s = 0.020 ms। অর্থাৎ এখানে প্রায় পুরো সময়টাই যায় পথ পাড়ি দিতে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 0.020 ms হলো **transmission time**। এটিই মূল ফাঁদ।
   - (c) 100 ms হলো যাওয়া-আসা দুটো মিলিয়ে (round trip) সময়।
   - (d) 0.040 ms হলো transmission time-এর দ্বিগুণ।

   **পরীক্ষার জন্য মনে রাখুন**

   | সময় | সূত্র | কীসের উপর নির্ভর |
   |---|---|---|
   | Propagation | দূরত্ব ÷ গতি | দূরত্ব, মাধ্যম |
   | Transmission | message size ÷ bandwidth | message-এর আকার, bandwidth |
   | Queuing | সূত্রে বাঁধা নয় | router-এ ভিড় |

   - **Latency** = propagation + transmission + queuing + processing time।
   - ছোট message ও দূরের পথে propagation বড় হয়। বড় file ও ধীর line-এ transmission বড় হয়।
   - Bandwidth বাড়ালে propagation time কমে না।

   </blockquote>
   </details>

13. **What is the maximum data rate of a channel with a bandwidth of 200 KHz if we use four levels of digital signaling?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 928]*  
   (a) 400 Kbps  
   (b) 800 Kbps  
   (c) 1000 Kbps  
   (d) 1200 Kbps

   answer: b — 800 Kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 800 Kbps।** 200 kHz channel-এ সেকেন্ডে সর্বোচ্চ 4 লাখ বার signal বদলানো যায়, আর চার level থাকলে প্রতিবারে 2 bit যায়।

   **আগে বেসিকটা বুঝি**

   - **Bandwidth:** channel কত frequency জুড়ে signal নিতে পারে। এখানে 200 kHz।
   - **Signal level:** signal-এর কয়টি আলাদা উচ্চতা (voltage) ব্যবহার হচ্ছে।

   Level আর bit-এর সম্পর্ক দেখুন। 2টি level থাকলে একটিকে 0, আরেকটিকে 1 ধরা যায়, মানে একবারে 1 bit। 4টি level থাকলে:

   | Level | বোঝায় |
   |---|---|
   | 1 | 00 |
   | 2 | 01 |
   | 3 | 10 |
   | 4 | 11 |

   মানে একবারে **2 bit**। এই "কত bit" বের করার অঙ্কই log₂ L। এখানে log₂ 4 = 2, কারণ 2 × 2 = 4।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে noise বা SNR-এর কথা নেই, আছে signal level। তাই noise ছাড়া channel-এর সূত্র, **Nyquist bit rate**:

   $$\text{Bit rate} = 2 \times B \times \log_2 L$$

   - ধাপ ১: Nyquist দেখিয়েছেন, B Hz channel-এ সেকেন্ডে সর্বোচ্চ 2B বার signal বদলানো যায়। 2 × 200,000 = 400,000 বার।
   - ধাপ ২: প্রতিবারে bit = log₂ 4 = 2।
   - ধাপ ৩: Bit rate = 400,000 × 2 = 800,000 bps = **800 Kbps**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 400 Kbps হয় 2টি level থাকলে, বা log₂ L দিয়ে গুণ করতে ভুলে গেলে।
   - (c) 1000 Kbps দেওয়া সংখ্যাগুলো থেকে কোনো সূত্রেই আসে না।
   - (d) 1200 Kbps হয় 8টি level থাকলে, কারণ log₂ 8 = 3।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Level** দেওয়া, noise নেই → Nyquist: $2B\log_2 L$।
   - **SNR** দেওয়া, noise আছে → Shannon: $B\log_2(1+SNR)$।
   - Level দ্বিগুণ করলে speed দ্বিগুণ হয় না, শুধু প্রতিবারে 1 bit বাড়ে।
   - Level ইচ্ছামতো বাড়ানো যায় না। Level বেশি কাছাকাছি হলে receiver ভুল পড়ে।

   </blockquote>
   </details>

14. **Suppose we want to download text documents at the rate of 100 pages per second. Assume that a page consists of an average of 24 lines with 80 characters in each line. What is the required bit rate of the channel?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. 182 kbps  
   b. 512 kbps  
   c. 1.248 Mbps  
   d. 1.536 Mbps

   answer: d — 1.536 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 1.536 Mbps।** সেকেন্ডে 100 page-এ যত অক্ষর আছে, প্রতিটির জন্য 8 bit ধরলে এটিই আসে।

   **আগে বেসিকটা বুঝি**

   **Bit rate** মানে প্রতি সেকেন্ডে কতগুলো bit (0 বা 1) পাঠাতে হবে। Text file-এ থাকে character, মানে অক্ষর, সংখ্যা, ফাঁকা জায়গা ইত্যাদি।

   প্রশ্নে একটি তথ্য নেই: একটি character-এ কত bit। না বলা থাকলে **8 bit** (1 byte) ধরা হয়। এই অঙ্কটি Forouzan-এর networking বইয়ের পরিচিত উদাহরণ, সেখানেও 8 bit-ই ধরা।

   **এবার প্রশ্নটা সমাধান করি**

   | ধাপ | হিসাব | ফল |
   |---|---|---|
   | ১. এক page-এ character | 24 line × 80 | 1,920 |
   | ২. এক page-এ bit | 1,920 × 8 | 15,360 |
   | ৩. সেকেন্ডে bit | 15,360 × 100 page | 1,536,000 |

   ধাপ ৪: 1 Mbps = 1,000,000 bps। তাই 1,536,000 bps = **1.536 Mbps**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 182 kbps অনেক কম। এতে character-প্রতি 1 bit-ও পড়ে না (192,000 character-এর জন্য 182,000 bit)।
   - (b) 512 kbps হলে character-প্রতি মাত্র প্রায় 2.7 bit পড়ে।
   - (c) 1.248 Mbps হলে character-প্রতি 6.5 bit, আধা bit বলে কিছু নেই।

   এভাবে উল্টো ভাগ করে দেখাও একটি ভালো যাচাই: 1,536,000 ÷ 192,000 = ঠিক 8।

   **পরীক্ষার জন্য মনে রাখুন**

   - সব সংখ্যা গুণ করুন: page/s × line × character × bit।
   - প্রশ্নে "7-bit ASCII" বলা থাকলে 8-এর বদলে 7: 100 × 24 × 80 × 7 = 1.344 Mbps।
   - kbps, Mbps-এ ছোট "b" মানে **bit**। বড় "B" মানে **byte** (8 bit)।
   - কাছাকাছি আরেকটি পরিচিত অঙ্ক: digital voice = 8000 sample/s × 8 bit = 64 kbps।

   </blockquote>
   </details>

15. **Consider a 50 Mbps satellite channel with a 500 milliseconds round top propagation delay. If the sender wants to transmit 1000 bit frames, how much time will it take for the receiver to receive the frame?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. 250 milliseconds  
   b. 20 milliseconds  
   c. 520 milliseconds  
   d. 270 milliseconds

   answer: a — 250 milliseconds  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 250 milliseconds।** Frame-টি line-এ তুলতে প্রায় সময়ই লাগে না, আর satellite হয়ে একদিকে যেতে লাগে 500 ms-এর অর্ধেক, 250 ms।

   **আগে বেসিকটা বুঝি**

   - **Frame:** data-র একটি প্যাকেট। এখানে 1000 bit।
   - **Round trip delay:** signal যাওয়া **এবং** ফিরে আসা মিলিয়ে সময়, 500 ms। প্রশ্নে "round top" ছাপার ভুল, হবে "round **trip**"।
   - **Propagation time:** একদিকে যেতে সময়, অর্থাৎ round trip-এর অর্ধেক।
   - **Transmission time:** frame-এর সব bit line-এ তুলতে সময় = frame size ÷ bandwidth।

   Receiver পুরো frame পায় যখন শেষ bit-টি পৌঁছায়। তাই মোট সময় = transmission time + একদিকের propagation time।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Transmission time = 1000 ÷ (50 × 10⁶) = 0.00002 s = 0.02 ms।
   - ধাপ ২: একদিকের propagation = 500 ÷ 2 = 250 ms।
   - ধাপ ৩: মোট = 0.02 + 250 = 250.02 ms ≈ **250 ms**।

   **একটি কথা জেনে রাখুন:** এটি Tanenbaum-এর বইয়ের একটি পরিচিত উদাহরণ, কিন্তু সেখানে channel **50 kbps**, এখানে ছাপা হয়েছে 50 **Mbps**। 50 kbps হলে transmission time = 1000 ÷ 50,000 = 20 ms, আর উত্তর হতো 20 + 250 = 270 ms। পরীক্ষায় আগে একক দেখুন, তারপর উত্তর দিন।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 20 ms হলো 50 kbps channel-এর শুধু transmission time।
   - (c) 520 ms হলো 50 kbps হলে sender-এর কাছে উত্তর (acknowledgement) ফিরে আসার সময়: 20 + 500।
   - (d) 270 ms শুধু 50 kbps হলে ঠিক হতো। ছাপা 50 Mbps-এ নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Receiver পাবে কখন?" → transmission + একদিকের propagation।
   - "Sender acknowledgement পাবে কখন?" → transmission + পুরো round trip।
   - Stop-and-wait (একটি frame পাঠিয়ে উত্তরের অপেক্ষা)-এ 50 kbps হলে 520 ms-এ কাজ হয় মাত্র 20 ms, প্রায় 4%। তাই satellite link-এ **sliding window** লাগে, যেখানে উত্তর না এলেও পরপর কয়েকটি frame পাঠানো যায়।

   </blockquote>
   </details>

16. **Minimum SNR PC a pulg?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) Higher Channel Bandwidth  
   b) Lower Signal Power  
   c) Higher Signal Power  
   d) None

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: নিশ্চিত করে বলা যায় না, কারণ প্রশ্নের লেখাটি নষ্ট হয়ে গেছে।** "Minimum SNR PC a pulg?" কোনো অর্থপূর্ণ বাক্য নয়, তাই একটি অপশনকে সঠিক বলে দেওয়া সৎ হবে না।

   **আগে বেসিকটা বুঝি**

   অপশনগুলো দেখে বোঝা যায়, প্রশ্নটি bandwidth, signal power আর SNR-এর সম্পর্ক নিয়ে।

   - **SNR** (Signal-to-Noise Ratio) = signal-এর শক্তি ÷ noise-এর শক্তি। ভিড়ের মধ্যে কথা বলার মতো: আপনার গলা (signal) হইচইয়ের (noise) চেয়ে কত জোরে।
   - **Bandwidth:** channel কতটা চওড়া, অর্থাৎ কত frequency জুড়ে signal যেতে পারে।
   - **Channel capacity (C):** ভুল ছাড়া সেকেন্ডে সর্বোচ্চ যত bit পাঠানো যায়।

   Shannon-এর সূত্র এই তিনটিকে জোড়া দেয়:

   $$C = B \log_2(1 + SNR)$$

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন আমাদের 6 Mbps দরকার। দুইভাবে পাওয়া যায়:

   | Bandwidth | দরকারি SNR | হিসাব |
   |---|---|---|
   | 1 MHz | 63 | 1 × log₂ 64 = 6 |
   | 2 MHz | 7 | 2 × log₂ 8 = 6 |

   Bandwidth দ্বিগুণ করতেই দরকারি SNR 63 থেকে 7-এ নেমে এল। এখান থেকে দুটি সম্ভাব্য প্রশ্ন দাঁড়ায়:

   - "কী থাকলে **কম (minimum) SNR**-এও কাজ চলে?" হলে উত্তর (a) Higher Channel Bandwidth।
   - "কী করলে **SNR বাড়ে**?" হলে উত্তর (c) Higher Signal Power।

   মূল বাক্যটি হারিয়ে যাওয়ায় কোনটি চাওয়া হয়েছিল, তা জানা যায় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Higher Channel Bandwidth: একই speed-এর জন্য কম SNR লাগে।
   - (b) Lower Signal Power: signal দুর্বল হয়, তাই SNR কমে যায়।
   - (c) Higher Signal Power: SNR বাড়ে।
   - (d) None: প্রশ্ন না জেনে এটিও নিশ্চিত করা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - SNR বাড়ে signal power বাড়ালে বা noise কমালে।
   - একই capacity ধরে রাখতে bandwidth বাড়ালে SNR কম হলেও চলে। এই ধারণা **spread spectrum**-এ কাজে লাগে।
   - SNR(dB) = 10 log₁₀ SNR। যেমন 1000 গুণ = 30 dB।

   </blockquote>
   </details>

17. **A number of signal can be carried simultaneously if each signal is modulated that a different carried frequency called:** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 172 (ET: N/A)]*  
   a) TDM  
   b) FDM  
   c) Frequency modulation  
   d) Pulse modulation

   answer: b — FDM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) FDM।** প্রতিটি signal-কে আলাদা frequency-তে বসিয়ে একসঙ্গে পাঠানোর নামই Frequency Division Multiplexing।

   **আগে বেসিকটা বুঝি**

   - **Multiplexing:** একটি line বা মাধ্যম দিয়ে একসঙ্গে অনেক signal পাঠানো।
   - **Carrier:** উঁচু frequency-র একটি wave, যা আসল signal-কে বয়ে নিয়ে যায়।
   - **Modulation:** আসল signal অনুযায়ী carrier-কে বদলানো, অর্থাৎ signal-কে carrier-এর উপর চাপানো।

   প্রশ্নে "modulated that a different carried frequency" লেখায় ছাপার ভুল আছে। মানে হবে: প্রতিটি signal আলাদা **carrier frequency**-তে modulate করা হয়।

   **এবার প্রশ্নটা সমাধান করি**

   FM radio-র কথা ভাবুন। একই সময়ে শহরের সব station অনুষ্ঠান চালাচ্ছে, সব signal একই বাতাসে ভাসছে। তবু মেশে না কেন?

   - ধাপ ১: প্রতিটি station-এর carrier frequency আলাদা, যেমন একটির 88.0 MHz, আরেকটির 89.2 MHz।
   - ধাপ ২: সবাই একই সঙ্গে পাঠায়, কিন্তু যার যার নিজের frequency band-এ থাকে।
   - ধাপ ৩: আপনার radio **filter** দিয়ে শুধু একটি band বেছে নেয়।

   প্রশ্নের দুটি সূত্র এর সঙ্গে মেলে: "**simultaneously**" (একসঙ্গে) আর "**different** carrier **frequency**"। ভাগ হচ্ছে frequency, তাই নাম **Frequency Division** Multiplexing।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) TDM-এ signal-গুলো একসঙ্গে নয়, পালা করে যায়। ভাগ হয় সময়।
   - (c) Frequency modulation (FM) একটি signal-কে একটি carrier-এ চাপানোর পদ্ধতি। এটি line ভাগ করার উপায় নয়। নামে "frequency" থাকায় এখানে অনেকে ভুল করেন।
   - (d) Pulse modulation-এ ছোট ছোট pulse-এর উচ্চতা, চওড়া বা অবস্থান বদলে signal পাঠানো হয়। এটিও multiplexing নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | কী ভাগ হয় | উদাহরণ |
   |---|---|---|
   | FDM | frequency | radio, cable TV |
   | TDM | সময় | T1/E1 telephone line |
   | WDM | আলোর রং (wavelength) | optical fibre |
   | CDM / CDMA | code | 3G mobile |

   - FDM-এ পাশাপাশি band-এর মাঝে যে ফাঁকা জায়গা থাকে, তার নাম **guard band**।
   - FDM ও WDM analog technique, TDM digital technique।

   </blockquote>
   </details>

18. **The human voice normally contains frequencies from 0 to 4000Hz. If bits per sample?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 8000 samples/second  
   b) 8000kbps  
   c) 64kbps  
   d) 64 samples/second

   answer: c — 64kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 64kbps।** গলার আওয়াজ থেকে সেকেন্ডে 8000টি মাপ নিতে হয়, প্রতিটি 8 bit-এ লিখলে হয় 64,000 bps।

   **আগে বেসিকটা বুঝি**

   প্রশ্নটি ছাপায় কেটে গেছে। বইয়ের পুরো প্রশ্নটি এমন: মানুষের গলার frequency 0 থেকে 4000 Hz। প্রতি sample-এ **8 bit** নিলে **bit rate** কত?

   - **Frequency:** ঢেউ সেকেন্ডে কতবার ওঠানামা করে।
   - **Sample:** ঢেউয়ের এক মুহূর্তের উচ্চতার মাপ।
   - **Sampling rate:** সেকেন্ডে কয়টি sample নেওয়া হচ্ছে।
   - **Bit rate:** সেকেন্ডে মোট কত bit তৈরি হচ্ছে।

   **Nyquist theorem** বলে, sampling rate হতে হবে সর্বোচ্চ frequency-র অন্তত দ্বিগুণ। কারণ একটি ঢেউ একবার ওঠে, একবার নামে। ওঠা আর নামা দুটোই ধরতে হলে প্রতি ঢেউয়ে অন্তত দুটি মাপ চাই।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সর্বোচ্চ frequency = 4000 Hz।
   - ধাপ ২: Sampling rate = 2 × 4000 = 8000 sample/s।
   - ধাপ ৩: প্রতি sample-এ 8 bit, তাই bit rate = 8000 × 8 = 64,000 bps = **64 kbps**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 8000 samples/second হলো ধাপ ২-এর ফল, মানে sampling rate। "Bits per sample" দিয়ে যে bit rate চাওয়া হয়েছে, সেটি নয়।
   - (b) 8000 kbps-এ sample-এর সংখ্যার পাশে ভুল একক বসেছে।
   - (d) 64 samples/second-এ সংখ্যাটি bit rate-এর, কিন্তু একক sample-এর। সেকেন্ডে মাত্র 64টি sample দিয়ে গলা বোঝাই যেত না।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুই ধাপের অঙ্ক: 4000 → (× 2) → 8000 sample/s → (× 8) → 64 kbps।
   - একটি digital telephone channel-এর rate **64 kbps**, নাম **DS0**।
   - T1 = 24 channel, 1.544 Mbps। E1 = 32 channel, 2.048 Mbps।
   - উত্তর বাছার আগে একক দেখুন: sample/s হলো sampling rate, bps হলো bit rate।

   </blockquote>
   </details>

19. **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 5 kHz between the channels to prevent interference?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 500 kHz  
   b) 520 kHz  
   c) 540 kHz  
   d) 525 kHz

   answer: b — 520 kHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 520 kHz।** পাঁচটি channel-এর 500 kHz-এর সঙ্গে মাঝের 4টি ফাঁকের 20 kHz যোগ হয়।

   **আগে বেসিকটা বুঝি**

   - **FDM:** একটি link-এ অনেক channel পাশাপাশি আলাদা frequency-তে পাঠানো। রাস্তার পাশাপাশি lane-এর মতো।
   - **Guard band:** দুটি channel-এর মাঝে ইচ্ছা করে রাখা ফাঁকা frequency, যাতে এক channel-এর signal পাশেরটির সঙ্গে না মেশে। রাস্তার divider-এর মতো।

   মূল কথা: ফাঁক থাকে দুই channel-এর **মাঝে**। তাই channel যতগুলো, ফাঁক তার চেয়ে একটি কম। হাতের পাঁচ আঙুল দেখুন, মাঝে ফাঁক চারটি।

   ![পাঁচটি 100 kHz channel পাশাপাশি, মাঝে চারটি 5 kHz guard band, মোট 520 kHz](images/computer-networks-fdm-guard-band-0374.svg)
   *লাল দাগগুলো গুনুন: পাঁচ channel-এর মাঝে guard band চারটি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Channel-গুলোর জন্য = 5 × 100 = 500 kHz।
   - ধাপ ২: Guard band-এর সংখ্যা = 5 − 1 = 4টি।
   - ধাপ ৩: Guard band-এর জন্য = 4 × 5 = 20 kHz।
   - ধাপ ৪: মোট = 500 + 20 = **520 kHz**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 500 kHz-এ guard band ধরাই হয়নি।
   - (c) 540 kHz আসে guard band 10 kHz হলে: 500 + 4 × 10। বইয়ের মূল উদাহরণে 10 kHz ছিল, তাই মুখস্থ করা উত্তর দিলে এখানে ভুল হবে।
   - (d) 525 kHz আসে 4টির বদলে 5টি guard band ধরলে। এটি সবচেয়ে সাধারণ ভুল।

   **পরীক্ষার জন্য মনে রাখুন**

   - মোট bandwidth = n × channel bandwidth + (n − 1) × guard band।
   - Guard band থাকে FDM-এ, **guard time** থাকে TDM-এ।
   - প্রশ্নে "between the channels" কথাটি দেখলেই (n − 1) ধরুন।

   </blockquote>
   </details>

20. **Assume we need to download text documents at the rate of 100 pages per sec. Each page contains an average of 24 lines with 80 characters in each line. If we assume that one character requires 8 bit, what is the required bit rate of the channel?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 1.92 Mbps  
   b) 1.636Mbps  
   c) 1.82 Mbps  
   d) 1.56Mbps

   answer: d — 1.56Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 1.56Mbps।** হিসাব করলে আসে ঠিক 1.536 Mbps। অপশনে এটি হুবহু নেই, সবচেয়ে কাছের মান 1.56 Mbps।

   **আগে বেসিকটা বুঝি**

   **Bit rate** মানে channel দিয়ে প্রতি সেকেন্ডে কত bit যেতে হবে। এখানে text পাঠানো হচ্ছে, আর text হলো অনেকগুলো character (অক্ষর)। প্রশ্নে বলা আছে, একটি character = 8 bit।

   তাই তিনটি প্রশ্নের উত্তর দিলেই হবে: এক page-এ কত character, সেগুলো কত bit, আর সেকেন্ডে কত page।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এক page = 24 line × 80 character = 1,920 character।
   - ধাপ ২: এক page = 1,920 × 8 = 15,360 bit।
   - ধাপ ৩: 100 page = 15,360 × 100 = 1,536,000 bit, আর এটি এক সেকেন্ডেই পাঠাতে হবে।
   - ধাপ ৪: 1,536,000 ÷ 1,000,000 = **1.536 Mbps**।

   এবার অপশনের সঙ্গে তফাত মাপি:

   | অপশন | 1.536 থেকে দূরত্ব |
   |---|---|
   | (a) 1.92 | 0.384 |
   | (b) 1.636 | 0.100 |
   | (c) 1.82 | 0.284 |
   | (d) 1.56 | **0.024** |

   (d) সবচেয়ে কাছে। সম্ভবত 1.536 লিখতে গিয়ে মাঝের 3 বাদ পড়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1.92 Mbps আসে character-প্রতি 10 bit ধরলে। প্রশ্নে 8 bit বলা আছে।
   - (b) 1.636 Mbps দেখতে 1.536-এর মতো, কিন্তু একটি অঙ্ক আলাদা। হিসাব না করলে চোখে ধোঁকা লাগে।
   - (c) 1.82 Mbps দেওয়া সংখ্যাগুলোর কোনো গুণফল নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Bit rate = page/s × line × character × bit।
   - Data পাঠানোর গতিতে 1 Mbps = 10⁶ bps, 2²⁰ নয়।
   - একই অঙ্ক অন্য পরীক্ষায় সরাসরি **1.536 Mbps** অপশন দিয়ে এসেছে। সংখ্যাটি মনে রাখার মতো।
   - Forouzan-এর বইয়ের পরিচিত উদাহরণ এটি।

   </blockquote>
   </details>

21. **Consider an extremely noisy channel in which the value of the signal-to-noise ratio is almost zero. For this channel, is the bandwidth is B then what is the channel capacity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 993]*  
   a) 0.137B  
   b) 0  
   c) 0.137  
   d) Infinity

   answer: b — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 0।** গোলমালের ভেতর signal পুরো ডুবে গেলে কোনো data-ই ঠিকভাবে পাঠানো যায় না, তাই capacity শূন্য।

   **আগে বেসিকটা বুঝি**

   - **Noise:** channel-এ ঢুকে পড়া অবাঞ্ছিত গোলমাল।
   - **SNR** (Signal-to-Noise Ratio) = signal-এর শক্তি ÷ noise-এর শক্তি। SNR প্রায় 0 মানে noise-এর তুলনায় signal প্রায় নেই বললেই চলে। যেমন বিমানের engine-এর পাশে দাঁড়িয়ে কেউ ফিসফিস করছে।
   - **Channel capacity (C):** ভুল ছাড়া সেকেন্ডে সর্বোচ্চ কত bit পাঠানো যায়।

   Noise থাকা channel-এর জন্য Shannon-এর সূত্র:

   $$C = B \log_2(1 + SNR)$$

   এখানে B হলো bandwidth। log₂ 1 মানে 2-কে কতবার গুণ করলে 1 হয়। একবারও না, কারণ 2⁰ = 1। তাই log₂ 1 = 0।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SNR ≈ 0, তাই 1 + SNR ≈ 1।
   - ধাপ ২: log₂ 1 = 0।
   - ধাপ ৩: C = B × 0 = **0**।

   লক্ষ করুন, B-এর মান যত বড়ই হোক, 0 দিয়ে গুণ করলে 0-ই থাকে। রাস্তা যত চওড়া হোক, গাড়ি দেখাই না গেলে লাভ নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0.137B পেতে SNR প্রায় 0.1 লাগত (log₂ 1.1 ≈ 0.1375)। "Almost zero" বলতে এখানে 0-ই ধরা হয়।
   - (c) 0.137-এ B-ও নেই, তাই এটি bandwidth ছাড়া অর্থহীন একটি সংখ্যা।
   - (d) Infinity হতে পারত SNR অসীম হলে, মানে noise একেবারে না থাকলে। এখানে ঠিক উল্টো অবস্থা।

   **পরীক্ষার জন্য মনে রাখুন**

   - SNR = 0 হলে C = 0। SNR = 1 হলে C = B, কারণ log₂ 2 = 1।
   - Shannon: $B\log_2(1+SNR)$, noise থাকা channel। Nyquist: $2B\log_2 L$, noise ছাড়া channel।
   - SNR = 0 আর SNR = 0 dB এক নয়। 0 dB মানে SNR = 1, তখন capacity = B।

   </blockquote>
   </details>

22. **A complex bandpass signal has a bandwidth of 300kHz. What is the minimum sampling rate for this signal?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 600,000 samples per second  
   b) 600,00 samples per second  
   c) 600kHz  
   d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) None of the above।** Bandpass signal-এর শুধু চওড়াটুকু জানা আছে, কোথায় শুরু বা শেষ তা জানা নেই। তাই sampling rate বের করা যায় না।

   **আগে বেসিকটা বুঝি**

   - **Sampling rate:** ঢেউ থেকে সেকেন্ডে কতবার মাপ নেওয়া হয়।
   - **Nyquist theorem:** sampling rate হতে হবে signal-এর **সর্বোচ্চ frequency**-র অন্তত দ্বিগুণ। খেয়াল করুন, bandwidth-এর দ্বিগুণ বলা হয়নি।
   - **Bandwidth:** সর্বোচ্চ frequency − সর্বনিম্ন frequency।

   Signal দুই ধরনের:

   - **Low-pass:** শুরু 0 Hz থেকে। তাই bandwidth আর সর্বোচ্চ frequency একই সংখ্যা।
   - **Bandpass:** শুরু 0 থেকে নয়, মাঝের কোনো জায়গা থেকে।

   **এবার প্রশ্নটা সমাধান করি**

   300 kHz চওড়া bandpass signal কোথায় কোথায় থাকতে পারে, দেখুন:

   | শুরু | শেষ (সর্বোচ্চ) | Bandwidth | সর্বোচ্চ-র দ্বিগুণ |
   |---|---|---|---|
   | 100 kHz | 400 kHz | 300 kHz | 800,000 sample/s |
   | 1000 kHz | 1300 kHz | 300 kHz | 2,600,000 sample/s |

   - ধাপ ১: দুটিরই bandwidth 300 kHz, কিন্তু দরকারি rate আলাদা।
   - ধাপ ২: প্রশ্নে শুরু বা শেষ বলা নেই, তাই সর্বোচ্চ frequency জানা যায় না।
   - ধাপ ৩: সর্বোচ্চ frequency ছাড়া Nyquist-এর নিয়ম বসানো যায় না। তাই উত্তর **None of the above**। Forouzan-এর বইয়েও এমন উদাহরণের উত্তর একই: বলা সম্ভব নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 600,000 samples per second হলো **low-pass** signal-এর উত্তর: 2 × 300,000। শুরু 0 ধরে নিলে এটি আসে।
   - (b) "600,00" সংখ্যাটিই ঠিকভাবে ছাপা হয়নি। 60,000 ধরলেও কোনো নিয়মে আসে না।
   - (c) 600 kHz আসলে (a)-র কথাই অন্য এককে বলা।

   **পরীক্ষার জন্য মনে রাখুন**

   - "**Low-pass**" থাকলে: rate = 2 × bandwidth।
   - "**Bandpass**" থাকলে ও শুধু bandwidth দেওয়া থাকলে: বলা যায় না।
   - আলাদা একটি কৌশল আছে, **bandpass sampling**। এতে বিশেষ অবস্থানে থাকা signal 2 × bandwidth হারেও sample করা যায়। তবে সেখানেও band-এর শুরু ও শেষ জানতে হয়।
   - দরকারের চেয়ে কম sample নিলে উঁচু frequency-কে নিচু বলে মনে হয়। এই ভুলের নাম **aliasing**।

   </blockquote>
   </details>

23. **Which multiplexing technique transmits digital signals?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) WDM  
   (b) FDM  
   (c) TDM  
   (d) All of the above

   answer: c — TDM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) TDM।** TDM পালা করে bit পাঠায়, তাই এটি digital signal-এর technique। বাকি দুটি analog।

   **আগে বেসিকটা বুঝি**

   - **Digital signal:** শুধু নির্দিষ্ট কয়েকটি মান থাকে, যেমন 0 আর 1। Switch-এর মতো: জ্বলা বা নেভা।
   - **Analog signal:** মান একটানা বদলায়, যেমন গলার আওয়াজের ঢেউ।
   - **Multiplexing:** একটি line দিয়ে একসঙ্গে অনেকের signal পাঠানো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **TDM** (Time Division Multiplexing) line-এর সময়কে ছোট ছোট **slot**-এ ভাগ করে। A-র কয়েকটি bit, তারপর B-র, তারপর C-র, আবার A-র।
   - ধাপ ২: Bit আলাদা আলাদা টুকরা, তাই এদের কেটে slot-এ বসানো সহজ। এজন্য TDM digital data-র সঙ্গে মানায়।
   - ধাপ ৩: গলার আওয়াজের মতো analog জিনিসও TDM-এ যায়, তবে সাধারণত আগে PCM দিয়ে digital বানিয়ে নিতে হয়।
   - ধাপ ৪: FDM ও WDM ভাগ করে frequency বা আলোর wavelength। সেখানে signal-গুলো একটানা ঢেউ হিসেবে পাশাপাশি চলে, তাই বইয়ে এদের **analog technique** বলা হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) WDM (Wavelength Division Multiplexing) optical fibre-এ নানা রঙের আলো একসঙ্গে পাঠায়। এটি আসলে আলোর FDM।
   - (b) FDM প্রতিটি signal-কে আলাদা frequency band দেয়, যেমন radio station।
   - (d) সবগুলো হতে পারে না, কারণ FDM ও WDM analog।

   **পরীক্ষার জন্য মনে রাখুন**

   | Technique | ধরন | কী ভাগ হয় |
   |---|---|---|
   | FDM | analog | frequency |
   | WDM | analog | আলোর wavelength |
   | TDM | **digital** | সময় |

   - **Synchronous TDM:** সবার slot বাঁধা, data না থাকলে slot ফাঁকা যায়।
   - **Statistical TDM:** শুধু যার data আছে সে slot পায়। কার data তা বোঝাতে slot-এ ঠিকানা (address) লাগে।
   - T1 (1.544 Mbps) ও E1 (2.048 Mbps) line TDM ব্যবহার করে।

   </blockquote>
   </details>

24. **The bandwidth of a channel is 1MHz. The SNR for this channel is 63. What is the bit rate?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) 4 Mbps  
   (b) 6 Mbps  
   (c) 8 Mbps  
   (d) 10 Mbps

   answer: b — 6 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 6 Mbps।** SNR 63 হলে প্রতি Hz-এ 6 bit পর্যন্ত যেতে পারে, আর channel 1 MHz চওড়া।

   **আগে বেসিকটা বুঝি**

   - **Bandwidth (B):** channel কত frequency জুড়ে signal নিতে পারে। এখানে 1 MHz = 10⁶ Hz।
   - **SNR:** signal noise-এর কত গুণ জোরালো। এখানে 63 গুণ।
   - প্রশ্নে SNR আছে, মানে channel-এ noise আছে। তাই লাগবে **Shannon**-এর সূত্র, যা সর্বোচ্চ সম্ভব bit rate বলে দেয়:

   $$C = B \log_2(1 + SNR)$$

   log₂ 64 মানে 2-কে কতবার গুণ করলে 64 হয়। 2, 4, 8, 16, 32, 64, গুনলে ছয় বার।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 1 + SNR = 1 + 63 = 64।
   - ধাপ ২: log₂ 64 = 6।
   - ধাপ ৩: C = 10⁶ × 6 = 6,000,000 bps = **6 Mbps**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 4 Mbps কেন অপশনে? বইয়ের মূল উদাহরণে 6 Mbps বের করার পর বলা হয়, ভালো ফলের জন্য একটু কম, যেমন 4 Mbps, বেছে নিই। সেটি নিজের পছন্দের মান, সূত্রের ফল নয়।
   - (c) 8 Mbps-এর জন্য log₂-এর মান 8, মানে SNR 255 লাগত।
   - (d) 10 Mbps-এর জন্য SNR 1023 লাগত। (c) ও (d) এই channel-এর সীমার বাইরে।

   **পরীক্ষার জন্য মনে রাখুন**

   - এই উদাহরণের পরের অংশও পরীক্ষায় আসে: 4 Mbps পাঠাতে **কয়টি signal level** লাগবে? তখন Nyquist-এর সূত্র: bit rate = 2B log₂ L।
     - 4 Mbps = 2 × 1 MHz × log₂ L, তাই log₂ L = 2, অর্থাৎ **L = 4**।
   - মানে Shannon বলে সর্বোচ্চ কত, আর Nyquist বলে সেজন্য কয়টি level লাগবে।
   - দ্রুত হিসাব: SNR 3, 7, 15, 31, 63 হলে প্রতি Hz-এ bit যথাক্রমে 2, 3, 4, 5, 6।
   - SNR dB-তে দেওয়া থাকলে আগে $10^{dB/10}$ দিয়ে সাধারণ সংখ্যা বানান।

   </blockquote>
   </details>

25. **Maximum speed of voice band is ---** *[BREB Assistant General Manager (IT) 2016 CMPCT 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1038]*  
   A) 6900 bps  
   B) 6900 kbps  
   C) 9600 bps  
   D) 9600 kbps

   answer: C — 9600 bps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) 9600 bps।** Computer শেখার প্রচলিত বইয়ে voice band-এর সর্বোচ্চ data speed 9600 bps ধরা হয়।

   **আগে বেসিকটা বুঝি**

   - **Voice band:** সাধারণ telephone line-এর frequency range, প্রায় 300 থেকে 3400 Hz। মানুষের কথা বোঝার জন্য এটুকুই যথেষ্ট, তাই নাম "voice" band।
   - **bps:** bits per second, সেকেন্ডে কত bit যায়।
   - **Modem:** telephone line দিয়ে data পাঠানোর device। এটি bit-কে শব্দের মতো signal বানায়, অপর পাশে আবার bit বানায়।

   Data পাঠানোর গতি অনুযায়ী channel-কে তিন ভাগ করা হয়: ধীর **narrow band**, মাঝারি **voice band** আর দ্রুত **broad band**।

   **মনে রাখার সহজ উপায়**

   - Telephone line সরু পথ। তাই এতে kbps-এর বিশাল অঙ্ক চলে না, হাজার bps-এর ঘরেই থাকে।
   - পুরোনো modem-গুলোর গতি ধাপে ধাপে বেড়েছে: 300, 1200, 2400, 4800, **9600** bps। এই তালিকার শেষ ধাপটিই উত্তর।

   একটি সত্যি কথা জেনে রাখুন: পরের modem আরও দ্রুত হয়েছে, 33.6 kbps, এমনকি 56 kbps। তাই 9600 bps প্রকৃতির চূড়ান্ত সীমা নয়, পুরোনো বইয়ের শ্রেণিবিভাগের সংখ্যা। তবে MCQ-তে এটিই চাওয়া হয়, আর অপশনেও এর চেয়ে মানানসই কিছু নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 6900 bps-এ 9600-র অঙ্ক উল্টে দেওয়া হয়েছে। এমন কোনো প্রচলিত গতি নেই।
   - (B) 6900 kbps-এ অঙ্কও উল্টো, এককও ভুল।
   - (D) 9600 kbps মানে 9600 bps-এর হাজার গুণ, 9.6 Mbps। Telephone-এর voice band-এ এটি অসম্ভব। সংখ্যা মিলিয়ে একক না দেখলে এখানে ভুল হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Band | প্রচলিত গতি | উদাহরণ |
   |---|---|---|
   | Narrow band | 45–300 bps | telegraph |
   | Voice band | 9600 bps পর্যন্ত | telephone line |
   | Broad band | 1 Mbps বা বেশি | coaxial cable, optical fibre |

   - অপশনে bps আর kbps দুটিই থাকলে আগে একক মিলিয়ে নিন।
   - গলার আওয়াজকে digital করলে লাগে 64 kbps। সেটি আলাদা বিষয়, voice band modem-এর গতি নয়।

   </blockquote>
   </details>

26. **Router processes packets at 1 Gbps; if 10 packets (1200 bytes each) arrive at once, queuing delay for the 10th packet (in µs) is:** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 827]*  
   (a) 96  
   (b) 86.4  
   (c) 115.2  
   (d) 120

   answer: b — 86.4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 86.4।** একটি packet পাঠাতে 9.6 µs লাগে, আর 10ম packet-এর সামনে 9টি packet আছে: 9 × 9.6 = 86.4 µs।

   **আগে বেসিকটা বুঝি**

   - **Packet:** data-র একটি টুকরা। এখানে প্রতিটি 1200 byte।
   - **Router:** packet এক পথ থেকে অন্য পথে পাঠানোর device। একবারে একটি packet-ই পাঠাতে পারে।
   - **Queue:** অপেক্ষার লাইন। একসঙ্গে অনেক packet এলে বাকিরা এখানে দাঁড়ায়।
   - **Queuing delay:** নিজের পালা শুরু হওয়ার **আগে** যত সময় দাঁড়াতে হয়।

   ব্যাংকের কাউন্টারের মতো। আপনি লাইনে 10 নম্বর হলে আপনার আগে 9 জনের কাজ শেষ হতে হবে। নিজের কাজের সময়টা অপেক্ষার মধ্যে পড়ে না।

   ![10টি packet-এর লাইন; প্রথম 9টি পাঠাতে 86.4 µs, এরপর 10ম packet-এর পালা](images/computer-networks-queuing-delay-0381.svg)
   *নীল 9টি packet শেষ হলে তবেই সবুজ 10ম packet-এর পালা।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি packet = 1200 × 8 = 9,600 bit।
   - ধাপ ২: 1 Gbps = সেকেন্ডে 10⁹ bit। একটি packet পাঠাতে সময় = 9,600 ÷ 10⁹ s = 9.6 × 10⁻⁶ s = 9.6 µs।
   - ধাপ ৩: 10ম packet-এর সামনে আছে 10 − 1 = 9টি packet।
   - ধাপ ৪: Queuing delay = 9 × 9.6 = **86.4 µs**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 96 আসে 10 × 9.6 করলে। এতে 10ম packet-এর নিজের পাঠানোর সময়ও ঢুকে গেছে, যা **transmission delay**।
   - (c) 115.2 = 12 × 9.6, মানে সামনে 12টি packet থাকলে।
   - (d) 120 = 12.5 × 9.6, packet-এর সংখ্যা পূর্ণ সংখ্যা হয় না, তাই এটিও মেলে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - একসঙ্গে আসা packet-এর মধ্যে n-তমটির queuing delay = (n − 1) × L/R। L = packet-এর bit, R = line-এর গতি।
   - প্রথম packet-এর queuing delay = 0।
   - **Transmission delay** = L ÷ R। **Propagation delay** = দূরত্ব ÷ signal-এর গতি।
   - **Processing delay** = header দেখে পথ ঠিক করার সময়।
   - একটি node-এ মোট delay = processing + queuing + transmission + propagation।
   - Byte দেওয়া থাকলে আগে 8 দিয়ে গুণ করুন।

   </blockquote>
   </details>

27. **____ combines multiple signals over a single medium by assigning different time slots.** *[49th Special BCS (Computer Science) NPU PreliAna 838]*  
   (a) FDM  
   (b) TDM  
   (c) WDM  
   (d) SDM

   answer: b — TDM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) TDM।** প্রত্যেককে আলাদা সময় বা time slot দিয়ে একটি line ভাগ করার নাম Time Division Multiplexing।

   **আগে বেসিকটা বুঝি**

   - **Medium:** যে পথে signal যায়, যেমন তার, fibre বা বাতাস।
   - **Multiplexing:** একটি medium দিয়ে অনেকের signal পাঠানো, যাতে প্রত্যেকের জন্য আলাদা তার না লাগে।
   - **Time slot:** সময়ের ছোট্ট একটি টুকরা, যেটুকু একজনের পালা।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন A, B, C তিনজন একই line ব্যবহার করছে। TDM-এ line-এ data যায় এভাবে:

   | Slot 1 | Slot 2 | Slot 3 | Slot 4 | Slot 5 | Slot 6 |
   |---|---|---|---|---|---|
   | A | B | C | A | B | C |

   - ধাপ ১: প্রথম তিনটি slot মিলে একটি **frame**, মানে সবার একবার করে পালা। পরের তিনটি আরেকটি frame।
   - ধাপ ২: নিজের slot-এ প্রত্যেকে line-এর পুরো bandwidth পায়।
   - ধাপ ৩: পালা এত দ্রুত ঘোরে যে সবাই মনে করে line-টি তার একার।
   - ধাপ ৪: প্রশ্নের "assigning different **time** slots" কথাটিই নামের **Time** Division-এর সঙ্গে মিলে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) FDM সময় নয়, **frequency** ভাগ করে। সবাই একসঙ্গে পাঠায়, যেমন radio station।
   - (c) WDM optical fibre-এ আলোর **wavelength** (রং) ভাগ করে।
   - (d) SDM (Space Division Multiplexing) আলাদা **পথ** দেয়, যেমন cable-এর ভেতরে আলাদা তার বা fibre।

   **পরীক্ষার জন্য মনে রাখুন**

   - নামের প্রথম অক্ষরেই উত্তর: **T** = time, **F** = frequency, **W** = wavelength, **S** = space।
   - **Synchronous TDM:** slot বাঁধা, কেউ চুপ থাকলে তার slot নষ্ট হয়।
   - **Statistical TDM:** যার data আছে শুধু সে slot পায়, তাই line-এর অপচয় কম।
   - TDM-এ দুই পাশের ঘড়ি মেলানো (synchronization) জরুরি।
   - উদাহরণ: T1 ও E1 digital telephone line।

   </blockquote>
   </details>

28. **Determine the maximum length of the cable (in km) for transmitting data at a rate of 500 Mbps in an Ethernet LAN with frames of size 10,000 bits. Assume the signal speed in the cable to be 2,00,000 km/s.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 1  
   B) 2  
   C) 2.5  
   D) 5

   answer: B — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) 2।** Frame পাঠাতে 20 µs লাগে। এই সময়ের মধ্যে signal-কে cable-এর শেষ মাথায় গিয়ে ফিরে আসতে হবে, তাই cable সর্বোচ্চ 2 km।

   **আগে বেসিকটা বুঝি**

   পুরোনো Ethernet-এ অনেক computer একই cable ভাগ করে ব্যবহার করত। দুজন একসঙ্গে পাঠালে signal মিশে নষ্ট হয়, এর নাম **collision**। এটি সামলানোর নিয়ম **CSMA/CD**:

   - আগে শোনো, line ফাঁকা কি না।
   - পাঠানোর সময়ও শুনতে থাকো, collision হলো কি না।

   মূল কথা: computer collision ধরতে পারে শুধু **যতক্ষণ সে নিজে পাঠাচ্ছে**। পাঠানো শেষ হওয়ার পর খবর এলে সে বুঝবে না যে তার frame-ই নষ্ট হয়েছে।

   ![A থেকে B পর্যন্ত signal যেতে 10 µs, collision-এর খবর ফিরতে 10 µs, মোট 20 µs](images/computer-networks-csma-cd-length-0383.svg)
   *সবচেয়ে খারাপ অবস্থায় collision হয় শেষ মাথায়, তাই যাওয়া ও আসা দুটোই ধরতে হয়।*

   তাই নিয়ম দাঁড়ায়: frame পাঠানোর সময় (Tₜ) ≥ 2 × একদিকে যাওয়ার সময় (Tₚ)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Tₜ = frame size ÷ গতি = 10,000 ÷ (500 × 10⁶) s = 20 µs।
   - ধাপ ২: 20 µs-এর মধ্যে যাওয়া ও আসা দুটোই হতে হবে। তাই একদিকে সর্বোচ্চ 20 ÷ 2 = 10 µs।
   - ধাপ ৩: Signal-এর গতি 2,00,000 km/s (দুই লাখ)। 10 µs = 10 × 10⁻⁶ s।
   - ধাপ ৪: দূরত্ব = 200,000 × 10 × 10⁻⁶ = **2 km**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) 1 km cable চলবে, কিন্তু সেটি **সর্বোচ্চ** নয়।
   - (C) 2.5 km হলে যাওয়া-আসায় 25 µs লাগে, 20 µs-এর বেশি। Collision ধরা নাও পড়তে পারে।
   - (D) 5 km হলে যাওয়া-আসায় 50 µs লাগে। এমনকি ফেরার সময়টা ধরতে ভুলে গেলেও আসে 4 km, 5 নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - সর্বোচ্চ দৈর্ঘ্য = (L × v) ÷ (2 × R)। L = frame-এর bit, v = signal-এর গতি, R = data rate।
   - সবচেয়ে ছোট frame = 2 × Tₚ × R।
   - Data rate বাড়ালে frame দ্রুত শেষ হয়, তাই cable ছোট করতে হয়।
   - 10 Mbps Ethernet-এ সবচেয়ে ছোট frame 64 byte = 512 bit, পাঠাতে 51.2 µs।
   - অঙ্কটি GATE CS 2013-এ এসেছিল।

   </blockquote>
   </details>

## Physical Layer & Transmission Media (26)

1. **Which small-form-factor fiber connector is commonly used in SFP/SFP+ transceivers?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ST  
   B) SC  
   C) LC  
   D) BNC

   answer: C — LC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) LC।** SFP module আকারে ছোট, তাই তাতে ছোট আকারের LC connector লাগে।

   **আগে বেসিকটা বুঝি**

   - **Optical fiber:** কাচের সরু তন্তু, যার ভেতর দিয়ে আলো হয়ে data যায়।
   - **Connector:** cable-এর মাথার plug, যা দিয়ে cable যন্ত্রে লাগানো হয়।
   - **Transceiver:** transmitter + receiver। যে যন্ত্রাংশ বিদ্যুতের signal-কে আলো বানিয়ে পাঠায়, আবার আলো থেকে বিদ্যুৎ বানায়।
   - **SFP** (Small Form-factor Pluggable): switch বা router-এর port-এ লাগানো যায় এমন ছোট transceiver। **SFP+** এর দ্রুততর রূপ, 10 Gbps।
   - **Ferrule:** connector-এর মাথার সরু নল, যা fiber-কে ধরে রাখে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের সূত্র "small-form-factor", মানে ছোট আকার।
   - ধাপ ২: ferrule-এর মাপ দেখুন। LC-র 1.25 mm, আর SC ও ST-র 2.5 mm। LC ঠিক অর্ধেক।
   - ধাপ ৩: SFP-তে দুটি fiber পাশাপাশি লাগে, একটি পাঠানোর, একটি নেওয়ার। ছোট জায়গায় দুটি LC সহজে বসে। তাই SFP/SFP+-এ সাধারণত **duplex LC** (জোড়া LC) থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) ST গোল, ঘুরিয়ে আটকাতে হয়, ferrule 2.5 mm। পুরোনো network-এ দেখা যায়।
   - (B) SC চারকোনা, ঠেলে ঢোকাতে হয়, ferrule 2.5 mm। SFP-র আগের বড় আকারের **GBIC** module-এ চলত।
   - (D) BNC fiber-এর connector-ই নয়। এটি coaxial (তামার) cable-এর, যেমন CCTV camera-র তারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Connector | Cable | চেনার উপায় |
   |---|---|---|
   | LC | fiber | ছোট, clip দিয়ে আটকায়, SFP/SFP+ |
   | SC | fiber | চারকোনা, ঠেলে লাগানো, GBIC |
   | ST | fiber | গোল, ঘুরিয়ে লাগানো |
   | BNC | coaxial | গোল, ঘুরিয়ে লাগানো, CCTV |
   | RJ-45 | twisted pair | সাধারণ LAN cable |

   - মনে রাখার কৌশল: **L**C = **L**ittle Connector।

   </blockquote>
   </details>

2. **Which connector is commonly used for a wired Ethernet network connection?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) VGA  
   B) HDMI  
   C) RJ-45  
   D) PS/2

   answer: C — RJ-45  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) RJ-45।** Computer বা router-এ যে LAN cable লাগানো হয়, তার মাথার plug-টিই RJ-45।

   **আগে বেসিকটা বুঝি**

   - **Ethernet:** তার দিয়ে computer জোড়া লাগিয়ে network (LAN) বানানোর সবচেয়ে প্রচলিত প্রযুক্তি।
   - **Connector:** তারের মাথার plug।
   - Ethernet cable-এর ভেতরে 8টি সরু তামার তার থাকে, দুটি দুটি করে পেঁচানো। মানে 4 জোড়া, তাই নাম **twisted pair**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 8টি তারের জন্য এমন plug চাই যাতে 8টি pin আছে।
   - ধাপ ২: RJ-45 plug-এ ঠিক 8টি জায়গা ও 8টি ধাতব pin থাকে। তাই এর কারিগরি নাম **8P8C** (8 position, 8 contact)।
   - ধাপ ৩: দেখতে telephone-এর plug-এর মতো, তবে একটু চওড়া। লাগালে "টিক" করে আটকে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) VGA 15 pin-এর পুরোনো connector, monitor-এ ছবি পাঠায়।
   - (B) HDMI monitor বা TV-তে ছবি ও শব্দ দুটোই পাঠায়।
   - (D) PS/2 গোল 6 pin-এর পুরোনো connector, keyboard ও mouse-এর জন্য।

   **পরীক্ষার জন্য মনে রাখুন**

   | Connector | কাজ |
   |---|---|
   | RJ-45 | Ethernet LAN cable |
   | RJ-11 | telephone line |
   | BNC | coaxial cable, CCTV |
   | LC, SC, ST | optical fiber |

   - তারের রঙের ক্রমের দুটি নিয়ম আছে: **T568A** ও **T568B**।
   - দুই মাথায় একই নিয়ম = **straight-through** cable, যেমন PC থেকে switch।
   - এক মাথায় A, অন্য মাথায় B = **crossover** cable, আগে PC থেকে PC জুড়তে লাগত। এখনকার যন্ত্র সাধারণত নিজেই এটি সামলে নেয়।
   - Twisted pair Ethernet cable একটানা সর্বোচ্চ **100 m**।

   </blockquote>
   </details>

3. **In an optical fiber communication link, if the input power to a 20 km, optical fiber is 10 mW and the fiber attenuation coefficient is 0.5 dB/km, what is the output optical power at the end of the link?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) 0.1mW  
   (b) 1.0 mW  
   (c) 2.5 mW  
   (d) 5.0 mW

   answer: b — 1.0 mW  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 1.0 mW।** 20 km পথে মোট 10 dB loss হয়, আর 10 dB loss মানে শক্তি দশ ভাগের এক ভাগ হয়ে যাওয়া।

   **আগে বেসিকটা বুঝি**

   - **Attenuation:** পথ চলতে চলতে signal-এর দুর্বল হয়ে যাওয়া। টর্চের আলো যত দূরে যায় তত ক্ষীণ হয়, তেমনি।
   - **dB (decibel):** শক্তি কত ভাগে নেমে এল, তা বলার একক। এটি সরাসরি mW বিয়োগ নয়, **ভাগ** বোঝায়:

   | Loss | শক্তি থাকে |
   |---|---|
   | 3 dB | প্রায় অর্ধেক |
   | 10 dB | 10 ভাগের 1 ভাগ |
   | 20 dB | 100 ভাগের 1 ভাগ |

   - **Attenuation coefficient 0.5 dB/km:** প্রতি km-এ 0.5 dB করে কমে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: মোট loss = 0.5 dB/km × 20 km = 10 dB।
   - ধাপ ২: উপরের table থেকে, 10 dB মানে 10 ভাগের 1 ভাগ থাকে।
   - ধাপ ৩: Output = 10 mW ÷ 10 = **1.0 mW**।

   সূত্র দিয়ে একই জিনিস:

   $$\text{Loss (dB)} = 10\log_{10}\frac{P_{in}}{P_{out}}$$

   10 = 10 log₁₀(10 ÷ P_out), তাই log₁₀(10 ÷ P_out) = 1। অর্থাৎ 10 ÷ P_out = 10¹ = 10, আর P_out = 1 mW।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0.1 mW হতে 20 dB loss লাগত, মানে 40 km fiber।
   - (c) 2.5 mW মানে চার ভাগের এক ভাগ, যা প্রায় 6 dB loss-এ হয়।
   - (d) 5.0 mW মানে অর্ধেক, যা মাত্র 3 dB loss-এ হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - মোট loss (dB) = coefficient × দূরত্ব।
   - P_out = P_in ÷ 10^(loss/10)।
   - **dBm** হলো 1 mW-এর তুলনায় শক্তি: 1 mW = 0 dBm, 10 mW = 10 dBm। তখন সোজা বিয়োগ চলে: 10 dBm − 10 dB = 0 dBm = 1 mW।
   - Single-mode fiber-এ loss সাধারণত 1310 nm আলোয় প্রায় 0.35–0.4 dB/km, 1550 nm আলোয় প্রায় 0.2 dB/km। তাই দূরের পথে 1550 nm ভালো।

   </blockquote>
   </details>

4. **Which technique reduces external electromagnetic interference in a cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) Compression  
   (b) Shielding  
   (c) Routing  
   (d) Multiplexing

   answer: b — Shielding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Shielding।** তারের চারদিকে ধাতুর আবরণ দিলে বাইরের গোলমাল ভেতরের signal পর্যন্ত পৌঁছাতে পারে না।

   **আগে বেসিকটা বুঝি**

   **Electromagnetic interference (EMI)** হলো আশপাশের যন্ত্র থেকে আসা অবাঞ্ছিত বৈদ্যুতিক গোলমাল। Motor, বিদ্যুতের লাইন, tube light, radio, এগুলো চারপাশে electromagnetic ঢেউ ছড়ায়। তামার তার antenna-র মতো সেই ঢেউ ধরে ফেলে। ফলে ভেতরের 0 আর 1 বদলে গিয়ে data ভুল হতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চেয়েছে **বাইরের** গোলমাল কমানোর উপায়।
   - ধাপ ২: **Shield** হলো তারের উপর জড়ানো ধাতুর পাতলা পাত (foil) বা জাল (braid)।
   - ধাপ ৩: বাইরের গোলমাল আগে এই ধাতুতে লাগে এবং মাটির সংযোগ (ground) দিয়ে সরে যায়। ভেতরের তার নিরাপদ থাকে। বৃষ্টিতে ছাতার মতো।
   - ধাপ ৪: একই আবরণ ভেতরের signal-কেও বাইরে ছড়াতে দেয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Compression data-র আকার ছোট করে, যেমন zip file। গোলমাল আটকায় না।
   - (c) Routing packet কোন পথে যাবে তা ঠিক করে। এটি router-এর কাজ।
   - (d) Multiplexing একটি line-এ অনেকের signal পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Cable | EMI থেকে সুরক্ষা |
   |---|---|
   | UTP (Unshielded Twisted Pair) | শুধু তার পেঁচানো, আবরণ নেই |
   | STP (Shielded Twisted Pair) | পেঁচানো + ধাতুর আবরণ |
   | Coaxial cable | মাঝের তারের চারপাশে ধাতুর জাল |
   | Optical fiber | আলো দিয়ে চলে, EMI-র প্রভাব পড়ে না |

   - তামার cable-এ EMI কমানোর উপায়: **shielding**, তার **পেঁচানো** (twisting) ও ঠিকমতো **grounding**।
   - STP-র দাম UTP-র চেয়ে বেশি। কারখানার মতো গোলমালের জায়গায় কাজে লাগে।
   - "কোন cable EMI-তে সবচেয়ে নিরাপদ?" এলে উত্তর optical fiber।

   </blockquote>
   </details>

5. **What is the minimum segment length for a 1000BASE-T Ethernet connection using standard Category 6 (Cat6) twisted-pair copper cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) 50 meters  
   (b) 100 meters  
   (c) 185 meters  
   (d) 500 meters

   answer: b — 100 meters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 100 meters।** তামার twisted pair cable-এ 1000BASE-T একটানা 100 m পর্যন্ত চলে।

   প্রশ্নে "minimum" লেখা, কিন্তু 100 m আসলে **maximum** বা সর্বোচ্চ দৈর্ঘ্য। 2 m-এর ছোট cable দিয়েও 1000BASE-T দিব্যি চলে। ছাপার ভুল ধরে নিয়ে উত্তর দিন।

   **আগে বেসিকটা বুঝি**

   নামটি ভেঙে পড়ুন, **1000BASE-T**:

   - **1000:** গতি 1000 Mbps, মানে 1 Gbps।
   - **BASE:** baseband, অর্থাৎ পুরো তার দিয়ে একটিই digital signal যায়।
   - **T:** twisted pair, মানে জোড়ায় জোড়ায় পেঁচানো তামার তার।

   **Segment** হলো দুই যন্ত্রের মাঝের একটানা cable। **Cat6** হলো twisted pair cable-এর একটি মান (category)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তামার তারে signal যত এগোয় তত দুর্বল হয়, গোলমালও মেশে।
   - ধাপ ২: তাই Ethernet-এর নিয়মে twisted pair-এর জন্য একটি সীমা বাঁধা: **100 m**।
   - ধাপ ৩: এর বেশি দূরে নিতে হলে মাঝে একটি switch বসাতে হয়, অথবা optical fiber লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 50 meters 1000BASE-T-র সীমা নয়। কাছাকাছি সংখ্যা 55 m, সেটি Cat6-এ **10GBASE-T** (10 Gbps)-এর সীমা।
   - (c) 185 meters হলো **10BASE2**-র সীমা, সরু coaxial cable।
   - (d) 500 meters হলো **10BASE5**-এর সীমা, মোটা coaxial cable।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | Cable | সর্বোচ্চ দৈর্ঘ্য |
   |---|---|---|
   | 10BASE5 | মোটা coaxial | 500 m |
   | 10BASE2 | সরু coaxial | 185 m |
   | 10BASE-T, 100BASE-TX, 1000BASE-T | twisted pair | 100 m |
   | 10GBASE-T | Cat6 | 55 m |
   | 10GBASE-T | Cat6a | 100 m |

   - 10BASE5-এর 5 মানে 500 m। 10BASE2-র 2 মানে প্রায় 200 m, আসলে 185 m।
   - নামে **T** দেখলেই twisted pair ও 100 m ভাবুন।
   - 1000BASE-T Cat5e-তেও চলে এবং চার জোড়া তারই ব্যবহার করে।

   </blockquote>
   </details>

6. **Why are Ethernet pairs twisted?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) Reduce cable weight  
   (b) Reduce interference and crosstalk  
   (c) Increase voltage  
   (d) Store signals

   answer: b — Reduce interference and crosstalk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Reduce interference and crosstalk।** দুটি তার পেঁচিয়ে রাখলে বাইরের গোলমাল দুটিতেই সমান লাগে এবং কাটাকাটি হয়ে যায়।

   **আগে বেসিকটা বুঝি**

   - **Ethernet pair:** LAN cable-এর ভেতরে 8টি তার থাকে, দুটি দুটি করে 4 জোড়া। প্রতিটি জোড়া একে অন্যের গায়ে পেঁচানো।
   - **Interference (EMI):** motor বা বিদ্যুতের লাইনের মতো বাইরের উৎস থেকে আসা গোলমাল।
   - **Crosstalk:** পাশের জোড়ার signal নিজের জোড়ায় ঢুকে পড়া। Telephone-এ অন্য কারও কথা শোনা যাওয়ার মতো।

   **এবার প্রশ্নটা সমাধান করি**

   একটি জোড়ার দুই তারে একই signal উল্টো চিহ্নে পাঠানো হয়। Receiver দেখে শুধু দুই তারের **বিয়োগফল**। ধরুন signal 1 V, আর পথে দুই তারেই 0.3 V গোলমাল ঢুকল:

   | | তার ১ | তার ২ | বিয়োগফল |
   |---|---|---|---|
   | পাঠানো হলো | +1 V | −1 V | 2 V |
   | গোলমাল যোগ হলো | +0.3 V | +0.3 V | 0 |
   | পৌঁছাল | +1.3 V | −0.7 V | **2 V** |

   - ধাপ ১: গোলমাল দুই তারে **সমান** হলে বিয়োগ করার সময় কেটে যায়। Receiver ঠিক 2 V-ই পায়।
   - ধাপ ২: কিন্তু তার সোজা থাকলে যে তার গোলমালের উৎসের কাছে, সেটিতে বেশি লাগত। তখন কাটত না।
   - ধাপ ৩: পেঁচানো থাকলে প্রতি আধা পাকে দুই তার জায়গা বদলায়। একবার এটি কাছে, একবার ওটি। গড়ে দুটিতেই প্রায় সমান গোলমাল লাগে।
   - ধাপ ৪: Cable-এর চার জোড়ায় পাকের ঘনত্বও আলাদা রাখা হয়। এতে এক জোড়ার signal পাশের জোড়ায় কম ঢোকে, মানে **crosstalk** কমে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) পেঁচালে বরং একটু বেশি তার লাগে, ওজন কমে না।
   - (c) পেঁচানোর সঙ্গে voltage বাড়ার কোনো সম্পর্ক নেই।
   - (d) Cable signal বহন করে, জমা রাখে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **UTP:** শুধু পেঁচানো। **STP:** পেঁচানো + ধাতুর আবরণ, গোলমাল আরও কম।
   - দুই তারের বিয়োগফল দিয়ে signal পড়ার নাম **differential signaling**।
   - **NEXT** (Near-End Crosstalk): যে মাথা থেকে পাঠানো হচ্ছে সেখানেই মাপা crosstalk।
   - Ethernet cable = 4 জোড়া, 8 তার, RJ-45 connector, সর্বোচ্চ 100 m।

   </blockquote>
   </details>

7. **Which cable is commonly used for analog CCTV cameras?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 810]*  
   (a) Coaxial Cable  
   (b) Fiber Optic Cable  
   (c) HDMI Cable  
   (d) SATA Cable

   answer: a — Coaxial Cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Coaxial Cable।** Analog CCTV camera থেকে video সাধারণত coaxial cable দিয়েই recorder-এ যায়।

   **আগে বেসিকটা বুঝি**

   - **CCTV** (Closed-Circuit Television) মানে এমন camera ব্যবস্থা, যার ছবি সবার জন্য প্রচার হয় না, শুধু নির্দিষ্ট recorder বা monitor-এ যায়।
   - **Analog camera** ছবিকে একটানা ওঠানামা করা বৈদ্যুতিক signal হিসেবে পাঠায়। সেই signal জমা রাখে **DVR** (Digital Video Recorder)।
   - এই দুর্বল signal-এ বাইরের বৈদ্যুতিক গোলমাল (**noise**) ঢুকলে ছবি খারাপ হয়। তাই এমন তার চাই, যার গায়ে নিজস্ব ঢাল আছে।

   Coaxial cable ঠিক তেমন একটি তার:

   ![Coaxial cable-এর কাটা অংশ: মাঝে copper conductor, তার বাইরে insulator, metal shield ও jacket](images/computer-networks-coaxial-cross-section-0390.svg)
   *মাঝের কমলা তারটি signal নেয়, আর 3 নম্বর স্তর (shield) noise ঠেকায়।*

   সব স্তরের কেন্দ্র বা axis একটাই, তাই নাম co-axial।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Camera-টি analog, তাই তার লাগবে analog video signal বহন করার জন্য।
   - ধাপ ২: Signal-কে camera থেকে DVR পর্যন্ত অনেকটা পথ noise ছাড়া যেতে হবে। Shield থাকায় coaxial cable এটা পারে।
   - ধাপ ৩: CCTV-তে চলে **RG-59** নামের 75 ohm coaxial cable, দুই মাথায় **BNC** connector (ঘুরিয়ে আটকানো যায়)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Fiber Optic Cable আলো দিয়ে data পাঠায়। খুব লম্বা দূরত্বে কাজে লাগে, তবে analog camera-র signal আগে আলোতে বদলাতে বাড়তি যন্ত্র লাগে।
   - (c) HDMI Cable দিয়ে DVR-এর সাথে TV বা monitor জোড়া হয়, camera নয়।
   - (d) SATA Cable computer বা DVR-এর ভেতরে hard disk লাগানোর তার।

   **পরীক্ষার জন্য মনে রাখুন**

   | Camera | Cable | Connector |
   |---|---|---|
   | Analog CCTV | Coaxial (RG-59) | BNC |
   | IP camera | Twisted pair (Cat5e / Cat6) | RJ-45 |

   - **PoE** (Power over Ethernet): একই Ethernet cable দিয়ে IP camera data ও বিদ্যুৎ দুটোই পায়।
   - **Siamese cable**: একসাথে জোড়া coaxial cable ও power-এর তার।
   - HD analog camera (HD-TVI, HD-CVI, AHD)-ও একই coaxial cable-এ চলে।

   </blockquote>
   </details>

8. **What is Single Center Cable?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 821]*  
   (a) Single-mode Fiber Optic Cable  
   (b) Coaxial Cable  
   (c) Twisted Pair Cable  
   (d) Multi-mode Fiber Cable

   answer: a — Single-mode Fiber Optic Cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Single-mode Fiber Optic Cable।** এর মাঝখানের core এত সরু যে আলো শুধু একটি পথেই চলতে পারে।

   **আগে বেসিকটা বুঝি**

   "Single Center Cable" বইয়ের প্রচলিত নাম নয়। প্রশ্নকর্তা সম্ভবত "এক কেন্দ্র, এক পথ" ধরনের cable বোঝাতে চেয়েছেন। অপশনের মধ্যে সেটি মেলে single-mode fiber-এর সাথে।

   - **Optical fiber** হলো চুলের মতো সরু কাচের তার। এর ভেতর দিয়ে বিদ্যুৎ নয়, **আলো** চলে।
   - **Core** মানে একদম মাঝের অংশ, যেখানে আলো থাকে।
   - **Cladding** মানে core-কে ঘিরে থাকা কাচের স্তর, যা আলোকে core-এ ফেরত পাঠায়।
   - **Mode** মানে আলোর চলার একটি পথ।

   ![Single-mode fiber-এর সরু core-এ আলোর একটি পথ, multi-mode fiber-এর মোটা core-এ অনেক পথ](images/computer-networks-single-vs-multimode-0391.svg)
   *হলুদ অংশটি core। উপরে পথ একটি, নিচে অনেক।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Single-mode-এর core মাত্র প্রায় 9 µm (1 µm = এক মিটারের দশ লাখ ভাগের এক ভাগ)।
   - ধাপ ২: এত সরু জায়গায় আলো আঁকাবাঁকা অনেক পথে যেতে পারে না, একটি পথেই চলে।
   - ধাপ ৩: সব আলো একই পথে যায় বলে আলোর pulse ছড়িয়ে পড়ে না। তাই signal অনেক কিলোমিটার যেতে পারে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Coaxial Cable-এরও মাঝে একটি conductor আছে, তাই বিভ্রান্তি হতে পারে। তবে এটি copper-এর তার, আলোর "single mode" এতে নেই।
   - (c) Twisted Pair Cable-এ দুটি করে copper তার পেঁচানো থাকে, একক কেন্দ্র নেই।
   - (d) Multi-mode Fiber-এর core মোটা, তাতে আলো অনেক পথে চলে।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Single-mode | Multi-mode |
   |---|---|---|
   | Core | 8 থেকে 10 µm | 50 বা 62.5 µm |
   | Cladding | 125 µm | 125 µm |
   | আলোর উৎস | laser | LED বা VCSEL |
   | দূরত্ব | অনেক বেশি | কম |

   - বিভিন্ন mode ভিন্ন সময়ে পৌঁছালে pulse ছড়িয়ে যায়, একে **modal dispersion** বলে। এটি multi-mode-এর সমস্যা, single-mode-এ নেই।

   </blockquote>
   </details>

9. **অপটিক্যাল ফাইবারে আলোর কোন ঘটনাটি ঘটে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 CMPCT 2 (ET: BUET)]*  
   ক. প্রতিসরণ  
   খ. বিচ্ছুরণ  
   গ. অপবর্তন  
   ঘ. অভ্যন্তরীণ প্রতিসরণ

   answer: ঘ — অভ্যন্তরীণ প্রতিসরণ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) অভ্যন্তরীণ প্রতিসরণ।** এখানে আসলে বোঝানো হয়েছে **পূর্ণ অভ্যন্তরীণ প্রতিফলন** (total internal reflection), মানে আলো fiber-এর ভেতরেই বারবার ফিরে আসে।

   অপশনে "প্রতিফলন"-এর জায়গায় "প্রতিসরণ" ছাপা হয়েছে, এটি মুদ্রণের ভুল বলে মনে হয়। বাকি তিনটি মেলে না, তাই (ঘ)-ই উদ্দিষ্ট উত্তর।

   **আগে বেসিকটা বুঝি**

   - **প্রতিফলন (reflection):** আলো কোনো তলে লেগে ফিরে আসে, যেমন আয়নায়।
   - **প্রতিসরণ (refraction):** আলো এক মাধ্যম থেকে অন্য মাধ্যমে **ঢুকে যায়** এবং বেঁকে যায়, যেমন পানিতে ডোবানো কলম বাঁকা দেখায়।
   - **Refractive index:** কোনো মাধ্যম আলোকে কতটা ধীর করে, তার মাপ। বেশি হলে মাধ্যমটি "ঘন", কম হলে "হালকা"।

   Optical fiber-এ দুটি কাচের স্তর থাকে। ভেতরে **core** (refractive index বেশি), চারপাশে **cladding** (একটু কম)।

   ![Fiber-এর core-এর ভেতরে আলো cladding-এর সীমানায় লেগে zig-zag পথে এগোচ্ছে](images/computer-networks-fiber-total-internal-reflection-0392.svg)
   *লাল দাগটি দেখুন: প্রতিবার cladding-এ লেগে আলো core-এ ফিরছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আলো core থেকে cladding-এর দিকে গেলে সেটি ঘন থেকে হালকা মাধ্যমে যাওয়ার চেষ্টা।
   - ধাপ ২: আলো একটি নির্দিষ্ট কোণের চেয়ে বেশি কোণে সীমানায় পড়লে আর বের হতে পারে না। সেই সীমা-কোণের নাম **critical angle**।
   - ধাপ ৩: তখন পুরো আলো core-এ ফিরে আসে। এটাই total internal reflection।
   - ধাপ ৪: এমন বারবার ঘটে বলে আলো তারের বাঁকেও ভেতরে থেকে এগিয়ে যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) প্রতিসরণ হলে আলো cladding-এ বেরিয়ে যেত। Fiber-এ সেটাই ঠেকানো হয়।
   - (খ) বিচ্ছুরণ (dispersion) মানে আলোর ছড়িয়ে পড়া। Fiber-এ এটি একটি সমস্যা, কাজের নীতি নয়।
   - (গ) অপবর্তন (diffraction) মানে কিনারা বা সরু ফাঁক পেরোনোর সময় আলোর ছড়িয়ে বেঁকে যাওয়া।

   **পরীক্ষার জন্য মনে রাখুন**

   - শর্ত ১: আলো ঘন থেকে হালকা মাধ্যমের দিকে যাবে (core → cladding)।
   - শর্ত ২: আপতন কোণ critical angle-এর চেয়ে বড় হবে।
   - $\theta_c = \sin^{-1}(n_2/n_1)$, এখানে $n_1$ = core-এর এবং $n_2$ = cladding-এর refractive index।
   - ভেতর থেকে বাইরে স্তর: core, cladding, buffer coating, jacket।

   </blockquote>
   </details>

10. **An optical fiber has a signal solid dielectric cylinder knowns as the core which is surrounded by a solid dielectric ______ is called?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** cladding

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: cladding।** Optical fiber-এর core-কে ঘিরে থাকা কঠিন স্তরটির নাম cladding।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের বাক্যটি কঠিন শোনায়, ভেঙে নিলে সহজ:

   - **Dielectric** মানে এমন পদার্থ, যার ভেতর দিয়ে বিদ্যুৎ চলে না। কাচ ও plastic দুটোই dielectric।
   - **Solid dielectric cylinder** মানে কাচের সরু লম্বা দণ্ড। এটিই **core**, এর ভেতর দিয়ে আলো চলে।
   - প্রশ্ন হলো, এই দণ্ডের গায়ে জড়ানো দ্বিতীয় কাচের স্তরটির নাম কী।

   (ছাপায় "signal" আছে, হবে "single"; "knowns"-ও হবে "known"।)

   একটি pencil-এর কথা ভাবুন: মাঝের শিষ হলো core, আর তাকে ঘিরে থাকা কাঠ হলো cladding।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Core-এ আলো আছে। কিছু না করলে আলো পাশ দিয়ে বেরিয়ে যেত।
   - ধাপ ২: তাই core-এর গায়ে এমন কাচ জড়ানো হয়, যার **refractive index** (আলোকে ধীর করার মাপ) core-এর চেয়ে একটু কম।
   - ধাপ ৩: দুই স্তরের সীমানায় আলো যথেষ্ট হেলে পড়লে পুরোটাই core-এ ফিরে আসে। একে **total internal reflection** বলে।
   - ধাপ ৪: আলো আটকে রাখা এই স্তরটিই **cladding**। শব্দটির মানেও "আবরণ"।

   **পরীক্ষার জন্য মনে রাখুন**

   - Core-এর refractive index **>** cladding-এর refractive index। এটি উল্টো করে MCQ-তে ফাঁদ দেওয়া হয়।
   - Cladding-এর ব্যাস সাধারণত 125 µm। Core: single-mode-এ 8 থেকে 10 µm, multi-mode-এ 50 বা 62.5 µm।
   - Cladding-এর বাইরে থাকে **buffer coating** ও **jacket**। এরা আলো ফেরায় না, শুধু fiber-কে আঘাত ও আর্দ্রতা থেকে বাঁচায়।
   - **Step-index** fiber: core ও cladding-এর সীমানায় refractive index হঠাৎ কমে। **Graded-index** fiber: core-এর মাঝ থেকে বাইরের দিকে ধীরে ধীরে কমে।

   </blockquote>
   </details>

11. **An optical fiber has a single solid dielectric cylinder known as the core, which is surrounded by a solid dielectric layer. What is that layer called?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: Cladding।** Core-কে চারদিক থেকে মুড়ে রাখা কাচের স্তরটিকে cladding বলে।

   **আগে বেসিকটা বুঝি**

   Optical fiber এমন তার, যার ভেতর দিয়ে data যায় **আলোর ঝলক** হিসেবে। এটি স্তরে স্তরে তৈরি। ভেতর থেকে বাইরের দিকে:

   | স্তর | কাজ |
   |---|---|
   | **Core** | মাঝের কাচের দণ্ড, আলো এর ভেতর দিয়ে চলে |
   | **Cladding** | core-এর গায়ে লাগানো কাচ, আলোকে core-এ ফেরত পাঠায় |
   | **Buffer coating** | নরম আবরণ, আঘাত ও আর্দ্রতা থেকে বাঁচায় |
   | **Jacket** | সবচেয়ে বাইরের শক্ত খোল |

   প্রশ্নের "dielectric" শব্দের মানে বিদ্যুৎ অপরিবাহী পদার্থ। কাচ এমন একটি পদার্থ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে core-এর ঠিক বাইরের স্তরটি চাওয়া হয়েছে, আর বলা হয়েছে সেটিও solid dielectric।
   - ধাপ ২: উপরের table-এ core-এর ঠিক পরেই আছে cladding।
   - ধাপ ৩: কাজ দিয়েও মেলানো যায়। Cladding-এর refractive index core-এর চেয়ে একটু কম। তাই আলো critical angle-এর চেয়ে বড় কোণে সীমানায় পড়লে বেরোতে পারে না, ভেতরে ফিরে আসে (**total internal reflection**)।

   তাই ফাঁকা জায়গার শব্দ **cladding**।

   **পরীক্ষার জন্য মনে রাখুন**

   - সহজে মনে রাখুন: core আলো **বহন** করে, cladding আলো **আটকে** রাখে, jacket fiber-কে **রক্ষা** করে।
   - Refractive index: core > cladding।
   - Fiber একটি **guided** medium, কারণ signal তারের পথ ধরেই চলে।
   - Fiber-এ বিদ্যুৎ নয়, আলো চলে। তাই পাশের বৈদ্যুতিক তার বা motor-এর গোলমাল (**EMI**, electromagnetic interference) এর signal নষ্ট করে না।

   </blockquote>
   </details>

12. **অপটিক্যাল ফাইবার আলোর কোন নীতিতে কাজ করে?** *[BPSC Instructor 31.10.2022 CMPCT 68 (ET: N/A)]*  
   (ক) প্রতিফলন  
   (খ) প্রতিসরন  
   (গ) অপবর্তন  
   (ঘ) পূর্ণ অভ্যন্তরীণ প্রতিফলন  
   **উত্তর: ঘ**

   answer: ঘ — পূর্ণ অভ্যন্তরীণ প্রতিফলন  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) পূর্ণ অভ্যন্তরীণ প্রতিফলন।** আলো fiber-এর core-এর দেয়ালে লেগে পুরোটাই ভেতরে ফিরে আসে, তাই বাইরে হারায় না।

   **আগে বেসিকটা বুঝি**

   পূর্ণ অভ্যন্তরীণ প্রতিফলনের ইংরেজি **total internal reflection**। নামটি তিন টুকরো করে পড়ুন:

   - **প্রতিফলন (reflection):** আলো ফিরে আসে।
   - **অভ্যন্তরীণ (internal):** ফিরে আসে যে মাধ্যমে ছিল তার ভেতরেই।
   - **পূর্ণ (total):** সীমানা পেরিয়ে একটুও যায় না, সবটাই ফেরে।

   Fiber-এ মাঝে থাকে **core**, চারপাশে **cladding**। Core আলোর জন্য "ঘন" মাধ্যম (refractive index বেশি), cladding "হালকা" মাধ্যম।

   ![Step-index optical fiber-এর core-এ আলো বারবার প্রতিফলিত হয়ে source থেকে destination-এ যাচ্ছে](images/computer-networks-optical-fiber-light-path-core-cladding.png)
   *আলোর আঁকাবাঁকা পথটি দেখুন, সেটি কখনো core-এর বাইরে যায় না। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: আলো core থেকে cladding-এর সীমানায় এলো, অর্থাৎ ঘন থেকে হালকা মাধ্যমের দিকে।
   - ধাপ ২: ঘন থেকে হালকায় গেলে আলো সীমানার দিকে হেলে যায়। কোণ বাড়াতে থাকলে একসময় আলো ঠিক সীমানা ঘেঁষে চলে। এই কোণই **critical angle**।
   - ধাপ ৩: কোণ এর চেয়েও বড় হলে আলো আর বেরোতে পারে না, পুরোটাই core-এ ফেরে।
   - ধাপ ৪: এই ঘটনা বারবার ঘটিয়েই fiber আলোকে এক মাথা থেকে অন্য মাথায় নেয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) সাধারণ প্রতিফলনে (যেমন আয়নায়) প্রতিবার কিছু আলো নষ্ট হয়। লক্ষ লক্ষ বার ঘটলে signal শেষ হয়ে যেত। দরকার "পূর্ণ" প্রতিফলন।
   - (খ) প্রতিসরণে আলো পাশের মাধ্যমে ঢুকে যায়, fiber-এ তা চাই না।
   - (গ) অপবর্তন হলো বাধার কিনারায় আলোর বেঁকে ছড়িয়ে যাওয়া, এর সাথে সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - দুটি শর্ত: ঘন → হালকা মাধ্যম, আর আপতন কোণ > critical angle।
   - $\theta_c = \sin^{-1}(n_{cladding}/n_{core})$
   - আলো পাঠায় LED বা laser, গ্রহণ করে **photodetector** (যেমন photodiode)।
   - একই নীতিতে কাজ করে চিকিৎসার endoscope, আর এ কারণেই হীরা এত চকচক করে।

   </blockquote>
   </details>

13. **Submarine ক্যাবল কয়টি?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 CMPCT 73 (ET: N/A)]*  
   ক) ২  
   খ) ৩  
   গ) 8  
   ঘ) ৬  
   **Ans: ক**

   answer: ক — ২  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) ২।** পরীক্ষার সময় (অক্টোবর ২০২২) বাংলাদেশ দুটি submarine cable-এর সাথে যুক্ত ছিল: SEA-ME-WE 4 ও SEA-ME-WE 5।

   **আগে বেসিকটা বুঝি**

   - **Submarine cable** হলো সমুদ্রের তলায় বিছানো optical fiber cable। এক দেশ থেকে অন্য দেশে internet-এর data মূলত এর ভেতর দিয়েই যায়।
   - **Landing station** হলো তীরের সেই কেন্দ্র, যেখানে cable সমুদ্র থেকে উঠে দেশের network-এ যুক্ত হয়।
   - **SEA-ME-WE** মানে South East Asia, Middle East, Western Europe। নামেই বোঝা যায় cable কোন কোন অঞ্চল জুড়েছে।

   প্রশ্নে দেশের নাম নেই, তবে বাংলাদেশের কথাই বোঝানো হয়েছে।

   **মনে রাখার সহজ উপায়**

   | Cable | কততম | কবে | Landing station |
   |---|---|---|---|
   | SEA-ME-WE 4 | প্রথম | ২০০৫-০৬ | কক্সবাজার |
   | SEA-ME-WE 5 | দ্বিতীয় | ২০১৭ | কুয়াকাটা, পটুয়াখালী |
   | SEA-ME-WE 6 | তৃতীয় | নির্মাণাধীন (২০২৬ সালের খবরে লক্ষ্য ২০২৭) | কক্সবাজার |

   - "৪ আগে, ৫ পরে": নম্বরের ক্রমেই এসেছে, আর নম্বর বাড়ার সাথে জায়গা কক্সবাজার থেকে কুয়াকাটায় গেছে।
   - তৃতীয়টি ২০২২ সালে চালু হয়নি, তাই উত্তর ২।
   - প্রথমটির সাল কোথাও ২০০৫ (cable তীরে আসে), কোথাও ২০০৬ (সংযোগ চালু) লেখা থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) ৩ হবে SEA-ME-WE 6 চালু হওয়ার পর। নতুন পরীক্ষায় বসার আগে সর্বশেষ অবস্থা দেখে নিন।
   - (গ) ও (ঘ) বাংলাদেশে এতগুলো submarine cable ছিল না। (গ)-তে ইংরেজি "8" ছাপা, সম্ভবত বাংলা "৪" হওয়ার কথা।

   **পরীক্ষার জন্য মনে রাখুন**

   - পরিচালনা করে রাষ্ট্রীয় কোম্পানি **BSCPLC** (Bangladesh Submarine Cables PLC), আগের নাম **BSCCL**, প্রতিষ্ঠা ২০০৮।
   - Submarine cable ছাড়া স্থলপথেও ভারত থেকে bandwidth আসে, একে **ITC** (International Terrestrial Cable) বলে।

   </blockquote>
   </details>

14. **Which of the following communication medium requires ‘line-of-sight’?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 54 (ET: N/A)]*  
   (ক) Micro wave  
   (খ) Fiber optic cable  
   (গ) Twisted-pair cable  
   (ঘ) Co-axial cable

   answer: ক — Micro wave  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Micro wave।** Microwave সোজা পথে চলে, তাই পাঠানোর ও নেওয়ার antenna-কে একে অপরের সোজাসুজি থাকতে হয়।

   **আগে বেসিকটা বুঝি**

   - **Communication medium** মানে signal যে পথ দিয়ে যায়। তার হলে **guided** (পথ বাঁধা), বাতাস বা শূন্যস্থান হলে **unguided** (wireless)।
   - **Line-of-sight** মানে দৃষ্টিরেখা: এক প্রান্ত থেকে তাকালে অন্য প্রান্ত সোজা দেখা যাবে, মাঝে পাহাড় বা দালান থাকবে না।
   - **Microwave** হলো খুব উঁচু frequency-র বেতার তরঙ্গ, মোটামুটি 1 থেকে 300 GHz।

   ![উঁচু tower-এর দুটি antenna-র মধ্যে microwave সোজা পথে যাচ্ছে, নিচে একটি building](images/computer-networks-microwave-line-of-sight-0397.svg)
   *Tower উঁচু করা হয়েছে, যাতে সবুজ সোজা পথটিতে building বাধা না দেয়।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: তারের ভেতরের signal তারের বাঁক ধরে চলে, দুই প্রান্ত একে অপরকে দেখল কি না তাতে কিছু যায় আসে না। তাই তিনটি cable-ই বাদ।
   - ধাপ ২: বাকি থাকে microwave। উঁচু frequency-র কারণে এটি torch-এর আলোর মতো সরু সোজা রেখায় চলে (**unidirectional**)।
   - ধাপ ৩: বড় বাধা বা পৃথিবীর বাঁক পেরিয়ে সে ঘুরে যেতে পারে না। তাই antenna দুটিকে নিশানা করে বসাতে হয়, এটাই line-of-sight।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Fiber optic cable-এ আলো কাচের তারের ভেতরে আটকে থেকে চলে।
   - (গ) Twisted-pair cable-এ signal copper তার ধরে চলে।
   - (ঘ) Co-axial cable-ও copper-এর guided medium।

   **পরীক্ষার জন্য মনে রাখুন**

   | Wireless medium | Frequency | স্বভাব |
   |---|---|---|
   | Radio wave | 3 kHz থেকে 1 GHz | চারদিকে ছড়ায় (omnidirectional) |
   | Microwave | 1 থেকে 300 GHz | এক দিকে যায়, line-of-sight লাগে |
   | Infrared | 300 GHz থেকে 400 THz | কাছের দূরত্বে চলে, দেয়াল ভেদ করে না |

   - Satellite-এর সাথে যোগাযোগেও microwave লাগে, তাই dish-কে satellite-এর দিকে তাক করে বসানো হয়।
   - দূরের পথে মাঝে মাঝে repeater tower বসিয়ে signal এগিয়ে দেওয়া হয়।

   </blockquote>
   </details>

15. **Which is the disadvantage of Optical Fiber?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Resistance to corrosive materials  
   b) Greater immunity to tapping  
   c) Unidirectional light propagation  
   d) None of these

   answer: c — Unidirectional light propagation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Unidirectional light propagation।** একটি fiber-এ আলো সাধারণত এক দিকেই চলে, তাই দুদিকে কথা বলতে দুটি fiber লাগে।

   **আগে বেসিকটা বুঝি**

   - **Optical fiber** কাচের সরু তার, এতে data যায় আলোর ঝলক হিসেবে।
   - এক মাথায় থাকে আলো পাঠানোর যন্ত্র (**laser** বা **LED**), অন্য মাথায় আলো ধরার যন্ত্র (**photodetector**)।
   - **Unidirectional** মানে একমুখী। **Propagation** মানে ছড়িয়ে এগিয়ে চলা।

   প্রশ্ন চাইছে **disadvantage**, মানে অসুবিধা। তাই প্রতিটি অপশন পড়ে নিজেকে জিজ্ঞেস করুন: "এটা কি ভালো, না খারাপ?"

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Corrosive materials ঠেকাতে পারে" মানে রাসায়নিকে সহজে ক্ষয় হয় না। এটি ভালো দিক।
   - ধাপ ২: "Tapping ঠেকাতে পারে" মানে গোপনে আড়ি পাতা কঠিন। এটিও ভালো দিক।
   - ধাপ ৩: "আলো এক দিকে চলে" মানে যাওয়ার জন্য একটি আর ফেরার জন্য আরেকটি fiber লাগবে। খরচ বাড়ে, তাই এটিই অসুবিধা।

   বহুল ব্যবহৃত networking বইয়ে fiber-এর অসুবিধার তালিকায় এটি সরাসরি আছে। এখন এক fiber-এ দুই ভিন্ন wavelength-এর আলো দিয়ে দুদিকে পাঠানোও যায়, তবে তাতে বাড়তি যন্ত্র লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Copper তারে মরিচার মতো ক্ষয় হয়, কাচ অনেক বেশি সহনশীল। এটি সুবিধা।
   - (b) Copper তার থেকে signal-এর তরঙ্গ বাইরে ছড়ায়, fiber থেকে তা হয় না বলে আড়ি পাতা কঠিন। এটিও সুবিধা।
   - (d) None of these নয়, কারণ (c) সত্যিই অসুবিধা।

   **পরীক্ষার জন্য মনে রাখুন**

   | সুবিধা | অসুবিধা |
   |---|---|
   | Bandwidth অনেক বেশি | বসানো ও সারাতে দক্ষ লোক লাগে |
   | দূরে গেলেও signal কম দুর্বল হয় | আলো একমুখী |
   | Electromagnetic interference লাগে না | Cable ও interface-এর দাম বেশি |
   | হালকা, আড়ি পাতা কঠিন | |
   | রাসায়নিক ক্ষয় সহ্য করে | |

   </blockquote>
   </details>

16. **Which one of the following have higher bandwidth?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006]*  
   a) Shielded Twisted Pair  
   b) Unshielded Twisted Pair  
   c) Coaxial Cables  
   d) Fiber Optic Cables

   answer: d — Fiber Optic Cables  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Fiber Optic Cables।** এতে data যায় আলো দিয়ে, তাই প্রতি second-এ copper তারের চেয়ে অনেক বেশি data পাঠানো যায়।

   **আগে বেসিকটা বুঝি**

   **Bandwidth**-কে রাস্তার চওড়ার মতো ভাবুন। রাস্তা যত চওড়া, একসাথে তত বেশি গাড়ি চলে। Cable-এর bandwidth মানে সে কত বড় frequency-র পরিসর বহন করতে পারে। পরিসর বড় হলে প্রতি second-এ data-ও বেশি যায়।

   চারটি cable দুই দলের:

   - **Copper cable:** twisted pair (STP, UTP) ও coaxial। এতে চলে বিদ্যুৎ।
   - **Fiber cable:** কাচের তার। এতে চলে আলো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Copper-এ frequency বাড়ালে signal তাড়াতাড়ি দুর্বল হয় (**attenuation**) আর পাশের তারের গোলমালও ঢোকে। তাই একটা সীমার পর data বাড়ানো যায় না।
   - ধাপ ২: আলোর frequency অনেক বেশি, আর কাচের ভেতরে সে খুব কম দুর্বল হয়। বৈদ্যুতিক গোলমালও তাকে ছোঁয় না।
   - ধাপ ৩: তাই চারটির মধ্যে fiber-এর bandwidth সবচেয়ে বেশি। এই কারণেই সমুদ্রের তলার cable আর internet-এর মূল লাইন fiber-এর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Shielded Twisted Pair-এ পেঁচানো তারের উপর ধাতুর আবরণ থাকে, গোলমাল কমে। তবু copper-এর সীমা থেকে যায়।
   - (b) Unshielded Twisted Pair-এ সেই আবরণও নেই। সস্তা, office-এর LAN-এ চলে।
   - (c) Coaxial Cable twisted pair-এর চেয়ে বেশি frequency নিতে পারে, কিন্তু fiber-এর ধারেকাছে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রচলিত ক্রম (কম → বেশি): **UTP < STP < Coaxial < Fiber**।
   - Fiber-এর signal আলো, বাকি তিনটির signal বৈদ্যুতিক।
   - **EMI** (electromagnetic interference, বৈদ্যুতিক গোলমাল) থেকে পুরোপুরি মুক্ত শুধু fiber।
   - ব্যবহার: twisted pair → telephone ও LAN, coaxial → cable TV, fiber → backbone ও submarine cable।

   </blockquote>
   </details>

17. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)]*  
   A) Crossover  
   B) Straight through  
   C) Rolled  
   D) Shield twisted pair

   answer: C — Rolled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Rolled।** PC থেকে router বা switch-এর setup করতে যে বিশেষ তার লাগে, সেটি rolled বা rollover cable।

   **আগে বেসিকটা বুঝি**

   - **Host** মানে এখানে আপনার computer।
   - **COM port** হলো computer-এর serial port, যেখান দিয়ে data একটির পর একটি bit করে যায়।
   - **Console port** হলো router বা switch-এর গায়ে থাকা setup করার দরজা। প্রশ্নে "COM port of a router" লেখা, বোঝানো হয়েছে এই console port-কেই।

   নতুন router-এ এখনো IP address নেই, তাই network দিয়ে তার কাছে পৌঁছানো যায় না। সেজন্য সরাসরি একটি তার লাগিয়ে terminal program (যেমন PuTTY) দিয়ে command লিখতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এই তারে network-এর সাধারণ data যায় না, যায় শুধু setup-এর command। তাই Ethernet-এর straight বা crossover তার এখানে নয়।
   - ধাপ ২: Console-এর তারে pin-এর ক্রম পুরো উল্টে দেওয়া থাকে।

   ![Rollover cable-এ pin 1 যায় pin 8-এ, pin 2 যায় pin 7-এ, এভাবে সব pin উল্টো](images/computer-networks-rollover-pin-order-0400.svg)
   *Pin 1-এর লাল দাগটি ধরে এগোন, গিয়ে পড়বে pin 8-এ।*

   - ধাপ ৩: ক্রমটি যেন গড়িয়ে (roll over) উল্টে গেছে, তাই নাম **rolled / rollover cable**। আরেক নাম console cable।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Crossover দিয়ে একই ধরনের দুটি যন্ত্র জোড়া হয়, যেমন PC-PC বা switch-switch।
   - (B) Straight through দিয়ে ভিন্ন ধরনের যন্ত্র জোড়া হয়, যেমন PC-switch।
   - (D) Shielded twisted pair হলো তারের গঠন (গায়ে ধাতুর আবরণ), কোন pin কোথায় যাবে তার নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Cable | Pin | কোথায় লাগে |
   |---|---|---|
   | Straight-through | 1→1, 2→2 ... 8→8 | PC ↔ switch, switch ↔ router |
   | Crossover | 1→3, 2→6 (পাঠানো ও শোনার তার বদল) | PC ↔ PC, switch ↔ switch, PC ↔ router |
   | Rollover | 1→8, 2→7 ... 8→1 | PC-র COM port ↔ console port |

   - PC-র দিকে COM port-এ লাগাতে **RJ-45 to DB-9** adapter লাগে।

   </blockquote>
   </details>

18. **Which type of cable is used to connect the COM port of a host to the console port of a router or switch?** *[ICB Assistant Programmer 2017 NPU PreliAna 1034]*  
   (a) Crossover  
   (b) Straight-through  
   (c) Rolled  
   (d) none of these

   answer: c — Rolled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Rolled।** Computer-এর COM port আর router বা switch-এর console port জোড়ার তার হলো rolled (rollover) cable।

   **আগে বেসিকটা বুঝি**

   Router বা switch-এ দুই রকম port থাকে:

   - **Ethernet port:** এখান দিয়ে ব্যবহারকারীদের data চলে, যেমন আপনার browsing।
   - **Console port:** এখান দিয়ে শুধু admin যন্ত্রটিকে নির্দেশ দেন, যেমন IP address বসানো বা password দেওয়া।

   Computer-এর পুরোনো ধাঁচের serial port-কে বলে **COM port**। Console port-ও serial ধরনের, তাই এই দুটি সরাসরি জোড়া যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "console port" কথাটি আছে, মানে কাজটি **configuration**, data পাঠানো নয়।
   - ধাপ ২: Console port-এর জন্য তৈরি তারে এক মাথার 1, 2, 3 ... 8 নম্বর pin অন্য মাথায় 8, 7, 6 ... 1 হয়ে যায়।
   - ধাপ ৩: ক্রম এভাবে উল্টে "roll" হয়ে যায় বলে একে **rolled** বা **rollover cable** বলে।

   হাতে নিয়ে চেনার উপায়: দুই মাথার connector পাশাপাশি একই দিকে ধরুন। রঙের ক্রম একটিতে যা, অন্যটিতে ঠিক তার উল্টো হলে সেটি rollover।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Crossover-এ সব pin উল্টো হয় না, শুধু পাঠানো আর শোনার তারজোড়া অদলবদল হয় (1→3, 2→6)। PC-PC বা switch-switch-এ লাগে।
   - (b) Straight-through-এ pin একই থাকে (1→1)। PC থেকে switch-এর Ethernet port-এ লাগে।
   - (d) none of these নয়, কারণ rolled ঠিক উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   - শব্দ মেলান: **console port → rollover**, **ভিন্ন যন্ত্র → straight**, **একই ধরনের যন্ত্র → crossover**।
   - Rollover-এর pin জোড়া: 1↔8, 2↔7, 3↔6, 4↔5। প্রতিটি জোড়ার যোগফল 9।
   - মূল network-এর বাইরে আলাদা পথে যন্ত্র চালানোকে **out-of-band management** বলে, console তার একটি উদাহরণ।
   - এখনকার অনেক laptop-এ COM port নেই, তাই USB console cable বা USB-serial adapter ব্যবহার হয়।

   </blockquote>
   </details>

19. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)]*  
   A) Crossover  
   B) Straight-through  
   C) Rolled  
   D) Shielded twisted pair

   answer: C — Rolled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Rolled।** PC-র COM port দিয়ে router বা switch-এর setup করার তারটির নাম rolled cable, অন্য নাম console cable।

   **আগে বেসিকটা বুঝি**

   নতুন একটি router কিনে এনেছেন। তার IP address নেই, password-ও দেওয়া হয়নি। তাহলে প্রথম নির্দেশটা দেবেন কীভাবে?

   Router-এর গায়ে এজন্য **console port** থাকে। PC-র serial port (**COM port**) থেকে একটি তার সেখানে লাগিয়ে command লেখা হয়। প্রশ্নে router-এর এই port-কেও "COM port" বলা হয়েছে, সঠিক নাম console port।

   Twisted pair তারের মাথায় 8টি pin থাকে। কোন pin অন্য মাথার কোন pin-এ যাবে, তা দিয়েই তারের নাম ঠিক হয়।

   **এবার প্রশ্নটা সমাধান করি**

   এক মাথার pin 1 থেকে 8 অন্য মাথায় কোথায় যায়, পাশাপাশি দেখুন:

   | এক মাথা | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
   |---|---|---|---|---|---|---|---|---|
   | Straight-through | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
   | Crossover (10/100 Mbps) | 3 | 6 | 1 | 4 | 5 | 2 | 7 | 8 |
   | **Rolled** | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |

   - ধাপ ১: কাজটি setup-এর, তাই চাই console port-এর তার।
   - ধাপ ২: Console port-এর জন্য লাগে সেই তার, যার ক্রম পুরো উল্টো। Table-এর শেষ row-টি সেটাই, মানে **rolled**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Crossover একই ধরনের দুটি যন্ত্রের মধ্যে data নেয় (switch-switch, PC-PC)।
   - (B) Straight-through ভিন্ন ধরনের যন্ত্রের মধ্যে data নেয় (PC-switch)।
   - (D) Shielded twisted pair মানে ধাতুর আবরণ দেওয়া তার। Straight, crossover দুই রকমই এ দিয়ে বানানো যায়, তাই এটি আলাদা প্রশ্নের উত্তর।

   **পরীক্ষার জন্য মনে রাখুন**

   - Rolled = rollover = console cable, তিনটি একই জিনিসের নাম।
   - এই তারে ব্যবহারকারীর data যায় না, শুধু যন্ত্র চালানোর নির্দেশ যায়।
   - PC-র 9-pin COM port-এ লাগাতে RJ-45 to DB-9 adapter লাগে।
   - **Auto-MDIX** থাকলে Ethernet port নিজেই বুঝে নেয় তার straight না crossover। Console port-এর তার কিন্তু এভাবে বদলানো যায় না।

   </blockquote>
   </details>

20. **Fiber optical cable is used for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)]*  
   A) LAN in an office  
   B) telephone lines  
   C) data connectivity among the branches of offices  
   D) None of the above

   answer: C — data connectivity among the branches of offices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) data connectivity among the branches of offices।** Fiber অনেক দূরে অনেক data নিতে পারে, তাই দূরের শাখাগুলো জুড়তে এটিই মানানসই।

   **আগে বেসিকটা বুঝি**

   কোন কাজে কোন তার নেব, তা ঠিক করতে দুটি প্রশ্ন করা হয়: **কত দূর?** আর **কত data?**

   - **UTP cable** (সাধারণ LAN তার) সস্তা, কিন্তু এক টানে সর্বোচ্চ 100 m।
   - **Optical fiber** দামি, কিন্তু আলো দিয়ে data পাঠায় বলে অনেক কিলোমিটার যায়। Data-ও নেয় অনেক বেশি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি bank-এর শাখাগুলো ভাবুন, একটি থেকে আরেকটি কয়েক কিলোমিটার দূরে। 100 m-এর তার এখানে অচল।
   - ধাপ ২: সব শাখার হিসাব, লেনদেন, CCTV একসাথে চলে, তাই data-ও অনেক।
   - ধাপ ৩: দূরত্ব বেশি, data-ও বেশি। দুটোই পূরণ করে fiber।

   প্রশ্নটি একটু ঢিলেঢালা, কারণ বাস্তবে office-এর LAN বা telephone-এর মূল লাইনেও fiber থাকে। তবে চারটির মধ্যে fiber-এর সবচেয়ে মানানসই ব্যবহার (C)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) এক office-এর ভেতরের দূরত্ব কম, সেখানে সস্তা UTP-ই চলে। Fiber থাকলে তা সাধারণত তলা থেকে তলায় মূল লাইনে।
   - (B) বাসার telephone line প্রচলিতভাবে copper twisted pair।
   - (D) (C) ঠিক, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Fiber লাগে: internet backbone (মূল লাইন), submarine cable, দালান থেকে দালানে বা শাখা থেকে শাখায় সংযোগ, FTTH (Fiber To The Home)।
   - UTP-তে Ethernet-এর সীমা **100 m**।
   - Fiber কাজ করে **total internal reflection** নীতিতে।
   - বহু শাখা জুড়ে তৈরি বড় network-কে **WAN** (Wide Area Network) বলে, এক office-এর network হলো **LAN** (Local Area Network)।

   </blockquote>
   </details>

21. **Which of the following wiring standards would most likely be used to connect a single network node to a switch?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. Loopback  
   b. Straight  
   c. Rollover  
   d. Crossover

   answer: b — Straight  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Straight।** PC আর switch ভিন্ন ধরনের যন্ত্র, তাই সোজা তার (straight-through cable) দিয়েই জোড়া হয়।

   **আগে বেসিকটা বুঝি**

   - **Network node** মানে network-এ যুক্ত একটি যন্ত্র, এখানে একটি computer।
   - **Switch** এমন বাক্স, যেখানে অনেক computer-এর তার এসে মেলে।
   - কথা বলার নিয়ম সোজা: একজনের **মুখ** যেন অন্যজনের **কানে** লাগে। তারেও তাই, এক যন্ত্রের পাঠানোর pin অন্য যন্ত্রের শোনার pin-এ যেতে হবে।

   10/100 Mbps Ethernet-এ PC পাঠায় pin 1 ও 2 দিয়ে, শোনে pin 3 ও 6 দিয়ে। Switch-এর port উল্টো করে বানানো: সে শোনে 1 ও 2-এ, পাঠায় 3 ও 6-এ।

   ![PC-র pin 1, 2 থেকে switch-এর pin 1, 2-এ data যায়; switch-এর pin 3, 6 থেকে PC-র pin 3, 6-এ আসে](images/computer-networks-straight-through-pc-switch-0404.svg)
   *তার কোথাও আড়াআড়ি হয়নি, তবু পাঠানোর pin শোনার pin-এ পৌঁছেছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একটি node আর একটি switch, মানে দুটি ভিন্ন ধরনের যন্ত্র।
   - ধাপ ২: মুখ-কান বদলের কাজ switch নিজের ভেতরেই করে রেখেছে।
   - ধাপ ৩: তাই তারে 1→1, 2→2, 3→3, 6→6 সোজা রাখলেই হয়। এটাই **straight**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Loopback যন্ত্রের নিজের পাঠানো signal নিজের কাছেই ফেরত আনে। Port পরীক্ষা করতে লাগে।
   - (c) Rollover দিয়ে PC-র COM port থেকে router বা switch-এর console port-এ setup করা হয়।
   - (d) Crossover লাগে একই ধরনের দুটি যন্ত্রে (PC-PC, switch-switch), কারণ তখন দুজনেরই মুখ একই pin-এ।

   **পরীক্ষার জন্য মনে রাখুন**

   - ভিন্ন যন্ত্র → **straight**: PC ↔ switch, switch ↔ router।
   - একই ধরনের যন্ত্র → **crossover**: PC ↔ PC, switch ↔ switch, router ↔ router।
   - ব্যতিক্রম মনে হয় এমন জোড়া: **PC ↔ router = crossover**, কারণ দুটোই pin 1, 2 দিয়ে পাঠায়।
   - Straight-এর দুই মাথায় একই standard (T568B-T568B), crossover-এ দুই রকম (T568A-T568B)।
   - নতুন যন্ত্রে **Auto-MDIX** থাকলে যেকোনো তারেই চলে।

   </blockquote>
   </details>

22. **Which of the following WAN technologies requires fiber optics?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. POTS  
   b. SONET  
   c. ADSL  
   d. PSTN

   answer: b — SONET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) SONET।** SONET বানানোই হয়েছে optical fiber-এর উপর চলার জন্য, নামের ভেতরেই "Optical" আছে।

   **আগে বেসিকটা বুঝি**

   - **WAN** (Wide Area Network) মানে অনেক দূর জুড়ে ছড়ানো network, যেমন এক শহর থেকে আরেক শহর।
   - **Requires fiber** মানে fiber ছাড়া চলেই না। "Fiber-এও চলতে পারে" আর "fiber লাগবেই" এক কথা নয়।

   অপশনগুলোর পুরো নাম খুললেই প্রশ্নটি সহজ হয়ে যায়:

   | সংক্ষেপ | পুরো নাম | তার |
   |---|---|---|
   | POTS | Plain Old Telephone Service | copper |
   | **SONET** | Synchronous **Optical** Network | optical fiber |
   | ADSL | Asymmetric Digital Subscriber Line | copper telephone line |
   | PSTN | Public Switched Telephone Network | বাসা পর্যন্ত মূলত copper |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Fiber-এ চলে আলো, আর আলো-সংক্রান্ত ইংরেজি শব্দ **optical**।
   - ধাপ ২: চারটির মধ্যে শুধু SONET-এর নামে Optical আছে।
   - ধাপ ৩: কাজেও মেলে। Telephone কোম্পানি ও বড় ISP শহরে শহরে বিপুল data পাঠাতে fiber-এ SONET standard ব্যবহার করে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) POTS হলো পুরোনো সাধারণ telephone সেবা, চলে copper twisted pair-এ।
   - (c) ADSL সেই একই telephone তারে internet দেয়।
   - (d) PSTN পুরো telephone network-এর নাম। ভেতরের মূল লাইনে fiber থাকতে পারে, কিন্তু গ্রাহকের লাইন প্রচলিতভাবে copper, তাই fiber "লাগবেই" নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SONET-এর গতি লেখা হয় **OC-n** (Optical Carrier) দিয়ে, আর OC-n = n × 51.84 Mbps।
   - OC-1 = 51.84 Mbps, OC-3 = 3 × 51.84 = **155.52 Mbps**, OC-12 = 622.08 Mbps, OC-48 ≈ 2.5 Gbps।
   - উত্তর আমেরিকায় SONET, বাকি বিশ্বে এর জুড়ি **SDH**। SDH-এর STM-1 = 155.52 Mbps, অর্থাৎ OC-3-এর সমান।

   </blockquote>
   </details>

23. **Which of the following WAN technology types does not use an Ethernet cable as a medium for communication and is used for long distances?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. DSL  
   b. WiMAX  
   c. E3/T3  
   d. ATM

   answer: b — WiMAX  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) WiMAX.** WiMAX is a *wireless* broadband technology. It sends data through the air by radio, so it needs no cable, and one base station can cover many kilometres.

   **Why it is right**

   **WiMAX** stands for *Worldwide Interoperability for Microwave Access*. It is based on the **IEEE 802.16** standard. A WiMAX base station can serve users up to about **50 km** away in ideal fixed conditions (much less for mobile users or where there are obstacles). It was designed as a "last mile" broadband link for areas where laying cables is costly. Because it is wireless and long-range, it matches both parts of the question.

   **Why the other options are wrong**

   - (a) DSL (Digital Subscriber Line) – runs over copper telephone lines, and it works only a few kilometres from the telephone exchange.
   - (c) E3/T3 – leased digital lines (34 Mbps and 45 Mbps). They run over coaxial cable or fiber.
   - (d) ATM (Asynchronous Transfer Mode) – a cell-switching technology (53-byte cells) that normally runs over fiber (SONET) or copper, so it still uses wired media.

   **Remember for the exam**

   | Standard | Name | Range |
   |---|---|---|
   | IEEE 802.11 | Wi-Fi (WLAN) | about 30–100 m |
   | IEEE 802.15 | Bluetooth (WPAN) | about 10 m |
   | IEEE 802.16 | WiMAX (WMAN) | up to about 50 km |
   | IEEE 802.3 | Ethernet (wired LAN) | 100 m on UTP |

   - ATM cell size: **53 bytes** (5-byte header + 48-byte payload).
   - T1 = 1.544 Mbps, E1 = 2.048 Mbps, T3 = 44.736 Mbps, E3 = 34.368 Mbps.

   </blockquote>
   </details>

24. **Which of the following is strictly used to convert analog to digital signals?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. NIC  
   b. Modem  
   c. Repeater  
   d. Hub

   answer: b — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Modem।** চারটি যন্ত্রের মধ্যে শুধু modem-ই analog আর digital signal-এর মধ্যে বদল ঘটায়।

   **আগে বেসিকটা বুঝি**

   - **Digital signal** মানে শুধু 0 আর 1, যেমন switch-এর off আর on। Computer এই ভাষা বোঝে।
   - **Analog signal** মানে একটানা ওঠানামা করা ঢেউ, যেমন গলার স্বর। পুরোনো telephone line এই ভাষার জন্য তৈরি।

   তাই telephone line দিয়ে internet চালাতে মাঝে একজন অনুবাদক লাগে। সেই অনুবাদকই **modem**:

   - **MO**dulation: computer-এর digital bit-কে analog ঢেউ বানিয়ে line-এ পাঠানো।
   - **DEM**odulation: line থেকে আসা analog ঢেউকে আবার digital bit বানানো।

   ![দুই computer-এর মাঝে দুটি modem; একটি digital data-কে analog করে telephone line-এ দেয়, অন্যটি আবার digital করে](images/computer-networks-modem-telephone-line-communication.png)
   *দুই মাথায় দুটি modem দেখুন, মাঝের telephone line-এ চলে analog signal। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে analog → digital বদল।
   - ধাপ ২: Modem-এর demodulation অংশ ঠিক এটাই করে। বাকি তিন যন্ত্র signal-এর ধরন বদলায় না।

   প্রশ্নের "strictly" কথাটি পুরো ঠিক নয়, কারণ modem দুদিকেই বদল করে। কেবল analog → digital করার যন্ত্রের নাম **ADC** (Analog-to-Digital Converter), সেটি অপশনে নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) NIC (Network Interface Card) computer-কে LAN-এর সাথে যুক্ত করে, digital data নিয়েই কাজ করে।
   - (c) Repeater দুর্বল signal-কে নতুন করে তাজা বানিয়ে দূরে পাঠায়, ধরন বদলায় না।
   - (d) Hub এক port-এ যা পায়, বাকি সব port-এ তার copy পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Modem** = modulator + demodulator, digital data-কে analog line-এ পাঠায়।
   - **Codec** = coder + decoder, analog জিনিসকে (যেমন কণ্ঠ) digital বানায়।
   - Modem, repeater, hub: Physical layer। Switch: Data link layer। Router: Network layer।
   - Dial-up modem-এর সর্বোচ্চ গতি 56 kbps।

   </blockquote>
   </details>

25. **Which of the following is a guided transmission medium?** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 481], [49th Special BCS (Computer Science) NPU PreliAna 825]*  
   (a) Radiowave  
   (b) Microwave  
   (c) Coaxial Cable  
   (d) Infrared

   answer: c — Coaxial Cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Coaxial Cable।** এটি একটি আসল তার, signal তার ধরে বাঁধা পথে চলে, তাই এটি guided medium।

   **আগে বেসিকটা বুঝি**

   **Transmission medium** মানে যার ভেতর দিয়ে signal এক যন্ত্র থেকে আরেক যন্ত্রে যায়। এটি দুই রকম:

   | | Guided | Unguided |
   |---|---|---|
   | মানে | পথ দেখানো, বাঁধা পথ | পথ বাঁধা নেই |
   | কী দিয়ে | তার বা cable | বাতাস বা শূন্যস্থান |
   | অন্য নাম | wired, bounded | wireless, unbounded |
   | উদাহরণ | twisted pair, coaxial, optical fiber | radio wave, microwave, infrared |

   সহজ তুলনা: ট্রেন চলে রেললাইন ধরে, এটি guided। পাখি ওড়ে খোলা আকাশে, এটি unguided।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি অপশনকে জিজ্ঞেস করুন, "এটা কি হাতে ধরা যায় এমন তার?"
   - ধাপ ২: Radiowave, microwave আর infrared হলো তরঙ্গ, তার নয়।
   - ধাপ ৩: Coaxial cable হাতে ধরা যায়। এর মাঝে copper তার, তার উপর insulator, তার উপর ধাতুর জাল, শেষে plastic খোল। Signal এর ভেতরেই থাকে। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Radiowave বাতাসে চারদিকে ছড়ায়, যেমন FM radio।
   - (b) Microwave বাতাসে সোজা পথে যায়, antenna দুটিকে মুখোমুখি থাকতে হয়।
   - (d) Infrared-ও তারবিহীন, যেমন TV-র remote। দেয়াল ভেদ করতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Guided মাত্র তিনটি: **twisted pair, coaxial, optical fiber**। এর বাইরে কিছু দেখলে সাধারণত unguided।
   - Infrared আর optical fiber দুটোতেই আলো-জাতীয় তরঙ্গ, কিন্তু fiber guided, infrared unguided।
   - Connector: coaxial → **BNC**, LAN-এর twisted pair → **RJ-45**, telephone → RJ-11।
   - পুরোনো Ethernet-এ coaxial লাগত: 10BASE2 (সরু) ও 10BASE5 (মোটা)।

   </blockquote>
   </details>

26. **Which type of cable is most commonly used to connect computers in an Ethernet LAN?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Fiber-optic cable  
   B. Shielded twisted pair (STP)  
   C. Unshielded twisted pair (UTP)  
   D. Coaxial cable

   answer: C — Unshielded twisted pair (UTP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) Unshielded twisted pair (UTP)।** সস্তা, নরম আর বসানো সহজ বলে Ethernet LAN-এ এই তারই সবচেয়ে বেশি চলে।

   **আগে বেসিকটা বুঝি**

   - **LAN** (Local Area Network) মানে এক বাসা, office বা lab-এর ভেতরের ছোট network।
   - **Ethernet** হলো তার দিয়ে LAN বানানোর সবচেয়ে প্রচলিত standard।
   - **Twisted pair** মানে দুটি করে copper তার একে অপরের সাথে পেঁচানো। LAN-এর তারে এমন 4 জোড়া, মোট 8টি তার থাকে।
   - **Unshielded** মানে জোড়াগুলোর উপর ধাতুর আবরণ নেই, শুধু plastic খোল।

   ![Unshielded twisted pair: দুটি copper তার পেঁচানো, বাইরে কোনো ধাতব আবরণ নেই](images/computer-networks-unshielded-twisted-pair.jpg)
   *তার দুটির পেঁচটি দেখুন। ছবি: GeeksforGeeks।*

   পেঁচানো হয় কেন? বাইরের গোলমাল তখন দুই তারেই প্রায় সমান লাগে। Receiver দুই তারের পার্থক্য দেখে, তাই সমান গোলমাল কাটাকাটি হয়ে যায়। পাশের জোড়ার signal ঢুকে পড়া (**crosstalk**)-ও কমে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: LAN-এ দূরত্ব কম। UTP এক টানে 100 m যায়, বেশির ভাগ office-এ এটুকুই যথেষ্ট।
   - ধাপ ২: অনেক computer, অনেক তার। তাই দাম কম হওয়া দরকার, আর UTP সবচেয়ে সস্তা।
   - ধাপ ৩: Cat5e বা Cat6 UTP-তেই 1 Gbps পাওয়া যায়। কম দামে কাজ হয় বলে এটিই সবচেয়ে প্রচলিত।

   **বাকি অপশনগুলো কেন ভুল**

   - A. Fiber-optic cable দ্রুত ও গোলমালমুক্ত, কিন্তু দামি। লাগে মূল লাইনে বা দূরের সংযোগে।
   - B. STP-তে ধাতুর আবরণ আছে, তাই দাম বেশি ও শক্ত। লাগে কারখানার মতো বৈদ্যুতিক গোলমালের জায়গায়।
   - D. Coaxial cable পুরোনো Ethernet-এ (10BASE2, 10BASE5) চলত, এখন মূলত cable TV-তে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Category | Bandwidth | গতি |
   |---|---|---|
   | Cat5e | 100 MHz | 1 Gbps |
   | Cat6 | 250 MHz | 1 Gbps (প্রায় 55 m পর্যন্ত 10 Gbps) |
   | Cat6a | 500 MHz | 100 m পর্যন্ত 10 Gbps |

   - UTP-র connector **RJ-45**, সর্বোচ্চ দৈর্ঘ্য **100 m**।
   - `1000BASE-T`-এর "T" মানে twisted pair।
   - দুই মাথায় একই standard (T568B) = straight-through, এক মাথায় T568A ও অন্য মাথায় T568B = crossover।

   </blockquote>
   </details>

## Data Transmission & Modes (19)

1. **For the symbol times of QPSK (TQ) and BPSK (TB), we have:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) TQ = 0.25TB  
   (b) TQ = 4TB  
   (c) TQ = 0.5TB  
   (d) TQ = 2TB

   answer: d — TQ = 2TB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) TQ = 2TB।** QPSK-র একটি symbol 2 bit বহন করে, BPSK-র একটি symbol 1 bit, তাই QPSK-র symbol দ্বিগুণ সময় নেয়।

   **আগে বেসিকটা বুঝি**

   বাতাসে বা তারে 0 আর 1 সরাসরি পাঠানো যায় না, একটি ঢেউয়ের কিছু একটা বদলে বোঝাতে হয়। **PSK** (Phase Shift Keying)-তে বদলানো হয় ঢেউয়ের **phase**, মানে ঢেউটি কোন জায়গা থেকে শুরু হচ্ছে।

   - **Symbol** মানে ঢেউয়ের একটি টুকরো, যার phase একটাই।
   - **Symbol time** মানে সেই টুকরো কতক্ষণ চলে।
   - **BPSK** (Binary PSK): phase 2 রকম। 2টি চিহ্ন দিয়ে বোঝানো যায় 0 বা 1, অর্থাৎ 1 bit।
   - **QPSK** (Quadrature PSK): phase 4 রকম। 4টি চিহ্ন দিয়ে বোঝানো যায় 00, 01, 10, 11, অর্থাৎ 2 bit।

   **এবার প্রশ্নটা সমাধান করি**

   দুটিই একই গতিতে bit পাঠাচ্ছে ধরে `1 0 1 1` পাঠাই:

   ![1 0 1 1 পাঠাতে BPSK-র 4টি symbol, QPSK-র 2টি symbol; QPSK-র প্রতিটি symbol দ্বিগুণ লম্বা](images/computer-networks-bpsk-qpsk-symbol-time-0410.svg)
   *নিচের সবুজ ঘর উপরের দুটি নীল ঘরের সমান চওড়া।*

   - ধাপ ১: একটি bit-এর সময় $T_b$ ধরি। BPSK-র এক symbol = 1 bit, তাই $T_B = T_b$।
   - ধাপ ২: QPSK-র এক symbol = 2 bit, তাই $T_Q = 2T_b$।
   - ধাপ ৩: $T_b$-এর জায়গায় $T_B$ বসালে $T_Q = 2T_B$।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 0.25TB আর (c) 0.5TB হলে QPSK-র symbol ছোট হতো। অথচ বেশি bit বয় বলে এটি লম্বা। (c) হলো উত্তরটি উল্টে ফেলার ভুল।
   - (b) 4TB হতে symbol-প্রতি 4 bit লাগত, মানে 16 রকম চিহ্ন (যেমন 16-QAM)।

   **পরীক্ষার জন্য মনে রাখুন**

   | পদ্ধতি | চিহ্ন (M) | Bit প্রতি symbol | Symbol time |
   |---|---|---|---|
   | BPSK | 2 | 1 | $T_b$ |
   | QPSK | 4 | 2 | $2T_b$ |
   | 8-PSK | 8 | 3 | $3T_b$ |
   | 16-QAM | 16 | 4 | $4T_b$ |

   - Bit প্রতি symbol = $\log_2 M$।
   - Symbol লম্বা মানে প্রতি second-এ symbol কম। তাই একই bit rate-এ QPSK-র **bandwidth লাগে BPSK-র অর্ধেক**।

   </blockquote>
   </details>

2. **Which of the following offers a higher slope-overload and granular noise?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 859]*  
   (a) DPCM  
   (b) DM  
   (c) APM  
   (d) PCM

   answer: b — DM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) DM।** Delta Modulation প্রতিবার একই মাপের ধাপে ওঠে বা নামে, তাই এই দুই ধরনের ভুল এতেই সবচেয়ে বেশি হয়।

   **আগে বেসিকটা বুঝি**

   কণ্ঠের মতো analog signal-কে bit বানানোর একটি সহজ উপায় **DM** (Delta Modulation)। এটি signal-এর পুরো মান পাঠায় না। শুধু বলে, "আগের চেয়ে বেড়েছে (1), না কমেছে (0)?" অর্থাৎ প্রতি sample-এ মাত্র **1 bit**।

   Receiver এই 1 আর 0 দেখে একটি সিঁড়ি আঁকে। 1 পেলে এক ধাপ ওঠে, 0 পেলে এক ধাপ নামে। ধাপের উচ্চতাকে বলে **step size**, আর সাধারণ DM-এ এটি সব সময় একই থাকে। সমস্যা শুরু এখানেই।

   ![নীল আসল signal আর কমলা সিঁড়ি: সমান অংশে সিঁড়ি ওঠানামা করে, খাড়া অংশে সিঁড়ি পিছিয়ে পড়ে](images/computer-networks-delta-modulation-errors-0411.svg)
   *বাঁয়ের সমান অংশে granular noise, মাঝের খাড়া অংশে slope overload।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Signal খুব দ্রুত বাড়লে ছোট ছোট ধাপে সিঁড়ি তাকে ধরতে পারে না, পিছিয়ে পড়ে। এর নাম **slope overload**।
   - ধাপ ২: Signal প্রায় সমান থাকলেও সিঁড়ি থামতে পারে না, একবার ওঠে একবার নামে। এই অকারণ কাঁপুনির নাম **granular noise**।
   - ধাপ ৩: ধাপ বড় করলে প্রথমটি কমে কিন্তু দ্বিতীয়টি বাড়ে, ছোট করলে উল্টো। ধাপ একটাই বলে DM দুটোর মাঝে আটকে যায়। তাই উত্তর DM।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) DPCM (Differential PCM) আগের মানের সাথে পার্থক্যটা কয়েক bit দিয়ে পাঠায়। তাই ছোট-বড় নানা মাপে নড়তে পারে, ভুল কম হয়।
   - (c) APM এখানে পরিচিত কোনো পদ্ধতি নয়। ADM (Adaptive DM)-এর ছাপার ভুল হতে পারে। ADM হলেও উত্তর DM-ই, কারণ ADM ধাপের মাপ বদলে দুটো ভুলই কমায়।
   - (d) PCM প্রতিটি sample-এর পুরো মান কয়েক bit দিয়ে পাঠায়। এতে শুধু **quantization noise** (মানকে কাছের ধাপে বসানোর ভুল) থাকে।

   **পরীক্ষার জন্য মনে রাখুন**

   - ধাপ খুব **ছোট** → slope overload। ধাপ খুব **বড়** → granular noise।
   - DM = 1 bit প্রতি sample, ধাপ স্থির। ADM = ধাপ বদলায়।
   - PCM = n bit প্রতি sample (telephone-এ 8)।

   </blockquote>
   </details>

3. **Communication between a computer and a keyboard involves ______ transmission.** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) Automatic  
   b) Half-duplex  
   c) Full-duplex  
   d) Simplex

   answer: d — Simplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Simplex।** Keyboard শুধু পাঠায়, computer শুধু নেয়। Data চলে এক দিকেই।

   **আগে বেসিকটা বুঝি**

   দুটি যন্ত্রের মধ্যে data কোন দিকে চলতে পারে, তাকে বলে **transmission mode**। রাস্তার সাথে মিলিয়ে ভাবুন:

   | Mode | রাস্তার মতো | উদাহরণ |
   |---|---|---|
   | **Simplex** | one-way রাস্তা | keyboard → computer, TV সম্প্রচার |
   | **Half-duplex** | এক lane-এর সেতু, পালা করে দুদিক থেকে পার হয় | walkie-talkie |
   | **Full-duplex** | দুই lane-এর রাস্তা, একসাথে দুদিকে চলে | telephone |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Keyboard একটি **input device**। আপনি key চাপলে সে খবরটা computer-এ পাঠায়।
   - ধাপ ২: Computer কি keyboard-এ লেখা ফেরত পাঠায়? না। লেখা দেখা যায় monitor-এ, সেটি আলাদা যন্ত্র।
   - ধাপ ৩: এক দিকেই data চলে, তাই mode হলো **simplex**।

   পাঠ্যবইয়ে keyboard আর পুরোনো ধাঁচের monitor, এই দুটিই simplex-এর উদাহরণ। বাস্তবে এখনকার keyboard-এ Caps Lock-এর বাতি জ্বালানোর মতো সামান্য নির্দেশ computer থেকেও আসে, তবে পরীক্ষায় উত্তর simplex।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Automatic নামে কোনো transmission mode নেই।
   - b) Half-duplex-এ দুই পক্ষই পাঠায়, তবে একজনের পর একজন।
   - c) Full-duplex-এ দুই পক্ষ একই সময়ে পাঠায় ও শোনে।

   **পরীক্ষার জন্য মনে রাখুন**

   - Keyboard, mouse, monitor, radio, TV → **simplex**।
   - Walkie-talkie, CB radio → **half-duplex**।
   - Telephone, mobile call → **full-duplex**।
   - Simplex-এ line-এর পুরো ক্ষমতা এক দিকের কাজেই লাগে।

   </blockquote>
   </details>

4. **_______ is a standard to allow telephones on the public telephone network to talk to computers connected to the Internet.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 933]*  
   (a) SIP  
   (b) H.323  
   (c) IEEE 802.3  
   (d) V.90bis

   answer: b — H.323  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) H.323।** সাধারণ telephone আর internet-এ থাকা computer-এর মধ্যে কথা বলার ব্যবস্থা দেয় H.323 standard।

   **আগে বেসিকটা বুঝি**

   - **Public telephone network** বা **PSTN** হলো সাধারণ telephone-এর network।
   - **Internet** চলে packet দিয়ে: কথা ছোট ছোট টুকরো হয়ে যায়।
   - **VoIP** (Voice over IP) মানে internet দিয়ে কথা বলা।

   Telephone আর internet দুই ভাষায় কথা বলে। তাই মাঝে একজন দোভাষী লাগে, যার নাম **gateway**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল কথা দুটি: "telephones on the public telephone network" আর "computers connected to the Internet"।
   - ধাপ ২: এই দুইকে জোড়ার নিয়ম বানিয়েছে **ITU** (telephone জগতের আন্তর্জাতিক সংস্থা), নাম **H.323**। পাঠ্যবইয়ে এর সংজ্ঞা প্রায় প্রশ্নের ভাষাতেই লেখা।
   - ধাপ ৩: H.323-এর প্রধান অংশ মিলিয়ে নিন:

   | অংশ | কাজ |
   |---|---|
   | Terminal | internet-এ থাকা computer বা phone |
   | Gateway | telephone network আর internet-এর মাঝে অনুবাদ করে |
   | Gatekeeper | কে call করতে পারবে, তা নিয়ন্ত্রণ করে |

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SIP (Session Initiation Protocol) call শুরু ও শেষ করার protocol, বানিয়েছে IETF। এটিই সবচেয়ে বড় ফাঁদ, কারণ এটিও VoIP-এর। তবে বইয়ের এই সংজ্ঞাটি H.323-এর।
   - (c) IEEE 802.3 হলো Ethernet LAN-এর standard।
   - (d) V.90 হলো 56 kbps dial-up modem-এর standard। সেটি telephone line-এ data পাঠায়, telephone আর computer-এর মধ্যে কথা বলার ব্যবস্থা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **H.323 → ITU**, **SIP → IETF**। দুটোই VoIP-এর signaling (call বসানো ও কাটার কাজ)।
   - কথার আসল data বয় **RTP**, আর মান কেমন হচ্ছে তা জানায় **RTCP**।
   - H.323 একা একটি protocol নয়, অনেক protocol-এর পরিবার (যেমন call control-এ H.245)।

   </blockquote>
   </details>

5. **The _______ is an HFC network device installed inside the distribution hub that receives data from the internet and passes them to the combiner.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 925]*  
   (a) CM  
   (b) CMTS  
   (c) DOCSIS  
   (d) MCNS

   answer: b — CMTS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) CMTS।** Cable কোম্পানির distribution hub-এ বসে internet-এর data নিয়ে combiner-কে দেয় CMTS।

   **আগে বেসিকটা বুঝি**

   এখানে cable TV-র লাইন দিয়ে internet দেওয়ার কথা হচ্ছে।

   - **HFC** (Hybrid Fiber-Coaxial) মানে মেশানো network: দূরের পথে fiber, বাসার কাছে coaxial cable।
   - **Distribution hub** হলো এলাকার cable কোম্পানির কেন্দ্র, যেখান থেকে অনেক বাসায় লাইন যায়।
   - **Combiner** TV channel আর internet-এর data এক তারে মিলিয়ে দেয়।

   এখানে দুটি যন্ত্রের নাম কাছাকাছি, তাই গুলিয়ে যায়:

   - **CM** (Cable Modem): থাকে **আপনার বাসায়**।
   - **CMTS** (Cable Modem Termination System): থাকে **কোম্পানির hub-এ**। সব বাসার modem এর সাথে কথা বলে। (কিছু বইয়ে T-এর পুরো রূপ Transmission লেখা।)

   ![Internet থেকে data CMTS-এ, সেখান থেকে combiner হয়ে cable দিয়ে বাসার CM-এ যায়](images/computer-networks-hfc-cmts-combiner-0414.svg)
   *সবুজ বাক্সের ভেতরে CMTS ও combiner পাশাপাশি আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "installed inside the distribution hub" বলছে যন্ত্রটি কোম্পানির দিকে। তাই CM বাদ।
   - ধাপ ২: "receives data from the internet and passes them to the combiner" ঠিক CMTS-এর কাজ।
   - ধাপ ৩: প্রশ্নে "device" চাওয়া হয়েছে। DOCSIS ও MCNS যন্ত্রই নয়। তাই উত্তর CMTS।

   উল্টো দিকেও (upstream) CMTS বাসা থেকে আসা data নিয়ে internet-এ পাঠায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) CM গ্রাহকের বাসায় বসে, hub-এ নয়।
   - (c) DOCSIS (Data Over Cable Service Interface Specification) হলো cable লাইনে data পাঠানোর **standard**।
   - (d) MCNS (Multimedia Cable Network System) হলো DOCSIS তৈরি করা কোম্পানিগুলোর **জোট**।

   **পরীক্ষার জন্য মনে রাখুন**

   - **CM = বাসা, CMTS = hub, DOCSIS = নিয়ম।**
   - DSL-এর জগতে CMTS-এর মতো কাজ করে **DSLAM**।
   - Cable-এর bandwidth এলাকার সবাই ভাগ করে নেয়, DSL-এ প্রত্যেকের telephone line আলাদা।

   </blockquote>
   </details>

6. **If the end office receives two bursts of analog signals with frequencies of 697 and 1477 Hz, then the number ____ has been punched.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 929]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 3।** Keypad-এ 697 Hz-এর row আর 1477 Hz-এর column যেখানে মেলে, সেখানে আছে 3।

   **আগে বেসিকটা বুঝি**

   Telephone-এর button চাপলে "টুট" শব্দ হয়। সেটি আসলে **একসাথে দুটি** সুর। একটি সুর জানায় button কোন **row**-এ, অন্যটি জানায় কোন **column**-এ। এই ব্যবস্থার নাম **DTMF** (Dual-Tone Multi-Frequency): dual-tone মানে দুই সুর।

   - **Hz** মানে প্রতি second-এ কতবার কম্পন। বেশি Hz মানে সুর চিকন।
   - **End office** হলো telephone কোম্পানির সেই exchange, যেখানে আপনার লাইন গিয়ে লাগে। সে দুটি সুর শুনে বুঝে নেয় কোন button চাপা হয়েছে।

   **এবার প্রশ্নটা সমাধান করি**

   | | 1209 Hz | 1336 Hz | 1477 Hz |
   |---|---|---|---|
   | **697 Hz** | 1 | 2 | **3** |
   | **770 Hz** | 4 | 5 | 6 |
   | **852 Hz** | 7 | 8 | 9 |
   | **941 Hz** | * | 0 | # |

   - ধাপ ১: 697 Hz ছোট সংখ্যা, তাই এটি row-এর সুর। প্রথম row: 1, 2, 3।
   - ধাপ ২: 1477 Hz বড় সংখ্যা, তাই এটি column-এর সুর। তৃতীয় column: 3, 6, 9, #।
   - ধাপ ৩: দুটিতেই আছে শুধু **3**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 1 = 697 + 1209 Hz। Row ঠিক, column আলাদা।
   - (b) 2 = 697 + 1336 Hz। এখানেও column আলাদা।
   - (d) 4 = 770 + 1209 Hz। Row, column দুটোই আলাদা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Row (নিচু সুর): **697, 770, 852, 941** Hz। উপর থেকে নিচে বাড়ে।
   - Column (চিকন সুর): **1209, 1336, 1477** Hz। বাঁ থেকে ডানে বাড়ে। চতুর্থ একটি 1633 Hz আছে, A থেকে D বোতামের জন্য।
   - সংখ্যা মনে না থাকলেও কাজ চলে: keypad-টি আঁকুন, ছোট Hz দিয়ে row আর বড় Hz দিয়ে column ধরুন।
   - পুরোনো চাকতি ঘোরানো phone-এ সুর নয়, pulse গুনে সংখ্যা বোঝানো হতো। এর নাম **pulse dialing**।

   </blockquote>
   </details>

7. **A sine wave is offset \frac{1}{6} cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)]*  
   a) 60^{\circ} and 1.046\text{ rad}  
   b) 30^{\circ} and 0.5236\text{ rad}  
   c) 90^{\circ} and 2.046\text{ rad}  
   d) 360^{\circ} and 6.2832\text{ rad}

   answer: a — 60^{\circ} and 1.046\text{ rad}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 60° এবং 1.046 rad।** পুরো এক cycle 360°, তাই তার ছয় ভাগের এক ভাগ 60°।

   **আগে বেসিকটা বুঝি**

   - **Sine wave** হলো নিয়মিত ওঠানামা করা ঢেউ।
   - **Cycle** মানে একবার উপরে উঠে, নিচে নেমে আবার শুরুর জায়গায় ফেরা। বৃত্তে একবার ঘোরার মতোই, তাই এক cycle = **360°**।
   - **Phase** বলে time 0-তে ঢেউটি তার cycle-এর কোন জায়গায় আছে।
   - **Radian** হলো কোণ মাপার আরেকটি একক। একবার ঘোরা = 360° = $2\pi$ radian। যেমন একই দূরত্ব কিলোমিটারে বা মাইলে বলা যায়।

   ![ধূসর wave time 0-তে শুরু; নীল wave 1/6 cycle আগে শুরু হওয়ায় time 0-তে তার phase 60°](images/computer-networks-sine-phase-one-sixth-0416.svg)
   *সবুজ মাপটি দেখুন: নীল wave 1/6 cycle এগিয়ে আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Offset 1/6 cycle মানে ঢেউটি পুরো পথের ছয় ভাগের এক ভাগ সরে আছে।
   - ধাপ ২: Degree-তে: $\frac{1}{6} \times 360° = 60°$
   - ধাপ ৩: Radian-এ নিতে হলে দেখি 1° কত: $\frac{2\pi}{360}$ rad। তাহলে

   $$60 \times \frac{2\pi}{360} = \frac{\pi}{3} \approx \frac{3.1416}{3} \approx 1.047 \text{ rad}$$

   অপশনে 1.046 আছে। পার্থক্যটা কেবল দশমিক কাটার, উত্তর একই।

   **বাকি অপশনগুলো কেন ভুল**

   - b) 30° (0.5236 rad) হলো 1/12 cycle।
   - c) 90° হলো 1/4 cycle। তাছাড়া 90° = 1.571 rad, 2.046 নয়। জোড়াটাই অমিল।
   - d) 360° (6.2832 rad) পুরো এক cycle, মানে ঢেউ ঠিক আগের জায়গায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Offset | Degree | Radian |
   |---|---|---|
   | 1/6 cycle | 60° | $\pi/3$ ≈ 1.047 |
   | 1/4 cycle | 90° | $\pi/2$ ≈ 1.571 |
   | 1/2 cycle | 180° | $\pi$ ≈ 3.142 |
   | 1 cycle | 360° | $2\pi$ ≈ 6.283 |

   - Degree = cycle-এর ভগ্নাংশ × 360। Radian = degree × $\pi/180$।
   - একটি sine wave চেনা যায় তিনটি জিনিসে: **peak amplitude, frequency, phase**।

   </blockquote>
   </details>

8. **ইন্টারনেটে নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)]*  
   A) CSMA/CD  
   B) CSMA/CA  
   C) Demand Priority  
   D) Polling

   answer: A — CSMA/CD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) CSMA/CD.** Wired Ethernet networks, which make up most of the Internet's LANs, control access to the shared medium with Carrier Sense Multiple Access with Collision Detection.

   The question asks which **media access method** (a rule for deciding which station may send on a shared link) is used in Internet/Ethernet networks. Classic Ethernet (IEEE 802.3) uses **CSMA/CD**:

   - **Carrier Sense** - a station first listens to the cable. If someone else is sending, it waits.
   - **Multiple Access** - many stations share the same cable.
   - **Collision Detection** - while sending, the station keeps listening. If two stations sent at the same time, a **collision** happens. Both stop, send a jam signal, wait a random time (**binary exponential backoff**) and try again.

   ![CSMA/CD: two stations transmit, their signals collide on the shared medium and the collision is detected](images/computer-networks-csma-cd-collision-detection.webp)
   *Figure: Collision detection in CSMA/CD. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **B) CSMA/CA** - Collision *Avoidance*, used in wireless LANs (Wi-Fi, IEEE 802.11), where a station cannot detect collisions while sending.
   - **C) Demand Priority** - used by the old 100VG-AnyLAN (IEEE 802.12); the hub grants access by priority.
   - **D) Polling** - a central station asks each station in turn whether it has data; used in some primary-secondary links.

   **Remember for the exam:**
   - Ethernet (802.3) → CSMA/CD; Wi-Fi (802.11) → CSMA/CA.
   - Token Ring (802.5) → token passing.
   - Minimum Ethernet frame (64 bytes) exists so that a collision is detected before sending ends.
   - Modern full-duplex switched Ethernet has no collisions, so CSMA/CD is not actually needed there.

   </blockquote>
   </details>

9. **Which one is the bandwidth for a signal transmitting at 12 Mbps for QPSK (d=0)?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 976]*  
   a) 2MHz  
   b) 4MHz  
   c) 6 MHz  
   d) None of the above

   answer: c — 6 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 6 MHz।** QPSK একবারে 2 bit পাঠায়, তাই 12 Mbps-এর জন্য ঢেউ বদলাতে হয় second-এ 6 million বার।

   **আগে বেসিকটা বুঝি**

   - **12 Mbps** মানে প্রতি second-এ 12 million bit। একে বলে **bit rate** (N)।
   - **Signal element** বা symbol মানে ঢেউয়ের একটি টুকরো, যা এক বা একাধিক bit বয়।
   - **Baud rate** (S) মানে প্রতি second-এ কয়টি signal element যায়।
   - **QPSK**-তে ঢেউয়ের 4 রকম phase থাকে। 4 রকম দিয়ে 00, 01, 10, 11 বোঝানো যায়, তাই প্রতি element-এ **2 bit**।
   - **Bandwidth** (B) মানে signal-টি কতটা চওড়া frequency-র জায়গা নেয়।

   বাসের মতো ভাবুন: যাত্রী bit, বাস signal element। এক বাসে 2 জন বসলে 12 জন নিতে 6টি বাস লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতি element-এ bit, $r = \log_2 4 = 2$।
   - ধাপ ২: $S = \dfrac{N}{r} = \dfrac{12}{2} = 6$ Mbaud।
   - ধাপ ৩: PSK-তে bandwidth-এর সূত্র $B = (1 + d) \times S$। এখানে **d** 0 থেকে 1-এর মধ্যে একটি মান, যা বলে modulation ও filter-এর কারণে কতটা বাড়তি জায়গা লাগছে।
   - ধাপ ৪: প্রশ্নে d = 0, মানে বাড়তি কিছু নেই: $B = (1 + 0) \times 6 = 6$ MHz।

   **বাকি অপশনগুলো কেন ভুল**

   - a) 2 MHz পেতে প্রতি element-এ 6 bit লাগত (12 ÷ 6), মানে 64 রকম চিহ্ন।
   - b) 4 MHz পেতে 3 bit লাগত (12 ÷ 3), যেমন 8-PSK-তে। QPSK-র "4" দেখে এটি বাছা একটি সাধারণ ভুল।
   - d) 6 MHz অপশনে আছে, তাই এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - $S = N/r$ এবং $r = \log_2 L$, এখানে L = কত রকম signal element।
   - ASK ও PSK: $B = (1+d)S$।
   - FSK: $B = (1+d)S + 2\Delta f$।
   - একই 12 Mbps BPSK-তে (r = 1, d = 0) লাগত **12 MHz**। অর্থাৎ QPSK-তে bandwidth অর্ধেক লাগে।

   </blockquote>
   </details>

10. **A line coding scheme of digital to digital conversion in given below. What is the name of this line coding technique?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 151 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967]*  
   a) NRZ  
   b) RZ  
   c) Manchester  
   d) AMI

   answer: c — Manchester  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Manchester।** Manchester-এ প্রতিটি bit-এর ঠিক মাঝখানে level বদলায়, এটি দেখেই চেনা যায়।

   প্রশ্নে একটি signal-এর ছবি থাকার কথা ("given below"), কিন্তু এখানে ছবিটি নেই। তাই প্রতিটি পদ্ধতির ছবি কেমন হয় তা শিখে নিন, যেকোনো ছবি দেখেই বলতে পারবেন।

   **আগে বেসিকটা বুঝি**

   Computer-এর 0 আর 1 তারে পাঠাতে হয় voltage হিসেবে। কোন bit-এর জন্য voltage কেমন হবে, সেই নিয়মের নাম **line coding**। এটি digital data → digital signal বদল।

   **Manchester**-এ প্রতিটি bit-এর সময় দুই ভাগ করা হয়, আর মাঝখানে level উল্টে যায়:

   - **0** = আগে high, পরে low (নামে)
   - **1** = আগে low, পরে high (ওঠে)

   এটি IEEE 802.3-এর রীতি। কিছু বইয়ে ঠিক উল্টো রীতিও দেখা যায়।

   ![0 1 0 0 1 1 bit-এর NRZ-L ও Manchester signal; Manchester-এ প্রতি bit-এর মাঝখানে level বদলায়](images/computer-networks-manchester-wave-0419.svg)
   *নীল NRZ-L একটি bit-এ বদলায় না, সবুজ Manchester প্রতিটি লাল বিন্দুতে বদলায়।*

   **এবার প্রশ্নটা সমাধান করি**

   ছবি দেখলে এই ক্রমে পরীক্ষা করুন:

   - ধাপ ১: Level কয়টি? 0 voltage-সহ তিনটি হলে RZ বা AMI, দুটি হলে NRZ বা Manchester।
   - ধাপ ২: দুটি level হলে দেখুন bit-এর মাঝখানে বদল আছে কি না। না থাকলে NRZ।
   - ধাপ ৩: **প্রতিটি** bit-এর মাঝে high-low বদল থাকলে সেটি **Manchester**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) NRZ (Non-Return-to-Zero): পুরো bit জুড়ে একই level, মাঝে বদল নেই।
   - b) RZ (Return-to-Zero): bit-এর মাঝখানে voltage **শূন্যে** ফেরে, উল্টো level-এ যায় না।
   - d) AMI (Alternate Mark Inversion): 0 মানে শূন্য voltage, আর 1 একবার +, পরেরবার −।

   **পরীক্ষার জন্য মনে রাখুন**

   - মাঝের বদল দেখে receiver সময় মিলিয়ে নেয়। একে **self-synchronizing** বলে।
   - দাম: NRZ-এর প্রায় **দ্বিগুণ bandwidth** লাগে।
   - Manchester → 10 Mbps Ethernet। **Differential Manchester** → Token Ring। সেখানেও মাঝে বদল হয়, কিন্তু bit চেনা যায় শুরুতে বদল আছে কি না দেখে (বদল থাকলে 0)।

   </blockquote>
   </details>

11. **Which one is not the purpose of modulation in a communication system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) To reduce antennas size  
   b) To saves energy to transmit information  
   c) To transmit signals from various sources  
   d) To make the system simpler and cost effective

   answer: d — To make the system simpler and cost effective  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) To make the system simpler and cost effective।** Modulation করতে বাড়তি circuit লাগে, তাই এতে system সরল বা সস্তা হয় না।

   **আগে বেসিকটা বুঝি**

   - আমাদের কণ্ঠের মতো signal-এর frequency কম। এমন signal বাতাসে সরাসরি দূরে পাঠানো যায় না।
   - তাই একটি উঁচু frequency-র ঢেউ নেওয়া হয়, নাম **carrier** (বাহক)।
   - Message অনুযায়ী carrier-এর উচ্চতা, frequency বা phase বদলে দেওয়াকে বলে **modulation**।

   যেমন কাগজ হাতে ছুড়লে দূরে যায় না, কিন্তু পাথরে মুড়ে ছুড়লে যায়। কাগজ হলো message, পাথর হলো carrier।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে "**not** the purpose" চাওয়া হয়েছে। তাই যেগুলো আসল উদ্দেশ্য, সেগুলো বাদ দিই।

   - ধাপ ১: **Antenna-র মাপ।** Antenna সাধারণত ঢেউয়ের দৈর্ঘ্যের (λ) চার ভাগের এক ভাগ হতে হয়, আর $\lambda = c/f$।
     - 1 kHz signal: λ = 300 km, antenna লাগে 75 km। অসম্ভব।
     - 1 MHz carrier: λ = 300 m, antenna লাগে 75 m। সম্ভব। তাই (a) আসল উদ্দেশ্য।
   - ধাপ ২: **শক্তি।** একই antenna থেকে উঁচু frequency-র ঢেউ ভালোভাবে ছড়ায়, তাই কম শক্তি নষ্ট হয়। (b)-ও উদ্দেশ্য।
   - ধাপ ৩: **অনেক উৎস।** প্রতিটি radio station আলাদা carrier নেয়, তাই একসাথে চললেও মেশে না। (c)-ও উদ্দেশ্য।
   - ধাপ ৪: বাকি থাকে (d)। Modulation-এ পাঠানোর দিকে modulator, নেওয়ার দিকে demodulator বসাতে হয়। System আরও জটিল হয়, তাই এটি উদ্দেশ্য নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Antenna ছোট করা modulation-এর সবচেয়ে পরিচিত কারণ।
   - b) কম শক্তিতে ভালোভাবে ছড়ানো আসল সুবিধা।
   - c) নানা উৎসের signal একসাথে পাঠানো (**multiplexing**) modulation-এর কারণেই সম্ভব।

   **পরীক্ষার জন্য মনে রাখুন**

   - Antenna-র দৈর্ঘ্য ≈ λ/4, আর λ = c/f। Frequency বাড়লে antenna ছোট হয়।
   - Analog modulation: AM, FM, PM। Digital modulation: ASK, FSK, PSK, QAM।
   - **Demodulation** = carrier থেকে আসল message ফিরে পাওয়া।

   </blockquote>
   </details>

12. **The technique that is used to digitize analog signal by a codec is called-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) PCM  
   (b) Demodulation  
   (c) CDMA  
   (d) NRZ

   answer: a — PCM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) PCM।** Codec analog signal মেপে মেপে সংখ্যা বানায়, আর সেই পদ্ধতির নাম PCM (Pulse Code Modulation)।

   **আগে বেসিকটা বুঝি**

   - **Analog signal** একটানা ঢেউ, যেমন আপনার কণ্ঠ।
   - **Digitize** মানে সেটিকে 0 আর 1-এ লেখা।
   - **Codec** = **co**der + **dec**oder। পাঠানোর সময় কণ্ঠকে bit বানায়, শোনার সময় bit থেকে আবার কণ্ঠ বানায়।

   **এবার প্রশ্নটা সমাধান করি**

   জ্বরের রোগীর তাপমাত্রা লেখার মতো ভাবুন: একটু পর পর মাপা, পূর্ণসংখ্যায় নেওয়া, খাতায় লেখা। PCM-ও তিন ধাপে তাই করে।

   ![Analog signal থেকে sampling, quantizing ও encoding হয়ে digital data; এই তিন ধাপ মিলে PCM](images/computer-networks-pcm-steps-0421.svg)
   *কমলা ঘেরের তিনটি ধাপই PCM।*

   - ধাপ ১, **Sampling:** সমান সময় পর পর signal-এর মান মাপা।
   - ধাপ ২, **Quantizing:** মাপা মানকে নির্দিষ্ট কিছু level-এর মধ্যে সবচেয়ে কাছেরটিতে বসানো, যেমন 3.2 কে 3 ধরা।
   - ধাপ ৩, **Encoding:** level-টির নম্বর binary-তে লেখা।

   ঢুকল analog, বেরোল bit। প্রশ্নে ঠিক এটিই চাওয়া হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Demodulation carrier wave থেকে আসল message আলাদা করে। এটি modem-এর কাজ, codec-এর নয়।
   - (c) CDMA (Code Division Multiple Access) অনেক user-কে আলাদা code দিয়ে একই channel ব্যবহার করতে দেয়।
   - (d) NRZ হলো line coding। এটি শুরুই করে তৈরি bit থেকে, analog থেকে নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | বদল | কৌশল |
   |---|---|
   | Analog → digital | PCM, DM (codec) |
   | Digital → analog | ASK, FSK, PSK, QAM (modem) |
   | Digital → digital | NRZ, Manchester, AMI (line coding) |
   | Analog → analog | AM, FM, PM |

   - Telephone-এর কণ্ঠ: 4 kHz × 2 = 8000 sample/s, প্রতিটি 8 bit, তাই 8000 × 8 = **64 kbps**।
   - Sampling rate কমপক্ষে সর্বোচ্চ frequency-র **দ্বিগুণ** (Nyquist)।

   </blockquote>
   </details>

13. **Which one of the following is the source of data communication?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) Modem  
   (b) Cable  
   (c) Router  
   (d) Computer

   answer: d — Computer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) Computer।** Source মানে যেখানে data তৈরি হয়, আর চারটির মধ্যে ব্যবহারকারীর data তৈরি করে computer।

   **আগে বেসিকটা বুঝি**

   **Data communication** মানে এক জায়গা থেকে আরেক জায়গায় data পাঠানো। চিঠি পাঠানোর সাথে মিলিয়ে দেখুন:

   | অংশ | চিঠিতে | Network-এ |
   |---|---|---|
   | **Message** | চিঠির লেখা | text, ছবি, video |
   | **Sender / source** | যিনি লেখেন | computer, phone |
   | **Receiver** | যিনি পান | আরেকটি computer |
   | **Medium** | রাস্তা | cable, বেতার তরঙ্গ |
   | **Protocol** | ঠিকানা লেখার নিয়ম | দুই পক্ষের মানা নিয়ম |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি অপশনকে জিজ্ঞেস করুন, "এটি কি নিজে message বানায়?"
   - ধাপ ২: Modem, cable আর router চিঠির ডাকপিয়ন ও রাস্তার মতো। অন্যের message এগিয়ে দেয়।
   - ধাপ ৩: Computer-এ বসে আপনি email লেখেন বা file পাঠান। শুরুটা এখানেই, তাই source হলো **computer**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Modem পথে signal-এর রূপ বদলায় (digital ↔ analog), data বানায় না।
   - (b) Cable হলো transmission medium, মানে রাস্তা।
   - (c) Router এক network থেকে আরেক network-এ packet পাঠানোর পথ ঠিক করে, মাঝের যন্ত্র।

   **পরীক্ষার জন্য মনে রাখুন**

   - পাঁচটি component: **message, sender, receiver, medium, protocol**।
   - যে যন্ত্র data তৈরি বা ব্যবহার করে তাকে **end device** বা **host** বলে, যেমন computer, phone, server।
   - Router, switch, modem হলো মাঝের যন্ত্র (**intermediate device**)।
   - ভালো data communication-এর চার গুণ: **delivery** (ঠিক জায়গায় পৌঁছানো), **accuracy** (অবিকৃত থাকা), **timeliness** (সময়মতো পৌঁছানো), **jitter** কম থাকা (packet-গুলোর দেরিতে হেরফের কম)।

   </blockquote>
   </details>

14. **If the frequency spectrum of a signal has a bandwidth of 500Hz with the highest frequency is 600Hz. What should be the sampling rate according to the Nyquist theorem?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) 200 samples/S  
   (b) 500 samples/S  
   (c) 1000 samples/S  
   (d) 1200 samples/S

   answer: d — 1200 samples/S  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 1200 samples/S।** Nyquist-এর নিয়মে sampling rate হতে হয় সর্বোচ্চ frequency-র দ্বিগুণ: 2 × 600 = 1200।

   **আগে বেসিকটা বুঝি**

   - **Sampling** মানে একটি ঢেউয়ের মান সমান সময় পর পর মাপা। **Sampling rate** মানে প্রতি second-এ কতবার মাপা হলো।
   - **Frequency spectrum** মানে signal-টি কোন কোন frequency দিয়ে তৈরি তার তালিকা।
   - **Bandwidth** = সর্বোচ্চ frequency − সর্বনিম্ন frequency, মানে spectrum কতটা চওড়া।

   এখানে সর্বোচ্চ 600 Hz আর bandwidth 500 Hz। তাই সর্বনিম্ন = 600 − 500 = 100 Hz। Signal-টি 100 থেকে 600 Hz পর্যন্ত ছড়ানো।

   দ্বিগুণ কেন? একটি ঢেউ একবার ওঠে, একবার নামে। ওঠা আর নামা দুটোই ধরতে প্রতি cycle-এ অন্তত দুবার মাপা চাই। সবচেয়ে দ্রুত ঢেউটিকে ধরা গেলে ধীরগুলো এমনিতেই ধরা পড়ে। তাই হিসাব হয় **সর্বোচ্চ** frequency দিয়ে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: সর্বোচ্চ frequency $f_{max} = 600$ Hz।
   - ধাপ ২: Nyquist-এর নিয়ম: $f_s \ge 2 \times f_{max}$
   - ধাপ ৩: $f_s = 2 \times 600 = 1200$ sample প্রতি second।

   Bandwidth-এর 500 Hz এখানে দেওয়া হয়েছে মন ঘোরানোর জন্য।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 200 হলো **সর্বনিম্ন** frequency-র দ্বিগুণ (2 × 100)।
   - (b) 500 শুধু bandwidth, দ্বিগুণও করা হয়নি।
   - (c) 1000 হলো bandwidth-এর দ্বিগুণ (2 × 500)। এটিই মূল ফাঁদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - Nyquist sampling rate = **2 × সর্বোচ্চ frequency**, bandwidth নয়।
   - Signal 0 Hz থেকে শুরু হলে (**low-pass**) bandwidth আর সর্বোচ্চ frequency সমান, তখন দুভাবেই একই উত্তর আসে।
   - এর চেয়ে কম rate-এ মাপলে দ্রুত ঢেউকে ভুল করে ধীর ঢেউ মনে হয়। একে **aliasing** বলে।
   - Telephone-এর কণ্ঠ: সর্বোচ্চ 4000 Hz → 8000 sample/s।

   </blockquote>
   </details>

15. **Five components that make up a data communications system are message, sender, receiver, medium and-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) Code  
   B) Connecting device  
   C) Protocol  
   D) All of these

   answer: C — Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Protocol.** The five components of a data communication system are message, sender, receiver, transmission medium and protocol.

   A **data communication system** moves data between two devices. It always needs these five parts:

   - **Message** - the information being sent (text, numbers, images, audio, video).
   - **Sender** - the device that sends the message (computer, phone, camera).
   - **Receiver** - the device that receives the message.
   - **Transmission medium** - the physical path, such as twisted-pair cable, coaxial cable, fibre or radio waves.
   - **Protocol** - a set of rules that both sides agree on. Without a protocol, two devices may be connected but still cannot understand each other, just like two people who speak different languages.

   **Why the other options are wrong:**
   - **A) Code** - coding (like ASCII) is part of how the message is represented, but it is not one of the five components.
   - **B) Connecting device** - devices such as hubs or routers are part of a network, not one of the five basic components.
   - **D) All of these** - wrong, because only protocol is the missing fifth component.

   **Remember for the exam:**
   - Key elements of a protocol: **syntax** (format of data), **semantics** (meaning of each part), **timing** (when and how fast to send).
   - Four characteristics of effective data communication: delivery, accuracy, timeliness, jitter.
   - A **standard** is an agreed protocol made by a body such as ISO, ITU, IEEE or ANSI.

   </blockquote>
   </details>

16. **The action of decoding a modulated signal is known as -** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 249 (ET: N/A)]*  
   A) Simulation  
   B) Emulation  
   C) Binary  
   D) None of the above

   answer: D — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) None of the above।** কাজটির নাম **demodulation**, আর সেটি অপশনে নেই।

   **আগে বেসিকটা বুঝি**

   - দূরে পাঠানোর জন্য message-কে একটি উঁচু frequency-র ঢেউয়ের (**carrier**) উপর চাপানো হয়। Message অনুযায়ী ঢেউটির উচ্চতা, frequency বা phase বদলানোর এই কাজ হলো **modulation**।
   - যে ঢেউ বের হয়, সেটি **modulated signal**।
   - অন্য প্রান্তে ঢেউ থেকে আসল message আলাদা করতে হয়। সেটিই **demodulation**। "de" মানে উল্টো করা।

   উপহার মোড়ানোর মতো: পাঠানোর সময় মোড়ক পরানো modulation, পৌঁছানোর পর মোড়ক খোলা demodulation।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "decoding a modulated signal" মানে মোড়ক খুলে message বের করা, অর্থাৎ demodulation।
   - ধাপ ২: Simulation, emulation বা binary, কোনোটিই এটি নয়।
   - ধাপ ৩: সঠিক শব্দ নেই, তাই **None of the above**। "-ation" দিয়ে শেষ হওয়া শব্দগুলো শুনতে একরকম বলেই ফাঁদ।

   **বাকি অপশনগুলো কেন ভুল**

   - A) Simulation মানে আসল কিছুর নকল model বানিয়ে তার আচরণ দেখা, যেমন flight simulator।
   - B) Emulation মানে এক system-কে দিয়ে আরেক system-এর কাজ হুবহু করানো, যেমন PC-তে Android phone-এর app চালানো।
   - C) Binary হলো 0 আর 1 দিয়ে সংখ্যা লেখার পদ্ধতি, কোনো কাজ বা প্রক্রিয়া নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Modulation** হয় transmitter-এ, **demodulation** হয় receiver-এ।
   - **Modem** = **mo**dulator + **dem**odulator, দুই কাজই করে।
   - **Codec** = coder + decoder, analog ↔ digital বদল করে।
   - Encoding-এর উল্টো decoding, encryption-এর উল্টো decryption, multiplexing-এর উল্টো demultiplexing।

   </blockquote>
   </details>

17. **Which of the following is a digital modulation technique?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. DM  
   b. PCM  
   c. PSK  
   d. All

   answer: c — PSK  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) PSK।** এটি bit অনুযায়ী একটি ঢেউয়ের phase বদলায়, আর digital modulation বলতে এমন কাজই বোঝায়।

   **আগে বেসিকটা বুঝি**

   - **Carrier** হলো একটি নিয়মিত ঢেউ, যা message বয়ে নেয়।
   - **Digital modulation** মানে 0 আর 1 বোঝাতে carrier-এর কোনো একটি বৈশিষ্ট্য বদলানো। ঢেউয়ের তিনটি জিনিস বদলানো যায়:

   | কী বদলায় | নাম |
   |---|---|
   | উচ্চতা (amplitude) | **ASK** (Amplitude Shift Keying) |
   | কত ঘন ঘন দোলে (frequency) | **FSK** (Frequency Shift Keying) |
   | কোথা থেকে শুরু (phase) | **PSK** (Phase Shift Keying) |
   | উচ্চতা ও phase দুটোই | **QAM** |

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে দেখুন কী ঢোকে আর কী বের হয়:

   - ধাপ ১: PCM ও DM-এ ঢোকে **analog** (যেমন কণ্ঠ), বের হয় **bit**। কাজটি digitize করা।
   - ধাপ ২: PSK-তে ঢোকে **bit**, বের হয় **analog ঢেউ**। যেমন 0-এর জন্য phase 0°, 1-এর জন্য 180°।
   - ধাপ ৩: Bit দিয়ে carrier বদলানো হচ্ছে শুধু PSK-তে। তাই উত্তর (c)।

   একটি সতর্কতা: কিছু বইয়ে PCM ও DM-কে "pulse digital modulation" বলা হয়, নামেও "Modulation" আছে। সেই হিসেবে কেউ কেউ "All" ধরেন। তবে প্রচলিত ভাগে digital modulation মানে ASK, FSK, PSK, QAM।

   **বাকি অপশনগুলো কেন ভুল**

   - a. DM (Delta Modulation) প্রতি sample-এ 1 bit দিয়ে জানায় signal বাড়ল না কমল।
   - b. PCM (Pulse Code Modulation) signal মেপে তার মান binary-তে লেখে।
   - d. All নয়, কারণ DM ও PCM-এ carrier-ই নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - "**Shift Keying**" দেখলেই digital modulation: ASK, FSK, PSK।
   - AM, FM, PM: **analog modulation**।
   - PCM, DM, ADM: analog → digital conversion।
   - NRZ, Manchester, AMI: line coding (digital → digital)।

   </blockquote>
   </details>

18. **The three major components of a communication system are ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Source, data rate and response time  
   b. Source, Link and receiver  
   c. Transmitter, link and receiver  
   d. Source, link and detector

   answer: c — Transmitter, link and receiver  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Transmitter, link and receiver।** একজন পাঠায়, একটি পথ বয়ে নেয়, একজন গ্রহণ করে। এই তিনটি নিয়েই communication system।

   **আগে বেসিকটা বুঝি**

   FM radio ভাবুন। Station থেকে গান বাতাসে ছাড়া হয়, বাতাস পেরিয়ে আপনার radio-তে আসে। পুরো ছবিটা এমন:

   source → **transmitter** → **link** → **receiver** → destination

   - **Source:** যেখানে message জন্মায়, যেমন গায়কের কণ্ঠ।
   - **Transmitter:** message-কে পাঠানোর উপযোগী signal বানায় ও ছাড়ে, যেমন station-এর যন্ত্রপাতি ও antenna।
   - **Link** (বা **channel**): signal যে পথে যায়, যেমন বাতাস, cable, fiber। বাইরের গোলমাল (**noise**) মূলত এখানেই ঢোকে।
   - **Receiver:** signal ধরে আসল message বের করে, যেমন আপনার radio।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে communication system-এর **নিজের** তিন অংশ চাওয়া হয়েছে।
   - ধাপ ২: Source আর destination দুই প্রান্তের ব্যবহারকারী, system তাদের message পৌঁছে দেয়।
   - ধাপ ৩: মাঝের তিনটিই system: **transmitter, link, receiver**।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Data rate আর response time হলো system কত ভালো চলছে তার মাপ, অংশ নয়।
   - b. Source, link, receiver সবচেয়ে কাছের ফাঁদ। Source শুধু message দেয়, তাকে পাঠানোর মতো signal বানায় transmitter। সেটি এখানে নেই।
   - d. Detector হলো receiver-এর ভেতরের একটি অংশ, পুরো receiver নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **তিন** অংশ চাইলে: transmitter, channel/link, receiver।
   - Data communication-এর **পাঁচ** component চাইলে: message, sender, receiver, medium, protocol।
   - Link-এ signal-এর তিন রকম ক্ষতি হয়: **attenuation** (দুর্বল হওয়া), **distortion** (আকার বদলে যাওয়া), **noise** (বাইরের গোলমাল)।
   - Modulation হয় transmitter-এ, demodulation হয় receiver-এ।

   </blockquote>
   </details>

19. **During a phone conversation, which mode of communication takes place?** *[49th Special BCS (Computer Science) NPU PreliAna 834]*  
   (a) Simplex  
   (b) Full-duplex  
   (c) Half-duplex  
   (d) Multiplex

   answer: b — Full-duplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Full-duplex।** Phone-এ দুজন একই সময়ে বলতে ও শুনতে পারেন, মানে কথা একসাথে দুদিকেই চলে।

   **আগে বেসিকটা বুঝি**

   দুটি যন্ত্রের মধ্যে data কোন দিকে, কখন চলে, তাকে বলে **transmission mode**। এটি তিন রকম:

   ![তিনটি mode: simplex-এ একমুখী তীর, half-duplex-এ পালা করে দুদিকের তীর, full-duplex-এ একসাথে দুদিকের তীর](images/computer-networks-duplex-modes-0428.svg)
   *তীরগুলোর দিক দেখুন। ছেঁড়া দাগ মানে তখন ওই দিক বন্ধ।*

   - **Simplex:** এক দিকেই চলে, সব সময়।
   - **Half-duplex:** দুদিকে চলে, কিন্তু একবারে এক দিকে।
   - **Full-duplex:** একই সময়ে দুদিকে চলে।

   Duplex মানে "দুমুখী"। Half মানে অর্ধেক সুবিধা, full মানে পুরো।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Phone-এ কি দুজনেই বলতে পারেন? হ্যাঁ। তাই simplex বাদ।
   - ধাপ ২: একজন বলার সময় অন্যজন কি মাঝখানে "হ্যাঁ হ্যাঁ" বলতে পারেন? পারেন, আর সেটি শোনাও যায়। তাই half-duplex বাদ।
   - ধাপ ৩: একই সময়ে দুদিকে চলছে, তাই **full-duplex**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Simplex-এ শুধু এক পক্ষ পাঠায়, যেমন TV সম্প্রচার বা keyboard।
   - (c) Half-duplex হলো walkie-talkie। বলার সময় button চেপে রাখতে হয়, শেষে "over" বলে ছাড়লে তবে অন্যজন বলেন।
   - (d) Multiplex কোনো transmission mode নয়। Multiplexing মানে এক line-এ অনেকের signal একসাথে পাঠানো।

   **পরীক্ষার জন্য মনে রাখুন**

   - Telephone, mobile call → **full-duplex**।
   - Walkie-talkie → **half-duplex**।
   - Keyboard, monitor, radio, TV → **simplex**।
   - Full-duplex-এ দুদিকের জন্য আলাদা তার থাকে, অথবা একই channel-এর ক্ষমতা দুদিকে ভাগ হয়।
   - Multiplexing-এর ধরন: FDM (frequency ভাগ), TDM (সময় ভাগ), WDM (আলোর wavelength ভাগ)।

   </blockquote>
   </details>

## IPv6 Addressing (19)

1. **Which IPv6 address type is equivalent to the IPv4 private addresses defined in RFC 1918?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Global Unicast (2000::/3)  
   (b) Unique Local (FC00::/7)  
   (c) Link-Local (FE80::/10)  
   (d) Multicast (FF00::/8)

   answer: b — Unique Local (FC00::/7)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Unique Local (FC00::/7)।** IPv4-এর private address যেমন শুধু নিজের প্রতিষ্ঠানের ভেতরে চলে, IPv6-এ সেই কাজ করে Unique Local address।

   **আগে বেসিকটা বুঝি**

   - **IP address** হলো network-এ যন্ত্রের ঠিকানা।
   - **Private address** অনেকটা office-এর ভেতরের intercom নম্বরের মতো। ভেতরে কাজ করে, কিন্তু বাইরের internet সেই নম্বর চেনে না।
   - **RFC 1918** হলো সেই দলিল, যেখানে IPv4-এর private range ঠিক করা আছে: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`।
   - **FC00::/7**-এ `/7` মানে প্রথম 7টি bit মিললেই address এই দলে পড়ে।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি দলকে জিজ্ঞেস করুন, "কত দূর পর্যন্ত চলে?"

   | IPv6 type | কত দূর চলে | IPv4-এ যার মতো |
   |---|---|---|
   | Global Unicast (2000::/3) | পুরো internet | public address |
   | **Unique Local (FC00::/7)** | নিজের প্রতিষ্ঠানের সব network | **private (RFC 1918)** |
   | Link-Local (FE80::/10) | শুধু নিজের একটি link | 169.254.0.0/16 (APIPA) |
   | Multicast (FF00::/8) | একদল যন্ত্র একসাথে | 224.0.0.0/4 |

   - ধাপ ১: Private address প্রতিষ্ঠানের ভেতরে router পেরিয়ে চলে, কিন্তু internet-এ যায় না।
   - ধাপ ২: ঠিক এমন সীমা শুধু Unique Local-এর। এর নিয়ম লেখা আছে **RFC 4193**-এ।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Global Unicast পুরো internet-এ চলে, এটি public address।
   - (c) Link-Local সবচেয়ে বড় ফাঁদ, কারণ এটিও "local"। কিন্তু router একে পার হতে দেয় না, তাই প্রতিষ্ঠানের অন্য subnet-এও পৌঁছায় না।
   - (d) Multicast একটি দলকে পাঠানোর address, private ব্যবহারের নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - বাস্তবে Unique Local address শুরু হয় **FD** দিয়ে (`fd00::/8`), কারণ নিজে বসানো address-এ অষ্টম bit 1 রাখতে হয়।
   - এতে 40 bit-এর random **Global ID** থাকে। তাই দুই কোম্পানি network জুড়লেও address প্রায় কখনো মেলে না।
   - Loopback: IPv6 `::1`, IPv4 `127.0.0.1`।
   - আগে এই কাজে ছিল **site-local** (FEC0::/10), এখন বাতিল (RFC 3879)।

   </blockquote>
   </details>

2. **Which of the following statements regarding IPv6 is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 881]*  
   (a) IPv6 uses 32-bit addresses.  
   (b) IPv6 includes a checksum field in the header.  
   (c) IPv6 supports auto configuration and has a larger address space.  
   (d) IPv6 does not support multicast communication.

   answer: c — IPv6 supports auto configuration and has a larger address space.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) IPv6 supports auto configuration and has a larger address space।** IPv6-এর address অনেক বেশি, আর যন্ত্র নিজের address নিজেই বানিয়ে নিতে পারে।

   **আগে বেসিকটা বুঝি**

   - **IP address** হলো network-এ যন্ত্রের ঠিকানা। পুরোনো version **IPv4**, নতুনটি **IPv6**।
   - **Address space** মানে মোট কতগুলো ঠিকানা বানানো যায়। IPv4-এ 32 bit, তাই $2^{32}$ ≈ 430 কোটি। পৃথিবীর এত যন্ত্রের জন্য এটি যথেষ্ট নয়।
   - **Header** মানে packet-এর গায়ে লেখা ঠিকানা ও নির্দেশনার অংশ।
   - **Checksum** মানে পথে data বদলে গেছে কি না ধরার একটি হিসাব।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি কথা যাচাই করি:

   - ধাপ ১: IPv6 address **128 bit**। তাই $2^{128}$ ≈ $3.4 \times 10^{38}$টি ঠিকানা। "Larger address space" সত্য।
   - ধাপ ২: IPv6-এ **SLAAC** (Stateless Address Autoconfiguration) আছে। Router জানায় network-এর অংশ (prefix), বাকি অংশ যন্ত্র নিজে বানিয়ে জুড়ে নেয়। DHCP server ছাড়াই address হয়ে যায়। "Auto configuration"-ও সত্য।
   - ধাপ ৩: (c)-এর দুটি কথাই সত্য, তাই এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 32 bit হলো IPv4, IPv6 হলো 128 bit।
   - (b) IPv6 header থেকে checksum **বাদ দেওয়া হয়েছে**। নিচের link layer আর উপরের transport layer ভুল ধরেই, তাই প্রতিটি router-কে আর এই হিসাব করতে হয় না।
   - (d) IPv6 multicast (একদল যন্ত্রকে একসাথে পাঠানো) চালায়। এতে নেই **broadcast**, মানে সবাইকে পাঠানো।

   **পরীক্ষার জন্য মনে রাখুন**

   | | IPv4 | IPv6 |
   |---|---|---|
   | Address | 32 bit | 128 bit |
   | লেখার ধরন | দশমিক, dot দিয়ে | hexadecimal, colon দিয়ে |
   | Header | 20 থেকে 60 byte | স্থির 40 byte |
   | Header checksum | আছে | নেই |
   | Broadcast | আছে | নেই (multicast, anycast আছে) |
   | Packet ভাঙে (fragmentation) | sender ও router | শুধু sender |

   </blockquote>
   </details>

3. **The size of the IPV6 address is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 860]*  
   (a) 128 bits  
   (b) 4 bits  
   (c) 32 bits  
   (d) None of the above

   answer: a — 128 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 128 bits।** একটি IPv6 address 128 bit লম্বা, IPv4-এর 32 bit-এর চার গুণ।

   **আগে বেসিকটা বুঝি**

   - **Bit** মানে একটি 0 বা 1। 8 bit = 1 **byte**।
   - **IPv6 address** হলো network-এ যন্ত্রের নতুন ধরনের ঠিকানা।
   - **Hexadecimal** (hex) সংখ্যা পদ্ধতিতে 16টি চিহ্ন: 0 থেকে 9 এবং A থেকে F। একটি hex digit লিখতে ঠিক **4 bit** লাগে, কারণ $2^4 = 16$।

   ![ABCD:EF01:2345:6789:ABCD:B201:5482:D023 এই IPv6 address মোট 16 byte](images/computer-networks-ipv6-address-hex-groups.webp)
   *Colon দিয়ে আলাদা 8টি ভাগ গুনুন। ছবি: GeeksforGeeks।*

   **এবার প্রশ্নটা সমাধান করি**

   মুখস্থ না থাকলেও ছবির address থেকে হিসাব করা যায়:

   - ধাপ ১: একটি ভাগে (যেমন `ABCD`) 4টি hex digit, তাই 4 × 4 = **16 bit**।
   - ধাপ ২: এমন ভাগ 8টি, তাই 8 × 16 = **128 bit**।
   - ধাপ ৩: Byte-এ 128 ÷ 8 = **16 byte**, ছবিতেও তাই লেখা।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 4 bit হলো মাত্র একটি hex digit।
   - (c) 32 bit হলো **IPv4** address, যেমন `192.168.0.1`।
   - (d) None of the above নয়, কারণ (a) ঠিক।

   **পরীক্ষার জন্য মনে রাখুন**

   - আকার মিলিয়ে রাখুন: **IPv4 = 32, MAC = 48, IPv6 = 128 bit**।
   - মোট IPv6 address = $2^{128}$ ≈ $3.4 \times 10^{38}$।
   - ছোট করে লেখার দুটি নিয়ম:
     - প্রতি ভাগের সামনের 0 বাদ: `0db8` → `db8`।
     - পরপর সব-0 ভাগগুলোর বদলে `::`, তবে **একবারই**।
   - উদাহরণ: `2001:0db8:0000:0000:0000:0000:0000:0001` → `2001:db8::1`।
   - Address 128 **bit**, আর IPv6 header 40 **byte**, এ দুটি গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>

4. **How long is an IPv6 address?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 486], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915], [BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)]*  
   a) 32 bits  
   b) 128 bits  
   c) 64 bits  
   d) 132 bits

   answer: b — 128 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 128 bits।** IPv6 address-এর দৈর্ঘ্য 128 bit, মানে 128টি 0 বা 1।

   **আগে বেসিকটা বুঝি**

   Internet-এ প্রতিটি যন্ত্রের একটি ঠিকানা লাগে, সেটিই **IP address**। Address যত লম্বা, তত বেশি আলাদা ঠিকানা বানানো যায়। Phone নম্বরে digit বাড়ালে যেমন বেশি গ্রাহক ধরে।

   - পুরোনো **IPv4**: 32 bit, তাই $2^{32}$ ≈ 430 কোটি ঠিকানা। এগুলো প্রায় ফুরিয়ে গেছে।
   - নতুন **IPv6**: 128 bit, তাই $2^{128}$ ≈ $3.4 \times 10^{38}$ ঠিকানা। ফুরানোর ভয় নেই।

   প্রতিটি bit বাড়লে ঠিকানার সংখ্যা দ্বিগুণ হয়। তাই address চার গুণ লম্বা হলেও ঠিকানার সংখ্যা চার গুণ নয়, অকল্পনীয় রকম বেশি।

   **এবার প্রশ্নটা সমাধান করি**

   একটি IPv6 address দেখে মিলিয়ে নিই: `2001:0db8:0000:0000:0000:0000:0000:0001`

   - ধাপ ১: Colon (`:`) দিয়ে ভাগ করা আছে **8টি** group।
   - ধাপ ২: প্রতি group-এ 4টি hexadecimal digit। একটি hexadecimal digit = 4 bit, তাই এক group = 16 bit।
   - ধাপ ৩: 8 × 16 = **128 bit**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) 32 bits হলো IPv4 address-এর দৈর্ঘ্য।
   - c) 64 bits হলো IPv6 address-এর অর্ধেক। সাধারণত প্রথম 64 bit বলে কোন network (**prefix**), শেষ 64 bit বলে সেই network-এর কোন যন্ত্র (**interface ID**)। দুটো মিলে 128।
   - d) 132 bits নামে কোনো address নেই, 128-এর কাছাকাছি সংখ্যা দিয়ে বিভ্রান্ত করা হয়েছে।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv4: 32 bit = 4 byte, দশমিকে লেখা, dot দিয়ে ভাগ।
   - IPv6: 128 bit = 16 byte, hexadecimal-এ লেখা, colon দিয়ে ভাগ।
   - IPv6 = 4 × 32, অর্থাৎ IPv4-এর **চার গুণ লম্বা**।
   - উপরের address ছোট করে লিখলে `2001:db8::1`। `::` এক address-এ একবারই বসে।
   - IPv6-এ unicast, multicast, anycast আছে, **broadcast নেই**।

   </blockquote>
   </details>

5. **IPv6 does not support which of the following addressing modes?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*  
   (A) unicast addressing  
   (B) multicast addressing  
   (C) broadcast addressing  
   (D) anycast addressing

   answer: C — broadcast addressing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (C) broadcast addressing।** IPv6-এ broadcast address বলে কিছু নেই; সেই কাজ করে multicast।

   **আগে বেসিকটা বুঝি**

   একটি packet কার কার কাছে যাবে, সেটা ঠিক হয় address-এর ধরন দেখে। ধরন চারটি:

   - **Unicast:** একজন পাঠায়, একজন পায়। যেমন একজনকে চিঠি লেখা।
   - **Multicast:** যারা একটি group-এ যোগ দিয়েছে, শুধু তারা সবাই পায়।
   - **Anycast:** একই address অনেক device-এর থাকে। Packet যায় তাদের মধ্যে **সবচেয়ে কাছের একজনের** কাছে।
   - **Broadcast:** network-এর **সবাই** পায়, দরকার থাকুক বা না থাকুক।

   ![চার রকম addressing: unicast একজনকে, multicast group-এর সবাইকে, anycast সবচেয়ে কাছের জনকে, broadcast সবাইকে; IPv6-এ broadcast নেই](images/computer-networks-ipv6-cast-types-0433.svg)
   *S হলো sender। Multicast আর anycast-এ একই group-এর দুটি device আছে, কিন্তু anycast-এ packet পায় শুধু একটি।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Broadcast-এ প্রতিটি device-কে থেমে packet-টি দেখতে হয়, এমনকি তার কাজে না লাগলেও। এতে সবার সময় নষ্ট হয়।
   - ধাপ ২: তাই IPv6-এর নকশায় broadcast রাখা হয়নি। সবাইকে জানাতে হলে `FF02::1` নামের বিশেষ multicast group ব্যবহার হয়, যাতে ওই link-এর সব node থাকে।
   - ধাপ ৩: প্রশ্ন চেয়েছে কোনটি support করে **না**। উত্তর broadcast।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Unicast IPv6-এ আছে; সাধারণ সব যোগাযোগ এতেই হয়।
   - (B) Multicast আছে, আর broadcast-এর কাজও এটিই করে।
   - (D) Anycast আছে; IPv6-এর মূল নিয়মেই এটি আলাদা একটি address type।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv6 = unicast + multicast + anycast। Broadcast **নেই**।
   - IPv6 multicast address শুরু হয় `FF` দিয়ে (`FF00::/8`)। IPv4-এ multicast হলো `224.0.0.0/4`।
   - `FF02::1` = link-এর সব node, `FF02::2` = link-এর সব router।
   - IPv4-এর ARP broadcast ব্যবহার করত; IPv6-এ তার জায়গায় NDP multicast ব্যবহার করে।

   </blockquote>
   </details>

6. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 CMPCT 35 (ET: N/A)]*  
   **Ans:** 128 bit

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 128 bit।** একটি IPv6 address 128টি 0 বা 1 দিয়ে তৈরি।

   **আগে বেসিকটা বুঝি**

   - **IP address** হলো network-এ একটি device-এর ঠিকানা। এই ঠিকানা দেখেই packet ঠিক জায়গায় পৌঁছায়।
   - **Bit** হলো একটি 0 বা একটি 1। 8 bit মিলে 1 byte।
   - পুরোনো IPv4 address 32 bit-এর। এতে প্রায় 430 কোটি ঠিকানা হয়, যা এখনকার পৃথিবীর জন্য যথেষ্ট নয়। তাই এসেছে আরও লম্বা ঠিকানার **IPv6**।

   **এবার প্রশ্নটা সমাধান করি**

   IPv6 address কেমন দেখায়, সেটা জানলেই সংখ্যাটি নিজে বের করা যায়।

   ![IPv6 address 2001:0db8:0000:0000:0000:ff00:0042:8329 এর 8টি group, প্রতিটি 16 bit, মোট 128 bit](images/computer-networks-ipv6-eight-groups-0434.svg)
   *Colon (`:`) দিয়ে আলাদা করা 8টি ঘর গুনে দেখুন।*

   - ধাপ ১: Address-এ আছে 8টি group।
   - ধাপ ২: প্রতি group-এ 4টি **hexadecimal** digit। Hexadecimal মানে 0 থেকে 9 আর a থেকে f, মোট 16টি চিহ্ন। 16টি চিহ্ন আলাদা করতে 4 bit লাগে (2 × 2 × 2 × 2 = 16)।
   - ধাপ ৩: তাই এক group = 4 × 4 = 16 bit।
   - ধাপ ৪: পুরো address = 8 × 16 = **128 bit**।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv4 = 32 bit (4 byte), IPv6 = 128 bit (16 byte)।
   - IPv6 লেখা হয় hexadecimal-এ, colon দিয়ে। IPv4 লেখা হয় decimal-এ, dot দিয়ে।
   - মোট IPv6 address = $2^{128}$, প্রায় $3.4 \times 10^{38}$টি।
   - IPv6-এর মূল header সব সময় 40 byte। Address-এর 128 **bit**-এর সঙ্গে এটি গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>

7. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: 128 bit।** IPv6-এর প্রতিটি address 128 bit লম্বা, অর্থাৎ IPv4-এর 32 bit-এর চার গুণ।

   **আগে বেসিকটা বুঝি**

   IPv6 হলো Internet Protocol-এর version 6। Internet Protocol ঠিক করে network-এ একটি device-এর ঠিকানা কেমন হবে। ঠিকানা computer-এর কাছে শুধু 0 আর 1-এর সারি; প্রতিটি 0 বা 1 হলো এক **bit**। 128টি 0/1 মানুষ পড়তে পারে না, তাই এগুলো ছোট করে hexadecimal digit-এ লেখা হয়। একটি hexadecimal digit (0 থেকে 9, a থেকে f) মানে 4 bit।

   **এবার প্রশ্নটা সমাধান করি**

   পুরো লেখা address: `2001:0db8:0000:0000:0000:ff00:0042:8329`

   - ধাপ ১: এতে hexadecimal digit আছে 8 × 4 = 32টি।
   - ধাপ ২: প্রতিটি digit 4 bit, তাই 32 × 4 = **128 bit**।

   কিন্তু পরীক্ষায় address-টি ছোট করেও দেওয়া থাকতে পারে। ছোট করার নিয়ম দুটি:

   | ধাপ | Address |
   |---|---|
   | শুরুতে | `2001:0db8:0000:0000:0000:ff00:0042:8329` |
   | প্রতি group-এর সামনের 0 বাদ | `2001:db8:0:0:0:ff00:42:8329` |
   | পরপর সব 0-group-এর জায়গায় `::` | `2001:db8::ff00:42:8329` |

   ছোট করে লিখলেও address কিন্তু 128 bit-ই থাকে। `::` শুধু বলে, "এখানে যত 0 লাগে বসিয়ে নিন।"

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv6 = 128 bit = 16 byte = 32টি hexadecimal digit = 8টি group।
   - এক address-এ `::` **একবারই** বসে। দুবার বসালে কোথায় কয়টি 0 ছিল, তা বোঝা যেত না।
   - শুধু সামনের 0 বাদ যায়, পেছনের নয়: `0042` হয় `42`, কিন্তু `ff00` থাকে `ff00`।
   - IPv4 = 32 bit, MAC address = 48 bit।

   </blockquote>
   </details>

8. **The IPv4 is encapsulated to IPv6 which is known as ______.** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 27 (ET: BIBM)]*  
   (a) Tunneling  
   (b) hashing  
   (c) NAT  
   (d) Trasversing

   answer: a — Tunneling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Tunneling।** একটি IPv4 packet-কে পুরোটাই IPv6 packet-এর ভেতরে ভরে পাঠানোর নাম tunneling।

   **আগে বেসিকটা বুঝি**

   - **Packet** হলো network দিয়ে যাওয়া data-র ছোট একটি টুকরা। এর সামনে থাকে **header**, যেখানে ঠিকানা লেখা থাকে।
   - IPv4 আর IPv6-এর header আলাদা রকম। তাই যে network শুধু IPv6 বোঝে, সে IPv4 packet সরাসরি এগিয়ে দিতে পারে না।
   - **Encapsulation** মানে মোড়ানো: একটি packet-এর সামনে নতুন একটি header বসিয়ে সেটিকে অন্য packet-এর data বানানো। খামের ভেতরে আরেকটি খাম রাখার মতো।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন দুই অফিসের network IPv4-এর, কিন্তু মাঝের network শুধু IPv6-এর।

   ![দুই IPv4 network-এর মাঝে IPv6 network; R1 IPv4 packet-কে IPv6 header দিয়ে মোড়ায়, R2 মোড়ক খুলে দেয়](images/computer-networks-ipv4-in-ipv6-tunnel-0436.svg)
   *নিচের সারিতে দেখুন, মাঝপথে IPv4 packet-এর সামনে IPv6 header বসেছে।*

   - ধাপ ১: ঢোকার মুখের router R1 পুরো IPv4 packet-এর সামনে IPv6 header বসায়।
   - ধাপ ২: মাঝের router-রা শুধু বাইরের IPv6 header দেখে এগিয়ে দেয়। ভেতরে কী আছে, তা নিয়ে ভাবে না।
   - ধাপ ৩: বের হওয়ার মুখের router R2 IPv6 header খুলে ফেলে (**decapsulation**) আসল IPv4 packet ছেড়ে দেয়।

   Packet যেন পাহাড়ের ভেতরের tunnel দিয়ে ওপারে বের হলো। তাই নাম tunneling।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Hashing data থেকে নির্দিষ্ট মাপের একটি ছাপ বানায়, data বদলেছে কি না দেখতে। এটি packet বহন করে না।
   - (c) NAT header-এর IP address **বদলে** দেয়, যেমন private থেকে public। এখানে কিছু মোড়ানো হয় না।
   - (d) Traversing মানে শুধু "পার হওয়া"। এটি এই পদ্ধতির নাম নয় (অপশনে বানানটিও "Trasversing" ছাপা)।

   **পরীক্ষার জন্য মনে রাখুন**

   | IPv4 থেকে IPv6-এ যাওয়ার উপায় | মূল কথা |
   |---|---|
   | Dual stack | একই device-এ IPv4 আর IPv6 দুটিই চলে |
   | Tunneling | এক version-এর packet অন্য version-এর ভেতরে |
   | Translation (যেমন NAT64) | এক version-এর header বদলে অন্যটির header করা |

   - উল্টোটাও tunneling: IPv6 packet-কে IPv4-এর ভেতরে পাঠানো (6in4, 6to4)। তখন IPv4 header-এর protocol নম্বর **41**।

   </blockquote>
   </details>

9. **How many bits of IPv6 address?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) 128  
   (b) 32  
   (c) 12  
   (d) 48

   answer: a — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 128।** একটি IPv6 address-এ 128টি bit থাকে।

   **আগে বেসিকটা বুঝি**

   Network-এ কয়েক রকম address আছে, আর প্রতিটির মাপ আলাদা। এই প্রশ্নের অপশনগুলো সেই মাপগুলো গুলিয়ে দেওয়ার জন্যই সাজানো। মাপ বলা হয় **bit**-এ, অর্থাৎ address-টি কয়টি 0/1 দিয়ে তৈরি।

   | Address | কী কাজে লাগে | মাপ | দেখতে কেমন |
   |---|---|---|---|
   | IPv4 | Internet-এ device-এর ঠিকানা (পুরোনো) | 32 bit | `192.168.0.1` |
   | MAC | network card-এর নিজের নম্বর | 48 bit | `00:1B:44:11:3A:B7` |
   | IPv6 | Internet-এ device-এর ঠিকানা (নতুন) | 128 bit | `2001:db8::1` |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পুরো লেখা IPv6 address-এ colon দিয়ে আলাদা 8টি group থাকে।
   - ধাপ ২: প্রতি group-এ 4টি hexadecimal digit, আর প্রতি digit 4 bit। তাই এক group 16 bit।
   - ধাপ ৩: 8 × 16 = **128**।

   `2001:db8::1` দেখতে ছোট, কারণ মাঝের 0-গুলো `::` দিয়ে লুকানো। আসলে এটিও 128 bit।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) 32 হলো IPv4 address-এর মাপ।
   - (c) 12 কোনো address-এর bit সংখ্যা নয়। MAC address-এ 12টি hexadecimal **digit** থাকে, সেখান থেকে ভুল হতে পারে।
   - (d) 48 হলো MAC address-এর মাপ (12 × 4 = 48)।

   **পরীক্ষার জন্য মনে রাখুন**

   - 32, 48, 128: IPv4, MAC, IPv6। ছোট থেকে বড়, এই ক্রমে মুখস্থ রাখুন।
   - IPv6 address IPv4-এর চেয়ে 4 গুণ **লম্বা** (128 ÷ 32 = 4)। কিন্তু ঠিকানার **সংখ্যা** 4 গুণ নয়, $2^{96}$ গুণ।
   - Port number-এর মাপ 16 bit।

   </blockquote>
   </details>

10. **How many bits in IPv6?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)]*  
   a) 32  
   b) 64  
   c)128  
   d) 156

   answer: c — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 128।** IPv6 address মোট 128 bit, যার অর্ধেক network চেনায় আর অর্ধেক device চেনায়।

   **আগে বেসিকটা বুঝি**

   IPv6 হলো Internet Protocol-এর নতুন version, যা প্রতিটি device-কে একটি ঠিকানা দেয়। **Bit** মানে একটি 0 বা 1।

   ঠিকানার ভেতরে দুটি খবর থাকে। যেমন বাসার ঠিকানায় "কোন রাস্তা" আর "কোন বাড়ি" থাকে, তেমনি:

   | অংশ | কী বলে | সাধারণ মাপ |
   |---|---|---|
   | Network prefix | device-টি কোন network-এ আছে | প্রথম 64 bit |
   | Interface ID | সেই network-এর ভেতরে কোন device | শেষ 64 bit |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উদাহরণ নিই: `2001:0db8:0000:0001:0202:b3ff:fe1e:8329`।
   - ধাপ ২: প্রথম 4টি group `2001:0db8:0000:0001` হলো network prefix: 4 × 16 = 64 bit।
   - ধাপ ৩: পরের 4টি group `0202:b3ff:fe1e:8329` হলো interface ID: 4 × 16 = 64 bit।
   - ধাপ ৪: মোট 64 + 64 = **128 bit**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) 32 হলো IPv4 address-এর মাপ।
   - b) 64 হলো IPv6 address-এর **অর্ধেক**, শুধু prefix বা শুধু interface ID। এই প্রশ্নের আসল ফাঁদ এটি।
   - d) 156 কোনো IP address-এর মাপ নয়; 128-এর কাছাকাছি একটি বানানো সংখ্যা।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv6 address = 128 bit, সাধারণত 64 bit prefix + 64 bit interface ID।
   - `/64` লেখা থাকলে বুঝবেন, প্রথম 64 bit হলো network-এর অংশ।
   - 8টি group, প্রতিটি 16 bit, colon দিয়ে আলাদা।
   - IPv4 = 32 bit, 4টি অংশ, প্রতিটি 8 bit, dot দিয়ে আলাদা।

   </blockquote>
   </details>

11. **An IPv6 basic header is fixed as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 935]*  
   (a) 32 bytes long  
   (b) 40 bytes long  
   (c) 64 bits long  
   (d) 128-bit long

   answer: b — 40 bytes long  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) 40 bytes long।** IPv6-এর মূল header সব সময় ঠিক 40 byte; কখনো বাড়ে বা কমে না।

   **আগে বেসিকটা বুঝি**

   - **Header** হলো packet-এর সামনের অংশ, খামের গায়ে লেখা ঠিকানার মতো। কে পাঠাল, কোথায় যাবে, এসব এতে থাকে।
   - **Basic header** (base header) মানে যে অংশটি প্রতিটি IPv6 packet-এ থাকবেই।
   - IPv4-এর header 20 থেকে 60 byte হতে পারে, কারণ বাড়তি option ওটার ভেতরেই ঢোকে। IPv6-এ বাড়তি কিছু লাগলে আলাদা **extension header** পরে বসে। তাই base header-এর মাপ নড়ে না, আর router দ্রুত পড়তে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   ![IPv6 base header-এর field-গুলো: প্রথম দুই row 4 byte করে, Source ও Destination Address 16 byte করে, মোট 40 byte](images/computer-networks-ipv6-header-40-bytes-0439.svg)
   *নীল দুটি address-ই 40 byte-এর মধ্যে 32 byte নিয়ে নেয়।*

   - ধাপ ১: প্রথম row: Version 4 + Traffic Class 8 + Flow Label 20 = 32 bit = 4 byte।
   - ধাপ ২: দ্বিতীয় row: Payload Length 16 + Next Header 8 + Hop Limit 8 = 32 bit = 4 byte।
   - ধাপ ৩: Source Address 128 bit = 16 byte, Destination Address-ও 16 byte।
   - ধাপ ৪: মোট 4 + 4 + 16 + 16 = **40 byte** (320 bit)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 32 byte শুধু দুটি address-এর মাপ (16 + 16)। বাকি field-গুলোর 8 byte বাদ পড়েছে।
   - (c) 64 bit মানে মাত্র 8 byte; এতে একটি address-ও ধরে না।
   - (d) 128 bit হলো একটি IPv6 **address**-এর মাপ, header-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv6 base header = 40 byte, fixed। IPv4 header = 20 থেকে 60 byte।
   - IPv6 header-এ field 8টি, আর এতে header checksum **নেই**।
   - **Hop Limit** হলো IPv4-এর TTL-এর নতুন নাম: প্রতি router-এ 1 কমে, 0 হলে packet বাদ।
   - **Next Header** বলে এরপর কী আছে: extension header, TCP নাকি UDP।
   - Payload Length 16 bit, তাই সাধারণ payload সর্বোচ্চ 65,535 byte।

   </blockquote>
   </details>

12. **How many bit addresses of IPv6 version?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: D — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) 128।** IPv4-এর ঠিকানা ফুরিয়ে আসছিল, তাই IPv6-এ address-এর দৈর্ঘ্য 32 থেকে বাড়িয়ে 128 bit করা হয়েছে।

   **আগে বেসিকটা বুঝি**

   Address-এর bit সংখ্যা কেন এত জরুরি? কারণ bit যত বেশি, তত বেশি আলাদা ঠিকানা বানানো যায়।

   - 1 bit দিয়ে 2টি ঠিকানা: 0 আর 1।
   - 2 bit দিয়ে 4টি: 00, 01, 10, 11।
   - 3 bit দিয়ে 8টি। অর্থাৎ একটি bit বাড়লেই ঠিকানা **দ্বিগুণ**।
   - তাই n bit দিয়ে ঠিকানা হয় $2^n$টি।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: IPv4-এর 32 bit দিয়ে হয় $2^{32}$ = 4,294,967,296টি, প্রায় 430 কোটি। পৃথিবীর মানুষই তার চেয়ে বেশি, আর একজনের phone, laptop, TV মিলিয়ে কয়েকটি device থাকে।
   - ধাপ ২: IPv6-এ তাই নেওয়া হলো **128 bit**। এতে হয় $2^{128}$, প্রায় $3.4 \times 10^{38}$টি ঠিকানা, মানে 34-এর পরে 37টি শূন্য।
   - ধাপ ৩: লেখার সময় এই 128 bit-কে 8টি group-এ ভাগ করা হয়: 8 × 16 = 128।

   **বাকি অপশনগুলো কেন ভুল**

   - A) 24 bit-এর কোনো IP version নেই।
   - B) 32 bit হলো IPv4-এর মাপ।
   - C) 64 bit হলো IPv6 address-এর অর্ধেক, সাধারণত interface ID (device চেনানোর অংশ)।

   **পরীক্ষার জন্য মনে রাখুন**

   | | IPv4 | IPv6 |
   |---|---|---|
   | Address | 32 bit | 128 bit |
   | মোট ঠিকানা | $2^{32}$ | $2^{128}$ |
   | লেখার ধরন | decimal, dot | hexadecimal, colon |
   | Header | 20 থেকে 60 byte | 40 byte, fixed |
   | Broadcast | আছে | নেই |

   - n bit-এর address দিয়ে $2^n$টি ঠিকানা হয়।

   </blockquote>
   </details>

13. **একটি IPv6 address এর দৈর্ঘ্য কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   A) 32 bits  
   B) 128 bits  
   C) 64 bits  
   D) 256 bits

   answer: B — 128 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) 128 bits।** একটি IPv6 address-এর দৈর্ঘ্য 128 bit, অর্থাৎ 16 byte।

   **আগে বেসিকটা বুঝি**

   এখানে "দৈর্ঘ্য" মানে address-টি রাখতে কয়টি **bit** (0 বা 1) লাগে। IPv6 address হলো Internet-এ একটি device-এর ঠিকানা, যেটি IPv4-এর জায়গা নেওয়ার জন্য তৈরি।

   মাপগুলোর সম্পর্ক এভাবে ভাবুন:

   - 1টি hexadecimal digit (0 থেকে f) = 4 bit
   - 2টি hexadecimal digit = 8 bit = 1 byte
   - 1টি group (4টি digit) = 16 bit = 2 byte

   **এবার প্রশ্নটা সমাধান করি**

   নিজের computer-এ `ipconfig` দিলে এমন একটি address দেখতে পারেন: `fe80:0000:0000:0000:0202:b3ff:fe1e:8329`।

   - ধাপ ১: Colon দিয়ে আলাদা group গুনি: 8টি।
   - ধাপ ২: প্রতি group 2 byte, তাই 8 × 2 = 16 byte।
   - ধাপ ৩: 16 byte × 8 = **128 bit**।

   **বাকি অপশনগুলো কেন ভুল**

   - A) 32 bits হলো IPv4 address-এর দৈর্ঘ্য (4 byte)।
   - C) 64 bits হলো IPv6 address-এর অর্ধেক: শুধু network-এর অংশ বা শুধু device-এর অংশ।
   - D) 256 bits কোনো IP address-এর মাপ নয়। 256 সংখ্যাটি চেনা লাগে, কারণ IPv4-এর প্রতি অংশে 256টি মান (0 থেকে 255) বসতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv6 = 128 bit = 16 byte = 8টি group = 32টি hexadecimal digit।
   - IPv4 = 32 bit = 4 byte = 4টি decimal সংখ্যা।
   - `fe80` দিয়ে শুরু হলে সেটি **link-local** address: শুধু নিজের link-এর ভেতরে চলে, router পার হয় না।
   - IPv6-এ loopback (নিজেকেই বোঝানো) address হলো `::1`, IPv4-এ `127.0.0.1`।

   </blockquote>
   </details>

14. **How many bits are in an IPv6 address?** *[Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   (a) 24  
   (b) 32  
   (c) 64  
   (d) 128

   answer: d — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 128।** IPv6 address লেখা হয় 8টি 16-bit অংশে, আর 8 × 16 = 128।

   **আগে বেসিকটা বুঝি**

   IP address হলো network-এ device-এর ঠিকানা। এখন এর দুটি version একসঙ্গে চলছে: পুরোনো IPv4 আর নতুন IPv6। দেখেই কোনটি কোন version, বলে দেওয়া যায়:

   | | IPv4 | IPv6 |
   |---|---|---|
   | উদাহরণ | `203.0.113.7` | `2001:db8:0:0:0:0:0:7` |
   | ভাগ করার চিহ্ন | dot (`.`) | colon (`:`) |
   | কয়টি অংশ | 4 | 8 |
   | প্রতি অংশ | 8 bit | 16 bit |

   **এবার প্রশ্নটা সমাধান করি**

   মোট bit = কয়টি অংশ × প্রতি অংশে কত bit।

   - ধাপ ১: IPv4 দিয়ে নিয়মটি মিলিয়ে নিই: 4 × 8 = 32 bit। ঠিক আছে।
   - ধাপ ২: IPv6-এ একই হিসাব: 8 × 16 = **128 bit**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 24 কোনো IP address-এর মাপ নয়। `/24` চেনা লাগে, কারণ সেটি IPv4-এর একটি বহুল ব্যবহৃত subnet mask: address-এর প্রথম 24 bit network চেনায়।
   - (b) 32 হলো IPv4 address-এর মাপ।
   - (c) 64 হলো IPv6-এর অর্ধেক। সাধারণত প্রথম 64 bit network-এর, শেষ 64 bit device-এর।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv4: 4 × 8 = 32 bit। IPv6: 8 × 16 = 128 bit।
   - IPv6-এ প্রতি group-এর মান `0000` থেকে `ffff`; IPv4-এ প্রতি অংশ 0 থেকে 255।
   - IPv6-এ পরপর শূন্য group-এর বদলে একবার `::` লেখা যায়: `2001:db8::7`।
   - IPv6 address-এ `g` বা তার পরের কোনো অক্ষর থাকলে address-টি ভুল, কারণ hexadecimal `f`-এ শেষ।

   </blockquote>
   </details>

15. **How many bits are there in an IPv6 address?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   (a) 32  
   (b) 64  
   (c) 128  
   (d) 156

   answer: c — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 128।** IPv6 address-এ 32টি hexadecimal digit থাকে, প্রতিটি 4 bit, তাই মোট 128 bit।

   **আগে বেসিকটা বুঝি**

   - **IPv6 address:** Internet Protocol version 6-এ একটি device-এর ঠিকানা।
   - **Hexadecimal digit:** 0 থেকে 9 আর a থেকে f, এই 16টি চিহ্নের একটি। প্রতিটি চিহ্ন ঠিক 4টি bit-এর ছোট রূপ।

   | Hexadecimal | Bit |
   |---|---|
   | 0 | 0000 |
   | 8 | 1000 |
   | a | 1010 |
   | f | 1111 |

   **এবার প্রশ্নটা সমাধান করি**

   `fe80` group-টি ভেঙে দেখি:

   - ধাপ ১: f = 1111, e = 1110, 8 = 1000, 0 = 0000।
   - ধাপ ২: পাশাপাশি বসালে `1111 1110 1000 0000`। গুনলে 16 bit।
   - ধাপ ৩: পুরো address-এ এমন group 8টি, তাই 8 × 16 = **128 bit**।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 32 হলো IPv4 address-এর bit সংখ্যা। আবার IPv6-এ hexadecimal **digit** 32টি, bit নয়; এই মিল থেকেও ভুল হয়।
   - (b) 64 হলো শুধু interface ID (device চেনানোর অংশ), address-এর অর্ধেক।
   - (d) 156 বানানো সংখ্যা। মাপটি 2-এর power হওয়ার কথা: 32, 64, 128।

   **পরীক্ষার জন্য মনে রাখুন**

   - 1 hexadecimal digit = 4 bit, 1 group = 16 bit, পুরো address = 128 bit।
   - $128 = 2^7$, $32 = 2^5$।
   - মোট ঠিকানা $2^{128}$, প্রায় $3.4 \times 10^{38}$।
   - IPv6 multicast address `ff` দিয়ে শুরু, link-local address `fe80` দিয়ে।

   </blockquote>
   </details>

16. **How long is an IPv6 address?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) 32-bits  
   (b) 128-byts  
   (c) 64-bits  
   (d) 128-bits

   answer: d — 128-bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) 128-bits।** সংখ্যা 128, আর একক হলো **bit**, byte নয়।

   **আগে বেসিকটা বুঝি**

   এই প্রশ্নে দুটি অপশনে 128 আছে, তাই এককটাই আসল কথা।

   - **Bit:** সবচেয়ে ছোট একক, একটি 0 বা 1।
   - **Byte:** 8টি bit একসঙ্গে। অর্থাৎ byte থেকে bit করতে 8 দিয়ে গুণ, bit থেকে byte করতে 8 দিয়ে ভাগ।

   IPv6 address হলো নতুন version-এর IP ঠিকানা, যেমন `2001:db8::1`।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পুরো address-এ 8টি group, প্রতিটি 16 bit। মোট 8 × 16 = **128 bit**।
   - ধাপ ২: Byte-এ লিখলে 128 ÷ 8 = 16 byte।
   - ধাপ ৩: তাই "128 bit" ঠিক, "16 byte"-ও ঠিক, কিন্তু "128 byte" ভুল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 32-bits হলো IPv4 address-এর দৈর্ঘ্য।
   - (b) 128 **byte** মানে 128 × 8 = 1024 bit, আসল মাপের 8 গুণ। এটিই মূল ফাঁদ। ("byts" বানানটি প্রশ্নে এভাবেই ছাপা, বোঝানো হয়েছে bytes।)
   - (c) 64-bits হলো address-এর অর্ধেক, সাধারণত device চেনানোর interface ID অংশ।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Bit | Byte |
   |---|---|---|
   | IPv4 address | 32 | 4 |
   | MAC address | 48 | 6 |
   | IPv6 address | 128 | 16 |
   | IPv6 base header | 320 | 40 |

   - তাড়াহুড়োয় শুধু সংখ্যা দেখে দাগাবেন না; bit না byte, সেটা পড়ুন।
   - IPv6-এ address বলা হয় bit-এ (128), header বলা হয় byte-এ (40)।

   </blockquote>
   </details>

17. **What is not the advantage of IPv6 over IPv4?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 210 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) longer address  
   B) Classification of traffic  
   C) More real IP addresses  
   D) Jumbo Payload

   answer: A — longer address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) longer address।** প্রশ্নের চোখে address লম্বা হওয়া নিজে কোনো সুবিধা নয়; আসল সুবিধা হলো তার ফলে বেশি IP address পাওয়া, যা C-তে আলাদা করে আছে।

   **আগে বেসিকটা বুঝি**

   IPv4 আর IPv6 হলো Internet-এর ঠিকানা দেওয়ার পুরোনো ও নতুন নিয়ম। IPv6-এ তিনটি জিনিস দেখি:

   - **Classification of traffic:** header-এর Traffic Class (8 bit) আর Flow Label (20 bit) field দিয়ে packet-কে দাগ দেওয়া যায়। তাতে router বোঝে, কোনটি video call আর কোনটি সাধারণ file।
   - **Real IP address:** Internet-এ সরাসরি চেনা যায় এমন (public) ঠিকানা। IPv4-এ এগুলো কম, তাই অনেক device NAT দিয়ে একটি ঠিকানা ভাগ করে।
   - **Jumbo payload:** Payload মানে packet-এর ভেতরের আসল data। সাধারণত সর্বোচ্চ 65,535 byte। IPv6-এ একটি বাড়তি option দিয়ে তার চেয়ে অনেক বড় packet পাঠানো যায়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্ন চেয়েছে কোনটি সুবিধা **নয়**।
   - ধাপ ২: B, C, D থেকে ব্যবহারকারী সরাসরি কিছু পায়: ভাগ করে দেখা, বেশি ঠিকানা, বড় packet।
   - ধাপ ৩: Address 32 থেকে 128 bit হলে উল্টো কিছু খরচ বাড়ে। লেখা ও মনে রাখা কঠিন হয়, আর দুটি address-ই header-এর 32 byte নিয়ে নেয়। তাই পরীক্ষায় ধরা উত্তর **A**।

   **একটু সাবধান:** প্রশ্নটি নিখুঁত নয়। IPv6-এর মূল নথি RFC 8200 address বড় হওয়াকে "Expanded Addressing Capabilities" নামে প্রধান পরিবর্তনের তালিকায় রেখেছে, আর অনেক বই একে সুবিধাই বলে। আবার traffic ভাগ করার জন্য IPv4-তেও Type of Service field আছে। দেওয়া উত্তর A ধরে নিতে হলে "কারণ" (লম্বা address) আর "সুবিধা" (বেশি ঠিকানা) আলাদা করে ভাবতে হবে।

   **বাকি অপশনগুলো কেন ভুল**

   - B) Traffic ভাগ করা যায়, এটি সুবিধা।
   - C) বেশি real IP address IPv6-এর সবচেয়ে বড় সুবিধা।
   - D) Jumbo Payload-এ প্রায় 4 GB পর্যন্ত payload যায়; IPv4-এ এই সুযোগ নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv6-এর সুবিধা: অনেক বেশি ঠিকানা, সরল 40 byte-এর fixed header, header checksum নেই, flow label, নিজে নিজে address নেওয়া (SLAAC)।
   - 65,535 byte-এর বড় payload-এর packet-কে **jumbogram** বলে।
   - IPv6-এ মাঝপথের router packet ভাঙে না; দরকার হলে sender নিজেই ভাঙে।

   </blockquote>
   </details>

18. **Which of the following is the number of bits used for IPv6?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. 128  
   b. 32  
   c. 64  
   d. 256

   answer: a — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) 128।** IPv6-এ একটি address লিখতে 128টি bit ব্যবহার হয়।

   **আগে বেসিকটা বুঝি**

   IPv6 হলো Internet Protocol version 6, network-এ device-এর ঠিকানা দেওয়ার নতুন নিয়ম। "Number of bits used" বলতে প্রশ্ন জানতে চেয়েছে, একটি address কয়টি 0/1 দিয়ে বানানো।

   নামের "6" দেখে bit সংখ্যা আন্দাজ করা যায় না। 4 বা 6 শুধু version নম্বর। Bit সংখ্যা আলাদা করে জানতে হয়।

   **মনে রাখার সহজ উপায়**

   - ধাপ ১: IPv4 দিয়ে শুরু করুন: 4টি সংখ্যা, প্রতিটি 8 bit, মোট 32 bit।
   - ধাপ ২: IPv6-এ সেই দৈর্ঘ্য 4 গুণ করা হয়েছে: 32 × 4 = **128 bit**।
   - ধাপ ৩: লেখা দেখে মিলিয়ে নিন: 8টি group, প্রতিটি 16 bit, আর 8 × 16 = 128।

   **বাকি অপশনগুলো কেন ভুল**

   - b. 32 হলো IPv4 address-এর bit সংখ্যা।
   - c. 64 হলো IPv6 address-এর অর্ধেক, অর্থাৎ শুধু network prefix বা শুধু interface ID।
   - d. 256 bit-এর কোনো IP address নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - IPv4 = 32 bit, IPv6 = 128 bit; দৈর্ঘ্যে 4 গুণ।
   - IPv6 লেখা হয় hexadecimal-এ, 8 ভাগে, colon দিয়ে।
   - IP header-এর প্রথম field হলো **Version** (4 bit)। সেখানে 4 বা 6 দেখে router বোঝে packet-টি কোন version-এর।
   - একটি IPv6 packet-এর header-এ দুটি address থাকে (source ও destination), তাই 2 × 16 = 32 byte শুধু address-এই যায়।

   </blockquote>
   </details>

19. **Which protocol performs the function of ARP in IPv6?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. DHCPv6 (DHCP for IPv6)  
   B. NDP (Neighbor Discovery Protocol)  
   C. RARP (Reverse Address Resolution Protocol)  
   D. MLD (Multicast Listener Discovery)

   answer: B — NDP (Neighbor Discovery Protocol)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) NDP (Neighbor Discovery Protocol)।** IPv6-এ ARP নেই; পাশের device-এর MAC address খুঁজে দেয় NDP।

   **আগে বেসিকটা বুঝি**

   একই network-এ data পাঠাতে দুটি ঠিকানা লাগে:

   - **IP address:** device-এর network ঠিকানা, যেটি আমরা জানি।
   - **MAC address:** network card-এর নিজের নম্বর। একই network-এর ভেতরে data আসলে এই নম্বর ধরেই পৌঁছায়।

   IP জানা আছে, কিন্তু MAC জানা নেই। IPv4-এ তখন **ARP** network-এর সবাইকে ডেকে (broadcast) জিজ্ঞেস করে, "এই IP কার? MAC address দাও।" IPv6-এ broadcast-ই নেই, তাই অন্য ব্যবস্থা দরকার।

   **এবার প্রশ্নটা সমাধান করি**

   NDP একই প্রশ্ন করে, তবে সবাইকে নয়। এটি ICMPv6-এর দুটি message ব্যবহার করে।

   ![PC-A Neighbor Solicitation (type 135) পাঠায়, PC-B Neighbor Advertisement (type 136) দিয়ে নিজের MAC জানায়](images/computer-networks-ndp-ns-na-0447.svg)
   *কমলা তীরটি প্রশ্ন, সবুজ তীরটি উত্তর।*

   - ধাপ ১: PC-A একটি **Neighbor Solicitation (NS)** পাঠায় বিশেষ এক multicast address-এ, যেখানে সাধারণত শুধু ওই IP-র মালিকই শোনে।
   - ধাপ ২: PC-B একটি **Neighbor Advertisement (NA)** দিয়ে নিজের MAC address জানায়।
   - ধাপ ৩: অর্থাৎ IP থেকে MAC, ঠিক ARP-এর কাজ। তাই উত্তর **NDP**।

   **বাকি অপশনগুলো কেন ভুল**

   - A. DHCPv6 device-কে IPv6 address আর DNS server-এর মতো তথ্য দেয়। এটি MAC খোঁজে না।
   - C. RARP উল্টো কাজ করত: নিজের MAC জানা, IP জেনে নেওয়া। এটি IPv4 যুগের পুরোনো protocol।
   - D. MLD দিয়ে router জানে কোন device কোন multicast group শুনতে চায়। এটি IPv4-এর IGMP-র সমান, ARP-এর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | IPv4 | IPv6-এ তার জায়গায় |
   |---|---|
   | ARP | NDP (NS ও NA) |
   | IGMP | MLD |
   | ICMP | ICMPv6 |
   | DHCP | DHCPv6 বা SLAAC |

   - NDP-র ICMPv6 type: 133 RS, 134 RA, 135 NS, 136 NA, 137 Redirect।
   - NDP আরও করে: router খোঁজা, network prefix জানা, একই address দুজনের হলো কি না দেখা (DAD)।
   - DHCPv6-এর port: client 546, server 547 (UDP)।

   </blockquote>
   </details>

## Routing Protocols (19)

1. **In telecommunications, what does BGP stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 783]*  
   (a) Basic Gateway Protocol  
   (b) Border Gateway Protocol  
   (c) Broadband Gateway Path  
   (d) Binary Grouping Protocol

   answer: b — Border Gateway Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Border Gateway Protocol।** Internet-এর বড় বড় network-এর সীমানায় (border) বসা router-রা এই protocol দিয়ে পথের খবর দেওয়া-নেওয়া করে।

   **আগে বেসিকটা বুঝি**

   - **Router** হলো সেই যন্ত্র, যেটি packet-কে এক network থেকে আরেক network-এ এগিয়ে দেয়।
   - **Routing protocol** হলো router-দের নিজেদের মধ্যে কথা বলার নিয়ম: "আমার দিক দিয়ে গেলে ওই network-এ পৌঁছানো যায়।"
   - Internet একটি network নয়, হাজার হাজার আলাদা network-এর জোড়া। এক প্রতিষ্ঠানের (যেমন একটি ISP-র) অধীনে থাকা network-গুলোকে একসঙ্গে বলে **AS (autonomous system)**।

   **মনে রাখার সহজ উপায়**

   AS-কে একটি দেশ ভাবুন। দেশের ভেতরে চলে নিজের নিয়ম, কিন্তু অন্য দেশে যেতে হলে সীমানার গেট লাগে।

   ![দুটি AS: ভেতরে OSPF ও RIP চলে, আর সীমানার router R2 ও R3-এর মধ্যে BGP চলে](images/computer-networks-bgp-between-as-0448.svg)
   *লাল দাগটি দেখুন: BGP চলছে দুই AS-এর সীমানায়।*

   - **Border** = সীমানা
   - **Gateway** = বের হওয়ার গেট, অর্থাৎ সীমানার router
   - **Protocol** = কথা বলার নিয়ম

   তিনটি মিলে Border Gateway Protocol।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Basic Gateway Protocol: এই নামে কোনো প্রচলিত protocol নেই; B-র জায়গায় অন্য শব্দ বসানো হয়েছে।
   - (c) Broadband Gateway Path: এখানে P-ও বদলে "Path" করা হয়েছে। Broadband হলো দ্রুতগতির Internet সংযোগ।
   - (d) Binary Grouping Protocol: বানানো নাম।

   **পরীক্ষার জন্য মনে রাখুন**

   - BGP চলে AS-গুলোর **মাঝে** (inter-domain)। RIP, OSPF চলে AS-এর **ভেতরে** (intra-domain)।
   - BGP হলো **path-vector** protocol: প্রতিটি route-এর সঙ্গে থাকে পার হয়ে আসা AS-গুলোর তালিকা।
   - BGP চলে **TCP port 179**-এ। এখনকার version BGP-4।
   - দুই AS-এর router-এর মাঝে eBGP, একই AS-এর router-দের মাঝে iBGP।

   </blockquote>
   </details>

2. **Which routing algorithm is associated with RIP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 787]*  
   (a) Link-state  
   (b) Distance-vector  
   (c) Path-vector  
   (d) Flooding only

   answer: b — Distance-vector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Distance-vector।** RIP router শুধু জানে কোন network কত দূরে আর কোন দিকে; এই পদ্ধতির নামই distance-vector।

   **আগে বেসিকটা বুঝি**

   - **RIP** (Routing Information Protocol) হলো router-দের পথের খবর দেওয়া-নেওয়ার একটি পুরোনো ও সরল নিয়ম।
   - **Distance** মানে কত দূর। RIP দূরত্ব মাপে **hop** দিয়ে, অর্থাৎ পথে কয়টি router পার হতে হয়।
   - **Vector** বলতে এখানে দিক: পরের কোন router-এর কাছে পাঠাতে হবে।

   রাস্তার মোড়ের সাইনবোর্ড যেমন বলে "ঢাকা 50 km, ডান দিকে", কিন্তু পুরো map দেখায় না। Distance-vector router-ও ঠিক এতটুকুই জানে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: RIP router নিজের পুরো table প্রতি 30 সেকেন্ডে পাশের router-দের পাঠায়।
   - ধাপ ২: ধরুন পাশের router বলল, "Network X আমার থেকে 2 hop।" তাহলে আমার থেকে X হলো 2 + 1 = 3 hop।
   - ধাপ ৩: অন্য পাশের router দিয়ে যদি আরও কম আসে, সেটি রাখি। সবচেয়ে ছোটটি বেছে নেওয়ার এই নিয়মের নাম **Bellman-Ford algorithm**।
   - ধাপ ৪: অর্থাৎ RIP চলে দূরত্ব আর দিক দিয়ে। তাই উত্তর distance-vector।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Link-state-এ প্রতিটি router পুরো network-এর map জানে। OSPF আর IS-IS এভাবে চলে।
   - (c) Path-vector-এ প্রতি route-এর সঙ্গে পার হওয়া AS-এর পুরো তালিকা থাকে। এটি BGP-র পদ্ধতি।
   - (d) Flooding মানে যে খবর পেলাম, তা বাকি সব দিকে ছড়িয়ে দেওয়া। OSPF নিজের link-এর খবর ছড়াতে এটি ব্যবহার করে। এটি RIP-এর algorithm নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Protocol | ধরন | Algorithm | Metric |
   |---|---|---|---|
   | RIP | distance-vector | Bellman-Ford | hop count |
   | OSPF | link-state | Dijkstra | cost |
   | EIGRP | advanced distance-vector | DUAL | bandwidth + delay |
   | BGP | path-vector | attribute দেখে বাছাই | AS-path সহ কয়েকটি |

   - RIP-এ সর্বোচ্চ 15 hop; 16 মানে পৌঁছানো যায় না।
   - RIP চলে UDP port 520-এ। RIPv2 update পাঠায় multicast `224.0.0.9`-এ।

   </blockquote>
   </details>

3. **Which routing protocol uses link-state information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 789]*  
   (a) RIP  
   (b) OSPF  
   (c) ARP  
   (d) DHCP

   answer: b — OSPF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) OSPF।** OSPF-এ প্রতিটি router নিজের link-গুলোর অবস্থা সবাইকে জানায়, তাই এটি link-state protocol।

   **আগে বেসিকটা বুঝি**

   - **Link** হলো দুটি router-এর মাঝের সংযোগ।
   - **Link-state** মানে সেই সংযোগের অবস্থা: চালু না বন্ধ, কার সঙ্গে যুক্ত, আর সেটি ব্যবহারের খরচ (**cost**) কত।
   - **OSPF** = Open Shortest Path First। এটি একটি প্রতিষ্ঠানের network-এর ভেতরে চলা routing protocol।

   ভাবুন, প্রতিটি এলাকার মানুষ নিজের সামনের রাস্তার খবর লিখে সবাইকে দিল। সব কাগজ জোড়া দিলে সবার হাতে একই পুরো map তৈরি হয়। Link-state পদ্ধতি ঠিক এমন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রতিটি OSPF router নিজের link-এর খবর একটি ছোট বার্তায় লেখে, যার নাম **LSA** (Link State Advertisement)।
   - ধাপ ২: LSA এলাকার সব router-এর কাছে ছড়িয়ে যায়। একে বলে flooding।
   - ধাপ ৩: সব LSA জমিয়ে প্রত্যেকে একই map পায়: **LSDB** (link-state database)।
   - ধাপ ৪: এই map-এর ওপর **Dijkstra** algorithm চালিয়ে সবচেয়ে কম cost-এর পথ বের হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) RIP routing protocol ঠিকই, কিন্তু distance-vector ধরনের। সে পুরো map জানে না, শুধু পাশের router-এর কথা শোনে।
   - (c) ARP কোনো পথ খোঁজে না; IP address থেকে MAC address বের করে।
   - (d) DHCP device-কে নিজে থেকে IP address দেয়; এটিও routing protocol নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Link-state protocol দুটি: **OSPF** আর **IS-IS**। দুটিই Dijkstra ব্যবহার করে।
   - OSPF-এর metric = cost। Cisco-তে ডিফল্ট cost = 100 Mbps ÷ link-এর bandwidth।
   - OSPF-এ **Area 0** হলো backbone; অন্য সব area এর সঙ্গে যুক্ত থাকে।
   - OSPF-এর multicast address: `224.0.0.5` (সব OSPF router), `224.0.0.6` (DR ও BDR)।
   - Administrative distance (Cisco): OSPF 110, RIP 120।

   </blockquote>
   </details>

4. **The outcome of Dijkstra’s calculation is used to populate the ______** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791], [NPU PreliAna 493]*  
   (a) Topology table  
   (b) Routing table  
   (c) Neighbor table  
   (d) Adjacency table

   answer: b — Routing table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Routing table।** Dijkstra হিসাব করে যে সেরা পথগুলো পায়, সেগুলোই routing table-এ লেখা হয়।

   **আগে বেসিকটা বুঝি**

   **Dijkstra's algorithm** একটি map-এ এক জায়গা থেকে বাকি সব জায়গার সবচেয়ে কম খরচের পথ বের করে। OSPF নামের routing protocol এটি ব্যবহার করে, আর তখন এর নাম হয় **SPF** (Shortest Path First)।

   একটি OSPF router তিনটি table রাখে:

   | Table | কী থাকে | সহজ কথায় |
   |---|---|---|
   | Neighbor table | সরাসরি যুক্ত OSPF router-দের তালিকা | আমার পাশে কারা আছে |
   | Topology table (LSDB) | এলাকার সব router আর link | পুরো map |
   | Routing table | প্রতি network-এর সেরা পথ | কোন দিকে পাঠাব |

   **এবার প্রশ্নটা সমাধান করি**

   "Populate" মানে table-টি তথ্য দিয়ে ভরা। প্রশ্ন হলো, হিসাবের **ফল** কোন table ভরে?

   ![Neighbor table ও topology table থেকে Dijkstra হিসাব, তার ফল routing table](images/computer-networks-ospf-three-tables-0451.svg)
   *বাম থেকে ডানে পড়ুন: নীলটি input, সবুজটি output।*

   - ধাপ ১: Hello packet দিয়ে পাশের router চিনে neighbor table ভরে।
   - ধাপ ২: অন্য router-দের পাঠানো LSA (link-এর খবর) জমে topology table, মানে map, তৈরি হয়।
   - ধাপ ৩: Router নিজেকে শুরুর জায়গা ধরে এই map-এ Dijkstra চালায়।
   - ধাপ ৪: পাওয়া সেরা পথগুলো বসে **routing table**-এ। Packet এলে router এই table-ই দেখে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Topology table হলো Dijkstra-র **input**, ফল নয়। সবচেয়ে বেশি ভুল হয় এখানেই।
   - (c) Neighbor table ভরে Hello packet, Dijkstra নয়।
   - (d) Adjacency table-ও পাশের router-দের তালিকা। এটিও SPF-এর ফল নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - SPF-এর input = LSDB (topology table), output = routing table।
   - একই area-র সব router-এর LSDB **একই**, কিন্তু routing table আলাদা; কারণ প্রত্যেকে নিজেকে শুরু ধরে হিসাব করে।
   - OSPF packet 5 রকম: Hello, DBD, LSR, LSU, LSAck।
   - Network বদলালে নতুন LSA আসে, আর SPF আবার চলে।

   </blockquote>
   </details>

5. **Which Routing Protocol Uses Hop Count as a Metric?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 467], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 823]*  
   (a) OSPF  
   (b) RIP  
   (c) BGP  
   (d) EIGRP

   answer: b — RIP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) RIP।** RIP শুধু গোনে পথে কয়টি router পার হতে হয়, আর সবচেয়ে কম সংখ্যার পথটি নেয়।

   **আগে বেসিকটা বুঝি**

   - এক জায়গায় যাওয়ার অনেক পথ থাকতে পারে। কোনটি ভালো, তা মাপার সংখ্যাকে বলে **metric**। Metric যত কম, পথ তত ভালো।
   - **Hop** মানে এক router থেকে পরের ধাপে যাওয়া। **Hop count** মানে পথে মোট কয়টি এমন ধাপ।
   - **Routing protocol** হলো router-দের পথের খবর দেওয়া-নেওয়ার নিয়ম। একেকটির metric একেক রকম।

   **এবার প্রশ্নটা সমাধান করি**

   A থেকে X-এ যাওয়ার দুটি পথ ধরি:

   ![A থেকে X-এ উপরের পথ 2 hop কিন্তু 10 Mbps, নিচের পথ 3 hop কিন্তু 100 Mbps; RIP উপরেরটি নেয়](images/computer-networks-rip-hop-count-path-0452.svg)
   *সবুজ পথটি RIP-এর পছন্দ, যদিও সেটি ধীর।*

   - ধাপ ১: উপরের পথ A, B, X: 2 hop।
   - ধাপ ২: নিচের পথ A, C, D, X: 3 hop।
   - ধাপ ৩: RIP-এর কাছে 2 < 3, তাই সে উপরের পথ নেয়। নিচের পথ 10 গুণ দ্রুত হলেও RIP সেটি দেখে না।

   Hop count-ই RIP-এর একমাত্র মাপ। এটি RIP-এর পরিচয়, আবার দুর্বলতাও।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) OSPF-এর metric হলো **cost**, যা link-এর bandwidth (গতি) থেকে আসে। সে নিচের দ্রুত পথটি নিত।
   - (c) BGP কয়েকটি attribute মিলিয়ে বাছে, যেমন local preference আর AS-path-এর দৈর্ঘ্য।
   - (d) EIGRP ডিফল্টে **bandwidth** আর **delay** মিলিয়ে metric বানায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - RIP = hop count, OSPF = cost, EIGRP = bandwidth + delay, BGP = attribute।
   - RIP-এ সর্বোচ্চ **15** hop; **16** মানে infinity, পৌঁছানো যায় না। তাই বড় network-এ RIP চলে না।
   - RIP প্রতি **30 সেকেন্ডে** পুরো table পাঠায়, UDP port **520**-এ।
   - RIP-এর algorithm Bellman-Ford।

   </blockquote>
   </details>

6. **Which of the following pairs is an example of intra-domain routing protocols?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914], [BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)]*  
   (a) ALOHA, RIP  
   (b) OSPF, RIP  
   (c) RIP, FTP  
   (d) BGP, SMTP

   answer: b — OSPF, RIP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) OSPF, RIP।** দুটিই একটি প্রতিষ্ঠানের নিজের network-এর ভেতরে পথ খুঁজে দেয়।

   **আগে বেসিকটা বুঝি**

   - **Routing protocol** হলো এমন নিয়ম, যা দিয়ে router-রা একে অন্যকে জানায় কোন network-এ কোন পথে যাওয়া যায়।
   - **Domain** বলতে এখানে একই কর্তৃপক্ষের অধীনে থাকা network, যেমন একটি ISP বা একটি বড় কোম্পানি। এর আরেক নাম **AS (autonomous system)**।
   - **Intra** মানে ভেতরে, **inter** মানে মাঝে।

   | | Intra-domain | Inter-domain |
   |---|---|---|
   | কোথায় চলে | একটি AS-এর ভেতরে | দুটি AS-এর মাঝে |
   | আরেক নাম | IGP (Interior Gateway Protocol) | EGP (Exterior Gateway Protocol) |
   | উদাহরণ | RIP, OSPF, IS-IS, EIGRP | BGP |

   **এবার প্রশ্নটা সমাধান করি**

   জোড়ার **দুটিই** intra-domain routing protocol হতে হবে। একটিও না মিললে জোড়াটি বাদ।

   - ধাপ ১: যেগুলো routing protocol-ই নয়, সেগুলো কাটি: ALOHA, FTP, SMTP। এতে (a), (c), (d) তিনটিই বাদ।
   - ধাপ ২: বাকি থাকে (b)। OSPF আর RIP দুটিই routing protocol, আর দুটিই AS-এর ভেতরে চলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) ALOHA ঠিক করে একটি ভাগাভাগির channel-এ কে কখন data পাঠাবে। এটি পথ খোঁজে না।
   - (c) RIP ঠিক আছে, কিন্তু FTP file পাঠানোর protocol।
   - (d) BGP routing protocol, কিন্তু সেটি **inter**-domain। আর SMTP email পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ভেতরে: RIP (distance-vector), OSPF ও IS-IS (link-state), EIGRP (Cisco)।
   - বাইরে: BGP (path-vector)।
   - প্রতিটি AS-এর একটি নিজস্ব নম্বর থাকে: **ASN**।
   - মনে রাখার সূত্র: **intra**net যেমন প্রতিষ্ঠানের ভেতরে, **intra**-domain-ও তেমনি ভেতরে।

   </blockquote>
   </details>

7. **Count-to-infinity problem occurs in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 56 (ET: N/A)]*  
   (ক) Distance vector routing  
   (খ) Shortest path first  
   (গ) Link state routing  
   (ঘ) Hierarchical routing

   answer: ক — Distance vector routing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) Distance vector routing।** এখানে router নিজে map দেখে না, পাশের router-এর কথা বিশ্বাস করে; তাই পুরোনো খবর ঘুরতে ঘুরতে দূরত্ব শুধু বাড়তেই থাকে।

   **আগে বেসিকটা বুঝি**

   **Distance vector routing**-এ প্রতিটি router পাশের router-দের জানায়, "ওই network আমার থেকে এত দূর।" শোনা router তার সঙ্গে নিজের দূরত্ব যোগ করে নেয়। RIP এভাবে চলে।

   সমস্যা হলো, পাশের router দূরত্ব বলে, কিন্তু কোন পথে যায় তা বলে না। এমনও হতে পারে, তার পথটি আপনার ভেতর দিয়েই গেছে।

   **এবার প্রশ্নটা সমাধান করি**

   তিনটি router এক লাইনে ধরি: **A, B, C**। পাশাপাশি প্রতিটি link-এর cost 1। তাই C-তে যেতে B-র লাগে 1, আর A-র লাগে 2 (B হয়ে)। এবার **B আর C-এর মাঝের link নষ্ট হলো**।

   | সময় | B ভাবে C কত দূর | A ভাবে C কত দূর | কী হলো |
   |---|---|---|---|
   | শুরুতে | 1 | 2 | সব ঠিক |
   | link নষ্ট | 3 | 2 | A বলল "আমার থেকে 2"; B ধরল 2 + 1 |
   | পরের update | 3 | 4 | B বলল 3; A ধরল 3 + 1 |
   | তার পরে | 5 | 4 | A বলল 4; B ধরল 4 + 1 |
   | চলতেই থাকে | 7, 9 ... | 6, 8 ... | infinity-র দিকে গোনা |

   - ধাপ ১: A-র "2" আসলে B হয়েই যাওয়ার পথ, যা আর নেই। B সেটা জানে না।
   - ধাপ ২: দুজন দুজনের পুরোনো খবরে ভর করে সংখ্যা বাড়াতে থাকে। এটাই **count-to-infinity**।
   - ধাপ ৩: এ সময় C-র packet A আর B-র মাঝে ঘুরতে থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) Shortest path first হলো OSPF-এর পদ্ধতি। প্রতি router-এর কাছে পুরো map থাকে, তাই link নষ্ট হলে সে নিজেই নতুন করে হিসাব করে।
   - (গ) Link state routing-ও একই কথা: SPF এর ওপরই চলে।
   - (ঘ) Hierarchical routing বড় network-কে ছোট এলাকায় ভাগ করে table ছোট রাখে। এই সমস্যার উৎস এটি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - RIP-এ **16 = infinity**। তাই গোনা 16-তে গিয়ে থামে।
   - সমাধান: split horizon, poison reverse, route poisoning, hold-down timer, triggered update।
   - Split horizon দুই router-এর চক্র ঠেকায়, তিন বা বেশি router-এর চক্রে যথেষ্ট নয়।
   - ভালো খবর দ্রুত ছড়ায়, খারাপ খবর ধীরে: distance vector-এর পরিচিত দুর্বলতা।

   </blockquote>
   </details>

8. **Which of following statements is connected with managed switch?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 48 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) It can configure each port differently and make VLAN  
   (খ) It can manage traffic like a router  
   (গ) It can ensure transport layer security  
   (ঘ) None of the above

   answer: ক — It can configure each port differently and make VLAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ক) It can configure each port differently and make VLAN।** Managed switch-এ admin ঢুকে প্রতিটি port আলাদা করে সাজাতে পারেন, আর port-গুলোকে VLAN-এ ভাগ করতে পারেন।

   **আগে বেসিকটা বুঝি**

   - **Switch** হলো সেই যন্ত্র, যেখানে একই office-এর computer-গুলোর cable লাগে। এটি MAC address (network card-এর নম্বর) দেখে data ঠিক computer-এ পাঠায়।
   - **Port** হলো switch-এর গায়ের সেই ঘর, যেখানে cable ঢোকে।
   - **VLAN** (Virtual LAN) মানে একটি switch-কে software দিয়ে কয়েকটি আলাদা network-এ ভাগ করা, যেন আলাদা আলাদা switch।

   Switch দুই রকম:

   | | Unmanaged | Managed |
   |---|---|---|
   | ব্যবহার | cable লাগালেই চলে | login করে সাজানো যায় |
   | প্রতি port-এর setting | বদলানো যায় না | আলাদা করে দেওয়া যায় |
   | VLAN | নেই | আছে |
   | নজরদারি (SNMP) | নেই | আছে |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Managed" মানে যাকে নিয়ন্ত্রণ করা যায়। তাই বাক্যটি নিয়ন্ত্রণ নিয়ে হওয়ার কথা।
   - ধাপ ২: উদাহরণ: port 1 থেকে 8 Accounts-এর VLAN, 9 থেকে 16 HR-এর VLAN। একই switch-এ থেকেও এক বিভাগের broadcast আরেক বিভাগে যায় না।
   - ধাপ ৩: প্রতি port আলাদা সাজানো আর VLAN বানানো, দুটিই (ক)-তে আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (খ) আলাদা network-এর মধ্যে IP address দেখে পথ ঠিক করা router-এর কাজ। সাধারণ managed switch তা করে না; layer-3 switch পারে।
   - (গ) Transport layer security (TLS) কাজ করে দুই প্রান্তের program-এর মধ্যে, যেমন browser আর web server। Switch এটি দেয় না।
   - (ঘ) (ক) ঠিক, তাই "None of the above" হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - প্রতিটি VLAN একটি আলাদা **broadcast domain**।
   - দুই VLAN-এর মধ্যে data যেতে router বা layer-3 switch লাগে।
   - Managed switch-এ আরও থাকে QoS (জরুরি traffic আগে পাঠানো), port mirroring ও port security।
   - এক cable-এ কয়েকটি VLAN-এর data নেওয়াকে **trunking** বলে; এর standard **802.1Q**।
   - **Smart switch** মাঝামাঝি: web page দিয়ে কিছু setting করা যায়।

   </blockquote>
   </details>

9. **Which of the following pairs is an example of routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) ALOHA, SMTP  
   (খ) BGP, RIP  
   (গ) OSPF, FTP  
   (ঘ) FTP, SMTP

   answer: খ — BGP, RIP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (খ) BGP, RIP।** এই জোড়ার দুটিই router-দের পথ জানায়; বাকি প্রতিটি জোড়ায় অন্তত একটি অন্য কাজের protocol ঢুকে আছে।

   **আগে বেসিকটা বুঝি**

   **Protocol** মানে যোগাযোগের নিয়ম। Network-এ অনেক কাজ, তাই অনেক রকম protocol। **Routing protocol**-এর কাজ একটিই: router-রা নিজেদের মধ্যে খবর দেওয়া-নেওয়া করে ঠিক করে, কোন network-এ কোন পথে packet যাবে।

   প্রশ্নের প্রতিটি নাম চিনে নিই:

   | নাম | কাজ | Routing protocol? |
   |---|---|---|
   | BGP | আলাদা আলাদা AS (যেমন দুই ISP)-এর মাঝে পথ জানানো | হ্যাঁ |
   | RIP | এক প্রতিষ্ঠানের ভেতরে পথ জানানো | হ্যাঁ |
   | OSPF | এক প্রতিষ্ঠানের ভেতরে পথ জানানো | হ্যাঁ |
   | ALOHA | ভাগাভাগির channel-এ কে কখন পাঠাবে | না |
   | FTP | file পাঠানো ও আনা | না |
   | SMTP | email পাঠানো | না |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: জোড়ার দুটিতেই "হ্যাঁ" থাকতে হবে।
   - ধাপ ২: Table থেকে "হ্যাঁ" শুধু BGP, RIP আর OSPF।
   - ধাপ ৩: দুটিই এই তালিকার, এমন জোড়া একটিই: **BGP, RIP**। একটি বাইরে চলে, একটি ভেতরে, কিন্তু প্রশ্ন শুধু "routing protocol" চেয়েছে, তাই অসুবিধা নেই।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) ALOHA আর SMTP, কোনোটিই পথ খোঁজে না।
   - (গ) OSPF ঠিক, কিন্তু FTP file-এর protocol। অর্ধেক ঠিক দেখে দাগাবেন না।
   - (ঘ) FTP আর SMTP দুটিই application layer-এর, মানে ব্যবহারকারীর program-এর protocol।

   **পরীক্ষার জন্য মনে রাখুন**

   - Routing protocol: RIP, OSPF, IS-IS, IGRP, EIGRP, BGP।
   - **Routing** protocol পথ ঠিক করে; **routed** protocol (যেমন IP) সেই পথে data বয়ে নেয়।
   - ARP, DHCP, DNS, HTTP routing protocol নয়।
   - প্রশ্নে "intra-domain" থাকলে BGP বাদ যাবে; উত্তর হবে OSPF, RIP-এর মতো জোড়া।

   </blockquote>
   </details>

10. **In a comparatively small organization if you want data forwarding among departments based on IP address which one of the following will be a better bet for networking?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 115 (ET: N/A)]*  
   a) Using Layer-3 routers  
   b) Using Layer-3 switches  
   c) Using Unmanaged switches  
   d) Combining a and b

   answer: b — Using Layer-3 switches  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Using Layer-3 switches।** এটি switch-এর মতো অনেক computer জোড়ে, আবার IP address দেখে এক বিভাগ থেকে আরেক বিভাগে data-ও পাঠায়।

   **আগে বেসিকটা বুঝি**

   - **Layer 2** হলো MAC address (network card-এর নম্বর)-এর স্তর। সাধারণ switch এখানে কাজ করে, একই network-এর ভেতরে।
   - **Layer 3** হলো IP address-এর স্তর। এক network থেকে আরেক network-এ data নিতে এটি লাগে।
   - Office-এ সাধারণত প্রতি বিভাগকে আলাদা **VLAN**-এ রাখা হয়, মানে software দিয়ে বানানো আলাদা network। প্রতিটির IP-র ভাগও আলাদা।

   তাই এক বিভাগের data আরেক বিভাগে নিতে layer 3-এর যন্ত্র চাই।

   **এবার প্রশ্নটা সমাধান করি**

   ![Layer-3 switch Accounts-এর VLAN 10 ও HR-এর VLAN 20 জুড়েছে এবং IP দেখে দুই VLAN-এর মধ্যে data পাঠায়](images/computer-networks-layer3-switch-departments-0457.svg)
   *একটি যন্ত্রই দুটি কাজ করছে: PC জোড়া আর দুই VLAN-এর মাঝে পথ দেখানো।*

   - ধাপ ১: শর্ত "based on IP address", তাই layer 3 লাগবে। Unmanaged switch বাদ।
   - ধাপ ২: শর্ত "among departments", অর্থাৎ office-এর ভেতরে। এই কাজ layer-3 switch করে বিশেষ hardware chip (**ASIC**) দিয়ে, তাই খুব দ্রুত। এতে port-ও অনেক।
   - ধাপ ৩: শর্ত "small organization", তাই একটি যন্ত্রেই কাজ সারা ভালো। উত্তর **layer-3 switch**।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Router-ও IP দেখে পাঠায়, কিন্তু port কম, আর ভেতরের বেশি traffic-এ সাধারণত ধীর। Router-এর আসল জায়গা Internet-এ বের হওয়ার মুখে।
   - c) Unmanaged switch IP address বোঝে না, VLAN-ও বানাতে পারে না।
   - d) দুটি একসঙ্গে নিলে খরচ বাড়ে। প্রশ্ন শুধু বিভাগগুলোর মধ্যে data পাঠানোর কথা বলেছে, তাই একটিই যথেষ্ট।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Router | Layer-3 switch |
   |---|---|---|
   | সেরা ব্যবহার | Internet বা WAN-এর মুখে | LAN-এর ভেতরে VLAN-এর মাঝে |
   | Port | কম | অনেক |
   | Packet পাঠায় | প্রচলিতভাবে software-এ | hardware-এ (ASIC) |
   | NAT, VPN | থাকে | সাধারণত থাকে না |

   - VLAN-এর মাঝে data পাঠানোকে **inter-VLAN routing** বলে।
   - আরেকটি উপায় **router-on-a-stick**: একটি router, একটি trunk cable। ছোট traffic-এ চলে, বেশি হলে ওই এক cable-এই ভিড় হয়।

   </blockquote>
   </details>

11. **Distance vector routing algorithm is a dynamic routing algorithm. The routing tables in distance vector routing algorithm are updated ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. automatically  
   b. by server  
   c. with back up database  
   d. by exchanging information with neighbor nodes

   answer: d — by exchanging information with neighbor nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) by exchanging information with neighbor nodes।** প্রতিটি router পাশের router-দের table শুনে নিজের table ঠিক করে নেয়।

   **আগে বেসিকটা বুঝি**

   - **Routing table** হলো router-এর খাতা: কোন network কত দূরে, আর কোন দিকে পাঠাতে হবে।
   - **Dynamic routing** মানে এই খাতা মানুষ হাতে লেখে না; অবস্থা বদলালে router-রা নিজেরাই বদলায়।
   - **Distance vector** হলো একটি router-এর "দূরত্বের তালিকা": প্রতিটি গন্তব্য তার থেকে কত দূর।
   - **Neighbor node** মানে সরাসরি cable বা link দিয়ে যুক্ত পাশের router।

   **এবার প্রশ্নটা সমাধান করি**

   তিনটি router X, Y, Z ধরি। X-Y = 1, Y-Z = 2, X-Z = 5।

   ![Router X, Y, Z: সরাসরি X থেকে Z 5, কিন্তু Y হয়ে 1 + 2 = 3](images/computer-networks-distance-vector-neighbor-update-0458.svg)
   *সবুজ পথটি X জানল Y-এর পাঠানো খবর থেকে।*

   - ধাপ ১: শুরুতে X শুধু নিজের link জানে: Z পর্যন্ত 5।
   - ধাপ ২: পাশের router Y তার তালিকা পাঠায়: "আমার থেকে Z = 2।"
   - ধাপ ৩: X হিসাব করে: Y পর্যন্ত 1, তারপর 2, মোট 3। এটি 5-এর চেয়ে কম।
   - ধাপ ৪: X নিজের table বদলে লেখে: Z = 3, Y হয়ে।

   Table বদলাল পাশের router-এর খবরে। সূত্রে লিখলে এটি **Bellman-Ford**:

   $$D_x(z) = \min(5,\ 1 + 2) = 3$$

   **বাকি অপশনগুলো কেন ভুল**

   - a. "Automatically" ভুল কথা নয়, কিন্তু **কীভাবে** হয় তা বলে না। d সেই উপায়টিই বলে, তাই d-ই সবচেয়ে ঠিক।
   - b. কোনো কেন্দ্রীয় server নেই; প্রতিটি router নিজের হিসাব নিজে করে।
   - c. Backup database-এর সঙ্গে routing table update-এর সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Distance vector | Link state |
   |---|---|---|
   | কাকে খবর দেয় | শুধু পাশের router-কে | এলাকার সব router-কে |
   | কী খবর দেয় | পুরো table | শুধু নিজের link-এর অবস্থা |
   | Algorithm | Bellman-Ford | Dijkstra |
   | উদাহরণ | RIP, IGRP | OSPF, IS-IS |

   - RIP প্রতি 30 সেকেন্ডে table পাঠায়।
   - সব table স্থির হয়ে গেলে তাকে **convergence** বলে।
   - Distance vector-এর দুর্বলতা: count-to-infinity।

   </blockquote>
   </details>

12. **কোন Routing Protocol এ Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 123]*  
   A) ARP  
   B) OSPF  
   C) RIP  
   D) IGRP

   answer: B — OSPF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (B) OSPF।** নামেই উত্তর আছে: OSPF-এর "Shortest Path First" হলো Dijkstra algorithm-এরই আরেক নাম।

   **আগে বেসিকটা বুঝি**

   - **Algorithm** মানে ধাপে ধাপে কাজ করার নিয়ম।
   - **Dijkstra algorithm** একটি map-এ এক জায়গা থেকে বাকি সব জায়গার সবচেয়ে কম খরচের পথ বের করে। এর জন্য **পুরো map** হাতে থাকা দরকার।
   - **Routing protocol** ঠিক করে router-রা কীভাবে পথের খবর নেবে ও দেবে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Dijkstra চালাতে পুরো map লাগে। কোন protocol-এ router-এর কাছে পুরো map থাকে? **Link-state** protocol-এ।
   - ধাপ ২: OSPF link-state protocol। সব router নিজের link-এর খবর সবাইকে দেয়, তাই সবার কাছে map তৈরি হয়।

   একটি ছোট map-এ Dijkstra চালাই: A-B = 1, A-C = 4, B-C = 2। শুরু A থেকে।

   | ধাপ | চূড়ান্ত হলো | B পর্যন্ত | C পর্যন্ত |
   |---|---|---|---|
   | ১ | A | 1 | 4 |
   | ২ | B (সবচেয়ে কাছে) | 1 | 1 + 2 = 3 |
   | ৩ | C | 1 | 3 |

   প্রতি ধাপে সবচেয়ে কাছের বাকি জায়গাটি চূড়ান্ত হয়, তারপর তার ভেতর দিয়ে অন্যদের পথ ছোট হয় কি না দেখা হয়। এখানে C-তে সরাসরি 4, কিন্তু B হয়ে 3।

   **বাকি অপশনগুলো কেন ভুল**

   - A) ARP routing protocol নয়; IP address থেকে MAC address বের করে।
   - C) RIP distance-vector protocol; এর algorithm **Bellman-Ford**।
   - D) IGRP Cisco-র পুরোনো distance-vector protocol। এটিও Dijkstra ব্যবহার করে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Dijkstra (SPF): OSPF, IS-IS।
   - Bellman-Ford: RIP। DUAL: EIGRP।
   - Path-vector: BGP।
   - Negative খরচের পথ থাকলে Dijkstra ভুল করতে পারে; Bellman-Ford পারে সামলাতে।
   - OSPF-এ খরচের নাম **cost**, RIP-এ **hop count**।

   </blockquote>
   </details>

13. **Routing is clearly the major issue for:** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Transport layer  
   (b) Network layer  
   (c) Data-link layer  
   (d) Physical layer

   answer: b — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Network layer।** Packet কোন পথে গন্তব্যে যাবে, সেটা ঠিক করাই এই layer-এর প্রধান কাজ।

   **আগে বেসিকটা বুঝি**

   - **Routing** মানে পথ বাছা: এক network থেকে দূরের আরেক network-এ যেতে কোন কোন router পার হতে হবে।
   - **Layer** মানে কাজের ভাগ। Network-এর বড় কাজটি OSI model-এ 7টি layer-এ ভাগ করা, প্রতিটির দায়িত্ব আলাদা।

   ঢাকা থেকে চট্টগ্রামে parcel পাঠানোর সঙ্গে মিলিয়ে দেখুন:

   | Layer | কাজ | Parcel-এর বেলায় |
   |---|---|---|
   | Transport (4) | ঠিক program-এর হাতে দেওয়া | বাড়িতে ঠিক মানুষটির হাতে দেওয়া |
   | **Network (3)** | **পথ বাছা, IP address** | **কোন শহর হয়ে যাবে** |
   | Data-link (2) | এক node থেকে পাশের node-এ | এক depot থেকে পরের depot-এ নেওয়া |
   | Physical (1) | bit-কে signal করে পাঠানো | রাস্তা আর গাড়ি |

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: পথ বাছতে এমন ঠিকানা লাগে, যা দেখে বোঝা যায় গন্তব্য কোন network-এ। সেটি **IP address**।
   - ধাপ ২: IP address নিয়ে কাজ করে network layer।
   - ধাপ ৩: Router এই layer-এর যন্ত্র: packet-এর IP address দেখে, routing table মেলায়, পরের router-এ পাঠায়। তাই উত্তর network layer।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Transport layer port number দেখে ঠিক program-এ data দেয়, হারানো data আবার পাঠায় (TCP)। পথ বাছে না।
   - (c) Data-link layer MAC address দিয়ে শুধু পাশের node পর্যন্ত পৌঁছে দেয়।
   - (d) Physical layer 0 আর 1-কে cable বা বাতাসের signal বানায়। ঠিকানা বোঝে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Network layer: routing, logical (IP) address, একক **packet**, যন্ত্র **router**।
   - Data-link layer: MAC address, একক **frame**, যন্ত্র switch ও bridge।
   - Transport layer: port number, একক **segment**।
   - **Routing** = পথের table তৈরি করা; **forwarding** = table দেখে packet এগিয়ে দেওয়া।

   </blockquote>
   </details>

14. **Which of the following is the metric used for OSPF?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. Latency  
   b. Cost  
   c. Bandwidth  
   d. Next hop

   answer: b — Cost  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Cost।** OSPF প্রতিটি link-এর একটি খরচ ধরে, আর যে পথের মোট খরচ সবচেয়ে কম সেটি নেয়।

   **আগে বেসিকটা বুঝি**

   - **OSPF** (Open Shortest Path First) হলো এক প্রতিষ্ঠানের network-এর ভেতরে পথ খোঁজার protocol।
   - **Metric** হলো পথ তুলনা করার মাপকাঠি। যার metric কম, সে পথ ভালো।
   - **Bandwidth** হলো link কত দ্রুত data নিতে পারে, যেমন 100 Mbps।

   OSPF-এর metric-এর নাম **cost**। দ্রুত link-এর cost কম, ধীর link-এর cost বেশি। Cisco router-এ ডিফল্ট হিসাব:

   $$\text{Cost} = \frac{100\ \text{Mbps}}{\text{link-এর bandwidth}}$$

   **এবার প্রশ্নটা সমাধান করি**

   ![A থেকে X-এ উপরের পথের cost 10 + 10 = 20, নিচের পথের cost 1 + 1 + 1 = 3; OSPF নিচেরটি নেয়](images/computer-networks-ospf-cost-path-0461.svg)
   *নিচের পথে router বেশি, তবু OSPF সেটিই নেয়, কারণ মোট cost কম।*

   - ধাপ ১: 10 Mbps link-এর cost = 100 ÷ 10 = 10। 100 Mbps link-এর cost = 100 ÷ 100 = 1।
   - ধাপ ২: উপরের পথ: 10 + 10 = 20।
   - ধাপ ৩: নিচের পথ: 1 + 1 + 1 = 3।
   - ধাপ ৪: 3 < 20, তাই নিচের পথ। তুলনা হলো **cost** দিয়ে, এটিই metric।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Latency মানে পৌঁছাতে কত দেরি। EIGRP delay হিসাবে নেয়, OSPF নয়।
   - c. Bandwidth থেকে cost **বের করা হয়**, কিন্তু OSPF তুলনা করে cost। এখানেই বেশি ভুল হয়।
   - d. Next hop হলো পরের router, মানে হিসাবের ফল। এটি মাপকাঠি নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - RIP = hop count, OSPF = cost, EIGRP = bandwidth + delay।
   - Cost 1-এর নিচে নামে না। তাই ডিফল্টে 100 Mbps আর 1 Gbps, দুটিরই cost 1। ঠিক করতে reference bandwidth বাড়াতে হয়।
   - পথের মোট cost = পথের সব link-এর cost-এর যোগফল।
   - Admin চাইলে link-এর cost হাতেও বসাতে পারেন।

   </blockquote>
   </details>

15. **Which of the following describes a routing table that needs to be maintained manually?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. Hop count based  
   b. Link state  
   c. Static  
   d. Dynamic

   answer: c — Static  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) Static।** Static routing-এ admin নিজের হাতে পথ লিখে দেন, আর বদলাতে হলেও নিজেই বদলান।

   **আগে বেসিকটা বুঝি**

   **Routing table** হলো router-এর খাতা। এতে লেখা থাকে, "অমুক network-এ যেতে হলে অমুক দিকে পাঠাও।" এই খাতা দুভাবে ভরা যায়:

   - **Static:** মানুষ হাতে লেখে। Static মানে স্থির, নিজে নিজে বদলায় না।
   - **Dynamic:** router-রা RIP বা OSPF-এর মতো protocol দিয়ে একে অন্যের খবর নিয়ে নিজেরাই লেখে ও বদলায়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি static route দেখতে এমন:

   ```
   ip route 10.2.0.0 255.255.0.0 192.168.1.2
   ```

   - ধাপ ১: মানে, `10.2.0.0` network-এর packet এলে `192.168.1.2` router-কে দাও।
   - ধাপ ২: ধরুন ওই router বন্ধ হয়ে গেল। Static route নিজে অন্য পথ খুঁজবে না; admin এসে ঠিক না করা পর্যন্ত packet হারাতে পারে।
   - ধাপ ৩: প্রশ্নের "maintained manually" ঠিক এই কথাই বলছে। উত্তর **Static**।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Hop count হলো পথ মাপার উপায় (কয়টি router পার হতে হয়)। RIP এটি ব্যবহার করে, আর RIP নিজে নিজেই table বদলায়।
   - b. Link state হলো OSPF-এর মতো dynamic routing-এর একটি ধরন।
   - d. Dynamic ঠিক উল্টো: table নিজে নিজে update হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Static | Dynamic |
   |---|---|---|
   | কে লেখে | admin | routing protocol |
   | Link নষ্ট হলে | নিজে বদলায় না | নতুন পথ খোঁজে |
   | বাড়তি bandwidth ও CPU | লাগে না | কিছু লাগে |
   | কোথায় ভালো | ছোট network | বড়, বদলাতে থাকা network |

   - **Default route** `0.0.0.0/0`: অন্য কোনো route না মিললে এই পথ। এটি static route হিসেবে লেখা যায়।
   - Cisco-তে administrative distance (কম হলে বেশি বিশ্বস্ত): connected 0, static 1, OSPF 110, RIP 120।

   </blockquote>
   </details>

16. **How the router makes decisions for SQL server database logs?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Call router  
   b. Response Router  
   c. Automatic Router  
   d. Static Router

   answer: a — Call router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Call router।** প্রশ্নটি Cisco-র call centre system নিয়ে, যেখানে Call Router সিদ্ধান্ত নেয় আর সেই সিদ্ধান্ত SQL Server database-এ জমা হয়।

   **আগে বেসিকটা বুঝি**

   এখানে "router" মানে Internet-এর packet পাঠানো যন্ত্র নয়। ব্যাংক বা mobile company-র call centre-এ হাজার হাজার call আসে। কোন call কোন কর্মীর (agent) কাছে যাবে, তা একটি software ঠিক করে। Cisco-র এমন একটি system-এর নাম **ICM** (এখন Unified Contact Center Enterprise-এর অংশ)। এর মূল দুটি ভাগ:

   - **Call Router:** মাথা। Call এলে নিয়ম (routing script) চালিয়ে ঠিক করে call কোথায় যাবে।
   - **Logger:** খাতা। সিদ্ধান্ত আর setting-এর তথ্য **SQL Server** database-এ জমা রাখে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: একজন গ্রাহক call করলেন।
   - ধাপ ২: **Call Router** script চালিয়ে ঠিক করল, call যাবে loan বিভাগে।
   - ধাপ ৩: এই সিদ্ধান্তের বিবরণ গেল Logger-এর SQL Server database-এ।

   প্রশ্নের "router makes decisions" আর "SQL server database logs", দুটি কথাই এই ছবির সঙ্গে মেলে। তাই উত্তর Call router।

   প্রশ্নের ভাষা অস্পষ্ট ("how" দিয়ে জিজ্ঞেস করে অপশনে যন্ত্রের নাম দেওয়া)। তাই পুরো বাক্য না মিলিয়ে "call router আর SQL Server" জোড়াটি মনে রাখুন।

   **বাকি অপশনগুলো কেন ভুল**

   - b. Response Router নামে এই system-এ কোনো অংশ নেই।
   - c. Automatic Router-ও কোনো অংশের নাম নয়।
   - d. Static router বলতে বোঝায় হাতে লেখা পথ ব্যবহার করা সাধারণ network router। SQL Server log-এর সঙ্গে এর সম্পর্ক নেই।

   **পরীক্ষার জন্য মনে রাখুন**

   - Call Router = সিদ্ধান্ত নেয়; Logger = database-এ রাখে।
   - Call Router-এর নিজের database নেই; তার জোড়ার Logger-এ তথ্য জমা হয়।
   - দুটিই জোড়ায় জোড়ায় থাকে (side A ও side B), যাতে একটি নষ্ট হলেও অন্যটি চলে।

   </blockquote>
   </details>

17. **Which of the following routing protocols uses As-path as one of the methods to build the routing table?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. OSPF  
   b. ISIS  
   c. BGP  
   d. EIGRP

   answer: c — BGP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) BGP।** BGP-র প্রতিটি route-এর সঙ্গে একটি তালিকা থাকে, route-টি কোন কোন AS পার হয়ে এসেছে; সেই তালিকাই AS-path।

   **আগে বেসিকটা বুঝি**

   - **AS** (autonomous system) হলো এক প্রতিষ্ঠানের অধীনে থাকা network-এর দল, যেমন একটি ISP। প্রতিটি AS-এর একটি নম্বর থাকে।
   - **BGP** হলো AS-গুলোর মাঝে পথের খবর দেওয়া-নেওয়ার protocol।
   - **AS-path** হলো পাসপোর্টের সিলের মতো: যে যে দেশ পার হলেন, একটি করে সিল পড়ল।

   **এবার প্রশ্নটা সমাধান করি**

   ![AS 100 থেকে route বের হয়ে AS 200, 300, 400-এ যেতে যেতে AS-path 100, 200 100, 300 200 100 হয়](images/computer-networks-bgp-as-path-0464.svg)
   *কমলা সংখ্যাগুলো দেখুন: প্রতি ধাপে সামনে একটি করে নম্বর যোগ হচ্ছে।*

   - ধাপ ১: AS 100 জানায়, "Network N আমার কাছে।" AS-path = 100।
   - ধাপ ২: AS 200 খবরটি এগিয়ে দেওয়ার সময় নিজের নম্বর যোগ করে: 200 100।
   - ধাপ ৩: AS 400 পায় 300 200 100, অর্থাৎ N তিনটি AS দূরে।

   এই তালিকা দিয়ে BGP দুটি কাজ করে:

   - **পথ বাছা:** অন্য শর্ত সমান হলে ছোট AS-path ভালো।
   - **Loop ঠেকানো:** তালিকায় নিজের নম্বর দেখলে route-টি ফেলে দেয়, কারণ খবর ঘুরে আবার তার কাছেই এসেছে।

   **বাকি অপশনগুলো কেন ভুল**

   - a. OSPF এক AS-এর ভেতরে চলে; link-এর cost দেখে।
   - b. IS-IS-ও ভেতরের link-state protocol; cost ধরনের metric ব্যবহার করে।
   - d. EIGRP Cisco-র ভেতরের protocol; bandwidth আর delay দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - AS-path দেখলেই **BGP**, আর ধরন **path-vector**।
   - BGP চলে TCP port 179-এ।
   - Cisco-তে BGP বাছাইয়ের ক্রম (প্রথম কয়টি): বেশি **weight**, বেশি **local preference**, নিজের তৈরি route, তারপর ছোট **AS-path**।
   - Weight শুধু একটি router-এ খাটে; local preference পুরো AS-এ।

   </blockquote>
   </details>

18. **What is route poisoning?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) It sends back the protocol received from a router as a poison pill, which stops the regular updates.  
   B) It is information received from a router that can’t be sent back to the originating router.  
   C) It prevents regular update messages from reinstalling a route that has just come up.  
   D) It describes when a router sets the metric for a downed link to infinity.

   answer: D — It describes when a router sets the metric for a downed link to infinity.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (D) It describes when a router sets the metric for a downed link to infinity।** নষ্ট পথটিকে "অসীম দূরে" বলে সবাইকে জানিয়ে দেওয়াই route poisoning।

   **আগে বেসিকটা বুঝি**

   - **Route** = কোনো network-এ যাওয়ার পথ। **Metric** = পথটি কত দূর, তার সংখ্যা।
   - **Downed link** = যে সংযোগ বন্ধ বা নষ্ট হয়ে গেছে।
   - **Infinity** = এত বড় সংখ্যা, যার মানে "পৌঁছানো যায় না"। RIP-এ সর্বোচ্চ 15 hop চলে, তাই **16** হলো infinity।

   সমস্যা কোথায়? Link নষ্ট হলে router চুপ করে থাকলে পাশের router-রা পুরোনো পথটিকে কিছুক্ষণ ঠিক ভাবে, আর ভুল খবর ছড়ায়। তাতে packet ঘুরতে থাকে (**routing loop**)।

   **এবার প্রশ্নটা সমাধান করি**

   ![Network N-এর link নষ্ট হলে router A, B-কে এবং B, C-কে জানায় N = 16](images/computer-networks-route-poisoning-0465.svg)
   *চুপ না থেকে A সঙ্গে সঙ্গে জানাচ্ছে N = 16।*

   - ধাপ ১: A-র সঙ্গে network N-এর link নষ্ট হলো।
   - ধাপ ২: A পথটি মুছে চুপ না থেকে খবর পাঠায়: "N-এর metric 16।"
   - ধাপ ৩: B আর C বোঝে, এই পথ মৃত। কেউ আর ব্যবহার করে না।

   পথটিতে যেন "বিষ" মেশানো হলো, যাতে কেউ না ছোঁয়। তাই নাম poisoning।

   **বাকি অপশনগুলো কেন ভুল**

   - A) "Poison pill" শুনতে মিললেও ভুল: route poisoning নিয়মিত update বন্ধ করে না।
   - B) যে router থেকে খবর এসেছে তাকেই সেই খবর ফেরত না দেওয়া, এটি **split horizon**।
   - C) নিয়মিত update দিয়ে route আবার বসানো আটকানো হলো **hold-down timer**-এর কাজ। (সেটি সদ্য **নষ্ট** হওয়া route-এর জন্য; অপশনে ছাপা আছে "just come up"।)

   **পরীক্ষার জন্য মনে রাখুন**

   | কৌশল | এক কথায় |
   |---|---|
   | Route poisoning | নষ্ট route-এর metric = infinity |
   | Split horizon | যার থেকে শেখা, তাকে ফেরত বলা নয় |
   | Poison reverse | ফেরত বলা, কিন্তু infinity দিয়ে |
   | Hold-down timer | কিছুক্ষণ ওই route-এর নতুন খবর না মানা |
   | Triggered update | বদল হলেই সঙ্গে সঙ্গে জানানো |

   - সবগুলোই distance-vector protocol-এর (যেমন RIP) loop আর count-to-infinity ঠেকাতে।

   </blockquote>
   </details>

19. **What is the split horizon?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) Information about a route should not be sent back in the direction from which the original update came  
   B) It splits the traffic when you have a large bus (horizon) physical network  
   C) It prevents regular update messages from reinstalling a route that has gone down.  
   D) It holds the regular updates from broadcasting to a downed link.

   answer: A — Information about a route should not be sent back in the direction from which the original update came  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) Information about a route should not be sent back in the direction from which the original update came।** যার কাছ থেকে পথের খবর শিখেছেন, তাকে সেই খবর আবার শোনাবেন না।

   **আগে বেসিকটা বুঝি**

   RIP-এর মতো **distance-vector** protocol-এ router পুরো map দেখে না। পাশের router যা বলে, তা-ই বিশ্বাস করে। খবরটি হয় এমন: "Network X আমার থেকে এত hop দূরে।" **Hop** মানে পথে একটি করে ধাপ।

   বিপদ হলো, নিজের বলা কথাই অন্যের মুখে ঘুরে ফিরে এলে router সেটিকে নতুন পথ ভেবে বসতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   ![A, B-কে জানায় X 1 hop দূরে; B একই খবর A-কে ফেরত দিতে পারে না](images/computer-networks-split-horizon-0466.svg)
   *লাল কাটা তীরটিই split horizon: ওই দিকে ফেরত খবর বন্ধ।*

   নিয়মটি **না থাকলে** কী হতো:

   - ধাপ ১: A বলল, "X আমার থেকে 1 hop।" B লিখল: X = 2 hop, A হয়ে।
   - ধাপ ২: A আর X-এর link নষ্ট হলো।
   - ধাপ ৩: B তখনও বলছে, "X আমার থেকে 2 hop।" A ভাবল, B-র অন্য পথ আছে! লিখল X = 3, B হয়ে।
   - ধাপ ৪: B এবার লিখল 4, A লিখল 5, এভাবে বাড়তেই থাকে। এটাই **count-to-infinity**।

   Split horizon থাকলে ধাপ ৩-এর খবরটি B পাঠাতেই পারে না, কারণ সে এটি A-র কাছ থেকে শিখেছে। গোলমাল শুরুই হয় না।

   **বাকি অপশনগুলো কেন ভুল**

   - B) Bus network বা traffic ভাগ করার সঙ্গে সম্পর্ক নেই। "Split" শব্দ দেখে এই ভুল হয়।
   - C) নষ্ট route-কে নিয়মিত update দিয়ে আবার বসতে না দেওয়া হলো **hold-down timer**।
   - D) নষ্ট link-এ update পাঠানো আটকে রাখা split horizon-এর সংজ্ঞা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Split horizon = শেখা দিকে ফেরত বলা নিষেধ।
   - **Poison reverse** = ফেরত বলা যায়, তবে metric infinity (RIP-এ 16) দিয়ে।
   - **Route poisoning** = নষ্ট route-কে infinity বলে জানানো।
   - দুই router-এর loop ঠেকায়; তিন বা বেশি router-এর loop সব সময় ঠেকাতে পারে না।

   </blockquote>
   </details>

## Error Detection & Correction (5)

1. **ECC is used for error detection and correction in memory. When n + 2 redundant bits are required for a data bus having a width of $2^n$ bits, what is the number of redundant bits required for a data bus having a width of 128 bits?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 874]*  
   (a) 3  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (c) 9।** 128 হলো 2-এর 7 নম্বর power, তাই n = 7, আর নিয়ম অনুযায়ী লাগে 7 + 2 = 9টি বাড়তি bit।

   **আগে বেসিকটা বুঝি**

   - **ECC** (Error-Correcting Code): memory-তে রাখা data-র কোনো bit ভুল হলে তা ধরা ও ঠিক করার ব্যবস্থা।
   - **Redundant bit:** আসল data নয়, শুধু পাহারা দেওয়ার জন্য রাখা বাড়তি bit।
   - **Data bus width:** একবারে কয়টি data bit যায়। এখানে 128।
   - প্রশ্ন নিয়মটি দিয়েই দিয়েছে: width যদি $2^n$ হয়, বাড়তি bit লাগে n + 2। খেয়াল রাখুন, n হলো **power**, width নয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: 128-কে 2-এর power করি: 2, 4, 8, 16, 32, 64, 128। সাতবার, তাই $128 = 2^7$ এবং n = 7।
   - ধাপ ২: বাড়তি bit = 7 + 2 = **9**।

   **নিয়মটি কোথা থেকে এল?** একটি bit ভুল হলে কোনটি ভুল, তা বলতে হবে। Data m bit আর check bit r হলে ভুলের জায়গা হতে পারে m + r টি, আর "কোনো ভুল নেই" আরেকটি অবস্থা। তাই দরকার $2^r \ge m + r + 1$।

   - r = 7: 128 ≥ 136? না।
   - r = 8: 256 ≥ 137? হ্যাঁ। তাই ভুল **ঠিক করতে** 8টি।
   - দুটি bit একসঙ্গে ভুল হলে তা **ধরতে** আরও 1টি parity bit। মোট 8 + 1 = 9। উত্তর মিলে গেল।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) 3 দিয়ে মাত্র 4টি data bit-এর একটি ভুল ঠিক করা যায়।
   - (b) 8 হলো n + 1। এতে একটি ভুল ঠিক হয়, কিন্তু দুটি ভুল ধরার bit-টি বাদ পড়ে। 64-bit bus হলে উত্তর 8 হতো।
   - (d) 10 হলো n + 3, একটি বেশি।

   **পরীক্ষার জন্য মনে রাখুন**

   | Data bit | n | বাড়তি bit (n + 2) |
   |---|---|---|
   | 8 | 3 | 5 |
   | 16 | 4 | 6 |
   | 32 | 5 | 7 |
   | 64 | 6 | 8 |
   | 128 | 7 | 9 |

   - একটি ভুল ঠিক করা ও দুটি ভুল ধরা: এর নাম **SEC-DED**।
   - 64-bit ECC memory-তে তাই মোট 64 + 8 = 72 bit থাকে।
   - Hamming code-এর parity bit বসে 1, 2, 4, 8 ... নম্বর জায়গায়।

   </blockquote>
   </details>

2. **Which of the following is an error-detection method where, on the sender side, the data is sent together with the remainder of the data-bit sequence divided by a specific generator polynomial, while on the receiver side, error detection is performed by checking if the received sequence is divisible by the same polynomial?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 872], [Combined Bank Senior Officer (IT) 17.10.2025 BTBX 212]*  
   (a) CRC  
   (b) Hamming code  
   (c) Horizontal parity check  
   (d) Vertical parity check

   answer: a — CRC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) CRC।** Data-কে একটি নির্দিষ্ট সংখ্যা দিয়ে ভাগ করে ভাগশেষ সঙ্গে পাঠানো, আর receiver-এ আবার ভাগ করে দেখা, এটাই CRC।

   **আগে বেসিকটা বুঝি**

   - **Error detection:** পথে data-র কোনো bit বদলে গেল কি না, তা ধরা।
   - **Remainder:** ভাগশেষ। যেমন 17 ÷ 5-এ ভাগশেষ 2। 17 থেকে 2 বাদ দিলে 15, যা 5 দিয়ে মিলে যায়। CRC-র বুদ্ধি এটাই: এমনভাবে পাঠাও, যাতে ভাগ মিলে যায়।
   - **Generator polynomial:** যে সংখ্যা দিয়ে ভাগ করা হয়। দুই পক্ষ আগে থেকেই এটি জানে। যেমন $x^3 + x + 1$ মানে bit-এ `1011` ($x^3$ আছে, $x^2$ নেই, $x$ আছে, 1 আছে)।
   - ভাগের সময় বিয়োগের বদলে **XOR** করা হয়: দুটি bit এক হলে 0, আলাদা হলে 1।

   **এবার প্রশ্নটা সমাধান করি**

   Data `1101`, generator `1011` ধরি। Generator 4 bit, তাই data-র পেছনে 4 - 1 = 3টি শূন্য বসে: `1101000`।

   | ধাপ | চলতি মান | কোথায় XOR | ফল |
   |---|---|---|---|
   | ১ | `1101000` | প্রথম 1-এর নিচে `1011` | `0110000` |
   | ২ | `0110000` | পরের 1-এর নিচে `1011` | `0011100` |
   | ৩ | `0011100` | পরের 1-এর নিচে `1011` | `0001010` |
   | ৪ | `0001010` | পরের 1-এর নিচে `1011` | `0000001` |

   শেষ 3 bit `001` হলো remainder, অর্থাৎ **CRC**।

   ![Sender 1101000 কে 1011 দিয়ে ভাগ করে 001 পায় ও 1101001 পাঠায়; receiver ভাগ করে 000 পায়](images/computer-networks-crc-1101-0468.svg)
   *Receiver-এর ভাগশেষ 000 মানে কোনো ভুল ধরা পড়েনি।*

   প্রশ্নের "remainder", "generator polynomial" আর "divisible" তিনটি শব্দই এই পদ্ধতির। তাই উত্তর CRC।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Hamming code 1, 2, 4, 8 নম্বর জায়গায় parity bit বসায় আর একটি bit-এর ভুল ঠিকও করে। এতে polynomial দিয়ে ভাগ নেই।
   - (c) Horizontal parity check প্রতি row-তে 1-এর সংখ্যা জোড় বা বিজোড় রাখে। শুধু গোনা, ভাগ নয়।
   - (d) Vertical parity check একই গোনা প্রতি column-এ করে।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Generator polynomial" বা "remainder" দেখলেই **CRC**।
   - Generator k bit হলে CRC হয় k - 1 bit।
   - Receiver-এ ভাগশেষ 0 মানে ঠিক ধরা হয়, 0 না হলে data বাতিল।
   - CRC ভুল **ধরে**, ঠিক করে না। পরপর কয়েকটি bit নষ্ট হওয়া (burst error) ধরতে এটি খুব ভালো।
   - Ethernet frame-এর শেষে CRC-32 থাকে (4 byte)।

   </blockquote>
   </details>

3. **Full meaning of CRC is-** *[BREB Assistant Programmer 2023 CMPCT 32 (ET: N/A)]*  
   (a) Cyclic Redundancy Check  
   (b) Cyclic Redundant Check  
   (c) Cyclic Redundancy Cycle  
   (d) Cyclic Redundancy Club

   answer: a — Cyclic Redundancy Check  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (a) Cyclic Redundancy Check।** CRC হলো পাঠানো data পথে নষ্ট হয়েছে কি না, তা ধরার একটি পদ্ধতি।

   **আগে বেসিকটা বুঝি**

   Data cable বা বাতাস দিয়ে যাওয়ার সময় 0 বদলে 1 বা 1 বদলে 0 হয়ে যেতে পারে। Receiver বুঝবে কীভাবে? Sender আসল data-র সঙ্গে ছোট একটি বাড়তি মান জুড়ে দেয়। Receiver একই হিসাব করে মিলিয়ে দেখে। না মিললে data নষ্ট।

   **মনে রাখার সহজ উপায়**

   নামের প্রতিটি শব্দের মানে আছে:

   - **Cyclic:** পদ্ধতিটি *cyclic code* নামের গাণিতিক code-এর ওপর দাঁড়ানো। এই code-এ একটি ঠিক মানের bit-গুলো চক্রাকারে ঘোরালে আরেকটি ঠিক মান পাওয়া যায়।
   - **Redundancy:** বাড়তি জিনিস। যোগ করা bit-গুলো নতুন কোনো তথ্য দেয় না, শুধু পাহারা দেয়।
   - **Check:** পরীক্ষা করা, অর্থাৎ ভুল আছে কি না দেখা।

   এক বাক্যে: "বাড়তি bit (Redundancy) দিয়ে পরীক্ষা (Check)।"

   **বাকি অপশনগুলো কেন ভুল**

   - (b) "Redundant" হলো বিশেষণ। প্রচলিত নামে আছে বিশেষ্য "Redundan**cy**"। সবচেয়ে কাছের ফাঁদ এটি, তাই বানান খেয়াল করুন।
   - (c) শেষে "Cycle" নয়, "Check"। কাজটি পরীক্ষা করা।
   - (d) "Club" অর্থহীন শব্দ।

   **পরীক্ষার জন্য মনে রাখুন**

   - CRC-তে data-কে generator polynomial দিয়ে ভাগ করা হয়; ভাগশেষটাই CRC।
   - CRC ভুল ধরে, ঠিক করে না।
   - Ethernet frame-এর শেষের **FCS** (Frame Check Sequence) field-এ 32 bit-এর CRC থাকে।
   - কাছাকাছি নাম: VRC = Vertical Redundancy Check, LRC = Longitudinal Redundancy Check। সবখানেই "Redundancy"।

   </blockquote>
   </details>

4. **Which error detection method involves the use of parity bits?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 931]*  
   (a) Simple parity check  
   (b) Two-dimensional parity check  
   (c) CRC  
   (d) a and b

   answer: d — a and b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) a and b।** Simple parity আর two-dimensional parity, দুটিতেই parity bit যোগ করা হয়; CRC-তে নয়।

   **আগে বেসিকটা বুঝি**

   **Parity bit** হলো data-র সঙ্গে জোড়া একটি বাড়তি bit। এটি এমনভাবে বসানো হয়, যাতে মোট 1-এর সংখ্যা জোড় হয় (**even parity**) বা বিজোড় হয় (**odd parity**)।

   যেমন `1011`-এ 1 আছে 3টি, বিজোড়। Even parity চাইলে bit বসবে 1, পাঠানো হবে `10111`, তাতে 1-এর সংখ্যা 4। পথে একটি bit উল্টে গেলে সংখ্যা বিজোড় হয়ে যাবে, আর receiver বুঝবে ভুল আছে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Simple parity check:** প্রতিটি data-র সঙ্গে একটি parity bit। উপরের উদাহরণটিই এটি।
   - ধাপ ২: **Two-dimensional parity check:** data table-এর মতো সাজিয়ে প্রতি row **এবং** প্রতি column-এ parity bit:

   | | c1 | c2 | c3 | c4 | row parity |
   |---|---|---|---|---|---|
   | row 1 | 1 | 0 | 1 | 1 | **1** |
   | row 2 | 0 | 1 | 1 | 0 | **0** |
   | row 3 | 1 | 1 | 0 | 1 | **1** |
   | column parity | **0** | **0** | **0** | **0** | **0** |

   - ধাপ ৩: ধরুন row 2-এর c3 উল্টে গেল। তখন row 2 আর column c3, দুটির parity-ই মিলবে না। দুটি যেখানে মেলে, ভুল bit ঠিক সেখানেই। তাই একটি ভুল ঠিকও করা যায়।
   - ধাপ ৪: দুটিতেই parity bit আছে, তাই উত্তর "a and b"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) একা নিলে অর্ধেক উত্তর; (b)-তেও parity bit আছে।
   - (b) একই কারণে একা যথেষ্ট নয়।
   - (c) CRC parity গোনে না। এটি data-কে generator polynomial দিয়ে ভাগ করে ভাগশেষ পাঠায়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Simple parity বিজোড় সংখ্যক bit-এর ভুল ধরে। **জোড়** সংখ্যক (যেমন 2টি) উল্টালে ধরতে পারে না।
   - 2-D parity সব 1, 2 ও 3 bit-এর ভুল ধরে, আর 1 bit-এর ভুল ঠিক করতে পারে।
   - Checksum = যোগফল, CRC = ভাগশেষ, parity = 1-এর সংখ্যা।
   - Hamming code-ও parity bit ব্যবহার করে, তবে ভুল **ঠিক** করার জন্য।

   </blockquote>
   </details>

5. **Type of error which occurs when data is transferred from one device to another is classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) transmission error  
   B) interval error  
   C) software error  
   D) discontinued error

   answer: A — transmission error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (A) transmission error।** এক device থেকে আরেক device-এ যাওয়ার পথে data-তে যে ভুল হয়, সেটিই transmission error।

   **আগে বেসিকটা বুঝি**

   **Transmission** মানে পাঠানো। Computer data পাঠায় 0 আর 1 হিসেবে, আর cable বা বাতাসে এগুলো যায় signal হয়ে। Signal পথে নষ্ট হতে পারে তিন কারণে:

   - **Attenuation:** দূরে যেতে যেতে signal দুর্বল হয়ে যাওয়া।
   - **Distortion:** signal-এর আকার বদলে যাওয়া।
   - **Noise:** বাইরের অবাঞ্ছিত signal মিশে যাওয়া।

   **এবার প্রশ্নটা সমাধান করি**

   ![Sender 1011 পাঠাল, পথে noise লেগে receiver 1111 পেল](images/computer-networks-transmission-error-0471.svg)
   *পাঠানো হয়েছে 1011, পৌঁছেছে 1111।*

   - ধাপ ১: প্রশ্নের মূল কথা "data is **transferred** from one device to another"।
   - ধাপ ২: অর্থাৎ ভুলটি হচ্ছে পাঠানোর সময়, পথে।
   - ধাপ ৩: পাঠানোর ভুল = transmission error।

   **বাকি অপশনগুলো কেন ভুল**

   - B) Interval error data communication-এর কোনো প্রচলিত নাম নয়।
   - C) Software error হলো program-এর নিজের ভুল (bug)। Data না পাঠালেও এটি হতে পারে।
   - D) Discontinued error-ও প্রচলিত কোনো নাম নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Single-bit error:** মাত্র একটি bit বদলায়, উপরের ছবির মতো।
   - **Burst error:** কাছাকাছি কয়েকটি bit নষ্ট হয়। দৈর্ঘ্য গোনা হয় প্রথম নষ্ট bit থেকে শেষ নষ্ট bit পর্যন্ত; মাঝের সব bit নষ্ট না-ও হতে পারে।
   - ভুল ধরার উপায়: parity check, checksum, CRC।
   - ভুল ঠিক করার উপায়: Hamming code, অথবা data আবার পাঠানো (ARQ)।

   </blockquote>
   </details>

## Switching Techniques (4)

1. **Which switching technique is used by the Internet?** *[NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 811], [Officer (IT) 2026 NPU PreliAna 466], [Officer (IT) 2026 NPU PreliAna 480]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Packet Switching।** Internet-এ data ছোট ছোট packet হয়ে যায়, আর প্রতিটি packet নিজের মতো পথ পেরিয়ে পৌঁছায়।

   **আগে বেসিকটা বুঝি**

   **Switching** মানে মাঝের যন্ত্রগুলো কীভাবে data-কে এক প্রান্ত থেকে আরেক প্রান্তে পৌঁছে দেয়। তিনটি পদ্ধতি:

   - **Circuit switching:** আগে পুরো একটি পথ শুধু দুজনের জন্য আটকে রাখা। পুরোনো telephone এভাবে চলত।
   - **Message switching:** পুরো message একসঙ্গে পাঠানো। মাঝের প্রতিটি node আগে পুরোটা জমা নেয়, তারপর এগিয়ে দেয়।
   - **Packet switching:** message-কে ছোট টুকরায় (**packet**) ভাগ করে পাঠানো। প্রতিটি packet-এ গন্তব্যের ঠিকানা থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   একটি ছবি কাউকে পাঠালে কী হয়:

   ![Sender থেকে packet 1 ও 3 উপরের পথে, packet 2 নিচের পথে receiver-এ যায়](images/computer-networks-packet-switching-paths-0472.svg)
   *Packet 2 আলাদা পথে গেছে, তাতে অসুবিধা নেই।*

   - ধাপ ১: ছবিটি অনেকগুলো packet-এ ভাগ হয়।
   - ধাপ ২: প্রতিটি router packet জমা নেয়, ঠিকানা দেখে, পরের router-এ পাঠায়। একে বলে **store-and-forward**।
   - ধাপ ৩: কোনো পথ আটকে রাখা হয় না, তাই একই cable-এ হাজার মানুষের packet একসঙ্গে চলে।
   - ধাপ ৪: পৌঁছে packet-গুলো ক্রম ধরে আবার জোড়া লাগে।

   Internet ঠিক এভাবেই চলে, তাই উত্তর packet switching।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Circuit Switching-এ পথ আটকে থাকে, চুপ থাকলেও অন্য কেউ পায় না। এটি telephone network-এর পদ্ধতি।
   - (c) Message Switching-এ বড় message পুরোটা জমাতে হয়, তাই ধীর। এখন এর জায়গা নিয়েছে packet switching।
   - (d) Bus Switching এই তিন পদ্ধতির কোনোটি নয়। Bus একটি topology-র নাম, মানে computer জোড়ার ধরন।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Circuit | Message | Packet |
   |---|---|---|---|
   | আগে পথ ঠিক করা | হ্যাঁ | না | না (datagram-এ) |
   | Store-and-forward | না | পুরো message | প্রতি packet |
   | উদাহরণ | telephone | telegraph | Internet |

   - Packet switching দুই রকম: **datagram** (প্রতি packet আলাদা পথে, যেমন IP) আর **virtual circuit** (আগে পথ ঠিক হয়, যেমন ATM, Frame Relay)।

   </blockquote>
   </details>

2. **In which type of circuit switching, delivery of data is delayed because data must be stored and retrieved from RAM.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 927]*  
   (a) Space-division  
   (b) Time-division  
   (c) Virtual  
   (d) Packet

   answer: b — Time-division  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Time-division।** এখানে switch data-কে আগে RAM-এ লেখে, পরে অন্য ক্রমে পড়ে বের করে; এই অপেক্ষাতেই দেরি হয়।

   **আগে বেসিকটা বুঝি**

   **Circuit switching**-এ দুই প্রান্তের মধ্যে একটি পথ আটকে রাখা হয়, যেমন telephone call-এ। Switch যন্ত্রটির ভেতরে এই পথ দুভাবে বানানো যায়:

   - **Space-division:** প্রতিটি সংযোগের জন্য আলাদা তার বা আলাদা জায়গা। যেমন আলাদা আলাদা রাস্তা।
   - **Time-division:** একই তার সবাই পালা করে ব্যবহার করে। প্রত্যেকে পায় ছোট একটি সময়, যার নাম **time slot**। যেমন এক রাস্তায় একজনের পর একজন।

   **RAM** হলো সাময়িক memory, যেখানে data লেখা ও পড়া যায়।

   **এবার প্রশ্নটা সমাধান করি**

   Time-division switch-এর মূল অংশ **TSI** (Time-Slot Interchange), মানে slot-এর জায়গা বদলানো।

   ![A, B, C, D ক্রমে আসা slot RAM-এ লেখা হয়, তারপর C, D, A, B ক্রমে পড়া হয়](images/computer-networks-time-slot-interchange-0473.svg)
   *মাঝের কমলা RAM-এ সব slot অপেক্ষা করছে।*

   - ধাপ ১: A, B, C, D পরপর এসে RAM-এ লেখা হয়।
   - ধাপ ২: ধরুন A-র কথা যাবে তৃতীয় জনের কাছে। তাই A-কে বের হতে হবে তৃতীয় slot-এ।
   - ধাপ ৩: RAM থেকে পড়া হয় C, D, A, B ক্রমে।
   - ধাপ ৪: নিজের পালা না আসা পর্যন্ত data RAM-এ বসে থাকে। এটাই প্রশ্নের "delayed"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Space-division-এ আলাদা পথ খোলা থাকে, data সোজা চলে যায়। RAM-এ জমার দরকার নেই।
   - (c) Virtual circuit হলো packet switching-এর একটি ধরন।
   - (d) Packet switching আলাদা একটি পদ্ধতি, circuit switching-এর ধরন নয়। এতেও data জমা হয়, কিন্তু প্রশ্ন চেয়েছে "type of **circuit** switching"।

   **পরীক্ষার জন্য মনে রাখুন**

   - Circuit switch দুই রকম: **space-division** আর **time-division**।
   - Space-division-এর উদাহরণ **crossbar** switch: n input আর m output হলে n × m টি crosspoint।
   - Time-division-এর মূল অংশ **TSI**, তার ভেতরে **RAM**।
   - দুটি মিলিয়ে বানানো switch-ও আছে, যেমন **TST** (time-space-time)।

   </blockquote>
   </details>

3. **The ________ was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 989]*  
   a) INTRANET  
   b) UCLA  
   c) CREN  
   d) ARPANET

   answer: d — ARPANET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (d) ARPANET।** আজকের Internet-এর পূর্বসূরি এই network-ই প্রথম বড় এলাকা জুড়ে packet switching চালায়।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের কথাগুলো ভেঙে নিই:

   - **Wide-area network:** এক শহর থেকে আরেক শহর পর্যন্ত ছড়ানো network।
   - **Packet switching:** data ছোট ছোট টুকরা (packet) করে পাঠানো।
   - **Distributed control:** নিয়ন্ত্রণ এক জায়গায় নয়, সব node-এ ছড়ানো। একটি node নষ্ট হলেও বাকিরা চলতে পারে।
   - **TCP/IP protocol suite:** এখনকার Internet যে নিয়মগুলোয় চলে।

   **মনে রাখার সহজ উপায়**

   নামের ভেতরেই পরিচয়: **ARPA**NET, মানে আমেরিকার প্রতিরক্ষা বিভাগের গবেষণা সংস্থা **ARPA**-র network।

   | সাল | কী হলো |
   |---|---|
   | 1969 | 4টি জায়গা দিয়ে শুরু: UCLA, SRI, UC Santa Barbara, University of Utah |
   | 29 অক্টোবর 1969 | UCLA থেকে SRI-তে প্রথম message |
   | 1 জানুয়ারি 1983 | ARPANET TCP/IP-তে চলে এল |
   | 1990 | আনুষ্ঠানিকভাবে বন্ধ |

   প্রথমটি 1969-এর, শেষের TCP/IP 1983-র। তাই বাক্যে "first packet-switching network" আর "one of the first to implement TCP/IP", দুটিই মেলে।

   **বাকি অপশনগুলো কেন ভুল**

   - a) Intranet কোনো একটি network-এর নাম নয়। একটি প্রতিষ্ঠানের ভেতরের নিজস্ব network-কে এ নামে ডাকা হয়।
   - b) UCLA একটি বিশ্ববিদ্যালয়, ARPANET-এর প্রথম চার জায়গার একটি। চেনা নাম বলে ফাঁদ।
   - c) CREN অনেক পরের একটি সংগঠন; BITNET আর CSNET নামের দুটি শিক্ষা-network এক হয়ে এটি হয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - ARPANET শুরু **1969** সালে, **4টি** node দিয়ে।
   - TCP/IP চালু হয় **1 জানুয়ারি 1983**।
   - TCP/IP-র নকশা করেন Vint Cerf ও Bob Kahn।
   - ARPANET-কে Internet-এর পূর্বসূরি বলা হয়।

   </blockquote>
   </details>

4. **The direct connection is made between sender & Receiver so data can be transmitted ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Packet switching  
   b. Circuit switching  
   c. Message switching  
   d. Data switching

   answer: b — Circuit switching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (b) Circuit switching।** Data পাঠানোর আগেই sender আর receiver-এর মধ্যে একটি সরাসরি পথ তৈরি হয়, আর সেটি শুধু তাদের জন্যই থাকে।

   **আগে বেসিকটা বুঝি**

   দূরের দুজনের মধ্যে সরাসরি একটি তার থাকে না; মাঝে অনেক **switch** থাকে, যারা এক তারের সঙ্গে আরেক তার জুড়ে দেয়। **Circuit** মানে এভাবে জোড়া লাগানো পুরো একটি পথ।

   পুরোনো telephone মনে করুন। Number ঘোরালে switch-গুলো পথ জুড়ে দিত। কথা শেষ না হওয়া পর্যন্ত ওই পথ আর কেউ পেত না, আপনি চুপ থাকলেও।

   **এবার প্রশ্নটা সমাধান করি**

   ![Sender ও receiver-এর মাঝে তিনটি switch হয়ে সবুজ dedicated path; অন্যরা এই পথ পায় না](images/computer-networks-circuit-dedicated-path-0475.svg)
   *সবুজ পথটি শুরু থেকে শেষ পর্যন্ত শুধু এই দুজনের।*

   Circuit switching-এ কাজ হয় তিন ধাপে:

   - ধাপ ১: **Setup:** switch-গুলো পথ জুড়ে আটকে রাখে।
   - ধাপ ২: **Data transfer:** সব data এই এক পথেই, ক্রম ঠিক রেখে যায়।
   - ধাপ ৩: **Teardown:** কথা শেষ, পথ খুলে দেওয়া হয়।

   প্রশ্নের "direct connection is made" হলো ধাপ ১। এটি শুধু circuit switching-এই লাগে।

   **বাকি অপশনগুলো কেন ভুল**

   - a. Packet switching-এ data ছোট টুকরা হয়ে যায়। কারও জন্য পথ আটকে রাখা হয় না, অনেকে একই link ভাগ করে।
   - c. Message switching-এ পুরো message এক node থেকে আরেক node-এ জমা হতে হতে যায়। সরাসরি পথ থাকে না।
   - d. Data switching কোনো নির্দিষ্ট পদ্ধতি নয়, সাধারণ কথা।

   **পরীক্ষার জন্য মনে রাখুন**

   - "Dedicated path" বা "direct connection" দেখলে **circuit switching**।
   - "Store and forward" দেখলে message বা packet switching।
   - সুবিধা: পথ তৈরি হলে দেরি সমান থাকে। অসুবিধা: শুরুতে সময় লাগে, আর চুপ থাকলে পথ নষ্ট যায়।
   - উদাহরণ: circuit = telephone (PSTN), packet = Internet।

   </blockquote>
   </details>
