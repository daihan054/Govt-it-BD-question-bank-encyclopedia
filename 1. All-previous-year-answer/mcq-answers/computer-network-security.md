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

   **Correct answer: C) Account lockout policy.** An account lockout policy locks a user account for some time after a set number of wrong password attempts, so an attacker cannot keep guessing.

   **Why it is right:** Password guessing (a *brute-force* or *dictionary* attack) works only if the attacker can try thousands of passwords on one account. A lockout policy has three settings: the **threshold** (how many failed tries are allowed, e.g. 5), the **lockout duration** (how long the account stays locked) and the **reset counter** time. After the threshold is reached, more guesses are useless. Set it carefully: a very low threshold lets an attacker lock out real users on purpose, which is a small denial-of-service.

   **Why the others are wrong:**
   - A) Disabling logging removes the record of failed logins, so attacks go unnoticed.
   - B) Shared accounts make passwords spread widely and hide who did what.
   - D) MFA (multi-factor authentication) is a defence; disabling it makes guessing easier.

   **Remember for the exam:**

   | Attack | What it does | Best defence |
   |---|---|---|
   | Brute force | Tries every possible combination on one account | Lockout, long passwords |
   | Dictionary attack | Tries words from a ready list on one account | Lockout, no common words |
   | Password spraying | Tries one common password on many accounts | MFA, banned-password lists |
   | Credential stuffing | Reuses leaked username/password pairs | MFA, unique passwords |

   - CAPTCHA and login rate-limiting (delays between tries) also slow down guessing.
   - MFA = something you know + something you have + something you are.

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

   **Correct answer: (c) Aircrack-ng.** Aircrack-ng is a suite of tools made for testing (and cracking) the security of Wi-Fi networks.

   **Why it is right:** Aircrack-ng works with a wireless card in *monitor mode*, a mode in which the card captures every nearby Wi-Fi frame, not only the ones meant for it. Its main parts are:
   - **airodump-ng** – captures packets and lists nearby networks.
   - **aireplay-ng** – injects packets, for example *deauthentication* frames that force a client to reconnect so its handshake can be captured.
   - **aircrack-ng** – recovers WEP keys by statistics and WPA/WPA2-PSK passphrases by dictionary attack.

   It comes pre-installed in Kali Linux and is the standard answer for "Wi-Fi hacking tool".

   **Why the others are wrong:**
   - (a) Wireshark is a general packet analyser; it reads traffic but does not crack Wi-Fi keys.
   - (b) Nessus is a vulnerability scanner for hosts and services.
   - (d) Snort is an intrusion detection/prevention system (IDS/IPS).

   **Remember for the exam:**

   | Tool | Main use |
   |---|---|
   | Aircrack-ng | Wi-Fi key cracking and auditing |
   | Wireshark | Packet capture and analysis |
   | Nmap | Port and network scanning |
   | Nessus / OpenVAS | Vulnerability scanning |
   | Snort / Suricata | IDS / IPS |
   | Metasploit | Exploitation framework |
   | John the Ripper / Hashcat | Password hash cracking |
   | Burp Suite | Web application testing |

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

   **Correct answer: (b) Pharming.** Pharming silently sends a user to a fake website even when the user types the correct web address.

   **Why it is right:** Pharming attacks the address lookup itself. It is done in two main ways:
   - **DNS cache poisoning (DNS spoofing):** the attacker puts a false entry into a DNS server's cache, so the real domain name now points to the attacker's IP address. One poisoned server can mislead many users at once.
   - **Hosts-file change:** malware edits the victim's local *hosts* file so the name maps to the fake site.

   The fake site looks like the real one and collects passwords or card numbers. Because no click on a bad link is needed, pharming is sometimes called "phishing without a lure".

   ![DNS spoofing: the attacker injects a fake DNS entry so the client's request for the real website is resolved to a fake website](images/computer-network-security-dns-spoofing.png)
   *Figure: DNS spoofing, the usual method behind pharming. Source: GeeksforGeeks.*

   **Why the others are wrong:**
   - (a) Phishing tricks the user with a fake email or message; the user must click the link. It does not change DNS.
   - (c) Man-in-the-Middle secretly sits between two parties to read or alter their traffic.
   - (d) SQL Injection attacks a database through input fields.

   **Remember for the exam:**
   - Phishing = fake email; spear phishing = targeted person; whaling = top executive; vishing = voice call; smishing = SMS.
   - Pharming = fake site through DNS/hosts poisoning.
   - Defence against DNS poisoning: **DNSSEC** (digitally signed DNS records) and HTTPS certificate checks.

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

   **Correct answer: (b) Password spraying.** Password spraying tries a few very common passwords (like `Welcome123`) against many different user accounts.

   **Why it is right:** Most systems lock an account after a few wrong tries on that same account. Password spraying avoids this. The attacker picks one popular password and tries it once on hundreds of accounts, then waits and tries the next password. Each account sees only one or two failures, so the lockout never triggers. In a big organisation, at least a few users usually have a weak password, so the attack often succeeds.

   **Why the others are wrong:**
   - (a) SQL injection puts SQL code into an input field to attack a database.
   - (c) XSS (Cross-Site Scripting) injects malicious JavaScript into a web page that other users open.
   - (d) A replay attack captures valid data (such as a login token) and sends it again later.

   **Remember for the exam:**

   | Attack | Passwords | Accounts | Beats lockout? |
   |---|---|---|---|
   | Brute force | All combinations | One | No |
   | Dictionary | Word list | One | No |
   | Password spraying | Few common ones | Many | Yes |
   | Credential stuffing | Leaked real pairs | Many | Often |

   - Best defences against spraying: MFA, banning common passwords, and watching for many failed logins across many accounts from one source.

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

   **Correct answer: (b) Evil twin.** An evil twin is a fake Wi-Fi access point that copies the name (SSID) of a real network to trick users into connecting.

   **Why it is right:** An *access point (AP)* is the device that provides a Wi-Fi network. In an evil twin attack, the attacker sets up his own AP with the same SSID as, say, a café's Wi-Fi, often with a stronger signal. Phones and laptops join it automatically. Now all the victim's traffic passes through the attacker, who can read it, show a fake login page (a fake *captive portal*) and steal passwords. It is the wireless form of phishing and leads to a man-in-the-middle position.

   **Why the others are wrong:**
   - (a) MAC filtering is a defence: the AP allows only listed hardware (MAC) addresses.
   - (c) Port scanning probes a host to find open ports and running services.
   - (d) Packet fragmentation splits an IP datagram into smaller pieces; attackers may abuse it to slip past filters, but it does not create an AP.

   **Remember for the exam:**
   - **Rogue AP:** any unauthorised AP plugged into a network (e.g. by an employee).
   - **Evil twin:** a rogue AP that imitates a real one.
   - **Deauthentication attack:** forces clients off the real AP so they reconnect to the twin.
   - **Wardriving:** driving around to find Wi-Fi networks.
   - Defences: use WPA2/WPA3-Enterprise, a VPN on public Wi-Fi, and HTTPS sites only.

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

   **Correct answer: (b) DOS.** A Denial-of-Service (DoS) attack floods a server or network with so much traffic that real users can no longer use it.

   **Why it is right:** Every system has limited bandwidth, memory and CPU. A DoS attack sends a huge number of packets or requests so these resources run out. The service becomes slow or stops. DoS attacks the **availability** part of the CIA triad (Confidentiality, Integrity, Availability). When the flood comes from many machines at once, usually a *botnet* (a network of infected computers), it is called **DDoS** (Distributed DoS).

   **Why the others are wrong:**
   - (a) Phishing tricks people into giving passwords through fake messages.
   - (c) Spoofing fakes an identity, such as a source IP address or an email sender.
   - (d) Sniffing quietly captures and reads network traffic.

   **Remember for the exam:**

   | DoS type | How it works |
   |---|---|
   | SYN flood | Sends many TCP SYNs and never completes the handshake |
   | Ping flood / Ping of death | Huge or oversized ICMP packets |
   | Smurf attack | Spoofed ICMP to a broadcast address, replies hit the victim |
   | UDP flood | Many UDP packets to random ports |
   | HTTP flood | Many web requests (application layer) |

   - DoS = one source; DDoS = many sources (botnet).
   - Defences: rate limiting, firewalls/IPS, SYN cookies, CDN and scrubbing services.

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

   **Correct answer: (b) Sending fraudulent emails to trick users into revealing credentials.** Phishing is a social engineering attack where the attacker pretends to be a trusted sender to steal passwords or bank details.

   **Why it is right:** *Social engineering* means attacking the person instead of the computer. In phishing, the attacker sends an email that looks like it came from a bank, a boss or a delivery company, for example "Your account will be closed, verify your password here". The link opens a fake login page. When the victim types the password, it goes straight to the attacker. Phishing messages often create urgency and have small spelling mistakes in the sender address or link.

   **Why the others are wrong:**
   - (a) Scanning ports to find open services is *port scanning* (reconnaissance).
   - (c) Overloading a server with traffic is a *DoS attack*.
   - (d) Intercepting Wi-Fi signals from a parking lot is *wardriving* or wireless sniffing.

   **Remember for the exam:**

   | Type | Channel / target |
   |---|---|
   | Phishing | Mass fake emails |
   | Spear phishing | One chosen person or group |
   | Whaling | Top executives (CEO, CFO) |
   | Vishing | Voice / phone calls |
   | Smishing | SMS text messages |
   | Clone phishing | Copy of a real email with a bad link |
   | Pharming | Fake site through DNS poisoning, no email needed |

   - Best defences: user awareness training, email filtering, checking the URL, and MFA.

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

   **Correct answer: (a) Guessing passwords by trying every word in a pre-defined list.** A dictionary attack tries passwords from a prepared word list instead of every possible combination.

   **Why it is right:** People often choose real words or common passwords such as `password`, `iloveyou` or `123456`. Attackers collect these into a *wordlist* (a "dictionary"), often from leaked password databases, and try each one. This is much faster than trying all combinations, but it fails if the password is not in the list. It is a smarter, smaller kind of brute-force attack.

   **Why the others are wrong:**
   - (b) Trying every possible combination of characters is a pure *brute-force attack*.
   - (c) Stealing a password notebook is physical theft, not a dictionary attack.
   - (d) Asking the user for the password is *social engineering*.

   **Remember for the exam:**

   | Attack | Idea | Speed / success |
   |---|---|---|
   | Brute force | Every combination | Always succeeds in the end, very slow |
   | Dictionary | Word list | Fast, fails on random passwords |
   | Hybrid | Words + numbers/symbols (`john2024!`) | Between the two |
   | Rainbow table | Pre-computed hash table | Very fast; stopped by *salting* |

   - *Salt* = random data added to a password before hashing, so the same password gives different hashes.
   - Defences: long random passwords, account lockout, salted slow hashes (bcrypt), MFA.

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

   **Correct answer: (b) Regular security awareness training for employees.** Social engineering attacks the human, so the best defence is to train the human.

   **Why it is right:** *Social engineering* is the art of tricking people into giving information or doing something unsafe, such as clicking a link, sharing a password or opening a door. The attacker uses trust, fear, urgency or curiosity. No firewall can stop an employee who willingly types a password into a fake page or tells it on the phone. Regular training teaches staff to spot fake emails, verify callers, never share passwords and report anything suspicious. Simulated phishing tests make the training stick.

   **Why the others are wrong:**
   - (a) A stronger firewall filters network traffic; it cannot stop a person from being fooled.
   - (c) Complex database passwords do not help if a user gives the password away.
   - (d) More server RAM improves performance, not security.

   **Remember for the exam:**

   | Technique | Meaning |
   |---|---|
   | Phishing | Fake emails or links |
   | Pretexting | A made-up story to get information ("I'm from IT support") |
   | Baiting | Leaving an infected USB drive to be picked up |
   | Tailgating / Piggybacking | Following an employee through a secured door |
   | Quid pro quo | Offering a favour or gift for information |
   | Shoulder surfing | Watching someone type a PIN or password |
   | Dumpster diving | Searching rubbish for papers with information |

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

   **Correct answer: a) Snooping.** The student gets hold of secret information (the exam paper) without permission. Unauthorised access to data is *snooping*, an attack on confidentiality.

   This is a classic example from Forouzan's *Cryptography and Network Security*. Forouzan sorts attacks by the security goal they threaten:

   - **Snooping** means unauthorised access to, or interception of, data. The exam paper is confidential, and the student read or took it without permission. Nothing was changed and nobody was impersonated, so the attack is snooping, a threat to **confidentiality**.

   **Why the other options are wrong**

   - b) Repudiation: a person falsely denies having sent or received a message. Nothing is being denied here.
   - c) Masquerading: the attacker pretends to be someone else (spoofing). The student did not pose as anyone.
   - d) Replaying: the attacker captures a message and sends it again later to gain something. No message is resent.

   **Remember for the exam**

   | Security goal attacked | Attacks (Forouzan) | Passive / Active |
   |---|---|---|
   | Confidentiality | Snooping, Traffic analysis | Passive |
   | Integrity | Modification, Masquerading, Replaying, Repudiation | Active |
   | Availability | Denial of Service | Active |

   - Forouzan's companion cases: a student changes a $10 cheque into $100 → **modification**; a student sends hundreds of emails using a fake return address → **masquerading** plus **denial of service**.
   - Passive attacks are hard to detect, so we *prevent* them (with encryption); active attacks are easier to detect.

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

   **Correct answer: b. Masquerade attack** (the attack described is really a *replay attack*, which is not among the options). Capturing a valid message and re-sending it later, unchanged, lets the attacker pose as the original sender, so of the printed options it fits masquerade best.

   **Why it is right:** Security books (William Stallings) split *active attacks*, those that change data or the system, into four kinds: masquerade, replay, modification of messages, and denial of service. A **replay attack** captures a valid message, such as a login request or "transfer 1000 Taka", and sends the same message again later. The receiver accepts it because it is a genuine message. The attacker does not need to read or change it. Stallings notes that a masquerade usually includes another active attack; for example, a captured authentication sequence is *replayed* so the attacker can pretend to be the real user. Since "Replay attack" is missing here, masquerade is the closest answer.

   **Why the others are wrong:**
   - a. Denial of service tries to stop a service, not to resend a message.
   - c. and d. "Simple attack" and "Complex attack" are not standard attack categories.

   **Remember for the exam:**

   | Passive attacks (only watch) | Active attacks (change or act) |
   |---|---|
   | Release of message contents (eavesdropping) | Masquerade (pretending to be someone else) |
   | Traffic analysis | Replay (resending captured data) |
   | | Modification of messages |
   | | Denial of service |

   - Passive attacks are hard to detect, so we *prevent* them (encryption). Active attacks are hard to prevent, so we *detect* them.
   - Defences against replay: timestamps, nonces (one-time random numbers), sequence numbers, session tokens.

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

   **Correct answer: d) Use input validation.** SQL injection happens when user input is treated as part of an SQL command, so checking and controlling every input is the way to stop it.

   **Why it is right:** In *SQL injection*, an attacker types SQL code into a form field. For example, in a login box he types `' OR '1'='1`. If the program joins the input straight into its query, the query becomes always true and the attacker logs in without a password:

   ```sql
   SELECT * FROM users WHERE name = '' OR '1'='1' AND pass = '';
   ```

   Input validation means checking that each input has the expected type, length and characters before using it. The strongest fix is a **parameterised query** (prepared statement), where the SQL command and the user data are sent separately, so the data can never become code.

   **Why the others are wrong:**
   - a) Showing database errors helps the attacker learn table and column names.
   - b) Not removing malicious code leaves the hole open.
   - c) Using input directly in a query is exactly what causes SQL injection.

   **Remember for the exam:**
   - Best defences: prepared statements / parameterised queries, stored procedures, input validation (whitelisting), escaping special characters, least-privilege database accounts, and a WAF (Web Application Firewall).
   - Types of SQLi: in-band (error-based, UNION-based), blind (boolean, time-based), out-of-band.
   - SQLi attacks the database layer; XSS attacks the user's browser.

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

   **Correct answer: d) Password guessing.** DoS, website defacement through SQL injection and directory traversal are standard *web server* attack types; password guessing is a general attack on user accounts.

   **Why it is right:** A web server attack exploits the server software, its configuration or the web application running on it:
   - **DoS attack** floods the web server until it cannot answer real users.
   - **Website defacement** changes the look of a site; one common way in is SQL injection.
   - **Directory traversal** (path traversal) uses `../` in a URL to read files outside the web root, e.g. `/../../etc/passwd`.

   Password guessing tries to log in to an account. It can be used against many systems, not just web servers, so the standard ethical-hacking lists of web server attacks leave it out. (Some lists do count brute-force logins as a web attack, so this is the textbook-key answer.)

   **Why the others are wrong:**
   - a) DoS is a classic web server attack.
   - b) Defacement using SQLi is a web server attack.
   - c) Directory traversal is a web server attack.

   **Remember for the exam:** Common web server attacks:
   - DoS / DDoS
   - DNS server hijacking and DNS amplification
   - Directory traversal
   - Website defacement
   - Web server misconfiguration
   - HTTP response splitting
   - Web cache poisoning
   - SSH brute force on the server, MITM, phishing to steal admin details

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

   **Correct answer: b) Steganography.** Steganography hides secret data inside an ordinary-looking file, such as an image or audio clip, so nobody even suspects a message is there.

   **Why it is right:** The word comes from Greek: *steganos* = covered, *graphein* = writing. The normal file is called the *cover* (cover image). The secret text is hidden inside it, for example by changing the **least significant bit (LSB)** of each pixel. This changes the colour so little that the eye cannot see it. The result is a *stego-image*. The receiver runs the reverse process and pulls the secret out.

   ![Image steganography: a cover image and secret text go into an embedding algorithm to make a stego-image, and the receiver extracts the cover image and text back](images/computer-network-security-image-steganography-process.png)
   *Figure: Image steganography process. Source: GeeksforGeeks.*

   **Why the others are wrong:**
   - a) Cryptography scrambles a message so it cannot be read, but everyone can see that a secret message exists.
   - c) "Overt writing" means open, visible writing, the opposite of hiding.
   - d) Coding replaces words with code words; it does not hide data inside a file.

   **Remember for the exam:**

   | | Cryptography | Steganography |
   |---|---|---|
   | Hides | The meaning | The existence of the message |
   | Output | Ciphertext (looks random) | Stego-file (looks normal) |
   | Detected by | Anyone sees it is secret | Hard to notice |

   - Types: image, audio, video, text and network steganography.
   - **Digital watermarking** is a related idea used to mark ownership.
   - Both can be combined: encrypt first, then hide.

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

   **Correct answer: d) Backdoor.** A backdoor is a hidden way into a system that lets an attacker come back later, skipping the normal login.

   **Why it is right:** After breaking into a system once, an attacker wants to return easily. So he installs a small program, adds a secret user account, or changes the settings of existing software (for example opening a remote-access port) so it accepts his connection under conditions he chooses. This hidden entrance is the *backdoor*. Backdoors are often installed by Trojans and hidden by rootkits. A *RAT* (Remote Access Trojan) is a common backdoor tool.

   **Why the others are wrong:**
   - a) Spyware secretly watches the user and sends out information; its goal is spying, not re-entry.
   - b) Ransomware encrypts files and demands payment to unlock them.
   - c) Cross-site scripting (XSS) injects scripts into web pages to attack other users' browsers.

   **Remember for the exam:**

   | Malware | Key idea |
   |---|---|
   | Virus | Attaches to a host file; needs a user to run it |
   | Worm | Spreads by itself over the network |
   | Trojan | Looks useful, hides harmful code; does not replicate |
   | Backdoor | Secret re-entry, bypasses authentication |
   | Rootkit | Hides the attacker and gives root-level control |
   | Spyware / Keylogger | Steals information / records keystrokes |
   | Ransomware | Encrypts data for a ransom |
   | Logic bomb | Runs when a condition (e.g. a date) is met |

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

   **Correct answer: B) Hidden bugs.** A software vulnerability is a weakness inside the software itself, and hidden bugs (coding mistakes) are exactly that.

   **Why it is right:** A *vulnerability* is a weakness that an attacker can use (*exploit*) to break security. In software, vulnerabilities come from errors made while designing or writing the program, such as missing input checks, buffer overflows or wrong permission checks. These bugs stay hidden until someone finds them. A bug that the vendor does not yet know about is called a **zero-day** vulnerability. Vendors fix such bugs by releasing *patches*.

   **Why the others are wrong:**
   - A) Lack of user knowledge is a **human** (people) vulnerability.
   - C) Radiation from a transmission line is a **physical / hardware** vulnerability (electromagnetic leakage).
   - D) Employees leaking internal information is an **insider threat**, a human and organisational weakness.

   **Remember for the exam:**
   - **Vulnerability** = weakness; **Threat** = something that can use the weakness; **Risk** = chance and impact of the threat using the weakness; **Exploit** = the actual code or method that uses it.
   - Common software vulnerabilities: buffer overflow, SQL injection, XSS, race conditions, weak authentication, unpatched software.
   - CVE (Common Vulnerabilities and Exposures) gives each public vulnerability an ID; CVSS scores its severity.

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

   **Correct answer: B) Malware.** A Trojan horse is a type of malware (malicious software) that pretends to be a useful program.

   **Why it is right:** The name comes from the Greek story of the wooden horse that hid soldiers inside. In computing, a Trojan looks like a game, a free tool or a crack, so the user installs it willingly. Once running, it does harmful work in the background: opening a backdoor, stealing passwords or logging keystrokes. A Trojan **does not copy itself** to other files or computers. This is the main point that separates it from a virus and a worm, so the general term "malware" is the correct answer.

   **Why the others are wrong:**
   - A) A virus attaches itself to other files and spreads when they run; a Trojan does not replicate.
   - C) A worm spreads on its own across networks; a Trojan needs the user to install it.
   - D) Spyware is a different malware type whose main goal is secret monitoring, although a Trojan may carry spyware.

   **Remember for the exam:**

   | | Virus | Worm | Trojan |
   |---|---|---|---|
   | Self-replicates? | Yes | Yes | No |
   | Needs a host file? | Yes | No | No (it is its own program) |
   | Needs user action? | Yes (run the file) | No | Yes (install it) |
   | Main trick | Infects files | Spreads over network | Disguise |

   - **Malware** is the umbrella term: virus, worm, Trojan, spyware, adware, ransomware, rootkit, keylogger, logic bomb.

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

   **Correct answer: C) Stealth Virus.** A stealth virus hides itself from antivirus software, often by staying in memory and showing scanners the clean, original data.

   **Why it is right:** A stealth virus takes control of the parts of the operating system that read files and disk sectors. When an antivirus program asks to read an infected file, the virus, already sitting in memory, intercepts the request and returns the old, uninfected version. The scanner sees nothing wrong. It may also hide the change in the file's size. This makes the virus very hard to detect. Booting from a clean disk, so the virus is not in memory, helps to find it.

   **Why the others are wrong:**
   - A) A cluster virus changes directory/file table entries so that running a program first runs the virus; hiding in memory is not its key feature.
   - B) A self-encrypting (encrypted) virus scrambles its own code to avoid signature matching, not by living in memory.
   - D) A macro virus is written in a macro language and lives in documents such as Word or Excel files.

   **Remember for the exam:**

   | Virus type | Key feature |
   |---|---|
   | Stealth | Hides changes from antivirus |
   | Memory-resident | Stays in RAM and infects files that are opened |
   | Polymorphic | Changes its code each time it spreads |
   | Metamorphic | Rewrites its whole code each time |
   | Encrypted | Code encrypted, small decryptor runs first |
   | Macro | Lives in documents (Word/Excel macros) |
   | Boot sector | Infects the boot sector / MBR |
   | Multipartite | Infects both files and boot sector |
   | File infector | Attaches to .exe / .com files |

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

   **Correct answer: b) Rootkit.** A rootkit is a set of hidden tools that gives an attacker administrator ("root") control, keeps a back door open and hides all traces of the break-in.

   **Why it is right:** The name joins *root* (the most powerful account in Unix/Linux) and *kit* (a set of tools). After an attacker gains access, he installs a rootkit. It replaces or changes system files and commands, or even the operating system *kernel* (the core of the OS), so that his files, processes and network connections do not show up in normal tools like `ls`, `ps` or Task Manager. It also leaves a back door so he can return. Because it hides inside the OS, a rootkit is very hard to remove; often the OS must be reinstalled.

   **Why the others are wrong:**
   - a) RFID (Radio Frequency Identification) reads tags by radio waves, as in ID cards.
   - c) TKIP (Temporal Key Integrity Protocol) is a Wi-Fi encryption protocol used in WPA.
   - d) A web beacon is a tiny invisible image in a web page or email that tracks whether it was opened.

   **Remember for the exam:**

   | Rootkit type | Where it hides |
   |---|---|
   | User-mode (application) | Replaces normal programs and libraries |
   | Kernel-mode | Changes the OS kernel |
   | Bootkit | Infects the boot loader / MBR |
   | Firmware / BIOS | Lives in hardware firmware |
   | Hypervisor (virtual) | Runs the OS inside its own virtual machine |

   - Detection: rootkit scanners, integrity checkers, booting from clean media.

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

   **Correct answer: a) Falsification of web pages.** Integrity means data must not be changed without permission, and falsifying a web page changes its data.

   **Why it is right:** Information security has three main goals, called the **CIA triad**:
   - **Confidentiality** – only authorised people can read the data.
   - **Integrity** – the data stays correct and is not altered without permission.
   - **Availability** – the data and services are ready when users need them.

   When an attacker falsifies (alters) a web page, the content is no longer what the owner published. This is an attack on integrity. Hashes and digital signatures are used to detect such changes.

   ![CIA triad showing Confidentiality, Integrity and Availability as the three goals of information security](images/computer-network-security-cia-triad.webp)
   *Figure: The CIA triad. Source: GeeksforGeeks.*

   **Why the others are wrong:**
   - b) Illegally copying stored data lets outsiders read it, so it breaks **confidentiality**; the data itself is not changed.
   - c) A DoS attack that overloads the system breaks **availability**.
   - d) Wiretapping (listening to communication) breaks **confidentiality**.

   **Remember for the exam:**

   | Goal | Attack that breaks it | Protection |
   |---|---|---|
   | Confidentiality | Eavesdropping, sniffing, data theft | Encryption, access control |
   | Integrity | Modification, falsification, MITM changes | Hashing, MAC, digital signatures |
   | Availability | DoS / DDoS, hardware failure | Redundancy, backups, load balancing |

   - Stallings' terms: **interception** → confidentiality, **modification** and **fabrication** → integrity, **interruption** → availability.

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

   **Correct answer: d) CSRF attack.** Cross-Site Request Forgery (CSRF) is a web application attack on a logged-in user's browser; it has nothing to do with DNS.

   **Why it is right:** *DNS* (Domain Name System) turns names like `example.com` into IP addresses. DNS attacks target this lookup. **CSRF**, in contrast, tricks a user who is already logged in to a site (say, online banking) into sending an unwanted request, for example by hiding a form or image link on another page. The browser automatically adds the user's cookies, so the bank thinks the request is real. It abuses the site's trust in the browser, not DNS. Defences are anti-CSRF tokens and SameSite cookies.

   **Why the others are wrong:**
   - a) Cache poisoning puts false records into a DNS resolver's cache; it is a DNS attack.
   - b) Denial of Service against DNS servers (e.g. DNS flood, DNS amplification) is a DNS attack.
   - c) DNS spoofing gives fake DNS replies to send users to the wrong IP; it is a DNS attack.

   **Remember for the exam:**

   | DNS attack | Idea |
   |---|---|
   | DNS spoofing / cache poisoning | Fake records send users to fake sites |
   | DNS hijacking | Change DNS settings or registrar records |
   | DNS amplification (DDoS) | Small spoofed query, large reply hits the victim |
   | DNS tunneling | Hide other data inside DNS queries |
   | NXDOMAIN / random subdomain attack | Flood resolvers with queries for fake names |

   - Main DNS defence: **DNSSEC** (signed DNS records).
   - Web app attacks (not DNS): CSRF, XSS, SQL injection.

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

   **Correct answer: d) World Informatix Cyber Security.** After the February 2016 heist, the Bangladesh Bank governor hired World Informatix Cyber Security, a US-based firm, to lead incident response, vulnerability assessment and remediation.

   **Why it is right:** In the **Bangladesh Bank cyber heist**, attackers broke into the bank's systems and sent fake payment orders through the **SWIFT** network to the bank's account at the **Federal Reserve Bank of New York**. They tried to move about US$951 million. About US$101 million went out: US$81 million to accounts in the **Philippines** (RCBC bank) and US$20 million to **Sri Lanka**, which was later recovered. To investigate and clean up, the governor engaged World Informatix Cyber Security (headed by Rakesh Asthana).

   **Why the others are wrong:**
   - a) Fortinet is a security vendor (firewalls), not the firm hired here.
   - b) Zacco is not linked to this incident.
   - c) Palo Alto Networks is a security vendor, not the firm hired here.

   **Remember for the exam:**
   - Date: 4–5 February 2016.
   - Channel: SWIFT (Society for Worldwide Interbank Financial Telecommunication).
   - Attackers blamed: the North Korea-linked **Lazarus Group** (per Symantec and BAE Systems).
   - A spelling mistake ("fandation" for "foundation") in one order raised suspicion and stopped a larger loss.
   - Governor Atiur Rahman resigned after the incident.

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

   **Correct answer: a) Denial-of-service (DoS) attack.** A DoS attack floods a service from a single source with so many requests that it slows down badly or stops.

   **Why it is right:** Every server can handle only a limited number of requests, connections and bytes per second. In a DoS attack, one attacking machine sends more traffic or requests than the target can handle, using up its bandwidth, memory or CPU. Real users then cannot get service. The key words in the question are **"single source"** and **"floods"**. If the same flood came from many machines at once, it would be a **DDoS** (Distributed Denial of Service) attack, usually run through a *botnet*.

   **Why the others are wrong:**
   - b) Spoofing fakes an identity, such as a source IP or email address.
   - c) Cross-site scripting (XSS) injects malicious scripts into web pages.
   - d) Buffer overflow writes more data into a memory buffer than it can hold, to crash a program or run attacker code; it is not a traffic flood.

   **Remember for the exam:**

   | | DoS | DDoS |
   |---|---|---|
   | Sources | One machine | Many machines (botnet) |
   | Ease of blocking | Easy (block one IP) | Hard |
   | Strength | Lower | Much higher |

   - DoS attacks the **availability** part of the CIA triad.
   - Examples: SYN flood, ping flood, Ping of Death, Smurf, Teardrop, HTTP flood.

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

   **Correct answer: D) UDP.** UDP (User Datagram Protocol) just sends packets with no connection set-up, no acknowledgement and no retransmission, so the packets travel unprotected.

   **Why it is right:** UDP is a *connectionless* transport-layer protocol. It does not do a handshake before sending, does not number or acknowledge packets, and does not resend lost ones. It only adds a small 8-byte header (source port, destination port, length, checksum) and sends the data. So there is no guarantee that packets arrive, arrive in order or arrive only once. This makes UDP fast and light, which suits DNS, video streaming, VoIP and online games, but it gives no reliability or protection.

   **Why the others are wrong:**
   - A) "OSL" is not a standard networking protocol.
   - B) NAT (Network Address Translation) changes private IP addresses to a public one; it does not send data by itself.
   - C) TCP is connection-oriented and reliable: it uses a three-way handshake, acknowledgements, retransmission and flow control.

   **Remember for the exam:**

   | Feature | TCP | UDP |
   |---|---|---|
   | Connection | Connection-oriented | Connectionless |
   | Reliability | Reliable (ACK, retransmit) | Unreliable |
   | Ordering | In order | No ordering |
   | Header size | 20–60 bytes | 8 bytes |
   | Speed | Slower | Faster |
   | Used by | HTTP, FTP, SMTP, SSH | DNS, DHCP, SNMP, TFTP, VoIP |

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

   **Correct answer: b. Phishing.** Phishing is an email that pretends to come from a trusted source and contains links to malicious or fake websites.

   **Why it is right:** The attacker sends emails that look like they came from a bank, a courier or the company's IT team. The message usually creates urgency ("verify your account now") and contains a link. The link opens a fake login page that steals the password, or a site that installs malware. The word comes from "fishing": the email is the bait, and the user is the fish.

   **Why the others are wrong:**
   - a. Viruses are malicious programs that attach to files; an email can carry one, but "an email with links to malicious sites" is the definition of phishing.
   - c. Rogue access points are unauthorised Wi-Fi access points placed on a network.
   - d. Man-in-the-middle is an attacker secretly placed between two parties to read or change their traffic.

   **Remember for the exam:**
   - **Spear phishing:** aimed at a specific person or team.
   - **Whaling:** aimed at top executives.
   - **Vishing:** phishing by voice call; **Smishing:** by SMS.
   - **Pharming:** redirects users to a fake site through DNS or hosts-file poisoning, without needing a link.
   - **Spam** is unwanted bulk email; phishing is spam with a fraudulent goal.
   - Defences: awareness training, spam filters, SPF/DKIM/DMARC email checks, hovering over links before clicking, MFA.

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

   **Correct answer: b. Encryption.** Strong encryption makes captured traffic unreadable and any change detectable, so a man-in-the-middle attacker gains nothing useful.

   **Why it is right:** In a *man-in-the-middle (MITM)* attack, the attacker secretly places himself between two parties, for example through ARP spoofing on a LAN or a fake Wi-Fi hotspot. All traffic then passes through him, so he can read or change it. If the traffic is encrypted end to end, for example with **TLS/HTTPS**, **SSH**, **IPsec** or a **VPN**, the attacker sees only random-looking ciphertext and cannot change it without being noticed. Good encryption protocols also check the other side's identity with digital certificates, which stops the attacker from posing as the server. That is why encryption is treated as the most effective single control. (Authentication helps too, and real systems combine both, but authentication alone does not hide the data.)

   **Why the others are wrong:**
   - a. Authentication on its own proves identity at login but leaves the data readable on the wire.
   - c. A popup blocker only stops browser pop-up windows.
   - d. An ACL (Access Control List) allows or blocks traffic by address or port; it cannot stop someone reading traffic already passing through him.

   **Remember for the exam:**

   | MITM method | Defence |
   |---|---|
   | ARP spoofing / poisoning | Static ARP entries, Dynamic ARP Inspection |
   | DNS spoofing | DNSSEC |
   | Evil twin Wi-Fi | WPA2/WPA3-Enterprise, VPN |
   | SSL stripping (HTTPS → HTTP) | HSTS |
   | Session hijacking | Encrypted, short-lived session tokens |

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

   **Correct answer: C) Data diddling.** Data diddling means illegally changing data just before or while it is entered into a computer (or while it is processed or sent), so that processing gives a fraudulent result. Often the data is changed back afterwards to hide the fraud.

   The word "diddle" means to cheat. Data diddling is usually done by an **insider**: a data-entry clerk, cashier or programmer who already has access. Because the computer processes whatever it is given, the system works normally and the output looks correct, which is why the attack is hard to catch. Example: a payroll clerk raises his own salary figure while typing the monthly sheet, the salary is paid, and then he restores the original value. Other examples: changing exam marks before they are entered, editing invoice amounts, or a virus that quietly alters spreadsheet numbers. It attacks **integrity**, the "I" in the CIA triad. Defences include input validation, separation of duties (one person enters, another checks), audit trails and logs, checksums or hashes, and regular reconciliation.

   **Why the other options are wrong:**
   - **A) Eavesdropping** – secretly listening to or capturing data in transit (a passive attack). It reads data but does not change it; it breaks confidentiality.
   - **B) Salami attack** – stealing many tiny amounts (a "slice" at a time), for example a fraction of a taka from thousands of bank accounts, so each loss is too small to notice but the total is big. The key idea is *many small thefts*, not changing data during entry. (Its money version is called *penny shaving*.)
   - **D) Logic bomb** – malicious code hidden inside a program that "explodes" (deletes files, crashes systems) when a condition is met, such as a date or an employee's name being removed from payroll. A logic bomb triggered by a date is called a *time bomb*.

   **Remember for the exam**

   | Attack | Key idea | Usually done by | CIA element hit |
   |---|---|---|---|
   | Data diddling | Change data at input/processing, maybe restore later | Insider (clerk) | Integrity |
   | Salami attack / penny shaving | Many very small thefts that add up | Insider programmer | Integrity |
   | Logic bomb | Hidden code runs when a condition becomes true | Disgruntled insider | Integrity / Availability |
   | Time bomb | Logic bomb triggered by date/time | Insider | Integrity / Availability |
   | Trojan horse | Useful-looking program with a hidden harmful part | Outsider | All |
   | Trapdoor / backdoor | Secret way to bypass login | Programmer | Confidentiality |
   | Eavesdropping / sniffing | Secretly capture traffic | Outsider | Confidentiality |
   | Email bombing | Flood a mailbox with mail | Outsider | Availability |
   | Web jacking | Take control of a website | Outsider | Integrity / Availability |
   | Phishing | Fake message to steal credentials | Outsider | Confidentiality |

   - Data diddling and salami attacks are classic **cyber crimes against property/finance** often listed in Indian and Bangladeshi cyber-law textbooks.
   - Inside threats are dangerous because the attacker already has legal access; the best control is **separation of duties** plus **auditing**.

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

   **Correct answer: (d) data packets.** A firewall checks every data packet that enters or leaves the internal network and allows or blocks it according to its rules.

   **Why it is right:** Data on a network travels in small units called *packets*. Each packet has a header with the source IP, destination IP, protocol and port numbers. A firewall sits at the border between the trusted internal network and the untrusted internet. For each packet it compares these header fields (and, in advanced firewalls, the connection state or even the content) with a list of rules. Matching packets are allowed; others are dropped. This stops unauthorised access.

   ![A firewall placed between the internal network (LAN) and the internet (WAN), checking all traffic that passes between them](images/computer-network-security-firewall-placement.webp)
   *Figure: Firewall placement between the internal network and the internet. Source: GeeksforGeeks.*

   **Why the others are wrong:**
   - (a) "Emails users" is not what a firewall inspects; email filtering is done by mail gateways.
   - (b) Updates are software patches, not the traffic the firewall examines.
   - (c) Connections are tracked by stateful firewalls, but the basic unit a firewall examines is the packet.

   **Remember for the exam:**

   | Firewall type | OSI layer | Checks |
   |---|---|---|
   | Packet-filtering | Network (3) / Transport (4) | IP, port, protocol of each packet |
   | Stateful inspection | 3–4 | Packet plus connection state |
   | Circuit-level gateway | Session (5) | TCP handshake |
   | Application / proxy | Application (7) | Content of the request |
   | Next-generation (NGFW) | 3–7 | All of the above plus IPS, app awareness |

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

   **Correct answer: (d) Intrusion Detection System (IDS).** An IDS watches a copy of network traffic, raises an alert when it sees something suspicious, and does not block packets itself.

   **Why it is right:** An IDS is placed *out of band*: it gets a copy of the traffic from a switch's SPAN (mirror) port or a network TAP, so it is not in the actual path of packets. Because of this it is **passive**. It can only detect and alert; an administrator must respond. An **IPS** (Intrusion Prevention System) is placed **inline**, directly in the traffic path, so it can drop or block bad packets automatically.

   ![IDS placement: traffic from the internet passes through the firewall into the LAN, and the IDS is attached to the LAN to monitor traffic heading to the workstations](images/computer-network-security-ids-placement.webp)
   *Figure: Typical IDS placement behind the firewall. Source: GeeksforGeeks.*

   **Why the others are wrong:**
   - (a) A stateful firewall is inline and actively allows or drops packets.
   - (b) An IPS is inline and drops malicious packets; that is the opposite of passive.
   - (c) A proxy server sits in the middle of connections and forwards (or refuses) requests for clients.

   **Remember for the exam:**

   | | IDS | IPS |
   |---|---|---|
   | Position | Out of band (copy of traffic) | Inline |
   | Action | Detect and alert | Detect and block |
   | Effect on speed | None | Can add delay |
   | Wrong decision costs | Missed attack | Blocks good traffic |

   - Detection methods: **signature-based** (matches known patterns, misses new attacks) and **anomaly-based** (flags unusual behaviour, more false positives).
   - **NIDS** watches a network; **HIDS** watches one host. Snort and Suricata are popular open-source IDS/IPS.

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

   **Correct answer: (b) A network security system that filters network traffic.** A firewall is hardware or software that allows or blocks network traffic based on a set of security rules.

   **Why it is right:** The name comes from buildings, where a firewall is a wall that stops fire from spreading. In networking, it is a barrier between a trusted network (your LAN) and an untrusted one (the internet). It examines incoming and outgoing packets and compares them with rules, for example "allow web traffic on port 443, block everything else". It can be a separate hardware device at the network edge, or software on one computer (such as Windows Defender Firewall).

   **Why the others are wrong:**
   - (a) A device for printing documents is a printer.
   - (c) Software for making presentations is a tool like PowerPoint.
   - (d) A device for storing data is a storage device such as a hard disk.

   **Remember for the exam:**
   - **Hardware (network) firewall:** protects a whole network; **software (host) firewall:** protects one computer.
   - Types: packet-filtering, stateful inspection, application-level (proxy) gateway, circuit-level gateway, next-generation firewall (NGFW).
   - **DMZ** (demilitarized zone): a separate zone between two firewalls for public servers such as web and mail servers.
   - A firewall cannot stop attacks that do not pass through it, such as an infected USB drive or an insider.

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

   **Correct answer: (b) To protect a network from unauthorized access.** A firewall's job is to keep unwanted outsiders out of a network while letting allowed traffic through.

   **Why it is right:** A firewall checks all traffic that enters or leaves a network against rules set by the administrator. Rules can be based on IP address, port number, protocol or application. Traffic that breaks the rules is blocked. This stops hackers from reaching internal computers, closes unused ports, and can also stop internal programs (like malware) from calling out. It is an access-control and security device.

   **Why the others are wrong:**
   - (a) A firewall does not make the internet faster; checking packets may even add a tiny delay.
   - (c) Permanent data storage is the job of disks and storage systems.
   - (d) Creating programs is done with compilers and IDEs.

   **Remember for the exam:**
   - Default rule policies: **default deny** (block everything not allowed — more secure) and **default allow**.
   - Inbound rules control traffic coming in; outbound rules control traffic going out.
   - Common ports a firewall controls: HTTP 80, HTTPS 443, SSH 22, FTP 21, Telnet 23, SMTP 25, DNS 53, RDP 3389.
   - Firewall = blocks by rules; IDS = detects and alerts; IPS = detects and blocks; antivirus = removes malware on a host.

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

   **Correct answer: (b) Monitor network traffic.** A firewall monitors and controls incoming and outgoing network traffic based on predefined security rules.

   **Why it is right:** Every packet that passes the firewall is checked: where it comes from, where it is going, which protocol and port it uses. Based on the rules, the firewall allows it, blocks it, and can log it. Watching and filtering traffic in this way protects the network from unauthorised access and many attacks. Firewall logs also help administrators see what is happening on the network.

   **Why the others are wrong:**
   - (a) Storing data is the job of storage devices and databases.
   - (c) Compiling programs is the job of a compiler.
   - (d) Creating backups is done by backup software and storage systems.

   **Remember for the exam:**

   | Device | Main job | OSI layer |
   |---|---|---|
   | Firewall | Filters traffic by rules | 3–7 |
   | IDS | Detects and alerts | 3–7 |
   | IPS | Detects and blocks inline | 3–7 |
   | Proxy server | Forwards requests for clients, can cache and hide them | 7 |
   | Router | Forwards packets between networks | 3 |
   | Switch | Forwards frames inside a LAN | 2 |

   - The first firewalls (late 1980s) were simple packet filters; stateful firewalls came next; NGFWs add deep packet inspection and application awareness.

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

   **Correct answer: (b) To host public-facing services (Web, Email) separate from the Internal LAN.** A DMZ (Demilitarized Zone) is a small, separate network where a company keeps the servers that people on the Internet must reach.

   A company's web server, mail server and DNS server must answer requests from strangers on the Internet. That makes them the easiest machines to attack. If they sat inside the private LAN (Local Area Network), a hacker who broke into one of them would already be inside, next to the company's private computers and databases. So these public servers are placed in a separate zone between the Internet and the LAN, guarded by firewalls. Outsiders may reach the DMZ, but the firewall blocks them from going further into the LAN. If a DMZ server is hacked, the damage stays in the DMZ.

   ![Dual-firewall DMZ: the router to the WAN connects to a front firewall; the DMZ with WWW, SMTP and DNS servers sits between the front firewall and a second firewall that protects the intranet LAN](images/computer-network-security-dmz-dual-firewall.png)
   *Figure: A DMZ built with two firewalls; public WWW, SMTP and DNS servers sit in the DMZ, the private LAN sits behind the second firewall. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) The core database holds sensitive data, so it stays deep inside the internal network, never in the DMZ.
   - (c) A DMZ is not a private link for one user's computer.
   - (d) Testing viruses safely is done in a *sandbox* (an isolated test environment), not a DMZ.

   **Remember for the exam:**
   - DMZ is also called a *perimeter network* or *screened subnet*.
   - Typical DMZ hosts: Web, Email (SMTP), DNS, FTP, VoIP servers.
   - Single-firewall DMZ: one firewall with three interfaces (Internet, DMZ, LAN) — cheaper, but one point of failure.
   - Dual-firewall DMZ: front (perimeter) firewall + back (internal) firewall — an attacker must break two devices.
   - The name comes from the military buffer zone between two countries.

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

   **Correct answer: (a) Network.** A classic (packet-filtering) firewall works mainly at the Network layer (Layer 3), because it decides by looking at IP addresses in each packet.

   A *firewall* is a security system, hardware or software, that checks traffic going in and out of a network and allows or blocks it using a set of rules. The basic packet-filter firewall reads the packet header: source IP, destination IP, and protocol. IP addressing belongs to the Network layer, so textbooks and exam keys place the firewall there. Many firewalls also look at TCP/UDP port numbers (Transport layer, Layer 4), and advanced ones such as proxy firewalls and Web Application Firewalls look at the data itself (Application layer, Layer 7). But the standard one-word answer is the Network layer.

   **Why the other options are wrong:**
   - (b) The Physical layer only moves raw bits over the cable; it cannot read addresses or rules.
   - (c) The Data link layer deals with MAC addresses and frames inside one LAN; a firewall's main job is IP-level filtering between networks.
   - (d) The Presentation layer handles data format, encryption and compression, not traffic filtering.

   **Remember for the exam:**

   | Firewall type | Works at | Checks |
   |---|---|---|
   | Packet filter | Network (L3) / Transport (L4) | IP address, port, protocol |
   | Stateful inspection | L3–L4 | state of each connection |
   | Circuit-level gateway | Session (L5) | TCP handshake validity |
   | Proxy / Application gateway | Application (L7) | actual HTTP, FTP data |
   | Next-generation firewall (NGFW) | L3–L7 | adds IPS, app awareness |

   </blockquote>
   </details>

