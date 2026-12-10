<!-- TOC START -->
**Table of Contents** — 8 subtopics · 126 questions

- [Cyber Attacks & Threats (37)](#cyber-attacks--threats-37)
  - [Cyber Attacks & Threats (25)](#cyber-attacks--threats-25)
  - [Security Devices & Firewalls (12)](#security-devices--firewalls-12)
- [Cryptography (24)](#cryptography-24)
- [Security Protocols (18)](#security-protocols-18)
- [Security Principles (CIA Triad) (18)](#security-principles-cia-triad-18)
  - [Security Principles (CIA Triad) (17)](#security-principles-cia-triad-17)
  - [Off-topic / Misplaced (1)](#off-topic--misplaced-1)
- [Malware & Security Threats (11)](#malware--security-threats-11)
- [Cyber Ethics & Cyber Law (8)](#cyber-ethics--cyber-law-8)
  - [Cyber Ethics & Cyber Law (6)](#cyber-ethics--cyber-law-6)
  - [Off-topic / Misplaced (2)](#off-topic--misplaced-2)
- [Web Security Vulnerabilities (8)](#web-security-vulnerabilities-8)
- [Email Security & Spam (2)](#email-security--spam-2)

<!-- TOC END -->

---

## Cyber Attacks & Threats (37)

### Cyber Attacks & Threats (25)

1. **Which mechanism protects against repeated password guessing?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Disable logging  
   B) Use shared accounts  
   C) Account lockout policy  
   D) Disable MFA

   answer: C — Account lockout policy  
   explanation: A lockout policy temporarily locks an account after a configured number of failed login attempts. It should be configured carefully to reduce denial-of-service risk.

2. **Which of the below-mentioned tool is used for Wi-Fi hacking?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787], [nipu bhai mcq 533]*  
   (a) Wireshark  
   (b) Nessus  
   (c) Aircrack-ng  
   (d) Snort

   answer: c — Aircrack-ng  
   explanation: Aircrack-ng is a suite of tools used to assess Wi-Fi network security. It can analyze wireless traffic and test the security of supported Wi-Fi encryption mechanisms. | Tool | Primary purpose | |---|---| | Wireshark | Capturing and analyzing network packets | | Nessus | Vulnerability scanning | | Aircrack-ng | Wireless network security testing and Wi-Fi key auditing | | Snort | Network Intrusion Detection and Prevention (IDS/IPS) |

3. **Which attack redirects users to a fake website?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) Phishing  
   (b) Pharming  
   (c) Man-in-the-Middle (MitM)  
   (d) SQL Injection

   answer: b — Pharming  
   explanation: Pharming or DNS cache poisioning → A cyberattack that redirects a user's web traffic from a legitimate website to a fake, fraudulent website. Phishing is a type of Social Engineering Attack in which an attacker tricks people into revealing sensitive information, such as passwords, banking details, or login credentials, by using fake emails, SMS messages, or malicious links.

4. **Which attack tries common passwords against many different accounts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) SQL injection  
   (b) Password spraying  
   (c) XSS  
   (d) Replay attack

   answer: b — Password spraying  
   explanation: Password spraying tries a small number of commonly used passwords against a large number of different user accounts. Attackers use this method to stay below account lockout thresholds, which usually trigger after several failed attempts on a single account. Example: An attacker tries Welcome123 against 500 employee accounts instead of trying hundreds of passwords against one account.

5. **Which attack creates a fake wireless access point?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) MAC filtering  
   (b) Evil twin  
   (c) Port scanning  
   (d) Packet fragmentation

   answer: b — Evil twin  
   explanation: Evil Twin - occurs when an attacker creates a fake Wi-Fi access point that imitates a legitimate network to intercept user traffic and steal sensitive information, such as login credentials. MAC filtering - A security method that allows or blocks network access based on hardware addresses, not a fake access point attack. Port scanning - A technique used to probe a server or host for open ports and services. Packet fragmentation - A method of breaking down IP datagrams into smaller pieces for transmission across networks.

6. **Which attack floods a system with traffic?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Phishing  
   (b) DOS  
   (c) Spoofing  
   (d) Sniffing

   answer: b — DOS  
   explanation: A DoS attack overwhelms a server, network, or system by sending a huge amount of traffic or requests. Because of this excessive load, the system becomes slow, unresponsive, or completely unavailable to legitimate users. DOS: floods system with traffic Phishing: Trick users into revealing sensitive information like passwords. Spoofing: Pretending to be another device or user by faking identity (IP/email). Sniffing: Intercepting and monitoring network traffic to capture data.

7. **Which of the following describes a "Phishing" attack?"** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Scanning ports to find open services  
   (b) Sending fraudulent emails to trick users into revealing credentials  
   (c) Overloading a server with traffic  
   (d) Intercepting Wi-Fi signals from a parking lot

   answer: b — Sending fraudulent emails to trick users into revealing credentials  
   explanation: Phishing = fake emails to steal credentials. Phishing is when an attacker pretends to be a trusted person or company and tries to trick you into giving sensitive information. For example, you receive an email: "Your bank account will be closed! Click here and verify your password." You click the link and enter your information and the attacker gets your information. That's phishing.

8. **What describes a "Dictionary Attack"?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Guessing passwords by trying every word in a pre-defined list  
   (b) Trying every possible combination of characters (Brute Force)  
   (c) Stealing the physical password notebook  
   (d) Asking the user for their password

   answer: a — Guessing passwords by trying every word in a pre-defined list  
   explanation: Dictionary attack uses wordlist. A dictionary attack is when an attacker tries passwords from a list of common words/passwords. If one matches, they get access.

9. **Which of the following effectively mitigates "Social Engineering" attacks?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) Installing a stronger firewall  
   (b) Regular security awareness training for employees  
   (c) Increasing the complexity of database passwords  
   (d) Upgrading the server RAM

   answer: b — Regular security awareness training for employees  
   explanation: Training mitigates social engineering. Social engineering meAns: Tricking people into giving information or doing something they shouldn't. The attacker attacks the person, not necessarily the computer. Regular security awareness training mitigates social engineering

10. **An attacker sits between the sender and receiver and captures the information and retransmits to the receiver after some time without altering the information. This attack is called as ____** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 83 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Denial of service attack  
   b. Masquerade attack  
   c. Simple attack  
   d. Complex attack

   answer: b — Masquerade attack  
   explanation: Capturing a message and re-sending it later unchanged is a replay attack, which exam keys group under masquerade because the attacker passes himself off as the original sender.

11. **How can we prevent SQL Injection Attack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) Show the database error to the users  
   b) Do not remove potential malicious code  
   c) Use the user input directly  
   d) Use input validation

   answer: d — Use input validation  
   explanation: Validating and parameterising every input stops user text from being treated as SQL; showing errors or trusting raw input makes the flaw worse.

12. **Which of the following is not a web server attack type?** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 170 (ET: N/A)]*  
   a) DOS attack  
   b) Website Defacement using SQLi  
   c) Directory Traversal  
   d) Password guessing

   answer: d — Password guessing  
   explanation: DoS, SQLi defacement and directory traversal exploit the web server itself, while password guessing targets user credentials.

