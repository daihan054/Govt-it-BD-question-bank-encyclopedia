<!-- TOC START -->
**Table of Contents** — 8 subtopics · 106 questions

MCQ **practice questions** for **Computer Network Security**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Cryptography (40)](#cryptography-40)
- [Cyber Attacks & Threats (24)](#cyber-attacks--threats-24)
- [Security Principles (CIA Triad) (22)](#security-principles-cia-triad-22)
- [Security Devices & Firewalls (8)](#security-devices--firewalls-8)
- [Malware & Security Threats (7)](#malware--security-threats-7)
- [Security Protocols (3)](#security-protocols-3)
- [Web Security Vulnerabilities (1)](#web-security-vulnerabilities-1)
- [Cyber Ethics & Cyber Law (1)](#cyber-ethics--cyber-law-1)

<!-- TOC END -->

---

## Cryptography (40)

1. **The private key in public key encryption is used for** *[nipu bhai mcq 473]*  
   (a) Encryption  
   (b) Hashing  
   (c) Decryption  
   (d) Both (a) and (b)

   answer: c — Decryption  
   explanation: The encryption algorithm and public key are publicly announced. The decryption, algorithm and private key are kept secret.

2. **A sender is employing public key cryptography to send a secret message to a receiver. Which one of the following statements is TRUE?** *[nipu bhai mcq 473], [nipu bhai mcq 531]*  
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

4. **Data ______ is used to ensure confidentiality.** *[nipu bhai mcq 516]*  
   (a) Encryption  
   (b) Locking  
   (c) Deleting  
   (d) Backup

   answer: a — Encryption  
   explanation: Data encryption is the method of converting plain text to cipher-text and only authorised users can decrypt the message back to plain text. This preserves the confidentiality of data

5. **Which of the following represents the three standard categories of authentication factors?** *[nipu bhai mcq 518]*  
   (a) Something you know, something you have, something you are  
   (b) Username, Password, Email  
   (c) PIN, Smart Card, Security Guard  
   (d) Encryption, Hashing, Salting

   answer: a — Something you know, something you have, something you are  
   explanation: Something you know, something you have, something you are — Knowledge (password), Possession (token/phone), and Inherence (fingerprint/biometrics) constitute the 3 core factors.

6. **What is the primary function of adding a 'Salt' to a password before hashing it?** *[nipu bhai mcq 518]*  
   (a) To compress the password size  
   (b) To make identical passwords result in different hash outputs  
   (c) To decrypt the password faster  
   (d) To store passwords in plain text

   answer: b — To make identical passwords result in different hash outputs  
   explanation: To make identical passwords result in different hash outputs — Salting prevents attackers from using precomputed rainbow tables to reverse hashed passwords.

7. **In asymmetric encryption, if User A wants to send a confidential encrypted message to User B, which key should User A use to encrypt the message?** *[nipu bhai mcq 520]*  
   (a) User A's Private Key  
   (b) User A's Public Key  
   (c) User B's Public Key  
   (d) User B's Private Key

   answer: c — User B's Public Key  
   explanation: User B's Public Key — Messages are encrypted with the recipient's Public Key so that only the recipient (User B) can decrypt it using their Private Key.

8. **Which symmetric encryption standard is currently considered the most secure and widely adopted global benchmark?** *[nipu bhai mcq 520]*  
   (a) DES  
   (b) AES (Advanced Encryption Standard)  
   (c) RC4  
   (d) Caesar Cipher

   answer: b — AES (Advanced Encryption Standard)  
   explanation: AES (Advanced Encryption Standard) — AES (with 128, 192, or 256-bit keys) replaced DES and is the federal standard for securing sensitive data.

9. **A Caesar cipher is a:** *[nipu bhai mcq 521]*  
   (a) Transposition cipher  
   (b) Substitution cipher  
   (c) Hash function  
   (d) Public-key algorithm

   answer: b — Substitution cipher  
   explanation: Caesar shifts letters to substitute one symbol for another.

10. **In a transposition cipher, the main operation is to:** *[nipu bhai mcq 521]*  
   (a) Replace every letter  
   (b) Rearrange symbols  
   (c) Hash the message  
   (d) Generate a public key

   answer: b — Rearrange symbols  
   explanation: Transposition changes the positions of symbols.

11. **Symmetric cryptography uses:** *[nipu bhai mcq 521]*  
   (a) One shared secret key  
   (b) No key  
   (c) Only a public key  
   (d) Three unrelated keys

   answer: a — One shared secret key  
   explanation: Symmetric encryption uses the same shared secret key.

12. **Which is a symmetric block cipher?** *[nipu bhai mcq 521]*  
   (a) RSA  
   (b) AES  
   (c) DSA  
   (d) SHA-3

   answer: b — AES  
   explanation: AES is a symmetric block cipher - the same key encrypts and decrypts, and it works on 128-bit blocks. RSA and DSA are asymmetric, and SHA-3 is a hash function.

13. **AES has a block size of:** *[nipu bhai mcq 521]*  
   (a) 64 bits  
   (b) 128 bits  
   (c) 192 bits  
   (d) 256 bits

   answer: b — 128 bits  
   explanation: The presentation specifies a 128-bit AES block size.

14. **Which is NOT an AES key size?** *[nipu bhai mcq 521]*  
   (a) 128 bits  
   (b) 192 bits  
   (c) 256 bits  
   (d) 512 bits

   answer: d — 512 bits  
   explanation: The specified AES key sizes are 128, 192 and 256 bits.

15. **Asymmetric cryptography uses:** *[nipu bhai mcq 521]*  
   (a) One secret key  
   (b) Public and private keys  
   (c) Only a password  
   (d) No keys

   answer: b — Public and private keys  
   explanation: Public-key cryptography uses a related public/private key pair.

16. **RSA is an example of:** *[nipu bhai mcq 521]*  
   (a) Symmetric encryption  
   (b) Asymmetric cryptography  
   (c) Stream cipher only  
   (d) Hash function

   answer: b — Asymmetric cryptography  
   explanation: RSA is a public-key/asymmetric algorithm.

17. **Which key should normally be kept secret in public-key cryptography?** *[nipu bhai mcq 521]*  
   (a) Public key  
   (b) Private key  
   (c) Session label  
   (d) Hash value

   answer: b — Private key  
   explanation: The private key is kept secret by its owner.

18. **A cryptographic hash function produces:** *[nipu bhai mcq 521]*  
   (a) A fixed-size digest  
   (b) A public/private pair  
   (c) A router address  
   (d) A compressed executable

   answer: a — A fixed-size digest  
   explanation: Hash functions produce fixed-size hash values/digests.

19. **Digital signature is a.** *[nipu bhai mcq 525]*  
   (a) Digital id, send as an attachment to a web page/e-mail/message  
   (b) Is used for verifying the attachments send using web  
   (c) Both a and b  
   (d) None of these

   answer: c — Both a and b  
   explanation: Digital signature is a Digital id, send as an attachment to a web page/e-mail/message and it is used for verifying the attachments send using web. A digital signature is a mathematical technique used to validate the authenticity and integrity of a message, software or digital document.

20. **How many algorithms digital signature consists of?** *[nipu bhai mcq 525]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  
   explanation: A digital signature consists of three algorithms: Key generation algorithm, Signing algorithm and Signature verifying algorithm.

21. **Which of the following is not a type of digital signature?** *[nipu bhai mcq 525]*  
   (a) Approval Signatures  
   (b) Non-Certified Signatures  
   (c) Visible Digital Signature  
   (d) Invisible Digital Signature

   answer: b — Non-Certified Signatures  
   explanation: Non-Certified Signatures is not a type of digital signature.

22. **Which mode of operation for a block cipher has the characteristic that each possible block of plaintext has a defined corresponding cipher text value and vice versa?** *[nipu bhai mcq 527]*  
   (a) Foot printing  
   (b) Hash function  
   (c) Watermark  
   (d) Electronic code book

   answer: d — Electronic code book  
   explanation: ECB mode encrypts each block of plaintext independently using the same key. Identical plaintext blocks produce identical cipher text blocks. Other options (foot printing, hash function, watermark) are unrelated to block cipher modes.

23. **What is the name of the issuer of public key infrastructure certificates?** *[nipu bhai mcq 527]*  
   (a) Man in the middle  
   (b) Certificate authority  
   (c) Resource Access Control Facility  
   (d) Script kiddie

   answer: b — Certificate authority  
   explanation: CAs are trusted entities that issue digital certificates, verifying ownership of public keys. Other options (man in the middle, RACF, script kiddie) are unrelated.

24. **Which of the following was not a final contender in NIST's assessment of Data Encryption Standard, or DES, replacements?** *[nipu bhai mcq 528]*  
   (a) MARS  
   (b) RC6  
   (c) Rijndael  
   (d) Blowfish

   answer: d — Blowfish  
   explanation: NIST considered MARS, RC6, and Rijndael for the AES competition. Blowfish was not submitted as a finalist.

25. **Which encryption algorithm supplanted DES?** *[nipu bhai mcq 528]*  
   (a) Rijndael  
   (b) Kerberos  
   (c) Blowfish  
   (d) IPsec

   answer: a — Rijndael  
   explanation: Rijndael was selected as the Advanced Encryption Standard (AES) to replace DES due to stronger security and efficiency. Other options (Kerberos, Blowfish, IPsec are different security tools or protocols.

26. **What is the Diffie-Hellman key exchange vulnerable to?** *[nipu bhai mcq 528]*  
   (a) Snooping  
   (b) Man-in-the-middle attacks  
   (c) ROBOT attacks  
   (d) Phishing attacks

   answer: b — Man-in-the-middle attacks  
   explanation: Diffie-Hellman allows secure key exchange but without authentication, it can be intercepted by an attacker performing a man-in-the-middle attack.

27. **What is a widely used privacy-ensuring program by individuals and corporations?** *[nipu bhai mcq 528]*  
   (a) Digital Signature Standard  
   (b) Online Certificate Status Protocol  
   (c) Secure HTTP  
   (d) Pretty Good Privacy

   answer: d — Pretty Good Privacy  
   explanation: PGP provides encryption and digital signatures for secure email and file protection. Other options (DSS, OCSP, HTTPS) are protocols or standards but not standalone privacy programs.

28. **Until when will 2,048-bit RSA keys be sufficient?** *[nipu bhai mcq 528]*  
   (a) 2025  
   (b) 2030  
   (c) 2040  
   (d) Forever

   answer: b — 2030  
   explanation: Current guidance treats 2,048-bit RSA keys as adequate until about 2030, after which longer keys or elliptic curve keys are advised.

29. **What is the name of the encryption/decryption key known only to the party or parties that exchange secret messages?** *[nipu bhai mcq 528]*  
   (a) E-signature  
   (b) Digital certificate  
   (c) Private key  
   (d) Security token

   answer: c — Private key  
   explanation: The key known only to the parties exchanging secret messages is the private key. A digital certificate and an e-signature are public artefacts, and a security token is hardware.

30. **How long would a 10-bit message be after being encrypted by a stream cipher?** *[nipu bhai mcq 528]*  
   (a) 2 bits  
   (b) 5 bits  
   (c) 10 bits  
   (d) 20 bits

   answer: c — 10 bits  
   explanation: A stream cipher XORs the message with a keystream bit by bit, so the ciphertext is exactly as long as the plaintext: a 10-bit message stays 10 bits.

31. **Which of the following are possible security violations-** *[nipu bhai mcq 528]*  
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

32. **Suppose that everyone in a group of N people wants to communicate secretly with the N-1 others using a symmetric key cryptographic system. The communication between any two persons should not be decode able by the others in the group. The number of keys required in the system as a whole to satisfy the confidentiality requirement is** *[nipu bhai mcq 529]*  
   (a) 2N  
   (b) N(N-1)  
   (c) N(N-1)/2  
   (d) (N-1)^2

   answer: c — N(N-1)/2  
   explanation: For symmetric key communication between every pair of users, the total keys required is: Total keys= N(N−1)/2 Example: For 4 users, keys = 4×3/2 = 6.

33. **Which one of the following is not an application hash function?** *[nipu bhai mcq 530]*  
   (a) One-way password file  
   (b) Key wrapping  
   (c) Virus Detection  
   (d) Intrusion detection

   answer: b — Key wrapping  
   explanation: Key wrapping is an encryption task, not an application of a hash function. One-way password files, virus detection and intrusion detection all use hashes to fingerprint data.

34. **Public key encryption/decryption is not preferred because** *[nipu bhai mcq 530]*  
   (a) it is slow  
   (b) it is hardware/software intensive  
   (c) it has a high computational load  
   (d) all of the mentioned

   answer: d — all of the mentioned  
   explanation: Public key encryption is avoided for bulk data on all three counts: it is slow, it leans heavily on hardware and software, and its computational load is high. That is why it is used to exchange a symmetric key instead.

35. **Which of the following public key distribution systems is most secure?** *[nipu bhai mcq 530]*  
   (a) Public-Key Certificates  
   (b) Public announcements  
   (c) Publicly available directories  
   (d) Public-Key authority

   answer: a — Public-Key Certificates  
   explanation: Public-key certificates are the most secure form of distribution: a trusted certificate authority signs the binding of name to key, so anyone can verify it offline without trusting the channel.

36. **Symmetric encryption is also known as** *[nipu bhai mcq 531]*  
   (a) Public key encryption  
   (b) Asymmetric encryption  
   (c) Conventional encryption  
   (d) Hybrid encryption

   answer: c — Conventional encryption  
   explanation: Symmetric encryption uses the same key for encryption and decryption. Also called conventional encryption.

37. **Which cryptographic method is commonly used to ensure data integrity?** *[nipu bhai mcq 532]*  
   (a) Symmetric encryption  
   (b) Public key encryption  
   (c) Hashing  
   (d) Steganography

   answer: c — Hashing  
   explanation: Hash functions create a unique digest of the data. Any alteration changes the digest, helping verify integrity.

38. **A firewall primarily protects a system by:** *[nipu bhai mcq 532]*  
   (a) Encrypting data stored on the hard drive  
   (b) Filtering incoming and outgoing network traffic  
   (c) Scanning emails for phishing content  
   (d) Detecting hardware malfunctions

   answer: b — Filtering incoming and outgoing network traffic  
   explanation: Firewalls monitor and control network traffic based on security rules. They do not encrypt storage, scan emails, or detect hardware malfunctions.

39. **Which of the following is not a cybercrime?** *[nipu bhai mcq 533]*  
   (a) Denial of Service  
   (b) Man in the Middle  
   (c) Malware  
   (d) AES

   answer: d — AES  
   explanation: Denial of Service, Man in the Middle, and Malware exploit the system causing a threat to security, hence they are considered as cybercrime. AES (Advanced Encryption Standard provides security by encrypting the data.

40. **A hash table of length 10 uses open addressing with hash function h(k)=k mod 10, and linear probing. After inserting 6 values into an empty hash table, the table is as shown below.** *[nipu bhai mcq 733]*  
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

## Cyber Attacks & Threats (24)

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

5. **An attacker sends an email that appears to be from a victim's bank and asks the victim to click a link and verify account credentials. This attack is best classified as:** *[nipu bhai mcq 512]*  
   (a) Brute-force attack  
   (b) Phishing  
   (c) DNS spoofing  
   (d) DoS attack

   answer: b — Phishing  
   explanation: A mail that pretends to come from your bank and pushes you to click a link and type your credentials is phishing - it attacks the person, not the software. Brute force guesses passwords, DNS spoofing poisons name resolution and DoS floods a service.

6. **Consider the following statements about phishing:** *[nipu bhai mcq 512]*  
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

7. **Which of the following is not an example of physical data leakage?** *[nipu bhai mcq 513]*  
   (a) Phishing  
   (b) Dumpster diving  
   (c) Shoulder surfing  
   (d) Printers and photocopiers

   answer: a — Phishing  
   explanation: Phishing arrives electronically, so it is not physical data leakage. Dumpster diving, shoulder surfing and documents left on printers and photocopiers are all physical ways data escapes.

8. **Which of the following best distinguishes DDoS from a conventional DoS attack?** *[nipu bhai mcq 514]*  
   (a) DDoS always targets databases  
   (b) DDoS uses multiple distributed sources  
   (c) DDoS only uses malware  
   (d) DDoS cannot target web servers

   answer: b — DDoS uses multiple distributed sources  
   explanation: DDoS differs from plain DoS by coming from many distributed sources at once, usually a botnet of compromised machines, which makes it far harder to block by address.

9. **From the options below, which of them is not a vulnerability to information security?** *[nipu bhai mcq 516]*  
   (a) flood  
   (b) without deleting data, disposal of storage media  
   (c) unchanged default password  
   (d) latest patches and updates not done

   answer: a — flood  
   explanation: Flood comes under natural disaster which is a threat to any information and not acts as a vulnerability to any system.

10. **Compromising confidential information comes under ______** *[nipu bhai mcq 517]*  
   (a) Bug  
   (b) Threat  
   (c) Vulnerability  
   (d) Attack

   answer: b — Threat  
   explanation: Threats are anything that may cause damage or harm to a computer system, individual or any information. Compromising of confidential information means extracting out sensitive data from a system by illegal manner.

11. **Lack of access control policy is a ______** *[nipu bhai mcq 517]*  
   (a) Bug  
   (b) Threat  
   (c) Vulnerability  
   (d) Attack

   answer: c — Vulnerability  
   explanation: Access control policies are incorporated to a security system for restricting of unauthorised access to any logical or physical system. Every security compliance program must need this as a fundamental component. Those systems which lack this feature is vulnerable.

12. **What is Cyber Security?** *[nipu bhai mcq 527]*  
   (a) Cyber Security provides security against malware  
   (b) Cyber Security provides security against cyber-terrorists  
   (c) Cyber Security protects a system from cyber attacks  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Cyber Security is the practice of protecting computers, networks, programs, and data from unauthorized access, attacks, or damage. It includes protection against: - Malware (viruses, worms, ransomware) - Cyber-terrorists or hackers attempting to breach systems - Other cyber attacks like phishing, DDoS, and data theft

13. **What are the features of cyber security?** *[nipu bhai mcq 527]*  
   (a) Compliance  
   (b) Defense against internal threats  
   (c) Threat Prevention  
   (d) All of the above

   answer: d — All of the above  
   explanation: The features are as follows: - Compliance: Creating a program that meets the requirements and rules of the users. - Defense against internal threats: Should provide security against internal exploitation. - Threat Prevention: Should be capable of detecting the threat and preventing them.

14. **Which of the following is an example of network layer vulnerability?** *[nipu bhai mcq 527]*  
   (a) MAC Address Spoofing  
   (b) Physical Theft of Data  
   (c) Route spoofing  
   (d) Weak or non-existent authentication

   answer: c — Route spoofing  
   explanation: Route spoofing is an example of network layer vulnerability. Other examples of network layer vulnerabilities are IP Address Spoofing and Identity & Resource ID Vulnerability.

15. **Which of the following best describes a zero-day vulnerability?** *[nipu bhai mcq 531]*  
   (a) A weakness in a system that has been patched immediately  
   (b) A security flaw exploited before the vendor is aware of it  
   (c) A virus that spreads within 24 hours  
   (d) A malware that deletes system files at midnight

   answer: b — A security flaw exploited before the vendor is aware of it  
   explanation: Zero-day vulnerabilities are security flaws unknown to the software vendor and can be exploited immediately by attackers.

16. **Which of the following is not an example of DNS hijacking?** *[nipu bhai mcq 532]*  
   (a) ISP DNS hijacking  
   (b) DNS hijacking for phishing  
   (c) DNS hijacking for pharming  
   (d) HTTP-based DNS hacking

   answer: d — HTTP-based DNS hacking  
   explanation: DNS hijacking is a form of nasty online attack in which a user gets redirects queries to a DNS because of override of system's TCP/IP settings. ISP DNS hijacking, DNS hijacking for phishing, DNS hijacking for pharming are some of the examples of DNS hijacking attack.

17. **Which of the following acts violates cyber security?** *[nipu bhai mcq 532]*  
   (a) Exploit  
   (b) Attack  
   (c) Threat  
   (d) Vulnerability

   answer: b — Attack  
   explanation: A threat is a possible danger that might lead to a security breach and cause harm to the system or network. Vulnerability is a word that refers to a flaw in a network or system that might be exploited by an attacker. Exploiting a security flaw might result in unexpected and unwanted effects. A cyber-attack is an attempt by attackers to alter, delete, steal or expose any specific data by gaining unauthorized access.

18. **Which of the following actions compromise cyber security?** *[nipu bhai mcq 532]*  
   (a) Vulnerability  
   (b) Attack  
   (c) Threat  
   (d) Exploit

   answer: c — Threat  
   explanation: A threat is defined as a potential hazard that might result in a breach of security and cause harm to the system or network. Vulnerability is a term that refers to a weakness in a network or system that an attacker may exploit. Exploiting a weakness in security might have unintended and undesirable consequences.

19. **Which of the following is not a type of peer-to-peer cyber-crime?** *[nipu bhai mcq 532]*  
   (a) MiTM  
   (b) Injecting Trojans to a target victim  
   (c) Credit card details leak in the deep web  
   (d) Phishing

   answer: c — Credit card details leak in the deep web  
   explanation: Peer-to-peer includes phishing, as well as the distribution of Trojans and worms to individuals. The leakage of a huge number of people's credit card data on the deep web, on the other hand, is classified as a computer-as-weapon cyber-crime.

20. **A cyber-criminal or penetration tester uses the additional data that stores certain special instructions in the memory for activities to break the system in which of the following attacks?** *[nipu bhai mcq 532]*  
   (a) Clickjacking  
   (b) Buffer-overflow  
   (c) Phishing  
   (d) MiTM

   answer: b — Buffer-overflow  
   explanation: The excess data that contains certain specific instructions in the memory for actions are projected by a cyber-criminal or penetration tester to break the system in a buffer-overflow attack.

21. **Which of the following is defined as an attempt to harm damage or cause threat to a system or network?** *[nipu bhai mcq 533]*  
   (a) Digital crime  
   (b) Threats  
   (c) System hijacking  
   (d) Cyber Attack

   answer: d — Cyber Attack  
   explanation: Extortion, identity theft, email hacking, digital surveillance, stealing hardware, mobile hacking, and physical security breaches are all examples of cyber assaults or activities.

22. **Which of the following is a type of cyber security?** *[nipu bhai mcq 533]*  
   (a) Cloud Security  
   (b) Network Security  
   (c) Application Security  
   (d) All of the above

   answer: d — All of the above  
   explanation: Since technology is improving, the threat and attacks against the technology are also increasing. Hence, to provide security, it is divided into the following types: Cloud Security: Provides security for the data stored on the cloud. Network Security: Protects the internal network from threats. Application Security: Protects data stored in the application software.

23. **Before performing any penetration test, through legal procedure, which key points listed below is not mandatory?** *[nipu bhai mcq 533]*  
   (a) Know the nature of the organization  
   (b) Characteristics of work done in the firm  
   (c) System and network  
   (d) Type of broadband company used by the firm

   answer: d — Type of broadband company used by the firm  
   explanation: Before performing any penetration test, through the legal procedure the key points that the penetration tester must keep in mind are – i) Know the nature of the organization ii) what type of work the organization do and iii) the system and networks used in various departments and their confidential data that are sent and received over the network.

24. **Which of them is not an example of physical data leakage?** *[nipu bhai mcq 534]*  
   (a) dumpster diving  
   (b) shoulder surfing  
   (c) printers and photocopier  
   (d) phishing

   answer: d — phishing  
   explanation: Physical data leakage can be done intentionally by criminal-minded people who can fetch data from dumpster diving, shoulder surfing, data mentioned in printed papers or taken out of photocopiers.

## Security Principles (CIA Triad) (22)

1. **Installing an Uninterruptible Power Supply (UPS) in a bank server room primarily protects which security objective?** *[nipu bhai mcq 507]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) Authentication

   answer: c — Availability  
   explanation: UPS power backups ensure continuous system uptime during electrical outages, maintaining system Availability.

2. **In general how many key elements constitute the entire security structure?** *[nipu bhai mcq 513]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: The 4 key elements that constitute the security are: confidentiality, integrity, authenticity & availability. Authenticity is not considered as one of the key elements in some other security models, but the popular CIA Triad eliminates this as authenticity at times comes under confidentiality & availability.

3. **This is the model designed for guiding the policies of Information security within a company, firm or organization. What is "this" referred to here?** *[nipu bhai mcq 514]*  
   (a) Confidentiality  
   (b) Non-repudiation  
   (c) CIA Triad  
   (d) Authenticity

   answer: c — CIA Triad  
   explanation: Various security models were being developed till date. This is by far the most popular and widely used model which focuses on the information's confidentiality, integrity as well as availability and how these key elements can be preserved for a better security in any organization.

4. **When you use the word ______ it means you are protecting your data from getting disclosed.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authentication  
   (d) Availability

   answer: a — Confidentiality  
   explanation: Confidentiality is what every individual prefer in terms of physical privacy as well as digital privacy. This term means our information needs to be protected from getting disclose to unauthorised parties, for which we use different security mechanisms like password protection, biometric security, OTPs (One Time Passwords) etc.

5. **______ means the protection of data from modification by unauthorised users.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authentication  
   (d) Non-repudiation

   answer: b — Integrity  
   explanation: Integrity means data cannot be changed by anyone without authority, so what the receiver gets is what the sender sent. Confidentiality hides data, authentication proves identity and non-repudiation stops a sender denying what they sent.

6. **______ of information means, only authorised users are capable of accessing the information.** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Non-repudiation  
   (d) Availability

   answer: a — Confidentiality  
   explanation: Information seems useful only when right people (authorised users) access it after going through proper authenticity check. The key element availability ensures that only authorised users are able to access the information.

7. **Why these 4 elements (confidentiality, integrity, authenticity & availability) are considered fundamental?** *[nipu bhai mcq 515]*  
   (a) They help understanding hacking better  
   (b) They are key elements to a security breach  
   (c) They help understands security and its components better  
   (d) They help to understand the cyber-crime better

   answer: c — They help understands security and its components better  
   explanation: The four elements of security specifically confidentiality, integrity, authenticity & availability helps in better understanding the pillars of security and its different components.

8. **This helps in identifying the origin of information and authentic user. This referred to here as ______** *[nipu bhai mcq 515]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Authenticity  
   (d) Availability

   answer: c — Authenticity  
   explanation: The key element, authenticity helps in assuring the fact that the information is from the original source.

9. **Which of these is not a proper method of maintaining confidentiality?** *[nipu bhai mcq 516]*  
   (a) Biometric verification  
   (b) ID and password based verification  
   (c) 2-factor authentication  
   (d) switching off the phone

   answer: d — switching off the phone  
   explanation: Switching off the phone in the fear of preserving the confidentiality of data is not a proper solution for data confidentiality. Fingerprint detection, face recognition, password-based authentication, two-step verifications are some of these.

10. **Data integrity gets compromised when ______ and ______ are taken control off.** *[nipu bhai mcq 516]*  
   (a) Access control, file deletion  
   (b) Network, file permission  
   (c) Access control, file permission  
   (d) Network, system

   answer: c — Access control, file permission  
   explanation: The two key ingredients that need to be kept safe are: access control & file permission in order to preserve data integrity.

11. **One common way to maintain data availability is ______** *[nipu bhai mcq 516]*  
   (a) Data clustering  
   (b) Data backup  
   (c) Data recovery  
   (d) Data Altering

   answer: b — Data backup  
   explanation: For preventing from data-loss, or damage data backup can be done and stored in a different geographical location so that it can sustain its data from natural disasters & unpredictable events.

12. **Which objective ensures that unauthorized users cannot read information?** *[nipu bhai mcq 520]*  
   (a) Integrity  
   (b) Confidentiality  
   (c) Availability  
   (d) Routing

   answer: b — Confidentiality  
   explanation: Confidentiality protects information from unauthorized disclosure.

13. **Which objective concerns detecting unauthorized modification?** *[nipu bhai mcq 521]*  
   (a) Integrity  
   (b) Confidentiality  
   (c) Non-repudiation  
   (d) Compression

   answer: a — Integrity  
   explanation: Integrity concerns unauthorized modification of data.

14. **A digital signature is a mathematical technique which validates?** *[nipu bhai mcq 525]*  
   (a) authenticity  
   (b) integrity  
   (c) Non-repudiation  
   (d) All of the above

   answer: d — All of the above  
   explanation: A digital signature is a mathematical technique which validates the authenticity, non-repudiation and integrity of a message, software or digital documents.

15. **Which of the following is an objective of network security?** *[nipu bhai mcq 527]*  
   (a) Confidentiality  
   (b) Integrity  
   (c) Availability  
   (d) All of the above

   answer: d — All of the above  
   explanation: The objectives of network security are Confidentiality, Integrity, and Availability. - Confidentiality: The function of confidentiality is to keep sensitive company information safe from unwanted access. The confidentiality component of network security ensures that data is only accessible to those who are authorized to see it. - Integrity: This goal entails ensuring and preserving data accuracy and consistency. The purpose of integrity is to ensure that data is accurate and not tampered with by unauthorized individuals. - Availability: The purpose of availability in Network Security is to ensure that data, network resources, and services are always available to legitimate users, whenever they need them.

16. **To check integrity of a message, or document, receiver creates the-** *[nipu bhai mcq 531]*  
   (a) Hash table  
   (b) Hash tag  
   (c) Hypertext  
   (d) Fingerprint

   answer: b — Hash tag  
   explanation: A hash function generates a unique fixed-size value (hash or digest) from the message. The receiver computes this hash to verify message integrity; if the hash matches the sender's hash, the message is intact.

17. **Encryption and decryption provide secrecy, or confidentiality, but not** *[nipu bhai mcq 531]*  
   (a) Authentication  
   (b) Integrity  
   (c) Privacy  
   (d) All of the above

   answer: b — Integrity  
   explanation: Encryption ensures only authorized parties can read the message (confidentiality). Integrity ensures the message has not been altered, which requires hashing or MAC.

18. **Digest created by a hash function is normally called a** *[nipu bhai mcq 531]*  
   (a) Modification detection code (MDC)  
   (b) Modify authentication connection  
   (c) Message authentication control  
   (d) Message authentication cipher

   answer: a — Modification detection code (MDC)  
   explanation: MDC or message digest is a small fixed-size value that represents the original message. It is used to detect modifications.

19. **When data must arrive at receiver exactly as they were sent, its called** *[nipu bhai mcq 531]*  
   (a) Message Confidentiality  
   (b) Message Integrity  
   (c) Message Splashing  
   (d) Message Sending

   answer: b — Message Integrity  
   explanation: Integrity ensures that the data has not been altered during transmission.

20. **In cyber security, the principle of least privilege means:** *[nipu bhai mcq 532]*  
   (a) Giving every user access to all system resources  
   (b) Providing users with only the minimum access needed to perform their tasks  
   (c) Allowing system administrators unlimited access by default  
   (d) Denying access to all external users

   answer: b — Providing users with only the minimum access needed to perform their tasks  
   explanation: Limits access rights to reduce risk of misuse or attack. Users can only access resources required for their role.

21. **Many social media sites and services provide ______ for legitimate account verification.** *[nipu bhai mcq 533]*  
   (a) Retina scanning  
   (b) Fingerprint scanning  
   (c) CAPTCHA  
   (d) 2-step verification

   answer: d — 2-step verification  
   explanation: With 2-Step Verification (which is also known as 2-factor authentication), users can add an extra layer of security to your account. After login, it asks for your existing phone number to send an OTP for layer-2 verification.

22. **The recognition system in AI is of how many types?** *[nipu bhai mcq 691]*  
   (a) 3  
   (b) 1  
   (c) 5  
   (d) 4

   answer: a — 3  
   explanation: The three recognition systems in AI include content-based image retrieval, biometric identification, and handwriting recognition.

## Security Devices & Firewalls (8)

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

4. **______ is the kind of firewall is connected between the device and the network connecting to internet.** *[nipu bhai mcq 517]*  
   (a) Hardware Firewall  
   (b) Software Firewall  
   (c) Stateful Inspection Firewall  
   (d) Microsoft Firewall

   answer: a — Hardware Firewall  
   explanation: Hardware firewalls are those firewalls that need to be connected as additional hardware between the device through which the internet is coming to the system and the network used for connecting to the internet.

5. **Firewall examines each ______ that are entering or leaving the internal network.** *[nipu bhai mcq 523]*  
   (a) emails users  
   (b) updates  
   (c) connections  
   (d) data packets

   answer: d — data packets  
   explanation: Firewalls examines each data packets that are entering or leaving the internal network which ultimately prevents unauthorized access.

6. **A firewall protects which of the following attacks?** *[nipu bhai mcq 523]*  
   (a) Phishing  
   (b) Dumpster diving  
   (c) Denial of Service (DoS)  
   (d) Shoulder surfing

   answer: c — Denial of Service (DoS)  
   explanation: Firewalls are used to protect the computer network and restricts illicit traffic. Denial of Service (DoS) attack is one such automated attack which a firewall with proper settings and the updated version can help mitigate/block some DoS traffic.

7. **Which of the following is not an advantage of cyber security?** *[nipu bhai mcq 527]*  
   (a) Makes the system slower  
   (b) Minimizes computer freezing and crashes  
   (c) Gives privacy to users  
   (d) Protects system against viruses

   answer: a — Makes the system slower  
   explanation: The advantages are minimization of computer freezing and crashes, user privacy, and protection against viruses, worms, etc. Disadvantages include the system becoming slow, configuring firewalls correctly can be difficult, need to update the new software in order to keep security up to date.

8. **Which of the following is the hacking approach where cyber-criminals design fake websites or pages for tricking or gaining additional traffic?** *[nipu bhai mcq 532]*  
   (a) Pharming  
   (b) Website-Duplication  
   (c) Mimicking  
   (d) Spamming

   answer: a — Pharming  
   explanation: Pharming is a strategy and approach used by cybercriminals to create phony web pages and sites in order to mislead users into giving over personal information such as login IDs and passwords.

## Malware & Security Threats (7)

1. **The full form of Malware is ________** *[nipu bhai mcq 506], [nipu bhai mcq 525]*  
   (a) Malfunctioned Software  
   (b) Multipurpose Software  
   (c) Malicious Software  
   (d) Malfunctioning of Security

   answer: c — Malicious Software  
   explanation: Different types of harmful software and programs that can pose threats to a system, network or anything related to cyberspace are termed as Malware. Examples of some common malware are Virus, Trojans, Ransomware, spyware, worms, rootkits etc.

2. **Which of the following is an anti-virus program?** *[nipu bhai mcq 510]*  
   (a) Norton  
   (b) K7  
   (c) Quick Heal  
   (d) All of these

   answer: d — All of these  
   explanation: Norton, K7 and Quick Heal are all antivirus products, so every option listed is one.

3. **All of the following are examples of real security and privacy threats except:** *[nipu bhai mcq 510]*  
   (a) Hackers  
   (b) Virus  
   (c) Spam  
   (d) Worm

   answer: c — Spam  
   explanation: Spam is unwanted bulk mail - a nuisance rather than a genuine security and privacy threat on its own. Hackers, viruses and worms all actively attack a system.

4. **Firewall is a type of ______** *[nipu bhai mcq 510]*  
   (a) Virus  
   (b) Security Threat  
   (c) Worm  
   (d) None of these

   answer: d — None of these  
   explanation: Firewall is a network security system that monitors and controls incoming and outgoing network traffic based on predetermined security rules.

5. **These are a collective term for malicious spying programs used for secretly monitoring someone's activity and actions over a digital medium.** *[nipu bhai mcq 513]*  
   (a) Malware  
   (b) Remote Access Trojans  
   (c) Keyloggers  
   (d) Spyware

   answer: d — Spyware  
   explanation: Spyware is professional malicious spying software that is hard to detect by anti-malware or antivirus programs because they are programmed in such a skillful way. These types of software keep on collecting personal information, surfing habits, surfing history as well as credit card details.

6. **Which of the following is not an example of a computer as weapon cyber-crime?** *[nipu bhai mcq 533]*  
   (a) Credit card fraudulent  
   (b) Spying someone using keylogger  
   (c) IPR Violation  
   (d) Pornography

   answer: b — Spying someone using keylogger  
   explanation: DDoS (Distributed Denial of Service), IPR violation, pornography are mass attacks done using a computer. Spying someone using keylogger is an example of peer-to-peer attack.

7. **A computer is running very slowly. The most likely cause is:** *[nipu bhai mcq 588]*  
   (a) Too many browser tabs open  
   (b) Insufficient RAM  
   (c) Outdated graphics drivers  
   (d) A disconnected printer

   answer: b — Insufficient RAM  
   explanation: Reason behind the slowness of computer: - ✓ Insufficient RAM - ✓ Too Many Programs Running at Startup - ✓ Fragmented or Full Hard Drive - ✓ Malware or Viruses - ✓ Outdated or Corrupted Drivers - ✓ Excessive Browser Tabs or Extensions - ✓ Background Processes - ✓ Hard Drive Type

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

## Web Security Vulnerabilities (1)

1. **XSS is abbreviated as ______** *[nipu bhai mcq 510]*  
   (a) Extreme Secure Scripting  
   (b) Cross Site Security  
   (c) X Site Scripting  
   (d) Cross Site Scripting

   answer: d — Cross Site Scripting  
   explanation: Cross Site Scripting is another popular web application attack type that can hamper the reputation of any site.

## Cyber Ethics & Cyber Law (1)

1. **They are nefarious hackers, and their main motive is to gain financial profit by doing cyber crimes. Who are "they" referred to here?** *[nipu bhai mcq 533]*  
   (a) White Hat Hackers  
   (b) Black Hat Hackers  
   (c) Hacktivists  
   (d) Gray Hat Hackers

   answer: b — Black Hat Hackers  
   explanation: Black Hat hackers, often known as "crackers," are a sort of cyber crime that gain illegal access to a user's account or system in order to steal confidential data or introduce malware into the system for personal gain or to harm the company.
