<!-- TOC START -->
**Table of Contents** — 8 subtopics · 97 questions

- [Software Testing (32)](#software-testing-32)
- [SDLC Models (26)](#sdlc-models-26)
- [Software Design & Metrics (16)](#software-design--metrics-16)
- [Software Engineering Fundamentals (9)](#software-engineering-fundamentals-9)
- [Design Patterns (5)](#design-patterns-5)
- [Cost Estimation & COCOMO (4)](#cost-estimation--cocomo-4)
- [Software Quality & Reliability (3)](#software-quality--reliability-3)
- [Software Requirements Engineering (2)](#software-requirements-engineering-2)

<!-- TOC END -->

---

## Software Testing (32)

1. **Testing performed to decide whether a system meets the customer's requirements and can be accepted is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Acceptance testing  
   (d) Regression testing

   answer: c — Acceptance testing  
   explanation: Acceptance Testing is performed to determine whether a software system meets the customer's requirements and is ready for acceptance. It verifies customer requirements and checks whether the system meets business needs.

2. **Which testing level verifies interactions between integrated software components?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 785]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Stress testing  
   (d) Acceptance testing

   answer: b — Integration testing  
   explanation: Integration testing: This level specifically focuses on uncovering faults in the interactions and data flow between integrated modules or components. It ensures that independently developed units work together correctly as a cohesive group. Unit testing: Focuses on testing individual units, functions, or components of code in isolation, usually performed by developers. Stress testing: A type of non-functional performance testing designed to evaluate how the system behaves under extreme workloads or beyond its normal operational capacity. Acceptance testing: The final level of testing where the product is validated against business requirements to determine if it is ready for deployment or release to end-users.

3. **What is a Bug?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) A type of computer hardware  
   (b) An error or defect in a software program  
   (c) A computer virus only  
   (d) A programming language

   answer: b — An error or defect in a software program  
   explanation: A software is an error in a computer program or system which can cause an incorrect and unexpected result. Through debugging bugs can be fixed.

4. **Which test ensures that interfaces and linkages between software modules work properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Functional test  
   (b) Integration test  
   (c) Performance test  
   (d) Unit test

   answer: b — Integration test  
   explanation: **Integration testing** checks the interfaces between software units or modules, i.e. that they pass data and work together correctly. It is done after all the modules have been unit-tested.

   A unit test checks one module on its own; a performance test checks speed and load.

5. **Which one is not a focus of white box testing method?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Code coverage  
   (b) Data flow and variable  
   (c) User perspective  
   (d) Code logic and flow

   answer: c — User perspective  
   explanation: (c) User perspective is not a focus of the white box testing method. \*\*Focus Areas of White Box Testing\*\* ▪ \*\*Code logic and flow:\*\* Checking how paths and loops run inside the program. ▪ \*\*Code coverage:\*\* Making sure every line or branch of code runs at least once. ▪ \*\*Data flow and variables:\*\* Tracking how data changes and moves through the code.

6. **In software testing, which technique is called structural testing?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) Black box  
   (b) Regression  
   (c) System  
   (d) White box

   answer: d — White box  
   explanation: White box testing is also explicitly known as \*\*structural testing\*\*, clear box testing, or glass box testing. It is called structural testing because it focuses on testing the internal structure, architecture, logic paths, code, and workflows of the software rather than just its external functionality.

7. **Integration testing is the process of testing the _____ between two software units or modules.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Performance  
   (b) Functionality  
   (c) Interface  
   (d) Security

   answer: c — Interface  
   explanation: Integration testing checks that modules exchange data correctly across their interfaces once combined.

8. **Which of the following testing strategy is related to the boundary value analysis?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 419], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) White-box testing  
   (b) Black box testing  
   (c) White box and black box testing  
   (d) None of these

   answer: b — Black box testing  
   explanation: Boundary value analysis picks inputs at the edges of valid ranges using only the specification, without looking at the code.

9. **Objective of integration testing is to find _____** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) design error  
   (b)-functional error  
   (c) interface error  
   (d) coding error

   answer: c — interface error  
   explanation: Faults in the way modules pass data or call each other show up when the units are combined.

10. **Cyclomatic complexity is a software metric used in —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 419], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) White box testing  
   (b) Black box testing  
   (c) Grey box testing  
   (d) None of these

   answer: a — White box testing  
   explanation: Cyclomatic complexity measures how complex a program is from its control flow graph: V(G) = E − N + 2P. It gives the number of independent paths through the code, which tells the tester how many test cases are needed (basis path testing). Because it needs the internal code structure, it is a **white box** testing technique.

