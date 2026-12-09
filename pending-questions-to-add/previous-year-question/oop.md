<!-- TOC START -->
**Table of Contents** — 1 subtopics · 1 questions

MCQ **previous-year questions** for **Object Oriented Programming**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Polymorphism & Overloading (1)](#polymorphism--overloading-1)

<!-- TOC END -->

---

## Polymorphism & Overloading (1)

1. **Which protocol can cause overload on a managed device?** *[ICB Assistant Programmer 2017 nipu bhai mcq 486]*  
   (a) Netflow  
   (b) WCCP  
   (c) IP SLA  
   (d) SNMP

   answer: d — SNMP  
   explanation: SNMP can overload a managed device: every poll makes the agent gather and send statistics, so a short polling interval across many objects eats the device's CPU. NetFlow, WCCP and IP SLA are lighter in this respect.