13. **________ is the technique of hiding secret data within an ordinary, non-secret, file or message in order to avoid detection; the secret data is then extracted at its destination.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Cryptography Proper  
   b) Steganography  
   c) Overt Writing  
   d) Coding

   answer: b — Steganography  
   explanation: Steganography hides the very existence of a message inside an ordinary file such as an image, unlike cryptography which hides only its meaning.

14. **________ a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)], [Combined Bank Assistant Programmer 2020 nipu bhai mcq 523], [Combined Bank Assistant Programmer 2020 nipu bhai mcq 525], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967], [nipu bhai mcq clouditorg exam]*  
   a) Spyware  
   b) Ransomware  
   c) Cross-site scripting  
   d) Backdoor

   answer: d — Backdoor  
   explanation: A backdoor is software or a configuration left behind so the attacker can re-enter the system whenever he chooses, bypassing normal authentication.

15. **Which one is the part of software vulnerability?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) Lack of user knowledge  
   B) Hidden bugs  
   C) Radiation of Transmission line  
   D) Passing internal information by employees

   answer: B — Hidden bugs  
   explanation: A software vulnerability is a defect in the code itself; the other options are human or physical weaknesses.

16. **In computer systems, what is ‘Trojan Horse’?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   A) Virus  
   B) Malware  
   C) Worm  
   D) Spyware

   answer: B — Malware  
   explanation: A Trojan horse is malicious software disguised as something useful; unlike a virus or worm it does not replicate itself.

17. **Viruses that take up residence in the computer’s memory and making hard to detect is called:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) Cluster Virus  
   B) Self-encrypting Virus  
   C) Stealth Virus  
   D) Macro Virus

   answer: C — Stealth Virus  
   explanation: A stealth virus stays resident in memory and intercepts system calls so scanners are shown the clean, original data.

18. **Which of the following is a package of unauthorized programs and tools that has functions to create a back door in a server and hide the trace of entry into the server?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   a) RFID  
   b) Rootkit  
   c) TKIP  
   d) web beacon

   answer: b — Rootkit  
   explanation: A rootkit installs a hidden back door and patches system tools so the intruder's presence and files stay invisible.

19. **Which of the following is an attack that threatens the integrity of information?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   a) Falsification of web pages  
   b) Illegal copy of data stored in system  
   c) DoS attack that creates system overload  
   d) Wiretapping of communication contents

   answer: a — Falsification of web pages  
   explanation: Integrity means data must not be altered; changing web page content breaks it, while copying, wiretapping and DoS attack confidentiality or availability.

20. **Which is not a type of DNS attack?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) Cache Poisoning Attack  
   b) Denial of Service Attack  
   c) DNS spoofing  
   d) CSRF attack

   answer: d — CSRF attack  
   explanation: Cross-Site Request Forgery tricks a logged-in user's browser into sending an unwanted request; it has nothing to do with DNS.

21. **The Bangladesh Bank robbery, also known as the Bangladesh bank cyber heist, was a theft that took place in February 2016. The governor of the central bank engaged ________ to lead the security incident response, vulnerability assessment and remediation.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   a) Fortinet Cyber Security  
   b) Zacco Cybersecurity Research Lab  
   c) Palo Alto Networks  
   d) World Informatix Cyber Security

   answer: d — World Informatix Cyber Security  
   explanation: Bangladesh Bank brought in World Informatix Cyber Security, led by Rakesh Asthana, to handle the 2016 SWIFT heist response.

22. **________ is an assault on a service from a single source that floods it with so many requests that is becomes overwhelmed and is either stopped completely or operates at a significantly reduced rate.** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*  
   a) Denial-of service(DoS) attack  
   b) Spoofing attack  
   c) Cross-site scripting (XSS) attack  
   d) Buffer overflow attack

   answer: a — Denial-of service(DoS) attack  
   explanation: A DoS flood comes from one source and exhausts the target's resources so the service slows down or stops.

23. **Which of the following sends data packets over unprotected system?** *[Combined 3 Bank Assistant Programmer 2018 compact it 232 (ET: N/A)], [Combined Bank Assistant Programmer 2018 nipu bhai mcq 485], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   A) OSL  
   B) NAT  
   C) TCP  
   D) UDP

   answer: D — UDP  
   explanation: UDP is connectionless with no handshake, acknowledgement or retransmission, so packets go out with no protection or delivery guarantee.

24. **Which of the following describes an email that is sent to users with web links that direct them to malicious websites?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. Viruses  
   b. Phishing  
   c. Rogue access points  
   d. Man-in-the-middle

   answer: b — Phishing  
   explanation: Phishing emails impersonate a trusted sender and carry links to fake sites that harvest credentials.

25. **Which of the following mitigation techniques is MOST effective against a Man in the middle attack?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. Authentication  
   b. Encryption  
   c. Popup blocker  
   d. ACL

   answer: b — Encryption  
   explanation: Strong end-to-end encryption makes intercepted traffic unreadable and unmodifiable, so the interceptor gains nothing; certificate-based authentication should back it up.

### Security Devices & Firewalls (12)