11. **Objective of integration testing is to find —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 419]*  
   (a) design error  
   (b) -functional error  
   (c) interface error  
   (d) coding error

   answer: c — interface error

12. **______ is a type of software testing where a group of individuals, usually from within the organization, use the software in a simulated or controlled environment to uncover defects.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Alpha Testing  
   (b) User Acceptance Testing  
   (c) Beta Testing  
   (d) Regression Testing

   answer: a — Alpha Testing  
   explanation: Alpha testing is done in-house by the organisation's own people in a controlled environment before release to customers.

13. **Which of the following testing techniques includes how well the user will understand and interact with the system?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Alpha Testing  
   (b) User Acceptance Testing  
   (c) Beta Testing  
   (d) Usability Testing

   answer: d — Usability Testing  
   explanation: Usability testing measures how easily real users understand, learn and operate the interface.

14. **______ testing is a testing technique where the actual data verified in the real environment.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Regression Testing  
   (b) Alpha Testing  
   (c) Beta Testing  
   (d) None of the above

   answer: c — Beta Testing  
   explanation: Beta testing puts the software in the hands of real users with real data in their own environment.

15. **Which of the below testing is related to Non-functional testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Unit testing  
   (b) Black-box testing  
   (c) Performance testing  
   (d) None of the above

   answer: c — Performance testing  
   explanation: Performance testing measures speed, stability and resource use — qualities of how the system works, not what it does.

16. **Which of the following testing is also called Acceptance testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Beta testing  
   (b) White-box testing  
   (c) Grey box testing tab  
   (d) Alpha testing

   answer: a — Beta testing  
   explanation: Beta testing is carried out by actual users in their own environment to decide whether the product is acceptable.

17. **Which is the correct definition of BUG?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) A difficult syntax error in a program  
   b) A logical error in a program  
   c) Documenting programs  
   d) All of the above

   answer: b — A logical error in a program  
   explanation: A bug is a defect that makes the program behave incorrectly; a syntax error is caught by the compiler instead.

18. **Which of the following is the appropriate set of test cases, (A, B) when the part of a program shown is tested by decision condition coverage (branch coverage)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*
   ```c
   if(A OR B) X = X+1;
   else X = X-1;
   ```
   a. {(False, True)}  
   b. {(False, True), (*True, False), (True, True)}  
   c. {(False, True), (True, False)}  
   d. {(False, False), (True, True)}

   answer: d — {(False, False), (True, True)}  
   explanation: Branch coverage needs the condition to evaluate both ways: (F,F) makes A OR B false and (T,T) makes it true.

19. **Software goes through a phase in which errors are verified and studied on simulated user environments. This is referred as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
   a) Alpha testing  
   b) Beta testing  
   C) Gamma testing  
   d) Delta testing

   answer: a — Alpha testing  
   explanation: Alpha testing takes place in a simulated environment at the developer's site before the software reaches real users.

20. **Modified software goes through a phase where it is tested in the user’s site or live environment. This is referred as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)]*  
   a) Alpha testing  
   b) Beta testing  
   c) Gamma testing  
   d) Delta testing

   answer: b — Beta testing  
   explanation: Beta testing runs at the customer's site in the live environment.

21. **________ is an integration testing that is commonly used when software products are being developed. It is designed as a pacing mechanism for time-critical project, allowing the software team to assess its project on a frequent basis.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*  
   a) Unit testing  
   b) Function testing  
   c) Regression testing  
   d) Smoke testing

   answer: d — Smoke testing  
   explanation: Smoke testing integrates and exercises the build frequently to confirm the core functions still work, acting as a project pacing mechanism.

22. **কোন Testing দিয়ে Input-Output ঠিক আছে কিনা বুঝা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) Black-box Testing  
   B) Integration Testing  
   C) White-box testing  
   D) Load Testing

   answer: A — Black-box Testing  
   explanation: Black-box testing feeds inputs and checks outputs against the specification without looking inside the code.

23. **Modified software goes through a phase where it is tested at the user's site or live environment. This is referred to as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   (a) Alpha testing  
   (b) Beta testing  
   (c) Gamma testing  
   (d) Delta testing

   answer: b — Beta testing  
   explanation: **Beta testing** is done by real users at their own site or live environment, before final release. **Alpha testing** is done at the developer's site by internal testers. Gamma and delta testing are not standard testing phases.

