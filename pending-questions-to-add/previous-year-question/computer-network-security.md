<!-- TOC START -->
**Table of Contents** — 7 subtopics · 43 questions

MCQ **previous-year questions** for **Computer Network Security**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Security Principles (CIA Triad) (10)](#security-principles-cia-triad-10)
- [Cryptography (9)](#cryptography-9)
- [Security Devices & Firewalls (9)](#security-devices--firewalls-9)
- [Malware & Security Threats (6)](#malware--security-threats-6)
- [Security Protocols (4)](#security-protocols-4)
- [Cyber Attacks & Threats (4)](#cyber-attacks--threats-4)
- [Cyber Ethics & Cyber Law (1)](#cyber-ethics--cyber-law-1)

<!-- TOC END -->

---

## Security Principles (CIA Triad) (10)







1. **What is Two-Factor Authentication?** *[Senior Officer (IT) 2026 nipu bhai mcq 517], [Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) A security process that requires two different methods of verification  
   (b) A method of creating two user accounts  
   (c) A technique used to store two copies of data  
   (d) A process of using two passwords only

   answer: a — A security process that requires two different methods of verification  
   explanation: 2FA adds an extra defense layer by requiring two independent factors: knowledge (password), possession (phone/token), or inherence (biometrics).

2. **Which of the following best describes the CIA Triad in information security?** *[Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Confidentiality, Integrity, Availability  
   (b) Confidentiality, Internet, Authentication  
   (c) Communication, Integrity, Access  
   (d) Cryptography, Identification, Authorization

   answer: a — Confidentiality, Integrity, Availability  
   explanation: The CIA Triad stands for Confidentiality, Integrity and Availability - the three goals every security control serves.

3. **Which of the following is the most secure method for remote administration of a Linux server?** *[Officer (IT) 2026 nipu bhai mcq 582], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Telnet using root account  
   (b) SSH using password authentication  
   (c) SSH using key-based authentication  
   (d) VNC without encryption

   answer: c — SSH using key-based authentication  
   explanation: SSH with key-based authentication is the most secure of the four: there is no password to guess or phish, and the session is encrypted. Telnet and unencrypted VNC send everything in clear.

4. **A distributed store keeps serving requests on both sides of a network partition. According to the CAP theorem, which property is sacrificed?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Partition tolerance  
   (b) Availability  
   (c) Latency  
   (d) Consistency

   answer: d — Consistency  
   explanation: According to the CAP Theorem, a distributed system must balance three properties: C – Consistency: All nodes see the same latest data. A – Availability: Every request receives a response. P – Partition Tolerance: The system continues operating despite network communication failures. During a network partition, choosing Availability over Consistency means sacrificing Consistency. So, Consistency is sacrificed.

5. **A logged-in user with a "viewer" role receives HTTP 403 on an admin page. Which concept denied access?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Authentication  
   (b) Encryption  
   (c) Hashing  
   (d) Authorization

   answer: d — Authorization  
   explanation: The user is already logged in (authenticated), but the viewer role does not have permission to access the admin page. Therefore, access is denied by Authorization, resulting in HTTP 403 Forbidden. 401 = Authentication problem. 403 = Authorization/permission problem.

6. **Which technology distributes incoming requests across multiple servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) ARP  
   (b) Load balancing  
   (c) Subnetting  
   (d) Encapsulation

   answer: b — Load balancing  
   explanation: Load balancing distributes incoming requests across multiple servers to improve performance, reliability, and availability. Suppose a website runs on three servers. Instead of sending all requests to one server, the load balancer distributes them among available servers.

7. **Which authorization framework is most commonly used in the hidden layers of decentralized networks?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) Sigmoid  
   (b) Tech  
   (c) ReLU  
   (d) Softmax

   answer: c — ReLU  
   explanation: a Sigmoid – Activation function; সাধারণত binary output/probability-এর ক্ষেত্রে ব্যবহৃত হয়। (b) Tech – প্রচলিত কোনো standard activation function নয়। (c) Relu – Rectified Linear Unit; Neural Network-এর hidden layers-এ বহুল ব্যবহৃত activation function। (d) Softmax – সাধারণত multi-class classification-এর output layer-এ ব্যবহৃত হয়।

8. **Which of the following is an example of "something you are" in authentication?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Password  
   (b) Smart Card  
   (c) Fingerprint  
   (d) PIN

   answer: c — Fingerprint  
   explanation: c \*\*Something you are:\*\* This refers to unique physical or biological characteristics (biometrics). A \*\*fingerprint\*\* is an inherent physical trait unique to you, making it a perfect example of this factor. Other examples include facial recognition, iris scans, and voice patterns. \*\*(a) Password: "something you know"\*\* \*\*(b) Smart Card: "something you have"\*\* \*\*(d) PIN: "something you know"\*\*

9. **Which switching technique is used by the Internet?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching  
   explanation: Packet switching is highly efficient because it allows multiple users to share the same network bandwidth. It supports dynamic routing, adapts to changing network conditions, and ensures data integrity through error checking and retransmission mechanisms.

10. **In the CIA Triad, what does "A" stand for?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) Authentication  
   (b) Availability  
   (c) Authorization  
   (d) Access Control

   answer: b — Availability  
   explanation: CIA Triad has three terms, C = Confidentiality, I = Integrity, A = Availability.

## Cryptography (9)







1. **Which one of the following is false for cryptography?** *[Senior Officer (IT) 2021 nipu bhai mcq 478]*  
   (a) Asymmetric key system uses only the private key  
   (b) An asymmetric key system makes use of both the public key and the private key  
   (c) An Asymmetric key system is used as a Public Key Infrastructure or PKI for short  
   (d) None of the above statements is false

   answer: a — Asymmetric key system uses only the private key  
   explanation: An asymmetric system always works with a key pair: the public key encrypts and the private key decrypts (or the reverse for signatures). Saying it uses only the private key is therefore false.

2. **What is the primary function of Network Address Translation (NAT)?** *[Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810]*  
   (a) Encrypt network traffic  
   (b) Convert private IP addresses into public IP addresses  
   (c) Assign MAC addresses  
   (d) Block viruses

   answer: b — Convert private IP addresses into public IP addresses  
   explanation: NAT rewrites a host's private IP address into a public one on the way out and back again on the way in, so a whole private LAN can share a few public addresses. It does not encrypt, assign MAC addresses or block viruses.

3. **Which protocol is used for secure web browsing?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) WWW  
   (b) RSA  
   (c) ftp  
   (d) https

   answer: d — https  
   explanation: HTTPS is HTTP wrapped in TLS, so the page and the form data travel encrypted. WWW is not a protocol, RSA is a cipher and FTP is unencrypted file transfer.

4. **What is the useful technique of Password security?** *[Senior Officer (IT) 2026 nipu bhai mcq 518]*  
   (a) Storing passwords in a text file  
   (b) Encryption  
   (c) Salted Hash  
   (d) Plain text storage

   answer: c — Salted Hash  
   explanation: Salted hashing transforms passwords into cryptographically secure, non-reversible strings with random salt values to prevent rainbow table reverse lookups.

5. **Which cryptographic algorithm is asymmetric?** *[49th Special BCS nipu bhai mcq 526], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) DES  
   (b) AES  
   (c) Triple DES  
   (d) RSA

   answer: d — RSA  
   explanation: RSA is asymmetric - it uses a public key to encrypt and a matching private key to decrypt. DES, AES and Triple DES are all symmetric.

6. **User passwords in Linux are stored as** *[Senior Officer (IT) 2021 nipu bhai mcq 583]*  
   (a) Direct text data  
   (b) Encrypted using some sort of hashing function  
   (c) Encrypted using monoalphabetic cipher  
   (d) Encrypted using a homophonic substitution cipher

   answer: a — Direct text data  
   explanation: The book keys this to 'Direct text data'. Note that Linux actually stores a salted hash of the password in /etc/shadow, which matches option (b), so this key is worth re-checking before the question is merged.

7. **A hash table of length 10 uses open addressing with hash function h(k)=k mod 10, and linear probing. After inserting 6 values into an empty hash table, the table is as shown below.** *[nipu bhai mcq 733]*  
   | 0 | |
   |---|---|
   | 1 | |
   | 2 | 42 |
   | 3 | 23 |
   | 4 | 34 |
   | 5 | 52 |
   | 6 | 46 |
   | 7 | 33 |
   | 8 | |
   | 9 | |
   Which one of the following choices gives a possible order in which the key values could have been inserted in the table?

   (a) 46, 42, 34, 52, 23, 33  
   (b) 34, 42, 23, 52, 33, 46  
   (c) 46, 34, 42, 23, 52, 33  
   (d) 42, 46, 33, 23, 34, 52

   answer: c — 46, 34, 42, 23, 52, 33  
   explanation: Explanation Here linear probing is used with the hash function h(k)=k mod 10. Let's analyze all the options carefully: | Key | A | B | C | D | |---|---|---|---|---| | 0 | | | | | | 1 | | | | | | 2 | 42 | 42 | 42 | 42 | | 3 | 52 | 23 | 23 | 33 | | 4 | 34 | 34 | 34 | 23 | | 5 | 23 | 52 | 52 | 34 | | 6 | 46 | 33 | 46 | 46 | | 7 | 33 | 46 | 33 | 52 | | 8 | | | | | | 9 | | | | | After analyzing all the options (c) is the correct possible order in which the key values could have been inserted in the table (a) doesn’t create the hash table as the element 52 appears before 23 in this sequence. (b) doesn't create the hash table as the element 33 appears before 46 in this sequence. (c) create the hash table as the element 42, 23 and 34 appear before 52 and 33, and 46 appears before 33. (d) doesn't create the hash table as element 33 appears before 23 in this sequence.

8. **Which technique is commonly used to protect stored passwords against offline guessing attacks?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 785]*  
   (a) Store passwords in plaintext  
   (b) Use reversible encryption alone  
   (c) Use a unique salt and a password-hashing  
   (d) None

   answer: c — Use a unique salt and a password-hashing  
   explanation: A unique salt adds a random string of characters to the plaintext password before it is hashed. This ensures that even if two users share the same password, they will have completely different hashes. This technique specifically protects against offline guessing attacks, dictionary attacks, and precomputed rainbow table attacks. Passwords should be stored using a strong, salted password-hashing algorithm, such as Argon2id, bcrypt, or scrypt, with a unique salt for each password. This makes offline guessing attacks more difficult.

9. **Which algorithm is a cryptographic hash function?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) AES  
   (b) RSA  
   (c) SHA-256  
   (d) Diffie-Hellman

   answer: c — SHA-256  
   explanation: SHA-256 (Secure Hash Algorithm 256-bit) → is a cryptographic hash function that converts any input into a unique, fixed-size 256-bit (32-byte) string, primarily used for data integrity. AES (Advanced Encryption Standard) → is a symmetric encryption algorithm. RSA (Rivest-Shamir-Adleman) → is an asymmetric public-key encryption and digital signature algorithm. Diffie-Hellman → a key exchange protocol, not a hash function.

## Security Devices & Firewalls (9)







1. **What is Firewall?** *[Senior Officer (IT) 2026 nipu bhai mcq 526], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) A device used for printing documents  
   (b) A network security system that filters network traffic  
   (c) A software used for creating presentations  
   (d) A device used for storing data

   answer: b — A network security system that filters network traffic  
   explanation: A firewall is a network security system that inspects traffic and filters it against a rule set, allowing what is permitted and dropping the rest.

