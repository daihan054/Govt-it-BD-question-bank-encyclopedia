<!-- TOC START -->
**Table of Contents** — 1 subtopics · 11 questions

MCQ **practice questions** for **Web Technology** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [HTML, XML & Web Fundamentals (11)](#html-xml--web-fundamentals-11)

<!-- TOC END -->

---

## HTML, XML & Web Fundamentals (11)

1. **Which of the following is a container?** *[nipu bhai mcq 753]*  
   (a) \<SELECT>  
   (b) \<BODY>  
   (c) \<INPUT>  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** `<SELECT>` and `<BODY>` are both container tags, because each one has an opening tag, some content, and a closing tag.

   HTML tags come in two kinds. A **container tag** (also called a paired tag) wraps content between an opening tag and a closing tag, like `<body> ... </body>`. An **empty tag** (also called a void element) has only an opening tag and no content inside it, like `<br>` or `<input>`.

   - `<body>` holds everything you see on the page and is closed with `</body>`.
   - `<select>` makes a drop-down list. It holds `<option>` items and must be closed with `</select>`. Both its start and end tags are required.

   ```html
   <select name="city">
     <option>Dhaka</option>
     <option>Khulna</option>
   </select>
   ```

   **Why the other options are wrong:**

   - (a) alone is incomplete, because `<BODY>` is also a container.
   - (b) alone is incomplete, because `<SELECT>` is also a container.
   - (c) `<INPUT>` is an empty tag. It has no closing tag and gets its behaviour from attributes such as `type` and `name`.

   **Remember for the exam:**

   | Container (paired) tags | Empty (void) tags |
   |---|---|
   | `<html>`, `<head>`, `<title>`, `<body>` | `<br>`, `<hr>` |
   | `<p>`, `<b>`, `<i>`, `<h1>`–`<h6>` | `<img>`, `<input>` |
   | `<ol>`, `<ul>`, `<li>`, `<table>` | `<meta>`, `<link>` |
   | `<a>`, `<div>`, `<form>`, `<select>`, `<textarea>` | `<source>`, `<area>`, `<col>` |

   - A container tag can hold other tags, even empty ones: `<p>Hello<br>World</p>`.
   - If you forget a container's closing tag, the layout can break. An empty tag has nothing to close.

   </blockquote>
   </details>

2. **Which of the following tag is used to mark the beginning of a paragraph ?** *[nipu bhai mcq 753]*  
   (a) \<TD>  
   (b) \<br>  
   (c) \<P>  
   (d) \<TR>

   answer: c — \<P>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `<P>`.** The `<p>` tag starts a paragraph, and `</p>` ends it.

   A **paragraph** is a block of text. When the browser sees `<p>`, it starts the text on a new line and adds some empty space above and below the block. HTML tags are not case-sensitive, so `<P>` and `<p>` mean the same thing.

   ```html
   <p>This is the first paragraph.</p>
   <p>This is the second paragraph.</p>
   ```

   **Why the other options are wrong:**

   - (a) `<TD>` means *table data*. It makes one cell inside a table row.
   - (b) `<br>` is a line break. It only moves the text to the next line and does not create a new paragraph. It is an empty tag with no closing tag.
   - (d) `<TR>` means *table row*. It makes one row of a table.

   **Remember for the exam:**

   | Tag | Use |
   |---|---|
   | `<p>` | Paragraph |
   | `<br>` | Line break (empty tag) |
   | `<hr>` | Horizontal line (empty tag) |
   | `<pre>` | Preformatted text: keeps spaces and line breaks as typed |
   | `<table>`, `<tr>`, `<td>`, `<th>` | Table, row, data cell, header cell |
   | `<h1>`–`<h6>` | Headings, `<h1>` is the largest |

   </blockquote>
   </details>

3. **The attribute of \<form> tag** *[nipu bhai mcq 753]*  
   (a) Method  
   (b) Action  
   (c) Both (a)&(b  
   (d) None of these

   answer: c — Both (a)&(b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) & (b).** `method` and `action` are both attributes of the `<form>` tag.

   A **form** collects input from the user, such as a name or a password, and sends it to a server. An **attribute** is extra information written inside the opening tag. Two form attributes decide how the data is sent:

   - `action` gives the URL (address) of the server program that receives the data.
   - `method` gives the HTTP method used to send it, usually `GET` or `POST`.

   ```html
   <form action="/login.php" method="post">
     <input type="text" name="user">
     <input type="submit" value="Login">
   </form>
   ```

   **Why the other options are wrong:**

   - (a) and (b) alone are each only half the answer, because the form tag has both attributes.
   - (d) is wrong because both listed attributes are valid.

   **Remember for the exam:**

   | | GET | POST |
   |---|---|---|
   | Where the data goes | Added to the URL (`?user=abc`) | Inside the request body |
   | Visible in the address bar? | Yes | No |
   | Size limit | Small (URL length limit) | Much larger |
   | Can be bookmarked? | Yes | No |
   | Good for | Search, simple queries | Passwords, file uploads |

   - If `method` is not written, the default is `GET`.
   - Other form attributes: `name`, `target`, `enctype` (use `multipart/form-data` for file uploads), `autocomplete`.

   </blockquote>
   </details>

4. **www is based on which model?** *[nipu bhai mcq 753]*  
   (a) Local-server  
   (b) Client-server  
   (c) 3-tier  
   (d) None of these

   answer: b — Client-server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Client-server.** On the World Wide Web, a browser (the client) asks for a page, and a web server sends the page back.

   The **client-server model** splits work between two sides. The **client** asks for a service. The **server** provides it. On the Web:

   - Step 1: You type a URL. Your browser (the client) sends an HTTP request to the web server.
   - Step 2: The web server finds the page and sends back an HTTP response, usually an HTML file.
   - Step 3: The browser reads the HTML and shows the page on your screen.

   The client and the server can be on different machines with different operating systems. They only need to follow the same protocol, HTTP.

   **Why the other options are wrong:**

   - (a) "Local-server" is not a standard model of the Web. Web pages come from remote servers over the Internet.
   - (c) 3-tier (presentation, application logic, database) is a way to build some web applications. It is still a form of client-server design, so it is not the basic model of the WWW.
   - (d) is wrong because (b) is correct.

   **Remember for the exam:**

   - WWW was invented by **Tim Berners-Lee** at **CERN** in **1989**.
   - The three building blocks of the Web: **HTML** (page language), **HTTP** (transfer protocol), **URL** (address of a resource).
   - Web client = browser (Chrome, Firefox). Web server = Apache, Nginx, IIS.
   - Default ports: HTTP 80, HTTPS 443.
   - The Internet is the network; the WWW is one service that runs on it.

   </blockquote>
   </details>

5. **Which of the tag is used to creates a number list?** *[nipu bhai mcq 753]*  
   (a) \<LI>  
   (b) \<OL>  
   (c) \<LI> and \<OL>  
   (d) None of these

   answer: c — \<LI> and \<OL>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `<LI>` and `<OL>`.** A numbered list is built with the `<ol>` tag, and each item inside it is written with an `<li>` tag.

   An **ordered list** is a list where the order of items matters, so the browser puts a number in front of each item. Two tags work together:

   - `<ol>` (*ordered list*) is the container that tells the browser "number these items".
   - `<li>` (*list item*) marks each single item.

   ```html
   <ol>
     <li>Boot the computer</li>
     <li>Open the browser</li>
     <li>Type the URL</li>
   </ol>
   ```

   The browser shows 1, 2 and 3 in front of the items. Some books give `<OL>` alone as the answer, because `<OL>` is the tag that adds the numbering. But a list with no `<LI>` has no items, so this question expects both tags.

   **Why the other options are wrong:**

   - (a) `<LI>` alone only makes an item. It is also used in bullet lists, so by itself it does not mean "numbered".
   - (d) is wrong because (c) is correct.

   **Remember for the exam:**

   | Tag | List type | Default marker |
   |---|---|---|
   | `<ol>` | Ordered (numbered) list | 1, 2, 3 |
   | `<ul>` | Unordered list | Bullet (disc) |
   | `<dl>`, `<dt>`, `<dd>` | Description list: list, term, description | No marker |

   - `<ol type="A">`, `type="a"`, `type="I"`, `type="i"` change the numbering to letters or Roman numerals.
   - `<ol start="5">` starts counting from 5; `<ol reversed>` counts down.

   </blockquote>
   </details>

6. **How can you make an e-mail link?** *[nipu bhai mcq 753]*  
   (a) \<mail href +"xxx@y.com">  
   (b) \<a href ="mail to: xxx@y.com">  
   (c) \<a href = "xxx@y.com">  
   (d) Both (b) and (c)

   answer: b — \<a href ="mail to: xxx@y.com">  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b).** An e-mail link is an ordinary anchor tag whose `href` uses the `mailto:` scheme. The correct code is `<a href="mailto:xxx@y.com">`.

   Note: the option prints `mail to:` with a space. The real keyword is `mailto:` written as one word. Option (b) is still the only one that uses this idea.

   A **link** in HTML is made with the `<a>` (*anchor*) tag, and its `href` attribute says where the link goes. The part before the colon is the **scheme**. It tells the browser what kind of link it is. `http:` opens a web page. `mailto:` opens the user's e-mail program with a new message already addressed.

   ```html
   <a href="mailto:xxx@y.com">Send me an e-mail</a>
   <a href="mailto:xxx@y.com?subject=Hello&cc=boss@y.com">Mail with subject</a>
   ```

   **Why the other options are wrong:**

   - (a) There is no `<mail>` tag in HTML, and `href +=` is not valid syntax.
   - (c) Without `mailto:`, the browser treats `xxx@y.com` as a file or page name in the current folder, so the link is broken.
   - (d) is wrong because (c) is wrong.

   **Remember for the exam:**

   - Extra fields go after `?` and are joined with `&`: `subject`, `body`, `cc`, `bcc`.
   - Several recipients are separated by commas: `mailto:a@x.com,b@x.com`.
   - A phone link uses `tel:`, for example `<a href="tel:+8801700000000">`.
   - An image link: put `<img>` inside `<a>`. A page link: `<a href="https://...">`.

   </blockquote>
   </details>

7. **HTML stands for?** *[nipu bhai mcq 752]*  
   (a) Hyper Text Markup Language  
   (b) High Text Markup Language  
   (c) Hyper Tabular Markup Language  
   (d) None of these

   answer: a — Hyper Text Markup Language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Hyper Text Markup Language.** HTML is the standard language used to build the structure of web pages.

   - **Hyper Text** means text that contains links to other pages. You click a link and move to another document.
   - **Markup** means the content is marked with **tags**, like `<p>` or `<h1>`, that tell the browser what each part is: a heading, a paragraph, an image, and so on.
   - **Language** means it has fixed rules (syntax) that browsers understand.

   **Why the other options are wrong:**

   - (b) "High Text" and (c) "Hyper Tabular" are made-up expansions.
   - (d) is wrong because (a) is correct.

   **Remember for the exam:**

   | Term | Full form |
   |---|---|
   | HTML | Hyper Text Markup Language |
   | HTTP | Hyper Text Transfer Protocol |
   | XML | eXtensible Markup Language |
   | XHTML | eXtensible Hyper Text Markup Language |
   | DHTML | Dynamic HTML |
   | CSS | Cascading Style Sheets |
   | URL | Uniform Resource Locator |

   - HTML was created by **Tim Berners-Lee** (1991). The current version is **HTML5**.
   - HTML files are saved as `.html` or `.htm`.
   - HTML is a markup language, not a programming language.

   </blockquote>
   </details>

8. **Which of the following statements is not correct ?** *[nipu bhai mcq 753]*  
   (a) HTML is not screen precise formatting language.  
   (b) HTML does not specify a logic.  
   (c) DHTML is used for developing highly interactive web pages.  
   (d) HTML is a programming language.

   answer: d — HTML is a programming language.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) HTML is a programming language.** This statement is not correct. HTML is a *markup* language, not a programming language.

   A **programming language** (like C or Java) can make decisions and repeat work. It has variables, conditions (`if`) and loops (`for`, `while`). A **markup language** only describes content. It tells the browser "this is a heading" or "this is a list". HTML has no variables, no conditions and no loops, so it cannot express logic or calculate anything.

   **Why the other statements are correct (so they are not the answer):**

   - (a) HTML is not a screen-precise formatting language. HTML only gives the structure. The exact look depends on the browser, screen size and CSS, so you cannot control every pixel with HTML alone.
   - (b) HTML does not specify logic. That is true, as explained above. Logic is added with a scripting language such as JavaScript.
   - (c) DHTML is used for developing highly interactive web pages. That is true. DHTML (Dynamic HTML) is not a separate language. It is a mix of HTML, CSS, JavaScript and the DOM that lets a page change after it has loaded.

   **Remember for the exam:**

   | Language | Type | Job |
   |---|---|---|
   | HTML | Markup | Structure of the page |
   | CSS | Style sheet | Look: colours, fonts, layout |
   | JavaScript | Scripting / programming | Behaviour and logic on the client |
   | PHP, Python, Java | Programming | Logic on the server |
   | XML | Markup | Store and carry data, user-defined tags |

   - **DOM** (Document Object Model) is the tree of page elements that JavaScript can change.

   </blockquote>
   </details>

