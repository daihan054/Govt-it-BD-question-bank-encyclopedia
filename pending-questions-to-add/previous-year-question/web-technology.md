<!-- TOC START -->
**Table of Contents** — 7 subtopics · 67 questions

MCQ **previous-year questions** for **Web Technology**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [HTML, XML & Web Fundamentals (39)](#html-xml--web-fundamentals-39)
- [HTTP & Status Codes (7)](#http--status-codes-7)
- [Web Servers & CMS (6)](#web-servers--cms-6)
- [Scripting & JavaScript (6)](#scripting--javascript-6)
- [PHP & Server-Side (6)](#php--server-side-6)
- [CSS & Styling (2)](#css--styling-2)
- [Web Services & APIs (1)](#web-services--apis-1)

<!-- TOC END -->

---

## HTML, XML & Web Fundamentals (39)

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

15. **What is the popular way of linking many documents?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: Hyperlinks (URLs)**

   On the web, documents are linked to each other with hyperlinks. In HTML a hyperlink is made with the `<a href="URL">` tag, and the URL tells the browser which document to open. This web of linked documents is called hypertext.

16. **What is the lightweight message format?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 953]*  
   (a) XML  
   (b) JSON  
   (c) SQL  
   (d) HTML

   answer: b — JSON  
   explanation: JSON (JavaScript Object Notation) is a lightweight, text-based format for exchanging data. It uses simple key–value pairs and arrays, so messages are smaller and easier to parse than XML, which needs opening and closing tags. SQL is a query language and HTML is a page markup language.

17. **Which one is the first search engine?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) Google  
   (b) Archie  
   (c) AltaVista  
   (d) WAIS

   answer: b — Archie  
   explanation: **Archie**, created in 1990 by Alan Emtage, is known as the first Internet search engine; it indexed FTP file names. WAIS came in 1991, AltaVista in 1995 and Google in 1998.

18. **The newest version of HTML is?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) WML  
   (b) HTML5  
   (c) XSL  
   (d) DTML3

   answer: b — HTML5  
   explanation: **HTML5** is the latest major version of HTML (now maintained as the WHATWG HTML Living Standard). WML is a markup language for old WAP phones, XSL is a stylesheet language for XML, and DTML3 is not an HTML version.

19. **Which HTML attribute is used to hide the characters of an input password?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 966]*  
   (a) href  
   (b) type  
   (c) style  
   (d) src

   answer: b — type  
   explanation: Setting the **type** attribute to `password`, as in `<input type="password">`, makes the browser show dots/asterisks instead of the typed characters. href is for links, style is for CSS, and src is for image/script sources.

20. **The English scientist ______ invented the World Wide Web in 1989.** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   (a) Vint Cerf  
   (b) Robert Elliot Kahn  
   (c) Alan Turing  
   (d) Tim Berners-Lee

   answer: d — Tim Berners-Lee  
   explanation: **Tim Berners-Lee** proposed the World Wide Web at CERN in 1989 and built the first web browser and web server.

   Vint Cerf and Robert Kahn designed TCP/IP (they are called fathers of the Internet), and Alan Turing is known for the Turing machine.

21. **Which of the following is not a built-in HTML tag?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   (a) div  
   (b) marquee  
   (c) h1  
   (d) All of these are valid built-in HTML tags

   answer: d — All of these are valid built-in HTML tags  
   explanation: `<div>` (a block container) and `<h1>` (top-level heading) are standard HTML tags. `<marquee>` (scrolling text) is an old tag that is now deprecated, but it is still a built-in HTML tag that browsers recognise. So **all of them** are built-in HTML tags.

22. **URL stands for-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974]*  
   (a) Universal Resource Locator  
   (b) Uniform Resource Locator  
   (c) Unique Resource Locator  
   (d) None

   answer: b — Uniform Resource Locator  
   explanation: **URL = Uniform Resource Locator**: the address of a resource on the web, e.g. `https://www.example.com/index.html`. It names the protocol, the host and the path of the resource.

23. **Which one is a text-based web browser?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975]*  
   (a) Chrome  
   (b) Lynx  
   (c) Safari  
   (d) Microsoft Edge

   answer: b — Lynx  
   explanation: A text-based web browser shows only the text of web pages and ignores graphic content. Lynx is a highly configurable text-based web browser that runs in a terminal. Chrome, Safari and Edge are graphical browsers.

24. **Which is the lightweight message format?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) XML  
   (b) JSON  
   (c) SQL  
   (d) HTML

   answer: b — JSON  
   explanation: JSON (JavaScript Object Notation) is a lightweight, text-based data-interchange format. It uses simple key–value pairs and arrays, so it is smaller and easier to parse than XML. SQL is a query language and HTML is a markup language for web pages.

