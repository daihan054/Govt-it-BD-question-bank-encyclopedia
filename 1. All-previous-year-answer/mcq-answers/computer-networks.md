<!-- TOC START -->
**Table of Contents** — 13 subtopics · 476 questions

- [Application Layer Protocols (96)](#application-layer-protocols-96)
- [Networking Fundamentals & Terminology (82)](#networking-fundamentals--terminology-82)
  - [Core Networking Concepts & Protocols (70)](#core-networking-concepts--protocols-70)
  - [Network Types & Topology (12)](#network-types--topology-12)
- [Network Devices & Configuration (63)](#network-devices--configuration-63)
- [Subnetting & IP Addressing (52)](#subnetting--ip-addressing-52)
- [OSI & TCP-IP Model (33)](#osi--tcp-ip-model-33)
- [Wireless & Mobile Communication (30)](#wireless--mobile-communication-30)
- [Multiplexing & Data Rate (28)](#multiplexing--data-rate-28)
- [Physical Layer & Transmission Media (26)](#physical-layer--transmission-media-26)
- [Data Transmission & Modes (19)](#data-transmission--modes-19)
- [IPv6 Addressing (19)](#ipv6-addressing-19)
- [Routing Protocols (19)](#routing-protocols-19)
- [Error Detection & Correction (5)](#error-detection--correction-5)
- [Switching Techniques (4)](#switching-techniques-4)

<!-- TOC END -->

---

## Application Layer Protocols (96)

1. **What is the default port number of HTTPS?** *[Assistant Maintenance Engineer 28-11-2026], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   A) 22  
   B) 80  
   C) 443  
   D) 25

   answer: C — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) 443.** HTTPS (HyperText Transfer Protocol Secure) listens on TCP port 443 by default.

   A *port number* is a 16-bit number that tells the computer which program (service) should receive the data. The IP address finds the machine; the port finds the service on that machine. HTTPS is plain HTTP sent inside an encrypted TLS (Transport Layer Security) tunnel, and the standard port reserved for it is 443. When you type `https://example.com`, the browser quietly connects to port 443.

   **Why the other options are wrong**
   - **A) 22** – used by SSH (Secure Shell) for secure remote login.
   - **B) 80** – used by plain, unencrypted HTTP.
   - **D) 25** – used by SMTP for sending email.

   **Remember for the exam**

   | Port | Protocol | Transport | Job |
   |---|---|---|---|
   | 20 / 21 | FTP | TCP | File transfer (20 = data, 21 = control) |
   | 22 | SSH | TCP | Secure remote login |
   | 23 | Telnet | TCP | Remote login, plain text (insecure) |
   | 25 | SMTP | TCP | Sending email |
   | 53 | DNS | UDP and TCP | Name to IP address |
   | 67 / 68 | DHCP | UDP | Automatic IP setup (67 server, 68 client) |
   | 80 | HTTP | TCP | Normal web pages |
   | 110 | POP3 | TCP | Download email |
   | 143 | IMAP | TCP | Read email kept on the server |
   | 443 | HTTPS | TCP | Secure web pages |

   - Ports 0–1023 are called *well-known ports*.
   - Secure versions get their own ports: POP3S 995, IMAPS 993, LDAPS 636.

   </blockquote>
   </details>

2. **Which protocol automatically assigns IP addresses to network devices?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) DHCP  
   C) SMTP  
   D) FTP

   answer: B — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) DHCP.** DHCP (Dynamic Host Configuration Protocol) gives every device an IP address automatically when it joins the network.

   Without DHCP, an administrator would have to type an IP address, subnet mask, default gateway and DNS server into every computer by hand. A DHCP server keeps a *pool* (a range) of free addresses. It *leases* (lends for a fixed time) one address to each new device. The device and server talk in four steps called **DORA**:

   ![DHCP DORA sequence: the client sends DISCOVER, the server replies OFFER, the client sends REQUEST and the server confirms with ACKNOWLEDGE](images/computer-networks-dhcp-dora-session.png)
   *Figure: The four DHCP messages (DORA) between client and server. Source: Wikimedia Commons.*

   - **Discover** – the new client broadcasts "Is there a DHCP server?"
   - **Offer** – a server offers a free IP address.
   - **Request** – the client asks to take that address.
   - **Acknowledge** – the server confirms, and the lease starts.

   **Why the other options are wrong**
   - **A) DNS** – converts domain names into IP addresses; it does not hand out addresses.
   - **C) SMTP** – sends email.
   - **D) FTP** – transfers files.

   **Remember for the exam**
   - DHCP works at the Application Layer and runs over **UDP**: server port **67**, client port **68**.
   - It gives: IP address, subnet mask, default gateway, DNS server address, lease time.
   - A *DHCP relay agent* forwards DHCP messages between different subnets.
   - Manually typed addresses are called *static*; DHCP addresses are *dynamic*.

   </blockquote>
   </details>

3. **Which protocol translates domain names into IP addresses?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) DNS  
   C) SNMP  
   D) SSH

   answer: B — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) DNS.** DNS (Domain Name System) translates a domain name like `www.google.com` into the IP address that computers actually use.

   People remember names, but computers route data using IP addresses. DNS works like the phone book of the Internet. When you type a name in the browser, your computer first checks its own *cache* (a short-term memory of recent answers). If the answer is not there, it asks a *DNS resolver*, which asks the root server, then the TLD (top-level domain, such as `.com`) server, and finally the *authoritative* server that holds the real record.

   ![DNS lookup steps: browser asks a recursive resolver, which queries the root, TLD and authoritative DNS servers and returns the IP address so the browser can reach the website](images/computer-networks-dns-lookup-steps.webp)
   *Figure: How a DNS lookup finds the IP address of a website. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **A) FTP** – File Transfer Protocol, moves files between computers.
   - **C) SNMP** – Simple Network Management Protocol, monitors network devices.
   - **D) SSH** – Secure Shell, gives encrypted remote login.

   **Remember for the exam**
   - DNS uses **port 53**: mostly UDP for normal queries, TCP for zone transfers and large replies.
   - Name → IP is a *forward lookup*; IP → name is a *reverse lookup* (PTR record).
   - Common records: **A** (IPv4), **AAAA** (IPv6), **MX** (mail server), **CNAME** (alias), **NS** (name server).
   - Hierarchy order: Root → TLD → Authoritative name server.

   </blockquote>
   </details>

4. **Which protocol is commonly used to securely access and manage a remote Linux server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Telnet  
   B) FTP  
   C) SSH  
   D) HTTP

   answer: C — SSH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) SSH.** SSH (Secure Shell) gives an encrypted command-line login to a remote Linux server.

   To *encrypt* data means to scramble it so only the right receiver can read it. SSH encrypts the whole session, including the username and password, so someone watching the network sees only unreadable data. That is why system administrators use SSH to log in to Linux servers, run commands and manage them from far away. SSH can also log in with *key pairs* (a public key and a private key) instead of passwords.

   **Why the other options are wrong**
   - **A) Telnet** – also gives remote command-line access, but it sends everything, even passwords, as plain text. SSH replaced it.
   - **B) FTP** – only transfers files; it does not give a shell, and it is not encrypted.
   - **D) HTTP** – carries web pages, not a remote terminal.

   **Remember for the exam**

   | Protocol | Port | Encrypted? | Use |
   |---|---|---|---|
   | SSH | 22 (TCP) | Yes | Secure remote login, commands |
   | Telnet | 23 (TCP) | No | Old remote login |
   | SFTP / SCP | 22 (run over SSH) | Yes | Secure file copy |
   | FTP | 20/21 (TCP) | No | File transfer |
   | RDP | 3389 (TCP) | Yes | Windows remote desktop |

   </blockquote>
   </details>

5. **Which protocol is used to retrieve email from a mail server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) POP3  
   C) ARP  
   D) DHCP

   answer: B — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) POP3.** POP3 (Post Office Protocol version 3) is used by an email client to fetch mail from the mail server.

   Email uses two kinds of protocols. A *push* protocol sends mail forward; a *pull* protocol fetches mail that is waiting for you. SMTP is the push protocol. POP3 and IMAP are pull protocols. POP3 connects to the server, downloads the messages to your computer, and by default deletes them from the server. IMAP (Internet Message Access Protocol) is the other retrieval protocol; it keeps the mail on the server so you can read it from many devices.

   **Why the other options are wrong**
   - **A) SMTP** – sends mail; it does not retrieve it.
   - **C) ARP** – Address Resolution Protocol, finds the MAC address for an IP address on a LAN.
   - **D) DHCP** – gives IP addresses to devices automatically.

   **Remember for the exam**

   | Protocol | Job | Port | Secure port |
   |---|---|---|---|
   | SMTP | Send (push) | 25 / 587 | 465 |
   | POP3 | Download and usually delete | 110 | 995 |
   | IMAP | Keep on server, sync many devices | 143 | 993 |

   - SMTP = sending; POP3 and IMAP = receiving.
   - All three run over TCP.

   </blockquote>
   </details>

6. **Which port is used by DNS by default?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 25  
   B) 80  
   C) 53  
   D) 110

   answer: C — 53  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) 53.** DNS (Domain Name System) uses port 53 by default.

   DNS turns names such as `www.example.com` into IP addresses. A normal lookup is a small question and a small answer, so DNS sends it over **UDP** port 53. UDP (User Datagram Protocol) is fast because it does not set up a connection first. DNS switches to **TCP** port 53 when the reply is too large for one UDP packet, and for *zone transfers* (copying a whole DNS database from a primary server to a secondary server).

   **Why the other options are wrong**
   - **A) 25** – SMTP, for sending email.
   - **B) 80** – HTTP, for normal web pages.
   - **D) 110** – POP3, for downloading email.

   **Remember for the exam**
   - DNS: port 53, UDP for queries, TCP for zone transfers.
   - DHCP: UDP 67 (server) and 68 (client).
   - SNMP: UDP 161 (queries) and 162 (traps).
   - NTP: UDP 123.
   - TFTP: UDP 69.
   - HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23 – all TCP.

   </blockquote>
   </details>

7. **Which protocol is commonly used to synchronize network device clocks?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) LDAP  
   C) NTP  
   D) TFTP

   answer: C — NTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) NTP.** NTP (Network Time Protocol) keeps the clocks of computers, servers and network devices in step with each other.

   Correct time matters: log files from many routers must line up, security certificates have start and end dates, and login systems such as Kerberos reject requests if clocks differ too much. NTP works as a tree of time sources called *strata*. **Stratum 0** is a very accurate reference clock (atomic clock or GPS). **Stratum 1** servers connect directly to stratum 0. **Stratum 2** servers copy time from stratum 1, and so on down. A device asks an NTP server for the time, measures the network delay, and corrects its own clock.

   **Why the other options are wrong**
   - **A) SMTP** – sends email.
   - **B) LDAP** – reads and manages directory data such as user accounts.
   - **D) TFTP** – Trivial File Transfer Protocol, a very simple file-transfer protocol (often used to load router images).

   **Remember for the exam**
   - NTP uses **UDP port 123** and works at the Application Layer.
   - Lower stratum number = closer to the true clock = more accurate.
   - SNTP is a simpler version of NTP; PTP (Precision Time Protocol) is more precise for special networks.
   - TFTP uses UDP port 69.

   </blockquote>
   </details>

8. **Which protocol provides directory access and is commonly used with centralized authentication services?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DHCP  
   B) DNS  
   C) LDAP  
   D) SMTP

   answer: C — LDAP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) LDAP.** LDAP (Lightweight Directory Access Protocol) is used to read and manage a *directory* – a central database of users, groups, computers and other objects – and it is widely used for central login.

   In an organisation, every employee's account is stored once in a directory server such as Microsoft Active Directory or OpenLDAP. When a user logs in to a PC, an email system or a web app, that system asks the directory over LDAP: "Is this username and password correct?" This step is called a *bind*. So one account works everywhere, which is *centralized authentication*. Each entry in the directory has a unique *Distinguished Name (DN)*, for example `cn=Rahim,ou=IT,dc=bank,dc=com`.

   **Why the other options are wrong**
   - **A) DHCP** – gives IP addresses automatically.
   - **B) DNS** – converts names to IP addresses.
   - **D) SMTP** – sends email.

   **Remember for the exam**
   - LDAP port **389**; LDAP over SSL/TLS (**LDAPS**) port **636**.
   - Active Directory uses LDAP to access the directory and Kerberos (port 88) for ticket-based login.
   - Directory tree terms: `dc` = domain component, `ou` = organizational unit, `cn` = common name.
   - RADIUS and TACACS+ are other central authentication protocols, often used for network devices.

   </blockquote>
   </details>

9. **Which protocol is commonly used to send email between mail servers?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 767]*  
   (a) SMTP  
   (b) FTP  
   (c) SNMP  
   (d) DHCP

   answer: a — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) SMTP.** SMTP (Simple Mail Transfer Protocol) carries email from the sender's mail server to the receiver's mail server.

   SMTP is a *push* protocol: it only pushes mail forward. Your email program (the *user agent*, such as Outlook) hands the message to your mail server. A *Message Transfer Agent (MTA)* on that server then uses SMTP over TCP to deliver it to the receiver's mail server. The receiver later pulls it from his mailbox with POP3 or IMAP.

   ![Email delivery model: the sender's user agent hands mail to an MTA, SMTP carries it across the Internet to the receiver's MTA server, and the receiver reads it through a message access agent such as POP3 or IMAP](images/computer-networks-smtp-mail-transfer-model.webp)
   *Figure: SMTP (MTA client and server) moves the mail; POP3/IMAP (message access agent) lets the receiver read it. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(b) FTP** – transfers files, not email.
   - **(c) SNMP** – monitors and manages network devices.
   - **(d) DHCP** – assigns IP addresses automatically.

   **Remember for the exam**
   - SMTP → sending; POP3 → downloading; IMAP → reading and syncing on the server.
   - SMTP ports: **25** (server to server), **587** (client submission with TLS), 465 (old SMTPS).
   - SMTP runs over **TCP**.
   - MX record in DNS tells SMTP which server receives mail for a domain.
   - MIME lets email carry attachments, images and non-English text.

   </blockquote>
   </details>

10. **What is the default port number for HTTPS?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 767], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 870]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 443.** HTTPS (HyperText Transfer Protocol Secure) uses TCP port 443 by default.

   An *IP address* tells which computer to reach; a *port number* tells which program on that computer should get the data. The pair `IP:port` is called a *socket*. For example, `192.168.1.10:443` means "the HTTPS service on the computer 192.168.1.10". HTTPS is HTTP wrapped in TLS (Transport Layer Security) encryption, so passwords and card numbers cannot be read on the way.

   **Why the other options are wrong**
   - **(a) 21** – FTP control (commands) port.
   - **(b) 25** – SMTP, sending email.
   - **(c) 80** – plain HTTP without encryption.

   **Remember for the exam**

   | Port | Protocol | Transport | Job |
   |---|---|---|---|
   | 20 / 21 | FTP | TCP | File transfer (20 = data, 21 = control) |
   | 22 | SSH | TCP | Secure remote login |
   | 23 | Telnet | TCP | Remote login, plain text (insecure) |
   | 25 | SMTP | TCP | Sending email |
   | 53 | DNS | UDP and TCP | Name to IP address |
   | 67 / 68 | DHCP | UDP | Automatic IP setup (67 server, 68 client) |
   | 80 | HTTP | TCP | Normal web pages |
   | 110 | POP3 | TCP | Download email |
   | 143 | IMAP | TCP | Read email kept on the server |
   | 443 | HTTPS | TCP | Secure web pages |

   </blockquote>
   </details>

11. **Which HTTP method is commonly used to retrieve a resource from a server?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 768]*  
   (a) GET  
   (b) POST  
   (c) DELETE  
   (d) PATCH

   answer: a — GET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) GET.** The HTTP GET method asks the server to send back a resource (a page, an image or some data).

   HTTP (HyperText Transfer Protocol) works by *requests* and *responses*. Each request carries a *method* (a verb) that tells the server what the client wants to do. GET only reads; it should not change anything on the server, so it is called a *safe* method. GET sends its parameters in the URL, for example `/search?q=dhcp`, which is why GET requests can be bookmarked and cached.

   **Why the other options are wrong**
   - **(b) POST** – sends data to the server, usually to create something new (for example, submitting a form).
   - **(c) DELETE** – removes a resource.
   - **(d) PATCH** – changes only part of an existing resource.

   **Remember for the exam**

   | Method | Action (CRUD) | Changes server? | Idempotent? |
   |---|---|---|---|
   | GET | Read | No | Yes |
   | POST | Create | Yes | No |
   | PUT | Replace / update whole | Yes | Yes |
   | PATCH | Partial update | Yes | Not necessarily |
   | DELETE | Delete | Yes | Yes |
   | HEAD | Like GET, headers only | No | Yes |

   - *Idempotent* means sending the same request many times has the same effect as sending it once.
   - Status codes: 200 OK, 201 Created, 404 Not Found, 500 Internal Server Error.

   </blockquote>
   </details>

12. **Which protocol resolves domain names to IP addresses?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) DHCP  
   (b) DNS  
   (c) ARP  
   (d) NAT

   answer: b — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DNS.** DNS (Domain Name System) resolves (converts) a domain name into its IP address.

   When you type `www.bb.org.bd`, your computer cannot use the name directly; it needs an IP address. It asks a DNS resolver. The resolver follows the DNS tree – root server, then TLD server (`.bd`), then the domain's *authoritative* server – and returns the IP address. The answer is cached for a while so the next lookup is faster.

   **Why the other options are wrong**
   - **(a) DHCP** – gives a device its own IP address; it does not look up other names.
   - **(c) ARP** – Address Resolution Protocol, turns an IP address into a MAC (hardware) address on the local network.
   - **(d) NAT** – Network Address Translation, changes private IP addresses into a public IP address at the router.

   **Remember for the exam**

   | Protocol | Converts | From → To |
   |---|---|---|
   | DNS | Name resolution | Domain name → IP address |
   | ARP | Address resolution | IP address → MAC address |
   | RARP | Reverse | MAC address → IP address |
   | NAT | Translation | Private IP → Public IP |
   | DHCP | Assignment | Gives a device its IP setup |

   - DNS port 53 (UDP and TCP).
   - `nslookup` and `dig` are commands to test DNS.

   </blockquote>
   </details>

13. **Which server is used to map ip address dynamically while connecting to the internet?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) DNS  
    খ) Proxy  
    গ) DHCP  
    ঘ) All of the above

   answer: গ — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) DHCP.** A DHCP (Dynamic Host Configuration Protocol) server assigns IP addresses to devices dynamically, that is, automatically and only for a lease period, whenever they connect.

   *Dynamic* here means the address is not fixed by hand; the server picks a free one from its address pool and lends it. When the lease ends, or the device leaves, the address goes back to the pool for another device. Home Wi-Fi routers and ISPs use DHCP so that a phone or laptop gets online without any manual setting.

   **Why the other options are wrong**
   - **(ক) DNS** – converts domain names into IP addresses; it does not give addresses to devices.
   - **(খ) Proxy** – a middle server that sends web requests on behalf of clients, for caching, filtering or hiding the client.
   - **(ঘ) All of the above** – wrong, because only DHCP does dynamic IP assignment.

   **Remember for the exam**
   - DHCP steps: Discover → Offer → Request → Acknowledge (**DORA**).
   - DHCP uses UDP ports 67 (server) and 68 (client).
   - It gives: IP address, subnet mask, default gateway, DNS server.
   - If no DHCP server answers, Windows picks an APIPA address in `169.254.x.x`.
   - BOOTP was the older protocol that DHCP replaced.

   </blockquote>
   </details>

14. **Which protocol is primarily used to browse websites?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) FTP  
    খ) HTTP  
    গ) SMTP  
    ঘ) POP3

   answer: খ — HTTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) HTTP.** HTTP (HyperText Transfer Protocol) is the protocol a web browser uses to request and receive web pages.

   When you open a website, the browser sends an HTTP *request* (for example, `GET /index.html`) to the web server, and the server sends back an HTTP *response* containing the page. HTTP is *stateless*: each request is handled on its own, and the server does not remember earlier requests unless cookies or sessions are used. Today most sites use HTTPS, which is the same HTTP inside TLS encryption.

   **Why the other options are wrong**
   - **(ক) FTP** – transfers files between computers.
   - **(গ) SMTP** – sends email.
   - **(ঘ) POP3** – downloads email from a mail server.

   **Remember for the exam**
   - HTTP port 80, HTTPS port 443, both over TCP.
   - HTTP was created by Tim Berners-Lee for the World Wide Web.
   - A URL has parts: scheme (`https`), host (`www.example.com`), path (`/index.html`).
   - HTML is the language of the page; HTTP is the protocol that carries it.

   </blockquote>
   </details>

15. **Which protocol is used by network management applications to query and collect monitoring data from routers, switches, and servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) SMTP  
   (b) SNMP  
   (c) NTP  
   (d) TFTP

   answer: b — SNMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SNMP.** SNMP (Simple Network Management Protocol) lets a central management program ask routers, switches and servers for their status and collect monitoring data.

   SNMP has three parts. The **manager** (also called NMS, Network Management Station) is the monitoring software. The **agent** is a small program running on each device. The **MIB** (Management Information Base) is the agent's list of values, such as CPU load, interface traffic or errors; each value has an ID called an OID. The manager sends a *GetRequest*, and the agent answers. The agent can also send a *Trap* – an alert sent on its own when something goes wrong, such as a link going down.

   ![SNMP architecture: an SNMP manager (NMS) sends commands over the network to SNMP agent software on routers and switches, which read their MIB database and send responses back](images/computer-networks-snmp-architecture.jpg)
   *Figure: SNMP manager, agents and MIB. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) SMTP** – sends email.
   - **(c) NTP** – synchronizes clocks.
   - **(d) TFTP** – a very simple file-transfer protocol.

   **Remember for the exam**
   - SNMP runs over **UDP**: port **161** for queries, port **162** for traps.
   - Messages: GetRequest, GetNextRequest, GetBulkRequest, SetRequest, Response, Trap, InformRequest.
   - SNMPv1 and v2c use a plain-text *community string*; **SNMPv3** adds authentication and encryption.

   </blockquote>
   </details>

16. **What is the standard port number used by Secure Shell (SSH) for encrypted remote access?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Port 20  
   (b) Port 22  
   (c) Port 25  
   (d) Port 443

   answer: b — Port 22  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Port 22.** SSH (Secure Shell) listens on TCP port 22 by default.

   SSH makes an encrypted connection between your computer and a remote machine. Over it you can log in to a command line, run commands, copy files with SCP or SFTP, and forward other traffic through a secure *tunnel*. Port 22 is the standard port, though an administrator can change it in the server settings.

   **Why the other options are wrong**
   - **(a) Port 20** – FTP data channel.
   - **(c) Port 25** – SMTP, sending email.
   - **(d) Port 443** – HTTPS, secure web traffic.

   **Remember for the exam**
   - FTP 20 (data) and 21 (control); SSH 22; Telnet 23; SMTP 25.
   - SFTP and SCP run over SSH, so they also use port 22.
   - Telnet (23) is the insecure, plain-text alternative that SSH replaced.
   - RDP (Windows Remote Desktop) uses port 3389.

   </blockquote>
   </details>

17. **What is the full form of DHCP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 797]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Digital Host Configuration Protocol  
   (c) Dynamic Hardware Communication Protocol  
   (d) Data Host Communication Process

   answer: a — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Dynamic Host Configuration Protocol.** DHCP is short for Dynamic Host Configuration Protocol.

   Each word has a meaning. *Dynamic*: the address is given automatically and can change. *Host*: any device on the network (PC, phone, printer). *Configuration*: the network settings the host needs – IP address, subnet mask, default gateway and DNS server. *Protocol*: the agreed set of rules for the client and server to talk. A DHCP server lends these settings to every host, so no one has to type them by hand.

   **Why the other options are wrong**
   - **(b) Digital Host Configuration Protocol** – the first word is *Dynamic*, not *Digital*.
   - **(c) Dynamic Hardware Communication Protocol** – it configures hosts; it is not about hardware communication.
   - **(d) Data Host Communication Process** – not a real expansion.

   **Remember for the exam**
   - DHCP uses UDP ports 67 (server) and 68 (client).
   - Four steps: Discover, Offer, Request, Acknowledge (DORA).
   - Related full forms: DNS = Domain Name System; ARP = Address Resolution Protocol; NAT = Network Address Translation; APIPA = Automatic Private IP Addressing.

   </blockquote>
   </details>

18. **Which protocol operates at the Application Layer to provide automatic dynamic IP address configuration to host devices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 782]*  
   (a) ARP  
   (b) DHCP  
   (c) ICMP  
   (d) IGMP

   answer: b — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DHCP.** DHCP (Dynamic Host Configuration Protocol) is the Application Layer protocol that gives hosts their IP address and other settings automatically.

   A new device has no IP address, so it broadcasts a *DHCP Discover* message. A DHCP server replies with an *Offer*, the client sends a *Request* for it, and the server sends an *Acknowledge*. After these four steps (DORA) the host has an IP address, subnet mask, default gateway and DNS server for a fixed *lease* time.

   ![DHCP DORA sequence: the client sends DISCOVER, the server replies OFFER, the client sends REQUEST and the server confirms with ACKNOWLEDGE](images/computer-networks-dhcp-dora-session.png)
   *Figure: The four DHCP messages (DORA) between client and server. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - **(a) ARP** – Address Resolution Protocol, finds the MAC address for a known IP address on the LAN. It does not hand out IP addresses.
   - **(c) ICMP** – Internet Control Message Protocol, carries error and test messages such as `ping`; it is a Network Layer helper.
   - **(d) IGMP** – Internet Group Management Protocol, manages membership of multicast groups at the Network Layer.

   **Remember for the exam**

   | Protocol | Layer (TCP/IP view) | Job |
   |---|---|---|
   | DHCP | Application (over UDP 67/68) | Automatic IP setup |
   | DNS | Application (port 53) | Name → IP |
   | ICMP | Network | Errors, ping, traceroute |
   | IGMP | Network | Multicast groups |
   | ARP | Between Network and Data Link | IP → MAC |

   </blockquote>
   </details>

19. **Which protocol is commonly used to securely access a remote Linux server through a command-line interface?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) Telnet  
   (b) SSH  
   (c) FTP  
   (d) SNMP

   answer: b — SSH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SSH.** SSH (Secure Shell) gives a secure, encrypted command-line connection to a remote Linux server.

   SSH encrypts everything that travels between the two computers, including the login password, so an attacker who captures the traffic cannot read it. It also checks the server's identity using a *host key*, so you know you reached the real server. Administrators can log in with a password or, more safely, with an SSH *key pair* (a public key stored on the server and a private key kept by the user). By default SSH listens on TCP port 22.

   **Why the other options are wrong**
   - **(a) Telnet** – gives remote command-line access too, but sends all data, even passwords, in plain text. It is insecure and has been replaced by SSH.
   - **(c) FTP** – only transfers files; it does not give a shell, and it is not encrypted.
   - **(d) SNMP** – monitors and manages network devices; it is not an interactive login.

   **Remember for the exam**
   - SSH 22, Telnet 23, FTP 20/21, SNMP 161/162.
   - Popular SSH client on Windows: PuTTY; command on Linux: `ssh user@host`.
   - SCP and SFTP copy files securely over SSH.
   - SSH-2 is the current version; SSH-1 is old and insecure.

   </blockquote>
   </details>

20. **A bank employee uses Microsoft Outlook to receive emails. Which protocol downloads emails to the local computer and usually removes them from the mail server?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 451], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 801]*  
   (a) SMTP  
   (b) IMAP  
   (c) POP3  
   (d) SNMP

   answer: c — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) POP3.** POP3 (Post Office Protocol version 3) downloads email to the local computer and, by default, deletes it from the mail server.

   Outlook can be set up to receive mail with POP3 or IMAP. With **POP3**, the mail is copied to the PC and then usually removed from the server, so the mail lives on that one computer and you can read it offline. With **IMAP** (Internet Message Access Protocol), the mail stays on the server and is only synchronized, so the same mailbox looks the same on a phone, a laptop and webmail.

   **Why the other options are wrong**
   - **(a) SMTP** – used to send mail, not to receive it.
   - **(b) IMAP** – receives mail but keeps it on the server; it does not usually remove it.
   - **(d) SNMP** – network device monitoring, not email.

   **Remember for the exam**

   | Feature | POP3 | IMAP |
   |---|---|---|
   | Where mail stays | Downloaded to device, usually deleted from server | Stays on server |
   | Many devices | Poor | Good (synced) |
   | Offline reading | Yes | Only cached copies |
   | Port / secure port | 110 / 995 | 143 / 993 |

   - SMTP (port 25/587) sends; POP3 and IMAP receive.

   </blockquote>
   </details>

21. **What is the Port number of HTTPS?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 25.07.2026 NPU PreliAna 816]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 443.** HTTPS uses TCP port 443, while plain HTTP uses port 80.

   HTTPS (HyperText Transfer Protocol Secure) is ordinary HTTP sent through TLS (Transport Layer Security). TLS gives three things: *encryption* (no one can read the data), *integrity* (no one can change it without being noticed) and *authentication* (a digital certificate proves the website is real). The browser shows a padlock and the URL starts with `https://`.

   **Why the other options are wrong**
   - **(a) 21** – FTP control port.
   - **(b) 25** – SMTP, sending email.
   - **(c) 80** – plain HTTP, not encrypted.

   **Remember for the exam**

   | Feature | HTTP | HTTPS |
   |---|---|---|
   | Default port | 80 | 443 |
   | Encryption | None | TLS (older: SSL) |
   | Certificate | Not needed | Needed (from a CA) |
   | URL starts with | `http://` | `https://` |

   - CA = Certificate Authority, the trusted body that signs website certificates.
   - SSL is deprecated; modern HTTPS uses TLS 1.2 or TLS 1.3.

   </blockquote>
   </details>

22. **What is DHCP?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 472], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 823]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Data Host Control Protocol  
   (c) Digital Hypertext Configuration Protocol  
   (d) Dynamic Hardware Communication Protocol

   answer: a — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Dynamic Host Configuration Protocol.** DHCP stands for Dynamic Host Configuration Protocol; it gives devices their IP settings automatically.

   A DHCP server keeps a pool of free IP addresses. When a device joins the network, the server *leases* one address to it for a set time, together with the subnet mask, default gateway and DNS server address. This saves the administrator from setting every device by hand and avoids two devices getting the same address by mistake (an *IP conflict*).

   **Why the other options are wrong**
   - **(b) Data Host Control Protocol** – wrong words; it is *Dynamic* and *Configuration*.
   - **(c) Digital Hypertext Configuration Protocol** – *Hypertext* belongs to HTTP, not DHCP.
   - **(d) Dynamic Hardware Communication Protocol** – not a real expansion.

   **Remember for the exam**
   - DHCP = Application Layer, UDP ports 67 (server) / 68 (client).
   - DORA = Discover, Offer, Request, Acknowledge.
   - *Lease time* = how long the client may keep the address; the client tries to renew at half the lease time.
   - A *reservation* makes the DHCP server always give the same IP to one MAC address.

   </blockquote>
   </details>

23. **HTTP stands for** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 478], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) Hyper Text Transfer Protocol  
   (b) HighText Transfer Program  
   (c) Hyper Transfer Text Process  
   (d) Hyper Tool Transfer Protocol

   answer: a — Hyper Text Transfer Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Hyper Text Transfer Protocol.** HTTP means HyperText Transfer Protocol – the rules for moving web pages between a browser and a web server.

   *Hypertext* is text that contains links (hyperlinks) to other text. *Transfer* means carrying it across the network. *Protocol* means the agreed set of rules. A browser (client) sends an HTTP request, and the web server sends back an HTTP response with the page, usually written in HTML.

   **Why the other options are wrong**
   - **(b) HighText Transfer Program** – "HighText" and "Program" are not part of the name.
   - **(c) Hyper Transfer Text Process** – word order and last word are wrong.
   - **(d) Hyper Tool Transfer Protocol** – "Tool" is not part of the name.

   **Remember for the exam**
   - HTTP = HyperText Transfer Protocol (port 80); HTTPS = HTTP Secure (port 443).
   - HTML = HyperText Markup Language; URL = Uniform Resource Locator; WWW = World Wide Web.
   - FTP = File Transfer Protocol; SMTP = Simple Mail Transfer Protocol.
   - HTTP is *stateless*: each request is independent.

   </blockquote>
   </details>

24. **What is the HTTPs Port Number?** *[Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) 21  
   (b) 80  
   (c) 443  
   (d) 2

   answer: c — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 443.** The default HTTPS port is 443.

   HTTPS (HyperText Transfer Protocol Secure) is HTTP protected by TLS encryption. Because it is a different service from plain HTTP, it has its own well-known port. Many protocols follow this pattern: the secure version gets a separate port number from the plain version.

   **Why the other options are wrong**
   - **(a) 21** – FTP control port.
   - **(b) 80** – plain HTTP.
   - **(d) 2** – not used by any common web service.

   **Remember for the exam**

   | Plain protocol | Port | Secure version | Port |
   |---|---|---|---|
   | HTTP | 80 | HTTPS | 443 |
   | Telnet | 23 | SSH | 22 |
   | FTP | 21 | SFTP (over SSH) / FTPS | 22 / 990 |
   | SMTP | 25 | SMTP submission with TLS | 587 (465) |
   | POP3 | 110 | POP3S | 995 |
   | IMAP | 143 | IMAPS | 993 |
   | LDAP | 389 | LDAPS | 636 |

   </blockquote>
   </details>

25. **Which protocol is used for file transfer?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) SMTP  
   (b) FTP  
   (c) NMP  
   (d) TELNET

   answer: b — FTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) FTP.** FTP (File Transfer Protocol) is the standard protocol for uploading and downloading files between a client and a server.

   FTP uses **two TCP connections**. The *control connection* on port 21 carries commands such as login, `LIST` and `GET`. The *data connection* (port 20 in active mode) carries the file itself. Because FTP sends the username and password in plain text, secure versions are used today: **SFTP** (runs over SSH) and **FTPS** (FTP with TLS).

   **Why the other options are wrong**
   - **(a) SMTP** – Simple Mail Transfer Protocol, sends email.
   - **(c) NMP** – not a standard protocol name; it is probably a misprint of SNMP (Simple Network Management Protocol), which monitors network devices.
   - **(d) TELNET** – short for *teletype network*; gives a plain-text remote login, not file transfer.

   **Remember for the exam**
   - FTP: TCP ports 20 (data) and 21 (control); *out-of-band* control because commands and data travel on separate connections.
   - TFTP (Trivial FTP): UDP port 69, no login, very simple.
   - SFTP: port 22 over SSH.
   - Active vs passive FTP: in passive mode the client opens both connections, which works better through firewalls.

   </blockquote>
   </details>

26. **Which protocol is primarily used for securely browsing the web?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) HTTP  
   (b) FTP  
   (c) HTTPS  
   (d) SMTP

   answer: c — HTTPS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) HTTPS.** HTTPS (HyperText Transfer Protocol Secure) is the protocol for secure web browsing.

   HTTPS sends HTTP through TLS (Transport Layer Security). Before any page is sent, the browser and server do a *TLS handshake*: the server shows its digital certificate, both sides agree on encryption keys, and then all traffic is encrypted. This protects login details and payments, especially on public Wi-Fi, and proves the site is genuine.

   **Why the other options are wrong**
   - **(a) HTTP** – used for browsing, but it is not encrypted, so it is not secure.
   - **(b) FTP** – transfers files, not web pages; it is not encrypted either.
   - **(d) SMTP** – sends email.

   **Remember for the exam**
   - HTTPS port 443; HTTP port 80.
   - HTTPS = HTTP + TLS (older name SSL).
   - Three security goals of TLS: confidentiality (encryption), integrity, authentication.
   - Typical algorithms: RSA or ECDHE for key exchange, AES for data encryption, SHA-256 for hashing.
   - Browser sign: padlock icon and `https://` in the address bar.

   </blockquote>
   </details>

27. **A user reports the internet is down. You can Ping 8.8.8.8 but cannot browse "www.google.com". What is the most likely issue?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) The ISP gateway is down  
   (b) The DNS server is unreachable or misconfigured  
   (c) The network cable is unplugged  
   (d) The DHCP server is full

   answer: b — The DNS server is unreachable or misconfigured  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The DNS server is unreachable or misconfigured.** If `ping 8.8.8.8` works, the Internet path is fine; if `www.google.com` still will not open, the computer cannot turn the name into an IP address, which is a DNS problem.

   Think about what each test proves. Pinging an IP address uses no names at all. A reply from 8.8.8.8 proves the cable, the local network, the default gateway and the ISP link all work. Browsing a site by name needs one extra step first: a DNS lookup. If the DNS server address is wrong, unreachable, or the DNS cache is bad, the lookup fails, and the browser shows an error even though the connection is up.

   **Why the other options are wrong**
   - **(a) ISP gateway is down** – then the ping to 8.8.8.8 would also fail.
   - **(c) Network cable unplugged** – then nothing, not even ping, would work.
   - **(d) DHCP server is full** – then the PC would have no valid IP address (maybe `169.254.x.x`) and could not ping the Internet.

   **Remember for the exam**
   - Ping IP works, ping name fails → **DNS** problem.
   - Ping to gateway fails → local network or cable problem.
   - `nslookup` or `dig` tests DNS; `ipconfig /flushdns` clears the Windows DNS cache.
   - `ipconfig /all` shows which DNS server the PC is using.
   - 8.8.8.8 and 8.8.4.4 are Google public DNS; 1.1.1.1 is Cloudflare DNS.

   </blockquote>
   </details>

28. **Which port must be open to allow sending emails from a client to a server?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 864]*  
   (a) 25 or 587  
   (b) 110  
   (c) 143  
   (d) 443

   answer: a — 25 or 587  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 25 or 587.** Sending email uses SMTP (Simple Mail Transfer Protocol), which works on port 25 or port 587.

   Port **25** is the original SMTP port and is mainly used between mail servers (server-to-server relay). Many ISPs block port 25 for home users because spammers abused it. Port **587** is the *submission port*: an email client such as Outlook uses it to hand a new message to its mail server, normally after logging in and starting TLS encryption. Port 465 is an older port for SMTP over SSL.

   **Why the other options are wrong**
   - **(b) 110** – POP3, used to download (receive) mail.
   - **(c) 143** – IMAP, used to read mail kept on the server.
   - **(d) 443** – HTTPS, secure web traffic (webmail runs on it, but it is not the SMTP sending port).

   **Remember for the exam**

   | Port | Protocol | Direction |
   |---|---|---|
   | 25 | SMTP relay | Server → server (send) |
   | 587 | SMTP submission + TLS | Client → server (send) |
   | 465 | SMTPS (older) | Client → server (send) |
   | 110 / 995 | POP3 / POP3S | Receive |
   | 143 / 993 | IMAP / IMAPS | Receive |

   </blockquote>
   </details>

29. **Which of the following service use TCP?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 866]*  
   (a) DHCP  
   (b) SMTP  
   (c) CSMA  
   (d) DNS

   answer: b — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SMTP.** SMTP (Simple Mail Transfer Protocol) always runs over TCP, because email must be delivered reliably.

   TCP (Transmission Control Protocol) is *connection-oriented*: it sets up a connection with a three-way handshake, numbers every byte, resends lost data and delivers it in order. A lost piece of an email would corrupt the message, so SMTP uses TCP port 25 (or 587). UDP (User Datagram Protocol) is faster but gives no delivery guarantee.

   **Why the other options are wrong**
   - **(a) DHCP** – runs over UDP (ports 67/68); a new client has no IP address yet, so it must broadcast, which TCP cannot do.
   - **(c) CSMA** – Carrier Sense Multiple Access is a media-access method at the Data Link layer, not a service that uses TCP or UDP.
   - **(d) DNS** – normal queries use UDP port 53. DNS does use TCP for zone transfers and very large replies, so it is a weaker choice; SMTP is the service that is always TCP.

   **Remember for the exam**

   | Uses TCP | Uses UDP |
   |---|---|
   | HTTP 80, HTTPS 443 | DHCP 67/68 |
   | FTP 20/21, SSH 22, Telnet 23 | DNS 53 (queries) |
   | SMTP 25, POP3 110, IMAP 143 | SNMP 161/162 |
   | DNS zone transfer (53) | TFTP 69, NTP 123 |

   </blockquote>
   </details>

30. **Which standard TCP port is assigned for contacting SSH servers?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 866]*  
   (a) 21  
   (b) 22  
   (c) 23  
   (d) 24

   answer: b — 22  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 22.** SSH (Secure Shell) servers listen on the standard TCP port 22.

   The port number tells the server which program should handle an incoming connection. IANA (Internet Assigned Numbers Authority), the body that registers port numbers, assigned port 22 to SSH. When you run `ssh user@server`, the client connects to port 22 unless you give another port with `-p`.

   **Why the other options are wrong**
   - **(a) 21** – FTP control connection.
   - **(c) 23** – Telnet, the old plain-text remote login that SSH replaced.
   - **(d) 24** – reserved for any private mail system; not used by SSH.

   **Remember for the exam**
   - 20 FTP data, 21 FTP control, 22 SSH, 23 Telnet, 25 SMTP – a run of numbers often asked together.
   - SCP and SFTP also use port 22 because they run over SSH.
   - Ports 0–1023 = well-known, 1024–49151 = registered, 49152–65535 = dynamic/private.
   - Changing SSH to a non-standard port only reduces random scans; it is not real security.

   </blockquote>
   </details>

31. **Which one below retrieves emails from a server?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) SMTP  
   (b) SNMP  
   (c) RIP  
   (d) POP3

   answer: d — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) POP3.** POP3 (Post Office Protocol version 3) is the protocol a mail client uses to download (retrieve) emails from a mail server.

   Email needs two kinds of protocol. A *push* protocol moves mail from the sender towards the receiver's mail server. A *pull* protocol lets the receiver fetch mail from its mailbox on that server. SMTP is the push protocol. POP3 and IMAP are the pull protocols. With POP3, the client connects to the server on TCP port 110, downloads the messages, and by default deletes them from the server, so mail is usually read on one device.

   Why the other options are wrong:
   - **(a) SMTP** — Simple Mail Transfer Protocol *sends* mail (client to server, and server to server). It does not fetch mail.
   - **(b) SNMP** — Simple Network Management Protocol monitors and manages network devices such as routers and switches.
   - **(c) RIP** — Routing Information Protocol is a distance-vector routing protocol that shares routes between routers.

   **Remember for the exam**

   | Protocol | Job | Port |
   |---|---|---|
   | SMTP | Send / relay mail | 25 (587 for client submission) |
   | POP3 | Download mail, usually removes it from server | 110 (995 with SSL/TLS) |
   | IMAP | Read mail while it stays on server, syncs many devices | 143 (993 with SSL/TLS) |
   | SNMP | Manage network devices | UDP 161 / 162 (traps) |
   | RIP | Routing, hop count, max 15 hops | UDP 520 |

   </blockquote>
   </details>

32. **Which of these is the default port number for many web servers when using HTTPS?** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 896]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 443.** HTTPS servers listen on TCP port 443 by default.

   HTTPS (HyperText Transfer Protocol Secure) is ordinary HTTP sent inside an encrypted TLS (Transport Layer Security) connection. A *port number* is a 16-bit number that tells the operating system which program on a computer should receive the data. Well-known services get fixed port numbers between 0 and 1023, so a browser knows where to connect without being told. When you type `https://example.com`, the browser silently connects to port 443. Plain `http://` goes to port 80.

   Why the other options are wrong:
   - **(b) 80** — the default port of plain HTTP, which is not encrypted.
   - **(c) 20** — the FTP data connection port (active mode).
   - **(d) 40** — not assigned to any common web service.

   **Remember for the exam**

   | Port | Service |
   |---|---|
   | 20 / 21 | FTP data / FTP control |
   | 22 | SSH (also SFTP, SCP) |
   | 23 | Telnet |
   | 25 | SMTP |
   | 53 | DNS |
   | 67 / 68 | DHCP server / client |
   | 80 | HTTP |
   | 110 | POP3 |
   | 143 | IMAP |
   | 443 | HTTPS |
   | 3389 | RDP (Remote Desktop) |

   </blockquote>
   </details>

33. **মেইল করার জন্যে কোন প্রটোকল ব্যবহার করা হয়?** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 476 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: SMTP (Simple Mail Transfer Protocol).** SMTP is the protocol used to *send* e-mail from a mail client to a mail server and from one mail server to another.

   A **protocol** is a set of rules that two computers follow to talk to each other. E-mail uses two kinds of protocol:

   - a **push** protocol to send and forward mail — this is SMTP;
   - a **pull** protocol to fetch mail from your mailbox to your device — this is POP3 or IMAP.

   So when you click "Send", your mail program uses SMTP to hand the message to your mail server. That server uses SMTP again to pass it to the receiver's mail server. The receiver then reads it with POP3 or IMAP (or through a web page using HTTP, as in Gmail's website).

   **Remember for the exam**

   | Protocol | Job | Default port |
   |---|---|---|
   | SMTP | send / relay mail | 25 (587 for submission, 465 with SSL) |
   | POP3 | download mail, usually deletes it from server | 110 (995 with SSL) |
   | IMAP | read mail while keeping it on the server, syncs many devices | 143 (993 with SSL) |
   | MIME | lets mail carry attachments, images, non-English text | — |
   | HTTP/HTTPS | webmail access in a browser | 80 / 443 |

   - SMTP is an application-layer protocol that runs over **TCP**.
   - SMTP carries only 7-bit ASCII text by itself; MIME is the extension that allows attachments.

   </blockquote>
   </details>

34. **DHCP কি এবং এর কাজ কি?** *[Petrobangla Sub-Assistant Engineer 07.06.2024 CMPCT 475 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: DHCP (Dynamic Host Configuration Protocol) is a network protocol that automatically gives each device joining a network its IP address and other network settings.**

   **What it is:** DHCP is an application-layer protocol that works in a *client-server* model. A DHCP server keeps a pool of free IP addresses. When a device (the client) joins the network, the server lends it an address for a fixed time, called a *lease*. DHCP runs over UDP — the server listens on port 67 and the client uses port 68.

   **What it does (its work):**

   - Gives the device a unique **IP address**.
   - Gives the **subnet mask** (which part of the address is the network).
   - Gives the **default gateway** (the router used to reach other networks).
   - Gives the **DNS server** addresses (used to turn names like example.com into IP addresses).
   - Manages leases: an address is renewed while in use and returned to the pool when released, so addresses are reused.
   - Prevents mistakes: no manual typing, and no two devices get the same address (no IP conflict).

   **How it works — the DORA process:**

   ![Timeline between a DHCP client and server showing DISCOVER, OFFER, REQUEST and ACKNOWLEDGE messages in order](images/computer-networks-dhcp-dora-session.png)
   *Figure: The four DHCP messages (DORA). Source: Wikimedia Commons.*

   - **Discover** — the client broadcasts "is there a DHCP server?"
   - **Offer** — a server replies with a free IP address and settings.
   - **Request** — the client asks to take that offered address.
   - **Acknowledge** — the server confirms, and the lease starts.

   **Remember for the exam**

   | Item | Fact |
   |---|---|
   | Full form | Dynamic Host Configuration Protocol |
   | Transport / ports | UDP 67 (server), 68 (client) |
   | Message order | Discover → Offer → Request → Acknowledge (DORA) |
   | Older protocol it replaced | BOOTP |
   | Address when no DHCP server answers (Windows) | APIPA 169.254.x.x |

   </blockquote>
   </details>

35. **Expansion of FTP is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) Fine Transfer Protocol  
   b) File Transfer Protocol  
   c) First Transfer Protocol  
   d) Fast Transfer Protocol

   answer: b — File Transfer Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) File Transfer Protocol.** FTP stands for File Transfer Protocol. It copies files between a client and a server.

   FTP is an application layer protocol that runs over TCP, because a file must arrive complete and in the right order. FTP is special because it opens **two separate TCP connections**. The *control connection* on port 21 carries commands such as login, `LIST` and `RETR`, and it stays open for the whole session. The *data connection* carries the actual file; in active mode the server opens it from port 20, and a new one is made for each file. Because commands travel on a different connection from the data, FTP is said to send control information *out-of-band*. Normal FTP sends the username and password as plain text, so secure versions are used today.

   Why the other options are wrong:
   - **a) Fine**, **c) First** and **d) Fast Transfer Protocol** — these are made-up expansions; no standard protocol has these names.

   **Remember for the exam**
   - FTP: TCP, port 21 (control) + port 20 (data), stateful, out-of-band control.
   - TFTP (Trivial FTP): UDP port 69, no login, used to load boot files and router firmware.
   - SFTP: file transfer over SSH, port 22.
   - FTPS: FTP secured with SSL/TLS (ports 990/989 for implicit mode).
   - Anonymous FTP lets users log in with the name `anonymous`.

   </blockquote>
   </details>

36. **What does stands for HTTPs?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) Hyper Text Transfer Protocol Secure  
   b) Hyper Text Transfer Protocol System  
   c) Hyper Text Transfer Packet System  
   d) Hyper Text Transport Protocol Secure

   answer: a — Hyper Text Transfer Protocol Secure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Hyper Text Transfer Protocol Secure.** HTTPS is HTTP that runs inside an encrypted connection.

   HTTP (HyperText Transfer Protocol) is the protocol browsers use to request web pages. On its own it sends everything as plain text, so anyone on the path can read or change it. HTTPS wraps the same HTTP messages in TLS (Transport Layer Security, the newer form of SSL). TLS gives three things: *encryption* (others cannot read the data), *integrity* (data cannot be changed unnoticed) and *authentication* (a digital certificate proves the website is genuine). The browser shows a padlock icon for HTTPS sites.

   Why the other options are wrong:
   - **b) ...Protocol System** — "System" is not part of the name.
   - **c) ...Packet System** — neither "Packet" nor "System" is in the name.
   - **d) Hyper Text Transport Protocol Secure** — the T stands for *Transfer*, not *Transport*.

   **Remember for the exam**
   - HTTP: port 80, plain text, stateless (each request is independent).
   - HTTPS: port 443, HTTP + SSL/TLS, uses a certificate issued by a Certificate Authority (CA).
   - TLS uses asymmetric (public-key) cryptography for the handshake, then a symmetric session key for the data.
   - URL scheme `https://`; padlock in the address bar.
   - HTML = HyperText Markup Language (the page), HTTP = the protocol that carries it.

   </blockquote>
   </details>

37. **Which of the following is commonly used to remotely access a computer system?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 7 (ET: BIBM)]*  
   a HTTP  
   b) FTP  
   c) SSH  
   d) SMTP

   answer: c — SSH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) SSH.** SSH (Secure Shell) is the standard protocol for logging in to a remote computer and running commands on it over an encrypted connection.

   Remote access means controlling a computer that is somewhere else, over a network. SSH runs over TCP port 22. When you connect, the client and server first agree on encryption keys, then you log in with a password or an SSH key pair. After that, everything you type and every reply is encrypted, so passwords cannot be sniffed. SSH replaced the older **Telnet**, which did the same job but sent everything, even passwords, as plain text.

   Why the other options are wrong:
   - **a) HTTP** — fetches web pages; it does not give a remote command shell.
   - **b) FTP** — only moves files; it does not let you run commands on the other machine.
   - **d) SMTP** — sends email.

   **Remember for the exam**

   | Tool | Port | Encrypted? | Use |
   |---|---|---|---|
   | Telnet | TCP 23 | No | Old text remote login |
   | SSH | TCP 22 | Yes | Secure remote login and commands |
   | SFTP / SCP | TCP 22 | Yes | Secure file copy over SSH |
   | RDP | TCP 3389 | Yes | Windows graphical remote desktop |
   | VNC | TCP 5900 | Optional | Graphical remote desktop |

   </blockquote>
   </details>

38. **Which of the following protocols is used for receiving e-mails?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 7 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   a) SMTP  
   b) POP3  
   c) HTTP  
   d) FTP

   answer: b — POP3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) POP3.** POP3 (Post Office Protocol version 3) is used by a mail client to receive, that is download, emails from the mail server.

   Sending and receiving email use different protocols. SMTP is a *push* protocol: it pushes a message from the sender's client to the sender's server, and then on to the receiver's server. The message then waits in the receiver's mailbox. The receiver must *pull* it down, and SMTP cannot do that. POP3 or IMAP does this pull. POP3 (TCP port 110) normally downloads the mail and removes it from the server. IMAP (TCP port 143) leaves mail on the server and keeps folders in sync on every device.

   Why the other options are wrong:
   - **a) SMTP** — used for *sending* and relaying mail, not for receiving it at the client.
   - **c) HTTP** — carries web pages. Webmail uses it, but it is not the email receiving protocol.
   - **d) FTP** — transfers files.

   **Remember for the exam**
   - Sending: SMTP (port 25; 587 for client submission).
   - Receiving: POP3 (110 / 995 secure) and IMAP (143 / 993 secure).
   - POP3 = download and delete, offline reading, one device.
   - IMAP = mail stays on server, multiple devices, server-side folders.
   - MIME lets email carry non-text data such as images and audio.

   </blockquote>
   </details>

39. **What is the port address of Oracle Database?** *[BREB Assistant Programmer 2023 CMPCT 32 (ET: N/A)]*  
   (a) 1520  
   (b) 1521  
   (c) 1522  
   (d) 1523

   answer: b — 1521  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1521.** An Oracle Database is reached through the Oracle Net *listener*, which by default listens on TCP port 1521.

   The listener is a separate background program on the database server. A client (for example SQL Developer or a Java program using JDBC) first contacts the listener at `host:1521`. The listener checks which database service is wanted and hands the connection over to the database. Oracle's own documentation says that if a connect string leaves out the port, 1521 is assumed. An administrator can change it, and IANA has also registered 2483 (TCP) and 2484 (TCP with TLS) for Oracle, but 1521 remains the default everyone uses. A typical JDBC URL looks like `jdbc:oracle:thin:@host:1521:ORCL`.

   Why the other options are wrong:
   - **(a) 1520**, **(c) 1522** and **(d) 1523** — none of these is Oracle's default; 1522 is sometimes used only when an admin sets up a second listener.

   **Remember for the exam**

   | Database | Default port |
   |---|---|
   | Oracle | 1521 |
   | Microsoft SQL Server | 1433 |
   | MySQL / MariaDB | 3306 |
   | PostgreSQL | 5432 |
   | MongoDB | 27017 |
   | Redis | 6379 |

   </blockquote>
   </details>

40. **What is the port address of FTP protocol?** *[BREB Assistant Programmer 2023 CMPCT 33 (ET: N/A)]*  
   (a) 21  
   (b) 23  
   (c) 80  
   (d) 25

   answer: a — 21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 21.** FTP (File Transfer Protocol) uses TCP port 21 for its control connection.

   FTP opens two TCP connections. The *control connection* on port 21 carries commands and replies (login, change directory, list files). It stays open for the whole session. The *data connection* carries the file itself; in active mode the server opens it from port 20. When an exam asks "the port of FTP" with one answer, the expected answer is 21, because that is the port the client connects to. If both 20 and 21 appear, remember 21 = control and 20 = data.

   Why the other options are wrong:
   - **(b) 23** — Telnet.
   - **(c) 80** — HTTP.
   - **(d) 25** — SMTP.

   **Remember for the exam**
   - FTP runs over TCP (reliable), not UDP.
   - Port 21 = control (commands), port 20 = data (files, active mode).
   - TFTP = UDP port 69; SFTP = port 22 (over SSH).
   - FTP control is *out-of-band*: commands and data use different connections.
   - Ports 0–1023 are *well-known ports*, 1024–49151 *registered*, 49152–65535 *dynamic/private*.

   </blockquote>
   </details>

41. **DNS port number is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 53 (ET: N/A)]*  
   (ক) 63  
   (খ) 21  
   (গ) 53  
   (ঘ) 24

   answer: গ — 53  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) 53.** DNS (Domain Name System) servers listen on port 53.

   DNS turns a name such as `www.example.com` into an IP address that computers use to find each other. Ordinary DNS queries are small, so they go over **UDP port 53**: UDP needs no connection setup, so a lookup is fast. DNS also uses **TCP port 53**: for zone transfers (copying a whole zone from a primary to a secondary server) and for replies too large for a UDP packet. So DNS is a common example of a service that uses both UDP and TCP.

   Why the other options are wrong:
   - **(ক) 63** — not a standard DNS port (it is easy to confuse with 53).
   - **(খ) 21** — FTP control port.
   - **(ঘ) 24** — reserved for private mail systems; not DNS.

   **Remember for the exam**
   - DNS: port 53, UDP for normal queries, TCP for zone transfers and large replies.
   - Classic UDP DNS message limit: 512 bytes (EDNS allows larger).
   - DNS over HTTPS (DoH) uses 443; DNS over TLS (DoT) uses 853.
   - Record types: A (IPv4), AAAA (IPv6), MX (mail server), CNAME (alias), NS (name server), PTR (reverse lookup).

   </blockquote>
   </details>

42. **Who is controlling "Domain" in the world?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 56 (ET: N/A)]*  
   (ক) CCNA  
   (খ) WWW3  
   (গ) ICANN  
   (ঘ) ISDN

   answer: গ — ICANN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) ICANN.** ICANN (Internet Corporation for Assigned Names and Numbers) coordinates the world's domain name system.

   ICANN is a non-profit organisation set up in 1998 and based in Los Angeles, USA. It does not own the Internet, but it keeps its "address book" unique and consistent worldwide. It manages the DNS root zone, approves new top-level domains (such as `.com`, `.org` or new ones like `.app`), accredits the *registrars* that sell domain names to the public, and, through its IANA function, hands out large blocks of IP addresses and protocol numbers. Without one coordinator, two people could claim the same name.

   Why the other options are wrong:
   - **(ক) CCNA** — Cisco Certified Network Associate, a Cisco networking certificate, not an organisation.
   - **(খ) WWW3** — not an organisation; WWW is the World Wide Web and W3C is the web standards body.
   - **(ঘ) ISDN** — Integrated Services Digital Network, an old digital telephone/data service.

   **Remember for the exam**

   | Body | Role |
   |---|---|
   | ICANN | Domain names, DNS root, coordinates IP addresses |
   | IANA | Function under ICANN: IP blocks, port numbers, root zone |
   | RIRs (e.g. APNIC for Asia-Pacific) | Give IP addresses to ISPs in a region |
   | IETF | Writes Internet standards (RFCs) |
   | W3C | Web standards (HTML, CSS) |
   | BTCL | Manages Bangladesh's `.bd` domain |

   </blockquote>
   </details>

43. **Which protocol assigns IP address to the client connected in the internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)]*  
   (ক) DHCP  
   (খ) IP  
   (গ) RFC  
   (ঘ) WWW

   answer: ক — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) DHCP.** DHCP (Dynamic Host Configuration Protocol) automatically gives each client an IP address when it joins a network.

   Without DHCP, an administrator would have to type an IP address into every device by hand. With DHCP, a DHCP server keeps a *pool* of free addresses. A new device asks for one and receives an address together with the subnet mask, default gateway (router) and DNS server address. The address is given as a *lease* for a fixed time and must be renewed. DHCP runs over UDP, server port 67 and client port 68.

   Why the other options are wrong:
   - **(খ) IP** — Internet Protocol carries and routes packets using addresses; it does not hand addresses out.
   - **(গ) RFC** — Request for Comments, a document that defines Internet standards; it is not a protocol.
   - **(ঘ) WWW** — the World Wide Web, a service of linked web pages.

   **Remember for the exam**
   - DHCP steps = **DORA**: Discover, Offer, Request, Acknowledge.
   - Discover is a broadcast, because the client has no IP address yet.
   - DHCP replaced the older BOOTP and uses the same ports 67/68.
   - A *DHCP relay agent* forwards requests to a server on another network.
   - If no server answers, Windows gives itself an APIPA address `169.254.x.x`.

   </blockquote>
   </details>

44. **In an email address "abc@xxx.bd", the portion 'xxx' indicate** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 486], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) Domain name  
   (খ) TCPAP layer name  
   (গ) Domain type  
   (ঘ) Protocol name

   answer: ক — Domain name  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Domain name.** In `abc@xxx.bd`, the part after the `@` is the domain; `xxx` is the domain name (the organisation's name) and `.bd` is its top-level domain.

   Every email address has two parts joined by `@`: the *local part* (`abc`, the user's mailbox) and the *domain* (`xxx.bd`, the mail system that holds the mailbox). To deliver a message, the sending server looks up the domain in DNS (its MX record) to find the right mail server. Domain names are read right to left like a tree: `.bd` is the country-code top-level domain for Bangladesh, and `xxx` is the name registered under it. So `xxx` is the domain name, while `bd` shows the domain type (country).

   ![DNS name hierarchy from the root domain to top-level domains, second-level domain and subdomain](images/computer-networks-dns-domain-hierarchy.webp)
   *Figure: Domain name hierarchy (root, TLD, second-level domain, subdomain). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(খ) TCP/IP layer name** — layer names (application, transport...) never appear inside an email address.
   - **(গ) Domain type** — that is shown by the last part, `.bd` (country), not by `xxx`.
   - **(ঘ) Protocol name** — protocols such as SMTP or POP3 are not written in the address.

   **Remember for the exam**
   - Format: `local-part@domain`; the `@` is mandatory and appears only once.
   - Local part: up to 64 characters.
   - Generic TLDs: `.com`, `.org`, `.net`, `.edu`, `.gov`; country TLDs: `.bd`, `.in`, `.uk`.
   - The MX record in DNS names the mail server for a domain.

   </blockquote>
   </details>

45. **Which protocol assigns IP addresses to clients connected to the Internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (a) DHCP  
   (b) IP  
   (c) RFC  
   (d) WWW

   answer: a — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) DHCP.** DHCP (Dynamic Host Configuration Protocol) assigns IP addresses to clients automatically.

   When a laptop or phone joins a network, it has no IP address. It broadcasts a request, and a DHCP server (often inside the home or office router) replies with a free address from its pool. Along with the address, the server sends the subnet mask, the default gateway (router) and the DNS server. The address is *leased*, which means it is lent for a time and must be renewed, so unused addresses return to the pool. DHCP works over UDP: server port 67, client port 68.

   Why the other options are wrong:
   - **(b) IP** — the Internet Protocol uses addresses to deliver packets, but it does not assign them.
   - **(c) RFC** — a Request for Comments is a standards document, not a protocol.
   - **(d) WWW** — the World Wide Web, a collection of web pages.

   **Remember for the exam**
   - DORA: Discover → Offer → Request → Acknowledge.
   - Static IP = typed by hand; dynamic IP = given by DHCP.
   - ARP maps IP → MAC address; RARP/BOOTP were older ways to get an IP.
   - NAT translates private addresses to a public one; it does not assign them.
   - APIPA `169.254.x.x` appears when no DHCP server answers.

   </blockquote>
   </details>

46. **DHCP is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*  
   a) Dynamic Host Control Protocol  
   b) Distributed Host Configuration Protocol  
   c) Dynamic Host Configuration Protocol  
   d) Domain Host Configuration Protocol

   answer: c — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Dynamic Host Configuration Protocol.** DHCP stands for Dynamic Host Configuration Protocol.

   Each word explains the job. *Dynamic*: settings are given out automatically and can change over time. *Host*: any device on the network, such as a PC, phone or printer. *Configuration*: the network settings the device needs, which are the IP address, subnet mask, default gateway and DNS server. *Protocol*: the agreed set of rules. A DHCP server holds a pool of addresses and leases them to hosts for a fixed time. It works at the application layer and uses UDP ports 67 (server) and 68 (client).

   Why the other options are wrong:
   - **a) Dynamic Host Control Protocol** — the C stands for *Configuration*, not *Control*.
   - **b) Distributed Host Configuration Protocol** — the D stands for *Dynamic*, not *Distributed*.
   - **d) Domain Host Configuration Protocol** — "Domain" belongs to DNS (Domain Name System), not DHCP.

   **Remember for the exam**
   - DHCP message order: DORA (Discover, Offer, Request, Acknowledge).
   - Discover and (often) Offer are broadcasts.
   - Lease time decides how long a host can keep its IP.
   - DHCP grew out of BOOTP (Bootstrap Protocol).
   - Look-alike expansions: DNS = Domain Name System, ARP = Address Resolution Protocol.

   </blockquote>
   </details>

47. **A DNS client is called a ____________** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 116 (ET: N/A)]*  
   a) DNS updater  
   b) DNS resolver  
   c) DNS handler  
   d) DNS host

   answer: b — DNS resolver  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) DNS resolver.** The client side of DNS, which sends name queries for applications, is called the resolver.

   When a browser needs the IP address of `www.example.com`, it does not talk to the DNS tree itself. It calls the *resolver*, a small piece of software in the operating system (the *stub resolver*). The resolver sends the query to a DNS server, usually a *recursive resolver* run by the ISP or a public service such as 8.8.8.8. That server asks the root, the TLD server and the authoritative server in turn, then returns the final IP address. Answers are stored in a cache for a time called TTL (Time To Live), so repeat lookups are fast.

   ![DNS lookup: browser asks a recursive resolver, which queries root, TLD and authoritative servers](images/computer-networks-dns-lookup-steps.webp)
   *Figure: Steps of a DNS lookup through the resolver. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **a) DNS updater** — "dynamic DNS update" exists, but the DNS client is not called an updater.
   - **c) DNS handler** and **d) DNS host** — these are not standard DNS terms.

   **Remember for the exam**
   - Recursive query: the server returns the final answer.
   - Iterative query: the server returns a referral to another server.
   - Server types: root → TLD (`.com`, `.bd`) → authoritative.
   - Forward lookup: name → IP; reverse lookup: IP → name (PTR record).
   - DNS uses port 53.

   </blockquote>
   </details>

48. **A DNS response is classified as ____ if the information comes from a cache memory.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 932]*  
   (a) Authoritative  
   (b) Recursive  
   (c) Unauthoritative  
   (d) Iterative

   answer: c — Unauthoritative  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Unauthoritative.** If a DNS server answers from its cache instead of from its own zone records, the response is marked unauthoritative (non-authoritative).

   An *authoritative* server is the server that officially holds the records of a zone, for example the name server of `example.com`. Its answers are the original truth. Other DNS servers store answers they have recently received in a *cache*, a short-term memory, for the TTL (Time To Live) period. When a later query hits that cache, the server answers quickly, but the data is a copy and may be slightly out of date. So DNS clears the AA (Authoritative Answer) flag, and the reply counts as unauthoritative. This is why `nslookup` often prints "Non-authoritative answer".

   Why the other options are wrong:
   - **(a) Authoritative** — only for answers that come from the server responsible for the zone.
   - **(b) Recursive** — a type of *query* (the server finds the full answer for the client), not a label on where the data came from.
   - **(d) Iterative** — also a type of query (the server gives a referral); it does not describe cached data.

   **Remember for the exam**
   - AA flag set = authoritative answer; not set = from cache.
   - TTL controls how long a record stays in cache.
   - Caching cuts lookup time and load on root servers.
   - Primary server holds the master zone file; secondary copies it by zone transfer (TCP 53).

   </blockquote>
   </details>

49. **An email contains a textual birthday greeting, a picture of a cake, and a song. The order is not important. What is the Content-type?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 932]*  
   (a) Multipart/digest  
   (b) Multipart/alternative  
   (c) Multipart/mixed  
   (d) Multipart/parallel

   answer: d — Multipart/parallel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Multipart/parallel.** When an email has several parts that must all be shown and their order does not matter, MIME uses the subtype multipart/parallel.

   MIME (Multipurpose Internet Mail Extensions) lets email carry more than plain text, such as pictures, audio and video. The `Content-Type` header names the data type as *type/subtype*. The type `multipart` means the message has several body parts separated by a boundary string. Its subtypes differ in how those parts relate. RFC 1521 says multipart/parallel has the same layout as multipart/mixed, but the order of the parts is *not* significant, so a client may present them together (show the picture while the song plays). The question says the greeting, cake picture and song can come in any order, so parallel fits. This is the textbook answer (Forouzan); in practice mail programs mostly use multipart/mixed.

   Why the other options are wrong:
   - **(a) Multipart/digest** — a collection of whole email messages (each part is `message/rfc822`), such as a mailing-list digest.
   - **(b) Multipart/alternative** — the same content in different formats (plain text and HTML); the reader picks one.
   - **(c) Multipart/mixed** — different parts that must be kept in a fixed order.

   **Remember for the exam**

   | Subtype | Meaning |
   |---|---|
   | mixed | Different parts, order matters |
   | parallel | Different parts, order does not matter |
   | alternative | Same content in different formats |
   | digest | Collection of messages |

   - MIME types: text, multipart, message, image, video, audio, application.
   - Binary data is encoded with Base64.

   </blockquote>
   </details>

50. **_______ is a client-server program that provides and IP address, subnet mask, IP address of a router, and IP address of a name server to a computer.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 933]*  
   (a) NAT  
   (b) DHCP  
   (c) CIDR  
   (d) ISP

   answer: b — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DHCP.** DHCP (Dynamic Host Configuration Protocol) is the client-server program that gives a computer its IP address, subnet mask, router (default gateway) address and name server (DNS) address.

   A DHCP *server* keeps a pool of free IP addresses and the network's settings. A DHCP *client* runs on each computer. When the computer starts, it has no address, so it broadcasts a request and the server answers. The exchange has four messages, known as DORA. The client keeps the address for a lease time and renews it before it ends. DHCP uses UDP, with server port 67 and client port 68.

   ![DHCP session: client sends DISCOVER, server replies OFFER, client sends REQUEST, server replies ACKNOWLEDGE](images/computer-networks-dhcp-dora-session.png)
   *Figure: The four DHCP messages (DORA) between client and server. Source: Wikimedia Commons (CC BY-SA 4.0).*

   Why the other options are wrong:
   - **(a) NAT** — Network Address Translation changes private addresses into a public address at the router; it does not configure hosts.
   - **(c) CIDR** — Classless Inter-Domain Routing is a way of writing and dividing IP blocks (`/24`), not a program.
   - **(d) ISP** — an Internet Service Provider is a company, not a protocol.

   **Remember for the exam**
   - DORA = Discover (broadcast), Offer, Request, Acknowledge.
   - DHCP relay agent: forwards DHCP across routers.
   - Allocation types: automatic (permanent), dynamic (leased), manual (fixed by MAC address).
   - Default gateway = the router a host uses to leave its own network.

   </blockquote>
   </details>

51. **Which of the following services uses both TCP and UDP ports?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 106 (ET: N/A)], [NPU PreliAna clouditorg exam], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 935]*  
   (a) DNS  
   (b) TFTP  
   (c) SSH  
   (d) TELNET

   answer: a — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) DNS.** DNS uses both transport protocols on port 53: UDP for ordinary queries and TCP for zone transfers and large replies.

   A transport protocol carries application data between two programs. *TCP* (Transmission Control Protocol) is connection-oriented and reliable but slower to start. *UDP* (User Datagram Protocol) is connectionless and fast but does not resend lost data. A normal DNS lookup is one small question and one small answer, so UDP fits. But when a secondary DNS server copies a whole zone from the primary (a *zone transfer*), or when an answer is too big for one UDP packet, DNS switches to TCP for reliability. So DNS is the standard exam example of a service that uses both.

   Why the other options are wrong:
   - **(b) TFTP** — Trivial File Transfer Protocol uses only UDP (port 69).
   - **(c) SSH** — Secure Shell uses only TCP (port 22).
   - **(d) TELNET** — uses only TCP (port 23).

   **Remember for the exam**

   | Uses TCP | Uses UDP | Uses both |
   |---|---|---|
   | HTTP 80, HTTPS 443 | DHCP 67/68 | DNS 53 |
   | FTP 20/21, SSH 22 | TFTP 69 | |
   | Telnet 23, SMTP 25 | SNMP 161/162 | |
   | POP3 110, IMAP 143 | RIP 520, NTP 123 | |

   </blockquote>
   </details>

52. **What is the full form of SMTP?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 945]*  
   a. Single Mail Text Protocol  
   b. Single Mail Transfer Problem  
   c. Simple Mail Transfer Protocol  
   d. Simple Mail Textual Protocol

   answer: c — Simple Mail Transfer Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Simple Mail Transfer Protocol.** SMTP stands for Simple Mail Transfer Protocol.

   SMTP is the standard Internet protocol for *sending* email. It works in two places. First, your mail client uses SMTP to hand a new message to your mail server. Second, mail servers use SMTP to pass the message on to the receiver's mail server. SMTP is a *push* protocol: it can push mail out but cannot fetch it, so the receiver uses POP3 or IMAP to read it. SMTP runs over TCP port 25 (port 587 is used for client submission). It was designed for 7-bit ASCII text only, so MIME is used to attach images, audio and other files.

   Why the other options are wrong:
   - **a. Single Mail Text Protocol** — the S is *Simple*, and the T is *Transfer*.
   - **b. Single Mail Transfer Problem** — "Single" and "Problem" are both wrong.
   - **d. Simple Mail Textual Protocol** — the T is *Transfer*, not *Textual*.

   **Remember for the exam**
   - SMTP: send/relay mail, TCP 25 (587 submission, 465 SMTPS).
   - POP3 = Post Office Protocol 3 (TCP 110); IMAP = Internet Message Access Protocol (TCP 143).
   - MIME = Multipurpose Internet Mail Extensions.
   - SNMP (Simple *Network Management* Protocol) is a different protocol, for managing network devices.
   - MTA = Message Transfer Agent (mail server software); MUA/UA = User Agent (mail client).

   </blockquote>
   </details>

53. **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 88 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 175 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 946], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a. ARP  
   b. RIP  
   c. SMTP  
   d. DHCP

   answer: d — DHCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. DHCP.** DHCP (Dynamic Host Configuration Protocol) dynamically assigns IP addresses to hosts in a TCP/IP network.

   "Dynamically" means automatically and only for a while. A DHCP server holds a pool (range) of addresses. When a host joins, it asks for an address, and the server lends it one for a lease time along with the subnet mask, default gateway and DNS server. When the host leaves and the lease runs out, the address goes back to the pool for someone else. This saves admin work and avoids two hosts getting the same address. DHCP uses UDP ports 67 (server) and 68 (client).

   Why the other options are wrong:
   - **a. ARP** — Address Resolution Protocol finds the MAC (hardware) address for a known IP address; it does not assign IPs.
   - **b. RIP** — Routing Information Protocol shares routing tables between routers.
   - **c. SMTP** — Simple Mail Transfer Protocol sends email.

   **Remember for the exam**

   | Protocol | Does |
   |---|---|
   | DHCP | Gives IP, mask, gateway, DNS to hosts |
   | ARP | IP address → MAC address |
   | RARP | MAC address → IP address (old, replaced by BOOTP/DHCP) |
   | DNS | Domain name → IP address |
   | NAT | Private IP ↔ public IP at the router |
   | RIP | Routing by hop count (max 15) |

   </blockquote>
   </details>

54. **Which protocol is used to send a destination network unknown message back to the originating host?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 76 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a. TCP  
   b. ARP  
   c. ICMP  
   d. BootP

   answer: c — ICMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. ICMP.** When a router cannot find a route to the destination network, it drops the packet and sends an ICMP "Destination Unreachable" message back to the original sender.

   ICMP (Internet Control Message Protocol) is a helper protocol of IP. IP itself only delivers packets and has no way to report problems. ICMP fills that gap: its messages travel inside IP packets and go back to the *source* host to report errors or answer tests. For a lost route, the router sends ICMP type 3 (Destination Unreachable) with code 0, "network unreachable". Other codes report host unreachable (1), protocol unreachable (2) and port unreachable (3). ICMP is grouped with the network layer.

   Why the other options are wrong:
   - **a. TCP** — a transport protocol that gives reliable delivery between two programs; routers do not use it to report routing errors.
   - **b. ARP** — finds a MAC address for an IP address on the local network.
   - **d. BootP** — Bootstrap Protocol gives a booting host its IP address (the ancestor of DHCP).

   **Remember for the exam**
   - `ping` uses ICMP Echo Request (type 8) and Echo Reply (type 0).
   - `traceroute` relies on ICMP Time Exceeded (type 11) when TTL reaches 0.
   - Destination Unreachable = type 3; Redirect = type 5.
   - ICMP reports errors only to the source, never to routers on the way.
   - IPv6 uses ICMPv6, which also does neighbour discovery (replacing ARP).

   </blockquote>
   </details>

55. **A receiving host has failed to receive all of the segments that is should acknowledge what can the host do the improve the reliability of this communication session?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Send a different source port number  
   b. Restart the virtual circuit  
   c. Decrease the sequence number  
   d. Decrease the window size

   answer: d — Decrease the window size  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. Decrease the window size.** A smaller TCP window means the sender puts fewer unacknowledged segments on the network at once, so the receiver is less likely to be overwhelmed and miss segments.

   TCP (Transmission Control Protocol) uses a *sliding window* for flow control. The *window size* is how much data the sender may send before it must stop and wait for an acknowledgement (ACK). The receiver advertises this size based on the free space in its buffer. If the window is too large, segments arrive faster than the receiver can handle them, the buffer overflows and segments are lost. Shrinking the window slows the sender, so more segments arrive safely and get acknowledged. This is the keyed answer in Cisco CCNA / CompTIA Network+ question banks.

   Why the other options are wrong:
   - **a. Send a different source port number** — a port only identifies the application; changing it does not reduce data loss.
   - **b. Restart the virtual circuit** — tearing down and rebuilding the connection does not fix the overload; the same thing happens again.
   - **c. Decrease the sequence number** — sequence numbers just label bytes in order; they are not a speed control.

   **Remember for the exam**
   - Flow control (protect the receiver) = receiver's advertised window (rwnd).
   - Congestion control (protect the network) = congestion window (cwnd); slow start, congestion avoidance.
   - Effective window = min(rwnd, cwnd).
   - Window size 0 tells the sender to pause.
   - TCP is reliable via sequence numbers, ACKs, retransmission and checksums.

   </blockquote>
   </details>

56. **Which symbol must remain in e-mail address?** *[BREB Assistant Enforcement Coordinator 2021 CMPCT 140 (ET: N/A)]*  
   ক. $  
   খ. N  
   গ. @  
   ঘ. &

   answer: গ — @  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) @.** Every email address must contain the `@` ("at") sign, which separates the user name from the domain.

   An email address has the form `local-part@domain`, for example `rahim@example.com`. The *local part* (`rahim`) names the mailbox. The *domain* (`example.com`) names the mail system that holds it. Mail servers split the address at the `@` to know where to deliver: they look up the domain's MX record in DNS. An address without `@` is invalid, and outside quotation marks only one `@` is allowed. Ray Tomlinson chose this symbol in 1971 when he sent the first network email on ARPANET.

   Why the other options are wrong:
   - **(ক) $** — not used in normal email addresses.
   - **(খ) N** — just a letter; addresses may have it but do not need it.
   - **(ঘ) &** — not a required character.

   **Remember for the exam**
   - Format: `user@domain`; `@` is mandatory, read as "at".
   - Local part can be up to 64 characters; spaces are not allowed (unless quoted).
   - First email: Ray Tomlinson, 1971, ARPANET.
   - `.` separates domain levels, e.g. `mail.example.com.bd`.
   - CC = carbon copy, BCC = blind carbon copy (hidden from other receivers).

   </blockquote>
   </details>

57. **নিচের কোনটি E-mail protocol?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)]*  
   A) SMTP  
   B) USB  
   C) IOT  
   D) OTB

   answer: A — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) SMTP.** SMTP (Simple Mail Transfer Protocol) is an email protocol; it is used to send and relay email.

   An *email protocol* is a set of rules that mail programs and servers follow to move messages. SMTP is the one that pushes mail: from your mail client to your mail server, and then from server to server across the Internet. It runs over TCP port 25. The receiver then reads the message with another email protocol, POP3 or IMAP.

   Why the other options are wrong:
   - **B) USB** — Universal Serial Bus, a hardware port for connecting devices such as keyboards and pen drives.
   - **C) IOT** — Internet of Things, the idea of everyday devices (sensors, appliances) connected to the Internet.
   - **D) OTB** — not a standard email or networking protocol.

   **Remember for the exam**
   - Email protocols: SMTP (send, 25), POP3 (receive, 110), IMAP (receive, 143).
   - Secure versions: SMTPS 465 / submission 587, POP3S 995, IMAPS 993.
   - MIME adds attachments to email.
   - Webmail (Gmail in a browser) reaches the user over HTTP/HTTPS.

   </blockquote>
   </details>

58. **E-mail service এর সাথে সম্পর্কযুক্ত কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Telnet  
   B) SSH  
   C) DHCP  
   D) SMTP

   answer: D — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) SMTP.** SMTP (Simple Mail Transfer Protocol) is the protocol related to email service; it sends and relays email.

   Email works with a small team of protocols. SMTP carries a message from the sender's mail client to the sender's mail server, and then to the receiver's mail server. POP3 or IMAP lets the receiver download or read it. SMTP runs over TCP port 25 (port 587 when a client submits mail).

   Why the other options are wrong:
   - **A) Telnet** — gives a plain-text remote login to another computer (TCP port 23).
   - **B) SSH** — Secure Shell, an encrypted remote login (TCP port 22).
   - **C) DHCP** — automatically gives IP addresses and network settings to devices (UDP 67/68).

   **Remember for the exam**
   - Send mail: SMTP. Receive mail: POP3 or IMAP.
   - SMTP is a *push* protocol; POP3/IMAP are *pull* protocols.
   - MTA (Message Transfer Agent) = mail server software that speaks SMTP.
   - MIME lets email carry images, audio and files.

   </blockquote>
   </details>

59. **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 482]*  
   A) IP  
   B) TCP  
   C) UDP  
   D) SMTP

   answer: B — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) TCP.** FTP (File Transfer Protocol) runs on top of TCP, because a file must arrive complete, without errors and in the right order.

   TCP (Transmission Control Protocol) is a *connection-oriented, reliable* transport protocol. Before sending, it sets up a connection; it numbers every byte, waits for acknowledgements and resends anything lost. That is exactly what file copying needs. FTP opens two TCP connections: port 21 for commands (control connection) and port 20 for the file data (data connection, active mode).

   Why the other options are wrong:
   - **A) IP** — IP works below TCP at the network layer. Every TCP segment is carried inside IP, but the transport protocol FTP chooses is TCP.
   - **C) UDP** — connectionless and unreliable; the file-transfer protocol that uses UDP is TFTP (port 69), not FTP.
   - **D) SMTP** — an application protocol for sending email, not a transport protocol.

   **Remember for the exam**

   | Protocol | Transport | Port |
   |---|---|---|
   | FTP | TCP | 20 (data), 21 (control) |
   | TFTP | UDP | 69 |
   | SFTP | TCP (over SSH) | 22 |
   | HTTP | TCP | 80 |
   | DNS | UDP and TCP | 53 |
   | DHCP | UDP | 67/68 |

   </blockquote>
   </details>

60. **Consider the activities A1, A2 and A3 related to email:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1002]*  
   A1: Send an email from a mail client to a mail server  
   A2: download an email from mailbox server to a mail client  
   A3: Checking email in a web browser  
   Which is the application level protocols used in each activity?  
   a) A1: HTTP A2: SMTP A3: POP  
   b) A1: SMTP A2: FTP A3: HTTP  
   c) A1: SMTP A2: POP A3: HTTP  
   d) A1: POP A2: SMTP A3: IMAP

   answer: c — A1: SMTP A2: POP A3: HTTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) A1: SMTP, A2: POP, A3: HTTP.** The client sends mail to its server with SMTP, downloads mail from the mailbox with POP, and reads mail in a web browser over HTTP. This is GATE CS 2011, and the official answer is (c).

   Email uses three kinds of agent. The *user agent* (mail client) writes and reads mail. The *message transfer agent* (MTA) sends mail out using SMTP, a push protocol. The *message access agent* (MAA) lets the user pull mail from the mailbox with POP3 or IMAP.
   - A1: sending from a client to a server is a push, so it is **SMTP**.
   - A2: downloading from the mailbox to a client is a pull, so it is **POP** (POP3).
   - A3: a browser always talks to a web server using **HTTP** (or HTTPS). The webmail server then uses SMTP/IMAP behind the scenes.

   ![Email model: user agent and MTA client push mail with SMTP; the receiver pulls mail through the MAA server](images/computer-networks-smtp-mail-transfer-model.webp)
   *Figure: Email delivery with UA, MTA (SMTP) and MAA (POP/IMAP). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **a)** HTTP does not send mail from a mail client, and SMTP cannot download mail.
   - **b)** FTP transfers files; it is not used to download mail from a mailbox.
   - **d)** POP cannot send mail and SMTP cannot download it; the roles are reversed.

   **Remember for the exam**
   - Push = SMTP (port 25); pull = POP3 (110) or IMAP (143).
   - Webmail = HTTP/HTTPS between browser and web server.
   - Mail between two servers always uses SMTP.

   </blockquote>
   </details>

61. **Which one of the following is the default port of HTTP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991]*  
   a) 23  
   b) 25  
   c) 80  
   d) 45

   answer: c — 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) 80.** HTTP (HyperText Transfer Protocol) uses TCP port 80 by default.

   A *port number* tells the receiving computer which program should get the data. Well-known services have fixed ports (0–1023), so clients know where to connect. When you open `http://example.com`, the browser connects to the server on port 80 unless the URL names another port (for example `http://example.com:8080`). The secure version, HTTPS, uses port 443. HTTP runs over TCP because a web page must arrive complete.

   Why the other options are wrong:
   - **a) 23** — Telnet.
   - **b) 25** — SMTP (email sending).
   - **d) 45** — not assigned to any common service.

   **Remember for the exam**

   | Port | Service |
   |---|---|
   | 20 / 21 | FTP data / control |
   | 22 | SSH |
   | 23 | Telnet |
   | 25 | SMTP |
   | 53 | DNS |
   | 80 | HTTP |
   | 8080 | Common alternate HTTP / proxy |
   | 110 | POP3 |
   | 143 | IMAP |
   | 443 | HTTPS |

   - HTTP is *stateless*: the server keeps no memory of earlier requests (cookies add state).

   </blockquote>
   </details>

62. **DHCP means?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 991]*  
   a) Dynamic Host Control Protocol  
   b) Domain Host Configuration Protocol  
   c) Distributed Host Configuration Protocol  
   d) Dynamic Host Configuration Protocol

   answer: d — Dynamic Host Configuration Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Dynamic Host Configuration Protocol.** DHCP stands for Dynamic Host Configuration Protocol.

   DHCP is the protocol that configures network settings on a device automatically. The DHCP server leases an IP address to the host and also sends the subnet mask, default gateway and DNS server address, so nobody has to type them by hand. The lease must be renewed before it runs out; otherwise the address goes back to the pool. DHCP runs over UDP, with port 67 on the server and port 68 on the client.

   Why the other options are wrong:
   - **a) Dynamic Host Control Protocol** — the C is *Configuration*, not *Control*.
   - **b) Domain Host Configuration Protocol** — the D is *Dynamic*; "Domain" belongs to DNS.
   - **c) Distributed Host Configuration Protocol** — the D is *Dynamic*, not *Distributed*.

   **Remember for the exam**
   - DORA: Discover, Offer, Request, Acknowledge.
   - DHCP = UDP 67 (server) / 68 (client); it replaced BOOTP.
   - What DHCP gives: IP address, subnet mask, default gateway, DNS server, lease time.
   - No DHCP reply on Windows → APIPA address `169.254.x.x`.

   </blockquote>
   </details>

63. **When a web browser interacts with a web server, which of the following actions takes place first?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 993]*  
   (a) The web browser requests a webpage using HTTP  
   (b) The web browser establishes a TCP connection with the web server  
   (c) The web server sends the requested webpage using HTTP  
   (d) The web browser resolves the domain name using DNS

   answer: d — The web browser resolves the domain name using DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) The web browser resolves the domain name using DNS.** A browser cannot talk to a server until it knows the server's IP address, and DNS is what turns the name into that address.

   When you type `www.example.com`, the computer only knows a name. Networks deliver data to *IP addresses* (numeric addresses such as `93.184.216.34`), not to names. So the browser first checks its own cache, then the operating system's cache, and if the address is still unknown it asks a **DNS resolver** (Domain Name System server). Only after it gets the IP address can it open a **TCP connection** (the three-way handshake SYN, SYN-ACK, ACK). Then it sends the **HTTP request**, and finally the server sends back the page in an **HTTP response**.

   ![Steps of a DNS lookup: the browser asks a recursive resolver, which asks the root, TLD and authoritative DNS servers, gets the IP address, and only then the browser contacts the destination web server](images/computer-networks-dns-lookup-steps.webp)
   *Figure: DNS lookup happens before the browser reaches the web server. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a)** The HTTP request is sent only after the TCP connection exists, so it is the third step.
   - **(b)** TCP needs the destination IP address, so it comes after DNS.
   - **(c)** The server's reply is the last step, not the first.

   **Remember for the exam:**
   - Order: **DNS lookup → TCP handshake → (TLS handshake for HTTPS) → HTTP request → HTTP response → page rendered**.
   - DNS normally uses **UDP port 53**; HTTP uses **TCP port 80**; HTTPS uses **TCP port 443**.
   - The browser checks caches (browser → OS → router/ISP) before sending a fresh DNS query.

   </blockquote>
   </details>

64. **Which of the followings is the Protocol Data Unit (PDU) for the application layer in the Internet stack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 183 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 996]*  
   a) Segment  
   b) Datagram  
   c) Message  
   d) Frame

   answer: c — Message  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Message.** In the Internet (TCP/IP) stack, the data unit made by the application layer is called a *message*.

   A **PDU (Protocol Data Unit)** is the block of data that one layer hands to the layer below it, together with that layer's header. Each layer gives its PDU its own name. The application (for example a browser or mail program) creates a **message**. The transport layer adds a TCP or UDP header and makes a **segment**. The network layer adds an IP header and makes a **datagram** (also called a *packet*). The link layer adds a header and a trailer and makes a **frame**. The physical layer finally sends **bits**. This wrapping of one PDU inside another is called **encapsulation**.

   ![Encapsulation in the TCP/IP stack: application data is wrapped by a UDP header at the transport layer, by an IP header at the internet layer, and by a frame header and footer at the link layer](images/computer-networks-data-encapsulation-udp-ip-frame.png)
   *Figure: Data encapsulation down the TCP/IP layers. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **a) Segment** is the transport layer PDU (TCP).
   - **b) Datagram** is the network layer PDU (and also the name for a UDP unit).
   - **d) Frame** is the data link layer PDU.

   **Remember for the exam:**

   | Layer | PDU name |
   |---|---|
   | Application | Message (or data) |
   | Transport | Segment (TCP) / user datagram (UDP) |
   | Network | Datagram / packet |
   | Data link | Frame |
   | Physical | Bits |

   - Going down the stack = encapsulation; going up = decapsulation.

   </blockquote>
   </details>

65. **URL stands for-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Universal Resource Locator  
   b) Uniform Resource Locator  
   c) Unique Resource Locator  
   d) None

   answer: b — Uniform Resource Locator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Uniform Resource Locator.** A URL is the standard ("uniform") way to write the address of a resource on the web.

   A URL tells the browser two things: *where* the resource is and *how* to get it. Tim Berners-Lee defined it in RFC 1738 in 1994. Early drafts said "Universal", but the final standard chose the word "Uniform", which is why option a) is a common trap.

   Why the other options are wrong:
   - **a) Universal Resource Locator** was only an early draft name, not the standard expansion.
   - **c) Unique Resource Locator** is not a real expansion.
   - **d) None** is wrong because b) is correct.

   **Remember for the exam:**
   - Parts of a URL, using `https://www.example.com:443/docs/page.html?id=5#top`: **scheme** (`https`), **host** (`www.example.com`), **port** (`443`), **path** (`/docs/page.html`), **query** (`?id=5`), **fragment** (`#top`).
   - **URI** = Uniform Resource *Identifier* (the general term); **URL** = locator (says where); **URN** = name (for example `urn:isbn:...`).
   - Default ports: HTTP 80, HTTPS 443, FTP 21.

   </blockquote>
   </details>

66. **DHCP discover message টি কোন ধরনের?** *[BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)]*  
   A) Unicast  
   B) Multicast  
   C) Broadcast  
   D) Anycast

   answer: C — Broadcast  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Broadcast.** The DHCP Discover message is sent to everyone on the local network, because the new client has no IP address and does not know where the DHCP server is.

   **DHCP (Dynamic Host Configuration Protocol)** gives a computer its IP address, subnet mask, default gateway and DNS server automatically. It works in four steps, remembered as **DORA**: Discover, Offer, Request, Acknowledge. In the *Discover* step the client uses source IP `0.0.0.0` (it has no address yet) and destination IP `255.255.255.255`, the *limited broadcast* address. Every device on the LAN receives it, but only DHCP servers answer.

   ![DHCP DORA exchange between client and server: DISCOVER, OFFER, REQUEST and ACKNOWLEDGE messages over time](images/computer-networks-dhcp-dora-session.png)
   *Figure: The four DORA messages of DHCP. Source: Wikimedia Commons.*

   Why the other options are wrong:
   - **A) Unicast** means one known receiver; the client does not know the server's address yet.
   - **B) Multicast** goes to a joined group of hosts; DHCP Discover is not sent to a group.
   - **D) Anycast** goes to the nearest one of several servers sharing one address; it is an IPv6 idea and not used here.

   **Remember for the exam:**
   - DHCP runs over **UDP**: server port **67**, client port **68**.
   - DHCP Request is also broadcast (so other servers know their offer was not taken).
   - A router blocks broadcasts, so a **DHCP relay agent** (`ip helper-address`) is needed when the server is on another subnet.
   - If no server answers, Windows picks an **APIPA** address `169.254.x.x`.

   </blockquote>
   </details>

67. **Email service এর সাথে কোনটি সম্পৃক্ত?** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) Telnet  
   B) SMTP  
   C) SSH  
   D) DHCP

   answer: B — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) SMTP.** SMTP (Simple Mail Transfer Protocol) is the protocol that sends email from your mail program to the mail server and between mail servers.

   When you press *Send*, your mail client hands the message to its mail server using SMTP. That server then uses SMTP again to push the message to the receiver's mail server. The receiver later reads it with a *retrieval* protocol such as POP3 or IMAP. So email service is built on SMTP plus POP3/IMAP, and all of them sit in the application layer.

   Why the other options are wrong:
   - **A) Telnet** gives an unencrypted remote command-line login (port 23).
   - **C) SSH** (Secure Shell) gives an encrypted remote login (port 22).
   - **D) DHCP** gives IP addresses to hosts automatically.

   **Remember for the exam:**

   | Protocol | Job | Port |
   |---|---|---|
   | SMTP | Send / push mail | 25 (587 for submission) |
   | POP3 | Download mail, usually removes it from server | 110 (995 with SSL) |
   | IMAP | Read mail while keeping it on server | 143 (993 with SSL) |
   | MIME | Lets email carry attachments and non-ASCII text | — |

   - SMTP is a **push** protocol; POP3 and IMAP are **pull** protocols.

   </blockquote>
   </details>

68. **কোনটি UDP protocol use করে?** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) SMTP  
   B) HTTP  
   C) DNS  
   D) FTP

   answer: C — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) DNS.** DNS (Domain Name System) uses UDP for normal name lookups, because a lookup is one small question and one small answer.

   **UDP (User Datagram Protocol)** sends data without first setting up a connection. That makes it fast, but it does not guarantee delivery. For DNS this is fine: if a reply is lost, the client simply asks again. A TCP connection would need a three-way handshake first, which would make every lookup slower. DNS switches to TCP (still port 53) only for large replies and for *zone transfers* (copying a whole zone between DNS servers).

   Why the other options are wrong:
   - **A) SMTP** sends email over TCP port 25, because mail must arrive complete.
   - **B) HTTP** carries web pages over TCP port 80 (HTTP/3 uses QUIC over UDP, but classic HTTP, as asked here, is TCP).
   - **D) FTP** transfers files over TCP ports 20 and 21.

   **Remember for the exam:**
   - Protocols that use **UDP**: DNS (queries), DHCP (67/68), TFTP (69), SNMP (161/162), RIP (520), RTP (voice/video), NTP (123).
   - Protocols that use **TCP**: HTTP, HTTPS, FTP, SMTP, POP3, IMAP, Telnet, SSH.
   - DNS is the classic protocol that uses **both** TCP and UDP on port 53.

   </blockquote>
   </details>

69. **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 449], [BPSC Assistant Network Engineer 2019 NPU PreliAna 482]*  
   A) HTTP  
   B) SMTP  
   C) DNS  
   D) Telnet

   answer: C — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) DNS.** DNS (Domain Name System) translates a human-friendly domain name such as `google.com` into the IP address that computers use.

   People remember names, but routers deliver packets using numeric IP addresses. DNS works like the phone book of the Internet. Your computer asks a DNS resolver, which may ask the root server, then the TLD server (for `.com`), then the domain's authoritative server, and finally returns the IP address. This name-to-address lookup is called *forward lookup*; finding a name from an IP address is called *reverse lookup*.

   Why the other options are wrong:
   - **A) HTTP** transfers web pages; it needs the IP address that DNS already found.
   - **B) SMTP** sends email between mail servers.
   - **D) Telnet** opens a remote text terminal on another computer.

   **Remember for the exam:**
   - DNS port: **53**, UDP for queries, TCP for zone transfers and big answers.
   - DNS is **hierarchical and distributed**: root → TLD (`.com`, `.bd`) → authoritative server.
   - Main records: **A** (name → IPv4), **AAAA** (name → IPv6), **CNAME** (alias), **MX** (mail server), **NS** (name server), **PTR** (IP → name, reverse lookup).
   - **ARP** maps IP address → MAC address; do not confuse it with DNS.

   </blockquote>
   </details>

70. **POP3 is a protocol for-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 478], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) Email Sending  
   B) Email Composing  
   C) Email Receiving  
   D) Email Storing

   answer: C — Email Receiving  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Email Receiving.** POP3 (Post Office Protocol version 3) lets a mail client download, that is *receive*, messages from the mail server.

   Email uses two kinds of protocol. A **push** protocol moves mail towards the receiver: that is SMTP, used by the sender and by mail servers. A **pull** protocol lets the receiver fetch mail from his mailbox on the server: that is POP3 or IMAP. POP3 connects to the server on TCP port 110, downloads the new messages to the user's computer and, by default, removes them from the server. So the mail is then read offline on that one device.

   ![Email transfer model: the sender's user agent uses an MTA (SMTP) client and server to push mail across the Internet, and the receiver uses a message access agent (MAA) such as POP3 or IMAP to pull it](images/computer-networks-smtp-mail-transfer-model.webp)
   *Figure: SMTP pushes the mail, a message access protocol (POP3/IMAP) pulls it. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) Email Sending** is done by SMTP, not POP3.
   - **B) Email Composing** is done by the user agent (the mail program itself), not by a protocol.
   - **D) Email Storing** on the server is the server's mailbox job; POP3 only retrieves from it.

   **Remember for the exam:**
   - SMTP: send, TCP 25. POP3: receive, TCP 110 (995 with SSL/TLS). IMAP: receive but keep mail on server, TCP 143 (993 with SSL/TLS).
   - POP3 = download-and-delete (one device); IMAP = sync across many devices.
   - Message Access Agent (MAA) = POP3 or IMAP; Message Transfer Agent (MTA) = SMTP.

   </blockquote>
   </details>

71. **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 219 (ET: N/A)], [BREB Assistant Junior Engineer 2019 NPU PreliAna 484]*  
   A) WINS Server  
   B) WINS Power  
   C) DHCP Server  
   D) PDC

   answer: C — DHCP Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) DHCP Server.** A DHCP server hands out the IP address and other TCP/IP settings automatically, so users no longer type them by hand and make mistakes.

   Every computer on a TCP/IP network needs an IP address, a subnet mask, a default gateway and a DNS server address. If an administrator types these manually on hundreds of PCs, two common problems appear: typing mistakes, and two PCs getting the same address (an *IP conflict*). A **DHCP (Dynamic Host Configuration Protocol)** server keeps one pool of addresses and leases a free one to each client, so every client gets correct and unique settings from one central place.

   Why the other options are wrong:
   - **A) WINS Server** (Windows Internet Name Service) only maps NetBIOS computer names to IP addresses; it does not configure hosts.
   - **B) WINS Power** is not a real network service.
   - **D) PDC** (Primary Domain Controller) handles user logins and accounts in an old Windows NT domain, not IP settings.

   **Remember for the exam:**
   - DHCP gives: IP address, subnet mask, default gateway, DNS server, lease time.
   - DORA = Discover, Offer, Request, Acknowledge. UDP ports **67** (server) and **68** (client).
   - A DHCP address is *leased* for a time and must be renewed.
   - Name services: **DNS** = domain name → IP; **WINS** = NetBIOS name → IP; **ARP** = IP → MAC.

   </blockquote>
   </details>

72. **Which one is used in FTP protocol?** *[BPSC Assistant Network Engineer 2019 NPU PreliAna 485]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) TCP.** FTP (File Transfer Protocol) runs on top of TCP, because a file must arrive complete and in the right order.

   **TCP (Transmission Control Protocol)** sets up a connection first and then checks that every byte arrives, resending lost data and putting it in order. A file with one missing piece would be corrupted, so FTP needs this reliability. FTP actually opens **two TCP connections**: a *control connection* on port 21 that carries commands such as `USER`, `PASS` and `RETR`, and a separate *data connection* (port 20 in active mode) that carries the file itself.

   Why the other options are wrong:
   - **(a) IP** is the network layer below TCP; every Internet protocol uses IP, so it is not the specific answer to "which transport FTP uses".
   - **(c) UDP** is connectionless and unreliable; the simple file protocol that uses UDP is **TFTP** (Trivial FTP, port 69), not FTP.
   - **(d) SMTP** is another application protocol, used to send email.

   **Remember for the exam:**
   - FTP: TCP **21** (control) and **20** (data, active mode). FTP is *out-of-band* because control and data use separate connections.
   - **Active mode**: server opens the data connection to the client. **Passive mode** (PASV): client opens it to the server, which works better through firewalls.
   - **SFTP** runs over SSH (port 22); **FTPS** is FTP with SSL/TLS; **TFTP** uses UDP 69.

   </blockquote>
   </details>

73. **Which one is working IP-mapping from domain name?** *[BPSC Assistant Network Engineer 2019 NPU PreliAna 485]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DNS.** DNS (Domain Name System) maps a domain name to its IP address.

   Computers find each other with IP addresses, but people use names like `bb.org.bd`. When you type a name, your computer sends a DNS query (normally over UDP port 53) to a DNS server, and the reply contains the matching IP address. After that, other protocols such as HTTP can connect to that address.

   Why the other options are wrong:
   - **(a) HTTP** carries web pages between browser and web server.
   - **(b) SMTP** sends email between mail servers.
   - **(d) Telnet** opens a remote terminal session on another computer.

   **Remember for the exam:**
   - **DNS**: domain name → IP address (forward lookup); a **PTR** record does IP → name (reverse lookup).
   - **ARP**: IP address → MAC address. **RARP**: MAC → IP.
   - **DHCP**: gives an IP address to a host automatically.
   - DNS servers: root → TLD → authoritative; the local *resolver* does the asking for you.

   </blockquote>
   </details>

74. **Which server can you use to dynamically assign IP addresses to the PCs in a LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 207 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1016]*  
   A) DHCP Server  
   B) Web Server  
   C) DNS Server  
   D) FTP Server

   answer: A — DHCP Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) DHCP Server.** A DHCP (Dynamic Host Configuration Protocol) server automatically gives (leases) IP addresses to the PCs on a LAN.

   "Dynamic" means the address is not typed in by hand; it is handed out when the PC joins the network and can change later. The DHCP server holds a *pool* (range) of free addresses. A PC that starts up broadcasts a Discover, the server Offers an address, the PC Requests it, and the server Acknowledges it. The address is given for a fixed *lease time*, after which the PC must renew it.

   Why the other options are wrong:
   - **B) Web Server** delivers web pages over HTTP/HTTPS.
   - **C) DNS Server** turns domain names into IP addresses; it does not assign addresses to PCs.
   - **D) FTP Server** stores files that clients upload and download.

   **Remember for the exam:**
   - DHCP steps: **DORA** — Discover (broadcast), Offer, Request, Acknowledge.
   - Ports: UDP **67** (server), UDP **68** (client).
   - **Static IP** = typed by hand (used for servers and printers); **dynamic IP** = from DHCP.
   - A *reservation* makes DHCP always give the same IP to one MAC address.
   - No DHCP reply on Windows → APIPA address **169.254.x.x**.

   </blockquote>
   </details>

75. **To cheek to see of the Web server you are trying to reach is available or is down, which command line utility should you use?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) PING  
   B) ICS  
   C) Telnet  
   D) None of these

   answer: A — PING  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) PING.** `ping` checks whether a host, such as a web server, is reachable and answering.

   `ping` sends small **ICMP Echo Request** packets to the target. (ICMP, the Internet Control Message Protocol, carries error and test messages for IP.) If the server is up and reachable, it sends back **ICMP Echo Reply** packets, and `ping` shows the round-trip time for each one. If no replies come back ("Request timed out"), the server may be down or a firewall may be blocking ICMP. So `ping` is the first quick test of "is it up?".

   Why the other options are wrong:
   - **B) ICS** (Internet Connection Sharing) is a Windows feature that shares one Internet connection with other PCs; it is not a test tool.
   - **C) Telnet** opens a remote terminal session; it can test one TCP port, but it is not the standard reachability check.
   - **D) None of these** is wrong because PING fits.

   **Remember for the exam:**

   | Tool | What it tells you |
   |---|---|
   | `ping` | Is the host reachable? Round-trip time, packet loss |
   | `tracert` / `traceroute` | Every router (hop) on the path to the host |
   | `ipconfig` / `ifconfig` | Your own IP settings |
   | `nslookup` | DNS lookup of a name |
   | `netstat` | Open connections and listening ports |

   - `ping 127.0.0.1` tests your own TCP/IP stack (loopback).

   </blockquote>
   </details>

76. **Which of the following protocol used TCP and UDP ports?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)]*  
   A) FTP  
   B) SMTP  
   C) Telnet  
   D) DNS

   answer: D — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) DNS.** DNS (Domain Name System) uses both UDP and TCP, on port 53.

   Normal DNS lookups are short, so they use **UDP**, which needs no connection setup and is fast. **TCP** is used in two cases: when the answer is too big for one UDP packet (traditionally larger than 512 bytes), and for **zone transfers**, where a secondary DNS server copies the whole list of records from the primary server. A zone transfer is large and must be complete, so it needs TCP's reliability.

   Why the other options are wrong:
   - **A) FTP** uses only TCP (ports 20 and 21).
   - **B) SMTP** uses only TCP (port 25).
   - **C) Telnet** uses only TCP (port 23).

   **Remember for the exam:**

   | Protocol | Transport | Port |
   |---|---|---|
   | FTP | TCP | 20 (data), 21 (control) |
   | SSH | TCP | 22 |
   | Telnet | TCP | 23 |
   | SMTP | TCP | 25 |
   | DNS | UDP and TCP | 53 |
   | DHCP | UDP | 67 (server), 68 (client) |
   | HTTP | TCP | 80 |
   | POP3 | TCP | 110 |
   | SNMP | UDP | 161 (agent), 162 (trap) |
   | HTTPS | TCP | 443 |

   - DNS over TLS uses TCP 853; DNS over HTTPS uses TCP 443.

   </blockquote>
   </details>

77. **Which of the following TCP/IP address constitute the loopback address?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 236 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) 127.0.0.1.** 127.0.0.1 is the standard loopback address, which a computer uses to send traffic to itself.

   A **loopback address** never leaves the machine. Packets sent to it go down the TCP/IP software and straight back up, without touching the network card. This is useful for testing: if `ping 127.0.0.1` works, the TCP/IP stack on the computer is installed and running. The whole block **127.0.0.0/8** is reserved for loopback, but 127.0.0.1 is the one address everyone uses, and the name `localhost` points to it.

   Why the other options are wrong:
   - **A) 1.1.1.1** is a normal public address (a well-known public DNS resolver).
   - **B) 255.255.255.255** is the *limited broadcast* address, which reaches every host on the local network.
   - **C) 127.0.0.0** is the network address of the loopback block, not the usable loopback host address.

   **Remember for the exam:**
   - IPv4 loopback: **127.0.0.1** (block 127.0.0.0/8). IPv6 loopback: **::1**.
   - Hostname for loopback: **localhost**.
   - **0.0.0.0** = "this host / any address"; **169.254.x.x** = APIPA (no DHCP reply).
   - Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
   - Class A range 1–126 skips 127 because 127 is reserved for loopback.

   </blockquote>
   </details>

78. **Which protocol is used for secure web browsing?** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) WWW  
   B) RSA  
   C) ftp  
   D) https

   answer: D — https  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) https.** HTTPS (HTTP Secure) is HTTP sent inside an encrypted TLS connection, so it is the protocol for secure web browsing.

   Plain **HTTP** sends web pages as readable text, so anyone on the path can read or change them. **HTTPS** first runs a **TLS handshake** (TLS, Transport Layer Security, is the newer form of SSL). In the handshake the server shows a **digital certificate** to prove who it is, and both sides agree on a secret key. After that all data is encrypted. This gives three things: *confidentiality* (nobody can read it), *integrity* (nobody can change it unnoticed) and *authentication* (you really reached the right site). Browsers show a padlock for HTTPS sites.

   Why the other options are wrong:
   - **A) WWW** (World Wide Web) is the system of linked web pages, not a protocol.
   - **B) RSA** is a public-key encryption algorithm. TLS may use it inside the handshake, but RSA itself is not a browsing protocol.
   - **C) ftp** transfers files and sends data, even passwords, in plain text.

   **Remember for the exam:**
   - HTTP: TCP port **80**. HTTPS: TCP port **443**.
   - HTTPS = HTTP + SSL/TLS; certificates are issued by a **Certificate Authority (CA)**.
   - Other secure versions: **SFTP/FTPS** (files), **SSH** instead of Telnet (port 22), **IMAPS 993**, **POP3S 995**.

   </blockquote>
   </details>

79. **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) telnet 192.168.1.1  
   B) ping 192.168.1.1  
   C) tracert 192.168.1.1  
   D) ftp 192.168.1.1

   answer: C — tracert 192.168.1.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) tracert 192.168.1.1.** `tracert` (traceroute) lists every router (hop) on the path, so you can see at which device the packets stop.

   `tracert` uses the **TTL (Time To Live)** field of the IP header. TTL is a counter that each router lowers by 1; when it reaches 0 the router drops the packet and sends back an **ICMP Time Exceeded** message. `tracert` first sends probes with TTL = 1, so the first router replies. Then it sends TTL = 2, so the second router replies, and so on. Each reply shows the router's address and the delay. When replies stop after a certain hop, the device just after the last answering hop is where the failure is.

   Why the other options are wrong:
   - **A) telnet** opens a remote terminal on one device; it does not show the path.
   - **B) ping** only says whether the final target answers. If it fails, it cannot tell *which* device on the way is at fault.
   - **D) ftp** transfers files; it is not a troubleshooting tool.

   **Remember for the exam:**
   - Windows: `tracert`; Linux/macOS: `traceroute` (Linux uses UDP probes by default, Windows uses ICMP Echo).
   - Both `ping` and `tracert` rely on **ICMP**.
   - `ping` asks "Are you there?"; `tracert` asks "Which way do I get to you?".
   - `pathping` (Windows) combines ping and tracert; `nslookup` checks DNS.

   </blockquote>
   </details>

80. **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [ICB Assistant Programmer 2017 NPU PreliAna 485], [Sonali Bank Ltd. Assistant Programmer 2016 NPU PreliAna 486], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023], [ICB Assistant Programmer 2017 NPU PreliAna 1031]*  
   A) SMTP  
   B) Telnet  
   C) FTP  
   D) DNS

   answer: D — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) DNS.** DNS (Domain Name System) uses both UDP and TCP, both on port 53.

   Most DNS traffic is short questions and answers, so it uses **UDP**: there is no connection setup, so lookups are fast. DNS switches to **TCP** when an answer is too big for a single UDP message (traditionally over 512 bytes) and for **zone transfers**, when a secondary DNS server copies all the records of a zone from the primary server. That copy is large and must be complete, so it needs TCP's reliable delivery.

   Why the other options are wrong:
   - **A) SMTP** uses only TCP (port 25).
   - **B) Telnet** uses only TCP (port 23).
   - **C) FTP** uses only TCP (ports 20 and 21); the UDP-based file protocol is TFTP (port 69).

   **Remember for the exam:**

   | Protocol | Transport | Port |
   |---|---|---|
   | FTP | TCP | 20 (data), 21 (control) |
   | SSH | TCP | 22 |
   | Telnet | TCP | 23 |
   | SMTP | TCP | 25 |
   | DNS | UDP and TCP | 53 |
   | DHCP | UDP | 67 (server), 68 (client) |
   | HTTP | TCP | 80 |
   | POP3 | TCP | 110 |
   | SNMP | UDP | 161 (agent), 162 (trap) |
   | HTTPS | TCP | 443 |

   - Zone transfer types: **AXFR** (full) and **IXFR** (incremental), both over TCP.

   </blockquote>
   </details>

81. **Domain name to IP address mapping is done by-** *[Combined Bank Maintenance Engineer 2018 CMPCT 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1026]*  
   A) Web server  
   B) Database server  
   C) DNS server  
   D) Proxy Server

   answer: C — DNS server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) DNS server.** A DNS (Domain Name System) server is the server that turns a domain name into an IP address.

   When you open `www.example.com`, your computer asks a DNS server, "What is the IP address of this name?" The DNS server looks in its records (or asks other DNS servers up the hierarchy) and replies with the address, for example from an **A record**. Only then can the browser connect to the web server.

   Why the other options are wrong:
   - **A) Web server** sends web pages; it is the place you connect to *after* DNS gives its address.
   - **B) Database server** stores and answers queries on application data (for example MySQL or Oracle).
   - **D) Proxy server** forwards client requests to other servers, often for caching or filtering; it does not own the name-to-IP mapping.

   **Remember for the exam:**
   - DNS port **53**; UDP for queries, TCP for zone transfers.
   - DNS server types: **root**, **TLD** (`.com`, `.org`, `.bd`), **authoritative**, and the **recursive resolver** (usually your ISP's).
   - **A** record = name → IPv4; **AAAA** = name → IPv6; **PTR** = IP → name.
   - Before asking a server, a PC checks its local cache and the `hosts` file.

   </blockquote>
   </details>

82. **Which protocol can cause overload on a CPU of a managed device?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 233 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)], [ICB Assistant Programmer 2017 NPU PreliAna 1034], [ICB Assistant Programmer 2017 NPU PreliAna 486]*  
   A) Net flow  
   B) WCCP  
   C) IP SLA  
   D) SNMP

   answer: D — SNMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) SNMP.** SNMP (Simple Network Management Protocol) can overload the CPU of a managed device when a management station polls it too often or asks for very large tables.

   In SNMP, a central **manager** (the Network Management Station) sends requests such as `GET` and `GETBULK` to an **agent**, a small program that runs on each managed router or switch. The agent reads values from the device's **MIB** (Management Information Base) and builds the reply using the device's own CPU. If the manager polls too frequently, or walks huge MIB tables like the full routing table or ARP table, the agent keeps the CPU busy. Cisco devices even log the message `%SNMP-3-CPUHOG` when this happens.

   ![SNMP architecture: the SNMP manager software on the NMS sends commands across the network to the SNMP agent software on routers and switches, which reads the MIB database and sends responses](images/computer-networks-snmp-architecture.jpg)
   *Figure: SNMP manager, agent and MIB. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) NetFlow** exports summaries of traffic flows to a collector; the heavy analysis happens on the collector, not the device.
   - **B) WCCP** (Web Cache Communication Protocol) redirects web traffic to cache engines.
   - **C) IP SLA** generates test traffic to measure delay and jitter; it is light, scheduled work.

   **Remember for the exam:**
   - SNMP uses **UDP 161** (manager → agent requests) and **UDP 162** (traps, agent → manager).
   - Message types: GET, GETNEXT, GETBULK, SET, RESPONSE, TRAP, INFORM.
   - SNMPv1/v2c use plain-text *community strings*; **SNMPv3** adds authentication and encryption.

   </blockquote>
   </details>

83. **Email is a protocol of following layer-** *[Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 246 (ET: N/A)], [NPU PreliAna clouditorg exam], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Sonali Bank Ltd. Assistant Engineer 2016 NPU PreliAna 486], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023]*  
   A) Physical layer  
   B) Data Link Layer  
   C) Application layer  
   D) TCP layer

   answer: C — Application layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Application layer.** Email protocols such as SMTP, POP3 and IMAP all work at the application layer.

   The **application layer** is the top layer, the one closest to the user. It holds the protocols that programs use directly: HTTP for web pages, FTP for files, DNS for names, and SMTP, POP3 and IMAP for email. These protocols do not move bits or frames themselves. They hand their messages to the transport layer (TCP), which hands them further down.

   Why the other options are wrong:
   - **A) Physical layer** sends raw bits over cables, fibre or radio.
   - **B) Data Link layer** moves frames between devices on the same link, using MAC addresses (Ethernet, switches).
   - **D) TCP layer** (the transport layer) only carries email reliably; SMTP, POP3 and IMAP run on top of it.

   **Remember for the exam:**

   | Layer (TCP/IP) | Example protocols |
   |---|---|
   | Application | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, SNMP, Telnet, SSH |
   | Transport | TCP, UDP |
   | Internet | IP, ICMP, ARP*, IGMP |
   | Network access | Ethernet, Wi-Fi (802.11), PPP |

   - *ARP is often placed between the network and data link layers.
   - Email ports: SMTP 25, POP3 110, IMAP 143.

   </blockquote>
   </details>

84. **How many layer internet protocol suites?** *[Combined Bank Maintenance Engineer 2018 CMPCT 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)]*  
   A) 7  
   B) 5  
   C) 3  
   D) 4

   answer: D — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) 4.** The Internet protocol suite (TCP/IP model) has four layers: Application, Transport, Internet and Network Access (Link).

   The **TCP/IP model** is the practical model the Internet is built on, defined in RFC 1122. It is simpler than the seven-layer OSI model. Its **Application** layer does the work of OSI's application, presentation and session layers. Its **Transport** layer (TCP, UDP) gives process-to-process delivery. Its **Internet** layer (IP) routes packets between networks. Its **Network Access** layer does the job of OSI's data link and physical layers.

   ![The four layers of the TCP/IP model: Application, Transport, Internet and Network Access (Link)](images/computer-networks-tcp-ip-four-layers.webp)
   *Figure: The four-layer TCP/IP model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) 7** is the number of layers in the **OSI** model, not TCP/IP.
   - **B) 5** is the "hybrid" teaching model in some textbooks (it splits network access into data link and physical); the standard TCP/IP suite has 4.
   - **C) 3** does not match any standard model.

   **Remember for the exam:**

   | OSI (7) | TCP/IP (4) |
   |---|---|
   | Application, Presentation, Session | Application |
   | Transport | Transport |
   | Network | Internet |
   | Data Link, Physical | Network Access (Link) |

   - OSI order (top to bottom): **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing.
   - TCP/IP was developed by the US DoD (ARPANET), so it is also called the **DoD model**.

   </blockquote>
   </details>

85. **Which protocol is used for secured web browsing?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)]*  
   A) WWW  
   B) RSA  
   C) https  
   D) ftp

   answer: C — https  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) https.** HTTPS (Hypertext Transfer Protocol Secure) is HTTP running over an encrypted SSL/TLS connection, so it gives secure web browsing.

   With plain HTTP, the page and anything you type (passwords, card numbers) travel as readable text. HTTPS adds **TLS (Transport Layer Security)**. Before any page data is sent, the browser and server do a *handshake*: the server proves its identity with a **digital certificate** signed by a trusted Certificate Authority, and both sides agree on a session key. All later traffic is encrypted with that key, so an eavesdropper sees only scrambled data.

   Why the other options are wrong:
   - **A) WWW** is the World Wide Web itself, the collection of web pages, not a protocol.
   - **B) RSA** is an encryption algorithm that may be used *inside* TLS; it is not a browsing protocol.
   - **D) ftp** moves files and sends even usernames and passwords in plain text.

   **Remember for the exam:**
   - HTTP port **80**, HTTPS port **443**.
   - SSL is the old name; current versions are **TLS 1.2 / 1.3**.
   - HTTPS provides **confidentiality, integrity and authentication**.
   - Secure replacements: Telnet → **SSH**; FTP → **SFTP/FTPS**; HTTP → **HTTPS**.

   </blockquote>
   </details>

86. **POP3(Post Office Protocol V3) is a protocol for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) Email Sending  
   B) Email Receiving  
   C) Email Composing  
   D) Email Storing

   answer: B — Email Receiving  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Email Receiving.** POP3 (Post Office Protocol version 3) is used by a mail client to receive, that is download, email from the mail server.

   Think of the mail server as a post office that holds your letters. SMTP is the delivery van that brings mail *to* the post office. **POP3** is you going to the post office to *collect* your letters. The client connects to the server on TCP port 110, logs in, downloads the new messages to the local computer and, by default, deletes them from the server. After that the mail can be read offline.

   Why the other options are wrong:
   - **A) Email Sending** is the job of SMTP (Simple Mail Transfer Protocol).
   - **C) Email Composing** happens in the mail program (the *user agent*), such as Outlook or Thunderbird.
   - **D) Email Storing** is done by the mail server's mailbox; POP3 only takes mail out of it.

   **Remember for the exam:**

   | Feature | POP3 | IMAP |
   |---|---|---|
   | Port | 110 (995 SSL) | 143 (993 SSL) |
   | Mail after reading | Downloaded, usually deleted from server | Kept on server |
   | Many devices | Poor | Good (folders stay in sync) |
   | Offline reading | Yes | Mostly online |

   - SMTP = push (send), port 25. POP3 and IMAP = pull (receive).

   </blockquote>
   </details>

87. **What does DNS database contain?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 486]*  
   A) Name server Records  
   B) Hostname-to-address records  
   C) Hostname Aliases  
   D) All of these

   answer: D — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) All of these.** A DNS database holds many kinds of *resource records*, including name server records, hostname-to-address records and hostname aliases.

   DNS (Domain Name System) stores its information as **resource records (RRs)** inside *zones*. Each record has a name, a type and a value. The three options in the question are all standard record types:
   - **Name server records (NS)** say which servers are authoritative (officially responsible) for a domain.
   - **Hostname-to-address records (A for IPv4, AAAA for IPv6)** map a name like `www.example.com` to its IP address.
   - **Hostname aliases (CNAME, canonical name)** let one name point to another, for example `ftp.example.com` → `www.example.com`.

   Since every option is a real DNS record, "All of these" is correct.

   **Remember for the exam:**

   | Record | Purpose |
   |---|---|
   | A | Name → IPv4 address |
   | AAAA | Name → IPv6 address |
   | CNAME | Alias → canonical (real) name |
   | MX | Mail server for the domain |
   | NS | Authoritative name server |
   | PTR | IP address → name (reverse lookup) |
   | SOA | Start of Authority: main admin data of the zone |
   | TXT | Free text, e.g. SPF for email |

   </blockquote>
   </details>

88. **Which of the following ports would be commonly used for FTP traffic?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. 23  
   b. 22  
   c. 21  
   d. 25

   answer: c — 21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. 21.** FTP (File Transfer Protocol) uses TCP port 21 for its control connection, and this is the port normally linked with FTP.

   FTP keeps commands and file data apart. The **control connection** on port 21 stays open for the whole session and carries commands such as login (`USER`, `PASS`), change directory and `RETR` (download). For each file transfer, a separate **data connection** is opened, using port 20 in *active mode* or a random high port in *passive mode*. Because the command channel and the data channel are separate, FTP is called an *out-of-band* protocol.

   Why the other options are wrong:
   - **a. 23** is Telnet (remote terminal login).
   - **b. 22** is SSH (secure remote login, also used by SFTP).
   - **d. 25** is SMTP (sending email).

   **Remember for the exam:**

   | Port | Protocol |
   |---|---|
   | 20 / 21 | FTP data / control |
   | 22 | SSH, SFTP |
   | 23 | Telnet |
   | 25 | SMTP |
   | 53 | DNS |
   | 69 | TFTP (UDP) |
   | 80 / 443 | HTTP / HTTPS |
   | 110 / 143 | POP3 / IMAP |

   - Well-known ports are **0–1023**.

   </blockquote>
   </details>

89. **Which of the following is a commonly used protocol for VoIP network communication?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. SNMP  
   b. SSH  
   c. DNS  
   d. RTP

   answer: d — RTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. RTP.** RTP (Real-time Transport Protocol) carries the actual voice and video data in VoIP (Voice over IP) calls.

   Voice must arrive in time and in the right order, or the call sounds broken. RTP adds a small header to every audio packet with a **sequence number** (to spot lost or out-of-order packets) and a **timestamp** (so the receiver can play the sound at the correct pace and smooth out *jitter*, the uneven delay between packets). RTP normally runs over **UDP**, because a late voice packet is useless, so resending it like TCP does would only add delay. A partner protocol, **RTCP**, reports call quality, and **SIP** or **H.323** set up and end the call.

   Why the other options are wrong:
   - **a. SNMP** monitors and manages network devices.
   - **b. SSH** gives secure remote command-line login.
   - **c. DNS** turns domain names into IP addresses.

   **Remember for the exam:**
   - **SIP** (port 5060) = call signalling (start, ring, end); **RTP** = the media stream; **RTCP** = quality reports.
   - Older VoIP signalling suite: **H.323** (ITU-T).
   - VoIP needs low **latency**, low **jitter** and low **packet loss**, so it is given high **QoS** priority.
   - Real-time media prefers UDP; file transfer and web prefer TCP.

   </blockquote>
   </details>

90. **A reserved set of IP addresses in a DHCP scope is commonly assigned to which of the following network devices?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Server  
   b. Workstation  
   c. Hub  
   d. Laptop

   answer: a — Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Server.** A DHCP *reservation* ties one fixed IP address to one device's MAC address, and the device that most needs a fixed address is a server.

   **DHCP** (Dynamic Host Configuration Protocol) is the service that hands out IP addresses automatically. A *scope* is the pool of addresses one DHCP server can give out on a subnet. Normally a client gets any free address from the scope, so its address can change after the lease ends.

   A **reservation** is an entry in the scope that says: "when the device with this MAC address asks, always give it this one address." The device still uses DHCP, but its IP never changes. Other computers find a server (file server, web server, print server) by its address, so a server must keep the same IP. That is why reservations are made mainly for servers, and also for network printers and similar fixed devices.

   ![DHCP session: client sends DISCOVER, server replies OFFER, client sends REQUEST, server replies ACKNOWLEDGE](images/computer-networks-dhcp-dora-session.png)
   *Figure: The four DHCP messages (DORA). With a reservation, the OFFER always carries the same IP. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - **b. Workstation** – ordinary user PCs are fine with any address from the pool.
   - **c. Hub** – a hub is a Layer 1 device; it has no IP address at all.
   - **d. Laptop** – laptops move between networks, so they take a normal dynamic lease.

   **Remember for the exam**
   - DHCP steps = **DORA**: Discover → Offer → Request → Acknowledge.
   - DHCP uses **UDP** – server port **67**, client port **68**.
   - **Scope** = address pool; **exclusion** = addresses the server must never give out; **reservation** = one address always given to one MAC.
   - **Lease** = the time a client may keep its address before renewing.
   - Routers, servers and printers need a fixed IP (static or reserved).

   </blockquote>
   </details>

91. **What is SMTP?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Simple Mail Transport protocol  
   b. Simple Mailer Transport protocol  
   c. Single Mail Transfer Protocol  
   d. None of These

   answer: a — Simple Mail Transport protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Simple Mail Transport protocol (intended).** SMTP really stands for **Simple Mail Transfer Protocol**. Option (a) is the closest choice; it only has "Transport" in place of "Transfer".

   **SMTP** is the application-layer protocol that *sends* email. Your mail program uses it to hand a message to your mail server, and mail servers use it to pass the message to each other until it reaches the receiver's server. It runs over **TCP**, normally on port **25** (port **587** for mail submission from a client). SMTP is a *push* protocol: it pushes mail forward, it does not fetch mail. To read mail from the mailbox, the receiver uses POP3 or IMAP.

   Note on the options: none of them prints the exact full form. The question clearly wants (a). If you see this exact wording in an exam, choose (a); if the paper is strict about the word "Transfer", (d) "None of these" could also be argued.

   **Why the other options are wrong**
   - **b. Simple Mailer Transport protocol** – "Mailer" is not part of the name.
   - **c. Single Mail Transfer Protocol** – the first word is "Simple", not "Single".
   - **d. None of these** – only correct if the setter rejects the "Transport" typo.

   **Remember for the exam**

   | Protocol | Full form | Job | Port |
   |---|---|---|---|
   | SMTP | Simple Mail Transfer Protocol | send / relay mail (push) | 25, 587 |
   | POP3 | Post Office Protocol v3 | download mail (pull) | 110 |
   | IMAP | Internet Message Access Protocol | read mail kept on server (pull) | 143 |
   | MIME | Multipurpose Internet Mail Extensions | attachments, non-ASCII text | – |

   </blockquote>
   </details>

92. **VOID stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Voice Over Internet Protocol  
   b. Voice Over Instant Protocol  
   c. Variable Optical Internet Protocol  
   d. None of these

   answer: a — Voice Over Internet Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Voice Over Internet Protocol.** The question's "VOID" is a misprint of **VoIP**, which means Voice over Internet Protocol.

   **VoIP** lets you make phone calls over an IP network, such as the Internet, instead of over the old telephone line. A *codec* (coder-decoder) turns your voice into digital data. This data is cut into small **packets**, and each packet travels across the network like any other Internet data. At the other end the packets are put back in order and turned back into sound. WhatsApp calls, Skype and IP phones in offices all use VoIP.

   Because voice is sent in packets, VoIP is sensitive to *delay*, *jitter* (uneven delay between packets) and *packet loss*. Networks often give voice traffic priority with QoS (Quality of Service) to keep calls clear.

   **Why the other options are wrong**
   - **b. Voice Over Instant Protocol** – there is no "Instant Protocol"; the "IP" is Internet Protocol.
   - **c. Variable Optical Internet Protocol** – not a real term.
   - **d. None of these** – wrong, since (a) is the correct expansion.

   **Remember for the exam**
   - **SIP** (Session Initiation Protocol) – sets up and ends VoIP calls.
   - **RTP** (Real-time Transport Protocol) – carries the voice packets, usually over **UDP**.
   - **H.323** – an older ITU standard for voice/video over IP.
   - **PSTN** – the traditional circuit-switched telephone network that VoIP replaces.
   - VoIP uses **packet switching**; the old phone system uses **circuit switching**.

   </blockquote>
   </details>

93. **Which protocol is used to send an email over the Internet?** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 834]*  
   (a) FTP  
   (b) SMTP  
   (c) HTTP  
   (d) SNMP

   answer: b — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SMTP.** SMTP (Simple Mail Transfer Protocol) is the protocol that sends email from the sender to the mail server and from one mail server to the next.

   When you press "Send", your mail program (the *user agent*) uses SMTP to push the message to your mail server. That server, acting as a *Message Transfer Agent (MTA)*, uses SMTP again to pass the message to the receiver's mail server, where it waits in the mailbox. SMTP runs over TCP on port 25 (587 for client submission). SMTP only **pushes** mail. The receiver later **pulls** the message from the mailbox with POP3 or IMAP.

   ![Email transfer: sender's user agent hands mail to an MTA client, MTA servers carry it across the Internet, and the receiver reads it through a message access agent](images/computer-networks-smtp-mail-transfer-model.webp)
   *Figure: SMTP carries mail between MTAs; the receiver uses a message access agent (POP3/IMAP). Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) FTP** – File Transfer Protocol moves files between a client and a server (ports 20/21).
   - **(c) HTTP** – carries web pages between browser and web server (port 80).
   - **(d) SNMP** – Simple Network Management Protocol monitors and manages network devices (UDP 161/162).

   **Remember for the exam**
   - **Send** mail → SMTP (push). **Receive** mail → POP3 (port 110) or IMAP (port 143) (pull).
   - POP3 usually downloads and removes mail from the server; IMAP keeps mail on the server and syncs folders.
   - Webmail (Gmail in a browser) uses HTTP/HTTPS between the browser and the server, but servers still exchange mail with SMTP.
   - MIME lets email carry attachments, images and non-English text.

   </blockquote>
   </details>

94. **________is used to store web addresses for future use?** *[49th Special BCS (Computer Science) NPU PreliAna 826]*  
   (a) Routing  
   (b) DNS resolution  
   (c) Caching  
   (d) ARP resolution

   answer: c — Caching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Caching.** Caching keeps a copy of data you used recently, such as the IP address behind a web address, so it can be reused later without asking again.

   When you type a web address like `example.com`, your computer must find its IP address through **DNS** (Domain Name System). This lookup takes time. So the browser, the operating system and the DNS resolver each keep the answer in a **DNS cache** for a while. The next time you open the same site, the address comes straight from the cache and the page starts loading faster. Each cached record has a **TTL** (Time To Live); when the TTL runs out, the record is deleted and looked up fresh.

   **Why the other options are wrong**
   - **(a) Routing** – chooses the path a packet takes from source to destination; it stores routes, not web addresses for reuse.
   - **(b) DNS resolution** – the act of turning a name into an IP address; it does the lookup, while caching is what stores the result.
   - **(d) ARP resolution** – finds the MAC address for an IP address inside a LAN.

   **Remember for the exam**
   - DNS cache exists in the **browser**, the **OS** and the **resolver** (ISP or public DNS).
   - `ipconfig /displaydns` shows and `ipconfig /flushdns` clears the Windows DNS cache.
   - **TTL** decides how long a cached record stays valid.
   - Wrong data put into a DNS cache is called **DNS cache poisoning / DNS spoofing**.
   - Browsers also cache web pages and images (web cache); a **proxy server** can cache pages for many users.

   </blockquote>
   </details>

95. **A site opens by IP address but not by domain name. What is the problem?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. DNS  
   B. DHCP  
   C. NAT  
   D. ARP

   answer: A — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) DNS.** If the site opens when you type its IP address, the network path, routing and web server are all fine. The only step that fails is turning the name into an IP address, which is the job of DNS (Domain Name System).

   Computers find each other by IP address, but people remember names like `www.bb.org.bd`. DNS is the internet's phone book: you give it a name, it gives back an IP address. When you type a name, the browser first checks the local DNS cache, then the `hosts` file, then asks the configured DNS server (resolver). If that server is wrong, down, blocked, or the domain's record is missing or wrong, the name never becomes an IP, and you see errors like `DNS_PROBE_FINISHED_NXDOMAIN` or "server not found". Typing the IP skips DNS completely, which is why it still works.

   How to troubleshoot:

   ```
   nslookup example.com            # ask your normal DNS server
   nslookup example.com 8.8.8.8    # ask a public DNS server (Google)
   ipconfig /flushdns              # clear the Windows DNS cache
   ipconfig /all                   # see which DNS server your PC uses
   ```

   If the second lookup works but the first does not, your DNS server is the problem; change it (for example to 8.8.8.8 or 1.1.1.1) or fix it.

   **Why the other options are wrong:**
   - **B) DHCP** – gives your PC its IP address, gateway and DNS server. If DHCP had failed, you would get no valid IP (often a `169.254.x.x` APIPA address) and could not open the site even by IP.
   - **C) NAT** – Network Address Translation lets many private IPs share one public IP. If NAT failed, you could not reach the internet at all, by IP or by name.
   - **D) ARP** – finds the MAC address for an IP on the local network. If ARP failed, you could not even reach your gateway, so opening by IP would fail too.

   **Remember for the exam**

   | Symptom | Likely cause |
   |---|---|
   | Opens by IP, not by name | **DNS** |
   | IP is `169.254.x.x` | DHCP server not reachable (APIPA) |
   | Can ping gateway, not internet | Routing, NAT or ISP problem |
   | Link light off | Physical layer (cable/port) |
   | Can ping server, service not working | Port/service problem; test with `telnet host port` |

   - DNS uses **port 53**: UDP for normal queries, TCP for zone transfers and big replies.
   - Record types: **A** (name → IPv4), **AAAA** (name → IPv6), **CNAME** (alias), **MX** (mail server), **NS** (name server), **PTR** (IP → name, reverse lookup), **TXT**, **SOA** (start of authority).
   - Lookup order: browser cache → OS cache → `hosts` file → recursive resolver → root → TLD (`.com`, `.bd`) → authoritative server.
   - **TTL** (Time To Live) says how long a DNS answer may stay in cache. After changing a record, the delay until everyone sees it is called *propagation*.
   - Attacks: **DNS spoofing / cache poisoning** sends users to a fake IP. Defence: **DNSSEC** (signed DNS records).
   - Hosts file path: Windows `C:\Windows\System32\drivers\etc\hosts`, Linux `/etc/hosts`.

   </blockquote>
   </details>

96. **Which protocol is primarily used to securely transfer files over the internet?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 (ET: DU)]*  
   A) FTP  
   B) HTTP  
   C) SFTP  
   D) SMTP

   answer: C — SFTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) SFTP.** SFTP (SSH File Transfer Protocol) moves files over an **encrypted SSH connection**, so passwords and file data cannot be read by anyone on the path.

   **What is SFTP?**

   SFTP is a file transfer protocol that runs inside **SSH (Secure Shell)**. SSH first builds an encrypted tunnel and checks the server's identity (host key). Then SFTP uploads, downloads, renames and deletes files through that tunnel.

   - Uses **one port: TCP 22** (the SSH port).
   - Encrypts **both** the login (username/password or SSH key) and the file data.
   - Works well through firewalls, because there is no separate data port.
   - SFTP is **not** "FTP plus security". It is a different protocol, part of SSH.

   **Why the other options are wrong**

   - **A) FTP** - File Transfer Protocol moves files, but sends the username, password and data as **plain text**. Anyone sniffing the network can read them. It uses port 21 (control) and port 20 or a random high port (data).
   - **B) HTTP** - carries web pages between browser and server (port 80), in plain text. It is not the protocol made for secure file transfer.
   - **D) SMTP** - sends email (port 25/587). It does not transfer files between computers.

   **FTP vs FTPS vs SFTP**

   | Protocol | Security | Port |
   |---|---|---|
   | FTP | None (plain text) | 21 (+20 / high data ports) |
   | FTPS | FTP + SSL/TLS | 21 (explicit) or 990 (implicit) |
   | SFTP | Runs over SSH, encrypted | 22 |
   | SCP | Copy over SSH, encrypted | 22 |
   | TFTP | No login, no security, UDP | 69 |

   **Remember for the exam**

   - "Secure file transfer" in an MCQ = **SFTP** (or FTPS / SCP if SFTP is not an option).
   - SSH = port 22; Telnet (insecure remote login) = port 23.
   - HTTPS (port 443) secures web pages; SFTP secures file transfer.
   - Banks use SFTP to exchange files such as payment batches and reports, because the data stays encrypted.

   </blockquote>
   </details>

## Networking Fundamentals & Terminology (82)

### Core Networking Concepts & Protocols (70)

1. **Which command is commonly used to test network connectivity between two hosts?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) format  
   B) ping  
   C) chkdsk  
   D) netstat

   answer: B — ping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) ping.** `ping` sends small test messages to another host and waits for replies, so it shows whether the two hosts can reach each other.

   `ping` uses **ICMP** (Internet Control Message Protocol). It sends an *Echo Request* to the target. If the target is reachable, it answers with an *Echo Reply*. The output shows the round-trip time (how long the reply took) and how many packets were lost. "Request timed out" or 100% loss means the host could not be reached.

   Example:

   ```text
   ping 8.8.8.8
   ```

   **Why the other options are wrong**
   - **A) format** – prepares (erases) a disk drive.
   - **C) chkdsk** – checks a disk for file-system errors.
   - **D) netstat** – lists network connections and open ports; it does not test reachability.

   **Remember for the exam**

   | Command | Use |
   |---|---|
   | `ping` | test reachability (ICMP Echo) |
   | `tracert` / `traceroute` | show every router (hop) on the path |
   | `ipconfig` / `ifconfig` | show IP settings (Windows / Linux) |
   | `nslookup` | query DNS for a name's IP |
   | `netstat` | show connections and listening ports |
   | `arp -a` | show the IP-to-MAC table |
   | `pathping` | ping + tracert combined (Windows) |

   - `ping 127.0.0.1` tests your own TCP/IP stack (loopback).

   </blockquote>
   </details>

2. **Which Windows command displays the current IP configuration?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) net user  
   B) ipconfig  
   C) diskpart  
   D) ping

   answer: B — ipconfig  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) ipconfig.** `ipconfig` shows the IP configuration of every network adapter in Windows: IP address, subnet mask and default gateway.

   The **default gateway** is the router your PC sends traffic to when the destination is outside the local network. `ipconfig` is the first command to run when a PC "has no internet", because it quickly shows whether the PC even has a valid address. An address starting with **169.254** (APIPA) means the PC asked DHCP for an address and got no answer.

   Useful switches:

   ```text
   ipconfig /all        full details: MAC address, DHCP server, DNS servers, lease time
   ipconfig /release    give back the DHCP address
   ipconfig /renew      ask DHCP for a new address
   ipconfig /flushdns   clear the DNS cache
   ```

   **Why the other options are wrong**
   - **A) net user** – manages user accounts.
   - **C) diskpart** – manages disks and partitions.
   - **D) ping** – tests whether another host is reachable; it does not show your own settings.

   **Remember for the exam**
   - Windows: `ipconfig`; Linux/macOS: `ifconfig` (older) or `ip addr` (newer).
   - `ipconfig /all` is the one that shows the **MAC (physical) address**.
   - `getmac` also shows MAC addresses in Windows.
   - `169.254.x.x` = APIPA = DHCP failed.

   </blockquote>
   </details>

3. **Which Windows command displays active network connections and listening ports?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) dir  
   B) copy  
   C) netstat  
   D) cls

   answer: C — netstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) netstat.** `netstat` (network statistics) lists the active TCP connections on the computer and the ports that are *listening*, i.e. waiting for incoming connections.

   For each connection it shows the **local address and port**, the **foreign (remote) address and port**, and the **state**, such as `ESTABLISHED` (connected), `LISTENING` (waiting) or `TIME_WAIT` (closing). Admins use it to see which services are open and to spot unknown connections.

   ```text
   netstat -a     all connections and listening ports
   netstat -n     show numbers instead of names
   netstat -o     add the process ID (PID) that owns each connection
   netstat -r     show the routing table
   ```

   **Why the other options are wrong**
   - **A) dir** – lists files and folders.
   - **B) copy** – copies files.
   - **D) cls** – clears the screen.

   **Remember for the exam**
   - `netstat -ano` is the common combination to match a port with its program (PID).
   - `netstat -r` gives the same output as `route print`.
   - On new Linux systems `ss` replaces `netstat`.
   - Well-known listening ports you may see: 80 (HTTP), 443 (HTTPS), 22 (SSH), 3389 (RDP), 445 (SMB).

   </blockquote>
   </details>

4. **Which protocol resolves an IPv4 address to a MAC address on a local network?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) ARP  
   C) DHCP  
   D) Default gateway

   answer: B — ARP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) ARP.** ARP (Address Resolution Protocol) finds the MAC address that belongs to a known IPv4 address on the same local network.

   Inside a LAN, frames are delivered by **MAC address** (the 48-bit hardware address of a network card), not by IP address. So before a host can send to `192.168.1.20`, it must learn that host's MAC address. ARP works like this:

   - **Step 1:** The sender checks its **ARP cache** (a table of known IP-to-MAC pairs).
   - **Step 2:** If the entry is missing, it **broadcasts** an ARP Request to `FF:FF:FF:FF:FF:FF`: "Who has 192.168.1.20?"
   - **Step 3:** Only the owner of that IP sends a **unicast** ARP Reply with its MAC address.
   - **Step 4:** The sender saves the pair in its ARP cache for later use.

   **Why the other options are wrong**
   - **A) DNS** – turns a domain name into an IP address, not an IP into a MAC.
   - **C) DHCP** – gives IP address, mask, gateway and DNS to a host automatically.
   - **D) Default gateway** – the router used to reach other networks; it is an address, not a resolving protocol.

   **Remember for the exam**
   - **ARP**: IP → MAC. **RARP**: MAC → IP (old, replaced by BOOTP/DHCP).
   - ARP request = **broadcast**; ARP reply = **unicast**.
   - IPv6 has no ARP; it uses **NDP** (Neighbor Discovery Protocol).
   - `arp -a` shows the ARP cache.
   - Faking ARP replies is **ARP spoofing/poisoning**.

   </blockquote>
   </details>

5. **Which protocol is used by the ping utility to test network reachability?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) HTTP  
   C) ICMP  
   D) SMTP

   answer: C — ICMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) ICMP.** `ping` works with ICMP (Internet Control Message Protocol): it sends an **Echo Request** and waits for an **Echo Reply**.

   ICMP is a helper protocol of the network layer. It does not carry user data. Instead, devices use it to report errors and to run tests. `ping` sends an ICMP Echo Request (**Type 8**) to the target. A reachable host answers with an Echo Reply (**Type 0**). From the time between the two, `ping` shows the round-trip time. ICMP messages travel inside IP packets and do not use any port number, because ICMP is not a transport protocol like TCP or UDP.

   **Why the other options are wrong**
   - **A) FTP** – transfers files (TCP ports 20/21).
   - **B) HTTP** – carries web pages (TCP port 80).
   - **D) SMTP** – sends email (TCP port 25).

   **Remember for the exam**

   | ICMP Type | Meaning |
   |---|---|
   | 0 | Echo Reply |
   | 3 | Destination Unreachable |
   | 5 | Redirect |
   | 8 | Echo Request |
   | 11 | Time Exceeded (TTL reached 0) |

   - `traceroute`/`tracert` also uses ICMP: it relies on **Time Exceeded** messages from each router.
   - A flood of pings used as an attack is a **ping flood**; an oversized ping was the old **Ping of Death**.
   - ICMP for IPv6 is **ICMPv6**, which also does neighbor discovery.

   </blockquote>
   </details>

6. **An enterprise network experiences high jitter and packet drops on VoIP calls over a WAN link. Which Quality of Service (QoS) mechanism should be deployed so prioritize voice traffic into a strict priority queue?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 783]*  
   (a) Weighted Random Early Detection (WRED)  
   (b) Low Latency Queuing (LLQ)  
   (c) Class-Based Weighted Fair Queuing (CBWFQ) without priority  
   (d) Traffic Shaping with Leaky Bucket

   answer: b — Low Latency Queuing (LLQ)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Low Latency Queuing (LLQ).** LLQ adds a **strict priority queue** to class-based queuing, so voice packets are always sent first and suffer little delay and jitter.

   **QoS** (Quality of Service) is a set of tools that decide which traffic goes first when a link is busy. Voice (VoIP) needs low **delay**, low **jitter** (uneven gaps between packets) and almost no **packet loss**. A *strict priority queue* is a queue that the router always empties before it serves any other queue.

   **CBWFQ** (Class-Based Weighted Fair Queuing) splits traffic into classes and gives each class a share of bandwidth, but it treats all classes fairly by weight, so voice can still wait behind data. **LLQ = CBWFQ + one strict priority queue.** Voice is placed in that priority queue, and it is also *policed* (limited) to a set bandwidth so it cannot starve the other classes.

   **Why the other options are wrong**
   - **(a) WRED** – drops some packets early, at random, to avoid a full queue. It is congestion *avoidance*, not priority.
   - **(c) CBWFQ without priority** – guarantees bandwidth shares but has no strict priority queue, so jitter remains.
   - **(d) Traffic shaping with leaky bucket** – smooths the sending rate by delaying bursts; it does not put voice ahead of other traffic.

   **Remember for the exam**

   | Tool | Type | Key point |
   |---|---|---|
   | FIFO | queuing | first in, first out, no priority |
   | PQ | queuing | strict priority; low queues can starve |
   | WFQ / CBWFQ | queuing | fair share by weight / by class |
   | LLQ | queuing | CBWFQ + strict priority queue → best for voice |
   | WRED | congestion avoidance | random early drops before the queue is full |
   | Shaping / Policing | rate control | shaping buffers excess; policing drops it |

   - Voice is usually marked **DSCP EF (46)**.

   </blockquote>
   </details>

7. **The client in socket programming must know which information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792], [NPU PreliAna 493]*  
   (a) IP address of Server  
   (b) Port number  
   (c) Both IP address of Server & Port number  
   (d) Only its own IP address

   answer: c — Both IP address of Server & Port number  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both IP address of Server & Port number.** To open a connection, the client must say *which machine* (server IP address) and *which program on that machine* (server port number) it wants to talk to.

   A **socket** is one end of a two-way network connection. It is identified by an **IP address + port number** pair. The IP address finds the server computer on the network. The port number finds the exact service running on it, for example a web server on port 80. The server simply creates a socket, *binds* it to its port and waits (`listen`, `accept`). The client is the side that starts the conversation, so it must already know both values:

   ```java
   Socket s = new Socket("192.168.1.10", 5000);
   ```

   The client's own IP and port are filled in automatically by the operating system, so the client does not need to know them in advance.

   **Why the other options are wrong**
   - **(a) IP address of Server** – alone it reaches the machine, but not the right program.
   - **(b) Port number** – alone it does not say which machine to contact.
   - **(d) Only its own IP address** – the OS supplies this; it does not help to find the server.

   **Remember for the exam**
   - Socket = IP address + port. A TCP connection is identified by 4 values: source IP, source port, destination IP, destination port.
   - Server calls: `socket → bind → listen → accept`. Client calls: `socket → connect`.
   - **Stream socket** = TCP (reliable). **Datagram socket** = UDP (no connection).
   - In Java: `ServerSocket` on the server, `Socket` on the client.
   - The client's temporary port is called an **ephemeral port**.

   </blockquote>
   </details>

8. **During a packet analysis using Wireshark, a sequence shows an ICMP packet with Type 3, Code 3. What does this message represent?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 782]*  
   (a) Echo Request  
   (b) Echo Reply  
   (c) Time Exceeded: TIL expired in transit  
   (d) Destination Unreachable: Port Unreachable

   answer: d — Destination Unreachable: Port Unreachable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Destination Unreachable: Port Unreachable.** In ICMP, **Type 3** means *Destination Unreachable*, and **Code 3** inside it means the *port* was unreachable.

   **ICMP** (Internet Control Message Protocol) carries error and test messages for IP. Every ICMP message has a **Type** (the main category) and a **Code** (the exact reason). **Wireshark** is a free tool that captures packets so you can read these fields.

   "Port Unreachable" is sent by the destination host itself. The packet reached the right computer, but no program was listening on the target port. This usually happens with UDP: for example, a DNS query sent to a host that is not running a DNS server.

   **Why the other options are wrong**
   - **(a) Echo Request** – Type 8, Code 0 (sent by `ping`).
   - **(b) Echo Reply** – Type 0, Code 0 (the answer to `ping`).
   - **(c) Time Exceeded: TTL expired in transit** – Type 11, Code 0 (a router dropped the packet because its TTL reached 0).

   **Remember for the exam**

   | Type 3 Code | Meaning | Usually sent by |
   |---|---|---|
   | 0 | Network unreachable | router |
   | 1 | Host unreachable | router |
   | 2 | Protocol unreachable | destination host |
   | 3 | Port unreachable | destination host |
   | 4 | Fragmentation needed but DF set | router |
   | 5 | Source route failed | router |

   - Other common types: 0 Echo Reply, 5 Redirect, 8 Echo Request, 11 Time Exceeded.
   - `traceroute` on Linux uses UDP probes and stops when it gets **Port Unreachable** from the final host.

   </blockquote>
   </details>

9. **Which of the following is the appropriate concept of a thin client?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 879]*  
   (a) A workstation that stores all programs locally.  
   (b) A terminal that performs most processing locally.  
   (c) A computer that relies on a server to execute applications and store data.  
   (d) A computer equipped with high-end graphics and storage for standalone use.

   answer: c — A computer that relies on a server to execute applications and store data.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A computer that relies on a server to execute applications and store data.** A thin client is a light, low-power computer that lets a central server do the real work.

   A **thin client** has a small processor, little memory and often no hard disk. The applications run on a **server**, and the user's files are stored there too. The thin client only shows the screen, and sends keyboard and mouse input to the server over the network. Because everything is kept in one place, thin clients are cheap, easy to manage and more secure: if one breaks, you replace it and nothing is lost. Their weakness is that they depend fully on the server and the network.

   The opposite is a **thick client** (also called a *fat* or *rich* client): a normal PC that installs software, processes data and stores files locally, and can keep working offline.

   **Why the other options are wrong**
   - **(a) Stores all programs locally** – that describes a thick client.
   - **(b) Performs most processing locally** – again a thick client.
   - **(d) High-end graphics and storage for standalone use** – a powerful standalone workstation, the opposite of thin.

   **Remember for the exam**

   | Point | Thin client | Thick (fat) client |
   |---|---|---|
   | Processing | on the server | on the local PC |
   | Storage | on the server | local disk |
   | Works offline? | no / very little | yes |
   | Cost & power use | low | higher |
   | Management & security | central, easier | per machine, harder |

   - Thin clients are common with **VDI** (Virtual Desktop Infrastructure), terminal services and Citrix.
   - A **zero client** is even simpler: no local OS at all.

   </blockquote>
   </details>

10. **Which device is most dependent on network connectivity to function properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 881]*  
   (a) A standalone desktop with installed software  
   (b) A thin client accessing virtual desktops  
   (c) A gaming console with offline mode  
   (d) A digital camera with internal memory

   answer: b — A thin client accessing virtual desktops  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A thin client accessing virtual desktops.** A thin client runs almost nothing by itself; its desktop, programs and files live on a remote server, so without the network it is nearly useless.

   A **virtual desktop** is a full Windows or Linux desktop that runs inside a virtual machine in a data centre. This setup is called **VDI** (Virtual Desktop Infrastructure). The thin client only receives the screen image and sends the user's keystrokes and mouse clicks over the network. If the network link drops, the user loses the desktop immediately, because neither the processing nor the data is on the device.

   **Why the other options are wrong**
   - **(a) Standalone desktop with installed software** – programs and files are local; it works fine offline.
   - **(c) Gaming console with offline mode** – "offline mode" means it is designed to work without a network.
   - **(d) Digital camera with internal memory** – it stores photos in its own memory; no network needed.

   **Remember for the exam**
   - Thin client → needs server + network for everything; thick client → can work offline.
   - Benefits of thin clients: low cost, low power, central backup, easy updates, better security.
   - Drawbacks: single point of failure at the server, performance depends on network speed.
   - Similar network-dependent models: **cloud computing**, web apps, **dumb terminals** (old mainframe terminals).

   </blockquote>
   </details>

11. **Short Questions: 5\*2=10** *[BCC Assistant Programmer/Technical Writer/Assistant Network Engineer 18.10.2025 BTBX 240]*  
   a) Which are the transmission protocols?  
   b) What is SSL?  
   c) What is DHCP?  
   d) In which layer does routing occur? e) [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answers:** (a) **TCP and UDP**; (b) **SSL = Secure Sockets Layer**, a protocol that encrypts data between client and server; (c) **DHCP = Dynamic Host Configuration Protocol**, which gives IP settings automatically; (d) routing happens at the **Network layer (Layer 3)**. Part (e) is missing from the source paper.

   **a) Transmission (transport) protocols.** The transport layer moves data from one program to another program on a different host. Its two main protocols are:
   - **TCP** (Transmission Control Protocol) – connection-oriented and reliable. It sets up a connection with a 3-way handshake, numbers every byte, re-sends lost data and controls flow. Used by HTTP, FTP, SMTP.
   - **UDP** (User Datagram Protocol) – connectionless and fast. No handshake, no re-sending. Used by DNS, DHCP, VoIP, video streaming.

   **b) SSL.** Secure Sockets Layer sits between the application and TCP. It uses certificates to prove the server's identity and then encrypts the traffic so no one can read or change it on the way. SSL is now replaced by **TLS** (Transport Layer Security), but the name "SSL" is still used. HTTPS = HTTP over SSL/TLS, port 443.

   **c) DHCP.** A DHCP server automatically gives each host an IP address, subnet mask, default gateway and DNS server, using four messages: Discover, Offer, Request, Acknowledge (DORA). It runs over UDP ports 67/68.

   **d) Routing.** Routing means choosing the path a packet takes between networks using IP addresses. Routers do it at the **Network layer** of OSI (the **Internet layer** of TCP/IP).

   ![OSI model layers mapped to the TCP/IP model with the protocols of each layer](images/computer-networks-osi-vs-tcp-ip-model.webp)
   *Figure: OSI vs TCP/IP layers and their protocols; TCP/UDP sit at transport, IP and routing at the network layer. Source: GeeksforGeeks.*

   **Remember for the exam**
   - Hub/repeater → Layer 1; switch/bridge → Layer 2; router → Layer 3.
   - Routing protocols: RIP (distance vector), OSPF (link state), BGP (between ISPs).

   </blockquote>
   </details>

12. **What is the primary function of a Repeater in a computer network?** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 217]*  
   (a) To filter network traffic and manage bandwidth  
   (b) To route data packets between different networks based on IP addresses  
   (c) To regenerate and amplify signals to extend the physical length of the network  
   (d) To connect networks with different architectures or protocols

   answer: c — To regenerate and amplify signals to extend the physical length of the network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) To regenerate and amplify signals to extend the physical length of the network.** A repeater takes a weak signal, rebuilds it and sends it on, so the cable can run farther than its normal limit.

   Every signal gets weaker as it travels along a cable. This loss is called **attenuation**. For example, a UTP Ethernet segment is limited to about 100 m. A **repeater** placed in the middle receives the weak signal, recreates the original clean bit pattern and transmits it again at full strength. This is better than a plain amplifier, which also boosts the noise. A repeater works at the **Physical layer (Layer 1)**: it only deals with bits, so it does not read addresses or filter anything.

   ![A repeater between two computers: weak signal comes in, a full-strength signal goes out](images/computer-networks-repeater-signal-regeneration.jpg)
   *Figure: A repeater restores a weak signal so it can travel farther. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) Filter traffic and manage bandwidth** – done by bridges, switches or firewalls, which read addresses.
   - **(b) Route packets by IP address** – that is a router (Layer 3).
   - **(d) Connect networks with different architectures/protocols** – that is a gateway.

   **Remember for the exam**

   | Device | OSI layer | Uses |
   |---|---|---|
   | Repeater | 1 Physical | regenerates signal |
   | Hub | 1 Physical | multiport repeater, sends to all ports |
   | Bridge | 2 Data link | filters by MAC, 2 ports |
   | Switch | 2 Data link | multiport bridge, MAC table |
   | Router | 3 Network | forwards by IP address |
   | Gateway | up to 7 | translates between different protocols |

   - A repeater does **not** break collision domains; a switch does.

   </blockquote>
   </details>

13. **(b) Which transmission medium is usually used in a LAN? What is its maximum length and bit rate? Write the name of data at different layers of the TCP/IP model.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 236]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** A LAN usually uses **twisted-pair copper cable (UTP, Cat5e/Cat6)**. One cable segment can be at most **100 m** long, and Cat5e carries up to **1 Gbps** (1000BASE-T). Data names in TCP/IP: **message/data** (application), **segment** or **datagram** (transport), **packet** (internet), **frame** (network access), and **bits** on the wire.

   **Transmission medium.** **UTP** (Unshielded Twisted Pair) has four pairs of copper wires twisted together. The twisting cancels electrical noise. It is cheap, flexible and uses RJ-45 connectors, so almost every office LAN uses it. The Ethernet standard limits one run, from switch to device, to **100 metres**; beyond that the signal becomes too weak.

   | Cable | Typical speed | Max length |
   |---|---|---|
   | Cat5 | 100 Mbps | 100 m |
   | Cat5e | 1 Gbps | 100 m |
   | Cat6 | 1 Gbps (10 Gbps up to about 55 m) | 100 m |
   | Cat6a | 10 Gbps | 100 m |

   Fiber optic cable is used for the LAN backbone when longer distance or higher speed is needed.

   **Data names in each layer.** As data goes down the stack, each layer adds its own header. This is called **encapsulation**, and the unit at each layer is its *PDU* (Protocol Data Unit).

   ![Encapsulation: application data gets a UDP header, then an IP header, then a frame header and footer at the link layer](images/computer-networks-data-encapsulation-udp-ip-frame.png)
   *Figure: Data encapsulation down the TCP/IP stack. Source: Wikimedia Commons.*

   | TCP/IP layer | Name of data |
   |---|---|
   | Application | data / message |
   | Transport | segment (TCP), datagram (UDP) |
   | Internet | packet (IP datagram) |
   | Network access | frame, then bits on the medium |

   **Remember for the exam**
   - Coaxial: 10BASE2 = 185 m, 10BASE5 = 500 m.
   - Multimode fiber reaches hundreds of metres; single-mode fiber reaches many kilometres.

   </blockquote>
   </details>

14. **Which of these is the default port number when using HTTPS?[ HTTPS ব্যবহারের সময় ডিফল্ট পোর্ট নম্বর কোনটি? ]** *[Combined Bank Senior Officer (IT) 04.10.2024 BTBX 502 (ET: ANZA)]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 443.** HTTPS uses TCP port **443** by default, while plain HTTP uses port **80**.

   **HTTPS** (HTTP Secure) is ordinary HTTP sent inside an encrypted **TLS** connection (TLS is the modern version of SSL). TLS proves the website's identity with a digital certificate and then encrypts all data, so passwords and card numbers cannot be read on the way. Because it is a different service, it listens on its own well-known port. When you type `https://example.com`, the browser connects to port 443 unless another port is written in the URL.

   **Why the other options are wrong**
   - **(b) 80** – default port of plain, unencrypted HTTP.
   - **(c) 20** – FTP data channel.
   - **(d) 40** – not a standard port for any common service.

   **Remember for the exam**

   | Port | Service |
   |---|---|
   | 20 / 21 | FTP data / control |
   | 22 | SSH, SFTP |
   | 23 | Telnet |
   | 25 | SMTP |
   | 53 | DNS |
   | 67 / 68 | DHCP server / client |
   | 80 | HTTP |
   | 110 | POP3 |
   | 143 | IMAP |
   | 443 | HTTPS |
   | 3389 | RDP |

   - Well-known ports: 0–1023; registered: 1024–49151; dynamic/ephemeral: 49152–65535.

   </blockquote>
   </details>

15. **In a network, the response and transit time is used to assess-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 13 (ET: BIBM)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 2024 NPU PreliAna 482], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 897], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 502 (ET: ANZA)]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Performance.** Transit time and response time tell us how fast the network moves data, which is what network *performance* means.

   A network is judged by three main criteria: **performance**, **reliability** and **security**.
   - **Transit time** is the time a message takes to travel from one device to another.
   - **Response time** is the time between sending a request and getting the answer back.

   If these times are short, the network performs well. Performance also depends on the number of users, the type of medium, the hardware and the software. It is often measured by two more numbers: **throughput** (how much data actually gets through per second; higher is better) and **delay** (latency; lower is better).

   **Why the other options are wrong**
   - **(a) Reliability** – measured by how often the network fails, how long it takes to recover, and how well it survives disasters.
   - **(b) Longevity** – how long equipment lasts; it is not one of the standard network criteria.
   - **(d) Security** – about protecting data from unauthorised access, damage and viruses, and having recovery policies.

   **Remember for the exam**

   | Criterion | Measured by |
   |---|---|
   | Performance | transit time, response time, throughput, delay |
   | Reliability | frequency of failure, recovery time, robustness in catastrophe |
   | Security | protection from unauthorised access, viruses, data loss |

   - **Bandwidth** = the maximum possible rate; **throughput** = the rate actually achieved.
   - Latency = propagation time + transmission time + queuing time + processing delay.

   </blockquote>
   </details>

16. **Given, IP address: 102.168.1.50 and Subnet Mask: 255.255.255.240** *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 397 (ET: JOCL)]*  
   i. Find the range of valid host address?  
   ii. Find Network Address?  
   iii. Find Broadcast address?

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** Network address **102.168.1.48**; valid host range **102.168.1.49 – 102.168.1.62**; broadcast address **102.168.1.63**.

   **Idea.** A *subnet mask* marks which bits of an IP address are the network part (1s) and which are the host part (0s). The **network address** has all host bits 0, the **broadcast address** has all host bits 1, and every address in between is a usable host.

   **Step 1: Read the mask.** 255.255.255.240 → last octet 240 = `11110000`. That is 4 network bits in the last octet, so the prefix is /24 + 4 = **/28**, and 4 bits are left for hosts.

   **Step 2: Block size.** 256 − 240 = **16**. Subnets in the last octet start at 0, 16, 32, **48**, 64, ...

   **Step 3: Find the block that holds .50.** 50 lies between 48 and 63, so the block is 48–63.

   **Step 4: Read the answers.**

   | Item | Value |
   |---|---|
   | Network address | 102.168.1.48 |
   | First valid host | 102.168.1.49 |
   | Last valid host | 102.168.1.62 |
   | Broadcast address | 102.168.1.63 |
   | Usable hosts | 2⁴ − 2 = 14 |

   Check with binary: 50 = `00110010`; AND with `11110000` gives `00110000` = 48.

   **Remember for the exam**

   | Mask (last octet) | Prefix | Block size | Usable hosts |
   |---|---|---|---|
   | 128 | /25 | 128 | 126 |
   | 192 | /26 | 64 | 62 |
   | 224 | /27 | 32 | 30 |
   | 240 | /28 | 16 | 14 |
   | 248 | /29 | 8 | 6 |
   | 252 | /30 | 4 | 2 |

   - Usable hosts = 2ʰ − 2 (h = host bits); the two removed are the network and broadcast addresses.

   </blockquote>
   </details>

17. **Set of rules is called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)]*  
   a) domain  
   b) resource locator  
   c) hypertext  
   d) protocol

   answer: d — protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) protocol.** A protocol is a set of rules that devices agree on so they can communicate: how data is formatted, when it is sent, and how errors are handled.

   Two computers can talk only if they "speak the same language". A protocol defines that language. It has three key elements:
   - **Syntax** – the structure or format of the data (which bits mean what).
   - **Semantics** – the meaning of each part and what action to take.
   - **Timing** – when data should be sent and how fast.

   Examples: TCP, IP, HTTP, FTP, SMTP. A collection of protocols working together, such as TCP/IP, is called a **protocol suite** or **protocol stack**.

   **Why the other options are wrong**
   - **a) domain** – a name in the DNS system, such as `example.com`.
   - **b) resource locator** – part of the term URL (Uniform Resource Locator), the address of a web resource.
   - **c) hypertext** – text with links to other documents, the basis of HTML/HTTP.

   **Remember for the exam**
   - Protocol elements: **syntax, semantics, timing**.
   - **Standard** = a protocol agreed by a body (IEEE, IETF, ISO, ITU). De facto = by practice; de jure = by law/official body.
   - Internet standards are published as **RFCs** (Request for Comments) by the IETF.
   - Five components of data communication: message, sender, receiver, medium, protocol.

   </blockquote>
   </details>

18. **a) Write full form: DHCP and ARP** *[Financial Reporting Council Bangladesh Junior IT Manager 10.05.2024 CMPCT 402 (ET: FRCB)]*  
   b) Answer the following question give IP  
   192. 168.10.100/26  
   (i) Find Network address.  
   (ii) Maximum Number of Host.  
   (iii) Broadcast address of the IP address  
   9. 1.5.31 and default subnet mask  
   250. 0.0.0

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** (a) **DHCP** = Dynamic Host Configuration Protocol; **ARP** = Address Resolution Protocol. (b) For **192.168.10.100/26**: network address **192.168.10.64**, maximum hosts **62**, broadcast **192.168.10.127**. For **9.1.5.31** with the Class A default mask 255.0.0.0: network **9.0.0.0**, broadcast **9.255.255.255**.

   **a) Full forms.** DHCP automatically gives a host its IP address, mask, gateway and DNS server. ARP finds the MAC (hardware) address that belongs to an IP address on the local network.

   **b) 192.168.10.100/26**

   **Step 1:** /26 means 26 network bits, so 32 − 26 = **6 host bits**. Mask = 255.255.255.**192** (`11000000`).

   **Step 2:** Block size = 256 − 192 = **64**. Subnets start at .0, .64, .128, .192.

   **Step 3:** 100 lies between 64 and 127, so the subnet is .64 – .127.

   | Item | Value |
   |---|---|
   | Network address | 192.168.10.64 |
   | Maximum hosts | 2⁶ − 2 = 62 |
   | Host range | 192.168.10.65 – 192.168.10.126 |
   | Broadcast address | 192.168.10.127 |

   **9.1.5.31 with default mask.** The first octet is 9, which is in 1–126, so it is a **Class A** address. Its default mask is **255.0.0.0** (/8). The printed "250.0.0.0" is a misprint: a mask's 1-bits must be continuous, and 250 = `11111010` is not. With /8, only the first octet is the network part:
   - Network address = **9.0.0.0**
   - Broadcast address = **9.255.255.255**
   - Usable hosts = 2²⁴ − 2 = 16,777,214

   **Remember for the exam**

   | Class | First octet | Default mask |
   |---|---|---|
   | A | 1–126 | 255.0.0.0 (/8) |
   | B | 128–191 | 255.255.0.0 (/16) |
   | C | 192–223 | 255.255.255.0 (/24) |

   - 127.x.x.x is reserved for loopback, so Class A stops at 126.

   </blockquote>
   </details>

19. **From the given table of IP addresses, identify which address is a Loopback address. Explain the reason behind your answer and mention the standard range of loopback addresses.** *[BGDCL (Bakhrabad Gas) Assistant Engineer 15.03.2024 BTBX 382 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** The loopback address is **127.0.0.1**. Any address that starts with **127** is a loopback address; the whole reserved range is **127.0.0.0 – 127.255.255.255 (127.0.0.0/8)**. (The table from the question is not in the source, so pick the entry whose first octet is 127.)

   **Reason.** A **loopback address** is a special address a computer uses to talk to *itself*. A packet sent to it never leaves the machine: the TCP/IP software turns it around inside the host and delivers it back as if it had arrived from the network. It never reaches the network card and is never routed. The name **localhost** maps to this address.

   Because of this, loopback is used to:
   - test that the computer's own TCP/IP stack works (`ping 127.0.0.1`),
   - run and test a server program (for example a web server on `http://localhost`) without a network.

   The whole 127.0.0.0/8 block is reserved for loopback by the Internet standards, which is why Class A usable networks stop at 126.

   **How to spot it in a list:** check the first octet. If it is 127, it is loopback. Addresses like 10.x.x.x, 172.16–31.x.x and 192.168.x.x are *private* addresses, not loopback.

   **Remember for the exam**

   | Address / range | Meaning |
   |---|---|
   | 127.0.0.0/8 (127.0.0.1) | IPv4 loopback |
   | ::1 | IPv6 loopback |
   | 0.0.0.0 | "this host / any address" |
   | 255.255.255.255 | limited broadcast |
   | 169.254.0.0/16 | APIPA (DHCP failed) |
   | 10/8, 172.16/12, 192.168/16 | private addresses |

   </blockquote>
   </details>

20. **You are given the IP address 192.168.10.100/26. Answer the following question.** *[NSDA Assistant Programmer 10.03.2024 BTBX 378 (ET: NSDA)]*  
   a) What is the subnet address?  
   b) What is the first valid host address?  
   c) What is the last valid host address?  
   d) What is the broadcast address?  
   e) What is the subnet mask?

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer:** (a) subnet address **192.168.10.64**; (b) first valid host **192.168.10.65**; (c) last valid host **192.168.10.126**; (d) broadcast **192.168.10.127**; (e) subnet mask **255.255.255.192**.

   **Idea.** The number after the slash (/26) is the *prefix length*: how many bits, from the left, belong to the network. The remaining bits identify hosts. The **subnet (network) address** has all host bits 0; the **broadcast address** has all host bits 1; usable hosts lie in between.

   **Step 1: Host bits.** 32 − 26 = **6** host bits.

   **Step 2: Mask.** 26 ones = `11111111.11111111.11111111.11000000` = **255.255.255.192**.

   **Step 3: Block size.** 2⁶ = 64 (or 256 − 192 = 64). Subnets in the last octet: 0, **64**, 128, 192.

   **Step 4: Locate .100.** 100 is between 64 and 127, so the subnet is 64–127.

   Binary check: 100 = `01100100`; AND with `11000000` = `01000000` = 64.

   | Item | Value |
   |---|---|
   | Subnet address | 192.168.10.64 |
   | First valid host | 192.168.10.65 |
   | Last valid host | 192.168.10.126 |
   | Broadcast address | 192.168.10.127 |
   | Subnet mask | 255.255.255.192 |
   | Usable hosts | 2⁶ − 2 = 62 |

   **Remember for the exam**
   - First host = network + 1; last host = broadcast − 1.
   - Number of subnets from a Class C /24 with /26 = 2² = 4 (2 bits borrowed).
   - Quick block sizes: /25 → 128, /26 → 64, /27 → 32, /28 → 16, /29 → 8, /30 → 4.
   - A /30 (2 usable hosts) is the usual choice for a point-to-point router link.

   </blockquote>
   </details>

21. **Which protocol is used to send emails? [ ইমেইল পাঠানোর জন্য কোন প্রোটোকল ব্যবহৃত হয়? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 349 (ET: ANZA)]*  
   (a) FTP  
   (b) HTTP  
   (c) SMTP  
   (d) SNMP

   answer: c — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) SMTP.** SMTP (Simple Mail Transfer Protocol) is the protocol used to send email and to pass it from one mail server to another.

   When you click "Send", your email program pushes the message to your outgoing mail server with SMTP. That server then uses SMTP again to deliver it to the receiver's mail server. SMTP is a **push** protocol and runs over TCP port **25** (port **587** is used for sending from a mail client). SMTP does not let the receiver read the mail; the receiver pulls it from the mailbox with **POP3** or **IMAP**.

   **Why the other options are wrong**
   - **(a) FTP** – File Transfer Protocol, for uploading and downloading files (ports 20/21).
   - **(b) HTTP** – HyperText Transfer Protocol, for web pages (port 80).
   - **(d) SNMP** – Simple Network Management Protocol, for monitoring routers, switches and servers (UDP 161/162).

   **Remember for the exam**

   | Job | Protocol | Port |
   |---|---|---|
   | Send / relay mail | SMTP | 25 (587 submission, 465 SMTPS) |
   | Download mail | POP3 | 110 (995 secure) |
   | Read mail on server | IMAP | 143 (993 secure) |
   | Attachments, non-ASCII | MIME | – |

   - Easy trick: **S**MTP = **S**end; POP3/IMAP = receive.

   </blockquote>
   </details>

22. **When a host on network A sends a message to a host on network B, which address does the router look at?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   (a) Port  
   (b) IP  
   (c) Physical  
   (d) Subnet mask  
   Page fault occurs when *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) When a requested page is in memory  
   (b) When a requested page is not in memory  
   (c) When a page is corrupted  
   (d) When an exception is thrown

   answer: b — When a requested page is not in memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) When a requested page is not in memory.** A page fault happens when a program tries to use a page of its virtual memory that is not loaded in main memory (RAM) at that moment, so the operating system has to step in and bring it in.

   In *virtual memory*, each program's memory is cut into fixed-size blocks called **pages**, and RAM is cut into blocks of the same size called **frames**. Only the pages a program is actually using are kept in RAM; the rest wait on the disk (the swap area or page file). The **page table** has a *valid/present bit* for each page. When the CPU asks for an address, the **MMU** (Memory Management Unit) checks this bit. If the page is not in RAM, the MMU raises a trap called a **page fault**. The operating system then:
   - checks that the address is legal (if it is not, the program gets a segmentation fault and is stopped);
   - finds a free frame, or picks a victim page with a *page replacement algorithm* (FIFO, LRU, Optimal) and writes it out if it was changed;
   - reads the needed page from disk into the frame and updates the page table;
   - restarts the instruction that caused the fault.

   A page fault is therefore a normal event, not a crash. Loading pages only when they are first needed is called **demand paging**.

   **Why the other options are wrong**
   - **(a) When a requested page is in memory** – that is a *page hit*; the MMU simply translates the address and no fault occurs.
   - **(c) When a page is corrupted** – damaged data causes memory or disk errors, not a page fault.
   - **(d) When an exception is thrown** – a page fault is itself a kind of exception (trap), but it is raised for one specific reason: the page is missing from RAM. A general software exception is not a page fault.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Page hit | Requested page is already in RAM |
   | Page fault (major/hard) | Page is not in RAM and must be read from disk |
   | Minor/soft page fault | Page is in RAM but not yet mapped for this process |
   | Thrashing | So many page faults that the CPU spends most time swapping pages |
   | Belady's anomaly | With FIFO, more frames can give more page faults |

   - Effective access time = (1 − p) × memory access time + p × page fault service time, where p is the page fault rate.
   - Page faults are handled by the **operating system**; they are detected by the **MMU** (hardware).

   </blockquote>
   </details>

   answer: b — IP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) IP.** A router connects different networks, and it decides where to send each packet by reading the **destination IP address** in the packet header.

   A **router** works at the **Network layer (Layer 3)**. When a packet arrives, the router reads its destination IP address and looks it up in its **routing table**, a list of known networks and the next hop (next router or exit interface) for each one. It then forwards the packet toward network B. On every hop, the router builds a new frame with new source and destination **MAC** addresses, but the source and destination **IP** addresses stay the same from end to end.

   **Why the other options are wrong**
   - **(a) Port** – port numbers identify programs and are read by the transport layer at the end hosts (or by firewalls), not used for routing.
   - **(c) Physical** – the MAC address is used only inside one local network; it changes at every router.
   - **(d) Subnet mask** – the router uses masks inside its routing table, but the address it reads from the packet is the IP address.

   **Stray item in this entry.** The second question pasted here asks when a **page fault** occurs. The answer is **(b) when a requested page is not in memory**: the program asked for a page that is not loaded in RAM, so the operating system must bring it in from disk.

   **Remember for the exam**

   | Device | Layer | Address it uses |
   |---|---|---|
   | Hub / repeater | 1 | none |
   | Switch / bridge | 2 | MAC address |
   | Router | 3 | IP address |

   - IP addresses stay the same end to end; MAC addresses change on each hop.
   - The **default gateway** is the router a host uses to reach other networks.

   </blockquote>
   </details>

23. **Mapping of a known IP address to a MAC layer address is done by which of the following protocols?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
   a) Dynamic Host Control Protocol (DHCP)  
   b) Open Shortest Path First (OSPF) Protocol  
   c) Address Resolution Protocol (ARP)  
   d) Network Address Translation (NAT)

   answer: c — Address Resolution Protocol (ARP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Address Resolution Protocol (ARP).** ARP takes an IP address that is already known and finds the matching MAC address on the local network.

   A **MAC address** is the 48-bit hardware address burned into a network card, such as `00:1A:2B:3C:4D:5E`. On a LAN, Ethernet delivers frames by MAC address, so IP alone is not enough. ARP fills the gap:
   - The host first looks in its **ARP cache**.
   - If the entry is not there, it **broadcasts** an ARP Request: "Who has 192.168.1.5? Tell 192.168.1.1."
   - The owner of 192.168.1.5 sends back a **unicast** ARP Reply with its MAC address.
   - The sender stores the pair in the cache and starts sending frames.

   **Why the other options are wrong**
   - **a) DHCP** – gives hosts their IP settings automatically (its real name is Dynamic Host *Configuration* Protocol).
   - **b) OSPF** – a link-state routing protocol that lets routers build routing tables.
   - **d) NAT** – Network Address Translation changes private IP addresses to a public one at the router.

   **Remember for the exam**

   | Protocol | Maps |
   |---|---|
   | ARP | IP → MAC |
   | RARP | MAC → IP (obsolete) |
   | Inverse ARP | DLCI → IP (Frame Relay) |
   | DNS | domain name → IP |
   | NDP | IPv6's replacement for ARP |

   - **Proxy ARP**: a router answers ARP requests for hosts on another network.
   - **Gratuitous ARP**: a host announces its own IP-MAC pair, also used to detect duplicate IPs.

   </blockquote>
   </details>

24. **A workstation has just been installed on an Ethernet LAN, but cannot communicate with the network. What should you check first?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 129 (ET: N/A)]*  
   a) Reinstall the network protocols  
   b) Reinstall the network interface card driver  
   c) Verify the IP configuration on the workstation  
   d) Verify the link status on the computer's network card

   answer: d — Verify the link status on the computer's network card  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Verify the link status on the computer's network card.** Troubleshooting starts at the bottom, at the Physical layer: first make sure the card has a working link to the switch before changing any software.

   Most network cards have a small **link light** (LED) next to the RJ-45 port. If the light is on, the card is getting a signal from the switch over the cable. If it is off, nothing higher up can work, whatever the drivers or IP settings are. A dead link usually means a loose or bad cable, a wrong cable type, a dead switch port or a disabled card. This check takes seconds and needs no changes, so it comes first. This is the **bottom-up** method of troubleshooting based on the OSI model.

   **Why the other options are wrong**
   - **a) Reinstall the network protocols** – a big, slow change; protocols are rarely the problem on a new install.
   - **b) Reinstall the NIC driver** – only worth doing after you know the hardware link is fine.
   - **c) Verify the IP configuration** – a good *second* step (Layer 3), but it is useless if there is no physical link.

   **Remember for the exam**
   - Bottom-up order: cable and link light → NIC/driver → IP settings (`ipconfig`) → `ping 127.0.0.1` → ping own IP → ping default gateway → ping remote host / DNS name.
   - Link light **off** = physical problem; link light **on** but no traffic = check driver, VLAN, IP, DHCP.
   - `169.254.x.x` address = DHCP server not reached.
   - Standard troubleshooting steps: identify the problem → theory of cause → test → plan and fix → verify → document.

   </blockquote>
   </details>

25. **The combination of an IP address and a port number is known as ____.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 NPU PreliAna 943]*  
    a. network number  
    b. socket address  
    c. subnet mask number  
    d. MAC address  

   answer: b — socket address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) socket address.** An IP address plus a port number together form a *socket address*, written like `192.168.1.5:80`.

   An **IP address** finds the right computer (host) on the network. A **port number** is a 16-bit number (0–65535) that finds the right program (process) on that computer. A packet needs both: the IP address takes it to the machine, and the port hands it to the correct application, such as a web server on port 80. That pair is called a socket address. A TCP connection is identified by two socket addresses: one for the client and one for the server.

   **Why the other options are wrong:**
   - **network number** – the network part of an IP address only; it has no port.
   - **subnet mask number** – a 32-bit mask that splits an IP address into network and host parts.
   - **MAC address** – the 48-bit hardware address of a network card, used at the data link layer.

   **Remember for the exam:**

   | Address | Layer | Size | Identifies |
   |---|---|---|---|
   | MAC (physical) address | Data link | 48 bits | the network card |
   | IP (logical) address | Network | 32 bits (IPv4) / 128 bits (IPv6) | the host |
   | Port address | Transport | 16 bits | the process |
   | Socket address | Transport | IP + port | one end of a connection |

   - Well-known ports: 0–1023 (HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53).
   - Registered ports: 1024–49151; dynamic (ephemeral) ports: 49152–65535.

   </blockquote>
   </details>

8.1. **An n x n array v is- defined as follows; v[i, j]=i-j for all i, j, 1<=i <=n, 1<=j <=n. The sum of the elements of the array v is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 CMPCT 86 (ET: N/A)]*  
    a. 0  
    b. n-1  
    c. n^2-3n+2  
    d. n^2(n+1)/2

    answer: a — 0  
    explanation: The sum of v[i,j] = i-j is 0, because every (i-j) cancels with (j-i).

26. **The combination of an IP address and a port number is known as ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Network number  
   b. Socket address  
   c. Subnet mask number  
   d. MAC address

   answer: b — Socket address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) socket address.** An IP address plus a port number together form a *socket address*, written like `192.168.1.5:80`.

   An **IP address** finds the right computer (host) on the network. A **port number** is a 16-bit number (0–65535) that finds the right program (process) on that computer. A packet needs both: the IP address takes it to the machine, and the port hands it to the correct application, such as a web server on port 80. That pair is called a socket address. A TCP connection is identified by two socket addresses: one for the client and one for the server.

   **Why the other options are wrong:**
   - **network number** – the network part of an IP address only; it has no port.
   - **subnet mask number** – a 32-bit mask that splits an IP address into network and host parts.
   - **MAC address** – the 48-bit hardware address of a network card, used at the data link layer.

   **Remember for the exam:**

   | Address | Layer | Size | Identifies |
   |---|---|---|---|
   | MAC (physical) address | Data link | 48 bits | the network card |
   | IP (logical) address | Network | 32 bits (IPv4) / 128 bits (IPv6) | the host |
   | Port address | Transport | 16 bits | the process |
   | Socket address | Transport | IP + port | one end of a connection |

   - Well-known ports: 0–1023 (HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53).
   - Registered ports: 1024–49151; dynamic (ephemeral) ports: 49152–65535.

   </blockquote>
   </details>

27. **The address resolution protocol (ARP) is used for-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Finding the IP address from the DNS  
   b. Finding the IP address of the default gateway  
   c. Finding the IP address that corresponds to a MAC address  
   d. Finding the MAC address that corresponds to an IP address

   answer: d — Finding the MAC address that corresponds to an IP address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Finding the MAC address that corresponds to an IP address.** ARP (Address Resolution Protocol) turns a known IP address into the MAC address needed to send a frame on the local network.

   A computer knows the IP address it wants to reach, but an Ethernet frame can only be delivered to a **MAC address** (the 48-bit hardware address of a network card). So the sender first checks its **ARP cache** (a small table of recent IP-to-MAC pairs). If the pair is not there, it sends an **ARP request** as a *broadcast* to every device on the LAN: "Who has IP 192.168.1.100?" Only the owner of that IP replies, with a *unicast* **ARP reply** carrying its MAC address. The sender stores the answer in its cache and sends the frame.

   ![ARP request and ARP reply packets between Host A and Host B, showing sender and target MAC and IP fields](images/computer-networks-arp-request-reply-packets.webp)
   *Figure: ARP request (target MAC still unknown, all zeros) and ARP reply (carries the missing MAC). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a)** Finding an IP address from a name is the job of **DNS**, not ARP.
   - **(b)** The default gateway's IP is set by hand or given by **DHCP**.
   - **(c)** MAC → IP is the reverse direction; that is **RARP**.

   **Remember for the exam:**

   | Protocol | Converts | Note |
   |---|---|---|
   | ARP | IP → MAC | request is broadcast, reply is unicast |
   | RARP | MAC → IP | old; replaced by BOOTP/DHCP |
   | Inverse ARP | DLCI → IP | used in Frame Relay |
   | Proxy ARP | router answers ARP for a host on another network | |
   | DNS | domain name → IP | |

   - ARP works between the network layer and the data link layer (often called a layer 2.5 protocol).

   </blockquote>
   </details>

28. **ARPANET stands for-** *[Bangladesh Bank Data Entry Operator (IT) 2020 CMPCT 189 (ET: N/A)]*  
   a. Advanced Research Project Automatic Network  
   b. Advanced Research Programmed Auto Network  
   c. Advanced Research Project Agency Network  
   d. Advanced Research Project Authorized Network

   answer: c — Advanced Research Project Agency Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Advanced Research Project Agency Network.** ARPANET means *Advanced Research Projects Agency Network*, the network built by ARPA of the US Department of Defense.

   ARPA (now called DARPA) funded the project from 1966. The first message was sent on 29 October 1969 from UCLA to SRI, and by December 1969 four sites were linked: UCLA, SRI, UC Santa Barbara and the University of Utah. ARPANET was the first wide-area network to use **packet switching**, where data is cut into small packets that travel on their own. On 1 January 1983 it switched from the old NCP protocol to **TCP/IP**, which is why it is called the ancestor of today's internet.

   **Why the other options are wrong:**
   - **(a) Automatic**, **(b) Programmed Auto** and **(d) Authorized** are made-up words. The "A" before "Network" stands for **Agency**.

   **Remember for the exam:**
   - ARPANET started: 1969 (4 nodes). Funded by: US Department of Defense (ARPA/DARPA).
   - TCP/IP adopted on ARPANET: 1 January 1983 (often called the birth of the internet).
   - NSFNET (National Science Foundation Network) linked in from 1986; ARPANET was shut down in 1990.
   - First message: "LO" (the system crashed while typing "LOGIN").
   - Father of the internet: Vint Cerf (with Bob Kahn, designers of TCP/IP).

   </blockquote>
   </details>

29. **কম্পিউটারকে নিম্নলিখিতভাবে Internet এর সাথে সংযুক্ত করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)]*  
   A) Phase-line modem  
   B) DSL  
   C) Cable modem  
   D) All of these

   answer: D — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) All of these.** A computer can reach the internet through a phone-line (dial-up) modem, through DSL, or through a cable modem.

   A **modem** (modulator–demodulator) turns the computer's digital bits into a signal the line can carry, and back again. The three options are three kinds of wired internet access:
   - **Phone-line (dial-up) modem** – uses an ordinary telephone line; very slow, at most 56 kbps, and the phone is busy while online.
   - **DSL (Digital Subscriber Line)** – also uses the telephone copper line, but on higher frequencies, so voice and data work together and speed is much higher.
   - **Cable modem** – uses the coaxial cable of the cable TV network.

   Since all three are real ways to connect, "All of these" is correct. ("Phase-line" in the option is a printing error for "phone-line".)

   **Remember for the exam:**

   | Access type | Medium | Typical point |
   |---|---|---|
   | Dial-up | telephone line | max 56 kbps, line busy while online |
   | ISDN | telephone line (digital) | 64/128 kbps (BRI) |
   | ADSL | telephone line | download faster than upload (asymmetric) |
   | Cable modem | coaxial TV cable | bandwidth shared with neighbours |
   | FTTH | optical fibre | highest speed |
   | Wi-Fi / 4G / 5G | radio | wireless access |

   </blockquote>
   </details>

30. **কোনটি প্রথম Network?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)]*  
   A) CNNET  
   B) NSFNET  
   C) ASPANET  
   D) ARPANET

   answer: D — ARPANET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) ARPANET.** ARPANET, which went live in 1969, is called the first computer network and the starting point of the internet.

   ARPANET (Advanced Research Projects Agency Network) was funded by the US Department of Defense. It first linked four sites (UCLA, SRI, UC Santa Barbara and the University of Utah) in 1969. It was the first wide-area network to use **packet switching**, where data is broken into small packets that travel separately and are joined again at the end.

   **Why the other options are wrong:**
   - **CNNET** – not a known historic network; a distractor.
   - **NSFNET** – the National Science Foundation Network came later (1985–86) and became the internet's backbone after ARPANET.
   - **ASPANET** – a misspelling distractor; the real name is ARPANET.

   **Remember for the exam:**
   - ARPANET: 1969, US DoD, first packet-switched network.
   - TCP/IP replaced NCP on ARPANET on 1 January 1983.
   - NSFNET: 1986 backbone; ARPANET closed in 1990.
   - World Wide Web: invented by Tim Berners-Lee in 1989 at CERN.
   - First message on ARPANET: "LO" (part of "LOGIN").

   </blockquote>
   </details>

31. **ইন্টারনেট নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   (a) CSMA/CD  
   (b) CSMA/CA  
   (c) Polling  
   (d) None

   answer: a — CSMA/CD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) CSMA/CD.** Classic Ethernet, the main wired LAN technology on the internet, uses CSMA/CD to share the medium.

   **CSMA/CD** means *Carrier Sense Multiple Access with Collision Detection*. "Media access" means the rule that decides which station may use the shared cable at a given time.
   - **Carrier sense** – a station listens first and sends only if the cable is idle.
   - **Multiple access** – many stations share the same cable.
   - **Collision detection** – while sending, it keeps listening. If two stations send together, their signals crash (a *collision*). Both stop, send a short *jam signal*, wait a random time (binary exponential backoff) and try again.

   ![Timing diagram of CSMA/CD showing stations A and C transmitting, a collision in the middle, and both detecting it and aborting](images/computer-networks-csma-cd-collision-detection.webp)
   *Figure: CSMA/CD – both senders detect the collision and stop. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) CSMA/CA** – *Collision Avoidance*; used by wireless LANs (Wi-Fi, IEEE 802.11), because a radio cannot listen while it sends.
   - **(c) Polling** – a controlled-access method where a primary station asks each station in turn; not used by Ethernet.
   - **(d) None** – wrong because CSMA/CD is correct.

   **Remember for the exam:**

   | Method | Used in | Key idea |
   |---|---|---|
   | CSMA/CD | Ethernet, IEEE 802.3 | detect collision, jam, back off |
   | CSMA/CA | Wi-Fi, IEEE 802.11 | avoid collision using RTS/CTS and waiting |
   | Token passing | Token Ring (802.5) | only the token holder sends |
   | Polling | primary/secondary links | primary asks each station |
   | ALOHA | early radio networks | send anytime; pure 18.4%, slotted 36.8% efficiency |

   - Modern full-duplex switched Ethernet has no collisions, so CSMA/CD is kept only for compatibility.

   </blockquote>
   </details>

32. **IP address থেকে MAC address আনার protocol কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 466], [BPSC Assistant Programmer 2020 NPU PreliAna 484]*  
   A) RIP  
   B) BGP  
   C) ARP  
   D) TCP

   answer: C — ARP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) ARP.** ARP (Address Resolution Protocol) finds the MAC address that belongs to a known IP address on the local network.

   To send a packet on a LAN, the computer must put the receiver's **MAC address** (the 48-bit hardware address) in the frame. It knows only the IP address, so it broadcasts an **ARP request** – "Who has this IP?" – to all devices. The owner answers with a unicast **ARP reply** holding its MAC address, and the sender saves the pair in its **ARP cache** for later use.

   **Why the other options are wrong:**
   - **RIP** (Routing Information Protocol) – a distance-vector routing protocol that uses hop count (max 15).
   - **BGP** (Border Gateway Protocol) – the path-vector routing protocol between autonomous systems on the internet.
   - **TCP** (Transmission Control Protocol) – a reliable, connection-oriented transport protocol; it does no address mapping.

   **Remember for the exam:**

   | Protocol | Mapping |
   |---|---|
   | ARP | IP → MAC |
   | RARP | MAC → IP |
   | DNS | domain name → IP |
   | DHCP | gives a host its IP address automatically |
   | NAT | private IP ↔ public IP |

   - ARP request: broadcast. ARP reply: unicast.
   - `arp -a` shows the ARP cache on Windows.

   </blockquote>
   </details>

33. **Handshaking procedure takes place in ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) TCP  
   b) UDP  
   c) ARP  
   d) Both A and B

   answer: a — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) TCP.** TCP sets up every connection with a *three-way handshake* before any data is sent.

   **Handshaking** means two sides exchange control messages to agree to talk before real data moves. TCP (Transmission Control Protocol) is **connection-oriented**, so it does this in three steps:
   - **SYN** – the client sends a segment with the SYN flag and its starting sequence number `x`.
   - **SYN-ACK** – the server answers with its own SYN (sequence `y`) and ACK = `x + 1`.
   - **ACK** – the client sends ACK = `y + 1`. Now both sides are in the ESTABLISHED state.

   ![TCP three-way handshake between Host P and Host Q: SYN seq=x, then SYN with seq=y and ACK=x+1, then ACK=y+1](images/computer-networks-tcp-three-way-handshake.webp)
   *Figure: TCP three-way handshake. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) UDP** – connectionless; it just sends datagrams with no setup.
   - **(c) ARP** – a simple request/reply for finding a MAC address; it has no connection.
   - **(d) Both A and B** – wrong because UDP has no handshake.

   **Remember for the exam:**

   | Point | TCP | UDP |
   |---|---|---|
   | Connection | connection-oriented (3-way handshake) | connectionless |
   | Reliability | ACKs, retransmission, ordering | none |
   | Flow/congestion control | yes (sliding window) | no |
   | Header size | 20–60 bytes | 8 bytes |
   | Used by | HTTP, FTP, SMTP, SSH | DNS, DHCP, SNMP, VoIP, streaming |

   - Connection release uses FIN and ACK (normally four segments).
   - A SYN flood attack abuses the handshake by sending many SYNs and never the final ACK.

   </blockquote>
   </details>

34. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses is Bangladesh”- In which case is the above true?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)]*  
   A) Satellite  
   B) Fiber Optic  
   C) Twisted Pair  
   D) Radio Link

   answer: A — Satellite  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Satellite.** With a satellite link, the signal always goes up to the satellite and back down, so the delay is almost the same whether the two places are next door or on different continents.

   A **geostationary satellite** sits about 36,000 km above the equator. Any message sent through it travels about 36,000 km up and 36,000 km down, which takes roughly 250–270 ms one way. The ground distance between the two stations (a few metres or 12,000 km) adds very little to this. So satellite communication is called **distance-insensitive**: time and cost stay about the same for a call to the next house or to the USA.

   **Why the other options are wrong:**
   - **Fiber optic**, **twisted pair** and **radio link** all follow the ground. The longer the distance, the longer the travel time (and more repeaters are needed), so sending to the USA takes far longer than to the next house.

   **Remember for the exam:**
   - GEO satellite height: about 35,786 km; one-hop delay about 0.25 s; three satellites can cover almost the whole Earth.
   - LEO (low Earth orbit, e.g. Starlink) is about 500–2,000 km high, so its delay is much smaller.
   - Satellite links: broadcast nature, wide coverage, distance-insensitive cost, but high propagation delay.
   - Uplink frequency is higher than downlink (e.g. C-band 6/4 GHz).
   - Bangladesh's first satellite: Bangabandhu Satellite-1, launched 12 May 2018.

   </blockquote>
   </details>

35. **Which of the following is not a standard synchronous communication protocol?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 217 (ET: AUST)], [NPU PreliAna clouditorg exam]*  
   A) SDLC  
   B) SLIP  
   C) PAS  
   D) SMTP

   answer: C — PAS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) PAS.** PAS is not a real standard communication protocol at all, while SDLC, SLIP and SMTP are all real protocols.

   A **synchronous** protocol sends data as a continuous stream of bits in frames, with sender and receiver kept in step by a shared clock, instead of sending one character at a time with start and stop bits (that is *asynchronous*). **SDLC** (Synchronous Data Link Control) is IBM's bit-oriented synchronous data link protocol and the parent of HDLC. **SLIP** (Serial Line Internet Protocol) is an old protocol for carrying IP over serial lines. **SMTP** (Simple Mail Transfer Protocol) is the email-sending protocol. Each of these is a recognised, documented protocol, but "PAS" is not the name of any standard communication protocol, so it is the odd one out. Standard answer keys for this well-known MCQ also mark PAS.

   **Why the other options are wrong:**
   - **SDLC** – a real synchronous data link protocol from IBM.
   - **SLIP** – a real (de facto standard, RFC 1055) protocol for sending IP over serial lines.
   - **SMTP** – a real standard application-layer protocol for email.

   **Remember for the exam:**

   | Protocol | Type | Note |
   |---|---|---|
   | BSC (Bisync) | character-oriented, synchronous | IBM, older |
   | SDLC | bit-oriented, synchronous | IBM, uses flag 01111110 |
   | HDLC | bit-oriented, synchronous | ISO standard from SDLC; NRM, ARM, ABM modes |
   | SLIP | serial line IP | no error check, no authentication; replaced by PPP |
   | PPP | byte-oriented | adds LCP, authentication (PAP/CHAP) |

   - Do not confuse **PAS** with **PAP** (Password Authentication Protocol), which is real and used by PPP.

   </blockquote>
   </details>

36. **The abbreviation of bps stands for-** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. bytes per second  
   B. bit per second  
   C. bandwidth per second  
   D. baud rate per second.

   answer: B — bit per second  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B. bit per second.** *bps* means **bits per second**, the number of binary digits (0s and 1s) sent in one second.

   bps is the basic unit of **data rate** (also called bit rate). The small letter **b** stands for *bit*; a capital **B** stands for *byte* (8 bits). So 8 Mbps (megabits per second) equals only 1 MBps (megabyte per second).

   **Why the other options are wrong:**
   - **A. bytes per second** – written **Bps** with a capital B.
   - **C. bandwidth per second** – meaningless; bandwidth itself is measured in Hz or bps.
   - **D. baud rate per second** – *baud* already means signal changes (symbols) per second, so "per second" is repeated.

   **Remember for the exam:**
   - 1 kbps = 1,000 bps; 1 Mbps = 10⁶ bps; 1 Gbps = 10⁹ bps (networking uses powers of 10).
   - **Bit rate = Baud rate × bits per symbol.** Baud rate ≤ bit rate.
   - Dial-up modem: 56 kbps; Fast Ethernet: 100 Mbps; Gigabit Ethernet: 1 Gbps.

   </blockquote>
   </details>

37. **FTP site are often called ________** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. Server  
   B. host  
   C. groups  
   D. domain

   answer: A — Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A. Server.** An FTP site is simply a computer running an FTP service that stores files for others to download, so it is usually called an **FTP server**.

   FTP (File Transfer Protocol) works in a **client–server** way. The *client* (for example FileZilla or a browser) connects to the *server*, logs in, and then lists, uploads or downloads files. Software guides even say it directly: FTP sites are "also known as FTP servers".

   **Why the other options are wrong:**
   - **B. host** – any computer on a network is a host; the word does not describe the FTP role.
   - **C. groups** – this word belongs to Usenet newsgroups, not FTP.
   - **D. domain** – a name in the DNS system (like example.com), not a file server.

   **Remember for the exam:**
   - FTP uses **two TCP connections**: port **21** for control (commands) and port **20** for data (active mode).
   - **Anonymous FTP** – log in as "anonymous" to download public files.
   - Active vs passive mode: in passive mode the client opens the data connection (good behind firewalls).
   - Secure versions: **SFTP** (runs over SSH, port 22) and **FTPS** (FTP over TLS).
   - **TFTP** (Trivial FTP) uses UDP port 69 and has no login.

   </blockquote>
   </details>

38. **An email address has a user name, the @ symbol and the ________ computer's Name** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. Provider  
   B. Host  
   C. Server  
   D. Client

   answer: B — Host  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B. Host.** An email address is `username@hostname`: the user name, the @ sign, and the name of the host computer (mail domain) that keeps the mailbox.

   In `rahim@example.com`, **rahim** is the *local part* (the user's mailbox) and **example.com** is the *domain part*, which names the host or domain that receives mail for that user. Through DNS, the sending mail server looks up this domain's **MX record** (mail exchanger) to find the real mail server.

   **Why the other options are wrong:**
   - **A. Provider** – the provider (ISP) may run the host, but the address names the host/domain, not "the provider".
   - **C. Server** – the textbook term for the part after @ is the *host* (domain) name; "server" is not the standard answer here.
   - **D. Client** – the client is the user's mail program (e.g. Outlook), which is not part of the address.

   **Remember for the exam:**
   - Email protocols: **SMTP** sends mail (port 25/587); **POP3** downloads mail (port 110); **IMAP** keeps mail on the server (port 143).
   - An address must have exactly one @; the domain part is not case-sensitive.
   - MX record in DNS tells which server accepts mail for a domain.
   - First email over a network: Ray Tomlinson, 1971, who chose the @ symbol.

   </blockquote>
   </details>

39. **Wi-Fi stands for the Wireless ________** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. Fidelity  
   B. Final  
   C. Fidel  
   D. Field

   answer: A — Fidelity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A. Fidelity.** Wi-Fi is popularly expanded as **Wireless Fidelity**.

   Wi-Fi is the brand name, owned by the **Wi-Fi Alliance**, for wireless local area networks built on the **IEEE 802.11** standards. The name was chosen in 1999 as a play on "Hi-Fi" (High Fidelity), so it is commonly expanded as **Wireless Fidelity**. *Fidelity* means faithfulness – the signal is carried accurately without wires.

   **Remember for the exam:**

   | Standard | Wi-Fi name | Band | Max speed |
   |---|---|---|---|
   | 802.11b | Wi-Fi 1 | 2.4 GHz | 11 Mbps |
   | 802.11a | Wi-Fi 2 | 5 GHz | 54 Mbps |
   | 802.11g | Wi-Fi 3 | 2.4 GHz | 54 Mbps |
   | 802.11n | Wi-Fi 4 | 2.4/5 GHz | 600 Mbps |
   | 802.11ac | Wi-Fi 5 | 5 GHz | about 3.5 Gbps |
   | 802.11ax | Wi-Fi 6/6E | 2.4/5/6 GHz | about 9.6 Gbps |

   - Wi-Fi uses **CSMA/CA** for media access. Security: WEP (weak) → WPA → WPA2 → WPA3.
   - Related: Bluetooth = IEEE 802.15.1; WiMAX = IEEE 802.16.

   **Why the other options are wrong:**
   - **Final**, **Fidel** and **Field** are just look-alike words; none forms the name.

   </blockquote>
   </details>

40. **Sockets and Winsock কোন ধরনের সফটওয়্যারের উদাহরণ?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. VCR  
   B. DSL  
   C. IPX  
   D. API

   answer: D — API  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D. API.** Sockets and Winsock are **APIs (Application Programming Interfaces)** – sets of functions a program calls to use the network.

   An **API** is a fixed list of functions that one piece of software offers to another. The **Berkeley sockets** API (from BSD Unix) gives calls such as `socket()`, `bind()`, `listen()`, `accept()`, `connect()`, `send()` and `recv()`. **Winsock** (Windows Sockets API) is Microsoft's version of the same idea for Windows, adding extras like `WSAStartup()`. A programmer uses these functions to open TCP or UDP connections without writing the protocol code.

   **Why the other options are wrong:**
   - **A. VCR** – Video Cassette Recorder, a device, not software.
   - **B. DSL** – Digital Subscriber Line, a way to access the internet over phone lines.
   - **C. IPX** – Internetwork Packet Exchange, a network-layer protocol from Novell NetWare, not a programming interface.

   **Remember for the exam:**
   - A socket = IP address + port; it is the endpoint a program uses through the sockets API.
   - Socket types: **SOCK_STREAM** (TCP) and **SOCK_DGRAM** (UDP); raw sockets for direct IP access.
   - Server call order: `socket → bind → listen → accept → recv/send → close`.
   - Client call order: `socket → connect → send/recv → close`.
   - Winsock lives in `ws2_32.dll` on Windows.

   </blockquote>
   </details>

41. **The ratio of number of successful calls to the number of all call attempts is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 200 (ET: IBA)]*  
   A. Call back rate (CBR)  
   B. Call completion rate (CCR)  
   C. Busy hour call rate (BHCR)  
   D. Effective call rate (ECR)

   answer: B — Call completion rate (CCR)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B. Call completion rate (CCR).** CCR is the ratio of completed (successful) call attempts to the total number of call attempts.

   In telecom, operators measure network quality with **KPIs (Key Performance Indicators)**. The call completion rate is defined as:

   $$CCR = \frac{\text{successful (completed) calls}}{\text{total call attempts}} \times 100\%$$

   Example: 400 attempts and 310 connected calls give CCR = 310 ÷ 400 = 77.5%. A higher CCR means fewer blocked or failed calls.

   **Why the other options are wrong:**
   - **A. Call back rate** – not the standard name of this ratio.
   - **C. Busy hour call rate** – relates to the *busy hour*, the hour with the most traffic (measured as BHCA, busy hour call attempts), not to success ratio.
   - **D. Effective call rate** – not a standard telecom KPI name.

   **Remember for the exam:**
   - **ASR (Answer Seizure Ratio)** = answered calls ÷ total seized calls; busy and no-answer count as failures.
   - **CSSR (Call Setup Success Rate)** – share of call attempts that set up successfully (mobile networks).
   - **Call drop rate** – share of connected calls cut off before normal end.
   - **BHCA** – busy hour call attempts, a measure of switch capacity.
   - **GoS (Grade of Service)** – probability a call is blocked in the busy hour (e.g. 0.01).

   </blockquote>
   </details>

42. **What is the acceptance value of dividing point between the wander and jitter?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. 200 Hz  
   B. 50 Hz  
   C. 20 Hz  
   D. 10 Hz

   answer: D — 10 Hz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D. 10 Hz.** ITU-T Recommendation G.810 sets 10 Hz as the dividing line: timing variation faster than 10 Hz is **jitter**, slower than 10 Hz is **wander**.

   In a digital signal, each bit edge should come at an exact ideal time. In practice the edges move a little early or late. This is called **phase variation**. ITU-T splits it by how fast it changes:
   - **Jitter** – short-term variation, at 10 Hz or above.
   - **Wander** – long-term, slow variation, below 10 Hz (often caused by temperature changes in cables and clocks).

   The 10 Hz value is about the bandwidth of a typical SDH equipment clock PLL (phase-locked loop): a PLL filters out fast jitter, but slow wander passes through and builds up along a chain of clocks, so they need different limits and tests.

   **Why the other options are wrong:**
   - **200 Hz**, **50 Hz** and **20 Hz** – not the standard demarcation; G.810 uses 10 Hz.

   **Remember for the exam:**
   - Jitter ≥ 10 Hz, wander < 10 Hz (ITU-T G.810).
   - Jitter and wander are measured in **UI (Unit Interval)**, i.e. one bit period, or in nanoseconds.
   - Wander is described with **MTIE** (Maximum Time Interval Error) and **TDEV** (Time Deviation).
   - Network limits: G.823 (E1/2048 kbps hierarchy), G.824 (T1/1544 kbps), G.825 (SDH).
   - In VoIP, "jitter" means variation in packet delay, handled by a jitter buffer.

   </blockquote>
   </details>

43. **If the voice channel is free in PSTN then what would be the maximum data rate supported by 3.1 KHz bandwidth of voice channel?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. 4000 bps  
   B. 5000 bps  
   C. 6000 bps  
   D. 8000 bps

   answer: C — 6000 bps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. 6000 bps.** For a noiseless ("free") channel, the Nyquist limit for binary signalling is $2B = 2 \times 3100 = 6200$ bps, and 6000 bps is the option closest to this.

   **Nyquist bit rate** gives the maximum data rate of a **noiseless** channel:

   $$C = 2B\log_2 L$$

   where $B$ is the bandwidth in Hz and $L$ is the number of signal levels.

   Step 1: The voice channel bandwidth is $B = 3.1$ kHz = 3100 Hz (300 Hz to 3400 Hz).
   Step 2: With simple binary signalling, $L = 2$, so $\log_2 2 = 1$.
   Step 3: $C = 2 \times 3100 \times 1 = 6200$ bps.

   The options do not include 6200, so the nearest value, **6000 bps**, is the intended answer (some books round the band to 3000 Hz, which gives exactly 6000 bps).

   **Why the other options are wrong:**
   - **4000 bps** and **5000 bps** – below the Nyquist limit; they do not match $2B$.
   - **8000 bps** – would need a bandwidth of 4000 Hz with two levels.

   **Remember for the exam:**
   - **Nyquist** (noiseless): $C = 2B\log_2 L$. Doubling the levels adds only $2B$ bps.
   - **Shannon** (noisy): $C = B\log_2(1 + SNR)$, SNR as a ratio, not dB. dB → ratio: $SNR = 10^{dB/10}$.
   - Example: 3000 Hz line with SNR 3162 (35 dB) gives about 34.9 kbps – why dial-up modems top out near 33.6–56 kbps.
   - Telephone voice is sampled at 8000 samples/s (2 × 4 kHz) × 8 bits = 64 kbps (one DS0).

   </blockquote>
   </details>

44. **Which one transfers data at the highest speed?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. UTP  
   B. STP  
   C. Co-axial-cable  
   D. Fiber optic cable

   answer: D — Fiber optic cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D. Fiber optic cable.** Optical fibre carries data as pulses of light and has by far the highest bandwidth and speed of all the listed media.

   A **fibre optic cable** has a thin glass *core* surrounded by *cladding*. Light stays inside the core because of **total internal reflection**. Light has a very high frequency, so a fibre can carry terabits per second over tens of kilometres with very little loss. It is also immune to electromagnetic interference (EMI), because it carries light, not electricity.

   **Why the other options are wrong:**
   - **A. UTP** (Unshielded Twisted Pair) – copper; about 1–10 Gbps for only 100 m (Cat 6/6a); picks up noise.
   - **B. STP** (Shielded Twisted Pair) – copper with a foil shield; less noise than UTP but similar speed limits.
   - **C. Co-axial cable** – copper; better than twisted pair but far below fibre.

   **Remember for the exam:**

   | Medium | Signal | Speed / distance | Noise immunity |
   |---|---|---|---|
   | UTP (Cat 5e/6) | electrical | 1 Gbps / 100 m | low |
   | STP | electrical | similar to UTP | better |
   | Coaxial | electrical | hundreds of Mbps | good |
   | Single-mode fibre | light (laser) | highest, longest (km) | immune to EMI |
   | Multimode fibre | light (LED) | high, shorter distance | immune to EMI |

   - Fibre is the hardest to tap, so it is also the most secure.
   - Bangladesh's internet comes in through submarine fibre cables SEA-ME-WE 4 and SEA-ME-WE 5.

   </blockquote>
   </details>

45. **Which one acts as the backbone of global village?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 201 (ET: IBA)]*  
   A. Hardware  
   B. Software  
   C. Networks and connectivity  
   D. Data

   answer: C — Networks and connectivity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. Networks and connectivity.** The "global village" idea is possible only because networks connect people everywhere, so connectivity is its backbone.

   The term **global village** was made popular by Marshall McLuhan. It describes a world where people far apart can talk, trade and share news as easily as neighbours in one village. What makes this happen is **communication networks** – the internet, mobile networks, satellites and submarine cables – which link computers and people across countries in real time. Hardware, software and data are all needed, but without the network that joins them, each computer would be an isolated island.

   **Why the other options are wrong:**
   - **A. Hardware** – the physical devices; they are the parts, not what links the world together.
   - **B. Software** – programs run on devices; they need a network to reach others.
   - **D. Data** – the information being shared; it travels on the network, so it is not the backbone.

   **Remember for the exam:**
   - Global village concept: **Marshall McLuhan** (1960s).
   - Main components of a global village: internet, mobile phone, radio/TV, e-mail, social media, video conferencing.
   - Uses: e-commerce, e-learning, telemedicine, outsourcing/freelancing, e-governance.
   - Physical backbone of the internet: fibre optic and submarine cables.

   </blockquote>
   </details>

46. **Which of the following is not standard synchronous communication protocol?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 483], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) PAS  
   B) SDLC  
   C) SLIP  
   D) SMTP

   answer: A — PAS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) PAS.** PAS is not a real standard communication protocol at all, while SDLC, SLIP and SMTP are all real protocols.

   A **synchronous** protocol sends data as a continuous stream of bits in frames, with sender and receiver kept in step by a shared clock, instead of sending one character at a time with start and stop bits (that is *asynchronous*). **SDLC** (Synchronous Data Link Control) is IBM's bit-oriented synchronous data link protocol and the parent of HDLC. **SLIP** (Serial Line Internet Protocol) is an old protocol for carrying IP over serial lines. **SMTP** (Simple Mail Transfer Protocol) is the email-sending protocol. Each of these is a recognised, documented protocol, but "PAS" is not the name of any standard communication protocol, so it is the odd one out. Standard answer keys for this well-known MCQ also mark PAS.

   **Why the other options are wrong:**
   - **SDLC** – a real synchronous data link protocol from IBM.
   - **SLIP** – a real (de facto standard, RFC 1055) protocol for sending IP over serial lines.
   - **SMTP** – a real standard application-layer protocol for email.

   **Remember for the exam:**

   | Protocol | Type | Note |
   |---|---|---|
   | BSC (Bisync) | character-oriented, synchronous | IBM, older |
   | SDLC | bit-oriented, synchronous | IBM, uses flag 01111110 |
   | HDLC | bit-oriented, synchronous | ISO standard from SDLC; NRM, ARM, ABM modes |
   | SLIP | serial line IP | no error check, no authentication; replaced by PPP |
   | PPP | byte-oriented | adds LCP, authentication (PAP/CHAP) |

   - Do not confuse **PAS** with **PAP** (Password Authentication Protocol), which is real and used by PPP.

   </blockquote>
   </details>

47. **A path for carrying signals between a source and a destination is known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 484], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1043]*  
   A) Router  
   B) Channel  
   C) Link  
   D) Block

   answer: B — Channel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Channel.** A *channel* is the path (medium plus allotted capacity) that carries a signal from the sender to the receiver.

   In the basic communication model there are five parts: **source** (sender), **transmitter**, **channel** (also called the medium or path), **receiver** and **destination**. The channel may be a copper cable, an optical fibre, or a radio frequency band through the air. One physical cable can even hold many channels at once by multiplexing (for example, many TV channels on one coaxial cable).

   **Why the other options are wrong:**
   - **A) Router** – a network-layer device that chooses where to forward packets; it is a device, not the path itself.
   - **C) Link** – a direct physical connection between two neighbouring nodes; textbooks use *channel* for the signal path from source to destination, which is why exam keys pick Channel.
   - **D) Block** – a group of bits or data, not a path.

   **Remember for the exam:**
   - Communication system parts: sender → transmitter → channel/medium → receiver → destination.
   - Guided media: twisted pair, coaxial, optical fibre. Unguided: radio, microwave, infrared, satellite.
   - Channel capacity: Nyquist $2B\log_2 L$ (noiseless), Shannon $B\log_2(1+SNR)$ (noisy).
   - Multiplexing shares one medium among many channels: FDM, TDM, WDM (for fibre).

   </blockquote>
   </details>

48. **Which of the following medium is used for broadband local networks?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) DUTP

   answer: A — Coaxial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Coaxial.** Broadband LANs are traditionally built on coaxial cable, which can carry many separate frequency channels at the same time.

   There are two kinds of signalling on a LAN:
   - **Baseband** – the whole bandwidth of the cable carries one digital signal at a time (for example normal Ethernet on twisted pair).
   - **Broadband** – the cable's bandwidth is divided by **FDM (Frequency Division Multiplexing)** into many analog channels, so data, voice and video can share the cable.

   Broadband needs a medium with a very wide frequency range. **Coaxial cable** can carry signals up to hundreds of MHz, so classic broadband LANs (such as 10BROAD36) used 75-ohm coax, the same technology the cable TV industry uses.

   **Why the other options are wrong:**
   - **B) Optic fiber** – faster in practice, but in this classic classification fibre is grouped as a separate high-speed baseband medium, not *the* broadband LAN medium.
   - **C) CATV** – Community Antenna TeleVision is a cable TV *system*, and it itself runs over coaxial cable; it is not a cable type.
   - **D) DUTP** – (data-grade) unshielded twisted pair is the usual **baseband** LAN medium.

   **Remember for the exam:**
   - Ethernet names: 10**Base**5 (thick coax), 10**Base**2 (thin coax), 10**Base**-T (twisted pair), 10**Broad**36 (broadband coax, 3600 m).
   - Coaxial impedance: 50 Ω for data (Ethernet), 75 Ω for TV/broadband.
   - Coax connectors: BNC (Ethernet), F-type (cable TV).
   - Baseband = one channel, digital; broadband = many channels, analog, FDM.

   </blockquote>
   </details>

49. **Which of the standard protocol for network management features?** *[Probashi Kallyan Bank Assistant Programmer: 2019 CMPCT 216 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)], [Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 483], [Probashi Kallyan Bank Assistant Programmer 2019 NPU PreliAna 484], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) SNMP  
   B) SNA  
   C) FTP  
   D) SMTP

   answer: A — SNMP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) SNMP.** SNMP (Simple Network Management Protocol) is the standard internet protocol for monitoring and managing network devices.

   **Network management** means watching routers, switches, servers and printers, reading their status and changing their settings from one central place. SNMP does this with three parts:
   - **Manager (NMS)** – the central software that asks questions and sends commands.
   - **Agent** – small software inside each managed device that answers the manager.
   - **MIB (Management Information Base)** – the database of values (such as interface speed or error count) that the agent keeps.

   The manager uses **GetRequest**, **GetNextRequest** and **SetRequest**; the agent answers with a **Response** and can also send an unrequested alert called a **Trap**.

   ![SNMP architecture: agent devices with MIB database and SNMP agent software talk over the network to an SNMP manager with NMS](images/computer-networks-snmp-architecture.jpg)
   *Figure: SNMP manager, agents and MIB. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **SNA** (Systems Network Architecture) – IBM's own old network architecture, not the standard management protocol.
   - **FTP** (File Transfer Protocol) – copies files between computers, ports 20/21.
   - **SMTP** (Simple Mail Transfer Protocol) – sends email, port 25.

   **Remember for the exam:**
   - SNMP is an application-layer protocol that runs on **UDP**: port **161** (manager → agent requests), port **162** (traps).
   - Versions: SNMPv1, SNMPv2c (community strings), SNMPv3 (adds authentication and encryption).
   - MIB objects are named by an **OID** (object identifier); their structure follows SMI.
   - Other management tools: RMON (remote monitoring), ICMP-based `ping`/`traceroute`.

   </blockquote>
   </details>

50. **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 485], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) Three  
   B) Seven  
   C) Four  
   D) Five

   answer: A — Three  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Three.** In the 7-layer OSI framework, the top three layers – Application, Presentation and Session – are called the *software layers*.

   The **OSI (Open Systems Interconnection) model** splits networking into seven layers. They are often grouped into two parts:
   - **Software (upper) layers 7, 6, 5** – Application, Presentation, Session. They deal with the user's data and run as software on the end computers.
   - **Hardware / heart / lower layers 4, 3, 2, 1** – Transport, Network, Data Link, Physical. They move the data across the network. The Transport layer is often called the *heart* of OSI, and layers 1–3 are the *network support layers*.

   ![OSI model layers mapped to the TCP/IP model, with Application, Presentation and Session grouped together into the TCP/IP Application layer](images/computer-networks-osi-vs-tcp-ip-model.webp)
   *Figure: The upper three OSI layers map to one TCP/IP Application layer. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **B) Seven** – the total number of OSI layers, not only the software part.
   - **C) Four** – the number of layers in the TCP/IP model (or the lower OSI layers).
   - **D) Five** – the hybrid model used in some textbooks (Physical, Data Link, Network, Transport, Application).

   **Remember for the exam:**

   | Layer | Data unit | Example |
   |---|---|---|
   | 7 Application | data | HTTP, FTP, SMTP, DNS |
   | 6 Presentation | data | encryption, compression, JPEG, SSL/TLS |
   | 5 Session | data | dialog control, sync points, RPC |
   | 4 Transport | segment | TCP, UDP |
   | 3 Network | packet | IP, router |
   | 2 Data Link | frame | MAC, switch, bridge |
   | 1 Physical | bits | hub, repeater, cable |

   - OSI was published by ISO in 1984.

   </blockquote>
   </details>

51. **The full form of “Wi-Fi” is-** *[Combined Bank Senior Officer (IT) 2018 CMPCT 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1030]*  
   A) Wireless Internet  
   B) Wireless-Fidelity  
   C) Wireless Field  
   D) Wireless Fiction

   answer: B — Wireless-Fidelity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Wireless-Fidelity.** Wi-Fi is popularly expanded as **Wireless Fidelity**.

   Wi-Fi is the brand name, owned by the **Wi-Fi Alliance**, for wireless local area networks built on the **IEEE 802.11** standards. The name was chosen in 1999 as a play on "Hi-Fi" (High Fidelity), so it is commonly expanded as **Wireless Fidelity**. *Fidelity* means faithfulness – the signal is carried accurately without wires.

   **Remember for the exam:**

   | Standard | Wi-Fi name | Band | Max speed |
   |---|---|---|---|
   | 802.11b | Wi-Fi 1 | 2.4 GHz | 11 Mbps |
   | 802.11a | Wi-Fi 2 | 5 GHz | 54 Mbps |
   | 802.11g | Wi-Fi 3 | 2.4 GHz | 54 Mbps |
   | 802.11n | Wi-Fi 4 | 2.4/5 GHz | 600 Mbps |
   | 802.11ac | Wi-Fi 5 | 5 GHz | about 3.5 Gbps |
   | 802.11ax | Wi-Fi 6/6E | 2.4/5/6 GHz | about 9.6 Gbps |

   - Wi-Fi uses **CSMA/CA** for media access. Security: WEP (weak) → WPA → WPA2 → WPA3.
   - Related: Bluetooth = IEEE 802.15.1; WiMAX = IEEE 802.16.

   **Why the other options are wrong:**
   - **Wireless Internet**, **Wireless Field** and **Wireless Fiction** – not the expansion; "Fi" comes from *Fidelity*, as in Hi-Fi.

   </blockquote>
   </details>

52. **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT) 2018 CMPCT 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 485], [Combined Bank Senior Officer (IT/ICT) 2018 NPU PreliAna 1029]*  
   A) OSL  
   B) NAT  
   C) TCP  
   D) UDP

   answer: B — NAT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) NAT.** Of the four options, only NAT (Network Address Translation) deals with addressing; it is the technique that extends the addressing capability of IPv4 networks.

   **NAT** runs on a router at the edge of a private network. Computers inside use **private IP addresses** (such as 192.168.x.x), which cannot be used on the internet. When a packet goes out, NAT replaces the private source address with the router's **public IP address**, and remembers the mapping so the reply can be sent back to the right inside computer. With **PAT** (Port Address Translation, also called NAT overload), thousands of inside hosts can share one public IP by using different port numbers. This is how NAT stretches the limited IPv4 address space.

   **Why the other options are wrong:**
   - **A) OSL** – not a real networking term (likely a misprint of OSI, which is a layered model, not an addressing scheme).
   - **C) TCP** – a transport-layer protocol for reliable delivery; it uses port numbers but does not define network addressing.
   - **D) UDP** – a connectionless transport protocol; again, not about addressing.

   **Remember for the exam:**

   | NAT type | Mapping |
   |---|---|
   | Static NAT | one private IP ↔ one public IP (fixed) |
   | Dynamic NAT | private IPs ↔ a pool of public IPs |
   | PAT / NAT overload | many private IPs ↔ one public IP, told apart by port |

   - Private IPv4 ranges (RFC 1918): 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
   - NAT works at the network layer (it also edits ports for PAT) and hides inside hosts from outside.
   - IPv6 (128-bit addresses) removes the need for NAT to save addresses.

   </blockquote>
   </details>

53. **RPC provides a(an) ________ on the client side, a separate one for each remote procedure.** *[Combined 3 Bank Assistant Programmer 2018 CMPCT 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 NPU PreliAna 1019]*  
   A) stub  
   B) identifier  
   C) name  
   D) process identifier

   answer: A — stub  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) stub.** RPC gives the client a *client stub* for each remote procedure; the stub makes the remote call look like a normal local function call.

   **RPC (Remote Procedure Call)** lets a program call a function that actually runs on another computer. The trick is the **stub** – a small piece of code that stands in for the real procedure:
   - The client calls the **client stub** just like a local function.
   - The client stub **marshals** the arguments (packs them into a network message) and hands it to the RPC runtime, which sends it.
   - On the server, the **server stub** (also called a *skeleton*) **unmarshals** the message and calls the real procedure.
   - The result goes back the same way, and the client stub unpacks it and returns it to the caller.

   ![Implementation of RPC: client calls client stub which packs the call, RPC runtime sends a call packet to the server's RPC runtime and server stub, and the result packet comes back](images/computer-networks-rpc-client-server-stub.webp)
   *Figure: Client stub and server stub in an RPC call. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **B) identifier**, **C) name** – a procedure has a name/number, but these are not the separate client-side code piece.
   - **D) process identifier** – a PID identifies a running process, not a stand-in for a remote procedure.

   **Remember for the exam:**
   - Marshalling = packing parameters; unmarshalling = unpacking them.
   - Data format used by Sun RPC: **XDR** (External Data Representation).
   - **Binder / portmapper** (port 111) helps the client find the server's port.
   - RPC belongs to the **session layer** in many textbook OSI mappings.
   - Java's version is **RMI** (Remote Method Invocation), which uses stub and skeleton.

   </blockquote>
   </details>

54. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses in Bangladesh,”- In which case is the above true?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 248 (ET: N/A)]*  
   A) Fiber optic  
   B) Satellite  
   C) Twisted pair  
   D) Radio link

   answer: B — Satellite  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Satellite.** In a satellite link the signal must climb to the satellite and come back down, so the delay is almost the same whether the two ends are 50 metres or 12,000 km apart.

   A *geostationary satellite* sits about 35,786 km above the equator and seems fixed in the sky. Any message sent through it travels up about 36,000 km and down about 36,000 km. Radio waves move at the speed of light, so this hop alone takes roughly 240–280 ms. The extra ground distance between Bangladesh and the USA is tiny compared with that trip to space. So two neighbouring houses talking through the same satellite wait almost exactly as long as a Dhaka–New York call. That is why the statement in the question is true only for a satellite link.

   **Why the other options are wrong**
   - **A) Fiber optic:** the signal follows the cable on the ground, so a longer cable means a longer delay.
   - **C) Twisted pair:** also a ground cable; delay grows with distance (and it cannot even reach the USA directly).
   - **D) Radio link:** terrestrial microwave hops between towers; more distance means more hops and more delay.

   **Remember for the exam**
   - GEO height: about 35,786 km; one-way up-and-down delay about 250 ms; round trip about 500 ms or more.
   - LEO satellites (e.g. Starlink, about 550 km) have much lower delay, around 25–50 ms.
   - Satellite communication is *broadcast* in nature: one satellite covers a huge area (about one-third of the earth for a GEO).
   - Uplink frequency is higher than downlink frequency.
   - *Propagation delay* = distance / signal speed.

   </blockquote>
   </details>

55. **Which of the following is not a standard synchronous communication protocol?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) SDLC  
   B) PAS  
   C) SLIP  
   D) SMTP

   answer: B — PAS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) PAS.** SDLC, SLIP and SMTP are all real, named communication protocols, but "PAS" is not a standard communication protocol at all.

   A *protocol* is an agreed set of rules for exchanging data. This question comes from an old question bank whose answer key marks PAS as the odd one out, simply because it is not a recognised protocol. The other three are well-known standards, even though not all of them are strictly "synchronous".

   **Why the other options are wrong**
   - **A) SDLC (Synchronous Data Link Control):** IBM's bit-oriented, synchronous data link protocol from the 1970s; it is the parent of HDLC.
   - **C) SLIP (Serial Line Internet Protocol):** an old, simple protocol for sending IP packets over a serial line (RFC 1055).
   - **D) SMTP (Simple Mail Transfer Protocol):** the application-layer protocol used to send e-mail.

   **Remember for the exam**

   | Protocol | Layer / use | Note |
   |---|---|---|
   | SDLC | Data link, synchronous | IBM, bit-oriented |
   | HDLC | Data link, synchronous | ISO standard based on SDLC |
   | BSC (Bisync) | Data link, synchronous | IBM, character-oriented |
   | SLIP | Data link, serial line | Asynchronous framing, no error check |
   | PPP | Data link, serial line | Replaced SLIP; supports authentication |
   | SMTP | Application | Sends mail, port 25 |

   - *Synchronous* transmission sends blocks of bits timed by a shared clock; *asynchronous* sends characters with start and stop bits.

   </blockquote>
   </details>

56. **Which of the following medium is used for broadband local networks?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) UTP

   answer: A — Coaxial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Coaxial.** Classic broadband local area networks were built on coaxial cable, the same kind of cable used for cable TV.

   *Broadband* transmission divides one cable's wide bandwidth into many frequency channels, so several signals (data, voice, video) travel at the same time. This is done with *frequency division multiplexing (FDM)*. Coaxial cable has a copper core, an insulating layer, a metal shield and an outer jacket. Its shield and wide bandwidth (hundreds of MHz) made it the standard medium for broadband LANs and cable-TV networks. Old standards such as 10Broad36 ran Ethernet over broadband coaxial cable.

   **Why the other options are wrong**
   - **B) Optic fiber:** it can carry broadband signals, and some answer keys pick it, but the textbook answer for "broadband local networks" is coaxial.
   - **C) CATV:** this is Community Antenna Television, a *system* that itself runs on coaxial cable; it is not a cable type.
   - **D) UTP:** unshielded twisted pair is used mostly for *baseband* Ethernet LANs.

   **Remember for the exam**
   - Baseband: one signal uses the whole bandwidth (e.g. normal Ethernet). Broadband: many channels by FDM.
   - Coaxial connector: BNC; thin coax 10Base2 (185 m), thick coax 10Base5 (500 m).
   - Cable TV coax is RG-6 / RG-59; thin Ethernet coax is RG-58.
   - Fiber gives the highest bandwidth and is immune to electromagnetic interference.

   </blockquote>
   </details>

57. **Which of the following is an example of a client server model?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) TELNET  
   B) FTP  
   C) DNS  
   D) All

   answer: D — All  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) All.** TELNET, FTP and DNS each have a client program that sends requests and a server program that answers them, so all three follow the client-server model.

   In the *client-server model*, a *client* is the program that asks for a service, and a *server* is the program that waits for requests and provides the service. The server usually runs all the time on a known port; clients connect when they need something. One server can serve many clients at once.

   ![Client-server model: a user first asks a DNS server for the IP address of a website, then sends an HTTP request to the web server and receives the page](images/computer-networks-client-server-model.png)
   *Figure: A client talking to a DNS server and a web server. Source: GeeksforGeeks.*

   **Why each option is client-server**
   - **A) TELNET:** a Telnet client logs in to a remote Telnet server (port 23).
   - **B) FTP:** an FTP client uploads or downloads files from an FTP server (ports 20 and 21).
   - **C) DNS:** a resolver (client) asks a DNS server to turn a name into an IP address (port 53).
   - So "All" is the only complete answer.

   **Remember for the exam**

   | Service | Client example | Port |
   |---|---|---|
   | HTTP / HTTPS | Web browser | 80 / 443 |
   | FTP | FileZilla | 20, 21 |
   | Telnet / SSH | PuTTY | 23 / 22 |
   | SMTP | Outlook (sending) | 25 |
   | DNS | Resolver | 53 |

   - In *peer-to-peer (P2P)*, every computer can be both client and server (e.g. BitTorrent).
   - Weak point of client-server: the server is a single point of failure and can become a bottleneck.

   </blockquote>
   </details>

58. **In client server system what does the client program?** *[DESCO Assistant Engineer (CSE) 2016 CMPCT 258 (ET: N/A)]*  
   a. Share data with other computer  
   b. Serve information to others computer  
   c. control others connected computers  
   d. Asked for information

   answer: d — Asked for information  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. Asked for information.** In a client-server system the client is the side that *requests* data or a service; the server is the side that supplies it.

   A *client* is a program or device, such as a web browser or an e-mail app, that sends a request to another machine. The *server* stores the resources, listens for requests and sends back responses. For example, when you open a website, your browser (client) asks the web server for the page, and the server sends the page back. The client starts the conversation; the server only reacts.

   **Why the other options are wrong**
   - **a. Share data with other computers:** sharing and storing data for others is mainly the server's job.
   - **b. Serve information to other computers:** this is exactly what a *server* does, not a client.
   - **c. Control other connected computers:** a client does not control other machines; central control, if any, is done by servers.

   **Remember for the exam**
   - Client = requester, server = provider.
   - The client initiates the connection; the server waits passively on a known port.
   - A *thin client* depends on the server for most processing; a *fat (thick) client* does much of the work itself.
   - Two-tier = client + server; three-tier = client + application server + database server.
   - Peer-to-peer: each node acts as both client and server.

   </blockquote>
   </details>

59. **Typical data transfer rates in LAN are of the order of-** *[Bangladesh Bank Assistant Director (IT) 2016 CMPCT 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 NPU PreliAna 1048]*  
   A) Bits per sec  
   B) Kilobits per sec  
   C) Megabits per sec  
   D) None of them

   answer: C — Megabits per sec  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Megabits per sec.** LANs typically run at 10, 100 or 1000 Mbps, so their data rate is of the order of megabits per second.

   A *LAN (Local Area Network)* joins computers in a small area such as one office, building or campus, usually up to about 2 km. Because distances are short and the cables are owned by the organisation, LANs are fast. Early LANs ran at 4–16 Mbps (Token Ring) and 10 Mbps (Ethernet). Modern Ethernet runs at 100 Mbps (Fast Ethernet) and 1000 Mbps (Gigabit Ethernet). All of these are measured in megabits per second.

   **Why the other options are wrong**
   - **A) Bits per sec:** far too slow; that is the speed of very old teletype links.
   - **B) Kilobits per sec:** that is the range of dial-up modems (56 kbps), not LANs.
   - **D) None of them:** wrong, because option C is correct.

   **Remember for the exam**

   | Ethernet standard | Speed | Common name |
   |---|---|---|
   | 10Base-T | 10 Mbps | Ethernet |
   | 100Base-TX | 100 Mbps | Fast Ethernet |
   | 1000Base-T | 1 Gbps | Gigabit Ethernet |
   | 10GBase-T | 10 Gbps | 10 Gigabit Ethernet |

   - LAN: up to about 2 km, high speed, low error rate, privately owned.
   - WAN: slower than LAN and more error-prone because of long distances.

   </blockquote>
   </details>

60. **What type of architecture does Skype use while conversation?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1051], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 486]*  
   A) Client Server Architecture  
   B) Peer to Peer Architecture  
   C) Service oriented architecture  
   D) MVC architecture

   answer: B — Peer to Peer Architecture  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Peer to Peer Architecture.** Classic Skype carried calls over a peer-to-peer (P2P) network, so voice and video flowed directly between the two users' computers wherever possible.

   In a *peer-to-peer architecture*, every computer (a *peer*) can act as both client and server; there is no single central machine doing all the work. Skype's original design had ordinary nodes and *supernodes* — well-connected peers that helped others find each other and get through firewalls. Only the login step used a central server, so it is often described as a hybrid. The conversation itself, however, ran peer to peer, which is the answer exam keys expect. (Microsoft later, around 2017, moved Skype to a central cloud service, but the exam question is about the classic design.)

   **Why the other options are wrong**
   - **A) Client Server Architecture:** in classic Skype the call media did not pass through a central server.
   - **C) Service oriented architecture:** SOA is a software design style built from web services, not a calling architecture.
   - **D) MVC architecture:** Model-View-Controller is a pattern for organising user-interface code.

   **Remember for the exam**
   - P2P examples: BitTorrent, classic Skype, Bitcoin network.
   - Client-server examples: web (HTTP), e-mail, FTP, DNS.
   - *Supernode*: a powerful peer that helps route and index for other peers.
   - P2P advantage: no single point of failure, scales well. Disadvantage: harder to secure and manage.

   </blockquote>
   </details>

61. **Which approach is used in the client server model of the cluster?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1053]*  
   A) Load configuration  
   B) FIFO  
   C) LIFO  
   D) Round robin

   answer: D — Round robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Round robin.** In a client-server cluster, incoming client requests are usually handed to the servers one after another in turn, which is the round-robin approach.

   A *cluster* is a group of servers that work together and look like one server to the clients. A *load balancer* sits in front of the cluster and decides which server gets each new request. In *round robin*, the first request goes to server 1, the next to server 2, and so on; after the last server it starts again from server 1. This spreads the work evenly and is simple to set up. It works best when all servers have similar power. *Weighted round robin* sends more requests to stronger servers.

   **Why the other options are wrong**
   - **A) Load configuration:** not a recognised scheduling or load-balancing approach.
   - **B) FIFO:** first-in-first-out is a queue order, not a way to share requests among several servers.
   - **C) LIFO:** last-in-first-out is a stack order; it would be unfair to older requests.

   **Remember for the exam**

   | Load-balancing method | Idea |
   |---|---|
   | Round robin | Each server in turn |
   | Weighted round robin | Stronger servers get more turns |
   | Least connections | Server with fewest active connections |
   | IP hash | Same client IP always goes to the same server |

   - Round Robin DNS gives a different IP from a list for each lookup.
   - In CPU scheduling, Round Robin uses a fixed *time quantum*.

   </blockquote>
   </details>

62. **Which type of internet connection might be compared to a regular telephone call in terms of its duration?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 486]*  
   (a) Baseband  
   (b) Broadband  
   (c) Dial up  
   (d) Satellite

   answer: c — Dial up  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Dial up.** A dial-up connection is set up by dialling a phone number, lasts only for that session and ends when you hang up — exactly like an ordinary telephone call.

   *Dial-up* uses the normal telephone line. A *modem* (modulator-demodulator) turns the computer's digital data into sound signals, dials the Internet Service Provider's number, and the ISP's modem turns the sound back into data. The connection uses the circuit-switched phone network, so while you are online the phone line is busy and cannot be used for voice calls. When you finish, the call is disconnected. It is not "always on".

   **Why the other options are wrong**
   - **(a) Baseband:** a signalling method where one signal uses the whole channel; it is not a type of internet connection with a call-like duration.
   - **(b) Broadband:** always-on connections such as DSL, cable and fiber; you do not dial a call each time.
   - **(d) Satellite:** an always-on link through a satellite dish, not a dialled call.

   **Remember for the exam**
   - Maximum dial-up speed: 56 kbps (V.90/V.92); typical 40–50 kbps.
   - Dial-up uses the PSTN (Public Switched Telephone Network) and is circuit switched.
   - DSL also uses the phone line but is always on and lets you talk on the phone at the same time.
   - ISDN: digital phone line, 64 kbps per B channel (BRI = 2B + D).

   </blockquote>
   </details>

63. **An administrator would like to monitor the network to evaluate which employees are using an excessive amount of bandwidth on peer to peer sharing services. Which of the following monitoring techniques would be best?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. Stateful packet inspection  
   b. Load balancing  
   c. Packet sniffing  
   d. Throughput testing

   answer: c — Packet sniffing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Packet sniffing.** A packet sniffer captures the actual traffic on the network, so the administrator can see which computers are running peer-to-peer (P2P) programs and how much bandwidth each one uses.

   *Packet sniffing* means capturing data packets as they travel across the network and examining them. A tool such as Wireshark, connected to a switch's *mirror port* (a port that receives a copy of other ports' traffic), reads each packet's source address, destination, port and protocol. From this the administrator can list the "top talkers" and identify P2P traffic such as BitTorrent. Sniffing is used for troubleshooting and security checks as well as for monitoring usage.

   **Why the other options are wrong**
   - **a. Stateful packet inspection:** a *firewall* feature that allows or blocks packets based on connection state; it is for filtering, not usage reports.
   - **b. Load balancing:** spreads traffic over several servers or links; it does not tell you who is using bandwidth.
   - **d. Throughput testing:** measures how fast a link can carry data, not which user is consuming it.

   **Remember for the exam**
   - Popular sniffers: Wireshark, tcpdump.
   - A network card must be in *promiscuous mode* to capture traffic not addressed to it.
   - *Passive sniffing* works on hubs; *active sniffing* (e.g. ARP spoofing) is used on switches by attackers.
   - Defence against malicious sniffing: encryption (HTTPS, SSH, VPN).

   </blockquote>
   </details>

64. **Rules used to establish & maintain communication is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Dialogue  
   b. Protocol  
   c. Agenda  
   d. Constraint

   answer: b — Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. Protocol.** A protocol is the set of rules that devices follow to establish, maintain and end communication.

   Two computers can only talk if they agree on *how* to talk: the message format, the order of messages, timing, and what to do when an error happens. That agreement is called a *protocol*. For example, HTTP is the protocol for web pages and TCP is the protocol for reliable delivery. Without a common protocol, the receiver would not understand the bits it gets.

   **Why the other options are wrong**
   - **a. Dialogue:** a general word for conversation, not the technical name for communication rules.
   - **c. Agenda:** a list of items for a meeting.
   - **d. Constraint:** a limit or restriction, not a full set of communication rules.

   **Remember for the exam**
   - The three key elements of a protocol: **syntax** (format of data), **semantics** (meaning of each field), **timing** (when and how fast to send).
   - A *standard* is a protocol that has been officially agreed by a body such as IEEE, ISO, ITU or IETF.
   - A collection of protocols working together is a *protocol suite* or *protocol stack* (e.g. TCP/IP).

   </blockquote>
   </details>

65. **Which of the following does not require a computer for transmission?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. E-mail  
   b. Fax  
   c. Webiner  
   d. Video conferencing

**Starlink একটি-** *[Rural Power Company Limited (RPCL) Sub-Assistant Engineer 25.04.2025 BTBX 45 (ET: BUET)]*
   ক. কম্পিউটার
   খ. সফটওয়্যার
   গ. স্যাটেলাইট
   ঘ. ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান

   answer: ঘ — ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **সঠিক উত্তর: (ঘ) ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান।** Starlink হলো মার্কিন মহাকাশ কোম্পানি **SpaceX**-এর একটি সহপ্রতিষ্ঠান (Starlink Services, LLC), যা স্যাটেলাইটের মাধ্যমে মানুষের বাসা, অফিস ও যানবাহনে ব্রডব্যান্ড ইন্টারনেট সেবা দেয়। অর্থাৎ এটি একটি **স্যাটেলাইট-ভিত্তিক ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান (Internet Service Provider বা ISP)**।

   সাধারণ ISP তার ও ফাইবার অপটিক ক্যাবল দিয়ে ইন্টারনেট পৌঁছে দেয়। Starlink এর বদলে পৃথিবীর খুব কাছের কক্ষপথে (**LEO বা Low Earth Orbit**, প্রায় ৫০০–৫৫০ কিলোমিটার উঁচুতে) হাজার হাজার ছোট স্যাটেলাইট ঘোরায়। গ্রাহক বাসার ছাদে একটি ছোট ডিশ (user terminal) ও রাউটার বসান; ডিশটি মাথার উপর দিয়ে যাওয়া স্যাটেলাইটের সাথে যোগাযোগ করে, আর স্যাটেলাইট মাটিতে থাকা **গেটওয়ে স্টেশন** দিয়ে মূল ইন্টারনেটের সাথে যুক্ত হয়। স্যাটেলাইটগুলো কাছে থাকায় দেরি (latency) কম, প্রায় ২৫–৫০ মিলিসেকেন্ড; তাই দুর্গম পাহাড়, চর, দ্বীপ বা দুর্যোগের সময় যেখানে ক্যাবল নেই, সেখানেও দ্রুত ইন্টারনেট পাওয়া যায়।

   **বাংলাদেশে Starlink:** বাংলাদেশ টেলিযোগাযোগ নিয়ন্ত্রণ কমিশন (**BTRC**) ২৯ এপ্রিল ২০২৫ তারিখে Starlink Services Bangladesh Limited-কে NGSO (Non-Geostationary Satellite Orbit) স্যাটেলাইট সার্ভিস অপারেটর লাইসেন্স দেয় (মেয়াদ ১০ বছর)। এরপর **২০ মে ২০২৫** তারিখে বাংলাদেশে Starlink-এর বাণিজ্যিক সেবা শুরু হয়। শুরুতে দুটি প্যাকেজ ছিল: Starlink Residence (মাসে ৬,০০০ টাকা) ও Residence Lite (মাসে ৪,২০০ টাকা), সাথে এককালীন যন্ত্রপাতির দাম ৪৭,০০০ টাকা। সংবাদমাধ্যমেও Starlink-কে "স্যাটেলাইট ইন্টারনেট সেবাদাতা প্রতিষ্ঠান" বলা হয়েছে।

   **বাকি অপশনগুলো কেন ভুল:**
   - **(ক) কম্পিউটার** – Starlink কোনো কম্পিউটার নয়; গ্রাহক নিজের কম্পিউটার বা মোবাইল দিয়ে Starlink-এর ইন্টারনেট ব্যবহার করেন।
   - **(খ) সফটওয়্যার** – Starlink-এর একটি মোবাইল অ্যাপ আছে, কিন্তু Starlink নিজে কোনো সফটওয়্যার নয়; এটি একটি সেবা ও প্রতিষ্ঠান।
   - **(গ) স্যাটেলাইট** – এটি আংশিক সত্য, তাই ফাঁদ। Starlink একটিমাত্র স্যাটেলাইট নয়; এটি হাজার হাজার স্যাটেলাইটের একটি **নেটওয়ার্ক বা কনস্টেলেশন** (constellation), আর সেই নেটওয়ার্ক দিয়ে যে প্রতিষ্ঠান ইন্টারনেট বিক্রি করে সেটিই Starlink। প্রশ্নে "Starlink একটি-" বলতে এর পরিচয় জানতে চাওয়া হয়েছে, আর সেই পরিচয় হলো ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান।

   **পরীক্ষার জন্য মনে রাখুন**

   | বিষয় | তথ্য |
   |---|---|
   | মালিক প্রতিষ্ঠান | SpaceX (প্রতিষ্ঠাতা ইলন মাস্ক) |
   | ধরন | স্যাটেলাইট-ভিত্তিক ইন্টারনেট সেবাদানকারী (ISP) |
   | কক্ষপথ | LEO (Low Earth Orbit), প্রায় ৫৫০ কিমি |
   | প্রথম স্যাটেলাইট উৎক্ষেপণ | মে ২০১৯ (প্রথম ৬০টি) |
   | বাংলাদেশে লাইসেন্স (BTRC) | ২৯ এপ্রিল ২০২৫ |
   | বাংলাদেশে সেবা শুরু | ২০ মে ২০২৫ |

   - তুলনা: **বঙ্গবন্ধু স্যাটেলাইট-১** (বর্তমান নাম **বাংলাদেশ স্যাটেলাইট-১**) একটি **GEO** (ভূস্থির, প্রায় ৩৫,৭৮৬ কিমি উঁচু) যোগাযোগ স্যাটেলাইট; তাই এর latency অনেক বেশি (প্রায় ৫০০ মিলিসেকেন্ডের বেশি)।
   - Starlink-এর মতো অন্যান্য LEO স্যাটেলাইট ইন্টারনেট প্রকল্প: Amazon-এর **Project Kuiper**, **OneWeb** (Eutelsat OneWeb)।

   </blockquote>
   </details>

   answer: b — Fax  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. Fax.** A fax machine is a stand-alone device that scans a page and sends it over the telephone line, so it needs no computer at all.

   A *fax* (facsimile) machine combines three parts in one box: a scanner, a modem and a printer. The sender's machine scans the paper into an image, the modem turns that image into audio tones, and the tones travel through the ordinary telephone network. The receiving fax machine turns the tones back into the image and prints it. The whole job is done by the two fax machines and the phone line.

   **Why the other options are wrong**
   - **a. E-mail:** needs a computer or smartphone and an internet connection to write, send and read messages.
   - **c. Webinar:** a seminar held over the web; it runs on computers connected to the internet.
   - **d. Video conferencing:** needs computers (or dedicated computer-based systems) to capture, compress and send video.

   **Remember for the exam**
   - Fax works over the PSTN (Public Switched Telephone Network).
   - Most fax machines are *Group 3* (ITU-T T.4 / T.30), sending a page in about 6–15 seconds, usually at 9600–14400 bps.
   - Group 4 fax works over digital ISDN lines at 64 kbps.

   </blockquote>
   </details>

66. **Answer the following short questions: 5*2=10 \*\*(Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025) \*\*** *[BTBX 242]*  
   a. What is API?  
   b. What is the port number of DNS?  
   c. Why is NAND called a universal gate?  
   d. What is the private IP address range for Class B? e. Which protocol is used to send mail?

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   This is a short-answer question with five parts and no options, so there is no single letter answer. Each part is answered below.

   **a. What is API?**
   An *API (Application Programming Interface)* is a set of rules and functions that lets one program ask another program for data or a service. For example, a weather app uses a weather service's API to get today's forecast. The app does not need to know how the service works inside; it only calls the API.

   **b. What is the port number of DNS?**
   DNS (Domain Name System) uses **port 53**. It normally uses UDP for quick name lookups and TCP for large replies and zone transfers.

   **c. Why is NAND called a universal gate?**
   A *universal gate* is a gate from which every other logic gate can be built. NAND can make all three basic gates:
   - **NOT:** join both inputs of one NAND gate: NAND(A, A) = A'.
   - **AND:** a NAND followed by a NOT made from NAND: (AB)'' = AB.
   - **OR:** invert A and B with NAND-NOTs, then NAND them: (A'B')' = A + B.
   Since AND, OR and NOT can build any Boolean function, NAND alone can build any circuit. NOR is the other universal gate.

   **d. Private IP address range for Class B?**
   **172.16.0.0 to 172.31.255.255** (172.16.0.0/12), as defined in RFC 1918.

   **e. Which protocol is used to send mail?**
   **SMTP (Simple Mail Transfer Protocol)**, port 25 (587 for submission). POP3 (port 110) and IMAP (port 143) are used to *receive* mail.

   **Remember for the exam**

   | Private range | Class | CIDR |
   |---|---|---|
   | 10.0.0.0 – 10.255.255.255 | A | /8 |
   | 172.16.0.0 – 172.31.255.255 | B | /12 |
   | 192.168.0.0 – 192.168.255.255 | C | /16 |

   - Other ports: HTTP 80, HTTPS 443, FTP 20/21, SSH 22, Telnet 23, DHCP 67/68.

   </blockquote>
   </details>

67. **Which protocol is used to find the MAC address from a given IP address?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. DHCP  
   B. ARP  
   C. DNS  
   D. RARP

   answer: B — ARP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) ARP.** ARP (Address Resolution Protocol, RFC 826) finds the MAC address of a device when you already know its IPv4 address.

   Every device has two addresses. The *IP address* is a logical address used to route data across networks, like a postal address. The *MAC address* (Media Access Control) is a 48-bit hardware address burned into the network card, like a person's national ID number. On a local network, Ethernet frames are delivered by MAC address, so before a PC can send a packet to 192.168.1.20 it must learn that machine's MAC. ARP does this in two steps:
   - **ARP request** – broadcast to everyone on the LAN (destination MAC `FF:FF:FF:FF:FF:FF`): "Who has 192.168.1.20? Tell 192.168.1.10."
   - **ARP reply** – sent as unicast by the owner only: "192.168.1.20 is at `AA:BB:CC:11:22:33`."

   The answer is saved in the **ARP cache** (a short-term table) so the question is not asked again for every packet. You can see it with `arp -a`.

   ![ARP request and ARP reply packets between Host A and Host B, showing sender and target MAC and IP fields](images/computer-networks-arp-request-reply-packets.webp)
   *Notice that the target MAC in the request is all zeros (unknown), and the reply fills it in.*
   *Image: GeeksforGeeks*

   **Why the other options are wrong:**
   - **A) DHCP** – Dynamic Host Configuration Protocol automatically gives a device its IP address, subnet mask, gateway and DNS server (UDP ports 67/68).
   - **C) DNS** – Domain Name System turns a domain name into an IP address (port 53). Name → IP, not IP → MAC.
   - **D) RARP** – Reverse ARP does the opposite: MAC → IP. It was used by diskless computers and is now obsolete, replaced by BOOTP and DHCP.

   **Remember for the exam**

   | Protocol | Converts | Notes |
   |---|---|---|
   | ARP | IP → MAC | Request broadcast, reply unicast |
   | RARP | MAC → IP | Obsolete (RFC 903) |
   | InARP (Inverse ARP) | DLCI → IP | Used in Frame Relay |
   | Proxy ARP | Router answers for hosts on another network | |
   | Gratuitous ARP | Host announces its own IP-MAC | Detects IP conflicts, updates caches |
   | DNS | Name → IP | Port 53 |
   | NDP | IPv6 → MAC | Replaces ARP in IPv6 |

   - ARP works between Layer 2 and Layer 3; most books place it at the **network layer** (some say data link layer). In TCP/IP it is part of the Internet/Link layer.
   - ARP is only used inside one LAN. To reach another network, the PC asks ARP for the **default gateway's** MAC.
   - ARP has no authentication, which allows **ARP spoofing/poisoning** (a man-in-the-middle attack). Defence: Dynamic ARP Inspection (DAI), static ARP entries.
   - MAC address = 48 bits (6 bytes), written in hex; first 24 bits = OUI (manufacturer ID).
   - Ethernet type value for ARP: `0x0806` (IPv4 is `0x0800`).

   </blockquote>
   </details>

### Network Types & Topology (12)

1. **Which network topology connects all nodes to a central device (such as a switch or hub), where a single cable failure affects only that node?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 783]*  
   (a) Bus Topology  
   (b) Ring Topology  
   (c) Star Topology  
   (d) Mesh Topology

   answer: c — Star Topology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Star Topology.** In a star topology every device has its own cable to a central switch or hub, so if one cable breaks, only the device on that cable is cut off.

   A *network topology* is the layout of how devices are connected. In a *star topology*, each computer connects by a separate link to one central device. All traffic goes through that centre. Because every link is separate, a faulty cable or a faulty computer affects only itself, and the rest keep working. It is also easy to add or remove a device. The weak point is the central device: if the hub or switch fails, the whole network stops.

   ![Star topology: five devices, each joined by its own cable to one central hub or switch](images/computer-networks-star-topology.webp)
   *Figure: Star topology. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) Bus Topology:** all devices share one backbone cable; if the backbone breaks, the whole network fails.
   - **(b) Ring Topology:** each device links to two neighbours in a loop; one broken link or device can disrupt the ring (unless it is a dual ring).
   - **(d) Mesh Topology:** devices are linked directly to many others; there is no central device.

   **Remember for the exam**

   | Topology | Single point of failure | Cables for n devices |
   |---|---|---|
   | Bus | Backbone cable | 1 backbone + drop lines |
   | Star | Central hub/switch | n |
   | Ring | Any link (single ring) | n |
   | Full mesh | None | n(n-1)/2 |

   - Most modern Ethernet LANs are physically star-shaped.
   - Tree topology = several stars joined by a backbone.

   </blockquote>
   </details>

2. **Which one is an example of hybrid network?** *[BTRC Sub-Assistant Director (Technical) 2019 CMPCT 199 (ET: IBA)]*  
   A. LAN  
   B. RAN  
   C. WAN  
   D. TAN

   answer: C — WAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. WAN.** A Wide Area Network is usually built by joining many LANs and MANs through different technologies and media (fiber, leased lines, satellite, wireless), so it is the usual example of a hybrid network.

   A *hybrid network* is one that combines different network types, topologies or transmission technologies into one system. A typical company has a LAN in each office and links those offices through a WAN. The result mixes local high-speed networks with long-distance links run by service providers, often in a partial-mesh layout. The internet itself is the largest example: a WAN made of countless smaller networks of every kind.

   **Why the other options are wrong**
   - **A. LAN:** a single local network, usually one technology (e.g. Ethernet) in one building.
   - **B. RAN:** a *Regional Area Network* (or *Radio Access Network* in mobile systems); it is not the standard textbook example of a hybrid network.
   - **D. TAN:** a *Tiny Area Network*, a very small network of a few devices, such as in one room.

   **Remember for the exam**
   - Network sizes from small to large: PAN (about 10 m) < LAN (up to about 2 km) < MAN (city, 5–50 km) < WAN (country / world).
   - WAN technologies: leased lines, MPLS, Frame Relay, ATM, satellite.
   - A *hybrid topology* mixes two or more topologies, e.g. star-bus or star-ring.

   </blockquote>
   </details>

3. **What type of network provides access to the regional service providers and typically span distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) LAN  
   B) MAN  
   C) WAN  
   D) WLAN

   answer: C — WAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) WAN.** A Wide Area Network links networks across cities, regions or countries and is provided through regional and national service providers, so it covers distances well beyond 100 miles.

   A *WAN (Wide Area Network)* connects LANs that are geographically far apart. An organisation usually does not own the long-distance links; it leases them from telecom companies or Internet Service Providers. Examples are a bank connecting all its branches across the country, or the internet itself. WANs are slower and more error-prone than LANs because of the long distances and many devices on the path.

   ![Wide area network: several LANs in different cities joined through long-distance links](images/computer-networks-wide-area-network.webp)
   *Figure: A WAN connecting distant networks. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **A) LAN:** limited to a building or campus, up to about 2 km.
   - **B) MAN:** covers a city, about 5–50 km (roughly up to 30 miles), not hundreds of miles.
   - **D) WLAN:** a wireless LAN (Wi-Fi), with a range of only tens of metres.

   **Remember for the exam**

   | Type | Typical range | Example |
   |---|---|---|
   | PAN | About 10 m | Bluetooth headset |
   | LAN | Up to about 2 km | Office network |
   | MAN | 5–50 km | City cable TV network, DQDB |
   | WAN | Country / world | Internet, bank branch network |

   - The internet is the largest WAN.
   - WAN links: leased line, MPLS, satellite, Frame Relay.

   </blockquote>
   </details>

4. **Which one of the following is a private network based on public network?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 193 (ET: N/A)], [NPU PreliAna 488]*  
   (a) Local Area Network  
   (b) Virtual Private Network  
   (c) Storage Area Network  
   (d) Enterprise Private Network

   answer: b — Virtual Private Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Virtual Private Network.** A VPN creates a private, encrypted connection that runs over a public network such as the internet.

   A *VPN (Virtual Private Network)* builds a secure *tunnel* through the internet. Data is *encrypted* (scrambled so outsiders cannot read it) before it enters the tunnel and decrypted at the other end. So two offices, or a home worker and the office, can communicate as if they were on the same private network, without paying for dedicated private lines. It is "virtual" because the private network is created in software on top of public cables.

   ![VPN tunnel: encrypted data travels through a protected tunnel across the internet cloud between two endpoints](images/computer-network-security-vpn-tunnel.webp)
   *Figure: A VPN tunnel through the internet. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) Local Area Network:** a private network inside one building, using the organisation's own cables, not the public network.
   - **(c) Storage Area Network:** a dedicated high-speed network that connects servers to storage devices.
   - **(d) Enterprise Private Network:** a company's own private network, often on its own or leased lines; it is not defined as being built on a public network.

   **Remember for the exam**
   - VPN protocols: IPsec, SSL/TLS (OpenVPN), PPTP (old, weak), L2TP (used with IPsec), WireGuard.
   - *Site-to-site VPN* links two offices; *remote-access VPN* links one user to the office.
   - Tunnelling = wrapping one packet inside another.
   - IPsec works at the network layer.

   </blockquote>
   </details>

5. **Extranet allows-** *[Sonali & Janata Bank Assistant Programmer 2018 CMPCT 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 NPU PreliAna 485]*  
   A) insiders only  
   B) authorized outsides only  
   C) all outside  
   D) both inside and authentic outsides

   answer: D — both inside and authentic outsides  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) both inside and authentic outsides.** An extranet gives access to the organisation's own staff and also to selected outside parties who have been authorised, such as suppliers and business partners.

   An *intranet* is a private network that uses internet technology (web pages, e-mail) but is open only to people inside an organisation. An *extranet* extends part of that intranet to trusted outsiders. For example, a company may let its suppliers log in to check orders and stock. Access is controlled by user names, passwords and encryption, so only approved outsiders get in, while employees still use it too.

   **Why the other options are wrong**
   - **A) insiders only:** that describes an *intranet*.
   - **B) authorized outsiders only:** employees of the organisation also use the extranet, so "only outsiders" is wrong.
   - **C) all outside:** open access for everyone describes the public *internet*, not an extranet.

   **Remember for the exam**

   | Network | Who can access |
   |---|---|
   | Internet | Everyone (public) |
   | Intranet | Only the organisation's members |
   | Extranet | Members + authorised outsiders (partners, suppliers, customers) |

   - Extranets are often protected by firewalls and VPNs.
   - Example uses: supply-chain portals, B2B ordering systems.

   </blockquote>
   </details>

6. **Distributed Queue Dual Bus is a standard for------** *[Combined Bank Maintenance Engineer 2018 CMPCT 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1026]*  
   A) MAN  
   B) LAN  
   C) WAN  
   D) Wireless LAN

   answer: A — MAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) MAN.** Distributed Queue Dual Bus (DQDB) is the IEEE 802.6 standard, designed for Metropolitan Area Networks.

   A *MAN (Metropolitan Area Network)* covers a city or a group of nearby towns, roughly 5–50 km. *DQDB* uses **two buses** (cables) that carry data in opposite directions. Every station is connected to both buses. To send, a station places a request on one bus, and stations upstream let empty slots pass on the other bus. This forms a *distributed queue*: each station knows its place in line, so access is fair across the whole city-wide network. DQDB was used for services such as SMDS at speeds like 44.736 Mbps (DS3) and about 150 Mbps on fiber.

   ![Metropolitan area network linking office, residential, college and government buildings across a city](images/computer-networks-metropolitan-area-network.webp)
   *Figure: A metropolitan area network. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **B) LAN:** LAN standards are IEEE 802.3 (Ethernet) and 802.5 (Token Ring).
   - **C) WAN:** WANs use technologies such as Frame Relay, ATM and MPLS, not IEEE 802.6.
   - **D) Wireless LAN:** its standard is IEEE 802.11 (Wi-Fi).

   **Remember for the exam**

   | IEEE standard | Network |
   |---|---|
   | 802.3 | Ethernet LAN |
   | 802.5 | Token Ring |
   | 802.6 | DQDB MAN |
   | 802.11 | Wireless LAN (Wi-Fi) |
   | 802.15 | Wireless PAN (Bluetooth) |
   | 802.16 | WiMAX (wireless MAN) |

   </blockquote>
   </details>

7. **Distributed Queue Dual Bus is a standard for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) MAN  
   B) WAN  
   C) Wireless LAN  
   D) PAN

   answer: A — MAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) MAN.** Distributed Queue Dual Bus (DQDB) is defined in IEEE 802.6, the standard for Metropolitan Area Networks.

   *DQDB* uses two one-way buses running in opposite directions, with every station attached to both. A station that wants to send puts a request on the reverse bus; upstream stations then leave empty slots for it on the forward bus. In this way all stations share one *distributed queue* and get fair access. This design works over city-sized distances (tens of kilometres), which is exactly the range of a *MAN* (Metropolitan Area Network, about 5–50 km).

   **Why the other options are wrong**
   - **B) WAN:** WANs cover countries or the world and use technologies such as ATM, Frame Relay and MPLS.
   - **C) Wireless LAN:** defined by IEEE 802.11 (Wi-Fi).
   - **D) PAN:** a personal network of about 10 m, e.g. Bluetooth (IEEE 802.15).

   **Remember for the exam**
   - DQDB = IEEE 802.6 = MAN.
   - DQDB carried the SMDS (Switched Multimegabit Data Service) at DS3 speed (44.736 Mbps).
   - Other MAN technologies: FDDI (fiber ring, 100 Mbps), Metro Ethernet, WiMAX (IEEE 802.16).
   - Ethernet = 802.3; Token Bus = 802.4; Token Ring = 802.5.

   </blockquote>
   </details>

8. **A network that requires human intervention of route signals is called a-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)]*  
   A) T-switched network  
   B) Bus network  
   C) Ring network  
   D) Star network

   answer: A — T-switched network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) T-switched network.** In the standard answer key, a network in which a human operator has to connect the circuits by hand to route the signal is called a T-switched network.

   In early telephone systems, a call did not go through automatically. An operator at a switchboard plugged cables into sockets to connect the caller to the person being called. Because routing needed this *human intervention*, such a network is called a manually switched (T-switched) network. Today, routing is done automatically by switches and routers.

   **Why the other options are wrong**
   - **B) Bus network:** all devices share one cable; signals reach every device without any manual routing.
   - **C) Ring network:** data passes automatically from one device to the next around the loop.
   - **D) Star network:** a central hub or switch forwards data automatically.

   **Remember for the exam**
   - *Circuit switching*: a dedicated path is set up before talking (telephone network).
   - *Packet switching*: data is split into packets that travel independently (internet).
   - *Message switching*: whole messages are stored and forwarded (old telegraph).
   - Bus, ring, star and mesh are *topologies* (physical layouts), not switching methods.

   </blockquote>
   </details>

9. **A communication network which is used by large organizations over regional, national or global area is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)]*  
   A) LAN  
   B) WAN  
   C) MAN  
   D) Intranet

   answer: B — WAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) WAN.** A Wide Area Network is used by large organisations to connect their offices across a region, a country or the whole world.

   A *WAN* spans a large geographic area. Since a company cannot lay its own cables across a country, it leases links from telecom companies and ISPs. A bank joining all its branches to the head office, or a multinational company linking offices in different countries, uses a WAN. The internet is the biggest WAN of all.

   **Why the other options are wrong**
   - **A) LAN:** covers one building or campus, up to about 2 km.
   - **C) MAN:** covers one city or metropolitan area, about 5–50 km, not national or global areas.
   - **D) Intranet:** a private network service that uses internet technology inside an organisation; it describes *who* can use it, not how large an area it covers.

   **Remember for the exam**
   - Order by size: PAN < LAN < MAN < WAN.
   - WAN: lowest speed of the three and highest error rate; often owned by many parties.
   - WAN technologies: leased line, MPLS, Frame Relay, ATM, satellite, VSAT.
   - Example: Bangladesh Bank's network linking branches in different districts is a WAN.

   </blockquote>
   </details>

10. **Whole network will break if node is defect in which network topology?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 245 (ET: N/A)]*  
   A) Star  
   B) Bus  
   C) Mesh  
   D) Hybrid

   answer: A — Star  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Star.** The question means the *central* node: in a star topology every device talks through one central hub or switch, so if that central node is defective, the whole network breaks down.

   In a *star topology*, each computer has its own cable to a central device. All messages pass through that centre. If an ordinary computer fails, only that computer is lost. But the central hub or switch is a *single point of failure*: when it fails, no computer can reach any other. The same exam question appears in the Nipu bhai book as "if the central node is defective", with the answer Star.

   A *bus topology* is different. There is no central node; all devices hang off one shared backbone cable. A bus fails completely when the *cable* breaks, not when a node is defective.

   ![Bus topology: four nodes attached by drop lines to one backbone coaxial cable with terminators at both ends](images/computer-networks-bus-topology.webp)
   *Figure: Bus topology – the weak point is the backbone cable, not a node. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **B) Bus:** a faulty node does not stop the others; only a break in the backbone cable does.
   - **C) Mesh:** many alternative paths exist, so one failed node does not break the network.
   - **D) Hybrid:** combines topologies; failure of one part usually affects only that part.

   **Remember for the exam**
   - Star: central device failure = whole network down; one cable failure = one node down.
   - Bus: backbone failure = whole network down; needs terminators at both ends.
   - Ring: in a single ring, one broken node or link can stop the ring.
   - Mesh: most fault tolerant; needs n(n-1)/2 links.

   </blockquote>
   </details>

11. **In which network topology will the whole network break down if the central node is defective?** *[Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1045]*  
   (a) Star  
   (b) Bus  
   (c) Mesh  
   (d) Hybrid

   answer: a — Star  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Star.** In a star topology every node is connected to one central node (hub or switch), so if that central node fails, the whole network goes down.

   A *star topology* gives each computer its own link to a central device, and all traffic passes through it. This makes the network easy to install, manage and troubleshoot: a bad cable or a bad computer affects only itself. However, the central device is a *single point of failure*. If it breaks, every computer loses contact with every other computer.

   **Why the other options are wrong**
   - **(b) Bus:** there is no central node; the critical part is the shared backbone cable.
   - **(c) Mesh:** each node has many paths to others, so losing one node does not break the network.
   - **(d) Hybrid:** a mix of topologies; a failure usually affects only one section.

   **Remember for the exam**

   | Topology | What brings the whole network down? |
   |---|---|
   | Star | Central hub/switch fails |
   | Bus | Backbone cable breaks |
   | Ring (single) | Any node or link fails |
   | Tree | Backbone or root hub fails |
   | Mesh | Practically nothing single |

   - Star needs n cables for n devices; full mesh needs n(n-1)/2.
   - Hub sends data to all ports; switch sends only to the right port (using MAC addresses).

   </blockquote>
   </details>

12. **Which one is false with respect to a VLAN?** *[49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 827]*  
   (a) Provides a logical separation on Layer 2  
   (b) Improves security  
   (c) VLAN tag can distinguish traffic  
   (d) Increases network management complexity

   answer: d — Increases network management complexity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Increases network management complexity.** VLANs are used mainly to *simplify* network management, so this statement is the false one.

   A *VLAN (Virtual LAN)* splits one physical switch, or a group of switches, into several separate logical networks. Computers in the same VLAN behave as if they were on their own LAN, even if they sit on different floors. Each VLAN is its own *broadcast domain* (broadcasts stay inside it). An administrator can move a user to another department's network just by changing a port setting in software, without rewiring. That is why VLANs are taught as a way to make management easier and more flexible. (Setting VLANs up does need careful planning, but their purpose is to reduce management work, not increase it.)

   **Why the other options are true (so not the answer)**
   - **(a) Provides a logical separation on Layer 2:** true; VLANs separate traffic at the data link layer.
   - **(b) Improves security:** true; sensitive groups (e.g. accounts) are isolated from others.
   - **(c) VLAN tag can distinguish traffic:** true; the IEEE 802.1Q tag marks which VLAN a frame belongs to.

   **Remember for the exam**
   - Tagging standard: IEEE 802.1Q; tag size 4 bytes; VLAN ID is 12 bits (0–4095; usable 1–4094).
   - Default VLAN: VLAN 1.
   - *Trunk port* carries many VLANs (tagged); *access port* carries one VLAN.
   - Communication between VLANs needs a router or a Layer 3 switch (inter-VLAN routing).
   - VLANs reduce the size of broadcast domains.

   </blockquote>
   </details>

## Network Devices & Configuration (63)

1. **Which device regenerates network signals to extend a transmission distance?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Router  
   B) Firewall  
   C) Repeater  
   D) Gateway

   answer: C — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Repeater.** A repeater receives a weak signal, regenerates it to its original strength and sends it on, so the signal can travel farther.

   Every signal loses strength as it moves through a cable. This loss is called **attenuation**. A UTP Ethernet cable, for example, can carry a usable signal only about 100 m. A **repeater** placed on the line rebuilds the original bit pattern and transmits it again at full strength. It works at the **Physical layer (Layer 1)** of the OSI model, so it only deals with bits and does not read any address.

   ![A repeater between two computers: weak signal comes in, a full-strength signal goes out](images/computer-networks-repeater-signal-regeneration.jpg)
   *Figure: A repeater restores a weak signal so it can travel farther. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **A) Router** – forwards packets between different networks using IP addresses (Layer 3).
   - **B) Firewall** – filters traffic for security; it does not boost signals.
   - **D) Gateway** – connects networks that use different protocols and translates between them.

   **Remember for the exam**
   - Repeater = 2-port, Layer 1; **Hub** = multiport repeater.
   - A repeater does not filter traffic and does not break collision domains.
   - Repeater *regenerates* the signal; a plain amplifier boosts noise too.

   </blockquote>
   </details>

2. **Which device primarily forwards packets between different IP networks?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 768]*  
   (a) Hub  
   (b) Router  
   (c) SNMP  
   (d) DHCP

   answer: b — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Router.** A router connects different IP networks and forwards each packet toward its destination using the destination IP address and its routing table.

   A **router** works at the **Network layer (Layer 3)**. When a packet arrives, the router reads the destination IP address, looks it up in its **routing table** (a list of known networks and the next hop to reach them), and sends the packet out of the best interface. This is how traffic moves from your home LAN to the internet, or between two branch networks of a bank.

   **Why the other options are wrong**
   - **(a) Hub** – a Layer 1 device that copies incoming bits to all ports; it knows nothing about IP networks.
   - **(c) SNMP** – Simple Network Management Protocol, used to monitor and manage devices; it is a protocol, not a device.
   - **(d) DHCP** – Dynamic Host Configuration Protocol, which gives IP addresses to hosts automatically; also a protocol.

   **Remember for the exam**

   | Device | Layer | Forwards using |
   |---|---|---|
   | Hub / Repeater | 1 | nothing (bits only) |
   | Switch / Bridge | 2 | MAC address |
   | Router | 3 | IP address |
   | Gateway | up to 7 | protocol translation |

   - A router breaks both collision and broadcast domains.
   - Routing tables are filled by static routes or dynamic protocols (RIP, OSPF, BGP).

   </blockquote>
   </details>

3. **Which technology distributes incoming requests across multiple servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 788]*  
   (a) ARP  
   (b) Load balancing  
   (c) Subnetting  
   (d) Encapsulation

   answer: b — Load balancing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Load balancing.** Load balancing spreads incoming client requests over several servers so that no single server is overloaded.

   A **load balancer** is a device or software that sits in front of a group of servers (a *server farm*). Clients send requests to the load balancer's address. It then passes each request to one of the healthy servers. This gives better speed, and if one server fails, the others keep the service running (**high availability**). It also checks server health and stops sending traffic to a dead server.

   Common methods:
   - **Round Robin** – servers take turns.
   - **Least Connections** – the server with the fewest active connections gets the next request.
   - **IP Hash** – the client's IP decides the server, so the same client goes to the same server.

   **Why the other options are wrong**
   - **(a) ARP** – Address Resolution Protocol, which finds the MAC address for an IP address.
   - **(c) Subnetting** – dividing one IP network into smaller networks.
   - **(d) Encapsulation** – adding headers to data as it moves down the protocol layers.

   **Remember for the exam**

   | Type | OSI layer | Decides using |
   |---|---|---|
   | L4 load balancer | Transport | IP address and port |
   | L7 load balancer | Application | URL, HTTP headers, cookies |

   - A reverse proxy (e.g., Nginx, HAProxy) often acts as the load balancer.

   </blockquote>
   </details>

4. **When using the command tcpdump -i eth0 -n "tcp port 80 and host 192.168.1.100" on a Linux server, what packet stream is captured?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 785]*  
   (a) All UDP and TCP traffic originating from host 192.168.1.100  
   (b) Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  
   (c) ICMP and TCP port 80 broadcast frames targeting interface eth0.  
   (d) All traffic from 192.168.1.100 except port 80 HTTP requests.

   answer: b — Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled.** Each part of the command narrows what is captured.

   ```bash
   tcpdump -i eth0 -n "tcp port 80 and host 192.168.1.100"
   ```

   **tcpdump** is a Linux command-line packet sniffer. It captures packets and prints a short line for each one. The text in quotes is a **capture filter** (BPF / pcap-filter syntax):

   - `-i eth0` – listen only on the interface named **eth0**.
   - `-n` – do **not** convert IP addresses and ports to names (no DNS lookups); show plain numbers.
   - `tcp port 80` – match TCP packets whose **source or destination** port is 80 (HTTP).
   - `host 192.168.1.100` – match packets whose **source or destination** IP is this host.
   - `and` – both conditions must be true.

   So only web (port 80) traffic to or from 192.168.1.100 is shown.

   **Why the other options are wrong**
   - **(a)** The filter says `tcp` only, so UDP is not captured, and it is limited to port 80.
   - **(c)** ICMP is not in the filter, and broadcast frames are not selected.
   - **(d)** The filter *includes* port 80; it does not exclude it (that would need `not port 80`).

   **Remember for the exam**
   - `src host` / `dst host` / `src port` / `dst port` limit the direction.
   - `-w file.pcap` saves packets; `-r file.pcap` reads them back; `-c 10` stops after 10 packets.
   - Wireshark is the graphical packet analyser that reads the same pcap files.

   </blockquote>
   </details>

5. **Which command-line tool provides active socket connections, listening ports, and routing tables on Linux/Windows hosts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) dig  
   (b) ipconfig  
   (c) netstat  
   (d) arp

   answer: c — netstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) netstat.** `netstat` (network statistics) lists active TCP/UDP connections, listening ports and the routing table, on both Windows and Linux.

   A **socket** is the combination of an IP address and a port that a program uses to talk on the network. `netstat` shows every open socket and its state, such as `LISTENING` (waiting for clients) or `ESTABLISHED` (connected). Useful options:

   - `netstat -a` – all connections and listening ports.
   - `netstat -n` – numbers instead of names.
   - `netstat -r` – the routing table (same as `route print` on Windows).
   - `netstat -an` / `netstat -tulpn` (Linux) – listening TCP/UDP ports with program names.

   On modern Linux, `ss` is the newer replacement for netstat.

   **Why the other options are wrong**
   - **(a) dig** – queries DNS servers for records (A, MX, NS ...).
   - **(b) ipconfig** – shows a Windows host's IP address, subnet mask and gateway.
   - **(d) arp** – shows or edits the IP-to-MAC address table (ARP cache).

   **Remember for the exam**

   | Command | Main job |
   |---|---|
   | ping | test reachability (ICMP echo) |
   | tracert / traceroute | show the path (hops) |
   | ipconfig / ifconfig / ip addr | show IP settings |
   | netstat / ss | connections, ports, routing table |
   | nslookup / dig | DNS lookup |
   | arp -a | ARP cache |

   </blockquote>
   </details>

6. **Which device supplies power and data through a single Ethernet cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) UPS  
   (b) PoE switch  
   (c) Modem only  
   (d) Patch panel

   answer: b — PoE switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) PoE switch.** A Power over Ethernet (PoE) switch sends electrical power and network data together over one Ethernet cable.

   **PoE** lets a single twisted-pair cable carry both data and DC power. The device that gives power is called **PSE** (Power Sourcing Equipment) — usually a PoE switch, or a *PoE injector* placed after a normal switch. The device that receives power is the **PD** (Powered Device), such as an IP camera, VoIP phone or wireless access point. Because no separate power socket is needed, these devices can be fitted on ceilings and walls easily.

   **Why the other options are wrong**
   - **(a) UPS** – Uninterruptible Power Supply; it gives backup power, not network data.
   - **(c) Modem only** – converts digital and analog signals for the ISP link; it does not power devices.
   - **(d) Patch panel** – a passive panel where cables are terminated; it has no power or switching.

   **Remember for the exam**

   | Standard | Name | Power at PSE port |
   |---|---|---|
   | IEEE 802.3af | PoE | 15.4 W |
   | IEEE 802.3at | PoE+ | 30 W |
   | IEEE 802.3bt | PoE++ (Type 3 / 4) | 60 W / 100 W |

   - Normal PoE reach is the Ethernet limit: 100 m.

   </blockquote>
   </details>

7. **Which switching technology breaks loops in Ethernet networks at Layer 2?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) Border Gateway Protocol (BGP)  
   (b) Spanning Tree Protocol (STP)  
   (c) Open Shortest Path Find (OSPF)  
   (d) Virtual Local Area Network (VLAN)

   answer: b — Spanning Tree Protocol (STP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Spanning Tree Protocol (STP).** STP stops switching loops in a Layer 2 Ethernet network by blocking extra (redundant) links while keeping them ready as backups.

   Network designers add extra links between switches so the network survives a cable failure. But Ethernet frames have no TTL field, so a loop lets a broadcast frame circle forever. This causes a **broadcast storm**, unstable MAC address tables and duplicate frames. **STP (IEEE 802.1D)** fixes this:

   - Switches exchange **BPDUs** (Bridge Protocol Data Units).
   - The switch with the lowest **Bridge ID** (priority + MAC) becomes the **root bridge**.
   - Every other switch picks its best path to the root; ports on redundant paths are put in the **blocking** state.
   - If an active link fails, a blocked port moves to forwarding.

   ![Three switches exchange BPDUs; the switch with the lowest Bridge ID, SW1, is elected the root switch](images/computer-networks-stp-root-switch-election.png)
   *Figure: Root switch election in STP. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) BGP** – Layer 3 routing protocol between autonomous systems on the internet.
   - **(c) OSPF** – Layer 3 link-state routing protocol inside one organisation (the full name is *Open Shortest Path First*).
   - **(d) VLAN** – splits one switch into separate broadcast domains; it does not remove loops.

   **Remember for the exam**
   - STP port states: Blocking → Listening → Learning → Forwarding (plus Disabled).
   - RSTP = IEEE 802.1w (fast convergence); MSTP = IEEE 802.1s.
   - Default bridge priority = 32768.

   </blockquote>
   </details>

8. **An engineer needs to configure an access list (ACL) to block standard web traffic (HTTP) targeting a specific web server host at 172.16.1.50. Which statement represents a valid extended ACL rule syntax?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 795]*  
   (a) access-list 10 deny host 172.16.1.50 eq 80  
   (b) access-list 101 deny tep any host 172.16.1.50 eq 80  
   (c) access-list 101 block http host 172.16.1.50  
   (d) access-list 10 deny tcp host 172.16.1.50 any port 80

   answer: b — access-list 101 deny tep any host 172.16.1.50 eq 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) access-list 101 deny tcp any host 172.16.1.50 eq 80.** (The printed "tep" is a typo for "tcp".) It uses an extended ACL number, names the protocol, gives source and destination, and matches destination port 80.

   An **ACL (Access Control List)** on a Cisco router is a list of permit/deny rules checked from top to bottom. There are two main kinds:

   - **Standard ACL (1–99, 1300–1999)** – checks only the **source IP address**.
   - **Extended ACL (100–199, 2000–2699)** – checks protocol, source IP, destination IP and port numbers.

   Blocking web traffic to one server needs the destination and the port, so an extended ACL is required. Its syntax is:

   ```text
   access-list <100-199> {permit|deny} <protocol> <source> <destination> [eq <port>]
   access-list 101 deny   tcp any host 172.16.1.50 eq 80
   access-list 101 permit ip  any any
   ```

   Here `any` = any source, `host 172.16.1.50` = exactly that destination, `eq 80` = port equal to 80 (HTTP).

   **Why the other options are wrong**
   - **(a)** Number 10 is a standard ACL, which cannot match ports or destinations.
   - **(c)** `block` and `http` are not valid keywords; Cisco uses `deny` and `tcp ... eq 80` (or `eq www`).
   - **(d)** Number 10 is standard; also the server is put as the *source*, and `port 80` is not valid syntax.

   **Remember for the exam**
   - Every ACL ends with an invisible **implicit deny any**.
   - Put extended ACLs close to the **source**, standard ACLs close to the **destination**.
   - Apply with `ip access-group 101 in|out` on an interface.

   </blockquote>
   </details>

9. **Which network device connects multiple computers within a Local Area Network (LAN)?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 441], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 804]*  
   (a) Modem  
   (b) Switch  
   (c) Scanner  
   (d) Printer

   answer: b — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Switch.** A switch connects many computers inside one LAN and sends each frame only to the port where the destination computer is.

   A **LAN (Local Area Network)** links devices in one building or office. A **switch** is the central box that all LAN cables plug into. It learns the **MAC address** (the hardware address of each network card) seen on each port and stores it in a **MAC address table**. When a frame arrives, it forwards it only to the right port. This is faster and more private than a hub, which repeats everything to every port.

   **Why the other options are wrong**
   - **(a) Modem** – connects the network to the ISP by converting digital and analog signals; it does not join many LAN computers.
   - **(c) Scanner** – an input device that copies paper documents into a computer.
   - **(d) Printer** – an output device.

   **Remember for the exam**
   - Switch = Layer 2 (Data Link), uses MAC addresses.
   - Each switch port is a separate collision domain.
   - A Layer 3 switch can also route between VLANs.

   </blockquote>
   </details>

10. **Which command is used to find the MAC (Physical) address of a computer in Windows?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 804]*  
   (a) ping  
   (b) tracert  
   (c) ipconfig /all  
   (d) nslookup

   answer: c — ipconfig /all  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ipconfig /all.** On Windows, `ipconfig /all` shows the full network settings of every adapter, including the **Physical Address**, which is the MAC address.

   A **MAC address** is the 48-bit hardware address burned into a network card, written as six hex pairs such as `00-1A-2B-3C-4D-5E`. Plain `ipconfig` shows only the IP address, subnet mask and default gateway. Adding `/all` also shows the MAC address, DHCP server, lease times and DNS servers. Another Windows command, `getmac`, shows only MAC addresses.

   **Why the other options are wrong**
   - **(a) ping** – tests whether a host can be reached.
   - **(b) tracert** – shows the routers (hops) on the path to a host.
   - **(d) nslookup** – asks a DNS server for a name's IP address.

   **Remember for the exam**

   | Command | Purpose |
   |---|---|
   | ipconfig /release | give up the DHCP address |
   | ipconfig /renew | get a new DHCP address |
   | ipconfig /flushdns | clear the DNS cache |
   | getmac | show MAC addresses |
   | ifconfig / ip link (Linux) | show interfaces and MAC |

   </blockquote>
   </details>

11. **Which command is used to test connectivity between devices?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) ipconfig  
   (b) ping  
   (c) tracert  
   (d) nslookup

   answer: b — ping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ping.** `ping` checks whether another device can be reached by sending it ICMP Echo Request messages and waiting for Echo Reply messages.

   **ICMP** (Internet Control Message Protocol) is a helper protocol of IP used for error and test messages. When you type `ping 8.8.8.8`, your computer sends small Echo Requests. If the target answers with Echo Replies, the two devices are connected. `ping` also reports the **round-trip time (RTT)** in milliseconds, the **TTL** of the reply and the percentage of **packet loss**.

   **Why the other options are wrong**
   - **(a) ipconfig** – only shows the local IP settings.
   - **(c) tracert** – shows the path (each router hop); it is used after ping when you need to find *where* the problem is.
   - **(d) nslookup** – looks up DNS names.

   **Remember for the exam**
   - ICMP Echo Request = type 8, Echo Reply = type 0.
   - `ping 127.0.0.1` (loopback) tests your own TCP/IP stack.
   - Windows sends 4 pings by default; Linux keeps going until Ctrl+C (`-c` sets a count).
   - ICMP works at the Network layer and has no port numbers.

   </blockquote>
   </details>

12. **Which is a Layer 2 Device?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 822]*  
   (a) Router  
   (b) Switch  
   (c) Gateway  
   (d) Repeater

   answer: b — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Switch.** A switch works at Layer 2, the Data Link layer, because it forwards frames using MAC addresses.

   The **Data Link layer** handles delivery of frames between devices on the same network using hardware (MAC) addresses. A **switch** reads the destination MAC address in each frame, checks its MAC table and sends the frame out of the correct port. A **bridge** also works at Layer 2.

   **Why the other options are wrong**
   - **(a) Router** – Layer 3 (Network); it uses IP addresses.
   - **(c) Gateway** – can work up to Layer 7; it translates between different protocols.
   - **(d) Repeater** – Layer 1 (Physical); it only regenerates bits.

   **Remember for the exam**

   | OSI layer | Devices |
   |---|---|
   | 1 Physical | hub, repeater, cable, modem |
   | 2 Data Link | switch, bridge, NIC, access point |
   | 3 Network | router, Layer 3 switch |
   | 4–7 | gateway, firewall (application level) |

   - Layer 2 data unit = **frame**; Layer 3 = **packet**.

   </blockquote>
   </details>

13. **Which command is used to display the IP configuration on a Windows host?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 863]*  
   (a) ipconfig  
   (b) route print  
   (c) netstat  
   (d) tracert

   answer: a — ipconfig  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ipconfig.** `ipconfig` displays the IP configuration of a Windows computer: IPv4/IPv6 address, subnet mask and default gateway for each adapter.

   Every host on a TCP/IP network needs an **IP address** (its logical address), a **subnet mask** (which part of the address is the network) and a **default gateway** (the router used to reach other networks). Typing `ipconfig` in Command Prompt shows these values. `ipconfig /all` gives more detail, such as the MAC address, DHCP server and DNS servers.

   **Why the other options are wrong**
   - **(b) route print** – shows the computer's routing table, not its IP settings.
   - **(c) netstat** – shows active connections and listening ports.
   - **(d) tracert** – shows the path packets take to a destination.

   **Remember for the exam**

   | Windows | Linux equivalent |
   |---|---|
   | ipconfig | ifconfig / ip addr |
   | tracert | traceroute |
   | route print | route -n / ip route |
   | nslookup | nslookup / dig |
   | netstat | netstat / ss |

   </blockquote>
   </details>

14. **Which command is used to view active connections and ports?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 865]*  
   (a) netstat  
   (b) ping  
   (c) nslookup  
   (d) ipconfig

   answer: a — netstat  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) netstat.** `netstat` shows the computer's active network connections and the ports it is listening on.

   A **port** is a number (0–65535) that identifies a program on a host — for example, port 80 for HTTP and 443 for HTTPS. `netstat` lists each connection with its local address and port, remote address and port, and state (`LISTENING`, `ESTABLISHED`, `TIME_WAIT` ...). Administrators use it to see which services are open and to spot unknown connections.

   **Why the other options are wrong**
   - **(b) ping** – only tests whether a host is reachable.
   - **(c) nslookup** – queries DNS for a name's address.
   - **(d) ipconfig** – shows the local IP configuration.

   **Remember for the exam**
   - `netstat -a` all sockets, `-n` numeric, `-r` routing table, `-o` (Windows) / `-p` (Linux) process ID.
   - Well-known ports: 0–1023; registered: 1024–49151; dynamic: 49152–65535.

   </blockquote>
   </details>

15. **An administrator is troubleshooting network connectivity and would like to view the path that packets are taking from workstation A to server: 1. Which of the following command line tools is MOST appropriate to use?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)], [Officer (IT) 2026 Preliminary Exam NPU PreliAna 868]*  
   a. nslookup  
   b. route  
   c. traceroute  
   d. ping

   answer: c — traceroute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. traceroute.** traceroute lists every router (hop) a packet passes through on its way to the destination.

   traceroute sends probe packets with a growing **TTL** (Time To Live) value. TTL is a counter in the IP header; every router lowers it by 1 and drops the packet when it reaches 0, sending back an **ICMP Time Exceeded** message. The first probe has TTL = 1, so the first router replies; the next has TTL = 2, so the second router replies, and so on. In this way each hop reveals itself until the destination answers. The tool also shows the delay to each hop, so you can see where the path breaks or slows down. On Windows the command is `tracert`.

   ![A local host connected to a remote host through a chain of routers; traceroute discovers each router one hop at a time](images/computer-networks-traceroute-working.png)
   *Figure: The path traceroute discovers, hop by hop. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **a. nslookup** – resolves names through DNS; it shows no path.
   - **b. route** – shows or edits the local routing table, not the real path.
   - **d. ping** – tells only whether the server is reachable, not which routers are in between.

   **Remember for the exam**
   - Linux `traceroute` sends UDP probes by default; Windows `tracert` uses ICMP Echo.
   - A `*` means a hop did not reply in time.
   - `pathping` (Windows) = ping + tracert combined.

   </blockquote>
   </details>

16. **Which of the following network devices extends the transmission distance by amplifying signals between segments of the same type?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 880]*  
   (a) Bridge  
   (b) Gateway  
   (c) Repeater  
   (d) Router

   answer: c — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Repeater.** A repeater takes a weakened signal, restores it and sends it on, so two cable segments of the same type can be joined into a longer one.

   Signals lose strength over distance (**attenuation**). A **repeater** works at the **Physical layer (Layer 1)**. It does not look at addresses; it simply rebuilds the bits and retransmits them at full strength. Strictly, a repeater *regenerates* the signal rather than just amplifying it — an amplifier would also boost the noise — but many textbooks loosely say "amplifies". Both sides must use the same type of network and media access method, because a repeater does no translation.

   **Why the other options are wrong**
   - **(a) Bridge** – Layer 2; it filters frames by MAC address and divides collision domains.
   - **(b) Gateway** – joins networks that use *different* protocols and translates between them.
   - **(d) Router** – Layer 3; it forwards packets between different networks by IP address.

   **Remember for the exam**
   - Classic 10BASE5 "5-4-3 rule": at most 5 segments, 4 repeaters, 3 populated segments.
   - Hub = multiport repeater.
   - Repeaters extend the same collision domain; they do not split it.

   </blockquote>
   </details>

17. **Which of the following network devices extends the communication range by regenerating signals?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 882]*  
   (a) Router  
   (b) Bridge  
   (c) Repeater  
   (d) Gateway

   answer: c — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Repeater.** A repeater regenerates a weak signal and retransmits it, so data can travel farther than one cable segment allows.

   When a signal travels along a cable or through the air, it fades and picks up noise. A **repeater** receives the weak signal, rebuilds the original clean pattern of 0s and 1s, and sends it out again at full strength. Because it handles only raw signals, it works at the **Physical layer (Layer 1)**. Wi-Fi range extenders do the same job for wireless signals.

   **Why the other options are wrong**
   - **(a) Router** – connects different networks and picks a route by IP address (Layer 3).
   - **(b) Bridge** – connects two LAN segments and filters frames by MAC address (Layer 2).
   - **(d) Gateway** – translates between networks using different protocols.

   **Remember for the exam**

   | Device | What it does | Layer |
   |---|---|---|
   | Repeater | regenerates the signal | 1 |
   | Hub | connects devices, repeats to all ports | 1 |
   | Bridge | filters frames between 2 segments | 2 |
   | Switch | forwards frames to the right port | 2 |
   | Router | connects different networks | 3 |

   </blockquote>
   </details>

18. **Which device operates at Layer 2 of OSI? [ কোন ডিভাইস OSI Layer 2-এ কাজ করে?]** *[Combined Bank Senior Officer (IT) 17.10.2025 BTBX 218]*  
   (a) Switch  
   (b) Hub  
   (c) Router  
   (d) Modem

   answer: a — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Switch.** A switch works at Layer 2 (Data Link layer) of the OSI model because it forwards frames using MAC addresses.

   The *OSI model* splits network communication into 7 layers. Layer 2, the *Data Link layer*, moves *frames* (data packets at this layer) between devices on the same local network, using the *MAC address* — the hardware address burned into each network card. A switch learns which MAC address sits on which port and sends each frame only to the right port, instead of to everyone.

   Why the other options are wrong:

   - **(b) Hub** — works at Layer 1 (Physical). It just repeats the electrical signal to every port and does not read addresses.
   - **(c) Router** — works at Layer 3 (Network). It forwards packets between different networks using IP addresses.
   - **(d) Modem** — works at Layer 1. It converts digital data to analog signals and back (modulation/demodulation).

   **Remember for the exam**

   | Device | OSI layer | Uses |
   |---|---|---|
   | Hub, Repeater, Modem | 1 – Physical | signals/bits |
   | Bridge, Switch | 2 – Data Link | MAC address |
   | Router | 3 – Network | IP address |
   | Layer-3 switch | 2 and 3 | MAC + IP |
   | Gateway | 4–7 (can work at all layers) | protocol conversion |

   - Switch: each port is a separate collision domain; hub: all ports share one collision domain.

   </blockquote>
   </details>

19. **Which command loads a new version of the Cisco IOS into a router** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)]*  
   a) copy flash ftp  
   b) copy ftp flash  
   c) copy flash tftp  
   d) copy tftp flash

   answer: d — copy tftp flash  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) copy tftp flash.** Cisco's `copy` command always runs as `copy <source> <destination>`. A new IOS image comes *from* a TFTP server and goes *into* the router's flash memory.

   **Cisco IOS** (Internetwork Operating System) is the software that runs on Cisco routers and switches. Its image file is stored in **flash memory**, a non-volatile memory that keeps data without power. To upgrade, an administrator puts the new image on a **TFTP server** (Trivial File Transfer Protocol, a simple file transfer service on UDP port 69) and runs:

   ```text
   Router# copy tftp flash
   Address or name of remote host []? 10.1.1.5
   Source filename []? c2900-universalk9-mz.SPA.bin
   Router# reload
   ```

   The router asks for the server address and file name, copies the image, and boots it after `reload`.

   **Why the other options are wrong**
   - **a) copy flash ftp** – copies *from* flash *to* an FTP server: a backup, not a load.
   - **b) copy ftp flash** – FTP is supported on many routers, but the classic exam answer is TFTP, the standard way to load IOS.
   - **c) copy flash tftp** – backs up the current IOS *to* the TFTP server.

   **Remember for the exam**
   - `copy running-config startup-config` – save the configuration to NVRAM.
   - `copy tftp running-config` – load a configuration from TFTP.
   - `show flash` – list files in flash; `show version` – IOS version.
   - Router memories: ROM (bootstrap), Flash (IOS), NVRAM (startup-config), RAM (running-config).

   </blockquote>
   </details>

20. **Which device converts digital to analog signal?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) Router  
   (b) Switch  
   (c) Modem  
   (d) Hub

   answer: c — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Modem.** A modem changes the computer's digital signal into an analog signal for the telephone or cable line, and changes it back at the other end.

   The word **modem** comes from **MOdulator–DEModulator**. **Modulation** means putting digital bits (0s and 1s) onto an analog carrier wave by changing its amplitude, frequency or phase. **Demodulation** is the reverse — reading the bits back from the wave. This was needed because telephone lines were designed to carry analog voice, not digital pulses. DSL and cable modems still connect homes to an ISP today.

   ![Computer data passes through a parallel-to-serial converter and a modem, travels over telephone lines as audio tones, and a modem at the other end turns it back into bits](images/computer-networks-modem-telephone-line-communication.png)
   *Figure: Data communication over telephone lines using modems. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) Router** – forwards packets between networks by IP address; it does not convert signals.
   - **(b) Switch** – forwards frames inside a LAN by MAC address.
   - **(d) Hub** – repeats digital signals to all ports.

   **Remember for the exam**
   - ASK, FSK, PSK and QAM are the main modulation methods.
   - Modem speed is measured in bps; *baud* = signal changes per second.
   - A **codec** does the opposite job: analog (voice) → digital.

   </blockquote>
   </details>

21. **নিচের কোনটি নেটওয়ার্ক ডিভাইস নয়? **Ans: Wi-Fi**** *[EGCB Assistant Engineer (ICT) 2022 CMPCT 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: Wi-Fi.** The question asks which one is *not* a network device. Wi-Fi is a wireless networking **technology** (the IEEE 802.11 family of standards), not a physical device.

   A **network device** is a piece of hardware that connects, forwards or manages traffic — for example a router, switch, hub, repeater, bridge, modem, access point or NIC. **Wi-Fi** is only the set of rules (a standard) that such devices follow to send data by radio waves. The hardware that uses Wi-Fi is a **wireless access point**, a wireless router or a Wi-Fi network card — those are devices; Wi-Fi itself is not.

   **Remember for the exam**

   | Wi-Fi standard | Name | Band |
   |---|---|---|
   | 802.11n | Wi-Fi 4 | 2.4 / 5 GHz |
   | 802.11ac | Wi-Fi 5 | 5 GHz |
   | 802.11ax | Wi-Fi 6 / 6E | 2.4 / 5 / 6 GHz |
   | 802.11be | Wi-Fi 7 | 2.4 / 5 / 6 GHz |

   - Bluetooth = IEEE 802.15.1; Ethernet = IEEE 802.3.

   </blockquote>
   </details>

22. **NIC Stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) Network Interface Card  
   b) Network Interface Circuit  
   c) Network Internal Card  
   d) Network Input Card

   answer: a — Network Interface Card  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) Network Interface Card.** A NIC is the hardware card (or chip) that connects a computer to a network.

   A **NIC** gives a computer its physical connection to a network, either through a cable (Ethernet port, RJ-45) or by radio (a Wi-Fi card). Each NIC has a unique 48-bit **MAC address** burned in by the maker. The NIC turns the computer's data into signals on the cable or air and back again. It is also called a *network adapter* or *LAN card*, and today it is usually built into the motherboard.

   **Why the other options are wrong**
   - **b) Network Interface Circuit** – not the standard expansion.
   - **c) Network Internal Card** – not a real term.
   - **d) Network Input Card** – not a real term; a NIC handles both input and output.

   **Remember for the exam**
   - NIC works at Layers 1 and 2 (Physical and Data Link).
   - MAC address = 48 bits: first 24 bits = OUI (maker ID), last 24 bits = device ID.
   - Common speeds: 100 Mbps, 1 Gbps, 10 Gbps.

   </blockquote>
   </details>

23. **Which of the following is a device that is used to connect a number of LANs?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 127 (ET: N/A)]*  
   a) Bridge  
   b) Switch  
   c) Router  
   d) Repeater

   answer: c — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Router.** A router is the device used to connect several LANs (and LANs to WANs), forwarding packets between them by IP address.

   Each LAN is its own network with its own IP range. A **router** has several interfaces, one on each network, and uses its **routing table** to decide where each packet should go. Because it works at **Layer 3**, it can join any number of LANs, even ones built with different technologies, and it keeps their broadcasts separate. This is why standard MCQ banks give "router" for "a device used to connect a number of LANs".

   **Why the other options are wrong**
   - **a) Bridge** – joins two segments of the *same* LAN by MAC address; the segments still form one network and one broadcast domain.
   - **b) Switch** – connects many *computers* inside one LAN, not many LANs.
   - **d) Repeater** – only regenerates the signal to extend one cable segment.

   **Remember for the exam**
   - Router breaks broadcast domains; switch and bridge do not (without VLANs).
   - Bridge = 2-port Layer 2 device; switch = multiport bridge.
   - Gateway = connects networks using *different protocols*.

   </blockquote>
   </details>

24. **A proxy server is used as the computer–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 128 (ET: N/A)]*  
   a) With external access  
   b) Acting as a backup  
   c) Performing file handling  
   d) Accessing user permissions

   answer: a — With external access  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) With external access.** A proxy server is the computer that has outside (internet) access and makes requests on behalf of the internal users.

   A **proxy server** sits between a private network and the internet. An internal computer sends its web request to the proxy; the proxy fetches the page from the outside server and passes the reply back. The outside world sees only the proxy's address, not the internal computers. A proxy can also **cache** pages (store copies so repeat requests are faster), **filter** sites and **log** usage. This kind, which serves clients, is a **forward proxy**. A **reverse proxy** sits in front of servers and receives requests from the internet for them.

   ![Forward proxy beside the clients and reverse proxy in front of the servers, with the internet between them](images/computer-network-security-forward-vs-reverse-proxy.webp)
   *Figure: A forward proxy works for clients; a reverse proxy sits in front of servers. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **b) Acting as a backup** – that is a backup server.
   - **c) Performing file handling** – that is a file server.
   - **d) Accessing user permissions** – that is an authentication / directory server (e.g., Active Directory).

   **Remember for the exam**
   - Common proxy port: 8080 (also 3128 for Squid).
   - Forward proxy hides clients; reverse proxy hides servers and can do load balancing.
   - A transparent proxy works without any client setup.

   </blockquote>
   </details>

25. **A single switch port is considered as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 937]*  
   (a) A separate unicast domain  
   (b) A separate broadcast domain  
   (c) A separate multicast domain  
   (d) A separate collision domain

   answer: d — A separate collision domain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A separate collision domain.** Each port of a switch is its own collision domain, so devices on different ports can send at the same time without colliding.

   A **collision domain** is the part of a network where two frames sent at the same time can crash into each other. On a **hub**, all ports share one collision domain, because the hub repeats every signal to every port. A **switch** forwards each frame only to the needed port and can run each port in full duplex, so every port becomes a separate collision domain. A **broadcast domain** is the area that a broadcast frame (sent to everyone) reaches. By default all ports of a switch are in **one** broadcast domain; only a **router** (or VLANs) splits broadcast domains.

   ![A router-bounded broadcast domain containing a switch whose every port is its own collision domain, and a hub whose PCs share one collision domain](images/computer-networks-collision-broadcast-domains.png)
   *Figure: Collision domains vs broadcast domain. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **(a) Separate unicast domain** – there is no such standard term.
   - **(b) Separate broadcast domain** – all switch ports (in one VLAN) share one broadcast domain.
   - **(c) Separate multicast domain** – not a standard term; multicast is flooded like broadcast unless snooping is used.

   **Remember for the exam**

   | Device | Collision domains | Broadcast domains |
   |---|---|---|
   | Hub / Repeater | 1 for all ports | 1 |
   | Switch / Bridge | 1 per port | 1 (per VLAN) |
   | Router | 1 per port | 1 per port |

   </blockquote>
   </details>

26. **An Ethernet LAN using the OSPF protocol with five attached routers can be called a _______ network.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 933]*  
   (a) Point-to-point  
   (b) Stub  
   (c) Transient  
   (d) Virtual

   answer: c — Transient  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Transient.** In OSPF, a network with several routers attached, such as an Ethernet LAN with five routers, is called a *transient* network, because traffic can enter through one router and leave through another.

   **OSPF** (Open Shortest Path First) is a link-state routing protocol. Each router describes its links to the others, and OSPF (as taught in Forouzan) defines four link types:

   - **Point-to-point** – a direct link between exactly two routers (e.g., a serial line).
   - **Transient** – a network with *several* routers attached (Ethernet, Token Ring). Data can pass *through* it. To avoid every router forming adjacencies with every other, one router is elected the **Designated Router (DR)**, with a **Backup DR (BDR)**.
   - **Stub** – a network connected to *only one* router; packets enter and leave through that same router.
   - **Virtual** – a logical link created by the administrator, for example to connect an area to the backbone (area 0) through another area.

   **Why the other options are wrong**
   - **(a) Point-to-point** – would connect only two routers, not five.
   - **(b) Stub** – has only one attached router.
   - **(d) Virtual** – a configured logical link, not a physical LAN.

   **Remember for the exam**
   - OSPF uses IP protocol 89 and Dijkstra's shortest-path algorithm; metric = cost.
   - DR/BDR election happens only on multi-access (transient) networks.
   - Cisco calls a transient network a *transit* network.

   </blockquote>
   </details>

27. **Which of the following statements is FALSE regarding a bridge?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. Bridge is a layer 3 device  
   b. Bridge reduces collision domain  
   c. Bridge is used to connect two or more LAN segments  
   d. Bridge reduces broadcast domain

   answer: a — Bridge is a layer 3 device  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Bridge is a layer 3 device.** This is false because a bridge works at **layer 2** (the Data Link layer), not layer 3.

   A **bridge** joins two or more LAN segments. It reads the **MAC address** (the hardware address burned into each network card) of every frame and decides whether the frame should cross to the other segment. Because it works with MAC addresses and frames, it is a layer-2 device. Layer 3 devices, such as routers, work with **IP addresses**.

   Why the other options are not the intended answer:

   - **(b) Bridge reduces collision domain** – true. Each side of a bridge is a separate *collision domain* (a group of devices whose signals can collide).
   - **(c) Bridge connects two or more LAN segments** – true. This is its main job.
   - **(d) Bridge reduces broadcast domain** – strictly, this is also false. A bridge forwards broadcast frames to all its ports, so the whole bridged network stays one *broadcast domain*. Only a router (or VLANs) splits it. The setter's key marks (a), because "layer 3" is the more obvious error.

   **Remember for the exam**

   | Device | OSI layer | Works with | Breaks collision domain? | Breaks broadcast domain? |
   |---|---|---|---|---|
   | Repeater / Hub | Layer 1 (Physical) | electrical signals / bits | No | No |
   | Bridge / Switch | Layer 2 (Data Link) | MAC address (frames) | Yes | No (unless VLANs) |
   | Router | Layer 3 (Network) | IP address (packets) | Yes | Yes |
   | Gateway | All layers, mostly 4–7 | protocol conversion | Yes | Yes |

   - A bridge is basically a switch with few ports; a switch is a "multiport bridge".
   - A **brouter** works as both bridge and router (layers 2 and 3).

   </blockquote>
   </details>

28. **Which of the following devices takes data sent from one network device and forward it to the destination node based on MAC address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a. Hub  
   b. Modem  
   c. Switch  
   d. Gateway

   answer: c — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Switch.** A switch reads the destination **MAC address** of each frame and sends the frame only to the port where that device is connected.

   A **switch** is a layer-2 (Data Link layer) device. It keeps a **MAC address table** (also called a CAM table) that maps each MAC address to a switch port. It builds this table by looking at the *source* MAC address of every frame it receives. When a frame arrives, the switch looks up the *destination* MAC address and forwards the frame out of the matching port only. If the address is not yet in the table, it floods the frame to all ports once.

   Why the other options are wrong:

   - **(a) Hub** – a layer-1 device. It does not read addresses; it repeats every signal to all ports.
   - **(b) Modem** – converts digital data to analog signals and back. It does not forward by MAC address.
   - **(d) Gateway** – connects networks that use different protocols and converts between them.

   **Remember for the exam**

   | Device | Forwards based on |
   |---|---|
   | Hub / Repeater | nothing – sends to all ports |
   | Switch / Bridge | MAC address |
   | Router | IP address |
   | Gateway | converts protocols |

   - MAC address = 48 bits (6 bytes), written like `00:1A:2B:3C:4D:5E`.
   - A switch is a "multiport bridge"; every port is its own collision domain.

   </blockquote>
   </details>

29. **Which layer 1 devices can be used to enlarge the area covered by a single LAN segment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 81 (ET: N/A)]*  
   a. Switch only  
   b. RF45 connector only  
   c. Switch and Hub  
   d. Hub and Repeater

   answer: d — Hub and Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Hub and Repeater.** Both work at layer 1 (the Physical layer) and regenerate the signal, so one LAN segment can reach farther.

   A signal gets weaker as it travels along a cable (this is called *attenuation*). A **repeater** receives the weak signal and sends it out again at full strength, so the cable run can be longer. A **hub** is a *multiport repeater*: whatever comes in on one port is regenerated and sent out of all the other ports. Neither device reads addresses, so all devices behind them stay in **one segment**, one collision domain and one broadcast domain.

   Why the other options are wrong:

   - **(a) Switch only** – a switch is a layer-2 device and it splits the network into many collision domains, so it does not just "enlarge one segment".
   - **(b) RJ45 connector only** – (printed "RF45") a connector is just a plug, not a device that extends coverage.
   - **(c) Switch and Hub** – the switch is layer 2, not layer 1.

   **Remember for the exam**

   - Layer 1 devices: repeater, hub, cable, connector (RJ45, BNC), media converter, transceiver.
   - Layer 2 devices: bridge, switch, NIC (works at layers 1 and 2).
   - Layer 3 devices: router, layer-3 switch.
   - 10Base-T Ethernet limit: 100 m per cable segment; old **5-4-3 rule** – at most 5 segments, 4 repeaters, 3 populated segments.

   </blockquote>
   </details>

30. **Using Loopbacks (plug) which task can be done from the given list?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1004]*  
   a) measuring voltage  
   b) Test serial and parallel port  
   c) Check series connectivity  
   d) Check resistivity

   answer: b — Test serial and parallel port  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Test serial and parallel port.** A loopback plug connects a port's transmit pins to its own receive pins, so the port can test itself.

   A **loopback plug** (also called a loopback adapter) is a small connector that is plugged into a port. Inside it, the wire that **sends** data is joined to the wire that **receives** data. Diagnostic software then sends test data out of the port. If the same data comes straight back, the port's hardware works. For an RS-232 serial port, for example, pin 2 (receive) is joined to pin 3 (transmit). Similar plugs exist for parallel ports and for Ethernet NIC ports.

   Why the other options are wrong:

   - **(a) Measuring voltage** – done with a *multimeter* (voltmeter).
   - **(c) Check series connectivity** – checking that a cable is continuous is done with a *cable tester* or the multimeter's continuity mode.
   - **(d) Check resistivity** – resistance is measured with an *ohmmeter* (multimeter).

   **Remember for the exam**

   | Tool | Used for |
   |---|---|
   | Loopback plug | testing a port (serial, parallel, NIC) by echoing its own output |
   | Cable tester | checking a cable's wires and pin-outs |
   | Multimeter | voltage, current, resistance, continuity |
   | Toner probe | tracing a cable through walls |
   | Crimper | fixing RJ45 connectors onto cable |

   - The *software* loopback address is `127.0.0.1` (IPv4) or `::1` (IPv6); `ping 127.0.0.1` tests the local TCP/IP stack.

   </blockquote>
   </details>

**Which one is the output of the above program?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 176 (ET: N/A)]*  
   ```c
   #include<stdio.h>
   struct Testnode {
   char x,yxz;
   }
   int main() {
   struct Testnode node1 = {'1','2','c+3'};
   struct Testnode node2 = &node1;
   printf("%c,%c",*((char*)node2+1),*((char*)node2+2));
   return 0;
   }
   ```
   a) 0, f  
   b) 0, c+3  
   c) ‘0’, ‘c+6’  
   d) ‘0’, ‘f’

   answer: a — 0, f  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   The embedded C program prints the characters at offset 1 and 2 of the struct. The value 'c'+3 is 99+3 = 102, which is the ASCII code for 'f'.

   </blockquote>
   </details>

31. **Which information is wrong for Switch?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 988]*  
   a) Stores MAC address table  
   b) Operates of Data Link Layer  
   c) Forward the packet to intendent computer  
   d) Has no memory

   answer: d — Has no memory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Has no memory.** This statement is wrong, because a switch does have memory: it stores the MAC address table and buffers frames.

   A **switch** is a layer-2 (Data Link layer) device. To forward a frame to the right port, it must remember which MAC address lives on which port. It keeps this list in a **MAC address table** (CAM table) held in memory. A switch also uses **buffer memory** to hold frames for a moment when a port is busy, and managed switches store their configuration in flash/NVRAM.

   Why the other options are correct statements (so they are not the answer):

   - **(a) Stores MAC address table** – true; this is how it learns where devices are.
   - **(b) Operates at Data Link Layer** – true; it works with frames and MAC addresses.
   - **(c) Forwards the packet to the intended computer** – true; it sends a frame only to the port of the destination.

   **Remember for the exam**

   - Switch learning: it reads the **source** MAC to fill the table and the **destination** MAC to forward.
   - Unknown destination or broadcast → the switch **floods** the frame to all ports.
   - Switching methods: **store-and-forward** (checks the whole frame, CRC), **cut-through** (starts forwarding after reading the destination MAC), **fragment-free** (reads first 64 bytes).
   - A hub has no MAC table; it simply repeats signals to every port.

   </blockquote>
   </details>

32. **Which of the following statements about connecting device between LANs is accurate?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 184 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 993]*  
   a) Gateway converts the protocols of the first to third layers of the OSI basic reference model  
   b) Bridge relays frames based on IP address  
   c) Repeater extends transmission distance by amplifying the signal between segments of the same type  
   d) Router relays frames based on MAC address

   answer: c — Repeater extends transmission distance by amplifying the signal between segments of the same type  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Repeater extends transmission distance by amplifying the signal between segments of the same type.** A repeater is a layer-1 device that regenerates a weak signal so a cable can run farther.

   Every LAN connecting device works at a fixed layer of the OSI model, and the statement must match that layer. A **repeater** works at the Physical layer. It does not look at any address; it simply receives a weakened signal and sends it out again at full strength. It joins two segments of the **same type** (for example Ethernet to Ethernet), so statement (c) is accurate.

   Why the other options are wrong:

   - **(a) Gateway converts layers 1 to 3 only** – a gateway can convert protocols at **all** layers, up to the Application layer (mostly layers 4–7). Converting only up to layer 3 describes a router.
   - **(b) Bridge relays frames based on IP address** – a bridge uses the **MAC address** (layer 2), not the IP address.
   - **(d) Router relays frames based on MAC address** – a router uses the **IP address** (layer 3).

   **Remember for the exam**

   | Device | OSI layer | Works with | Breaks collision domain? | Breaks broadcast domain? |
   |---|---|---|---|---|
   | Repeater / Hub | Layer 1 (Physical) | electrical signals / bits | No | No |
   | Bridge / Switch | Layer 2 (Data Link) | MAC address (frames) | Yes | No (unless VLANs) |
   | Router | Layer 3 (Network) | IP address (packets) | Yes | Yes |
   | Gateway | All layers, mostly 4–7 | protocol conversion | Yes | Yes |

   - This question comes from the Japanese IT Passport / FE exam style that Bangladeshi bank exams reuse; the pattern "device ↔ layer ↔ address used" is asked very often.

   </blockquote>
   </details>

33. **The BNC connector is a miniature quick connect/disconnect connector that is used for ________ cable.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006]*  
   a) Ribbon Electric  
   b) Shielded/Twisted Pair  
   c) Coaxial  
   d) Fibre Optics

   answer: c — Coaxial  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Coaxial.** The BNC connector is a small bayonet-lock connector used on coaxial cable.

   **BNC** stands for *Bayonet Neill–Concelman* (after its inventors). You push it onto the jack and turn it a quarter-turn to lock it, which makes connecting and disconnecting quick. It was the standard connector for **thin coaxial Ethernet (10Base2, "Thinnet")** and is still used for CCTV cameras, video and test equipment such as oscilloscopes. A coaxial cable has a central copper wire, an insulating layer, a metal shield and an outer jacket.

   Why the other options are wrong:

   - **(a) Ribbon cable** – uses IDC (insulation-displacement) connectors, such as old IDE hard-disk cables.
   - **(b) Shielded/Unshielded Twisted Pair** – uses **RJ45** (network) or RJ11 (telephone).
   - **(d) Fibre optics** – uses **ST, SC, LC** or MT-RJ connectors.

   **Remember for the exam**

   | Cable | Connector |
   |---|---|
   | Coaxial (Thinnet, CCTV) | BNC, also BNC T-connector and terminator |
   | Coaxial (cable TV) | F-type |
   | Thicknet (10Base5) | AUI / vampire tap |
   | Twisted pair (LAN) | RJ45 (8 pins) |
   | Telephone | RJ11 (4/6 pins) |
   | Fibre | ST, SC, LC |

   - 10Base2 = 10 Mbps, baseband, about 185 m per segment, thin coax with BNC.

   </blockquote>
   </details>

34. **A system connects a server, two clients and a printer via LAN as shown in the figure below. This system provides access to the data stored in the server from the printer based on the commands issued by a client. If the availability of the server, each of the client and the printer is a, b and c, respectively, what is the availability of the system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 995]*  
   entire system? Note that only one of the two clients need to be in operation and the availability of the LAN is 1.
   ```
   +--------+
   | Server |
   +---+----+
   |
   +-------+-------+
   |               |
   +--+-----+   +-----+--+       +---------+
   | Client |   | Client |       | Printer |
   +--------+   +--------+       +----+----+
   ```
   a) abc  
   b) ab^2c  
   c) a(1-b)^2c  
   d) a(1-(1-b)^2)c

   answer: d — a(1-(1-b)^2)c  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) $a(1-(1-b)^2)c$.** The server and the printer are in series, and the two clients are in parallel (only one is needed).

   **Availability** is the probability that a part is working. Two rules are enough:

   - **Series** (all parts are needed): multiply the availabilities. $A = A_1 \times A_2$.
   - **Parallel** (any one part is enough): $A = 1 - (1-A_1)(1-A_2)$, because the group fails only when *every* part fails.

   Step 1: Two clients, each with availability $b$. Probability both are down $= (1-b)(1-b) = (1-b)^2$. So availability of the client pair $= 1-(1-b)^2$.

   Step 2: The server ($a$), the client pair, and the printer ($c$) are all needed, so they are in series. The LAN has availability 1, so it does not change anything.

   Step 3: System availability $= a \times (1-(1-b)^2) \times c$.

   Why the other options are wrong:

   - **(a) abc** – treats only one client as present; ignores the backup client.
   - **(b) ab²c** – means *both* clients must work (series), but only one is needed.
   - **(c) a(1-b)²c** – $(1-b)^2$ is the chance that both clients are **down**, the opposite of what we want.

   **Remember for the exam**

   | Arrangement | Formula |
   |---|---|
   | Series, n parts | $A_1 A_2 \cdots A_n$ |
   | Parallel, n identical parts | $1-(1-A)^n$ |
   | Availability from MTBF | $\dfrac{MTBF}{MTBF+MTTR}$ |

   - Series always lowers availability; parallel (redundancy) raises it.

   </blockquote>
   </details>

35. **What device separates a single network into two segments but lets the two segments appear as one to higher protocols?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 219 (ET: N/A)]*  
   A) Switch  
   B) Bridge  
   C) Gateway  
   D) Router

   answer: B — Bridge  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) Bridge.** A bridge splits one LAN into two segments, but to the layers above (IP and higher) the two segments still look like one network.

   A **bridge** works at layer 2 (Data Link). It filters frames by **MAC address**: a frame whose destination is on the same side stays on that side, and only frames for the other side cross over. This divides the LAN into two **collision domains** and cuts down traffic. But the bridge does not touch IP addresses, so both segments share **one IP subnet** and one broadcast domain. To IP and higher protocols, it is still a single network – the bridge is *transparent*.

   Why the other options are wrong:

   - **(A) Switch** – also a layer-2 device (a multiport bridge), but the classic textbook term for splitting *one network into two segments* is a bridge.
   - **(C) Gateway** – connects *different* networks and converts protocols; the two sides do not look like one network.
   - **(D) Router** – creates separate networks (different subnets), each visible to IP as its own network.

   **Remember for the exam**

   - Transparent bridge: hosts do not know it exists; it learns MAC addresses by itself.
   - **Spanning Tree Protocol (STP, IEEE 802.1D)** stops loops between bridges/switches.
   - Bridge = 2 segments, few ports, software-based; switch = many ports, hardware (ASIC) based.
   - Bridge breaks collision domains, **not** broadcast domains; a router breaks both.

   </blockquote>
   </details>

36. **সাধারণত Star topology LAN এর central controller কে কি বলা হয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 198 (ET: N/A)]*  
   A) Node  
   B) Hub  
   C) Router  
   D) Modem

   answer: B — Hub  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) Hub.** In a star topology LAN, every computer is connected by its own cable to one central device, which is usually called the hub (today often a switch).

   A **topology** is the layout in which devices of a network are connected. In a **star topology** each node has a dedicated point-to-point link to a central controller. Nodes never talk to each other directly; every message passes through the centre. In traditional textbooks this central controller is called a **hub**.

   ![Star topology with five devices each connected by its own cable to one central hub](images/computer-networks-star-topology.webp)
   *Figure: Star topology – all devices connect to a central hub. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(A) Node** – a node is any device on the network (a computer, printer). The centre is a special device, not just a node.
   - **(C) Router** – connects different networks; it is not the defining central part of a star LAN.
   - **(D) Modem** – converts digital signals to analog for telephone/cable lines.

   **Remember for the exam**

   | Topology | Cables for n devices | Key point |
   |---|---|---|
   | Star | n (one per device) | hub fails → whole network fails |
   | Bus | 1 backbone | cable break stops all; needs terminators |
   | Ring | n | token passing; one break can stop all |
   | Mesh (full) | n(n-1)/2 | most reliable, most expensive; ports per device = n-1 |
   | Tree | – | hierarchy of stars |

   - Star is the most common LAN topology (Ethernet with a switch).

   </blockquote>
   </details>

37. **Bridge is a ________ device.** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Layer-2  
   (b) Layer-3  
   (c) Layer-1  
   (d) Layer-2 and Layer-3

   answer: a — Layer-2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Layer-2.** A bridge works at the Data Link layer (layer 2) because it forwards frames using MAC addresses.

   The OSI model has seven layers. **Layer 2, the Data Link layer,** packs data into **frames** and uses **MAC addresses** (physical hardware addresses) to deliver them inside one LAN. A **bridge** reads the source and destination MAC address of each frame, learns which device is on which side, and forwards the frame only if the destination is on the other side. Since its decisions are based on MAC addresses, it is a layer-2 device.

   Why the other options are wrong:

   - **(b) Layer-3** – the Network layer uses IP addresses; that is where **routers** work.
   - **(c) Layer-1** – the Physical layer only moves bits; **hubs and repeaters** work here.
   - **(d) Layer-2 and Layer-3** – that describes a **brouter** (bridge + router) or a layer-3 switch.

   **Remember for the exam**

   | Layer | Device | Data unit | Address |
   |---|---|---|---|
   | 1 Physical | Hub, repeater | bits | none |
   | 2 Data Link | Bridge, switch, NIC | frame | MAC (48-bit) |
   | 3 Network | Router | packet | IP (32-bit IPv4) |
   | 4–7 | Gateway | segment / data | port, application |

   </blockquote>
   </details>

38. **Device which converts digital signals into sound and sound from telephone handset into digital signals is classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) digital coupler  
   B) analogue coupler  
   C) acoustic coupler  
   D) terminal coupler

   answer: C — acoustic coupler  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (C) acoustic coupler.** An acoustic coupler changes digital signals into sound tones for a telephone handset and changes the returning sound back into digital signals.

   An **acoustic coupler** is an early kind of modem. The user placed the telephone **handset** into two rubber cups on the device. A small speaker in one cup played tones into the handset's mouthpiece, and a microphone in the other cup listened to tones from the earpiece. So there was no wired electrical connection to the phone line – the link was through **sound** (acoustic means "related to sound"). It was common from the 1960s to the 1980s, before direct-connect modems.

   Why the other options are wrong:

   - **(A) digital coupler** – not a standard device name for this job.
   - **(B) analogue coupler** – also not the term used; the key idea is *sound*, which is "acoustic".
   - **(D) terminal coupler** – not a standard term.

   **Remember for the exam**

   - **Modem** = MOdulator + DEModulator; converts digital ↔ analog.
   - Acoustic coupler = a modem that couples through **sound**, using the handset.
   - Early acoustic couplers ran at about 300 bit/s (Bell 103 standard).
   - Modulation types: ASK (amplitude), FSK (frequency), PSK (phase), QAM (amplitude + phase).

   </blockquote>
   </details>

39. **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484]*  
   A) analogue modem  
   B) digital modem  
   C) analogue interface  
   D) interface

   answer: D — interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (D) interface.** An interface is any hardware or software boundary that lets two devices (or programs) connect and exchange information.

   In computing, an **interface** is a shared boundary where two separate parts meet and talk to each other. It can be:

   - **Hardware interface** – ports, cables and connectors with agreed signals, such as USB, RS-232 serial, or an Ethernet NIC.
   - **Software interface** – rules a program follows to talk to another program, such as an API or a device driver.
   - **User interface** – the boundary between a person and the computer (GUI, command line).

   Because the question says "hardware **or** software" that "connects two devices", the general word is *interface*.

   Why the other options are wrong:

   - **(A) analogue modem** and **(B) digital modem** – modems are one particular *hardware* device for signal conversion, not the general name for any hardware or software link.
   - **(C) analogue interface** – too narrow; it covers only analog signals, while the question covers any connecting hardware or software.

   **Remember for the exam**

   - **NIC** (Network Interface Card) = the hardware interface between a computer and a network.
   - **API** = Application Programming Interface, a software interface.
   - **Interface vs protocol:** an interface is the meeting point; a protocol is the set of rules for the conversation.
   - Serial interface sends one bit at a time (USB, RS-232); parallel sends many bits at once (old printer port).

   </blockquote>
   </details>

40. **কোন device টি Broadcast traffic আটকাতে পারে?** *[BPSC Assistant Network Engineer 2019 CMPCT 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 448]*  
   A) Hub  
   B) Router  
   C) Switch  
   D) RJ45

   answer: B — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) Router.** A router does not forward broadcast traffic, so it stops broadcasts from spreading into other networks.

   A **broadcast** is a message sent to *all* devices in a network (for example, an ARP request with destination MAC `FF:FF:FF:FF:FF:FF`). The set of devices that receive each other's broadcasts is a **broadcast domain**. A **router** works at layer 3 and connects different networks. By default it drops layer-2 broadcasts instead of passing them on, so every router interface is the edge of a separate broadcast domain. This keeps broadcast traffic from flooding the whole network.

   Why the other options are wrong:

   - **(A) Hub** – a layer-1 device that repeats everything to every port, broadcasts included.
   - **(C) Switch** – a layer-2 device that *floods* broadcasts to all ports (unless VLANs are configured).
   - **(D) RJ45** – just a connector on a cable, not a device that filters traffic.

   **Remember for the exam**

   - Number of broadcast domains = number of router interfaces in use (without VLANs).
   - Number of collision domains = number of switch/bridge/router ports in use (hub = 1 for all its ports).
   - **VLANs** on a switch also split broadcast domains; traffic between VLANs needs a router or layer-3 switch.
   - A *broadcast storm* happens when broadcasts loop endlessly; STP prevents switching loops.

   </blockquote>
   </details>

41. **How many pairs of stations can simultaneously communicate on Ethernet LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 250 (ET: N/A)], [NPU PreliAna clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 483], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1015]*  
   A) 1  
   B) 2  
   C) 3  
   D) Multiple

   answer: A — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (A) 1.** On a classic (shared) Ethernet LAN, only one pair of stations can communicate at a time, because all stations share one medium.

   Classic Ethernet (10Base5, 10Base2, or a hub-based 10Base-T network) uses one shared cable. Access to it is controlled by **CSMA/CD** – *Carrier Sense Multiple Access with Collision Detection*:

   - **Carrier sense** – a station listens first and sends only if the line is free.
   - **Multiple access** – many stations share the same line.
   - **Collision detection** – if two stations send together, the signals collide; both stop, wait a random time (*binary exponential backoff*) and try again.

   So at any moment only one frame can be on the line, meaning only one sender–receiver pair can communicate.

   Why the other options are wrong:

   - **(B) 2** and **(C) 3** – two senders at once on a shared medium cause a collision.
   - **(D) Multiple** – possible only on a **switched**, full-duplex Ethernet, where each port is its own collision domain. The question refers to the classic shared Ethernet LAN.

   **Remember for the exam**

   - Ethernet standard: **IEEE 802.3**; Wi-Fi: 802.11 (uses CSMA/**CA**, collision avoidance).
   - Minimum Ethernet frame = 64 bytes; maximum = 1518 bytes (payload 46–1500 bytes).
   - Full-duplex switched Ethernet has no collisions, so CSMA/CD is not needed.
   - After 16 failed attempts, CSMA/CD gives up on a frame.

   </blockquote>
   </details>

42. **A device that allows one of several analog or digital input signals which are to be selected and transmits input that is selected into a single medium is called-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) signal changer  
   B) multiplexer  
   C) de-multiplexer  
   D) digital transmitter

   answer: B — multiplexer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) multiplexer.** A multiplexer picks one of several input signals and sends it onto a single output line or medium.

   A **multiplexer (MUX)** has many inputs and **one** output. Select lines decide which input is passed to the output at a given moment. A MUX with $2^n$ inputs needs $n$ select lines (for example, an 8-to-1 MUX has 3 select lines). Because it chooses one input, a multiplexer is also called a **data selector**. In networking, the same idea lets many signals share **one** cable or channel, which saves cost.

   Why the other options are wrong:

   - **(A) signal changer** – not a standard device name.
   - **(C) de-multiplexer** – does the opposite: takes **one** input and sends it to one of **many** outputs (a *data distributor*).
   - **(D) digital transmitter** – just sends digital signals; it does not select among several inputs.

   **Remember for the exam**

   | Multiplexing type | Shares by | Used in |
   |---|---|---|
   | FDM (Frequency Division) | different frequency bands | radio, cable TV |
   | TDM (Time Division) | different time slots | digital telephone (T1/E1) |
   | WDM (Wavelength Division) | different light wavelengths | optical fibre |
   | CDM (Code Division) | different codes | CDMA mobile |

   - MUX = many-to-one; DEMUX = one-to-many.
   - Inputs = $2^n$ where $n$ = select lines.

   </blockquote>
   </details>

43. **Server machine is connected to—** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 245 (ET: N/A)], [NPU PreliAna clouditorg exam], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1046]*  
   A) Network  
   B) Client  
   C) supercomputer  
   D) Host

   answer: B — Client  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) Client.** In the client-server model, a server machine is connected to client machines, and its job is to answer their requests.

   In a **client-server network**, two kinds of computers work together:

   - A **server** is a computer that provides a service or resource – files, web pages, databases, printing, email.
   - A **client** is a computer (or program) that connects to the server and sends **requests**. The server processes each request and sends back a **response**.

   So the machines that connect to a server are called its clients. A web browser is a client; the web server it talks to is the server.

   Why the other options are wrong:

   - **(A) Network** – a server does sit on a network, but the question asks what the server serves/connects to in the client-server model; the network is just the path.
   - **(C) Supercomputer** – a type of very fast computer, not what a server is connected to by definition.
   - **(D) Host** – any computer on a network is a host; both servers and clients are hosts, so this does not describe the relationship.

   **Remember for the exam**

   | Model | Description |
   |---|---|
   | Client-server | central server, many clients; easy to manage, server is a single point of failure |
   | Peer-to-peer (P2P) | every computer is both client and server; no central server |

   - Common servers: web (HTTP port 80/443), mail (SMTP 25), FTP (21), DNS (53), DHCP (67/68).
   - **Thin client** = little local processing, depends on server; **thick (fat) client** = does most work locally.

   </blockquote>
   </details>

44. **In data communication which device converts digital data to analog signal?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1054]*  
   (a) Router  
   (b) Modem  
   (c) Switch  
   (d) HUB

   answer: b — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Modem.** A modem converts digital data into an analog signal for sending, and converts the analog signal back into digital data at the receiving end.

   **Modem** is short for **MO**dulator–**DEM**odulator. Computers work with digital data (0s and 1s), but telephone lines and many cable lines carry analog signals (smooth waves). So:

   - **Modulation** – at the sender, the modem changes digital bits into an analog wave by varying its amplitude, frequency or phase.
   - **Demodulation** – at the receiver, the modem turns the analog wave back into digital bits.

   ![Microcomputer sending bits through a modem onto telephone lines, and a second modem converting them back for the receiving microcomputer](images/computer-networks-modem-telephone-line-communication.png)
   *Figure: Two modems let computers talk over telephone lines. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Router** – forwards packets between networks using IP addresses.
   - **(c) Switch** – forwards frames inside a LAN using MAC addresses.
   - **(d) Hub** – repeats signals to all ports. All three handle digital data only.

   **Remember for the exam**

   - Digital → analog = modulation; analog → digital = demodulation.
   - Modulation methods: **ASK**, **FSK**, **PSK**, **QAM**.
   - Modem speed is given in bps; the classic dial-up maximum was **56 kbps** (V.90/V.92).
   - **Codec** does the reverse job: analog (voice) → digital and back.
   - Types: dial-up, DSL/ADSL, cable modem, acoustic coupler (early, through the handset).

   </blockquote>
   </details>

45. **Which of the following devices can be used to break-up a broadcast domain?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 262 (ET: N/A)]*  
   a. Unmanaged switch  
   b. Router  
   c. DHCP Server  
   d. Bridge

   answer: b — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Router.** A router does not pass broadcasts from one network to another, so each router interface ends a broadcast domain.

   A **broadcast domain** is the group of devices that all receive a broadcast frame sent by any one of them. Layer-2 devices (switches and bridges) forward broadcasts to every port, so they keep everything in one broadcast domain. A **router** works at layer 3 and joins *different* IP networks. It drops layer-2 broadcasts instead of forwarding them, so it **breaks up** the broadcast domain.

   Why the other options are wrong:

   - **(a) Unmanaged switch** – cannot create VLANs, so it floods broadcasts to all ports; one broadcast domain.
   - **(c) DHCP server** – a service that hands out IP addresses; it actually *answers* broadcast requests (DHCP Discover) and does not divide anything.
   - **(d) Bridge** – splits collision domains but forwards broadcasts.

   **Remember for the exam**

   | Device | OSI layer | Works with | Breaks collision domain? | Breaks broadcast domain? |
   |---|---|---|---|---|
   | Repeater / Hub | Layer 1 (Physical) | electrical signals / bits | No | No |
   | Bridge / Switch | Layer 2 (Data Link) | MAC address (frames) | Yes | No (unless VLANs) |
   | Router | Layer 3 (Network) | IP address (packets) | Yes | Yes |
   | Gateway | All layers, mostly 4–7 | protocol conversion | Yes | Yes |

   - A **managed** switch with **VLANs** can also split broadcast domains; an unmanaged one cannot.
   - DHCP Discover is a broadcast, so a **DHCP relay agent** (`ip helper-address`) is needed when the DHCP server is behind a router.

   </blockquote>
   </details>

46. **A media converter is also known as a-** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 262 (ET: N/A)]*  
   a. transceiver  
   b. hub  
   c. modem  
   d. repeater

   answer: a — transceiver  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) transceiver.** A media converter both transmits and receives, changing a signal from one cable type to another, so it is a kind of transceiver.

   A **media converter** joins two different kinds of cabling – most often **copper twisted pair** (electrical signals) and **fibre optic** (light signals). It receives the electrical signal on one side and transmits it as light on the other side, and does the same in the reverse direction. A device that contains both a **trans**mitter and a re**ceiver** is called a **transceiver**, so a media converter is often described as one. It works at layer 1 (Physical layer) and does not read addresses.

   Why the other options are wrong:

   - **(b) hub** – repeats a signal to many ports of the *same* media type.
   - **(c) modem** – converts digital data to analog signals for phone/cable lines, not copper ↔ fibre.
   - **(d) repeater** – regenerates a signal on the *same* media type to extend distance.

   **Remember for the exam**

   - Common media converter: 10/100/1000Base-T copper ↔ 1000Base-SX/LX fibre.
   - **SFP** (Small Form-factor Pluggable) and **GBIC** modules are plug-in transceivers for switch ports.
   - Media converters, hubs, repeaters and transceivers are all layer-1 devices.
   - Fibre connectors: SC, ST, LC; copper connector: RJ45.

   </blockquote>
   </details>

47. **Which of the following commands can be used to find the MAC address of a connecting router?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. arp  
   b. tracer oute  
   c. ping  
   d. ping sweep

   answer: a — arp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) arp.** The `arp` command shows the ARP cache, which lists IP addresses with their matching MAC addresses – including the router (default gateway).

   **ARP (Address Resolution Protocol)** finds the MAC address that belongs to an IP address on the local network. When your computer wants to reach the router, it broadcasts "Who has this IP?", and the router replies with its MAC address. The computer stores the answer in its **ARP cache**. Running `arp -a` prints that cache:

   ```text
   C:\> arp -a
     Internet Address      Physical Address      Type
     192.168.1.1           00-1a-2b-3c-4d-5e     dynamic
   ```

   So, after pinging the router once, `arp -a` shows the router's MAC address.

   Why the other options are wrong:

   - **(b) traceroute** (printed "tracer oute") – shows the list of routers (hops) on the path to a destination, by IP, not MAC.
   - **(c) ping** – checks if a host is reachable and measures round-trip time; it does not display MAC addresses.
   - **(d) ping sweep** – pings a range of IP addresses to find which hosts are alive.

   **Remember for the exam**

   | Command | Purpose |
   |---|---|
   | `arp -a` | show IP → MAC table (ARP cache) |
   | `ipconfig /all` / `ifconfig` | show your own IP and MAC |
   | `getmac` (Windows) | show your own MAC |
   | `tracert` / `traceroute` | show path (hops) |
   | `nslookup` / `dig` | DNS lookup |
   | `netstat` | show connections and ports |

   - ARP: IP → MAC; **RARP**: MAC → IP (old). ARP request is a broadcast; reply is unicast.

   </blockquote>
   </details>

48. **Which of the following commands would MOST likely be used to list the status of all established TCP connections on port 80?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. netstat-p tcp  
   b. netstat-aupn  
   c. netstat-1  
   d. netstat-p top

   answer: a — netstat-p tcp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) netstat -p tcp.** The `-p tcp` option makes `netstat` list only TCP connections, with their state (such as ESTABLISHED) and port numbers, so the port-80 ones can be seen.

   `netstat` (network statistics) shows the network connections of a computer. Each line gives the protocol, local address:port, remote address:port and the **state** of the connection. On Windows (and macOS), `-p proto` limits the output to one protocol. So `netstat -p tcp` lists every TCP connection with its state; the ones with `:80` and `ESTABLISHED` are the web connections. You can filter further, e.g. `netstat -p tcp | find ":80"`.

   Why the other options are wrong:

   - **(b) netstat -aupn** – a mix of options (all, UDP, program, numeric); `-u` asks for **UDP**, but port 80 web traffic is TCP.
   - **(c) netstat -1** – not a valid option (perhaps a misprint of `-l`, which lists only *listening* sockets, not established ones).
   - **(d) netstat -p top** – "top" is not a protocol; this looks like a misprint of (a).

   **Remember for the exam**

   | Option | Shows |
   |---|---|
   | `-a` | all connections and listening ports |
   | `-n` | numbers instead of names (faster) |
   | `-p tcp` (Windows) | only TCP connections |
   | `-r` | routing table (same as `route print`) |
   | `-s` | per-protocol statistics |
   | `-b` (Windows) / `-p` (Linux) | program/PID owning each connection |

   - Linux: `netstat -ant | grep ':80 ' | grep ESTABLISHED`; modern replacement is `ss -tn`.
   - TCP states: LISTEN, SYN_SENT, ESTABLISHED, TIME_WAIT, CLOSE_WAIT.

   </blockquote>
   </details>

49. **A new LAN switch is installed with on fiber ports. Which of the following would a technician need on the new switch to allow compatibility to the existing fiber network?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Router  
   b. Repeater  
   c. Media converter  
   d. Hub

   answer: c — Media converter  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Media converter.** The new switch has no fibre ports (the question's "on fiber ports" means "no fiber ports"), so a media converter is needed to change its copper signal into light for the existing fibre network.

   A **media converter** is a small layer-1 device with two different ports – usually a copper **RJ45** port on one side and a **fibre** port (SC, ST or LC) on the other. It turns electrical signals from twisted-pair cable into light pulses for the fibre, and back again. With it, a copper-only switch can join a fibre backbone without buying a new switch.

   Why the other options are wrong:

   - **(a) Router** – connects different IP networks; it does not solve a cable-type mismatch.
   - **(b) Repeater** – regenerates a signal on the **same** media type; it cannot change copper into fibre.
   - **(d) Hub** – a multiport repeater on the same media; it also does not convert.

   **Remember for the exam**

   - Media converter = transceiver = layer 1.
   - Another way to add fibre to a switch: plug in an **SFP/GBIC** module, if the switch has an SFP slot.
   - Fibre types: **single-mode** (long distance, laser, yellow jacket) and **multimode** (short distance, LED, orange/aqua jacket).
   - Fibre is immune to electromagnetic interference (EMI) and is hard to tap.

   </blockquote>
   </details>

50. **The task of replacing hubs with switches reduces retransmissions by increasing which of the following?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. Frequency domains  
   b. Broadcast domains  
   c. Domain kiting  
   d. Collision domains

   answer: d — Collision domains  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Collision domains.** Each switch port is its own collision domain, so replacing hubs with switches increases the number of collision domains and reduces collisions and retransmissions.

   A **collision domain** is the part of a network where two devices sending at the same time will have their signals collide. After a collision, both frames are lost and must be **retransmitted**.

   - A **hub** repeats every signal to all ports, so all devices on a hub are in **one** collision domain. The more devices, the more collisions.
   - A **switch** sends each frame only to the destination port, and each port can run full-duplex. So **every port is a separate collision domain**.

   Replacing hubs with switches therefore increases the number of collision domains (each with fewer devices), which reduces collisions and retransmissions.

   ![Network with switches and a router, showing each switch port as a small collision domain inside one large broadcast domain that ends at the router](images/computer-networks-collision-broadcast-domains.png)
   *Figure: Collision domains (grey) inside a broadcast domain (green). Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Frequency domains** – not a LAN-segmentation term.
   - **(b) Broadcast domains** – switches forward broadcasts, so the number of broadcast domains does not change; only routers/VLANs increase it.
   - **(c) Domain kiting** – a domain-name registration abuse, unrelated to LANs.

   **Remember for the exam**

   | Device | Collision domains | Broadcast domains |
   |---|---|---|
   | Hub (n ports) | 1 | 1 |
   | Switch (n ports) | n | 1 |
   | Router (n interfaces) | n | n |

   </blockquote>
   </details>

51. **Which of the following network components would be used to create VLANs?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Routers  
   b. Gateways  
   c. Switches  
   d. Bridges

   answer: c — Switches  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Switches.** VLANs are created on (managed) switches by assigning switch ports to different VLAN numbers.

   A **VLAN (Virtual LAN)** divides one physical switch into several *logical* LANs. Each VLAN is a separate **broadcast domain**, even if the devices sit on the same switch. For example, ports 1–10 can be VLAN 10 (Accounts) and ports 11–20 VLAN 20 (HR). Devices in different VLANs cannot talk directly; traffic between them needs a router or a layer-3 switch (*inter-VLAN routing*). This improves security and reduces broadcast traffic.

   Why the other options are wrong:

   - **(a) Routers** – route traffic *between* VLANs, but VLANs themselves are defined on switch ports.
   - **(b) Gateways** – convert between different protocols; they do not create VLANs.
   - **(d) Bridges** – old two-port layer-2 devices without VLAN support.

   **Remember for the exam**

   - VLAN tagging standard: **IEEE 802.1Q** (adds a 4-byte tag; VLAN ID is 12 bits → 4094 usable VLANs).
   - **Access port** – belongs to one VLAN (connects to a PC); **trunk port** – carries many VLANs between switches.
   - Default VLAN on Cisco switches = **VLAN 1**.
   - Cisco's older proprietary trunking protocol: **ISL**; VLAN info sharing: **VTP**.
   - VLANs split broadcast domains; switches alone split only collision domains.

   </blockquote>
   </details>

52. **Which of the following cables is used to connect multiple layer 2 switches?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Loopback  
   b. Crossover  
   c. Serial  
   d. Rollover

   answer: b — Crossover  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Crossover.** Two switches are "like" devices, so connecting them directly needs a crossover cable (unless the ports support Auto-MDIX).

   An Ethernet twisted-pair cable has transmit (TX) and receive (RX) wire pairs. A PC's NIC sends on pins 1-2 and receives on pins 3-6, while a switch port does the opposite. So:

   - **Unlike devices** (PC ↔ switch, router ↔ switch) – use a **straight-through** cable; both ends wired the same (T568B–T568B).
   - **Like devices** (switch ↔ switch, PC ↔ PC, router ↔ router, PC ↔ router) – use a **crossover** cable, where pins 1-2 at one end go to 3-6 at the other (T568A–T568B). This connects one side's TX to the other side's RX.

   Most modern switches have **Auto-MDIX**, which detects the cable and swaps pairs automatically, so a straight cable also works.

   Why the other options are wrong:

   - **(a) Loopback** – a plug that sends a port's output back into itself for testing.
   - **(c) Serial** – used for WAN links between routers (e.g. V.35) or old serial devices, not switch-to-switch LAN links.
   - **(d) Rollover** – (Cisco console cable) connects a PC's serial/USB port to a router or switch **console port** for configuration.

   **Remember for the exam**

   | Cable | Wiring | Connects |
   |---|---|---|
   | Straight-through | 568B–568B | PC–switch, router–switch |
   | Crossover | 568A–568B | switch–switch, PC–PC, PC–router, router–router |
   | Rollover | pins 1–8 reversed | PC → console port |

   </blockquote>
   </details>

53. **Which of the following devices will segment a network and help cut down on network congestion?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. Switch  
   b. Repeater  
   c. Gateway  
   d. Hub

   answer: a — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Switch.** A switch divides a network into separate collision domains and sends each frame only to the port that needs it, which cuts down congestion.

   **Network congestion** happens when too much traffic competes for the same link, causing collisions, delays and retransmissions. A **switch** helps in two ways:

   - **Segmentation** – every port is its own collision domain, so devices on different ports do not collide.
   - **Filtering** – using its MAC address table, it forwards a frame only to the destination port instead of to every port, so other links stay free.

   Many ports can also carry traffic at the same time in full-duplex mode, so total throughput rises.

   Why the other options are wrong:

   - **(b) Repeater** – just regenerates the signal; all devices stay in one segment, so congestion is not reduced.
   - **(c) Gateway** – translates between different protocols/networks; it is not a tool for LAN segmentation.
   - **(d) Hub** – sends every frame to all ports, which actually *increases* congestion and collisions.

   **Remember for the exam**

   - Devices that segment a network: **bridge, switch** (collision domains), **router** (collision + broadcast domains), **VLAN** on a switch (broadcast domains).
   - Devices that do **not** segment: hub, repeater.
   - Hub = shared bandwidth (e.g. 100 Mbps shared by all); switch = dedicated bandwidth per port.

   </blockquote>
   </details>

54. **Which of the following devices uses the IEEE 1394 standard?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. FireWire  
   b. USB 2.0  
   c. ISCSI  
   d. Parallel

   answer: a — FireWire  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) FireWire.** IEEE 1394 is the standard that Apple marketed as **FireWire**.

   **IEEE 1394** is a high-speed **serial bus** standard for connecting devices such as digital camcorders, external hard disks and audio interfaces to a computer. Apple called it *FireWire*, Sony called it *i.LINK*, and Texas Instruments called it *Lynx*. It supports **hot-plugging** (connect without turning off the computer), **peer-to-peer** transfer (two devices can talk without a computer), and **isochronous** data (a steady, guaranteed rate, good for video). Up to 63 devices can be daisy-chained.

   Why the other options are wrong:

   - **(b) USB 2.0** – defined by the USB Implementers Forum, not IEEE; 480 Mbps.
   - **(c) iSCSI** – an IETF protocol that carries SCSI storage commands over TCP/IP networks.
   - **(d) Parallel** – the old printer port, standardised as **IEEE 1284**.

   **Remember for the exam**

   | Standard | Name / use |
   |---|---|
   | IEEE 1394 | FireWire (400 Mbps 1394a, 800 Mbps 1394b) |
   | IEEE 1284 | Parallel port |
   | IEEE 802.3 | Ethernet |
   | IEEE 802.11 | Wi-Fi |
   | IEEE 802.15.1 | Bluetooth |
   | IEEE 802.15.4 | Zigbee |
   | IEEE 802.16 | WiMAX |

   </blockquote>
   </details>

55. **Which of the following devices is used to extend the signal strength on network segment?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. Repeater  
   b. NIC  
   c. Transceiver  
   d. Modem

   answer: a — Repeater  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Repeater.** A repeater receives a weak signal and regenerates it to full strength, so the network segment can run farther.

   As a signal travels along a cable, it loses strength (this is called **attenuation**) and picks up noise. After a certain distance (100 m for twisted-pair Ethernet), the receiver can no longer read it. A **repeater** is placed in the middle: it takes the weak signal, rebuilds the original bits, and sends a fresh, strong copy onward. It works at **layer 1** (Physical layer) and does not look at any addresses.

   ![A weak signal from one computer enters a repeater and leaves as an amplified signal towards a second computer](images/computer-networks-repeater-signal-regeneration.jpg)
   *Figure: A repeater regenerates a weak signal. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(b) NIC** – Network Interface Card; connects a computer to the network but does not boost signals along a segment.
   - **(c) Transceiver** – sends and receives on a medium (or converts between media); it is not used to extend signal strength.
   - **(d) Modem** – converts digital ↔ analog for phone/cable lines.

   **Remember for the exam**

   - Repeater **regenerates** (digital) – it rebuilds the bits, so noise is removed; an amplifier only boosts (and boosts noise too).
   - A **hub** is a multiport repeater.
   - Repeaters do not filter traffic; they extend one collision domain.
   - Wi-Fi **range extender** = wireless repeater.

   </blockquote>
   </details>

56. **Which of the following will list the destination MAC addresses?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. arp  
   b. ping  
   c. dig  
   d. nbtstat

   answer: a — arp  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) arp.** The `arp -a` command lists the ARP cache, which shows destination IP addresses together with their MAC addresses.

   **ARP (Address Resolution Protocol)** maps an IP address (layer 3) to a MAC address (layer 2). Before a computer sends a frame to another device on the same LAN, it needs that device's MAC address. It sends an ARP request (broadcast) and stores each reply in the **ARP cache**. `arp -a` displays this table, so it shows the MAC addresses of the destinations the computer has recently talked to.

   Why the other options are wrong:

   - **(b) ping** – tests reachability using ICMP echo; it shows round-trip time, not MAC addresses.
   - **(c) dig** – queries DNS to turn domain names into IP addresses.
   - **(d) nbtstat** – shows NetBIOS over TCP/IP statistics and NetBIOS name tables (it can show a remote PC's MAC with `-a`, but it is not the tool that lists destination MAC addresses in general).

   **Remember for the exam**

   - `arp -a` – show cache; `arp -d` – delete entries; `arp -s` – add a static entry.
   - ARP request = **broadcast** (`FF:FF:FF:FF:FF:FF`); ARP reply = **unicast**.
   - **Gratuitous ARP** – a host announces its own IP-MAC pair.
   - **ARP spoofing/poisoning** – an attacker sends fake ARP replies to sit in the middle of traffic.
   - In IPv6, ARP is replaced by **NDP** (Neighbor Discovery Protocol).

   </blockquote>
   </details>

57. **Which device operates at the network layer and is used to connect different networks?** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 830]*  
   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Router.** A router works at the *Network layer* (Layer 3) of the OSI model and joins two or more different networks together.

   A **router** reads the *destination IP address* (the logical address) inside every packet. It then looks at its *routing table* (a list of known networks and the best way to reach each one) and sends the packet out of the right port. Because it understands IP addresses, it can pass traffic between networks that have different network IDs, for example your home LAN and the Internet. It also splits *broadcast domains*: a broadcast from one network does not cross the router into the other.

   ![A router at the top joins two switches, each switch connects a hub with PCs, and a bridge links one more segment](images/computer-networks-router-switch-hub-devices.jpg)
   *Figure: A router joins separate networks; switches, hubs and bridges work inside one network. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Hub** works at the Physical layer. It just copies incoming bits out of every port.
   - **(b) Switch** works at the Data Link layer. It forwards frames by MAC address inside one network.
   - **(d) Repeater** works at the Physical layer. It only regenerates a weak signal to extend a cable.

   **Remember for the exam**

   | Device | OSI layer | Address it uses |
   |---|---|---|
   | Repeater, Hub | Layer 1 (Physical) | none |
   | Bridge, Switch | Layer 2 (Data Link) | MAC address |
   | Router | Layer 3 (Network) | IP address |
   | Gateway | All layers (up to 7) | protocol conversion |

   - A Layer 3 switch can also route, but the classic answer for "connects different networks" is the router.
   - Router = separates broadcast domains; switch = separates collision domains.

   </blockquote>
   </details>

58. **The server responds to ping but the service/database is not working. How do you find which port has the problem?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Ping  
   B. Telnet  
   C. Ipconfig  
   D. Nslookup

   answer: B — Telnet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Telnet.** `telnet SERVER PORT` tries to open a TCP connection to one exact port. If it connects, the port is open and a service is listening. If it says "connection refused" or times out, that port (or the service behind it) is the problem.

   `ping` only checks whether the machine answers ICMP echo messages. ICMP (Internet Control Message Protocol) works at the network layer and has no ports. So a successful ping only proves "the building exists"; it does not prove that the "shop inside" (the database or web service) is open. To test a shop, you knock on its own door: that door is the port number. Telnet is an old remote-login protocol (port 23), but the `telnet` client can connect to any TCP port, so admins use it as a quick port tester.

   Example: a MySQL database listens on port 3306.

   ```
   telnet 192.168.1.10 3306
   Connected to 192.168.1.10.          -> port open, service listening
   telnet: Unable to connect: Connection refused   -> nothing listening on that port
   (no reply, timeout)                 -> a firewall is probably dropping the traffic
   ```

   On the server you can confirm with `netstat -an` or `ss -tlnp`, which list the ports that are listening.

   **Why the other options are wrong:**
   - **A) Ping** – sends ICMP echo request/reply. It tests basic reachability, not ports. It already works in this scenario, so it cannot find the faulty port.
   - **C) Ipconfig** – a Windows command that shows your own computer's IP address, subnet mask, gateway and DNS settings. It says nothing about a remote server's ports.
   - **D) Nslookup** – queries DNS to turn a name into an IP address (or the reverse). It helps with name problems, not port problems.

   **Remember for the exam**

   | Tool | What it checks | Layer |
   |---|---|---|
   | `ping` | Is the host reachable? (ICMP echo) | 3 |
   | `tracert` / `traceroute` | Path (list of routers/hops) to the host | 3 |
   | `telnet host port` | Is one TCP port open? | 4/7 |
   | `nc -zv host port` (netcat) | Same port test, also UDP | 4 |
   | `nmap` | Scans many ports and finds open services | 4 |
   | `netstat` / `ss` | Ports listening and connections on this machine | 4 |
   | `ipconfig` (Windows) / `ifconfig`, `ip addr` (Linux) | Local IP settings | 3 |
   | `nslookup` / `dig` | DNS name lookups | 7 |
   | `arp -a` | IP to MAC table (ARP cache) | 2/3 |

   - Common ports to know: FTP 21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443, SQL Server 1433, MySQL 3306, RDP 3389, PostgreSQL 5432.
   - Telnet sends everything, even passwords, in plain text. For real remote login use **SSH (port 22)**.
   - "Connection refused" usually means nothing is listening; a timeout usually means a firewall is dropping packets.
   - Modern Windows hides the telnet client by default; PowerShell's `Test-NetConnection host -Port 3306` does the same job.

   </blockquote>
   </details>

59. **Which type of proxy keeps a website available when one of its back-end servers goes down?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Reverse proxy  
   B. Transparent proxy  
   C. Anonymous proxy  
   D. Forward proxy

   answer: A — Reverse proxy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Reverse proxy.** A reverse proxy sits in front of a group of back-end web servers. It checks their health and sends each visitor only to servers that are working, so if one server goes down, the website stays up.

   A *proxy* is a middleman that forwards requests on someone else's behalf. The key question is: *whose* middleman is it? A **forward proxy** works for the *clients* (users) inside a network and hides them from the internet. A **reverse proxy** works for the *servers* and hides them from the clients. Visitors only see the reverse proxy's address; they never know how many real servers are behind it. It is like a restaurant receptionist: guests talk only to the receptionist, who sends each order to whichever chef is free. If one chef goes home sick, the receptionist simply stops sending orders to him.

   ![Forward proxy beside the clients and reverse proxy in front of the servers, with the internet between them](images/computer-network-security-forward-vs-reverse-proxy.webp)
   *Notice the forward proxy is on the client side, while the reverse proxy guards the server side.*
   *Image: GeeksforGeeks*

   The reverse proxy keeps the site available by doing **load balancing** plus **health checks**. An *active* health check sends a small request (for example `GET /health`) to every back-end server every few seconds. A *passive* check watches real traffic for errors or timeouts. A server that fails is removed from the pool until it recovers. Popular reverse proxies: NGINX, HAProxy, Apache `mod_proxy`, Cloudflare, AWS Elastic Load Balancer.

   **Why the other options are wrong:**
   - **B) Transparent proxy** – intercepts client traffic without any setting on the client (the user does not know it is there). Used by ISPs, schools and offices for caching or filtering. It does not hide the client's IP and does not protect server availability.
   - **C) Anonymous proxy** – a forward proxy that says it is a proxy but hides the user's real IP address, for privacy. It works for users, not for servers.
   - **D) Forward proxy** – sits in front of clients to control or cache their outgoing internet access. It does nothing to keep a website's back-end servers available.

   **Remember for the exam**

   | Feature | Forward proxy | Reverse proxy |
   |---|---|---|
   | Works on behalf of | Clients | Servers |
   | Placed | Near users (client side) | In front of web servers |
   | Hides | Client identity | Server identity and count |
   | Main uses | Content filtering, caching, bypassing blocks, privacy | Load balancing, failover, SSL/TLS termination, caching, WAF, DDoS protection |
   | Example | Squid in an office | NGINX, HAProxy, Cloudflare |

   - **SSL termination**: the reverse proxy decrypts HTTPS, so back-end servers do less work.
   - A **CDN** (Content Delivery Network) is a large, worldwide reverse proxy network.
   - A **WAF** (Web Application Firewall) is often built into a reverse proxy.
   - Transparent proxy = user does not know it exists. Anonymous proxy = hides user IP but admits it is a proxy. *High-anonymity (elite)* proxy = hides IP and hides that it is a proxy.
   - High availability terms: *failover* (switch to a backup), *redundancy* (spare servers), *health check*.

   </blockquote>
   </details>

60. **Which load-balancing algorithm takes server capacity into account?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Least Connections  
   B. IP Hash  
   C. Weighted Round Robin  
   D. Round Robin

   answer: C — Weighted Round Robin  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Weighted Round Robin.** Weighted Round Robin gives each server a *weight* that matches its capacity (CPU, RAM, speed). A server with weight 3 gets three requests for every one request sent to a server with weight 1.

   A *load balancer* is a device or program that spreads incoming requests across several servers so no single server is overloaded. The rule it uses to choose a server is called the *load-balancing algorithm*. Plain **Round Robin** takes turns: server 1, server 2, server 3, then back to server 1. That is fair only when all servers are equally strong. In real life one server may be a powerful new machine and another an old one. **Weighted** Round Robin fixes this: the administrator assigns bigger weights to stronger servers, and the rotation sends them a bigger share. Think of a teacher handing out exam scripts to checkers: a fast checker gets 3 scripts per round, a slow one gets 1.

   Worked example: servers A (weight 3), B (weight 2), C (weight 1). In every cycle of 6 requests the order could be:

   ```
   A, A, B, A, B, C   ->  A = 3/6 = 50%,  B = 2/6 = 33%,  C = 1/6 = 17%
   ```

   **Why the other options are wrong:**
   - **A) Least Connections** – sends each new request to the server that currently has the fewest active connections. It looks at current load, not at the server's built-in capacity. (Its variant *Weighted Least Connections* adds weights, but that is not the option given.)
   - **B) IP Hash** – runs a hash (a fixed mathematical mix) on the client's IP address to pick a server, so the same client always lands on the same server (*session persistence* or *sticky sessions*). Weights play no part.
   - **D) Round Robin** – simple turn-taking that treats every server as equal. It ignores capacity.

   **Remember for the exam**

   | Algorithm | Type | How it picks | Considers capacity? | Best for |
   |---|---|---|---|---|
   | Round Robin | Static | Next server in turn | No | Identical servers, similar requests |
   | Weighted Round Robin | Static | Turns, in proportion to weight | **Yes** | Servers of different power |
   | Least Connections | Dynamic | Fewest active connections | No | Long sessions of mixed length |
   | Weighted Least Connections | Dynamic | Lowest connections / weight | Yes | Mixed servers and mixed sessions |
   | Least Response Time | Dynamic | Fastest reply + fewest connections | Indirectly | Speed-sensitive apps |
   | IP Hash | Static | Hash of client IP | No | Keeping a user on one server |
   | Random | Static | Random choice | No | Simple setups |

   - *Static* algorithms use fixed rules; *dynamic* ones look at the live state of servers.
   - Layer 4 load balancers decide using IP and port; Layer 7 load balancers can read HTTP content (URL, cookies).
   - Load balancers use **health checks** to stop sending traffic to dead servers (high availability).
   - Common products: NGINX, HAProxy, F5 BIG-IP, AWS ELB, Linux Virtual Server (LVS).

   </blockquote>
   </details>

61. **Which of the following describes a router’s functions?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) Packet Switching  
   B) Packet Filtering  
   C) Internet Communication  
   D) All of the above

   answer: D — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (D) All of the above.** A router switches packets from one interface to another, can filter packets with access lists, and lets different networks communicate, so all three are router functions.

   **What is a router?**

   A **router** is a Layer 3 (Network layer) device. It joins two or more **different networks** and forwards IP packets between them by looking at the **destination IP address** and its **routing table**.

   **The main functions of a router**

   | Function | What it means in easy words |
   |---|---|
   | **Path selection** (routing) | Finds the best path to the destination network, using routing protocols such as RIP, OSPF and BGP. |
   | **Packet switching** (forwarding) | Takes a packet in on one interface and sends it out on the right outgoing interface. |
   | **Packet filtering** | Allows or blocks packets by IP address, protocol or port, using access control lists (ACLs). This is a basic firewall job. |
   | **Internetwork communication** | Connects separate networks (LAN to LAN, LAN to WAN, the Internet) so they can talk to each other. |
   | Broadcast control | Does not forward broadcasts, so each router interface is a separate broadcast domain. |

   **Why each option is a router function**

   - **(A) Packet Switching** – yes. Cisco describes packet forwarding as two jobs: **path determination** and **switching** the packet to the exit interface.
   - **(B) Packet Filtering** – yes. Routers use ACLs to permit or deny traffic; a packet-filtering firewall works at the Network layer, the same layer as a router.
   - **(C) Internet Communication** – yes. Connecting different networks (internetworking, including the Internet) is the very reason a router exists. The usual textbook wording is "Internetwork communication"; the printed "Internet Communication" means the same thing here.
   - Because A, B and C are all true, **(D) All of the above** is the answer.

   **Remember for the exam**

   - Router = **Layer 3**, uses **IP (logical) addresses**; switch = **Layer 2**, uses **MAC addresses**; hub/repeater = **Layer 1**.
   - A router **breaks broadcast domains** and collision domains; a switch breaks only collision domains.
   - A popular Cisco question asks "Which describe router functions? (Choose four)": the answer is **packet switching, packet filtering, internetwork communication, path selection**. Collision prevention, broadcast domain enlargement and broadcast forwarding are NOT router functions.

   </blockquote>
   </details>

62. **Suppose, 10 users are plugged into a hub running 10Mbps half-duplex. There is a server connected to the switch running 10 Mbps half-duplex as well. How much bandwidth does each host have to the server?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 100 kbps  
   B) 1 Mbps  
   C) 2 Mbps  
   D) 10 Mbps

   answer: D — 10 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (D) 10 Mbps.** This is the textbook answer (Todd Lammle's CCNA book, also IndiaBix): "Each device has 10 Mbps to the server." On a 10 Mbps half-duplex hub, only one device sends at a time, and the one that sends uses the whole 10 Mbps.

   **Key words first**

   - **Hub** — a Layer 1 device. It copies every signal it receives out of all its other ports. All devices on a hub share **one collision domain** and **one 10 Mbps channel**.
   - **Switch** — a Layer 2 device. Each port is its own collision domain, and each port gets its own full speed.
   - **Half duplex** — data goes both ways, but **only one way at a time** (like a walkie-talkie). On a shared hub, only **one device can transmit at any instant**; the others wait (CSMA/CD).
   - **Bandwidth** — the maximum data rate of the link, here **10 Mbps**.

   **Why the book says 10 Mbps**

   - The link speed of every port (each host and the server) is 10 Mbps.
   - With half duplex on a shared medium, the host that is talking to the server talks **alone**, at the full **10 Mbps** of the wire.
   - So the bandwidth "each host has to the server" is the full link speed, 10 Mbps.

   **The common objection (1 Mbps)**

   Many students divide: 10 Mbps ÷ 10 users = **1 Mbps**. That is the *average share* each host gets **if all ten are busy at the same time**, because a hub's 10 Mbps is shared over time. It is a fair real-world estimate, but it is not what the textbook asks: the question asks for the bandwidth each host has on its connection, and the book's key is **10 Mbps**. (A newer edition of the book even rewords the question as "10 hosts plus a server connected to a switch, each device running 10 Mbps half-duplex", which makes the 10 Mbps answer clearer.)

   **Why the other options are wrong**

   - **(A) 100 kbps** — no calculation in the question gives this number (10 Mbps ÷ 100).
   - **(B) 1 Mbps** — this is the average share when all ten hosts send at once, not the bandwidth of each host's link; not the keyed answer.
   - **(C) 2 Mbps** — no logical basis in the question.

   **Remember for the exam**

   | Device | Bandwidth per port | Collision domains | Broadcast domains |
   |---|---|---|---|
   | Hub (10 Mbps, n ports) | shared 10 Mbps | 1 | 1 |
   | Switch (10 Mbps, n ports) | dedicated 10 Mbps each | n | 1 |
   | Router (n interfaces) | dedicated per interface | n | n |

   - Hub = shared bandwidth, one collision domain, half duplex only.
   - Switch = dedicated bandwidth per port, full duplex possible, no collisions in full duplex.
   - Full duplex on a switch port doubles the usable throughput (10 Mbps each way).

   </blockquote>
   </details>

## Subnetting & IP Addressing (52)

1. **How many usable host addresses are available in a conventional IPv4 /27 subnet?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 14  
   B) 30  
   C) 32  
   D) 62

   answer: B — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) 30.** A /27 subnet has 32 addresses, and 2 of them (network and broadcast) cannot be given to hosts, so 30 are usable.

   The number after the slash (the *prefix length*) tells how many of the 32 bits of an IPv4 address belong to the network part. The rest are *host bits*.

   - Host bits = 32 − 27 = 5
   - Total addresses = $2^5$ = 32
   - Usable hosts = $2^5 - 2$ = 30

   The first address (all host bits 0) is the **network address**, which names the subnet itself. The last address (all host bits 1) is the **broadcast address**, used to reach every host in the subnet. Neither can be assigned to a device.

   Why the other options are wrong:
   - **A) 14** is for a /28 (4 host bits).
   - **C) 32** is the total count, not the usable count.
   - **D) 62** is for a /26 (6 host bits).

   **Remember for the exam**

   | Prefix | Mask (last octet) | Total addresses | Usable hosts |
   |---|---|---|---|
   | /24 | .0 | 256 | 254 |
   | /25 | .128 | 128 | 126 |
   | /26 | .192 | 64 | 62 |
   | /27 | .224 | 32 | 30 |
   | /28 | .240 | 16 | 14 |
   | /29 | .248 | 8 | 6 |
   | /30 | .252 | 4 | 2 |

   - Formula: usable hosts = $2^h - 2$, where $h$ = 32 − prefix.
   - /31 is a special case (RFC 3021): 2 addresses, both usable on point-to-point links.

   </blockquote>
   </details>

2. **Which IPv4 address belongs to a private IP address range?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8.8.8.8  
   B) 172.20.10.5  
   C) 203.0.113.10  
   D) 1.1.1.1

   answer: B — 172.20.10.5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) 172.20.10.5.** It lies inside the private block 172.16.0.0 – 172.31.255.255 (172.16.0.0/12).

   A **private IP address** is one that RFC 1918 has set aside for use inside homes, offices and campuses. Internet routers do not route these addresses, so many organisations can reuse the same ones. To reach the Internet, a router uses **NAT** (Network Address Translation) to swap the private address for a public one. The second octet of 172.20.10.5 is 20, which is between 16 and 31, so it is private.

   Why the other options are wrong:
   - **A) 8.8.8.8** is a public address (Google's public DNS server).
   - **C) 203.0.113.10** is in 203.0.113.0/24, a block reserved for documentation examples (TEST-NET-3). It is not an RFC 1918 private range.
   - **D) 1.1.1.1** is a public address (Cloudflare's public DNS server).

   **Remember for the exam**

   | Class | Private range | CIDR block |
   |---|---|---|
   | A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
   | B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
   | C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

   - Loopback: 127.0.0.0/8 (usually 127.0.0.1).
   - Link-local (APIPA): 169.254.0.0/16, used when DHCP fails.
   - Carrier-grade NAT: 100.64.0.0/10 (shared space, not RFC 1918).
   - Watch the edges: 172.15.x.x and 172.32.x.x are **public**.

   </blockquote>
   </details>

3. **How many usable host addresses are there in a /26 IPv4 subnet?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) 30  
   (b) 64  
   (c) 126  
   (d) 62

   answer: d — 62  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 62.** A /26 leaves 6 host bits, so it has $2^6 = 64$ addresses and $64 - 2 = 62$ usable hosts.

   In CIDR notation (Classless Inter-Domain Routing), the prefix /26 means the first 26 bits are the network part. The remaining bits are host bits.

   - Step 1: Host bits = 32 − 26 = 6
   - Step 2: Total addresses = $2^6$ = 64
   - Step 3: Remove the network address and the broadcast address: 64 − 2 = 62

   The subnet mask for /26 is 255.255.255.192, and each /26 block covers 64 addresses (for example .0–.63, .64–.127 and so on).

   Why the other options are wrong:
   - **(a) 30** is the usable count for a /27.
   - **(b) 64** is the total number of addresses, not the usable hosts.
   - **(c) 126** is the usable count for a /25.

   **Remember for the exam**

   | Prefix | Mask (last octet) | Total addresses | Usable hosts |
   |---|---|---|---|
   | /24 | .0 | 256 | 254 |
   | /25 | .128 | 128 | 126 |
   | /26 | .192 | 64 | 62 |
   | /27 | .224 | 32 | 30 |
   | /28 | .240 | 16 | 14 |
   | /29 | .248 | 8 | 6 |
   | /30 | .252 | 4 | 2 |

   - Block size = 256 − last non-255 octet of the mask (for /26: 256 − 192 = 64).

   </blockquote>
   </details>

4. **The network address of host 172.16.45.200/20 is —** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 772]*  
   (a) 172.16.40.0  
   (b) 172.16.32.0  
   (c) 172.16.45.0  
   (d) 172.16.0.0

   answer: b — 172.16.32.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 172.16.32.0.** With a /20 mask the block size in the third octet is 16, and 45 falls in the block 32–47, so the network address is 172.16.32.0.

   The **network address** is found by keeping the network bits of the IP and setting every host bit to 0. A quick way is the *block size* method.

   - Step 1: /20 = 8 + 8 + 4 bits, so the mask is 255.255.240.0.
   - Step 2: The "interesting" octet is the third one (240). Block size = 256 − 240 = 16.
   - Step 3: Blocks in the third octet: 0, 16, 32, 48, 64 …
   - Step 4: 45 is between 32 and 47, so the network starts at 32.
   - Step 5: Network address = 172.16.32.0, broadcast address = 172.16.47.255.

   You can check it in binary: 45 = 0010 1101. Keep the top 4 bits (0010) and zero the rest: 0010 0000 = 32.

   Why the other options are wrong:
   - **(a) 172.16.40.0** — 40 is not a multiple of 16, so it cannot start a /20 block.
   - **(c) 172.16.45.0** — this would be the network only for a /24 mask.
   - **(d) 172.16.0.0** — this would be the network address only for a shorter mask such as /16 or /18.

   **Remember for the exam**
   - Network address = IP AND subnet mask (bitwise AND).
   - Broadcast address = network address with all host bits set to 1.
   - Usable range here: 172.16.32.1 – 172.16.47.254, which is $2^{12} - 2 = 4094$ hosts.
   - Block size trick: 256 − mask octet.

   </blockquote>
   </details>

5. **What is the main purpose of Network Address Translation (NAT) in modern networking?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Encrypting data packets in transit  
   (b) Conserving public IPv4 addresses by mapping private IPs to public IPs  
   (c) Automatically assigning IP addresses to end devices  
   (d) Translating domain names into IP addresses

   answer: b — Conserving public IPv4 addresses by mapping private IPs to public IPs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Conserving public IPv4 addresses by mapping private IPs to public IPs.** NAT lets many devices with private addresses share one (or a few) public IPv4 addresses.

   **Network Address Translation (NAT)** runs on a router or firewall at the edge of a private network. When a device inside sends a packet to the Internet, the router replaces the private source IP with its own public IP and writes the mapping in a *NAT table*. When the reply comes back, the router looks up the table and sends the packet to the correct inside device. Because there are only about 4.3 billion IPv4 addresses, this sharing slowed down IPv4 address exhaustion. A side benefit is that inside addresses are hidden from the outside world.

   ![PCs on a local network connect through a switch to a router, which reaches a web server on the Internet](images/computer-networks-nat-working.webp)
   *Figure: Working of NAT — the router translates the private addresses of the local PCs to a public address. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a)** Encrypting packets in transit is the job of IPsec, TLS or a VPN.
   - **(c)** Automatic IP assignment is done by DHCP.
   - **(d)** Translating domain names to IP addresses is done by DNS.

   **Remember for the exam**

   | NAT type | Mapping | Typical use |
   |---|---|---|
   | Static NAT | one private ↔ one public, fixed | a server that must be reachable |
   | Dynamic NAT | private → public from a pool | pool of public IPs |
   | PAT (NAT Overload) | many private → one public, told apart by port numbers | home and office routers (most common) |

   - NAT works mainly at the Network layer; PAT also changes Transport-layer port numbers.

   </blockquote>
   </details>

6. **What is the default subnet mask for a Class B IPv4 network?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.240

   answer: b — 255.255.0.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 255.255.0.0.** In classful addressing, a Class B address uses the first 16 bits for the network and the last 16 bits for hosts, so its default mask is 255.255.0.0 (/16).

   A **subnet mask** is a 32-bit pattern that marks which bits of an IP address are the network part (1s) and which are the host part (0s). Each octet of 255 means "8 network bits"; each 0 means "8 host bits". Class B addresses have a first octet from 128 to 191, and two octets of network ID, so the default mask has two 255s.

   ![Subnet mask 255.255.255.0 shown in binary: three octets of ones for the network and one octet of zeros for the host](images/computer-networks-subnet-mask-network-host-bits.webp)
   *Figure: The 1-bits of a mask mark the network part and the 0-bits mark the host part (Class C example). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) 255.0.0.0** is the default mask for Class A.
   - **(c) 255.255.255.0** is the default mask for Class C.
   - **(d) 255.255.255.240** is a /28 subnet mask, not a default classful mask.

   **Remember for the exam**

   | Class | First octet | Default mask | CIDR | Usable hosts per network |
   |---|---|---|---|---|
   | A | 1–126 | 255.0.0.0 | /8 | 16,777,214 |
   | B | 128–191 | 255.255.0.0 | /16 | 65,534 |
   | C | 192–223 | 255.255.255.0 | /24 | 254 |
   | D | 224–239 | none (multicast) | — | — |
   | E | 240–255 | none (reserved) | — | — |

   </blockquote>
   </details>

7. **What is the maximum number of unable host addresses in in IPv4 subnet with a mask of /27?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 792]*  
   (a) 14  
   (b) 30  
   (c) 32  
   (d) 62

   answer: b — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 30.** ("unable" in the question is a misprint for "usable".) A /27 mask leaves 5 host bits, so there are $2^5 = 32$ addresses and $32 - 2 = 30$ usable hosts.

   The /27 prefix means 27 network bits and 32 − 27 = 5 host bits. The mask is 255.255.255.224. Out of the 32 addresses in each block, the first one is the **network address** (all host bits 0) and the last one is the **broadcast address** (all host bits 1). Only the 30 addresses between them can be given to computers, printers or router interfaces.

   Why the other options are wrong:
   - **(a) 14** is the usable count for /28.
   - **(c) 32** counts the network and broadcast addresses too.
   - **(d) 62** is the usable count for /26.

   **Remember for the exam**

   | Prefix | Mask (last octet) | Total addresses | Usable hosts |
   |---|---|---|---|
   | /24 | .0 | 256 | 254 |
   | /25 | .128 | 128 | 126 |
   | /26 | .192 | 64 | 62 |
   | /27 | .224 | 32 | 30 |
   | /28 | .240 | 16 | 14 |
   | /29 | .248 | 8 | 6 |
   | /30 | .252 | 4 | 2 |

   - Formula: usable hosts = $2^{(32 - \text{prefix})} - 2$.

   </blockquote>
   </details>

8. **You need to subnet the 10.1.0.0/16 network into small subnets that can support at least 5 host interfaces per point-to-point link or small segment with minimal wasted IP addresses. Which subnet mask offers the maximum efficiency?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 793]*  
   (a) /28  
   (b) /29  
   (c) /30  
   (d) /31

   answer: b — /29  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) /29.** A /29 gives 6 usable hosts, the smallest block that still fits at least 5 hosts, so it wastes the fewest addresses.

   To pick the most efficient mask, find the smallest number of host bits $h$ for which $2^h - 2 \ge$ the hosts needed.

   - $h = 2$: $2^2 - 2 = 2$ — too small
   - $h = 3$: $2^3 - 2 = 6$ — enough for 5 hosts
   - Prefix = 32 − 3 = **/29**, mask 255.255.255.248

   Only 1 usable address is left over, so the waste is minimal. A /16 such as 10.1.0.0/16 can be cut into $2^{13} = 8192$ such /29 subnets.

   Why the other options are wrong:
   - **(a) /28** gives 14 usable hosts — it works but wastes 9 addresses per subnet.
   - **(c) /30** gives only 2 usable hosts — too few for 5 devices. It is the classic choice for a 2-router point-to-point link.
   - **(d) /31** has just 2 addresses (both usable only on point-to-point links per RFC 3021) — too few.

   **Remember for the exam**

   | Hosts needed | Host bits | Prefix | Mask |
   |---|---|---|---|
   | 2 | 2 | /30 | 255.255.255.252 |
   | 3–6 | 3 | /29 | 255.255.255.248 |
   | 7–14 | 4 | /28 | 255.255.255.240 |
   | 15–30 | 5 | /27 | 255.255.255.224 |
   | 31–62 | 6 | /26 | 255.255.255.192 |

   </blockquote>
   </details>

9. **A network administrator splits the network 172.16.0.0/24 into subnets of /28 how many total subnets are created, and how many usable host?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 795]*  
   (a) Total subnets: 16, Usable hosts per subnet: 14  
   (b) Total subnets: 32, Usable hosts per subnet: 30  
   (c) Total subnets: 8, Usable hosts per subnet: 6  
   (d) Total subnets: 64, Usable hosts per subnet: 62

   answer: a — Total subnets: 16, Usable hosts per subnet: 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Total subnets: 16, Usable hosts per subnet: 14.** Going from /24 to /28 borrows 4 bits, giving $2^4 = 16$ subnets, and each /28 has 4 host bits, giving $2^4 - 2 = 14$ usable hosts.

   *Subnetting* means borrowing bits from the host part to make more, smaller networks.

   - Step 1: Borrowed bits = 28 − 24 = 4
   - Step 2: Number of subnets = $2^4$ = 16
   - Step 3: Host bits left = 32 − 28 = 4
   - Step 4: Addresses per subnet = $2^4$ = 16, usable = 16 − 2 = 14

   So 172.16.0.0/24 becomes 172.16.0.0/28, 172.16.0.16/28, 172.16.0.32/28 … up to 172.16.0.240/28.

   Why the other options are wrong:
   - **(b) 32 / 30** would need 5 borrowed bits with 5 host bits left — impossible inside one /24 (5 + 5 = 10 > 8).
   - **(c) 8 / 6** mixes a /27 subnet count with a /29 host count.
   - **(d) 64 / 62** has the same problem (6 + 6 = 12 > 8 bits).

   **Remember for the exam**
   - Subnets = $2^{\text{borrowed bits}}$; usable hosts = $2^{\text{host bits}} - 2$.
   - Borrowed bits + host bits = bits available (here 8).
   - Older classful books use $2^n - 2$ for subnets (no subnet-zero, no all-ones subnet); modern Cisco and CIDR count all $2^n$.

   </blockquote>
   </details>

10. **What is the primary function of Network Address Translation (NAT)?** *[NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 810], [Officer (IT) 2026 NPU PreliAna 465]*  
   (a) Encrypt network traffic  
   (b) Convert private IP addresses into public IP addresses  
   (c) Assign MAC addresses  
   (d) Block viruses

   answer: b — Convert private IP addresses into public IP addresses  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Convert private IP addresses into public IP addresses.** NAT rewrites private source addresses into a public address so that devices inside a private network can talk on the Internet.

   **Network Address Translation (NAT)** runs on the router that joins a private network to the Internet. Private addresses (10.x.x.x, 172.16–31.x.x, 192.168.x.x) are not routed on the Internet. So the router swaps the private source IP for its public IP on the way out, keeps the pairing in a NAT table, and swaps it back for the reply. This lets many devices share one public IPv4 address and also hides the inside addresses.

   Why the other options are wrong:
   - **(a) Encrypt network traffic** — done by IPsec, TLS/SSL or a VPN, not NAT.
   - **(c) Assign MAC addresses** — MAC addresses are burned into the network card by the manufacturer; IP addresses are handed out by DHCP.
   - **(d) Block viruses** — that is the job of antivirus software, firewalls or IDS/IPS.

   **Remember for the exam**
   - Static NAT: one private ↔ one public (fixed).
   - Dynamic NAT: private → public taken from a pool.
   - PAT / NAT Overload: many private → one public, told apart by port number (most common).
   - NAT's main goal: save public IPv4 addresses. Long-term fix: IPv6.
   - Related services: DHCP gives IPs, DNS gives name → IP, ARP gives IP → MAC.

   </blockquote>
   </details>

11. **Which technique allows subnets of different sizes within the same network?** *[Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 810]*  
   (a) NAT  
   (b) VLSM  
   (c) VLAN  
   (d) STP

   answer: b — VLSM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) VLSM.** Variable Length Subnet Masking lets one network be split into subnets of different sizes, each with its own mask.

   In normal fixed-length subnetting (FLSM), every subnet gets the same mask, so every subnet is the same size. That wastes addresses: a link with 2 routers gets as many addresses as a LAN with 100 PCs. **VLSM** (Variable Length Subnet Mask) fixes this. You first give the biggest block to the subnet with the most hosts, then cut the leftover space into smaller blocks for smaller subnets. For example, one /24 can be split into a /25 (126 hosts), a /26 (62 hosts), a /27 (30 hosts) and a few /30s (2 hosts each) for router links. VLSM needs a *classless* routing protocol that carries the mask, such as RIPv2, OSPF or EIGRP.

   Why the other options are wrong:
   - **(a) NAT** translates private IPs to public IPs; it does not size subnets.
   - **(c) VLAN** (Virtual LAN) splits one physical switch into separate logical broadcast domains at Layer 2.
   - **(d) STP** (Spanning Tree Protocol) stops switching loops at Layer 2.

   **Remember for the exam**
   - FLSM = same mask everywhere; VLSM = different masks in one network.
   - VLSM = "subnetting a subnet".
   - CIDR is the related idea for summarising (supernetting) many networks into one route.
   - Routing protocols: RIPv1 and IGRP are classful (no VLSM); RIPv2, OSPF, EIGRP, IS-IS, BGP support VLSM.

   </blockquote>
   </details>

12. **Which is a Class A IP Address?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 465], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 819]*  
   (a) 10.25.16.5  
   (b) 172.16.10.1  
   (c) 192.168.1.10  
   (d) 224.0.0.5

   answer: a — 10.25.16.5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 10.25.16.5.** Its first octet is 10, and Class A covers first octets 1 to 126.

   In *classful addressing*, the class of an IPv4 address is decided by its first octet (the first few bits). A Class A address starts with bit 0, so its first octet runs from 0 to 127. 0 and 127 are reserved (127 is loopback), so usable Class A networks are 1–126. Class A uses 8 bits for the network ID and 24 bits for the host ID, so each Class A network can hold millions of hosts.

   ![Bit layout of classes A to E: Class A starts with 0, B with 10, C with 110, D with 1110 and E with 1111, with the network ID and host ID parts underlined](images/computer-networks-classful-network-id-host-id.webp)
   *Figure: Leading bits and network ID / host ID split for each IPv4 class. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) 172.16.10.1** — first octet 172 is in 128–191, so Class B.
   - **(c) 192.168.1.10** — first octet 192 is in 192–223, so Class C.
   - **(d) 224.0.0.5** — first octet 224 is in 224–239, so Class D (multicast; 224.0.0.5 is used by OSPF).

   **Remember for the exam**

   | Class | Leading bits | First octet | Default mask |
   |---|---|---|---|
   | A | 0 | 1–126 | /8 |
   | B | 10 | 128–191 | /16 |
   | C | 110 | 192–223 | /24 |
   | D | 1110 | 224–239 | multicast |
   | E | 1111 | 240–255 | reserved |

   - 10.25.16.5 is both Class A and private (10.0.0.0/8).

   </blockquote>
   </details>

13. **Which is a Private IP Address?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 466], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 820]*  
   (a) 8.8.8.8  
   (b) 172.16.5.10  
   (c) 200.1.1.1  
   (d) 150.10.10.5

   answer: b — 172.16.5.10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 172.16.5.10.** It falls inside the private block 172.16.0.0 – 172.31.255.255.

   **Private IP addresses** are blocks reserved by RFC 1918 for internal networks. They are free to use inside any home or office but are never routed on the public Internet. A router uses NAT to let these devices reach the Internet through a public address. 172.16.5.10 has second octet 16, which is inside the 16–31 range, so it is private.

   Why the other options are wrong:
   - **(a) 8.8.8.8** — public (Google DNS).
   - **(c) 200.1.1.1** — a public Class C address.
   - **(d) 150.10.10.5** — a public Class B address; only 172.16–172.31 is the private Class B block.

   **Remember for the exam**

   | Class | Private range | CIDR block |
   |---|---|---|
   | A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
   | B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
   | C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

   - Not private but special: 127.0.0.0/8 (loopback), 169.254.0.0/16 (APIPA / link-local), 100.64.0.0/10 (carrier-grade NAT).

   </blockquote>
   </details>

14. **What is the broadcast address of 192.168.10.1/26?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 466], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 821]*  
   (a) 192.168.10.0  
   (b) 192.168.10.62  
   (c) 192.168.10.63  
   (d) 192.168.10.255

   answer: c — 192.168.10.63  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 192.168.10.63.** A /26 block has 64 addresses, so 192.168.10.1 sits in the block 192.168.10.0 – 192.168.10.63, and the last address, .63, is the broadcast address.

   The **broadcast address** is the last address of a subnet: all host bits are set to 1. A packet sent to it reaches every host in that subnet.

   - Step 1: /26 → mask 255.255.255.192
   - Step 2: Block size = 256 − 192 = 64
   - Step 3: Blocks in the last octet: 0–63, 64–127, 128–191, 192–255
   - Step 4: Host .1 lies in 0–63
   - Step 5: Network = 192.168.10.0, broadcast = 192.168.10.63, usable hosts = .1 to .62

   Why the other options are wrong:
   - **(a) 192.168.10.0** is the network address, not the broadcast.
   - **(b) 192.168.10.62** is the last usable host address.
   - **(d) 192.168.10.255** would be the broadcast for a /24 mask.

   **Remember for the exam**
   - Network address = first address (host bits all 0).
   - Broadcast address = next network address − 1 (host bits all 1).
   - First usable = network + 1; last usable = broadcast − 1.
   - 255.255.255.255 is the *limited broadcast* (stays in the local network); 192.168.10.63 is a *directed broadcast* to one subnet.

   </blockquote>
   </details>

15. **IPv4 address size is:** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 861]*  
   (a) 16-bit  
   (b) 32-bit  
   (c) 64-bit  
   (d) 128-bit

   answer: b — 32-bit  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 32-bit.** An IPv4 address is 32 bits long, written as four 8-bit octets in dotted-decimal form, such as 192.168.1.1.

   **IPv4** (Internet Protocol version 4) gives every device on a network a 32-bit logical address. The 32 bits are split into four groups of 8 bits (called *octets*). Each octet is shown as a decimal number from 0 to 255. Because the address is 32 bits, IPv4 can make $2^{32}$ ≈ 4.3 billion addresses. That number ran out as the Internet grew, which is why IPv6 was created.

   Why the other options are wrong:
   - **(a) 16-bit** — this is the size of a TCP/UDP port number.
   - **(c) 64-bit** — this is the size of the interface ID part of an IPv6 address.
   - **(d) 128-bit** — this is the size of an IPv6 address.

   **Remember for the exam**

   | Item | Size |
   |---|---|
   | IPv4 address | 32 bits (4 octets, dotted decimal) |
   | IPv6 address | 128 bits (8 groups of 16 bits, hexadecimal with colons) |
   | MAC address | 48 bits (6 bytes, hexadecimal) |
   | Port number | 16 bits (0–65535) |
   | IPv4 header | 20–60 bytes |
   | IPv6 base header | 40 bytes |

   </blockquote>
   </details>

16. **Which statement best describes a public IP address?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 869]*  
   (a) Used only within a local network  
   (b) Not routable on the Internet  
   (c) Assigned only by local routers  
   (d) Unique and globally routable on the Internet

   answer: d — Unique and globally routable on the Internet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Unique and globally routable on the Internet.** A public IP address is unique worldwide, so routers on the Internet can deliver traffic to it.

   A **public IP address** is given to a network by an Internet Service Provider (ISP), which gets its blocks from a Regional Internet Registry under IANA. No two devices on the Internet share the same public address at the same time, so Internet routers can carry packets to it from anywhere. A **private IP address**, by contrast, is used only inside a local network and is not routed on the Internet. A home router usually has one public IP on its Internet side and gives private IPs to the devices inside, using NAT to connect them.

   Why the other options are wrong:
   - **(a) Used only within a local network** — this describes a private IP.
   - **(b) Not routable on the Internet** — again a private IP (10/8, 172.16/12, 192.168/16).
   - **(c) Assigned only by local routers** — local routers (through DHCP) usually hand out private IPs; public IPs come from the ISP.

   **Remember for the exam**

   | Feature | Public IP | Private IP |
   |---|---|---|
   | Scope | Global (Internet) | Local network only |
   | Unique? | Yes, worldwide | Only inside its own network |
   | Given by | ISP / RIR / IANA | Network admin or router DHCP |
   | Routed on Internet? | Yes | No (needs NAT) |
   | Cost | Usually paid | Free |

   </blockquote>
   </details>

17. **** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 233]*  
   (a) You are given the network  
   128. 0.0.0/16. You need to create 492 subnets.  
   (i) Calculate the number of hosts per subnet.  
   (ii) Determine the subnet mask.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: (i) 126 usable hosts per subnet; (ii) subnet mask 255.255.255.128 (/25).** To make 492 subnets we must borrow 9 host bits ($2^9 = 512 \ge 492$), so the prefix grows from /16 to /25. That leaves 7 host bits, giving $2^7 - 2 = 126$ hosts.

   **Concept:** *Subnetting* divides one network into smaller networks by borrowing bits from the host part of the address. Borrowing $s$ bits gives $2^s$ subnets. If $h$ host bits are left, each subnet has $2^h - 2$ usable hosts (2 addresses are reserved: the network address and the broadcast address).

   **Step 1: bits to borrow.** Find the smallest $s$ with $2^s \ge 492$:

   - $2^8 = 256$ — too few
   - $2^9 = 512$ — enough → **borrow 9 bits**

   **Step 2: new prefix and mask.** /16 + 9 = **/25**.

   - Mask in binary: `11111111.11111111.11111111.10000000`
   - Dotted decimal: **255.255.255.128**

   **Step 3: hosts per subnet.** Host bits = 32 − 25 = 7.

   - Addresses per subnet: $2^7 = 128$
   - Usable hosts: $128 - 2 =$ **126**

   **First few subnets:** 128.0.0.0/25, 128.0.0.128/25, 128.0.1.0/25, … — 512 subnets in total, of which 492 are used and 20 are spare.

   **Remember for the exam:**

   | Item | Formula / value |
   |---|---|
   | Number of subnets | $2^{\text{borrowed bits}}$ |
   | Usable hosts | $2^{\text{host bits}} - 2$ |
   | /24 | 255.255.255.0 — 254 hosts |
   | /25 | 255.255.255.128 — 126 hosts |
   | /26 | 255.255.255.192 — 62 hosts |
   | /27 | 255.255.255.224 — 30 hosts |
   | 128.x.x.x | Class B range (128–191), default mask /16 |

   </blockquote>
   </details>

18. **An IP address is given 192.168.3.0, need to 254 useable host. What is the CIDR value and subnet mask?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 NPU PreliAna 889]*  
   a) 255.255.255.0  
   b) 255.255.255.128  
   c) 255.255.255.192  
   d) 255.255.254.0

   answer: a — 255.255.255.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) 255.255.255.0.** 254 usable hosts need 8 host bits ($2^8 - 2 = 254$), which means a /24 prefix, and the mask for /24 is 255.255.255.0.

   To find the mask from a host requirement, find the smallest number of host bits $h$ with $2^h - 2 \ge$ hosts needed.

   - $h = 7$: $2^7 - 2 = 126$ — too small
   - $h = 8$: $2^8 - 2 = 254$ — exactly enough
   - Prefix = 32 − 8 = **/24**, mask = 255.255.255.0

   So the network is written 192.168.3.0/24, with usable hosts 192.168.3.1 to 192.168.3.254 and broadcast 192.168.3.255. The question asks for both the CIDR value and the mask; only the mask is printed in the options, and the CIDR value is /24.

   Why the other options are wrong:
   - **b) 255.255.255.128** (/25) gives only 126 usable hosts.
   - **c) 255.255.255.192** (/26) gives only 62 usable hosts.
   - **d) 255.255.254.0** (/23) gives 510 usable hosts — it fits, but it is bigger than needed and is not the exact match for 254.

   **Remember for the exam**

   | Prefix | Mask | Usable hosts |
   |---|---|---|
   | /22 | 255.255.252.0 | 1022 |
   | /23 | 255.255.254.0 | 510 |
   | /24 | 255.255.255.0 | 254 |
   | /25 | 255.255.255.128 | 126 |
   | /26 | 255.255.255.192 | 62 |

   </blockquote>
   </details>

19. **What is IP class and number of sub-networks if the subnet mask is 255.224.0.0?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)]*  
   (A) Class A, 3  
   (B) Class A, 8  
   (C) Class B, 3  
   (D) Class B, 32

   answer: B — Class A, 8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) Class A, 8.** A mask that starts 255.x.x.x with a non-255 second octet can only belong to Class A (default /8). The value 224 = 11100000 borrows 3 bits, so it makes $2^3 = 8$ subnets.

   - Step 1: 255.224.0.0 in binary = 11111111.11100000.00000000.00000000 → /11.
   - Step 2: The mask is shorter than /16, so it cannot be a Class B or C subnet mask (those defaults are already /16 and /24). It must be Class A, whose default is 255.0.0.0 (/8).
   - Step 3: Borrowed bits = 11 − 8 = 3.
   - Step 4: Number of subnets = $2^3$ = 8. Each subnet has 32 − 11 = 21 host bits, so $2^{21} - 2$ = 2,097,150 usable hosts.

   Cisco's Class A subnetting table lists 255.224.0.0 with 8 subnets. Old classful textbooks that do not allow the all-zeros and all-ones subnets would say $2^3 - 2 = 6$, but 6 is not an option either.

   Why the other options are wrong:
   - **(A) Class A, 3** — 3 is the number of borrowed *bits*, not the number of subnets.
   - **(C) Class B, 3** — wrong class, and 3 is the bit count again.
   - **(D) Class B, 32** — wrong class; 32 would need 5 borrowed bits.

   **Remember for the exam**

   | Second-octet value | Borrowed bits (Class A) | Subnets |
   |---|---|---|
   | 128 | 1 | 2 |
   | 192 | 2 | 4 |
   | 224 | 3 | 8 |
   | 240 | 4 | 16 |
   | 248 | 5 | 32 |

   - Subnets = $2^{\text{borrowed bits}}$; hosts = $2^{\text{host bits}} - 2$.

   </blockquote>
   </details>

20. **What is the class and subnet mask if the subnet mask is 255.224.0.0? [ সাবনেট মাস্ক 255.224.0.0 হলে এর ক্লাস এবং মাস্ক বিট কত? ]** *[Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*  
   (A) Class A, 8  
   (B) Class A, 3  
   (C) Class B, 3  
   (D) Class B, 32

   answer: B — Class A, 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) Class A, 3.** The mask 255.224.0.0 extends the Class A default mask (255.0.0.0) by 3 more bits, so it is a Class A network with 3 borrowed subnet bits.

   A *subnet mask* marks which bits of an IP address are the network part (1s) and which are the host part (0s). Write the mask in binary:

   ```
   255     .224      .0        .0
   11111111.11100000.00000000.00000000
   ```

   - The first octet is all 1s (8 bits). That is the default mask of **Class A** (`/8`).
   - The second octet, 224, is `11100000`, which adds **3 more 1-bits**. These are the *borrowed* or *subnet* bits.
   - Total 1-bits = 8 + 3 = 11, so the mask is `/11`.

   With 3 subnet bits you get $2^3 = 8$ subnets, and each subnet has $2^{21} - 2 = 2{,}097{,}150$ usable hosts.

   **Why the other options are wrong:**
   - **(A) Class A, 8** is wrong: 8 is the default network bits of Class A, not the extra subnet bits.
   - **(C) Class B, 3** is wrong: a Class B default mask is 255.255.0.0 (/16). Here the second octet is only 224, so the mask (/11) is shorter than the Class B default and cannot be a Class B subnet mask.
   - **(D) Class B, 32** is wrong: the class is wrong and 32 bits is a whole IPv4 address.

   **Remember for the exam:**

   | Class | First octet range | Default mask | Prefix |
   |---|---|---|---|
   | A | 1–126 | 255.0.0.0 | /8 |
   | B | 128–191 | 255.255.0.0 | /16 |
   | C | 192–223 | 255.255.255.0 | /24 |

   - Mask octet values: 128 (1 bit), 192 (2), 224 (3), 240 (4), 248 (5), 252 (6), 254 (7), 255 (8).
   - Subnets = $2^{\text{borrowed bits}}$; hosts per subnet = $2^{\text{host bits}} - 2$.

   </blockquote>
   </details>

21. **Which of the following cannot be used as a public IP address?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)], [Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 76 (ET: N/A)]*  
   a. 17.0.0.1  
   b. 168.172.19.34  
   c. 172.15.29.63  
   d. 192.168.13.18

   answer: d — 192.168.13.18  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. 192.168.13.18.** It lies in 192.168.0.0/16, a private range, so it can never be used as a public Internet address.

   RFC 1918 reserves three blocks for **private** use inside local networks. Addresses in these blocks are dropped by Internet routers, so they can only be used publicly after NAT translates them. 192.168.13.18 is inside 192.168.0.0 – 192.168.255.255, so it cannot be a public IP.

   Why the other options are wrong:
   - **a. 17.0.0.1** — first octet 17 is an ordinary Class A public address (only 10.x.x.x is the private Class A block).
   - **b. 168.172.19.34** — a public Class B address; the digits look like "172.168" but the order is reversed.
   - **c. 172.15.29.63** — public. The private Class B block starts at 172.16, so 172.15 is just outside it.

   **Remember for the exam**

   | Class | Private range | CIDR block |
   |---|---|---|
   | A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
   | B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
   | C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

   - Common traps: 172.15.x.x and 172.32.x.x are public; 192.169.x.x is public; 11.x.x.x is public.
   - 127.0.0.1 (loopback) and 169.254.x.x (APIPA) also cannot be public addresses.

   </blockquote>
   </details>

22. **How many address is there 200.10.10.10/20** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 25 (ET: BIBM)]*  
   (a) 4096  
   (b) 1024  
   (c) 2048  
   (d) 1022

   answer: a — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 4096.** A /20 prefix leaves 32 − 20 = 12 host bits, so the block holds $2^{12} = 4096$ addresses.

   The number of addresses in a CIDR block depends only on the host bits.

   - Step 1: Host bits = 32 − 20 = 12
   - Step 2: Total addresses = $2^{12}$ = 4096
   - Step 3: Usable host addresses = 4096 − 2 = 4094

   The block that contains 200.10.10.10/20 is 200.10.0.0 – 200.10.15.255 (third-octet block size = 256 − 240 = 16). The question asks for "addresses", which means the total, so 4096 is the answer; if it asked for usable hosts the answer would be 4094.

   Why the other options are wrong:
   - **(b) 1024** is the size of a /22 block.
   - **(c) 2048** is the size of a /21 block.
   - **(d) 1022** is the usable host count of a /22.

   **Remember for the exam**

   | Prefix | Total addresses | Usable hosts |
   |---|---|---|
   | /19 | 8192 | 8190 |
   | /20 | 4096 | 4094 |
   | /21 | 2048 | 2046 |
   | /22 | 1024 | 1022 |
   | /23 | 512 | 510 |

   - "Addresses" = $2^h$; "usable hosts" = $2^h - 2$.

   </blockquote>
   </details>

23. **Which is suitable subnet mask for 200 host?** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 26 (ET: BIBM)]*  
   (a) 255.255.0.200  
   (b) 255.255.255.0  
   (c) 255.0.0.0  
   (d) 255.255.200.0

   answer: b — 255.255.255.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 255.255.255.0.** 200 hosts need 8 host bits ($2^8 - 2 = 254 \ge 200$), and 8 host bits means the /24 mask 255.255.255.0.

   Pick the smallest number of host bits $h$ with $2^h - 2 \ge 200$:
   - $h = 7$: 126 — too small
   - $h = 8$: 254 — enough

   So the prefix is 32 − 8 = /24, mask 255.255.255.0. This leaves 54 spare addresses, which is the least waste possible.

   Why the other options are wrong:
   - **(a) 255.255.0.200** — not a valid mask. A mask must be a run of 1s followed by 0s; here 0 comes before 200, and 200 (11001000) is not a valid mask octet anyway.
   - **(c) 255.0.0.0** — /8, about 16.7 million hosts, far too big.
   - **(d) 255.255.200.0** — invalid, because 200 = 11001000 has 0s between 1s.

   **Remember for the exam**
   - Valid mask octets are only: 0, 128, 192, 224, 240, 248, 252, 254, 255.
   - Hosts needed → host bits: 2 → 2, 6 → 3, 14 → 4, 30 → 5, 62 → 6, 126 → 7, 254 → 8.

   </blockquote>
   </details>

24. **Which one is Private IP address?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) 192.168.10.10  
   (b) 11.15.10.10  
   (c) 1.1.1.1  
   (d) 172.16.5.3

   answer: a — 192.168.10.10  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 192.168.10.10.** It lies in 192.168.0.0/16, the private Class C block. Note: option (d) 172.16.5.3 is also private, so the question has two correct options; (a) is the answer given by the key.

   **Private IP addresses** are RFC 1918 blocks kept for internal networks. They are not routed on the Internet and need NAT to go online. 192.168.10.10 is inside 192.168.0.0 – 192.168.255.255. But 172.16.5.3 is inside 172.16.0.0 – 172.31.255.255, which is also private, so (d) is equally correct. In the exam, choose (a) if only one answer is allowed, since 192.168.x.x is the most widely known private range.

   Why the other options are wrong:
   - **(b) 11.15.10.10** — public; only 10.x.x.x is the private Class A block, not 11.x.x.x.
   - **(c) 1.1.1.1** — public (Cloudflare's DNS).
   - **(d) 172.16.5.3** — actually private as well (see the note above), so it is not wrong; the option set is faulty.

   **Remember for the exam**

   | Class | Private range | CIDR block |
   |---|---|---|
   | A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
   | B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
   | C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

   - Common traps: 11.x.x.x, 172.15.x.x, 172.32.x.x and 192.169.x.x are public.

   </blockquote>
   </details>

25. **What is the maximum number of IP addresses that can be assigned to be the host on a local subnet that uses the 255.255.255.224 subnet mask?** *[NPCBL Executive Trainee (Software) 2023 CMPCT 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) 16  
   b) 32  
   b) 31  
   d) 30

   answer: d — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) 30.** The mask 255.255.255.224 is /27, which leaves 5 host bits: $2^5 = 32$ addresses, minus 2, gives 30 assignable host addresses.

   - Step 1: 224 = 11100000, so the mask has 24 + 3 = 27 one-bits (/27).
   - Step 2: Host bits = 32 − 27 = 5.
   - Step 3: Total addresses = $2^5$ = 32.
   - Step 4: Subtract the network address (all host bits 0) and the broadcast address (all host bits 1): 32 − 2 = 30.

   Why the other options are wrong:
   - **a) 16** — total addresses of a /28 (255.255.255.240).
   - **b) 32** — total addresses of this /27, but 2 cannot be assigned to hosts.
   - **b) 31** (the second option printed as "b") — only one address subtracted; both network and broadcast must be removed.

   **Remember for the exam**

   | Mask | Prefix | Usable hosts |
   |---|---|---|
   | 255.255.255.192 | /26 | 62 |
   | 255.255.255.224 | /27 | 30 |
   | 255.255.255.240 | /28 | 14 |
   | 255.255.255.248 | /29 | 6 |
   | 255.255.255.252 | /30 | 2 |

   </blockquote>
   </details>

26. **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 483], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) /20  
   (খ) /24  
   (গ) /23  
   (ঘ) /21

   answer: খ — /24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) /24.** To make 10 subnets you must borrow 4 bits ($2^4 = 16 \ge 10$; 3 bits give only 8). So the new prefix is 20 + 4 = /24.

   The address 2.2.2.64/20 tells us the organisation's block is a /20 (the block itself is 2.2.0.0/20). Subnetting adds bits to the prefix.

   - Step 1: Find the smallest $n$ with $2^n \ge 10$. $2^3 = 8$ is too few; $2^4 = 16$ is enough, so $n = 4$.
   - Step 2: New prefix = 20 + 4 = 24.
   - Step 3: Each subnet has 32 − 24 = 8 host bits = 256 addresses (254 usable). There are 16 subnets; 10 are used and 6 are spare.

   This is a standard problem from Forouzan's *Data Communications and Networking*.

   Why the other options are wrong:
   - **(ক) /20** — that is the original block; no subnets are made.
   - **(গ) /23** — borrows 3 bits, giving only 8 subnets (< 10).
   - **(ঘ) /21** — borrows 1 bit, giving only 2 subnets.

   **Remember for the exam**
   - Subnets needed → bits to borrow: 2 → 1, 3–4 → 2, 5–8 → 3, 9–16 → 4, 17–32 → 5.
   - New prefix = old prefix + borrowed bits.
   - Addresses per subnet = $2^{32 - \text{new prefix}}$.

   </blockquote>
   </details>

27. **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914]*  
   (ক) 12.0.0.1  
   (খ) 168.172.19.39  
   (গ) 172.15.14.36  
   (ঘ) 192.168.24.43

   answer: ঘ — 192.168.24.43  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) 192.168.24.43.** It lies in 192.168.0.0/16, a private range; none of the other three addresses falls in any private block.

   RFC 1918 sets aside three ranges as **private IP addresses**. They work only inside local networks and are not routed on the Internet; NAT is needed to reach the Internet from them. 192.168.24.43 is inside 192.168.0.0 – 192.168.255.255, so it is private.

   Why the other options are wrong:
   - **(ক) 12.0.0.1** — public; the private Class A block is 10.x.x.x only.
   - **(খ) 168.172.19.39** — public; the numbers only look like the private ranges.
   - **(গ) 172.15.14.36** — public; the private Class B block runs from 172.16 to 172.31, and 15 is below 16.

   **Remember for the exam**

   | Class | Private range | CIDR block |
   |---|---|---|
   | A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
   | B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
   | C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

   - Not private but special: 127.0.0.0/8 (loopback), 169.254.0.0/16 (APIPA).

   </blockquote>
   </details>

28. **What is the network address for the IP address 178.112.13.10/8?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 126 (ET: N/A)]*  
   a) 178.0.0.0  
   b) 178.112.0.0  
   c) 255.0.0.0  
   d) 255.255.0.0

   answer: a — 178.0.0.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) 178.0.0.0.** A /8 prefix keeps only the first 8 bits (the first octet) as the network part, so all other octets become 0.

   The **network address** is the result of a bitwise AND between the IP address and the subnet mask.

   - Step 1: /8 → mask 255.0.0.0
   - Step 2: 178.112.13.10 AND 255.0.0.0
   - Step 3: 178 AND 255 = 178; 112 AND 0 = 0; 13 AND 0 = 0; 10 AND 0 = 0
   - Step 4: Network address = 178.0.0.0

   Note: in old classful terms 178 would be a Class B address (default /16), but the question gives the prefix /8 explicitly. In CIDR the given prefix always wins.

   Why the other options are wrong:
   - **b) 178.112.0.0** — the network address for /16, not /8.
   - **c) 255.0.0.0** — this is the subnet mask itself, not a network address.
   - **d) 255.255.0.0** — the /16 subnet mask.

   **Remember for the exam**
   - Network address = IP AND mask (host bits → 0).
   - Broadcast address = network address with host bits → 1 (here 178.255.255.255).
   - With a mask of 255 in an octet, keep that octet; with 0, write 0.
   - For a mask octet like 240, use the block-size trick (256 − 240 = 16).

   </blockquote>
   </details>

29. **Which one is the loopback address?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 255.255.255.0  
   b) 127.0.0.1  
   c) 255.0.0.0  
   d) 127.127.127.0

   answer: b — 127.0.0.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 127.0.0.1.** 127.0.0.1 is the standard loopback address, which a computer uses to send traffic to itself.

   The **loopback address** lets a host test its own TCP/IP software without sending anything onto the network. A packet sent to 127.0.0.1 never leaves the machine; the operating system hands it straight back. It has the hostname *localhost*. The whole block 127.0.0.0/8 (127.0.0.0 – 127.255.255.255) is reserved for loopback, but 127.0.0.1 is the address that books and exams name. Running `ping 127.0.0.1` checks whether TCP/IP is installed and working on the computer.

   Why the other options are wrong:
   - **a) 255.255.255.0** — this is the default Class C subnet mask, not an address.
   - **c) 255.0.0.0** — this is the default Class A subnet mask.
   - **d) 127.127.127.0** — it sits inside the 127.0.0.0/8 loopback block, but it is not the standard loopback address; 127.0.0.1 is the expected answer.

   **Remember for the exam**

   | Purpose | Address |
   |---|---|
   | IPv4 loopback | 127.0.0.1 (block 127.0.0.0/8) |
   | IPv6 loopback | ::1 |
   | Limited broadcast | 255.255.255.255 |
   | "This host / any address" | 0.0.0.0 |
   | APIPA (DHCP failed) | 169.254.0.0/16 |

   - Because 127 is reserved, Class A usable networks are 1–126.

   </blockquote>
   </details>

30. **On a class B network, how many hosts are available at each site with subnet mask of 248?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 924]*  
   (a) 16,382  
   (b) 8,190  
   (c) 4,094  
   (d) 2,046

   answer: d — 2,046  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2,046.** For a Class B network, a mask of 255.255.248.0 is /21, leaving 11 host bits, so each subnet has $2^{11} - 2 = 2046$ usable hosts.

   A Class B network has a default mask of 255.255.0.0 (/16). "Subnet mask of 248" means the third octet is 248, so the full mask is 255.255.248.0.

   - Step 1: 248 = 11111000 → 5 more one-bits, so the prefix is 16 + 5 = /21.
   - Step 2: Host bits = 32 − 21 = 11.
   - Step 3: Usable hosts per subnet = $2^{11} - 2$ = 2048 − 2 = 2046.
   - Step 4: Number of subnets = $2^5$ = 32.

   Why the other options are wrong:
   - **(a) 16,382** — usable hosts for /18 (mask 255.255.192.0), 14 host bits.
   - **(b) 8,190** — usable hosts for /19 (255.255.224.0), 13 host bits.
   - **(c) 4,094** — usable hosts for /20 (255.255.240.0), 12 host bits.

   **Remember for the exam**

   | Class B mask | Prefix | Subnets | Hosts per subnet |
   |---|---|---|---|
   | 255.255.192.0 | /18 | 4 | 16,382 |
   | 255.255.224.0 | /19 | 8 | 8,190 |
   | 255.255.240.0 | /20 | 16 | 4,094 |
   | 255.255.248.0 | /21 | 32 | 2,046 |
   | 255.255.252.0 | /22 | 64 | 1,022 |

   </blockquote>
   </details>

31. **Which of the following is not a valid IP address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. 3FFE::1:200:F8FF:FE75:50DF  
   b. 10.25.26.24  
   c. ABCD::100::F8FF:FE75:50DF  
   d. 13.15.17.19

   answer: c — ABCD::100::F8FF:FE75:50DF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. ABCD::100::F8FF:FE75:50DF.** The double colon `::` may appear only **once** in an IPv6 address, and this address uses it twice.

   An **IPv6 address** is 128 bits long. It is written as 8 groups of 4 hexadecimal digits, separated by colons. To make it shorter, two rules are allowed:

   - **Drop leading zeros** in a group: `0db8` can be written `db8`.
   - **Replace one run of all-zero groups with `::`**. The computer fills `::` with as many zero groups as needed to make 8 groups in total.

   If `::` appears twice, the computer cannot know how many zero groups belong to the first `::` and how many to the second. So the address is ambiguous, and RFC 4291 (the IPv6 addressing standard) says `::` can only appear once.

   Why the other options are valid:
   - **a. 3FFE::1:200:F8FF:FE75:50DF** – a correct IPv6 address with a single `::` (it stands for two zero groups).
   - **b. 10.25.26.24** – a normal IPv4 address; every octet is between 0 and 255.
   - **d. 13.15.17.19** – also a normal IPv4 address.

   **Remember for the exam**
   - IPv4 = 32 bits, 4 decimal octets, dotted decimal. IPv6 = 128 bits, 8 hex groups of 16 bits each, colon separated.
   - `::` only once; leading zeros may be dropped, but a group cannot be removed completely without `::`.
   - IPv6 loopback = `::1`; unspecified address = `::`.
   - An IPv4 octet above 255 (e.g. `192.168.1.256`) makes an IPv4 address invalid.
   - IPv6 link-local addresses start with `FE80::/10`.

   </blockquote>
   </details>

32. **Network 10.20.30.0 was assigned to the ITGod company to connect its ISP. The administrator of ITGod would like to configure one router with commands to access the internet. Which commands could be configured on the Gateway Router to allow internet access to the center network?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 82 (ET: N/A)]*  
   A. Gateway(config)# ip route 0.0.0.0 0.0.0.0 10.20.30.2  
   B. Gateway(config)# router rip  
   C. Gateway(config)# network 10.20.30.0  
   D. Gateway(config)# ip default-network 10.20.30.0  
   a. A only  
   b. C only  
   c. A, B and D  
   d. A and D

   answer: d — A and D  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. A and D.** Both commands give the Gateway router a **default route** (also called the *gateway of last resort*), which is what it needs to send any unknown, Internet-bound traffic to the ISP.

   A router forwards a packet only if its routing table has a matching route. The Internet has far too many networks to list one by one, so we add a single "catch-all" route:

   - **A. `ip route 0.0.0.0 0.0.0.0 10.20.30.2`** – a *static default route*. Network `0.0.0.0` with mask `0.0.0.0` matches every destination, so any packet with no better match goes to the next hop `10.20.30.2` (the ISP side).
   - **D. `ip default-network 10.20.30.0`** – a Cisco command that marks the network `10.20.30.0` as a *candidate default*. If the router has a route to it, that route becomes the gateway of last resort. Cisco documents it as another way to set a default route when IP routing is enabled.

   Why the others are not enough:
   - **B. `router rip`** – only starts the RIP routing process. It does not point traffic toward the ISP by itself.
   - **C. `network 10.20.30.0`** – tells RIP which interfaces to advertise on (it is also typed in router-config mode, not global mode). It does not create a path to the Internet.

   **Remember for the exam**
   - Default route in IPv4: `0.0.0.0/0`; in IPv6: `::/0`.
   - `ip default-gateway` is used on a device with routing **off** (e.g. a Layer 2 switch); `ip route 0.0.0.0 0.0.0.0` is used when routing is **on**.
   - `show ip route` shows the "Gateway of last resort" line.
   - Static route syntax: `ip route <network> <mask> <next-hop-IP or exit-interface>`.

   </blockquote>
   </details>

33. **Classless Inter Domain Routing (CIDR) receives a packet with address 131.23.151.76. The routers routing table has the following entries** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 82 (ET: N/A)]*  
   | Prefix | Output Interface |  
   |---|---|  
   | 131.16.0.0/12 | 3 |  
   | 131.28.0.0/14 | 5 |  
   | 131.19.0.0/16 | 2 |  
   | 131.22.0.0/15 | 1 |  
   In which output interface the packet is forwarded to?  
   a. 1  
   b. 2  
   c. 3  
   d. 5

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. 1.** The address matches two entries, and CIDR routers always pick the **longest matching prefix** – here `131.22.0.0/15`, which goes out interface 1.

   **CIDR** (Classless Inter-Domain Routing) writes a network as `address/prefix`, where the prefix is how many leading bits must match. When more than one entry matches, the router chooses the one with the **largest prefix**, because it is the most specific route. This rule is called *longest prefix matching*.

   Check each entry against 131.23.151.76 (only the 2nd octet matters here; 23 = `00010111`):

   | Entry | What must match | 2nd octet range | Does 23 fit? |
   |---|---|---|---|
   | 131.16.0.0/12 | first 12 bits | 16 – 31 | Yes |
   | 131.28.0.0/14 | first 14 bits | 28 – 31 | No |
   | 131.19.0.0/16 | first 16 bits | exactly 19 | No |
   | 131.22.0.0/15 | first 15 bits | 22 – 23 | Yes |

   Two entries match: /12 (interface 3) and /15 (interface 1). The /15 is longer, so the packet leaves on **interface 1**.

   Why the other options are wrong:
   - **b. 2** – 131.19.0.0/16 needs the 2nd octet to be exactly 19.
   - **c. 3** – /12 matches, but it is shorter (less specific) than /15.
   - **d. 5** – 131.28.0.0/14 covers only 28 – 31.

   **Remember for the exam**
   - Longest prefix match = most specific route wins.
   - A /n prefix covers $2^{32-n}$ addresses.
   - Quick method: find the "interesting" octet, compute its block size ($2^{\text{8 - bits used in that octet}}$), and see which block holds the value.
   - This same question appeared in GATE CS (answer: interface 1).

   </blockquote>
   </details>

34. **Suppose you need to assign IPv4 address to two computers of your company so that the both computers belong to the subnet. 255.255.255.240. Which of the following is a valid assignment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 81 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 997]*  
   a. 172.16.5.14 and 172.16.5.17  
   b. 172.16.5.17 and 172.16.5.29  
   c. 172.16.5.29 and 172.16.5.33  
   d. 172.16.5.33 and 172.16.5.4

   answer: b — 172.16.5.17 and 172.16.5.29  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. 172.16.5.17 and 172.16.5.29.** Mask 255.255.255.240 makes subnets of 16 addresses, and both .17 and .29 lie in the same subnet, 172.16.5.16 – 172.16.5.31.

   A **subnet mask** tells which bits of an IP address are the network part. 255.255.255.240 is `/28` (28 ones). In the last octet, 240 = `11110000`, so 4 bits are for hosts. That gives a **block size** of $2^4 = 16$. Subnets in the last octet start at 0, 16, 32, 48, …

   | Subnet | Network address | Usable hosts | Broadcast |
   |---|---|---|---|
   | 1 | .0 | .1 – .14 | .15 |
   | 2 | .16 | .17 – .30 | .31 |
   | 3 | .32 | .33 – .46 | .47 |

   Both 17 and 29 are usable hosts in the .16 subnet, so the two computers are on the same subnet.

   Why the other options are wrong:
   - **a. .14 and .17** – .14 is in the .0 subnet, .17 is in the .16 subnet.
   - **c. .29 and .33** – .29 is in .16 subnet, .33 is in .32 subnet.
   - **d. .33 and .4** – .33 is in .32 subnet, .4 is in .0 subnet.

   **Remember for the exam**
   - Block size = 256 − (mask octet). For .240 it is 16; .224 → 32; .192 → 64.
   - First address of a block = network address; last = broadcast; they cannot be given to hosts.
   - Usable hosts per subnet = $2^{h} - 2$ (h = host bits). For /28: 14.

   </blockquote>
   </details>

35. **Class C IP address is for ________ bit network.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: A — 24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) 24.** In classful addressing, a Class C address uses its first **24 bits** (3 octets) as the network part and the last 8 bits as the host part.

   **Classful addressing** was the original IPv4 scheme. The first few bits (and so the first octet) decide the class, and the class fixes how many bits belong to the network. A Class C address always begins with the bits `110`, so its first octet is 192 – 223. Its default mask is 255.255.255.0 (/24). With only 8 host bits, one Class C network has $2^8 - 2 = 254$ usable hosts.

   Why the other options are wrong:
   - **B) 32** – that is the length of the *whole* IPv4 address, not its network part.
   - **C) 64** – the network prefix size of a normal IPv6 subnet, not IPv4.
   - **D) 128** – the total length of an IPv6 address.

   **Remember for the exam**

   | Class | First octet | Network / host bits | Default mask | Usable hosts per network |
   |---|---|---|---|---|
   | A | 1 – 126 | 8 / 24 | 255.0.0.0 (/8) | 2²⁴ − 2 = 16,777,214 |
   | B | 128 – 191 | 16 / 16 | 255.255.0.0 (/16) | 2¹⁶ − 2 = 65,534 |
   | C | 192 – 223 | 24 / 8 | 255.255.255.0 (/24) | 2⁸ − 2 = 254 |
   | D | 224 – 239 | no split | none | multicast |
   | E | 240 – 255 | no split | none | reserved / experimental |

   - 127.x.x.x is reserved for loopback, so it is not used as a normal Class A network.

   </blockquote>
   </details>

36. **উল্লেখিত কোনটি Private IP address?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 197 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   A) 192.169.10.10  
   B) 11.5.10.10  
   C) 1.1.1.1  
   D) 172.16.5.3

   answer: D — 172.16.5.3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) 172.16.5.3.** It lies in 172.16.0.0 – 172.31.255.255, one of the three **private** IPv4 ranges set by RFC 1918.

   A **private IP address** is used only inside a home or office network. Routers on the Internet do not forward it. To reach the Internet, a private address is translated into a public one by **NAT** (Network Address Translation). A **public IP address** is unique on the whole Internet.

   Why the other options are wrong:
   - **A) 192.169.10.10** – a trap. The private Class C block is **192.168**.x.x; 192.169 is public.
   - **B) 11.5.10.10** – the private Class A block is **10**.x.x.x only; 11.x.x.x is public.
   - **C) 1.1.1.1** – a public address (well known as Cloudflare's public DNS server).

   **Remember for the exam**

   | Class | Private range | CIDR |
   |---|---|---|
   | A | 10.0.0.0 – 10.255.255.255 | 10.0.0.0/8 |
   | B | 172.16.0.0 – 172.31.255.255 | 172.16.0.0/12 |
   | C | 192.168.0.0 – 192.168.255.255 | 192.168.0.0/16 |

   - 127.0.0.0/8 = loopback (127.0.0.1 = localhost).
   - 169.254.0.0/16 = link-local / APIPA (given when DHCP fails).
   - 100.64.0.0/10 = carrier-grade NAT shared space.
   - 172.32.x.x is **public** – the private B range stops at 172.31.

   </blockquote>
   </details>

37. **A Class C IP address uses ___ bits for the network part.** *[Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   (a) 8  
   (b) 16  
   (c) 24  
   (d) 30

   answer: c — 24  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 24.** A Class C address keeps the first **24 bits** (three octets) for the network and only the last 8 bits for hosts.

   In classful IPv4 addressing, the leading bits fix the class and the split between the **network ID** (which network) and the **host ID** (which device on that network). Class C starts with `110`, so its first octet is 192 – 223. The default mask 255.255.255.0 has 24 ones, which is the network part. Only 8 host bits remain, so a Class C network has $2^8 - 2 = 254$ usable hosts.

   ![Network ID and host ID split for IPv4 classes A to E: Class A uses the first 8 bits for network ID, Class B 16 bits, Class C 24 bits, while Class D and E have no host part](images/computer-networks-classful-network-id-host-id.webp)
   *Figure: Network ID and host ID in each IPv4 class. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) 8** – network bits of Class A.
   - **(b) 16** – network bits of Class B.
   - **(d) 30** – a /30 prefix used for point-to-point links, not a class.

   **Remember for the exam**
   - Class A: 8 network bits, starts with `0`, 1 – 126.
   - Class B: 16 network bits, starts with `10`, 128 – 191.
   - Class C: 24 network bits, starts with `110`, 192 – 223.
   - Class D (`1110`, 224 – 239) = multicast; Class E (`1111`, 240 – 255) = reserved.
   - Usable hosts = $2^{\text{host bits}} - 2$: A → 16,777,214; B → 65,534; C → 254.

   </blockquote>
   </details>

38. **Suppose, a Class C network address is 192.168.10.0 and subnet mask is 255.255.255.192. How many valid hosts per subnet can be obtainable?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 968]*  
   a) 62  
   b) 30  
   c) 14  
   d) 6

   answer: a — 62  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) 62.** Mask 255.255.255.192 is /26, which leaves 6 host bits, so each subnet has $2^6 - 2 = 62$ usable host addresses.

   A **subnet mask** marks the network bits with 1s and the host bits with 0s. The last octet 192 = `11000000`: 2 bits are borrowed for subnets and 6 bits stay for hosts.

   - Subnets: $2^2 = 4$ (block size 256 − 192 = 64: .0, .64, .128, .192).
   - Addresses per subnet: $2^6 = 64$.
   - Usable hosts: 64 − 2 = **62**. We subtract 2 because the first address is the *network address* and the last is the *broadcast address*; neither can be given to a host.

   Example: subnet 192.168.10.0/26 → hosts 192.168.10.1 – 192.168.10.62, broadcast 192.168.10.63.

   ![Subnet mask 255.255.255.0 shown in binary: 1s mark the network part and 0s mark the host part](images/computer-networks-subnet-mask-network-host-bits.webp)
   *Figure: In a subnet mask, 1 bits = network part, 0 bits = host part. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **b) 30** – hosts for .224 (/27).
   - **c) 14** – hosts for .240 (/28).
   - **d) 6** – hosts for .248 (/29).

   **Remember for the exam**

   | Mask (last octet) | Prefix in Class C | Subnet bits | Subnets | Host bits | Usable hosts | Block size |
   |---|---|---|---|---|---|---|
   | .128 | /25 | 1 | 2 | 7 | 126 | 128 |
   | .192 | /26 | 2 | 4 | 6 | 62 | 64 |
   | .224 | /27 | 3 | 8 | 5 | 30 | 32 |
   | .240 | /28 | 4 | 16 | 4 | 14 | 16 |
   | .248 | /29 | 5 | 32 | 3 | 6 | 8 |
   | .252 | /30 | 6 | 64 | 2 | 2 | 4 |

   </blockquote>
   </details>

39. **How many IP addresses can be assigned using IPv4 techniques?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 167 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 985], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 952]*  
   a) 2^{32}  
   b) 2^{64}  
   c) 4^{32}  
   d) 4^{64}

   answer: a — 2^{32}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) 2^{32}.** An IPv4 address is 32 bits long, so there are $2^{32}$ possible addresses (about 4.29 billion).

   Each bit can be 0 or 1. With 32 bits, the number of different patterns is $2 \times 2 \times \dots$ (32 times) $= 2^{32} = 4,294,967,296$. That is the full IPv4 address space. In practice fewer addresses are usable on the Internet, because some blocks are reserved (private, loopback, multicast and so on). This shortage is the main reason IPv6 was created.

   Why the other options are wrong:
   - **b) 2^{64}** – 64 bits is the size of the *interface ID* half of an IPv6 address, not an IPv4 address.
   - **c) 4^{32}** – equals $2^{64}$; wrong for the same reason.
   - **d) 4^{64}** – equals $2^{128}$, which is the IPv6 address space.

   **Remember for the exam**
   - IPv4: 32 bits, 4 octets, $2^{32} \approx 4.3$ billion addresses, dotted-decimal notation.
   - IPv6: 128 bits, 8 groups of 16 bits, $2^{128}$ addresses, hexadecimal with colons.
   - Each IPv4 octet = 8 bits, value 0 – 255.
   - IPv4 header minimum 20 bytes; IPv6 base header fixed 40 bytes.

   </blockquote>
   </details>

40. **Which class of IP address provides a maximum of only 254 host address per network ID?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) Class A  
   (b) Class B  
   (c) Class C  
   (d) Class D

   answer: c — Class C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Class C.** Class C keeps only 8 bits for hosts, so one network can have at most $2^8 - 2 = 254$ host addresses.

   In classful IPv4 addressing, each class fixes how many bits are for the **network** and how many for the **host**. The number of usable hosts is $2^{h} - 2$, where $h$ is the host bits. We subtract 2 because the all-0s host part is the network address and the all-1s host part is the broadcast address. For Class C, $h = 8$, so 256 − 2 = 254.

   Why the other options are wrong:
   - **(a) Class A** – 24 host bits → 16,777,214 hosts per network.
   - **(b) Class B** – 16 host bits → 65,534 hosts per network.
   - **(d) Class D** – used for **multicast** groups; it has no network/host split and no host addresses.

   **Remember for the exam**

   | Class | First octet | Network / host bits | Default mask | Usable hosts per network |
   |---|---|---|---|---|
   | A | 1 – 126 | 8 / 24 | 255.0.0.0 (/8) | 2²⁴ − 2 = 16,777,214 |
   | B | 128 – 191 | 16 / 16 | 255.255.0.0 (/16) | 2¹⁶ − 2 = 65,534 |
   | C | 192 – 223 | 24 / 8 | 255.255.255.0 (/24) | 2⁸ − 2 = 254 |
   | D | 224 – 239 | no split | none | multicast |
   | E | 240 – 255 | no split | none | reserved / experimental |

   - Number of networks: Class A $2^7 = 128$ (126 usable), Class B $2^{14} = 16,384$, Class C $2^{21} = 2,097,152$.

   </blockquote>
   </details>

41. **192.168.1.100 এই IP address টি কোন class এর অন্তর্ভুক্ত?** *[BPSC Assistant Network Engineer 2019 CMPCT 194 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 466]*  
   A) Class A  
   B) Class B  
   C) Class C  
   D) Class D

   answer: C — Class C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Class C.** The class is decided by the first octet. 192 falls in the Class C range 192 – 223.

   In classful addressing you only need to look at the **first octet** (the first 8 bits). Class C addresses start with the bits `110`, which gives first-octet values 192 (`11000000`) to 223 (`11011111`). So 192.168.1.100 is Class C, with default mask 255.255.255.0: network part 192.168.1, host part 100. It is also a **private** address (192.168.0.0/16 is reserved for private networks).

   ![IPv4 address classes A to E with their leading bits and network/host bit split: Class A 8 network bits, Class B 16, Class C 24, Class D multicast, Class E reserved](images/computer-networks-classful-ip-address-classes.webp)
   *Figure: IPv4 classes and their network/host bits. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **A) Class A** – first octet 1 – 126.
   - **B) Class B** – first octet 128 – 191.
   - **D) Class D** – first octet 224 – 239 (multicast).

   **Remember for the exam**

   | Class | First octet | Network / host bits | Default mask | Usable hosts per network |
   |---|---|---|---|---|
   | A | 1 – 126 | 8 / 24 | 255.0.0.0 (/8) | 2²⁴ − 2 = 16,777,214 |
   | B | 128 – 191 | 16 / 16 | 255.255.0.0 (/16) | 2¹⁶ − 2 = 65,534 |
   | C | 192 – 223 | 24 / 8 | 255.255.255.0 (/24) | 2⁸ − 2 = 254 |
   | D | 224 – 239 | no split | none | multicast |
   | E | 240 – 255 | no split | none | reserved / experimental |

   </blockquote>
   </details>

42. **Which of the following TCP/IP addresses constitute the loopback address?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 CMPCT 208 (ET: AUST)], [NPU PreliAna clouditorg exam], [ICB Assistant Programmer 2017 NPU PreliAna 486], [Sonali Bank Ltd. Assistant Programmer 2016 NPU PreliAna 486], [Combined Bank Officer (IT/ICT) 2019 NPU PreliAna 1016], [ICB Assistant Programmer 2017 NPU PreliAna 1032], [Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) 127.0.0.1.** 127.0.0.1 is the standard **loopback** address (hostname `localhost`); traffic sent to it never leaves the computer.

   A **loopback address** sends packets back to the same device. It is used to test that the computer's own TCP/IP software (its *network stack*) works, and to run and test network programs locally without a real network. The whole block 127.0.0.0/8 (127.0.0.0 – 127.255.255.255) is reserved for loopback, but 127.0.0.1 is the address everyone uses. `ping 127.0.0.1` checks the local stack only.

   Why the other options are wrong:
   - **A) 1.1.1.1** – a normal public address (Cloudflare's public DNS).
   - **B) 255.255.255.255** – the *limited broadcast* address; it reaches every host on the local network.
   - **C) 127.0.0.0** – inside the loopback block, but it is the block's *network address*, not a host address, so it is not "the" loopback address used for testing.

   **Remember for the exam**
   - IPv4 loopback: 127.0.0.1 (block 127.0.0.0/8); IPv6 loopback: `::1`.
   - `localhost` → 127.0.0.1.
   - 0.0.0.0 = "this host / any address"; in routing, 0.0.0.0/0 = default route.
   - 255.255.255.255 = limited broadcast; 169.254.x.x = APIPA (no DHCP).
   - Because 127 is reserved, Class A usable networks are 1 – 126.

   </blockquote>
   </details>

43. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask used should be:** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 209 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 246 (ET: N/A)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 1023], [Sonali Bank Limited Assistant Engineer (IT) 2016 NPU PreliAna 1042], [Combined Bank Assistant Maintenance Engineer 2018 NPU PreliAna 485], [Sonali Bank Ltd. Assistant Engineer 2016 NPU PreliAna 486], [Combined Bank Maintenance Engineer 2018 CMPCT 225 (ET: N/A)]*  
   A) 255.255.255.0  
   B) 255.255.255.192  
   C) 255.255.255.240  
   D) 255.255.255.78

   answer: C — 255.255.255.240  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) 255.255.255.240.** Borrowing 4 host bits gives 16 (old rule: 14) subnets, and the 4 remaining host bits give exactly 14 usable hosts per subnet.

   A Class C network has 8 host bits in the last octet. To make subnets we **borrow** some of those host bits:

   - Need 14 subnets → borrow $n$ bits so that $2^n \ge 14$ → $n = 4$ gives 16 subnets.
   - Hosts left: $8 - 4 = 4$ bits → $2^4 - 2 = 14$ usable hosts per subnet. This exactly meets "up to 14 hosts".
   - Mask: 4 borrowed bits in the last octet = `11110000` = 240 → **255.255.255.240** (/28).

   (Older textbooks used the rule $2^n - 2$ subnets, which also gives exactly **14** subnets for 4 bits – that is why the question says "a maximum of 14 subnets".)

   Why the other options are wrong:
   - **A) 255.255.255.0** – no bits borrowed; one network of 254 hosts, no subnets.
   - **B) 255.255.255.192** – /26: only 4 subnets of 62 hosts each.
   - **D) 255.255.255.78** – not a valid mask; 78 = `01001110`, and a mask's 1s must be continuous from the left.

   **Remember for the exam**
   - Subnets = $2^{\text{borrowed bits}}$; hosts = $2^{\text{host bits}} - 2$.
   - Valid mask octet values only: 0, 128, 192, 224, 240, 248, 252, 254, 255.

   | Mask (last octet) | Prefix in Class C | Subnet bits | Subnets | Host bits | Usable hosts | Block size |
   |---|---|---|---|---|---|---|
   | .128 | /25 | 1 | 2 | 7 | 126 | 128 |
   | .192 | /26 | 2 | 4 | 6 | 62 | 64 |
   | .224 | /27 | 3 | 8 | 5 | 30 | 32 |
   | .240 | /28 | 4 | 16 | 4 | 14 | 16 |
   | .248 | /29 | 5 | 32 | 3 | 6 | 8 |
   | .252 | /30 | 6 | 64 | 2 | 2 | 4 |

   </blockquote>
   </details>

44. **What is the maximum number of IP addresses that can be assigned to hosts on a local subnet that uses the 255.255.255.224 subnet mask?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)], [NPU PreliAna clouditorg exam]*  
   a. 14  
   b. 15  
   c. 16  
   d. 30

   answer: d — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. 30.** Mask 255.255.255.224 is /27, which leaves 5 host bits: $2^5 = 32$ addresses, of which $32 - 2 = 30$ can be given to hosts.

   The last octet 224 = `11100000`. Three 1s are network (subnet) bits and five 0s are host bits. Each subnet therefore has 32 addresses (block size 256 − 224 = 32). Two of them are reserved:

   - the first address (all host bits 0) = **network address**,
   - the last address (all host bits 1) = **broadcast address**.

   So the assignable host addresses are 30. Example: 192.168.1.32/27 → hosts .33 – .62, broadcast .63.

   Why the other options are wrong:
   - **a. 14** – that is for .240 (/28).
   - **b. 15** – never a valid answer; usable hosts are always $2^h - 2$, an even number.
   - **c. 16** – the block size of /28, not the host count of /27.

   **Remember for the exam**

   | Mask (last octet) | Prefix in Class C | Subnet bits | Subnets | Host bits | Usable hosts | Block size |
   |---|---|---|---|---|---|---|
   | .128 | /25 | 1 | 2 | 7 | 126 | 128 |
   | .192 | /26 | 2 | 4 | 6 | 62 | 64 |
   | .224 | /27 | 3 | 8 | 5 | 30 | 32 |
   | .240 | /28 | 4 | 16 | 4 | 14 | 16 |
   | .248 | /29 | 5 | 32 | 3 | 6 | 8 |
   | .252 | /30 | 6 | 64 | 2 | 2 | 4 |

   - /30 (2 hosts) is the usual choice for a point-to-point router link.

   </blockquote>
   </details>

45. **You need to subnet a network that has 5 subnets, each with at least 16 hosts. Which classful subnet mask you use?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. 255.255.255.192  
   b. 255.255.255.248  
   c. 255.255.255.224  
   d. 255.255.255.240

   answer: c — 255.255.255.224  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. 255.255.255.224.** It gives 8 subnets (at least 5 needed) and 30 hosts per subnet (at least 16 needed). It is the only option that meets both needs.

   When you choose a mask, check **two** things: enough subnets *and* enough hosts in each.

   - Step 1: Subnets – need 5. Borrow $n$ bits with $2^n \ge 5$ → $n = 3$ (8 subnets).
   - Step 2: Hosts – the remaining $8 - 3 = 5$ bits give $2^5 - 2 = 30$ hosts, which is $\ge 16$.
   - Step 3: Mask – 3 borrowed bits = `11100000` = 224 → **255.255.255.224** (/27).

   Why the other options are wrong:
   - **a. 255.255.255.192** (/26) – 62 hosts are fine, but only 4 subnets, fewer than 5.
   - **b. 255.255.255.248** (/29) – 32 subnets, but only 6 hosts each.
   - **d. 255.255.255.240** (/28) – 16 subnets, but only 14 hosts each, fewer than 16.

   **Remember for the exam**
   - Borrowing more bits = more subnets but fewer hosts per subnet (and the other way round).
   - "At least 16 hosts" needs 5 host bits, because 4 bits give only 14.

   | Mask (last octet) | Prefix in Class C | Subnet bits | Subnets | Host bits | Usable hosts | Block size |
   |---|---|---|---|---|---|---|
   | .128 | /25 | 1 | 2 | 7 | 126 | 128 |
   | .192 | /26 | 2 | 4 | 6 | 62 | 64 |
   | .224 | /27 | 3 | 8 | 5 | 30 | 32 |
   | .240 | /28 | 4 | 16 | 4 | 14 | 16 |
   | .248 | /29 | 5 | 32 | 3 | 6 | 8 |
   | .252 | /30 | 6 | 64 | 2 | 2 | 4 |

   </blockquote>
   </details>

46. **The network address of 172.16.0.0/19 provides how many subnets and hosts?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. 7 subnets, 30 hosts each  
   b. 8 subnets, 8190 hosts each  
   c. 8 subnets, 2046 hosts each  
   d. 7 subnets, 2046 hosts each

   answer: b — 8 subnets, 8190 hosts each  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. 8 subnets, 8190 hosts each.** 172.16.0.0 is a Class B network (default /16). A /19 borrows 3 bits, giving $2^3 = 8$ subnets, and leaves 13 host bits, giving $2^{13} - 2 = 8190$ hosts per subnet.

   - Step 1: Class – first octet 172 is in 128 – 191, so it is Class B with a default /16 mask.
   - Step 2: Borrowed bits – 19 − 16 = **3** → subnets = $2^3 = 8$.
   - Step 3: Host bits – 32 − 19 = **13** → hosts = $2^{13} - 2 = 8192 - 2 = 8190$.
   - Step 4: Mask – /19 = 255.255.224.0; block size in the 3rd octet = 32 (subnets 172.16.0.0, .32.0, .64.0, … .224.0).

   Why the other options are wrong:
   - **a. 7 subnets, 30 hosts** – 30 hosts would be a /27 in the last octet; 7 is not a power of two.
   - **c. 8 subnets, 2046 hosts** – 2046 hosts = 11 host bits, i.e. /21.
   - **d. 7 subnets, 2046 hosts** – both numbers are wrong.

   **Remember for the exam**
   - Subnets = $2^{(\text{new prefix} - \text{default prefix})}$; hosts = $2^{(32 - \text{prefix})} - 2$.
   - Class B quick list: /17 → 2 subnets, 32,766 hosts; /18 → 4, 16,382; /19 → 8, 8,190; /20 → 16, 4,094; /21 → 32, 2,046; /22 → 64, 1,022.

   </blockquote>
   </details>

47. **What is the subnetwork number of a host with an IP address of 172.16.66.0/21?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. 172.16.36.0  
   b. 172.16.48.0  
   c. 172.16.64.0  
   d. 172.16.0.0

   answer: c — 172.16.64.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. 172.16.64.0.** A /21 mask is 255.255.248.0, so subnets go up in steps of 8 in the third octet, and 66 falls in the subnet that starts at 64.

   The **subnetwork number** (network address) is found by ANDing the IP address with the mask, or more quickly with the block size:

   - Step 1: /21 = 8 + 8 + 5 → the third octet has 5 network bits: `11111000` = 248. Mask = 255.255.248.0.
   - Step 2: Block size in the third octet = 256 − 248 = **8**. Subnets: 0, 8, 16, …, 56, **64**, 72, …
   - Step 3: 66 is between 64 and 71, so the subnet is **172.16.64.0**.

   Check in binary: 66 = `01000010`, AND 248 = `11111000` → `01000000` = 64. Range: 172.16.64.0 – 172.16.71.255 (broadcast 172.16.71.255).

   Why the other options are wrong:
   - **a. 172.16.36.0** – 36 is not a multiple of 8, so it cannot be a /21 subnet.
   - **b. 172.16.48.0** – a real /21 subnet, but it covers only 48 – 55.
   - **d. 172.16.0.0** – the Class B major network, not the /21 subnet.

   **Remember for the exam**
   - Network address = IP AND mask.
   - Block size = 256 − (mask value in the interesting octet).
   - Broadcast = next subnet's address − 1.

   </blockquote>
   </details>

48. **Which of the following classes is the address 208.177.23.1?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Class A  
   b. Class B  
   c. Class C  
   d. Class D

   answer: c — Class C  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Class C.** The first octet is 208, and Class C covers first octets 192 – 223.

   The class of an IPv4 address depends only on its **first octet**. 208 in binary is `11010000`. It starts with `110`, which is the Class C pattern. So 208.177.23.1 is Class C, with default mask 255.255.255.0 – network part 208.177.23 and host part 1.

   Why the other options are wrong:
   - **a. Class A** – first octet 1 – 126 (leading bit `0`).
   - **b. Class B** – first octet 128 – 191 (leading bits `10`).
   - **d. Class D** – first octet 224 – 239 (leading bits `1110`), used for multicast.

   **Remember for the exam**

   | Class | First octet | Network / host bits | Default mask | Usable hosts per network |
   |---|---|---|---|---|
   | A | 1 – 126 | 8 / 24 | 255.0.0.0 (/8) | 2²⁴ − 2 = 16,777,214 |
   | B | 128 – 191 | 16 / 16 | 255.255.0.0 (/16) | 2¹⁶ − 2 = 65,534 |
   | C | 192 – 223 | 24 / 8 | 255.255.255.0 (/24) | 2⁸ − 2 = 254 |
   | D | 224 – 239 | no split | none | multicast |
   | E | 240 – 255 | no split | none | reserved / experimental |

   </blockquote>
   </details>

49. **Two networks in different offices have been using DHCP set up for 192.168.00/24. After consolidating the offices networks, they have run out of IP Addresses. Which of the following is the MOST cost effect solution?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Request another class C IP scope from the ISP  
   b. Switch to static IP addressing  
   c. Change the subnet mask to 255.255.254.0  
   d. Add a router to connect both networks

   answer: c — Change the subnet mask to 255.255.254.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Change the subnet mask to 255.255.254.0.** Moving from /24 to /23 doubles the address space from 254 to 510 usable hosts, using the same addresses and the same hardware – so it costs nothing.

   The offices use 192.168.0.0/24, which gives only $2^8 - 2 = 254$ host addresses. Changing the mask to 255.255.254.0 (/23) gives 9 host bits: $2^9 - 2 = 510$ hosts. The combined network becomes 192.168.0.0 – 192.168.1.255. Only the DHCP scope and the mask on the devices need to be updated. This trick of joining two networks into a larger one by shortening the prefix is called **supernetting** (route aggregation).

   Why the other options are wrong:
   - **a. Request another class C scope from the ISP** – 192.168.x.x is a private range; the ISP does not supply it, and buying extra addresses costs money.
   - **b. Switch to static IP addressing** – does not create any new addresses; it only adds manual work.
   - **d. Add a router** – costs money for new hardware and still leaves each side with only 254 addresses.

   **Remember for the exam**
   - Hosts = $2^{(32 - \text{prefix})} - 2$: /24 → 254, /23 → 510, /22 → 1022.
   - Making the prefix shorter (fewer 1s in the mask) = bigger network; longer prefix = smaller subnets.
   - **DHCP** (Dynamic Host Configuration Protocol) hands out addresses automatically from a pool called a *scope*.

   </blockquote>
   </details>

50. **Which of the following subnet masks identifies 192.168.7.1 and 192.168.8.1 as being on the same subnet?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. 255.255.240.0  
   b. 255.255.255.128  
   c. 255.255.255.0  
   d. 255.255.255.240

   answer: a — 255.255.240.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. 255.255.240.0.** With a /20 mask, the third octet grows in blocks of 16 (0 – 15, 16 – 31, …). Both 7 and 8 fall in the 0 – 15 block, so both hosts are in subnet 192.168.0.0.

   Two addresses are on the same subnet when **(address AND mask)** gives the same network address for both.

   - 255.255.240.0: third-octet block size = 256 − 240 = 16. 7 AND 240 = 0, and 8 AND 240 = 0 → both give 192.168.0.0. **Same subnet.**
   - In binary: 7 = `00000111`, 8 = `00001000`; the mask 240 = `11110000` looks only at the top 4 bits, which are `0000` in both.

   Why the other options are wrong:
   - **b. 255.255.255.128** – the full third octet is network, and 7 ≠ 8, so they are on different subnets (192.168.7.0 and 192.168.8.0).
   - **c. 255.255.255.0** – same problem: 192.168.7.0 vs 192.168.8.0.
   - **d. 255.255.255.240** – even smaller subnets; still different third octets.

   **Remember for the exam**
   - Rule: same subnet ⇔ same result of IP AND mask.
   - Any mask that covers the full third octet (255.255.255.x) can never put two addresses with different third octets together.
   - Third-octet block sizes: 255.255.248.0 → 8; 255.255.240.0 → 16; 255.255.224.0 → 32; 255.255.192.0 → 64.

   </blockquote>
   </details>

51. **Address block 192.168.16.0/20 contains ______ IP addresses.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 832]*  
   (a) 1024  
   (b) 4096  
   (c) 2048  
   (d) 65536

   answer: b — 4096  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 4096.** A /20 block has $32 - 20 = 12$ host bits, so it contains $2^{12} = 4096$ IP addresses.

   In CIDR notation `a.b.c.d/n`, the first $n$ bits are fixed (network prefix) and the remaining $32 - n$ bits can take any value. So the number of addresses in the block is $2^{32-n}$.

   - Prefix length: 20
   - Free bits: 32 − 20 = 12
   - Addresses: $2^{12} = 4096$ (the question asks for all addresses, so no −2 here)

   The block 192.168.16.0/20 runs from 192.168.16.0 to 192.168.31.255 (16 values in the third octet × 256 = 4096).

   Why the other options are wrong:
   - **(a) 1024** – that is a /22 block ($2^{10}$).
   - **(c) 2048** – that is a /21 block ($2^{11}$).
   - **(d) 65536** – that is a /16 block ($2^{16}$).

   **Remember for the exam**
   - Addresses in a block = $2^{32-n}$; usable hosts = $2^{32-n} - 2$.
   - Quick list: /24 = 256, /23 = 512, /22 = 1024, /21 = 2048, /20 = 4096, /16 = 65,536.
   - The first address of a CIDR block must be divisible by the block size (here third octet 16 is a multiple of 16).

   </blockquote>
   </details>

52. **In the IPv4 addressing format, the number of networks allowed under Class C addresses is –** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 2^14  
   B) 2^17  
   C) 2^21  
   D) 2^24

   answer: C — 2^21  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) 2^21.** A Class C address has 24 network bits, but its first 3 bits are always fixed as `110`. Only the remaining **21 bits** can change, so there are $2^{21}$ = 2,097,152 Class C networks.

   **What is classful addressing?** In the old (classful) IPv4 scheme, every 32-bit address is split into two parts:

   - **Network ID**: tells which network.
   - **Host ID**: tells which device on that network.

   The class decides where the split happens. The first few bits of the address decide the class, and these fixed bits are **not** free to count networks.

   **How to count the networks (simple method)**

   - Number of networks = $2^{(\text{network bits} - \text{fixed leading bits})}$
   - Class C: network bits = 24, fixed leading bits = 3 (`110`), so free bits = 24 − 3 = 21.
   - Networks = $2^{21}$ = 2,097,152.
   - Each Class C network has 8 host bits, so $2^8 - 2$ = 254 usable hosts.

   | Class | Leading bits | Network bits | Free network bits | Number of networks | Usable hosts per network |
   |---|---|---|---|---|---|
   | A | `0` | 8 | 7 | $2^7$ = 128 (126 usable) | $2^{24} - 2$ |
   | B | `10` | 16 | 14 | $2^{14}$ = 16,384 | $2^{16} - 2$ = 65,534 |
   | C | `110` | 24 | 21 | $2^{21}$ = 2,097,152 | $2^8 - 2$ = 254 |

   **Why the other options are wrong**

   - A) 2^14: this is the number of **Class B** networks (16 − 2 fixed bits = 14).
   - B) 2^17: no class gives 17 free network bits; it is a distractor.
   - D) 2^24: this is the number of **host addresses** in one Class A network (24 host bits), not a count of Class C networks. It also wrongly uses all 24 Class C network bits without removing the 3 fixed bits.

   **Remember for the exam**

   - Class A: first octet 1 – 126, Class B: 128 – 191, Class C: 192 – 223, Class D (multicast): 224 – 239, Class E (reserved): 240 – 255.
   - Networks: A = $2^7$, B = $2^{14}$, C = $2^{21}$.
   - Hosts per network: A = $2^{24} - 2$, B = $2^{16} - 2$, C = $2^{8} - 2$.
   - Classful addressing is now replaced by CIDR (1993), but exams still ask these counts.

   *Sources: Wikipedia "Classful network"; Oracle "System Administration Guide: IP Services" (IPv4 address classes).*

   </blockquote>
   </details>

## OSI & TCP-IP Model (33)

1. **Which OSI layer is responsible for logical addressing and routing?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data Link layer  
   B) Network layer  
   C) Transport layer  
   D) Session layer

   answer: B — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) Network layer.** The Network layer (Layer 3) gives each device a logical (IP) address and chooses the path a packet takes between networks – this is called routing.

   **Logical addressing** means an address given by software and network design, such as an IP address, instead of the fixed hardware (MAC) address. **Routing** means deciding the best path from the source network to the destination network. Both are Layer 3 jobs. Routers work at this layer: they read the destination IP address of each packet and forward it toward the right network.

   Why the other options are wrong:
   - **A) Data Link layer** – uses *physical* (MAC) addresses and moves frames only within one local network.
   - **C) Transport layer** – end-to-end delivery between processes using port numbers (TCP/UDP), plus reliability and flow control.
   - **D) Session layer** – sets up, manages and ends sessions (dialogs) between applications.

   **Remember for the exam**

   | OSI layer | Data unit | Addressing | Device | Example protocols |
   |---|---|---|---|---|
   | Transport (4) | Segment | Port number | – | TCP, UDP |
   | Network (3) | Packet | IP (logical) address | Router | IP, ICMP, OSPF, RIP, BGP |
   | Data Link (2) | Frame | MAC (physical) address | Switch, bridge | Ethernet, PPP, ARP* |
   | Physical (1) | Bit | – | Hub, repeater | cables, signals |

   *ARP links Layer 3 and Layer 2; most books place it at the network layer in TCP/IP terms.
   - Network layer jobs: logical addressing, routing (best path), forwarding, fragmentation (IPv4).

   </blockquote>
   </details>

2. **Which OSI layer is responsible for routing packets between networks?** *[Combined Bank Assistant Programmer 31.10.2026 NPU PreliAna 767]*  
   (a) Physical layer  
   (b) Data Link layer  
   (c) Network layer  
   (d) Presentation layer

   answer: c — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Network layer.** The Network layer (Layer 3) moves packets from one network to another by choosing the best path – routing – using IP addresses.

   When data must cross several networks, something has to decide which way to send it at every hop. That is the Network layer's job. A **router** reads the packet's destination IP address, looks in its **routing table** (a list of known networks and where to send them), and forwards the packet out of the correct interface. Routing protocols such as RIP, OSPF and BGP help routers build these tables.

   Why the other options are wrong:
   - **(a) Physical layer** – only sends raw bits as electrical, light or radio signals.
   - **(b) Data Link layer** – delivers frames between two devices on the *same* link using MAC addresses (node-to-node), not between networks.
   - **(d) Presentation layer** – handles data format, encryption and compression.

   **Remember for the exam**

   | OSI layer | Data unit | Addressing | Device | Example protocols |
   |---|---|---|---|---|
   | Transport (4) | Segment | Port number | – | TCP, UDP |
   | Network (3) | Packet | IP (logical) address | Router | IP, ICMP, OSPF, RIP, BGP |
   | Data Link (2) | Frame | MAC (physical) address | Switch, bridge | Ethernet, PPP, ARP* |
   | Physical (1) | Bit | – | Hub, repeater | cables, signals |

   *ARP links Layer 3 and Layer 2; most books place it at the network layer in TCP/IP terms.
   - Network layer jobs: logical addressing, routing (best path), forwarding, fragmentation (IPv4).

   </blockquote>
   </details>

3. **What is the fundamental difference between TCP and UDP headers in terms of header size and fields?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) TCP header is bytes, UDP header is 20 bytes.  
   (b) TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  
   (c) TCP header lacks port numbers, UDP header includes sequence numbers.  
   (d) Both TCP and UDP headers are fixed at 12 bytes with mandatory options.

   answer: b — TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.** TCP needs many fields for reliable delivery, so its header is 20 – 60 bytes; UDP keeps only four 2-byte fields, so its header is always 8 bytes.

   **TCP** (Transmission Control Protocol) is connection-oriented and reliable. Its header carries source and destination ports, a 32-bit **sequence number** (orders the bytes), a 32-bit **acknowledgment number** (confirms what arrived), header length, control flags (SYN, ACK, FIN, RST, PSH, URG), window size (flow control), checksum and urgent pointer. That fixed part is 20 bytes; up to 40 bytes of options can be added, giving a maximum of 60.

   ![TCP segment header: source and destination port, sequence number, acknowledgment number, header length, flags, window size, checksum, urgent pointer and options, total 20 to 60 bytes](images/computer-networks-tcp-segment-header.png)
   *Figure: TCP header (20 – 60 bytes). Source: GeeksforGeeks.*

   **UDP** (User Datagram Protocol) is connectionless and does not guarantee delivery. Its header has only source port, destination port, length and checksum – 4 × 16 bits = 8 bytes.

   ![UDP header: four 16-bit fields - source port, destination port, length and checksum - making 8 bytes](images/computer-networks-udp-header-format.webp)
   *Figure: UDP header (fixed 8 bytes). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a)** – the TCP size is missing, and UDP's header is 8 bytes, not 20.
   - **(c)** – backwards: both have port numbers, and only TCP has sequence numbers.
   - **(d)** – neither header is 12 bytes, and UDP has no options.

   **Remember for the exam**
   - TCP: 20 – 60 bytes, reliable, ordered, 3-way handshake, flow and congestion control.
   - UDP: 8 bytes, fast, no connection, used by DNS, DHCP, SNMP, TFTP, VoIP and streaming.
   - IPv4 header: 20 – 60 bytes; IPv6 base header: 40 bytes.

   </blockquote>
   </details>

4. **What is the main purpose of ICMP-** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 788]*  
   (a) File transfer  
   (b) Hostname resolution  
   (c) Network error reporting and diagnostic messaging  
   (d) Dynamic IP address allocation

   answer: c — Network error reporting and diagnostic messaging  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Network error reporting and diagnostic messaging.** ICMP (Internet Control Message Protocol) is used by hosts and routers to report delivery problems and to run tests such as `ping` and `traceroute`.

   IP itself has no way to tell the sender when something goes wrong. **ICMP** fills that gap. It works with IP at the Network (Internet) layer. When a router cannot deliver a packet, or a packet's TTL (time to live) runs out, the router sends an ICMP message back to the source. ICMP messages are also used for testing whether a host is reachable.

   Common ICMP messages:

   | Type | Message | Used for |
   |---|---|---|
   | 8 / 0 | Echo Request / Echo Reply | `ping` |
   | 3 | Destination Unreachable | network, host or port unreachable |
   | 11 | Time Exceeded | TTL reached 0 – used by `traceroute` |
   | 5 | Redirect | tells a host about a better route |

   Why the other options are wrong:
   - **(a) File transfer** – done by FTP, SFTP or TFTP.
   - **(b) Hostname resolution** – done by DNS.
   - **(d) Dynamic IP address allocation** – done by DHCP.

   **Remember for the exam**
   - ICMP is carried inside IP packets (IP protocol number 1) and has no port numbers.
   - ICMPv6 also does Neighbor Discovery, replacing ARP in IPv6.
   - `ping` uses Echo Request/Reply; `traceroute` relies on Time Exceeded messages.

   </blockquote>
   </details>

5. **An administrator executes a packet capture using Wireshark and notices TCP flags set to SYN followed by SYN-ACK, but the client repeatedly sends RST instead of ACK. What condition does this pattern most strongly indicate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 793]*  
   (a) Normal 3-way TCP handshake completion  
   (b) Port scanning or host discovery activity  
   (c) DNS cache poisoning attack  
   (d) Maximum Transmission Unit (MTU) path discovery

   answer: b — Port scanning or host discovery activity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Port scanning or host discovery activity.** SYN → SYN-ACK → RST is the pattern of a **TCP SYN scan** (also called a *half-open* or *stealth* scan): the client learns the port is open, then resets the connection instead of finishing it.

   A normal TCP connection uses a **three-way handshake**: the client sends SYN, the server replies SYN-ACK, and the client confirms with ACK.

   ![TCP three-way handshake: host P sends SYN, host Q replies SYN plus ACK, host P sends ACK](images/computer-networks-tcp-three-way-handshake.webp)
   *Figure: Normal TCP three-way handshake. Source: GeeksforGeeks.*

   A scanner such as Nmap sends only the SYN. If the target answers SYN-ACK, the port is **open**; the scanner then sends **RST** (reset) instead of ACK, so no full connection is made and the application often does not log it. If the target answers with RST, the port is **closed**. Seeing this repeated across many ports or hosts strongly suggests scanning. (An RST alone can have other causes, which is why the question says "most strongly".)

   Why the other options are wrong:
   - **(a) Normal 3-way handshake** – a normal handshake ends with ACK, not RST.
   - **(c) DNS cache poisoning** – an attack on DNS replies (mostly UDP port 53), not a TCP flag pattern.
   - **(d) MTU path discovery** – uses ICMP "Fragmentation Needed" messages, not SYN/RST.

   **Remember for the exam**
   - TCP flags: SYN (start), ACK (acknowledge), FIN (graceful close), RST (abort/reset), PSH (push), URG (urgent).
   - SYN scan = half-open = `nmap -sS`; full connect scan = `nmap -sT` (completes the handshake).
   - SYN flood = many SYNs with no final ACK, filling the server's half-open queue (a DoS attack).
   - Connection close uses FIN/ACK (four steps).

   </blockquote>
   </details>

6. **Which layer of the TCP/IP model corresponds to the combined Data Link and Physical layers of the OSI model?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Internet Layer  
   (b) Network Access Layer  
   (c) Transport Layer  
   (d) Application Layer

   answer: b — Network Access Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Network Access Layer.** The lowest TCP/IP layer, called Network Access (or Link) layer, does the work of both the OSI Data Link and Physical layers.

   The **TCP/IP model** has 4 layers, while the **OSI model** has 7. TCP/IP merges some OSI layers:

   ![Mapping of the 7 OSI layers to the 4 TCP/IP layers: Application, Presentation and Session map to Application; Transport to Transport; Network to Internet; Data Link and Physical to Network Access](images/computer-networks-osi-to-tcp-ip-four-layer-mapping.webp)
   *Figure: How OSI layers map to the TCP/IP model. Source: GeeksforGeeks.*

   The **Network Access layer** puts data into frames, uses hardware (MAC) addresses to reach devices on the same local network, detects errors with a checksum/CRC, controls access to the shared medium, and sends the actual bits over cable, fibre or Wi-Fi. Ethernet and Wi-Fi work here.

   Why the other options are wrong:
   - **(a) Internet Layer** – matches the OSI Network layer (IP, ICMP, ARP, routing).
   - **(c) Transport Layer** – matches the OSI Transport layer (TCP, UDP).
   - **(d) Application Layer** – matches OSI Application + Presentation + Session (HTTP, FTP, DNS, SMTP).

   **Remember for the exam**

   | TCP/IP layer | OSI layers it covers | Examples |
   |---|---|---|
   | Application | 7, 6, 5 | HTTP, FTP, SMTP, DNS |
   | Transport | 4 | TCP, UDP |
   | Internet | 3 | IP, ICMP, IGMP, ARP |
   | Network Access (Link) | 2, 1 | Ethernet, Wi-Fi, PPP |

   - Some books show a 5-layer TCP/IP model that keeps Data Link and Physical separate.
   - Data units: data → segment → packet → frame → bits.

   </blockquote>
   </details>

7. **Which transport layer protocol operates in a connection-oriented, connection-based, reliable, real-time streaming environment, typically associated with live communications?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 470], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 811]*  
   (a) Transmission Control Protocol (TCP)  
   (b) User Datagram Protocol (UDP)  
   (c) Internet Control Message Protocol (ICMP)  
   (d) Address Resolution Protocol (ARP)

   answer: a — Transmission Control Protocol (TCP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Transmission Control Protocol (TCP).** TCP is the transport layer protocol that is connection-oriented and reliable, and it sends data as one ordered stream of bytes.

   Before any data moves, TCP opens a *connection* between the two programs with a three-way handshake (SYN, SYN-ACK, ACK). After that it numbers every byte, waits for an *acknowledgement* (a "got it" message) and re-sends anything that is lost. So the receiver gets the whole stream, in the right order, with no gaps. Live services that cannot lose data, such as live chat, remote desktop or streaming over HTTP, run on top of TCP.

   A small note: very delay-sensitive traffic (voice calls, online games) often prefers UDP because it is faster. But the question asks for a *connection-oriented* and *reliable* protocol, and only TCP has both.

   Why the other options are wrong:
   - **(b) UDP** is connectionless and unreliable: no handshake, no acknowledgement, no re-sending.
   - **(c) ICMP** is a network layer helper for error and test messages (used by `ping`). It does not carry user data streams.
   - **(d) ARP** maps an IP address to a MAC address inside a local network. It is not a transport protocol.

   **Remember for the exam**

   | Feature | TCP | UDP |
   |---|---|---|
   | Connection | Connection-oriented (3-way handshake) | Connectionless |
   | Reliability | Reliable: ACK + retransmission | Unreliable: no ACK |
   | Order | Delivers in order | No ordering |
   | Header size | 20–60 bytes | 8 bytes |
   | Speed | Slower | Faster |
   | Used by | HTTP/HTTPS, FTP, SMTP, SSH, Telnet | DNS, DHCP, SNMP, TFTP, VoIP, online games |

   </blockquote>
   </details>

8. **Routing is performed at which layer of the OSI model?** *[NPU PreliAna clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Senior Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 819]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Network Layer  
   (d) Transport Layer

   answer: c — Network Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Network Layer.** Routing means choosing the path a packet takes from one network to another, and that is the job of the Network layer (Layer 3).

   The network layer gives every device a *logical address* (an IP address). A *router* is a Layer 3 device: it reads the destination IP address in each packet, looks at its *routing table* (a list of known networks and the next hop to reach them) and forwards the packet one step closer to its goal. Doing this again and again across many routers is called routing.

   Why the other options are wrong:
   - **(a) Physical Layer** only sends raw bits as electrical, light or radio signals. It knows nothing about addresses or paths.
   - **(b) Data Link Layer** moves frames between two *neighbouring* devices on the same link using MAC addresses (switching), not between networks.
   - **(d) Transport Layer** gives end-to-end delivery between processes using port numbers; it does not pick paths.

   **Remember for the exam**

   | Layer | Device | Address used | Data unit |
   |---|---|---|---|
   | Physical (1) | Hub, repeater | none | Bit |
   | Data Link (2) | Switch, bridge | MAC address | Frame |
   | Network (3) | Router | IP address | Packet |
   | Transport (4) | — | Port number | Segment |

   - Routing protocols: RIP, OSPF, BGP, EIGRP.
   - Other network layer protocols: IP, ICMP, IGMP.

   </blockquote>
   </details>

9. **Which layer is responsible for routing in OSI model?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 862]*  
   (a) Network  
   (b) Transport  
   (c) Data Link  
   (d) Session

   answer: a — Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Network.** The Network layer (Layer 3) of the OSI model is responsible for routing, which means finding a path for a packet across many connected networks.

   The network layer adds a header with the source and destination *IP address* (a logical address). Routers read this address and use their *routing table* to send the packet to the next router on the path. This is how a packet travels from your computer to a server in another country.

   Why the other options are wrong:
   - **(b) Transport** gives reliable end-to-end delivery between programs using port numbers, flow control and error recovery. It does not choose paths.
   - **(c) Data Link** moves frames between two directly connected nodes using MAC addresses, and detects errors on that one link.
   - **(d) Session** opens, manages and closes sessions (dialogs) between applications.

   **Remember for the exam**
   - Network layer jobs: logical (IP) addressing, routing, forwarding, fragmentation.
   - Network layer device: **router**. Data unit: **packet**.
   - Routing protocols: RIP (distance vector), OSPF (link state), BGP (between autonomous systems).
   - Data link device: switch; physical layer device: hub, repeater.

   </blockquote>
   </details>

10. **TCP দিয়ে কোনটি বোঝানো হয়?** *[BCIC Assistant Programmer 2022 CMPCT 61 (ET: BUET)]*  
   (ক) প্রোগ্রাম  
   (খ) প্রোটোকল  
   (গ) প্রোগ্রামিং  
   (ঘ) ফ্লোচার্ট

   answer: খ — প্রোটোকল  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) প্রোটোকল (protocol).** TCP stands for *Transmission Control Protocol*, so it is a protocol.

   A *protocol* is a set of rules that two devices follow to talk to each other over a network — how to start a talk, how to format the data, how to check errors and how to finish. TCP is one such set of rules. It works at the transport layer and gives reliable, connection-oriented delivery: it sets up a connection first, numbers the data, waits for acknowledgements and re-sends lost pieces.

   Why the other options are wrong:
   - **(ক) প্রোগ্রাম (program)** is a piece of software. TCP is a set of rules that software follows, not a program itself.
   - **(গ) প্রোগ্রামিং (programming)** is the activity of writing code. TCP is not a programming language.
   - **(ঘ) ফ্লোচার্ট (flowchart)** is a diagram that shows the steps of an algorithm.

   **Remember for the exam**
   - TCP = Transmission Control Protocol; UDP = User Datagram Protocol; IP = Internet Protocol.
   - TCP/IP = the protocol suite the Internet runs on.
   - HTTP = HyperText Transfer Protocol, FTP = File Transfer Protocol, SMTP = Simple Mail Transfer Protocol.
   - TCP is connection-oriented and reliable; UDP is connectionless and faster.

   </blockquote>
   </details>

11. **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 445], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) IP, ICMP  
   (খ) ARP, IP  
   (গ) TCP, IP  
   (ঘ) UDP, TCP

   answer: ঘ — UDP, TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) UDP, TCP.** TCP and UDP are the two main transport layer (Layer 4) protocols, so this is the only pair where both belong to the transport layer.

   The transport layer delivers data from a program on one computer to a program on another computer. It uses *port numbers* to tell programs apart. TCP does this reliably with a connection; UDP does it quickly without a connection.

   Why the other options are wrong:
   - **(ক) IP, ICMP** both work at the network layer. ICMP carries error and test messages (like `ping`).
   - **(খ) ARP, IP** — IP is a network layer protocol, and ARP (which finds a MAC address from an IP address) works between the network and data link layers.
   - **(গ) TCP, IP** mixes two layers: TCP is transport, but IP is network layer. The name "TCP/IP" is the suite, not one layer.

   **Remember for the exam**

   | Layer | Protocols |
   |---|---|
   | Application | HTTP, FTP, SMTP, DNS, DHCP, Telnet, SNMP |
   | Transport | TCP, UDP, SCTP |
   | Network | IP, ICMP, IGMP (ARP/RARP sit at the network–data link boundary) |
   | Data Link | Ethernet, PPP, HDLC |

   </blockquote>
   </details>

12. **Major function of a transport layer in the OSI model is to perform** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 934]*  
   (a) Peer to peer message encryption  
   (b) Node to node message delivery  
   (c) Transparent transfer of data between end users  
   (d) None of the above

   answer: c — Transparent transfer of data between end users  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Transparent transfer of data between end users.** The transport layer moves data from the sending program to the receiving program so that the upper layers do not need to know how the network below works.

   *Transparent* here means "hidden from the user". The application just hands data to the transport layer. The transport layer then splits it into *segments*, numbers them, controls the sending speed (*flow control*), checks for errors and re-sends lost pieces, and puts everything back in order at the other end. The two end systems see a clean, reliable pipe; all the hard work in between stays hidden. This is called *end-to-end* (or process-to-process) delivery.

   Why the other options are wrong:
   - **(a) Peer to peer message encryption** is a presentation layer job (encryption, compression, translation).
   - **(b) Node to node message delivery** means delivery between two neighbouring devices on one link, which is the data link layer's job.
   - **(d) None of the above** is wrong because (c) is correct.

   **Remember for the exam**
   - Node-to-node (hop-to-hop) delivery → **Data Link** layer.
   - Host-to-host delivery across networks → **Network** layer.
   - Process-to-process / end-to-end delivery → **Transport** layer.
   - Transport layer jobs: segmentation and reassembly, port addressing, flow control, error control, congestion control.
   - Data unit of the transport layer: **segment** (TCP) or **datagram** (UDP).

   </blockquote>
   </details>

13. **In the diagram shown below. L1 is an Ethernet LAN and L2 is a Token-Ring LAN. An IP packet originates from sender S and traverses to R, as shown. The link within each ISP, and across two ISPs, are all point to point optical links. The initial value of TTL is 32. The maximum possible value of TTL field when R receives the datagram is-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 76 (ET: N/A)]*  
   a. 25  
   b. 24  
   c. 26  
   d. 28

   answer: c — 26  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 26.** The TTL value goes down by 1 at every router (Layer 3 hop) the datagram passes. In the GATE CSE 2014 (Set 2) diagram this question comes from, the packet crosses 5 routers and is then received by R, so the maximum TTL is $32 - 6 = 26$, which is the official GATE answer.

   *TTL (Time To Live)* is an 8-bit field in the IPv4 header. It stops a packet from looping forever: each router subtracts 1, and when TTL reaches 0 the packet is dropped and an ICMP "Time Exceeded" message is sent back.

   How to count:
   - Only devices that work at the **network layer** (routers) touch the IP header and decrease TTL.
   - Switches, hubs, bridges and plain point-to-point links work below Layer 3, so they do **not** change TTL. That is why the Ethernet LAN L1 and Token-Ring LAN L2 add nothing by themselves.
   - The worked solutions for this GATE question count 5 routers on the path plus one more decrement charged at the receiving host, giving 6 decrements in total.
   - Step 1: start TTL = 32. Step 2: subtract 6. Step 3: TTL at R = 26.

   Why the other options are wrong:
   - **(a) 25, (b) 24** would need 7 or 8 decrements, which is more than the path has.
   - **(d) 28** counts only 4 decrements and misses some routers on the path.

   **Remember for the exam**
   - TTL is 8 bits, so its maximum value is 255.
   - Routers decrease TTL; switches, hubs and bridges do not.
   - `traceroute` works by sending packets with TTL = 1, 2, 3 … and reading the "Time Exceeded" replies.
   - In IPv6 the same field is called **Hop Limit**.

   </blockquote>
   </details>

14. **Assume that Source S and Destination D are connected through an intermediate router R. How many times a packet has to visit the network layer and data link layer during a transmission from S to D?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. Network layer -4 times, Data link layer -4 times  
   b. Network layer -4 times, Data link layer -6 times  
   c. Network layer -2 times, Data link layer -4 times  
   d. Network layer -3 times, Data link layer -4 times

   answer: d — Network layer -3 times, Data link layer -4 times  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Network layer – 3 times, Data link layer – 4 times.** The packet goes up to the network layer at S, R and D (3 times), and it passes through a data link layer at each end of each of the two links (4 times).

   Think of the path as two hops: **S → R** and **R → D**.
   - **Source S**: data goes down the stack, so it passes S's network layer once and S's data link layer once.
   - **Router R**: a router works up to Layer 3. The frame comes up through R's data link layer on the input side, the network layer reads the IP address and picks the output, then the packet goes down through the data link layer on the output side. So R adds 1 network layer visit and 2 data link visits.
   - **Destination D**: the frame goes up through D's data link layer once and network layer once.

   | Device | Network layer | Data link layer |
   |---|---|---|
   | S | 1 | 1 |
   | R | 1 | 2 (in + out) |
   | D | 1 | 1 |
   | **Total** | **3** | **4** |

   Why the other options are wrong:
   - **(a) 4 and 4** and **(b) 4 and 6** count 4 network layer visits, which needs two routers. (b) is in fact the answer of the GATE 2013 version of this question, which has **two** routers.
   - **(c) 2 and 4** forgets that the router itself processes the packet at the network layer.

   **Remember for the exam**
   - With *n* routers between S and D: network layer visits = $n + 2$, data link layer visits = $2n + 2$.
   - A router works at Layers 1–3, a switch at Layers 1–2, a hub at Layer 1 only.
   - The transport layer is used only at the two end hosts (end-to-end), never at routers.

   </blockquote>
   </details>

15. **Open System Interconnection (OSI) model has ________ layer.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1000]*  
   A) 6  
   B) 5  
   C) 9  
   D) 7

   answer: D — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (D) 7.** The OSI (Open Systems Interconnection) model has seven layers.

   The OSI model is a reference model made by ISO (International Organization for Standardization). It breaks network communication into seven layers, and each layer does one clear job and serves the layer above it. From bottom to top the layers are: Physical, Data Link, Network, Transport, Session, Presentation, Application.

   ![OSI model's seven layers shown beside the TCP/IP model and the protocols that work at each layer](images/computer-networks-osi-vs-tcp-ip-model.webp)
   *Figure: OSI model (7 layers) compared with the TCP/IP model and protocol suite. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(A) 6** and **(B) 5** are too few. Five layers is the "hybrid" TCP/IP model used in some textbooks.
   - **(C) 9** is not the size of any standard network model.

   **Remember for the exam**

   | No. | Layer | Data unit | Key job |
   |---|---|---|---|
   | 7 | Application | Data | User interface, HTTP, FTP, SMTP, DNS |
   | 6 | Presentation | Data | Encryption, compression, translation |
   | 5 | Session | Data | Open, manage, close sessions |
   | 4 | Transport | Segment | End-to-end delivery, ports, TCP/UDP |
   | 3 | Network | Packet | IP addressing, routing |
   | 2 | Data Link | Frame | MAC address, framing, error control |
   | 1 | Physical | Bit | Signals, cables, bit transmission |

   - Memory trick (top to bottom): **A**ll **P**eople **S**eem **T**o **N**eed **D**ata **P**rocessing.
   - TCP/IP model: 4 layers (Application, Transport, Internet, Network Access).

   </blockquote>
   </details>

16. **Which layer of OSI determines the interface of the system with the user?** *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 218 (ET: N/A)]*  
   A) Network  
   B) Application  
   C) Data-link  
   D) Session

   answer: B — Application  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) Application.** The Application layer (Layer 7) is the top layer of the OSI model and is the layer the user and user programs work with directly.

   When you open a web page, send an email or download a file, your program talks to the network through the application layer. It gives services such as web browsing (HTTP), email (SMTP, POP3, IMAP), file transfer (FTP) and name lookup (DNS). Because it sits closest to the user, it is called the interface between the user's software and the network.

   Why the other options are wrong:
   - **(A) Network** handles IP addressing and routing; users never deal with it directly.
   - **(C) Data-link** handles framing, MAC addresses and error control between neighbouring nodes.
   - **(D) Session** opens, keeps and closes sessions (dialogs) between applications, but it is not the user-facing layer.

   **Remember for the exam**
   - Top layer = Application (7); bottom layer = Physical (1).
   - Layer closest to the user: Application. Layer closest to the medium (cable): Physical.
   - Application layer protocols: HTTP (80), HTTPS (443), FTP (20/21), SMTP (25), DNS (53), Telnet (23), SSH (22).
   - Presentation (6) = format, encryption, compression; Session (5) = dialog control and checkpoints.

   </blockquote>
   </details>

17. **________ Provides a connection oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1010]*  
   A) TCP  
   B) IP  
   C) UDP  
   D) None of these

   answer: A — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (A) TCP.** TCP (Transmission Control Protocol) gives a connection-oriented and reliable service for sending messages.

   *Connection-oriented* means a connection is set up before any data is sent. TCP does this with a **three-way handshake**: the client sends SYN, the server replies SYN-ACK, and the client answers ACK. *Reliable* means the data arrives complete and in order: TCP numbers every byte (sequence numbers), the receiver sends acknowledgements, and anything lost is sent again.

   ![TCP three-way handshake: the client sends SYN, the server replies SYN-ACK, and the client sends ACK before data transfer starts](images/computer-networks-tcp-three-way-handshake.webp)
   *Figure: TCP three-way handshake that opens a connection. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(B) IP** is a connectionless, *best-effort* network layer protocol. It does not promise delivery or order.
   - **(C) UDP** is connectionless and unreliable: no handshake, no acknowledgement, no retransmission.
   - **(D) None of these** is wrong because TCP fits.

   **Remember for the exam**
   - TCP opens a connection with a 3-way handshake (SYN, SYN-ACK, ACK) and closes it with a 4-way exchange (FIN, ACK, FIN, ACK).
   - TCP gives flow control (sliding window), error control (ACK + retransmission) and congestion control.
   - UDP header = 8 bytes; TCP header = 20 to 60 bytes.
   - IP and UDP are both connectionless; TCP is the only connection-oriented one of the three.

   </blockquote>
   </details>

18. **Congestion Control কোন layer-এ করা হয়?** *[BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 NPU PreliAna 485], [BPSC Assistant Network Engineer 2019 NPU PreliAna 468]*  
   A) Physical  
   B) Data link  
   C) Network  
   D) Transport

   answer: D — Transport  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (D) Transport.** Congestion control — slowing the sender down when the network is overloaded — is done mainly at the transport layer, by TCP.

   *Congestion* happens when more packets enter the network than routers can handle; router queues fill up and packets are dropped. TCP watches for signs of this (lost packets, duplicate ACKs, timeouts) and reduces its *congestion window*, the amount of data it may send before waiting for an ACK. Then it slowly grows the window again. The main TCP methods are **slow start**, **congestion avoidance** (additive increase, multiplicative decrease), **fast retransmit** and **fast recovery**.

   A small note: congestion physically occurs in routers, so the network layer can also help (for example, a router dropping packets early with RED, or sending a choke packet). Some textbooks discuss congestion in both chapters. But the layer that actually controls the sending rate end to end is the transport layer, and that is the standard exam answer.

   Why the other options are wrong:
   - **(A) Physical** only sends bits over the medium.
   - **(B) Data link** does flow and error control on one link between two neighbours, not across the whole network.
   - **(C) Network** forwards and routes packets; it may drop packets when queues are full, but it does not control the sender's rate.

   **Remember for the exam**
   - **Flow control** = do not overload the *receiver* (TCP receive window). **Congestion control** = do not overload the *network* (TCP congestion window).
   - Slow start grows the window exponentially; congestion avoidance grows it linearly.
   - Leaky bucket and token bucket are *traffic shaping* algorithms used to prevent congestion.
   - UDP has no congestion control.

   </blockquote>
   </details>

19. **Which is not work of Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 CMPCT 244 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 483], [Bangladesh Bank Assistant Programmer 2016 NPU PreliAna 1046]*  
   A) Error control  
   B) Adding MAC address  
   C) Cabling  
   D) None

   answer: C — Cabling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (C) Cabling.** Cabling is part of the Physical layer, not the Data Link layer.

   The Data Link layer (Layer 2) takes packets from the network layer and puts them into *frames*. It adds a header with the source and destination **MAC address** (the hardware address of the network card) and a trailer with an error-check value (usually a CRC). It also controls who may use a shared link (*media access control*) and how fast to send (*flow control*). The actual cables, connectors, voltages and signals belong to the Physical layer (Layer 1).

   Why the other options are wrong:
   - **(A) Error control** is a data link job: it detects errors with CRC and, in some protocols, re-sends bad frames.
   - **(B) Adding MAC address** is a data link job: the MAC address goes in the frame header.
   - **(D) None** is wrong because cabling is not a data link job.

   **Remember for the exam**
   - Data Link sub-layers: **LLC** (Logical Link Control – flow and error control) and **MAC** (Media Access Control – addressing and channel access).
   - Data link devices: switch, bridge, NIC. Data unit: **frame**.
   - Physical layer covers: cables, connectors, signals, bit rate, topology, transmission mode (simplex/half/full duplex). Devices: hub, repeater.
   - MAC address = 48 bits; IPv4 address = 32 bits.

   </blockquote>
   </details>

20. **In TCP/IP model, which one is not a valid layer?** *[Janata Bank Limited Assistant Engineer (IT) 2015 CMPCT 258 (ET: N/A)]*  
   A) Application Layer  
   B) Internet Layer  
   C) Transport Layer  
   D) Protocol Layer

   answer: D — Protocol Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (D) Protocol Layer.** The TCP/IP model has four layers — Application, Transport, Internet and Network Access — and none of them is called a "Protocol Layer".

   The TCP/IP model is the practical model the Internet is built on. Each of its layers has a clear job:
   - **Application** – user services such as HTTP, FTP, SMTP, DNS.
   - **Transport** – end-to-end delivery between programs with TCP or UDP and port numbers.
   - **Internet** – IP addressing and routing of packets between networks (IP, ICMP, ARP).
   - **Network Access (Link)** – sending frames and bits over the local medium (Ethernet, Wi-Fi).

   ![The four layers of the TCP/IP model: Application, Transport, Internet and Network Access](images/computer-networks-tcp-ip-four-layers.webp)
   *Figure: The four layers of the TCP/IP model. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(A) Application Layer** is the top layer of TCP/IP.
   - **(B) Internet Layer** is the TCP/IP layer that carries IP and does routing.
   - **(C) Transport Layer** is the TCP/IP layer where TCP and UDP work.

   **Remember for the exam**
   - TCP/IP = 4 layers; OSI = 7 layers.
   - The TCP/IP Application layer covers OSI Application + Presentation + Session.
   - The TCP/IP Network Access layer covers OSI Data Link + Physical.
   - The Internet layer of TCP/IP matches the OSI Network layer.
   - TCP/IP was developed by the US Department of Defense (DoD), so it is also called the DoD model.

   </blockquote>
   </details>

21. **In TCP/IP model which one is not a valid layer?** *[Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 486], [Janata Bank Ltd. AEO (IT) 2015 NPU PreliAna 1050]*  
   (a) Application Layer  
   (b) Internet Layer  
   (c) Transport Layer  
   (d) Physical Layer

   answer: d — Physical Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Physical Layer.** The standard TCP/IP model has four layers — Application, Transport, Internet and Network Access (Link) — so "Physical Layer" is the one that is not a TCP/IP layer.

   The TCP/IP model was defined for the Internet in the original standards (RFC 1122 calls the layers Link, Internet, Transport and Application). It does not have a separate physical layer: the bottom **Network Access** layer covers both the OSI Data Link and Physical layers. The **Internet layer**, on the other hand, is the heart of TCP/IP — it is where IP does addressing and routing.

   ![OSI layers mapped to the four TCP/IP layers: Data Link and Physical together become Network Access, Network becomes Internet](images/computer-networks-osi-to-tcp-ip-four-layer-mapping.webp)
   *Figure: How the seven OSI layers map onto the four TCP/IP layers. Source: GeeksforGeeks.*

   A note on the old answer: some books (e.g. Forouzan) teach a five-layer "hybrid" TCP/IP model — Physical, Data Link, Network, Transport, Application. In that view "Internet Layer" is not a name used, which is why the book's key picked (b). But in the standard four-layer TCP/IP model, Internet is a real layer and Physical is not.

   Why the other options are wrong:
   - **(a) Application Layer** is the top TCP/IP layer (HTTP, FTP, SMTP, DNS).
   - **(b) Internet Layer** is the TCP/IP layer that carries IP, ICMP and ARP and routes packets.
   - **(c) Transport Layer** is the TCP/IP layer of TCP and UDP.

   **Remember for the exam**
   - TCP/IP (4 layers): Application, Transport, Internet, Network Access/Link.
   - Hybrid model (5 layers): Application, Transport, Network, Data Link, Physical.
   - OSI (7 layers): Application, Presentation, Session, Transport, Network, Data Link, Physical.
   - Internet layer ↔ OSI Network layer; Network Access ↔ OSI Data Link + Physical.

   </blockquote>
   </details>

22. **The end-to-end delivery of the entire message is the responsibility of the ________ layer.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Presentation

   answer: b — Transport  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Transport.** The transport layer is responsible for *end-to-end* (process-to-process) delivery of the whole message.

   The network layer only delivers each packet separately from one host to another; it does not care whether the packets belong together. The transport layer looks at the *whole message*. On the sending side it splits the message into segments and numbers them. On the receiving side it checks that every segment arrived, asks again for lost ones, puts them back in the right order, and hands the complete message to the correct program using the *port number*.

   ![Transport layer process-to-process delivery: several processes are multiplexed onto IP at the sender and demultiplexed to the right process at the receiver](images/computer-networks-transport-process-to-process-delivery.png)
   *Figure: The transport layer delivers data from a process on one host to a process on another. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Network** gives host-to-host delivery of single packets, not of the entire message.
   - **(c) Session** controls the dialog (start, checkpoints, end) between applications.
   - **(d) Presentation** handles data format, encryption and compression.

   **Remember for the exam**
   - Data Link → **node-to-node** (hop-to-hop) delivery of frames.
   - Network → **host-to-host** (source-to-destination) delivery of packets.
   - Transport → **process-to-process** (end-to-end) delivery of the whole message.
   - Transport layer addresses = port numbers (16 bits, 0–65535).

   </blockquote>
   </details>

23. **Which one is a layer 3 (Network Layer) protocol?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 486], [Sonali Bank Ltd. Senior Officer (IT) 2013 NPU PreliAna 1055]*  
   (a) UDP  
   (b) DNS  
   (c) TCP  
   (d) IP

   answer: d — IP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) IP.** IP (Internet Protocol) is the main Layer 3 (network layer) protocol. It carries the source and destination IP addresses that routers use to forward packets.

   The network layer is about moving packets between different networks. IP gives every device a *logical address* (IPv4 = 32 bits, IPv6 = 128 bits) and puts those addresses in the packet header. Routers read the destination address and pass the packet towards its target. IP is *connectionless* and *best-effort*: it does not promise delivery; reliability is left to TCP above it.

   Why the other options are wrong:
   - **(a) UDP** is a Layer 4 (transport) protocol — connectionless, fast, no acknowledgements.
   - **(b) DNS** is an application layer protocol that turns domain names into IP addresses (port 53).
   - **(c) TCP** is a Layer 4 (transport) protocol — connection-oriented and reliable.

   **Remember for the exam**

   | Layer | Protocols |
   |---|---|
   | Layer 7 (Application) | HTTP, FTP, SMTP, DNS, DHCP, SNMP |
   | Layer 4 (Transport) | TCP, UDP |
   | Layer 3 (Network) | IP, ICMP, IGMP, IPsec, routing protocols (OSPF, RIP) |
   | Layer 2 (Data Link) | Ethernet, PPP, HDLC, ARP (often placed here or at L2/L3) |

   </blockquote>
   </details>

24. **Which of the following BEST explains the functions of OSI layer 4?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. Connecting hosts on the same segment  
   b. Specifying signal timing and amplitude  
   c. Reliable delivery of packets  
   d. Routing packets across segments

   answer: c — Reliable delivery of packets  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Reliable delivery of packets.** OSI Layer 4 is the Transport layer, and its main job is reliable end-to-end delivery of data.

   The transport layer makes sure data sent by one program reaches the other program complete and in order. It splits data into *segments*, numbers them, waits for *acknowledgements*, re-sends lost segments (*error control*), and slows down when the receiver is busy (*flow control*). TCP is the classic Layer 4 protocol that does all of this.

   Why the other options are wrong:
   - **(a) Connecting hosts on the same segment** is Layer 2 (Data Link) work — switches and MAC addresses join hosts on one local segment.
   - **(b) Specifying signal timing and amplitude** is Layer 1 (Physical) work — voltages, timing and signals on the wire.
   - **(d) Routing packets across segments** is Layer 3 (Network) work — routers and IP addresses.

   **Remember for the exam**
   - Layer 1 Physical: bits, signals, cables, hubs.
   - Layer 2 Data Link: frames, MAC address, switches, error detection on one link.
   - Layer 3 Network: packets, IP address, routers, routing.
   - Layer 4 Transport: segments, port numbers, TCP/UDP, reliability, flow and congestion control.
   - "Reliable" = TCP; "unreliable but fast" = UDP — both are Layer 4.

   </blockquote>
   </details>

25. **Which of the following transport protocols should be used to avoid retransmitting lost packets?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. UDP  
   b. TCP  
   c. ARP  
   d. IGMP

   answer: a — UDP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) UDP.** UDP (User Datagram Protocol) never re-sends lost packets, so it is the transport protocol to choose when retransmission must be avoided.

   UDP is *connectionless*: it just puts a small 8-byte header on the data and sends it. There is no handshake, no acknowledgement and no retransmission. If a packet is lost, it is simply gone. This sounds bad, but for real-time traffic such as voice calls, video calls, live streaming and online games, a late packet is useless anyway; re-sending it would only add delay. So these applications prefer UDP's speed.

   Why the other options are wrong:
   - **(b) TCP** always re-sends lost segments — that is exactly what makes it reliable, and exactly what the question wants to avoid.
   - **(c) ARP** is not a transport protocol. It finds a MAC address from an IP address in a LAN.
   - **(d) IGMP** is a network layer protocol for managing multicast group membership, not a transport protocol.

   **Remember for the exam**
   - UDP header = 8 bytes (source port, destination port, length, checksum).
   - UDP is used by: DNS (53), DHCP (67/68), TFTP (69), SNMP (161/162), RTP, VoIP, online games.
   - TCP is used by: HTTP (80), HTTPS (443), FTP (20/21), SMTP (25), SSH (22), Telnet (23).
   - UDP: connectionless, unreliable, no flow or congestion control, low delay.

   </blockquote>
   </details>

26. **In Which layer basic packet filtering firewall works of OSI model?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Layer 1  
   b. Layer 3  
   c. Layer 7  
   d. Layer 4

   answer: b — Layer 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Layer 3.** A basic packet filtering firewall works at the network layer (Layer 3), because it decides by reading the IP header of each packet.

   A *firewall* is a security system that allows or blocks traffic according to a set of rules. A *packet filtering* firewall looks at each packet on its own and checks header fields such as source IP address, destination IP address and protocol type (it may also read the port numbers). If the packet matches an "allow" rule it is passed into the protected network; otherwise it is dropped. It never reads the data inside the packet. It is often built into a router.

   ![Packet filtering router: incoming packets are checked; allowed packets enter the protected network and disallowed packets are discarded](images/computer-networks-packet-filter-firewall.png)
   *Figure: A packet-filtering router lets allowed packets in and discards the rest. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Layer 1** is the physical layer — only bits and signals, nothing to filter on.
   - **(c) Layer 7** is where an *application-level gateway* (proxy firewall) works; it reads the content of the message, not just the header.
   - **(d) Layer 4** is used by circuit-level gateways and as an extra check (port numbers), but the *basic* packet filter is classed as a network layer firewall.

   **Remember for the exam**

   | Firewall type | OSI layer | Checks |
   |---|---|---|
   | Packet filtering | Network (3) | IP addresses, protocol, ports |
   | Circuit-level gateway | Session (5) / Transport (4) | TCP handshake validity |
   | Stateful inspection | Network + Transport (3–4) | Connection state table |
   | Application gateway (proxy) | Application (7) | Full message content |

   </blockquote>
   </details>

27. **Which of the following OSI layers handles the routing of data across segments?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Data Link

   answer: a — Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Network.** The Network layer (Layer 3) handles routing of data across different segments (networks).

   A *segment* here means a separate network, such as one LAN. Inside one segment, frames are moved by switches using MAC addresses (Layer 2). To go *between* segments, a router is needed. The router works at the network layer: it reads the destination IP address, checks its routing table, and sends the packet out of the right interface towards the next network.

   Why the other options are wrong:
   - **(b) Transport** gives end-to-end reliability between programs; it does not choose paths between networks.
   - **(c) Session** manages dialogs between applications.
   - **(d) Data Link** moves frames *within* one segment, between two directly connected nodes.

   **Remember for the exam**
   - Within a segment (LAN) → Data Link layer, switch, MAC address.
   - Between segments (networks) → Network layer, router, IP address.
   - A router separates **broadcast domains**; a switch separates **collision domains**.
   - Static routing = routes typed in by the admin; dynamic routing = learned by protocols (RIP, OSPF, BGP).

   </blockquote>
   </details>

28. **The ______ layer of the TCP/IP model is responsible for port binding.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 836]*  
   (a) Application  
   (b) Internet  
   (c) Transport  
   (d) Network

   answer: c — Transport  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Transport.** In the TCP/IP model, port numbers are handled by the Transport layer, so it is the layer responsible for port binding.

   A *port number* is a 16-bit number (0–65535) that identifies one program (process) on a computer. *Port binding* means attaching a program to a port, for example a web server binding to port 80. Many programs share one IP address, so when a segment arrives the transport layer (TCP or UDP) reads the destination port and hands the data to the program bound to it. This is called *multiplexing* at the sender and *demultiplexing* at the receiver.

   ![Transport layer multiplexing: data from several processes goes down to IP at the sender and is demultiplexed to the right process at the receiver using port numbers](images/computer-networks-transport-process-to-process-delivery.png)
   *Figure: Process-to-process delivery by the transport layer using port numbers. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Application** programs *use* ports, but the port field is created and read by the transport layer.
   - **(b) Internet** deals with IP addresses and routing, not ports.
   - **(d) Network** (Network Access in TCP/IP) deals with frames and MAC addresses on the local link.

   **Remember for the exam**
   - IP address identifies a **host**; port number identifies a **process**; IP + port = **socket**.
   - Well-known ports: 0–1023; registered: 1024–49151; dynamic/private: 49152–65535.
   - Common ports: FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443.

   </blockquote>
   </details>

29. **The ______ OSI layer establishes, manages and terminates logical connections between applications.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 837]*  
   (a) Transport  
   (b) Network  
   (c) Session  
   (d) Data link

   answer: c — Session  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Session.** The Session layer (Layer 5) establishes, manages and terminates the logical connections, called *sessions*, between applications.

   A *session* is a conversation between two programs, such as a video call or a login to a remote server. The session layer opens it, keeps it going, and closes it cleanly at the end. It also adds *checkpoints* (synchronization points) into long data transfers, so if the link breaks, the transfer can restart from the last checkpoint instead of from the start. And it does *dialog control*: it decides who may talk and when (half-duplex or full-duplex).

   Why the other options are wrong:
   - **(a) Transport** sets up end-to-end connections between hosts for reliable delivery (e.g. the TCP handshake), but managing the application dialog is the session layer's job in the OSI model.
   - **(b) Network** handles IP addressing and routing.
   - **(d) Data link** handles framing and MAC addressing between neighbouring nodes.

   **Remember for the exam**
   - Session layer jobs: session setup/maintenance/teardown, dialog control, synchronization (checkpoints).
   - Session layer protocols/APIs: NetBIOS, RPC, PPTP, SQL session handling.
   - Presentation layer (6): translation, encryption/decryption, compression (e.g. JPEG, MPEG, SSL/TLS often placed here).
   - In TCP/IP, Session + Presentation + Application are merged into one Application layer.

   </blockquote>
   </details>

30. **UDP is a ______ protocol.** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 843]*  
   (a) Connection-less  
   (b) Connection-oriented  
   (c) Application layer  
   (d) Network access layer

   answer: a — Connection-less  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Connection-less.** UDP (User Datagram Protocol) is a connectionless transport layer protocol.

   *Connectionless* means UDP does not set up a connection before sending. There is no handshake. Each message, called a *datagram*, is sent on its own with just an 8-byte header, and UDP does not wait for any acknowledgement. This makes UDP very fast and light, but it gives no guarantee that the data will arrive, arrive once, or arrive in order.

   Why the other options are wrong:
   - **(b) Connection-oriented** describes TCP, which uses a three-way handshake before sending data.
   - **(c) Application layer** is wrong because UDP works at the transport layer; applications such as DNS run on top of it.
   - **(d) Network access layer** is the bottom TCP/IP layer (Ethernet, Wi-Fi), not where UDP works.

   **Remember for the exam**
   - UDP: connectionless, unreliable, no flow control, no congestion control, 8-byte header, fast.
   - TCP: connection-oriented, reliable, flow + congestion control, 20–60 byte header.
   - UDP data unit = **datagram**; TCP data unit = **segment**.
   - UDP is used by DNS, DHCP, TFTP, SNMP, VoIP, video streaming and online games.
   - UDP has a checksum, but its use is optional in IPv4 and mandatory in IPv6.

   </blockquote>
   </details>

31. **OSI model Data Link Layer’s primary function:** *[49th Special BCS NPU PreliAna 688], [49th Special BCS (Computer Science) NPU PreliAna 840]*  
   (a) Packet routing  
   (b) Error detection & correction  
   (c) End-to-end communication  
   (d) Data encryption

   answer: b — Error detection & correction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Error detection & correction.** Of the given choices, only error control is a Data Link layer job; the layer makes sure frames move correctly between two neighbouring nodes.

   The Data Link layer (Layer 2) packs data into *frames* and adds a trailer with an error-check value such as a **CRC** (Cyclic Redundancy Check). The receiver recomputes this value; if it does not match, the frame is damaged. Then the frame is dropped or asked for again (retransmission, e.g. with Stop-and-Wait or Go-Back-N ARQ), and some codes such as Hamming code can even fix small errors. The layer also adds MAC addresses and controls access to a shared medium.

   Why the other options are wrong:
   - **(a) Packet routing** is a Network layer (Layer 3) job.
   - **(c) End-to-end communication** is a Transport layer (Layer 4) job.
   - **(d) Data encryption** is a Presentation layer (Layer 6) job.

   **Remember for the exam**
   - Data link jobs: framing, physical (MAC) addressing, error control, flow control, access control.
   - Error detection methods: parity check, checksum, CRC. Error correction: Hamming code.
   - ARQ protocols: Stop-and-Wait, Go-Back-N, Selective Repeat.
   - Access control methods: CSMA/CD (Ethernet), CSMA/CA (Wi-Fi), token passing.

   </blockquote>
   </details>

32. **If the link LED on an Ethernet port is off, which layer should be checked first?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Transport layer  
   B. Data link layer  
   C. Network layer  
   D. Physical layer

   answer: D — Physical layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) Physical layer.** The link LED shows whether there is a physical electrical (or light) connection on the port. If it is off, the problem is at Layer 1: cable, connector, port, power or the NIC (network interface card) itself.

   The OSI (Open Systems Interconnection) model splits networking into 7 layers. Each layer depends on the one below it. When a network fails, technicians often use the **bottom-up approach**: start at Layer 1 and move up. If Layer 1 is broken, nothing above it can work, so it makes no sense to check IP addresses or routing first. The link light is the quickest Layer 1 test you have. Think of it like a lamp: if the lamp does not glow, you check whether it is plugged in before you blame the bulb or the switch.

   ![OSI model's seven layers shown beside the TCP/IP model and the protocols that work at each layer](images/computer-networks-osi-vs-tcp-ip-model.webp)
   *Notice that the Physical layer is the bottom of the stack, so every other layer depends on it.*
   *Image: GeeksforGeeks*

   Typical Layer 1 checks when the link LED is off:
   - Re-seat (unplug and plug back) the cable on both ends.
   - Swap in a known-good cable, or try another switch port.
   - Check that the switch or PoE (Power over Ethernet) injector has power.
   - Check that the NIC is enabled. On Linux, `ip link` shows `NO-CARRIER` when no physical link is detected.

   **Why the other options are wrong:**
   - **A) Transport layer** – Layer 4 (TCP/UDP, ports). Problems here look like "connection refused" or blocked ports, which only matter after the link is up.
   - **B) Data link layer** – Layer 2 (MAC addresses, frames, switches, VLANs). You check it after the link light is on but frames still do not pass, for example a wrong VLAN.
   - **C) Network layer** – Layer 3 (IP addresses, routing). You check it when the link is up but you cannot ping another network.

   **Remember for the exam**

   | Layer | Name | Data unit | Devices / examples | Typical fault |
   |---|---|---|---|---|
   | 7 | Application | Data | HTTP, DNS, FTP | Wrong URL, service down |
   | 6 | Presentation | Data | Encryption, JPEG, ASCII | Format/encoding mismatch |
   | 5 | Session | Data | Session setup, NetBIOS | Session drops |
   | 4 | Transport | Segment | TCP, UDP | Port blocked |
   | 3 | Network | Packet | Router, IP | Wrong IP or gateway |
   | 2 | Data link | Frame | Switch, bridge, MAC | Wrong VLAN, MAC issue |
   | 1 | Physical | Bit | Cable, hub, repeater, NIC port | No link light, bad cable |

   - Memory trick (top to bottom): **All People Seem To Need Data Processing**.
   - Troubleshooting approaches: **bottom-up** (start at Physical), **top-down** (start at Application), **divide-and-conquer** (start in the middle, often with `ping`).
   - Link LED off = Layer 1. Link LED on but no IP = check DHCP (Layer 7/3). Can ping IP but not name = DNS.
   - Hub and repeater are Layer 1 devices. Switch and bridge are Layer 2. Router is Layer 3.
   - Tools for Layer 1: cable tester, TDR (time-domain reflectometer), link lights.

   </blockquote>
   </details>

33. **What is the purpose of flow control?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) To ensure the data in retransmitted if an acknowledgement is not received  
   B) To assignable segments in the correct order at the destination device  
   C) To provide a means for the receiver to govern the amount of data sent by the sender  
   D) To regulate the size of each segment

   answer: C — To provide a means for the receiver to govern the amount of data sent by the sender  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) To provide a means for the receiver to govern the amount of data sent by the sender.** Flow control lets the receiver tell the sender how much data it can accept, so a fast sender does not overflow a slow receiver.

   **What is flow control?** Flow control is a technique that matches the sender's speed to the receiver's capacity. The receiver has a limited **buffer** (memory). If the sender sends faster than the receiver can process, the buffer fills up and data is lost.

   **How TCP does it (sliding window)**

   - In every acknowledgement (ACK), the receiver advertises a **window size** (`rwnd`): "I can take this many more bytes."
   - The sender never has more unacknowledged data in flight than this window.
   - If the window becomes 0, the sender stops and waits until the receiver opens the window again.

   So the **receiver controls** how much the sender sends. That is exactly what option C says.

   **Why the other options are wrong**

   | Option | What it really describes |
   |---|---|
   | A) Retransmit data if an ACK is not received | **Reliability / error recovery** (retransmission with timers and acknowledgements). |
   | B) Assemble segments in the correct order at the destination | **Sequencing** (sequence numbers used to reorder segments). |
   | D) Regulate the size of each segment | **Segmentation** (MSS decides segment size), not flow control. |

   Note: options A and B are printed with typos ("data in retransmitted", "To assignable segments"); the meanings are "data is retransmitted" and "To assemble segments".

   **Remember for the exam**

   - Flow control = protect the **receiver** (end to end, sender vs receiver).
   - Congestion control = protect the **network** (routers and links in between).
   - TCP flow control uses the **sliding window** and the advertised receive window.
   - At the data link layer, simple flow-control methods are **Stop-and-Wait** and **Sliding Window** (Go-Back-N, Selective Repeat).
   - Flow control is a function of the **transport layer** (and also the data link layer) in the OSI model.

   *Sources: TechTarget "What is flow control?"; Baeldung "TCP Flow Control vs Congestion Control"; Rutgers CS 352 lecture "Transport: flow control".*

   </blockquote>
   </details>

## Wireless & Mobile Communication (30)

1. **____ is the modulation technique used in the GSM system.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 856]*  
   (a) MSK  
   (b) FSK  
   (c) ASK  
   (d) GMSK

   answer: d — GMSK  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) GMSK.** GSM (Global System for Mobile Communications) uses GMSK — Gaussian Minimum Shift Keying — as its modulation technique.

   *Modulation* means putting digital bits onto a radio carrier wave. **MSK** (Minimum Shift Keying) is a kind of frequency shift keying where the phase changes smoothly, with no jumps. **GMSK** first passes the data through a *Gaussian filter*, which smooths the bit edges even more. This makes the radio signal use a narrower band and leak less power into neighbouring channels. It also has a constant envelope, so the phone can use a cheap, power-efficient amplifier. These are the reasons GSM chose it.

   Why the other options are wrong:
   - **(a) MSK** is the base technique; GSM adds the Gaussian filter on top, so the exact answer is GMSK.
   - **(b) FSK** (Frequency Shift Keying) uses two frequencies for 0 and 1; it needs more bandwidth and is used in simple, old modems.
   - **(c) ASK** (Amplitude Shift Keying) changes the amplitude; it is very sensitive to noise and is not used in GSM.

   **Remember for the exam**

   | System | Modulation / access |
   |---|---|
   | GSM (2G) | GMSK, TDMA + FDMA |
   | EDGE (2.75G) | 8-PSK |
   | CDMA / UMTS (3G) | QPSK, CDMA / WCDMA |
   | LTE (4G) | OFDMA (downlink), SC-FDMA (uplink) |
   | Bluetooth (classic) | GFSK |

   - GSM channel spacing = 200 kHz; it works in 900/1800 MHz bands.

   </blockquote>
   </details>

2. **____ is the mostly used multiple access technique in WLAN. 41.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 859]*  
   (a) OFDMA  
   (b) TDMA  
   (c) CDMA  
   (d) TDMA + CDMA

   answer: a — OFDMA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) OFDMA.** Among the given choices, OFDMA (Orthogonal Frequency Division Multiple Access) is the multiple access technique used in modern WLAN (Wi-Fi 6, IEEE 802.11ax).

   A *multiple access technique* decides how many users share one channel. Wi-Fi already sends data with **OFDM** (it splits the channel into many small *subcarriers*). In OFDMA, groups of these subcarriers, called *resource units*, are given to different users at the same time, so one access point can serve several devices in a single transmission. This cuts waiting time in busy places like offices and stadiums.

   A note: older Wi-Fi (802.11a/g/n/ac) shares the channel with **CSMA/CA** (Carrier Sense Multiple Access with Collision Avoidance), where a station listens first and transmits only when the channel is free. CSMA/CA is not among the options, so OFDMA is the best answer.

   Why the other options are wrong:
   - **(b) TDMA** (time slots) is the access method of GSM cellular networks.
   - **(c) CDMA** (codes) is used in 3G cellular systems such as CDMA2000 and WCDMA, not in WLAN.
   - **(d) TDMA + CDMA** is not the access method of any Wi-Fi standard.

   **Remember for the exam**
   - WLAN MAC access: CSMA/CA; Ethernet MAC access: CSMA/CD.
   - OFDMA is used in Wi-Fi 6 (802.11ax), LTE downlink and WiMAX.
   - FDMA = by frequency (1G AMPS); TDMA = by time (2G GSM); CDMA = by code (3G); OFDMA = by subcarrier groups (4G LTE, Wi-Fi 6).

   </blockquote>
   </details>

3. **Identify wrong one w.r.t. IEEE standards.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 857]*  
   (a) 802.5  
   (b) 802.11  
   (c) 802.16  
   (d) 802.15.4

   answer: a — 802.5  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 802.5.** IEEE 802.11, 802.16 and 802.15.4 are all *wireless* network standards, while 802.5 is the old *wired* Token Ring LAN standard. So 802.5 is the odd one out.

   IEEE 802 is the family of standards for local and metropolitan networks. Each number is a working group:
   - **802.11** – Wireless LAN (Wi-Fi).
   - **802.16** – Broadband wireless access (WiMAX), a wireless MAN.
   - **802.15.4** – Low-rate wireless personal area network (the base of Zigbee).
   - **802.5** – Token Ring, a wired LAN where a special frame called a *token* is passed around a ring; only the holder may send. Its working group has been disbanded.

   Why the other options are wrong:
   - **(b) 802.11**, **(c) 802.16** and **(d) 802.15.4** are all wireless standards that belong to the same group, so none of them is the "wrong one".

   **Remember for the exam**

   | Standard | Name |
   |---|---|
   | 802.1 | Bridging, VLAN (802.1Q), 802.1X security |
   | 802.2 | Logical Link Control (LLC) |
   | 802.3 | Ethernet (CSMA/CD) |
   | 802.4 | Token Bus |
   | 802.5 | Token Ring |
   | 802.11 | Wi-Fi (WLAN, CSMA/CA) |
   | 802.15.1 | Bluetooth (WPAN) |
   | 802.15.4 | Zigbee (low-rate WPAN) |
   | 802.16 | WiMAX (WMAN) |

   </blockquote>
   </details>

4. **Frequency range of the VHF band is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) 3-30 MHz  
   (b) 30-300 MHz  
   (c) 300 MHz – 3 GHz  
   (d) 3 GHz – 30 GHz

   answer: b — 30-300 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 30–300 MHz.** The VHF (Very High Frequency) band covers 30 MHz to 300 MHz, which means wavelengths from 10 m down to 1 m.

   The radio spectrum is split into bands, each ten times higher than the one below it. VHF waves travel mostly in straight lines (line of sight) and are not reflected much by the ionosphere. That is why they are used for FM radio (88–108 MHz), old TV channels, air-traffic (airband) radio and marine radio.

   Why the other options are wrong:
   - **(a) 3–30 MHz** is HF (High Frequency), used for shortwave radio.
   - **(c) 300 MHz – 3 GHz** is UHF (Ultra High Frequency), used for TV, mobile phones, Wi-Fi and Bluetooth (2.4 GHz).
   - **(d) 3–30 GHz** is SHF (Super High Frequency), used for satellite and microwave links.

   **Remember for the exam**

   | Band | Range | Example use |
   |---|---|---|
   | LF | 30–300 kHz | Navigation |
   | MF | 300 kHz–3 MHz | AM radio |
   | HF | 3–30 MHz | Shortwave radio |
   | VHF | 30–300 MHz | FM radio, VHF TV |
   | UHF | 300 MHz–3 GHz | Mobile phones, Wi-Fi, TV |
   | SHF | 3–30 GHz | Satellite, microwave, radar |
   | EHF | 30–300 GHz | mmWave 5G, radio astronomy |

   </blockquote>
   </details>

5. **Bluetooth is a type of radio wave information transmission system that is good for about-** *[Combined Bank Officer (IT) 04.10.2024 CMPCT 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 NPU PreliAna 908], [Combined Bank Senior Officer (IT) 04.10.2024 BTBX 512 (ET: ANZA)]*  
   (a) 30 feet  
   (b) 30 yards  
   (c) 30 miles  
   (d) 300 miles

   answer: a — 30 feet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 30 feet.** Common Bluetooth devices (Class 2, such as phones and headsets) work up to about 10 metres, which is roughly 30 feet.

   *Bluetooth* is a short-range wireless technology for linking devices close to each other, forming a *personal area network* (PAN). It uses radio waves in the 2.4 GHz ISM band. Because it is designed for low power and short distance, its normal range is only about 10 m. A small Bluetooth network of one master and up to 7 active slaves is called a *piconet*.

   Why the other options are wrong:
   - **(b) 30 yards** (about 27 m) is longer than the normal range of everyday Bluetooth devices.
   - **(c) 30 miles** and **(d) 300 miles** are far beyond Bluetooth; such distances need cellular or satellite links.

   **Remember for the exam**
   - Bluetooth standard: IEEE 802.15.1; band: 2.4 GHz ISM; network type: PAN.
   - Classes: Class 1 ≈ 100 m, Class 2 ≈ 10 m (most phones), Class 3 ≈ 1 m.
   - Piconet = 1 master + up to 7 active slaves; linked piconets = scatternet.
   - Bluetooth was named after the Danish king Harald Bluetooth.
   - Compare: Wi-Fi ≈ 50–100 m, Zigbee ≈ 10–100 m, NFC ≈ 4 cm.

   </blockquote>
   </details>

6. **LTE এর পূর্ণ নাম কি?** *[BTRC Assistant Director (Technical) 2022 CMPCT 64 (ET: MIST)]*  
   উত্তর: Long Term Evolution

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: Long Term Evolution.** LTE is the full name, and it is the standard behind most 4G mobile internet.

   **Why it is right:** LTE was created by **3GPP** (3rd Generation Partnership Project), the group that also made the GSM and UMTS standards. The name "Long Term Evolution" means it was planned as the long-term upgrade path after 3G (UMTS/HSPA). LTE is an all-IP network: voice and data both travel as IP packets. It uses **OFDMA** (Orthogonal Frequency Division Multiple Access) on the downlink, which splits the channel into many small sub-carriers, and **MIMO** (Multiple Input Multiple Output), which uses several antennas at once to send more data. Strictly speaking, the first LTE release did not meet the full 4G (IMT-Advanced) targets; **LTE-Advanced** did. In everyday use, LTE is simply called 4G.

   **Remember for the exam:**

   | Generation | Key technology | Full form |
   |---|---|---|
   | 2G | GSM | Global System for Mobile Communications |
   | 2.5G | GPRS | General Packet Radio Service |
   | 2.75G | EDGE | Enhanced Data rates for GSM Evolution |
   | 3G | UMTS / WCDMA | Universal Mobile Telecommunications System |
   | 3.5G | HSPA | High Speed Packet Access |
   | 4G | LTE / LTE-A | Long Term Evolution (Advanced) |
   | 5G | NR | New Radio |

   - VoLTE = Voice over LTE (voice calls carried as IP packets on LTE).
   - WiMAX (IEEE 802.16) was LTE's competing 4G technology.

   </blockquote>
   </details>

7. **নিচের networking technology গুলোর মধ্যে কোনটি সাধারণত সবচেয়ে কম দূরত্বে (বা সবচেয়ে কাছাকাছি) তথ্য প্রেরণের জন্য ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 CMPCT 61 (ET: BUET)]*  
   a) Wimax  
   b) GSM  
   c) WiFi  
   d) Bluetooth

   answer: d — Bluetooth  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Bluetooth.** Bluetooth is made for very short links, usually about 10 metres, so it covers the smallest distance of the four.

   **Why it is right:** Bluetooth is a wireless technology for connecting devices that sit close to one person, such as a phone, earbuds, a smartwatch or a mouse. Such a tiny network is called a **PAN** (Personal Area Network). Common Bluetooth devices (Class 2) reach about 10 m. Bluetooth works in the 2.4 GHz band and was standardised as IEEE 802.15.1.

   **Why the other options are wrong:**
   - **(a) WiMAX** (IEEE 802.16) covers a whole city area, many kilometres. It is a MAN technology.
   - **(b) GSM** is the 2G mobile phone system. One cell tower can serve several kilometres.
   - **(c) Wi-Fi** (IEEE 802.11) covers a home or office, roughly 30–100 m. That is a LAN, bigger than Bluetooth.

   **Remember for the exam:**

   | Technology | IEEE standard | Network type | Typical range |
   |---|---|---|---|
   | NFC | - | contact-range | about 4 cm |
   | Bluetooth | 802.15.1 | PAN | about 10 m |
   | ZigBee | 802.15.4 | PAN (low power) | 10–100 m |
   | Wi-Fi | 802.11 | WLAN | 30–100 m |
   | WiMAX | 802.16 | MAN | up to about 50 km |
   | GSM / LTE | 3GPP | cellular WAN | several km per cell |

   - Shortest to longest: NFC < Bluetooth < Wi-Fi < WiMAX.

   </blockquote>
   </details>

8. **VSAT বলতে বুঝায়?** *[BDCCL Assistant Manager (Transmission) 2022 CMPCT 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 CMPCT 35 (ET: BUET)]*  
   (ক) Virtual Small Aperture Satellite  
   (খ) Very Small Aperture Terminal  
   (গ) Very Small Application Terminal  
   (ঘ) Vertical Satellite  
   **Ans: খ**

   answer: খ — Very Small Aperture Terminal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Very Small Aperture Terminal.** A VSAT is a small two-way satellite dish station used to send and receive data through a satellite.

   **Why it is right:** An *aperture* is the opening of the antenna, so "very small aperture" simply means the dish is small, usually about 0.75 m to 1.2 m (sometimes up to 2.4 m). The word *terminal* means it is an end station on the ground (an earth station). A VSAT talks to a **geostationary satellite** (one that stays fixed above the same point of the Earth, about 36,000 km high). VSATs are used where cables do not reach: remote bank branches, ATMs, ships, oil fields, disaster areas and rural internet.

   **Why the other options are wrong:**
   - **(ক) Virtual Small Aperture Satellite** – the "S" is not Satellite and nothing is virtual; it is a real ground terminal.
   - **(গ) Very Small Application Terminal** – "A" stands for Aperture (antenna opening), not Application.
   - **(ঘ) Vertical Satellite** – not a real term.

   **Remember for the exam:**
   - VSAT networks are usually a **star topology**: many small VSATs talk to one big central earth station called the **hub**. A **mesh** setup lets VSATs talk directly.
   - Common frequency bands: **C band** (4–8 GHz), **Ku band** (12–18 GHz) and **Ka band** (26–40 GHz).
   - A geostationary link adds about 250 ms one-way delay (around 500–600 ms round trip), so satellite links have high latency.
   - Bangladesh's own satellite is **Bangabandhu Satellite-1** (launched 2018).

   </blockquote>
   </details>

9. **An Access point operates in which layer of OSI model?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 938]*  
   (a) Data link Layer  
   (b) Presentation layer  
   (c) Physical layer  
   (d) Transport layer

   answer: a — Data link Layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Data link Layer.** A wireless access point forwards frames between wireless devices and the wired LAN using MAC addresses, which is Layer 2 work.

   **Why it is right:** A **wireless access point (AP)** is the base station of a Wi-Fi network. It lets laptops and phones join an existing wired network. Wi-Fi itself (IEEE 802.11) is defined only at two OSI layers: the **physical layer** (radio signals) and the **data link layer** (MAC addressing, framing, access control with CSMA/CA). The AP reads the MAC address in each frame and passes it on, just like a **bridge** joining two network segments. So an AP is classed as a Layer 2 device. It has a radio (Layer 1), but its main job of bridging frames is Layer 2.

   **Why the other options are wrong:**
   - **(b) Presentation layer** handles data format, encryption and compression (Layer 6). An AP does not do this.
   - **(c) Physical layer** only carries raw bits. An AP does more than that: it understands MAC addresses. Hubs and repeaters are the pure Layer 1 devices.
   - **(d) Transport layer** (Layer 4) handles end-to-end delivery with TCP/UDP ports. An AP does not look at ports.

   **Remember for the exam:**

   | Device | OSI layer |
   |---|---|
   | Hub, repeater, modem, cable | Layer 1 – Physical |
   | Switch, bridge, access point, NIC | Layer 2 – Data link |
   | Router, Layer 3 switch | Layer 3 – Network |
   | Gateway, firewall (application level) | can work up to Layer 7 |

   - Wi-Fi uses **CSMA/CA** (collision avoidance); wired Ethernet used **CSMA/CD** (collision detection).
   - A **wireless router** combines an AP, a switch and a router in one box.

   </blockquote>
   </details>

10. **Which one of the following is false with respect to 4G and 5G cellular network?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 923]*  
   (a) 5G supports faster bandwidth compared to 4G.  
   (b) Latency in 4G networks is much higher than 5G network.  
   (c) 4G uses a narrow slice of the available spectrum from 600 MHz to 2.5 GHz  
   (d) There will be data session handoff feature in 5G network which is not available in 4G network

   answer: d — There will be data session handoff feature in 5G network which is not available in 4G network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) There will be data session handoff feature in 5G network which is not available in 4G network.** This is false because handoff already exists in 4G (and even in 2G and 3G).

   **Why it is right:** A **handoff** (also called handover) moves an ongoing call or data session from one cell tower to the next when the user travels. Without it, every call would drop the moment you leave one cell. Every cellular generation supports it; 4G LTE does it with an "X2" link between neighbouring base stations (eNodeBs). So saying handoff is a new 5G-only feature is wrong. The other three statements are true:
   - 5G gives much higher bandwidth (peak rates of several Gbps) than 4G.
   - 5G latency (delay) is far lower, about 1–10 ms, compared with about 30–50 ms in 4G.
   - 4G works in a fairly narrow set of bands, roughly 600 MHz to 2.5 GHz. 5G adds much more spectrum, including sub-6 GHz bands and **mmWave** (millimetre wave, about 24–52 GHz).

   **Why the other options are not the answer:**
   - **(a)** is true: 5G is faster than 4G.
   - **(b)** is true: 4G latency is much higher than 5G latency.
   - **(c)** is true: 4G uses a narrow slice of spectrum, about 600 MHz to 2.5 GHz.

   **Remember for the exam:**

   | Feature | 4G (LTE) | 5G (NR) |
   |---|---|---|
   | Peak speed | about 100 Mbps – 1 Gbps | up to about 10–20 Gbps |
   | Latency | about 30–50 ms | about 1 ms (target) |
   | Spectrum | about 600 MHz – 2.5 GHz | sub-6 GHz + mmWave (24 GHz+) |
   | Key tech | OFDMA, MIMO | Massive MIMO, beamforming, network slicing |

   - 5G's three use cases: **eMBB** (fast broadband), **URLLC** (ultra-reliable low latency), **mMTC** (massive IoT).

   </blockquote>
   </details>

11. **What is the maximum data rate in IEEE 802.11n?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 934]*  
   (a) 300 Mbps  
   (b) 600 Mbps  
   (c) 1 Gbps  
   (d) 832 Mbps

   answer: b — 600 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 600 Mbps.** IEEE 802.11n (Wi-Fi 4) reaches a maximum of 600 Mbps when it uses four MIMO streams on a 40 MHz channel.

   **Why it is right:** 802.11n (2009) was the first Wi-Fi standard to use **MIMO** (Multiple Input, Multiple Output), which means several antennas send several data streams at the same time. One stream on a 40 MHz channel gives up to 150 Mbps. With the maximum of four streams: 4 × 150 = **600 Mbps**. It also allowed **channel bonding** (joining two 20 MHz channels into one 40 MHz channel) and works in both the 2.4 GHz and 5 GHz bands.

   **Why the other options are wrong:**
   - **(a) 300 Mbps** is the rate with only two streams. Many home routers sold at 300 Mbps, which is why this distractor looks familiar, but it is not the maximum.
   - **(c) 1 Gbps** is not an 802.11n figure. Gigabit Wi-Fi came with 802.11ac.
   - **(d) 832 Mbps** is not a standard 802.11n rate.

   **Remember for the exam:**

   | Standard | Wi-Fi name | Year | Band | Max rate |
   |---|---|---|---|---|
   | 802.11b | Wi-Fi 1 | 1999 | 2.4 GHz | 11 Mbps |
   | 802.11a | Wi-Fi 2 | 1999 | 5 GHz | 54 Mbps |
   | 802.11g | Wi-Fi 3 | 2003 | 2.4 GHz | 54 Mbps |
   | 802.11n | Wi-Fi 4 | 2009 | 2.4 / 5 GHz | 600 Mbps |
   | 802.11ac | Wi-Fi 5 | 2013 | 5 GHz | about 6.9 Gbps |
   | 802.11ax | Wi-Fi 6/6E | 2019 | 2.4 / 5 / 6 GHz | about 9.6 Gbps |

   </blockquote>
   </details>

12. **বিশ্ব টেলিকমিউনিকেশন দিবস কবে পালিত হয়?** *[BTRC Sub-Assistant Director (Tech.) 2021 CMPCT 148 (ET: IBA)]*  
   A. 7 May  
   B. 14 May  
   C. 17 May  
   D. 21 May

   answer: C — 17 May  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C. 17 May.** World Telecommunication and Information Society Day is held every year on 17 May.

   **Why it is right:** On 17 May 1865 the first International Telegraph Convention was signed in Paris. That signing created the **ITU** (International Telegraph Union, today the International Telecommunication Union). The day was first kept as World Telecommunication Day from 1969. In 2006 it was joined with World Information Society Day, and since then it is called **World Telecommunication and Information Society Day (WTISD)**. Each year the ITU picks a theme about how ICT (information and communication technology) can help people.

   **Why the other options are wrong:**
   - **A. 7 May**, **B. 14 May** and **D. 21 May** have no link with the ITU's founding date.

   **Remember for the exam:**
   - **ITU** = International Telecommunication Union, a UN agency, headquartered in **Geneva**, Switzerland. Founded **1865**; it is the oldest UN specialised agency.
   - ITU makes worldwide rules for radio spectrum and satellite orbits, and telecom standards (ITU-T).
   - WTISD: first held 1969 as World Telecommunication Day; renamed in **2006**.
   - Bangladesh's telecom regulator is **BTRC** (Bangladesh Telecommunication Regulatory Commission), created under the Bangladesh Telecommunication Act **2001**.

   </blockquote>
   </details>

13. **GPRS এর পূর্ণরূপ কি?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) General Packet Ratio Server  
   b) General Purpose Reduction Service  
   c) General Packet Radio Service  
   d) General Purpose Radio Server

   answer: c — General Packet Radio Service  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) General Packet Radio Service.** GPRS is the service that first added packet-switched data (mobile internet) to GSM phones.

   **Why it is right:** Plain GSM (2G) was **circuit-switched**: a line stayed reserved for you the whole time, even when nothing was sent. GPRS added **packet switching**, where data is cut into small packets that share the radio channel with other users. You pay for the data you use, not for the time you stay connected, and the connection is "always on". Because it is better than 2G but not yet 3G, GPRS is called **2.5G**. Its speed was about 56–114 kbps (theoretical maximum about 171 kbps).

   **Why the other options are wrong:**
   - **(a) General Packet Ratio Server** – "Ratio" and "Server" are wrong words; it is "Radio" and "Service".
   - **(b) General Purpose Reduction Service** – not a real term.
   - **(d) General Purpose Radio Server** – "Packet" is missing; packet data is the whole point of GPRS.

   **Remember for the exam:**
   - **GSM** = Global System for Mobile Communications (2G).
   - **GPRS** = General Packet Radio Service (2.5G).
   - **EDGE** = Enhanced Data rates for GSM Evolution (2.75G), up to about 384 kbps.
   - **UMTS** = Universal Mobile Telecommunications System (3G).
   - **SMS** = Short Message Service; **MMS** = Multimedia Messaging Service (MMS uses GPRS to carry pictures).
   - **WAP** = Wireless Application Protocol (early mobile web browsing over GPRS).

   </blockquote>
   </details>

14. **কোনটা ওয়্যারলেস নেটওয়ার্ক হটস্পট?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) Wi-Fi Hotspot  
   b) Ethernet Hotspot  
   c) Fiber Hotspot  
   d) None

   answer: a — Wi-Fi Hotspot  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Wi-Fi Hotspot.** A hotspot is a place or device that gives wireless internet access through Wi-Fi.

   **Why it is right:** A **hotspot** is an area covered by a Wi-Fi **access point** (a device that sends and receives Wi-Fi signals) which is connected to the internet. Anyone nearby with a Wi-Fi-enabled phone or laptop can join it. Airports, cafés, hotels and universities often provide public hotspots. A **mobile hotspot** is when a phone shares its own mobile data (4G/5G) over Wi-Fi with other devices.

   **Why the other options are wrong:**
   - **(b) Ethernet Hotspot** – Ethernet is a wired LAN technology using cables, so it cannot be a wireless hotspot.
   - **(c) Fiber Hotspot** – optical fibre is a wired medium that carries light inside glass. It may feed the internet to a hotspot, but it is not wireless itself.
   - **(d) None** – wrong, because option (a) is correct.

   **Remember for the exam:**
   - Hotspot = location offering Wi-Fi internet; access point = the device that creates it.
   - Wi-Fi is based on **IEEE 802.11** and forms a **WLAN** (Wireless LAN).
   - Public hotspots are often open (unencrypted), so use HTTPS or a **VPN** on them.
   - Common Wi-Fi security protocols, weakest to strongest: **WEP < WPA < WPA2 < WPA3**.

   </blockquote>
   </details>

15. **Bluetooth কোন ধরনের device?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) WAN  
   b) PAN  
   c) LAN  
   d) MAN

   answer: b — PAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) PAN.** Bluetooth links devices around one person, within about 10 metres, which is a Personal Area Network.

   **Why it is right:** A **PAN** (Personal Area Network) is the smallest kind of network. It connects the devices that one person carries or uses at their desk, for example a phone with earbuds, a smartwatch or a laptop with a wireless mouse. Bluetooth is the best-known wireless PAN technology (IEEE 802.15.1, 2.4 GHz band, about 10 m range for common devices). A Bluetooth group of one master and up to seven active slaves is called a **piconet**; several piconets joined together form a **scatternet**.

   **Why the other options are wrong:**
   - **(a) WAN** (Wide Area Network) covers countries or the whole world, like the internet.
   - **(c) LAN** (Local Area Network) covers a building or campus, for example Ethernet or Wi-Fi.
   - **(d) MAN** (Metropolitan Area Network) covers a city, for example cable TV networks or WiMAX.

   **Remember for the exam:**

   | Network | Area covered | Example technology |
   |---|---|---|
   | PAN | about 10 m, one person | Bluetooth, ZigBee, USB, IrDA |
   | LAN | room, building, campus (about 1 km) | Ethernet, Wi-Fi |
   | MAN | a city (about 5–50 km) | WiMAX, city fibre ring |
   | WAN | country / world | Internet, leased lines |

   - Size order: PAN < LAN < MAN < WAN.
   - Bluetooth piconet: 1 master + up to 7 active slaves = 8 devices.

   </blockquote>
   </details>

16. **Wi-fi কোন ধরনের নেটওয়ার্ক?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) Wifi LAN  
   b) Wireless PAN  
   c) Wifi MAN  
   d) Wifi WAN

   answer: a — Wifi LAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Wifi LAN.** Wi-Fi builds a wireless local area network (WLAN) that covers a home, office or campus.

   **Why it is right:** A **LAN** (Local Area Network) connects devices inside a limited area such as one building. When the devices join by radio waves instead of cables, the LAN is called a **WLAN** (Wireless LAN). Wi-Fi is the brand name for the **IEEE 802.11** family of WLAN standards. A typical indoor Wi-Fi network reaches about 30–50 m, and outdoors about 100 m, which is LAN-sized.

   **Why the other options are wrong:**
   - **(b) Wireless PAN** covers only about 10 m around one person. That is Bluetooth's job (IEEE 802.15), not Wi-Fi's.
   - **(c) Wifi MAN** – a wireless MAN covers a whole city. The technology for that is **WiMAX** (IEEE 802.16), not Wi-Fi.
   - **(d) Wifi WAN** – a WAN spans countries. Wireless WANs are cellular networks such as 4G/5G, not Wi-Fi.

   **Remember for the exam:**

   | IEEE standard | Wireless network type | Common name |
   |---|---|---|
   | 802.15.1 | WPAN | Bluetooth |
   | 802.15.4 | WPAN (low power) | ZigBee |
   | 802.11 | WLAN | Wi-Fi |
   | 802.16 | WMAN | WiMAX |
   | 802.20 / 3GPP | WWAN | Mobile broadband (LTE, 5G) |

   - Wired LAN = IEEE 802.3 (Ethernet); wireless LAN = IEEE 802.11 (Wi-Fi).

   </blockquote>
   </details>

17. **Wi-Fi for?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Wireless MAN  
   b) Wireless PAN  
   c) Wireless LAN  
   d) all of these

   answer: c — Wireless LAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Wireless LAN.** Wi-Fi is the everyday name for IEEE 802.11, the standard for wireless local area networks.

   **Why it is right:** Wi-Fi lets phones, laptops and smart devices join a local network without cables, using radio waves in the 2.4 GHz, 5 GHz or 6 GHz bands. The devices connect to an **access point** (or wireless router), which links them to the wired network and the internet. Because it covers a limited area such as a home, office or campus, it is a **WLAN** (Wireless Local Area Network).

   **Why the other options are wrong:**
   - **(a) Wireless MAN** – a city-wide wireless network. That is **WiMAX** (IEEE 802.16).
   - **(b) Wireless PAN** – a tiny network around one person (about 10 m). That is **Bluetooth** (IEEE 802.15.1).
   - **(d) all of these** – wrong, because Wi-Fi is designed for LAN, not for PAN or MAN.

   **Remember for the exam:**
   - **Wi-Fi Alliance** is the industry group that certifies Wi-Fi products; IEEE writes the 802.11 standard.
   - Wi-Fi uses **CSMA/CA** (Carrier Sense Multiple Access with Collision Avoidance) to share the channel.
   - Two Wi-Fi modes: **infrastructure mode** (through an access point) and **ad hoc mode** (device to device, no access point).
   - New names: 802.11n = Wi-Fi 4, 802.11ac = Wi-Fi 5, 802.11ax = Wi-Fi 6, 802.11be = Wi-Fi 7.

   </blockquote>
   </details>

18. **Group sms is ________** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Unicast  
   b) Multicast  
   c) Telecast  
   d) Broadcast

   answer: b — Multicast  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Multicast.** A group SMS goes from one sender to a chosen group of receivers, and "one to a selected group" is the definition of multicast.

   **Why it is right:** Networks describe sending in three main ways:
   - **Unicast** – one sender to exactly one receiver (one-to-one).
   - **Multicast** – one sender to a specific group of receivers who belong to that group (one-to-many, selected).
   - **Broadcast** – one sender to every device in the network (one-to-all).

   When you send a group SMS, only the members of that group get it, not every phone on the network. So it is multicast.

   **Why the other options are wrong:**
   - **(a) Unicast** would mean the message goes to only one person.
   - **(c) Telecast** is a TV term for a programme sent over television, not a network delivery type.
   - **(d) Broadcast** would send the message to every phone in the network or cell, like an emergency **cell broadcast** alert.

   **Remember for the exam:**

   | Type | Receivers | Example |
   |---|---|---|
   | Unicast | 1 | normal web browsing, one-to-one SMS |
   | Multicast | a chosen group | IPTV, video conferencing, group SMS |
   | Broadcast | all in the network | ARP request, DHCP discover |
   | Anycast | the nearest one of a group | DNS root servers (IPv6 feature) |

   - IPv4 multicast addresses are **Class D**: 224.0.0.0 to 239.255.255.255.
   - IPv6 has **no broadcast**; it uses multicast instead.
   - Multicast group membership in IPv4 is managed by **IGMP** (Internet Group Management Protocol).

   </blockquote>
   </details>

19. **Which of the following modulation is used in data communication?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 136 (ET: N/A)]*  
   a) Pulse Modulation  
   b) Amplitude Modulation  
   c) Phase Modulation  
   d) Frequency Modulation

   answer: c — Phase Modulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Phase Modulation.** In data communication, digital bits are most often carried by changing the *phase* of a carrier wave, a method called Phase Shift Keying (PSK).

   **Why it is right:** *Modulation* means changing a property of a high-frequency carrier wave so that it carries information. A carrier wave has three properties we can change: **amplitude** (height), **frequency** (how fast it repeats) and **phase** (where in its cycle the wave starts). When the information is digital data (0s and 1s), these are called **ASK**, **FSK** and **PSK** ("keying" means switching between fixed values). PSK, and **QAM** (Quadrature Amplitude Modulation, which changes both phase and amplitude), are the most widely used in modems, Wi-Fi, Bluetooth, 4G and satellite links, because phase changes resist noise better than amplitude changes and can pack several bits into one symbol (QPSK carries 2 bits per symbol).

   A note on the options: amplitude and frequency methods (ASK, FSK) are also used for data, so this question is loosely worded. Phase modulation is the standard expected answer.

   **Why the other options are weaker:**
   - **(a) Pulse Modulation** (PAM, PWM, PPM, PCM) is mainly used to turn an *analog* signal such as voice into pulses or digital form, not to carry existing data on a carrier.
   - **(b) Amplitude Modulation** is easily disturbed by noise; it is mostly known from AM radio.
   - **(d) Frequency Modulation** is mostly known from FM radio; its data form, FSK, is used only in slow, simple modems.

   **Remember for the exam:**

   | Digital data → analog carrier | What changes |
   |---|---|
   | ASK | amplitude |
   | FSK | frequency |
   | PSK (BPSK 1 bit, QPSK 2 bits) | phase |
   | QAM (16-QAM = 4 bits, 64-QAM = 6 bits) | amplitude + phase |

   - Analog → digital conversion: **PCM** (sampling → quantization → encoding).
   - **Modem** = MOdulator + DEModulator.

   </blockquote>
   </details>

20. **When an ongoing call or data session can communicate with two base stations at the same time, the phenomenon is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 969]*  
   a) Soft Roaming  
   b) Hard Roaming  
   c) Soft Handoff  
   d) Hard Handoff

   answer: c — Soft Handoff  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Soft Handoff.** In a soft handoff the phone stays connected to two (or more) base stations at the same time while it moves from one cell to the next.

   **Why it is right:** A **handoff** (or handover) is the process of moving an ongoing call or data session from one base station (cell tower) to another when the user travels. There are two styles:
   - **Soft handoff** – the phone first connects to the new base station and only then drops the old one. This is called **"make before break"**. For a short time it talks to both, so the call does not drop. It is used in **CDMA** systems (and WCDMA/3G), where neighbouring cells use the same frequency.
   - **Hard handoff** – the phone drops the old link first and then joins the new one. This is **"break before make"**. It is used in **GSM** (FDMA/TDMA) systems, where neighbouring cells use different frequencies.

   ![A mobile phone in the overlap of two cells, linked by dashed lines to both base station BS1 and base station BS2 at the same time](images/computer-networks-soft-handoff-two-base-stations.png)
   *Figure: Soft handoff – the mobile keeps links to BS1 and BS2 at the same time. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Soft Roaming** and **(b) Hard Roaming** are not standard terms. *Roaming* means using another operator's network (for example abroad); it is not about switching between two towers during a call.
   - **(d) Hard Handoff** breaks the old link before making the new one, so the phone never talks to two base stations at once.

   **Remember for the exam:**

   | Feature | Hard handoff | Soft handoff |
   |---|---|---|
   | Rule | break before make | make before break |
   | Links at once | 1 | 2 or more |
   | Used in | GSM, FDMA/TDMA | CDMA, WCDMA |
   | Call drop risk | higher | lower |
   | Cost / resources | less | more channels used |

   - **Softer handoff**: switching between two sectors of the *same* base station.

   </blockquote>
   </details>

21. **What is the current popular technology for Maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1007]*  
   a) Wi-Fi Star Network Systems  
   b) Wi-Fi Bus Network Systems  
   c) Wi-Fi Mesh Network Systems  
   d) Wi-Fi Ring Network Systems

   answer: c — Wi-Fi Mesh Network Systems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Wi-Fi Mesh Network Systems.** A mesh Wi-Fi system uses several units (nodes) that work together as one network, so gaming, streaming and smart home devices get strong, steady Wi-Fi in every room.

   **Why it is right:** A single router often leaves weak spots ("dead zones") in far rooms. In a **Wi-Fi mesh system**, one main router connects to the modem, and extra **satellite nodes** are placed around the house. The nodes talk to each other and pass traffic along the best path. All nodes share one network name (**SSID**) and password, so a phone moves from node to node automatically without reconnecting. If one path is weak, data can take another path. You can also add more nodes to cover more area. This keeps speed (throughput) smooth across the whole home.

   **Why the other options are wrong:**
   - **(a) Wi-Fi Star Network Systems** – a plain single router with all devices linked to it is a star. Its coverage is limited to one point, which is the very problem mesh solves; it is not a product category.
   - **(b) Wi-Fi Bus Network Systems** – a bus is an old wired topology with one shared cable; not used for Wi-Fi.
   - **(d) Wi-Fi Ring Network Systems** – ring is a wired topology (like Token Ring); not a home Wi-Fi technology.

   **Remember for the exam:**
   - **Mesh topology**: every node connects to one or more other nodes, giving several paths, so it is very reliable. A **full mesh** of *n* nodes needs **n(n−1)/2** links.
   - **Range extender** (repeater): repeats the router's signal, often with a separate SSID and about half the speed; mesh is better.
   - Newer Wi-Fi standards that help busy homes: **Wi-Fi 6 (802.11ax)** with **OFDMA** and **MU-MIMO** (serving many devices at once).

   </blockquote>
   </details>

22. **Which one is TRUE for RFID?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 158 (ET: N/A)], [Combined Bank Officer (IT) 2020 NPU PreliAna 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 998]*  
   A) Uses electromagnetic signal  
   B) Uses laser beam  
   C) Uses optical signal  
   D) Uses infrared

   answer: A — Uses electromagnetic signal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Uses electromagnetic signal.** RFID (*Radio Frequency Identification*) uses radio waves, which are electromagnetic signals, to read data stored in a small tag without touching it.

   **Why.** An RFID system has two parts: a **tag** (a small chip with an antenna, fixed to a product, card or animal) and a **reader**. The reader sends out radio waves. The tag answers with its stored data, usually an ID number. The tag does not need to be in the reader's line of sight, unlike a barcode.

   - **Passive tags** have no battery. They get their power from the reader's radio waves, so they work only at a short range.
   - **Active tags** have their own battery and can be read from much farther away.

   **Why the other options are wrong**
   - B) A laser beam is used by barcode scanners, not RFID.
   - C) Optical signals (light) need line of sight; RFID uses radio waves.
   - D) Infrared is used by TV remotes and IrDA, not RFID.

   **Remember for the exam**
   - RFID = Radio Frequency Identification; works by electromagnetic (radio) waves.
   - Uses: toll collection, library books, access cards, supply chains, pet tags.
   - **NFC** (Near Field Communication) is a short-range (about 4 cm) form of RFID used for mobile payments.
   - Barcode: optical, needs line of sight, read one at a time; RFID: radio, no line of sight, many tags at once.

   </blockquote>
   </details>

23. **LTE means -** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Long Term Evaluation  
   (b) Long Time Evaluation  
   (c) Long Term Evolution  
   (d) Long Terminal Evolution

   answer: c — Long Term Evolution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Long Term Evolution.** LTE stands for Long Term Evolution, the 3GPP standard used for 4G mobile broadband.

   **Why it is right:** The word is *Evolution*, not *Evaluation*. LTE was designed as the long-term step forward from 3G (UMTS/HSPA), so it "evolves" the network. It was standardised by **3GPP** (3rd Generation Partnership Project) and is an all-IP packet network that uses **OFDMA** on the downlink, **SC-FDMA** on the uplink, and **MIMO** antennas.

   **Why the other options are wrong:**
   - **(a) Long Term Evaluation** – "Evaluation" means testing or judging, not the right word.
   - **(b) Long Time Evaluation** – both "Time" and "Evaluation" are wrong.
   - **(d) Long Terminal Evolution** – "Terminal" is wrong; it is "Term".

   **Remember for the exam:**
   - **LTE-A** = LTE-Advanced, the version that meets true 4G (IMT-Advanced) targets.
   - **VoLTE** = Voice over LTE.
   - LTE base station = **eNodeB**; 5G base station = **gNodeB**; 3G base station = **NodeB**; 2G = **BTS**.
   - LTE core network = **EPC** (Evolved Packet Core).

   </blockquote>
   </details>

24. **What is hotspot?** *[BREB Assistant General Manager (IT) 2016 CMPCT 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1040]*  
   A) Special Security System  
   B) Cable connected internet system  
   C) Wireless internet system  
   D) A program

   answer: C — Wireless internet system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Wireless internet system.** A hotspot is a place (or a device) where you can get internet access without cables, through Wi-Fi.

   **Why it is right:** A **hotspot** is created by a Wi-Fi **access point** or wireless router that is connected to an internet line. Any Wi-Fi device in range can join it and browse the internet. Public hotspots are found in airports, hotels and cafés. A phone can also act as a **mobile hotspot** by sharing its 4G/5G data over Wi-Fi (also called *tethering*).

   **Why the other options are wrong:**
   - **A) Special Security System** – a hotspot gives internet access; it is not a security system. In fact, open public hotspots are a security risk.
   - **B) Cable connected internet system** – a hotspot is wireless; cable-based access is wired broadband.
   - **D) A program** – a hotspot is a network service or location, not a software program.

   **Remember for the exam:**
   - Hotspot technology = **Wi-Fi**, standard **IEEE 802.11**, network type **WLAN**.
   - **Access point (AP)** = device that creates the Wi-Fi network; works at the data link layer (Layer 2).
   - **SSID** (Service Set Identifier) = the name of a Wi-Fi network.
   - Public hotspot risks: eavesdropping and fake "evil twin" access points; use a **VPN**.

   </blockquote>
   </details>

25. **A frequency range 1\text{ GHz to }30\text{ GHz} is referred to as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Medium wave  
   b. Micro wave  
   c. Long wave  
   d. None

   answer: b — Micro wave  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Micro wave.** The frequency range from about 1 GHz to 30 GHz is the microwave range used in communication.

   **Why it is right:** **Microwaves** are electromagnetic waves with very high frequency and short wavelength (from about 30 cm down to 1 cm in this range). In the widest definition, microwaves run from 300 MHz to 300 GHz, but many engineering and networking textbooks place them at about **1 GHz to 30 GHz** (or up to 100 GHz). Microwaves travel in straight lines, so the sending and receiving antennas must "see" each other — this is called **line-of-sight** transmission. That is why microwave dishes sit on tall towers. Microwaves are used for satellite links, mobile phone towers, Wi-Fi (2.4 GHz and 5 GHz), radar and point-to-point links.

   **Why the other options are wrong:**
   - **(a) Medium wave** (MF) is about 300 kHz to 3 MHz, used by AM radio.
   - **(c) Long wave** (LF) is about 30 kHz to 300 kHz, much lower.
   - **(d) None** – wrong, because microwave fits.

   **Remember for the exam (wireless transmission media):**

   | Wave | Frequency range | Key property | Use |
   |---|---|---|---|
   | Radio waves | 3 kHz – 1 GHz | omnidirectional, pass through walls | AM/FM radio, TV |
   | Microwaves | 1 GHz – 300 GHz | unidirectional, line of sight | satellite, cellular, Wi-Fi |
   | Infrared | 300 GHz – 400 THz | cannot pass through walls | TV remote, short links |

   - SHF (super high frequency) = 3–30 GHz; EHF = 30–300 GHz (mmWave).

   </blockquote>
   </details>

26. **Which of the following wireless networks is configured without an access point?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Ad-hoc  
   b. Multiport repeating  
   c. Local  
   d. Extended

   answer: a — Ad-hoc  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Ad-hoc.** In ad-hoc mode, wireless devices connect directly to each other, so no access point is needed.

   **Why it is right:** IEEE 802.11 (Wi-Fi) has two basic ways to build a network:
   - **Infrastructure mode** – every device connects to a central **access point (AP)**, and all traffic passes through it. Homes, offices and hotspots use this mode.
   - **Ad-hoc mode** – devices talk **peer-to-peer** (directly, device to device) with no AP. It is quick to set up for a temporary network, for example sharing files between two laptops in a meeting room. The devices themselves must handle jobs the AP usually does, such as timing and beacons.

   **Why the other options are wrong:**
   - **(b) Multiport repeating** – a repeater regenerates signals; this is not a wireless network mode.
   - **(c) Local** – just a general word; "local" network can still use an access point.
   - **(d) Extended** – refers to an **ESS** (Extended Service Set), which joins *several* access points into one larger network, so it depends on APs.

   **Remember for the exam:**

   | Term | Meaning | Needs AP? |
   |---|---|---|
   | IBSS (Independent BSS) | ad-hoc network | No |
   | BSS (Basic Service Set) | one AP + its clients | Yes |
   | ESS (Extended Service Set) | several BSSs joined by a distribution system | Yes |

   - **MANET** = Mobile Ad hoc Network; **VANET** = Vehicular Ad hoc Network.
   - **Wi-Fi Direct** is the modern form of device-to-device Wi-Fi.
   - **SSID** = network name; **BSSID** = MAC address of the AP.

   </blockquote>
   </details>

27. **A small office home office (SOHO) wireless user reports their new laptop is 802.11h and 802.11g capable but with not wirelessly connect faster than 11mbps. Which of the following is the cause of the problem?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. The laptop wireless card is running on a different frequency  
   b. The wireless router needs a firmware update  
   c. The wireless router is 802.11b only  
   d. The Wireless router is defective

   answer: c — The wireless router is 802.11b only  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The wireless router is 802.11b only.** 11 Mbps is exactly the top speed of 802.11b, so the old router is limiting the connection.

   **Why it is right:** A Wi-Fi link can only run at a speed that *both* sides support. The laptop supports 802.11g (up to 54 Mbps) and 802.11n (up to 600 Mbps), and both of these are **backward compatible** with the older 802.11b in the 2.4 GHz band. If the router only knows 802.11b, the laptop falls back to 802.11b, and the link can never go above **11 Mbps**. So the router, not the laptop, is the bottleneck. Replacing it with an 802.11g/n (or newer) router fixes the problem.

   **Why the other options are wrong:**
   - **(a) Different frequency** – if the laptop and router used different frequencies, they would not connect at all. Here they do connect, just slowly.
   - **(b) Firmware update** – firmware fixes bugs; it cannot add new radio hardware for 802.11g/n.
   - **(d) Router is defective** – a broken router would fail or drop; a steady cap at exactly 11 Mbps points to the 802.11b standard limit.

   **Remember for the exam:**

   | Standard | Band | Max speed | Note |
   |---|---|---|---|
   | 802.11b | 2.4 GHz | 11 Mbps | DSSS |
   | 802.11a | 5 GHz | 54 Mbps | OFDM, not compatible with b |
   | 802.11g | 2.4 GHz | 54 Mbps | OFDM, compatible with b |
   | 802.11n | 2.4 / 5 GHz | 600 Mbps | MIMO |
   | 802.11ac | 5 GHz | about 6.9 Gbps | Wi-Fi 5 |

   - **802.11h** is a real but different amendment: spectrum and power management for 5 GHz in Europe (DFS, TPC). It does not set a speed.

   </blockquote>
   </details>

28. **What medium is used to communicate by mobile phones?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Optical device  
   b. Laser device  
   c. LED source  
   d. Radio waves

   answer: d — Radio waves  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Radio waves.** Mobile phones send and receive voice and data to the nearest cell tower (base station) using radio waves.

   **Why it is right:** **Radio waves** are electromagnetic waves with long wavelengths. They travel through air, can spread in all directions, and can pass through walls and buildings, which is exactly what a mobile phone needs while its user moves around. Each phone has a small radio transmitter and receiver. It talks to the base station of its **cell** (the area one tower covers). Mobile bands are roughly 700 MHz to 2.6 GHz for 2G/3G/4G, and higher for 5G. (Strictly, the upper part of this range is also called microwave, but the general term used for mobile communication is radio waves / radio frequency.)

   **Why the other options are wrong:**
   - **(a) Optical device**, **(b) Laser device** and **(c) LED source** all use light. Light needs a clear path or a fibre cable, cannot pass through walls, and is not used for the phone-to-tower link. (Light sources are used inside optical fibre backbones, not in the air link to your phone.)

   **Remember for the exam:**
   - Wireless (unguided) media: **radio waves**, **microwaves**, **infrared**.
   - Wired (guided) media: twisted pair, coaxial cable, optical fibre.
   - Optical fibre uses an **LED** or **laser** as its light source; laser is used for long-distance single-mode fibre.
   - A mobile network is called **cellular** because the area is divided into **cells**, usually drawn as hexagons, and frequencies are reused in cells far apart.

   </blockquote>
   </details>

29. **Which technology is used for contactless payment?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Bluetooth  
   B. Wi-Fi  
   C. NFC  
   D. Zigbee

   answer: C — NFC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) NFC.** NFC (Near Field Communication) is the short-range wireless technology behind "tap to pay": contactless bank cards, Google Pay, Apple Pay and Samsung Wallet all use it.

   NFC works at **13.56 MHz** and only over a very short distance, about **4 cm (practically up to 10 cm)**. The card or phone and the payment terminal talk through *magnetic induction*: the reader's coil makes a small magnetic field, and the card's coil picks up both power and data from it. That is why a plastic contactless card needs no battery. The tiny range is a safety feature: a thief cannot easily read your card from across the room, and you must deliberately bring it close to the terminal. NFC grew out of RFID (Radio Frequency Identification) and is based on the smart-card standard **ISO/IEC 14443** (plus FeliCa in Japan). Card payments are also protected by the **EMV** chip standard and *tokenization*, where the phone sends a one-time token instead of the real card number.

   NFC devices can work in three modes:
   - **Card emulation** – the phone acts like a contactless card (payments, metro cards, office ID).
   - **Reader/writer** – the phone reads an NFC tag (posters, smart labels).
   - **Peer-to-peer** – two phones exchange small data (old Android Beam).

   **Why the other options are wrong:**
   - **A) Bluetooth** – short-range radio at 2.4 GHz with about 10 m range (Class 2). Used for headphones, keyboards and file sharing. Too long-range and slow to pair for tap payments.
   - **B) Wi-Fi** – wireless LAN (IEEE 802.11) for internet access over tens of metres. Not designed for contactless payment.
   - **D) Zigbee** – low-power, low-data-rate mesh network based on IEEE 802.15.4, used in smart homes and sensors (2.4 GHz, 868/915 MHz).

   **Remember for the exam**

   | Technology | Standard | Frequency | Typical range | Common use |
   |---|---|---|---|---|
   | NFC | ISO/IEC 14443, 18092 | 13.56 MHz | ≤ 4-10 cm | Contactless payment, e-passport, metro card |
   | RFID | ISO 14443/15693 etc. | LF 125 kHz, HF 13.56 MHz, UHF 860-960 MHz | cm to several metres | Inventory, toll tags, access cards |
   | Bluetooth | IEEE 802.15.1 (originally) | 2.4 GHz | ~10 m (Class 2) | Headsets, wearables |
   | Bluetooth LE | Bluetooth 4.0+ | 2.4 GHz | ~10-50 m | Fitness bands, beacons |
   | Zigbee | IEEE 802.15.4 | 2.4 GHz / 868 / 915 MHz | 10-100 m | Smart home, IoT mesh |
   | Wi-Fi | IEEE 802.11 | 2.4 / 5 / 6 GHz | ~50 m indoors | Wireless LAN |
   | Infrared (IrDA) | IrDA | Infrared light | ~1 m, line of sight | TV remotes |

   - NFC maximum data rate: **424 kbps** (slow, but enough for a payment).
   - NFC is a type of **WPAN**-range (personal area) technology, but even shorter than Bluetooth.
   - Bangladesh examples: contactless debit/credit cards, and the **Rapid Pass** and **MRT Pass** cards used on Dhaka Metro Rail, which are NFC-based contactless smart cards.
   - QR-code payment (bKash, Bangla QR) uses the camera, not NFC.

   </blockquote>
   </details>

30. **What is the frequency range of the IEEE 802.11a standard?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 2.4Gbps  
   B) 5 Gbps  
   C) 2.4 GHz  
   D) 5 GHz

   answer: D — 5 GHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (D) 5 GHz.** IEEE 802.11a works in the **5 GHz** band (about 5.15 to 5.825 GHz) and gives up to 54 Mbps using OFDM.

   **What is IEEE 802.11a?**

   IEEE 802.11 is the family of standards for Wi-Fi (wireless LAN). 802.11a came out in 1999, at the same time as 802.11b.

   - Frequency band: **5 GHz** (the U-NII bands, roughly 5.15 to 5.35 GHz and 5.725 to 5.825 GHz in the USA).
   - Maximum data rate: **54 Mbps** (it also falls back to 48, 36, 24, 18, 12, 9 and 6 Mbps when the signal is weak).
   - Modulation: **OFDM** with 52 subcarriers.
   - The 5 GHz band is less crowded than 2.4 GHz, so there is less interference. But a 5 GHz signal has a **shorter range** and goes through walls less well.
   - 802.11a cannot talk to 802.11b, because they use different bands (unless the device is dual-band).

   **Why the other options are wrong**

   - **(A) 2.4Gbps** – "Gbps" (gigabits per second) is a unit of **data rate**, not of frequency. Also, 2.4 belongs to the band of 802.11b/g, not 802.11a.
   - **(B) 5 Gbps** – again a data-rate unit, not a frequency. The number 5 is right but the unit is wrong. 802.11a is only 54 Mbps.
   - **(C) 2.4 GHz** – this is the band of 802.11b, 802.11g and (one of the bands of) 802.11n, not 802.11a.

   **Remember for the exam**

   | Standard | Wi-Fi name | Year | Band | Max speed |
   |---|---|---|---|---|
   | 802.11 (legacy) | – | 1997 | 2.4 GHz | 2 Mbps |
   | 802.11b | Wi-Fi 1 | 1999 | 2.4 GHz | 11 Mbps |
   | 802.11a | Wi-Fi 2 | 1999 | 5 GHz | 54 Mbps |
   | 802.11g | Wi-Fi 3 | 2003 | 2.4 GHz | 54 Mbps |
   | 802.11n | Wi-Fi 4 | 2009 | 2.4 / 5 GHz | 600 Mbps |
   | 802.11ac | Wi-Fi 5 | 2013 | 5 GHz | about 6.9 Gbps |
   | 802.11ax | Wi-Fi 6/6E | 2019 | 2.4 / 5 / 6 GHz | about 9.6 Gbps |

   - Trick to remember: **"a" = 5 GHz, "b" and "g" = 2.4 GHz**; both a and g give 54 Mbps.
   - Hz (hertz) measures **frequency**; bps measures **speed of data**. Do not mix the units.
   - Higher frequency = less crowded, faster, but shorter range.

   </blockquote>
   </details>

## Multiplexing & Data Rate (28)

1. **An analog speech signal has a maximum frequency component of 3.4 kHz. If the signal is sampled at 8 kHz and quantized using 8 bits per ample, what is the resulting PCM bit rate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 795]*  
   (a) 27.2 kbps  
   (b) 56.0 kbps  
   (c) 64.0 kbps  
   (d) 128.0 kbps

   answer: c — 64.0 kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 64.0 kbps.** PCM bit rate = sampling rate × bits per sample = 8000 × 8 = 64,000 bits per second.

   **Why it is right**

   *Pulse Code Modulation (PCM)* turns an analog signal, like a voice, into bits in three steps:

   - **Sampling** – measure the signal's value many times per second. Here: 8 kHz, which means 8000 samples every second.
   - **Quantization** – round each sample to one of a fixed set of levels. With 8 bits there are $2^8 = 256$ levels.
   - **Encoding** – write each level as an 8-bit code.

   So every second we produce 8000 samples, each 8 bits long:

   Step 1: Bit rate = samples per second × bits per sample
   Step 2: Bit rate = 8000 × 8 = 64,000 bps = **64 kbps**

   The maximum frequency (3.4 kHz) is only needed to check the sampling is fast enough. By the Nyquist sampling theorem the rate must be at least 2 × 3.4 = 6.8 kHz, and 8 kHz is above that. It does not enter the bit-rate formula.

   **Why the other options are wrong**

   - (a) 27.2 kbps – this is 3.4 × 8; it wrongly uses the signal frequency instead of the sampling rate.
   - (b) 56.0 kbps – this is 7 × 8000, the old dial-up modem speed, not this PCM rate.
   - (d) 128.0 kbps – double the correct value; it would need 16 bits per sample.

   **Remember for the exam**

   - Nyquist sampling rate: $f_s \ge 2 f_{max}$.
   - Standard telephone voice: 4 kHz band → 8000 samples/s × 8 bits = **64 kbps** (one DS0 channel).
   - Number of quantization levels $L = 2^n$ for n bits per sample.
   - T1 = 24 voice channels = 1.544 Mbps; E1 = 32 channels = 2.048 Mbps.

   </blockquote>
   </details>

2. **If a channel has a bandwidth of 3 MHz and a Signal-to-Noise Ratio (SNR) of 31 (or approximately 15 dB), what is the theoretical maximum channel capacity according to Shannon's Capacity Theorem?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 793]*  
   (a) 3 Mbps  
   (b) 12 Mbps  
   (c) 15 Mbps  
   (d) 30 Mbps

   answer: c — 15 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 15 Mbps.** Shannon's formula gives $C = B\log_2(1+SNR) = 3\times10^6 \times \log_2 32 = 3\times10^6 \times 5 = 15$ Mbps.

   **Why it is right**

   *Channel capacity* is the highest data rate a channel can carry without errors. For a real channel with noise, **Shannon's capacity theorem** gives it:

   $$C = B \log_2(1 + SNR)$$

   where B is the bandwidth in hertz and SNR is the signal-to-noise power ratio as a plain number (not dB).

   Step 1: B = 3 MHz = $3 \times 10^6$ Hz, SNR = 31.
   Step 2: $1 + SNR = 32$.
   Step 3: $\log_2 32 = 5$ (because $2^5 = 32$).
   Step 4: $C = 3 \times 10^6 \times 5 = 15 \times 10^6$ bps = **15 Mbps**.

   (The "about 15 dB" in the question is just the same SNR in decibels: $10\log_{10}31 \approx 14.9$ dB. Always use 31 in the formula.)

   **Why the other options are wrong**

   - (a) 3 Mbps – this is just the bandwidth number; it forgets the $\log_2$ factor.
   - (b) 12 Mbps – would need $\log_2(1+SNR) = 4$, i.e. SNR = 15.
   - (d) 30 Mbps – would need $\log_2(1+SNR) = 10$, i.e. SNR = 1023.

   **Remember for the exam**

   | Formula | Use it when | Equation |
   |---|---|---|
   | Nyquist bit rate | Noiseless channel, L signal levels | $C = 2B\log_2 L$ |
   | Shannon capacity | Noisy channel, given SNR | $C = B\log_2(1+SNR)$ |
   | dB to ratio | SNR given in dB | $SNR = 10^{SNR_{dB}/10}$ |

   - Use the **plain ratio** for SNR in Shannon's formula, never the dB value.
   - Shannon gives the upper limit; Nyquist then tells how many levels are needed to reach it.
   - Handy logs: $\log_2 2=1$, $\log_2 4=2$, $\log_2 8=3$, $\log_2 16=4$, $\log_2 32=5$, $\log_2 64=6$.

   </blockquote>
   </details>

3. **What is the definition of "Throughput" in networking?** *[Officer (IT) 2026 Preliminary Exam NPU PreliAna 864]*  
   (a) The theoretical maximum speed of the medium  
   (b) The actual amount of data successfully transferred over a period  
   (c) The time it takes for a packet to travel to the destination  
   (d) The number of errors on the line

   answer: b — The actual amount of data successfully transferred over a period  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The actual amount of data successfully transferred over a period.** Throughput is the *real* data rate you get, measured in bits per second.

   **Why it is right**

   **Throughput** tells how much useful data actually reaches the other side in a given time. It is often lower than the link's rated speed because of congestion, errors, retransmissions and delay.

   Example: a file of 10 MB downloads in 2 seconds. Throughput = 10 MB ÷ 2 s = 5 MB/s, even if the link is advertised as much faster.

   **Why the other options are wrong**

   - (a) The theoretical maximum speed of the medium – this is **bandwidth** (capacity), not throughput.
   - (c) The time it takes for a packet to travel to the destination – this is **latency** (delay).
   - (d) The number of errors on the line – this relates to the **bit error rate (BER)**.

   **Remember for the exam**

   | Term | Meaning | Unit |
   |---|---|---|
   | Bandwidth | Maximum capacity of the link (theoretical) | bps (or Hz) |
   | Throughput | Actual data successfully delivered per second | bps |
   | Goodput | Throughput counting only useful application data (no headers, no retransmissions) | bps |
   | Latency | Total time for data to go from source to destination | seconds |
   | Jitter | Variation in delay between packets | seconds |

   - Always: goodput ≤ throughput ≤ bandwidth.
   - Latency = propagation time + transmission time + queuing time + processing delay.
   - Bandwidth–delay product = bandwidth × delay = number of bits "in flight" on the link.

   </blockquote>
   </details>

4. **A signal has a frequency range of 300 Hz to 3400 Hz. A Pulse Code Modulation (PCM) system is used to digitize the signal. The maximum quantization error is \\pm\\Delta/2 = \\pm 1\\% full scale, and the signal voltage ranges from -1 V to +1 V. Determine the number of bits per sample (n) and the bit rate of the PCM system.** *[DPDC Assistant Engineer (ICT) 17.10.2025 BTBX 237]*

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: n = 6 bits per sample and bit rate = 40.8 kbps (40,800 bits/s).** The 1% error limit needs at least 50 quantization levels, which needs 6 bits, and Nyquist sampling at 6800 samples/s gives 6800 × 6 = 40,800 bits/s.

   **PCM** (*Pulse Code Modulation*) turns an analog signal into bits in three steps: **sampling** (take values at regular times), **quantization** (round each value to one of *L* fixed levels) and **encoding** (write the level number as an *n*-bit binary code, with $L \le 2^n$). The gap between two levels is the **step size** Δ. Rounding to the nearest level can be wrong by at most Δ/2; this is the **maximum quantization error**.

   Step 1 – full-scale range: the signal goes from −1 V to +1 V, so full scale = 2 V.

   Step 2 – step size: $\Delta/2 = 1\% \times 2\text{ V} = 0.02\text{ V}$, so $\Delta = 0.04\text{ V}$.

   Step 3 – number of levels: $L = \dfrac{2\text{ V}}{0.04\text{ V}} = 50$.

   Step 4 – bits per sample: need $2^n \ge 50$. $2^5 = 32$ is too small, $2^6 = 64$ is enough, so **n = 6**.

   Step 5 – sampling rate: highest frequency $f_m = 3400$ Hz, so the Nyquist rate is $f_s = 2f_m = 6800$ samples/s.

   Step 6 – bit rate: $R_b = n \times f_s = 6 \times 6800 = 40{,}800$ bits/s = **40.8 kbps**.

   Note: if "full scale" is read as the peak value (1 V) instead of the full 2 V range, then Δ = 0.02 V, L = 100, n = 7 and the bit rate becomes 47.6 kbps. With the range −1 V to +1 V given as full scale, 6 bits is the intended answer.

   **Remember for the exam**

   - Nyquist rate: $f_s = 2 f_{max}$ (the lower limit 300 Hz does not matter for a low-pass signal).
   - $L = 2^n$; bit rate $R_b = n f_s$; minimum bandwidth ≈ $R_b / 2$.
   - Each extra bit doubles L, halves Δ and improves SQNR by about **6 dB** (SQNR ≈ 1.76 + 6.02n dB).
   - Telephone PCM (G.711): 8 kHz sampling × 8 bits = **64 kbps**.

   </blockquote>
   </details>

5. **Which one below is the most bandwidth efficient digital modulation?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 849]*  
   (a) BPSK  
   (b) QPSK  
   (c) FSK  
   (d) 16 QAM

   answer: d — 16 QAM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 16 QAM.** 16-QAM sends 4 bits in each symbol, so it squeezes the most data into a given bandwidth among these options.

   **Why it is right**

   *Bandwidth efficiency* (also called spectral efficiency) means how many bits per second you can send for each hertz of bandwidth (bps/Hz). A modulation that packs more bits into each *symbol* (one signal change) is more bandwidth efficient.

   - In **QAM** (Quadrature Amplitude Modulation), both the **amplitude** and the **phase** of the carrier are changed.
   - 16-QAM has 16 possible symbol states, so each symbol carries $\log_2 16 = 4$ bits.
   - That gives about **4 bps/Hz**, twice QPSK and four times BPSK.

   The price is that the 16 points sit close together, so 16-QAM needs a cleaner signal (higher SNR) than BPSK or QPSK.

   **Why the other options are wrong**

   - (a) BPSK – 2 phases, 1 bit per symbol, about 1 bps/Hz. Very robust but least efficient.
   - (b) QPSK – 4 phases, 2 bits per symbol, about 2 bps/Hz.
   - (c) FSK – changes frequency; the different tones use extra bandwidth, so it is not bandwidth efficient.

   **Remember for the exam**

   | Modulation | States (M) | Bits per symbol ($\log_2 M$) |
   |---|---|---|
   | BPSK | 2 | 1 |
   | QPSK | 4 | 2 |
   | 8-PSK | 8 | 3 |
   | 16-QAM | 16 | 4 |
   | 64-QAM | 64 | 6 |
   | 256-QAM | 256 | 8 |

   - Higher order → more bandwidth efficient, but needs more signal power (less power efficient).
   - ASK changes amplitude, FSK changes frequency, PSK changes phase, QAM changes amplitude + phase.

   </blockquote>
   </details>

6. **The main disadvantage of TDM over FDM is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) Higher BW requirement  
   (b) Noise immunity  
   (c) Complex Synchronization  
   (d) Limited frequency usage

   answer: c — Complex Synchronization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Complex Synchronization.** In TDM, the sender and receiver must agree exactly on when each time slot starts, so TDM needs careful synchronization. FDM does not.

   **Why it is right**

   *Multiplexing* means sending several signals over one shared link.

   - **FDM (Frequency Division Multiplexing)** gives each signal its own **frequency band**. All signals travel at the same time, side by side, separated by small empty gaps called *guard bands*.
   - **TDM (Time Division Multiplexing)** gives each signal the **whole bandwidth**, but only for a short **time slot**, in turn.

   In TDM the receiver must know exactly which slot belongs to which user. If its clock drifts even a little, bits go to the wrong user. So TDM must send extra framing/sync bits and keep both ends' clocks locked together. This makes synchronization its main difficulty compared with FDM.

   ![FDM: several channels enter a multiplexer, travel together on one link in separate frequency bands, and a demultiplexer separates them again](images/computer-networks-fdm-mux-demux-channels.png)
   *Figure: In FDM every channel keeps its own frequency band all the time, so no slot timing is needed. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Higher BW requirement – TDM does not need more bandwidth; FDM actually wastes some on guard bands.
   - (b) Noise immunity – this is an advantage, not a disadvantage; TDM (being digital) has better noise immunity.
   - (d) Limited frequency usage – limited frequency sharing is a feature of FDM's band splitting, not a drawback of TDM.

   **Remember for the exam**

   | Feature | FDM | TDM |
   |---|---|---|
   | Shares | Frequency | Time |
   | Signal type | Analog | Digital (and analog) |
   | Separator | Guard bands | Sync bits / guard time |
   | Synchronization | Not needed | **Needed** |
   | Crosstalk/interference | Higher | Lower |
   | Example | Radio, TV broadcast | T1/E1 lines, GSM |

   - **WDM** (Wavelength Division Multiplexing) is FDM for optical fiber (light).

   </blockquote>
   </details>

7. **Channel capacity (in kbps) of band limited Gaussian Channel (SNR = 15 bandwidth = 16 kHz) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) 32  
   (b) 64  
   (c) 18  
   (d) 128

   answer: b — 64  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 64.** Shannon's formula gives $C = 16\text{ kHz} \times \log_2(1+15) = 16 \times 4 = 64$ kbps.

   **Why it is right**

   A *band-limited Gaussian channel* is a channel with a fixed bandwidth and random (Gaussian) noise. Its maximum error-free data rate is given by the **Shannon–Hartley theorem**:

   $$C = B \log_2(1 + SNR)$$

   Step 1: B = 16 kHz, SNR = 15 (a plain power ratio).
   Step 2: $1 + SNR = 16$.
   Step 3: $\log_2 16 = 4$ (since $2^4 = 16$).
   Step 4: $C = 16 \times 4 = 64$ kbps.

   **Why the other options are wrong**

   - (a) 32 – this is 2 × 16; it looks like Nyquist with only 2 levels, which ignores the SNR.
   - (c) 18 – this value does not follow from either formula with these numbers.
   - (d) 128 – this is double the right answer; it uses Nyquist's factor 2 wrongly ($2B\log_2 16$).

   **Remember for the exam**

   | Formula | Use it when | Equation |
   |---|---|---|
   | Nyquist bit rate | Noiseless channel, L signal levels | $C = 2B\log_2 L$ |
   | Shannon capacity | Noisy channel, given SNR | $C = B\log_2(1+SNR)$ |
   | dB to ratio | SNR given in dB | $SNR = 10^{SNR_{dB}/10}$ |

   - Use the **plain ratio** for SNR in Shannon's formula, never the dB value.
   - Shannon gives the upper limit; Nyquist then tells how many levels are needed to reach it.
   - Handy logs: $\log_2 2=1$, $\log_2 4=2$, $\log_2 8=3$, $\log_2 16=4$, $\log_2 32=5$, $\log_2 64=6$.

   </blockquote>
   </details>

8. **If the and modulating signal frequencies are 1 MHz and 10 kHz respectively, what is the required bandwidth for Amplitude modulated signal?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 860]*  
   (a) 5 kHz  
   (b) 10 kHz  
   (c) 20 kHz  
   (d) 2 MHz

   answer: c — 20 kHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 20 kHz.** The bandwidth of an amplitude-modulated (AM) signal is twice the modulating frequency: $BW = 2 f_m = 2 \times 10 = 20$ kHz.

   **Why it is right**

   In *amplitude modulation*, a high-frequency **carrier** wave (here $f_c$ = 1 MHz) has its strength (amplitude) changed by a low-frequency **message** or **modulating** signal (here $f_m$ = 10 kHz). (The question's "If the and modulating …" is a misprint for "If the carrier and modulating …".)

   The result contains three frequencies:

   - the carrier: $f_c$ = 1000 kHz
   - the **upper sideband**: $f_c + f_m$ = 1010 kHz
   - the **lower sideband**: $f_c - f_m$ = 990 kHz

   The signal spreads from 990 kHz to 1010 kHz, so its bandwidth is 1010 − 990 = **20 kHz** = $2f_m$. The carrier frequency only decides *where* the band sits, not how wide it is.

   **Why the other options are wrong**

   - (a) 5 kHz – half of $f_m$; no AM rule gives this.
   - (b) 10 kHz – this is just $f_m$; it is the bandwidth of SSB (single sideband), not ordinary AM.
   - (d) 2 MHz – this is $2f_c$; it wrongly doubles the carrier instead of the message.

   **Remember for the exam**

   | Type | Bandwidth |
   |---|---|
   | AM (DSB-FC) | $2f_m$ |
   | DSB-SC | $2f_m$ |
   | SSB | $f_m$ |
   | FM (Carson's rule) | $2(\Delta f + f_m)$ |

   - AM broadcast channel width: 10 kHz; FM broadcast channel width: 200 kHz.
   - Modulation index of AM: $m = A_m / A_c$ (must be ≤ 1 to avoid distortion).

   </blockquote>
   </details>

9. **A communication channel has a signal power of P_s = 50\\text\{ mW\} and a noise power of P_n = 5\\text\{ mW\}** *[DPDC Junior Assistant Manager 27.06.2025 BTBX 85 (ET: BUET)]*  
   a) Find the Signal-to-Noise Ratio (SNR) in linear form and decibels  
   (dB) .  
   b) If the bandwidth of the channel is B=3 MHz, calculate the channel capacity using Shannon's formula.

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Answer: (a) SNR = 10 (linear) = 10 dB. (b) Channel capacity C ≈ 10.38 Mbps.**

   *Signal-to-Noise Ratio (SNR)* compares the power of the useful signal with the power of the unwanted noise. A higher SNR means a cleaner channel.

   **Part (a)**

   Step 1: Linear SNR = $P_s / P_n$ = 50 mW / 5 mW = **10**. The units cancel, so SNR has no unit.

   Step 2: In decibels, $SNR_{dB} = 10\log_{10}(SNR) = 10\log_{10}(10) = 10 \times 1$ = **10 dB**.

   **Part (b)**

   *Shannon's formula* gives the highest error-free data rate a noisy channel can carry:

   $C = B \log_2(1 + SNR)$

   Here B = 3 MHz = $3 \times 10^6$ Hz and SNR must be the **linear** value 10, not the dB value.

   Step 3: $1 + SNR = 11$, and $\log_2 11 = \ln 11 / \ln 2 = 2.3979 / 0.6931 \approx 3.4594$.

   Step 4: $C = 3 \times 10^6 \times 3.4594 \approx 10.38 \times 10^6$ bps ≈ **10.38 Mbps**.

   **Remember for the exam**
   - Always convert SNR from dB to linear before using Shannon: $SNR = 10^{SNR_{dB}/10}$.
   - Common values: 10 dB = 10, 20 dB = 100, 30 dB = 1000, 3 dB ≈ 2.
   - Shannon capacity is for a **noisy** channel. *Nyquist* bit rate is for a **noiseless** channel: $2B\log_2 L$, where L is the number of signal levels.
   - Shannon gives the upper limit; Nyquist then tells how many signal levels are needed to approach it.

   </blockquote>
   </details>

10. **If link transmits 4000 frames per second and each slot has 8 bits, the transmission rate of circuit of this TDM is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 8 (ET: BIBM)], [NPU PreliAna 752]*  
   a) 64 Kbps  
   b) 32 Mbps  
   c) 32 Kbps  
   d) 64 MbpS

   answer: c — 32 Kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 32 Kbps.** Transmission rate = frames per second × bits per frame = 4000 × 8 = 32,000 bps = 32 Kbps.

   **Why it is right**

   In *synchronous TDM (Time Division Multiplexing)*, the link is divided into repeating **frames**. Each frame contains time **slots**, and each slot carries a few bits from one input. The link's data rate is simply how many bits it sends every second:

   Step 1: Rate = frames per second × bits in each frame.
   Step 2: Here each frame is treated as one 8-bit slot, so bits per frame = 8.
   Step 3: Rate = 4000 × 8 = 32,000 bps = **32 Kbps**.

   This matches the official answer to the same question in UGC-NET CS (July 2016, Paper III). If a frame had several slots (n inputs), you would multiply by n as well.

   ![Four computers feed a TDM multiplexer; each output frame holds one slot per input, carrying A, B, C, D data in turn](images/computer-networks-synchronous-tdm-slots.png)
   *Figure: Synchronous TDM – each frame has one slot for each input line. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) 64 Kbps – would need 8000 frames per second or 16 bits per frame.
   - (b) 32 Mbps – right digits but wrong unit; 32,000 bps is 32 *kilo*bps, not mega.
   - (d) 64 Mbps – wrong value and wrong unit.

   **Remember for the exam**

   - Link rate = frame rate × (number of slots per frame × bits per slot) + any framing bits.
   - Frame duration = 1 ÷ frame rate (here 1/4000 s = 250 µs).
   - In synchronous TDM, frame duration = duration of one input unit.
   - **Synchronous TDM** gives a slot to every input even if it is idle (wastes slots); **statistical TDM** gives slots only to inputs that have data.

   </blockquote>
   </details>

11. **Assume we need to download text documents at the rate of 100 pages per second. A page is an average of 24 lines with 80 characters in each line and one character requires 8 bits. What is the required bit rate of the channel?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)]*  
   a) 25600 bps  
   b) 25800 bps  
   c) 4000 bps  
   d) 10000 bps

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: 1.536 Mbps — none of the printed options is correct.** Required bit rate = 100 pages/s × 24 lines × 80 characters × 8 bits = 1,536,000 bps.

   **Why it is right**

   The *bit rate* is the number of bits that must be sent every second. Multiply out how many bits are in one second's worth of pages:

   Step 1: Characters per page = 24 lines × 80 characters = 1920 characters.
   Step 2: Bits per page = 1920 × 8 bits = 15,360 bits.
   Step 3: Bits per second = 100 pages × 15,360 bits = 1,536,000 bps = **1.536 Mbps**.

   This is a well-known example from Forouzan's *Data Communications and Networking*.

   **Why the printed options are wrong**

   - (a) 25600 bps, (b) 25800 bps, (c) 4000 bps, (d) 10000 bps – all are far smaller than the real need. They do not come from any reasonable step of this calculation; they seem to belong to a different question that was mixed in by mistake.

   **Remember for the exam**

   - Bit rate = (units per second) × (bits per unit).
   - 1 kbps = 1000 bps; 1 Mbps = $10^6$ bps (in networking, "k" and "M" are powers of 10).
   - Related Forouzan examples: a digitized voice channel (4 kHz × 2 samples × 8 bits) = **64 kbps**; HDTV (1920 × 1080 pixels × 30 frames × 24 bits) ≈ 1.5 Gbps.
   - Bit rate (bits/s) is not the same as baud rate (signal elements/s): bit rate = baud rate × bits per signal element.

   </blockquote>
   </details>

12. **What is the propagation time for a 2.5-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4 \times 10^8\text{ m/s}.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 923]*  
   (a) 50ms  
   (b) 0.020ms  
   (c) 100ms  
   (d) 0.040ms

   answer: a — 50ms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 50 ms.** Propagation time = distance ÷ propagation speed = $12{,}000{,}000\text{ m} \div 2.4\times10^8\text{ m/s} = 0.05$ s = 50 ms.

   **Why it is right**

   **Propagation time** is how long one bit takes to travel from sender to receiver. It depends only on the *distance* and the *speed of the signal* in the medium, not on the bandwidth or message size.

   Step 1: Distance = 12,000 km = $1.2 \times 10^7$ m.
   Step 2: Speed = $2.4 \times 10^8$ m/s.
   Step 3: Propagation time = $1.2 \times 10^7 \div 2.4 \times 10^8 = 0.05$ s = **50 ms**.

   The message size (2.5 KB) and bandwidth (1 Gbps) are needed only for **transmission time**, which is a different quantity:

   Transmission time = $2500 \times 8 \div 10^9 = 0.00002$ s = 0.020 ms.

   **Why the other options are wrong**

   - (b) 0.020 ms – this is the **transmission time**, not the propagation time.
   - (c) 100 ms – double the right value; this would be the round-trip (there and back) propagation time.
   - (d) 0.040 ms – double the transmission time; it matches no part of this question.

   **Remember for the exam**

   | Delay | Formula | Depends on |
   |---|---|---|
   | Propagation time | distance ÷ propagation speed | Distance, medium |
   | Transmission time | message size ÷ bandwidth | Size, bandwidth |
   | Queuing time | varies | Network load |
   | Latency (total) | propagation + transmission + queuing + processing | All of these |

   - For a short message on a fast, long link (this one), **propagation dominates**.
   - For a big file on a slow link, **transmission dominates**.

   </blockquote>
   </details>

13. **What is the maximum data rate of a channel with a bandwidth of 200 KHz if we use four levels of digital signaling?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 928]*  
   (a) 400 Kbps  
   (b) 800 Kbps  
   (c) 1000 Kbps  
   (d) 1200 Kbps

   answer: b — 800 Kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 800 Kbps.** Nyquist's formula gives $C = 2B\log_2 L = 2 \times 200{,}000 \times \log_2 4 = 800{,}000$ bps = 800 kbps.

   **Why it is right**

   When the question gives the **number of signal levels** and no noise, use the **Nyquist bit rate** formula for a noiseless channel:

   $$\text{Bit rate} = 2 \times B \times \log_2 L$$

   where B is bandwidth in hertz and L is the number of signal levels.

   Step 1: B = 200 kHz = 200,000 Hz; L = 4.
   Step 2: $\log_2 4 = 2$ (each level carries 2 bits).
   Step 3: Bit rate = 2 × 200,000 × 2 = 800,000 bps = **800 kbps**.

   **Why the other options are wrong**

   - (a) 400 Kbps – uses $2B$ only (that is the rate for 2 levels, 1 bit each).
   - (c) 1000 Kbps – no correct step gives this value.
   - (d) 1200 Kbps – would need $\log_2 L = 3$, i.e. 8 levels.

   **Remember for the exam**

   | Formula | Use it when | Equation |
   |---|---|---|
   | Nyquist bit rate | Noiseless channel, L signal levels | $C = 2B\log_2 L$ |
   | Shannon capacity | Noisy channel, given SNR | $C = B\log_2(1+SNR)$ |
   | dB to ratio | SNR given in dB | $SNR = 10^{SNR_{dB}/10}$ |

   - Use the **plain ratio** for SNR in Shannon's formula, never the dB value.
   - Shannon gives the upper limit; Nyquist then tells how many levels are needed to reach it.
   - Handy logs: $\log_2 2=1$, $\log_2 4=2$, $\log_2 8=3$, $\log_2 16=4$, $\log_2 32=5$, $\log_2 64=6$.

   </blockquote>
   </details>

14. **Suppose we want to download text documents at the rate of 100 pages per second. Assume that a page consists of an average of 24 lines with 80 characters in each line. What is the required bit rate of the channel?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. 182 kbps  
   b. 512 kbps  
   c. 1.248 Mbps  
   d. 1.536 Mbps

   answer: d — 1.536 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1.536 Mbps.** Bit rate = 100 pages × 24 lines × 80 characters × 8 bits = 1,536,000 bps = 1.536 Mbps.

   **Why it is right**

   The *bit rate* is how many bits the channel must carry each second. Each character is stored as **8 bits** (one byte), which the question assumes even though it does not say so.

   Step 1: Characters per page = 24 × 80 = 1920.
   Step 2: Bits per page = 1920 × 8 = 15,360 bits.
   Step 3: Bits per second = 100 × 15,360 = 1,536,000 bps = **1.536 Mbps**.

   This is a standard example from Forouzan's *Data Communications and Networking*.

   **Why the other options are wrong**

   - (a) 182 kbps – far too small; no correct step gives this.
   - (b) 512 kbps – also too small; it would mean only about 2.7 bits per character.
   - (c) 1.248 Mbps – would need 6.5 bits per character; it does not fit an 8-bit character.

   **Remember for the exam**

   - Bit rate = items per second × bits per item.
   - If each character were 7-bit ASCII, the answer would be 100 × 24 × 80 × 7 = 1.344 Mbps — read the "bits per character" carefully.
   - Digitized voice: 8000 samples/s × 8 bits = **64 kbps**.
   - Bit rate = baud rate × bits per signal element.

   </blockquote>
   </details>

15. **Consider a 50 Mbps satellite channel with a 500 milliseconds round top propagation delay. If the sender wants to transmit 1000 bit frames, how much time will it take for the receiver to receive the frame?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 79 (ET: N/A)]*  
   a. 250 milliseconds  
   b. 20 milliseconds  
   c. 520 milliseconds  
   d. 270 milliseconds

   answer: a — 250 milliseconds  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 250 milliseconds.** The frame needs 0.02 ms to be put on the link plus 250 ms of one-way propagation, which is about 250 ms in total.

   **Why it is right**

   The time for a receiver to get a whole frame = **transmission time** + **one-way propagation time**.

   - *Transmission time* = frame size ÷ bandwidth = time to push all bits onto the link.
   - *Propagation time* = time for a bit to travel to the other end. A *round-trip* delay is there and back, so one way is half of it.

   Step 1: Transmission time = 1000 bits ÷ (50 × $10^6$ bps) = 0.00002 s = 0.02 ms.
   Step 2: One-way propagation = 500 ms ÷ 2 = 250 ms.
   Step 3: Total = 0.02 + 250 = 250.02 ms ≈ **250 ms**.

   Note on the source: this is Tanenbaum's classic satellite example, where the channel is **50 kbps**. With 50 kbps, transmission time = 1000 ÷ 50,000 = 20 ms, and the frame fully arrives at 20 + 250 = **270 ms** (option d). The options (20 ms, 270 ms, 520 ms) come from that version. As printed (50 **Mbps**), the answer is (a).

   **Why the other options are wrong**

   - (b) 20 milliseconds – this is the transmission time in the 50 kbps version, not the arrival time.
   - (c) 520 milliseconds – this is when the *acknowledgement* gets back to the sender in the 50 kbps version (20 + 500).
   - (d) 270 milliseconds – correct only if the channel were 50 kbps; at 50 Mbps transmission takes just 0.02 ms.

   **Remember for the exam**

   - Geostationary satellite one-way delay ≈ 250–270 ms; round trip ≈ 500–540 ms.
   - Stop-and-wait link utilization = $T_t \div (T_t + 2T_p)$. With 50 kbps: 20 ÷ 520 ≈ 4%, which is why sliding-window protocols are needed.
   - Bandwidth–delay product = bandwidth × round-trip time = number of bits the sender should keep "in flight".

   </blockquote>
   </details>

16. **Minimum SNR PC a pulg?** *[BREB Assistant General Manager (O&M/E&C) 2021 CMPCT 135 (ET: N/A)]*  
   a) Higher Channel Bandwidth  
   b) Lower Signal Power  
   c) Higher Signal Power  
   d) None

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: cannot be decided — the question text is garbled.** "Minimum SNR PC a pulg?" is not a readable question, so no option can be marked with certainty.

   **What the question is most likely about.** The options talk about channel bandwidth and signal power, which points to the *Shannon–Hartley theorem*. *SNR* (signal-to-noise ratio) is the signal power divided by the noise power. The theorem gives the highest error-free data rate, called the *channel capacity*:

   $C = B \log_2(1 + \text{SNR})$

   where $C$ is in bits per second and $B$ is the bandwidth in hertz. For a fixed data rate $C$, bandwidth and SNR can be traded: a **wider bandwidth lets the system work with a lower (minimum) SNR**, and a narrow bandwidth needs a higher SNR. So if the intended question was "what allows the minimum SNR to be lower for the same capacity?", option (a) Higher Channel Bandwidth would fit. If it asked "what raises SNR?", option (c) Higher Signal Power would fit. Because the wording is lost, both readings are possible.

   **Remember for the exam:**
   - SNR in decibels: $\text{SNR}_{dB} = 10 \log_{10}(P_{signal}/P_{noise})$; 30 dB = a power ratio of 1000.
   - Shannon capacity: $C = B \log_2(1 + S/N)$ (noisy channel).
   - Nyquist rate: $C = 2B \log_2 M$ (noiseless channel, $M$ signal levels).
   - Raising signal power raises SNR; raising noise or bandwidth (for fixed noise density) lowers it.
   - In PCM, each extra bit per sample improves the quantisation SNR by about 6 dB.

   </blockquote>
   </details>

17. **A number of signal can be carried simultaneously if each signal is modulated that a different carried frequency called:** *[Combined 2 Banks Senior Officer (IT) 2020 CMPCT 172 (ET: N/A)]*  
   a) TDM  
   b) FDM  
   c) Frequency modulation  
   d) Pulse modulation

   answer: b — FDM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) FDM.** In Frequency Division Multiplexing, each signal is modulated onto its own carrier frequency, so many signals travel on one link at the same time.

   **Multiplexing** means sharing one link among many signals. FDM does this in the *frequency* domain. The link has a wide bandwidth (range of frequencies). FDM cuts this range into smaller bands. Each sender's signal is shifted (modulated) to a different carrier frequency, so it sits in its own band. All the signals are sent together, at the same moment. Small unused gaps called *guard bands* keep neighbouring bands apart. At the far end, a demultiplexer uses filters to pull each band out again. Radio and TV broadcasting work this way.

   ![FDM multiplexer and demultiplexer: several channels are combined onto one link and separated again at the other end](images/computer-networks-fdm-mux-demux-channels.png)
   *Figure: FDM shares one link among many channels. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a) TDM** - signals take turns in time slots; they do not get separate carrier frequencies.
   - **c) Frequency modulation** - FM changes the frequency of one carrier to carry one message. It is not a way of sharing a link.
   - **d) Pulse modulation** - this changes a pulse train (amplitude, width or position) to carry a sampled signal; it is not multiplexing.

   **Remember for the exam:**

   | Technique | What is shared | Typical use |
   |---|---|---|
   | FDM | Frequency bands (analog) | Radio, cable TV |
   | WDM | Light wavelengths (FDM for light) | Optical fibre |
   | TDM | Time slots (digital) | Telephone trunks (T1/E1) |
   | CDM/CDMA | Codes | 3G mobile |

   - FDM and WDM are analog techniques; TDM is a digital technique.
   - Guard bands are used in FDM; guard times are used in TDM.

   </blockquote>
   </details>

18. **The human voice normally contains frequencies from 0 to 4000Hz. If bits per sample?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 8000 samples/second  
   b) 8000kbps  
   c) 64kbps  
   d) 64 samples/second

   answer: c — 64kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) 64 kbps.** Voice up to 4000 Hz must be sampled 8000 times per second, and with 8 bits per sample the bit rate is 8000 × 8 = 64,000 bps.

   The printed question is cut short. The full textbook problem asks: *the human voice has frequencies from 0 to 4000 Hz; what is the bit rate if we use 8 bits per sample?*

   **Step 1:** The **Nyquist theorem** says the sampling rate must be at least twice the highest frequency. Highest frequency = 4000 Hz, so sampling rate = 2 × 4000 = 8000 samples per second.

   **Step 2:** Each sample is turned into an 8-bit code. Bit rate = samples per second × bits per sample = 8000 × 8 = 64,000 bps = **64 kbps**.

   This 64 kbps is the rate of one digital telephone channel (called **DS0**).

   **Why the other options are wrong:**
   - **a) 8000 samples/second** - this is only the sampling rate (Step 1), not the bit rate.
   - **b) 8000 kbps** - mixes up samples per second with kilobits per second; far too large.
   - **d) 64 samples/second** - wrong unit and wrong value.

   **Remember for the exam:**
   - Nyquist rate = 2 × highest frequency ($f_s = 2f_{max}$).
   - Bit rate of PCM = sampling rate × number of bits per sample ($n_b$).
   - A voice channel: 4 kHz → 8000 samples/s → 64 kbps (DS0).
   - T1 line = 24 × 64 kbps + framing = 1.544 Mbps; E1 = 32 × 64 kbps = 2.048 Mbps.

   </blockquote>
   </details>

19. **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 5 kHz between the channels to prevent interference?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 500 kHz  
   b) 520 kHz  
   c) 540 kHz  
   d) 525 kHz

   answer: b — 520 kHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 520 kHz.** Five 100-kHz channels need 500 kHz, and the 4 guard bands between them add 4 × 5 = 20 kHz, so the link needs at least 520 kHz.

   In **FDM** (Frequency Division Multiplexing), each channel gets its own frequency band on the link. A **guard band** is a small empty strip of frequency placed between two neighbouring bands, so that the signals do not overlap and interfere.

   **Step 1:** Bandwidth used by the channels = 5 × 100 kHz = 500 kHz.

   **Step 2:** Guard bands go only *between* channels. With 5 channels there are 5 − 1 = 4 gaps. Guard bandwidth = 4 × 5 kHz = 20 kHz.

   **Step 3:** Minimum link bandwidth = 500 + 20 = **520 kHz**.

   **Why the other options are wrong:**
   - **a) 500 kHz** - forgets the guard bands.
   - **c) 540 kHz** - a wrong count of the gaps (it adds 8 gaps of 5 kHz).
   - **d) 525 kHz** - counts 5 guard bands instead of 4; there is no guard band after the last channel.

   **Remember for the exam:**
   - FDM link bandwidth = n × channel bandwidth + (n − 1) × guard band.
   - TDM uses guard *time* instead of guard band.
   - FDM is used for analog signals (radio, TV); WDM is FDM for light in optical fibre.

   </blockquote>
   </details>

20. **Assume we need to download text documents at the rate of 100 pages per sec. Each page contains an average of 24 lines with 80 characters in each line. If we assume that one character requires 8 bit, what is the required bit rate of the channel?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 1.92 Mbps  
   b) 1.636Mbps  
   c) 1.82 Mbps  
   d) 1.56Mbps

   answer: d — 1.56Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) 1.56 Mbps (exactly 1.536 Mbps).** 100 pages × 24 lines × 80 characters × 8 bits = 1,536,000 bits per second.

   **Bit rate** is the number of bits sent in one second. To find it, count how many bits are produced every second.

   **Step 1:** Characters in one page = 24 lines × 80 characters = 1,920 characters.

   **Step 2:** Bits in one page = 1,920 × 8 = 15,360 bits.

   **Step 3:** Pages per second = 100, so bit rate = 100 × 15,360 = 1,536,000 bps = **1.536 Mbps**.

   The true answer is 1.536 Mbps. None of the options prints this exact value; option d (1.56) is the nearest and is the intended answer (a typing slip for 1.536). In the textbook this example comes from, the answer is 1.536 Mbps.

   **Why the other options are wrong:**
   - **a) 1.92 Mbps** - would need 10 bits per character (or a different page size).
   - **b) 1.636 Mbps** and **c) 1.82 Mbps** - do not match any correct multiplication of the given numbers.

   **Remember for the exam:**
   - Bit rate = (units per second) × (bits per unit).
   - 1 Mbps = $10^6$ bps in data communication (not $2^{20}$).
   - Similar textbook example: digitised voice = 8000 samples/s × 8 bits = 64 kbps.
   - Baud rate (signal elements per second) = bit rate ÷ bits per signal element.

   </blockquote>
   </details>

21. **Consider an extremely noisy channel in which the value of the signal-to-noise ratio is almost zero. For this channel, is the bandwidth is B then what is the channel capacity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 993]*  
   a) 0.137B  
   b) 0  
   c) 0.137  
   d) Infinity

   answer: b — 0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 0.** By Shannon's formula, $C = B\log_2(1 + SNR)$. When SNR is almost zero, $C = B\log_2(1) = B \times 0 = 0$.

   **Channel capacity** is the highest bit rate a channel can carry without errors. For a noisy channel, it is given by the **Shannon capacity** formula:

   $C = B \log_2(1 + SNR)$

   Here B is the bandwidth in hertz and **SNR** (signal-to-noise ratio) is signal power divided by noise power. If the noise is so strong that SNR ≈ 0, then 1 + SNR ≈ 1, and $\log_2 1 = 0$. So the capacity is zero. No matter how wide the bandwidth is, we cannot send data reliably when the signal is buried in noise.

   **Why the other options are wrong:**
   - **a) 0.137B** and **c) 0.137** - look like a misuse of a logarithm; there is no such factor in the formula.
   - **d) Infinity** - capacity becomes very large only when SNR is very large, never when it is zero.

   **Remember for the exam:**

   | Formula | Used for | Expression |
   |---|---|---|
   | Nyquist bit rate | Noiseless channel | $2B\log_2 L$ (L = number of signal levels) |
   | Shannon capacity | Noisy channel | $B\log_2(1 + SNR)$ |

   - SNR in decibels: $SNR_{dB} = 10\log_{10} SNR$.
   - For a high SNR, $C \approx B \times SNR_{dB} / 3$.
   - Shannon gives the upper limit; Nyquist then tells how many signal levels are needed.

   </blockquote>
   </details>

22. **A complex bandpass signal has a bandwidth of 300kHz. What is the minimum sampling rate for this signal?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) 600,000 samples per second  
   b) 600,00 samples per second  
   c) 600kHz  
   d) None of the above

   answer: d — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) None of the above.** We cannot find the minimum sampling rate of a **bandpass** signal from its bandwidth alone, because we do not know where the band starts and ends, so we do not know its highest frequency.

   The **Nyquist theorem** says the sampling rate must be at least **twice the highest frequency** in the signal ($f_s \ge 2f_{max}$). It is about the highest frequency, not the bandwidth.

   - A **low-pass** signal has frequencies from 0 up to some $f_{max}$. Here bandwidth = $f_{max}$, so knowing the bandwidth is enough. A 300 kHz low-pass signal needs 2 × 300 kHz = 600,000 samples per second.
   - A **bandpass** signal has frequencies from some lower edge $f_L$ to an upper edge $f_H$, where $f_L$ is not zero. A 300 kHz bandwidth could be 0.1–0.4 MHz or 10.0–10.3 MHz. The highest frequency is different in each case, so the needed sampling rate is different too.

   So with only "bandwidth = 300 kHz" given, no single minimum rate can be stated. Special *bandpass sampling* (undersampling) can sometimes go as low as 2 × bandwidth, but only when the band sits in a lucky position (its upper edge is a whole-number multiple of the bandwidth). The band edges are not given, so even that cannot be promised. This is exactly how the standard textbook (Forouzan, *Data Communications and Networking*) solves this example.

   **Why the other options are wrong:**
   - **a) 600,000 samples per second** - this is the answer for a *low-pass* signal of 300 kHz, not a bandpass one. It assumes the band starts at 0 Hz.
   - **b) 600,00 samples per second** - a misprinted number, and the same wrong idea as (a).
   - **c) 600 kHz** - also the low-pass answer, written in the wrong unit for a sampling rate.

   **Remember for the exam:**
   - Nyquist rate = 2 × highest frequency.
   - Low-pass signal: bandwidth = highest frequency, so $f_s = 2B$.
   - Bandpass signal: the rate depends on where the band lies; you need $f_H$ (and $f_L$).
   - Sampling below the Nyquist rate causes **aliasing** (high frequencies look like low ones).

   </blockquote>
   </details>

23. **Which multiplexing technique transmits digital signals?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) WDM  
   (b) FDM  
   (c) TDM  
   (d) All of the above

   answer: c — TDM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) TDM.** Time Division Multiplexing is a digital technique: it shares one link by giving each digital source its own repeating time slot.

   **Multiplexing** lets many signals share one link. In **TDM**, the link's full bandwidth is given to one source at a time, for a very short time slot, and the sources take turns in a fixed cycle. Bits (or bytes) from each source are interleaved into frames. Because it works with bits and slots, TDM is designed for **digital** data. Analog sources can still use it, but only after they are first converted to digital (for example, by PCM).

   **Why the other options are wrong:**
   - **a) WDM** - Wavelength Division Multiplexing combines light signals of different colours (wavelengths) in an optical fibre. It is an analog technique, like FDM for light.
   - **b) FDM** - Frequency Division Multiplexing gives each signal its own frequency band. It is an analog technique.
   - **d) All of the above** - wrong, because FDM and WDM are analog techniques.

   **Remember for the exam:**

   | Technique | Signal type | Shares the link by |
   |---|---|---|
   | FDM | Analog | Frequency bands |
   | WDM | Analog (light) | Wavelengths |
   | TDM | Digital | Time slots |

   - Synchronous TDM gives every source a fixed slot, even if it has nothing to send (slots can be wasted).
   - Statistical (asynchronous) TDM gives slots only to sources that have data, so it carries an address in each slot.
   - T1 (1.544 Mbps) and E1 (2.048 Mbps) telephone lines use TDM.

   </blockquote>
   </details>

24. **The bandwidth of a channel is 1MHz. The SNR for this channel is 63. What is the bit rate?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) 4 Mbps  
   (b) 6 Mbps  
   (c) 8 Mbps  
   (d) 10 Mbps

   answer: b — 6 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 6 Mbps.** Using Shannon's formula, $C = B\log_2(1 + SNR) = 10^6 \times \log_2(64) = 10^6 \times 6 = 6$ Mbps.

   **Channel capacity** is the highest bit rate a noisy channel can carry. The **Shannon capacity** formula gives it:

   $C = B \log_2(1 + SNR)$

   where B is the bandwidth in Hz and SNR is the signal-to-noise ratio (as a plain number, not in dB).

   **Step 1:** B = 1 MHz = $10^6$ Hz, SNR = 63.

   **Step 2:** 1 + SNR = 64, and $\log_2 64 = 6$ (because $2^6 = 64$).

   **Step 3:** C = $10^6 \times 6$ = **6 Mbps**.

   This is the upper limit. In the textbook version of this example, the designer then chooses a lower rate (4 Mbps) for safety and uses Nyquist to find the number of levels. But the bit rate that the formula gives is 6 Mbps.

   **Why the other options are wrong:**
   - **a) 4 Mbps** - a practical rate chosen below the limit, not the result of the formula.
   - **c) 8 Mbps** and **d) 10 Mbps** - above the Shannon limit, so they cannot be achieved on this channel.

   **Remember for the exam:**
   - Shannon (noisy channel): $C = B\log_2(1 + SNR)$ - gives the upper limit.
   - Nyquist (noiseless channel): bit rate = $2B\log_2 L$ - gives the number of levels L.
   - Example: for 4 Mbps on a 1 MHz channel, $4 = 2 \times 1 \times \log_2 L$, so L = 4 levels.
   - If SNR is given in dB, convert first: $SNR = 10^{SNR_{dB}/10}$.

   </blockquote>
   </details>

25. **Maximum speed of voice band is ---** *[BREB Assistant General Manager (IT) 2016 CMPCT 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 NPU PreliAna 1038]*  
   A) 6900 bps  
   B) 6900 kbps  
   C) 9600 bps  
   D) 9600 kbps

   answer: C — 9600 bps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) 9600 bps.** A voice-band (telephone-grade) channel is commonly said to carry data at speeds up to 9600 bps.

   A **voice-band** channel is an ordinary telephone line. It passes only about 300–3400 Hz, which is enough for human speech. Data can be sent over it only by a **modem**, which turns bits into audio tones. Textbooks classify data channels by speed into three bands:

   - **Narrow band** - very slow channels, about 45–300 bps (telegraph lines).
   - **Voice band** - telephone lines, up to about 9600 bps.
   - **Broad band** - wide channels such as coaxial cable, fibre and microwave, from tens of kbps to many Mbps.

   Modem standards such as V.29 and V.32 run at 9600 bps on voice lines. (Later modems such as V.34 and V.90 reached 33.6 and 56 kbps with advanced coding, but the classic textbook value for this MCQ is 9600 bps.)

   **Why the other options are wrong:**
   - **A) 6900 bps** - a scrambled form of 9600; not a standard rate.
   - **B) 6900 kbps** and **D) 9600 kbps** - kilobits per second; millions of bits are far beyond what a 4 kHz phone line can carry.

   **Remember for the exam:**

   | Band | Typical speed | Example |
   |---|---|---|
   | Narrow band | 45-300 bps | Telegraph |
   | Voice band | Up to 9600 bps | Telephone line + modem |
   | Broad band | 1 Mbps and above | Coaxial cable, fibre, microwave |

   - A voice channel is usually taken as 4 kHz wide; digitised voice = 64 kbps.

   </blockquote>
   </details>

26. **Router processes packets at 1 Gbps; if 10 packets (1200 bytes each) arrive at once, queuing delay for the 10th packet (in µs) is:** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 482], [49th Special BCS (Computer Science) NPU PreliAna 827]*  
   (a) 96  
   (b) 86.4  
   (c) 115.2  
   (d) 120

   answer: b — 86.4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 86.4 µs.** Each packet takes 9.6 µs to send, and the 10th packet must wait while the 9 packets ahead of it are sent: 9 × 9.6 = 86.4 µs.

   **Queuing delay** is the time a packet waits in the router's buffer before its own transmission starts. If packets arrive together, they leave one after another, so each one waits for all the packets in front of it.

   **Step 1:** Size of one packet = 1200 bytes × 8 = 9,600 bits.

   **Step 2:** Transmission time of one packet = bits ÷ rate = 9,600 ÷ $10^9$ s = 9.6 × $10^{-6}$ s = **9.6 µs**.

   **Step 3:** The 10th packet is last in the queue. It waits for packets 1 to 9: 9 × 9.6 µs = **86.4 µs**.

   **Why the other options are wrong:**
   - **a) 96** - this is 10 × 9.6 µs. It includes the 10th packet's own transmission time, which is *transmission* delay, not *queuing* delay.
   - **c) 115.2** and **d) 120** - do not match the numbers (they would need 12 or more packets ahead).

   **Remember for the exam:**

   | Delay | Formula / meaning |
   |---|---|
   | Transmission delay | Packet length L ÷ link rate R |
   | Propagation delay | Distance d ÷ signal speed s |
   | Queuing delay | Waiting time in the buffer |
   | Processing delay | Time to check the header and decide the route |

   - Total nodal delay = processing + queuing + transmission + propagation.
   - For N packets arriving together, the n-th packet waits (n − 1) × L/R.

   </blockquote>
   </details>

27. **____ combines multiple signals over a single medium by assigning different time slots.** *[49th Special BCS (Computer Science) NPU PreliAna 838]*  
   (a) FDM  
   (b) TDM  
   (c) WDM  
   (d) SDM

   answer: b — TDM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) TDM.** Time Division Multiplexing combines several signals on one link by giving each signal its own time slot in turn.

   **Multiplexing** means sending many signals over a single medium. In **TDM**, each sender gets the whole link, but only for a short time slot. The multiplexer goes round all inputs in a fixed order, takes a small piece of data from each, and puts the pieces into a **frame**. This repeats very fast, so every sender seems to have its own line. TDM suits digital data, such as digital telephone trunks (T1/E1).

   ![Synchronous TDM: four computers feed a multiplexer, and each output frame has one fixed slot per computer](images/computer-networks-synchronous-tdm-slots.png)
   *Figure: Synchronous TDM gives each source a fixed slot in every frame. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a) FDM** - gives each signal a different *frequency band*, and all signals are sent at the same time. Example: radio.
   - **c) WDM** - gives each signal a different *wavelength* (colour) of light in an optical fibre.
   - **d) SDM** - Space Division Multiplexing uses separate physical paths, such as different wires or fibres in a cable.

   **Remember for the exam:**

   | Technique | Each signal gets | Example |
   |---|---|---|
   | FDM | A frequency band | Radio, TV |
   | TDM | A time slot | Digital telephone lines |
   | WDM | A wavelength of light | Optical fibre |
   | SDM | A separate physical path | Multi-core cable |

   - Synchronous TDM: fixed slots, may waste empty slots.
   - Statistical TDM: slots only for senders with data; each slot carries an address.

   </blockquote>
   </details>

28. **Determine the maximum length of the cable (in km) for transmitting data at a rate of 500 Mbps in an Ethernet LAN with frames of size 10,000 bits. Assume the signal speed in the cable to be 2,00,000 km/s.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) 1  
   B) 2  
   C) 2.5  
   D) 5

   answer: B — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (B) 2.** In Ethernet (CSMA/CD) a frame must still be sending when a collision signal comes back, so transmission time ≥ 2 × propagation time. This gives a maximum cable length of 2 km.

   **The rule behind it (CSMA/CD)**

   Classic Ethernet uses **CSMA/CD** (Carrier Sense Multiple Access with Collision Detection). A station can detect a collision only **while it is still transmitting**. In the worst case, the collision happens at the far end of the cable, and the "collision news" needs one more trip back. So the frame must last at least one full **round trip**:

   $$T_{transmission} \ge 2 \times T_{propagation}$$

   **Step-by-step calculation**

   - Frame size L = 10,000 bits, data rate B = 500 Mbps = $500 \times 10^6$ bps.
   - Transmission time = L ÷ B = $10{,}000 \div (500 \times 10^6) = 20 \times 10^{-6}$ s = **20 µs**.
   - So the one-way propagation time can be at most 20 ÷ 2 = **10 µs**.
   - Signal speed v = 2,00,000 km/s = $2 \times 10^5$ km/s (the source writes 2,00,000 in the Indian/Bangladeshi digit grouping; it means 200,000).
   - Maximum length = v × propagation time = $2 \times 10^5 \times 10 \times 10^{-6}$ = **2 km**.

   Short formula: $d_{max} = \dfrac{L \times v}{2B} = \dfrac{10{,}000 \times 200{,}000}{2 \times 500 \times 10^6} = 2$ km.

   **Why the other options are wrong**

   - **(A) 1 km** – a 1 km cable would work, but it is not the **maximum**. The round trip is only 10 µs, so the cable could be longer.
   - **(C) 2.5 km** – round trip = 2 × 2.5 ÷ 200,000 s = 25 µs, which is more than the 20 µs frame time. A collision could be missed.
   - **(D) 5 km** – this comes from forgetting the factor 2 (using $T_t = T_p$). Round trip would be 50 µs, far too long.

   **Remember for the exam**

   - CSMA/CD condition: $T_t \ge 2T_p$, which means **minimum frame size** $L_{min} = 2 \times T_p \times B$.
   - Keep the frame size fixed and **raise the data rate**, and the maximum cable length **falls** (that is why Fast Ethernet allows a much shorter collision domain than 10 Mbps Ethernet).
   - Classic 10 Mbps Ethernet: minimum frame 64 bytes = 512 bits = 51.2 µs.
   - Transmission time depends on size and bandwidth; propagation time depends on distance and signal speed.
   - This is a well-known GATE CS 2013 question.

   </blockquote>
   </details>

## Physical Layer & Transmission Media (26)

1. **Which small-form-factor fiber connector is commonly used in SFP/SFP+ transceivers?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ST  
   B) SC  
   C) LC  
   D) BNC

   answer: C — LC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) LC.** The LC connector is the standard small-form-factor fibre connector on SFP and SFP+ transceivers.

   **Why it is right:** An **SFP** (Small Form-factor Pluggable) is a small module that plugs into a switch or router port and turns electrical signals into light for a fibre link. **SFP+** is the faster 10 Gbps version. Because SFP modules are small, they need a small connector. The **LC** (Lucent Connector) has a 1.25 mm ferrule (the ceramic tip that holds the fibre), half the size of SC or ST. It uses a push-and-latch clip like an RJ-45 plug, and usually comes as a duplex pair (one fibre to send, one to receive). That is why almost all SFP/SFP+ optics use duplex LC.

   **Why the other options are wrong:**
   - **A) ST** (Straight Tip) is an older, round, bayonet (push-and-twist) fibre connector with a 2.5 mm ferrule; too big for SFP.
   - **B) SC** (Subscriber/Standard Connector) is a square push-pull connector with a 2.5 mm ferrule. It was used with older **GBIC** modules, not SFP.
   - **D) BNC** is a connector for **coaxial copper** cable (CCTV, old 10BASE2 Ethernet), not fibre at all.

   **Remember for the exam:**

   | Connector | Cable type | Common use |
   |---|---|---|
   | LC | fibre (small form factor) | SFP / SFP+ optics |
   | SC | fibre | GBIC, FTTH/GPON |
   | ST | fibre | older LAN, legacy patch panels |
   | MPO/MTP | fibre (many fibres) | 40G/100G data centres |
   | RJ-45 (8P8C) | twisted pair | Ethernet |
   | BNC | coaxial | CCTV, 10BASE2 |

   </blockquote>
   </details>

2. **Which connector is commonly used for a wired Ethernet network connection?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) VGA  
   B) HDMI  
   C) RJ-45  
   D) PS/2

   answer: C — RJ-45  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) RJ-45.** Wired Ethernet uses twisted-pair cable that ends in an RJ-45 plug.

   **Why it is right:** Ethernet cables (Cat5e, Cat6 and so on) contain **four twisted pairs** of copper wire, eight wires in total. The plug at each end has eight pins, so its technical name is **8P8C** (8 positions, 8 contacts), but almost everyone calls it **RJ-45** (Registered Jack 45). It plugs into the network port of a computer, switch or router. The wire order inside the plug follows the **T568A** or **T568B** colour standard.

   **Why the other options are wrong:**
   - **A) VGA** (Video Graphics Array) is a 15-pin connector for analog video to a monitor.
   - **B) HDMI** (High-Definition Multimedia Interface) carries digital video and audio to a TV or monitor.
   - **D) PS/2** is an old round 6-pin connector for keyboards and mice.

   **Remember for the exam:**

   | Connector | Pins / wires | Used for |
   |---|---|---|
   | RJ-11 | 6 positions, usually 2–4 wires | telephone line, DSL modem |
   | RJ-45 (8P8C) | 8 | Ethernet LAN |
   | BNC | coaxial | CCTV, old 10BASE2 Ethernet |
   | LC / SC / ST | fibre | optical networks |

   - **Straight-through cable** (same standard at both ends): PC to switch.
   - **Crossover cable** (T568A at one end, T568B at the other): PC to PC, switch to switch.
   - Maximum length of a twisted-pair Ethernet segment: **100 m**.

   </blockquote>
   </details>

3. **In an optical fiber communication link, if the input power to a 20 km, optical fiber is 10 mW and the fiber attenuation coefficient is 0.5 dB/km, what is the output optical power at the end of the link?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) 0.1mW  
   (b) 1.0 mW  
   (c) 2.5 mW  
   (d) 5.0 mW

   answer: b — 1.0 mW  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1.0 mW.** The fibre loses 0.5 × 20 = 10 dB, and a 10 dB loss divides the power by 10, so 10 mW becomes 1 mW.

   **Why it is right:** **Attenuation** is the loss of signal strength as light travels along a fibre. It is measured in **decibels (dB)**, a log scale where every 10 dB of loss means the power falls by a factor of 10, and every 3 dB means it roughly halves.

   Step 1: Total loss = attenuation coefficient × length

   $$\text{Loss} = 0.5\ \text{dB/km} \times 20\ \text{km} = 10\ \text{dB}$$

   Step 2: Use the loss formula

   $$\text{Loss (dB)} = 10\log_{10}\left(\frac{P_{in}}{P_{out}}\right)$$

   $$10 = 10\log_{10}\left(\frac{10}{P_{out}}\right) \Rightarrow \frac{10}{P_{out}} = 10^{1} = 10$$

   Step 3: Solve

   $$P_{out} = \frac{10\ \text{mW}}{10} = 1\ \text{mW}$$

   **Why the other options are wrong:**
   - **(a) 0.1 mW** would need a 20 dB loss (0.5 dB/km over 40 km).
   - **(c) 2.5 mW** is a 6 dB loss (power quartered).
   - **(d) 5.0 mW** is only a 3 dB loss (power halved).

   **Remember for the exam:**

   | Loss | Power left |
   |---|---|
   | 3 dB | 1/2 (50%) |
   | 6 dB | 1/4 (25%) |
   | 10 dB | 1/10 (10%) |
   | 20 dB | 1/100 (1%) |

   - Power in dBm: $P(\text{dBm}) = 10\log_{10}(P/1\ \text{mW})$. So 10 mW = +10 dBm and 1 mW = 0 dBm; output dBm = input dBm − loss dB.
   - Typical fibre loss: about 0.2–0.35 dB/km for single-mode at 1310/1550 nm; about 2–3.5 dB/km for multimode at 850 nm.

   </blockquote>
   </details>

4. **Which technique reduces external electromagnetic interference in a cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) Compression  
   (b) Shielding  
   (c) Routing  
   (d) Multiplexing

   answer: b — Shielding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Shielding.** Shielding wraps the wires in a metal foil or braid that blocks outside electromagnetic noise from reaching the signal.

   **Why it is right:** **Electromagnetic interference (EMI)** is unwanted electrical noise from nearby motors, power lines, fluorescent lights, radios and other cables. It can corrupt the data inside a cable. A **shield** is a conductive layer (aluminium foil or copper braid) placed around the wires. It catches the outside noise and carries it safely to ground, so the inner signal stays clean. It also stops the cable's own signal from leaking out. **STP** (Shielded Twisted Pair) and **coaxial cable** both use shields.

   ![Shielded twisted pair cable showing two twisted copper wires inside an outer metal shield and jacket](images/computer-networks-shielded-twisted-pair.png)
   *Figure: Shielded twisted pair – the twisted wires sit inside a protective shield. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Compression** reduces the size of data (fewer bits); it does nothing against electrical noise.
   - **(c) Routing** chooses the path for packets across networks (a Layer 3 job), not a cable property.
   - **(d) Multiplexing** sends several signals over one link at once (FDM, TDM, WDM); it does not block interference.

   **Remember for the exam:**
   - Ways to fight EMI in copper cables: **shielding**, **twisting the pairs**, and **grounding**.
   - **UTP** (Unshielded Twisted Pair): cheaper, common in offices. **STP**: extra shield, better against EMI, costlier and stiffer.
   - **Coaxial cable**: centre conductor + insulation + metal shield + outer jacket.
   - **Optical fibre** carries light, so it is fully **immune to EMI**.

   </blockquote>
   </details>

5. **What is the minimum segment length for a 1000BASE-T Ethernet connection using standard Category 6 (Cat6) twisted-pair copper cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 784]*  
   (a) 50 meters  
   (b) 100 meters  
   (c) 185 meters  
   (d) 500 meters

   answer: b — 100 meters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 100 meters.** One 1000BASE-T (Gigabit Ethernet) cable run over Cat6 twisted pair may be up to 100 m long. Note: the question says "minimum", but 100 m is really the **maximum** allowed segment length; there is no 100 m minimum.

   **Why it is right:** **1000BASE-T** means 1000 Mbps, baseband signalling, over **T**wisted pair. It uses all four pairs of a Cat5e or Cat6 cable. Copper signals weaken (attenuate) and pick up noise as the cable gets longer, so the Ethernet standard limits one segment to **100 m** (328 ft). In practice this is usually 90 m of fixed cable plus up to 10 m of patch cords. To go farther you need a switch in between, or optical fibre.

   **Why the other options are wrong:**
   - **(a) 50 meters** – not the 1000BASE-T limit. (Cat6 carries 10 Gbps, 10GBASE-T, only up to about 55 m.)
   - **(c) 185 meters** – the limit of **10BASE2** (thin coaxial Ethernet).
   - **(d) 500 meters** – the limit of **10BASE5** (thick coaxial Ethernet).

   **Remember for the exam:**

   | Standard | Medium | Max segment |
   |---|---|---|
   | 10BASE5 | thick coax | 500 m |
   | 10BASE2 | thin coax | 185 m |
   | 10BASE-T / 100BASE-TX / 1000BASE-T | twisted pair (Cat3/Cat5/Cat5e/Cat6) | 100 m |
   | 10GBASE-T | Cat6 / Cat6a | 55 m / 100 m |
   | 1000BASE-SX | multimode fibre | about 550 m |
   | 1000BASE-LX | single-mode fibre | about 5 km |

   - The number before BASE is the speed in Mbps; the number after (5, 2) is roughly the length in hundreds of metres.

   </blockquote>
   </details>

6. **Why are Ethernet pairs twisted?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 790]*  
   (a) Reduce cable weight  
   (b) Reduce interference and crosstalk  
   (c) Increase voltage  
   (d) Store signals

   answer: b — Reduce interference and crosstalk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Reduce interference and crosstalk.** Twisting each pair of wires cancels out outside noise and stops the pairs from disturbing each other.

   **Why it is right:** Each Ethernet pair carries one signal on two wires as opposite (balanced) voltages; the receiver reads the *difference* between them. When the two wires are twisted, outside noise (**EMI**, electromagnetic interference) hits both wires almost equally, so the difference stays the same and the noise cancels out. Twisting also reduces **crosstalk**, which is when the signal on one pair leaks into a neighbouring pair. Each pair in the cable has a different twist rate (twists per metre) so that pairs do not line up and couple to each other. More twists per metre usually means better noise protection, which is one reason Cat6 performs better than Cat5e.

   ![Unshielded twisted pair showing two copper wires twisted around each other with no outer shield](images/computer-networks-unshielded-twisted-pair.jpg)
   *Figure: Unshielded twisted pair – the wires are twisted around each other to cancel noise. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Reduce cable weight** – twisting actually uses slightly more copper; weight is not the reason.
   - **(c) Increase voltage** – twisting does not change the voltage of the signal.
   - **(d) Store signals** – cables carry signals; they do not store them.

   **Remember for the exam:**
   - Ethernet twisted pair = **4 pairs, 8 wires**, RJ-45 connector, 100 m maximum segment.
   - **NEXT** = Near-End Crosstalk, measured at the sending end; a key cable test.
   - UTP categories: Cat5 (100 Mbps), Cat5e (1 Gbps), Cat6 (1 Gbps at 100 m, 10 Gbps at about 55 m), Cat6a (10 Gbps at 100 m).
   - Twisted pair is a **guided (wired) medium**, together with coaxial cable and optical fibre.

   </blockquote>
   </details>

7. **Which cable is commonly used for analog CCTV cameras?** *[NPU PreliAna clouditorg exam], [Officer (IT) 2026 NPU PreliAna 480], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 810]*  
   (a) Coaxial Cable  
   (b) Fiber Optic Cable  
   (c) HDMI Cable  
   (d) SATA Cable

   answer: a — Coaxial Cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Coaxial Cable.** Analog CCTV cameras send their video to the DVR (Digital Video Recorder) over coaxial cable, usually RG-59 with BNC connectors.

   **Why it is right:** **Coaxial cable** has a copper centre conductor, an insulating layer, a metal shield and an outer jacket, all sharing one centre axis (hence "co-axial"). The shield keeps out electrical noise, so it can carry an analog video signal over long runs without much loss. In analog CCTV systems the standard is **RG-59** coax (75-ohm), often sold as "Siamese" cable that also has two wires for camera power. The ends use **BNC** (Bayonet Neill–Concelman) push-and-twist connectors. HD analog formats (HD-TVI, HD-CVI, AHD) also run on the same coax.

   **Why the other options are wrong:**
   - **(b) Fiber Optic Cable** is used only for very long runs or special cases; it needs converters and is not the common choice for analog cameras.
   - **(c) HDMI Cable** connects the DVR to a monitor or TV, not the camera to the DVR, and its length is short (about 15 m).
   - **(d) SATA Cable** connects hard drives inside a computer or DVR; it is not a camera cable.

   **Remember for the exam:**

   | Camera type | Cable | Connector |
   |---|---|---|
   | Analog CCTV | Coaxial (RG-59) | BNC |
   | IP camera | Twisted pair (Cat5e/Cat6) | RJ-45 (power via PoE) |

   - **PoE** = Power over Ethernet: one Ethernet cable carries both data and power to an IP camera.
   - A **video balun** lets analog video travel over twisted-pair cable instead of coax.
   - **RG-6** coax is used for cable TV and satellite; **RG-58** (50-ohm) was used for 10BASE2 Ethernet.

   </blockquote>
   </details>

8. **What is Single Center Cable?** *[Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 821]*  
   (a) Single-mode Fiber Optic Cable  
   (b) Coaxial Cable  
   (c) Twisted Pair Cable  
   (d) Multi-mode Fiber Cable

   answer: a — Single-mode Fiber Optic Cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Single-mode Fiber Optic Cable.** "Single Center Cable" is not a standard name; it describes a fibre with one very narrow core (centre) that lets only a single ray, or *mode*, of light travel, which is single-mode fibre.

   **Why it is right:** An optical fibre has a glass **core** in the centre, surrounded by **cladding** (glass with a lower refractive index that keeps the light inside by total internal reflection). In **single-mode fibre (SMF)** the core is tiny, about **8–10 µm** (usually 9 µm), so light can follow only one straight path. Because there is just one path, the light pulse does not spread out (no *modal dispersion*), and the signal can travel very far, tens of kilometres, at very high speed. It uses a **laser** light source at 1310 nm or 1550 nm.

   **Why the other options are wrong:**
   - **(b) Coaxial Cable** carries electricity on a copper centre conductor, not light; the question's "single centre" idea points to the single fibre core.
   - **(c) Twisted Pair Cable** has pairs of copper wires twisted together; it has no single centre.
   - **(d) Multi-mode Fiber Cable** has a wide core (50 or 62.5 µm), which lets many light rays (modes) travel at once.

   **Remember for the exam:**

   | Feature | Single-mode | Multimode |
   |---|---|---|
   | Core diameter | 8–10 µm (9 µm) | 50 or 62.5 µm |
   | Cladding | 125 µm | 125 µm |
   | Light source | laser | LED or VCSEL |
   | Wavelength | 1310 / 1550 nm | 850 / 1300 nm |
   | Distance | long (km to 100 km+) | short (up to about 550 m at 1 Gbps) |
   | Jacket colour (usual) | yellow | orange / aqua |

   - Light stays in the fibre by **total internal reflection** (core index > cladding index).

   </blockquote>
   </details>

9. **অপটিক্যাল ফাইবারে আলোর কোন ঘটনাটি ঘটে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 CMPCT 2 (ET: BUET)]*  
   ক. প্রতিসরণ  
   খ. বিচ্ছুরণ  
   গ. অপবর্তন  
   ঘ. অভ্যন্তরীণ প্রতিসরণ

   answer: ঘ — অভ্যন্তরীণ প্রতিসরণ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) internal refraction — meaning total internal reflection.** Light stays inside an optical fiber because it keeps bouncing off the inner wall of the fiber. This bouncing is called *total internal reflection* (TIR).

   **Why it is right**

   An optical fiber has two glass layers:

   - **Core** – the thin centre where the light travels. It has a *higher* refractive index (it bends light more).
   - **Cladding** – the layer around the core. It has a *lower* refractive index.

   When light inside the core hits the core–cladding boundary at an angle larger than the **critical angle**, none of it escapes into the cladding. All of it reflects back into the core. This repeats again and again, so the light zig-zags along the fiber for many kilometres.

   The printed option (ঘ) literally says "internal refraction". The phenomenon is really total internal *reflection*, but (ঘ) is clearly the option the setter meant, and the other three are plainly wrong.

   **Why the other options are wrong**

   - (ক) Refraction – this is light bending when it *passes* into another medium. In a fiber the light must *not* pass out.
   - (খ) Dispersion – this is the spreading of a light pulse. It is a *problem* in fibers, not the principle they use.
   - (গ) Diffraction – this is light bending around an edge or slit. It plays no role in guiding light in a fiber.

   **Remember for the exam**

   | Fact | Value |
   |---|---|
   | Working principle | Total internal reflection |
   | Condition 1 | Core refractive index > cladding refractive index |
   | Condition 2 | Angle of incidence > critical angle |
   | Critical angle | $\theta_c = \sin^{-1}(n_2/n_1)$ |
   | Layers (inside to outside) | Core → Cladding → Buffer coating → Jacket |
   | Signal carried | Light (from an LED or laser) |

   </blockquote>
   </details>

10. **An optical fiber has a signal solid dielectric cylinder knowns as the core which is surrounded by a solid dielectric ______ is called?** *[BCC Assistant Programmer 11.11.2023 CMPCT 36 (ET: N/A)]*  
   **Ans:** cladding

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: Cladding.** The core of an optical fiber is wrapped in a second glass or plastic layer called the *cladding*.

   **Why it is right**

   An optical fiber is built in layers, like a pencil:

   - **Core** – the thin central cylinder that carries the light. Its refractive index (how strongly it bends light) is higher.
   - **Cladding** – the solid layer that surrounds the core. Its refractive index is a little *lower* than the core's.
   - **Buffer / jacket** – outer plastic layers that protect the fiber from damage and moisture.

   Because the cladding has a lower refractive index, light hitting the core–cladding boundary at a steep enough angle is reflected back into the core. This is called *total internal reflection*. Without the cladding, light would leak out and the signal would die quickly.

   **Remember for the exam**

   - Core refractive index **>** cladding refractive index.
   - Working principle: **total internal reflection**.
   - Typical core diameter: about 8–10 µm (single-mode) and 50 or 62.5 µm (multimode).
   - Typical cladding diameter: 125 µm.
   - **Single-mode** fiber: one light path, long distance. **Multimode** fiber: many light paths, short distance.
   - **Step-index** fiber: sharp change of refractive index at the boundary. **Graded-index** fiber: the index falls slowly from centre to edge.

   </blockquote>
   </details>

11. **An optical fiber has a single solid dielectric cylinder known as the core, which is surrounded by a solid dielectric layer. What is that layer called?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: Cladding.** The solid layer that surrounds the core of an optical fiber is the *cladding*.

   **Why it is right**

   The **core** is the thin glass cylinder in the middle that carries light. The **cladding** wraps around it. The cladding is made of glass or plastic with a slightly *lower* refractive index than the core. (Refractive index tells how much a material bends and slows light.)

   When light in the core strikes the cladding at an angle greater than the *critical angle*, it cannot enter the cladding. It is fully reflected back into the core. This is *total internal reflection*. The light keeps reflecting and travels along the whole length of the fiber. Outside the cladding there is a protective *buffer coating* and an outer *jacket*.

   **Remember for the exam**

   | Layer | Job |
   |---|---|
   | Core | Carries the light; highest refractive index |
   | Cladding | Lower refractive index; reflects light back into the core |
   | Buffer coating | Protects the fiber from shock and moisture |
   | Jacket | Outer cover; gives strength |

   - If the cladding is damaged, light leaks out and the link can fail.
   - Fiber is a **guided** medium and is immune to electromagnetic interference (EMI).

   </blockquote>
   </details>

12. **অপটিক্যাল ফাইবার আলোর কোন নীতিতে কাজ করে?** *[BPSC Instructor 31.10.2022 CMPCT 68 (ET: N/A)]*  
   (ক) প্রতিফলন  
   (খ) প্রতিসরন  
   (গ) অপবর্তন  
   (ঘ) পূর্ণ অভ্যন্তরীণ প্রতিফলন  
   **উত্তর: ঘ**

   answer: ঘ — পূর্ণ অভ্যন্তরীণ প্রতিফলন  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) Total internal reflection.** An optical fiber keeps light trapped inside its core by total internal reflection at the core–cladding boundary.

   **Why it is right**

   An optical fiber has a glass **core** and a surrounding **cladding**. The core has a higher refractive index than the cladding. When a light ray inside the core hits the boundary at an angle bigger than the *critical angle*, the light does not cross into the cladding at all. It is 100% reflected back into the core. This is called **total internal reflection** (TIR). The ray bounces from wall to wall and travels down the fiber, even around gentle bends, with very little loss.

   ![Light zig-zags through the core of a step-index optical fiber, reflecting off the cladding, from source to destination](images/computer-networks-optical-fiber-light-path-core-cladding.png)
   *Figure: Light travelling through the core of an optical fiber by repeated reflection at the cladding. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (ক) Reflection – ordinary reflection (like a mirror) loses some light at each bounce. A fiber needs *total* reflection with no loss to the outside.
   - (খ) Refraction – refraction means light passes into the next medium and bends. In a fiber we want the light to stay inside.
   - (গ) Diffraction – bending of light around an obstacle; it has nothing to do with guiding light.

   **Remember for the exam**

   - Two conditions for TIR: light must go from a **denser** medium to a **rarer** medium (core → cladding), and the angle of incidence must be **greater than the critical angle**.
   - Critical angle: $\theta_c = \sin^{-1}(n_{cladding}/n_{core})$.
   - Light source: LED (multimode) or laser (single-mode). Light detector: photodiode.
   - Fiber advantages: highest bandwidth, low loss, no EMI, hard to tap, light weight.

   </blockquote>
   </details>

13. **Submarine ক্যাবল কয়টি?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 CMPCT 73 (ET: N/A)]*  
   ক) ২  
   খ) ৩  
   গ) 8  
   ঘ) ৬  
   **Ans: ক**

   answer: ক — ২  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) 2.** When this exam was held (October 2022), Bangladesh was connected to the global internet through two submarine cables: SEA-ME-WE 4 and SEA-ME-WE 5.

   **Why it is right**

   A *submarine cable* is an optical fiber cable laid on the sea bed. It carries internet traffic between countries. Bangladesh's cables are run by **Bangladesh Submarine Cables PLC (BSCPLC)**, a state-owned company (earlier called BSCCL, formed in 2008).

   - **SEA-ME-WE 4** (South East Asia–Middle East–Western Europe 4) – first cable, connected in **2006**, landing station at **Cox's Bazar**.
   - **SEA-ME-WE 5** – second cable, connected in **2017**, landing station at **Kuakata, Patuakhali**.

   A third cable, **SEA-ME-WE 6**, is being built with BSCPLC as a consortium member, but it was not in service in 2022 (news reports put its ready-for-service date in 2026–2027). So the answer for this exam is 2.

   **Why the other options are wrong**

   - (খ) 3 – the third cable (SEA-ME-WE 6) was not yet live.
   - (গ) 4 and (ঘ) 6 – Bangladesh never had that many submarine cables. (Option (গ) is printed as "8", most likely a typo for the Bengali digit 4.)

   **Remember for the exam**

   | Cable | Year live | Landing station |
   |---|---|---|
   | SEA-ME-WE 4 | 2006 | Cox's Bazar |
   | SEA-ME-WE 5 | 2017 | Kuakata, Patuakhali |
   | SEA-ME-WE 6 | under construction | Cox's Bazar |

   - Operator: Bangladesh Submarine Cables PLC (BSCPLC).
   - Bangladesh also buys extra bandwidth over land through **ITC** (International Terrestrial Cable) links from India.

   </blockquote>
   </details>

14. **Which of the following communication medium requires ‘line-of-sight’?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 54 (ET: N/A)]*  
   (ক) Micro wave  
   (খ) Fiber optic cable  
   (গ) Twisted-pair cable  
   (ঘ) Co-axial cable

   answer: ক — Micro wave  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Microwave.** Microwaves travel in straight lines, so the sending and receiving antennas must be able to "see" each other. This is called *line-of-sight* (LOS) transmission.

   **Why it is right**

   Microwaves are high-frequency radio waves (about 1 GHz to 300 GHz). At such high frequencies the waves behave almost like a beam of light: they move in a straight line and do not bend around hills, buildings or the curve of the Earth. So terrestrial microwave towers are placed on high ground, and the dish antennas are pointed exactly at each other. For long routes, repeater towers are placed about every 30–50 km. Microwave is an **unguided** (wireless) medium.

   **Why the other options are wrong**

   - (খ) Fiber optic cable – a **guided** medium. The light follows the cable wherever it goes, so no line of sight is needed.
   - (গ) Twisted-pair cable – a guided copper medium; the signal follows the wire.
   - (ঘ) Coaxial cable – also a guided copper medium.

   **Remember for the exam**

   | Wireless medium | Frequency range | Line of sight? | Example use |
   |---|---|---|---|
   | Radio waves | 3 kHz – 1 GHz | No (omnidirectional) | AM/FM radio, TV |
   | Microwaves | 1 – 300 GHz | **Yes** (unidirectional) | Mobile backhaul, satellite links |
   | Infrared | 300 GHz – 400 THz | **Yes**, cannot pass through walls | TV remote, short-range links |

   - Satellite links also use microwaves and need LOS between the ground dish and the satellite.

   </blockquote>
   </details>

15. **Which is the disadvantage of Optical Fiber?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 130 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1005]*  
   a) Resistance to corrosive materials  
   b) Greater immunity to tapping  
   c) Unidirectional light propagation  
   d) None of these

   answer: c — Unidirectional light propagation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Unidirectional light propagation.** In a standard fiber link, light travels in only one direction. For two-way (duplex) communication you usually need two fibers, which adds cost.

   **Why it is right**

   Data in a fiber is sent as pulses of light from a laser or LED at one end and picked up by a photodetector at the other end. A normal fiber link is set up to carry light one way: transmitter → receiver. If both ends must send and receive, a second fiber (or extra optical parts that mix two wavelengths on one fiber) is needed. Textbooks such as Forouzan's *Data Communications and Networking* list this "unidirectional light propagation" as one of the disadvantages of optical fiber, together with cost and difficult installation.

   **Why the other options are wrong**

   - (a) Resistance to corrosive materials – glass does not rust or corrode, so this is an **advantage** of fiber.
   - (b) Greater immunity to tapping – fiber does not radiate any signal, so it is very hard to tap secretly. This is an **advantage**.
   - (d) None of these – wrong, because (c) is a real disadvantage.

   **Remember for the exam**

   | Advantages of optical fiber | Disadvantages of optical fiber |
   |---|---|
   | Highest bandwidth | Installation and maintenance need skill (splicing) |
   | Low signal loss, long distance | Unidirectional light propagation (two fibers for duplex) |
   | Immune to electromagnetic interference (EMI) | High cost of fiber and interfaces |
   | Hard to tap, so more secure | Fragile; cannot be bent sharply |
   | Light weight, small size | |
   | Resistant to corrosion | |

   </blockquote>
   </details>

16. **Which one of the following have higher bandwidth?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006]*  
   a) Shielded Twisted Pair  
   b) Unshielded Twisted Pair  
   c) Coaxial Cables  
   d) Fiber Optic Cables

   answer: d — Fiber Optic Cables  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Fiber optic cables.** Optical fiber carries data as light, and it has by far the highest bandwidth of all common cable types.

   **Why it is right**

   *Bandwidth* is the range of frequencies a medium can carry; more bandwidth means more data per second. Copper cables carry electrical signals, and at high frequencies these signals lose strength quickly and pick up noise. Light in a glass fiber has a frequency of hundreds of terahertz, and the fiber loses very little signal. So a single fiber can carry many gigabits — even terabits with many wavelengths — per second over long distances. That is why fiber is used for internet backbones and submarine cables.

   **Why the other options are wrong**

   - (a) Shielded Twisted Pair (STP) – better than UTP because the metal shield cuts noise, but still copper with limited bandwidth.
   - (b) Unshielded Twisted Pair (UTP) – the lowest bandwidth of the four; cheap and common in office LANs.
   - (c) Coaxial cable – more bandwidth than twisted pair, but far less than fiber.

   **Remember for the exam**

   Bandwidth order (lowest → highest): **UTP < STP < Coaxial < Optical fiber**

   | Medium | Signal | Typical use |
   |---|---|---|
   | Twisted pair (UTP/STP) | Electrical | Telephone lines, Ethernet LAN (Cat5e/Cat6) |
   | Coaxial | Electrical | Cable TV, old Ethernet (10Base2/10Base5) |
   | Optical fiber | Light | Backbones, long-distance, submarine cables |

   - Only fiber is immune to electromagnetic interference (EMI).

   </blockquote>
   </details>

17. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Probashi Kallyan Bank Assistant Programmer 2018 CMPCT 234 (ET: N/A)]*  
   A) Crossover  
   B) Straight through  
   C) Rolled  
   D) Shield twisted pair

   answer: C — Rolled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (C) Rolled.** A *rolled* (rollover) cable connects a computer's COM (serial) port to the console port of a router or switch so that the device can be configured.

   **Why it is right**

   A new router or switch has no IP address yet, so you cannot reach it over the network. Instead you plug a special cable into its **console port** and connect the other end to your PC's **COM port** (serial port). You then use a terminal program to type commands. This cable is called a **rollover** or **console** cable because the wire order is "rolled": pin 1 at one end goes to pin 8 at the other, pin 2 goes to pin 7, and so on. (The question says "COM port of a router"; the port on the router side is really called the *console* port.)

   **Why the other options are wrong**

   - (A) Crossover – joins two *similar* network devices (switch to switch, PC to PC) for data traffic.
   - (B) Straight through – joins two *different* network devices (PC to switch) for data traffic.
   - (D) Shielded twisted pair – a type of copper cable construction, not a wiring pattern for console access.

   **Remember for the exam**

   | Cable | Pin pattern | Connects | Example |
   |---|---|---|---|
   | Straight-through | Pin 1→1, 2→2 … 8→8 (both ends T568B) | **Unlike** devices | PC ↔ switch, switch ↔ router |
   | Crossover | Transmit and receive pairs swapped (one end T568A, other T568B) | **Like** devices | PC ↔ PC, switch ↔ switch, router ↔ router, PC ↔ router |
   | Rollover (console) | All pins reversed (1→8, 2→7 … 8→1) | PC COM/serial port ↔ device **console** port | Configuring a Cisco router or switch |

   - The rollover cable carries **management** traffic only, not network data. This is called *out-of-band* management.
   - A PC with a 9-pin COM port needs an **RJ-45-to-DB-9** adapter on the PC end.
   - Modern devices with **Auto-MDIX** detect the cable type automatically, so straight-through and crossover can be swapped.

   </blockquote>
   </details>

18. **Which type of cable is used to connect the COM port of a host to the console port of a router or switch?** *[ICB Assistant Programmer 2017 NPU PreliAna 1034]*  
   (a) Crossover  
   (b) Straight-through  
   (c) Rolled  
   (d) none of these

   answer: c — Rolled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Rolled.** A *rolled* (rollover) cable, also called a console cable, links a PC's COM port to the console port of a router or switch.

   **Why it is right**

   The **console port** is a management port on Cisco routers and switches. It lets you configure the device directly, even before it has an IP address. You connect it to your computer's **COM port** (a serial port) with a rollover cable and use a terminal program such as PuTTY. The rollover cable gets its name because the pin order is fully reversed from one end to the other (1↔8, 2↔7, 3↔6, 4↔5).

   **Why the other options are wrong**

   - (a) Crossover – used between two devices of the same kind (switch–switch, PC–PC) to carry network data.
   - (b) Straight-through – used between two different kinds of devices (PC–switch, switch–router) to carry network data.
   - (d) None of these – wrong, because the rolled cable is correct.

   **Remember for the exam**

   | Cable | Pin pattern | Connects | Example |
   |---|---|---|---|
   | Straight-through | Pin 1→1, 2→2 … 8→8 (both ends T568B) | **Unlike** devices | PC ↔ switch, switch ↔ router |
   | Crossover | Transmit and receive pairs swapped (one end T568A, other T568B) | **Like** devices | PC ↔ PC, switch ↔ switch, router ↔ router, PC ↔ router |
   | Rollover (console) | All pins reversed (1→8, 2→7 … 8→1) | PC COM/serial port ↔ device **console** port | Configuring a Cisco router or switch |

   - The rollover cable carries **management** traffic only, not network data. This is called *out-of-band* management.
   - A PC with a 9-pin COM port needs an **RJ-45-to-DB-9** adapter on the PC end.
   - Modern devices with **Auto-MDIX** detect the cable type automatically, so straight-through and crossover can be swapped.

   </blockquote>
   </details>

19. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Sonali Bank Limited Assistant Programmer 2016 CMPCT 252 (ET: N/A)]*  
   A) Crossover  
   B) Straight-through  
   C) Rolled  
   D) Shielded twisted pair

   answer: C — Rolled  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (C) Rolled.** The rolled (rollover) cable is the standard console cable for managing a router or switch from a PC's COM port.

   **Why it is right**

   To set up a router or switch for the first time, you connect directly to its **console port** (the question calls it the COM port). On the PC side you use the **COM (serial) port**. The cable between them is the **rollover** cable. All eight pins are reversed end to end: pin 1 meets pin 8, pin 2 meets pin 7, and so on. This connection is used only for typing commands to the device, not for carrying user data.

   **Why the other options are wrong**

   - (A) Crossover – connects like devices (switch to switch, PC to PC) for data.
   - (B) Straight-through – connects unlike devices (PC to switch) for data.
   - (D) Shielded twisted pair – describes how a copper cable is built (with a metal shield), not which devices it connects.

   **Remember for the exam**

   | Cable | Pin pattern | Connects | Example |
   |---|---|---|---|
   | Straight-through | Pin 1→1, 2→2 … 8→8 (both ends T568B) | **Unlike** devices | PC ↔ switch, switch ↔ router |
   | Crossover | Transmit and receive pairs swapped (one end T568A, other T568B) | **Like** devices | PC ↔ PC, switch ↔ switch, router ↔ router, PC ↔ router |
   | Rollover (console) | All pins reversed (1→8, 2→7 … 8→1) | PC COM/serial port ↔ device **console** port | Configuring a Cisco router or switch |

   - The rollover cable carries **management** traffic only, not network data. This is called *out-of-band* management.
   - A PC with a 9-pin COM port needs an **RJ-45-to-DB-9** adapter on the PC end.
   - Modern devices with **Auto-MDIX** detect the cable type automatically, so straight-through and crossover can be swapped.

   </blockquote>
   </details>

20. **Fiber optical cable is used for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)]*  
   A) LAN in an office  
   B) telephone lines  
   C) data connectivity among the branches of offices  
   D) None of the above

   answer: C — data connectivity among the branches of offices  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (C) data connectivity among the branches of offices.** Optical fiber is mainly chosen to link sites that are far apart, such as different office buildings or branches, because it carries very high data rates over long distances with little loss.

   **Why it is right**

   Optical fiber sends data as light through thin glass strands. Its key strengths are very high **bandwidth** and very low **attenuation** (signal loss). A copper Ethernet cable is limited to about 100 m, but fiber can run for many kilometres without a repeater. Fiber is also immune to electrical noise. These features make it the preferred **backbone** medium for joining office branches, campus buildings and city networks.

   **Why the other options are less suitable**

   - (A) LAN in an office – inside one office, cheap twisted-pair (UTP) cable is normally used for desktop connections. Fiber appears in a LAN only as the backbone between floors or buildings.
   - (B) telephone lines – the line to a home or desk telephone is traditionally a copper twisted pair. Fiber is used deep inside the telephone network (trunks), but "telephone line" usually means the copper local loop.
   - (D) None of the above – wrong, because (C) is a clear use of fiber.

   The question is loosely worded, since fiber can appear in all three places. But its *typical, defining* use among these choices is long-distance data links between sites, which is option (C).

   **Remember for the exam**

   - Fiber is used for: Internet backbones, submarine cables, links between buildings and branches, FTTH (fiber to the home), cable-TV trunks.
   - UTP Ethernet maximum length: **100 m**. Single-mode fiber: tens of kilometres.
   - Fiber is a **guided** medium and works on **total internal reflection**.

   </blockquote>
   </details>

21. **Which of the following wiring standards would most likely be used to connect a single network node to a switch?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. Loopback  
   b. Straight  
   c. Rollover  
   d. Crossover

   answer: b — Straight  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Straight.** A single computer (network node) is connected to a switch with a **straight-through** cable.

   **Why it is right**

   A PC and a switch are *different* kinds of devices. A PC sends data on pins 1 and 2 and receives on pins 3 and 6. A switch does the opposite: it receives on pins 1 and 2 and sends on pins 3 and 6. Because the switch already swaps the roles inside, the cable itself can keep every pin straight (pin 1 to pin 1, pin 2 to pin 2, and so on). Both ends use the same wiring standard, usually **T568B**.

   **Why the other options are wrong**

   - (a) Loopback – a plug that sends a device's output straight back to its own input. It is used for testing a port, not for connecting two devices.
   - (c) Rollover – the console cable that connects a PC's serial port to a router or switch **console** port for configuration, not for normal network traffic.
   - (d) Crossover – used between two *similar* devices, such as switch to switch or PC to PC.

   **Remember for the exam**

   | Connection | Cable |
   |---|---|
   | PC ↔ switch / hub | Straight-through |
   | Switch ↔ router | Straight-through |
   | PC ↔ PC | Crossover |
   | Switch ↔ switch, hub ↔ hub | Crossover |
   | Router ↔ router, PC ↔ router (Ethernet port) | Crossover |
   | PC COM port ↔ console port | Rollover |

   - Easy rule: **unlike devices → straight; like devices → crossover**.

   </blockquote>
   </details>

22. **Which of the following WAN technologies requires fiber optics?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 263 (ET: N/A)]*  
   a. POTS  
   b. SONET  
   c. ADSL  
   d. PSTN

   answer: b — SONET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SONET.** SONET (Synchronous Optical Network) is a WAN standard built specifically to run over optical fiber.

   **Why it is right**

   **SONET** is a physical-layer standard used by telephone companies and ISPs to carry very large amounts of data across cities and countries. The word "Optical" is in its name: it sends data as light pulses over fiber. Its speeds are given as **OC-n** (Optical Carrier) levels, for example OC-3 = 155.52 Mbps and OC-48 ≈ 2.5 Gbps. The European/international version is called **SDH** (Synchronous Digital Hierarchy).

   **Why the other options are wrong**

   - (a) POTS (Plain Old Telephone Service) – the ordinary analog phone line; runs on copper twisted pair.
   - (c) ADSL (Asymmetric Digital Subscriber Line) – sends broadband data over the same copper telephone line.
   - (d) PSTN (Public Switched Telephone Network) – the whole telephone network. Its core may use fiber, but the subscriber line is copper, so it does not *require* fiber.

   **Remember for the exam**

   | SONET level | Line rate |
   |---|---|
   | OC-1 (STS-1) | 51.84 Mbps |
   | OC-3 | 155.52 Mbps |
   | OC-12 | 622.08 Mbps |
   | OC-48 | 2.488 Gbps |
   | OC-192 | 9.953 Gbps |

   - OC-n rate = n × 51.84 Mbps.
   - SONET's equivalent elsewhere: SDH, where STM-1 = 155.52 Mbps (same as OC-3).

   </blockquote>
   </details>

23. **Which of the following WAN technology types does not use an Ethernet cable as a medium for communication and is used for long distances?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 265 (ET: N/A)]*  
   a. DSL  
   b. WiMAX  
   c. E3/T3  
   d. ATM

   answer: b — WiMAX  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) WiMAX.** WiMAX is a *wireless* broadband technology. It sends data through the air by radio, so it needs no cable, and one base station can cover many kilometres.

   **Why it is right**

   **WiMAX** stands for *Worldwide Interoperability for Microwave Access*. It is based on the **IEEE 802.16** standard. A WiMAX base station can serve users up to about **50 km** away in ideal fixed conditions (much less for mobile users or where there are obstacles). It was designed as a "last mile" broadband link for areas where laying cables is costly. Because it is wireless and long-range, it matches both parts of the question.

   **Why the other options are wrong**

   - (a) DSL (Digital Subscriber Line) – runs over copper telephone lines, and it works only a few kilometres from the telephone exchange.
   - (c) E3/T3 – leased digital lines (34 Mbps and 45 Mbps). They run over coaxial cable or fiber.
   - (d) ATM (Asynchronous Transfer Mode) – a cell-switching technology (53-byte cells) that normally runs over fiber (SONET) or copper, so it still uses wired media.

   **Remember for the exam**

   | Standard | Name | Range |
   |---|---|---|
   | IEEE 802.11 | Wi-Fi (WLAN) | about 30–100 m |
   | IEEE 802.15 | Bluetooth (WPAN) | about 10 m |
   | IEEE 802.16 | WiMAX (WMAN) | up to about 50 km |
   | IEEE 802.3 | Ethernet (wired LAN) | 100 m on UTP |

   - ATM cell size: **53 bytes** (5-byte header + 48-byte payload).
   - T1 = 1.544 Mbps, E1 = 2.048 Mbps, T3 = 44.736 Mbps, E3 = 34.368 Mbps.

   </blockquote>
   </details>

24. **Which of the following is strictly used to convert analog to digital signals?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. NIC  
   b. Modem  
   c. Repeater  
   d. Hub

   answer: b — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Modem.** A modem is the device whose job is to convert between digital and analog signals.

   **Why it is right**

   "Modem" is short for **MO**dulator–**DEM**odulator.

   - *Modulation*: the modem turns the computer's **digital** bits (0s and 1s) into an **analog** signal that can travel over a telephone or cable line.
   - *Demodulation*: at the other end, it turns the incoming **analog** signal back into **digital** bits.

   So the modem is the only device in the list built for analog ↔ digital conversion. (Strictly, it works in both directions; the question only mentions one.)

   ![A computer's digital bits pass through a parallel-to-serial converter and a modem onto telephone lines, and another modem converts them back on the receiving side](images/computer-networks-modem-telephone-line-communication.png)
   *Figure: Two modems let two computers talk over an analog telephone line. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) NIC (Network Interface Card) – connects a computer to a LAN and works with digital frames; it does no analog-to-digital conversion.
   - (c) Repeater – regenerates (boosts) a weak signal to extend distance; it does not change the signal type.
   - (d) Hub – a simple device that copies incoming bits out of all its ports.

   **Remember for the exam**

   | Device | OSI layer | Main job |
   |---|---|---|
   | Modem | Physical | Digital ↔ analog conversion |
   | Repeater | Physical | Regenerates the signal |
   | Hub | Physical | Broadcasts to all ports |
   | NIC | Data link (and physical) | Gives the PC a MAC address and LAN access |
   | Switch | Data link | Forwards frames by MAC address |
   | Router | Network | Forwards packets by IP address |

   - Modem speed was measured in **bps** (old dial-up modems: 56 kbps).

   </blockquote>
   </details>

25. **Which of the following is a guided transmission medium?** *[NPU PreliAna clouditorg exam], [49th BCS NPU PreliAna 481], [49th Special BCS (Computer Science) NPU PreliAna 825]*  
   (a) Radiowave  
   (b) Microwave  
   (c) Coaxial Cable  
   (d) Infrared

   answer: c — Coaxial Cable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Coaxial Cable.** A guided medium sends the signal along a physical path, such as a cable. Coaxial cable is a physical copper cable, so it is a guided medium.

   **Why it is right**

   Transmission media are split into two groups:

   - **Guided (wired / bounded) media** – the signal is guided along a physical conductor. Examples: twisted-pair cable, coaxial cable, optical fiber.
   - **Unguided (wireless / unbounded) media** – the signal travels through air or space as electromagnetic waves, with no physical path. Examples: radio waves, microwaves, infrared.

   A **coaxial cable** has a central copper wire, an insulating layer, a braided metal shield, and an outer plastic cover. The signal stays inside the cable, so it is guided.

   ![Tree diagram: guided media are twisted pair, coaxial and optical fiber; unguided media are radio waves, microwaves and infrared](images/computer-networks-transmission-media-guided-unguided.webp)
   *Figure: Types of transmission media. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Radiowave – wireless; spreads in all directions through the air. Unguided.
   - (b) Microwave – wireless; needs line of sight between antennas. Unguided.
   - (d) Infrared – wireless; short range, cannot pass through walls. Unguided.

   **Remember for the exam**

   - Guided media = **twisted pair, coaxial, optical fiber**. Unguided = **radio, microwave, infrared** (and satellite links).
   - Coaxial cable is used for cable TV and old Ethernet (10Base2 "thinnet", 10Base5 "thicknet"). Its connector is the **BNC** connector.
   - Twisted-pair connector: **RJ-45** (LAN) / RJ-11 (telephone).
   - Fiber connectors: SC, ST, LC.

   </blockquote>
   </details>

26. **Which type of cable is most commonly used to connect computers in an Ethernet LAN?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. Fiber-optic cable  
   B. Shielded twisted pair (STP)  
   C. Unshielded twisted pair (UTP)  
   D. Coaxial cable

   answer: C — Unshielded twisted pair (UTP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Unshielded twisted pair (UTP).** Almost every office and home Ethernet LAN uses UTP cable (Cat5e, Cat6, Cat6a) with RJ-45 plugs, because it is cheap, thin, flexible and easy to install.

   A *twisted pair* cable has 4 pairs of thin copper wires. The two wires in each pair are twisted around each other. The twist matters: noise from outside hits both wires almost equally, and the receiver cancels it out. This also reduces *crosstalk* (signal from one pair leaking into the next pair). "Unshielded" means there is no metal foil or braid around the pairs, only a plastic jacket. That keeps the cable cheap and light. Think of it as the "default road" of wired networking: good enough for almost every building.

   ![Unshielded twisted pair showing two copper wires twisted around each other with no outer shield](images/computer-networks-unshielded-twisted-pair.jpg)
   *Notice the twisting of the wire pairs and the absence of any metal shield.*
   *Image: GeeksforGeeks*

   The Ethernet standards that run on UTP are named like `100BASE-TX` and `1000BASE-T`. The "T" stands for twisted pair. A copper Ethernet run can be at most **100 metres** (90 m fixed cable + 10 m patch cords). For longer distances you add a switch or use fibre.

   **Why the other options are wrong:**
   - **A) Fiber-optic cable** – carries light through glass. It is fast and immune to electrical noise, but costly and harder to terminate. It is used for backbones, long runs and between buildings, not usually to each desk.
   - **B) Shielded twisted pair (STP)** – the same twisted pairs plus a metal shield. It is used only in electrically noisy places (factories, near motors) because it is more expensive and stiffer.
   - **D) Coaxial cable** – used by old Ethernet (10BASE5 "thicknet", 10BASE2 "thinnet") in bus topology. Today it is used mainly for cable TV and cable internet, not LANs.

   **Remember for the exam**

   | Category | Typical max speed | Bandwidth | Note |
   |---|---|---|---|
   | Cat5 | 100 Mbps | 100 MHz | Fast Ethernet, now old |
   | Cat5e | 1 Gbps | 100 MHz | "e" = enhanced, less crosstalk |
   | Cat6 | 1 Gbps (10 Gbps up to about 55 m) | 250 MHz | Common in new offices |
   | Cat6a | 10 Gbps at 100 m | 500 MHz | "a" = augmented |
   | Cat7 / Cat8 | 10 / 25-40 Gbps | 600 / 2000 MHz | Shielded, data centres |

   - UTP connector: **RJ-45** (8 pins). Telephone connector: RJ-11.
   - Max length of a UTP Ethernet segment: **100 m**.
   - Wiring standards: **T568A** and **T568B**. Same standard on both ends = *straight-through* cable (PC to switch). Different standards on the two ends = *crossover* cable (PC to PC, switch to switch). Most modern ports have *Auto-MDIX*, so either works.
   - Guided (wired) media: twisted pair, coaxial, fibre. Unguided media: radio, microwave, infrared.
   - Fibre types: *single-mode* (thin core, laser, long distance, km range) and *multi-mode* (thicker core, LED, short distance).
   - Coax connectors: BNC (old LANs), F-type (cable TV).
   - Least noise immunity among the options: UTP. Best noise immunity: fibre (it carries light, not electricity).

   </blockquote>
   </details>

## Data Transmission & Modes (19)

1. **For the symbol times of QPSK (TQ) and BPSK (TB), we have:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 858]*  
   (a) TQ = 0.25TB  
   (b) TQ = 4TB  
   (c) TQ = 0.5TB  
   (d) TQ = 2TB

   answer: d — TQ = 2TB  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) TQ = 2TB.** QPSK sends 2 bits in each symbol while BPSK sends only 1, so at the same bit rate a QPSK symbol lasts twice as long as a BPSK symbol.

   A **symbol** is one signal element - one piece of the wave with a fixed phase. The **symbol time** is how long one symbol lasts.

   - **BPSK** (Binary Phase Shift Keying) uses 2 phases (0° and 180°). Each symbol carries 1 bit. So symbol time $T_B$ = bit time $T_b$.
   - **QPSK** (Quadrature PSK) uses 4 phases (for example 45°, 135°, 225°, 315°). Each symbol carries 2 bits. So symbol time $T_Q = 2T_b$.

   For the same bit rate, $T_Q = 2T_b = 2T_B$. Because the QPSK symbol is longer, its symbol rate (baud rate) is half that of BPSK, so QPSK needs only half the bandwidth for the same data rate.

   **Why the other options are wrong:**
   - **(a) TQ = 0.25TB** and **(c) TQ = 0.5TB** - these make the QPSK symbol shorter. That would be true only if QPSK carried fewer bits per symbol, but it carries more.
   - **(b) TQ = 4TB** - this would need 4 bits per symbol (16 phases or 16-QAM), not 2.

   **Remember for the exam:**

   | Scheme | Phases/levels | Bits per symbol | Symbol time |
   |---|---|---|---|
   | BPSK | 2 | 1 | $T_b$ |
   | QPSK | 4 | 2 | $2T_b$ |
   | 8-PSK | 8 | 3 | $3T_b$ |
   | 16-QAM | 16 | 4 | $4T_b$ |

   - Bits per symbol = $\log_2 M$ (M = number of phases/levels).
   - Baud rate = bit rate ÷ bits per symbol.

   </blockquote>
   </details>

2. **Which of the following offers a higher slope-overload and granular noise?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 859]*  
   (a) DPCM  
   (b) DM  
   (c) APM  
   (d) PCM

   answer: b — DM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) DM.** Delta Modulation sends only one bit per sample with a fixed step size, so it suffers most from both slope-overload distortion and granular noise.

   **Delta Modulation (DM)** does not send the full value of each sample. It sends just 1 bit: "1" if the signal went up, "0" if it went down. The receiver moves its staircase output up or down by a fixed **step size** (Δ) each time. This simple design causes two kinds of error:

   - **Slope-overload distortion** - when the input changes very fast, the fixed step is too small to keep up, so the staircase lags behind the signal.
   - **Granular noise** - when the input is almost flat, the staircase keeps stepping up and down around it, adding a small noise.

   A bigger step reduces slope overload but increases granular noise, and a smaller step does the opposite. **Adaptive Delta Modulation (ADM)** fixes this by changing the step size as the signal changes.

   **Why the other options are wrong:**
   - **(a) DPCM** - Differential PCM sends the difference using several bits, so it follows the signal much better.
   - **(c) APM** - not a standard waveform-coding method that has these errors.
   - **(d) PCM** - Pulse Code Modulation codes each sample with many bits (for example 8), so it has only quantization noise, not slope overload.

   **Remember for the exam:**
   - DM = 1 bit per sample; simplest, but has slope overload and granular noise.
   - ADM = DM with a variable step size; reduces both errors.
   - PCM = n bits per sample; has quantization noise only.
   - DPCM = sends the difference between samples with several bits; fewer bits than PCM.

   </blockquote>
   </details>

3. **Communication between a computer and a keyboard involves ______ transmission.** *[NPCBL Executive Trainee (Software) 2023 CMPCT 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 NPU PreliAna 912]*  
   a) Automatic  
   b) Half-duplex  
   c) Full-duplex  
   d) Simplex

   answer: d — Simplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) Simplex.** A keyboard only sends data to the computer and never receives data back, so the data flows in one direction only - that is simplex transmission.

   **Transmission mode** tells us in which direction data can flow between two devices. There are three modes:

   - **Simplex** - data goes in one direction only. One side always sends, the other side always receives. The link's full capacity is used for that one direction.
   - **Half-duplex** - both sides can send, but not at the same time; they take turns.
   - **Full-duplex** - both sides can send and receive at the same time.

   A keyboard is an input device. It sends key presses to the computer, but the computer does not send data back over that path. So keyboard-to-computer communication is the textbook example of simplex.

   **Why the other options are wrong:**
   - **a) Automatic** - not a transmission mode.
   - **b) Half-duplex** - needs both sides to send (taking turns). Example: walkie-talkie.
   - **c) Full-duplex** - needs both sides to send at the same time. Example: telephone call.

   **Remember for the exam:**

   | Mode | Direction | Example |
   |---|---|---|
   | Simplex | One way only | Keyboard → computer, monitor, radio/TV broadcast |
   | Half-duplex | Both ways, one at a time | Walkie-talkie, CB radio |
   | Full-duplex | Both ways at the same time | Telephone, mobile phone call |

   </blockquote>
   </details>

4. **_______ is a standard to allow telephones on the public telephone network to talk to computers connected to the Internet.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 933]*  
   (a) SIP  
   (b) H.323  
   (c) IEEE 802.3  
   (d) V.90bis

   answer: b — H.323  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) H.323.** H.323 is an ITU standard that lets ordinary telephones on the public telephone network talk to computers (called *terminals*) on the Internet.

   **H.323** was designed by the ITU (International Telecommunication Union) for voice and video over packet networks. Its key part is the **gateway**. The gateway connects the Internet to the telephone network and converts between telephone signals and IP packets. A **gatekeeper** server on the local network handles registration and admission of calls. H.323 itself is a family of protocols: it uses G.71x codecs for voice, Q.931 for call setup, H.245 to agree on the codec, and RTP for carrying the audio.

   **Why the other options are wrong:**
   - **(a) SIP** - Session Initiation Protocol is an IETF application-layer protocol for setting up and ending voice/video sessions between IP devices. It is not the standard that the textbook names for linking PSTN phones and Internet computers.
   - **(c) IEEE 802.3** - the Ethernet LAN standard; it has nothing to do with telephony.
   - **(d) V.90bis** - not a real standard; V.90 is a 56 kbps dial-up modem standard.

   **Remember for the exam:**
   - VoIP signalling protocols: **SIP** (IETF) and **H.323** (ITU).
   - H.323 parts: terminal, gateway, gatekeeper, MCU (multipoint control unit).
   - **RTP** carries the real-time voice; **RTCP** reports quality.
   - **PSTN** = Public Switched Telephone Network (the ordinary phone system).

   </blockquote>
   </details>

5. **The _______ is an HFC network device installed inside the distribution hub that receives data from the internet and passes them to the combiner.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 925]*  
   (a) CM  
   (b) CMTS  
   (c) DOCSIS  
   (d) MCNS

   answer: b — CMTS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) CMTS.** The Cable Modem Termination System sits in the cable company's distribution hub, receives data from the Internet and passes it to the combiner, which sends it down the cable to subscribers.

   **HFC** (Hybrid Fiber-Coaxial) is the network used by cable TV companies to give Internet service. It uses optical fibre from the main office to the distribution hub and coaxial cable from there to homes. Two devices make data possible on HFC:

   - **CMTS** - at the distribution hub (the company side). It takes data from the Internet and hands it to the **combiner**, which mixes it with TV channels on the cable. In the upstream direction, it receives data from customers and sends it to the Internet.
   - **CM (cable modem)** - at the customer's home. It connects the home computer to the cable.

   **Why the other options are wrong:**
   - **(a) CM** - the cable modem is installed in the subscriber's home, not in the distribution hub.
   - **(c) DOCSIS** - Data Over Cable System Interface Specification is a *standard* for data over cable, not a device.
   - **(d) MCNS** - Multimedia Cable Network System, the industry group that created DOCSIS; not a device.

   **Remember for the exam:**
   - HFC = fibre (head end → hub) + coaxial cable (hub → home).
   - CM at home, CMTS at the hub.
   - DOCSIS defines how data is sent over cable.
   - Cable bandwidth is shared by all users on the same cable; DSL gives each user a dedicated line.

   </blockquote>
   </details>

6. **If the end office receives two bursts of analog signals with frequencies of 697 and 1477 Hz, then the number ____ has been punched.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 929]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** In touch-tone (DTMF) dialing, 697 Hz is the first row and 1477 Hz is the third column of the keypad, and that key is "3".

   **DTMF** (Dual-Tone Multi-Frequency) is the system a touch-tone phone uses to send dialled digits. Each key sends **two** tones at once: one **low** tone for its row and one **high** tone for its column. The telephone exchange (end office) detects the pair and knows the key.

   | | 1209 Hz | 1336 Hz | 1477 Hz |
   |---|---|---|---|
   | **697 Hz** | 1 | 2 | **3** |
   | **770 Hz** | 4 | 5 | 6 |
   | **852 Hz** | 7 | 8 | 9 |
   | **941 Hz** | * | 0 | # |

   So 697 Hz (row 1) + 1477 Hz (column 3) = **3**.

   **Why the other options are wrong:**
   - **(a) 1** - would be 697 Hz + 1209 Hz.
   - **(b) 2** - would be 697 Hz + 1336 Hz.
   - **(d) 4** - would be 770 Hz + 1209 Hz.

   **Remember for the exam:**
   - Low (row) tones: 697, 770, 852, 941 Hz.
   - High (column) tones: 1209, 1336, 1477 Hz (and 1633 Hz for the extra A-D column).
   - The older method, **pulse dialing**, sends digits as a series of on/off pulses.
   - Two tones are used so that normal speech cannot accidentally be mistaken for a digit.

   </blockquote>
   </details>

7. **A sine wave is offset \frac{1}{6} cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)]*  
   a) 60^{\circ} and 1.046\text{ rad}  
   b) 30^{\circ} and 0.5236\text{ rad}  
   c) 90^{\circ} and 2.046\text{ rad}  
   d) 360^{\circ} and 6.2832\text{ rad}

   answer: a — 60^{\circ} and 1.046\text{ rad}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a) 60° and 1.046 rad.** One full cycle is 360°, so 1/6 of a cycle is 360/6 = 60°, and 60 × (2π/360) ≈ 1.046 radians.

   **Phase** describes where a wave is in its cycle at time 0. It is measured in degrees or radians. A full cycle equals 360°, which is 2π radians.

   **Step 1:** Phase in degrees = (1/6) × 360° = **60°**.

   **Step 2:** Convert to radians: 1° = 2π/360 rad. So 60° = 60 × 2π/360 = π/3 ≈ 3.1416/3 ≈ **1.046 rad** (more exactly 1.0472).

   **Why the other options are wrong:**
   - **b) 30° and 0.5236 rad** - this is 1/12 of a cycle.
   - **c) 90° and 2.046 rad** - 90° is 1/4 of a cycle, and 90° is about 1.571 rad, not 2.046.
   - **d) 360° and 6.2832 rad** - this is a full cycle, which looks the same as no shift.

   **Remember for the exam:**

   | Shift | Degrees | Radians |
   |---|---|---|
   | 0 | 0° | 0 |
   | 1/4 cycle | 90° | π/2 |
   | 1/2 cycle | 180° | π |
   | 3/4 cycle | 270° | 3π/2 |
   | Full cycle | 360° | 2π |

   - A sine wave is described by three things: peak amplitude, frequency and phase.
   - Period T = 1/f.

   </blockquote>
   </details>

8. **ইন্টারনেটে নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)]*  
   A) CSMA/CD  
   B) CSMA/CA  
   C) Demand Priority  
   D) Polling

   answer: A — CSMA/CD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) CSMA/CD.** Wired Ethernet networks, which make up most of the Internet's LANs, control access to the shared medium with Carrier Sense Multiple Access with Collision Detection.

   The question asks which **media access method** (a rule for deciding which station may send on a shared link) is used in Internet/Ethernet networks. Classic Ethernet (IEEE 802.3) uses **CSMA/CD**:

   - **Carrier Sense** - a station first listens to the cable. If someone else is sending, it waits.
   - **Multiple Access** - many stations share the same cable.
   - **Collision Detection** - while sending, the station keeps listening. If two stations sent at the same time, a **collision** happens. Both stop, send a jam signal, wait a random time (**binary exponential backoff**) and try again.

   ![CSMA/CD: two stations transmit, their signals collide on the shared medium and the collision is detected](images/computer-networks-csma-cd-collision-detection.webp)
   *Figure: Collision detection in CSMA/CD. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **B) CSMA/CA** - Collision *Avoidance*, used in wireless LANs (Wi-Fi, IEEE 802.11), where a station cannot detect collisions while sending.
   - **C) Demand Priority** - used by the old 100VG-AnyLAN (IEEE 802.12); the hub grants access by priority.
   - **D) Polling** - a central station asks each station in turn whether it has data; used in some primary-secondary links.

   **Remember for the exam:**
   - Ethernet (802.3) → CSMA/CD; Wi-Fi (802.11) → CSMA/CA.
   - Token Ring (802.5) → token passing.
   - Minimum Ethernet frame (64 bytes) exists so that a collision is detected before sending ends.
   - Modern full-duplex switched Ethernet has no collisions, so CSMA/CD is not actually needed there.

   </blockquote>
   </details>

9. **Which one is the bandwidth for a signal transmitting at 12 Mbps for QPSK (d=0)?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 CMPCT 178 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 1006], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 976]*  
   a) 2MHz  
   b) 4MHz  
   c) 6 MHz  
   d) None of the above

   answer: c — 6 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) 6 MHz.** QPSK carries 2 bits per signal element, so 12 Mbps needs 6 Mbaud, and with d = 0 the bandwidth equals the baud rate: 6 MHz.

   **QPSK** (Quadrature Phase Shift Keying) uses 4 phases, so each signal element (symbol) carries $\log_2 4 = 2$ bits. The **baud rate** (signal rate) S is the number of signal elements per second. For digital-to-analog conversion, the bandwidth is:

   $B = (1 + d) \times S$

   where **d** is a factor between 0 and 1 that depends on the filtering. With d = 0, B = S.

   **Step 1:** Bits per symbol r = 2.

   **Step 2:** Baud rate S = N / r = 12 Mbps / 2 = 6 Mbaud.

   **Step 3:** Bandwidth B = (1 + 0) × 6 MHz = **6 MHz**.

   **Why the other options are wrong:**
   - **a) 2 MHz** - would need 6 bits per symbol (64-level scheme).
   - **b) 4 MHz** - would need 3 bits per symbol (8-PSK).
   - **d) None of the above** - wrong because 6 MHz is listed.

   **Remember for the exam:**
   - S = N / r and r = $\log_2 L$ (L = number of signal levels/phases).
   - ASK and PSK: B = (1 + d) × S.
   - FSK: B = (1 + d) × S + 2Δf.
   - Same example for BPSK (r = 1) would need 12 MHz - QPSK halves the bandwidth.

   </blockquote>
   </details>

10. **A line coding scheme of digital to digital conversion in given below. What is the name of this line coding technique?** *[Combined 4 Bank Assistant Programmer (AP) 2020 CMPCT 151 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 NPU PreliAna 967]*  
   a) NRZ  
   b) RZ  
   c) Manchester  
   d) AMI

   answer: c — Manchester  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) Manchester.** The signal changes level in the middle of every bit, and the direction of that middle change tells the bit value. That is Manchester encoding.

   **Line coding** turns a stream of bits into a digital signal on the wire. In **Manchester** encoding, every bit period is split into two halves, and the level always flips in the middle:

   - In the IEEE 802.3 (Ethernet) convention, **0 = high → low** and **1 = low → high** (the opposite convention also appears in some books).
   - Because every bit has a transition, the receiver can recover the clock from the signal itself (**self-synchronising**), and there is no DC component.
   - The cost: it needs twice the bandwidth of NRZ.

   ![Bit stream drawn in Manchester and Differential Manchester: both flip in the middle of each bit](images/computer-networks-manchester-and-differential-manchester.jpg)
   *Figure: Manchester and Differential Manchester encoding. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a) NRZ** - Non-Return-to-Zero keeps one level for the whole bit; there is no change in the middle of the bit.
   - **b) RZ** - Return-to-Zero uses three levels and drops to zero in the middle of each bit, instead of flipping between two levels.
   - **d) AMI** - Alternate Mark Inversion sends 0 as zero voltage and makes each 1 alternate between + and −.

   **Remember for the exam:**

   | Scheme | Key feature | Used in |
   |---|---|---|
   | NRZ-L | Level shows the bit | Simple links |
   | NRZ-I | Inversion for a 1 | USB (with stuffing) |
   | Manchester | Mid-bit flip, direction = bit | 10 Mbps Ethernet |
   | Differential Manchester | Mid-bit flip always; flip at start = 0 | Token Ring |
   | AMI (bipolar) | 1s alternate +/− | T1 lines |

   </blockquote>
   </details>

11. **Which one is not the purpose of modulation in a communication system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   a) To reduce antennas size  
   b) To saves energy to transmit information  
   c) To transmit signals from various sources  
   d) To make the system simpler and cost effective

   answer: d — To make the system simpler and cost effective  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) To make the system simpler and cost effective.** Modulation is done to shrink antennas, increase the useful radiated power and let many signals share a medium; it adds circuits (modulator and demodulator), so making the system simpler is not its purpose.

   **Modulation** means changing a property (amplitude, frequency or phase) of a high-frequency **carrier** wave according to the message signal. Low-frequency messages such as voice cannot be sent well on their own, so we "carry" them on a high-frequency wave. The main reasons are:

   - **Practical antenna size** - an antenna must be about a quarter of the wavelength. A 10 kHz signal would need an antenna several kilometres tall; a high-frequency carrier needs only a short one.
   - **More radiated power / longer range** - radiated power grows as the frequency rises, so the signal can reach farther with less wasted energy.
   - **Multiplexing** - each source is put on a different carrier frequency, so many sources (from various stations) share the same medium without mixing.
   - **Narrow banding** - shifting the signal to a high frequency makes it narrow-band relative to the carrier, which is easier to handle.

   **Why the other options are wrong (they are real purposes):**
   - **a) To reduce antenna size** - the main textbook reason for modulation.
   - **b) To save energy to transmit information** - a high-frequency carrier radiates power more efficiently, so less energy is wasted.
   - **c) To transmit signals from various sources** - modulation onto different carriers is what allows FDM.

   **Remember for the exam:**
   - Analog modulation: AM, FM, PM.
   - Digital modulation: ASK, FSK, PSK, QAM.
   - Demodulation = recovering the message from the modulated carrier.
   - Antenna length ≈ λ/4, and λ = c/f.

   </blockquote>
   </details>

12. **The technique that is used to digitize analog signal by a codec is called-** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 191 (ET: N/A)]*  
   (a) PCM  
   (b) Demodulation  
   (c) CDMA  
   (d) NRZ

   answer: a — PCM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) PCM.** A codec (coder-decoder) digitizes an analog signal using Pulse Code Modulation, which samples, quantizes and encodes the signal into bits.

   A **codec** is a device that turns analog signals (like voice) into digital data and back again. The most common method it uses is **PCM**, which works in three steps:

   - **Sampling** - measure the signal's value at regular times (at least twice the highest frequency, by the Nyquist theorem).
   - **Quantizing** - round each measured value to the nearest of a fixed set of levels.
   - **Encoding** - write each level as a binary code (for example 8 bits).

   For telephone voice: 8000 samples/s × 8 bits = 64 kbps.

   **Why the other options are wrong:**
   - **(b) Demodulation** - recovers a message from a modulated carrier; it is the job of the receiving side of a modem, not digitizing.
   - **(c) CDMA** - Code Division Multiple Access is a way for many users to share a channel using codes; it is not an analog-to-digital method.
   - **(d) NRZ** - Non-Return-to-Zero is a *line coding* scheme that turns bits into a digital signal; it starts with bits, not with an analog signal.

   **Remember for the exam:**

   | Conversion | Device | Example technique |
   |---|---|---|
   | Analog → digital | Codec | PCM, Delta Modulation |
   | Digital → analog | Modem | ASK, FSK, PSK, QAM |
   | Digital → digital | Line coder | NRZ, Manchester, AMI |
   | Analog → analog | Transmitter | AM, FM, PM |

   - **Codec** = coder + decoder; **Modem** = modulator + demodulator.

   </blockquote>
   </details>

13. **Which one of the following is the source of data communication?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) Modem  
   (b) Cable  
   (c) Router  
   (d) Computer

   answer: d — Computer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Computer.** The source (sender) is the device that creates the message to be sent, and among the options only a computer produces data; the others only carry or forward it.

   A **data communication system** has five parts:

   - **Message** - the information to be sent (text, numbers, pictures, audio, video).
   - **Sender (source)** - the device that creates and sends the message, such as a computer, phone or camera.
   - **Receiver** - the device that gets the message.
   - **Transmission medium** - the physical path, such as a cable or radio waves.
   - **Protocol** - the set of rules both sides follow.

   A computer is a typical source because it generates the data.

   **Why the other options are wrong:**
   - **(a) Modem** - converts digital data to analog signals and back. It only changes the form of the data during transmission.
   - **(b) Cable** - this is the transmission medium, the path the signal travels on.
   - **(c) Router** - an intermediate device that forwards packets between networks; it does not create the message.

   **Remember for the exam:**
   - Five components: message, sender, receiver, medium, protocol.
   - Four key qualities of a data communication system: delivery, accuracy, timeliness, jitter.
   - Data flow modes: simplex, half-duplex, full-duplex.

   </blockquote>
   </details>

14. **If the frequency spectrum of a signal has a bandwidth of 500Hz with the highest frequency is 600Hz. What should be the sampling rate according to the Nyquist theorem?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) 200 samples/S  
   (b) 500 samples/S  
   (c) 1000 samples/S  
   (d) 1200 samples/S

   answer: d — 1200 samples/S  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 1200 samples/S.** The Nyquist theorem says the sampling rate must be at least twice the highest frequency: 2 × 600 Hz = 1200 samples per second.

   **Sampling** means measuring an analog signal at regular time intervals. The **Nyquist theorem** gives the minimum sampling rate that lets us rebuild the signal without errors:

   $f_s \ge 2 \times f_{max}$

   The key word is **highest frequency** ($f_{max}$), not bandwidth. Here the signal's spectrum is 500 Hz wide and its highest frequency is 600 Hz (so it runs from 100 Hz to 600 Hz). The Nyquist rate is 2 × 600 = **1200 samples per second**.

   If we sample slower than this, **aliasing** happens: high frequencies appear as false low frequencies, and the signal cannot be rebuilt correctly.

   **Why the other options are wrong:**
   - **(a) 200 samples/S** - not related to any correct formula.
   - **(b) 500 samples/S** - uses the bandwidth and does not double it.
   - **(c) 1000 samples/S** - doubles the bandwidth (2 × 500) instead of the highest frequency. This trap only works for a low-pass signal that starts at 0 Hz.

   **Remember for the exam:**
   - Nyquist rate = 2 × highest frequency.
   - For a low-pass signal (starting at 0 Hz), bandwidth = highest frequency, so rate = 2 × bandwidth.
   - Voice (4 kHz) → 8000 samples/s → with 8 bits per sample, 64 kbps.
   - Sampling too slowly causes aliasing.

   </blockquote>
   </details>

15. **Five components that make up a data communications system are message, sender, receiver, medium and-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1012]*  
   A) Code  
   B) Connecting device  
   C) Protocol  
   D) All of these

   answer: C — Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: C) Protocol.** The five components of a data communication system are message, sender, receiver, transmission medium and protocol.

   A **data communication system** moves data between two devices. It always needs these five parts:

   - **Message** - the information being sent (text, numbers, images, audio, video).
   - **Sender** - the device that sends the message (computer, phone, camera).
   - **Receiver** - the device that receives the message.
   - **Transmission medium** - the physical path, such as twisted-pair cable, coaxial cable, fibre or radio waves.
   - **Protocol** - a set of rules that both sides agree on. Without a protocol, two devices may be connected but still cannot understand each other, just like two people who speak different languages.

   **Why the other options are wrong:**
   - **A) Code** - coding (like ASCII) is part of how the message is represented, but it is not one of the five components.
   - **B) Connecting device** - devices such as hubs or routers are part of a network, not one of the five basic components.
   - **D) All of these** - wrong, because only protocol is the missing fifth component.

   **Remember for the exam:**
   - Key elements of a protocol: **syntax** (format of data), **semantics** (meaning of each part), **timing** (when and how fast to send).
   - Four characteristics of effective data communication: delivery, accuracy, timeliness, jitter.
   - A **standard** is an agreed protocol made by a body such as ISO, ITU, IEEE or ANSI.

   </blockquote>
   </details>

16. **The action of decoding a modulated signal is known as -** *[Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 249 (ET: N/A)]*  
   A) Simulation  
   B) Emulation  
   C) Binary  
   D) None of the above

   answer: D — None of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) None of the above.** Getting the original message back from a modulated signal is called **demodulation**, and that word is not among the options.

   **Modulation** is done at the sender: the message is placed on a high-frequency carrier wave by changing the carrier's amplitude, frequency or phase. **Demodulation** is done at the receiver: it removes the carrier and recovers the original message. A **modem** (modulator-demodulator) does both jobs, for example on a telephone line.

   **Why the other options are wrong:**
   - **A) Simulation** - imitating a real system with a model (often on a computer) to study its behaviour.
   - **B) Emulation** - making one system behave exactly like another, for example running old console games on a PC.
   - **C) Binary** - the base-2 number system of 0s and 1s; it is not a process.

   **Remember for the exam:**
   - Modulation → at the transmitter; demodulation (detection) → at the receiver.
   - Modem = modulator + demodulator; codec = coder + decoder.
   - Encoding (digital → digital signal) is reversed by decoding; modulation is reversed by demodulation.

   </blockquote>
   </details>

17. **Which of the following is a digital modulation technique?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. DM  
   b. PCM  
   c. PSK  
   d. All

   answer: c — PSK  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. PSK.** Phase Shift Keying is a digital modulation technique: it changes the phase of a carrier wave to represent digital bits.

   **Digital modulation** means sending **digital data** (bits) by changing a property of an analog **carrier** wave. The basic digital modulation methods are:

   - **ASK** (Amplitude Shift Keying) - changes the carrier's amplitude.
   - **FSK** (Frequency Shift Keying) - changes the carrier's frequency.
   - **PSK** (Phase Shift Keying) - changes the carrier's phase, for example 0° for bit 0 and 180° for bit 1 (BPSK).
   - **QAM** - changes both amplitude and phase.

   **PCM** (Pulse Code Modulation) and **DM** (Delta Modulation) do a different job: they turn an **analog signal** (like voice) into digital bits. This is called analog-to-digital conversion or source coding. Some books call them "digital pulse modulation", so a few MCQ keys mark "All", but in the standard classification only PSK modulates a carrier with digital data.

   **Why the other options are wrong:**
   - **a. DM** - converts an analog signal to a 1-bit-per-sample digital stream; it is analog-to-digital conversion.
   - **b. PCM** - samples, quantizes and encodes an analog signal; also analog-to-digital conversion.
   - **d. All** - wrong under the standard classification, because DM and PCM are not carrier modulation of digital data.

   **Remember for the exam:**

   | Conversion | Techniques |
   |---|---|
   | Digital data → analog signal (digital modulation) | ASK, FSK, PSK, QAM |
   | Analog signal → digital data | PCM, DM, ADM |
   | Analog → analog (analog modulation) | AM, FM, PM |
   | Digital → digital (line coding) | NRZ, Manchester, AMI |

   </blockquote>
   </details>

18. **The three major components of a communication system are ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 CMPCT 262 (ET: N/A)]*  
   a. Source, data rate and response time  
   b. Source, Link and receiver  
   c. Transmitter, link and receiver  
   d. Source, link and detector

   answer: c — Transmitter, link and receiver  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Transmitter, link and receiver.** Every communication system has a transmitter that sends the signal, a link (channel) that carries it, and a receiver that gets it.

   A **communication system** moves information from one place to another. Its three major parts are:

   - **Transmitter** - takes the message from the source and turns it into a signal fit for the channel (for example by modulation or encoding).
   - **Link (channel)** - the medium that carries the signal, such as a wire, optical fibre or radio waves. Noise is added here.
   - **Receiver** - takes the signal from the channel, removes noise as much as possible and recovers the message for the user.

   **Why the other options are wrong:**
   - **a. Source, data rate and response time** - data rate and response time are performance measures, not components.
   - **b. Source, link and receiver** - the source creates the message, but the major *component* that prepares and sends the signal is the transmitter.
   - **d. Source, link and detector** - a detector is only one part inside a receiver.

   **Remember for the exam:**
   - Block diagram of a communication system: source → transmitter → channel → receiver → destination, with noise entering at the channel.
   - Five components of a data communication system: message, sender, receiver, medium, protocol.
   - Noise, attenuation and distortion are the main impairments of the channel.

   </blockquote>
   </details>

19. **During a phone conversation, which mode of communication takes place?** *[49th Special BCS (Computer Science) NPU PreliAna 834]*  
   (a) Simplex  
   (b) Full-duplex  
   (c) Half-duplex  
   (d) Multiplex

   answer: b — Full-duplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Full-duplex.** In a phone call both people can talk and listen at the same time, so data flows in both directions simultaneously - that is full-duplex.

   **Transmission mode** describes the direction of data flow between two devices. In **full-duplex** mode, both sides send and receive at the same time. The link's capacity is shared between the two directions, either with two separate paths (for example two wire pairs) or by dividing the channel. The telephone network keeps a path open in both directions for the whole call, so you can hear the other person even while you speak.

   ![Tree showing the three transmission modes: simplex, half-duplex and full-duplex](images/computer-networks-transmission-modes-types.webp)
   *Figure: The three transmission modes. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Simplex** - data flows one way only, like keyboard → computer or TV broadcast. In a phone call both sides send.
   - **(c) Half-duplex** - both sides can send, but only one at a time, like a walkie-talkie ("over").
   - **(d) Multiplex** - not a transmission mode; it is a technique for sharing one channel among many signals.

   **Remember for the exam:**

   | Mode | Direction | Example |
   |---|---|---|
   | Simplex | One way only | Keyboard, monitor, radio/TV broadcast |
   | Half-duplex | Both ways, one at a time | Walkie-talkie |
   | Full-duplex | Both ways at the same time | Telephone, mobile call |

   - Multiplexing types (FDM, TDM, WDM) share a link; they are not transmission modes.

   </blockquote>
   </details>

## IPv6 Addressing (19)

1. **Which IPv6 address type is equivalent to the IPv4 private addresses defined in RFC 1918?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 794]*  
   (a) Global Unicast (2000::/3)  
   (b) Unique Local (FC00::/7)  
   (c) Link-Local (FE80::/10)  
   (d) Multicast (FF00::/8)

   answer: b — Unique Local (FC00::/7)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Unique Local (FC00::/7).** Unique Local Addresses (ULAs), defined in RFC 4193, are IPv6's version of the IPv4 private ranges of RFC 1918.

   IPv4 private addresses (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) can be used freely inside an organisation but are not routed on the public Internet. IPv6 gives the same idea through **Unique Local Addresses** in the block **FC00::/7**. They are routable inside a site or between cooperating sites but must not be routed on the global Internet. In practice they start with **FD** (fd00::/8), because the "locally assigned" bit is set to 1. Unlike IPv4 private space, a ULA prefix contains a 40-bit random Global ID, so two companies that merge are very unlikely to have clashing addresses.

   **Why the other options are wrong**

   - (a) Global Unicast (2000::/3): public, Internet-routable addresses, like public IPv4 addresses.
   - (c) Link-Local (FE80::/10): valid only on one link and never forwarded by routers. Closest IPv4 match is APIPA 169.254.0.0/16.
   - (d) Multicast (FF00::/8): addresses a group of interfaces, not private use.

   **Remember for the exam**

   | IPv6 type | Prefix | IPv4 equivalent |
   |---|---|---|
   | Global unicast | 2000::/3 | Public address |
   | Unique local | FC00::/7 (FD00::/8 used) | Private (RFC 1918) |
   | Link-local | FE80::/10 | APIPA 169.254.0.0/16 |
   | Loopback | ::1/128 | 127.0.0.1 |
   | Unspecified | ::/128 | 0.0.0.0 |
   | Multicast | FF00::/8 | 224.0.0.0/4 |

   - Site-local (FEC0::/10) was the old private range; it is **deprecated** (RFC 3879).

   </blockquote>
   </details>

2. **Which of the following statements regarding IPv6 is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 881]*  
   (a) IPv6 uses 32-bit addresses.  
   (b) IPv6 includes a checksum field in the header.  
   (c) IPv6 supports auto configuration and has a larger address space.  
   (d) IPv6 does not support multicast communication.

   answer: c — IPv6 supports auto configuration and has a larger address space.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IPv6 supports auto configuration and has a larger address space.** IPv6 uses 128-bit addresses and lets devices configure their own address automatically.

   IPv6 was created mainly because IPv4's 32-bit space (about 4.3 billion addresses) ran out. A **128-bit** address gives $2^{128}$ addresses, a practically endless supply. IPv6 also adds **Stateless Address Autoconfiguration (SLAAC)**: a host learns the network prefix from a router's Router Advertisement and builds its own interface ID, so it gets an address without a DHCP server. (DHCPv6 is still available if needed.)

   ![Side-by-side comparison of IPv4 (32-bit, dotted decimal, DHCP or manual) and IPv6 (128-bit, hexadecimal, supports auto configuration)](images/computer-networks-ipv4-vs-ipv6-comparison.webp)
   *Figure: IPv4 vs IPv6 at a glance. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) 32-bit addresses belong to IPv4; IPv6 uses 128 bits.
   - (b) The IPv6 header has **no checksum** field. It was removed to make routers faster, because layer 2 and the transport layer already check errors.
   - (d) IPv6 fully supports multicast. In fact it uses multicast in place of broadcast.

   **Remember for the exam**

   | Feature | IPv4 | IPv6 |
   |---|---|---|
   | Address size | 32 bits | 128 bits |
   | Header | 20-60 bytes, has checksum | Fixed 40 bytes, no checksum |
   | Broadcast | Yes | No (multicast/anycast) |
   | Fragmentation | Sender and routers | Sender only |
   | Auto-config | DHCP / manual | SLAAC, DHCPv6, manual |
   | IPsec | Optional | Built into the design |
   | Notation | Dotted decimal | Colon hexadecimal |

   </blockquote>
   </details>

3. **The size of the IPV6 address is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 NPU PreliAna 860]*  
   (a) 128 bits  
   (b) 4 bits  
   (c) 32 bits  
   (d) None of the above

   answer: a — 128 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 128 bits.** An IPv6 address is 128 bits (16 bytes) long, four times the 32 bits of IPv4.

   The 128 bits are written as **8 groups**. Each group is **16 bits**, shown as **4 hexadecimal digits** (each hex digit = 4 bits). Groups are separated by colons. So 8 groups x 16 bits = 128 bits.

   ![An IPv6 address ABCD:EF01:2345:6789:ABCD:B201:5482:D023 shown as 16 bytes in 8 colon-separated groups](images/computer-networks-ipv6-address-hex-groups.webp)
   *Figure: An IPv6 address is 16 bytes, written as 8 hexadecimal groups. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (b) 4 bits: that is just one hexadecimal digit (a nibble).
   - (c) 32 bits: the size of an IPv4 address.
   - (d) None of the above: wrong, because (a) is correct.

   **Remember for the exam**

   - IPv4 = **32 bits** (4 bytes), dotted decimal, e.g. `192.168.0.1`.
   - IPv6 = **128 bits** (16 bytes), 8 groups of 16 bits in hexadecimal, separated by colons.
   - Number of IPv6 addresses: $2^{128} \approx 3.4 \times 10^{38}$.
   - Shortening rules: drop leading zeros in a group; replace one run of all-zero groups with `::` (only once).
   - IPv6 header is a fixed **40 bytes**; IPv4 header is 20 to 60 bytes.
   - IPv6 has unicast, multicast and anycast, but **no broadcast**.
   - MAC address = 48 bits; IPv4 = 32 bits; IPv6 = 128 bits.
   - Example of shortening: `2001:0db8:0000:0000:0000:0000:0000:0001` becomes `2001:db8::1`.

   </blockquote>
   </details>

4. **How long is an IPv6 address?** *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 6 (ET: BIBM)], [BPSC Assistant Maintenance Engineer 2022 NPU PreliAna 486], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915], [BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 43 (ET: N/A)]*  
   a) 32 bits  
   b) 128 bits  
   c) 64 bits  
   d) 132 bits

   answer: b — 128 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) 128 bits.** IPv6 addresses are 128 bits long, written as eight groups of four hexadecimal digits separated by colons.

   IPv4 has 32-bit addresses, which allow only about 4.3 billion addresses, and they ran out. IPv6 makes the address four times longer (128 bits), so the number of possible addresses becomes $2^{128}$, about $3.4 \times 10^{38}$. Each of the 8 groups holds 16 bits (4 hex digits), and 8 x 16 = 128.

   **Why the other options are wrong**

   - a) 32 bits: IPv4 address size.
   - c) 64 bits: only half an IPv6 address. In a typical IPv6 address the first 64 bits are the network prefix and the last 64 bits are the interface ID.
   - d) 132 bits: not a real address size.

   **Remember for the exam**

   - IPv4 = **32 bits** (4 bytes), dotted decimal, e.g. `192.168.0.1`.
   - IPv6 = **128 bits** (16 bytes), 8 groups of 16 bits in hexadecimal, separated by colons.
   - Number of IPv6 addresses: $2^{128} \approx 3.4 \times 10^{38}$.
   - Shortening rules: drop leading zeros in a group; replace one run of all-zero groups with `::` (only once).
   - IPv6 header is a fixed **40 bytes**; IPv4 header is 20 to 60 bytes.
   - IPv6 has unicast, multicast and anycast, but **no broadcast**.
   - MAC address = 48 bits; IPv4 = 32 bits; IPv6 = 128 bits.

   </blockquote>
   </details>

5. **IPv6 does not support which of the following addressing modes?** *[Combined Bank Assistant Programmer 09.02.2024 CMPCT 21 (ET: BIBM)], [Combined Bank Assistant Programmer 15.02.2024 BTBX 348 (ET: ANZA)]*  
   (A) unicast addressing  
   (B) multicast addressing  
   (C) broadcast addressing  
   (D) anycast addressing

   answer: C — broadcast addressing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (C) broadcast addressing.** IPv6 has no broadcast address at all; it uses multicast in its place.

   In IPv4, a **broadcast** sends one packet to every host on the network, and every host has to stop and process it, even if it does not care. This wastes CPU and bandwidth. IPv6 removed broadcast and supports three address types:

   - **Unicast:** one sender to one specific interface.
   - **Multicast:** one sender to a group of interfaces that joined the group (prefix FF00::/8). Jobs that IPv4 did with broadcast now use special multicast groups, such as **FF02::1** (all nodes on the link) and **FF02::2** (all routers). ARP's broadcast is replaced by Neighbor Discovery using *solicited-node* multicast.
   - **Anycast:** one sender to the *nearest* member of a group of interfaces that share the same address.

   **Why the other options are wrong**

   - (A) Unicast: supported (global unicast, unique local, link-local).
   - (B) Multicast: supported and used heavily.
   - (D) Anycast: supported; it is a standard IPv6 address type.

   **Remember for the exam**

   | Address type | IPv4 | IPv6 |
   |---|---|---|
   | Unicast | Yes | Yes |
   | Multicast | Yes (224.0.0.0/4) | Yes (FF00::/8) |
   | Broadcast | Yes | **No** |
   | Anycast | Limited | Yes (formally defined) |

   - IPv6 Neighbor Discovery (ICMPv6) replaces ARP.

   </blockquote>
   </details>

6. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 CMPCT 35 (ET: N/A)]*  
   **Ans:** 128 bit

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: 128 bits.** An IPv6 address is 128 bits (16 bytes) long.

   IPv6 replaced IPv4's 32-bit address with a 128-bit address because the IPv4 space (about 4.3 billion addresses) was running out. With 128 bits there are $2^{128}$ possible addresses, about $3.4 \times 10^{38}$. The address is written as 8 groups of 4 hexadecimal digits, separated by colons; each group is 16 bits, and 8 x 16 = 128.

   **Remember for the exam**

   - IPv4 = **32 bits** (4 bytes), dotted decimal, e.g. `192.168.0.1`.
   - IPv6 = **128 bits** (16 bytes), 8 groups of 16 bits in hexadecimal, separated by colons.
   - Number of IPv6 addresses: $2^{128} \approx 3.4 \times 10^{38}$.
   - Shortening rules: drop leading zeros in a group; replace one run of all-zero groups with `::` (only once).
   - IPv6 header is a fixed **40 bytes**; IPv4 header is 20 to 60 bytes.
   - IPv6 has unicast, multicast and anycast, but **no broadcast**.
   - MAC address = 48 bits; IPv4 = 32 bits; IPv6 = 128 bits.

   </blockquote>
   </details>

7. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 NPU PreliAna 910]*  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: 128 bits.** An IPv6 address is 128 bits long, which is four times the 32 bits of an IPv4 address.

   It is written as eight groups of four hexadecimal digits separated by colons, for example `2001:0db8:0000:0000:0000:ff00:0042:8329`. Each group is 16 bits, so 8 x 16 = 128 bits. The same address can be shortened to `2001:db8::ff00:42:8329` by dropping leading zeros and replacing one run of zero groups with `::`.

   **Remember for the exam**

   - IPv4 = **32 bits** (4 bytes), dotted decimal, e.g. `192.168.0.1`.
   - IPv6 = **128 bits** (16 bytes), 8 groups of 16 bits in hexadecimal, separated by colons.
   - Number of IPv6 addresses: $2^{128} \approx 3.4 \times 10^{38}$.
   - Shortening rules: drop leading zeros in a group; replace one run of all-zero groups with `::` (only once).
   - IPv6 header is a fixed **40 bytes**; IPv4 header is 20 to 60 bytes.
   - IPv6 has unicast, multicast and anycast, but **no broadcast**.
   - MAC address = 48 bits; IPv4 = 32 bits; IPv6 = 128 bits.

   </blockquote>
   </details>

8. **The IPv4 is encapsulated to IPv6 which is known as ______.** *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 27 (ET: BIBM)]*  
   (a) Tunneling  
   (b) hashing  
   (c) NAT  
   (d) Trasversing

   answer: a — Tunneling  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Tunneling.** Putting a whole IPv4 packet inside an IPv6 packet (or an IPv6 packet inside an IPv4 packet) so it can cross a network of the other version is called **tunneling**.

   During the change from IPv4 to IPv6, both versions must live together. Sometimes two IPv4 networks need to talk, but the network between them speaks only IPv6 (or the other way round). The router at the entry of the tunnel **encapsulates** the packet: it places the complete IPv4 packet as the data (payload) of a new IPv6 packet. Routers in the middle see only an ordinary IPv6 packet and forward it. The router at the exit removes the IPv6 header (**decapsulation**) and sends the original IPv4 packet on.

   ![Two IPv4 networks connected through a tunnel across an IPv6 transit network](images/computer-networks-ipv4-over-ipv6-tunneling.webp)
   *Figure: Tunneling carries IPv4 traffic across an IPv6 transit network. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (b) Hashing: turns data into a fixed-size digest for integrity checks or lookups; it does not carry packets.
   - (c) NAT: changes IP addresses in packet headers (for example private to public); NAT64 *translates* between versions, which is different from encapsulating.
   - (d) Traversing: just means passing through; it is not the name of this technique.

   **Remember for the exam**

   | IPv4 to IPv6 transition method | Idea |
   |---|---|
   | Dual stack | Device runs IPv4 and IPv6 together |
   | Tunneling | One version's packet carried inside the other's |
   | Header translation (NAT-PT / NAT64) | Header converted from one version to the other |

   - Tunnel examples: 6to4, Teredo, ISATAP, GRE, 6in4.
   - When IPv6 rides inside IPv4, the IPv4 header's protocol field is **41**.

   </blockquote>
   </details>

9. **How many bits of IPv6 address?** *[BREB Assistant Programmer 2023 CMPCT 31 (ET: N/A)]*  
   (a) 128  
   (b) 32  
   (c) 12  
   (d) 48

   answer: a — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 128.** An IPv6 address is 128 bits long.

   IPv6 writes these 128 bits as 8 groups of 16 bits, each group shown as 4 hexadecimal digits and separated by colons. 8 x 16 = 128. This gives $2^{128}$ addresses, enough for every device on Earth many times over.

   **Why the other options are wrong**

   - (b) 32: size of an IPv4 address.
   - (c) 12: not the size of any common network address.
   - (d) 48: size of a MAC (Ethernet hardware) address.

   **Remember for the exam**

   - IPv4 = **32 bits** (4 bytes), dotted decimal, e.g. `192.168.0.1`.
   - IPv6 = **128 bits** (16 bytes), 8 groups of 16 bits in hexadecimal, separated by colons.
   - Number of IPv6 addresses: $2^{128} \approx 3.4 \times 10^{38}$.
   - Shortening rules: drop leading zeros in a group; replace one run of all-zero groups with `::` (only once).
   - IPv6 header is a fixed **40 bytes**; IPv4 header is 20 to 60 bytes.
   - IPv6 has unicast, multicast and anycast, but **no broadcast**.
   - MAC address = 48 bits; IPv4 = 32 bits; IPv6 = 128 bits.

   </blockquote>
   </details>

10. **How many bits in IPv6?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 CMPCT 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 CMPCT 181 (ET: N/A)]*  
   a) 32  
   b) 64  
   c)128  
   d) 156

   answer: c — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c) 128.** IPv6 uses 128-bit addresses.

   The 128 bits are shown as 8 groups of 4 hexadecimal digits (16 bits per group) separated by colons. A typical address is split in half: the first 64 bits are the network prefix and the last 64 bits are the interface ID.

   **Why the other options are wrong**

   - a) 32: IPv4 address size.
   - b) 64: only half of an IPv6 address (the prefix or the interface ID).
   - d) 156: not a real address size.

   **Remember for the exam**

   - IPv4 = **32 bits** (4 bytes), dotted decimal, e.g. `192.168.0.1`.
   - IPv6 = **128 bits** (16 bytes), 8 groups of 16 bits in hexadecimal, separated by colons.
   - Number of IPv6 addresses: $2^{128} \approx 3.4 \times 10^{38}$.
   - Shortening rules: drop leading zeros in a group; replace one run of all-zero groups with `::` (only once).
   - IPv6 header is a fixed **40 bytes**; IPv4 header is 20 to 60 bytes.
   - IPv6 has unicast, multicast and anycast, but **no broadcast**.
   - MAC address = 48 bits; IPv4 = 32 bits; IPv6 = 128 bits.

   </blockquote>
   </details>

11. **An IPv6 basic header is fixed as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 935]*  
   (a) 32 bytes long  
   (b) 40 bytes long  
   (c) 64 bits long  
   (d) 128-bit long

   answer: b — 40 bytes long  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 40 bytes long.** The IPv6 base header (also called the fixed header) always has the same size: 40 bytes, which is 320 bits.

   In IPv4 the header size changes from 20 to 60 bytes, because optional fields can be added inside it. IPv6 removed this. The base header now has only eight fixed fields, so routers can read it quickly. Anything optional goes into separate **extension headers** that come after the base header. Let us add up the fields:

   - Version 4 bits + Traffic Class 8 bits + Flow Label 20 bits = 32 bits
   - Payload Length 16 + Next Header 8 + Hop Limit 8 = 32 bits
   - Source Address 128 bits + Destination Address 128 bits = 256 bits
   - Total = 32 + 32 + 256 = 320 bits = **40 bytes**

   ![IPv6 header format showing Version, Traffic Class, Flow Label, Payload Length, Next Header, Hop Limit, Source Address and Destination Address fields, followed by extension headers](images/computer-networks-ipv6-header-format.png)
   *Figure: IPv6 fixed header and extension headers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 32 bytes:** too small; the two addresses alone take 32 bytes.
   - **(c) 64 bits:** that is only 8 bytes, far too small.
   - **(d) 128 bits:** that is the size of one IPv6 *address*, not the header.

   **Remember for the exam:**
   - IPv4 header: 20 bytes minimum, 60 bytes maximum. IPv6 base header: fixed 40 bytes.
   - IPv6 has **no header checksum** and **Hop Limit** replaces IPv4's TTL.
   - **Next Header** (8 bits) tells which extension header or upper-layer protocol (TCP/UDP) comes next.
   - **Payload Length** is 16 bits, so normal payload is up to 65,535 bytes; bigger "jumbograms" use the Jumbo Payload option.

   </blockquote>
   </details>

12. **How many bit addresses of IPv6 version?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 CMPCT 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: D — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) 128.** An IPv6 address is 128 bits long.

   IPv4 addresses are only 32 bits, which gives about 4.3 billion addresses. That is not enough for today's phones, computers and smart devices. IPv6 was designed to fix this, so it uses 128 bits. That gives $2^{128}$ addresses, a number so large that every device on Earth can have its own public address.

   An IPv6 address is written as 8 groups of 4 hexadecimal (base-16) digits, for example `2001:0db8:0000:0000:0000:0000:0000:0001`. Each hex digit stands for 4 bits, so each group is 16 bits, and 8 × 16 = 128 bits.

   **Why the other options are wrong:**
   - **A) 24:** no IP version uses 24-bit addresses.
   - **B) 32:** that is the IPv4 address size.
   - **C) 64:** that is only the usual *interface ID* (host part) of an IPv6 address, not the whole address.

   **Remember for the exam:**

   | Item | IPv4 | IPv6 |
   |---|---|---|
   | Address size | 32 bits (4 bytes) | 128 bits (16 bytes) |
   | Written as | dotted decimal, e.g. `192.168.1.1` | 8 groups of 4 hex digits separated by `:` |
   | Number of addresses | $2^{32}$ ≈ 4.3 billion | $2^{128}$ ≈ 3.4 × 10^38 |
   | Base header | 20–60 bytes (variable) | 40 bytes (fixed) |
   | Header checksum | yes | no |
   | Broadcast | yes | no (uses multicast and anycast) |

   - Each hex digit = 4 bits, so one group = 16 bits, and 8 groups × 16 = 128 bits.
   - `::` can replace one run of all-zero groups, e.g. `2001:db8::1`. It may be used only once in an address.

   </blockquote>
   </details>

13. **একটি IPv6 address এর দৈর্ঘ্য কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 187 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 483]*  
   A) 32 bits  
   B) 128 bits  
   C) 64 bits  
   D) 256 bits

   answer: B — 128 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) 128 bits.** The length of an IPv6 address is 128 bits, which is 16 bytes.

   IPv6 (Internet Protocol version 6) is the newer version of IP. It was made because the 32-bit IPv4 address space was running out. By using 128 bits, IPv6 offers about $3.4 \times 10^{38}$ addresses. A typical IPv6 address is split into a 64-bit network prefix and a 64-bit interface ID (the part that names one device).

   **Why the other options are wrong:**
   - **A) 32 bits:** this is the IPv4 address length.
   - **C) 64 bits:** this is only half of an IPv6 address (the prefix or the interface ID).
   - **D) 256 bits:** no IP version uses 256-bit addresses.

   **Remember for the exam:**

   | Item | IPv4 | IPv6 |
   |---|---|---|
   | Address size | 32 bits (4 bytes) | 128 bits (16 bytes) |
   | Written as | dotted decimal, e.g. `192.168.1.1` | 8 groups of 4 hex digits separated by `:` |
   | Number of addresses | $2^{32}$ ≈ 4.3 billion | $2^{128}$ ≈ 3.4 × 10^38 |
   | Base header | 20–60 bytes (variable) | 40 bytes (fixed) |
   | Header checksum | yes | no |
   | Broadcast | yes | no (uses multicast and anycast) |

   - Each hex digit = 4 bits, so one group = 16 bits, and 8 groups × 16 = 128 bits.
   - `::` can replace one run of all-zero groups, e.g. `2001:db8::1`. It may be used only once in an address.

   </blockquote>
   </details>

14. **How many bits are in an IPv6 address?** *[Combined Bank Officer (IT) 2020 NPU PreliAna 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 NPU PreliAna 999]*  
   (a) 24  
   (b) 32  
   (c) 64  
   (d) 128

   answer: d — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 128.** Every IPv6 address has 128 bits.

   An address is the number that names a device on a network. IPv4 used 32 bits, so it could name only about 4.3 billion devices, and it ran out. IPv6 uses 128 bits, which is four times as many bits and gives $2^{128}$ addresses. To make such a long number readable, it is written in hexadecimal as 8 groups of 16 bits each, separated by colons.

   **Why the other options are wrong:**
   - **(a) 24:** not the size of any IP address.
   - **(b) 32:** this is IPv4, not IPv6.
   - **(c) 64:** this is only the usual host part (interface ID) of an IPv6 address.

   **Remember for the exam:**

   | Item | IPv4 | IPv6 |
   |---|---|---|
   | Address size | 32 bits (4 bytes) | 128 bits (16 bytes) |
   | Written as | dotted decimal, e.g. `192.168.1.1` | 8 groups of 4 hex digits separated by `:` |
   | Number of addresses | $2^{32}$ ≈ 4.3 billion | $2^{128}$ ≈ 3.4 × 10^38 |
   | Base header | 20–60 bytes (variable) | 40 bytes (fixed) |
   | Header checksum | yes | no |
   | Broadcast | yes | no (uses multicast and anycast) |

   - Each hex digit = 4 bits, so one group = 16 bits, and 8 groups × 16 = 128 bits.
   - `::` can replace one run of all-zero groups, e.g. `2001:db8::1`. It may be used only once in an address.

   </blockquote>
   </details>

15. **How many bits are there in an IPv6 address?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 NPU PreliAna 992]*  
   (a) 32  
   (b) 64  
   (c) 128  
   (d) 156

   answer: c — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 128.** An IPv6 address is 128 bits long.

   IPv6 was created because IPv4's 32-bit addresses were almost used up. With 128 bits, the number of possible addresses is $2^{128}$, which is about 340 undecillion. The address is shown as 8 groups of 4 hex digits, for example `fe80:0000:0000:0000:0202:b3ff:fe1e:8329`. Since one hex digit is 4 bits, each group is 16 bits and the whole address is 8 × 16 = 128 bits.

   **Why the other options are wrong:**
   - **(a) 32:** this is the IPv4 address size.
   - **(b) 64:** this is just the interface ID part of an IPv6 address.
   - **(d) 156:** not a real address size; it is a distractor.

   **Remember for the exam:**

   | Item | IPv4 | IPv6 |
   |---|---|---|
   | Address size | 32 bits (4 bytes) | 128 bits (16 bytes) |
   | Written as | dotted decimal, e.g. `192.168.1.1` | 8 groups of 4 hex digits separated by `:` |
   | Number of addresses | $2^{32}$ ≈ 4.3 billion | $2^{128}$ ≈ 3.4 × 10^38 |
   | Base header | 20–60 bytes (variable) | 40 bytes (fixed) |
   | Header checksum | yes | no |
   | Broadcast | yes | no (uses multicast and anycast) |

   - Each hex digit = 4 bits, so one group = 16 bits, and 8 groups × 16 = 128 bits.
   - `::` can replace one run of all-zero groups, e.g. `2001:db8::1`. It may be used only once in an address.

   </blockquote>
   </details>

16. **How long is an IPv6 address?** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 192 (ET: N/A)]*  
   (a) 32-bits  
   (b) 128-byts  
   (c) 64-bits  
   (d) 128-bits

   answer: d — 128-bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 128-bits.** An IPv6 address is 128 bits (16 bytes) long.

   The unit matters here. IPv6 addresses are counted in **bits**, not bytes. 128 bits is the same as 16 bytes, because 1 byte = 8 bits. IPv4 addresses, in comparison, are 32 bits (4 bytes).

   **Why the other options are wrong:**
   - **(a) 32-bits:** this is the IPv4 address length.
   - **(b) 128-bytes:** wrong unit; 128 bytes would be 1024 bits, eight times too long. The real size is 128 *bits* = 16 bytes.
   - **(c) 64-bits:** only the interface ID (host part) of an IPv6 address.

   **Remember for the exam:**

   | Item | IPv4 | IPv6 |
   |---|---|---|
   | Address size | 32 bits (4 bytes) | 128 bits (16 bytes) |
   | Written as | dotted decimal, e.g. `192.168.1.1` | 8 groups of 4 hex digits separated by `:` |
   | Number of addresses | $2^{32}$ ≈ 4.3 billion | $2^{128}$ ≈ 3.4 × 10^38 |
   | Base header | 20–60 bytes (variable) | 40 bytes (fixed) |
   | Header checksum | yes | no |
   | Broadcast | yes | no (uses multicast and anycast) |

   - Each hex digit = 4 bits, so one group = 16 bits, and 8 groups × 16 = 128 bits.
   - `::` can replace one run of all-zero groups, e.g. `2001:db8::1`. It may be used only once in an address.

   </blockquote>
   </details>

17. **What is not the advantage of IPv6 over IPv4?** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 210 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 CMPCT 251 (ET: N/A)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 484], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1009]*  
   A) longer address  
   B) Classification of traffic  
   C) More real IP addresses  
   D) Jumbo Payload

   answer: A — longer address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) longer address.** A longer address by itself is just a design change, not a benefit. The benefit is what it gives you: many more real (public) IP addresses, which is already option C.

   IPv6 brought several real improvements over IPv4:
   - **More real IP addresses:** 128-bit addresses give $2^{128}$ addresses, so devices do not have to hide behind NAT (Network Address Translation, which lets many devices share one public address).
   - **Classification of traffic:** the 8-bit *Traffic Class* field and the 20-bit *Flow Label* field let routers mark and treat packets of the same flow (for example a video call) in a special way, which helps quality of service.
   - **Jumbo payload:** a normal IPv6 payload can be up to 65,535 bytes. The Jumbo Payload option (in the Hop-by-Hop extension header) allows much bigger packets, called jumbograms, up to about 4 GB.

   A longer address, on the other hand, makes every header bigger (the IPv6 base header is 40 bytes, of which 32 bytes are the two addresses) and makes addresses harder to write and remember. So "longer address" is the cost of the change, not the advantage.

   **Why the other options are wrong:**
   - **B) Classification of traffic:** this is an advantage (Traffic Class and Flow Label fields).
   - **C) More real IP addresses:** this is the main advantage of IPv6.
   - **D) Jumbo Payload:** this is an advantage; IPv4 has no way to carry packets above 65,535 bytes.

   **Remember for the exam:**
   - IPv6 advantages: larger address space, simpler fixed 40-byte header, no header checksum, extension headers, flow labelling, built-in IPsec support, auto-configuration (SLAAC), no broadcast.
   - IPv6 has no fragmentation by routers; only the sender fragments.
   - IPv6 address types: unicast, multicast, anycast (no broadcast).

   </blockquote>
   </details>

18. **Which of the following is the number of bits used for IPv6?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. 128  
   b. 32  
   c. 64  
   d. 256

   answer: a — 128  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. 128.** IPv6 uses 128 bits for each address.

   IPv6 is the newer Internet Protocol. Its main reason for existing is address space. IPv4's 32 bits give about 4.3 billion addresses, which ran out. IPv6's 128 bits give $2^{128}$ addresses. The address is written in hexadecimal as 8 groups of 16 bits, separated by colons.

   **Why the other options are wrong:**
   - **b. 32:** this is the IPv4 address size.
   - **c. 64:** only the interface ID part of an IPv6 address.
   - **d. 256:** not used by any IP version.

   **Remember for the exam:**

   | Item | IPv4 | IPv6 |
   |---|---|---|
   | Address size | 32 bits (4 bytes) | 128 bits (16 bytes) |
   | Written as | dotted decimal, e.g. `192.168.1.1` | 8 groups of 4 hex digits separated by `:` |
   | Number of addresses | $2^{32}$ ≈ 4.3 billion | $2^{128}$ ≈ 3.4 × 10^38 |
   | Base header | 20–60 bytes (variable) | 40 bytes (fixed) |
   | Header checksum | yes | no |
   | Broadcast | yes | no (uses multicast and anycast) |

   - Each hex digit = 4 bits, so one group = 16 bits, and 8 groups × 16 = 128 bits.
   - `::` can replace one run of all-zero groups, e.g. `2001:db8::1`. It may be used only once in an address.

   </blockquote>
   </details>

19. **Which protocol performs the function of ARP in IPv6?** *[Bangladesh Bank Assistant Director (ICT) 2026]*  
   A. DHCPv6 (DHCP for IPv6)  
   B. NDP (Neighbor Discovery Protocol)  
   C. RARP (Reverse Address Resolution Protocol)  
   D. MLD (Multicast Listener Discovery)

   answer: B — NDP (Neighbor Discovery Protocol)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) NDP (Neighbor Discovery Protocol).** In IPv6 there is no ARP. NDP, defined in RFC 4861, finds the MAC (link-layer) address of a neighbour using ICMPv6 Neighbor Solicitation and Neighbor Advertisement messages.

   In IPv4, ARP (Address Resolution Protocol) asks "Who has IP 192.168.1.5? Tell me your MAC address" by *broadcasting* to every device on the LAN. IPv6 has no broadcast at all. Instead, NDP sends a **Neighbor Solicitation** (ICMPv6 type 135) to a special *solicited-node multicast* address, so only the device that may own that IP pays attention. The owner answers with a **Neighbor Advertisement** (ICMPv6 type 136) that carries its MAC address. Think of it as calling one person by name in a hall instead of shouting at the whole crowd.

   NDP does more than ARP. It also replaces IPv4's router discovery and ICMP redirect, and adds new jobs:
   - **Router discovery** – hosts find routers on the link.
   - **Prefix discovery** – hosts learn the network prefix, needed for SLAAC (Stateless Address Autoconfiguration, where a device builds its own IPv6 address).
   - **Duplicate Address Detection (DAD)** – checks that no one else already uses an address.
   - **Neighbor Unreachability Detection (NUD)** – checks that a cached neighbour is still reachable.
   - **Redirect** – a router tells a host about a better next hop.

   **Why the other options are wrong:**
   - **A) DHCPv6 (DHCP for IPv6)** – hands out IPv6 addresses and settings (DNS server etc.). It uses UDP port 546 (client) and 547 (server). It does not map IP to MAC.
   - **C) RARP (Reverse Address Resolution Protocol)** – an old IPv4 protocol (RFC 903) that did the opposite: MAC to IP. It is obsolete, replaced by BOOTP and DHCP.
   - **D) MLD (Multicast Listener Discovery)** – lets IPv6 hosts tell routers which multicast groups they want to join. It is the IPv6 version of IGMP, not of ARP.

   **Remember for the exam**

   | ICMPv6 type | NDP message | Sent by | IPv4 equivalent |
   |---|---|---|---|
   | 133 | Router Solicitation (RS) | Host | ICMP router discovery |
   | 134 | Router Advertisement (RA) | Router | ICMP router discovery |
   | 135 | Neighbor Solicitation (NS) | Any node | ARP request |
   | 136 | Neighbor Advertisement (NA) | Any node | ARP reply |
   | 137 | Redirect | Router | ICMP redirect |

   | IPv4 | IPv6 replacement |
   |---|---|
   | ARP | NDP (NS/NA) |
   | IGMP | MLD |
   | ICMP | ICMPv6 (next header 58) |
   | DHCP | DHCPv6 or SLAAC |
   | Broadcast | Multicast (IPv6 has no broadcast) |

   - NDP works over **ICMPv6**, so it sits at the network layer.
   - The IPv6 "ARP cache" is called the **neighbor cache** (`ip -6 neigh` on Linux, `netsh interface ipv6 show neighbors` on Windows).
   - Solicited-node multicast address prefix: `ff02::1:ff00:0/104`.
   - Security add-on for NDP: **SEND** (Secure Neighbor Discovery, RFC 3971).

   </blockquote>
   </details>

## Routing Protocols (19)

1. **In telecommunications, what does BGP stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 783]*  
   (a) Basic Gateway Protocol  
   (b) Border Gateway Protocol  
   (c) Broadband Gateway Path  
   (d) Binary Grouping Protocol

   answer: b — Border Gateway Protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Border Gateway Protocol.** BGP is the routing protocol that connects the big independent networks of the Internet to each other.

   The Internet is not one network. It is made of thousands of **autonomous systems (AS)**. An AS is a group of networks run by one organisation, such as an ISP, a large bank or a university. Inside an AS, routers use an *interior* protocol like OSPF or RIP. Between two ASes, the routers on the border use **BGP** to tell each other which IP prefixes they can reach. That is why it is called the *Border* Gateway Protocol: it runs on the gateway routers at the border of an AS.

   ![Two autonomous systems whose border routers share routing information using BGP](images/computer-networks-ebgp-between-autonomous-systems.png)
   *Figure: Border routers of two autonomous systems exchanging routes with BGP. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Basic Gateway Protocol: no such standard protocol.
   - (c) Broadband Gateway Path: not a protocol name.
   - (d) Binary Grouping Protocol: made-up name.

   **Remember for the exam**

   - BGP is an **Exterior Gateway Protocol (EGP)** and an **inter-domain** protocol.
   - It is a **path-vector** protocol: each route carries the list of ASes it passed through (the AS-path).
   - BGP runs over **TCP port 179**.
   - **eBGP** = between routers of different ASes; **iBGP** = between routers inside the same AS.
   - Current version is BGP-4. It is often called "the protocol that runs the Internet".

   </blockquote>
   </details>

2. **Which routing algorithm is associated with RIP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 787]*  
   (a) Link-state  
   (b) Distance-vector  
   (c) Path-vector  
   (d) Flooding only

   answer: b — Distance-vector  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Distance-vector.** RIP (Routing Information Protocol) is the classic distance-vector routing protocol and uses the Bellman-Ford algorithm.

   In **distance-vector** routing, each router keeps a table that says "to reach network X, the distance is D and the next router is N". Every 30 seconds a RIP router sends its whole table to its direct neighbours. Each neighbour adds the cost of the link and keeps the shortest distance it hears about. This rule is the **Bellman-Ford** equation: my distance to Y = minimum over neighbours v of (cost to v + v's distance to Y). The router never sees the full map of the network; it only trusts what its neighbours tell it ("routing by rumour").

   **Why the other options are wrong**

   - (a) Link-state: used by OSPF and IS-IS, where every router learns the whole map and runs Dijkstra.
   - (c) Path-vector: used by BGP, which carries the full list of autonomous systems in each route.
   - (d) Flooding only: flooding sends a packet out of every link; it is not RIP's algorithm.

   **Remember for the exam**

   | Protocol | Type | Algorithm | Metric | Scope |
   |---|---|---|---|---|
   | RIP | Distance-vector | Bellman-Ford | Hop count (max 15) | Interior (inside one AS) |
   | OSPF | Link-state | Dijkstra (SPF) | Cost (from bandwidth) | Interior (inside one AS) |
   | EIGRP | Advanced distance-vector (hybrid) | DUAL | Bandwidth + delay | Interior (Cisco) |
   | BGP | Path-vector | Best-path selection by attributes | AS-path and other attributes | Exterior (between ASes) |

   - RIP update timer: 30 seconds; hop count 16 = unreachable.
   - RIPv1 is classful and broadcasts; RIPv2 is classless and multicasts to 224.0.0.9; RIPng is for IPv6.

   </blockquote>
   </details>

3. **Which routing protocol uses link-state information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 789]*  
   (a) RIP  
   (b) OSPF  
   (c) ARP  
   (d) DHCP

   answer: b — OSPF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) OSPF.** OSPF (Open Shortest Path First) is a link-state routing protocol.

   In **link-state** routing, every router describes its own links (which neighbours it has and the cost of each link) in a small message called a **Link State Advertisement (LSA)**. These LSAs are flooded to all routers in the area. So every router builds the same complete map of the network, called the **link-state database (LSDB)**. Then each router runs **Dijkstra's Shortest Path First (SPF)** algorithm on this map to find the best path to every network. Because each router sees the whole map, OSPF converges fast and does not suffer from the count-to-infinity problem.

   ![OSPF network divided into Area 0 backbone, Area 1 and Area 2, with ABR and ASBR routers marked](images/computer-networks-ospf-areas-abr-asbr.webp)
   *Figure: OSPF areas. Area 0 is the backbone; ABRs join other areas to it. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) RIP: a distance-vector protocol, not link-state.
   - (c) ARP: maps an IP address to a MAC address; it is not a routing protocol.
   - (d) DHCP: gives IP addresses to hosts automatically; not a routing protocol.

   **Remember for the exam**

   - OSPF metric = **cost**, normally reference bandwidth (100 Mbps) / interface bandwidth.
   - OSPF administrative distance = **110** (RIP = 120, eBGP = 20).
   - Multicast addresses: 224.0.0.5 (all OSPF routers), 224.0.0.6 (DR/BDR).
   - **Area 0** is the backbone; every other area must connect to it.
   - OSPF sends **triggered** updates (only when something changes), not periodic full tables like RIP.
   - Other link-state protocol: IS-IS.

   </blockquote>
   </details>

4. **The outcome of Dijkstra’s calculation is used to populate the ______** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 NPU PreliAna 791], [NPU PreliAna 493]*  
   (a) Topology table  
   (b) Routing table  
   (c) Neighbor table  
   (d) Adjacency table

   answer: b — Routing table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Routing table.** In OSPF, the best paths found by Dijkstra's algorithm are written into the routing table, which the router then uses to forward packets.

   An OSPF router keeps **three tables**:

   | Table | What it holds | How it is filled |
   |---|---|---|
   | Neighbor table (adjacency database) | Directly connected OSPF neighbours | Hello packets |
   | Topology table (link-state database, LSDB) | The full map of the area | LSAs received in LSU packets |
   | Routing table (forwarding database) | The best route to every network | **Result of the SPF (Dijkstra) calculation** |

   The flow is: Hello packets build the neighbor table, then link-state updates fill the topology table, then the router runs Dijkstra on the topology table with itself as the root. This gives a *shortest-path tree*. From that tree, the router picks the next hop and total cost for each network and puts them into the **routing table**. Whenever a new LSU changes the map, SPF runs again and the routing table is updated.

   **Why the other options are wrong**

   - (a) Topology table: this is the *input* to Dijkstra, not its output.
   - (c) Neighbor table: built from Hello packets, not from SPF.
   - (d) Adjacency table: another name for the neighbor list; not filled by SPF.

   **Remember for the exam**

   - Dijkstra's algorithm = Shortest Path First (SPF).
   - Input of SPF = LSDB; output of SPF = routing table entries.
   - LSA = the advertisement; LSU = the packet that carries LSAs; LSAck = acknowledgement.
   - OSPF packet types: Hello, DBD, LSR, LSU, LSAck.

   </blockquote>
   </details>

5. **Which Routing Protocol Uses Hop Count as a Metric?** *[NPU PreliAna clouditorg exam], [Senior Officer (IT) 2026 NPU PreliAna 467], [Senior Officer (IT) 2026 NPU PreliAna 481], [Combined Bank Senior Officer (IT) 22.05.2026 NPU PreliAna 823]*  
   (a) OSPF  
   (b) RIP  
   (c) BGP  
   (d) EIGRP

   answer: b — RIP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RIP.** RIP measures a route by its **hop count**, the number of routers a packet must pass through.

   A *metric* is the number a routing protocol uses to compare paths; the path with the smallest metric wins. RIP's metric is very simple: each router on the way adds 1. A directly connected network has a hop count of 0 or 1 (depending on the convention), and the maximum usable value is **15**. A hop count of **16** means "infinity", i.e. the network is unreachable. This limit keeps RIP small and also stops the count-to-infinity problem from running forever. The weakness: RIP ignores link speed, so it may choose a 2-hop slow link over a 3-hop fast one.

   **Why the other options are wrong**

   - (a) OSPF: metric is **cost**, based on bandwidth.
   - (c) BGP: chooses paths using **path attributes** (weight, local preference, AS-path length, etc.).
   - (d) EIGRP: uses a composite metric, by default **bandwidth and delay**.

   **Remember for the exam**

   | Protocol | Metric |
   |---|---|
   | RIP | Hop count (max 15, 16 = unreachable) |
   | OSPF | Cost (reference bandwidth / interface bandwidth) |
   | EIGRP | Bandwidth + delay (also load, reliability optional) |
   | IS-IS | Cost (default 10 per link) |
   | BGP | Path attributes, e.g. shortest AS-path |

   - RIP sends full table every **30 s**; uses **UDP port 520**.

   </blockquote>
   </details>

6. **Which of the following pairs is an example of intra-domain routing protocols?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 CMPCT 24 (ET: BIBM)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 914], [BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 45 (ET: N/A)]*  
   (a) ALOHA, RIP  
   (b) OSPF, RIP  
   (c) RIP, FTP  
   (d) BGP, SMTP

   answer: b — OSPF, RIP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) OSPF, RIP.** Both OSPF and RIP are **intra-domain** routing protocols, which means they route packets inside one autonomous system.

   A **domain** (also called an *autonomous system*, AS) is a network under one administration, for example one ISP or one company. Routing inside one AS is **intra-domain** routing, and its protocols are called **Interior Gateway Protocols (IGP)**. Routing *between* different ASes is **inter-domain** routing, done by an **Exterior Gateway Protocol (EGP)**. The Internet uses only one EGP today: BGP. OSPF (link-state) and RIP (distance-vector) both work inside one AS, so the pair "OSPF, RIP" is fully intra-domain.

   **Why the other options are wrong**

   - (a) ALOHA, RIP: ALOHA is a random-access MAC protocol at the data link layer, not a routing protocol.
   - (c) RIP, FTP: FTP is an application-layer file transfer protocol.
   - (d) BGP, SMTP: BGP is *inter*-domain, and SMTP is an email protocol.

   **Remember for the exam**

   | Intra-domain (IGP) | Inter-domain (EGP) |
   |---|---|
   | RIP (distance-vector) | BGP (path-vector) |
   | OSPF (link-state) | EGP (old, obsolete) |
   | IS-IS (link-state) | |
   | EIGRP / IGRP (Cisco) | |

   - IGP = inside one AS; EGP = between ASes.
   - An AS is identified by an **AS number (ASN)**.

   </blockquote>
   </details>

7. **Count-to-infinity problem occurs in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 CMPCT 56 (ET: N/A)]*  
   (ক) Distance vector routing  
   (খ) Shortest path first  
   (গ) Link state routing  
   (ঘ) Hierarchical routing

   answer: ক — Distance vector routing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Distance vector routing.** The count-to-infinity problem is a well-known weakness of distance-vector routing, such as RIP.

   In distance-vector routing a router knows only what its neighbours tell it. Good news (a new short path) spreads fast, but bad news (a broken link) spreads very slowly. Look at three routers in a line: A - B - C, each link with cost 1.

   ![Three routers A, B and C connected in a line with link cost 1 on each link](images/computer-networks-count-to-infinity-three-routers.jpg)
   *Figure: A simple A-B-C chain used to show count-to-infinity. Source: GeeksforGeeks.*

   - At first, B reaches C at cost 1 and A reaches C at cost 2 (via B).
   - Now the link B-C breaks. B no longer has a direct path to C.
   - But A still advertises "I can reach C at cost 2". B believes it and sets its cost to C = 3 via A.
   - A then hears B's 3 and updates to 4, then B to 5, and so on.

   The two routers keep increasing the cost to C step by step, "counting to infinity", and packets loop between A and B meanwhile.

   **Why the other options are wrong**

   - (খ) Shortest path first and (গ) Link state routing: these are the same idea (OSPF). Every router has the full map, so it immediately knows the link is down. No counting happens.
   - (ঘ) Hierarchical routing: it splits a large network into regions to shrink tables; it is not the source of this problem.

   **Remember for the exam**

   - Fixes: **maximum hop count** (RIP: 16 = infinity), **split horizon** (do not advertise a route back to the neighbour you learned it from), **route poisoning** (advertise a dead route with infinite cost), **poison reverse**, **hold-down timers**, **triggered updates**.
   - Split horizon fails in loops of three or more routers.
   - Link-state routing has a different issue: it needs more memory and CPU.

   </blockquote>
   </details>

8. **Which of following statements is connected with managed switch?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 48 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 916]*  
   (ক) It can configure each port differently and make VLAN  
   (খ) It can manage traffic like a router  
   (গ) It can ensure transport layer security  
   (ঘ) None of the above

   answer: ক — It can configure each port differently and make VLAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) It can configure each port differently and make VLAN.** A managed switch lets the network admin log in and control each port, including grouping ports into VLANs.

   A switch is a layer-2 device that forwards Ethernet frames using MAC addresses. An **unmanaged switch** is plug-and-play: it has no settings, and all its ports belong to one big LAN. A **managed switch** has a configuration interface (console, web page, SSH or SNMP). With it, the admin can set the speed, duplex and security of each port, and create **VLANs** (Virtual LANs). A VLAN splits one physical switch into several separate logical networks, for example "Accounts" on ports 1-8 and "HR" on ports 9-16. Each VLAN is its own broadcast domain. That is exactly what option (ক) describes.

   **Why the other options are wrong**

   - (খ) Routing traffic between networks is a router's (or layer-3 switch's) job, not a feature of a normal layer-2 managed switch.
   - (গ) Transport layer security (TLS) works at the end hosts, not in a switch.
   - (ঘ) None of the above: wrong, because (ক) is correct.

   **Remember for the exam**

   | Feature | Unmanaged switch | Managed switch |
   |---|---|---|
   | Configuration | None (plug-and-play) | Full, per port |
   | VLAN / trunking (802.1Q) | No | Yes |
   | QoS, port mirroring, SNMP monitoring | No | Yes |
   | STP control, port security | No / fixed | Yes |
   | Cost | Low | Higher |

   - A **smart switch** sits in between: a few managed features through a simple web page.

   </blockquote>
   </details>

9. **Which of the following pairs is an example of routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 CMPCT 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 NPU PreliAna 915]*  
   (ক) ALOHA, SMTP  
   (খ) BGP, RIP  
   (গ) OSPF, FTP  
   (ঘ) FTP, SMTP

   answer: খ — BGP, RIP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) BGP, RIP.** Both BGP and RIP are routing protocols; every other pair contains at least one protocol that does not do routing.

   A **routing protocol** lets routers share information about which networks they can reach, so each router can fill its routing table automatically. RIP is an *interior* distance-vector protocol used inside one autonomous system. BGP is an *exterior* path-vector protocol used between autonomous systems on the Internet. Different scopes, but both are routing protocols, so the pair is correct.

   **Why the other options are wrong**

   - (ক) ALOHA, SMTP: ALOHA is a medium access (MAC) protocol; SMTP sends email.
   - (গ) OSPF, FTP: OSPF is a routing protocol, but FTP is a file-transfer protocol.
   - (ঘ) FTP, SMTP: both are application-layer protocols.

   **Remember for the exam**

   - **Routing protocols:** RIP, OSPF, IS-IS, EIGRP, IGRP, BGP.
   - **Routed (routable) protocols:** IP (IPv4/IPv6), the protocols whose packets are carried. Do not mix up "routing" and "routed".
   - **Not routing:** ARP, DHCP, DNS, FTP, SMTP, HTTP, ALOHA, CSMA/CD.
   - Interior (IGP): RIP, OSPF, IS-IS, EIGRP. Exterior (EGP): BGP.

   </blockquote>
   </details>

10. **In a comparatively small organization if you want data forwarding among departments based on IP address which one of the following will be a better bet for networking?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 CMPCT 115 (ET: N/A)]*  
   a) Using Layer-3 routers  
   b) Using Layer-3 switches  
   c) Using Unmanaged switches  
   d) Combining a and b

   answer: b — Using Layer-3 switches  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b) Using Layer-3 switches.** For IP-based forwarding between departments inside one small organisation, a layer-3 switch gives routing at switch speed and at a lower cost than a router.

   Each department is usually put in its own **VLAN** (its own IP subnet). Traffic between two VLANs needs a layer-3 device, because it must be forwarded by IP address. A **layer-3 switch** (multilayer switch) is a switch that can also route. It routes between VLANs in special hardware chips (ASICs), so it is very fast, it has many ports, and it is cheaper than buying a router plus a switch. A router does routing mostly in software and is best for connecting to the WAN or Internet, with features like NAT, VPN and firewall.

   ![A layer-3 switch connecting PC1 and PC2 in VLAN 10 with PC3 and PC4 in VLAN 20](images/computer-networks-layer-3-switch-inter-vlan.webp)
   *Figure: A layer-3 switch routing between VLAN 10 and VLAN 20. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - a) Layer-3 routers: they work, but are slower and costlier for traffic inside one building.
   - c) Unmanaged switches: layer 2 only; they cannot forward by IP address or make VLANs.
   - d) Combining a and b: unnecessary for a small organisation; the question asks for the *better bet*, which is the layer-3 switch (a router is only needed at the Internet edge).

   **Remember for the exam**

   | Point | Router | Layer-3 switch |
   |---|---|---|
   | Forwarding | Mostly software | Hardware (ASIC) |
   | Speed / latency | Slower | Faster (wire speed) |
   | Best use | WAN, Internet edge | Inter-VLAN routing inside LAN |
   | NAT, VPN, firewall | Yes | Usually no |
   | Cost per port | Higher | Lower |

   - Inter-VLAN routing methods: router-on-a-stick (one router + trunk) or SVI on a layer-3 switch.

   </blockquote>
   </details>

11. **Distance vector routing algorithm is a dynamic routing algorithm. The routing tables in distance vector routing algorithm are updated ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 CMPCT 77 (ET: N/A)]*  
   a. automatically  
   b. by server  
   c. with back up database  
   d. by exchanging information with neighbor nodes

   answer: d — by exchanging information with neighbor nodes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d. by exchanging information with neighbor nodes.** In distance-vector routing, each router updates its table using the tables it receives from its directly connected neighbours.

   Every router starts knowing only the cost of its own links. It sends its "distance vector" (its list of distances to every destination) to each neighbour. When a router receives a neighbour's vector, it applies the **Bellman-Ford** rule:

   $D_x(y) = \min_v \{ c(x,v) + D_v(y) \}$

   In words: my cost to Y is the smallest of (link cost to neighbour v + v's cost to Y). If a shorter path appears, the router updates its table and tells its neighbours again. This repeats until no table changes; this state is called **convergence**.

   ![Three routers X, Y and Z with link costs 1, 2 and 5, each showing its initial distance table](images/computer-networks-distance-vector-three-routers-initial-tables.jpg)
   *Figure: Initial tables. X reaches Z directly at cost 5, but after hearing from Y it finds X-Y-Z costs 1 + 2 = 3. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - a. "Automatically" is vague. Updates are automatic, but the specific mechanism asked for is neighbour exchange.
   - b. There is no central server; distance-vector routing is fully distributed.
   - c. A backup database plays no part in the update.

   **Remember for the exam**

   - Distance-vector: share **whole table** with **neighbours only**, **periodically** (RIP: every 30 s).
   - Link-state: share **own link info** with **all routers** (flooding), on **change** only.
   - Distance-vector suffers from **count-to-infinity**; link-state does not.
   - Example protocols: RIP, IGRP (distance-vector); OSPF, IS-IS (link-state).

   </blockquote>
   </details>

12. **কোন Routing Protocol এ Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 CMPCT 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 CMPCT 196 (ET: N/A)], [BPSC Assistant Programmer 2020 NPU PreliAna 123]*  
   A) ARP  
   B) OSPF  
   C) RIP  
   D) IGRP

   answer: B — OSPF  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: B) OSPF.** OSPF (Open Shortest Path First) uses Dijkstra's algorithm, also called the *Shortest Path First* (SPF) algorithm; the name of the protocol comes from it.

   OSPF is a **link-state** protocol. Each router floods information about its own links to all routers in the area, so every router has the same full map of the network (the link-state database). Each router then runs **Dijkstra's algorithm** on this map, with itself as the starting point. Dijkstra repeatedly picks the closest node not yet finalised and updates the distances of its neighbours, until it has the lowest-cost path to every network. The result is a shortest-path tree, and the best next hops go into the routing table.

   **Why the other options are wrong**

   - A) ARP: Address Resolution Protocol maps IP addresses to MAC addresses. It does not compute routes.
   - C) RIP: a distance-vector protocol that uses the **Bellman-Ford** algorithm.
   - D) IGRP: Cisco's old distance-vector protocol, also Bellman-Ford based.

   **Remember for the exam**

   | Algorithm | Used by | Type |
   |---|---|---|
   | Dijkstra (SPF) | OSPF, IS-IS | Link-state |
   | Bellman-Ford | RIP, IGRP | Distance-vector |
   | DUAL | EIGRP | Advanced distance-vector |
   | Path-vector | BGP | Inter-domain |

   - Dijkstra does not work with negative edge weights; Bellman-Ford does.
   - OSPF metric = cost; RIP metric = hop count.

   </blockquote>
   </details>

13. **Routing is clearly the major issue for:** *[BPSC Assistant Maintenance Engineer 2019 CMPCT 190 (ET: N/A)]*  
   (a) Transport layer  
   (b) Network layer  
   (c) Data-link layer  
   (d) Physical layer

   answer: b — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Network layer.** Routing, which means choosing the path a packet takes from the source network to the destination network, is the main job of the network layer (layer 3 of the OSI model).

   The network layer moves packets from one host to another host that may sit on a completely different network, through many routers. To do this it needs **logical addressing** (IP addresses) and **routing**: every router looks at the destination IP address and its routing table and decides the next hop. Routing protocols such as RIP, OSPF and BGP run for this layer, and the router is the layer-3 device.

   **Why the other options are wrong**

   - (a) Transport layer: gives end-to-end (process-to-process) delivery, ports, reliability and flow control (TCP/UDP). It does not choose paths.
   - (c) Data-link layer: delivers frames between two directly connected nodes using MAC addresses (hop-to-hop), not across networks.
   - (d) Physical layer: sends raw bits over the cable or radio.

   **Remember for the exam**

   | Layer | Main job | Address / unit | Device |
   |---|---|---|---|
   | Transport (4) | Process-to-process delivery | Port / segment | - |
   | Network (3) | Host-to-host delivery, **routing** | IP address / packet | Router |
   | Data link (2) | Node-to-node delivery, framing | MAC address / frame | Switch, bridge |
   | Physical (1) | Bit transmission | - / bits | Hub, repeater |

   - Network-layer protocols: IP, ICMP, IGMP, plus routing protocols.
   - **Forwarding** = moving a packet to the right output port; **routing** = building the table that forwarding uses.

   </blockquote>
   </details>

14. **Which of the following is the metric used for OSPF?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 264 (ET: N/A)]*  
   a. Latency  
   b. Cost  
   c. Bandwidth  
   d. Next hop

   answer: b — Cost  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. Cost.** OSPF chooses the path with the lowest total **cost**, where each link's cost is normally worked out from its bandwidth.

   A **metric** is the value a routing protocol uses to compare paths. In OSPF each outgoing interface has a cost. On Cisco routers the default formula is:

   $\text{Cost} = \dfrac{\text{Reference bandwidth (100 Mbps)}}{\text{Interface bandwidth}}$

   So a 10 Mbps Ethernet link costs 10, a 100 Mbps link costs 1, and a T1 (1.544 Mbps) link costs 64. The cost of a route is the sum of the costs of all links on it. Faster links get lower cost, so OSPF prefers them, unlike RIP, which only counts hops. Bandwidth is the *input* to the formula, but the metric itself is called cost. The admin can also set the cost by hand.

   **Why the other options are wrong**

   - a. Latency (delay): part of EIGRP's metric, not OSPF's.
   - c. Bandwidth: used to *calculate* the cost, but the metric OSPF compares is cost.
   - d. Next hop: the result of routing (where to send the packet), not a metric.

   **Remember for the exam**

   - Links of 100 Mbps and faster all get cost 1 by default; raise the reference bandwidth for gigabit networks.
   - RIP = hop count; OSPF = cost; EIGRP = bandwidth + delay; BGP = path attributes.
   - Equal-cost paths are kept together and used for load balancing (ECMP).

   </blockquote>
   </details>

15. **Which of the following describes a routing table that needs to be maintained manually?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 266 (ET: N/A)]*  
   a. Hop count based  
   b. Link state  
   c. Static  
   d. Dynamic

   answer: c — Static  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. Static.** In static routing the network administrator types every route into the router by hand, and must also change it by hand when the network changes.

   A **static route** is a fixed entry, for example "to reach 10.2.0.0/16, send to 192.168.1.2". The router never learns or changes it by itself. If a link fails, a static route does not reroute traffic until the admin edits it. In **dynamic routing**, routers run a routing protocol (RIP, OSPF, EIGRP, BGP) and build and update their tables automatically.

   **Why the other options are wrong**

   - a. Hop count based: describes a metric (used by RIP, a dynamic protocol), not manual maintenance.
   - b. Link state: a type of dynamic routing (OSPF), updated automatically.
   - d. Dynamic: the opposite; tables are maintained automatically by protocols.

   **Remember for the exam**

   | Point | Static routing | Dynamic routing |
   |---|---|---|
   | Configured by | Admin, manually | Routing protocol, automatically |
   | Adapts to failures | No | Yes |
   | Bandwidth / CPU overhead | None | Uses some |
   | Security | More secure (no updates exchanged) | Less, unless updates are authenticated |
   | Best for | Small or stub networks | Large, changing networks |

   - **Default route** (`0.0.0.0/0`) is a special static route used when no other route matches.
   - Administrative distance: connected 0, static 1, eBGP 20, OSPF 110, RIP 120.

   </blockquote>
   </details>

16. **How the router makes decisions for SQL server database logs?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 267 (ET: N/A)]*  
   a. Call router  
   b. Response Router  
   c. Automatic Router  
   d. Static Router

   answer: a — Call router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: a. Call router.** This question comes from Cisco's call-centre routing system (Cisco ICM / Unified Contact Center Enterprise), where the **Call Router** makes the routing decisions and those decisions are logged into a SQL Server database.

   In Cisco ICM, the central controller has two main parts. The **Call Router** is the "brain": when a customer call arrives, it runs the routing script and decides which agent or queue gets the call. The **Logger** is the database server that goes with it. The details of every routing decision made by the Call Router, plus data from the call centres, are stored in the Logger's **Microsoft SQL Server** database. The Router itself has no database of its own; it commits its data to its partner Logger. So the component that "makes decisions" whose records end up in the SQL Server database is the Call Router.

   **Why the other options are wrong**

   - b. Response Router: not a component of this system.
   - c. Automatic Router: not a component name.
   - d. Static Router: a networking term for a router with manually set routes; it has nothing to do with SQL Server logs.

   **Remember for the exam**

   - Call Router = makes routing decisions (runs routing scripts).
   - Logger = stores configuration and historical data in a SQL Server database (the central controller database).
   - Router and Logger are duplexed: Router A pairs with Logger A, Router B with Logger B.
   - Peripheral Gateway (PG) = connects the call centre's ACD/PBX to the central controller.

   </blockquote>
   </details>

17. **Which of the following routing protocols uses As-path as one of the methods to build the routing table?** *[Pubali Bank Limited Officer (IT) 2012 CMPCT 268 (ET: N/A)]*  
   a. OSPF  
   b. ISIS  
   c. BGP  
   d. EIGRP

   answer: c — BGP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: c. BGP.** BGP is a path-vector protocol, and the **AS-path** attribute is one of the main things it uses to pick routes and avoid loops.

   An **autonomous system (AS)** is a network run by one organisation, identified by an AS number. When a BGP router advertises a route to another AS, it adds its own AS number to the route's **AS-path** list. So each route carries the full list of ASes it has crossed, for example `AS 100 -> AS 200 -> AS 300`. BGP uses this list in two ways:

   - **Path selection:** if other attributes tie, the route with the **shorter AS-path** is preferred.
   - **Loop prevention:** if a router sees its own AS number already in the AS-path, it rejects the route, because accepting it would create a loop.

   **Why the other options are wrong**

   - a. OSPF: a link-state interior protocol; it uses link cost and Dijkstra, not AS-paths.
   - b. IS-IS: also a link-state interior protocol with cost metrics.
   - d. EIGRP: Cisco's interior advanced distance-vector protocol using bandwidth and delay.

   **Remember for the exam**

   - BGP best-path order (Cisco, simplified): highest **weight** -> highest **local preference** -> locally originated -> **shortest AS-path** -> lowest origin -> lowest MED -> eBGP over iBGP.
   - BGP = path-vector, inter-domain, TCP port 179.
   - Weight is Cisco-only and local to one router; local preference is shared inside the AS.

   </blockquote>
   </details>

18. **What is route poisoning?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) It sends back the protocol received from a router as a poison pill, which stops the regular updates.  
   B) It is information received from a router that can’t be sent back to the originating router.  
   C) It prevents regular update messages from reinstalling a route that has just come up.  
   D) It describes when a router sets the metric for a downed link to infinity.

   answer: D — It describes when a router sets the metric for a downed link to infinity.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: D) It describes when a router sets the metric for a downed link to infinity.** Route poisoning means a router advertises a failed route with an "infinite" metric, so every other router learns at once that the route is dead.

   **What is route poisoning?** It is a loop-prevention method used by **distance-vector** routing protocols such as RIP. When a link goes down, the router does not just stop advertising the route (which would make neighbours wait until the route times out). Instead, it actively sends an update that says "this network is now at distance infinity".

   - In RIP the maximum valid hop count is 15, so **16 = infinity** (unreachable).
   - A router that receives a route with metric 16 removes it from use. This stops the **count-to-infinity** problem and routing loops.
   - It is usually used together with **triggered updates** (send the bad news immediately) and **hold-down timers**.

   **Simple example**

   - Router A is directly connected to network 10.0.0.0. The link fails.
   - A sends to B: "10.0.0.0, hop count 16".
   - B marks 10.0.0.0 as unreachable instead of believing an old, longer path.

   **Why the other options are wrong**

   | Option | What it really describes |
   |---|---|
   | A) "poison pill" that stops regular updates | Not a real routing mechanism; poisoning does not stop regular updates. |
   | B) Information that can't be sent back to the originating router | This is **split horizon**: never advertise a route back out of the interface it was learned on. |
   | C) Prevents regular updates from reinstalling a route that has just gone down | This is the job of **hold-down timers**. (The option says "has just come up", which is also not right.) |

   **Remember for the exam**

   - Route poisoning: advertise the dead route with an infinite metric (RIP: 16).
   - Poison reverse: a router sends a poisoned route (metric infinity) back to the neighbour it learned it from; it is split horizon with poisoning.
   - Split horizon: do not send a route back where it came from.
   - Hold-down timer: for a while, ignore updates that would bring back a route that just failed.
   - All of these fix the count-to-infinity problem of distance-vector routing. Link-state protocols (OSPF) do not need them.

   *Sources: GeeksforGeeks "Route Poisoning and Count to infinity problem in Routing"; Wikipedia "Route poisoning"; TechTarget "The purpose of route poisoning in networking".*

   </blockquote>
   </details>

19. **What is the split horizon?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 (ET: N/A)]*  
   A) Information about a route should not be sent back in the direction from which the original update came  
   B) It splits the traffic when you have a large bus (horizon) physical network  
   C) It prevents regular update messages from reinstalling a route that has gone down.  
   D) It holds the regular updates from broadcasting to a downed link.

   answer: A — Information about a route should not be sent back in the direction from which the original update came  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) Information about a route should not be sent back in the direction from which the original update came.** Split horizon is a loop-prevention rule of distance-vector routing: a router never advertises a route back out of the interface (to the neighbour) it learned that route from.

   **What is split horizon?**

   Distance-vector protocols such as **RIP** and **EIGRP** learn routes "by rumour": each router only knows what its neighbours tell it. This can create a **routing loop** and the **count-to-infinity** problem.

   Simple example:

   - Router A is connected to network X. A tells router B: "I can reach X in 1 hop".
   - B stores: "X is 2 hops away, via A".
   - Now the link from A to X goes down.
   - Without split horizon, B may still tell A: "I can reach X in 2 hops". A believes it, and thinks X is 3 hops away via B.
   - A and B keep sending the packet for X to each other and keep raising the hop count (3, 4, 5 ... up to 16 in RIP). This is count-to-infinity.

   With **split horizon**, B is not allowed to send the route to X back to A, because B learned it from A. So A never hears the false "2 hops" news, and the loop does not form.

   The rule in one line: **"Never tell a neighbour about a route you learned from that same neighbour."**

   **Why the other options are wrong**

   - **B) It splits the traffic on a large bus (horizon) network:** wrong. Split horizon does not split or balance traffic, and it has nothing to do with a bus topology. The word "horizon" is only a name.
   - **C) It prevents regular update messages from reinstalling a route that has gone down:** this describes the **hold-down timer**. After a route goes down, the router puts it in hold-down and ignores ordinary updates about it for a while, so that old (bad) news does not bring the dead route back.
   - **D) It holds the regular updates from broadcasting to a downed link:** this is also a hold-down-style idea, not split horizon.

   **Loop-prevention tools in distance-vector routing**

   | Technique | What it does |
   |---|---|
   | Split horizon | Does not advertise a route back out of the interface it was learned on |
   | Poison reverse | Advertises the route back, but with an infinite metric (16 in RIP), so the neighbour will not use it |
   | Route poisoning | When a route fails, the router advertises it at once with an infinite metric (16 in RIP) |
   | Hold-down timer | For some time, ignores ordinary updates about a route that has just gone down |
   | Triggered update | Sends an update at once when something changes, without waiting for the 30-second RIP timer |
   | Maximum hop count | RIP counts to at most 15; 16 means "unreachable", so count-to-infinity stops at 16 |

   **Remember for the exam**

   - Split horizon is used by **distance-vector** protocols (RIP, EIGRP), not mainly by link-state protocols such as OSPF.
   - It stops **routing loops between two neighbouring routers**; it is not enough when the loop has three or more routers.
   - **Split horizon with poison reverse** = send the route back, but mark it as unreachable (metric 16 in RIP).
   - Hold-down timer = "do not trust ordinary updates about a dead route for a while" (option C).
   - The problem these tools fight is called **count-to-infinity**.

   </blockquote>
   </details>

## Error Detection & Correction (5)

1. **ECC is used for error detection and correction in memory. When n + 2 redundant bits are required for a data bus having a width of $2^n$ bits, what is the number of redundant bits required for a data bus having a width of 128 bits?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 874]*  
   (a) 3  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 9.** The rule given is: redundant bits = n + 2 for a bus that is $2^n$ bits wide. Since $128 = 2^7$, n = 7, and 7 + 2 = **9** redundant bits.

   ECC (Error-Correcting Code) memory usually uses a **SEC-DED** code: Single Error Correction, Double Error Detection. It is a Hamming code plus one extra overall parity bit.

   **Step 1:** Write the bus width as a power of 2: $128 = 2^7$, so n = 7.

   **Step 2:** Apply the rule: n + 2 = 7 + 2 = 9.

   **Check with the Hamming rule.** For m data bits, the Hamming code needs the smallest r with $2^r \ge m + r + 1$.
   - r = 7: $2^7 = 128$, but 128 + 7 + 1 = 136, so 7 is not enough.
   - r = 8: $2^8 = 256 \ge 128 + 8 + 1 = 137$. So r = 8.
   - SEC-DED adds 1 overall parity bit: 8 + 1 = **9**. The same answer.

   The same rule gives the well-known (72, 64) ECC memory code: 64 = $2^6$, so 6 + 2 = 8 check bits, and 64 + 8 = 72.

   **Why the other options are wrong:**
   - **(a) 3:** this mixes up the bus width with something unrelated; 3 check bits protect only 4 data bits (Hamming (7,4)).
   - **(b) 8:** this is n + 1, the Hamming SEC bits only; it misses the extra bit needed for double-error detection.
   - **(d) 10:** one bit too many.

   **Remember for the exam:**

   | Data bits | Hamming (SEC) bits | SEC-DED bits |
   |---|---|---|
   | 4 | 3 | 4 |
   | 8 | 4 | 5 |
   | 16 | 5 | 6 |
   | 32 | 6 | 7 |
   | 64 | 7 | 8 |
   | 128 | 8 | 9 |

   - Hamming parity bits sit at positions that are powers of 2 (1, 2, 4, 8, ...).
   - A Hamming code has minimum distance 3 (corrects 1 error); SEC-DED has distance 4.

   </blockquote>
   </details>

2. **Which of the following is an error-detection method where, on the sender side, the data is sent together with the remainder of the data-bit sequence divided by a specific generator polynomial, while on the receiver side, error detection is performed by checking if the received sequence is divisible by the same polynomial?** *[Combined Bank Senior Officer (IT) 23.10.2025 NPU PreliAna 872], [Combined Bank Senior Officer (IT) 17.10.2025 BTBX 212]*  
   (a) CRC  
   (b) Hamming code  
   (c) Horizontal parity check  
   (d) Vertical parity check

   answer: a — CRC  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) CRC.** CRC (Cyclic Redundancy Check) is the method that divides the data by a fixed *generator polynomial*, sends the remainder with the data, and lets the receiver check whether the received bits divide exactly by the same polynomial.

   A **generator polynomial** is just a fixed bit pattern that both sides agree on, such as $x^3 + 1$ = `1001`. CRC works like this:

   - **Sender:** if the generator has n bits, append n − 1 zeros to the data. Divide using *modulo-2 division* (division where subtraction is replaced by XOR). The n − 1 bit remainder is the **CRC**. Replace the zeros with this remainder and send.
   - **Receiver:** divide the whole received bit string by the same generator. Remainder 0 means no error was detected. A non-zero remainder means the data was damaged.

   ![CRC example: data 1010000 with generator 1001; the sender divides and gets remainder 011, the receiver divides 1010000011 and gets remainder 0000](images/computer-networks-crc-sender-receiver-division.webp)
   *Figure: CRC division at the sender and the receiver. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Hamming code:** places parity bits at positions 1, 2, 4, 8, ... and can *correct* a single-bit error; it uses no polynomial division.
   - **(c) Horizontal parity check:** adds one parity bit per row (data unit); no division.
   - **(d) Vertical parity check:** adds parity bits per column; no division.

   **Remember for the exam:**

   | Method | Idea | Strength |
   |---|---|---|
   | Simple parity (VRC) | 1 extra bit makes the count of 1s even/odd | Detects any odd number of bit errors |
   | 2-D parity (LRC + VRC) | row parity + column parity | Detects most burst errors, can correct 1 bit |
   | Checksum | 1's complement sum of words | Used in IP, TCP, UDP |
   | CRC | modulo-2 division by generator | Detects all burst errors shorter than the CRC length; used in Ethernet, HDLC, USB |
   | Hamming code | parity bits at powers of 2 | Error *correction* (single bit) |

   </blockquote>
   </details>

3. **Full meaning of CRC is-** *[BREB Assistant Programmer 2023 CMPCT 32 (ET: N/A)]*  
   (a) Cyclic Redundancy Check  
   (b) Cyclic Redundant Check  
   (c) Cyclic Redundancy Cycle  
   (d) Cyclic Redundancy Club

   answer: a — Cyclic Redundancy Check  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Cyclic Redundancy Check.** CRC stands for Cyclic Redundancy Check.

   Each word in the name has a meaning:
   - **Cyclic:** it is based on *cyclic codes*, where shifting a valid codeword around in a circle gives another valid codeword.
   - **Redundancy:** extra bits (the CRC) are added to the data; they carry no new information, only checking power.
   - **Check:** it is used to check (detect) errors.

   The sender divides the data by a fixed generator polynomial using modulo-2 (XOR) division and sends the remainder with the data. The receiver divides again; a zero remainder means no error was found.

   **Why the other options are wrong:**
   - **(b) Cyclic Redundant Check:** "Redundant" is the wrong word form; the standard name uses "Redundancy".
   - **(c) Cyclic Redundancy Cycle:** the last word is "Check", not "Cycle".
   - **(d) Cyclic Redundancy Club:** meaningless.

   **Remember for the exam:**
   - CRC is used in Ethernet frames (the 4-byte FCS, Frame Check Sequence, is CRC-32), HDLC, USB, ZIP and PNG files.
   - If the generator has n bits, the CRC has n − 1 bits.
   - CRC only **detects** errors; it does not correct them.
   - Other expansions: VRC = Vertical Redundancy Check (simple parity), LRC = Longitudinal Redundancy Check (2-D parity), FCS = Frame Check Sequence.

   </blockquote>
   </details>

4. **Which error detection method involves the use of parity bits?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 931]*  
   (a) Simple parity check  
   (b) Two-dimensional parity check  
   (c) CRC  
   (d) a and b

   answer: d — a and b  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) a and b.** Both the simple parity check and the two-dimensional parity check work by adding parity bits. CRC does not.

   A **parity bit** is one extra bit added so that the total number of 1s becomes even (even parity) or odd (odd parity). If one bit flips on the way, the count becomes wrong and the receiver notices.

   - **Simple parity check:** one parity bit is added to each data unit. It catches any odd number of flipped bits, but misses an even number (for example, 2 flips cancel out).
   - **Two-dimensional parity check:** the data is arranged as a table. A parity bit is added to every row *and* to every column. This catches many more errors, and a single-bit error can even be located (its row and column both fail) and corrected.

   ![Two-dimensional parity check: four 8-bit data words with a parity bit for each row and a row of column parities, forming the data to be sent](images/computer-networks-two-dimensional-parity-check.webp)
   *Figure: Two-dimensional parity check with row and column parities. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) alone and (b) alone:** each is correct, but each is only half the answer; (d) includes both.
   - **(c) CRC:** uses modulo-2 division by a generator polynomial and sends the remainder, not parity bits.

   **Remember for the exam:**
   - Simple parity is also called **VRC** (Vertical Redundancy Check); 2-D parity uses **LRC** (Longitudinal Redundancy Check) as well.
   - Simple parity detects all single-bit errors but cannot detect an even number of errors.
   - Checksum uses 1's complement addition (IP, TCP, UDP); CRC uses polynomial division (Ethernet).
   - Hamming code also uses parity bits, but to *correct* errors.

   </blockquote>
   </details>

5. **Type of error which occurs when data is transferred from one device to another is classified as-** *[Probashi Kallyan Bank Programmer: 2019 CMPCT 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 NPU PreliAna 1011]*  
   A) transmission error  
   B) interval error  
   C) software error  
   D) discontinued error

   answer: A — transmission error  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: A) transmission error.** An error that happens while data travels from one device to another over a link is called a transmission error.

   When bits move over a cable or through the air, the signal can be damaged. Common causes are **noise** (unwanted electrical signals), **attenuation** (the signal getting weaker over distance), **interference** from other signals, and **distortion**. Because of this, a 0 can arrive as a 1 or a 1 as a 0. These are transmission errors, and the data link layer uses error-detection methods (parity, checksum, CRC) to catch them.

   **Why the other options are wrong:**
   - **B) interval error:** not a standard term in data communication.
   - **C) software error:** a bug in a program, not damage that happens on the link.
   - **D) discontinued error:** not a standard term.

   **Remember for the exam:**
   - **Single-bit error:** only one bit in the data unit changes.
   - **Burst error:** two or more bits change; the burst length is counted from the first changed bit to the last changed bit.
   - Burst errors are more common in serial transmission, because noise usually lasts longer than one bit time.
   - Detection methods: parity check, 2-D parity, checksum, CRC. Correction methods: Hamming code, retransmission (ARQ).

   </blockquote>
   </details>

## Switching Techniques (4)

1. **Which switching technique is used by the Internet?** *[NPU PreliAna clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 NPU PreliAna 811], [Officer (IT) 2026 NPU PreliAna 466], [Officer (IT) 2026 NPU PreliAna 480]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Packet Switching.** The Internet is a packet-switched network.

   In **packet switching**, data is cut into small pieces called **packets**. Each packet carries a header with the destination address. Routers receive each packet, store it briefly, and forward it on the best available link (this is called *store-and-forward*). Different packets may take different paths and are put back in order at the destination. No path is reserved in advance, so many users share the same links, which uses bandwidth efficiently. This is exactly how IP works on the Internet.

   **Why the other options are wrong:**
   - **(a) Circuit Switching:** reserves a dedicated path for the whole call; used by the traditional telephone network (PSTN), not the Internet.
   - **(c) Message Switching:** sends the *whole message* as one unit, stored and forwarded hop by hop; it is slow and needs big storage, and is mostly historical (telegraph, early e-mail systems).
   - **(d) Bus Switching:** not a switching technique; "bus" is a topology.

   **Remember for the exam:**

   | Feature | Circuit switching | Message switching | Packet switching |
   |---|---|---|---|
   | Dedicated path | Yes | No | No |
   | Call setup needed | Yes (setup, transfer, teardown) | No | No (datagram) |
   | Store-and-forward | No | Yes (whole message) | Yes (packets) |
   | Example | Telephone network | Telegraph | Internet |

   - Two kinds of packet switching: **datagram** (each packet routed independently, e.g. IP) and **virtual circuit** (a path is set up first, e.g. X.25, Frame Relay, ATM).

   </blockquote>
   </details>

2. **In which type of circuit switching, delivery of data is delayed because data must be stored and retrieved from RAM.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 CMPCT 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 NPU PreliAna 927]*  
   (a) Space-division  
   (b) Time-division  
   (c) Virtual  
   (d) Packet

   answer: b — Time-division  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Time-division.** In time-division switching, the switch writes incoming data into RAM and reads it out later in a different order, and this store-and-read step delays the data.

   Circuit switches come in two main types:
   - **Space-division switch:** each connection gets its own physical path through the switch, for example through a crossbar (a grid of crosspoints). Data flows straight through, so there is no storing delay.
   - **Time-division switch:** uses time-division multiplexing (TDM), where many connections share one line by taking turns in time slots. Its key part is the **TSI (Time-Slot Interchange)**. The TSI writes each incoming slot into RAM in arrival order, then reads the slots out in the order needed for their destinations. Because data must wait in RAM until its new slot comes, delivery is delayed.

   **Why the other options are wrong:**
   - **(a) Space-division:** uses separate physical paths; data is not stored in RAM.
   - **(c) Virtual:** "virtual circuit" belongs to packet switching, not a type of circuit-switch hardware.
   - **(d) Packet:** packet switching is not a type of circuit switching.

   **Remember for the exam:**
   - Space-division switch examples: **crossbar switch** (needs n × m crosspoints) and **multistage switch** (fewer crosspoints but can suffer *blocking*).
   - Time-division switch uses **TSI**, which contains RAM plus a control unit.
   - Real telephone exchanges combine both: **TST** (time-space-time) switches.
   - Blocking: a request is refused because no free path is left inside the switch.

   </blockquote>
   </details>

3. **The ________ was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 CMPCT 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 NPU PreliAna 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 NPU PreliAna 989]*  
   a) INTRANET  
   b) UCLA  
   c) CREN  
   d) ARPANET

   answer: d — ARPANET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: d) ARPANET.** ARPANET was the first wide-area packet-switching network with distributed control, and one of the first networks to run the TCP/IP protocol suite.

   ARPANET (Advanced Research Projects Agency Network) was funded by ARPA of the US Department of Defense. It went live in 1969, linking four sites: UCLA, Stanford Research Institute (SRI), UC Santa Barbara and the University of Utah. The first message was sent from UCLA to SRI on 29 October 1969. At first it used a protocol called NCP (Network Control Program). On 1 January 1983 ("flag day") the whole network switched to TCP/IP, and ARPANET became the base of today's Internet.

   **Why the other options are wrong:**
   - **a) INTRANET:** a private network inside one organisation that uses Internet technology; not a historic WAN.
   - **b) UCLA:** a university, one of ARPANET's first nodes, not a network.
   - **c) CREN:** Corporation for Research and Educational Networking, a later organisation linked with BITNET and CSNET, not the first packet-switched WAN.

   **Remember for the exam:**
   - ARPANET: started 1969, 4 nodes, used IMPs (Interface Message Processors) as packet switches.
   - TCP/IP was designed by **Vint Cerf and Bob Kahn**; adopted by ARPANET on 1 January 1983.
   - NSFNET (1986) later became the Internet backbone; ARPANET was shut down in 1990.
   - Packet switching ideas came from **Paul Baran** and **Donald Davies**.

   </blockquote>
   </details>

4. **The direct connection is made between sender & Receiver so data can be transmitted ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 271 (ET: N/A)]*  
   a. Packet switching  
   b. Circuit switching  
   c. Message switching  
   d. Data switching

   answer: b — Circuit switching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: b. Circuit switching.** In circuit switching, a direct, dedicated path is set up between the sender and the receiver before any data is sent.

   Circuit switching works in three phases:
   - **Connection setup:** the switches along the way reserve a path (a circuit) from sender to receiver.
   - **Data transfer:** all data flows over this reserved path, in order, with a steady delay.
   - **Connection release (teardown):** the path is freed when the communication ends.

   While the circuit is open, nobody else can use its resources, even when the sender is silent. The old telephone network is the classic example.

   ![Circuit switching: devices on both sides connected through a chain of switches, with one dedicated path reserved between a sender and a receiver](images/computer-networks-circuit-switching-dedicated-path.gif)
   *Figure: A dedicated path through switches in circuit switching. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a. Packet switching:** no dedicated path; packets share links and may take different routes.
   - **c. Message switching:** no dedicated path; the whole message is stored and forwarded at each node.
   - **d. Data switching:** a general term, not a specific technique.

   **Remember for the exam:**
   - Circuit switching: dedicated path, setup delay, no store-and-forward, bandwidth wasted when idle; used in PSTN (telephone).
   - Packet switching: no dedicated path, store-and-forward, efficient bandwidth use; used in the Internet.
   - Circuit switching is implemented with **space-division** (crossbar) or **time-division** (TSI) switches.

   </blockquote>
   </details>