2. **Which of the below-mentioned tool is used for Wi-Fi hacking?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) Wireshark  
   (b) Nessus  
   (c) Aircrack-ng  
   (d) Snort

   answer: c — Aircrack-ng  
   explanation: Aircrack-ng is a suite of tools used to assess Wi-Fi network security. It can analyze wireless traffic and test the security of supported Wi-Fi encryption mechanisms. | Tool | Primary purpose | |---|---| | Wireshark | Capturing and analyzing network packets | | Nessus | Vulnerability scanning | | Aircrack-ng | Wireless network security testing and Wi-Fi key auditing | | Snort | Network Intrusion Detection and Prevention (IDS/IPS) |

3. **Firewall examines each ______ that are entering or leaving the internal network.** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) emails users  
   (b) updates  
   (c) connections  
   (d) data packets

   answer: d — data packets  
   explanation: Firewalls examines each data packets that are entering or leaving the internal network which ultimately prevents unauthorized access.

4. **Which network security component is designed to passively monitor traffic and alert administrators to suspicious patterns without dropping packets inline?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) Stateful Firewall  
   (b) Intrusion Prevention System (IPS)  
   (c) Proxy Server  
   (d) Intrusion Detection System (IDS)

   answer: d — Intrusion Detection System (IDS)  
   explanation: An \*\*Intrusion Detection System (IDS)\*\* is designed to passively monitor network traffic and alert administrators to suspicious patterns without dropping packets inline.

