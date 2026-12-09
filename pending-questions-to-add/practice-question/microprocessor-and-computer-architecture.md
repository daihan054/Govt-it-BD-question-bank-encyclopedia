<!-- TOC START -->
**Table of Contents** — 1 subtopics · 1 questions

MCQ **practice questions** for **Microprocessor & Computer Architecture**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Interrupts & I/O (1)](#interrupts--io-1)

<!-- TOC END -->

---

## Interrupts & I/O (1)

1. **When an interrupt occurs, an operating system** *[nipu bhai mcq 553]*  
   (a) Ignores the interrupt  
   (b) Always changes the stage of the interrupted process after processing the interrupt  
   (c) Always resumes execution of the interrupted process after processing the interrupt  
   (d) May change the state of the interrupted process to "blocked" and schedule another process

   answer: d — May change the state of the interrupted process to "blocked" and schedule another process  
   explanation: When an interrupt occurs, the operating system checks its priority level: If the interrupt has lower priority than the currently running process, the interrupt is deferred and the current process continues execution. If the interrupt has higher priority, the running process is suspended (its state saved). The OS may place it in the Ready or Blocked state (depending on whether it needs I/O), and the Interrupt Service Routine (ISR) is executed. Therefore, the OS may or may not change the state of the interrupted process to "Blocked" and schedule another process, depending on the type and priority of the interrupt.
