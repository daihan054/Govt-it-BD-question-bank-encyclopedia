<!-- TOC START -->
**Table of Contents** — 3 subtopics · 38 questions

- [Cloud Computing Fundamentals (22)](#cloud-computing-fundamentals-22)
- [Cloud Service Models (9)](#cloud-service-models-9)
- [Containers & Virtualization (7)](#containers--virtualization-7)

<!-- TOC END -->

---

## Cloud Computing Fundamentals (22)

1. **Which concept refers to the ability to move applications between cloud environments with minimal modification?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Scalability  
   B) Availability  
   C) Portability  
   D) Observability

   answer: C — Portability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Portability.** Portability is the ability to move an application, its data or a workload from one cloud environment to another with little or no change.

   **Why it is right:** Every cloud provider (AWS, Azure, Google Cloud) has its own tools and services. If an app is built using one provider's special features, moving it later is hard. This problem is called *vendor lock-in*. A portable app avoids it. Common ways to get portability are containers (Docker packs the app with everything it needs), open standards, and tools like Kubernetes that run the same way on every cloud.

   **Why the other options are wrong:**
   - **A) Scalability** – the power to add or remove resources when the load grows or shrinks. It is about size, not about moving.
   - **B) Availability** – how much of the time a system is up and usable (for example 99.9% uptime).
   - **D) Observability** – how well you can see what is happening inside a system through logs, metrics and traces.

   **Remember for the exam:**

   | Term | Meaning in one line |
   |---|---|
   | Portability | Move apps/data between clouds with minimal change |
   | Interoperability | Different clouds/systems can work together and exchange data |
   | Scalability | Add resources to handle more load (vertical = bigger machine, horizontal = more machines) |
   | Elasticity | Scale up *and* down automatically with demand |
   | Availability | Percentage of time the service is up |
   | Vendor lock-in | Being stuck with one provider; portability is the cure |

   </blockquote>
   </details>

2. **A bank wants to migrate an existing application with minimal code changes. Which migration strategy is most appropriate?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Refactoring  
   B) Rebuilding  
   C) Rehosting  
   D) Replacing

   answer: C — Rehosting  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Rehosting.** Rehosting, also called *lift and shift*, moves an application to the cloud almost exactly as it is, with little or no code change.

   **Why it is right:** In rehosting, the bank copies its existing servers and application into cloud virtual machines. The code, the design and the database stay the same. It is the fastest and cheapest way to migrate, so it suits a bank that wants to move quickly and avoid the risk of rewriting software. The app does not get cloud-native benefits at once, but it can be improved later.

   **Why the other options are wrong:**
   - **A) Refactoring** (re-architecting) – the code is rewritten and redesigned, often into microservices, to use cloud-native features. That means many code changes.
   - **B) Rebuilding** – the application is written again from scratch. This is the opposite of "minimal changes".
   - **D) Replacing** (repurchasing) – the old app is dropped and a ready-made SaaS product is bought instead, such as moving to Salesforce.

   **Remember for the exam – the "6 R's" of cloud migration:**

   | Strategy | What happens | Code change |
   |---|---|---|
   | Rehost (lift and shift) | Move the app as it is to cloud VMs | None |
   | Replatform (lift, tinker and shift) | Small tweaks, e.g. move the database to a managed DB service | Small |
   | Repurchase (drop and shop) | Switch to a SaaS product | App replaced |
   | Refactor / Re-architect | Redesign to be cloud-native | Large |
   | Retire | Switch off apps nobody needs | – |
   | Retain | Keep the app on-premises for now | – |

   AWS later added a 7th R: **Relocate** (move whole VMware environments without changes).

   </blockquote>
   </details>

3. **Which technology delivers content and applications through geographically distributed servers?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DHCP  
   B) VLAN  
   C) CDN  
   D) RAID

   answer: C — CDN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) CDN.** A Content Delivery Network (CDN) is a group of servers spread across many cities and countries that keep copies of web content and serve each user from the server closest to them.

   **Why it is right:** Without a CDN, every user in the world downloads a website from one *origin server* (the main server that holds the original content). Users far away get slow pages. A CDN places *edge servers* in many locations called *Points of Presence (PoPs)*. Each edge server *caches* (stores a copy of) images, videos, scripts and pages. When a user in Dhaka opens the site, the nearest edge server answers, so the data travels a shorter distance. This lowers *latency* (delay), reduces load on the origin server and helps the site survive traffic spikes and DDoS attacks.

   ![Two diagrams: on the left one central server sends content to every user far away; on the right several distributed CDN servers each serve the users near them](images/cloud-computing-cdn-distributed-edge-servers.png)
   *Figure: Single-server delivery (left) versus CDN delivery from distributed servers (right). Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **A) DHCP** – Dynamic Host Configuration Protocol; it gives IP addresses to devices automatically.
   - **B) VLAN** – Virtual LAN; it splits one physical switch network into separate logical networks.
   - **D) RAID** – Redundant Array of Independent Disks; it combines hard disks for speed or fault tolerance.

   **Remember for the exam:**
   - Popular CDNs: Akamai, Cloudflare, Amazon CloudFront, Azure CDN, Google Cloud CDN.
   - Key words: origin server, edge server, PoP, caching, TTL (how long a cached copy is kept).
   - Benefits: faster load time, lower bandwidth cost, higher availability, extra DDoS protection.

   </blockquote>
   </details>

4. **What is "Cloud Storage"?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) Storing data on your local hard drive  
   (b) Storing data on the internet servers managed by a provider  
   (c) Storing data on a CD-ROM  
   (d) Printing data on paper

   answer: b — Storing data on the internet servers managed by a provider  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Storing data on the internet servers managed by a provider.** Cloud storage keeps your files on remote servers that a third-party company owns and runs, and you reach them over the internet.

   **Why it is right:** With cloud storage you do not keep the data on your own disk. You upload it to a provider such as Google Drive, Dropbox, OneDrive or Amazon S3. The provider looks after the hardware, makes extra copies for safety and lets you open the files from any device. You usually pay only for the space you use.

   **Why the other options are wrong:**
   - **(a) Local hard drive** – that is local storage on your own computer, the opposite of cloud storage.
   - **(c) CD-ROM** – removable optical media, not online storage.
   - **(d) Printing on paper** – not digital storage at all.

   **Remember for the exam:**
   - Types of cloud storage: **object storage** (Amazon S3 – files as objects with metadata), **block storage** (Amazon EBS – raw disk volumes for VMs), **file storage** (Amazon EFS – shared folders).
   - Advantages: access from anywhere, automatic backup, pay-as-you-go, easy sharing.
   - Disadvantages: needs internet, security and privacy worries, ongoing cost.

   </blockquote>
   </details>

5. **Which of the following is the most appropriate explanation of grid computing?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 874]*  
   (a) A computing task is distributed to several computers in the network to attain high-speed computation.  
   (b) A program written in an object-oriented language is executed on multiple processors.  
   (c) Tasks are executed by switching multiple threads in one processor.  
   (d) A system integrates multiple processors into a single shared-memory computer.

   answer: a — A computing task is distributed to several computers in the network to attain high-speed computation.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A computing task is distributed to several computers in the network to attain high-speed computation.** Grid computing joins many separate computers over a network so they can work together on one big job.

   **Why it is right:** Grid computing is a kind of *distributed computing*. A big problem, such as weather forecasting or drug research, is broken into many small pieces. *Middleware* (software that sits between the machines) sends each piece to a different computer, often in different places and often using only their spare power. The results are joined at the end. Because many machines work at once, the job finishes much faster. The machines can be of different types and run different operating systems, and a control node keeps track of the shared resources.

   **Why the other options are wrong:**
   - **(b)** Running an object-oriented program on multiple processors is just parallel execution of one program; it says nothing about a network of computers.
   - **(c)** Switching between threads on one processor is *multithreading* (multitasking on one CPU).
   - **(d)** Several processors inside one shared-memory computer is a *multiprocessor (SMP)* system, not a grid of separate computers.

   **Remember for the exam:**

   | Model | Key idea |
   |---|---|
   | Grid computing | Loosely coupled, geographically spread, often different kinds of computers share spare power for one goal |
   | Cluster computing | Tightly coupled, similar computers on a fast LAN act as one system |
   | Cloud computing | On-demand, pay-as-you-go services over the internet using virtualization |
   | Parallel computing | Many processors work at the same time, often with shared memory |

   Famous grid examples: SETI@home, the Worldwide LHC Computing Grid. The idea of using computing "like electricity from a power grid" came from Ian Foster and Carl Kesselman.

   </blockquote>
   </details>