25. **Which one is the first search engine?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) Google  
   (b) Archie  
   (c) AltaVista  
   (d) WAIS

   answer: b — Archie  
   explanation: **Archie** (1990) was the first tool for searching content on the Internet. It was created by Alan Emtage, a student at McGill University in Montreal, Canada. AltaVista came in 1995 and Google in 1998.

26. **The newest version of HTML is:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) WML  
   (b) HTML5  
   (c) XSL  
   (d) HTML3

   answer: b — HTML5  
   explanation: **HTML5** is the newest version of HTML (now maintained as the HTML Living Standard). WML is a markup language for old WAP phones, XSL is a stylesheet language for XML, and HTML3 is an old version.

27. **URL stands for** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) Universal Resource Locator  
   (b) Uniform Resource Locator  
   (c) Unique Resource Locator  
   (d) None

   answer: b — Uniform Resource Locator  
   explanation: **URL** stands for **Uniform Resource Locator**. It is the address of a resource on the web, such as `https://www.example.com/index.html`.

28. **Which one is a text-based web browser?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) Chrome  
   (b) Lynx  
   (c) Safari  
   (d) Microsoft Edge

   answer: b — Lynx  
   explanation: A text-based browser shows only the text of web pages and ignores images and other graphics. **Lynx** is a well-known text-based browser that runs in a terminal. Chrome, Safari and Edge are graphical browsers.

29. **Which one is a modern lightweight message (data) exchange format?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) JSON  
   (b) MX  
   (c) HTML  
   (d) XML

   answer: a — JSON  
   explanation: **JSON** (JavaScript Object Notation) is a lightweight text format for exchanging data, made of key-value pairs and arrays, and is widely used by web APIs. XML can also exchange data but is heavier (verbose tags). HTML is for displaying pages, not data exchange.

30. **Which one of the following is not a type of Web search engine?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) Computer-created  
   (b) Human-organized  
   (c) Hybrid  
   (d) Portal

   answer: d — Portal  
   explanation: The book marks (b), but search engines are classified into three types by how they work: **computer-created** (crawler-based, e.g. Google), **human-organized** (human-powered directories, e.g. the old Yahoo! Directory and DMOZ) and **hybrid** (both). A **portal** is a website that gathers many services in one place; it is not a type of search engine.

31. **A non-standard HTML extension that causes scrolling text to appear as part of a Web page is** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1028]*  
   (a) DHCP  
   (b) mask off  
   (c) Dhrystone  
   (d) marquee

   answer: d — marquee  
   explanation: The `<marquee>` tag makes text scroll continuously across the page, usually from right to left; once it disappears on the left, it reappears on the right. It was never part of the HTML standard and is now obsolete. DHCP is a network protocol and Dhrystone is a CPU benchmark.

32. **Which one is a modern lightweight message exchange format?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1032]*  
   (a) XML  
   (b) M  
   (c) JSON  
   (d) HTML

   answer: c — JSON  
   explanation: **JSON** (JavaScript Object Notation) is a lightweight, text-based format for exchanging data, used by most modern web APIs. XML can also exchange data but is heavier (verbose tags), and HTML is for displaying web pages, not for exchanging data.

33. **While browsing the internet, the browser stores some data on the computer. What is it called?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) Session  
   (b) File  
   (c) Memory  
   (d) Cookie

   answer: d — Cookie  
   explanation: **Cookies** are small text files that a website saves on your computer through your web browser, to remember information about you (login status, preferences, cart items). A session is usually stored on the server, not on your computer.

