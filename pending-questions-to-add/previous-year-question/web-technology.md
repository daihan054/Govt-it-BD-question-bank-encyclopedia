<!-- TOC START -->
**Table of Contents** — 6 subtopics · 26 questions

MCQ **previous-year questions** for **Web Technology**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [HTML, XML & Web Fundamentals (14)](#html-xml--web-fundamentals-14)
- [Web Servers & CMS (4)](#web-servers--cms-4)
- [HTTP & Status Codes (3)](#http--status-codes-3)
- [CSS & Styling (2)](#css--styling-2)
- [Scripting & JavaScript (2)](#scripting--javascript-2)
- [PHP & Server-Side (1)](#php--server-side-1)

<!-- TOC END -->

---

## HTML, XML & Web Fundamentals (14)






1. **HTML stands for?** *[nipu bhai mcq 752]*  
   (a) Hyper Text Markup Language  
   (b) High Text Markup Language  
   (c) Hyper Tabular Markup Language  
   (d) None of these

   answer: a — Hyper Text Markup Language  
   explanation: HTML stands for Hyper Text Markup Language. It marks up the content of a page with tags that tell the browser how the parts are structured and how they link to other pages.

2. **Which of the following statements is not correct ?** *[nipu bhai mcq 753]*  
   (a) HTML is not screen precise formatting language.  
   (b) HTML does not specify a logic.  
   (c) DHTML is used for developing highly interactive web pages.  
   (d) HTML is a programming language.

   answer: d — HTML is a programming language.  
   explanation: HTML is a markup language, not a programming language — it has no variables, no conditionals and no loops, so it cannot express logic. The other three statements are correct.

3. **How can you open a link in a new browser window?** *[nipu bhai mcq 753]*  
   (a) \< a href = "url" target = "new">  
   (b) \<a href = "url" target= "_blank">  
   (c) \<a href = "url".new>  
   (d) \<a href = "url" target ="open">

   answer: b — \<a href = "url" target= "_blank">  
   explanation: Setting target="_blank" tells the browser to open the linked document in a new window or tab: <a href="url" target="_blank">. Values like "new" or "open" are not standard targets.

4. **What i s the correct HTML for adding a background color?** *[nipu bhai mcq 753]*  
   (a) \<background>yellow\<Background>  
   (b) \<body color = "yellow">  
   (c) \<body bg color = "yellow">  
   (d) \<body bg ="yellow">

   answer: c — \<body bg color = "yellow">  
   explanation: The old HTML way of colouring a page is the bgcolor attribute of the body tag: <body bgcolor="yellow">. (In modern pages this is done with CSS instead, for example body { background-color: yellow; }.)

5. **The web standard allows programmers on many different computer platforms to dispersed format and display the information server. These programs are called** *[nipu bhai mcq 753]*  
   (a) Web Browsers  
   (b) HTML  
   (c) Internet Explorer  
   (d) None of these

   answer: a — Web Browsers  
   explanation: The web browser is the program that reads the standard page description and renders it, so the same page can be displayed on many different computer platforms. HTML is the format; the browser is what does the formatting and display.

6. **Which HTML tag is used to create a hyperlink?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) \<link>  
   (b) \<a>  
   (c) \<href>  
   (d) \<url>

   answer: b — \<a>  
   explanation: The HTML anchor (\<a>) tag is used to create hyperlinks. \<href> & \<url>: Not valid HTML tags (though href is an attribute).

7. **What does DOM stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) Data Object Model  
   (b) Document Object Model  
   (c) Digital Object Model  
   (d) Document Operation Model

   answer: b — Document Object Model  
   explanation: DOM stands for Document Object Model: the browser's tree-shaped representation of a page, in which every element is an object that scripts can read and change, so the page updates without reloading.

8. **What does a WebSocket connection support?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) One-way file storage  
   (b) Persistent two-way communication  
   (c) Static HTML only  
   (d) IP address allocation

   answer: b — Persistent two-way communication  
   explanation: \*\*WebSocket\*\* enables persistent, full-duplex communication between a client and a server over a single connection, allowing both sides to send and receive data in real time.

9. **What does the acronym "HTTP" stand for in computing and networking?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 798]*  
   (a) Hyper Text Transfer Protocol  
   (b) High Transfer Text Protocol  
   (c) Hyperlink Transfer Technology Protocol  
   (d) Hyper Text Transmission Process

   answer: a — Hyper Text Transfer Protocol  
   explanation: HTTP stands for Hyper Text Transfer Protocol — the application-layer protocol a browser uses to request web pages from a server.

10. **Which markup language is primarily used to create the structure of a web page?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) CSS  
   (b) JavaScript  
   (c) HTML  
   (d) PHP

   answer: c — HTML  
   explanation: a CSS – Web page-এর design, color, font ও layout নিয়ন্ত্রণ করে। (b) JavaScript – Web page-এ interactivity ও dynamic behavior যোগ করে। (c) HTML – Web page-এর structure বা কাঠামো তৈরি করে। (d) PHP – মূলত server-side scripting ও dynamic web application তৈরিতে ব্যবহৃত হয়।

11. **Which HTML tag is used to create a hyperlink (link) to another web page?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) \<img>  
   (b) \<a>  
   (c) \<link>  
   (d) \<href>

   answer: b — \<a>  
   explanation: a \<img> – Web page-এ image বা ছবি দেখাতে ব্যবহৃত হয়। (b) \<a> – Hyperlink তৈরি করতে ব্যবহৃত হয়। (c) \<link> – External resource, যেমন CSS file, HTML-এর সাথে যুক্ত করতে ব্যবহৃত হয়। (d) \<href> – এটি কোনো HTML tag নয়; যৎবত হলো attribute, যা link-এর URL নির্ধারণ করে।

