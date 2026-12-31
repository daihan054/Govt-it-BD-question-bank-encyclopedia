<!-- TOC START -->
**Table of Contents** — 7 subtopics · 84 questions

- [HTML, XML & Web Fundamentals (29)](#html-xml--web-fundamentals-29)
- [PHP & Server-Side (12)](#php--server-side-12)
- [Scripting & JavaScript (11)](#scripting--javascript-11)
- [Web Services & APIs (11)](#web-services--apis-11)
  - [REST APIs & Message Formats (10)](#rest-apis--message-formats-10)
  - [Web Application Security (1)](#web-application-security-1)
- [HTTP & Status Codes (11)](#http--status-codes-11)
- [Full Stack & Web Servers (8)](#full-stack--web-servers-8)
  - [Web Servers & CMS (4)](#web-servers--cms-4)
  - [Cisco Telephony/Server Platforms (4)](#cisco-telephonyserver-platforms-4)
- [CSS & Styling (2)](#css--styling-2)

<!-- TOC END -->

---

## HTML, XML & Web Fundamentals (29)

1. **Which HTML tag is used to create a hyperlink?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 768]*  
   (a) \<link>  
   (b) \<a>  
   (c) \<href>  
   (d) \<url>

   answer: b — \<a>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) \<a>.** The `<a>` tag, called the *anchor* tag, creates a hyperlink. Its `href` attribute holds the address the link goes to.

   A *hyperlink* is clickable text or an image that takes the user to another page, another part of the same page, a file or an email address. In HTML you write it like this:

   ```html
   <a href="https://www.example.com">Visit Example</a>
   ```

   The text between `<a>` and `</a>` is what the user clicks. The value of `href` (short for *hypertext reference*) is where the browser goes.

   Why the other options are wrong:

   - **(a) \<link>** — a real tag, but it goes in the `<head>` and connects an outside resource, such as a CSS file or a favicon, to the page. The user never clicks it.
   - **(c) \<href>** — there is no such tag. `href` is an *attribute* of `<a>` and `<link>`.
   - **(d) \<url>** — there is no such tag in HTML.

   **Remember for the exam**

   | Item | What it is | Use |
   |---|---|---|
   | `<a>` | tag | clickable hyperlink |
   | `href` | attribute | destination URL of the link |
   | `target="_blank"` | attribute | opens the link in a new tab/window |
   | `<link>` | tag (in `<head>`) | attaches CSS, icons |
   | `mailto:` | URL scheme in `href` | opens an email client |
   | `#id` in `href` | fragment | jumps to a part of the same page |

   </blockquote>
   </details>

2. **Which one of the following is the full form of URL?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Uniform Resource Locator  
    খ) Uniform Resource Link  
    গ) Uniform Reference Link  
    ঘ) Uniform Record Locator

   answer: ক — Uniform Resource Locator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Uniform Resource Locator.** URL is short for *Uniform Resource Locator*, the address of a resource on the web.

   A *resource* is anything the web can serve: a web page, an image, a video or a file. The URL tells the browser two things: **how** to fetch it (the protocol) and **where** it is (the server and the path). For example, in `https://www.example.com/docs/index.html`:

   - `https` is the *scheme* (protocol),
   - `www.example.com` is the *host* (domain name of the server),
   - `/docs/index.html` is the *path* to the file on that server.

   Why the other options are wrong:

   - **Uniform Resource Link** — not a real expansion; "Link" is wrong.
   - **Uniform Reference Link** — mixes up two wrong words.
   - **Uniform Record Locator** — "Record" is wrong; the word is "Resource".

   **Remember for the exam**

   - **URI** = Uniform Resource *Identifier* — the general name for any string that identifies a resource.
   - **URL** = a URI that also says where the resource is and how to reach it.
   - **URN** = Uniform Resource *Name* — names a resource without saying where it is (e.g. `urn:isbn:...`).
   - Every URL is a URI, but not every URI is a URL.
   - Full URL parts: `scheme://host:port/path?query#fragment`.

   </blockquote>
   </details>

3. **What does DOM stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) Data Object Model  
   (b) Document Object Model  
   (c) Digital Object Model  
   (d) Document Operation Model

   answer: b — Document Object Model  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Document Object Model.** The DOM is how the browser represents a loaded web page in memory: as a tree of objects that programs (usually JavaScript) can read and change.

   When the browser reads an HTML file, it builds a tree. The `document` sits at the top, `<html>` is its root element, and `<head>` and `<body>` are its children, and so on down to every paragraph and piece of text. Each piece of this tree is called a *node*. Because each node is an object, JavaScript can find it and change it, for example:

   ```javascript
   document.getElementById("title").textContent = "Hello";
   ```

   The page on screen updates at once, without reloading. That is what makes web pages interactive.

   Why the other options are wrong:

   - **(a) Data Object Model**, **(c) Digital Object Model**, **(d) Document Operation Model** — none of these are real expansions. The "D" is *Document*, and the "O" is *Object*.

   **Remember for the exam**

   - The DOM is a W3C/WHATWG standard; it is language-independent, but JavaScript uses it most.
   - Main node types: **document**, **element**, **attribute**, **text**, **comment**.
   - Common methods: `getElementById()`, `querySelector()`, `createElement()`, `appendChild()`.
   - **BOM** (Browser Object Model) = objects for the browser window itself (`window`, `location`, `history`), not for the page content.
   - **Virtual DOM** = a lightweight copy of the DOM kept by libraries such as React to make updates faster.

   </blockquote>
   </details>

4. **What does a WebSocket connection support?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791]*  
   (a) One-way file storage  
   (b) Persistent two-way communication  
   (c) Static HTML only  
   (d) IP address allocation

   answer: b — Persistent two-way communication  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Persistent two-way communication.** A WebSocket is one long-lived connection over which the client and the server can both send messages at any time.

   Normal HTTP works like asking questions: the client sends a request, the server sends one response, and that exchange is over. The server cannot start talking on its own. A *WebSocket* fixes this. The client starts with a normal HTTP request that asks to *upgrade* the connection. When the server agrees, the same TCP connection stays open, and from then on both sides can push messages whenever they want. This is called *full-duplex* communication (both directions at the same time). It is ideal for chat apps, live scores, online games and stock tickers.

   ![Client and server do a WebSocket handshake, then keep one persistent connection open for messages in both directions](images/web-technology-websocket-handshake-persistent-connection.webp)
   *Figure: WebSocket handshake followed by a persistent, bidirectional connection. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) One-way file storage** — WebSocket is a communication protocol, not storage, and it is two-way.
   - **(c) Static HTML only** — WebSocket carries any text or binary messages, and it is used for live, changing data.
   - **(d) IP address allocation** — that is the job of DHCP, not WebSocket.

   **Remember for the exam**

   | Feature | HTTP | WebSocket |
   |---|---|---|
   | Direction | request → response | full-duplex (both ways) |
   | Connection | usually short / per request | one persistent connection |
   | Who can start a message | only the client | client or server |
   | URL scheme | `http://`, `https://` | `ws://`, `wss://` |
   | Standard | RFC 9110 family | RFC 6455 |

   - Default ports are the same as HTTP: 80 for `ws`, 443 for `wss`.
   - Starts with the HTTP `Upgrade: websocket` header; the server replies `101 Switching Protocols`.

   </blockquote>
   </details>

5. **Which markup language is primarily used to create the structure of a web page?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 807]*  
   (a) CSS  
   (b) JavaScript  
   (c) HTML  
   (d) PHP

   answer: c — HTML  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) HTML.** HTML (HyperText Markup Language) is the markup language that builds the *structure* of a web page: headings, paragraphs, lists, links, images, tables and forms.

   A *markup language* uses tags to label parts of a document, such as `<h1>` for a heading or `<p>` for a paragraph. It does not do calculations or make decisions. The browser reads these tags and knows what each part of the page is. Think of a web page like a house: HTML is the frame and walls, CSS is the paint and decoration, and JavaScript is the electricity that makes things move.

   Why the other options are wrong:

   - **(a) CSS** (Cascading Style Sheets) — controls the *look*: colours, fonts, spacing and layout. It is a style sheet language, not the structure.
   - **(b) JavaScript** — a programming language that adds *behaviour* and interactivity, such as responding to clicks.
   - **(d) PHP** — a server-side scripting language. It runs on the web server and usually *produces* HTML, but it is not a markup language.

   **Remember for the exam**

   | Technology | Kind | Role | Runs on |
   |---|---|---|---|
   | HTML | markup language | structure / content | browser |
   | CSS | style sheet language | presentation | browser |
   | JavaScript | programming (scripting) language | behaviour | browser (and Node.js) |
   | PHP | server-side scripting language | dynamic pages, database work | web server |
   | XML | markup language | storing and carrying data | anywhere |

   - HTML was created by **Tim Berners-Lee** (1991); the current standard is the WHATWG *HTML Living Standard*, usually called HTML5.

   </blockquote>
   </details>

6. **Which HTML tag is used to create a hyperlink (link) to another web page?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 807]*  
   (a) \<img>  
   (b) \<a>  
   (c) \<link>  
   (d) \<href>

   answer: b — \<a>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) \<a>.** The anchor tag `<a>`, with its `href` attribute, makes a hyperlink to another web page.

   ```html
   <a href="https://www.example.com/about.html">About us</a>
   ```

   The words "About us" appear as a clickable link. Clicking them loads the page written in `href`. The same tag can also link to a section of the same page (`href="#contact"`), to an email address (`href="mailto:x@y.com"`) or to a file.

   Why the other options are wrong:

   - **(a) \<img>** — shows an image. It is not a link by itself (you can wrap it inside `<a>` to make a clickable picture).
   - **(c) \<link>** — sits in the `<head>` and attaches outside resources, such as a CSS file. Users cannot click it.
   - **(d) \<href>** — not a tag at all. `href` is an *attribute* used inside `<a>` or `<link>`.

   **Remember for the exam**

   - `<a>` = anchor; `href` = hypertext reference (the destination).
   - `target="_blank"` opens the link in a new tab or window.
   - `<link rel="stylesheet" href="style.css">` = attach CSS (in `<head>`).
   - `<img src="photo.jpg" alt="...">` = image; `src` gives the file, `alt` gives text if the image cannot load.
   - A clickable image: `<a href="page.html"><img src="pic.png" alt="pic"></a>`.

   </blockquote>
   </details>

7. **Which of the following tags is used to define an image in HTML?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 867]*  
   (a) \<img>  
   (b) \<image>  
   (c) \<picture>  
   (d) \<src>

   answer: a — \<img>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) \<img>.** The `<img>` tag puts an image on a web page. Its `src` attribute gives the location of the image file.

   ```html
   <img src="image.jpg" alt="A red rose" width="300">
   ```

   - `src` (source) — the path or URL of the image file.
   - `alt` (alternative text) — text shown if the image cannot load. Screen readers also read it aloud for blind users.
   - `<img>` is an *empty* (void) element: it has no closing tag.

   Why the other options are wrong:

   - **(b) \<image>** — not a valid HTML element (it exists only inside SVG). Browsers just treat it as `<img>` to forgive the mistake, but the correct tag is `<img>`.
   - **(c) \<picture>** — a real HTML5 tag, but it is a *wrapper*. It holds several `<source>` choices plus one `<img>`, so the browser can pick the best image for the screen. The image itself is still defined by `<img>`.
   - **(d) \<src>** — not a tag. `src` is an attribute.

   **Remember for the exam**

   | Tag | Use |
   |---|---|
   | `<img>` | single image (void element, needs `src`) |
   | `<picture>` + `<source>` | choose among several image versions |
   | `<figure>` + `<figcaption>` | image with a caption |
   | `<map>` + `<area>` | clickable regions on an image (image map) |
   | `<video>`, `<audio>` | HTML5 media elements |

   - Common image formats on the web: JPEG, PNG, GIF, WebP, SVG.

   </blockquote>
   </details>

8. **Which is not a programming language?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 870]*  
   (a) Python  
   (b) Java  
   (c) HTML  
   (d) C + +

   answer: c — HTML  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) HTML.** HTML is a *markup language*, not a programming language. It describes the structure of a page, but it cannot compute or make decisions.

   A *programming language* lets you write instructions that the computer carries out: store values in variables, repeat work with loops, and choose between paths with `if`–`else`. Python, Java and C++ all have these features. HTML has none of them. It only labels content with tags, such as `<h1>` for a heading and `<p>` for a paragraph, and the browser displays it.

   Why the other options are wrong:

   - **(a) Python** — a high-level, general-purpose programming language.
   - **(b) Java** — an object-oriented programming language that runs on the JVM.
   - **(d) C++** — a programming language that adds object-oriented features to C.

   **Remember for the exam**

   | Not programming languages | Kind |
   |---|---|
   | HTML | markup language |
   | XML | markup language (for data) |
   | CSS | style sheet language |
   | SQL | query language (declarative; standard SQL is not general-purpose) |
   | JSON, YAML | data formats |

   - **HTML** = HyperText Markup Language; **XML** = eXtensible Markup Language.
   - JavaScript, PHP and Python *are* programming (scripting) languages.

   </blockquote>
   </details>

9. **Which of the following is the root tag of the HTML document?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) <body>  
   b) <head>  
   c) <title>  
   d) <html>

   answer: d — <html>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) \<html>.** The `<html>` element is the *root* of every HTML document. All other elements sit inside it.

   An HTML page is a tree. At the top is `<html>`. It has exactly two children: `<head>` and `<body>`. The `<head>` holds information *about* the page (title, character set, links to CSS). The `<body>` holds everything the user sees. Because every other tag is nested inside `<html>`, it is called the root element.

   ![Basic HTML page: html contains head (with title) and body (with h1, h2 and p)](images/web-technology-html-basic-document-structure.webp)
   *Figure: Basic structure of an HTML document, with html as the outer root element. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **a) \<body>** — a child of `<html>`; it holds only the visible content.
   - **b) \<head>** — also a child of `<html>`; it holds metadata.
   - **c) \<title>** — sits inside `<head>` and sets the text on the browser tab.

   **Remember for the exam**

   - `<!DOCTYPE html>` comes *before* `<html>`. It is not an element; it tells the browser to use standards mode (HTML5).
   - Order: `<!DOCTYPE html>` → `<html>` → `<head>` (`<meta>`, `<title>`, `<link>`, `<style>`) → `<body>`.
   - `<html lang="en">` sets the page language.
   - In the DOM, `document.documentElement` returns the `<html>` element.

   </blockquote>
   </details>

10. **How to create an unordered list (a list with the list items in bullets) in HTML?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) <ul>  
   b) <ol>  
   c) <li>  
   d) <i>

   answer: a — <ul>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) \<ul>.** `<ul>` makes an *unordered* list, which the browser shows with bullet points. Each item goes inside an `<li>` tag.

   ```html
   <ul>
     <li>Tea</li>
     <li>Coffee</li>
     <li>Milk</li>
   </ul>
   ```

   "Unordered" means the order of the items does not matter, so the browser marks them with bullets instead of numbers.

   Why the other options are wrong:

   - **b) \<ol>** — makes an *ordered* list, shown with numbers (1, 2, 3) or letters.
   - **c) \<li>** — a single *list item*. It must sit inside `<ul>` or `<ol>`; it does not create the list itself.
   - **d) \<i>** — shows text in italics. It has nothing to do with lists.

   **Remember for the exam**

   | Tag | Meaning | Default marker |
   |---|---|---|
   | `<ul>` | unordered list | bullet (disc) |
   | `<ol>` | ordered list | 1, 2, 3 |
   | `<li>` | list item | — |
   | `<dl>` | description list | — |
   | `<dt>` / `<dd>` | term / its description (inside `<dl>`) | — |

   - `<ol type="A">` gives A, B, C; `type="i"` gives i, ii, iii; `start="5"` starts counting at 5.
   - Change bullet style with CSS: `list-style-type: square;` (or `circle`, `none`).

   </blockquote>
   </details>

11. **What is the popular way to linking many documents?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** hyperlink

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: Hyperlink.** Many documents on the web are joined together with hyperlinks. Clicking a hyperlink in one document opens another document.

   A *hyperlink* is a clickable piece of text or an image that points to another resource. In HTML it is made with the anchor tag:

   ```html
   <a href="chapter2.html">Go to Chapter 2</a>
   ```

   Text that contains such links is called *hypertext*. When millions of pages link to each other this way, they form the **World Wide Web**: a huge web of linked documents. This is why the language of web pages is called **HyperText** Markup Language, and the protocol that fetches them is the **HyperText** Transfer Protocol.

   **Remember for the exam**

   - **Hypertext** = text with links to other text; **hypermedia** = links that also include images, audio and video.
   - **Hyperlink** = the link itself; made with `<a href="URL">`.
   - **URL** = the address a hyperlink points to.
   - The World Wide Web (1989–1991) was invented by **Tim Berners-Lee** at CERN, built on HTML, HTTP and URLs.
   - A link to a part of the same page uses a fragment: `<a href="#section2">`.

   </blockquote>
   </details>