1. **Firewall examines each ______ that are entering or leaving the internal network.** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792], [nipu bhai mcq 523]*  
   (a) emails users  
   (b) updates  
   (c) connections  
   (d) data packets

   answer: d — data packets  
   explanation: Firewalls examines each data packets that are entering or leaving the internal network which ultimately prevents unauthorized access.

2. **Which network security component is designed to passively monitor traffic and alert administrators to suspicious patterns without dropping packets inline?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) Stateful Firewall  
   (b) Intrusion Prevention System (IPS)  
   (c) Proxy Server  
   (d) Intrusion Detection System (IDS)

   answer: d — Intrusion Detection System (IDS)  
   explanation: An \*\*Intrusion Detection System (IDS)\*\* is designed to passively monitor network traffic and alert administrators to suspicious patterns without dropping packets inline.

3. **What is Firewall?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) A device used for printing documents  
   (b) A network security system that filters network traffic  
   (c) A software used for creating presentations  
   (d) A device used for storing data

   answer: b — A network security system that filters network traffic
   explanation: A firewall filters network traffic using rules.

4. **What is the purpose of a Firewall?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) To increase internet speed  
   (b) To protect a network from unauthorized access  
   (c) To store data permanently  
   (d) To create computer programs

   answer: b — To protect a network from unauthorized access  
   explanation: A firewall filters the traffic entering and leaving a network against a set of rules, so it blocks unauthorised access while letting legitimate traffic through. It is a security control, not a storage or speed device.

5. **Firewall is used to:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Store data  
   (b) Monitor network traffic  
   (c) Compile programs  
   (d) Create backups

   answer: b — Monitor network traffic  
   explanation: A firewall is a security system that monitors and controls incoming and outgoing network traffic based on predefined security rules. It helps protect a network from unauthorized access and cyber attacks..

6. **What is the primary purpose of a "Demilitarized Zone" (DMZ)?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) To store the core database  
   (b) To host public-facing services (Web, Email) separate from the Internal LAN  
   (c) To connect the CEO's computer to the internet  
   (d) To test viruses safely

   answer: b — To host public-facing services (Web, Email) separate from the Internal LAN  
   explanation: DMZ hosts public services separately. Suppose a company has a web server that must be accessible to everyone on the Internet. If that web server is directly inside the internal network and an attacker compromises it, the attacker may have an easier path toward the company's private systems. The DMZ provides an extra layer of separation between internet and internal network. Its main purpose is to put servers that need to be accessible from the Internet in a separate network.

7. **The firewall works at the _____ layer of OSI model.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Network  
   (b) Physical  
   (c) Data link  
   (d) Presentation

   answer: a — Network  
   explanation: A firewall monitors and controls network traffic, mainly based on IP addresses and packets. A traditional firewall primarily operates at the Network Layer (Layer 3) and Transport Layer (Layer 4) of the OSI model. • Layer 3 – Network: Filters based on IP address • Layer 4 – Transport: Filters based on TCP/UDP ports • Modern application-layer firewalls/WAFs can also work at Layer 7.

8. **What is the function of a firewall?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Monitoring, filtering and controlling incoming and outgoing network traffic.**

   A firewall sits between a trusted network and an untrusted one (like the internet). It checks every packet or connection against a set of security rules and allows or blocks it, which keeps unauthorised access out.

9. **A proxy firewall filters at ________.** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 171 (ET: N/A)]*  
   a) Physical layer  
   b) Data link layer  
   c) Network layer  
   d) Application layer

   answer: d — Application layer  
   explanation: A proxy firewall terminates the connection and inspects the actual application data (HTTP, FTP), so it filters at layer 7.

10. **In computers, why is Firewall used for?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   A) Securing the computer  
   B) Data Transmission  
   C) Authentication  
   D) Monitoring

   answer: A — Securing the computer  
   explanation: A firewall inspects traffic against a rule set and blocks unauthorised connections in and out of the machine.

11. **To prevent we use firewall-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Data-driven attack  
   (b) Virus attack  
   (c) Unauthorized attack  
   (d) All

   answer: c — Unauthorized attack  
   explanation: A firewall enforces an access-control rule set at the network boundary, so it stops unauthorised access; standard texts list data-driven attacks and virus-carrying content among the things a firewall cannot block, so "All" is wrong. <!-- corrected: key was d -->

12. **Which of the following is the security equipment?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Router  
   B) IPS  
   C) Switch  
   D) Hub

   answer: B — IPS  
   explanation: An Intrusion Prevention System inspects traffic and blocks attacks; routers, switches and hubs are connectivity devices.

## Cryptography (24)

1. **Which technique protects password hashes against rainbow-table attacks?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Plain-text storage  
   B) Reversible encryption  
   C) Salted hashing  
   D) Base64 encoding

   answer: C — Salted hashing  
   explanation: A unique random salt is added before hashing each password, making precomputed rainbow tables ineffective against those salted hashes.

2. **Which technique is commonly used to protect stored passwords against offline guessing attacks?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 785]*  
   (a) Store passwords in plaintext  
   (b) Use reversible encryption alone  
   (c) Use a unique salt and a password-hashing  
   (d) None

   answer: c — Use a unique salt and a password-hashing  
   explanation: A unique salt adds a random string of characters to the plaintext password before it is hashed. This ensures that even if two users share the same password, they will have completely different hashes. This technique specifically protects against offline guessing attacks, dictionary attacks, and precomputed rainbow table attacks. Passwords should be stored using a strong, salted password-hashing algorithm, such as Argon2id, bcrypt, or scrypt, with a unique salt for each password. This makes offline guessing attacks more difficult.

3. **Which algorithm is a cryptographic hash function?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) AES  
   (b) RSA  
   (c) SHA-256  
   (d) Diffie-Hellman

   answer: c — SHA-256  
   explanation: SHA-256 (Secure Hash Algorithm 256-bit) → is a cryptographic hash function that converts any input into a unique, fixed-size 256-bit (32-byte) string, primarily used for data integrity. AES (Advanced Encryption Standard) → is a symmetric encryption algorithm. RSA (Rivest-Shamir-Adleman) → is an asymmetric public-key encryption and digital signature algorithm. Diffie-Hellman → a key exchange protocol, not a hash function.

