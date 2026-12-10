<!-- TOC START -->
**Table of Contents** — 8 subtopics · 94 questions

MCQ **previous-year questions** for **Computer Network Security**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Cryptography (21)](#cryptography-21)
- [Malware & Security Threats (19)](#malware--security-threats-19)
- [Security Principles (CIA Triad) (15)](#security-principles-cia-triad-15)
- [Security Devices & Firewalls (13)](#security-devices--firewalls-13)
- [Security Protocols (11)](#security-protocols-11)
- [Cyber Attacks & Threats (11)](#cyber-attacks--threats-11)
- [Cyber Ethics & Cyber Law (3)](#cyber-ethics--cyber-law-3)
- [Web Security Vulnerabilities (1)](#web-security-vulnerabilities-1)

<!-- TOC END -->

---

## Cryptography (21)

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

10. **Which algorithm does a digital signature use?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) AES  
   (b) RSA  
   (c) DES  
   (d) Diffie-Hellman

   answer: b — RSA  
   explanation: Digital signatures combine public-key cryptography with a hash function. The most common signature algorithms are **RSA**, DSA and ECDSA. AES and DES are symmetric ciphers, so they cannot prove who signed something. Diffie-Hellman is used for key exchange, not for signing.

11. **Which algorithm is used in email security?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 888]*  
   (a) AES  
   (b) RSA  
   (c) SHA  
   (d) All of the above

   answer: d — All of the above  
   explanation: Modern email security (for example S/MIME, PGP and TLS) uses all three:

   - **AES (Advanced Encryption Standard):** a symmetric cipher that encrypts the body and attachments of the email.
   - **RSA (Rivest-Shamir-Adleman):** an asymmetric algorithm for secure key exchange and digital signatures that prove who sent the message.
   - **SHA (Secure Hash Algorithm):** a hash function used with RSA to check that the email was not changed in transit.

12. **A digital signature uses which algorithm for encryption?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Symmetric Key Algorithm  
   (b) Asymmetric Key Algorithm  
   (c) Hashing Algorithm only  
   (d) Stream Cipher

   answer: b — Asymmetric Key Algorithm  
   explanation: A digital signature uses an **asymmetric key** (public-key) algorithm such as RSA or ECDSA. The sender signs the message hash with the **private key**, and anyone can verify it with the sender's **public key**. Symmetric keys are shared, so they cannot prove who signed. Hashing is used too, but not alone.

13. **Which one of the following is false for cryptography?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 926]*  
   (a) Asymmetric key system uses only the private key  
   (b) An asymmetric key system makes use of both the public key and the private key  
   (c) An asymmetric key system is used as a Public Key Infrastructure or PKI for short  
   (d) None of the above statements is false

   answer: a — Asymmetric key system uses only the private key  
   explanation: Statement (a) is false: an asymmetric key system uses a **pair** of keys, a public key and a private key; what one key encrypts, only the other can decrypt.

   | Comparison | Symmetric Key Encryption | Asymmetric Key Encryption |
   |---|---|---|
   | Key | A single shared key for both encryption and decryption | Two keys: one to encrypt and the other to decrypt |
   | Cipher text size | Same as or smaller than the plain text | Same as or larger than the plain text |
   | Key length | 128 or 256-bit | RSA 2048-bit or higher |
   | Speed | Very fast | Slow |
   | Examples | 3DES, AES, DES, RC4 | Diffie-Hellman, ECC, ElGamal, DSA, RSA |
   | Resource use | Low | High |

14. **In the _____ protocol, the symmetric key is K = $G^{xy}$ mod N, where G and N are public numbers.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 930]*  
   (a) Needham-Schroeder  
   (b) Otway-Rees  
   (c) Diffie-Hellman  
   (d) Kerberos

   answer: c — Diffie-Hellman  
   explanation: The **Diffie-Hellman** protocol lets two users create a shared secret (symmetric) key over an insecure channel.

   - Alice and Bob agree on two public numbers G and N, where N is a large prime (typically at least 512 bits) and G is a primitive root modulo N. These need not be secret.
   - Alice picks a large random private number x and Bob picks y.
   - Alice sends $A = G^x$ mod N to Bob, and Bob sends $B = G^y$ mod N to Alice.
   - Alice computes $B^x$ mod N and Bob computes $A^y$ mod N; both equal the shared key $K = G^{xy}$ mod N.

   Needham-Schroeder, Otway-Rees and Kerberos are key-distribution protocols that use a trusted key distribution center instead.

15. **Which of the following is not a data encryption algorithm?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   (a) MD5  
   (b) SHA1  
   (c) RSA  
   (d) AES

   answer: b — SHA1  
   explanation: **SHA-1** is a hashing algorithm: it makes a fixed-size digest and cannot be decrypted back. RSA (asymmetric) and AES (symmetric) are real encryption algorithms. Note that **MD5** is also a hash function, not encryption, so strictly both (a) and (b) fit; the book's key is (b).

16. **In a Vigenère cipher the plaintext is "mypassword" and the key is "stream". What is the ciphertext?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   (a) dqedrdnfgf  
   (b) ergeseohih  
   (c) pmgpkpizoz  
   (d) fshftfpiji

   answer: b — ergeseohih  
   explanation: Repeat the key to the plaintext length and add letter values (A=0 … Z=25) mod 26:

   | Plain | m | y | p | a | s | s | w | o | r | d |
   |---|---|---|---|---|---|---|---|---|---|---|
   | Key | s | t | r | e | a | m | s | t | r | e |
   | Sum mod 26 | 4 | 17 | 6 | 4 | 18 | 4 | 14 | 7 | 8 | 7 |
   | Cipher | e | r | g | e | s | e | o | h | i | h |

   So the ciphertext is **ergeseohih**.

17. **Digital signature is a cryptographic method that ensures** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   (a) Data confidentiality, integrity, availability  
   (b) Data integrity, authentication, non-repudiation  
   (c) Data privacy, integrity, accessibility  
   (d) Data privacy, integrity, approachability

   answer: b — Data integrity, authentication, non-repudiation  
   explanation: A digital signature is made with the sender's private key and checked with the public key. It proves who sent the message (**authentication**), shows that the message was not changed (**integrity**), and the sender cannot deny sending it (**non-repudiation**). It does not hide the data, so it does not give confidentiality.

18. **Which of the following is the role of a Certification Authority (CA) in electronic commerce using public key encryption?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972]*  
   (a) To manage a private key shared among the parties to the transaction  
   (b) To manage digital signatures of the parties to the transaction  
   (c) To manage the passwords of the parties to the transaction  
   (d) To issue a digital certificate for the public key of the parties to the transaction

   answer: d — To issue a digital certificate for the public key of the parties to the transaction  
   explanation: The book marks (a), but a **Certification Authority** is a trusted third party that **issues digital certificates**. A certificate binds a party's identity to its **public key** and is signed by the CA, so others can trust that the public key really belongs to that party.

   In public key encryption private keys are never shared, and the CA does not manage the parties' passwords or create their signatures.

19. **______ is the technique of hiding secret data within an ordinary, non-secret file or message in order to avoid detection; the secret data is then extracted at its destination.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976]*  
   (a) Cryptography Proper  
   (b) Overt Writing  
   (c) Steganography  
   (d) Coding

   answer: c — Steganography  
   explanation: **Steganography** hides secret data inside an ordinary, non-secret file or message (for example, inside an image or audio file) so that nobody notices a secret is there; the data is extracted at the destination. Cryptography, in contrast, does not hide that a message exists; it only makes the message unreadable.

20. **Which of the following is the role of a Certification Authority (CA) in electronic commerce using public key encryption?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1003]*  
   (a) To manage a private key shared among the parties to the transaction  
   (b) To manage digital signatures of the parties to the transaction  
   (c) To manage the passwords of the parties to the transaction  
   (d) To issue a digital certificate for the public key of the parties to the transaction

   answer: d — To issue a digital certificate for the public key of the parties to the transaction  
   explanation: The book marks (a), but the answer is (d). A **Certification Authority** is a trusted third party. It checks who a person or company is and then **issues a digital certificate** that binds that party's identity to its **public key**, so others can trust the key. A CA never manages anyone's private key (a private key must stay secret with its owner), and it does not manage passwords or create signatures for the parties.

21. **______ is the technique of hiding secret data within an ordinary, non-secret file or message in order to avoid detection; the secret data is then extracted at its destination.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   (a) Cryptography Proper  
   (b) Overt Writing  
   (c) Steganography  
   (d) Coding

   answer: c — Steganography  
   explanation: **Steganography** hides the very existence of a secret message inside an ordinary file, such as an image or audio file. Cryptography scrambles a message so it cannot be read, but everyone can still see that a message exists.

## Malware & Security Threats (19)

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

7. **An unsolicited e-mail message sent to many recipients at once is a ____** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 909]*  
   (a) worm  
   (b) virus  
   (c) threat  
   (d) spam

   answer: d — spam  
   explanation: **Spam** (junk e-mail) is unsolicited e-mail sent in bulk to a large list of recipients. It is often sent by botnets, networks of malware-infected computers controlled by one attacker. A worm and a virus are malicious programs, not bulk messages.

