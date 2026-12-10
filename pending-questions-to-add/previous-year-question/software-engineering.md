<!-- TOC START -->
**Table of Contents** — 8 subtopics · 68 questions

MCQ **previous-year questions** for **Software Engineering**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Software Testing (28)](#software-testing-28)
- [SDLC Models (16)](#sdlc-models-16)
- [Software Design & Metrics (10)](#software-design--metrics-10)
- [Software Quality & Reliability (7)](#software-quality--reliability-7)
- [Cost Estimation & COCOMO (4)](#cost-estimation--cocomo-4)
- [Software Requirements Engineering (1)](#software-requirements-engineering-1)
- [Software Engineering Fundamentals (1)](#software-engineering-fundamentals-1)
- [Design Patterns (1)](#design-patterns-1)

<!-- TOC END -->

---

## Software Testing (28)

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

15. **Which test ensures that interfaces and linkages between software modules work properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Functional test  
   (b) Integration test  
   (c) Performance test  
   (d) Unit test

   answer: b — Integration test  
   explanation: **Integration testing** checks the interfaces between software units or modules, i.e. that they pass data and work together correctly. It is done after all the modules have been unit-tested.

   A unit test checks one module on its own; a performance test checks speed and load.

16. **Integration testing is the process of testing the ______ between two software units or modules.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Performance  
   (b) Functionality  
   (c) Interface  
   (d) Security

   answer: c — Interface  
   explanation: Integration testing combines units that were already unit-tested and checks the **interface** between them: how data and control pass from one module to another. Performance and security are tested by separate kinds of testing, and each unit's own functionality is checked during unit testing.

17. **Which of the following testing strategies is related to boundary value analysis?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) White-box testing  
   (b) Black-box testing  
   (c) White-box and black-box testing  
   (d) None of these

   answer: b — Black-box testing  
   explanation: **Boundary value analysis (BVA)** is a **black-box** technique: the tester does not need to know the code. Errors often happen at the edges of input ranges, so BVA picks test values at and just around the boundaries (e.g. min − 1, min, max, max + 1) instead of values in the middle.

18. **The objective of integration testing is to find —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) design errors  
   (b) functional errors  
   (c) interface errors  
   (d) coding errors

   answer: c — interface errors  
   explanation: Integration testing combines individually tested modules and tests them together. Its main goal is to find **interface errors**:

   - defects in the communication (data passing, calls) between two modules;
   - mismatched interfaces, version mismatches or missing components.

   It comes after unit testing (which finds coding errors inside one module) and before system/validation testing.

19. **Cyclomatic complexity is a software metric used in —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) White box testing  
   (b) Black box testing  
   (c) Grey box testing  
   (d) None of these

   answer: a — White box testing  
   explanation: Cyclomatic complexity measures how complex a program is from its control flow graph: V(G) = E − N + 2P. It gives the number of independent paths through the code, which tells the tester how many test cases are needed (basis path testing). Because it needs the internal code structure, it is a **white box** testing technique.

20. **Which of the following is the appropriate set of test cases (A, B) when the part of a program shown below is tested by decision condition coverage (branch coverage)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*
   ```c
   if (A OR B) X = X + 1;
   else X = X - 1;
   ```

   (a) {(False, True)}  
   (b) {(False, True), (True, False), (True, True)}  
   (c) {(False, True), (True, False)}  
   (d) {(False, False), (True, True)}

   answer: d — {(False, False), (True, True)}  
   explanation: The book marks (c), but (c) does not achieve branch coverage. **Branch (decision) coverage** needs the decision `A OR B` to come out **True** at least once (so `X = X + 1` runs) and **False** at least once (so `X = X - 1` runs).

   - (a), (b) and (c): every test case has A or B true, so the decision is always True and the `else` branch is never executed.
   - (d): (False, False) makes the decision False and (True, True) makes it True, so both branches run. It also makes each condition A and B take both True and False, so it satisfies decision/condition coverage as well.

   Set (c) satisfies only *condition* coverage (each of A and B is True once and False once), not branch coverage.

21. **Assuming the existence of start and end nodes for a program graph (PG), the total number of paths is equivalent to the ______ set of test data required to test the software.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 939]*  
   (a) Minimum  
   (b) Maximum  
   (c) Optimum  
   (d) Supreme

   answer: a — Minimum  
   explanation: In a program graph (control flow graph) with a start node and an end node, the number of independent paths is given by the **cyclomatic complexity**, V(G) = E - N + 2. Each independent path needs at least one test case, so this number is the **minimum** set of test data needed to execute every independent path (basis path testing). More tests can be added, so it is not a maximum.

22. **Modified software goes through a phase where it is tested at the user's site or live environment. This is referred to as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   (a) Alpha testing  
   (b) Beta testing  
   (c) Gamma testing  
   (d) Delta testing

   answer: b — Beta testing  
   explanation: **Beta testing** is done by real users at their own site or live environment, before final release. **Alpha testing** is done at the developer's site by internal testers. Gamma and delta testing are not standard testing phases.

23. **______ is the final stage of the testing process conducted before software release.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978]*  
   (a) Alpha Testing  
   (b) Beta Testing  
   (c) Gamma Testing  
   (d) Delta Testing

   answer: c — Gamma Testing  
   explanation: Gamma testing is the final stage of testing, done just before the software is released, to check that the product is ready for release; it usually skips the in-house testing activities.

   Alpha testing happens earlier at the developer's site when development is about to complete, and minor design changes can still be made after it. Beta testing is done by real users at their own sites before release.

24. **Software goes through a phase in which errors are verified and studied in a simulated user environment. This is referred to as:** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   (a) Alpha testing  
   (b) Beta testing  
   (c) Gamma testing  
   (d) Delta testing

   answer: a — Alpha testing  
   explanation: The book marks (b), but its own explanation describes alpha testing. **Alpha testing** is done at the developer's site by internal staff in a lab or simulated user environment, to find and study errors before release. **Beta testing** is done by real users in their **real** environment.

25. **______ is the final stage of the testing process conducted before software release.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*  
   (a) Alpha Testing  
   (b) Beta Testing  
   (c) Gamma Testing  
   (d) Delta Testing

   answer: c — Gamma Testing  
   explanation: **Gamma testing** is the final check done just before release, when the software is ready and no more changes are planned; it confirms the product meets its requirements. **Alpha testing** is done earlier at the developer's site while development is nearly complete, and **beta testing** is done by real users outside the company before gamma testing.

26. **Testing of software with actual data and in an actual environment is known as?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) Regression testing  
   (b) Beta testing  
   (c) Alpha testing  
   (d) None of these

   answer: b — Beta testing  
   explanation: **Beta testing** is done by real users at their own sites, with real data and in the real working environment, before the commercial release. Alpha testing is done at the developer's site in a controlled setting, and regression testing re-checks old features after a change.

27. **Which non-functional software testing is done to check if the user interface is easy to use and understand?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) Security Testing  
   (b) Unit testing  
   (c) Black Box Testing  
   (d) Usability Testing

   answer: d — Usability Testing  
   explanation: **Usability testing** is a non-functional test that checks how easy the user interface is to learn, understand and use, often by watching real users. Security testing checks protection against attacks, unit testing checks single code units, and black box testing checks functions without looking at the code.

28. **What is the name of the testing which is done to make sure the existing features are not affected by new changes?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) Recursive testing  
   (b) Regression testing  
   (c) Whitebox testing  
   (d) Unit testing

   answer: b — Regression testing  
   explanation: **Regression testing** is a type of software testing that confirms a recent program or code change has not broken the features that were already working. Old test cases are run again after the change. Unit testing checks single small units, and white-box testing is about looking at the internal code; neither is specifically about re-checking old features after a change.

