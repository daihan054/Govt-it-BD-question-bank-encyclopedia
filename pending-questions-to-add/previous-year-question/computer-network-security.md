<!-- TOC START -->
**Table of Contents** — 6 subtopics · 21 questions

MCQ **previous-year questions** for **Computer Network Security**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Malware & Security Threats (7)](#malware--security-threats-7)
- [Cryptography (6)](#cryptography-6)
- [Security Principles (CIA Triad) (4)](#security-principles-cia-triad-4)
- [Security Protocols (2)](#security-protocols-2)
- [Cyber Ethics & Cyber Law (1)](#cyber-ethics--cyber-law-1)
- [Security Devices & Firewalls (1)](#security-devices--firewalls-1)

<!-- TOC END -->

---

## Malware & Security Threats (7)


1. **Which of the following is not a malware?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 509]*  
   (a) Virus  
   (b) Worm  
   (c) Bug  
   (d) Trojan

   answer: c — Bug  
   explanation: A bug is an accidental programming mistake, not software written to do harm, so it is not malware. A virus, a worm and a trojan are all written deliberately to damage or steal.

2. **Elaboration of VIRUS is ------------** *[Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 nipu bhai mcq 510]*  
   (a) Versatile Information Research Under Seize  
   (b) Vital Information Resource Under Seize.  
   (c) Volume of information Resource under Seize  
   (d) Video Information Resource Under Seize

   answer: b — Vital Information Resource Under Seize.  
   explanation: VIRUS is read as Vital Information Resources Under Seize - a backronym that describes what a virus does to the data it reaches.

3. **------- a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 523]*  
   (a) Spyware  
   (b) Ransomware  
   (c) Cross-site Scripting  
   (d) Backdoor

   answer: d — Backdoor  
   explanation: A backdoor is software, or a configuration of existing software, left behind so the attacker can get back into the compromised system remotely at will. Spyware watches, ransomware encrypts and XSS attacks a web page's visitors.

4. **Which of the following is not a malware?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 525]*  
   (a) Virus  
   (b) Worm  
   (c) Bug  
   (d) Trojan

   answer: c — Bug  
   explanation: A bug is an unintended programming error, not code written to cause harm, so it is not malware. A virus, a worm and a trojan all are.

5. **Elaboration of VIRUS is ------------** *[Sonali Bank Ltd. Senior Officer (IT/ICT) 2013 nipu bhai mcq 525]*  
   (a) Versatile Information Research Under Seize  
   (b) Vital Information Resources Under Seize.  
   (c) Volume of information Resource under Seize  
   (d) Video Information Resource Under Seize

   answer: b — Vital Information Resources Under Seize.  
   explanation: VIRUS is expanded as Vital Information Resources Under Seize.

6. **------- a means of regaining access to a compromised system by installing software or configuring existing software to enable remote access under attacker-defined conditions.** *[Combined Bank Assistant Programmer 2020 nipu bhai mcq 525]*  
   (a) Spyware  
   (b) Ransomware  
   (c) Cross-site Scripting  
   (d) Backdoor

   answer: d — Backdoor  
   explanation: A backdoor gives the attacker a way back into a compromised system, by planting new software or by reconfiguring what is already there to allow remote access.

7. **Which of the following is the best practice before installing new software on a bank computer?** *[Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Disable the firewall permanently.  
   (b) Verify that the software is from a trusted source.  
   (c) Turn off the antivirus permanently.  
   (d) Remove all existing software.

   answer: b — Verify that the software is from a trusted source.  
   explanation: Before installing anything on a bank computer, confirm it comes from a trusted, verified source - that is what keeps trojaned installers out. Disabling the firewall or antivirus only widens the hole.

## Cryptography (6)



1. **Which one of the following is false for cryptography?** *[Senior Officer (IT) 2021 nipu bhai mcq 478]*  
   (a) Asymmetric key system uses only the private key  
   (b) An asymmetric key system makes use of both the public key and the private key  
   (c) An Asymmetric key system is used as a Public Key Infrastructure or PKI for short  
   (d) None of the above statements is false

   answer: a — Asymmetric key system uses only the private key  
   explanation: An asymmetric system always works with a key pair: the public key encrypts and the private key decrypts (or the reverse for signatures). Saying it uses only the private key is therefore false.

2. **What is the primary function of Network Address Translation (NAT)?** *[Officer (IT) 2026 nipu bhai mcq 480]*  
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

5. **Which cryptographic algorithm is asymmetric?** *[49th Special BCS nipu bhai mcq 526]*  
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

## Security Principles (CIA Triad) (4)


1. **What is Two-Factor Authentication?** *[Senior Officer (IT) 2026 nipu bhai mcq 517]*  
   (a) A security process that requires two different methods of verification  
   (b) A method of creating two user accounts  
   (c) A technique used to store two copies of data  
   (d) A process of using two passwords only

   answer: a — A security process that requires two different methods of verification  
   explanation: 2FA adds an extra defense layer by requiring two independent factors: knowledge (password), possession (phone/token), or inherence (biometrics).

2. **Which of the following best describes the CIA Triad in information security?** *[Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Confidentiality, Integrity, Availability  
   (b) Confidentiality, Internet, Authentication  
   (c) Communication, Integrity, Access  
   (d) Cryptography, Identification, Authorization

   answer: a — Confidentiality, Integrity, Availability  
   explanation: The CIA Triad stands for Confidentiality, Integrity and Availability - the three goals every security control serves.

3. **What is Two-Factor Authentication?** *[Senior Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) A security process that requires two different methods of verification  
   (b) A method of creating two user accounts  
   (c) A technique used to store two copies of data  
   (d) A process of using two passwords only

   answer: a — A security process that requires two different methods of verification  
   explanation: Two-factor authentication asks for two different kinds of proof - something you know such as a password, plus something you have such as a phone code or token - so one stolen factor is not enough.

4. **Which of the following is the most secure method for remote administration of a Linux server?** *[Officer (IT) 2026 nipu bhai mcq 582]*  
   (a) Telnet using root account  
   (b) SSH using password authentication  
   (c) SSH using key-based authentication  
   (d) VNC without encryption

   answer: c — SSH using key-based authentication  
   explanation: SSH with key-based authentication is the most secure of the four: there is no password to guess or phish, and the session is encrypted. Telnet and unencrypted VNC send everything in clear.

## Security Protocols (2)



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

## Cyber Ethics & Cyber Law (1)


1. **Which of the following describes investigating moral conduct concerning the digital media landscape?** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 525]*  
   (a) Cyber law  
   (b) Cyber safety  
   (c) Cyber ethics  
   (d) Cyber security

   answer: c — Cyber ethics  
   explanation: Cyber ethics studies right and wrong conduct in the digital world. Cyber law is the legislation, cyber safety is personal protection and cyber security is the technical defence.

## Security Devices & Firewalls (1)


1. **What is Firewall?** *[Senior Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) A device used for printing documents  
   (b) A network security system that filters network traffic  
   (c) A software used for creating presentations  
   (d) A device used for storing data

   answer: b — A network security system that filters network traffic  
   explanation: A firewall is a network security system that inspects traffic and filters it against a rule set, allowing what is permitted and dropping the rest.