8. **Malicious software that is downloaded from the internet and installed is called –** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Malware (malicious software)**

   Malware is any software made to harm a computer, steal data or take control of a system. Viruses, worms, trojans, spyware and ransomware are all types of malware, and they are often downloaded and installed from the internet without the user knowing.

9. **Which one is a part of software vulnerability?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 962]*  
   (a) Lack of users knowledge  
   (b) Hidden bugs  
   (c) Radiation of Transmission line  
   (d) Passing internal information by employees

   answer: b — Hidden bugs  
   explanation: A vulnerability is a weakness that an attacker can exploit to cross privilege boundaries in a computer system. A **software** vulnerability is a weakness inside the software itself, such as **hidden bugs** (e.g. buffer overflow). Lack of user knowledge and leaking by employees are human weaknesses, and line radiation is a physical/hardware issue.

10. **In computer systems, what is a "Trojan Horse"?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) Virus  
   (b) Malware  
   (c) Worm  
   (d) Spyware

   answer: b — Malware  
   explanation: A **Trojan horse** is a type of **malware** that pretends to be a useful program but secretly does harm. It is not a virus or worm because it does not replicate itself, and it is broader than spyware.

11. **A virus that takes up residence in the computer's memory and makes itself hard to detect is called-** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   (a) Cluster Virus  
   (b) Self-Encrypting Virus  
   (c) Stealth Virus  
   (d) Macro Virus

   answer: c — Stealth Virus  
   explanation: A **stealth virus** is malware that does everything it can to avoid detection by antivirus software. It can hide in memory, legitimate files, boot sectors and partitions without alerting the user. A macro virus lives in document macros, and a self-encrypting virus hides by encrypting its code.