6. **What type of computing technology refers to services and applications that typically run on a distributed network through virtualized resources?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 23 (ET: BIBM)]*  
   (a) Distributed Computing  
   (b) Cloud Computing  
   (c) Soft Computing  
   (d) Parallel Computing

   answer: b — Cloud Computing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Cloud Computing.** Cloud computing delivers services and applications over a distributed network, and it builds them on *virtualized* resources – virtual machines, virtual storage and virtual networks.

   **Why it is right:** The question names two features together: a distributed network and virtualized resources. That pair is the signature of cloud computing. A cloud provider runs huge data centres. *Virtualization* (software that splits one physical machine into many virtual ones) turns this hardware into a shared pool. Users get what they need on demand over the internet and pay only for what they use.

   **Why the other options are wrong:**
   - **(a) Distributed Computing** – a broad idea where many computers work together on a task. It does not require virtualization or on-demand services.
   - **(c) Soft Computing** – a set of AI methods (fuzzy logic, neural networks, genetic algorithms) that deal with uncertainty. It is not about networks of servers.
   - **(d) Parallel Computing** – many processors working at the same time on one problem, usually inside one machine or cluster.

   **Remember for the exam – NIST's five essential characteristics of cloud computing:**
   - On-demand self-service
   - Broad network access
   - Resource pooling
   - Rapid elasticity
   - Measured service (pay per use)

   Service models: IaaS, PaaS, SaaS. Deployment models: public, private, hybrid, community.

   </blockquote>
   </details>

7. **Cloud Computing architecture is a combination of ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 23 (ET: BIBM)]*  
   (a) Service-oriented architecture and grid computing  
   (b) Utility computing and event-driven architecture.  
   (c) Service-oriented architecture and event-driven architecture.  
   (d) Virtualization and event-driven architecture.

   answer: c — Service-oriented architecture and event-driven architecture.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Service-oriented architecture and event-driven architecture.** Textbooks and GeeksforGeeks describe cloud computing architecture as a mix of SOA and EDA.

   **Why it is right:**
   - **Service-oriented architecture (SOA)** builds a system from small, reusable *services*. Each service does one job and talks to others through a standard interface, such as a web API. Cloud offerings (storage, databases, login, payment) are delivered exactly this way.
   - **Event-driven architecture (EDA)** makes parts of a system react to *events* – a file upload, a new order, a sensor reading. Components do not wait for each other; they respond when something happens. This makes cloud systems loosely coupled and easy to scale.

   Together they give the cloud its main traits: reusable services that can be combined, and parts that scale on their own when events arrive.

   ![Cloud computing architecture: client infrastructure (front end) connects through the internet to the back end, which holds application, service, runtime cloud, storage and infrastructure layers, with management and security on the sides](images/cloud-computing-architecture-front-end-back-end.webp)
   *Figure: Front end and back end of cloud computing architecture. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) SOA and grid computing** – grid computing is a separate distributed model, not part of the standard definition.
   - **(b) Utility computing and EDA** – utility computing is a *pricing idea* (pay per use like electricity), not an architecture style.
   - **(d) Virtualization and EDA** – virtualization is a key enabling technology, but the textbook pair for the architecture is SOA + EDA.

   **Remember for the exam:**
   - Cloud architecture has a **front end** (client devices, browser, UI) and a **back end** (application, service, runtime cloud, storage, infrastructure, management, security), joined by the **internet**.
   - Enabling technologies: virtualization, SOA, grid computing, utility computing.

   </blockquote>
   </details>

8. **Which one of the following cloud concepts is related to sharing and pooling the resources?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   (a) Virtualization  
   (b) Polymorphism  
   (c) Abstraction  
   (d) None of the above

   answer: a — Virtualization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Virtualization.** Virtualization turns physical hardware into virtual resources that can be put into one big pool and shared by many users.

   **Why it is right:** A software layer called a *hypervisor* sits on a physical server and divides its CPU, RAM, storage and network among many *virtual machines (VMs)*. Each VM behaves like a separate computer with its own operating system, yet all of them share the same hardware. A cloud provider does this across thousands of servers, so the hardware becomes a *resource pool*. Many customers (called *tenants*) draw from the pool as they need, and resources go back to the pool when they are freed. This is the "resource pooling" characteristic of cloud computing, and virtualization is what makes it possible.

   ![Server virtualization: one server's storage, CPU, RAM and network sit under a hypervisor that runs four VMs, each with its own OS and apps, and users reach them through the internet](images/cloud-computing-server-virtualization-shared-resources.webp)
   *Figure: Virtualization lets many VMs share one server's resources. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Polymorphism** – an object-oriented programming idea: one interface, many forms. It has nothing to do with sharing hardware.
   - **(c) Abstraction** – hiding details and showing only what is needed. The cloud uses it, but it is not the concept that pools and shares resources.
   - **(d) None of the above** – wrong, because (a) is correct.

   **Remember for the exam:**
   - Types of virtualization: server, storage, network, desktop, application, data.
   - Hypervisor = Virtual Machine Monitor (VMM). Type 1 runs on bare hardware; Type 2 runs on a host OS.
   - Multi-tenancy = many customers sharing the same pooled hardware, kept isolated from each other.

   </blockquote>
   </details>

9. **Which of the following will not be treated as a cloud service?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) VM rented from open stack based organization  
   (খ) A Mobile connecting to weather and map services  
   (গ) A LMS service taken from a free service provider  
   (ঘ) An web portal hosted for Public Service Commission

   answer: ঘ — An web portal hosted for Public Service Commission  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) A web portal hosted for Public Service Commission.** It is a single website built and run for one organisation, so by itself it is not a cloud *service* that users consume on demand. The other three options are all clear examples of using cloud services.

   **Why it is right:** A cloud service is something a provider offers over the internet to many users, on demand, from shared and pooled resources, usually with pay-per-use or free access. Check each option against this:
   - **(ক) A VM rented from an OpenStack-based organisation** – renting a virtual machine is **IaaS** (Infrastructure as a Service). OpenStack is open-source software used to build clouds.
   - **(খ) A mobile app connecting to weather and map services** – the app calls online APIs (for example Google Maps) hosted in the cloud. This is consuming cloud software services.
   - **(গ) An LMS taken from a free service provider** – a Learning Management System (such as Google Classroom or Moodle Cloud) used over the internet is **SaaS** (Software as a Service).
   - **(ঘ) A portal hosted for PSC** – this is just a dedicated website of one organisation. It is the *product*, not a cloud service being rented or consumed. (It *could* run on a cloud server, which is why the question is a little loose, but as stated it is ordinary web hosting.)

   **Remember for the exam:**

   | Example | Service model |
   |---|---|
   | Renting VMs, storage, networks (AWS EC2, OpenStack Nova) | IaaS |
   | Platform to build and deploy apps (Google App Engine, Heroku) | PaaS |
   | Ready software used in a browser (Gmail, Microsoft 365, online LMS) | SaaS |

   </blockquote>
   </details>

10. **Which one is not a layer of cloud computing?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Computing as a service (CaaS)  
   b) Infrastructure as a service (IaaS)  
   c) Platform as a service (PaaS)  
   d) Software as a service (SaaS)

   answer: a — Computing as a service (CaaS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Computing as a service (CaaS).** The standard layers (service models) of cloud computing are IaaS, PaaS and SaaS. "Computing as a service" is not one of them.

   **Why it is right:** The US standards body NIST defines exactly three cloud service models, and they stack on top of each other:
   - **IaaS (Infrastructure as a Service)** – the bottom layer. You rent virtual machines, storage and networks. Example: AWS EC2.
   - **PaaS (Platform as a Service)** – the middle layer. You get a ready platform (runtime, database, tools) to build and deploy your own apps. Example: Google App Engine.
   - **SaaS (Software as a Service)** – the top layer. You simply use finished software in a browser. Example: Gmail.

   ![Cloud service models drawn as a stack: IaaS (virtual machines, servers, storage, load balancers, network) at the bottom, PaaS (runtime, database, web server, development tools) in the middle, SaaS (CRM, email, virtual desktop) on top, used by cloud clients such as a web browser or mobile app](images/cloud-computing-service-model-layers.png)
   *Figure: The three cloud service models as layers. Source: Wikimedia Commons.*

   **Why the other options are wrong:** b) IaaS, c) PaaS and d) SaaS are all real cloud layers, so they cannot be the answer to "which is *not* a layer".

   **Remember for the exam:**
   - Control for the user goes **down** as you move up the stack: IaaS gives the most control, SaaS the least.
   - The acronym CaaS is used in real life, but for **Containers as a Service** or **Communication as a Service** – never "Computing as a service", and it is not one of the three core layers.
   - Other "XaaS" terms: DBaaS (Database), FaaS (Function / serverless, e.g. AWS Lambda), DaaS (Desktop), STaaS (Storage).

   </blockquote>
   </details>