12. **What is the popular way of linking many documents?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: Hyperlinks.** Documents on the web are linked to one another with hyperlinks, and each hyperlink points to the target document's URL.

   A *hyperlink* is clickable text or an image. When the user clicks it, the browser opens the document whose address is stored in the link. In HTML the link is written with the anchor tag, and the address goes in the `href` attribute:

   ```html
   <a href="https://www.example.com/page2.html">Next page</a>
   ```

   Text that contains links like this is called *hypertext*. When pages all over the world link to each other, they form the World Wide Web.

   **Remember for the exam**

   - **Hyperlink** = the link; **URL** = the address it points to; **hypertext** = text that holds links.
   - HTML = **HyperText** Markup Language; HTTP = **HyperText** Transfer Protocol — both are named after this idea.
   - Inventor of the WWW: **Tim Berners-Lee** (CERN, 1989–1991).
   - `target="_blank"` makes a link open in a new tab.
   - A link inside the same page: `<a href="#id">`; an email link: `<a href="mailto:...">`.

   </blockquote>
   </details>

13. **URL stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*  
   a) Universal Resource Locator  
   b) Uniform Resource Locator  
   c) Unique Resource Locator  
   d) None

   answer: b — Uniform Resource Locator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Uniform Resource Locator.** URL stands for *Uniform Resource Locator*: the standard address that says where a resource is on the internet and how to get it.

   "Uniform" means every URL follows the same fixed format, so any browser can read it. "Resource" is anything on the web: a page, an image, a file. "Locator" means it tells you the location. The general format is:

   ```text
   scheme://host:port/path?query#fragment
   https://www.example.com:443/docs/page.html?id=5#top
   ```

   Why the other options are wrong:

   - **a) Universal Resource Locator** — a very common mistake. The "U" is *Uniform*, not Universal.
   - **c) Unique Resource Locator** — also wrong; "Unique" is not part of the name.
   - **d) None** — wrong, because option b is correct.

   **Remember for the exam**

   | Term | Full form | Idea |
   |---|---|---|
   | URI | Uniform Resource Identifier | any identifier of a resource |
   | URL | Uniform Resource Locator | identifier + location (how/where) |
   | URN | Uniform Resource Name | a permanent name, no location |

   - Every URL is a URI; a URN is also a URI.
   - URL was defined by Tim Berners-Lee (RFC 1738, 1994).

   </blockquote>
   </details>

14. **XSLT processors evaluate each statement in the context of the match that has been made. That is, XSLT processors are:** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 113 (ET: N/A)]*  
   a) Context oriented  
   b) Procedural oriented  
   c) Object oriented  
   d) Relational oriented

   answer: a — Context oriented  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Context oriented.** An XSLT processor runs each instruction relative to the node it has just matched (the *context node*), so the same instruction can give different results in different places. That is why XSLT processing is called *context oriented*.

   *XSLT* (eXtensible Stylesheet Language Transformations) is a language for turning one XML document into another document, for example into HTML. An XSLT stylesheet is made of *templates*. Each template has a `match` pattern, such as `<xsl:template match="book">`. When the processor finds a node that fits the pattern, that node becomes the *current* or *context* node. Every statement inside the template, such as `<xsl:value-of select="title"/>`, is then worked out from that node. So `select="title"` means "the title of *this* book", and it gives a different answer for each book matched.

   Why the other options are wrong:

   - **b) Procedural oriented** — XSLT is *declarative*: you state rules (what to produce for each match), not a step-by-step procedure.
   - **c) Object oriented** — XSLT has no classes, objects or inheritance.
   - **d) Relational oriented** — "relational" refers to tables in relational databases (SQL), not XML trees.

   **Remember for the exam**

   - **XSL** has three parts: **XSLT** (transforming), **XPath** (selecting nodes) and **XSL-FO** (formatting objects).
   - XSLT uses **XPath** expressions in `match` and `select`.
   - Key elements: `<xsl:template>`, `<xsl:apply-templates>`, `<xsl:value-of>`, `<xsl:for-each>`, `<xsl:if>`, `<xsl:choose>`.
   - XSLT is a **declarative** language; the result is called the *result tree*.

   </blockquote>
   </details>

15. **Suppose you are using an HTML browser at a client machine C to access a static HTML webpage hosted in a HTTP server S. The page contains exactly one static embedded image which also resides at S. Assuming no web caching which of the following is correct when you load the webpage along with the embedded image?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 85 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 183 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 996], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 918], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 943]*  
   a. C need to send at least 2 HTTP requests to S using two different TCP connection.  
   b. C need to send at least 2 HTTP requests to S but a single TCP connection is sufficient.  
   c. A single HTTP request is sufficient without using any TCP connection from C to S.  
   d. A single HTTP request is sufficient using a single TCP connection from C to S.

   answer: b — C need to send at least 2 HTTP requests to S but a single TCP connection is sufficient.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. C needs at least 2 HTTP requests to S, but a single TCP connection is enough.** The page and the image are two separate objects, so the browser must ask for each one. With a *persistent* HTTP connection, both requests can travel over the same TCP connection.

   This is a GATE CS 2014 (Set 2) question; GeeksforGeeks and the GATE key give option b. Here is what happens step by step:

   - Step 1: C opens one TCP connection to S (three-way handshake).
   - Step 2: C sends `GET /page.html`. S returns the HTML.
   - Step 3: The browser reads the HTML and finds `<img src="pic.jpg">`. Now it knows it needs a second object.
   - Step 4: C sends `GET /pic.jpg` — a second HTTP request. With a *persistent connection* (the default in HTTP/1.1, also called *keep-alive*), this request goes over the **same** TCP connection.

   So: at least 2 HTTP requests (one per object), but 1 TCP connection is sufficient.

   ![Timing diagrams of persistent HTTP without pipelining and with pipelining, both using one TCP connection for the base page and its objects](images/web-technology-http-persistent-connection-pipelining.jpg)
   *Figure: Persistent HTTP connection — one TCP connection carries the base page and its objects. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **a.** Two TCP connections are *possible* (non-persistent HTTP/1.0), but they are not *needed*.
   - **c.** HTTP runs on top of TCP, so it cannot work without a TCP connection.
   - **d.** One request returns only one object; the image needs its own request.

   **Remember for the exam**

   | Type | TCP connections for 1 page + N objects | Notes |
   |---|---|---|
   | Non-persistent (HTTP/1.0 default) | N + 1 | about 2 RTT per object |
   | Persistent, no pipelining | 1 | one request at a time |
   | Persistent with pipelining (HTTP/1.1) | 1 | send many requests back-to-back |
   | HTTP/2 | 1 | multiplexing over one connection |

   - RTT = Round Trip Time; non-persistent response time ≈ 2 RTT + file transmission time per object.

   </blockquote>
   </details>

16. **When a web browser interacts with a web server, the following actions take place?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 183 (ET: N/A)]*  
   A1: The web browser requests a webpage using HTTP.  
   A2: The web browser establishes a TCP connection with the web server.  
   A3: The web server sends the requested webpage using HTTP.  
   A4: The web browser resolves the domain name using DNS.  
   Which is the correct order of execution of the above actions?  
   a) A4, A2, A1, A3  
   b) A1, A2, A3, A4  
   c) A4, A1, A2, A3  
   d) A2, A4, A1, A3

   answer: a — A4, A2, A1, A3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) A4, A2, A1, A3.** The browser must first find the server's IP address (DNS), then connect to it (TCP), then ask for the page (HTTP request), and finally receive the page (HTTP response).

   This is GATE CS 2014 (Set 1), and GeeksforGeeks gives the same key. Each step depends on the one before it:

   - Step 1 — **A4: DNS lookup.** A domain name such as `www.example.com` is for humans. Computers need an IP address. The browser asks DNS (Domain Name System) to turn the name into an IP address.
   - Step 2 — **A2: TCP connection.** Using that IP address, the browser opens a TCP connection to the server, usually port 80 (HTTP) or 443 (HTTPS), with the three-way handshake (SYN, SYN-ACK, ACK).
   - Step 3 — **A1: HTTP request.** Over this connection, the browser sends a request such as `GET /index.html`.
   - Step 4 — **A3: HTTP response.** The server sends back the page.

   Why the other options are wrong:

   - **b) A1, A2, A3, A4** — you cannot send a request before you know the server's address or have a connection; DNS cannot come last.
   - **c) A4, A1, A2, A3** — HTTP runs *on top of* TCP, so the TCP connection must exist before the HTTP request.
   - **d) A2, A4, A1, A3** — you cannot open a TCP connection before DNS gives you the IP address.

   **Remember for the exam**

   - Full order when you type a URL: browser cache → **DNS** → **TCP handshake** → (**TLS handshake** for HTTPS) → **HTTP request** → **HTTP response** → browser renders the page.
   - DNS mainly uses **UDP port 53**; HTTP uses **TCP port 80**; HTTPS uses **TCP port 443**.
   - HTTP and DNS are application-layer protocols; TCP is a transport-layer protocol.

   </blockquote>
   </details>

17. **Which of the followings is not a built-in HTML tag?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 157 (ET: DU)]*  
   a) <script>  
   b) <form>  
   c) <html>  
   d) All of these are valid built-in HTML tags

   answer: d — All of these are valid built-in HTML tags  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) All of these are valid built-in HTML tags.** `<script>`, `<form>` and `<html>` are all standard elements defined in the HTML specification.

   A *built-in* (standard) HTML tag is one that the HTML standard defines and every browser understands without any extra code. Each of the three listed tags has a clear job:

   - **a) \<script>** — embeds or links JavaScript code: `<script src="app.js"></script>`.
   - **b) \<form>** — collects user input (text boxes, buttons) and sends it to a server: `<form action="/login" method="post">`.
   - **c) \<html>** — the root element that wraps the whole page.

   Since none of them is invalid, the answer is "All of these are valid".

   **Remember for the exam**

   | Tag | Purpose |
   |---|---|
   | `<script>` | JavaScript; `<noscript>` shows content if JS is off |
   | `<form>` | user input; key attributes `action`, `method` (GET/POST) |
   | `<input>` | field inside a form; `type` = text, password, email, checkbox, radio, submit… |
   | `<html>` | root element |
   | `<style>` | internal CSS |
   | `<link>` | external CSS |

   - Tags that are **not** HTML: `<href>`, `<url>`, `<src>`, `<para>`, `<image>` (outside SVG).
   - *Custom elements* (e.g. `<my-card>`) are allowed only through JavaScript and must contain a hyphen; they are not built-in.

   </blockquote>
   </details>

18. **The newest version of HTML is:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   A) WML  
   B) HTML5  
   C) XSL  
   D) HTML3

   answer: B — HTML5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) HTML5.** Among the options, HTML5 is the newest version of HTML. HTML3 is older, and WML and XSL are not versions of HTML at all.

   HTML has gone through several versions: HTML 2.0 (1995), HTML 3.2 (1997), HTML 4.01 (1999), and HTML5 (W3C Recommendation in 2014). Since 2019, HTML is kept by WHATWG as a single *Living Standard* that is updated all the time, but people still call it "HTML5". HTML5 added many new features: `<video>` and `<audio>` for media without plug-ins, `<canvas>` for drawing, semantic tags like `<header>`, `<nav>`, `<article>` and `<footer>`, new input types, and local storage.

   Why the other options are wrong:

   - **A) WML** (Wireless Markup Language) — an XML-based language for old WAP mobile phones, not a version of HTML.
   - **C) XSL** (eXtensible Stylesheet Language) — a language for styling and transforming XML.
   - **D) HTML3** — an old version from the 1990s.

   **Remember for the exam**

   | Version | Year | Note |
   |---|---|---|
   | HTML 2.0 | 1995 | first standard version |
   | HTML 3.2 | 1997 | tables, applets |
   | HTML 4.01 | 1999 | CSS support, frames |
   | XHTML 1.0 | 2000 | HTML written as strict XML |
   | HTML5 | 2014 | media, canvas, semantic tags |
   | HTML Living Standard | 2019– | maintained by WHATWG |

   - HTML5 doctype is just `<!DOCTYPE html>`.

   </blockquote>
   </details>

19. **Which HTML attribute is used to hide characters of an input password?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 156 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 966]*  
   a) href  
   b) type  
   c) tyle  
   d) src

   answer: b — type  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) type.** Writing `type="password"` on an `<input>` makes the browser hide what the user types, showing dots or asterisks instead of the real characters.

   The `<input>` element can be many kinds of field. The `type` attribute decides which kind. For a password box you write:

   ```html
   <label>Password: <input type="password" name="pwd"></label>
   ```

   Each character the user types is shown as a symbol such as `•` or `*`, so someone looking at the screen cannot read it. Note that this only hides the text on screen. It does **not** encrypt it; the form must be sent over HTTPS to keep the password safe on the network.

   Why the other options are wrong:

   - **a) href** — gives the destination of a link in `<a>` or `<link>`.
   - **c) tyle** (a typo for *style*) — `style` adds inline CSS, for example colour or size. It cannot mask input.
   - **d) src** — gives the source file of an image, script, video and so on.

   **Remember for the exam**

   | `type=` | Field |
   |---|---|
   | `text` | single-line text (default) |
   | `password` | masked text |
   | `email`, `url`, `tel`, `number` | HTML5 typed inputs with validation |
   | `checkbox` / `radio` | many choices / one choice |
   | `submit` / `reset` | send / clear the form |
   | `hidden` | value sent but not shown |
   | `file` | upload a file |

   - Useful attributes: `required`, `placeholder`, `maxlength`, `autocomplete`.

   </blockquote>
   </details>

20. **Which of the following is not a built-in HTML tag?** *[Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 969]*  
   (a) div  
   (b) marquee  
   (c) h1  
   (d) All of these are valid built-in HTML tags

   answer: d — All of these are valid built-in HTML tags  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these are valid built-in HTML tags.** `<div>` and `<h1>` are ordinary standard tags, and `<marquee>` is also defined and supported by browsers, even though it is deprecated.

   - **(a) div** — a generic *block-level* container. It has no meaning of its own; it groups other elements so CSS or JavaScript can work on them.
   - **(c) h1** — the top-level heading. HTML has six levels, `<h1>` (biggest, most important) to `<h6>`.
   - **(b) marquee** — makes text or images scroll across the screen. It began as a non-standard Internet Explorer tag. The current WHATWG HTML standard still describes it (in its "obsolete features" section) so that browsers keep supporting it, and MDN marks it *deprecated*: it still works, but you should not use it in new pages. CSS animations are the modern replacement.

   A note on ambiguity: some answer sheets pick `marquee` as "not built-in" because it is obsolete and never part of a W3C HTML recommendation. But browsers recognise it natively and the HTML Living Standard defines it, so "all are valid built-in tags" is the stronger answer.

   **Remember for the exam**

   | Deprecated / obsolete tag | Use instead |
   |---|---|
   | `<marquee>` | CSS animation |
   | `<blink>` | CSS animation |
   | `<font>` | CSS `font-family`, `color` |
   | `<center>` | CSS `text-align` / flexbox |
   | `<frame>`, `<frameset>` | `<iframe>` or CSS layout |
   | `<big>`, `<strike>` | CSS / `<s>` |

   - `<div>` is block-level; `<span>` is its inline twin.

   </blockquote>
   </details>

21. **Which of the following converts the documents written by HTML?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. Browser  
   B. FTP  
   C. HTPP  
   D. Web

   answer: A — Browser  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A. Browser.** A web browser reads (parses) the HTML code of a document and converts it into the formatted page you see on screen.

   An HTML file is plain text full of tags, such as `<h1>Welcome</h1>`. A person cannot read it as a page. The *browser* (Chrome, Firefox, Edge, Safari) takes this text, builds a DOM tree from the tags, applies CSS, runs JavaScript, and then *renders* (draws) the final page. The part of the browser that does this is called the *rendering engine* or *layout engine*.

   Why the other options are wrong:

   - **B. FTP** (File Transfer Protocol) — moves files between computers; it does not display HTML.
   - **C. HTPP** — a misspelling of HTTP. HTTP *carries* the HTML from the server to the browser, but it does not convert or display it.
   - **D. Web** — the World Wide Web is the whole system of linked documents, not a program that renders them.

   **Remember for the exam**

   | Browser | Rendering engine | JavaScript engine |
   |---|---|---|
   | Chrome, Edge, Opera | Blink | V8 |
   | Firefox | Gecko | SpiderMonkey |
   | Safari | WebKit | JavaScriptCore |

   - The first web browser was **WorldWideWeb** (later called Nexus) by Tim Berners-Lee, 1990.
   - **Mosaic** (1993) was the first popular graphical browser; **Netscape Navigator** followed in 1994.
   - A *web server* (Apache, Nginx, IIS) stores and sends pages; the *browser* is the client that shows them.

   </blockquote>
   </details>

