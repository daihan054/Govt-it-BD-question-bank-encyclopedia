<!-- TOC START -->
**Table of Contents** — 3 subtopics · 11 questions

MCQ **previous-year questions** for **Web Technology**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [HTML, XML & Web Fundamentals (7)](#html-xml--web-fundamentals-7)
- [HTTP & Status Codes (2)](#http--status-codes-2)
- [Web Servers & CMS (2)](#web-servers--cms-2)

<!-- TOC END -->

---

## HTML, XML & Web Fundamentals (7)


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

## HTTP & Status Codes (2)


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

## Web Servers & CMS (2)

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