5. **What is the main purpose of Network Address Translation (NAT) in modern networking?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Encrypting data packets in transit  
   (b) Conserving public IPv4 addresses by mapping private IPs to public IPs  
   (c) Automatically assigning IP addresses to end devices  
   (d) Translating domain names into IP addresses

   answer: b — Conserving public IPv4 addresses by mapping private IPs to public IPs  
   explanation: Network Address Translation (NAT) translates private IP addresses into public IP addresses, allowing multiple devices on a private network to share a public IPv4 address.

6. **What is the purpose of a Firewall?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) To increase internet speed  
   (b) To protect a network from unauthorized access  
   (c) To store data permanently  
   (d) To create computer programs

   answer: b — To protect a network from unauthorized access  
   explanation: A firewall filters the traffic entering and leaving a network against a set of rules, so it blocks unauthorised access while letting legitimate traffic through. It is a security control, not a storage or speed device.

7. **The address block 192.168.16.0/20 contains IP addresses.** *[49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) 1024  
   (b) 4096  
   (c) 2048  
   (d) 65536

   answer: b — 4096  
   explanation: Step 1: Understand /20 notation In CIDR notation, /20 means the first 20 bits are network bits. IPv4 addresses are 32 bits in total. Remaining bits for hosts = 32 − 20 = 12 bits. Step 2: Calculate number of IP addresses Number of IPs = $2^{\text{number of host bits}} = 2^{12}$ $2^{12}$ = 4096