8. **What is the function of a firewall?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A firewall monitors, filters and controls the incoming and outgoing network traffic according to a set of security rules.** It acts as a barrier between a trusted network (your LAN) and an untrusted network (the Internet).

   Think of a firewall as a security guard at the gate of a building. Every *packet* (a small piece of data travelling on the network) that wants to enter or leave is checked against a rule list written by the administrator. For each packet the firewall does one of three things: *accept* it (let it pass), *reject* it (block it and tell the sender), or *drop* it (block it silently). Blocked or unusual traffic is logged so the admin can see attack attempts. In this way the firewall stops unauthorised access to the private network while letting normal traffic through.

   ![A firewall placed between the internal network (LAN) and the Internet (WAN)](images/computer-network-security-firewall-placement.webp)
   *Figure: A firewall sits between the internal network and the Internet. Source: GeeksforGeeks.*

   **Remember for the exam:**
   - A firewall can be **hardware** (a separate appliance) or **software** (e.g., Windows Defender Firewall).
   - **Network firewall** protects a whole network; **host-based firewall** protects one computer.
   - Firewall types: packet filter, stateful inspection, circuit-level gateway, proxy (application-level), NGFW.
   - Default policy should be "deny" — whatever is not allowed by a rule is blocked.
   - A firewall does not replace antivirus: it cannot reliably detect viruses hidden inside allowed traffic, and it cannot stop an attack that never passes through it.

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

   **Correct answer: d) Application layer.** A proxy firewall understands application protocols like HTTP and FTP, so it filters traffic at the Application layer (Layer 7).

   A *proxy firewall* (also called an *application-level gateway*) stands in the middle of the conversation. The client connects to the proxy, not directly to the server. The proxy reads the full request — for example, the URL in an HTTP request or the command in an FTP session — checks it against its rules, and only then opens its own, separate connection to the real server. Because it reads and judges the actual application data, it works at the top layer of the OSI model. This gives very fine control (block a website, block file uploads) but makes it slower than a simple packet filter.

   **Why the other options are wrong:**
   - a) The Physical layer carries raw bits; no filtering decision is possible there.
   - b) The Data link layer handles MAC addresses within one LAN; proxies do not work on frames.
   - c) The Network layer is where the simple *packet-filter* firewall works (IP addresses), not the proxy.

   **Remember for the exam:**
   - Packet filter → Network layer; checks IP, port, protocol; fast, but cannot see content.
   - Circuit-level gateway → Session layer; checks only that the TCP handshake is valid.
   - Proxy / application gateway → Application layer; checks content; also called a *bastion host*.
   - A proxy hides internal IP addresses, because the outside world only sees the proxy.
   - Drawbacks of a proxy: slower, more complex to set up, needs a separate proxy for each protocol.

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

   **Correct answer: A) Securing the computer.** A firewall is a security tool: it protects a computer or network by blocking unauthorised traffic.

   A *firewall* checks every connection that tries to come into or go out of a computer. It compares the connection with a list of rules — for example, "allow web traffic on port 443, block everything else from outside". Traffic that breaks the rules is blocked. This keeps hackers, worms and unwanted programs from reaching the machine over the network. So its purpose is security, not doing the communication work itself.

   **Why the other options are wrong:**
   - B) Data transmission is done by network devices and protocols (NIC, router, TCP/IP); a firewall only decides whether traffic may pass.
   - C) Authentication (proving who a user is) is done with passwords, OTPs or certificates, not by a firewall.
   - D) A firewall does log traffic, but monitoring is only a means to its real goal, which is security.

   **Remember for the exam:**
   - Firewall = barrier between a trusted network and an untrusted network (Internet).
   - It works on rules: accept, reject, or drop each packet.
   - Hardware firewall protects a whole network; software firewall protects one host.
   - Firewall blocks; IDS (Intrusion Detection System) only detects and alerts; IPS (Intrusion Prevention System) detects and blocks.
   - Firewall ≠ antivirus: an antivirus scans files on the computer for malware.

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

   **Correct answer: (c) Unauthorized attack.** The main job of a firewall is access control: it stops unauthorised users and connections from entering a network.

   A *firewall* sits at the network boundary and checks each packet against rules (allowed IPs, ports, protocols). Anything not permitted is blocked, so an outsider cannot open an unauthorised connection to the protected machines. However, standard security references (for example NIST's firewall guide) say a firewall cannot reliably stop viruses hidden inside allowed traffic, such as an infected e-mail attachment, because the file can be compressed or encoded in many ways. It also cannot fully stop *data-driven attacks*, where harmful data or commands travel inside normal, allowed traffic and are run by the target program. So "All" overstates what a firewall does.

   **Why the other options are wrong:**
   - (a) A data-driven attack hides inside permitted traffic, so a normal firewall lets it through.
   - (b) Virus protection is the job of antivirus software; a firewall is not a virus scanner.
   - (d) "All" is wrong because (a) and (b) are known limits of a firewall.

   **Remember for the exam:**
   - A firewall **can**: block unauthorised access, hide internal addresses (with NAT/proxy), log traffic, enforce policy.
   - A firewall **cannot**: stop insider attacks that never cross it, stop viruses in allowed files, stop attacks that bypass it (e.g., a user's own modem), fix weak passwords.
   - So a firewall is used together with antivirus, IDS/IPS and user training (*defence in depth*).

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

   **Correct answer: B) IPS.** An IPS (Intrusion Prevention System) is a security device; routers, switches and hubs are connectivity devices.

   An *IPS* sits *inline*, which means all traffic must pass through it. It inspects every packet in real time and, when it finds an attack, it acts at once — it drops the bad packets, resets the connection, or blocks the attacker's IP address. It finds attacks by matching known attack patterns (*signatures*) or by spotting unusual behaviour (*anomalies*). Its only purpose is protection, so it is "security equipment".

   **Why the other options are wrong:**
   - A) A router forwards packets between different networks using IP addresses; its main purpose is routing, not security (even though it can hold simple access lists).
   - C) A switch connects devices inside a LAN and forwards frames by MAC address.
   - D) A hub simply repeats every incoming signal to all ports; it has no intelligence and no security.

   **Remember for the exam:**

   | Device | Purpose | Acts on threat? |
   |---|---|---|
   | Firewall | allow/block by rules | yes, blocks |
   | IDS | detect and alert | no, passive |
   | IPS | detect and block | yes, inline |
   | UTM | firewall + IPS + antivirus in one box | yes |
   | Router / Switch / Hub | connectivity | no |

   - IDS = "alarm system"; IPS = "alarm + guard".
   - NIPS protects a network; HIPS runs on one host.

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

   **Correct answer: B) Snort.** Snort is a free, open-source Network Intrusion Detection and Prevention System (NIDS/IPS). It inspects packets in real time, compares them against a set of rules, and raises an alert (or blocks the traffic) when it sees an attack.

   An *intrusion* is any unauthorised attempt to get into or misuse a system. An **IDS** (Intrusion Detection System) is like a CCTV camera with an alarm: it watches traffic and warns you. An **IPS** (Intrusion Prevention System) is like a security guard: it sits *inline* (in the path of traffic) and can stop the bad packets itself. Snort can work as both. Martin Roesch created Snort in 1998; his company Sourcefire was bought by Cisco in 2013, and Cisco (through its Talos team) still develops it. The current version is Snort 3.

   Snort runs in three modes:
   - **Sniffer mode** (`snort -v`) – prints packets to the screen.
   - **Packet logger mode** (`snort -l LOGDIR`) – saves packets to disk.
   - **NIDS mode** (`snort -c snort.conf`) – checks traffic against rules and raises alerts.

   A Snort rule looks like this:

   ```
   alert tcp any any -> 192.168.1.0/24 23 (msg:"Telnet attempt"; sid:1000001;)
   ```

   It means: raise an alert for any TCP traffic going to port 23 (Telnet) on the 192.168.1.0/24 network.

   ![IDS placement: traffic from the internet passes through the firewall into the LAN, and the IDS is attached to the LAN to monitor traffic heading to the workstations](images/computer-network-security-ids-placement.webp)
   *Notice the IDS sits behind the firewall and watches a copy of the traffic going to the LAN.*
   *Image: GeeksforGeeks*

   **Why the other options are wrong:**
   - **A) Nessus** – a *vulnerability scanner* by Tenable. It scans hosts for known weaknesses (missing patches, bad settings) and gives a report. It does not watch live traffic for intrusions.
   - **C) Nmap** – a *port scanner* ("Network Mapper"). It actively probes hosts to find which are up, which ports are open, and which OS and services they run.
   - **D) Wireshark** – a *packet analyzer* (sniffer). It captures and shows packets in detail so a human can study them, but it has no detection rules and raises no intrusion alerts.

   **Remember for the exam**

   | Tool | Category | Main job |
   |---|---|---|
   | Snort | NIDS / NIPS | Real-time, rule (signature) based intrusion detection |
   | Suricata | NIDS / NIPS | Multi-threaded Snort alternative |
   | Zeek (formerly Bro) | Network security monitor | Detailed traffic logs, behaviour analysis |
   | OSSEC, Wazuh | HIDS | Host-based intrusion detection (logs, file changes) |
   | Wireshark, tcpdump | Packet analyzer | Capture and inspect packets |
   | Nmap | Port scanner | Find hosts, open ports, services, OS |
   | Nessus, OpenVAS | Vulnerability scanner | Find known weaknesses |
   | Metasploit | Exploitation framework | Penetration testing |
   | Aircrack-ng | Wi-Fi tool | Crack WEP/WPA keys |
   | John the Ripper, Hashcat | Password cracker | Crack password hashes |

   - **NIDS** watches the network; **HIDS** watches one host (server or PC).
   - **Signature-based** detection matches known attack patterns (fast, misses new attacks). **Anomaly-based** detection flags unusual behaviour (can catch zero-day attacks, more false alarms).
   - **False positive** = alarm with no real attack. **False negative** = real attack missed (more dangerous).
   - IDS is *passive* (out-of-band, alerts only); IPS is *active* (inline, blocks).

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

   **Correct answer: C) Application layer (Layer 7).** A proxy firewall, also called an **application-level gateway (ALG)**, understands application protocols such as HTTP, FTP, SMTP and DNS. It reads the actual content of the traffic, so it works at the top layer of the OSI model.

   A proxy firewall stands *between* the user and the outside server and never lets them talk directly. The client connects to the proxy, the proxy checks the request (which website, which command, which file type), and if it is allowed, the proxy opens a **separate new connection** to the real server on the client's behalf. The reply comes back the same way and is checked again. Because it understands the application, it can block things like a specific URL, an FTP `PUT` command, a dangerous file attachment, or SQL injection inside a web request. Think of a post-office clerk who opens every parcel, checks what is inside, and then re-packs it in a new box before sending it on. The cost: this deep checking is slower than a simple packet filter, and you need a separate proxy for each protocol.

   **Why the other options are wrong:**
   - **A) Data link layer (Layer 2)** – deals with MAC addresses and frames. Filtering here is done by switches (MAC filtering, port security), not by proxy firewalls.
   - **B) Physical layer (Layer 1)** – deals with bits, cables and signals. No firewall decides anything at this layer.
   - **D) Network layer (Layer 3)** – where a **packet-filtering firewall** works, looking only at IP addresses (and usually ports and protocol). It cannot see what is inside the application data.

   **Remember for the exam**

   | Firewall type | OSI layer(s) | What it checks | Speed | Security |
   |---|---|---|---|---|
   | Packet filtering (stateless) | 3 (and 4) | Source/destination IP, port, protocol, one packet at a time | Fastest | Lowest |
   | Circuit-level gateway | 5 (Session) | TCP handshake / session is valid (e.g. SOCKS) | Fast | Medium |
   | Stateful inspection | 3-4 | Packet + connection state table | Fast | Medium-high |
   | Application-level gateway (proxy firewall) | **7** | Full application content | Slowest | High |
   | Next-Generation Firewall (NGFW) | 3-7 | Stateful + deep packet inspection + IPS + app awareness | Varies | Highest |
   | Web Application Firewall (WAF) | 7 | HTTP/HTTPS only (SQLi, XSS) | Varies | High for web apps |

   - Proxy firewall = **application gateway** = **application-level gateway (ALG)**. It often runs on a hardened server called a **bastion host**.
   - **Deep Packet Inspection (DPI)** means reading the payload, not just the header.
   - A proxy firewall hides internal IP addresses because the outside server sees only the proxy's address.
   - Circuit-level gateway works at the **session layer**; it does not look inside the data.
   - Firewall architectures: screening router, dual-homed host, screened host, screened subnet (**DMZ**).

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

   **Correct answer: B) Deny All (Default Deny / Whitelist).** A default-deny policy blocks every connection unless a rule clearly allows it. This is the recommended, most secure way to set up a firewall.

   A firewall checks traffic against a list of rules from top to bottom. The first rule that matches decides what happens. But what if **no** rule matches? That is decided by the *default policy*:
   - **Default deny** – "If I did not say yes, the answer is no." Only listed services (for example HTTPS on port 443 to the web server) get through. Everything else is dropped. This is also called **whitelisting** or **allow-listing**, and many firewalls put an invisible **implicit deny** rule at the end of the list (Cisco ACLs end with an implicit `deny any`; FortiGate has "implicit deny policy 0").
   - **Default allow** – "If I did not say no, the answer is yes." Everything passes except what is blocked. It is easier but dangerous, because any new or forgotten service is exposed.

   Think of a guest list at a wedding: only people whose names are on the list may enter (default deny), versus letting everyone in except a few people on a "banned" list (default allow). The first is safer. Default deny follows the **principle of least privilege**: give only the access that is truly needed.

   ```
   iptables -P INPUT DROP                       # default policy: drop everything
   iptables -A INPUT -p tcp --dport 443 -j ACCEPT   # explicitly allow HTTPS
   iptables -A INPUT -p tcp --dport 22 -s 10.0.0.0/8 -j ACCEPT  # allow SSH only from inside
   ```

   **Why the other options are wrong:**
   - **A) Implicit Allow (Permissive)** – the opposite: everything is allowed unless blocked (a blacklist). Easy but insecure.
   - **C) Stateless Packet Filtering** – a *type* of firewall that checks each packet alone (IP, port, protocol) without remembering connections. It is a technique, not a default policy; it can be set to default allow or default deny.
   - **D) Port Forwarding** – a NAT feature that sends traffic arriving on a public port to a specific internal device (for example public port 8080 to 192.168.1.10:80). It opens a path; it is not a deny-by-default policy.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Default deny / whitelist / allow-list | Block all, allow only listed items (most secure) |
   | Default allow / blacklist / deny-list | Allow all, block only listed items (less secure) |
   | Implicit deny | Hidden final rule that drops anything not matched |
   | Explicit deny | A rule you write yourself to block something (often to log it) |
   | Least privilege | Give users/systems only the minimum access needed |
   | Fail-secure (fail-closed) | If the firewall fails, it blocks traffic |
   | Fail-open | If the device fails, it lets traffic pass (favours availability) |

   - Firewall rules are processed **top to bottom, first match wins**, so put specific rules above general ones.
   - Firewall actions: **allow/accept**, **deny/reject** (sends an error back), **drop/discard** (silently ignores).
   - Ingress filtering = checks incoming traffic; egress filtering = checks outgoing traffic.
   - Whitelisting is also used for applications (**application whitelisting**) and email senders.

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

   **Correct answer: C) Salted hashing.** A *salt* is a random value added to each password before hashing, which makes ready-made rainbow tables useless.

   A *hash function* turns a password into a fixed-length string (the hash) that cannot be turned back into the password. Systems store the hash, not the password. A *rainbow table* is a huge pre-computed list of "password → hash" pairs. If hashes are stored plainly, an attacker who steals them can look each one up in the table and find the passwords quickly. With salting, the system generates a different random salt for each user, joins it to the password, and hashes the result. Now the same password gives a different hash for every user, and a pre-computed table would have to be rebuilt for every single salt — which is not practical. The salt is stored next to the hash; it does not need to be secret.

   **Why the other options are wrong:**
   - A) Plain-text storage gives every password away the moment the database leaks.
   - B) Reversible encryption can be undone by anyone who steals the key, revealing all passwords.
   - D) Base64 is only an *encoding* (a format change); anyone can decode it instantly.

   **Remember for the exam:**
   - Hashing is one-way; encryption is two-way (reversible with a key); encoding has no key at all.
   - Salt → unique per user, random, stored with the hash; defeats rainbow tables and shows nothing when two users share a password.
   - *Pepper* → a secret value kept outside the database, added on top of the salt.
   - Best password-hashing algorithms: Argon2, bcrypt, scrypt, PBKDF2 (deliberately slow).
   - Fast hashes like MD5 or plain SHA-256 are poor choices for passwords.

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

   **Correct answer: (c) Use a unique salt and a password-hashing algorithm.** A random salt per user plus a slow password-hashing function makes each guess expensive and stops reuse of pre-computed tables.

   An *offline guessing attack* happens after an attacker steals the password database. They can now try millions of guesses per second on their own computer, with no login limits. Two things slow them down. First, a unique *salt* (random value) is added to each password before hashing, so identical passwords get different hashes and *rainbow tables* (pre-computed hash lists) stop working. Second, a special *password-hashing algorithm* such as Argon2id, bcrypt or scrypt is deliberately slow and can be tuned to take more time or memory. If one guess costs 100 milliseconds instead of a microsecond, cracking becomes far too slow.

   **Why the other options are wrong:**
   - (a) Plaintext storage gives the attacker every password immediately.
   - (b) Reversible encryption alone fails as soon as the key is stolen, and the key usually sits on the same server.
   - (d) "None" is wrong because (c) is the standard, recommended practice.

   **Remember for the exam:**
   - Online attack → guessing at the login page; stopped by account lockout, CAPTCHA, rate limiting.
   - Offline attack → guessing on a stolen hash file; slowed by salt + slow hash.
   - Dictionary attack → tries common words; brute-force → tries every combination; rainbow table → looks up pre-computed hashes.
   - Recommended: Argon2id (first choice), scrypt, bcrypt, PBKDF2.
   - Adding a work factor (cost) makes the hash slower as hardware gets faster.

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

   **Correct answer: (c) SHA-256.** SHA-256 (Secure Hash Algorithm, 256-bit) is a cryptographic hash function; the other three are encryption or key-exchange algorithms.

   A *cryptographic hash function* takes input of any size and produces a fixed-size output called a *digest*. It is one-way (you cannot get the input back from the digest), and a tiny change in the input changes the digest completely. SHA-256 always produces a 256-bit (32-byte) digest, usually written as 64 hexadecimal characters. Hashes are used to check *integrity* (was the file changed?), to store passwords, inside digital signatures, and in blockchains such as Bitcoin.

   **Why the other options are wrong:**
   - (a) AES (Advanced Encryption Standard) is a *symmetric* block cipher — one shared key encrypts and decrypts.
   - (b) RSA is an *asymmetric* (public-key) algorithm used for encryption and digital signatures.
   - (d) Diffie-Hellman is a *key exchange* protocol; it lets two parties agree on a secret key, but it neither hashes nor encrypts data.

   **Remember for the exam:**

   | Hash | Digest size | Status |
   |---|---|---|
   | MD5 | 128 bits | broken |
   | SHA-1 | 160 bits | broken (collisions found) |
   | SHA-256 (SHA-2 family) | 256 bits | secure |
   | SHA-512 | 512 bits | secure |
   | SHA-3 | 224–512 bits | secure, newest standard |

   - Symmetric: DES, 3DES, AES, Blowfish, RC4. Asymmetric: RSA, ECC, ElGamal, DSA. Key exchange: Diffie-Hellman.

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

   **Correct answer: (c) Salted Hash.** Storing a salted hash of each password, instead of the password itself, is the standard safe technique.

   A *hash* is a one-way function: it turns the password into a fixed string that cannot be turned back. When the user logs in, the system hashes the typed password and compares the two hashes; the real password is never stored. A *salt* is a random value, different for each user, added to the password before hashing. Because of the salt, two users with the same password get different hashes, and an attacker cannot use a *rainbow table* (a pre-computed list of hashes of common passwords) to crack them in bulk.

   **Why the other options are wrong:**
   - (a) A text file stores passwords in readable form; anyone who opens the file sees them.
   - (b) Encryption is two-way: if the key is stolen, all passwords can be decrypted. Passwords never need to be read back, so one-way hashing is the better choice.
   - (d) Plain-text storage is the worst practice — one leak exposes every account.

   **Remember for the exam:**
   - Hashing = one-way; encryption = two-way; encoding (Base64) = no security at all.
   - Salt defeats rainbow tables and hides identical passwords.
   - Slow password hashes: bcrypt, scrypt, Argon2, PBKDF2.
   - Other password-security techniques: strong password policy, multi-factor authentication (MFA), account lockout after failed attempts.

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

   **Correct answer: (c) Store passwords using salted hashing.** A database should keep only a salted, slow hash of each password, never the password itself.

   *Hashing* converts a password into a fixed-length value that cannot be reversed. At login, the server hashes the entered password with the same salt and compares the result with the stored hash. A *salt* is a random string, unique to each user, added before hashing. It makes every hash unique even when passwords repeat, and it defeats *rainbow tables* (huge pre-computed hash lists). For best protection, use an algorithm built for passwords — Argon2, bcrypt or scrypt — because they are intentionally slow, which makes guessing very costly for an attacker.

   **Why the other options are wrong:**
   - (a) Plain text exposes every password the moment the database leaks.
   - (b) Encryption only is reversible; whoever steals or misuses the key can read all passwords.
   - (d) A text file is just plain-text storage in another place — equally unsafe.

   **Remember for the exam:**
   - Salt: random, unique per user, stored beside the hash, not secret.
   - Pepper: an extra secret value kept outside the database.
   - Avoid fast hashes (MD5, SHA-1, plain SHA-256) for passwords; they can be guessed billions of times per second on GPUs.
   - Salting stops pre-computed attacks; a slow hash stops brute force and dictionary attacks.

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

   **Answer: (i) Alice encrypts with Bob's public key; (ii) Bob decrypts with Bob's private key.** Anyone may use Bob's public key to lock a message, but only Bob's matching private key can unlock it, so only Bob can read it.

   **Concept:** In *asymmetric key cryptography* (also called public-key cryptography), each person has a **pair** of mathematically linked keys:

   - *Public key* — shared openly with everyone.
   - *Private key* — kept secret by its owner only.

   Whatever one key encrypts, only the other key of the same pair can decrypt. To send a secret to Bob, Alice must use a key that only Bob can "undo". That means she encrypts with **Bob's public key**, and Bob decrypts with **his own private key**. Even Alice cannot decrypt the ciphertext after sending it.

   ![Public-key encryption: plain text goes through an encryption algorithm using the receiver's public key, becomes cipher text, and the receiver's private key decrypts it back to plain text](images/computer-network-security-public-key-encryption.jpg)
   *Figure: The receiver's public key (known to everyone) encrypts; only the receiver's private key decrypts. Source: GeeksforGeeks.*

   **Common mistakes:**

   - Using Alice's private key to encrypt — that does not hide the message, because anyone can decrypt it with Alice's public key. That is how a *digital signature* works, not secrecy.
   - Using Alice's public key — Bob does not have Alice's private key, so he could not decrypt.

   **Remember for the exam:**

   | Goal | Encrypt / sign with | Decrypt / verify with |
   |---|---|---|
   | Confidentiality (secret message to Bob) | Bob's public key | Bob's private key |
   | Digital signature (prove Alice sent it) | Alice's private key | Alice's public key |

   - Asymmetric algorithms: RSA, ECC, Diffie–Hellman (key exchange), DSA.
   - Symmetric algorithms (one shared key): AES, DES, 3DES.
   - With $n$ users, asymmetric needs $2n$ keys; symmetric needs $n(n-1)/2$ keys.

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

   **Correct answer: (d) RSA.** RSA uses a pair of different keys — a public key and a private key — so it is an asymmetric algorithm.

   In *asymmetric* (public-key) cryptography each person has two mathematically linked keys. The *public key* is shared with everyone; the *private key* is kept secret. Data encrypted with one key can only be decrypted with the other. RSA, named after Rivest, Shamir and Adleman (1977), is the best-known example. Its security rests on the fact that multiplying two large primes is easy, but factoring their product back into those primes is extremely hard. In *symmetric* cryptography, by contrast, one shared secret key is used both to encrypt and to decrypt.

   **Why the other options are wrong:**
   - (a) DES (Data Encryption Standard) is symmetric: one 56-bit key.
   - (b) AES (Advanced Encryption Standard) is symmetric: one 128, 192 or 256-bit key.
   - (c) Triple DES applies DES three times, still with shared secret keys — symmetric.

   **Remember for the exam:**

   | Symmetric (one key) | Asymmetric (key pair) |
   |---|---|
   | DES, 3DES, AES, Blowfish, Twofish, RC4, IDEA | RSA, ECC, ElGamal, DSA, Diffie-Hellman (key exchange) |
   | fast, good for bulk data | slow, good for key exchange and signatures |
   | problem: sharing the key safely | solves key distribution |

   - n users need n(n−1)/2 keys in symmetric systems but only 2n keys in asymmetric systems.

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

   **Correct answer: (b) RSA.** A digital signature needs a public/private key pair, and RSA is the most common public-key algorithm used to make one.

   A *digital signature* proves who sent a message and that it was not changed. The sender first runs the message through a *hash function* to get a short *digest*. Then the sender encrypts this digest with their own **private key** — the result is the signature. The receiver decrypts the signature with the sender's **public key** to get the digest back, hashes the received message again, and compares the two. If they match, the message is genuine and unchanged. Since only the sender holds the private key, nobody else could have made that signature.

   ![Digital signature flow: sender hashes the message, encrypts the digest with the private key, sends message plus signature; receiver decrypts with the public key, recomputes the hash and compares digests](images/computer-network-security-digital-signature-working.webp)
   *Figure: How a digital signature is created and verified. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) AES is a symmetric cipher; both sides share the same key, so it cannot prove which side made the signature.
   - (c) DES is also symmetric, and old and weak.
   - (d) Diffie-Hellman only lets two parties agree on a shared secret key; it does not sign anything.

   **Remember for the exam:**
   - Signature algorithms: RSA, DSA (Digital Signature Algorithm, used in DSS), ECDSA (elliptic-curve version).
   - Sign with the **sender's private key**; verify with the **sender's public key**.
   - Services: integrity, authentication, non-repudiation (not confidentiality).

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

   **Correct answer: (b) RSA.** Digital signatures are built on public-key (asymmetric) cryptography, and RSA is the classic signature algorithm among these options.

   To sign, the sender hashes the message to get a *digest* (a short fixed-size fingerprint) and then encrypts that digest with their **private key**. That encrypted digest is the signature. To check it, the receiver uses the sender's **public key** to recover the digest and compares it with a fresh hash of the message. A match proves the message came from the private-key owner and was not altered. RSA supports exactly this: anything "locked" with the private key can be "unlocked" only with the matching public key.

   **Why the other options are wrong:**
   - (a) AES is a symmetric cipher. Both parties share one key, so a signature made with it could have come from either side — it cannot prove identity.
   - (c) DES is symmetric too, with the same problem (and it is outdated).
   - (d) Diffie-Hellman is a key-exchange method; it creates a shared secret but cannot sign or verify.

   **Remember for the exam:**
   - Signature schemes: RSA, DSA (in the Digital Signature Standard, DSS), ECDSA, EdDSA.
   - A signature = hash + private-key operation. The hash (e.g., SHA-256) keeps it short.
   - Verification needs the sender's public key, usually taken from a digital certificate issued by a Certificate Authority (CA).
   - Digital signature gives integrity, authentication and non-repudiation.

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

   **Correct answer: (d) All of the above.** Secure e-mail systems such as PGP and S/MIME use a symmetric cipher like AES, a public-key algorithm like RSA, and a hash function like SHA together.

   E-mail security needs several jobs done at once, and each job uses a different kind of algorithm:
   - **Confidentiality (secrecy):** the message body is encrypted with a fast symmetric cipher using a random one-time *session key* — AES in modern OpenPGP/S/MIME (older PGP used IDEA, CAST-128 or 3DES).
   - **Key delivery:** the session key itself is encrypted with the receiver's RSA public key, so only the receiver can unlock it.
   - **Authentication and integrity:** the message is hashed with SHA, and the hash is signed with the sender's RSA private key — this is the digital signature.

   So all three algorithms play a part in securing one e-mail.

   **Why not a single option:**
   - (a), (b) and (c) are each only one piece; none of them alone provides secrecy, key exchange and signature together.

   **Remember for the exam:**
   - PGP (Pretty Good Privacy) was created by Phil Zimmermann in 1991; the open standard is OpenPGP.
   - PGP services: authentication, confidentiality, compression (ZIP), e-mail compatibility (Radix-64), segmentation.
   - S/MIME (Secure/Multipurpose Internet Mail Extensions) uses X.509 certificates from a CA; PGP uses a "web of trust".
   - Mail protocols: SMTP (port 25) sends, POP3 (110) and IMAP (143) receive; their secure versions run over SSL/TLS.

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

   **Correct answer: (b) Asymmetric Key Algorithm.** A digital signature uses a key pair — the private key signs and the public key verifies — which is asymmetric cryptography.

   In *asymmetric* cryptography each user has two linked keys. The *private key* stays secret with the owner; the *public key* is given to everyone. To sign, the sender hashes the message and encrypts the hash with their private key. Anyone can then verify it with the sender's public key. Because only the owner has the private key, a valid signature proves who signed and that the message was not changed. A hash function is used inside the process, but the "encryption" step of signing is done with the asymmetric private key.

   **Why the other options are wrong:**
   - (a) Symmetric algorithms use one shared key; both sides could make the same "signature", so it cannot prove the sender's identity.
   - (c) Hashing alone gives integrity but no proof of identity — anyone can compute a hash. A signature needs hashing **plus** an asymmetric key.
   - (d) A stream cipher (e.g., RC4) is a type of symmetric cipher that encrypts bit by bit; it is not used for signatures.

   **Remember for the exam:**
   - Signing key = sender's private key; verifying key = sender's public key.
   - Encryption for secrecy is the opposite: encrypt with the receiver's public key, decrypt with the receiver's private key.
   - Common signature algorithms: RSA, DSA, ECDSA.
   - Services of a digital signature: integrity, authentication, non-repudiation.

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

   **Correct answer: (গ) Asymmetric key based.** RSA uses two different keys — a public key and a private key — so it is an asymmetric (public-key) algorithm.

   RSA was published in 1977 by Rivest, Shamir and Adleman. Each user creates a key pair. The *public key* (n, e) is shared openly; the *private key* (n, d) is kept secret. Data encrypted with the public key can only be decrypted with the private key. The key pair is built from two large secret prime numbers p and q, with n = p × q. RSA is safe because factoring a very large n back into p and q is practically impossible with current computers. RSA is used for encrypting small data such as session keys and for digital signatures.

   **Why the other options are wrong:**
   - (ক) Symmetric algorithms (DES, AES) use one shared key for both encryption and decryption; RSA uses two.
   - (খ) RSA has nothing to do with blockchain; blockchains mainly use hash functions (SHA-256) and elliptic-curve signatures.
   - (ঘ) "None" is wrong because (গ) is correct.

   **Remember for the exam:**
   - RSA key generation: choose primes p, q → n = p×q → φ(n) = (p−1)(q−1) → pick e coprime to φ(n) → d = e⁻¹ mod φ(n).
   - Encryption: C = Mᵉ mod n; decryption: M = Cᵈ mod n.
   - Typical key sizes: 2048 or 3072 bits.
   - Other asymmetric algorithms: ECC, ElGamal, DSA; Diffie-Hellman is asymmetric too but only for key exchange.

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

   **Correct answer: (ক) c = E(M, K).** An encryption function takes the plaintext message M and a key K and outputs the ciphertext c.

   In cryptography we write the steps as functions:
   - *Plaintext* (M or P) — the readable original message.
   - *Key* (K) — the secret value that controls the transformation.
   - *Ciphertext* (C) — the scrambled, unreadable output.
   - *Encryption* E turns plaintext into ciphertext using the key: **C = E(M, K)** (some books write E_K(M) or E(K, M)).
   - *Decryption* D reverses it: **M = D(C, K)**.

   The key is essential: without it, anyone who knows the algorithm could reverse the output, which would give no security (this is *Kerckhoffs's principle* — the algorithm may be public, only the key must be secret).

   **Why the other options are wrong:**
   - (খ) N = D(e, K) uses D, the decryption function, not encryption.
   - (গ) e = E(M) has no key, so it is not a proper cipher — anyone could reverse it.
   - (ঘ) "None" is wrong because (ক) is the correct form.

   **Remember for the exam:**
   - Symmetric: C = E(K, M), M = D(K, C) — the same key K both ways.
   - Asymmetric: C = E(PU_b, M), M = D(PR_b, C) — encrypt with receiver's public key, decrypt with receiver's private key.
   - Hash: h = H(M) — no key, one-way.
   - Cryptanalysis = trying to recover M or K without being given the key.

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

   **Correct answer: (d) None of the above statements is false.** All three statements (a), (b) and (c) are accepted as true in standard textbook wording.

   - (a) A *symmetric* key system uses one single secret key that both sender and receiver share. Many books call this shared secret key a "private key" (and symmetric cryptography "private-key cryptography"), so the statement is taken as true.
   - (b) An *asymmetric* system uses a pair: a public key, given to everyone, and a private key, kept by the owner. True.
   - (c) *PKI* (Public Key Infrastructure) is the system of Certificate Authorities, certificates and policies that manages public keys. It is built on asymmetric cryptography. True.

   Since none of (a), (b), (c) is false, the answer is (d). One point of care: the term "private key" in (a) means "secret shared key"; it is not the same as the private half of a public/private key pair. That loose wording is why some students pick (a), but the standard key marks (d).

   **Remember for the exam:**

   | | Symmetric | Asymmetric |
   |---|---|---|
   | Keys | 1 shared secret key | public + private pair |
   | Other name | secret-key / private-key cryptography | public-key cryptography |
   | Speed | fast | slow |
   | Examples | DES, 3DES, AES, Blowfish | RSA, ECC, ElGamal, DSA |
   | Main use | bulk data encryption | key exchange, digital signatures, PKI |

   - PKI parts: CA (issues certificates), RA (verifies identity), certificate (X.509), CRL (revoked certificates list).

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

   **Correct answer: (c) Diffie-Hellman.** In Diffie-Hellman key exchange, two parties use public numbers G and N to build the same shared secret key K = G^(xy) mod N without ever sending it.

   *Diffie-Hellman* (1976) solves this problem: how can two people agree on a secret key over a channel that everyone can see? The steps:
   - Both agree publicly on a large prime N and a base G (a primitive root of N).
   - Alice picks a secret number x and sends R1 = G^x mod N.
   - Bob picks a secret number y and sends R2 = G^y mod N.
   - Alice computes K = (R2)^x mod N; Bob computes K = (R1)^y mod N.
   - Both get K = G^(xy) mod N. An eavesdropper sees G, N, R1 and R2, but finding x or y from them (the *discrete logarithm problem*) is extremely hard.

   The result is a symmetric key, used afterwards with a cipher such as AES.

   ![Diffie-Hellman explained with paint: both start with a common colour, add their own secret colour, swap the mixtures in public, then add their secret colour again to reach the same common secret](images/computer-network-security-diffie-hellman-key-exchange.png)
   *Figure: Diffie-Hellman key exchange shown with paint colours. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) Needham-Schroeder uses a trusted Key Distribution Center (KDC) and nonces, not G^xy mod N.
   - (b) Otway-Rees also relies on a trusted server to hand out session keys.
   - (d) Kerberos is a ticket-based authentication system with a KDC (built on Needham-Schroeder).

   **Remember for the exam:**
   - Small example: N = 23, G = 5, x = 4, y = 3 → R1 = 4, R2 = 10 → K = 18.
   - Diffie-Hellman exchanges keys only; it does not encrypt data or sign.
   - Weakness: plain Diffie-Hellman has no authentication, so it is open to a *man-in-the-middle* attack.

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

   **Correct answer: (c) SSL's final version was SSL 4.0.** This is false: the last SSL version was SSL 3.0 (1996); after that the protocol was renamed and upgraded as TLS 1.0 (1999).

   *SSL* (Secure Sockets Layer) was created by Netscape to protect data travelling between a web browser and a server. It gives *privacy* (encryption), *authentication* (checking the server's certificate), and *integrity* (detecting changes). SSL 1.0 was never released because of serious flaws. SSL 2.0 came out in 1995 and SSL 3.0 in 1996. The IETF then standardised the next version as *TLS* (Transport Layer Security) 1.0. TLS kept improving (1.1, 1.2, 1.3), and today all SSL versions are considered insecure. People still say "SSL certificate", but the protocol in use is TLS. There was never an SSL 4.0.

   **Why the other options are wrong (these statements are true):**
   - (a) True — SSL provides privacy, authentication and integrity for Internet communication.
   - (b) True — SSL evolved into TLS.
   - (d) Wrong, because statement (c) is false.

   **Remember for the exam:**

   | Version | Year |
   |---|---|
   | SSL 2.0 | 1995 |
   | SSL 3.0 | 1996 (last SSL) |
   | TLS 1.0 | 1999 |
   | TLS 1.1 | 2006 |
   | TLS 1.2 | 2008 |
   | TLS 1.3 | 2018 (current) |

   - HTTPS = HTTP over SSL/TLS, port 443.
   - SSL sub-protocols: Handshake, Record, Change Cipher Spec, Alert.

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

   **Correct answer: (d) Authorization.** The user is already logged in (authenticated), but the "viewer" role has no permission for the admin page, so authorization blocks the request and the server returns **403 Forbidden**.

   **Why it is right:** Authentication and authorization are two different checks:
   - **Authentication** answers "Who are you?" It already succeeded here – the user is logged in.
   - **Authorization** answers "What are you allowed to do?" The server checks the user's role (viewer) against the rule for the admin page (admin only). The role does not match, so access is denied.

   HTTP has separate status codes for these two failures. **401 Unauthorized** means the server does not know who you are (missing or bad login). **403 Forbidden** means the server knows who you are, but you are not permitted.

   ![Authorization flow: authenticated user requests a resource, server checks roles and permissions, then grants access or rejects the request](images/computer-network-security-authorization-flow.webp)
   *Figure: How authorization decides to allow or deny an authenticated user. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Authentication** – it already passed; a failure here would give 401, not 403.
   - **(b) Encryption** – hides data in transit or storage; it does not decide permissions.
   - **(c) Hashing** – makes a one-way digest (used to store passwords or check integrity); it does not deny page access.

   **Remember for the exam:**
   - **401** = authentication problem; **403** = authorization problem; **404** = resource not found.
   - Role-based access control (**RBAC**) gives permissions to roles (admin, editor, viewer), and users get roles.
   - Authentication always comes **before** authorization.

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

   **Correct answer: (c) Users and processes receive only the permissions necessary for their tasks.** The principle of least privilege (PoLP) says every user, program or process should get the minimum access it needs to do its job – nothing more.

   **Why it is right:** Extra permissions are a risk. If an account with admin rights is hacked, or a program running as root has a bug, the attacker gets full control. With least privilege, the damage stays small because the stolen account or the buggy program can only touch what it really needs. Examples:
   - A cashier's account can post transactions but cannot change system settings.
   - An administrator uses a normal account for daily work and a separate admin account only for admin tasks.
   - A web server runs as a limited service user, not as root.
   - Cloud (IAM) permissions are reviewed and unused rights are removed.

   **Why the other options are wrong:**
   - **(a) Every user receives administrator access** – the exact opposite of least privilege.
   - **(b) All services must run as root** – gives maximum power to every service; one bug can take over the whole system.
   - **(d) Passwords should never expire** – a password policy topic, and not related to limiting permissions.

   **Remember for the exam:**
   - **Need to know** – see only the data needed for the job (confidentiality side of least privilege).
   - **Separation of duties** – split a critical task between two or more people so no one person can commit fraud alone.
   - **Privilege creep** – users slowly collect extra rights as they change jobs; regular access reviews fix it.
   - **Defense in depth** – several layers of security controls.
   - **Zero Trust** – "never trust, always verify", built on least privilege.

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

   **Correct answer: (c) Regularly update the operating system.** Updates (patches) fix known security holes, so attackers cannot use those holes to break in.

   **Why it is right:** Software has bugs. Some bugs are *vulnerabilities* – weaknesses an attacker can exploit. When a vendor finds one, it releases a *patch* (update). Once a vulnerability is public, attackers quickly write malware for it. A computer that is not updated stays open to these known attacks. Many big outbreaks, such as the WannaCry ransomware in 2017, spread mainly through systems that had not installed an available patch.

   **Why the other options are wrong:**
   - **(a) Share passwords with colleagues** – breaks confidentiality and accountability; you cannot tell who did what.
   - **(b) Disable antivirus software** – removes protection against malware.
   - **(d) Use the same password for every account** – if one site is breached, attackers can log in everywhere (*credential stuffing*).

   **Remember for the exam:**
   - Basic security hygiene: keep OS and software updated, run antivirus, enable the firewall, use strong unique passwords, turn on 2FA, take regular backups, avoid unknown links and attachments.
   - **Patch management** = finding, testing and installing updates in a planned way.
   - **Zero-day** = a vulnerability with no patch yet available.
   - A strong password is long, mixes upper/lower case, digits and symbols, and is not reused.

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

   **Correct answer: (b) Verify that the software is from a trusted source.** Installing only software from an official or trusted source is the basic way to avoid installing malware on a bank computer.

   **Why it is right:** Software downloaded from unknown websites, cracked copies or random USB drives can hide *malware* – viruses, trojans, spyware or ransomware. A *trojan* looks like a normal, useful program but secretly harms the system. Before installing, you should:
   - download only from the vendor's official site or the organisation's approved software list;
   - check the publisher's **digital signature** (code signing), which proves who made it and that it was not changed;
   - compare the file's **hash** (e.g. SHA-256) with the one the vendor publishes;
   - get approval from the IT department, as banks follow change-management rules.

   **Why the other options are wrong:**
   - **(a) Disable the firewall permanently** – opens the computer to network attacks.
   - **(c) Turn off the antivirus permanently** – removes protection against the very malware a bad installer might carry.
   - **(d) Remove all existing software** – unnecessary, and it would break the computer's normal work.

   **Remember for the exam:**
   - **Trojan horse** – malware disguised as useful software; it does not copy itself.
   - **Virus** – attaches to files and needs a user action to spread; **worm** – spreads by itself over a network.
   - **Application whitelisting (allow-listing)** – only approved programs may run.
   - **Code signing** uses a digital signature to show the software's publisher and integrity.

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

   **Correct answer: (a) Confidentiality, Integrity, Availability.** The CIA Triad names the three main goals of information security.

   **Why it is right:**
   - **Confidentiality** – keep data secret from people who should not see it. Tools: encryption, passwords, access control.
   - **Integrity** – keep data correct and unchanged unless an authorized person changes it. Tools: hashing (SHA-256), digital signatures, checksums.
   - **Availability** – keep systems and data working and reachable when users need them. Tools: backups, redundant servers, UPS, DDoS protection.

   ![CIA Triad triangle showing Confidentiality, Integrity and Availability](images/computer-network-security-cia-triad.webp)
   *Figure: The three parts of the CIA Triad. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Confidentiality, Internet, Authentication** – "Internet" is not a security goal; authentication is a method, not a triad element.
   - **(c) Communication, Integrity, Access** – only "Integrity" is correct.
   - **(d) Cryptography, Identification, Authorization** – these are tools and processes that *support* the triad, not the triad itself.

   **Remember for the exam:**

   | Goal | Typical attack | Typical control |
   |---|---|---|
   | Confidentiality | Eavesdropping, data leak | Encryption |
   | Integrity | Data tampering | Hashing, digital signature |
   | Availability | DoS / DDoS | Backup, redundancy |

   - A in CIA is **Availability**, not Authentication or Authorization.
   - **Non-repudiation** (proof of who sent a message) is given by digital signatures.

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

   **Correct answer: (c) Fingerprint.** "Something you are" means a *biometric* – a physical or behavioural trait of your own body – and a fingerprint is the classic example.

   **Why it is right:** Authentication factors are grouped by the kind of proof they use. "Something you are" is called the **inherence factor**. It is hard to share or forget, because it is part of you. Biometric examples are fingerprint, face recognition, iris or retina scan, palm vein pattern and voice. Behaviour such as typing rhythm or signature style also counts.

   **Why the other options are wrong:**
   - **(a) Password** – "something you know" (knowledge factor).
   - **(b) Smart Card** – "something you have" (possession factor).
   - **(d) PIN** – "something you know" (knowledge factor), same group as a password.

   **Remember for the exam:**

   | Factor | Also called | Examples |
   |---|---|---|
   | Something you know | Knowledge | Password, PIN, security question |
   | Something you have | Possession | Smart card, OTP token, phone, key fob |
   | Something you are | Inherence (biometric) | Fingerprint, face, iris, voice |
   | Somewhere you are | Location | GPS, IP address |
   | Something you do | Behaviour | Typing pattern, signature |

   - **2FA** must use two **different** factors: card + PIN at an ATM is 2FA; password + PIN is not.
   - Biometric errors: **FAR** (False Acceptance Rate – wrong person accepted) and **FRR** (False Rejection Rate – right person rejected); where they are equal is the **CER/EER**.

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

   **Correct answer: (d) Fingerprint-based access control and CCTV surveillance.** These are *physical* security measures: they stop unauthorized people from physically entering the data center and record anyone who tries.

   **Why it is right:** Security controls are often grouped into three kinds:
   - **Physical controls** – protect the building, rooms and hardware: locks, biometric door access, security guards, CCTV cameras, fences, alarms.
   - **Technical (logical) controls** – protect data through software and hardware: encryption, firewalls, antivirus, passwords.
   - **Administrative controls** – rules and procedures: security policy, training, background checks.

   If an attacker can walk into the server room, he can plug in a device or steal a disk, and software defences will not help. A fingerprint reader lets only approved staff in, and CCTV watches and records activity, which deters intruders and helps investigations.

   **Why the other options are wrong:**
   - **(a) Encryption and Firewall** – technical (logical) controls, not physical.
   - **(b) Data backup and RAID configuration** – protect availability against data loss and disk failure; they do not stop a person from entering.
   - **(c) Antivirus and Password policy** – a technical control plus an administrative policy.

   **Remember for the exam:**
   - Other physical controls: **mantrap** (two-door entry room), **security guards**, **badge/RFID cards**, **locked server racks**, **motion sensors**, fire suppression and environmental monitoring.
   - Control types by purpose: **preventive** (lock), **detective** (CCTV, IDS), **corrective** (backup restore), **deterrent** (warning sign).
   - **Tailgating/piggybacking** – an attacker follows an authorised person through a secured door; mantraps and guards stop it.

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

   **Correct answer: (a) A security process that requires two different methods of verification.** Two-Factor Authentication (2FA) asks the user to prove identity with two factors of **different types**.

   **Why it is right:** A password alone can be guessed, phished or leaked. 2FA adds a second, different proof, so a stolen password is not enough. Common examples:
   - Password (something you know) + OTP sent to your phone (something you have).
   - ATM card (something you have) + PIN (something you know).
   - Phone unlock with fingerprint (something you are) + PIN.

   The important word is *different*. Two passwords, or a password plus a security question, are still both "something you know", so they count as only one factor.

   **Why the other options are wrong:**
   - **(b) A method of creating two user accounts** – having two accounts has nothing to do with verifying identity.
   - **(c) A technique used to store two copies of data** – that is backup or replication (e.g. RAID 1 mirroring), which supports availability, not authentication.
   - **(d) A process of using two passwords only** – same factor used twice; not true 2FA.

   **Remember for the exam:**
   - Three main factors: **know** (password, PIN), **have** (phone, token, smart card), **are** (fingerprint, face).
   - **2FA** = exactly 2 different factors; **MFA** = 2 or more.
   - **OTP** types: **TOTP** (time-based, e.g. Google Authenticator, changes every 30 s) and **HOTP** (counter-based).
   - SMS OTP is the weakest 2FA (SIM-swap risk); hardware keys (FIDO2) are the strongest.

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

   **Correct answer: (b) Availability.** In the CIA Triad, **A** stands for **Availability**: systems and data must be accessible to authorized users whenever they need them.

   **Why it is right:** The CIA Triad has three goals: **C**onfidentiality (keep data secret), **I**ntegrity (keep data correct) and **A**vailability (keep data and services usable). Data that is perfectly secret and correct but cannot be reached when needed is useless – for example, a bank's ATM network that is down. Availability is protected by:
   - backups and disaster recovery plans,
   - redundancy: RAID, spare servers, failover clusters, load balancers,
   - UPS and generators for power,
   - DDoS protection and timely patching.

   **Why the other options are wrong:**
   - **(a) Authentication** – verifying a user's identity; it is a security *mechanism*, not the "A" in CIA.
   - **(c) Authorization** – deciding what an authenticated user may do; also a mechanism.
   - **(d) Access Control** – the overall system of authentication and authorization that supports confidentiality.

   **Remember for the exam:**
   - Biggest threat to availability: **DoS / DDoS** attacks (flooding a server with traffic).
   - Threat to confidentiality: sniffing, data leaks. Threat to integrity: tampering, man-in-the-middle changes.
   - The "A"s that people mix up: **AAA** = Authentication, Authorization, Accounting – a different model from CIA.
   - Availability is often measured as uptime, e.g. "five nines" = 99.999%.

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

   **Correct answer: (b) User Training Program.** A training program is a rule made by management to shape how people behave, so it is an *administrative* control.

   Security controls are the safeguards an organisation uses to protect its information. They are usually grouped into three types by *how* they work:

   - **Administrative (procedural) controls** are policies, procedures and people-focused measures written by management. Examples: security awareness training, password policy, background checks, incident response plans.
   - **Physical controls** protect the building and hardware you can touch. Examples: guards, locks, fences, CCTV.
   - **Technical (logical) controls** are built into hardware or software. Examples: encryption, firewalls, antivirus, login systems, smart cards.

   A user training program does not lock a door or run code. It teaches staff the rules, so it belongs to the administrative group.

   **Why the other options are wrong**

   - (a) Security Guards: people standing at a gate protect the physical site, so this is a physical control.
   - (c) Smart Cards: a chip card used to prove identity at login or a door is a technical (and partly physical) access-control token, not a policy.
   - (d) Encryption: scrambling data with a key is done by software or hardware, so it is a technical control.

   **Remember for the exam**

   | Control type | Also called | Examples |
   |---|---|---|
   | Administrative | Procedural / managerial | Training, policies, background checks, separation of duties |
   | Physical | — | Guards, locks, fences, CCTV, biometric door locks |
   | Technical | Logical | Encryption, firewall, IDS, antivirus, passwords, ACLs |

   - By *function*, controls are also called preventive, detective, corrective, deterrent and compensating.
   - A firewall is preventive; CCTV and IDS are detective; restoring from backup is corrective.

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

   **Correct answer: (c) Non-repudiation.** Non-repudiation gives proof of who sent a message, so the sender cannot later deny sending it.

   *Repudiate* means "to deny". Non-repudiation is a security service that produces evidence of the origin of a message, so the sender cannot say "I never sent that". It is usually achieved with a **digital signature**. The sender signs the message with their own **private key** (a secret key only they hold). Anyone can check the signature with the sender's **public key**. Since only the sender has the private key, only the sender could have made that signature.

   A shared-secret check such as a MAC (Message Authentication Code) does not give non-repudiation, because both sides know the same key, so either side could have produced it.

   **Why the other options are wrong**

   - (a) Confidentiality: keeps data secret from unauthorised people. It says nothing about who sent it.
   - (b) Integrity: makes sure data was not changed on the way. It does not stop the sender from denying it.
   - (d) Availability: makes sure systems and data can be used when needed.

   **Remember for the exam**

   | Security goal | Question it answers | Typical tool |
   |---|---|---|
   | Confidentiality | Can only the right people read it? | Encryption |
   | Integrity | Was it changed? | Hash, MAC |
   | Availability | Can users reach it when needed? | Backups, redundancy, DDoS protection |
   | Authentication | Who are you? | Password, certificate, OTP |
   | Non-repudiation | Can the sender deny it? | Digital signature |

   - The opposite attack is called **repudiation**: a sender or receiver falsely denies an action.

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

   **Correct answer: (a) Availability.** Availability means authorised users can use a system and its data whenever they need it, so a computer that can no longer be reached breaks this principle.

   The core model of information security is the **CIA triad**: Confidentiality, Integrity and Availability. Each part protects a different thing.

   - *Confidentiality* keeps data secret from people who should not see it.
   - *Integrity* keeps data correct and unchanged.
   - *Availability* keeps systems and data ready to use.

   If the computer is down, nobody's secrets leak and no data is changed. The only thing lost is the ability to use it. That is a loss of availability. A **Denial of Service (DoS)** attack, a hardware failure or a power cut all attack availability.

   **Why the other options are wrong**

   - (b) Access control: this is a mechanism that decides who may use what. It is not the principle that is broken when the system is unreachable.
   - (c) Confidentiality: it is broken when data is disclosed, not when the system is down.
   - (d) All of the above: only availability fits the situation.

   **Remember for the exam**

   | Attack or event | CIA goal it breaks |
   |---|---|
   | DoS / DDoS, server crash, power cut | Availability |
   | Eavesdropping, snooping, traffic analysis | Confidentiality |
   | Modification, man-in-the-middle tampering | Integrity |
   | Ransomware (locks files) | Availability (and often confidentiality) |

   - Ways to protect availability: backups, redundant servers, RAID, UPS, load balancing and DDoS protection.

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

   **Correct answer: C) IPsec.** IPsec (Internet Protocol Security) protects IP packets at the network layer, so it is the standard choice for building a secure tunnel between two office networks (a *site-to-site VPN*).

   **Why it is right:** In a site-to-site VPN, there is a router or firewall (a *gateway*) at each office. The two gateways build an encrypted IPsec tunnel across the Internet. Every packet going from one office to the other is encrypted by the first gateway and decrypted by the second one. The computers inside the offices need no VPN software. IPsec does this in **tunnel mode**, where the whole original packet (header + data) is encrypted and a new outer IP header is added.

   ![Two devices connected through routers R1 and R2 with an encrypted IPsec tunnel across the Internet](images/computer-network-security-ipsec-site-to-site-tunnel.webp)
   *Figure: IPsec encrypted tunnel between two routers (site-to-site VPN). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **DHCP** – automatically gives IP addresses to hosts; no tunnelling or encryption.
   - **HTTP** – web page transfer protocol; plain text.
   - **ARP** – finds a MAC address from an IP address on a LAN.

   **Remember for the exam:**
   - IPsec works at the **network layer (Layer 3)**.
   - **AH (Authentication Header)** – authentication and integrity only, **no encryption** (IP protocol 51).
   - **ESP (Encapsulating Security Payload)** – encryption + integrity + authentication (IP protocol 50).
   - **IKE (Internet Key Exchange)** sets up the keys, over UDP 500 (UDP 4500 with NAT).
   - **Tunnel mode** – whole packet protected, used gateway-to-gateway (site-to-site).
   - **Transport mode** – only the payload protected, used host-to-host.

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

   **Correct answer: ঘ) 2FA.** 2FA (Two-Factor Authentication) is a strong authentication process because the user must prove identity with two different kinds of proof, not just a password.

   **Why it is right:** *Authentication* means checking that a user really is who they claim to be. A password alone is weak: it can be guessed, stolen or phished. 2FA adds a second, different factor. For example, after the password (something you know), the bank sends an OTP to your phone (something you have). An attacker who steals only the password still cannot log in, because they do not have your phone.

   **Why the other options are wrong:**
   - **AES** – a symmetric *encryption* algorithm. It hides data; it is not a login process.
   - **RSA** – an asymmetric (public-key) *encryption* and digital-signature algorithm, not an authentication process by itself.
   - **Blockchain** – a distributed, tamper-resistant ledger technology, not a user authentication method.

   **Remember for the exam:**

   | Factor type | Meaning | Examples |
   |---|---|---|
   | Knowledge | Something you **know** | Password, PIN, security question |
   | Possession | Something you **have** | Phone (OTP), smart card, hardware token |
   | Inherence | Something you **are** | Fingerprint, face, iris, voice |
   | Location | Somewhere you **are** | GPS / IP location |

   - 2FA = exactly two **different** factors. MFA = two or more.
   - Password + PIN is **not** true 2FA, because both are "something you know".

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

   **Correct answer: (c) WPA2.** WPA2 (Wi-Fi Protected Access 2) made CCMP mandatory, and CCMP uses AES encryption.

   **Why it is right:** WLAN security improved in steps. WEP was broken, WPA was a quick fix, and WPA2 (based on IEEE 802.11i, 2004) brought real strong security. WPA2 uses **CCMP** – *Counter Mode with Cipher Block Chaining Message Authentication Code Protocol*. Inside CCMP:
   - **AES** in *counter mode* encrypts the data (confidentiality).
   - **CBC-MAC** builds a check value so that changed frames are detected (integrity).

   **Why the other options are wrong:**
   - **(a) WEP** – Wired Equivalent Privacy uses the **RC4** stream cipher with a short 24-bit IV and a static key. It can be cracked in minutes.
   - **(b) WPA** – used **TKIP** (Temporal Key Integrity Protocol), still built on RC4, to fix WEP quickly on old hardware. AES/CCMP was optional, not its defining feature.
   - **(d) WPS** – Wi-Fi Protected Setup is only an easy "push button / PIN" way to join a network; it is not an encryption standard, and its PIN method is weak.

   **Remember for the exam:**

   | Standard | Year | Encryption | Integrity / key method |
   |---|---|---|---|
   | WEP | 1997 | RC4 | CRC-32 |
   | WPA | 2003 | RC4 with TKIP | MIC "Michael" |
   | WPA2 | 2004 | AES with CCMP | CBC-MAC |
   | WPA3 | 2018 | AES (GCMP-256 in enterprise) | SAE handshake replaces PSK |

   - Enterprise mode of WPA2/WPA3 uses **802.1X** with a RADIUS server; Personal mode uses a pre-shared password.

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

   **Correct answer: (c) SSH using key-based authentication.** SSH encrypts the whole session, and key-based login removes the password that attackers could guess, steal or phish.

   **Why it is right:** *SSH (Secure Shell)* gives an encrypted remote command line on TCP port 22. It can log users in two main ways:
   - **Password** – the user types a password. It is sent inside the encrypted tunnel, but it can still be guessed by brute force or stolen.
   - **Public key** – the user has a *key pair*. The **public key** is stored on the server in `~/.ssh/authorized_keys`. The **private key** stays on the user's computer and is never sent. The server sends a random challenge; the client signs it with the private key; the server checks the signature with the public key.

   Because no secret travels over the network, key-based SSH is the safest of the four options.

   **Why the other options are wrong:**
   - **(a) Telnet using root account** – Telnet (port 23) sends everything, even the root password, in plain text. Logging in directly as root makes it worse.
   - **(b) SSH using password authentication** – encrypted, but the password is open to guessing and brute-force attacks.
   - **(d) VNC without encryption** – a remote desktop tool; without encryption, screen data and keystrokes can be sniffed.

   **Remember for the exam:**
   - SSH = port **22**, Telnet = **23**, RDP = **3389**, VNC = **5900**.
   - Good hardening: disable root login (`PermitRootLogin no`), disable password login (`PasswordAuthentication no`), protect the private key with a passphrase.
   - SFTP and SCP both run on top of SSH.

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

   **Correct answer: (b) Encryption.** HTTPS sends HTTP data through an encrypted TLS (Transport Layer Security) connection, so nobody in the middle can read or change it.

   **Why it is right:** With plain HTTP, the browser and the web server exchange data as *plain text*. Anyone on the path (for example on public Wi-Fi) can read usernames and passwords. HTTPS adds TLS (older name: SSL) under HTTP. TLS gives three things:
   - **Encryption** – data is scrambled, so it is unreadable to eavesdroppers.
   - **Authentication** – the server shows a *digital certificate*, so the browser knows it is the real website.
   - **Integrity** – any change made to the data on the way is detected.

   ![HTTP sends username and password as plain text while HTTPS sends them as encrypted text to the web server](images/computer-network-security-http-vs-https-encryption.png)
   *Figure: HTTP sends plain text; HTTPS sends encrypted data. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) IP** – Internet Protocol only gives addresses and routes packets; both HTTP and HTTPS use it.
   - **(c) Cookies** – small data files the browser stores for sessions; they add no security, and they can even be stolen.
   - **(d) Proxy** – a middle server that forwards requests; it is not what makes HTTPS secure.

   **Remember for the exam:**
   - HTTP port **80**, HTTPS port **443**.
   - HTTPS = HTTP + TLS (SSL is the deprecated older version).
   - TLS uses **asymmetric** keys (RSA/ECDHE) in the handshake and **symmetric** keys (AES) for the actual data.
   - The padlock icon in the browser shows a valid TLS connection.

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

   **Correct answer: (d) HTTP.** HTTP has no security of its own: no encryption, no server authentication and no integrity check, so it is the least secure item in the list.

   **Why it is right:** HTTP (HyperText Transfer Protocol) was built only to move web pages. Everything – page content, form data, passwords, cookies – travels as plain text. Anyone who captures the traffic can read or change it. To make it safe, HTTP must be wrapped in TLS, which gives HTTPS.

   Note: SMTP in its original form is also plain text. But SMTP is a mail transfer protocol with standard security add-ons (STARTTLS, SMTP-AUTH), while the question's other options (SFTP, SSL) are security protocols. Most answer keys pick **HTTP** as the weakest here.

   **Why the other options are wrong:**
   - **(a) SFTP** – SSH File Transfer Protocol; runs inside an encrypted SSH session.
   - **(b) SMTP** – plain text by default, but commonly secured with STARTTLS; not the usual intended answer here.
   - **(c) SSL** – Secure Sockets Layer; it *is* an encryption protocol (old, now replaced by TLS).

   **Remember for the exam:**

   | Insecure (plain text) | Secure replacement | Port |
   |---|---|---|
   | HTTP (80) | HTTPS | 443 |
   | FTP (20/21) | SFTP (over SSH) / FTPS | 22 / 990 |
   | Telnet (23) | SSH | 22 |
   | SMTP (25) | SMTP + STARTTLS / SMTPS | 587 / 465 |
   | POP3 (110) | POP3S | 995 |
   | IMAP (143) | IMAPS | 993 |

   </blockquote>
   </details>