12. **______ is a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   (a) Spyware  
   (b) Ransomware  
   (c) Cross-site Scripting  
   (d) Backdoor

   answer: d — Backdoor  
   explanation: A **backdoor** is a hidden way into a computer system that bypasses its normal security checks. Attackers install one so they can come back and control the system remotely later (developers sometimes add one for troubleshooting). Spyware steals information, ransomware locks data for money, and XSS injects scripts into web pages.

13. **Which of the following is a package of unauthorized programs and tools that has functions to create a back door in a server and hide the trace of entry into the server?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974]*  
   (a) RFID  
   (b) Rootkit  
   (c) TKIP  
   (d) Web beacon

   answer: b — Rootkit  
   explanation: A **rootkit** is a package of malicious tools that gives an attacker hidden, privileged ("root") access to a system. It keeps a back door open and hides its own files, processes and log entries so the break-in is not detected.

   RFID is a radio tag technology, TKIP is a Wi-Fi encryption protocol, and a web beacon is a tiny tracking image.

14. **Which one is a part of software vulnerability?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) Lack of user knowledge  
   (b) Hidden bugs  
   (c) Radiation of transmission lines  
   (d) Passing internal information by employee

   answer: b — Hidden bugs  
   explanation: A software vulnerability is a weakness inside the software itself, such as **hidden bugs**. Examples: hidden backdoor programs, too many admin privileges, scripts run without malware checks, unknown security bugs in software or APIs, and unencrypted data on the network. Lack of user knowledge and leaks by employees are human weaknesses, and line radiation is a physical one.

