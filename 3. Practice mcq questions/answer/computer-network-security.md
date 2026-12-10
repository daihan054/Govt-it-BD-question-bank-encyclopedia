<!-- TOC START -->
**Table of Contents** — 8 subtopics · 214 questions

MCQ **practice questions** for **Computer Network Security** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Cyber Attacks & Threats (79)](#cyber-attacks--threats-79)
- [Cryptography (70)](#cryptography-70)
- [Security Principles (CIA Triad) (34)](#security-principles-cia-triad-34)
- [Malware & Security Threats (11)](#malware--security-threats-11)
- [Security Devices & Firewalls (7)](#security-devices--firewalls-7)
- [Cyber Ethics & Cyber Law (5)](#cyber-ethics--cyber-law-5)
- [Security Protocols (4)](#security-protocols-4)
- [Web Security Vulnerabilities (4)](#web-security-vulnerabilities-4)

<!-- TOC END -->

---

## Cyber Attacks & Threats (79)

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

20. **Where is a firewall normally placed?** *[nipu bhai mcq clouditorg exam]*  
   (a) Between a trusted network and an untrusted network (like the internet)  
   (b) Between the keyboard and the monitor  
   (c) Only on the printer  
   (d) Inside the CPU

   answer: a — Between a trusted network and an untrusted network (like the internet)
   explanation: A firewall filters the traffic that passes between the inside network and the outside network using rules.

21. **Which system monitors the activity of a single computer (host) and alerts about suspicious behaviour?** *[nipu bhai mcq clouditorg exam]*  
   (a) HIDS  
   (b) NIDS  
   (c) WAF  
   (d) VPN

   answer: a — HIDS
   explanation: HIDS watches one host; NIDS watches a whole network.

22. **Which device stands between users and the internet, can hide the user's IP address and store web pages in a cache?** *[nipu bhai mcq clouditorg exam]*  
   (a) Proxy server  
   (b) Hub  
   (c) Modem  
   (d) Repeater

   answer: a — Proxy server
   explanation: A (forward) proxy sends requests on behalf of users, hides their IP, caches pages and can filter websites.

23. **What is the main job of a firewall?** *[nipu bhai mcq clouditorg exam]*  
   (a) To encrypt all files  
   (b) To allow or block network traffic using rules  
   (c) To remove viruses from files  
   (d) To speed up the internet

   answer: b — To allow or block network traffic using rules
   explanation: A firewall sits between a trusted and an untrusted network and filters traffic by rules.

24. **An IDS (Intrusion Detection System) will:** *[nipu bhai mcq clouditorg exam]*  
   (a) Detect suspicious activity and send an alert  
   (b) Encrypt the traffic  
   (c) Automatically block every attack  
   (d) Assign IP addresses

   answer: a — Detect suspicious activity and send an alert
   explanation: IDS is passive: it detects and alerts but does not stop the attack.

25. **Which device detects an attack and also blocks it automatically?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Sniffer  
   (c) IPS  
   (d) IDS

   answer: c — IPS
   explanation: An IPS sits inline in the traffic path, so it can block the malicious traffic.

26. **Why can an IPS block an attack while an IDS only raises an alert?** *[nipu bhai mcq clouditorg exam]*  
   (a) An IDS cannot read packets  
   (b) An IPS sits inline in the traffic path  
   (c) An IDS works only on Wi-Fi  
   (d) An IPS uses a bigger hard disk

   answer: b — An IPS sits inline in the traffic path
   explanation: Because all traffic passes through the IPS, it can drop malicious packets automatically; an IDS only watches and reports.

27. **Which security tool is specially designed to protect web applications from attacks like SQL injection and XSS?** *[nipu bhai mcq clouditorg exam]*  
   (a) WAF  
   (b) ARP  
   (c) DHCP  
   (d) NAT

   answer: a — WAF
   explanation: A Web Application Firewall inspects HTTP/HTTPS requests to web apps.

28. **A reverse proxy is placed:** *[nipu bhai mcq clouditorg exam]*  
   (a) In front of servers to protect them and share the load  
   (b) Inside the CPU  
   (c) Between users and their own laptop  
   (d) Only on mobile phones

   answer: a — In front of servers to protect them and share the load
   explanation: A reverse proxy receives outside requests for the real servers and can balance the load.

29. **Which firewall type adds deep packet inspection (DPI) and threat prevention?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Repeater  
   (c) NGFW  
   (d) Packet-filtering firewall

   answer: c — NGFW
   explanation: A Next-Generation Firewall combines DPI, IPS and application control.

30. **A stateful firewall differs from a simple packet filter because it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Never blocks anything  
   (b) Only checks the MAC address  
   (c) Remembers active connections  
   (d) Encrypts every packet

   answer: c — Remembers active connections
   explanation: A stateful firewall tracks the connection state and allows only valid replies.

31. **Which detection method can discover new, previously unknown attacks, but may also produce more false alarms?** *[nipu bhai mcq clouditorg exam]*  
   (a) Anomaly-based detection  
   (b) Port-based filtering  
   (c) Signature-based detection  
   (d) MAC-based filtering

   answer: a — Anomaly-based detection
   explanation: Anomaly-based systems flag unusual behaviour; signature-based systems only match known patterns.

32. **A company's web application is being hit by SQL injection attempts over HTTPS. Which device is the best fit to block these requests?** *[nipu bhai mcq clouditorg exam]*  
   (a) A basic packet-filtering firewall  
   (b) A repeater  
   (c) A WAF  
   (d) A hub

   answer: c — A WAF
   explanation: A packet filter checks only headers (IP/port); a WAF understands HTTP content and can detect injection.

33. **Which statement about IDS and IPS is correct?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Both only block  
   (b) IDS detects and alerts; IPS detects and blocks  
   (c) Both only alert  
   (d) IDS blocks, IPS only alerts

   answer: b — IDS detects and alerts; IPS detects and blocks  
   explanation: An IPS sits inline and can block attacks automatically.

34. **Which pair consists of two active attacks?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Eavesdropping and replay  
   (b) Man-in-the-middle and replay  
   (c) Packet sniffing and MITM  
   (d) Sniffing and eavesdropping

   answer: b — Man-in-the-middle and replay  
   explanation: Active attacks change data or disturb the service; sniffing and eavesdropping are passive.

35. **Which control stops a replay attack even when the message is encrypted?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) A nonce or timestamp  
   (b) A longer key  
   (c) A bigger firewall rule set  
   (d) A proxy cache

   answer: a — A nonce or timestamp  
   explanation: Nonces and timestamps make the receiver reject an old, repeated message.

36. **In which year the term hacking was coined?** *[nipu bhai mcq 505]*  
   (a) 1965-67  
   (b) 1955-60  
   (c) 1970-80  
   (d) 1980-82

   answer: b — 1955-60  
   explanation: The book dates the coining of 'hacking' to the late 1950s, 1955-60, when it was used at MIT for clever technical tinkering long before it carried any sense of breaking into systems.

37. **From where the term 'hacker' first came to existence?** *[nipu bhai mcq 505]*  
   (a) MIT  
   (b) Stanford University  
   (c) California  
   (d) Bell's Lab

   answer: a — MIT  
   explanation: The word 'hacker' first came into use at MIT, where students of the Tech Model Railroad Club and the early computer labs called an ingenious piece of work a hack.

38. **What is the name of the first hacker's conference?** *[nipu bhai mcq 505]*  
   (a) DEFCON  
   (b) OSCON  
   (c) DEVCON  
   (d) SECCON

   answer: a — DEFCON  
   explanation: DEFCON is one of the most popular and largest hacker's as well as a security consultant's conference that takes place every year in Las Vegas, Nevada, where government agents, security professionals, black and white hat hackers from all over the world attend that conference.

39. **______ framework made cracking of vulnerabilities easy like point and click.** *[nipu bhai mcq 527]*  
   (a) .Net  
   (b) Metasploit  
   (c) Zeus  
   (d) Ettercap

   answer: b — Metasploit  
   explanation: In the year 2003, the Metasploit framework was released which made finding and cracking of vulnerabilities easy and is used by both white as well as black hat hackers.

40. **Hackers who sometimes violate laws but do not have malicious intent are called:** *[nipu bhai mcq 534]*  
   (a) White hat  
   (b) Black hat  
   (c) Grey hat  
   (d) Script kiddie

   answer: c — Grey hat  
   explanation: Grey hat hackers may probe systems without permission but report vulnerabilities instead of exploiting them. White hats and blue hats operate ethically. Grey hats operate in a legal gray area. Black hats and script kiddies are illegal actors. Red hats focus on offense against malicious hackers. Hacktivists aim for social or political impact rather than personal gain.

41. **Which method of hacking will record all your keystrokes?** *[nipu bhai mcq 513]*  
   (a) Keyhijacking  
   (b) Keyjacking  
   (c) Keylogging  
   (d) Keyboard monitoring

   answer: c — Keylogging  
   explanation: Keylogging is the method or procedure of recording all the key strokes/keyboard button pressed by the user of that system.

42. **Which of the following is not a cybercrime?** *[nipu bhai mcq 533]*  
   (a) Denial of Service  
   (b) Man in the Middle  
   (c) Malware  
   (d) AES

   answer: d — AES  
   explanation: Denial of Service, Man in the Middle, and Malware exploit the system causing a threat to security, hence they are considered as cybercrime. AES (Advanced Encryption Standard provides security by encrypting the data.

43. **Which of the following is used in an attempt to render a computer resource unavailable to its intended users?** *[nipu bhai mcq 490]*  
   (a) botnet process  
   (b) worms attack  
   (c) virus attack  
   (d) denial-of-service attack

   answer: d — denial-of-service attack  
   explanation: In a Denial of Service attack, the attacker won't let the victims access the network by using a certain method that ensures that an essential network resource is unavailable to the victim. The methods that the attacker can use are vulnerability attack, bandwidth flooding and connection flooding.

44. **________ is the oldest phone hacking techniques used by hackers to make free calls.** *[nipu bhai mcq 505]*  
   (a) Phishing  
   (b) Spamming  
   (c) Phreaking  
   (d) Cracking

   answer: c — Phreaking  
   explanation: Phreaking which is abbreviated as phone-hacking is a slang term and old hacking technique where skilled professionals study, explore & experiment telephone networks in order to acquire the free calling facility.

45. **An attempt to harm, damage or cause threat to a system or network is broadly termed as ________** *[nipu bhai mcq 506]*  
   (a) Cyber-crime  
   (b) Cyber Attack  
   (c) System hijacking  
   (d) Digital crime

   answer: b — Cyber Attack  
   explanation: A cyber attack is an assault launched by cybercriminals using one or more computers against a single or multiple computers or networks. A cyber attack can maliciously disable computers, steal data, or use a breached computer as a launch point for other attacks. Cybercriminals use a variety of methods to launch a cyber attack, including malware, phishing, ransomware, denial of service, among other methods. Cyber attack is an umbrella term used to classify different computer & network attacks or activities such as extortion, identity theft, email hacking, digital spying, stealing hardware, mobile hacking and physical security breaching.

46. **Which is the legal form of hacking based on which jobs are provided in IT industries and firms?** *[nipu bhai mcq 506]*  
   (a) Cracking  
   (b) Non ethical Hacking  
   (c) Ethical hacking  
   (d) Hactivism

   answer: c — Ethical hacking  
   explanation: Ethical Hacking sometimes called as Penetration Testing is an act of intruding/penetrating into system or networks to find out threats, vulnerabilities in those systems which a malicious attacker may find and exploit causing loss of data, financial loss or other major damages. The purpose of ethical hacking is to improve the security of the network or systems by fixing the vulnerabilities found during testing. Ethical hackers may use the same methods and tools used by the malicious hackers but with the permission of the authorized person for the purpose of improving the security and defending the systems from attacks by malicious users.Ethical hackers are expected to report all the vulnerabilities and weakness found during the process to the management.

47. **An attacker sends an email that appears to be from a victim's bank and asks the victim to click a link and verify account credentials. This attack is best classified as:** *[nipu bhai mcq 512]*  
   (a) Brute-force attack  
   (b) Phishing  
   (c) DNS spoofing  
   (d) DoS attack

   answer: b — Phishing  
   explanation: A mail that pretends to come from your bank and pushes you to click a link and type your credentials is phishing - it attacks the person, not the software. Brute force guesses passwords, DNS spoofing poisons name resolution and DoS floods a service.

48. **Consider the following statements about phishing:** *[nipu bhai mcq 512]*  
   1. It commonly uses social engineering.
   2. It may use disguised emails or websites.
   3. Its objective may be to steal credentials.
   4. It necessarily exploits a software vulnerability.
   Which of the above statements are correct?

   (a) 1, 2 and 3 only  
   (b) 1 and 4 only  
   (c) 2 and 4 only  
   (d) 1, 2, 3 and 4

   answer: a — 1, 2 and 3 only  
   explanation: Phishing leans on social engineering, uses disguised mails or look-alike websites and aims at stealing credentials, so statements 1, 2 and 3 hold. It does not need any software vulnerability, which makes statement 4 wrong.

49. **Which of the following is not an example of physical data leakage?** *[nipu bhai mcq 513]*  
   (a) Phishing  
   (b) Dumpster diving  
   (c) Shoulder surfing  
   (d) Printers and photocopiers

   answer: a — Phishing  
   explanation: Phishing arrives electronically, so it is not physical data leakage. Dumpster diving, shoulder surfing and documents left on printers and photocopiers are all physical ways data escapes.

50. **Which of the following best distinguishes DDoS from a conventional DoS attack?** *[nipu bhai mcq 514]*  
   (a) DDoS always targets databases  
   (b) DDoS uses multiple distributed sources  
   (c) DDoS only uses malware  
   (d) DDoS cannot target web servers

   answer: b — DDoS uses multiple distributed sources  
   explanation: DDoS differs from plain DoS by coming from many distributed sources at once, usually a botnet of compromised machines, which makes it far harder to block by address.

51. **From the options below, which of them is not a vulnerability to information security?** *[nipu bhai mcq 516]*  
   (a) flood  
   (b) without deleting data, disposal of storage media  
   (c) unchanged default password  
   (d) latest patches and updates not done

   answer: a — flood  
   explanation: Flood comes under natural disaster which is a threat to any information and not acts as a vulnerability to any system.

52. **Compromising confidential information comes under ______** *[nipu bhai mcq 517]*  
   (a) Bug  
   (b) Threat  
   (c) Vulnerability  
   (d) Attack

   answer: b — Threat  
   explanation: Threats are anything that may cause damage or harm to a computer system, individual or any information. Compromising of confidential information means extracting out sensitive data from a system by illegal manner.

53. **Lack of access control policy is a ______** *[nipu bhai mcq 517]*  
   (a) Bug  
   (b) Threat  
   (c) Vulnerability  
   (d) Attack

   answer: c — Vulnerability  
   explanation: Access control policies are incorporated to a security system for restricting of unauthorised access to any logical or physical system. Every security compliance program must need this as a fundamental component. Those systems which lack this feature is vulnerable.

54. **What is Cyber Security?** *[nipu bhai mcq 527]*  
   (a) Cyber Security provides security against malware  
   (b) Cyber Security provides security against cyber-terrorists  
   (c) Cyber Security protects a system from cyber attacks  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Cyber Security is the practice of protecting computers, networks, programs, and data from unauthorized access, attacks, or damage. It includes protection against: - Malware (viruses, worms, ransomware) - Cyber-terrorists or hackers attempting to breach systems - Other cyber attacks like phishing, DDoS, and data theft

55. **What are the features of cyber security?** *[nipu bhai mcq 527]*  
   (a) Compliance  
   (b) Defense against internal threats  
   (c) Threat Prevention  
   (d) All of the above

   answer: d — All of the above  
   explanation: The features are as follows: - Compliance: Creating a program that meets the requirements and rules of the users. - Defense against internal threats: Should provide security against internal exploitation. - Threat Prevention: Should be capable of detecting the threat and preventing them.

56. **Which of the following is an example of network layer vulnerability?** *[nipu bhai mcq 527]*  
   (a) MAC Address Spoofing  
   (b) Physical Theft of Data  
   (c) Route spoofing  
   (d) Weak or non-existent authentication

   answer: c — Route spoofing  
   explanation: Route spoofing is an example of network layer vulnerability. Other examples of network layer vulnerabilities are IP Address Spoofing and Identity & Resource ID Vulnerability.

57. **Which of the following best describes a zero-day vulnerability?** *[nipu bhai mcq 531]*  
   (a) A weakness in a system that has been patched immediately  
   (b) A security flaw exploited before the vendor is aware of it  
   (c) A virus that spreads within 24 hours  
   (d) A malware that deletes system files at midnight

   answer: b — A security flaw exploited before the vendor is aware of it  
   explanation: Zero-day vulnerabilities are security flaws unknown to the software vendor and can be exploited immediately by attackers.

58. **Which of the following is not an example of DNS hijacking?** *[nipu bhai mcq 532]*  
   (a) ISP DNS hijacking  
   (b) DNS hijacking for phishing  
   (c) DNS hijacking for pharming  
   (d) HTTP-based DNS hacking

   answer: d — HTTP-based DNS hacking  
   explanation: DNS hijacking is a form of nasty online attack in which a user gets redirects queries to a DNS because of override of system's TCP/IP settings. ISP DNS hijacking, DNS hijacking for phishing, DNS hijacking for pharming are some of the examples of DNS hijacking attack.

59. **Which of the following acts violates cyber security?** *[nipu bhai mcq 532]*  
   (a) Exploit  
   (b) Attack  
   (c) Threat  
   (d) Vulnerability

   answer: b — Attack  
   explanation: A threat is a possible danger that might lead to a security breach and cause harm to the system or network. Vulnerability is a word that refers to a flaw in a network or system that might be exploited by an attacker. Exploiting a security flaw might result in unexpected and unwanted effects. A cyber-attack is an attempt by attackers to alter, delete, steal or expose any specific data by gaining unauthorized access.

60. **Which of the following actions compromise cyber security?** *[nipu bhai mcq 532]*  
   (a) Vulnerability  
   (b) Attack  
   (c) Threat  
   (d) Exploit

   answer: c — Threat  
   explanation: A threat is defined as a potential hazard that might result in a breach of security and cause harm to the system or network. Vulnerability is a term that refers to a weakness in a network or system that an attacker may exploit. Exploiting a weakness in security might have unintended and undesirable consequences.

61. **Which of the following is not a type of peer-to-peer cyber-crime?** *[nipu bhai mcq 532]*  
   (a) MiTM  
   (b) Injecting Trojans to a target victim  
   (c) Credit card details leak in the deep web  
   (d) Phishing

   answer: c — Credit card details leak in the deep web  
   explanation: Peer-to-peer includes phishing, as well as the distribution of Trojans and worms to individuals. The leakage of a huge number of people's credit card data on the deep web, on the other hand, is classified as a computer-as-weapon cyber-crime.

62. **A cyber-criminal or penetration tester uses the additional data that stores certain special instructions in the memory for activities to break the system in which of the following attacks?** *[nipu bhai mcq 532]*  
   (a) Clickjacking  
   (b) Buffer-overflow  
   (c) Phishing  
   (d) MiTM

   answer: b — Buffer-overflow  
   explanation: The excess data that contains certain specific instructions in the memory for actions are projected by a cyber-criminal or penetration tester to break the system in a buffer-overflow attack.

63. **Which of the following is defined as an attempt to harm damage or cause threat to a system or network?** *[nipu bhai mcq 533]*  
   (a) Digital crime  
   (b) Threats  
   (c) System hijacking  
   (d) Cyber Attack

   answer: d — Cyber Attack  
   explanation: Extortion, identity theft, email hacking, digital surveillance, stealing hardware, mobile hacking, and physical security breaches are all examples of cyber assaults or activities.

64. **Which of the following is a type of cyber security?** *[nipu bhai mcq 533]*  
   (a) Cloud Security  
   (b) Network Security  
   (c) Application Security  
   (d) All of the above

   answer: d — All of the above  
   explanation: Since technology is improving, the threat and attacks against the technology are also increasing. Hence, to provide security, it is divided into the following types: Cloud Security: Provides security for the data stored on the cloud. Network Security: Protects the internal network from threats. Application Security: Protects data stored in the application software.

65. **Before performing any penetration test, through legal procedure, which key points listed below is not mandatory?** *[nipu bhai mcq 533]*  
   (a) Know the nature of the organization  
   (b) Characteristics of work done in the firm  
   (c) System and network  
   (d) Type of broadband company used by the firm

   answer: d — Type of broadband company used by the firm  
   explanation: Before performing any penetration test, through the legal procedure the key points that the penetration tester must keep in mind are – i) Know the nature of the organization ii) what type of work the organization do and iii) the system and networks used in various departments and their confidential data that are sent and received over the network.

66. **Which of them is not an example of physical data leakage?** *[nipu bhai mcq 534]*  
   (a) dumpster diving  
   (b) shoulder surfing  
   (c) printers and photocopier  
   (d) phishing

   answer: d — phishing  
   explanation: Physical data leakage can be done intentionally by criminal-minded people who can fetch data from dumpster diving, shoulder surfing, data mentioned in printed papers or taken out of photocopiers.

67. **Which of the following is not an advantage of cyber security?** *[nipu bhai mcq 527]*  
   (a) Makes the system slower  
   (b) Minimizes computer freezing and crashes  
   (c) Gives privacy to users  
   (d) Protects system against viruses

   answer: a — Makes the system slower  
   explanation: The advantages are minimization of computer freezing and crashes, user privacy, and protection against viruses, worms, etc. Disadvantages include the system becoming slow, configuring firewalls correctly can be difficult, need to update the new software in order to keep security up to date.

68. **Which of the following is the hacking approach where cyber-criminals design fake websites or pages for tricking or gaining additional traffic?** *[nipu bhai mcq 532]*  
   (a) Pharming  
   (b) Website-Duplication  
   (c) Mimicking  
   (d) Spamming

   answer: a — Pharming  
   explanation: Pharming is a strategy and approach used by cybercriminals to create phony web pages and sites in order to mislead users into giving over personal information such as login IDs and passwords.

69. **Which of the following do Cyber attackers commonly target for fetching IP addresses of a target or victim user?** *[nipu bhai mcq 532]*  
   (a) ip tracker  
   (b) emails  
   (c) websites  
   (d) web pages

   answer: c — websites  
   explanation: Enumeration by cyber-attackers is also feasible via websites since attackers target websites in order to obtain the victim's or target user's IP address.

70. **When there is an excessive amount of data flow, which the system cannot handle, ______ attack takes place.** *[nipu bhai mcq 512]*  
   (a) Database crash attack  
   (b) DoS (Denial of Service) attack  
   (c) Data overflow Attack  
   (d) Buffer Overflow attack

   answer: d — Buffer Overflow attack  
   explanation: The Buffer overflow attack takes place when an excessive amount of data occurs in the buffer, which it cannot handle and lead to data being over-flow into its adjoined storage. This attack can cause a system or application crash and can lead to malicious entry-point.

71. **Which of this is an example of physical hacking?** *[nipu bhai mcq 513]*  
   (a) Remote Unauthorised access  
   (b) Inserting malware loaded USB to a system  
   (c) SQL Injection on SQL vulnerable site  
   (d) DDoS (Distributed Denial of Service) attack

   answer: b — Inserting malware loaded USB to a system  
   explanation: If a suspicious gain access to server room or into any confidential area with a malicious pen-drive loaded with malware which will get triggered automatically once inserted to USB port of any employee's PC; such attacks come under physical hacking, because that person in gaining unauthorized physical access to any room or organization first, then managed to get an employee's PC also, all done physically – hence breaching physical security.

72. **The primary objective of a Denial-of-Service attack is to:** *[nipu bhai mcq 514]*  
   (a) Steal encrypted passwords  
   (b) Make a service unavailable to legitimate users  
   (c) Modify database records  
   (d) Guess user passwords

   answer: b — Make a service unavailable to legitimate users  
   explanation: A Denial-of-Service attack aims to make a service unavailable to its legitimate users by exhausting its bandwidth, connections or CPU. Stealing or changing data is not its purpose.

73. **Consider the following:** *[nipu bhai mcq 514]*  
   A server receives an enormous number of requests.
   Legitimate users cannot access the service.
   The attack originates from many compromised machines.
   The attack is most likely:

   (a) Phishing  
   (b) DDoS  
   (c) SQL Injection  
   (d) Brute Force

   answer: b — DDoS  
   explanation: A flood of requests from many compromised machines that locks legitimate users out is a DDoS attack. Phishing, SQL injection and brute force do not work by exhausting a service.

74. **An attacker repeatedly tries different password combinations until the correct password is found. This is:** *[nipu bhai mcq 514]*  
   (a) Phishing  
   (b) Brute-force attack  
   (c) DNS spoofing  
   (d) SQL injection

   answer: b — Brute-force attack  
   explanation: Trying password after password until one works is a brute-force attack. Phishing tricks the user into handing the password over instead.

75. **Match the following:** *[nipu bhai mcq 514]*  
   | Attack | Characteristic |
   |---|---|
   | P. Phishing | 1. Repeated password guessing |
   | Q. SQL Injection | 2. Deceptive communication |
   | R. Brute Force | 3. Malicious database input |
   | S. DDoS | 4. Service unavailability |
   Choose the correct combination:

   (a) P-2, Q-3, R-1, S-4  
   (b) P-3, Q-2, R-4, S-1  
   (c) P-1, Q-4, R-2, S-3  
   (d) P-4, Q-1, R-3, S-2

   answer: a — P-2, Q-3, R-1, S-4  
   explanation: Phishing is deceptive communication, SQL injection feeds malicious input into a database query, brute force is repeated password guessing and DDoS makes a service unavailable - so P-2, Q-3, R-1, S-4.

76. **Which of the following is a type of cyber attack?** *[nipu bhai mcq 533]*  
   (a) Phishing  
   (b) SQL Injections  
   (c) Password Attack  
   (d) All of the above

   answer: d — All of the above  
   explanation: Attacks are Phishing, SQL Injections, and Password Attack. Phishing: The attacker sends a large number of fraudulent emails and gains access to the system. SQL Injections: The attacker gains access to the protected information by adding malicious code to the SQL server. Password Attack: Attackers gain access to the passwords unethically and gain access to the confidential data.

77. **Which of the following is an example of social engineering attack?** *[nipu bhai mcq 534]*  
   (a) SQL Injection  
   (b) Phishing email  
   (c) Denial of Service (DoS)  
   (d) Man-in-the-middle

   answer: b — Phishing email  
   explanation: Social engineering manipulates people to divulge confidential information. Phishing emails trick users into giving passwords or sensitive data.

78. **Compromising a user's session for exploiting the user's data and do malicious activities or misuse user's credentials is called ______** *[nipu bhai mcq 513]*  
   (a) Session Hijacking  
   (b) Session Fixation  
   (c) Cookie stuffing  
   (d) Session Spying

   answer: a — Session Hijacking  
   explanation: Session hijacking is an attack where a user session is taken over by an attacker. A session starts when you log into a service, for example your banking application, and ends when you log out. The attack relies on the attacker's knowledge of your session cookie, so it is also called cookie hijacking or cookie side-jacking. Although any computer session could be hijacked, session hijacking most commonly applies to browser sessions and web applications.

79. **An attacker scans large numbers of websites looking for a common vulnerable CMS plugin rather than selecting one particular organization. This is best described as:** *[nipu bhai mcq 514]*  
   (a) Targeted attack  
   (b) Non-targeted website attack  
   (c) Insider attack  
   (d) Physical attack

   answer: b — Non-targeted website attack  
   explanation: Scanning many sites for one common vulnerable plugin, with no particular victim in mind, is a non-targeted website attack. A targeted attack picks the organisation first and then looks for a way in.

## Cryptography (70)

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

4. **Which of the following is mainly used to check the integrity of a file?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) A VPN  
   (b) A firewall  
   (c) A proxy server  
   (d) A hash function (e.g. SHA-256)

   answer: d — A hash function (e.g. SHA-256)
   explanation: If the hash of a file changes, the file has been altered.

5. **Which of the following is NOT provided by a digital signature alone?** *[nipu bhai mcq clouditorg exam]*  
   (a) Confidentiality  
   (b) Non-repudiation  
   (c) Authentication  
   (d) Integrity

   answer: a — Confidentiality
   explanation: A signature does not hide the message; it only proves who signed it and that it was not changed.

6. **Diffie-Hellman key exchange is vulnerable to a MITM attack unless:** *[nipu bhai mcq clouditorg exam]*  
   (a) The hash is removed  
   (b) It is used over HTTP  
   (c) Authentication is added  
   (d) The key is made shorter

   answer: c — Authentication is added
   explanation: Diffie-Hellman only creates a shared key and does not check identity.

7. **Which technique makes pre-computed rainbow table attacks on stored password hashes fail?** *[nipu bhai mcq clouditorg exam]*  
   (a) Using a larger monitor  
   (b) Using a proxy  
   (c) Clearing the cookies  
   (d) Adding a random salt before hashing

   answer: d — Adding a random salt before hashing
   explanation: A unique salt per password makes the pre-calculated hashes useless.

8. **A digital signature is created with the ____ and verified with the ____.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) shared key, shared key  
   (b) sender's private key, sender's public key  
   (c) receiver's public key, receiver's private key  
   (d) sender's public key, sender's private key

   answer: b — sender's private key, sender's public key  
   explanation: Sign with the private key; anyone can verify with the matching public key.

9. **RSA with p = 5, q = 11, e = 3 (so d = 27). Encrypting m = 4 gives the ciphertext** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 64  
   (b) 9  
   (c) 12  
   (d) 27

   answer: b — 9  
   explanation: n = 55; 4³ = 64; 64 mod 55 = 9.

10. **Diffie-Hellman with p = 23, g = 5, Alice's secret a = 4 and Bob's secret b = 3. The shared secret key is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 10  
   (b) 18  
   (c) 4  
   (d) 5

   answer: b — 18  
   explanation: A = 5⁴ mod 23 = 4, B = 5³ mod 23 = 10; key = B⁴ mod 23 = A³ mod 23 = 18.

11. **What is the number of round computation steps in the SHA-256 algorithm?** *[nipu bhai mcq 530]*  
   (a) 80  
   (b) 76  
   (c) 64  
   (d) 70

   answer: c — 64  
   explanation: SHA-256 performs 64 rounds per 512-bit block in its compression function.

12. **The original readable message is called:** *[nipu bhai mcq 520]*  
   (a) Ciphertext  
   (b) Digest  
   (c) Plaintext  
   (d) Keyspace

   answer: c — Plaintext  
   explanation: Plaintext is the original readable information.

13. **What is a trial-and-error method used to decode encrypted data through exhaustive effort rather than employing intellectual strategies?** *[nipu bhai mcq 528]*  
   (a) Chaffing and winnowing  
   (b) Cryptanalysis  
   (c) Serendipity  
   (d) Brute-force cracking

   answer: d — Brute-force cracking  
   explanation: Brute-force attacks try all possible keys or passwords until the correct one is found. Cryptanalysis involves analytical methods rather than exhaustive search.

14. **What is the inclusion of a secret message in otherwise unencrypted text or images called?** *[nipu bhai mcq 528]*  
   (a) Masquerade  
   (b) Steganography  
   (c) Spoof  
   (d) Eye-in-hand system

   answer: b — Steganography  
   explanation: Steganography hides information within files (images, audio, text) without obvious detection. Other options (masquerade, spoof, eye-in-hand system) refer to different security concepts.

15. **Which of the following was commonly used in cryptography during World War II?** *[nipu bhai mcq 528]*  
   (a) Tunneling  
   (b) Personalization  
   (c) Van Eck phreaking  
   (d) One-time pad

   answer: d — One-time pad  
   explanation: The one-time pad saw heavy use in World War II cryptography; with a truly random key as long as the message and used once, it cannot be broken.

16. **The message in SHA-512 is padded so that it's length is** *[nipu bhai mcq 529]*  
   (a) 832 mod 1024  
   (b) 768 mod 1024  
   (c) 960 mod 1024  
   (d) 896 mod 1024

   answer: d — 896 mod 1024  
   explanation: SHA-512 pads the message so that length modulo 1024 = 896, leaving 128 bits at the end for the message length.

17. **What is the maximum length of the message (in bits) that can be taken by SHA-512?** *[nipu bhai mcq 529]*  
   (a) 2^128  
   (b) 2^256  
   (c) 2^64  
   (d) 2^192

   answer: a — 2^128  
   explanation: SHA-512 accepts a message of up to 2^128 - 1 bits, so the stated limit is 2^128 bits.

18. **Which attack requires the least effort/computations?** *[nipu bhai mcq 530]*  
   (a) Pre-image  
   (b) Second Pre-image  
   (c) Collision  
   (d) All required the same

   answer: c — Collision  
   explanation: A collision attack needs only two inputs that hash alike, and the birthday bound puts that at about 2^(m/2) tries - far less work than pre-image or second pre-image, which need about 2^m.

19. **Certificate extensions fall into 3 categories. Which one of the following is not a Certificate extensions category?** *[nipu bhai mcq 530]*  
   (a) Subject and Issuer attributes  
   (b) Key and Policy information  
   (c) Certification path constraints  
   (d) All of the above

   answer: d — All of the above  
   explanation: The three categories are subject and issuer attributes, key and policy information, and certification path constraints, so 'All of the above' is the option that is not itself a category.

20. **Which systems use a timestamp?** *[nipu bhai mcq 531]*  
   i) Public-Key Certificates
   ii) Public announcements
   iii) Publicly available directories
   iv) Public-Key authority

   (a) i) and ii)  
   (b) iii) and iv)  
   (c) i) and iv)  
   (d) iv) only

   answer: c — i) and iv)  
   explanation: Public-key certificates carry a validity period and public-key authority replies carry a timestamp, so both use timestamps to stop an old key being replayed. Announcements and open directories do not.