22. **A nonstandard HTML extension that causes scrolling text to appear as pan of a Web page is-** *[Combined Bank Senior Officer (IT) 2018 CMPCT 221 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1028]*  
   A) DHCP  
   B) mask off  
   C) Dhrystone  
   D) marquee

   answer: D — marquee  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) marquee.** `<marquee>` was a non-standard HTML extension, first added by Internet Explorer, that makes text scroll across part of a web page.

   ```html
   <marquee behavior="scroll" direction="left">Breaking news...</marquee>
   ```

   Attributes control the movement: `direction` (left, right, up, down), `behavior` (scroll, slide, alternate), `scrollamount` (speed) and `loop` (how many times). It was never part of an official W3C HTML recommendation. Today MDN marks it *deprecated*, and the WHATWG standard lists it only as an obsolete feature that browsers keep for old pages. The modern way to make moving text is CSS animation.

   Why the other options are wrong:

   - **A) DHCP** (Dynamic Host Configuration Protocol) — automatically gives IP addresses to devices on a network.
   - **B) mask off** — not an HTML feature or tag.
   - **C) Dhrystone** — a benchmark program used to measure CPU integer performance.

   **Remember for the exam**

   - Non-standard browser extensions of the 1990s: `<marquee>` (Internet Explorer) and `<blink>` (Netscape, blinking text).
   - `<blink>` is fully removed from browsers today; `<marquee>` still works but is deprecated.
   - Other obsolete presentational tags: `<font>`, `<center>`, `<big>`, `<strike>`, `<frame>`.
   - Replacement: CSS `@keyframes` with `animation` and `transform: translateX(...)`.

   </blockquote>
   </details>

23. **Which of the following tags is used to create a paragraph in HTML?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) <para>content</para>  
   B) <cont>para</cont>  
   C) <p> content</p>  
   D) <body>content</body>

   answer: C — <p> content</p>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) \<p> content\</p>.** The `<p>` tag defines a paragraph. Text written between `<p>` and `</p>` forms one paragraph.

   ```html
   <p>This is the first paragraph.</p>
   <p>This is the second paragraph.</p>
   ```

   `<p>` is a *block-level* element: each paragraph starts on a new line, and the browser adds some space above and below it. The browser also collapses extra spaces and line breaks inside it into a single space, so to force a line break inside a paragraph you use `<br>`.

   Why the other options are wrong:

   - **A) \<para>** — not an HTML tag. (It exists in DocBook XML, not HTML.)
   - **B) \<cont>** — not an HTML tag.
   - **D) \<body>** — holds the whole visible content of the page, not one paragraph.

   **Remember for the exam**

   | Tag | Use |
   |---|---|
   | `<p>` | paragraph |
   | `<br>` | line break (void element, no closing tag) |
   | `<hr>` | horizontal rule / thematic break |
   | `<pre>` | preformatted text; keeps spaces and line breaks |
   | `<h1>`–`<h6>` | headings |
   | `<blockquote>` | long quotation |

   - Void (empty) elements with no closing tag: `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`.

   </blockquote>
   </details>

24. **A program that is automatically loaded and operates as a part of the browser is called a:** *[BREB Assistant General Manager (IT) 2016 NPU PreliAna 1041]*  
   (a) Plug-in  
   (b) Add-on  
   (c) Widget  
   (d) Utility

   answer: a — Plug-in  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Plug-in.** A *plug-in* is a separate program module that the browser loads automatically and that then works as a part of the browser, usually to show a special type of content.

   When a page contained content the browser itself could not handle, such as a Flash animation, a Java applet or a PDF file, the browser looked in its plug-in folder, loaded the matching plug-in, and let it display that content inside the page. The user did not have to start it by hand. Examples were Adobe Flash Player, Java Plug-in, QuickTime and Silverlight. Most of these used the NPAPI or ActiveX interfaces. Modern browsers have dropped these old plug-ins for security reasons; HTML5 features now do the same jobs.

   Why the other options are wrong:

   - **(b) Add-on** — a broad umbrella word for anything you add to a browser (extensions, themes, and sometimes plug-ins). The term that exactly means "a program loaded automatically to run as part of the browser" is plug-in. Some books use the two words loosely, but plug-in is the standard key.
   - **(c) Widget** — a small on-screen app or control (a clock, a weather box, a button).
   - **(d) Utility** — a system program that maintains the computer, such as antivirus or disk cleanup.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Plug-in | handles a content type inside the page (Flash, PDF) |
   | Extension | changes or adds browser features (ad blocker) |
   | Add-on | general name for plug-ins, extensions and themes |
   | Helper application | external program the browser opens for a file |
   | Cookie | small data file a website stores in the browser |

   </blockquote>
   </details>

25. **Which is correct to open a link in a new window/tab of the browser?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1044]*  
   (a) <a href="http://www.example.com" target="_blank">new window/tab</a>  
   (b) <a href="http://www.example.com" target="blank">new window/tab</a>  
   (c) <a href="http://www.example.com" target="new window">new window</a>  
   (d) None

   answer: a — <a href="http://www.example.com" target="_blank">new window/tab</a>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `<a href="http://www.example.com" target="_blank">`.** The special keyword `_blank` (with the underscore) in the `target` attribute tells the browser to open the link in a new window or tab.

   The `target` attribute says *where* the linked page should open. Values that start with an underscore are reserved keywords with fixed meanings:

   ```html
   <a href="https://www.example.com" target="_blank" rel="noopener">Open in new tab</a>
   ```

   Why the other options are wrong:

   - **(b) target="blank"** — without the underscore, `blank` is treated as the *name* of a window. The first click opens a new window called "blank", but later clicks reuse that same window instead of opening a fresh one. So it is not the correct way.
   - **(c) target="new window"** — also just a window *name*, with the same problem.
   - **(d) None** — wrong, because option (a) is correct.

   **Remember for the exam**

   | `target` value | Opens the link in |
   |---|---|
   | `_self` | the same tab/frame (default) |
   | `_blank` | a new tab or window |
   | `_parent` | the parent frame |
   | `_top` | the full window, breaking out of all frames |
   | `framename` | the frame or window with that name |

   - Add `rel="noopener noreferrer"` with `_blank` for security (stops the new page from controlling the old one through `window.opener`). Modern browsers now apply `noopener` to `_blank` by default.

   </blockquote>
   </details>

26. **Which is correct?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 243 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1044]*  
   A) <body color= 'yello'>  
   B) <body bgcolor= 'yello'>  
   C) <body background> yellow<body>  
   D) <body background= 'yellow'>

   answer: B — <body bgcolor= 'yello'>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) `<body bgcolor='yello'>`.** In old HTML, the background colour of a whole page is set with the **`bgcolor`** attribute of the `<body>` tag.

   An *attribute* is extra information written inside an HTML tag, like `name="value"`. The `<body>` tag had a `bgcolor` attribute whose value is a colour name or a hex code, for example `<body bgcolor="yellow">` or `<body bgcolor="#FFFF00">`. Note that the option prints `'yello'`, a typing mistake for `yellow`; the question is really testing which attribute is correct, and only option B uses `bgcolor`.

   Why the other options are wrong:
   - **A) `color`** — `color` sets the *text* colour (for example in the old `<font>` tag). `<body>` has no `color` attribute for background.
   - **C) `<body background> yellow<body>`** — wrong syntax: the attribute has no value and the closing tag is missing its `/`.
   - **D) `background='yellow'`** — the `background` attribute takes the address (URL) of a *background image*, such as `background="bg.png"`, not a colour name.

   **Remember for the exam**
   - `bgcolor` and `background` on `<body>` are *deprecated* (no longer recommended) in HTML5.
   - Modern way: CSS — `body { background-color: yellow; }`.
   - Background picture in CSS: `background-image: url("bg.png");`.
   - Text colour in CSS: `color: red;`.

   </blockquote>
   </details>

27. **Every web page has a unique address called--------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1054]*  
   (a) http  
   (b) Uniform Resource Locator  
   (c) Hypertext  
   (d) Hyperlink

   answer: b — Uniform Resource Locator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Uniform Resource Locator.** Each web page has its own unique address called a URL (Uniform Resource Locator), such as `https://www.example.com/index.html`.

   You type a URL into the browser's address bar, and the browser uses it to find and load the page. A URL has parts:

   ```text
   https://www.example.com/news/today.html
   scheme   host (domain)  path
   ```

   No two different resources share exactly the same URL, which is why it is called the page's unique address.

   Why the other options are wrong:

   - **(a) http** — HyperText Transfer Protocol. It is only the *scheme* part at the start of the URL: the protocol used to fetch the page, not the address.
   - **(c) Hypertext** — text that contains links to other text.
   - **(d) Hyperlink** — a clickable link that *points to* a URL; it is not the address itself.

   **Remember for the exam**

   - URL format: `scheme://host:port/path?query#fragment`.
   - Domain name → IP address is done by **DNS**.
   - **IP address** = the numeric address of a computer; **URL** = the address of a resource on that computer.
   - Common schemes: `http`, `https`, `ftp`, `mailto`, `file`.
   - URI is the umbrella term; URL and URN are both kinds of URI.

   </blockquote>
   </details>

28. **One advantage of XML compared to HTML is ________** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 272 (ET: N/A)]*  
   a. XML works on more platforms  
   b. XML is suited to using webpage as frontend to database  
   c. XML was designed for portable phone  
   d. XML is simpler to learn than html

   answer: b — XML is suited to using webpage as frontend to database  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. XML is suited to using web pages as front ends to databases.** XML describes *what the data means* rather than how it looks, so data from a database can be put into XML, sent through a web page, and read back by programs.

   *XML* (eXtensible Markup Language) lets you make your own tags, such as `<customer>`, `<name>` and `<balance>`. These tags carry meaning, just like column names in a database table. A row from a database can be written as an XML document, and XML received from a web form can be loaded back into the database. HTML cannot do this well, because its tags (`<p>`, `<b>`, `<td>`) only describe *display*, not meaning. This is the standard textbook point (Kroenke, *Database Processing*): XML separates structure, content and presentation, which makes it a good bridge between web pages and databases.

   Why the other options are wrong:

   - **a. XML works on more platforms** — HTML is just as platform-independent; every device has a browser.
   - **c. XML was designed for portable phones** — false. That describes WML (Wireless Markup Language), which itself is based on XML.
   - **d. XML is simpler to learn than HTML** — XML is actually stricter: every tag must close, tags are case-sensitive, and one root element is required.

   **Remember for the exam**

   | | HTML | XML |
   |---|---|---|
   | Purpose | display data | store and carry data |
   | Tags | predefined | user-defined |
   | Case-sensitive | no | yes |
   | Closing tags | some optional | always required |
   | Errors | browser forgives | must be well-formed |

   - XML is checked against a **DTD** or **XML Schema (XSD)**; it is transformed with **XSLT** and queried with **XPath / XQuery**.

   </blockquote>
   </details>

29. **What is the full form of HTML?** *[Combined Bank Officer (IT) 27.07.2026 (ET: BIBM)]*  
   A) Hyper Transfer Markup Language  
   B) Hyperlink Text Management Language  
   C) High Text Markup Language  
   D) HyperText Markup Language

   answer: D — HyperText Markup Language  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) HyperText Markup Language.** HTML stands for **HyperText Markup Language**. It is the standard language used to build the structure of a web page.

   **What each word means**

   | Word | Meaning |
   |---|---|
   | **HyperText** | Text that holds links (hyperlinks) to other pages or files. You click it and jump to another place. |
   | **Markup** | Tags such as `<p>`, `<h1>`, `<a>` that "mark" each part of the content (paragraph, heading, link). |
   | **Language** | A fixed set of rules (tags and attributes) that the browser understands. |

   **Simple explanation**

   - HTML tells the browser **what** each part of a page is: this is a heading, this is a paragraph, this is an image, this is a link.
   - HTML is a **markup language**, not a programming language. It has no loops, no conditions and no calculations.
   - **CSS** decides how the page looks (colour, size, layout). **JavaScript** adds behaviour (clicks, pop-ups, live changes).
   - **Tim Berners-Lee** created HTML at CERN around 1989-1991, along with HTTP and the URL. The current version is the **HTML5 Living Standard**, kept by WHATWG.

   A tiny example:

   ```html
   <h1>Welcome</h1>
   <p>Visit our <a href="https://example.com">site</a>.</p>
   ```

   **Why the other options are wrong**

   - **A) Hyper Transfer Markup Language** - "Transfer" belongs to **HTTP** (HyperText Transfer Protocol), not to HTML. Mixing these two is a common exam trap.
   - **B) Hyperlink Text Management Language** - not a real expansion. HTML is not about "management".
   - **C) High Text Markup Language** - "High" is wrong; the H stands for **Hyper** (meaning "linked").

   **Remember for the exam**

   - HTML = HyperText **Markup** Language (structure of a page).
   - HTTP = HyperText **Transfer** Protocol (carries the page from server to browser, port 80; HTTPS port 443).
   - XML = eXtensible Markup Language; XHTML = eXtensible HyperText Markup Language.
   - CSS = Cascading Style Sheets; URL = Uniform Resource Locator; WWW = World Wide Web.
   - HTML files end in `.html` or `.htm`; every page starts with `<!DOCTYPE html>`.

   </blockquote>
   </details>

## PHP & Server-Side (12)

1. **Which is not a valid variable name in PHP?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) age  
   b) _age  
   c) PersonAge  
   d) 1age

   answer: d — 1age  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) 1age.** In PHP, a variable name (the part after `$`) must begin with a letter or an underscore. It can never begin with a digit, so `$1age` is invalid.

   The official PHP manual gives this rule as a pattern: the first character is a letter, an underscore, or a byte 128–255; the rest can be letters, digits, underscores or bytes 128–255.

   ```php
   <?php
   $age = 25;          // valid: starts with a letter
   $_age = 25;         // valid: starts with an underscore
   $PersonAge = 25;    // valid: letters only
   // $1age = 25;      // invalid: starts with a digit -> parse error
   ```

   Why the other options are wrong (they are all valid names):

   - **a) age** — starts with a letter.
   - **b) _age** — starts with an underscore, which is allowed.
   - **c) PersonAge** — only letters; mixed case is fine.

   **Remember for the exam**

   - Every PHP variable starts with `$`: `$name`.
   - Variable names are **case-sensitive**: `$age` and `$Age` are different. (Function names and keywords are not case-sensitive.)
   - No spaces or symbols like `-`, `@`, `#` in names.
   - `$this` is reserved and cannot be assigned.
   - PHP is **loosely typed**: no type is declared; the type comes from the value.
   - Variable variables: `$$name` uses the value of `$name` as a variable name.

   </blockquote>
   </details>

2. **Which of the followings is a Web Framework built with PHP?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967]*  
   a) Laravel  
   b) Django  
   c) MVC  
   d) Spring

   answer: a — Laravel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Laravel.** Laravel is a free, open-source web framework written in PHP. It follows the MVC (Model-View-Controller) pattern.

   A *web framework* is a ready-made set of tools and structure for building web applications, so you do not have to write routing, database access, login and so on from scratch. Laravel, created by Taylor Otwell in 2011, gives PHP developers routing, the Eloquent ORM for databases, the Blade template engine, and the Artisan command-line tool.

   Why the other options are wrong:

   - **b) Django** — a web framework, but written in **Python**.
   - **c) MVC** — not a framework at all. It is a *design pattern* (Model-View-Controller) that frameworks such as Laravel, Django and Spring follow.
   - **d) Spring** — a web/application framework written in **Java**.

   **Remember for the exam**

   | Framework | Language |
   |---|---|
   | Laravel, CodeIgniter, Symfony, CakePHP, Yii, Zend/Laminas | PHP |
   | Django, Flask, FastAPI | Python |
   | Spring, Spring Boot, Struts | Java |
   | Ruby on Rails | Ruby |
   | Express.js, NestJS | JavaScript / Node.js |
   | ASP.NET | C# |

   - MVC parts: **Model** = data and business rules, **View** = what the user sees, **Controller** = takes input and connects Model and View.
   - Composer is PHP's package manager (like npm for JavaScript).

   </blockquote>
   </details>

