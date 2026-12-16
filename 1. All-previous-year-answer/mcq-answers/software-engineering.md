<!-- TOC START -->
**Table of Contents** — 8 subtopics · 105 questions

- [Software Testing (32)](#software-testing-32)
- [SDLC Models (29)](#sdlc-models-29)
- [Software Design & Metrics (17)](#software-design--metrics-17)
- [Software Engineering Fundamentals (10)](#software-engineering-fundamentals-10)
- [Design Patterns (6)](#design-patterns-6)
- [Cost Estimation & COCOMO (4)](#cost-estimation--cocomo-4)
- [Software Quality & Reliability (4)](#software-quality--reliability-4)
- [Software Requirements Engineering (3)](#software-requirements-engineering-3)

<!-- TOC END -->

---

## Software Testing (32)

1. **Testing performed to decide whether a system meets the customer's requirements and can be accepted is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Acceptance testing  
   (d) Regression testing

   answer: c — Acceptance testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Acceptance testing.** Acceptance testing checks whether the finished system meets the customer's business requirements, so the customer can decide to *accept* it and allow release.

   Acceptance testing is the **last level** of testing. It comes after system testing and before the software goes live. The customer, end users or business people run it, usually with real business scenarios. They are not looking at the code. They only ask one question: "Does this software do what we asked for?" If the answer is yes, they sign off and the product can be released.

   **Why the other options are wrong:**
   - (a) Unit testing checks one small piece of code (a function or class) on its own. It is done by developers, not by the customer.
   - (b) Integration testing checks whether combined modules talk to each other correctly through their interfaces.
   - (d) Regression testing re-runs old tests after a change to make sure nothing that used to work is now broken.

   **Remember for the exam:**

   | Level | What it checks | Usually done by |
   |---|---|---|
   | Unit | One function, method or class alone | Developers |
   | Integration | Interfaces and data flow between combined modules | Developers / testers |
   | System | The whole finished system against all requirements | Independent test team |
   | Acceptance | Whether the customer's needs are met, so the product can be accepted | Customer / end users |

   - Order of the levels: Unit → Integration → System → Acceptance.
   - Types of acceptance testing: User Acceptance Testing (UAT), Business (BAT), Contract (CAT), Regulatory (RAT), Operational (OAT), **Alpha** and **Beta** testing.
   - Acceptance testing is a form of *validation* ("are we building the right product?").

   </blockquote>
   </details>

2. **Which testing level verifies interactions between integrated software components?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 785]*  
   (a) Unit testing  
   (b) Integration testing  
   (c) Stress testing  
   (d) Acceptance testing

   answer: b — Integration testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Integration testing.** Integration testing checks how separately built units work **together** — whether they call each other and pass data correctly once they are joined.

   A big program is made of many modules. Each module may pass its own unit test, yet the program can still fail when the modules are joined. One module may send data in the wrong format, call a function with the wrong arguments, or expect a different return value. Integration testing is the level that looks for exactly these problems. It sits between unit testing and system testing.

   ![Four levels of software testing stacked from bottom to top: unit testing, integration testing, system testing and acceptance testing](images/software-engineering-levels-of-testing.webp)
   *Figure: Levels of software testing. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Unit testing tests one unit alone, often with fake helpers called stubs, so it cannot see interaction problems.
   - (c) Stress testing is a non-functional test. It pushes the system beyond its normal load to see when and how it breaks.
   - (d) Acceptance testing is the final check by the customer against business requirements, not a check of module-to-module links.

   **Remember for the exam:**
   - Integration testing finds **interface errors**.
   - Approaches: **Big-Bang** (join everything at once), **Top-down** (start from the top module, use *stubs*), **Bottom-up** (start from the lowest modules, use *drivers*), **Sandwich/Hybrid** (both together).
   - A *stub* stands in for a called (lower) module; a *driver* stands in for a calling (upper) module.
   - Order of levels: Unit → Integration → System → Acceptance.

   </blockquote>
   </details>

3. **What is a Bug?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) A type of computer hardware  
   (b) An error or defect in a software program  
   (c) A computer virus only  
   (d) A programming language

   answer: b — An error or defect in a software program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) An error or defect in a software program.** A *bug* is a flaw in software that makes it give a wrong result, behave unexpectedly, or not do what its requirements say.

   When a programmer makes a mistake (for example, uses `<` where `<=` was needed), that mistake stays in the code as a flaw. When the program runs, the flaw can produce a wrong answer or a crash. That flaw is called a bug. The process of finding and removing bugs is called **debugging**. Bugs live in software, not in hardware.

   **Why the other options are wrong:**
   - (a) A bug is not a piece of hardware. It is a fault in a program.
   - (c) A virus is a harmful program written on purpose. A bug is usually an accidental mistake. A virus is not "only" what a bug means.
   - (d) A bug is not a programming language; C, Java and Python are languages.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Error / Mistake | The human mistake made by the programmer |
   | Defect / Bug / Fault | The flaw that the mistake leaves in the code |
   | Failure | What the user sees when the defect runs: wrong output or a crash |

   - Debugging = finding and fixing bugs. Testing = showing that bugs exist.
   - A defect that reaches the end customer and shows up there is called a *failure*.
   - The word "bug" became popular after a real moth was found stuck in the Harvard Mark II computer in 1947.

   </blockquote>
   </details>

4. **Which test ensures that interfaces and linkages between software modules work properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Functional test  
   (b) Integration test  
   (c) Performance test  
   (d) Unit test

   answer: b — Integration test  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Integration test.** An integration test checks the **interfaces** (the connection points) between modules — that one module calls another correctly and the data passed between them is right.

   An *interface* is the agreed way two modules talk: function names, parameters, return values, messages or shared data. After each module passes its own unit test, the modules are joined step by step. Integration testing then checks the links. For example, it checks that the "cart" module sends the right order details to the "payment" module, and that the payment module's reply is understood.

   ![A layered application from client to controller, service, repository and database, with integration tests attached to each link between layers](images/software-engineering-integration-testing-layered-app.webp)
   *Figure: Integration tests check the links between components. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) A functional test checks whether a feature gives the correct output for an input, as the requirement says. It is not about the links inside.
   - (c) A performance test measures speed, response time and behaviour under load.
   - (d) A unit test checks one module alone, so it cannot test the linkage between modules.

   **Remember for the exam:**
   - Integration testing is done **after unit testing and before system testing**.
   - Its main target: **interface errors**.
   - Top-down integration uses **stubs**; bottom-up integration uses **drivers**.
   - Big-Bang integration joins all modules at once, which makes it hard to find where a fault is.

   </blockquote>
   </details>

5. **Which one is not a focus of white box testing method?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Code coverage  
   (b) Data flow and variable  
   (c) User perspective  
   (d) Code logic and flow

   answer: c — User perspective  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) User perspective.** White box testing looks *inside* the code, so it focuses on code logic, code coverage and data flow. Looking at the software only from the user's point of view is the job of black box testing.

   *White box testing* (also called structural, glass box or clear box testing) means the tester can see the source code. Test cases are designed from the program's internal structure. The tester asks questions such as: "Has every line run at least once?", "Has every `if` been both true and false?", "Is every variable set before it is used?"

   **Why the other options are wrong (they ARE focuses of white box testing):**
   - (a) Code coverage — measuring how many statements, branches or paths the tests have run.
   - (b) Data flow and variables — tracking where each variable is defined and used, to catch errors like using a variable before giving it a value.
   - (d) Code logic and flow — checking decisions, loops and paths inside the program.

   **Remember for the exam:**

   | | White box | Black box |
   |---|---|---|
   | Other names | Structural, glass box, clear box | Behavioural, functional, closed box |
   | Tester sees code? | Yes | No |
   | Based on | Internal code structure | Requirements / specification |
   | Main techniques | Statement, branch, condition, path coverage; basis path (cyclomatic complexity); loop testing; data flow testing | Equivalence partitioning, boundary value analysis, decision table, state transition |
   | Usually done by | Developers | Testers / users |

   </blockquote>
   </details>

6. **In software testing, which technique is called structural testing?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) Black box  
   (b) Regression  
   (c) System  
   (d) White box

   answer: d — White box  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) White box.** White box testing is also called **structural testing**, because its test cases are built from the internal structure of the program — its code, branches, loops and paths.

   In white box testing the tester knows how the code is written. Using that knowledge, the tester designs inputs so that particular statements, branches and paths run. Because the tests follow the *structure* of the code, the method is called structural testing. Other names are *glass box* and *clear box* testing — you can "see through" the box into the code.

   **Why the other options are wrong:**
   - (a) Black box testing ignores the code and tests only inputs and outputs against the requirements. It is called *functional* or *behavioural* testing, the opposite of structural.
   - (b) Regression testing re-runs old tests after a change. It is a reason for testing, not a structural technique.
   - (c) System testing is a *level* of testing (testing the whole system), not a technique based on code structure.

   **Remember for the exam:**
   - White box = structural = glass box = clear box = open box.
   - Black box = functional = behavioural = closed box.
   - Grey box = partly knows the inside (for example, the database design) but tests from outside.
   - White box techniques: statement coverage, branch (decision) coverage, condition coverage, path coverage, basis path testing using **cyclomatic complexity**, loop testing, data flow testing.
   - Black box techniques: equivalence partitioning, **boundary value analysis**, decision table, cause-effect graph, state transition.

   </blockquote>
   </details>

7. **Integration testing is the process of testing the _____ between two software units or modules.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Performance  
   (b) Functionality  
   (c) Interface  
   (d) Security

   answer: c — Interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Interface.** Integration testing tests the **interface** between two units or modules — the point where one module calls another or passes data to it.

   Think of two modules as two puzzle pieces. Each piece may be perfect on its own (it passed its unit test), but the pieces must also fit together. The place where they join is the *interface*. Problems found here include a wrong number of parameters, a wrong data type, values sent in the wrong order, a misunderstood return value, or timing problems between modules. Integration testing joins the modules and checks these joins.

   **Why the other options are wrong:**
   - (a) Performance (speed and load) is checked by performance, load and stress testing.
   - (b) Functionality against requirements is checked mainly by functional and system testing.
   - (d) Security (protection from attacks and unauthorised access) is checked by security testing.

   **Remember for the exam:**
   - Integration testing → finds **interface errors**; comes after unit testing.
   - **Stub** = a dummy *called* module (used in top-down integration).
   - **Driver** = a dummy *calling* module (used in bottom-up integration).
   - **Big-Bang** = all modules joined at once; simple but faults are hard to locate.
   - **Sandwich / Hybrid** = top-down and bottom-up at the same time, meeting in the middle.
   - Integration testing can be done as black box (testing through interfaces) or white box (looking at the code of the calls).

   </blockquote>
   </details>

8. **Which of the following testing strategy is related to the boundary value analysis?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 419], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 504 (ET: ANZA)]*  
   (a) White-box testing  
   (b) Black box testing  
   (c) White box and black box testing  
   (d) None of these

   answer: b — Black box testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Black box testing.** Boundary value analysis (BVA) is a **black box** test design technique: test inputs are chosen from the edges of the valid input ranges written in the specification, without looking at the code.

   Experience shows that many bugs sit at the *edges* of input ranges. A programmer may write `<` instead of `<=`, so the value exactly on the limit fails. BVA therefore tests the values on and just around each boundary. For example, if an age field accepts 18 to 56, BVA picks values such as 17, 18, 19 and 55, 56, 57. The tester needs only the rule "18 to 56" from the requirements, not the source code — that is why it is black box.

   **Why the other options are wrong:**
   - (a) White box techniques are built from the code itself (statement, branch, path coverage). BVA does not need the code.
   - (c) BVA is classed as a black box technique in standard references, not as both.
   - (d) "None of these" is wrong because black box is correct.

   **Remember for the exam:**
   - Black box techniques: **Equivalence Partitioning (EP)**, **Boundary Value Analysis (BVA)**, Decision Table, Cause-Effect Graph, State Transition.
   - EP divides inputs into groups (valid and invalid) and tests one value from each group.
   - BVA tests the edges of those groups: min−1, min, min+1, max−1, max, max+1 (plus a nominal value).
   - For n input variables, basic BVA gives **4n + 1** test cases; robust BVA (adding min−1 and max+1) gives **6n + 1**.
   - BVA and EP are usually used together.

   </blockquote>
   </details>

9. **Objective of integration testing is to find _____** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 504 (ET: ANZA)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 419]*  
   (a) design error  
   (b)-functional error  
   (c) interface error  
   (d) coding error

   answer: c — interface error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) interface error.** The objective of integration testing is to find errors in the **interfaces** between modules — the faults that appear only when separately tested units are joined together.

   Before integration testing, each unit has already been tested alone (unit testing). So the new risk is in the joins. A module may call another with the wrong parameters, send data in a different format, misread a returned value, or the two may disagree about shared data. These are *interface errors*, and integration testing is designed to catch them.

   **Why the other options are wrong:**
   - (a) Design errors are found mainly by design reviews and inspections, before any code runs.
   - (b) Functional errors (a feature not doing what the requirement says) are the main target of functional and system testing.
   - (d) Coding errors inside one module are the main target of unit testing.

   **Remember for the exam:**

   | Testing level | Main errors it finds |
   |---|---|
   | Unit testing | Coding / logic errors inside one module |
   | Integration testing | **Interface errors** between modules |
   | System testing | Errors against the full functional and non-functional requirements |
   | Acceptance testing | Mismatch with the customer's business needs |

   - Top-down integration → uses **stubs**; bottom-up integration → uses **drivers**.

   </blockquote>
   </details>

10. **______ is a type of software testing where a group of individuals, usually from within the organization, use the software in a simulated or controlled environment to uncover defects.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Alpha Testing  
   (b) User Acceptance Testing  
   (c) Beta Testing  
   (d) Regression Testing

   answer: a — Alpha Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Alpha Testing.** Alpha testing is done **inside the organisation**, by its own developers and testers (sometimes with a few invited users), in a controlled or simulated environment at the developer's site, to find defects before the product goes out to real customers.

   The word *alpha* means "first". It is the first round of acceptance-type testing. Because the people are internal and the environment is the developer's lab, the team can watch the testers, record problems and fix them quickly. Both white box and black box methods may be used.

   **Why the other options are wrong:**
   - (b) User Acceptance Testing (UAT) is done by the customer or end users to decide whether to accept the product. The question stresses "from within the organisation", which points to alpha.
   - (c) Beta testing is done by real, outside users at their own sites in a real environment.
   - (d) Regression testing re-runs old tests after a change to make sure nothing broke. It is not about who tests or where.

   **Remember for the exam:**

   | | Alpha testing | Beta testing |
   |---|---|---|
   | Where | Developer's site | User's / customer's site |
   | Who | Internal staff (developers, QA) | Real external users |
   | Environment | Controlled / simulated (lab) | Real, live environment |
   | Techniques | White box and black box | Mostly black box |
   | When | Before beta | After alpha, just before release |

   - Both alpha and beta are types of **acceptance testing**.
   - Gamma testing is sometimes named as a final check just before release.

   </blockquote>
   </details>

11. **Which of the following testing techniques includes how well the user will understand and interact with the system?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Alpha Testing  
   (b) User Acceptance Testing  
   (c) Beta Testing  
   (d) Usability Testing

   answer: d — Usability Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Usability Testing.** Usability testing checks how easily real users can **understand, learn and use** the system — exactly what the question describes.

   In usability testing, real users are given tasks (for example, "transfer money to another account"). Observers watch where they get confused, how long they take and how many mistakes they make. The aim is to find design problems in the user interface, such as unclear buttons, hidden menus or confusing messages. Usability testing is a type of **non-functional testing**, because it checks *how well* the system serves the user, not *what* the system calculates.

   **Why the other options are wrong:**
   - (a) Alpha testing is internal acceptance testing at the developer's site. Its goal is to find defects in general, not to measure ease of use.
   - (b) User Acceptance Testing checks whether the software meets the customer's business requirements so it can be accepted.
   - (c) Beta testing is done by real users at their own sites to find remaining defects before release.

   **Remember for the exam:**
   - Usability is measured by: **learnability** (how fast a new user learns it), **efficiency** (how fast tasks are done), **memorability**, **errors** (how many mistakes users make) and **satisfaction**.
   - Common methods: think-aloud testing, moderated and unmoderated sessions, A/B testing, eye-tracking.
   - Other non-functional tests: performance, load, stress, security, compatibility, reliability, recovery, portability.

   </blockquote>
   </details>

12. **______ testing is a testing technique where the actual data verified in the real environment.** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Regression Testing  
   (b) Alpha Testing  
   (c) Beta Testing  
   (d) None of the above

   answer: c — Beta Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Beta Testing.** Beta testing is done by real users, using **real data in their own, real environment**, before the final release.

   After alpha testing at the developer's site, the product is given to a limited group of outside users. They install it on their own machines and use it for their daily work. So the data is real, the hardware is real, and the network is real. Any problems they meet are reported back to the developers. This shows how the software behaves outside the lab.

   **Why the other options are wrong:**
   - (a) Regression testing re-runs earlier tests after a change. It says nothing about using real data in a real environment.
   - (b) Alpha testing is done at the developer's site in a controlled, simulated environment, usually by internal staff.
   - (d) "None of the above" is wrong, because beta testing fits.

   **Remember for the exam:**
   - Alpha = developer's site, simulated environment, internal testers.
   - Beta = user's site, **real data, real environment**, real external users; also called *field testing*; mostly black box.
   - Beta comes **after** alpha. Both are types of acceptance testing.
   - A product being beta tested is often released as a "beta version" (open beta = anyone can join; closed beta = invited users only).

   </blockquote>
   </details>

13. **Which of the below testing is related to Non-functional testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Unit testing  
   (b) Black-box testing  
   (c) Performance testing  
   (d) None of the above

   answer: c — Performance testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Performance testing.** Performance testing is **non-functional testing**: it checks *how well* the system works — its speed, response time, stability and resource use — not *what* it does.

   Software testing has two big families. *Functional testing* checks features against the requirements: "Does login accept a correct password?" *Non-functional testing* checks quality attributes: "Does login respond within 2 seconds when 1,000 users log in together?" Performance testing belongs to the second family.

   **Why the other options are wrong:**
   - (a) Unit testing checks that one small piece of code gives the right result. It is functional testing at the lowest level.
   - (b) Black box testing is a *technique* (testing without seeing the code). It is used for both functional and non-functional tests, so it is not specifically non-functional.
   - (d) "None of the above" is wrong, because performance testing fits.

   **Remember for the exam:**

   | Functional testing | Non-functional testing |
   |---|---|
   | Unit, integration, system, smoke, sanity, regression, acceptance | **Performance**, load, stress, volume, scalability, **usability**, security, compatibility, reliability, recovery |
   | Checks *what* the system does | Checks *how well* it does it |

   - **Load testing** = normal and expected peak load.
   - **Stress testing** = load beyond the limit, to see how it breaks and recovers.
   - Load and stress testing are both sub-types of performance testing.

   </blockquote>
   </details>

14. **Which of the following testing is also called Acceptance testing?** *[Pubali Bank Limited Software Quality Assurance 18.03.2023 compact it 42 (ET: N/A)]*  
   (a) Beta testing  
   (b) White-box testing  
   (c) Grey box testing tab  
   (d) Alpha testing

   answer: a — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Beta testing.** Beta testing is done by real end users in their own environment to decide whether the product is acceptable, so it is commonly called **user acceptance testing** in exam keys.

   Acceptance testing is the final testing level. Its job is to let the customer or users decide whether to accept the product. Beta testing fits this idea best: the actual users try the product in real conditions before it is released, and their feedback decides whether it is ready. GeeksforGeeks describes beta testing as one type of User Acceptance Testing (UAT).

   One sentence on ambiguity: alpha testing is *also* listed as a type of acceptance testing (an internal one at the developer's site), but beta is the option most often called "acceptance testing" because it is done by the real users.

   ![The seven types of acceptance testing: UAT, business, contract, regulatory, operational, alpha and beta testing](images/software-engineering-types-of-acceptance-testing.webp)
   *Figure: Types of acceptance testing. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) White box testing is a technique that looks inside the code. Acceptance testing does not look at the code.
   - (c) Grey box testing mixes partial inside knowledge with outside testing. It is a technique, not acceptance testing.
   - (d) Alpha testing is done by internal staff at the developer's site, so it is less directly the "customer accepts it" test.

   **Remember for the exam:**
   - Acceptance testing comes after system testing and before release.
   - Types: UAT, BAT (business), CAT (contract), RAT (regulatory), OAT (operational), alpha, beta.
   - Acceptance testing is **validation** ("are we building the right product?").

   </blockquote>
   </details>

15. **Which is the correct definition of BUG?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) A difficult syntax error in a program  
   b) A logical error in a program  
   c) Documenting programs  
   d) All of the above

   answer: b — A logical error in a program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) A logical error in a program.** A bug is a fault that makes a program run but give a wrong or unexpected result. Among the options, "a logical error in a program" is the closest to this meaning.

   A *logical error* is a mistake in the program's reasoning. The program compiles and runs, but it does the wrong thing — for example, it adds where it should subtract, or a loop stops one step too early. These hidden mistakes are the classic bugs, and finding them is called *debugging*.

   **Why the other options are wrong:**
   - a) A syntax error breaks the grammar of the language (such as a missing semicolon). The compiler finds and reports it at once, and the program does not run at all. A bug is not defined as a "difficult syntax error".
   - c) Documenting programs means writing comments and manuals. It has nothing to do with bugs.
   - d) "All of the above" is wrong because a) and c) are wrong.

   **Remember for the exam:**

   | Error type | When found | Example |
   |---|---|---|
   | Syntax error | At compile time, by the compiler | Missing `;` or bracket |
   | Run-time error | While running; program crashes | Divide by zero, null pointer |
   | Logical error (bug) | Only by testing; program runs but output is wrong | Using `<` instead of `<=` |

   - Error (human mistake) → Defect/Bug (flaw in code) → Failure (wrong behaviour the user sees).
   - Debugging = locating and fixing bugs.

   </blockquote>
   </details>

