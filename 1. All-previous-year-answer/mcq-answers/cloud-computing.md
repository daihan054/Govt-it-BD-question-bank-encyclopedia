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

   **সঠিক উত্তর: (C) Portability।** সামান্য বদল করেই application এক cloud থেকে আরেক cloud-এ সরিয়ে নেওয়ার ক্ষমতার নাম portability।

   **আগে বেসিকটা বুঝি**

   - **Cloud environment:** internet-এর মাধ্যমে ভাড়া নেওয়া computer, storage ও software-এর জায়গা। যেমন AWS (Amazon), Azure (Microsoft) বা Google Cloud। কোনো কোম্পানির নিজস্ব (private) cloud-ও হতে পারে।
   - **Portable** মানে বহনযোগ্য, যা সহজে এক জায়গা থেকে আরেক জায়গায় নেওয়া যায়।

   মোবাইলের charger ভাবুন। এক কোম্পানির বিশেষ port-ওয়ালা charger অন্য phone-এ লাগে না, কিন্তু USB-C charger অনেক phone-এই চলে। Application-ও তেমন: এক provider-এর নিজস্ব service-এর উপর বেশি নির্ভর করলে পরে সরানো কঠিন হয়। এই আটকে পড়ার নাম **vendor lock-in**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের মূল কথা "move applications between cloud environments", অর্থাৎ জায়গা বদল।
   - ধাপ ২: শর্ত হলো "minimal modification", অর্থাৎ code প্রায় একই থাকবে।
   - ধাপ ৩: সহজে সরানোর এই গুণটিই **portability**।

   Portability বাড়াতে সাধারণত container ব্যবহার করা হয়। Container হলো app আর তার দরকারি সব library একসঙ্গে ভরা একটি package। সঙ্গে open standard মেনে চললেও সরানো সহজ হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Scalability: চাপ বাড়লে resource বাড়িয়ে সামলানোর ক্ষমতা। এখানে আকার বদলায়, জায়গা নয়।
   - (B) Availability: system মোট সময়ের কতটা অংশ চালু থাকে, যেমন 99.9%।
   - (D) Observability: log, metric ও trace দেখে system-এর ভেতরে কী হচ্ছে তা বোঝার ক্ষমতা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Portability = app বা data এক cloud থেকে আরেকটিতে **সরানো**।
   - Interoperability = আলাদা system-এর **একসঙ্গে কাজ করা** ও data আদান-প্রদান। এই দুটি প্রায়ই গুলিয়ে যায়।
   - Elasticity = চাহিদা অনুযায়ী resource নিজে থেকে বাড়া ও কমা।
   - Vendor lock-in = এক provider-এ আটকে যাওয়া। Portability এর ঝুঁকি কমায়।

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

   **সঠিক উত্তর: (C) Rehosting।** Application যেমন আছে তেমনই cloud-এ তুলে নেওয়ার নাম rehosting, তাই code প্রায় বদলাতেই হয় না।

   **আগে বেসিকটা বুঝি**

   **Cloud migration** মানে নিজের অফিসের server থেকে application ও data cloud-এ নিয়ে যাওয়া। কতটা বদলে নেবেন, তার উপর কয়েকটি পথ আছে।

   বাসা বদলের সঙ্গে মিলিয়ে দেখুন:

   - পুরনো আসবাব যেমন আছে তেমনই নতুন বাসায় নিলেন: **rehosting**
   - আসবাব কেটেছেঁটে নতুন নকশায় সাজালেন: **refactoring**
   - পুরনোটা বাদ দিয়ে নতুন করে বানালেন: **rebuilding**
   - পুরনোটা বাদ দিয়ে দোকান থেকে তৈরি জিনিস কিনলেন: **replacing**

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Bank-এর application আগে থেকেই আছে ("existing application")।
   - ধাপ ২: শর্ত হলো "minimal code changes", অর্থাৎ code-এ হাত প্রায় দেওয়া যাবে না।
   - ধাপ ৩: Rehosting-এ অফিসের server-এর application সোজা cloud-এর virtual machine-এ (software দিয়ে বানানো computer) তোলা হয়। Code ও নকশা একই থাকে, তাই শর্তটি মেলে।

   এর আরেক নাম **lift and shift**: তুলে নাও, সরিয়ে রাখো। একটি সীমাবদ্ধতা আছে: cloud-এর বিশেষ সুবিধাগুলো শুরুতেই পুরো কাজে লাগে না। সেই উন্নতি পরে করা যায়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Refactoring: cloud-এর সুবিধা নিতে application-এর নকশা ও code বদলানো হয়। এটি সবচেয়ে জটিল পথগুলোর একটি।
   - (B) Rebuilding: application নতুন করে লেখা হয়, তাই code বদল সবচেয়ে বেশি।
   - (D) Replacing: পুরনো application বাদ দিয়ে তৈরি software (সাধারণত SaaS) নেওয়া হয়। এতে existing application-টাই আর থাকে না।

   **পরীক্ষার জন্য মনে রাখুন**

   AWS-এর তালিকায় migration-এর পথ সাতটি, নাম **7 Rs**:

   | Strategy | কী হয় |
   |---|---|
   | Rehost (lift and shift) | যেমন আছে তেমনই তোলা |
   | Relocate | পুরো platform-এর অনেক server একসঙ্গে cloud-এর একই platform-এ নেওয়া |
   | Replatform (lift, tinker and shift) | তোলার সময় কিছু উন্নতি, যেমন managed database নেওয়া |
   | Repurchase (drop and shop) | অন্য product কেনা, প্রায়ই SaaS |
   | Refactor / re-architect | cloud-এর উপযোগী নতুন নকশা |
   | Retain | আপাতত আগের জায়গায় রাখা |
   | Retire | আর দরকার নেই, বন্ধ করা |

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

   **সঠিক উত্তর: (C) CDN।** নানা দেশে ছড়ানো server-এ content-এর copy রেখে কাছের server থেকে user-কে দেয় CDN।

   **আগে বেসিকটা বুঝি**

   একটি website-এর আসল content যে server-এ থাকে, তার নাম **origin server**। ধরুন সেটি America-তে। Dhaka থেকে কেউ একটি ছবি খুললে data-কে অনেক দূর আসতে হয়, তাই দেরি হয়। এই দেরির নাম **latency**।

   সমাধানটা অনেকটা বইয়ের দোকানের মতো। একটি বই প্রতিবার ঢাকার গুদাম থেকে না আনিয়ে জেলার দোকানেই কয়েক কপি রেখে দেওয়া। **CDN** (Content Delivery Network) ঠিক এটাই করে:

   - **Edge server:** user-এর কাছাকাছি জায়গায় রাখা server।
   - **Cache:** content-এর জমা রাখা copy।
   - **PoP** (Point of Presence): যে শহর বা জায়গায় CDN-এর server বসানো থাকে।

   ![একটি origin server থেকে Singapore, Dhaka ও London-এর edge server-এ copy যায়; প্রতিটি edge server কাছের user-কে content দেয়](images/cloud-computing-cdn-edge-near-user-0003.svg)
   *সবুজ তীরগুলো দেখুন: user content পাচ্ছেন কাছের edge server থেকে। (শহরগুলো উদাহরণ হিসেবে নেওয়া।)*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Delivers content" মানে content পৌঁছে দেওয়া। CDN-এর নামেই আছে **Content Delivery**।
   - ধাপ ২: "Geographically distributed servers" মানে নানা জায়গায় ছড়ানো server। এগুলোই edge server।
   - ধাপ ৩: দুটি বৈশিষ্ট্যই মেলে **CDN**-এর সঙ্গে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) DHCP: network-এ যুক্ত হওয়া device-কে নিজে থেকে IP address দেয়।
   - (B) VLAN: একই switch-এর network-কে আলাদা আলাদা logical network-এ ভাগ করে।
   - (D) RAID: কয়েকটি disk একসঙ্গে ব্যবহার করে গতি বা নিরাপত্তা বাড়ায়। সেগুলো সাধারণত একই storage system-এর disk, নানা দেশে ছড়ানো নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - CDN-এর লাভ: page দ্রুত খোলে, origin server-এর চাপ কমে, bandwidth খরচ কমে, availability বাড়ে।
   - **TTL** (Time To Live) = একটি cached copy কতক্ষণ বৈধ থাকবে।
   - উদাহরণ: Akamai, Cloudflare, Amazon CloudFront, Fastly, Google Cloud CDN।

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

   **সঠিক উত্তর: (b) Storing data on the internet servers managed by a provider।** নিজের disk-এ নয়, অন্য কোম্পানির server-এ internet দিয়ে data রাখাই cloud storage।

   **আগে বেসিকটা বুঝি**

   Data রাখার জায়গাকে **storage** বলে। সেটি দুই জায়গায় হতে পারে:

   - **Local storage:** আপনার হাতের কাছের যন্ত্র, যেমন PC-র hard drive বা pen drive।
   - **Cloud storage:** দূরের কোনো কোম্পানির server। আপনি internet দিয়ে সেখানে file পাঠান, আবার internet দিয়েই খোলেন। এই কোম্পানিকে বলে **provider**।

   ব্যাপারটা bank-এর locker-এর মতো। জিনিস আপনার, কিন্তু ঘর, তালা আর পাহারা সামলায় bank। Google Drive, Dropbox, OneDrive বা Amazon S3-তে file রাখলে ঠিক তা-ই হয়: disk নষ্ট হলে বদলানো, server চালু রাখা, এসব provider-এর কাজ।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: "Cloud" শব্দটি শুনলে দুটি জিনিস খুঁজুন: **internet** আর **provider**।
   - ধাপ ২: দুটিই একসঙ্গে আছে শুধু (b)-তে: "internet servers managed by a provider"।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Local hard drive আপনার নিজের যন্ত্রের ভেতরে, তাই এটি local storage।
   - (c) CD-ROM হাতে ধরা যায় এমন একটি optical disc। এতে internet বা provider লাগে না।
   - (d) কাগজে ছাপানো digital storage-ই নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | Data কীভাবে থাকে | AWS-এর উদাহরণ |
   |---|---|---|
   | Object storage | পুরো file একটি object হিসেবে, সঙ্গে তার তথ্য (metadata) | S3 |
   | Block storage | ছোট ছোট block-এ, server-এর disk-এর মতো | EBS |
   | File storage | folder-এর ভেতর file, অনেকে মিলে ব্যবহার | EFS |

   - সুবিধা: যেকোনো device থেকে খোলা যায়, সহজে share করা যায়, যতটুকু লাগে ততটুকুর দাম।
   - অসুবিধা: internet লাগে, আর data অন্যের কাছে থাকায় privacy নিয়ে সতর্ক থাকতে হয়।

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

   **সঠিক উত্তর: (a) A computing task is distributed to several computers in the network to attain high-speed computation।** একটি বড় কাজ network-এর অনেক computer-এ ভাগ করে দ্রুত শেষ করাই grid computing।

   **আগে বেসিকটা বুঝি**

   ধরুন 1200টি অঙ্ক করতে হবে। একজন করলে অনেক সময় লাগবে। তিন বন্ধুকে 400টি করে দিলে কাজ অনেক তাড়াতাড়ি শেষ হবে। বন্ধুরা আলাদা শহরে থাকলেও সমস্যা নেই, শুধু যোগাযোগ থাকলেই হলো।

   Grid computing-এ বন্ধুদের জায়গায় থাকে আলাদা আলাদা computer:

   - এগুলো নানা জায়গায় থাকতে পারে, আর একটির সঙ্গে আরেকটির hardware বা OS না-ও মিলতে পারে।
   - এদের মাঝখানে কাজ করে **middleware**, অর্থাৎ এমন software যা নানা ধরনের computer-কে একসঙ্গে কাজে লাগায়।

   ![1200টি হিসাবের একটি বড় কাজ middleware ভাগ করে Computer A, B ও C-কে 400টি করে দিচ্ছে](images/cloud-computing-grid-task-split-0005.svg)
   *দেখুন: কাজ একটি, কিন্তু করছে network-এ যুক্ত তিনটি আলাদা computer।*

   **এবার প্রশ্নটা সমাধান করি**

   Grid চেনার জন্য তিনটি চিহ্ন মিলিয়ে দেখি:

   - ধাপ ১: কাজটি ভাগ হচ্ছে কি? (a)-তে আছে "task is distributed"।
   - ধাপ ২: অনেকগুলো আলাদা computer আছে কি? আছে, "several computers in the network"।
   - ধাপ ৩: উদ্দেশ্য কি দ্রুত হিসাব? হ্যাঁ, "high-speed computation"। তাই উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) একটি program কয়েকটি processor-এ চলা মানে parallel execution। Network-এর আলাদা computer-এর কথা এখানে নেই। Object-oriented ভাষার সঙ্গেও grid-এর সম্পর্ক নেই।
   - (c) একটি processor-এ thread বদলে বদলে কাজ করা হলো multithreading।
   - (d) একই computer-এর ভেতরে কয়েকটি processor আর একটি shared memory থাকলে সেটি multiprocessor system।

   **পরীক্ষার জন্য মনে রাখুন**

   | মডেল | চেনার উপায় |
   |---|---|
   | Grid | নানা জায়গার, নানা ধরনের computer, ঢিলেঢালা যোগ |
   | Cluster | কাছাকাছি রাখা computer, শক্ত যোগ, মিলে যেন একটি system |
   | Cloud | internet দিয়ে চাওয়ামাত্র service, যতটুকু ব্যবহার ততটুকু দাম |

   - নামটি এসেছে **electric power grid** থেকে: plug লাগালেই যেমন বিদ্যুৎ, তেমনি computing power। এই তুলনা জনপ্রিয় করেন Ian Foster ও Carl Kesselman।
   - উদাহরণ: Worldwide LHC Computing Grid (CERN)। SETI@home সাধারণ মানুষের অলস PC কাজে লাগিয়েছিল।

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

   **সঠিক উত্তর: (b) Cloud Computing।** Virtualized resource-এর উপর চলা service, যা network দিয়ে পাওয়া যায়, সেটাই cloud computing।

   **আগে বেসিকটা বুঝি**

   প্রশ্নে দুটি কঠিন শব্দ আছে:

   - **Distributed network:** অনেক computer নানা জায়গায় আছে, কিন্তু network দিয়ে যুক্ত।
   - **Virtualized resource:** software দিয়ে বানানো resource। একটি বড় আসল server-কে software দিয়ে কয়েকটি ছোট "virtual" computer-এ ভাগ করা যায়। প্রতিটি ব্যবহারকারীর মনে হয় তাঁর নিজের আলাদা computer আছে।

   একটি বড় বাড়ি ভাগ করে অনেকগুলো flat বানানোর মতো। বাড়ি একটাই, কিন্তু প্রতিটি পরিবার নিজের flat-এ আলাদা থাকে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "services and applications" দেওয়ার কথা আছে। অর্থাৎ শুধু হিসাব করা নয়, user-কে service পৌঁছে দেওয়া।
   - ধাপ ২: সেগুলো চলে "distributed network"-এ। Distributed computing-ও এমন, তাই শুধু এটুকু দেখে ঠিক করা যায় না।
   - ধাপ ৩: আসল পার্থক্য গড়ে দেয় "**virtualized resources**"। Virtual machine, virtual storage দিয়ে service দেওয়া cloud-এর চেনা চিহ্ন। তাই উত্তর (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Distributed Computing: অনেক computer মিলে কাজ করে, এটি বড় ধারণা। Virtualization এর শর্ত নয়। সবচেয়ে বেশি ভুল হয় এখানেই।
   - (c) Soft Computing: fuzzy logic, neural network, genetic algorithm-এর মতো পদ্ধতি, যা অনিশ্চিত বা মোটামুটি তথ্য নিয়ে কাজ করে।
   - (d) Parallel Computing: একটি সমস্যা ভাগ করে অনেক processor-এ একই সময়ে চালানো।

   **পরীক্ষার জন্য মনে রাখুন**

   NIST (আমেরিকার মান নির্ধারণকারী সংস্থা) cloud-এর **5টি বৈশিষ্ট্য** দিয়েছে:

   - On-demand self-service: নিজেই চাওয়ামাত্র নেওয়া
   - Broad network access: network দিয়ে phone, laptop সব থেকে ব্যবহার
   - Resource pooling: এক ভাণ্ডার থেকে অনেক গ্রাহক
   - Rapid elasticity: দ্রুত বাড়ানো-কমানো
   - Measured service: ব্যবহার মাপা হয়

   - Service model 3টি: IaaS, PaaS, SaaS। Deployment model 4টি: public, private, community, hybrid।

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

   **সঠিক উত্তর: (c) Service-oriented architecture and event-driven architecture।** Cloud-এর কাজ ভাগ করা থাকে আলাদা service-এ, আর সেগুলো নানা ঘটনায় সাড়া দেয়।

   **আগে বেসিকটা বুঝি**

   **Architecture** মানে একটি system কোন কোন অংশ দিয়ে গড়া আর অংশগুলো কীভাবে যুক্ত, তার নকশা।

   - **Service-oriented architecture (SOA):** বড় system-কে ছোট ছোট স্বাধীন **service**-এ ভাগ করা। একটি service শুধু login দেখে, একটি payment, একটি storage। দরকার হলে এরা network দিয়ে একে অন্যকে ডাকে।
   - **Event-driven architecture (EDA):** কোনো **event** (ঘটনা) ঘটলে তার সাড়ায় কাজ হয়। যেমন file upload হলো, নতুন order এল।

   Restaurant-এর কথা ভাবুন। রাঁধুনি, waiter আর cashier-এর কাজ আলাদা, এটি SOA-র মতো। Order-এর ঘণ্টা বাজলে রাঁধুনি কাজ শুরু করেন, এটি EDA-র মতো।

   **এবার প্রশ্নটা সমাধান করি**

   Cloud-এ ছবি upload করার একটি উদাহরণ দেখি:

   - ধাপ ১: আপনি ছবি upload করলেন। ছবিটি রাখল storage service। আলাদা কাজের আলাদা service, অর্থাৎ **SOA**।
   - ধাপ ২: "ছবি এসেছে", এটি একটি event। এর সাড়ায় আরেকটি service নিজে থেকে ছবিটি ছোট করল। এটি **EDA**।
   - ধাপ ৩: দুটি নকশা একসঙ্গে কাজ করছে। প্রচলিত পাঠ্য (যেমন GeeksforGeeks) cloud computing architecture-কে এই SOA ও EDA-র সমন্বয় হিসেবেই বলে। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Grid computing: অনেক computer-এ কাজ ভাগ করার আলাদা একটি মডেল। এই সংজ্ঞায় নেই।
   - (b) Utility computing: বিদ্যুৎ বিলের মতো ব্যবহার অনুযায়ী দাম দেওয়ার ধারণা। এটি নকশার ধরন নয়।
   - (d) Virtualization: cloud-এর খুব দরকারি **প্রযুক্তি**, তবে এই সংজ্ঞার জোড়া SOA আর EDA।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Front end:** user-এর দিক, যেমন browser, mobile app, client device।
   - **Back end:** provider-এর দিক, যেমন application, service, runtime, storage, infrastructure, management, security।
   - এই দুই দিক যুক্ত হয় **internet** দিয়ে।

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

   **সঠিক উত্তর: (a) Virtualization।** আসল hardware-কে software দিয়ে ভাগ করে অনেকের মধ্যে বিলি করার প্রযুক্তি virtualization।

   **আগে বেসিকটা বুঝি**

   - **Resource:** CPU, RAM, disk, network, অর্থাৎ computer চালাতে যা লাগে।
   - **Pooling:** অনেক server-এর resource মিলিয়ে একটি বড় ভাণ্ডার (pool) বানানো।
   - **Sharing:** সেই ভাণ্ডার থেকে অনেক গ্রাহককে দেওয়া।

   সমস্যা হলো, একটি আসল server তো ইচ্ছেমতো কেটে ভাগ করা যায় না। এখানে কাজে আসে **hypervisor** নামের software। এটি একটি আসল server-এর resource ভাগ করে কয়েকটি **virtual machine (VM)** বানায়। প্রতিটি VM-এর নিজের operating system থাকে, আর এক VM অন্যটির data দেখতে পায় না।

   ![তিনটি physical server-এর resource মিলে hypervisor স্তরে একটি pool; সেখান থেকে চার গ্রাহকের চারটি VM](images/cloud-computing-virtualization-resource-pool-0008.svg)
   *নিচ থেকে উপরে দেখুন: আসল server, তার উপর pool, আর pool থেকে আলাদা গ্রাহকের VM।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের চাবি-শব্দ "sharing" ও "pooling"।
   - ধাপ ২: ছবির মতো hardware মিলিয়ে pool বানানো আর VM হিসেবে ভাগ করে দেওয়া সম্ভব হয় virtualization দিয়ে।
   - ধাপ ৩: একজন গ্রাহক VM ছেড়ে দিলে তার resource আবার pool-এ ফেরে, অন্য কেউ পায়। তাই উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Polymorphism: object-oriented programming-এর ধারণা। একই নামের method ভিন্ন object-এ ভিন্ন কাজ করতে পারে। Hardware ভাগাভাগির সঙ্গে সম্পর্ক নেই।
   - (c) Abstraction: ভেতরের জটিলতা লুকিয়ে শুধু দরকারি অংশ দেখানো। Cloud-এ এটিও আছে, কিন্তু ভাগাভাগির কাজটি করে virtualization।
   - (d) None of the above: (a) সঠিক, তাই এটি হতে পারে না।

   **পরীক্ষার জন্য মনে রাখুন**

   - Pooling / sharing → **virtualization**। ভেতরের খুঁটিনাটি লুকানো → **abstraction**।
   - NIST-এর ভাষায় এই বৈশিষ্ট্যের নাম **resource pooling**।
   - **Multi-tenancy** = অনেক গ্রাহক (tenant) একই hardware ব্যবহার করেন, কিন্তু একে অন্যের থেকে আলাদা থাকেন।
   - Hypervisor-এর আরেক নাম Virtual Machine Monitor (VMM)।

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

   **সঠিক উত্তর: (ঘ) An web portal hosted for Public Service Commission।** এটি একটি প্রতিষ্ঠানের নিজস্ব website। বাকি তিনটিতে কেউ না কেউ provider-এর তৈরি service ব্যবহার করছে।

   **আগে বেসিকটা বুঝি**

   **Cloud service** মানে একজন provider internet দিয়ে অনেক গ্রাহককে যে সুবিধা দেয়, আর গ্রাহক দরকারমতো তা ব্যবহার করে। এর তিনটি প্রধান ধরন:

   - **IaaS:** virtual server, storage, network ভাড়া। যেন খালি flat ভাড়া।
   - **PaaS:** app বানানো ও চালানোর তৈরি পরিবেশ।
   - **SaaS:** সরাসরি ব্যবহার করার মতো তৈরি software, যেমন Gmail।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে একটাই প্রশ্ন করি: এখানে কি কেউ provider-এর service নিচ্ছে?

   - ধাপ ১: (ক) VM অর্থাৎ virtual computer ভাড়া নেওয়া হচ্ছে। OpenStack হলো cloud বানানোর open-source software। এটি **IaaS**, তাই cloud service।
   - ধাপ ২: (খ) Mobile app আবহাওয়া ও map-এর তথ্য আনছে online service থেকে। এটিও cloud-এর service ব্যবহার।
   - ধাপ ৩: (গ) LMS (Learning Management System) হলো online-এ পড়ানোর software। Provider-এর তৈরি LMS ব্যবহার করা মানে **SaaS**। টাকা না লাগলেও এটি cloud service।
   - ধাপ ৪: (ঘ) এখানে শুধু একটি প্রতিষ্ঠানের জন্য একটি website রাখা (host করা) হয়েছে। প্রশ্নে cloud থেকে কোনো service নেওয়ার কথা নেই। তাই এটিই আলাদা।

   **একটু সতর্কতা:** প্রশ্নটি পুরোপুরি স্পষ্ট নয়। এমন portal cloud server-এও চলতে পারে, তখন তার hosting-টা cloud service হবে। তবে চারটির মধ্যে সবচেয়ে কম cloud service-এর মতো হলো (ঘ), আর দেওয়া উত্তরও সেটাই।

   **বাকি অপশনগুলো কেন ভুল**

   - (ক) VM ভাড়া হলো IaaS-এর সবচেয়ে চেনা উদাহরণ।
   - (খ) Weather ও map service internet থেকে পাওয়া তৈরি service।
   - (গ) "Free" শব্দটি দেখে ভুল করবেন না। বিনামূল্যের Gmail-ও SaaS।

   **পরীক্ষার জন্য মনে রাখুন**

   - VM, storage ভাড়া (AWS EC2, OpenStack) → IaaS
   - App বানানোর platform (Google App Engine) → PaaS
   - Browser-এ তৈরি software (Gmail, online LMS) → SaaS
   - Cloud service হওয়ার জন্য টাকা দেওয়া বাধ্যতামূলক নয়।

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

   **সঠিক উত্তর: (a) Computing as a service (CaaS)।** Cloud-এর স্বীকৃত তিনটি স্তর হলো IaaS, PaaS আর SaaS। এই তালিকায় "Computing as a service" নেই।

   **আগে বেসিকটা বুঝি**

   "**as a Service**" মানে জিনিসটি না কিনে internet দিয়ে service হিসেবে নেওয়া। কী নেওয়া হচ্ছে, তার উপর তিনটি স্তর (layer)। নিচ থেকে উপরে সাজালে:

   | স্তর | কী পাওয়া যায় | কে ব্যবহার করে | উদাহরণ |
   |---|---|---|---|
   | SaaS (উপরে) | তৈরি software | সাধারণ user | Gmail |
   | PaaS (মাঝে) | app বানানো ও চালানোর পরিবেশ | developer | Google App Engine |
   | IaaS (নিচে) | virtual server, storage, network | system admin | AWS EC2 |

   খাবারের সঙ্গে মেলান। IaaS হলো রান্নাঘর ভাড়া নেওয়া, চুলা-হাঁড়ি নিজে সাজাবেন। PaaS হলো সাজানো রান্নাঘর, শুধু রান্না করবেন। SaaS হলো restaurant, শুধু খাবেন।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** a layer" আছে, তাই যেটি তালিকার বাইরে সেটি খুঁজছি।
   - ধাপ ২: NIST-এর সংজ্ঞায় service model ঠিক তিনটি: SaaS, PaaS, IaaS। অপশনের b, c, d তিনটিই এখানে আছে।
   - ধাপ ৩: পড়ে রইল a) Computing as a service। তাই এটিই উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) IaaS সত্যিকারের স্তর, সবচেয়ে নিচেরটি।
   - (c) PaaS সত্যিকারের স্তর, মাঝেরটি।
   - (d) SaaS সত্যিকারের স্তর, সবচেয়ে উপরেরটি।

   **পরীক্ষার জন্য মনে রাখুন**

   - মনে রাখার সূত্র **SPI**: **S**aaS, **P**aaS, **I**aaS (উপর থেকে নিচে)।
   - যত উপরে যাবেন, আপনার নিয়ন্ত্রণ তত কমে, কাজও তত কমে।
   - CaaS নামটি এখন বেশি চলে **Containers as a Service** অর্থে। এটি প্রায়ই IaaS ও PaaS-এর মাঝামাঝি ধরা হয়, মূল তিন স্তরের একটি নয়।
   - অন্য নামও আছে: DBaaS (database), FaaS (function), DaaS (desktop)। এগুলোও মূল তিনটির বাইরে।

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

   **সঠিক উত্তর: (a) Full control of hardware।** পুরো নিয়ন্ত্রণ চাইলে নিজের data center বানানোই সেরা পথ। তাই এটি colocation বেছে নেওয়ার সাধারণ কারণ নয়।

   **আগে বেসিকটা বুঝি**

   - **Data center:** যে ভবনে অনেক server একসঙ্গে চলে, সঙ্গে থাকে বিদ্যুৎ, cooling (ঠান্ডা রাখার ব্যবস্থা) আর পাহারা।
   - **Colocation:** অন্য কোম্পানির data center-এ জায়গা ভাড়া নিয়ে নিজের server রাখা। ভবন, বিদ্যুৎ, cooling তাদের, server আপনার।
   - **Disaster recovery (DR):** আগুন, বন্যা বা বড় বিপদে মূল অফিস অচল হলেও অন্য জায়গা থেকে কাজ আবার চালু করার ব্যবস্থা।

   Market-এ দোকান ভাড়া নেওয়ার মতো: মালপত্র আপনার, কিন্তু market-এর দেয়াল, গেট, দারোয়ান মালিকের।

   **এবার প্রশ্নটা সমাধান করি**

   প্রশ্নে তুলনা হচ্ছে colocation আর নতুন data center বানানোর মধ্যে। খুঁজছি কোনটি colocation নেওয়ার কারণ **নয়**।

   - ধাপ ১: খরচ (d)। DR-এর জন্য আরেকটি data center বানাতে প্রচুর টাকা লাগে, ভাড়া নিলে কম। এটি কারণ।
   - ধাপ ২: নিরাপত্তা ও অবস্থান (b)। পাহারা দেওয়া তৈরি ভবন, মূল অফিস থেকে দূরে। এটিও কারণ।
   - ধাপ ৩: Cooling (c)। ভালো মানের climate control ভাড়ার সঙ্গেই মেলে। এটিও কারণ।
   - ধাপ ৪: Hardware-এর পুরো নিয়ন্ত্রণ (a)। নিজের data center বানালে এটি তো থাকেই, সঙ্গে ভবনের নিয়ন্ত্রণও। তাই এর জন্য কেউ colocation বেছে নেয় না।

   খেয়াল রাখুন, সাধারণ colocation-এ server-এর মালিক আপনিই থাকেন। তবে ভবনে ঢোকা ও যন্ত্রে হাত দেওয়া provider-এর নিয়ম মেনে চলে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Security and location: colocation বেছে নেওয়ার পরিচিত কারণ।
   - (c) Granular climate control: তাপমাত্রা সূক্ষ্মভাবে ঠিক রাখা। এই সুবিধা provider তৈরি করেই রাখে।
   - (d) Cost of building data centers: সবচেয়ে বড় কারণগুলোর একটি।

   **পরীক্ষার জন্য মনে রাখুন**

   | ব্যবস্থা | Server কার | ভবন কার |
   |---|---|---|
   | নিজের data center | আপনার | আপনার |
   | Colocation | আপনার | provider-এর |
   | Cloud | provider-এর | provider-এর |

   - **Hot site:** সব তৈরি, খুব দ্রুত চালু হয়, খরচ সবচেয়ে বেশি।
   - **Warm site:** যন্ত্র আছে, সবশেষ data বসিয়ে চালু করতে হয়।
   - **Cold site:** মূলত জায়গা ও বিদ্যুৎ, চালু হতে সবচেয়ে বেশি সময়, খরচ সবচেয়ে কম।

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

   **সঠিক উত্তর: (C) Key board।** Keyboard হলো লেখার যন্ত্র, cloud computing-এর কোনো ধারণা বা service নয়।

   **আগে বেসিকটা বুঝি**

   **Cloud computing** মানে internet দিয়ে দূরের server, storage বা software ব্যবহার করা। এর আশপাশের তিনটি নাম প্রশ্নে এসেছে:

   - **SaaS** (Software as a Service): তৈরি software, যেমন Gmail।
   - **PaaS** (Platform as a Service): app বানানো ও চালানোর তৈরি পরিবেশ।
   - **Fog computing:** cloud-এর কিছু কাজ device-এর কাছাকাছি নিয়ে আসা।

   Fog নামটা মনে রাখা সহজ। Cloud (মেঘ) থাকে অনেক উপরে, আর fog (কুয়াশা) মাটির কাছে। ধরুন একটি কারখানায় শত শত sensor আছে। সব data দূরের cloud-এ পাঠালে দেরি হয়। তাই কাছের একটি gateway বা router-এ প্রথম হিসাবটা সেরে শুধু দরকারি অংশ cloud-এ পাঠানো হয়। এটাই fog computing।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে আছে "সম্পৃক্ত **নয়**", তাই বাইরের জিনিসটি খুঁজছি।
   - ধাপ ২: PaaS ও SaaS cloud-এর service model, আর fog computing cloud-এরই বিস্তার।
   - ধাপ ৩: Keyboard একটি input device, যা দিয়ে computer-এ লেখা ঢোকানো হয়। তাই উত্তর C।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Fog Computing: নামটি অচেনা বলে অনেকে এটিকেই বাইরের ভাবেন, কিন্তু এটি cloud-এর সঙ্গে সরাসরি যুক্ত।
   - (B) PaaS: cloud-এর তিনটি মূল service model-এর একটি।
   - (D) SaaS: এটিও তিনটির একটি।

   **পরীক্ষার জন্য মনে রাখুন**

   | নাম | হিসাব কোথায় হয় |
   |---|---|
   | Cloud | দূরের বড় data center-এ |
   | Fog | device আর cloud-এর মাঝখানে, স্থানীয় network-এ |
   | Edge | device-এর গায়ে বা একদম পাশে |

   - "Fog computing" নামটি এসেছে **Cisco** থেকে।
   - Fog ও edge-এর উদ্দেশ্য একই, latency (দেরি) কমানো। অনেকে দুটিকে একই অর্থেও ব্যবহার করেন।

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

   **সঠিক উত্তর: (a) Stateless।** Internet-এর মতো cloud-কেও stateless ধরা হয়, অর্থাৎ server আগের request-এর কথা মনে রেখে পরেরটির উত্তর দেয় না।

   **আগে বেসিকটা বুঝি**

   **State** মানে আগে কী হয়েছে তার মনে রাখা তথ্য, যেমন আপনি কে বা একটু আগে কী চেয়েছিলেন।

   - **Stateful:** server আগের কথা মনে রাখে। যেমন পরিচিত চা-দোকানি, আপনাকে দেখেই বলেন "আগের মতো চিনি ছাড়া?"
   - **Stateless:** server কিছু মনে রাখে না। যেমন ticket counter, প্রতিবার সব তথ্য নতুন করে বলতে হয়।

   Web যে protocol-এ চলে, সেই **HTTP** stateless। প্রতিটি request-এ দরকারি সব তথ্য সঙ্গে পাঠাতে হয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Cloud-এ একই কাজের জন্য অনেক server থাকে। একটি request এক server-এ, পরেরটি আরেক server-এ যেতে পারে।
   - ধাপ ২: কোনো server যদি নিজের ভেতরে আপনার কথা মনে রাখত, তবে বারবার সেটির কাছেই যেতে হতো। Stateless হলে যেকোনো server উত্তর দিতে পারে, আর একটি নষ্ট হলেও অন্যটি কাজ চালায়।
   - ধাপ ৩: প্রশ্নের "unidirectional" বলতে একমুখী, স্বাধীন request বোঝানো হয়েছে, যা আগের কথোপকথনের উপর নির্ভর করে না। তাই উত্তর **stateless**।

   **একটু সতর্কতা:** লাইনটি এসেছে প্রচলিত MCQ সংকলন থেকে। "Unidirectional" কথাটি cloud-এর স্বীকৃত সংজ্ঞায় (যেমন NIST-এর) নেই। বাস্তবে cloud-এ database-এর মতো stateful service-ও চলে। পরীক্ষায় লাইনটি এলে উত্তর stateless।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Stateful: ঠিক উল্টো ধারণা, server-কে আগের সব মনে রাখতে হয়।
   - (c) Reliable: নির্ভরযোগ্য হওয়া একটি গুণ। "একমুখী" কথার সঙ্গে এর সম্পর্ক নেই।
   - (d) Windows: একটি operating system, system-এর ধরন নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - Stateless: HTTP, UDP, IP।
   - Stateful: TCP, FTP, Telnet।
   - HTTP কিছু মনে রাখে না, তাই website login মনে রাখতে **cookie** ও **session** ব্যবহার করে।
   - Stateless হলে scale করা (server বাড়ানো) সহজ।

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

   **সঠিক উত্তর: (c) Virtualization।** একটি আসল computer-কে অনেকের মধ্যে ভাগ করে দেওয়া যায় virtualization দিয়ে।

   **আগে বেসিকটা বুঝি**

   ধরুন একটি server-এ 64 GB RAM আছে, কিন্তু এক গ্রাহকের লাগে মাত্র 8 GB। পুরো server তাঁকে দিলে 56 GB পড়ে থাকবে। তাই server-টি ভাগ করা দরকার।

   এই ভাগ করে **hypervisor** নামের software। এটি একটি আসল server-এর ভেতর কয়েকটি **virtual machine (VM)** বানায়। VM মানে software দিয়ে বানানো computer, যার নিজের operating system আছে। এই পুরো কৌশলের নাম **virtualization**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: **Sharing** দেখি। উপরের server-এ 8 GB করে VM বানালে হিসাবে 64 ÷ 8 = 8টি VM হয়। (বাস্তবে hypervisor নিজেও কিছু RAM নেয়, তাই একটু কম হবে।) অর্থাৎ এক server অনেকে ভাগ করে নিলেন।
   - ধাপ ২: **Pooling** দেখি। Provider এভাবে হাজার হাজার server-এর resource এক ভাণ্ডারে ধরে। কার VM কোন server-এ চলছে, গ্রাহককে তা ভাবতে হয় না।
   - ধাপ ৩: দুটি কাজই সম্ভব হলো virtualization-এ। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Polymorphism: programming-এর ধারণা, একই নামের কাজ ভিন্ন object-এ ভিন্নভাবে হওয়া।
   - (b) Abstraction: ভেতরের খুঁটিনাটি লুকিয়ে রাখা। Cloud-এ user জানেন না data কোন server-এ, এটি abstraction। কিন্তু ভাগাভাগি বোঝায় না।
   - (d) Digitizing: কাগজ, শব্দ বা ছবির মতো analog তথ্যকে digital রূপ দেওয়া, যেমন কাগজ scan করা।

   **পরীক্ষার জন্য মনে রাখুন**

   - Cloud-এর দুটি মূল ধারণা প্রায়ই একসঙ্গে আসে: **abstraction** (লুকানো) আর **virtualization** (pool ও share করা)।
   - একই hardware-এ অনেক গ্রাহক থাকার নাম **multi-tenancy**।
   - Type 1 hypervisor: VMware ESXi, Hyper-V, Xen। Type 2: VirtualBox, VMware Workstation।
   - Container (যেমন Docker) VM-এর চেয়ে হালকা, কারণ host OS-এর kernel ভাগ করে নেয়।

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

   **সঠিক উত্তর: (C) Database files।** Google Docs মোবাইলে লেখা আর হিসাবের file দেখাতে পারে, database file নয়।

   **আগে বেসিকটা বুঝি**

   Google Docs হলো internet-এ চলা office software। Computer-এ কিছু install না করেও browser বা mobile app দিয়ে file খোলা যায়। প্রশ্নের তিন ধরনের file আলাদা করে চিনে নিই:

   - **Word processor file:** চিঠি, আবেদন, report-এর মতো লেখা। যেমন `.docx`।
   - **Spreadsheet:** row ও column-এ সাজানো হিসাবের ছক। যেমন `.xlsx`।
   - **Database file:** অনেকগুলো table, তাদের মধ্যের সম্পর্ক ও query একসঙ্গে রাখা file। যেমন Microsoft Access-এর `.accdb`। এটি খুলতে আলাদা database software লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে "**not** supported" আছে, তাই যেটি দেখা যায় না সেটি খুঁজছি।
   - ধাপ ২: লেখার file খোলে Google Docs-এ, হিসাবের file খোলে Google Sheets-এ। দুটিরই mobile app আছে।
   - ধাপ ৩: Google-এর এই office app-গুলোর মধ্যে database file খোলার কোনো app নেই। Google Drive যেসব file দেখাতে পারে তার তালিকাতেও Access database-এর নাম নেই। তাই উত্তর C।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Spreadsheets: মোবাইলে দেখা যায়, Google Sheets দিয়ে।
   - (B) Word processor files: মোবাইলে দেখা যায়, Google Docs দিয়ে।
   - (D) All of these: A আর B supported, তাই "সবগুলোই unsupported" বলা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Google | Microsoft-এর একই কাজের software |
   |---|---|
   | Docs | Word |
   | Sheets | Excel |
   | Slides | PowerPoint |
   | Drive | OneDrive |

   - Google Docs হলো **SaaS**-এর উদাহরণ: তৈরি software, install ছাড়াই ব্যবহার।
   - Database-এর জন্য office app নয়, DBMS লাগে, যেমন MySQL, Oracle, Microsoft Access।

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

   **সঠিক উত্তর: (D) All of these।** iAWSManager ছিল iPhone থেকে Amazon-এর নানা cloud service সামলানোর app, আর EC2, ELB, SQS তিনটিই Amazon-এর service।

   **আগে বেসিকটা বুঝি**

   **AWS** (Amazon Web Services) হলো Amazon-এর cloud। এখানে server, storage, database ইত্যাদি ভাড়া পাওয়া যায়। App-টির নামও ভেঙে পড়া যায়: **i** (iPhone) + **AWS** + **Manager**।

   প্রশ্নের তিনটি service:

   - **EC2** (Elastic Compute Cloud): ভাড়ার virtual server।
   - **ELB** (Elastic Load Balancing): অনেক server-এর মধ্যে user-এর চাপ ভাগ করে দেয়।
   - **SQS** (Simple Queue Service): message-এর লাইন। এক program message জমা রাখে, আরেকটি পরে সময়মতো তুলে নেয়।

   **এবার প্রশ্নটা সমাধান করি**

   একটি online দোকানের কথা ভাবুন, তাহলে তিনটির কাজ এক ছবিতে ধরা পড়বে:

   - ধাপ ১: অনেক ক্রেতা একসঙ্গে ঢুকলেন। **ELB** তাঁদের কয়েকটি server-এ ভাগ করে দিল।
   - ধাপ ২: সেই server-গুলোই **EC2**। এরা page দেখায়, order নেয়।
   - ধাপ ৩: Order-গুলো **SQS**-এর লাইনে জমা হলো, পরে একে একে প্রক্রিয়া হবে।
   - ধাপ ৪: তিনটিই AWS-এর service, আর app-টি AWS সামলানোর জন্যই। তাই উত্তর "All of these"।

   **একটু সতর্কতা:** app-টি পুরনো। এর সম্পর্কে অল্প যেটুকু তথ্য মেলে, তাতে EC2, S3, RDS সহ আরও অনেক Amazon service সামলানোর কথা আছে। ELB ও SQS-এর নাম আলাদা করে যাচাই করা যায়নি, তাই এখানে পরীক্ষার দেওয়া উত্তরটিই ধরা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) EC2, (B) ELB, (C) SQS: প্রতিটিই ঠিক, কিন্তু একা কোনোটি পুরো উত্তর নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | AWS service | কাজ |
   |---|---|
   | EC2 | virtual server |
   | S3 | object storage (file রাখা) |
   | EBS | EC2-র disk |
   | RDS | managed relational database |
   | Lambda | server না সামলে code চালানো |
   | CloudFront | CDN |
   | Route 53 | DNS |

   - এখন Amazon-এর নিজের **AWS Console** mobile app আছে।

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

   **সঠিক উত্তর: (C) rental।** ছোট প্রতিষ্ঠান cloud-এ server কেনে না, ভাড়া নেয়। যতটুকু ব্যবহার, ততটুকু টাকা।

   **আগে বেসিকটা বুঝি**

   একটি ছোট দোকান তার website চালাতে চায়। পথ দুটি:

   - **নিজে কেনা:** server, AC, বিদ্যুতের backup, দেখাশোনার লোক। শুরুতেই অনেক টাকা। এমন এককালীন বড় খরচকে বলে **CapEx** (capital expenditure)।
   - **Cloud নেওয়া:** provider-এর server ব্যবহার করে মাসে মাসে বিল দেওয়া। এমন নিয়মিত চলতি খরচকে বলে **OpEx** (operating expenditure)।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ছোট প্রতিষ্ঠানের হাতে শুরুতে টাকা কম থাকে, তাই কেনার পথটি কঠিন।
   - ধাপ ২: Cloud-এ মালিক থাকে provider, গ্রাহক ব্যবহার করে দাম দেয়। বাসা না কিনে ভাড়া থাকার মতো।
   - ধাপ ৩: মালিক না হয়ে টাকা দিয়ে ব্যবহার করার নামই ভাড়া, **rental**।

   **উদাহরণ (সংখ্যাগুলো শুধু বোঝার জন্য ধরা):** server কিনতে লাগে 3,00,000 টাকা, আর cloud-এর ভাড়া মাসে 5,000 টাকা। প্রথম বছরে cloud-এ খরচ 5,000 × 12 = 60,000 টাকা। ব্যবসা না চললে ভাড়া বন্ধ করলেই হলো, কেনা server পড়ে থাকবে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) poor: ছোট প্রতিষ্ঠানের জন্য cloud খারাপ নয়, বরং শুরু করার সহজ উপায়।
   - (B) rigid: মানে অনমনীয়। Cloud ঠিক উল্টো, দরকারমতো বাড়ানো-কমানো যায়।
   - (D) expensive: শুরুর খরচ কম, এটাই ছোট প্রতিষ্ঠানের বড় আকর্ষণ। তবে ব্যবহার খুব বাড়লে বিলও বাড়ে।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Pay-as-you-go** = যতটুকু ব্যবহার ততটুকু দাম, বিদ্যুৎ বিলের মতো। একে **utility computing**-ও বলে।
   - Cloud **CapEx কমায়**, তার জায়গায় আসে **OpEx**।
   - ছোট প্রতিষ্ঠানের লাভ: hardware কিনতে হয় না, দেখাশোনা provider করে, যেকোনো জায়গা থেকে কাজ করা যায়।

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

   **সঠিক উত্তর: (B) Security।** Cloud-এ data থাকে অন্যের server-এ, internet-এর ওপারে। তাই সবচেয়ে বড় ভয় নিরাপত্তা নিয়ে।

   **আগে বেসিকটা বুঝি**

   - **Provisioning:** user-এর জন্য server, storage বা software তৈরি করে ব্যবহারের উপযোগী করে দেওয়া।
   - **Cloud-based provisioning:** এই কাজটি নিজের অফিসে না করে cloud provider-এর কাছ থেকে নেওয়া।
   - **Threat:** এমন কিছু যা ক্ষতি করতে পারে।

   নিজের ঘরের আলমারিতে গয়না রাখলে চাবি শুধু আপনার কাছে। অন্যের গুদামে রাখলে আপনাকে ভাবতে হয়: তালা ঠিক আছে তো? কে কে ঢুকতে পারে? Cloud-এ data রাখলেও একই চিন্তা।

   **এবার প্রশ্নটা সমাধান করি**

   প্রতিটি অপশনে জিজ্ঞেস করি: এটি কি বড় ক্ষতির কারণ?

   - ধাপ ১: Cost? Cloud-এ শুরুর খরচ কমে। এটি সাধারণত সুবিধা।
   - ধাপ ২: Security? Password চুরি হলে বা setting ভুল হলে গ্রাহকের data ফাঁস হতে পারে। এটি বড় ক্ষতি।
   - ধাপ ৩: Visualization? এটি data-কে chart বা ছবিতে দেখানো, ক্ষতির কিছু নেই।
   - ধাপ ৪: সত্যিকারের threat একটিই, **security**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Cost: হিসাবের বিষয়, main threat নয়।
   - (C) Visualization: সম্ভবত ছাপার ভুল, একই প্রশ্ন অন্য পরীক্ষায় এসেছে "Virtualization" দিয়ে। Virtualization-ও cloud চালানোর প্রযুক্তি, main threat নয়।
   - (D) All of above: A আর C threat নয়, তাই এটিও বাদ।

   **পরীক্ষার জন্য মনে রাখুন**

   - **Shared responsibility model:** cloud-এর ভবন, hardware-এর নিরাপত্তা provider-এর দায়িত্ব। আপনার data, password ও user permission-এর নিরাপত্তা আপনার দায়িত্ব।
   - রক্ষার উপায়: **encryption** (data-কে সংকেতে বদলে রাখা), **MFA** (password-এর সঙ্গে আরেকটি প্রমাণ), **IAM** (কে কী করতে পারবে তা ঠিক করা)।
   - "Cloud-এর main threat / concern" এলে উত্তর প্রায় সব সময় security।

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

   **সঠিক উত্তর: (B) Security।** অন্যের সামলানো, অনেকের সঙ্গে ভাগ করা server-এ data রাখলে সবচেয়ে বড় ঝুঁকি data-র নিরাপত্তা।

   **আগে বেসিকটা বুঝি**

   **Cloud-based provisioning** মানে দরকারের server, storage বা software cloud থেকে নিয়ে ব্যবহার শুরু করা। কয়েকটি click-এই নতুন server চালু হয়। এই সুবিধার সঙ্গে তিনটি নতুন অবস্থা তৈরি হয়:

   - Data থাকে **অন্য প্রতিষ্ঠানের** হাতে।
   - একই hardware-এ **অন্য গ্রাহকও** থাকেন (multi-tenancy)।
   - সব নিয়ন্ত্রণ চলে **internet দিয়ে**, তাই আক্রমণকারীও দূর থেকে চেষ্টা করতে পারে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: উপরের তিনটি অবস্থা থেকে কী বিপদ আসে দেখি। Data ফাঁস, account দখল, ভুল setting-এ গোপন file সবার জন্য খুলে যাওয়া।
   - ধাপ ২: সবগুলোর সাধারণ নাম নিরাপত্তার ঝুঁকি, অর্থাৎ **security**।
   - ধাপ ৩: অন্য অপশনগুলোর কোনোটি এভাবে সরাসরি ক্ষতি করে না। তাই উত্তর B।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Cost: hardware কিনতে হয় না বলে cloud সাধারণত শুরুর খরচ কমায়। এটি cloud নেওয়ার কারণ।
   - (C) Virtualization: একটি আসল server-কে কয়েকটি virtual computer-এ ভাগ করার প্রযুক্তি। Cloud এর উপরেই দাঁড়িয়ে। এর নিজের কিছু ঝুঁকি থাকলেও সেটি security-রই অংশ।
   - (D) All of the above: A আর C threat নয়, তাই হবে না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Cloud-এর ঝুঁকি | সহজ মানে |
   |---|---|
   | Data breach | গোপন data অন্যের হাতে যাওয়া |
   | Data loss | data মুছে বা নষ্ট হয়ে যাওয়া |
   | Account hijacking | চুরি করা password দিয়ে account দখল |
   | Insecure API | cloud চালানোর দুর্বল interface দিয়ে ঢুকে পড়া |
   | Misconfiguration | ভুল setting-এ দরজা খোলা থেকে যাওয়া |
   | Insider threat | ভেতরের লোকের অপব্যবহার |
   | DoS / DDoS | ভুয়া request-এর ভিড়ে service অচল করা |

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

   **সঠিক উত্তর: (D) Puppet।** অনেক server-এর setting একই রকম রাখার কাজ নিজে থেকে করে Puppet।

   **আগে বেসিকটা বুঝি**

   ধরুন একটি bank-এ 200টি server। প্রতিটিতে একই software, একই setting আর একই user থাকতে হবে। হাতে হাতে করলে সময় লাগবে, ভুলও হবে।

   **Configuration** মানে server-এর এই সাজ: কোন software থাকবে, কোন service চলবে, কোন file-এ কী লেখা থাকবে। সব server-এ এই সাজ ঠিক রাখার কাজটিই **configuration management**।

   **এবার প্রশ্নটা সমাধান করি**

   Puppet কীভাবে কাজ করে দেখি:

   - ধাপ ১: আপনি একটি file-এ লিখলেন শেষ অবস্থাটা **কী** হবে। যেমন:

   ```
   package { 'nginx':
     ensure => installed,
   }
   ```

   এর মানে "nginx নামের software-টি install করা থাকতে হবে"।

   - ধাপ ২: প্রতিটি server-এ **agent** নামের ছোট program থাকে। এটি মূল Puppet server থেকে নির্দেশ এনে মিলিয়ে দেখে।
   - ধাপ ৩: nginx না থাকলে install করে, থাকলে কিছুই করে না।

   200টি server-এ একই সাজ রাখার এই কাজই configuration management। তাই উত্তর D।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Nagios: **monitoring** tool। Server চালু আছে কি না দেখে, সমস্যা হলে সতর্ক করে। Server সাজায় না।
   - (B) Jenkins: **CI/CD** tool। Code বদলালে নিজে থেকে build, test ও deploy করে।
   - (C) Docker: **container** platform। App আর তার দরকারি সব কিছু একটি package-এ ভরে চালায়।

   **পরীক্ষার জন্য মনে রাখুন**

   | কাজ | Tool |
   |---|---|
   | Configuration management | Puppet, Chef, Ansible, SaltStack |
   | Infrastructure তৈরি | Terraform, AWS CloudFormation |
   | CI/CD | Jenkins, GitLab CI, GitHub Actions |
   | Container | Docker, Podman |
   | Container orchestration | Kubernetes, Docker Swarm |
   | Monitoring | Nagios, Prometheus, Zabbix |

   - Puppet তৈরি করেন Luke Kanies, 2005 সালে। এটি Ruby-তে লেখা।
   - Puppet **declarative**: "কী চাই" লেখা হয়, "কীভাবে করবে" নয়।
   - Ansible **agentless**: server-এ আলাদা agent লাগে না, SSH দিয়ে কাজ করে।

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

   **সঠিক উত্তর: (D) Scalability।** ব্যবহারকারী বাড়লেও resource বাড়িয়ে ভালোভাবে কাজ চালিয়ে যাওয়ার ক্ষমতাই scalability।

   **আগে বেসিকটা বুঝি**

   - **Client:** যে user বা device server-এর কাছে service চায়।
   - **Load:** server-এর উপর কাজের চাপ। Client বাড়লে load বাড়ে।

   একটি খাবারের দোকানে ঈদের দিন দশ গুণ ভিড় হলো। মালিক বড় চুলা আনতে পারেন, অথবা আরও কয়েকটি চুলা বসাতে পারেন। দুভাবেই বেশি লোককে খাওয়ানো যায়। Server-এর বেলাতেও পথ এই দুটিই:

   ![বামে 8 GB-এর একটি server বড় হয়ে 64 GB হয়েছে (vertical); ডানে load balancer-এর নিচে 8 GB-এর তিনটি server (horizontal)](images/cloud-computing-scale-up-vs-out-0021.svg)
   *বামে একটি machine বড় হলো, ডানে machine-এর সংখ্যা বাড়ল।*

   **Load balancer** হলো এমন ব্যবস্থা যা আসা request-গুলো কয়েকটি server-এর মধ্যে ভাগ করে দেয়।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের চাবি-কথা "increasing number of clients", অর্থাৎ চাপ **বাড়ছে**।
   - ধাপ ২: "Ability to handle" মানে সেই বাড়তি চাপ সামলাতে পারা।
   - ধাপ ৩: বাড়তি চাপ সামলানোর ক্ষমতার নাম **scalability**। এখানে কোনো যন্ত্র নষ্ট হওয়ার কথা নেই, তাই অন্য অপশনগুলো মেলে না।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Fault tolerance: কোনো অংশ নষ্ট হলেও কাজ চলতে থাকা।
   - (B) Availability: মোট সময়ের কতটা অংশ system চালু ও ব্যবহারযোগ্য।
   - (C) Reliability: নির্দিষ্ট সময় ধরে ভুল বা বিকল না হয়ে ঠিকমতো কাজ করা।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Vertical (scale up) | Horizontal (scale out) |
   |---|---|---|
   | কী করা হয় | একই machine-এ CPU, RAM বাড়ানো | নতুন machine যোগ |
   | সীমা | hardware-এর সর্বোচ্চ মাপ | অনেক দূর বাড়ানো যায় |
   | একটি machine নষ্ট হলে | পুরো service বন্ধ | বাকিগুলো কাজ চালায় |

   - **Elasticity:** চাপ অনুযায়ী resource **নিজে থেকে** বাড়া ও কমা।
   - Availability = MTBF ÷ (MTBF + MTTR)। MTBF হলো দুবার নষ্ট হওয়ার মাঝের গড় সময়, MTTR হলো সারাতে লাগা গড় সময়।
   - "Client / user বাড়ে" → scalability। "অংশ নষ্ট হলেও চলে" → fault tolerance।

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

   **সঠিক উত্তর: (C) On-demand resources।** যখন দরকার, যতটুকু দরকার, ততটুকু computing সুবিধা internet দিয়ে দেয় cloud।

   **আগে বেসিকটা বুঝি**

   - **Resource:** computer-এর কাজে যা লাগে: server, storage, network, software।
   - **On-demand:** চাওয়ামাত্র পাওয়া, আর কাজ শেষে ছেড়ে দেওয়া।

   বাসার বিদ্যুতের কথা ভাবুন। আপনি generator কেনেন না। Switch চাপলে বিদ্যুৎ আসে, বন্ধ করলে থামে, মাস শেষে ব্যবহারের বিল আসে। Cloud-ও তাই, শুধু বিদ্যুতের জায়গায় computing।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Cloud থেকে কী কী নেওয়া যায় দেখি। Virtual server (IaaS), app বানানোর platform (PaaS), তৈরি software (SaaS)।
   - ধাপ ২: অর্থাৎ শুধু hardware-ও নয়, শুধু software-ও নয়। এতে A আর B বাদ।
   - ধাপ ৩: সবগুলোর জন্য খাটে এমন কথা একটিই: চাওয়ামাত্র resource। NIST-এর সংজ্ঞাতেও cloud-কে বলা হয়েছে "**on-demand** network access to a shared pool of configurable computing resources"। তাই উত্তর C।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Hardware only: এটি cloud-এর একটি অংশমাত্র (IaaS)। "Only" শব্দটাই একে ভুল করে।
   - (B) Software only: এটিও একটি অংশ (SaaS)। এখানেও সমস্যা "only"।
   - (D) Offline services: cloud চলে network দিয়ে, তাই offline কথাটি উল্টো।

   **পরীক্ষার জন্য মনে রাখুন**

   | NIST-এর 5 বৈশিষ্ট্য | সহজ মানে |
   |---|---|
   | On-demand self-service | কাউকে না বলে নিজেই নেওয়া যায় |
   | Broad network access | phone, laptop সব থেকে network দিয়ে ব্যবহার |
   | Resource pooling | এক ভাণ্ডার থেকে অনেক গ্রাহক |
   | Rapid elasticity | দ্রুত বাড়ে, দ্রুত কমে |
   | Measured service | ব্যবহার মাপা হয়, সেই অনুযায়ী বিল |

   - Service model: IaaS, PaaS, SaaS। Deployment model: public, private, community, hybrid।
   - "Only" থাকা অপশন দেখলে একটু সতর্ক হোন, বেশিরভাগ সময় সেটি ভুল হয়।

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

   **সঠিক উত্তর: (C) Microsoft 365।** এখানে Word, Excel, Outlook তৈরি অবস্থায় পাওয়া যায়, sign in করে সরাসরি ব্যবহার করা যায়।

   **আগে বেসিকটা বুঝি**

   **SaaS** (Software as a Service) মানে তৈরি software internet দিয়ে ব্যবহার করা। Server কোথায়, update কে দেয়, এসব নিয়ে ভাবতে হয় না, সব provider করে।

   এর পাশে **IaaS** (Infrastructure as a Service) রাখুন। সেখানে পাওয়া যায় শুধু একটি virtual computer। Software নিজেকেই বসাতে হয়।

   পার্থক্যটা ধরার সহজ প্রশ্ন: **"Login করেই কি আসল কাজটা শুরু করা যায়?"** হ্যাঁ হলে SaaS।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Amazon EC2-তে login করলে পাবেন একটি খালি server। চিঠি লেখা যাবে না, আগে software বসাতে হবে। SaaS নয়।
   - ধাপ ২: Azure Virtual Machines-ও একই জিনিস, শুধু কোম্পানি Microsoft। SaaS নয়।
   - ধাপ ৩: Microsoft 365-এ login করেই Word-এ চিঠি লেখা যায়। এটিই **SaaS**।
   - ধাপ ৪: Physical server hosting-এ আসল একটি server ভাড়া পাওয়া যায়, তৈরি software নয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Amazon EC2: ভাড়ার virtual server, তাই IaaS।
   - (B) Azure Virtual Machines: এটিও IaaS। "Microsoft-এর জিনিস মানেই SaaS" ভাবলে ভুল হবে।
   - (D) Physical server hosting: গোটা একটি আসল machine ভাড়া। এটি hosting service, SaaS নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Model | উদাহরণ |
   |---|---|
   | IaaS | Amazon EC2, Azure Virtual Machines, Google Compute Engine |
   | PaaS | Google App Engine, Heroku, Azure App Service |
   | SaaS | Microsoft 365, Gmail, Salesforce, Zoom, Dropbox |

   - নামে "Virtual Machine" বা "Compute" থাকলে সাধারণত IaaS।
   - SaaS-এ software update ও server-এর দেখাশোনা provider করে। নিজের data আর password সামলানো তবু আপনার দায়িত্ব।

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

   **সঠিক উত্তর: (c) IaaS।** Provider দেয় virtual server, storage আর network। OS ও application সামলান আপনি নিজে।

   **আগে বেসিকটা বুঝি**

   প্রশ্নের লাইনটি ছাপায় এলোমেলো হয়ে গেছে। ঠিকভাবে পড়লে দাঁড়ায়: "Virtual machine, storage ও network ভাড়া নেওয়া, আর OS ও application নিজে সামলানো, এটি কোন model?"

   - **Virtual machine:** software দিয়ে বানানো computer, দূরের server-এর ভেতরে চলে।
   - **OS** (operating system): computer চালানোর মূল software, যেমন Windows, Linux।

   একটি app চালাতে কয়েকটি স্তর লাগে। Cloud model-গুলোর পার্থক্য শুধু একটাই: কোন স্তর পর্যন্ত provider সামলায়।

   ![IaaS, PaaS ও SaaS-এ সাতটি স্তর; IaaS-এ উপরের চারটি (data, application, runtime, OS) গ্রাহকের, PaaS-এ উপরের দুটি, SaaS-এ শুধু data](images/cloud-computing-who-manages-layers-0024.svg)
   *নীল ঘরগুলো আপনার দায়িত্ব। "Operating system" সারিটি দেখুন, শুধু IaaS-এ নীল।*

   (**Runtime** হলো program চালানোর পরিবেশ, যেমন Java বা Python-এর।)

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ভাড়া নেওয়া হচ্ছে VM, storage, network। এগুলো infrastructure, অর্থাৎ মূল কাঠামো।
   - ধাপ ২: প্রশ্নে আছে "managing the **OS** and applications yourself"।
   - ধাপ ৩: ছবিতে দেখুন, গ্রাহক OS সামলান শুধু **IaaS**-এ। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SaaS: application-ও provider সামলায়, আপনি শুধু ব্যবহার করেন। যেমন Gmail।
   - (b) PaaS: OS ও runtime provider-এর, আপনি দেন নিজের app আর data। যেমন Google App Engine।
   - (d) DBaaS: তৈরি database service, যেমন Amazon RDS। OS provider-ই দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   - "OS নিজে সামলাই" → **IaaS**। "শুধু code দিই" → **PaaS**। "শুধু ব্যবহার করি" → **SaaS**।
   - নিয়ন্ত্রণ ও দায়িত্ব বেশি থেকে কম: IaaS > PaaS > SaaS।
   - IaaS-এর উদাহরণ: AWS EC2, Azure Virtual Machines, Google Compute Engine।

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

   **সঠিক উত্তর: (c) laaS।** অর্থাৎ IaaS। Virtual machine, storage ও network হলো infrastructure, আর তা service হিসেবে দেয় Infrastructure as a Service।

   **আগে বেসিকটা বুঝি**

   আগে ছাপার ভুল দুটি দেখে নিন। অপশন (c)-তে বড় হাতের **I**-এর জায়গায় ছোট হাতের **l** ছাপা হয়েছে, আসলে হবে **IaaS**। অপশন (d) "DanS" সম্ভবত **DBaaS** (Database as a Service)।

   **Infrastructure** মানে মূল কাঠামো। একটি শহরে রাস্তা, বিদ্যুৎ, পানির লাইন হলো infrastructure, এর উপর ঘরবাড়ি ওঠে। Computing-এ সেই কাঠামো তিনটি:

   - **Virtual machine:** হিসাব করার computer
   - **Storage:** data রাখার জায়গা
   - **Networking:** এগুলোকে যুক্ত রাখার ব্যবস্থা

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে ঠিক এই তিনটিই আছে: virtual machines, storage, networking।
   - ধাপ ২: "On demand" মানে চাওয়ামাত্র। কয়েক মিনিটে server চালু হবে, কাজ শেষে ছেড়ে দেবেন।
   - ধাপ ৩: মূল কাঠামো চাওয়ামাত্র service হিসেবে পাওয়াই **Infrastructure as a Service**। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SaaS: দেয় তৈরি software, যেমন email। VM হাতে পান না।
   - (b) PaaS: দেয় app বানানোর platform। নিচে VM থাকে, কিন্তু সেটি সামলায় provider।
   - (d) DanS (DBaaS ধরলে): দেয় শুধু তৈরি database, পুরো VM, storage, network নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - VM + storage + network একসঙ্গে দেখলেই **IaaS**।
   - উদাহরণ: AWS EC2, Azure Virtual Machines, Google Compute Engine, DigitalOcean।
   - নিজের IaaS cloud বানানোর open-source software: **OpenStack**।
   - IaaS বেশি ব্যবহার করেন system administrator, PaaS developer, SaaS সাধারণ user।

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

   **সঠিক উত্তর: (c) Infrastructure as a Service (IaaS)।** Virtual machine, storage আর network মিলেই computing-এর মূল কাঠামো, আর সেটি ভাড়া দেয় IaaS।

   **আগে বেসিকটা বুঝি**

   চারটি অপশনেরই শেষে "as a Service" আছে। তাই শুধু **প্রথম শব্দটি** দেখলেই বোঝা যায় কী পাওয়া যাবে:

   - **Software** as a Service: তৈরি software
   - **Platform** as a Service: app বানানো ও চালানোর পরিবেশ
   - **Infrastructure** as a Service: computer-এর মূল কাঠামো, অর্থাৎ server, disk, network
   - **Database** as a Service: তৈরি database

   IaaS অনেকটা খালি flat ভাড়া নেওয়ার মতো। ঘর, বিদ্যুৎ, পানি মালিক দেন। আসবাব কিনে সাজান আপনি।

   **এবার প্রশ্নটা সমাধান করি**

   একটি কোম্পানি IaaS নিলে কী হয় দেখি:

   - ধাপ ১: তারা 4টি CPU ও 16 GB RAM-এর একটি virtual machine (software দিয়ে বানানো computer) চাইল। Provider চালু করে দিল।
   - ধাপ ২: 100 GB storage আর একটি network যোগ করল।
   - ধাপ ৩: এখন নিজেরা Linux চালিয়ে তার উপর website-এর software বসাল।

   ধাপ ১ ও ২-এ যা পাওয়া গেল, প্রশ্নে ঠিক সেই তিনটিই আছে। তাই উত্তর (c)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) SaaS: Gmail বা Microsoft 365-এর মতো সরাসরি ব্যবহারের software।
   - (b) PaaS: Google App Engine-এর মতো, আপনি code দেন, server provider সামলায়।
   - (d) DBaaS: Amazon RDS বা Azure SQL Database-এর মতো। Database পাবেন, কিন্তু ইচ্ছেমতো চালানোর VM নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | প্রশ্নে যা থাকবে | উত্তর |
   |---|---|
   | VM, storage, network | IaaS |
   | App develop ও deploy করার পরিবেশ | PaaS |
   | Browser-এ তৈরি software | SaaS |
   | Managed database | DBaaS |

   - NIST-এর মূল service model তিনটি: IaaS, PaaS, SaaS। DBaaS সেই তালিকার বাইরের একটি বিশেষ নাম।

   </blockquote>
   </details>