15. **Viruses that take up residence in the computer's memory, making them hard to detect, are called:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   (a) Cluster virus  
   (b) Self-encrypting virus  
   (c) Stealth virus  
   (d) Macro virus

   answer: c — Stealth virus  
   explanation: A **stealth virus** hides itself in memory and uses tricks to hide the changes it has made to files or boot records, so antivirus software has trouble detecting it. A macro virus lives in document macros, and a self-encrypting virus hides by encrypting its code.

16. **Which of the following is a package of unauthorized programs and tools that has functions to create a back door in a server and hide the trace of entry into the server?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   (a) RFID  
   (b) Rootkit  
   (c) TKIP  
   (d) web beacon

   answer: b — Rootkit  
   explanation: A **rootkit** is a package of malicious tools that gives an attacker hidden, continued (often admin/"root") access to a system. It opens a back door and hides its own files, processes and log entries so the intrusion is not noticed. RFID is a radio tagging technology, TKIP is a Wi-Fi encryption protocol, and a web beacon is a tiny tracking image.

17. **A Trojan can be introduced through:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) Internet browsing  
   (b) Database accessing  
   (c) Emails  
   (d) Troubleshooting

   answer: c — Emails  
   explanation: Trojans are mostly introduced through **email attachments** that are disguised to look genuine. When the user downloads and runs the attached file, the Trojan starts harming the system. A Trojan can also come bundled with freeware and shareware downloaded from the Internet.

18. **Which of the following is not a malware?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) Virus  
   (b) Worm  
   (c) Bug  
   (d) Trojan horse

   answer: c — Bug  
   explanation: A bug is a mistake (logical error) in a program, not something written to cause harm. Virus, worm and Trojan horse are all malicious programs, i.e. malware.

19. **Elaboration of VIRUS is -----------------------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Versatile Information Research Under Seize  
   (b) Vital Information Resource Under Seize  
   (c) Volume of information Resource under Seize  
   (d) Video Information Resource Under Seize

   answer: b — Vital Information Resource Under Seize  
   explanation: VIRUS is popularly expanded as **Vital Information Resources Under Seize**. A computer virus is a malicious program that attaches itself to other files and spreads, damaging or stealing data. (This expansion is a backronym; "virus" is really just a word borrowed from biology.)

## Security Principles (CIA Triad) (15)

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

11. **Which of the following principles would be broken if a computer was no longer accessible?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 896]*  
   (a) Availability  
   (b) Access control  
   (c) Confidentiality  
   (d) All of the above

   answer: a — Availability  
   explanation: **Availability** means a system, service or data can be reached and used when it is needed. If a computer is no longer accessible (because of a failure, a DoS attack, etc.), availability is broken. Access control is about letting only authorized users in, and confidentiality is about keeping information secret; neither is broken just because the computer cannot be reached.

12. **Cyber security Triad means** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   (a) Confidentiality, Reliability and Availability  
   (b) Confidentiality, Reliability and Accessibility  
   (c) Confidentiality, Integrity and Availability  
   (d) Privacy, Integrity and Approachability

   answer: c — Confidentiality, Integrity and Availability  
   explanation: The security triad is **CIA**: **Confidentiality** (only allowed people can read data), **Integrity** (data is not changed wrongly) and **Availability** (data and systems are there when needed). Reliability, accessibility and approachability are not part of it.

13. **Which of the following is an attack that threatens the integrity of information?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974]*  
   (a) Falsification of web pages  
   (b) Illegal copying of data stored in a system  
   (c) DoS attack that creates system overload  
   (d) Wiretapping of communication contents

   answer: a — Falsification of web pages  
   explanation: **Integrity** means information must not be changed without permission. Falsifying (defacing or altering) web pages changes the information, so it attacks **integrity**.

   Illegal copying and wiretapping expose data, which attacks **confidentiality**, and a DoS attack makes the system unusable, which attacks **availability**.

14. **Which of the following is an attack that threatens the integrity of information?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   (a) Falsification of web pages  
   (b) Illegal copy of data stored in system  
   (c) DoS attack that creates system overload  
   (d) Wiretapping of communication contents

   answer: a — Falsification of web pages  
   explanation: **Integrity** means information is not changed without permission. Falsifying (altering) web pages changes the information, so it attacks integrity. Illegal copying and wiretapping attack **confidentiality** (someone sees data they should not), and a DoS overload attacks **availability**.

