<!-- TOC START -->
**Table of Contents** — 3 subtopics · 21 questions

MCQ **previous-year questions** for **Cloud Computing**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Cloud Service Models (8)](#cloud-service-models-8)
- [Containers & Virtualization (7)](#containers--virtualization-7)
- [Cloud Computing Fundamentals (6)](#cloud-computing-fundamentals-6)

<!-- TOC END -->

---

## Cloud Service Models (8)

1. **Renting virtual machines, storage, OS and applications yourself is: and networks while managing the OS and applications yourself is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) SaaS  
   (b) PaaS  
   (c) IaaS  
   (d) DBaaS

   answer: c — IaaS  
   explanation: IaaS (Infrastructure as a Service): Rent virtual machines, storage, and networks. i.e., You manage the OS and applications. PaaS (Platform as a Service): Provider manages the infrastructure and OS; i.e., you manage your applications. SaaS (Software as a Service): Provider manages everything; i.e., you simply use the software.

2. **Which cloud service model provides virtual machines, storage, and networking resources on demand?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) SaaS  
   (b) PaaS  
   (c) laaS  
   (d) DanS

   answer: c — laaS  
   explanation: Infrastructure as a Service (IaaS) provides virtual machines, storage, and networking resources on demand over the internet. SaaS (Software as a Service) delivers fully functional end-user software applications over the web (like email or office suites).

3. **Which cloud service model provides virtual machines, storage, and networking resources to users?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) Software as a Service (SaaS)  
   (b) Platform as a Service (PaaS)  
   (c) Infrastructure as a Service (IaaS)  
   (d) Database as a Service (DBaaS)

   answer: c — Infrastructure as a Service (IaaS)  
   explanation: a SaaS – সম্পূর্ণ Software/Application ব্যবহার করার সুবিধা দেয়, যেমন: Gmail। (b) PaaS – Application develop ও deploy করার জন্য platform/environment দেয়। (c) IaaS – Virtual Machines, Storage ও Networking resources প্রদান করে। (d) DBaaS – Cloud-based Database service প্রদান করে।

4. **Machine learning is a feature of cloud computing. True or False?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   explanation: **Answer: True**

   Cloud providers offer machine learning as a ready-made service (MLaaS), for example AWS SageMaker, Azure Machine Learning and Google Vertex AI. Users can train and run ML models on the provider's computing power without buying their own hardware.

5. **Which of the following will not be treated as a cloud service?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) VM rented from open stack based organization  
   (b) A mobile connecting to weather and map services  
   (c) A LMS service taken from a free service provider  
   (d) A web portal hosted for Public Service Commission

   answer: b — A mobile connecting to weather and map services  
   explanation: A VM rented from an OpenStack provider is IaaS, an LMS taken from a provider is SaaS, and a portal hosted for an organisation uses hosting/PaaS resources. A mobile phone that simply connects to weather and map services is only a **client consuming web APIs**; no computing resources are being provisioned to it on demand, so it is not treated as a cloud service.

6. **Which one is not a layer of cloud computing?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975]*  
   (a) Computing as a service (CaaS)  
   (b) Infrastructure as a service (IaaS)  
   (c) Platform as a service (PaaS)  
   (d) Software as a service (SaaS)

   answer: a — Computing as a service (CaaS)  
   explanation: The three standard layers (service models) of cloud computing are:

   - IaaS (Infrastructure as a Service)
   - PaaS (Platform as a Service)
   - SaaS (Software as a Service)

   "Computing as a Service" is not one of these layers.

7. **Which one is not a layer of cloud computing?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) Computing as a service (CaaS)  
   (b) Infrastructure as a service (IaaS)  
   (c) Platform as a service (PaaS)  
   (d) Software as a service (SaaS)

   answer: a — Computing as a service (CaaS)  
   explanation: The three standard layers (service models) of cloud computing are:

   - **IaaS** (Infrastructure as a Service)
   - **PaaS** (Platform as a Service)
   - **SaaS** (Software as a Service)

   "Computing as a Service" is not one of the standard layers.

8. **Which service(s) is/are related with Cloud Computing?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) SaaS  
   (b) PaaS  
   (c) IaaS  
   (d) All of these

   answer: d — All of these  
   explanation: **SaaS (Software as a Service):** ready-to-use software delivered over the internet (e.g. Google Workspace, Microsoft 365).

   **PaaS (Platform as a Service):** a cloud environment and tools for developers to build, test and manage applications.

   **IaaS (Infrastructure as a Service):** basic computing infrastructure such as virtual servers, storage and networking over the internet.

   All three are cloud service models, so the answer is **All of these**.

## Containers & Virtualization (7)

1. **Which of the following is a container?** *[nipu bhai mcq 753]*  
   (a) \<SELECT>  
   (b) \<BODY>  
   (c) \<INPUT>  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  
   explanation: Container tags require opening and closing command eg\<body>....\</body>, \<html>......\</html>

2. **What is a hypervisor?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) Database engine  
   (b) Virtual machine manager  
   (c) Web browser  
   (d) Network cable

   answer: b — Virtual machine manager  
   explanation: A \*\*hypervisor\*\* is a type of software, firmware, or hardware that creates and runs virtual machines (VMs). It allows a single host computer to share its resources (like CPU, memory, and storage) to support multiple isolated guest operating systems at the same time. A hypervisor (also known as a \*\*Virtual Machine Monitor\*\* or VMM) is a specialized software layer that allows multiple independent operating systems to run simultaneously on a single piece of physical hardware. \*\*Types of Hypervisors:\*\* Type 1 (Bare-metal): Runs directly on physical hardware. Example: VMware ESXi, Microsoft Hyper-V. Type 2 (Hosted): Runs on top of a host operating system. Example: Oracle VirtualBox, VMware Workstation.