24. **________ is the final stage of the testing process conducted before software release. This is referred as:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*  
   a) Alpha testing  
   b) Beta testing  
   c) Gamma testing  
   d) Delta testing

   answer: c — Gamma testing  
   explanation: Gamma testing is the final stage of testing, done just before the software is released, to check that the product is ready for release; it usually skips the in-house testing activities.

   Alpha testing happens earlier at the developer's site when development is about to complete, and minor design changes can still be made after it. Beta testing is done by real users at their own sites before release.

25. **Which kind of software testing strategy starts with testing the fundamental components first?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) Top-down testing  
   B) Bottom-up testing  
   C) Stress Testing  
   D) Back to Back testing

   answer: B — Bottom-up testing  
   explanation: Bottom-up starts with the lowest-level modules and works upward, using drivers to call them.

26. **Testing of software with actual data and in actual environment is known as?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419]*  
   (a) Regression testing  
   (b) Beta testing  
   (c) Alpha testing  
   (d) None of these

   answer: b — Beta testing

27. **Which kind of software testing strategy starts with testing the fundamental components first?** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 419]*  
   (a) Top-down testing  
   (b) Bottom-up testing  
   (c) Stress testing  
   (d) Back to back testing

   answer: b — Bottom-up testing

28. **Testing of software with actual data and in actual environment is known as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) Regression testing  
   B) Beta testing  
   C) Alpha testing  
   D) None of these

   answer: B — Beta testing  
   explanation: Beta testing uses real data in the real operating environment at the user's site.

29. **A Non-Functional Software testing is done to check if the user interface is easy to use and understand-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) Security Testing  
   B) Unit testing  
   C) Block Box Testing  
   D) Usability Testing

   answer: D — Usability Testing  
   explanation: Usability testing evaluates how easy the interface is to learn and use.

30. **The name of the testing which is done to make sure the existing features are not affected by new changes** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) Recursive testing  
   B) Regression testing  
   C) Whitebox testing  
   D) Unit testing

   answer: B — Regression testing  
   explanation: Regression testing re-runs existing tests after a change to confirm nothing that used to work has broken.

31. **Test case is written by-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Tester  
   B) Developer  
   C) Test Engineer  
   D) Designer

   answer: A — Tester  
   explanation: The tester (test engineer) designs and writes the test cases from the requirements; option C names the same role.

32. **testing is performed without knowledge of the internal implementation?** *[49th Special BCS nipu bhai mcq 419], [49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) White box  
   (b) Black box  
   (c) Unit  
   (d) Integration

   answer: b — Black box  
   explanation: White box: Requires full knowledge of the software's internal code, logic, and structure. Black box: Focuses solely on inputs and outputs without knowing the internal implementation. Unit: Validates the smallest individual parts of the application, such as functions or classes. Integration: Checks how different modules or units work together as a combined group.

## SDLC Models (26)

1. **Which document records IT incidents and their resolutions?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Purchase requisition  
   B) User manual  
   C) Incident register  
   D) Attendance sheet

   answer: C — Incident register  
   explanation: An incident register/log records reported incidents, actions taken, ownership, and resolution details.

2. **Which maintenance activity is appropriate when a bank must comply with a new regulatory requirement?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Corrective  
   B) Adaptive  
   C) Perfective  
   D) Preventive

   answer: B — Adaptive  
   explanation: Adaptive maintenance modifies a system to work with a changed environment, regulation, or external requirement.

3. **In the Software Development Life Cycle (SDLC), which phase primarily identifies user needs and system requirements?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Requirements analysis  
   (b) Coding  
   (c) Deployment  
   (d) Maintenance

   answer: a — Requirements analysis  
   explanation: The Requirements Analysis phase primarily identifies user needs and system requirements. During this phase, developers and system analysts determine: ▪ What the users need. ▪ What the system should do. ▪ Functional and non-functional requirements. ▪ System constraints and expectations.

4. **In Scrum, a fixed-length iteration that produces a potentially shippable increment is called a:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Backlog  
   (b) Sprint  
   (c) Epic  
   (d) Burndown

   answer: b — Sprint  
   explanation: In Scrum, a sprint is a fixed-length development cycle during which the team works to produce a potentially shippable product increment. A Sprint has a fixed duration (usually 1–4 weeks). The team completes selected Product Backlog items. Each Sprint aims to produce a usable product increment.

5. **Which development model emphasizes short iterations and frequent feedback?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Waterfall  
   (b) Agile  
   (c) Big bang  
   (d) Pure maintenance

   answer: b — Agile  
   explanation: Agile development model emphasizes short iterations, continuous improvement, collaboration, and frequent feedback from customers or stakeholders. At the end of each iteration, a working product increment is reviewed by stakeholders, allowing the team to gather frequent feedback and adapt quickly to changing requirements.