12. **Which of the following tags is used to define an image in HTML?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) \<img>  
   (b) \<image>  
   (c) \<picture>  
   (d) \<src>

   answer: a — \<img>  
   explanation: In HTML, the \<img> tag is used to display an image on a webpage. Tag - \<img src=”image.jpg”> Here, src - specifies the location or path of the image file.

13. **Which language is used to manage databases?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) HTML  
   (b) SQL  
   (c) XML  
   (d) JAVA

   answer: b — SQL  
   explanation: SQL(Structured Query Language) manages database.

14. **Which is not a programming language?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) Python  
   (b) Java  
   (c) HTML  
   (d) C + +

   answer: c — HTML  
   explanation: HTML is markup language, not programming language.

## Web Servers & CMS (4)





1. **Which protocol resolves domain names to IP addresses?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) DHCP  
   (b) DNS  
   (c) ARP  
   (d) NAT

   answer: b — DNS  
   explanation: DNS (Domain Name System) translates human-readable domain names into IP addresses. When you enter a website name in your browser, DNS helps find the corresponding IP address so your device can communicate with the web server.

2. **Which server commonly serves web pages and acts as a reverse proxy?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) MySQL  
   (b) Nginx  
   (c) DHCP  
   (d) Redis

   answer: b — Nginx  
   explanation: \*\*Nginx\*\* is widely used to serve static web content and standard web pages and act as a reverse proxy, forwarding client requests to backend servers.

3. **An engineer needs to configure an access list (ACL) to block standard web traffic (HTTP) targeting a specific web server host at 172.16.1.50. Which statement represents a valid extended ACL rule syntax?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) access-list 10 deny host 172.16.1.50 eq 80  
   (b) access-list 101 deny tep any host 172.16.1.50 eq 80  
   (c) access-list 101 block http host 172.16.1.50  
   (d) access-list 10 deny tcp host 172.16.1.50 any port 80

   answer: b — access-list 101 deny tep any host 172.16.1.50 eq 80  
   explanation: The valid extended ACL rule is: \*\*access-list 101 deny tcp any host 172.16.1.50 eq 80\*\* 101 — Extended ACL number. deny — Blocks matching traffic tcp — Specifies TCP traffic any — Matches traffic from any source. host 172.16.1.50 — Specifies the destination web server. eq 80 — Matches destination port 80 (HTTP).

