<!-- TOC START -->
**Table of Contents** — 5 subtopics · 32 questions

MCQ **previous-year questions** for **Software Engineering**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Software Testing (14)](#software-testing-14)
- [SDLC Models (9)](#sdlc-models-9)
- [Software Design & Metrics (5)](#software-design--metrics-5)
- [Software Quality & Reliability (2)](#software-quality--reliability-2)
- [Cost Estimation & COCOMO (2)](#cost-estimation--cocomo-2)

<!-- TOC END -->

---

## Software Testing (14)





1. **Maintenance, conversion, training and business position are examples. Select one answer** *[nipu bhai mcq 755]*  
   (a) IS service  
   (b) end user resistance  
   (c) conversion methods  
   (d) system testing

   answer: a — IS service  
   explanation: Maintenance, conversion, training and business positioning are all services an information systems department provides to the organisation, so they are examples of IS services.

2. **Which one of the following techniques is applied for usability testing?** *[nipu bhai mcq 755]*  
   (a) White box  
   (b) Black box  
   (c) Grey box  
   (d) All of the mentioned above

   answer: b — Black box  
   explanation: Usability testing looks at the system from the user's side — how easy the screens, messages and flows are — without looking at the code, so it is a black box technique.

3. **Testing of individual components by the developers are comes under ______** *[nipu bhai mcq 755]*  
   (a) Integration testing  
   (b) Validation testing  
   (c) Unit testing  
   (d) None of mentioned

   answer: c — Unit testing  
   explanation: Testing a single module or component, usually written and run by the developer who wrote it, is unit testing. Integration testing comes later, when the units are combined.

4. **Which one is the main focus of acceptance testing.** *[nipu bhai mcq 756]*  
   (a) testing the system with other systems  
   (b) testing for a business perspective  
   (c) finding faults in the system  
   (d) testing the system with other systems

   answer: b — testing for a business perspective  
   explanation: Acceptance testing is run for the customer, to confirm the system does what the business needs and can be accepted — so its focus is the business perspective rather than hunting for faults.

5. **Full form of ITG.** *[nipu bhai mcq 756]*  
   (a) individual testing group  
   (b) integration testing group  
   (c) instantaneous test group  
   (d) independent test group

   answer: d — independent test group  
   explanation: ITG stands for Independent Test Group: a test team separate from the developers, so that the testing is not biased by the people who wrote the code.

6. **Which of the following is/are White box technique?\** *[nipu bhai mcq 756]*  
   (a) Statement Testing  
   (b) Decision Testing  
   (c) Condition Coverage  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Statement testing, decision testing, condition coverage all of them uses white box technique.

7. **Alpha testing is done at** *[nipu bhai mcq 756]*  
   (a) Developer’s end  
   (b) User’s end  
   (c) Developer’s & User’s end  
   (d) None of the mentioned

   answer: a — Developer’s end  
   explanation: Alpha testing takes place at the developer’s end. Developers observe the users and note problems. Alpha testing is testing of an application when development is about to complete. Minor design changes can still be made as a result of alpha testing.

8. **Boundary value analysis belongs to?** *[nipu bhai mcq 756]*  
   (a) White Box Testing  
   (b) Black Box Testing  
   (c) White Box & Black Box Testing  
   (d) None of the mentioned

   answer: b — Black Box Testing  
   explanation: Boundary value analysis is based on testing at the boundaries between partitions and checks the output with expected output.

9. **Which testing checks whether different modules work correctly when integrated?** *[nipu bhai mcq 765]*  
   (a) Unit Testing  
   (b) Integration Testing  
   (c) Acceptance Testing  
   (d) Regression Testing

   answer: b — Integration Testing  
   explanation: Integration Testing বিভিন্ন module একসাথে কাজ করছে কি না পরীক্ষা করে। Module A + Module B + Module C Integration Test

10. **Testing performed to decide whether a system meets the customer's requirements and can be accepted is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Acceptance testing  
   (d) Regression testing

   answer: c — Acceptance testing  
   explanation: Acceptance Testing is performed to determine whether a software system meets the customer's requirements and is ready for acceptance. It verifies customer requirements and checks whether the system meets business needs.

11. **Which testing level verifies interactions between integrated software components?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 785]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Stress testing  
   (d) Acceptance testing

   answer: b — Integration testing  
   explanation: Integration testing: This level specifically focuses on uncovering faults in the interactions and data flow between integrated modules or components. It ensures that independently developed units work together correctly as a cohesive group. Unit testing: Focuses on testing individual units, functions, or components of code in isolation, usually performed by developers. Stress testing: A type of non-functional performance testing designed to evaluate how the system behaves under extreme workloads or beyond its normal operational capacity. Acceptance testing: The final level of testing where the product is validated against business requirements to determine if it is ready for deployment or release to end-users.

12. **__________testing is performed without knowledge of the internal implementation?** *[49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) White box  
   (b) Black box  
   (c) Unit  
   (d) Integration

   answer: b — Black box  
   explanation: White box: Requires full knowledge of the software's internal code, logic, and structure. Black box: Focuses solely on inputs and outputs without knowing the internal implementation. Unit: Validates the smallest individual parts of the application, such as functions or classes. Integration: Checks how different modules or units work together as a combined group.

13. **Which one is not a focus of white box testing method?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Code coverage  
   (b) Data flow and variable  
   (c) User perspective  
   (d) Code logic and flow

   answer: c — User perspective  
   explanation: (c) User perspective is not a focus of the white box testing method. \*\*Focus Areas of White Box Testing\*\* ▪ \*\*Code logic and flow:\*\* Checking how paths and loops run inside the program. ▪ \*\*Code coverage:\*\* Making sure every line or branch of code runs at least once. ▪ \*\*Data flow and variables:\*\* Tracking how data changes and moves through the code.

14. **In software testing, which technique is called structural testing?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) Black box  
   (b) Regression  
   (c) System  
   (d) White box

   answer: d — White box  
   explanation: White box testing is also explicitly known as \*\*structural testing\*\*, clear box testing, or glass box testing. It is called structural testing because it focuses on testing the internal structure, architecture, logic paths, code, and workflows of the software rather than just its external functionality.

## SDLC Models (9)





1. **A business can prosper in rapidly changing markets while offering its customers individualized solutions to their needs through** *[nipu bhai mcq 755]*  
   (a) strategic business use of internet technologies  
   (b) virtual company  
   (c) agile competitor  
   (d) total quality mangement

   answer: c — agile competitor  
   explanation: An agile competitor is a company that can keep prospering in fast-changing markets because it can reconfigure quickly and still offer each customer an individualised solution.

2. **In the Software Development Life Cycle (SDLC), which phase primarily identifies user needs and system requirements?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Requirements analysis  
   (b) Coding  
   (c) Deployment  
   (d) Maintenance

   answer: a — Requirements analysis  
   explanation: The Requirements Analysis phase primarily identifies user needs and system requirements. During this phase, developers and system analysts determine: ▪ What the users need. ▪ What the system should do. ▪ Functional and non-functional requirements. ▪ System constraints and expectations.

3. **In Scrum, a fixed-length iteration that produces a potentially shippable increment is called a:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Backlog  
   (b) Sprint  
   (c) Epic  
   (d) Burndown

   answer: b — Sprint  
   explanation: In Scrum, a sprint is a fixed-length development cycle during which the team works to produce a potentially shippable product increment. A Sprint has a fixed duration (usually 1–4 weeks). The team completes selected Product Backlog items. Each Sprint aims to produce a usable product increment.

4. **Which development model emphasizes short iterations and frequent feedback?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Waterfall  
   (b) Agile  
   (c) Big bang  
   (d) Pure maintenance

   answer: b — Agile  
   explanation: Agile development model emphasizes short iterations, continuous improvement, collaboration, and frequent feedback from customers or stakeholders. At the end of each iteration, a working product increment is reviewed by stakeholders, allowing the team to gather frequent feedback and adapt quickly to changing requirements.

5. **In Agile, backlog refers to the list of:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) completed tasks  
   (b) pending bugs  
   (c) features and tasks to be developed  
   (d) rejected requirements

   answer: c — features and tasks to be developed  
   explanation: In Agile, the backlog is a prioritized list of features, tasks, improvements, and requirements that need to be developed in the project. It helps the team decide \*\*what to work on next\*\* during upcoming sprints.

6. **In Agile, software is delivered:** *[49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) at the end of the project  
   (b) in small incremental iterations  
   (c) after complete documentation  
   (d) only when all features have been implemented

   answer: b — in small incremental iterations  
   explanation: Agile model is a continuous iteration of development and testing in the software development process.

7. **Key disadvantage of the sequential waterfall model is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Lack of documentation  
   (b) Overlapping phases  
   (c) Lack of client feedback  
   (d) Too many prototypes

   answer: c — Lack of client feedback  
   explanation: \*\*Waterfall Model\*\* Waterfall model is a sequential software development model where development moves through fixed phases one after another, and each phase is completed before the next begins. \*\*Phases:\*\* Requirements → Design → Implementation → Testing → Deployment → Maintenance \*\*Applicable projects:\*\* Waterfall is best for projects with clear, fixed, and well-understood requirements, such as banking systems, government projects, payroll systems, and safety-critical systems. \*\*Disadvantage:\*\* Difficult and costly to make changes later, testing is late, risk is high if requirements are unclear, and customer feedback is limited.

8. **Which model is known as linear sequential model?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Agile  
   (b) Spiral  
   (c) Waterfall  
   (d) V-Model

   answer: c — Waterfall  
   explanation: Waterfall = Linear Sequential Model. Each phase must be completed before moving to the next and returning to previous stages is difficult. Each phase (Requirements, Design, Coding, Testing, Deployment) must be 100% completed before the subsequent phase can begin. Agile = Iterative model. Spiral = Iterative development + risk analysis. V-Model = Verification + Validation Model.

9. **Which of the following is a key principle of "Agile" project management?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Detailed documentation is more important than working software  
   (b) Following a plan is more important than responding to change  
   (c) Iterative development and customer collaboration  
   (d) Contract negotiation is the primary goal

   answer: c — Iterative development and customer collaboration  
   explanation: Agile = iterative + collaboration. Agile is a way of developing software where you: Build a small part → get feedback → improve it → build the next part → repeat. Instead of trying to build the entire project at once, you develop it in small steps. Agile = iterative + collaboration.

## Software Design & Metrics (5)






1. **What type of architecture does Skype use while conversation?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486]*  
   (a) Client Server Architecture  
   (b) Peer To Peer Architecture  
   (c) Service oriented architecture  
   (d) MVC architecture

   answer: b — Peer To Peer Architecture  
   explanation: Skype carries a conversation peer to peer: once the call is set up the audio and video flow directly between the two clients instead of through a central server.

2. **A well-modularized design typically shows:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) High cohesion and low coupling  
   (b) Low cohesion and high coupling  
   (c) High cohesion and high coupling  
   (d) Low cohesion and low coupling

   answer: a — High cohesion and low coupling  
   explanation: High cohesion and low coupling makes software easier to maintain, test, modify, and reuse. High cohesion: Each module focuses on a single, well-defined responsibility. Low coupling: Modules have minimal dependencies on one another.