9. **How can you open a link in a new browser window?** *[nipu bhai mcq 753]*  
   (a) \< a href = "url" target = "new">  
   (b) \<a href = "url" target= "_blank">  
   (c) \<a href = "url".new>  
   (d) \<a href = "url" target ="open">

   answer: b — \<a href = "url" target= "_blank">  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) `<a href="url" target="_blank">`.** The value `_blank` of the `target` attribute opens the link in a new browser window or tab.

   The `target` attribute of the `<a>` tag tells the browser *where* to open the linked page. Its special values start with an underscore (`_`). `_blank` means "open in a new, empty window or tab". Modern browsers usually open a new tab.

   ```html
   <a href="https://www.example.com" target="_blank" rel="noopener noreferrer">Open in new tab</a>
   ```

   The `rel="noopener noreferrer"` part is a safety habit. It stops the new page from getting control over the page that opened it.

   **Why the other options are wrong:**

   - (a) `target="new"` is not a reserved value. The browser treats `new` as the name of a window. The first click opens a window named "new", and later clicks reuse that same window instead of opening a fresh one.
   - (c) `"url".new` is not valid HTML syntax.
   - (d) `target="open"` is not a reserved value either. It also just names a window.

   **Remember for the exam:**

   | `target` value | Where the link opens |
   |---|---|
   | `_blank` | New window or tab |
   | `_self` | Same window or frame (this is the **default**) |
   | `_parent` | Parent frame |
   | `_top` | Full body of the window, leaving all frames |
   | *framename* | A named frame or window |

   </blockquote>
   </details>

