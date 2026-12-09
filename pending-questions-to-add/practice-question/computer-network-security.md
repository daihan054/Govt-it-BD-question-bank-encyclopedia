<!-- TOC START -->
**Table of Contents** — 1 subtopics · 3 questions

MCQ **practice questions** for **Computer Network Security**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Cryptography (3)](#cryptography-3)

<!-- TOC END -->

---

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