21. **In the SHA-512 processing of a single 1024- bit block, the round constants are obtained** *[nipu bhai mcq 529]*  
   (a) by taking the first 64 bits of the fractional parts of the cube roots of the first 80 prime numbers  
   (b) by taking the first 64 bits of the fractional parts of the cube roots of the first 64 prime numbers  
   (c) by taking the first 64 bits of the fractional parts of the square roots of the first 80 prime numbers  
   (d) by taking the first 64 bits of the non-fractional parts of the first 80 prime numbers

   answer: a — by taking the first 64 bits of the fractional parts of the cube roots of the first 80 prime numbers  
   explanation: SHA-512 uses 64-bit round constants derived from cube roots of the first 80 prime numbers to ensure randomness and diffusion.

22. **What is the size of W (in bits) in the SHA-512 processing of a single 1024- bit block?** *[nipu bhai mcq 529]*  
   (a) 64  
   (b) 128  
   (c) 512  
   (d) 256

   answer: a — 64  
   explanation: In SHA-512 the message schedule words W are 64 bits each, matching the algorithm's 64-bit word size; a 1024-bit block gives 16 such words to start with.

23. **In SHA-512, the message is divided into blocks of size __bits for the hash computation.** *[nipu bhai mcq 529]*  
   (a) 1024  
   (b) 512  
   (c) 256  
   (d) 1248

   answer: a — 1024  
   explanation: SHA-512 processes messages in 1024-bit blocks.