4. **What is the primary purpose of a "Demilitarized Zone" (DMZ)?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) To store the core database  
   (b) To host public-facing services (Web, Email) separate from the Internal LAN  
   (c) To connect the CEO's computer to the internet  
   (d) To test viruses safely

   answer: b — To host public-facing services (Web, Email) separate from the Internal LAN  
   explanation: DMZ hosts public services separately. Suppose a company has a web server that must be accessible to everyone on the Internet. If that web server is directly inside the internal network and an attacker compromises it, the attacker may have an easier path toward the company's private systems. The DMZ provides an extra layer of separation between internet and internal network. Its main purpose is to put servers that need to be accessible from the Internet in a separate network.

## HTTP & Status Codes (3)






1. **Match List-I with List-II** *[nipu bhai mcq 759]*  
   | List-I | List-II |
   |---|---|
   | A. Transport Layer | P. Logical addressing and routing |
   | B. Network Layer | Q. End-to-end delivery and flow control |
   | C. Data Link Layer | R. Framing and MAC addressing |
   | D. Session Layer | S. Dialog/session management |
   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | Q | P | R | S |
   | (b) | P | Q | S | R |
   | (c) | R | P | Q | S |
   | (d) | Q | R | P | S |

   (a)   
   (b)   
   (c)   
   (d) 

   answer: a —   
   explanation: Transport → End-to-End, Network → IP/Routing, Data Link → MAC/Frame, Session → Session

2. **A REST API successfully creates a new resource in response to a POST request. The most appropriate status code is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 774]*  
   (a) 200  
   (b) 201  
   (c) 301  
   (d) 401

   answer: b — 201  
   explanation: 201: Created status code indicates that a POST request was successful and a new resource was created on the server. 200 OK: The request was successful. 301 Moved Permanently: The requested resource has permanently moved to another URL. 401 Unauthorized: Authentication is required or the provided credentials are invalid.

3. **What is a 404 Error?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) Server is not found  
   (b) Requested web page or resource is not found on the server  
   (c) Internet connection is disconnected  
   (d) A security attack on a website

   answer: b — Requested web page or resource is not found on the server  
   explanation: HTTP Status Code: 4xx - Client Error 400: Bad Request – Invalid syntax 401: Unauthorized – Authentication required 404: Not Found – Resource not available

## CSS & Styling (2)




1. **Which technology supports remote procedure calls with strongly service contracts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) CSS  
   (b) gRPC  
   (c) SMTP  
   (d) FTP

   answer: b — gRPC  
   explanation: \*\*gRPC\*\* is a high-performance Remote Procedure Call (RPC) framework that uses strongly defined service contracts, typically specified with Protocol Buffers (Protobuf), to enable efficient communication between services.

2. **What does CSS stand for?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 867]*  
   (a) Computer Style Sheets  
   (b) Creative Style Sheets  
   (c) Cascading Style Sheets  
   (d) Colorful Style Sheets

   answer: c — Cascading Style Sheets  
   explanation: CSS (Cascading Style Sheet) is a style sheets language used to control the design and layout of HTML web pages. With CSS, we can control various visual aspects of a webpage, such as- color, font, spacing, layout, responsive design.

## Scripting & JavaScript (2)


1. **Which one below is an example of a NoSQL database?** *[49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) MySQL  
   (b) MongoDB  
   (c) Oracle  
   (d) PostgreSQL

   answer: b — MongoDB  
   explanation: MongoDB is a NoSQL database, meaning it stores data in flexible, JSON-like documents rather than fixed tables with rows and columns. Options A, C, and D are all classic examples of Relational (RDBMS) databases that use structured tables and SQL queries.

2. **Bitmap indexes are particularly well-suited for:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) High-cardinality columns  
   (b) Low-cardinality columns  
   (c) large text fields  
   (d) JSON

   answer: b — Low-cardinality columns  
   explanation: A bitmap index stores one bit vector per distinct value, so it is compact and fast only when the column has few distinct values (low cardinality) — gender, status, yes/no flags. High-cardinality columns are better served by a B-tree.

## PHP & Server-Side (1)



1. **What is the use of Client-side scripting?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) PHP  
   (b) Java Servlet  
   (c) JavaScript  
   (d) ASP.NET

   answer: c — JavaScript  
   explanation: \*\*Client-side scripting\*\* means the script runs \*\*on the user's web browser (client)\*\* rather than on the web server. \*\*JavaScript\*\* is the most common client-side scripting language.