4. **What of the following is a useful technique of Password security?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817], [Senior Officer (IT) 2026 nipu bhai mcq 518]*  
   (a) Storing passwords in a text file  
   (b) Encryption  
   (c) Salted Hash  
   (d) Plain text storage

   answer: c — Salted Hash
   explanation: Salted hashing stores passwords safely and defeats rainbow tables.

5. **What is the best method to protect passwords when storing them in a database?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) Store passwords as plain text  
   (b) Store passwords using encryption only  
   (c) Store passwords using salted hashing  
   (d) Store passwords in a text file

   answer: c — Store passwords using salted hashing  
   explanation: The best method to protect passwords in a database is salted hashing using a slow, secure hashing algorithm. A salt is added to the hashing process to force their uniqueness, increase their complexity without increasing user requirements, and mitigate password attacks like hash tables.

6. **Which cryptographic algorithm is asymmetric?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [49th Special BCS nipu bhai mcq 526], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) DES  
   (b) AES  
   (c) Triple DES  
   (d) RSA

   answer: d — RSA
   explanation: RSA uses a public/private key pair; DES, AES and 3DES are symmetric.

7. **Digital Signature uses which algorithm?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)]*  
   (a) AES  
   (b) RSA  
   (c) DES  
   (d) Diffie-Hellman

   answer: b — RSA  
   explanation: The sender signs the message hash with the RSA private key and the receiver verifies it with the matching public key.

8. **Which algorithm does a digital signature use?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) AES  
   (b) RSA  
   (c) DES  
   (d) Diffie-Hellman

   answer: b — RSA  
   explanation: Digital signatures combine public-key cryptography with a hash function. The most common signature algorithms are **RSA**, DSA and ECDSA. AES and DES are symmetric ciphers, so they cannot prove who signed something. Diffie-Hellman is used for key exchange, not for signing.

9. **Which algorithm is used in email security?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) AES  
   (b) RSA  
   (c) SHA  
   (d) All of the above

   answer: d — All of the above  
   explanation: Secure email (PGP and S/MIME) uses AES for the message body, RSA for the key exchange and signature, and SHA to hash the content.

10. **Digital signature uses which algorithm for encryption?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Symmetric Key Algorithm  
   (b) Asymmetric Key Algorithm  
   (c) Hashing Algorithm only  
   (d) Stream Cipher

   answer: b — Asymmetric Key Algorithm  
   explanation: Signing uses a key pair — the private key creates the signature and the public key verifies it — which is asymmetric cryptography.

11. **In cryptography, RSA is-** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) Symmetric key based  
   (খ) Block-chain based  
   (গ) Asymmetric key based  
   (ঘ) None

   answer: গ — Asymmetric key based  
   explanation: RSA uses a public key to encrypt and a different private key to decrypt, so it is a public-key (asymmetric) algorithm.

12. **Which one is an encryption function?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*  
   (ক) c=E(M,K)  
   (খ) N=D(e,K)  
   (গ) e=E(M)  
   (ঘ) None

   answer: ক — c=E(M,K)  
   explanation: Encryption takes the plaintext M and key K and produces the ciphertext c, which is exactly c = E(M,K).

13. **“Concurrent two-factor identity verification” is a biometric identification system that would requires ________.** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 125 (ET: N/A)]*  
   a. finger print and national identity  
   b. facial identity and finger print  
   c. eye sightedness and blood sample  
   d. facial identity and facial motion

   answer: d — facial identity and facial motion  
   explanation: Concurrent two-factor identity verification captures who the face belongs to and how it moves at the same moment, so a photograph cannot fool it.

14. **In an asymmetric key encryption process, the key used to encrypt the data is known as a-** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) Private key  
   b) Encryption key  
   c) Public key  
   d) Modulation key

   answer: c — Public key  
   explanation: In public-key cryptography the sender encrypts with the receiver's freely published public key, and only the matching private key can decrypt.

15. **Which one of the following is false with respect to cryptography?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 108 (ET: N/A)], [Senior Officer (IT) 2021 nipu bhai mcq 478], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 926]*  
   (a) A symmetric key system uses only the private key  
   (b) An asymmetric key system makes use of the both the public key and the private key  
   (c) An Asymmetric key system is used as a Public Key Infrastructure, or PKI for sho  
   (d) None of the above statements is false

   answer: d — None of the above statements is false  
   explanation: A symmetric system works from one shared secret key, an asymmetric system uses a public and a private key, and PKI is built on asymmetric keys — all three statements hold.

16. **In the ____ protocol, the symmetric key is K= G^{xy} \pmod N, where G and N are public numbers.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 930]*  
   (a) Needham-Schroeder  
   (b) Otway-Rees  
   (c) Diffie-Hellman  
   (d) Kerberos

   answer: c — Diffie-Hellman  
   explanation: Diffie-Hellman key exchange lets both sides compute the shared secret G^xy mod N from public values G and N without ever sending it.

17. **Which of the following statements is false with respect to SSL?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Senior Officer (IT) 2021 nipu bhai mcq 479], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) Secure Sockets Layer (SSL) is a security protocol that provides privacy, authentication, and integrity to Internet communications  
   (b) SSL evolved into Transport Layer Security (TLS)  
   (c) SSL's final version was SSL 4.0  
   (d) None of the above statements is false

   answer: c — SSL's final version was SSL 4.0  
   explanation: SSL stopped at version 3.0 and was then replaced by TLS; there was never an SSL 4.0.

18. **Laili digitally signs a message and sends it to Mojnu. Verification of the signature by Mojnu requires-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   a. Laili's public key  
   b. Mojnu's public key  
   c. Mojnu's private key  
   d. Laili's private key

   answer: a — Laili's public key  
   explanation: The signature was made with Laili's private key, so only her public key can verify it, which also proves it came from her.

19. **Which of the followings is not a data encryption algorithm?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) MD5  
   b) SHA1  
   c) RSA  
   d) AES

   answer: a — MD5  
   explanation: MD5 is a one-way hash function producing a fixed digest, not encryption, since it cannot be reversed; SHA1 is also a hash, so the option set is loose.