8. **In which layer IPsec works?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Network Layer

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: Network layer (Layer 3).** IPsec (Internet Protocol Security) secures the IP packets themselves, so it works at the network layer of the OSI model.

   **Why it is right:** The network layer is where IP lives: it adds IP addresses and routes packets. IPsec adds its own security headers right at this IP level. Because it protects the IP packet, everything carried inside it (TCP, UDP, ICMP and all applications) is protected too, and the applications do not need to change. This is why IPsec is the main protocol for VPNs.

   IPsec has two core protocols:
   - **AH (Authentication Header)** – proves who sent the packet and that it was not changed (authentication + integrity). It does **not** encrypt.
   - **ESP (Encapsulating Security Payload)** – encrypts the data and also gives integrity and authentication.

   **Remember for the exam:**

   | Security protocol | OSI layer |
   |---|---|
   | WEP / WPA / WPA2, 802.1X | Data link (Layer 2) |
   | L2TP, PPTP | Data link (Layer 2) tunnelling |
   | **IPsec** | **Network (Layer 3)** |
   | SSL / TLS | Between transport and application (often called Layer 4–6) |
   | HTTPS, SSH, SFTP, S/MIME, PGP | Application (Layer 7) |

   - IPsec modes: **tunnel** (whole packet, gateway to gateway) and **transport** (payload only, host to host).
   - Keys are set up by **IKE** on UDP port 500.

   </blockquote>
   </details>