3. **What will be the output of the following PHP code? <?php "Hello World" ?>** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
    A) Error  
    B) Hello World  
    C) Nothing  
    D) None of this  

   answer: C — Nothing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Nothing.** The code only writes a string value. It never asks PHP to print it, so the page shows nothing.

   PHP sends text to the browser only when you tell it to, for example with `echo` or `print`. Inside `<?php ... ?>` a bare value like `"Hello World"` is an *expression statement*: PHP evaluates it and then throws the result away. It is also not an error. The PHP manual says the closing tag `?>` automatically acts as a semicolon, so the last statement before `?>` does not need its own `;`.

   ```php
   <?php "Hello World" ?>        // valid, prints nothing
   <?php echo "Hello World" ?>   // prints Hello World
   ```

   Why the other options are wrong:

   - **A) Error** – the syntax is valid. A string on its own is a legal statement, and `?>` supplies the missing semicolon.
   - **B) Hello World** – this would need `echo` or `print` in front of the string.
   - **D) None of this** – option C already describes the result correctly.

   **Remember for the exam**

   - `echo` and `print` output text. `echo` can take several values and returns nothing; `print` takes one value and returns `1`.
   - `<?= "Hi" ?>` is the short form of `<?php echo "Hi" ?>`.
   - The closing tag `?>` implies a semicolon; it may be left out at the very end of a file.
   - Text outside `<?php ... ?>` is sent to the browser as plain HTML.

   </blockquote>
   </details>

3.1. **What is the output of the code shown? `%(qty)d more %(food)s'%{'qty':1,'food':'spam'}`** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)]*  
    A) Error  
    B) 1 more spam  
    C) No output  
    D) 1 more foods

    answer: B — 1 more spam  
    explanation: In Python, the dictionary fills the named format fields.

4. **Which is correct for concatenation in PHP?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)]*  
   A) $add = Sadd+1  
   B) $add = $add +1  
   C) $add = $add + Sadd  
   D) $add. = +1;

   answer: D — $add. = +1;  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) `$add. = +1;`** It is the only option that uses PHP's concatenation operator. The intended code is `$add .= 1;`, which uses the *concatenating assignment* operator `.=`.

   In PHP, *concatenation* means joining two strings end to end. PHP has two string operators. The dot `.` joins its left and right values and returns a new string. The `.=` operator appends the right value to the variable on the left and stores the result back in it. So if `$add` holds `"5"`, then `$add .= 1;` makes it `"51"`, not `6`.

   Note: as printed, the option has a space between `.` and `=`. Real PHP needs `.=` written together, so the printed text is a garbled form of the operator.

   ```php
   <?php
   $add = "5";
   $add .= 1;     // now "51"
   $s = "Hello" . " " . "World"; // "Hello World"
   ?>
   ```

   Why the other options are wrong:

   - **A) `$add = Sadd+1`** – `Sadd` has no `$`, and `+` is arithmetic addition, not concatenation.
   - **B) `$add = $add +1`** – a valid statement, but it adds numbers; it does not join strings.
   - **C) `$add = $add + Sadd`** – again `+` (addition), plus the broken name `Sadd`.

   **Remember for the exam**

   | Operator | Meaning | Example |
   |---|---|---|
   | `.` | concatenation | `"a" . "b"` gives `"ab"` |
   | `.=` | concatenating assignment | `$s .= "b"` |
   | `+` | arithmetic addition | `2 + 3` gives `5` |
   | `+=` | addition assignment | `$n += 1` |

   </blockquote>
   </details>

5. **Which is used for adding two or more string in PHP?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)]*  
   A) +  
   B) *  
   C) . (dot)  
   D) |

   answer: C — . (dot)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) . (dot).** In PHP, the dot operator joins (concatenates) two or more strings.

   *Concatenation* means joining strings end to end to make one longer string. Many languages, such as JavaScript and Java, use `+` for this. PHP is different: it keeps `+` only for arithmetic and uses a separate operator, the dot `.`, for strings. You can chain it to join many pieces at once.

   ```php
   <?php
   $first = "Bangladesh";
   $second = "Bank";
   echo $first . " " . $second;   // Bangladesh Bank
   ?>
   ```

   Why the other options are wrong:

   - **A) `+`** – arithmetic addition in PHP. `"3" + "4"` gives the number `7`, not `"34"`.
   - **B) `*`** – multiplication.
   - **D) `|`** – bitwise OR, which works on the bits of integers.

   **Remember for the exam**

   - `.` joins strings; `.=` appends to a variable (`$s .= "x";`).
   - `+` on two arrays in PHP is *array union*, not string joining.
   - Other languages: JavaScript, Java and Python use `+` for strings; SQL uses `||` (standard) or `CONCAT()`.
   - `strlen()` gives the length of a string; `str_repeat()` repeats it.

   </blockquote>
   </details>

6. **Which is correct for calculating a sum in PHP?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1044]*  
   (a) $add = $add + 1  
   (b) $add = $add + $add + 1  
   (c) $add = $add + $add  
   (d) $add .= +1

   answer: a — $add = $add + 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) `$add = $add + 1`.** It uses the arithmetic `+` operator to add 1 to `$add` and stores the result back. That is the normal way to update a running sum.

   In PHP, `+` does arithmetic addition. A statement like `$add = $add + 1;` reads the current value, adds 1, and writes the new value back into the same variable. PHP also has short forms that do the same job: `$add += 1;` and `$add++;`.

   Option (d) looks similar but is very different. `.=` is the *concatenating assignment* operator. It treats the values as text and glues them together. If `$add` is `5`, then `$add .= 1;` gives the string `"51"`, not the number `6`. As printed, `$add. = +1` (with a space) is not even valid PHP.

   ```php
   <?php
   $add = 5;
   $add = $add + 1;  // 6
   $add .= 1;        // "61" (string join, not a sum)
   ?>
   ```

   Why the other options are wrong:

   - **(b) `$add = $add + $add + 1`** – valid PHP, but it doubles the value and then adds 1 (5 becomes 11). It is not the plain "add to the sum" step the question means.
   - **(c) `$add = $add + $add`** – also valid, but it only doubles the value.
   - **(d) `$add .= +1`** – string concatenation, not addition.

   **Remember for the exam**

   | Statement | Result when `$add = 5` |
   |---|---|
   | `$add = $add + 1` | `6` |
   | `$add += 1` | `6` |
   | `$add++` | `6` |
   | `$add .= 1` | `"51"` |

   </blockquote>
   </details>

7. **Which operator is used for joining (concatenating) two or more strings in PHP?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1044]*  
   (a) +  
   (b) *  
   (c) .  
   (d) |

   answer: c — .  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) `.`** PHP joins (concatenates) strings with the dot operator.

   To *concatenate* means to join strings one after another. PHP keeps `+` for arithmetic only, so it needs a separate operator for strings, and that operator is the dot. You can use it many times in one expression, and you can mix variables and literal text.

   ```php
   <?php
   $data1 = "Hello";
   $data2 = "World";
   $result = $data1 . " " . $data2;
   echo $result;   // Hello World
   ?>
   ```

   PHP also has the short form `.=`, which appends text to a variable: `$msg .= "!";` adds an exclamation mark to the end of `$msg`.

   Why the other options are wrong:

   - **(a) `+`** – addition. PHP converts numeric strings to numbers, so `"2" + "3"` is `5`.
   - **(b) `*`** – multiplication.
   - **(d) `|`** – bitwise OR on integers.

   **Remember for the exam**

   - String operators in PHP: `.` (concatenation) and `.=` (concatenating assignment).
   - Double quotes expand variables: `"Hi $name"`; single quotes do not: `'Hi $name'`.
   - Useful string functions: `strlen()` (length), `strtoupper()`, `strtolower()`, `str_replace()`, `substr()`, `strpos()`.

   </blockquote>
   </details>

8. **Which of the following function returns the number of characters in a string variable?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 272 (ET: N/A)]*  
   a. count($variable)  
   b. len($variable)  
   c. strlen($variable)  
   d. strcount($variable)

   answer: c — strlen($variable)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. `strlen($variable)`.** `strlen()` is PHP's built-in function that returns the length of a string.

   `strlen` stands for "string length". You pass it a string, and it returns an integer. For example, `strlen("abcdef")` returns `6`. Spaces count too: `strlen(" ab cd ")` returns `7`.

   One detail: the PHP manual says `strlen()` counts **bytes**, not characters. For plain English text, one character is one byte, so the result is the same. For multibyte text such as Bangla in UTF-8, one character can take 2 to 4 bytes, so you should use `mb_strlen()` to count real characters.

   ```php
   <?php
   echo strlen("Hello");         // 5
   echo strlen("café");          // 5 bytes (é takes 2)
   echo mb_strlen("café", "UTF-8"); // 4 characters
   ?>
   ```

   Why the other options are wrong:

   - **a. `count($variable)`** – counts the elements of an array (or a Countable object), not the characters of a string.
   - **b. `len($variable)`** – this is Python's `len()`; PHP has no `len()` function.
   - **d. `strcount($variable)`** – no such PHP function exists.

   **Remember for the exam**

   | Language | String length |
   |---|---|
   | PHP | `strlen($s)` |
   | C | `strlen(s)` (from `string.h`) |
   | Python | `len(s)` |
   | JavaScript / Java | `s.length` / `s.length()` |
   | SQL (MySQL) | `LENGTH(s)` / `CHAR_LENGTH(s)` |

   </blockquote>
   </details>

9. **PHP is widely used ________ scripting language that is especially suited for web development and can be embedded into html.** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. Open source general purpose  
   b. Proprietary general purpose  
   c. Open source special purpose  
   c. Proprietary special purpose

   answer: a — Open source general purpose  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Open source general purpose.** The official PHP manual describes PHP as "a widely-used open source general-purpose scripting language that is especially suited for web development and can be embedded into HTML."

   Let us break the definition down:

   - **Open source** – the PHP source code is free to read, use and change. Nobody has to pay a licence fee.
   - **General purpose** – PHP is not limited to one narrow job. It is mostly used for web pages, but it can also run command-line scripts and other programs.
   - **Scripting language** – PHP code is run by an interpreter (the Zend Engine) instead of being compiled to a separate executable file first.
   - **Embedded into HTML** – PHP code can sit inside an HTML page between `<?php` and `?>`. The server runs the PHP part and sends plain HTML to the browser.

   Why the other options are wrong:

   - **b. Proprietary general purpose** – PHP is not proprietary (owned and closed); it is open source.
   - **c. Open source special purpose** – PHP is especially good for the web, but the manual calls it general-purpose.
   - **c (second). Proprietary special purpose** – wrong on both words. (This option is printed with the letter c twice.)

   **Remember for the exam**

   - Full form: **PHP: Hypertext Preprocessor** (a recursive acronym); earlier "Personal Home Page".
   - Created by **Rasmus Lerdorf** in 1994.
   - Runs on the **server side**; file extension `.php`.
   - Variables start with `$`; statements end with `;`.

   </blockquote>
   </details>

10. **Which of the following is not true?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. PHP can be used develop applications  
   b. PHP makes a website dynamic  
   c. PHP applications cannot be compiled  
   d. PHP cannot be embedded into html

   answer: d — PHP cannot be embedded into html  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. PHP cannot be embedded into html.** This statement is false, because embedding into HTML is one of PHP's core features.

   The PHP manual itself says PHP "can be embedded into HTML". You write normal HTML and drop PHP code inside special tags `<?php ... ?>`. When a browser asks for the page, the web server runs the PHP part and sends only the resulting HTML back.

   ```php
   <!DOCTYPE html>
   <html>
   <body>
     <h1><?php echo "Welcome"; ?></h1>
   </body>
   </html>
   ```

   Why the other options are not the answer:

   - **a. PHP can be used to develop applications** – true. PHP powers web applications such as WordPress and many bank and e-commerce sites.
   - **b. PHP makes a website dynamic** – true. A *dynamic* site builds its pages on the server each time, for example from a database, instead of showing fixed files.
   - **c. PHP applications cannot be compiled** – this is also loosely worded. PHP is normally run by an interpreter, but internally the Zend Engine first compiles PHP code to *opcodes* (bytecode), and tools such as OPcache and the PHP 8 JIT compiler exist. Quiz keys treat (d) as the clearly false statement.

   **Remember for the exam**

   - PHP is **server-side**, **interpreted** (compiled to opcodes at run time), **open source**.
   - PHP code goes between `<?php` and `?>`; short echo tag `<?= ... ?>`.
   - A `.php` file can mix HTML, CSS, JavaScript and PHP.
   - Static site = fixed HTML files; dynamic site = pages generated on the server.

   </blockquote>
   </details>

11. **How do you write a conditional statement for executing some statements only if "1" is not equal to 5?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. if(1<>5)  
   b. if(1!=5)  
   c. if(1=!5)  
   d. if<>5

   answer: b — if(1!=5)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. `if(1!=5)`.** `!=` is the standard "not equal" operator, so the condition is true and the statements inside run.

   A *comparison operator* compares two values and gives `true` or `false`. The "not equal" operator returns `true` when the two values are different. Since 1 is not equal to 5, `1 != 5` is `true`.

   ```php
   <?php
   if (1 != 5) {
       echo "1 is not equal to 5";
   }
   ?>
   ```

   This question comes from a common quiz on JavaScript-style syntax, where `!=` is the only correct form. In PHP, the manual lists **both** `!=` and `<>` as "Not equal", so option a would also work in PHP. But in JavaScript, C, Java and most other languages `<>` is a syntax error, which is why `!=` is the expected answer.

   Why the other options are wrong:

   - **a. `if(1<>5)`** – works in PHP and SQL only; not valid in JavaScript or C. Not the standard form the question asks for.
   - **c. `if(1=!5)`** – there is no `=!` operator; it is read as assigning `!5` to `1`, which is an error.
   - **d. `if<>5`** – no left-hand value and no brackets; not valid syntax.

   **Remember for the exam**

   | Operator | Meaning (PHP) |
   |---|---|
   | `==` | equal after type conversion |
   | `===` | identical (same value and same type) |
   | `!=` or `<>` | not equal |
   | `!==` | not identical |
   | `<=>` | spaceship: returns -1, 0 or 1 |

   </blockquote>
   </details>

## Scripting & JavaScript (11)

1. **What is the use of Client-side scripting?** *[Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 818]*  
   (a) PHP  
   (b) Java Servlet  
   (c) JavaScript  
   (d) ASP.NET

   answer: c — JavaScript  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) JavaScript.** JavaScript is the standard client-side scripting language: its code runs inside the user's web browser.

   *Client-side scripting* means the script is downloaded with the page and runs on the user's own computer (the client), inside the browser. It is used to make pages interactive without asking the server again: checking a form before it is sent, showing or hiding menus, animations, and updating parts of a page with AJAX. *Server-side scripting* is the opposite: the code runs on the web server, and only its output (HTML) is sent to the browser.

   The question is worded oddly ("What is the use of..."), but it is asking which option is a client-side scripting language.

   Why the other options are wrong:

   - **(a) PHP** – runs on the web server.
   - **(b) Java Servlet** – a Java program that runs inside a server container such as Tomcat.
   - **(d) ASP.NET** – Microsoft's server-side framework.

   **Remember for the exam**

   | Client-side | Server-side |
   |---|---|
   | Runs in the browser | Runs on the web server |
   | JavaScript, (old) VBScript; HTML and CSS display the page | PHP, ASP.NET, JSP/Servlet, Python, Ruby, Node.js |
   | User can see the code | User sees only the output |
   | Cannot access the server's database directly | Can access databases and files |

   </blockquote>
   </details>

2. **(a) Write a JavaScript function to validate an email.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 236]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** Write a function that tests the email string against a *regular expression* (a pattern for matching text) with the `test()` method. `test()` returns `true` when the string matches the pattern and `false` when it does not.

   ```javascript
   function validateEmail(email) {
       const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
       return pattern.test(email);
   }

   console.log(validateEmail("student@example.com")); // true
   console.log(validateEmail("student@example"));     // false
   console.log(validateEmail("student example.com")); // false
   ```

   **How the pattern works:**
   - `^` and `$` mean the whole string must match, from start to end.
   - `[^\s@]+` means one or more characters that are not a space and not `@`. This is the user name part.
   - `@` must appear exactly once between the user name and the domain.
   - `[^\s@]+\.` is the domain name followed by a dot.
   - `[^\s@]{2,}` is the top-level domain (such as `com` or `org`) with at least 2 characters.

   **Remember for the exam:**
   - `regex.test(str)` returns a boolean; `str.match(regex)` returns the matched parts or `null`.
   - A regex checks only the **format** of an email. It cannot prove that the mailbox really exists; for that, the server sends a confirmation email.
   - HTML5 also gives basic checking with `<input type="email">`.
   - Always validate again on the server, because client-side JavaScript can be turned off.

   </blockquote>
   </details>