20. **In a Vigenere cipher, plaintext is *mypassword* and key is *stream*. What is the cipher text?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) d q edrdnfgf  
   b) e r g e s e o h i h  
   c) pm g pkpizoz  
   d) f s h f t f p i j i

   answer: b — e r g e s e o h i h  
   explanation: Adding the repeated key stream(s,t,r,e,a,m,s,t,r,e) to mypassword letter by letter modulo 26 gives e-r-g-e-s-e-o-h-i-h.

21. **Digital signature is a cryptographic method that ensures-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) Data confidentiality, integrity, availability  
   b) Data integrity, authentication, non-repudiation  
   c) Data privacy, integrity, accessibility  
   d) Data privacy, integrity, approachability

   answer: b — Data integrity, authentication, non-repudiation  
   explanation: A signature shows the message was not altered, proves who sent it, and stops the sender denying it later; it does not hide the content.

22. **Which of the following is the role of Certification Authority (CA) in electronic commerce using public key encryption?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
   a) To manage a private key shared among the parties to the transaction.  
   b) To manage digital signatures of the parties to the transaction  
   c) To manage the passwords of the parties to the transaction  
   d) To issue a digital certificate for the public key of the parties to the transaction

   answer: d — To issue a digital certificate for the public key of the parties to the transaction  
   explanation: A CA vouches for the binding between an identity and its public key by signing a digital certificate.

23. **What is/are the main operation of SSL/TLS?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   a) Encrypt packet in Data Link Layer  
   b) Check error in Network Layer  
   c) Ensure data security in Transport Layer  
   d) All of above

   answer: c — Ensure data security in Transport Layer  
   explanation: SSL/TLS sits above TCP and gives encryption, authentication and integrity to the data carried over that connection.

24. **The transformation of a message into an encoded from is known as ________** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Memories  
   B) Encoding  
   C) Decoding  
   D) None of them

   answer: B — Encoding  
   explanation: Encoding converts a message into a coded form using a defined scheme.

## Security Protocols (18)

1. **Which VPN protocol uses UDP-based tunneling and modern cryptography with a relatively small codebase?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) PPTP  
   B) WireGuard  
   C) Telnet  
   D) FTP

   answer: B — WireGuard  
   explanation: WireGuard is a modern VPN protocol designed to be simple, fast, and cryptographically strong.

2. **Which protocol is commonly used for secure site-to-site VPN connectivity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DHCP  
   B) HTTP  
   C) IPsec  
   D) ARP

   answer: C — IPsec  
   explanation: IPsec provides network-layer security and is widely used for site-to-site VPN tunnels.

3. **Which one is an example of strong authentication process?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) AES  
    খ) RSA  
    গ) Blockchain  
    ঘ) 2FA

    answer: ঘ — 2FA  
    explanation: 2FA (Two-Factor Authentication) হলো একটি শক্তিশালী অথেনটিকেশন প্রক্রিয়া যেখানে পাসওয়ার্ডের পাশাপাশি দ্বিতীয় একটি যাচাইকরণ ধাপ (যেমন OTP বা বায়োমেট্রিক) ব্যবহৃত হয়। AES ও RSA হলো এনক্রিপশন অ্যালগরিদম।

4. **Which Wireless LAN (WLAN) security standard introduced Counter Mode CBC-MAC Protocol (CCMP) with AES encryption?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) WEP  
   (b) WPA  
   (c) WPA2  
   (d) WPS

   answer: c — WPA2  
   explanation: WEP: Uses RC4 encryption. WPA: Primarily uses TKIP with RC4. WPA2: Uses AES-CCMP. WPA3: Uses newer security mechanisms, including SAE for personal networks.

5. **Which of the following is the most secure method for remote administration of a Linux server?** *[Officer (IT) 2026 nipu bhai mcq 582], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Telnet using root account  
   (b) SSH using password authentication  
   (c) SSH using key-based authentication  
   (d) VNC without encryption

   answer: c — SSH using key-based authentication  
   explanation: SSH with key-based authentication is the most secure of the four: there is no password to guess or phish, and the session is encrypted. Telnet and unencrypted VNC send everything in clear.

6. **HTTPS is more secure than HTTP because it uses:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) IP  
   (b) Encryption  
   (c) Cookies  
   (d) Proxy

   answer: b — Encryption  
   explanation: \*\*Encryption:\*\* HTTPS uses security protocols like Transport Layer Security (TLS) and Secure Sockets Layer (SSL)) to encrypt the communication. IP is used for addressing devices on a network. Cookies store user session data in the browser. Proxy acts as an intermediary server.

7. **Which of the items listed below is the least strong security protocol?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [nipu bhai mcq clouditorg exam]*  
   (a) SFTP  
   (b) SMTP  
   (c) SSL  
   (d) HTTP

   answer: d — HTTP  
   explanation: HTTP sends everything in clear text with no encryption or authentication at all; SFTP and SSL are secure, and SMTP though also plaintext is a mail transfer protocol.

8. **Which of the items listed below is the least strong security protocol?** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 482], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 898]*  
   (a) SFTP  
   (b) SMTP  
   (c) SSL  
   (d) HTTPS

   answer: b — SMTP  
   explanation: SMTP as originally defined sends mail in clear text with no encryption or authentication, so it is the weakest of the four. SFTP, SSL and HTTPS all encrypt what they carry.

9. **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Network Layer

   answer: Network Layer  
   explanation: IPsec protects IP packets themselves, so it operates at layer 3 and secures every protocol running above it.

10. **In which layer does IPsec work?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Network layer (Layer 3)**

   IPsec (Internet Protocol Security) secures IP packets themselves. It adds authentication (AH) and encryption (ESP) at the IP level, so it works at the network layer of the OSI model. This is why it can protect any traffic above it (TCP, UDP, etc.) and is widely used for VPNs.

11. **Which protocol in data encryption of Network level?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) HTTPs  
   (b) DNS  
   (c) SMTP  
   (d) FTP

   answer: a — HTTPs  
   explanation: HTTPS is the only listed protocol that encrypts data in transit (HTTP inside TLS); DNS, SMTP and FTP send data in the clear, so it is the intended answer even though TLS strictly sits above the network layer.

12. **What does https mean?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   A) Hypertext Transfer Protocol Secure  
   B) Hypertext Transfer Protocol System  
   C) Hypertext Transfer Protocol Service  
   D) Hypertext Transfer Protocol Sense

   answer: A — Hypertext Transfer Protocol Secure  
   explanation: HTTPS is HTTP carried over an encrypted TLS connection.