10. **What i s the correct HTML for adding a background color?** *[nipu bhai mcq 753]*  
   (a) \<background>yellow\<Background>  
   (b) \<body color = "yellow">  
   (c) \<body bg color = "yellow">  
   (d) \<body bg ="yellow">

   answer: c — \<body bg color = "yellow">  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c).** The old HTML way to colour a page is the `bgcolor` attribute of the `<body>` tag: `<body bgcolor="yellow">`.

   Note: the option prints `bg color` with a space. The real attribute name is `bgcolor` written as one word. Option (c) is still the only option that uses this attribute.

   **bgcolor** means *background colour*. It sets the colour behind all the content of the page. Its value can be a colour name (`yellow`), a hex code (`#FFFF00`) or an RGB value.

   ```html
   <body bgcolor="yellow">
     <p>This page has a yellow background.</p>
   </body>
   ```

   `bgcolor` is **not supported in HTML5**. It is deprecated, which means it is old and should not be used in new pages. Most browsers still show it. The modern way is the CSS `background-color` property:

   ```html
   <body style="background-color: yellow;">
   ```

   **Why the other options are wrong:**

   - (a) There is no `<background>` tag in HTML. The closing tag is also written wrongly (no `/`).
   - (b) `color` on the body sets nothing useful. `color` is about text colour; the old body attribute for text colour was `text`.
   - (d) `bg` is not an HTML attribute.

   **Remember for the exam:**

   | Old `<body>` attribute | What it sets | CSS replacement |
   |---|---|---|
   | `bgcolor` | Background colour | `background-color` |
   | `background` | Background image | `background-image` |
   | `text` | Text colour | `color` |
   | `link`, `vlink`, `alink` | Link, visited link, active link colour | `a:link`, `a:visited`, `a:active` |

   - `bgcolor` also worked on `<table>`, `<tr>` and `<td>`.

   </blockquote>
   </details>

