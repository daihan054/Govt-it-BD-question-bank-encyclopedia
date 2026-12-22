<!-- TOC START -->
**Table of Contents** — 2 subtopics · 3 questions

MCQ **practice questions** for **Cloud Computing** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Containers & Virtualization (2)](#containers--virtualization-2)
- [Cloud Computing Fundamentals (1)](#cloud-computing-fundamentals-1)

<!-- TOC END -->

---

## Containers & Virtualization (2)

1. **What is the primary purpose of virtualization in computing?** *[nipu bhai mcq 589]*  
   (a) To increase physical hardware costs  
   (b) To reduce the number of physical servers required  
   (c) To slow down computing processes  
   (d) To complicate IT management

   answer: b — To reduce the number of physical servers required  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To reduce the number of physical servers required.** Virtualization lets one physical server run many *virtual machines*, so a company needs fewer real servers.

   **Why this is right:** *Virtualization* means using software to create virtual (not physical) versions of computers, storage or networks. A *virtual machine (VM)* is a software computer that has its own operating system and apps. A thin software layer called a *hypervisor* splits one physical server's CPU, memory and storage among several VMs. Before virtualization, most servers ran one app each and sat mostly idle. With virtualization, ten lightly used servers can become ten VMs on one or two machines. This is called *server consolidation*. It saves money on hardware, power, cooling and space, and it uses the hardware much better.

   **Why the other options are wrong:**
   - (a) Virtualization lowers hardware cost; it does not raise it.
   - (c) Its goal is not to slow things down. The small overhead is a side effect, not the purpose.
   - (d) It makes IT management easier, because VMs can be created, copied, moved and backed up quickly.

   **Remember for the exam:**
   - Software that creates and runs VMs = **hypervisor** (also called *Virtual Machine Monitor, VMM*).
   - **Type 1 (bare-metal)** runs directly on hardware: VMware ESXi, Microsoft Hyper-V, Xen, KVM.
   - **Type 2 (hosted)** runs on a host OS: Oracle VirtualBox, VMware Workstation.
   - Main benefits: server consolidation, better resource use, isolation between VMs, easy backup and migration, lower cost.
   - Types of virtualization: server, storage, network, desktop, application, data.
   - Virtualization is the base technology that makes cloud computing (IaaS such as AWS EC2) possible.

   </blockquote>
   </details>

2. **In virtualization, what does a hypervisor do?** *[nipu bhai mcq 589]*  
   (a) Acts as a physical server for virtual machines  
   (b) Manages network traffic exclusively  
   (c) Enables direct communication between virtual machines  
   (d) Manages and creates virtual machines

   answer: d — Manages and creates virtual machines  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Manages and creates virtual machines.** A hypervisor is the software layer that creates, runs and controls virtual machines on a physical computer.

   **Why this is right:** A *hypervisor*, also called a *Virtual Machine Monitor (VMM)*, sits between the physical hardware and the *virtual machines (VMs)*. Each VM is a software computer with its own guest operating system. The hypervisor gives each VM a share of the real CPU, memory, storage and network. It keeps every VM *isolated*, so a crash in one VM does not affect the others. When a guest OS asks for hardware, the hypervisor catches the request and maps it to the real hardware.

   ![Type 1 bare-metal hypervisor running directly on hardware versus Type 2 hosted hypervisor running on top of a host operating system, each hosting several guest OS and app pairs](images/cloud-computing-hypervisor-types.webp)
   *Figure: Type 1 (bare metal) and Type 2 (hosted) hypervisors. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) The hypervisor runs *on* the physical server; it is not the server itself.
   - (b) It handles CPU, memory and storage too, not only network traffic. Network traffic is mainly the job of switches and routers.
   - (c) VMs talk to each other through virtual networks; enabling direct VM-to-VM talk is not the hypervisor's main job. In fact, its job is to keep VMs separated.

   **Remember for the exam:**

   | Point | Type 1 (bare-metal / native) | Type 2 (hosted) |
   |---|---|---|
   | Runs on | Directly on hardware | On top of a host OS |
   | Speed | Faster, less overhead | Slower, host OS in the way |
   | Used in | Data centers, cloud | Desktop, testing, learning |
   | Examples | VMware ESXi, Microsoft Hyper-V, Xen, KVM | Oracle VirtualBox, VMware Workstation, Parallels Desktop |

   - Hypervisor = **VMM** (Virtual Machine Monitor).
   - The OS inside a VM is the *guest OS*; the real machine is the *host*.
   - Three modules in the hypervisor reference model: *dispatcher*, *allocator*, *interpreter*.

   </blockquote>
   </details>

## Cloud Computing Fundamentals (1)

1. **Cloud computing primarily enables users to:** *[nipu bhai mcq 589]*  
   (a) Store data locally on physical drives  
   (b) Access computing resources over the internet  
   (c) Use software without internet access  
   (d) Increase data processing time

   answer: b — Access computing resources over the internet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Access computing resources over the internet.** Cloud computing means using servers, storage, databases and software that live in a provider's data center, reached over the internet and paid for as you use them.

   **Why this is right:** In cloud computing you do not buy and run your own hardware. A cloud provider (such as AWS, Microsoft Azure or Google Cloud) owns the machines. You get *on-demand* access, which means you can take more resources or give them back at any time, and you pay only for what you use. Gmail, Google Drive and Dropbox are everyday examples.

   **Why the other options are wrong:**
   - (a) Storing data on your own local drive is the opposite of cloud storage.
   - (c) Cloud services are reached over a network, so an internet connection is normally required.
   - (d) The cloud can add more processing power when needed, so it usually reduces processing time, not increases it.

   **Remember for the exam:**

   | Service model | What you get | Example |
   |---|---|---|
   | IaaS (Infrastructure as a Service) | Virtual machines, storage, network | Amazon EC2 |
   | PaaS (Platform as a Service) | A platform to build and run apps | Google App Engine, AWS Elastic Beanstalk |
   | SaaS (Software as a Service) | Ready-to-use software in a browser | Gmail, Google Docs, Microsoft 365 |

   - Deployment models: **public, private, hybrid, community** (multi-cloud is also used).
   - NIST's five essential characteristics: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service (pay-as-you-go).
   - Virtualization is the core technology behind the cloud.

   </blockquote>
   </details>