16. **Which of the following is the appropriate set of test cases, (A, B) when the part of a program shown is tested by decision condition coverage (branch coverage)?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 89 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 947]*
   ```c
   if(A OR B) X = X+1;
   else X = X-1;
   ```
   a. {(False, True)}  
   b. {(False, True), (*True, False), (True, True)}  
   c. {(False, True), (True, False)}  
   d. {(False, False), (True, True)}

   answer: d — {(False, False), (True, True)}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. {(False, False), (True, True)}.** Branch (decision) coverage needs the whole decision `A OR B` to come out **True at least once and False at least once**, so both the `if` branch and the `else` branch run. Only set d does that.

   *Branch coverage* is a white box technique. It requires every branch of every decision to run at least once. Here the decision is `A OR B`, and it has two branches: True → `X = X+1`, False → `X = X-1`. `A OR B` is False only when **both** A and B are False.

   Step 1: Check each set by working out `A OR B` for every pair.

   | Set | Pairs (A, B) | Value of A OR B | Both branches covered? |
   |---|---|---|---|
   | a | (F,T) | T | No — `else` never runs |
   | b | (F,T), (T,F), (T,T) | T, T, T | No — `else` never runs |
   | c | (F,T), (T,F) | T, T | No — `else` never runs |
   | d | (F,F), (T,T) | F, T | **Yes** |

   Step 2: Check condition coverage too. In set d, A takes both F and T, and B takes both F and T. So set d also satisfies **decision/condition coverage** (each condition and the whole decision are both True and False), which is what the question names.

   ![Branch coverage example: two tests make the decision num > 0 true once and false once](images/software-engineering-white-box-branch-coverage.webp)
   *Figure: Branch coverage needs one test for the True branch and one for the False branch. Source: GeeksforGeeks.*

   **Why the other options are wrong:** a, b and c only ever make `A OR B` True, so the `else` line `X = X-1` is never executed.

   **Remember for the exam:**
   - Branch coverage is stronger than statement coverage: 100% branch coverage always gives 100% statement coverage, not the other way round.
   - Condition coverage = each single condition is T and F at least once (may still miss a branch, as sets b and c show).
   - Decision/condition coverage = condition coverage + branch coverage.
   - Multiple condition coverage = all combinations; for 2 conditions that is $2^2 = 4$ tests.

   </blockquote>
   </details>

17. **Software goes through a phase in which errors are verified and studied on simulated user environments. This is referred as-** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)]*  
   a) Alpha testing  
   b) Beta testing  
   C) Gamma testing  
   d) Delta testing

   answer: a — Alpha testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Alpha testing.** In alpha testing, errors are found and studied in a **simulated user environment** at the developer's site, before the software is given to real users.

   Alpha testing is the first round of testing that tries to act like real use. The developer's own team (or a small group of invited users) uses the software in a lab that is set up to look like the user's world. Developers watch closely, note the errors and fix them. Because the setting is controlled, problems are easy to reproduce and study.

   **Why the other options are wrong:**
   - b) Beta testing happens in the **real** environment at the user's site, not a simulated one.
   - C) Gamma testing is sometimes used for a final readiness check just before release, with little or no new testing; it is not the simulated-environment phase.
   - d) Delta testing is not a standard testing phase in software engineering.

   **Remember for the exam:**

   | | Alpha | Beta |
   |---|---|---|
   | Place | Developer's site | User's site |
   | Environment | **Simulated / controlled** | **Real / live** |
   | Testers | Internal team, few invited users | Real external users |
   | Developer present? | Yes | No |

   - Order: Alpha → Beta → (Gamma, if used) → Release.
   - Alpha and beta are both kinds of acceptance testing.

   </blockquote>
   </details>

18. **________ is an integration testing that is commonly used when software products are being developed. It is designed as a pacing mechanism for time-critical project, allowing the software team to assess its project on a frequent basis.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)]*  
   a) Unit testing  
   b) Function testing  
   c) Regression testing  
   d) Smoke testing

   answer: d — Smoke testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Smoke testing.** Smoke testing is an integration testing approach often used when software products are being built. The current build is checked often (even daily) so the team can judge the project's progress on a regular basis. This is why it is called a *pacing mechanism* for time-critical projects.

   In smoke testing, the newly built code is joined into a *build* (all files, libraries and modules needed for one working version). A short set of tests then checks that the most important functions still work. If the build "catches fire" — that is, a critical function fails — it is sent straight back to the developers. Because this is done often, integration problems are found early, and managers can see real progress every day. Smoke testing is also called **Build Verification Testing (BVT)**.

   **Why the other options are wrong:**
   - a) Unit testing tests single modules alone. It is not an integration strategy.
   - b) Function testing checks each feature against the requirements in detail. It is not a frequent build check for pacing a project.
   - c) Regression testing re-runs old tests after a change to make sure nothing broke. It is a reason for re-testing, not a pacing mechanism.

   **Remember for the exam:**

   | | Smoke testing | Sanity testing |
   |---|---|---|
   | Scope | Wide but shallow: main functions of the whole build | Narrow and deep: only the changed area |
   | When | On every new build | After a small fix or change |
   | Purpose | Is the build stable enough for more testing? | Does the fix work? |

   - Benefits of daily smoke tests: integration risk falls, errors are easier to find, and progress is easy to measure.
   - Smoke testing does not replace detailed functional, regression or non-functional testing.

   </blockquote>
   </details>

19. **কোন Testing দিয়ে Input-Output ঠিক আছে কিনা বুঝা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) Black-box Testing  
   B) Integration Testing  
   C) White-box testing  
   D) Load Testing

   answer: A — Black-box Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Black-box Testing.** Black-box testing gives the program inputs and checks whether the outputs are correct, as the requirements say, **without looking at the code**. So it is the testing used to see whether input and output are right.

   In black-box testing, the program is treated like a closed box. The tester does not know how it works inside. The tester only knows the specification: "for this input, the program should give that output". Test cases are pairs of input and expected output. If the actual output matches, the test passes.

   ![Black box testing: input goes into a closed box and output comes out; only the input and output are checked](images/software-engineering-black-box-testing-input-output.webp)
   *Figure: Black box testing looks only at inputs and outputs. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - B) Integration testing checks the links (interfaces) between joined modules, not simply input versus output.
   - C) White-box testing looks inside the code — its statements, branches and paths.
   - D) Load testing checks how the system behaves under a heavy expected number of users or requests.

   **Remember for the exam:**
   - Black box = functional = behavioural testing; based on the requirements; tester needs no programming knowledge.
   - Black box techniques: equivalence partitioning, boundary value analysis, decision table, cause-effect graph, state transition.
   - White box = structural = glass box; based on the code; techniques: statement, branch, path coverage, cyclomatic complexity.
   - Grey box = a mix of both.

   </blockquote>
   </details>

20. **________ is the final stage of the testing process conducted before software release. This is referred as:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 180 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 978], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1008]*  
   a) Alpha testing  
   b) Beta testing  
   c) Gamma testing  
   d) Delta testing

   answer: c — Gamma testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Gamma testing.** Gamma testing is described as the **final stage of testing just before release**. The product is checked once more for readiness, and usually no new features are changed; only very serious defects are fixed.

   Some books and testing guides list three release stages: alpha, beta and gamma. After the beta round, the product is almost final (often called a *release candidate*). Gamma testing checks that it meets the specified requirements and is ready for the market. It usually skips the full in-house testing cycle, because that was done earlier.

   **Why the other options are wrong:**
   - a) Alpha testing comes early, at the developer's site, by internal testers in a simulated environment.
   - b) Beta testing comes after alpha but before gamma. Real users test the product at their own sites, and changes can still be made from their feedback.
   - d) Delta testing is not a standard testing phase.

   One sentence on ambiguity: gamma testing is not found in every textbook, and some sources treat beta as the last stage, but where gamma testing is named it is always the final pre-release stage, so (c) is the intended answer.

   **Remember for the exam:**

   | Stage | Where / who | Purpose |
   |---|---|---|
   | Alpha | Developer's site, internal staff | Find bugs in a simulated environment |
   | Beta | User's site, real users | Find bugs in the real environment |
   | Gamma | Release candidate | Final readiness check before release; only critical fixes |

   - All three come after system testing and are linked with acceptance of the product.

   </blockquote>
   </details>

21. **Modified software goes through a phase where it is tested in the user’s site or live environment. This is referred as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   a) Alpha testing  
   b) Beta testing  
   c) Gamma testing  
   d) Delta testing

   answer: b — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Beta testing.** Beta testing is done at the **user's site, in the live environment**, by real users before the final release.

   After the software (new or modified) has passed alpha testing at the developer's site, it is given to a group of real users. They run it on their own systems, with their own data, during their normal work. The developer is usually not present. Users report any problems they meet, and the team fixes them before the product is fully released. This shows how the software behaves in real conditions that a lab cannot fully copy.

   **Why the other options are wrong:**
   - a) Alpha testing happens at the developer's site in a simulated environment.
   - c) Gamma testing, where the term is used, is a last check of release readiness, not testing by users in their live environment.
   - d) Delta testing is not a standard testing phase.

   **Remember for the exam:**
   - Beta testing = **field testing** = real users + real data + real environment + user's site.
   - Mostly black box testing.
   - Beta is a type of **user acceptance testing**.
   - A **beta version** may be closed (invited users) or open (anyone can join).
   - Alpha = developer's site, simulated environment, internal testers, before beta.

   </blockquote>
   </details>

22. **A Non-Functional Software testing is done to check if the user interface is easy to use and understand-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) Security Testing  
   B) Unit testing  
   C) Block Box Testing  
   D) Usability Testing

   answer: D — Usability Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Usability Testing.** Usability testing is a **non-functional** test that checks whether the user interface is easy to use, learn and understand.

   In usability testing, real users try to complete normal tasks with the software while observers watch. The team notes where users get stuck, how long tasks take and how many mistakes users make. The goal is to improve the design so that ordinary users can use the system without confusion. It is non-functional because it checks *how well* the system serves people, not *what* results it calculates.

   **Why the other options are wrong:**
   - A) Security testing checks that the system protects data from attacks and unauthorised access.
   - B) Unit testing checks single pieces of code. It is functional testing done by developers.
   - C) Black box testing is a general technique (testing without seeing the code), used for many kinds of tests. It is not specifically about ease of use.

   **Remember for the exam:**
   - Usability qualities: **learnability, efficiency, memorability, errors, satisfaction**.
   - Methods: think-aloud, moderated and unmoderated sessions, A/B testing, eye-tracking.
   - Other non-functional tests: performance, load, stress, security, compatibility, reliability, recovery.
   - *Accessibility testing* is a close cousin: it checks that people with disabilities (for example, blind users with screen readers) can use the system.

   </blockquote>
   </details>

23. **The name of the testing which is done to make sure the existing features are not affected by new changes** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) Recursive testing  
   B) Regression testing  
   C) Whitebox testing  
   D) Unit testing

   answer: B — Regression testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Regression testing.** Regression testing re-runs existing tests after a change — a bug fix, a new feature or any code edit — to make sure the features that already worked are **not broken** by the change.

   A change in one part of the code can have side effects somewhere else. For example, fixing a rounding bug in the interest calculation might break the monthly statement. Regression testing catches such side effects. The word *regression* means "going backwards": the software must not slide back into a worse state. Because these tests are repeated after every change, they are very often automated.

   ![Regression testing process: impact analysis, test selection, test prioritization, test execution, result analysis and test maintenance](images/software-engineering-regression-testing-process.webp)
   *Figure: Steps of the regression testing process. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - A) "Recursive testing" is not a standard testing type.
   - C) White box testing is a technique that looks inside the code. It is not defined by "checking old features after a change".
   - D) Unit testing checks a single module alone. It does not by itself mean re-checking existing features after a change.

   **Remember for the exam:**
   - Regression testing → after **every change**; checks old features still work.
   - Retesting (confirmation testing) → checks that the **specific bug** that was fixed is now really fixed.
   - Types: retest-all (run every test), regression test selection (run only affected tests), test case prioritisation (run the most important first).
   - Regression tests are the best candidates for **automation** (e.g. Selenium).

   </blockquote>
   </details>

24. **Which kind of software testing strategy starts with testing the fundamental components first?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 419]*  
   A) Top-down testing  
   B) Bottom-up testing  
   C) Stress Testing  
   D) Back to Back testing

   answer: B — Bottom-up testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Bottom-up testing.** Bottom-up integration testing starts with the **lowest-level (fundamental) modules** first and then moves upward, joining higher-level modules one level at a time.

   The lowest modules are the basic building blocks — for example, functions that read from the database or do calculations. In bottom-up testing they are tested first. But the higher modules that normally call them are not ready yet. So the tester writes a **driver**: a small dummy program that calls the low-level module and passes it test data. When a group of low modules works, the next level up is added, until the top module is reached.

   ![Four integration approaches: big-bang all together, bottom-up from lower to upper layer, top-down from upper to lower layer, and hybrid sandwich in both directions](images/software-engineering-integration-testing-approaches.webp)
   *Figure: Integration testing approaches. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - A) Top-down testing starts from the **top** (main control) module and moves down, using **stubs** for lower modules not yet ready.
   - C) Stress testing is a non-functional test that pushes the system beyond its normal load. It is not an order of integration.
   - D) Back-to-back testing runs two or more versions of the same program with the same inputs and compares their outputs.

   **Remember for the exam:**

   | Approach | Starts from | Dummy code needed |
   |---|---|---|
   | Top-down | Top module | **Stubs** (stand in for called modules) |
   | Bottom-up | Lowest modules | **Drivers** (stand in for calling modules) |
   | Sandwich / Hybrid | Both ends, meet in the middle | Stubs and drivers |
   | Big-Bang | All at once | None, but faults are hard to locate |

   - Top-down shows a working skeleton of the system early; bottom-up tests the basic modules thoroughly early.

   </blockquote>
   </details>

25. **Testing of software with actual data and in actual environment is known as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419]*  
   A) Regression testing  
   B) Beta testing  
   C) Alpha testing  
   D) None of these

   answer: B — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Beta testing.** Testing with **actual data in the actual environment**, by real users at their own site, is called beta testing.

   Beta testing follows alpha testing. A limited group of real customers receives the software and uses it for real work. Everything is real — the data, the computers, the network and the way people use it. The users report any problems they find, and the team fixes the important ones before the final release.

   **Why the other options are wrong:**
   - A) Regression testing re-runs existing tests after a change to confirm that old features still work.
   - C) Alpha testing is done at the developer's site in a simulated, controlled environment, usually with internal testers and test data.
   - D) "None of these" is wrong because beta testing fits.

   **Remember for the exam:**

   | | Alpha testing | Beta testing |
   |---|---|---|
   | Site | Developer's | User's / customer's |
   | Environment | Simulated | **Actual / live** |
   | Data | Test data | **Actual data** |
   | Testers | Internal staff | Real end users |
   | Main technique | White box and black box | Black box |

   - Both are types of acceptance testing; beta is also called field testing.

   </blockquote>
   </details>

26. **Test case is written by-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Tester  
   B) Developer  
   C) Test Engineer  
   D) Designer

   answer: A — Tester  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Tester.** A *test case* is a written set of steps, input data and expected results used to check one feature. Writing test cases is the main job of the tester (also called the QA or test engineer).

   A tester reads the requirement document and turns each requirement into test cases. Each test case says what to do, what data to enter and what result the software should give. Later the tester runs the test cases and records which ones pass or fail. A test case template even has a field called "Created By" for the tester's name.

   Why the other options are wrong:
   - **B) Developer** – developers write code. They usually write only small *unit tests* for their own code, not the formal test cases.
   - **C) Test Engineer** – this is really another name for a tester, so it is not wrong in meaning. But the expected key in the exam is "Tester".
   - **D) Designer** – a designer plans the system's structure or user interface, not the tests.

   **Remember for the exam:**

   | Who | Usually writes |
   |---|---|
   | Tester / QA engineer | System test cases, functional test cases |
   | Developer | Unit tests |
   | Developer + tester | Integration test cases |
   | End users / client | Acceptance test scenarios (UAT) |

   - A test case has: Test case ID, description, pre-conditions, test steps, test data, expected result, actual result, status (pass/fail).
   - Test cases are written in the *test case development* phase of the STLC (Software Testing Life Cycle).

   </blockquote>
   </details>

27. **testing is performed without knowledge of the internal implementation?** *[49th Special BCS nipu bhai mcq 419], [49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) White box  
   (b) Black box  
   (c) Unit  
   (d) Integration

   answer: b — Black box  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Black box.** In black box testing the tester checks the software only through its inputs and outputs, without looking at the internal code.

   The program is treated like a closed "black box". The tester gives an input, sees the output, and compares it with the expected output from the requirement document. The tester does not need to know the programming language, the code or the logic inside. That is why black box testing is also called *closed box*, *behavioural* or *functional* testing.

   ![Black box testing: inputs go into a closed box (the software) and only the outputs are checked](images/software-engineering-black-box-testing-input-output.webp)
   *Figure: Black box testing looks only at inputs and outputs. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) White box** – the opposite. The tester must know the internal code, paths and logic.
   - **(c) Unit** – this is a testing *level* (testing one function or class), usually done by developers who do know the code.
   - **(d) Integration** – also a level. It checks how modules work together; it is not defined by "no knowledge of the code".

   **Remember for the exam:**

   | Point | Black box | White box |
   |---|---|---|
   | Knowledge of code | Not needed | Needed |
   | Other names | Closed box, functional, behavioural | Glass box, clear box, structural |
   | Done mostly by | Testers | Developers |
   | Techniques | Equivalence partitioning, boundary value analysis, decision table | Statement, branch and path coverage, cyclomatic complexity |
   | Grey box | Partial knowledge of the code | |

   </blockquote>
   </details>

28. **24 defects were found before release and 6 after release. What is the DRE (Defect Removal Efficiency)?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 80%  
   B. 25%  
   C. 75%  
   D. 20%

   answer: A — 80%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) 80%.** DRE = E / (E + D) = 24 / (24 + 6) = 24 / 30 = 0.80, which is 80%.

   *Defect Removal Efficiency (DRE)* measures how good a team is at catching defects (bugs) **before** the software reaches the user. It is a quality metric made popular by Roger Pressman and Capers Jones.
   - **E** = errors or defects found *before* release (during reviews and testing).
   - **D** = defects found *after* release (users report them; they "escaped").

   Think of a net catching fish. 30 fish came in total. The net caught 24, and 6 slipped through. The net's efficiency is 24 out of 30 = 80%. In the same way, the team caught 24 of the 30 total defects before release.

   **Step by step**
   - Step 1: Total defects = found before + found after = 24 + 6 = 30.
   - Step 2: DRE = defects found before release / total defects = 24 / 30.
   - Step 3: 24 / 30 = 0.8.
   - Step 4: 0.8 × 100 = 80%.

   Why the other options are wrong:
   - **B) 25%** – this is 6 / 24, which divides escaped defects by caught defects. It is not a standard metric.
   - **C) 75%** – this is (24 − 6) / 24, a wrong formula.
   - **D) 20%** – this is 6 / 30, the share of defects that *escaped* to users (sometimes called the defect leakage or escape rate). It is 1 − DRE, the opposite of what was asked.

   **Remember for the exam**

   | Item | Meaning |
   |---|---|
   | DRE formula | DRE = E / (E + D) |
   | Ideal value | 1 (100%), meaning no defect reaches the user |
   | Typical good value | World-class teams reach above 95% (Capers Jones) |
   | Defect leakage | D / (E + D) = 1 − DRE |
   | Phase DRE | DRE_i = E_i / (E_i + E_(i+1)), where E_i are errors found in phase i and E_(i+1) are errors from phase i found in the next phase |
   | Purpose | Shows how well quality assurance (reviews, inspections, testing) works |

   - A higher DRE means better testing and review. A low DRE tells the team to improve reviews and tests.
   - Quick practice: 90 defects before, 10 after gives DRE = 90/100 = 90%. 45 before, 5 after gives 45/50 = 90%.
   - **Defect density** is a different metric: number of defects / size (for example per KLOC, thousand lines of code).
   - Related terms: an **error** is a human mistake, a **defect/fault/bug** is the mistake left in the code, and a **failure** is when the program behaves wrongly while running.
   - Trap: the formula always puts "found before release" on top, and "total defects" (before + after) at the bottom.

   </blockquote>
   </details>

29. **'Are we building the right product?' refers to which activity?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Debugging  
   B. Validation  
   C. Inspection  
   D. Verification

   answer: B — Validation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Validation.** "Are we building the right product?" is Barry Boehm's famous one-line definition of validation: checking that the software really meets the user's needs.

   Software quality checking has two sides, often written together as **V&V (Verification and Validation)**. Boehm described them with two short questions (1979/1984):
   - **Verification** – *"Are we building the product right?"* Does the software match its specification (the written requirements and design)? It checks each step's output against that step's input.
   - **Validation** – *"Are we building the right product?"* Does the finished software do what the customer actually needs and expects?

   Everyday example: you order a red three-seater sofa. The factory checks every stage against the drawing: correct size, correct colour, correct stitching. That is *verification*. When the sofa arrives, you sit on it and decide whether it suits your room and your family. That is *validation*. A sofa can pass verification (built exactly to the drawing) and still fail validation (the drawing itself was wrong for your needs).

   Why the other options are wrong:
   - **A) Debugging** – finding the cause of a known failure and fixing it in the code. Testing finds that something is wrong; debugging finds *why* and fixes it.
   - **C) Inspection** – a formal, structured review of documents or code by a team (Fagan inspection). It is one *method* of verification, not the answer to "right product?".
   - **D) Verification** – answers "Are we building the product **right**?" Swapping the words "right" and "product" is the classic trap.

   **Remember for the exam**

   | Point | Verification | Validation |
   |---|---|---|
   | Boehm's question | Are we building the product right? | Are we building the right product? |
   | Checks against | Specification, design documents | User needs and real use |
   | Type of testing | Mostly **static** (no code run) | Mostly **dynamic** (code is run) |
   | Methods | Reviews, walkthroughs, inspections, desk checking | Unit, integration, system, acceptance, alpha/beta testing |
   | Done by | Developers, QA team | Testers, customers, end users |
   | When | During each phase, before validation | After a build, mainly at the end |
   | Finds | Errors early (cheaper to fix) | Errors verification missed |
   | V-model side | Left (going down) arm | Right (going up) arm |

   - IEEE 1012 is the standard for System, Software and Hardware Verification and Validation.
   - In the **V-model**, each development phase on the left (requirements, design) has a matching test phase on the right (acceptance, system, integration, unit testing).
   - **Static testing** = examine without running (reviews, static analysis tools). **Dynamic testing** = run the program with inputs.
   - Short memory hook: Verification = "**spec**" (did we follow the plan?); Validation = "**user**" (is the plan right for the user?).
   - Testing vs debugging: testing shows the presence of defects; debugging removes them.

   </blockquote>
   </details>

