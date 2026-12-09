<!-- TOC START -->
**Table of Contents** — 3 subtopics · 5 questions

MCQ **previous-year questions** for **Database**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [SQL Commands & Queries (2)](#sql-commands--queries-2)
- [DBMS Concepts & Architecture (2)](#dbms-concepts--architecture-2)
- [Keys in DBMS (1)](#keys-in-dbms-1)

<!-- TOC END -->

---

## SQL Commands & Queries (2)



1. **To divide a class C network into a maximum of 14 subnets- each capable of having up to 14 hosts. The subnet mask used should be ------------** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) 255.255.255.240  
   (b) 255.255.255.192  
   (c) 255.255.255.78  
   (d) 255.255.255.0

   answer: a — 255.255.255.240  
   explanation: 14 subnets and 14 hosts each need 4 subnet bits and 4 host bits in the last octet: 2^4 - 2 = 14 either way. Four borrowed bits give the mask 255.255.255.240.

2. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask use should be** *[Sonali Bank Ltd. Assistant Engineer 2016 nipu bhai mcq 486]*  
   (a) 255.255.255.0  
   (b) 255.255.255.192  
   (c) 255.255.255.78  
   (d) 255.255.255.240

   answer: d — 255.255.255.240  
   explanation: 14 subnets and 14 hosts each need 4 subnet bits and 4 host bits in the last octet, since 2^4 - 2 = 14 both ways. Borrowing 4 bits gives 255.255.255.240.

## DBMS Concepts & Architecture (2)


1. **What does the DNS database contain?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486]*  
   (a) Name server Records  
   (b) Hostname-to-address records  
   (c) Hostname Aliase  
   (d) All of these

   answer: d — All of these  
   explanation: A DNS database holds name server (NS) records, hostname-to-address (A) records and hostname aliases (CNAME), so all three are in it.

2. **If data is stored in a SQL database, which attack is possible to hack the data?** *[Senior Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Phishing Attack  
   (b) SQL Injection Attack  
   (c) DDoS Attack  
   (d) Man-in-the-Middle Attack

   answer: b — SQL Injection Attack  
   explanation: Data held in a SQL database is exposed to SQL injection, where crafted input changes the meaning of the query the application sends. Phishing, DDoS and MITM attack the user, the service and the channel instead.

## Keys in DBMS (1)



1. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Null

   answer: a — Primary Key  
   explanation: A primary key guarantees uniqueness: no two rows may share its value and it cannot be NULL. A foreign key only points at another table's key.