24. **For an m bit hash value, if we pick data blocks at random we can expect to find two data blocks with the same hash value within ___attempts.** *[nipu bhai mcq 530]*  
   (a) 2^m  
   (b) 2^(m-1)  
   (c) 2^(m/2)  
   (d) 2^m - 1

   answer: c — 2^(m/2)  
   explanation: By the birthday paradox, random data blocks start colliding after roughly 2^(m/2) attempts for an m-bit hash, which is why a 128-bit hash gives only 64 bits of collision resistance.

25. **For an m-bit value, the adversary would have to try ___values to generate a given hash value h.** *[nipu bhai mcq 530]*  
   (a) 2^m  
   (b) 2^(m-1)  
   (c) 2^(m/2)  
   (d) 2^m - 1

   answer: b — 2^(m-1)  
   explanation: To hit one given hash value h the adversary must search the input space, which takes on the order of 2^(m-1) tries on average for an m-bit hash - half the space.

26. **What is the effectiveness of an n-bit hash value?** *[nipu bhai mcq 530]*  
   (a) 2^n  
   (b) 2^-n  
   (c) 2^(2n)  
   (d) 2^-2n

   answer: b — 2^-n  
   explanation: The effectiveness of an n-bit hash value is 2^-n: that is the chance a random guess produces the required digest.