13. **Which of the following is a secure way to transfer files from one device to another?** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*  
   a. SFTP  
   b. SNMPv3  
   c. TFTP  
   d. FTP

   answer: a — SFTP  
   explanation: SFTP runs file transfer inside an SSH session, so credentials and data are encrypted; FTP and TFTP send everything in clear text.

14. **Which of the following standards provides port authentication?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. 802.1x  
   b. 802.11  
   c. 802.19  
   d. 802.2

   answer: a — 802.1x  
   explanation: IEEE 802.1X provides port-based network access control, forcing authentication before a switch port passes traffic.

15. **Which of the following protocols has similar functionality to Telnet but operates more securely than Telnet?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. TFTP  
   b. SSH  
   c. SNAT  
   d. RSH

   answer: b — SSH  
   explanation: SSH gives the same remote shell as Telnet but encrypts the whole session, including the login.

16. **Which of the following protocols is the MOST secure for transferring network device configurations?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. TFTP  
   b. FTP  
   c. SCP  
   d. RCP

   answer: c — SCP  
   explanation: SCP copies files over an encrypted SSH channel; TFTP, FTP and RCP all transfer in clear text.

17. **Which of the following connections methods is considered secure?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. HTTP  
   b. RCP  
   c. HTTPS  
   d. TELNET

   answer: c — HTTPS  
   explanation: HTTPS encrypts the session with TLS, while HTTP, RCP and Telnet send data and passwords in plain text.

18. **Which of the following protocols is used together with HTTP in HTTPS?** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) SHA  
   (b) SSH  
   (c) TLS  
   (d) VPN

   answer: c — TLS  
   explanation: HTTPS (HyperText Transfer Protocol Secure) = HTTP + TLS TLS (Transport Layer Security) provides: Encryption → keeps data private Authentication → verifies server identity Data integrity → ensures data is not altered in transit SHA → a hashing algorithm, not a protocol SSH → secure shell for remote login VPN → creates a private network over the internet, not directly part of HTTPS

## Security Principles (CIA Triad) (18)

### Security Principles (CIA Triad) (17)

1. **Which mechanism determines what an authenticated user is allowed to do?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Authentication  
   B) Authorization  
   C) Accounting  
   D) Auditing

   answer: B — Authorization  
   explanation: Authentication verifies identity; authorization determines permitted actions; accounting tracks usage and activity; auditing reviews records.

2. **What does the CIA Triad stand for in cybersecurity?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Control, Intelligence, Authentication  
   B) Confidentiality, Integrity, Availability  
   C) Cryptography, Inspection, Authorization  
   D) Compliance, Identity, Auditing

   answer: B — Confidentiality, Integrity, Availability  
   explanation: These are the three core information-security objectives: prevent unauthorized disclosure, prevent improper modification, and ensure access when needed.

3. **A logged-in user with a "viewer" role receives HTTP 403 on an admin page. Which concept denied access?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Authentication  
   (b) Encryption  
   (c) Hashing  
   (d) Authorization

   answer: d — Authorization  
   explanation: The user is already logged in (authenticated), but the viewer role does not have permission to access the admin page. Therefore, access is denied by Authorization, resulting in HTTP 403 Forbidden. 401 = Authentication problem. 403 = Authorization/permission problem.

4. **What is the principle of least privilege?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Every user receives administrator access  
   (b) All services must run as root  
   (c) Users and processes receive only the permissions necessary for their tasks  
   (d) Passwords should never expire

   answer: c — Users and processes receive only the permissions necessary for their tasks  
   explanation: The Principle of Least Privilege (PoLP) is a core information security concept which dictates that any user, program, or process should have only the bare minimum privileges necessary to complete its function. This minimizes the security risk and limits the potential damage from accidents, bugs, or malicious attacks.

5. **Which of the following is the most secure practice for protecting a computer system?** *[nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804], [Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Share passwords with colleagues.  
   (b) Disable antivirus software.  
   (c) Regularly update the operating system.  
   (d) Use the same password for every account.

   answer: c — Regularly update the operating system.
   explanation: Regular updates patch known vulnerabilities.

6. **Which of the following is the best practice before installing new software on a bank computer?** *[nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 805], [Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Disable the firewall permanently.  
   (b) Verify that the software is from a trusted source.  
   (c) Turn off the antivirus permanently.  
   (d) Remove all existing software.

   answer: b — Verify that the software is from a trusted source.
   explanation: Software should be verified to come from a trusted source.

7. **Which of the following best describes the CIA Triad in information security?** *[Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Confidentiality, Integrity, Availability  
   (b) Confidentiality, Internet, Authentication  
   (c) Communication, Integrity, Access  
   (d) Cryptography, Identification, Authorization

   answer: a — Confidentiality, Integrity, Availability  
   explanation: The CIA Triad stands for Confidentiality, Integrity and Availability - the three goals every security control serves.

8. **Which of the following is an example of "something you are" in authentication?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Password  
   (b) Smart Card  
   (c) Fingerprint  
   (d) PIN

   answer: c — Fingerprint  
   explanation: c \*\*Something you are:\*\* This refers to unique physical or biological characteristics (biometrics). A \*\*fingerprint\*\* is an inherent physical trait unique to you, making it a perfect example of this factor. Other examples include facial recognition, iris scans, and voice patterns. \*\*(a) Password: "something you know"\*\* \*\*(b) Smart Card: "something you have"\*\* \*\*(d) PIN: "something you know"\*\*

9. **What are the physical security measures in a data center to prevent data hacking?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) Encryption and Firewall  
   (b) Data backup and RAID configuration  
   (c) Antivirus and Password policy  
   (d) Fingerprint-based access control and CCTV surveillance

   answer: d — Fingerprint-based access control and CCTV surveillance  
   explanation: ## Combined Bank — Senior Officer (IT)-(10225) — 22.05.2026

10. **What is Two-Factor Authentication?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 517], [Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) A security process that requires two different methods of verification  
   (b) A method of creating two user accounts  
   (c) A technique used to store two copies of data  
   (d) A process of using two passwords only

   answer: a — A security process that requires two different methods of verification
   explanation: 2FA requires two different factors, such as a password and an OTP.

11. **In the CIA Triad, what does "A" stand for?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) Authentication  
   (b) Availability  
   (c) Authorization  
   (d) Access Control

   answer: b — Availability  
   explanation: CIA Triad has three terms, C = Confidentiality, I = Integrity, A = Availability.