30. **What is a temporary module that imitates a lower-level module during integration testing called?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Prototype  
   B. Driver  
   C. Stub  
   D. Test oracle

   answer: C — Stub  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Stub.** A stub is a small dummy module that stands in for a lower-level module that is not ready yet. The upper module calls it, and it returns a simple, fixed answer so testing can go on.

   *Integration testing* checks whether separately tested modules (units) work correctly when joined together. Real programs form a hierarchy: a top module (for example `main` or the user interface) calls middle modules, which call lower modules (for example database or calculation code). Often not all modules are finished at the same time, so testers use temporary fake pieces:
   - **Stub** = a fake *called* program. It imitates a *lower-level* module. Used in **top-down** integration (we start testing from the top, so the lower parts are missing).
   - **Driver** = a fake *calling* program. It imitates a *higher-level* module that calls the module under test. Used in **bottom-up** integration (we start from the bottom, so the upper parts are missing).

   Everyday example: the payment screen of a banking app is ready, but the real `checkBalance()` module that talks to the core banking system is not. A tester writes a stub `checkBalance()` that always returns 5000. Now the payment screen can be tested.

   ```c
   int checkBalance(int accountNo) {
       return 5000;
   }
   ```

   ![Four small diagrams of upper, middle and lower layers showing big-bang testing all together, bottom-up testing from lower to upper, top-down testing from upper to lower, and hybrid sandwich testing in both directions](images/software-engineering-integration-testing-approaches.webp)
   *Top-down (third diagram) moves from the upper layer down, so the missing lower layers are replaced by stubs; bottom-up (second) needs drivers instead.*
   *Image: GeeksforGeeks*

   Why the other options are wrong:
   - **A) Prototype** – an early working model of the whole system built to collect user feedback on requirements. It is not a test helper inside integration testing.
   - **B) Driver** – also a temporary module, but it imitates a **higher-level (calling)** module, and is used in bottom-up testing. The question says "lower-level", so the answer is stub.
   - **D) Test oracle** – a source (a person, a document, or another program) that tells the tester what the *correct expected output* is, so the actual output can be judged pass or fail.

   **Remember for the exam**

   | Point | Stub | Driver |
   |---|---|---|
   | Imitates | Lower-level (called) module | Higher-level (calling) module |
   | Called / calling | "Called program" | "Calling program" |
   | Used in | Top-down integration | Bottom-up integration |
   | Main job | Returns dummy output to the caller | Sends test input to the module and shows result |
   | Usually simpler? | Yes, very simple | Slightly more complex |

   | Integration approach | Order | Helper needed |
   |---|---|---|
   | Big-bang | Join all modules at once | None (but faults are hard to locate) |
   | Top-down | Top module first, then lower ones (depth-first or breadth-first) | Stubs |
   | Bottom-up | Lowest modules first, grouped into clusters | Drivers |
   | Sandwich / hybrid | Top-down and bottom-up together, meeting in the middle | Both stubs and drivers |
   | Incremental | Add and test one module at a time | Stubs or drivers |

   - Memory hook: **S**tub is **S**ubordinate (below); **D**river is **D**ominant (above).
   - Top-down gives an early working skeleton of the system; bottom-up tests the important low-level utility modules early.
   - Modern unit testing uses **mocks** and **fakes**, which are richer versions of stubs (for example Mockito in Java).
   - Test levels in order: unit → integration → system → acceptance.

   </blockquote>
   </details>

31. **Which testing is done by real users in a real-world environment?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Beta testing  
   B. Regression testing  
   C. Alpha testing  
   D. System testing

   answer: A — Beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Beta testing.** Beta testing is done by real end users at their own place (a real-world environment), on a nearly finished product, before the full public release.

   Both alpha and beta testing are kinds of **acceptance testing**, the last level of testing where the product is checked against what users really need (validation).
   - **Alpha testing** happens first, at the **developer's site**, in a controlled lab or test environment. It is done by internal staff (testers, QA team, sometimes a few users invited in) while developers watch and fix bugs quickly. Both white-box and black-box methods can be used.
   - **Beta testing** happens next, at the **customer's or user's site**. The software is given to a limited group of real users, who use it in daily life on their own devices and networks. Developers are usually not present. Users report bugs and give feedback on usability. It is black-box only.

   Everyday example: a mobile banking app is first tried by the bank's own IT and QA staff in the office (alpha). Then it is released as "beta" on the Play Store to 5,000 volunteer customers who use it on their own phones and mobile data (beta). Google's long "Gmail Beta" (2004–2009) is a famous example.

   Why the other options are wrong:
   - **B) Regression testing** – re-running old tests after a code change to make sure existing features still work and no new bug was introduced. It can happen at any level and is usually done by testers or automated tools.
   - **C) Alpha testing** – done by internal people at the developer's site in a controlled environment, not by real users in a real environment.
   - **D) System testing** – testing the complete, integrated system against its requirements, done by the testing team in a test environment, before acceptance testing.

   **Remember for the exam**

   | Point | Alpha testing | Beta testing |
   |---|---|---|
   | Where | Developer's site, lab | User's site, real world |
   | Who | Internal testers, QA, employees | Real end users / customers |
   | Environment | Controlled | Uncontrolled |
   | Developers present? | Yes | No |
   | Testing type | White-box and black-box | Black-box only |
   | Order | First | After alpha, just before release |
   | Bug fixing | Immediate | Collected and fixed in later versions |
   | Focus | Functionality, finding bugs early | Usability, reliability, real-world feedback |

   - Types of acceptance testing: User Acceptance Testing (UAT), Business Acceptance Testing (BAT), Contract Acceptance Testing (CAT), Regulation Acceptance Testing (RAT), Operational Acceptance Testing (OAT), Alpha and Beta testing.
   - **Gamma testing** – rarely done; final check when the product is ready for release, with no further development planned.
   - Open beta = anyone can join; closed beta = only invited users.
   - **Field testing** is another name used for testing in the real environment.
   - Testing levels in order: unit → integration → system → acceptance (alpha → beta).
   - Memory hook: **A**lpha = **A**t the developer's home; **B**eta = **B**y the buyer.

   </blockquote>
   </details>

32. **Which tool is used for load testing?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. SonarQube  
   B. Apache JMeter  
   C. JUnit  
   D. Selenium

   answer: B — Apache JMeter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Apache JMeter.** Apache JMeter is a free, open-source, 100% Java tool from the Apache Software Foundation, built to load test applications and measure their performance.

   *Load testing* checks how a system behaves when many users use it at the same time. For example: can the bank's internet banking site handle 10,000 people logging in on salary day, and how fast does each page load then? Load testing is one kind of *performance testing*, which is non-functional testing (it checks *how well* the system works, not *what* it does).

   **How JMeter works:** you build a *test plan*. A **Thread Group** sets the number of virtual users (each thread acts like one user), how fast they start (ramp-up time), and how many times they repeat. **Samplers** send the actual requests (HTTP, FTP, JDBC database queries, LDAP, JMS, SOAP/REST web services, TCP). **Listeners** show results as tables and graphs: response time, throughput (requests per second) and error percentage. JMeter was first written by Stefano Mazzocchi and became a top-level Apache project in 2011. For heavy loads, it can run without the GUI (command-line mode) and in distributed mode across many machines.

   Why the other options are wrong:
   - **A) SonarQube** – a static code analysis tool (by SonarSource). It reads source code without running it and reports bugs, code smells, security weaknesses, duplication and test coverage. It measures code quality, not load.
   - **C) JUnit** – a unit testing framework for Java. Developers write small tests for single methods or classes (`@Test`, `assertEquals`).
   - **D) Selenium** – a tool for automating web browsers. It is mainly used for functional and regression testing of web user interfaces (clicking buttons, filling forms) in Chrome, Firefox and others. It is not designed to create heavy load.

   **Remember for the exam**

   | Tool | Main use |
   |---|---|
   | Apache JMeter, LoadRunner (Micro Focus/OpenText), Gatling, k6, Locust, NeoLoad, BlazeMeter | Load / performance testing |
   | Selenium, Cypress, Playwright, Katalon, UFT (QTP) | Web UI / functional test automation |
   | Appium | Mobile app test automation |
   | JUnit, TestNG (Java), NUnit (.NET), pytest (Python), Jest (JavaScript) | Unit testing |
   | Mockito | Mock objects for Java unit tests |
   | SonarQube, PMD, Checkstyle, ESLint | Static code analysis |
   | Postman, SoapUI | API testing |
   | Cucumber | BDD (behaviour-driven development) using Gherkin "Given-When-Then" |
   | Jira, Bugzilla | Bug tracking / test management |
   | Jenkins, GitHub Actions | CI/CD (runs the tests automatically) |

   | Performance test type | What it checks |
   |---|---|
   | Load testing | Behaviour under expected normal and peak load |
   | Stress testing | Behaviour beyond the limit, to find the breaking point and how it recovers |
   | Spike testing | Sudden, sharp increase in users |
   | Endurance (soak) testing | Long run at normal load to find memory leaks |
   | Volume testing | Very large amounts of data |
   | Scalability testing | How well the system grows when resources or users are added |

   - Key performance metrics: response time, throughput, latency, error rate, CPU and memory use.
   - JMeter test plans are saved as `.jmx` files.
   - Trap: JMeter can test some functional behaviour too, but in MCQs it is always the "load testing" answer.

   </blockquote>
   </details>

## SDLC Models (29)

1. **Which document records IT incidents and their resolutions?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Purchase requisition  
   B) User manual  
   C) Incident register  
   D) Attendance sheet

   answer: C — Incident register  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Incident register.** An incident register (also called an incident log) is the record where an IT team writes down every incident and how it was solved.

   An *incident* is any unplanned break or drop in an IT service — for example a server going down or a user unable to log in. In IT service management (ITIL), every incident is first *logged*. The register keeps the incident number, date and time, who reported it, the category and priority, who handled it, the steps taken, the resolution notes and the closing time. This record helps the team track open problems, meet service time limits (SLAs) and find repeated faults later.

   Why the other options are wrong:
   - **A) Purchase requisition** – a form that asks for permission to buy goods or services.
   - **B) User manual** – a guide that teaches users how to use a system.
   - **D) Attendance sheet** – records which staff were present.

   **Remember for the exam:**
   - ITIL incident flow: identification → logging → categorization → prioritization → diagnosis → escalation → resolution → closure.
   - **Incident** = an unplanned interruption; the goal is to restore service quickly.
   - **Problem** = the root cause behind one or more incidents; problem management finds and removes it.
   - **Change register / change log** = records approved changes to systems.
   - **Service desk** = the single point of contact where users report incidents.

   </blockquote>
   </details>

2. **Which maintenance activity is appropriate when a bank must comply with a new regulatory requirement?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Corrective  
   B) Adaptive  
   C) Perfective  
   D) Preventive

   answer: B — Adaptive  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Adaptive.** Adaptive maintenance changes software so it keeps working when its outside environment changes — and a new government or bank regulation is such a change.

   *Software maintenance* means changing software after it has been delivered. When a regulator (for example the central bank) brings in a new rule, the bank's software must be modified to follow it, even though nothing was "broken". Changing the system to fit new laws, business rules, government policy, a new operating system or new hardware is called adaptive maintenance.

   Why the other options are wrong:
   - **A) Corrective** – fixes bugs and errors found by users.
   - **C) Perfective** – adds new features or improves performance and usability because users asked for it.
   - **D) Preventive** – restructures or documents the code to stop future problems (for example reducing complexity).

   **Remember for the exam:**

   | Type | Trigger | Example |
   |---|---|---|
   | Corrective | A fault or bug | Fixing a wrong interest calculation |
   | Adaptive | Change in environment (OS, hardware, law, policy) | New tax rule, moving to a new OS |
   | Perfective | User wants improvement | Faster reports, a new screen |
   | Preventive | Avoid future failure | Code refactoring, updating documentation |

   - Swanson first gave three types (corrective, adaptive, perfective); preventive was added later.
   - Perfective maintenance usually takes the biggest share of maintenance effort.

   </blockquote>
   </details>

3. **In the Software Development Life Cycle (SDLC), which phase primarily identifies user needs and system requirements?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Requirements analysis  
   (b) Coding  
   (c) Deployment  
   (d) Maintenance

   answer: a — Requirements analysis  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Requirements analysis.** The requirements analysis phase is where the team finds out what users need and what the system must do.

   In this phase, analysts talk to the customer and users through interviews, questionnaires, meetings and observation. They write down the *functional requirements* (what the system must do, such as "transfer money") and the *non-functional requirements* (how well it must do it, such as speed and security). The result is a document called the **SRS (Software Requirements Specification)**. Every later phase — design, coding and testing — is based on this document.

   ![SDLC stages: Planning, Defining, Designing, Building, Testing, Deployment](images/software-engineering-sdlc-stages.webp)
   *Figure: The stages of the Software Development Life Cycle. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) Coding** – programmers write the program from the design; requirements are already fixed.
   - **(c) Deployment** – the finished software is installed for users.
   - **(d) Maintenance** – the software is corrected and improved after release.

   **Remember for the exam:**
   - SDLC order: Planning/feasibility → Requirements analysis → Design → Coding → Testing → Deployment → Maintenance.
   - Output of each phase: Feasibility report → **SRS** → Design document (SDD) → Source code → Test report → Installed system.
   - Requirement elicitation techniques: interview, brainstorming, questionnaire, JAD session, prototyping, use cases.
   - Errors made in the requirements phase are the most costly to fix later.

   </blockquote>
   </details>

4. **In Scrum, a fixed-length iteration that produces a potentially shippable increment is called a:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) Backlog  
   (b) Sprint  
   (c) Epic  
   (d) Burndown

   answer: b — Sprint  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Sprint.** In Scrum, a sprint is a fixed-length time box, usually one to four weeks, in which the team builds a usable piece of the product called an *increment*.

   *Scrum* is an Agile framework that delivers software in short cycles. Before a sprint starts, the team picks items from the product backlog in *sprint planning*. During the sprint the team works on them and meets every day for a 15-minute *daily scrum*. At the end, the team shows the work in the *sprint review* and discusses how to improve in the *sprint retrospective*. Then the next sprint starts right away.

   ![Scrum cycle: product backlog, sprint planning, sprint backlog, a 1-4 week sprint with a 24-hour daily scrum loop, producing a tested product increment](images/software-engineering-scrum-sprint-cycle.webp)
   *Figure: The Scrum sprint cycle. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Backlog** – a list of work items, not a time period.
   - **(c) Epic** – a large user story that is split into smaller stories.
   - **(d) Burndown** – a chart that shows how much work is left in the sprint.

   **Remember for the exam:**

   | Scrum term | Meaning |
   |---|---|
   | Product Owner | Owns and orders the product backlog |
   | Scrum Master | Coach; removes blockers; protects the process |
   | Developers / team | Build the increment |
   | Product backlog | Ordered list of all wanted features |
   | Sprint backlog | Items chosen for the current sprint + plan |
   | Daily scrum | 15-minute daily meeting |
   | Increment | Usable output that meets the "Definition of Done" |

   </blockquote>
   </details>

5. **Which development model emphasizes short iterations and frequent feedback?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) Waterfall  
   (b) Agile  
   (c) Big bang  
   (d) Pure maintenance

   answer: b — Agile  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Agile.** The Agile model builds software in short iterations and asks the customer for feedback at the end of each one.

   An *iteration* is a short cycle (often 1–4 weeks) in which the team plans, builds and tests a small working part of the software. After each iteration the customer sees the working part and gives comments. The team uses this feedback to change the plan for the next iteration. So requirement changes are welcome even late in the project.

   Why the other options are wrong:
   - **(a) Waterfall** – a linear model. Each phase finishes before the next, and the customer usually sees the product only at the end.
   - **(c) Big bang** – almost no planning; all the effort goes into coding and the whole product appears at once.
   - **(d) Pure maintenance** – not a development model; it only changes existing software.

   **Remember for the exam:**
   - Agile Manifesto (2001) has 4 values: individuals and interactions over processes and tools; working software over comprehensive documentation; customer collaboration over contract negotiation; responding to change over following a plan.
   - It also has 12 principles.
   - Popular Agile methods: Scrum, Extreme Programming (XP), Kanban, Feature Driven Development (FDD), DSDM, Crystal.
   - XP practices: pair programming, test-driven development, continuous integration, small releases.

   </blockquote>
   </details>

6. **Which model is known as linear sequential model?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) Agile  
   (b) Spiral  
   (c) Waterfall  
   (d) V-Model

   answer: c — Waterfall  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Waterfall.** The waterfall model is also called the *linear sequential model* (or classic life cycle) because its phases run one after another in a straight line.

   In waterfall, the team finishes one phase completely — requirements, then design, then coding, then testing, then deployment and maintenance — and only then moves to the next. The output of one phase is the input of the next, like water falling down steps. Going back to an earlier phase is hard and costly, so the model works best when requirements are clear and fixed.

   Why the other options are wrong:
   - **(a) Agile** – iterative and incremental; it repeats short cycles instead of one straight line.
   - **(b) Spiral** – iterative, with *risk analysis* in every loop (proposed by Barry Boehm).
   - **(d) V-Model** – an extension of waterfall where each development phase has a matching testing phase (Verification and Validation model). It is sequential too, but it is not the name "linear sequential model".

   **Remember for the exam:**

   | Model | Other name / key idea |
   |---|---|
   | Waterfall | Linear sequential, classic life cycle (Winston Royce, 1970) |
   | V-Model | Verification and Validation model |
   | Spiral | Risk-driven, meta-model (Boehm) |
   | Prototyping | Build a quick model when requirements are unclear |
   | RAD | Rapid Application Development, very short cycle (60–90 days) |
   | Incremental | Delivers the product in parts (increments) |

   </blockquote>
   </details>

7. **Which of the following is a key principle of "Agile" project management?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) Detailed documentation is more important than working software  
   (b) Following a plan is more important than responding to change  
   (c) Iterative development and customer collaboration  
   (d) Contract negotiation is the primary goal

   answer: c — Iterative development and customer collaboration  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Iterative development and customer collaboration.** Agile builds software in small repeated cycles and keeps the customer involved all the time.

   The Agile Manifesto, written in 2001, gives four values. Each value says the left item is valued more than the right one:
   - Individuals and interactions **over** processes and tools.
   - Working software **over** comprehensive documentation.
   - Customer collaboration **over** contract negotiation.
   - Responding to change **over** following a plan.

   So Agile teams build a small working part, show it to the customer, take feedback and improve it in the next cycle. This is exactly "iterative development and customer collaboration".

   Why the other options are wrong:
   - **(a)** says documentation is more important than working software — Agile says the reverse.
   - **(b)** says following a plan is more important than responding to change — again the reverse.
   - **(d)** contract negotiation as the main goal — Agile prefers customer collaboration over contract negotiation.

   **Remember for the exam:**
   - 4 values and 12 principles in the Agile Manifesto.
   - Key principles: satisfy the customer by early and continuous delivery; welcome changing requirements even late; deliver working software frequently (weeks, not months); business people and developers work together daily; working software is the main measure of progress; face-to-face talk is the best way to share information.
   - A trick question often flips one value (e.g. "plan over change") — the flipped version is always wrong.

   </blockquote>
   </details>

8. **Which of the following explains a Sprint in Scrum methodology?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) A daily meeting for review and planning  
   (b) A fixed-length period to develop a product increment  
   (c) A self-organizing team responsible for development  
   (d) A list of tasks to be completed

   answer: b — A fixed-length period to develop a product increment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A fixed-length period to develop a product increment.** A sprint is a time box of one month or less (usually 1–4 weeks) in which the Scrum team builds a usable increment of the product.

   *Scrum* is an Agile framework that splits the work into these sprints. The length is fixed: it is not extended when work is late; unfinished items simply go back to the backlog. Each sprint contains sprint planning, daily scrums, the development work, the sprint review and the sprint retrospective. A new sprint starts as soon as the previous one ends.

   Why the other options are wrong:
   - **(a) A daily meeting for review and planning** – that is the *Daily Scrum* (daily stand-up), a 15-minute meeting inside the sprint.
   - **(c) A self-organizing team responsible for development** – that is the *Scrum team* (developers), not a sprint.
   - **(d) A list of tasks to be completed** – that is the *backlog* (product backlog or sprint backlog).

   **Remember for the exam:**

   | Scrum event | Time box (for a one-month sprint) | Purpose |
   |---|---|---|
   | Sprint planning | Up to 8 hours | Choose the work and make a plan |
   | Daily scrum | 15 minutes | Check progress, adapt the plan |
   | Sprint review | Up to 4 hours | Show the increment to stakeholders |
   | Sprint retrospective | Up to 3 hours | Improve the way the team works |

   - Three Scrum artifacts: product backlog, sprint backlog, increment.
   - Three roles: Product Owner, Scrum Master, Developers.

   </blockquote>
   </details>

9. **(b) What is the advantage of the Agile methodology over the Waterfall methodology?** *[DPDC Assistant Engineer (ICT) 17.10.2025 bitbox it book 235]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Model answer: Agile delivers working software in short cycles and welcomes changing requirements, while Waterfall finishes each phase fully before the next starts, so late changes are hard and costly.**

   The *Waterfall model* is a straight-line process: requirements, design, development, testing, deployment, maintenance. Each phase must be complete before the next begins, and the customer usually sees the product only near the end.

   ![Waterfall model phases from requirements down to maintenance, each flowing into the next](images/software-engineering-waterfall-model-phases.webp)
   *Figure: Phases of the Waterfall model. Source: GeeksforGeeks.*

   *Agile* splits the work into short iterations called *sprints* (often 1 to 4 weeks). Every sprint plans, builds, tests and shows a small working piece of the software to the customer.

   Main advantages of Agile over Waterfall:
   - **Flexible to change:** a new requirement can be added in the next sprint; in Waterfall it may mean redoing design and code.
   - **Early and frequent delivery:** the customer gets usable features early, not only at the end.
   - **Continuous customer feedback:** mistakes in understanding are found after one sprint, not after months.
   - **Lower risk:** testing happens in every sprint, so defects are caught early and cheaply.
   - **Better teamwork:** daily stand-up meetings keep the team aligned.

   **Remember for the exam**
   - Waterfall suits small projects with fixed, clear requirements; Agile suits projects whose requirements may change.
   - Popular Agile frameworks: Scrum, Kanban, Extreme Programming (XP).
   - Agile Manifesto (2001) values: individuals and interactions, working software, customer collaboration, responding to change.
   - Waterfall is also called the *linear sequential* model.

   </blockquote>
   </details>

10. **Key disadvantage of the sequential waterfall model is:** *[49th Special BCS nipu bhai mcq 419], [49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) Lack of documentation  
   (b) Overlapping phases  
   (c) Lack of client feedback  
   (d) Too many prototypes

   answer: c — Lack of client feedback  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Lack of client feedback.** In the sequential waterfall model the client sees working software only near the end, so there is very little chance to give feedback during development.

   In waterfall, requirements are collected once at the start and then frozen. Design, coding and testing follow one after another. The client is involved in the first phase and then again only at delivery. If the client then finds that something is not what they wanted, it is late and costly to go back. This missing feedback loop is the model's key weakness.

   Why the other options are wrong:
   - **(a) Lack of documentation** – the opposite is true. Waterfall produces heavy documentation (SRS, design document, test plans) at every phase; this is one of its strengths.
   - **(b) Overlapping phases** – waterfall phases do *not* overlap; each must finish before the next starts.
   - **(d) Too many prototypes** – waterfall builds no prototypes; prototypes belong to the prototyping model.

   **Remember for the exam:**
   - **Advantages:** simple and easy to understand; clear milestones; strong documentation; good for small projects with fixed, well-understood requirements.
   - **Disadvantages:** no feedback path / little client involvement; hard to handle requirement changes; testing comes late, so bugs are found late; no working software until the end; high risk for large or unclear projects.
   - Fix: the *iterative waterfall model* adds feedback paths to earlier phases.

   </blockquote>
   </details>