9. **In which layer does IPsec work?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: Network layer (Layer 3).** IPsec (Internet Protocol Security) protects data at the IP level, which is the network layer of the OSI model.

   **Why it is right:** IPsec is a group of protocols that adds security to each IP packet. It works below TCP and UDP, so it can protect any traffic above it without changing the applications. It provides:
   - **Confidentiality** – encryption of the packet data (by ESP).
   - **Integrity** – detecting any change to the packet (AH and ESP).
   - **Authentication** – proving which host sent the packet (AH and ESP).
   - **Anti-replay** – stopping old captured packets from being sent again.

   **AH vs ESP:**
   - **AH (Authentication Header)** – IP protocol number 51; authentication and integrity, **no encryption**.
   - **ESP (Encapsulating Security Payload)** – IP protocol number 50; encryption **plus** integrity and authentication.

   **Remember for the exam:**
   - **Tunnel mode** encrypts the whole original packet and adds a new IP header – used for site-to-site VPNs between gateways.
   - **Transport mode** protects only the payload and keeps the original header – used host-to-host.
   - **IKE (Internet Key Exchange)** negotiates keys and *Security Associations (SAs)* on UDP 500 (UDP 4500 with NAT traversal).
   - Compare: **TLS/SSL** sits just above the transport layer, **WPA2/802.1X** work at the data link layer, **IPsec** at the network layer.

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

   **Correct answer: (a) HTTPs.** Of the four options, HTTPS is the only protocol that encrypts data while it moves across the network, so it is the intended answer.

   **Why it is right:** HTTPS is HTTP running inside a TLS (Transport Layer Security) connection. TLS encrypts the data, checks the server's certificate and detects any change in transit. The other three options send their data in plain text by default.

   A note on the wording: strictly, the encryption protocol of the **network layer** (Layer 3) is **IPsec**. TLS (used by HTTPS) sits above the transport layer. IPsec is not among the options, so the question means "which protocol encrypts data on the network", and the answer is HTTPS.

   **Why the other options are wrong:**
   - **(b) DNS** – turns domain names into IP addresses; classic DNS on port 53 is not encrypted (DNS over HTTPS/TLS are later add-ons).
   - **(c) SMTP** – sends e-mail; plain text unless STARTTLS is added.
   - **(d) FTP** – transfers files; user name, password and data all go in plain text.

   **Remember for the exam:**

   | Layer | Encryption protocol |
   |---|---|
   | Application | HTTPS, SSH, SFTP, PGP, S/MIME |
   | Transport (just above) | SSL / TLS |
   | Network | **IPsec** |
   | Data link | WPA2/WPA3, MACsec (802.1AE) |

   - HTTPS uses port **443**; HTTP uses **80**.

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

   **Correct answer: A) Hypertext Transfer Protocol Secure.** HTTPS is the secure version of HTTP: the same web protocol, but sent through an encrypted TLS connection.

   **Why it is right:** *HTTP (Hypertext Transfer Protocol)* is the rule set a browser and a web server use to exchange web pages. The **S** stands for **Secure**. In HTTPS, the HTTP messages are carried inside **TLS (Transport Layer Security)**, earlier called **SSL (Secure Sockets Layer)**. TLS:
   - encrypts the data so eavesdroppers cannot read it,
   - checks the website's digital certificate so you know the server is real,
   - detects if anyone changes the data on the way.

   **Why the other options are wrong:**
   - **System, Service, Sense** – these are made-up expansions. The "S" in HTTPS only means **Secure**.

   **Remember for the exam:**
   - HTTP port **80**; HTTPS port **443**.
   - HTTPS = HTTP + TLS/SSL.
   - The certificate is issued by a **Certificate Authority (CA)**, and the browser shows a padlock.
   - Related "S" protocols: **SFTP** (SSH File Transfer Protocol), **FTPS** (FTP over SSL/TLS), **SMTPS** (SMTP over TLS, port 465), **S/MIME** (Secure/Multipurpose Internet Mail Extensions).
   - HTTP was created by Tim Berners-Lee; it is a **stateless** application-layer protocol.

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

   **Correct answer: a. SFTP.** SFTP (SSH File Transfer Protocol) moves files inside an encrypted SSH session, so both the login details and the file data are protected.

   **Why it is right:** SFTP runs on top of **SSH (Secure Shell)**, normally on TCP port 22. SSH first builds an encrypted channel and authenticates the user (by password or key). Then SFTP sends files and file commands (list, rename, delete) through that channel. Nobody on the network can read or change the files on the way.

   **Why the other options are wrong:**
   - **b. SNMPv3** – SNMP version 3 does add authentication and encryption, but SNMP is a *network management* protocol for monitoring devices, not a file transfer protocol.
   - **c. TFTP** – Trivial File Transfer Protocol uses UDP port 69, with no login and no encryption at all.
   - **d. FTP** – File Transfer Protocol (ports 20/21) sends the user name, password and file data in plain text.

   **Remember for the exam:**

   | Protocol | Transport / port | Secure? |
   |---|---|---|
   | FTP | TCP 20 (data), 21 (control) | No |
   | TFTP | UDP 69 | No (no login either) |
   | SFTP | TCP 22, over SSH | Yes |
   | SCP | TCP 22, over SSH | Yes |
   | FTPS | FTP + SSL/TLS (990 implicit) | Yes |

   - **SFTP is not "FTP over SSH"**; it is a separate protocol built for SSH. FTPS is the one that adds TLS to FTP.
   - SNMP v1/v2c use plain community strings; only **SNMPv3** is secure.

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

   **Correct answer: a. 802.1x.** IEEE 802.1X is the standard for *port-based network access control*: a device must authenticate before the switch port or Wi-Fi access point lets its traffic through.

   **Why it is right:** 802.1X has three parties:
   - **Supplicant** – the client device (laptop, phone) that wants to join the network.
   - **Authenticator** – the switch or wireless access point. It keeps the port "unauthorized" (blocked) at first.
   - **Authentication server** – usually a **RADIUS** server that checks the credentials.

   The supplicant talks to the authenticator using **EAP over LAN (EAPOL)**. The authenticator passes the EAP messages to the RADIUS server. If the server accepts, the authenticator opens the port and normal traffic flows.

   ![802.1X: supplicant sends EAPOL to the authenticator switch, which talks RADIUS to the authentication server, then the port opens to LAN resources](images/computer-network-security-ieee-802-1x-port-authentication.png)
   *Figure: IEEE 802.1X supplicant, authenticator and authentication server. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **b. 802.11** – the wireless LAN (Wi-Fi) standard itself.
   - **c. 802.19** – the wireless coexistence working group (how different wireless systems share spectrum).
   - **d. 802.2** – Logical Link Control (LLC), the upper half of the data link layer.

   **Remember for the exam:**

   | IEEE standard | Topic |
   |---|---|
   | 802.1X | Port-based authentication |
   | 802.1Q | VLAN tagging |
   | 802.1D | Spanning Tree Protocol |
   | 802.2 | LLC |
   | 802.3 | Ethernet |
   | 802.11 | Wi-Fi (802.11i = WPA2 security) |
   | 802.15 | Wireless PAN (Bluetooth) |
   | 802.16 | WiMAX |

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

   **Correct answer: b. SSH.** SSH (Secure Shell) gives the same remote command-line login as Telnet, but it encrypts the whole session, including the password.

   **Why it is right:** Telnet (TCP port 23) lets you log in to a remote computer and type commands, but everything – user name, password and every command – travels in plain text. A packet sniffer can read it all. SSH (TCP port 22) was designed to replace Telnet, rlogin and rsh. It first creates an encrypted channel, then authenticates the user by password or by public key, and keeps all later data encrypted and integrity-checked.

   **Why the other options are wrong:**
   - **a. TFTP** – Trivial File Transfer Protocol (UDP 69); used to copy files, not for remote shell, and has no security.
   - **c. SNAT** – Source Network Address Translation; it changes source IP addresses, it is not a login protocol.
   - **d. RSH** – Remote Shell; gives remote command execution like Telnet but is just as insecure (trust based on host names, plain text). SSH replaced it too.

   **Remember for the exam:**

   | Insecure | Secure replacement |
   |---|---|
   | Telnet (23) | SSH (22) |
   | rlogin / rsh / rexec | SSH |
   | RCP | SCP (over SSH) |
   | FTP (20/21) | SFTP (over SSH) |

   - SSH was created by **Tatu Ylönen** in 1995; SSH-2 is the current version.
   - SSH supports **port forwarding (tunnelling)** and file transfer through SCP/SFTP.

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

   **Correct answer: c. SCP.** SCP (Secure Copy Protocol) copies files through an encrypted SSH connection, so device configurations (which often contain passwords) are protected in transit.

   **Why it is right:** Network device configuration files hold sensitive data: passwords, SNMP strings, IP plans. If they are copied in plain text, an attacker on the network can read them. SCP is based on the old RCP command but runs over **SSH (TCP port 22)**. SSH authenticates the user and encrypts the data, so the copy is confidential and cannot be changed without detection. Routers and switches (for example Cisco IOS) support SCP for backing up and restoring configs.

   **Why the other options are wrong:**
   - **a. TFTP** – Trivial FTP (UDP 69); very common for configs and firmware, but has no login and no encryption.
   - **b. FTP** – sends user name, password and file in plain text (ports 20/21).
   - **d. RCP** – Remote Copy Protocol; the old Unix copy command with no encryption. SCP is its secure version.

   **Remember for the exam:**
   - SCP and SFTP both run over SSH on port **22**.
   - **SCP** only copies files; **SFTP** can also list, rename and delete files (full file management).
   - Newer OpenSSH (9.0+) uses the SFTP protocol inside the `scp` command by default, because the old SCP protocol is outdated.
   - TFTP uses **UDP**; FTP, SFTP and SCP use **TCP**.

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

   **Correct answer: c. HTTPS.** HTTPS encrypts the connection with TLS (Transport Layer Security), so it is the only secure method in the list.

   **Why it is right:** HTTPS is HTTP sent through a TLS tunnel. Before any web data is sent, the browser and server do a *TLS handshake*: the server shows its digital certificate, both sides agree on a secret session key, and then all data is encrypted. This gives confidentiality (no one can read it), integrity (no one can change it unnoticed) and server authentication (you know which site you are talking to).

   **Why the other options are wrong:**
   - **a. HTTP** – web traffic in plain text on port 80.
   - **b. RCP** – Remote Copy Protocol; copies files with no encryption. Its secure version is SCP.
   - **d. TELNET** – remote login in plain text on port 23; even the password can be sniffed. Its secure version is SSH.

   **Remember for the exam:**

   | Plain-text method | Secure version |
   |---|---|
   | HTTP (80) | HTTPS (443) |
   | Telnet (23) | SSH (22) |
   | RCP | SCP |
   | FTP (20/21) | SFTP (22) / FTPS (990) |
   | SNMP v1/v2c | SNMPv3 |
   | LDAP (389) | LDAPS (636) |

   - A simple rule: a protocol name ending or starting with **S** (Secure) or built on **SSH/TLS** is usually the secure one.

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

   **Correct answer: (c) TLS.** HTTPS = HTTP + TLS. TLS (Transport Layer Security) is the protocol that wraps HTTP messages and encrypts them.

   **Why it is right:** When you open an `https://` site, the browser first runs a **TLS handshake** with the server:
   - the server sends its **digital certificate**, signed by a Certificate Authority, to prove its identity;
   - both sides use asymmetric cryptography (RSA or ECDHE) to agree on a shared **session key**;
   - after that, every HTTP request and response is encrypted with a fast symmetric cipher such as AES, and each record carries an integrity check.

   So TLS gives **encryption** (privacy), **authentication** (real server) and **integrity** (no changes in transit). TLS replaced the older **SSL**, which is now deprecated.

   **Why the other options are wrong:**
   - **(a) SHA** – Secure Hash Algorithm; a hashing algorithm that TLS may *use* inside, but it is not a protocol paired with HTTP.
   - **(b) SSH** – Secure Shell; used for secure remote login and file transfer (port 22), not for web pages.
   - **(d) VPN** – a private, encrypted tunnel over a public network; a separate technology, not part of HTTPS.

   **Remember for the exam:**
   - HTTPS port **443**; HTTP port **80**.
   - Versions: SSL 2.0/3.0 (broken) → TLS 1.0, 1.1 (deprecated) → **TLS 1.2, TLS 1.3** (current).
   - TLS 1.3 handshake needs only **1 round trip** (1-RTT).
   - Other protocols secured by TLS: FTPS, SMTPS, IMAPS, POP3S, LDAPS.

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

   **Correct answer: D) WEP.** WEP (Wired Equivalent Privacy, 1997) is the oldest and weakest Wi-Fi security standard. Its key can be cracked in a few minutes with free tools such as Aircrack-ng, so it should never be used.

   Wi-Fi sends data through the air, so anyone nearby can capture it. Wi-Fi security standards encrypt that data and control who may join. WEP was the first attempt, but it was badly designed:
   - It uses the **RC4** stream cipher with a **24-bit IV** (Initialization Vector, a small random value added to the key). 24 bits gives only about 16.7 million values, so on a busy network IVs repeat quickly, and repeated IVs leak the key.
   - The same **static key** is shared by all users and rarely changed.
   - Its integrity check, **CRC-32**, is not a real cryptographic check, so attackers can change packets without being noticed.

   The Wi-Fi Alliance replaced it with **WPA** (2003) as a quick fix, **WPA2** (2004) as the long-term solution, and **WPA3** (2018) as the current, strongest standard. Think of WEP as a door lock whose key is printed on the door.

   **Why the other options are wrong:**
   - **A) WPA** – Wi-Fi Protected Access. It uses **TKIP** (Temporal Key Integrity Protocol), which still uses RC4 but changes the key for every packet and adds a message integrity check called "Michael". Better than WEP, but now deprecated.
   - **B) WPA2** – uses **AES-CCMP** (Advanced Encryption Standard with Counter Mode CBC-MAC Protocol). Strong and still very common, though its handshake is open to the **KRACK** attack (2017) and offline password guessing.
   - **C) WPA3** – the most secure. It uses **SAE** (Simultaneous Authentication of Equals, also called "Dragonfly") instead of a pre-shared key handshake, which blocks offline dictionary attacks and gives *forward secrecy*.

   **Remember for the exam**

   | Standard | Year | Cipher | Integrity / handshake | Security |
   |---|---|---|---|---|
   | WEP | 1997 | RC4, 24-bit IV, 40/104-bit key | CRC-32 | Broken, least secure |
   | WPA | 2003 | RC4 with TKIP | Michael MIC | Weak, deprecated |
   | WPA2 | 2004 | AES-CCMP (128-bit) | CBC-MAC, 4-way handshake (PSK) | Strong, common |
   | WPA3 | 2018 | AES-CCMP / GCMP (192-bit in Enterprise) | SAE (Dragonfly) | Strongest |

   - Order from **least** to **most** secure: **WEP < WPA < WPA2 < WPA3**.
   - **Personal** mode uses a shared password (PSK/SAE). **Enterprise** mode uses **802.1X** with a **RADIUS** server so each user logs in separately.
   - WPA2 is based on the IEEE **802.11i** standard.
   - **WPS** (Wi-Fi Protected Setup, the PIN/button method) has a weak 8-digit PIN; disable it.
   - WPA3 adds **OWE** (Opportunistic Wireless Encryption, "Enhanced Open") to encrypt open café Wi-Fi without a password.
   - Hiding the SSID or MAC filtering is not real security; they are easily bypassed.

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

   **Correct answer: C) Ransomware.** Ransomware locks a victim's files, usually by encrypting them, and demands a payment (a *ransom*) for the key that unlocks them.

   **Malware** means malicious software. Ransomware is one type of malware. After it gets onto a computer (often through a phishing email or an unpatched system), it **encrypts** the files. Encryption turns the data into unreadable form, and only a secret key can turn it back. The attacker then shows a message asking for money, usually in cryptocurrency, in exchange for the key. Modern ransomware gangs often also steal the data and threaten to leak it.

   Famous examples: **WannaCry** (2017), Petya / NotPetya, CryptoLocker and LockBit.

   **Why the other options are wrong**

   - A) Spyware: secretly watches what the user does and steals information such as passwords; it does not lock files.
   - B) Adware: shows unwanted advertisements to earn money for its maker.
   - D) Rootkit: hides deep in the operating system to give an attacker hidden, long-term control; its aim is to stay hidden, not to ask for money.

   **Remember for the exam**

   | Malware | Main behaviour |
   |---|---|
   | Virus | Attaches to a file; needs the user to run it |
   | Worm | Spreads by itself over a network |
   | Trojan | Looks useful, hides a harmful payload |
   | Ransomware | Encrypts data, demands payment |
   | Spyware / Keylogger | Secretly records activity or keystrokes |
   | Adware | Shows unwanted ads |
   | Rootkit | Hides itself and gives hidden admin access |

   - Best defence against ransomware: regular **offline backups**, patching and not opening unknown attachments.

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

   **Correct answer: (c) Eradication.** In incident response, the *eradication* phase removes the root cause of the incident, such as malware, from the infected systems.

   An **incident** is a security event that harms or threatens a system, for example a malware infection. **Incident response** is the planned set of steps an organisation follows to handle it. The popular SANS model has six phases:

   - **Preparation**: make the plan, train the team, set up tools before anything happens.
   - **Identification (Detection)**: notice the incident and confirm what it is.
   - **Containment**: stop it from spreading, for example by disconnecting an infected PC from the network.
   - **Eradication**: remove the cause — delete the malware, close the hole it used, remove attacker accounts.
   - **Recovery**: restore clean systems and data from backup and bring them back into service while watching them.
   - **Lessons learned**: review what happened and improve the plan.

   Containment only *isolates* the malware; eradication actually *removes* it.

   **Why the other options are wrong**

   - (a) Preparation: happens before the incident; nothing is removed.
   - (b) Containment: limits the damage and stops spreading, but the malware is still there.
   - (d) Recovery: comes after eradication; it brings systems back to normal work.

   **Remember for the exam**

   | Model | Phases |
   |---|---|
   | SANS (6) | Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned |
   | NIST SP 800-61 (4) | Preparation → Detection & Analysis → Containment, Eradication & Recovery → Post-Incident Activity |

   - A memory aid for SANS: **PICERL**.

   </blockquote>
   </details>

