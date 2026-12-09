<!-- TOC START -->
**Table of Contents** — 2 subtopics · 5 questions

MCQ **previous-year questions** for **Computer Network Security**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Cryptography (3)](#cryptography-3)
- [Security Protocols (2)](#security-protocols-2)

<!-- TOC END -->

---

## Cryptography (3)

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