11. **What is the major drawback of waterfall Model?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxi (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) It is difficult to manage  
   (b) It requires too many resources  
   (c) It is inflexible and not suitable for changing requirements  
   (d) It lacks proper documentation

   answer: c — It is inflexible and not suitable for changing requirements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) It is inflexible and not suitable for changing requirements.** The waterfall model freezes requirements at the start, so a change later forces the team to go back through every phase.

   In waterfall, each phase must be fully finished before the next one starts, and there is no easy way back. If the customer asks for a change during coding or testing, the requirement document, the design and the code all have to be redone. This costs time and money. Real projects often have changing requirements, so this rigidity is the model's biggest drawback.

   Why the other options are wrong:
   - **(a) It is difficult to manage** – actually waterfall is easy to manage, because every phase has clear outputs and milestones.
   - **(b) It requires too many resources** – not a typical complaint; waterfall is often cheaper to plan than iterative models.
   - **(d) It lacks proper documentation** – waterfall is document-heavy; documentation is one of its strengths.

   **Remember for the exam:**

   | Situation | Best model |
   |---|---|
   | Fixed, clear requirements | Waterfall |
   | Requirements unclear, user must "see" it | Prototyping |
   | High-risk, large project | Spiral |
   | Frequent change, fast delivery | Agile |
   | Testing planned for each phase | V-Model |
   | Very short schedule with reusable parts | RAD |

   - Waterfall also: testing comes late, and working software appears only at the end.

   </blockquote>
   </details>

12. **ধরুন একটি প্রজেক্ট ডেভেলপমেন্ট করবেন এতে আনুষাঙ্গিক অনেক কিছুই প্রয়োজন। একটি প্রজেক্ট ডেভেলপ করা পরিপূর্ণ ভাবে করা সম্ভব না সে ক্ষেত্রে এর কস্টিং বা বাজেট সাশ্রয়ী করা দরকার এর জন্যে agile বা waterfall প্রজেক্ট ডেভেলপ করার ক্ষেত্রে আপনি কোনটি নির্বাচন করবেন? কেন করবেন ব্যাখ্যা করুন।** *[Petrobangla Sub-Assistant Engineer 07.06.2024 compact it 475 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: Agile.** When the full project cannot be defined in advance and the budget must be kept low, Agile is the better choice, because it builds the software in small pieces, gets feedback after each piece, and spends money only on the features that matter most.

   **What the two models are**

   - **Waterfall** is a linear model. Each phase — requirements, design, coding, testing, deployment — finishes before the next one starts. All requirements must be fixed at the beginning.
   - **Agile** is an iterative model. Work is split into short cycles called *sprints* (usually 1–4 weeks). Each sprint delivers a small working part of the product, which the customer checks before the next sprint begins.

   ![Waterfall model phases flowing one after another: requirements, design, development, testing, deployment and maintenance](images/software-engineering-waterfall-model-phases.webp)
   *Figure: Waterfall model — each phase must finish before the next begins. Source: GeeksforGeeks.*

   **Why Agile saves cost in this case**

   - Requirements are not fully known. In Waterfall, a wrong requirement is usually found only at testing time, and fixing it then means redoing design and code — the most expensive kind of change. Agile finds such mistakes after one sprint.
   - Features are ranked by priority. If money runs low, the team stops after the most valuable features are done, and the customer still has a usable product.
   - Low-value work is dropped early, so less money is wasted.
   - Frequent customer feedback keeps the team building the right thing.

   **When Waterfall would be better** — when requirements are clear, stable and fixed by contract or regulation, a fixed up-front budget and schedule are easier to plan with Waterfall.

   **Remember for the exam**

   | Point | Waterfall | Agile |
   |---|---|---|
   | Flow | linear, sequential | iterative, incremental |
   | Requirements | fixed at the start | can change any time |
   | Customer involvement | mainly at start and end | every sprint |
   | Cost of late change | very high | low |
   | Best for | small, stable, well-defined projects | unclear or changing requirements |
   | Popular frameworks | — | Scrum, Kanban, XP |

   </blockquote>
   </details>

13. **How many steps in waterfall model?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 22 (ET: BIBM)]*  
   (a) 5  
   (b) 6  
   (c) 7  
   (d) 8

   answer: b — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 6.** The waterfall model is usually taught with six phases: Requirements, Design, Development (coding), Testing, Deployment and Maintenance.

   In waterfall each phase finishes before the next starts:
   - **Requirements** – collect and write down what the user needs (the SRS).
   - **Design** – plan the architecture, modules and database.
   - **Development** – write the code and do unit testing.
   - **Testing** – integrate the modules and test the whole system.
   - **Deployment** – install the software for the users.
   - **Maintenance** – fix bugs and make changes after release.

   ![Phases of the waterfall model shown as six falling steps: Requirements, Design, Development, Testing, Deployment, Maintenance](images/software-engineering-waterfall-model-phases.webp)
   *Figure: The six phases of the waterfall model. Source: GeeksforGeeks.*

   Note: books group the phases differently, so you may also see 5 (Pressman: communication, planning, modeling, construction, deployment, or GfG's text which merges testing and deployment) or 7 (with a feasibility study at the start). The common exam answer is 6.

   Why the other options are wrong:
   - **(a) 5, (c) 7, (d) 8** – these come from other ways of splitting or merging phases, not the standard six-step list.

   **Remember for the exam:**
   - Waterfall = linear sequential model = classic life cycle, described by Winston Royce in 1970.
   - Each phase ends with a document (SRS, design document, code, test report).
   - Classical waterfall has no feedback path; the iterative waterfall adds feedback paths.

   </blockquote>
   </details>

14. **Which of the following is an appropriate category of system maintenance performed for the purpose of modifying the system to cope with changes in the software environment?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 113 (ET: N/A)]*  
   a) Preventive maintenance  
   b) Corrective maintenance  
   c) Adaptive maintenance  
   d) Perfective maintenance

   answer: c — Adaptive maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Adaptive maintenance.** Adaptive maintenance changes a system so it keeps working when its software environment changes, such as a new operating system, compiler, database or hardware.

   The *environment* of a program is everything around it: the OS, other programs it talks to, the hardware, and even laws and business rules. The program's own logic may be correct, but when the environment changes, the program must be adapted. For example, moving a banking application from an old Windows server to Linux, or upgrading it to a new database version, is adaptive maintenance.

   Why the other options are wrong:
   - **a) Preventive maintenance** – improves the code (refactoring, better documentation) to prevent future problems.
   - **b) Corrective maintenance** – fixes errors or bugs that users report.
   - **d) Perfective maintenance** – adds new features or improves performance because users want it.

   **Remember for the exam:**

   | Type | One-line key |
   |---|---|
   | Corrective | Fix bugs |
   | Adaptive | Fit a new environment (OS, hardware, law, policy) |
   | Perfective | Improve / add features |
   | Preventive | Prevent future problems (refactoring) |

   - Perfective maintenance takes the largest share of maintenance effort (often quoted as about 50%).
   - Maintenance as a whole is the most costly phase over a product's life.
   - *Reverse engineering* and *re-engineering* are activities used during maintenance of old (legacy) systems.

   </blockquote>
   </details>

15. **A branch office, location or other data processing centers, where a newly developed system is used under normal operating conditions for several months, to test it, is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) Beta test data  
   b) String test data  
   c) Alpha test data  
   d) System test data

   answer: a — Beta test data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Beta test data.** Running a new system at a real branch or user site, under normal working conditions, for weeks or months is called *beta testing*, and the real data used there is beta test data.

   Testing before release happens in two stages:
   - **Alpha testing** is done first, inside the developer's organisation, by internal staff in a controlled lab.
   - **Beta testing** is done next, at the customer's site, by real users doing their daily work. The developers are usually not present. The site where this is done is called a *beta test site*.

   The question describes a branch office using the new system under normal conditions for several months, which is exactly beta testing.

   Why the other options are wrong:
   - **b) String test data** – used in *string testing*, where a group (a "string") of related programs is tested together before the full system test.
   - **c) Alpha test data** – alpha tests run at the developer's site, not at a branch under real conditions.
   - **d) System test data** – used by the testing team to test the complete system in a test environment, before acceptance by users.

   **Remember for the exam:**

   | Point | Alpha testing | Beta testing |
   |---|---|---|
   | Who | Internal testers/staff | Real end users |
   | Where | Developer's site / lab | Customer's site / real environment |
   | Control | Controlled | Not controlled |
   | Order | First | After alpha |
   | Other name | — | Field testing |

   - Both are forms of acceptance testing.

   </blockquote>
   </details>

16. **________ is natural language statements that look like programming code.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) Source code  
   B) Object code  
   C) Pseudo code  
   D) IPO chart

   answer: C — Pseudo code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Pseudo code.** Pseudocode is a way of writing an algorithm in plain English statements that look like program code but follow no real language's rules.

   "Pseudo" means "false" or "imitation". Pseudocode uses words like `IF`, `ELSE`, `WHILE`, `READ` and `PRINT` to show the steps of a program, but it is not written for a computer to run. It is written for people, so a programmer can plan the logic before coding in C, Java or any other language.

   ```text
   READ marks
   IF marks >= 40 THEN
       PRINT "Pass"
   ELSE
       PRINT "Fail"
   END IF
   ```

   Why the other options are wrong:
   - **A) Source code** – the real program written in a programming language with exact syntax.
   - **B) Object code** – the machine-level output produced by the compiler from source code.
   - **D) IPO chart** – an Input-Process-Output chart, a table that lists what goes in, what is done and what comes out; it is not code-like sentences.

   **Remember for the exam:**
   - Tools to plan program logic: algorithm, **pseudocode** (text), **flowchart** (diagram), decision table, structure chart, IPO chart.
   - Pseudocode has no standard syntax and cannot be compiled or run.
   - Flowchart symbols: oval = start/end, rectangle = process, diamond = decision, parallelogram = input/output.

   </blockquote>
   </details>

17. **The process of making object code form one system work on another type of system is called ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   A) Porting  
   B) Designing  
   C) Developing  
   D) Coding

   answer: A — Porting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Porting.** Porting is the process of changing a program so that it runs on a different type of computer system, such as a different CPU or operating system.

   A program made for one platform often cannot run directly on another, because the machine instructions, system calls or libraries are different. Porting adapts the software to the new environment. Usually the source code is modified where needed and then recompiled for the new system. The finished version is called a *port* (for example, "the Linux port of a game"). Software that is easy to port is called *portable*.

   Why the other options are wrong:
   - **B) Designing** – planning the structure of a system before coding.
   - **C) Developing** – the whole process of building new software.
   - **D) Coding** – writing program statements in a programming language.

   **Remember for the exam:**
   - **Portability** = how easily software can move from one platform to another; it is one of the quality attributes in the ISO 9126 / ISO 25010 quality models.
   - Java achieves portability with *bytecode* that runs on any JVM ("write once, run anywhere").
   - C is portable at the source level: the same code is recompiled for each machine.
   - **Compiler** turns source code into object code; **linker** joins object files into an executable; **loader** loads it into memory.
   - *Cross compiler* = runs on one machine but produces code for another machine.

   </blockquote>
   </details>

18. **Programmers being roughly out the logic they will use in the ________ stage of software SDLC.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   A) Design  
   B) Development  
   C) Implementation  
   D) Testing

   answer: A — Design  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Design.** Programmers rough out (sketch) the logic of a program in the design stage, before any code is written.

   In the design stage, the programmer decides *how* the program will solve the problem. The logic is planned with tools like an algorithm, pseudocode or a flowchart. Many textbooks call this step "plan the logic" or "program design". Only after the logic is clear does the programmer move to coding. Planning first means fewer errors and less rework later.

   Why the other options are wrong:
   - **B) Development** – the logic is turned into real code here; it is not just roughed out.
   - **C) Implementation** – the finished system is installed and put into use.
   - **D) Testing** – the program is run to find errors; the logic already exists.

   **Remember for the exam:**
   - Program Development Life Cycle (PDLC): define/understand the problem → **design (plan the logic)** → code the program → test and debug → document → implement/maintain.
   - Design tools: algorithm, pseudocode, flowchart, structure chart, decision table.
   - *Top-down design* breaks the problem into smaller modules step by step (stepwise refinement).
   - *Desk checking* means tracing the logic by hand on paper before running it.

   </blockquote>
   </details>

19. **Which of the following is a project scheduling method that can be applied to software development?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) PERT  
   B) CPM  
   C) Both A & B  
   D) CMM

   answer: C — Both A & B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Both A & B.** PERT and CPM are both project scheduling methods, and both can be used to schedule a software project.

   Both techniques draw the project as a *network diagram*: each task is a node or arrow, and arrows show which task must finish before another can start. From this network the manager finds the total project time and the tasks that cannot be delayed.
   - **PERT (Program Evaluation and Review Technique)** is used when task times are uncertain. It uses three time estimates — optimistic (O), most likely (M) and pessimistic (P) — and the expected time $t_e = (O + 4M + P)/6$. So it is *probabilistic*.
   - **CPM (Critical Path Method)** is used when task times are known. It is *deterministic* and also helps balance time against cost.

   Why the other options are wrong:
   - **A) PERT** and **B) CPM** alone – each is correct, but each is only half of the answer, since both apply.
   - **D) CMM** – the *Capability Maturity Model* measures how mature an organisation's software process is (5 levels). It is not a scheduling method.

   **Remember for the exam:**
   - **Critical path** = the longest path in the network; it gives the shortest possible project time. Tasks on it have zero *slack* (float).
   - **Gantt chart** = a bar chart of tasks against time; also a scheduling tool.
   - CMM levels: Initial → Repeatable → Defined → Managed → Optimizing.
   - Effort estimation (not scheduling) tools: COCOMO, function point analysis.

   </blockquote>
   </details>

20. **Program background, program functions and computing requirements are part of-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) decision box  
   B) statement box  
   C) operations detail  
   D) none of these

   answer: C — operations detail  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) operations detail.** Program background, program functions and computing requirements describe how the program works in use, so they belong to the *operations detail* part of the program documentation.

   When a program is documented for the people who run and support it, the document explains the background of the program (why it exists), its functions (what it does) and its computing requirements (the hardware, software and data it needs). This descriptive section is called the operations detail (operations description) of the program.

   Why the other options are wrong:
   - **A) decision box** – a diamond-shaped flowchart symbol for a yes/no question. It holds a condition, not documentation.
   - **B) statement box** – a rectangle-shaped flowchart symbol for a processing step. It holds one instruction.
   - **D) none of these** – wrong, because option C fits.

   **Remember for the exam:**
   - Flowchart symbols: oval/terminal = start or stop; rectangle (process/statement box) = a processing step; diamond (decision box) = a condition with yes/no exits; parallelogram = input/output; arrow = flow line; small circle = connector.
   - *Program documentation* includes: program description, program specification, flowcharts or pseudocode, source listing, test data and results, and an operations (user/operator) manual.
   - Good documentation makes maintenance much easier.

   </blockquote>
   </details>

21. **Which of the following is not a Software Development Life Cycle Phase?** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 395], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) Test Closure  
   B) Coding  
   C) Testing  
   D) None of these

   answer: A — Test Closure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Test Closure.** Test closure is the last phase of the *Software Testing Life Cycle (STLC)*, not a phase of the Software Development Life Cycle (SDLC).

   The SDLC describes how the whole software is built: requirement analysis, design, coding, testing, deployment and maintenance. Testing is one phase inside it. The STLC zooms into that testing work and has its own phases. Test closure is the STLC phase where the testing team checks that testing is complete, collects test metrics, writes the test closure report and records lessons learned.

   Why the other options are wrong:
   - **B) Coding** – a core SDLC phase (also called implementation or development).
   - **C) Testing** – also a core SDLC phase.
   - **D) None of these** – wrong, because Test Closure is not an SDLC phase.

   **Remember for the exam:**

   | SDLC phases | STLC phases |
   |---|---|
   | Planning / feasibility | Requirement analysis (for testing) |
   | Requirement analysis | Test planning |
   | Design | Test case development |
   | Coding | Test environment setup |
   | Testing | Test execution |
   | Deployment | **Test closure** |
   | Maintenance | |

   - STLC runs inside the testing part of the SDLC.
   - The main output of test planning is the *test plan*; of test closure, the *test closure report*.

   </blockquote>
   </details>

22. **Which of the following requires the most time in SDLC?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 395], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 419], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Requirement Analysis  
   B) Testing  
   C) Deployment  
   D) Design

   answer: B — Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Testing.** Among the phases given, testing usually takes the most time and effort, because the software is tested at many levels and every bug found must be fixed and re-tested.

   Testing is not one quick check. The software goes through unit testing, integration testing, system testing and acceptance testing. At each level, defects are found, sent back to developers, fixed and tested again (*regression testing*). Many textbooks say testing can take about 30–50% of the development effort. That is why it is the longest of the listed phases.

   Why the other options are wrong:
   - **A) Requirement Analysis** – very important, but usually shorter than testing.
   - **C) Deployment** – installing and releasing the software is a short phase.
   - **D) Design** – takes real effort, but less than the repeated testing cycles.

   Note: if **maintenance** were an option, it would be the answer for the whole life of a product, since maintenance often costs 60% or more of total life-cycle cost. Here it is not listed, so testing is the best choice.

   **Remember for the exam:**
   - Longest/costliest phase over the whole product life → **maintenance**.
   - Most effort among development phases → **testing**.
   - Most expensive errors to fix → errors made in the **requirements** phase.
   - Levels of testing (in order): unit → integration → system → acceptance.

   </blockquote>
   </details>

23. **Waterfall model phase in which system design is prepared and this system design helps is specifying system requirements and define overall system architecture is-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 419], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) planning  
   B) modeling  
   C) construction  
   D) communication

   answer: B — modeling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) modeling.** In Pressman's waterfall model, the *modeling* phase is where analysis and design are done — the system design is prepared and the overall architecture is defined.

   Roger Pressman describes the waterfall model using five generic *framework activities*. Each activity flows into the next:
   - **Communication** – project initiation and requirement gathering with the customer.
   - **Planning** – estimating, scheduling and tracking.
   - **Modeling** – *analysis* and *design*: turning requirements into a system design and architecture.
   - **Construction** – coding and testing.
   - **Deployment** – delivery, support and feedback.

   The question describes "system design is prepared ... define overall system architecture", which matches modeling.

   Why the other options are wrong:
   - **A) planning** – deals with estimates, schedule and resources, not system design.
   - **C) construction** – writes the code and tests it, using the design already made.
   - **D) communication** – collects requirements from the customer; no design is produced yet.

   **Remember for the exam:**

   | Pressman activity | Tasks inside it |
   |---|---|
   | Communication | Project initiation, requirement gathering |
   | Planning | Estimating, scheduling, tracking |
   | Modeling | Analysis, design |
   | Construction | Code, test |
   | Deployment | Delivery, support, feedback |

   - These five activities form the *generic process framework* used by every Pressman process model.
   - *Umbrella activities* (project tracking, risk management, quality assurance, configuration management) run across all of them.

   </blockquote>
   </details>

24. **Method used in writing and design of a program is termed as-** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 419]*  
   A) Bottom-up method  
   B) top-down method  
   C) split method  
   D) None of these

   answer: B — top-down method  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) top-down method.** The top-down method is the standard approach for writing and designing a program: start with the whole problem and break it step by step into smaller parts.

   In top-down design, the programmer first writes the main task in one line, then splits it into a few sub-tasks, then splits each sub-task again, until every piece is small enough to code easily. This is also called *stepwise refinement*. It produces a tree of modules, which makes the program easy to understand, test and maintain. Structured programming languages like C and Pascal follow this approach.

   Why the other options are wrong:
   - **A) Bottom-up method** – builds small, low-level parts first and joins them into bigger ones. It is a real method (common in object-oriented programming), but the classic method named for program writing and design is top-down.
   - **C) split method** – not a standard name for a program design method.
   - **D) None of these** – wrong, because top-down is a correct answer.

   **Remember for the exam:**

   | Point | Top-down | Bottom-up |
   |---|---|---|
   | Starts from | Overall problem | Small basic modules |
   | Direction | Big → small | Small → big |
   | Typical in | Structured/procedural (C, Pascal) | Object-oriented (C++, Java) |
   | Integration testing needs | **Stubs** (dummy lower modules) | **Drivers** (dummy upper modules) |

   - Other names for top-down design: stepwise refinement, structured design, modular programming.

   </blockquote>
   </details>

25. **In which model prototype can be developed?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Unified Process  
   B) Waterfall Model  
   C) Evolutionary-model  
   D) All of the above

   answer: C — Evolutionary-model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Evolutionary-model.** A prototype is developed in the evolutionary (prototyping) model, which builds a quick working model early and keeps improving it from user feedback.

   A *prototype* is an early, simple version of the software that shows how the final system will look and work. In the prototyping model the team gathers basic requirements, makes a quick design, builds the prototype, lets users try it, and refines it again and again. In *evolutionary prototyping* the prototype is not thrown away; it is improved step by step until it becomes the final product. Pressman lists prototyping and spiral under the "evolutionary process models".

   ![Prototyping model: requirement gathering, quick design, build a prototype, initial user evaluation, refining prototype, implement product and maintain](images/software-engineering-prototyping-model-phases.webp)
   *Figure: Phases of the prototyping model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) Unified Process** – an iterative use-case-driven process. It may build architectural prototypes, but it is not *the* prototype model.
   - **B) Waterfall Model** – strictly sequential; no prototype is built.
   - **D) All of the above** – cannot be right because waterfall has no prototyping stage.

   **Remember for the exam:**
   - Prototyping is best when requirements are unclear or the user interface is important.
   - **Throwaway (rapid) prototyping** – prototype is discarded after requirements are clear.
   - **Evolutionary prototyping** – prototype grows into the final system.
   - Other types: incremental prototyping, extreme prototyping (web apps).
   - Drawback: users may think the prototype is the finished product.

   </blockquote>
   </details>

26. **In Agile, backlog refers to the list of:** *[49th Special BCS (Computer Science) nipu bhai mcq 831]*  
   (a) completed tasks  
   (b) pending bugs  
   (c) features and tasks to be developed  
   (d) rejected requirements

   answer: c — features and tasks to be developed  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) features and tasks to be developed.** In Agile, the backlog is an ordered list of all the features, user stories, fixes and tasks that the team still has to build.

   The *product backlog* is owned by the Product Owner. The most valuable items sit at the top, and they are written in more detail because they will be built soon. At the start of each sprint, the team picks top items into the *sprint backlog*, which is the work for that sprint plus a plan for doing it. The backlog keeps changing as new needs appear — this is called *backlog refinement* (or grooming).

   Why the other options are wrong:
   - **(a) completed tasks** – finished work leaves the backlog; it becomes part of the increment.
   - **(b) pending bugs** – bugs can be backlog items, but the backlog is much more than a bug list.
   - **(d) rejected requirements** – rejected items are removed from the backlog, not kept in it.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Product backlog | Ordered list of everything the product needs; owned by Product Owner |
   | Sprint backlog | Items chosen for one sprint + the plan; owned by developers |
   | User story | "As a [user], I want [goal] so that [reason]" |
   | Epic | A big story split into smaller stories |
   | Story points | Relative estimate of effort |
   | Burndown chart | Shows remaining work against time |
   | Velocity | Story points finished per sprint |

   </blockquote>
   </details>