3. **Software downloaded from internet and installed that is malicious is called-** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** Malware

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: Malware.** Software downloaded from the internet and installed that is designed to cause harm is called *malware*, short for **mal**icious soft**ware**.

   Malware is any program written on purpose to damage a computer, steal data, spy on the user or take control of the system. Very often it comes in disguise. A user downloads what looks like a free game, a cracked program or a "video player", and the harmful code installs together with it. Because the user installs it, the operating system lets it run.

   Malware is an umbrella term. Viruses, worms, Trojans, spyware, adware, ransomware and rootkits are all types of malware. Note that a software **bug** is *not* malware: a bug is an accidental mistake, while malware is harmful on purpose.

   **Remember for the exam**

   | Type | How it spreads | Key point |
   |---|---|---|
   | Virus | Attaches to a file; spreads when the file runs | Needs a host file and user action |
   | Worm | Copies itself over the network | Needs no host file and no user action |
   | Trojan horse | Disguised as useful software | Does not copy itself |
   | Spyware | Bundled downloads, Trojans | Steals information silently |
   | Ransomware | Phishing, exploits | Encrypts files, asks for money |

   - Software that looks useful but secretly does harm when installed is specifically a **Trojan horse**.
   - Defences: download only from trusted sources, keep the OS patched, and use antivirus software.

   </blockquote>
   </details>