27. **What is the effectiveness of a 128 bit hash value?** *[nipu bhai mcq 530]*  
   (a) 2^-64  
   (b) 2^64  
   (c) 2^-112  
   (d) 2^-128

   answer: c — 2^-112  
   explanation: The book keys this to 2^-112. Note the inconsistency with the previous item, which gives the effectiveness of an n-bit hash as 2^-n and would make it 2^-128 here - worth re-checking before the question is merged.

28. **The private key in public key encryption is used for** *[nipu bhai mcq 473]*  
   (a) Encryption  
   (b) Hashing  
   (c) Decryption  
   (d) Both (a) and (b)

   answer: c — Decryption  
   explanation: The encryption algorithm and public key are publicly announced. The decryption, algorithm and private key are kept secret.

29. **A sender is employing public key cryptography to send a secret message to a receiver. Which one of the following statements is TRUE?** *[nipu bhai mcq 473], [nipu bhai mcq 531]*  
   (a) Sender encrypts using receiver's public key  
   (b) Sender encrypts using his own public key  
   (c) Receiver decrypts using sender's public key  
   (d) Receiver decrypts using his own public key

   answer: a — Sender encrypts using receiver's public key  
   explanation: Here, K(Pr) = Private key of sender K(Pr) = Private key of receiver K(Pu) = Private key of sender K(Pu) = Private key of receiver In public key cryptography if sender use receiver's public key for encryption then the decryption of message is possible only by using private key of receiver. Hence 1st is true and remaining are false. If sender encrypts using his receiver public key then no one except the receiver can decrypt since only receiver knows his private key no one else.

30. **Suppose that two parties A and B wish to setup a common secret key (D-H key) between themselves using the Diffie-Hellman key exchange technique. They agree on 7 as the modulus and 3 as the primitive root. Party A chooses 2 and party B chooses 5 as their respective secrets. Their D-H key is** *[nipu bhai mcq 474]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4  
   explanation: D-H key: gAB mod n = 3^(2×5) mod 7 = 3^10 mod 7 = 4

31. **Data ______ is used to ensure confidentiality.** *[nipu bhai mcq 516]*  
   (a) Encryption  
   (b) Locking  
   (c) Deleting  
   (d) Backup

   answer: a — Encryption  
   explanation: Data encryption is the method of converting plain text to cipher-text and only authorised users can decrypt the message back to plain text. This preserves the confidentiality of data

32. **What is the primary function of adding a 'Salt' to a password before hashing it?** *[nipu bhai mcq 518]*  
   (a) To compress the password size  
   (b) To make identical passwords result in different hash outputs  
   (c) To decrypt the password faster  
   (d) To store passwords in plain text

   answer: b — To make identical passwords result in different hash outputs  
   explanation: To make identical passwords result in different hash outputs — Salting prevents attackers from using precomputed rainbow tables to reverse hashed passwords.