27. **In Agile, software is delivered:** *[49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) at the end of the project  
   (b) in small incremental iterations  
   (c) after complete documentation  
   (d) only when all features have been implemented

   answer: b — in small incremental iterations  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) in small incremental iterations.** Agile delivers working software little by little, at the end of every short iteration, instead of one big delivery at the end.

   An *iteration* (called a *sprint* in Scrum) lasts about 1–4 weeks. In each one, the team designs, codes and tests a few features, so a small working piece of the product — an *increment* — is ready to show or release. Each new increment adds to the previous ones. The customer can start using useful parts early and give feedback that shapes the next iteration.

   Why the other options are wrong:
   - **(a) at the end of the project** – that is how the waterfall model delivers.
   - **(c) after complete documentation** – Agile values working software over comprehensive documentation.
   - **(d) only when all features have been implemented** – Agile releases useful parts early; it does not wait for everything.

   **Remember for the exam:**
   - *Iterative* = repeat the cycle again and again to improve; *incremental* = add a new piece each time. Agile is both.
   - Agile principle: "Deliver working software frequently, from a couple of weeks to a couple of months, with a preference for the shorter timescale."
   - Working software is the primary measure of progress.
   - Continuous integration (CI) and continuous delivery (CD) support frequent delivery.

   </blockquote>
   </details>

28. **Which SDLC model is risk-driven?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Spiral model  
   B. RAD model  
   C. Waterfall model  
   D. V-model

   answer: A — Spiral model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Spiral model.** Barry Boehm's spiral model is called *risk-driven* because every loop of the spiral starts by finding the biggest risks and reducing them (often by building a prototype) before more money is spent.

   An *SDLC model* (Software Development Life Cycle model) is a plan for the order in which a team does requirements, design, coding, testing and delivery. Boehm first described the spiral model in 1986 and published it widely in 1988 (IEEE *Computer*). His own words: it creates "a risk-driven approach to the software process rather than a primarily document-driven or code-driven process." A *risk* is anything that might go wrong, such as unclear requirements, a new technology, a tight budget or a too-short deadline.

   The project moves round and round a spiral. Each loop is one phase, and each loop passes through **four quadrants**:
   - **Quadrant 1 – Determine objectives:** set goals, find alternative solutions and constraints.
   - **Quadrant 2 – Identify and resolve risks:** do risk analysis; build prototypes to test risky ideas.
   - **Quadrant 3 – Development and test:** design, code and test this loop's product.
   - **Quadrant 4 – Plan the next iteration:** review with the customer and plan the next loop.

   The distance from the centre shows the **cumulative cost**; the angle shows **progress**. Because of the loops, the spiral model is also an *evolutionary* and *iterative* model, and Boehm called it a "meta-model" because it can include waterfall or prototyping inside it.

   ![Boehm's spiral model drawn as a spiral crossing four quadrants labelled Determine objectives, Identify and resolve risks, Development and test, and Plan the next iteration, with prototypes 1, 2 and an operational prototype in the risk quadrant and cumulative cost growing outward](images/software-engineering-spiral-model-boehm.png)
   *Notice that every loop crosses quadrant 2 (risk analysis and prototyping) before any code is written.*
   *Image: Wikimedia Commons (public domain)*

   Why the other options are wrong:
   - **B) RAD model** – Rapid Application Development (James Martin, 1991). It aims at *speed*: very short cycles (about 60–90 days), reusable components, user workshops and time-boxing. It is not built around risk analysis.
   - **C) Waterfall model** – a linear, step-by-step, *document-driven* model (usually traced to Winston Royce, 1970). One phase must finish before the next starts; risk shows up late.
   - **D) V-model** – an extension of waterfall where every development phase has a matching testing phase (verification and validation model). It is *test-driven* planning, not risk-driven.

   **Remember for the exam**

   | Model | Key word | Best for |
   |---|---|---|
   | Waterfall | Linear, sequential, document-driven | Small projects with clear, fixed requirements |
   | V-model | Verification & validation, testing planned for each phase | Safety-critical systems with stable requirements |
   | Prototyping | Throw-away or evolutionary sample for user feedback | Unclear requirements |
   | Incremental | Deliver in parts (increments) | Early partial delivery |
   | Spiral | Risk-driven, four quadrants, prototypes | Large, costly, high-risk projects |
   | RAD | Speed, components, time-box | Projects needing quick delivery with active users |
   | Agile (Scrum, XP, Kanban) | Iterative, short sprints, working software | Changing requirements |

   - Spiral = Waterfall + Prototyping + **risk analysis**.
   - Main drawback of spiral: costly, and it needs experts in risk assessment; not good for small, low-risk projects.
   - Inventor: **Barry Boehm** (also known for COCOMO cost model and the "right product / product right" V&V questions).
   - **WINWIN spiral model** is a later Boehm version that adds stakeholder negotiation at the start of each loop.
   - Trap: "Which model has no risk analysis?" answer is usually Waterfall.

   </blockquote>
   </details>

29. **Which software development methodology follows a linear sequential model rather than an Agile iterative approach?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Scrum  
   B. Kanban  
   C. Extreme Programming (XP)  
   D. Waterfall

   answer: D — Waterfall  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Waterfall.** The Waterfall model is a linear, sequential model: requirements, design, implementation, testing, deployment and maintenance happen one after another, and each phase must finish before the next one starts. Scrum, Kanban and XP are all Agile approaches.

   The name comes from the picture of water falling down steps; it flows only downward. Its first detailed description is usually traced to **Winston W. Royce (1970)**, although Royce himself warned against using it without feedback loops. Waterfall is *plan-driven* and *document-driven*: all requirements are fixed at the start and signed off, and the customer usually sees working software only near the end.

   *Agile* is the opposite idea. The **Agile Manifesto (2001)** values "individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, and responding to change over following a plan." Agile methods build software in small, repeated cycles (*iterations*), show working software often, and welcome changing requirements.

   Everyday example: building a bridge is like Waterfall; you cannot change the design after the pillars are built. Cooking a new dish for friends is like Agile; you taste, adjust and taste again.

   Why the other options are wrong:
   - **A) Scrum** – an Agile framework with fixed-length iterations called **sprints** (one month or less, often 2 weeks). Roles: Product Owner, Scrum Master, Developers. Events: Sprint Planning, Daily Scrum (15 minutes), Sprint Review, Sprint Retrospective. Artifacts: Product Backlog, Sprint Backlog, Increment.
   - **B) Kanban** – an Agile/Lean method that shows work on a board (To Do, In Progress, Done) and limits **work in progress (WIP)**. Work flows continuously; there are no fixed sprints or fixed roles. It came from Toyota's production system.
   - **C) Extreme Programming (XP)** – an Agile method by **Kent Beck** (late 1990s, Chrysler C3 project). It is iterative with short releases and uses practices such as pair programming, test-driven development (TDD), continuous integration, refactoring, small releases and an on-site customer.

   **Remember for the exam**

   | Point | Waterfall | Agile (Scrum, Kanban, XP) |
   |---|---|---|
   | Flow | Linear, sequential | Iterative, incremental |
   | Requirements | Fixed at the start | Can change any time |
   | Customer involvement | Mainly at start and end | Continuous |
   | Delivery | One big delivery at the end | Small working pieces often |
   | Documentation | Heavy | Light ("just enough") |
   | Testing | A separate phase after coding | Throughout every iteration |
   | Risk | Problems found late | Problems found early |
   | Best for | Small projects with clear, stable requirements; fixed contracts | Projects with changing or unclear requirements |

   - Waterfall phases: Requirements analysis → System design → Implementation (coding) → Testing (integration and system) → Deployment → Maintenance.
   - Other linear/plan-driven models: **V-model** (waterfall with a matching test phase for each step). Iterative models: Spiral, Incremental, RAD, Prototyping, RUP.
   - XP's original four values: communication, simplicity, feedback, courage; **respect** was added in 2004.
   - Scrum's five values: commitment, courage, focus, openness, respect.
   - Other Agile methods: DSDM, Crystal, Feature-Driven Development (FDD), Lean Software Development, SAFe (scaled Agile).
   - The Agile Manifesto has **4 values and 12 principles**, written by 17 software developers who met at Snowbird, Utah in February 2001.

   </blockquote>
   </details>

## Software Design & Metrics (17)

1. **Which architecture allows application components to scale independently?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Monolithic architecture  
   B) Two-tier architecture  
   C) Microservices architecture  
   D) Multi-tier architecture

   answer: C — Microservices architecture  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Microservices architecture.** In microservices, each part of the application is a separate small service, so each one can be scaled on its own.

   *Scaling* means adding more computing power or more copies of a program to handle more users. In a microservices design, an online shop could have separate services for products, cart, orders and payments, each running in its own process and often with its own database. If only the payment service is busy, the team adds more copies of just that service. Each service can also be deployed and updated independently.

   Why the other options are wrong:
   - **A) Monolithic architecture** – the whole application is one unit. To scale one busy part, you must scale the entire application.
   - **B) Two-tier architecture** – client and server/database; the server side is still scaled as one block.
   - **D) Multi-tier architecture** – splits the system into layers (presentation, business logic, data). Layers can be scaled, but not each individual business component.

   **Remember for the exam:**

   | Point | Monolithic | Microservices |
   |---|---|---|
   | Structure | One single unit | Many small services |
   | Deployment | Whole app together | Each service separately |
   | Scaling | Whole app | Each service independently |
   | Failure | Can bring down the whole app | Usually limited to one service |
   | Technology | One stack | Each service can use its own |

   - Services talk through APIs (often REST) or message brokers; an *API gateway* is the single entry point for clients.
   - Docker (containers) and Kubernetes (orchestration) are commonly used to run microservices.

   </blockquote>
   </details>

2. **Which architecture decomposes an application into small, independently deployable services?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) Microservices  
   (b) Monolithic  
   (c) Layered  
   (d) Peer-to-peer

   answer: a — Microservices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Microservices.** Microservices architecture breaks an application into small services, each doing one business job, and each service can be deployed on its own.

   Each microservice is small, runs in its own process and usually owns its own database (the *database per service* pattern). Clients reach the services through an *API gateway*, and services talk to each other with APIs or through a *message broker*. Because the services are loosely connected, one team can change and redeploy its service without touching the others.

   ![Microservices architecture: web and mobile clients call an API gateway that routes to catalog, cart, discount and ordering services, each with its own database, linked by a message broker](images/software-engineering-microservices-api-gateway-architecture.webp)
   *Figure: A microservices system with an API gateway and a database per service. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) Monolithic** – the whole application is built and deployed as one single unit.
   - **(c) Layered** – the code is arranged in horizontal layers (presentation, business, data), but it is usually deployed as one application.
   - **(d) Peer-to-peer** – computers (peers) talk directly to each other with no central server; it is about network roles, not splitting an application into services.

   **Remember for the exam:**
   - Microservices features: small and focused, independent deployment, independent scaling, own database, technology freedom, fault isolation.
   - Supporting tools: Docker containers, Kubernetes, API gateway, service discovery, message brokers (Kafka, RabbitMQ).
   - Older related idea: **SOA** (Service-Oriented Architecture) uses larger services, often linked by an enterprise service bus (ESB).
   - Moving a monolith to microservices step by step uses the *Strangler Fig* pattern.

   </blockquote>
   </details>

3. **A control-flow graph (one connected component) has 14 edges and 11 nodes. Its cyclomatic complexity is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) 3  
   (b) 4  
   (c) 5  
   (d) 6

   answer: c — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 5.** For a control-flow graph, cyclomatic complexity is $V(G) = E - N + 2P$, and here that gives 14 − 11 + 2 = 5.

   **Cyclomatic complexity** (proposed by Thomas McCabe in 1976) counts the number of *linearly independent paths* through a program. A *control-flow graph* (CFG) draws each block of code as a **node** and each possible jump between blocks as an **edge**. *P* is the number of connected components, which is 1 for a single program or function.

   Step-by-step:

   - Step 1: E = 14 edges, N = 11 nodes, P = 1.
   - Step 2: $V(G) = E - N + 2P = 14 - 11 + 2 \times 1$.
   - Step 3: $V(G) = 3 + 2 = 5$.

   So the program has 5 independent paths, and basis path testing needs at least 5 test cases.

   Why the other options are wrong:

   - (a) 3 is only E − N; it forgets the + 2P part.
   - (b) 4 would be E − N + 1, which is not the formula for one component.
   - (d) 6 has no basis in the formula.

   ![Flowchart with Start, A = 10, a decision B > C with Yes branch A = B and No branch A = C, both joining Print A, B, C, then Stop](images/software-engineering-cyclomatic-complexity-control-flow-graph.webp)
   *Figure: A small program as a control-flow graph. It has one decision, so V(G) = 2. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Way to compute V(G) | Formula |
   |---|---|
   | Edges and nodes | E − N + 2P (E − N + 2 for one program) |
   | Decision points | P + 1, where P = number of predicate (decision) nodes |
   | Regions | number of closed regions of the planar graph + 1 outer region |
   | Strongly connected graph (exit joined back to entry) | E − N + P |

   - V(G) is used in **white box** testing (basis path testing).
   - V(G) = number of independent paths = minimum number of test cases for basis path coverage.
   - 1–10 is usually treated as simple, low-risk code; above 10 the code gets harder to test.

   </blockquote>
   </details>

4. **A good software design should have:** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 773]*  
   (a) High cohesion and low coupling  
   (b) Low cohesion and low coupling  
   (c) High cohesion and high coupling  
   (d) Low cohesion and high coupling

   answer: a — High cohesion and low coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) High cohesion and low coupling.** A good module does one focused job (high cohesion) and depends on other modules as little as possible (low coupling).

   A **module** is one part of a program, such as a function, class or file. Two measures describe how good the split into modules is:

   - **Cohesion** tells how strongly the parts *inside* one module belong together. High cohesion means everything in the module works toward one clear purpose.
   - **Coupling** tells how much one module depends on *other* modules. Low coupling means a change in one module rarely breaks another.

   With high cohesion and low coupling, modules are easy to understand, test, reuse and change one at a time.

   Why the other options are wrong:

   - (b) Low cohesion means a module mixes unrelated jobs, so it is hard to understand and maintain.
   - (c) High coupling means modules depend heavily on each other, so one change spreads everywhere.
   - (d) Low cohesion and high coupling is the worst combination of all.

   ![Types of cohesion arranged from high (functional) at the top to low (coincidental) at the bottom](images/software-engineering-cohesion-types-high-to-low.png)
   *Figure: Types of cohesion from best to worst. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Cohesion, best to worst: **Functional** > Sequential > Communicational > Procedural > Temporal > Logical > **Coincidental**.
   - Coupling, best to worst: **Data** > Stamp > Control > External > Common > **Content**.
   - Best cohesion = functional; worst cohesion = coincidental.
   - Best coupling = data coupling; worst coupling = content coupling.
   - Cohesion is an *intra*-module measure; coupling is an *inter*-module measure.

   </blockquote>
   </details>

5. **What is a key characteristic of microservices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) Single executable for all functions  
   (b) Independent deployment  
   (c) One shared process  
   (d) No network communication

   answer: b — Independent deployment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Independent deployment.** In a microservices system, each small service can be built, deployed and scaled on its own, without redeploying the rest of the application.

   **Microservices** is an architecture style where one application is split into many small services. Each service handles one business function (for example, cart, payment or orders), often keeps its own database, and talks to other services over the network, usually through APIs (HTTP/REST, gRPC or a message broker). Because the services are loosely coupled, a team can update the payment service today without touching the cart service.

   Why the other options are wrong:

   - (a) A single executable for all functions is a **monolithic** application, the opposite of microservices.
   - (c) One shared process is again a monolith; microservices run as separate processes.
   - (d) Microservices *depend* on network communication, because each service runs separately.

   ![Microservices architecture: web and mobile clients call an API Gateway, which routes to Catalog, Shopping Cart, Discount and Ordering services, each with its own database, connected by a message broker](images/software-engineering-microservices-api-gateway-architecture.webp)
   *Figure: Microservices behind an API gateway, each with its own database. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Point | Monolithic | Microservices |
   |---|---|---|
   | Deployment | whole app at once | each service separately |
   | Scaling | whole app | each service separately |
   | Database | usually one shared | often one per service |
   | Technology | one stack | each service may use its own |
   | Failure | one bug can bring down all | failure is more isolated |

   - **API Gateway**: the single entry point that routes client requests to the right service.
   - Common challenges: network latency, data consistency, harder testing and debugging.

   </blockquote>
   </details>

6. **Which UML diagram is primarily used to represent the interactions between users and a software system?** *[Combined Bank Officer (IT) 2026 nipu bhai mcq 313], [Combined Bank Officer (IT) 2026 nipu bhai mcq 364], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Class Diagram  
   (b) Sequence Diagram  
   (c) Use Case Diagram  
   (d) Activity Diagram

   answer: c — Use Case Diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Use Case Diagram.** A use case diagram shows the users (actors) of a system and the functions (use cases) they can use.

   **UML** (Unified Modeling Language) is a standard set of diagrams for designing software. A **use case diagram** gives a high-level picture of *what* the system does for its users:

   - **Actor** (stick figure): a user, another system or a device outside the system.
   - **Use case** (oval): one function the system offers, such as "Withdraw cash".
   - **System boundary** (rectangle): separates the system from its actors.
   - Relationships: association (actor to use case), `<<include>>`, `<<extend>>` and generalization.

   It is usually drawn during requirement analysis, before any detailed design.

   Why the other options are wrong:

   - (a) A **class diagram** shows classes, attributes, methods and their relationships — the static structure, not user interaction.
   - (b) A **sequence diagram** shows messages between objects in time order; it describes *how* one scenario runs inside the system, not the overall user–system functions.
   - (d) An **activity diagram** shows the flow of steps in a process, like a flowchart.

   ![UML 2.x diagram types: 7 structural diagrams and 7 behavioral diagrams including 4 interaction diagrams](images/software-engineering-uml-diagram-types.webp)
   *Figure: The UML diagram family. Source: GeeksforGeeks.*

   **Remember for the exam**

   - UML 2.x has 14 diagrams: 7 **structural** + 7 **behavioral**.
   - Structural: class, object, component, deployment, package, composite structure, profile.
   - Behavioral: use case, activity, state machine, plus 4 interaction diagrams (sequence, communication, timing, interaction overview).
   - `<<include>>` = always performed; `<<extend>>` = optional or conditional behaviour.

   </blockquote>
   </details>

7. **Which principle is followed during user interface design?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) High coupling  
   (b) User-centered design  
   (c) sequential processing  
   (d) Cost optimization

   answer: b — User-centered design  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) User-centered design.** A user interface (UI) should be designed around the needs, goals and abilities of the people who will use it.

   **User-centered design (UCD)** is a design approach that keeps the user in focus at every stage. Designers first study who the users are, what tasks they do and where they work. They then build designs, test them with real users, and improve them again and again (an *iterative* process). The result is an interface that is easy to learn, easy to use and pleasant.

   Why the other options are wrong:

   - (a) **High coupling** means modules depend heavily on each other. It is a code design flaw to avoid, not a UI principle.
   - (c) **Sequential processing** describes how a computer runs tasks one after another; it says nothing about how a screen should look or behave.
   - (d) **Cost optimization** is a project management goal, not a UI design principle.

   **Remember for the exam**

   - Core UCD principles: understand users, tasks and environment; involve users throughout; evaluate with users; iterate; consider the whole user experience; use a multidisciplinary team.
   - Shneiderman's "golden rules" of UI design include: strive for consistency, offer informative feedback, prevent errors, permit easy reversal of actions (undo), and reduce short-term memory load.
   - **Usability** is the quality goal of UI design: learnability, efficiency, memorability, few errors, satisfaction.

   </blockquote>
   </details>

8. **In a class definition with 10 methods, to make the class maximally cohesive number ofconnections required among the methods are-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 504 (ET: ANZA)]*  
   (a) 90  
   (b) 100  
   (c) 10  
   (d) 45

   answer: d — 45  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 45.** A class is maximally cohesive when every method is connected to every other method, and 10 methods have 10 × 9 / 2 = 45 such pairs.

   **Cohesion** of a class measures how closely its methods are related. Two methods are *connected* when they work on (use) the same instance variable. Maximum cohesion means every method is directly connected to every other method, so the methods form a *complete graph*.

   Step-by-step:

   - Step 1: Each connection joins one pair of methods.
   - Step 2: The number of different pairs from n methods is $\binom{n}{2} = \dfrac{n(n-1)}{2}$.
   - Step 3: For n = 10: $\dfrac{10 \times 9}{2} = 45$.

   The same question appeared in ISRO CS 2020, with the key "45 direct connections and 0 indirect connections".

   Why the other options are wrong:

   - (a) 90 = 10 × 9 counts every pair twice (A–B and B–A are the same connection).
   - (b) 100 = 10 × 10 also counts each method with itself.
   - (c) 10 connections would only link the methods in a ring, not every pair.

   **Remember for the exam**

   - Pairs among n items = n(n − 1)/2 (also the number of edges in a complete graph Kₙ).
   - **TCC** (Tight Class Cohesion) = direct connections ÷ n(n − 1)/2; **LCC** (Loose Class Cohesion) also counts indirect connections.
   - **LCOM** (Lack of Cohesion of Methods) counts method pairs that share *no* variable; lower LCOM = better cohesion.
   - Good design: **high cohesion, low coupling**.

   </blockquote>
   </details>

9. **Cyclomatic complexity is a software metric used in _____** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 2024 nipu bhai mcq 419], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 899], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 505 (ET: ANZA)]*  
   (a) White box testing  
   (b) Black box testing  
   (c) Grey box testing  
   (d) None of these

   answer: a — White box testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) White box testing.** Cyclomatic complexity is computed from the program's control-flow graph, so the tester must see the code's internal structure — that is white box testing.

   **White box testing** (also called glass box or structural testing) designs test cases by looking *inside* the code: its branches, loops and paths. **Cyclomatic complexity**, V(G), counts the number of linearly independent paths through the code. In **basis path testing**, a white box technique, the tester draws the control-flow graph, computes V(G), and writes at least V(G) test cases so that every independent path runs at least once.

   Why the other options are wrong:

   - (b) **Black box testing** checks inputs and outputs only, without looking at the code, so it cannot use a code-structure metric.
   - (c) **Grey box testing** uses partial knowledge of the internals (for example the database design), but path counting from the full control-flow graph is classic white box work.
   - (d) "None of these" is wrong because (a) is correct.

   **Remember for the exam**

   | White box techniques | Black box techniques |
   |---|---|
   | Basis path testing (uses V(G)) | Equivalence partitioning |
   | Statement / branch / condition coverage | Boundary value analysis |
   | Loop testing | Decision table testing |
   | Data flow testing | State transition testing |

   - V(G) = E − N + 2 = decision nodes + 1 = number of regions.
   - Cyclomatic complexity was introduced by **Thomas McCabe** (1976).

   </blockquote>
   </details>