## SDLC Models (16)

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

10. **Which of the following explains a Sprint in Scrum methodology?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) A daily meeting for review and planning  
   (b) A fixed-length period to develop a product increment  
   (c) A self-organizing team responsible for development  
   (d) A list of tasks to be completed

   answer: b — A fixed-length period to develop a product increment  
   explanation: Scrum is an agile framework for managing work in short iterations. A **Sprint** is a time-boxed iteration of fixed length (usually one to four weeks) in which the team builds a usable product increment.

   (a) is the Daily Scrum, (c) is the Scrum (development) team, and (d) is the backlog.

11. **What is the major drawback of the waterfall model?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) It is difficult to manage  
   (b) It requires too many resources  
   (c) It is inflexible and not suitable for changing requirements  
   (d) It lacks proper documentation

   answer: c — It is inflexible and not suitable for changing requirements  
   explanation: In the waterfall model each phase (requirements → design → coding → testing → maintenance) must be finished before the next starts, and going back is hard. So it is **inflexible**: if requirements change midway, it copes badly.

   It is actually easy to manage and well documented, so (a) and (d) are wrong.

12. **Programmers begin to rough out the logic they will use in the ___ stage of the SDLC.** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) Design  
   (b) Development  
   (c) Implementation  
   (d) Testing

   answer: a — Design  
   explanation: In the **design** stage, programmers plan (rough out) the program logic using tools like algorithms, flowcharts and pseudocode. The actual code is written later in the development/implementation stage, and then it is tested.