3. **Which pattern ensures a class has only one instance with a global access point?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Factory Method  
   (b) Builder  
   (c) Singleton  
   (d) Decorator

   answer: c — Singleton  
   explanation: The Singleton pattern ensures that a class has only one instance. It provides a global access point to that instance. Example: A logging system or configuration manager.

4. **Which UML diagram is primarily used to represent the interactions between users and a software system?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Class Diagram  
   (b) Sequence Diagram  
   (c) Use Case Diagram  
   (d) Activity Diagram

   answer: c — Use Case Diagram  
   explanation: A \*\*use case diagram\*\* is the primary Unified Modeling Language (UML) diagram used to represent the interactions between users and a software system.

5. **Which principle is followed during user interface design?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) High coupling  
   (b) User-centered design  
   (c) sequential processing  
   (d) Cost optimization

   answer: b — User-centered design  
   explanation: ▪ \*\*User-centered design:\*\* UI is designed based on the \*\*users' needs, preferences, and\*\* ease of use. ▪ \*\*High coupling\*\* is a software engineering term that describes highly dependent code modules, which is generally avoided. ▪ \*\*Sequential processing\*\* relates to how computer hardware or software processes tasks, not interface design. ▪ \*\*Cost optimization\*\* is a business or project management goal, not a specific UI design principle.

