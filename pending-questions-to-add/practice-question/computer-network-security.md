<!-- TOC START -->
**Table of Contents** — 6 subtopics · 15 questions

MCQ **practice questions** for **Computer Network Security**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Cyber Attacks & Threats (4)](#cyber-attacks--threats-4)
- [Cryptography (3)](#cryptography-3)
- [Security Protocols (3)](#security-protocols-3)
- [Security Devices & Firewalls (3)](#security-devices--firewalls-3)
- [Malware & Security Threats (1)](#malware--security-threats-1)
- [Security Principles (CIA Triad) (1)](#security-principles-cia-triad-1)

<!-- TOC END -->

---

## Cyber Attacks & Threats (4)

1. **Which of the following is used in an attempt to render a computer resource unavailable to its intended users?** *[nipu bhai mcq 490]*  
   (a) botnet process  
   (b) worms attack  
   (c) virus attack  
   (d) denial-of-service attack

   answer: d — denial-of-service attack  
   explanation: In a Denial of Service attack, the attacker won't let the victims access the network by using a certain method that ensures that an essential network resource is unavailable to the victim. The methods that the attacker can use are vulnerability attack, bandwidth flooding and connection flooding.

2. **________ is the oldest phone hacking techniques used by hackers to make free calls.** *[nipu bhai mcq 505]*  
   (a) Phishing  
   (b) Spamming  
   (c) Phreaking  
   (d) Cracking

   answer: c — Phreaking  
   explanation: Phreaking which is abbreviated as phone-hacking is a slang term and old hacking technique where skilled professionals study, explore & experiment telephone networks in order to acquire the free calling facility.

3. **An attempt to harm, damage or cause threat to a system or network is broadly termed as ________** *[nipu bhai mcq 506]*  
   (a) Cyber-crime  
   (b) Cyber Attack  
   (c) System hijacking  
   (d) Digital crime

   answer: b — Cyber Attack  
   explanation: A cyber attack is an assault launched by cybercriminals using one or more computers against a single or multiple computers or networks. A cyber attack can maliciously disable computers, steal data, or use a breached computer as a launch point for other attacks. Cybercriminals use a variety of methods to launch a cyber attack, including malware, phishing, ransomware, denial of service, among other methods. Cyber attack is an umbrella term used to classify different computer & network attacks or activities such as extortion, identity theft, email hacking, digital spying, stealing hardware, mobile hacking and physical security breaching.

4. **Which is the legal form of hacking based on which jobs are provided in IT industries and firms?** *[nipu bhai mcq 506]*  
   (a) Cracking  
   (b) Non ethical Hacking  
   (c) Ethical hacking  
   (d) Hactivism

   answer: c — Ethical hacking  
   explanation: Ethical Hacking sometimes called as Penetration Testing is an act of intruding/penetrating into system or networks to find out threats, vulnerabilities in those systems which a malicious attacker may find and exploit causing loss of data, financial loss or other major damages. The purpose of ethical hacking is to improve the security of the network or systems by fixing the vulnerabilities found during testing. Ethical hackers may use the same methods and tools used by the malicious hackers but with the permission of the authorized person for the purpose of improving the security and defending the systems from attacks by malicious users.Ethical hackers are expected to report all the vulnerabilities and weakness found during the process to the management.

## Cryptography (3)


1. **The private key in public key encryption is used for** *[nipu bhai mcq 473]*  
   (a) Encryption  
   (b) Hashing  
   (c) Decryption  
   (d) Both (a) and (b)

   answer: c — Decryption  
   explanation: The encryption algorithm and public key are publicly announced. The decryption, algorithm and private key are kept secret.

2. **A sender is employing public key cryptography to send a secret message to a receiver. Which one of the following statements is TRUE?** *[nipu bhai mcq 473]*  
   (a) Sender encrypts using receiver's public key  
   (b) Sender encrypts using his own public key  
   (c) Receiver decrypts using sender's public key  
   (d) Receiver decrypts using his own public key

   answer: a — Sender encrypts using receiver's public key  
   explanation: Here, K(Pr) = Private key of sender K(Pr) = Private key of receiver K(Pu) = Private key of sender K(Pu) = Private key of receiver In public key cryptography if sender use receiver's public key for encryption then the decryption of message is possible only by using private key of receiver. Hence 1st is true and remaining are false. If sender encrypts using his receiver public key then no one except the receiver can decrypt since only receiver knows his private key no one else.

3. **Suppose that two parties A and B wish to setup a common secret key (D-H key) between themselves using the Diffie-Hellman key exchange technique. They agree on 7 as the modulus and 3 as the primitive root. Party A chooses 2 and party B chooses 5 as their respective secrets. Their D-H key is** *[nipu bhai mcq 474]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4  
   explanation: D-H key: gAB mod n = 3^(2×5) mod 7 = 3^10 mod 7 = 4

## Security Protocols (3)

1. **Which of the following computer network is built on the top of another network?** *[nipu bhai mcq 487]*  
   (a) overlay network  
   (b) prime network  
   (c) prior network  
   (d) chief network

   answer: a — overlay network  
   explanation: An overlay network is a computer network that is built on top of another network. Some examples of an overlay network are Virtual Private Networks (VPN) and Peer-to-Peer Networks (P2P).

2. **Match the following Layers and Protocols for a user browsing with SSL:** *[nipu bhai mcq 489]*  
   | List-1 | List-2 |
   |---|---|
   | (a) Application of layer | 1. TCP |
   | (b) Transport layer | 2. IP |
   | (c) Network layer | 3. PPP |
   | (d) Data Link layer | 4. HTTP |

   (a) A-4, B-1, C-2, D-3  
   (b) A-3, B-2, C-1, D-4  
   (c) A-2, B-3, C-4, D-1  
   (d) A-3, B-1, C-4, D-2

   answer: a — A-4, B-1, C-2, D-3  
   explanation: - HTTP is an application layer protocol. - TCP is a transport layer protocol. - IP is a network layer protocol. - PPP is a data link layer protocol.

3. **Which three areas have advanced due to significant contributions from Broadband Network and Services?** *[nipu bhai mcq 493]*  
   (a) ATM, SONET/SDH, and broadband access technology  
   (b) MPLS, Switching technology, and broadband technology  
   (c) Frame Relay, ISDN and narrowband access technology  
   (d) VPN, Firewall, and WAN technology

   answer: a — ATM, SONET/SDH, and broadband access technology  
   explanation: Some network services require larger bandwidths that could not be achieved using Frame Relay. This has led to the implementation of broadband ISDN or also known as broadband network. Broadband network and service have contributed significantly in three areas. They are ATM (Asynchronous Transfer Mode), SONET (Synchronous Optical Network)/SDH (Synchronous Digital Hierarchy), and broadband access technology.

## Security Devices & Firewalls (3)

1. **Which of the following devices forwards packets between networks by processing the routing information included in the packet?** *[nipu bhai mcq 488]*  
   (a) firewall  
   (b) bridge  
   (c) hub  
   (d) router

   answer: d — router  
   explanation: A router is a networking device that forwards data packets between computer networks. Routers perform the traffic directing functions on the Internet. They make use of routing protocols like RIP to find the cheapest path to the destination.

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

## Malware & Security Threats (1)

1. **The full form of Malware is ________** *[nipu bhai mcq 506]*  
   (a) Malfunctioned Software  
   (b) Multipurpose Software  
   (c) Malicious Software  
   (d) Malfunctioning of Security

   answer: c — Malicious Software  
   explanation: Different types of harmful software and programs that can pose threats to a system, network or anything related to cyberspace are termed as Malware. Examples of some common malware are Virus, Trojans, Ransomware, spyware, worms, rootkits etc.

## Security Principles (CIA Triad) (1)

1. **Installing an Uninterruptible Power Supply (UPS) in a bank server room primarily protects which security objective?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Authentication

   answer: c — Availability  
   explanation: UPS power backups ensure continuous system uptime during electrical outages, maintaining system Availability.