15. **A special set of characters that a computer associates with a specific user identification is classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   (a) password  
   (b) identity code  
   (c) inquiry code  
   (d) dump code

   answer: a — password  
   explanation: A **password** is a secret string of characters linked to a user ID. When the user logs in, the system checks that the password matches the stored one for that ID, which authenticates the user.

## Security Devices & Firewalls (13)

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

10. **What is the function of a firewall?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: Monitoring, filtering and controlling incoming and outgoing network traffic.**

   A firewall sits between a trusted network and an untrusted one (like the internet). It checks every packet or connection against a set of security rules and allows or blocks it, which keeps unauthorised access out.

11. **Between a client and a web server, which of the following is used to inspect the data sent from the client to the web server and block attacks such as SQL injection?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 923]*  
   (a) Cluster configuration  
   (b) Load balancing function  
   (c) SSL-VPN function  
   (d) WAF

   answer: d — WAF  
   explanation: A **web application firewall (WAF)** sits between users and a web server and inspects HTTP traffic. It protects web applications from application-layer attacks such as cross-site scripting (XSS), SQL injection and cookie poisoning. Attacks on apps are a leading cause of breaches, because apps are the gateway to valuable data.

   ```
   users  -->  Internet  -->  [ WAF ]  -->  web server
   ```

   Load balancing only spreads traffic, clustering gives redundancy and an SSL-VPN gives secure remote access; none of them inspects requests for attacks.

12. **In computers, what is a firewall used for?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) Securing the computers  
   (b) Data Transmission  
   (c) Authentication  
   (d) Monitoring

   answer: a — Securing the computers  
   explanation: The book marks (c), but a firewall is not an authentication tool. A **firewall** filters incoming and outgoing network traffic by security rules, so its purpose is **securing the computers/network** from unauthorized access. Authentication (checking who a user is) is done by passwords, certificates, etc.

13. **In computers, what is a firewall used for?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) Securing the computer  
   (b) Data transmission  
   (c) Authentication  
   (d) Monitoring

   answer: a — Securing the computer  
   explanation: A firewall is a hardware or software system that blocks unauthorized access to or from a private computer or network, so it is used for **securing the computer**. It filters traffic by rules; data transmission and authentication are not its main job.

## Security Protocols (11)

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

5. **What kind of encryption is used for securing emails in transit?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) Symmetric Encryption  
   (b) Asymmetric Encryption  
   (c) TLS (Transport Layer Security)  
   (d) Hashing

   answer: c — TLS (Transport Layer Security)  
   explanation: Transport Layer Security (TLS) is the standard protocol for securing emails in transit, for example SMTP with STARTTLS between mail servers. TLS is a cryptographic protocol that secures communication over a network such as the internet. It uses asymmetric encryption for the handshake and symmetric encryption for the data, so TLS is the complete answer here, not just one of those parts. Hashing does not hide data.

6. **Which of the items listed below is the least strong security protocol?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 898]*  
   (a) SFTP  
   (b) SMTP  
   (c) SSL  
   (d) HTTPS

   answer: b — SMTP  
   explanation: **SMTP** (Simple Mail Transfer Protocol) is the standard protocol for sending e-mail. On its own it sends messages as plain text with no encryption; it is only protected when an extra layer such as STARTTLS/TLS is added, and many servers do not enforce it. SFTP runs over SSH, SSL is itself an encryption protocol, and HTTPS is HTTP secured by SSL/TLS, so all three are built for security while SMTP is not.

7. **In which layer does IPsec work?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Network layer (Layer 3)**

   IPsec (Internet Protocol Security) secures IP packets themselves. It adds authentication (AH) and encryption (ESP) at the IP level, so it works at the network layer of the OSI model. This is why it can protect any traffic above it (TCP, UDP, etc.) and is widely used for VPNs.

8. **Which of the following statements is false for SSL?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) Secure Sockets Layer (SSL) is a security protocol that provides privacy, authentication, and integrity to Internet communications  
   (b) SSL evolved into Transport Layer Security (TLS)  
   (c) SSL's final version was SSL 4.0  
   (d) None of the above statements is false

   answer: c — SSL's final version was SSL 4.0  
   explanation: Statement (c) is false: the final version of Secure Sockets Layer was **SSL 3.0**; there was never an SSL 4.0.

   **The others are true:**

   - **(a)** SSL is a security protocol that provides privacy, authentication and integrity for data sent over the internet.
   - **(b)** After SSL 3.0, the protocol was standardized by the IETF and renamed Transport Layer Security (TLS 1.0).