33. **In asymmetric encryption, if User A wants to send a confidential encrypted message to User B, which key should User A use to encrypt the message?** *[nipu bhai mcq 520]*  
   (a) User A's Private Key  
   (b) User A's Public Key  
   (c) User B's Public Key  
   (d) User B's Private Key

   answer: c — User B's Public Key  
   explanation: User B's Public Key — Messages are encrypted with the recipient's Public Key so that only the recipient (User B) can decrypt it using their Private Key.

34. **Which symmetric encryption standard is currently considered the most secure and widely adopted global benchmark?** *[nipu bhai mcq 520]*  
   (a) DES  
   (b) AES (Advanced Encryption Standard)  
   (c) RC4  
   (d) Caesar Cipher

   answer: b — AES (Advanced Encryption Standard)  
   explanation: AES (Advanced Encryption Standard) — AES (with 128, 192, or 256-bit keys) replaced DES and is the federal standard for securing sensitive data.

35. **A Caesar cipher is a:** *[nipu bhai mcq 521]*  
   (a) Transposition cipher  
   (b) Substitution cipher  
   (c) Hash function  
   (d) Public-key algorithm

   answer: b — Substitution cipher  
   explanation: Caesar shifts letters to substitute one symbol for another.

36. **In a transposition cipher, the main operation is to:** *[nipu bhai mcq 521]*  
   (a) Replace every letter  
   (b) Rearrange symbols  
   (c) Hash the message  
   (d) Generate a public key

   answer: b — Rearrange symbols  
   explanation: Transposition changes the positions of symbols.

37. **Symmetric cryptography uses:** *[nipu bhai mcq 521]*  
   (a) One shared secret key  
   (b) No key  
   (c) Only a public key  
   (d) Three unrelated keys

   answer: a — One shared secret key  
   explanation: Symmetric encryption uses the same shared secret key.

38. **Which is a symmetric block cipher?** *[nipu bhai mcq 521]*  
   (a) RSA  
   (b) AES  
   (c) DSA  
   (d) SHA-3

   answer: b — AES  
   explanation: AES is a symmetric block cipher - the same key encrypts and decrypts, and it works on 128-bit blocks. RSA and DSA are asymmetric, and SHA-3 is a hash function.

39. **AES has a block size of:** *[nipu bhai mcq 521]*  
   (a) 64 bits  
   (b) 128 bits  
   (c) 192 bits  
   (d) 256 bits

   answer: b — 128 bits  
   explanation: The presentation specifies a 128-bit AES block size.

40. **Which is NOT an AES key size?** *[nipu bhai mcq 521]*  
   (a) 128 bits  
   (b) 192 bits  
   (c) 256 bits  
   (d) 512 bits

   answer: d — 512 bits  
   explanation: The specified AES key sizes are 128, 192 and 256 bits.

41. **Asymmetric cryptography uses:** *[nipu bhai mcq 521]*  
   (a) One secret key  
   (b) Public and private keys  
   (c) Only a password  
   (d) No keys

   answer: b — Public and private keys  
   explanation: Public-key cryptography uses a related public/private key pair.

42. **RSA is an example of:** *[nipu bhai mcq 521]*  
   (a) Symmetric encryption  
   (b) Asymmetric cryptography  
   (c) Stream cipher only  
   (d) Hash function

   answer: b — Asymmetric cryptography  
   explanation: RSA is a public-key/asymmetric algorithm.

43. **Which key should normally be kept secret in public-key cryptography?** *[nipu bhai mcq 521]*  
   (a) Public key  
   (b) Private key  
   (c) Session label  
   (d) Hash value

   answer: b — Private key  
   explanation: The private key is kept secret by its owner.

44. **A cryptographic hash function produces:** *[nipu bhai mcq 521]*  
   (a) A fixed-size digest  
   (b) A public/private pair  
   (c) A router address  
   (d) A compressed executable

   answer: a — A fixed-size digest  
   explanation: Hash functions produce fixed-size hash values/digests.

45. **Digital signature is a.** *[nipu bhai mcq 525]*  
   (a) Digital id, send as an attachment to a web page/e-mail/message  
   (b) Is used for verifying the attachments send using web  
   (c) Both a and b  
   (d) None of these

   answer: c — Both a and b  
   explanation: Digital signature is a Digital id, send as an attachment to a web page/e-mail/message and it is used for verifying the attachments send using web. A digital signature is a mathematical technique used to validate the authenticity and integrity of a message, software or digital document.

46. **How many algorithms digital signature consists of?** *[nipu bhai mcq 525]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  
   explanation: A digital signature consists of three algorithms: Key generation algorithm, Signing algorithm and Signature verifying algorithm.

47. **Which of the following is not a type of digital signature?** *[nipu bhai mcq 525]*  
   (a) Approval Signatures  
   (b) Non-Certified Signatures  
   (c) Visible Digital Signature  
   (d) Invisible Digital Signature

   answer: b — Non-Certified Signatures  
   explanation: Non-Certified Signatures is not a type of digital signature.

48. **Which mode of operation for a block cipher has the characteristic that each possible block of plaintext has a defined corresponding cipher text value and vice versa?** *[nipu bhai mcq 527]*  
   (a) Foot printing  
   (b) Hash function  
   (c) Watermark  
   (d) Electronic code book

   answer: d — Electronic code book  
   explanation: ECB mode encrypts each block of plaintext independently using the same key. Identical plaintext blocks produce identical cipher text blocks. Other options (foot printing, hash function, watermark) are unrelated to block cipher modes.

49. **What is the name of the issuer of public key infrastructure certificates?** *[nipu bhai mcq 527]*  
   (a) Man in the middle  
   (b) Certificate authority  
   (c) Resource Access Control Facility  
   (d) Script kiddie

   answer: b — Certificate authority  
   explanation: CAs are trusted entities that issue digital certificates, verifying ownership of public keys. Other options (man in the middle, RACF, script kiddie) are unrelated.

50. **Which of the following was not a final contender in NIST's assessment of Data Encryption Standard, or DES, replacements?** *[nipu bhai mcq 528]*  
   (a) MARS  
   (b) RC6  
   (c) Rijndael  
   (d) Blowfish

   answer: d — Blowfish  
   explanation: NIST considered MARS, RC6, and Rijndael for the AES competition. Blowfish was not submitted as a finalist.

