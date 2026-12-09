<!-- TOC START -->
**Table of Contents** — 7 subtopics · 72 questions

MCQ **practice questions** for **Computer Network Security** — with answers and explanations. These came from no real exam, so they are kept out of `all-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Cyber Attacks & Threats (36)](#cyber-attacks--threats-36)
- [Security Principles (CIA Triad) (12)](#security-principles-cia-triad-12)
- [Cryptography (12)](#cryptography-12)
- [Malware & Security Threats (6)](#malware--security-threats-6)
- [Security Protocols (4)](#security-protocols-4)
- [Cyber Ethics & Cyber Law (1)](#cyber-ethics--cyber-law-1)
- [Web Security Vulnerabilities (1)](#web-security-vulnerabilities-1)

<!-- TOC END -->

---

## Cyber Attacks & Threats (36)


1. **An attack that floods a server with traffic from many sources is** *[nipu bhai mcq clouditorg exam]*  
   (a) phishing  
   (b) SQL injection  
   (c) DDoS  
   (d) spoofing

   answer: c — DDoS
   explanation: Distributed Denial of Service.

2. **Inserting malicious SQL code through an input field is** *[nipu bhai mcq clouditorg exam]*  
   (a) DDoS  
   (b) SQL injection  
   (c) man-in-the-middle  
   (d) ransomware

   answer: b — SQL injection
   explanation: It attacks the database through unsafe input.

3. **Sending fake emails to trick users into giving passwords is** *[nipu bhai mcq clouditorg exam]*  
   (a) phishing  
   (b) sniffing  
   (c) DDoS  
   (d) brute force

   answer: a — phishing
   explanation: Phishing uses social engineering.

4. **An attacker sits between the sender and receiver and captures the information and retransmits it to the receiver after some time without altering the information. This attack is called as?** *[nipu bhai mcq clouditorg exam]*  
   (a) Simple attack  
   (b) Denial of service attack  
   (c) Masquerade attack  
   (d) Complex attack

   answer: b — Denial of service attack
   explanation: Per the PDF key: Denial of service attack. Note: the description matches a replay attack, which is not listed, so this key looks doubtful.

5. **An attacker puts false entries into a DNS server's cache so that users who type a real website name are sent to a fake site. This is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) DNS poisoning  
   (b) Packet sniffing  
   (c) Replay attack  
   (d) Brute force attack

   answer: a — DNS poisoning
   explanation: DNS poisoning (spoofing) gives false name-to-IP answers; DNSSEC helps to prevent it.

6. **In IP spoofing, what does the attacker fake?** *[nipu bhai mcq clouditorg exam]*  
   (a) The user's password  
   (b) The source IP address of the packets  
   (c) The hash value  
   (d) The encryption key

   answer: b — The source IP address of the packets
   explanation: The attacker changes the source IP to hide their identity or pretend to be a trusted machine.

7. **Which pairing of attack type and example is correct?** *[nipu bhai mcq clouditorg exam]*  
   (a) Passive: packet sniffing; Active: man-in-the-middle  
   (b) Passive: MITM; Active: eavesdropping  
   (c) Passive: DoS; Active: eavesdropping  
   (d) Passive: replay; Active: sniffing

   answer: a — Passive: packet sniffing; Active: man-in-the-middle
   explanation: Passive attacks only listen (sniffing, eavesdropping); active attacks change data or disturb the service (DoS, MITM, replay, spoofing).

8. **An attacker steals a logged-in user's session ID through XSS and then acts as that user without knowing the password. This attack is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Ransomware  
   (b) Session hijacking  
   (c) Brute force attack  
   (d) Phishing

   answer: b — Session hijacking
   explanation: Session hijacking steals the session ID or cookie; HTTPS, HttpOnly/Secure cookies, timeouts and a new session ID after login are the defences.

9. **Which of the following is a passive attack?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) DoS  
   (b) IP spoofing  
   (c) Packet sniffing  
   (d) Replay attack

   answer: c — Packet sniffing
   explanation: A passive attack only listens or watches; it does not change data or disturb the service.

10. **Which of the following is an active attack?** *[nipu bhai mcq clouditorg exam]*  
   (a) Eavesdropping  
   (b) Packet sniffing  
   (c) Traffic monitoring  
   (d) Replay attack

   answer: d — Replay attack
   explanation: Active attacks change data or disturb the service; replay resends an old valid message.

11. **What is the main difference between DoS and DDoS?** *[nipu bhai mcq clouditorg exam]*  
   (a) DoS is always stronger  
   (b) DDoS uses only one source  
   (c) DDoS encrypts data  
   (d) DDoS uses many sources at the same time

   answer: d — DDoS uses many sources at the same time
   explanation: A DDoS attack is launched from many computers, often a botnet.

12. **Which protection helps most against a man-in-the-middle (MITM) attack?** *[nipu bhai mcq clouditorg exam]*  
   (a) HTTP  
   (b) HTTPS/TLS  
   (c) FTP  
   (d) Telnet

   answer: b — HTTPS/TLS
   explanation: TLS with a valid certificate encrypts the traffic and authenticates the server.

13. **Phishing is:** *[nipu bhai mcq clouditorg exam]*  
   (a) A method of data compression  
   (b) A type of hardware failure  
   (c) A backup technique  
   (d) A fake email or website that tricks users into giving secret information

   answer: d — A fake email or website that tricks users into giving secret information
   explanation: Phishing uses fake messages or sites that look real to steal passwords or card numbers.

14. **Why are passive attacks such as sniffing hard to notice?** *[nipu bhai mcq clouditorg exam]*  
   (a) They always delete log files  
   (b) They do not change the data or disturb the service  
   (c) They only happen at night  
   (d) They use very large amounts of bandwidth

   answer: b — They do not change the data or disturb the service
   explanation: The victim sees no change; encryption is the main defence.

15. **An attacker records a valid payment request and sends it again later. Which control stops this even if the message is encrypted?** *[nipu bhai mcq clouditorg exam]*  
   (a) A proxy cache  
   (b) A nonce or timestamp  
   (c) A bigger hard disk  
   (d) A longer password

   answer: b — A nonce or timestamp
   explanation: Nonces, timestamps or sequence numbers make an old message be rejected.

16. **ARP spoofing can be carried out only by an attacker who is:** *[nipu bhai mcq clouditorg exam]*  
   (a) In the same local network (LAN)  
   (b) Anywhere on the internet  
   (c) Only inside the DNS server  
   (d) Only on the web server

   answer: a — In the same local network (LAN)
   explanation: ARP works at Layer 2 inside a LAN and has no authentication.

17. **Why is a DDoS attack harder to stop than a simple DoS attack with IP-based blocking?** *[nipu bhai mcq clouditorg exam]*  
   (a) It uses stronger encryption  
   (b) The traffic comes from thousands of different IP addresses  
   (c) It never uses a botnet  
   (d) It only targets one port

   answer: b — The traffic comes from thousands of different IP addresses
   explanation: Blocking one source does not help when the attack is spread over many sources; CDN, scrubbing and rate limiting are used.

18. **A DDoS attack makes a website unreachable but steals no data. It is best classified as:** *[nipu bhai mcq clouditorg exam]*  
   (a) An active attack on availability  
   (b) An active attack on integrity  
   (c) A passive attack on availability  
   (d) A passive attack on confidentiality

   answer: a — An active attack on availability
   explanation: DDoS disturbs the service (active) and hits the Availability goal of the CIA Triad.

19. **A firewall** *[nipu bhai mcq clouditorg exam]*  
   (a) stores user emails  
   (b) converts names to IP  
   (c) filters network traffic using security rules  
   (d) gives IP addresses

   answer: c — filters network traffic using security rules
   explanation: It allows or blocks traffic.

20. **What is Firewall?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) A device used for printing documents  
   (b) A network security system that filters network traffic  
   (c) A software used for creating presentations  
   (d) A device used for storing data

   answer: b — A network security system that filters network traffic
   explanation: A firewall filters network traffic using rules.

21. **Where is a firewall normally placed?** *[nipu bhai mcq clouditorg exam]*  
   (a) Between a trusted network and an untrusted network (like the internet)  
   (b) Between the keyboard and the monitor  
   (c) Only on the printer  
   (d) Inside the CPU

   answer: a — Between a trusted network and an untrusted network (like the internet)
   explanation: A firewall filters the traffic that passes between the inside network and the outside network using rules.

22. **Which system monitors the activity of a single computer (host) and alerts about suspicious behaviour?** *[nipu bhai mcq clouditorg exam]*  
   (a) HIDS  
   (b) NIDS  
   (c) WAF  
   (d) VPN

   answer: a — HIDS
   explanation: HIDS watches one host; NIDS watches a whole network.

23. **Which device stands between users and the internet, can hide the user's IP address and store web pages in a cache?** *[nipu bhai mcq clouditorg exam]*  
   (a) Proxy server  
   (b) Hub  
   (c) Modem  
   (d) Repeater

   answer: a — Proxy server
   explanation: A (forward) proxy sends requests on behalf of users, hides their IP, caches pages and can filter websites.

24. **What is the main job of a firewall?** *[nipu bhai mcq clouditorg exam]*  
   (a) To encrypt all files  
   (b) To allow or block network traffic using rules  
   (c) To remove viruses from files  
   (d) To speed up the internet

   answer: b — To allow or block network traffic using rules
   explanation: A firewall sits between a trusted and an untrusted network and filters traffic by rules.

25. **An IDS (Intrusion Detection System) will:** *[nipu bhai mcq clouditorg exam]*  
   (a) Detect suspicious activity and send an alert  
   (b) Encrypt the traffic  
   (c) Automatically block every attack  
   (d) Assign IP addresses

   answer: a — Detect suspicious activity and send an alert
   explanation: IDS is passive: it detects and alerts but does not stop the attack.

26. **Which device detects an attack and also blocks it automatically?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Sniffer  
   (c) IPS  
   (d) IDS

   answer: c — IPS
   explanation: An IPS sits inline in the traffic path, so it can block the malicious traffic.

27. **Why can an IPS block an attack while an IDS only raises an alert?** *[nipu bhai mcq clouditorg exam]*  
   (a) An IDS cannot read packets  
   (b) An IPS sits inline in the traffic path  
   (c) An IDS works only on Wi-Fi  
   (d) An IPS uses a bigger hard disk

   answer: b — An IPS sits inline in the traffic path
   explanation: Because all traffic passes through the IPS, it can drop malicious packets automatically; an IDS only watches and reports.

28. **Which security tool is specially designed to protect web applications from attacks like SQL injection and XSS?** *[nipu bhai mcq clouditorg exam]*  
   (a) WAF  
   (b) ARP  
   (c) DHCP  
   (d) NAT

   answer: a — WAF
   explanation: A Web Application Firewall inspects HTTP/HTTPS requests to web apps.

29. **A reverse proxy is placed:** *[nipu bhai mcq clouditorg exam]*  
   (a) In front of servers to protect them and share the load  
   (b) Inside the CPU  
   (c) Between users and their own laptop  
   (d) Only on mobile phones

   answer: a — In front of servers to protect them and share the load
   explanation: A reverse proxy receives outside requests for the real servers and can balance the load.

30. **Which firewall type adds deep packet inspection (DPI) and threat prevention?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Repeater  
   (c) NGFW  
   (d) Packet-filtering firewall

   answer: c — NGFW
   explanation: A Next-Generation Firewall combines DPI, IPS and application control.

31. **A stateful firewall differs from a simple packet filter because it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Never blocks anything  
   (b) Only checks the MAC address  
   (c) Remembers active connections  
   (d) Encrypts every packet

   answer: c — Remembers active connections
   explanation: A stateful firewall tracks the connection state and allows only valid replies.

32. **Which detection method can discover new, previously unknown attacks, but may also produce more false alarms?** *[nipu bhai mcq clouditorg exam]*  
   (a) Anomaly-based detection  
   (b) Port-based filtering  
   (c) Signature-based detection  
   (d) MAC-based filtering

   answer: a — Anomaly-based detection
   explanation: Anomaly-based systems flag unusual behaviour; signature-based systems only match known patterns.

33. **A company's web application is being hit by SQL injection attempts over HTTPS. Which device is the best fit to block these requests?** *[nipu bhai mcq clouditorg exam]*  
   (a) A basic packet-filtering firewall  
   (b) A repeater  
   (c) A WAF  
   (d) A hub

   answer: c — A WAF
   explanation: A packet filter checks only headers (IP/port); a WAF understands HTTP content and can detect injection.

34. **Which statement about IDS and IPS is correct?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Both only block  
   (b) IDS detects and alerts; IPS detects and blocks  
   (c) Both only alert  
   (d) IDS blocks, IPS only alerts

   answer: b — IDS detects and alerts; IPS detects and blocks  
   explanation: An IPS sits inline and can block attacks automatically.

35. **Which pair consists of two active attacks?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Eavesdropping and replay  
   (b) Man-in-the-middle and replay  
   (c) Packet sniffing and MITM  
   (d) Sniffing and eavesdropping

   answer: b — Man-in-the-middle and replay  
   explanation: Active attacks change data or disturb the service; sniffing and eavesdropping are passive.

36. **Which control stops a replay attack even when the message is encrypted?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) A nonce or timestamp  
   (b) A longer key  
   (c) A bigger firewall rule set  
   (d) A proxy cache

   answer: a — A nonce or timestamp  
   explanation: Nonces and timestamps make the receiver reject an old, repeated message.

## Security Principles (CIA Triad) (12)


1. **The CIA triad stands for** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Control, Identity, Access  
   (b) Cipher, Integrity, Authentication  
   (c) Confidentiality, Identity, Authorization  
   (d) Confidentiality, Integrity, Availability

   answer: d — Confidentiality, Integrity, Availability
   explanation: The three basic goals of security.

2. **Which of the following is the most secure practice for protecting a computer system?** *[nipu bhai mcq clouditorg exam]*  
   (a) Share passwords with colleagues.  
   (b) Disable antivirus software.  
   (c) Regularly update the operating system.  
   (d) Use the same password for every account.

   answer: c — Regularly update the operating system.
   explanation: Regular updates patch known vulnerabilities.

3. **Which of the following is the best practice before installing new software on a bank computer?** *[nipu bhai mcq clouditorg exam]*  
   (a) Disable the firewall permanently.  
   (b) Verify that the software is from a trusted source.  
   (c) Turn off the antivirus permanently.  
   (d) Remove all existing software.

   answer: b — Verify that the software is from a trusted source.
   explanation: Software should be verified to come from a trusted source.

4. **What is Two-Factor Authentication?** *[nipu bhai mcq clouditorg exam]*  
   (a) A security process that requires two different methods of verification  
   (b) A method of creating two user accounts  
   (c) A technique used to store two copies of data  
   (d) A process of using two passwords only

   answer: a — A security process that requires two different methods of verification
   explanation: 2FA requires two different factors, such as a password and an OTP.

5. **Which of the following is an Administrative Control?** *[nipu bhai mcq clouditorg exam]*  
   (a) Security Guards  
   (b) User Training Program  
   (c) Smart Cards  
   (d) Encryption

   answer: b — User Training Program
   explanation: Administrative controls are policies and procedures such as training programs; guards are physical and encryption is technical. (The PDF gives no answer for this question.)

6. **Encryption mainly protects which goal of the CIA Triad?** *[nipu bhai mcq clouditorg exam]*  
   (a) Accounting  
   (b) Confidentiality  
   (c) Availability  
   (d) Integrity

   answer: b — Confidentiality
   explanation: Encryption keeps data secret from unauthorized people, which is confidentiality.

7. **Which of the following is NOT one of the three goals of the CIA Triad?** *[nipu bhai mcq clouditorg exam]*  
   (a) Availability  
   (b) Authorization  
   (c) Integrity  
   (d) Confidentiality

   answer: b — Authorization
   explanation: The CIA Triad stands for Confidentiality, Integrity and Availability. Authorization is an access-control step, not a CIA goal.

8. **An attacker secretly changes the balance in a bank record. Which CIA goal is violated?** *[nipu bhai mcq clouditorg exam]*  
   (a) Integrity  
   (b) Authentication  
   (c) Confidentiality  
   (d) Availability

   answer: a — Integrity
   explanation: Integrity means data stays correct and is not changed without permission.

9. **Regular backups and redundant servers mainly support which CIA goal?** *[nipu bhai mcq clouditorg exam]*  
   (a) Non-repudiation  
   (b) Integrity  
   (c) Confidentiality  
   (d) Availability

   answer: d — Availability
   explanation: Backup and redundancy keep data and systems ready when needed.

10. **Which comes first in a secure login process?** *[nipu bhai mcq clouditorg exam]*  
   (a) Authorization, then authentication  
   (b) Both at the same time  
   (c) Neither is needed  
   (d) Authentication, then authorization

   answer: d — Authentication, then authorization
   explanation: The system first checks who you are (authentication) and then decides what you may do (authorization).

11. **A DoS attack mainly affects which goal of the CIA triad?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Authentication  
   (b) Integrity  
   (c) Availability  
   (d) Confidentiality

   answer: c — Availability  
   explanation: DoS makes the service unavailable to legitimate users.

12. **An attacker secretly changes the transaction amount while a message is in transit. This is an active attack that violates** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Non-repudiation only  
   (b) Confidentiality  
   (c) Availability  
   (d) Integrity

   answer: d — Integrity  
   explanation: Unauthorized modification of data in transit breaks data integrity.

## Cryptography (12)


1. **Which one is a symmetric-key algorithm?** *[nipu bhai mcq clouditorg exam]*  
   (a) RSA  
   (b) ECC  
   (c) DSA  
   (d) AES

   answer: d — AES
   explanation: Symmetric = same key to encrypt and decrypt.

2. **Which one is an asymmetric (public-key) algorithm?** *[nipu bhai mcq clouditorg exam]*  
   (a) AES  
   (b) DES  
   (c) RSA  
   (d) RC4

   answer: c — RSA
   explanation: RSA uses a public key and a private key.

3. **Which one is a hashing algorithm?** *[nipu bhai mcq clouditorg exam]*  
   (a) AES  
   (b) SHA-256  
   (c) RSA  
   (d) DES

   answer: b — SHA-256
   explanation: A hash is one-way; it is not for decryption.

4. **What of the following is a useful technique of Password security?** *[nipu bhai mcq clouditorg exam]*  
   (a) Storing passwords in a text file  
   (b) Encryption  
   (c) Salted Hash  
   (d) Plain text storage

   answer: c — Salted Hash
   explanation: Salted hashing stores passwords safely and defeats rainbow tables.

5. **Which cryptographic algorithm is asymmetric?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) DES  
   (b) AES  
   (c) Triple DES  
   (d) RSA

   answer: d — RSA
   explanation: RSA uses a public/private key pair; DES, AES and 3DES are symmetric.

6. **Which of the following is mainly used to check the integrity of a file?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) A VPN  
   (b) A firewall  
   (c) A proxy server  
   (d) A hash function (e.g. SHA-256)

   answer: d — A hash function (e.g. SHA-256)
   explanation: If the hash of a file changes, the file has been altered.

7. **Which of the following is NOT provided by a digital signature alone?** *[nipu bhai mcq clouditorg exam]*  
   (a) Confidentiality  
   (b) Non-repudiation  
   (c) Authentication  
   (d) Integrity

   answer: a — Confidentiality
   explanation: A signature does not hide the message; it only proves who signed it and that it was not changed.

8. **Diffie-Hellman key exchange is vulnerable to a MITM attack unless:** *[nipu bhai mcq clouditorg exam]*  
   (a) The hash is removed  
   (b) It is used over HTTP  
   (c) Authentication is added  
   (d) The key is made shorter

   answer: c — Authentication is added
   explanation: Diffie-Hellman only creates a shared key and does not check identity.

9. **Which technique makes pre-computed rainbow table attacks on stored password hashes fail?** *[nipu bhai mcq clouditorg exam]*  
   (a) Using a larger monitor  
   (b) Using a proxy  
   (c) Clearing the cookies  
   (d) Adding a random salt before hashing

   answer: d — Adding a random salt before hashing
   explanation: A unique salt per password makes the pre-calculated hashes useless.

10. **A digital signature is created with the ____ and verified with the ____.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) shared key, shared key  
   (b) sender's private key, sender's public key  
   (c) receiver's public key, receiver's private key  
   (d) sender's public key, sender's private key

   answer: b — sender's private key, sender's public key  
   explanation: Sign with the private key; anyone can verify with the matching public key.

11. **RSA with p = 5, q = 11, e = 3 (so d = 27). Encrypting m = 4 gives the ciphertext** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 64  
   (b) 9  
   (c) 12  
   (d) 27

   answer: b — 9  
   explanation: n = 55; 4³ = 64; 64 mod 55 = 9.

12. **Diffie-Hellman with p = 23, g = 5, Alice's secret a = 4 and Bob's secret b = 3. The shared secret key is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 10  
   (b) 18  
   (c) 4  
   (d) 5

   answer: b — 18  
   explanation: A = 5⁴ mod 23 = 4, B = 5³ mod 23 = 10; key = B⁴ mod 23 = A³ mod 23 = 18.

## Malware & Security Threats (6)


1. **Elaboration of VIRUS is ------------** *[nipu bhai mcq clouditorg exam]*  
   (a) Versatile Information Research Under Seize  
   (b) Vital Information Resources Under Seize.  
   (c) Volume of information Resource under Seize  
   (d) Video Information Resource Under Seize

   answer: b — Vital Information Resources Under Seize.
   explanation: VIRUS is commonly expanded as Vital Information Resources Under Seize.

2. **The full form of Malware is ________** *[nipu bhai mcq clouditorg exam]*  
   (a) Malfunctioned Software  
   (b) Multipurpose Software  
   (c) Malicious Software  
   (d) Malfunctioning of Security

   answer: c — Malicious Software
   explanation: Malware = Malicious Software.

3. **------- is a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[nipu bhai mcq clouditorg exam]*  
   (a) Spyware  
   (b) Ransomware  
   (c) Cross-site Scripting  
   (d) Backdoor

   answer: d — Backdoor
   explanation: A backdoor lets an attacker get back into a compromised system remotely.

4. **Which malware spreads by itself across a network without needing a host file or user action?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Virus  
   (b) Trojan  
   (c) Worm  
   (d) Adware

   answer: c — Worm
   explanation: A virus needs a host file and user action; a worm self-replicates over the network.

5. **What is the best way to recover from a ransomware attack?** *[nipu bhai mcq clouditorg exam]*  
   (a) Add more RAM  
   (b) Restore from an offline backup  
   (c) Pay the ransom  
   (d) Defragment the disk

   answer: b — Restore from an offline backup
   explanation: A clean offline backup lets you restore files without paying the attackers.

6. **Ransomware is malware that:** *[nipu bhai mcq clouditorg exam]*  
   (a) Blocks only advertisements  
   (b) Speeds up the computer  
   (c) Encrypts the victim's files and demands payment  
   (d) Deletes only temporary files

   answer: c — Encrypts the victim's files and demands payment
   explanation: Attackers demand a ransom in exchange for the decryption key.

## Security Protocols (4)


1. **A VPN creates** *[nipu bhai mcq clouditorg exam]*  
   (a) a faster fibre cable  
   (b) a secure encrypted tunnel over a public network  
   (c) a new IP class  
   (d) a backup of the database

   answer: b — a secure encrypted tunnel over a public network
   explanation: VPN = Virtual Private Network.

2. **Which of these is commonly used for VPN?** *[nipu bhai mcq clouditorg exam]*  
   (a) IPsec  
   (b) SMTP  
   (c) DHCP  
   (d) FTP

   answer: a — IPsec
   explanation: IPsec, OpenVPN and SSL/TLS are common VPN technologies.

3. **Which of the following VPN protocols is considered weak and outdated?** *[nipu bhai mcq clouditorg exam]*  
   (a) IKEv2  
   (b) PPTP  
   (c) OpenVPN  
   (d) WireGuard

   answer: b — PPTP
   explanation: PPTP is old and weak; OpenVPN, WireGuard and IKEv2 are strong.

4. **A VPN mainly provides:** *[nipu bhai mcq clouditorg exam]*  
   (a) Virus scanning  
   (b) Extra storage  
   (c) An encrypted tunnel over a public network  
   (d) Faster disk access

   answer: c — An encrypted tunnel over a public network
   explanation: A VPN protects data from sniffing by encrypting it between the user and the network.

## Cyber Ethics & Cyber Law (1)


1. **What are computer crimes conducted using the Internet called?** *[nipu bhai mcq clouditorg exam]*  
   (a) Cyber Crimes  
   (b) Computer Hardware Crimes  
   (c) Software Errors  
   (d) Network Maintenance

   answer: a — Cyber Crimes
   explanation: Crimes carried out over the Internet are cyber crimes.

## Web Security Vulnerabilities (1)


1. **If data is stored in a SQL database, which attack is possible to hack the data?** *[nipu bhai mcq clouditorg exam]*  
   (a) Phishing Attack  
   (b) SQL Injection Attack  
   (c) DDoS Attack  
   (d) Man-in-the-Middle Attack

   answer: b — SQL Injection Attack
   explanation: SQL injection inserts SQL code through input to manipulate the database.