4. **Malicious software that is downloaded from the internet and installed is called –** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: Malware (malicious software).** Any harmful program that a user downloads from the internet and installs is called *malware*.

   The word is made from **mal**icious + soft**ware**. Malware is written on purpose to harm a computer or its user: it may destroy files, steal passwords, show unwanted ads, spy on the user or lock files for ransom. It usually hides inside something that looks harmless, such as a free tool, a pirated program or an email attachment, so the user installs it without knowing.

   If the question asks for the *specific* type that looks like useful software but secretly does harm, the answer is a **Trojan horse**, named after the wooden horse in the Greek story.

   **Remember for the exam**

   | Type | How it spreads | Key point |
   |---|---|---|
   | Virus | Attaches to a file; spreads when the file runs | Needs a host file and user action |
   | Worm | Copies itself over the network | Needs no host file and no user action |
   | Trojan horse | Disguised as useful software | Does not copy itself |
   | Spyware | Bundled downloads, Trojans | Steals information silently |
   | Ransomware | Phishing, exploits | Encrypts files, asks for money |

   - A **bug** is an honest programming mistake, so it is not malware.
   - **Antivirus** software is the tool that finds and removes malware.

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

   **Correct answer: (ক) সফটওয়্যার (software).** An antivirus is a program, so it is software.

   **Antivirus software** is a utility program that protects a computer from malware. It scans files, memory and downloads, finds harmful code and then deletes it or moves it to *quarantine* (a safe, locked area). It finds malware in two main ways:

   - **Signature-based detection**: compares files with a database of known malware patterns, so the database must be updated often.
   - **Heuristic / behaviour-based detection**: watches for suspicious actions, which helps catch new malware.

   Since it is a set of instructions that runs on the computer, an antivirus is software. More exactly, it is a **utility software**, a kind of system-support program.

   **Why the other options are wrong**

   - (খ) ম্যালওয়্যার (malware): malware is harmful software; antivirus is the program that fights malware.
   - (গ) হার্ডওয়্যার (hardware): hardware is the physical parts you can touch; an antivirus cannot be touched.
   - (ঘ) সিস্টেম সফটওয়্যার (system software): antivirus is usually classed as *utility* software. Utilities are sometimes grouped under system software, but the simplest and safest answer is just "software".

   **Remember for the exam**

   - Examples of antivirus: Norton, McAfee, Kaspersky, Avast, AVG, Bitdefender, ESET NOD32, Windows Defender.
   - Other utility software: disk cleanup, defragmenter, file compressor (WinZip), backup tool.
   - An antivirus needs regular **definition (signature) updates** to catch new viruses.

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

   **Correct answer: D) Security Point.** Norton, McAfee and Dr. Solomon's Toolkit are all real antivirus products, but "Security Point" is not an antivirus.

   - **Norton** (Norton AntiVirus) is the antivirus from Symantec, now sold by Gen Digital.
   - **McAfee** is one of the oldest antivirus companies, started by John McAfee.
   - **Dr. Solomon's Anti-Virus Toolkit** was a well-known antivirus made in the UK by Alan Solomon's company (S&S International). It launched commercially in 1991 and was bought by Network Associates (McAfee's parent) in 1998.

   "Security Point" is not the name of any known antivirus product, so it is the odd one out.

   **Remember for the exam**

   | Antivirus | Company / origin |
   |---|---|
   | Norton | Symantec (now Gen Digital), USA |
   | McAfee | McAfee, USA |
   | Kaspersky | Kaspersky Lab, Russia |
   | Avast / AVG | Avast (Czech Republic), now part of Gen Digital |
   | Bitdefender | Romania |
   | ESET NOD32 | Slovakia |
   | Windows Defender | Microsoft, built into Windows |

   - **Not** antivirus: Mozilla Firefox (browser), WinZip / WinRAR (compression), Adobe Reader (PDF reader).
   - The first computer worm-like program was *Creeper*; the program written to remove it was *Reaper*, often called the first antivirus.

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

   **Correct answer: A) Win-pro.** AVG, McAfee and Symantec are well-known antivirus names, while "Win-pro" is not an antivirus product.

   - **AVG** (AVG AntiVirus) is a popular free antivirus from the Czech Republic, now owned by Avast / Gen Digital.
   - **McAfee** sells McAfee Total Protection and other security suites.
   - **Symantec** is the company that made **Norton AntiVirus** and Symantec Endpoint Protection.

   "Win-pro" is not a known antivirus. The name looks like a short form of "Windows Professional", which is an edition of an operating system, not a security program.

   **Remember for the exam**

   | Name | What it is |
   |---|---|
   | Norton, McAfee, Kaspersky, Avast, AVG, Bitdefender, Avira, ESET | Antivirus |
   | Windows Defender (Microsoft Defender) | Antivirus built into Windows |
   | WinZip, WinRAR | File compression |
   | Windows 10 Pro | Operating system edition |

   - An antivirus finds malware mainly by **signature matching** (known patterns) and **heuristics** (suspicious behaviour).
   - Keep the antivirus database updated, because new malware appears every day.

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

   **Correct answer: C) Bug.** A bug is an accidental error in a program, while a virus, a worm and a Trojan horse are written on purpose to do harm, so they are malware.

   **Malware** (malicious software) is software made *deliberately* to damage, spy on or control a computer. The key word is *intent*. A **bug** is a mistake made by a programmer — for example a wrong condition or a missing check — that makes the program behave wrongly. No one designed it to hurt you. Removing bugs is called **debugging**. A bug can sometimes create a security hole (a *vulnerability*) that malware later uses, but the bug itself is not malware.

   **Why the other options are wrong**

   - A) Virus: attaches itself to a file or program and spreads when that file runs; it is malware.
   - B) Worm: copies itself across a network by itself; it is malware.
   - D) Trojan horse: pretends to be useful software but carries a hidden harmful part; it is malware.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Bug | Accidental coding error |
   | Vulnerability | Weakness an attacker can use |
   | Exploit | Code or method that uses the vulnerability |
   | Zero-day | A vulnerability that the vendor does not know about yet, so there is no patch |
   | Malware | Software made on purpose to harm |

   - The word "bug" became popular after a moth was found stuck in the Harvard Mark II computer in 1947.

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

   **Correct answer: C) Emails.** Trojans are most often delivered through email: an attachment or link that looks harmless installs the hidden harmful program when the user opens it.

   A **Trojan horse** (Trojan) is malware that pretends to be something useful or safe, such as an invoice, a CV, a game or a software update. Unlike a virus or a worm, a Trojan **does not copy itself**. It needs the user to open or install it. That is why attackers use **social engineering** — tricking people — and email is the classic way to do that. A phishing email with an attachment like `invoice.pdf.exe` is a typical Trojan delivery.

   Trojans can also arrive through fake downloads while browsing, so option A is not impossible. But among the choices, email is the standard textbook answer, because the attachment itself is the disguised program.

   **Why the other options are wrong**

   - A) Internet browsing: simply visiting pages is a less direct route; a Trojan still needs the user to download and run something.
   - B) Database accessing: reading or writing a database does not install programs.
   - D) Troubleshooting: fixing problems is not a way malware gets in.

   **Remember for the exam**

   - Trojan = disguised, **does not self-replicate**, needs user action.
   - **RAT** (Remote Access Trojan) gives the attacker remote control of the victim's PC.
   - Virus = needs a host file; Worm = spreads by itself over the network.
   - Never open unexpected attachments, especially files ending in `.exe`, `.scr` or `.js`.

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

   **Correct answer: (b) Vital Information Resources Under Seize.** This is the full form of VIRUS that exam books and quiz sites use.

   A **computer virus** is a program that attaches itself to another file or program and spreads when that file is run. It can delete or corrupt data, which "seizes" the user's vital information — hence the expansion.

   One honest point: the name "virus" actually comes from biology, because these programs spread the way biological viruses do. The expansion "Vital Information Resources Under Seize" was made up later to fit the letters (a *backronym*). For exams, still write the expansion in option (b). Some books spell the last word as "Siege"; both mean the same idea.

   **Why the other options are wrong**

   - (a) Versatile Information Research Under Seize: wrong first two words.
   - (c) Volume of Information Resource under Seize: wrong first word.
   - (d) Video Information Resource Under Seize: wrong first word.

   **Remember for the exam**

   | Term | Fact |
   |---|---|
   | First PC virus | *Brain* (1986), written in Pakistan, infected the boot sector |
   | First worm on the Internet | *Morris Worm* (1988) |
   | Creeper / Reaper | Early self-copying program and the program that removed it |
   | Boot sector virus | Infects the startup area of a disk |
   | Macro virus | Hides in Word/Excel macros |
   | Polymorphic virus | Changes its code each time to avoid detection |

   - Fred Cohen first used the term "computer virus" formally in 1983–84.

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

   **Correct answer: (c) Program.** A computer virus is a program — a piece of code — that attaches itself to other files and copies itself when those files run.

   A **computer virus** is a type of malware. It is written by a person, just like any other software, but its purpose is harmful. It inserts its code into a *host*, such as an executable file, a document macro or the boot sector of a disk. When the user runs the host, the virus code runs too. It then copies itself into other files and may carry out its *payload*, for example deleting files or showing messages.

   The name comes from the biological virus, because both need a host and both spread from one host to another. But a computer virus is not living; it is only instructions.

   **Why the other options are wrong**

   - a. Animal: it is not a living thing.
   - b. Hardware: hardware is the physical part of a computer; a virus is code.
   - d. Machine: a virus is not a device; it runs *on* a machine.

   **Remember for the exam**

   - Virus = needs a host file and user action to spread.
   - Worm = a standalone program that spreads by itself over a network.
   - Trojan = disguised program that does not copy itself.
   - Antivirus software (Norton, McAfee, Kaspersky, Avast) detects and removes viruses.
   - Common virus types: boot sector, file infector, macro, polymorphic, stealth, resident.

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

   **Correct answer: B) Software.** A computer virus is a program, that is, a piece of software. It is harmful (malicious) software that copies itself into other files or programs.

   **What is a computer virus?**

   A computer virus is a type of **malware** (malicious software). Like any other software, a person writes it as code. It attaches itself to a *host*, such as an `.exe` file, a document macro or the boot sector of a disk. When the user opens or runs the host, the virus code runs too. It then copies itself into other files and may do its harmful work (its *payload*), such as deleting files, slowing the computer or showing messages.

   It is called a "virus" only because it behaves like a biological virus: both need a host, and both spread from one host to another. But a computer virus is not alive; it is only a set of instructions.

   **Why the other options are wrong**

   - **A) Hardware**: hardware is the physical part of a computer (keyboard, RAM, hard disk) that you can touch. A virus is code stored *on* hardware, not hardware itself.
   - **C) Microorganism**: a microorganism (bacteria, a biological virus) is a living thing. A computer virus only borrows the name; it cannot infect people.
   - **D) Non-living cell**: a cell is a unit of a living body. A computer virus is not a cell of any kind; it is a program.

   **Remember for the exam**

   | Malware | How it spreads | Needs a host file? |
   |---|---|---|
   | Virus | Copies itself into other files when the host runs | Yes |
   | Worm | Spreads by itself over a network | No |
   | Trojan horse | Looks like useful software; does not copy itself | No |
   | Ransomware | Encrypts files and asks for money | No |

   - VIRUS is often expanded as "Vital Information Resources Under Siege" (a popular backronym, not an official name).
   - A virus needs a host file and usually a user action; a worm does not.
   - Common virus types: boot sector, file infector, macro, polymorphic, stealth, resident.
   - Antivirus software (Norton, McAfee, Kaspersky, Avast) detects and removes viruses.
   - The term "computer virus" was made popular by Fred Cohen in 1983-84.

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

   **Correct answer: (a) Parameterized queries.** Parameterized queries (also called *prepared statements*) are the primary defence against SQL injection, because they keep user input as data and never let it run as SQL code.

   **SQL injection** is an attack where the attacker types SQL code into an input box. If the program glues the input directly into a query string, the database runs the attacker's code. In a parameterized query, the SQL statement is written first with placeholders (`?`), and the user's input is sent separately as a value:

   ```java
   PreparedStatement ps = con.prepareStatement(
       "SELECT * FROM users WHERE name = ? AND pass = ?");
   ps.setString(1, userName);
   ps.setString(2, password);
   ```

   Even if the user types `' OR '1'='1`, the database treats it as plain text to compare, not as part of the command. The OWASP cheat sheet lists this as defence number one.

   **Why the other options are wrong**

   - (b) Longer passwords: make guessing passwords harder but do nothing to stop code injected through a form.
   - (c) Longer session timeouts: about how long a login stays active; unrelated, and longer timeouts actually raise other risks.
   - (d) Disabling cookies: cookies hold session data; turning them off does not stop SQL injection.

   **Remember for the exam**

   - OWASP defences, in order: **parameterized queries** → **stored procedures** (built safely) → **allow-list input validation** → escaping input (last resort).
   - Extra layers: least privilege for the database account, hide detailed database errors from users, and use a **WAF** (Web Application Firewall).
   - Classic test input: `' OR '1'='1' --`.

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

   **Correct answer: (b) CSRF.** Cross-Site Request Forgery tricks a logged-in user's browser into sending an unwanted request, with the user's own login cookie attached, to a site that trusts that browser.

   When you log in to a website, it stores a **session cookie** in your browser. The browser then attaches that cookie automatically to every request sent to that site — even if another website started the request. CSRF abuses this. While you are still logged in to your bank, you open an attacker's page. That page contains a hidden form or image link that sends a request such as "transfer money" to your bank. Your browser adds your cookie, so the bank thinks *you* sent it.

   ![CSRF workflow: user logs in, visits a malicious site, the browser sends the session cookie with a hidden request, the target site accepts it and the unauthorized action is performed](images/computer-network-security-csrf-workflow.webp)
   *Figure: How a CSRF attack works. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) XSS (Cross-Site Scripting): injects malicious *script* into a trusted website so it runs in other users' browsers. CSRF abuses the site's trust in your browser; XSS abuses your browser's trust in the site.
   - (c) DDoS: floods a server with traffic from many machines to make it unavailable.
   - (d) Brute force: tries many passwords until one works.

   **Remember for the exam**

   - CSRF is also called **one-click attack** or **session riding**.
   - Defences: **anti-CSRF tokens** (a secret random value in each form), **SameSite cookies**, re-entering the password for sensitive actions, and checking the Origin header.
   - CSRF changes data (state); the attacker usually cannot read the response.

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

   **Correct answer: (b) SQL Injection Attack.** SQL injection targets applications that store data in a SQL database: the attacker inserts SQL code through an input field so the database runs it.

   **SQL (Structured Query Language)** is the language used to read and change data in relational databases. Many web pages build a SQL query from what the user types, for example a login form or a search box. If the program adds the input straight into the query, an attacker can type SQL code instead of normal text. The database cannot tell the difference and runs it. This lets the attacker read hidden tables, log in without a password, change data or even delete tables.

   ![SQL injection flow: the attacker submits a UNION SELECT through a form, the query returns all usernames and passwords from the database](images/computer-network-security-sql-injection-flow.webp)
   *Figure: An attacker uses a UNION-based SQL injection to pull usernames and passwords. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Phishing: tricks people with fake emails or sites to hand over passwords; it does not attack the database through queries.
   - (c) DDoS: overloads a server to make it unavailable; it does not read the data.
   - (d) Man-in-the-Middle: secretly sits between two parties and reads or changes their traffic; it is not specific to SQL databases.

   **Remember for the exam**

   - Classic login bypass input: `' OR '1'='1' --`.
   - Types: in-band (error-based, UNION-based), blind (boolean, time-based), out-of-band.
   - Prevention: **parameterized queries / prepared statements**, input validation, least-privilege database accounts, hiding error messages.
   - SQL injection is listed under *Injection* in the **OWASP Top 10**.

   </blockquote>
   </details>

