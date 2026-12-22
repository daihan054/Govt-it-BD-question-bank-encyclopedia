<!-- TOC START -->
**Table of Contents** — 7 subtopics · 274 questions

MCQ **practice questions** for **Software Engineering** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [SDLC Models (65)](#sdlc-models-65)
- [Software Engineering Fundamentals (57)](#software-engineering-fundamentals-57)
- [Cost Estimation & COCOMO (33)](#cost-estimation--cocomo-33)
- [Software Requirements Engineering (32)](#software-requirements-engineering-32)
- [Software Testing (31)](#software-testing-31)
- [Software Design & Metrics (29)](#software-design--metrics-29)
- [Software Quality & Reliability (27)](#software-quality--reliability-27)

<!-- TOC END -->

---

## SDLC Models (65)

1. **Spiral Model was developed by** *[nipu bhai mcq 397]*  
   (a) Bev Little wood  
   (b) Berry Boehm  
   (c) Roger Pressman  
   (d) Victor Basili

   answer: b — Berry Boehm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Berry Boehm.** The spiral model was proposed by **Barry Boehm** (the option misspells his first name as "Berry") in his 1986 paper *"A Spiral Model of Software Development and Enhancement"*.

   The spiral model is a **risk-driven** software process model. The work moves in loops (spirals). Every loop has four parts: set objectives, find and reduce risks, build and test the next version, and then review and plan the next loop. Boehm published a wider version of the paper in IEEE Computer in 1988, so some books give 1988 as the year.

   **Why the other options are wrong**
   - (a) Bev Littlewood is known for software reliability models, not the spiral model.
   - (c) Roger Pressman wrote the famous textbook *Software Engineering: A Practitioner's Approach*; he did not invent the spiral model.
   - (d) Victor Basili is known for the GQM (Goal-Question-Metric) approach and early work on iterative enhancement.

   **Remember for the exam**

   | Model / idea | Person or company |
   |---|---|
   | Spiral model | Barry Boehm (1986/1988) |
   | COCOMO cost model | Barry Boehm (1981) |
   | Waterfall model (first paper) | Winston Royce (1970) |
   | RAD model | IBM / James Martin (1980s) |
   | Extreme Programming (XP) | Kent Beck |
   | CMM | SEI, Carnegie Mellon University |

   </blockquote>
   </details>

2. **Which model is most popular for student's small projects?** *[nipu bhai mcq 397]*  
   (a) Waterfall model  
   (b) Spiral model  
   (c) Quick and fix model  
   (d) Prototyping model

   answer: c — Quick and fix model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Quick and fix model.** The quick-and-fix model (also called *build and fix* or *code and fix*) is the model students most often use for small class projects: they write the code first and then keep fixing it until it works.

   This model has no proper requirement or design stage. The developer simply builds a first version, runs it, finds problems, and fixes them, again and again. For a tiny program of a few hundred lines, written by one person, this is fast and good enough. For a big project it becomes a mess, because there is no plan, no documents, and every fix may break something else.

   **Why the other options are wrong**
   - (a) Waterfall model needs complete written requirements and separate phases. It suits clear, stable, larger projects, not quick student work.
   - (b) Spiral model is meant for large, complex, high-risk projects, because every loop includes risk analysis.
   - (d) Prototyping model is used when requirements are unclear and users must try a sample first; it is more process than a small student project needs.

   **Remember for the exam**
   - Build and fix has only **2 phases**: build and fix.
   - It is suitable only for small programs (about 100 to 200 lines).
   - Its main problems: no specification, no design, poor maintainability, and code becomes harder to change after each fix.
   - It is the simplest "model" but is **not** recommended for real-world projects.

   </blockquote>
   </details>

3. **Which is not a software life cycle model?** *[nipu bhai mcq 397]*  
   (a) Waterfall model  
   (b) Spiral model  
   (c) Prototyping model  
   (d) Capability maturity model

   answer: d — Capability maturity model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Capability maturity model.** The Capability Maturity Model (CMM) measures how mature an organization's software process is. It does not describe the steps for building one product, so it is not a software life cycle model.

   A **software life cycle model** (also called a process model or SDLC model) is a plan that shows the order of the phases used to build software, such as requirements, design, coding, testing and maintenance. Waterfall, spiral and prototyping all do this. CMM, created by the Software Engineering Institute (SEI) at Carnegie Mellon University, instead grades a whole organization on five maturity levels and tells it how to improve its process.

   **Why the other options are wrong**
   - (a) Waterfall model is a life cycle model: phases run one after another in a straight line.
   - (b) Spiral model is a life cycle model: work moves in loops, with risk analysis in every loop.
   - (c) Prototyping model is a life cycle model: a quick working sample is built first to make requirements clear.

   **Remember for the exam**
   - CMM has **5 levels**: Initial, Repeatable, Defined, Managed, Optimizing.
   - CMM was developed by **SEI**; it was later replaced by **CMMI** (CMM Integration).
   - Other things that are **not** life cycle models: COCOMO (cost estimation), ISO 9001 (quality standard), function point analysis (size measure).
   - Real life cycle models: build and fix, waterfall, iterative enhancement, prototyping, evolutionary, spiral, RAD, V-model, agile.

   </blockquote>
   </details>

4. **Project risk factor is considered in** *[nipu bhai mcq 397]*  
   (a) Waterfall model  
   (b) Prototyping model  
   (c) Spiral model  
   (d) Iterative enhancement model

   answer: c — Spiral model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Spiral model.** The spiral model is the only option that checks project risk directly, because every loop of the spiral has a separate risk-analysis step.

   A **risk** is anything that may go wrong in a project, for example a missed deadline, a budget overrun, or a technology that does not work as expected. In the spiral model, the work is done in loops. Each loop passes through four quadrants: decide the objectives, find and resolve the risks (often by building a prototype), develop and test the next version, and review the result and plan the next loop. Because risk is studied again in every loop, problems are caught early.

   ![Spiral model with four quadrants: objectives determination, identify and resolve risks, develop next version, review and plan for the next phase](images/software-engineering-spiral-model-phases.webp)
   *Figure: The four phases of each loop of the spiral model. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Waterfall model runs phases in a straight line and has no step for risk analysis.
   - (b) Prototyping model focuses on understanding requirements through a sample, not on managing risk.
   - (d) Iterative enhancement model delivers the product in increments, but it has no formal risk-analysis step.

   **Remember for the exam**
   - Spiral model = **risk-driven** model, proposed by **Barry Boehm**.
   - It is called a **meta-model** because it can include waterfall, prototyping and iterative ideas.
   - Best for large, complex, high-risk projects; not good for small, low-budget projects.
   - The radius of the spiral shows the cost spent so far; the angle shows progress.

   </blockquote>
   </details>

5. **SDLC stands for** *[nipu bhai mcq 398]*  
   (a) Software design life cycle  
   (b) Software development life cycle  
   (c) System development life cycle  
   (d) System design life cycle

   answer: b — Software development life cycle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Software development life cycle.** In software engineering, SDLC stands for **Software Development Life Cycle**.

   The SDLC is the step-by-step process a team follows to plan, build, test and look after a software product. Following it helps the team finish on time, stay within budget and deliver software that matches what the customer asked for. Common SDLC phases are: planning and requirement analysis, defining requirements (SRS), design, coding, testing, deployment and maintenance.

   **Why the other options are wrong**
   - (a) "Software design life cycle" is not the expansion; design is only one phase of the SDLC.
   - (c) "System development life cycle" is a similar term used in information systems, but in software engineering MCQs SDLC means *software* development life cycle.
   - (d) "System design life cycle" is not a standard term.

   **Remember for the exam**
   - SDLC = Software Development Life Cycle.
   - SRS = Software Requirements Specification (the output of the requirements phase).
   - RAD = Rapid Application Development.
   - STLC = Software Testing Life Cycle.
   - Typical phase order: Requirements, Design, Coding, Testing, Deployment, Maintenance.

   </blockquote>
   </details>

6. **Build and fix model has** *[nipu bhai mcq 398]*  
   (a) 3 phases  
   (b) 2 phases  
   (c) 1 phase  
   (d) 4 phases

   answer: b — 2 phases  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2 phases.** The build and fix model has only two phases: **build** (write the code) and **fix** (correct the code until the user is happy).

   In this model there is no requirement document and no design. The developer builds a first version, shows it or runs it, and then modifies it again and again. That is why it is often called a "simple two-phase model". It can work for small programs of about 100 to 200 lines, but on bigger projects the code becomes messy and hard to maintain, because every fix is made without a plan.

   **Why the other options are wrong**
   - (a) 3 phases is wrong; there is no separate design or test phase.
   - (c) 1 phase is wrong; building and fixing are counted as two separate activities.
   - (d) 4 phases is wrong; four or more phases belong to planned models such as waterfall.

   **Remember for the exam**
   - Other names: code-and-fix model, ad hoc model, quick-and-fix model.
   - It is the model students commonly use for small projects.
   - Weaknesses: no specification, no design, poor documentation, high maintenance cost, testing only at the end.
   - Unified Process has **4** phases (inception, elaboration, construction, transition); classical waterfall has about **5 to 6** phases.

   </blockquote>
   </details>

7. **Waterfall model is not suitable for** *[nipu bhai mcq 398]*  
   (a) Small projects  
   (b) Accommodating change  
   (c) complex projects  
   (d) None of the above

   answer: b — Accommodating change  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Accommodating change.** The waterfall model is poor at handling changes, because each phase is finished and frozen before the next one starts.

   In the waterfall model, the team first writes all the requirements, then designs, then codes, then tests. Going back to an earlier phase is costly. If the customer changes a requirement in the middle of coding, the requirement document, the design and the code all have to be redone. So the model works only when the requirements are clear and stable from the start.

   **Why the other options are wrong**
   - (a) Small projects: waterfall is actually well suited to small and medium projects with clear requirements.
   - (c) Complex projects: complexity alone is not the problem; waterfall has been used for large projects when requirements are fixed. The real weakness is change.
   - (d) None of the above: wrong, because (b) is a true weakness.

   **Remember for the exam**
   - Waterfall is also called the **linear sequential** or **classic life cycle** model.
   - Good for: clear, fixed, well-understood requirements.
   - Weak for: changing requirements, high-risk projects, projects where users want to see working software early.
   - Working software is available **only at the end** of the project.
   - Iterative waterfall adds **feedback paths** so errors can be corrected in earlier phases.

   </blockquote>
   </details>

8. **RAD stands for** *[nipu bhai mcq 398]*  
   (a) Rapid application development  
   (b) Relative application development  
   (c) Ready application development  
   (d) Repeated application development

   answer: a — Rapid application development  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Rapid application development.** RAD stands for **Rapid Application Development**.

   RAD is a fast, incremental software model. Instead of spending a long time on planning, it builds working prototypes quickly, gets user feedback, and uses reusable components and powerful tools to finish the product in a short time, often about 60 to 90 days. Different teams can build different modules at the same time, and the modules are then joined together.

   **Why the other options are wrong**
   - (b) Relative application development is not a real term.
   - (c) Ready application development is not a real term.
   - (d) Repeated application development is not a real term.

   **Remember for the exam**
   - RAD was developed at **IBM** in the 1980s; **James Martin** formalised it in his 1991 book.
   - RAD phases (James Martin): requirements planning, user design, construction, cutover.
   - RAD needs **active user participation** throughout the project.
   - RAD needs skilled developers and a system that can be split into modules.
   - Not suitable for high-risk projects or systems that cannot be modularised.

   </blockquote>
   </details>

9. **RAD model was proposed by** *[nipu bhai mcq 398]*  
   (a) Lucent technologies  
   (b) Motorola  
   (c) IBM  
   (d) Microsoft

   answer: c — IBM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IBM.** The RAD (Rapid Application Development) model came from IBM in the 1980s, where James Martin developed the approach; he later formalised it in his 1991 book *Rapid Application Development*.

   RAD was created as a reply to slow, plan-heavy models like waterfall. Its idea is simple: build working prototypes quickly, let users test them, and use reusable parts and automated tools so the full system is ready in a short time. Textbooks such as K.K. Aggarwal and Yogesh Singh's *Software Engineering* state that the RAD model was developed by IBM in 1980.

   **Why the other options are wrong**
   - (a) Lucent Technologies is a telecom company; it did not propose RAD.
   - (b) Motorola is known for **Six Sigma** quality methods, not RAD.
   - (d) Microsoft did not propose RAD; it is linked with frameworks like MSF (Microsoft Solutions Framework).

   **Remember for the exam**
   - RAD = Rapid Application Development, by **IBM** (James Martin), 1980s.
   - Spiral model = **Barry Boehm**.
   - CMM = **SEI** (Carnegie Mellon University).
   - Six Sigma = **Motorola**.
   - Unified Process (RUP) = **Rational Software Corporation** (Jacobson, Booch, Rumbaugh).

   </blockquote>
   </details>

10. **If requirements are easily understandable and defined, which model is best suited?** *[nipu bhai mcq 398]*  
   (a) Waterfall model  
   (b) Prototyping model  
   (c) Spiral model  
   (d) None of the above

   answer: a — Waterfall model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Waterfall model.** When requirements are easy to understand and fully defined at the start, the simple, linear waterfall model is the best fit.

   The waterfall model works one phase at a time: requirements, design, coding, testing, deployment and maintenance. Each phase depends on the output of the phase before it. This only works well when the requirements will not change, because going back is expensive. When the requirements are clear and stable, the model gives a clean plan, good documents and easy progress tracking.

   **Why the other options are wrong**
   - (b) Prototyping model is used when requirements are **unclear**, so users need to see a sample first.
   - (c) Spiral model is for large, high-risk projects; it is too costly and complex when requirements are already clear.
   - (d) None of the above: wrong, because waterfall is the standard answer.

   **Remember for the exam** (choosing a model)

   | Model | Best when | Key point |
   |---|---|---|
   | Build and fix | Tiny programs, student exercises | Only two phases: build and fix |
   | Waterfall | Requirements are clear and stable | Linear, one phase after another |
   | Prototyping | Requirements are unclear or keep changing | Users try a working sample first |
   | Iterative enhancement | Enhancing an existing system | Product grows in increments |
   | Evolutionary | New technology that is not well understood | Built and refined step by step |
   | Spiral | Large, high-risk projects | Risk analysis in every loop |
   | RAD | Users can take part all the time, short deadline | Fast, parallel teams, reusable parts |

   </blockquote>
   </details>

11. **If requirements are frequently changing, which model is to be selected?** *[nipu bhai mcq 398]*  
   (a) Waterfall model  
   (b) Prototyping model  
   (c) RAD model  
   (d) Iterative enhancement model

   answer: b — Prototyping model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Prototyping model.** When requirements change often, the prototyping model is chosen, because users can try a working sample, give feedback, and the requirements are fixed before the real system is built.

   A **prototype** is a quick, rough working version of the software. The steps are: gather basic requirements, make a quick design, build the prototype, let users evaluate it, and refine it until users are happy. Only then is the final product built. Each round of feedback absorbs the changes in requirements, so changing requirements stop being a big problem.

   **Why the other options are wrong**
   - (a) Waterfall model freezes requirements at the start, so frequent changes break it.
   - (c) RAD model is best when requirements are well understood and users are available; it is not the textbook choice for frequently changing requirements.
   - (d) Iterative enhancement model adds features in increments, but it expects the overall requirements to be known at the start.

   **Remember for the exam**
   - In K.K. Aggarwal's model-selection table, "requirements change often" is marked **Yes** for **prototyping** and **spiral**.
   - Types of prototyping: rapid throwaway, evolutionary, incremental, extreme (web).
   - Prototyping is best for **user-interface heavy** systems and for users who cannot state their needs clearly.
   - Disadvantage: users may think the prototype is the final product; it can be costly if too many rounds are needed.

   </blockquote>
   </details>

12. **If user participation is available, which model is to be chosen?** *[nipu bhai mcq 398]*  
   (a) Waterfall model  
   (b) Iterative enhancement model  
   (c) Spiral model  
   (d) RAD model

   answer: d — RAD model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) RAD model.** RAD (Rapid Application Development) depends on users taking part all the time, so when users are available to participate, RAD is the right choice.

   In RAD, users and developers work together from the start. Users help define requirements, test prototypes in the user design phase, and give feedback while modules are built. Several teams build different modules in parallel, and then the modules are integrated and tested. Without active users, RAD fails, because the fast prototypes would not get the quick feedback they need.

   ![RAD model: elicit requirements, modularize them, several teams develop modules in parallel, integrate all modules, then test and deliver](images/software-engineering-rad-model-phases.webp)
   *Figure: RAD model with parallel teams building modules. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Waterfall model involves users mainly at the requirements stage, so it does not need or use continuous participation.
   - (b) Iterative enhancement model is marked as suitable for **limited** user participation.
   - (c) Spiral model is also marked as suitable for **limited** user participation; it is chosen for high risk, not for user involvement.

   **Remember for the exam**
   - "User involvement in all phases" = **Prototyping** and **RAD** (Aggarwal's selection table).
   - "Limited user participation" = **Waterfall, Iterative enhancement, Evolutionary, Spiral**.
   - RAD phases: requirements planning, user design, construction, cutover.
   - RAD needs reusable components, skilled developers and a system that can be split into modules.

   </blockquote>
   </details>

13. **If limited user participation is available, which model is to be selected?** *[nipu bhai mcq 398]*  
   (a) Waterfall model  
   (b) Spiral model  
   (c) Iterative enhancement model  
   (d) Any of the above

   answer: d — Any of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Any of the above.** Waterfall, spiral and iterative enhancement all work when users can take only a limited part in the project, so any of them may be selected.

   This question comes from the well-known **model-selection tables** in K.K. Aggarwal and Yogesh Singh's *Software Engineering*. One table rates each model against "user participation". For the row **"Is the user participation limited?"** the answers are: Waterfall **Yes**, Prototype No, Iterative enhancement **Yes**, Evolutionary development **Yes**, Spiral **Yes**, RAD No. So the three models given in options (a), (b) and (c) are all suitable, which makes (d) the right choice. Prototyping and RAD are the ones that are **not** suitable, because they need users all the time.

   **Why the other single options are not enough**
   - (a) Waterfall model is suitable, but it is not the only suitable one.
   - (b) Spiral model is suitable too; the developers do most of the risk analysis themselves.
   - (c) Iterative enhancement model is suitable too; users mainly see each finished increment.

   **Remember for the exam** (Aggarwal's user-participation table)

   | Question | Waterfall | Prototype | Iterative | Evolutionary | Spiral | RAD |
   |---|---|---|---|---|---|---|
   | User involvement in all phases? | No | Yes | No | No | No | Yes |
   | Limited user participation? | Yes | No | Yes | Yes | Yes | No |
   | Users have no previous experience? | No | Yes | Yes | Yes | Yes | No |

   - If the question asks for the model that **needs** users throughout, the answer is RAD (or prototyping).

   </blockquote>
   </details>

14. **If project is the enhancement of existing system, which model is best suited?** *[nipu bhai mcq 398]*  
   (a) Waterfall model  
   (b) Prototyping model  
   (c) Iterative enhancement model  
   (d) Spiral model

   answer: c — Iterative enhancement model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Iterative enhancement model.** When the project is an enhancement of an existing system, the iterative enhancement model fits best, because it builds and improves the software in successive increments.

   The **iterative enhancement model** (an incremental model) uses the same phases as waterfall, analysis, design, code and test, but repeats them in several small cycles. Each cycle delivers a working increment that adds new features or fixes problems from the earlier one. An existing system that needs new features is exactly this kind of job: the base already exists, and each release adds more functionality.

   ![Life cycle of the iterative enhancement model: increments 1 to 4, each going through analysis, design, code and test, with delivery after each increment](images/software-engineering-iterative-enhancement-life-cycle.jpg)
   *Figure: Life cycle of the iterative enhancement model. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Waterfall model builds a complete system in one pass; it is marked **No** for enhancement projects.
   - (b) Prototyping model is for clarifying unclear requirements of a new system, not for enhancing an existing one.
   - (d) Spiral model is for large, high-risk development; it is marked **No** for enhancement of an existing system.

   **Remember for the exam**
   - In Aggarwal's selection table, "project is an enhancement of the existing system" is **Yes** for **Iterative enhancement, Evolutionary and RAD**.
   - Iterative enhancement = waterfall phases with fewer restrictions, delivered in increments.
   - Each release adds **more functionality**; the customer gets a usable product early.
   - Its weakness: managing many increments and keeping the documents up to date.

   </blockquote>
   </details>

15. **Which one is the most important feature of spiral model?** *[nipu bhai mcq 399]*  
   (a) Quality management  
   (b) Risk management  
   (c) Performance management  
   (d) Efficiency management

   answer: b — Risk management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Risk management.** The most important feature of the spiral model is that it handles risk in every loop. Barry Boehm himself called it a risk-driven model rather than a document-driven one.

   Each turn of the spiral has four steps: decide objectives and alternatives, identify and resolve risks, develop and test the next version, and review and plan the next turn. In the risk step the team asks "what could go wrong?" (cost, schedule, technology, performance) and often builds a prototype to test the doubtful part. Because risks are checked again in every loop, the project can change direction early, before too much money is spent.

   **Why the other options are wrong**
   - (a) Quality management is important in every model, but it is not what makes the spiral model special.
   - (c) Performance management is not a defining feature of the spiral model.
   - (d) Efficiency management is not a term linked to the spiral model.

   **Remember for the exam**
   - Spiral model = **risk-driven**, by **Barry Boehm** (1986/1988).
   - Called a **meta-model**: it can include waterfall, prototyping and incremental ideas.
   - Each loop is one **phase**; the number of loops is not fixed in advance.
   - Advantages: early risk handling, changes allowed, good for large projects.
   - Disadvantages: costly, complex, needs risk-analysis experts, not good for small projects.
   - WinWin spiral model adds negotiation between customer and developer at the start of each loop.

   </blockquote>
   </details>

16. **Most suitable model for new technology that is not well understood is** *[nipu bhai mcq 399]*  
   (a) Waterfall mode  
   (b) RAD model  
   (c) Iterative enhancement model  
   (d) Evolutionary development model

   answer: d — Evolutionary development model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Evolutionary development model.** The evolutionary model is suited to projects that use a new technology that is not well understood, because the system is built and refined step by step as the team learns.

   In the **evolutionary development model**, the team first builds the core part of the system, delivers it, collects feedback, and then keeps adding and improving parts in later versions. Each version teaches the team more about the new technology and the real needs, so early wrong guesses can be corrected in the next version. K.K. Aggarwal and Yogesh Singh list "projects using new technology that is not well understood" as a typical use of this model, and this is the standard book answer.

   **Why the other options are wrong**
   - (a) Waterfall model needs everything to be understood at the start; with unfamiliar technology, mistakes are found only late in testing.
   - (b) RAD model needs a familiar, simple technology and reusable components; it is risky with a new technology.
   - (c) Iterative enhancement model adds features in increments, but it expects the requirements and technology to be mostly understood from the start.

   **Remember for the exam**
   - Evolutionary model = incremental + iterative; the product **evolves** over versions.
   - Good for: large projects, unclear or unstable requirements, new technology, customers who want early delivery of core features.
   - Evolutionary prototyping keeps and improves the prototype; throwaway prototyping discards it.
   - For **high risk** in general, the classic answer is the **spiral model**.

   </blockquote>
   </details>

17. **Statistically, the maximum percentage of errors belong to the following phase of SDLC** *[nipu bhai mcq 399]*  
   (a) Coding  
   (b) Design  
   (c) Specifications  
   (d) Installation and maintenance

   answer: c — Specifications  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Specifications.** Studies show that the largest share of software errors comes from the requirements and specification phase, often around 50 to 60 percent of all defects.

   The **specification** (requirements) phase is where the team writes down what the software must do. If a requirement is missing, unclear or wrong, the design is built on it, the code is built on the design, and the tests check the wrong thing. So one mistake here spreads into many errors later. Tom DeMarco's widely quoted figure says about 56 percent of bugs trace back to requirements errors, and these errors are also the most expensive to fix when they are found late.

   **Why the other options are wrong**
   - (a) Coding errors are common to see, but they are a smaller share of the total, roughly 7 to 20 percent in most studies.
   - (b) Design causes a good number of errors (often about 25 percent), but still fewer than specifications.
   - (d) Installation and maintenance is where errors are often *found*, not where most of them are *made*.

   **Remember for the exam**
   - Most errors are **introduced** in requirements/specification; most are **detected** in testing or after release.
   - The later an error is found, the more it costs to fix (an error found in maintenance can cost many times more than one found in requirements).
   - The output of the requirements phase is the **SRS** (Software Requirements Specification).
   - **Verification** checks "are we building the product right?"; **validation** checks "are we building the right product?".

   </blockquote>
   </details>

18. **Which phase is not available in software life cycle?** *[nipu bhai mcq 399]*  
   (a) Coding  
   (b) Testing  
   (c) Maintenance  
   (d) Abstraction

   answer: d — Abstraction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Abstraction.** Abstraction is a design principle, not a phase. Coding, testing and maintenance are all real phases of the software life cycle.

   **Abstraction** means showing only the important details of something and hiding the rest. Designers and programmers use it inside the design and coding work, for example when they create a function or a class, but it is never a separate stage in the life cycle. The common life cycle phases are: requirements analysis, design, coding (implementation), testing, deployment (installation) and maintenance.

   **Why the other options are wrong**
   - (a) Coding is the implementation phase, where the design is turned into a program.
   - (b) Testing is the phase where the program is checked for defects (unit, integration, system and acceptance testing).
   - (c) Maintenance is the last phase, where the software is corrected and improved after delivery.

   **Remember for the exam**
   - Life cycle phases (in order): Requirements, Design, Coding, Testing, Deployment, Maintenance.
   - Design concepts (not phases): abstraction, modularity, information hiding, refinement, cohesion, coupling.
   - Maintenance types: **corrective** (fix bugs), **adaptive** (adjust to new environment), **perfective** (add features), **preventive** (avoid future problems).
   - Maintenance usually takes the **largest** share of total life cycle cost.

   </blockquote>
   </details>

19. **The development is supposed to proceed linearly through the phase in** *[nipu bhai mcq 399]*  
   (a) Spiral model  
   (b) Waterfall model  
   (c) Prototyping model  
   (d) None of the above

   answer: b — Waterfall model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Waterfall model.** In the waterfall model, development moves in a straight line through the phases. One phase must finish before the next one begins, like water falling down steps.

   The waterfall model (also called the linear sequential model or classic life cycle) puts the phases in a fixed order: requirements, design, development, testing, deployment and maintenance. The output of one phase is the input to the next. There is no planned loop back, so it works only when the requirements are clear and stable.

   ![Phases of the waterfall model as falling steps: requirements, design, development, testing, deployment, maintenance](images/software-engineering-waterfall-model-phases.webp)
   *Figure: Phases of the waterfall model. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Spiral model moves in repeated loops with risk analysis, not in a single straight line.
   - (c) Prototyping model loops around a prototype (build, evaluate, refine) until users are happy.
   - (d) None of the above: wrong, because waterfall is the linear model.

   **Remember for the exam**
   - Waterfall: first described by **Winston Royce (1970)**; simplest and oldest well-known model.
   - Linear / sequential = Waterfall; Iterative = Spiral, Prototyping, Iterative enhancement; Incremental = Iterative enhancement, RAD.
   - **V-model** is a waterfall variant where each development phase has a matching testing phase.
   - Main weakness: hard to accommodate change; working software comes only at the end.

   </blockquote>
   </details>

20. **The outcome of construction phased can be treated as:** *[nipu bhai mcq 399]*  
   (a) Product release  
   (b) Beta release  
   (c) Alpha release  
   (d) All of the above

   answer: b — Beta release  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Beta release.** In the Unified Process (RUP), the construction phase ends with a product that is ready for beta testing, so its outcome is treated as a **beta release**.

   The **Unified Process** has four phases: inception, elaboration, construction and transition. In the **construction** phase, the team builds all the remaining features and finishes alpha (internal) testing. It ends with the *Initial Operational Capability* milestone, which asks: "Is this release stable enough to give to real users?" The result is the first external release of the software, which is the beta release. The final product release happens later, at the end of the transition phase.

   **Why the other options are wrong**
   - (a) Product release is the outcome of the **transition** phase, after beta testing and user feedback.
   - (c) Alpha release is an internal release tested inside the developer's site; it happens during construction, but it is not the phase's final outcome.
   - (d) All of the above: wrong, because the construction phase produces only the beta release.

   **Remember for the exam**

   | UP phase | Main outcome | Milestone |
   |---|---|---|
   | Inception | Vision document, business case, scope | Lifecycle Objective |
   | Elaboration | Executable architecture prototype | Lifecycle Architecture |
   | Construction | Beta release, user manuals | Initial Operational Capability |
   | Transition | Final product release | Product Release |

   - The Unified Process was developed by **Rational Software Corporation** (Jacobson, Booch, Rumbaugh).
   - **Alpha testing** is done by users at the developer's site; **beta testing** is done by real users at their own site.

   </blockquote>
   </details>

21. **Which one of the following is not a software process model?** *[nipu bhai mcq 411]*  
   (a) Linear sequential model  
   (b) Prototyping model  
   (c) The spiral model  
   (d) COCOMO model

   answer: d — COCOMO model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) COCOMO model.** COCOMO (Constructive Cost Model) is a cost and effort estimation model. It does not describe the steps for building software, so it is not a software process model.

   A **software process model** describes the order of activities used to build software. Linear sequential (waterfall), prototyping and spiral all do this. **COCOMO**, proposed by **Barry Boehm in 1981**, is a formula that predicts how much effort (person-months) and time a project will need, based mainly on its size in thousands of lines of code (KLOC). It helps project managers plan, but it is not a way of developing software.

   **Why the other options are wrong**
   - (a) Linear sequential model is another name for the waterfall model, which is a process model.
   - (b) Prototyping model is a process model that builds a quick working sample first.
   - (c) The spiral model is a risk-driven process model by Barry Boehm.

   **Remember for the exam**
   - Basic COCOMO formula: Effort $= a \times (KLOC)^b$ person-months.
   - COCOMO project types: **organic** (small, simple), **semi-detached** (medium), **embedded** (complex, tight constraints).
   - COCOMO levels: Basic, Intermediate, Detailed; newer version: **COCOMO II**.
   - Other things that are **not** process models: CMM, ISO 9001, function point analysis, Putnam model.

   </blockquote>
   </details>

22. **System Development Life-cycle has following stages:** *[nipu bhai mcq 412]*  
   I. Requirement analysis
   II. Coding
   III. Design
   IV. Testing
   Which option describes the correct sequence of stages?

   (a) III, I, IV, II  
   (b) II, III, I, IV  
   (c) I, III, II, IV  
   (d) None of these

   answer: c — I, III, II, IV  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) I, III, II, IV.** The correct order is Requirement analysis (I), then Design (III), then Coding (II), then Testing (IV).

   Each phase needs the output of the one before it. You must first know **what** to build (requirement analysis, which produces the SRS). Then you decide **how** to build it (design, which produces the design document). Then you write the program (coding). Finally, you check that the program works correctly (testing). After that come deployment and maintenance.

   ![Software development life cycle stages: planning, defining, designing, building, testing, deployment](images/software-engineering-sdlc-stages.webp)
   *Figure: Stages of the software development life cycle. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) III, I, IV, II starts with design before the requirements are known and tests before coding.
   - (b) II, III, I, IV starts with coding, before requirements and design.
   - (d) None of these: wrong, because option (c) gives the right order.

   **Remember for the exam**

   | Phase | Main output |
   |---|---|
   | Requirement analysis | SRS (Software Requirements Specification) |
   | Design | SDD (Software Design Document), high-level and low-level design |
   | Coding | Source code, unit-tested modules |
   | Testing | Test reports; integration, system, acceptance testing |
   | Deployment | Installed system |
   | Maintenance | Corrected and improved versions |

   </blockquote>
   </details>

23. **Problems with waterfall model are:** *[nipu bhai mcq 413]*  
   1. Real projects rarely follow this model proposes.
   2. It is often difficult for the customer.
   3. Working model is available only in the end.
   4. Developers are delayed unnecessarily.
   Which of the following is true?

   (a) 1 and 4 only  
   (b) 2 and 3 only  
   (c) 1, 2 and 3 only  
   (d) 1, 2, 3 and 4

   answer: d — 1, 2, 3 and 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1, 2, 3 and 4.** All four statements are problems of the waterfall model listed by Roger Pressman in *Software Engineering: A Practitioner's Approach*.

   The statements in the question are short forms of Pressman's points:
   - **Real projects rarely follow the sequential flow** the model proposes; in practice teams keep going back to earlier phases.
   - **It is often difficult for the customer to state all requirements** clearly at the very start, but waterfall needs them all up front.
   - **A working version is available only at the end**, so a big mistake may be found very late, when it is costly to fix.
   - **Developers are delayed unnecessarily** because of "blocking states": some team members must wait for others to finish the previous phase before they can start.

   So every statement is true, and options (a), (b) and (c) are incomplete.

   **Why the other options are wrong**
   - (a) 1 and 4 only leaves out the customer and late-working-version problems.
   - (b) 2 and 3 only leaves out the non-linear real projects and blocking-state problems.
   - (c) 1, 2 and 3 only leaves out the blocking-state problem (statement 4).

   **Remember for the exam**
   - Waterfall is best only for clear, stable requirements.
   - It handles change badly and has high risk because testing comes late.
   - Iterative waterfall adds **feedback paths** to correct errors in earlier phases.
   - Models that fix these problems: prototyping (unclear requirements), incremental/iterative (early working versions), spiral (risk).

   </blockquote>
   </details>

24. **Water fall model for software development is** *[nipu bhai mcq 413]*  
   (a) A top down approach  
   (b) A bottom up approach  
   (c) A sequential approach  
   (d) A consequential approach

   answer: c — A sequential approach  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A sequential approach.** The waterfall model is a sequential approach: phases happen one after another in a fixed order, and each phase starts only when the previous one is complete.

   In waterfall, the steps are requirements, design, coding, testing, deployment and maintenance. The output of each step flows down to the next, just like water flowing down a waterfall. That is why Pressman calls it the **linear sequential model**.

   **Why the other options are wrong**
   - (a) A top-down approach is a design or testing strategy (start from the main module and break it down); it describes how modules are designed, not how the life cycle phases are ordered.
   - (b) A bottom-up approach is also a design or integration strategy (start with small modules and combine them); it is not what defines waterfall.
   - (d) "A consequential approach" is not a software engineering term.

   **Remember for the exam**
   - Waterfall = linear sequential = classic life cycle.
   - **Top-down** and **bottom-up** are used for design and integration testing; top-down testing needs **stubs**, bottom-up testing needs **drivers**.
   - Iterative models (spiral, prototyping) repeat phases; incremental models (iterative enhancement, RAD) deliver the product in parts.

   </blockquote>
   </details>

25. **Which model is simplest model in Software Development?** *[nipu bhai mcq 415]*  
   (a) Waterfall model  
   (b) Prototyping  
   (c) Iterative  
   (d) None of these

   answer: a — Waterfall model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Waterfall model.** The waterfall model is described in textbooks and tutorials as the simplest and easiest software development model to understand and manage.

   The waterfall model has a fixed list of phases that are done one at a time, in order. Each phase has a clear start, a clear end and a clear document as its output. Because there is no looping, no overlapping and no risk analysis, it is easy to plan, easy to explain and easy to track. (The informal build-and-fix approach is even simpler, but it is not a planned process model and is not offered here.)

   **Why the other options are wrong**
   - (b) Prototyping adds repeated rounds of building, user evaluation and refinement, so it is more complex.
   - (c) Iterative models repeat the phases many times and manage several increments, which adds complexity.
   - (d) None of these: wrong, because waterfall is the standard answer.

   **Remember for the exam**
   - Simplest / oldest / linear model = **Waterfall**.
   - Most risk-focused model = **Spiral**.
   - Fastest delivery with heavy user involvement = **RAD**.
   - Best for unclear requirements = **Prototyping**.
   - Best for enhancing an existing system = **Iterative enhancement**.
   - Best for small student programs = **Build and fix**.

   </blockquote>
   </details>

26. **For a data entry project for office staff who have never used computers before (user interface and user friendliness are extremely important), one will use** *[nipu bhai mcq 416]*  
   (a) Spiral model  
   (b) Component based model  
   (c) Prototyping  
   (d) Waterfall model

   answer: c — Prototyping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Prototyping.** When the users have never used computers and the user interface matters most, the team should build a prototype first, let the users try it, and improve it from their feedback.

   A **prototype** is a quick working sample of the system, often mostly screens and forms. New users find it hard to describe what they want in words, but they can easily say "this button is confusing" after trying it. By repeating build, evaluate and refine, the team reaches an interface that is friendly for these users before the final system is built. Prototyping is recommended especially for **user-interface heavy** systems.

   ![Prototyping model steps: requirement gathering, quick design, build a prototype, initial user evaluation, refining prototype, implement product and maintain](images/software-engineering-prototyping-model-phases.webp)
   *Figure: Phases of the prototyping model. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Spiral model focuses on risk analysis for large, complex projects, not on early user testing of the interface.
   - (b) Component based model focuses on reusing ready-made components; it does not ensure a friendly interface for new users.
   - (d) Waterfall model shows the software to users only at the end, which is too late to fix usability problems.

   **Remember for the exam**
   - Prototyping is best when requirements are unclear, users are not technical, or the UI is very important.
   - Types: rapid throwaway, evolutionary, incremental, extreme (for web apps).
   - **Throwaway** prototype is discarded; **evolutionary** prototype grows into the final product.
   - Risk: users may think the prototype is the finished product.

   </blockquote>
   </details>

27. **Define Agile scrum methodology.** *[nipu bhai mcq 420]*  
   (a) project management that emphasizes incremental progress  
   (b) project management that emphasizes decremental progress  
   (c) project management that emphasizes neutral progress  
   (d) project management that emphasizes no progress

   answer: a — project management that emphasizes incremental progress  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) project management that emphasizes incremental progress.** Agile Scrum is an iterative and incremental framework: the team delivers a usable piece of the product at the end of every short, time-boxed cycle called a **sprint**.

   **Scrum** is the most popular Agile framework. Work is listed in a **product backlog**. At the start of each sprint (usually 1 to 4 weeks, never more than one month), the team picks the most important items into a **sprint backlog** and builds them. Every day a short **daily scrum** (15 minutes) checks progress. At the end, a working **increment** is shown in the sprint review, and the team improves its way of working in the retrospective. So progress grows step by step, one increment at a time.

   ![Scrum sprint cycle: product owner and product backlog, sprint planning, sprint backlog, a 1 to 4 week sprint with a daily scrum, ending with an integrated and tested product component](images/software-engineering-scrum-sprint-cycle.webp)
   *Figure: Scrum sprint cycle. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b) Decremental progress is meaningless here; Scrum adds value, it does not reduce it.
   - (c) Neutral progress is not a Scrum idea; every sprint must deliver a usable increment.
   - (d) No progress is the opposite of Scrum's goal.

   **Remember for the exam**
   - Scrum roles: **Product Owner**, **Scrum Master**, **Developers** (team).
   - Artifacts: **Product Backlog**, **Sprint Backlog**, **Increment**.
   - Events: Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective.
   - Agile Manifesto (2001) values individuals, working software, customer collaboration and responding to change.
   - Other Agile methods: XP, Kanban, FDD, DSDM, Crystal.

   </blockquote>
   </details>

28. **What does SDLC stands for?** *[nipu bhai mcq 421]*  
   (a) System Design Life Cycle  
   (b) Software Design Life Cycle  
   (c) Software Development Life Cycle  
   (d) System Development Life cycle

   answer: c — Software Development Life Cycle  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Software Development Life Cycle.** SDLC stands for **Software Development Life Cycle**, the structured process used to plan, design, build, test, deploy and maintain software.

   The SDLC divides the work into clear stages so that the team can deliver good-quality software on time and within budget. A typical SDLC has these stages: planning and requirement analysis, defining requirements (SRS), design, coding, testing, deployment and maintenance. Different SDLC models (waterfall, spiral, prototyping, agile) arrange these same stages in different ways.

   **Why the other options are wrong**
   - (a) System Design Life Cycle is not the expansion; design is only one stage.
   - (b) Software Design Life Cycle is also wrong for the same reason.
   - (d) System Development Life Cycle is a term from information systems analysis; in software engineering questions SDLC means *Software* Development Life Cycle.

   **Remember for the exam**
   - SDLC = Software Development Life Cycle.
   - STLC = Software Testing Life Cycle.
   - SRS = Software Requirements Specification.
   - SDD = Software Design Document.
   - Popular SDLC models: Waterfall, V-model, Iterative, Spiral, Prototyping, RAD, Agile.

   </blockquote>
   </details>

29. **Who proposed the spiral model?** *[nipu bhai mcq 421]*  
   (a) Barry Boehm  
   (b) Pressman  
   (c) Royce  
   (d) IBM

   answer: a — Barry Boehm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Barry Boehm.** The spiral model was proposed by Barry Boehm, first in a 1986 paper and then in a widely read 1988 IEEE Computer article.

   The spiral model combines the step-by-step control of the waterfall model with the repeated building of prototypes. The project moves in loops. In every loop the team sets objectives, studies and reduces risks, builds and tests the next version, and plans the next loop. Because of this, Boehm called it a **risk-driven** model. Each loop produces a better version, so new versions of the software can be released quickly.

   **Why the other options are wrong**
   - (b) Roger Pressman is the author of the textbook *Software Engineering: A Practitioner's Approach*; he explained the spiral model but did not propose it.
   - (c) Winston Royce described the sequential model (later called waterfall) in 1970.
   - (d) IBM is linked with the RAD model, not the spiral model.

   **Remember for the exam**
   - Spiral = **Barry Boehm**, risk-driven, meta-model.
   - Boehm also created **COCOMO** (1981) and the **WinWin spiral model**.
   - Waterfall = Winston **Royce** (1970).
   - RAD = **IBM** / James Martin.
   - XP = **Kent Beck**.

   </blockquote>
   </details>

30. **Which four framework activities are found in the Extreme Programming(XP) ?** *[nipu bhai mcq 421], [nipu bhai mcq 427]*  
   (a) analysis, design, coding, testing  
   (b) planning, analysis, design, coding  
   (c) planning, design, coding, testing  
   (d) planning, analysis, coding, testing

   answer: c — planning, design, coding, testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) planning, design, coding, testing.** Pressman describes Extreme Programming (XP) as a set of rules and practices inside four framework activities: **planning, design, coding and testing**, done in that order.

   **Extreme Programming (XP)** is an Agile method created by Kent Beck. Its four activities work like this:
   - **Planning:** the customer writes *user stories*; the team estimates each story and plans small releases.
   - **Design:** keep the design simple (KIS principle); use CRC cards; build *spike solutions* (small prototypes) for hard parts; improve the code by *refactoring*.
   - **Coding:** write unit tests **before** the code; program in **pairs** (two people at one computer); integrate code often.
   - **Testing:** run all unit tests every day; the customer defines **acceptance tests**.

   Notice there is no separate "analysis" activity; it is covered by planning with user stories. GeeksforGeeks shows a fifth step, *listening* (customer feedback), but the four framework activities in Pressman are the ones asked in exams.

   ![Life cycle of Extreme Programming: step 1 planning, step 2 design, step 3 coding, step 4 testing, step 5 listening](images/software-engineering-xp-life-cycle.webp)
   *Figure: Life cycle of Extreme Programming (XP). Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Analysis, design, coding, testing misses **planning** and adds analysis.
   - (b) Planning, analysis, design, coding misses **testing**, which is central to XP.
   - (d) Planning, analysis, coding, testing misses **design**.

   **Remember for the exam**
   - XP values: communication, simplicity, feedback, courage, respect.
   - Key XP practices: pair programming, test-driven development, refactoring, continuous integration, small releases.
   - Generic process framework activities (Pressman): communication, planning, modeling, construction, deployment.

   </blockquote>
   </details>

31. **________ suits the Manifesto for Agile Software Development.** *[nipu bhai mcq 421]*  
   (a) Customer collaboration  
   (b) Individuals and interactions  
   (c) Working software  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Customer collaboration, individuals and interactions, and working software are all core values written in the Agile Manifesto.

   The *Agile Manifesto* is a short statement written in 2001 by 17 software developers. It says what agile teams value most. It has 4 values. Each value is written as "X over Y". This means both matter, but X matters more.

   - **Individuals and interactions** over processes and tools.
   - **Working software** over comprehensive documentation.
   - **Customer collaboration** over contract negotiation.
   - **Responding to change** over following a plan.

   Options (a), (b) and (c) are each the left-hand side of one of these values. So each one fits the manifesto, and the best answer is "All of the mentioned".

   Why the single options are not enough:
   - (a), (b) and (c) are each correct, but each one alone is only part of the manifesto. Choosing one would leave out the others.

   **Remember for the exam**

   | Agile value (valued more) | Over (valued less) |
   |---|---|
   | Individuals and interactions | Processes and tools |
   | Working software | Comprehensive documentation |
   | Customer collaboration | Contract negotiation |
   | Responding to change | Following a plan |

   - Manifesto year: **2001**, written at Snowbird, Utah, by 17 people.
   - **4 values** and **12 principles**.
   - Popular agile methods: Scrum, Extreme Programming (XP), Kanban, Crystal, FDD, DSDM, Adaptive Software Development (ASD).

   </blockquote>
   </details>

32. **What are agile manifesto principles?** *[nipu bhai mcq 422]*  
   (a) Customer satisfaction  
   (b) Face-to-face communication within a development team  
   (c) Changes in requirements are welcome  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Customer satisfaction, face-to-face communication and welcoming changing requirements are all among the 12 principles of the Agile Manifesto.

   The Agile Manifesto has 4 values and 12 *principles*. A principle is a practical rule that tells the team how to work. The three options are taken straight from that list:

   - **Customer satisfaction** - the highest priority is to satisfy the customer by delivering useful software early and continuously.
   - **Changes are welcome** - changing requirements are accepted, even late in development, because they can give the customer an advantage.
   - **Face-to-face communication** - talking directly is the most effective way to pass information inside a team.

   Since all three are real principles, "All of the mentioned" is correct.

   Why the single options are not enough:
   - (a), (b) and (c) are each true, but picking only one ignores the other two true principles.

   **Remember for the exam** - the 12 agile principles in short:
   - Satisfy the customer through early and continuous delivery.
   - Welcome changing requirements, even late.
   - Deliver working software frequently (weeks rather than months).
   - Business people and developers work together daily.
   - Build projects around motivated individuals and trust them.
   - Face-to-face conversation is the best way to communicate.
   - Working software is the primary measure of progress.
   - Keep a sustainable pace (no burnout).
   - Continuous attention to technical excellence and good design.
   - Simplicity - maximise the amount of work *not* done.
   - The best designs come from self-organizing teams.
   - The team regularly reflects and adjusts its behaviour.

   </blockquote>
   </details>

33. **________ is a software development life cycle model that is chosen if the development team has less experience on similar projects.** *[nipu bhai mcq 422]*  
   (a) Iterative Enhancement Model  
   (b) RAD  
   (c) Spiral  
   (d) Waterfall

   answer: c — Spiral  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Spiral.** In the standard model-selection table, the Spiral model is marked "suitable" when the development team has little experience on similar projects, because every loop includes risk analysis.

   *Spiral model* is a risk-driven SDLC model. SDLC means Software Development Life Cycle - the series of steps used to build software. In the spiral model, the project goes round in loops. Each loop has four parts: set objectives, analyse and reduce risks, develop and test, and review and plan the next loop.

   A team with little experience on similar projects faces many unknowns (unknown technology, unknown effort, unknown problems). The spiral model handles this well. Before building anything in a loop, the team identifies risks and often builds a prototype to test the risky part. So mistakes are caught early, and the team learns as it goes.

   Why the other options are wrong:
   - **(a) Iterative Enhancement Model** - the selection table marks it "not suitable" for an inexperienced team; it has no formal risk analysis step.
   - **(b) RAD** - RAD needs a highly skilled and experienced team that can use powerful tools quickly.
   - **(d) Waterfall** - it needs clear requirements and experience up front; mistakes are found only late.

   **Remember for the exam** - "less experience on similar projects":

   | Model | Suitable? |
   |---|---|
   | Waterfall | No |
   | V-Model | No |
   | Iterative / Incremental | No |
   | Prototyping (evolutionary) | Yes |
   | Spiral | **Yes** |
   | RAD | No - needs a highly skilled team |

   - Spiral was proposed by **Barry Boehm (1986)**.
   - Spiral is called a **meta-model** because it contains other models.
   - It is the best choice when **risk is high**.

   </blockquote>
   </details>

34. **Agile Software Development is based on which of the following type?** *[nipu bhai mcq 422]*  
   (a) Iterative Development  
   (b) Incremental Development  
   (c) Both Incremental and Iterative Development  
   (d) Linear Development

   answer: c — Both Incremental and Iterative Development  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both Incremental and Iterative Development.** Agile builds the software in small pieces (incremental) and improves each piece over repeated short cycles (iterative).

   Two words are often confused:

   - **Incremental development** - the product is built and delivered in parts called *increments*. Each increment adds new features to what already works. Example: first login, then search, then payment.
   - **Iterative development** - the team repeats a cycle (plan, build, test, review) again and again. Each repetition is called an *iteration*, and each one improves the product using feedback.

   Agile does both at the same time. In each short iteration (in Scrum it is called a *sprint*, usually 1-4 weeks), the team delivers a new working increment, then gets customer feedback and improves in the next iteration.

   Why the other options are wrong:
   - **(a) Iterative Development** - true, but only half the answer; agile also delivers in increments.
   - **(b) Incremental Development** - true, but only half; agile also refines work through repeated iterations.
   - **(d) Linear Development** - linear means one-way, step-by-step like the Waterfall model. Agile is the opposite.

   **Remember for the exam**
   - Agile = **iterative + incremental**.
   - Waterfall = **linear sequential**.
   - Spiral = **iterative + risk-driven**.
   - Prototyping = **evolutionary / throw-away** prototype built to clarify requirements.
   - Scrum time box = **sprint**; short daily meeting = **daily stand-up (daily scrum)**.

   </blockquote>
   </details>

35. **4GT Model is a set of ________** *[nipu bhai mcq 422]*  
   (a) Programs  
   (b) CASE Tools  
   (c) Software tools  
   (d) None of the mentioned

   answer: c — Software tools  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Software tools.** The 4GT model uses a broad set of software tools that let the developer describe the software at a high level, and the tools then generate the source code automatically.

   *4GT* means **Fourth Generation Techniques**. It is a software process model from Pressman's textbook. The idea is simple: instead of writing every line of code by hand, the developer uses fourth-generation tools. A *fourth-generation language (4GL)* is a language closer to human language, such as SQL, report generators or screen designers. The developer says *what* the result should be, and the tool produces the code that does it.

   Common 4GT tools include database query languages, report generators, screen/form painters, spreadsheet tools, and automatic code generators.

   Why the other options are wrong:
   - **(a) Programs** - too general; 4GT is described specifically as a set of *tools* for automatic code generation.
   - **(b) CASE Tools** - CASE (Computer-Aided Software Engineering) tools support analysis, design and testing in any model. They are not what defines 4GT.
   - **(d) None of the mentioned** - wrong, because (c) is correct.

   **Remember for the exam**
   - 4GT = Fourth Generation Techniques, based on **4GL** (e.g. SQL).
   - Key feature: **automatic code generation** from high-level specifications.
   - Steps: requirements gathering -> design strategy -> implementation using 4GL -> transformation into product.
   - Advantage: saves coding time for small and medium business applications.
   - Disadvantage: generated code may be inefficient, and large projects still need full analysis, design and testing.

   </blockquote>
   </details>

36. **________ is not suitable for accommodating any change?** *[nipu bhai mcq 423]*  
   (a) RAD Model  
   (b) Waterfall Model  
   (c) Build & Fix Model  
   (d) Prototyping Model

   answer: b — Waterfall Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Waterfall Model.** In the Waterfall model each phase is finished and frozen before the next one starts, so a change in requirements later is very hard and costly to accommodate.

   The *Waterfall model* is a linear sequential model. "Linear sequential" means the phases happen one after another in a fixed order, like water falling down steps. The phases are: requirements, design, development (coding), testing, deployment and maintenance. Each phase produces documents that are approved before moving on. Going back to an earlier phase is not part of the normal flow.

   Because requirements are fixed at the very start, if the customer asks for a change after design or coding has begun, the team must redo documents and finished work. That is why Waterfall is described as "not suitable for accommodating any change".

   ![Phases of the Waterfall model shown as steps: Requirements, Design, Development, Testing, Deployment and Maintenance, each flowing down to the next](images/software-engineering-waterfall-model-phases.webp)
   *Figure: Phases of the Waterfall model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) RAD Model** - built from quick prototypes with constant user feedback, so changes are expected.
   - **(c) Build & Fix Model** - no plan at all; the code is just changed again and again, so it does take changes (badly).
   - **(d) Prototyping Model** - the prototype exists exactly to discover and absorb changes in requirements.

   **Remember for the exam**
   - Waterfall is also called the **classic life cycle** or **linear sequential model**; described by **Winston Royce (1970)**.
   - Use it when requirements are **clear, stable and well understood**.
   - Weak points: no working software until late, testing comes late, poor for changing requirements.
   - **V-Model** = Waterfall with a testing phase matched to each development phase.

   </blockquote>
   </details>

37. **The model which has a major disadvantage in terms of the coding phase of a software life cycle model is ________** *[nipu bhai mcq 423]*  
   (a) Rad Model  
   (b) Spiral Model  
   (c) 4GT Model  
   (d) Waterfall Model

   answer: c — 4GT Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4GT Model.** In the 4GT model the code is generated automatically by tools, so the normal coding phase is effectively removed - and this is listed as its major disadvantage, because more expertise is then needed in analysis, design and testing.

   4GT (Fourth Generation Techniques) relies on fourth-generation languages and tools. The developer writes a high-level specification, and the tool produces source code. This sounds good, but it brings problems linked to coding:

   - The developer has little control over the generated code, so it may be slow or use too much memory.
   - When the hand-coding step is gone, the quality of the product depends almost fully on how well the requirements and design were done.
   - For large systems, the time saved by not coding is small compared to the analysis, design and testing that are still needed.

   Why the other options are wrong:
   - **(a) RAD Model** - RAD still has a construction (coding) phase, helped by reusable components; its main drawback is the need for highly skilled developers and committed users.
   - **(b) Spiral Model** - its drawbacks are high cost, complexity and heavy dependence on risk-analysis expertise, not the coding phase.
   - **(d) Waterfall Model** - it has a normal coding phase; its drawback is poor handling of change.

   **Remember for the exam**

   | Model | Main drawback |
   |---|---|
   | Waterfall | Cannot accommodate change |
   | RAD | Needs highly skilled developers and committed users |
   | Spiral | Costly; not good for small projects |
   | 4GT | Coding phase is eliminated; generated code may be inefficient |
   | Build & Fix | Does not scale; code becomes unmaintainable |

   </blockquote>
   </details>

38. **Adaptive Software Development(ASD) has which of the following three framework activities?** *[nipu bhai mcq 423]*  
   (a) speculation, collaboration, learning  
   (b) analysis, design, coding  
   (c) requirements gathering, adaptive cycle planning, iterative development  
   (d) all of the mentioned

   answer: a — speculation, collaboration, learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) speculation, collaboration, learning.** Jim Highsmith's Adaptive Software Development (ASD) repeats a three-phase cycle: speculate, collaborate and learn.

   *Adaptive Software Development (ASD)* is an agile method created by **Jim Highsmith**. It grew out of Rapid Application Development. Its main belief is that software projects face constant change, so the team should keep adapting instead of following a fixed plan.

   - **Speculation** - this replaces the word "planning". The team sets the project mission and a rough release plan, but accepts that the plan is a guess that will change.
   - **Collaboration** - developers, customers and other stakeholders work closely together and share knowledge. Teamwork and trust drive the work.
   - **Learning** - after each cycle, the team reviews the result through focus groups, technical reviews and post-mortems, then uses the lessons in the next cycle.

   Why the other options are wrong:
   - **(b) analysis, design, coding** - these are general phases of a traditional (Waterfall-like) life cycle.
   - **(c) requirements gathering, adaptive cycle planning, iterative development** - these are smaller tasks that happen *inside* ASD's phases, not its three framework activities.
   - **(d) all of the mentioned** - wrong, since only (a) is correct.

   **Remember for the exam**

   | Agile method | Key framework / idea |
   |---|---|
   | ASD (Highsmith) | Speculation, Collaboration, Learning |
   | XP (Kent Beck) | Planning, Design, Coding, Testing; pair programming |
   | Scrum | Sprint, Product backlog, Daily scrum |
   | DSDM | Feasibility, Business study, Functional model, Design and build, Implementation |
   | FDD | Feature-driven; build feature list, plan by feature |

   </blockquote>
   </details>

39. **In which step of SDLC actual programming of software code is done?** *[nipu bhai mcq 424]*  
   (a) Development and Documentation  
   (b) Maintenance and Evaluation  
   (c) Design  
   (d) Analysis

   answer: a — Development and Documentation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Development and Documentation.** The actual writing of program code happens in the development phase, where the design is turned into working code and the related documentation is written.

   In this version of the SDLC, the steps are usually listed as: preliminary investigation, analysis, design, development and documentation, testing/implementation, and maintenance and evaluation. Each step has a clear job:

   - **Analysis** finds out *what* the system must do.
   - **Design** decides *how* the system will do it (structure, database, screens, logic).
   - **Development and Documentation** is where programmers write, compile and unit-test the code based on the design. Manuals and technical documents are also written here.
   - **Maintenance and Evaluation** happens after the system is running.

   Why the other options are wrong:
   - **(b) Maintenance and Evaluation** - this comes after delivery; it fixes bugs and adds small changes, but the main coding is already done.
   - **(c) Design** - produces the blueprint (diagrams, data structures, algorithms), not the program code.
   - **(d) Analysis** - studies the problem and collects requirements; no code is written.

   **Remember for the exam**

   | SDLC phase | Main output |
   |---|---|
   | Requirement analysis | SRS (Software Requirement Specification) |
   | Design | SDD (Software Design Document) |
   | Coding / Development | Source code + unit-tested modules |
   | Testing | Test reports, bug list |
   | Maintenance | Updated software |

   - The most expensive phase over a product's whole life is usually **maintenance**.
   - Errors found later in the cycle cost much more to fix.

   </blockquote>
   </details>

40. **Build & Fix Model is suitable for programming exercises of ________ LOC (Line of Code).** *[nipu bhai mcq 424]*  
   (a) 100-200  
   (b) 200-400  
   (c) 400-1000  
   (d) above 1000

   answer: a — 100-200  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 100-200.** The Build & Fix model is only suitable for very small programs, such as classroom programming exercises of about 100 or 200 lines of code.

   The *Build & Fix model* (also called *code-and-fix*) is the simplest and oldest way to make software. There is no requirement document and no design. The developer writes code, shows it to the user, and then keeps fixing it until the user is happy. The cycle is: build the first version -> modify until the client is satisfied -> maintain.

   This works for tiny programs because a single person can keep the whole program in their head. As the code grows, every fix creates new bugs, the code becomes messy, and nobody can maintain it. LOC means *Lines of Code*, a simple measure of program size.

   Why the other options are wrong:
   - **(b) 200-400**, **(c) 400-1000** and **(d) above 1000** - at these sizes the lack of design and planning makes the code hard to understand and change. Standard textbooks (K.K. Aggarwal) give 100-200 LOC as the limit.

   **Remember for the exam**
   - Build & Fix = no specification, no design, just code and fix.
   - Suitable for: **small programs of 100-200 LOC**, throw-away code.
   - Drawbacks: no room for structured design, code soon becomes unfixable and unchangeable, maintenance is practically impossible, **does not scale up to large projects**.
   - It is the "worst" model; every other SDLC model was created to fix its problems.

   </blockquote>
   </details>

41. **Which one of the following models is not suitable for accommodating any change?** *[nipu bhai mcq 425]*  
   (a) Build & Fix Model  
   (b) Prototyping Model  
   (c) RAD Model  
   (d) Waterfall Model

   answer: d — Waterfall Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Waterfall Model.** Real projects rarely follow a strict one-way order, and the Waterfall model freezes each phase before the next begins, so it cannot easily absorb changes.

   In the *Waterfall model*, the requirements are collected and frozen at the start. Then design, coding, testing and maintenance follow one after another. There is no planned path to go back. If the customer changes their mind during coding, the team has to rework the requirement document, the design and the code. This takes a lot of time and money. The customer also sees working software only near the end, so many changes are discovered too late.

   Why the other options are wrong:
   - **(a) Build & Fix Model** - it has no fixed plan, so the code is simply changed whenever needed (even though the result becomes messy).
   - **(b) Prototyping Model** - users try a prototype and ask for changes; changing is the whole point.
   - **(c) RAD Model** - built in short cycles with users giving feedback on prototypes, so changes are handled.

   **Remember for the exam**

   | Model | Handles changing requirements? |
   |---|---|
   | Waterfall | **No** - poorest |
   | V-Model | No |
   | Incremental | Partly (between increments) |
   | Prototyping | Yes |
   | Spiral | Yes |
   | RAD | Yes |
   | Agile | Yes - welcomes change |

   - Use Waterfall only when requirements are **well known and stable**.

   </blockquote>
   </details>

42. **Which of the following statements regarding Build & Fix Model is wrong?** *[nipu bhai mcq 425]*  
   (a) No room for structured design  
   (b) Code soon becomes unfixable & unchangeable  
   (c) Maintenance is practically not possible  
   (d) It scales up well to large projects

   answer: d — It scales up well to large projects  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) It scales up well to large projects.** This statement is wrong, because the Build & Fix model is only fit for tiny programs of about 100-200 lines and breaks down badly on large projects.

   The question asks for the **wrong** statement. In the *Build & Fix model*, the developer writes code without any requirement document or design and then keeps fixing it until the client is satisfied. This has clear weaknesses:

   - There is no requirements or design phase, so there is **no room for structured design**.
   - Every quick fix adds more patches, so the code **soon becomes unfixable and unchangeable**.
   - Without documents and structure, **maintenance is practically not possible**.

   Because of all this, it definitely does **not** scale up to large projects.

   Why the other options are not the answer:
   - **(a) No room for structured design** - true statement; there is no design phase.
   - **(b) Code soon becomes unfixable & unchangeable** - true; patches pile up.
   - **(c) Maintenance is practically not possible** - true; nobody can understand the messy code.

   **Remember for the exam**
   - Build & Fix (code-and-fix): build -> fix until client is happy -> maintain.
   - Good only for **100-200 LOC** programming exercises.
   - No specification, no design, no planning, no progress tracking.
   - Every later SDLC model (Waterfall, Prototyping, Spiral, etc.) was developed to overcome these problems.

   </blockquote>
   </details>

43. **What is the major drawback of using RAD Model?** *[nipu bhai mcq 425]*  
   (a) Highly specialized & skilled developers/designers are required  
   (b) Increases reusability of components  
   (c) Encourages customer/client feedback  
   (d) Increases reusability of components, Highly specialized & skilled developers/designers are required

   answer: a — Highly specialized & skilled developers/designers are required  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Highly specialized & skilled developers/designers are required.** RAD depends on a highly skilled team that can use powerful tools and reusable components quickly, and such people are hard to find - this is its major drawback.

   *RAD (Rapid Application Development)* builds software very fast, usually in 60-90 days. The work is split into modules. Several small teams build the modules in parallel, using automated tools and *reusable components* (ready-made, tested parts of software). The modules are then joined, tested and delivered. Users are involved all the time and give feedback on prototypes.

   ![RAD model: requirements are elicited and modularized, separate teams develop modules in parallel (each with analyze, design, code, test), then all modules are integrated, tested and delivered](images/software-engineering-rad-model-phases.webp)
   *Figure: RAD model with parallel teams building modules. Source: GeeksforGeeks.*

   The speed comes only if every team is expert with the tools. Without skilled developers and designers, RAD fails. That is why the skilled-team requirement is the drawback.

   Why the other options are wrong:
   - **(b) Increases reusability of components** - this is an **advantage** of RAD, not a drawback.
   - **(c) Encourages customer/client feedback** - also an **advantage**.
   - **(d)** - it mixes an advantage (reusability) with the drawback, so as a whole it is not a drawback. Some MCQ sites (Sanfoundry) give (d) as the key, but reusability is listed as an advantage by GeeksforGeeks and Tutorialspoint, so (a) is the logically correct choice.

   **Remember for the exam**
   - RAD phases (James Martin): **Requirements planning, User design, Construction, Cutover**.
   - Advantages: fast delivery, reusable components, early user feedback, fewer defects through early testing.
   - Disadvantages: needs skilled developers, needs committed users, needs a system that can be **modularized**, high tool cost; not good for **high technical risk** projects.
   - Choose RAD when time is short and cost is not a barrier.

   </blockquote>
   </details>

44. **The Incremental Model is a result of combination of elements of which two models?** *[nipu bhai mcq 425]*  
   (a) Build & FIX Model & Waterfall Model  
   (b) Linear Model & RAD Model  
   (c) Linear Model & Prototyping Model  
   (d) Waterfall Model & RAD Model

   answer: c — Linear Model & Prototyping Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Linear Model & Prototyping Model.** Pressman describes the Incremental model as combining elements of the linear sequential (Waterfall) model, applied again and again, with the iterative idea of prototyping.

   The *Incremental model* delivers software in parts called *increments*. The first increment is usually the *core product* - the basic features. Each later increment adds more features.

   - From the **linear sequential model** it takes the ordered phases: each increment goes through analysis, design, coding and testing in sequence.
   - From the **prototyping model** it takes the iterative idea: the customer uses each delivered increment, and their feedback shapes the plan for the next one.

   So it is like running many small waterfalls one after another, each one delivering a usable piece.

   ![Phases of the incremental model: Requirement Analysis, Design and Development, Testing and Implementation, repeated for every increment](images/software-engineering-incremental-model-phases.webp)
   *Figure: Phases repeated in every increment of the Incremental model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Build & Fix & Waterfall** - Build & Fix has no planned phases, so it is not part of the Incremental model.
   - **(b) Linear & RAD** - RAD is itself a high-speed form of incremental development, not one of its parent models.
   - **(d) Waterfall & RAD** - same problem as (b).

   **Remember for the exam**
   - Incremental = **linear sequential (repeated) + iterative philosophy of prototyping**.
   - First increment = **core product**.
   - Useful when staff is limited or an early product must reach the market.
   - Spiral = **prototyping + controlled, systematic linear model + risk analysis**.
   - RAD = a "high-speed" adaptation of the linear sequential model using component-based construction.

   </blockquote>
   </details>

45. **What is the major advantage of using Incremental Model?** *[nipu bhai mcq 425]*  
   (a) Customer can respond to each increment  
   (b) Easier to test and debug  
   (c) It is used when there is a need to get a product to the market early  
   (d) Easier to test and debug & It is used when there is a need to get a product to the market early

   answer: d — Easier to test and debug & It is used when there is a need to get a product to the market early  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Easier to test and debug & It is used when there is a need to get a product to the market early.** Each increment is small, so it is easy to test and debug, and the first increment (the core product) can be released early.

   In the *Incremental model*, the system is built as a series of small working parts. Each new increment adds only a few features. This gives two major advantages:

   - **Easier to test and debug** - when only a small piece of code changes in each increment, a new error is easy to find. The bug is very likely in the part just added.
   - **Early market delivery** - the core product with the most important features can go to customers first, while the rest is still being built. Businesses use this when they must beat competitors to market.

   Why the other options are not the best answer:
   - **(a) Customer can respond to each increment** - true, but it is a general feature of many iterative models (RAD, Prototyping, Spiral), so it is not the distinguishing advantage the question looks for.
   - **(b)** and **(c)** - each is correct but only half of the answer; option (d) includes both.

   **Remember for the exam**

   | Incremental model | Points |
   |---|---|
   | Advantages | Early working software; easier testing and debugging; lower initial cost; easier to manage risk; customer feedback after each increment |
   | Disadvantages | Needs good planning and design up front; total cost can be higher; integrating increments can be hard; needs clear module boundaries |
   | Use when | Requirements are mostly known, early release is needed, new technology is being used |

   </blockquote>
   </details>

46. **The spiral model has two dimensions namely ________ and ________** *[nipu bhai mcq 425]*  
   (a) diagonal, angular  
   (b) radial, perpendicular  
   (c) radial, angular  
   (d) diagonal, perpendicular

   answer: c — radial, angular  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) radial, angular.** In Boehm's spiral diagram, the radial dimension shows the cumulative cost so far, and the angular dimension shows the progress made in the current cycle.

   The *Spiral model* is drawn as a spiral that starts at the centre and moves outward. The diagram has two dimensions:

   - **Radial dimension** (distance from the centre) - shows the **cumulative cost** of the project. The further out the spiral, the more money and effort have been spent.
   - **Angular dimension** (how far around the circle) - shows the **progress** made in completing the current loop. One full turn of 360 degrees equals one phase or cycle.

   The plane is divided into four quadrants, and every loop passes through all four.

   ![Spiral model with four quadrants: objectives determination, identify and resolve risks, develop next version, review and plan for the next phase](images/software-engineering-spiral-model-phases.webp)
   *Figure: The four quadrants of each loop in the Spiral model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) diagonal, angular**, **(b) radial, perpendicular** and **(d) diagonal, perpendicular** - "diagonal" and "perpendicular" are not used to describe the spiral model; only radial (cost) and angular (progress) are.

   **Remember for the exam**
   - Spiral model by **Barry Boehm, 1986**.
   - Four quadrants: **Objectives -> Risk analysis -> Development and test -> Plan next iteration**.
   - Radius = **cost**, angle = **progress**.
   - Number of loops is **not fixed**; it depends on project risk.
   - Spiral is called a **meta-model**.

   </blockquote>
   </details>

47. **How is WINWIN Spiral Model different from Spiral Model?** *[nipu bhai mcq 425]*  
   (a) It defines tasks required to define resources, timelines, and other project related information  
   (b) It defines a set of negotiation activities at the beginning of each pass around the spiral  
   (c) It defines tasks required to assess both technical and management risks  
   (d) It defines tasks required to construct, test, install, and provide user support

   answer: b — It defines a set of negotiation activities at the beginning of each pass around the spiral  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) It defines a set of negotiation activities at the beginning of each pass around the spiral.** The WINWIN spiral adds negotiation between customer and developer at the start of each loop, so that both sides "win".

   In the normal *Spiral model*, each loop starts with setting objectives. The *WINWIN Spiral model*, proposed by Barry Boehm, changes this start. Before each loop, the team:

   - identifies the key *stakeholders* (people with an interest in the system, such as customers, users and managers),
   - finds each stakeholder's *win conditions* (what they need to be satisfied),
   - negotiates until the win conditions are reconciled.

   The customer "wins" by getting a system that meets most of their needs. The developer "wins" by having realistic requirements, a workable budget and a reachable deadline.

   ![WINWIN spiral model with six sectors: identification of stakeholders, identification of win conditions, reconciling and establishing objectives, evaluation, definition of product and process, validation and verification](images/software-engineering-winwin-spiral-model.png)
   *Figure: Stages of the WINWIN Spiral model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a)** defining resources and timelines is the *planning* activity of the normal spiral.
   - **(c)** assessing technical and management risks is the *risk analysis* activity of the normal spiral.
   - **(d)** construct, test, install and support are the *engineering* and *customer evaluation* activities of the normal spiral.

   **Remember for the exam**
   - WINWIN = Spiral + **negotiation** at the start of every pass.
   - Its three **anchor points**: **LCO** (Life Cycle Objectives), **LCA** (Life Cycle Architecture), **IOC** (Initial Operational Capability).
   - Goal: a **win-win** result for customer and developer.

   </blockquote>
   </details>

48. **Identify the disadvantage of Spiral Model.** *[nipu bhai mcq 425]*  
   (a) Doesn't work well for smaller projects  
   (b) High amount of risk analysis  
   (c) Strong approval and documentation control  
   (d) Additional Functionality can be added at a later date

   answer: a — Doesn't work well for smaller projects  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Doesn't work well for smaller projects.** The spiral model is costly and complex because of its repeated risk analysis, so for a small project the extra effort is not worth it.

   The *Spiral model* is designed for large, high-risk projects. Every loop needs planning, a detailed risk analysis (often with prototypes), development and customer review. Risk analysis needs experts and takes time and money. For a small, low-risk project, this overhead can cost more than building the whole product with a simple model. So "doesn't work well for smaller projects" is a real disadvantage.

   Why the other options are wrong (they are advantages):
   - **(b) High amount of risk analysis** - this is the main strength of the spiral model; risks are found and reduced early.
   - **(c) Strong approval and documentation control** - each loop ends with a review and approval, which keeps the project under control.
   - **(d) Additional functionality can be added at a later date** - new features can be added in later loops.

   **Remember for the exam**

   | Spiral model | Points |
   |---|---|
   | Advantages | Strong risk handling; good for large and complex projects; flexible requirements; early customer feedback; documentation control |
   | Disadvantages | Expensive; complex to manage; depends heavily on risk-analysis experts; hard to estimate time; not good for small projects |
   | Use when | High risk, large project, unclear requirements, long-term commitment |

   </blockquote>
   </details>

49. **If you were to create client/server applications, which model would you go for?** *[nipu bhai mcq 425]*  
   (a) WINWIN Spiral Model  
   (b) Spiral Model  
   (c) Concurrent Model  
   (d) Incremental Model

   answer: c — Concurrent Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Concurrent Model.** For client/server applications, the concurrent development model defines activities in two dimensions - a system dimension and a component dimension - that can run at the same time.

   The *Concurrent development model* (also called *concurrent engineering*) treats every software activity (analysis, design, coding and so on) as being in a *state*, such as "none", "under development", "awaiting changes", "under review" or "done". Different activities can be in different states at the same moment. An *event* (for example, "customer asks for a change") moves an activity from one state to another.

   A client/server system has many separate parts: the server, the clients, the database and the network. These parts can be designed and built at the same time. The concurrent model fits this well:

   - **System dimension** - covers design, assembly and use of the whole system.
   - **Component dimension** - covers design and realization of each individual component.

   Because both dimensions progress in parallel, the client and server parts can be developed together.

   Why the other options are wrong:
   - **(a) WINWIN Spiral** - focuses on negotiation between stakeholders, not on parallel component work.
   - **(b) Spiral** - focuses on risk analysis in sequential loops.
   - **(d) Incremental** - delivers features in a series of increments, not as parallel system/component activities.

   **Remember for the exam**
   - Concurrent model = activities exist **at the same time in different states**; transitions are triggered by **events**.
   - Best known use: **client/server applications**.
   - Two dimensions: **system** and **component**.
   - It is shown as a **state diagram** for each activity.

   </blockquote>
   </details>

50. **Selection of a model is based on** *[nipu bhai mcq 426]*  
   (a) Requirements  
   (b) Development team & Users  
   (c) Project type and associated risk  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** The choice of an SDLC model depends on the requirements, the development team, the users, and the project type with its associated risk.

   There is no single "best" model. Textbooks (for example K.K. Aggarwal) give a selection table based on four groups of parameters:

   - **Requirements** - are they clear, stable and known early, or are they likely to change?
   - **Development team** - how experienced is the team with similar projects, the domain and the tools?
   - **User involvement** - how much can users take part, and how experienced are they?
   - **Project type and associated risk** - is the project new, large, complex, with a tight schedule or high risk?

   The team answers questions in each group and picks the model that matches best.

   Why the single options are not enough:
   - (a), (b) and (c) are each one valid group, but the decision uses all of them together.

   **Remember for the exam** - quick picks from the selection table:

   | Situation | Good model |
   |---|---|
   | Requirements clear and stable | Waterfall |
   | Requirements unclear | Prototyping, Spiral |
   | High risk, large project | Spiral |
   | Very short time, cost not an issue | RAD |
   | Early market release needed | Incremental |
   | Team has less experience | Spiral, Prototyping |
   | Users must be involved in all phases | RAD, Prototyping |

   </blockquote>
   </details>

51. **Which two models doesn't allow defining requirements early in the cycle?** *[nipu bhai mcq 426]*  
   (a) Waterfall & RAD  
   (b) Prototyping & Spiral  
   (c) Prototyping & RAD  
   (d) Waterfall & Spiral

   answer: b — Prototyping & Spiral  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Prototyping & Spiral.** Both models are chosen exactly when the requirements are not clear at the start; they discover the requirements gradually through prototypes and repeated loops.

   - **Prototyping model** - when the customer cannot clearly say what they want, the team builds a quick working sample (a *prototype*). The customer tries it, gives feedback, and the requirements become clear step by step. So the full requirements are not fixed early.
   - **Spiral model** - each loop starts with determining objectives and talking to the customer. Requirements are refined loop by loop, together with risk analysis. Again, the full set of requirements is not fixed at the beginning.

   Why the other options are wrong:
   - **(a) Waterfall & RAD**, **(c) Prototyping & RAD**, **(d) Waterfall & Spiral** - Waterfall needs all requirements fixed and documented at the very start. RAD also needs requirements to be fairly clear and well understood early so that the system can be split into modules. Each of these pairs contains at least one model that *does* define requirements early.

   **Remember for the exam**

   | Model | Requirements must be defined early? |
   |---|---|
   | Waterfall | Yes |
   | V-Model | Yes |
   | Incremental | Mostly yes (core requirements) |
   | RAD | Yes, fairly clear |
   | Prototyping | **No** |
   | Spiral | **No** |
   | Agile | No - evolve over time |

   </blockquote>
   </details>

52. **Which of the following life cycle model can be chosen if the development team has less experience on similar projects?** *[nipu bhai mcq 426]*  
   (a) Spiral  
   (b) Waterfall  
   (c) RAD  
   (d) Iterative Enhancement Model

   answer: a — Spiral  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Spiral.** In the standard SDLC model-selection table, the Spiral model is marked "suitable" when the development team has less experience on similar projects, while the Iterative Enhancement model is marked "not suitable".

   When a team has not built a similar system before, it faces many unknown risks: wrong effort estimates, unknown technology, misunderstood requirements. The *Spiral model* is built around *risk analysis* - in every loop the team first identifies what could go wrong and reduces that risk (often by building a small prototype) before developing. This protects an inexperienced team from big, late surprises and lets it learn loop by loop.

   Why the other options are wrong:
   - **(b) Waterfall** - expects the team to know the requirements and the work well from the start; errors appear only late.
   - **(c) RAD** - needs a highly skilled and experienced team using powerful tools.
   - **(d) Iterative Enhancement Model** - the selection table marks it "not suitable" for a team with less experience on similar projects; it has no built-in risk analysis.

   **Remember for the exam** - "less experience on similar projects" row of the selection table:

   | Model | Suitable? |
   |---|---|
   | Waterfall | No |
   | V-Model | No |
   | Iterative / Incremental | No |
   | Prototyping (evolutionary) | Yes |
   | Spiral | **Yes** |
   | RAD | No - needs a highly skilled team |

   - Spiral = best for **high risk** and **inexperienced teams**.
   - RAD = needs **highly skilled** teams.

   </blockquote>
   </details>

53. **If you were a lead developer of a software company and you are asked to submit a project/product within a stipulated time-frame with no cost barriers, which model would you select?** *[nipu bhai mcq 426]*  
   (a) Waterfall  
   (b) Spiral  
   (c) RAD  
   (d) Incremental

   answer: c — RAD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) RAD.** When the deadline is tight but money is not a problem, RAD is the best choice, because it delivers fast using skilled parallel teams, automated tools and reusable components - all of which cost a lot.

   *RAD (Rapid Application Development)* aims to deliver a working system in a very short time, often 60-90 days. It does this by:

   - splitting the system into modules and giving each module to a separate team working in parallel,
   - using reusable components and automatic code-generation tools,
   - keeping users involved so that feedback is fast.

   All this needs expensive tools and highly skilled (highly paid) developers. That is why RAD is normally avoided for cheap projects. In this question, cost is not a barrier and time is fixed - exactly the situation RAD is made for.

   Why the other options are wrong:
   - **(a) Waterfall** - slow and sequential; working software appears only at the end.
   - **(b) Spiral** - many loops with risk analysis take time; it aims at risk control, not speed.
   - **(d) Incremental** - can release a core product early, but the whole product still takes several increments; it is not mainly about the fastest total delivery.

   **Remember for the exam**
   - RAD = **short time + high cost + skilled team + modular system + committed users**.
   - RAD phases: Requirements planning, User design, Construction, Cutover.
   - Do **not** use RAD when: the system cannot be modularized, technical risk is high, or the budget is low.

   </blockquote>
   </details>

54. **Which two of the following models will not be able to give the desired outcome if user's participation is not involved?** *[nipu bhai mcq 426]*  
   (a) Waterfall & Spiral  
   (b) RAD & Spiral  
   (c) RAD & Waterfall  
   (d) RAD & Prototyping

   answer: d — RAD & Prototyping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) RAD & Prototyping.** Both models depend on users trying prototypes and giving feedback all the time; without active user participation they cannot produce the desired system.

   - **RAD model** - users take part in every phase: they help plan requirements, test prototypes in the user-design phase, check the construction and accept the system at cutover. RAD's speed comes from this fast feedback. If users are not committed, the RAD project fails.
   - **Prototyping model** - a prototype is built only so that the user can see it and say what is right or wrong. Every new prototype needs the user again. With no user, there is nobody to guide the next version.

   Why the other options are wrong:
   - **(a) Waterfall & Spiral** - Waterfall needs the user mainly at the start (requirements) and the end (acceptance); Spiral involves the customer at reviews, but its core driver is risk analysis.
   - **(b) RAD & Spiral** - Spiral can still progress through its risk-driven loops with limited user input.
   - **(c) RAD & Waterfall** - Waterfall does not need continuous user participation.

   **Remember for the exam**

   | Model | User involvement |
   |---|---|
   | Waterfall | Beginning (requirements) and end (acceptance) only |
   | V-Model | Beginning and acceptance testing |
   | Incremental | After each increment |
   | Spiral | At review of each loop |
   | Prototyping | **Every prototype** |
   | RAD | **All phases** |
   | Agile | Daily / every sprint |

   </blockquote>
   </details>

55. **Arrange the following activities for making a software product using 4GT.** *[nipu bhai mcq 426]*  
   i. Design strategy
   ii. Transformation into product
   iii. Implementation
   iv. Requirement gathering

   (a) 1, 4, 3, 2  
   (b) 4, 3, 1, 2  
   (c) 4, 1, 3, 2  
   (d) 1, 3, 4, 2

   answer: c — 4, 1, 3, 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4, 1, 3, 2.** The 4GT process runs: requirement gathering -> design strategy -> implementation (using a 4GL) -> transformation into product.

   *4GT (Fourth Generation Techniques)* lets the developer describe the software at a high level and have tools generate the code. Pressman describes its steps in this order:

   - **Step 1: Requirement gathering (iv)** - like every model, 4GT starts by finding out what the customer needs. The customer's description is turned into a specification a 4GT tool can use.
   - **Step 2: Design strategy (i)** - for small programs one may jump straight to implementation, but for larger systems a design strategy is still needed so the result has good structure and performance.
   - **Step 3: Implementation (iii)** - the developer uses a *fourth-generation language* (4GL, such as SQL or a report generator) to describe the desired results; the tool generates the code.
   - **Step 4: Transformation into product (ii)** - the generated code is tested, documented and turned into a finished, maintainable product.

   So the order is iv, i, iii, ii = **4, 1, 3, 2**.

   Why the other options are wrong:
   - **(a) 1, 4, 3, 2** and **(d) 1, 3, 4, 2** - start with design before requirements, which is impossible; you cannot design without knowing the requirements.
   - **(b) 4, 3, 1, 2** - puts implementation before design.

   **Remember for the exam**
   - 4GT order: **Requirements -> Design strategy -> Implementation using 4GL -> Product (testing + documentation)**.
   - 4GT uses **software tools** for automatic code generation.
   - Its drawback relates to the **coding phase**: generated code may be inefficient and more expertise is needed in analysis, design and testing.

   </blockquote>
   </details>

56. **The 4GT Model is a package of ________** *[nipu bhai mcq 426]*  
   (a) CASE Tools  
   (b) Software tools  
   (c) Software Programs  
   (d) None of the mentioned

   answer: b — Software tools  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Software tools.** The 4GT model includes a broad range of software tools that let the engineer state the software's features at a high level, and the tools then generate the source code automatically.

   *4GT* means *Fourth Generation Techniques*. It is built on *fourth-generation languages (4GLs)*, which are closer to human language than C or Java. With a 4GL the developer says *what* they want, not *how* to do it. For example, an SQL query says "give me all students with GPA above 3.5", and the database decides how to find them.

   A 4GT environment usually includes tools for:

   - database query (non-procedural languages like SQL),
   - report generation,
   - data manipulation,
   - screen and form design,
   - automatic code generation,
   - spreadsheet and graphics capability.

   Why the other options are wrong:
   - **(a) CASE Tools** - CASE (Computer-Aided Software Engineering) tools help with analysis, design, diagrams and testing in any process model. They are not what defines 4GT.
   - **(c) Software Programs** - too vague; 4GT is described as a package of *tools*, not just programs.
   - **(d) None of the mentioned** - wrong, because (b) is correct.

   **Remember for the exam**
   - 4GT = package of **software tools** + **4GL** -> automatic source code.
   - Generations of languages: 1GL = machine code, 2GL = assembly, 3GL = C/Java/Pascal, **4GL = SQL, report generators**, 5GL = Prolog / AI-based languages.
   - Best for small and medium **business / database applications**.

   </blockquote>
   </details>

57. **Agile Software Development is based on** *[nipu bhai mcq 427]*  
   (a) Incremental Development  
   (b) Iterative Development  
   (c) Linear Development  
   (d) Both Incremental and Iterative Development

   answer: d — Both Incremental and Iterative Development  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both Incremental and Iterative Development.** Agile delivers the software in small increments, and in every short iteration it reviews and improves the product using customer feedback.

   - **Incremental** means the product grows piece by piece. The customer chooses which features go into each increment, and the most valuable ones come first. Each increment is a working, usable part of the product.
   - **Iterative** means the work happens in repeated short cycles. After each cycle the team and customer look at the result and improve it in the next cycle.

   Agile combines both. For example, in Scrum each *sprint* (an iteration of 1-4 weeks) produces a potentially shippable increment. The team then holds a review and a retrospective to improve the next sprint. The first Agile principle says the highest priority is to satisfy the customer through **early and continuous delivery** of valuable software - this is exactly iterative + incremental.

   Why the other options are wrong:
   - **(a) Incremental Development** - true but incomplete; it misses the repeated refinement.
   - **(b) Iterative Development** - true but incomplete; it misses delivering in pieces.
   - **(c) Linear Development** - linear means one phase after another with no going back (Waterfall). Agile is not linear.

   **Remember for the exam**
   - Agile = **iterative + incremental**, short time boxes, working software every few weeks.
   - Scrum terms: **sprint**, **product backlog**, **sprint backlog**, **daily scrum**, **sprint review**, **retrospective**.
   - Scrum roles: **Product Owner, Scrum Master, Development Team**.
   - XP practices: **pair programming, test-driven development, continuous integration, refactoring**.

   </blockquote>
   </details>

58. **How is plan driven development different from agile development ?** *[nipu bhai mcq 427]*  
   (a) Outputs are decided through a process of negotiation during the software development process  
   (b) Specification, design, implementation and testing are interleaved  
   (c) Iteration occurs within activities  
   (d) All of the mentioned

   answer: c — Iteration occurs within activities  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Iteration occurs within activities.** In plan-driven development, iteration stays inside each separate activity and formal documents pass from one stage to the next; in agile development, iteration happens across all activities together.

   Ian Sommerville's textbook compares the two approaches:

   - **Plan-driven development** - the process is divided into separate stages (requirements, design, implementation, testing). The outputs of each stage are planned in advance. Iteration (repeating work to improve it) happens *within* an activity, for example the requirements are revised several times inside the requirements stage. Then a formal document is handed to the next stage.
   - **Agile development** - specification, design, implementation and testing are *interleaved* (mixed together and done in small rounds). The outputs are not fixed in advance; they are decided through negotiation with the customer as development goes on.

   So "iteration occurs within activities" is the feature that belongs to plan-driven development and makes it different from agile.

   Why the other options are wrong:
   - **(a) Outputs are decided through negotiation during development** - this describes **agile**, not plan-driven.
   - **(b) Specification, design, implementation and testing are interleaved** - also an **agile** feature.
   - **(d) All of the mentioned** - wrong, because (a) and (b) describe agile.

   **Remember for the exam**

   | Point | Plan-driven | Agile |
   |---|---|---|
   | Planning | All planned up front | Incremental, adapted often |
   | Iteration | Within activities | Across activities |
   | Communication between stages | Formal documents | Informal, face-to-face |
   | Change | Hard and costly | Welcomed |
   | Example | Waterfall, V-Model | Scrum, XP |

   </blockquote>
   </details>

59. **Which of the following does not apply to agility to a software process?** *[nipu bhai mcq 427]*  
   (a) Uses incremental product delivery strategy  
   (b) Only essential work products are produced  
   (c) Eliminate the use of project planning and testing  
   (d) All of the mentioned

   answer: c — Eliminate the use of project planning and testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Eliminate the use of project planning and testing.** Agile never removes planning or testing; it does them in small, frequent amounts throughout the project.

   *Agility* means the ability to respond quickly to change. An agile process achieves this by:

   - delivering the product **incrementally** in short cycles,
   - producing **only essential work products** (documents and models that really add value), so less time is wasted on paperwork,
   - keeping the customer involved and welcoming change.

   But agile does **not** throw away planning and testing. Planning happens at every iteration (for example, *sprint planning* in Scrum and the *planning game* in XP). Testing is even stronger in agile: practices like *test-driven development (TDD)* write the tests before the code, and *continuous integration* runs tests many times a day.

   Why the other options are not the answer:
   - **(a) Uses incremental product delivery strategy** - this is a key feature of agility, so it does apply.
   - **(b) Only essential work products are produced** - agile keeps documentation lean, so this also applies.
   - **(d) All of the mentioned** - wrong, because (a) and (b) do apply to agility.

   **Remember for the exam**
   - Agile values **working software over comprehensive documentation** - less documentation, not zero.
   - Agile still plans: **release planning, iteration/sprint planning**.
   - Agile tests constantly: **TDD, unit tests, acceptance tests, continuous integration**.
   - Agility = **rapid, incremental delivery + customer collaboration + responding to change**.

   </blockquote>
   </details>

60. **Which SDLC model is built around risk analysis in every cycle?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Spiral model  
   (b) Waterfall model  
   (c) Big bang model  
   (d) Code-and-fix model

   answer: a — Spiral model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Spiral model.** The spiral model is risk-driven: every loop has a dedicated risk-analysis quadrant where risks are identified and reduced before development continues.

   The *Spiral model*, proposed by Barry Boehm in 1986, organises a project as a series of loops. Each loop goes through four quadrants:

   - **Determine objectives** and alternative solutions.
   - **Identify and resolve risks** - list what could go wrong (cost, schedule, technology, performance), then reduce those risks, often by building a prototype.
   - **Develop and test** the next version of the product.
   - **Review and plan** the next loop with the customer.

   Because risk analysis is repeated in every cycle, the spiral model is the standard answer for "risk-driven" SDLC questions.

   Why the other options are wrong:
   - **(b) Waterfall model** - a linear sequence of phases with no repeated cycles and no formal risk analysis.
   - **(c) Big bang model** - no planning at all; all money and effort go straight into coding, hoping something works. It is the opposite of risk control.
   - **(d) Code-and-fix model** - write code and fix it repeatedly; no planning or risk analysis.

   **Remember for the exam**

   | Model | One-line identity |
   |---|---|
   | Spiral | Risk-driven; risk analysis in every loop |
   | Waterfall | Linear sequential; phases cannot overlap |
   | V-Model | Verification and validation; testing matched to each phase |
   | Prototyping | Build a sample to clear unclear requirements |
   | RAD | Very fast delivery (60-90 days) with skilled parallel teams |
   | Big bang | No planning, all effort on coding |
   | Code-and-fix | Build, then fix until it works |

   </blockquote>
   </details>

61. **In the Waterfall model, which phase comes immediately after requirement analysis?** *[nipu bhai mcq clouditorg exam]*  
   (a) Maintenance  
   (b) Design  
   (c) Testing  
   (d) Coding

   answer: b — Design  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Design.** In the Waterfall model, the phase that comes right after requirement analysis is design.

   The **Waterfall model** is the oldest and simplest SDLC (Software Development Life Cycle) model. Work flows down in one direction, like water falling down steps. Each phase must finish completely before the next one starts, and its output is the input of the next phase.

   - **Requirement analysis** collects what the customer wants and writes it in an **SRS** (Software Requirements Specification) document.
   - **Design** turns that SRS into a plan for the system: the architecture, the modules, the database and the interfaces.
   - Only after the design is ready do programmers start **coding**.

   ![Waterfall model phases shown as falling steps: Requirements, Design, Development, Testing, Deployment, Maintenance](images/software-engineering-waterfall-model-phases.webp)
   *Figure: Phases of the Waterfall model. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Maintenance is the last phase, after the software is delivered.
   - (c) Testing comes after coding, because you can only test code that exists.
   - (d) Coding needs a design first, so it comes after design.

   **Remember for the exam**
   - Order: Requirements → Design → Coding (Implementation) → Testing → Deployment → Maintenance.
   - Waterfall is also called the **linear sequential** or **classical life cycle** model.
   - It suits projects whose requirements are clear and fixed from the start.
   - Main weakness: going back to an earlier phase is hard and costly, and the customer sees working software only at the end.
   - Maintenance usually takes the largest share of the total life-cycle cost.

   </blockquote>
   </details>

62. **The first step of the implementation phase is** *[nipu bhai mcq 755]*  
   (a) select the computer  
   (b) announce the implementation project  
   (c) implementation planning  
   (d) prepare physical facilities

   answer: c — implementation planning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) implementation planning.** The implementation phase starts by making a plan for how the new system will be put into use.

   The **implementation phase** is the stage of system development where the designed system becomes a working system for the users. It has many tasks: buying or selecting hardware, preparing the site, installing software, testing, training users and converting from the old system. These tasks must be scheduled and assigned to people. So the first job is **implementation planning** — deciding what will be done, in what order, by whom, with what budget and by what date. Every other activity follows this plan.

   **Why the other options are wrong**
   - (a) Selecting the computer is one task *inside* the plan, so it comes after planning.
   - (b) Announcing the implementation project to staff happens once the plan is ready.
   - (d) Preparing physical facilities (room, power, cabling) is also a scheduled task within the plan.

   **Remember for the exam**
   - Typical order: implementation planning → announce the project → select/acquire hardware and software → prepare facilities → install → test → train users → convert → evaluate.
   - Main implementation activities: **acquisition, testing, documentation, training, installation and conversion**.
   - Conversion strategies: **direct (plunge), parallel, phased, pilot**.
   - After implementation comes **post-implementation review** and then maintenance.

   </blockquote>
   </details>

63. **Includes acquisition testing, training and conversion to a new system** *[nipu bhai mcq 755]*  
   (a) computer industry  
   (b) implementation process  
   (c) Hardware  
   (d) software

   answer: b — implementation process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) implementation process.** Acquisition, testing, training and conversion to a new system are the activities that make up the implementation process.

   After a new information system is designed, it still has to be made ready for real use. This stage is called **implementation**. In standard MIS textbooks it is described as the set of activities that turns a newly designed system into an operational system for end users:
   - **Acquisition** – buying or getting the hardware, software and services.
   - **Testing** – checking that the system works correctly.
   - **Documentation** – writing manuals and guides.
   - **Training** – teaching users how to use the system.
   - **Conversion** – moving from the old system to the new one.

   The question lists exactly these activities, so the answer is the implementation process.

   **Why the other options are wrong**
   - (a) The computer industry is a group of businesses, not a set of project activities.
   - (c) Hardware is only one thing that is *acquired*; it does not include training or conversion. The book's key of "Hardware" is a mistake.
   - (d) Software is also only one item that is acquired and tested.

   **Remember for the exam**

   | Conversion method | Meaning |
   |---|---|
   | Direct (plunge) | Old system stops, new one starts at once — cheapest, riskiest |
   | Parallel | Old and new run together for a while — safest, costliest |
   | Phased | New system is introduced in stages |
   | Pilot | New system is tried at one site first |

   </blockquote>
   </details>

64. **Modifying an operational system by adding Internet Web site access would be an example of** *[nipu bhai mcq 755]*  
   (a) Documentation  
   (b) systems maintenance  
   (c) system developments  
   (d) none of these

   answer: b — systems maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) systems maintenance.** Changing a system that is already running — here, adding Internet website access — is systems maintenance.

   **Systems maintenance** means monitoring, evaluating and modifying an **operational** system (one that is already in use) to fix errors or to add improvements. The key word in the question is "operational system". The system already exists and users already work with it. Adding website access is a change to that existing system, so it falls under maintenance, not new development.

   In software engineering terms, this kind of change is **adaptive** or **perfective** maintenance, because it adds a new capability or fits the system to a new environment (the Internet).

   **Why the other options are wrong**
   - (a) Documentation means writing manuals and records; it does not change how the system works.
   - (c) System development means building a new system from the start, which is not the case here.
   - (d) Since (b) is correct, "none of these" is wrong.

   **Remember for the exam**

   | Maintenance type | Purpose | Example |
   |---|---|---|
   | Corrective | Fix bugs found after delivery | Fixing a wrong bill amount |
   | Adaptive | Fit the software to a changed environment | New OS, new hardware, Internet access |
   | Perfective | Add features or improve performance | New report, faster search |
   | Preventive | Make future problems less likely | Restructuring code, updating documentation |

   - Maintenance is usually the **costliest** phase of the life cycle.
   - Perfective maintenance takes the largest share of maintenance effort.

   </blockquote>
   </details>

65. **A business can prosper in rapidly changing markets while offering its customers individualized solutions to their needs through** *[nipu bhai mcq 755]*  
   (a) strategic business use of internet technologies  
   (b) virtual company  
   (c) agile competitor  
   (d) total quality mangement

   answer: c — agile competitor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) agile competitor.** An agile competitor is a business that prospers in fast-changing markets while still giving each customer an individual solution.

   In business IT textbooks (for example O'Brien's *Management Information Systems*), **agility** is the ability of a company to do well in markets that change quickly and keep splitting into smaller customer groups. Such markets want high-quality products that are configured for each customer. A company that can do this is called an **agile competitor**. It changes its products and processes quickly and treats every customer as an individual, often using Internet technologies to do it.

   **Why the other options are wrong**
   - (a) Strategic business use of Internet technologies is a *tool* that helps a company become agile, but it is not the name for such a company.
   - (b) A virtual company is a group of partner firms linked by IT to grab a business opportunity. It is about partnering, not about individualized customer solutions.
   - (d) Total Quality Management (TQM) focuses on continuously improving quality to meet customer needs; it does not describe prospering in rapidly changing markets.

   **Remember for the exam**
   - Four strategies of an agile company: **enrich customers** with individualized solutions, **cooperate** with customers, suppliers and even competitors, **organize** to master change and uncertainty, and **leverage** the impact of people and information.
   - **Virtual company** = an organization that uses IT to link people, assets and ideas across partner firms.
   - **Knowledge-creating company** = one that keeps creating new business knowledge and spreading it inside the firm.

   </blockquote>
   </details>

## Software Engineering Fundamentals (57)

1. **Software is** *[nipu bhai mcq 395]*  
   (a) Superset of programs  
   (b) Subset of programs  
   (c) Set of programs  
   (d) None of the above

   answer: a — Superset of programs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Superset of programs.** Software contains programs and more, so software is a superset of programs.

   A **program** is a set of instructions written in a programming language that a computer can run. **Software** is a bigger idea. In software engineering, software means:

   **Software = Programs + Documentation + Operating procedures**

   So software includes the programs, but it also includes documents such as the requirement specification, design documents and test reports, and operating procedures such as user manuals and installation guides. A **superset** is a set that contains another set fully. Since every program is part of software, but software has extra parts, software is a superset of programs.

   **Why the other options are wrong**
   - (b) "Subset of programs" says software is smaller than programs, which is the reverse of the truth.
   - (c) "Set of programs" leaves out documentation and operating procedures; it describes only one part of software.
   - (d) Since (a) is correct, "none of the above" is wrong.

   **Remember for the exam**
   - Program ⊂ Software — a program is a **subset** of software; software is a **superset** of programs.
   - Software = programs + documentation + operating procedures.
   - Operating procedures = **user manuals** + **operational manuals**.
   - A program is usually made and used by one person; a software product is built by a team for many users.

   </blockquote>
   </details>

2. **Which is NOT the part of operating procedure manuals?** *[nipu bhai mcq 395]*  
   (a) User manuals  
   (b) Operational manuals  
   (c) Documentation manuals  
   (d) Installation manuals

   answer: c — Documentation manuals  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Documentation manuals.** Documentation manuals are a separate part of software, not a part of the operating procedure manuals.

   In the classic textbook view (Aggarwal & Singh), software has three parts: **programs**, **documentation** and **operating procedures**. Operating procedures are the instructions that tell people how to set up and use the system. They are grouped into two kinds of manual:
   - **User manuals** – for end users: system overview, beginner's guide or tutorial, and reference guide.
   - **Operational manuals** – for the people who run the system: **installation guide** and system administration guide.

   **Documentation manuals** are the development documents, such as the requirement specification, design documents, source code listings and test data. They belong to the "documentation" part of software, so they are not operating procedure manuals.

   **Why the other options are wrong**
   - (a) User manuals are one of the two main operating procedure manuals.
   - (b) Operational manuals are the other main operating procedure manual.
   - (d) Installation manuals (installation guides) are part of the operational manuals, so they are operating procedures too.

   **Remember for the exam**

   | Part of software | What it contains |
   |---|---|
   | Programs | Source code and executable code |
   | Documentation | Analysis/specification, design, implementation (code listings), testing documents |
   | Operating procedures | User manuals and operational manuals |

   </blockquote>
   </details>

3. **Which is NOT a software characteristic?** *[nipu bhai mcq 395]*  
   (a) Software does not wear out  
   (b) Software is flexible  
   (c) Software is not manufactured  
   (d) Software is always correct

   answer: d — Software is always correct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Software is always correct.** Real software often contains bugs, so being "always correct" is not a characteristic of software.

   A **software characteristic** is a property that makes software different from physical products like hardware. The well-known ones (from Pressman and GeeksforGeeks) are:
   - **Software does not wear out.** Hardware parts get old and fail because of dust, heat and use. Software does not physically wear, but it can **deteriorate** because every change may add new errors.
   - **Software is developed or engineered, not manufactured.** Its cost is mainly in design and coding, not in a factory process. Making a copy costs almost nothing.
   - **Software is flexible.** It is easy to change compared with hardware, which is why requirements keep changing.

   Software is written by people, so it can have **bugs** (errors that make it behave wrongly). No large program is guaranteed to be error-free. That is why testing and maintenance exist.

   **Why the other options are wrong**
   - (a) "Does not wear out" is a true characteristic.
   - (b) "Is flexible" is a true characteristic.
   - (c) "Is not manufactured" (it is engineered) is a true characteristic.

   **Remember for the exam**
   - Hardware failure curve = **bathtub curve** (high early failures, low middle, wear-out at the end).
   - Software failure curve = **idealized curve** that drops and stays flat; the actual curve has spikes after each change.
   - Most software is still **custom-built**, though reuse of components is growing.
   - Quality attributes of good software: functionality, reliability, efficiency, usability, maintainability, portability.

   </blockquote>
   </details>

4. **Product is** *[nipu bhai mcq 395]*  
   (a) Deliverables  
   (b) User expectations  
   (c) Organization's effort in development  
   (d) None of the above

   answer: a — Deliverables  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Deliverables.** In software engineering, the product means the deliverables — what is finally handed over to the customer.

   A **deliverable** is any output of a project that is given to the customer or user. For a software project, the deliverables are the working programs plus the documents that go with them, such as the requirement specification, design documents, user manuals and test reports. All of these together are called the **product**.

   The product is different from the **process**. The process is the way we work to build the product: the steps, methods and activities. Good textbooks put it this way: the product is *what* is delivered, and the process is *how* it is built.

   **Why the other options are wrong**
   - (b) User expectations are the needs and wishes of the users. The product should meet them, but the expectations themselves are not the product.
   - (c) The organization's effort in development is the work done during the process, not the result.
   - (d) Since (a) is correct, "none of the above" is wrong.

   **Remember for the exam**
   - Product = **what** is delivered; Process = **how** it is built.
   - A good process is needed to produce a good quality product, and the process should be **efficient**.
   - The 4 Ps of project management: **People, Product, Process, Project**.
   - **Milestones** mark the end of an activity and show the project status; deliverables are what the customer receives.

   </blockquote>
   </details>

5. **To produce a good quality product, process should be** *[nipu bhai mcq 396]*  
   (a) Complex  
   (b) Efficient  
   (c) Rigorous  
   (d) None of the above

   answer: b — Efficient  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Efficient.** To produce a good quality product, the development process should be efficient.

   A software **process** is the set of activities, methods and practices used to build software. The quality of the final product depends strongly on the quality of the process used to make it. An **efficient** process uses time, money and people well. It avoids waste, catches errors early and still delivers what the customer needs. This is the answer given in the standard textbook (Aggarwal & Singh) for this question.

   **Why the other options are wrong**
   - (a) A complex process is harder to follow, causes confusion and raises cost. Complexity does not improve quality.
   - (c) A rigorous (very strict and heavy) process can help in safety-critical work, but rigour alone can make a process slow and expensive. The textbook answer is efficiency, not rigour.
   - (d) Since (b) is correct, "none of the above" is wrong.

   **Remember for the exam**
   - Product = what is delivered (deliverables); Process = the way the product is produced.
   - Process quality is measured and improved with models such as **CMM/CMMI** (5 levels: Initial, Repeatable/Managed, Defined, Quantitatively Managed, Optimizing) and **ISO 9001**.
   - Software engineering aims at a **quality software product** that is **reliable and cost-effective**, delivered on time and within budget.

   </blockquote>
   </details>

6. **An independently deliverable piece of functionality providing access to its services through interface is called** *[nipu bhai mcq 396]*  
   (a) Software measurement  
   (b) Software composition  
   (c) Software measure  
   (d) Software component

   answer: d — Software component  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Software component.** A software component is an independently deliverable piece of functionality that gives access to its services through an interface.

   A **software component** is a self-contained, reusable unit of software. Other parts of the system do not see how it works inside. They only use it through its **interface** — the list of operations (methods or functions) the component offers. Because of this, a component can be built, tested, delivered and replaced on its own. This is the definition used in **component-based software engineering (CBSE)**, where systems are built by putting ready-made components together.

   Examples: a payment gateway module, a logging library, a JavaBean or a .NET assembly.

   **Why the other options are wrong**
   - (a) Software measurement is the process of measuring software attributes such as size or complexity.
   - (b) Software composition is the act of joining components together to build a system; it is not the piece itself.
   - (c) A software measure is a numeric value for an attribute, such as lines of code (LOC).

   **Remember for the exam**
   - Key properties of a component: **independent**, **reusable**, **deployable on its own**, **used only through its interface**.
   - CBSE = building software by **assembling** existing components, which cuts cost and time.
   - Component standards/models: **CORBA**, **COM/DCOM**, **JavaBeans/EJB**, **.NET**.
   - Interface types: **provides** interface (services it offers) and **requires** interface (services it needs).

   </blockquote>
   </details>

7. **Infrastructure software are covered under** *[nipu bhai mcq 396]*  
   (a) Generic products  
   (b) Customized products  
   (c) Generic and Customized products  
   (d) None of the above

   answer: a — Generic products  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Generic products.** Infrastructure software such as operating systems, compilers and database systems is built for the open market, so it is a generic product.

   Software products are divided into two types:
   - **Generic products** – stand-alone software made by a company and sold to **any** customer who wants it. The developer decides the features. Examples: Windows, Linux, Oracle Database, MS Word, compilers.
   - **Customized (bespoke) products** – software ordered by **one particular** customer for its own needs. The customer decides the features. Examples: a bank's own core banking system, an air traffic control system.

   **Infrastructure software** is the base software that supports other software and the computer itself: operating systems, database management systems, networking software, web servers and compilers. These are made once and sold to a very large number of users. So they fall under generic products. Standard MCQ banks give this same answer.

   **Why the other options are wrong**
   - (b) Customized products are built for a single client, but infrastructure software is made for the general market.
   - (c) "Generic and customized" mixes both; infrastructure software is not normally ordered per customer.
   - (d) Since (a) is correct, "none of the above" is wrong.

   **Remember for the exam**

   | | Generic product | Customized product |
   |---|---|---|
   | Made for | Open market | One specific customer |
   | Who controls the specification | Developer | Customer |
   | Example | OS, DBMS, word processor | Payroll system for one company |

   </blockquote>
   </details>

8. **Management of software development is dependent on** *[nipu bhai mcq 396]*  
   (a) People  
   (b) Product  
   (c) Process  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Managing software development depends on people, product and process — and on the project too.

   Software project management focuses on the **4 Ps**, also called the **management spectrum**:
   - **People** – the team members, managers, customers and users who do or affect the work.
   - **Product** – the software to be built: its scope, goals and requirements.
   - **Process** – the framework of activities and methods used to build the product.
   - **Project** – the planned and controlled work (schedule, cost, risks) that turns the process into a finished product.

   A manager cannot ignore any of them. A good team without clear product scope will build the wrong thing. A clear scope without a good process leads to poor quality. So management depends on all of them.

   ![Circle diagram of the 4 Ps of software project planning: People, Product, Process and Project](images/software-engineering-4ps-management-spectrum.png)
   *Figure: The 4 Ps of software project planning. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a), (b), (c) Each one is only one part of the management spectrum. Picking just one leaves out the others.

   **Remember for the exam**
   - The 4 Ps: **People, Product, Process, Project**.
   - **People** is the most important (most crucial) P.
   - The SEI made the **People-CMM** to improve people management.
   - Product scope is the first thing a manager must fix before planning.

   </blockquote>
   </details>

9. **During software development, which factor is most crucial?** *[nipu bhai mcq 396]*  
   (a) People  
   (b) Product  
   (c) Process  
   (d) Project

   answer: a — People  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) People.** Among the 4 Ps of software project management, people are the most crucial factor.

   The 4 Ps are **People, Product, Process and Project**. Pressman and GeeksforGeeks both say that **people** are the most important of the four. Software is made by human brains, not by machines. Skilled, motivated people who communicate well can succeed even with an average process. A weak team will struggle even with the best process and tools. Studies of failed projects often find people problems — poor communication, low skill, bad team structure — as the main cause.

   The importance of people is so well known that the Software Engineering Institute (SEI) created a special model, the **People Capability Maturity Model (People-CMM)**, to improve how organizations attract, develop and keep talent.

   **Why the other options are wrong**
   - (b) The product (scope and requirements) matters, but it is defined and built by people.
   - (c) The process gives the framework, but people choose it and carry it out.
   - (d) The project (plans, schedules) is managed by people; it is not the most crucial factor.

   **Remember for the exam**
   - Most important P = **People**.
   - People involved: senior managers, project (technical) managers, practitioners, customers and end users.
   - Team structures: **democratic decentralized**, **controlled decentralized**, **controlled centralized** (chief programmer team).
   - Management of software development depends on **all** the Ps.

   </blockquote>
   </details>

10. **Program is** *[nipu bhai mcq 396]*  
   (a) Subset of software  
   (b) Super set of software  
   (c) Software  
   (d) None of the above

   answer: a — Subset of software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Subset of software.** A program is only one part of software, so a program is a subset of software.

   A **program** is a set of instructions, written in a programming language, that a computer can execute to do a task. **Software** is wider. In software engineering:

   **Software = Programs + Documentation + Operating procedures**

   Since a program is fully contained inside software, and software has extra parts (documents and manuals), a program is a **subset** of software. Seen the other way, software is a **superset** of programs.

   **Why the other options are wrong**
   - (b) "Superset of software" reverses the relation; a program is smaller than software, not bigger.
   - (c) "Software" treats a program and software as the same thing, but software also includes documentation and operating procedures.
   - (d) Since (a) is correct, "none of the above" is wrong.

   **Remember for the exam**

   | Program | Software product |
   |---|---|
   | Usually small | Usually large |
   | Made and used by one person (the author) | Made by a team, used by many users |
   | Little or no documentation | Full documentation and user manuals |
   | Ad hoc development | Follows a systematic engineering process |

   - Program ⊂ Software.
   - Operating procedures = user manuals + operational manuals.

   </blockquote>
   </details>

11. **Milestones are used to** *[nipu bhai mcq 397]*  
   (a) Know the cost of the project  
   (b) know the status of the project  
   (c) Know user expectations  
   (d) None of the above

   answer: b — know the status of the project  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) know the status of the project.** Milestones are checkpoints that tell managers how far the project has progressed.

   A **milestone** is a significant point or event in a project schedule — usually the end of an important activity, such as "requirements approved" or "design review completed". A milestone has **zero duration**; it is a point in time, not a task. When a milestone is reached on its planned date, the project is on track. When it is missed, the manager knows the project is late and can take action. So milestones are used to **track and show the status** (progress) of the project.

   **Why the other options are wrong**
   - (a) Cost is found through cost estimation (for example COCOMO) and budget tracking, not through milestones.
   - (c) User expectations are found through requirement gathering, interviews and prototypes.
   - (d) Since (b) is correct, "none of the above" is wrong.

   **Remember for the exam**
   - Milestone = checkpoint with **zero duration**; marks completion of a key activity.
   - **Deliverable** = something given to the customer (code, manual, report). Every deliverable is usually a milestone, but not every milestone is a deliverable.
   - Scheduling tools: **Gantt chart** (bar chart of tasks against time), **PERT chart** and **CPM** (critical path method).
   - The **critical path** is the longest path in the network; any delay on it delays the whole project.

   </blockquote>
   </details>

12. **Software consists of** *[nipu bhai mcq 397]*  
   (a) Set of instructions + operating system  
   (b) Programs + documentation + operating + procedures  
   (c) Programs + hardware manuals  
   (d) Set of programs

   answer: b — Programs + documentation + operating + procedures  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Programs + documentation + operating procedures.** In software engineering, software is made of three parts: programs, documentation and operating procedures.

   Many people think software is only code. Software engineering takes a wider view:
   - **Programs** – the source code and the executable (object) code.
   - **Documentation** – documents produced during development: requirement specification, design documents, code listings and test reports.
   - **Operating procedures** – instructions for setting up and using the system: **user manuals** (overview, tutorial, reference guide) and **operational manuals** (installation guide, system administration guide).

   Without documentation and procedures, a program is hard to use, maintain or hand over to another team. That is why all three together make up software. (Option (b) prints "operating + procedures"; it means operating procedures.)

   **Why the other options are wrong**
   - (a) The operating system is separate system software; it is not part of every software product, and documentation is missing.
   - (c) Hardware manuals describe the machine, not the software.
   - (d) "Set of programs" leaves out documentation and operating procedures.

   **Remember for the exam**
   - Software = Programs + Documentation + Operating procedures.
   - Program is a **subset** of software; software is a **superset** of programs.
   - Pressman's definition: software = instructions (programs) + data structures + documents.

   </blockquote>
   </details>

13. **Software engineering approach is used to achieve:** *[nipu bhai mcq 397]*  
   (a) Better performance of hardware  
   (b) Error free software  
   (c) Reusable software  
   (d) Quality software product

   answer: d — Quality software product  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Quality software product.** Software engineering is used to build quality software in a systematic way.

   **Software engineering** is the use of a systematic, disciplined and measurable approach to developing, operating and maintaining software (IEEE definition). It brings engineering ideas — planning, standards, reviews, testing and measurement — into software work. The aim of all this is a **quality software product**: one that meets the user's needs, works reliably, is easy to maintain, and is delivered on time and within budget.

   Quality is a broad goal. It includes being reliable, being reusable where possible, and having few errors. That is why (d) covers more than the other options.

   **Why the other options are wrong**
   - (a) Better hardware performance is a hardware engineering goal, not a software engineering goal.
   - (b) Completely error-free software is not realistically possible for large systems; software engineering tries to reduce errors, not to promise zero errors.
   - (c) Reusable software is one useful property, but it is only a part of overall quality.

   **Remember for the exam**
   - Software engineering primarily aims at **reliable and cost-effective** software.
   - Software crisis (1960s) — projects late, over budget, unreliable — led to the term "software engineering" at the **1968 NATO conference**.
   - Quality attributes (McCall/ISO 9126): functionality, reliability, usability, efficiency, maintainability, portability.
   - Layers of software engineering (Pressman): **quality focus → process → methods → tools**.

   </blockquote>
   </details>

14. **Concept of software engineering is applicable to** *[nipu bhai mcq 397]*  
   (a) FORTRAN language only  
   (b) Pascal language only  
   (c) 'C' language only  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Software engineering concepts do not depend on any particular programming language, so they apply to FORTRAN, Pascal, C and every other language.

   **Software engineering** is about *how* software is planned, designed, built, tested and maintained. Its ideas — the SDLC (software development life cycle), requirement analysis, modular design, coupling and cohesion, testing, project management and quality assurance — are general principles. A team can follow the same Waterfall or Agile process whether they code in FORTRAN, Pascal, C, Java or Python. The language is only a tool used in the coding phase.

   **Why the other options are wrong**
   - (a) FORTRAN only — wrong, because the concepts are not limited to FORTRAN.
   - (b) Pascal only — wrong for the same reason.
   - (c) C only — wrong for the same reason.

   **Remember for the exam**
   - Software engineering is **language-independent** and also mostly **platform-independent**.
   - The language choice happens in the **coding (implementation)** phase.
   - FORTRAN (1957) — first high-level language, for scientific work; COBOL — business; Pascal — teaching structured programming; C — system programming (UNIX).
   - Good design principles that work in any language: **high cohesion, low coupling, modularity, abstraction, information hiding**.

   </blockquote>
   </details>

15. **CASE Tool is** *[nipu bhai mcq 397]*  
   (a) Computer Aided Software Engineering  
   (b) Component Aided Software Engineering  
   (c) Constructive Aided Software Engineering  
   (d) Computer Analysis Software Engineering

   answer: a — Computer Aided Software Engineering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Computer Aided Software Engineering.** CASE stands for Computer Aided Software Engineering.

   **CASE tools** are software programs that help developers do software engineering work. They automate or support tasks across the SDLC (software development life cycle), such as drawing diagrams, managing requirements, generating code and testing. They save time, keep documents consistent and improve quality.

   **Why the other options are wrong**
   - (b) "Component Aided" is not the expansion; components relate to component-based software engineering (CBSE).
   - (c) "Constructive Aided" is not a real term; "Constructive" appears in COCOMO (Constructive Cost Model).
   - (d) "Computer Analysis" is not the expansion; the word is "Aided".

   **Remember for the exam**

   | CASE type | Used in | Examples |
   |---|---|---|
   | Upper CASE | Early phases: requirements, analysis, design | DFD and UML diagram tools |
   | Lower CASE | Later phases: coding, testing, maintenance | Code generators, debuggers, test tools |
   | Integrated CASE (I-CASE) | Whole life cycle | Rational Rose, Enterprise Architect |

   - A **central repository** (data dictionary) is the heart of an integrated CASE environment.
   - Benefits: better documentation, consistency, faster development; drawbacks: cost and training.

   </blockquote>
   </details>

16. **Which of the following is a type of software?** *[nipu bhai mcq 398]*  
   (a) System Software (b) Embedded Software (c) Application (d) All of the above

   (a) System Software  
   (b) Embedded Software  
   (c) Application  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** System software, embedded software and application software are all types of software.

   Software can be grouped by what it does:
   - **System software** – manages the hardware and gives a platform for other programs. Examples: operating systems, device drivers, compilers and utilities.
   - **Embedded software** – lives inside a product or device and controls its functions. It is usually stored in ROM or flash memory. Examples: software in washing machines, microwave ovens, cars and smart TVs.
   - **Application software** – helps the user do a specific task. Examples: MS Word, MS Excel, a web browser, a banking app.

   All three are recognised categories of software, so "all of the above" is correct.

   **Why the other options are wrong**
   - (a), (b), (c) Each is a correct type, but choosing only one ignores the other two correct types.

   **Remember for the exam**
   - Pressman's seven software application domains: **system software, application software, engineering/scientific software, embedded software, product-line software, web/mobile applications, artificial intelligence software**.
   - **Firmware** is software stored permanently in a hardware device's ROM/flash — closely related to embedded software.
   - Compilers, loaders, linkers and assemblers are **system software**.
   - Utility software (antivirus, disk cleaner) is often listed under system software.

   </blockquote>
   </details>

17. **APIs stand for:** *[nipu bhai mcq 401]*  
   (a) Application performance interfaces  
   (b) Application programming interfaces  
   (c) Application programming integration  
   (d) Application performance integration

   answer: b — Application programming interfaces  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Application programming interfaces.** API stands for Application Programming Interface.

   An **API** is a set of rules and definitions that lets one piece of software talk to another. It lists the functions or requests that are available, what inputs they need and what outputs they return. The program using the API does not need to know how the other side works inside; it only follows the API. For example, a weather app calls a weather service's API to get today's temperature.

   **Why the other options are wrong**
   - (a) "Performance" is not part of the expansion.
   - (c) "Integration" is not the last word; APIs help integration, but the term is "Interface".
   - (d) Both "performance" and "integration" are wrong words.

   **Remember for the exam**
   - API = **Application Programming Interface**.
   - **Web API** styles: **REST** (uses HTTP methods GET, POST, PUT, DELETE, often JSON) and **SOAP** (uses XML messages).
   - Library/OS APIs: e.g. Windows API (Win32), POSIX, Java API.
   - **SDK** (Software Development Kit) = a package of tools, libraries and documentation that usually includes APIs.
   - An API supports **abstraction** and **information hiding**: users see the interface, not the implementation.

   </blockquote>
   </details>

18. **A system that does not interact with external environment is called** *[nipu bhai mcq 410]*  
   (a) Closed system  
   (b) Logical system  
   (c) Open system  
   (d) Hierarchal system

   answer: a — Closed system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Closed system.** A system that does not interact with its external environment is called a closed system.

   In systems analysis, a **system** is a set of related parts that work together for a common goal. Everything outside the system is its **environment**. Systems are classified by how they deal with that environment:
   - A **closed system** is isolated. It takes no input from, and gives no output to, its environment. Pure closed systems are rare; most "closed" systems in practice are only relatively closed.
   - An **open system** keeps exchanging inputs and outputs with its environment and adapts to it. A business, for example, interacts with customers, suppliers and government.

   **Why the other options are wrong**
   - (b) A logical (abstract) system is a conceptual model of ideas or rules, not a description of how it deals with its environment.
   - (c) An open system does interact with its environment — the opposite of what is asked.
   - (d) A hierarchical system is organised in levels of subsystems; that describes structure, not interaction with the environment.

   **Remember for the exam**

   | Pair | Meaning |
   |---|---|
   | Open vs Closed | Interacts with environment vs isolated |
   | Physical vs Abstract (logical) | Tangible things vs ideas/models |
   | Deterministic vs Probabilistic | Predictable output vs output with uncertainty |
   | Natural vs Man-made | Created by nature vs designed by people |

   - Elements of a system: input, output, processor, control, feedback, environment, boundaries and interfaces.

   </blockquote>
   </details>

19. **Data Mining can be used as ——— tool.** *[nipu bhai mcq 411]*  
   (a) Software  
   (b) Hardware  
   (c) Research  
   (d) Process

   answer: c — Research  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Research.** Data mining finds hidden patterns and new knowledge in large data, so it is used as a research tool.

   **Data mining** is the process of discovering useful patterns, trends and relationships in large amounts of data. It is a key step of **KDD** (Knowledge Discovery in Databases). Because its goal is to discover new knowledge that was not known before, it is used as a **research tool** in business, science and medicine — for example, to find which products customers buy together or which factors predict a disease.

   **Why the other options are wrong**
   - (a) Data mining is carried out *using* software, but the question asks what kind of tool data mining itself is — a tool for discovery (research).
   - (b) Data mining is not hardware; it is an analytical activity.
   - (d) "Process" tool is too vague; data mining is a process, but its use is as a tool for research and discovery.

   **Remember for the exam**
   - KDD steps: **data cleaning → integration → selection → transformation → data mining → pattern evaluation → knowledge presentation**.
   - Main data mining tasks: **classification**, **clustering**, **association rule mining** (market basket analysis), **regression**, **outlier detection**.
   - Classification = supervised (labels known); clustering = unsupervised (no labels).
   - Data mining usually runs on a **data warehouse** — a subject-oriented, integrated, time-variant, non-volatile store of data.

   </blockquote>
   </details>

20. **Software Risk estimation involves following two tasks:** *[nipu bhai mcq 412]*  
   (a) Risk magnitude and risk impact  
   (b) Risk probability and risk impact  
   (c) Risk maintenance and risk impact  
   (d) Risk development and risk impact

   answer: b — Risk probability and risk impact  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Risk probability and risk impact.** Risk estimation rates each risk by how likely it is and by how bad its effect would be.

   A **risk** is a possible future problem that may or may not happen. In Pressman's risk management, **risk projection** (also called **risk estimation**) rates every identified risk in two ways:
   - **Probability** – the chance that the risk will actually happen (for example, 0.3 or 30%).
   - **Impact (consequence)** – how serious the damage would be if it happened: catastrophic, critical, marginal or negligible.

   These two numbers are listed in a **risk table** and used to sort the risks, so the team spends its limited time on the most dangerous ones first.

   A common formula combines both: **Risk Exposure (RE) = P × C**, where P is the probability and C is the cost if the risk occurs. Example: P = 0.6 and C = 50,000 Tk gives RE = 30,000 Tk.

   **Why the other options are wrong**
   - (a) "Risk magnitude" is not one of the two standard tasks; magnitude comes from combining probability and impact.
   - (c) "Risk maintenance" is not a risk estimation task.
   - (d) "Risk development" is not a risk estimation task.

   **Remember for the exam**
   - Risk management steps: **identification → projection/estimation → assessment → mitigation, monitoring and management (RMMM)**.
   - **Reactive** strategy = act after a problem occurs; **proactive** strategy = plan before it occurs.
   - Risk types: **project risks**, **technical risks**, **business risks**.
   - The **Spiral model** is the SDLC model built around risk analysis.

   </blockquote>
   </details>

21. **In clean room software engineering** *[nipu bhai mcq 414]*  
   (a) Only eco-friendly hardware is used.  
   (b) Only hired facilities are used for development.  
   (c) Correctness of the code is verified before testing.  
   (d) Implementation is done only after ensuring correctness.

   answer: d — Implementation is done only after ensuring correctness.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Implementation is done only after ensuring correctness.** This is the answer in the UGC NET key for this question; option (c) is close and also partly true.

   **Cleanroom software engineering** is a method developed at IBM by Harlan Mills in the 1980s. Its name comes from the clean rooms used to make computer chips, where dust is kept out instead of being cleaned later. In the same way, cleanroom software engineering tries to **prevent defects** instead of finding and removing them later. Its main ideas are:
   - **Formal specification** – the required behaviour is written precisely, using box structures.
   - **Incremental development** – the software is built in small increments.
   - **Correctness verification** – the team proves, through formal reviews and mathematical reasoning, that each design and its code match the specification. Developers do not do unit testing or debugging.
   - **Statistical usage testing** – an independent team tests the system the way users will use it and certifies its reliability.

   Because correctness is shown before the code goes further, the textbook phrase is that implementation happens only after correctness is ensured.

   **Why the other options are wrong**
   - (a) Cleanroom has nothing to do with eco-friendly hardware.
   - (b) It has nothing to do with hired buildings or facilities.
   - (c) Verifying correctness before testing is true of cleanroom, but the exam key prefers (d) as the overall description.

   **Remember for the exam**
   - Goal: **near-zero-defect** software; focus on **defect prevention**, not defect removal.
   - Uses **box structure** specification: black box, state box, clear box.
   - Testing in cleanroom is **statistical**, based on a **usage profile**.
   - Developed by **Harlan Mills** at **IBM**.

   </blockquote>
   </details>

22. **In the light of software engineering software consists of:** *[nipu bhai mcq 414]*  
   (a) Programs  
   (b) Data  
   (c) Documentation  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** In software engineering, software consists of programs, data and documentation together.

   Pressman defines software as three things:
   - **Instructions (programs)** – that, when executed, give the desired features, function and performance.
   - **Data structures** – that let the programs handle information properly.
   - **Documents (documentation)** – that describe how the programs work and how to use them, in both paper and digital form.

   So software is not just code. A program without its data cannot do useful work, and software without documents is hard to use and maintain. That is why all three options are parts of software.

   **Why the other options are wrong**
   - (a) Programs alone miss data and documentation.
   - (b) Data alone cannot run or do anything.
   - (c) Documentation alone is only a description, not working software.

   **Remember for the exam**
   - Pressman: software = **programs + data structures + documentation**.
   - Aggarwal & Singh: software = **programs + documentation + operating procedures**.
   - Program is a **subset** of software; software is a **superset** of programs.
   - Software is **engineered, not manufactured**, and it **does not wear out** but can deteriorate with changes.

   </blockquote>
   </details>

23. **Reverse engineering is the process which deals with:** *[nipu bhai mcq 415]*  
   (a) Size measurement  
   (b) Cost measurement  
   (c) Design recovery  
   (d) All of the above

   answer: c — Design recovery  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Design recovery.** Reverse engineering studies existing code to recover its design and specification.

   **Reverse engineering** is the opposite of normal (forward) development. In forward engineering, we go from requirements → design → code. In reverse engineering, we start from the **existing code** and work backwards to understand and write down the **design** and **requirements**. This is needed when an old (legacy) system has little or no documentation, or when the people who wrote it have left. Reverse engineering is therefore described as a process of **design recovery**.

   Typical steps: clean up the raw source code, extract the processing, interface and data (database) details, and refine them into a clear specification.

   ![Reverse engineering process: raw source code is refined, then processing, interface and database details are extracted to get an initial and finally a refined specification](images/software-engineering-reverse-engineering-process.webp)
   *Figure: Reverse engineering process. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Size measurement (LOC, function points) is software metrics, not reverse engineering.
   - (b) Cost measurement is done with estimation models such as COCOMO.
   - (d) Since only (c) is right, "all of the above" is wrong.

   **Remember for the exam**
   - **Forward engineering**: requirements → design → code.
   - **Reverse engineering**: code → design → requirements (design recovery; the system is **not** changed).
   - **Re-engineering** = reverse engineering + restructuring + forward engineering (the system **is** improved).
   - **Restructuring** changes code structure without changing its behaviour.
   - Tools: Rigi, Bunch.

   </blockquote>
   </details>

24. **Which one of these are not software maintenance activity?** *[nipu bhai mcq 415]*  
   (a) Error correction  
   (b) Adaptation  
   (c) Implementation of Enhancement  
   (d) Establishing scope

   answer: d — Establishing scope  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Establishing scope.** Establishing scope is a planning activity done at the start of a project, not a maintenance activity.

   **Software maintenance** is any change made to software **after** it has been delivered to the customer. Its common activities match the four maintenance types:
   - **Error correction** → **corrective maintenance** (fixing bugs found during use).
   - **Adaptation** → **adaptive maintenance** (changing the software for a new OS, hardware or law).
   - **Implementation of enhancements** → **perfective maintenance** (adding new features or improving performance).
   - Restructuring to avoid future problems → **preventive maintenance**.

   **Establishing scope** means deciding what the software will and will not do — its functions, limits and boundaries. This is done during **project planning and requirement analysis**, before any software exists. So it is not a maintenance activity.

   **Why the other options are wrong**
   - (a) Error correction is corrective maintenance.
   - (b) Adaptation is adaptive maintenance.
   - (c) Implementing enhancements is perfective maintenance.

   **Remember for the exam**
   - Maintenance often costs **60–70%** of total life-cycle cost — the biggest phase.
   - **Perfective** maintenance takes the largest share of maintenance effort; preventive the smallest.
   - Product scope is the first thing defined in project planning (part of the "Product" P).
   - Lehman's laws describe how software must keep changing to stay useful.

   </blockquote>
   </details>

25. **Software engineering primarily aims on** *[nipu bhai mcq 415]*  
   (a) Reliable software  
   (b) Cost effective software  
   (c) Reliable and cost effective software  
   (d) None of the above

   answer: c — Reliable and cost effective software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Reliable and cost effective software.** Software engineering primarily aims to produce software that is both reliable and cost-effective.

   **Software engineering** grew out of the "software crisis" of the 1960s, when many projects were late, over budget and full of errors. The term was popularised at the **1968 NATO conference**. Its purpose is to use engineering discipline so that software:
   - is **reliable** — it works correctly and rarely fails; and
   - is **cost-effective** — it is built and maintained within budget and on time.

   Both goals matter together. Very reliable software at an impossible cost is not acceptable, and cheap software that keeps failing is useless. So the main aim is the combination.

   **Why the other options are wrong**
   - (a) Reliable software alone ignores the cost goal.
   - (b) Cost-effective software alone ignores reliability.
   - (d) Since (c) is correct, "none of the above" is wrong.

   **Remember for the exam**
   - Fritz Bauer: software engineering is the use of sound engineering principles to get software that is **economical, reliable and works efficiently on real machines**.
   - IEEE: a **systematic, disciplined, quantifiable** approach to development, operation and maintenance of software.
   - Software engineering approach is used to achieve a **quality software product**.
   - Signs of the software crisis: over budget, late delivery, low quality, hard to maintain, requirements not met.

   </blockquote>
   </details>

26. **Applications-software** *[nipu bhai mcq 415]*  
   (a) Is used to control the operating system.  
   (b) Includes programs designed to help programmers.  
   (c) Performs a specific task for computer users.  
   (d) All of the above

   answer: c — Performs a specific task for computer users.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Performs a specific task for computer users.** Application software is a program made to help the user do one particular job, such as writing a letter or making a spreadsheet.

   Software is usually split into two big groups. *System software* runs the computer itself: it controls the hardware and gives a platform to other programs. *Application software* sits on top of that platform and serves the end user directly. MS Word, MS Excel, a web browser and a media player are all application software, because each one does a specific task for the person using the computer.

   **Why the other options are wrong**
   - (a) Controlling the operating system is not the job of application software. The OS itself is system software.
   - (b) Programs that help programmers (compilers, debuggers, editors) are usually called *programming tools* or utility/system software.
   - (d) Since (a) and (b) are wrong, "All of the above" is wrong.

   **Remember for the exam**

   | Type | Job | Examples |
   |---|---|---|
   | System software | Manages hardware, runs other programs | Windows, Linux, device drivers |
   | Language processor | Translates code | Compiler, interpreter, assembler |
   | Utility software | Maintenance of the computer | Antivirus, disk cleaner, backup |
   | Application software | Specific task for the user | MS Word, Excel, Photoshop, browser |

   - Application software cannot run without system software underneath it.

   </blockquote>
   </details>

27. **The cost of the network is usually determined by** *[nipu bhai mcq 416]*  
   (a) Time complexity  
   (b) Switching complexity  
   (c) Circuit complexity  
   (d) None of these

   answer: b — Switching complexity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Switching complexity.** In an interconnection network, the cost is mainly set by how many switching elements (switches or cross-points) the network needs.

   An *interconnection network* connects processors and memory modules in a parallel computer, or input lines to output lines in a switching system. Most of the hardware in such a network is switches. So designers measure cost by *switching complexity*: the total number of switches or cross-points. A larger switch costs more because it needs more cross-points (gates). For example, a 2x2 switch has 4 cross-points, while a 3x3 switch has 9.

   **Why the other options are wrong**
   - (a) Time complexity measures delay or speed (how many steps a message takes), not hardware cost.
   - (c) Circuit complexity is not the standard cost measure used for switching networks. (The book's answer key marked this, but the UGC NET answer key marks switching complexity.)
   - (d) A correct option exists, so "None of these" is wrong.

   **Remember for the exam**

   | Network | Switching complexity (cost) | Delay |
   |---|---|---|
   | Bus | O(1) | O(n) |
   | Crossbar (N x N) | O(N²) cross-points | O(1) |
   | Multistage (e.g. Omega) | O(N log N) | O(log N) |

   - A crossbar is non-blocking but costly; a multistage network is cheaper but can block.
   - Cost of a network = number of switches; performance = delay and bandwidth.

   </blockquote>
   </details>

28. **Emergency fixes known as patches are result of** *[nipu bhai mcq 416]*  
   (a) Adaptive maintenance  
   (b) Perfective maintenance  
   (c) Corrective maintenance  
   (d) None of the above

   answer: c — Corrective maintenance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Corrective maintenance.** An emergency fix (a *patch*) repairs a bug that users found after the software was delivered, and fixing bugs is exactly what corrective maintenance means.

   *Software maintenance* is any change made to software after it has been delivered. Corrective maintenance fixes faults: wrong output, crashes, security holes. When a serious bug appears in a running system, the team cannot wait for the next planned release, so it ships a quick *patch*. That patch is a corrective change made in a hurry.

   **Why the other options are wrong**
   - (a) Adaptive maintenance changes the software so it works in a new environment (new OS, new hardware, new law). It does not fix a bug.
   - (b) Perfective maintenance adds new features or improves performance because users asked for it.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**

   | Type | Why the change is made | Example |
   |---|---|---|
   | Corrective | Fix errors found after delivery | Emergency patch for a crash |
   | Adaptive | Fit a new environment | Port the app to a new OS version |
   | Perfective | Add or improve features | Add a "dark mode" users requested |
   | Preventive | Avoid future problems | Refactor code, update documentation |

   - Perfective maintenance usually takes the largest share of maintenance effort (about 50%).
   - Maintenance as a whole is the costliest phase of the software life cycle.

   </blockquote>
   </details>

29. **Design recovery from source code is done during** *[nipu bhai mcq 416]*  
   (a) Reverse engineering  
   (b) Re-engineering  
   (c) Reuse  
   (d) All of the above

   answer: a — Reverse engineering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Reverse engineering.** Reverse engineering studies existing source code and works backwards to recover the design and specification of the system. This is called *design recovery*.

   Old systems often have little or no documentation. Reverse engineering reads the code, cleans it up, and extracts the hidden information: the processing logic, the user interface and the database structure. The output is a set of design documents such as structure charts, data flow diagrams and a specification. Reverse engineering does **not** change the system; it only helps us understand it.

   ![Reverse engineering process: raw source code is refined, then processing, interface and database details are extracted into an initial specification, which is refined into a final specification](images/software-engineering-reverse-engineering-process.webp)
   *Figure: Reverse engineering process. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b) Re-engineering is the bigger job of rebuilding the system in a better form. It *uses* reverse engineering as one step, then restructures and forward-engineers the code.
   - (c) Reuse means using existing components in a new system. It does not recover design from code.
   - (d) Only (a) is the activity that recovers design, so (d) is wrong.

   **Remember for the exam**
   - Forward engineering: requirements → design → code.
   - Reverse engineering: code → design → requirements (design recovery, no change to the system).
   - Re-engineering = reverse engineering + restructuring + forward engineering.
   - Restructuring changes code form at the same level of abstraction without changing its behaviour.

   </blockquote>
   </details>

30. **Software is defined as ____** *[nipu bhai mcq 420]*  
   (a) set of programs, documentation & configuration of data  
   (b) set of programs  
   (c) documentation and configuration of data  
   (d) None of the mentioned

   answer: a — set of programs, documentation & configuration of data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) set of programs, documentation & configuration of data.** In software engineering, "software" is not just code. It is the programs plus the documents and the data needed to make them work correctly.

   A *program* is a set of instructions a computer runs. But a program alone is hard to install, use or maintain. So software also includes *documentation* (user manuals, design documents, help files) and *configuration data* (settings files, set-up data) that let the programs run properly. Ian Sommerville's textbook defines software exactly this way.

   **Why the other options are wrong**
   - (b) "Set of programs" is only part of the definition. It leaves out documentation and data.
   - (c) Documentation and configuration data alone, without the programs, are not software.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**
   - Software = programs + documentation + configuration data (Sommerville).
   - Two kinds of software products: *generic* (sold to anyone, e.g. MS Office) and *customised/bespoke* (made for one customer).
   - Software does not wear out, but it does *deteriorate* because of changes made during maintenance.
   - Software is developed (engineered), not manufactured in the classic sense.

   </blockquote>
   </details>

31. **What is Software Engineering?** *[nipu bhai mcq 420]*  
   (a) Designing a software  
   (b) Testing a software  
   (c) Application of engineering principles to the design a software  
   (d) None of the above

   answer: c — Application of engineering principles to the design a software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Application of engineering principles to the design a software.** Software engineering uses a systematic, disciplined and measurable approach, as in other engineering fields, to build and maintain software.

   The IEEE defines software engineering as the application of a systematic, disciplined, quantifiable approach to the development, operation and maintenance of software. In simple words, instead of coding at random, engineers follow a plan: they gather requirements, design, code, test and maintain the product, while controlling cost, time and quality. The field was created to solve the "software crisis" of the 1960s, when projects were late, over budget and full of bugs.

   **Why the other options are wrong**
   - (a) Designing is only one activity inside software engineering, not the whole of it.
   - (b) Testing is also only one activity.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**
   - The term "software engineering" became popular at the 1968 NATO conference in Garmisch, Germany.
   - Software engineering covers the whole life cycle: requirements, design, coding, testing, deployment, maintenance.
   - Main goals: high quality, on time, within budget, easy to maintain.
   - Software crisis = projects late, over budget, unreliable and hard to maintain.

   </blockquote>
   </details>

32. **Who is the father of Software Engineering?** *[nipu bhai mcq 420]*  
   (a) Margaret Hamilton  
   (b) Watts S. Humphrey  
   (c) Alan Turing  
   (d) Boris Beizer

   answer: b — Watts S. Humphrey  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Watts S. Humphrey.** Among the given options, the standard MCQ answer is Watts S. Humphrey, who brought process discipline to software development. Note that he is more exactly known as the "Father of Software Quality", so the title is not fixed in every source.

   Watts Humphrey worked at IBM and then at the Software Engineering Institute (SEI) of Carnegie Mellon University. He led the creation of the *Capability Maturity Model (CMM)*, which rates how mature an organisation's software process is. He also created the *Personal Software Process (PSP)* and the *Team Software Process (TSP)*. Because his work turned software development into a measurable engineering process, many MCQ books call him the father of software engineering.

   **Why the other options are wrong**
   - (a) Margaret Hamilton led software for NASA's Apollo missions and is credited with coining the term "software engineering", but MCQ keys usually do not give her the "father" title.
   - (c) Alan Turing is the father of theoretical computer science and AI.
   - (d) Boris Beizer is known for books on software testing.

   **Remember for the exam**

   | Person | Known for |
   |---|---|
   | Watts S. Humphrey | CMM, PSP, TSP; father of software quality |
   | Margaret Hamilton | Apollo flight software; coined "software engineering" |
   | Friedrich L. Bauer | Organised the 1968 NATO software engineering conference |
   | Barry Boehm | Spiral model, COCOMO |
   | Fred Brooks | *The Mythical Man-Month*, Brooks's law |

   </blockquote>
   </details>

33. **________ is a software development activity that is not a part of software processes.** *[nipu bhai mcq 420]*  
   (a) Validation  
   (b) Specification  
   (c) Development  
   (d) Dependence

   answer: d — Dependence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Dependence.** Dependence is not a software process activity. Validation, specification and development are all part of the standard software process.

   A *software process* is the set of activities used to produce software. Sommerville lists four fundamental activities that every process has: specification, design and implementation (development), validation, and evolution. A *dependency*, on the other hand, is something your code relies on, such as an external library. It is a property of the code, not an activity that engineers carry out.

   **Why the other options are wrong**
   - (a) Validation checks that the software does what the customer needs. It is a core activity.
   - (b) Specification defines what the system must do and its limits. It is a core activity.
   - (c) Development (design and implementation) turns the specification into a working system. It is a core activity.

   **Remember for the exam**

   | Fundamental activity | What it does |
   |---|---|
   | Specification | Decide what the system should do |
   | Design and implementation | Build the system |
   | Validation | Check it meets customer needs |
   | Evolution | Change it as needs change |

   - Verification ("are we building the product right?") is part of validation and testing, not a separate fundamental activity.
   - Validation asks "are we building the right product?".

   </blockquote>
   </details>

34. **CASE stands for** *[nipu bhai mcq 420]*  
   (a) Computer-Aided Software Engineering  
   (b) Control Aided Science and Engineering  
   (c) Cost Aided System Experiments  
   (d) None of the mentioned

   answer: a — Computer-Aided Software Engineering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Computer-Aided Software Engineering.** CASE means using software tools to help with the work of building and maintaining software.

   CASE tools automate parts of the software life cycle. For example, a diagram tool draws data flow diagrams, a code generator writes code from a design, and a configuration management tool keeps track of versions. The aim is to make development faster, more reliable and better documented.

   **Why the other options are wrong**
   - (b) "Control Aided Science and Engineering" is not a real expansion.
   - (c) "Cost Aided System Experiments" is not a real expansion.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**
   - Upper CASE: planning, analysis and design tools.
   - Lower CASE: implementation, testing and maintenance tools.
   - Integrated CASE (I-CASE): covers the whole SDLC.
   - Central repository: the shared store (data dictionary) of all CASE information.
   - Examples: Rational Rose (UML design), Doxygen (documentation), Git (configuration management), JMeter (testing).

   </blockquote>
   </details>

35. **________ is defined as the process of generating analysis and designing documents?** *[nipu bhai mcq 420]*  
   (a) Re-engineering  
   (b) Reverse engineering  
   (c) Software re-engineering  
   (d) Science and engineering

   answer: b — Reverse engineering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Reverse engineering.** Reverse engineering is the process of analysing an existing program and producing analysis and design documents from it.

   When a system has poor or missing documentation, engineers study its source code (or even its executable) and work backwards. They recover the data structures, the program structure and the logic, and write them down as analysis and design documents. The code itself is not changed. This is useful for maintaining legacy systems and for planning a later re-engineering.

   **Why the other options are wrong**
   - (a) Re-engineering rebuilds a system in a new, improved form. It goes further than just producing documents.
   - (c) Software re-engineering is the same idea as (a): restructuring and rebuilding the software.
   - (d) "Science and engineering" is not a software process.

   **Remember for the exam**
   - Reverse engineering: code → design → specification (understanding only, no change).
   - Re-engineering: reverse engineer, then restructure, then forward engineer (the system is changed).
   - Redocumentation: creating new documentation from code, a simple form of reverse engineering.
   - Design recovery: rebuilding design information from code, another form of reverse engineering.

   </blockquote>
   </details>

36. **Why do bugs and failures occur in software?** *[nipu bhai mcq 421]*  
   (a) Because of Developers  
   (b) Because of companies  
   (c) Because of both companies and Developers  
   (d) None of the mentioned

   answer: c — Because of both companies and Developers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Because of both companies and Developers.** Bugs come from developer mistakes, and also from the company's policies, schedules and working environment.

   A *bug* is a fault in the code, and a *failure* is when the software behaves wrongly because of that fault. Developers cause bugs through coding mistakes or misunderstood requirements. But the company also plays a part: it sets deadlines, budgets, processes and team size. Tight schedules, poor requirements and weak testing policies all lead to more bugs. So responsibility is shared.

   **Why the other options are wrong**
   - (a) Developers alone are not the only cause; company decisions also create conditions for bugs.
   - (b) Companies alone do not write the faulty code.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**
   - Error (mistake) by a human → fault/defect/bug in the code → failure when the code runs.
   - Common causes of bugs: unclear requirements, time pressure, poor communication, complex code, changes made late.
   - Finding a bug early (in requirements or design) is far cheaper than finding it after release.

   </blockquote>
   </details>

37. **Software patch is defined as ________** *[nipu bhai mcq 421], [nipu bhai mcq 428]*  
   (a) Daily or routine Fix  
   (b) Required or Critical Fix  
   (c) Emergency Fix  
   (d) None of the mentioned

   answer: c — Emergency Fix  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Emergency Fix.** A software patch is a quick fix released to repair a serious bug or security hole found after the software has been released.

   When a flaw is discovered in delivered software, the vendor cannot wait for the next full version. It sends out a small piece of code, a *patch*, that changes only the faulty part. Because it is released urgently to stop damage, it is called an emergency fix. Patching is a form of corrective maintenance.

   **Why the other options are wrong**
   - (a) A daily or routine fix is normal planned work, not the special urgent nature of a patch.
   - (b) "Required or critical fix" sounds close, but the standard textbook term is "emergency fix".
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**
   - Patch = emergency fix = part of corrective maintenance.
   - Hotfix: a patch applied to a live system without a restart.
   - Service pack: a bundle of many patches released together.
   - Security patch: fixes a vulnerability that attackers could use.

   </blockquote>
   </details>

38. **________ software development team has no permanent leader.** *[nipu bhai mcq 421]*  
   (a) Controlled Centralized (CC)  
   (b) Controlled decentralized (CD)  
   (c) Democratic decentralized (DD)  
   (d) None of the mentioned

   answer: c — Democratic decentralized (DD)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Democratic decentralized (DD).** A democratic decentralized team has no permanent leader; members agree among themselves and pick a short-term coordinator for each task.

   Pressman, following Mantei, describes three ways to organise a software team. In a DD team, decisions are made by group consensus, and members talk to each other directly (horizontal communication). A task coordinator is chosen for a short time and then replaced. This gives high morale and works well for hard, long-lived problems, but decisions can be slow.

   **Why the other options are wrong**
   - (a) Controlled centralized (CC) has one permanent leader who solves problems and coordinates everything; communication is vertical (leader to member).
   - (b) Controlled decentralized (CD) has a defined leader plus secondary leaders for sub-tasks.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**

   | Team | Leader | Communication | Best for |
   |---|---|---|---|
   | Democratic decentralized (DD) | No permanent leader | Horizontal | Difficult problems, high morale |
   | Controlled decentralized (CD) | Defined leader + secondary leaders | Horizontal in groups, vertical up the hierarchy | Large projects |
   | Controlled centralized (CC) | One leader does top-level decisions | Vertical | Simple problems, fast work |

   </blockquote>
   </details>

39. **Regardless of application area, project size, or complexity, software development work may be divided into three generic phases: the ________ phase, which focuses on what, the ________ phase, which focuses on how, and the ________ phase, which focuses on change.** *[nipu bhai mcq 422]*  
   i. support
   ii. development
   iii. definition

   (a) iii, ii, i  
   (b) iii, i, ii  
   (c) i, ii, iii  
   (d) ii, i, iii

   answer: a — iii, ii, i  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) iii, ii, i.** The three generic phases are *definition* (what), *development* (how) and *support* (change), which matches iii, ii, i.

   Pressman says that any software project, big or small, goes through three generic phases:
   - **Definition phase (what):** find out what information is processed, what functions and behaviour are needed, and what the constraints are. Requirements analysis and project planning happen here.
   - **Development phase (how):** decide how data is structured, how functions are built, and how the design is turned into code and tested.
   - **Support phase (change):** handle changes after delivery: fixing errors, adapting to new environments and adding features.

   **Why the other options are wrong**
   - (b) iii, i, ii puts support second, but "how" belongs to development.
   - (c) i, ii, iii puts support first, but "what" belongs to definition.
   - (d) ii, i, iii starts with development, which is the "how" phase, not the "what" phase.

   **Remember for the exam**
   - The support phase covers four kinds of change: correction, adaptation, enhancement (perfective) and prevention.
   - Umbrella activities (project tracking, quality assurance, configuration management, risk management) run across all three phases.
   - Definition → what; Development → how; Support → change.

   </blockquote>
   </details>

40. **________ is not a fundamental activity for software processes in software development.** *[nipu bhai mcq 422]*  
   (a) Evolution  
   (b) Design and implementation  
   (c) Validation  
   (d) Verification

   answer: d — Verification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Verification.** The four fundamental software process activities are specification, design and implementation, validation, and evolution. Verification is not listed as a separate one.

   Sommerville says every software process includes four basic activities. *Verification* means checking that the product is built correctly according to its specification. It happens inside other activities, mainly implementation and testing (validation), so it is not counted as a fundamental activity on its own.

   **Why the other options are wrong**
   - (a) Evolution (changing the software as needs change) is a fundamental activity.
   - (b) Design and implementation (turning the specification into a working program) is a fundamental activity.
   - (c) Validation (checking the software meets customer needs) is a fundamental activity.

   **Remember for the exam**

   | | Verification | Validation |
   |---|---|---|
   | Question | Are we building the product right? | Are we building the right product? |
   | Checks against | Specification | Customer needs |
   | Methods | Reviews, inspections, walkthroughs | Testing the running system |
   | Type | Static (no code run) | Dynamic (code is run) |

   - Four fundamental activities: specification, development, validation, evolution.

   </blockquote>
   </details>

41. **________ is a software developing team has a defined leader who coordinates specific tasks and secondary leaders that have responsibility for sub tasks.** *[nipu bhai mcq 422]*  
   (a) Democratic decentralized (DD)  
   (b) Controlled centralized (CC)  
   (c) Controlled decentralized (CD)  
   (d) None of the mentioned

   answer: c — Controlled decentralized (CD)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Controlled decentralized (CD).** A controlled decentralized team has one defined leader who coordinates specific tasks and secondary leaders who are responsible for sub-tasks.

   In a CD team, problem solving is still a group activity, but carrying out the solution is split among sub-groups. Each sub-group has a secondary leader. Communication is horizontal inside the sub-groups and vertical along the leader hierarchy. This structure works well for large projects that can be divided into parts.

   **Why the other options are wrong**
   - (a) Democratic decentralized (DD) has no permanent leader; coordinators are chosen for a short time.
   - (b) Controlled centralized (CC) has one leader who handles top-level problem solving and coordination, with no secondary leaders.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**
   - DD: no permanent leader, consensus decisions, horizontal communication, high morale.
   - CD: defined leader + secondary leaders for sub-tasks, mixed communication.
   - CC: one leader controls everything, vertical communication, fast for simple problems.
   - A centralized team finishes simple tasks faster; a decentralized team gives better solutions for hard problems.

   </blockquote>
   </details>

42. **Engineers developing software should not** *[nipu bhai mcq 422]*  
   (a) be dependent on their colleagues  
   (b) maintain integrity and independence in their professional judgment  
   (c) not knowingly accept work that is outside your competence  
   (d) not use your technical skills to misuse other people's computers

   answer: a — be dependent on their colleagues  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) be dependent on their colleagues.** Options (b), (c) and (d) are all duties that professional ethics expect from a software engineer, so the odd one out is "be dependent on their colleagues".

   Sommerville and the ACM/IEEE Software Engineering Code of Ethics describe how engineers should behave. They should keep *integrity and independence* in their professional judgment (Principle 4, Judgment). They should not misrepresent their skills or knowingly accept work outside their competence. They should not use their technical skills to misuse other people's computers. An engineer who leans on colleagues for every decision loses independent judgment, so that is the thing to avoid.

   **Why the other options are wrong**
   - (b) Maintaining integrity and independence is a required duty, not something to avoid.
   - (c) "Not knowingly accept work outside your competence" is itself a professional rule (Competence).
   - (d) "Not use your skills to misuse others' computers" is itself a professional rule (Computer misuse).

   **Remember for the exam**
   Sommerville's four issues of professional responsibility:
   - **Confidentiality:** keep the employer's and client's information private.
   - **Competence:** do not misrepresent your skill level.
   - **Intellectual property rights:** respect patents, copyright and licences.
   - **Computer misuse:** do not use skills to misuse other people's computers.

   </blockquote>
   </details>

43. **Which of the following is not a project factor that should be considered when planning the structure of software developing teams?** *[nipu bhai mcq 423]*  
   (a) The rigidity of the delivery date  
   (b) The degree of sociability required for the project  
   (c) High frustration caused by personal, business, or technological factors that causes friction among team members  
   (d) The difficulty of the problem to be solved

   answer: c — High frustration caused by personal, business, or technological factors that causes friction among team members  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) High frustration caused by personal, business, or technological factors that causes friction among team members.** This is a sign of a *toxic team*, not a project factor used to plan team structure.

   Pressman lists seven project factors to consider when choosing a team structure:
   - the difficulty of the problem to be solved,
   - the size of the program (lines of code or function points),
   - the team lifetime (how long the team stays together),
   - how far the problem can be modularized,
   - the required quality and reliability,
   - the rigidity of the delivery date,
   - the degree of sociability (communication) required for the project.

   "High frustration that causes friction" comes from a different list: the characteristics of a *toxic team environment* (from Jackman), which managers should avoid.

   **Why the other options are wrong**
   - (a) The rigidity of the delivery date is one of the seven factors.
   - (b) The degree of sociability (communication) required is also one of the seven factors. The book's key wrongly marked this.
   - (d) The difficulty of the problem is the first factor on the list.

   **Remember for the exam**
   Toxic team traits (avoid them):
   - a frenzied work atmosphere,
   - high frustration causing friction,
   - fragmented or poorly coordinated procedures,
   - unclear roles leading to finger-pointing,
   - continuous exposure to failure that lowers morale.

   Constantine's four team paradigms: closed, random, open, synchronous.

   </blockquote>
   </details>

44. **What is system software?** *[nipu bhai mcq 423]*  
   (a) computer program  
   (b) Testing  
   (c) AI  
   (d) IOT

   answer: a — computer program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) computer program.** System software is a type of computer program that manages the computer's hardware and provides a platform for application programs.

   System software works between the hardware and the user's applications. It starts the computer, manages memory and the CPU, controls devices, and lets other programs run. The best-known system software is the operating system. Language translators and utility programs are also often grouped under system software.

   **Why the other options are wrong**
   - (b) Testing is a software engineering activity, not a kind of program.
   - (c) AI (Artificial Intelligence) is a field of computer science, not a definition of system software.
   - (d) IoT (Internet of Things) is a network of connected devices, not system software.

   **Remember for the exam**

   | System software type | Examples |
   |---|---|
   | Operating system | Windows, Linux, macOS, Android |
   | Language processors | Compiler, interpreter, assembler |
   | Utility programs | Antivirus, disk defragmenter, backup tools |
   | Device drivers | Printer driver, graphics driver |
   | Firmware | BIOS / UEFI |

   - System software runs in the background; application software is what the user works with directly.

   </blockquote>
   </details>

45. **________ is the definition of objects in the database that leads directly to a standard approach for the creation of software documentation.** *[nipu bhai mcq 423]*  
   (a) Data/data integration  
   (b) Information sharing  
   (c) Document standardization  
   (d) Data integrity

   answer: c — Document standardization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Document standardization.** In a CASE repository, defining the objects in the database leads directly to a standard way of creating software engineering documents; Pressman calls this document standardization.

   A *CASE repository* is the shared database where all CASE tools store project information: requirements, designs, diagrams, code and reports. Pressman lists the functions this repository gives. One of them is document standardization: because every object is defined in one database, all tools produce documents in the same format and structure. That makes the documents consistent and easy to read.

   **Why the other options are wrong**
   - (a) Data/data integration means the repository can link related data items so that a change in one shows up in related items.
   - (b) Information sharing means many developers and tools can use the same information safely, with control over who changes it.
   - (d) Data integrity means checking entries, keeping related objects consistent and cascading changes.

   **Remember for the exam**
   Repository functions in Pressman:
   - Data integrity
   - Information sharing
   - Data-tool integration (one data model for all tools)
   - Data-data integration (linking related objects)
   - Methodology enforcement (forcing a chosen method)
   - Document standardization (standard document creation)

   </blockquote>
   </details>

46. **According to an IBM research, "31% of projects are abandoned before they are completed, 53% exceed their cost projections by an average of 189 percent, and 94 projects are restarted for every 100 projects." What is the significance of these figures?** *[nipu bhai mcq 424]*  
   (a) Lack of software ethics and understanding  
   (b) Management issues in the company  
   (c) Lack of adequate training  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** These numbers show the "software crisis": projects fail, cost far more than planned and must restart, and the causes include weak ethics and understanding, poor management and lack of training.

   The figures (often credited to IBM in MCQ books, but actually from the Standish Group's 1995 CHAOS Report) say that about 31% of projects are cancelled before they finish, about 53% cost 189% of their original estimate, and there are 94 restarts for every 100 projects started. Such results do not come from one single cause. They come from people who do not understand the requirements or their professional duties, from managers who plan badly, and from teams without enough training in proper software engineering methods.

   **Why the other options are wrong**
   - (a), (b) and (c) are each only one cause. Since all three contribute, choosing just one is incomplete.

   **Remember for the exam**
   - Software crisis: projects late, over budget, low quality, hard to maintain (1960s onwards).
   - Software engineering was created to fix the software crisis (NATO conference, 1968).
   - Standish CHAOS 1995: only about 16% of projects were fully successful (on time, on budget, all features).
   - Common causes of failure: unclear requirements, poor estimation, weak management, lack of user involvement, changing requirements.

   </blockquote>
   </details>

47. **The incorrect activity among the following for the configuration management of a software system is ________** *[nipu bhai mcq 424]*  
   (a) Version management  
   (b) System management  
   (c) Change management  
   (d) Internship management

   answer: d — Internship management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Internship management.** Internship management has nothing to do with managing versions and changes of a software system, so it is not a configuration management activity.

   *Configuration management (CM)* is the process of tracking and controlling changes to a software system and its parts. It decides how change requests are handled, which components change, how different versions are stored, and how new releases reach customers. Sommerville lists its main activities as change management, version management, system building and release management.

   **Why the other options are wrong**
   - (a) Version management keeps track of the different versions of each component and the system.
   - (b) System management (system building) puts components together into a working system; it is part of CM.
   - (c) Change management records and evaluates change requests and decides which ones to apply.

   **Remember for the exam**

   | CM activity | What it does |
   |---|---|
   | Change management | Handle change requests, decide and track them |
   | Version management | Store and track versions and branches |
   | System building | Compile and link components into an executable system |
   | Release management | Prepare and send releases to customers |

   - Baseline: a reviewed, agreed version that can only be changed through formal change control.
   - Tools: Git, SVN, CVS.

   </blockquote>
   </details>

48. **________ & ________ are two kinds of software products.** *[nipu bhai mcq 426]*  
   (a) CAD, CAM  
   (b) Firmware, Embedded  
   (c) Generic, Customised  
   (d) None of the mentioned

   answer: c — Generic, Customised  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Generic, Customised.** Sommerville divides software products into two kinds: generic products sold to anyone, and customised (bespoke) products made for one customer.

   - **Generic products** are stand-alone systems made by a company and sold on the open market to any customer who wants them. The developer decides the specification. Examples: MS Office, Photoshop, antivirus programs.
   - **Customised (bespoke) products** are made for one particular customer. The customer decides the specification. Examples: a bank's core banking system, an air traffic control system.

   **Why the other options are wrong**
   - (a) CAD (Computer-Aided Design) and CAM (Computer-Aided Manufacturing) are types of application software, not the two basic kinds of product.
   - (b) Firmware and embedded software are types of software used inside devices; they are application areas, not the two kinds of product.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**

   | | Generic | Customised (bespoke) |
   |---|---|---|
   | Who owns the spec | Developer | Customer |
   | Buyers | Many | One |
   | Example | MS Word | Custom ERP for a factory |

   - Software = programs + documentation + configuration data.

   </blockquote>
   </details>

49. **The work associated with software engineering can be categorized into three generic phases, regardless of application area, project size, or complexity namely the ________ phase which focuses on what, the ________ phase which focuses on how and the ________ phase which focuses on change.** *[nipu bhai mcq 426]*  
   i. support
   ii. development
   iii. definition

   (a) 1, 2, 3  
   (b) 2, 1, 3  
   (c) 3, 2, 1  
   (d) 3, 1, 2

   answer: c — 3, 2, 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3, 2, 1.** The three generic phases are definition (what), development (how) and support (change). In the given list, definition is iii (3), development is ii (2) and support is i (1).

   Pressman explains that the work of software engineering always falls into these three phases:
   - **Definition (what):** identify the information, functions, behaviour, performance and constraints the system needs. System analysis, project planning and requirements analysis happen here.
   - **Development (how):** decide data structures, architecture, procedures and interfaces, write the code and test it.
   - **Support (change):** correct errors, adapt to new environments, enhance with new features and prevent future problems.

   **Why the other options are wrong**
   - (a) 1, 2, 3 would put support first, but support is about change, not "what".
   - (b) 2, 1, 3 would put development first, but development is about "how".
   - (d) 3, 1, 2 puts support in the middle, but "how" belongs to development.

   **Remember for the exam**
   - What → definition; How → development; Change → support.
   - Changes in the support phase: correction, adaptation, enhancement, prevention.
   - Umbrella activities (quality assurance, configuration management, risk management, measurement) cover all phases.

   </blockquote>
   </details>

50. **Which one of the following is not a fundamental activity for software processes in software engineering ?** *[nipu bhai mcq 426]*  
   (a) Software Verification  
   (b) Software Validation  
   (c) Software design and implementation  
   (d) Software evolution

   answer: a — Software Verification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Software Verification.** The four fundamental activities of a software process are specification, design and implementation, validation and evolution. Verification is not one of them; it is done inside implementation and testing.

   Sommerville lists the four activities that every software process contains. *Verification* means checking that each part matches its specification ("are we building the product right?"). It is carried out through reviews and tests that belong to the implementation and validation activities, so it is not counted as a separate fundamental activity.

   **Why the other options are wrong**
   - (b) Software validation (showing the system meets customer needs) is a fundamental activity.
   - (c) Software design and implementation (building the system) is a fundamental activity.
   - (d) Software evolution (changing the system over time) is a fundamental activity.

   **Remember for the exam**
   - Fundamental activities: specification → design and implementation → validation → evolution.
   - Specification includes feasibility study, requirements elicitation, requirements specification and requirements validation.
   - Validation testing stages: component (unit) testing → system testing → acceptance testing.
   - Evolution exists because requirements change after delivery.

   </blockquote>
   </details>

51. **________ is not among the eight principles followed by the Software Code of Ethics and Professional Practice.** *[nipu bhai mcq 428]*  
   (a) PRODUCT  
   (b) ENVIRONMENT  
   (c) PUBLIC  
   (d) PROFESSION

   answer: b — ENVIRONMENT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ENVIRONMENT.** The ACM/IEEE Software Engineering Code of Ethics and Professional Practice has eight principles, and "Environment" is not one of them.

   The ACM and IEEE Computer Society created this code to guide software engineers' professional behaviour. Its eight principles are:
   - **Public:** act in line with the public interest.
   - **Client and Employer:** act in the best interests of client and employer, consistent with the public interest.
   - **Product:** make products meet the highest professional standards.
   - **Judgment:** keep integrity and independence in professional judgment.
   - **Management:** managers should promote an ethical approach to software management.
   - **Profession:** advance the integrity and reputation of the profession.
   - **Colleagues:** be fair to and supportive of colleagues.
   - **Self:** keep learning throughout life and promote ethical practice.

   **Why the other options are wrong**
   - (a) PRODUCT is principle 3.
   - (c) PUBLIC is principle 1 and the most important one.
   - (d) PROFESSION is principle 6.

   **Remember for the exam**
   - Total principles: 8. Memory trick: "PC-PJ-MP-CS" (Public, Client & Employer, Product, Judgment, Management, Profession, Colleagues, Self).
   - The public interest comes first over all other principles.
   - Code was adopted by ACM and IEEE-CS in 1999.

   </blockquote>
   </details>

52. **Which of the following are CASE tools?** *[nipu bhai mcq 428]*  
   (a) Central Repository  
   (b) Integrated Case Tools  
   (c) Upper Case Tools  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Central repository, upper CASE tools and integrated CASE tools are all parts or kinds of CASE tools.

   CASE (Computer-Aided Software Engineering) tools are grouped by the SDLC stage they support:
   - **Central repository:** a common store of specifications, diagrams, reports and the data dictionary. All CASE tools share it.
   - **Upper CASE tools:** support the early stages: planning, analysis and design.
   - **Lower CASE tools:** support the later stages: implementation, testing and maintenance.
   - **Integrated CASE (I-CASE) tools:** support every stage, from requirements to maintenance.

   ![Upper CASE covers planning, analysis and design; Lower CASE covers implementation, testing and maintenance; Integrated CASE covers all six stages](images/software-engineering-upper-lower-integrated-case-tools.png)
   *Figure: Scope of Upper, Lower and Integrated CASE tools. Source: Tutorialspoint.*

   **Why the other options are wrong**
   - (a), (b) and (c) are each correct but incomplete, because all three are valid CASE components.

   **Remember for the exam**

   | CASE group | SDLC stages | Example tools |
   |---|---|---|
   | Upper CASE | Planning, analysis, design | Diagram tools, analysis tools |
   | Lower CASE | Coding, testing, maintenance | Code generators, test tools, Bugzilla |
   | Integrated CASE | All stages | Rational Rose-style suites |

   - Front-end tools = Upper CASE; back-end tools = Lower CASE.

   </blockquote>
   </details>

53. **Which of the following is not a part of Software evolution?** *[nipu bhai mcq 428]*  
   (a) Re-engineering activities  
   (b) Maintenance activities  
   (c) Development activities  
   (d) Negotiating with client

   answer: d — Negotiating with client  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Negotiating with client.** Software evolution is about changing the software over time, through development, maintenance and re-engineering. Negotiating with a client is a business or requirements activity, not part of evolution.

   *Software evolution* is the process of developing a system and then keeping it useful by changing it as requirements, technology and the environment change. It covers the first development, the many maintenance changes after delivery, and sometimes re-engineering an old system into a better form. Lehman's laws say a real-world system must keep changing or it becomes less useful.

   **Why the other options are wrong**
   - (a) Re-engineering activities improve the structure of an old system, so they are part of evolution.
   - (b) Maintenance activities (corrective, adaptive, perfective, preventive) are the main part of evolution.
   - (c) Development activities produce the system that then evolves, so they are included.

   **Remember for the exam**
   Lehman's laws (key ones):
   - **Continuing change:** a system in use must change or become less useful.
   - **Increasing complexity:** as it changes, its structure gets more complex unless work is done to simplify it.
   - **Continuing growth:** functionality must keep growing to satisfy users.
   - **Declining quality:** quality appears to drop unless the system is adapted.

   - Legacy system: an old system still important to the business, often a candidate for re-engineering.

   </blockquote>
   </details>

54. **Which of the following manuals is a user documentation?** *[nipu bhai mcq 428]*  
   (a) SRS Software Requirement Specification  
   (b) SDD Software Design Document  
   (c) System Overview  
   (d) None of the mentioned

   answer: c — System Overview  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) System Overview.** A system overview gives users a general description of what the system does, so it belongs to user documentation.

   Software documentation is split into two groups. *User documentation* is written for the people who use the software: it explains what the system does and how to use it. *System (process) documentation* is written for developers and maintainers: it describes requirements, design and code. The SRS and the SDD are technical documents for the development team, so they are system documents, not user manuals.

   **Why the other options are wrong**
   - (a) SRS (Software Requirements Specification) states what the system must do. It is written for developers, testers and the client, and is a system document.
   - (b) SDD (Software Design Document) describes the architecture and design. It is for developers.
   - (d) A correct option exists, so (d) is wrong.

   **Remember for the exam**

   | User documentation | System documentation |
   |---|---|
   | System overview / functional description | SRS |
   | Installation guide | Design document (SDD) |
   | Beginner's (introductory) guide | Source code listings, comments |
   | Reference manual | Test plans and test reports |
   | Quick reference card | Data dictionary |
   | System administrator's guide | Maintenance guide |

   </blockquote>
   </details>

55. **Which tools are used to modify online database systems?** *[nipu bhai mcq 428]*  
   (a) Reverse engineering specification tools  
   (b) Code restructuring and analysis tools  
   (c) Test management tools  
   (d) online system re-engineering tools

   answer: d — online system re-engineering tools  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) online system re-engineering tools.** In Pressman's grouping of re-engineering tools, online system re-engineering tools are the ones used to modify online database systems, for example converting IDMS or DB2 files into entity-relationship form.

   *Re-engineering* means rebuilding an old (legacy) system in a better form. CASE tools for re-engineering fall into three groups. Each group works on a different part of the old system. Online system re-engineering tools focus on the database side: they take the old database files and turn them into a modern data model that is easier to change.

   **Why the other options are wrong**
   - (a) Reverse engineering to specification tools read source code and recover the program structure, data structures and specifications. They do not modify databases.
   - (b) Code restructuring and analysis tools analyse program syntax, build control flow graphs and produce structured code. They work on code, not online databases.
   - (c) Test management tools organise and control software testing. They are not re-engineering tools.

   **Remember for the exam**

   | Re-engineering tool group | Works on |
   |---|---|
   | Reverse engineering to specification | Code → design and specification |
   | Code restructuring and analysis | Restructuring the program code |
   | Online system re-engineering | Online databases (e.g. IDMS/DB2 → ER model) |

   - Re-engineering steps: inventory analysis, document restructuring, reverse engineering, code restructuring, data restructuring, forward engineering.

   </blockquote>
   </details>

56. **Planning and controlling data centre operations, is** *[nipu bhai mcq 755]*  
   (a) operations management  
   (b) data center  
   (c) development center  
   (d) information center

   answer: a — operations management  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) operations management.** Planning and controlling the daily work of a data centre is called *operations management* — in IT this is often called IT operations.

   A *data centre* is the room or building that holds an organisation's servers, storage and network equipment. Someone must decide which jobs run when, who works each shift, how backups are taken, and how hardware is watched for faults. This planning (deciding in advance) and controlling (checking that work goes as planned) of day-to-day running is the job of operations management. IT operations is simply operations management applied to the technology that runs the business.

   **Why the other options are wrong**

   - **(b) data center** — this is the *place* where the computers live, not the activity of planning and controlling it.
   - **(c) development center** — a unit that builds new systems and programs, not one that runs existing ones.
   - **(d) information center** — a help unit that trains and supports end users so they can use computers and tools themselves.

   **Remember for the exam**

   | Term | What it means |
   |---|---|
   | Operations management | Planning and controlling data centre operations |
   | Data centre | Facility holding servers, storage, network gear |
   | Information center | Supports and trains end users |
   | Development center | Builds new information systems |
   | Typical operations tasks | Job scheduling, shift staffing, backup, hardware monitoring, capacity planning |

   </blockquote>
   </details>

57. **Maintenance, conversion, training and business position are examples. Select one answer** *[nipu bhai mcq 755]*  
   (a) IS service  
   (b) end user resistance  
   (c) conversion methods  
   (d) system testing

   answer: a — IS service  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) IS service.** Maintenance, conversion, training and business positioning are all services that the information systems (IS) department gives to the rest of the organisation.

   An *information systems (IS) department* does more than write programs. It also *maintains* existing systems (fixes and updates them), *converts* old systems and data to new ones, *trains* users, and helps *position* the business by using IT to support its goals. Because each of these is help delivered to the organisation, they are grouped together as **IS services**.

   **Why the other options are wrong**

   - **(b) end user resistance** — this is a *problem*: users refusing or disliking a new system. It is not a list of services.
   - **(c) conversion methods** — these are the ways to switch from an old system to a new one (direct, parallel, pilot, phased). Conversion is only one item in the list, not the group name.
   - **(d) system testing** — testing the complete system before release; it is one activity, not a category that includes training and maintenance.

   **Remember for the exam**

   - Common IS services: system development, maintenance, conversion, user training, help desk, consulting, business positioning.
   - Four conversion methods: **direct** (switch at once), **parallel** (run old and new together), **pilot** (one site first), **phased** (one part at a time).
   - Parallel conversion is the safest but the most costly; direct conversion is the riskiest but cheapest.

   </blockquote>
   </details>

## Cost Estimation & COCOMO (33)

1. **Effort is measured in terms of:** *[nipu bhai mcq 396]*  
   (a) Person-months  
   (b) Rupees  
   (c) Persons  
   (d) Months

   answer: a — Person-months  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Person-months.** Software effort is measured in *person-months* (PM), also called man-months.

   *Effort* means the total amount of work needed to build the software. One person-month is the work one person does in one month. So if 4 people work for 3 months, the effort is 4 × 3 = 12 person-months. Models like COCOMO give their effort answer in person-months.

   **Why the other options are wrong**

   - **(b) Rupees** — money measures *cost*, not effort. Cost is found later by multiplying effort by the salary rate.
   - **(c) Persons** — this is only the team size. It says nothing about how long they work.
   - **(d) Months** — this is only the time (duration). It says nothing about how many people work.

   **Remember for the exam**

   | Quantity | Unit | COCOMO formula |
   |---|---|---|
   | Effort (E) | Person-months | $E = a(KLOC)^b$ |
   | Development time (D) | Months | $D = c(E)^d$ |
   | Average staff | Persons | $P = E / D$ |
   | Productivity | KLOC per PM | $KLOC / E$ |

   </blockquote>
   </details>

2. **After the finalization of SRS, we may like to estimate** *[nipu bhai mcq 401]*  
   (a) Size  
   (b) Cost  
   (c) Development time  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Once the SRS is final, the project team estimates the size of the software, its cost and its development time.

   The *SRS (Software Requirements Specification)* is the document that lists exactly what the software must do. Before it is final, nobody knows the real scope, so good estimates are not possible. After it is final, planning starts. Estimation usually goes in a chain: first estimate **size** (in LOC or function points), then use size to estimate **effort** and **cost**, and then estimate **development time** (schedule).

   **Why the other options are not enough alone**

   - **(a) Size** — needed, but it is only the first estimate.
   - **(b) Cost** — needed, but it is calculated from size and effort.
   - **(c) Development time** — needed, but it is also calculated from effort.

   All three are estimated, so "All of the above" is right.

   **Remember for the exam**

   - Order of estimation: **Size → Effort → Cost → Schedule (time)**.
   - Size measures: LOC (lines of code) and FP (function points).
   - Estimation happens in project planning, right after the SRS is approved.
   - COCOMO uses size (KLOC) as its main input.

   </blockquote>
   </details>

3. **Which one is not a size measure for software?** *[nipu bhai mcq 401]*  
   (a) LOC  
   (b) Function Count  
   (c) Cyclomatic Complexity  
   (d) Halstead's program length

   answer: c — Cyclomatic Complexity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Cyclomatic Complexity.** Cyclomatic complexity measures how complex a program's *control flow* is, not how big the program is.

   A *size measure* tells us how large the software is. LOC counts lines of code. Function count (function points) counts the functions the user sees. Halstead's program length counts the total operators and operands in the code ($N = N_1 + N_2$). All three grow as the program grows.

   *Cyclomatic complexity*, given by Thomas McCabe, counts the number of independent paths through the code ($V(G) = e - n + 2p$). A long program with no decisions has a complexity of 1, so this metric does not tell us size.

   **Why the other options are wrong**

   - **(a) LOC** — the oldest and most direct size measure.
   - **(b) Function Count** — measures size by user functionality (inputs, outputs, inquiries, files, interfaces).
   - **(d) Halstead's program length** — measures size as the count of operators and operands.

   **Remember for the exam**

   | Metric | Measures | By |
   |---|---|---|
   | LOC / KLOC | Size | — |
   | Function points | Size (functionality) | Alan Albrecht, 1979 |
   | Halstead's length $N = N_1 + N_2$ | Size | Maurice Halstead |
   | Cyclomatic complexity $V(G)$ | Control-flow complexity | Thomas McCabe, 1976 |

   </blockquote>
   </details>

4. **Function count method was developed by** *[nipu bhai mcq 402]*  
   (a) B. Beizer  
   (b) B. Boehm  
   (c) M. Halstead  
   (d) Alan Albrecht

   answer: d — Alan Albrecht  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Alan Albrecht.** The function count (function point) method was developed by Allan J. Albrecht at IBM in 1979.

   Albrecht wanted a size measure that does not depend on the programming language. Instead of counting lines of code, his method counts the *functions the user sees*: inputs, outputs, inquiries, internal files and external interfaces. Each is given a weight, and the total gives the function points of the system.

   **Why the other options are wrong**

   - **(a) B. Beizer** — Boris Beizer is known for software *testing* books, not function points.
   - **(b) B. Boehm** — Barry Boehm developed **COCOMO** (1981) and the Spiral model.
   - **(c) M. Halstead** — Maurice Halstead developed **Halstead's software science** metrics.

   **Remember for the exam**

   | Person | Known for |
   |---|---|
   | Allan Albrecht (IBM, 1979) | Function Point Analysis |
   | Barry Boehm | COCOMO (1981), Spiral model |
   | Maurice Halstead | Software science metrics |
   | Thomas McCabe | Cyclomatic complexity |
   | Boris Beizer | Software testing techniques |

   </blockquote>
   </details>

5. **Function point analysis (FPA) method decomposes the system into functional units. The total numbers of functional units are** *[nipu bhai mcq 402]*  
   (a) 2  
   (b) 5  
   (c) 4  
   (d) 1

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 5.** Function Point Analysis splits a system into five functional units.

   *Function Point Analysis (FPA)* measures software size by the functionality given to the user. It sorts that functionality into five kinds of units:

   - **External Inputs (EI)** — data coming into the system, e.g. an input screen.
   - **External Outputs (EO)** — data going out, e.g. a report.
   - **External Inquiries (EQ)** — an input–output pair that only reads data, e.g. a search.
   - **Internal Logical Files (ILF)** — data kept and updated inside the system.
   - **External Interface Files (EIF)** — data used by the system but kept by another system.

   The first three are *transactional* types and the last two are *data* types.

   ![Diagram showing a system with internal logical files, users giving inputs and receiving outputs and inquiries, and another application holding external interface files](images/software-engineering-function-point-functional-units.webp)
   *Figure: The five functional units of FPA. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) 2, (c) 4, (d) 1** — these do not match the standard count. 2 is the number of *groups* (transactional and data), not units.

   **Remember for the exam**

   | Unit | Low | Average | High |
   |---|---|---|---|
   | EI | 3 | 4 | 6 |
   | EO | 4 | 5 | 7 |
   | EQ | 3 | 4 | 6 |
   | ILF | 7 | 10 | 15 |
   | EIF | 5 | 7 | 10 |

   - $FP = UFP \times CAF$, where $CAF = 0.65 + 0.01 \times \sum F_i$.
   - There are **14** adjustment factors; CAF ranges from 0.65 to 1.35.

   </blockquote>
   </details>

6. **COCOMO was developed initially by** *[nipu bhai mcq 402]*  
   (a) B.W. Bohem  
   (b) Gregg Rothermal  
   (c) B.Beizer  
   (d) Rajiv Gupta

   answer: a — B.W. Bohem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) B.W. Bohem** (the correct spelling is Barry W. **Boehm**). Boehm developed COCOMO and published it in 1981.

   *COCOMO* (COnstructive COst MOdel) estimates the effort, time and cost of a software project from its size in thousands of lines of code (KLOC). Barry Boehm built it from data on 63 projects at TRW and described it in his book *Software Engineering Economics* (1981). Later, he and his team at the University of Southern California built **COCOMO II** (published around 1995–2000).

   **Why the other options are wrong**

   - **(b) Gregg Rothermel** — known for research on regression testing.
   - **(c) B. Beizer** — known for books on software testing techniques.
   - **(d) Rajiv Gupta** — a researcher in compilers and program analysis, not COCOMO.

   **Remember for the exam**

   - COCOMO: Barry Boehm, 1981, book *Software Engineering Economics*.
   - Three levels: Basic, Intermediate, Detailed COCOMO.
   - Three project modes: Organic, Semi-detached, Embedded.
   - Intermediate COCOMO uses **15 cost drivers**.
   - COCOMO II: University of Southern California, three stages (Application Composition, Early Design, Post-Architecture).
   - Boehm also proposed the **Spiral model** (1986).

   </blockquote>
   </details>

7. **A COCOMO model is** *[nipu bhai mcq 402]*  
   (a) Common Cost estimation model  
   (b) Constructive cost Estimation model  
   (c) Complete cost estimation model  
   (d) Comprehensive Cost estimation model

   answer: b — Constructive cost Estimation model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Constructive cost Estimation model.** COCOMO stands for **CO**nstructive **CO**st **MO**del.

   Barry Boehm called it "constructive" because the model is open: anyone can see how it works and why it gives a certain number. It takes the size of the software (in KLOC) and some project features, and from them it *constructs* an estimate of effort, time and cost.

   **Why the other options are wrong**

   - **(a) Common Cost estimation model** — wrong expansion of "CO".
   - **(c) Complete cost estimation model** — wrong expansion.
   - **(d) Comprehensive Cost estimation model** — wrong expansion; this phrase is also used as a fake "stage" in other COCOMO-II questions.

   **Remember for the exam**

   - COCOMO = Constructive Cost Model, by Barry Boehm (1981).
   - It is an **algorithmic** (formula-based) cost model.
   - Basic formulas: $E = a(KLOC)^b$ person-months and $D = c(E)^d$ months.
   - Types: Basic, Intermediate (15 cost drivers), Detailed (phase-wise).
   - Modes: Organic, Semi-detached, Embedded.

   </blockquote>
   </details>

8. **Estimation of software development effort for organic software is COCOMO is** *[nipu bhai mcq 402]*  
   (a) E = 2.4(KLOC)^1.05 PM  
   (b) E = 3.4(KLOC)^1.06 PM  
   (c) E = 2.0(KLOC)^1.05 PM  
   (d) E = 2.4(KLOC)^1.07 PM

   answer: a — E = 2.4(KLOC)^1.05 PM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) E = 2.4(KLOC)^1.05 PM.** In Basic COCOMO, the effort for an organic project is $E = 2.4(KLOC)^{1.05}$ person-months.

   Basic COCOMO uses one formula for effort, $E = a(KLOC)^b$, and one for time, $D = c(E)^d$. The constants *a, b, c, d* depend on the project mode. An *organic* project is small and simple, built by a small experienced team in a familiar setting, so it has the smallest constants.

   **Why the other options are wrong**

   - **(b) 3.4(KLOC)^1.06** — no COCOMO mode uses these numbers.
   - **(c) 2.0(KLOC)^1.05** — the coefficient for organic is 2.4, not 2.0.
   - **(d) 2.4(KLOC)^1.07** — the exponent for organic is 1.05, not 1.07.

   **Remember for the exam**

   | Mode | a | b | c | d | Size range |
   |---|---|---|---|---|---|
   | Organic | 2.4 | 1.05 | 2.5 | 0.38 | 2–50 KLOC |
   | Semi-detached | 3.0 | 1.12 | 2.5 | 0.35 | 50–300 KLOC |
   | Embedded | 3.6 | 1.20 | 2.5 | 0.32 | over 300 KLOC |

   - Effort: $E = a(KLOC)^b$ in person-months; time: $D = c(E)^d$ in months.
   - The exponent *b* is always above 1, so effort grows faster than size (diseconomy of scale).

   </blockquote>
   </details>

9. **Estimation of size for a project is dependent on** *[nipu bhai mcq 402]*  
   (a) Cost  
   (b) Schedule  
   (c) Time  
   (d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above.** Size estimation does not depend on cost, schedule or time — it is the other way round: cost, schedule and time depend on size.

   *Size* is how big the software is, measured in lines of code (LOC) or function points (FP). Size is estimated from the requirements (the SRS) — what functions the system must have. Once size is known, effort is found from it, and then cost and schedule are found from effort. So size is the *input* to these estimates, not their result.

   **Why the other options are wrong**

   - **(a) Cost** — cost is calculated *from* size (and effort), so size cannot depend on it.
   - **(b) Schedule** — the schedule is planned after effort is known, which needs size first.
   - **(c) Time** — development time is derived from effort, for example $D = 2.5(E)^{0.38}$ for organic COCOMO.

   **Remember for the exam**

   - Estimation chain: **Requirements → Size → Effort → Cost and Schedule**.
   - Size measures: LOC/KLOC, Function Points, Feature Points, Use Case Points, Halstead length.
   - Size is the main input of COCOMO.
   - Function points are language-independent; LOC depends on the language.

   </blockquote>
   </details>

10. **In function point analysis, number of complexity adjustment factor is** *[nipu bhai mcq 402]*  
   (a) 10  
   (b) 14  
   (c) 20  
   (d) 12

   answer: b — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 14.** Function Point Analysis uses 14 complexity adjustment factors, also called *general system characteristics*.

   After the five functional units (EI, EO, EQ, ILF, EIF) are counted and weighted, we get the *Unadjusted Function Points (UFP)*. Then the analyst answers 14 questions about the system — for example, does it need data communication, distributed processing, high performance, online entry, reusability, easy installation? Each answer is rated from 0 (no influence) to 5 (essential). Their total, $\sum F_i$, ranges from 0 to 70 and is used to find the *Complexity Adjustment Factor (CAF)*.

   **Why the other options are wrong**

   - **(a) 10, (c) 20, (d) 12** — none matches the standard IFPUG / Albrecht list, which has exactly 14 factors.

   **Remember for the exam**

   - $CAF = 0.65 + 0.01 \times \sum F_i$
   - $\sum F_i$ ranges from 0 to 70, so CAF ranges from **0.65 to 1.35**.
   - $FP = UFP \times CAF$
   - Each factor is rated 0–5.
   - 5 functional units, 14 adjustment factors.
   - Do not confuse with Intermediate COCOMO, which has **15 cost drivers**.

   </blockquote>
   </details>

11. **COCOMO-II estimation model is based on** *[nipu bhai mcq 402]*  
   (a) Complex approach  
   (b) Algorithm approach  
   (c) Bottom up approach  
   (d) Top down approach

   answer: b — Algorithm approach  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Algorithm approach.** COCOMO-II is an *algorithmic* (parametric) cost model: it computes effort with mathematical formulas.

   An *algorithmic model* takes measurable inputs — size in KSLOC or function points, scale factors and effort multipliers — and puts them into fixed equations, such as $PM = A \times Size^E \times \prod EM_i$. The result is effort in person-months. Because the estimate comes from formulas built from data of past projects, COCOMO and COCOMO-II are the classic examples of algorithmic cost estimation.

   **Why the other options are wrong**

   - **(a) Complex approach** — not a recognised estimation technique.
   - **(c) Bottom up approach** — this means breaking the project into small tasks, estimating each, and adding them. It is a general strategy, not the basis of COCOMO-II.
   - **(d) Top down approach** — this means estimating the whole system first and then splitting it. Again a general strategy, not what COCOMO-II is built on.

   **Remember for the exam**

   | Technique | Idea |
   |---|---|
   | Algorithmic model (COCOMO, COCOMO-II, Putnam) | Formulas from past project data |
   | Expert judgement / Delphi | Ask experienced people |
   | Estimation by analogy | Compare with similar finished projects |
   | Top-down | Estimate the whole, then split |
   | Bottom-up | Estimate parts, then add |

   </blockquote>
   </details>

12. **Cost estimation for a project may include** *[nipu bhai mcq 402]*  
   (a) Software Cost  
   (b) Hardware Cost  
   (c) Personnel Costs  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A project's cost estimate includes software cost, hardware cost and personnel (people) cost.

   *Cost estimation* means predicting how much money the whole project will need. The main parts are:

   - **Personnel costs** — salaries of developers, testers and managers. This is usually the biggest part and is found from effort (person-months) × salary rate.
   - **Hardware costs** — computers, servers and network equipment needed to build and run the system.
   - **Software costs** — licences for tools, operating systems, databases and other software used.

   Other costs, such as travel, training and office space, are also added.

   **Why the other options are not enough alone**

   - **(a), (b), (c)** — each is only one part of the total cost, so none is complete on its own.

   **Remember for the exam**

   - Personnel cost is the **dominant** cost in most software projects.
   - Effort (person-months) is the base for personnel cost.
   - Cost estimation methods: algorithmic models (COCOMO), expert judgement, analogy, top-down, bottom-up, Parkinson's law, pricing to win.

   </blockquote>
   </details>

13. **In COCOMO model, if project size is typically 2-50 KLOC, then which mode is to be selected?** *[nipu bhai mcq 403]*  
   (a) Organic  
   (b) Semidetached  
   (c) Embedded  
   (d) None of the above

   answer: a — Organic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Organic.** In COCOMO, a project of about 2–50 KLOC is treated as an organic project.

   COCOMO puts every project in one of three *modes* (types). An **organic** project is small (2–50 KLOC), the problem is well understood, and a small experienced team builds it in a flexible setting — for example, a simple payroll system. **Semi-detached** projects are medium in size and experience. **Embedded** projects are large and must work under tight hardware, software or regulatory limits, like flight control software.

   ![Tree showing the three types of projects in the COCOMO model: Organic, Semi-detached and Embedded](images/software-engineering-cocomo-project-types.webp)
   *Figure: Types of projects in the COCOMO model. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) Semidetached** — used for about 50–300 KLOC.
   - **(c) Embedded** — used for over 300 KLOC and strict constraints.
   - **(d) None of the above** — wrong, because organic fits 2–50 KLOC.

   **Remember for the exam**

   | Mode | Size | Team | Effort $E = a(KLOC)^b$ |
   |---|---|---|---|
   | Organic | 2–50 KLOC | Small, experienced | $2.4(KLOC)^{1.05}$ |
   | Semi-detached | 50–300 KLOC | Mixed | $3.0(KLOC)^{1.12}$ |
   | Embedded | > 300 KLOC | Large, strict constraints | $3.6(KLOC)^{1.20}$ |

   </blockquote>
   </details>

14. **COCOMO-II was developed at** *[nipu bhai mcq 403]*  
   (a) University of Maryland  
   (b) University of Southern California  
   (c) IBM  
   (d) AT and T Bell labs

   answer: b — University of Southern California  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) University of Southern California.** COCOMO-II was developed by Barry Boehm and his team at the University of Southern California (USC).

   The original COCOMO (1981) was built for older waterfall-style projects. Newer projects used reuse, rapid application development, object-oriented methods and off-the-shelf components, so the old model fitted badly. Boehm moved to USC and, with its Center for Software Engineering, created **COCOMO II** (first described in 1995, book in 2000).

   **Why the other options are wrong**

   - **(a) University of Maryland** — known for other software engineering research (e.g. GQM by Victor Basili), not COCOMO-II.
   - **(c) IBM** — IBM is where Allan Albrecht created **function points**.
   - **(d) AT&T Bell Labs** — the home of UNIX and C, not COCOMO-II.

   **Remember for the exam**

   - COCOMO (1981): Barry Boehm, at TRW, book *Software Engineering Economics*.
   - COCOMO II: Barry Boehm, **USC**.
   - COCOMO II stages: Application Composition, Early Design, Post-Architecture.
   - COCOMO II sectors: End User Programming, Infrastructure, and intermediate sectors (Application Generators, Application Composition, System Integration).
   - Function points: Allan Albrecht, **IBM**, 1979.

   </blockquote>
   </details>

15. **Which one is not a Category of COCOMO-II?** *[nipu bhai mcq 403]*  
   (a) End User Programming  
   (b) Infrastructure Sector  
   (c) Requirement Sector  
   (d) System Integration

   answer: c — Requirement Sector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Requirement Sector.** COCOMO-II has no "requirement sector"; the other three options are real COCOMO-II categories.

   COCOMO-II divides the future software market into categories (sectors), so it can give the right kind of estimate for each:

   - **End User Programming** — users build small apps themselves with tools like spreadsheets or report generators.
   - **Infrastructure** — basic software others build on: operating systems, DBMS, user interface managers, networking.
   - **Intermediate sectors** — **Application Generators and Composition Aids**, **Application Composition**, and **System Integration** (large, highly embedded systems).

   ![Block diagram of COCOMO II sectors: End User Programming on the left, Application generators and composition aids, Application composition and System Integration in the middle, Infrastructure on the right](images/software-engineering-cocomo-ii-sub-models.jpg)
   *Figure: Categories (sub-models) of COCOMO II. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) End User Programming** — a real sector.
   - **(b) Infrastructure Sector** — a real sector.
   - **(d) System Integration** — a real (intermediate) sector.

   **Remember for the exam**

   - Infrastructure examples: OS, DBMS, compilers, networking — **not** application software like a result management system.
   - COCOMO-II has **3 stages**: Application Composition, Early Design, Post-Architecture.
   - Developed at the University of Southern California.

   </blockquote>
   </details>

16. **Which one is not infrastructure software?** *[nipu bhai mcq 403]*  
   (a) Operating system  
   (b) Database management system  
   (c) Compilers  
   (d) Result management system

   answer: d — Result management system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Result management system.** A result management system is application software for one business need, so it is not infrastructure software.

   In COCOMO-II, the *infrastructure sector* means software that provides the base on which other software is built and run. Examples are operating systems, database management systems (DBMS), user interface management systems, networking software and compilers. A *result management system* (for example, one that stores and publishes students' exam results) serves end users directly, so it belongs to the application side.

   **Why the other options are wrong**

   - **(a) Operating system** — manages hardware and runs all other programs; classic infrastructure.
   - **(b) Database management system** — stores and serves data for many applications; infrastructure.
   - **(c) Compilers** — translate source code for all programs; a system/infrastructure tool.

   **Remember for the exam**

   | Category | Examples |
   |---|---|
   | Infrastructure (system) software | OS, DBMS, compilers, networking, UI managers |
   | Application software | Payroll, result management, banking, library system |
   | End-user programming | Spreadsheets, report generators |

   - These sectors come from COCOMO-II (Boehm, USC).

   </blockquote>
   </details>

17. **How many stages are in COCOMO-11?** *[nipu bhai mcq 403]*  
   (a) 2  
   (b) 3  
   (c) 4  
   (d) 5

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 3.** COCOMO-II has three stages, each with its own estimation sub-model.

   COCOMO-II gives better estimates as the project moves forward and more is known:

   - **Stage I — Application Composition model:** used in the prototyping stage, when screens and reports are being built quickly. Size is measured in *object points*.
   - **Stage II — Early Design model:** used early, when requirements are known but the detailed design is not. Size is measured in *function points*.
   - **Stage III — Post-Architecture model:** used after the detailed architecture is ready. Size is in *source lines of code* or function points, with the full set of cost drivers.

   **Why the other options are wrong**

   - **(a) 2, (c) 4, (d) 5** — the standard COCOMO-II definition lists exactly three stages.

   **Remember for the exam**

   | Stage | Model | Used when | Size unit |
   |---|---|---|---|
   | I | Application Composition | Prototyping | Object points |
   | II | Early Design | Early design, little detail | Function points |
   | III | Post-Architecture | After architecture is set | KSLOC / FP |

   - Original COCOMO had 3 *levels* (Basic, Intermediate, Detailed) and 3 *modes* (Organic, Semi-detached, Embedded) — do not mix these with COCOMO-II's 3 *stages*.

   </blockquote>
   </details>

18. **Which one is not a stage of COCOMO-11?** *[nipu bhai mcq 403]*  
   (a) Application Composition estimation model  
   (b) Early design estimation model  
   (c) Post architecture estimation model  
   (d) Comprehensive cost estimation model

   answer: d — Comprehensive cost estimation model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Comprehensive cost estimation model.** There is no "comprehensive cost estimation model" stage in COCOMO-II.

   COCOMO-II estimates in three stages, giving more accurate numbers as the project becomes clearer:

   - **Application Composition estimation model** — for the prototyping stage.
   - **Early Design estimation model** — when requirements are known but the design is not detailed.
   - **Post-Architecture estimation model** — after the detailed architecture is fixed.

   The phrase "comprehensive cost estimation model" is a made-up distractor (it also appears as a wrong expansion of COCOMO).

   **Why the other options are wrong**

   - **(a) Application Composition estimation model** — real Stage I.
   - **(b) Early design estimation model** — real Stage II.
   - **(c) Post architecture estimation model** — real Stage III.

   **Remember for the exam**

   - COCOMO-II stages: **Application Composition → Early Design → Post-Architecture**.
   - Application Composition uses *object points*; Early Design uses *function points*; Post-Architecture uses *KSLOC or FP* plus 17 effort multipliers and 5 scale factors.
   - COCOMO = **Constructive** Cost Model (not Comprehensive, Complete or Common).

   </blockquote>
   </details>

19. **Three essential components of a software project plan are:** *[nipu bhai mcq 411]*  
   (a) Team structure, Quality assurance plans, Cost estimation.  
   (b) Cost estimation, Time estimation, Quality assurance plan.  
   (c) Cost estimation, Time estimation, Personnel estimation.  
   (d) Cost estimation, Personnel estimation, Team structure.

   answer: b — Cost estimation, Time estimation, Quality assurance plan.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cost estimation, Time estimation, Quality assurance plan.** This is the keyed answer in UGC NET CSE December 2004 (Paper II, Q42): a software project plan must say how much it will cost, how long it will take, and how quality will be assured.

   A *software project plan* is the document written before development starts. Its core is:

   - **Cost estimation** — how much money (and effort) the project needs.
   - **Time estimation** — the schedule: how many months, and when each milestone is due.
   - **Quality assurance (QA) plan** — the reviews, standards and tests used to make sure the product meets its quality goals.

   Other items such as team structure, staffing and risk plans are also included, but they support these three.

   **Why the other options are wrong**

   - **(a)** — drops time estimation, which every plan needs.
   - **(c)** — personnel estimation is part of cost/effort estimation; it misses the quality plan.
   - **(d)** — misses both time estimation and the quality plan.

   **Remember for the exam**

   - Project management "triple constraint": **cost, time (schedule), scope/quality**.
   - Typical plan contents: estimates (size, effort, cost, time), schedule, staffing/team structure, risk management, QA plan, configuration management plan.
   - Estimation order: size → effort → cost → schedule.

   </blockquote>
   </details>

20. **The Function Point (FP) metric is:** *[nipu bhai mcq 411]*  
   (a) Calculated from user requirements  
   (b) Calculated from lines of code  
   (c) Calculated from software's complexity assessment  
   (d) None of the above

   answer: c — Calculated from software's complexity assessment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Calculated from software's complexity assessment.** This is the keyed answer in UGC NET CSE December 2004 (Paper II, Q45). Following Pressman, the function point metric is computed from counts of the software's information domain *and* an assessment of its complexity.

   *Function points (FP)* measure size by the functionality the user gets. The steps are:

   - Count the five information-domain items — external inputs, outputs, inquiries, internal files and external interfaces.
   - Rate each item as simple, average or complex and multiply by its weight. This gives the *Unadjusted Function Points (UFP)*.
   - Rate 14 general system characteristics from 0 to 5 to get the *Complexity Adjustment Factor (CAF)*.
   - $FP = UFP \times CAF$.

   So complexity is assessed twice — in the weights and in the 14 factors — which is why the exam key picks (c).

   **Why the other options are wrong**

   - **(a) Calculated from user requirements** — partly true, since the counts are taken from the requirements, but the standard textbook definition stresses the complexity assessment, and the official key is (c). This is the main ambiguity in the question.
   - **(b) Calculated from lines of code** — wrong; FP is independent of LOC and of the programming language.
   - **(d) None of the above** — wrong, because (c) is correct.

   **Remember for the exam**

   - FP was proposed by Allan Albrecht (IBM, 1979).
   - 5 functional units, 14 adjustment factors, CAF from 0.65 to 1.35.
   - FP is language-independent and can be counted before coding starts.
   - FP can be converted to LOC using a language "backfiring" table.

   </blockquote>
   </details>

21. **Which one is measure of software complexity?** *[nipu bhai mcq 412]*  
   (a) Number of lines of code (LOC)  
   (b) Number of man years  
   (c) Number of function points (FP)  
   (d) All of the above

   answer: a — Number of lines of code (LOC)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Number of lines of code (LOC).** This is the keyed answer in UGC NET CSE June 2005 (Paper II, Q44): the more lines a program has, the harder it is to understand, test and maintain, so LOC is treated as a simple complexity measure.

   *Software complexity* means how hard a program is to understand and change. Many metrics try to capture it. The simplest is LOC — longer code generally holds more logic, more places for bugs, and needs more effort to maintain. Better complexity metrics include McCabe's cyclomatic complexity and Halstead's metrics.

   **Why the other options are wrong**

   - **(b) Number of man years** — this measures *effort* (how much work people did), not how complex the program is. A simple program can still take many man-years.
   - **(c) Number of function points** — FP is mainly a *size* measure of user functionality. Some sources also link it to complexity, which is why a few answer keys (such as Testbook) choose (d), but the UGC NET key gives (a).
   - **(d) All of the above** — cannot be right, because man-years is clearly not a complexity measure.

   **Remember for the exam**

   | Metric | Mainly measures |
   |---|---|
   | LOC / KLOC | Size (also used as a simple complexity measure) |
   | Function points | Size by functionality |
   | Man-months / man-years | Effort |
   | Cyclomatic complexity $V(G)$ | Control-flow complexity |
   | Halstead's metrics | Size, volume, difficulty, effort |

   </blockquote>
   </details>

22. **Function point metric of a software also depends on the:** *[nipu bhai mcq 412]*  
   (a) Number of function needed.  
   (b) Number of final users of the software.  
   (c) Number of external inputs and outputs.  
   (d) Time required for one set of output from a set of input data.

   answer: c — Number of external inputs and outputs.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Number of external inputs and outputs.** The function point count is built from the number of external inputs, external outputs and the other information-domain items.

   *Function points (FP)* measure size by the functionality seen by the user. They are counted from five items: external inputs (EI), external outputs (EO), external inquiries (EQ), internal logical files (ILF) and external interface files (EIF). Each count is multiplied by a weight (for example, an average EI is worth 4 and an average EO is worth 5) and the results are added. So the number of external inputs and outputs directly changes the FP value.

   **Why the other options are wrong**

   - **(a) Number of function needed** — too vague; FP does not simply count "functions" in the code.
   - **(b) Number of final users** — the number of people using the software does not change its function points.
   - **(d) Time required for one set of output** — this is *performance* (response time), not size.

   **Remember for the exam**

   | Item | Average weight |
   |---|---|
   | External Inputs (EI) | 4 |
   | External Outputs (EO) | 5 |
   | External Inquiries (EQ) | 4 |
   | Internal Logical Files (ILF) | 10 |
   | External Interface Files (EIF) | 7 |

   - $FP = UFP \times [0.65 + 0.01 \times \sum F_i]$, with 14 factors $F_i$ rated 0–5.

   </blockquote>
   </details>

23. **COCOMO model is used for:** *[nipu bhai mcq 413]*  
   (a) Product quality estimation  
   (b) Product complexity estimation  
   (c) Product cost estimation  
   (d) All of the above

   answer: c — Product cost estimation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Product cost estimation.** COCOMO is a model for estimating the cost of a software product — its effort, development time and staff.

   *COCOMO (Constructive Cost Model)*, by Barry Boehm (1981), takes the estimated size of the software in KLOC and the project mode, and puts them into formulas. The output is effort in person-months ($E = a(KLOC)^b$), development time in months ($D = c(E)^d$), and from these the average staff size and total cost. It does not measure the quality or the complexity of the product.

   **Why the other options are wrong**

   - **(a) Product quality estimation** — quality is checked with reviews, testing and quality models (like McCall or ISO 9126), not COCOMO.
   - **(b) Product complexity estimation** — complexity is measured with metrics like cyclomatic complexity. In Intermediate COCOMO, product complexity is only an *input* cost driver, not the output.
   - **(d) All of the above** — wrong, because COCOMO estimates only cost-related values.

   **Remember for the exam**

   - COCOMO outputs: **effort, development time, staff, cost**.
   - Main input: **size in KLOC**.
   - Levels: Basic, Intermediate (15 cost drivers), Detailed (phase-wise effort).
   - Modes: Organic, Semi-detached, Embedded.
   - COCOMO is an algorithmic (formula-based) model.

   </blockquote>
   </details>

24. **In software cost estimation, base estimation is related to:** *[nipu bhai mcq 414]*  
   (a) Cost of similar projects already completed.  
   (b) Cost of the base model of the present project.  
   (c) Cost of the project with the base minimum profit.  
   (d) Cost of the project under ideal situations.

   answer: a — Cost of similar projects already completed.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Cost of similar projects already completed.** A base estimate is made by looking at what similar, already finished projects actually cost (UGC NET CSE June 2008 key).

   When a new project starts, the most reliable starting point is real data. So the estimator finds earlier projects that were alike in size, domain and technology, takes their actual cost as the *base*, and then adjusts it up or down for the differences of the new project. This is the idea behind *estimation by analogy*.

   **Why the other options are wrong**

   - **(b) Cost of the base model of the present project** — there is no such "base model" in cost estimation.
   - **(c) Cost with the base minimum profit** — profit is a pricing decision, not part of estimating the cost.
   - **(d) Cost under ideal situations** — real projects never run in ideal situations, so this would give a too-low estimate.

   **Remember for the exam**

   | Technique | Based on |
   |---|---|
   | Analogy / base estimate | Actual cost of similar finished projects |
   | Expert judgement / Delphi | Opinions of experienced people |
   | Algorithmic (COCOMO) | Formulas from size and cost drivers |
   | Parkinson's law | Work expands to fill available time and money |
   | Pricing to win | What the customer is willing to pay |

   </blockquote>
   </details>

25. **Recorded software attributes can be used in the following endeavors:** *[nipu bhai mcq 414]*  
   (i) Cost and schedule estimates.
   (ii) Software product reliability predictions.
   (iii) Managing the development process.
   (iv) No where

   (a) (i), (ii) and (iv)  
   (b) (ii), (iii) and (iv)  
   (c) (i), (ii) and (iii)  
   (d) (i), (ii), (iii) and (iv)

   answer: c — (i), (ii) and (iii)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) (i), (ii) and (iii).** Recorded software attributes are used for cost and schedule estimates, reliability predictions, and managing the development process (UGC NET CSE December 2009 key).

   *Software attributes* are measured facts about software and its development, such as size, effort spent, number of defects, and time taken. When an organisation records these for past projects, it builds a history. That history helps in three ways:

   - **(i) Cost and schedule estimates** — past effort and size data help predict new projects.
   - **(ii) Reliability predictions** — past defect data help predict how many failures a new product may have.
   - **(iii) Managing the development process** — comparing actual data with plans shows where the process needs control or improvement.

   **Why the other options are wrong**

   - **(a), (b), (d)** — each includes **(iv) "No where"**, which is false. Recorded data are clearly useful.

   **Remember for the exam**

   - "You can't control what you can't measure" — Tom DeMarco.
   - Software measurement is used to: indicate product quality, track progress, assess productivity, and form a baseline for estimation and prediction.
   - Metric types: **product** (size, complexity), **process** (defect rate, effort), **project** (cost, schedule).

   </blockquote>
   </details>

26. **The COCOMO model was introduced in the book title "Software Engineering Economics" authorised by** *[nipu bhai mcq 415]*  
   (a) Abraham Silberschatz  
   (b) Barry Boehm  
   (c) C. J. Date  
   (d) D.E. Knuth

   answer: b — Barry Boehm  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Barry Boehm.** COCOMO was introduced in Barry Boehm's 1981 book *Software Engineering Economics*.

   In that book, Boehm presented COCOMO (Constructive Cost Model) using data from 63 projects at TRW. It gave formulas to estimate effort and schedule from the size of the software. The book became a classic text on software cost estimation. (The question says "authorised", but it means *authored*.)

   **Why the other options are wrong**

   - **(a) Abraham Silberschatz** — co-author of *Operating System Concepts* and *Database System Concepts*.
   - **(c) C. J. Date** — author of *An Introduction to Database Systems*; known for relational database theory.
   - **(d) D. E. Knuth** — author of *The Art of Computer Programming*; creator of TeX.

   **Remember for the exam**

   | Author | Famous work |
   |---|---|
   | Barry Boehm | *Software Engineering Economics* (COCOMO, 1981); Spiral model |
   | Abraham Silberschatz | *Operating System Concepts* |
   | C. J. Date | *An Introduction to Database Systems* |
   | Donald Knuth | *The Art of Computer Programming*; TeX |
   | Frederick Brooks | *The Mythical Man-Month* (Brooks' law) |
   | Roger Pressman | *Software Engineering: A Practitioner's Approach* |

   </blockquote>
   </details>

27. **McCabe's cyclomatic metric V(G) of a graph G with n vertices, e edges and p connected component is** *[nipu bhai mcq 416]*  
   (a) e  
   (b) n  
   (c) e – n + p  
   (d) e – n + 2p

   answer: d — e – n + 2p  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) e – n + 2p.** McCabe's cyclomatic complexity of a flow graph is $V(G) = e - n + 2p$.

   *Cyclomatic complexity*, proposed by Thomas McCabe in 1976, counts the number of *linearly independent paths* through a program. It is computed on the program's *control flow graph*, where each node is a block of statements and each edge shows that control can pass from one block to the next. Here *e* is the number of edges, *n* the number of nodes, and *p* the number of connected components (for one program or function, $p = 1$, so $V(G) = e - n + 2$).

   ![Flowchart: Start, A = 10, decision B > C with Yes branch A = B and No branch A = C, both joining Print A, B, C, then Stop](images/software-engineering-cyclomatic-complexity-control-flow-graph.webp)
   *Figure: Control flow graph with one if-else decision. Source: GeeksforGeeks.*

   Worked example from the figure: 7 nodes and 7 edges, so $V(G) = 7 - 7 + 2 = 2$. The two paths are the "Yes" branch and the "No" branch.

   **Why the other options are wrong**

   - **(a) e** and **(b) n** — just counting edges or nodes ignores the structure.
   - **(c) e – n + p** — this is the form used only when the exit node is joined back to the entry (a strongly connected graph), not McCabe's standard formula.

   **Remember for the exam**

   - $V(G) = e - n + 2p$
   - $V(G) = P + 1$, where *P* = number of predicate (decision) nodes.
   - $V(G)$ = number of regions of a planar flow graph.
   - A program with no decision has $V(G) = 1$; one `if` gives 2.
   - $V(G)$ = minimum number of test cases for basis path testing.
   - $V(G) > 10$ is usually considered too complex.

   </blockquote>
   </details>

28. **Software measurement is useful to** *[nipu bhai mcq 418]*  
   (a) indicate quality of the product  
   (b) track progress  
   (c) form a baseline for estimation and prediction  
   (d) all of the above.

   answer: d — all of the above.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the above.** Software measurement helps show product quality, track progress, and build a baseline for future estimates and predictions.

   *Software measurement* means giving numbers to features of the software and its development — for example size (LOC, function points), defects found, effort spent, and time taken. These numbers are useful in many ways:

   - **Indicate product quality** — defect density (defects per KLOC) and complexity show how good the product is.
   - **Track progress** — comparing actual work done against the plan shows if the project is on time and on budget.
   - **Form a baseline** — data from finished projects become the base for estimating and predicting new ones.

   **Why the other options are not enough alone**

   - **(a), (b), (c)** — each is a correct use, but only one of several, so "all of the above" is the complete answer.

   **Remember for the exam**

   | Metric type | Measures | Examples |
   |---|---|---|
   | Product metrics | The software itself | LOC, FP, cyclomatic complexity, defect density |
   | Process metrics | The development process | Defect removal efficiency, effort per phase |
   | Project metrics | The project | Cost, schedule, staff, productivity |

   - Direct measures: LOC, effort, defects. Indirect measures: quality, reliability, maintainability.

   </blockquote>
   </details>

29. **The activity that distributes estimated effort across the planned project duration by allocating the effort to specific software developing tasks is ________.** *[nipu bhai mcq 420]*  
   (a) Project scheduling  
   (b) Detailed schedule  
   (c) Macroscopic schedule  
   (d) None of the mentioned

   answer: a — Project scheduling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Project scheduling.** Project scheduling is the activity that takes the total estimated effort and spreads it over the project's planned time, by giving that effort to specific software tasks.

   **Why it is right**

   First the team *estimates* how much work the project needs (for example, 60 person-months). That number alone does not tell anyone what to do on Monday. **Project scheduling** turns the estimate into a plan: it breaks the work into tasks, decides who does each task, in what order, and by which date. Pressman defines scheduling in exactly these words — distributing estimated effort across the planned duration by allocating it to specific tasks.

   Scheduling happens at two levels:
   - **Macroscopic schedule** — made early in planning; shows only the big framework activities and their dates.
   - **Detailed schedule** — made later; each big activity is broken into small tasks with owners and dates.

   **Why the other options are wrong**
   - (b) A *detailed schedule* is one output of scheduling, not the whole activity.
   - (c) A *macroscopic schedule* is the rough, early output of scheduling, not the activity itself.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**
   - Estimation answers "how much effort?"; scheduling answers "who does what, and when?"
   - Common scheduling tools: **Gantt chart** (time bars), **PERT chart** and **CPM** (task network, critical path).
   - **Critical path** = the longest chain of dependent tasks; any delay on it delays the whole project.
   - **40-20-40 rule**: about 40% effort for analysis and design, 20% for coding, 40% for testing.
   - Basic principles of scheduling: compartmentalization, interdependency, time allocation, effort validation, defined responsibilities, defined outcomes, defined milestones.

   </blockquote>
   </details>

30. **Who proposed Function Points?** *[nipu bhai mcq 422]*  
   (a) Albrecht  
   (b) Jacobson  
   (c) Boehm  
   (d) Booch

   answer: a — Albrecht  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Albrecht.** Allan J. Albrecht of IBM proposed Function Points in 1979, in his paper *Measuring Application Development Productivity*.

   **Why it is right**

   A **Function Point (FP)** is a unit that measures the *size* of software by the functions it gives to the user, not by the number of code lines. Because it does not depend on the programming language, the same program gets the same FP count in C or in Java. Albrecht introduced it at IBM in 1979. Later, the **IFPUG** (International Function Point Users Group, 1986) took over and standardised the counting rules.

   FP counting looks at five kinds of functional units:

   ![Diagram showing the five function point units: user inputs and outputs, user inquiries, internal logical files inside the system and external interface files of another application](images/software-engineering-function-point-functional-units.webp)
   *Figure: Functional units counted in Function Point Analysis. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b) **Ivar Jacobson** introduced *use cases* and was one of the creators of UML.
   - (c) **Barry Boehm** proposed the **COCOMO** model (1981) and the **Spiral model** (1986).
   - (d) **Grady Booch** created the Booch method of object-oriented design and co-created UML.

   **Remember for the exam**

   | Unit | Meaning |
   |---|---|
   | EI | External Input |
   | EO | External Output |
   | EQ | External Inquiry |
   | ILF | Internal Logical File |
   | EIF | External Interface File |

   - Formula: $FP = UFP \times CAF$, where $CAF = 0.65 + 0.01 \times \sum F_i$.
   - There are **14** general system characteristics, each rated 0 to 5, so $\sum F_i$ is 0 to 70 and CAF is 0.65 to 1.35.
   - FP is language-independent; **LOC** (lines of code) is language-dependent.

   </blockquote>
   </details>

31. **What is the full form of the "COCOMO" model?** *[nipu bhai mcq 423]*  
   (a) Cost Constructive Estimation Model  
   (b) Constructive Cost Estimation Model  
   (c) Constructive Case Estimation Model  
   (d) Constructive Cost Estimating Model

   answer: b — Constructive Cost Estimation Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Constructive Cost Estimation Model.** COCOMO is short for **CO**nstructive **CO**st **MO**del; many textbooks and MCQ books write it as "Constructive Cost Estimation Model", which is option (b).

   **Why it is right**

   COCOMO was proposed by **Barry Boehm** in **1981** in his book *Software Engineering Economics*. It is a *regression model*: Boehm studied 63 past projects and found formulas that predict effort and time from the size of the software in **KLOC** (thousands of lines of code). The word "Constructive" means the model is open — you can see how each factor changes the estimate.

   Basic COCOMO formulas:
   - Effort $E = a \times (KLOC)^b$ person-months
   - Development time $T = c \times E^d$ months
   - Average staff $= E / T$

   **Why the other options are wrong**
   - (a) "Cost Constructive" puts the words in the wrong order.
   - (c) "Case" is not part of the name; the model is about *cost*.
   - (d) "Estimating" is a near-miss spelling; the accepted expansion in exam books is "Estimation".

   **Remember for the exam**

   | Project type | Size (typical) | a | b | c | d |
   |---|---|---|---|---|---|
   | Organic | 2–50 KLOC, small skilled team | 2.4 | 1.05 | 2.5 | 0.38 |
   | Semi-detached | 50–300 KLOC, mixed team | 3.0 | 1.12 | 2.5 | 0.35 |
   | Embedded | 300+ KLOC, tight constraints | 3.6 | 1.20 | 2.5 | 0.32 |

   - Three levels: **Basic**, **Intermediate** (adds 15 cost drivers, EAF), **Detailed** (cost drivers per phase/module).
   - **COCOMO II** (1995/2000) has three sub-models: Application Composition, Early Design, Post-Architecture.

   </blockquote>
   </details>

32. **________ is an indirect measure of software development process.** *[nipu bhai mcq 424]*  
   (a) Cost  
   (b) Effort Applied  
   (c) Efficiency  
   (d) All of the mentioned

   answer: c — Efficiency  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Efficiency.** Efficiency cannot be counted directly; it has to be worked out from other numbers, so it is an *indirect* measure. Cost and effort are *direct* measures.

   **Why it is right**

   In software metrics there are two kinds of measures:
   - A **direct measure** is something you can count or read straight away, like money spent, person-hours worked or lines of code written.
   - An **indirect measure** is a quality you cannot count directly. You calculate or judge it from other direct numbers.

   Pressman says the direct measures of the software process are **cost and effort applied**. Qualities such as **efficiency**, quality, reliability and maintainability are indirect: to know how efficient a process was, you must compare outputs (e.g. defects found, size delivered) with inputs (effort, cost).

   **Why the other options are wrong**
   - (a) **Cost** is a direct measure — you can read it from the accounts.
   - (b) **Effort applied** is a direct measure — you count person-months or hours.
   - (d) "All of the mentioned" is wrong because (a) and (b) are direct. (Some quiz sites mark (d), but the standard textbook split makes (c) the answer.)

   **Remember for the exam**

   | Direct measures | Indirect measures |
   |---|---|
   | Cost, effort applied | Efficiency |
   | Lines of code (LOC) | Functionality |
   | Execution speed | Quality |
   | Memory size | Complexity |
   | Defects reported in a time period | Reliability, maintainability |

   - **Size-oriented metrics** are based on LOC; **function-oriented metrics** are based on Function Points.
   - Process metrics improve the process over the long term; project metrics help manage the current project.

   </blockquote>
   </details>

33. **Which of the following is a systematic attempt to specify threats to the project plan?** *[nipu bhai mcq 428]*  
   (a) Risk identification  
   (b) Performance risk  
   (c) Support risk  
   (d) Risk projection

   answer: a — Risk identification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Risk identification.** Pressman defines *risk identification* as "a systematic attempt to specify threats to the project plan" — threats to estimates, schedule, resource loading and so on.

   **Why it is right**

   A **risk** is a possible future problem. It has two features: *uncertainty* (it may or may not happen) and *loss* (if it happens, something bad follows). Risk management has a fixed order of steps, and **risk identification** is the first one. Here the team looks at the project plan and the scope and lists every threat it can find — for example, "the key developer may leave" or "the customer may change requirements". Only known and predictable risks can be written down, so this list is the first step to avoiding or controlling them. A *risk item checklist* is a common tool for this step.

   **Why the other options are wrong**
   - (b) **Performance risk** is a *type* of risk: the doubt that the product will meet its requirements and fit its purpose.
   - (c) **Support risk** is another *type* of risk: the doubt that the software will be easy to correct, adapt and improve.
   - (d) **Risk projection** (also called risk estimation) comes *after* identification. It rates each risk by its probability and the impact of its consequences.

   **Remember for the exam**
   - Order of steps: **Identification → Projection/Analysis → Planning (RMMM) → Monitoring**.
   - **RMMM** = Risk Mitigation, Monitoring and Management.
   - Risk categories: **project risks** (budget, schedule, staff), **technical risks** (design, implementation, interface), **business risks** (building a product no one wants, losing management support).
   - Risk components (Pressman): **performance, cost, support, schedule**.
   - **Risk exposure** $RE = P \times C$ (probability × cost of the loss).
   - **Reactive** strategy = fix it when it happens; **proactive** strategy = plan before it happens.

   </blockquote>
   </details>

## Software Requirements Engineering (32)

1. **Which one is not a step of requirement engineering?** *[nipu bhai mcq 399]*  
   (a) Requirements elicitation  
   (b) Requirements analysis  
   (c) Requirements design  
   (d) Requirements documentation

   answer: c — Requirements design  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Requirements design.** Requirements engineering finds, writes down and checks *what* the system must do. Design is a later, separate phase, so "requirements design" is not one of its steps.

   **Why it is right**

   **Requirements engineering** is the process of finding out what the customer needs, writing it clearly in a document, and keeping that document correct over time. Its main steps are shown below:

   ![Requirements engineering process as a staircase of steps: feasibility study, requirements elicitation, requirements specification, requirements verification and validation, requirements management](images/software-engineering-requirements-engineering-process.webp)
   *Figure: Steps of the requirements engineering process. Source: GeeksforGeeks.*

   Many books also add **requirements analysis** (studying and negotiating the gathered needs) and **requirements documentation** (writing the SRS). *Design* — deciding *how* to build the system — begins only after the requirements are fixed.

   **Why the other options are wrong**
   - (a) **Requirements elicitation** is a real step: collecting requirements from users and stakeholders.
   - (b) **Requirements analysis** is a real step: checking the gathered needs for conflicts, gaps and feasibility.
   - (d) **Requirements documentation** is a real step: writing the requirements into the SRS.

   **Remember for the exam**
   - Full order: **Feasibility study → Elicitation → Analysis → Specification/Documentation → Validation → Management**.
   - Output of the requirements phase = **SRS** (Software Requirements Specification).
   - Elicitation techniques: interviews, brainstorming, FAST, QFD, use case approach.
   - Analysis tools: DFD, data dictionary, ER diagram.
   - Validation method: requirements **review**, prototyping, test-case generation.

   </blockquote>
   </details>

2. **Requirements elicitation means-** *[nipu bhai mcq 400]*  
   (a) Gathering of requirements.  
   (b) Capturing of requirements  
   (c) Understanding of requirements  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Requirements elicitation means gathering, capturing and understanding the requirements from the customer and users.

   **Why it is right**

   To **elicit** means to draw something out. In requirements elicitation, the analyst draws out the needs of the people who will use or pay for the system (the *stakeholders*). It is not just collecting a list. The analyst must:
   - **gather** requirements by talking to users and studying documents,
   - **capture** them in notes, models or use cases so they are not lost,
   - **understand** them, because users often say things vaguely or leave things out.

   So all three words describe parts of elicitation. This is the hardest step of requirements engineering, because users may not know exactly what they want, may use different words than developers, and may change their minds.

   **Why the other options are wrong**
   - (a), (b) and (c) are each only one part of elicitation. Picking only one leaves out the other two, so "All of the above" is the full answer.

   **Remember for the exam**
   - Elicitation comes right after the feasibility study and before analysis.
   - Main techniques: **interviews** (open-ended or structured), **brainstorming**, **FAST** (Facilitated Application Specification Technique), **QFD** (Quality Function Deployment), **use case approach** (Ivar Jacobson).
   - Other aids: questionnaires, observation, prototyping, workshops.
   - Common problems: problems of **scope**, problems of **understanding**, and problems of **volatility** (requirements change).

   </blockquote>
   </details>

3. **SRS stands for** *[nipu bhai mcq 400]*  
   (a) Software requirements specification  
   (b) System requirements specification  
   (c) Systematic requirements specifications  
   (d) None of the above

   answer: a — Software requirements specification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Software requirements specification.** SRS stands for **Software Requirements Specification**.

   **Why it is right**

   An **SRS** is the formal document produced at the end of the requirements phase. It lists everything the software must do (functional requirements) and the qualities it must have (non-functional requirements, such as speed and security). Both the customer and the developer read and agree on it, so it acts like a contract between them.

   **Why the other options are wrong**
   - (b) A **System** Requirements Specification (SyRS) is a different document. It covers the whole system — hardware, software and people — not only the software.
   - (c) "Systematic requirements specifications" is not a standard term.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**
   - IEEE standard for SRS: **IEEE Std 830-1998** (now replaced by ISO/IEC/IEEE 29148).
   - An SRS says **what** the system does, not **how**.
   - Good SRS qualities: correct, unambiguous, complete, consistent, ranked for importance, verifiable, modifiable, traceable.
   - Related short forms: **DFD** = Data Flow Diagram, **ERD** = Entity Relationship Diagram, **FAST** = Facilitated Application Specification Technique, **QFD** = Quality Function Deployment.

   </blockquote>
   </details>

4. **SRS document is for** *[nipu bhai mcq 400]*  
   (a) "What" of a system?  
   (b) How to design the system?  
   (c) Costing and scheduling of a system  
   (d) System's requirement

   answer: a — "What" of a system?  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) "What" of a system.** An SRS describes *what* the system must do, not *how* it will be built.

   **Why it is right**

   The **SRS (Software Requirements Specification)** is written before design starts. At that time the team should only agree on the system's behaviour — its inputs, outputs, functions and constraints. Decisions about classes, databases, algorithms or screens belong to the design phase. Keeping the SRS free of design choices is called **design independence**. It leaves designers free to pick the best solution later.

   **Why the other options are wrong**
   - (b) "How to design the system" is the job of the **design document** (SDD), made in the design phase.
   - (c) Cost and schedule belong to the **project plan**, made through estimation and scheduling.
   - (d) "System's requirement" sounds close, but the textbook answer is the sharper idea that the SRS states the *what*, not the *how*. Also, the full system's requirements (hardware + software) go into a system specification, not the software SRS.

   **Remember for the exam**

   | Document | Answers |
   |---|---|
   | SRS | **What** the software must do |
   | Design document | **How** it will be built |
   | Project plan | **When** and **how much** (schedule, cost) |
   | Test plan | How it will be checked |

   - An SRS is the basis of agreement between client and supplier, and the reference for validating the final product.

   </blockquote>
   </details>

5. **Requirements review process is carried out to** *[nipu bhai mcq 400]*  
   (a) Spend time in requirements gathering  
   (b) Improve the quality of SRS  
   (c) Document the requirements  
   (d) None of the above

   answer: b — Improve the quality of SRS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Improve the quality of SRS.** A requirements review is held to find and fix errors in the SRS, so that the document becomes better before design begins.

   **Why it is right**

   A **requirements review** is a meeting where people from both sides — customer, users and developers — read the SRS carefully, line by line. They look for:
   - requirements that are **missing** (incomplete),
   - requirements that **contradict** each other (inconsistent),
   - requirements that can be read in two ways (**ambiguous**),
   - requirements that cannot be tested (**not verifiable**).

   Fixing a mistake in the SRS is very cheap. Fixing the same mistake after coding or delivery can cost many times more. So the review is a **validation** step that raises the quality of the SRS.

   **Why the other options are wrong**
   - (a) The goal is not to spend time on gathering; gathering is done by *elicitation*, before the review.
   - (c) Documenting is done in the *specification* step; the review checks the document after it is written.
   - (d) Wrong, because (b) is correct.

   **Remember for the exam**
   - Requirements **validation** techniques: **reviews/inspections**, **prototyping**, **test-case generation**, and checklists.
   - **Validation** = "Are we building the right product?"; **Verification** = "Are we building the product right?"
   - The earlier an error is found, the cheaper it is to fix.

   </blockquote>
   </details>

6. **Which one of the statements is not correct during requirements engineering?** *[nipu bhai mcq 400]*  
   (a) Requirements are difficult to uncover  
   (b) Requirements are subject to change  
   (c) Requirements should be consistent  
   (d) Requirements are always precisely known

   answer: d — Requirements are always precisely known  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Requirements are always precisely known.** This statement is false. In real projects requirements are rarely known exactly at the start.

   **Why it is right**

   Users often know their problem but not the exact solution. They may describe needs in vague words, forget important points, or think of new needs after seeing an early version. Business rules and laws also change while the project runs. For these reasons requirements are hard to discover and keep changing — which is exactly why models such as prototyping, incremental and agile development exist.

   **Why the other options are wrong** (they are all true statements)
   - (a) "Requirements are difficult to uncover" — true; users may not state hidden or obvious needs.
   - (b) "Requirements are subject to change" — true; this is called *requirements volatility*.
   - (c) "Requirements should be consistent" — true; no two requirements in the SRS should contradict each other.

   **Remember for the exam**
   - Problems of elicitation (Pressman): **scope**, **understanding**, **volatility**.
   - Changing requirements are handled by **requirements management** and **change control**.
   - When requirements are unclear, use the **prototyping model**; when they change often, use **agile** or **incremental** models.
   - Waterfall works best when requirements are well understood and stable.

   </blockquote>
   </details>

7. **Which one is not a type of requirements?** *[nipu bhai mcq 400]*  
   (a) Known requirements  
   (b) Unknown requirements  
   (c) Undreamt requirements  
   (d) Complex requirements

   answer: d — Complex requirements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Complex requirements.** Requirements are classified by how visible they are to the stakeholders — known, unknown and undreamt. "Complex requirements" is not one of these types.

   **Why it is right**

   Some requirements are easy to see and some are hidden. Requirements engineering books (e.g. K.K. Aggarwal) group them like this:
   - **Known requirements** — the stakeholder already knows and states them, e.g. "the system must print a receipt".
   - **Unknown requirements** — the stakeholder does not mention them now, because they forgot or think them obvious, but they are needed and will appear later.
   - **Undreamt requirements** — the stakeholder has not even imagined them because of limited knowledge of what is possible; they come up only later.

   This tells analysts to look beyond what users say, because the unknown and undreamt ones cause surprises later.

   **Why the other options are wrong**
   - (a) **Known** requirements are a real type.
   - (b) **Unknown** requirements are a real type.
   - (c) **Undreamt** requirements are a real type.
   - (d) "Complex" describes difficulty, not a requirement type.

   **Remember for the exam**
   - Another common split: **functional** (what the system does) vs **non-functional** (how well it does it — performance, reliability, security).
   - QFD (Quality Function Deployment) groups requirements as **normal**, **expected** and **exciting**.
   - Kano model idea: expected needs cause anger when missing; exciting needs cause delight when present.

   </blockquote>
   </details>

8. **Which one is not a requirements elicitation technique?** *[nipu bhai mcq 400]*  
   (a) Interviews  
   (b) The use case approach  
   (c) FAST  
   (d) Data flow diagram

   answer: d — Data flow diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Data flow diagram.** A DFD is an *analysis/modelling* tool that shows how data moves through a system; it is not a technique for gathering requirements from people.

   **Why it is right**

   **Requirements elicitation techniques** are ways to get information *from stakeholders*. The well-known ones are shown below:

   ![Five requirements elicitation techniques: interviews, brainstorming sessions, facilitated application specification technique, quality function deployment and use case approach](images/software-engineering-requirement-elicitation-techniques.webp)
   *Figure: Requirements elicitation techniques. Source: GeeksforGeeks.*

   A **Data Flow Diagram (DFD)** is drawn *after* the requirements are gathered, during *analysis*, to model the processes, data stores and data flows. So it belongs to requirements analysis, not elicitation.

   **Why the other options are wrong**
   - (a) **Interviews** are the most common elicitation technique (open-ended or structured).
   - (b) The **use case approach** (Ivar Jacobson) captures requirements as actor–system interactions.
   - (c) **FAST** (Facilitated Application Specification Technique) is a joint team workshop of customers and developers.

   **Remember for the exam**
   - Elicitation techniques: Interviews, Brainstorming, FAST, QFD, Use case approach (also questionnaires, observation, prototyping).
   - Analysis/modelling tools: **DFD**, **data dictionary**, **ER diagram**, decision tables, state diagrams.
   - Brainstorming has a *facilitator*; ideas are not criticised during the session.

   </blockquote>
   </details>

9. **FAST stands for** *[nipu bhai mcq 400]*  
   (a) Functional Application Specification Technique  
   (b) Fast Application Specification Technique  
   (c) Facilitated Application Specification Technique  
   (d) None of the above

   answer: c — Facilitated Application Specification Technique  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Facilitated Application Specification Technique.** FAST is a team-based workshop where customers and developers meet, guided by a facilitator, to build a shared list of requirements.

   **Why it is right**

   Customers and developers often think differently: customers describe problems, developers think in solutions. This creates an *expectation gap*. **FAST** closes that gap. Its main rules are:
   - A neutral **facilitator** (a moderator) runs the meeting.
   - Both customers and developers attend and work as one team.
   - Before the meeting, each person makes lists of objects around the system, objects the system produces, objects it uses, and services/functions.
   - In the meeting the lists are combined, duplicates are removed, and a **draft specification** is produced.

   **Why the other options are wrong**
   - (a) "Functional Application Specification Technique" — wrong first word; the key idea is a *facilitated* (moderated) session.
   - (b) "Fast Application…" repeats the acronym; it is not the real expansion.
   - (d) Wrong, because (c) is correct.

   **Remember for the exam**
   - FAST is similar to **JAD** (Joint Application Development) and to brainstorming.
   - **QFD** = Quality Function Deployment (normal, expected, exciting requirements).
   - **Use case approach** = Ivar Jacobson.
   - In brainstorming, all ideas are welcome and nobody criticises ideas during the session.

   </blockquote>
   </details>

10. **QFD in requirement engineering stands for** *[nipu bhai mcq 400]*  
   (a) Quality function design  
   (b) Quality factor design  
   (c) Quality function development  
   (d) Quality function deployment

   answer: d — Quality function deployment  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Quality function deployment.** In requirements engineering, QFD stands for **Quality Function Deployment** — a technique that turns customer needs into technical requirements.

   **Why it is right**

   **QFD** began in Japan (Yoji Akao, late 1960s) for manufacturing and was later used in software. Its main idea: **customer satisfaction comes first**. The voice of the customer is "deployed" (spread) into every technical decision. It uses a matrix called the **House of Quality** to link each customer need to the technical features that satisfy it.

   QFD sorts customer requirements into three groups:
   - **Normal requirements** — goals the customer states openly, e.g. "enter marks and calculate results".
   - **Expected requirements** — so obvious that the customer does not say them, but is very unhappy if they are missing, e.g. protection from unauthorised access.
   - **Exciting requirements** — beyond what the customer expects; they delight the user when present.

   **Why the other options are wrong**
   - (a) and (b) use "design", and (b) uses "factor" — QFD is about deploying functions, not designing.
   - (c) "Development" is a near-miss; the correct word is **deployment**.

   **Remember for the exam**
   - QFD is a requirements **elicitation** technique.
   - Three QFD requirement types: **Normal, Expected, Exciting** (no "abnormal").
   - QFD matrix = **House of Quality**.
   - QFD is based on the **Kano model** idea of basic, performance and delight needs.

   </blockquote>
   </details>

11. **Which is not a type of requirements under quality function deployment?** *[nipu bhai mcq 400]*  
   (a) Normal requirements  
   (b) Abnormal requirements  
   (c) Expected requirements  
   (d) Exciting requirements

   answer: b — Abnormal requirements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Abnormal requirements.** QFD has only three types of requirements — normal, expected and exciting. There is no "abnormal" type.

   **Why it is right**

   **Quality Function Deployment (QFD)** is a technique that keeps customer satisfaction at the centre of requirements work. It classifies customer requirements like this:

   | QFD type | Also called | Meaning | Example (result system) |
   |---|---|---|---|
   | Normal | Performance requirements | Stated goals of the customer | Enter marks, calculate results |
   | Expected | Basic requirements | So obvious the customer does not say them; their absence causes strong dissatisfaction | Protection from unauthorised access |
   | Exciting | Delightful requirements | Go beyond expectations; delight the user | Auto backup and shutdown on a break-in attempt |

   **Why the other options are wrong**
   - (a) **Normal** requirements are a real QFD type.
   - (c) **Expected** requirements are a real QFD type.
   - (d) **Exciting** requirements are a real QFD type.

   **Remember for the exam**
   - QFD = **Quality Function Deployment**; its matrix is the **House of Quality**.
   - Its idea comes from the **Kano model** (basic / performance / delight).
   - Other requirement classifications: known / unknown / undreamt; functional / non-functional.
   - QFD is an **elicitation** technique, along with interviews, brainstorming, FAST and use cases.

   </blockquote>
   </details>

12. **Use case approach was developed by** *[nipu bhai mcq 400]*  
   (a) I. Jacobson and others  
   (b) J.D. Musa and others  
   (c) B. Little wood  
   (d) None of the above

   answer: a — I. Jacobson and others  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) I. Jacobson and others.** The use case approach was introduced by **Ivar Jacobson** (first presented at OOPSLA in 1987, and popularised in his 1992 book *Object-Oriented Software Engineering: A Use Case Driven Approach*).

   **Why it is right**

   A **use case** describes one way a user gets something done with the system, written as a sequence of steps between an **actor** and the system. An **actor** is anyone or anything outside the system that interacts with it — a person, another system or a device. The use case approach shows *what* the system does, not *how*, so it is a good way to capture **functional requirements**. Jacobson later joined Booch and Rumbaugh to create **UML**, where the use case diagram became standard.

   **Why the other options are wrong**
   - (b) **J.D. Musa** is known for **software reliability** models (Musa's basic execution time model).
   - (c) **B. Littlewood** is also a **software reliability** researcher (Littlewood–Verrall model).
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**
   - Use case diagram symbols: **actor** = stick figure, **use case** = oval, **system boundary** = rectangle, relationships = lines (with «include» / «extend»).
   - **Primary actor** = needs the system's help to reach a goal; **secondary actor** = the system needs its help.
   - **Three Amigos of UML**: Grady Booch, James Rumbaugh, Ivar Jacobson.
   - Function points = Albrecht; COCOMO and Spiral model = Boehm.

   </blockquote>
   </details>

13. **Context diagram explains** *[nipu bhai mcq 401]*  
   (a) The overview of the system  
   (b) The internal view of the system  
   (c) The entities of the system  
   (d) None of the above

   answer: a — The overview of the system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The overview of the system.** A context diagram (the level-0 DFD) shows the whole system as one single process and only its links with the outside world, so it gives an overview.

   **Why it is right**

   A **context diagram** is the top level of a Data Flow Diagram. It draws:
   - the whole system as **one process** (one bubble or box),
   - the **external entities** — people or systems outside it that send or receive data,
   - the main **data flows** between them.

   It hides everything inside the system. That is why it shows the *overview* or *boundary* of the system, not its internal working.

   ![Level 0 DFD of a railway reservation system: one central process connected to the external entities Passenger, Reservation and Train Schedule](images/software-engineering-dfd-level-0-context-diagram.webp)
   *Figure: A context diagram (level-0 DFD) — the whole system is a single process. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (b) The **internal view** appears in level-1, level-2 and lower DFDs, where the single process is broken into sub-processes and data stores.
   - (c) The **entities of the system** and their relationships are shown by an **ER diagram**, not a context diagram.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**
   - Level 0 DFD = **context diagram** = **fundamental system model**; it has exactly **one** process.
   - Level 1 breaks it into major sub-processes; level 2 breaks those further.
   - **Balancing**: inputs and outputs of a parent process must match those of its child diagram.
   - Data stores usually first appear at level 1, not in the context diagram.

   </blockquote>
   </details>

14. **DFD stands for** *[nipu bhai mcq 401], [nipu bhai mcq clouditorg exam]*  
   (a) Data Flow design  
   (b) Descriptive functional design  
   (c) Data flow diagram  
   (d) None of the above

   answer: c — Data flow diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data flow diagram.** DFD stands for **Data Flow Diagram** — a picture of how data moves through a system.

   **Why it is right**

   A **DFD** shows where data comes from, which processes change it, where it is stored and where it goes. It uses only four kinds of symbols: external entity, process, data store and data flow (arrow). It shows the *flow of data*, not the flow of control, so it has no loops or decision boxes. Analysts use it during requirements analysis to understand and explain the system to users.

   **Why the other options are wrong**
   - (a) "Data Flow design" — the last word is *diagram*, not design.
   - (b) "Descriptive functional design" is not a standard term.
   - (d) Wrong, because (c) is correct.

   **Remember for the exam**
   - DFD was popularised by **Larry Constantine**, **Ed Yourdon** and **Tom DeMarco** (structured analysis).
   - Level 0 DFD = **context diagram**.
   - DFD is also called a **bubble chart**.
   - Related short forms: **ERD** = Entity Relationship Diagram; **DD** = Data Dictionary; **SRS** = Software Requirements Specification; **STD** = State Transition Diagram.

   </blockquote>
   </details>

15. **ERD stands for** *[nipu bhai mcq 401]*  
   (a) Entity relationship diagram  
   (b) Exit related diagram  
   (c) Entity relationship design  
   (d) Exit related design

   answer: a — Entity relationship diagram  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Entity relationship diagram.** ERD stands for **Entity Relationship Diagram** — a picture of the data objects in a system and how they are related.

   **Why it is right**

   An **ERD** models the data of a system. It shows:
   - **entities** — real-world things we store data about, such as Student or Course,
   - **attributes** — properties of an entity, such as Roll_No or Name,
   - **relationships** — links between entities, such as "Student *enrolls in* Course".

   The ER model was proposed by **Peter Chen** in **1976**. Designers draw the ERD first and then turn it into database tables.

   **Why the other options are wrong**
   - (b) and (d) "Exit related…" are made-up expansions.
   - (c) "Entity relationship design" — the last word is *diagram*, not design.

   **Remember for the exam**

   | Symbol | Means |
   |---|---|
   | Rectangle | Entity |
   | Double rectangle | Weak entity |
   | Ellipse (oval) | Attribute |
   | Double ellipse | Multivalued attribute |
   | Dashed ellipse | Derived attribute |
   | Diamond | Relationship |

   - Key attribute is shown **underlined**.
   - Cardinality types: 1:1, 1:N, M:N.

   </blockquote>
   </details>

16. **Which is not a characteristic of a good SRS?** *[nipu bhai mcq 401]*  
   (a) Correct  
   (b) Complete  
   (c) Consistent  
   (d) Brief

   answer: d — Brief  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Brief.** Being short is not a quality goal of an SRS. An SRS must be complete and clear, even if that makes it long.

   **Why it is right**

   An **SRS (Software Requirements Specification)** is judged by whether it describes the needed software fully and without confusion. IEEE 830 lists the qualities of a good SRS. Trying to keep it *brief* can make it leave out requirements, which breaks the more important rule of completeness. So "brief" is not a characteristic of a good SRS.

   **Why the other options are wrong**
   - (a) **Correct** — every requirement in it is one the software really must meet. This is a required quality.
   - (b) **Complete** — it covers all functional and non-functional requirements and responses to all inputs. Required.
   - (c) **Consistent** — no two requirements contradict each other. Required.

   **Remember for the exam**

   IEEE 830 qualities of a good SRS (8): **Correct, Unambiguous, Complete, Consistent, Ranked for importance and/or stability, Verifiable, Modifiable, Traceable.**
   - **Unambiguous** — each requirement has only one meaning.
   - **Verifiable** — there is a practical way to check that the software meets it.
   - **Traceable** — each requirement can be linked backward to its source and forward to design, code and tests.
   - **Modifiable** — easy to change without breaking the structure.
   - An SRS should also be **design-independent** (says *what*, not *how*).

   </blockquote>
   </details>

17. **Outcome of requirements specification phase is** *[nipu bhai mcq 401]*  
   (a) Design Document  
   (b) SRS Document  
   (c) Test Document  
   (d) None of the above

   answer: b — SRS Document  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SRS Document.** The requirements specification phase ends by producing the **Software Requirements Specification (SRS)** document.

   **Why it is right**

   Each phase of software development produces a main document (a *deliverable*). In the requirements phase, the gathered and analysed requirements are written down in a structured, agreed form. That written form is the **SRS**. It becomes the input to the design phase and the base for writing test cases later.

   **Why the other options are wrong**
   - (a) The **design document** (SDD) is the output of the *design* phase, which comes after the SRS.
   - (c) The **test document** (test plan, test cases) is produced for the *testing* phase.
   - (d) Wrong, because (b) is correct.

   **Remember for the exam**

   | Phase | Main output |
   |---|---|
   | Feasibility study | Feasibility report |
   | Requirements analysis and specification | **SRS** |
   | Design | Design document (SDD) |
   | Coding | Source code, unit-tested modules |
   | Testing | Test reports, tested product |

   - IEEE standard for SRS = **IEEE 830-1998**.
   - The SRS says **what** the software does, not **how**.

   </blockquote>
   </details>

18. **The basic concepts of ER model are:** *[nipu bhai mcq 401]*  
   (a) Entity and relationship  
   (b) Relationships and keys  
   (c) Entity, effects and relationship.  
   (d) Entity, relationship and attribute

   answer: d — Entity, relationship and attribute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Entity, relationship and attribute.** The three basic building blocks of the ER model are entities, attributes and relationships.

   **Why it is right**

   The **Entity–Relationship (ER) model**, proposed by **Peter Chen (1976)**, is a high-level way to design a database before creating tables. It uses three basic ideas:
   - **Entity** — a real-world object we store data about (e.g. Student). A group of similar entities is an *entity set*.
   - **Attribute** — a property of an entity (e.g. Roll_No, Name). One attribute, the *key*, uniquely identifies each entity.
   - **Relationship** — an association between entities (e.g. Student *takes* Course).

   ![Table of ER diagram symbols: rectangle for entity, ellipse for attribute, diamond for relationship, line for links, double ellipse for multivalued attribute, double rectangle for weak entity](images/software-engineering-er-diagram-symbols.webp)
   *Figure: Basic ER diagram symbols. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Leaves out **attributes**, which are a basic concept.
   - (b) **Keys** are a special kind of attribute, not a separate basic concept, and entities are missing.
   - (c) "Effects" is not part of the ER model.

   **Remember for the exam**
   - Attribute types: simple, composite, single-valued, **multivalued** (double oval), **derived** (dashed oval), **key** (underlined).
   - **Weak entity** (double rectangle) has no key of its own; it uses an **identifying relationship** (double diamond).
   - **Total participation** = double line; **partial participation** = single line.
   - Cardinality: one-to-one, one-to-many, many-to-many.

   </blockquote>
   </details>

19. **The DFD depicts** *[nipu bhai mcq 401]*  
   (a) Flow of data  
   (b) Flow of control  
   (c) Both (a) and (b)  
   (d) None of the above

   answer: a — Flow of data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Flow of data.** A DFD shows how data moves between processes, stores and outside entities. It does not show control flow such as decisions, loops or timing.

   **Why it is right**

   A **Data Flow Diagram (DFD)** answers: "Where does the data come from, what changes it, where is it kept, and where does it go?" It has only four symbols:

   ![Table of DFD symbols in Yourdon-DeMarco, Gane-Sarson, SSADM and Unified notations for external entity, process, data store and data flow](images/software-engineering-dfd-symbols.webp)
   *Figure: DFD symbols in different notations. Source: GeeksforGeeks.*

   There is no symbol for an "if", a loop or the order in time, so a DFD cannot show **flow of control**. Control logic is shown by a **flowchart**, a state diagram or a control flow graph.

   **Why the other options are wrong**
   - (b) **Flow of control** (decisions, sequence, loops) is shown by a flowchart, not a DFD.
   - (c) "Both" is wrong because a DFD shows data only.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**
   - Yourdon–DeMarco notation: process = **circle (bubble)**, data store = **two parallel lines**, external entity = **rectangle**, data flow = **arrow**.
   - Gane–Sarson notation: process = **rounded rectangle**, data store = **open-ended rectangle**.
   - Level 0 DFD = context diagram (one process).
   - DFD = flow of data; flowchart = flow of control; ERD = data structure (entities and relationships).

   </blockquote>
   </details>

20. **Product features are related to:** *[nipu bhai mcq 401]*  
   (a) Functional requirements  
   (b) Non-functional requirements  
   (c) Interface requirement  
   (d) None of the above

   answer: a — Functional requirements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Functional requirements.** Product features describe what the system will do for the user, and "what the system does" is exactly what functional requirements describe.

   **Why it is right**

   - A **functional requirement** states a function or service the system must provide — a behaviour. Example: "The user can transfer money between accounts." These are the **product features**.
   - A **non-functional requirement** states a quality or limit on how the system works — e.g. speed, reliability, security, usability. These are often called **product properties** or "-ilities".

   So features map to functional requirements, while qualities map to non-functional ones.

   **Why the other options are wrong**
   - (b) **Non-functional** requirements are about quality attributes (performance, reliability, efficiency), not features.
   - (c) **Interface** requirements describe how the system connects to users, hardware or other software. They are a separate category, not the same as product features.
   - (d) Wrong, because (a) is correct.

   **Remember for the exam**

   | Functional | Non-functional |
   |---|---|
   | What the system does | How well it does it |
   | Product features | Product properties |
   | Login, search, print report | Response time, reliability, security, efficiency, portability |
   | Tested by functional (black-box) testing | Tested by performance, load, security testing |

   - Non-functional types (Sommerville): **product**, **organisational**, and **external** requirements.

   </blockquote>
   </details>

21. **IEEE standard for SRS is:** *[nipu bhai mcq 401]*  
   (a) IEEE Standard 837-1998  
   (b) IEEE Standard 830-1998  
   (c) IEEE Standard 832-1998  
   (d) IEEE Standard 839-1998

   answer: b — IEEE Standard 830-1998  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) IEEE Standard 830-1998.** IEEE 830-1998 is the "IEEE Recommended Practice for Software Requirements Specifications".

   **Why it is right**

   IEEE 830 gives a standard outline for an SRS and lists the qualities a good SRS must have. Its well-known template is:
   - Introduction (purpose, scope, definitions, references, overview),
   - Overall description (product perspective, functions, user characteristics, constraints, assumptions),
   - Specific requirements (functional, external interface, performance, design constraints, quality attributes),
   - Appendices and index.

   The standard was later **superseded by ISO/IEC/IEEE 29148** (2011, revised 2018), but exams still ask about IEEE 830.

   **Why the other options are wrong**
   - (a), (c) and (d) — 837, 832 and 839 are not the SRS standard; they are distractor numbers.

   **Remember for the exam**

   | Standard | Topic |
   |---|---|
   | IEEE 830 | Software Requirements Specification (SRS) |
   | IEEE 829 | Software test documentation |
   | IEEE 1016 | Software Design Description (SDD) |
   | IEEE 1012 | Software verification and validation |
   | IEEE 610.12 | Software engineering glossary |
   | ISO/IEC/IEEE 29148 | Requirements engineering (replaced IEEE 830) |

   - IEEE 830 SRS qualities: correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable.

   </blockquote>
   </details>

22. **Which one is not a functional requirement?** *[nipu bhai mcq 401]*  
   (a) Efficiency  
   (b) Reliability  
   (c) Product features  
   (d) Stability

   answer: c — Product features  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Product features.** The question is misprinted — it means "Which one is *not a non-functional* requirement?" Efficiency, reliability and stability are all non-functional; product features is the only functional one.

   **Why it is right**

   - A **functional requirement** says *what* the system must do — its features and services.
   - A **non-functional requirement** says *how well* the system must do it — qualities like efficiency, reliability, stability, security and usability.

   Efficiency (using little time and memory), reliability (working without failure) and stability (staying steady under change or load) are all qualities, so they are non-functional. **Product features** are behaviours, so they are functional. The odd one out — the answer the book intends — is (c).

   Note: if you read the question literally ("not a functional requirement"), then (a), (b) and (d) would all fit, so the printed wording cannot be right. The source book's key gives (c).

   **Why the other options are not the intended answer**
   - (a) **Efficiency** — a non-functional (performance) requirement.
   - (b) **Reliability** — a non-functional requirement.
   - (d) **Stability** — a non-functional requirement.

   **Remember for the exam**
   - Functional = **product features**; non-functional = **product properties**.
   - Common non-functional requirements: performance/efficiency, reliability, availability, security, usability, maintainability, portability, scalability.
   - Sommerville's non-functional classes: **product**, **organisational**, **external**.

   </blockquote>
   </details>

23. **Prototyping is used to** *[nipu bhai mcq 415]*  
   (a) Test the software as an end product.  
   (b) Expand design details  
   (c) Refine and establish requirements gathering  
   (d) None of the above

   answer: c — Refine and establish requirements gathering  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Refine and establish requirements gathering.** A prototype is a quick, rough working model built so users can see it and say what they really want; this refines and fixes the requirements.

   **Why it is right**

   When users cannot state their needs clearly, developers build a **prototype** — a quick, simple version of the system with limited functions and a basic interface. Users try it and give feedback ("this screen needs a search box", "this report is wrong"). The team changes the prototype and repeats until the requirements are clear. Then the real system is built. So prototyping is mainly a tool for **requirements gathering and validation**.

   **Why the other options are wrong**
   - (a) A prototype is **not** the end product; it is often thrown away and is not tested as the final software.
   - (b) Prototyping is not used mainly to expand design details; its focus is understanding requirements.
   - (d) Wrong, because (c) is correct.

   **Remember for the exam**
   - **Throwaway (rapid) prototyping** — the prototype is discarded after requirements are clear.
   - **Evolutionary prototyping** — the prototype is improved step by step until it becomes the final system.
   - Also: **incremental** and **extreme** prototyping (used in web development).
   - Use the prototyping model when requirements are **unclear** or the user interface is important.
   - Risk: users may mistake the prototype for the finished product.

   </blockquote>
   </details>

24. **The system specification is the first deliverable in the computer system engineering process which does not include** *[nipu bhai mcq 415]*  
   (a) Functional Description  
   (b) Cost  
   (c) Schedule  
   (d) Technical Analysis

   answer: a — Functional Description  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Functional Description.** This question comes from the UGC NET Computer Science paper (December 2010, Paper II), and its answer key marks **Functional Description** as the item the system specification does not include.

   **Why it is right**

   In *computer system engineering*, the whole system (hardware, software, people, database) is studied first. The first document produced is the **System Specification**. It is a high-level, system-wide document: it bounds the system, allocates work to hardware and software, and records the results of **system analysis** — the **technical analysis** (can it be built?), plus the **cost** and **schedule** limits that the project must stay within.

   The detailed **functional description** of the software — exactly what each function does — is not written at this stage. It is produced later, in the *software* requirements phase, as part of the SRS. That is the reasoning behind the official key.

   Note: this question is debated. Pressman's outline of a System Specification also contains a "functional and data description" section, so some readers argue for (b) or (c). For exams, follow the UGC NET key, (a).

   **Why the other options are not the keyed answer**
   - (b) **Cost** — bounded in the system specification as a project constraint.
   - (c) **Schedule** — bounded in the system specification as a project constraint.
   - (d) **Technical analysis** — part of the system analysis that feeds the system specification.

   **Remember for the exam**
   - System engineering comes **before** software engineering; its first deliverable is the **System Specification**.
   - System analysis checks: **economic feasibility** (cost–benefit), **technical feasibility**, **legal**, **operational** and **schedule** feasibility.
   - The software-level document that follows is the **SRS** (IEEE 830).

   </blockquote>
   </details>

25. **An SRS** *[nipu bhai mcq 416]*  
   (a) Establishes the basis for agreement between client and the supplier.  
   (b) Provides a reference for validation of the final product.  
   (c) is a prerequisite to high quality software.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** An SRS is the agreement between client and supplier, the reference for checking the final product, and a must for high-quality software — so all three statements are true.

   **Why it is right**

   An **SRS (Software Requirements Specification)** is the complete written description of what the software must do. IEEE 830 lists the benefits of a good SRS:
   - It **establishes the basis for agreement** between the customer (client) and the developer (supplier) on what the product will do. It works like a contract.
   - It **provides a baseline for validation and verification**: testers check the finished product against the SRS.
   - It is a **prerequisite to high-quality software**: errors found in the SRS are cheap to fix, while unclear requirements lead to costly rework.

   It also helps reduce development effort, gives a basis for cost and schedule estimation, and serves as a base for later enhancements.

   **Why the other options are not the best answer**
   - (a), (b) and (c) are each correct on their own, but each gives only one benefit. Since all three are true, (d) is the complete answer.

   **Remember for the exam**
   - SRS = **Software Requirements Specification**; standard = **IEEE 830-1998**.
   - SRS says **what**, not **how**.
   - Good SRS qualities: correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable.
   - Users of the SRS: customers, managers, developers, testers and maintainers.

   </blockquote>
   </details>

26. **What is a Functional Requirement?** *[nipu bhai mcq 421]*  
   (a) specifies the tasks the program must complete  
   (b) specifies the tasks the program should not complete  
   (c) specifies the tasks the program must not work  
   (d) All of the mentioned

   answer: a — specifies the tasks the program must complete  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) specifies the tasks the program must complete.** A functional requirement says *what* the system must do — the features and actions it has to perform.

   A *requirement* is a need that the software must satisfy. A **functional requirement** describes one service or function of the system. It is usually written as: for this input, the system must behave this way and give this output. For example, in a banking app, "the user must be able to transfer money between accounts" is a functional requirement. A **non-functional requirement** describes *how well* the system works, such as speed, security or availability.

   Why the other options are wrong:
   - **(b)** Listing tasks the program should *not* do is not the definition of a functional requirement.
   - **(c)** "Tasks the program must not work" is meaningless as a definition.
   - **(d)** Since (b) and (c) are wrong, "All of the mentioned" is wrong.

   **Remember for the exam**

   | Type | Answers | Examples |
   |---|---|---|
   | Functional | *What* the system does | login, search, transfer money, generate report |
   | Non-functional | *How well* it does it | performance, security, reliability, scalability, usability |
   | Domain | Rules from the application area | banking interest rules, tax laws |

   - A function has three parts: **input, behaviour (processing) and output**.
   - Functional requirements are checked by **functional (black-box) testing**; non-functional ones by performance, load and security testing.
   - Both kinds are written in the **SRS** (Software Requirements Specification).

   </blockquote>
   </details>

27. **Which of the following document contains the user system requirements?** *[nipu bhai mcq 424]*  
   (a) SRD  
   (b) DDD  
   (c) SDD  
   (d) SRS

   answer: d — SRS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) SRS.** The *Software Requirements Specification* (SRS) is the document that records the user and system requirements.

   The **SRS** is written during the requirements phase, before design starts. It describes what the software must do (functional requirements), how well it must do it (non-functional requirements), and any constraints. It is the agreement between the customer and the developers. Later, testers use it to check whether the finished product is correct. The IEEE standard for writing an SRS is **IEEE 830**.

   Why the other options are wrong:
   - **(a) SRD** — not the standard name of this document in software engineering textbooks.
   - **(b) DDD** — Domain-Driven Design is a design approach, not a requirements document.
   - **(c) SDD** — the Software Design Document describes *how* the system will be built (architecture, modules), not the user requirements.

   **Remember for the exam**
   - SRS = output of the **requirements analysis** phase; SDD = output of the **design** phase.
   - An SRS says **what** the system does, not **how** — so it is also called a **black-box specification**.
   - Qualities of a good SRS: correct, complete, unambiguous, consistent, verifiable, modifiable, traceable.
   - IEEE 830 gives the SRS format; it was later replaced by ISO/IEC/IEEE 29148.
   - Who uses the SRS: customers, managers, designers, developers and testers.

   </blockquote>
   </details>

28. **________ specification is also known as SRS document.** *[nipu bhai mcq 424]*  
   (a) white-box  
   (b) grey-box  
   (c) black-box  
   (d) none of the mentioned

   answer: c — black-box  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) black-box.** An SRS is called a *black-box specification* because it describes only what the system does from the outside, not how it works inside.

   A *black box* is something whose inside you cannot see; you only see what goes in and what comes out. An SRS treats the software in the same way. It lists the inputs, the expected outputs and the visible behaviour of the system. It does not say which algorithms, data structures or modules will be used — those decisions belong to the design phase. Because it hides the internal workings, the SRS is known as the black-box specification of the system.

   Why the other options are wrong:
   - **(a) white-box** — a white-box view looks at the internal code and logic; the SRS does not.
   - **(b) grey-box** — partial knowledge of internals; this is a testing style, not a name for the SRS.
   - **(d) none of the mentioned** — wrong, because black-box is the accepted term.

   **Remember for the exam**
   - SRS = **what** to build; design document = **how** to build it.
   - Black-box testing (also called *behavioural* or *functional* testing) is designed from the SRS.
   - White-box testing (also called *structural*, *glass-box* or *clear-box* testing) is designed from the code.
   - An SRS should be free of design and implementation details.

   </blockquote>
   </details>

29. **Which is one of the most important stakeholder from the following ?** *[nipu bhai mcq 427]*  
   (a) Entry level personnel  
   (b) Middle level stakeholder  
   (c) Managers  
   (d) Users of the software

   answer: d — Users of the software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Users of the software.** The users are the most important stakeholders, because the software is built for them.

   A *stakeholder* is any person or group who is affected by the system or has an interest in it — users, customers, managers, developers, testers and even regulators. During requirements engineering we collect needs from all of them, but the end users matter most. They will use the system every day, so if it does not meet their needs, the project has failed, no matter how good the code is.

   Why the other options are wrong:
   - **(a) Entry level personnel** — they may be users, but this term is too narrow.
   - **(b) Middle level stakeholder** — not a standard category, and not the most important.
   - **(c) Managers** — they fund and control the project, but the system exists to serve its users.

   **Remember for the exam**
   - Stakeholders include: end users, customers (who pay), managers, developers, testers, maintenance staff, domain experts and regulators.
   - **Requirements elicitation** = gathering requirements from stakeholders using interviews, questionnaires, observation, workshops and prototyping.
   - Different stakeholders may give conflicting requirements; these are resolved by **negotiation** and prioritisation.
   - **User Acceptance Testing (UAT)** is done by users at the end to confirm the system meets their needs.

   </blockquote>
   </details>

30. **Which of the following term is best defined by the statement: "Derive traceability information to maximize information hiding in the design." ?** *[nipu bhai mcq 427]*  
   (a) Underestimated development time  
   (b) Organizational restructuring  
   (c) Requirements changes  
   (d) None of the mentioned

   answer: c — Requirements changes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Requirements changes.** In Sommerville's table of risk-management strategies, the strategy for the risk *requirements changes* is to derive traceability information and to maximize information hiding in the design.

   A *risk* is something that may go wrong in a project. For each risk, the project manager plans a strategy. One common risk is that the customer changes the requirements while the software is being built. Two things reduce the damage:
   - **Traceability information** — links that show which design parts and code come from which requirement. When a requirement changes, these links show exactly what else must change, so the impact can be assessed quickly.
   - **Information hiding** — each module hides its internal details from others. Then a change inside one module does not spread to the rest of the system.

   Why the other options are wrong:
   - **(a) Underestimated development time** — the strategy is to buy components or investigate automated code generation, not traceability.
   - **(b) Organizational restructuring** — the strategy is to prepare a briefing document for senior management.
   - **(d) None of the mentioned** — wrong, because (c) matches.

   **Remember for the exam**

   | Risk | Strategy (Sommerville) |
   |---|---|
   | Organizational financial problems | Briefing document showing the project's value |
   | Recruitment problems | Warn customer; buy in components |
   | Staff illness | Reorganize team so people overlap and understand each other's jobs |
   | Defective components | Replace with bought-in components of known reliability |
   | Requirements changes | Traceability information; maximize information hiding |
   | Underestimated development time | Buy components; automated code generation |

   - Risk management steps: identification → analysis → planning → monitoring.
   - Risk strategies are of three kinds: **avoidance**, **minimization** and **contingency plans**.

   </blockquote>
   </details>

31. **Which one is the most correct statement?** *[nipu bhai mcq clouditorg exam]*  
   (a) Systems constraints are usually negotiable  
   (b) System constraints are usually non-negotiable  
   (c) System constraints do not impose any restriction on the software/hardware  
   (d) System constraints are always avoidable

   answer: b — System constraints are usually non-negotiable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) System constraints are usually non-negotiable.** A constraint is a fixed limit that the developers must accept, so it normally cannot be bargained away.

   A *system constraint* is a restriction on how the system can be built or must operate. Examples: "the system must run on the bank's existing Oracle database", "it must follow Bangladesh Bank's security guidelines", or "it must work on Android 10 and above". These come from law, existing hardware, company policy or the budget. Ordinary requirements (features) can often be negotiated with the customer, but a constraint is usually fixed — the design must work inside it.

   Why the other options are wrong:
   - **(a)** Constraints are generally *not* negotiable; that is what makes them constraints.
   - **(c)** Constraints do restrict the software and hardware choices — that is their whole purpose.
   - **(d)** Constraints cannot simply be avoided; the system must satisfy them.

   **Remember for the exam**
   - Types of constraints: **design/implementation** (language, platform, database), **hardware**, **legal/regulatory**, **budget and schedule**, **interface** (must connect with an existing system).
   - Constraints are recorded in the SRS, often with the non-functional requirements.
   - Functional requirement = *what* the system does; non-functional = *how well*; constraint = *limits* on how it may be built.

   </blockquote>
   </details>

32. **Amazon website should allow to search for a product within 2 seconds for 95% of customers' requests. This statement fits well with which one of the following quality properties:** *[nipu bhai mcq clouditorg exam]*  
   (a) Scalability  
   (b) Security  
   (c) Performance  
   (d) Modifiability

   answer: c — Performance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Performance.** A target like "search within 2 seconds for 95% of requests" is a response-time goal, and response time is a performance property.

   *Performance* means how fast the system responds and how much work it can finish in a given time. It is a **non-functional requirement** (a quality property). Good performance requirements are measurable — they give a number (2 seconds) and a percentage of requests (95%), so testers can check them with load and performance testing tools.

   Why the other options are wrong:
   - **(a) Scalability** — the ability to handle *more* users or data by adding resources; the statement gives no growth target.
   - **(b) Security** — protection from unauthorized access; nothing in the statement is about protection.
   - **(d) Modifiability** — how easily the system can be changed; not about speed.

   **Remember for the exam**

   | Quality property | Typical measure |
   |---|---|
   | Performance | response time, latency, throughput |
   | Scalability | users / requests handled as load grows |
   | Availability | uptime, e.g. 99.9% per month |
   | Reliability | mean time between failures (MTBF) |
   | Security | protection against unauthorized access |
   | Modifiability / Maintainability | effort to change or fix the system |
   | Usability | how easily users learn and use it |

   - Non-functional requirements should be **measurable** ("2 seconds", "99.9%"), not vague ("fast", "user-friendly").

   </blockquote>
   </details>

## Software Testing (31)

1. **Software testing is** *[nipu bhai mcq 404]*  
   (a) The process of demonstrating that errors are not present  
   (b) The process of establishing confidence that a program does what it is supposed to do.  
   (c) The process of executing a program to show it is working as per specifications.  
   (d) The process of executing a program with the intent of finding errors.

   answer: d — The process of executing a program with the intent of finding errors.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) The process of executing a program with the intent of finding errors.** This is Glenford Myers' classic definition of testing from *The Art of Software Testing*.

   Myers argued that the goal of testing should be to *break* the program — to find errors — not to prove that it works. If a tester sets out to show that the program works, they will unconsciously choose easy test cases that pass. If they set out to find errors, they choose hard cases and find more problems. So a **successful test case** is one that finds a not-yet-discovered error.

   Why the other options are wrong:
   - **(a)** Testing can never show that errors are *absent*; it can only show that they are present (Dijkstra).
   - **(b)** Building confidence is a side benefit, but it is not Myers' definition of the process.
   - **(c)** Showing the program works as per specification is the weak, "positive" view that Myers rejects.

   **Remember for the exam**
   - "Testing shows the presence of bugs, not their absence" — **Dijkstra**.
   - A **good test case** has a high probability of finding an undiscovered error.
   - **Testing** finds errors; **debugging** locates and fixes them.
   - Exhaustive testing (all inputs, all paths) is impossible for real programs.
   - Testing is part of **verification and validation (V&V)**.

   </blockquote>
   </details>

2. **Software mistakes during coding are known as:** *[nipu bhai mcq 409], [nipu bhai mcq 756]*  
   (a) Failures  
   (b) Defects  
   (c) Bugs  
   (d) Errors

   answer: c — Bugs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Bugs.** Mistakes made in the code during programming are commonly called *bugs*.

   When a programmer writes wrong code — a wrong condition, a missing check, a wrong formula — the flaw left in the program is called a **bug**. The term is the everyday name for a coding fault. Textbooks use a chain of related terms:
   - A person makes a **mistake / error** (a human action).
   - That leaves a **bug / defect / fault** in the code.
   - When the faulty code runs and the program gives a wrong result, that is a **failure**.

   Why the other options are wrong:
   - **(a) Failures** — a failure is the wrong behaviour seen when the program *runs*, not the mistake in the code.
   - **(b) Defects** — "defect" is usually the term used when a tester finds and reports the problem, or for any departure from requirements.
   - **(d) Errors** — in strict ISTQB wording, "error" is the human mistake itself, but for "mistakes during coding" the usual MCQ answer is bugs.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Error / Mistake | Human action that produces a wrong result |
   | Bug | Flaw in the code found during development |
   | Defect | Bug found by a tester; departure from requirements |
   | Fault | The incorrect step or data in the program |
   | Failure | Program does not do what it should when it runs |

   - Order: **Error → Fault/Defect/Bug → Failure**.

   </blockquote>
   </details>

3. **Functional testing is known as:** *[nipu bhai mcq 409]*  
   (a) Structural testing  
   (b) Behavior testing  
   (c) Regression testing  
   (d) None of the above

   answer: b — Behavior testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Behavior testing.** Functional testing checks what the system does from the outside, so it is also called *behavioural testing* or black-box testing.

   In **functional testing**, the tester gives inputs and checks whether the outputs match the requirements. The tester does not look at the code. Because it tests the visible *behaviour* of the program, Pressman calls it **behavioural testing**. The test cases are designed from the SRS.

   Why the other options are wrong:
   - **(a) Structural testing** — this is the other name for **white-box** testing, which looks at the code's internal structure. It is the opposite of functional testing.
   - **(c) Regression testing** — re-running old tests after a change; it is a type of testing, not another name for functional testing.
   - **(d) None of the above** — wrong, because (b) is correct.

   **Remember for the exam**

   | Black-box | White-box |
   |---|---|
   | also called functional / behavioural / specification-based | also called structural / glass-box / clear-box / open-box |
   | based on requirements (SRS) | based on code |
   | tester does not need the code | tester needs the code |
   | equivalence partitioning, boundary value analysis, decision table, state transition | statement, branch, path coverage; basis path testing; cyclomatic complexity |

   - Grey-box testing = partial knowledge of the internals.

   </blockquote>
   </details>

4. **Regression testing is primarily related to:** *[nipu bhai mcq 409]*  
   (a) Functional testing  
   (b) Data flow testing  
   (c) Development testing  
   (d) Maintenance testing

   answer: d — Maintenance testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Maintenance testing.** Regression testing is mainly done during maintenance, after the software is changed, to check that old features still work.

   *Maintenance* is the phase after delivery when the software is corrected, improved or adapted. Every change — a bug fix, a new feature, an update — can accidentally break something that worked before. That unwanted side effect is called a **regression**. **Regression testing** re-runs previously passed test cases to catch such side effects. Because changes are made mostly during maintenance, regression testing is closely tied to it.

   Why the other options are wrong:
   - **(a) Functional testing** — checks features against requirements; regression tests may be functional, but regression testing is defined by *when/why* it is done (after a change).
   - **(b) Data flow testing** — a white-box technique that follows where variables are defined and used.
   - **(c) Development testing** — testing done while the software is first being built (unit, integration).

   **Remember for the exam**
   - Regression testing = **re-running old tests after a change**.
   - It is a good candidate for **automation** (e.g. Selenium), because the same tests are run again and again.
   - Types of maintenance: **corrective** (fix bugs), **adaptive** (new environment), **perfective** (new features / better performance), **preventive** (future-proofing).
   - **Retesting** (confirmation testing) checks that a *specific* fixed bug is really fixed; regression checks that the fix broke *nothing else*.

   </blockquote>
   </details>

5. **Match the following:** *[nipu bhai mcq 413]*  

   | List-I | List-II |
   |---|---|
   | A. Unit test | 1. Requirements |
   | B. System test | 2. Design |
   | C. Validation test | 3. Code |
   | D. Integration test | 4. System Engineering |

   Which of the following is true?

   (a) A-2, B-3, C-4, D-1  
   (b) A-1, B-2, C-4, D-3  
   (c) A-3, B-4, C-1, D-2  
   (d) None of the above

   answer: c — A-3, B-4, C-1, D-2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A-3, B-4, C-1, D-2.** In Pressman's testing strategy, each test level checks one product of development: unit test → code, integration test → design, validation test → requirements, system test → system engineering.

   Pressman draws software testing as a **spiral**. Development moves inward (system engineering → requirements → design → code). Testing moves outward in the reverse order:
   - **Unit testing** sits at the centre. It tests each small unit (function, class) of the **source code**. So A → 3.
   - **Integration testing** combines units and checks their interfaces, which come from the **design**. So D → 2.
   - **Validation testing** checks the software against the **requirements** in the SRS. So C → 1.
   - **System testing** tests the software together with hardware, people and databases — the whole system defined during **system engineering**. So B → 4.

   Why the other options are wrong:
   - **(a)** maps unit test to design and integration to requirements — both reversed.
   - **(b)** maps unit test to requirements; unit tests check code, not requirements.
   - **(d)** wrong, since (c) is correct.

   **Remember for the exam**

   | Development stage (inward) | Test level (outward) |
   |---|---|
   | Code | Unit testing |
   | Design | Integration testing |
   | Requirements | Validation testing |
   | System engineering | System testing |

   - The **V-model** shows the same pairing: each development phase on the left has a matching test phase on the right.
   - Integration strategies: top-down (uses **stubs**), bottom-up (uses **drivers**), sandwich, big-bang.
   - Validation testing ends with **alpha** and **beta** testing.

   </blockquote>
   </details>

6. **Black Box testing is done** *[nipu bhai mcq 414]*  
   (a) To show that software is operational at its interfaces i.e. input and output  
   (b) To examine internal details of code  
   (c) At client side  
   (d) None of above

   answer: a — To show that software is operational at its interfaces i.e. input and output  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) To show that software is operational at its interfaces i.e. input and output.** Black-box testing checks only the inputs and outputs, without looking at the code.

   In **black-box testing** the program is treated like a closed box. The tester gives an input, watches the output and compares it with the expected output written in the requirements. If they match, the test passes. The tester does not need to know the internal design or code. Pressman describes it as testing done at the software's *interfaces* to show that functions work, inputs are accepted correctly and outputs are produced correctly.

   ![Black box testing diagram: input goes into a closed black box and only the output is checked](images/software-engineering-black-box-testing-input-output.webp)
   *Figure: Black-box testing — only input and output are observed. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b)** Examining internal code details is **white-box** testing.
   - **(c)** Black-box testing is not defined by location; it can be done by testers, developers or users at any site.
   - **(d)** Wrong, because (a) is correct.

   **Remember for the exam**
   - Other names: **functional**, **behavioural**, **specification-based**, **closed-box** testing.
   - Techniques: **equivalence partitioning**, **boundary value analysis**, **decision table**, **state transition**, **cause-effect graphing**, **error guessing**.
   - Errors it finds: missing or wrong functions, interface errors, errors in data structures or external database access, performance errors, initialization and termination errors.
   - Used mostly at the **system** and **acceptance** levels; white-box is used mostly at the **unit** level.

   </blockquote>
   </details>

7. **Which of the following is used for test data generation?** *[nipu bhai mcq 415]*  
   (a) White Box  
   (b) Black Box  
   (c) Boundary-value analysis.  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** White-box techniques, black-box techniques and boundary-value analysis are all ways to choose (generate) test data.

   *Test data* is the set of input values we feed to a program during testing. Since we cannot try every possible input, we need a method to pick a small but powerful set:
   - **White-box** methods pick inputs from the code, so that every statement, branch or independent path is executed at least once (for example, basis path testing).
   - **Black-box** methods pick inputs from the requirements, for example equivalence partitioning, which takes one value from each group of inputs that behave the same.
   - **Boundary-value analysis** (itself a black-box technique) picks values at and around the edges of each input range, because many bugs occur at the boundaries.

   So each listed option is a source of test data.

   Why the single options are incomplete:
   - **(a)**, **(b)** and **(c)** are each correct on their own, but the question asks which is used, and all three are.

   **Remember for the exam**
   - **Boundary value analysis**: for a valid range 1–100, test 0, 1, 2, 99, 100, 101.
   - **Equivalence partitioning**: for range 1–100, one valid class (1–100) and two invalid classes (<1, >100); pick one value from each.
   - **Basis path testing** gives the number of test cases = **cyclomatic complexity** V(G).
   - **Statement coverage** < **branch coverage** < **path coverage** in strength.

   </blockquote>
   </details>

8. **Following is used to demonstrate that the new release of software still performs the old one did by rerunning the old tests:** *[nipu bhai mcq 416]*  
   (a) Functional testing  
   (b) Path testing  
   (c) Stress testing  
   (d) Regression testing

   answer: d — Regression testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Regression testing.** Re-running the old tests on a new release, to show it still does everything the old one did, is regression testing.

   When developers fix a bug or add a feature, the change may accidentally break something that used to work. This is called a *regression* (the software goes backwards). **Regression testing** guards against it: the team keeps a suite of tests that passed on the old version and runs them again on the new version. If any of them now fails, the change caused a side effect.

   Why the other options are wrong:
   - **(a) Functional testing** — checks the features against the requirements in general; it is not specifically about re-running old tests after a change.
   - **(b) Path testing** — a white-box method that runs each independent path through the code.
   - **(c) Stress testing** — pushes the system beyond normal load (many users, little memory) to see when and how it fails.

   **Remember for the exam**
   - Regression testing is done after every **change**: bug fix, new feature, configuration or environment change.
   - It is ideal for **automation** because the same tests repeat.
   - **Retesting** = re-running the failed test to confirm one bug is fixed; **regression testing** = checking nothing else broke.
   - **Smoke testing** = quick check that a new build's main functions work; **sanity testing** = narrow check of a specific fix or area.

   </blockquote>
   </details>

9. **To carry out white box testing of a program, its flow chart representation is obtained as shown in the figure below:** *[nipu bhai mcq 416]*  
   For basis path based testing of this program, its cyclomatic complexity is

   (a) 5  
   (b) 4  
   (c) 3  
   (d) 2

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** The flow chart has 9 nodes, 10 edges and 2 decision boxes, so V(G) = 10 − 9 + 2 = 3.

   *Cyclomatic complexity* V(G) is a number that measures how many independent paths run through a program. In **basis path testing** (a white-box method), it tells us the minimum number of test cases needed to run every independent path at least once. This question is from GATE IT 2005; the flow chart is below.

   ![Flow chart from GATE IT 2005: S:=0, i:=1, a decision i>k, a decision i<=2 leading to either Read f then S:=S+f or S:=S+i, then i:=i+1 looping back, and Print S when i>k](images/software-engineering-cyclomatic-complexity-flowchart-gate-it-2005.png)
   *Figure: Flow chart for the cyclomatic complexity question (GATE IT 2005). Source: GeeksforGeeks.*

   Step 1: Count the nodes (boxes): S:=0, i:=1, i>k, i<=2, Read f, S:=S+f, S:=S+i, i:=i+1, Print S → **N = 9**.

   Step 2: Count the edges (arrows): S:=0→i:=1, i:=1→i>k, i>k→i<=2, i>k→Print S, i<=2→Read f, i<=2→S:=S+i, Read f→S:=S+f, S:=S+f→i:=i+1, S:=S+i→i:=i+1, i:=i+1→i>k → **E = 10**.

   Step 3: Apply the formula with one connected component (P = 1): V(G) = E − N + 2P = 10 − 9 + 2 = **3**.

   Check: there are 2 decision boxes (i>k and i<=2), and V(G) = decisions + 1 = 2 + 1 = 3. Same answer.

   Why the other options are wrong:
   - **(a) 5**, **(b) 4** — would need 4 or 3 decision points; the chart has only 2.
   - **(d) 2** — would mean only one decision; it ignores the loop test i>k or the branch i<=2.

   **Remember for the exam**
   - Three formulas give the same value: **V(G) = E − N + 2P**, **V(G) = P + 1** (P = number of predicate/decision nodes), **V(G) = number of regions** of the planar flow graph.
   - V(G) = number of independent paths = minimum test cases for basis path testing.
   - Introduced by **Thomas McCabe** (1976). V(G) above 10 is usually seen as too complex.

   </blockquote>
   </details>

10. **What is Software Testing?** *[nipu bhai mcq 418]*  
   (a) Analyzing documentation  
   (b) Writing code  
   (c) Executing a system to identify bugs and errors  
   (d) Compiling source code

   answer: c — Executing a system to identify bugs and errors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Executing a system to identify bugs and errors.** Software testing means running the software to find defects and to check that it meets its requirements.

   **Software testing** is the process of executing a program or system with chosen inputs, observing the results and comparing them with the expected results. Any difference shows a bug. Testing also checks that the product meets the functional requirements (what it does) and non-functional requirements (how fast, how secure). It is a key part of quality assurance.

   Why the other options are wrong:
   - **(a) Analyzing documentation** — reviewing documents is *static* testing/review, only one small part of quality work, not the definition of testing.
   - **(b) Writing code** — that is programming (implementation), not testing.
   - **(d) Compiling source code** — compiling turns code into machine code; it finds syntax errors but is not testing.

   **Remember for the exam**
   - **Static testing** — no code execution (reviews, walkthroughs, inspections, static analysis).
   - **Dynamic testing** — the code is executed (unit, integration, system, acceptance).
   - Test levels in order: **unit → integration → system → acceptance**.
   - Seven ISTQB testing principles include: testing shows the presence of defects; exhaustive testing is impossible; early testing saves money; defects cluster together; pesticide paradox; testing is context dependent; absence-of-errors fallacy.

   </blockquote>
   </details>

11. **What is User Acceptance Testing (UAT)?** *[nipu bhai mcq 418]*  
   (a) Debugging system errors  
   (b) Running automated test execution  
   (c) Validating business requirements with end-users  
   (d) Testing system architecture

   answer: c — Validating business requirements with end-users  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Validating business requirements with end-users.** In UAT, the real users test the system to confirm it meets their business needs before it goes live.

   **User Acceptance Testing (UAT)** is the final level of testing. It comes after system testing. The customer or end users run real business scenarios — for example, a bank officer opening an account and posting a transaction — to check that the software does what the business needs. If the users are satisfied, they *accept* the system and it is released. UAT is a form of **validation** ("are we building the right product?") and is usually black-box.

   Why the other options are wrong:
   - **(a) Debugging system errors** — debugging is the developers' job of locating and fixing bugs.
   - **(b) Running automated test execution** — UAT is mostly manual, driven by business users; automation is a tool, not the definition.
   - **(d) Testing system architecture** — that is a technical concern handled by developers and system testers.

   **Remember for the exam**
   - Order of test levels: **unit → integration → system → acceptance (UAT)**.
   - Types of acceptance testing: **alpha** (users at the developer's site), **beta** (real users in their own environment), **contract acceptance**, **regulation acceptance**, **operational acceptance**.
   - UAT is done by **end users / customers**, not by the development team.
   - Success of UAT leads to **sign-off** and deployment.

   </blockquote>
   </details>

12. **Which of the following tools is primarily used for automating web application testing?** *[nipu bhai mcq 418]*  
   (a) JMeter  
   (b) SonarQube  
   (c) Selenium  
   (d) Bugzilla

   answer: c — Selenium  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Selenium.** Selenium is an open-source tool that automates web browsers, so it is mainly used for automated testing of web applications.

   **Selenium** lets a tester write scripts (in Java, Python, C# and other languages) that open a browser, click buttons, type into forms and check the page — just like a real user, but automatically. Its main parts are **Selenium WebDriver** (controls the browser), **Selenium IDE** (record and playback) and **Selenium Grid** (runs tests on many browsers and machines in parallel). It is widely used for regression testing of web apps.

   Why the other options are wrong:
   - **(a) JMeter** — Apache JMeter is mainly used for **load and performance testing**.
   - **(b) SonarQube** — checks **code quality** and finds code smells and security issues through static analysis.
   - **(d) Bugzilla** — a **bug-tracking** (defect management) tool.

   **Remember for the exam**

   | Tool | Main use |
   |---|---|
   | Selenium | Web UI test automation |
   | Appium | Mobile app test automation |
   | JMeter, LoadRunner | Load / performance testing |
   | JUnit, TestNG | Unit testing in Java |
   | Postman | API testing |
   | SonarQube | Static code-quality analysis |
   | Bugzilla, Jira | Bug / issue tracking |
   | Cucumber | BDD (Gherkin "Given-When-Then") |

   </blockquote>
   </details>

13. **Which of the following is not a part of bug report?** *[nipu bhai mcq 421]*  
   (a) Test case  
   (b) Output  
   (c) Software Version  
   (d) LOC

   answer: d — LOC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) LOC.** Lines of Code (LOC) is a size measure of the program; it is not recorded in a bug report.

   A **bug report** (defect report) is the document a tester writes when they find a defect, so that a developer can reproduce and fix it. It must contain the information needed to repeat the problem: which test case found it, what happened (actual output) versus what should happen (expected output), and on which software version and environment. **LOC** measures how big a program is. It is used for size and effort estimation, not for describing a single bug, so it has no place in a bug report.

   Why the other options are wrong:
   - **(a) Test case** — the bug report names the test case or steps that exposed the defect.
   - **(b) Output** — the actual output (and expected output) is the core evidence of the bug.
   - **(c) Software Version** — needed so developers test on the same build where the bug appeared.

   **Remember for the exam**
   - Typical bug report fields: **Bug ID, title/summary, description, steps to reproduce, expected result, actual result, software version/build, environment (OS, browser), severity, priority, status, attachments (screenshots, logs), reported by, assigned to**.
   - **Severity** = how serious the impact is (technical); **priority** = how soon it must be fixed (business).
   - Bug life cycle: **New → Assigned → Open → Fixed → Retest → Verified → Closed** (or Reopened / Rejected / Deferred).

   </blockquote>
   </details>

14. **Software Debugging is known as ________________** *[nipu bhai mcq 424]*  
   (a) identifying the task to be computerized  
   (b) creating program code  
   (c) creating the algorithm  
   (d) finding and correcting errors in the program code

   answer: d — finding and correcting errors in the program code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) finding and correcting errors in the program code.** Debugging is the process of locating the cause of a bug and fixing it.

   Testing and debugging are different jobs. **Testing** shows that a bug exists (the program gives a wrong output). **Debugging** starts after that: the programmer finds the exact place and cause of the error in the code, corrects it, and then checks that the fix works. It is usually done by developers using tools called *debuggers*, which let you pause the program at **breakpoints**, run it line by line and watch variable values.

   Why the other options are wrong:
   - **(a) identifying the task to be computerized** — this is part of requirements analysis / feasibility study.
   - **(b) creating program code** — this is coding (implementation).
   - **(c) creating the algorithm** — this is design.

   **Remember for the exam**

   | Testing | Debugging |
   |---|---|
   | Finds that an error exists | Finds where and why, then fixes it |
   | Done by testers (and developers) | Done by developers |
   | Can be planned and automated | Mostly manual, needs code knowledge |
   | Starts with known conditions | Starts from a failure symptom |

   - Debugging approaches: **brute force** (print statements, memory dumps), **backtracking** (trace backwards from the symptom), **cause elimination** (binary partitioning / hypothesis testing).
   - The word "bug" is linked with **Grace Hopper** (a moth in the Harvard Mark II, 1947).

   </blockquote>
   </details>

15. **What is the primary objective of software testing?** *[nipu bhai mcq 427]*  
   (a) To fix bugs in the software  
   (b) To develop new features for the software  
   (c) To identify and ensure the software is free of defects and meets the specified requirements  
   (d) To improve the speed of the software

   answer: c — To identify and ensure the software is free of defects and meets the specified requirements  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) To identify and ensure the software is free of defects and meets the specified requirements.** The main goal of testing is to find defects and to confirm that the software does what the requirements say.

   Testing has two linked aims. The first is **verification and defect detection**: run the software and find as many bugs as possible before users do. The second is **validation**: show that the software meets its functional and non-functional requirements under different conditions. Strictly, testing can never *prove* that software is completely bug-free — it can only reduce the risk — but among the given options, (c) describes the purpose of testing.

   Why the other options are wrong:
   - **(a) To fix bugs** — fixing is **debugging**, done by developers after testing finds the bug.
   - **(b) To develop new features** — that is development, not testing.
   - **(d) To improve the speed** — speed is improved by optimisation; performance testing only *measures* speed.

   **Remember for the exam**
   - Objectives of testing: find defects, build confidence in quality, prevent defects (by testing early), give information for decisions, and check compliance with requirements and standards.
   - **QA (Quality Assurance)** = process-oriented, prevents defects; **QC (Quality Control)** = product-oriented, finds defects; testing is part of QC.
   - "Testing shows the presence of defects, not their absence."
   - **Early testing** is cheaper: a bug found in requirements costs far less to fix than one found after release.

   </blockquote>
   </details>

16. **Which of the following is a key consideration for Mobile Application Testing?** *[nipu bhai mcq 428]*  
   (a) Screen size variations  
   (b) Fast internet  
   (c) High device storage  
   (d) Desktop resolution

   answer: a — Screen size variations  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Screen size variations.** Mobile apps run on thousands of devices with different screen sizes and resolutions, so testing the layout on each kind of screen is a key concern.

   **Mobile application testing** checks that an app works well on phones and tablets. Unlike desktop software, a mobile app faces huge *device fragmentation*: many brands, screen sizes, resolutions, OS versions and hardware. A button that looks fine on a 6.7-inch phone may be cut off on a small 4.7-inch screen. So testers check the app on many real devices or emulators, in portrait and landscape modes.

   Why the other options are wrong:
   - **(b) Fast internet** — testers must check *slow and unstable* networks (2G, 3G, switching to Wi-Fi), not assume fast internet.
   - **(c) High device storage** — testers should actually check low storage conditions; high storage is not the concern.
   - **(d) Desktop resolution** — applies to desktop applications, not mobile.

   **Remember for the exam**
   - Key mobile testing concerns: **screen sizes and resolutions**, **OS versions** (Android / iOS), **network conditions**, **battery usage**, **memory and CPU**, **interruptions** (calls, SMS, notifications), **touch gestures**, **sensors** (GPS, camera), **orientation**, **installation/update**.
   - Types of mobile apps: **native**, **web**, **hybrid**.
   - Tools: **Appium** (cross-platform automation), **Espresso** (Android), **XCUITest** (iOS).
   - Testing on **emulators/simulators** is cheap; **real devices** give accurate results.

   </blockquote>
   </details>

17. **Testing done by real users in the real environment with actual data is** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) alpha testing  
   (b) beta testing  
   (c) unit testing  
   (d) smoke testing

   answer: b — beta testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) beta testing.** Beta testing is done by real users in their own real environment, with actual data, before the final release.

   Both alpha and beta testing are kinds of **acceptance testing**. In **alpha testing**, users or internal staff test the product at the developer's site, while developers watch and note problems — a controlled setting. In **beta testing**, the product is released to a limited group of real customers, who use it in their own homes or offices with real data. The developer is not present. Users report problems and feedback, which are fixed before the general release.

   Why the other options are wrong:
   - **(a) alpha testing** — done at the developer's site in a controlled environment, not in the users' real environment.
   - **(c) unit testing** — done by developers on small pieces of code.
   - **(d) smoke testing** — a quick check that the main functions of a new build work, done by the testing team.

   **Remember for the exam**

   | Point | Alpha testing | Beta testing |
   |---|---|---|
   | Where | Developer's site | User's site |
   | Who | Internal testers / users with developer present | Real end users, developer absent |
   | Environment | Controlled lab | Real world |
   | Techniques | White-box and black-box | Mostly black-box |
   | Order | First | After alpha, before release |

   - Beta versions are often called **pre-release** or **public beta**; gamma testing is sometimes used for the final check.

   </blockquote>
   </details>

18. **Black-box testing checks:** *[nipu bhai mcq clouditorg exam]*  
   (a) Functionality without knowledge of the internal code  
   (b) Only the compiler output  
   (c) Only memory usage  
   (d) Internal code structure

   answer: a — Functionality without knowledge of the internal code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Functionality without knowledge of the internal code.** Black-box testing checks whether the software gives the right outputs for given inputs, without looking at the code.

   In **black-box testing**, the tester works from the requirements (the SRS). For each feature they choose inputs, run the system and compare the actual output with the expected output. The internal code, algorithms and data structures are hidden, like a closed box. This lets testers who are not programmers — and even end users — do the testing.

   Why the other options are wrong:
   - **(b) Only the compiler output** — compiler output (syntax errors, warnings) is not what black-box testing checks.
   - **(c) Only memory usage** — memory usage is checked by performance or resource testing; black-box testing covers functionality in general.
   - **(d) Internal code structure** — that is **white-box** (structural) testing.

   **Remember for the exam**
   - Black-box = **functional / behavioural / specification-based**; designed from requirements.
   - White-box = **structural / glass-box / clear-box**; designed from code.
   - Black-box techniques: **equivalence partitioning, boundary value analysis, decision table, state transition, cause-effect graph, error guessing**.
   - White-box techniques: **statement, branch/decision, condition, path coverage, basis path testing, data flow testing, loop testing**.
   - Grey-box = partial knowledge of the internals.

   </blockquote>
   </details>

19. **Which testing technique uses knowledge of the internal code structure?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) Black-box testing  
   (b) Acceptance testing  
   (c) Beta testing  
   (d) White-box testing

   answer: d — White-box testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) White-box testing.** White-box testing designs test cases from the internal code structure — its statements, branches and paths.

   In **white-box testing**, the tester can see inside the program, like looking through a glass box. Test cases are chosen so that every statement runs at least once, every branch (true and false) is taken, every loop is exercised and every independent path is covered. Because it needs programming knowledge, it is usually done by developers, mostly at the **unit testing** level.

   Why the other options are wrong:
   - **(a) Black-box testing** — tests only inputs and outputs, with no knowledge of the code.
   - **(b) Acceptance testing** — done by users against business requirements; it is black-box.
   - **(c) Beta testing** — done by real users in their environment; they do not see the code.

   **Remember for the exam**
   - Other names of white-box: **structural, glass-box, clear-box, open-box, transparent-box, code-based** testing.
   - Coverage strength: **statement < branch (decision) < condition < path**. 100% branch coverage guarantees 100% statement coverage, not the reverse.
   - **Basis path testing** (McCabe): number of test cases = **cyclomatic complexity** V(G) = E − N + 2.
   - **Data flow testing** follows where each variable is defined and used.
   - **Mutation testing** changes the code slightly to check if the tests catch the change.

   </blockquote>
   </details>

20. **Testing which performed first is ---** *[nipu bhai mcq 756]*  
   (a) Dynamic testing  
   (b) Black box testing  
   (c) White box testing  
   (d) Static testing

   answer: d — Static testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Static testing.** Static testing comes first because it does not need running code — requirements, design documents and code can be reviewed as soon as they are written.

   **Static testing** means checking work products *without executing* the program. It includes reviews, walkthroughs, inspections and static code analysis by tools. Because it works on documents, it can start in the requirements phase, long before the program can run. **Dynamic testing** means executing the code with inputs and checking outputs, so it can only start once some code is working. Finding defects early through static testing is much cheaper than finding them later.

   Why the other options are wrong:
   - **(a) Dynamic testing** — needs executable code, so it comes after static testing.
   - **(b) Black box testing** — a dynamic technique; needs a runnable system.
   - **(c) White box testing** — also runs the code (statement, branch, path tests), so it is dynamic.

   **Remember for the exam**

   | Static testing | Dynamic testing |
   |---|---|
   | Code is not executed | Code is executed |
   | Done early (verification) | Done later (verification and validation) |
   | Reviews, walkthroughs, inspections, static analysis | Unit, integration, system, acceptance; black-box and white-box |
   | Finds defects (causes) | Finds failures (symptoms) |
   | Cheaper per defect | Costlier per defect |

   - Review types from least to most formal: **informal review → walkthrough (led by the author) → technical review → inspection (led by a trained moderator)**.

   </blockquote>
   </details>

21. **the testing have been stopped When ______** *[nipu bhai mcq 755]*  
   (a) the faults have been fixed  
   (b) all the tests run  
   (c) the time completed  
   (d) the risk are resolved

   answer: d — the risk are resolved  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) the risk are resolved.** Testing stops when the remaining risk is low enough to be acceptable — not simply when tests run out or faults are fixed.

   Exhaustive testing is impossible, so testing could go on forever. A team must therefore decide when to stop, using **exit criteria** set in the test plan. The modern view (ISTQB) is that this decision is based on **risk**: the most risky areas are tested first and most deeply, and testing stops when the risk of releasing the product is acceptable to the business. Coverage, open defect counts, time and budget are inputs to that risk decision.

   Why the other options are wrong:
   - **(a) the faults have been fixed** — we can never know that *all* faults are found and fixed; testing cannot prove absence of bugs.
   - **(b) all the tests run** — the planned tests may have run, but if serious risk remains (many failures, low coverage), testing should continue.
   - **(c) the time completed** — running out of time is a practical limit, but a deadline alone is a poor reason; quality risk still decides.

   **Remember for the exam**
   - Common **exit criteria**: required test coverage reached, all critical/high defects fixed, defect discovery rate has dropped, all planned tests executed, budget or deadline reached, residual risk accepted.
   - **Entry criteria** = conditions to *start* testing (e.g. test environment ready, build available).
   - **Risk-based testing** = prioritise tests by likelihood × impact of failure.
   - ISTQB principle: **exhaustive testing is impossible**.

   </blockquote>
   </details>

22. **______ is not Structural Testing?** *[nipu bhai mcq 756]*  
   (a) Parallel  
   (b) Acceptance  
   (c) Stress  
   (d) Regression

   answer: b — Acceptance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Acceptance.** Acceptance testing is done by users against the business requirements, purely from the outside, so it is not a structural test.

   *Structural testing* is testing that is based on how the system is built — its code, components and internal behaviour. In the system-testing classification used by many testing textbooks (William Perry), tests such as **stress**, execution, recovery, operations, compliance and security are *structural system tests*: they check that the system's structure can handle load, failures and real operation. **Acceptance testing** is different: the customer or end users check whether the product meets their business needs, without any concern for its internal structure. It is a black-box, user-oriented test level, so it is the option that is clearly not structural.

   Why the other options are not the best answer:
   - **(a) Parallel** — runs the new and old systems side by side with the same data to compare results; it exercises the new system's processing against the old one.
   - **(c) Stress** — loads the system beyond its limits to test its structure and capacity; Perry lists it as a structural test.
   - **(d) Regression** — re-runs existing tests after a change to check that the system's existing behaviour was not broken.

   Note: Perry actually places parallel and regression testing in the *functional* group, so strictly more than one option is not structural; the standard key for this MCQ is acceptance.

   **Remember for the exam**

   | Structural system tests (Perry) | Functional system tests (Perry) |
   |---|---|
   | Stress, Execution, Recovery, Operations, Compliance, Security | Requirements, Regression, Error handling, Manual support, Intersystem, Control, Parallel |

   - At the code level, **structural testing = white-box testing**; functional testing = black-box testing.
   - Acceptance testing includes **alpha**, **beta** and **UAT**.

   </blockquote>
   </details>

23. **Verification is ______** *[nipu bhai mcq 756]*  
   (a) Making sure that it is what the user really wants  
   (b) Checking that we are building the right system  
   (c) Checking that we are building the system right  
   (d) Performed by an independent test team

   answer: c — Checking that we are building the system right  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Checking that we are building the system right.** Verification checks that each work product matches its specification — "are we building the product right?" (Barry Boehm).

   **Verification** checks the product at every stage against the documents of the previous stage: is the design consistent with the SRS? Does the code follow the design? It is mostly done through reviews, walkthroughs and inspections, often without running the code. **Validation** asks a different question: "are we building the *right* product?" — does the finished software actually meet the user's real needs? It is done by running the software, for example in system testing and user acceptance testing.

   ![Verification vs validation for a banking fund-transfer feature: verification reviews requirement, design, rules and code; validation executes a transfer and checks balance, history and user experience](images/software-engineering-verification-vs-validation.webp)
   *Figure: Verification (review against specs) vs validation (run it and check user needs). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Making sure that it is what the user really wants** — this is **validation**.
   - **(b) Checking that we are building the right system** — also **validation**.
   - **(d) Performed by an independent test team** — that describes *independent V&V*, a way of organising testing, not the definition of verification.

   **Remember for the exam**

   | Verification | Validation |
   |---|---|
   | Are we building the product **right**? | Are we building the **right** product? |
   | Checks against specifications | Checks against user needs |
   | Mostly static (reviews, inspections, walkthroughs) | Dynamic (executing the software) |
   | Done during each phase | Done on the working product |
   | Done by developers, QA reviewers | Done by testers and users |

   - In the **V-model**, the left side is mostly verification and the right side mostly validation.

   </blockquote>
   </details>

24. **Which one of the following techniques is applied for usability testing?** *[nipu bhai mcq 755]*  
   (a) White box  
   (b) Black box  
   (c) Grey box  
   (d) All of the mentioned above

   answer: b — Black box  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Black box.** Usability testing checks how easy the software is to use from the user's side, without looking at the code, so it is a black box technique.

   **Black box testing** means testing a program only through its inputs and outputs. The tester treats the program like a closed box: they do not know or care how the code inside works. **Usability testing** is a kind of non-functional black box testing. Real users try tasks such as "log in" or "pay a bill", and the testers watch where they get confused. They judge screens, menus, messages and the flow of steps. None of this needs the source code.

   ![Black box testing: input goes into a closed box and output comes out, the inside is hidden](images/software-engineering-black-box-testing-input-output.webp)
   *Figure: Black box testing looks only at input and output. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) White box: needs full knowledge of the internal code, paths and conditions. Users judging ease of use never see code.
   - (c) Grey box: needs partial knowledge of the internals (for example the database design). Usability does not need it.
   - (d) All of the mentioned: wrong because only black box fits.

   **Remember for the exam**

   | Technique | Knowledge of code | Typical examples |
   |---|---|---|
   | Black box | None | Usability, acceptance, system testing, equivalence partitioning, boundary value analysis |
   | White box | Full | Statement, branch, condition and path coverage |
   | Grey box | Partial | Integration testing with some design knowledge |

   - Black box is also called *behavioural* or *functional* testing; white box is also called *glass box*, *clear box* or *structural* testing.

   </blockquote>
   </details>

25. **Testing of individual components by the developers are comes under ______** *[nipu bhai mcq 755]*  
   (a) Integration testing  
   (b) Validation testing  
   (c) Unit testing  
   (d) None of mentioned

   answer: c — Unit testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Unit testing.** Testing one single component (a function, method or class) on its own, usually by the developer who wrote it, is called unit testing.

   A **unit** is the smallest testable piece of a program. In **unit testing** the developer checks that this one piece gives the right output for given inputs. It is the first level of testing and is done during coding. If the unit needs other parts that are not ready, the developer uses **stubs** (fake called modules) and **drivers** (fake calling modules). Unit testing is mostly white box testing, because the developer knows the code.

   ![Levels of software testing from bottom to top: unit, integration, system, acceptance](images/software-engineering-levels-of-testing.webp)
   *Figure: The four levels of software testing. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Integration testing: tests several units *combined*, to check the interfaces between them. It comes after unit testing.
   - (b) Validation testing: checks that the whole software meets the customer's requirements ("did we build the right product?"). It is not about one component.
   - (d) None of mentioned: wrong because unit testing fits exactly.

   **Remember for the exam**

   | Level | What is tested | Usually done by |
   |---|---|---|
   | Unit | One module/function | Developer |
   | Integration | Interfaces between modules | Developers / testers |
   | System | Whole system vs. specification | Independent testers |
   | Acceptance | Business needs of customer | Customer / end users |

   - Order: Unit → Integration → System → Acceptance.
   - Verification = "Are we building the product right?"; Validation = "Are we building the right product?"

   </blockquote>
   </details>

26. **Which one is the main focus of acceptance testing.** *[nipu bhai mcq 756]*  
   (a) testing the system with other systems  
   (b) testing for a business perspective  
   (c) finding faults in the system  
   (d) testing the system with other systems

   answer: b — testing for a business perspective  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) testing for a business perspective.** Acceptance testing checks whether the finished system meets the business needs of the customer, so its main focus is the business view, not hunting for bugs.

   **Acceptance testing** is the last level of testing before release. It is usually done by the customer, end users or business representatives. They run real business scenarios ("can a clerk open a new account?") and decide whether to *accept* the software. Finding defects is not its main goal; earlier levels (unit, integration, system) should already have found most defects. Its goal is to build confidence that the system is fit for use.

   **Why the other options are wrong**
   - (a) and (d) testing the system with other systems: this describes *system integration testing* (checking how the system talks to other systems). Note that options (a) and (d) are printed the same.
   - (c) finding faults in the system: this is the main goal of the lower test levels such as system testing, not acceptance testing.

   **Remember for the exam**
   - **Alpha testing**: acceptance testing done by users at the *developer's site*, in a controlled setting.
   - **Beta testing**: done by real users at the *user's site*, in the real environment, after alpha testing.
   - **User Acceptance Testing (UAT)**: checks the system against user needs.
   - **Operational Acceptance Testing (OAT)**: checks backup, recovery and maintenance readiness.
   - **Contract / regulation acceptance testing**: checks the system against a contract or law.
   - Acceptance testing is black box testing.

   </blockquote>
   </details>

27. **Full form of ITG.** *[nipu bhai mcq 756]*  
   (a) individual testing group  
   (b) integration testing group  
   (c) instantaneous test group  
   (d) independent test group

   answer: d — independent test group  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) independent test group.** ITG stands for **Independent Test Group**: a testing team that is separate from the developers who built the software.

   The idea comes from Pressman's *Software Engineering*. A developer who tests their own code tends to test "gently", because they want the code to pass. An **independent test group** has no such conflict of interest. Its job is to try to break the software and find errors. The ITG often reports to the Software Quality Assurance (SQA) team, which keeps it independent. The developer and the ITG still work together: the developer does unit testing and fixes the errors the ITG finds, while the ITG mainly does higher-level testing such as system testing.

   **Why the other options are wrong**
   - (a) individual testing group, (b) integration testing group and (c) instantaneous test group are not standard terms in software testing. The "I" means *independent*.

   **Remember for the exam**
   - ITG removes the bias of "the builder testing what he built".
   - Developer: does unit testing (and often integration testing).
   - ITG: joins from the start of the project and mainly does system-level testing.
   - SQA = Software Quality Assurance; ITG usually reports to SQA.
   - Related idea in ISTQB: *independent testing* — the more independent the tester, the more defects they tend to find.

   </blockquote>
   </details>

28. **Which of the following is/are White box technique?\** *[nipu bhai mcq 756]*  
   (a) Statement Testing  
   (b) Decision Testing  
   (c) Condition Coverage  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Statement testing, decision testing and condition coverage all need the source code, so all three are white box techniques.

   **White box testing** (also called glass box or structural testing) designs test cases by looking at the program's internal code and logic. Its techniques are measured as *coverage*: how much of the code the tests have exercised.
   - **Statement testing / statement coverage**: every executable statement runs at least once.
   - **Decision testing / branch coverage**: every decision (such as an `if`) takes both its TRUE and FALSE outcome at least once.
   - **Condition coverage**: every single condition inside a compound decision (like `a > 0` and `b < 5` in `a > 0 && b < 5`) becomes both TRUE and FALSE at least once.

   You cannot do any of these without seeing the code, so they are all white box.

   **Why the other options are wrong**
   - (a), (b), (c) alone: each one is correct, but choosing one ignores the other two. "All of the mentioned" covers them all.

   **Remember for the exam**
   - Other white box techniques: **path testing** (uses a control flow graph and cyclomatic complexity), **loop testing**, **data flow testing**, multiple condition coverage.
   - 100% branch coverage guarantees 100% statement coverage, but not the other way round.
   - Cyclomatic complexity $V(G) = E - N + 2$ = number of decisions + 1.
   - Black box techniques (not white box): equivalence partitioning, boundary value analysis, decision table, state transition, cause-effect graphing.

   </blockquote>
   </details>

29. **Alpha testing is done at** *[nipu bhai mcq 756]*  
   (a) Developer’s end  
   (b) User’s end  
   (c) Developer’s & User’s end  
   (d) None of the mentioned

   answer: a — Developer’s end  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Developer's end.** Alpha testing is done at the developer's site, in a controlled environment, before the product goes out to real users.

   **Alpha testing** is a type of acceptance testing done near the end of development. Users (or internal staff acting as users) try the software while the developers watch and record problems. Because it happens at the developer's place, the developer can fix errors quickly, and small design changes are still possible. After alpha testing comes **beta testing**, which happens at the user's site.

   **Why the other options are wrong**
   - (b) User's end: this is beta testing, done by real customers in their own environment, with no developer present.
   - (c) Developer's & User's end: alpha is only at the developer's end; beta covers the user's end.
   - (d) None of the mentioned: wrong because (a) is correct.

   **Remember for the exam**

   | Point | Alpha testing | Beta testing |
   |---|---|---|
   | Place | Developer's site | User's (customer's) site |
   | Done by | Internal staff / selected users, developer present | Real end users, developer absent |
   | Environment | Controlled (lab) | Real, uncontrolled |
   | Order | First | After alpha |
   | Testing type | White box and black box | Black box |
   | Also called | Internal acceptance testing | Field testing / pre-release testing |

   </blockquote>
   </details>

30. **Boundary value analysis belongs to?** *[nipu bhai mcq 756]*  
   (a) White Box Testing  
   (b) Black Box Testing  
   (c) White Box & Black Box Testing  
   (d) None of the mentioned

   answer: b — Black Box Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Black Box Testing.** Boundary value analysis picks test inputs from the edges of the allowed input ranges, using only the specification, so it is a black box technique.

   **Boundary value analysis (BVA)** is based on a simple fact: errors often happen at the edges of an input range, for example when a programmer writes `<` instead of `<=`. So BVA tests values exactly at, just below and just above each boundary. Example: if a field accepts ages 18 to 60, BVA tests 17, 18, 19, 59, 60 and 61. The tester only needs the rule "18 to 60" from the requirements, not the code. That is why BVA is black box.

   BVA is used together with **equivalence partitioning**, which divides the inputs into groups (valid and invalid) that the program should treat the same way. BVA then tests the edges of those groups.

   **Why the other options are wrong**
   - (a) White Box Testing: white box techniques need the code (statement, branch, path coverage). BVA does not.
   - (c) White Box & Black Box Testing: BVA is classed only as black box.
   - (d) None of the mentioned: wrong because (b) is correct.

   **Remember for the exam**
   - Black box techniques: equivalence partitioning, BVA, decision table testing, state transition testing, cause-effect graphing, use case testing, error guessing.
   - For one variable with range [min, max], standard BVA uses: min, min+1, nominal, max−1, max.
   - For *n* variables, basic BVA needs $4n + 1$ test cases; robust BVA (also tests min−1 and max+1) needs $6n + 1$.

   </blockquote>
   </details>

31. **Which testing checks whether different modules work correctly when integrated?** *[nipu bhai mcq 765]*  
   (a) Unit Testing  
   (b) Integration Testing  
   (c) Acceptance Testing  
   (d) Regression Testing

   answer: b — Integration Testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Integration Testing.** Integration testing combines separately tested modules and checks that they work correctly together.

   Each module may pass its own unit tests and still fail when joined with others. The problems usually lie at the **interfaces**: wrong parameters, wrong data formats, or wrong order of calls. **Integration testing** finds these interface errors. For example, Module A (login), Module B (account) and Module C (payment) are tested together to see whether data passes correctly from one to the next.

   **Why the other options are wrong**
   - (a) Unit Testing: tests one module *alone*, not modules together.
   - (c) Acceptance Testing: the customer checks that the whole system meets business needs.
   - (d) Regression Testing: re-runs old tests after a code change, to make sure the change did not break working features.

   **Remember for the exam**

   | Integration approach | How it works | Helper needed |
   |---|---|---|
   | Big bang | All modules joined at once, then tested | None (but errors are hard to locate) |
   | Top-down | Start from the top module, go down | **Stubs** (stand in for lower modules) |
   | Bottom-up | Start from the lowest modules, go up | **Drivers** (stand in for higher modules) |
   | Sandwich / hybrid | Top-down and bottom-up together | Both stubs and drivers |

   - Integration testing comes after unit testing and before system testing.

   </blockquote>
   </details>

## Software Design & Metrics (29)

1. **Which is not a product metric?** *[nipu bhai mcq 396]*  
   (a) Size  
   (b) Reliability  
   (c) Productivity  
   (d) Functionality

   answer: c — Productivity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Productivity.** Productivity measures how efficiently the team works (for example lines of code or function points per person-month). It describes the development *process*, not the software *product*.

   Software metrics are numbers that measure something about software development. They are usually grouped as:
   - **Product metrics**: describe the software itself — its size, complexity, design features, performance, reliability, functionality and quality.
   - **Process metrics**: describe how well the development process works — effort, time taken, defect removal efficiency, productivity.
   - **Project metrics**: describe the project — cost, schedule, staffing, and also productivity.

   Productivity tells you how well the team is working, not what the finished software is like. So it is the odd one out here.

   **Why the other options are wrong**
   - (a) Size: a product metric (for example LOC or function points of the program).
   - (b) Reliability: a product metric (for example mean time between failures).
   - (d) Functionality: a product metric; it describes the features the software provides.

   **Remember for the exam**

   | Category | Examples |
   |---|---|
   | Product | LOC, function points, cyclomatic complexity, defect density, reliability, functionality |
   | Process | Effort, defect removal efficiency, defect injection rate, productivity, efficiency |
   | Project | Cost, schedule, staffing pattern, productivity, estimation accuracy |

   - Productivity = Size ÷ Effort (e.g. KLOC per person-month).

   </blockquote>
   </details>

2. **Which is NOT a process metric?** *[nipu bhai mcq 396]*  
   (a) Productivity  
   (b) Functionality  
   (c) Quality  
   (d) Efficiency

   answer: b — Functionality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Functionality.** Functionality describes what features the finished software offers, so it is a *product* metric, not a process metric.

   A **process metric** measures the way the software is built: how much effort it took, how efficient the team was, and how good the process is at finding and removing defects. A **product metric** measures the software itself: its size, complexity, reliability and the functions it offers. Functionality answers "what does the software do?", which is a question about the product.

   **Why the other options are wrong**
   - (a) Productivity: output per unit of effort (e.g. function points per person-month) — a process metric.
   - (c) Quality: in this classification, process quality (such as defect removal efficiency) is measured as a process metric.
   - (d) Efficiency: how well the process uses time and resources — a process metric.

   **Remember for the exam**
   - Product metrics: size (LOC, function points), complexity, reliability, functionality, performance, maintainability.
   - Process metrics: effort, productivity, efficiency, defect removal efficiency (DRE), defect injection rate.
   - Project metrics: cost, schedule, staffing.
   - DRE $= E / (E + D)$, where E = errors found before delivery and D = defects found after delivery.
   - Function point analysis measures *functionality* of the product, independent of the programming language.

   </blockquote>
   </details>

3. **UML stands for** *[nipu bhai mcq 396]*  
   (a) Uniform modeling language  
   (b) Unified modeling language  
   (c) Unit modeling language  
   (d) Universal modeling language

   answer: b — Unified modeling language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Unified modeling language.** UML stands for **Unified Modeling Language**, a standard visual language for drawing diagrams of a software system.

   UML is called "unified" because it joined three earlier object-oriented methods into one. Grady Booch, James Rumbaugh and Ivar Jacobson (the "three amigos") created it at Rational Software. The Object Management Group (OMG) adopted it as a standard in 1997. UML is not a programming language; it is a set of diagram types used to specify, visualize and document software designs.

   **Why the other options are wrong**
   - (a) Uniform, (c) Unit and (d) Universal modeling language: these are not real expansions. The "U" means *Unified*.

   **Remember for the exam**
   - UML diagrams fall into two groups:

   | Structural (static) diagrams | Behavioural (dynamic) diagrams |
   |---|---|
   | Class, Object, Component, Deployment, Package, Composite structure, Profile | Use case, Activity, State machine, Sequence, Communication (collaboration), Timing, Interaction overview |

   - UML 2.x has 14 diagram types.
   - Sequence and communication diagrams are *interaction* diagrams.
   - Standardised by OMG; current major version is UML 2.5.

   </blockquote>
   </details>

4. **The term module used during design phase refers to** *[nipu bhai mcq 397]*  
   (a) Function  
   (b) Procedure  
   (c) Sub program  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** In the design phase, a *module* is any named, separately written unit of the program — it may be a function, a procedure or a subprogram.

   **Modular design** means breaking a large system into smaller parts called modules. Each module does one job and can be written, tested and changed on its own. Different languages give these units different names: C calls them *functions*, Pascal has *procedures* and *functions*, and FORTRAN calls them *subprograms* or *subroutines*. In design they are all simply modules. Good modules have **high cohesion** (strong internal focus) and **low coupling** (weak dependence on other modules).

   **Why the other options are wrong**
   - (a) Function, (b) Procedure, (c) Sub program: each is a kind of module, but no single one is the complete answer, so "All of the above" is correct.

   **Remember for the exam**
   - Benefits of modularity: easier to understand, test, maintain and reuse; work can be split among programmers.
   - Too many tiny modules raise the *integration* cost; too few large modules raise the *development* cost. There is a minimum-cost region in between.
   - A structure chart shows modules as boxes and the calls between them as arrows.
   - Good modularity = high cohesion + low coupling.

   </blockquote>
   </details>

5. **The most desirable form of coupling is** *[nipu bhai mcq 403]*  
   (a) Control  
   (b) Data  
   (c) Common  
   (d) Content

   answer: b — Data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Data.** In data coupling, modules talk to each other only by passing the simple data items they need as parameters. This is the loosest, safest kind of coupling, so it is the most desirable.

   **Coupling** is the degree to which modules depend on each other. Good design wants **low coupling**, so that a change in one module does not ripple into others. In **data coupling**, module A calls module B and passes, say, `amount` and `rate`, and B returns `interest`. B does not touch A's internals, and A does not tell B how to behave. Each module can be understood, tested and replaced on its own.

   ![Types of coupling arranged from best (data coupling) at the top to worst (content coupling) at the bottom](images/software-engineering-coupling-types-best-to-worst.png)
   *Figure: Types of coupling from best to worst. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Control: one module passes a flag that decides what the other module does, so it depends on the other's logic.
   - (c) Common: modules share global data; a change to that data can break every module using it.
   - (d) Content: one module changes another's internal data or code — the worst kind.

   **Remember for the exam**

   | Rank | Coupling type | What the modules share |
   |---|---|---|
   | Best | Data | Only the simple data items they need, as parameters |
   | 2 | Stamp | A whole record/structure, though only part is used |
   | 3 | Control | A flag that controls the other module's logic |
   | 4 | External | An outside format, protocol or device |
   | 5 | Common | Global data |
   | Worst | Content | One module changes or jumps into another's internals |

   - Aim: **low coupling, high cohesion**.

   </blockquote>
   </details>

6. **The worst type of coupling is** *[nipu bhai mcq 403]*  
   (a) Content  
   (b) Common  
   (c) External  
   (d) Data coupling

   answer: a — Content  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Content.** In content coupling one module directly reads or changes the internal data of another module, or jumps into the middle of its code. This makes the two modules completely dependent, so it is the worst type of coupling.

   **Coupling** measures how much modules depend on each other. With **content coupling**, module A "reaches inside" module B — for example it modifies B's local variable or branches into B's code. Now any change inside B can silently break A. B cannot be tested or reused on its own, and finding bugs becomes very hard. That is why it sits at the very bottom of the coupling scale.

   **Why the other options are wrong**
   - (b) Common: modules share global data. This is bad, but still better than content coupling because no module enters another's code.
   - (c) External: modules depend on an outside format, protocol or device. Bad, but less harmful.
   - (d) Data coupling: the best type — only needed data is passed as parameters.

   **Remember for the exam**

   | Rank | Coupling type | What the modules share |
   |---|---|---|
   | Best | Data | Only the simple data items they need, as parameters |
   | 2 | Stamp | A whole record/structure, though only part is used |
   | 3 | Control | A flag that controls the other module's logic |
   | 4 | External | An outside format, protocol or device |
   | 5 | Common | Global data |
   | Worst | Content | One module changes or jumps into another's internals |

   - Order to memorise (best → worst): **D**ata, **S**tamp, **C**ontrol, **E**xternal, **C**ommon, **C**ontent.

   </blockquote>
   </details>

7. **The most desirable form of cohesion is** *[nipu bhai mcq 403]*  
   (a) Logical cohesion  
   (b) Procedural cohesion  
   (c) Functional cohesion  
   (d) Temporal cohesion

   answer: c — Functional cohesion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Functional cohesion.** In functional cohesion, every part of a module works together to perform one single, well-defined task. This is the strongest and most desirable cohesion.

   **Cohesion** measures how closely the parts *inside* one module belong together. Good design wants **high cohesion**. A module like `computeSquareRoot()` or `calculateTax()` is functionally cohesive: everything in it exists only to do that one job. Such modules are easy to understand, test and reuse, and a change to one task touches only one module.

   ![Types of cohesion arranged from high (functional) at the top to low (coincidental) at the bottom](images/software-engineering-cohesion-types-high-to-low.png)
   *Figure: Types of cohesion from highest to lowest. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) Logical cohesion: parts do the same *category* of work (e.g. all input routines) but are otherwise different; one is picked by a flag. Weak.
   - (b) Procedural cohesion: parts are grouped because they run in a fixed order of steps. Medium.
   - (d) Temporal cohesion: parts are grouped only because they run at the same time, like start-up code. Weak.

   **Remember for the exam**

   | Rank | Cohesion type | Why the parts are grouped |
   |---|---|---|
   | Best | Functional | All parts do one single task |
   | 2 | Sequential | Output of one part is input to the next |
   | 3 | Communicational | Parts work on the same input/output data |
   | 4 | Procedural | Parts follow a fixed order of steps |
   | 5 | Temporal | Parts run at the same time (e.g. initialisation) |
   | 6 | Logical | Parts do the same *kind* of job (e.g. all input routines) |
   | Worst | Coincidental | No real relation at all |

   - Good design = **high cohesion + low coupling**.

   </blockquote>
   </details>

8. **The worst type of cohesion is** *[nipu bhai mcq 404]*  
   (a) Temporal cohesion  
   (b) Coincidental cohesion  
   (c) Logical cohesion  
   (d) Sequential cohesion

   answer: b — Coincidental cohesion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Coincidental cohesion.** In coincidental cohesion the parts of a module have no meaningful relation to each other; they were put together by chance. So it is the worst (lowest) type of cohesion.

   **Cohesion** is how strongly the elements inside one module belong together. A coincidentally cohesive module is like a "utilities" file that holds `printReport()`, `sortArray()` and `openDoor()` just because there was space. Nothing ties them together. Such a module is hard to name, hard to understand and hard to maintain, because a change for one purpose may disturb unrelated code.

   **Why the other options are wrong**
   - (a) Temporal cohesion: parts run at the same time (e.g. initialisation). Weak, but at least there is a time link.
   - (c) Logical cohesion: parts do the same category of job. Weak, but better than random.
   - (d) Sequential cohesion: the output of one part feeds the next. This is strong cohesion, second only to functional.

   **Remember for the exam**

   | Rank | Cohesion type | Why the parts are grouped |
   |---|---|---|
   | Best | Functional | All parts do one single task |
   | 2 | Sequential | Output of one part is input to the next |
   | 3 | Communicational | Parts work on the same input/output data |
   | 4 | Procedural | Parts follow a fixed order of steps |
   | 5 | Temporal | Parts run at the same time (e.g. initialisation) |
   | 6 | Logical | Parts do the same *kind* of job (e.g. all input routines) |
   | Worst | Coincidental | No real relation at all |

   - Worst coupling = content; worst cohesion = coincidental.
   - Best coupling = data; best cohesion = functional.

   </blockquote>
   </details>

9. **Which one is not a strategy for design?** *[nipu bhai mcq 404]*  
   (a) Bottom up design  
   (b) Top down design  
   (c) Embedded design  
   (d) Hybrid design

   answer: c — Embedded design  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Embedded design.** The standard software design strategies are top-down, bottom-up and hybrid. "Embedded design" is not a design strategy; it refers to designing embedded systems (software built into devices).

   A **design strategy** is the order in which designers break a system into modules.
   - **Top-down design** starts with the whole system and splits it step by step into smaller sub-modules until each is simple. It suits new systems built from scratch.
   - **Bottom-up design** starts from small, basic modules (often existing ones) and combines them into bigger ones until the whole system is formed. It suits systems built from existing parts.
   - **Hybrid design** mixes both: the overall shape is planned top-down while reusable parts are built bottom-up. Most real projects use this.

   **Why the other options are wrong**
   - (a) Bottom up design, (b) Top down design, (d) Hybrid design: all three are recognised design strategies.

   **Remember for the exam**
   - Another way to classify design: **function-oriented design** (system seen as functions; uses DFDs and structure charts) vs **object-oriented design** (system seen as objects; uses UML class diagrams).
   - Top-down design is linked with **stepwise refinement** (Niklaus Wirth).
   - Top-down integration testing needs **stubs**; bottom-up needs **drivers**.

   </blockquote>
   </details>

10. **The relationship of data elements in a module is called** *[nipu bhai mcq 410]*  
   (a) Coupling  
   (b) Cohesion  
   (c) Modularity  
   (d) None of the above

   answer: b — Cohesion  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cohesion.** Cohesion is the measure of how strongly the data and processing elements *inside one module* are related to each other.

   Think of a module as a box. **Cohesion** looks *inside* the box: do the parts belong together and serve one purpose? **Coupling** looks *between* boxes: how much do separate modules depend on each other? A module whose elements all work on one task has high cohesion, which is what good design wants.

   **Why the other options are wrong**
   - (a) Coupling: describes the relationship *between* different modules, not the elements within one module.
   - (c) Modularity: the general idea of dividing a system into modules; it is not the measure of how related a module's internal parts are.
   - (d) None of the above: wrong because cohesion fits.

   **Remember for the exam**

   | Term | Looks at | Good design wants |
   |---|---|---|
   | Cohesion | Inside one module (intra-module) | High |
   | Coupling | Between modules (inter-module) | Low |

   - Cohesion types (best → worst): functional, sequential, communicational, procedural, temporal, logical, coincidental.
   - Coupling types (best → worst): data, stamp, control, external, common, content.
   - Cohesion is about *functional strength*; coupling is about *interdependence*.

   </blockquote>
   </details>

11. **The extent to which different modules are dependent upon each other is called** *[nipu bhai mcq 410]*  
   (a) Coupling  
   (b) Cohesion  
   (c) Modularity  
   (d) Stability

   answer: a — Coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Coupling.** Coupling is the degree to which different modules depend on each other.

   When module A uses module B's data, calls it, or relies on its behaviour, the two are **coupled**. If the coupling is high, a change in B forces changes in A, and the modules cannot be tested or reused separately. Good design wants **low coupling**, so each module can be changed with little effect on others.

   **Why the other options are wrong**
   - (b) Cohesion: measures how related the parts *inside* a single module are, not the dependence between modules.
   - (c) Modularity: the act of dividing a system into modules; it does not measure their dependence.
   - (d) Stability: refers to how resistant a design is to change; it is not the name of inter-module dependence.

   **Remember for the exam**
   - Coupling = **inter**-module dependence → keep it **low**.
   - Cohesion = **intra**-module relatedness → keep it **high**.
   - Coupling types from best to worst: data → stamp → control → external → common → content.
   - **Stamp coupling**: a whole data structure is passed when only part is needed.
   - **Control coupling**: a flag is passed that controls the called module's logic.
   - **Common coupling**: modules share global variables.

   </blockquote>
   </details>

12. **The main objective of designing various modules of a software system is:** *[nipu bhai mcq 410]*  
   (a) To decrease the cohesion and to increase the coupling.  
   (b) To increase the cohesion and to decrease the coupling.  
   (c) To increase the coupling only.  
   (d) To increase the cohesion only.

   answer: b — To increase the cohesion and to decrease the coupling.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To increase the cohesion and to decrease the coupling.** The goal of modular design is modules that are strongly focused inside (high cohesion) and weakly tied to each other (low coupling).

   **Cohesion** is how closely the parts inside one module work toward one purpose. **Coupling** is how much separate modules depend on each other. High cohesion makes each module easy to understand and reuse. Low coupling means a change or bug in one module stays inside that module. Together they give **functional independence**, which makes software easier to test, maintain and extend.

   **Why the other options are wrong**
   - (a) Decrease cohesion and increase coupling: this is the opposite of good design; it creates tangled, fragile code.
   - (c) Increase the coupling only: more coupling makes modules depend on each other more — bad.
   - (d) Increase the cohesion only: half right, but the goal also includes lowering coupling.

   **Remember for the exam**
   - Good design: **high cohesion, low coupling** (often asked as "High and low").
   - Functional independence is measured by two things: cohesion and coupling.
   - Best cohesion: functional; worst: coincidental.
   - Best coupling: data; worst: content.
   - Benefits: easier maintenance, fewer side effects, better reuse, parallel development.

   </blockquote>
   </details>

13. **In transform analysis, input portion is called:** *[nipu bhai mcq 411]*  
   (a) Afferent branch  
   (b) Efferent branch.  
   (c) Central Transform  
   (d) None of the above

   answer: a — Afferent branch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Afferent branch.** In transform analysis, the input portion of the data flow diagram is called the afferent branch.

   **Transform analysis** is a method from structured design for turning a data flow diagram (DFD) into a **structure chart** (a tree of modules). It splits the DFD into three parts:
   - **Afferent branch** (input part): the processes that read raw input and turn it into clean internal data. "Afferent" means *carrying inward*.
   - **Central transform**: the core processes that do the main work on the data.
   - **Efferent branch** (output part): the processes that turn results into the final output format. "Efferent" means *carrying outward*.

   The structure chart then gets a root (main) module that calls one module for the afferent branch on the left, one for the central transform in the middle, and one for the efferent branch on the right.

   **Why the other options are wrong**
   - (b) Efferent branch: this is the *output* portion.
   - (c) Central Transform: the middle *processing* portion.
   - (d) None of the above: wrong because (a) is correct.

   **Remember for the exam**
   - Transform analysis: used when data flows in a straight input → process → output line.
   - **Transaction analysis**: used when one input (a *transaction*) can trigger one of several different action paths; the deciding process is the **transaction center**.
   - Transaction structure: a reception (input) branch and a dispatch branch that calls one of the action modules.

   </blockquote>
   </details>

14. **Which type of coupling is least preferred?** *[nipu bhai mcq 412]*  
   (a) Content coupling  
   (b) Data coupling  
   (c) Control coupling  
   (d) Common coupling

   answer: a — Content coupling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Content coupling.** Content coupling is the least preferred coupling, because one module directly changes or jumps into the internal code or data of another.

   **Coupling** is how much modules depend on each other; good design keeps it low. In **content coupling**, module A might change a local variable of module B, or branch into the middle of B's code. Then A depends on every internal detail of B. Any change to B can break A, and neither can be tested or reused alone. That is the highest possible dependence.

   **Why the other options are wrong**
   - (b) Data coupling: the *most* preferred type; only needed data passes as parameters.
   - (c) Control coupling: one module passes a flag that steers the other. Medium — better than content.
   - (d) Common coupling: modules share global data. Bad, but still better than content coupling.

   **Remember for the exam**

   | Rank | Coupling |
   |---|---|
   | Best (lowest) | Data |
   | 2 | Stamp |
   | 3 | Control |
   | 4 | External |
   | 5 | Common |
   | Worst (highest) | Content |

   - Worst cohesion is coincidental; worst coupling is content.
   - Content coupling is also called *pathological coupling*.

   </blockquote>
   </details>

15. **Which of the following combination is preferred with respect to cohesion and coupling:** *[nipu bhai mcq 412]*  
   (a) Low and low  
   (b) Low and high  
   (c) High and low  
   (d) High and high

   answer: c — High and low  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) High and low.** A good design has **high cohesion** and **low coupling**.

   **Cohesion** measures how closely the parts inside one module belong together. High cohesion means each module does one clear job. **Coupling** measures how much separate modules depend on each other. Low coupling means modules can be changed, tested and reused on their own. The two go together: when each module is well focused, it rarely needs to reach into other modules. This pair is called **functional independence**.

   **Why the other options are wrong**
   - (a) Low and low: low cohesion means each module mixes unrelated jobs — hard to understand.
   - (b) Low and high: the worst combination — scattered modules that also depend heavily on each other.
   - (d) High and high: focused modules, but tightly tied together; a change in one still breaks others.

   **Remember for the exam**

   | | Cohesion | Coupling |
   |---|---|---|
   | Measures | Strength inside a module | Dependence between modules |
   | Want | High | Low |
   | Best type | Functional | Data |
   | Worst type | Coincidental | Content |

   - Rule of thumb: "**Highly cohesive, loosely coupled**".

   </blockquote>
   </details>

16. **Difference between flow-chart and data-flow diagram is:** *[nipu bhai mcq 412]*  
   (a) There is no difference.  
   (b) Usage in high level design and low level design.  
   (c) Control flow and data flow.  
   (d) Used in application programs and system programs.

   answer: c — Control flow and data flow.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Control flow and data flow.** A flowchart shows the *flow of control* (which step runs next, decisions and loops), while a data flow diagram (DFD) shows the *flow of data* (where data comes from, how it is changed, and where it goes).

   A **flowchart** describes the logic of a program step by step: start, process, decision (yes/no), loop, end. It answers "in what order do things happen?". A **DFD** describes a system as processes that transform data, external entities that send or receive data, and data stores that hold data. A DFD has no decisions and no loops; it does not show order or timing. It answers "what data moves where?".

   **Why the other options are wrong**
   - (a) There is no difference: they show different things and use different symbols.
   - (b) High level vs low level design: both can be drawn at various levels; this is not the defining difference.
   - (d) Application vs system programs: both are used for any kind of program.

   **Remember for the exam**

   | Point | Flowchart | DFD |
   |---|---|---|
   | Shows | Control flow, order of steps | Data flow between processes |
   | Decisions/loops | Yes | No |
   | Main symbols | Oval, rectangle, diamond, arrow | Process (circle/bubble), external entity (square), data store (open rectangle), data flow (arrow) |
   | Levels | — | Level 0 = **context diagram**, then Level 1, 2 … |

   - DFD notations: Yourdon–DeMarco and Gane–Sarson.
   - Balancing: data flows into and out of a parent process must match its child diagram.

   </blockquote>
   </details>

17. **While designing the user interface, one should** *[nipu bhai mcq 414]*  
   (a) Use as many short cuts as possible.  
   (b) Use as many defaults as possible.  
   (c) Use as many visual layouts as possible.  
   (d) Reduce the demand on short-term memory.

   answer: d — Reduce the demand on short-term memory.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Reduce the demand on short-term memory.** A good user interface should not force the user to remember things; it should show the needed information on screen.

   People can hold only a few items in short-term memory (about 7 ± 2). If a user must remember a command name or a code from a previous screen, they make mistakes. So UI design rules — Pressman's "golden rules" and Shneiderman's eight golden rules — both say: **reduce the user's memory load**. Ways to do it: use menus instead of typed commands (*recognition rather than recall*), give meaningful defaults, show visual cues, keep earlier entries visible, and never make the user type the same data twice.

   **Why the other options are wrong**
   - (a) As many shortcuts as possible: shortcuts help expert users, but too many must be memorised and confuse new users.
   - (b) As many defaults as possible: defaults help only when they are meaningful; "as many as possible" is not a rule.
   - (c) As many visual layouts as possible: many different layouts break *consistency* and confuse the user.

   **Remember for the exam**
   - Pressman's three golden rules of UI design:
     - Place the user in control.
     - Reduce the user's memory load.
     - Make the interface consistent.
   - Shneiderman's eight golden rules include: strive for consistency, enable shortcuts for frequent users, offer informative feedback, design dialogs to yield closure, prevent errors, permit easy reversal of actions, keep users in control, **reduce short-term memory load**.

   </blockquote>
   </details>

18. **The Warnier diagram enables analyst** *[nipu bhai mcq 415]*  
   (a) To represent information hierarchy in a compact manner.  
   (b) To further identify requirement.  
   (c) To estimate the total cost involved.  
   (d) None of the above

   answer: a — To represent information hierarchy in a compact manner.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) To represent information hierarchy in a compact manner.** A Warnier (Warnier–Orr) diagram uses nested brackets to show how data or processes break down level by level, giving a compact picture of an information hierarchy.

   The **Warnier–Orr diagram** was developed by Jean-Dominique Warnier and Kenneth Orr in the 1970s. It is drawn left to right. A brace `{` groups the parts of an item, and each further brace shows the next level down. For example, "Customer file" breaks into many "Customer records", each of which breaks into name, address and orders. The diagram can show four basic ideas: **hierarchy**, **sequence** (items listed top to bottom), **repetition** (a count like (1, n) under an item) and **alternation** (choice, shown with a special ⊕ symbol). Designers often build it backwards from the desired output.

   **Why the other options are wrong**
   - (b) To further identify requirement: requirements are found with interviews, use cases and similar tools, not Warnier diagrams.
   - (c) To estimate the total cost involved: cost is estimated with models like COCOMO or function points.
   - (d) None of the above: wrong because (a) is correct.

   **Remember for the exam**
   - Warnier–Orr diagram: hierarchical, bracket-based, read left to right; used for data structures and program logic.
   - Related design tools: **DFD** (data flow), **structure chart** (module hierarchy and calls), **HIPO chart** (Hierarchy plus Input-Process-Output), **Jackson diagram** (tree of data/program structure), **decision table / decision tree** (logic).

   </blockquote>
   </details>

19. **Top down design does not require** *[nipu bhai mcq 415]*  
   (a) Step-wise refinement  
   (b) Loop invariants  
   (c) Flow charting  
   (d) Modularity

   answer: b — Loop invariants  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Loop invariants.** Top-down design needs stepwise refinement, modularity and usually charts of the logic, but it does not need loop invariants, which belong to program verification.

   **Top-down design** starts with the whole problem and breaks it into smaller and smaller sub-problems. This breaking down is called **stepwise refinement**. Each resulting piece becomes a module, so the method naturally produces **modularity**. Designers often draw the steps as flowcharts or hierarchy charts.

   A **loop invariant** is a condition that is true before and after every iteration of a loop. It is used to *prove* that a loop is correct (formal verification). That is a separate activity; you can do top-down design without ever writing a loop invariant.

   **Why the other options are wrong**
   - (a) Step-wise refinement: this is the core of top-down design.
   - (c) Flow charting: commonly used to express the refined steps.
   - (d) Modularity: top-down design produces a hierarchy of modules.

   **Remember for the exam**
   - Stepwise refinement was proposed by **Niklaus Wirth** (1971).
   - Top-down design: whole → parts; suits new systems. Bottom-up: parts → whole; suits systems using existing components.
   - Top-down testing uses **stubs**; bottom-up testing uses **drivers**.
   - Loop invariant: true at the start (initialization), stays true each pass (maintenance), and gives the result at the end (termination).

   </blockquote>
   </details>

20. **Design phase will usually be** *[nipu bhai mcq 415]*  
   (a) Top-down  
   (b) Bottom-up  
   (c) Random  
   (d) Centre fringing

   answer: a — Top-down  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Top-down.** The design phase usually works top-down: it starts from the overall system and refines it step by step into smaller modules.

   In the design phase, the designer first knows *what* the whole system must do (from the requirements). So the natural path is to draw the top-level architecture first, then split each part into sub-modules, and continue until each module is small enough to code. This is **top-down design** with **stepwise refinement**. Bottom-up thinking is used mainly when existing components are reused, and in practice many projects mix both (hybrid), but the usual description of the design phase is top-down.

   **Why the other options are wrong**
   - (b) Bottom-up: builds the system from existing small parts; more typical of coding and integration than of the design phase.
   - (c) Random: design is never random; it follows a method.
   - (d) Centre fringing: not a design approach.

   **Remember for the exam**
   - Design levels: **architectural (high-level) design** → **detailed (low-level) design**.
   - High-level design output: module structure, interfaces (e.g. structure chart).
   - Low-level design output: algorithms and data structures of each module (e.g. pseudocode).
   - Coding and unit testing then often proceed bottom-up.
   - Good design criteria: high cohesion, low coupling.

   </blockquote>
   </details>

21. **In a data flow diagram, the segment shown below is identified as having transaction flow characteristics, with p2 identified as the transaction center a first level architectural design of this segment will result in a set of process modules with an associated invocation sequence. The most appropriate architecture is** *[nipu bhai mcq 417]*  
   (a) p1 invokes p2, p2 invokes either p3, or p4, or p5  
   (b) p2 invokes p1, and then invokes p3, or p4, or p5  
   (c) A new module Tc is defined to control the transaction flow. This module Tc first invokes p1 and then invokes p2. p2 in turn invokes p3, or p4, or p5  
   (d) A new module Tc is defined to control the transaction flow. This module Tc invokes p2. p2 invokes p1, and then invokes p3, or p4, or p5

   answer: c — A new module Tc is defined to control the transaction flow. This module Tc first invokes p1 and then invokes p2. p2 in turn invokes p3, or p4, or p5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A new module Tc is defined to control the transaction flow. Tc first invokes p1 and then invokes p2; p2 in turn invokes p3, or p4, or p5.** This follows the standard transaction-analysis mapping: a new controller module on top, a reception branch (p1) and a dispatch branch at the transaction center (p2).

   This is GATE IT 2005 Q66. The figure is not reproduced here, but the options show the DFD segment: p1 feeds p2, and p2 sends the data to one of p3, p4 or p5.

   **Transaction analysis** is used when one input (a *transaction*) can trigger one of several different action paths. The process that looks at the transaction and picks the path is the **transaction center** (here p2). The standard mapping into a structure chart is:
   - Create a new top module, the **transaction controller** (Tc).
   - Tc first calls the **reception branch** — the process that reads the input (p1).
   - Tc then calls the **dispatcher** at the transaction center (p2).
   - The dispatcher calls exactly one **action module** (p3, p4 or p5) depending on the transaction type.

   **Why the other options are wrong**
   - (a) No controller module is created; p1 directly controls p2, which is not the transaction-analysis structure.
   - (b) p2 calls p1, which reverses the data flow and again has no controller.
   - (d) Tc calls p2 and p2 calls p1: the reception step is placed under the dispatcher, so the reception and dispatch branches are not separated.

   **Remember for the exam**

   | | Transform analysis | Transaction analysis |
   |---|---|---|
   | Used when | Data flows in one line: input → process → output | One input selects one of many paths |
   | Key part | Central transform | Transaction center |
   | Branches | Afferent (input), central transform, efferent (output) | Reception branch, dispatch branch, action paths |

   </blockquote>
   </details>

22. **Consider the following structure chart diagram. The boxes have function names embedded in them, while the variables are indicated along the arcs. Given below are a set of statements relevant to the above diagram.** *[nipu bhai mcq 417]*  
   I. F3 and F6 can be in the same module.
   II. F4 and F6 can be in the same module.
   III. A4 is both an output and a control variable.
   IV. It is incorrect to pass A1 as data and use it as a control variable.
   Which combination of these statements is TRUE?

   (a) III and IV  
   (b) I and IV  
   (c) II and IV  
   (d) I, II and IV

   answer: b — I and IV  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) I and IV.** In the GATE structure chart, F3 and F6 can share a module, and it is wrong to pass A1 as data and then use it as a control variable. Statements II and III are false.

   This is GATE IT 2006 Q59. The structure chart figure is not reproduced in this entry, so the answer follows the official GATE key.

   A **structure chart** shows modules as boxes, calls as lines, and the variables passed along each call as small arrows. An arrow with an empty circle is a **data** item; an arrow with a filled circle is a **control flag** (a value that decides what the called module does).
   - **Statement I (true):** functions can be grouped into one module when doing so does not mix unrelated data or control between them; per the chart, F3 and F6 meet this.
   - **Statements II and III (false):** per the official key, F4 and F6 should not be put together, and A4 is not both an output and a control variable. These two points depend on the figure.
   - **Statement IV (true):** this one is a general design rule. A variable should be passed either as data or as control. Passing A1 as *data* and then using it to *control* the receiver's logic mixes the two and creates hidden **control coupling**, which is bad design.

   **Why the other options are wrong**
   - (a) III and IV: III is false.
   - (c) II and IV: II is false.
   - (d) I, II and IV: II is false.

   **Remember for the exam**
   - Structure chart symbols: rectangle = module; line = call; arrow with open circle = data couple; arrow with filled circle = control couple (flag); diamond = conditional call; curved arrow = loop (repeated call).
   - Passing control flags causes **control coupling**; passing only data gives **data coupling** (best).
   - Structure charts are derived from DFDs by transform analysis or transaction analysis.

   </blockquote>
   </details>

23. **What are the features of Software Code?** *[nipu bhai mcq 420]*  
   (a) Simplicity  
   (b) Accessibility  
   (c) Modularity  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Good source code should be simple, easy to reach and use (accessible), and split into modules.

   Source code is the program text that programmers write. Code is read and changed far more often than it is written, so it must be easy to understand and easy to maintain.

   - **Simplicity** — the code is clear and short. Its design, logic and layout are easy to follow, so bugs are easier to see.
   - **Accessibility** — the parts of the program (files, functions, classes) are easy to find and use when someone needs them.
   - **Modularity** — the program is broken into small, separate parts called *modules*. Each module does one job, so it can be understood, tested and fixed on its own.

   Since all three are expected features of good code, "All of the above" is correct.

   **Remember for the exam**

   - Other features of good code: **readability**, **maintainability**, **reusability**, **testability**, meaningful names and consistent style.
   - Good modules have **high cohesion** (one focused job) and **low coupling** (few dependencies on other modules).
   - Coding standards and code reviews/walkthroughs exist mainly to keep code simple and readable.
   - KISS = "Keep It Simple, Stupid"; DRY = "Don't Repeat Yourself" — two common coding principles.

   </blockquote>
   </details>

24. **The word which describes the importance of software design is?** *[nipu bhai mcq 424]*  
   (a) Complexity  
   (b) Quality  
   (c) Efficiency  
   (d) Accuracy

   answer: b — Quality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Quality.** The importance of software design is usually summed up in one word: *quality*.

   Software design is the step where we decide how the system will be built — its modules, interfaces and data — before writing code. Design is the place where quality is built into the software. A good design makes the final product correct, reliable, easy to change and easy to test. Without a design, we get a system that may work at first but breaks easily and is hard to maintain. Fixing quality problems after coding is much more costly than getting the design right.

   - **(a) Complexity** — good design tries to *reduce* complexity; complexity is not its purpose.
   - **(c) Efficiency** — efficiency is only one quality attribute; it is part of quality, not the whole idea.
   - **(d) Accuracy** — also only one aspect of quality.

   **Remember for the exam**

   - Design is the foundation for all later steps: coding, testing and maintenance.
   - Key design concepts (Pressman): abstraction, architecture, patterns, separation of concerns, modularity, information hiding, functional independence (cohesion and coupling), refinement, refactoring.
   - A good design has **high cohesion** and **low coupling**.
   - Design is the bridge between the requirements (what) and the code (how).

   </blockquote>
   </details>

25. **The Unified Modeling Language (UML) has become an effective standard for software modelling. How many different notations does it have ?** *[nipu bhai mcq 427]*  
   (a) Three  
   (b) Four  
   (c) Six  
   (d) Nine

   answer: d — Nine  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Nine.** Classic UML (version 1.x) defines nine diagrams, and this is the answer textbook MCQs expect.

   UML (Unified Modeling Language) is a standard visual language for drawing the design of a software system. It was created by Grady Booch, James Rumbaugh and Ivar Jacobson and is managed by the OMG (Object Management Group). In UML 1.x the nine diagrams were:

   | Static (structure) | Dynamic (behaviour) |
   |---|---|
   | Class | Use case |
   | Object | Sequence |
   | Component | Collaboration |
   | Deployment | Statechart |
   | | Activity |

   Note: the newer UML 2.x standard grew this to **14** diagrams (7 structural + 7 behavioural). If an exam option says 14, think of UML 2.x; if the options are 3/4/6/9 like here, the answer is nine.

   ![UML 2.x diagram types: 7 structural diagrams and 7 behavioral diagrams including 4 interaction diagrams](images/software-engineering-uml-diagram-types.webp)
   *Figure: The 14 UML 2.x diagram types (the classic 9 are among them). Source: GeeksforGeeks.*

   - **(a) Three, (b) Four, (c) Six** — none of these matches any UML version.

   **Remember for the exam**

   - Collaboration diagram (UML 1.x) was renamed **communication diagram** in UML 2.x.
   - Sequence + communication diagrams are **interaction diagrams**; they show message passing between objects.
   - Use case diagram = functional requirements from the user's view (actors + use cases).
   - Deployment diagram = hardware nodes and where software runs; component diagram = software parts and their interfaces.

   </blockquote>
   </details>

26. **Which model in system modelling depicts the dynamic behaviour of the system ?** *[nipu bhai mcq 427]*  
   (a) Context Model  
   (b) Behavioral Model  
   (c) Data Model  
   (d) Object Model

   answer: b — Behavioral Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Behavioral Model.** A behavioral model shows how a running system reacts over time, which is its *dynamic* behaviour.

   In system modelling (Sommerville), we look at a system from four viewpoints. The behavioral model answers the question "what happens when the system runs?" It shows how the system responds to **data** arriving for processing, or to **events** (stimuli) such as a button press or a timer. These models usually use UML **activity diagrams** (data-driven) and **state diagrams** (event-driven), where the system moves from one state to another when an event occurs.

   - **(a) Context Model** — shows the system boundary and the other systems around it; it is static.
   - **(c) Data Model** — shows the logical structure of data (for example ER diagrams); it is static.
   - **(d) Object Model** — shows classes, objects and their relationships; it describes structure, not run-time behaviour.

   **Remember for the exam**

   | Model | What it shows | Typical UML diagram |
   |---|---|---|
   | Context | System boundary, external systems | Simple box-and-line / context diagram |
   | Interaction | Interactions between users, system and components | Use case, sequence |
   | Structural | Organisation of the system and its data | Class, component |
   | Behavioral | Dynamic behaviour as the system runs | Activity, state |

   - **Data-driven** model: behaviour is triggered by input data (e.g. a phone billing system).
   - **Event-driven** model: behaviour is triggered by events (e.g. a microwave oven controller).

   </blockquote>
   </details>

27. **Which system model is being depicted by the ATM operations shown below:** *[nipu bhai mcq 427]*  
   (a) Structural model  
   (b) Context model  
   (c) Behavioral model  
   (d) Interaction model

   answer: b — Context model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Context model.** The figure this question refers to (not shown here) is Sommerville's classic picture of an ATM system surrounded by the other systems it works with — that is a context model.

   A context model shows the **boundary** of a system: what is inside the system and what lies outside it. In the ATM example, the ATM system sits in the middle as one box. Around it are the external systems it talks to, such as the security system, the account database, the branch accounting system, the usage database and the maintenance system. The diagram does not show how the ATM works inside; it only shows its environment. Drawing this early helps the team agree on what the system must do and what other systems already do.

   - **(a) Structural model** — shows the internal organisation (classes, components), not the surroundings.
   - **(c) Behavioral model** — shows how the system reacts to data and events over time.
   - **(d) Interaction model** — shows the exchanges between users, the system and its components (use case and sequence diagrams).

   **Remember for the exam**

   - Context model = **system boundary + external systems**, usually a simple box-and-line diagram.
   - Deciding the system boundary is a political as well as technical decision (it decides what the new system will do).
   - A context diagram is also the **level-0 DFD**: the whole system is a single process with external entities around it.
   - Context models are often used together with process (activity) models that show how the system is used in a business process.

   </blockquote>
   </details>

28. **Which of the followings is not the fundamental principles guiding the design?** *[nipu bhai mcq clouditorg exam]*  
   (a) Classification  
   (b) Abstraction  
   (c) Coupling  
   (d) Separation of concern

   answer: a — Classification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Classification.** Abstraction, coupling and separation of concerns are basic software design principles; classification is not one of them.

   Design principles are guiding ideas that help us build a system that is easy to understand and change.

   - **Abstraction** means showing only the important details and hiding the rest. For example, we call `sort(list)` without caring how sorting is done inside.
   - **Coupling** is how strongly one module depends on another. Together with **cohesion** (how focused one module is), it forms the idea of *functional independence*. Good design aims for low coupling and high cohesion.
   - **Separation of concerns** means splitting a problem into parts so that each part handles one concern (one feature or job). This makes each part simpler to build and fix.

   **Classification** is a general idea of grouping things into categories (used in data mining, taxonomy, and so on). It is not listed among the fundamental design concepts in standard software engineering texts.

   **Remember for the exam**

   - Pressman's design concepts: abstraction, architecture, patterns, **separation of concerns**, **modularity**, **information hiding**, **functional independence** (cohesion + coupling), stepwise **refinement**, aspects, **refactoring**.
   - Best: high cohesion (functional cohesion) and low coupling (data coupling).
   - Worst cohesion: coincidental; worst coupling: content coupling.
   - Abstraction and refinement are complementary: abstraction hides detail, refinement adds detail step by step.

   </blockquote>
   </details>

29. **A control-flow graph has 14 edges and 11 nodes (one connected component). The cyclomatic complexity is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 25  
   (b) 5  
   (c) 4  
   (d) 3

   answer: b — 5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 5.** Using McCabe's formula $V(G) = E - N + 2P$ gives $14 - 11 + 2(1) = 5$.

   Cyclomatic complexity is a software metric invented by Thomas McCabe. It counts the number of **independent paths** through a program's control-flow graph (CFG). A CFG is a graph where each node is a block of code and each edge is a possible jump from one block to another.

   Step 1: Write down the values. Edges $E = 14$, nodes $N = 11$, connected components $P = 1$.

   Step 2: Apply the formula: $V(G) = E - N + 2P = 14 - 11 + 2 = 5$.

   So the program has 5 independent paths, and basis-path testing needs at least 5 test cases.

   - **(a) 25** — this is $E + N$, which is not a valid formula.
   - **(c) 4** — this would be $E - N + 1$; it forgets one term.
   - **(d) 3** — this is just $E - N$, without adding $2P$.

   **Remember for the exam**

   | Way to compute | Formula |
   |---|---|
   | Edges and nodes | $V(G) = E - N + 2P$ (P = 1 for one program) |
   | Decision (predicate) nodes | $V(G) = D + 1$ |
   | Regions of a planar CFG | $V(G)$ = number of closed regions + 1 (outer region) |

   - V(G) is the **upper bound** on the number of test cases for branch coverage and the exact number of basis paths.
   - Rough guide: 1–10 simple, 11–20 moderate, 21–50 complex, above 50 untestable.
   - A straight-line program with no decisions has V(G) = 1.

   </blockquote>
   </details>

## Software Quality & Reliability (27)

1. **Which one is a quality attribute?** *[nipu bhai mcq 401]*  
   (a) Reliability  
   (b) Availability  
   (c) Security  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Reliability, availability and security are all quality attributes of software.

   A *quality attribute* (also called a non-functional requirement) describes **how well** a system does its job, not **what** job it does.

   - **Reliability** — the chance that the software runs without failure for a given time in a given environment.
   - **Availability** — the fraction of time the system is up and ready to use. It is often written as $\frac{MTTF}{MTTF + MTTR}$.
   - **Security** — the ability to protect data and resist unauthorised access or attacks.

   All three are standard quality attributes, so option (d) is correct.

   **Remember for the exam**

   - ISO 9126 / ISO 25010 quality characteristics: **functionality (functional suitability), reliability, usability, efficiency (performance), maintainability, portability**; ISO 25010 adds **security** and **compatibility**.
   - McCall's model groups factors into product **operation** (correctness, reliability, efficiency, integrity, usability), product **revision** (maintainability, flexibility, testability) and product **transition** (portability, reusability, interoperability).
   - MTBF = MTTF + MTTR.
   - Dependability = reliability + availability + safety + security.

   </blockquote>
   </details>

2. **Which one is not a phase of "bath tub curve" of hardware reliability** *[nipu bhai mcq 410]*  
   (a) Burn-in  
   (b) Useful life  
   (c) Wear-out  
   (d) Test-out

   answer: d — Test-out  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Test-out.** The bathtub curve has three phases — burn-in, useful life and wear-out. There is no "test-out" phase.

   The bathtub curve plots the **failure rate** of a hardware part against time. Its shape looks like a bathtub: high at both ends and low in the middle.

   - **Burn-in (infant mortality)** — when the part is new, the failure rate is high because of manufacturing defects. Weak parts fail early and are replaced, so the rate drops.
   - **Useful life (normal life)** — the failure rate is low and almost constant. Failures are random.
   - **Wear-out** — the part gets old. Fatigue, heat, dust and corrosion make the failure rate rise again.

   ![Bathtub curve: failure rate against time with infant mortality, normal life and wear-out regions](images/software-engineering-bathtub-curve.png)
   *Figure: The hardware bathtub curve. Source: GeeksforGeeks.*

   **Remember for the exam**

   - Software does **not wear out**, so the software failure curve has **no wear-out phase**. Its failure rate drops as bugs are fixed, but each change can add new bugs, causing spikes (the "actual curve"). Software **deteriorates** because of changes.
   - Hardware failures are mostly physical; software failures come from design/coding faults.
   - In the useful-life phase failures follow a constant rate (exponential distribution), so MTBF = 1/λ.
   - Burn-in testing is done by makers to remove infant-mortality failures before shipping.

   </blockquote>
   </details>

3. **Software reliability is** *[nipu bhai mcq 410]*  
   (a) The probability of failure free operation of a program for a specified time in a specified environment.  
   (b) The probability of failure of a program for a specified time in a specified environment  
   (c) The probability of success of a program for a specified time in any environment  
   (d) None of the above

   answer: a — The probability of failure free operation of a program for a specified time in a specified environment.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The probability of failure free operation of a program for a specified time in a specified environment.** This is the standard IEEE / Musa definition of software reliability.

   Software reliability tells us how much we can trust a program to keep working. The definition has three important parts:

   - **Probability of failure-free operation** — reliability is a number between 0 and 1. A value of 0.99 means a 99% chance of no failure.
   - **Specified time** — reliability is measured over a fixed period, such as 100 hours of execution.
   - **Specified environment** — the same program may be reliable in one setting and fail in another (different inputs, hardware or users), so the environment must be stated.

   - **(b)** describes the probability of *failure*, which is the opposite of reliability (it equals 1 − R).
   - **(c)** says "any environment". Reliability is always tied to a *specified* environment.
   - **(d)** is wrong because (a) is correct.

   **Remember for the exam**

   - Basic formula with constant failure intensity λ: $R(t) = e^{-\lambda t}$.
   - **MTTF** = mean time to failure; **MTTR** = mean time to repair; **MTBF** = MTTF + MTTR.
   - **ROCOF** = rate of occurrence of failures; **POFOD** = probability of failure on demand.
   - Reliability is a **user-oriented** view of quality; it depends on how the software is used (its *operational profile*).

   </blockquote>
   </details>

4. **Fault is** *[nipu bhai mcq 410]*  
   (a) Defect in the program  
   (b) Mistake in the program.  
   (c) Error in the program  
   (d) All of the above

   answer: a — Defect in the program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Defect in the program.** A fault is a defect (a bug) that sits inside the program code or design.

   Software engineering separates a few words that people often mix up:

   | Term | Meaning | Example |
   |---|---|---|
   | Mistake | A human action that gives a wrong result | The developer misreads the requirement |
   | Error | The wrong state or wrong step that results from the mistake | Wrong logic is written |
   | Fault (defect, bug) | The wrong thing that now exists **in the program** | `a + b` written instead of `a * b` |
   | Failure | The program's visible wrong behaviour when the fault is executed | The bill shows the wrong total |

   So a fault is the **defect in the program** itself. Different books sometimes call a fault an "error in the program" too, but the standard textbook key (K.K. Aggarwal / IEEE terms) is "defect in the program".

   - **(b) Mistake in the program** — a mistake is a human action, not something inside the program.
   - **(c) Error in the program** — "error" usually means the human mistake or the wrong internal state that leads to the fault.
   - **(d) All of the above** — wrong, because the three words mean different things.

   **Remember for the exam**

   - Chain: **mistake → fault (defect/bug) → failure**.
   - A fault causes a failure only when the faulty code is executed with suitable input.
   - One fault can cause many failures; some faults never cause a failure.
   - Testing finds **failures**; debugging finds and removes the **fault**.

   </blockquote>
   </details>

5. **One fault may lead to** *[nipu bhai mcq 410]*  
   (a) One failure  
   (b) Two failures  
   (c) Many failures  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A single fault can lead to one failure, two failures or many failures.

   A **fault** is a defect inside the program. A **failure** is the wrong behaviour that the user sees when the faulty code runs. The same faulty line of code can run many times, with many different inputs. Each time it runs under the wrong conditions, it can produce a failure. So one fault may cause:

   - one failure, if the faulty code runs only once under bad conditions;
   - two failures, if it is triggered twice;
   - many failures, if it sits in code that is used often (for example, a wrong tax formula used for every bill).

   Since all three outcomes are possible, (d) is correct.

   **Remember for the exam**

   - Relation: fault and failure are **many-to-many** — one fault can cause many failures, and one failure can come from several faults.
   - A fault that is never executed causes **no** failure (a "latent" fault).
   - Reliability depends on how often faulty code is executed, which depends on the **operational profile** (how users use the system).
   - Removing a fault in rarely used code improves reliability very little; removing one in frequently used code improves it a lot.

   </blockquote>
   </details>

6. **Which 'time' unit is not used in reliability studies?** *[nipu bhai mcq 410]*  
   (a) Execution time  
   (b) Machine time  
   (c) Clock time  
   (d) Calendar time

   answer: b — Machine time  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Machine time.** Reliability studies measure time as execution time, calendar time or clock time; "machine time" is not one of the standard units.

   Software reliability models (like Musa's) need a way to measure time between failures. Three kinds of time are used:

   - **Execution time** — the actual CPU time the program spends running. This is the best measure, because software only fails while it runs.
   - **Calendar time** — ordinary time in days, weeks or months, as on a calendar. Managers use it for schedules.
   - **Clock time** — the elapsed wall-clock time from the start to the end of a run, including time when the program waits (for input or other programs).

   "Machine time" is not a defined unit in reliability engineering, so it is the odd one out.

   **Remember for the exam**

   - Musa's **Basic Execution Time Model** uses execution time and assumes failure intensity drops at a constant rate as faults are removed.
   - **Logarithmic Poisson model** (Musa–Okumoto): failure intensity drops exponentially.
   - Failure intensity λ = failures per unit time; MTTF ≈ 1/λ when λ is constant.
   - Execution time can be converted to calendar time using resource limits (testers, debuggers, computer time).

   </blockquote>
   </details>

7. **Failure occurrences can be represented as** *[nipu bhai mcq 410]*  
   (a) Time to failure  
   (b) Time interval between failures  
   (c) Failures experienced in a time interval  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Failure data can be recorded as time to failure, time between failures, or the number of failures in a time interval.

   To measure reliability, we must record when failures happen. There are three common ways to describe the same data:

   - **Time to failure** — the time from the start until each failure happens (for example, failures at 10, 25 and 60 hours).
   - **Time interval between failures** — the gap between one failure and the next (10, 15 and 35 hours in the same example).
   - **Failures experienced in a time interval** — the count of failures in each fixed period (for example, 2 failures in the first 20 hours, 1 in the next 20 hours).

   Reliability models can use any of these forms, so (d) is correct.

   **Remember for the exam**

   - **Time-between-failures models** (e.g. Jelinski–Moranda) use failure gaps.
   - **Failure-count models** (e.g. Goel–Okumoto, Musa) use the number of failures per interval.
   - **MTTF** = average time to failure; **MTBF** = average time between failures.
   - **Failure intensity** = failures per unit time; it should decrease as testing removes faults (reliability growth).

   </blockquote>
   </details>

8. **Reliability of software is dependent on:** *[nipu bhai mcq 411]*  
   (a) Number of errors present in software  
   (b) Documentation  
   (c) Testing suites  
   (d) Development Processes

   answer: a — Number of errors present in software  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Number of errors present in software.** Software fails only because of faults left in it, so reliability depends on how many errors remain.

   Software does not wear out like hardware. A program fails only when it runs code that contains a fault (an error or bug). So the more errors remain in the software, the more chances it has to fail, and the lower its reliability. As testing finds and removes errors, reliability grows. That is why reliability growth models track the number of remaining faults.

   - **(b) Documentation** — good documentation helps maintenance, but it does not decide whether the running program fails.
   - **(c) Testing suites** — tests help *find* errors; they affect reliability only indirectly by removing errors.
   - **(d) Development processes** — a good process helps produce fewer errors, but again only indirectly. The direct factor is the errors left in the code.

   **Remember for the exam**

   - Reliability also depends on **where** the errors are and how often that code runs (the operational profile).
   - Software reliability is **not** a function of time in the way hardware reliability is; it improves as bugs are fixed.
   - Reliability growth models: Jelinski–Moranda, Goel–Okumoto, Musa basic execution time, Musa–Okumoto logarithmic.
   - Removing 60% of defects does not always give 60% higher reliability, because some defects are in rarely used code.

   </blockquote>
   </details>

9. **The capability maturity model (CMM) defines 5 levels:** *[nipu bhai mcq 411]*  

   | List-I | List-II |
   |---|---|
   | A. Level 1 | 1. Managed |
   | B. Level 2 | 2. Defined |
   | C. Level 3 | 3. Repeatable |
   | D. Level 4 | 4. Initial |
   | E. Level 5 | 5. Optimized |

   Correct matching is:

   (a) A-1, B-2, C-3, D-4, E-5  
   (b) A-4, B-3, C-2, D-1, E-5  
   (c) A-5, B-1, C-2, D-3, E-4  
   (d) A-5, B-2, C-1, D-3, E-4

   answer: b — A-4, B-3, C-2, D-1, E-5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A-4, B-3, C-2, D-1, E-5.** CMM levels in order are: 1 Initial, 2 Repeatable, 3 Defined, 4 Managed, 5 Optimizing.

   The Capability Maturity Model (CMM) was developed by the **Software Engineering Institute (SEI)** at Carnegie Mellon University. It rates how mature an organisation's software **process** is, on five levels. Matching List-I with List-II:

   - Level 1 (A) → Initial (4)
   - Level 2 (B) → Repeatable (3)
   - Level 3 (C) → Defined (2)
   - Level 4 (D) → Managed (1)
   - Level 5 (E) → Optimized (5)

   That gives A-4, B-3, C-2, D-1, E-5, which is option (b).

   **Remember for the exam**

   | Level | Name | Key idea |
   |---|---|---|
   | 1 | Initial | Ad hoc, chaotic; success depends on individual heroes |
   | 2 | Repeatable | Basic project management (cost, schedule, functionality); past successes can be repeated |
   | 3 | Defined | Processes are documented and standardised across the organisation |
   | 4 | Managed | Processes and products are measured and controlled with numbers (quantitative) |
   | 5 | Optimizing | Continuous process improvement, defect prevention, technology change management |

   - Each level (except 1) has **Key Process Areas (KPAs)**.
   - CMMI (the successor) names level 2 **Managed** and level 4 **Quantitatively Managed**.

   </blockquote>
   </details>

10. **Reliability of software is directly dependent on:** *[nipu bhai mcq 412]*  
   (a) Quality of the design  
   (b) Number of errors present  
   (c) Software engineer's experience  
   (d) User requirement

   answer: b — Number of errors present  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Number of errors present.** Software fails only when it executes a fault, so its reliability depends directly on how many errors are still in it.

   Software reliability is the probability that a program runs without failure for a given time in a given environment. Unlike hardware, software has no physical parts that wear out. Its failures come only from errors (faults) in the code or design. Fewer remaining errors means fewer failures and higher reliability. That is why testing and debugging, which remove errors, make reliability grow over time.

   The figure below shows this. The hardware curve (A) rises at the end because parts wear out. The software curve (B) has no wear-out; its failure rate falls as errors are fixed, but jumps up each time a change adds new errors.

   ![Hardware bathtub curve compared with the idealized and actual software failure-rate curves](images/software-engineering-hardware-vs-software-failure-curve.png)
   *Figure: Hardware vs software failure curves. Source: GeeksforGeeks.*

   - **(a) Quality of the design** — a good design leads to fewer errors, but the effect is indirect.
   - **(c) Software engineer's experience** — also indirect; it affects how many errors are made.
   - **(d) User requirement** — requirements define what to build, not how often the software fails.

   **Remember for the exam**

   - Software **does not wear out**, but it **deteriorates** due to changes.
   - Hardware failures are physical; software failures are design/logic faults.
   - Reliability growth: failure intensity falls as faults are removed during testing.
   - Reliability of software also depends on the **operational profile** (how often each part is used).

   </blockquote>
   </details>

11. **Software Quality Assurance (SQA) encompasses:** *[nipu bhai mcq 413]*  
   (a) Verification  
   (b) Validation  
   (c) Both verification and validation  
   (d) None of the above

   answer: c — Both verification and validation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both verification and validation.** Software Quality Assurance covers the whole set of quality activities, including both verification and validation.

   **Software Quality Assurance (SQA)** is a planned set of activities that makes sure the software process and the product meet the required standards. It is an *umbrella activity*: it runs through the whole life cycle, not just at the end.

   - **Verification** asks: *"Are we building the product right?"* It checks each work product against its specification — through reviews, walkthroughs and inspections. It is often static (no code execution).
   - **Validation** asks: *"Are we building the right product?"* It checks that the final software meets the user's real needs — mainly through testing the running program.

   Since SQA must ensure both that each step is done correctly and that the final product is what the customer wants, it includes both.

   **Remember for the exam**

   | | Verification | Validation |
   |---|---|---|
   | Question | Building the product right? | Building the right product? |
   | Method | Reviews, inspections, walkthroughs | Testing (executing code) |
   | Type | Static | Dynamic |
   | Done by | QA team / developers | Testing team, with users |
   | Timing | Before validation | After verification |

   - SQA activities: standards, reviews and audits, testing, error collection and analysis, change management, education, vendor management, security and safety management, risk management.
   - **QA** is process-oriented (prevention); **QC** is product-oriented (detection).

   </blockquote>
   </details>

12. **Which level is called as "Defined" in capability maturity model?** *[nipu bhai mcq 413]*  
   (a) Level 0  
   (b) Level 3  
   (c) Level 4  
   (d) Level 1

   answer: b — Level 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Level 3.** In the Capability Maturity Model, Level 3 is called "Defined".

   CMM, created by the SEI (Software Engineering Institute), has five maturity levels. At **Level 3 – Defined**, the organisation has a standard software process that is written down, documented and used by every project. Projects tailor this standard process to their needs. Training programmes and peer reviews are in place.

   - **(a) Level 0** — CMM has no level 0; it starts at Level 1. (Level 0 "Incomplete" exists only in CMMI's capability levels.)
   - **(c) Level 4** — Managed (quantitative control).
   - **(d) Level 1** — Initial (ad hoc, chaotic).

   **Remember for the exam**

   | Level | CMM name | Example KPAs / focus |
   |---|---|---|
   | 1 | Initial | None — depends on individuals |
   | 2 | Repeatable | Requirements management, project planning, project tracking, configuration management, SQA, subcontract management |
   | 3 | Defined | Organisation process definition, training programme, peer reviews, integrated software management |
   | 4 | Managed | Quantitative process management, software quality management |
   | 5 | Optimizing | Defect prevention, technology change management, process change management |

   - CMMI level names: Initial, **Managed**, Defined, **Quantitatively Managed**, Optimizing.

   </blockquote>
   </details>

13. **Capability Maturity Model is meant for:** *[nipu bhai mcq 414]*  
   (a) Product  
   (b) Process  
   (c) Product and Process  
   (d) None of the above

   answer: b — Process  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Process.** The Capability Maturity Model measures and improves the maturity of an organisation's software **process**, not a single product.

   CMM was developed by the SEI at Carnegie Mellon University. It looks at *how* an organisation builds software — its planning, tracking, standards, measurement and improvement practices. The idea is that a mature, well-controlled process will steadily produce good products. CMM places the organisation on one of five levels (Initial, Repeatable, Defined, Managed, Optimizing) and tells it which key process areas to improve to reach the next level.

   - **(a) Product** — CMM does not test or rate a particular software product.
   - **(c) Product and Process** — CMM's focus is only the process; product quality is expected to follow from it.
   - **(d) None of the above** — wrong, because (b) is correct.

   **Remember for the exam**

   - CMM is a **process improvement** and **assessment** model; it is used both by organisations for self-improvement and by customers to judge suppliers (capability evaluation).
   - **ISO 9001** is a quality management standard that also certifies process; CMM is more detailed and gives step-by-step improvement levels.
   - **CMMI** (CMM Integration) replaced CMM and combines models for software, systems engineering and more.
   - **PSP** (Personal Software Process) and **TSP** (Team Software Process) are also from SEI.

   </blockquote>
   </details>

14. **Which one of the following ISO standard is used for software process?** *[nipu bhai mcq 414]*  
   (a) ISO 9000  
   (b) ISO 9001  
   (c) ISO 9003  
   (d) ISO 9000-3

   answer: d — ISO 9000-3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) ISO 9000-3.** ISO 9000-3 gives the guidelines for applying ISO 9001 to the development, supply and maintenance of software.

   The ISO 9000 family is a set of international standards for quality management. ISO 9001 was written for manufacturing in general, so it was hard to apply directly to software. ISO therefore published **ISO 9000-3**, a guide that explains how a software organisation should use ISO 9001 for its software process — from contract and requirements to design, testing, delivery and maintenance. It was later replaced by **ISO/IEC 90003**.

   - **(a) ISO 9000** — the family's overview standard; it explains basic concepts and vocabulary, not the software process.
   - **(b) ISO 9001** — the general requirements standard for quality systems covering design, development, production, installation and servicing.
   - **(c) ISO 9003** — covered only final inspection and testing (it was withdrawn in 2000).

   **Remember for the exam**

   | Standard | Scope |
   |---|---|
   | ISO 9001 (1994) | Design, development, production, installation, servicing |
   | ISO 9002 | Production, installation, servicing (no design) |
   | ISO 9003 | Final inspection and testing only |
   | ISO 9000-3 | Applying ISO 9001 to software |
   | ISO/IEC 90003 | Current replacement for ISO 9000-3 |
   | ISO/IEC 12207 | Software life cycle processes |
   | ISO/IEC 9126 / 25010 | Software product quality model |

   </blockquote>
   </details>

15. **Attributes of good software is ________** *[nipu bhai mcq 421]*  
   (a) Development  
   (b) Maintainability & functionality  
   (c) Functionality  
   (d) Maintainability

   answer: b — Maintainability & functionality  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Maintainability & functionality.** Good software must do what users need (functionality) and must be easy to change later (maintainability).

   The attributes of good software describe how the software behaves and how easy it is to look after.

   - **Functionality** means the software provides the features the user needs, and does them correctly.
   - **Maintainability** means the software can be changed easily — to fix bugs, add features or adapt to new environments. Because software changes all through its life, this is one of the most important attributes.

   Option (b) lists both, so it is the most complete answer.

   - **(a) Development** — this is an activity (building the software), not an attribute of the software.
   - **(c) Functionality** and **(d) Maintainability** — each is correct alone but incomplete; (b) includes both.

   **Remember for the exam**

   - Sommerville's essential attributes of good software: **maintainability, dependability and security, efficiency, acceptability** (usability).
   - Other common attributes: reliability, usability, efficiency, portability, robustness, integrity, reusability.
   - **Maintainability** is often the costliest part of the life cycle — maintenance can take 60–70% of total cost.
   - Types of maintenance: corrective, adaptive, perfective, preventive.

   </blockquote>
   </details>

16. **The Cleanroom philosophy was proposed by ________** *[nipu bhai mcq 421]*  
   (a) Linger  
   (b) Mills  
   (c) Dyer  
   (d) All of the Mentioned

   answer: d — All of the Mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the Mentioned.** The Cleanroom philosophy was proposed by Harlan Mills together with Dyer and Linger in the 1980s at IBM.

   Cleanroom software engineering takes its name from the dust-free "clean rooms" used to make computer chips. The idea is to **prevent defects** from entering the software, instead of finding and removing them later. It uses:

   - **Formal specification and design** using box structures (black box, state box, clear box).
   - **Correctness verification** — the team proves the design is correct by careful reviews, instead of unit testing by the developer.
   - **Incremental development** — the system is built in small increments.
   - **Statistical usage testing** — testers test the software the way real users will use it, and the results certify its reliability (MTTF).

   The goal is software with near-zero defects.

   - **(a) Linger, (b) Mills, (c) Dyer** — each is only one of the three people who proposed it.

   **Remember for the exam**

   - Founder usually named: **Harlan Mills** (IBM); co-proposers Michael Dyer and Richard Linger.
   - Cleanroom: no unit testing by developers; testing is done by an independent team using **statistical (usage-based) testing**.
   - Box structure: **black box** (behaviour / stimulus-response), **state box** (state data), **clear box** (procedural design).
   - Main aim: defect **prevention** rather than defect removal.

   </blockquote>
   </details>

17. **Which one of the following is not a software process quality?** *[nipu bhai mcq 423]*  
   (a) Visibility  
   (b) Timeliness  
   (c) Productivity  
   (d) Portability

   answer: d — Portability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Portability.** Portability is a quality of the software **product**, not of the software **process**.

   Software qualities are of two kinds:

   - **Process qualities** describe how well the development work is done. Visibility, timeliness and productivity belong here.
   - **Product qualities** describe the delivered software itself. Portability belongs here.

   Meaning of each option:

   - **(a) Visibility** — how clearly the steps and current status of the process can be seen and understood by managers and others. It is a process quality.
   - **(b) Timeliness** — the ability of the process to deliver the product on time. It is a process quality.
   - **(c) Productivity** — how much useful work the process produces for the effort spent. It is a process quality.
   - **(d) Portability** — the ability of the software to run on different hardware or operating systems with little change. It is a product quality, so it is the answer.

   **Remember for the exam**

   - Process qualities (Ghezzi): **productivity, timeliness, visibility** (sometimes also maintainability of the process).
   - Product qualities: correctness, reliability, robustness, performance, usability, maintainability, reusability, portability, interoperability.
   - Product **transition** factors in McCall's model: portability, reusability, interoperability.

   </blockquote>
   </details>

18. **Cleanroom software development process complies with the operational analysis principles by using a method called known as** *[nipu bhai mcq 423]*  
   (a) referential transparency  
   (b) degenerative error correction  
   (c) box structure specification  
   (d) none of the mentioned

   answer: c — box structure specification  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) box structure specification.** Cleanroom meets the operational analysis principles by describing the system with box structures.

   The operational analysis principles say that the information, functions and behaviour of a system must be modelled clearly. Cleanroom does this with the **box structure specification** method, proposed by Harlan Mills. A "box" wraps up the system (or a part of it) at some level of detail. There are three kinds:

   - **Black box** — describes *behaviour*: for each stimulus (input) it gives the response (output). It says what happens, not how.
   - **State box** — adds the *state data* (what the box remembers between stimuli), like a state machine.
   - **Clear box** — gives the *procedural design*: the actual algorithm that changes the state and produces the output.

   The designer refines black box → state box → clear box, step by step, and each step is verified.

   - **(a) referential transparency** — a property of functional programs (an expression can be replaced by its value); it is used in Cleanroom proofs but is not the specification method.
   - **(b) degenerative error correction** — not a real Cleanroom technique.
   - **(d) none of the mentioned** — wrong, because (c) is correct.

   **Remember for the exam**

   - Cleanroom stages: specification (box structures) → design with correctness verification → statistical usage testing → certification.
   - The clear box may contain smaller black boxes, so refinement continues until code can be written.
   - Cleanroom avoids developer unit testing; the code is verified by proof and reviews.

   </blockquote>
   </details>

19. **Quality Management is known as ________** *[nipu bhai mcq 423]*  
   (a) SQI  
   (b) SQA  
   (c) SQM  
   (d) SQA and SQM

   answer: b — SQA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SQA.** Software Quality Assurance (SQA) is also called *quality management*; it is an umbrella activity used throughout the software process.

   In Pressman's textbook, quality management and SQA are treated as the same thing. An *umbrella activity* is one that is not a single step of development but runs alongside all steps. SQA covers:

   - a quality management approach,
   - good software engineering methods and tools,
   - formal technical reviews,
   - a multi-level testing strategy,
   - control of documents and of changes,
   - following standards, and
   - measuring and reporting quality.

   - **(a) SQI** — software quality improvement; not the usual name.
   - **(c) SQM** — software quality management is a literal expansion, but the standard textbook term used for quality management is SQA.
   - **(d) SQA and SQM** — the textbook key names only SQA.

   **Remember for the exam**

   - SQA is **process-oriented** and preventive; **quality control (QC)** is product-oriented and detects defects.
   - SQA group activities: prepare the SQA plan, take part in defining the process, review activities, audit work products, make sure deviations are documented and handled, record non-compliance.
   - Other umbrella activities: project tracking and control, risk management, formal technical reviews, measurement, software configuration management, reusability management, work product preparation.

   </blockquote>
   </details>

20. **Which of the following is not included in External failure costs?** *[nipu bhai mcq 424]*  
   (a) testing  
   (b) help line support  
   (c) warranty work  
   (d) complaint resolution

   answer: a — testing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) testing.** Testing is an *appraisal* cost, paid before shipping. External failure costs come from defects found after the product reaches the customer.

   The **cost of quality** is all the money spent on achieving quality, plus the money lost because of poor quality. It has four parts:

   - **Prevention costs** — stop defects from happening: planning, training, formal reviews, quality planning.
   - **Appraisal costs** — check the product to find defects: inspections, equipment calibration, **testing**.
   - **Internal failure costs** — defects found *before* delivery: rework, repair, failure-mode analysis.
   - **External failure costs** — defects found *after* delivery: **complaint resolution**, product return and replacement, **help line support**, **warranty work**.

   So help line support, warranty work and complaint resolution are all external failure costs, while testing is not.

   **Remember for the exam**

   | Cost category | When | Examples |
   |---|---|---|
   | Prevention | Before work | Training, planning, reviews of standards |
   | Appraisal | During checking | Testing, inspections, calibration |
   | Internal failure | Before shipping | Rework, repair, failure analysis |
   | External failure | After shipping | Complaints, returns, help line, warranty |

   - External failure costs are the **highest** of all; the later a defect is found, the more it costs to fix.
   - Prevention + appraisal = cost of conformance; internal + external failure = cost of non-conformance.

   </blockquote>
   </details>

21. **________ is a Strategy to achieve Software diversity.** *[nipu bhai mcq 428]*  
   (a) Explicit specification of different algorithms  
   (b) Different programming languages  
   (c) Different design methods and tools  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Software diversity can be achieved by using different algorithms, different programming languages, and different design methods and tools.

   In dependable (fault-tolerant) systems, the same function is often built more than once, for example in **N-version programming**, where several independent versions run and a voter picks the majority result. This only helps if the versions do **not fail in the same way**. To make the versions truly different, we deliberately add *diversity*:

   - **Explicit specification of different algorithms** — each team must use a different algorithm for the same job.
   - **Different programming languages** — e.g. one version in Ada, another in C, so language-specific errors do not repeat.
   - **Different design methods and tools** — e.g. one team uses object-oriented design, another uses function-oriented design, with different tools.

   All three are recognised strategies, so (d) is correct.

   **Remember for the exam**

   - **N-version programming**: N independent versions + voting; works on the idea of independent failures.
   - **Recovery blocks**: one primary version runs, an acceptance test checks the result, and if it fails an alternative version is tried.
   - **Common-mode failure**: several versions fail in the same way; diversity tries to prevent it.
   - Weakness: teams often make similar mistakes because they share the same specification, so true independence is hard.

   </blockquote>
   </details>

22. **What are the goals to gain Laboratory Accreditation?** *[nipu bhai mcq 428]*  
   (a) Increase availability of testing services through third-party laboratories  
   (b) Increase availability of testing market to encourage development of software testing industry  
   (c) Reduce cost by increasing supply of testing services  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** All three options are goals of laboratory accreditation for software testing.

   **Laboratory accreditation** means an independent official body (for example NIST's NVLAP in the USA) checks a testing laboratory and formally confirms that it is competent to carry out certain tests, usually against the standard ISO/IEC 17025. For software testing the aim is to build a healthy, competitive market of trusted testing services:

   - **(a) More third-party testing** — accredited independent labs give developers and buyers a trusted place to test software.
   - **(b) A larger testing market** — when more labs can offer recognised testing, a software testing industry grows.
   - **(c) Lower cost** — more supply of testing services means more competition, which brings prices down.

   Since each option is a stated goal, (d) is correct.

   **Remember for the exam**

   - **Accreditation** = recognition that a *lab or body* is competent; **certification** = confirmation that a *product, process or person* meets a standard.
   - ISO/IEC **17025** — standard for competence of testing and calibration laboratories.
   - **Third-party** (independent) testing reduces bias, because the lab is not tied to the developer.
   - Accredited test results are accepted more widely, so the same test need not be repeated in many places.

   </blockquote>
   </details>

23. **According to ISO 9001, inspection and testing comes under which management responsibility?** *[nipu bhai mcq 428]*  
   (a) Process control  
   (b) Document control  
   (c) Control of nonconforming products  
   (d) Servicing

   answer: a — Process control  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Process control.** Inspection and testing check that each step of production gives a correct result, so the standard MCQ key places it under process control.

   ISO 9001 is the international standard for a quality management system. Its 1994 version listed 20 requirements (clauses 4.1–4.20), such as management responsibility, design control, document control, process control, inspection and testing, control of nonconforming product and servicing. **Process control** means the production process is planned, carried out under controlled conditions and monitored. Inspection and testing are the main tools for that monitoring: they confirm that the product meets its requirements before it moves on to the next stage. That is why the textbook key links them to process control.

   Note: strictly, the 1994 standard gives "Inspection and testing" its own clause (4.10) next to "Process control" (4.9), so the question is a little loose, but (a) is the expected answer.

   - **(b) Document control** — controls approval, issue and change of documents and data.
   - **(c) Control of nonconforming products** — deals with what to do *after* a product fails inspection (stop its use, rework or reject it).
   - **(d) Servicing** — support after delivery.

   **Remember for the exam**

   - ISO 9001:1994 had **20 clauses**; ISO 9001:2000 onward uses a process approach with management responsibility, resource management, product realisation and measurement/improvement.
   - **ISO 9000-3** applies ISO 9001 to software.
   - ISO certification focuses on documented procedures; CMM gives step-by-step process maturity levels.

   </blockquote>
   </details>

24. **The application is not available maximum 2 seconds per day. This statement fits well with which one of the following quality properties:** *[nipu bhai mcq clouditorg exam]*  
   (a) Security  
   (b) Interoperability  
   (c) Reliability  
   (d) Availability

   answer: d — Availability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Availability.** The statement puts a limit on how long the application may be *down* (not usable) each day, and a limit on downtime is exactly what availability measures.

   **Availability** is the share of time a system is up and ready to use when someone needs it. It is written as a percentage:

   $$\text{Availability} = \frac{\text{Uptime}}{\text{Uptime} + \text{Downtime}}$$

   Here the downtime is at most 2 seconds out of the 86,400 seconds in a day, so availability is about $1 - 2/86400 \approx 99.998\%$. Any requirement written as "the system must be up X% of the time" or "may be down at most Y per day/year" is an availability requirement.

   **Why the other options are wrong:**

   - **(a) Security** is about protecting the system and its data from unauthorised access or attack. It says nothing about downtime.
   - **(b) Interoperability** is the ability of a system to work and exchange data with other systems.
   - **(c) Reliability** is the probability that the system runs *without failure* for a given period. It is about how often failures happen (measured by MTBF), not about the total time the system is unavailable. A system can fail often but recover in milliseconds and still be highly available.

   **Remember for the exam:**

   | Quality property | What it means | Typical measure |
   |---|---|---|
   | Availability | Ready for use when needed | Uptime %, "nines", downtime per day/year |
   | Reliability | Works without failure over time | MTBF (Mean Time Between Failures) |
   | Maintainability | Easy and quick to repair or change | MTTR (Mean Time To Repair) |
   | Performance | Fast response, high throughput | Response time, transactions per second |
   | Security | Protected from misuse | Access control, encryption |

   - Availability $= \dfrac{MTBF}{MTBF + MTTR}$.
   - 99.9% ("three nines") allows about 8.76 hours of downtime a year; 99.999% ("five nines") allows about 5.26 minutes a year.

   </blockquote>
   </details>

25. **Select the most correct statement?** *[nipu bhai mcq clouditorg exam]*  
   (a) Low availability usually results in low performance  
   (b) High availability usually results in high performance  
   (c) High portability usually results in high performance  
   (d) High availability usually results in low performance

   answer: d — High availability usually results in low performance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) High availability usually results in low performance.** Software quality attributes trade off against each other, and almost every attribute you push up (availability, portability, security) costs some performance.

   To make a system **highly available** (up almost all the time), engineers add *redundancy*: extra copies of servers and data. Keeping these copies working needs extra work on every request:

   - **Replication** — every write is copied to backup nodes before it is confirmed.
   - **Health checks and heartbeats** — servers keep checking each other.
   - **Failover logic** — load balancers and checkpoints sit in the request path.

   All of this uses CPU time, memory and network bandwidth, so the response time of a single request usually goes up. That is why the standard rule is "more availability, less raw performance", unless you pay for more hardware.

   **Why the other options are wrong:**

   - **(a) Low availability → low performance:** there is no such rule. A system with no redundancy may be down often, but when it is up it can be very fast because it has no replication overhead.
   - **(b) High availability → high performance:** the opposite of the usual trade-off; redundancy adds overhead.
   - **(c) High portability → high performance:** also the opposite. Portable software hides platform details behind extra layers (virtual machines, wrappers), and these layers add overhead. For example, code tuned for one CPU is faster than code written to run anywhere.

   **Remember for the exam:**

   | Improving this | Usually hurts | Why |
   |---|---|---|
   | Availability / reliability | Performance, cost | Redundancy, replication, checks |
   | Portability | Performance | Extra abstraction layers |
   | Security | Performance, usability | Encryption, authentication steps |
   | Performance | Maintainability, portability | Platform-specific tuning |

   - Key idea: quality attributes **conflict**; architects balance them (this is what the ATAM method analyses).

   </blockquote>
   </details>

26. **Which one is the reputed testing standard?** *[nipu bhai mcq 756]*  
   (a) QAI  
   (b) M Bridge awards  
   (c) ISO  
   (d) Microsoft

   answer: c — ISO  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ISO.** ISO (International Organization for Standardization) is the internationally recognised body that publishes standards, including the standards used for software testing and quality.

   A **standard** is an agreed document that says how something should be done, so that everyone follows the same rules. ISO, together with IEC and IEEE, publishes the main software testing standard, **ISO/IEC/IEEE 29119**. It covers testing concepts, test processes, test documentation and test techniques. Because it is accepted all over the world, ISO is the "reputed testing standard" among these options.

   **Why the other options are wrong:**

   - **(a) QAI** (Quality Assurance Institute) is a training and certification organisation. It gives tester certificates (such as CSTE), but it is not an international standards body.
   - **(b) M Bridge awards** is an award, not a standard. An award recognises an achievement; it does not define rules for testing.
   - **(d) Microsoft** is a software company. It has its own internal testing practices, but these are not an international standard.

   **Remember for the exam:**

   | Standard | What it covers |
   |---|---|
   | ISO/IEC/IEEE 29119 | Software testing (concepts, process, documentation, techniques) |
   | IEEE 829 | Test documentation (test plan, test case, test log...); now replaced by 29119-3 |
   | ISO 9001 / ISO 9000 family | Quality management system of an organisation |
   | ISO/IEC 9126 → ISO/IEC 25010 | Software product quality model |
   | CMM / CMMI | Process maturity levels (Initial → Optimizing) |

   </blockquote>
   </details>

27. **______ is not a software quality model.** *[nipu bhai mcq 755]*  
   (a) McCall model  
   (b) Boehm model  
   (c) ISO 9000  
   (d) ISO 9126

   answer: c — ISO 9000  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ISO 9000.** ISO 9000 is a family of standards for an organisation's *quality management system* (how a company runs its processes). It does not define the quality characteristics of a software product, so it is not a software quality model.

   A **software quality model** breaks "quality" into a list of measurable *characteristics* (such as reliability or usability) that you can use to judge a software product. McCall, Boehm and ISO/IEC 9126 all do this. ISO 9000 instead tells an organisation how to plan, control and document its work so that it delivers quality consistently. A company becomes "ISO 9001 certified"; a software product is *evaluated* using a quality model.

   **Why the other options are wrong:**

   - **(a) McCall model (1977)** is a software quality model. It has 11 quality factors grouped under three views: Product Operation, Product Revision and Product Transition.
   - **(b) Boehm model (1978)** is a hierarchical software quality model. Like McCall's, it uses levels of characteristics, but it also covers things like hardware performance.
   - **(d) ISO/IEC 9126** is the international standard software quality model with six characteristics, shown below.

   ![ISO/IEC 9126 quality model tree: external and internal quality has six characteristics (functionality, reliability, usability, efficiency, maintainability, portability) and the quality in use model has effectiveness, productivity, safety and satisfaction](images/software-engineering-iso-9126-quality-model.png)
   *Figure: Categories of the ISO/IEC 9126 quality model. Source: GeeksforGeeks.*

   **Remember for the exam:**

   | Model / standard | Key facts |
   |---|---|
   | McCall (1977) | 11 factors; Operation (correctness, efficiency, integrity, reliability, usability), Revision (maintainability, flexibility, testability), Transition (portability, reusability, interoperability) |
   | Boehm (1978) | Hierarchical; high-level → intermediate → primitive characteristics |
   | ISO/IEC 9126 | 6 characteristics: Functionality, Reliability, Usability, Efficiency, Maintainability, Portability |
   | ISO/IEC 25010 | Replaced ISO 9126 (8 characteristics) |
   | ISO 9000 / 9001 | Quality management system of an organisation; ISO 9000-3 / ISO/IEC 90003 apply ISO 9001 to software |

   </blockquote>
   </details>