6. **Which model is known as linear sequential model?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Agile  
   (b) Spiral  
   (c) Waterfall  
   (d) V-Model

   answer: c — Waterfall  
   explanation: Waterfall = Linear Sequential Model. Each phase must be completed before moving to the next and returning to previous stages is difficult. Each phase (Requirements, Design, Coding, Testing, Deployment) must be 100% completed before the subsequent phase can begin. Agile = Iterative model. Spiral = Iterative development + risk analysis. V-Model = Verification + Validation Model.

7. **Which of the following is a key principle of "Agile" project management?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Detailed documentation is more important than working software  
   (b) Following a plan is more important than responding to change  
   (c) Iterative development and customer collaboration  
   (d) Contract negotiation is the primary goal

   answer: c — Iterative development and customer collaboration  
   explanation: Agile = iterative + collaboration. Agile is a way of developing software where you: Build a small part → get feedback → improve it → build the next part → repeat. Instead of trying to build the entire project at once, you develop it in small steps. Agile = iterative + collaboration.

8. **Which of the following explains a Sprint in Scrum methodology?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) A daily meeting for review and planning  
   (b) A fixed-length period to develop a product increment  
   (c) A self-organizing team responsible for development  
   (d) A list of tasks to be completed

   answer: b — A fixed-length period to develop a product increment  
   explanation: Scrum is an agile framework for managing work in short iterations. A **Sprint** is a time-boxed iteration of fixed length (usually one to four weeks) in which the team builds a usable product increment.

   (a) is the Daily Scrum, (c) is the Scrum (development) team, and (d) is the backlog.

9. **Key disadvantage of the sequential waterfall model is:** *[49th Special BCS nipu bhai mcq 419], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Lack of documentation  
   (b) Overlapping phases  
   (c) Lack of client feedback  
   (d) Too many prototypes

   answer: c — Lack of client feedback  
   explanation: \*\*Waterfall Model\*\* Waterfall model is a sequential software development model where development moves through fixed phases one after another, and each phase is completed before the next begins. \*\*Phases:\*\* Requirements → Design → Implementation → Testing → Deployment → Maintenance \*\*Applicable projects:\*\* Waterfall is best for projects with clear, fixed, and well-understood requirements, such as banking systems, government projects, payroll systems, and safety-critical systems. \*\*Disadvantage:\*\* Difficult and costly to make changes later, testing is late, risk is high if requirements are unclear, and customer feedback is limited.

10. **What is the major drawback of waterfall Model?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) It is difficult to manage  
   (b) It requires too many resources  
   (c) It is inflexible and not suitable for changing requirements  
   (d) It lacks proper documentation

   answer: c — It is inflexible and not suitable for changing requirements  
   explanation: Waterfall freezes each phase before the next begins, so a late requirement change means going back through everything.

11. **How many steps in waterfall model?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*  
   (a) 5  
   (b) 6  
   (c) 7  
   (d) 8

   answer: b — 6  
   explanation: The usual phases are requirement analysis, system design, implementation, integration and testing, deployment and maintenance.

12. **Which of the following is an appropriate category of system maintenance performed for the purpose of modifying the system to cope with changes in the software environment?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Preventive maintenance  
   b) Corrective maintenance  
   c) Adaptive maintenance  
   d) Perfective maintenance

   answer: c — Adaptive maintenance  
   explanation: Adaptive maintenance changes the software so it keeps working when the operating system, hardware or environment changes.

13. **A branch office, location or other data processing centers, where a newly developed system is used under normal operating conditions for several months, to test it, is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Beta test data  
   b) String test data  
   c) Alpha test data  
   d) System test data

   answer: a — Beta test data  
   explanation: Running the new system at a real branch under normal conditions for months is beta testing with live data.

14. **________ is natural language statements that look like programming code.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) Source code  
   B) Object code  
   C) Pseudo code  
   D) IPO chart

   answer: C — Pseudo code  
   explanation: Pseudocode expresses the algorithm in plain language shaped like code, without any particular language's syntax.

15. **The process of making object code form one system work on another type of system is called ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   A) Porting  
   B) Designing  
   C) Developing  
   D) Coding

   answer: A — Porting  
   explanation: Porting adapts software so it runs on a different platform or architecture.

16. **Programmers being roughly out the logic they will use in the ________ stage of software SDLC.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   A) Design  
   B) Development  
   C) Implementation  
   D) Testing

   answer: A — Design  
   explanation: The logic and structure of the program are worked out in the design phase, before any code is written.