11. **Which of these is not a common reason businesses choose to go with a data center colocation service for disaster recovery instead of building a new data center?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 114 (ET: N/A)]*  
   a) Full control of hardware  
   b) Security and location  
   c) Granular climate control  
   d) Cost of building data centers

   answer: a — Full control of hardware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Full control of hardware.** If a company wants complete control of its hardware and building, it builds its own data centre. So full control is not the usual reason for choosing colocation *instead of* building one.

   **Why it is right:** *Colocation* ("colo") means renting space, power and cooling for your own servers inside another company's data centre. For disaster recovery (DR), businesses copy their key systems to a colo site far away from their main office, so one disaster cannot hit both. They pick colocation because:
   - Building a data centre is very expensive and slow; renting space is much cheaper.
   - The colo provider gives strong physical security (guards, CCTV, access cards) and a safe, distant location.
   - The provider runs reliable power, backup generators and precise cooling (climate control).

   You still own your servers in a colo, but you share the building and its rules with the provider. A self-built data centre gives you *full* control – so control points towards building, not towards colocation.

   **Why the other options are wrong:**
   - **b) Security and location** – a real reason; colo sites are secure and can be placed far from the main site.
   - **c) Granular climate control** – a real reason; providers offer professional cooling and power you would struggle to build yourself.
   - **d) Cost of building data centers** – the main reason; building is far more costly than renting.

   **Remember for the exam:**

   | Option | Who owns servers | Who owns building |
   |---|---|---|
   | On-premises data centre | You | You |
   | Colocation | You | Provider |
   | Cloud (IaaS) / DRaaS | Provider | Provider |

   DR site types: **hot site** (ready to run at once), **warm site** (partly ready), **cold site** (only space and power).

   </blockquote>
   </details>

12. **কোনটি Cloud Computing এর সাথে সম্পৃক্ত নয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) Fog Computing  
   B) PaaS  
   C) Key board  
   D) SaaS

   answer: C — Key board  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Key board.** A keyboard is a hardware input device. Fog computing, PaaS and SaaS are all part of the cloud computing world.

   **Why it is right:**
   - **Fog computing** extends the cloud closer to the devices that create data (for example IoT sensors). Small "fog nodes" such as routers and gateways process data nearby before sending it to the cloud. The term was coined by Cisco.
   - **PaaS (Platform as a Service)** gives developers a ready platform to build and run apps.
   - **SaaS (Software as a Service)** delivers ready software over the internet, like Gmail.

   A keyboard is just a device you type on; it is not a cloud concept.

   **Remember for the exam:**

   | Term | Where the processing happens |
   |---|---|
   | Cloud computing | Large remote data centres |
   | Fog computing | Network layer between devices and the cloud (gateways, routers) |
   | Edge computing | On or right next to the device itself |

   </blockquote>
   </details>

13. **Cloud computing is a ________ system and it is necessarily unidirectional in nature.** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) Stateless  
   (b) Stateful  
   (c) Reliable  
   (d) Windows

   answer: a — Stateless  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Stateless.** Cloud computing, like the internet itself, is described as a *stateless* system: the server does not remember anything about a client between two requests.

   **Why it is right:** *State* means stored information about earlier interactions, such as who you are or what you did last. In a stateless design, every request carries all the information the server needs. The server answers it and then forgets it. This is how HTTP, the protocol behind the web, works. It fits the cloud very well:
   - Any server in a pool can handle any request, so a *load balancer* can send traffic anywhere.
   - If one server fails, another simply takes the next request – nothing is lost.
   - It is easy to add or remove servers (scaling).

   The quiz phrase "unidirectional" refers to a request going from client to server and a reply coming back, with no lasting session kept on the server. Where data must be remembered, it is kept outside the server, in a database, a cache or a cookie.

   **Why the other options are wrong:**
   - **(b) Stateful** – a stateful server keeps session data between requests. That is the opposite of how the cloud is described.
   - **(c) Reliable** – the cloud aims to be reliable, but that is a quality goal, not the term that fits "unidirectional".
   - **(d) Windows** – an operating system, unrelated.

   **Remember for the exam:**
   - Stateless protocols: HTTP, UDP, IP, DNS (each query). Stateful protocols: TCP, FTP, Telnet.
   - REST APIs are stateless by design.
   - To keep a "session" on a stateless protocol, web apps use cookies, tokens or server-side session stores.

   </blockquote>
   </details>

14. **Which of the following cloud concept is related to pooling and sharing of resources?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)]*  
   (a) Polymorphism  
   (b) Abstraction  
   (c) Virtualization  
   (d) Digitizing

   answer: c — Virtualization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Virtualization.** Virtualization is the cloud concept behind pooling and sharing resources: it turns physical servers into virtual resources that many users can share.

   **Why it is right:** A *hypervisor* (the software that creates and runs virtual machines) splits one physical server's CPU, memory, storage and network into several *virtual machines (VMs)*. Each VM acts like a full computer and is kept isolated from the others. A cloud provider does this across thousands of servers, so all the hardware becomes one large *pool*. Customers take what they need from the pool and give it back when they finish. NIST calls this the **resource pooling** characteristic of the cloud, and virtualization is the technology that makes it work.

   **Why the other options are wrong:**
   - **(a) Polymorphism** – an OOP feature where one interface can take many forms (method overloading and overriding).
   - **(b) Abstraction** – hiding inner details and showing only the essentials. It is a general design idea, not the pooling mechanism.
   - **(d) Digitizing** – converting analog information (paper, sound) into digital form.

   **Remember for the exam:**
   - Resource pooling + multi-tenancy (many customers on shared hardware) are made possible by virtualization.
   - Hypervisor examples: Type 1 (bare-metal) – VMware ESXi, Microsoft Hyper-V, Xen, KVM; Type 2 (hosted) – Oracle VirtualBox, VMware Workstation.
   - Containers (Docker) are a lighter form of virtualization: they share the host OS kernel instead of running a full guest OS.

   </blockquote>
   </details>

15. **Which of the following type is not supported for mobile application viewing for Google docs?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) Spreadsheets  
   B) Word processor files  
   C) Database files  
   D) All of these

   answer: C — Database files  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Database files.** Google Docs on mobile lets you view documents, spreadsheets and presentations, but it has no viewer for database files.

   **Why it is right:** Google Docs (now part of Google Workspace) is a cloud office suite. Its mobile apps and mobile viewer were built for the common office formats: word-processor documents (Docs), spreadsheets (Sheets), presentations (Slides) and PDF files. A *database file* (for example a Microsoft Access `.mdb`/`.accdb` file) stores tables, queries and relations that need a database program to open. Google Docs has no database editor, so it cannot show such files on a phone.

   **Why the other options are wrong:**
   - **A) Spreadsheets** – supported; they open in Google Sheets.
   - **B) Word processor files** – supported; they open in Google Docs (including `.doc`/`.docx`).
   - **D) All of these** – wrong, because spreadsheets and word files are supported.

   **Remember for the exam:**

   | Google Workspace app | Microsoft Office equivalent |
   |---|---|
   | Google Docs | Word |
   | Google Sheets | Excel |
   | Google Slides | PowerPoint |
   | Google Forms | Forms |
   | Google Drive | OneDrive (cloud storage) |

   Google Docs is a classic example of **SaaS** – software you use in the browser without installing it.

   </blockquote>
   </details>

16. **Which of the following web service can be controlled by iAWSManager cloud app from an iPhone?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) EC2  
   B) ELB  
   C) SQS  
   D) All of these

   answer: D — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) All of these.** iAWSManager was an iPhone app for managing Amazon Web Services, and it could control EC2 instances, Elastic Load Balancers (ELB) and SQS queues.

   **Why it is right:** Early iPhone apps for AWS let an administrator check and control cloud resources from a phone instead of a laptop. No web page about iAWSManager itself survives, so this follows the exam key. It fits what such apps did: Amazon's own official mobile app (AWS Console) manages EC2, Elastic Load Balancing and SQS from a phone.

   **What each service is:**
   - **EC2 (Elastic Compute Cloud)** – rents virtual servers in the cloud. This is IaaS.
   - **ELB (Elastic Load Balancing)** – spreads incoming traffic across several EC2 servers so no single one is overloaded.
   - **SQS (Simple Queue Service)** – a message queue; one part of an app puts messages in, another part takes them out later, so the parts do not have to wait for each other.

   **Remember for the exam – common AWS services:**

   | Service | Job |
   |---|---|
   | EC2 | Virtual servers |
   | S3 | Object storage |
   | EBS | Block storage (disks for EC2) |
   | RDS | Managed relational database |
   | Lambda | Serverless functions |
   | ELB | Load balancing |
   | SQS / SNS | Message queue / notifications |
   | CloudFront | CDN |
   | Route 53 | DNS |

   </blockquote>
   </details>