3. **a) JS Query তে Ajax কেন ব্যবহার করা হয়?** *[Titas Gas Sub-Assistant Engineer 24.05.2024 CMPCT 449 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** Ajax is used in jQuery to send data to and get data from the server **in the background, without reloading the whole web page**. Only the part of the page that needs new data is updated.

   **AJAX** stands for *Asynchronous JavaScript and XML*. *Asynchronous* means the browser sends the request and keeps working; the user can still scroll, type and click while the reply is on its way. When the reply comes back, a JavaScript function (called a *callback*) puts the new data into the page. Today the data is usually JSON, not XML, but the name stayed.

   **jQuery** is a JavaScript library. Writing Ajax with plain JavaScript (`XMLHttpRequest`) takes many lines and must handle browser differences. jQuery wraps this into short, simple methods:

   ```javascript
   $.ajax({
     url: "/api/products",
     type: "GET",
     success: function (data) {
       $("#list").html(data);   // update only this part of the page
     },
     error: function () {
       alert("Request failed");
     }
   });
   ```

   **Why it is useful**

   - Faster pages — only small pieces of data travel, not the full page.
   - Better user experience — no page flash or reload.
   - Typical uses: live search suggestions, form submission without reload, "load more" buttons, chat, checking whether a username is free.

   **Remember for the exam**

   | jQuery method | Use |
   |---|---|
   | `$.ajax()` | full control: URL, method, data, callbacks |
   | `$.get()` | short form for an HTTP GET request |
   | `$.post()` | short form for an HTTP POST request |
   | `$.getJSON()` | GET that expects JSON back |
   | `.load()` | load HTML from the server straight into an element |

   </blockquote>
   </details>

4. **Where can JavaScript code be placed in an html page?** *[Combined Bank Maintenance Engineer 2018 CMPCT 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025]*  
   A) <head>  
   B) <body>  
   C) both A and B  
   D) none

   answer: C — both A and B  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) both A and B.** JavaScript can be placed inside a `<script>` element in the `<head>`, in the `<body>`, or in an external `.js` file.

   The `<script>` tag can appear in either section of an HTML page:

   - **In `<head>`** – the script loads before the page content is shown. This suits code that must be ready early.
   - **In `<body>`** – usually just before the closing `</body>` tag. The HTML loads first, so the page appears faster and the script can safely use the page elements.
   - **External file** – `<script src="app.js"></script>` keeps the code in a separate file that many pages can share and the browser can cache.

   ```html
   <head>
     <script>console.log("in head");</script>
   </head>
   <body>
     <p>Hello</p>
     <script>console.log("in body");</script>
   </body>
   ```

   Why the other options are wrong:

   - **A) `<head>` only** and **B) `<body>` only** – each is incomplete, because both places are allowed.
   - **D) none** – wrong, since both places are valid.

   **Remember for the exam**

   - JavaScript goes inside the **`<script>`** element; an external file is linked with the `src` attribute.
   - External JS files have the extension **`.js`**, and the external file itself must not contain `<script>` tags.
   - `defer` runs the script after the HTML is parsed, in order; `async` runs it as soon as it downloads.
   - Placing scripts at the end of `<body>` speeds up the first display of the page.

   </blockquote>
   </details>

5. **What is the value of variable x after the following statement is executed in JavaScript var x2= "3" + "4" ?** *[Combined Bank Maintenance Engineer 2018 CMPCT 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1025]*  
   A) 34  
   B) 7  
   C) 0  
   D) undefine

   answer: A — 34  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) 34.** When both operands of `+` are strings, JavaScript joins them, so `"3" + "4"` gives the string `"34"`, not the number 7.

   In JavaScript the `+` operator has two jobs. With two numbers it adds them. But if either side is a string, MDN explains that the other side is converted to a string and the two are *concatenated* (joined). Here both `"3"` and `"4"` are strings (they are in quotes), so the result is the two-character string `"34"`. Running it in Node.js confirms this:

   ```javascript
   var x2 = "3" + "4";
   console.log(x2);        // 34
   console.log(typeof x2); // string
   ```

   (The question names the variable `x` but the code declares `x2`; the value is the same either way.)

   Why the other options are wrong:

   - **B) 7** – that would be `3 + 4`, with numbers and no quotes.
   - **C) 0** – nothing here produces zero.
   - **D) undefined** – the variable is given a value, so it is not undefined.

   **Remember for the exam**

   | Expression | Result |
   |---|---|
   | `"3" + "4"` | `"34"` |
   | `"3" + 4` | `"34"` |
   | `3 + 4 + "5"` | `"75"` (left to right: 7 then `"75"`) |
   | `"5" - 2` | `3` (`-` always does maths) |
   | `"5" * "2"` | `10` |
   | `Number("3") + Number("4")` | `7` |

   </blockquote>
   </details>

6. **Which is correct to open new window/tab of browser?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)]*  
   A) <a href=[http://www.example.com](http://www.example.com) target= "_blank"> new window/tab</a>  
   B) <a href=[http://www.example.com](http://www.example.com) target= "blank"> new window/tab</a>  
   C) <a href=[http://www.example.com](http://www.example.com) target= "_blank“new window”> new window</a>  
   D) None

   answer: A — <a href=[http://www.example.com](http://www.example.com) target= "_blank"> new window/tab</a>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) `<a href="http://www.example.com" target="_blank">`.** The value `_blank`, with the underscore, tells the browser to open the link in a new tab or window.

   The `target` attribute of the `<a>` (anchor) tag says *where* to open the linked page. HTML reserves a few special keyword values that start with an underscore. `_blank` means "a new, unnamed browsing context", which browsers show as a new tab (or a new window, depending on user settings).

   ```html
   <a href="http://www.example.com" target="_blank">new window/tab</a>
   ```

   Why the other options are wrong:

   - **B) `target="blank"`** – without the underscore it is not the keyword. It is treated as a window *named* "blank". The first click may open a new tab, but later clicks reuse that same tab, so it is not the correct way.
   - **C)** – the quotes are broken (`"_blank“new window”`), so the attribute value is invalid HTML.
   - **D) None** – wrong, because option A is correct.

   **Remember for the exam**

   | `target` value | Opens the link in |
   |---|---|
   | `_self` | the same tab (default) |
   | `_blank` | a new tab or window |
   | `_parent` | the parent frame |
   | `_top` | the full window, breaking out of all frames |

   - Modern browsers give `target="_blank"` the safety of `rel="noopener"`, so the new page cannot control the old one through `window.opener`.

   </blockquote>
   </details>

7. **Which is the correct variable declaration in JavaScript?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1044]*  
   A) var a= {'a', 'b', 'c'};  
   B) var a= {'a' 'b' 'c'}  
   C) var a= {“a” “b” “c”}  
   D) None

   answer: D — None  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) None.** All three declarations are syntax errors, because curly braces `{ }` create an *object*, and an object needs `key: value` pairs, not a bare list of values.

   In JavaScript:

   - **Square brackets `[ ]`** create an *array*: an ordered list of values separated by commas. MDN's example is `const fruits = ["Apple", "Banana"];`.
   - **Curly braces `{ }`** create an *object*: a set of named properties written as `key: value`.

   So a list of letters must be written with square brackets. Testing the three options in Node.js gives `SyntaxError: Unexpected string` for each one.

   ```javascript
   var a = ['a', 'b', 'c'];            // correct array
   var o = { x: 'a', y: 'b', z: 'c' }; // correct object
   var bad = {'a', 'b', 'c'};          // SyntaxError
   ```

   Why the other options are wrong:

   - **A) `{'a', 'b', 'c'}`** – values without keys inside braces; invalid.
   - **B) `{'a' 'b' 'c'}`** – no keys and no commas; invalid.
   - **C) `{"a" "b" "c"}`** – same problem, and it also uses curly "smart" quotes, which JavaScript does not accept as string quotes.

   **Remember for the exam**

   - Declare variables with `var` (function-scoped, old), `let` (block-scoped, can change) or `const` (block-scoped, cannot be reassigned).
   - Array: `[1, 2, 3]`; access with `arr[0]`; size with `arr.length`.
   - Object: `{name: "Ali", age: 20}`; access with `obj.name` or `obj["name"]`.
   - `typeof []` and `typeof {}` both give `"object"`; use `Array.isArray()` to test for an array.

   </blockquote>
   </details>

8. **Which one does run on client side?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   A) PHP  
   B) JavaScript  
   C) ASP.NET  
   D) None of these

   answer: B — JavaScript  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) JavaScript.** JavaScript code is sent to the browser and runs on the client (the user's computer).

   The *client* is the user's device and browser; the *server* is the computer that hosts the website. A client-side language runs inside the browser after the page is downloaded. It can react instantly to clicks and typing, check form fields, and change the page without reloading it. A server-side language runs on the web server, builds the page (often using a database), and sends only the finished HTML to the browser.

   Why the other options are wrong:

   - **A) PHP** – a server-side language; the browser never sees PHP code, only its output.
   - **C) ASP.NET** – Microsoft's server-side web framework.
   - **D) None of these** – wrong, since JavaScript does run on the client.

   **Remember for the exam**

   - Client-side: **JavaScript** (plus HTML and CSS for structure and style; VBScript in old Internet Explorer).
   - Server-side: **PHP, ASP.NET, JSP / Servlet, Python (Django), Ruby on Rails, Perl**.
   - **Node.js** lets JavaScript run on the server too, so JavaScript can be both.
   - Client-side code is visible to the user (View Source); server-side code is hidden.

   </blockquote>
   </details>

9. **A script is a ________** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 272 (ET: N/A)]*  
   a. Program of sequence of instructions that is interpreted or carried out by processes directly  
   b. Program or sequence of instructions that is interpreted or carried out by another program  
   c. Program or sequence of instructions that is interpreted or carried out by web services only  
   d. None of these

   answer: b — Program or sequence of instructions that is interpreted or carried out by another program  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b.** A script is a program or sequence of instructions that is interpreted or carried out by another program, not run directly by the computer's processor.

   TechTarget defines a script in exactly this way. The key idea is the "other program". A compiled program (for example a C program) is turned into machine code that the processor runs directly. A script stays as text, and a separate program reads it and carries out each instruction at run time. That separate program is an *interpreter* or a *host*: the browser runs JavaScript, the PHP engine runs PHP, and the shell runs a Bash script.

   Because of this extra step, scripts usually run a little slower than compiled programs, but they are quicker to write and change. Scripts are often used to automate tasks.

   Why the other options are wrong:

   - **a.** – says the script is carried out "by processes directly". A script is not run directly by the processor; it needs another program.
   - **c.** – says "by web services only". Scripts are run by many programs (browsers, shells, Office macros), not only web services.
   - **d. None of these** – wrong, since b is correct.

   **Remember for the exam**

   | Compiled program | Script |
   |---|---|
   | Translated to machine code before running | Read and run by an interpreter at run time |
   | Usually faster | Usually slower, easier to change |
   | Examples: C, C++ | Examples: JavaScript, PHP, Python, Perl, Bash |

   </blockquote>
   </details>

10. **What is the correct JavaScript syntax to view "Hello World"?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 272 (ET: N/A)]*  
   a. respone.write("Hellow World");  
   b. document.write("Hello World")  
   c. "Hello World"  
   d. echo("Hello World")

   answer: b — document.write("Hello World")  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. `document.write("Hello World")`.** In JavaScript, `document.write()` writes text or HTML straight into the web page.

   `document` is the JavaScript object that represents the current web page. Its `write()` method takes a string, reads it as HTML, and inserts it into the page while the page is loading. A semicolon at the end is optional in JavaScript, so the missing `;` is not a problem.

   ```html
   <script>
     document.write("Hello World");
   </script>
   ```

   MDN now marks `document.write()` as deprecated for new code: if it is called after the page has finished loading, it wipes the whole page. Modern code uses DOM methods instead, such as `element.textContent = "Hello World"`. For exam questions, though, `document.write()` is still the expected answer.

   Why the other options are wrong:

   - **a. `response.write(...)`** – from classic ASP (server-side); it is also misspelled here.
   - **c. `"Hello World"`** – just a string value; it does not display anything.
   - **d. `echo(...)`** – PHP's output statement, not JavaScript.

   **Remember for the exam**

   | Way to show output in JavaScript | Where it appears |
   |---|---|
   | `document.write()` | inside the page |
   | `element.innerHTML` / `textContent` | inside a chosen element |
   | `window.alert()` | a pop-up box |
   | `console.log()` | the browser console (for debugging) |

   </blockquote>
   </details>

11. **Inside which HTML element do we put the JavaScript?** *[Bangladesh Bank Assistant Programmer 2011 CMPCT 273 (ET: N/A)]*  
   a. <scripting>  
   b. <javascript>  
   c. <script>  
   d. <js>

   answer: c — <script>  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. `<script>`.** JavaScript code is placed inside the HTML `<script>` element.

   The `<script>` element tells the browser that its content is code to run, not text to show. You can write the code between `<script>` and `</script>`, or load it from a separate file with the `src` attribute. The element can go in the `<head>` or the `<body>`.

   ```html
   <script>
     alert("Hello");
   </script>

   <script src="main.js"></script>
   ```

   In old HTML you often saw `<script type="text/javascript">`, but in HTML5 JavaScript is the default, so the `type` attribute is not needed.

   Why the other options are wrong:

   - **a. `<scripting>`**, **b. `<javascript>`**, **d. `<js>`** – none of these is an HTML element. A browser would treat them as unknown tags and would not run the code.

   **Remember for the exam**

   - `<script>` for JavaScript; `<style>` for internal CSS; `<link>` for an external CSS file.
   - External JS: `<script src="file.js"></script>`.
   - `<noscript>` shows content when JavaScript is turned off.
   - Attributes `async` and `defer` control when an external script runs.

   </blockquote>
   </details>

## Web Services & APIs (11)

### REST APIs & Message Formats (10)

1. **Which data format is commonly used in REST API communication?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) CSV  
   B) XML  
   C) JSON  
   D) BSON

   answer: C — JSON  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) JSON.** Most REST APIs send and receive data as JSON (JavaScript Object Notation) because it is light, easy to read and easy to parse.

   A *REST API* is a way for programs to talk to each other over HTTP. The client sends a request to a URL (for example `GET /users/5`), and the server replies with a *representation* of the resource. REST does not force one format; GeeksforGeeks notes that representations are usually JSON or XML. In practice JSON is by far the most common, because every language can read it and JavaScript understands it natively.

   ```json
   { "id": 5, "name": "Rahim", "active": true }
   ```

   The format is announced in the HTTP header `Content-Type: application/json`.

   Why the other options are wrong:

   - **A) CSV** – comma-separated values, good for tables in spreadsheets, but it cannot show nested data well.
   - **B) XML** – REST can use XML, and older APIs did, but it is heavier because of opening and closing tags. It is not the most common choice today.
   - **D) BSON** – Binary JSON, used inside MongoDB for storage; it is not a normal REST message format.

   **Remember for the exam**

   - REST = **RE**presentational **S**tate **T**ransfer, proposed by Roy Fielding (2000).
   - SOAP APIs use **XML only**; REST can use JSON, XML, HTML or plain text.
   - JSON MIME type: `application/json`; XML: `application/xml`.
   - JSON data types: string, number, boolean, null, object `{}`, array `[]`.

   </blockquote>
   </details>

2. **Which REST constraint requires each request to contain the information needed to process it?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791]*  
   (a) Layered system  
   (b) Statelessness  
   (c) Code on demand  
   (d) Uniform interface

   answer: b — Statelessness  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Statelessness.** The stateless constraint says every request must carry all the information the server needs to handle it.

   In REST, *state* means what the server remembers about a client between requests, such as a login session. Under statelessness, the server stores no such session context. So each request must bring everything with it, for example the auth token in the `Authorization` header and all the needed parameters. Any server in a cluster can then handle any request, which makes REST easy to scale and recover.

   Why the other options are wrong:

   - **(a) Layered system** – the client cannot tell whether it is talking to the real server or to a middle layer such as a proxy, load balancer or API gateway.
   - **(c) Code on demand** – the server may send code (for example JavaScript) for the client to run. It is the only *optional* constraint.
   - **(d) Uniform interface** – resources are identified by URIs and handled in one standard way (HTTP methods, self-descriptive messages, HATEOAS).

   **Remember for the exam**

   | REST constraint | One-line idea |
   |---|---|
   | Client–server | UI and data storage are separated |
   | Stateless | each request is self-contained |
   | Cacheable | responses say whether they can be cached |
   | Uniform interface | standard URIs and HTTP methods |
   | Layered system | proxies and gateways can sit in between |
   | Code on demand | optional; server sends runnable code |

   </blockquote>
   </details>