17. **Waterfall model phase in which system design is prepared and this system design helps is specifying system requirements and define overall system architecture is-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)]*  
   A) planning  
   B) modeling  
   C) construction  
   D) communication

   answer: B — modeling  
   explanation: The modeling phase produces the system design and architecture from the gathered requirements.

18. **Method used in writing and design of a program is termed as-** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Bottom-up method  
   B) top-down method  
   C) split method  
   D) None of these

   answer: B — top-down method  
   explanation: Top-down design starts from the overall problem and refines it stepwise into smaller modules.

19. **Which of the following is a project scheduling method that can be applied to software development?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) PERT  
   B) CPM  
   C) Both A & B  
   D) CMM

   answer: C — Both A & B  
   explanation: PERT and CPM are both network scheduling techniques used to plan and track software projects.

20. **Program background, program functions and computing requirements are part of-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) decision box  
   B) statement box  
   C) operations detail  
   D) none of these

   answer: C — operations detail  
   explanation: Background, functions and computing requirements together describe how the program operates.

21. **Which of the following is not a Software Development Life Cycle Phase?** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 395], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) Test Closure  
   B) Coding  
   C) Testing  
   D) None of these

   answer: A — Test Closure  
   explanation: Test closure belongs to the testing life cycle (STLC), not to the SDLC phases of requirements, design, coding, testing and maintenance.

22. **Waterfall model phase in which system design is prepared and this system design helps in specifying system requirements and define overall system architecture is** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   (a) planning  
   (b) modeling  
   (c) construction  
   (d) communication

   answer: b — modeling  
   explanation: In Pressman's generic waterfall framework the phases are communication, planning, **modeling**, construction and deployment. The modeling phase is where analysis and design are done: the system design is prepared and the overall architecture is defined. Construction is coding and testing, and communication is gathering requirements from the customer.

23. **Which of the following requires the most time in SDLC?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 395], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 419], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Requirement Analysis  
   B) Testing  
   C) Deployment  
   D) Design

   answer: B — Testing  
   explanation: Testing runs across unit, integration, system and acceptance levels with repeated defect fixing, so it consumes the largest share of effort.

24. **In which model prototype can be developed?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Unified Process  
   B) Waterfall Model  
   C) Evolutionary-model  
   D) All of the above

   answer: C — Evolutionary-model  
   explanation: The evolutionary (prototyping) model builds a working prototype early and refines it with user feedback; waterfall has no prototype stage.

25. **In Agile, backlog refers to the list of:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) completed tasks  
   (b) pending bugs  
   (c) features and tasks to be developed  
   (d) rejected requirements

   answer: c — features and tasks to be developed  
   explanation: In Agile, the backlog is a prioritized list of features, tasks, improvements, and requirements that need to be developed in the project. It helps the team decide \*\*what to work on next\*\* during upcoming sprints.

26. **In Agile, software is delivered:** *[49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) at the end of the project  
   (b) in small incremental iterations  
   (c) after complete documentation  
   (d) only when all features have been implemented

   answer: b — in small incremental iterations  
   explanation: Agile model is a continuous iteration of development and testing in the software development process.

## Software Design & Metrics (16)

1. **Which architecture allows application components to scale independently?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Monolithic architecture  
   B) Two-tier architecture  
   C) Microservices architecture  
   D) Multi-tier architecture

   answer: C — Microservices architecture  
   explanation: Microservices divide an application into independently deployable services that can be scaled separately.

2. **Which architecture decomposes an application into small, independently deployable services?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Microservices  
   (b) Monolithic  
   (c) Layered  
   (d) Peer-to-peer

   answer: a — Microservices  
   explanation: Microservices: Small, independently deployable services. Monolithic: Entire application is built as one unit. Layered: Application is organized into logical layers. Peer-to-peer: Systems communicate directly without a central server.

3. **A control-flow graph (one connected component) has 14 edges and 11 nodes. Its cyclomatic complexity is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5  
   explanation: Cyclomatic Complexity = Edges − Nodes + 2 × Connected Components. V(G) = E − N + 2P = 14 − 11 + 2(1) = 3 + 2 = 5

4. **A good software design should have:** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) High cohesion and low coupling  
   (b) Low cohesion and low coupling  
   (c) High cohesion and high coupling  
   (d) Low cohesion and high coupling

   answer: a — High cohesion and low coupling
   explanation: Modules should be internally focused and minimally dependent on each other.

5. **What is a key characteristic of microservices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) Single executable for all functions  
   (b) Independent deployment  
   (c) One shared process  
   (d) No network communication

   answer: b — Independent deployment  
   explanation: \*\*Microservices\*\* are small, loosely coupled services that can be developed, deployed, and scaled independently of one another. Each service typically handles a specific business function.