17. **Cloud computing is ________ option for small firms.** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 239 (ET: N/A)]*  
   A) poor  
   B) rigid  
   C) rental  
   D) expensive

   answer: C — rental  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) rental.** For a small firm, cloud computing works like renting: it pays a monthly or per-use fee for servers and software instead of buying its own.

   **Why it is right:** A small company usually cannot spend a lot of money up front on servers, a server room and IT staff. With the cloud it *rents* what it needs. This turns a large one-time **capital expense (CapEx)** into a small, regular **operating expense (OpEx)**. The firm pays only for what it uses (*pay-as-you-go*) and can rent more when it grows or less when business is slow.

   **Why the other options are wrong:**
   - **A) poor** – the cloud is actually a strong option for small firms.
   - **B) rigid** – the cloud is *flexible* and elastic, the opposite of rigid.
   - **D) expensive** – for small firms the cloud is usually *cheaper* than owning hardware, because there is no big upfront cost.

   **Remember for the exam – benefits of the cloud for small businesses:**
   - No upfront hardware cost; pay-as-you-go (utility computing).
   - Scale up or down quickly (elasticity).
   - Access from anywhere, easy teamwork.
   - Provider handles maintenance, updates and backups.
   - Main worry: data security and dependence on the internet.

   </blockquote>
   </details>

18. **The main threat of cloud-based provisioning is-?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 238 (ET: N/A)]*  
   A) Cost  
   B) Security  
   C) Visualization  
   D) All of above

   answer: B — Security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Security.** The main threat in cloud-based provisioning is security: your data and systems sit on a third party's servers, so you lose direct control over who can reach them.

   **Why it is right:** *Provisioning* means setting up and giving out IT resources (servers, storage, apps) to users. In the cloud this is done by an outside provider over the internet, and the hardware is shared with other customers (*multi-tenancy*). This raises several risks:
   - **Data breach** – sensitive data could be stolen or exposed.
   - **Misconfiguration** – a wrongly set storage bucket can leave data open to the public.
   - **Weak access control** – stolen passwords or keys let attackers in.
   - **Insecure APIs** – the interfaces used to manage cloud resources can be attacked.
   - **Compliance** – rules may forbid storing certain data in other countries.

   **Why the other options are wrong:**
   - **A) Cost** – the cloud usually *saves* money through pay-as-you-go, so cost is a benefit, not the main threat.
   - **C) Visualization** – a typo-like distractor; visualization (drawing data as charts) is not a threat. (Even *virtualization* is the enabling technology, not the main threat.)
   - **D) All of above** – wrong, because cost and visualization are not threats.

   **Remember for the exam:**
   - **Shared responsibility model**: the provider secures the cloud itself (hardware, data centre); the customer secures what they put *in* the cloud (data, users, settings).
   - Main cloud security tools: encryption, IAM (Identity and Access Management), MFA, firewalls, logging.

   </blockquote>
   </details>

19. **The main threat of cloud-based provisioning is—** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 246 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1037], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042]*  
   A) Cost  
   B) Security  
   C) Virtualization  
   D) All of the above

   answer: B — Security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Security.** Security is the biggest threat when resources are provisioned from the cloud, because a third party stores and manages your data on shared hardware.

   **Why it is right:** *Cloud provisioning* means a provider sets up servers, storage or software for you on demand. You no longer control the physical machines, you often do not know exactly where your data is stored, and other customers share the same hardware (*multi-tenancy*). This creates risks such as data leaks, account hijacking, insecure APIs, misconfigured storage, and loss of privacy. That is why surveys of businesses rank security and privacy as the top concern about moving to the cloud.

   **Why the other options are wrong:**
   - **A) Cost** – the cloud generally lowers cost (no hardware to buy, pay only for use). It is a benefit, not the main threat.
   - **C) Virtualization** – this is the core technology that makes the cloud work. It has its own risks (for example a hypervisor bug), but it is not "the main threat".
   - **D) All of the above** – wrong, since cost and virtualization are not the main threat.

   **Remember for the exam – common cloud security threats:**

   | Threat | Short meaning |
   |---|---|
   | Data breach | Data stolen or exposed |
   | Data loss | Data deleted or destroyed without backup |
   | Account hijacking | Attacker takes over a cloud account |
   | Insecure APIs | Weak interfaces used to manage the cloud |
   | Misconfiguration | Wrong settings leave resources open |
   | Insider threat | A trusted person misuses access |
   | DoS / DDoS | Service flooded with traffic |

   </blockquote>
   </details>

20. **Which tool is used for configuration management?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Nagios  
   B. Jenkins  
   C. Docker  
   D. Puppet

   answer: D — Puppet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Puppet.** Puppet is a configuration management tool: you describe in code how every server should be set up (packages, users, files, services), and Puppet automatically brings all servers to that state and keeps them there.

   *Configuration management (CM)* in DevOps means keeping hundreds or thousands of servers in a known, consistent, correct state automatically, instead of logging into each machine by hand. It is part of **Infrastructure as Code (IaC)**: the server setup is written as code, stored in Git, reviewed and reused.

   **How Puppet works:** Puppet was created by **Luke Kanies** in 2005. You write *manifests* (files ending in `.pp`) in Puppet's own declarative language. *Declarative* means you say **what** the end result should be ("nginx must be installed and running"), not the step-by-step commands. Puppet uses a **master–agent (pull)** model: a Puppet agent on each server regularly asks the Puppet server for its *catalog* and fixes any drift. Running the same manifest again changes nothing if the server is already correct; this property is called *idempotency*.

   ```
   package { 'nginx':
     ensure => installed,
   }
   service { 'nginx':
     ensure => running,
     enable => true,
   }
   ```

   Why the other options are wrong:
   - **A) Nagios** – a monitoring and alerting tool (first released in 1999 as NetSaint, by Ethan Galstad). It checks if servers, services and networks are up and sends alerts when something fails. It watches systems; it does not configure them.
   - **B) Jenkins** – an open-source automation server for **CI/CD** (Continuous Integration / Continuous Delivery). It automatically builds, tests and deploys code whenever developers push changes. Written in Java; started as Hudson.
   - **C) Docker** – a **containerization** platform. It packs an application with its libraries into a container image that runs the same everywhere. It packages apps; it does not manage server configuration.

   **Remember for the exam**

   | DevOps job | Popular tools |
   |---|---|
   | Configuration management | **Puppet**, **Chef**, **Ansible**, **SaltStack**, CFEngine |
   | Infrastructure provisioning (IaC) | Terraform, AWS CloudFormation, Pulumi |
   | CI/CD | Jenkins, GitLab CI, GitHub Actions, CircleCI, Travis CI, Bamboo |
   | Containerization | Docker, Podman |
   | Container orchestration | Kubernetes, Docker Swarm, OpenShift, Nomad |
   | Monitoring | Nagios, Prometheus, Zabbix, Datadog |
   | Visualization / dashboards | Grafana, Kibana |
   | Logging | ELK stack (Elasticsearch, Logstash, Kibana), Splunk |
   | Version control | Git, GitHub, GitLab, Bitbucket |
   | Build tools | Maven, Gradle, Ant |

   | CM tool | Language / format | Agent? | Model |
   |---|---|---|---|
   | Puppet | Puppet DSL (Ruby-based), manifests `.pp` | Yes (agent) | Pull |
   | Chef | Ruby, "recipes" and "cookbooks" | Yes (chef-client) | Pull |
   | Ansible | YAML "playbooks" | **Agentless** (uses SSH) | Push |
   | SaltStack | YAML "states", Python | Agent (minion) or agentless | Push and pull |

   - Ansible is owned by Red Hat; Puppet is now owned by Perforce; Chef by Progress; SaltStack was bought by VMware (2020).
   - CM tools *configure* existing servers; Terraform mainly *creates* infrastructure (VMs, networks). Many teams use both.
   - Trap: Docker and Kubernetes appear in "DevOps tool" questions, but they are container tools, not configuration management tools.

   </blockquote>
   </details>