4. **SQL ইনজেকশন Attack কি এবং এটি কিভাবে ক্ষতি করে?** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 476 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: SQL injection is an attack in which a hacker types SQL code into an input field so that the database runs the hacker's command. It can bypass login, steal or change data, or even delete whole tables.**

   **What it is**

   *SQL* (Structured Query Language) is the language used to talk to a database. Many websites build a query by gluing the user's input straight into an SQL string. If the input is not checked, an attacker can type SQL code instead of normal data, and that code becomes part of the query.

   **How it works**

   A login page might build this query:

   ```sql
   SELECT * FROM users WHERE username = 'INPUT1' AND password = 'INPUT2';
   ```

   If the attacker types `' OR '1'='1` as the password, the query becomes:

   ```sql
   SELECT * FROM users WHERE username = 'admin' AND password = '' OR '1'='1';
   ```

   Because `'1'='1'` is always true, the condition is true for every row, and the attacker gets in without knowing the password.

   **The damage it can do**

   - Bypass login and gain admin rights.
   - Steal private data such as passwords, emails and bank details.
   - Change or delete data (for example by adding `; DROP TABLE users;`).
   - Overload or crash the database server.
   - Hurt the organisation's reputation and customers' trust.

   **Remember for the exam**

   | Type | Idea |
   |---|---|
   | Error-based | Uses database error messages to learn the table structure |
   | Union-based | Uses `UNION` to join results from other tables |
   | Blind (Boolean / time-based) | No output is shown; the attacker guesses from page changes or delays like `SLEEP()` |

   **Prevention:** prepared statements (parameterized queries), input validation, stored procedures, ORM frameworks, least-privilege database accounts, and generic error messages.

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

   **Correct answer: b) Use input validation.** Checking every input against what is allowed, together with parameterized queries, stops attacker text from being run as SQL.

   SQL injection happens when user input is pasted straight into a SQL command. **Input validation** means checking the input before using it: is it the right type, length and format? An *allow-list* approach accepts only known-good values (for example, an ID must be digits only) and rejects everything else. This blocks most injected code before it reaches the database.

   The strongest defence is to combine validation with **parameterized queries (prepared statements)**, where the query is fixed in advance and the input is passed only as data. Among the options given, input validation is the only correct prevention.

   **Why the other options are wrong**

   - a) Show the database error to the users: detailed error messages reveal table and column names, which *help* the attacker. Errors should be hidden and logged instead.
   - c) Use the user input directly: this is exactly the mistake that causes SQL injection.
   - d) Do not remove potential malicious code: leaving dangerous input untouched invites the attack.

   **Remember for the exam**

   | Defence | Why it helps |
   |---|---|
   | Parameterized queries | Input is always data, never code (best defence) |
   | Stored procedures (built safely) | SQL fixed inside the database |
   | Allow-list input validation | Rejects unexpected input |
   | Escaping special characters | Last resort; easy to get wrong |
   | Least privilege DB account | Limits damage if an attack works |
   | Generic error messages | Hides database structure |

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

   **Correct answer: (d) All of the above.** Weak passwords, SQL injection and a Trojan are three different doors an attacker can use to get into a database.

   A database is attacked in two ways. One way is through the **front door**: the attacker logs in as a real user. The other way is to **trick or take over** the program that talks to the database. All three options are real attacks:

   - **Weak passwords** – if the database admin account uses a short or common password (like `admin123`), an attacker can guess it with a *brute-force* attack (trying many passwords one by one) or a *dictionary attack* (trying a list of common passwords).
   - **SQL injection (SQLi)** – the attacker types SQL code into an input box (a login form or search box). If the web app puts that input straight into its query, the database runs the attacker's code and may show or delete data.
   - **Trojan** – a *Trojan horse* is malware that looks like a useful program. Once installed on the server or an admin's PC, it can steal passwords or open a hidden back door to the database.

   ![SQL injection flow: an attacker submits a UNION SELECT string through a web form, the app adds it to its query, and the database returns all usernames and passwords](images/computer-network-security-sql-injection-flow.webp)
   *Figure: How a UNION-based SQL injection pulls usernames and passwords out of a database. Source: GeeksforGeeks.*

   Since each of (a), (b) and (c) is a valid way to hack a database, picking only one would be incomplete.

   **Remember for the exam**

   | Attack | What the attacker does | Main defence |
   |---|---|---|
   | Brute-force / dictionary | Guesses passwords | Strong passwords, account lockout, MFA |
   | SQL injection | Puts SQL code in user input | Prepared statements (parameterized queries), input validation |
   | Trojan horse | Hides malware inside a "useful" program | Antivirus, install only trusted software |
   | Privilege abuse | Uses an account with too many rights | Least privilege for app accounts |

   - SQLi types: error-based, union-based, blind (boolean or time-based).
   - A Trojan does **not** copy itself; a virus needs a host file; a worm spreads by itself over the network.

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

   **Correct answer: B) metasploit.** Metasploit is a penetration-testing framework, and among the four choices it is the security tool that can test a web application for SQL injection.

   **Penetration testing** means attacking your own system, with permission, to find weak points before a real hacker does. **Metasploit Framework** (owned by Rapid7) is the most popular tool for this. It holds thousands of *exploits* (code that uses a flaw), *payloads* (code that runs after the attack works) and *auxiliary modules* (scanners and fuzzers). Some of these modules probe web apps for SQL injection, a bug where user input is run as SQL by the database.

   Why the other options are wrong:

   - **A) nmap** – a network scanner. It finds hosts, open ports and services. It has a small basic SQLi check script, but it is not the tool exams expect here.
   - **C) bit defender** – an antivirus program. It protects a computer from malware; it does not test applications.
   - **D) UML** – Unified Modeling Language, a way to draw software designs. Not a security tool at all.

   Note: the tool built only for SQL injection is **sqlmap**, but it is not among the options.

   **Remember for the exam**

   | Tool | What it is | Main use |
   |---|---|---|
   | **Metasploit** | Penetration-testing framework (Rapid7) | Find and exploit flaws; exploits, payloads, auxiliary scanners |
   | **sqlmap** | Open-source tool | Detects and exploits SQL injection automatically |
   | **Nmap** | Network scanner | Finds live hosts, open ports, services, OS |
   | **Wireshark** | Packet analyzer | Captures and reads network traffic |
   | **Burp Suite / OWASP ZAP** | Web app scanners | Test web apps (SQLi, XSS) |
   | **John the Ripper / Hydra** | Password crackers | Crack or guess passwords |
   | **Bitdefender** | Antivirus | Protects a PC from malware |

   - *Payload* = the code that runs on the target after an exploit works (e.g. Meterpreter in Metasploit).
   - Best defence against SQL injection: **prepared statements (parameterized queries)**.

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

   **Correct answer: (a) Cyber Crimes.** Crimes committed using computers and the Internet are called *cyber crimes*.

   **Cyber crime** is any illegal act in which a computer, a network or the Internet is the tool, the target, or both. The word "cyber" refers to computers and networks. Examples include hacking into a system, stealing bank or card details, phishing, spreading malware, online fraud, identity theft, cyberbullying and publishing illegal content.

   **Why the other options are wrong**

   - (b) Computer Hardware Crimes: not a standard term; stealing a laptop is ordinary theft, not a crime done over the Internet.
   - (c) Software Errors: these are bugs, accidental mistakes in code, not crimes.
   - (d) Network Maintenance: normal, legal work to keep a network running.

   **Remember for the exam**

   | Cyber crime | Meaning |
   |---|---|
   | Hacking | Breaking into a system without permission |
   | Phishing | Fake email/website to steal passwords or card data |
   | Identity theft | Using someone else's personal data to pose as them |
   | Cyberstalking / cyberbullying | Harassing a person online |
   | Software piracy | Copying or selling software illegally |
   | Denial of Service | Flooding a service so real users cannot use it |

   - In Bangladesh, cyber crimes are handled under the ICT Act 2006, the Digital Security Act 2018 and now the **Cyber Security Act 2023**.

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

   **Correct answer: (c) Cyber ethics.** Cyber ethics is the study of right and wrong (moral) behaviour when people use computers, the Internet and digital media.

   *Ethics* means moral principles that guide how a person should act. **Cyber ethics** applies those principles to the online world. It asks questions such as: Is it fair to copy someone's work from a website? Should I share a friend's photo without asking? Is it right to use another person's Wi-Fi without permission? It covers privacy, respect for others, honesty, intellectual property and responsible sharing. Ethics is about what is *right*, even when no law forces you.

   **Why the other options are wrong**

   - (a) Cyber law: the *legal* rules for the digital world, made by government, with punishments. It is about what is legal, not about studying moral conduct.
   - (b) Cyber safety: practical habits to keep yourself safe online, such as not sharing passwords.
   - (d) Cyber security: the *technical* protection of systems and data with tools like firewalls and encryption.

   **Remember for the exam**

   | Term | Focus |
   |---|---|
   | Cyber ethics | Moral, right-or-wrong behaviour online |
   | Cyber law | Legal rules and punishments for digital acts |
   | Cyber safety | Personal safe-use habits |
   | Cyber security | Technical protection of systems and data |

   - Common cyber ethics issues: plagiarism, piracy, privacy, cyberbullying, hacking.
   - The "Ten Commandments of Computer Ethics" were published by the Computer Ethics Institute (1992).

   </blockquote>
   </details>