12. **Which of the following is an Administrative Control?** *[nipu bhai mcq clouditorg exam], [Officer (IT) 2026 nipu bhai mcq 526], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) Security Guards  
   (b) User Training Program  
   (c) Smart Cards  
   (d) Encryption

   answer: b — User Training Program
   explanation: Administrative controls are policies and procedures such as training programs; guards are physical and encryption is technical. (The PDF gives no answer for this question.)

13. **Which concept ensures that a sender cannot deny having sent a message?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Non-repudiation  
   (d) Availability

   answer: c — Non-repudiation  
   explanation: \*\*Confidentiality:\*\* Ensures data is accessible only to authorized users. Integrity: Ensures data is not altered during transmission. \*\*Non-repudiation (Correct):\*\* Ensures sender cannot deny sending the message. Availability: Ensures systems and data are accessible when needed.

14. **Which of the following statements best describes how the principle would be broken if a computer was no longer accessible?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 896]*  
   (a) Availability  
   (b) Access control  
   (c) Confidentiality  
   (d) All of the above

   answer: a — Availability  
   explanation: Availability means authorised users can reach the system when needed, so an inaccessible computer breaks exactly that principle.

15. **ACL (Access Control List) এর দুটি প্রধান ধরন হল?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Standard and Extended  
   B) Standard and Specialized  
   C) Extended and Specialized  
   D) Standard and IEEE

   answer: A — Standard and Extended  
   explanation: A standard ACL filters only on the source address, while an extended ACL can also match destination, protocol and port.

16. **Cyber security Triad means-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   a) Confidentiality, Reliability and Availability  
   b) Confidentiality, Reliability and Accessibility  
   c) Confidentiality, Integrity and Availability  
   d) Privacy, Integrity and Approachability

   answer: c — Confidentiality, Integrity and Availability  
   explanation: The CIA triad is the core security model: keep data secret, keep it unaltered, and keep it reachable.

17. **Special set of characters that computer associates with specific user identification is classified as ____.** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) password  
   B) identity code  
   C) inquiry code  
   D) dump code

   answer: A — password  
   explanation: A password is the secret string a system links to a particular user ID to authenticate that user.

### Off-topic / Misplaced (1)

1. **Issuance of cash through terminal outside bank is an example of-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) terminals  
   B) interfaces  
   C) hardware devices  
   D) telecommunication

   answer: A — terminals  
   explanation: An ATM is a remote terminal that connects to the bank's system to dispense cash away from the branch.

## Malware & Security Threats (11)

1. **Which malware encrypts files and demands payment?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Spyware  
   B) Adware  
   C) Ransomware  
   D) Rootkit

   answer: C — Ransomware  
   explanation: Ransomware denies access to data, commonly by encryption, and demands a ransom.

2. **Which phase of Incident Response removes malware from infected systems?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Preparation  
   (b) Containment  
   (c) Eradication  
   (d) Recovery

   answer: c — Eradication  
   explanation: The \*\*Eradication\*\* phase of incident response removes malware and other threats from infected systems.

3. **Software downloaded from internet and installed that is malicious is called-** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Malware

   answer: Malware  
   explanation: Malware is any software written to damage a system or steal data, and it often arrives disguised as a normal download.

4. **Malicious software that is downloaded from the internet and installed is called –** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Malware (malicious software)**

   Malware is any software made to harm a computer, steal data or take control of a system. Viruses, worms, trojans, spyware and ransomware are all types of malware, and they are often downloaded and installed from the internet without the user knowing.

5. **এন্টি ভাইরাস কি?** *[BPSC Instructor 31.10.2022 compact it 67 (ET: N/A)]*  
   (ক) সফটওয়্যার  
   (খ) ম্যালওয়্যার  
   (গ) হার্ডওয়্যার  
   (ঘ) সিস্টেম সফটওয়্যার  
   **উত্তর: ক**

   answer: ক — সফটওয়্যার  
   explanation: Antivirus is a utility program that scans for and removes malicious code, so it is software.

6. **নিচের কোনটি Antivirus নয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Norton  
   B) MCAfee  
   C) Dr. Solomon toolkit  
   D) Security Point

   answer: D — Security Point  
   explanation: Norton, McAfee and Dr. Solomon's Toolkit are real antivirus products; Security Point is not.

7. **Which of the following is not antivirus software?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 510], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 525]*  
   A) Win-pro  
   B) AVG  
   C) McAfee  
   D) Symantec

   answer: A — Win-pro  
   explanation: AVG, McAfee and Symantec are antivirus vendors; Win-pro is not an antivirus product.

8. **Which of the following is not a malware?** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)], [nipu bhai mcq clouditorg exam], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 509], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 525], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Virus  
   B) Worm  
   C) Bug  
   D) Trojan horse

   answer: C — Bug  
   explanation: A bug is an accidental programming defect, while viruses, worms and Trojans are deliberately written malicious software.

9. **Trojan can be introduced through-** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Internet browsing  
   B) Database accessing  
   C) Emails  
   D) Troubleshooting

   answer: C — Emails  
   explanation: Trojans commonly arrive as an email attachment or link that looks harmless and installs the payload when opened.

10. **Elaboration of VIRUS is ------------** *[nipu bhai mcq clouditorg exam], [Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 nipu bhai mcq 510], [Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 nipu bhai mcq 525], [Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Versatile Information Research Under Seize  
   (b) Vital Information Resources Under Seize.  
   (c) Volume of information Resource under Seize  
   (d) Video Information Resource Under Seize

   answer: b — Vital Information Resources Under Seize.
   explanation: VIRUS is commonly expanded as Vital Information Resources Under Seize.

11. **Computer virus is a ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Animal  
   b. Hardware  
   c. Program  
   d. Machine

   answer: c — Program  
   explanation: A computer virus is a program that attaches itself to other files and copies itself when they run.

## Cyber Ethics & Cyber Law (8)

### Cyber Ethics & Cyber Law (6)

1. **What are computer crimes conducted using the Internet called?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) Cyber Crimes  
   (b) Computer Hardware Crimes  
   (c) Software Errors  
   (d) Network Maintenance

   answer: a — Cyber Crimes
   explanation: Crimes carried out over the Internet are cyber crimes.