13. **Programmers roughly lay out the logic they will use in the ____ stage of the SDLC.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) Design  
   (b) Development  
   (c) Implementation  
   (d) Testing

   answer: a — Design  
   explanation: In the **design** stage, programmers rough out the logic (algorithms, flowcharts, pseudo code) they will use. The actual code is written in the development/implementation stage and checked in testing.

14. **Which of the following is not a Software Development Life Cycle phase?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   (a) Test Closure  
   (b) Coding  
   (c) Testing  
   (d) None of these

   answer: a — Test Closure  
   explanation: Coding and testing are standard SDLC phases (along with planning, analysis, design, deployment and maintenance). **Test Closure** is not an SDLC phase; it is the last activity of the Software *Testing* Life Cycle (STLC). A test closure report summarises all the tests run, the bugs found and fixed, and is prepared before formally finishing the testing process.

15. **In which waterfall model phase is the system design prepared, which helps in specifying the system requirements and defining the overall system architecture?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   (a) planning  
   (b) modeling  
   (c) construction  
   (d) communication

   answer: b — modeling  
   explanation: In Pressman's generic waterfall framework the phases are communication, planning, **modeling**, construction and deployment. The modeling phase is where analysis and design are done: the system design is prepared and the overall architecture is defined. Construction is coding and testing, and communication is gathering requirements from the customer.

16. **Which of the following requires the most time in SDLC?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) Requirement Analysis  
   (b) Testing  
   (c) Deployment  
   (d) Design

   answer: d — Design  
   explanation: The book marks **Design**. In the design phase the whole system architecture, modules, database, interfaces and algorithms are worked out in detail, which the book treats as the longest of the listed phases. Deployment is comparatively short. (Some sources instead name Testing as the most time-consuming phase, so this answer depends on the source.)

## Software Design & Metrics (10)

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

6. **Which of the following is an appropriate definition of structured programming?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) Breaking a program into modules that perform distinct functions.  
   (b) Writing all code as a single sequence without procedures.  
   (c) Implementing recursion exclusively instead of iteration.  
   (d) Using dynamic binding between data and functions.

   answer: a — Breaking a program into modules that perform distinct functions.  
   explanation: **Structured programming** means writing a program in a clear, organized way by dividing it into smaller parts (modules or functions) that each do one specific job, using only sequence, selection and iteration as control structures.

   Dynamic binding (d) is an object-oriented idea, not structured programming.

7. **In a class definition with 10 methods, to make the class maximally cohesive, the number of connections required among the methods is —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) 90  
   (b) 100  
   (c) 10  
   (d) 45

   answer: d — 45  
   explanation: A class is maximally cohesive when every method is connected to every other method. The number of distinct pairs among n methods is $\frac{n(n-1)}{2}$, so for 10 methods: $\frac{10 \times 9}{2} = 45$. The value 90 would count each pair twice (once in each direction).