3. **Which technology supports remote procedure calls with strongly service contracts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791]*  
   (a) CSS  
   (b) gRPC  
   (c) SMTP  
   (d) FTP

   answer: b — gRPC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) gRPC.** gRPC is a Remote Procedure Call framework in which every service is described by a strongly typed contract written in Protocol Buffers.

   A *Remote Procedure Call (RPC)* lets a program call a function that actually runs on another computer, as if it were a local function. In gRPC you first write a `.proto` file. This file is the *service contract*: it lists each remote method and the exact type of its request and response. Protocol Buffers (Protobuf) is the language used to write this contract (it is the IDL, *Interface Definition Language*) and also the compact binary format used on the wire. The `protoc` compiler then generates client and server code from it.

   ```proto
   service Greeter {
     rpc SayHello (HelloRequest) returns (HelloReply) {}
   }
   ```

   Because both sides share the same contract, a wrong type is caught at build time instead of at run time.

   Why the other options are wrong:

   - **(a) CSS** – styles web pages; it has nothing to do with remote calls.
   - **(c) SMTP** – the protocol for sending email.
   - **(d) FTP** – the protocol for transferring files.

   **Remember for the exam**

   - gRPC was created by **Google**; it runs over **HTTP/2** and supports streaming in both directions.
   - REST usually sends **JSON text**; gRPC sends **binary Protobuf**, so it is faster and smaller.
   - Other RPC/contract styles: SOAP (XML + WSDL contract), JSON-RPC, XML-RPC.

   </blockquote>
   </details>

4. **Which one of the following statements with respect to REST API is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 927]*  
   (a) A REST API would use a GET request to retrieve a record  
   (b) A REST API would use a DELETE request to delete a record  
   (c) The operations in a REST API can be called from any HTTP client  
   (d) None of the above statements is false

   answer: d — None of the above statements is false  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of the above statements is false.** Statements (a), (b) and (c) are all true for a REST API.

   A *REST API* exposes data as *resources*, each with its own URL, and uses the normal HTTP methods to act on them. Because REST is built on plain HTTP, any program that can send an HTTP request can use it.

   ![REST API architecture: the client sends an HTTP request to the REST API, which passes it to business logic and the database, and returns an HTTP response](images/web-technology-rest-api-architecture.webp)
   *Figure: How a REST API sits between the client and the server's logic and database. Source: GeeksforGeeks.*

   Checking each statement:

   - **(a) GET to retrieve a record** – true. GET reads a resource and does not change it.
   - **(b) DELETE to delete a record** – true. DELETE removes the resource at the given URL.
   - **(c) Can be called from any HTTP client** – true. A browser, `curl`, Postman, a mobile app or server code can all call it, since it is just HTTP.

   So no statement is false, and (d) is correct.

   **Remember for the exam**

   | HTTP method | CRUD action | Idempotent? |
   |---|---|---|
   | GET | Read | Yes |
   | POST | Create | No |
   | PUT | Replace / update | Yes |
   | PATCH | Partial update | Not guaranteed |
   | DELETE | Delete | Yes |

   *Idempotent* means sending the same request many times has the same effect as sending it once.

   </blockquote>
   </details>

5. **Which is the lightweight message format?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 168 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 953], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985]*  
   a) XML  
   b) JSON  
   c) SQL  
   d) HTML

   answer: b — JSON  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) JSON.** JSON (JavaScript Object Notation) is a lightweight, text-based format for sending data between a client and a server.

   "Lightweight" means the message carries very little extra text besides the data itself. JSON writes data as simple `"key": value` pairs inside curly braces, and lists inside square brackets. XML, by contrast, wraps every value in an opening and a closing tag, so the same data takes more bytes and more work to parse.

   ```json
   {"name": "Karim", "age": 25}
   ```

   ```xml
   <person><name>Karim</name><age>25</age></person>
   ```

   Why the other options are wrong:

   - **a) XML** – can exchange data, but it is verbose (heavier) because of its tags.
   - **c) SQL** – a query language for databases, not a message format.
   - **d) HTML** – a markup language for displaying web pages, not for exchanging data.

   **Remember for the exam**

   | Point | JSON | XML |
   |---|---|---|
   | Size | small, compact | larger, verbose |
   | Arrays | supported natively | no native array |
   | Comments | not allowed | allowed |
   | Namespaces | no | yes |
   | Parsing | fast and easy | slower |

   </blockquote>
   </details>

6. **Which one is modern light weight message exchange format?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 215 (ET: AUST)]*  
   A) JSON  
   B) XML  
   C) MX  
   D) HTML

   answer: A — JSON  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) JSON.** JSON (JavaScript Object Notation) is the modern lightweight format used to exchange data, especially by web APIs.

   JSON stores data as plain text in two simple structures: an *object* (`{ }`, a set of `"key": value` pairs) and an *array* (`[ ]`, an ordered list). It is easy for people to read, and almost every programming language has a built-in way to read and write it. In JavaScript, `JSON.parse()` turns JSON text into an object and `JSON.stringify()` turns an object back into JSON text.

   Why the other options are wrong:

   - **B) XML** – an older data exchange format; it works, but its tags make it heavier than JSON.
   - **C) MX** – not a data format. "MX" is the DNS *Mail Exchange* record type.
   - **D) HTML** – used to structure web pages for display, not to exchange data.

   **Remember for the exam**

   - JSON full form: **JavaScript Object Notation**; popularised by **Douglas Crockford**.
   - File extension `.json`; MIME type `application/json`.
   - Value types: string, number, `true`/`false`, `null`, object, array.
   - Keys must be in **double quotes**; no comments and no trailing commas.

   </blockquote>
   </details>

7. **Which one is modern lightweight message exchange format?** *[Combined Bank Maintenance Engineer 2018 CMPCT 224 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042]*  
   A) JSON  
   B) MX  
   C) HTML  
   D) XML

   answer: A — JSON  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) JSON.** JSON is the modern, lightweight, text-based format that web applications use to exchange data.

   JSON stands for *JavaScript Object Notation*. Although it came from JavaScript, it is language-independent. A JSON message is just text made of `"key": value` pairs, so it is small to send and quick to parse. That is why REST APIs, mobile apps and many configuration files use it.

   ```json
   {"account": "1234", "balance": 5000.50, "active": true}
   ```

   Why the other options are wrong:

   - **B) MX** – not a message format; in networking, MX is the DNS record that points to a domain's mail server.
   - **C) HTML** – a markup language for showing content in a browser.
   - **D) XML** – also used for data exchange, but much more verbose because every value needs start and end tags, so it is not the *lightweight* choice.

   **Remember for the exam**

   - `JSON.parse(text)` converts JSON text to a JavaScript object.
   - `JSON.stringify(obj)` converts an object to JSON text.
   - JSON supports arrays natively; XML supports comments and namespaces, JSON does not.
   - SOAP web services use XML; most REST APIs use JSON.

   </blockquote>
   </details>

8. **Which one is a modern lightweight message exchange format?** *[ICB Assistant Programmer 2017 NPU PreliAna 1032]*  
   (a) XML  
   (b) M  
   (c) JSON  
   (d) HTML

   answer: c — JSON  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) JSON.** JSON (JavaScript Object Notation) is a lightweight, text-based format for exchanging data, and most modern web APIs use it.

   A *data exchange format* is an agreed way of writing data as text so that two different programs can understand each other. JSON is called lightweight because it adds very little extra syntax around the data: just braces, brackets, colons, commas and quotes.

   ```json
   {
     "student": "Nadia",
     "marks": [80, 92, 75]
   }
   ```

   Why the other options are wrong:

   - **(a) XML** – a data exchange format too, but heavier, because every value sits between opening and closing tags.
   - **(b) M** – not a data format at all.
   - **(d) HTML** – used to display web pages, not to exchange data between programs.

   **Remember for the exam**

   | Format | Main use |
   |---|---|
   | JSON | lightweight data exchange (REST APIs) |
   | XML | data exchange with schemas, SOAP |
   | HTML | displaying web pages |
   | YAML | human-friendly config files |
   | CSV | simple tabular data |

   </blockquote>
   </details>

9. **Which one is modern lightweight message exchange format?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 246 (ET: N/A)]*  
   A) XM  
   B) MX  
   C) HTML  
   D) JSON (JavaScript Object Notation)

   answer: D — JSON (JavaScript Object Notation)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) JSON (JavaScript Object Notation).** JSON is the modern lightweight format for exchanging data between programs.

   JSON writes data as plain text using objects (`{ }`) and arrays (`[ ]`). It needs no closing tags, so messages are short and fast to parse. JavaScript reads it directly with `JSON.parse()`, and nearly every other language has a JSON library, so it became the default format for web APIs and AJAX calls.

   Why the other options are wrong:

   - **A) XM** – not a real format (a garbled form of XML). Even XML is heavier than JSON.
   - **B) MX** – the DNS Mail Exchange record, not a data format.
   - **C) HTML** – a markup language for displaying web pages.

   **Remember for the exam**

   - JSON is a **text** format and is **language-independent**.
   - JSON keys are always strings in **double quotes**.
   - AJAX (Asynchronous JavaScript and XML) today usually carries JSON, despite the "X" in its name.
   - JSON vs XML: JSON is smaller and faster; XML supports comments, attributes and namespaces.

   </blockquote>
   </details>

10. **Which command-line tool is used to call and test APIs?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Traceroute  
   B. cURL  
   C. Ping  
   D. Nslookup

   answer: B — cURL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) cURL.** cURL ("Client URL") is a command-line tool that sends requests to a URL and shows the response, so developers use it to call and test REST APIs straight from the terminal.

   An **API** (Application Programming Interface) lets one program ask another for data or actions. Web APIs, such as REST APIs, work over HTTP: the client sends a request (method, URL, headers, body) and the server replies with a status code and data, usually JSON. To test an API you need a tool that can build any HTTP request. **cURL** does exactly that. It was created by Daniel Stenberg (first released in 1998), is free and open source, is built into Linux, macOS and Windows 10/11, and supports many protocols: HTTP, HTTPS, FTP, SFTP, SMTP and more. Its library, **libcurl**, is used inside countless apps.

   ```bash
   curl https://api.example.com/users/5                       # GET
   curl -X POST https://api.example.com/users \
        -H "Content-Type: application/json" \
        -d '{"name":"Rahim"}'                                  # POST with JSON body
   curl -X PUT  -d '{"name":"Karim"}' https://api.example.com/users/5
   curl -X DELETE https://api.example.com/users/5
   curl -i https://example.com          # show response headers too
   curl -I https://example.com          # HEAD request, headers only
   curl -o page.html https://example.com   # save output to a file
   ```

   Why the other options are wrong:
   - **A) Traceroute** – shows the path (each router hop) packets take to reach a host, using TTL and ICMP. On Windows it is `tracert`. It does not call APIs.
   - **C) Ping** – checks whether a host is reachable and measures round-trip time using ICMP Echo Request/Reply. No HTTP.
   - **D) Nslookup** – queries DNS to find the IP address of a domain (or other DNS records). No HTTP.

   **Remember for the exam**

   | cURL option | Meaning |
   |---|---|
   | `-X` | HTTP method (GET, POST, PUT, DELETE, PATCH) |
   | `-H` | Add a request header |
   | `-d` | Send data in the body (makes it POST by default) |
   | `-i` | Include response headers in output |
   | `-I` | Send a HEAD request (headers only) |
   | `-o` / `-O` | Save output to a named file / to the remote file name |
   | `-L` | Follow redirects |
   | `-u user:pass` | Basic authentication |
   | `-v` | Verbose: show the full request and response |
   | `-k` | Ignore TLS certificate errors (testing only) |

   - Other API testing tools: **Postman**, Insomnia, HTTPie (`http` command), SoapUI (SOAP/REST), Swagger UI, JMeter (load testing). `wget` downloads files but is not designed for API testing.
   - Network diagnostic tools: `ping` (reachability), `traceroute`/`tracert` (path), `nslookup`/`dig` (DNS), `netstat`/`ss` (open connections, ports), `ipconfig`/`ifconfig`/`ip` (interface settings), `arp` (IP-to-MAC table).
   - REST APIs usually return JSON; SOAP APIs use XML envelopes.

   </blockquote>
   </details>

### Web Application Security (1)

1. **Between a client and a web server, which of the following used for inspecting the data that is sent from the client to the web server and blocking attacks such as SQL injection?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 923]*  
   (a) Cluster configuration  
   (b) Load balancing function  
   (c) SSL-VPN function  
   (d) WAF

   answer: d — WAF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) WAF.** A Web Application Firewall sits between the client and the web server, inspects the HTTP data the client sends, and blocks attacks such as SQL injection.

   A normal network firewall looks mainly at IP addresses and port numbers (layers 3 and 4). It does not look inside the request body, so it cannot see a harmful SQL query hidden in a form field. A *WAF* works at the **application layer (layer 7)**. It reads each HTTP request, compares it with rules or known attack patterns (for example a `'` followed by `OR 1=1` or `--`), and blocks or logs anything that looks like an attack before it reaches the web application.

   *SQL injection* is an attack in which the attacker types SQL code into an input box so that the database runs it.

   Why the other options are wrong:

   - **(a) Cluster configuration** – joins several servers to work as one for availability; it does not inspect traffic.
   - **(b) Load balancing function** – spreads requests across servers to share the load; it is not a security filter.
   - **(c) SSL-VPN function** – gives remote users a secure encrypted tunnel into the network; it encrypts traffic but does not check it for web attacks.

   **Remember for the exam**

   - A WAF protects against the **OWASP Top 10**: SQL injection, cross-site scripting (XSS), CSRF, file inclusion and others.
   - It is a kind of **reverse proxy** placed in front of web servers.
   - Deployment types: network-based (hardware), host-based (software), cloud-based.
   - Blocklist (negative) model blocks known bad patterns; allowlist (positive) model allows only known good traffic.
   - A WAF is an extra layer; the real fix for SQL injection is prepared statements (parameterised queries).

   </blockquote>
   </details>

## HTTP & Status Codes (11)

1. **A REST API successfully creates a new resource in response to a POST request. The most appropriate status code is:** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 774]*  
   (a) 200  
   (b) 201  
   (c) 301  
   (d) 401

   answer: b — 201  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 201.** HTTP status `201 Created` means the request succeeded and a new resource was created, which is exactly what a successful POST that creates something should return.

   An *HTTP status code* is a three-digit number the server sends back to say how a request went. MDN explains that 201 is most often sent in reply to a POST. The server usually adds a `Location` header with the URL of the new resource, and may also return the new item in the body.

   ```http
   HTTP/1.1 201 Created
   Location: http://example.com/users/123
   ```

   Why the other options are wrong:

   - **(a) 200 OK** – a general "success". It is fine for GET or for updates, but 201 is more precise when something new was created.
   - **(c) 301 Moved Permanently** – a redirect: the resource has a new permanent URL.
   - **(d) 401 Unauthorized** – the client must log in, or its credentials are wrong.

   **Remember for the exam**

   | Class | Meaning | Common codes |
   |---|---|---|
   | 1xx | Informational | 100 Continue |
   | 2xx | Success | 200 OK, 201 Created, 202 Accepted, 204 No Content |
   | 3xx | Redirection | 301 Moved Permanently, 302 Found, 304 Not Modified |
   | 4xx | Client error | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found |
   | 5xx | Server error | 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable |

   </blockquote>
   </details>

2. **Which status code indicates that a request has been accept processing?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791]*  
   (a) 200  
   (b) 201  
   (c) 202  
   (d) 409

   answer: c — 202  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 202.** `202 Accepted` means the server has accepted the request for processing, but the processing is not finished yet.

   MDN describes 202 as *non-committal*: the server only promises that it received and queued the request. The real work may happen later in another process or in a batch, and it might still fail. There is no standard way for the server to send the final result later, so the server usually returns a status URL that the client can check (poll) afterwards. This fits long-running jobs, such as generating a big report or sending bulk emails.

   ```http
   HTTP/1.1 202 Accepted
   Content-Type: application/json

   {"taskId": "123", "monitorUrl": "/tasks/123/status"}
   ```

   Why the other options are wrong:

   - **(a) 200 OK** – the request is fully done and the result is returned now.
   - **(b) 201 Created** – the request is done and a new resource has already been created.
   - **(d) 409 Conflict** – a client error: the request clashes with the current state of the resource (for example, two people editing the same record).

   **Remember for the exam**

   | Code | Work finished when the reply arrives? | Typical use |
   |---|---|---|
   | 200 OK | Yes | GET, or an update that returns data |
   | 201 Created | Yes | POST that creates a resource |
   | 202 Accepted | No (queued / async) | background jobs |
   | 204 No Content | Yes | DELETE or update with no body |

   </blockquote>
   </details>