6. **Which UML diagram is primarily used to represent the interactions between users and a software system?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Class Diagram  
   (b) Sequence Diagram  
   (c) Use Case Diagram  
   (d) Activity Diagram

   answer: c — Use Case Diagram
   explanation: Use case diagrams show actors (users) and the functions of the system they use.

7. **Which principle is followed during user interface design?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) High coupling  
   (b) User-centered design  
   (c) sequential processing  
   (d) Cost optimization

   answer: b — User-centered design  
   explanation: ▪ \*\*User-centered design:\*\* UI is designed based on the \*\*users' needs, preferences, and\*\* ease of use. ▪ \*\*High coupling\*\* is a software engineering term that describes highly dependent code modules, which is generally avoided. ▪ \*\*Sequential processing\*\* relates to how computer hardware or software processes tasks, not interface design. ▪ \*\*Cost optimization\*\* is a business or project management goal, not a specific UI design principle.

8. **Cyclomatic complexity is a software metric used in _____** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)]*  
   (a) White box testing  
   (b) Black box testing  
   (c) Grey box testing  
   (d) None of these

   answer: a — White box testing  
   explanation: Cyclomatic complexity counts the independent paths through the code, so it needs the internal structure — white box.

9. **In a class definition with 10 methods, to make the class maximally cohesive number ofconnections required among the methods are-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899]*  
   (a) 90  
   (b) 100  
   (c) 10  
   (d) 45

   answer: d — 45  
   explanation: Maximum cohesion means every method is connected to every other, giving n(n-1)/2 = 10×9/2 = 45 connections.

10. **The degree of interaction between two modules is known as-** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Cohesion  
   b) Strength  
   c) Inheritance  
   d) Coupling

   answer: d — Coupling  
   explanation: Coupling measures how much two modules depend on each other; cohesion measures how focused one module is internally.

11. **Assuming the existence of a start and end nodes for a program graph (PG), the total number of Paths is equivalent to _______ set of test data required to test software.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 939]*  
   (a) Minimum  
   (b) Maximum  
   (c) Optimum  
   (d) Supreme

   answer: a — Minimum  
   explanation: In a program graph (control flow graph) with a start node and an end node, the number of independent paths is given by the **cyclomatic complexity**, V(G) = E - N + 2. Each independent path needs at least one test case, so this number is the **minimum** set of test data needed to execute every independent path (basis path testing). More tests can be added, so it is not a maximum.

12. **In software development, value adjustment factors include the following among others:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 936], [nipu bhai mcq 414]*  
   (a) the criticality of the performance and reusability of the code  
   (b) number of lines of code in the software.  
   (c) number of technical manpower and hardware costs  
   (d) time period available and the level of user friendliness

   answer: a — the criticality of the performance and reusability of the code  
   explanation: Function point analysis adjusts the raw count using 14 general system characteristics such as performance, reusability and complexity.

13. **________ is qualitative measure that refers to the number of connections between a ‘calling’ and a ‘called’ module and the complexity of these connections.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   a) Coupling  
   b) Cohesion  
   c) Both A and B  
   d) None of them

   answer: a — Coupling  
   explanation: Coupling describes how many connections exist between a calling and a called module and how complex those connections are.

14. **ISO 9126 quality factors consist of –** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   a) process-ability, consistency, usefulness, adaptability, rationality and transportability  
   b) functionality, reliability, effectiveness, usability, maintainability and portability  
   c) functionality, consistency, effectiveness, adaptability, maintainability and transportability  
   d) None of them.

   answer: b — functionality, reliability, effectiveness, usability, maintainability and portability  
   explanation: ISO 9126 lists six characteristics: functionality, reliability, usability, efficiency (effectiveness), maintainability and portability.

15. **Method used in writing and designed of a program is termed as** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 419]*  
   (a) bottom-up method  
   (b) top-down method  
   (c) split method  
   (d) None of these

   answer: b — top-down method

16. **DFD stands for-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) data file disk  
   B) data flow diagram  
   C) disk flat database  
   D) disk file database

   answer: B — data flow diagram  
   explanation: A DFD shows how data moves between processes, stores and external entities.

## Software Engineering Fundamentals (9)

1. **What does ACT stands for in In Boehm model for software maintenance?** *[nipu bhai mcq 424], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Actual change track  
   (b) Annual change track  
   (c) Annual change traffic  
   (d) Actual change traffic

   answer: c — Annual change traffic
   explanation: In Boehm's maintenance model, ACT = Annual Change Traffic, the fraction of code changed in a year.