5. **Machine learning is a feature of cloud computing. True or False?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 911]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: True।** Cloud provider-রা machine learning-এর সব ব্যবস্থা service হিসেবে দেয়, তাই কথাটি সত্য ধরা হয়।

   **আগে বেসিকটা বুঝি**

   - **Machine learning (ML):** computer-কে নিয়ম লিখে না দিয়ে উদাহরণ থেকে শেখানো। যেমন হাজার হাজার spam email দেখিয়ে spam চিনতে শেখানো।
   - **Model:** শেখা শেষে যা তৈরি হয়, যেটি নতুন email দেখে বলে দেয় spam কি না।
   - **Training:** এই শেখানোর কাজ। এতে প্রচুর data আর শক্তিশালী computer লাগে।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ML-এর জন্য লাগে বড় storage আর GPU (একসঙ্গে অনেক হিসাব করার chip)। এগুলো কিনতে অনেক খরচ।
   - ধাপ ২: Cloud-এ দুটিই ভাড়া পাওয়া যায়। Training চলার সময়টুকুর দাম দিলেই হয়।
   - ধাপ ৩: Provider শুধু computer নয়, ML-এর তৈরি tool-ও দেয়: data সাজানো, training, পরীক্ষা, model চালু করা। এই service-এর নাম **MLaaS** (Machine Learning as a Service)।

   তাই cloud-এ ML একটি সুবিধা বা feature হিসেবে পাওয়া যায়, উত্তর **True**।

   **একটি পার্থক্য মনে রাখুন:** ML আর cloud কিন্তু এক জিনিস নয়। ML নিজের PC-তেও করা যায়, আর NIST-এর cloud-এর পাঁচটি মূল বৈশিষ্ট্যের মধ্যে ML নেই। প্রশ্নে "feature" বলতে cloud থেকে পাওয়া একটি service বোঝানো হয়েছে।

   **বাকি অপশনগুলো কেন ভুল**

   - False: এটি ঠিক হতো যদি কোনো cloud-এ ML service না থাকত। বাস্তবে বড় provider সবারই আছে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Cloud | ML service |
   |---|---|
   | AWS | Amazon SageMaker |
   | Microsoft Azure | Azure Machine Learning |
   | Google Cloud | Vertex AI |

   - **MLaaS** = Machine Learning as a Service, **AIaaS** = AI as a Service।
   - ML-এর জন্য cloud ভালো কারণ: ভাড়ার GPU, বড় storage, pay-as-you-go।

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

   **সঠিক উত্তর: (d) PaaS।** চারটি অপশনের মধ্যে cloud-এর দেওয়া service-এর নাম একটিই, আর সেটি PaaS।

   **আগে বেসিকটা বুঝি**

   Cloud provider-এর service তিন রকম:

   - **IaaS:** server, storage, network ভাড়া
   - **PaaS** (Platform as a Service): app বানানো ও চালানোর তৈরি পরিবেশ
   - **SaaS:** তৈরি software

   PaaS একটু খুলে বলি। ধরুন আপনি একটি website-এর code লিখেছেন। চালাতে লাগবে server, operating system, database। PaaS-এ এগুলো আগে থেকেই সাজানো থাকে। আপনি শুধু code তুলে দেন, বাকিটা provider সামলায়। যেমন Google App Engine, Heroku।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নে চাওয়া হয়েছে "**services provided** by cloud", অর্থাৎ cloud যা দেয়।
   - ধাপ ২: প্রতিটি অপশনে ভাবুন, "provider-এর কাছ থেকে এটি কি service হিসেবে নেওয়া যায়?"
   - ধাপ ৩: Sourcing একটি সিদ্ধান্ত, ownership মালিকানা, reliability একটি গুণ। নেওয়ার মতো service শুধু **PaaS**।

   **একটু সতর্কতা:** কিছু MCQ সংকলনে এই প্রশ্নের (d) অপশনে PaaS-এর বদলে "AaaS" আছে, আর সেখানে উত্তর দেওয়া **Sourcing**। তাই পরীক্ষায় অপশনগুলো ভালো করে দেখবেন। PaaS থাকলে PaaS-ই সবচেয়ে সরাসরি উত্তর।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Sourcing: কোথা থেকে IT সুবিধা আনা হবে, সেই সিদ্ধান্ত। বাইরে থেকে আনলে outsourcing। Cloud-এর সঙ্গে সম্পর্ক আছে, কিন্তু নিজে service নয়।
   - (b) Ownership: মালিকানা। Cloud-এ বরং মালিক না হয়েই ব্যবহার করা যায়।
   - (c) Reliability: কতটা ভরসা করা যায়। এটি service-এর গুণ, service নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   - নামের শেষে **aaS** (as a Service) থাকলে সেটি cloud service-এর নাম।
   - PaaS মূলত **developer**-দের জন্য।
   - **SLA** (Service Level Agreement) = provider-এর সঙ্গে চুক্তি, যেখানে service কতটা সময় চালু থাকবে, না থাকলে কী হবে, এসব লেখা থাকে।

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

   **সঠিক উত্তর: (a) IaaS।** Server, disk, network-এর মতো hardware-এর সুবিধা নিয়ে কাজ করে IaaS।

   **আগে বেসিকটা বুঝি**

   **Hardware** মানে computer-এর হাতে ধরা যায় এমন অংশ: CPU, RAM, disk, network-এর যন্ত্র। **Software** চলে এগুলোর উপর।

   Cloud-এর তিন service model-কে তিন তলার বাড়ি ভাবুন:

   | তলা | Model | মনোযোগ কিসে |
   |---|---|---|
   | উপরের তলা | SaaS | তৈরি software |
   | মাঝের তলা | PaaS | app বানানোর platform |
   | নিচের তলা | IaaS | hardware-এর সুবিধা |

   Hardware থাকে সবার নিচে, তাই তার সবচেয়ে কাছের model-ও নিচের তলার।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: প্রশ্নের চাবি-শব্দ "focuses on the **hardware**"।
   - ধাপ ২: IaaS-এর "I" হলো Infrastructure, অর্থাৎ server, storage ও network-এর কাঠামো। এগুলোই hardware-এর কাজ।
   - ধাপ ৩: তাই উত্তর (a)।

   একটি সূক্ষ্ম কথা আছে। IaaS-এ আসল যন্ত্রটি আপনার হাতে আসে না। Provider সেটিকে **virtualization** (software দিয়ে ভাগ করার কৌশল) দিয়ে virtual hardware বানিয়ে দেয়। যন্ত্রের মালিক ও রক্ষক provider-ই থাকে।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) PaaS: developer এখানে code নিয়ে ভাবেন। Hardware তাঁর চোখের আড়ালে থাকে।
   - (c) SaaS: user শুধু software ব্যবহার করেন, যেমন Gmail। Hardware থেকে সবচেয়ে দূরে।
   - (d) Both A and B: PaaS-এর মনোযোগ platform-এ, hardware-এ নয়। তাই দুটি একসঙ্গে বলা যায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - **I**aaS → hardware, **P**aaS → developer-এর platform, **S**aaS → user-এর software।
   - IaaS ব্যবহারকারী: system administrator। PaaS: developer। SaaS: সাধারণ user।
   - সবচেয়ে বেশি নিয়ন্ত্রণ (আর সবচেয়ে বেশি দায়িত্ব) IaaS-এ।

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

   **সঠিক উত্তর: (D) All of these।** SaaS, PaaS ও IaaS তিনটিই cloud computing-এর মূল service model।

   **আগে বেসিকটা বুঝি**

   Cloud computing মানে internet দিয়ে computing সুবিধা ভাড়া নেওয়া। কতটা তৈরি অবস্থায় নেবেন, তা নিয়েই তিনটি model। Pizza দিয়ে মনে রাখা যায়:

   - **IaaS** (Infrastructure as a Service): রান্নাঘর ভাড়া নিলেন, pizza পুরোটা নিজে বানাবেন। Cloud-এ পান virtual server, storage, network। যেমন AWS EC2।
   - **PaaS** (Platform as a Service): চুলা, হাঁড়ি, মশলা সব সাজানো, শুধু pizza-টা বানাবেন। Cloud-এ পান app চালানোর তৈরি পরিবেশ। যেমন Google App Engine।
   - **SaaS** (Software as a Service): restaurant-এ বসে pizza খেলেন। Cloud-এ পান তৈরি software। যেমন Gmail।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: SaaS cloud-এর সঙ্গে যুক্ত? হ্যাঁ।
   - ধাপ ২: PaaS? হ্যাঁ। IaaS? হ্যাঁ।
   - ধাপ ৩: তিনটিই ঠিক, তাই "All of these"। NIST-এর সংজ্ঞাতেও cloud-এর service model হিসেবে এই তিনটিই আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) SaaS, (B) PaaS, (C) IaaS: প্রতিটিই সঠিক, কিন্তু একটি বাছলে বাকি দুটি বাদ পড়ে। প্রশ্নে "service(s) is/are" লেখা থাকাটাও ইঙ্গিত দেয় যে উত্তর একাধিক হতে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Model | আপনি সামলান | Provider সামলায় |
   |---|---|---|
   | IaaS | OS, runtime, app, data | hardware, virtualization |
   | PaaS | app, data | OS, runtime, hardware |
   | SaaS | data ও ব্যবহারের setting | বাকি সব |

   - Service model (কী পাওয়া যায়): IaaS, PaaS, SaaS।
   - Deployment model (cloud-টি কার জন্য): **public** সবার জন্য, **private** এক প্রতিষ্ঠানের, **community** একই প্রয়োজনের কয়েক প্রতিষ্ঠানের, **hybrid** দুই বা বেশি cloud মিলিয়ে।
   - এই দুই তালিকা গুলিয়ে ফেলাই সবচেয়ে সাধারণ ভুল।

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

   **সঠিক উত্তর: (A) Azure।** Microsoft-এর নিজস্ব cloud platform-এর নাম Microsoft Azure।

   **আগে বেসিকটা বুঝি**

   **Cloud platform** হলো একটি কোম্পানির সাজানো cloud service-এর ভাণ্ডার। এক account দিয়ে server, storage, database, AI ইত্যাদি ভাড়া নেওয়া যায়। বড় কোম্পানিগুলোর প্রত্যেকের নিজের platform আছে, তাই পরীক্ষায় "কোনটি কার" জানতে চাওয়া হয়।

   **মনে রাখার সহজ উপায়**

   - **Azure** শব্দের মানে আকাশি নীল। Cloud থাকে নীল আকাশে, তাই নামটি মনে রাখা সহজ।
   - Azure বাণিজ্যিকভাবে চালু হয় 2010 সালের ফেব্রুয়ারিতে, তখন নাম ছিল **Windows Azure**। Windows কার? Microsoft-এর। 2014 সালে নাম হয় **Microsoft Azure**।
   - **AWS**-এর A হলো **Amazon** (Amazon Web Services)। A দিয়ে শুরু দুটি নাম, তাই গুলিয়ে ফেলবেন না।

   Azure-এ virtual machine (IaaS), app চালানোর platform (PaaS) এবং তৈরি software (SaaS), তিন ধরনের service-ই আছে।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) AWS: Amazon-এর cloud platform।
   - (C) cloudera: একটি আলাদা কোম্পানি, নামের শুরুতে "cloud" থাকলেও Microsoft-এর নয়। এটি Apache Hadoop-ভিত্তিক big data (বিশাল পরিমাণ data) নিয়ে কাজের software-এর জন্য পরিচিত।
   - (D) Openstack: cloud বানানোর open-source software। 2010 সালে Rackspace ও NASA মিলে শুরু করে। এটি দিয়ে প্রতিষ্ঠান নিজের IaaS cloud গড়তে পারে।

   **পরীক্ষার জন্য মনে রাখুন**

   | Cloud platform | কোম্পানি |
   |---|---|
   | Azure | Microsoft |
   | AWS | Amazon |
   | Google Cloud | Google |
   | IBM Cloud | IBM |
   | Oracle Cloud Infrastructure (OCI) | Oracle |
   | Alibaba Cloud | Alibaba |

   - Azure-এর virtual server: Azure Virtual Machines। AWS-এর: EC2। Google-এর: Compute Engine।
   - **OneDrive** Microsoft-এর file রাখার service, পুরো cloud platform নয়।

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

   **সঠিক উত্তর: (C) Container orchestration।** অনেক container কোথায় চলবে, কয়টি চলবে, নষ্ট হলে কী হবে, এসব নিজে থেকে সামলায় Kubernetes।

   **আগে বেসিকটা বুঝি**

   - **Container:** একটি app আর তার চলার জন্য দরকারি সব কিছু একসঙ্গে ভরা package। জাহাজের container-এর মতো, যেখানেই নামান ভেতরের জিনিস একই থাকে।
   - **Orchestration:** শব্দটি এসেছে orchestra (বাদক দল) থেকে। সেখানে একজন পরিচালক ঠিক করেন কে কখন বাজাবে। এখানে বাদক হলো container, পরিচালক Kubernetes।

   একটি container হাতে চালানো সহজ। কিন্তু 50টি server-এ 1000টি container থাকলে হাতে সামলানো প্রায় অসম্ভব।

   ![Kubernetes-এর নির্দেশ: সব সময় 3টি copy চাই; Node 2-এর copy নষ্ট হওয়ায় Node 4-এ নতুন copy চালু হয়েছে](images/cloud-computing-kubernetes-self-healing-0032.svg)
   *লাল ও নীল ঘর দেখুন: একটি copy নষ্ট হতেই অন্য জায়গায় নতুনটি চালু। (**Node** মানে যে machine-এ container চলে।)*

   **এবার প্রশ্নটা সমাধান করি**

   ছবির ঘটনাটি ধরি:

   - ধাপ ১: আপনি শুধু জানালেন, "app-এর 3টি copy সব সময় চাই"।
   - ধাপ ২: Kubernetes নিজে ঠিক করল কোন copy কোন node-এ চলবে।
   - ধাপ ৩: Node 2-এর copy নষ্ট হলো, থাকল 2টি। চাওয়া ছিল 3টি, তাই সে আরও 1টি চালু করল।

   Container-দের এভাবে পরিচালনা করাই **container orchestration**।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Database normalization: table এমনভাবে সাজানো যাতে একই data বারবার না থাকে।
   - (B) Source code compilation: code-কে machine-এর ভাষায় বদলানো। এটি compiler-এর কাজ, যেমন GCC।
   - (D) Network encryption: network-এ যাওয়া data সংকেতে বদলানো। এটি TLS, IPsec-এর মতো protocol-এর কাজ।

   **পরীক্ষার জন্য মনে রাখুন**

   - **K8s** = Kubernetes: K আর s-এর মাঝে 8টি অক্ষর।
   - Google 2014 সালে open source করে। এখন দেখাশোনা করে **CNCF** (Cloud Native Computing Foundation)।
   - **Pod:** Kubernetes-এ চালানোর সবচেয়ে ছোট একক, এক বা একাধিক container থাকে।
   - **Cluster:** অনেক node-এর দল। **Control plane:** cluster-এর পরিচালক অংশ।
   - Docker container বানায় ও চালায়, Kubernetes অনেক container **পরিচালনা** করে।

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

   **সঠিক উত্তর: (b) Virtual machine manager।** Virtual machine বানানো, চালানো ও সামলানোর software-ই hypervisor।

   **আগে বেসিকটা বুঝি**

   **Virtual machine (VM)** মানে software দিয়ে বানানো computer। এটি আসল computer-এর মতোই আচরণ করে: নিজের operating system আছে, নিজের app চলে। কিন্তু আলাদা যন্ত্র নেই, সেটি থাকে একটি আসল computer-এর ভেতরে।

   এখন প্রশ্ন হলো, একটি আসল computer-এ তিনটি VM চললে CPU, RAM কে কতটা পাবে? এই ভাগাভাগির ব্যবস্থাপকই **hypervisor**। হোস্টেলের তত্ত্বাবধায়কের মতো: কে কোন ঘর পাবে ঠিক করেন, আর একজনের ঘরে অন্যজন যেন না ঢোকে তা দেখেন।

   **এবার প্রশ্নটা সমাধান করি**

   ধরুন একটি server-এ 32 GB RAM আছে। Hypervisor যা করে:

   - ধাপ ১: **বানায়:** তিনটি VM তৈরি করে। যেমন 8 GB-র Windows, 8 GB-র Linux, আরেকটি 8 GB-র Linux।
   - ধাপ ২: **ভাগ করে:** মোট 8 + 8 + 8 = 24 GB দিল। বাকি 8 GB থাকল নিজের কাজ বা নতুন VM-এর জন্য।
   - ধাপ ৩: **আলাদা রাখে:** একটি VM বিকল হলেও অন্য দুটি চলতে থাকে।

   VM সামলানোর এই সব কাজ মিলিয়ে নাম **virtual machine manager**। তাই উত্তর (b)।

   **বাকি অপশনগুলো কেন ভুল**

   - (a) Database engine: data রাখা ও খোঁজার software, যেমন MySQL-এর ভেতরের মূল অংশ।
   - (c) Web browser: website দেখার software, যেমন Chrome।
   - (d) Network cable: computer যুক্ত করার তার। এটি software-ই নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Type | কোথায় বসে | উদাহরণ |
   |---|---|---|
   | Type 1 (bare-metal) | সরাসরি hardware-এর উপর | VMware ESXi, Hyper-V, Xen |
   | Type 2 (hosted) | সাধারণ OS-এর উপর | VirtualBox, VMware Workstation |

   - আরেক নাম **VMM** (Virtual Machine Monitor)।
   - VM-এর ভেতরের OS = **guest OS**। আসল machine = **host**।
   - Container (যেমন Docker) host-এর kernel ভাগ করে, তাই প্রতিটির জন্য আলাদা OS লাগে না।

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

   **সঠিক উত্তর: (a) Docker is a container platform, and Docker Hub is a cloud repository for Docker images।** Docker দিয়ে container বানানো ও চালানো হয়, আর Docker Hub-এ image জমা রাখা ও share করা হয়।

   **আগে বেসিকটা বুঝি**

   একটি পরিচিত সমস্যা দিয়ে শুরু করি। App আপনার PC-তে চলে, কিন্তু বন্ধুর PC-তে চলে না, কারণ তাঁর কাছে একই library বা version নেই। সমাধান হলো app-এর সঙ্গে দরকারি সব কিছু একটি package-এ ভরে দেওয়া। চারটি শব্দ শিখলেই ব্যাপারটা পরিষ্কার হবে:

   - **Dockerfile:** package কীভাবে বানাতে হবে, তার নির্দেশ লেখা file। যেন রান্নার recipe।
   - **Image:** সেই নির্দেশ থেকে তৈরি package। এটি আর বদলানো যায় না। যেন প্যাকেট করা খাবার।
   - **Container:** image চালু করলে যা চলে। যেন প্যাকেট খুলে পরিবেশন করা খাবার।
   - **Repository:** image জমা রাখার জায়গা। যেন দোকানের তাক।

   ![Dockerfile থেকে build করে image; push করে Docker Hub-এ; অন্য machine-এ pull করে আবার image; run করলে container](images/cloud-computing-docker-build-push-pull-run-0034.svg)
   *তীর ধরে এগোন: build, push, pull, run।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: Docker কী? এটি container বানায় ও চালায়, তাই **container platform**। চারটি অপশনের মধ্যে এটি শুধু (a)-তে আছে।
   - ধাপ ২: Docker Hub কী? ছবিতে দেখুন, image **push** (upload) করে এখানে রাখা হয়, অন্যরা **pull** (download) করে নেন। এটি internet-এ থাকা repository।
   - ধাপ ৩: দুটি অংশই মিলল, তাই উত্তর (a)।

   **বাকি অপশনগুলো কেন ভুল**

   - (b) Virtual machine-এ আলাদা পুরো operating system থাকে। Container host-এর kernel (OS-এর মূল অংশ) ভাগ করে নেয়, তাই Docker VM software নয়। Docker Hub-ও database নয়।
   - (c) Docker দিয়ে program **লেখা** হয় না, তৈরি program **চালানো** হয়। Docker Hub code editor-ও নয়।
   - (d) Firewall network-এর traffic আটকায়। Docker-এর কাজ তা নয়।

   **পরীক্ষার জন্য মনে রাখুন**

   | Command | কাজ |
   |---|---|
   | `docker build` | Dockerfile থেকে image বানানো |
   | `docker push` | image Docker Hub-এ পাঠানো |
   | `docker pull` | Docker Hub থেকে image আনা |
   | `docker run` | image থেকে container চালু করা |

   - Container VM-এর চেয়ে হালকা এবং দ্রুত চালু হয়।
   - কোন registry তা বলে না দিলে Docker নিজে থেকেই Docker Hub-এ image খোঁজে।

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

   **সঠিক উত্তর: (A) VMware।** এক computer-এর ভেতরে অনেক virtual computer চালানোর software বানায় VMware।

   **আগে বেসিকটা বুঝি**

   **Virtualization** মানে software দিয়ে একটি আসল computer-কে একাধিক computer-এর মতো ব্যবহার করা। যেমন আপনার PC-তে Windows আছে, কিন্তু Linux শিখতে চান। নতুন PC না কিনে virtualization software-এর একটি জানালার ভেতরেই Linux চালাতে পারেন।

   ভেতরের ওই computer-কে বলে **virtual machine (VM)**। যে software VM বানায় ও চালায়, সেটি **hypervisor**।

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: এমন নাম খুঁজছি যার মূল কাজই VM বানানো ও চালানো।
   - ধাপ ২: **VMware** নামের মধ্যেই আছে **VM** (virtual machine)। এর দুটি পরিচিত product: **ESXi**, যা server-এ সরাসরি hardware-এর উপর চলে, আর **VMware Workstation**, যা সাধারণ PC-তে Windows বা Linux-এর উপর চলে।
   - ধাপ ৩: বাকি তিনটির মূল কাজ অন্য। তাই উত্তর (A)।

   **বাকি অপশনগুলো কেন ভুল**

   - (B) Oracle DBMS: database সামলানোর software। সাবধান, Oracle কোম্পানির virtualization software-ও আছে, তার নাম **VirtualBox**। কিন্তু অপশনে আছে DBMS।
   - (C) Windows XP: একটি operating system। এটি VM-এর ভেতরে চলতে পারে, কিন্তু VM বানানোর software নয়।
   - (D) Linux: এটিও operating system। এর kernel-এ **KVM** নামের virtualization সুবিধা আছে, তবু Linux বলতে virtualization software বোঝায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   | Virtualization software | কার | Type |
   |---|---|---|
   | ESXi | VMware | Type 1, সরাসরি hardware-এ |
   | Hyper-V | Microsoft | Type 1 |
   | Workstation | VMware | Type 2, OS-এর উপর |
   | VirtualBox | Oracle | Type 2 |

   - Virtualization-এর লাভ: এক server-এ অনেক কাজ, hardware-এর কম অপচয়, এক VM-এর সমস্যা অন্যটিতে ছড়ায় না।
   - Cloud computing-এর ভিত্তি এই virtualization।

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

   **সঠিক উত্তর: (D) Bare-metal hypervisor।** Type 1 hypervisor সরাসরি hardware-এর উপর বসে, মাঝখানে কোনো operating system থাকে না।

   **আগে বেসিকটা বুঝি**

   - **Hypervisor:** যে software একটি আসল computer-এ কয়েকটি **virtual machine** (VM, software দিয়ে বানানো computer) চালায়।
   - **Host OS:** আসল computer-এ বসানো সাধারণ operating system, যেমন Windows।
   - **Guest OS:** VM-এর ভেতরের operating system।
   - **Bare metal:** metal মানে ধাতু, এখানে hardware। Bare মানে খালি। অর্থাৎ যে hardware-এ এখনো কোনো OS বসানো নেই।

   Hypervisor কিসের উপর বসে, সেটা দেখেই type ঠিক হয়:

   ![Type 1-এ hardware-এর ঠিক উপরে hypervisor, তার উপর VM; Type 2-তে hardware ও hypervisor-এর মাঝখানে host OS](images/cloud-computing-hypervisor-type1-vs-type2-0036.svg)
   *কমলা ঘরটি দেখুন: Host OS আছে শুধু Type 2-তে।*

   **এবার প্রশ্নটা সমাধান করি**

   - ধাপ ১: ছবির বাম দিকে Type 1। Hypervisor-এর ঠিক নিচেই hardware।
   - ধাপ ২: খালি hardware-এর উপর সরাসরি বসে বলেই নাম **bare-metal**। আরেক নাম **native** hypervisor।
   - ধাপ ৩: মাঝে বাড়তি স্তর নেই, তাই এটি সাধারণত বেশি দ্রুত। এজন্য data center ও cloud-এ Type 1 ব্যবহার হয়।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Nested hypervisor: VM-এর ভেতরে আবার hypervisor চালানো। এটি ব্যবহারের একটি ধরন, Type 1-এর নাম নয়।
   - (B) Process virtual machine: শুধু একটি program চালানোর virtual পরিবেশ, যেমন **JVM** (Java Virtual Machine)। এতে পুরো OS থাকে না।
   - (C) Hosted hypervisor: এটি **Type 2**-এর নাম, কারণ সে host OS-এর উপর থাকে। সবচেয়ে বেশি ভুল হয় এখানেই।

   **পরীক্ষার জন্য মনে রাখুন**

   | | Type 1 | Type 2 |
   |---|---|---|
   | অন্য নাম | bare-metal, native | hosted |
   | কিসের উপর | hardware | host OS |
   | কোথায় ব্যবহার | server, cloud | নিজের PC, শেখা, test |
   | উদাহরণ | VMware ESXi, Hyper-V, Xen | VirtualBox, VMware Workstation |

   - Type **1** মানে hardware থেকে **1** ধাপ উপরে, Type **2** মানে **2** ধাপ উপরে।
   - **KVM** Linux kernel-কেই hypervisor বানিয়ে ফেলে, তাই একে সাধারণত Type 1 ধরা হয়।
   - এই দুই ভাগের ধারণা দেন Robert P. Goldberg, 1973 সালে।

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

   **সঠিক উত্তর: (B) Kubernetes।** অনেক server-এ ছড়ানো অনেক container একসঙ্গে পরিচালনা করে Kubernetes।

   **আগে বেসিকটা বুঝি**

   **Container** হলো app আর তার দরকারি সব কিছু ভরা একটি package। একটি বড় bank-এর system-এ login, balance, transfer, এমন প্রতিটি কাজের আলাদা container থাকতে পারে, আর প্রতিটির কয়েকটি করে copy।

   ধরুন 20 রকম কাজের 5টি করে copy। মোট 20 × 5 = 100টি container। এগুলোর জন্য কাউকে সারাক্ষণ দেখতে হবে: কোনটি কোন server-এ চলবে, কোনটি থেমে গেল, কখন copy বাড়াতে হবে। যে software নিজে থেকে এসব করে, সেটিই **container orchestrator**।

   **এবার প্রশ্নটা সমাধান করি**

   চারটি নামের কাজ পাশাপাশি রাখি:

   | Tool | একবাক্যে কাজ |
   |---|---|
   | Prometheus | system-এর অবস্থা **মাপে** |
   | Kubernetes | container **চালায় ও সামলায়** |
   | Jenkins | code **build, test ও deploy** করে |
   | Terraform | server, network **তৈরি** করে |

   Container সামলানোর কাজ শুধু একটির, তাই উত্তর (B)। Kubernetes নষ্ট container বদলায়, চাপ বাড়লে copy বাড়ায়, user-এর request ভাগ করে দেয়, আর app update করে ধাপে ধাপে।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Prometheus: **monitoring** tool। Container-এর CPU কত খরচ হচ্ছে দেখতে পারে, কিন্তু container চালায় না।
   - (C) Jenkins: **CI/CD** tool। Developer code বদলালে নিজে থেকে build ও test চালায়।
   - (D) Terraform: **Infrastructure as Code** tool। Code লিখে cloud-এ server, network বানানো হয়। Kubernetes-এর cluster-ও বানাতে পারে, কিন্তু ভেতরের container সামলায় না।

   **পরীক্ষার জন্য মনে রাখুন**

   - অন্য orchestrator: Docker Swarm, HashiCorp Nomad, Amazon ECS।
   - Cloud-এ তৈরি Kubernetes: Amazon **EKS**, Azure **AKS**, Google **GKE**।
   - নামটি গ্রিক, মানে জাহাজের চালক (helmsman)। Google-এর ভেতরের system **Borg** থেকে অনুপ্রাণিত, লেখা **Go** ভাষায়।
   - **etcd** = cluster-এর সব তথ্য রাখার key-value store। **kubelet** = প্রতিটি node-এর agent। **kubectl** = command দেওয়ার tool।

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

   **সঠিক উত্তর: (B) Persistent data storage।** Container মুছে গেলেও data যেন থেকে যায়, সেই ব্যবস্থাই Docker volume।

   **আগে বেসিকটা বুঝি**

   - **Image:** app-এর তৈরি package, যা বদলানো যায় না।
   - **Container:** image চালু করলে যা চলে।
   - **Persistent:** স্থায়ী, কাজ থামলেও যা থেকে যায়।

   Container চলার সময় যা লেখে, তা জমা হয় তার নিজের একটি অস্থায়ী স্তরে, নাম **writable layer**। সমস্যা হলো, container মুছলে এই স্তরও মুছে যায়। Hotel-এর ঘরের মতো: ঘর ছাড়লে ঘরে ফেলে আসা জিনিস আর পাবেন না।

   **Volume** হলো container-এর বাইরে Docker-এর সামলানো একটি জায়গা। Hotel-এর ঘরে না রেখে bank-এর locker-এ রাখার মতো।

   ![পুরনো container-এর data volume dbdata-তে লেখা; container মুছে নতুনটি চালু করলে একই volume থেকে data ফিরে পাওয়া যায়](images/cloud-computing-docker-volume-survives-0038.svg)
   *নিচের নীল ঘরটি দেখুন: container বদলালেও volume একই আছে।*

   **এবার প্রশ্নটা সমাধান করি**

   MySQL database-এর একটি container দিয়ে দেখি:

   ```
   docker volume create dbdata
   docker run -d --name mydb -e MYSQL_ROOT_PASSWORD=... -v dbdata:/var/lib/mysql mysql:8
   ```

   - ধাপ ১: প্রথম line `dbdata` নামে একটি volume বানায়।
   - ধাপ ২: দ্বিতীয় line-এ `-v dbdata:/var/lib/mysql` মানে container-এর `/var/lib/mysql` folder আসলে `dbdata` volume। MySQL তার data এখানেই রাখে। (`...`-এর জায়গায় নিজের password বসবে।)
   - ধাপ ৩: Container মুছে একই volume দিয়ে নতুন container চালালে আগের সব data পাওয়া যায়।

   Data স্থায়ী রাখাই volume-এর মূল কাজ। তাই উত্তর (B)।

   **বাকি অপশনগুলো কেন ভুল**

   - (A) Publishing container ports: বাইরে থেকে container-এ ঢোকার port খোলা। এটি করে `-p`, যেমন `-p 8080:80`।
   - (C) Limiting CPU and memory: এটি করে `--cpus` ও `--memory`।
   - (D) Building container images: এটি করে `docker build`, Dockerfile দেখে।

   **পরীক্ষার জন্য মনে রাখুন**

   | ধরন | Data কোথায় | Container মুছলে |
   |---|---|---|
   | Volume | Docker-এর সামলানো জায়গা | থাকে |
   | Bind mount | host-এর আপনার বাছা folder | থাকে |
   | tmpfs mount | RAM | থাকে না |
   | Writable layer | container-এর ভেতর | থাকে না |

   - Linux-এ volume সাধারণত থাকে `/var/lib/docker/volumes/`-এ।
   - একই volume একাধিক container ব্যবহার করতে পারে।
   - অব্যবহৃত volume নিজে মোছে না। মুছতে `docker volume prune`।
   - `-v` (volume, data) আর `-p` (port) গুলিয়ে ফেলবেন না।

   </blockquote>
   </details>