10. **The degree of interaction between two modules is known as-** *[NPCBL Executive Trainee (Software) 2023 compact it 40 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Cohesion  
   b) Strength  
   c) Inheritance  
   d) Coupling

   answer: d — Coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Coupling.** Coupling is the degree of interaction, or interdependence, between two modules.

   When one module calls another, passes data to it, or shares global data with it, the two modules are *coupled*. The more they depend on each other, the higher the coupling. Good design aims for **low coupling**, so that a change inside one module has little effect on the others.

   Why the other options are wrong:

   - a) **Cohesion** measures how strongly the elements *inside one* module belong together, not the interaction between two modules.
   - b) **Strength** is sometimes used as another name for cohesion ("module strength"), so it is also about the inside of one module.
   - c) **Inheritance** is an object-oriented feature where a class reuses another class's members; it is not a measure.

   ![Types of coupling arranged from best (data coupling) at the top to worst (content coupling) at the bottom](images/software-engineering-coupling-types-best-to-worst.png)
   *Figure: Types of coupling from best (lowest) to worst (highest). Source: GeeksforGeeks.*

   **Remember for the exam**

   | Coupling type | What the modules share |
   |---|---|
   | Data (best) | only simple data parameters |
   | Stamp | a whole data structure (record) |
   | Control | a flag that controls the other's logic |
   | External | an external format, device or protocol |
   | Common | global data |
   | Content (worst) | one module changes or jumps into another's code |

   - Coupling = *inter*-module; cohesion = *intra*-module.
   - Good design: **low coupling, high cohesion**.

   </blockquote>
   </details>

11. **Assuming the existence of a start and end nodes for a program graph (PG), the total number of Paths is equivalent to _______ set of test data required to test software.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 939]*  
   (a) Minimum  
   (b) Maximum  
   (c) Optimum  
   (d) Supreme

   answer: a — Minimum  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Minimum.** Each path from the start node to the end node must be run by at least one test case, so the number of paths gives the *minimum* number of test data sets needed.

   A **program graph** (or control-flow graph) shows each block of code as a node and each jump as an edge, with one start node and one end node. In **path testing**, a white box technique, the goal is to run every path at least once. One set of test data drives the program along one path, so you need *at least* as many test data sets as there are paths to cover. You may add more tests (for boundaries, errors, and so on), so the path count is a lower bound, not an upper limit.

   In practice, the full number of paths can be huge (loops create very many). So testers use the **independent paths**, counted by cyclomatic complexity V(G), and V(G) is the minimum number of test cases for **basis path testing**.

   Why the other options are wrong:

   - (b) Maximum: more tests than paths are always allowed, so the path count is not a maximum.
   - (c) Optimum: the count does not say anything about the best (optimal) test set.
   - (d) Supreme: this is not a testing term.

   **Remember for the exam**

   - V(G) = E − N + 2 = predicate nodes + 1 = number of regions.
   - V(G) = number of independent paths = minimum test cases for basis path coverage.
   - Coverage strength: path coverage ⊃ branch coverage ⊃ statement coverage.
   - A loop can make the total number of paths infinite, which is why basis paths are used.

   </blockquote>
   </details>

12. **In software development, value adjustment factors include the following among others:** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 936], [nipu bhai mcq 414]*  
   (a) the criticality of the performance and reusability of the code  
   (b) number of lines of code in the software.  
   (c) number of technical manpower and hardware costs  
   (d) time period available and the level of user friendliness

   answer: a — the criticality of the performance and reusability of the code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) the criticality of the performance and reusability of the code.** The value adjustment factor (VAF) in function point analysis is built from 14 general system characteristics, and *performance criticality* and *code reusability* are two of them.

   **Function point (FP) analysis**, created by Allan Albrecht at IBM, measures software size by its functions, not by lines of code. First the five function types are counted to get the **unadjusted function points (UFP)**. Then each of the **14 general system characteristics (GSCs)** is rated from 0 (no influence) to 5 (essential). Their total is F (0 to 70).

   - $VAF = 0.65 + 0.01 \times F$, so VAF lies between 0.65 and 1.35.
   - $FP = UFP \times VAF$.

   Why the other options are wrong:

   - (b) Lines of code is a different size metric (LOC); FP is designed to be independent of LOC.
   - (c) Manpower and hardware cost are cost inputs, not GSCs.
   - (d) Time available is a schedule constraint; "user friendliness" alone is not how the GSCs are listed.

   **Remember for the exam**

   - The 14 GSCs: data communications, distributed data processing, **performance**, heavily used configuration, transaction rate, online data entry, end-user efficiency, online update, complex processing, **reusability**, installation ease, operational ease, multiple sites, facilitate change.
   - Five function types: External Input (EI), External Output (EO), External Inquiry (EQ), Internal Logical File (ILF), External Interface File (EIF).
   - VAF range 0.65–1.35 (each GSC 0–5, so F is 0–70).
   - VAF is also called CAF (Complexity Adjustment Factor) in some books.

   </blockquote>
   </details>

13. **________ is qualitative measure that refers to the number of connections between a ‘calling’ and a ‘called’ module and the complexity of these connections.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   a) Coupling  
   b) Cohesion  
   c) Both A and B  
   d) None of them

   answer: a — Coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Coupling.** Coupling describes how many connections exist between a calling module and a called module, and how complex those connections are.

   **Coupling** is a *qualitative* measure: we describe it as low or high, or by type (data, stamp, control and so on), rather than as an exact number. When a module calls another, they are connected through parameters, shared data or control flags. Few, simple connections (such as passing a couple of values) mean **low coupling**. Many or complex connections (such as sharing global data or changing each other's code) mean **high coupling**. Low coupling makes modules easier to change and test on their own.

   Why the other options are wrong:

   - b) **Cohesion** is about the relationship among the elements *inside one* module, not the links between a calling and a called module.
   - c) "Both A and B" is wrong because cohesion does not describe connections between modules.
   - d) "None of them" is wrong because coupling fits exactly.

   **Remember for the exam**

   - Coupling = *inter*-module (between modules); cohesion = *intra*-module (inside one module).
   - Coupling types, best to worst: Data → Stamp → Control → External → Common → Content.
   - Cohesion types, best to worst: Functional → Sequential → Communicational → Procedural → Temporal → Logical → Coincidental.
   - Pressman: coupling is "a qualitative indication of the degree to which a module is connected to other modules"; cohesion is "a qualitative indication of the degree to which a module focuses on just one thing".
   - Goal: **low coupling, high cohesion**.

   </blockquote>
   </details>

14. **ISO 9126 quality factors consist of –** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   a) process-ability, consistency, usefulness, adaptability, rationality and transportability  
   b) functionality, reliability, effectiveness, usability, maintainability and portability  
   c) functionality, consistency, effectiveness, adaptability, maintainability and transportability  
   d) None of them.

   answer: b — functionality, reliability, effectiveness, usability, maintainability and portability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) functionality, reliability, effectiveness, usability, maintainability and portability.** ISO 9126 defines six quality characteristics; option b lists them, except that the standard's word is **efficiency**, not "effectiveness".

   **ISO/IEC 9126** is an international standard for software product quality. Its six main characteristics are:

   - **Functionality**: does it do what is needed? (suitability, accuracy, interoperability, security)
   - **Reliability**: does it keep working? (maturity, fault tolerance, recoverability)
   - **Usability**: is it easy to use? (understandability, learnability, operability, attractiveness)
   - **Efficiency**: does it use time and resources well? (time behaviour, resource utilisation)
   - **Maintainability**: is it easy to change? (analysability, changeability, stability, testability)
   - **Portability**: can it move to another environment? (adaptability, installability, co-existence, replaceability)

   Option b matches five of the six names exactly and has "effectiveness" in the place of efficiency, so it is clearly the intended answer.

   Why the other options are wrong:

   - a) Process-ability, consistency, usefulness, rationality and transportability are not ISO 9126 characteristics.
   - c) Consistency, adaptability and transportability are not main characteristics (adaptability is only a sub-characteristic of portability).
   - d) "None of them" is wrong because b is the standard's list.

   ![ISO/IEC 9126 quality model tree: internal and external quality has six characteristics, and the quality in use model has effectiveness, productivity, safety and satisfaction](images/software-engineering-iso-9126-quality-model.png)
   *Figure: The ISO 9126 quality model. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Memory trick for the six: **F-R-U-E-M-P** (Functionality, Reliability, Usability, Efficiency, Maintainability, Portability).
   - ISO 9126's separate "quality in use" model has four: effectiveness, productivity, safety, satisfaction.
   - ISO 9126 was replaced by **ISO/IEC 25010** (2011), which has eight characteristics: it adds **security** and **compatibility**.
   - Other quality models: McCall (1977), Boehm (1978).

   </blockquote>
   </details>

15. **DFD stands for-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 240 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   A) data file disk  
   B) data flow diagram  
   C) disk flat database  
   D) disk file database

   answer: B — data flow diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) data flow diagram.** A DFD is a picture that shows how data moves through a system — from where it enters, through the processes that change it, to where it is stored or sent out.

   A **Data Flow Diagram (DFD)** models a system from the point of view of its data. It does not show control logic such as loops or decisions. It uses four symbols:

   - **External entity**: a person, organisation or system outside the system that sends or receives data (rectangle).
   - **Process**: work that turns input data into output data (circle or rounded rectangle).
   - **Data store**: a place where data is kept, such as a file or table (two parallel lines or an open rectangle).
   - **Data flow**: an arrow labelled with the data that moves.

   Why the other options are wrong:

   - A) "Data file disk", C) "disk flat database" and D) "disk file database" are not real expansions; they just mix storage words.

   ![Table of DFD symbols in Yourdon-DeMarco, Gane-Sarson, SSADM and Unified notations for external entity, process, data store and data flow](images/software-engineering-dfd-symbols.webp)
   *Figure: DFD symbols in the common notations. Source: GeeksforGeeks.*

   **Remember for the exam**

   - **Level 0 DFD** = **context diagram**: the whole system as a single process with its external entities.
   - Level 1 splits that process into main sub-processes; Level 2 goes deeper.
   - Two popular notations: **Yourdon & DeMarco** (process = circle) and **Gane & Sarson** (process = rounded rectangle).
   - DFD is a tool of **structured analysis**; a **data dictionary** describes every data item used in the DFD.
   - A DFD shows *data* flow; a flowchart shows *control* flow.

   </blockquote>
   </details>

16. **What is a code smell?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. A syntax error in the source code that stops it from compiling  
   B. Hidden malicious code that triggers when a condition is met  
   C. A run-time bug that crashes the program on certain inputs  
   D. A surface sign in working code that hints at a deeper problem

   answer: D — A surface sign in working code that hints at a deeper problem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) A surface sign in working code that hints at a deeper problem.** Martin Fowler defines a code smell as "a surface indication that usually corresponds to a deeper problem in the system." The code still compiles and runs; the smell only warns that its design may be weak.

   The term was coined by **Kent Beck** and made popular in Martin Fowler's 1999 book *Refactoring: Improving the Design of Existing Code* (chapter "Bad Smells in Code"). A smell is like a bad smell in a kitchen: it does not prove the food is rotten, but it tells you to go and check. In the same way, a very long method does not break the program, but it often means the method is doing too many jobs, which makes the code hard to read, test and change.

   The usual cure for a code smell is **refactoring**: changing the internal structure of code *without* changing what it does from the outside. For example, a long method is split into small methods (Extract Method), and copied code is moved into one shared function.

   Why the other options are wrong:
   - **A) A syntax error that stops compiling** – that is a *compile-time error*. A smelly program compiles fine.
   - **B) Hidden malicious code that triggers on a condition** – that is a *logic bomb* (a type of malware), a security threat, not a design issue.
   - **C) A run-time bug that crashes the program on certain inputs** – that is a *run-time error* or defect. A smell does not by itself make the program fail.

   **Remember for the exam**

   | Common code smell | What it looks like | Typical refactoring |
   |---|---|---|
   | Duplicated code | Same code copied in several places | Extract Method, Pull Up Method |
   | Long method | One method with many lines doing many things | Extract Method |
   | Large class (God class) | One class knows and does too much | Extract Class |
   | Long parameter list | A method takes many parameters | Introduce Parameter Object |
   | Feature envy | A method uses another class's data more than its own | Move Method |
   | Data clumps | The same group of variables always travel together | Extract Class |
   | Primitive obsession | Using plain ints/strings instead of small objects (Money, Date) | Replace Primitive with Object |
   | Switch statements | Same switch/if-else chain repeated | Replace Conditional with Polymorphism |
   | Shotgun surgery | One change forces small edits in many classes | Move Method/Field |
   | Divergent change | One class changed for many different reasons | Extract Class |
   | Dead code | Code that is never used | Remove it |
   | Comments (as deodorant) | Heavy comments explaining confusing code | Rename, Extract Method |
   | Speculative generality | Hooks built "just in case" that nobody uses | Collapse Hierarchy, Inline Class |

   - **Technical debt** = the future cost of choosing a quick, messy solution now. Code smells are signs of technical debt.
   - Tools such as **SonarQube**, PMD and ESLint detect smells automatically through static analysis.
   - **Anti-pattern** = a common but bad solution at design level (for example Spaghetti Code, God Object). A code smell is a smaller, code-level warning.
   - Refactoring keeps behaviour the same; it should be done with good unit tests in place so you can prove nothing broke.
   - Smell vs bug: a bug makes the program give wrong results; a smell makes the program hard to maintain.

   </blockquote>
   </details>

17. **Which database structure is preferred in microservices?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Centralized data warehouse  
   B. Shared database  
   C. Database per service  
   D. Federated database

   answer: C — Database per service  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Database per service.** In a microservices system, each service should own its data and keep it in its own private database. Other services can reach that data only through the owning service's API, which keeps services loosely coupled and independently deployable.

   *Microservices architecture* builds one application as a set of small, independent services. Each service does one business job (orders, payments, customers), runs in its own process, and is usually owned by one small team. The opposite is a *monolith*, where the whole application is one big program with one big database.

   The **Database per Service** pattern (described on microservices.io by Chris Richardson) says a service's tables are private to it. Why this matters:
   - **Loose coupling** – a team can change its table design without breaking other services.
   - **Independent deployment and scaling** – the Orders service and its database can be scaled up during Eid shopping without touching the Customer service.
   - **Right tool for the job (polyglot persistence)** – one service can use MySQL, another MongoDB, another Redis.
   - **Fault isolation** – if one database goes down, the other services keep running.

   Privacy can be done at three levels: private tables per service, a private schema per service, or a separate database server per service.

   The price: queries that need data from many services and transactions across services become harder. These are solved with the **Saga** pattern (a chain of local transactions with compensating steps), **API Composition**, **CQRS** (separate read model) and **event-driven** messaging.

   ![Microservices architecture in which web and mobile clients call an API gateway that routes requests to catalog, shopping cart, discount and ordering services, each with its own separate database, connected by a message broker](images/software-engineering-microservices-api-gateway-architecture.webp)
   *Notice that every service box has its own database; no two services share one.*
   *Image: GeeksforGeeks*

   Why the other options are wrong:
   - **A) Centralized data warehouse** – a large store that collects historical data from many systems for reporting and analysis (OLAP, business intelligence). It is not the live operational database of a microservice.
   - **B) Shared database** – all services read and write the same database. It is simple and gives easy ACID transactions, but it couples services tightly (one schema change can break many services), so it is widely treated as an anti-pattern for microservices. It is mainly used as a temporary step when breaking up a monolith.
   - **D) Federated database** – a system that makes several separate, independent databases look like one virtual database to the user. It is a data-integration technique, not the standard microservices pattern.

   **Remember for the exam**

   | Microservices pattern | Purpose |
   |---|---|
   | Database per service | Each service owns private data |
   | API Gateway | Single entry point for clients; routes, authenticates, rate-limits |
   | Service discovery / registry | Services find each other's network address (for example Eureka, Consul) |
   | Circuit breaker | Stops calling a failing service to prevent cascading failure (for example Resilience4j, Hystrix) |
   | Saga | Manages a transaction that spans several services |
   | CQRS | Separate models for writing (commands) and reading (queries) |
   | Event sourcing | Store every change as an event instead of only the current state |
   | Strangler fig | Replace a monolith step by step with microservices |
   | Sidecar / service mesh | Helper container handles networking, security, monitoring (for example Istio) |

   - Microservices vs monolith: microservices scale and deploy *independently*; a monolith deploys as one unit.
   - Microservices usually talk through REST/HTTP, gRPC or message brokers (Kafka, RabbitMQ).
   - They are commonly packaged in Docker containers and managed by Kubernetes.
   - Trap: "shared database" looks simple, but it breaks the main goal of microservices, which is independence.

   </blockquote>
   </details>

## Software Engineering Fundamentals (10)

1. **What does ACT stands for in In Boehm model for software maintenance?** *[nipu bhai mcq 424], [Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 779]*  
   (a) Actual change track  
   (b) Annual change track  
   (c) Annual change traffic  
   (d) Actual change traffic

   answer: c — Annual change traffic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Annual change traffic.** In Boehm's maintenance model, ACT is the fraction of a program's source code that is changed (added, deleted or modified) in one year.

   Barry Boehm estimated yearly **maintenance effort** from the development effort and the amount of yearly change. He called the yearly change **Annual Change Traffic (ACT)**:

   - $ACT = \dfrac{KLOC_{added} + KLOC_{deleted}}{KLOC_{total}}$ (modified lines count too)
   - $AME = ACT \times SDE$

   Here **AME** is the Annual Maintenance Effort in person-months and **SDE** is the Software Development Effort in person-months (some books write SDT or DEV).

   Example: if ACT = 20% (0.2) and SDE = 700 PM, then AME = 0.2 × 700 = 140 PM per year.

   Why the other options are wrong:

   - (a) "Actual change track", (b) "Annual change track" and (d) "Actual change traffic" all change one word of the real term; Boehm's term is **Annual Change Traffic**.

   **Remember for the exam**

   - Boehm's model comes from **COCOMO** work; intermediate COCOMO multiplies by the effort adjustment factor: AME = ACT × SDE × EAF.
   - Four types of maintenance: **corrective** (fix bugs), **adaptive** (fit a new OS or hardware), **perfective** (add or improve features), **preventive** (make future changes easier).
   - Perfective maintenance usually takes the biggest share of maintenance effort.
   - Other maintenance models: Quick-fix, Iterative enhancement, Reuse-oriented, Boehm, Taute.

   </blockquote>
   </details>

2. **Which of the following tools is primarily used for version control?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Docker  
   (b) Git  
   (c) Jenkins  
   (d) Eclipse

   answer: b — Git  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Git.** Git is a version control system: it records every change to the source code so that a team can see the history, work in parallel and go back to an older version.

   A **version control system (VCS)** tracks changes to files over time. **Git**, created by Linus Torvalds in 2005, is a *distributed* VCS: every developer has a full copy of the repository, including its history, on their own computer. Changes are saved with `git commit` and shared with `git push` and `git pull`, usually through hosts such as GitHub or GitLab.

   Why the other options are wrong:

   - (a) **Docker** packages an application and its dependencies into a *container* so it runs the same everywhere; it does not track code history.
   - (c) **Jenkins** is an automation server for **CI/CD** (continuous integration and delivery): it builds, tests and deploys code.
   - (d) **Eclipse** is an **IDE** (integrated development environment) for writing and debugging code.

   **Remember for the exam**

   | Tool | Main purpose |
   |---|---|
   | Git, SVN, Mercurial, CVS | version control |
   | GitHub, GitLab, Bitbucket | hosting for Git repositories |
   | Jenkins, GitHub Actions | CI/CD automation |
   | Docker | containerization |
   | Kubernetes | container orchestration |
   | Maven, Gradle | build and dependency management (Java) |
   | Eclipse, IntelliJ, VS Code | IDE / editor |

   - Centralized VCS: SVN, CVS (one central server). Distributed VCS: Git, Mercurial.

   </blockquote>
   </details>

3. **Which Git command is used in file local repository?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) git clone  
   (b) git init  
   (c) git push  
   (d) git pull

   answer: b — git init  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) git init.** `git init` creates a new, empty Git repository in the current folder on your own computer — a *local* repository.

   When you run `git init`, Git makes a hidden `.git` folder. This folder stores everything Git needs: the object database (all versions of your files), references to branches and tags, and settings. From then on, Git can track the files in that folder.

   ```bash
   cd my-project
   git init          # create the local repository (.git folder)
   git add .         # stage the files
   git commit -m "first commit"
   ```

   The question's wording is unclear, but it is asking which command sets up a local repository.

   Why the other options are wrong:

   - (a) `git clone` copies an *existing* remote repository to your computer. It also gives you a local repository, but by downloading one, not by creating a new one in a folder.
   - (c) `git push` sends your local commits *to* a remote repository.
   - (d) `git pull` downloads changes *from* a remote and merges them into your current branch.

   **Remember for the exam**

   | Command | What it does |
   |---|---|
   | `git init` | create a new local repository |
   | `git clone <url>` | copy a remote repository |
   | `git add` | move changes to the staging area |
   | `git commit` | save staged changes in local history |
   | `git push` | upload local commits to a remote |
   | `git pull` | `git fetch` + `git merge` |
   | `git status` | show changed and staged files |
   | `git log` | show commit history |

   </blockquote>
   </details>

4. **Which tool is used for version control?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Git  
   (b) Jenkins  
   (c) Docker  
   (d) Maven

   answer: a — Git  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Git.** Git tracks every change made to source code and lets developers manage versions, branches and history.

   **Version control** means keeping a record of every change to a set of files, so you can see who changed what, compare versions and roll back mistakes. **Git** is the most widely used version control system. It is *distributed*: each developer has the full repository and history locally, and teams share changes through a remote such as GitHub.

   Why the other options are wrong:

   - (b) **Jenkins** is a CI/CD (continuous integration / continuous delivery) server that automatically builds, tests and deploys code. It *uses* Git, but it is not version control itself.
   - (c) **Docker** creates and runs applications inside lightweight *containers*.
   - (d) **Maven** is a build tool for Java projects; it compiles code and downloads dependencies (libraries).

   **Remember for the exam**

   - Version control tools: **Git**, SVN (Subversion), Mercurial, CVS.
   - Centralized VCS: one central server (SVN, CVS). Distributed VCS: every user has a full copy (Git, Mercurial).
   - Git was created by **Linus Torvalds** in 2005 for Linux kernel development.
   - DevOps toolchain at a glance: Git (code) → Maven/Gradle (build) → Jenkins (CI/CD) → Docker (container) → Kubernetes (orchestration).

   </blockquote>
   </details>

