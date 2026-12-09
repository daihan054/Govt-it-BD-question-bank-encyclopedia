<!-- TOC START -->
**Table of Contents** — 2 subtopics · 2 questions

MCQ **previous-year questions** for **Database**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Keys in DBMS (1)](#keys-in-dbms-1)
- [SQL Commands & Queries (1)](#sql-commands--queries-1)

<!-- TOC END -->

---

## Keys in DBMS (1)

1. **কোনটি দিয়ে Database Table এ uniqueness নিশ্চিত করা হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Primary Key  
   (b) Foreign Key  
   (c) Entity  
   (d) Null

   answer: a — Primary Key  
   explanation: A primary key guarantees uniqueness: no two rows may share its value and it cannot be NULL. A foreign key only points at another table's key.

## SQL Commands & Queries (1)

1. **To divide a class C network into a maximum of 14 subnets- each capable of having up to 14 hosts. The subnet mask used should be ------------** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) 255.255.255.240  
   (b) 255.255.255.192  
   (c) 255.255.255.78  
   (d) 255.255.255.0

   answer: a — 255.255.255.240  
   explanation: 14 subnets and 14 hosts each need 4 subnet bits and 4 host bits in the last octet: 2^4 - 2 = 14 either way. Four borrowed bits give the mask 255.255.255.240.