2. **Which of the following tools is primarily used for version control?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Docker  
   (b) Git  
   (c) Jenkins  
   (d) Eclipse

   answer: b — Git  
   explanation: a Docker → Application-কে containerize ও run করতে ব্যবহৃত হয়। (b) Git → Source code-এর version control ও change tracking করতে ব্যবহৃত হয়। (c) Jenkins → CI/CD automation এবং build/deployment-এর জন্য ব্যবহৃত হয়। (d) Eclipse → IDE, মূলত programming/code development-এর জন্য ব্যবহৃত হয়।

3. **Which Git command is used in file local repository?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) git clone  
   (b) git init  
   (c) git push  
   (d) git pull

   answer: b — git init  
   explanation: git init is used to initialize a brand new, empty \*\*local Git repository\*\* directly within an existing project or directory on your local file system. It sets up the hidden .git folder required to track your project files locally.

4. **Which tool is used for version control?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Git  
   (b) Jenkins  
   (c) Docker  
   (d) Maven

   answer: a — Git  
   explanation: Git : Tool used to track changes in source code and manage versions. Jenkins: Used for continuous integration and automation. Docker: Used to create and run applications in containers. Maven: Used for project build and dependency management

5. **Source code translation and Program modularization are the activities of** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) Reverse engineering  
   (b) Forward engineering  
   (c) Reengineering  
   (d) Testing

   answer: b — Forward engineering  
   explanation: Forward engineering = code development. Reverse engineering = understand the old system (extract design from code) Forward engineering = build a new system (go forward, from design to code) Reengineering = \*\*reverse engineering + forward engineering combined\*\* Í first understand the old system, then rebuild/restructure it into an improved version. Testing = Simply the process of running the program to finding bugs/issues

6. **The main goal of project scheduling is to:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) minimize coding error  
   (b) allocate resources & set deadlines  
   (c) test software early  
   (d) improve documentation quality

   answer: b — allocate resources & set deadlines  
   explanation: The main goal of project scheduling is to determine: ▪ What tasks need to be done ▪ When each task should be completed ▪ Who/resources will be assigned to each task ▪ Deadlines for completing the project Project Scheduling ↓ Allocate Resources + Set Deadlines

7. **Type of software which is designed for users to customize programs is** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419]*  
   (a) freeware  
   (b) shareware  
   (c) macros  
   (d) none of these

   answer: c — macros

8. **Alpha-Beta pruning can: ?** *[49th Special BCS nipu bhai mcq 419]*  
   (a) change the final minimax result  
   (b) Only reduces the number of nodes evaluated  
   (c) increase the depth of the tree  
   (d) Increase the branching factor

   answer: b — Only reduces the number of nodes evaluated

9. **Adaptive maintenance is required when:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) errors are found in software  
   (b) user requirements are stable  
   (c) documentation is missing  
   (d) the environment such as OS, hardware changes

   answer: d — the environment such as OS, hardware changes  
   explanation: Adaptive maintenance is performed to keep software usable in a changed environment. Examples include updates due to: New operating systems Hardware upgrades New software dependencies

## Design Patterns (5)

1. **Which pattern ensures a class has only one instance with a global access point?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Factory Method  
   (b) Builder  
   (c) Singleton  
   (d) Decorator

   answer: c — Singleton  
   explanation: The Singleton pattern ensures that a class has only one instance. It provides a global access point to that instance. Example: A logging system or configuration manager.

2. **In the Model-View-Controller (MVC) architecture used in web applications, which component is responsible for handling HTTP requests such as GET and POST?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Model  
   (b) View  
   (c) Controller  
   (d) Both Model and View

   answer: c — Controller  
   explanation: MVC (Model–View–Controller) is a software design pattern that divides a web application into three main components: | Component | Responsibility | |---|---| | Model | Handles data and database logic | | View | Manages the user interface (UI) | | Controller | Handles user requests and application flow | \*\*The Controller is responsible for:\*\* - Handling HTTP requests such as GET, POST, PUT, and DELETE - Processing user input - Calling the appropriate business logic - Managing communication between the Model and the View In simple terms, the Controller acts as an intermediary that receives user requests, interacts with the Model to process data, and then returns the result through the View.

3. **Design pattern for hierarchical structure is ______** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Structure chart  
   (b) DFD  
   (c) ERD  
   (d) UML

   answer: a — Structure chart  
   explanation: A structure chart shows the program broken into modules arranged as a hierarchy of callers and called modules.