51. **Which encryption algorithm supplanted DES?** *[nipu bhai mcq 528]*  
   (a) Rijndael  
   (b) Kerberos  
   (c) Blowfish  
   (d) IPsec

   answer: a — Rijndael  
   explanation: Rijndael was selected as the Advanced Encryption Standard (AES) to replace DES due to stronger security and efficiency. Other options (Kerberos, Blowfish, IPsec are different security tools or protocols.

52. **What is the Diffie-Hellman key exchange vulnerable to?** *[nipu bhai mcq 528]*  
   (a) Snooping  
   (b) Man-in-the-middle attacks  
   (c) ROBOT attacks  
   (d) Phishing attacks

   answer: b — Man-in-the-middle attacks  
   explanation: Diffie-Hellman allows secure key exchange but without authentication, it can be intercepted by an attacker performing a man-in-the-middle attack.

53. **What is a widely used privacy-ensuring program by individuals and corporations?** *[nipu bhai mcq 528]*  
   (a) Digital Signature Standard  
   (b) Online Certificate Status Protocol  
   (c) Secure HTTP  
   (d) Pretty Good Privacy

   answer: d — Pretty Good Privacy  
   explanation: PGP provides encryption and digital signatures for secure email and file protection. Other options (DSS, OCSP, HTTPS) are protocols or standards but not standalone privacy programs.

54. **Until when will 2,048-bit RSA keys be sufficient?** *[nipu bhai mcq 528]*  
   (a) 2025  
   (b) 2030  
   (c) 2040  
   (d) Forever

   answer: b — 2030  
   explanation: Current guidance treats 2,048-bit RSA keys as adequate until about 2030, after which longer keys or elliptic curve keys are advised.

55. **What is the name of the encryption/decryption key known only to the party or parties that exchange secret messages?** *[nipu bhai mcq 528]*  
   (a) E-signature  
   (b) Digital certificate  
   (c) Private key  
   (d) Security token

   answer: c — Private key  
   explanation: The key known only to the parties exchanging secret messages is the private key. A digital certificate and an e-signature are public artefacts, and a security token is hardware.

56. **How long would a 10-bit message be after being encrypted by a stream cipher?** *[nipu bhai mcq 528]*  
   (a) 2 bits  
   (b) 5 bits  
   (c) 10 bits  
   (d) 20 bits

   answer: c — 10 bits  
   explanation: A stream cipher XORs the message with a keystream bit by bit, so the ciphertext is exactly as long as the plaintext: a 10-bit message stays 10 bits.

57. **Which of the following are possible security violations-** *[nipu bhai mcq 528]*  
   A sender S sends a message m to receiver R, which is digitally signed by S with its private key. In this scenario, one or more of the following security violations can take place.
   (I) S can launch a birthday attack to replace m with a fraudulent message.
   (II) A third party attacker can launch a birthday attack to replace m with a fraudulent message.
   (III) R can launch a birthday attack to replace m with a fraudulent message.

   (a) (I) and (II) only  
   (b) (I) only  
   (c) (II) only  
   (d) (II) and (III) only

   answer: b — (I) only  
   explanation: When the sender S digitally signs a message with their private key, only the sender could have created that signature. Birthday attacks generally target hash functions to produce collisions, but the sender cannot credibly replace the message themselves without being detected. A third party or receiver cannot forge a valid signature without S's private key.

58. **Suppose that everyone in a group of N people wants to communicate secretly with the N-1 others using a symmetric key cryptographic system. The communication between any two persons should not be decode able by the others in the group. The number of keys required in the system as a whole to satisfy the confidentiality requirement is** *[nipu bhai mcq 529]*  
   (a) 2N  
   (b) N(N-1)  
   (c) N(N-1)/2  
   (d) (N-1)^2

   answer: c — N(N-1)/2  
   explanation: For symmetric key communication between every pair of users, the total keys required is: Total keys= N(N−1)/2 Example: For 4 users, keys = 4×3/2 = 6.

59. **Which one of the following is not an application hash function?** *[nipu bhai mcq 530]*  
   (a) One-way password file  
   (b) Key wrapping  
   (c) Virus Detection  
   (d) Intrusion detection

   answer: b — Key wrapping  
   explanation: Key wrapping is an encryption task, not an application of a hash function. One-way password files, virus detection and intrusion detection all use hashes to fingerprint data.

60. **Public key encryption/decryption is not preferred because** *[nipu bhai mcq 530]*  
   (a) it is slow  
   (b) it is hardware/software intensive  
   (c) it has a high computational load  
   (d) all of the mentioned

   answer: d — all of the mentioned  
   explanation: Public key encryption is avoided for bulk data on all three counts: it is slow, it leans heavily on hardware and software, and its computational load is high. That is why it is used to exchange a symmetric key instead.

61. **Which of the following public key distribution systems is most secure?** *[nipu bhai mcq 530]*  
   (a) Public-Key Certificates  
   (b) Public announcements  
   (c) Publicly available directories  
   (d) Public-Key authority

   answer: a — Public-Key Certificates  
   explanation: Public-key certificates are the most secure form of distribution: a trusted certificate authority signs the binding of name to key, so anyone can verify it offline without trusting the channel.

62. **Symmetric encryption is also known as** *[nipu bhai mcq 531]*  
   (a) Public key encryption  
   (b) Asymmetric encryption  
   (c) Conventional encryption  
   (d) Hybrid encryption

   answer: c — Conventional encryption  
   explanation: Symmetric encryption uses the same key for encryption and decryption. Also called conventional encryption.

63. **Which cryptographic method is commonly used to ensure data integrity?** *[nipu bhai mcq 532]*  
   (a) Symmetric encryption  
   (b) Public key encryption  
   (c) Hashing  
   (d) Steganography

   answer: c — Hashing  
   explanation: Hash functions create a unique digest of the data. Any alteration changes the digest, helping verify integrity.

64. **Which process converts plaintext into ciphertext?** *[nipu bhai mcq 520]*  
   (a) Decryption  
   (b) Encryption  
   (c) Hashing only  
   (d) Routing

   answer: b — Encryption  
   explanation: Encryption transforms plaintext into ciphertext.

65. **Which of the following statement is/are FALSE?** *[nipu bhai mcq 493]*  
   (i) A firewall acts as a packet filter inspecting all the packets entering the local network.
   (ii) Digital signatures do not provide no repudiation.
   (iii) Asymmetric cryptography uses both public and private keys.

   (a) Only (ii) and (iii)  
   (b) Only (ii)  
   (c) (iii) Only  
   (d) None of the above

   answer: b — Only (ii)  
   explanation: Option a: A firewall acts as a packet filter inspecting all the packets entering the local network. True, A packet-filtering firewall examines each packet that crosses the firewall and tests the packet according to a set of rules that you set up. If the packet passes the test, it's allowed to pass to the local network. If the packet doesn't pass, it's rejected. Packet filters are the least expensive type of firewall. Option b: Digital signatures do not provide nonrepudiation. False, Digital signatures (combined with other measures) can offer non-repudiation when it comes to online transactions, where it is crucial to ensure that a party to a contract or a communication can't deny the authenticity of their signature on a document or send the message in the first place. Option c: Asymmetric cryptography uses both public and private keys. True, Asymmetric Encryption uses two distinct, yet related keys. One key, the Public Key, is used for encryption and the other, the Private Key, is for decryption. As implied in the name, the Private Key is intended to be private so that only the authenticated recipient can decrypt the message. Hence the correct answer is Only (ii).

66. **Cryptography primarily deals with:** *[nipu bhai mcq 520]*  
   (a) Data compression  
   (b) Secure communication  
   (c) Database normalization  
   (d) CPU scheduling

   answer: b — Secure communication  
   explanation: Cryptography is concerned with protecting information and secure communication.

67. **On comparing AES with DES, which of the following functions from DES does not have an equivalent AES function?** *[nipu bhai mcq 529]*  
   (a) f function  
   (b) permutation p  
   (c) swapping of halves  
   (d) XOR of subkey with function f

   answer: c — swapping of halves  
   explanation: DES splits data into left and right halves and swaps them in each round. AES does not perform half swapping; it uses substitution, shift rows, mix columns, and add round keys.

68. **What is a one-way password file?** *[nipu bhai mcq 530]*  
   (a) A scheme in which the password is jumbled and stored  
   (b) A scheme in which the password is XOR with a key and stored  
   (c) A scheme in which the hash of the password is stored  
   (d) A scheme in which the password is passed through a PRF, which is then stored

   answer: c — A scheme in which the hash of the password is stored  
   explanation: In a one-way password file the system stores only the hash of the password. At login it hashes what was typed and compares the hashes, so the file never holds a recoverable password. (Note: this question and the 'effectiveness of a 128 bit hash value' item keyed to 2^-112 sit oddly beside the 2^-n rule above, so that key is worth re-checking before merging.)

69. **Which of the following is false for ECB mode of operation?** *[nipu bhai mcq 529]*  
   i) The Plain text is broken into blocks of size 128 bytes
   ii) Blocks can be swapped, repeated, replaced without recipient noticing
   iii) Good for short data
   iv) Encryption of each block is done separately using a randomly generated key for each block

   (a) i) only  
   (b) ii) and iii)  
   (c) i) and iv)  
   (d) i) ii) and iv)

   answer: c — i) and iv)  
   explanation: i) False because the block size is not necessarily 128 bytes; standard AES blocks are 128 bits (16 bytes). iv) False because ECB uses the same key for all blocks, not a randomly generated key for each block. ii) True: ECB is vulnerable to block swapping or repetition. iii) True: Good for short data, not for large repetitive patterns.

70. **Which cryptography approach is most often used by today's internet businesses and users?** *[nipu bhai mcq 527]*  
   (a) Public key infrastructure  
   (b) Output feedback  
   (c) Encrypting File System  
   (d) Single sign-on

   answer: a — Public key infrastructure  
   explanation: PKI uses asymmetric cryptography (public and private keys) for secure communication, authentication, and digital signatures. Widely used for SSL/TLS, e-commerce, email encryption.

## Security Principles (CIA Triad) (34)

1. **The CIA triad stands for** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Control, Identity, Access  
   (b) Cipher, Integrity, Authentication  
   (c) Confidentiality, Identity, Authorization  
   (d) Confidentiality, Integrity, Availability

   answer: d — Confidentiality, Integrity, Availability
   explanation: The three basic goals of security.

2. **Encryption mainly protects which goal of the CIA Triad?** *[nipu bhai mcq clouditorg exam]*  
   (a) Accounting  
   (b) Confidentiality  
   (c) Availability  
   (d) Integrity

   answer: b — Confidentiality
   explanation: Encryption keeps data secret from unauthorized people, which is confidentiality.

3. **Which of the following is NOT one of the three goals of the CIA Triad?** *[nipu bhai mcq clouditorg exam]*  
   (a) Availability  
   (b) Authorization  
   (c) Integrity  
   (d) Confidentiality

   answer: b — Authorization
   explanation: The CIA Triad stands for Confidentiality, Integrity and Availability. Authorization is an access-control step, not a CIA goal.

4. **An attacker secretly changes the balance in a bank record. Which CIA goal is violated?** *[nipu bhai mcq clouditorg exam]*  
   (a) Integrity  
   (b) Authentication  
   (c) Confidentiality  
   (d) Availability

   answer: a — Integrity
   explanation: Integrity means data stays correct and is not changed without permission.

5. **Regular backups and redundant servers mainly support which CIA goal?** *[nipu bhai mcq clouditorg exam]*  
   (a) Non-repudiation  
   (b) Integrity  
   (c) Confidentiality  
   (d) Availability

   answer: d — Availability
   explanation: Backup and redundancy keep data and systems ready when needed.

6. **Which comes first in a secure login process?** *[nipu bhai mcq clouditorg exam]*  
   (a) Authorization, then authentication  
   (b) Both at the same time  
   (c) Neither is needed  
   (d) Authentication, then authorization

   answer: d — Authentication, then authorization
   explanation: The system first checks who you are (authentication) and then decides what you may do (authorization).

7. **A DoS attack mainly affects which goal of the CIA triad?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Authentication  
   (b) Integrity  
   (c) Availability  
   (d) Confidentiality

   answer: c — Availability  
   explanation: DoS makes the service unavailable to legitimate users.

8. **An attacker secretly changes the transaction amount while a message is in transit. This is an active attack that violates** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Non-repudiation only  
   (b) Confidentiality  
   (c) Availability  
   (d) Integrity

   answer: d — Integrity  
   explanation: Unauthorized modification of data in transit breaks data integrity.

9. **Which of the following represents the three standard categories of authentication factors?** *[nipu bhai mcq 518]*  
   (a) Something you know, something you have, something you are  
   (b) Username, Password, Email  
   (c) PIN, Smart Card, Security Guard  
   (d) Encryption, Hashing, Salting

   answer: a — Something you know, something you have, something you are  
   explanation: Something you know, something you have, something you are — Knowledge (password), Possession (token/phone), and Inherence (fingerprint/biometrics) constitute the 3 core factors.

10. **Installing an Uninterruptible Power Supply (UPS) in a bank server room primarily protects which security objective?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Authentication

   answer: c — Availability  
   explanation: UPS power backups ensure continuous system uptime during electrical outages, maintaining system Availability.

11. **In general how many key elements constitute the entire security structure?** *[nipu bhai mcq 513]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: The 4 key elements that constitute the security are: confidentiality, integrity, authenticity & availability. Authenticity is not considered as one of the key elements in some other security models, but the popular CIA Triad eliminates this as authenticity at times comes under confidentiality & availability.

12. **This is the model designed for guiding the policies of Information security within a company, firm or organization. What is "this" referred to here?** *[nipu bhai mcq 514]*  
   (a) Confidentiality  
   (b) Non-repudiation  
   (c) CIA Triad  
   (d) Authenticity

   answer: c — CIA Triad  
   explanation: Various security models were being developed till date. This is by far the most popular and widely used model which focuses on the information's confidentiality, integrity as well as availability and how these key elements can be preserved for a better security in any organization.