21. **The ability of a system to handle an increasing number of clients is called?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Fault tolerance  
   B. Availability  
   C. Reliability  
   D. Scalability

   answer: D — Scalability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Scalability.** Scalability is the ability of a system to handle a growing amount of work, such as more clients, users, requests or data, by adding resources, while keeping good performance.

   Imagine a small restaurant with one cook. On Eid day, ten times more customers come. The restaurant can either give the cook a bigger stove and more helpers in the same kitchen, or open more branches. If it can serve the extra customers without long waits, it is *scalable*. A software system is the same: a scalable bank website keeps working smoothly when users grow from 1,000 to 1,000,000.

   There are two ways to scale:
   - **Vertical scaling (scale up)** – make one machine more powerful: more CPU, RAM or faster disk. Simple, but there is a hardware limit, it can need downtime, and the single machine is still a single point of failure.
   - **Horizontal scaling (scale out)** – add more machines and share the load among them, usually with a *load balancer*. Almost unlimited growth and better fault tolerance, but the application must be designed for it (stateless services, data sharding).

   In cloud computing, *elasticity* is closely related: the system scales out and in **automatically** as demand rises and falls (auto-scaling), and you pay only for what you use.

   Why the other options are wrong:
   - **A) Fault tolerance** – the ability to keep working correctly even when some part fails (a disk, server or network link), usually through redundancy such as RAID, replicas or backup servers.
   - **B) Availability** – the share of time a system is up and usable, often written as "nines" (99.9%). Formula: MTBF / (MTBF + MTTR).
   - **C) Reliability** – the probability that a system works without failure for a given period under stated conditions. Measured by MTBF or failure rate.

   **Remember for the exam**

   | Term | Simple meaning | Typical measure or tool |
   |---|---|---|
   | Scalability | Handles more load by adding resources | Users, requests per second, horizontal/vertical scaling |
   | Elasticity | Grows and shrinks automatically with demand | Auto Scaling groups (AWS), HPA (Kubernetes) |
   | Availability | Fraction of time the system is up | 99.9% = about 8.76 hours down per year |
   | Reliability | Works without failure over time | MTBF, failure rate λ |
   | Fault tolerance | Continues working despite failures | Redundancy, RAID, failover |
   | High availability (HA) | Designed to minimise downtime | Clustering, load balancing, no single point of failure |
   | Resilience | Recovers quickly from failure | Self-healing, backups, disaster recovery |
   | Durability | Data is not lost once saved | Amazon S3: 99.999999999% (11 nines) durability |

   | Point | Vertical scaling | Horizontal scaling |
   |---|---|---|
   | Also called | Scale up | Scale out |
   | How | Bigger machine | More machines |
   | Limit | Hardware ceiling | Practically unlimited |
   | Downtime | Often needed | Usually none |
   | Fault tolerance | Single point of failure | Better (other nodes keep serving) |
   | Example | Upgrade a DB server from 32 GB to 128 GB RAM | Add 5 more web servers behind a load balancer |

   - Scalability vs elasticity: scalability is the *capacity* to grow; elasticity is growing and shrinking *automatically* on demand.
   - **CAP theorem:** a distributed system can fully guarantee only two of Consistency, Availability and Partition tolerance at the same time.
   - Trap: "number of clients/users increases" points to scalability; "keeps running after a component fails" points to fault tolerance.

   </blockquote>
   </details>

22. **Cloud computing provides:** *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*  
   A) Hardware only  
   B) Software only  
   C) On-demand resources  
   D) Offline services

   answer: C — On-demand resources  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) On-demand resources.** Cloud computing gives users computing resources (servers, storage, networks, software) over the internet whenever they need them, and they pay only for what they use.

   **Definition (NIST, SP 800-145):** Cloud computing is a model for enabling ubiquitous, convenient, **on-demand network access** to a **shared pool of configurable computing resources** (networks, servers, storage, applications and services) that can be rapidly provisioned and released with minimal management effort.

   In simple words: instead of buying and running your own servers, you "rent" them from a provider (AWS, Microsoft Azure, Google Cloud) through the internet, take as much as you need, and give it back when you are done.

   **Why the other options are wrong**

   - **A) Hardware only** – wrong. The cloud gives hardware (IaaS) but also platforms (PaaS) and ready software (SaaS).
   - **B) Software only** – wrong for the same reason. SaaS (Gmail, Microsoft 365) is only one of the three service models.
   - **D) Offline services** – the opposite of the truth. Cloud services are reached **over a network**, usually the internet. "Broad network access" is one of its essential characteristics.

   **The 5 essential characteristics (NIST)**

   | Characteristic | Meaning in easy words |
   |---|---|
   | On-demand self-service | Get a server or storage yourself, any time, without calling the provider |
   | Broad network access | Use it from anywhere over the network (laptop, phone) |
   | Resource pooling | Provider's resources are shared by many customers (multi-tenancy) |
   | Rapid elasticity | Scale up or down quickly as load changes |
   | Measured service | Usage is metered; you pay as you go |

   **Remember for the exam**

   - Service models: **IaaS** (virtual machines, storage, networks; e.g. AWS EC2), **PaaS** (platform to build and run apps; e.g. Google App Engine), **SaaS** (ready software; e.g. Gmail, Salesforce).
   - Deployment models: **public**, **private**, **community** and **hybrid** cloud.
   - Key benefits: no big upfront hardware cost, pay-per-use, scalability, access from anywhere, automatic updates.

   </blockquote>
   </details>

## Cloud Service Models (9)

1. **Which of the following is an example of Software as a Service (SaaS)?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Amazon EC2  
   B) Azure Virtual Machines  
   C) Microsoft 365  
   D) Physical server hosting

   answer: C — Microsoft 365  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Microsoft 365.** Microsoft 365 is Software as a Service (SaaS): you use ready-made software (Word, Excel, Outlook, Teams) over the internet on a subscription.

   **Why it is right:** In *SaaS* the provider runs everything – the servers, the operating system, the software, the updates and the security. The user just signs in through a browser or app and uses the software. Microsoft 365 works exactly like this, as do Gmail, Google Workspace, Salesforce, Zoom and Dropbox.

   **Why the other options are wrong:**
   - **A) Amazon EC2** – rents virtual servers; you install and manage the OS and apps yourself. This is **IaaS**.
   - **B) Azure Virtual Machines** – also virtual servers you manage, so also **IaaS**.
   - **D) Physical server hosting** – renting a real physical machine (bare-metal or dedicated hosting). It is not SaaS.

   **Remember for the exam:**

   | Model | You manage | Examples |
   |---|---|---|
   | IaaS | OS, runtime, apps, data | AWS EC2, Azure VMs, Google Compute Engine |
   | PaaS | Only your app code and data | Google App Engine, Heroku, AWS Elastic Beanstalk, Azure App Service |
   | SaaS | Nothing except your data and usage | Microsoft 365, Gmail, Salesforce, Zoom, Dropbox |

   </blockquote>
   </details>

2. **Renting virtual machines, storage, OS and applications yourself is: and networks while managing the OS and applications yourself is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 774]*  
   (a) SaaS  
   (b) PaaS  
   (c) IaaS  
   (d) DBaaS

   answer: c — IaaS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IaaS.** When you rent virtual machines, storage and networks but install and manage the operating system and applications yourself, the service model is Infrastructure as a Service (IaaS).

   **Why it is right:** In *IaaS* the provider gives you the basic building blocks of a data centre – virtual servers, disks and networks – and looks after the physical hardware and the *virtualization* layer under them. Everything above that is your job: choosing and patching the operating system, installing middleware and runtimes, deploying your applications and protecting your data. It gives the most control of the three models, and it needs the most technical skill. Examples are AWS EC2, Azure Virtual Machines and Google Compute Engine.

   **Why the other options are wrong:**
   - **(a) SaaS** – the provider manages everything, including the software; you only use it (e.g. Gmail).
   - **(b) PaaS** – the provider also manages the OS and runtime; you only bring your application code (e.g. Heroku).
   - **(d) DBaaS** – Database as a Service gives you a managed database (e.g. Amazon RDS), not general VMs where you manage the OS.

   **Remember for the exam – who manages what:**

   | Layer | On-premises | IaaS | PaaS | SaaS |
   |---|---|---|---|---|
   | Applications & data | You | You | You | Provider (data is yours) |
   | Runtime & middleware | You | You | Provider | Provider |
   | Operating system | You | You | Provider | Provider |
   | Virtualization, servers, storage, network | You | Provider | Provider | Provider |

   </blockquote>
   </details>

3. **Which cloud service model provides virtual machines, storage, and networking resources on demand?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 786]*  
   (a) SaaS  
   (b) PaaS  
   (c) laaS  
   (d) DanS

   answer: c — laaS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IaaS (printed as "laaS").** Infrastructure as a Service provides virtual machines, storage and networking resources on demand over the internet.

   **Why it is right:** IaaS is the bottom layer of the cloud stack. The provider owns the data centre and uses *virtualization* to offer computing power, disks and networks as rentable resources. You can start a new virtual server in minutes, use it for as long as you need and pay only for that time. You then install your own operating system and software on it.

   ![Cloud service models drawn as a stack: IaaS (virtual machines, servers, storage, load balancers, network) at the bottom, PaaS (runtime, database, web server, development tools) in the middle, SaaS (CRM, email, virtual desktop) on top, used by cloud clients such as a web browser or mobile app](images/cloud-computing-service-model-layers.png)
   *Figure: The three cloud service models as layers. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - **(a) SaaS** – delivers finished software for end users, such as email or an office suite. You get no VMs to manage.
   - **(b) PaaS** – gives developers a ready platform (runtime, database, tools) to build and deploy apps. The VMs underneath are hidden from you.
   - **(d) "DanS"** (most likely DBaaS, Database as a Service) – gives a managed database only, not general VMs, storage and networks.

   **Remember for the exam:**
   - IaaS examples: AWS EC2, Azure Virtual Machines, Google Compute Engine, DigitalOcean, OpenStack (to build a private IaaS cloud).
   - IaaS users: system administrators, DevOps teams, network architects.
   - IaaS = most control and most responsibility; SaaS = least control and least responsibility.

   </blockquote>
   </details>

