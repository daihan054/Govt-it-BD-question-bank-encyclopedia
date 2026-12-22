<!-- TOC START -->
**Table of Contents** — 8 subtopics · 214 questions

MCQ **practice questions** for **Computer Network Security** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Cyber Attacks & Threats (80)](#cyber-attacks--threats-80)
- [Cryptography (70)](#cryptography-70)
- [Security Principles (CIA Triad) (34)](#security-principles-cia-triad-34)
- [Malware & Security Threats (10)](#malware--security-threats-10)
- [Security Devices & Firewalls (7)](#security-devices--firewalls-7)
- [Cyber Ethics & Cyber Law (5)](#cyber-ethics--cyber-law-5)
- [Security Protocols (4)](#security-protocols-4)
- [Web Security Vulnerabilities (4)](#web-security-vulnerabilities-4)

<!-- TOC END -->

---

## Cyber Attacks & Threats (80)

1. **An attack that floods a server with traffic from many sources is** *[nipu bhai mcq clouditorg exam]*  
   (a) phishing  
   (b) SQL injection  
   (c) DDoS  
   (d) spoofing

   answer: c — DDoS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DDoS.** A *Distributed Denial of Service* (DDoS) attack floods a server with so much traffic, sent from many computers at once, that real users cannot reach it.

   A *Denial of Service* (DoS) attack tries to make a service unavailable. When the flood comes from one machine, it is DoS. When it comes from many machines together, it is **Distributed** DoS. Usually the attacker controls a *botnet*, a large group of infected computers (called *bots* or *zombies*) that obey the attacker's commands. Each bot sends requests to the victim. The server's bandwidth, CPU or memory gets used up, so it slows down or crashes.

   **Why the other options are wrong:**
   - (a) Phishing tricks a person into giving secrets through fake emails or sites. It does not flood a server.
   - (b) SQL injection puts harmful SQL code into an input field to attack a database.
   - (d) Spoofing means faking an identity, such as a source IP address. It can be a tool used inside a DDoS, but it is not the flooding attack itself.

   **Remember for the exam:**

   | Term | Key point |
   |---|---|
   | DoS | Flood from **one** source |
   | DDoS | Flood from **many** sources (botnet) |
   | Botnet | Network of infected computers controlled by one attacker |
   | SYN flood | Sends many TCP SYN packets and never finishes the handshake |
   | Ping flood / Smurf | Floods the victim with ICMP echo traffic |
   | CIA goal hit | **Availability** |
   | Defences | Rate limiting, CDN, traffic scrubbing, firewall rules |

   </blockquote>
   </details>

2. **Inserting malicious SQL code through an input field is** *[nipu bhai mcq clouditorg exam]*  
   (a) DDoS  
   (b) SQL injection  
   (c) man-in-the-middle  
   (d) ransomware

   answer: b — SQL injection  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SQL injection.** In SQL injection, the attacker types SQL code into an input field (like a login box), and the website runs that code on its database.

   *SQL* (Structured Query Language) is the language used to read and change data in a database. Many websites build a query by joining the user's input directly into SQL text. If the input is not checked, the attacker can write input that changes the meaning of the query. A classic login-bypass input is:

   ```sql
   SELECT * FROM users WHERE name = '' OR '1'='1' -- ' AND pass = '';
   ```

   Here `'1'='1'` is always true and `--` turns the rest into a comment, so the password check disappears. With tricks like `UNION SELECT`, the attacker can even read other tables, such as all usernames and passwords.

   ![Diagram of a SQL injection attack: the attacker sends UNION SELECT input through a web form, the server joins it into its query and the database returns all usernames and passwords](images/computer-network-security-sql-injection-flow.webp)
   *Figure: How SQL injection input reaches the database. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) DDoS floods a server with traffic; it does not use input fields.
   - (c) Man-in-the-middle secretly sits between two parties and reads or changes their messages.
   - (d) Ransomware is malware that encrypts files and asks for money.

   **Remember for the exam:**
   - Best defence: **prepared statements / parameterized queries**. Also input validation, least-privilege DB accounts and a WAF.
   - Types: in-band (error-based, UNION-based), blind (boolean, time-based), out-of-band.
   - SQL injection attacks the **database (server side)**; XSS injects scripts that run in the **user's browser**.
   - It is listed under "Injection" in the OWASP Top 10.

   </blockquote>
   </details>

3. **Sending fake emails to trick users into giving passwords is** *[nipu bhai mcq clouditorg exam]*  
   (a) phishing  
   (b) sniffing  
   (c) DDoS  
   (d) brute force

   answer: a — phishing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) phishing.** Phishing sends fake emails or messages that look real, so that the user gives away passwords, card numbers or other secrets.

   Phishing is a form of *social engineering*, which means tricking people instead of breaking the technology. The email often copies a bank or a well-known company, creates urgency ("your account will be locked!") and gives a link to a fake login page. Whatever the user types there goes straight to the attacker.

   **Why the other options are wrong:**
   - (b) Sniffing is secretly capturing network packets. It is listening, not tricking a user with email.
   - (c) DDoS floods a server with traffic to make it unavailable.
   - (d) Brute force tries every possible password until one works. No fake email is needed.

   **Remember for the exam:**

   | Type | Target / channel |
   |---|---|
   | Phishing | Mass fake emails to many people |
   | Spear phishing | One chosen person or group, personalised email |
   | Whaling | Top officials (CEO, MD) |
   | Vishing | Voice phishing, by phone call |
   | Smishing | Phishing by SMS |
   | Pharming | Sends users to a fake site even when they type the right address (e.g. by DNS poisoning) |

   - Defences: check the sender and link, never type passwords from email links, use multi-factor authentication (MFA) and spam filters.

   </blockquote>
   </details>

4. **An attacker puts false entries into a DNS server's cache so that users who type a real website name are sent to a fake site. This is called:** *[nipu bhai mcq clouditorg exam]*  
   (a) DNS poisoning  
   (b) Packet sniffing  
   (c) Replay attack  
   (d) Brute force attack

   answer: a — DNS poisoning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) DNS poisoning.** Putting false entries into a DNS server's cache, so a real website name points to a fake IP address, is called *DNS poisoning* (also *DNS spoofing* or *DNS cache poisoning*).

   *DNS* (Domain Name System) works like the phone book of the internet: it turns a name like `example.com` into an IP address. To be fast, DNS resolvers keep recent answers in a *cache* (short-term memory). In DNS poisoning, the attacker injects a fake answer into that cache. After that, every user who asks for the real site gets the attacker's IP address and lands on a fake website, without noticing anything wrong.

   ![DNS spoofing: the client asks for a real website, the attacker injects a fake DNS entry into the DNS server, and the client is sent to a fake website](images/computer-network-security-dns-spoofing.png)
   *Figure: DNS spoofing redirects the client to a fake website. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Packet sniffing only captures and reads traffic; it does not change DNS answers.
   - (c) A replay attack resends an old valid message.
   - (d) A brute force attack tries many passwords or keys one by one.

   **Remember for the exam:**
   - Main defence: **DNSSEC** (DNS Security Extensions). It adds digital signatures to DNS records, so fake answers can be detected.
   - Other defences: random source ports and query IDs, short cache time (TTL), using HTTPS so a fake site fails the certificate check.
   - DNS normally uses **UDP port 53** (TCP 53 for zone transfers and large replies).
   - DNS poisoning used to steal logins is also called **pharming**.
   - DNS spoofing works on names → IP; **ARP spoofing** works on IP → MAC inside a LAN.

   </blockquote>
   </details>

5. **In IP spoofing, what does the attacker fake?** *[nipu bhai mcq clouditorg exam]*  
   (a) The user's password  
   (b) The source IP address of the packets  
   (c) The hash value  
   (d) The encryption key

   answer: b — The source IP address of the packets  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The source IP address of the packets.** In IP spoofing, the attacker writes a fake *source IP address* in the packet header, so the packet seems to come from someone else.

   Every IP packet has a header that carries the sender's address (source IP) and the receiver's address (destination IP). The network does not check if the source address is true. An attacker can therefore put any address there. This is done to hide who is attacking, or to look like a trusted machine so that a system that trusts that address lets the packet in.

   **Why the other options are wrong:**
   - (a) Stealing or guessing a password is password cracking or phishing, not IP spoofing.
   - (c) Faking a hash value is a different attack on integrity checks.
   - (d) Changing an encryption key is not what spoofing an IP means.

   **Remember for the exam:**
   - IP spoofing is widely used in **DoS/DDoS** attacks, because the replies go to the fake address and the attacker stays hidden.
   - **Smurf attack**: ICMP echo requests are sent to a broadcast address with the victim's IP as the spoofed source, so all replies flood the victim.
   - Defences: **ingress/egress filtering** (drop packets whose source address cannot come from that side), packet filtering firewalls, and not trusting IP address alone for authentication.

   | Spoofing type | What is faked |
   |---|---|
   | IP spoofing | Source IP address |
   | ARP spoofing | IP-to-MAC mapping in a LAN |
   | DNS spoofing | Name-to-IP answer |
   | Email spoofing | Sender address of an email |
   | MAC spoofing | Hardware (MAC) address |

   </blockquote>
   </details>

6. **Which pairing of attack type and example is correct?** *[nipu bhai mcq clouditorg exam]*  
   (a) Passive: packet sniffing; Active: man-in-the-middle  
   (b) Passive: MITM; Active: eavesdropping  
   (c) Passive: DoS; Active: eavesdropping  
   (d) Passive: replay; Active: sniffing

   answer: a — Passive: packet sniffing; Active: man-in-the-middle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Passive: packet sniffing; Active: man-in-the-middle.** Sniffing only listens to traffic, so it is passive. A man-in-the-middle (MITM) attacker can change the messages, so it is active.

   A *passive attack* only watches or copies data. Nothing is changed, so the victim usually does not notice. It mainly threatens *confidentiality* (keeping data secret). An *active attack* changes data, fakes messages or disturbs the service. It threatens *integrity* (data is correct) and *availability* (service is up). In MITM, the attacker sits between two parties, relays their messages and can read and alter them, which makes it active.

   **Why the other options are wrong:**
   - (b) MITM is not passive, and eavesdropping (secretly listening) is not active. Both labels are swapped.
   - (c) DoS is not passive; it disturbs the service. Eavesdropping is passive, not active.
   - (d) Replay is active because it resends a message. Sniffing is passive.

   **Remember for the exam:**

   | Passive attacks | Active attacks |
   |---|---|
   | Release of message contents (eavesdropping, sniffing) | Masquerade (pretending to be someone) |
   | Traffic analysis | Replay |
   | | Modification of messages (incl. MITM) |
   | | Denial of Service |

   - Passive → hard to detect, so the focus is **prevention** (encryption).
   - Active → easier to detect, so the focus is **detection and recovery**.
   - This classification comes from the X.800 security model used in William Stallings' book.

   </blockquote>
   </details>

7. **An attacker steals a logged-in user's session ID through XSS and then acts as that user without knowing the password. This attack is:** *[nipu bhai mcq clouditorg exam]*  
   (a) Ransomware  
   (b) Session hijacking  
   (c) Brute force attack  
   (d) Phishing

   answer: b — Session hijacking  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Session hijacking.** Stealing a logged-in user's session ID and using it to act as that user is called *session hijacking*.

   After you log in, a website gives your browser a *session ID*, usually stored in a *cookie* (a small piece of data the browser sends back with every request). The server trusts any request that carries this ID. So an attacker who gets the ID does not need the password at all. One common way to steal it is *XSS* (Cross-Site Scripting): the attacker injects JavaScript into a page, the script reads `document.cookie` in the victim's browser and sends it to the attacker.

   **Why the other options are wrong:**
   - (a) Ransomware encrypts files and demands money; it does not steal sessions.
   - (c) Brute force guesses passwords by trying many values; here no password is guessed.
   - (d) Phishing tricks the user into giving secrets on a fake page; here the attacker takes the session through XSS.

   **Remember for the exam:**
   - Ways to steal a session: packet sniffing on unencrypted traffic, XSS, session fixation (attacker forces a known session ID on the victim), MITM.
   - Defences:
     - Use **HTTPS** everywhere.
     - Set cookies as **HttpOnly** (JavaScript cannot read them) and **Secure** (sent only over HTTPS).
     - Give a **new session ID after login** (stops session fixation).
     - Use short session timeouts and log out properly.
   - Session hijacking is an **active** attack on a logged-in user.

   </blockquote>
   </details>

8. **Which of the following is a passive attack?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) DoS  
   (b) IP spoofing  
   (c) Packet sniffing  
   (d) Replay attack

   answer: c — Packet sniffing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Packet sniffing.** Packet sniffing only captures and reads network packets. It changes nothing, so it is a passive attack.

   A *passive attack* is one where the attacker only watches or copies data. The message still reaches the receiver unchanged, and the system keeps working normally. Because nothing looks wrong, the victim usually does not know about it. The risk is to *confidentiality*: the attacker learns secrets like passwords sent in plain text. Tools such as Wireshark and tcpdump can capture packets; attackers misuse them on unencrypted traffic.

   ![Passive attack: the sender sends a message to the receiver while an attacker silently observes a copy of the message](images/computer-network-security-passive-attack.png)
   *Figure: In a passive attack the attacker only observes the message. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) DoS makes a service unavailable, so it disturbs the system. That is active.
   - (b) IP spoofing sends packets with a fake source address. Creating fake packets is active.
   - (d) A replay attack resends a captured message. Sending data is active.

   **Remember for the exam:**
   - Passive attacks: **eavesdropping, sniffing, traffic analysis, release of message contents**.
   - Active attacks: **masquerade, replay, modification, MITM, DoS/DDoS, spoofing**.
   - Passive attacks threaten **confidentiality**; active attacks threaten **integrity and availability**.
   - Main defence against sniffing: **encryption** (HTTPS, SSH, VPN instead of HTTP, Telnet, FTP).

   </blockquote>
   </details>

9. **Which of the following is an active attack?** *[nipu bhai mcq clouditorg exam]*  
   (a) Eavesdropping  
   (b) Packet sniffing  
   (c) Traffic monitoring  
   (d) Replay attack

   answer: d — Replay attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Replay attack.** A replay attack captures a valid message and sends it again later. Because the attacker sends data into the system, it is an active attack.

   An *active attack* is one where the attacker does something to the communication: changes it, adds to it, fakes it or blocks it. In a replay attack, the attacker records a real message (for example, a login or payment request) and resends it. The receiver thinks it came from the real sender and acts on it a second time. Even an encrypted message can be replayed, because the attacker does not need to read it, only to copy it.

   **Why the other options are wrong:**
   - (a) Eavesdropping is secretly listening to a conversation. It changes nothing, so it is passive.
   - (b) Packet sniffing captures packets but does not send or change them. Passive.
   - (c) Traffic monitoring (traffic analysis) studies who talks to whom and how often. Also passive.

   **Remember for the exam:**

   | Active attack (X.800) | What the attacker does |
   |---|---|
   | Masquerade | Pretends to be another user |
   | Replay | Resends a captured valid message |
   | Modification | Changes the content of a message |
   | Denial of Service | Stops the service for real users |

   - Defences against replay: **nonce** (a number used only once), **timestamps**, **sequence numbers**, one-time session keys.
   - Active attacks are easier to detect than passive ones; passive attacks are easier to prevent with encryption.

   </blockquote>
   </details>

10. **What is the main difference between DoS and DDoS?** *[nipu bhai mcq clouditorg exam]*  
   (a) DoS is always stronger  
   (b) DDoS uses only one source  
   (c) DDoS encrypts data  
   (d) DDoS uses many sources at the same time

   answer: d — DDoS uses many sources at the same time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) DDoS uses many sources at the same time.** A DoS attack comes from one source. A DDoS (Distributed DoS) attack comes from many sources together.

   Both attacks try to make a server unavailable by using up its bandwidth, CPU or memory. In DoS, one machine sends the flood, so blocking that one IP address can stop it. In DDoS, the attacker uses a *botnet*: thousands of infected computers (bots) that all attack the same target at the same time. The traffic is much bigger and comes from many different addresses, so it is harder to trace and harder to block.

   ![DDoS attack: five compromised bots of a botnet send traffic to one target server, which is overwhelmed, so normal users are blocked](images/computer-network-security-ddos-botnet-attack.webp)
   *Figure: A DDoS attack uses many compromised machines (a botnet). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) DoS is not stronger. DDoS is usually much larger and stronger because many machines join in.
   - (b) It is the opposite: DoS uses one source, DDoS uses many.
   - (c) DDoS is about flooding, not encrypting data. Encryption is used by ransomware, not DDoS.

   **Remember for the exam:**

   | Point | DoS | DDoS |
   |---|---|---|
   | Sources | One | Many (botnet) |
   | Speed / volume | Lower | Higher |
   | Trace the attacker | Easier | Harder |
   | Stop it by blocking one IP | Usually yes | No |

   - DDoS types: **volumetric** (UDP/ICMP flood), **protocol** (SYN flood, Ping of Death), **application layer** (HTTP flood).
   - Both hit **availability** in the CIA triad.

   </blockquote>
   </details>

11. **Which protection helps most against a man-in-the-middle (MITM) attack?** *[nipu bhai mcq clouditorg exam]*  
   (a) HTTP  
   (b) HTTPS/TLS  
   (c) FTP  
   (d) Telnet

   answer: b — HTTPS/TLS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) HTTPS/TLS.** HTTPS uses *TLS* (Transport Layer Security), which encrypts the traffic and checks the server's certificate, so a man-in-the-middle cannot read or secretly change the data.

   In a *man-in-the-middle* (MITM) attack, the attacker sits between the user and the server and relays messages between them. Each side thinks it is talking directly to the other. TLS stops this in two ways. First, *encryption* turns the data into unreadable text for anyone in the middle. Second, *authentication*: the server shows a digital certificate signed by a trusted Certificate Authority (CA). If the attacker shows a fake certificate, the browser warns the user and the connection should not go ahead. TLS also adds integrity checks, so any change to the data is detected.

   **Why the other options are wrong:**
   - (a) HTTP sends everything in plain text with no server check. It is the easiest target for MITM.
   - (c) FTP sends files and even passwords in plain text.
   - (d) Telnet sends commands and passwords in plain text. It was replaced by SSH for this reason.

   **Remember for the exam:**

   | Insecure | Secure replacement | Port |
   |---|---|---|
   | HTTP (80) | HTTPS | 443 |
   | Telnet (23) | SSH | 22 |
   | FTP (20/21) | SFTP (over SSH) / FTPS | 22 / 990 |

   - Other MITM defences: **HSTS** (forces the browser to use HTTPS), VPN, avoiding public Wi-Fi, never clicking through certificate warnings.
   - Common MITM methods: ARP spoofing, DNS spoofing, rogue Wi-Fi hotspots, SSL stripping (downgrading HTTPS to HTTP).

   </blockquote>
   </details>

12. **Phishing is:** *[nipu bhai mcq clouditorg exam]*  
   (a) A method of data compression  
   (b) A type of hardware failure  
   (c) A backup technique  
   (d) A fake email or website that tricks users into giving secret information

   answer: d — A fake email or website that tricks users into giving secret information  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A fake email or website that tricks users into giving secret information.** Phishing is a social engineering attack that uses messages or sites which look real to steal passwords, card numbers or OTPs.

   *Social engineering* means fooling people instead of breaking the computer system. A phishing email may look like it came from your bank and ask you to "verify your account" through a link. The link opens a copy of the bank's login page. Anything you type there goes to the attacker. The word is a play on "fishing": the attacker throws out bait and waits for someone to bite.

   **Why the other options are wrong:**
   - (a) Data compression makes files smaller (e.g. ZIP). It has nothing to do with attacks.
   - (b) A hardware failure is a broken device, not a trick by an attacker.
   - (c) A backup technique keeps copies of data for recovery. It is a defence, not an attack.

   **Remember for the exam:**
   - Phishing variants: **spear phishing** (targets one person), **whaling** (targets senior bosses), **vishing** (by phone), **smishing** (by SMS), **pharming** (redirects to a fake site, often through DNS poisoning).
   - Warning signs: urgent tone, wrong spelling in the sender's domain, links whose real address differs from the shown text, requests for OTP or PIN.
   - Defences: multi-factor authentication (MFA), user awareness training, email filters, checking the URL and HTTPS certificate before typing a password.

   </blockquote>
   </details>

13. **Why are passive attacks such as sniffing hard to notice?** *[nipu bhai mcq clouditorg exam]*  
   (a) They always delete log files  
   (b) They do not change the data or disturb the service  
   (c) They only happen at night  
   (d) They use very large amounts of bandwidth

   answer: b — They do not change the data or disturb the service  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) They do not change the data or disturb the service.** A passive attacker only listens, so the messages arrive normally and the system keeps working. The victim sees nothing unusual.

   In a *passive attack* such as *sniffing* (capturing packets on a network), the attacker takes a copy of the traffic. No packet is changed, deleted or delayed. Because there is no visible effect, normal monitoring often finds nothing. This is why the main defence against passive attacks is **prevention**, mostly by *encryption*: even if the attacker captures the packets, they cannot read them.

   **Why the other options are wrong:**
   - (a) Deleting log files is an active step. A pure passive attack does not touch the system.
   - (c) Attacks can happen at any time. The time of day has nothing to do with being passive.
   - (d) Sniffing uses almost no extra bandwidth. Heavy bandwidth use is a sign of DoS, which is easy to notice.

   **Remember for the exam:**

   | Feature | Passive attack | Active attack |
   |---|---|---|
   | Changes data? | No | Yes |
   | Victim aware? | Usually not | Usually yes |
   | Main threat | Confidentiality | Integrity, availability |
   | Detection | Hard | Easier |
   | Main defence | Prevention (encryption) | Detection and recovery |
   | Examples | Sniffing, eavesdropping, traffic analysis | Replay, MITM, masquerade, DoS |

   - Note: traffic analysis can still work on encrypted traffic, because it studies patterns (who, when, how much), not the content.

   </blockquote>
   </details>

14. **An attacker records a valid payment request and sends it again later. Which control stops this even if the message is encrypted?** *[nipu bhai mcq clouditorg exam]*  
   (a) A proxy cache  
   (b) A nonce or timestamp  
   (c) A bigger hard disk  
   (d) A longer password

   answer: b — A nonce or timestamp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A nonce or timestamp.** A nonce or timestamp makes every message unique in time, so an old copy that is sent again is recognised and rejected.

   In a *replay attack*, the attacker records a valid message and sends it again later. Encryption alone does not stop this, because the attacker does not need to read or change the message; the copied message is still correctly encrypted. The fix is to make each message usable only once:
   - A **nonce** ("number used once") is a random value placed in each request. The server remembers used nonces and refuses any repeat.
   - A **timestamp** shows when the message was made. The server rejects messages older than a short time window.
   - A **sequence number** increases with every message, so an old number is refused.

   **Why the other options are wrong:**
   - (a) A proxy cache stores copies of web pages to save bandwidth. It does not detect repeated requests.
   - (c) A bigger hard disk only stores more data; it has no security role here.
   - (d) A longer password makes guessing harder, but the replayed message is already valid, so the password does not matter.

   **Remember for the exam:**
   - Replay is an **active** attack.
   - Defences: nonce, timestamp, sequence numbers, one-time session keys, challenge-response authentication, one-time passwords (OTP).
   - **Kerberos** uses timestamps (so clocks must be in sync) to stop replay.
   - **IPsec** has built-in anti-replay protection using sequence numbers.

   </blockquote>
   </details>

15. **ARP spoofing can be carried out only by an attacker who is:** *[nipu bhai mcq clouditorg exam]*  
   (a) In the same local network (LAN)  
   (b) Anywhere on the internet  
   (c) Only inside the DNS server  
   (d) Only on the web server

   answer: a — In the same local network (LAN)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) In the same local network (LAN).** ARP spoofing only works when the attacker is on the same local network segment as the victim, because ARP messages never leave the LAN.

   *ARP* (Address Resolution Protocol) finds the *MAC address* (hardware address) for a given IP address inside a local network. A device broadcasts "Who has 192.168.0.1?" and the owner replies with its MAC address. ARP has **no authentication**, so devices accept any reply, even one they never asked for. In ARP spoofing (ARP poisoning), the attacker sends fake ARP replies that link its own MAC address to the IP of another device, such as the gateway. The victims then send their traffic to the attacker, which allows sniffing, MITM or DoS. ARP broadcasts are not forwarded by routers, so the attacker must be inside the same LAN (or the same Wi-Fi).

   ![ARP spoofing: an attacker on the same LAN modifies the ARP caches of user 1 and user 2 so that both IP addresses map to the attacker's MAC address](images/computer-network-security-arp-spoofing.png)
   *Figure: ARP spoofing poisons the ARP cache of devices in the same LAN. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) ARP traffic does not cross routers, so an attacker far away on the internet cannot send it to your LAN.
   - (c) DNS servers map names to IPs; ARP is a different protocol.
   - (d) Being only on the web server is not the condition; the attacker must share the victim's LAN.

   **Remember for the exam:**
   - ARP maps **IP → MAC**; RARP maps **MAC → IP**.
   - ARP works between Layer 2 (Data Link) and Layer 3 (Network).
   - Defences: **Dynamic ARP Inspection (DAI)**, static ARP entries, port security, encryption (HTTPS/VPN).

   </blockquote>
   </details>

16. **Why is a DDoS attack harder to stop than a simple DoS attack with IP-based blocking?** *[nipu bhai mcq clouditorg exam]*  
   (a) It uses stronger encryption  
   (b) The traffic comes from thousands of different IP addresses  
   (c) It never uses a botnet  
   (d) It only targets one port

   answer: b — The traffic comes from thousands of different IP addresses  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The traffic comes from thousands of different IP addresses.** In a DDoS attack, the flood comes from a whole botnet, so blocking one IP address removes only a tiny part of the attack.

   *IP-based blocking* means the firewall drops all packets from a given source address. Against a simple DoS (one attacker machine), this works well: block that one address and the flood stops. A DDoS uses a *botnet*, thousands of infected machines spread all over the world. Each one sends only part of the traffic, and many of them look like normal users. You cannot list and block them all quickly, and you may block real users by mistake. Attackers may also spoof (fake) source addresses, which makes blocking even harder.

   **Why the other options are wrong:**
   - (a) DDoS is about the amount of traffic, not encryption.
   - (c) It is the opposite: DDoS normally **does** use a botnet.
   - (d) A DDoS can target many ports or a whole link. Hitting one port would actually make it easier to filter.

   **Remember for the exam:**
   - DDoS defences:
     - **Rate limiting** — cap how many requests one source can send.
     - **CDN** (Content Delivery Network) — spreads the load over many servers worldwide.
     - **Scrubbing centres** — clean the traffic and pass only the good part.
     - **Blackhole routing** — drop all traffic to the victim as a last resort.
     - Anycast networks, WAF for HTTP floods, SYN cookies for SYN floods.
   - DoS = one source, easy to block; DDoS = many sources, hard to trace and block.
   - DDoS targets **availability** in the CIA triad.

   </blockquote>
   </details>

17. **A DDoS attack makes a website unreachable but steals no data. It is best classified as:** *[nipu bhai mcq clouditorg exam]*  
   (a) An active attack on availability  
   (b) An active attack on integrity  
   (c) A passive attack on availability  
   (d) A passive attack on confidentiality

   answer: a — An active attack on availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) An active attack on availability.** DDoS disturbs the service, so it is active. It stops real users from reaching the site, so it attacks availability.

   The *CIA triad* is the basic model of information security:
   - **Confidentiality** — only allowed people can read the data.
   - **Integrity** — the data is correct and not changed without permission.
   - **Availability** — the system and data can be used when needed.

   A DDoS floods the website so it cannot answer real users. No data is stolen (confidentiality is safe) and no data is changed (integrity is safe), but the service is down, so **availability** is lost. Because the attacker actively sends huge traffic and disturbs the system, it is an **active** attack.

   **Why the other options are wrong:**
   - (b) Integrity is hit when data is changed, e.g. a modified message. DDoS does not change data.
   - (c) A passive attack does not disturb the service. DDoS clearly does.
   - (d) DDoS is neither passive nor aimed at confidentiality; no data is read or stolen.

   **Remember for the exam:**

   | CIA goal | Typical attack | Typical protection |
   |---|---|---|
   | Confidentiality | Sniffing, eavesdropping, data theft | Encryption, access control |
   | Integrity | Message modification, MITM | Hashing, digital signatures, MAC |
   | Availability | DoS, DDoS, ransomware | Redundancy, backups, DDoS protection |

   - Passive attacks threaten confidentiality; active attacks threaten integrity and availability.
   - The extended model adds **authenticity** and **non-repudiation**.

   </blockquote>
   </details>

18. **A firewall** *[nipu bhai mcq clouditorg exam]*  
   (a) stores user emails  
   (b) converts names to IP  
   (c) filters network traffic using security rules  
   (d) gives IP addresses

   answer: c — filters network traffic using security rules  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) filters network traffic using security rules.** A firewall checks traffic going in and out of a network and allows or blocks it according to a set of rules.

   A *firewall* is a network security device or program. Its rules can look at the source and destination IP address, the port number (for example 80 for HTTP), and the protocol (TCP, UDP, ICMP). If a packet matches an "allow" rule, it passes; otherwise it is dropped. Many firewalls follow a default rule of "deny everything that is not clearly allowed". A firewall can be *hardware* (a separate box), *software* (on a computer, like Windows Defender Firewall) or *cloud-based*.

   **Why the other options are wrong:**
   - (a) Storing user emails is the job of a mail server.
   - (b) Converting names to IP addresses is the job of DNS.
   - (d) Giving IP addresses to devices automatically is the job of DHCP.

   **Remember for the exam:**

   | Firewall type | Works at / checks |
   |---|---|
   | Packet filtering (stateless) | Network layer; IP, port, protocol of each packet |
   | Stateful inspection | Also tracks connection state in a state table |
   | Circuit-level gateway | Session layer; checks the TCP handshake |
   | Application-level gateway (proxy firewall) | Application layer; checks the content |
   | Next-Generation Firewall (NGFW) | Adds DPI, IPS and application control |

   - A firewall **prevents** by rules; an IDS **detects and alerts**; an IPS **detects and blocks**.
   - A firewall does not remove viruses from files; that is antivirus work.

   </blockquote>
   </details>

19. **Where is a firewall normally placed?** *[nipu bhai mcq clouditorg exam]*  
   (a) Between a trusted network and an untrusted network (like the internet)  
   (b) Between the keyboard and the monitor  
   (c) Only on the printer  
   (d) Inside the CPU

   answer: a — Between a trusted network and an untrusted network (like the internet)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Between a trusted network and an untrusted network (like the internet).** A firewall sits at the border of the inside network, so every packet that goes in or out must pass through it and be checked.

   The *trusted network* is your own LAN, such as an office or bank network. The *untrusted network* is the outside world, usually the internet, where attackers can be. By standing between the two, the firewall becomes a single checkpoint. It applies its rules to all traffic crossing the border: it allows normal traffic and blocks traffic that breaks the rules.

   ![Firewall placed between an internal LAN of computers and the internet (WAN)](images/computer-network-security-firewall-placement.webp)
   *Figure: A firewall sits between the internal network and the internet. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) The keyboard and monitor are input/output devices; there is no network traffic between them to filter.
   - (c) A printer is only one device. A network firewall protects the whole network, not just a printer.
   - (d) The CPU runs instructions. A firewall is not placed inside the processor.

   **Remember for the exam:**
   - **DMZ** (Demilitarized Zone): a separate small network between the internal LAN and the internet. Public servers (web, mail, DNS) are put there, so if one is hacked the inside LAN is still protected.
   - **Network firewall** protects a whole network; **host-based firewall** protects one computer.
   - A firewall controls both **inbound** (coming in) and **outbound** (going out) traffic.
   - Typical order in a bank network: Internet → router → firewall → (DMZ servers) → internal LAN.

   </blockquote>
   </details>

20. **Which system monitors the activity of a single computer (host) and alerts about suspicious behaviour?** *[nipu bhai mcq clouditorg exam]*  
   (a) HIDS  
   (b) NIDS  
   (c) WAF  
   (d) VPN

   answer: a — HIDS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) HIDS.** A *Host-based Intrusion Detection System* (HIDS) runs on one computer and watches that computer's activity, such as log files, system files and running processes.

   An *IDS* (Intrusion Detection System) looks for signs of attack and sends an alert. A *host* is a single computer or server. A HIDS is installed on that host. It compares important system files with earlier snapshots to find unauthorised changes, and it checks logins and logs. It is often used on critical servers that should not change. Tools like OSSEC and Tripwire are examples.

   **Why the other options are wrong:**
   - (b) NIDS (Network-based IDS) watches traffic for a whole network segment, not one host.
   - (c) WAF (Web Application Firewall) filters HTTP traffic to web applications; it is not a host monitor.
   - (d) VPN (Virtual Private Network) creates an encrypted tunnel; it does not watch for suspicious behaviour.

   **Remember for the exam:**

   | Type | Where it runs | What it watches |
   |---|---|---|
   | HIDS | On one host | Files, logs, processes of that host |
   | NIDS | At key points in the network | Packets of all devices passing by |
   | Hybrid IDS | Both | Combines HIDS and NIDS |
   | PIDS | At a server's front end | One protocol, e.g. HTTP/HTTPS |
   | APIDS | Near an application | Application protocols, e.g. SQL |

   - **Snort** and **Suricata** are well-known NIDS/IPS tools.
   - HIDS can see what happens after encrypted traffic is decrypted on the host; NIDS cannot read encrypted packets.

   </blockquote>
   </details>

21. **Which device stands between users and the internet, can hide the user's IP address and store web pages in a cache?** *[nipu bhai mcq clouditorg exam]*  
   (a) Proxy server  
   (b) Hub  
   (c) Modem  
   (d) Repeater

   answer: a — Proxy server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Proxy server.** A proxy server stands between users and the internet, sends requests on their behalf, hides their IP address, and caches web pages.

   The word *proxy* means "someone acting for another". When a user opens a website through a proxy, the request goes to the proxy first. The proxy fetches the page and passes it back. So the website sees the **proxy's** IP address, not the user's. The proxy can also keep a *cache* (stored copies) of popular pages; the next user who asks for the same page gets it straight from the cache, which is faster and saves bandwidth. Offices also use proxies to block unwanted websites and to log browsing.

   **Why the other options are wrong:**
   - (b) A hub is a simple Layer 1 device that copies every incoming signal to all ports. It cannot hide IPs or cache pages.
   - (c) A modem converts digital signals to analog and back (modulation/demodulation) to connect to the ISP line.
   - (d) A repeater only regenerates a weak signal to extend the cable length.

   **Remember for the exam:**

   | Point | Forward proxy | Reverse proxy |
   |---|---|---|
   | Works for | Clients (users) | Servers |
   | Hides | Client IP | Server IP |
   | Placed | Near the users | In front of the servers |
   | Main uses | Caching, web filtering, anonymity | Load balancing, SSL termination, WAF, caching |

   - Squid is a common forward/caching proxy; Nginx and HAProxy are common reverse proxies.
   - Proxy (application-level gateway) firewalls work at the **application layer**.

   </blockquote>
   </details>

22. **What is the main job of a firewall?** *[nipu bhai mcq clouditorg exam]*  
   (a) To encrypt all files  
   (b) To allow or block network traffic using rules  
   (c) To remove viruses from files  
   (d) To speed up the internet

   answer: b — To allow or block network traffic using rules  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To allow or block network traffic using rules.** The main job of a firewall is to filter traffic: it lets allowed traffic pass and stops everything that breaks its security rules.

   A firewall stands between a trusted network and an untrusted one. Each rule says what to do with a type of traffic. For example, "allow TCP port 443 to the web server" or "block all incoming Telnet (port 23)". The firewall checks every packet or connection against these rules in order, and then *allows*, *denies* or *drops* it. This keeps outsiders from reaching services they should not use.

   **Why the other options are wrong:**
   - (a) Encrypting files is done by encryption software (e.g. BitLocker). A VPN encrypts traffic, but a basic firewall does not.
   - (c) Removing viruses from files is the job of antivirus software.
   - (d) A firewall does not speed up the internet. Checking packets can even add a little delay.

   **Remember for the exam:**
   - Typical rule fields: source IP, destination IP, source port, destination port, protocol, action (allow/deny).
   - Two basic policies: **default deny** (block all, allow only what is listed — safer) and **default allow**.
   - An **ACL** (Access Control List) on a router is a simple form of packet filtering.
   - Firewall vs IDS vs IPS:
     - Firewall — blocks by rules (prevention).
     - IDS — watches and **alerts** only.
     - IPS — watches and **blocks** automatically (inline).

   </blockquote>
   </details>

23. **An IDS (Intrusion Detection System) will:** *[nipu bhai mcq clouditorg exam]*  
   (a) Detect suspicious activity and send an alert  
   (b) Encrypt the traffic  
   (c) Automatically block every attack  
   (d) Assign IP addresses

   answer: a — Detect suspicious activity and send an alert  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Detect suspicious activity and send an alert.** An IDS watches network or system activity, and when it sees something suspicious, it raises an alert for the administrator. It does not stop the attack by itself.

   An *Intrusion Detection System* (IDS) works like a security camera with an alarm. It captures traffic or system events, compares them with known attack patterns or with normal behaviour, and logs and reports anything that looks wrong. An IDS is usually connected *out of band*: it gets a **copy** of the traffic (through a mirror port, also called a SPAN port, or a network TAP), so it can see the traffic but cannot drop it. The administrator then decides what to do.

   ![IDS placement: internet, router, firewall, then the LAN switch with an IDS attached beside it, then workstations](images/computer-network-security-ids-placement.webp)
   *Figure: An IDS watches the traffic inside the network after the firewall. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) An IDS does not encrypt traffic; that is the job of TLS, IPsec or a VPN.
   - (c) Automatically blocking attacks is the job of an **IPS** (Intrusion Prevention System), not an IDS.
   - (d) Assigning IP addresses is the job of DHCP.

   **Remember for the exam:**
   - IDS = **detect + alert** (passive, out of band). IPS = **detect + block** (active, inline).
   - Detection methods: **signature-based** (matches known patterns, misses new attacks) and **anomaly-based** (flags unusual behaviour, can find new attacks, more false alarms).
   - **False positive**: alert on normal activity. **False negative**: a real attack is missed.
   - Types: HIDS (one host), NIDS (whole network).

   </blockquote>
   </details>

24. **Which device detects an attack and also blocks it automatically?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Sniffer  
   (c) IPS  
   (d) IDS

   answer: c — IPS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IPS.** An *Intrusion Prevention System* (IPS) detects an attack and also blocks it automatically, because it sits inline in the traffic path.

   An IPS is placed directly in the path of the traffic, usually just behind the firewall. Every packet must pass through it. When a packet matches an attack signature or looks abnormal, the IPS can drop the packet, reset the connection or block the source address right away, without waiting for a human. You can think of an IDS as an alarm, and an IPS as an alarm plus a guard who stops the intruder.

   **Why the other options are wrong:**
   - (a) A hub is a basic device that repeats signals to all ports. It has no security function.
   - (b) A sniffer (like Wireshark) only captures and shows packets. It cannot judge or block attacks.
   - (d) An IDS only detects and alerts; it does not block by itself.

   **Remember for the exam:**

   | Point | IDS | IPS |
   |---|---|---|
   | Action | Detect and alert | Detect and block |
   | Placement | Out of band (copy of traffic) | Inline (in the traffic path) |
   | Nature | Passive | Active |
   | Risk | Attack may succeed before response | A false positive blocks good traffic; can slow the network |

   - Types of IPS: NIPS (network), HIPS (host), WIPS (wireless), NBA (network behaviour analysis).
   - Modern **NGFWs** have an IPS built in.

   </blockquote>
   </details>

25. **Why can an IPS block an attack while an IDS only raises an alert?** *[nipu bhai mcq clouditorg exam]*  
   (a) An IDS cannot read packets  
   (b) An IPS sits inline in the traffic path  
   (c) An IDS works only on Wi-Fi  
   (d) An IPS uses a bigger hard disk

   answer: b — An IPS sits inline in the traffic path  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) An IPS sits inline in the traffic path.** Because all traffic must pass through the IPS, it can drop bad packets before they reach the target. An IDS only gets a copy of the traffic, so it can only report.

   *Inline* means the device is placed directly in the path, like a gate on a road: every car must go through it, and the gate can stop any car. An IDS is usually *out of band*: it receives a mirrored copy of the traffic from a switch's SPAN port or a network TAP, like a camera beside the road. The camera can see a bad car and raise an alarm, but by then the real car has already passed. That placement is the reason an IPS can prevent and an IDS can only detect.

   **Why the other options are wrong:**
   - (a) An IDS can read packets very well; reading and analysing packets is its whole job.
   - (c) IDS works on wired and wireless networks, not only Wi-Fi.
   - (d) Disk size has nothing to do with blocking; position in the network does.

   **Remember for the exam:**
   - IDS = passive, out of band, **alert only**. IPS = active, inline, **alert + block**.
   - Downside of inline: if the IPS is slow or fails, it can become a **bottleneck** or cut the network; a false positive blocks real users.
   - An IPS running in "tap mode" (not inline) behaves like an IDS.
   - Both use signature-based and anomaly-based detection.

   </blockquote>
   </details>

26. **Which security tool is specially designed to protect web applications from attacks like SQL injection and XSS?** *[nipu bhai mcq clouditorg exam]*  
   (a) WAF  
   (b) ARP  
   (c) DHCP  
   (d) NAT

   answer: a — WAF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) WAF.** A *Web Application Firewall* (WAF) checks HTTP/HTTPS requests to a web application and blocks attacks like SQL injection and XSS.

   A normal network firewall looks mostly at IP addresses, ports and protocols. It allows any traffic to port 443 if the rule says so, even when the request inside contains an attack. A WAF works at the **application layer** (Layer 7). It reads the content of each web request, such as the URL, form fields, cookies and headers, and compares it with rules. A request containing something like `' OR '1'='1` or `<script>` can be blocked before it reaches the web server. A WAF is usually placed in front of the web servers, often as part of a reverse proxy.

   **Why the other options are wrong:**
   - (b) ARP finds the MAC address for an IP address in a LAN. It is a protocol, not a security tool.
   - (c) DHCP gives IP addresses to devices automatically.
   - (d) NAT (Network Address Translation) changes private IPs to a public IP. It hides inside addresses but does not inspect web requests.

   **Remember for the exam:**
   - A WAF protects against the **OWASP Top 10** web risks: SQL injection, XSS, CSRF, file inclusion and others.
   - WAF = Layer 7, protects web apps; network firewall = Layers 3–4, protects the network.
   - Rule models: **blocklist** (negative model, blocks known bad patterns) and **allowlist** (positive model, allows only known good requests).
   - Examples: ModSecurity, AWS WAF, Cloudflare WAF.
   - A WAF does not replace secure code; prepared statements are still the real fix for SQL injection.

   </blockquote>
   </details>

27. **A reverse proxy is placed:** *[nipu bhai mcq clouditorg exam]*  
   (a) In front of servers to protect them and share the load  
   (b) Inside the CPU  
   (c) Between users and their own laptop  
   (d) Only on mobile phones

   answer: a — In front of servers to protect them and share the load  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) In front of servers to protect them and share the load.** A reverse proxy receives requests from outside users first and then passes them to the real servers behind it.

   A *reverse proxy* acts for the **servers**, while a normal (forward) proxy acts for the **users**. Clients only see the reverse proxy's address; the backend servers stay hidden. This gives several benefits: it can spread requests over many servers (*load balancing*), handle the TLS encryption work (*SSL termination*), cache common responses, and filter bad requests, often with a WAF built in.

   ![Forward proxy beside the clients and reverse proxy in front of the servers, with the internet between them](images/computer-network-security-forward-vs-reverse-proxy.webp)
   *Figure: A forward proxy works for clients; a reverse proxy sits in front of servers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) A proxy is a network service, not a part inside the CPU.
   - (c) A user does not need a proxy between themselves and their own laptop.
   - (d) Reverse proxies run in data centres and cloud networks in front of servers, not only on mobile phones.

   **Remember for the exam:**

   | Point | Forward proxy | Reverse proxy |
   |---|---|---|
   | Acts for | Clients | Servers |
   | Hides | Client IP | Server IP |
   | Placed | Client side | Server side |
   | Main uses | Web filtering, caching, anonymity | Load balancing, SSL termination, WAF, caching |
   | Examples | Squid | Nginx, HAProxy, Cloudflare |

   - A **load balancer** is a common kind of reverse proxy.
   - A **CDN** works like a large, worldwide reverse proxy cache.

   </blockquote>
   </details>

28. **Which firewall type adds deep packet inspection (DPI) and threat prevention?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Repeater  
   (c) NGFW  
   (d) Packet-filtering firewall

   answer: c — NGFW  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) NGFW.** A *Next-Generation Firewall* (NGFW) adds deep packet inspection, a built-in IPS and application control on top of normal stateful filtering.

   A traditional firewall decides using only header information: IP address, port and protocol. *Deep Packet Inspection* (DPI) means the NGFW also reads the **payload**, the actual content of the packet, to find malware and attack patterns. An NGFW can also recognise the application (for example, Facebook or BitTorrent) even when it uses a common port like 443, so it can apply rules per application or per user. Because it combines several tools in one box, it is called the third generation of firewall technology.

   **Why the other options are wrong:**
   - (a) A hub just repeats signals to all ports; it has no filtering at all.
   - (b) A repeater only strengthens a weak signal; it does not inspect anything.
   - (d) A packet-filtering firewall checks only headers (IP, port, protocol). It does not look inside the payload, so it has no DPI.

   **Remember for the exam:**

   | Generation | Firewall | Checks |
   |---|---|---|
   | 1st | Packet filtering (stateless) | Header of each packet alone |
   | 2nd | Stateful inspection | Header + connection state |
   | 3rd | Application / NGFW | Payload (DPI), applications, users, IPS |

   - NGFW features: DPI, IPS, application awareness, user identity, SSL/TLS inspection, threat intelligence.
   - **UTM** (Unified Threat Management) also bundles firewall, IPS, antivirus and content filtering, mostly for small offices.
   - Vendors: Palo Alto, Fortinet (FortiGate), Cisco Firepower, Check Point.

   </blockquote>
   </details>

29. **A stateful firewall differs from a simple packet filter because it:** *[nipu bhai mcq clouditorg exam]*  
   (a) Never blocks anything  
   (b) Only checks the MAC address  
   (c) Remembers active connections  
   (d) Encrypts every packet

   answer: c — Remembers active connections  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Remembers active connections.** A stateful firewall keeps a *state table* of current connections and uses it to decide whether each packet belongs to a valid conversation.

   A simple *packet filter* (stateless firewall) checks every packet alone, using only its header: IP addresses, ports and protocol. It does not remember earlier packets. A *stateful firewall* watches how a connection starts, for example the TCP three-way handshake (SYN, SYN-ACK, ACK). Once a connection is allowed, it is written into the state table. Later packets are allowed only if they match an entry in that table. So a reply from a web server is let in because the inside user started that connection, while a random packet that only pretends to be a reply is dropped. When the connection ends (FIN or RST) or stays idle for a while, the entry is removed.

   **Why the other options are wrong:**
   - (a) A stateful firewall does block traffic; blocking is its main job.
   - (b) Checking only the MAC address is basic Layer 2 filtering on a switch, not stateful inspection.
   - (d) Firewalls filter traffic; they do not encrypt each packet. Encryption is done by VPN, IPsec or TLS.

   **Remember for the exam:**

   | Point | Stateless (packet filter) | Stateful |
   |---|---|---|
   | Memory of connections | None | State table |
   | Checks | Each packet alone | Packet + connection state |
   | Speed | Faster, light | A bit slower, uses more memory |
   | Security | Lower; fooled by fake replies | Higher |
   | OSI layers | 3 (and 4 ports) | 3 and 4 |

   - Stateful inspection is the base of most modern firewalls and NGFWs.
   - Its state table can be filled up by a flood, so stateful firewalls can be hit by DoS/DDoS.

   </blockquote>
   </details>

30. **Which detection method can discover new, previously unknown attacks, but may also produce more false alarms?** *[nipu bhai mcq clouditorg exam]*  
   (a) Anomaly-based detection  
   (b) Port-based filtering  
   (c) Signature-based detection  
   (d) MAC-based filtering

   answer: a — Anomaly-based detection  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Anomaly-based detection.** Anomaly-based detection learns what normal activity looks like and flags anything unusual, so it can catch new attacks, but it also raises more false alarms.

   An IDS or IPS can detect attacks in two main ways. *Signature-based detection* keeps a database of known attack patterns (signatures), much like antivirus. It is accurate for known attacks, but it cannot see a brand-new attack (a *zero-day*) until its signature is added. *Anomaly-based detection* first builds a baseline of normal behaviour, often with statistics or machine learning: normal traffic volume, usual login times, usual ports. Anything that differs strongly from the baseline is reported. This is how it can catch unknown attacks. The cost is **false positives**: harmless but unusual activity, like a big backup at night, may also trigger an alert.

   **Why the other options are wrong:**
   - (b) Port-based filtering is a firewall rule (allow or block certain ports). It does not learn behaviour or detect new attacks.
   - (c) Signature-based detection only finds attacks that are already known; it misses new ones but gives fewer false alarms.
   - (d) MAC-based filtering allows or blocks devices by hardware address; it is access control, not attack detection.

   **Remember for the exam:**

   | Point | Signature-based | Anomaly-based |
   |---|---|---|
   | Works by | Matching known patterns | Spotting deviation from normal |
   | New (zero-day) attacks | Cannot detect | Can detect |
   | False positives | Low | High |
   | Needs | Frequent signature updates | Training a baseline |

   - **False positive** = alarm without a real attack. **False negative** = real attack missed (the more dangerous one).
   - Some systems also use **stateful protocol analysis** (specification-based), which compares traffic with the protocol's expected behaviour.

   </blockquote>
   </details>

31. **A company's web application is being hit by SQL injection attempts over HTTPS. Which device is the best fit to block these requests?** *[nipu bhai mcq clouditorg exam]*  
   (a) A basic packet-filtering firewall  
   (b) A repeater  
   (c) A WAF  
   (d) A hub

   answer: c — A WAF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A WAF.** A *Web Application Firewall* (WAF) reads the content of web (HTTP/HTTPS) requests, so it can spot and block SQL injection text inside them.

   **Why it is right:** *SQL injection* is an attack where the attacker types SQL code (for example `' OR 1=1 --`) into a form field or URL so that the database runs it. This malicious code sits inside the body or URL of an ordinary-looking web request. A WAF works at the **application layer (Layer 7)**. It usually sits in front of the web server like a shield (a reverse proxy). It checks every request against rules called a *policy* and drops requests that match attack patterns such as SQL injection or cross-site scripting (XSS). For HTTPS traffic, the WAF decrypts the request first (TLS termination) and then inspects it.

   **Why the other options are wrong:**
   - (a) A basic packet-filtering firewall looks only at headers: source/destination IP, port and protocol (Layers 3 and 4). The attack goes to port 443 like normal traffic, so it passes.
   - (b) A repeater only regenerates a weak signal (Layer 1). It understands no data.
   - (d) A hub copies every bit to all ports (Layer 1). It has no filtering at all.

   **Remember for the exam:**

   | Device | OSI layer | What it checks |
   |---|---|---|
   | Packet-filter firewall | 3–4 | IP, port, protocol |
   | Stateful firewall | 3–4 | Above + connection state |
   | WAF | 7 | HTTP content: SQLi, XSS, bad cookies |
   | IDS / IPS | 3–7 | Traffic patterns; IDS alerts, IPS blocks |

   - WAF types: network-based (hardware), host-based (server module), cloud-based.
   - Blocklist WAF stops known attacks; allowlist WAF allows only approved traffic.
   - The real fix for SQL injection in code is **parameterized queries (prepared statements)**; a WAF is an extra layer.

   </blockquote>
   </details>

32. **Which statement about IDS and IPS is correct?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Both only block  
   (b) IDS detects and alerts; IPS detects and blocks  
   (c) Both only alert  
   (d) IDS blocks, IPS only alerts

   answer: b — IDS detects and alerts; IPS detects and blocks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) IDS detects and alerts; IPS detects and blocks.** An IDS only watches and raises an alarm, while an IPS sits in the traffic path and can stop the attack itself.

   **Why it is right:** An *Intrusion Detection System* (IDS) is a tool that monitors network or host activity for signs of an attack. It usually gets a **copy** of the traffic (out-of-band, for example through a mirror port), so it cannot stop packets. When it finds something bad, it alerts the administrator. An *Intrusion Prevention System* (IPS) is placed **inline**, which means all traffic must pass through it. Because of this, it can drop malicious packets, reset the connection, or block the attacker's IP address in real time. An IPS can do everything an IDS does, plus prevention.

   ![IDS placed beside the LAN after the firewall, watching traffic without sitting in its path](images/computer-network-security-ids-placement.webp)
   *Figure: An IDS watches a copy of the traffic from the side. Source: GeeksforGeeks.*

   ![IPS flow: network traffic passes through the IPS, which identifies malicious activity, reports it and blocks it](images/computer-network-security-intrusion-prevention-system-flow.webp)
   *Figure: An IPS sits in the traffic path and can block. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) An IDS does not block; it only alerts.
   - (c) An IPS does more than alert; it can block.
   - (d) This swaps the two roles.

   **Remember for the exam:**

   | Point | IDS | IPS |
   |---|---|---|
   | Placement | Out-of-band (passive) | Inline (active) |
   | Action | Alert, log | Drop, reset, block IP |
   | Risk of false positive | Only extra alarms | Can block real users |

   - Detection methods: **signature-based** (known patterns) and **anomaly-based** (unusual behaviour).
   - Types: NIDS/NIPS (network), HIDS/HIPS (host), WIPS (wireless).

   </blockquote>
   </details>

33. **Which pair consists of two active attacks?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Eavesdropping and replay  
   (b) Man-in-the-middle and replay  
   (c) Packet sniffing and MITM  
   (d) Sniffing and eavesdropping

   answer: b — Man-in-the-middle and replay  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Man-in-the-middle and replay.** Both of these attacks change, insert or resend data, so both are *active* attacks.

   **Why it is right:** Security attacks are split into two groups. A **passive attack** only listens to or copies data; nothing is changed, so it is hard to detect and it mainly hurts *confidentiality*. An **active attack** changes data, sends fake data or disturbs the service, so it hurts *integrity* and *availability*. In a *man-in-the-middle* (MITM) attack, the attacker sits secretly between two parties and can read, change or inject messages. In a *replay* attack, the attacker captures a valid message and sends it again later to trick the receiver. Both interfere with the communication, so both are active.

   ![Active attack: attacker between sender and receiver modifies data; passive attack: attacker only intercepts data](images/computer-network-security-active-vs-passive-attack.webp)
   *Figure: Active attack vs passive attack. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Eavesdropping is passive (only listening), so the pair is mixed.
   - (c) Packet sniffing is passive (only capturing packets), so the pair is mixed.
   - (d) Sniffing and eavesdropping are both passive.

   **Remember for the exam:**

   | Active attacks | Passive attacks |
   |---|---|
   | Masquerade (pretending to be someone) | Release of message contents (eavesdropping) |
   | Modification of messages | Traffic analysis |
   | Replay | Packet sniffing |
   | Denial of Service (DoS) | |
   | Man-in-the-middle, repudiation | |

   - Passive attacks are hard to **detect**, so the defence is to **prevent** them (encryption).
   - Active attacks are hard to prevent, so the defence is to **detect and recover**.

   </blockquote>
   </details>

34. **Which control stops a replay attack even when the message is encrypted?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) A nonce or timestamp  
   (b) A longer key  
   (c) A bigger firewall rule set  
   (d) A proxy cache

   answer: a — A nonce or timestamp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A nonce or timestamp.** These make every message "fresh", so the receiver can see that a copied old message is a repeat and reject it.

   **Why it is right:** In a *replay attack*, the attacker captures a valid message (for example, an encrypted login or payment request) and sends the same bytes again later. Encryption does not help here. The attacker does not need to read or change the message; he just resends it, and it still decrypts correctly. The fix is to add something that changes for every message:
   - A **nonce** ("number used once") is a random value that is used only one time. The receiver remembers used nonces and rejects any message that repeats one.
   - A **timestamp** shows when the message was made. The receiver rejects a message older than a small time window.
   - **Sequence numbers**, **session tokens** and **one-time passwords (OTP)** work the same way.

   **Why the other options are wrong:**
   - (b) A longer key makes the encryption harder to break, but the replayed message is still a valid encrypted message.
   - (c) More firewall rules filter by IP and port; a replayed packet looks like normal allowed traffic.
   - (d) A proxy cache stores web pages to speed up access; it has nothing to do with message freshness.

   **Remember for the exam:**
   - Replay attack = **active** attack (it re-sends data).
   - Kerberos uses **timestamps** (and tickets with a lifetime) to stop replay.
   - TLS/IPsec use **sequence numbers** to stop replay.
   - Defences in one line: nonce, timestamp, sequence number, session ID, OTP.

   </blockquote>
   </details>

35. **In which year the term hacking was coined?** *[nipu bhai mcq 505]*  
   (a) 1965-67  
   (b) 1955-60  
   (c) 1970-80  
   (d) 1980-82

   answer: b — 1955-60  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1955-60.** The word "hack" in its technical sense was coined at MIT in the late 1950s.

   **Why it is right:** Records of MIT's *Tech Model Railroad Club* (TMRC) use the word "hack" in April 1955, and the club's own dictionary defined it in 1959. At that time, a "hack" meant a clever, playful piece of technical work, not a crime. During the 1960s the club members moved on to MIT's early computers, and "hacker" came to mean a very skilled programmer. The bad meaning (breaking into systems) became common only in the 1980s. So the period when the term was first coined falls in 1955-60.

   **Why the other options are wrong:**
   - (a) 1965-67 is the time when computer hacker culture was growing, not when the word was coined.
   - (c) 1970-80 is the era of phone phreaking and early personal computers.
   - (d) 1980-82 is when the media began using "hacker" for criminals.

   **Remember for the exam:**
   - Origin of "hack/hacker": **MIT**, Tech Model Railroad Club.
   - Oldest phone hacking technique: **phreaking** (free calls using tones like 2600 Hz).
   - Metasploit framework (point-and-click exploits): released in **2003** by H. D. Moore.
   - DEF CON hacker conference: started **1993**, held in Las Vegas.

   </blockquote>
   </details>

36. **From where the term 'hacker' first came to existence?** *[nipu bhai mcq 505]*  
   (a) MIT  
   (b) Stanford University  
   (c) California  
   (d) Bell's Lab

   answer: a — MIT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) MIT.** The word "hacker" was born at the Massachusetts Institute of Technology (MIT) in the late 1950s.

   **Why it is right:** Students in MIT's *Tech Model Railroad Club* (TMRC) used "hack" for a smart or creative technical trick. When these students started working on MIT's early computers (such as the TX-0 and PDP-1) in the late 1950s and 1960s, people who wrote clever programs were called "hackers". MIT's AI Lab then became the centre of this hacker culture. At first the word was a compliment; only later did it gain the meaning of someone who breaks into systems.

   **Why the other options are wrong:**
   - (b) Stanford University had an important AI lab later, but the term did not start there.
   - (c) California (Silicon Valley) became a hacker hub in the 1970s, after the term already existed.
   - (d) Bell Labs is known for UNIX and C, not for coining "hacker".

   **Remember for the exam:**
   - Term "hacking" coined: **1955-60**, at MIT.
   - **Hacker** = skilled person who finds and uses weaknesses; **cracker** = one who breaks security for bad purposes.
   - First well-known hacker conference asked in MCQs: **DEF CON** (Las Vegas).
   - **Phreaking** = early phone-system hacking.

   </blockquote>
   </details>

37. **What is the name of the first hacker's conference?** *[nipu bhai mcq 505]*  
   (a) DEFCON  
   (b) OSCON  
   (c) DEVCON  
   (d) SECCON

   answer: a — DEFCON  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) DEFCON.** Among the given options, DEF CON is the hacker conference; the others are not hacker conferences in this sense.

   **Why it is right:** *DEF CON* is a hacker convention started in **1993** by Jeff Moss. It is held every year in **Las Vegas, Nevada**. Security professionals, government agents, students, and white-hat and black-hat hackers attend it. It is famous for talks, hacking contests and "Capture the Flag" (CTF) games, and it is often called one of the largest hacker conferences in the world. MCQ books list it as the first hacker conference. Strictly speaking, smaller events such as the Hackers Conference (1984) and SummerCon (1987) came earlier, but none of those is an option here.

   **Why the other options are wrong:**
   - (b) OSCON is the O'Reilly Open Source Convention, about open-source software.
   - (c) DEVCON is a general name used for developer conferences.
   - (d) SECCON is a Japanese CTF contest that started much later.

   **Remember for the exam:**
   - DEF CON — Las Vegas, since 1993, founder Jeff Moss.
   - **Black Hat** — a professional security conference, also in Las Vegas, often held just before DEF CON.
   - Term "hacker" came from **MIT**, coined **1955-60**.
   - **Metasploit** (2003) made exploiting point-and-click.

   </blockquote>
   </details>

38. **______ framework made cracking of vulnerabilities easy like point and click.** *[nipu bhai mcq 527]*  
   (a) .Net  
   (b) Metasploit  
   (c) Zeus  
   (d) Ettercap

   answer: b — Metasploit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Metasploit.** The Metasploit Framework, released in 2003, made finding and exploiting vulnerabilities as easy as choosing a module and clicking run.

   **Why it is right:** A *vulnerability* is a weakness in a system, and an *exploit* is code that takes advantage of it. Before Metasploit, an attacker or tester had to write exploit code by hand. **H. D. Moore** created Metasploit in **2003** (first in Perl, later rewritten in **Ruby**). It ships with a large ready-made library of exploits and *payloads* (the code that runs after the exploit works, such as a remote shell or **Meterpreter**). The user just picks a target, an exploit and a payload, so even beginners can attack known flaws. Penetration testers (white hats) and criminals (black hats) both use it. Rapid7 bought the project in 2009.

   **Why the other options are wrong:**
   - (a) .NET is Microsoft's software development framework, not a hacking tool.
   - (c) Zeus is a banking Trojan (malware) that steals login details; it is not a testing framework.
   - (d) Ettercap is a tool for man-in-the-middle attacks and sniffing on a LAN, not an exploit framework.

   **Remember for the exam:**

   | Tool | Main use |
   |---|---|
   | Metasploit | Exploit framework (penetration testing) |
   | Nmap | Port and network scanning |
   | Wireshark | Packet capture and analysis |
   | Ettercap | MITM / ARP spoofing |
   | John the Ripper, Hashcat | Password cracking |
   | Burp Suite | Web application testing |

   </blockquote>
   </details>

39. **Hackers who sometimes violate laws but do not have malicious intent are called:** *[nipu bhai mcq 534]*  
   (a) White hat  
   (b) Black hat  
   (c) Grey hat  
   (d) Script kiddie

   answer: c — Grey hat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Grey hat.** A grey hat hacker may break into a system without permission (which is illegal) but has no evil goal, and often reports the flaw afterwards.

   **Why it is right:** Hackers are grouped by "hat colour", which shows their intent and whether they have permission. A **white hat** has permission and works to improve security. A **black hat** has no permission and wants to steal, damage or earn money. A **grey hat** sits between them: he enters systems without permission, so he breaks the law, but he does not want to cause harm. Often he tells the owner about the weakness, sometimes asking for a small fee.

   ![Types of hackers: white hat, black hat, gray hat, script kiddies, hacktivists, state-sponsored hackers, cyber terrorists](images/computer-network-security-types-of-hackers.webp)
   *Figure: Types of hackers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) White hat hackers have permission, so they do not violate laws.
   - (b) Black hat hackers do have malicious intent.
   - (d) A script kiddie is an unskilled person who runs ready-made tools, usually for fun or fame; the term is about skill, not about "lawbreaking without malice".

   **Remember for the exam:**

   | Type | Permission? | Intent |
   |---|---|---|
   | White hat | Yes | Protect (ethical hacker, pen tester) |
   | Black hat | No | Harm, steal, profit |
   | Grey hat | No | Not harmful; reports flaws |
   | Script kiddie | No | Uses others' tools, low skill |
   | Blue hat | Hired | Tests software before launch |
   | Red hat | — | Attacks black hats (vigilante) |
   | Green hat | — | Beginner, learning |
   | Hacktivist | No | Political/social cause |
   | State-sponsored | Government | Spying, cyber war |

   </blockquote>
   </details>

40. **Which method of hacking will record all your keystrokes?** *[nipu bhai mcq 513]*  
   (a) Keyhijacking  
   (b) Keyjacking  
   (c) Keylogging  
   (d) Keyboard monitoring

   answer: c — Keylogging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Keylogging.** Keylogging means secretly recording every key a user presses on the keyboard.

   **Why it is right:** A *keylogger* (keystroke logger) is software or a small hardware device that captures each keystroke and saves it or sends it to the attacker. Because passwords, PINs, card numbers and private messages are all typed, the attacker can collect them easily.
   - A **software keylogger** is a program hidden in the computer. It is often installed through a Trojan or a phishing attachment. Some also take screenshots or copy the clipboard. It is a type of *spyware*.
   - A **hardware keylogger** is a small device placed between the keyboard and the computer (for example on the USB cable). Antivirus cannot detect it; you must check the hardware physically.

   **Why the other options are wrong:**
   - (a) "Keyhijacking" is not a standard hacking term.
   - (b) "Keyjacking" is a rare term for secretly misusing a user's stored private (cryptographic) keys; it is not the name for recording keystrokes.
   - (d) "Keyboard monitoring" is a general phrase (for example, parental control software), not the hacking method's name.

   **Remember for the exam:**
   - Keylogger is a kind of **spyware**.
   - Defence: antivirus/anti-keylogger, **on-screen (virtual) keyboard**, **two-factor authentication**, and checking cables and USB ports.
   - Related terms: *shoulder surfing* = watching someone type; *clickjacking* = tricking a user into clicking a hidden element.

   </blockquote>
   </details>

41. **Which of the following is not a cybercrime?** *[nipu bhai mcq 533]*  
   (a) Denial of Service  
   (b) Man in the Middle  
   (c) Malware  
   (d) AES

   answer: d — AES  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) AES.** AES is an encryption algorithm that **protects** data; it is a security tool, not a crime.

   **Why it is right:** A *cybercrime* is an illegal act done using a computer or network, such as attacking a system, stealing data or spreading harmful software. The **Advanced Encryption Standard (AES)** is a *symmetric* block cipher, meaning the same secret key is used to encrypt and decrypt. It works on 128-bit blocks with key sizes of 128, 192 or 256 bits. It was chosen by NIST in 2001 (based on the Rijndael algorithm) and is used in Wi-Fi (WPA2/WPA3), HTTPS, VPNs and disk encryption. Since it keeps data secret, it defends against cybercrime instead of being one.

   **Why the other options are wrong:**
   - (a) **Denial of Service (DoS)** floods a system so real users cannot use it — a cybercrime.
   - (b) **Man in the Middle (MITM)** secretly sits between two parties to read or change messages — a cybercrime.
   - (c) **Malware** (viruses, worms, Trojans, ransomware) damages or spies on systems — a cybercrime.

   **Remember for the exam:**

   | Algorithm | Type | Key size |
   |---|---|---|
   | DES | Symmetric block | 56-bit |
   | 3DES | Symmetric block | 112/168-bit |
   | AES | Symmetric block (128-bit block) | 128/192/256-bit |
   | RSA | Asymmetric (public key) | 1024–4096-bit |
   | SHA-256, MD5 | Hash (not encryption) | — |

   </blockquote>
   </details>

42. **Which of the following is used in an attempt to render a computer resource unavailable to its intended users?** *[nipu bhai mcq 490]*  
   (a) botnet process  
   (b) worms attack  
   (c) virus attack  
   (d) denial-of-service attack

   answer: d — denial-of-service attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) denial-of-service attack.** A Denial-of-Service (DoS) attack aims to make a computer, server or network unavailable to the people who should be able to use it.

   **Why it is right:** *Availability* means that authorized users can use a resource when they need it. A DoS attack breaks availability. The attacker sends so much traffic, or so many fake connection requests, that the server's bandwidth, memory or CPU runs out. Real users then get slow service or no service at all. Common methods are:
   - **Bandwidth flooding** — sending a huge amount of packets (e.g. ICMP/UDP flood).
   - **Connection flooding** — opening many half-open TCP connections (e.g. SYN flood).
   - **Vulnerability attack** — sending specially crafted packets that crash the service (e.g. Ping of Death, Teardrop).

   **Why the other options are wrong:**
   - (a) A botnet is a network of infected computers controlled by an attacker. It is a *tool* that can launch a DDoS, but "botnet process" itself is not the name of the attack.
   - (b) A worm is malware that copies itself across a network. It may slow a network, but its main aim is spreading.
   - (c) A virus attaches to files and spreads when they run; its aim is infection, not denial of service.

   **Remember for the exam:**
   - DoS attacks the **A** (Availability) of the CIA triad.
   - **DDoS** = Distributed DoS: many machines (a botnet) attack at once; harder to block.
   - Defences: rate limiting, firewalls/IPS, SYN cookies, load balancers, CDN and scrubbing services.

   </blockquote>
   </details>

43. **________ is the oldest phone hacking techniques used by hackers to make free calls.** *[nipu bhai mcq 505]*  
   (a) Phishing  
   (b) Spamming  
   (c) Phreaking  
   (d) Cracking

   answer: c — Phreaking  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Phreaking.** Phreaking ("phone" + "freak") is the oldest phone-hacking method, used to make free long-distance calls by fooling the telephone network.

   **Why it is right:** Old telephone exchanges controlled calls using audio tones sent on the same line as the voice. In the late 1950s and 1960s, people found that playing a **2600 Hz** tone made the switch think a call had ended while leaving the line open. A toy whistle from Cap'n Crunch cereal boxes made exactly this tone. Later, *blue boxes* (small tone generators) copied the routing tones, so phreakers could route calls anywhere without paying. People who did this were called *phreakers*. Modern digital systems send control signals separately (out-of-band), which killed this trick.

   **Why the other options are wrong:**
   - (a) **Phishing** uses fake emails or websites to steal login details; it is much newer.
   - (b) **Spamming** is sending bulk unwanted messages.
   - (d) **Cracking** means breaking software protection or passwords, not making free calls.

   **Remember for the exam:**
   - Phreaking: free calls, 2600 Hz tone, blue box.
   - **Vishing** = voice phishing (fraud by phone call).
   - **Smishing** = SMS phishing.
   - **War dialing** = automatically dialing many numbers to find modems.
   - The words "hack/hacker" came from **MIT** (1955-60).

   </blockquote>
   </details>

44. **An attempt to harm, damage or cause threat to a system or network is broadly termed as ________** *[nipu bhai mcq 506]*  
   (a) Cyber-crime  
   (b) Cyber Attack  
   (c) System hijacking  
   (d) Digital crime

   answer: b — Cyber Attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cyber Attack.** Any attempt to harm, damage, steal from or threaten a computer system or network is called a cyber attack.

   **Why it is right:** A *cyber attack* is a deliberate attempt by an attacker, using one or more computers, to break into, disable, damage or steal from other computers, networks or data. It is the broad, umbrella term. It covers malware, phishing, ransomware, denial of service, man-in-the-middle, SQL injection, password attacks and more. Note the word **attempt**: even an attack that fails is still a cyber attack.

   **Why the other options are wrong:**
   - (a) **Cyber-crime** is a legal term for an illegal act done with computers. Not every cyber attack is labelled a crime (for example, one state attacking another), and the question asks for the general term for the attempt itself.
   - (c) **System hijacking** is just one specific kind of attack (taking control of a system).
   - (d) **Digital crime** is a loose, non-standard phrase.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Vulnerability | A weakness in a system |
   | Threat | A possible danger that could exploit a weakness |
   | Exploit | The code or method that uses a weakness |
   | Attack | The actual attempt to cause harm |
   | Risk | Likelihood × impact of a threat using a vulnerability |

   - Attacks can be **active** (change data: DoS, replay, MITM) or **passive** (only listen: eavesdropping, traffic analysis).

   </blockquote>
   </details>

45. **Which is the legal form of hacking based on which jobs are provided in IT industries and firms?** *[nipu bhai mcq 506]*  
   (a) Cracking  
   (b) Non ethical Hacking  
   (c) Ethical hacking  
   (d) Hactivism

   answer: c — Ethical hacking  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Ethical hacking.** Ethical hacking is hacking done **with the owner's permission** to find and fix weaknesses, so it is legal and is a real job in IT firms.

   **Why it is right:** An *ethical hacker* (white-hat hacker) uses the same tools and tricks as criminals, but only after getting written permission. The goal is to find vulnerabilities before a real attacker does and then report them so they can be fixed. This work is also called **penetration testing** (pen testing). Banks, software companies and governments hire ethical hackers. Well-known certifications are **CEH** (Certified Ethical Hacker) and **OSCP**.

   **Why the other options are wrong:**
   - (a) **Cracking** means breaking passwords or software protection illegally.
   - (b) **Non-ethical hacking** is done without permission, so it is illegal.
   - (d) **Hacktivism** is hacking for a political or social cause (for example, defacing a website). It is done without permission and is illegal.

   **Remember for the exam:**
   - Phases of ethical hacking: **Reconnaissance → Scanning → Gaining access → Maintaining access → Clearing tracks** (an ethical hacker ends with **Reporting**).
   - Black-box test: tester knows nothing about the system; white-box: knows everything; grey-box: knows partly.
   - Common tools: Nmap (scanning), Metasploit (exploits), Wireshark (packet analysis), Burp Suite (web testing).

   </blockquote>
   </details>

46. **An attacker sends an email that appears to be from a victim's bank and asks the victim to click a link and verify account credentials. This attack is best classified as:** *[nipu bhai mcq 512]*  
   (a) Brute-force attack  
   (b) Phishing  
   (c) DNS spoofing  
   (d) DoS attack

   answer: b — Phishing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Phishing.** A fake email that pretends to come from a trusted bank and asks you to click a link and enter your login details is a phishing attack.

   **Why it is right:** *Phishing* is a cyber attack in which the attacker pretends to be a trusted organization (bank, courier, employer) and tricks people into giving away sensitive data such as passwords, card numbers or OTPs. It is a form of *social engineering* — attacking the human through deception, not the software through a bug. The link usually opens a look-alike website, and whatever the victim types goes straight to the attacker.

   ![Phishing attack types: email phishing, spear phishing, whaling, smishing, vishing, clone phishing](images/computer-network-security-phishing-attack-types.webp)
   *Figure: Main types of phishing attacks. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) **Brute-force attack** tries many passwords one by one until one works; it does not trick the user.
   - (c) **DNS spoofing** puts false records in a DNS cache so a correct website name leads to a fake IP address; it does not need a fake email.
   - (d) **DoS attack** floods a service so users cannot reach it; it does not steal credentials.

   **Remember for the exam:**
   - **Spear phishing** — targets one specific person; **whaling** — targets top executives.
   - **Smishing** — via SMS; **vishing** — via voice call.
   - **Pharming** — redirects users to fake sites by poisoning DNS, even when they type the right URL.
   - Defence: check the sender and URL, never share OTPs, use multi-factor authentication.

   </blockquote>
   </details>

47. **Consider the following statements about phishing:** *[nipu bhai mcq 512]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1, 2 and 3 only.** Phishing uses social engineering, disguised emails or websites, and aims to steal credentials, but it does **not** need any software vulnerability.

   **Why it is right:** Check each statement:
   - **Statement 1 — true.** Phishing is a *social engineering* attack: it tricks people using trust, fear or urgency ("Your account will be blocked!").
   - **Statement 2 — true.** It uses disguised emails, SMS, fake social profiles and look-alike websites (for example `paypa1.com` instead of `paypal.com`).
   - **Statement 3 — true.** Its common goal is stealing usernames, passwords, card numbers or OTPs.
   - **Statement 4 — false.** Phishing works by fooling the user. The victim gives the data with his own hands, so no software bug is needed. ("Necessarily" makes it wrong; some phishing mails may carry an exploit, but it is not required.)

   So only statements 1, 2 and 3 are correct.

   **Why the other options are wrong:**
   - (b) It includes statement 4, which is false, and leaves out 2 and 3.
   - (c) It includes statement 4 and leaves out 1 and 3.
   - (d) It includes statement 4.

   **Remember for the exam:**
   - Social engineering attacks: phishing, pretexting (fake story), baiting (infected USB), tailgating/piggybacking (following someone through a secure door), shoulder surfing, dumpster diving.
   - Attacks that **do** exploit software bugs: buffer overflow, SQL injection, zero-day exploits.
   - Best defence against phishing: user awareness training + multi-factor authentication.

   </blockquote>
   </details>

48. **Which of the following is not an example of physical data leakage?** *[nipu bhai mcq 513]*  
   (a) Phishing  
   (b) Dumpster diving  
   (c) Shoulder surfing  
   (d) Printers and photocopiers

   answer: a — Phishing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Phishing.** Phishing steals data electronically (by email, SMS or fake websites), so it is not a *physical* way of leaking data.

   **Why it is right:** *Physical data leakage* means sensitive information escapes through physical things or physical presence — paper, devices, screens or people nearby. The attacker must be physically close to the data or its container. Phishing works completely over the network: the attacker never needs to touch anything at the victim's place. So phishing is a digital social-engineering attack, not physical leakage.

   **Why the other options are wrong (they are physical leakage):**
   - (b) **Dumpster diving** — searching through rubbish for thrown-away papers, bills, notes or old hard disks that contain data.
   - (c) **Shoulder surfing** — standing near someone and watching the screen or keypad to see a password or PIN.
   - (d) **Printers and photocopiers** — printed pages left in the tray, and the internal storage of these machines, can leak documents.

   **Remember for the exam:**
   - Physical/low-tech methods: dumpster diving, shoulder surfing, tailgating/piggybacking, theft of laptops or USB drives, hardware keyloggers.
   - Defences: shred papers, wipe or destroy old disks, use privacy screens, lock screens, use access cards at doors.
   - Digital social engineering: phishing, smishing, vishing, pretexting by email.

   </blockquote>
   </details>

49. **Which of the following best distinguishes DDoS from a conventional DoS attack?** *[nipu bhai mcq 514]*  
   (a) DDoS always targets databases  
   (b) DDoS uses multiple distributed sources  
   (c) DDoS only uses malware  
   (d) DDoS cannot target web servers

   answer: b — DDoS uses multiple distributed sources  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DDoS uses multiple distributed sources.** A DoS attack comes from one machine, while a Distributed DoS (DDoS) comes from many machines at the same time.

   **Why it is right:** Both DoS and DDoS try to make a service unavailable by flooding it. The difference is the number of attackers. In a **DoS** attack, one computer sends the flood, so the victim can block that single IP address. In a **DDoS** attack, the attacker controls a *botnet* — thousands of infected computers, routers or IoT devices called *bots* or *zombies*. All of them send traffic together from many places. The total traffic is huge, and because it comes from so many addresses, it is very hard to trace or block.

   ![DDoS attack: five compromised bots flood one target server, so normal users A and B are blocked](images/computer-network-security-ddos-botnet-attack.webp)
   *Figure: In a DDoS attack many bots attack one target. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) DDoS does not always target databases; it usually targets websites, servers or whole networks.
   - (c) DDoS does not "only" use malware; it can also use reflection/amplification through open DNS or NTP servers.
   - (d) Web servers are actually the most common DDoS target.

   **Remember for the exam:**

   | Point | DoS | DDoS |
   |---|---|---|
   | Sources | One system | Many systems (botnet) |
   | Traffic volume | Limited | Very large |
   | Blocking/tracing | Easy | Very hard |
   | Examples | Ping of Death, Teardrop, SYN flood | Volumetric (UDP/ICMP flood), protocol, application-layer (HTTP flood) |

   - Botnet controller = **C&C (command-and-control) server**; the attacker = **bot herder**.
   - Famous DDoS: Mirai botnet (2016) using IoT devices.

   </blockquote>
   </details>

50. **From the options below, which of them is not a vulnerability to information security?** *[nipu bhai mcq 516]*  
   (a) flood  
   (b) without deleting data, disposal of storage media  
   (c) unchanged default password  
   (d) latest patches and updates not done

   answer: a — flood  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) flood.** A flood is a natural disaster, so it is a **threat**, not a **vulnerability**.

   **Why it is right:** Two terms must be kept apart:
   - A **vulnerability** is a weakness *inside* the system — in its software, hardware, settings or procedures — that someone or something can take advantage of.
   - A **threat** is a possible danger *from outside* that may use that weakness and cause harm. Threats can be human (hackers, insiders) or natural (fire, earthquake, flood).

   A flood can destroy a data centre, but it is not a flaw in the system; it is an event that may happen. (A data centre built in a low area with no flood protection would be the vulnerability.)

   **Why the other options are wrong (they are vulnerabilities):**
   - (b) Throwing away disks without wiping the data is a weak procedure; anyone who finds the disk can read the data.
   - (c) An unchanged default password (like `admin/admin`) is a well-known weakness that attackers try first.
   - (d) Not installing the latest patches leaves known bugs open for attackers.

   **Remember for the exam:**

   | Term | Simple meaning | Example |
   |---|---|---|
   | Vulnerability | Weakness | Unpatched OS, weak password, no access control |
   | Threat | Possible danger | Hacker, malware, flood, fire |
   | Exploit | Method that uses the weakness | Exploit code for a bug |
   | Attack | The actual attempt | Running the exploit |
   | Risk | Chance × damage | Risk = Likelihood × Impact |

   </blockquote>
   </details>

51. **Compromising confidential information comes under ______** *[nipu bhai mcq 517]*  
   (a) Bug  
   (b) Threat  
   (c) Vulnerability  
   (d) Attack

   answer: b — Threat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Threat.** Compromising (leaking or exposing) confidential information is a kind of harm that a system faces, so it is classed as a threat.

   **Why it is right:** A *threat* is anything that can cause harm to a computer system, a person or information. Threats are often grouped by what they harm, using the **CIA triad**:
   - **Confidentiality** — only allowed people can read the data.
   - **Integrity** — the data is not changed wrongly.
   - **Availability** — the data and service are there when needed.

   "Compromising confidential information" means sensitive data is pulled out of the system in an illegal way. It is one of the classic threats to confidentiality (also called *information disclosure*). So the standard MCQ answer puts it under threats.

   **Why the other options are wrong:**
   - (a) A **bug** is a programming mistake in software; leaking data is the harm, not the mistake.
   - (c) A **vulnerability** is the weakness that allows a leak (for example, no access control), not the leak itself.
   - (d) An **attack** is the specific action an attacker performs. Some books might argue for it, but the standard key uses "threat" for the general category of harm.

   **Remember for the exam:**
   - Threat to **confidentiality**: eavesdropping, data leak, shoulder surfing.
   - Threat to **integrity**: data modification, man-in-the-middle.
   - Threat to **availability**: DoS/DDoS, flood, fire.
   - "Lack of access control policy" → **vulnerability**; "flood" → **threat** (not vulnerability).

   </blockquote>
   </details>

52. **Lack of access control policy is a ______** *[nipu bhai mcq 517]*  
   (a) Bug  
   (b) Threat  
   (c) Vulnerability  
   (d) Attack

   answer: c — Vulnerability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Vulnerability.** Not having an access control policy is a weakness in the system's security, and a weakness is called a vulnerability.

   **Why it is right:** *Access control* decides **who** can use **which** resource and **what** they can do with it (read, write, delete). An *access control policy* is the set of rules for this. It is a basic part of every security program and every security standard. If a system has no such policy, anyone may be able to reach files, rooms or servers they should not. This missing control is a gap in the system's defence, so it is a *vulnerability* — a weakness that a threat can exploit.

   **Why the other options are wrong:**
   - (a) A **bug** is an error in program code; a missing policy is a management/design weakness, not a coding error.
   - (b) A **threat** is the possible danger (for example, an insider who misuses access), not the weakness itself.
   - (d) An **attack** is the actual attempt to misuse the system, not the missing control.

   **Remember for the exam:**
   - Access control models:
     - **DAC** (Discretionary) — the owner decides who gets access.
     - **MAC** (Mandatory) — the system decides using security labels (Top Secret, Secret...).
     - **RBAC** (Role-Based) — access depends on the user's job role.
     - **ABAC** (Attribute-Based) — access depends on attributes like time, location, department.
   - **Principle of least privilege** — give each user only the access needed for the job.
   - AAA = **Authentication, Authorization, Accounting**.

   </blockquote>
   </details>

53. **What is Cyber Security?** *[nipu bhai mcq 527]*  
   (a) Cyber Security provides security against malware  
   (b) Cyber Security provides security against cyber-terrorists  
   (c) Cyber Security protects a system from cyber attacks  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Cyber security protects systems against malware, against cyber-terrorists and against cyber attacks in general, so every option is true.

   **Why it is right:** *Cyber security* is the practice of protecting computers, servers, networks, programs and data from unauthorized access, attacks, damage and theft. It covers every kind of digital danger:
   - **Malware** — harmful software such as viruses, worms, Trojans, spyware and ransomware.
   - **Cyber-terrorists** — people or groups who attack computers to create fear or push political goals (for example, attacks on power grids or banks).
   - **Cyber attacks** in general — phishing, DoS/DDoS, man-in-the-middle, SQL injection, data theft.

   Each of options (a), (b) and (c) describes one part of this job, so "All of the mentioned" is the complete answer.

   **Why the other options are wrong:** (a), (b) and (c) are each correct but incomplete; choosing only one leaves out the others.

   **Remember for the exam:**
   - Goal of cyber security = the **CIA triad**: Confidentiality, Integrity, Availability.
   - Main areas: **network security**, **application security**, **information (data) security**, **cloud security**, **endpoint security**, **operational security**, **disaster recovery and business continuity**, and **end-user education**.
   - Common tools: firewall, IDS/IPS, antivirus, encryption, VPN, multi-factor authentication.

   </blockquote>
   </details>

54. **What are the features of cyber security?** *[nipu bhai mcq 527]*  
   (a) Compliance  
   (b) Defense against internal threats  
   (c) Threat Prevention  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A good cyber security program should meet compliance rules, defend against insiders and prevent threats, so all three are its features.

   **Why it is right:**
   - **Compliance** — the security program must follow the laws, standards and rules that apply to the organization (for example ISO 27001, PCI DSS for card data, or a country's data-protection law). Meeting these rules avoids fines and builds trust.
   - **Defense against internal threats** — not all danger comes from outside. *Insider threats* are employees, ex-employees or contractors who misuse their access, on purpose or by mistake. Strict access control, least privilege and activity monitoring protect against them.
   - **Threat prevention** — the system should detect threats early and stop them before damage happens, using firewalls, IPS, antivirus, patching and user training.

   **Why the other options are wrong:** (a), (b) and (c) are each one valid feature; picking any single one is incomplete.

   **Remember for the exam:**
   - Security controls by type: **preventive** (firewall, encryption), **detective** (IDS, logs, audits), **corrective** (backups, patches, incident response).
   - Security controls by nature: **technical**, **administrative** (policies, training), **physical** (locks, guards, CCTV).
   - Defense in depth = several layers of security, so one failure does not expose everything.

   </blockquote>
   </details>

55. **Which of the following is an example of network layer vulnerability?** *[nipu bhai mcq 527]*  
   (a) MAC Address Spoofing  
   (b) Physical Theft of Data  
   (c) Route spoofing  
   (d) Weak or non-existent authentication

   answer: c — Route spoofing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Route spoofing.** Routing is the job of the network layer (Layer 3), so faking routing information is a network layer vulnerability.

   **Why it is right:** The *network layer* moves packets between different networks using IP addresses and routes. Routers share route information with each other using routing protocols (RIP, OSPF, BGP). In **route spoofing**, an attacker sends fake routing updates, so routers believe a false path. Traffic is then sent to the attacker (to read or change it) or into a black hole. Since both IP addressing and routing belong to Layer 3, this is a network layer weakness. Other network layer examples are **IP address spoofing** and **ICMP-based attacks**.

   **Why the other options are wrong:**
   - (a) **MAC address spoofing** fakes the hardware (MAC) address, which belongs to the **data link layer** (Layer 2).
   - (b) **Physical theft of data** (stealing disks or devices) is a **physical layer** / physical security problem.
   - (d) **Weak or non-existent authentication** is an issue at the **session/application** level, where users log in.

   **Remember for the exam:**

   | OSI layer | Example vulnerability / attack |
   |---|---|
   | Physical (1) | Cable tapping, physical theft, jamming |
   | Data link (2) | MAC spoofing, ARP spoofing, MAC flooding, VLAN hopping |
   | Network (3) | IP spoofing, route spoofing, ICMP flood, Ping of Death |
   | Transport (4) | SYN flood, TCP session hijacking |
   | Session (5) | Weak authentication, session hijacking |
   | Application (7) | SQL injection, XSS, DNS spoofing, phishing |

   </blockquote>
   </details>

56. **Which of the following best describes a zero-day vulnerability?** *[nipu bhai mcq 531]*  
   (a) A weakness in a system that has been patched immediately  
   (b) A security flaw exploited before the vendor is aware of it  
   (c) A virus that spreads within 24 hours  
   (d) A malware that deletes system files at midnight

   answer: b — A security flaw exploited before the vendor is aware of it  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A security flaw exploited before the vendor is aware of it.** A zero-day vulnerability is a flaw the software maker does not know about yet, so no patch exists when attackers use it.

   **Why it is right:** The name means the vendor has had **zero days** to fix the problem — it is already being attacked on the day it becomes known. Because there is no patch, normal signature-based antivirus usually cannot detect it either. Key terms:
   - **Zero-day vulnerability** — the unknown flaw itself.
   - **Zero-day exploit** — the code or method that attacks that flaw.
   - **Zero-day attack** — the actual use of the exploit against a target.

   Life cycle: flaw created → found by attacker → exploited → vendor learns of it → patch released → users install the patch. Until the last step, systems stay at risk.

   **Why the other options are wrong:**
   - (a) A flaw that was patched immediately is the opposite of a zero-day; the vendor knew and fixed it.
   - (c) "Spreads within 24 hours" describes speed of infection, not a zero-day.
   - (d) Malware that triggers at a set time is a **logic bomb / time bomb**, not a zero-day.

   **Remember for the exam:**
   - Famous zero-day attack: **Stuxnet** (2010), which used several Windows zero-days to attack Iran's nuclear centrifuges.
   - Defences: quick patching once a fix appears, behaviour-based (anomaly) detection, IPS, sandboxing, least privilege.
   - A known, publicly listed vulnerability gets a **CVE** ID (Common Vulnerabilities and Exposures).

   </blockquote>
   </details>

57. **Which of the following is not an example of DNS hijacking?** *[nipu bhai mcq 532]*  
   (a) ISP DNS hijacking  
   (b) DNS hijacking for phishing  
   (c) DNS hijacking for pharming  
   (d) HTTP-based DNS hacking

   answer: d — HTTP-based DNS hacking  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) HTTP-based DNS hacking.** This is not a recognized type of DNS hijacking; the other three are well-known forms of it.

   **Why it is right:** The *Domain Name System* (DNS) turns a domain name like `example.com` into an IP address. In **DNS hijacking**, the attacker (or a provider) changes how this lookup is answered, so the user is sent to a different IP address than the real one. It can be done by malware that changes the computer's DNS settings, by taking over a home router, or by running a rogue DNS server. The known forms are:
   - **ISP DNS hijacking** — some internet providers change replies for unknown or mistyped domains to show their own ads or search pages.
   - **DNS hijacking for phishing** — users are sent to a fake copy of a real site to steal their passwords.
   - **DNS hijacking for pharming** — the user types the correct address but still lands on the attacker's site, which then shows ads or steals data.

   "HTTP-based DNS hacking" is not a standard category; DNS works independently of HTTP.

   **Why the other options are wrong:** (a), (b) and (c) are all real examples of DNS hijacking, so they cannot be the "not an example" answer.

   **Remember for the exam:**
   - **DNS spoofing / cache poisoning** — fake records are put into a DNS server's cache.
   - **Pharming** — redirecting to a fake site even when the correct URL is typed.
   - Defences: **DNSSEC** (digitally signed DNS records), secure router passwords, trusted DNS resolvers, DNS over HTTPS/TLS.
   - DNS uses port **53** (UDP for queries, TCP for zone transfers).

   </blockquote>
   </details>

58. **Which of the following acts violates cyber security?** *[nipu bhai mcq 532]*  
   (a) Exploit  
   (b) Attack  
   (c) Threat  
   (d) Vulnerability

   answer: b — Attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Attack.** An attack is an actual action that breaks security, so it is the act that violates cyber security.

   **Why it is right:** The four words describe different stages of the same story:
   - A **vulnerability** is a weakness, such as an unpatched program. It is a state, not an act.
   - A **threat** is a possible danger that could use a weakness. It may or may not ever happen.
   - An **exploit** is the tool or code that can take advantage of a weakness.
   - An **attack** is the deliberate attempt by an attacker to gain unauthorized access, or to change, delete, steal or expose data.

   Only the attack is an *act* that actually violates security. A threat is only potential harm, a vulnerability is just a weakness, and an exploit is a means used inside an attack.

   **Why the other options are wrong:**
   - (a) An **exploit** is the method/code; by itself it does nothing until someone uses it in an attack.
   - (c) A **threat** is only a possibility of harm, not a completed violation.
   - (d) A **vulnerability** is a flaw that might be used, not an act.

   **Remember for the exam:**

   | Threat | Attack |
   |---|---|
   | Possible danger | Real, deliberate action |
   | Can be intentional or accidental (or natural) | Always intentional |
   | May or may not cause damage | Aims to cause damage |
   | Hard to detect | Easier to detect when it happens |

   - Sequence: vulnerability exists → threat could use it → exploit is made → attack happens → risk becomes real loss.

   </blockquote>
   </details>

59. **Which of the following actions compromise cyber security?** *[nipu bhai mcq 532]*  
   (a) Vulnerability  
   (b) Attack  
   (c) Threat  
   (d) Exploit

   answer: c — Threat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Threat.** In the standard definition, a threat is any action or event that *might compromise* security, so the book's key for this wording is "Threat".

   **Why it is right:** A *threat* is a potential danger that may lead to a security breach and harm a system or network. Definitions in textbooks say "a threat is an action or event that might compromise security". This question copies that wording ("actions compromise cyber security"), so the expected answer is threat. Note the pair of similar MCQs:
   - "Which act **violates** cyber security?" → **Attack** (the real, completed act).
   - "Which action **compromises** cyber security?" → **Threat** (the potential to compromise).

   The wording is ambiguous, because a real attack also compromises security, but exams follow this standard key.

   **Why the other options are wrong:**
   - (a) A **vulnerability** is a weakness in the system that an attacker may use; it is a flaw, not an action.
   - (b) An **attack** is the expected answer for the "violates" version of this question, not the "compromise" version.
   - (d) An **exploit** is the code or technique used to take advantage of a weakness; its effects may be unwanted, but the definition of something that compromises security is a threat.

   **Remember for the exam:**
   - Threat = **possible danger** (may compromise).
   - Attack = **actual act** (violates).
   - Vulnerability = **weakness**.
   - Exploit = **method/code** that uses a weakness.
   - Risk = **Likelihood × Impact** of a threat using a vulnerability.

   </blockquote>
   </details>

60. **Which of the following is not a type of peer-to-peer cyber-crime?** *[nipu bhai mcq 532]*  
   (a) MiTM  
   (b) Injecting Trojans to a target victim  
   (c) Credit card details leak in the deep web  
   (d) Phishing

   answer: c — Credit card details leak in the deep web  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Credit card details leak in the deep web.** A mass leak of card data is classed as a "computer-as-weapon" cybercrime, not a peer-to-peer one.

   **Why it is right:** MCQ books divide cybercrime into types based on how the computer is involved:
   - **Peer-to-peer cybercrime** — the attacker targets **individual victims** directly, one person or machine at a time. Examples: phishing, man-in-the-middle, spreading Trojans or worms to users, hacking a person's account.
   - **Computer as a weapon** — the computer is used as a tool to commit large crimes against many people or society, for example leaking or selling millions of people's credit card details on the deep web (the part of the internet not indexed by search engines; the *dark web* is a hidden part of it reached through tools like Tor), cyber-terrorism, child pornography or IP theft.

   A huge leak of many people's card data fits the second type, so it is "not peer-to-peer".

   **Why the other options are wrong (they are peer-to-peer):**
   - (a) **MiTM** — the attacker secretly sits between two individual parties.
   - (b) **Injecting Trojans** into a target victim — a direct attack on one person's machine.
   - (d) **Phishing** — tricking individual users into giving their details.

   **Remember for the exam:**
   - Other cybercrime classification: **computer as target** (hacking, DoS, malware) vs **computer as tool** (fraud, identity theft, cyberstalking).
   - **Deep web** = not indexed (e-mail inbox, bank pages); **dark web** = hidden part needing Tor, used by many criminal markets.
   - **Carding** = trading stolen credit card data.

   </blockquote>
   </details>

61. **A cyber-criminal or penetration tester uses the additional data that stores certain special instructions in the memory for activities to break the system in which of the following attacks?** *[nipu bhai mcq 532]*  
   (a) Clickjacking  
   (b) Buffer-overflow  
   (c) Phishing  
   (d) MiTM

   answer: b — Buffer-overflow  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Buffer-overflow.** In a buffer-overflow attack, the attacker sends more data than a memory buffer can hold, and the extra data carries special instructions that overwrite nearby memory.

   A *buffer* is a small block of memory that a program sets aside to hold data for a short time, for example the text a user types. If the program does not check the length of the input, extra bytes spill past the end of the buffer into the memory next to it. An attacker or a penetration tester (an ethical hacker hired to test a system) uses this on purpose. The extra bytes contain machine instructions, often called *shellcode*, and a new return address that points to them. When the function returns, the CPU jumps to the attacker's code instead of the real program. The result can be a crash or full control of the system.

   ![Program A writes past the end of its own memory block and overwrites the memory that belongs to Program B](images/computer-network-security-buffer-overflow-visualization.png)
   *Figure: A buffer overflow - writing past the buffer corrupts the neighbouring memory. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **Clickjacking** hides a real button under a fake page so the user clicks the wrong thing; it does not touch memory.
   - **Phishing** tricks a person with a fake email or message.
   - **MiTM (Man-in-the-Middle)** secretly sits between two parties and reads or changes their traffic.

   **Remember for the exam**
   - Two main kinds: **stack-based** (most common) and **heap-based** (harder, less common).
   - Classic unsafe C functions: `gets()`, `strcpy()`, `strcat()`, `sprintf()`; safer ones: `fgets()`, `strncpy()`, `snprintf()`.
   - Defences: bounds checking, stack canaries, ASLR (Address Space Layout Randomization), DEP/NX (non-executable stack).
   - The 1988 **Morris worm** spread using a buffer overflow.

   </blockquote>
   </details>

62. **Which of the following is defined as an attempt to harm damage or cause threat to a system or network?** *[nipu bhai mcq 533]*  
   (a) Digital crime  
   (b) Threats  
   (c) System hijacking  
   (d) Cyber Attack

   answer: d — Cyber Attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Cyber Attack.** A cyber attack is any deliberate attempt to harm, damage, steal from or threaten a computer system or network.

   A *cyber attack* is an action. Someone actually tries to break in, steal data, change data or stop a service. Common examples are malware, phishing, password attacks, SQL injection, denial-of-service (DoS), identity theft and email hacking. The question says "an attempt to harm, damage or cause threat", and an attempt is exactly what an attack is.

   Why the other options are wrong:
   - **Digital crime** is the wider legal idea of any crime done with computers (fraud, piracy and so on); it is not the definition of the attempt itself.
   - **Threats** are only *possible* dangers. A threat may never be carried out; an attack is a threat that someone actually tries.
   - **System hijacking** is one particular kind of attack (taking control of a system), not the general term.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Vulnerability | A weakness in a system |
   | Threat | A possible danger that could use the weakness |
   | Attack | The actual attempt to use the weakness |
   | Risk | Chance of loss = threat x vulnerability x impact |
   | Exploit | The code or method used to attack a vulnerability |

   - **Active attack** changes data or stops a service (DoS, modification); **passive attack** only watches (eavesdropping, traffic analysis).

   </blockquote>
   </details>

63. **Which of the following is a type of cyber security?** *[nipu bhai mcq 533]*  
   (a) Cloud Security  
   (b) Network Security  
   (c) Application Security  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Cloud security, network security and application security are all recognised branches of cyber security.

   *Cyber security* means protecting computers, networks, programs and data from attacks. Because modern systems have many parts, the field is split into areas, each guarding a different part:
   - **Cloud security** protects data, apps and services kept on cloud platforms such as AWS or Azure.
   - **Network security** protects the internal network and the traffic moving through it, using firewalls, IDS/IPS and VPNs.
   - **Application security** finds and fixes weaknesses inside software, such as SQL injection or cross-site scripting bugs, ideally while the software is being built.

   Since all three printed options are real types, "All of the above" is correct.

   **Remember for the exam**

   | Type | What it protects | Typical tools |
   |---|---|---|
   | Network security | The network and its traffic | Firewall, IDS/IPS, VPN |
   | Application security | Software code | Code review, WAF, testing |
   | Cloud security | Cloud data and services | IAM, encryption, shared responsibility model |
   | Endpoint security | Laptops, phones, PCs | Antivirus, EDR |
   | Information/data security | Data at rest and in transit | Encryption, backups |
   | Operational security | Processes and permissions | Access policies |

   - The three goals of security are the **CIA triad**: Confidentiality, Integrity, Availability.

   </blockquote>
   </details>

64. **Before performing any penetration test, through legal procedure, which key points listed below is not mandatory?** *[nipu bhai mcq 533]*  
   (a) Know the nature of the organization  
   (b) Characteristics of work done in the firm  
   (c) System and network  
   (d) Type of broadband company used by the firm

   answer: d — Type of broadband company used by the firm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Type of broadband company used by the firm.** Which internet provider the firm uses has no effect on the legal preparation for a penetration test.

   A *penetration test* (pen test) is an authorised, simulated attack on an organisation's systems to find weaknesses before real criminals do. Because it is attacking on purpose, it must be legal: the tester gets written permission and agrees on a clear scope first. To plan that scope, the tester must understand:
   - the **nature of the organisation** (a bank, a hospital, a factory - each has different risks and laws),
   - the **kind of work done in the firm** and what data it handles,
   - the **systems and networks** used in each department and the confidential data sent over them.

   These facts decide what may be tested and how. The name or type of the broadband company is not needed for any of this.

   Why the other options are wrong:
   - **(a), (b), (c)** are all things a tester must know before testing, so they are mandatory, not "not mandatory".

   **Remember for the exam**
   - Without written authorisation, a pen test is just illegal hacking.
   - Pen test phases: Planning/Reconnaissance -> Scanning -> Gaining access (exploitation) -> Maintaining access -> Analysis and reporting.
   - **Black box**: tester knows nothing; **white box**: tester knows everything (code, network map); **grey box**: partial knowledge.
   - A *vulnerability assessment* only lists weaknesses; a *pen test* actually tries to exploit them.

   </blockquote>
   </details>

65. **Which of them is not an example of physical data leakage?** *[nipu bhai mcq 534]*  
   (a) dumpster diving  
   (b) shoulder surfing  
   (c) printers and photocopier  
   (d) phishing

   answer: d — phishing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) phishing.** Phishing steals data online through fake messages, so it is not a *physical* way of leaking data.

   *Physical data leakage* means sensitive information escapes through physical objects or by being physically near the victim, not through the network. Examples:
   - **Dumpster diving** - searching an office's rubbish for printed papers, old notes or thrown-away drives that hold passwords or customer data.
   - **Shoulder surfing** - watching over someone's shoulder while they type a PIN or password.
   - **Printers and photocopiers** - documents left on the printer tray, and the internal hard disks of copiers that keep copies of scanned pages.

   All three need the attacker (or the data) to be physically present.

   Why phishing is different:
   - **Phishing** sends fake emails, SMS or websites that pretend to be a trusted company, so the user types in a password or card number. It is an online social-engineering attack, done from far away.

   **Remember for the exam**
   - **Tailgating / piggybacking** - following an employee through a locked door. This is also physical.
   - **Vishing** = voice phishing (phone call), **smishing** = SMS phishing, **spear phishing** = targeted at one person, **whaling** = targeted at a senior executive.
   - Defences against physical leakage: shred papers, wipe or destroy old drives, use privacy screens, clean-desk policy, lock printers and server rooms.

   </blockquote>
   </details>

66. **Which of the following is not an advantage of cyber security?** *[nipu bhai mcq 527]*  
   (a) Makes the system slower  
   (b) Minimizes computer freezing and crashes  
   (c) Gives privacy to users  
   (d) Protects system against viruses

   answer: a — Makes the system slower  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Makes the system slower.** Slowing the system down is a *disadvantage* of cyber security tools, not an advantage.

   Security software such as antivirus programs and firewalls keeps checking files and network traffic. This checking uses CPU time and memory, so the computer can feel slower. That is a cost we accept for safety; nobody counts it as a benefit.

   The other three options are real benefits:
   - **Minimizes computer freezing and crashes** - malware often makes a system hang; removing it keeps the system stable.
   - **Gives privacy to users** - personal data, passwords and messages are protected from theft.
   - **Protects the system against viruses** - also worms, ransomware, spyware and other malware.

   **Remember for the exam**

   | Advantages | Disadvantages |
   |---|---|
   | Protects data and networks from unauthorised access | Can make the system slower |
   | Protects against viruses, worms, spyware | Firewalls are hard to configure correctly |
   | Better privacy and user confidence | Wrong firewall rules can block legitimate users |
   | Faster recovery after a breach | Software must be updated constantly |
   | Fewer crashes and freezes | Costly for small users |

   </blockquote>
   </details>

67. **Which of the following is the hacking approach where cyber-criminals design fake websites or pages for tricking or gaining additional traffic?** *[nipu bhai mcq 532]*  
   (a) Pharming  
   (b) Website-Duplication  
   (c) Mimicking  
   (d) Spamming

   answer: a — Pharming  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Pharming.** Pharming sends users to a fake website that looks like the real one, so the attacker can steal their logins or gain traffic.

   The word *pharming* comes from "phishing" + "farming". In pharming, the attacker does not need the victim to click a bad link. Instead, the attacker changes how the domain name is turned into an IP address. This is done by:
   - **DNS cache poisoning** - putting a false record into a DNS server, so `bank.com` points to the attacker's server;
   - editing the **hosts file** on the victim's computer with malware;
   - taking over the home **router** and changing its DNS settings.

   The user types the correct address, but still lands on the fake page and gives away passwords or card numbers.

   Why the other options are wrong:
   - **Website-Duplication** and **Mimicking** are not standard names of attacks.
   - **Spamming** is sending large amounts of unwanted email; it does not build fake websites.

   **Remember for the exam**

   | | Phishing | Pharming |
   |---|---|---|
   | Medium | Fake email, SMS, message | Poisoned DNS / hosts file |
   | User action needed? | Yes, must click a link | No, just types the real URL |
   | Scale | One victim at a time | Many users at once |
   | Detection | Easier (strange link) | Harder (address bar looks normal) |

   - Defences against pharming: DNSSEC, HTTPS with valid certificates, keeping routers and OS updated.

   </blockquote>
   </details>

68. **Which of the following do Cyber attackers commonly target for fetching IP addresses of a target or victim user?** *[nipu bhai mcq 532]*  
   (a) ip tracker  
   (b) emails  
   (c) websites  
   (d) web pages

   answer: c — websites  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) websites.** Attackers commonly use websites to collect the IP addresses of people who visit them.

   Every time your browser opens a web page, it connects to the web server, and the server automatically sees your *IP address* (the number that identifies your device on the internet). So an attacker can build a fake or low-value website, or plant a script (for example in JavaScript or Perl) on a site they control, and quietly log the IP address and browser details of every visitor. This is part of *enumeration* - collecting details about a target (IP address, open ports, user names, services) before launching the real attack.

   Why the other options are wrong:
   - **ip tracker** is a tool the attacker uses, not the target they aim at.
   - **emails** can also leak an IP address through the message headers ("show original"), but the standard answer for "commonly target" is websites.
   - **web pages** are just parts of a website; the standard source (Sanfoundry cyber security MCQ) lists "websites".

   **Remember for the exam**
   - **Footprinting / reconnaissance** = gathering information about a target; **enumeration** = pulling out specific details such as user names, shares and services.
   - **Passive** reconnaissance does not touch the target (WHOIS, Google search); **active** reconnaissance sends packets to it (ping, port scan).
   - Common tools: `nmap` (port scanning), `whois`, `nslookup`, `traceroute`.

   </blockquote>
   </details>

69. **When there is an excessive amount of data flow, which the system cannot handle, ______ attack takes place.** *[nipu bhai mcq 512]*  
   (a) Database crash attack  
   (b) DoS (Denial of Service) attack  
   (c) Data overflow Attack  
   (d) Buffer Overflow attack

   answer: d — Buffer Overflow attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Buffer Overflow attack.** When more data arrives in a buffer than it can hold, the extra data overflows into the memory next to it - this is a buffer overflow attack.

   A *buffer* is a fixed-size area of memory that stores data for a short time. If a program copies input into it without checking the length, the extra bytes overwrite neighbouring memory. This can:
   - crash the application or the whole system, and
   - give the attacker a way in, because the overwritten memory can hold the attacker's own code and a fake return address.

   The question's phrase "excessive amount of data ... which the system cannot handle" is the textbook description used for buffer overflow in this MCQ set.

   Why the other options are wrong:
   - **Database crash attack** and **Data overflow attack** are not standard attack names.
   - **DoS (Denial of Service)** floods a service with too many *requests* so real users cannot use it. The wording is close, but the standard key for this question is buffer overflow, because the data overflows a memory buffer.

   **Remember for the exam**

   | Attack | What overflows / is exhausted | Main result |
   |---|---|---|
   | Buffer overflow | A memory buffer | Crash or code execution |
   | DoS | Server bandwidth, CPU or connections (one source) | Service unavailable |
   | DDoS | Same, from many machines (botnet) | Service unavailable |
   | SYN flood | Half-open TCP connection table | New connections refused |

   - Safe C coding: use `fgets()` instead of `gets()`, `strncpy()` instead of `strcpy()`.

   </blockquote>
   </details>

70. **Which of this is an example of physical hacking?** *[nipu bhai mcq 513]*  
   (a) Remote Unauthorised access  
   (b) Inserting malware loaded USB to a system  
   (c) SQL Injection on SQL vulnerable site  
   (d) DDoS (Distributed Denial of Service) attack

   answer: b — Inserting malware loaded USB to a system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Inserting malware loaded USB to a system.** Physical hacking needs the attacker to be physically present with the device, and plugging in an infected USB drive is exactly that.

   *Physical hacking* means breaking security by getting physical access - entering a server room, sitting at an employee's desk, or touching the hardware. In this example, the attacker first gets into the office (breaking physical security), then plugs a pen drive loaded with malware into an employee's PC. The malware runs automatically and gives the attacker control. Because the entry point was a person physically touching the computer, it is physical hacking.

   Why the other options are wrong:
   - **Remote unauthorised access** is done over the network from far away.
   - **SQL injection** sends malicious SQL text through a web form or URL - it is done online.
   - **DDoS** floods a server with traffic from many infected machines over the internet.

   **Remember for the exam**
   - Other physical attacks: **tailgating** (following someone through a secured door), **dumpster diving**, **shoulder surfing**, stealing laptops or hard disks, plugging in a **keylogger** device.
   - **USB drop attack (baiting)**: leaving infected pen drives in a car park hoping someone plugs one in - it mixes physical access with social engineering.
   - Defences: locked server rooms, ID cards, CCTV, disabling USB autorun, endpoint protection.

   </blockquote>
   </details>

71. **The primary objective of a Denial-of-Service attack is to:** *[nipu bhai mcq 514]*  
   (a) Steal encrypted passwords  
   (b) Make a service unavailable to legitimate users  
   (c) Modify database records  
   (d) Guess user passwords

   answer: b — Make a service unavailable to legitimate users  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Make a service unavailable to legitimate users.** A Denial-of-Service (DoS) attack tries to stop real users from using a service, by using up its bandwidth, connections, memory or CPU.

   In a *DoS attack*, the attacker sends far more traffic or requests than the target can handle, or sends specially crafted packets that crash it. The server becomes so busy that genuine users get very slow replies or none at all. The attack hits **availability**, the "A" of the CIA triad. It does not normally steal, read or change data.

   Why the other options are wrong:
   - **Steal encrypted passwords** - that is a data-theft goal (e.g. password sniffing or database breach), which hits confidentiality.
   - **Modify database records** - that hits integrity, as in SQL injection.
   - **Guess user passwords** - that is a brute-force or dictionary attack.

   **Remember for the exam**
   - **DoS** = one attacking machine; **DDoS** (Distributed DoS) = many compromised machines (a *botnet*) at once - harder to block.
   - Types: **volumetric** (UDP/ICMP flood - eats bandwidth), **protocol** (SYN flood, Ping of Death, Smurf), **application layer** (HTTP flood, Slowloris).
   - **Smurf attack** uses ICMP echo requests sent to a broadcast address with a spoofed source IP.
   - Defences: rate limiting, firewalls/IPS, traffic scrubbing services, CDNs.

   </blockquote>
   </details>

72. **Consider the following:** *[nipu bhai mcq 514]*  
   A server receives an enormous number of requests.
   Legitimate users cannot access the service.
   The attack originates from many compromised machines.
   The attack is most likely:

   (a) Phishing  
   (b) DDoS  
   (c) SQL Injection  
   (d) Brute Force

   answer: b — DDoS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DDoS.** A huge number of requests that come from many compromised machines and lock real users out is a Distributed Denial-of-Service attack.

   Each clue points to DDoS:
   - "enormous number of requests" - the attack works by flooding;
   - "legitimate users cannot access the service" - the goal is to destroy availability;
   - "many compromised machines" - the word *distributed*. These hacked computers or IoT devices are called *bots* or *zombies*, and together they form a *botnet* controlled by the attacker.

   ![Five compromised bots send traffic to one target server, which is overwhelmed, so normal users A and B are blocked](images/computer-network-security-ddos-botnet-attack.webp)
   *Figure: A DDoS attack - many bots flood one server and real users are blocked.*

   Why the other options are wrong:
   - **Phishing** tricks people into giving away information; it does not flood servers.
   - **SQL Injection** puts malicious SQL code into input fields to read or change a database.
   - **Brute force** keeps guessing passwords; it targets one account, not the whole service's capacity.

   **Remember for the exam**

   | | DoS | DDoS |
   |---|---|---|
   | Sources | One machine | Many machines (botnet) |
   | Speed | Slower | Faster, larger |
   | Blocking | Easy - block one IP | Hard - thousands of IPs |
   | Tracing | Easier | Harder |

   - Famous example: the **Mirai** botnet (2016) used hacked IoT cameras and routers.

   </blockquote>
   </details>

73. **An attacker repeatedly tries different password combinations until the correct password is found. This is:** *[nipu bhai mcq 514]*  
   (a) Phishing  
   (b) Brute-force attack  
   (c) DNS spoofing  
   (d) SQL injection

   answer: b — Brute-force attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Brute-force attack.** Trying one password after another until the right one is found is called a brute-force attack.

   In a *brute-force attack*, the attacker (usually with a program) tries every possible combination - `aaaa`, `aaab`, `aaac` ... - until one works. It always succeeds in the end, but a long and complex password can take years, because the number of combinations grows very fast with length.

   Why the other options are wrong:
   - **Phishing** does not guess; it tricks the user into *giving* the password through a fake message or website.
   - **DNS spoofing** gives a false IP address for a domain name, sending users to the wrong server.
   - **SQL injection** inserts SQL code into an input field to read or change a database.

   **Remember for the exam**

   | Attack | How it works |
   |---|---|
   | Brute force | Tries every possible combination |
   | Dictionary attack | Tries words from a list of common passwords |
   | Credential stuffing | Reuses username/password pairs leaked from another site |
   | Password spraying | Tries one common password against many accounts |
   | Rainbow table | Looks up pre-computed hashes (stopped by salting) |

   - Defences: long passwords, account lockout after a few failed tries, CAPTCHA, multi-factor authentication (MFA), salted slow hashing (bcrypt, Argon2).

   </blockquote>
   </details>

74. **Match the following:** *[nipu bhai mcq 514]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) P-2, Q-3, R-1, S-4.** Each attack matches the one feature that defines it.

   Match them one by one:
   - **P. Phishing -> 2. Deceptive communication.** The attacker sends a fake email, SMS or website pretending to be a trusted body, to trick the victim into giving away data.
   - **Q. SQL Injection -> 3. Malicious database input.** The attacker types SQL code (for example `' OR '1'='1`) into a form field, so the database runs it and leaks or changes data.
   - **R. Brute Force -> 1. Repeated password guessing.** A program tries combination after combination until the password works.
   - **S. DDoS -> 4. Service unavailability.** Many compromised machines flood a server so real users cannot reach it.

   So the combination is P-2, Q-3, R-1, S-4.

   Why the other options are wrong:
   - **(b)** pairs Phishing with database input and DDoS with password guessing - both wrong.
   - **(c)** pairs Phishing with password guessing and Brute Force with deceptive communication.
   - **(d)** pairs Phishing with service unavailability and SQL injection with password guessing.

   **Remember for the exam**

   | Attack | Security goal it breaks | Main defence |
   |---|---|---|
   | Phishing | Confidentiality | User awareness, email filters, MFA |
   | SQL injection | Confidentiality / Integrity | Parameterised queries (prepared statements) |
   | Brute force | Confidentiality | Account lockout, strong passwords, MFA |
   | DDoS | Availability | Rate limiting, scrubbing, CDN |

   </blockquote>
   </details>

75. **Which of the following is a type of cyber attack?** *[nipu bhai mcq 533]*  
   (a) Phishing  
   (b) SQL Injections  
   (c) Password Attack  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Phishing, SQL injection and password attacks are all common types of cyber attack.

   A *cyber attack* is any attempt to steal, change, damage or block access to a computer system or its data. All three options are standard examples:
   - **Phishing** - the attacker sends many fraudulent emails or messages that look genuine, so victims click a bad link or hand over passwords.
   - **SQL Injection** - the attacker adds malicious SQL code to an input field or URL, so the database server reveals or changes protected data.
   - **Password attack** - the attacker gets passwords by guessing (brute force, dictionary attack), stealing them (keylogger, sniffing) or cracking stolen hashes.

   Since every printed option is a real attack, the answer is "All of the above".

   **Remember for the exam**
   - Other common attacks: **malware** (virus, worm, trojan, ransomware, spyware), **DoS/DDoS**, **Man-in-the-Middle (MITM)**, **cross-site scripting (XSS)**, **zero-day exploit**, **DNS spoofing**, **session hijacking**.
   - **Virus** needs a host file and a user action to spread; **worm** spreads by itself across a network; **trojan** pretends to be useful software.
   - **Ransomware** encrypts the victim's files and demands payment for the key (e.g. WannaCry, 2017).

   </blockquote>
   </details>

76. **Which of the following is an example of social engineering attack?** *[nipu bhai mcq 534]*  
   (a) SQL Injection  
   (b) Phishing email  
   (c) Denial of Service (DoS)  
   (d) Man-in-the-middle

   answer: b — Phishing email  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Phishing email.** A phishing email tricks a person, not a machine, into giving away secret information - that is what social engineering means.

   *Social engineering* is the art of manipulating people so they break normal security rules - for example, revealing a password, clicking a link or opening an attachment. It attacks human trust, curiosity, fear or urgency rather than a software bug. A phishing email pretends to come from a bank, a boss or a delivery company ("Your account will be blocked - log in here") and leads the victim to a fake login page.

   Why the other options are wrong:
   - **SQL Injection** attacks the web application's database code, not a person.
   - **Denial of Service (DoS)** floods a server with traffic; no human is tricked.
   - **Man-in-the-middle** secretly intercepts network traffic between two parties; it is a technical network attack.

   **Remember for the exam**

   | Social engineering type | Method |
   |---|---|
   | Phishing | Fake emails to many people |
   | Spear phishing | Phishing aimed at one specific person |
   | Whaling | Spear phishing aimed at a top executive |
   | Vishing / Smishing | Phishing by voice call / SMS |
   | Pretexting | Inventing a believable story to get data |
   | Baiting | Leaving an infected USB drive or a free download |
   | Tailgating | Following someone through a locked door |
   | Quid pro quo | Offering a favour (e.g. "IT support") in return for access |

   - Best defence: user awareness training.

   </blockquote>
   </details>

77. **Compromising a user's session for exploiting the user's data and do malicious activities or misuse user's credentials is called ______** *[nipu bhai mcq 513]*  
   (a) Session Hijacking  
   (b) Session Fixation  
   (c) Cookie stuffing  
   (d) Session Spying

   answer: a — Session Hijacking  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Session Hijacking.** Taking over a logged-in user's session to misuse their data or credentials is called session hijacking.

   A *session* starts when you log in to a website (for example, internet banking) and ends when you log out. To remember you between pages, the server gives your browser a secret *session ID*, usually stored in a *cookie*. Whoever presents that session ID is treated as you. In session hijacking, the attacker steals the session ID - by sniffing unencrypted Wi-Fi traffic, by cross-site scripting (XSS) that reads the cookie, or by a man-in-the-middle position - and then sends requests with it. The server thinks the attacker is the real user. It is also called *cookie hijacking* or *cookie side-jacking*.

   ![The victim and the attacker both send the same session ID to the web server, so the server accepts the attacker as the victim](images/computer-network-security-session-hijacking-stolen-session-id.png)
   *Figure: Session hijacking - the attacker reuses the victim's stolen session ID. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **Session Fixation** is a related trick where the attacker *sets* a known session ID before the victim logs in; it is a way to hijack, not the general name.
   - **Cookie stuffing** is an affiliate-marketing fraud that drops unwanted cookies to steal commission.
   - **Session Spying** is not a standard attack name.

   **Remember for the exam**
   - Defences: HTTPS everywhere (plus HSTS), `Secure` and `HttpOnly` cookie flags, long random session IDs, a new session ID after login, session timeouts, MFA.
   - TCP session hijacking works by predicting TCP sequence numbers.

   </blockquote>
   </details>

78. **An attacker scans large numbers of websites looking for a common vulnerable CMS plugin rather than selecting one particular organization. This is best described as:** *[nipu bhai mcq 514]*  
   (a) Targeted attack  
   (b) Non-targeted website attack  
   (c) Insider attack  
   (d) Physical attack

   answer: b — Non-targeted website attack  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Non-targeted website attack.** The attacker is not after one chosen victim; they scan many websites and attack whichever ones have the same weak plugin.

   A *CMS* (Content Management System) is software such as WordPress or Joomla used to build websites, and *plugins* add extra features to it. When a security hole is found in a popular plugin, attackers run automated bots that scan thousands of sites looking for that plugin. Any site that has not updated is attacked. The victim is chosen by the weakness, not by who owns the site - that is what *non-targeted* (opportunistic) means.

   Why the other options are wrong:
   - **Targeted attack** - the attacker first chooses one specific organisation and then studies it to find a way in (e.g. an APT, Advanced Persistent Threat).
   - **Insider attack** - done by someone inside the organisation, such as an employee with legitimate access.
   - **Physical attack** - needs physical access to hardware or buildings.

   **Remember for the exam**

   | | Non-targeted | Targeted |
   |---|---|---|
   | Victim chosen by | The common weakness | The attacker's goal (a specific firm) |
   | Method | Automated mass scanning | Research, spear phishing, custom tools |
   | Examples | Mass plugin exploits, worms, ransomware spray | APT, spear phishing, whaling |

   - Best defence against non-targeted attacks: patch and update CMS core and plugins quickly; remove unused plugins.

   </blockquote>
   </details>

79. **Which of the following security controls is specifically designed to limit the number of login attempts from a single source within a given time window, so as to defend against brute-force and credential-stuffing attacks?** *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*  
   (a) DMZ (Demilitarized Zone)  
   (b) Rate Limiting  
   (c) RTGS  
   (d) BEFTN

   answer: b — Rate Limiting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Rate Limiting.** Rate limiting caps how many requests (here, login attempts) a single IP address, account or client is allowed to make within a set time window - for example, "at most 5 login attempts per minute per account."

   This directly blocks two related attacks:
   - **Brute Force Attack** - the attacker's script tries thousands of password guesses against one account very quickly. Rate limiting slows this to a crawl, making it impractical.
   - **Credential Stuffing** - the attacker reuses username/password pairs leaked from other websites and tries them against many accounts at once. Rate limiting (plus per-IP and per-account thresholds) stops the automated script from cycling through large lists quickly.

   Why the other options are wrong:
   - **DMZ (Demilitarized Zone)** - a network segment that isolates public-facing servers from the internal network; it controls *where* traffic can reach, not *how many* login attempts are allowed.
   - **RTGS (Real-Time Gross Settlement)** - a payment settlement mechanism for high-value interbank transfers, unrelated to login security.
   - **BEFTN (Bangladesh Electronic Funds Transfer Network)** - a batch-based electronic funds transfer network, also unrelated to login security.

   **Remember for the exam**

   | Control | What it limits |
   |---|---|
   | Rate Limiting | Number of requests/login attempts per time window |
   | WAF (Web Application Firewall) | Malicious request patterns (SQLi, XSS payloads, bot signatures) |
   | MFA/OTP | Access even after a correct password is supplied |
   | DMZ | Network reachability of public-facing servers |

   - In practice, banks combine Rate Limiting + WAF + MFA as layered "defense in depth" against brute force and credential stuffing, rather than relying on any single control.

   </blockquote>
   </details>

80. **In December 2026, when several Bangladeshi banks (including Sonali Bank) received cybersecurity threat alerts, they suspended internet-facing digital channels (e-Wallet, BEFTN, QR banking) as a precaution. Which core system remained operational throughout?** *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*  
   (a) Core Banking System (CBS) and ATMs  
   (b) Internet banking portal  
   (c) NPSB gateway  
   (d) Mobile banking app

   answer: a — Core Banking System (CBS) and ATMs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Core Banking System (CBS) and ATMs.** During the December 2026 cyberattack alerts, Sonali Bank suspended internet-facing channels (Sonali e-Wallet, BEFTN, e-challan, QR code banking) while its Core Banking System and ATM network kept running.

   The reasoning follows the layered security-architecture idea: the CBS is the bank's central database and ledger system, run on an internal, segmented network that is not directly reachable from the public internet. Internet banking, mobile apps, e-Wallet and similar channels are "application layer" services exposed to the public internet, so they carry the highest exposure to attacks such as brute force, credential stuffing, DDoS and SQL injection. When a threat alert is received but the exact point of compromise is unconfirmed, the safest precaution is to cut off the externally-reachable channels first, since that removes the attacker's easiest entry point, while the core ledger - protected behind firewalls/DMZ - continues to serve customers through branches and ATMs.

   Why the other options are wrong:
   - **Internet banking portal** and **Mobile banking app** - these are exactly the internet-facing channels that get suspended first, not kept running.
   - **NPSB gateway** - the National Payment Switch Bangladesh is the interbank card/ATM switch; it is a separate, event-specific concern (unauthorized transactions through NPSB were in fact reported at another bank during the same period) rather than the system banks keep running by design during a threat alert.

   **Remember for the exam**

   | Layer | Example systems | Typical action during a threat alert |
   |---|---|---|
   | Core / internal | CBS, ATM network | Kept running (segmented, low external exposure) |
   | Application / internet-facing | Internet banking, mobile app, e-Wallet, QR banking | Suspended as a precaution |

   </blockquote>
   </details>

## Cryptography (70)

1. **Which one is a symmetric-key algorithm?** *[nipu bhai mcq clouditorg exam]*  
   (a) RSA  
   (b) ECC  
   (c) DSA  
   (d) AES

   answer: d — AES  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) AES.** AES uses the same secret key to encrypt and to decrypt, so it is a symmetric-key algorithm.

   In *symmetric-key encryption*, sender and receiver share one secret key. The sender locks (encrypts) the message with it and the receiver unlocks (decrypts) with the same key. AES (Advanced Encryption Standard) is a block cipher that works on 128-bit blocks with key sizes of 128, 192 or 256 bits. It is fast, so it is used to encrypt large amounts of data - Wi-Fi (WPA2/WPA3), disk encryption, and the bulk data in HTTPS.

   Why the other options are wrong:
   - **RSA** - asymmetric: uses a public key and a private key.
   - **ECC (Elliptic Curve Cryptography)** - asymmetric, based on elliptic curves; gives strong security with short keys.
   - **DSA (Digital Signature Algorithm)** - asymmetric, used only for digital signatures.

   **Remember for the exam**

   | Symmetric (one shared key) | Asymmetric (public + private key) | Hash (no key, one-way) |
   |---|---|---|
   | AES, DES, 3DES, Blowfish, Twofish, RC4, RC5, IDEA | RSA, ECC, DSA, Diffie-Hellman, ElGamal | MD5, SHA-1, SHA-256, SHA-3 |

   - Symmetric is fast but has the key-distribution problem; asymmetric is slow but solves it.
   - For *n* users: symmetric needs $n(n-1)/2$ keys; asymmetric needs $2n$ keys.
   - DES: 56-bit key, 64-bit block, 16 rounds. AES rounds: 10 / 12 / 14 for 128 / 192 / 256-bit keys.

   </blockquote>
   </details>

2. **Which one is an asymmetric (public-key) algorithm?** *[nipu bhai mcq clouditorg exam]*  
   (a) AES  
   (b) DES  
   (c) RSA  
   (d) RC4

   answer: c — RSA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) RSA.** RSA uses a pair of keys - a public key to encrypt and a matching private key to decrypt - so it is an asymmetric (public-key) algorithm.

   In *asymmetric* or *public-key* cryptography, each user has two mathematically linked keys. The **public key** can be given to anyone; the **private key** is kept secret. Data locked with one key can be unlocked only with the other. RSA (named after Rivest, Shamir and Adleman, 1977) builds its keys from two large prime numbers. Its security rests on the fact that factoring a very large number into its primes is extremely hard.

   Why the other options are wrong:
   - **AES** - symmetric block cipher; one shared key.
   - **DES** - older symmetric block cipher with a 56-bit key; now considered weak.
   - **RC4** - symmetric *stream* cipher, once used in WEP and SSL; now broken.

   **Remember for the exam**
   - Asymmetric algorithms: RSA, ECC, DSA, Diffie-Hellman, ElGamal.
   - To send a secret: encrypt with the **receiver's public key**; only the receiver's private key can decrypt.
   - To sign: sign with the **sender's private key**; anyone verifies with the sender's public key.
   - Typical RSA key: 2048 bits or more; a 256-bit ECC key gives similar strength to 3072-bit RSA.
   - Real systems (TLS/HTTPS) are *hybrid*: asymmetric to exchange a session key, then symmetric (AES) for the data.

   </blockquote>
   </details>

3. **Which one is a hashing algorithm?** *[nipu bhai mcq clouditorg exam]*  
   (a) AES  
   (b) SHA-256  
   (c) RSA  
   (d) DES

   answer: b — SHA-256  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SHA-256.** SHA-256 is a hash function: it turns any input into a fixed 256-bit value and cannot be reversed.

   A *hash function* takes data of any size and produces a short, fixed-size output called a *hash* or *message digest*. It is **one-way** - you cannot get the original data back from the hash, so it is not used for encryption and decryption. A tiny change in the input gives a completely different hash. SHA-256 belongs to the SHA-2 family designed by the NSA and always gives a 256-bit (64 hexadecimal character) output.

   Why the other options are wrong:
   - **AES** - symmetric encryption; data can be decrypted with the key.
   - **RSA** - asymmetric encryption; data can be decrypted with the private key.
   - **DES** - old symmetric encryption algorithm.

   **Remember for the exam**

   | Hash | Output size | Status |
   |---|---|---|
   | MD5 | 128 bits | Broken (collisions found) |
   | SHA-1 | 160 bits | Broken (collision shown in 2017) |
   | SHA-256 (SHA-2) | 256 bits | Secure, used in Bitcoin, TLS |
   | SHA-512 (SHA-2) | 512 bits | Secure |
   | SHA-3 | 224-512 bits | Newest standard (Keccak) |

   - Good hash properties: one-way (pre-image resistant), second pre-image resistant, collision resistant, avalanche effect.
   - Uses: password storage, file integrity checks, digital signatures, blockchain.

   </blockquote>
   </details>

4. **Which of the following is mainly used to check the integrity of a file?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) A VPN  
   (b) A firewall  
   (c) A proxy server  
   (d) A hash function (e.g. SHA-256)

   answer: d — A hash function (e.g. SHA-256)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A hash function (e.g. SHA-256).** A hash acts like a fingerprint of a file: if even one bit of the file changes, its hash changes completely, so comparing hashes shows whether the file was altered.

   *Integrity* means data has not been changed, by accident or on purpose. To check it, you compute the file's hash (for example with SHA-256) and compare it with the hash published by the original source. If the two values are equal, the file is intact. If they differ, the file was corrupted or tampered with. This is why download pages often show a "SHA-256 checksum" next to the file.

   Why the other options are wrong:
   - **A VPN** creates an encrypted tunnel over the internet; it protects data in transit but does not check a file.
   - **A firewall** allows or blocks network traffic according to rules.
   - **A proxy server** forwards requests on behalf of a client, for caching, filtering or hiding the client's IP.

   **Remember for the exam**

   | Security goal | Main tool |
   |---|---|
   | Confidentiality | Encryption (AES, RSA) |
   | Integrity | Hash (SHA-256), MAC/HMAC |
   | Authentication + integrity | HMAC, digital signature |
   | Non-repudiation | Digital signature |
   | Availability | Backups, redundancy, DDoS protection |

   - A plain hash can be recomputed by an attacker who changes the file; an **HMAC** (hash + secret key) or a **digital signature** also proves who made it.
   - A simple **checksum/CRC** detects accidental errors but not deliberate tampering.

   </blockquote>
   </details>

5. **Which of the following is NOT provided by a digital signature alone?** *[nipu bhai mcq clouditorg exam]*  
   (a) Confidentiality  
   (b) Non-repudiation  
   (c) Authentication  
   (d) Integrity

   answer: a — Confidentiality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Confidentiality.** A digital signature proves who sent a message and that it was not changed, but it does not hide the message, so it gives no confidentiality.

   To sign, the sender hashes the message and encrypts only that hash with the sender's **private key**. The message itself travels as normal readable text alongside the signature. Anyone can read it. The receiver uses the sender's **public key** to check the signature. So a signature gives:
   - **Authentication** - only the owner of the private key could have made it;
   - **Integrity** - if the message is changed, the hash will not match;
   - **Non-repudiation** - the sender cannot later deny signing it.

   *Confidentiality* (keeping the content secret) needs encryption, for example encrypting the message with the receiver's public key or with AES.

   Why the other options are wrong:
   - **(b) Non-repudiation, (c) Authentication, (d) Integrity** are exactly the three services a digital signature does provide.

   **Remember for the exam**

   | Tool | Confidentiality | Integrity | Authentication | Non-repudiation |
   |---|---|---|---|---|
   | Encryption | Yes | No | No | No |
   | Hash | No | Yes | No | No |
   | MAC / HMAC | No | Yes | Yes | No (shared key) |
   | Digital signature | No | Yes | Yes | Yes |

   - To get all four: sign with your private key, then encrypt with the receiver's public key.
   - Signature algorithms: RSA, DSA, ECDSA.

   </blockquote>
   </details>

6. **Diffie-Hellman key exchange is vulnerable to a MITM attack unless:** *[nipu bhai mcq clouditorg exam]*  
   (a) The hash is removed  
   (b) It is used over HTTP  
   (c) Authentication is added  
   (d) The key is made shorter

   answer: c — Authentication is added  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Authentication is added.** Plain Diffie-Hellman never checks *who* is on the other end, so an attacker in the middle can run a separate key exchange with each side; adding authentication stops this.

   *Diffie-Hellman (DH)* lets two people agree on a shared secret key over an open network without ever sending the key. Each side sends a public value, and each combines the other's public value with its own secret to reach the same key. But nothing in the basic protocol proves identity. So in a *man-in-the-middle (MITM)* attack, Mallory sits between Alice and Bob, swaps their public values with her own, and ends up with one key shared with Alice and another shared with Bob. She can then decrypt, read, re-encrypt and forward every message, and neither side notices.

   The fix is to **authenticate** the exchanged values - for example, each side signs its DH value with a digital signature backed by a certificate (as TLS does), or uses pre-shared keys.

   Why the other options are wrong:
   - **(a) Removing the hash** weakens security; it adds nothing against MITM.
   - **(b) Using it over HTTP** - HTTP gives no encryption or authentication at all.
   - **(d) A shorter key** only makes the discrete-log problem easier to break.

   **Remember for the exam**
   - DH is a **key exchange (key agreement)** algorithm - it does not encrypt messages or sign them.
   - Its security rests on the **discrete logarithm problem**.
   - Strong against passive eavesdropping, weak against active MITM without authentication.
   - **Station-to-Station (STS)** protocol and authenticated TLS handshakes add signatures to DH.
   - **ECDH** = Diffie-Hellman on elliptic curves; **DHE/ECDHE** (ephemeral) give *perfect forward secrecy*.

   </blockquote>
   </details>

7. **Which technique makes pre-computed rainbow table attacks on stored password hashes fail?** *[nipu bhai mcq clouditorg exam]*  
   (a) Using a larger monitor  
   (b) Using a proxy  
   (c) Clearing the cookies  
   (d) Adding a random salt before hashing

   answer: d — Adding a random salt before hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Adding a random salt before hashing.** A unique random salt changes every password's hash, so a pre-computed table of hashes no longer matches anything.

   Systems store passwords as hashes, not plain text. A *rainbow table* is a huge, pre-calculated table that maps hashes back to common passwords, so an attacker who steals the hash file can just look the hashes up instead of guessing. A *salt* is a random value, different for each user, that is added to the password before hashing:

   `stored hash = hash(salt + password)`

   The salt is stored next to the hash; it does not need to be secret. Because the attacker's table was built without these salts, it is useless. They would need a new table for every single salt value, which is far too costly. Salting also means two users with the same password get different hashes.

   Why the other options are wrong:
   - **(a) A larger monitor**, **(b) a proxy** and **(c) clearing cookies** have nothing to do with how password hashes are stored.

   **Remember for the exam**
   - **Pepper** = a secret value added to all passwords and kept outside the database.
   - **Key stretching** - hashing many times to slow each guess; password-hashing algorithms: **bcrypt, scrypt, PBKDF2, Argon2** (winner of the Password Hashing Competition, 2015).
   - Fast hashes such as MD5 or plain SHA-256 alone are a poor choice for passwords.
   - Rainbow tables trade storage space for cracking time compared with brute force.

   </blockquote>
   </details>

8. **A digital signature is created with the ____ and verified with the ____.** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) shared key, shared key  
   (b) sender's private key, sender's public key  
   (c) receiver's public key, receiver's private key  
   (d) sender's public key, sender's private key

   answer: b — sender's private key, sender's public key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) sender's private key, sender's public key.** Only the sender has the private key, so only the sender can sign; everyone has the sender's public key, so anyone can verify.

   How a *digital signature* works:
   - The sender runs the message through a hash function to get a short *message digest*.
   - The sender encrypts that digest with the **sender's private key**. The result is the signature, sent along with the message.
   - The receiver decrypts the signature with the **sender's public key** to get the digest back.
   - The receiver hashes the received message again. If both digests match, the message is genuine and unchanged.

   ![Sender hashes the message, encrypts the digest with the private key and sends message plus signature; receiver decrypts the signature with the public key, re-hashes and compares the digests](images/computer-network-security-digital-signature-working.webp)
   *Figure: Working of a digital signature. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) shared key, shared key** - that is a MAC (symmetric); it cannot give non-repudiation because both sides hold the key.
   - **(c) receiver's public key, receiver's private key** - this pair is used for *encryption* (confidentiality), not signing.
   - **(d) sender's public key, sender's private key** - backwards; anyone could "sign" with a public key.

   **Remember for the exam**

   | Goal | Encrypt / sign with | Decrypt / verify with |
   |---|---|---|
   | Confidentiality | Receiver's public key | Receiver's private key |
   | Digital signature | Sender's private key | Sender's public key |

   - A **digital certificate** (X.509), issued by a *Certificate Authority (CA)*, binds a public key to its owner.
   - Signature gives authentication, integrity and non-repudiation - not confidentiality.

   </blockquote>
   </details>

9. **RSA with p = 5, q = 11, e = 3 (so d = 27). Encrypting m = 4 gives the ciphertext** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 64  
   (b) 9  
   (c) 12  
   (d) 27

   answer: b — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 9.** RSA encryption is $C = M^e \bmod n$, and $4^3 \bmod 55 = 9$.

   Work it out step by step.

   Step 1: Find $n$.
   $n = p \times q = 5 \times 11 = 55$

   Step 2: Find $\phi(n)$ (Euler's totient).
   $\phi(n) = (p-1)(q-1) = 4 \times 10 = 40$

   Step 3: Check the keys. $e = 3$ has no common factor with 40, so it is valid. For $d = 27$: $3 \times 27 = 81$, and $81 \bmod 40 = 1$, so $d$ is correct.

   Step 4: Encrypt $M = 4$ with the public key $(e, n) = (3, 55)$.
   $C = 4^3 \bmod 55 = 64 \bmod 55 = 9$

   Step 5 (check by decrypting): $M = 9^{27} \bmod 55$.
   - $9^2 = 81 \equiv 26$, $9^4 \equiv 26^2 = 676 \equiv 16$, $9^8 \equiv 256 \equiv 36$, $9^{16} \equiv 1296 \equiv 31$ (all mod 55).
   - $9^{27} = 9^{16} \cdot 9^8 \cdot 9^2 \cdot 9 \equiv 31 \cdot 36 \cdot 26 \cdot 9$. $31 \cdot 36 = 1116 \equiv 16$; $16 \cdot 26 = 416 \equiv 31$; $31 \cdot 9 = 279 \equiv 4$.

   We get back 4, so the ciphertext 9 is right.

   Why the other options are wrong:
   - **(a) 64** is $4^3$ before taking mod 55.
   - **(c) 12** and **(d) 27** do not come from the formula (27 is the private key $d$).

   **Remember for the exam**
   - Public key = $(e, n)$, private key = $(d, n)$.
   - $e \cdot d \equiv 1 \pmod{\phi(n)}$.
   - Encrypt: $C = M^e \bmod n$; decrypt: $M = C^d \bmod n$.
   - Signing uses $d$ (private) and verifying uses $e$ (public).
   - Security comes from the difficulty of factoring $n$ back into $p$ and $q$.

   </blockquote>
   </details>

10. **Diffie-Hellman with p = 23, g = 5, Alice's secret a = 4 and Bob's secret b = 3. The shared secret key is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 10  
   (b) 18  
   (c) 4  
   (d) 5

   answer: b — 18  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 18.** Both sides reach the same secret: $10^4 \bmod 23 = 18$ and $4^3 \bmod 23 = 18$.

   In *Diffie-Hellman*, both parties agree on a public prime $p$ and a generator $g$. Each picks a private number, sends $g^{\text{secret}} \bmod p$, and raises the other side's value to its own secret.

   Step 1: Alice's public value.
   $A = g^a \bmod p = 5^4 \bmod 23 = 625 \bmod 23$. Since $23 \times 27 = 621$, $A = 4$.

   Step 2: Bob's public value.
   $B = g^b \bmod p = 5^3 \bmod 23 = 125 \bmod 23$. Since $23 \times 5 = 115$, $B = 10$.

   Step 3: Alice computes the key from Bob's value.
   $K = B^a \bmod p = 10^4 \bmod 23 = 10000 \bmod 23$. Since $23 \times 434 = 9982$, $K = 18$.

   Step 4: Bob computes the key from Alice's value.
   $K = A^b \bmod p = 4^3 \bmod 23 = 64 \bmod 23 = 18$.

   Both get **18**, which equals $g^{ab} \bmod p = 5^{12} \bmod 23$.

   ![Paint analogy: Alice and Bob each mix a common paint with a secret colour, swap the mixtures publicly, then add their own secret colour again to get the same final colour](images/computer-network-security-diffie-hellman-paint-analogy.png)
   *Figure: Diffie-Hellman key exchange explained with mixing paint. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **(a) 10** is Bob's public value $B$, not the key.
   - **(c) 4** is Alice's public value $A$ (and also her secret $a$).
   - **(d) 5** is the generator $g$.

   **Remember for the exam**
   - Public: $p$, $g$, $A$, $B$. Secret: $a$, $b$ and the key $K$.
   - The key itself is never sent over the network.
   - Security rests on the *discrete logarithm problem*; without authentication DH is open to a man-in-the-middle attack.

   </blockquote>
   </details>

11. **What is the number of round computation steps in the SHA-256 algorithm?** *[nipu bhai mcq 530]*  
   (a) 80  
   (b) 76  
   (c) 64  
   (d) 70

   answer: c — 64  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 64.** SHA-256's compression function runs 64 rounds on every 512-bit message block.

   SHA-256 first pads the message so its length is a multiple of 512 bits, then splits it into 512-bit blocks. For each block it builds a *message schedule* of 64 words (32 bits each) and runs 64 rounds, each using one schedule word and one of 64 fixed round constants. Eight working variables (a to h, 32 bits each) are mixed in every round. After the last block, the eight 32-bit values together form the 256-bit hash.

   Why the other options are wrong:
   - **(a) 80** is the number of rounds in **SHA-1** and **SHA-512** (and SHA-384).
   - **(b) 76** and **(d) 70** are not the round count of any standard SHA function.

   **Remember for the exam**

   | Algorithm | Digest size | Block size | Rounds |
   |---|---|---|---|
   | MD5 | 128 bits | 512 bits | 64 (4 rounds of 16 steps) |
   | SHA-1 | 160 bits | 512 bits | 80 |
   | SHA-256 | 256 bits | 512 bits | 64 |
   | SHA-512 | 512 bits | 1024 bits | 80 |
   | SHA-3 (Keccak) | 224-512 bits | varies | 24 |

   - SHA-256 uses 32-bit words; SHA-512 uses 64-bit words.
   - SHA-1 and SHA-2 follow the *Merkle-Damgard* construction; SHA-3 uses a *sponge* construction.

   </blockquote>
   </details>

12. **The original readable message is called:** *[nipu bhai mcq 520]*  
   (a) Ciphertext  
   (b) Digest  
   (c) Plaintext  
   (d) Keyspace

   answer: c — Plaintext  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Plaintext.** The original, readable message before encryption is called plaintext.

   Encryption turns **plaintext** into unreadable **ciphertext** using an algorithm (the *cipher*) and a *key*. Decryption turns the ciphertext back into plaintext.

   Why the other options are wrong:
   - **Ciphertext** - the scrambled, unreadable output of encryption.
   - **Digest** - the fixed-size output of a hash function, also called a message digest.
   - **Keyspace** - the set of all possible keys; a 128-bit key gives a keyspace of $2^{128}$.

   **Remember for the exam**
   - **Cryptography** = making codes; **cryptanalysis** = breaking them; **cryptology** = both.
   - **Cleartext** is often used as a synonym of plaintext.
   - **Substitution cipher** replaces letters (e.g. Caesar cipher); **transposition cipher** rearranges their order (e.g. rail fence).

   </blockquote>
   </details>

13. **What is a trial-and-error method used to decode encrypted data through exhaustive effort rather than employing intellectual strategies?** *[nipu bhai mcq 528]*  
   (a) Chaffing and winnowing  
   (b) Cryptanalysis  
   (c) Serendipity  
   (d) Brute-force cracking

   answer: d — Brute-force cracking  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Brute-force cracking.** A brute-force attack simply tries every possible key or password, one after another, until the right one works. It uses raw computing power, not clever thinking.

   A *key* is the secret value that locks and unlocks encrypted data. In a brute-force attack the attacker has no shortcut. They take the list of all possible keys (the *key space*) and test each one. If the key is short, this finishes quickly. Every extra bit of key length doubles the number of keys, so long keys make brute force practically impossible. That is why modern ciphers use keys of 128 bits or more.

   **Why the other options are wrong:**
   - (a) Chaffing and winnowing is a way of *sending* secret data: real packets are mixed with fake "chaff" packets, and only the receiver with the key can pick out the real ones. It is not an attack.
   - (b) Cryptanalysis is the study of breaking ciphers by *analysis* - finding weaknesses in the algorithm or using patterns in the ciphertext. It is the "intellectual strategy" the question excludes.
   - (c) Serendipity just means a lucky accident. It is not a cryptographic term.

   **Remember for the exam:**

   | Attack | Idea |
   |---|---|
   | Brute force | Try every key / password |
   | Dictionary attack | Try only likely words from a word list |
   | Rainbow table | Look up precomputed password hashes (defeated by salt) |
   | Cryptanalysis | Break the cipher by finding mathematical weaknesses |
   | Known-plaintext | Attacker has some plaintext with its matching ciphertext |

   - Defence against brute force: longer keys, account lock-out after failed tries, slow password hashing.

   </blockquote>
   </details>

14. **What is the inclusion of a secret message in otherwise unencrypted text or images called?** *[nipu bhai mcq 528]*  
   (a) Masquerade  
   (b) Steganography  
   (c) Spoof  
   (d) Eye-in-hand system

   answer: b — Steganography  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Steganography.** Steganography hides a secret message *inside* an ordinary-looking file, such as an image, audio clip or text, so nobody even notices that a message exists.

   The word comes from Greek and means "covered writing". The file that carries the secret is called the *cover* (for example, the *cover image*). After the message is hidden, it becomes the *stego image*. A common trick is to change the last bit (the *least significant bit*) of some pixel values. The picture looks the same to the eye, but the changed bits spell out the hidden message. The receiver uses the same method to pull the message back out.

   ![Image steganography process: a cover image and secret text go into an embedding algorithm to make a stego image, and an extraction algorithm recovers the cover image and text](images/computer-network-security-image-steganography-process.png)
   *Figure: Process of image steganography. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Masquerade is an attack where someone pretends to be another user.
   - (c) Spoofing means faking an identity, such as a fake IP address, email sender or website.
   - (d) "Eye-in-hand system" is a robotics term (a camera mounted on a robot arm). It has nothing to do with hiding messages.

   **Remember for the exam:**

   | | Cryptography | Steganography |
   |---|---|---|
   | Goal | Make the message unreadable | Hide that a message exists |
   | Output looks like | Random scrambled text | A normal image / audio / text |
   | Detected easily? | Yes, it is clearly secret | No, it looks ordinary |

   - The two are often combined: encrypt the message first, then hide it.
   - Common method: LSB (least significant bit) substitution in image pixels.

   </blockquote>
   </details>

15. **Which of the following was commonly used in cryptography during World War II?** *[nipu bhai mcq 528]*  
   (a) Tunneling  
   (b) Personalization  
   (c) Van Eck phreaking  
   (d) One-time pad

   answer: d — One-time pad  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) One-time pad.** The one-time pad was widely used during World War II, for example by spies and resistance groups working for the British Special Operations Executive, and by German and Soviet services.

   A *one-time pad* is a cipher where the key is a string of truly random letters or bits that is as long as the message. Each letter of the message is combined with one letter of the key (by adding letters, or by XOR for bits). The key is used only once and then destroyed. Claude Shannon proved that when these rules are followed, the cipher is *perfectly secret* - the ciphertext tells an attacker nothing. Pads were printed on paper or silk, so agents in the field could use them without any machine.

   **Why the other options are wrong:**
   - (a) Tunneling means carrying one network protocol inside another, as in a VPN. It is a modern networking idea.
   - (b) Personalization is not a cipher; it means adapting a product or service to a user.
   - (c) Van Eck phreaking is eavesdropping on a screen by picking up its electromagnetic signals. It was described in 1985, long after the war.

   **Remember for the exam:**
   - One-time pad = the only cipher proven *unbreakable* (perfect secrecy).
   - Its conditions: key truly random, key length equal to message length, key never reused, key kept secret.
   - Weakness: sharing such long keys safely is very hard.
   - Vernam cipher (1917-1919) = the XOR form of the one-time pad.
   - Other famous WWII machine: the German **Enigma** rotor machine, broken by the Allies at Bletchley Park.

   </blockquote>
   </details>

16. **The message in SHA-512 is padded so that it's length is** *[nipu bhai mcq 529]*  
   (a) 832 mod 1024  
   (b) 768 mod 1024  
   (c) 960 mod 1024  
   (d) 896 mod 1024

   answer: d — 896 mod 1024  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 896 mod 1024.** SHA-512 pads the message until its length is 896 bits more than a multiple of 1024. The last 128 bits of the block are then filled with the original message length, making a full 1024-bit block.

   SHA-512 is a *hash function*: it turns any message into a fixed 512-bit digest. It works on 1024-bit blocks, so the message must be stretched to an exact multiple of 1024 bits. Padding is done like this:

   - Step 1: Add a single `1` bit after the message.
   - Step 2: Add `0` bits until the length $\equiv 896 \pmod{1024}$.
   - Step 3: Add a 128-bit field holding the original message length.

   Why 896? Because $896 + 128 = 1024$. Padding is always added, even if the message is already 896 mod 1024; in that case a whole extra block is used, so the padding is between 1 and 1024 bits.

   **Why the other options are wrong:**
   - (a) 832, (b) 768 and (c) 960 leave 192, 256 and 64 bits for the length field. SHA-512 uses a 128-bit length field, so only 896 fits.

   **Remember for the exam:**

   | | SHA-1 | SHA-256 | SHA-512 |
   |---|---|---|---|
   | Digest size | 160 bits | 256 bits | 512 bits |
   | Block size | 512 bits | 512 bits | 1024 bits |
   | Pad to | 448 mod 512 | 448 mod 512 | 896 mod 1024 |
   | Length field | 64 bits | 64 bits | 128 bits |
   | Word size | 32 bits | 32 bits | 64 bits |
   | Rounds | 80 | 64 | 80 |

   </blockquote>
   </details>

17. **What is the maximum length of the message (in bits) that can be taken by SHA-512?** *[nipu bhai mcq 529]*  
   (a) 2^128  
   (b) 2^256  
   (c) 2^64  
   (d) 2^192

   answer: a — 2^128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 2^128.** SHA-512 stores the message length in a 128-bit field, so the message must be shorter than $2^{128}$ bits.

   During padding, SHA-512 writes the original length of the message into the last 128 bits of the final block. A 128-bit number can hold values from $0$ up to $2^{128} - 1$. So the largest message SHA-512 can handle is less than $2^{128}$ bits. That limit is far bigger than any real file, so in practice it never matters.

   **Why the other options are wrong:**
   - (b) $2^{256}$ and (d) $2^{192}$ would need a 256-bit or 192-bit length field, which SHA-512 does not have.
   - (c) $2^{64}$ is the limit for SHA-1 and SHA-256, which use a 64-bit length field.

   **Remember for the exam:**
   - Max message length = $2^{(\text{size of length field})}$ bits.
   - SHA-1 / SHA-224 / SHA-256: length field 64 bits, so max message $< 2^{64}$ bits.
   - SHA-384 / SHA-512: length field 128 bits, so max message $< 2^{128}$ bits.
   - SHA-512 output (digest) = 512 bits; block = 1024 bits; 80 rounds.

   </blockquote>
   </details>

18. **Which attack requires the least effort/computations?** *[nipu bhai mcq 530]*  
   (a) Pre-image  
   (b) Second Pre-image  
   (c) Collision  
   (d) All required the same

   answer: c — Collision  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Collision.** A collision attack needs only about $2^{m/2}$ tries for an m-bit hash, while pre-image and second pre-image attacks need about $2^{m}$ tries. So collision is the cheapest attack.

   A *hash function* turns any input into a fixed-size output called a *digest*. The three classic attacks are:
   - *Pre-image*: given a digest $h$, find any input $x$ with $H(x) = h$.
   - *Second pre-image*: given one input $x$, find a different input $y$ with $H(y) = H(x)$.
   - *Collision*: find **any** two different inputs that give the same digest.

   In a collision attack the attacker is free to choose both inputs, so the job is much easier. This is the *birthday paradox*: in a group of only 23 people, there is already a 50% chance that two share a birthday, even though there are 365 days. In the same way, after about $2^{m/2}$ random inputs two digests will likely match.

   **Why the other options are wrong:**
   - (a) Pre-image and (b) second pre-image both must hit one fixed target, which takes about $2^{m}$ (on average $2^{m-1}$) tries.
   - (d) They are not equal; collision is far cheaper.

   **Remember for the exam:**

   | Attack | Effort for m-bit hash | Property it breaks |
   |---|---|---|
   | Pre-image | $2^{m}$ | One-way (pre-image resistance) |
   | Second pre-image | $2^{m}$ | Weak collision resistance |
   | Collision | $2^{m/2}$ | Strong collision resistance |

   - So a 128-bit hash gives only 64-bit security against collisions; that is why SHA-256 and SHA-512 are preferred today.

   </blockquote>
   </details>

19. **Certificate extensions fall into 3 categories. Which one of the following is not a Certificate extensions category?** *[nipu bhai mcq 530]*  
   (a) Subject and Issuer attributes  
   (b) Key and Policy information  
   (c) Certification path constraints  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** X.509 version 3 certificate extensions fall into three categories: *key and policy information*, *subject and issuer attributes*, and *certification path constraints*. Options (a), (b) and (c) are all real categories, so "All of the above" is the one that is not a category.

   An *X.509 certificate* is a digital document, signed by a Certificate Authority (CA), that binds a person's or server's identity to its public key. Version 3 added *extensions*: optional extra fields, each with an identifier, a *critical* flag and a value. They are grouped like this:
   - **Key and policy information** - details about the keys and how they may be used, e.g. Authority Key Identifier, Subject Key Identifier, Key Usage, Certificate Policies.
   - **Subject and issuer attributes** - other names for the owner or the CA, e.g. Subject Alternative Name (a DNS name or email address).
   - **Certification path constraints** - limits on chains of CAs, e.g. Basic Constraints (is this a CA?), Name Constraints, Policy Constraints.

   **Why the other options are wrong:**
   - (a), (b) and (c) are each one of the three real categories, so none of them is the answer on its own.

   **Remember for the exam:**
   - X.509 is the ITU-T standard for public-key certificates, used in SSL/TLS and HTTPS.
   - Version 1 fields: version, serial number, signature algorithm, issuer, validity period, subject, subject public key, signature.
   - Version 2 added issuer and subject unique identifiers; version 3 added extensions.
   - A revoked certificate is listed in a CRL (Certificate Revocation List) or checked with OCSP.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) i) and iv).** Public-key certificates and a public-key authority both put a timestamp in their messages, so a user can tell that the key is current and not an old, replayed one.

   There are four ways to hand out public keys (from William Stallings' textbook):
   - **Public announcement** - a user simply broadcasts their public key. No timestamp; anyone can forge it.
   - **Publicly available directory** - a trusted directory keeps {name, public key} entries. Users look keys up; no timestamp is used.
   - **Public-key authority** - a central authority answers each request with a signed reply that contains the key, the original request and its **timestamp**. The timestamp shows the reply is fresh, not an old message being replayed.
   - **Public-key certificates** - the authority signs a certificate $C_A = E(PR_{auth}, [T \| ID_A \| PU_A])$, where $T$ is a **timestamp**. The receiver checks $T$ to make sure the certificate is not stale (for example, after a key was replaced).

   **Why the other options are wrong:**
   - (a) and (b) include public announcements and publicly available directories, which do not use timestamps.
   - (d) leaves out certificates, which also carry a timestamp.

   **Remember for the exam:**

   | Method | Weakness / feature |
   |---|---|
   | Public announcement | Easy to forge |
   | Public directory | Directory can be tampered with |
   | Public-key authority | Authority is a bottleneck; needs real-time access |
   | Certificates | No real-time contact with the authority needed; most used today (X.509) |

   - Timestamps and *nonces* (random one-time numbers) both protect against replay attacks.

   </blockquote>
   </details>

21. **In the SHA-512 processing of a single 1024- bit block, the round constants are obtained** *[nipu bhai mcq 529]*  
   (a) by taking the first 64 bits of the fractional parts of the cube roots of the first 80 prime numbers  
   (b) by taking the first 64 bits of the fractional parts of the cube roots of the first 64 prime numbers  
   (c) by taking the first 64 bits of the fractional parts of the square roots of the first 80 prime numbers  
   (d) by taking the first 64 bits of the non-fractional parts of the first 80 prime numbers

   answer: a — by taking the first 64 bits of the fractional parts of the cube roots of the first 80 prime numbers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) by taking the first 64 bits of the fractional parts of the cube roots of the first 80 prime numbers.** SHA-512 has 80 rounds, and each round adds its own 64-bit constant $K_t$; these 80 constants come from the cube roots of the first 80 primes.

   A *round constant* is a fixed number mixed into each round so that the rounds are not all identical. To show that the designers did not hide a secret "back door" in these numbers, they were built from simple public maths. Take the cube root of 2, 3, 5, 7, ... up to the 80th prime (409). Throw away the whole-number part, and keep the first 64 bits of the fractional part. This gives 80 random-looking 64-bit values, called "nothing-up-my-sleeve" numbers.

   **Why the other options are wrong:**
   - (b) There are 80 rounds, so 80 constants are needed, not 64. (SHA-256 uses 64 constants, from the first 64 primes, but with 32 bits each.)
   - (c) Square roots are used for the *initial hash values* $H_0$ (first 8 primes), not for the round constants.
   - (d) The whole-number part of a prime is just the prime itself, which is not random at all.

   **Remember for the exam:**

   | SHA-512 item | Comes from |
   |---|---|
   | Initial hash buffer (8 x 64-bit words) | Square roots of the first 8 primes |
   | Round constants $K_0 \dots K_{79}$ | Cube roots of the first 80 primes |
   | Message words $W_0 \dots W_{79}$ | First 16 from the 1024-bit block, rest by the message schedule |

   </blockquote>
   </details>

22. **What is the size of W (in bits) in the SHA-512 processing of a single 1024- bit block?** *[nipu bhai mcq 529]*  
   (a) 64  
   (b) 128  
   (c) 512  
   (d) 256

   answer: a — 64  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 64.** In SHA-512 every word of the message schedule, $W_t$, is 64 bits long, because SHA-512 works on 64-bit words.

   When SHA-512 processes one 1024-bit block, it first cuts the block into $1024 / 64 = 16$ words, $W_0$ to $W_{15}$. It then makes 64 more words, $W_{16}$ to $W_{79}$, by mixing earlier words with rotations, shifts and additions. This list of 80 words is called the *message schedule*. In round $t$ (where $t$ runs from 0 to 79), one word $W_t$ and one constant $K_t$ are fed into the round function. Both are 64 bits.

   **Why the other options are wrong:**
   - (b) 128 bits is the size of the length field added during padding, not of $W_t$.
   - (c) 512 bits is the size of the final digest (and of the eight-word hash buffer: $8 \times 64 = 512$).
   - (d) 256 bits is the digest size of SHA-256; it has nothing to do with $W_t$ in SHA-512.

   **Remember for the exam:**
   - SHA-512: word = 64 bits, block = 1024 bits = 16 words, 80 rounds, so 80 words $W_t$ and 80 constants $K_t$.
   - Hash buffer = 8 registers (a to h) of 64 bits = 512 bits.
   - SHA-256: word = 32 bits, block = 512 bits = 16 words, 64 rounds.

   </blockquote>
   </details>

23. **In SHA-512, the message is divided into blocks of size __bits for the hash computation.** *[nipu bhai mcq 529]*  
   (a) 1024  
   (b) 512  
   (c) 256  
   (d) 1248

   answer: a — 1024  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 1024.** SHA-512 splits the padded message into 1024-bit blocks and processes them one at a time.

   A *hash function* reads a long message in fixed-size pieces called *blocks*. For each block it updates an internal state, and after the last block that state becomes the digest. SHA-512 uses 64-bit words and needs 16 words per block, so a block is $16 \times 64 = 1024$ bits (128 bytes). Before splitting, the message is padded so its total length is an exact multiple of 1024 bits.

   **Why the other options are wrong:**
   - (b) 512 bits is the block size of SHA-1 and SHA-256, and it is the *output* size of SHA-512, not its block size.
   - (c) 256 bits is the output size of SHA-256.
   - (d) 1248 is not a block size used by any SHA algorithm.

   **Remember for the exam:**

   | Algorithm | Block size | Output |
   |---|---|---|
   | MD5 | 512 bits | 128 bits |
   | SHA-1 | 512 bits | 160 bits |
   | SHA-256 | 512 bits | 256 bits |
   | SHA-384 | 1024 bits | 384 bits |
   | SHA-512 | 1024 bits | 512 bits |

   - Tip: do not mix up "block size" (input chunk) with "digest size" (output).

   </blockquote>
   </details>

24. **For an m bit hash value, if we pick data blocks at random we can expect to find two data blocks with the same hash value within ___attempts.** *[nipu bhai mcq 530]*  
   (a) 2^m  
   (b) 2^(m-1)  
   (c) 2^(m/2)  
   (d) 2^m - 1

   answer: c — 2^(m/2)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2^(m/2).** Because of the *birthday paradox*, if you hash random data blocks you will probably find two with the same m-bit hash after only about $2^{m/2}$ tries.

   A *collision* means two different inputs give the same hash value. An m-bit hash has $2^m$ possible outputs. You might think you need about $2^m$ tries to see a repeat, but you need far fewer. Each new block can match **any** of the blocks already tried, not just one fixed value. The number of pairs grows very fast. It is the same reason that among just 23 people there is a 50% chance two share a birthday. For hashes, the "50% point" comes at about $\sqrt{2^m} = 2^{m/2}$ tries.

   Example: for a 64-bit hash, about $2^{32}$ (about 4 billion) random blocks are enough to expect a collision.

   **Why the other options are wrong:**
   - (a) $2^m$ is roughly the effort to find an input for one *given* hash value (a pre-image), not any pair.
   - (b) $2^{m-1}$ is the *average* effort for a pre-image attack.
   - (d) $2^m - 1$ is just one less than the number of possible hash values; it is not a birthday bound.

   **Remember for the exam:**
   - Collision (birthday) attack on an m-bit hash: about $2^{m/2}$.
   - Pre-image or second pre-image: about $2^m$ (average $2^{m-1}$).
   - So the hash length should be at least twice the security level wanted: SHA-256 gives 128-bit collision security.
   - MD5 (128-bit) gives at most $2^{64}$ collision security, and real collisions have been found, so it is broken.

   </blockquote>
   </details>

25. **For an m-bit value, the adversary would have to try ___values to generate a given hash value h.** *[nipu bhai mcq 530]*  
   (a) 2^m  
   (b) 2^(m-1)  
   (c) 2^(m/2)  
   (d) 2^m - 1

   answer: b — 2^(m-1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2^(m-1).** To find an input whose hash equals one given value $h$, the attacker must try random inputs until one matches. For an m-bit hash this takes, on average, $2^{m-1}$ tries.

   This is called a *pre-image attack*. An m-bit hash has $2^m$ possible outputs, and a good hash makes each one equally likely. So each random try has a chance of $1 / 2^m$ of hitting $h$. The work is "in the order of $2^m$", but on average the attacker succeeds after searching about half of the space, which is $2^m / 2 = 2^{m-1}$ tries. This is the figure given in William Stallings' *Cryptography and Network Security*.

   **Why the other options are wrong:**
   - (a) $2^m$ is the worst-case size of the search space, not the average number of tries.
   - (c) $2^{m/2}$ is the birthday bound for finding *any* collision, which is a much easier task than hitting one given $h$.
   - (d) $2^m - 1$ is just the largest hash value; it is not the average effort.

   **Remember for the exam:**

   | Goal of attacker | Tries needed (m-bit hash) |
   |---|---|
   | Find x with H(x) = given h (pre-image) | $2^{m-1}$ on average ($\approx 2^m$) |
   | Find y with H(y) = H(x) for given x (second pre-image) | $2^{m-1}$ on average ($\approx 2^m$) |
   | Find any x, y with H(x) = H(y) (collision) | $\approx 2^{m/2}$ |

   </blockquote>
   </details>

26. **What is the effectiveness of an n-bit hash value?** *[nipu bhai mcq 530]*  
   (a) 2^n  
   (b) 2^-n  
   (c) 2^(2n)  
   (d) 2^-2n

   answer: b — 2^-n  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2^-n.** If every n-bit hash value is equally likely, the chance that a random change in the data leaves the hash unchanged is $1/2^n = 2^{-n}$. Textbooks call this the "effectiveness" of an n-bit hash.

   A hash is used to detect changes in data. If the data is corrupted (by error or by an attacker), we hope the hash changes too. The hash can fail only if the new data happens to produce the same n-bit value. With $2^n$ equally likely values, the chance of that is $2^{-n}$. A smaller number is better, because it means errors are almost never missed. For example, a 16-bit hash misses an error with probability $2^{-16}$, about 1 in 65,536.

   **Why the other options are wrong:**
   - (a) $2^n$ is a count of possible hash values, not a probability (a probability cannot be larger than 1).
   - (c) $2^{2n}$ is also far greater than 1, so it cannot be a probability.
   - (d) $2^{-2n}$ would need a hash twice as long (2n bits).

   **Remember for the exam:**
   - Effectiveness of an n-bit hash = $2^{-n}$ (chance an error goes undetected).
   - This assumes each hash value is equally likely. For data with a fixed pattern (for example, ASCII text whose top bit is always 0), a simple XOR hash is less effective, e.g. a 128-bit hash on text gives only $2^{-112}$.
   - Simple XOR hash: $C_i = b_{i1} \oplus b_{i2} \oplus \dots \oplus b_{im}$ (bit-by-bit XOR of all blocks).

   </blockquote>
   </details>

27. **What is the effectiveness of a 128 bit hash value?** *[nipu bhai mcq 530]*  
   (a) 2^-64  
   (b) 2^64  
   (c) 2^-112  
   (d) 2^-128

   answer: c — 2^-112  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2^-112.** This question comes from William Stallings' discussion of the simple XOR hash on ordinary text. There, a 128-bit hash does not give the ideal $2^{-128}$; it gives only $2^{-112}$, because 16 of its bits are always zero.

   The *simple XOR hash* splits data into 128-bit blocks and XORs them all together, bit by bit. For random data every hash value is equally likely, so the chance an error goes unnoticed is $2^{-128}$. But in normal text files each character is stored in one byte (an *octet*), and in ASCII text the highest bit of every octet is always 0. A 128-bit block holds 16 octets, so 16 bit positions are always 0 in every block. XOR of zeros is zero, so those 16 hash bits are always 0. Only $128 - 16 = 112$ bits really vary, so the effectiveness falls to $2^{-112}$.

   Note: if you ignore this text-data context and apply the general rule $2^{-n}$ from the previous question, you would get $2^{-128}$ (option d). The book's intended answer is $2^{-112}$.

   **Why the other options are wrong:**
   - (a) $2^{-64}$ is the birthday (collision) bound for a 128-bit hash, a different idea.
   - (b) $2^{64}$ is larger than 1, so it cannot be a probability.
   - (d) $2^{-128}$ is the ideal value for random data, not for text data with a fixed zero bit.

   **Remember for the exam:**
   - Ideal effectiveness of an n-bit hash = $2^{-n}$.
   - Predictable data patterns make a simple hash weaker: 128-bit XOR hash on ASCII text gives $2^{-112}$.
   - Improvement: rotate the running hash by 1 bit before XORing each new block (rotated XOR), which spreads the data bits better.

   </blockquote>
   </details>

28. **The private key in public key encryption is used for** *[nipu bhai mcq 473]*  
   (a) Encryption  
   (b) Hashing  
   (c) Decryption  
   (d) Both (a) and (b)

   answer: c — Decryption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Decryption.** In public-key encryption the public key is used to encrypt, and only the matching private key can decrypt. So the private key's job is decryption.

   *Public-key (asymmetric) cryptography* gives each user two linked keys. The *public key* is shared with everyone. The *private key* is kept secret by its owner. Anyone can lock a message with your public key, but only your private key can unlock it. This way, no secret key has to be sent over the network beforehand.

   The private key also has a second job: creating *digital signatures*. The owner "signs" with the private key, and anyone checks the signature with the public key. But the question asks about public-key **encryption**, where the private key decrypts.

   **Why the other options are wrong:**
   - (a) Encryption for confidentiality is done with the receiver's public key.
   - (b) Hashing does not use any key at all (SHA-256, MD5 are keyless).
   - (d) Since (a) and (b) are both wrong, "both" is wrong.

   **Remember for the exam:**

   | Purpose | Sender uses | Receiver uses |
   |---|---|---|
   | Confidentiality (encryption) | Receiver's public key | Receiver's private key |
   | Digital signature (authentication) | Sender's private key | Sender's public key |

   - Examples of public-key algorithms: RSA, ECC, ElGamal, Diffie-Hellman (key exchange), DSA (signatures only).

   </blockquote>
   </details>

29. **A sender is employing public key cryptography to send a secret message to a receiver. Which one of the following statements is TRUE?** *[nipu bhai mcq 473], [nipu bhai mcq 531]*  
   (a) Sender encrypts using receiver's public key  
   (b) Sender encrypts using his own public key  
   (c) Receiver decrypts using sender's public key  
   (d) Receiver decrypts using his own public key

   answer: a — Sender encrypts using receiver's public key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Sender encrypts using receiver's public key.** To send a secret message, the sender locks it with the receiver's public key. Only the receiver's private key can open it, and only the receiver has that key.

   In *public-key cryptography* every user owns a key pair. Let us name them:
   - $PU_R$ = receiver's public key (known to everyone)
   - $PR_R$ = receiver's private key (known only to the receiver)

   The sender computes $C = E(PU_R, M)$ and sends the ciphertext $C$. The receiver computes $M = D(PR_R, C)$. An eavesdropper may know $PU_R$, but that key cannot undo the encryption. So the message stays secret.

   ![Public key encryption: plain text is encrypted with a public key that everyone may know, and the cipher text is decrypted back to plain text only with the receiver's private key](images/computer-network-security-public-key-encryption.jpg)
   *Figure: Public key encryption - many people can hold the public key, only one holds the private key. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) If the sender used his own public key, only the sender's private key could decrypt it. The receiver could not read it.
   - (c) The sender's public key belongs to the sender; it can only check his signatures, not decrypt a message meant for the receiver.
   - (d) The receiver does decrypt with his own **private** key, not his public key. A public key never undoes its own encryption.

   **Remember for the exam:**
   - Secrecy: encrypt with **receiver's public**, decrypt with **receiver's private**.
   - Signature: sign with **sender's private**, verify with **sender's public**.
   - Both together: first sign with sender's private key, then encrypt with receiver's public key.

   </blockquote>
   </details>

30. **Suppose that two parties A and B wish to setup a common secret key (D-H key) between themselves using the Diffie-Hellman key exchange technique. They agree on 7 as the modulus and 3 as the primitive root. Party A chooses 2 and party B chooses 5 as their respective secrets. Their D-H key is** *[nipu bhai mcq 474]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: b — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4.** With modulus $p = 7$, primitive root $g = 3$, and secrets $a = 2$ and $b = 5$, both parties end up with the shared key $3^{2 \times 5} \bmod 7 = 4$.

   *Diffie-Hellman key exchange* lets two people build the same secret key over a public channel without ever sending the key itself. Both agree on a public prime $p$ and a *primitive root* $g$ (a number whose powers produce every value from 1 to $p-1$). Each one keeps a private number, sends a public value, and then combines the other's public value with their own secret.

   Step 1: A computes its public value $X_A = g^a \bmod p = 3^2 \bmod 7 = 9 \bmod 7 = 2$.

   Step 2: B computes its public value $X_B = g^b \bmod p = 3^5 \bmod 7 = 243 \bmod 7 = 5$ (since $7 \times 34 = 238$).

   Step 3: A and B swap $X_A = 2$ and $X_B = 5$ in public.

   Step 4: A computes $K = X_B^{\,a} \bmod p = 5^2 \bmod 7 = 25 \bmod 7 = 4$.

   Step 5: B computes $K = X_A^{\,b} \bmod p = 2^5 \bmod 7 = 32 \bmod 7 = 4$.

   Both get **4**. Check: $3^{10} \bmod 7 = 59049 \bmod 7 = 4$.

   ![Diffie-Hellman explained with paint: both mix a common colour with a secret colour, swap the mixtures in public, then add their own secret colour again to reach the same common secret](images/computer-network-security-diffie-hellman-key-exchange.png)
   *Figure: Diffie-Hellman key exchange shown with paint colours. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) 3 is just the base $g$.
   - (c) 5 is B's public value $X_B$, not the shared key.
   - (d) 6 does not come from any step of the calculation.

   **Remember for the exam:**
   - Public: $p$, $g$, $X_A$, $X_B$. Private: $a$, $b$, and the key $K = g^{ab} \bmod p$.
   - Security rests on the *discrete logarithm problem*: finding $a$ from $g^a \bmod p$ is very hard for large $p$.
   - Diffie-Hellman only exchanges a key; it does not encrypt data or sign.
   - Plain Diffie-Hellman has no authentication, so it is open to a **man-in-the-middle attack**.

   </blockquote>
   </details>

31. **Data ______ is used to ensure confidentiality.** *[nipu bhai mcq 516]*  
   (a) Encryption  
   (b) Locking  
   (c) Deleting  
   (d) Backup

   answer: a — Encryption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Encryption.** Encryption turns readable data into scrambled ciphertext, so only people with the right key can read it. Keeping data secret from unauthorized people is exactly what *confidentiality* means.

   *Plaintext* is the original readable data. An encryption algorithm and a key turn it into *ciphertext*, which looks like random noise. An authorized person uses the key to decrypt it back. Even if an attacker steals the ciphertext, they learn nothing without the key. That is why encryption is the main tool for confidentiality, both for stored data (disk encryption) and for data on the move (HTTPS, VPN).

   **Why the other options are wrong:**
   - (b) Locking (as in database locks) controls who may change data at the same time; it is about consistency, not secrecy.
   - (c) Deleting destroys data. It does not keep useful data secret.
   - (d) Backup protects *availability* - it lets you recover lost data - not confidentiality.

   **Remember for the exam - the CIA triad:**

   | Goal | Meaning | Main tools |
   |---|---|---|
   | Confidentiality | Only authorized people can read | Encryption, access control |
   | Integrity | Data is not changed without notice | Hashing, MAC, digital signature |
   | Availability | Data and services are there when needed | Backup, redundancy, anti-DoS |

   - Extra goals: authentication (who are you?) and non-repudiation (you cannot deny you sent it, via digital signatures).

   </blockquote>
   </details>

32. **What is the primary function of adding a 'Salt' to a password before hashing it?** *[nipu bhai mcq 518]*  
   (a) To compress the password size  
   (b) To make identical passwords result in different hash outputs  
   (c) To decrypt the password faster  
   (d) To store passwords in plain text

   answer: b — To make identical passwords result in different hash outputs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To make identical passwords result in different hash outputs.** A *salt* is a random value added to each password before hashing. Two users with the same password get different salts, so their stored hashes are different.

   Websites store a *hash* of each password, not the password itself. Without a salt, the same password always gives the same hash. An attacker can then use a *rainbow table* - a huge precomputed list of hash values for common passwords - and look up the stolen hashes instantly. He can also see at once which users share a password. With a salt, the system stores `hash(salt + password)` together with the salt. The attacker would need a separate table for every salt, which is far too costly. The salt is not secret; its job is only to make each hash unique.

   **Why the other options are wrong:**
   - (a) Salting makes the input slightly longer; it does not compress anything.
   - (c) A hash is one-way and cannot be decrypted at all. Salting actually makes cracking *slower*.
   - (d) Salting is part of storing passwords safely; plain-text storage is exactly what it avoids.

   **Remember for the exam:**
   - Salt: random, unique per user, stored openly next to the hash. Defeats rainbow tables and pre-computed attacks.
   - Pepper: a secret value added to all passwords, kept outside the database.
   - Good password hashing functions: bcrypt, scrypt, Argon2, PBKDF2 (salted and deliberately slow).
   - Salting does not stop a slow brute-force guess on one account; strong passwords are still needed.

   </blockquote>
   </details>

33. **In asymmetric encryption, if User A wants to send a confidential encrypted message to User B, which key should User A use to encrypt the message?** *[nipu bhai mcq 520]*  
   (a) User A's Private Key  
   (b) User A's Public Key  
   (c) User B's Public Key  
   (d) User B's Private Key

   answer: c — User B's Public Key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) User B's Public Key.** To keep a message secret for B, A encrypts it with B's public key. Only B's private key can decrypt it, and only B holds that key.

   In *asymmetric encryption* each user has a public key (shared with all) and a private key (kept secret). The rule for confidentiality is simple: **use the receiver's public key to encrypt**. A can easily get B's public key from a directory or a certificate. Anyone who intercepts the ciphertext cannot read it, because they do not have B's private key.

   **Why the other options are wrong:**
   - (a) A's private key is used to *sign* a message. Anyone with A's public key could then decrypt it, so it would not be confidential.
   - (b) A's public key would lock the message so only A's private key can open it - B could not read it.
   - (d) B's private key is secret to B. A never has it, and a private key is for decrypting, not for encrypting messages to its owner.

   **Remember for the exam:**

   | Goal | Encrypt / sign with | Decrypt / verify with |
   |---|---|---|
   | Confidentiality (A to B) | B's public key | B's private key |
   | Authentication / signature | A's private key | A's public key |

   - A key pair is mathematically linked: what one key locks, only the other unlocks.
   - Common algorithms: RSA, ECC, ElGamal.

   </blockquote>
   </details>

34. **Which symmetric encryption standard is currently considered the most secure and widely adopted global benchmark?** *[nipu bhai mcq 520]*  
   (a) DES  
   (b) AES (Advanced Encryption Standard)  
   (c) RC4  
   (d) Caesar Cipher

   answer: b — AES (Advanced Encryption Standard)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) AES (Advanced Encryption Standard).** AES is the symmetric cipher chosen by the US NIST in 2001 to replace DES. It is used worldwide - in HTTPS, Wi-Fi WPA2/WPA3, disk encryption and VPNs - and no practical attack on full AES is known.

   A *symmetric cipher* uses one shared secret key for both encryption and decryption. AES is a *block cipher*: it works on 128-bit blocks and supports keys of 128, 192 or 256 bits. It was designed by two Belgian cryptographers, Joan Daemen and Vincent Rijmen, under the name *Rijndael*. It is fast in both software and hardware.

   **Why the other options are wrong:**
   - (a) DES uses only a 56-bit key and was broken by brute force in the late 1990s. It is no longer safe.
   - (c) RC4 is a stream cipher with known biases; it is banned in modern TLS.
   - (d) Caesar cipher is a classical letter-shift cipher with just 25 useful keys; it can be broken by hand.

   **Remember for the exam:**

   | Cipher | Type | Block | Key |
   |---|---|---|---|
   | DES | Block (Feistel) | 64 bits | 56 bits |
   | 3DES | Block | 64 bits | 112 / 168 bits |
   | AES | Block (SPN) | 128 bits | 128 / 192 / 256 bits |
   | Blowfish | Block | 64 bits | 32-448 bits |
   | RC4 | Stream | - | 40-2048 bits |

   - AES rounds: 10 (128-bit key), 12 (192-bit), 14 (256-bit).

   </blockquote>
   </details>

35. **A Caesar cipher is a:** *[nipu bhai mcq 521]*  
   (a) Transposition cipher  
   (b) Substitution cipher  
   (c) Hash function  
   (d) Public-key algorithm

   answer: b — Substitution cipher  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Substitution cipher.** The Caesar cipher replaces each letter with the letter a fixed number of places further down the alphabet. Replacing letters with other letters is what a *substitution cipher* does.

   Julius Caesar used a shift of 3: A becomes D, B becomes E, and so on, wrapping around so X becomes A. If we number letters A = 0 to Z = 25, then:
   - Encryption: $C = (P + k) \bmod 26$
   - Decryption: $P = (C - k) \bmod 26$

   Example with $k = 3$: `HELLO` becomes `KHOOR`. The positions of the letters stay the same; only the letters change.

   ![Caesar cipher with shift 3: each plain letter A, B, C, ... is moved three places right to D, E, F, wrapping around at the end of the alphabet](images/computer-network-security-caesar-cipher-shift.png)
   *Figure: Caesar cipher technique, shift of 3. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A transposition cipher keeps the same letters but changes their *order*. Caesar changes the letters, not their order.
   - (c) A hash function is one-way and gives a fixed-size output; Caesar can be reversed with the key.
   - (d) Caesar uses one shared key (the shift), so it is symmetric, not public-key.

   **Remember for the exam:**
   - Caesar: monoalphabetic substitution, only 25 useful keys, so it is easily broken by brute force or frequency analysis.
   - ROT13 is a Caesar cipher with shift 13.
   - Other substitution ciphers: Playfair, Vigenere (polyalphabetic), Hill, monoalphabetic.
   - Transposition ciphers: Rail Fence, Columnar.

   </blockquote>
   </details>

36. **In a transposition cipher, the main operation is to:** *[nipu bhai mcq 521]*  
   (a) Replace every letter  
   (b) Rearrange symbols  
   (c) Hash the message  
   (d) Generate a public key

   answer: b — Rearrange symbols  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Rearrange symbols.** A transposition cipher keeps every letter of the message but moves the letters to new positions. The order changes; the letters themselves do not.

   Think of it as shuffling the message using a rule that the receiver knows. A simple example is the *Rail Fence* cipher. Write `HELLOWORLD` in a zig-zag over 2 rows:

   ```text
   H . L . O . O . L .
   . E . L . W . R . D
   ```

   Read row 1 then row 2: `HLOOL` + `ELWRD` = `HLOOLELWRD`. The ciphertext has exactly the same letters as the plaintext, only in a different order. The receiver reverses the rule to get the message back. In a *columnar transposition*, the message is written in rows under a keyword and the columns are read out in the keyword's alphabetical order.

   **Why the other options are wrong:**
   - (a) Replacing every letter is what a *substitution* cipher (like Caesar) does.
   - (c) Hashing is a one-way fixed-size digest, not a cipher.
   - (d) Generating a public key is part of asymmetric cryptography (like RSA), not a classical transposition.

   **Remember for the exam:**

   | | Substitution | Transposition |
   |---|---|---|
   | What changes | The letters | The positions |
   | Letter frequencies | Change | Stay the same |
   | Examples | Caesar, Playfair, Vigenere, Hill | Rail Fence, Columnar |

   - Modern block ciphers mix both ideas: substitution gives *confusion*, permutation gives *diffusion* (Shannon).

   </blockquote>
   </details>

37. **Symmetric cryptography uses:** *[nipu bhai mcq 521]*  
   (a) One shared secret key  
   (b) No key  
   (c) Only a public key  
   (d) Three unrelated keys

   answer: a — One shared secret key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) One shared secret key.** In symmetric cryptography the sender and the receiver use the same secret key: one key locks the data and the same key unlocks it.

   Because both sides hold the same key, it must reach the receiver safely before any message is sent. This is called the *key distribution problem*. Symmetric ciphers are very fast, so they are used to encrypt large amounts of data. In real systems such as HTTPS, a public-key method (RSA or Diffie-Hellman) is used only to share a symmetric key, and then the symmetric key (for example, AES) encrypts the actual data.

   **Why the other options are wrong:**
   - (b) Every real cipher needs a key; without one, anyone who knows the algorithm could read the data.
   - (c) Using a public key (with a matching private key) is asymmetric cryptography.
   - (d) Symmetric ciphers do not use three unrelated keys. (Triple DES uses up to three keys, but they are all secret and shared by both sides.)

   **Remember for the exam:**

   | | Symmetric | Asymmetric |
   |---|---|---|
   | Keys | 1 shared secret key | Public + private key pair |
   | Speed | Fast | Slow |
   | Key sharing | Hard (must be secret) | Easy (public key is open) |
   | Examples | AES, DES, 3DES, Blowfish, RC4 | RSA, ECC, ElGamal, Diffie-Hellman |

   - Number of keys for n users: symmetric needs $n(n-1)/2$ keys; asymmetric needs $2n$ keys.

   </blockquote>
   </details>

38. **Which is a symmetric block cipher?** *[nipu bhai mcq 521]*  
   (a) RSA  
   (b) AES  
   (c) DSA  
   (d) SHA-3

   answer: b — AES  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) AES.** AES is a symmetric block cipher: the same secret key encrypts and decrypts, and the data is processed in fixed blocks of 128 bits.

   A *block cipher* cuts the message into equal-sized blocks and encrypts each block as a unit. (A *stream cipher*, in contrast, encrypts one bit or byte at a time.) AES takes a 128-bit block and a key of 128, 192 or 256 bits, and runs several rounds of substitution, shifting, mixing and key adding. The receiver runs the inverse steps with the same key.

   **Why the other options are wrong:**
   - (a) RSA is an asymmetric (public-key) algorithm based on factoring large numbers.
   - (c) DSA (Digital Signature Algorithm) is an asymmetric algorithm used only for signatures, not for encryption.
   - (d) SHA-3 is a hash function. It has no key and cannot be decrypted.

   **Remember for the exam:**
   - Symmetric block ciphers: AES, DES, 3DES, Blowfish, Twofish, IDEA.
   - Symmetric stream ciphers: RC4, ChaCha20.
   - Asymmetric: RSA, ECC, ElGamal, DSA, Diffie-Hellman.
   - Hash functions: MD5, SHA-1, SHA-2 (SHA-256, SHA-512), SHA-3.
   - Block cipher *modes*: ECB, CBC, CFB, OFB, CTR, GCM.

   </blockquote>
   </details>

39. **AES has a block size of:** *[nipu bhai mcq 521]*  
   (a) 64 bits  
   (b) 128 bits  
   (c) 192 bits  
   (d) 256 bits

   answer: b — 128 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 128 bits.** AES always encrypts data in blocks of 128 bits (16 bytes), no matter which key size is used.

   AES arranges each 16-byte block as a 4 x 4 grid of bytes called the *state*. Each round changes this state in four steps:
   - *SubBytes* - every byte is replaced using a lookup table (S-box).
   - *ShiftRows* - rows are rotated left by 0, 1, 2 and 3 bytes.
   - *MixColumns* - each column is mixed by a fixed matrix (skipped in the last round).
   - *AddRoundKey* - the state is XORed with a round key made from the main key.

   ![AES structure: plain text passes through rounds of SubBytes, ShiftRows, MixColumns and Add Round Key, and a last round without MixColumns, using round keys made from the cipher key](images/computer-network-security-aes-structure.webp)
   *Figure: Structure of AES rounds. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 64 bits is the block size of DES, 3DES and Blowfish, not AES.
   - (c) 192 bits is one of the AES *key* sizes, not the block size.
   - (d) 256 bits is also an AES *key* size. (The original Rijndael design allowed larger blocks, but the AES standard fixed the block at 128 bits.)

   **Remember for the exam:**

   | AES key size | Rounds | Block size |
   |---|---|---|
   | 128 bits | 10 | 128 bits |
   | 192 bits | 12 | 128 bits |
   | 256 bits | 14 | 128 bits |

   - AES is a substitution-permutation network (SPN), not a Feistel cipher like DES.

   </blockquote>
   </details>

40. **Which is NOT an AES key size?** *[nipu bhai mcq 521]*  
   (a) 128 bits  
   (b) 192 bits  
   (c) 256 bits  
   (d) 512 bits

   answer: d — 512 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 512 bits.** The AES standard allows only three key sizes: 128, 192 and 256 bits. A 512-bit key does not exist in AES.

   The key size sets how many rounds AES runs. A longer key gives more rounds and more security, but also a little more work. These three versions are often written as AES-128, AES-192 and AES-256. AES-256 is used for top-secret government data and is considered safe even against future quantum computers (which would weaken AES-128 to about 64-bit strength).

   **Why the other options are wrong:**
   - (a) 128 bits is a valid AES key size (AES-128, 10 rounds).
   - (b) 192 bits is a valid AES key size (AES-192, 12 rounds).
   - (c) 256 bits is a valid AES key size (AES-256, 14 rounds).

   **Remember for the exam:**
   - AES key sizes: 128 / 192 / 256 bits. Rounds: 10 / 12 / 14.
   - AES block size: always 128 bits.
   - 512 bits is the *output size* of SHA-512 and the *block size* of SHA-256 - do not confuse it with an AES key.
   - DES key: 56 bits (64 with parity). 3DES key: 112 or 168 bits.

   </blockquote>
   </details>

41. **Asymmetric cryptography uses:** *[nipu bhai mcq 521]*  
   (a) One secret key  
   (b) Public and private keys  
   (c) Only a password  
   (d) No keys

   answer: b — Public and private keys  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Public and private keys.** Asymmetric cryptography gives each user a pair of linked keys: a public key that anyone may know and a private key kept secret by the owner.

   The two keys are mathematically related, but you cannot work out the private key from the public key in any practical time. What one key encrypts, only the other key can decrypt. This solves the key-sharing problem of symmetric cryptography: you can publish your public key openly, and people can still send you secrets. The same key pair also allows *digital signatures*, which prove who sent a message.

   **Why the other options are wrong:**
   - (a) One shared secret key is symmetric cryptography (like AES or DES).
   - (c) A password is not a cryptographic key pair; passwords are usually turned into keys or hashes.
   - (d) No cryptosystem can work without keys.

   **Remember for the exam:**
   - Asymmetric algorithms: RSA (factoring), ECC (elliptic curves), ElGamal and Diffie-Hellman (discrete logarithm), DSA (signatures).
   - Asymmetric is slower than symmetric, so it is used for key exchange and signatures; symmetric encrypts the bulk data.
   - For n users: asymmetric needs $2n$ keys (one pair each); symmetric needs $n(n-1)/2$ keys.
   - Public keys are bound to identities by digital certificates (X.509) issued by a Certificate Authority.

   </blockquote>
   </details>

42. **RSA is an example of:** *[nipu bhai mcq 521]*  
   (a) Symmetric encryption  
   (b) Asymmetric cryptography  
   (c) Stream cipher only  
   (d) Hash function

   answer: b — Asymmetric cryptography  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Asymmetric cryptography.** RSA is a public-key algorithm: it uses a public key to encrypt (or verify) and a different private key to decrypt (or sign).

   RSA is named after its inventors Rivest, Shamir and Adleman (1977). Its security rests on the fact that multiplying two large prime numbers is easy, but splitting the product back into those primes (*factoring*) is extremely hard.

   Key generation in short:
   - Step 1: Pick two large primes $p$ and $q$; compute $n = p \times q$ and $\phi(n) = (p-1)(q-1)$.
   - Step 2: Choose $e$ with $\gcd(e, \phi(n)) = 1$. Public key = $(e, n)$.
   - Step 3: Find $d$ with $e \times d \equiv 1 \pmod{\phi(n)}$. Private key = $(d, n)$.
   - Encrypt: $C = M^e \bmod n$. Decrypt: $M = C^d \bmod n$.

   **Why the other options are wrong:**
   - (a) Symmetric encryption uses a single shared key, like AES or DES. RSA uses two different keys.
   - (c) RSA is not a stream cipher; it works on whole numbers smaller than $n$.
   - (d) A hash function is one-way and keyless; RSA can be reversed with the private key.

   **Remember for the exam:**
   - RSA uses: encryption, digital signatures, and key exchange (for example, in TLS).
   - Common RSA key sizes today: 2048 or 3072 bits.
   - ECC gives the same security with much smaller keys (a 256-bit ECC key is about as strong as a 3072-bit RSA key).

   </blockquote>
   </details>

43. **Which key should normally be kept secret in public-key cryptography?** *[nipu bhai mcq 521]*  
   (a) Public key  
   (b) Private key  
   (c) Session label  
   (d) Hash value

   answer: b — Private key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Private key.** In public-key cryptography the private key must stay secret with its owner; the public key can be shared with everyone.

   Public-key cryptography (also called *asymmetric cryptography*) gives each user a **key pair**: two keys that are mathematically linked. The **public key** is published openly, like a phone number. The **private key** is kept only by the owner, like the PIN of a bank card. Data locked with one key of the pair can only be unlocked with the other key. So if Alice wants to send a secret to Bob, she encrypts with Bob's public key, and only Bob's private key can decrypt it. If the private key leaks, anyone can read Bob's messages and sign in his name.

   Why the other options are wrong:
   - **(a) Public key** – it is meant to be shared freely; that is the whole idea.
   - **(c) Session label** – not a real cryptographic key term.
   - **(d) Hash value** – a hash (message digest) is a fingerprint of data, not a key, and is often sent openly.

   **Remember for the exam**

   | Purpose | Key used by sender | Key used by receiver |
   |---|---|---|
   | Confidentiality (secret message) | Receiver's **public** key | Receiver's **private** key |
   | Digital signature | Sender's **private** key | Sender's **public** key |

   - Symmetric cryptography uses **one shared secret key**; asymmetric uses a **public + private pair**.
   - Examples of asymmetric algorithms: RSA, ECC, Diffie-Hellman, ElGamal, DSA.
   - Public keys are bound to their owner by a **digital certificate** issued by a **Certificate Authority (CA)**.

   </blockquote>
   </details>

44. **A cryptographic hash function produces:** *[nipu bhai mcq 521]*  
   (a) A fixed-size digest  
   (b) A public/private pair  
   (c) A router address  
   (d) A compressed executable

   answer: a — A fixed-size digest  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A fixed-size digest.** A cryptographic hash function takes input of any length and always gives an output of the same fixed length, called a *digest* or *hash value*.

   A **hash function** is a one-way mathematical function. You can feed it one word or a whole movie file, and it returns a short fixed-length string. For example, SHA-256 always gives 256 bits, and MD5 always gives 128 bits. Even a tiny change in the input (one letter) produces a completely different digest. This is called the *avalanche effect*. Because the output looks random and cannot be turned back into the input, hashes are used to check data integrity and to store passwords safely.

   ![Five different inputs, from the word Fox to slightly changed sentences, each passed through a cryptographic hash function and giving a completely different fixed-length digest](images/computer-network-security-hash-function-integrity-check.webp)
   *Figure: A small change in the input gives a totally different fixed-size digest. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) A public/private pair** – that is made by the key-generation step of asymmetric cryptography, not by hashing.
   - **(c) A router address** – routing has nothing to do with hashing.
   - **(d) A compressed executable** – hashing is not compression; the digest cannot be expanded back to the original.

   **Remember for the exam**
   - **Pre-image resistance (one-way):** from a hash you cannot find the input.
   - **Second pre-image resistance:** given one input, you cannot find another input with the same hash.
   - **Collision resistance:** you cannot find any two inputs with the same hash.
   - Output sizes: MD5 = 128 bits, SHA-1 = 160 bits, SHA-256 = 256 bits, SHA-512 = 512 bits.
   - Hashing uses **no key**; a hash with a secret key is a **MAC/HMAC**.

   </blockquote>
   </details>

45. **Digital signature is a.** *[nipu bhai mcq 525]*  
   (a) Digital id, send as an attachment to a web page/e-mail/message  
   (b) Is used for verifying the attachments send using web  
   (c) Both a and b  
   (d) None of these

   answer: c — Both a and b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both a and b.** A digital signature is an electronic ID attached to a web page, e-mail or message, and it is used to verify that what was sent is genuine and unchanged.

   A **digital signature** is a mathematical stamp made with the sender's **private key**. The sender first hashes the message to get a short digest, then encrypts that digest with the private key. The result travels with the message as an attachment. The receiver uses the sender's **public key** to check it. If the check passes, the receiver knows two things: the message really came from that sender (*authentication*) and nobody changed it on the way (*integrity*). So statement (a) describes what it is, and statement (b) describes what it is used for. The wording of this book question is loose, but the standard key is "both".

   Why the other options are wrong:
   - **(a) alone** – correct but incomplete; it leaves out the verification purpose.
   - **(b) alone** – correct but incomplete; it leaves out what the signature is.
   - **(d) None of these** – wrong, because both statements are true.

   **Remember for the exam**
   - A digital signature gives **authentication, integrity and non-repudiation** (the sender cannot later deny sending). It does **not** give confidentiality by itself.
   - Signing uses the sender's **private key**; verifying uses the sender's **public key**.
   - The hash, not the whole message, is signed, because the hash is short and fast to process.
   - Common signature algorithms: **RSA, DSA, ECDSA**. The US standard is **DSS** (Digital Signature Standard).
   - In Bangladesh, digital signatures are given legal value by the **ICT Act 2006**.

   </blockquote>
   </details>

46. **How many algorithms digital signature consists of?** *[nipu bhai mcq 525]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3.** A digital signature scheme is made of three algorithms: key generation, signing, and signature verification.

   Each algorithm does one job:
   - **Key generation algorithm** – creates a matching key pair: a private key (kept secret) and a public key (shared).
   - **Signing algorithm** – takes the message and the private key. It hashes the message into a short digest and encrypts the digest with the private key. The output is the signature.
   - **Signature verifying algorithm** – takes the message, the signature and the public key. It decrypts the signature, hashes the received message again and compares the two digests. If they match, the signature is valid; if not, the message was changed or the signer is fake.

   ![Digital signature working: the sender hashes the message, encrypts the digest with the private key and sends message plus signature; the receiver decrypts the signature with the public key, recomputes the hash and compares the digests](images/computer-network-security-digital-signature-working.webp)
   *Figure: Working of a digital signature. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) 2** – leaves out one step; you cannot sign without first generating keys.
   - **(c) 4 and (d) 5** – there is no fourth or fifth standard algorithm. Hashing is a part of signing and verifying, not a separate algorithm.

   **Remember for the exam**
   - Sign with the **sender's private key**, verify with the **sender's public key**.
   - Services given: **authentication, integrity, non-repudiation**.
   - Algorithms used: **RSA, DSA, ECDSA**; US standard: **DSS (FIPS 186)**.
   - The public key is trusted because a **Certificate Authority** signs it inside a **digital certificate (X.509)**.

   </blockquote>
   </details>

47. **Which of the following is not a type of digital signature?** *[nipu bhai mcq 525]*  
   (a) Approval Signatures  
   (b) Non-Certified Signatures  
   (c) Visible Digital Signature  
   (d) Invisible Digital Signature

   answer: b — Non-Certified Signatures  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Non-Certified Signatures.** The usual list of digital signature types is Certified, Approval, Visible and Invisible; there is no type called "Non-Certified".

   Document software such as Adobe Acrobat groups digital signatures by how they are used:
   - **Certified signature** – used by the author of a document. It proves who created it and locks it, so later edits are detected. Such documents often show a blue ribbon at the top.
   - **Approval signature** – used to approve a document in a workflow, for example a manager signing off a form.
   - **Visible signature** – the signature appears on the page, like a handwritten signature, and is also digitally protected.
   - **Invisible signature** – nothing shows on the page, but the document still carries a digital signature that proves its origin and integrity.

   Why the other options are wrong:
   - **(a) Approval Signatures** – a real type, used for approving documents.
   - **(c) Visible Digital Signature** – a real type, shown on the page.
   - **(d) Invisible Digital Signature** – a real type, hidden but still verifiable.

   **Remember for the exam**
   - Types: **Certified, Approval, Visible, Invisible**.
   - A digital signature has **three algorithms**: key generation, signing, verification.
   - It provides **authentication, integrity and non-repudiation**.
   - Signing key = **sender's private key**; verifying key = **sender's public key**.

   </blockquote>
   </details>

48. **Which mode of operation for a block cipher has the characteristic that each possible block of plaintext has a defined corresponding cipher text value and vice versa?** *[nipu bhai mcq 527]*  
   (a) Foot printing  
   (b) Hash function  
   (c) Watermark  
   (d) Electronic code book

   answer: d — Electronic code book  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Electronic code book.** In ECB mode every plaintext block is encrypted on its own with the same key, so one plaintext block always maps to one fixed ciphertext block, just like looking up a word in a code book.

   A **block cipher** (such as AES or DES) encrypts data in fixed-size pieces called *blocks*. A **mode of operation** is the rule for handling a message that has many blocks. **ECB (Electronic Code Book)** is the simplest mode: split the message into blocks P1, P2, ... Pn and encrypt each block separately with key K. There is no chaining between blocks. Because of this, for a fixed key the mapping is like a huge fixed table: each possible plaintext block has exactly one ciphertext block and vice versa. That is why it is called a "code book". The weakness is that identical plaintext blocks give identical ciphertext blocks, so patterns in the data stay visible.

   ![ECB mode: each plaintext block P1 to Pn is encrypted separately with the same key K to give C1 to Cn, and decryption reverses each block separately](images/computer-network-security-ecb-mode-encryption.webp)
   *Figure: Electronic Code Book (ECB) mode. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Foot printing** – the first step of hacking: collecting information about a target.
   - **(b) Hash function** – produces a one-way digest; it is not a block cipher mode.
   - **(c) Watermark** – hides ownership marks inside media files.

   **Remember for the exam**

   | Mode | Needs IV? | Chaining? | Key point |
   |---|---|---|---|
   | ECB | No | No | Same plaintext block gives same ciphertext block |
   | CBC | Yes | Yes | Each block is XORed with previous ciphertext |
   | CFB | Yes | Yes | Turns block cipher into a stream cipher |
   | OFB | Yes | No (keystream) | Bit errors do not spread |
   | CTR | Nonce/counter | No | Fully parallel, very fast |

   </blockquote>
   </details>

49. **What is the name of the issuer of public key infrastructure certificates?** *[nipu bhai mcq 527]*  
   (a) Man in the middle  
   (b) Certificate authority  
   (c) Resource Access Control Facility  
   (d) Script kiddie

   answer: b — Certificate authority  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Certificate authority.** A Certificate Authority (CA) is the trusted organisation that issues digital certificates in a Public Key Infrastructure (PKI).

   A **Public Key Infrastructure (PKI)** is the whole system of rules, software and organisations that lets people trust public keys. The problem it solves is simple: how do you know a public key really belongs to "bank.com" and not to an attacker? The **CA** checks the owner's identity and then issues a **digital certificate**. The certificate contains the owner's name, the owner's public key, a validity period, a serial number, and the CA's own digital signature. Browsers already trust a list of root CAs, so they can check any certificate signed by them.

   Why the other options are wrong:
   - **(a) Man in the middle** – an attack where someone secretly sits between two parties; it is what PKI tries to prevent.
   - **(c) Resource Access Control Facility (RACF)** – an IBM mainframe access-control product, not a certificate issuer.
   - **(d) Script kiddie** – an unskilled attacker who uses ready-made tools.

   **Remember for the exam**
   - Certificate format standard: **X.509**.
   - **RA (Registration Authority)** checks identity on behalf of the CA; the CA signs the certificate.
   - Revoked certificates are listed in a **CRL** (Certificate Revocation List) or checked live with **OCSP**.
   - Examples of CAs: DigiCert, Let's Encrypt, GlobalSign. In Bangladesh, CAs are licensed by the **CCA** (Controller of Certifying Authorities).
   - HTTPS (SSL/TLS) depends on PKI certificates.

   </blockquote>
   </details>

50. **Which of the following was not a final contender in NIST's assessment of Data Encryption Standard, or DES, replacements?** *[nipu bhai mcq 528]*  
   (a) MARS  
   (b) RC6  
   (c) Rijndael  
   (d) Blowfish

   answer: d — Blowfish  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Blowfish.** The five finalists in NIST's competition to replace DES were MARS, RC6, Rijndael, Serpent and Twofish; Blowfish was not one of them.

   DES (Data Encryption Standard) uses only a 56-bit key, which became easy to break by brute force in the late 1990s. So in 1997 the US standards body **NIST** started an open contest for a new standard, the **Advanced Encryption Standard (AES)**. Fifteen algorithms were submitted. In 1999 NIST picked five finalists: **MARS** (IBM), **RC6** (RSA Laboratories), **Rijndael** (Joan Daemen and Vincent Rijmen), **Serpent** (Anderson, Biham, Knudsen) and **Twofish** (Bruce Schneier's team). In 2000–2001 Rijndael won and became AES. Blowfish is an older 1993 cipher by Bruce Schneier; its successor Twofish was the finalist, not Blowfish itself.

   Why the other options are wrong:
   - **(a) MARS** – it was a finalist.
   - **(b) RC6** – it was a finalist.
   - **(c) Rijndael** – it was a finalist and the winner.

   **Remember for the exam**
   - AES = Rijndael, block size **128 bits**, key **128/192/256 bits**, rounds **10/12/14**.
   - DES: 64-bit block, **56-bit** key, **16** rounds, Feistel structure.
   - **3DES** was the stop-gap between DES and AES.
   - Blowfish: 64-bit block, variable key 32–448 bits, by Bruce Schneier (1993).

   </blockquote>
   </details>

51. **Which encryption algorithm supplanted DES?** *[nipu bhai mcq 528]*  
   (a) Rijndael  
   (b) Kerberos  
   (c) Blowfish  
   (d) IPsec

   answer: a — Rijndael  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Rijndael.** Rijndael won NIST's AES competition and became the Advanced Encryption Standard, which replaced DES.

   DES had a short 56-bit key, so it could be cracked by brute force. NIST ran an open competition, and in 2001 it chose **Rijndael** (designed by Belgian cryptographers Joan Daemen and Vincent Rijmen) as the new standard, published as **FIPS 197**. Today "AES" and "Rijndael" refer to the same cipher. AES is a symmetric block cipher, which means the same secret key is used to encrypt and decrypt.

   Why the other options are wrong:
   - **(b) Kerberos** – an authentication protocol that uses tickets; it is not an encryption algorithm.
   - **(c) Blowfish** – a symmetric cipher by Bruce Schneier, but it was never chosen as the DES replacement.
   - **(d) IPsec** – a suite of protocols that secures IP packets; it uses ciphers such as AES but is not itself a cipher.

   **Remember for the exam**

   | Feature | DES | AES |
   |---|---|---|
   | Block size | 64 bits | 128 bits |
   | Key size | 56 bits | 128 / 192 / 256 bits |
   | Rounds | 16 | 10 / 12 / 14 |
   | Structure | Feistel network | Substitution-permutation network |
   | Status | Broken / withdrawn | Current standard |

   - **3DES** (Triple DES) was used as a temporary fix before AES.

   </blockquote>
   </details>

52. **What is the Diffie-Hellman key exchange vulnerable to?** *[nipu bhai mcq 528]*  
   (a) Snooping  
   (b) Man-in-the-middle attacks  
   (c) ROBOT attacks  
   (d) Phishing attacks

   answer: b — Man-in-the-middle attacks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Man-in-the-middle attacks.** Plain Diffie-Hellman has no authentication, so an attacker in the middle can swap the public values and set up a separate key with each side.

   **Diffie-Hellman** lets two people agree on a shared secret key over an open network. Both agree on public numbers p and g. Alice picks a secret a and sends $g^a \bmod p$; Bob picks a secret b and sends $g^b \bmod p$. Each side then computes the same key $g^{ab} \bmod p$. An eavesdropper who only listens cannot compute this key. But nothing proves *who* sent each public value. So an attacker (often called Eve or Mallory) intercepts Alice's value and sends her own to Bob, and does the same in the other direction. Now Alice shares one key with Eve and Bob shares another key with Eve. Eve decrypts, reads or changes every message, and re-encrypts it. Neither side notices.

   Why the other options are wrong:
   - **(a) Snooping** – just listening; Diffie-Hellman is designed to resist passive listening.
   - **(c) ROBOT attacks** – an attack on RSA encryption padding in TLS, not on Diffie-Hellman.
   - **(d) Phishing attacks** – tricking a person with fake e-mails or websites; it is a social attack, not a weakness of the algorithm.

   **Remember for the exam**
   - Diffie-Hellman (1976) is a **key exchange** method, not an encryption or signature algorithm.
   - Its security rests on the **discrete logarithm problem**.
   - Fix for MITM: **authenticate** the public values with **digital signatures or certificates** (as in TLS and IKE).
   - **Station-to-Station (STS)** protocol is an authenticated version of Diffie-Hellman.
   - **ECDH** is the elliptic-curve version.

   </blockquote>
   </details>

53. **What is a widely used privacy-ensuring program by individuals and corporations?** *[nipu bhai mcq 528]*  
   (a) Digital Signature Standard  
   (b) Online Certificate Status Protocol  
   (c) Secure HTTP  
   (d) Pretty Good Privacy

   answer: d — Pretty Good Privacy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Pretty Good Privacy.** PGP is a widely used encryption program that people and companies use to keep e-mails and files private and to sign them.

   **PGP (Pretty Good Privacy)** was written by Phil Zimmermann in 1991. It is a *hybrid* system. It encrypts the message with a fast one-time symmetric **session key**, then encrypts that session key with the receiver's **public key**. It can also add a **digital signature** so the receiver knows who sent the message and that it was not changed. The open standard version is **OpenPGP**, and **GnuPG (GPG)** is a free program that follows it. Instead of a central CA, PGP uses a **web of trust**: users sign each other's keys.

   Why the other options are wrong:
   - **(a) Digital Signature Standard (DSS)** – a US government standard that defines signature algorithms; it is not a privacy program.
   - **(b) Online Certificate Status Protocol (OCSP)** – checks whether a certificate has been revoked.
   - **(c) Secure HTTP (S-HTTP)** – an old protocol for securing web messages; it is not a general privacy program for files and e-mail.

   **Remember for the exam**
   - E-mail security standards: **PGP** and **S/MIME** (S/MIME uses X.509 certificates from CAs).
   - PGP services: confidentiality, authentication, compression (ZIP), e-mail compatibility (Radix-64), segmentation.
   - PGP trust model = **web of trust**; PKI trust model = **hierarchy of CAs**.
   - PGP author: **Phil Zimmermann (1991)**.

   </blockquote>
   </details>

54. **Until when will 2,048-bit RSA keys be sufficient?** *[nipu bhai mcq 528]*  
   (a) 2025  
   (b) 2030  
   (c) 2040  
   (d) Forever

   answer: b — 2030  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2030.** NIST guidance says a 2,048-bit RSA key gives about 112 bits of security, and 112-bit security is acceptable only up to the year 2030.

   **Key size** is the length of a cryptographic key in bits. A longer key means more possible keys, so brute-force guessing takes longer. Because RSA keys are attacked by factoring, RSA needs much longer keys than symmetric ciphers to give the same strength. The US standards body **NIST**, in its key-management guide **SP 800-57**, maps RSA-2048 to roughly **112-bit security strength** and says this level is fine **through 2030**. After that, at least 128-bit strength (RSA-3072 or a 256-bit elliptic-curve key) is advised. Newer NIST plans also move away from RSA altogether because future quantum computers could break it.

   Why the other options are wrong:
   - **(a) 2025** – too early; NIST still accepts 2,048-bit keys after 2025.
   - **(c) 2040** – too late; 112-bit strength is not approved that long.
   - **(d) Forever** – no key size is safe forever, because computing power keeps growing.

   **Remember for the exam**

   | Security strength | Symmetric key | RSA key | ECC key |
   |---|---|---|---|
   | 80 bits (weak) | 2TDEA | 1024 | 160 |
   | 112 bits | 3TDEA | **2048** | 224 |
   | 128 bits | AES-128 | 3072 | 256 |
   | 192 bits | AES-192 | 7680 | 384 |
   | 256 bits | AES-256 | 15360 | 512 |

   - RSA-1024 is no longer considered safe.

   </blockquote>
   </details>

55. **What is the name of the encryption/decryption key known only to the party or parties that exchange secret messages?** *[nipu bhai mcq 528]*  
   (a) E-signature  
   (b) Digital certificate  
   (c) Private key  
   (d) Security token

   answer: c — Private key  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Private key.** A key that is known only to the person or the parties who exchange secret messages is called a private key (also called a *secret key*).

   In cryptography a **key** is a value that controls how a cipher scrambles and unscrambles data. When a key must be hidden from everyone except the people who are allowed to read the messages, it is a **private key**. In symmetric encryption, the sender and receiver share this one key and keep it secret between them, so it is usually called the *secret key* or *private key*. In asymmetric encryption, each user's private key is known only to its owner. Either way, the key's strength depends on nobody else knowing it.

   Why the other options are wrong:
   - **(a) E-signature** – an electronic mark showing that someone agreed to a document; it is not an encryption key.
   - **(b) Digital certificate** – a public file that binds a public key to an owner; it is meant to be shared.
   - **(d) Security token** – a physical device or software item used for logging in (for example, an OTP generator); it is not the shared secret key itself.

   **Remember for the exam**
   - **Symmetric** = one shared secret key (AES, DES, 3DES, Blowfish, RC4).
   - **Asymmetric** = public key (shared) + private key (secret) (RSA, ECC, ElGamal, DSA).
   - For N users: symmetric needs **N(N−1)/2** keys; asymmetric needs **2N** keys.
   - If a private key is stolen, the matching certificate must be **revoked** (CRL / OCSP).

   </blockquote>
   </details>

56. **How long would a 10-bit message be after being encrypted by a stream cipher?** *[nipu bhai mcq 528]*  
   (a) 2 bits  
   (b) 5 bits  
   (c) 10 bits  
   (d) 20 bits

   answer: c — 10 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 10 bits.** A stream cipher encrypts one bit (or byte) at a time, so the ciphertext has exactly the same length as the plaintext.

   A **stream cipher** produces a long pseudo-random sequence of bits called a **keystream**, using the secret key. It then combines each plaintext bit with one keystream bit using **XOR** (exclusive OR: 0⊕0=0, 0⊕1=1, 1⊕0=1, 1⊕1=0). One plaintext bit goes in, one ciphertext bit comes out. No padding is added, because there are no blocks to fill.

   Small example with 4 bits:

   ```text
   Plaintext : 1 0 1 1
   Keystream : 0 1 1 0
   XOR       : 1 1 0 1   <- ciphertext, still 4 bits
   ```

   So a 10-bit message stays 10 bits.

   Why the other options are wrong:
   - **(a) 2 bits and (b) 5 bits** – encryption does not compress data; a shorter output would lose information and could not be decrypted.
   - **(d) 20 bits** – a stream cipher does not double the size. (Block ciphers may add padding up to a full block, but stream ciphers do not.)

   **Remember for the exam**
   - Stream cipher examples: **RC4, ChaCha20, Salsa20, A5/1** (GSM).
   - Block cipher examples: **AES, DES, 3DES, Blowfish**; they work on fixed blocks and may need padding.
   - The **one-time pad** is the perfect stream cipher: the key is truly random and as long as the message.
   - Never reuse the same keystream twice; XOR of two ciphertexts then reveals the XOR of the plaintexts.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) (I) only.** Only the sender S can use a birthday attack here, because only S holds the private key and can sign a message that collides with a fraudulent one. This is a GATE CS question and its official key is (I) only.

   A **birthday attack** tries to find a **collision**: two different messages with the same hash value. It is easier than it sounds. For an n-bit hash, about $2^{n/2}$ tries are enough to find *some* pair of matching messages (the same maths as the "birthday paradox" that 23 people very likely share a birthday). A digital signature signs only the **hash** of the message. So S can prepare two messages, a fair one m and a fraudulent one m', that have the same hash. S signs m and sends it. Later S can swap in m' and the signature is still valid, or S can deny what was signed.

   A third party or R cannot do this. They do not have S's private key, so they cannot sign their own pair. They could only replace m if they found a new message with the *same hash as the given m*. That is a **second pre-image** attack, which needs about $2^n$ tries, not $2^{n/2}$, so it is not a birthday attack.

   Why the other options are wrong:
   - **(a) (I) and (II) only** – the third party cannot pick both colliding messages before signing.
   - **(c) (II) only** – the third party is the one who cannot do it.
   - **(d) (II) and (III) only** – neither the third party nor R holds S's private key.

   **Remember for the exam**
   - Birthday attack effort on an n-bit hash: **$2^{n/2}$**; second pre-image effort: **$2^n$**.
   - A 128-bit hash (MD5) gives only about **64-bit** collision resistance.
   - **Collision resistance** is the property that stops birthday attacks.

   </blockquote>
   </details>

58. **Suppose that everyone in a group of N people wants to communicate secretly with the N-1 others using a symmetric key cryptographic system. The communication between any two persons should not be decode able by the others in the group. The number of keys required in the system as a whole to satisfy the confidentiality requirement is** *[nipu bhai mcq 529]*  
   (a) 2N  
   (b) N(N-1)  
   (c) N(N-1)/2  
   (d) (N-1)^2

   answer: c — N(N-1)/2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) N(N-1)/2.** Every pair of people needs its own secret key, and the number of pairs in a group of N people is N(N-1)/2.

   In **symmetric-key cryptography** the same key is used to encrypt and decrypt. If A and B share a key, nobody else must know it, otherwise others could read their messages. So each pair of people needs a separate key. Counting the pairs:

   - Person 1 makes a key with each of the other N−1 people.
   - Doing this for all N people gives N(N−1) keys, but every key has been counted twice (the A–B key is also the B–A key).
   - So the real count is **N(N−1)/2**.

   Example: N = 4 people → 4 × 3 / 2 = **6 keys** (AB, AC, AD, BC, BD, CD). For N = 100 → 100 × 99 / 2 = 4,950 keys. This fast growth is called the *key distribution problem*.

   Why the other options are wrong:
   - **(a) 2N** – this is the count for **asymmetric** (public-key) cryptography, where each person has one public and one private key.
   - **(b) N(N-1)** – counts every key twice.
   - **(d) (N-1)^2** – has no meaning for this problem.

   **Remember for the exam**

   | System | Keys for N users | Example N = 10 |
   |---|---|---|
   | Symmetric (pairwise) | N(N−1)/2 | 45 |
   | Asymmetric (key pairs) | 2N | 20 |
   | Symmetric with a KDC | N (one key per user with the KDC) | 10 |

   - A **KDC** (Key Distribution Center, used in Kerberos) solves the problem by giving each user one key shared with the KDC.

   </blockquote>
   </details>

59. **Which one of the following is not an application hash function?** *[nipu bhai mcq 530]*  
   (a) One-way password file  
   (b) Key wrapping  
   (c) Virus Detection  
   (d) Intrusion detection

   answer: b — Key wrapping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Key wrapping.** Key wrapping means encrypting one key with another key, which is a job for a symmetric cipher such as AES, not for a hash function.

   A **hash function** turns any data into a fixed-size fingerprint (digest) and cannot be reversed. Its typical uses all rely on "same data → same fingerprint":
   - **One-way password file** – the system stores only the hash of each password. At login it hashes the typed password and compares.
   - **Virus detection** – store the hash of each program file; if a virus changes the file, the hash no longer matches. Antivirus tools also match hashes of known malware.
   - **Intrusion detection** – store hashes of important system files and check them regularly to spot files an intruder has changed.

   **Key wrapping** is different. To store or send a secret key safely, you *encrypt* it with a key-encryption key (for example with the **AES Key Wrap** algorithm). The wrapped key must later be *decrypted* to get the original key back. A hash cannot do this, because a hash cannot be reversed.

   Why the other options are wrong:
   - **(a) One-way password file** – a classic hash application.
   - **(c) Virus detection** – uses file hashes to detect changes.
   - **(d) Intrusion detection** – uses file hashes to detect tampering.

   **Remember for the exam**
   - Hash applications: message authentication (MAC/HMAC), **digital signatures**, password storage, virus and intrusion detection, pseudo-random number generation.
   - Hashing is **one-way and keyless**; encryption is **two-way and keyed**.
   - Salting a password hash defeats **rainbow-table** attacks.

   </blockquote>
   </details>

60. **Public key encryption/decryption is not preferred because** *[nipu bhai mcq 530]*  
   (a) it is slow  
   (b) it is hardware/software intensive  
   (c) it has a high computational load  
   (d) all of the mentioned

   answer: d — all of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the mentioned.** Public-key encryption is slow, needs a lot of computing power from hardware and software, and has a high computational load, so it is not used for bulk data.

   Public-key (asymmetric) algorithms such as RSA work with very large numbers, often 2,048 bits or more. Encrypting means raising these huge numbers to large powers and taking remainders (*modular exponentiation*). This is far heavier than the simple substitutions and XOR steps inside a symmetric cipher such as AES. In practice RSA can be hundreds to thousands of times slower than AES. That is why real systems use a **hybrid** approach: public-key cryptography is used only to exchange or protect a small symmetric **session key**, and that fast symmetric key encrypts the actual data. HTTPS (TLS), PGP and S/MIME all work this way.

   Why the other options are not the single answer:
   - **(a) it is slow** – true, but it is only one of the reasons.
   - **(b) it is hardware/software intensive** – true, but also only one reason.
   - **(c) it has a high computational load** – true, but again only one reason. Since all three are true, (d) is the best answer.

   **Remember for the exam**
   - Symmetric: fast, good for bulk data, but key sharing is hard.
   - Asymmetric: slow, but solves key distribution and enables digital signatures.
   - **Hybrid encryption** = asymmetric for the key + symmetric for the data.
   - Typical sizes: AES-128/256 vs RSA-2048/3072 for similar real-world security.

   </blockquote>
   </details>

61. **Which of the following public key distribution systems is most secure?** *[nipu bhai mcq 530]*  
   (a) Public-Key Certificates  
   (b) Public announcements  
   (c) Publicly available directories  
   (d) Public-Key authority

   answer: a — Public-Key Certificates  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Public-Key Certificates.** Certificates signed by a trusted Certificate Authority are the most secure of the four classic ways to distribute public keys.

   Textbooks (Stallings) list four ways to share public keys, from weakest to strongest:
   - **Public announcement** – a user simply broadcasts the key (for example on a forum). Anyone can fake such an announcement and claim to be someone else.
   - **Publicly available directory** – a trusted body keeps a directory of name–key entries. Better, but if the directory is hacked, entries can be changed.
   - **Public-key authority** – the directory is tightly controlled, and every key request is answered by a message signed by the authority. Secure, but the authority must be online for every lookup, so it becomes a bottleneck and a single target.
   - **Public-key certificates** – a Certificate Authority signs a certificate that binds a name to a public key. Anyone can check the signature with the CA's public key, without contacting the CA each time, and nobody can change the certificate without breaking the signature.

   Some readers argue a public-key authority is equally tight, but the standard answer for this question is certificates.

   Why the other options are wrong:
   - **(b) Public announcements** – easiest to forge.
   - **(c) Publicly available directories** – open to tampering and impersonation.
   - **(d) Public-Key authority** – secure but less practical; the online authority is a bottleneck.

   **Remember for the exam**
   - Certificate standard: **X.509**; issuer: **CA**; identity checker: **RA**.
   - Certificate contents: owner name, public key, validity period, serial number, issuer name, CA's signature.
   - Revocation: **CRL** or **OCSP**.

   </blockquote>
   </details>

62. **Symmetric encryption is also known as** *[nipu bhai mcq 531]*  
   (a) Public key encryption  
   (b) Asymmetric encryption  
   (c) Conventional encryption  
   (d) Hybrid encryption

   answer: c — Conventional encryption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Conventional encryption.** Symmetric encryption is also called conventional encryption (and also secret-key or single-key encryption), because it was the only kind of encryption before public-key cryptography appeared in 1976.

   In **symmetric encryption**, the sender and receiver share one secret key. The same key encrypts the plaintext and decrypts the ciphertext. For thousands of years, from the Caesar cipher to DES, every cipher worked like this, so it became the "conventional" or traditional kind. William Stallings' textbooks use the name *conventional encryption* for it. Its main problem is how to share the secret key safely in the first place.

   Why the other options are wrong:
   - **(a) Public key encryption** – this is asymmetric encryption, with two different keys.
   - **(b) Asymmetric encryption** – the opposite of symmetric; it uses a public key and a private key.
   - **(d) Hybrid encryption** – a mix of both: asymmetric to exchange the key, symmetric for the data.

   **Remember for the exam**

   | Point | Symmetric (conventional) | Asymmetric (public key) |
   |---|---|---|
   | Keys | One shared secret key | Public + private key pair |
   | Speed | Fast | Slow |
   | Keys for N users | N(N−1)/2 | 2N |
   | Examples | AES, DES, 3DES, Blowfish, RC4 | RSA, ECC, ElGamal, DSA, Diffie-Hellman |
   | Main use | Bulk data | Key exchange, digital signatures |

   - Other names for symmetric: **secret-key, single-key, private-key, shared-key** encryption.

   </blockquote>
   </details>

63. **Which cryptographic method is commonly used to ensure data integrity?** *[nipu bhai mcq 532]*  
   (a) Symmetric encryption  
   (b) Public key encryption  
   (c) Hashing  
   (d) Steganography

   answer: c — Hashing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Hashing.** Hashing is the standard way to check data integrity: if even one bit of the data changes, its hash changes too.

   **Data integrity** means the data has not been changed, by accident or by an attacker. To check it, the sender computes a **hash** (a short fixed-size fingerprint such as a SHA-256 digest) of the data and sends or stores it with the data. The receiver computes the hash again on what it received. If the two hashes match, the data is unchanged. If they differ, something was modified. Software download sites show SHA-256 checksums for exactly this reason. For protection against an attacker who could also replace the hash, a keyed hash (**HMAC**) or a **digital signature** is used.

   Why the other options are wrong:
   - **(a) Symmetric encryption** – mainly provides **confidentiality** (secrecy), not a change check.
   - **(b) Public key encryption** – also mainly for confidentiality and key exchange; integrity comes from signatures, which themselves use hashing.
   - **(d) Steganography** – hides a message inside another file (such as an image); it is about hiding, not about detecting changes.

   **Remember for the exam**

   | Security goal | Main tool |
   |---|---|
   | Confidentiality | Encryption (AES, RSA) |
   | Integrity | Hashing (SHA-2, SHA-3), MAC/HMAC |
   | Authentication | Passwords, MAC, digital signature, certificates |
   | Non-repudiation | Digital signature |
   | Availability | Redundancy, backups, DDoS protection |

   - MD5 and SHA-1 are now considered broken for collision resistance; use SHA-256 or SHA-3.

   </blockquote>
   </details>

64. **Which process converts plaintext into ciphertext?** *[nipu bhai mcq 520]*  
   (a) Decryption  
   (b) Encryption  
   (c) Hashing only  
   (d) Routing

   answer: b — Encryption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Encryption.** Encryption is the process that turns readable plaintext into unreadable ciphertext using an algorithm and a key.

   **Plaintext** is the original readable message, such as "PAY 500". **Ciphertext** is the scrambled form, such as "X9#kP2q". **Encryption** uses a cipher algorithm and a key to change plaintext into ciphertext, so that anyone who intercepts it cannot understand it. **Decryption** is the reverse: with the right key, ciphertext is turned back into plaintext.

   Why the other options are wrong:
   - **(a) Decryption** – does the opposite: ciphertext to plaintext.
   - **(c) Hashing only** – makes a one-way fixed-size digest that cannot be turned back; it is not called ciphertext and cannot be decrypted.
   - **(d) Routing** – choosing a path for packets in a network; nothing to do with cryptography.

   **Remember for the exam**
   - Encryption: plaintext → ciphertext. Decryption: ciphertext → plaintext.
   - **Cryptography** = the science of making codes; **cryptanalysis** = breaking them; **cryptology** = both together.
   - Encryption protects **confidentiality**.
   - Two families: **symmetric** (one key) and **asymmetric** (public/private key pair).

   </blockquote>
   </details>

65. **Which of the following statement is/are FALSE?** *[nipu bhai mcq 493]*  
   (i) A firewall acts as a packet filter inspecting all the packets entering the local network.
   (ii) Digital signatures do not provide no repudiation.
   (iii) Asymmetric cryptography uses both public and private keys.

   (a) Only (ii) and (iii)  
   (b) Only (ii)  
   (c) (iii) Only  
   (d) None of the above

   answer: b — Only (ii)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Only (ii).** Statement (ii) is false because digital signatures *do* provide non-repudiation; statements (i) and (iii) are true.

   Check each statement:
   - **(i) A firewall acts as a packet filter inspecting all the packets entering the local network – TRUE.** A firewall sits between a private network and the outside world. In its basic form (a *packet-filtering firewall*) it checks every packet's header (source and destination IP address, port, protocol) against a set of rules, and allows or blocks the packet.
   - **(ii) Digital signatures do not provide non-repudiation – FALSE.** *Non-repudiation* means the sender cannot later deny sending a message. A digital signature is made with the sender's private key, which only the sender holds. So a valid signature proves the sender made it. Non-repudiation is one of the main services of digital signatures.
   - **(iii) Asymmetric cryptography uses both public and private keys – TRUE.** Each user has a key pair: a public key that anyone can know and a private key kept secret.

   Why the other options are wrong:
   - **(a) Only (ii) and (iii)** – (iii) is true, so it should not be in the false list.
   - **(c) (iii) only** – (iii) is true, and the real false statement (ii) is missed.
   - **(d) None of the above** – wrong, because (ii) is false.

   **Remember for the exam**
   - Digital signature services: **authentication, integrity, non-repudiation** (not confidentiality).
   - Firewall types: **packet filter**, **stateful inspection**, **application-level gateway (proxy)**, **circuit-level gateway**, **next-generation firewall**.
   - Packet filters work at the **network layer** (and look at transport-layer ports); proxies work at the **application layer**.

   </blockquote>
   </details>

66. **Cryptography primarily deals with:** *[nipu bhai mcq 520]*  
   (a) Data compression  
   (b) Secure communication  
   (c) Database normalization  
   (d) CPU scheduling

   answer: b — Secure communication  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Secure communication.** Cryptography is the study of techniques that keep communication and data secure when an attacker might be watching.

   The word comes from Greek *kryptos* (hidden) and *graphein* (to write), so it means "hidden writing". Cryptography gives tools such as encryption, hashing and digital signatures. Together they protect messages so that only the right person can read them (*confidentiality*), nobody can change them unnoticed (*integrity*), the receiver knows who sent them (*authentication*), and the sender cannot deny sending them (*non-repudiation*).

   Why the other options are wrong:
   - **(a) Data compression** – reduces file size (ZIP, JPEG); it is a different field.
   - **(c) Database normalization** – organising tables to reduce redundancy in a DBMS.
   - **(d) CPU scheduling** – an operating-system topic about which process runs next.

   **Remember for the exam**
   - **Cryptography** = making codes; **cryptanalysis** = breaking codes; **cryptology** = both.
   - Goals: **confidentiality, integrity, authentication, non-repudiation**.
   - Types: **symmetric** (AES, DES), **asymmetric** (RSA, ECC), **hash functions** (SHA-2, MD5).
   - **Steganography** hides the *existence* of a message; cryptography hides its *meaning*.

   </blockquote>
   </details>

67. **On comparing AES with DES, which of the following functions from DES does not have an equivalent AES function?** *[nipu bhai mcq 529]*  
   (a) f function  
   (b) permutation p  
   (c) swapping of halves  
   (d) XOR of subkey with function f

   answer: c — swapping of halves  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) swapping of halves.** DES swaps its left and right halves in every round because it is a Feistel cipher; AES does not split the block into halves, so it has no swap step.

   **DES** uses a **Feistel structure**. Each 64-bit block is split into a left half L and a right half R (32 bits each). In every round, the right half goes through the round function **f** (expansion, XOR with the round subkey, S-box substitution, permutation P). The output is XORed with the left half, and then the two halves are **swapped**. This is repeated 16 times.

   **AES** uses a **substitution-permutation network**. The whole 128-bit block is treated as a 4×4 grid of bytes called the *state*, and all of it is changed in every round by four steps: **SubBytes**, **ShiftRows**, **MixColumns** and **AddRoundKey**. Since there are no halves, there is nothing to swap.

   Why the other options are wrong (each has an AES counterpart):
   - **(a) f function** – its substitution part matches AES **SubBytes** (both use S-boxes).
   - **(b) permutation P** – matches the mixing done by AES **ShiftRows** and **MixColumns**.
   - **(d) XOR of subkey with function f** – matches AES **AddRoundKey**, which XORs the round key with the state.

   **Remember for the exam**

   | Feature | DES | AES |
   |---|---|---|
   | Structure | Feistel | Substitution-permutation network |
   | Block | 64 bits | 128 bits |
   | Key | 56 bits | 128 / 192 / 256 bits |
   | Rounds | 16 | 10 / 12 / 14 |
   | Works on | Half the block per round | Whole block per round |

   </blockquote>
   </details>

68. **What is a one-way password file?** *[nipu bhai mcq 530]*  
   (a) A scheme in which the password is jumbled and stored  
   (b) A scheme in which the password is XOR with a key and stored  
   (c) A scheme in which the hash of the password is stored  
   (d) A scheme in which the password is passed through a PRF, which is then stored

   answer: c — A scheme in which the hash of the password is stored  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A scheme in which the hash of the password is stored.** In a one-way password file the system never stores the real password; it stores only its hash.

   When you create an account, the system runs your password through a **one-way hash function** and saves only the result. When you log in, it hashes what you type and compares the new hash with the stored one. If they match, you are let in. Because a hash cannot be reversed, an attacker who steals the password file does not directly get the passwords. Modern systems also add a random value called a **salt** to each password before hashing, so that two users with the same password get different hashes and pre-computed **rainbow tables** become useless.

   Why the other options are wrong:
   - **(a) Password jumbled and stored** – jumbling (scrambling the letters) can be undone, so it is not one-way.
   - **(b) Password XORed with a key and stored** – this is reversible encryption; anyone who gets the key gets every password.
   - **(d) Password passed through a PRF, then stored** – a PRF (pseudo-random function) normally uses a secret key, and the standard definition of a one-way password file is about storing the hash.

   **Remember for the exam**
   - Hash applications: **one-way password file, virus detection, intrusion detection**, message authentication, digital signatures.
   - **Salt** defeats rainbow tables; **slow hashes** (bcrypt, scrypt, Argon2, PBKDF2) slow down brute force.
   - In Linux, password hashes are kept in **/etc/shadow**, not /etc/passwd.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) i) and iv).** Statement i) is false because the block size is 128 **bits**, not 128 bytes, and statement iv) is false because ECB uses the **same key** for every block, not a new random key per block.

   **ECB (Electronic Code Book)** is the simplest block cipher mode. The message is split into blocks, and each block is encrypted on its own with the same key. Check each statement:
   - **i) Plaintext is broken into blocks of 128 bytes – FALSE.** The block size depends on the cipher: 64 bits for DES and 128 **bits** (16 bytes) for AES. 128 bytes is wrong.
   - **ii) Blocks can be swapped, repeated or replaced without the recipient noticing – TRUE.** Each block is independent, so an attacker can cut, copy or reorder ciphertext blocks, and every block still decrypts correctly.
   - **iii) Good for short data – TRUE.** ECB is fine for very short data, such as encrypting a single key that fits in one block.
   - **iv) Each block encrypted with a randomly generated key – FALSE.** One key is used for all blocks. That is exactly why identical plaintext blocks give identical ciphertext blocks.

   Why the other options are wrong:
   - **(a) i) only** – misses false statement iv).
   - **(b) ii) and iii)** – these two are true statements.
   - **(d) i) ii) and iv)** – wrongly includes ii), which is true.

   **Remember for the exam**
   - ECB: no IV, no chaining, same key, patterns leak (the famous "ECB penguin" image).
   - **CBC** fixes this by XORing each plaintext block with the previous ciphertext block (first block uses an **IV**).
   - **CTR** and **OFB** turn a block cipher into a stream cipher; CTR can run fully in parallel.
   - An error in one ECB ciphertext block affects only that one block.

   </blockquote>
   </details>

70. **Which cryptography approach is most often used by today's internet businesses and users?** *[nipu bhai mcq 527]*  
   (a) Public key infrastructure  
   (b) Output feedback  
   (c) Encrypting File System  
   (d) Single sign-on

   answer: a — Public key infrastructure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Public key infrastructure.** PKI, with its certificates and Certificate Authorities, is the cryptography approach that almost every internet business and user relies on every day, for example in HTTPS.

   **PKI (Public Key Infrastructure)** is a system of Certificate Authorities, digital certificates, policies and software that lets strangers trust each other's public keys. When you open a bank's website over HTTPS, the site sends its **X.509 certificate**. Your browser checks the CA's signature on it, then uses the site's public key to set up a shared session key (the TLS handshake). After that, fast symmetric encryption protects the data. PKI also supports signed e-mail (S/MIME), code signing, VPNs and online document signing.

   Why the other options are wrong:
   - **(b) Output feedback (OFB)** – just one mode of operation of a block cipher, not an overall approach.
   - **(c) Encrypting File System (EFS)** – a Windows feature that encrypts files on an NTFS disk; it is limited to one operating system.
   - **(d) Single sign-on (SSO)** – an authentication method that lets one login open many applications; it is not a cryptography approach.

   **Remember for the exam**
   - PKI parts: **CA** (issues and signs), **RA** (verifies identity), **certificates (X.509)**, **CRL/OCSP** (revocation), certificate repository.
   - HTTPS = HTTP over **TLS** (port **443**); TLS uses PKI for authentication.
   - PKI uses **asymmetric** cryptography for keys and signatures and **symmetric** cryptography for bulk data.

   </blockquote>
   </details>

## Security Principles (CIA Triad) (34)

1. **The CIA triad stands for** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Control, Identity, Access  
   (b) Cipher, Integrity, Authentication  
   (c) Confidentiality, Identity, Authorization  
   (d) Confidentiality, Integrity, Availability

   answer: d — Confidentiality, Integrity, Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Confidentiality, Integrity, Availability.** The CIA triad is the basic model of information security, made of three goals: confidentiality, integrity and availability.

   ![The CIA triad shown as a triangle with three parts: Confidentiality, Integrity and Availability](images/computer-network-security-cia-triad.webp)
   *Figure: The CIA triad. Source: GeeksforGeeks.*

   - **Confidentiality** – only authorised people can read the data. Protected by encryption, access control and passwords.
   - **Integrity** – the data stays accurate and is not changed without permission. Protected by hashing, MACs and digital signatures.
   - **Availability** – the data and systems are ready when authorised users need them. Protected by backups, redundant hardware, failover systems and DDoS protection.

   Every security control and every attack can be linked to one of these three goals. For example, eavesdropping attacks confidentiality, message tampering attacks integrity, and a DoS attack attacks availability.

   Why the other options are wrong:
   - **(a) Control, Identity, Access** – these are access-management words, not the triad.
   - **(b) Cipher, Integrity, Authentication** – mixes a tool (cipher) with other goals.
   - **(c) Confidentiality, Identity, Authorization** – only Confidentiality is right; identity and authorization are access-control ideas.

   **Remember for the exam**

   | Goal | Typical attack | Typical defence |
   |---|---|---|
   | Confidentiality | Sniffing, eavesdropping | Encryption, access control |
   | Integrity | Tampering, MITM modification | Hashing, MAC, digital signature |
   | Availability | DoS / DDoS, hardware failure | Backups, redundancy, load balancing |

   - The opposite model is **DAD**: Disclosure, Alteration, Destruction.
   - An extended model adds **authentication** and **non-repudiation**.

   </blockquote>
   </details>

2. **Encryption mainly protects which goal of the CIA Triad?** *[nipu bhai mcq clouditorg exam]*  
   (a) Accounting  
   (b) Confidentiality  
   (c) Availability  
   (d) Integrity

   answer: b — Confidentiality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Confidentiality.** Encryption turns data into unreadable ciphertext so that only someone with the right key can read it, which is exactly the goal of confidentiality.

   **Confidentiality** means keeping information secret from people who are not allowed to see it. **Encryption** scrambles plaintext into ciphertext using a key. If an attacker steals the encrypted file or captures the network traffic, all they see is meaningless data. Only the holder of the correct key can decrypt it. For example, HTTPS encrypts your password while it travels to a bank's website.

   Why the other options are wrong:
   - **(a) Accounting** – keeping logs of what users do (the third "A" of AAA: Authentication, Authorization, Accounting); it is not part of the CIA triad.
   - **(c) Availability** – keeping systems up and reachable; encryption does not stop a server from crashing or being flooded.
   - **(d) Integrity** – making sure data is not changed; this is mainly protected by **hashing**, MACs and digital signatures. Plain encryption alone does not reliably detect changes.

   **Remember for the exam**
   - Encryption → **Confidentiality**.
   - Hashing, MAC, digital signature → **Integrity**.
   - Backups, redundancy, anti-DDoS → **Availability**.
   - Digital signature → also **authentication** and **non-repudiation**.
   - **AAA** = Authentication, Authorization, Accounting (used by RADIUS and TACACS+).

   </blockquote>
   </details>

3. **Which of the following is NOT one of the three goals of the CIA Triad?** *[nipu bhai mcq clouditorg exam]*  
   (a) Availability  
   (b) Authorization  
   (c) Integrity  
   (d) Confidentiality

   answer: b — Authorization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Authorization.** The CIA Triad has only three goals: Confidentiality, Integrity and Availability. Authorization is an access-control step, not one of the three goals.

   The **CIA Triad** is the most popular model for planning information security in an organization. Every security control tries to protect at least one of its three goals:

   - **Confidentiality** – only allowed people can read the data.
   - **Integrity** – the data stays correct and is not changed without permission.
   - **Availability** – the data and systems are ready to use when allowed users need them.

   ![CIA Triad diagram showing its three goals: Confidentiality, Integrity and Availability arranged as a triangle](images/computer-network-security-cia-triad.webp)
   *Figure: The CIA Triad. Source: GeeksforGeeks.*

   **Authorization** means deciding *what* a user may do after the system knows who the user is (for example, read-only or read-and-write). It is a *tool* that helps protect confidentiality and integrity, but it is not a goal of the triad itself.

   **Why the other options are wrong:**
   - (a) Availability – the "A" of CIA.
   - (c) Integrity – the "I" of CIA.
   - (d) Confidentiality – the "C" of CIA.

   **Remember for the exam:**

   | Goal | Protects against | Typical control |
   |---|---|---|
   | Confidentiality | Disclosure / snooping | Encryption, passwords, access control |
   | Integrity | Unauthorized change | Hashing, digital signature, file permissions |
   | Availability | Downtime, DoS | Backup, redundancy, UPS, load balancing |

   - The CIA Triad is sometimes written **AIC** so it is not confused with the US Central Intelligence Agency.
   - The opposite model, used to describe attacks, is **DAD**: Disclosure, Alteration, Destruction/Denial.
   - AAA (Authentication, Authorization, Accounting) is a *different* model about access control.

   </blockquote>
   </details>

4. **An attacker secretly changes the balance in a bank record. Which CIA goal is violated?** *[nipu bhai mcq clouditorg exam]*  
   (a) Integrity  
   (b) Authentication  
   (c) Confidentiality  
   (d) Availability

   answer: a — Integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Integrity.** Secretly changing a bank balance is an unauthorized change to data, and protecting data from unauthorized change is exactly what integrity means.

   **Integrity** means data stays accurate, complete and unchanged unless an authorized person changes it in an authorized way. If an attacker edits a balance from 5,000 to 50,000, the data is no longer trustworthy, even though nobody may have "stolen" or "leaked" it. Banks protect integrity with access control, audit logs, checksums and hashing.

   **Why the other options are wrong:**
   - (b) Authentication – proving *who* a user is. It is not one of the three CIA goals, and the attack here is about changed data.
   - (c) Confidentiality – broken when data is *read* or *disclosed* by the wrong person, not when it is changed.
   - (d) Availability – broken when the system or data cannot be *used* (for example, a server crash or DoS attack).

   **Remember for the exam:**
   - Reading data you should not see → **Confidentiality** violated (e.g. sniffing, shoulder surfing).
   - Changing data you should not change → **Integrity** violated (e.g. tampering, man-in-the-middle modification).
   - Stopping users from using the data → **Availability** violated (e.g. DoS, ransomware, power cut).
   - Tools for integrity: hash functions (MD5, SHA), MAC, digital signatures, file permissions, audit trails.

   </blockquote>
   </details>

5. **Regular backups and redundant servers mainly support which CIA goal?** *[nipu bhai mcq clouditorg exam]*  
   (a) Non-repudiation  
   (b) Integrity  
   (c) Confidentiality  
   (d) Availability

   answer: d — Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Availability.** Backups and redundant (extra, standby) servers keep data and services usable even when a disk fails or a server goes down, which is the goal of availability.

   **Availability** means authorized users can reach the system and its data whenever they need them. A **backup** is a copy of data kept somewhere else so it can be restored after loss. **Redundancy** means having spare hardware (extra servers, disks in RAID, extra network links) that takes over automatically when the main one fails. Both reduce downtime.

   **Why the other options are wrong:**
   - (a) Non-repudiation – stops a sender from denying a message they sent; achieved with digital signatures, not backups.
   - (b) Integrity – keeps data correct and unchanged; achieved with hashing, checksums and permissions.
   - (c) Confidentiality – keeps data secret; achieved with encryption and access control.

   **Remember for the exam – controls that support availability:**
   - Data backup (often off-site, following the 3-2-1 rule: 3 copies, 2 media, 1 off-site)
   - Redundant servers, failover clusters, RAID disks
   - UPS and generators for power
   - Load balancers and DDoS protection
   - Disaster Recovery (DR) site and Business Continuity Plan (BCP)

   </blockquote>
   </details>

6. **Which comes first in a secure login process?** *[nipu bhai mcq clouditorg exam]*  
   (a) Authorization, then authentication  
   (b) Both at the same time  
   (c) Neither is needed  
   (d) Authentication, then authorization

   answer: d — Authentication, then authorization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Authentication, then authorization.** A system must first know *who you are* (authentication) before it can decide *what you are allowed to do* (authorization).

   **Authentication** is the process of proving identity. You type a username and password, scan a fingerprint or enter an OTP, and the system checks it. **Authorization** comes next: the system looks at your role or permissions and decides which files, pages or actions you can use. For example, after you log in to internet banking (authentication), you can see only your own accounts and not the bank manager's admin panel (authorization). Authorization without authentication makes no sense, because the system would not know whose permissions to apply.

   **Why the other options are wrong:**
   - (a) Authorization first – impossible, since permissions depend on a known identity.
   - (b) Both at the same time – they are separate steps in a fixed order.
   - (c) Neither is needed – any secure login needs both.

   **Remember for the exam:**

   | | Authentication | Authorization |
   |---|---|---|
   | Question | Who are you? | What can you do? |
   | Order | First | Second |
   | Based on | Password, OTP, biometrics, certificate | Roles, permissions, policies (ACL, RBAC) |
   | Example protocol | Kerberos, OpenID Connect | OAuth 2.0 |

   - **AAA** = Authentication, Authorization, Accounting (accounting = logging what the user did).

   </blockquote>
   </details>

7. **A DoS attack mainly affects which goal of the CIA triad?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Authentication  
   (b) Integrity  
   (c) Availability  
   (d) Confidentiality

   answer: c — Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Availability.** A Denial of Service (DoS) attack floods a server or network with fake traffic so that real users cannot use the service. Stopping legitimate use is a direct attack on availability.

   In a **DoS attack**, one attacker sends so many requests (or such malformed requests) that the target runs out of bandwidth, memory or CPU. A **DDoS** (Distributed DoS) does the same from thousands of infected computers called a *botnet*. Usually no data is stolen or changed; the damage is that the website, ATM network or online banking is down.

   **Why the other options are wrong:**
   - (a) Authentication – about proving identity; DoS does not try to log in as someone else.
   - (b) Integrity – about unauthorized data change; a pure DoS does not alter data.
   - (d) Confidentiality – about data disclosure; a pure DoS does not read secret data.

   **Remember for the exam:**
   - Common DoS/DDoS types: SYN flood, ICMP (ping) flood, UDP flood, Ping of Death, Smurf attack, HTTP flood.
   - Defences: firewalls and rate limiting, load balancers, CDN/DDoS scrubbing services, redundancy.
   - Attack → CIA goal: **sniffing/eavesdropping → Confidentiality**, **tampering/MITM modification → Integrity**, **DoS/DDoS, ransomware → Availability**.

   </blockquote>
   </details>

8. **An attacker secretly changes the transaction amount while a message is in transit. This is an active attack that violates** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Non-repudiation only  
   (b) Confidentiality  
   (c) Availability  
   (d) Integrity

   answer: d — Integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Integrity.** Changing the transaction amount while the message travels is an unauthorized modification of data, so integrity is violated.

   An **active attack** is one where the attacker changes the data or the system (modification, masquerade, replay, DoS). A **passive attack** only watches or copies data (eavesdropping, traffic analysis) and does not change it. Here the attacker sits in the middle, alters the amount from, say, 1,000 to 10,000, and forwards it — a classic *message modification* attack. The receiver gets a message that is not what the sender sent, which is the definition of lost integrity. Hashes, MACs and digital signatures let the receiver detect such changes.

   **Why the other options are wrong:**
   - (a) Non-repudiation only – non-repudiation stops a sender denying a message; the main harm here is the altered data, and "only" makes it clearly wrong.
   - (b) Confidentiality – would be violated if the attacker merely *read* the message; the question stresses *changing* it.
   - (c) Availability – the message still arrives, so the service is not denied.

   **Remember for the exam:**

   | Attack | Active / Passive | CIA goal hit |
   |---|---|---|
   | Eavesdropping, traffic analysis | Passive | Confidentiality |
   | Modification of message | Active | Integrity |
   | Masquerade (fake identity) | Active | Authenticity / Integrity |
   | Replay | Active | Integrity / Authenticity |
   | Denial of Service | Active | Availability |

   - Passive attacks are hard to *detect*, so we *prevent* them (encryption). Active attacks are hard to *prevent*, so we *detect* them (hash, MAC).

   </blockquote>
   </details>

9. **Which of the following represents the three standard categories of authentication factors?** *[nipu bhai mcq 518]*  
   (a) Something you know, something you have, something you are  
   (b) Username, Password, Email  
   (c) PIN, Smart Card, Security Guard  
   (d) Encryption, Hashing, Salting

   answer: a — Something you know, something you have, something you are  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Something you know, something you have, something you are.** These are the three standard classes of authentication factors used in every security textbook.

   An **authentication factor** is a type of proof a user gives to show who they are:

   - **Something you know** (knowledge factor) – password, PIN, answer to a security question.
   - **Something you have** (possession factor) – phone that receives an OTP, smart card, hardware token.
   - **Something you are** (inherence factor) – biometrics such as fingerprint, face, iris or voice.

   **Multi-factor authentication (MFA)** combines factors from *different* classes. An ATM card plus PIN is two-factor (have + know). A password plus a PIN is **not** two-factor, because both are "something you know".

   **Why the other options are wrong:**
   - (b) Username, Password, Email – username and email are identifiers, not proofs; only the password is a factor.
   - (c) PIN, Smart Card, Security Guard – a security guard is a physical control, not an authentication factor class.
   - (d) Encryption, Hashing, Salting – these are cryptographic techniques for protecting data, not ways a user proves identity.

   **Remember for the exam:**
   - Some books add two more factors: **somewhere you are** (location/IP) and **something you do** (typing rhythm, signature).
   - 2FA / 2-step verification = two factors from different classes, e.g. password + OTP.
   - Biometrics are the strongest of the three but cannot be "changed" if stolen, unlike a password.

   </blockquote>
   </details>

10. **Installing an Uninterruptible Power Supply (UPS) in a bank server room primarily protects which security objective?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Authentication

   answer: c — Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Availability.** A UPS keeps servers running during a power cut, so the system stays up and usable. Keeping systems usable is the goal of availability.

   A **UPS (Uninterruptible Power Supply)** is a battery unit that instantly supplies power when the mains electricity fails. It gives the server enough time to keep working until a generator starts, or to shut down safely without data loss. Without it, a power outage would make the bank's services unreachable.

   **Why the other options are wrong:**
   - (a) Confidentiality – about keeping data secret; a UPS does not hide or encrypt anything.
   - (b) Integrity – about stopping unauthorized changes; a UPS does not check or protect data content (it only indirectly avoids corruption from sudden shutdown).
   - (d) Authentication – about verifying identity; not related to power.

   **Remember for the exam – physical and environmental controls for availability:**
   - UPS and backup generators (power)
   - Air conditioning and fire suppression in the server room
   - Redundant servers, RAID, clustering, failover
   - Regular backups and a Disaster Recovery site
   - Threats to availability: power failure, hardware failure, natural disaster, DoS/DDoS, ransomware.

   </blockquote>
   </details>

11. **In general how many key elements constitute the entire security structure?** *[nipu bhai mcq 513]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: d — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4.** In this question set (taken from the Sanfoundry "Elements of Security" MCQs), the security structure is built on four key elements: **confidentiality, integrity, authenticity and availability**.

   The famous **CIA Triad** lists only three goals: Confidentiality, Integrity and Availability. Many books and exam sets add a fourth element, **authenticity**, which means being sure that data really comes from the claimed source and that a user is who they say they are. The question asks about the *"entire security structure"* in general, and the source it comes from counts these four elements. So the expected answer is 4. Be careful: if a question asks *"how many goals are in the CIA Triad"*, the answer is 3.

   **Why the other options are wrong:**
   - (a) 1 – security cannot be described by a single property.
   - (b) 2 – too few; even the basic model has three.
   - (c) 3 – correct only for the CIA Triad itself, not for the four-element structure this question means.

   **Remember for the exam:**

   | Model | Elements | Count |
   |---|---|---|
   | CIA Triad | Confidentiality, Integrity, Availability | 3 |
   | Four key elements | CIA + Authenticity | 4 |
   | Parkerian Hexad (Donn Parker, 1998) | CIA + Possession/Control, Authenticity, Utility | 6 |
   | AAA (access control) | Authentication, Authorization, Accounting | 3 |

   - Non-repudiation (a sender cannot deny sending) is another common add-on, provided by digital signatures.

   </blockquote>
   </details>

12. **This is the model designed for guiding the policies of Information security within a company, firm or organization. What is "this" referred to here?** *[nipu bhai mcq 514]*  
   (a) Confidentiality  
   (b) Non-repudiation  
   (c) CIA Triad  
   (d) Authenticity

   answer: c — CIA Triad  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) CIA Triad.** The CIA Triad is the model used to guide information security policies in a company or organization.

   A **security model** is a framework that tells an organization what it must protect and why. The **CIA Triad** is by far the most popular one. It says every security policy should protect three things: **Confidentiality** (data is secret from outsiders), **Integrity** (data is correct and unaltered) and **Availability** (data and systems are usable when needed). When a company writes rules for passwords, backups or encryption, each rule can be linked to one of these three goals.

   **Why the other options are wrong:**
   - (a) Confidentiality – only *one* goal inside the model, not the model itself.
   - (b) Non-repudiation – a property (sender cannot deny sending), not a policy model.
   - (d) Authenticity – also a single property, not a complete model.

   **Remember for the exam:**
   - CIA is also written **AIC** to avoid confusion with the Central Intelligence Agency.
   - The attacker's view of CIA is **DAD**: Disclosure (vs Confidentiality), Alteration (vs Integrity), Destruction/Denial (vs Availability).
   - Other models: **Parkerian Hexad** (adds possession, authenticity, utility), **AAA** (Authentication, Authorization, Accounting), **Bell–LaPadula** (confidentiality: "no read up, no write down"), **Biba** (integrity: "no read down, no write up").

   </blockquote>
   </details>

13. **When you use the word ______ it means you are protecting your data from getting disclosed.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authentication  
   (d) Availability

   answer: a — Confidentiality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Confidentiality.** Confidentiality means protecting data from being disclosed (shown or leaked) to people who are not allowed to see it.

   **Confidentiality** is about secrecy and privacy. Your bank PIN, medical record or exam result should be visible only to the right people. Common ways to protect confidentiality are encryption (turning data into unreadable ciphertext), passwords, biometric checks, OTPs and access control lists. A breach of confidentiality happens through things like eavesdropping on a network, shoulder surfing, a stolen laptop or a data leak.

   **Why the other options are wrong:**
   - (b) Integrity – about preventing unauthorized *changes*, not disclosure.
   - (c) Authentication – about proving *who* a user is; it helps confidentiality but is not the goal itself.
   - (d) Availability – about keeping data *usable* when needed, the opposite concern of hiding it.

   **Remember for the exam – keyword → goal:**
   - disclose, leak, secret, privacy, eavesdrop → **Confidentiality**
   - modify, alter, tamper, accurate → **Integrity**
   - access when needed, uptime, backup, DoS → **Availability**
   - origin, genuine source → **Authenticity**
   - cannot deny sending → **Non-repudiation**

   </blockquote>
   </details>

14. **______ means the protection of data from modification by unauthorised users.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authentication  
   (d) Non-repudiation

   answer: b — Integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Integrity.** Integrity means protecting data from being modified by unauthorized users, so what the receiver gets is exactly what the sender sent or stored.

   **Integrity** keeps data accurate, complete and trustworthy. It covers two situations: data at rest (in a database or file) must not be changed without permission, and data in transit (moving over a network) must not be altered on the way. Integrity is protected by file permissions and access control (to stop changes) and by hash functions, checksums, MACs and digital signatures (to detect changes).

   **Why the other options are wrong:**
   - (a) Confidentiality – hides data from unauthorized *readers*; it does not stop changes.
   - (c) Authentication – proves the identity of a user or sender.
   - (d) Non-repudiation – stops a sender from denying that they sent a message.

   **Remember for the exam:**
   - Integrity tools: **MD5, SHA-1, SHA-256** (hash), **HMAC** (keyed hash), **digital signature**, **CRC/checksum** (accidental errors only).
   - Integrity threats: tampering, man-in-the-middle modification, viruses that alter files, unauthorized database updates.
   - Encryption alone gives confidentiality, **not** integrity.

   </blockquote>
   </details>

15. **______ of information means, only authorised users are capable of accessing the information.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Non-repudiation  
   (d) Availability

   answer: a — Confidentiality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Confidentiality.** The key word is *"only"*: making sure *only* authorized users can access information means keeping it away from everyone else, which is confidentiality.

   **Confidentiality** is defined in standard references as the property that information is not made available or disclosed to unauthorized people. In simple words: only the right people can see it. **Availability**, on the other hand, is defined as information being accessible and usable *when needed* by authorized users — it is about the data being *ready*, not about *restricting* who sees it. Note: the original question bank (Sanfoundry) keys this as *availability*, reading "capable of accessing" as "able to reach the data". The textbook definitions support confidentiality, because the sentence stresses that **no one else** can access it.

   **Why the other options are wrong:**
   - (b) Integrity – about preventing unauthorized changes, not access.
   - (c) Non-repudiation – about a sender not being able to deny an action.
   - (d) Availability – about authorized users being *able* to use data on time; it does not say anything about keeping others out.

   **Remember for the exam – spot the wording:**
   - "**only** authorized users can access / read / view" → Confidentiality
   - "authorized users can access **when needed** / **timely and reliable** access" → Availability
   - "cannot be **modified** by unauthorized users" → Integrity
   - "assures the information is from the **original source**" → Authenticity

   </blockquote>
   </details>

16. **Why these 4 elements (confidentiality, integrity, authenticity & availability) are considered fundamental?** *[nipu bhai mcq 515]*  
   (a) They help understanding hacking better  
   (b) They are key elements to a security breach  
   (c) They help understands security and its components better  
   (d) They help to understand the cyber-crime better

   answer: c — They help understands security and its components better  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) They help understand security and its components better.** Confidentiality, integrity, authenticity and availability are called fundamental because they are the basic pillars from which every part of security can be explained.

   Think of these four elements as the building blocks of security. Any security control can be explained by which element it protects: encryption protects confidentiality, hashing protects integrity, digital certificates protect authenticity, and backups protect availability. Because every policy, tool and attack can be mapped to these pillars, they give a clear way to understand security and its components.

   **Why the other options are wrong:**
   - (a) Understanding hacking better – the elements describe what to *protect*, not how hacking works.
   - (b) Key elements to a security breach – they are what a breach *violates*, not elements that make up a breach.
   - (d) Understanding cyber-crime better – cyber-crime is a legal and social topic; the four elements describe security goals.

   **Remember for the exam:**

   | Element | Means | Example control |
   |---|---|---|
   | Confidentiality | Only authorized people see data | Encryption, passwords |
   | Integrity | Data is not altered without permission | Hash, file permissions |
   | Authenticity | Data/user is genuine, from the real source | Digital certificate, signature |
   | Availability | Data is usable when needed | Backup, UPS, redundancy |

   </blockquote>
   </details>

17. **This helps in identifying the origin of information and authentic user. This referred to here as ______** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authenticity  
   (d) Availability

   answer: c — Authenticity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Authenticity.** Authenticity is the element that confirms where information really came from and that a user is genuine.

   **Authenticity** means the data, message or user is real and is what it claims to be. For example, when you get an email from your bank, authenticity asks: *did the bank really send this, or is it a phishing email with a fake sender?* Authenticity is checked using passwords and biometrics (for users) and digital signatures, digital certificates and MACs (for messages and websites). When your browser shows the padlock for a bank website, a certificate has proved the site's authenticity.

   **Why the other options are wrong:**
   - (a) Confidentiality – keeps information secret; it does not prove its origin.
   - (b) Integrity – checks that data was not changed; it does not by itself prove who created it.
   - (d) Availability – keeps information usable when needed.

   **Remember for the exam:**
   - **Authenticity** = genuine origin. **Authentication** = the *process* of verifying identity (e.g. login).
   - **Non-repudiation** goes one step further: the sender cannot later *deny* sending the message.
   - A **digital signature** gives authenticity + integrity + non-repudiation together.
   - A **MAC** gives authenticity + integrity, but not non-repudiation (both sides share the same key).

   </blockquote>
   </details>

18. **Which of these is not a proper method of maintaining confidentiality?** *[nipu bhai mcq 516]*  
   (a) Biometric verification  
   (b) ID and password based verification  
   (c) 2-factor authentication  
   (d) switching off the phone

   answer: d — switching off the phone  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) switching off the phone.** Turning off a phone is not a real security method; it just stops you using the device. Proper confidentiality methods control *who* can access data.

   **Confidentiality** is protected by mechanisms that let only authorized users in, such as:
   - **Biometric verification** – fingerprint, face or iris scan.
   - **ID and password** – the most common login check.
   - **2-factor authentication (2FA)** – a second proof, such as an OTP sent to your phone, on top of the password.
   - **Encryption** – data is unreadable without the key.

   Switching off the phone does not protect data stored on it or in the cloud, and the data is still unprotected the moment it is switched on again. It is not a security control at all.

   **Why the other options are wrong (they ARE proper methods):**
   - (a) Biometric verification – a strong "something you are" check.
   - (b) ID and password – a standard "something you know" check.
   - (c) 2-factor authentication – combines two different factor types for stronger protection.

   **Remember for the exam:**
   - Confidentiality controls: encryption, access control lists (ACL), authentication (password, biometrics, OTP, 2FA), data classification, physical locks.
   - Confidentiality threats: eavesdropping, sniffing, shoulder surfing, social engineering, phishing, stolen devices.

   </blockquote>
   </details>

19. **Data integrity gets compromised when ______ and ______ are taken control off.** *[nipu bhai mcq 516]*  
   (a) Access control, file deletion  
   (b) Network, file permission  
   (c) Access control, file permission  
   (d) Network, system

   answer: c — Access control, file permission  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Access control, file permission.** Integrity is lost when an attacker gets control of access control and file permissions, because these are what decide who may change data.

   **Access control** decides which users can reach a system or resource. **File permission** decides what each user can do with a file — read, write (modify) or execute. If an attacker takes over either one, they can give themselves *write* rights and then change or delete data freely. That is a direct loss of **integrity**, which means data is changed only by authorized people in authorized ways.

   **Why the other options are wrong:**
   - (a) Access control, file deletion – file deletion is an *action* an attacker might do, not a control that protects integrity.
   - (b) Network, file permission – "network" is too broad; it is not a specific integrity control.
   - (d) Network, system – both are general terms, not the specific mechanisms that guard data against change.

   **Remember for the exam:**
   - Integrity is **protected** by: access control, file permissions, user access controls, version control, audit logs.
   - Integrity is **verified** by: checksums, hash functions (SHA), MACs, digital signatures.
   - In Linux, permissions are r (read), w (write), x (execute); the **w** bit is the one that matters for integrity.

   </blockquote>
   </details>

20. **One common way to maintain data availability is ______** *[nipu bhai mcq 516]*  
   (a) Data clustering  
   (b) Data backup  
   (c) Data recovery  
   (d) Data Altering

   answer: b — Data backup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Data backup.** Keeping backup copies of data is the most common way to make sure data is still available after loss, damage or disaster.

   **Availability** means data can be used whenever authorized users need it. A **data backup** is a copy of data stored separately from the original — often in another building or city, or in the cloud — so a fire, flood, disk failure or ransomware attack does not wipe out the only copy. When something goes wrong, the data is restored from the backup and work continues.

   **Why the other options are wrong:**
   - (a) Data clustering – a data-mining technique that groups similar records; it is not an availability control.
   - (c) Data recovery – the act of getting data back *after* loss; it depends on having backups and is a reaction, not the common preventive way.
   - (d) Data altering – changing data; this threatens integrity rather than helping availability.

   **Remember for the exam:**
   - **3-2-1 backup rule:** 3 copies of data, on 2 different media, with 1 copy off-site.
   - Backup types: **Full** (everything), **Incremental** (changes since the last backup of any type), **Differential** (changes since the last full backup).
   - Other availability tools: RAID, redundant servers, UPS, load balancing, Disaster Recovery site.

   </blockquote>
   </details>

21. **Which objective ensures that unauthorized users cannot read information?** *[nipu bhai mcq 520]*  
   (a) Integrity  
   (b) Confidentiality  
   (c) Availability  
   (d) Routing

   answer: b — Confidentiality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Confidentiality.** Confidentiality is the objective that stops unauthorized users from reading (seeing) information.

   **Confidentiality** keeps data secret from anyone who is not allowed to see it. The main tool is **encryption**: data is turned into unreadable ciphertext, and only someone with the right key can turn it back into plaintext. Access control (passwords, roles) adds another layer by stopping unauthorized users from even opening the data.

   **Why the other options are wrong:**
   - (a) Integrity – about stopping or detecting *changes*, not reading.
   - (c) Availability – about data being usable on time by authorized users.
   - (d) Routing – a networking function (choosing a path for packets), not a security objective.

   **Remember for the exam:**
   - Symmetric encryption (one shared key): DES, 3DES, AES. Asymmetric (public/private key pair): RSA, ECC.
   - Encryption gives confidentiality; hashing gives integrity; digital signatures give authenticity, integrity and non-repudiation.
   - A passive attack such as eavesdropping or sniffing threatens confidentiality.

   </blockquote>
   </details>

22. **Which objective concerns detecting unauthorized modification?** *[nipu bhai mcq 521]*  
   (a) Integrity  
   (b) Confidentiality  
   (c) Non-repudiation  
   (d) Compression

   answer: a — Integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Integrity.** Integrity is the security objective concerned with preventing and detecting unauthorized modification of data.

   **Integrity** means data stays exactly as it was created or sent unless an authorized person changes it. To *detect* modification, the sender computes a **hash** (a short fixed-size fingerprint of the data) and sends it with the message. The receiver computes the hash again; if the two values differ, the data was changed. A keyed hash (**MAC**) or a **digital signature** also stops an attacker from simply recomputing the hash after tampering.

   **Why the other options are wrong:**
   - (b) Confidentiality – about preventing unauthorized *reading*, not change.
   - (c) Non-repudiation – about the sender not being able to deny sending a message.
   - (d) Compression – reduces data size; it is not a security objective.

   **Remember for the exam:**
   - **Checksum / CRC** detects accidental errors only; an attacker can recompute it.
   - **Hash (MD5, SHA-1, SHA-256)** detects changes, but needs a safe channel for the hash itself.
   - **MAC / HMAC** (hash + shared secret key) gives integrity + message authentication.
   - **Digital signature** (hash + sender's private key) gives integrity + authentication + non-repudiation.

   </blockquote>
   </details>

23. **A digital signature is a mathematical technique which validates?** *[nipu bhai mcq 525]*  
   (a) authenticity  
   (b) integrity  
   (c) Non-repudiation  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A digital signature proves who sent a message (authenticity), proves it was not changed (integrity), and stops the sender from later denying it (non-repudiation).

   A **digital signature** uses asymmetric (public-key) cryptography. The sender passes the message through a **hash function** to get a short **message digest**, then encrypts that digest with their **private key**. The result is the signature, sent with the message. The receiver decrypts the signature with the sender's **public key** to get the original digest, hashes the received message again, and compares the two.

   ![Digital signature flow: sender hashes the message, encrypts the digest with the private key, receiver decrypts with the public key and compares digests](images/computer-network-security-digital-signature-working.webp)
   *Figure: How a digital signature is created and verified. Source: GeeksforGeeks.*

   - If the digests match, the message was **not changed** → integrity.
   - Only the real sender has the private key, so the signature proves the **sender's identity** → authenticity.
   - Since only the sender could have made it, the sender **cannot deny** it later → non-repudiation.

   **Why the single options are incomplete:** (a), (b) and (c) are each true, but a digital signature gives all three together, so "All of the above" is the best answer.

   **Remember for the exam:**
   - Sign with the **sender's private key**; verify with the **sender's public key**.
   - Encrypt for secrecy with the **receiver's public key**; decrypt with the **receiver's private key**.
   - A digital signature does **not** give confidentiality by itself.
   - Algorithms: RSA, DSA, ECDSA. A **digital certificate** (issued by a Certificate Authority) binds a public key to its owner.

   </blockquote>
   </details>

24. **Which of the following is an objective of network security?** *[nipu bhai mcq 527]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Confidentiality, integrity and availability are together the three main objectives of network security, known as the CIA Triad.

   ![CIA Triad diagram showing its three goals: Confidentiality, Integrity and Availability arranged as a triangle](images/computer-network-security-cia-triad.webp)
   *Figure: The CIA Triad. Source: GeeksforGeeks.*

   - **Confidentiality** – sensitive data on the network can be read only by authorized users. Protected with encryption (TLS, VPN, IPsec) and access control.
   - **Integrity** – data is accurate and not tampered with while stored or while travelling across the network. Protected with hashes, MACs and digital signatures.
   - **Availability** – network resources and services are working whenever legitimate users need them. Protected with redundancy, backups and DDoS defences.

   Since each listed option is a real objective, the complete answer is "All of the above".

   **Why a single option is incomplete:** (a), (b) and (c) are each one part of the triad; choosing only one leaves out the other two objectives.

   **Remember for the exam:**

   | Goal | Attack that breaks it | Network control |
   |---|---|---|
   | Confidentiality | Sniffing, eavesdropping, MITM | Encryption (SSL/TLS, IPsec, VPN) |
   | Integrity | Message modification, replay | Hash, MAC, digital signature |
   | Availability | DoS, DDoS, cable cut | Firewall, IPS, redundancy, load balancer |

   </blockquote>
   </details>

25. **To check integrity of a message, or document, receiver creates the-** *[nipu bhai mcq 531]*  
   (a) Hash table  
   (b) Hash tag  
   (c) Hypertext  
   (d) Fingerprint

   answer: b — Hash tag  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Hash tag.** To check integrity, the receiver runs the same hash function on the received message to create a new hash value (also called a *message digest* or *tag*) and compares it with the one the sender attached.

   A **cryptographic hash function** (such as SHA-256) takes a message of any size and produces a short, fixed-size output called a **digest**. Even a one-letter change in the message gives a completely different digest. The process works like this:

   - Step 1: The sender computes the hash of the message and sends the message plus this hash value (the tag).
   - Step 2: The receiver computes a new hash from the message it received.
   - Step 3: If the new hash equals the received hash, the message is unchanged; if not, it was altered.

   ![Cryptographic hash function turning inputs into fixed-size digests; a one-letter change in the input gives a completely different digest](images/computer-network-security-hash-function-integrity.webp)
   *Figure: A small change in the message gives a totally different digest. Source: GeeksforGeeks.*

   In Forouzan's textbook, the digest is described as the *electronic equivalent of a fingerprint*. The question's wording mixes these terms, but the thing the receiver actually *creates* is the hash value, so (b) is the intended key.

   **Why the other options are wrong:**
   - (a) Hash table – a data structure for fast key lookup, not an integrity check.
   - (c) Hypertext – linked text used on the web (HTML); unrelated.
   - (d) Fingerprint – only an *analogy* for the digest used with paper documents; the receiver does not literally create a fingerprint.

   **Remember for the exam:**
   - Hash digest = message digest = fingerprint (analogy) = **MDC** (Modification Detection Code).
   - **MDC** proves integrity only; **MAC** (hash + secret key) proves integrity and the sender's identity.
   - Digest sizes: MD5 = 128 bits, SHA-1 = 160 bits, SHA-256 = 256 bits.

   </blockquote>
   </details>

26. **Encryption and decryption provide secrecy, or confidentiality, but not** *[nipu bhai mcq 531]*  
   (a) Authentication  
   (b) Integrity  
   (c) Privacy  
   (d) All of the above

   answer: b — Integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Integrity.** Encryption and decryption keep a message secret (confidentiality), but they do not by themselves prove that the message was not changed. That property, integrity, needs a hash, MAC or digital signature.

   **Encryption** turns plaintext into ciphertext so that an eavesdropper cannot read it. But an attacker can still flip bits in the ciphertext, cut parts out or replay old ciphertext. The receiver will decrypt it into *some* text without knowing it was tampered with. This is why Forouzan's textbook states that the cryptosystems studied so far give *secrecy or confidentiality, but not integrity*. To add integrity, the sender attaches a **message digest** (hash) or a **MAC** (hash with a secret key), and the receiver checks it.

   **Why the other options are wrong:**
   - (a) Authentication – the textbook statement this question comes from names integrity as the missing property; message authentication is added later using a MAC.
   - (c) Privacy – privacy is another word for secrecy/confidentiality, which encryption *does* provide.
   - (d) All of the above – wrong, because encryption does provide privacy.

   **Remember for the exam:**

   | Mechanism | Confidentiality | Integrity | Authentication | Non-repudiation |
   |---|---|---|---|---|
   | Encryption | Yes | No | No | No |
   | Hash (MDC) | No | Yes | No | No |
   | MAC / HMAC | No | Yes | Yes | No |
   | Digital signature | No | Yes | Yes | Yes |

   </blockquote>
   </details>

27. **Digest created by a hash function is normally called a** *[nipu bhai mcq 531]*  
   (a) Modification detection code (MDC)  
   (b) Modify authentication connection  
   (c) Message authentication control  
   (d) Message authentication cipher

   answer: a — Modification detection code (MDC)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Modification detection code (MDC).** The digest produced by a cryptographic hash function is called a Modification Detection Code because its job is to detect any change (modification) in a message.

   A **hash function** compresses a message of any length into a short, fixed-size value called a **message digest**. When this digest is used to check that a message has not been altered, it is called an **MDC**. The sender creates an MDC and sends it along with the message. The receiver creates a new MDC from the received message and compares the two. If they match, the message was not changed. An MDC alone does not prove *who* sent the message, so the MDC itself must travel over a safe channel.

   **Why the other options are wrong:**
   - (b) Modify authentication connection – a made-up term; it does not exist in cryptography.
   - (c) Message authentication control – a distortion of *Message Authentication Code (MAC)*, which is a different thing (a keyed hash).
   - (d) Message authentication cipher – also not a real term; a cipher is an encryption algorithm, not a digest.

   **Remember for the exam:**

   | | MDC | MAC |
   |---|---|---|
   | Full form | Modification Detection Code | Message Authentication Code |
   | Uses a secret key? | No (keyless hash) | Yes (shared secret key) |
   | Gives | Integrity only | Integrity + message authentication |
   | Example | SHA-256 digest | HMAC-SHA256 |

   </blockquote>
   </details>

28. **When data must arrive at receiver exactly as they were sent, its called** *[nipu bhai mcq 531]*  
   (a) Message Confidentiality  
   (b) Message Integrity  
   (c) Message Splashing  
   (d) Message Sending

   answer: b — Message Integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Message Integrity.** When data must arrive at the receiver exactly as it was sent, with no change at all, the property is called message integrity.

   **Message integrity** means that not even one bit of the message is changed in transit — whether by accident (noise on the line) or on purpose (an attacker). For example, if you send "Transfer 500 Tk", the bank must receive "Transfer 500 Tk", not "Transfer 5000 Tk". It is checked by attaching a hash or MAC to the message and having the receiver verify it.

   **Why the other options are wrong:**
   - (a) Message Confidentiality – means only the intended receiver can *read* the message; it does not guarantee the message arrives unchanged.
   - (c) Message Splashing – not a security term.
   - (d) Message Sending – just the act of transmitting, not a security property.

   **Remember for the exam – the five security services of a message (Forouzan):**
   - **Message confidentiality** – only sender and receiver understand the message.
   - **Message integrity** – message arrives exactly as sent.
   - **Message authentication** – receiver is sure of the sender's identity.
   - **Message non-repudiation** – sender cannot deny sending it.
   - **Entity authentication** – the identity of a user is verified before access (e.g. login).

   </blockquote>
   </details>

29. **In cyber security, the principle of least privilege means:** *[nipu bhai mcq 532]*  
   (a) Giving every user access to all system resources  
   (b) Providing users with only the minimum access needed to perform their tasks  
   (c) Allowing system administrators unlimited access by default  
   (d) Denying access to all external users

   answer: b — Providing users with only the minimum access needed to perform their tasks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Providing users with only the minimum access needed to perform their tasks.** The principle of least privilege says every user, program or process should get just enough access to do its job and nothing more.

   The **principle of least privilege (PoLP)**, also called *minimal privilege* or *least authority*, limits the damage that can happen if an account is misused or hacked. For example, a bank teller can view and update customer deposits but cannot change the core banking server settings. If malware infects the teller's computer, it gets only the teller's limited rights, not admin rights. Extra rights are given only when needed and taken back afterwards.

   **Why the other options are wrong:**
   - (a) Giving every user access to all resources – the exact opposite of least privilege.
   - (c) Unlimited admin access by default – also against the principle; even admins should use normal accounts for daily work.
   - (d) Denying access to all external users – that is a blanket block, not "minimum needed access"; least privilege applies to internal users too.

   **Remember for the exam – related access-control principles:**
   - **Need to know** – see only the information your job requires.
   - **Separation (segregation) of duties** – no single person controls a whole critical task (e.g. one person creates a payment, another approves it).
   - **Defense in depth** – many layers of security, so one failure is not fatal.
   - **Zero trust** – "never trust, always verify", even inside the network.
   - **RBAC (Role-Based Access Control)** is a common way to apply least privilege.

   </blockquote>
   </details>

30. **Many social media sites and services provide ______ for legitimate account verification.** *[nipu bhai mcq 533]*  
   (a) Retina scanning  
   (b) Fingerprint scanning  
   (c) CAPTCHA  
   (d) 2-step verification

   answer: d — 2-step verification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2-step verification.** Social media sites such as Facebook, Google and X offer 2-step verification so that a real account owner can prove their identity with a second check after the password.

   **2-step verification** (closely related to **two-factor authentication, 2FA**) adds an extra layer to login. After you type your password, the site asks for a second proof — usually a one-time password (OTP) sent by SMS, a code from an authenticator app, or a tap on a trusted phone. Even if a hacker steals your password, they cannot log in without your phone.

   **Why the other options are wrong:**
   - (a) Retina scanning – needs special hardware; social media sites do not use it for account verification.
   - (b) Fingerprint scanning – done by your phone to unlock it, not a verification service provided by the site itself.
   - (c) CAPTCHA – checks that the user is a *human, not a bot*; it does not verify that you are the legitimate owner of an account.

   **Remember for the exam:**
   - **OTP** = One-Time Password, valid for one login or a short time.
   - **TOTP** = Time-based OTP (Google Authenticator, Microsoft Authenticator).
   - **CAPTCHA** = Completely Automated Public Turing test to tell Computers and Humans Apart.
   - True 2FA uses factors from two *different* classes: something you know + something you have/are.

   </blockquote>
   </details>

31. **Which pillar of the CIA Triad is compromised if an unauthorized hacker modifies account balances in a bank database?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Non-repudiation

   answer: b — Integrity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Integrity.** Modifying account balances without permission is unauthorized change of data, which is a direct violation of integrity.

   **Integrity** guarantees that data is correct and changed only by authorized people through authorized processes. When a hacker alters balances in a bank database, the bank can no longer trust its own records, even if the data was never leaked or the system never went down. Banks guard integrity with strict access control, database permissions, audit trails, hashing and checksums, and by comparing records with backups.

   **Why the other options are wrong:**
   - (a) Confidentiality – would be violated if the hacker only *viewed* the balances.
   - (c) Availability – would be violated if the database became *unusable*, e.g. by a DoS or ransomware attack.
   - (d) Non-repudiation – about a party denying an action; it is also not one of the three CIA pillars.

   **Remember for the exam – same attack, different verbs:**
   - "views / steals / leaks" the data → **Confidentiality**
   - "modifies / alters / tampers with / deletes" the data → **Integrity**
   - "blocks / crashes / floods / encrypts for ransom" the system → **Availability**

   </blockquote>
   </details>

32. **______ is the practice and precautions taken to protect valuable information from unauthorised access, recording, disclosure or destruction.** *[nipu bhai mcq 516]*  
   (a) Network Security  
   (b) Database Security  
   (c) Information Security  
   (d) Physical Security

   answer: c — Information Security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Information Security.** Information Security (InfoSec) is the practice of protecting valuable information from unauthorized access, recording, disclosure, modification or destruction.

   **Information Security** covers *all* information, whether it is digital (in databases and files) or physical (paper records). Its aim is to protect the three goals of the CIA Triad — confidentiality, integrity and availability — using people, processes and technology. Policies, risk management, encryption, access control and backups are all part of InfoSec.

   **Why the other options are wrong:**
   - (a) Network Security – only protects the network and data in transit; it is one *part* of information security.
   - (b) Database Security – only protects databases; again a smaller part.
   - (d) Physical Security – protects buildings, hardware and people (locks, guards, CCTV); it does not cover all forms of information protection.

   **Remember for the exam:**
   - **Information security** – protects information in any form (digital or paper).
   - **Cyber security** – protects systems, networks and data in cyberspace from digital attacks.
   - **Network security** – protects network infrastructure and data moving across it.
   - InfoSec standard: **ISO/IEC 27001** (Information Security Management System, ISMS).

   </blockquote>
   </details>

33. **Which of the following is a component of cyber security?** *[nipu bhai mcq 533]*  
   (a) Internet Of Things  
   (b) AI  
   (c) Database  
   (d) Attacks

   answer: a — Internet Of Things  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Internet Of Things.** This question comes from a well-known MCQ set (Sanfoundry), and its answer key picks Internet of Things (IoT) as the "component" because IoT devices are a big area that cyber security must protect.

   **Internet of Things (IoT)** means a network of everyday physical objects — cameras, smart meters, watches, door locks — that have sensors and software and talk to each other over the internet. Each such device is a new entry point for attackers, and most of them have weak default passwords and rare updates. So securing IoT devices is now treated as one part (component) of cyber security, next to network, application and cloud security.

   Note: the wording is loose. A textbook would list "network security, application security, information security…" as components. Among these four options, the standard key gives IoT.

   **Why the other options are wrong:**
   - **(b) AI** — Artificial Intelligence is a tool that can help defenders (or attackers); it is not listed as a component of cyber security in this key.
   - **(c) Database** — a database is something we protect, but "database" alone is not the named component here.
   - **(d) Attacks** — attacks are the threats cyber security fights against, not a part of it.

   **Remember for the exam:**

   | Area of cyber security | What it protects |
   |---|---|
   | Network security | Traffic and devices on the network (firewall, IDS) |
   | Application security | Software and web apps (fixing bugs like SQL injection) |
   | Information/data security | Data at rest and in transit (encryption) |
   | Cloud security | Data and services in the cloud |
   | IoT security | Smart, internet-connected devices |
   | Operational security / disaster recovery | Procedures, backups, business continuity |

   - Goals of security = **CIA triad**: Confidentiality, Integrity, Availability.

   </blockquote>
   </details>

34. **When integrity is lacking in a security system, ______ occurs.** *[nipu bhai mcq 515]*  
   (a) Database hacking  
   (b) Data deletion  
   (c) Data tampering  
   (d) Data leakage

   answer: c — Data tampering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data tampering.** Integrity means data stays correct and unchanged; when integrity is missing, someone can change (tamper with) the data without being noticed.

   The **CIA triad** is the basic model of information security. It has three goals:
   - **Confidentiality** — only allowed people can *read* the data.
   - **Integrity** — the data is *not changed* by anyone who is not allowed to change it, whether it is stored or travelling over a network.
   - **Availability** — the data and system are *ready to use* when needed.

   **Data tampering** means changing data without permission. Example: you send 50 taka online, and an attacker sitting in the middle of the connection (a *man-in-the-middle* attack) changes it to 500 taka. The receiver gets wrong data, so integrity is broken. Integrity is checked with *hash functions* (e.g. SHA-256), *message authentication codes* (MAC) and *digital signatures* — if even one bit changes, the hash no longer matches.

   ![The CIA triad: Confidentiality, Integrity and Availability shown as the three sides of a triangle](images/computer-network-security-cia-triad.webp)
   *Figure: The CIA triad. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Database hacking** — a general attack, not the specific result of losing integrity.
   - **(b) Data deletion** — making data unavailable mainly hurts *availability*.
   - **(d) Data leakage** — data being read by the wrong people is a loss of *confidentiality*.

   **Remember for the exam:**

   | CIA goal | Lost when… | Typical attack | Protection |
   |---|---|---|---|
   | Confidentiality | data is disclosed | eavesdropping, sniffing, leakage | encryption, access control |
   | Integrity | data is modified | tampering, MITM | hashing, MAC, digital signature |
   | Availability | service is down | DoS / DDoS, deletion | backups, redundancy, firewalls |

   </blockquote>
   </details>

## Malware & Security Threats (10)

1. **The full form of Malware is ________** *[nipu bhai mcq clouditorg exam], [nipu bhai mcq 506], [nipu bhai mcq 525]*  
   (a) Malfunctioned Software  
   (b) Multipurpose Software  
   (c) Malicious Software  
   (d) Malfunctioning of Security

   answer: c — Malicious Software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Malicious Software.** "Malware" is short for **mal**icious soft**ware** — any program written on purpose to harm a computer, steal data or take control of a system.

   Malware is the umbrella word. Viruses, worms, trojans, ransomware, spyware, adware, rootkits and keyloggers are all *types* of malware. What they have in common is bad intent: they are made by people to damage, spy or make money illegally.

   **Why the other options are wrong:**
   - **(a) Malfunctioned Software** — software that has a bug is just faulty, not malicious.
   - **(b) Multipurpose Software** — not a real expansion.
   - **(d) Malfunctioning of Security** — not a real expansion.

   **Remember for the exam:**

   | Malware type | Key feature |
   |---|---|
   | Virus | Attaches to a host file; needs a user to run it |
   | Worm | Spreads by itself over the network; no host file |
   | Trojan horse | Looks useful, hides harmful code; does not self-replicate |
   | Ransomware | Encrypts files and asks for ransom |
   | Spyware | Secretly watches and collects user data |
   | Keylogger | Records keystrokes (passwords) |
   | Adware | Shows unwanted ads |
   | Rootkit | Hides deep in the OS to keep secret control |

   </blockquote>
   </details>

2. **Which malware spreads by itself across a network without needing a host file or user action?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Virus  
   (b) Trojan  
   (c) Worm  
   (d) Adware

   answer: c — Worm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Worm.** A worm is malware that copies itself and spreads across a network on its own, without attaching to a host file and without the user doing anything.

   A **virus** must attach itself to a *host* — an executable program or a document — and it spreads only when a user opens or runs that file. A **worm** is a standalone program. It finds a weakness (for example an unpatched network service), copies itself to the next machine, and repeats. Because no human action is needed, worms can spread very fast and eat up network bandwidth. Famous examples: the Morris worm (1988), ILOVEYOU, Conficker, WannaCry (a ransomware worm).

   **Why the other options are wrong:**
   - **(a) Virus** — needs a host file and user action to spread.
   - **(b) Trojan** — pretends to be useful software; the user installs it; it does not copy itself.
   - **(d) Adware** — shows unwanted ads; it does not spread by itself.

   **Remember for the exam:**

   | Feature | Virus | Worm | Trojan |
   |---|---|---|---|
   | Needs host file? | Yes | No | No (disguised as a program) |
   | Needs user action? | Yes | No | Yes (user installs it) |
   | Self-replicates? | Yes | Yes | No |
   | Main damage | Corrupts files | Uses up bandwidth, spreads fast | Opens backdoor, steals data |

   - First worm on the internet: **Morris worm (1988)**.
   - Worm protection: patch systems quickly, firewall, IDS/IPS.

   </blockquote>
   </details>

3. **What is the best way to recover from a ransomware attack?** *[nipu bhai mcq clouditorg exam]*  
   (a) Add more RAM  
   (b) Restore from an offline backup  
   (c) Pay the ransom  
   (d) Defragment the disk

   answer: b — Restore from an offline backup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Restore from an offline backup.** A clean backup kept offline (not connected to the infected network) lets you wipe the infected system and get your files back without paying anyone.

   **Ransomware** encrypts your files and asks for money for the key. Modern ransomware also searches for backups on the network and encrypts or deletes them. That is why security agencies such as CISA advise keeping backups **offline** (or immutable) and testing them regularly. Recovery steps in short: isolate the infected machines, remove the malware (or rebuild the system), then restore data from the clean backup.

   **Why the other options are wrong:**
   - **(a) Add more RAM** — memory size has nothing to do with encrypted files.
   - **(c) Pay the ransom** — strongly discouraged: it funds criminals, there is no guarantee you get a working key, and you may be targeted again.
   - **(d) Defragment the disk** — only rearranges file pieces; the files stay encrypted.

   **Remember for the exam:**
   - **3-2-1 backup rule**: 3 copies of data, on 2 different media, 1 copy offsite/offline.
   - Ransomware usually arrives by **phishing emails**, malicious attachments or unpatched services (e.g. RDP).
   - **WannaCry (2017)** spread as a worm using the EternalBlue SMB flaw.
   - Prevention: patching, anti-malware, user training, least privilege, offline backups.

   </blockquote>
   </details>

4. **Ransomware is malware that:** *[nipu bhai mcq clouditorg exam]*  
   (a) Blocks only advertisements  
   (b) Speeds up the computer  
   (c) Encrypts the victim's files and demands payment  
   (d) Deletes only temporary files

   answer: c — Encrypts the victim's files and demands payment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Encrypts the victim's files and demands payment.** Ransomware locks a victim's data by encrypting it and then asks for a ransom (usually in cryptocurrency) in exchange for the decryption key.

   **Encryption** turns readable data into unreadable code; only someone with the right key can turn it back. Ransomware uses strong encryption against the owner: the files are still there, but they cannot be opened. A ransom note then tells the victim how to pay. Newer gangs also use *double extortion* — they steal a copy of the data first and threaten to publish it.

   **Why the other options are wrong:**
   - **(a) Blocks only advertisements** — that is an ad-blocker, not malware.
   - **(b) Speeds up the computer** — ransomware does the opposite; it harms the system.
   - **(d) Deletes only temporary files** — that is a disk-cleanup tool.

   **Remember for the exam:**

   | Type | What it does |
   |---|---|
   | Crypto ransomware | Encrypts files (e.g. WannaCry, CryptoLocker) |
   | Locker ransomware | Locks the whole screen/device, files not encrypted |
   | Scareware | Fake alerts that scare users into paying |
   | Double extortion | Encrypts + threatens to leak stolen data |

   - Payment is usually demanded in **Bitcoin** or other cryptocurrency.
   - Best defence: offline backups, patching, not opening suspicious attachments.

   </blockquote>
   </details>

5. **From the options below, which of them is not a threat to information security?** *[nipu bhai mcq 516]*  
   (a) Disaster  
   (b) Eavesdropping  
   (c) Information leakage  
   (d) Regular data backup

   answer: d — Regular data backup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Regular data backup.** Taking regular backups is a *protection* measure, not a threat. The other three options can all damage information.

   A **threat** is anything that can cause harm to information or a system — it can be natural, accidental or deliberate. A **vulnerability** is a weakness that a threat can use. A **control** (or safeguard) is a step we take to reduce the risk. Regular backup is a control: it protects *availability*, because lost or encrypted data can be restored.

   **Why the other options are threats:**
   - **(a) Disaster** — fire, flood or earthquake can destroy servers and data (a natural/physical threat).
   - **(b) Eavesdropping** — secretly listening to or capturing communication; breaks *confidentiality*.
   - **(c) Information leakage** — sensitive data reaching unauthorized people; breaks *confidentiality*.

   **Remember for the exam:**

   | Term | Meaning | Example |
   |---|---|---|
   | Threat | Possible cause of harm | Hacker, malware, flood |
   | Vulnerability | Weakness | Unchanged default password, unpatched software |
   | Risk | Chance × impact of a threat using a vulnerability | — |
   | Control | Measure that reduces risk | Backup, firewall, encryption |

   - Risk = Threat × Vulnerability (× Impact).

   </blockquote>
   </details>

6. **Which of the following is an anti-virus program?** *[nipu bhai mcq 510]*  
   (a) Norton  
   (b) K7  
   (c) Quick Heal  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** Norton, K7 and Quick Heal are all antivirus programs, so every listed option is correct.

   An **antivirus** program scans files, memory and downloads to find and remove malware. It mainly uses *signature-based detection* (matching known malware patterns) plus *heuristic/behaviour detection* (spotting suspicious actions of unknown programs). That is why it must be updated often.
   - **Norton** — antivirus by NortonLifeLock (now Gen Digital), USA.
   - **K7** — K7 Total Security by K7 Computing, India.
   - **Quick Heal** — antivirus by Quick Heal Technologies, India.

   **Remember for the exam:**
   - Other well-known antivirus: Kaspersky (Russia), Avast and AVG (Czech), McAfee (USA), Bitdefender (Romania), ESET NOD32 (Slovakia), Avira (Germany), Windows **Defender** (built into Windows).
   - **Not** antivirus (common trap options): Firefox, Oracle, MS Word, Linux, Nessus (vulnerability scanner), Wireshark (packet analyzer).
   - First antivirus-style program: **Reaper**, written to remove the **Creeper** worm (1970s).

   </blockquote>
   </details>

7. **All of the following are examples of real security and privacy threats except:** *[nipu bhai mcq 510]*  
   (a) Hackers  
   (b) Virus  
   (c) Spam  
   (d) Worm

   answer: c — Spam  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Spam.** Spam is unwanted bulk email — annoying, but on its own it does not break into or damage a system, so it is the "except" option.

   Hackers, viruses and worms actively attack a computer: they gain unauthorized access, corrupt files, steal data or spread across networks. **Spam** is unsolicited bulk messages (usually ads) sent to many people. It wastes time, storage and bandwidth, so it is mostly a *nuisance*. It becomes dangerous only when it carries something extra, such as a phishing link or a malware attachment — then the real threat is the phishing/malware, not the spam itself.

   **Why the other options are real threats:**
   - **(a) Hackers** — people who break into systems without permission.
   - **(b) Virus** — malware that attaches to files and corrupts them.
   - **(d) Worm** — malware that spreads by itself across networks.

   **Remember for the exam:**
   - **Spam** = unwanted bulk email; **Spim** = spam over instant messaging; **Spit** = spam over internet telephony (VoIP).
   - **Phishing** = fake email/website to steal passwords or card numbers; **Spear phishing** = phishing aimed at one person; **Whaling** = phishing aimed at top executives.
   - Spam filters work on keywords, sender reputation and blacklists.

   </blockquote>
   </details>

8. **Firewall is a type of ______** *[nipu bhai mcq 510]*  
   (a) Virus  
   (b) Security Threat  
   (c) Worm  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** A firewall is a *security device or program* that protects a network; it is not a virus, a threat or a worm.

   A **firewall** sits between a trusted network (your LAN) and an untrusted one (the internet). It checks each incoming and outgoing packet against a set of rules — for example, allowed IP addresses, port numbers and protocols — and allows or blocks it. In other words, it is a *defence* tool, the opposite of a threat.

   **Why the other options are wrong:**
   - **(a) Virus** — malicious code; a firewall is protective, not malicious.
   - **(b) Security Threat** — a threat causes harm; a firewall reduces harm.
   - **(c) Worm** — self-spreading malware; a firewall can actually help block worm traffic.

   **Remember for the exam:**

   | Firewall type | Works at | Key idea |
   |---|---|---|
   | Packet filtering | Network layer (L3/L4) | Checks IP, port, protocol of each packet |
   | Stateful inspection | L3/L4 | Keeps a *state table* of active connections |
   | Application-level gateway (proxy) | Application layer (L7) | Acts as a middleman for a specific service |
   | Circuit-level gateway | Session layer (L5) | Checks the TCP handshake |
   | Next-generation firewall (NGFW) | Up to L7 | Adds deep packet inspection, IPS |

   - Hardware firewall protects a whole network; software firewall protects one host.

   </blockquote>
   </details>

9. **These are a collective term for malicious spying programs used for secretly monitoring someone's activity and actions over a digital medium.** *[nipu bhai mcq 513]*  
   (a) Malware  
   (b) Remote Access Trojans  
   (c) Keyloggers  
   (d) Spyware

   answer: d — Spyware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Spyware.** Spyware is the collective name for malicious programs that secretly watch what a user does on a device and send that information to someone else.

   **Spyware** hides on a computer or phone and collects data without the owner's knowledge: browsing history, login details, credit card numbers, messages, even screenshots. It is often bundled with free software or installed through a malicious link. Because the question asks for the *collective term* for spying programs, spyware is the best fit — keyloggers and some RATs are only particular *kinds* of spyware.

   **Why the other options are wrong:**
   - **(a) Malware** — too broad; it covers all harmful software, not just spying programs.
   - **(b) Remote Access Trojans (RATs)** — give an attacker remote control of a machine; one specific tool, not the collective term.
   - **(c) Keyloggers** — record only keystrokes; a single type of spyware.

   **Remember for the exam:**

   | Program | What it secretly does |
   |---|---|
   | Spyware | Collects user activity and personal data |
   | Keylogger | Records every key pressed (passwords) |
   | Adware | Shows ads; may track browsing |
   | RAT | Gives attacker remote control (webcam, files) |
   | Stalkerware | Spyware used to watch a specific person (partner, child) |
   | Pegasus | Famous government-grade phone spyware (NSO Group) |

   </blockquote>
   </details>

10. **Computer viruses are ______** *[nipu bhai mcq 510]*  
   (a) Man Made  
   (b) Naturally Occur  
   (c) Machine Made  
   (d) All of these

   answer: a — Man Made  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Man Made.** A computer virus is a program, and every program is written deliberately by a human programmer. Viruses do not appear by themselves.

   A **computer virus** is a piece of code that attaches itself to a host file or program and copies itself into other files when the host is run. Someone has to write that code on purpose — for fun, fame, money or sabotage. The name "virus" only comes from the way it spreads, like a biological virus; unlike a biological one, it never "evolves" naturally.

   **Why the other options are wrong:**
   - **(b) Naturally Occur** — software cannot arise naturally; it must be programmed.
   - **(c) Machine Made** — machines run the virus, but a human creates it.
   - **(d) All of these** — wrong because (b) and (c) are wrong.

   **Remember for the exam:**
   - Term "computer virus" was defined by **Fred Cohen** (1983).
   - **Creeper** (1971) — first self-replicating program; **Reaper** — first program to remove it.
   - **Elk Cloner** (1982) — first virus seen "in the wild" (Apple II).
   - **Brain** (1986) — first PC (MS-DOS) virus, made by two brothers in **Pakistan**; a boot-sector virus.
   - Virus types: boot-sector, file infector, macro, polymorphic (changes its code), stealth, resident.

   </blockquote>
   </details>

## Security Devices & Firewalls (7)

1. **A firewall primarily protects a system by:** *[nipu bhai mcq 532]*  
   (a) Encrypting data stored on the hard drive  
   (b) Filtering incoming and outgoing network traffic  
   (c) Scanning emails for phishing content  
   (d) Detecting hardware malfunctions

   answer: b — Filtering incoming and outgoing network traffic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Filtering incoming and outgoing network traffic.** A firewall's main job is to check network packets against security rules and allow or block them.

   A **firewall** is placed at the border between a trusted internal network (LAN) and an untrusted outside network such as the internet (WAN). Every packet that wants to cross the border is compared with a *rule set* — for example "allow web traffic on port 443", "block everything from this IP". Packets that match an allow rule pass; others are dropped. This way the firewall keeps unwanted or suspicious traffic out and can also stop some data from leaving.

   ![A firewall placed between the internal LAN and the internet WAN, filtering traffic between them](images/computer-network-security-firewall-placement.webp)
   *Figure: Firewall placed between the internal network and the internet. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Encrypting data stored on the hard drive** — that is disk encryption (e.g. BitLocker).
   - **(c) Scanning emails for phishing content** — that is an email security gateway / anti-spam filter.
   - **(d) Detecting hardware malfunctions** — that is system monitoring, not security filtering.

   **Remember for the exam:**
   - Firewall decisions are based on **source/destination IP, port number and protocol**.
   - **DMZ** (demilitarized zone) = a small network between two firewalls for public servers (web, mail).
   - Firewall **prevents/blocks**; IDS **detects and alerts**; IPS **detects and blocks**.
   - Default rule of a secure firewall: **deny all**, then allow what is needed (implicit deny).

   </blockquote>
   </details>

2. **When discussing IDS/IPS, what is a signature?** *[nipu bhai mcq 488]*  
   (a) It refers to "normal," baseline network behavior  
   (b) It is used to authorize the users on a network  
   (c) An electronic signature used to authenticate the identity of a user on the network  
   (d) Attack-definition file

   answer: d — Attack-definition file  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Attack-definition file.** In IDS/IPS, a *signature* is a stored pattern that describes a known attack; the system compares traffic against these attack definitions.

   An **IDS** (Intrusion Detection System) watches network traffic and raises an alert when it sees something suspicious. An **IPS** (Intrusion Prevention System) does the same but can also block the traffic. **Signature-based detection** works like an antivirus: it keeps a database of attack definitions (for example "a packet with this byte pattern to port 80 is an exploit") and matches every packet against it. It is fast and accurate for *known* attacks, but it cannot catch a brand-new (zero-day) attack until its signature is added — so the signature files must be updated often.

   ![Network diagram: internet traffic passes a router and firewall, and an IDS monitors the LAN before the workstations](images/computer-network-security-ids-placement.webp)
   *Figure: Where an IDS sits in a network. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) "Normal," baseline network behavior** — that is the *baseline/profile* used by **anomaly-based** detection.
   - **(b) Used to authorize users** — authorization is done by access control, not IDS signatures.
   - **(c) Electronic signature to authenticate a user** — that is a *digital signature* from cryptography, a different idea.

   **Remember for the exam:**

   | Detection method | Compares traffic with | Good at | Weakness |
   |---|---|---|---|
   | Signature-based | Known attack patterns | Known attacks, few false alarms | Misses zero-day attacks |
   | Anomaly-based | Normal baseline behaviour | New/unknown attacks | More false positives |

   - **NIDS** watches the network; **HIDS** watches one host.
   - Popular open-source IDS/IPS: **Snort**, **Suricata**, **Zeek (Bro)**.

   </blockquote>
   </details>

3. **A stateful firewall maintains a ________ which is a list of active connections.** *[nipu bhai mcq 494]*  
   (a) Routing table  
   (b) Bridging table  
   (c) State table  
   (d) Connection table

   answer: c — State table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) State table.** A stateful firewall remembers every active connection in a *state table* (also called a connection-state table) and uses it to decide whether a packet belongs to an allowed connection.

   A simple **packet-filtering** firewall looks at each packet alone. A **stateful inspection firewall** is smarter: when a connection starts (for example a TCP three-way handshake from inside to a web server), it records an entry in its state table — source and destination IP, source and destination port, protocol, and connection state such as SYN-SENT or ESTABLISHED. When reply packets come back, the firewall checks the table: if the packet matches an existing entry, it is allowed; if not, it is dropped. Entries are removed when the connection closes or times out.

   **Why the other options are wrong:**
   - **(a) Routing table** — used by a router to choose the next hop for a destination network; it does not track connections. (The book's key wrongly gave this.)
   - **(b) Bridging table** — a switch/bridge table that maps MAC addresses to ports.
   - **(d) Connection table** — sounds similar, but the standard term in textbooks and exams is *state table*.

   **Remember for the exam:**

   | Firewall | Keeps state? | Inspects |
   |---|---|---|
   | Packet filter (stateless) | No | Header only: IP, port, protocol |
   | Stateful inspection | Yes — state table | Header + connection state |
   | Application proxy | Yes | Full application data (L7) |
   | NGFW | Yes | Deep packet inspection + IPS |

   - Stateful inspection was introduced by **Check Point** (FireWall-1, early 1990s).
   - Router → routing table; switch → MAC address (CAM) table; stateful firewall → state table.

   </blockquote>
   </details>

4. **______ is the kind of firewall is connected between the device and the network connecting to internet.** *[nipu bhai mcq 517]*  
   (a) Hardware Firewall  
   (b) Software Firewall  
   (c) Stateful Inspection Firewall  
   (d) Microsoft Firewall

   answer: a — Hardware Firewall  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Hardware Firewall.** A hardware firewall is a separate physical device placed between the internet connection (modem/router) and the internal network, so it filters traffic for every device behind it.

   A **hardware firewall** is a dedicated box (an appliance) with its own processor and software. It sits at the network edge: the internet line enters the firewall first, and only then reaches the internal network. Because of this position, one device protects all computers in the office. Many home routers also have a basic built-in hardware firewall. A **software firewall**, by contrast, is a program installed on one computer and protects only that computer.

   **Why the other options are wrong:**
   - **(b) Software Firewall** — installed on a host; it is not connected between the device and the network as extra hardware.
   - **(c) Stateful Inspection Firewall** — describes *how* filtering is done (tracking connections), not where it is connected; it can be hardware or software.
   - **(d) Microsoft Firewall** — Windows Defender Firewall is a software firewall.

   **Remember for the exam:**

   | Point | Hardware firewall | Software firewall |
   |---|---|---|
   | Form | Separate physical device | Program on the OS |
   | Protects | Whole network | One host |
   | Cost | Higher | Low / free (built into OS) |
   | Examples | Cisco ASA, Fortinet FortiGate, Palo Alto | Windows Defender Firewall, iptables, macOS firewall |

   </blockquote>
   </details>

5. **A firewall protects which of the following attacks?** *[nipu bhai mcq 523]*  
   (a) Phishing  
   (b) Dumpster diving  
   (c) Denial of Service (DoS)  
   (d) Shoulder surfing

   answer: c — Denial of Service (DoS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Denial of Service (DoS).** A firewall filters network traffic, so with proper rules it can block or limit the flood of packets used in a DoS attack. The other three options are human/social attacks that do not travel as network traffic a firewall can stop.

   A **Denial of Service (DoS)** attack tries to make a server or network unavailable by flooding it with traffic or requests (for example a SYN flood or ICMP ping flood). A firewall can help by blocking traffic from attacking IP addresses, rate-limiting connections, dropping malformed packets and closing unused ports. Very large **DDoS** (Distributed DoS, from thousands of bots) attacks usually need extra help from the ISP or a scrubbing/CDN service, but the firewall is still the first line of defence.

   **Why the other options are wrong:**
   - **(a) Phishing** — tricks a person with fake emails or websites; it looks like normal traffic, so user training and email filters are the defence.
   - **(b) Dumpster diving** — searching trash for papers with passwords or data; a physical attack.
   - **(d) Shoulder surfing** — watching someone type their PIN or password; a physical/social attack.

   **Remember for the exam:**
   - DoS attacks *availability* in the CIA triad.
   - Common DoS types: **SYN flood**, **Ping of Death**, **Smurf attack** (ICMP broadcast), **Teardrop** (overlapping fragments), **UDP flood**.
   - **Social engineering** attacks (phishing, pretexting, baiting, tailgating, shoulder surfing, dumpster diving) target people, not network filters.

   </blockquote>
   </details>

6. **Which of the following deals with network intrusion detection and real-time traffic analysis?** *[nipu bhai mcq 533]*  
   (a) John the Ripper  
   (b) L0phtCrack  
   (c) Snort  
   (d) Nessus

   answer: c — Snort  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Snort.** Snort is a free, open-source network intrusion detection and prevention system (NIDS/IPS) that analyzes traffic in real time and logs packets.

   **Snort** was written in C by **Martin Roesch** in 1998 and is now developed by Cisco. It captures packets from the network and compares them with a set of *rules* (signatures of known attacks). When a packet matches a rule, Snort raises an alert, or in IPS mode drops the packet. It has three modes:
   - **Sniffer mode** — reads packets and shows them on screen.
   - **Packet logger mode** — saves packets to disk.
   - **Network Intrusion Detection (NIDS) mode** — analyzes traffic against rules and alerts.

   **Why the other options are wrong:**
   - **(a) John the Ripper** — a password-cracking tool.
   - **(b) L0phtCrack** — a Windows password auditing/cracking tool.
   - **(d) Nessus** — a vulnerability scanner that checks hosts for known weaknesses; not a real-time traffic analyzer.

   **Remember for the exam:**

   | Tool | Used for |
   |---|---|
   | Snort / Suricata | Network IDS/IPS |
   | Wireshark / tcpdump | Packet capture and analysis (sniffer) |
   | Nmap | Port scanning, network discovery |
   | Nessus / OpenVAS | Vulnerability scanning |
   | Metasploit | Penetration testing / exploits |
   | John the Ripper, Hashcat, L0phtCrack | Password cracking |
   | Aircrack-ng | Wi-Fi (WEP/WPA) cracking |

   </blockquote>
   </details>

7. **______ is software that is installed using an internet connection or they come by-default with operating systems.** *[nipu bhai mcq 517]*  
   (a) Hardware Firewall  
   (b) Software Firewall  
   (c) Stateful Inspection Firewall  
   (d) Microsoft Firewall

   answer: b — Software Firewall  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Software Firewall.** A software firewall is a program installed on a computer like any other application (often downloaded over the internet), and many operating systems include one by default.

   A **software firewall** runs on the host itself and filters the traffic going in and out of that one machine. Because it runs inside the operating system, it can also control traffic *per application* — for example, allow the browser but block an unknown program from going online. Windows comes with **Windows Defender Firewall**, macOS has its built-in application firewall, and Linux uses **iptables/nftables** (managed by tools such as ufw or firewalld).

   **Why the other options are wrong:**
   - **(a) Hardware Firewall** — a separate physical device, not something you install as software.
   - **(c) Stateful Inspection Firewall** — a filtering *method*; both hardware and software firewalls can be stateful.
   - **(d) Microsoft Firewall** — just one vendor's product, not the general type the question describes.

   **Remember for the exam:**
   - Software firewall = **host-based** firewall; protects only the machine it is installed on.
   - Hardware firewall = **network-based**; protects the whole network behind it.
   - Best practice: use both (defence in depth).
   - Personal firewall products: ZoneAlarm, Comodo, Norton/Kaspersky suites.

   </blockquote>
   </details>

## Cyber Ethics & Cyber Law (5)

1. **Which of the following do not comes under the three pillars of digital privacy?** *[nipu bhai mcq 527]*  
   (a) Information privacy  
   (b) Individual privacy  
   (c) Communication privacy  
   (d) Family privacy

   answer: d — Family privacy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Family privacy.** Digital privacy is usually divided into three categories — information privacy, individual privacy and communication privacy. "Family privacy" is not one of them.

   **Digital privacy** means protecting a person's information and activities when they use digital devices and the internet. Its three standard sub-categories are:
   - **Information privacy** — control over how your personal data (name, phone, health records, bank data) is collected, stored and shared by websites and organizations.
   - **Communication privacy** — your digital messages (email, chat, calls) should be readable only by the intended receiver.
   - **Individual privacy** — your freedom to exist and act online without unwanted tracking, intrusion or exposure of your identity.

   **Why the other options are wrong:**
   - **(a) Information privacy**, **(b) Individual privacy**, **(c) Communication privacy** — all three are the actual pillars, so they are not the "not" answer.

   **Remember for the exam:**
   - Privacy laws: **GDPR** (European Union, 2018), **HIPAA** (USA, health data), Bangladesh's **Digital Security Act 2018** (replaced by the **Cyber Security Act 2023**, then the **Cyber Security Ordinance 2025**).
   - Tools that protect privacy: encryption, VPN, end-to-end encrypted messaging, privacy settings, two-factor authentication.
   - **PII** = Personally Identifiable Information (name, NID number, phone, email).

   </blockquote>
   </details>

2. **Which of the following is not an example of a computer as weapon cyber-crime?** *[nipu bhai mcq 533]*  
   (a) Credit card fraudulent  
   (b) Spying someone using keylogger  
   (c) IPR Violation  
   (d) Pornography

   answer: b — Spying someone using keylogger  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Spying someone using keylogger.** In the "computer as weapon" category, the computer is a *tool* used to commit a real-world crime such as fraud, piracy or pornography. Planting a keylogger attacks the victim's computer itself, so it fits the "computer as target" category instead.

   Cyber-crimes are commonly grouped into two kinds:
   - **Computer as a target** — the attacker attacks other computers or networks: hacking, virus/worm attacks, DoS attacks, installing malware such as keyloggers.
   - **Computer as a weapon (tool)** — the attacker uses a computer to commit a traditional crime: credit card fraud, EFT (electronic fund transfer) fraud, IPR violation (software/music piracy), pornography, cyber terrorism.

   A **keylogger** is spyware that secretly records keystrokes on the victim's machine, so the victim's computer is the thing being attacked.

   **Why the other options are wrong (they are "computer as weapon" crimes):**
   - **(a) Credit card fraud** — a computer is used as a tool to steal money.
   - **(c) IPR violation** — Intellectual Property Rights violation, e.g. piracy, done with a computer.
   - **(d) Pornography** — distributing illegal content using a computer.

   **Remember for the exam:**

   | Category | Examples |
   |---|---|
   | Computer as target | Hacking, virus/worm, DoS/DDoS, malware, keylogger |
   | Computer as weapon/tool | Credit card fraud, EFT fraud, IPR violation, pornography, cyber terrorism, cyberstalking |
   | Computer as incidental | Storing records of a crime (e.g. drug sale logs) |

   </blockquote>
   </details>

3. **They are nefarious hackers, and their main motive is to gain financial profit by doing cyber crimes. Who are "they" referred to here?** *[nipu bhai mcq 533]*  
   (a) White Hat Hackers  
   (b) Black Hat Hackers  
   (c) Hacktivists  
   (d) Gray Hat Hackers

   answer: b — Black Hat Hackers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Black Hat Hackers.** Black hat hackers break into systems illegally, with bad intent, usually to make money — stealing data, card numbers or planting ransomware.

   The "hat" names come from old Western films, where the villain wore a black hat and the hero wore a white one. **Black hat hackers** (also called *crackers*) gain unauthorized access, steal confidential data, spread malware or sell stolen information. Their main motive is financial gain or harming the victim, and their work is always illegal.

   **Why the other options are wrong:**
   - **(a) White Hat Hackers** — ethical hackers who test systems *with permission* to find and fix weaknesses.
   - **(c) Hacktivists** — hack for political or social causes (e.g. Anonymous), not mainly for money.
   - **(d) Gray Hat Hackers** — in between: they may break in without permission but usually without malicious intent, often reporting the flaw afterwards.

   **Remember for the exam:**

   | Type | Permission? | Motive |
   |---|---|---|
   | White hat | Yes | Improve security (ethical hacking, pen testing) |
   | Black hat | No | Money, damage, data theft |
   | Gray hat | No | Curiosity / to report flaws |
   | Script kiddie | No | Fame; uses others' ready-made tools |
   | Hacktivist | No | Political/social cause |
   | State-sponsored | Government | Espionage, cyber warfare |
   | Green hat | — | Beginner eager to learn |
   | Blue hat | — | Revenge, or outside testers invited before a product launch |
   | Red hat | — | Vigilantes who attack black hats |

   </blockquote>
   </details>

4. **Who coined the term "cyberspace"?** *[nipu bhai mcq 506]*  
   (a) Andrew Tannenbaum  
   (b) Scott Fahlman  
   (c) William Gibson  
   (d) Richard Stallman

   answer: c — William Gibson  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) William Gibson.** The American-Canadian science-fiction writer William Gibson coined the word "cyberspace" in his short story *Burning Chrome* (Omni magazine, 1982) and made it famous in his novel *Neuromancer* (1984).

   **Cyberspace** means the virtual world created by interconnected computer networks, where people communicate, share information and do business. Gibson described it as a "consensual hallucination" of data that users enter through their computers. The term later became the everyday word for the online world, and from it come words like *cyber security*, *cyber crime* and *cyber law*.

   **Why the other options are wrong:**
   - **(a) Andrew Tanenbaum** — computer scientist, author of *Computer Networks* and *Modern Operating Systems*; created MINIX.
   - **(b) Scott Fahlman** — proposed the first emoticons :-) and :-( in 1982.
   - **(d) Richard Stallman** — started the GNU Project and the Free Software Foundation; wrote the GPL licence.

   **Remember for the exam:**
   - *Neuromancer* (1984) — the novel that popularized "cyberspace"; a founding work of **cyberpunk**.
   - **Cybernetics** was coined by **Norbert Wiener** (1948).
   - **Internet** pioneers: Vint Cerf and Bob Kahn (TCP/IP); **WWW**: Tim Berners-Lee (1989).
   - First computer worm on the internet: Morris worm (1988).

   </blockquote>
   </details>

5. **The amateur or newbie in the field of hacking who don't have many skills about coding and in-depth working of security and hacking tools are called ________** *[nipu bhai mcq 506]*  
   (a) Sponsored Hackers  
   (b) Hactivists  
   (c) Script Kiddies  
   (d) Whistle Blowers

   answer: c — Script Kiddies  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Script Kiddies.** Script kiddies are unskilled beginners who cannot write their own exploits; they download ready-made hacking tools and scripts made by others and run them.

   A **script kiddie** knows little about programming, networks or how the tools actually work. They usually attack for fun, to show off to friends, or to get attention — for example by defacing a website or launching a DoS attack with a downloaded tool. Even with little skill, they can still cause real damage, because the tools they use are powerful.

   **Why the other options are wrong:**
   - **(a) Sponsored Hackers** — skilled hackers employed by governments or organizations (state-sponsored) for spying or cyber warfare.
   - **(b) Hacktivists** — hack to support a political or social cause.
   - **(d) Whistle Blowers** — insiders who expose wrongdoing inside an organization; they are not defined by lack of skill.

   **Remember for the exam:**
   - Script kiddie = **skiddie**; also linked with the **green hat** (beginner who wants to learn — but green hats try to learn, while script kiddies mostly do not).
   - **White hat** = ethical, permission; **black hat** = criminal; **gray hat** = in between.
   - **Elite hacker** = highly skilled, discovers new vulnerabilities.
   - **Insider threat** = a current/former employee who misuses access.

   </blockquote>
   </details>

## Security Protocols (4)

1. **A VPN creates** *[nipu bhai mcq clouditorg exam]*  
   (a) a faster fibre cable  
   (b) a secure encrypted tunnel over a public network  
   (c) a new IP class  
   (d) a backup of the database

   answer: b — a secure encrypted tunnel over a public network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) a secure encrypted tunnel over a public network.** A VPN (Virtual Private Network) encrypts your traffic and sends it through a protected "tunnel" across the public internet, so it behaves like a private network.

   **How it works:** the VPN client on your device first authenticates with a VPN server. Then every packet you send is **encrypted** (turned into unreadable code) and wrapped inside another packet — this wrapping is called **tunneling** or *encapsulation*. Anyone watching the public network (for example on café Wi-Fi) sees only scrambled data going to the VPN server. The server decrypts it and forwards it to the real destination, and the replies come back through the same tunnel. Your real IP address is hidden behind the server's address.

   ![An encrypted VPN tunnel through the internet cloud, carrying encrypted data between two ends](images/computer-network-security-vpn-tunnel.webp)
   *Figure: A VPN tunnel carrying encrypted data across the internet. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) a faster fibre cable** — a VPN is software/protocols, not a physical cable; it often adds a little delay.
   - **(c) a new IP class** — IP classes (A–E) are address ranges; a VPN does not create one.
   - **(d) a backup of the database** — backup is a storage task, unrelated to VPN.

   **Remember for the exam:**
   - **Site-to-site VPN** joins two office networks; **remote-access VPN** connects one user to a network.
   - VPN gives **confidentiality** (encryption), **integrity** and **authentication**.
   - Common protocols: IPsec, OpenVPN (SSL/TLS), WireGuard, IKEv2, L2TP/IPsec; PPTP is outdated.

   </blockquote>
   </details>

2. **Which of these is commonly used for VPN?** *[nipu bhai mcq clouditorg exam]*  
   (a) IPsec  
   (b) SMTP  
   (c) DHCP  
   (d) FTP

   answer: a — IPsec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) IPsec.** IPsec (Internet Protocol Security) is a suite of protocols that encrypts and authenticates IP packets, and it is one of the most widely used technologies for building VPNs.

   **IPsec** works at the **network layer** (Layer 3), so it protects all traffic of any application. It has two main protocols:
   - **AH (Authentication Header)** — gives integrity and authentication, but no encryption.
   - **ESP (Encapsulating Security Payload)** — gives encryption plus integrity and authentication.

   Keys are agreed using **IKE** (Internet Key Exchange). IPsec has two modes: **transport mode** encrypts only the payload (used host-to-host), and **tunnel mode** encrypts the whole original IP packet and adds a new header (used for site-to-site VPNs).

   **Why the other options are wrong:**
   - **(b) SMTP** — Simple Mail Transfer Protocol, for sending email (port 25).
   - **(c) DHCP** — gives IP addresses to devices automatically (ports 67/68).
   - **(d) FTP** — transfers files (ports 20/21); it is not even encrypted.

   **Remember for the exam:**

   | VPN protocol | Layer / base | Note |
   |---|---|---|
   | IPsec | Network layer | AH + ESP, IKE for keys; UDP 500/4500 |
   | SSL/TLS VPN, OpenVPN | Transport/app (TLS) | Works through browsers/firewalls; default port 1194 |
   | WireGuard | UDP | Modern, small code, fast |
   | L2TP/IPsec | Data link tunnel + IPsec | L2TP alone has no encryption |
   | PPTP | Data link | Oldest, insecure |

   </blockquote>
   </details>

3. **Which of the following VPN protocols is considered weak and outdated?** *[nipu bhai mcq clouditorg exam]*  
   (a) IKEv2  
   (b) PPTP  
   (c) OpenVPN  
   (d) WireGuard

   answer: b — PPTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) PPTP.** PPTP (Point-to-Point Tunneling Protocol) is the oldest common VPN protocol, from the 1990s, and its encryption and authentication have well-known weaknesses, so it is considered insecure and outdated.

   PPTP was created by a Microsoft-led group and wraps PPP frames in a GRE tunnel. It is fast and easy to set up, but it uses **MS-CHAPv2** for login and **MPPE** (based on the old RC4 cipher) for encryption. Both have been broken — captured MS-CHAPv2 handshakes can be cracked — so attackers can recover traffic. Security experts and vendors (including Microsoft) advise not to use PPTP any more.

   **Why the other options are wrong (they are strong, modern protocols):**
   - **(a) IKEv2** — usually paired with IPsec; strong encryption (e.g. AES-256) and quick reconnection when switching networks, good for mobiles.
   - **(c) OpenVPN** — open-source, based on SSL/TLS; strong and flexible, runs over UDP or TCP.
   - **(d) WireGuard** — newest, very small codebase, modern cryptography (ChaCha20), very fast.

   **Remember for the exam:**

   | Protocol | Security | Speed | Remark |
   |---|---|---|---|
   | PPTP | Weak | Fast | Obsolete, avoid |
   | L2TP/IPsec | Good | Slower (double encapsulation) | L2TP alone = no encryption |
   | IKEv2/IPsec | Strong | Fast | Good for mobile |
   | OpenVPN | Strong | Medium | Open-source, SSL/TLS |
   | WireGuard | Strong | Very fast | Modern, lightweight |

   </blockquote>
   </details>

4. **A VPN mainly provides:** *[nipu bhai mcq clouditorg exam]*  
   (a) Virus scanning  
   (b) Extra storage  
   (c) An encrypted tunnel over a public network  
   (d) Faster disk access

   answer: c — An encrypted tunnel over a public network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) An encrypted tunnel over a public network.** The main purpose of a VPN is to create a private, encrypted connection over a shared network like the internet, so outsiders cannot read or change the data.

   Without a VPN, data on a public network (for example open Wi-Fi) can be captured by **sniffing** — using a tool such as Wireshark to read packets in transit. A VPN encrypts the data on your device and decrypts it only at the VPN server, so a sniffer sees only unreadable bytes. It also hides your real IP address and lets remote employees reach the office network safely as if they were inside it.

   **Why the other options are wrong:**
   - **(a) Virus scanning** — done by antivirus software, not a VPN.
   - **(b) Extra storage** — provided by disks or cloud storage.
   - **(d) Faster disk access** — related to SSDs/caching, not network security.

   **Remember for the exam:**
   - VPN = **Virtual Private Network**: "virtual" because it uses the public internet instead of a dedicated private line.
   - A VPN does **not** remove malware and does **not** make you fully anonymous.
   - Tunneling = **encapsulation** of one packet inside another.
   - Key protocols: IPsec, OpenVPN, WireGuard, IKEv2 (strong); PPTP (weak).

   </blockquote>
   </details>

## Web Security Vulnerabilities (4)

1. **XSS is abbreviated as ______** *[nipu bhai mcq 510]*  
   (a) Extreme Secure Scripting  
   (b) Cross Site Security  
   (c) X Site Scripting  
   (d) Cross Site Scripting

   answer: d — Cross Site Scripting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Cross Site Scripting.** XSS stands for Cross-Site Scripting — a web attack where the attacker injects malicious script (usually JavaScript) into a trusted website, and the script runs in other users' browsers.

   It is written "XSS" instead of "CSS" so it is not confused with *Cascading Style Sheets*. XSS happens when a website puts user input into a page **without checking or escaping it**. For example, an attacker posts a comment containing `<script>...</script>`; every visitor who opens that page runs the script, which can steal their **session cookies**, redirect them to a fake site or change page content.

   **Why the other options are wrong:**
   - **(a) Extreme Secure Scripting**, **(b) Cross Site Security**, **(c) X Site Scripting** — none of these is the real expansion.

   **Remember for the exam:**

   | XSS type | How the script gets in |
   |---|---|
   | Stored (persistent) | Saved on the server (comments, profiles); hits every visitor |
   | Reflected | Comes back from a crafted URL/request immediately |
   | DOM-based | Client-side JavaScript writes unsafe data into the page |

   - Defences: **output encoding/escaping**, input validation, **Content Security Policy (CSP)**, `HttpOnly` cookies.
   - **CSRF** (Cross-Site Request Forgery) is different: it tricks a logged-in user's browser into sending an unwanted request.
   - OWASP Top 10 groups XSS under **Injection**.

   </blockquote>
   </details>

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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1, 2 and 3 only.** SQL injection attacks database queries, can expose confidential data, and is prevented mainly by parameterized queries — but it is a software (application-layer) attack, not a physical one.

   **SQL injection (SQLi)** happens when an application builds an SQL query by directly joining user input into the query string. The attacker types SQL code instead of normal input, and the database runs it. For example, entering `' OR '1'='1` in a login box can turn the query into one that is always true, letting the attacker log in without a password. With `UNION SELECT` the attacker can even read other tables, such as all usernames and passwords.

   ![SQL injection flow: attacker enters a UNION SELECT payload into a form, the app builds a combined query, and the database returns all usernames and passwords](images/computer-network-security-sql-injection-flow.webp)
   *Figure: How an SQL injection payload reaches the database and leaks data. Source: GeeksforGeeks.*

   Checking each statement:
   - **Statement 1 — correct.** SQLi targets the queries an application sends to its database.
   - **Statement 2 — correct.** It can read, change or delete confidential data (passwords, card numbers).
   - **Statement 3 — correct.** *Parameterized queries* (prepared statements) send the query and the data separately, so input is always treated as data, never as code.
   - **Statement 4 — wrong.** It is carried out over the network through an application's input fields, not by physical access.

   So options (a), (c) and (d) are wrong.

   **Remember for the exam:**
   - Defences: prepared statements/parameterized queries, stored procedures, input validation, least-privilege DB accounts, WAF (Web Application Firewall).
   - Types: **in-band** (error-based, UNION-based), **blind** (boolean-based, time-based), **out-of-band**.
   - Classic test input: `' OR 1=1 --`
   - SQLi is in the **Injection** category of the OWASP Top 10.

   </blockquote>
   </details>

3. **______ is a code injecting method used for attacking the database of a system website.** *[nipu bhai mcq 510]*  
   (a) HTML injection  
   (b) SQL Injection  
   (c) Malicious code injection  
   (d) XML Injection

   answer: b — SQL Injection  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SQL Injection.** SQL Injection (SQLi) is a code injection attack where the attacker types SQL commands into a website's input box so that the website runs them against its own database.

   **How it works:** SQL (Structured Query Language) is the language a website uses to talk to its database. Many websites build a query by gluing the user's input into an SQL string. If the input is not checked, an attacker can type something like `' OR '1'='1` in a login box. The final query then becomes always true, and the database returns data it should hide. With SQLi an attacker can read, change or delete records, skip a login, or even drop whole tables.

   ```sql
   SELECT * FROM users WHERE name = '' OR '1'='1' AND pass = '...';
   ```

   ![An attacker sends a UNION SELECT payload through a web form; the server joins it to its own query and the database returns all usernames and passwords](images/computer-network-security-sql-injection-flow.webp)
   *Figure: SQL injection with a UNION SELECT payload. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) HTML injection** adds HTML tags to a web page to change what users see. It attacks the page, not the database.
   - **(c) Malicious code injection** is a general name, not the specific attack on a database.
   - **(d) XML injection** changes XML data or queries (such as XPath). It is not the classic attack on a website's SQL database.

   **Remember for the exam:**
   - Types of SQLi: *in-band* (classic, error-based, UNION-based), *blind* (boolean-based, time-based) and *out-of-band*.
   - Best defence: **prepared statements / parameterized queries**. Also use input validation, stored procedures, least-privilege database accounts and a Web Application Firewall (WAF).
   - Injection attacks are in the OWASP Top 10 list of web risks.
   - SQLi targets the **server's database**; XSS targets the **user's browser**.

   </blockquote>
   </details>

4. **This attack can be deployed by injection a malicious code in a website's comment section. What is "this" attack referred to here?** *[nipu bhai mcq 512]*  
   (a) SQL injection  
   (b) HTML Injection  
   (c) Cross Site Scripting (XSS)  
   (d) Cross Site Request Forgery (XSRF)

   answer: c — Cross Site Scripting (XSS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Cross Site Scripting (XSS).** In XSS, the attacker puts a malicious script (usually JavaScript) into a page, for example in a comment box, and the script runs automatically in the browser of every user who opens that page.

   **How it works:** A blog or shop lets users post comments. If the site saves the comment and shows it again without cleaning it, an attacker can post something like `<script>steal(document.cookie)</script>`. Every visitor's browser now treats this as part of the trusted site and runs it. The script can steal session cookies, hijack accounts, show fake login forms or deface the page. Because the code is *stored* on the server and served to many users, this kind is called **stored (persistent) XSS**.

   **Why the other options are wrong:**
   - **(a) SQL injection** sends SQL commands to the site's database; it does not run code in visitors' browsers.
   - **(b) HTML injection** only inserts HTML tags to change how the page looks. When the injected code is a script that runs, the attack is called XSS.
   - **(d) Cross Site Request Forgery (CSRF/XSRF)** tricks a logged-in user's browser into sending an unwanted request (for example, a money transfer) to a site that trusts it. It does not inject code into the site.

   **Remember for the exam:**

   | XSS type | Where the script lives | Example |
   |---|---|---|
   | Stored (persistent) | Saved on the server (comments, posts) | Malicious blog comment |
   | Reflected (non-persistent) | In the URL/request, echoed back once | Link with a script in the search term |
   | DOM-based | Only in client-side JavaScript | Page script reads `location.hash` unsafely |

   - XSS attacks the **user's browser**; SQLi attacks the **database**.
   - Defences: output encoding/escaping, input validation, Content Security Policy (CSP), and `HttpOnly` cookies.
   - CSRF defence: anti-CSRF tokens and `SameSite` cookies.

   </blockquote>
   </details>