5. **Source code translation and Program modularization are the activities of** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) Reverse engineering  
   (b) Forward engineering  
   (c) Reengineering  
   (d) Testing

   answer: c — Reengineering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Reengineering.** Source code translation and program modularisation are two of the activities in the software **re-engineering** process, as listed by Ian Sommerville.

   **Software re-engineering** means taking an existing (often old, or *legacy*) system and restructuring or rewriting part of it so that it becomes easier to maintain, without changing what it does. Sommerville gives these activities:

   - **Source code translation**: convert the code from an old language to a newer one (for example, FORTRAN to C).
   - **Reverse engineering**: analyse the code to recover its design.
   - **Program structure improvement**: restructure the control flow to make it easier to read.
   - **Program modularisation**: collect related parts of the program into the same module.
   - **Data re-engineering**: clean up and restructure the data the program uses.

   Why the other options are wrong:

   - (a) **Reverse engineering** is only one step *inside* re-engineering; it analyses the system but does not translate or reorganise it.
   - (b) **Forward engineering** is normal development, from requirements and design down to new code. It does not take old code as input to translate or modularise.
   - (d) **Testing** runs the program to find defects; it does not change the code structure.

   ![Software re-engineering process model as a cycle: inventory analysis, document restructuring, reverse engineering, code restructuring, data restructuring, forward engineering](images/software-engineering-reengineering-process-model.jpg)
   *Figure: Pressman's software re-engineering process model. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Re-engineering = reverse engineering + restructuring + forward engineering.
   - **Pressman's** six-step model: inventory analysis → document restructuring → reverse engineering → code restructuring → data restructuring → forward engineering.
   - **Sommerville's** activities: source code translation, reverse engineering, program structure improvement, program modularisation, data re-engineering.
   - Reverse engineering goes from code to design (higher abstraction); forward engineering goes from design to code.

   </blockquote>
   </details>

6. **The main goal of project scheduling is to:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) minimize coding error  
   (b) allocate resources & set deadlines  
   (c) test software early  
   (d) improve documentation quality

   answer: b — allocate resources & set deadlines  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) allocate resources & set deadlines.** Project scheduling decides which task is done when and by whom, so that people and other resources are assigned and every task gets a deadline.

   **Project scheduling** is a part of software project management. The manager breaks the project into tasks, estimates how long each takes, finds which tasks depend on others, assigns people, hardware and software to each task, and fixes start dates, end dates and **milestones** (checkpoints such as "design approved"). A good schedule shows the team what to do next and lets the manager spot delays early.

   Why the other options are wrong:

   - (a) Minimizing coding errors is the aim of code reviews and testing, not of scheduling.
   - (c) Testing early is a quality practice (for example, in the V-model or test-driven development); a schedule may *include* test tasks, but that is not its main goal.
   - (d) Documentation quality is handled by technical writing and reviews.

   **Remember for the exam**

   | Tool | What it shows |
   |---|---|
   | **WBS** (Work Breakdown Structure) | the project broken into smaller tasks |
   | **Gantt chart** | bar chart of tasks against time; good for resource allocation |
   | **PERT chart** | task network with optimistic, most likely and pessimistic times |
   | **CPM** (Critical Path Method) | the longest chain of dependent tasks; any delay on it delays the whole project |

   - PERT expected time = (O + 4M + P) / 6.
   - Activities on the critical path have zero slack (float).

   </blockquote>
   </details>

7. **Alpha-Beta pruning can: ?** *[49th Special BCS nipu bhai mcq 419]*  
   (a) change the final minimax result  
   (b) Only reduces the number of nodes evaluated  
   (c) increase the depth of the tree  
   (d) Increase the branching factor

   answer: b — Only reduces the number of nodes evaluated  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Only reduces the number of nodes evaluated.** Alpha-beta pruning skips branches that cannot change the final decision, so it gives exactly the same result as plain minimax while looking at fewer nodes.

   **Minimax** is a search algorithm for two-player games (like chess or tic-tac-toe). The MAX player picks the move with the highest score and the MIN player picks the lowest. **Alpha-beta pruning** speeds it up with two values:

   - **α (alpha)**: the best (highest) score MAX can already guarantee.
   - **β (beta)**: the best (lowest) score MIN can already guarantee.

   When **α ≥ β** at a node, the remaining children of that node cannot affect the final choice, so they are *pruned* (not evaluated). The game tree itself does not change.

   Why the other options are wrong:

   - (a) It never changes the final minimax value; the pruned branches could not have been chosen anyway.
   - (c) It does not increase the depth of the tree. (Because it saves time, a program *can* afford to search deeper in the same time, but the pruning itself does not change the tree.)
   - (d) It does not change the branching factor (the number of moves per position).

   **Remember for the exam**

   | Point | Minimax | With alpha-beta |
   |---|---|---|
   | Result | optimal move | same optimal move |
   | Time (worst case) | O(b^d) | O(b^d) |
   | Time (best move ordering) | O(b^d) | **O(b^(d/2))** |

   - b = branching factor, d = depth.
   - Best case lets the search go about twice as deep in the same time.
   - Move ordering matters: checking the best moves first gives the most pruning.

   </blockquote>
   </details>

8. **Adaptive maintenance is required when:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) errors are found in software  
   (b) user requirements are stable  
   (c) documentation is missing  
   (d) the environment such as OS, hardware changes

   answer: d — the environment such as OS, hardware changes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) the environment such as OS, hardware changes.** Adaptive maintenance changes the software so that it keeps working when its environment changes — a new operating system, new hardware, a new database or new laws and rules.

   **Software maintenance** is any change made to software after it is delivered. The software itself may be correct, but the world around it changes. For example, a bank application must be updated when the bank moves to a new OS version or a new database server. That kind of change is **adaptive** maintenance: the software *adapts* to its new surroundings.

   Why the other options are wrong:

   - (a) Fixing errors found in the software is **corrective** maintenance.
   - (b) Stable user requirements mean there is *no* need to change; new or changed requirements lead to **perfective** maintenance.
   - (c) Missing documentation is improved through **preventive** maintenance (making future maintenance easier), not adaptive.

   **Remember for the exam**

   | Type | Trigger | Example |
   |---|---|---|
   | Corrective | bugs found in use | fix a wrong interest calculation |
   | Adaptive | environment changes | port the app to a new OS |
   | Perfective | new or changed user needs | add a new report, speed up a screen |
   | Preventive | future problems | refactor code, update documentation |

   - Perfective maintenance usually takes the largest share (about 50%) of maintenance effort.
   - Preventive maintenance is also called *re-engineering* in some books.

   </blockquote>
   </details>

9. **Software is modified after release to fix bugs reported by its users. Which type of maintenance is this?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Preventive maintenance  
   B. Perfective maintenance  
   C. Adaptive maintenance  
   D. Corrective maintenance

   answer: D — Corrective maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Corrective maintenance.** Fixing bugs that users report after the software is delivered is corrective maintenance: it *corrects* faults.

   *Software maintenance* means any change made to software after it has been delivered to the customer. The international standard ISO/IEC/IEEE 14764 groups maintenance into four types. E. Burton Swanson first described three of them in 1976 (corrective, adaptive, perfective); preventive was added later.

   **Corrective maintenance** is "reactive": something already went wrong. A user finds that the loan interest is calculated wrongly, or the app crashes when a name has a special character. The team finds the fault and releases a fix (a *patch* or *hotfix*). The standard defines it as a modification made after delivery to correct problems that were discovered.

   Everyday example: you buy a new car, and the window will not roll down. The dealer repairs it. That is corrective. If a new law later requires a new type of number plate and the dealer changes it, that is adaptive. If you ask for a better sound system, that is perfective. A routine service to stop future breakdowns is preventive.

   Why the other options are wrong:
   - **A) Preventive maintenance** – changes made to stop *future* problems before they happen, for example refactoring complex code, updating documentation, or fixing latent (hidden) faults that have not yet caused a failure.
   - **B) Perfective maintenance** – adding new features or improving performance, usability or maintainability because users asked for improvements, even though nothing is broken.
   - **C) Adaptive maintenance** – changing software so it keeps working in a changed *environment*: a new operating system, new hardware, new database version, new laws or business rules.

   **Remember for the exam**

   | Type | Trigger | Example | Nature |
   |---|---|---|---|
   | Corrective | Bug or failure found | Fix a wrong calculation, a crash | Reactive |
   | Adaptive | Environment changes (OS, hardware, law, policy) | Move to a new OS, new VAT rule | Proactive/reactive |
   | Perfective | User wants improvement or new feature | Faster report, new screen | Proactive |
   | Preventive | Avoid future problems | Refactoring, code restructuring, documentation | Proactive |

   - ISO/IEC 14764 groups corrective and preventive as **corrections**, and adaptive and perfective as **enhancements**.
   - Surveys (Lientz and Swanson) show adaptive plus perfective work takes about 75% of maintenance effort, with perfective the single largest share; corrective plus preventive take only about 25%.
   - Maintenance usually costs more than development over the life of a system (often 60–80% of total cost).
   - **Emergency maintenance** is a sub-type of corrective done urgently to keep a system running.
   - **Lehman's laws** of software evolution: a program used in the real world must keep changing, or it becomes less useful (law of continuing change), and its complexity grows unless work is done to reduce it.
   - **Re-engineering** = restructuring old (legacy) software to make it easier to maintain; **reverse engineering** = studying existing code to recover its design.
   - Trap: "fix bugs" = corrective; "new environment" = adaptive; "new features" = perfective; "future problems" = preventive.

   </blockquote>
   </details>

10. **Which type of maintenance deals with changes in the software's environment?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Perfective maintenance  
   B. Corrective maintenance  
   C. Adaptive maintenance  
   D. Preventive maintenance

   answer: C — Adaptive maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Adaptive maintenance.** Adaptive maintenance changes software so that it keeps working when its *environment* changes, such as a new operating system, new hardware, a new database version, or new laws and business rules.

   *Software maintenance* is any change made to software after delivery. ISO/IEC/IEEE 14764 defines adaptive maintenance as a modification made after delivery "to keep a software product usable in a changed or changing environment." The software itself has no bug; the world around it has changed.

   The *environment* of a program means everything it depends on or must obey:
   - **Technical environment** – operating system (for example Windows 10 to Windows 11), hardware, compilers, browsers, cloud platform, third-party libraries and APIs.
   - **Business and legal environment** – government regulations, tax rules, central bank directives, company policies.

   Example: Bangladesh Bank issues a new rule on how loan classification must be reported. The bank's software has no bug, but it must be changed to follow the new rule. That change is adaptive maintenance. Another example: an Android app must be updated because Google's new Android version stops supporting an old permission method.

   Why the other options are wrong:
   - **A) Perfective maintenance** – improving the software or adding new features because users ask for them (better speed, new reports, nicer screens). The environment has not changed; user wishes have.
   - **B) Corrective maintenance** – fixing bugs and errors that users or testers have found.
   - **D) Preventive maintenance** – restructuring or documenting the code to prevent future problems and make it easier to maintain (refactoring, removing dead code).

   **Remember for the exam**

   | Type | One-line meaning | Key word in the question |
   |---|---|---|
   | Corrective | Fix faults found after release | "bug", "error", "defect reported" |
   | Adaptive | Fit a changed environment | "new OS", "new hardware", "new law/regulation", "platform migration" |
   | Perfective | Improve or add features | "user request", "enhancement", "performance improvement" |
   | Preventive | Stop future problems | "refactoring", "restructuring", "latent faults", "future maintainability" |

   - The first three types (corrective, adaptive, perfective) were named by **E. B. Swanson (1976)**; preventive came later in IEEE/ISO standards.
   - ISO/IEC 14764 groups adaptive and perfective as **enhancements**, corrective and preventive as **corrections**.
   - About 75% of maintenance effort goes to adaptive plus perfective work, and only about 25% to corrective plus preventive (classic survey figures).
   - Migrating a system to the cloud or to a new database engine is a common example of adaptive maintenance.
   - Trap: "new government regulation" sounds like a "new requirement" (perfective), but because the change is forced by the outside environment, exam keys mark it adaptive.

   </blockquote>
   </details>

## Design Patterns (6)

1. **Which pattern ensures a class has only one instance with a global access point?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) Factory Method  
   (b) Builder  
   (c) Singleton  
   (d) Decorator

   answer: c — Singleton  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Singleton.** The Singleton pattern makes sure a class has only one object (instance) and gives one global way to reach it.

   A **design pattern** is a proven, reusable solution to a common design problem. **Singleton** is a *creational* pattern (it controls how objects are created). It is built in three steps:

   - Make the **constructor private**, so no other code can call `new`.
   - Keep the one object in a **private static** field.
   - Provide a **public static** method, usually `getInstance()`, that creates the object the first time and returns the same object every time after.

   ```java
   class Logger {
       private static Logger instance;
       private Logger() { }
       public static Logger getInstance() {
           if (instance == null) instance = new Logger();
           return instance;
       }
   }
   ```

   Typical uses: a logger, a configuration manager, a database connection pool, a thread pool.

   Why the other options are wrong:

   - (a) **Factory Method** lets subclasses decide which class to create; it can create many objects.
   - (b) **Builder** builds a complex object step by step (e.g., a long object with many optional fields).
   - (d) **Decorator** is a *structural* pattern that adds new behaviour to an object by wrapping it.

   **Remember for the exam**

   | GoF category | Patterns |
   |---|---|
   | Creational (5) | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
   | Structural (7) | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
   | Behavioral (11) | Observer, Strategy, Command, Iterator, State, Template Method, Chain of Responsibility, Mediator, Memento, Visitor, Interpreter |

   - GoF = "Gang of Four" (Gamma, Helm, Johnson, Vlissides), 23 patterns in total.

   </blockquote>
   </details>

2. **In the Model-View-Controller (MVC) architecture used in web applications, which component is responsible for handling HTTP requests such as GET and POST?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) Model  
   (b) View  
   (c) Controller  
   (d) Both Model and View

   answer: c — Controller  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Controller.** In MVC, the Controller receives the user's request (such as an HTTP GET or POST), decides what to do, talks to the Model and then picks the View to send back.

   **MVC (Model–View–Controller)** is a design pattern that splits an application into three parts, so that data, screens and logic stay separate:

   - **Model**: the data and business rules; it reads from and writes to the database.
   - **View**: what the user sees — the HTML page or screen. It only displays data.
   - **Controller**: the middle layer. It handles incoming requests and user input, calls the Model, and passes the result to the View.

   In a web framework (Spring MVC, ASP.NET MVC, Laravel, Django-style routing), a URL such as `GET /students/5` is routed to a **controller action**, which loads student 5 from the Model and returns a View.

   Why the other options are wrong:

   - (a) The **Model** holds data and logic, but it never receives HTTP requests directly.
   - (b) The **View** only shows data; it passes user actions to the Controller.
   - (d) Both Model and View are wrong for the reasons above.

   ![MVC design pattern: the user sends a request to the Controller, the Controller contacts the Model, the Model returns data, the Controller delivers it to the View, and the View shows it to the user](images/software-engineering-mvc-design-pattern.webp)
   *Figure: Request flow in MVC. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Request flow: User → **Controller** → Model → Controller → **View** → User.
   - Main benefit: **separation of concerns** — UI, data and logic can change independently.
   - Related patterns: **MVP** (Model–View–Presenter), **MVVM** (Model–View–ViewModel, used with data binding).
   - Django calls its version **MVT** (Model–View–Template).

   </blockquote>
   </details>

3. **Design pattern for hierarchical structure is ______** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) Structure chart  
   (b) DFD  
   (c) ERD  
   (d) UML

   answer: a — Structure chart  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Structure chart.** A structure chart shows the hierarchical structure of a program's modules — which module calls which, from the top module down.

   A **structure chart** is a design tool from **structured design**. It is drawn as a tree:

   - The top box is the main (control) module.
   - Lines go down to the sub-modules it calls, and from them to lower sub-modules.
   - Small arrows show the data (open circle) and control flags (filled circle) passed between modules.
   - Special symbols show a conditional call (diamond) and a loop (curved arrow).

   So it is the natural way to show the **hierarchy** of a design. It is usually derived from a DFD by *transform analysis* or *transaction analysis*. (Strictly, a structure chart is a design *notation*, not a "design pattern" in the GoF sense; the question uses "design pattern" loosely.)

   Why the other options are wrong:

   - (b) A **DFD** shows how data flows between processes, stores and entities; it shows no calling hierarchy.
   - (c) An **ERD** (Entity-Relationship Diagram) shows database entities and their relationships.
   - (d) **UML** is a whole family of object-oriented diagrams, not a specific chart for module hierarchy.

   **Remember for the exam**

   | Tool | Shows |
   |---|---|
   | Structure chart | hierarchy of modules (who calls whom) |
   | DFD | flow of data through processes |
   | ERD | entities, attributes, relationships (database) |
   | Flowchart | step-by-step control flow |
   | HIPO chart | Hierarchy plus Input-Process-Output of each module |

   - A structure chart shows *what* each module calls, not the order or logic inside a module.

   </blockquote>
   </details>

4. **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Factory  
   B) List  
   C) Queue  
   D) All of these

   answer: A — Factory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Factory.** Factory is a creational design pattern; List and Queue are data structures, not design patterns.

   A **design pattern** is a general, reusable solution to a problem that keeps coming up in software design. It is a description of how to arrange classes and objects, not ready-made code. The **Factory** pattern (Factory Method) creates objects through a method instead of calling `new` with a concrete class directly. The caller asks the factory for "a shape" and the factory decides whether to return a `Circle` or a `Square`. This keeps the calling code loosely coupled to the concrete classes.

   Why the other options are wrong:

   - B) A **List** is a data structure that stores items in order.
   - C) A **Queue** is a data structure with FIFO (first in, first out) order.
   - D) "All of these" is wrong because List and Queue are not design patterns.

   **Remember for the exam**

   - Design patterns were made popular by the **Gang of Four (GoF)** book (1994): 23 patterns in 3 groups.
   - **Creational**: Singleton, Factory Method, Abstract Factory, Builder, Prototype.
   - **Structural**: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy.
   - **Behavioral**: Observer, Strategy, Command, Iterator, State, Template Method, Chain of Responsibility, Mediator, Memento, Visitor, Interpreter.
   - **Iterator** is a pattern that *walks through* a list or queue; the list itself is not a pattern.
   - Architectural patterns: MVC, layered, client-server, microservices.

   </blockquote>
   </details>

5. **Which of the following is a design pattern?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 238 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   A) List  
   B) Queue  
   C) Factory  
   D) All of above

   answer: C — Factory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Factory.** The Factory pattern is a creational design pattern; List and Queue are data structures.

   A **design pattern** is a tested template for solving a common design problem in object-oriented code. The **Factory** pattern puts object creation inside a special method (the *factory method*). Client code asks the factory for an object of a general type, and the factory decides which concrete class to create. Example: `ShapeFactory.getShape("circle")` returns a `Circle` object, so the client never writes `new Circle()` itself. This makes it easy to add new classes later without changing the client.

   Why the other options are wrong:

   - A) A **List** is a data structure: an ordered collection of items.
   - B) A **Queue** is a data structure that follows FIFO (first in, first out).
   - D) "All of above" is wrong because List and Queue are not design patterns.

   **Remember for the exam**

   | Pattern | Category | One-line idea |
   |---|---|---|
   | Factory Method | Creational | subclass decides which object to create |
   | Abstract Factory | Creational | creates families of related objects |
   | Singleton | Creational | only one instance |
   | Adapter | Structural | converts one interface into another |
   | Decorator | Structural | adds behaviour by wrapping |
   | Observer | Behavioral | notifies all subscribers on change |
   | Strategy | Behavioral | swaps algorithms at run time |

   - GoF book (1994): 23 patterns — 5 creational, 7 structural, 11 behavioral.

   </blockquote>
   </details>

6. **Which one is a behavioral design pattern?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Singleton  
   B. Factory Method  
   C. Observer  
   D. Adapter

   answer: C — Observer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Observer.** Observer is a behavioral design pattern because it is about how objects talk to each other: when one object changes, all objects that "subscribed" to it are told automatically.

   A *design pattern* is a tested, reusable solution to a common design problem in object-oriented software. It is not finished code; it is a template you adapt. The famous catalogue comes from the 1994 book *Design Patterns: Elements of Reusable Object-Oriented Software* by Gamma, Helm, Johnson and Vlissides, called the **Gang of Four (GoF)**. It lists **23 patterns** in three groups:
   - **Creational** – how objects are *created*.
   - **Structural** – how classes and objects are *combined* into bigger structures.
   - **Behavioral** – how objects *communicate* and share responsibility.

   **How Observer works:** one object is the *subject* (publisher). Other objects are *observers* (subscribers). Observers register with the subject. When the subject's state changes, it calls a method (for example `update()`) on every observer. Everyday example: you subscribe to a YouTube channel; when a new video is uploaded, every subscriber gets a notification. Uses: GUI event listeners, stock price tickers, the "View" updating in MVC. It is also called **Publish–Subscribe** or **Dependents**.

   ```
   Subject (YouTube channel)
     ├── attach(observer)
     ├── detach(observer)
     └── notify()  ──►  observer1.update()
                   ──►  observer2.update()
   ```

   Why the other options are wrong:
   - **A) Singleton** – a *creational* pattern. It makes sure a class has only one object and gives a global access point to it (for example one database connection pool or one logger).
   - **B) Factory Method** – a *creational* pattern. A method decides which subclass object to create, so the caller does not use `new` with a concrete class.
   - **D) Adapter** – a *structural* pattern. It converts one interface into another that the client expects, like a plug adapter for a foreign socket. Also called *Wrapper*.

   **Remember for the exam**

   | Category (count) | Patterns |
   |---|---|
   | Creational (5) | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
   | Structural (7) | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
   | Behavioral (11) | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor |

   - Memory trick for structural: **"ABCDFFP"** (Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy).
   - Quick one-liners often asked:
     - **Strategy** – swap algorithms at run time (for example different payment methods).
     - **Iterator** – visit items of a collection one by one without exposing its inside.
     - **Command** – wrap a request as an object (supports undo/redo).
     - **State** – an object changes behaviour when its internal state changes.
     - **Template Method** – a base class fixes the steps of an algorithm; subclasses fill in some steps.
     - **Decorator** – add new responsibilities to an object at run time without changing its class.
     - **Facade** – one simple interface in front of a complex subsystem.
     - **Proxy** – a stand-in object that controls access to the real one.
     - **Prototype** – create new objects by cloning an existing one.
     - **Builder** – build a complex object step by step.
   - **MVC** (Model–View–Controller) is an *architectural* pattern, not one of the 23 GoF patterns, but it uses Observer, Strategy and Composite inside.
   - Trap: "Factory" alone is often confused; both Factory Method and Abstract Factory are creational.

   </blockquote>
   </details>

## Cost Estimation & COCOMO (4)