4. **Which cloud service model provides virtual machines, storage, and networking resources to users?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 803]*  
   (a) Software as a Service (SaaS)  
   (b) Platform as a Service (PaaS)  
   (c) Infrastructure as a Service (IaaS)  
   (d) Database as a Service (DBaaS)

   answer: c — Infrastructure as a Service (IaaS)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Infrastructure as a Service (IaaS).** IaaS provides virtual machines, storage and networking resources to users, who then run their own operating systems and applications on them.

   **Why it is right:** *Infrastructure* means the basic hardware of computing: processors, memory, disks and network links. In IaaS a cloud provider turns its physical hardware into virtual resources and rents them out on demand. You pay for what you use and manage everything above the virtual hardware yourself. It is like renting an empty flat: the building is provided, but you bring your own furniture.

   **Why the other options are wrong:**
   - **(a) SaaS (Software as a Service)** – gives a complete, ready-to-use application, for example Gmail or Microsoft 365.
   - **(b) PaaS (Platform as a Service)** – gives a platform or environment to develop and deploy applications, for example Google App Engine or Heroku.
   - **(d) DBaaS (Database as a Service)** – gives a managed cloud database, for example Amazon RDS or Azure SQL Database.

   **Remember for the exam – one-line memory hook:**

   | Model | Think of it as | Example |
   |---|---|---|
   | IaaS | Renting the land and the empty building | AWS EC2 |
   | PaaS | Renting a fully equipped kitchen to cook your own food | Heroku |
   | SaaS | Ordering food at a restaurant | Gmail |
   | DBaaS | Renting a ready, managed database | Amazon RDS |

   </blockquote>
   </details>

5. **Machine learning is a feature of cloud computing. True or False?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: True.** Machine learning is offered as a cloud feature, usually called *Machine Learning as a Service (MLaaS)*.

   **Why it is right:** Training a machine learning model needs a lot of computing power, often expensive GPUs, plus large storage for data. Cloud providers offer all of this on demand, along with ready tools to prepare data, train, test and deploy models. A user can build an ML model without buying any hardware and pay only for the hours used. Providers also give ready-made AI services through simple APIs, such as image recognition, speech-to-text and translation.

   Examples:
   - **AWS** – Amazon SageMaker, Rekognition (image analysis)
   - **Microsoft Azure** – Azure Machine Learning, Azure AI services
   - **Google Cloud** – Vertex AI, Cloud Vision API

   **Remember for the exam:**
   - MLaaS / AIaaS is usually counted under **PaaS** (platforms to build models) or **SaaS** (ready AI APIs).
   - Why the cloud suits ML: elastic GPU power, cheap large storage, pay-per-use, managed tools.
   - Related "as a Service" terms: DBaaS (databases), FaaS (serverless functions), DaaS (desktops), STaaS (storage).

   </blockquote>
   </details>

6. **Which one of the following is related to the services provided by cloud?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 22 (ET: BIBM)]*  
   (a) Sourcing  
   (b) Ownership  
   (c) Reliability  
   (d) PaaS

   answer: d — PaaS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) PaaS.** Platform as a Service is one of the three standard services provided by the cloud, so it is the option directly related to cloud services.

   **Why it is right:** The cloud provides its services in three models – IaaS, PaaS and SaaS. *PaaS* gives developers a ready platform (operating system, runtime, database, development tools) on which they build, test and deploy their own applications without managing servers. Examples are Google App Engine, Heroku and Azure App Service.

   A note on this question: in the quiz bank it comes from, option (d) was "AaaS" and the expected answer was **Sourcing**, because using the cloud is a form of *outsourcing* IT – a company "sources" its computing from an outside provider instead of owning it. In this exam the printed option (d) is PaaS, which is literally a cloud service, so (d) is the safest answer.

   **Why the other options are weaker:**
   - **(a) Sourcing** – describes the *business decision* to get IT from an outside provider (cloud sourcing). It is related to the cloud, but it is not itself a service the cloud provides.
   - **(b) Ownership** – the cloud is about *using* resources without owning them, so ownership is the opposite idea.
   - **(c) Reliability** – a quality (attribute) you look for in a provider, measured in the SLA (Service Level Agreement), not a service.

   **Remember for the exam:**
   - Three service models: IaaS, PaaS, SaaS. Four deployment models: public, private, hybrid, community.
   - Cloud is an **outsourcing / sourcing** model and a **pay-as-you-go (utility)** model.
   - SLA = the contract that states uptime, support and penalties.

   </blockquote>
   </details>

7. **Service that generally focuses on the hardware following which one of the following services models?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   (a) IaaS  
   (b) PaaS  
   (c) SaaS  
   (d) Both A and B

   answer: a — IaaS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) IaaS.** Infrastructure as a Service is the service model that focuses on the hardware: it provides virtual servers, storage and networking.

   **Why it is right:** IaaS is the lowest layer of cloud services. The provider owns the physical machines and uses virtualization to offer them as virtual hardware – CPU, memory, disks and network. Users rent this "hardware" and build everything else on top. Because it deals with raw computing resources, IaaS is the hardware-focused model.

   **Why the other options are wrong:**
   - **(b) PaaS** – focuses on the *platform* for developers (runtime, middleware, tools). The hardware is hidden.
   - **(c) SaaS** – focuses on finished *software* for end users.
   - **(d) Both A and B** – wrong, because PaaS is about the development platform, not the hardware.

   **Remember for the exam – focus of each model:**

   | Model | Focus | Main users |
   |---|---|---|
   | IaaS | Hardware / infrastructure | System admins, network architects |
   | PaaS | Development platform | Software developers |
   | SaaS | Ready software | End users |

   The models stack: SaaS is built on PaaS, and PaaS is built on IaaS.

   </blockquote>
   </details>

8. **Which service(s) is/are related with Cloud Computing?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   A) SaaS  
   B) PaaS  
   C) IaaS  
   D) All of these

   answer: D — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) All of these.** SaaS, PaaS and IaaS are the three standard service models of cloud computing, so all of them are related to the cloud.

   **Why it is right:** NIST, the US standards body, defines cloud computing with three service models:
   - **SaaS (Software as a Service)** – ready software used over the internet. Example: Gmail, Microsoft 365.
   - **PaaS (Platform as a Service)** – a platform to build and deploy your own applications. Example: Google App Engine, Heroku.
   - **IaaS (Infrastructure as a Service)** – rented virtual machines, storage and networks. Example: AWS EC2.

   Since each option is one of these models, the correct choice is "All of these".

   **Remember for the exam:**
   - Order from most control to least: **IaaS → PaaS → SaaS**.
   - Deployment models: **public** (shared, e.g. AWS), **private** (one organisation), **hybrid** (mix of public and private), **community** (shared by organisations with common needs).
   - NIST's five characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.

   </blockquote>
   </details>

9. **Which of the following is Cloud Platform by Microsoft?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1052]*  
   A) Azure  
   B) AWS  
   C) cloudera  
   D) Openstack

   answer: A — Azure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Azure.** Microsoft Azure is Microsoft's cloud computing platform, launched in 2010 (first named Windows Azure).

   **Why it is right:** Azure offers IaaS (Azure Virtual Machines), PaaS (Azure App Service) and SaaS-style services, along with databases, AI tools and storage, from Microsoft data centres around the world.

   **Why the other options are wrong:**
   - **B) AWS** – Amazon Web Services, the cloud platform of Amazon (the market leader).
   - **C) Cloudera** – a company that sells big-data software built around Apache Hadoop; not Microsoft's cloud.
   - **D) OpenStack** – free, open-source software for building your own (often private) IaaS cloud; it is not owned by Microsoft.

   **Remember for the exam:**

   | Cloud platform | Company |
   |---|---|
   | Azure | Microsoft |
   | AWS | Amazon |
   | Google Cloud Platform (GCP) | Google |
   | IBM Cloud | IBM |
   | Oracle Cloud Infrastructure (OCI) | Oracle |
   | Alibaba Cloud | Alibaba |
   | OpenStack | Open source (OpenInfra Foundation) |

   </blockquote>
   </details>

## Containers & Virtualization (7)