8. **The firewall works at the _____ layer of OSI model.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Network  
   (b) Physical  
   (c) Data link  
   (d) Presentation

   answer: a — Network  
   explanation: A firewall monitors and controls network traffic, mainly based on IP addresses and packets. A traditional firewall primarily operates at the Network Layer (Layer 3) and Transport Layer (Layer 4) of the OSI model. • Layer 3 – Network: Filters based on IP address • Layer 4 – Transport: Filters based on TCP/UDP ports • Modern application-layer firewalls/WAFs can also work at Layer 7.

9. **Firewall is used to:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Store data  
   (b) Monitor network traffic  
   (c) Compile programs  
   (d) Create backups

   answer: b — Monitor network traffic  
   explanation: A firewall is a security system that monitors and controls incoming and outgoing network traffic based on predefined security rules. It helps protect a network from unauthorized access and cyber attacks..

## Malware & Security Threats (6)







1. **Which of the following is not a malware?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 509], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 525]*  
   (a) Virus  
   (b) Worm  
   (c) Bug  
   (d) Trojan

   answer: c — Bug  
   explanation: A bug is an accidental programming mistake, not software written to do harm, so it is not malware. A virus, a worm and a trojan are all written deliberately to damage or steal.

2. **Elaboration of VIRUS is ------------** *[Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 nipu bhai mcq 510], [Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 nipu bhai mcq 525]*  
   (a) Versatile Information Research Under Seize  
   (b) Vital Information Resource Under Seize.  
   (c) Volume of information Resource under Seize  
   (d) Video Information Resource Under Seize

   answer: b — Vital Information Resource Under Seize.  
   explanation: VIRUS is read as Vital Information Resources Under Seize - a backronym that describes what a virus does to the data it reaches.

3. **------- a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 523], [Combined Bank Assistant Programmer 2020 nipu bhai mcq 525]*  
   (a) Spyware  
   (b) Ransomware  
   (c) Cross-site Scripting  
   (d) Backdoor

   answer: d — Backdoor  
   explanation: A backdoor is software, or a configuration of existing software, left behind so the attacker can get back into the compromised system remotely at will. Spyware watches, ransomware encrypts and XSS attacks a web page's visitors.

4. **Which of the following is the best practice before installing new software on a bank computer?** *[Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Disable the firewall permanently.  
   (b) Verify that the software is from a trusted source.  
   (c) Turn off the antivirus permanently.  
   (d) Remove all existing software.

   answer: b — Verify that the software is from a trusted source.  
   explanation: Before installing anything on a bank computer, confirm it comes from a trusted, verified source - that is what keeps trojaned installers out. Disabling the firewall or antivirus only widens the hole.

5. **Which phase of Incident Response removes malware from infected systems?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Preparation  
   (b) Containment  
   (c) Eradication  
   (d) Recovery

   answer: c — Eradication  
   explanation: The \*\*Eradication\*\* phase of incident response removes malware and other threats from infected systems.

6. **What is a Bug?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) A type of computer hardware  
   (b) An error or defect in a software program  
   (c) A computer virus only  
   (d) A programming language

   answer: b — An error or defect in a software program  
   explanation: A software is an error in a computer program or system which can cause an incorrect and unexpected result. Through debugging bugs can be fixed.

## Security Protocols (4)