9. **What is/are the main operation(s) of SSL/TLS?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974]*  
   (a) Encrypt packets in the Data Link Layer  
   (b) Check errors in the Network Layer  
   (c) Ensure data security in the Transport Layer  
   (d) All of the above

   answer: c — Ensure data security in the Transport Layer  
   explanation: The book marks (d), but SSL/TLS works on top of the **transport layer** (TCP) and its job is to secure the data stream:

   - **Encryption:** hides the data being transferred from third parties.
   - **Authentication:** makes sure the parties are who they claim to be.
   - **Integrity:** checks that the data has not been forged or tampered with.

   It does not encrypt frames at the data link layer and does not do network-layer error checking, so only option (c) is right.

10. **What is/are the main operation of SSL/TLS?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   (a) Encrypt packets in the Data Link Layer  
   (b) Check errors in the Network Layer  
   (c) Ensure data security in the Transport Layer  
   (d) All of the above

   answer: c — Ensure data security in the Transport Layer  
   explanation: The book marks (d), but only (c) is true. SSL/TLS runs on top of TCP (at the transport layer, just below the application) and secures the data travelling between two applications:

   - **Encryption**: hides the data from third parties.
   - **Authentication**: proves the parties are who they claim to be.
   - **Integrity**: detects if the data was forged or tampered with.

   It does not encrypt frames at the data link layer (that is the job of things like WPA2 or MACsec), and it does not do network-layer error checking. So "All of the above" is wrong.

11. **Which protocol is used for secure web browsing?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   (a) WWW  
   (b) RSA  
   (c) HTTPS  
   (d) FTP

   answer: c — HTTPS  
   explanation: **HTTPS** (HTTP Secure) is HTTP running over TLS/SSL encryption, so data between the browser and the website is encrypted and the site is authenticated. WWW is the web itself, RSA is an encryption algorithm (not a browsing protocol), and FTP is for file transfer and is not encrypted.

## Cyber Attacks & Threats (11)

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

5. **Which is not a type of DNS attack?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975]*  
   (a) Cache Poisoning Attack  
   (b) Denial of Service Attack  
   (c) DNS spoofing  
   (d) CSRF Attack

   answer: d — CSRF Attack  
   explanation: Common types of DNS attacks:

   - Denial of service (DoS) and distributed denial of service (DDoS)
   - DNS spoofing (also known as DNS cache poisoning)
   - Fast flux
   - Reflected attacks and reflective amplification DoS

   CSRF (Cross-Site Request Forgery) is a web application attack that tricks a logged-in user's browser into sending an unwanted request. It does not target DNS.

6. **The Bangladesh Bank robbery, also known as the Bangladesh Bank cyber heist, was a theft that took place in February 2016. The governor of the central bank engaged ______ to lead the security incident response, vulnerability assessment and remediation.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976]*  
   (a) Fortinet Cyber Security  
   (b) Zacco Cyber security Research Lab  
   (c) Palo Alto Networks  
   (d) World Informatix Cyber Security

   answer: d — World Informatix Cyber Security  
   explanation: The Governor of Bangladesh Bank engaged Rakesh Asthana and his company World Informatix Cyber Security (WICS) to lead the security incident response. World Informatix provided incident management, forensic support to FireEye Mandiant (brought in for forensic analysis), rapid vulnerability assessment and a remediation plan.

7. **How can we prevent an SQL injection attack?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) Show the database error to the users  
   (b) User input validation  
   (c) Use the user input directly  
   (d) Do not remove potential malicious code

   answer: b — User input validation  
   explanation: Input validation (with parameterized queries) is the main defence against SQL injection. Ways to prevent SQL injection:

   - Validate user inputs
   - Sanitize data by limiting special characters
   - Use prepared statements and parameterized queries
   - Use stored procedures in the database
   - Actively manage patches and updates
   - Use virtual or physical firewalls

   The other options (showing DB errors, using raw input, keeping malicious code) all make an attack easier.