1. **What is the primary purpose of Kubernetes?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Database normalization  
   B) Source code compilation  
   C) Container orchestration  
   D) Network encryption

   answer: C — Container orchestration  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Container orchestration.** Kubernetes is an open-source system that automatically deploys, scales and manages containerized applications across a group of machines.

   **Why it is right:** A *container* (for example a Docker container) packs an application with everything it needs to run. One container is easy to handle, but a real system may have hundreds or thousands spread over many servers. *Container orchestration* means managing all of them automatically. Kubernetes (often written **K8s**) does this:
   - **Scheduling** – decides which machine runs each container.
   - **Scaling** – adds or removes copies when load changes.
   - **Self-healing** – restarts or replaces failed containers.
   - **Load balancing** – spreads traffic across the copies.
   - **Rollouts and rollbacks** – updates apps step by step and can undo a bad update.

   Kubernetes was created by Google and is now maintained by the Cloud Native Computing Foundation (CNCF).

   **Why the other options are wrong:**
   - **A) Database normalization** – organising database tables to reduce repeated data (1NF, 2NF, 3NF).
   - **B) Source code compilation** – done by compilers such as GCC or javac.
   - **D) Network encryption** – done by protocols such as TLS or IPsec.

   **Remember for the exam – Kubernetes terms:**

   | Term | Meaning |
   |---|---|
   | Pod | Smallest deployable unit; one or more containers sharing network and storage |
   | Node | A worker machine (physical or virtual) that runs pods |
   | Cluster | A set of nodes managed together |
   | Control plane | The "brain": API server, scheduler, controller manager, etcd |
   | kubelet | Agent on each node that runs the pods |
   | kubectl | Command-line tool to talk to the cluster |

   Docker builds and runs containers; Kubernetes orchestrates them. Other orchestrators: Docker Swarm, Apache Mesos.

   </blockquote>
   </details>

2. **What is a hypervisor?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 789]*  
   (a) Database engine  
   (b) Virtual machine manager  
   (c) Web browser  
   (d) Network cable

   answer: b — Virtual machine manager  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Virtual machine manager.** A hypervisor is the software (or firmware) that creates, runs and manages virtual machines. It is also called a *Virtual Machine Monitor (VMM)*.

   **Why it is right:** A *virtual machine (VM)* is a software computer with its own operating system and apps. The hypervisor sits between the real hardware and these VMs. It shares the host's CPU, memory, storage and network among the VMs and keeps each VM isolated, so a crash in one VM does not affect the others. This lets one physical server run many operating systems at the same time, which is the base of cloud computing.

   ![Type 1 bare-metal hypervisor running directly on hardware with VMs on top, next to Type 2 hosted hypervisor running on a host operating system](images/cloud-computing-hypervisor-types.webp)
   *Figure: Type 1 (bare-metal) and Type 2 (hosted) hypervisors. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Database engine** – software that stores and queries data, such as MySQL or Oracle.
   - **(c) Web browser** – software for viewing web pages, such as Chrome.
   - **(d) Network cable** – a physical wire such as Cat6 or fibre, not software.

   **Remember for the exam:**

   | Type | Runs on | Speed | Examples |
   |---|---|---|---|
   | Type 1 (bare-metal / native) | Directly on hardware | Faster; used in data centres and clouds | VMware ESXi, Microsoft Hyper-V, Xen, KVM |
   | Type 2 (hosted) | On top of a host OS | Slower; used for testing and personal use | Oracle VirtualBox, VMware Workstation, Parallels |

   - The OS inside a VM is the **guest OS**; the machine running the hypervisor is the **host**.
   - Containers share the host OS kernel, so they are lighter than VMs and need no hypervisor.

   </blockquote>
   </details>

3. **What is Docker Hub and Docker?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 889]*  
   (a) Docker is a container platform, and Docker Hub is a cloud repository for Docker images  
   (b) Docker is a virtual machine software, and Docker Hub is a database  
   (c) Docker is a programming language, and Docker Hub is a code editor  
   (d) Docker is a firewall, and Docker Hub is a security tool

   answer: a — Docker is a container platform, and Docker Hub is a cloud repository for Docker images  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Docker is a container platform, and Docker Hub is a cloud repository for Docker images.** Docker builds and runs containers; Docker Hub is the online place where Docker images are stored and shared.

   **Docker** is an open-source platform for *containerization*. A *container* is a small, isolated package that holds an application together with everything it needs to run (libraries, settings, runtime). Because the package carries its own dependencies, the app runs the same way on a laptop, a test server or the cloud. A container is started from an *image*, which is a read-only template. Images are built from a text file called a *Dockerfile*.

   **Docker Hub** is a cloud-based *registry* (a storage and sharing service) for Docker images. Developers **push** (upload) their images to it, and others **pull** (download) them to run. It has public repositories (anyone can see them), private repositories (only allowed users) and *official images* such as `nginx`, `mysql` and `ubuntu` that serve as trusted base images.

   ![Docker workflow: a Dockerfile is built into an image, the image is pushed to the Docker Hub registry, then pulled on another machine and run as a container](images/cloud-computing-docker-hub-build-push-pull.webp)
   *Figure: Build, push, pull and run with Docker Hub. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) Docker is not a virtual machine; containers share the host OS kernel. Docker Hub stores images, not database tables.
   - (c) Docker is not a programming language and Docker Hub is not a code editor.
   - (d) Docker is not a firewall and Docker Hub is not a security tool.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Dockerfile | text file of instructions to build an image |
   | Image | read-only template of an app |
   | Container | running instance of an image |
   | Docker Hub | default public registry for images |
   | `docker build` / `push` / `pull` / `run` | build image / upload / download / start container |
   | Docker Compose | runs multi-container apps from a YAML file |
   | Kubernetes | orchestrates (manages) many containers across machines |

   - Containers share the host OS kernel, so they are lighter and start faster than virtual machines.

   </blockquote>
   </details>

4. **Which software is mostly used for virtualization?** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)], [NPU PreliAna clouditorg exam], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) VMware  
   B) Oracle DBMS  
   C) Windows XP  
   D) Linux

   answer: A — VMware  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) VMware.** VMware is a virtualization software company; its products let one physical computer run many virtual machines.

   *Virtualization* means creating a software-based (virtual) version of a computer, so one physical machine can run several *virtual machines* (VMs). Each VM has its own operating system and apps. The software layer that creates and manages VMs is called a *hypervisor*. VMware makes hypervisors of both kinds. **VMware ESXi** is a Type 1 hypervisor that runs on servers, and **VMware Workstation** is a Type 2 hypervisor that runs on a desktop. VMware is built on *full virtualization*, where the guest OS runs unchanged. That is why VMware is the standard answer to "virtualization software".

   ![Type 1 bare-metal hypervisor running directly on hardware compared with Type 2 hosted hypervisor running on top of a host operating system](images/cloud-computing-hypervisor-types.webp)
   *Figure: Type 1 vs Type 2 hypervisor. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - B) Oracle DBMS is database management software, not a virtualization tool.
   - C) Windows XP is a desktop operating system.
   - D) Linux is an operating system. It can host virtualization tools such as KVM, but Linux itself is not virtualization software.

   **Remember for the exam:**

   | Hypervisor type | Runs on | Examples |
   |---|---|---|
   | Type 1 (bare-metal / native) | directly on hardware | VMware ESXi, Microsoft Hyper-V, Citrix XenServer, KVM |
   | Type 2 (hosted) | on top of a host OS | VMware Workstation, Oracle VirtualBox, VMware Fusion, Parallels |

   - Hypervisor = Virtual Machine Monitor (VMM).
   - Type 1 is faster and more secure; it is used in data centers and cloud servers.
   - Containers (Docker) are lighter than VMs because they share the host OS kernel.

   </blockquote>
   </details>