3. **What does the acronym "HTTP" stand for in computing and networking?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 798]*  
   (a) Hyper Text Transfer Protocol  
   (b) High Transfer Text Protocol  
   (c) Hyperlink Transfer Technology Protocol  
   (d) Hyper Text Transmission Process

   answer: a — Hyper Text Transfer Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Hyper Text Transfer Protocol.** HTTP is the set of rules a web browser and a web server use to send web pages and other files to each other.

   **Why it is right:** A *protocol* is an agreed set of rules for talking over a network. In HTTP, the browser (the *client*) sends a **request**, such as `GET /index.html`, and the server sends back a **response** with a status code and the page. "Hypertext" means text that contains links to other text, which is exactly what web pages are. HTTP works at the **application layer** and is **stateless**: the server does not remember earlier requests, so websites use cookies or sessions to remember a user.

   **Why the other options are wrong:**
   - (b) High Transfer Text Protocol: not a real expansion; the first word is "Hyper", not "High".
   - (c) Hyperlink Transfer Technology Protocol: invented; the "T" stands for Text, and there is no "Technology".
   - (d) Hyper Text Transmission Process: HTTP is a *protocol*, not a process, and the word is "Transfer".

   **Remember for the exam:**

   | Term | Full form / key fact |
   |---|---|
   | HTTP | Hyper Text Transfer Protocol, default port 80 |
   | HTTPS | HTTP Secure (HTTP over TLS/SSL), port 443 |
   | HTML | Hyper Text Markup Language |
   | URL | Uniform Resource Locator |
   | WWW | World Wide Web, invented by Tim Berners-Lee |
   | Versions | HTTP/0.9 (1991), 1.0 (1996), 1.1 (1997), HTTP/2 (2015), HTTP/3 over QUIC (2022) |

   - HTTP is **stateless** and works on the **client-server** model.
   - Common methods: GET, POST, PUT, DELETE, HEAD.

   </blockquote>
   </details>

4. **What is a 404 Error?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 824]*  
   (a) Server is not found  
   (b) Requested web page or resource is not found on the server  
   (c) Internet connection is disconnected  
   (d) A security attack on a website

   answer: b — Requested web page or resource is not found on the server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Requested web page or resource is not found on the server.** A 404 means the server was reached and replied, but it has nothing at the URL that was asked for.

   **Why it is right:** Every HTTP response carries a three-digit *status code* that tells the browser how the request went. Codes starting with **4** are *client errors*: the problem is in the request itself. **404 Not Found** is sent when the URL does not point to any page or file on the server. Common causes are a mistyped link or a page that was deleted or moved without a redirect. A 404 does not say whether the page is gone forever; for a permanent removal the server should send **410 Gone**.

   **Why the other options are wrong:**
   - (a) Server is not found: if the server cannot be reached at all, there is no HTTP reply and so no status code. The browser shows a DNS or connection error instead.
   - (c) Internet connection is disconnected: that is a network problem on your side; no server answers, so no 404 is produced.
   - (d) A security attack: 404 is a normal response, not a sign of an attack.

   **Remember for the exam:**

   | Code | Meaning |
   |---|---|
   | 200 | OK (success) |
   | 301 / 302 | Moved Permanently / Found (redirect) |
   | 400 | Bad Request (wrong syntax) |
   | 401 | Unauthorized (login needed) |
   | 403 | Forbidden (logged in or not, access is refused) |
   | 404 | Not Found |
   | 410 | Gone (removed for good) |
   | 500 | Internal Server Error |
   | 503 | Service Unavailable |

   - Classes: 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error.

   </blockquote>
   </details>

5. **What does HTTP Status Code 500 indicate?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xx (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 886]*  
   (a) Bad Request  
   (b) Unauthorized Access  
   (c) Internal Server Error  
   (d) Not Found

   answer: c — Internal Server Error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Internal Server Error.** Status code 500 means the server hit an unexpected problem and could not finish the request.

   **Why it is right:** Status codes that start with **5** are *server errors*: the request was fine, but the server failed. **500 Internal Server Error** is the general "catch-all" code. The server sends it when something went wrong and no more specific 5xx code fits. Typical causes are a bug or unhandled exception in the server-side code, a wrong server configuration, running out of memory, or bad file permissions. The visitor cannot fix it; the site's owner has to look at the server logs.

   **Why the other options are wrong:**
   - (a) Bad Request is **400**, a client error caused by a badly formed request.
   - (b) Unauthorized is **401**, sent when the user must log in first.
   - (d) Not Found is **404**, sent when the URL does not exist on the server.

   **Remember for the exam:**

   | Code | Name | Simple meaning |
   |---|---|---|
   | 500 | Internal Server Error | general server failure |
   | 501 | Not Implemented | server does not support that method |
   | 502 | Bad Gateway | a proxy/gateway got a bad reply from the upstream server |
   | 503 | Service Unavailable | server overloaded or down for maintenance |
   | 504 | Gateway Timeout | upstream server took too long to reply |
   | 505 | HTTP Version Not Supported | server does not support that HTTP version |

   - 4xx = the client made a mistake; 5xx = the server made a mistake.

   </blockquote>
   </details>

6. **When we browse internet, browser store some data in the computer. We are talking about-** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 257 (ET: N/A)]*  
   a. Session  
   b. File  
   c. Memory  
   d. Cookie

   answer: d — Cookie  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. Cookie.** A cookie is a small piece of data that a website asks the browser to save on the user's computer, so the site can recognise the user later.

   **Why it is right:** HTTP is *stateless*: the server forgets you after each request. To remember you, the server sends a `Set-Cookie` header with a small name-value pair, such as `user_id=a3fWa`. The browser saves it on your computer. On every later request to the same site, the browser sends it back in a `Cookie` header. This is how a site keeps you logged in, keeps items in a shopping cart, and remembers settings like language or theme. Cookies are also used for tracking.

   **Why the other options are wrong:**
   - a. Session: a session is the server-side record of one user's visit. It is usually kept on the server; only its ID travels in a cookie.
   - b. File: too general. A cookie is stored as data by the browser, but "file" is not the name of this concept.
   - c. Memory: also too general; it does not name what the browser saves.

   **Remember for the exam:**

   | Fact | Detail |
   |---|---|
   | Who creates it | the server, using the `Set-Cookie` response header (JavaScript can also set one with `document.cookie`) |
   | Where it is stored | in the browser, on the user's computer |
   | How it returns | the browser sends it back in the `Cookie` request header |
   | Size | about 4 KB per cookie |
   | Session cookie | no expiry date; deleted when the browser session ends |
   | Persistent cookie | has `Expires` or `Max-Age`; stays until that time |
   | `HttpOnly` | JavaScript cannot read it (helps against XSS) |
   | `Secure` | sent only over HTTPS |
   | Third-party cookie | set by a domain other than the site you visit; used for tracking ads |

   </blockquote>
   </details>

7. **Programs that is automatically loaded and operates as a part of browser ----** *[BREB Assistant General Manager (IT) 2016 CMPCT 256 (ET: N/A)]*  
   A) Plug in  
   B) Add ones  
   C) Widgets  
   D) Utilities

   answer: A — Plug in  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Plug in.** A plug-in is a small program that the browser loads automatically and runs as part of itself, to handle content the browser cannot handle alone.

   **Why it is right:** A *plug-in* is a software component that adds a feature to an existing program (the *host*). It cannot run on its own; it lives inside the host. In older browsers, plug-ins such as **Adobe Flash Player**, the **Java plug-in** (for Java applets), **Microsoft Silverlight** and PDF readers were loaded automatically whenever a page needed them, and they ran inside the browser window. Modern browsers have removed these old plug-ins because they were a security risk, and now use HTML5 and *extensions* instead. Note: the words plug-in, add-on and extension are often used loosely for one another; this question uses the classic textbook term.

   **Why the other options are wrong:**
   - B) Add ones (add-ons): a broad umbrella word for anything the user adds to a browser, such as themes and extensions. The standard textbook answer for "automatically loaded and works as part of the browser" is plug-in.
   - C) Widgets: small standalone mini-apps on a desktop or web page (weather, clock); they are not part of the browser.
   - D) Utilities: system tools such as antivirus or disk cleaners; they run outside the browser.

   **Remember for the exam:**
   - Plug-in examples: Flash Player, Java plug-in, Silverlight, QuickTime, Adobe Reader plug-in.
   - Plug-in = runs inside the host program and depends on it.
   - Helper application = a separate program the browser starts for a file type (for example, a media player opening outside the browser).
   - Browser extension = adds features to the browser's own interface (ad blocker, password manager).
   - Flash reached end of life on 31 December 2020.

   </blockquote>
   </details>

8. **While browsing, internet browser stores some data in the computer. Which is called by?** *[BREB Assistant General Manager (IT) 2016 CMPCT 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   A) Session  
   B) File  
   C) Memory  
   D) Cookie

   answer: D — Cookie  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Cookie.** The data a browser saves on your computer for a website is called a cookie.

   **Why it is right:** A *cookie* is a tiny piece of text data (a name and a value, about 4 KB at most). The server sends it in the `Set-Cookie` header. The browser saves it on the user's machine and sends it back with every later request to that site. Because HTTP itself forgets each request, cookies are what let a site remember who you are, keep your cart, and keep your preferences.

   **Why the other options are wrong:**
   - A) Session: the session data normally stays on the **server**; the browser only holds a session ID, usually inside a cookie.
   - B) File: too general a word; it does not name the concept.
   - C) Memory: also too general; it is just where data can be kept, not what this data is called.

   **Remember for the exam:**

   | Fact | Detail |
   |---|---|
   | Who creates it | the server, using the `Set-Cookie` response header (JavaScript can also set one with `document.cookie`) |
   | Where it is stored | in the browser, on the user's computer |
   | How it returns | the browser sends it back in the `Cookie` request header |
   | Size | about 4 KB per cookie |
   | Session cookie | no expiry date; deleted when the browser session ends |
   | Persistent cookie | has `Expires` or `Max-Age`; stays until that time |
   | `HttpOnly` | JavaScript cannot read it (helps against XSS) |
   | `Secure` | sent only over HTTPS |
   | Third-party cookie | set by a domain other than the site you visit; used for tracking ads |

   - Three main uses of cookies: session management (login, cart), personalisation (language, theme), tracking.

   </blockquote>
   </details>

9. **Which of the following statements is true regarding Cookies?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 258 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   A) It is stored in web-client  
   B) It is stored in server  
   C) Each browsing time cookies become reset  
   D) It is client-side program

   answer: A — It is stored in web-client  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) It is stored in web-client.** A cookie is kept by the browser (the *web client*) on the user's own computer, not on the server.

   **Why it is right:** The *web client* is the browser. The server creates a cookie and sends it in the `Set-Cookie` response header, but the **browser stores it** on the user's machine. On later requests to the same site, the browser attaches the cookie in the `Cookie` request header. The server reads it to recognise the user. So a cookie is data that lives on the client side and travels to the server with each request.

   **Why the other options are wrong:**
   - B) It is stored in server: the server only creates and reads cookies; the data that stays on the server is called *session* data.
   - C) Each browsing time cookies become reset: only *session cookies* disappear when the browser closes. *Persistent cookies* have an `Expires` or `Max-Age` time and survive many visits.
   - D) It is client-side program: a cookie is plain text data (name = value). It cannot run any code. JavaScript is an example of a client-side program.

   **Remember for the exam:**

   | | Cookie | Session |
   |---|---|---|
   | Stored in | client (browser) | server |
   | Size | about 4 KB per cookie | much larger |
   | Security | user can see/change it | safer, user cannot see it |
   | Lifetime | until expiry date or browser close | until logout or timeout |

   - Browser storage that is **not** sent with every request: `localStorage` (no expiry) and `sessionStorage` (cleared when the tab closes).

   </blockquote>
   </details>

10. **Which HTTP method is used to update an item?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. GET  
   B. DELETE  
   C. PUT  
   D. HEAD

   answer: C — PUT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) PUT.** PUT sends a new version of a resource to a given URL and replaces (updates) what is stored there, so it is the standard HTTP method for updating an item.

   **HTTP methods** (also called verbs) tell the server what action the client wants on a resource (a user, a product, an order). In a **REST API** (Representational State Transfer, a common style of web API), the methods map to the four basic data operations called **CRUD**: Create, Read, Update, Delete.

   | CRUD action | HTTP method | Example |
   |---|---|---|
   | Create | POST | `POST /users` with the new user in the body |
   | Read | GET | `GET /users/5` |
   | Update (whole) | PUT | `PUT /users/5` with the full new user |
   | Update (part) | PATCH | `PATCH /users/5` with `{"email": "a@b.com"}` |
   | Delete | DELETE | `DELETE /users/5` |

   PUT normally sends the *complete* resource and replaces it. If you only want to change one field, **PATCH** (RFC 5789) is the partial-update method. MDN notes that PUT is always **idempotent** (sending the same request many times leaves the server in the same state as sending it once), while PATCH is not guaranteed to be.

   Why the other options are wrong:
   - **A) GET** – only reads (retrieves) data. It must not change anything on the server. It is safe and idempotent.
   - **B) DELETE** – removes a resource. It is idempotent: deleting an already-deleted item leaves the same result.
   - **D) HEAD** – same as GET but returns only the response headers, no body. Used to check if a resource exists, its size or last-modified date before downloading.

   **Remember for the exam**

   | Method | Safe? (no change) | Idempotent? | Has request body? |
   |---|---|---|---|
   | GET | Yes | Yes | No (normally) |
   | HEAD | Yes | Yes | No |
   | OPTIONS | Yes | Yes | Optional |
   | TRACE | Yes | Yes | No |
   | PUT | No | Yes | Yes |
   | DELETE | No | Yes | Optional |
   | POST | No | No | Yes |
   | PATCH | No | Not guaranteed | Yes |

   - **Safe** methods: GET, HEAD, OPTIONS, TRACE. **Idempotent** methods: all safe methods + PUT + DELETE.
   - POST is neither safe nor idempotent: sending it twice can create two orders.
   - OPTIONS returns which methods the server allows; browsers use it for CORS "preflight" requests.
   - CONNECT opens a tunnel, mainly for HTTPS through a proxy.
   - Typical success codes: 200 OK (GET/PUT), 201 Created (POST/PUT that creates), 204 No Content (DELETE/PUT with no body).
   - HTTP methods are defined in RFC 9110 (2022); PATCH is in RFC 5789.

   </blockquote>
   </details>

11. **Which HTTP status code is used for rate limiting?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. 408  
   B. 429  
   C. 431  
   D. 428

   answer: B — 429  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) 429.** HTTP status 429 "Too Many Requests" tells a client it has sent too many requests in a given amount of time; RFC 6585 itself calls this "rate limiting".

   **Rate limiting** means a server caps how many requests one client (an IP address, a user or an API key) may send per second, minute or day. It protects the server from overload, brute-force password guessing, scraping and simple DoS attacks. Think of a canteen that allows each student only two plates per lunch: ask for a third and you are told "too many, come back later". When the limit is crossed the server replies `429 Too Many Requests`, and it may add a **Retry-After** header telling the client how many seconds to wait.

   ```
   HTTP/1.1 429 Too Many Requests
   Retry-After: 60
   Content-Type: application/json

   {"error": "Rate limit exceeded. Try again in 60 seconds."}
   ```

   All of 428, 429 and 431 were added together in **RFC 6585** (April 2012, "Additional HTTP Status Codes"). Many APIs also send headers such as `X-RateLimit-Limit` and `X-RateLimit-Remaining` (not part of the RFC).

   Why the other options are wrong:
   - **A) 408 Request Timeout** – the server waited too long for the client to finish sending its request and closed the connection.
   - **C) 431 Request Header Fields Too Large** – the request headers (for example huge cookies) are too big for the server to process.
   - **D) 428 Precondition Required** – the server requires a *conditional* request (with a header like `If-Match`) to avoid the "lost update" problem when two clients edit the same resource.

   **Remember for the exam**

   | Class | Meaning | Common codes |
   |---|---|---|
   | 1xx | Informational | 100 Continue, 101 Switching Protocols (WebSocket) |
   | 2xx | Success | 200 OK, 201 Created, 202 Accepted, 204 No Content |
   | 3xx | Redirection | 301 Moved Permanently, 302 Found, 304 Not Modified, 307/308 redirects |
   | 4xx | Client error | 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 405 Method Not Allowed, 408, 409 Conflict, 418 I'm a teapot, 429 |
   | 5xx | Server error | 500 Internal Server Error, 501 Not Implemented, 502 Bad Gateway, 503 Service Unavailable, 504 Gateway Timeout |

   - 401 = not authenticated (who are you?); 403 = authenticated but not allowed.
   - 503 Service Unavailable can also carry Retry-After, but it means the server itself is overloaded or down; 429 means *this client* sent too many requests.
   - 511 Network Authentication Required (also RFC 6585) is used by Wi-Fi captive portals.
   - 304 Not Modified is used with caching (If-Modified-Since / ETag).
   - Responses with 428, 429 and 431 must not be stored by a cache (RFC 6585).

   </blockquote>
   </details>