3. **Which of the following tools is primarily used for version control?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 808]*  
   (a) Docker  
   (b) Git  
   (c) Jenkins  
   (d) Eclipse

   answer: b — Git  
   explanation: a Docker → Application-কে containerize ও run করতে ব্যবহৃত হয়। (b) Git → Source code-এর version control ও change tracking করতে ব্যবহৃত হয়। (c) Jenkins → CI/CD automation এবং build/deployment-এর জন্য ব্যবহৃত হয়। (d) Eclipse → IDE, মূলত programming/code development-এর জন্য ব্যবহৃত হয়।

4. **Which tool is used for version control?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Git  
   (b) Jenkins  
   (c) Docker  
   (d) Maven

   answer: a — Git  
   explanation: Git : Tool used to track changes in source code and manage versions. Jenkins: Used for continuous integration and automation. Docker: Used to create and run applications in containers. Maven: Used for project build and dependency management

5. **What are Docker and Docker Hub?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Docker is a container platform, and Docker Hub is a cloud repository for Docker images  
   (b) Docker is a virtual machine software, and Docker Hub is a database  
   (c) Docker is a programming language, and Docker Hub is a code editor  
   (d) Docker is a firewall, and Docker Hub is a security tool

   answer: a — Docker is a container platform, and Docker Hub is a cloud repository for Docker images  
   explanation: **Docker** is an open-source platform to package, deploy and run applications inside lightweight, isolated environments called **containers**. **Docker Hub** is a cloud-based registry where developers push (upload) and pull (download) Docker images over the internet.

6. **Which software is mostly used for virtualization?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) VMware  
   (b) Oracle DBMS  
   (c) Windows XP  
   (d) Linux

   answer: a — VMware  
   explanation: **VMware** makes virtualization and cloud software (for example VMware Workstation and the ESXi hypervisor) that lets many virtual machines run on one physical machine. It was one of the first companies to virtualize the x86 architecture commercially. It was part of Dell Technologies and was acquired by Broadcom in 2023. Oracle DBMS is a database, and Windows XP and Linux are operating systems.

7. **Which software is mostly used for virtualization?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) VMware  
   (b) Oracle DBMS  
   (c) Windows XP  
   (d) Linux

   answer: a — VMware  
   explanation: **VMware** provides platform virtualization and cloud-computing software (such as VMware Workstation and ESXi) that lets one physical machine run many virtual machines. Oracle DBMS is a database, and Windows XP and Linux are operating systems.

## Cloud Computing Fundamentals (6)

1. **Which of the following is the most appropriate explanation of grid computing?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 874]*  
   (a) A computing task is distributed to several computers in the network to attain high-speed computation.  
   (b) A program written in an object-oriented language is executed on multiple processors.  
   (c) Tasks are executed by switching multiple threads in one processor.  
   (d) A system integrates multiple processors into a single shared-memory computer.

   answer: a — A computing task is distributed to several computers in the network to attain high-speed computation.  
   explanation: **Grid computing** is a form of distributed computing: one large task is split up and spread over many computers connected by a network, and they work on it together to finish faster.

   - (c) describes multithreading on one processor.
   - (d) describes a shared-memory multiprocessor, not a network of separate computers.

2. **Which of the following file types is not supported for viewing in the Google Docs mobile application?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   (a) Spreadsheets  
   (b) Word processor files  
   (c) Database files  
   (d) All of these

   answer: c — Database files  
   explanation: Google Docs is an online office suite. Its mobile app lets you view **word processor documents** and **spreadsheets** (and presentations), but it does not open **database files**.

3. **Which of the following web services can be controlled by the AWS Management Console mobile app from an iPhone?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   (a) EC2  
   (b) ELB  
   (c) SQS  
   (d) All of these

   answer: d — All of these  
   explanation: The AWS Console mobile app (for iPhone and Android) lets users view and manage many AWS services, including **EC2** (virtual servers), **ELB** (Elastic Load Balancing) and **SQS** (Simple Queue Service). So all of them can be controlled from it.

4. **The main threat of cloud-based provisioning is** *[ICB Assistant Programmer 2017 nipu bhai mcq 1037]*  
   (a) Cost  
   (b) Security  
   (c) Virtualization  
   (d) All of the above

   answer: b — Security  
   explanation: In cloud provisioning your data and services sit on a third party's shared infrastructure, so the main threat is **security**: data breaches, weak access control and loss of control over data. Cost is usually a benefit of the cloud, and virtualization is the technology the cloud is built on, not a threat.

5. **The main threat of cloud-based provisioning is:** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   (a) Cost  
   (b) Security  
   (c) Virtualization  
   (d) All of the above

   answer: b — Security  
   explanation: In cloud provisioning, your data and applications run on a provider's shared servers over the internet. The main threat is therefore **security**: data breaches, weak access control, insecure APIs and data shared with other tenants. Cost is usually a benefit of the cloud, and virtualization is the technology that makes the cloud possible, not a threat.

6. **Which of the following is Cloud Platform by Microsoft?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   (a) Azure  
   (b) AWS  
   (c) cloudera  
   (d) Openstack

   answer: a — Azure  
   explanation: **Microsoft Azure** is Microsoft's cloud computing service for building, testing, deploying and managing applications through Microsoft-managed data centers. AWS belongs to Amazon, Cloudera is a big-data platform company, and OpenStack is an open-source cloud platform.