34. **Which language is used to build websites?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) HTML  
   (b) COBOL  
   (c) Python  
   (d) FORTRAN

   answer: a — HTML  
   explanation: **HTML** (HyperText Markup Language) is the standard markup language for creating web pages. COBOL is used for business data processing and FORTRAN for scientific computing. Python can be used on the server side, but the language every website is built with is HTML.

35. **A program that is automatically loaded and operates as a part of the browser is called a:** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1041]*  
   (a) Plug-in  
   (b) Add-on  
   (c) Widget  
   (d) Utility

   answer: a — Plug-in  
   explanation: A **plug-in** is a small program that the browser loads automatically and that runs as part of the browser to handle special content (for example, the old Flash Player or a PDF viewer plug-in). Widgets are small on-screen apps and utilities are system tools. Add-on is a broader term for browser extensions, but the classic answer for a program that is loaded automatically to work inside the browser is plug-in.

36. **Which one is a modern lightweight message (data) exchange format?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   (a) XML  
   (b) MX  
   (c) HTML  
   (d) JSON

   answer: d — JSON  
   explanation: **JSON** (JavaScript Object Notation) is a lightweight, text-based data-interchange format. It is easy for humans to read and for machines to parse, and it is the usual format for modern web APIs. XML can also exchange data but is heavier (more tags), and HTML is for web pages, not data exchange.

37. **Which is correct?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   (a) <body color='yellow'>  
   (b) <body bgcolor='yellow'>  
   (c) <body background>yellow<body>  
   (d) <body background='yellow'>

   answer: b — <body bgcolor='yellow'>  
   explanation: `<body bgcolor='yellow'>` sets the background colour of the web page to yellow, using the old HTML `bgcolor` attribute. There is no `color` attribute for this, and `background` expects an image URL, not a colour name. Note that `bgcolor` is outdated; modern pages use CSS, e.g. `<body style="background-color: yellow;">`.

38. **Which is correct to open a link in a new window/tab of the browser?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   (a) <a href="http://www.example.com" target="_blank">new window/tab</a>  
   (b) <a href="http://www.example.com" target="blank">new window/tab</a>  
   (c) <a href="http://www.example.com" target="new window">new window</a>  
   (d) None

   answer: a — <a href="http://www.example.com" target="_blank">new window/tab</a>  
   explanation: The `target="_blank"` attribute (with the underscore) tells the browser to open the link in a **new window or tab**. Without the underscore, `blank` or `new window` is treated as the *name* of a window, not the special keyword, so it is not the correct way.

   ```html
   <!DOCTYPE html>
   <html>
   <body>
     <a href="https://www.google.com" target="_blank">google</a>
     <p>Opens in a new tab</p>
   </body>
   </html>
   ```

39. **Every web page has a unique address called--------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) http  
   (b) Uniform Resource Locator  
   (c) Hypertext  
   (d) Hyperlink

   answer: b — Uniform Resource Locator  
   explanation: Every web page has a unique address called a **Uniform Resource Locator (URL)**, e.g. `https://www.example.com/index.html`. HTTP is only the protocol part of it, and hypertext/hyperlinks are linked text, not addresses.

## HTTP & Status Codes (7)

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

4. **What does HTTP status code 500 indicate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 886]*  
   (a) Bad Request  
   (b) Unauthorized Access  
   (c) Internal Server Error  
   (d) Not Found

   answer: c — Internal Server Error  
   explanation: 500 means **Internal Server Error**. Bad Request is 400, Unauthorized is 401 and Not Found is 404. The 5xx server-error codes are:

   | Code | Name | Description | Typical Cause |
   |---|---|---|---|
   | 500 | Internal Server Error | A generic catch-all error code. | The application crashed, a database connection failed, or code threw an unhandled exception. |
   | 502 | Bad Gateway | An edge or proxy server received an invalid response. | A load balancer, reverse proxy or CDN could not get a proper answer from the backend server. |
   | 503 | Service Unavailable | The server is temporarily unable to handle traffic. | The server is down for maintenance or overloaded with too many requests. |
   | 504 | Gateway Timeout | An upstream server took too long to respond. | The path between a proxy and the backend is broken, or a slow query took too long. |
   | 505 | HTTP Version Not Supported | The server refuses the requested HTTP major version. | The client uses an outdated or unrecognised protocol version. |