8. **The degree of interaction between two modules is known as** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Cohesion  
   (b) Strength  
   (c) Inheritance  
   (d) Coupling

   answer: d — Coupling  
   explanation: **Coupling** measures how much one module depends on or interacts with another module. **Cohesion** measures how closely the elements *inside one* module are related. Good design aims for low coupling and high cohesion.

9. **In software development, value adjustment factors include the following among others:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 936]*  
   (a) the criticality of the performance and reusability of the code.  
   (b) the number of lines of code in the software.  
   (c) the number of technical human resources and hardware costs.  
   (d) time period available and the level of user-friendliness.

   answer: a — the criticality of the performance and reusability of the code.  
   explanation: In function point analysis, the **value adjustment factor (VAF)** is based on 14 general system characteristics (GSCs), each rated for its degree of influence. **Performance** and **reusability** are two of them, so (a) is correct. Lines of code, staff numbers, hardware cost and the time available are not GSCs.

   **The 14 general system characteristics:** data communications, distributed data processing, performance, heavily used configuration, transaction rate, on-line data entry, end-user efficiency, on-line update, complex processing, reusability, installation ease, operational ease, multiple sites, facilitate change.

10. **______ is a qualitative measure that refers to the number of connections between a calling and a called module and the complexity of these connections.** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   (a) Coupling  
   (b) Cohesion  
   (c) Both A and B  
   (d) None of them

   answer: a — Coupling  
   explanation: The book marks (c), but the definition describes **coupling** only.

   - **Coupling** measures the connections *between* modules: how many there are and how complex they are. Good design aims for low coupling.
   - **Cohesion** measures how strongly the elements *inside* one module belong together. Good design aims for high cohesion.

   Since the question talks about connections between a calling and a called module, the answer is coupling.

## Software Quality & Reliability (7)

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

3. **Which of the following is the appropriate description of a hot site in a backup configuration?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   (a) A shared site prepared for loading backup data and programs after failure  
   (b) A standby site updated in real time via network, allowing immediate resumption  
   (c) A spare site prepared beforehand where hardware and backups are loaded manually  
   (d) A spare site with hardware only, backups restored when failure occurs

   answer: b — A standby site updated in real time via network, allowing immediate resumption  
   explanation: A **hot site** is a fully operational backup site:

   - hardware is already installed,
   - data is updated in real time through the network,
   - the system can resume almost immediately after a failure.

   Sites where backups must be loaded or restored after the failure (a, c, d) are *warm* or *cold* sites.

4. **Which of the following is an example of a fail-safe concept for improving the security and reliability of an information system?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Even when the user performs an incorrect operation, a problem does not occur in the system.  
   (b) Even when there is a partial system fault, the required functions of the overall system are maintained.  
   (c) When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  
   (d) When a system failure occurs, processing is continued by switching to a standby system.

   answer: c — When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  
   explanation: **Fail-safe** means that when a failure occurs, the system stops or moves to a safe state to prevent damage, data loss or danger.

   **Examples:** an elevator stopping safely when a fault occurs; a machine shutting down automatically when it overheats.

   The other options describe related ideas: (a) is *fool-proof*, (b) is *fail-soft / fault-tolerant*, and (d) is *fail-over*.

5. **Which of the following describes a fail-over system?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) When a device fails, the system automatically switches to another standby system.  
   (b) The system can detect and correct single-bit memory errors.  
   (c) The system can perform rollback recovery after transaction failure.  
   (d) The system stops safely to avoid further damage.

   answer: a — When a device fails, the system automatically switches to another standby system.  
   explanation: A **fail-over** system keeps the service running when a component fails by automatically switching to a backup (standby) system.

   (b) describes ECC memory, (c) describes transaction recovery, and (d) describes a *fail-safe* system.