1. **Which of the following is an appropriate definition of earned value in project management?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Work completed measured in terms of budget authorized for that work  
   (b) A time-phased budget estimating total project cost  
   (c) The authorized budget for planned work  
   (d) Actual cost incurred for performed work

   answer: a — Work completed measured in terms of budget authorized for that work  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Work completed measured in terms of budget authorized for that work.** Earned value (EV) is the budgeted cost of the work that has actually been done so far.

   **Earned Value Management (EVM)** is a project control method that compares three numbers at a given date:

   - **Planned Value (PV)**, also called BCWS (Budgeted Cost of Work Scheduled): the budget for the work that *should* be done by now.
   - **Earned Value (EV)**, also called BCWP (Budgeted Cost of Work Performed): the budget for the work that *has* been done.
   - **Actual Cost (AC)**, also called ACWP (Actual Cost of Work Performed): the money actually spent on that work.

   Example: the total budget is Tk 4,000 and 20% of the work is complete, so EV = 0.20 × 4,000 = Tk 800, whatever was really spent.

   Why the other options are wrong:

   - (b) A time-phased budget for the whole project is the **performance measurement baseline** (the PV curve), not EV.
   - (c) The authorized budget for *planned* work is **Planned Value (PV)**.
   - (d) The actual cost of performed work is **Actual Cost (AC / ACWP)**.

   **Remember for the exam**

   | Measure | Formula | Meaning |
   |---|---|---|
   | Schedule Variance (SV) | EV − PV | negative = behind schedule |
   | Cost Variance (CV) | EV − AC | negative = over budget |
   | Schedule Performance Index (SPI) | EV ÷ PV | < 1 = behind schedule |
   | Cost Performance Index (CPI) | EV ÷ AC | < 1 = over budget |
   | Estimate at Completion (EAC) | BAC ÷ CPI | forecast final cost |

   - **BAC** (Budget at Completion) = total planned budget of the project.
   - EV is always the first term in every variance and index.

   </blockquote>
   </details>

2. **Which of the following explains the COCOMO model in software estimation?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 883]*  
   (a) Effort and duration estimated from software size  
   (b) Effort estimated from duration  
   (c) Size and duration estimated from effort  
   (d) Size and effort estimated from duration

   answer: a — Effort and duration estimated from software size  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Effort and duration estimated from software size.** COCOMO takes the size of the software (in KLOC, thousands of lines of code) and calculates the effort in person-months and the development time in months.

   **COCOMO** (Constructive Cost Model) was published by **Barry Boehm** in 1981. It is an *algorithmic* (formula-based) estimation model. In **Basic COCOMO**:

   - Effort: $E = a \times (KLOC)^b$ person-months
   - Development time: $T = c \times E^d$ months
   - Average staff: $E / T$ persons

   The constants a, b, c, d depend on the project type. So the chain is **size → effort → duration**.

   Example (organic, 32 KLOC): E = 2.4 × 32^1.05 ≈ 91 PM; T = 2.5 × 91^0.38 ≈ 13.9 months.

   Why the other options are wrong:

   - (b) Effort is not estimated from duration; duration is estimated *from* effort.
   - (c) Size is the *input* of COCOMO, not an output.
   - (d) Same problem: size is the input, and duration is the last output, not the starting point.

   **Remember for the exam**

   | Project type | a | b | c | d | Description |
   |---|---|---|---|---|---|
   | Organic | 2.4 | 1.05 | 2.5 | 0.38 | small team, familiar, simple |
   | Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 | medium size and experience |
   | Embedded | 3.6 | 1.20 | 2.5 | 0.32 | tight hardware or rule constraints |

   - Three levels: **Basic** (size only), **Intermediate** (adds 15 cost drivers → EAF), **Detailed** (cost drivers per phase and module).
   - **COCOMO II** (1995/2000) has three sub-models: Application Composition, Early Design, Post-Architecture.

   </blockquote>
   </details>

3. **Which one is used for Software development project scheduling?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) Pie chart  
   (b) Bar chart  
   (c) Gantt chart  
   (d) All of the above

   answer: c — Gantt chart  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Gantt chart.** A Gantt chart is the standard tool for showing a software project's schedule: every task is a horizontal bar placed on a timeline.

   **Why it is right**

   *Project scheduling* means deciding when each task starts, how long it runs and when it ends. A Gantt chart draws this as a calendar:

   - the left side lists the tasks (for example, requirements, design, coding, testing),
   - the top shows time (days, weeks or months),
   - each task is a bar; its length is the task's duration,
   - arrows can show *dependencies* (task B cannot start until task A finishes),
   - shading on a bar can show how much of the task is done.

   So a manager can see the whole plan, the overlaps and the progress at a glance.

   ![Gantt chart with tasks as horizontal bars on a weekly timeline, showing percent complete, a today line and start-to-start, finish-to-start and finish-to-finish dependency arrows](images/software-engineering-gantt-chart-anatomy.png)
   *Figure: Parts of a Gantt chart. Source: Wikimedia Commons.*

   **Why the other options are wrong**

   - (a) Pie chart shows parts of a whole (shares, percentages). It has no time axis, so it cannot show a schedule.
   - (b) Bar chart compares amounts between categories. A Gantt chart is a special kind of bar chart, but a plain bar chart is not a scheduling tool.
   - (d) All of the above is wrong because the pie chart and the plain bar chart are not used for scheduling.

   **Remember for the exam**

   | Tool | What it shows |
   |---|---|
   | Gantt chart | Task bars on a timeline; schedule and progress (invented by Henry Gantt) |
   | PERT chart | Network of tasks with optimistic, most likely and pessimistic time estimates |
   | CPM | Finds the *critical path*, the longest chain of tasks that fixes the project length |
   | Work Breakdown Structure (WBS) | Splits the project into smaller tasks (a tree), done before scheduling |

   - PERT expected time: $t_e = (t_o + 4t_m + t_p)/6$.
   - A task on the critical path has zero *slack* (float); delaying it delays the whole project.

   </blockquote>
   </details>

4. **There are 32 kilo lines of code of an organic software. The normal development time (in months) using COCOMO model:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) 6  
   (b) 7  
   (c) 14  
   (d) 21

   answer: c — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 14.** Using the Basic COCOMO formulas for an organic project, 32 KLOC needs about 91 person-months of effort and about 14 months of development time.

   **Why it is right**

   *COCOMO* (Constructive Cost Model, by Barry Boehm) estimates effort and time from the size of the code in *KLOC* (thousands of lines of code). Basic COCOMO uses two formulas:

   - Effort: $E = a \times (KLOC)^b$ person-months
   - Development time: $T_{dev} = c \times E^d$ months

   For an *organic* project (small team, familiar problem) the constants are a = 2.4, b = 1.05, c = 2.5, d = 0.38.

   Step 1: Effort

   $E = 2.4 \times 32^{1.05} = 2.4 \times 38.05 \approx 91.3$ person-months

   Step 2: Development time

   $T_{dev} = 2.5 \times 91.3^{0.38} = 2.5 \times 5.56 \approx 13.9 \approx 14$ months

   Step 3 (extra): Average team size = $E / T_{dev} = 91.3 / 13.9 \approx 6.6$, so about 7 people.

   **Why the other options are wrong**

   - (a) 6 and (b) 7 are close to the average number of *people* (about 6.6), not the time in months.
   - (d) 21 does not come from the organic formulas; the effort and time above give about 14 months.

   **Remember for the exam**

   | Mode | a | b | c | d | Typical project |
   |---|---|---|---|---|---|
   | Organic | 2.4 | 1.05 | 2.5 | 0.38 | Small team, well-known problem (2-50 KLOC) |
   | Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 | Medium size, mixed experience |
   | Embedded | 3.6 | 1.20 | 2.5 | 0.32 | Tight hardware or rules, e.g. ATM, air traffic control |

   - Effort is in person-months; time is in months; people = effort / time.
   - Basic COCOMO uses only size; Intermediate COCOMO adds 15 *cost drivers* (EAF); Detailed COCOMO applies drivers phase by phase.

   </blockquote>
   </details>

## Software Quality & Reliability (4)

1. **Which of the following is the appropriate description of a hot site in a backup configuration?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   (a) A shared site prepared for loading backup data and programs after failure  
   (b) A standby site updated in real time via network, allowing immediate resumption  
   (c) A spare site prepared beforehand where hardware and backups are loaded manually  
   (d) A spare site with hardware only, backups restored when failure occurs

   answer: b — A standby site updated in real time via network, allowing immediate resumption  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A standby site updated in real time via network, allowing immediate resumption.** A *hot site* is a fully ready backup site that keeps a live copy of the data, so work can move there almost at once.

   **Why it is right**

   A *backup site* (or disaster recovery site) is a second location a company can use when its main data centre fails because of fire, flood, power loss and so on. Backup sites are graded by how ready they are:

   - A **hot site** already has the same hardware, software and network links running. Data is copied to it continuously over the network, so it is always up to date. When the main site fails, operations switch over in minutes or even seconds.
   - It is the fastest option, but also the most expensive, because a second full system must be kept running all the time.

   **Why the other options are wrong**

   - (a) A shared site that is only *prepared for loading* backups is not ready to run at once; it is a shared (reciprocal) site, not a hot site.
   - (c) A spare site where hardware exists but backups are loaded by hand after the failure is a *warm site*.
   - (d) A spare site where data must be restored only after the failure is also not hot; at best it is a warm site, and an empty room with only power and space is a *cold site*.

   **Remember for the exam**

   | Site | Equipment ready? | Data up to date? | Recovery time | Cost |
   |---|---|---|---|---|
   | Hot | Yes, running | Yes, real-time copy | Seconds to hours | Highest |
   | Warm | Yes, partly | No, restore latest backup | Hours to days | Medium |
   | Cold | No (space and power only) | No | Days to weeks | Lowest |

   - *RTO* (Recovery Time Objective): how fast the system must be back.
   - *RPO* (Recovery Point Objective): how much recent data loss is acceptable.
   - A low RTO and low RPO need a hot site.

   </blockquote>
   </details>

2. **Which of the following is an example of a fail-safe concept for improving the security and reliability of an information system?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Even when the user performs an incorrect operation, a problem does not occur in the system.  
   (b) Even when there is a partial system fault, the required functions of the overall system are maintained.  
   (c) When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  
   (d) When a system failure occurs, processing is continued by switching to a standby system.

   answer: c — When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) When a device configuring the system fails, damage can be minimized by enabling the system to stop safely.** *Fail-safe* means that when something breaks, the system moves to a safe state, even if that means stopping.

   **Why it is right**

   Reliability design has several "F" terms that exams like to mix up. Fail-safe puts **safety first**: the designer accepts that the system may stop, as long as the failure causes no harm. Examples:

   - a railway signal turns red when its power fails, so trains stop;
   - a machine shuts itself down when it overheats;
   - a lift (elevator) locks its brakes when a cable sensor fails.

   Option (c) says exactly this: a device fails, and the system stops safely to keep damage small.

   **Why the other options are wrong**

   - (a) Stopping a user's wrong operation from causing trouble is *fool-proof* design (protection against human error).
   - (b) Keeping the main functions running during a partial fault, maybe with lower performance, is *fail-soft* (graceful degradation).
   - (d) Continuing work by switching to a standby system is *fail-over*, a way to achieve *fault tolerance*.

   **Remember for the exam**

   | Term | Idea in one line |
   |---|---|
   | Fail-safe | On failure, go to a safe state (often stop) |
   | Fail-soft | On failure, cut off the faulty part and keep running with reduced function |
   | Fail-over | On failure, switch automatically to a standby system |
   | Fail-back | Return work from the standby to the repaired main system |
   | Fault tolerance | Keep full normal operation despite faults, usually through redundancy |
   | Fault avoidance | Prevent faults from happening (better parts, testing, maintenance) |
   | Fool-proof | Design so that users cannot make dangerous mistakes |

   </blockquote>
   </details>

3. **Which of the following describes a fail-over system?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) When a device fails, the system automatically switches to another standby system.  
   (b) The system can detect and correct single-bit memory errors.  
   (c) The system can perform rollback recovery after transaction failure.  
   (d) The system stops safely to avoid further damage.

   answer: a — When a device fails, the system automatically switches to another standby system.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) When a device fails, the system automatically switches to another standby system.** That automatic switch from a failed main system to a backup is what *fail-over* means.

   **Why it is right**

   In a fail-over setup there are at least two systems: a *primary* (active) one and a *standby* (backup) one. The standby keeps checking the primary, often with a "heartbeat" signal. When the primary stops responding, the standby takes over its work, usually without anyone doing it by hand. Users may notice only a short pause. Fail-over is a common way to build *high availability* and *fault tolerance*, for example in database clusters, web server pairs and bank core systems.

   **Why the other options are wrong**

   - (b) Detecting and correcting single-bit memory errors is done by *ECC memory* (Error-Correcting Code), using extra check bits such as a Hamming code.
   - (c) Undoing a failed transaction to a safe earlier point is *rollback recovery* in a database, using a log.
   - (d) Stopping safely to avoid more damage is *fail-safe*, not fail-over.

   **Remember for the exam**

   - **Fail-over**: switch to the standby when the primary fails.
   - **Fail-back**: move work back to the primary after it is repaired.
   - **Active-standby** (active-passive): only one system works at a time; the other waits.
   - **Active-active**: both systems share the load; if one fails, the other carries all of it.
   - **Hot standby**: backup is running and up to date, so takeover is almost instant. **Cold standby**: backup must be started and loaded first, so takeover is slow.
   - Fail-safe = stop safely; fail-soft = keep running with reduced function; fool-proof = guard against user mistakes.

   </blockquote>
   </details>

4. **MTBF = 90 and MTTR = 10. What is the availability?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 90%  
   B. 10%  
   C. 11.1%  
   D. 80%

   answer: A — 90%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) 90%.** Availability = MTBF / (MTBF + MTTR) = 90 / (90 + 10) = 90 / 100 = 0.90, which is 90%.

   *Availability* tells us what share of the total time a system is up and usable. Two numbers decide it:
   - **MTBF (Mean Time Between Failures)** – on average, how long the system runs before it breaks. Bigger is better.
   - **MTTR (Mean Time To Repair)** – on average, how long it takes to fix the system after a failure. Smaller is better.

   Think of a bank ATM. It works for 90 hours, then breaks and needs 10 hours to repair, then works for 90 hours again, and so on. In every cycle of 90 + 10 = 100 hours, it is usable for 90 hours. So it is available 90 out of 100 hours = 90%. The formula is just "up time divided by total time".

   **Step by step**
   - Step 1: Write the formula: A = MTBF / (MTBF + MTTR).
   - Step 2: Put in the values: A = 90 / (90 + 10).
   - Step 3: Add the bottom: A = 90 / 100.
   - Step 4: Change to percent: A = 0.9 × 100 = 90%.

   Why the other options are wrong:
   - **B) 10%** – this is MTTR / (MTBF + MTTR) = 10/100, the share of time the system is *down* (unavailability), not available.
   - **C) 11.1%** – this is MTTR / MTBF = 10/90. It divides the wrong numbers and has no standard meaning.
   - **D) 80%** – this is (MTBF − MTTR) / (MTBF + MTTR) = 80/100, a wrong formula. Do not subtract MTTR on top.

   **Remember for the exam**

   | Term | Meaning | Formula / note |
   |---|---|---|
   | MTBF | Average working time between two failures (repairable systems) | Total up time / number of failures |
   | MTTF | Mean Time To Failure, used for items that are thrown away, not repaired (for example a bulb) | Total up time / number of units failed |
   | MTTR | Average time to repair and bring back to service | Total repair time / number of repairs |
   | Availability (A) | Share of time the system is usable | A = MTBF / (MTBF + MTTR) |
   | Unavailability | Share of time the system is down | 1 − A = MTTR / (MTBF + MTTR) |
   | Failure rate (λ) | Failures per unit time | λ = 1 / MTBF |
   | Repair rate (μ) | Repairs per unit time | μ = 1 / MTTR |

   - Some books write A = MTTF / (MTTF + MTTR). In MCQs, treat MTBF and MTTF the same way unless the question says otherwise.
   - To raise availability, either make MTBF longer (fewer failures) or make MTTR shorter (faster repair).
   - Quick practice: MTBF = 50 h, MTTR = 10 h gives A = 50/60 ≈ 83.3%. MTBF = 99 h, MTTR = 1 h gives A = 99%.
   - **"Nines" of availability** (per year, about 8,760 hours):

   | Availability | Name | Downtime per year (about) |
   |---|---|---|
   | 99% | two nines | 3.65 days |
   | 99.9% | three nines | 8.76 hours |
   | 99.99% | four nines | 52.6 minutes |
   | 99.999% | five nines | 5.26 minutes |

   - **Reliability vs availability:** reliability is the chance the system works *without failing* for a given time; availability is the share of time it is *up*, even if it failed and was repaired in between. A system that fails often but is fixed in seconds can have high availability but low reliability.
   - Systems in series (all must work): A_total = A1 × A2. Systems in parallel (any one is enough): A_total = 1 − (1 − A1)(1 − A2).

   </blockquote>
   </details>

## Software Requirements Engineering (3)

1. **Which one is an example of non-functional properties of a software system?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Coding  
    খ) Debug  
    গ) Security  
    ঘ) Proto

   answer: গ — Security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Security.** Security is a *non-functional* property: it says how well the system protects itself, not what job the system does.

   **Why it is right**

   Software requirements come in two groups:

   - **Functional requirements** say *what* the system must do: its features and its response to inputs. Example: "The user can transfer money to another account."
   - **Non-functional requirements** say *how well* the system must do it. They are quality attributes and constraints. Example: "All account data must be encrypted" (security) or "A balance check must finish within 2 seconds" (performance).

   Security fits the second group. It does not add a new feature; it sets a quality level that every feature must meet.

   **Why the other options are wrong**

   - (ক) Coding is an activity in the development process (writing the program), not a property of the finished system.
   - (খ) Debug (debugging) is the activity of finding and fixing bugs; it is also a process step, not a property.
   - (ঘ) Proto (prototype) is an early working model used to understand requirements; it is a technique, not a property.

   **Remember for the exam**

   | Non-functional property | Meaning |
   |---|---|
   | Performance | Speed, response time, throughput |
   | Security | Protection from unauthorized access |
   | Reliability | Works correctly without failure over time |
   | Availability | Fraction of time the system is up (e.g. 99.9%) |
   | Usability | Easy to learn and use |
   | Scalability | Handles more users or data by adding resources |
   | Maintainability / Portability | Easy to change / easy to move to another platform |

   - Functional requirements are often shown with *use cases*; non-functional ones are often called *quality attributes* or "-ilities".

   </blockquote>
   </details>

2. **If every requirement can be checked by a cost-effective process, then software requirement specification (SRS) is called-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 898], [Combined Bank Senior Officer (IT) 04.10.2024 bitbox it book 503 (ET: ANZA)]*  
   (a) Complete  
   (b) Traceable  
   (c) Verifiable  
   (d) Modifiable

   answer: c — Verifiable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Verifiable.** By the IEEE 830 definition, an SRS is *verifiable* when for every requirement there is some finite, cost-effective process (a test, an inspection or an analysis) that can check whether the software meets it.

   **Why it is right**

   An *SRS* (Software Requirements Specification) is the document that lists what the software must do. A requirement is useful only if we can later prove it was met. "The system should be fast" cannot be checked, because "fast" has no measure. "The system shall answer a search in under 2 seconds" can be checked with a simple test. When every requirement in the SRS is written in such a measurable way, the whole SRS is called verifiable.

   **Why the other options are wrong**

   - (a) Complete means the SRS contains every requirement and the response to every kind of input, with no "to be determined" gaps.
   - (b) Traceable means the origin of each requirement is clear and each one can be followed forward to design, code and test cases.
   - (d) Modifiable means the SRS is organized so that changes can be made easily and consistently, without repeating the same requirement in many places.

   **Remember for the exam**

   | SRS quality | Key phrase in the question |
   |---|---|
   | Correct | Every requirement is one the software really must meet |
   | Unambiguous | Each requirement has only one meaning |
   | Complete | Nothing is missing |
   | Consistent | No two requirements conflict |
   | Ranked | Requirements are marked by importance and stability |
   | Verifiable | Each requirement can be checked by a cost-effective process |
   | Modifiable | Easy to change; structure and style allow safe changes |
   | Traceable | Origin is clear and it links forward to design, code, tests |

   - These eight qualities come from IEEE Std 830-1998.

   </blockquote>
   </details>

3. **A specification stating 'The system should have availability of 99% and process 1,000 requests in 10 seconds' represents which type of requirement?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Functional requirement  
   B. Non-functional requirement  
   C. Domain constraint  
   D. Business rule

   answer: B — Non-functional requirement  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Non-functional requirement.** "99% availability" and "1,000 requests in 10 seconds" do not describe *what* the system does; they describe *how well* it must do it (availability and performance). Such quality targets are non-functional requirements.

   *Requirements* are statements of what the customer needs from a system. They are written in the **SRS (Software Requirements Specification)** document and split into two main kinds:
   - **Functional requirements (FR)** – the services and behaviour the system must provide: inputs, processing, outputs. They answer "*What* should the system do?" Example: "The system shall let a customer transfer money between two accounts." "The system shall send an SMS after every withdrawal."
   - **Non-functional requirements (NFR)** – the qualities and constraints of the system. They answer "*How well* should the system do it?" Example: "Each page shall load within 3 seconds." "The system shall be available 99.9% of the time." "All passwords shall be stored encrypted."

   In the question, "availability of 99%" is an **availability/reliability** requirement, and "process 1,000 requests in 10 seconds" (that is, 100 requests per second) is a **performance (throughput)** requirement. Both are measurable quality targets, so both are NFRs. A good NFR is always measurable, like these, not vague like "the system should be fast."

   Why the other options are wrong:
   - **A) Functional requirement** – describes a feature or action (for example "the system shall generate a monthly account statement"). The statement in the question names no feature; it gives quality numbers.
   - **C) Domain constraint** – a domain requirement comes from the application field itself, such as a banking interest-calculation rule or a medical safety standard that every system in that field must follow. Availability and throughput are general quality attributes, not rules of a specific domain.
   - **D) Business rule** – a policy of the organisation that the software must enforce, for example "a savings account cannot be overdrawn" or "transfers above 5 lakh taka need manager approval."

   **Remember for the exam**

   | Point | Functional | Non-functional |
   |---|---|---|
   | Question answered | What does it do? | How well does it do it? |
   | Focus | Features, behaviour | Quality attributes, constraints |
   | Example | Login, fund transfer, print report | Speed, uptime, security, usability |
   | Testing | Functional testing (unit, integration, system) | Performance, load, security, usability testing |
   | If missing | Feature is absent | System may work but be unusable or unsafe |

   Common NFR categories (sometimes called the "-ilities"):
   - **Performance** – response time, throughput, latency.
   - **Availability** – percentage of uptime (99.9% = three nines).
   - **Reliability** – MTBF, failure rate.
   - **Scalability** – handles more users or data by adding resources.
   - **Security** – authentication, encryption, access control.
   - **Usability** – easy to learn and use.
   - **Maintainability**, **portability**, **interoperability**, **recoverability** (RTO/RPO), **compliance** (legal/regulatory).

   - Sommerville splits NFRs into **product**, **organisational** and **external** requirements.
   - The **FURPS+** model: Functionality, Usability, Reliability, Performance, Supportability (+ design, implementation, interface, physical constraints).
   - ISO/IEC 25010 (earlier ISO 9126) defines the standard software quality characteristics.
   - **User requirements** are written in plain language for customers; **system requirements** are detailed and technical for developers.
   - Trap: a sentence with numbers about speed, time, uptime or capacity is almost always an NFR.

   </blockquote>
   </details>