3. **What are hackers who find bugs and vulnerabilities called?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** White hat hacker.

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: White hat hackers.** Hackers who look for bugs and vulnerabilities so that they can be fixed are called *white hat* or *ethical* hackers.

   A **vulnerability** is a weakness in a system that an attacker could use. **White hat hackers** search for these weaknesses **with the owner's permission**. They then report what they found so the owner can patch it before criminals use it. Companies hire them for **penetration testing** (a planned, authorised attack to test defences). Many also earn money from **bug bounty** programs, where companies like Google and Microsoft pay people who report bugs responsibly.

   ![Types of hackers: white hat, black hat, gray hat, script kiddies, hacktivists, state-sponsored hackers and cyber terrorists](images/computer-network-security-types-of-hackers.webp)
   *Figure: Types of hackers. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Type | Permission? | Intent |
   |---|---|---|
   | White hat (ethical hacker) | Yes | Find and fix weaknesses |
   | Black hat (cracker) | No | Steal, damage, earn money |
   | Grey hat | No | Usually no harm, may report or disclose the bug |
   | Script kiddie | No | Uses ready-made tools, little skill |
   | Hacktivist | No | Political or social cause |
   | Blue hat | Yes (hired outsider) | Test software before launch |

   - Popular certification for ethical hackers: **CEH** (Certified Ethical Hacker).

   </blockquote>
   </details>

4. **What are hackers called who find bugs and vulnerabilities (to fix them)?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: White hat hackers (ethical hackers).** They find bugs and security holes with permission and report them so the owner can fix them.

   The "hat" names come from old Western films, where the hero wore a white hat and the villain a black one. A **white hat hacker** uses hacking skills for good. They work with the system owner's permission, test the system the way a real attacker would (this is called **penetration testing**), and then hand over a report of every weakness found. Many earn rewards through **bug bounty programs**, in which companies pay for responsibly reported bugs.

   A **black hat hacker** breaks in without permission to steal data or cause damage. A **grey hat hacker** sits in between: they may break in without permission but usually do not mean harm, and often report or publish the flaw afterwards.

   **Remember for the exam**

   | Type | Permission? | Intent |
   |---|---|---|
   | White hat (ethical hacker) | Yes | Find and fix weaknesses |
   | Black hat (cracker) | No | Steal, damage, earn money |
   | Grey hat | No | Usually no harm, may report or disclose the bug |
   | Script kiddie | No | Uses ready-made tools, little skill |
   | Hacktivist | No | Political or social cause |
   | Blue hat | Yes (hired outsider) | Test software before launch |

   - **Responsible disclosure**: tell the vendor privately first and give them time to fix the bug before making it public.
   - Ethical hacking certification: **CEH** (Certified Ethical Hacker).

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

   **Correct answer: (b) 2018.** Bangladesh passed its **Digital Security Act** in 2018 (enacted on 8 October 2018). Among the options, 2018 is the year of the country's main cyber security law.

   The Digital Security Act, 2018 dealt with crimes done using digital devices, such as hacking, spreading harmful content and cyber terrorism. It took over many of the controversial provisions of **Section 57 of the ICT Act, 2006**. After strong criticism of how it was used against journalists and critics, it was repealed and replaced by the **Cyber Security Act, 2023**.

   Note: a law with the exact name "Cyber Security Act" came in 2023, which is not among the options. The question clearly means the 2018 Digital Security Act.

   **Why the other options are wrong**

   - (a) 2016: no cyber security act was passed in Bangladesh that year.
   - (c) 2012: not the year of this act.
   - (d) 2008: not the year of this act; the earlier ICT law was passed in 2006 (amended 2009 and 2013).

   **Remember for the exam**

   | Law (Bangladesh) | Year |
   |---|---|
   | Information and Communication Technology (ICT) Act | 2006 (amended 2009, 2013) |
   | Digital Security Act | 2018 |
   | Cyber Security Act (replaced the DSA) | 2023 |
   | Bangladesh Telecommunication Act | 2001 |

   - The **Digital Security Agency** was created under the 2018 Act.
   - The Pornography Control Act was passed in 2012.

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

   **Correct answer: (d) All.** Copyright law protects original works of authorship, which include software, and copyright itself is a form of intellectual property protection.

   **Copyright** is a legal right that gives the creator of an original work the sole right to copy, publish, sell and adapt it for a fixed time. To be protected, a work must be **original** (made by the author, with a little creativity) and **fixed** in some form, such as written on paper or saved in a file.

   - (b) **Original work of authorship** is the exact phrase copyright law uses for what it protects: books, music, films, photos, paintings and more.
   - (c) **Software** is protected as a literary work, because source code is written text.
   - (a) **Intellectual property (IP)** means creations of the mind. Copyright is one branch of IP, so copyrighted works are intellectual property.

   Strictly, copyright protects only *some* IP (patents and trademarks cover other kinds), but in this question all three options describe things copyright protects, so "All" is the expected answer.

   **Remember for the exam**

   | IP type | Protects | Example |
   |---|---|---|
   | Copyright | Original creative expression | Book, song, software code |
   | Patent | Inventions and processes | A new machine |
   | Trademark | Brand names and logos | A company logo |
   | Trade secret | Confidential business info | A secret recipe |

   - Copyright protects the **expression**, not the **idea** itself.
   - Facts, short phrases and titles are not protected by copyright.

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

   **Correct answer: C) Bangladesh Computer Council (BCC).** BGD e-GOV CIRT (Bangladesh e-Government Computer Incident Response Team) was set up in 2016 at the Bangladesh Computer Council and works under the supervision of BCC's Executive Director. BCC itself is a statutory body under the ICT Division of the Ministry of Posts, Telecommunications and Information Technology.

   A **CIRT** (Computer Incident Response Team), also called a **CERT** (Computer Emergency Response Team) or **CSIRT** (Computer Security Incident Response Team), is a group of security experts who act like a cyber fire brigade. When a hacking incident, malware outbreak or data leak happens, they help detect it, stop it, recover systems and warn others. BGD e-GOV CIRT was created with funding from the government and the World Bank (under the LICT project) after the **February 2016 Bangladesh Bank heist**, when hackers used fake SWIFT payment messages to steal about **US$81 million** from Bangladesh Bank's account at the Federal Reserve Bank of New York. The ICT Division issued its government mandate on 28 June 2016. Its website is `cirt.gov.bd`, and it now describes itself as the designated **National CERT (N-CERT)** of Bangladesh, governed by the **Cyber Security (Cyber Suraksha) Ordinance 2025**.

   Main services of BGD e-GOV CIRT: incident handling, vulnerability alerts and advisories, digital forensics, malware analysis, penetration testing/security audits of government systems, and cyber-security awareness and training.

   **Why the other options are wrong:**
   - **A) Bangladesh Hi-Tech Park Authority (BHTPA)** – builds and manages hi-tech parks and software technology parks (for example the hi-tech park at Kaliakair, Gazipur). It is also under the ICT Division but does not run the CIRT.
   - **B) Aspire to Innovate (a2i)** – a government digital-transformation programme (Cabinet Division and ICT Division, with UNDP support) known for Union Digital Centres, the National Portal and e-services like ekShop. It does not run the CIRT.
   - **D) Bangladesh Telecommunication Regulatory Commission (BTRC)** – the telecom regulator (set up in 2002 under the Bangladesh Telecommunication Act 2001). It licenses mobile operators and ISPs and manages spectrum, but it is not the parent of BGD e-GOV CIRT.

   **Remember for the exam**

   | Body | Role | Works under |
   |---|---|---|
   | BGD e-GOV CIRT | National CERT, government cyber incident response | Bangladesh Computer Council (BCC) |
   | BCC | ICT infrastructure, National Data Centre, e-government network, CIRT | ICT Division |
   | National Cyber Security Agency (formerly Digital Security Agency) | Implements the cyber-security law, critical infrastructure policy | Created by the 2025 ordinance (earlier by the Digital Security Act 2018 / Cyber Security Act 2023) |
   | Controller of Certifying Authorities (CCA) | Licenses digital-signature CAs (ICT Act 2006) | ICT Division |
   | BTRC | Telecom regulator | Ministry of Posts, Telecom and IT |
   | BHTPA | Hi-tech parks | ICT Division |
   | Bangladesh Bank | Financial-sector cyber rules; has its own CSIRT for banks | Central bank |

   - BGD e-GOV CIRT is a member of **FIRST** (Forum of Incident Response and Security Teams), **APCERT** (Asia Pacific CERT) and **OIC-CERT** (Organisation of Islamic Cooperation CERT).
   - Other famous CERTs: **US-CERT / CISA** (USA), **CERT-In** (India), **CERT/CC** at Carnegie Mellon University (the first CERT, set up in 1988 after the Morris worm).
   - Bangladesh cyber laws timeline: ICT Act 2006 → Digital Security Act 2018 → Cyber Security Act 2023 → Cyber Security Ordinance 2025.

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

   **Correct answer: (c) TLS (Transport Layer Security).** Mail servers and mail apps use TLS to encrypt an email while it travels across the network.

   **"In transit"** means while the data is moving from one computer to another (from your mail app to your mail server, and from one mail server to the next). **TLS** is a security protocol that sits on top of TCP and makes a secure, encrypted channel between two machines. It replaced the older **SSL**.

   Email uses TLS with a command called **STARTTLS**. Two mail servers first connect with plain SMTP. Then one sends `STARTTLS`, and both switch to an encrypted TLS session before the message is sent. This protects the email from people who listen on the network. Note: TLS protects each hop, not the whole path; for end-to-end protection, you need **PGP** or **S/MIME**.

   ![SSL/TLS handshake protocol in four phases: Client Hello and Server Hello, server certificate and key exchange, client key exchange, and Change Cipher Spec with Finished](images/computer-network-security-ssl-tls-handshake-protocol.webp)
   *Figure: The SSL/TLS handshake between a client and a server. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Symmetric encryption** and **(b) Asymmetric encryption** – these are general types of encryption, not the protocol used. TLS actually **uses both**: asymmetric (RSA / Diffie-Hellman) to agree on a key, then symmetric (AES) to encrypt the data fast.
   - **(d) Hashing** – a one-way function (like SHA-256) that checks integrity. It cannot be reversed, so it cannot hide a message that must be read later.

   **Remember for the exam**

   | Item | Fact |
   |---|---|
   | SMTP | Port 25 (server to server), 587 (submission with STARTTLS), 465 (SMTPS, TLS from the start) |
   | POP3 / POP3S | 110 / 995 |
   | IMAP / IMAPS | 143 / 993 |
   | HTTPS | HTTP over TLS, port 443 |
   | PGP, S/MIME | End-to-end email encryption and digital signatures |
   | TLS handshake | Asymmetric for key exchange, symmetric for data, hash/MAC for integrity |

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

   **Correct answer: (d) spam.** Spam is unwanted (unsolicited) email sent in bulk to a large number of people at once.

   **Unsolicited** means the receiver never asked for it. Spam is also called *junk mail*. It is usually sent for advertising, and sometimes to spread scams, phishing links or malware. The name comes from a Monty Python comedy sketch in which the word "Spam" (a canned meat) is repeated again and again, just like these messages keep coming.

   Why the other options are wrong:

   - **(a) worm** – a malware program that copies itself and spreads over a network on its own. It is a program, not a bulk message.
   - **(b) virus** – malware that attaches itself to a file or program and spreads when that file is run.
   - **(c) threat** – a general word for any possible danger to a system; it is not a type of email.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Spam | Unsolicited bulk email (junk mail) |
   | Spim | Spam sent through instant messaging |
   | Phishing | Fake email that tricks you into giving passwords or card numbers |
   | Spear phishing | Phishing aimed at one specific person or company |
   | Spoofing | Faking the sender's address |
   | Hoax | False warning email (e.g. fake virus alert) |

   - Tools against spam: spam filters, blacklists, SPF / DKIM / DMARC (check that the sender is real).

   </blockquote>
   </details>