## Full Stack & Web Servers (8)

### Web Servers & CMS (4)

1. **Which server commonly serves web pages and acts as a reverse proxy?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) MySQL  
   (b) Nginx  
   (c) DHCP  
   (d) Redis

   answer: b — Nginx  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Nginx.** Nginx is a fast web server that serves web pages and is also very widely used as a reverse proxy in front of other servers.

   **Why it is right:** A *web server* is software that receives HTTP requests and sends back web pages. A *reverse proxy* is a server that sits in front of one or more back-end servers. The client talks only to the proxy; the proxy forwards the request to the right back-end server and returns the answer. This hides the back-end, spreads the load, and can cache pages and handle HTTPS. Nginx (said "engine-x") was written by Igor Sysoev, started in 2002 and released in 2004. It can work as a web server, reverse proxy, load balancer, HTTP cache and mail proxy.

   ![Diagram showing clients connected to a forward proxy on the left, the internet in the middle, and a reverse proxy on the right that forwards requests to several servers](images/computer-network-security-forward-vs-reverse-proxy.webp)
   *Figure: A forward proxy acts for clients; a reverse proxy, such as Nginx, acts for servers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) MySQL: a relational database server; it stores data, it does not serve web pages.
   - (c) DHCP: a protocol/server that gives IP addresses to devices on a network.
   - (d) Redis: an in-memory key-value data store, used mainly as a cache or message broker.

   **Remember for the exam:**
   - Popular web servers: Apache HTTP Server, Nginx, Microsoft IIS, LiteSpeed, Caddy.
   - Java servlet containers: Apache Tomcat, Jetty.
   - Forward proxy = acts for the **client** (hides the client); reverse proxy = acts for the **server** (hides the server).
   - Load balancer = spreads requests across many servers.

   </blockquote>
   </details>

2. **Which of the following is not a web server?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 885]*  
   (a) Apache tomcat  
   (b) PHP  
   (c) Jetty  
   (d) Tornado

   answer: b — PHP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) PHP.** PHP is a server-side scripting language, not a web server. Tomcat, Jetty and Tornado are all web servers.

   **Why it is right:** A *web server* is a program that listens for HTTP requests and sends back responses. A *scripting language* is a language used to write the code that builds a page. **PHP** (PHP: Hypertext Preprocessor) code runs *inside* a web server such as Apache or Nginx (through a module or PHP-FPM). The web server receives the request, passes the `.php` file to the PHP engine, and sends the resulting HTML to the browser. So PHP needs a web server; it is not one.

   **Why the other options are wrong (each is a web server):**
   - (a) Apache Tomcat: an open-source web server and Java *servlet container* (it runs Java servlets and JSP) from the Apache Software Foundation.
   - (c) Jetty: a Java web server and servlet container, now maintained by the Eclipse Foundation; often embedded inside Java applications.
   - (d) Tornado: a non-blocking web server and web framework written in Python, first built at FriendFeed.

   **Remember for the exam:**

   | Software | What it is |
   |---|---|
   | Apache HTTP Server, Nginx, IIS, LiteSpeed | web servers |
   | Tomcat, Jetty | Java web servers / servlet containers |
   | Tornado | Python web server + framework |
   | PHP, Python, Ruby, Perl | server-side languages |
   | Laravel, Django, Express | web frameworks |
   | MySQL, PostgreSQL | database servers |

   - Note: PHP has a small built-in development server (`php -S`), but PHP itself is a language, not a production web server.

   </blockquote>
   </details>

3. **What is invoked via HTTP on the Web server computer when it responds to requests from a user's Web browser?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 116 (ET: N/A)]*  
   a) A Java application  
   b) A Java applet  
   c) A Java servlet  
   d) None of the above is correct

   answer: c — A Java servlet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) A Java servlet.** A servlet is a Java program that runs on the web server and is called through HTTP to build the response to a browser's request.

   **Why it is right:** A *servlet* is a Java class that lives inside a *servlet container* (also called a servlet engine), such as Apache Tomcat. The steps are:

   - Step 1: The browser sends an HTTP request to a URL.
   - Step 2: The container finds the servlet mapped to that URL (in `web.xml` or with `@WebServlet`).
   - Step 3: The container calls the servlet's `service()` method, which calls `doGet()` or `doPost()`.
   - Step 4: The servlet builds the reply (often HTML, sometimes using a database) and the container sends it back as the HTTP response.

   ![Diagram showing a web browser sending HTTP requests to a web server, which runs a Java servlet program connected to a database and returns the HTTP response](images/web-technology-servlet-architecture.webp)
   *Figure: A servlet runs on the server and answers the browser's HTTP request. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - a) A Java application: a normal standalone program started with a `main()` method; it is not invoked by HTTP requests.
   - b) A Java applet: a small Java program that was downloaded and ran **inside the browser** on the client, not on the server. Applets are now obsolete.
   - d) None of the above: wrong, because option c is correct.

   **Remember for the exam:**
   - Servlet life cycle: `init()` once, `service()` for each request, `destroy()` once at the end.
   - Servlets are faster than CGI because one servlet object handles many requests with threads; CGI starts a new process for each request.
   - JSP (JavaServer Pages) is turned into a servlet by the container.
   - Applet = client side; servlet = server side.

   </blockquote>
   </details>

4. **Word Press can be called as ________** *[BREB Assistant General Manager (IT) 2016 CMPCT 256 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1041]*  
   A) Static website  
   B) Dynamic website  
   C) Content Managed website  
   D) E-Commerce website

   answer: C — Content Managed website  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Content Managed website.** WordPress is a *content management system* (CMS), so a site built with it is a content-managed website.

   **Why it is right:** A *content management system* is software that lets people create, edit and publish web pages through an admin panel, without writing HTML by hand. **WordPress** is the most popular CMS in the world. It was first released on 27 May 2003 by Matt Mullenweg and Mike Little. It is written in **PHP** and stores its content in a **MySQL or MariaDB** database. It started as a blogging tool but now runs all kinds of sites with the help of *themes* (for design) and *plugins* (for extra features).

   **Why the other options are wrong:**
   - A) Static website: a static site is a set of fixed HTML files that look the same for everyone. WordPress builds pages from a database, so it is not static.
   - B) Dynamic website: WordPress sites are dynamic in a technical sense, because pages are generated by PHP on each request. But "dynamic" describes many kinds of sites; the term that names what WordPress specifically is, is CMS.
   - D) E-Commerce website: WordPress can run a shop with a plugin such as WooCommerce, but selling online is not what WordPress is by default.

   **Remember for the exam:**

   | CMS | Language |
   |---|---|
   | WordPress | PHP |
   | Joomla | PHP |
   | Drupal | PHP |
   | Magento (e-commerce) | PHP |
   | Shopify | hosted e-commerce platform |

   - WordPress.org = free open-source software you host yourself; WordPress.com = a hosted service by Automattic.

   </blockquote>
   </details>

### Cisco Telephony/Server Platforms (4)

1. **What type of system is Cisco mail platform?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Linux  
   b. MAC  
   c. Windows  
   d. Atari

   answer: a — Linux  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Linux.** Cisco's unified messaging platform, Cisco Unity Connection, runs on Cisco's own Linux-based appliance operating system.

   **Why it is right:** Cisco Unity Connection is Cisco's voice-mail and messaging platform. Cisco says it runs on the **Cisco Unified Communications Operating System**, which is **Linux-based**. This is the same operating system that Cisco Unified Communications Manager (CUCM, the IP phone call-control server) uses. An *appliance OS* is an operating system that comes locked down and pre-installed with one product, so the customer manages the product, not the OS. Cisco also hardens it with SELinux security policies.

   Note on ambiguity: the question does not name the exact product. Very old Cisco Unity (before Unity Connection) ran on Windows, and Cisco's IronPort email security appliances run AsyncOS, which is based on FreeBSD. For the Cisco unified communications and messaging line that these bank exams refer to, the standard answer is Linux.

   **Why the other options are wrong:**
   - b. MAC: macOS runs only on Apple hardware; Cisco servers do not use it.
   - c. Windows: used only by older Cisco Unity versions; the current platform moved to Linux.
   - d. Atari: Atari was a 1970s-80s game and home computer brand, not a server operating system.

   **Remember for the exam:**
   - Cisco Unified Communications OS = Linux-based (Red Hat based) appliance OS.
   - Runs CUCM (call control), Unity Connection (voicemail), IM and Presence.
   - Old hardware: Cisco MCS (Media Convergence Server); newer: virtual machines on Cisco UCS (Unified Computing System).
   - Cisco IOS = operating system of Cisco routers and switches.

   </blockquote>
   </details>

2. **Where the application server is installed for the web server?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 269 (ET: N/A)]*  
   a. Cisco MCS with cisco-based Windows operating system  
   b. Cisco MCS with cisco-based Unix operating system  
   c. Cisco MCS with cisco-based Linux operating system  
   d. Cisco MCS with cisco-based MAC operating system

   answer: c — Cisco MCS with cisco-based Linux operating system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Cisco MCS with cisco-based Linux operating system.** Cisco installs its unified communications application servers on Cisco MCS hardware running Cisco's own Linux-based operating system.

   **Why it is right:** **MCS** stands for **Media Convergence Server**. It was Cisco's line of server hardware for its voice and messaging software, such as Cisco Unified Communications Manager (CUCM, formerly CallManager) and Cisco Unity Connection. These applications come as an *appliance*: the server is shipped with the operating system and the application already installed together. Cisco's documents say this OS, the **Cisco Unified Communications Operating System**, is **Linux-based**. Customers who used other approved hardware had to buy this Cisco-built OS separately.

   Note: very early CallManager versions ran on Windows on MCS hardware. Cisco moved to the Linux appliance model from CUCM 5.0 onward, which is the answer textbooks and these exams use.

   **Why the other options are wrong:**
   - a. Windows: only the old CallManager/Unity releases used Windows; the current platform is Linux.
   - b. Unix: Cisco's OS for these servers is Linux-based, not a Unix such as Solaris or AIX.
   - d. MAC: Cisco does not use macOS on any server product.

   **Remember for the exam:**
   - MCS = Media Convergence Server (older Cisco hardware).
   - UCS = Unified Computing System (newer Cisco server hardware; apps run as virtual machines).
   - CUCM = Cisco Unified Communications Manager (IP telephony call control).
   - Unity Connection = Cisco voicemail and unified messaging.
   - All of them share the Linux-based Cisco Unified Communications OS.

   </blockquote>
   </details>

3. **From where the data is captured in the SQL Server Database?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. Automatic call decider  
   b. Automation call distributor  
   c. Automatic call distributor  
   d. Automatic historical data

   answer: c — Automatic call distributor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Automatic call distributor.** In a call-centre system, the call data stored in the SQL Server database is captured from the ACD (Automatic Call Distributor).

   An **ACD** is the telephone system in a call centre that receives incoming calls and routes each one to a free agent or queue. While doing this, it produces data about every call: when it arrived, how long it waited, which agent took it and how long the talk lasted. In call-centre software such as Cisco Unified Contact Center (ICM), a *Peripheral Gateway* collects these events from the ACD, and a *Logger* writes them into a Microsoft SQL Server database. Reports are later built from that database.

   **Why the other options are wrong:**
   - a. Automatic call decider — no such device.
   - b. Automation call distributor — wrong wording; the correct term is *Automatic* Call Distributor.
   - d. Automatic historical data — this is the *stored result*, not the place the data comes from.

   **Remember for the exam:**
   - ACD = Automatic Call Distributor (routes incoming calls to agents).
   - IVR = Interactive Voice Response (press 1 for ..., press 2 for ...).
   - CTI = Computer Telephony Integration (links phone system and computer).
   - In Cisco ICM: Router decides where calls go, Logger stores the data in SQL Server, HDS (Historical Data Server) keeps historical data for reporting.

   </blockquote>
   </details>

4. **What is the purpose of data logger?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. keeps historical data  
   b. keeps all the data for delivery purpose  
   c. keeps the code for the tracking  
   d. keeps automatic call distribution

   answer: a — keeps historical data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. keeps historical data.** A data logger records data over time and keeps it, so it can be used later as historical data for reports and analysis.

   A **data logger** is a device or software component that automatically records data as events happen and stores it with a time stamp. In call-centre systems such as Cisco ICM/UCCE, the **Logger** writes call records and configuration data into a SQL Server database. That stored history is then replicated to a Historical Data Server and used for reports, for example "how many calls came in last month". So its purpose is to keep historical data.

   **Why the other options are wrong:**
   - b. Keeps all the data for delivery purpose — a logger stores data for records and reporting, not for delivering it somewhere.
   - c. Keeps the code for the tracking — a logger stores data, not program code.
   - d. Keeps automatic call distribution — call distribution is the job of the ACD, not the logger.

   **Remember for the exam:**
   - Data logger = records data over time with time stamps (temperature loggers, call loggers, event logs).
   - Logged data → historical database → reports and trend analysis.
   - Real-time data shows what is happening now; historical data shows what happened before.

   </blockquote>
   </details>

## CSS & Styling (2)

1. **What does CSS stand for?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 867]*  
   (a) Computer Style Sheets  
   (b) Creative Style Sheets  
   (c) Cascading Style Sheets  
   (d) Colorful Style Sheets

   answer: c — Cascading Style Sheets  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Cascading Style Sheets.** CSS is the language used to describe how HTML elements look: colours, fonts, spacing and page layout.

   **Why it is right:** HTML gives a page its structure (headings, paragraphs, images). **CSS** controls the presentation. A CSS rule has a *selector* (which elements to style) and one or more *declarations* (property: value pairs):

   ```css
   h1 {
     color: blue;
     font-size: 32px;
   }
   ```

   The word **"cascading"** describes how the browser decides which rule wins when several rules target the same element. It looks at importance (`!important`), *specificity* (how exact the selector is) and source order (a later rule beats an earlier one with equal weight).

   **Why the other options are wrong:**
   - (a) Computer Style Sheets: not the real expansion.
   - (b) Creative Style Sheets: not the real expansion.
   - (d) Colorful Style Sheets: not the real expansion; colour is only one thing CSS controls.

   **Remember for the exam:**
   - CSS was proposed by **Hakon Wium Lie** in 1994; it is maintained by the **W3C**.
   - Three ways to add CSS: **inline** (`style` attribute), **internal** (`<style>` tag in `<head>`), **external** (a `.css` file linked with `<link rel="stylesheet">`).
   - Priority: inline > internal/external (later one wins) > browser default.
   - Specificity order: inline style > ID selector (`#id`) > class (`.class`) > element (`p`).
   - Comments in CSS: `/* ... */`.

   </blockquote>
   </details>

2. **Which CSS property is used to set the thickness or boldness of the text?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 7 (ET: BIBM)]*  
   a) font-size  
   b) font-style  
   c) font-weight  
   d) font-family

   answer: c — font-weight  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) font-weight.** The `font-weight` property sets how thick (bold) or thin the characters of the text are.

   **Why it is right:** `font-weight` accepts keywords or numbers. `normal` equals `400` and `bold` equals `700`. Numbers run from 1 to 1000; higher means bolder. `bolder` and `lighter` make the text one step heavier or lighter than its parent element. The weights you can really see depend on which weights the chosen font has.

   ```css
   p      { font-weight: bold; }   /* same as 700 */
   .light { font-weight: 300; }    /* light */
   span   { font-weight: bolder; } /* one step bolder than parent */
   ```

   **Why the other options are wrong:**
   - a) font-size: sets how **big** the text is, for example `16px` or `1.5em`.
   - b) font-style: sets `normal`, `italic` or `oblique` (slanted text), not thickness.
   - d) font-family: chooses the **typeface**, for example `Arial, sans-serif`.

   **Remember for the exam:**

   | Property | Controls | Example values |
   |---|---|---|
   | `font-weight` | thickness | normal (400), bold (700), 100 to 900 |
   | `font-style` | slant | normal, italic, oblique |
   | `font-size` | size | 16px, 1.2em, 120% |
   | `font-family` | typeface | "Times New Roman", serif |
   | `font-variant` | small capitals | normal, small-caps |
   | `text-decoration` | lines | underline, line-through, none |
   | `text-transform` | letter case | uppercase, lowercase, capitalize |

   - In HTML, the `<b>` and `<strong>` tags also make text bold.

   </blockquote>
   </details>
