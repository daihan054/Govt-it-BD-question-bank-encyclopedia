<!-- TOC START -->
**Table of Contents** — 6 subtopics · 16 questions

MCQ **practice questions** for **Web Technology**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [HTML, XML & Web Fundamentals (9)](#html-xml--web-fundamentals-9)
- [CSS & Styling (2)](#css--styling-2)
- [HTTP & Status Codes (2)](#http--status-codes-2)
- [Web Application Security (1)](#web-application-security-1)
- [Web Servers & CMS (1)](#web-servers--cms-1)
- [PHP & Server-Side (1)](#php--server-side-1)

<!-- TOC END -->

---

## HTML, XML & Web Fundamentals (9)

1. **DNS is used to locate the:** *[nipu bhai mcq 472]*  
   (a) MAC address of URL  
   (b) IP address of URL  
   (c) Root domain of URL  
   (d) Domain name of a URL

   answer: b — IP address of URL  
   explanation: Domain Name Servers (DNS) maintain a directory of domain names and translate them to IP addresses. This is vital because, although domain names are easy for people to remember, computers or machines, access websites based on IP addresses.

2. **The ASCII encoding of binary data is called** *[nipu bhai mcq 491]*  
   (a) base 64 encoding  
   (b) base 32 encoding  
   (c) base 16 encoding  
   (d) base 8 encoding

   answer: a — base 64 encoding  
   explanation: Base64 is used commonly in a number of applications including email via MIME, and storing complex data in XML. Problem with sending normal binary data to a network is that bits can be misinterpreted by underlying protocols, produce incorrect data at receiving node and that is why we use this code.

3. **______ is a code injecting method used for attacking the database of a system website.** *[nipu bhai mcq 510]*  
   (a) HTML injection  
   (b) SQL Injection  
   (c) Malicious code injection  
   (d) XML Injection

   answer: b — SQL Injection  
   explanation: SQLi (Structured Query Language Injection) is a popular attack where SQL code is targeted or injected for breaking the web application having SQL vulnerabilities. This allows the attacker to run malicious code and take access to the database of that server.

4. **What is the output of the following code?** *[nipu bhai mcq 722]*  
   ```c
   #include <stdio.h>
   int main() {
   int a[10] = {10, 11, 12, 13, 14, 15, 16, 17, 18, 19};
   int *b = a + 4;
   int *c = &(a[4]);
   printf("%d %d %d", *b, *c, b == c);
   return 0;
   }
   ```

   (a) 14 14 1  
   (b) 14 14 0  
   (c) 4 4 1  
   (d) Compilation error

   answer: a — 14 14 1  
   explanation: \*\*Solution :\*\* \*\*Array a[10]\*\* | Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | |---|---|---|---|---|---|---|---|---|---|---| | Value | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | | Address | 1000 | 1004 | 1008 | 1012 | 1016 | 1020 | 1024 | 1028 | 1032 | 1036 | | Pointer b | | Pointer c | |---|---|---| | Stores Address: 1016<br>Points to: a[4]<br>Reason: b = a + 4 | Both b and c hold the same address (1016) and point to a[4]. | Stores Address: 1016<br>Points to: a[4]<br>Reason: c = &(a[4]) | \*\*Note:\*\* a + 4 and &a[4] both represent the address of a[4], not the value 4. Here, a + 4 means address of a[4] So, b = a + 4 means b points to a[4] . Also, c = &(a[4]) directly means c points to a[4]. So both b and c point to the same array element. Now, a[4] = 14 Therefore, \\*b = 14 and \\*c = 14 Since both pointers store the same address, b == c is true. In C, true is printed as 11. ∴ Output : 14 14 1

5. **HTML stands for?** *[nipu bhai mcq 752]*  
   (a) Hyper Text Markup Language  
   (b) High Text Markup Language  
   (c) Hyper Tabular Markup Language  
   (d) None of these

   answer: a — Hyper Text Markup Language  
   explanation: HTML stands for Hyper Text Markup Language. It marks up the content of a page with tags that tell the browser how the parts are structured and how they link to other pages.

6. **Which of the following statements is not correct ?** *[nipu bhai mcq 753]*  
   (a) HTML is not screen precise formatting language.  
   (b) HTML does not specify a logic.  
   (c) DHTML is used for developing highly interactive web pages.  
   (d) HTML is a programming language.

   answer: d — HTML is a programming language.  
   explanation: HTML is a markup language, not a programming language — it has no variables, no conditionals and no loops, so it cannot express logic. The other three statements are correct.

7. **How can you open a link in a new browser window?** *[nipu bhai mcq 753]*  
   (a) \< a href = "url" target = "new">  
   (b) \<a href = "url" target= "_blank">  
   (c) \<a href = "url".new>  
   (d) \<a href = "url" target ="open">

   answer: b — \<a href = "url" target= "_blank">  
   explanation: Setting target="_blank" tells the browser to open the linked document in a new window or tab: <a href="url" target="_blank">. Values like "new" or "open" are not standard targets.

8. **What i s the correct HTML for adding a background color?** *[nipu bhai mcq 753]*  
   (a) \<background>yellow\<Background>  
   (b) \<body color = "yellow">  
   (c) \<body bg color = "yellow">  
   (d) \<body bg ="yellow">

   answer: c — \<body bg color = "yellow">  
   explanation: The old HTML way of colouring a page is the bgcolor attribute of the body tag: <body bgcolor="yellow">. (In modern pages this is done with CSS instead, for example body { background-color: yellow; }.)

9. **The web standard allows programmers on many different computer platforms to dispersed format and display the information server. These programs are called** *[nipu bhai mcq 753]*  
   (a) Web Browsers  
   (b) HTML  
   (c) Internet Explorer  
   (d) None of these

   answer: a — Web Browsers  
   explanation: The web browser is the program that reads the standard page description and renders it, so the same page can be displayed on many different computer platforms. HTML is the format; the browser is what does the formatting and display.

## CSS & Styling (2)

1. **What is a bootstrap program?** *[nipu bhai mcq 544]*  
   (a) It is the first code that is executed when the computer system is started  
   (b) It is the program that helps in restarting the system  
   (c) It is just a simple program like we have other programs in a system  
   (d) None

   answer: a — It is the first code that is executed when the computer system is started  
   explanation: It is the first code that is executed when the computer system is started; it is stored in computer hardware.

2. **Bootstrap loader is always stored in** *[nipu bhai mcq 573]*  
   (a) Cache  
   (b) ROM  
   (c) RAM  
   (d) Disk

   answer: b — ROM  
   explanation: A bootstrap loader is a program that resides the computer's ROM or other non-volatile memo. It is automatically executed by the processo when turning on the computer.

## HTTP & Status Codes (2)

1. **Compromising a user's session for exploiting the user's data and do malicious activities or misuse user's credentials is called ______** *[nipu bhai mcq 513]*  
   (a) Session Hijacking  
   (b) Session Fixation  
   (c) Cookie stuffing  
   (d) Session Spying

   answer: a — Session Hijacking  
   explanation: Session hijacking is an attack where a user session is taken over by an attacker. A session starts when you log into a service, for example your banking application, and ends when you log out. The attack relies on the attacker's knowledge of your session cookie, so it is also called cookie hijacking or cookie side-jacking. Although any computer session could be hijacked, session hijacking most commonly applies to browser sessions and web applications.

2. **Match List-I with List-II** *[nipu bhai mcq 759]*  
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

## Web Application Security (1)

1. **This attack can be deployed by injection a malicious code in a website's comment section. What is "this" attack referred to here?** *[nipu bhai mcq 512]*  
   (a) SQL injection  
   (b) HTML Injection  
   (c) Cross Site Scripting (XSS)  
   (d) Cross Site Request Forgery (XSRF)

   answer: c — Cross Site Scripting (XSS)  
   explanation: XSS attack can be infused by putting the malicious code (which gets automatically run) in any comment section or feedback section of any webpage (usually a blogging page). This can hamper the reputation of a site and the attacker may place any private data or personal credentials.

## Web Servers & CMS (1)

1. **An attacker scans large numbers of websites looking for a common vulnerable CMS plugin rather than selecting one particular organization. This is best described as:** *[nipu bhai mcq 514]*  
   (a) Targeted attack  
   (b) Non-targeted website attack  
   (c) Insider attack  
   (d) Physical attack

   answer: b — Non-targeted website attack  
   explanation: Scanning many sites for one common vulnerable plugin, with no particular victim in mind, is a non-targeted website attack. A targeted attack picks the organisation first and then looks for a way in.

## PHP & Server-Side (1)

1. **____ is the common language for AI.** *[nipu bhai mcq 690]*  
   (a) Lisp  
   (b) Python  
   (c) PHP  
   (d) Java

   answer: b — Python  
   explanation: Python .is widely used in AI due to its simplicity, extensive libraries (such as TensorFlow, PyTorch, and Scikit-learn), and strong community support.