5. **Suppose you are using an HTML browser at a client machine C to access a static HTML webpage hosted on an HTTP server S. The page contains exactly one static embedded image, which also resides at S. Assuming no web caching, which of the following is correct when you load the webpage along with the embedded image?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943]*  
   (a) C needs to send at least 2 HTTP requests to S using two different TCP connections.  
   (b) C needs to send at least 2 HTTP requests to S, but a single TCP connection is sufficient.  
   (c) A single HTTP request is sufficient using a single TCP connection from C to S.  
   (d) A single HTTP request is sufficient without using any TCP connection from C to S.

   answer: b — C needs to send at least 2 HTTP requests to S, but a single TCP connection is sufficient.  
   explanation: Each object needs its own HTTP request: one for the HTML page and one for the embedded image, so **at least 2 requests** are needed.

   With **persistent HTTP** (the default since HTTP/1.1), both requests can be sent over the **same TCP connection**, so one connection is enough. Two connections are needed only with non-persistent HTTP, so (a) is not a requirement. HTTP always runs over TCP, so (d) is impossible.

6. **What does https mean?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) Hypertext Transfer Protocol Secure  
   (b) Hypertext Transfer Protocol System  
   (c) Hypertext Transfer Protocol Service  
   (d) Hypertext Transfer Protocol Sense

   answer: a — Hypertext Transfer Protocol Secure  
   explanation: **HTTPS** = **Hypertext Transfer Protocol Secure**. It is HTTP running over TLS/SSL, so data between the browser and the server is encrypted. It uses port 443 by default.

7. **Which of the following statements is true regarding Cookies?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) It is stored in web-client  
   (b) It is stored in server  
   (c) Each browsing time cookies become reset  
   (d) It is client-side program

   answer: a — It is stored in web-client  
   explanation: Cookies are small text files that a web server asks the browser to save on the user's device, so the site can remember information about the user (login, cart, preferences). So they are **stored in the web client** (browser). They are data, not programs, and they are not reset on every visit — they last until they expire or are deleted.

## Web Servers & CMS (6)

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

5. **Which of the following is not a web server?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Apache Tomcat  
   (b) PHP  
   (c) Jetty  
   (d) Tornado

   answer: b — PHP  
   explanation: **PHP** is a server-side scripting language, not a web server; it runs *inside* a web server such as Apache or Nginx.

   Apache Tomcat and Jetty are Java web servers / servlet containers, and Tornado is a Python web server and framework.

6. **WordPress can be called a:** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1041]*  
   (a) Static website  
   (b) Dynamic website  
   (c) Content Managed website  
   (d) E-commerce website

   answer: c — Content Managed website  
   explanation: A **Content Management System (CMS)** is software that helps users create, manage and change the content of a website without special technical knowledge. WordPress is the most popular CMS, so a WordPress site is a content-managed website.

## Scripting & JavaScript (6)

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

3. **Where can JavaScript code be placed in an HTML page?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) <head>  
   (b) <body>  
   (c) Both a and b  
   (d) None

   answer: c — Both a and b  
   explanation: JavaScript is written inside a `<script>` tag, and the `<script>` tag can be placed in the `<head>`, in the `<body>`, or in both. Scripts are often put at the end of `<body>` so the page loads first.

4. **What is the value of variable x2 after the following statement is executed in JavaScript?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*
   ```javascript
   var x2 = "3" + "4";
   ```

   (a) 34  
   (b) 7  
   (c) 0  
   (d) undefined

   answer: a — 34  
   explanation: Both `"3"` and `"4"` are strings, so `+` joins (concatenates) them instead of adding numbers. The result is the string **"34"**. You would get 7 only with numbers: `3 + 4`.

   ```html
   <p id="demo"></p>
   <script>
   var x2 = "3" + "4";
   document.getElementById("demo").innerHTML = "The value of x2 is: " + x2;
   </script>
   ```

5. **Which is the correct variable declaration in JavaScript?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   (a) var a = {'a','b','c'};  
   (b) var a = {'a' 'b' 'c'}  
   (c) var a = {"a" "b" "c"}  
   (d) None

   answer: a — var a = {'a','b','c'};  
   explanation: Option (a) is the intended answer: a variable is declared with `var`, the values are separated by **commas**, and the statement ends with a semicolon. Options (b) and (c) have no commas between the values, so they are syntax errors.

   Note: in real JavaScript a list of values is written with **square brackets**, e.g. `var a = ['a', 'b', 'c'];` (an array). Curly braces create an object, which needs `key: value` pairs.