1. **Which of the following statements is false for SSL?** *[Senior Officer (IT) 2021 nipu bhai mcq 479]*  
   (a) Secure Sockets Layer (SSL) is a security protocol that provides privacy, authentication, and integrity to Internet communications  
   (b) SSL evolved into Transport Layer Security (TLS)  
   (c) SSL's final version was SSL 4.0  
   (d) None of the above statements is false

   answer: c — SSL's final version was SSL 4.0  
   explanation: SSL never reached a version 4.0 - it stopped at SSL 3.0 and was then replaced by TLS. The other statements about what SSL provides and how it became TLS are correct.

2. **Which of the items listed below is the least strong security protocol?** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 482]*  
   (a) SFTP  
   (b) SMTP  
   (c) SSL  
   (d) HTTPS

   answer: b — SMTP  
   explanation: SMTP as originally defined sends mail in clear text with no encryption or authentication, so it is the weakest of the four. SFTP, SSL and HTTPS all encrypt what they carry.

3. **Which of the following protocols is used together with HTTP in HTTPS?** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) SHA  
   (b) SSH  
   (c) TLS  
   (d) VPN

   answer: c — TLS  
   explanation: HTTPS (HyperText Transfer Protocol Secure) = HTTP + TLS TLS (Transport Layer Security) provides: Encryption → keeps data private Authentication → verifies server identity Data integrity → ensures data is not altered in transit SHA → a hashing algorithm, not a protocol SSH → secure shell for remote login VPN → creates a private network over the internet, not directly part of HTTPS

4. **HTTPS is more secure than HTTP because it uses:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) IP  
   (b) Encryption  
   (c) Cookies  
   (d) Proxy

   answer: b — Encryption  
   explanation: \*\*Encryption:\*\* HTTPS uses security protocols like Transport Layer Security (TLS) and Secure Sockets Layer (SSL)) to encrypt the communication. IP is used for addressing devices on a network. Cookies store user session data in the browser. Proxy acts as an intermediary server.

## Cyber Attacks & Threats (4)





1. **Which attack tricks a browser into sending an authenticated request?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) XSS  
   (b) CSRF  
   (c) DDoS  
   (d) Brute force

   answer: b — CSRF  
   explanation: CSRF (Cross-Site Request Forgery) tricks a user's browser into sending an unwanted, authenticated request to a website where the user is already logged in.

2. **Which attack floods a system with traffic?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Phishing  
   (b) DOS  
   (c) Spoofing  
   (d) Sniffing

   answer: b — DOS  
   explanation: A DoS attack overwhelms a server, network, or system by sending a huge amount of traffic or requests. Because of this excessive load, the system becomes slow, unresponsive, or completely unavailable to legitimate users. DOS: floods system with traffic Phishing: Trick users into revealing sensitive information like passwords. Spoofing: Pretending to be another device or user by faking identity (IP/email). Sniffing: Intercepting and monitoring network traffic to capture data.

3. **Which of the following describes a "Phishing" attack?"** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Scanning ports to find open services  
   (b) Sending fraudulent emails to trick users into revealing credentials  
   (c) Overloading a server with traffic  
   (d) Intercepting Wi-Fi signals from a parking lot

   answer: b — Sending fraudulent emails to trick users into revealing credentials  
   explanation: Phishing = fake emails to steal credentials. Phishing is when an attacker pretends to be a trusted person or company and tries to trick you into giving sensitive information. For example, you receive an email: "Your bank account will be closed! Click here and verify your password." You click the link and enter your information and the attacker gets your information. That's phishing.

4. **What describes a "Dictionary Attack"?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) Guessing passwords by trying every word in a pre-defined list  
   (b) Trying every possible combination of characters (Brute Force)  
   (c) Stealing the physical password notebook  
   (d) Asking the user for their password

   answer: a — Guessing passwords by trying every word in a pre-defined list  
   explanation: Dictionary attack uses wordlist. A dictionary attack is when an attacker tries passwords from a list of common words/passwords. If one matches, they get access.

## Cyber Ethics & Cyber Law (1)







1. **Which of the following describes investigating moral conduct concerning the digital media landscape?** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 525]*  
   (a) Cyber law  
   (b) Cyber safety  
   (c) Cyber ethics  
   (d) Cyber security

   answer: c — Cyber ethics  
   explanation: Cyber ethics studies right and wrong conduct in the digital world. Cyber law is the legislation, cyber safety is personal protection and cyber security is the technical defence.