2. **Which of the following describes investigating moral conduct concerning the digital media landscape?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 2024 nipu bhai mcq 525], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) Cyber law  
   (b) Cyber safety  
   (c) Cyber ethics  
   (d) Cyber security

   answer: c — Cyber ethics  
   explanation: Cyber ethics studies right and wrong behaviour online — privacy, plagiarism, sharing and conduct — while cyber law is the legal side and cyber security the technical one.

3. **What are hackers who find bugs and vulnerabilities called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** White hat hacker.

   answer: White hat hacker  
   explanation: White hat (ethical) hackers test systems with permission and report the bugs and vulnerabilities they find so they can be fixed.

4. **What are hackers called who find bugs and vulnerabilities (to fix them)?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: White hat hackers (ethical hackers)**

   White hat hackers find bugs and security holes with permission and report them so they can be fixed. Black hat hackers exploit vulnerabilities for harm or profit, and grey hat hackers fall in between.

5. **Which year declared Cybersecurity act in Bangladesh?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*  
   (a) 2016  
   (b) 2018  
   (c) 2012  
   (d) 2008

   answer: b — 2018  
   explanation: Bangladesh enacted the Digital Security Act in 2018, which was later replaced by the Cyber Security Act 2023.

6. **Which of the following protected by copyright ACT?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*  
   (a) Intellectual property  
   (b) Original work of authorship  
   (c) Software  
   (d) All

   answer: d — All  
   explanation: Copyright covers original works of authorship, and software and other intellectual property fall under that protection.

### Off-topic / Misplaced (2)

1. **A student breaks the door of a professor's office to obtain a copy of the next day's examination. Define the type of security attack in this case.** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Snooping  
   b) Repudiation  
   c) Masquerading  
   d) Replaying

   answer: a — Snooping  
   explanation: The student gains unauthorised access to data he is not allowed to see, which attacks confidentiality — that is snooping.

2. **Which one of the following is the reason for “Cyberchondria”?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) excessive typing  
   B) watching for long hour  
   C) excessive anxiety due to online search  
   D) radiation

   answer: C — excessive anxiety due to online search  
   explanation: Cyberchondria is the health anxiety people develop after repeatedly searching symptoms online and reading the worst possible diagnoses.

## Web Security Vulnerabilities (8)

1. **The most effective primary defense against SQL injection is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Parameterized queries  
   (b) Longer passwords  
   (c) Longer session timeouts  
   (d) Disabling cookies

   answer: a — Parameterized queries  
   explanation: Parameterized queries → also called prepared statements are the most effective primary defense against SQL injection. It prevents user input from being interpreted as executable SQL code. Longer passwords → Improve password security. Longer session timeouts → Do not prevent SQL injection. Disabling cookies → Does not prevent SQL injection.

2. **Which attack tricks a browser into sending an authenticated request?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) XSS  
   (b) CSRF  
   (c) DDoS  
   (d) Brute force

   answer: b — CSRF  
   explanation: CSRF (Cross-Site Request Forgery) tricks a user's browser into sending an unwanted, authenticated request to a website where the user is already logged in.

3. **If data is stored in a SQL database, which attack is possible to hack the data?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Phishing Attack  
   (b) SQL Injection Attack  
   (c) DDoS Attack  
   (d) Man-in-the-Middle Attack

   answer: b — SQL Injection Attack
   explanation: SQL injection inserts SQL code through input to manipulate the database.

4. **How can we prevent SQL Injection Attack?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) Show the database error to the users  
   b) Use input validation  
   c) Use the user input directly  
   d) Do not remove potential malicious code

   answer: b — Use input validation  
   explanation: Validating input and using parameterised queries keeps user text as data instead of executable SQL.

5. **A database can be hacked by-** *[Sonali and Janata Bank Assistant Database Administrator 25.09.2021 compact it 110 (ET: N/A)]*  
   a) Exploiting weak passwords  
   b) SQL Injection  
   c) Delivering a Trojan  
   d) All of the above

   answer: d — All of the above  
   explanation: Weak passwords, SQL injection and a Trojan on the server are all routes an attacker uses to reach a database.

6. **Which tool could be used for detecting vulnerability through SQL injection?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) nmap  
   B) metasploit  
   C) bit defender  
   D) UML

   answer: B — metasploit  
   explanation: Metasploit carries SQL injection modules for probing and exploiting database flaws; nmap only scans ports and Bitdefender is antivirus.

7. **Which tool could be used for detecting vulnerability through SQL injection?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [nipu bhai mcq 510]*  
   (a) Nmap  
   (b) Metasploit  
   (c) Bitdefender  
   (d) UML

   answer: b — Metasploit  
   explanation: **Metasploit** is the world's most used penetration-testing framework; it has modules to find and exploit weaknesses such as **SQL injection** in web applications. Nmap is mainly a network/port scanner, Bitdefender is an antivirus, and UML is a modelling language, not a security tool.

8. **Which tool could be used for detecting vulnerability through SQL Injection?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) Nmap  
   B) Metasploit  
   C) Bitdefender  
   D) UML

   answer: B — Metasploit  
   explanation: Metasploit is the penetration-testing framework used to find and exploit SQL injection vulnerabilities.

## Email Security & Spam (2)

1. **What kind of encryption is used for securing emails in transit?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) Symmetric Encryption  
   (b) Asymmetric Encryption  
   (c) TLS (Transport Layer Security)  
   (d) Hashing

   answer: c — TLS (Transport Layer Security)  
   explanation: Mail servers use STARTTLS to negotiate a TLS channel, so the message is encrypted while it travels between servers.

2. **An unsolicited e-mail message sent to many recipients at once is a-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 909]*  
   (a) worm  
   (b) virus  
   (c) threat  
   (d) spam

   answer: d — spam  
   explanation: Spam is unsolicited bulk email sent to many recipients at once.