6. **Which one does run on client side?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) PHP  
   (b) JavaScript  
   (c) ASP. NET  
   (d) None of these

   answer: b — JavaScript  
   explanation: **JavaScript** runs inside the user's browser, so it is client-side. PHP and ASP.NET run on the web server.

   | Client side | Server side |
   |---|---|
   | JavaScript, VBScript, HTML (structure), CSS (design), AJAX, jQuery | PHP, ASP.NET |

## PHP & Server-Side (6)

1. **What is the use of Client-side scripting?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 818]*  
   (a) PHP  
   (b) Java Servlet  
   (c) JavaScript  
   (d) ASP.NET

   answer: c — JavaScript  
   explanation: \*\*Client-side scripting\*\* means the script runs \*\*on the user's web browser (client)\*\* rather than on the web server. \*\*JavaScript\*\* is the most common client-side scripting language.

2. **Which of the following can be used in a JavaServer Pages (JSP) page?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   (a) HTML  
   (b) AJAX  
   (c) JSTL  
   (d) All of the above

   answer: d — All of the above  
   explanation: A JSP page is mostly **HTML** with Java code mixed in. It can include JavaScript/**AJAX** calls for the browser, and it can use the **JSTL** (JSP Standard Tag Library) tags for loops, conditions and formatting. So all of them can be used.

3. **Which of the following is a web framework built with PHP?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   (a) Laravel  
   (b) Django  
   (c) MVC  
   (d) Spring

   answer: a — Laravel  
   explanation: **Laravel** is a popular open-source PHP web framework that follows the MVC pattern. Django is a Python framework, Spring is a Java framework, and MVC is a design pattern, not a framework.

4. **What will be the output of the following PHP code?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*
   ```php
   <?php "Hello World" ?>
   ```

   (a) Error  
   (b) Hello World  
   (c) Nothing  
   (d) None of this

   answer: c — Nothing  
   explanation: The string `"Hello World"` is only written as an expression; there is no `echo` or `print` to send it to the output. PHP evaluates it and throws it away (the closing `?>` acts as the statement's semicolon), so there is no error and **nothing** is printed.

5. **Which is correct for calculating a sum in PHP?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   (a) $add = $add + 1  
   (b) $add = $add + $add + 1  
   (c) $add = $add + $add  
   (d) $add .= +1

   answer: a — $add = $add + 1  
   explanation: The book marks (d), but in PHP `.=` is the **string concatenation-assignment** operator: `$add .= 1` appends the character "1" to the end of `$add` (5 becomes "51"); it does not add numbers. (As printed, `$add. = +1` with a space is also a syntax error.) Arithmetic addition in PHP uses `+`, as in `$add = $add + 1`, which adds 1 to `$add` and stores the result back. Options (b) and (c) are also valid additions but double the value instead of adding to it.

6. **Which operator is used for joining (concatenating) two or more strings in PHP?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1044]*  
   (a) +  
   (b) *  
   (c) .  
   (d) |

   answer: c — .  
   explanation: In PHP the **dot (`.`)** operator joins strings. `+` is arithmetic addition only.

   ```php
   <?php
   $data1 = "Hello";
   $data2 = "World";
   $result = $data1 . " " . $data2;
   echo $result;
   ?>
   ```

   Output: `Hello World`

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

## Web Services & APIs (1)

1. **Which one of the following statements for REST API is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) A REST API would use a GET request to retrieve a record  
   (b) A REST API would use a DELETE request to delete a record  
   (c) The operations in a REST API can be called from many HTTP clients  
   (d) None of the above statements is false

   answer: d — None of the above statements is false  
   explanation: All three statements are true, so the answer is "None of the above statements is false". HTTP methods are an integral part of a RESTful API request and map to create, read, update and delete (CRUD): **POST** creates, **GET** reads, **PUT/PATCH** updates and **DELETE** deletes a resource. Since REST runs over plain HTTP, any HTTP client (browser, mobile app, curl, Postman) can call it.