11. **The web standard allows programmers on many different computer platforms to dispersed format and display the information server. These programs are called** *[nipu bhai mcq 753]*  
   (a) Web Browsers  
   (b) HTML  
   (c) Internet Explorer  
   (d) None of these

   answer: a — Web Browsers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Web Browsers.** A web browser is the program that fetches web pages from a server and formats and displays them on the user's computer.

   A **web browser** is client software for using the World Wide Web. Because the Web follows open standards (HTML, HTTP, URL), any browser on any platform, such as Windows, Linux, macOS or Android, can read the same page and show it correctly. The browser:

   - Step 1: sends an HTTP request to the web server for the page,
   - Step 2: receives the HTML file (plus images, CSS and scripts),
   - Step 3: reads the HTML and *renders* it, which means it draws the formatted page on the screen.

   The part of a browser that turns HTML and CSS into the visible page is called the **rendering engine** (for example Blink in Chrome, Gecko in Firefox, WebKit in Safari).

   **Why the other options are wrong:**

   - (b) HTML is the *language* the page is written in, not the program that displays it.
   - (c) Internet Explorer is just one example of a web browser, not the general name for these programs.
   - (d) is wrong because (a) is correct.

   **Remember for the exam:**

   | Browser | Maker |
   |---|---|
   | Mosaic (first popular graphical browser, 1993) | NCSA |
   | WorldWideWeb / Nexus (first browser, 1990) | Tim Berners-Lee |
   | Netscape Navigator | Netscape |
   | Internet Explorer, Edge | Microsoft |
   | Chrome | Google |
   | Firefox | Mozilla |
   | Safari | Apple |

   - Browser = client side. Web server (Apache, Nginx, IIS) = server side.

   </blockquote>
   </details>