13. **When you use the word ______ it means you are protecting your data from getting disclosed.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authentication  
   (d) Availability

   answer: a — Confidentiality  
   explanation: Confidentiality is what every individual prefer in terms of physical privacy as well as digital privacy. This term means our information needs to be protected from getting disclose to unauthorised parties, for which we use different security mechanisms like password protection, biometric security, OTPs (One Time Passwords) etc.

14. **______ means the protection of data from modification by unauthorised users.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authentication  
   (d) Non-repudiation

   answer: b — Integrity  
   explanation: Integrity means data cannot be changed by anyone without authority, so what the receiver gets is what the sender sent. Confidentiality hides data, authentication proves identity and non-repudiation stops a sender denying what they sent.

15. **______ of information means, only authorised users are capable of accessing the information.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Non-repudiation  
   (d) Availability

   answer: a — Confidentiality  
   explanation: Information seems useful only when right people (authorised users) access it after going through proper authenticity check. The key element availability ensures that only authorised users are able to access the information.

16. **Why these 4 elements (confidentiality, integrity, authenticity & availability) are considered fundamental?** *[nipu bhai mcq 515]*  
   (a) They help understanding hacking better  
   (b) They are key elements to a security breach  
   (c) They help understands security and its components better  
   (d) They help to understand the cyber-crime better

   answer: c — They help understands security and its components better  
   explanation: The four elements of security specifically confidentiality, integrity, authenticity & availability helps in better understanding the pillars of security and its different components.

17. **This helps in identifying the origin of information and authentic user. This referred to here as ______** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authenticity  
   (d) Availability

   answer: c — Authenticity  
   explanation: The key element, authenticity helps in assuring the fact that the information is from the original source.

18. **Which of these is not a proper method of maintaining confidentiality?** *[nipu bhai mcq 516]*  
   (a) Biometric verification  
   (b) ID and password based verification  
   (c) 2-factor authentication  
   (d) switching off the phone

   answer: d — switching off the phone  
   explanation: Switching off the phone in the fear of preserving the confidentiality of data is not a proper solution for data confidentiality. Fingerprint detection, face recognition, password-based authentication, two-step verifications are some of these.

19. **Data integrity gets compromised when ______ and ______ are taken control off.** *[nipu bhai mcq 516]*  
   (a) Access control, file deletion  
   (b) Network, file permission  
   (c) Access control, file permission  
   (d) Network, system

   answer: c — Access control, file permission  
   explanation: The two key ingredients that need to be kept safe are: access control & file permission in order to preserve data integrity.

20. **One common way to maintain data availability is ______** *[nipu bhai mcq 516]*  
   (a) Data clustering  
   (b) Data backup  
   (c) Data recovery  
   (d) Data Altering

   answer: b — Data backup  
   explanation: For preventing from data-loss, or damage data backup can be done and stored in a different geographical location so that it can sustain its data from natural disasters & unpredictable events.

21. **Which objective ensures that unauthorized users cannot read information?** *[nipu bhai mcq 520]*  
   (a) Integrity  
   (b) Confidentiality  
   (c) Availability  
   (d) Routing

   answer: b — Confidentiality  
   explanation: Confidentiality protects information from unauthorized disclosure.

22. **Which objective concerns detecting unauthorized modification?** *[nipu bhai mcq 521]*  
   (a) Integrity  
   (b) Confidentiality  
   (c) Non-repudiation  
   (d) Compression

   answer: a — Integrity  
   explanation: Integrity concerns unauthorized modification of data.

23. **A digital signature is a mathematical technique which validates?** *[nipu bhai mcq 525]*  
   (a) authenticity  
   (b) integrity  
   (c) Non-repudiation  
   (d) All of the above

   answer: d — All of the above  
   explanation: A digital signature is a mathematical technique which validates the authenticity, non-repudiation and integrity of a message, software or digital documents.

24. **Which of the following is an objective of network security?** *[nipu bhai mcq 527]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) All of the above

   answer: d — All of the above  
   explanation: The objectives of network security are Confidentiality, Integrity, and Availability. - Confidentiality: The function of confidentiality is to keep sensitive company information safe from unwanted access. The confidentiality component of network security ensures that data is only accessible to those who are authorized to see it. - Integrity: This goal entails ensuring and preserving data accuracy and consistency. The purpose of integrity is to ensure that data is accurate and not tampered with by unauthorized individuals. - Availability: The purpose of availability in Network Security is to ensure that data, network resources, and services are always available to legitimate users, whenever they need them.

25. **To check integrity of a message, or document, receiver creates the-** *[nipu bhai mcq 531]*  
   (a) Hash table  
   (b) Hash tag  
   (c) Hypertext  
   (d) Fingerprint

   answer: b — Hash tag  
   explanation: A hash function generates a unique fixed-size value (hash or digest) from the message. The receiver computes this hash to verify message integrity; if the hash matches the sender's hash, the message is intact.

26. **Encryption and decryption provide secrecy, or confidentiality, but not** *[nipu bhai mcq 531]*  
   (a) Authentication  
   (b) Integrity  
   (c) Privacy  
   (d) All of the above

   answer: b — Integrity  
   explanation: Encryption ensures only authorized parties can read the message (confidentiality). Integrity ensures the message has not been altered, which requires hashing or MAC.

27. **Digest created by a hash function is normally called a** *[nipu bhai mcq 531]*  
   (a) Modification detection code (MDC)  
   (b) Modify authentication connection  
   (c) Message authentication control  
   (d) Message authentication cipher

   answer: a — Modification detection code (MDC)  
   explanation: MDC or message digest is a small fixed-size value that represents the original message. It is used to detect modifications.

28. **When data must arrive at receiver exactly as they were sent, its called** *[nipu bhai mcq 531]*  
   (a) Message Confidentiality  
   (b) Message Integrity  
   (c) Message Splashing  
   (d) Message Sending

   answer: b — Message Integrity  
   explanation: Integrity ensures that the data has not been altered during transmission.

29. **In cyber security, the principle of least privilege means:** *[nipu bhai mcq 532]*  
   (a) Giving every user access to all system resources  
   (b) Providing users with only the minimum access needed to perform their tasks  
   (c) Allowing system administrators unlimited access by default  
   (d) Denying access to all external users

   answer: b — Providing users with only the minimum access needed to perform their tasks  
   explanation: Limits access rights to reduce risk of misuse or attack. Users can only access resources required for their role.

30. **Many social media sites and services provide ______ for legitimate account verification.** *[nipu bhai mcq 533]*  
   (a) Retina scanning  
   (b) Fingerprint scanning  
   (c) CAPTCHA  
   (d) 2-step verification

   answer: d — 2-step verification  
   explanation: With 2-Step Verification (which is also known as 2-factor authentication), users can add an extra layer of security to your account. After login, it asks for your existing phone number to send an OTP for layer-2 verification.

31. **Which pillar of the CIA Triad is compromised if an unauthorized hacker modifies account balances in a bank database?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Non-repudiation

   answer: b — Integrity  
   explanation: Unauthorized modification or tampering with data directly violates the Integrity principle.

32. **______ is the practice and precautions taken to protect valuable information from unauthorised access, recording, disclosure or destruction.** *[nipu bhai mcq 516]*  
   (a) Network Security  
   (b) Database Security  
   (c) Information Security  
   (d) Physical Security

   answer: c — Information Security  
   explanation: Information Security (abbreviated as InfoSec) is a process or set of processes used for protecting valuable information for alteration, destruction, deletion or disclosure by unauthorised users.

33. **Which of the following is a component of cyber security?** *[nipu bhai mcq 533]*  
   (a) Internet Of Things  
   (b) AI  
   (c) Database  
   (d) Attacks

   answer: a — Internet Of Things  
   explanation: The Internet of Things (IoT) is a network of physical objects embedded with sensors, software, and other technologies to connect and exchange data with other devices and systems through the internet.

34. **When integrity is lacking in a security system, ______ occurs.** *[nipu bhai mcq 515]*  
   (a) Database hacking  
   (b) Data deletion  
   (c) Data tampering  
   (d) Data leakage

   answer: c — Data tampering  
   explanation: The term data tampering is used when integrity is compromised in any security model and checking its integrity later becomes costlier. Example: let suppose you sent $50 to an authorised person and in between a Man in the Middle (MiTM) attack takes place and the value has tampered to $500. This is how integrity is compromised.

## Malware & Security Threats (11)

1. **The full form of Malware is ________** *[nipu bhai mcq clouditorg exam], [nipu bhai mcq 506], [nipu bhai mcq 525]*  
   (a) Malfunctioned Software  
   (b) Multipurpose Software  
   (c) Malicious Software  
   (d) Malfunctioning of Security

   answer: c — Malicious Software
   explanation: Malware = Malicious Software.

2. **------- is a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[nipu bhai mcq clouditorg exam]*  
   (a) Spyware  
   (b) Ransomware  
   (c) Cross-site Scripting  
   (d) Backdoor

   answer: d — Backdoor
   explanation: A backdoor lets an attacker get back into a compromised system remotely.

3. **Which malware spreads by itself across a network without needing a host file or user action?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Virus  
   (b) Trojan  
   (c) Worm  
   (d) Adware

   answer: c — Worm
   explanation: A virus needs a host file and user action; a worm self-replicates over the network.

4. **What is the best way to recover from a ransomware attack?** *[nipu bhai mcq clouditorg exam]*  
   (a) Add more RAM  
   (b) Restore from an offline backup  
   (c) Pay the ransom  
   (d) Defragment the disk

   answer: b — Restore from an offline backup
   explanation: A clean offline backup lets you restore files without paying the attackers.

5. **Ransomware is malware that:** *[nipu bhai mcq clouditorg exam]*  
   (a) Blocks only advertisements  
   (b) Speeds up the computer  
   (c) Encrypts the victim's files and demands payment  
   (d) Deletes only temporary files

   answer: c — Encrypts the victim's files and demands payment
   explanation: Attackers demand a ransom in exchange for the decryption key.