4. **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Factory  
   B) List  
   C) Queue  
   D) All of these

   answer: A — Factory  
   explanation: Factory is a creational design pattern; list and queue are data structures, not patterns.

5. **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   A) List  
   B) Queue  
   C) Factory  
   D) All of above

   answer: C — Factory  
   explanation: The Factory pattern creates objects without naming the exact class, which is a design pattern rather than a data structure.

## Cost Estimation & COCOMO (4)

1. **Which of the following is an appropriate definition of earned value in project management?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Work completed measured in terms of budget authorized for that work  
   (b) A time-phased budget estimating total project cost  
   (c) The authorized budget for planned work  
   (d) Actual cost incurred for performed work

   answer: a — Work completed measured in terms of budget authorized for that work  
   explanation: **Earned value (EV)**, formally the Budgeted Cost of Work Performed (BCWP), measures the "worth" of the work done so far by expressing physical progress in terms of the originally authorized budget for that work.

   - (b) and (c) describe planned value / the performance baseline (BCWS).
   - (d) is the actual cost (ACWP).

2. **Which of the following explains the COCOMO model in software estimation?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Effort and duration estimated from software size  
   (b) Effort estimated from duration  
   (c) Size and duration estimated from effort  
   (d) Size and effort estimated from duration

   answer: a — Effort and duration estimated from software size  
   explanation: **COCOMO (Constructive Cost Model)** is an algorithmic cost estimation model that predicts the effort, cost and schedule (duration) of a software project from its **size**, measured in KLOC (thousands of lines of code).

   In basic COCOMO: Effort = a × (KLOC)^b person-months, and Duration = c × (Effort)^d months.

3. **Which one is used for Software development project scheduling?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Pie chart  
   (b) Bar chart  
   (c) Gantt chart  
   (d) All of the above

   answer: c — Gantt chart  
   explanation: A Gantt chart shows each task as a horizontal bar on a calendar, so it displays the schedule, the durations and the overlaps of a software project at a glance.

4. **There are 32 kilo lines of code of an organic software. The normal development time (in months) using COCOMO model:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) 6  
   (b) 7  
   (c) 14  
   (d) 21

   answer: c — 14  
   explanation: For organic mode COCOMO gives effort E = 2.4 × (KLOC)^1.05 = 2.4 × 32^1.05 ≈ 91 person-months, and development time TDEV = 2.5 × E^0.38 = 2.5 × 91^0.38 ≈ 14 months.

## Software Quality & Reliability (3)

1. **Which of the following is the appropriate description of a hot site in a backup configuration?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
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

2. **Which of the following is an example of a fail-safe concept for improving the security and reliability of an information system?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Even when the user performs an incorrect operation, a problem does not occur in the system.  
   (b) Even when there is a partial system fault, the required functions of the overall system are maintained.  
   (c) When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  
   (d) When a system failure occurs, processing is continued by switching to a standby system.

   answer: c — When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  
   explanation: **Fail-safe** means that when a failure occurs, the system stops or moves to a safe state to prevent damage, data loss or danger.

   **Examples:** an elevator stopping safely when a fault occurs; a machine shutting down automatically when it overheats.

   The other options describe related ideas: (a) is *fool-proof*, (b) is *fail-soft / fault-tolerant*, and (d) is *fail-over*.

3. **Which of the following describes a fail-over system?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) When a device fails, the system automatically switches to another standby system.  
   (b) The system can detect and correct single-bit memory errors.  
   (c) The system can perform rollback recovery after transaction failure.  
   (d) The system stops safely to avoid further damage.

   answer: a — When a device fails, the system automatically switches to another standby system.  
   explanation: A **fail-over** system keeps the service running when a component fails by automatically switching to a backup (standby) system.

   (b) describes ECC memory, (c) describes transaction recovery, and (d) describes a *fail-safe* system.

## Software Requirements Engineering (2)

1. **Which one is an example of non-functional properties of a software system?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Coding  
    খ) Debug  
    গ) Security  
    ঘ) Proto

    answer: গ — Security  
    explanation: `Security` (নিরাপত্তা), Performance, Usability ইত্যাদি সফটওয়্যার সিস্টেমের Non-Functional Requirement/Property-এর উদাহরণ।

2. **If every requirement can be checked by a cost-effective process, then software requirement specification (SRS) is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 898]*  
   (a) Complete  
   (b) Traceable  
   (c) Verifiable  
   (d) Modifiable

   answer: c — Verifiable  
   explanation: An SRS is verifiable when every requirement can be checked by a finite, cost-effective process such as a test or an inspection.