5. **What is a Type 1 (Level 1) hypervisor also known as?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Nested hypervisor  
   B. Process virtual machine  
   C. Hosted hypervisor  
   D. Bare-metal hypervisor

   answer: D — Bare-metal hypervisor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Bare-metal hypervisor.** A Type 1 hypervisor is installed directly on the physical hardware ("bare metal"), with no host operating system underneath. That is why it is called a bare-metal or native hypervisor.

   A *hypervisor*, also called a **VMM (Virtual Machine Monitor)**, is software that creates and runs *virtual machines (VMs)*. A VM is a software copy of a whole computer with its own operating system (the *guest OS*). The hypervisor divides the real CPU, memory, disk and network among the VMs and keeps them isolated from each other. The split into Type 1 and Type 2 comes from Robert P. Goldberg's 1973 thesis on virtual computer systems.

   - **Type 1 (bare-metal / native):** the hypervisor itself sits on the hardware and acts like a small operating system. Fast, secure and efficient, so it is used in data centres and clouds. Examples: VMware ESXi, Microsoft Hyper-V, Citrix/Xen Server (Xen), KVM (built into the Linux kernel), Oracle VM Server, Nutanix AHV. AWS EC2 runs on Nitro, which is based on KVM.
   - **Type 2 (hosted):** the hypervisor runs as an ordinary application on top of a normal host OS such as Windows, macOS or Linux. Easy to install, good for testing and learning, but slower because every request passes through the host OS. Examples: Oracle VirtualBox, VMware Workstation, VMware Fusion, Parallels Desktop, QEMU (pure emulation mode).

   Analogy: a Type 1 hypervisor is like a building owner who rents flats directly; a Type 2 hypervisor is like a tenant who sublets rooms, so every request goes through the main tenant first.

   ![Two stacks side by side: Type 1 bare-metal virtualization with apps and guest OSes on a hypervisor directly on hardware, and Type 2 hosted virtualization with an extra host operating system layer between the hypervisor and the hardware](images/cloud-computing-hypervisor-types.webp)
   *Notice the extra "Operating System" layer in Type 2; Type 1 has none, which is why it is faster.*
   *Image: GeeksforGeeks*

   Why the other options are wrong:
   - **A) Nested hypervisor** – *nested virtualization* means running a hypervisor *inside* a virtual machine (a VM inside a VM). Useful for labs and testing, but it is a setup, not another name for Type 1.
   - **B) Process virtual machine** – a VM that runs a single program or process, not a whole OS, for example the Java Virtual Machine (JVM) or .NET CLR. It gives platform independence, and it ends when the program ends. A hypervisor creates *system* virtual machines instead.
   - **C) Hosted hypervisor** – that is the other name for **Type 2**, which runs on top of a host OS.

   **Remember for the exam**

   | Point | Type 1 | Type 2 |
   |---|---|---|
   | Other names | Bare-metal, native | Hosted |
   | Runs on | Directly on hardware | On a host operating system |
   | Performance | High (less overhead) | Lower (extra OS layer) |
   | Security | Stronger (smaller attack surface) | Weaker (host OS can be attacked) |
   | Typical use | Servers, data centres, cloud | Desktops, developers, students |
   | Examples | VMware ESXi, Hyper-V, Xen, KVM | VirtualBox, VMware Workstation, Parallels |

   - **Full virtualization** – guest OS runs unchanged; the hypervisor fully simulates hardware.
   - **Paravirtualization** – guest OS is modified to talk to the hypervisor directly (classic Xen); faster.
   - **Hardware-assisted virtualization** – CPU features help the hypervisor: **Intel VT-x** and **AMD-V**.
   - **Containers** (Docker) are *OS-level virtualization*: they share the host kernel and do not need a hypervisor, so they are lighter than VMs.
   - KVM turns Linux itself into a Type 1 hypervisor; some books still list it as Type 2, but the accepted answer is Type 1.
   - Hyper-V is Type 1 even when enabled on Windows, because it slides underneath the Windows OS.

   </blockquote>
   </details>

6. **Which one is a container orchestrator?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Prometheus  
   B. Kubernetes  
   C. Jenkins  
   D. Terraform

   answer: B — Kubernetes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Kubernetes.** Kubernetes (K8s) is an open-source container orchestrator: it automatically deploys, scales, heals and load-balances containers across a cluster of machines.

   A *container* (for example a Docker container) packs an application with all its libraries so it runs the same on any machine. One container is easy to run by hand. But a real banking system may have hundreds of microservices and thousands of containers on many servers. *Container orchestration* means managing all of them automatically: deciding where each container runs, restarting failed ones, adding copies when traffic grows, and updating them without downtime.

   Kubernetes was designed at **Google** (based on its internal system **Borg**), released in **2014**, and donated to the **CNCF (Cloud Native Computing Foundation)**, where it was the first project to graduate (2018). The name is Greek for "helmsman" or "pilot", which is why its logo is a ship's wheel. "K8s" means K + 8 letters + s. It is written in Go.

   What Kubernetes does:
   - **Scheduling** – places each Pod on a suitable node.
   - **Self-healing** – restarts or replaces failed containers.
   - **Horizontal scaling** – adds or removes copies (manually or with the Horizontal Pod Autoscaler).
   - **Service discovery and load balancing** – gives a stable address and spreads traffic.
   - **Rolling updates and rollbacks** – updates step by step and can undo a bad release.
   - **Secret and configuration management** – stores passwords and settings (Secrets, ConfigMaps).

   Why the other options are wrong:
   - **A) Prometheus** – an open-source **monitoring and alerting** tool (also a CNCF graduated project). It collects metrics as time series and is often paired with Grafana dashboards. It watches containers; it does not run them.
   - **C) Jenkins** – an automation server for **CI/CD**: builds, tests and deploys code automatically.
   - **D) Terraform** – an **Infrastructure as Code (IaC)** tool by HashiCorp. You write `.tf` files in HCL to create cloud resources such as VMs, networks and even Kubernetes clusters, but it does not orchestrate containers at run time.

   **Remember for the exam**

   | Kubernetes term | Meaning |
   |---|---|
   | Pod | Smallest deployable unit; one or more containers sharing network and storage |
   | Node | A worker machine (physical or VM) that runs Pods |
   | Cluster | A set of nodes managed together |
   | Control plane | The "brain": kube-apiserver, etcd (key-value store), kube-scheduler, controller-manager |
   | kubelet | Agent on each node that makes sure Pods are running |
   | kube-proxy | Handles networking rules on each node |
   | Deployment | Describes the desired state (for example 3 replicas) and manages rolling updates |
   | ReplicaSet | Keeps the required number of Pod copies running |
   | Service | Stable network address and load balancer for a group of Pods |
   | Namespace | Virtual cluster for separating teams or projects |
   | kubectl | Command-line tool to control Kubernetes |
   | Helm | Package manager for Kubernetes ("charts") |

   | Container orchestrators | Notes |
   |---|---|
   | Kubernetes | Industry standard, by Google/CNCF |
   | Docker Swarm | Docker's built-in, simpler orchestrator |
   | Apache Mesos (with Marathon) | Older cluster manager |
   | HashiCorp Nomad | Lightweight; also runs non-container jobs |
   | Red Hat OpenShift | Enterprise Kubernetes distribution |
   | Amazon ECS, EKS; Azure AKS; Google GKE | Managed cloud services (EKS, AKS, GKE are managed Kubernetes) |

   - Docker builds and runs containers; Kubernetes manages many containers across many machines.
   - Kubernetes uses a **declarative** model: you describe the desired state in YAML, and controllers keep the actual state equal to it.

   </blockquote>
   </details>

7. **What is the primary role of Docker volumes?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Publishing container ports  
   B. Persistent data storage  
   C. Limiting CPU and memory  
   D. Building container images

   answer: B — Persistent data storage  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Persistent data storage.** A Docker volume is storage created and managed by Docker, kept outside the container's own writable layer, so data survives when the container is stopped, deleted or replaced.

   A *container* is a running copy of an *image*. When the container runs, anything it writes goes into a thin, temporary **writable layer** on top of the read-only image layers. If you delete the container, that layer and all its data are gone. That is fine for stateless apps, but terrible for a database: you would lose every customer record each time you update the MySQL container.

   A **volume** solves this. Docker keeps it in its own area on the host (on Linux usually `/var/lib/docker/volumes/`), and the container sees it as a normal folder. Volumes are the method Docker recommends for persistent data because they:
   - survive container removal,
   - can be shared safely by several containers,
   - are easy to back up and move,
   - work the same on Linux and Windows hosts,
   - can use *volume drivers* to store data on remote or cloud storage.

   Think of a container as a hotel room and a volume as a bank locker. When you check out, the room is cleaned, but what you put in the locker is still there for your next visit.

   ```
   docker volume create dbdata
   docker run -d --name mydb -v dbdata:/var/lib/mysql mysql:8
   docker volume ls
   docker volume inspect dbdata
   docker volume rm dbdata
   ```

   Why the other options are wrong:
   - **A) Publishing container ports** – done with the `-p` (or `--publish`) option, for example `-p 8080:80`, which maps a host port to a container port. That is networking, not storage.
   - **C) Limiting CPU and memory** – done with resource limit options such as `--cpus` and `--memory` (`-m`), which use Linux control groups (cgroups).
   - **D) Building container images** – done with `docker build` and a `Dockerfile`, which lists the steps (FROM, RUN, COPY, CMD) to create an image.

   **Remember for the exam**

   | Storage type | Where data lives | Persists after container removal? | Best for |
   |---|---|---|---|
   | Volume | Docker-managed area on the host | Yes | Databases, app data (recommended) |
   | Bind mount | Any folder path on the host you choose | Yes (it is the host's folder) | Sharing source code or config with the container during development |
   | tmpfs mount | Host memory (RAM) only, Linux only | No, removed when the container stops | Temporary or sensitive data that must not be written to disk |
   | Container writable layer | Inside the container | No | Temporary scratch files |

   | Docker term | Meaning |
   |---|---|
   | Image | Read-only template made of layers |
   | Container | A running instance of an image |
   | Dockerfile | Text file with instructions to build an image |
   | Docker Hub | Public registry to store and share images |
   | Docker Compose | Runs multi-container apps from a `docker-compose.yml` file |
   | Docker Engine / daemon (`dockerd`) | Background service that builds and runs containers |

   - `-v name:/path` = named volume; `-v /host/path:/path` = bind mount; `--mount type=volume,...` is the newer, more explicit syntax.
   - An **anonymous volume** has no name and gets a random ID; `docker run --rm` removes anonymous volumes with the container.
   - Volumes are not deleted automatically when a container is deleted; use `docker volume prune` to clean unused ones.
   - Docker isolation relies on Linux **namespaces** (isolation) and **cgroups** (resource limits).

   </blockquote>
   </details>