6. **From the options below, which of them is not a threat to information security?** *[nipu bhai mcq 516]*  
   (a) Disaster  
   (b) Eavesdropping  
   (c) Information leakage  
   (d) Regular data backup

   answer: d — Regular data backup  
   explanation: Disaster, eavesdropping and information leakage come under information security threats whereas not changing the default password of any system, hardware or any software comes under the category of vulnerabilities that the user may pose to its system.

7. **Which of the following is an anti-virus program?** *[nipu bhai mcq 510]*  
   (a) Norton  
   (b) K7  
   (c) Quick Heal  
   (d) All of these

   answer: d — All of these  
   explanation: Norton, K7 and Quick Heal are all antivirus products, so every option listed is one.

8. **All of the following are examples of real security and privacy threats except:** *[nipu bhai mcq 510]*  
   (a) Hackers  
   (b) Virus  
   (c) Spam  
   (d) Worm

   answer: c — Spam  
   explanation: Spam is unwanted bulk mail - a nuisance rather than a genuine security and privacy threat on its own. Hackers, viruses and worms all actively attack a system.

9. **Firewall is a type of ______** *[nipu bhai mcq 510]*  
   (a) Virus  
   (b) Security Threat  
   (c) Worm  
   (d) None of these

   answer: d — None of these  
   explanation: Firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules.

10. **These are a collective term for malicious spying programs used for secretly monitoring someone's activity and actions over a digital medium.** *[nipu bhai mcq 513]*  
   (a) Malware  
   (b) Remote Access Trojans  
   (c) Keyloggers  
   (d) Spyware

   answer: d — Spyware  
   explanation: Spyware is professional malicious spying software that is hard to detect by anti-malware or antivirus programs because they are programmed in such a skillful way. These types of software keep on collecting personal information, surfing habits, surfing history as well as credit card details.

11. **Computer viruses are ______** *[nipu bhai mcq 510]*  
   (a) Man Made  
   (b) Naturally Occur  
   (c) Machine Made  
   (d) All of these

   answer: a — Man Made  
   explanation: Computer viruses are man made: somebody writes the code deliberately. Nothing about them arises on its own.

## Security Devices & Firewalls (7)

1. **A firewall primarily protects a system by:** *[nipu bhai mcq 532]*  
   (a) Encrypting data stored on the hard drive  
   (b) Filtering incoming and outgoing network traffic  
   (c) Scanning emails for phishing content  
   (d) Detecting hardware malfunctions

   answer: b — Filtering incoming and outgoing network traffic  
   explanation: Firewalls monitor and control network traffic based on security rules. They do not encrypt storage, scan emails, or detect hardware malfunctions.

2. **When discussing IDS/IPS, what is a signature?** *[nipu bhai mcq 488]*  
   (a) It refers to "normal," baseline network behavior  
   (b) It is used to authorize the users on a network  
   (c) An electronic signature used to authenticate the identity of a user on the network  
   (d) Attack-definition file

   answer: d — Attack-definition file  
   explanation: IDSes work in a manner similar to modern antivirus technology. They are constantly updated with attack-definition files (signatures) that describe each type of known malicious activity. Nemean is a popular signature generation method for conventional computer networks.

3. **A stateful firewall maintains a ________ which is a list of active connections.** *[nipu bhai mcq 494]*  
   (a) Routing table  
   (b) Bridging table  
   (c) State table  
   (d) Connection table

   answer: a — Routing table  
   explanation: The routing table basically gives the state of each connection i.e. whether the connection is active or not. A routing table ensures the best performance for the stateful firewall.

4. **______ is the kind of firewall is connected between the device and the network connecting to internet.** *[nipu bhai mcq 517]*  
   (a) Hardware Firewall  
   (b) Software Firewall  
   (c) Stateful Inspection Firewall  
   (d) Microsoft Firewall

   answer: a — Hardware Firewall  
   explanation: Hardware firewalls are those firewalls that need to be connected as additional hardware between the device through which the internet is coming to the system and the network used for connecting to the internet.

5. **A firewall protects which of the following attacks?** *[nipu bhai mcq 523]*  
   (a) Phishing  
   (b) Dumpster diving  
   (c) Denial of Service (DoS)  
   (d) Shoulder surfing

   answer: c — Denial of Service (DoS)  
   explanation: Firewalls are used to protect the computer network and restricts illicit traffic. Denial of Service (DoS) attack is one such automated attack which a firewall with proper settings and the updated version can help mitigate/block some DoS traffic.

6. **Which of the following deals with network intrusion detection and real-time traffic analysis?** *[nipu bhai mcq 533]*  
   (a) John the Ripper  
   (b) L0phtCrack  
   (c) Snort  
   (d) Nessus

   answer: c — Snort  
   explanation: Snort is a network intrusion detecting application that deals with real-time traffic analysis. As the rules are set and kept updated, they help in matching patterns against known patterns and protect your network.

7. **______ is software that is installed using an internet connection or they come by-default with operating systems.** *[nipu bhai mcq 517]*  
   (a) Hardware Firewall  
   (b) Software Firewall  
   (c) Stateful Inspection Firewall  
   (d) Microsoft Firewall

   answer: b — Software Firewall  
   explanation: Software firewalls are those kinds of firewalls that are installed in the system using internet connection as we install normal applications and update them. Some operating system vendors provide default firewalls with their operating systems.

## Cyber Ethics & Cyber Law (5)

1. **Which of the following do not comes under the three pillars of digital privacy?** *[nipu bhai mcq 527]*  
   (a) Information privacy  
   (b) Individual privacy  
   (c) Communication privacy  
   (d) Family privacy

   answer: d — Family privacy  
   explanation: Digital Privacy encompasses 3 sub-pillars; information privacy, individual privacy, and communication privacy. Family privacy is not a part of its 3-pillars.

2. **Which of the following is not an example of a computer as weapon cyber-crime?** *[nipu bhai mcq 533]*  
   (a) Credit card fraudulent  
   (b) Spying someone using keylogger  
   (c) IPR Violation  
   (d) Pornography

   answer: b — Spying someone using keylogger  
   explanation: DDoS (Distributed Denial of Service), IPR violation, pornography are mass attacks done using a computer. Spying someone using keylogger is an example of peer-to-peer attack.

3. **They are nefarious hackers, and their main motive is to gain financial profit by doing cyber crimes. Who are "they" referred to here?** *[nipu bhai mcq 533]*  
   (a) White Hat Hackers  
   (b) Black Hat Hackers  
   (c) Hacktivists  
   (d) Gray Hat Hackers

   answer: b — Black Hat Hackers  
   explanation: Black Hat hackers, often known as "crackers," are a sort of cyber crime that gain illegal access to a user's account or system in order to steal confidential data or introduce malware into the system for personal gain or to harm the company.

4. **Who coined the term "cyberspace"?** *[nipu bhai mcq 506]*  
   (a) Andrew Tannenbaum  
   (b) Scott Fahlman  
   (c) William Gibson  
   (d) Richard Stallman

   answer: c — William Gibson  
   explanation: In the year 1982, an American–Canadian fiction pioneer cum writer, William Gibson explored the different streams of technologies and coined the term "cyberspace". The term defines interconnected technologies that help in sharing information, interact with digital devices, storage and digital entertainment, computer and network security and stuff related to information technology.

5. **The amateur or newbie in the field of hacking who don't have many skills about coding and in-depth working of security and hacking tools are called ________** *[nipu bhai mcq 506]*  
   (a) Sponsored Hackers  
   (b) Hactivists  
   (c) Script Kiddies  
   (d) Whistle Blowers

   answer: c — Script Kiddies  
   explanation: Script Kiddies are new to hacking and at the same time do not have many interests in developing coding skills or find bugs of their own in systems; rather they prefer downloading of available tools (developed by elite hackers) and use them to break any system or network. They just try to gain attention of their friend circles.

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

## Web Security Vulnerabilities (4)

1. **XSS is abbreviated as ______** *[nipu bhai mcq 510]*  
   (a) Extreme Secure Scripting  
   (b) Cross Site Security  
   (c) X Site Scripting  
   (d) Cross Site Scripting

   answer: d — Cross Site Scripting  
   explanation: Cross Site Scripting is another popular web application attack type that can hamper the reputation of any site.

2. **Consider the following statements:** *[nipu bhai mcq 514]*  
   1. SQL Injection targets database queries.
   2. It can potentially expose confidential data.
   3. Parameterized queries can help prevent it.
   4. It is primarily a physical security attack.
   Which are correct?

   (a) 1 and 2 only  
   (b) 1, 2 and 3 only  
   (c) 2, 3 and 4 only  
   (d) All four

   answer: b — 1, 2 and 3 only  
   explanation: SQL injection targets the database query, can expose confidential data, and parameterized queries are the standard defence, so statements 1, 2 and 3 hold. It is a software attack, not a physical one, so statement 4 is wrong.

3. **______ is a code injecting method used for attacking the database of a system website.** *[nipu bhai mcq 510]*  
   (a) HTML injection  
   (b) SQL Injection  
   (c) Malicious code injection  
   (d) XML Injection

   answer: b — SQL Injection  
   explanation: SQLi (Structured Query Language Injection) is a popular attack where SQL code is targeted or injected for breaking the web application having SQL vulnerabilities. This allows the attacker to run malicious code and take access to the database of that server.

4. **This attack can be deployed by injection a malicious code in a website's comment section. What is "this" attack referred to here?** *[nipu bhai mcq 512]*  
   (a) SQL injection  
   (b) HTML Injection  
   (c) Cross Site Scripting (XSS)  
   (d) Cross Site Request Forgery (XSRF)

   answer: c — Cross Site Scripting (XSS)  
   explanation: XSS attack can be infused by putting the malicious code (which gets automatically run) in any comment section or feedback section of any webpage (usually a blogging page). This can hamper the reputation of a site and the attacker may place any private data or personal credentials.