6. **ISO 9126 quality factors consist of-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   (a) Process ability, consistency, usefulness, adaptability, rationality and transportability  
   (b) Functionality, reliability, effectiveness, usability, maintainability and portability  
   (c) Functionality, consistency, effectiveness, adaptability, maintainability and transportability  
   (d) None of them

   answer: b — Functionality, reliability, effectiveness, usability, maintainability and portability  
   explanation: ISO 9126 defines six quality characteristics: **functionality, reliability, usability, efficiency, maintainability and portability**.

   Option (b) lists exactly these six (the book prints "effectiveness" for *efficiency*). The other options include terms such as consistency, adaptability and transportability, which are not ISO 9126 characteristics.

7. **A system connects a server, two clients and a printer via a LAN as shown below. The system provides access to the data stored in the server from the printer based on commands issued by a client. If the availability of the server, each client and the printer is a, b and c respectively, what is the availability of the system? Only one of the two clients needs to be in operation, and the availability of the LAN is 1.** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*
   ```text
                   +--------+

                   | Server |
                   +--------+

                        |
         +--------------+--------------+

         |              |              |
   +----------+   +----------+   +-----------+

   |  Client  |   |  Client  |   |  Printer  |
   +----------+   +----------+   +-----------+
   ```

   (a) $abc$  
   (b) $ab^2c$  
   (c) $a(1-b)^2c$  
   (d) $a(1-(1-b)^2)c$

   answer: d — $a(1-(1-b)^2)c$  
   explanation: The server and printer are in **series** (both must work), and the two clients are in **parallel** (only one needs to work).

   - Both clients fail with probability (1 − b)², so the client part is available with 1 − (1 − b)².
   - System availability = a × [1 − (1 − b)²] × c.

## Cost Estimation & COCOMO (4)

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

3. **Which of the following is an appropriate definition of earned value in project management?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Work completed measured in terms of budget authorized for that work  
   (b) A time-phased budget estimating total project cost  
   (c) The authorized budget for planned work  
   (d) Actual cost incurred for performed work

   answer: a — Work completed measured in terms of budget authorized for that work  
   explanation: **Earned value (EV)**, formally the Budgeted Cost of Work Performed (BCWP), measures the "worth" of the work done so far by expressing physical progress in terms of the originally authorized budget for that work.

   - (b) and (c) describe planned value / the performance baseline (BCWS).
   - (d) is the actual cost (ACWP).

4. **Which of the following explains the COCOMO model in software estimation?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Effort and duration estimated from software size  
   (b) Effort estimated from duration  
   (c) Size and duration estimated from effort  
   (d) Size and effort estimated from duration

   answer: a — Effort and duration estimated from software size  
   explanation: **COCOMO (Constructive Cost Model)** is an algorithmic cost estimation model that predicts the effort, cost and schedule (duration) of a software project from its **size**, measured in KLOC (thousands of lines of code).

   In basic COCOMO: Effort = a × (KLOC)^b person-months, and Duration = c × (Effort)^d months.

## Software Requirements Engineering (1)

1. **If every requirement can be checked by a cost-effective process, then the software requirement specification (SRS) is called —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 898]*  
   (a) Complete  
   (b) Traceable  
   (c) Verifiable  
   (d) Modifiable

   answer: c — Verifiable  
   explanation:

   - **Verifiable:** an SRS is verifiable only if every stated requirement can be checked cost-effectively, i.e. there is a practical way to measure whether the final software meets it.
   - **Traceable:** the origin of each requirement is clear and each requirement is easy to refer to in later development.
   - **Modifiable:** the SRS is organised so that a requirement can be changed without disturbing the others.
   - **Complete:** the SRS contains all the features the client asked for.

## Software Engineering Fundamentals (1)

1. **The process of making object code from one system work on another type of system is called-** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   (a) Porting  
   (b) Designing  
   (c) Developing  
   (d) Coding

   answer: a — Porting  
   explanation: **Porting** means taking software that already runs on one system (hardware or OS) and changing it so that it also runs on another type of system. Designing, developing and coding are general steps of building new software.

## Design Patterns (1)

1. **Which of the following is a design pattern?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) List  
   (b) Queue  
   (c) Factory  
   (d) All of the above

   answer: c — Factory  
   explanation: **Factory** is a creational design pattern: a method or class creates objects without the caller naming the exact class to create. List and Queue are data structures, not design patterns.