8. **______ is an assault on a service from a single source that floods it with so many requests that it becomes overwhelmed and is either stopped completely or operates at a significantly reduced rate.** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*  
   (a) Denial-of-Service (DoS) attack  
   (b) Spoofing attack  
   (c) Cross-site scripting (XSS)  
   (d) Buffer overflow attack

   answer: a — Denial-of-Service (DoS) attack  
   explanation: A **Denial-of-Service (DoS)** attack floods a server with requests so real users cannot get service. When the flood comes from many sources at once it is called DDoS. Spoofing fakes an identity, XSS injects scripts into web pages, and a buffer overflow writes past the end of memory.

9. **Which is not a type of DNS attack?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) Cache Poisoning Attack  
   (b) Denial of Service Attack  
   (c) DNS spoofing  
   (d) CSRF Attack

   answer: d — CSRF Attack  
   explanation: DNS cache poisoning, DNS spoofing and DoS/DDoS floods against DNS servers are all attacks on the Domain Name System. **CSRF** (Cross-Site Request Forgery) is a web application attack that tricks a logged-in user's browser into sending unwanted requests; it has nothing to do with DNS.

10. **The Bangladesh Bank robbery, also known as the Bangladesh Bank cyber heist, was a theft that took place in February 2016. The governor of the central bank engaged ______ to lead the security incident response, vulnerability assessment and remediation.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   (a) Fortinet Cyber Security  
   (b) Zacco Cyber security Research Lab  
   (c) Palo Alto Networks  
   (d) World Informatix Cyber Security

   answer: d — World Informatix Cyber Security  
   explanation: After the February 2016 heist, the Governor of Bangladesh Bank engaged Rakesh Asthana and his company **World Informatix Cyber Security (WICS)** to lead the incident response. World Informatix handled incident management, supported FireEye Mandiant in the forensic analysis, carried out a rapid vulnerability assessment and built the remediation plan.

11. **Which tool could be used for detecting vulnerability through SQL injection?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   (a) Nmap  
   (b) Metasploit  
   (c) Bitdefender  
   (d) UML

   answer: b — Metasploit  
   explanation: **Metasploit** is the world's most used penetration-testing framework; it has modules to find and exploit weaknesses such as **SQL injection** in web applications. Nmap is mainly a network/port scanner, Bitdefender is an antivirus, and UML is a modelling language, not a security tool.

## Cyber Ethics & Cyber Law (3)

1. **Which of the following describes investigating moral conduct concerning the digital media landscape?** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 525]*  
   (a) Cyber law  
   (b) Cyber safety  
   (c) Cyber ethics  
   (d) Cyber security

   answer: c — Cyber ethics  
   explanation: Cyber ethics studies right and wrong conduct in the digital world. Cyber law is the legislation, cyber safety is personal protection and cyber security is the technical defence.

2. **Which of the following describes investigating moral conduct concerning the digital media landscape?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 895]*  
   (a) Cyber law  
   (b) Cyber safety  
   (c) Cyber ethics  
   (d) Cyber security

   answer: c — Cyber ethics  
   explanation:

   - **Cyber ethics:** the study of moral principles and right conduct in digital media and online environments.
   - **Cyber security:** protecting systems, networks and data from cyber attacks, keeping them confidential, intact and available.
   - **Cyber safety:** safe and responsible use of technology, protecting users from dangers like cyberbullying, scams and identity theft.
   - **Cyber law:** the legal side of internet use, such as laws on online transactions, intellectual property and cybercrime.

3. **What are hackers called who find bugs and vulnerabilities (to fix them)?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: White hat hackers (ethical hackers)**

   White hat hackers find bugs and security holes with permission and report them so they can be fixed. Black hat hackers exploit vulnerabilities for harm or profit, and grey hat hackers fall in between.

## Web Security Vulnerabilities (1)

1. **Which tool could be used for detecting vulnerability through SQL injection?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) nmap  
   (b) metasploit  
   (c) bit defender  
   (d) UML

   answer: b — metasploit  
   explanation: **Metasploit** is a penetration-testing framework with several modules that exploit SQL injection vulnerabilities, so testers can check whether a target is open to this attack. Nmap is mainly a port and network scanner, Bitdefender is antivirus software, and UML is a modelling language for software design.