## Software Quality & Reliability (2)





1. **______ is not a software quality model.** *[nipu bhai mcq 755]*  
   (a) McCall model  
   (b) Boehm model  
   (c) ISO 9000  
   (d) ISO 9126

   answer: c — ISO 9000  
   explanation: ISO 9000 is a family of quality management system standards for organisations, not a software product quality model. McCall, Boehm and ISO 9126 are all software quality models.

2. **What does ACT stands for in Boehm model for software maintenance?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Actual change track  
   (b) Annual change track  
   (c) Annual change traffic  
   (d) Actual change traffic

   answer: c — Annual change traffic  
   explanation: In Boehm's maintenance model ACT stands for Annual Change Traffic: the fraction of a system's instructions that are added or modified in a year. The maintenance effort is estimated by multiplying ACT by the original development effort.

## Cost Estimation & COCOMO (2)

1. **Which one is used for Software development project scheduling?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Pie chart  
   (b) Bar chart  
   (c) Gantt chart  
   (d) All of the above

   answer: c — Gantt chart  
   explanation: A Gantt chart shows each task as a horizontal bar on a calendar, so it displays the schedule, the durations and the overlaps of a software project at a glance.

2. **There are 32 kilo lines of code of an organic software. The normal development time (in months) using COCOMO model:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) 6  
   (b) 7  
   (c) 14  
   (d) 21

   answer: c — 14  
   explanation: For organic mode COCOMO gives effort E = 2.4 × (KLOC)^1.05 = 2.4 × 32^1.05 ≈ 91 person-months, and development time TDEV = 2.5 × E^0.38 = 2.5 × 91^0.38 ≈ 14 months.
