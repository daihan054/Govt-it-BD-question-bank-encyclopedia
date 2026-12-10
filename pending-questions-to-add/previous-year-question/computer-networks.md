<!-- TOC START -->
**Table of Contents** — 15 subtopics · 300 questions

MCQ **previous-year questions** for **Computer Networks**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Application Layer Protocols (67)](#application-layer-protocols-67)
- [OSI & TCP-IP Model (43)](#osi--tcp-ip-model-43)
- [Subnetting & IP Addressing (38)](#subnetting--ip-addressing-38)
- [Network Devices & Configuration (36)](#network-devices--configuration-36)
- [Multiplexing & Data Rate (21)](#multiplexing--data-rate-21)
- [Networking Fundamentals & Terminology (21)](#networking-fundamentals--terminology-21)
- [Physical Layer & Transmission Media (18)](#physical-layer--transmission-media-18)
- [IPv6 Addressing (13)](#ipv6-addressing-13)
- [Network Types & Topology (10)](#network-types--topology-10)
- [Wireless & Mobile Communication (10)](#wireless--mobile-communication-10)
- [Routing Protocols (8)](#routing-protocols-8)
- [LAN Technologies & Media Access (6)](#lan-technologies--media-access-6)
- [Error Detection & Correction (5)](#error-detection--correction-5)
- [Switching Techniques (2)](#switching-techniques-2)
- [Data Transmission & Modes (2)](#data-transmission--modes-2)

<!-- TOC END -->

---

## Application Layer Protocols (67)

1. **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 449], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 482]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  
   explanation: DNS (Domain Name System) turns a domain name such as example.com into the IP address of the machine serving it. HTTP carries web pages, SMTP sends mail and Telnet opens a remote terminal session, so none of them does name-to-IP mapping.

2. **A bank employee uses Microsoft Outlook to receive emails. Which protocol downloads emails to the local computer and usually removes them from the mail server?** *[Officer (IT) 2026 nipu bhai mcq 451], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) SMTP  
   (b) IMAP  
   (c) POP3  
   (d) SNMP

   answer: c — POP3  
   explanation: POP3 downloads the mail to the local computer and by default removes the copy from the server, which is why mail fetched on one machine disappears from the others. IMAP keeps the mail on the server, SMTP only sends mail, and SNMP manages network devices.

3. **What is DHCP?** *[Senior Officer (IT) 2026 nipu bhai mcq 472], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Data Host Control Protocol  
   (c) Digital Hypertext Configuration Protocol  
   (d) Dynamic Hardware Communication Protocol

   answer: a — Dynamic Host Configuration Protocol  
   explanation: DHCP stands for Dynamic Host Configuration Protocol. It hands a client an IP address, subnet mask, default gateway and DNS server automatically, so nobody has to configure each machine by hand.

4. **HTTP stands for** *[Senior Officer (IT) 2026 nipu bhai mcq 478], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) Hyper Text Transfer Protocol  
   (b) HighText Transfer Program  
   (c) Hyper Transfer Text Process  
   (d) Hyper Tool Transfer Protocol

   answer: a — Hyper Text Transfer Protocol  
   explanation: HTTP stands for Hyper Text Transfer Protocol, the request-response protocol a browser uses to fetch web pages from a server.

5. **POP3 is a protocol for-** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 478], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 484]*  
   (a) Email Sending  
   (b) Email Composing  
   (c) Email Receiving  
   (d) Email Storing

   answer: c — Email Receiving  
   explanation: POP3 (Post Office Protocol version 3) is used to receive mail - it fetches messages from the server to the client. Sending is SMTP's job.

6. **What is the Port number of HTTPS?** *[Senior Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  
   explanation: HTTPS uses TCP port 443. Port 21 is FTP control, 25 is SMTP and 80 is plain HTTP.

7. **What is the HTTPs Port Number?** *[Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) 21  
   (b) 80  
   (c) 443  
   (d) 2

   answer: c — 443  
   explanation: HTTPS uses port 443. Port 21 is FTP control and port 80 is plain HTTP.

8. **Which protocol is used to send an email over the Internet?** *[49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) FTP  
   (b) SMTP  
   (c) HTTP  
   (d) SNMP

   answer: b — SMTP  
   explanation: SMTP (Simple Mail Transfer Protocol) carries outgoing mail from the client to the server and between servers. FTP transfers files, HTTP carries web pages and SNMP manages devices.

9. **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 482]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  
   explanation: FTP needs reliable, ordered delivery for both its control and data connections, so it runs over TCP. IP is the network layer protocol beneath it and SMTP is a different application protocol.

10. **Which of the following is not a standard synchronous communication protocol?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484]*  
   (a) PAS  
   (b) SDLC  
   (c) SLIP  
   (d) SMTP

   answer: a — PAS  
   explanation: PAS is not a real communication protocol. SDLC and SLIP are genuine data link protocols and SMTP is a standard application protocol.

11. **Which of the standard protocol for network management features?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484]*  
   (a) FTP  
   (b) SNA  
   (c) SNMP  
   (d) SMTP

   answer: c — SNMP  
   explanation: SNMP (Simple Network Management Protocol) is the standard for managing and monitoring network devices. FTP transfers files, SNA is IBM's networking architecture and SMTP carries mail.

12. **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 484]*  
   (a) WINS Server  
   (b) WINS Power  
   (c) DHCP Server  
   (d) PDC

   answer: c — DHCP Server  
   explanation: A DHCP server hands out IP address, mask, gateway and DNS settings automatically, which removes almost all hand-typed TCP/IP configuration and the mistakes that come with it.

13. **Which one is used in FTP protocol?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 485]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  
   explanation: FTP runs over TCP, because both its control and data transfers need reliable, in-order delivery.

14. **Which one is working IP-mapping from domain name?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 485]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  
   explanation: DNS maps a domain name to its IP address. HTTP carries web pages, SMTP sends mail and Telnet opens a remote terminal session.

15. **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) telnet 192.168.1.1  
   (b) ping 192.168.1.1  
   (c) tracert 192.168.1.1  
   (d) ftp 192.168.1.1

   answer: c — tracert 192.168.1.1  
   explanation: tracert sends packets with increasing TTL and prints every hop, so it shows exactly where along the path the connection stops. ping would only say that the far end is unreachable.

16. **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485], [ICB Assistant Programmer 2017 nipu bhai mcq 485], [Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 486]*  
   (a) SMTP  
   (b) Telnet  
   (c) FTP  
   (d) DNS

   answer: d — DNS  
   explanation: DNS uses UDP port 53 for ordinary queries and TCP port 53 for zone transfers and replies too large for a datagram, so it uses both. SMTP, Telnet and FTP use TCP only.

17. **In an email address "aebbb@bbb.ccc", the portion "aebbb" indicates?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486]*  
   (a) Domain name  
   (b) TCP/IP Layer name  
   (c) Domain type  
   (d) Protocol name

   answer: a — Domain name  
   explanation: The book's key marks 'domain name' here. Note what the parts actually are: in aebbb@bbb.ccc the piece before the @ is the mailbox or user name and bbb.ccc after the @ is the domain name, so this key is worth re-checking before the question is merged.

18. **Which protocol resolves domain name into IP address?** *[nipu bhai mcq 765]*  
   (a) ARP  
   (b) DHCP  
   (c) DNS  
   (d) ICMP

   answer: c — DNS  
   explanation: DNS: Domain Name → IP Address \*\*Example:\*\* google.com → 142.250.x.x \*\*মনে রাখুন:\*\* DNS → Name → IP ARP → IP → MAC DHCP → IP configuration ICMP → Error/diagnostic

19. **Which protocol is commonly used to send email between mail servers?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) SMTP  
   (b) FTP  
   (c) SNMP  
   (d) DHCP

   answer: a — SMTP  
   explanation: SMTP (Simple Mail Transfer Protocol) is commonly used to send emails between mail servers. In shortly, SMTP → Sending emails. POP3 → Receiving/downloading emails. IMAP → Accessing and synchronizing emails.

20. **What is the default port number for HTTPS?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  
   explanation: IP Address identifies a device and Port Number identifies the specific service or application running on that device. Like a server IP address is 192.168.1.10 if we user HTTP website then port number 80 , HTTPS website then port number 443 and so on. So, 192.168.1.10:443 mean we are using a HTTPS website.

21. **Which device primarily forwards packets between different IP networks?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Hub  
   (b) Router  
   (c) SNMP  
   (d) DHCP

   answer: b — Router  
   explanation: A Router is a networking device that forwards packets between different IP networks. It uses IP addresses and routing tables to determine the appropriate path for packet delivery. Hub: Broadcasts incoming data to all connected ports. SNMP: A network management protocol, not a networking device. DHCP: A protocol that automatically assigns IP addresses to devices.

22. **Which HTTP method is commonly used to retrieve a resource from a server?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) GET  
   (b) POST  
   (c) DELETE  
   (d) PATCH

   answer: a — GET  
   explanation: HTTP GET method is commonly used to retrieve (fetch) a resource or data from a server. GET → Retrieve data. POST → Submit or create data. DELETE → Delete a resource. PATCH → Partially update a resource.

23. **Which protocol is used by network management applications to query and collect monitoring data from routers, switches, and servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) SMTP  
   (b) SNMP  
   (c) NTP  
   (d) TFTP

   answer: b — SNMP  
   explanation: SNMP is an application-layer protocol used to monitor, manage, and collect information from network devices such as routers, switches, servers, printers, firewalls, and load balancers. SNMP usages default response port UDP 161. So, SNMP is used to monitor network.

24. **When using the command tcpdump -i eth0 -n "tcp port 80 and host 192.168.1.100" on a Linux server, what packet stream is captured?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 785]*  
   (a) All UDP and TCP traffic originating from host 192.168.1.100  
   (b) Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  
   (c) ICMP and TCP port 80 broadcast frames targeting interface eth0.  
   (d) All traffic from 192.168.1.100 except port 80 HTTP requests.

   answer: b — Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  
   explanation: ▪ -i eth0: Captures packets on the eth0 network interface. ▪ -n: Disables address and port name resolution, displaying numeric values. ▪ tcp port 80: Matches TCP packets with source or destination port 80. ▪ host 192.168.1.100: Matches packets to or from the specified host. Therefore, the command captures TCP port 80 traffic involving 192.168.1.100 on interface eth0, without resolving IP addresses to hostnames.

25. **What is the standard port number used by Secure Shell (SSH) for encrypted remote access?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Port 20  
   (b) Port 22  
   (c) Port 25  
   (d) Port 443

   answer: b — Port 22  
   explanation: SSH uses TCP port 22 for encrypted remote login and file transfer. Port 20 is FTP data, 25 is SMTP and 443 is HTTPS.

26. **What is the full form of DHCP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Digital Host Configuration Protocol  
   (c) Dynamic Hardware Communication Protocol  
   (d) Data Host Communication Process

   answer: a — Dynamic Host Configuration Protocol  
   explanation: DHCP stands for Dynamic Host Configuration Protocol. It hands out IP addresses, subnet masks, gateways and DNS servers to hosts automatically, so nothing has to be typed in by hand.

27. **Whis is the Port number of HTTPS?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  
   explanation: HTTPS uses TCP port 443. Port 80 is plain HTTP, 21 is FTP control and 25 is SMTP.

28. **________is used to store web addresses for future use?** *[49th Special BCS (Computer Science) nipu bhai mcq 826]*  
   (a) Routing  
   (b) DNS resolution  
   (c) Caching  
   (d) ARP resolution

   answer: c — Caching  
   explanation: Caching stores frequently accessed data (like web pages or addresses) temporarily so they can be retrieved faster later. In networking, DNS caching temporarily stores resolved domain-to-IP mappings on a local device, browser, or router. This speeds up future website loads by avoiding repeated lookups on the internet. \*\*Other options:\*\* Routing → Determines the path between source and destination. DNS Resolution → Converts a readable domain name (e.g., google.com) into an IP address. Caching → Stores previously resolved/accessed information for future use. ARP resolution – ARP(Address Resolution Protocol) Resolution is the process of finding the MAC (physical) address of a device from its IP address within a local network.

29. **Which one below retrieves emails from a server?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) SMTP  
   (b) SNMP  
   (c) RIP  
   (d) POP3

   answer: d — POP3  
   explanation: POP3 (Post Office Protocol version 3) is used to retrieve/download emails from a mail server to the user's email client. \*\*SMTP\*\* → Sends outgoing emails \*\*SNMP\*\* → Manages/monitors network devices \*\*RIP\*\* → Routing protocol \*\*POP3\*\* → Retrieves emails from a server

30. **Which protocol is used for file transfer?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) SMTP  
   (b) FTP  
   (c) NMP  
   (d) TELNET

   answer: b — FTP  
   explanation: SMTP – Simple Mail Transfer Protocol FTP – File Transfer Protocol SNMP – Simple Network Management Protocol TELNET – Telecommunication Network

31. **Which protocol is primarily used for securely browsing the web?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) HTTP  
   (b) FTP  
   (c) HTTPS  
   (d) SMTP

   answer: c — HTTPS  
   explanation: HTTPS is secure browsing protocol.

32. **A user reports the internet is down. You can Ping 8.8.8.8 but cannot browse "www.google.com". What is the most likely issue?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) The ISP gateway is down  
   (b) The DNS server is unreachable or misconfigured  
   (c) The network cable is unplugged  
   (d) The DHCP server is full

   answer: b — The DNS server is unreachable or misconfigured  
   explanation: The Internet connection itself is probably working, but the computer cannot resolve the domain name into an IP address. So it is a DNS issue. Can ping IP but not domain → DNS issue.

33. **Which port must be open to allow sending emails from a client to a server?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) 25 or 587  
   (b) 110  
   (c) 143  
   (d) 443

   answer: a — 25 or 587  
   explanation: 25 or 587 : Ports used for SMTP (sending emails). 110: Used for POP3 (receiving emails). 143: Used for IMAP (receiving emails). 443: Used for HTTPS (secure web traffic).

34. **Which of the following service use TCP?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) DHCP  
   (b) SMTP  
   (c) CSMA  
   (d) DNS

   answer: b — SMTP  
   explanation: DHCP : Uses UDP, not TCP. SMTP : Uses TCP for reliable email transmission. CSMA: Network access protocol, not a transport protocol. DNS: Primarily uses UDP, TCP only for large queries or zone transfers.

35. **Which standard TCP port is assigned for contacting SSH servers?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) 21  
   (b) 22  
   (c) 23  
   (d) 24

   answer: b — 22  
   explanation: 21: FTP (File Transfer Protocol) 22: SSH (Secure Shell) uses TCP port 22 23: Telnet (unsecured remote login) 24: Not standardly assigned for SSH

36. **Port number for HTTP is:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: c — 80  
   explanation: | Protocol | Port Number | |---|---| | HTTP | 80 | | FTP | 21 | | SSH | 22 | | Telnet | 23 | | SMTP | 25 | | HTTPS | 443 |

37. **Which of these is the default port number for many web servers when using HTTPS?** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 896]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  
   explanation: HTTPS traffic uses port **443** by default. Some common well-known ports:

   | Port | Service |
   |---|---|
   | 20 / 21 | FTP data / FTP control |
   | 22 | SSH |
   | 23 | Telnet |
   | 25 | SMTP |
   | 53 | DNS |
   | 80 | HTTP |
   | 110 | POP3 |
   | 143 | IMAP |
   | 443 | HTTPS |
   | 465 | SMTPS |
   | 993 | IMAPS |
   | 995 | POP3S |
   | 3389 | RDP |
   | 8080 | Alternative HTTP / HTTP proxy |

38. **Which protocol assigns IP addresses to clients connected to the Internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) DHCP  
   (b) IP  
   (c) RFC  
   (d) WWW

   answer: a — DHCP  
   explanation: **DHCP (Dynamic Host Configuration Protocol)** automatically gives a client an IP address, subnet mask, default gateway and DNS server. IP is the addressing/routing protocol itself, RFC is a type of standards document, and WWW is the web service.

39. **What is the full form of SMTP?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   (a) Single Mail Text Protocol  
   (b) Single Mail Transfer Protocol  
   (c) Simple Mail Transfer Protocol  
   (d) Simple Mail Textual Protocol

   answer: c — Simple Mail Transfer Protocol  
   explanation: **SMTP** stands for **Simple Mail Transfer Protocol**. It is the set of rules that lets software send (transfer) e-mail across the Internet, from a mail client to a server and between mail servers. It normally uses TCP port 25 (or 587 for submission).

40. **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946]*  
   (a) ARP  
   (b) RIP  
   (c) SMTP  
   (d) DHCP

   answer: d — DHCP  
   explanation: **Dynamic Host Configuration Protocol (DHCP)** is a network management protocol that automates the configuration of devices on IP networks. A DHCP server dynamically assigns each device an IP address and other settings (subnet mask, default gateway, DNS server) so it can communicate with other networks.

   ARP maps an IP address to a MAC address, RIP is a routing protocol, and SMTP sends e-mail.

41. **A DNS response is classified as ----- if the information comes from cache memory.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 932]*  
   (a) Authoritative  
   (b) Recursive  
   (c) Unauthoritative  
   (d) Iterative

   answer: c — Unauthoritative  
   explanation: The book marks (b), but "recursive" and "iterative" describe how a query is resolved, not the type of response. A DNS response is **authoritative** when it comes from the server that is the authority for that domain, and **unauthoritative** (non-authoritative) when it comes from a server's **cache**. A cached answer may be out of date, so it is marked unauthoritative.

42. **An email contains a textual birthday greeting, a cake picture, and a song. The order is not essential. What is the Content-type?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 932]*  
   (a) Multipart/digest  
   (b) Multipart/alternative  
   (c) Multipart/mixed  
   (d) Multipart/parallel

   answer: d — Multipart/parallel  
   explanation: The book marks (c), but in MIME the **mixed** subtype is for parts that must be shown in a fixed order, while **parallel** is for the same kind of body when the order does not matter. Here the greeting, picture and song are parts of different types and their order is not essential, so the content type is **multipart/parallel**.

   | Type | Subtype | Description |
   |---|---|---|
   | Multipart | Mixed | Body contains ordered parts of different data types |
   | | Parallel | Same as above, but no order |
   | | Digest | Similar to mixed, but the default is message/RFC822 |
   | | Alternative | Parts are different versions of the same message |
   | Message | RFC822 | Body is an encapsulated message |
   | | Partial | Body is a fragment of a bigger message |
   | | External-Body | Body is a reference to another message |

43. **_____ is a client-server program that provides an IP address, subnet mask, IP address of a router, and IP address of a name server to a computer.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) NAT  
   (b) DHCP  
   (c) CIDR  
   (d) ISP

   answer: b — DHCP  
   explanation: **DHCP** (Dynamic Host Configuration Protocol) is a client-server protocol in which a DHCP server automatically gives each host its IP address, subnet mask, default gateway (router) address, DNS server address and other settings. NAT translates private addresses to public ones, CIDR is an addressing scheme, and an ISP is an internet service provider, not a program.

44. **A standard that allows a telephone connected to a public telephone network to talk to a computer connected to the Internet is** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) SIP  
   (b) H.323  
   (c) IEEE 802.3  
   (d) V.90bis

   answer: b — H.323  
   explanation: **H.323** is an ITU-T standard that allows a telephone on the public telephone network to talk to a computer on the Internet, using a gateway between the two networks. It defines protocols for real-time audio, video and data over packet networks, and is widely used in VoIP and IP video conferencing. SIP sets up sessions between IP endpoints, IEEE 802.3 is Ethernet and V.90 is a dial-up modem standard.

45. **Which of the following services uses both TCP and UDP ports?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 935]*  
   (a) DNS  
   (b) TFTP  
   (c) SSH  
   (d) TELNET

   answer: a — DNS  
   explanation: **DNS** uses port 53 on both protocols: **UDP** for normal queries, when a client resolves a hostname to an IP address, and **TCP** for zone transfers between servers and for large responses. TFTP uses only UDP (port 69), while SSH (22) and TELNET (23) use only TCP.

   **How a DNS lookup finds a web page's IP address:**

   - (1) The user types `example.com` in the browser; the query goes to a DNS recursive resolver.
   - (2)-(3) The resolver asks a root name server, which returns the address of the `.com` TLD server.
   - (4)-(5) The resolver asks the TLD server, which returns the address of the domain's authoritative name server.
   - (6)-(7) The resolver asks that name server, which returns the IP address of `example.com`.
   - (8) The resolver gives the IP address to the browser, which then sends its HTTP request to that address.

46. **Which one of the following protocols is used for receiving e-mails?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) SMTP  
   (b) POP3  
   (c) HTTP  
   (d) FTP

   answer: b — POP3  
   explanation: **POP3** (Post Office Protocol v3, port 110) downloads (receives) mail from the server to the client. IMAP is the other receiving protocol. **SMTP** is used for sending mail, and HTTP/FTP are for web pages and file transfer.

47. **Consider the activities A1, A2 and A3 related to email. Which application-level protocols are used in each activity?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972]*
   - A1: Send an email from a mail client to a mail server
   - A2: Download an email from the mailbox server to a mail client
   - A3: Check email in a web browser

   (a) A1: HTTP, A2: SMTP, A3: POP  
   (b) A1: SMTP, A2: FTP, A3: HTTP  
   (c) A1: SMTP, A2: POP, A3: HTTP  
   (d) A1: POP, A2: SMTP, A3: IMAP

   answer: c — A1: SMTP, A2: POP, A3: HTTP  
   explanation:

   - **A1:** a mail client sends mail to a mail server using **SMTP** (Simple Mail Transfer Protocol).
   - **A2:** a mail client downloads mail from the mailbox server using **POP** (Post Office Protocol); IMAP can also do this.
   - **A3:** checking mail in a web browser (webmail such as Gmail) is a normal web page request, so it uses **HTTP**.

48. **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973]*  
   (a) ARP  
   (b) RIP  
   (c) SMTP  
   (d) DHCP

   answer: d — DHCP  
   explanation: **DHCP** (Dynamic Host Configuration Protocol) automatically gives each device on the network its IP address, subnet mask, default gateway and DNS server.

   ARP maps an IP address to a MAC address, RIP is a routing protocol, and SMTP sends email.

49. **Which one of the following is the default port for HTTP?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   (a) 23  
   (b) 25  
   (c) 80  
   (d) 45

   answer: c — 80  
   explanation: HTTP uses TCP port 80 by default (HTTPS uses 443). Port 23 is Telnet and port 25 is SMTP.

50. **DHCP means:** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   (a) Dynamic Host Control Protocol  
   (b) Domain Host Configuration Protocol  
   (c) Distributed Host Configuration Protocol  
   (d) Dynamic Host Configuration Protocol

   answer: d — Dynamic Host Configuration Protocol  
   explanation: DHCP stands for **Dynamic Host Configuration Protocol**. It automatically gives a device an IP address, subnet mask, default gateway and DNS server when it joins a network, so nobody has to type these settings by hand.

51. **When a web browser interacts with a web server, which of the following actions takes place first?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) The web browser requests a webpage using HTTP  
   (b) The web browser establishes a TCP connection with the web server  
   (c) The web server sends the requested webpage using HTTP  
   (d) The web browser resolves the domain name using DNS

   answer: d — The web browser resolves the domain name using DNS  
   explanation: The browser first needs the server's IP address, so it resolves the domain name using **DNS**. Then it opens a TCP connection (usually port 80/443), sends an HTTP GET request, and finally the server replies with the webpage in an HTTP response.

52. **Suppose you are using a web browser at client machine C to access a static HTML webpage hosted on an HTTP server S. Assuming no web caching, which of the following is correct when you load the webpage along with an embedded image?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*  
   (a) C needs to send at least 2 HTTP requests to S, using two different TCP connections  
   (b) C needs to send at least 2 HTTP requests to S, but a single TCP connection is sufficient  
   (c) A single HTTP request is sufficient, using a single TCP connection from C to S  
   (d) A single HTTP request is sufficient, using any TCP connection from C to S

   answer: b — C needs to send at least 2 HTTP requests to S, but a single TCP connection is sufficient  
   explanation: The browser sends a separate HTTP request for every object — one for the HTML page and one for the embedded image, so at least **2 requests**. With persistent HTTP connections, both requests to the same server can go over **one TCP connection**.

53. **Which one of the following protocols is used for receiving e-mails?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) SMTP  
   (b) POP3  
   (c) HTTP  
   (d) FTP

   answer: b — POP3  
   explanation: **POP3** (Post Office Protocol version 3) downloads e-mail from the mail server to the client. SMTP is used to **send** mail, HTTP for web pages and FTP for file transfer.

54. **Consider the activities A1, A2 and A3 related to email. Which are the application level protocols used in each activity?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*
   - A1: Send an email from a mail client to a mail server
   - A2: Download an email from a mailbox server to a mail client
   - A3: Check email in a web browser

   (a) A1: HTTP, A2: SMTP, A3: POP  
   (b) A1: SMTP, A2: FTP, A3: HTTP  
   (c) A1: SMTP, A2: POP, A3: HTTP  
   (d) A1: POP, A2: SMTP, A3: IMAP

   answer: c — A1: SMTP, A2: POP, A3: HTTP  
   explanation:

   - **A1 (sending)**: a mail client uses **SMTP** (Simple Mail Transfer Protocol) to send mail to the mail server.
   - **A2 (downloading)**: a mail client uses **POP** (Post Office Protocol) to download mail from the mailbox server.
   - **A3 (web mail)**: checking email in a web browser is just a normal **HTTP** web session.

55. **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   (a) ARP  
   (b) RIP  
   (c) SMTP  
   (d) DHCP

   answer: d — DHCP  
   explanation: **DHCP** (Dynamic Host Configuration Protocol) automatically gives each device on the network its IP address, subnet mask, default gateway and DNS server. ARP maps IP addresses to MAC addresses, RIP is a routing protocol, and SMTP sends email.

56. **Which of the following is the standard protocol for network management?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) FTP  
   (b) SNA  
   (c) SNMP  
   (d) SMTP

   answer: c — SNMP  
   explanation: **SNMP** (Simple Network Management Protocol) is the standard protocol used to monitor and manage network devices such as routers, switches and servers. FTP transfers files, SMTP sends email, and SNA is IBM's proprietary network architecture.

57. **POP3 is a protocol for** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) Email Sending  
   (b) Email Composing  
   (c) Email Receiving  
   (d) Email Storing

   answer: c — Email Receiving  
   explanation: **POP3** (Post Office Protocol version 3) is used by an email client to **receive** (download) email from a mail server. Sending email is done with SMTP.

58. **Which server can you use to dynamically assign IP addresses to the PCs in a LAN?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) DHCP Server  
   (b) Web Server  
   (c) DNS Server  
   (d) FTP Server

   answer: a — DHCP Server  
   explanation: **DHCP** stands for Dynamic Host Configuration Protocol. It is an application layer protocol, and a DHCP server automatically gives each host its network settings such as the IP address, subnet mask and default gateway. A DNS server translates names to IP addresses but does not assign them.

59. **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) SMTP  
   (b) Telnet  
   (c) FTP  
   (d) DNS

   answer: d — DNS  
   explanation: **DNS** uses port 53 over both protocols: UDP for normal client queries (resolving a hostname to an IP address) and TCP for zone transfers between servers and for large responses. SMTP, Telnet and FTP use only TCP.

60. **Which protocol is used for secure web browsing?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) WWW  
   (b) RSA  
   (c) FTP  
   (d) HTTPS

   answer: d — HTTPS  
   explanation: **HTTPS** is HTTP running over TLS/SSL; it encrypts the traffic between the browser and the web server (port 443). WWW is the web itself, RSA is an encryption algorithm, not a browsing protocol, and FTP is for file transfer.

61. **Domain name to IP address mapping is done by:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) Web server  
   (b) Database server  
   (c) DNS server  
   (d) Proxy server

   answer: c — DNS server  
   explanation: A **DNS (Domain Name System) server** translates a domain name such as `www.example.com` into its IP address so the computer can connect. A web server serves pages and a proxy server forwards requests; neither does the name mapping.

62. **Which of the following protocols uses both TCP and UDP ports?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   (a) SMTP  
   (b) Telnet  
   (c) FTP  
   (d) DNS

   answer: d — DNS  
   explanation: DNS works over both TCP and UDP on **port 53**. TCP is connection-oriented and reliable, while UDP is connectionless and faster.

   - **DNS uses UDP port 53** for normal DNS queries (small and fast).
   - **DNS uses TCP port 53** for zone transfers and large responses.

   SMTP (25), Telnet (23) and FTP (20/21) use TCP only.

63. **Which protocol can cause overload on a managed device?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) Netflow  
   (b) WCCP  
   (c) IP SLA  
   (d) SNMP

   answer: d — SNMP  
   explanation: **SNMP** (Simple Network Management Protocol) collects and changes information about managed devices (routers, switches, servers, printers). The data is kept as variables in a MIB, which the manager polls remotely. If SNMP polling is too frequent, answering all those MIB queries can overload the device's CPU.

64. **Email protocols work at which layer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   (a) Physical layer  
   (b) Data link layer  
   (c) Application layer  
   (d) TCP layer

   answer: c — Application layer  
   explanation: Email protocols such as **SMTP** (sending), **POP3** and **IMAP** (receiving) are **application layer** protocols of the TCP/IP model. They use TCP at the transport layer underneath, but the email protocols themselves belong to the application layer.

65. **POP3 (Post Office Protocol version 3) is a protocol for:** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) Email sending  
   (b) Email receiving  
   (c) Email composing  
   (d) Email storing

   answer: b — Email receiving  
   explanation: The book marks (d), but POP3 is used to **receive (download)** email. Your mail server keeps incoming mail, and the POP3 client retrieves it from the server to your computer (usually deleting it from the server). Sending email is done with **SMTP**; storing is done by the mail server, and composing is done by the email client.

66. **What does DNS database contain?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) Name server Records  
   (b) Hostname-to-address records  
   (c) Hostname Aliases  
   (d) All of these

   answer: d — All of these  
   explanation: The DNS database stores resource records of many types: **NS** records (name servers), **A/AAAA** records (hostname-to-address), **CNAME** records (hostname aliases), MX records (mail servers) and more. So it contains **all of these**.

67. **In an email address "aaa@bbb.ccc", the portion "bbb" indicates?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Domain name  
   (b) TCP/IP Layer name  
   (c) Domain type  
   (d) Protocol name

   answer: a — Domain name  
   explanation: In the email address `aaa@bbb.ccc`:

   - **aaa** = the username (local part)
   - **@** = the "at" symbol separating the username from the domain
   - **bbb** = the **domain name** (e.g. gmail, yahoo)
   - **ccc** = the top-level domain, which shows the domain type (e.g. com, org)

## OSI & TCP-IP Model (43)

1. **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 445]*  
   (a) IP, ICMP  
   (b) ARP, IP  
   (c) TCP, IP  
   (d) UDP, TCP

   answer: d — UDP, TCP  
   explanation: TCP and UDP are the two transport layer protocols. IP and ICMP belong to the network layer, and ARP maps an IP address to a MAC address, so every other pair mixes in a non-transport protocol.

2. **IP address থেকে MAC address আনার protocol কোনটি?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 466]*  
   (a) RIP  
   (b) BGP  
   (c) ARP  
   (d) TCP

   answer: c — ARP  
   explanation: ARP (Address Resolution Protocol) is used to map an IP address to a MAC address in a local network. Example: When a computer knows the destination IP address, it uses ARP to find the corresponding MAC address before sending frames over Ethernet.

3. **Which transport layer protocol operates in a connection-oriented, connection-based, reliable, real-time streaming environment, typically associated with live communications?** *[Officer (IT) 2026 nipu bhai mcq 470], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Transmission Control Protocol (TCP)  
   (b) User Datagram Protocol (UDP)  
   (c) Internet Control Message Protocol (ICMP)  
   (d) Address Resolution Protocol (ARP)

   answer: a — Transmission Control Protocol (TCP)  
   explanation: TCP is the connection-oriented, reliable transport protocol: it sets up a connection with a three-way handshake, numbers every byte and retransmits what is lost. UDP is connectionless, while ICMP and ARP are not transport protocols at all.

4. **Routing is performed at which layer of the OSI model?** *[Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Network Layer  
   (d) Transport Layer

   answer: c — Network Layer  
   explanation: Routing - choosing the path from one network to another - is the job of the network layer (layer 3), where routers read the IP address. The data link layer only moves a frame across one link.

5. **________ Layer of the TCP/IP model is responsible for port binding.** *[49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) Application  
   (b) Internet  
   (c) Transport  
   (d) Network

   answer: c — Transport  
   explanation: Port binding - attaching a process to a port number so segments reach the right application - happens at the transport layer, where TCP and UDP live.

6. **OSI ________ Layer establishes, manages & terminates logical connections between applications.** *[49th BCS nipu bhai mcq 482]*  
   (a) Transport  
   (b) Network  
   (c) Session  
   (d) Data link

   answer: c — Session  
   explanation: The session layer sets up, manages and tears down the logical dialogue between two applications, including synchronization points. The transport layer handles end-to-end delivery instead.

7. **UDP is a ________ protocol.** *[49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) Connection-less  
   (b) Connection-oriented  
   (c) Application layer  
   (d) Network access layer

   answer: a — Connection-less  
   explanation: UDP is connectionless: it sends datagrams with no handshake, no acknowledgement and no guarantee of order, which is why it is fast and used for streaming and DNS queries.

8. **Which does not work on the Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 483]*  
   (a) error control  
   (b) adding MAC address  
   (c) cabling  
   (d) None

   answer: c — cabling  
   explanation: Cabling is physical layer work. The data link layer does error control and puts the MAC addresses into the frame, so cabling is the one that does not belong to it.

9. **IP addresses এ MAC address a protocol কো·নটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 484]*  
   (a) RIP  
   (b) BGP  
   (c) ARP  
   (d) TCP

   answer: c — ARP  
   explanation: ARP (Address Resolution Protocol) finds the MAC address that belongs to a given IP address. RIP and BGP are routing protocols and TCP is a transport protocol.

10. **----Provides a connection-oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) TCP  
   (b) IP  
   (c) UDP  
   (d) None of these

   answer: a — TCP  
   explanation: TCP provides the connection-oriented, reliable service: it handshakes, acknowledges and retransmits. IP is connectionless best-effort delivery and UDP gives no reliability at all.

11. **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 485]*  
   (a) OSL  
   (b) NAT  
   (c) TCP  
   (d) UDP

   answer: b — NAT  
   explanation: NAT defines how addresses are translated between the private and the public side, so it is the one concerned with addressing capability here. TCP and UDP are transport protocols.

12. **Email is a protocol of following layer-----------** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) Physical layer  
   (b) Data Link Layer  
   (c) Application layer  
   (d) TCP layer

   answer: c — Application layer  
   explanation: E-mail protocols such as SMTP, POP3 and IMAP are application layer protocols - they are what the user's mail program speaks.

13. **Which of the following sends data packets over unprotected system** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 485]*  
   (a) OSL  
   (b) NAT  
   (c) TCP  
   (d) UDP

   answer: d — UDP  
   explanation: UDP sends datagrams with no handshake, no acknowledgement and no protection, so data goes out over an unprotected, best-effort path. TCP adds reliability on top.

14. **Email is a protocol of the following layer?** *[Sonali Bank Ltd. Assistant Engineer 2016 nipu bhai mcq 486]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Application Layer  
   (d) TCP layer

   answer: c — Application Layer  
   explanation: E-mail protocols - SMTP, POP3 and IMAP - are application layer protocols, the layer the user's mail program itself speaks.

15. **In TCP/IP model which one is not a valid layer?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486]*  
   (a) Application Layer  
   (b) Internet Layer  
   (c) Transport Layer  
   (d) Physical Layer

   answer: b — Internet Layer  
   explanation: The book counts Internet Layer as the odd one out here, reading the stack as Physical, Data Link, Network, Transport and Application. Note that in the usual four-layer TCP/IP model the layers are Network Access, Internet, Transport and Application - there it is Physical Layer that is not a TCP/IP layer name.

16. **Which one is a layer 3 (Network Layer) protocol?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486]*  
   (a) UDP  
   (b) DNS  
   (c) TCP  
   (d) IP

   answer: d — IP  
   explanation: IP is the layer 3 (network layer) protocol - it carries the source and destination addresses used for routing. TCP and UDP are layer 4, and DNS is an application protocol.

17. **OSI model Data Link Layer’s primary function:** *[49th Special BCS nipu bhai mcq 688], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Packet routing  
   (b) Error detection & correction  
   (c) End-to-end communication  
   (d) Data encryption

   answer: b — Error detection & correction  
   explanation: Data Link Layer ensures reliable data transfer between adjacent nodes. Routing → Network Layer End-to-end communication → Transport Layer Encryption → Presentation Layer

18. **Which of the following OSI Layer performs error checking of data?** *[nipu bhai mcq 757]*  
   (a) Network  
   (b) Transport  
   (c) Data link  
   (d) Phvsical

   answer: c — Data link  
   explanation: Data link layer is responsible for error checking.

19. **Which OSI layer is responsible for routing packets between networks?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) Physical layer  
   (b) Data Link layer  
   (c) Network layer  
   (d) Presentation layer

   answer: c — Network layer  
   explanation: Network Layer of the OSI model is responsible for routing packets between different networks. Its main functions include: ▪ Routing: Determines the best path for data transmission between networks. ▪ Logical addressing: Uses IP addresses to identify source and destination devices. ▪ Packet forwarding: Forwards packets toward their destination.

20. **In an LLM, a token is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) A password for API access  
   (b) A unit of text the model processes  
   (c) A neural network layer  
   (d) A GPU instruction

   answer: b — A unit of text the model processes  
   explanation: A token is a small unit of text processed by a Large Language Model (LLM).

21. **Which protocol operates at the Application Layer to provide automatic dynamic IP address configuration to host devices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 782]*  
   (a) ARP  
   (b) DHCP  
   (c) ICMP  
   (d) IGMP

   answer: b — DHCP  
   explanation: ARP (Address Resolution Protocol): Maps IP addresses to physical MAC addresses at the Data Link Layer on a local area network (LAN). DHCP (Dynamic Host Configuration Protocol): Automatically assigns dynamic IP addresses to devices at the Application Layer. ICMP (Internet Control Message Protocol): Used for network diagnostics and error reporting (such as ping) at the Network Layer. IGMP (Internet Group Management Protocol): Manages IP multicast group memberships at the Network Layer.

22. **What is the fundamental difference between TCP and UDP headers in terms of header size and fields?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) TCP header is bytes, UDP header is 20 bytes.  
   (b) TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  
   (c) TCP header lacks port numbers, UDP header includes sequence numbers.  
   (d) Both TCP and UDP headers are fixed at 12 bytes with mandatory options.

   answer: b — TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  
   explanation: TCP: Uses sequence numbers, acknowledgment numbers, flags, and other fields to provide reliable, ordered data delivery. Its header is at least 20 bytes and can grow to 60 bytes with options. UDP: Has only four 2-byte fields: source port, destination port, length, and checksum. Therefore, its header is always 8 bytes.

23. **What is the main purpose of ICMP-** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) File transfer  
   (b) Hostname resolution  
   (c) Network error reporting and diagnostic messaging  
   (d) Dynamic IP address allocation

   answer: c — Network error reporting and diagnostic messaging  
   explanation: ICMP (Internet Control Message Protocol) used for network diagnostics and error reporting (such as ping) at the Network Layer.

24. **Which command-line tool provides active socket connections, listening ports, and routing tables on Linux/Windows hosts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) dig  
   (b) ipconfig  
   (c) netstat  
   (d) arp

   answer: c — netstat  
   explanation: | Command | Primary Function | Layer (OSI) | Primary OS | |---|---|---|---| | dig | Queries Domain Name System (DNS) servers for records | Application | Linux / macOS | | ipconfig | Displays and manages local TCP/IP configurations | Network | Windows | | netstat | Displays active connections, listening ports, and routing tables | Transport / Network | Windows / Linux / macOS | | arp | Displays and modifies the local IP-to-MAC address mappings | Data Link | Windows / Linux / macOS |

25. **An administrator executes a packet capture using Wireshark and notices TCP flags set to SYN followed by SYN-ACK, but the client repeatedly sends RST instead of ACK. What condition does this pattern most strongly indicate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) Normal 3-way TCP handshake completion  
   (b) Port scanning or host discovery activity  
   (c) DNS cache poisoning attack  
   (d) Maximum Transmission Unit (MTU) path discovery

   answer: b — Port scanning or host discovery activity  
   explanation: In a TCP handshake, the client normally responds to the server’s SYN-ACK with an ACK. If the client instead sends an RST (Reset), it indicates that the connection is being rejected or aborted. This behavior can occur during port scanning or host discovery, where probes elicit responses but connections are not completed. However, an RST alone does not prove scanning; other client or application conditions can cause it too.

26. **Which layer of the TCP/IP model corresponds to the combined Data Link and Physical layers of the OSI model?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Internet Layer  
   (b) Network Access Layer  
   (c) Transport Layer  
   (d) Application Layer

   answer: b — Network Access Layer  
   explanation: The TCP/IP model's Network Access (link) layer does the work of both the OSI Data Link and Physical layers — framing, MAC addressing and the actual transmission of bits.

27. **Which layer is responsible for routing in OSI model?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Network  
   (b) Transport  
   (c) Data Link  
   (d) Session

   answer: a — Network  
   explanation: \*\*Network :\*\* The Network Layer ( layer 3 ) of the OSI model responsible for logical addressing, routing, and end-to-end packet delivery across interconnected networks. Transport: Ensures reliable data delivery between end systems. \*\*Data Link:\*\* Handles node-to-node data transfer and error detection. \*\*Session:\*\* Manages sessions/communication between applications.

28. **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) IP, ICMP  
   (b) ARP, IP  
   (c) TCP, IP  
   (d) UDP, TCP

   answer: d — UDP, TCP  
   explanation: **TCP** and **UDP** are the two main transport-layer protocols. They carry data between processes (port to port) on two hosts.

   IP and ICMP work at the network layer, and ARP links the network layer to the data link layer, so every other pair contains at least one protocol that is not a transport-layer protocol.

29. **The major function of the transport layer in the OSI model is to perform** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Peer-to-peer message encryption  
   (b) Node-to-node message delivery  
   (c) Transparent transfer of data between end-users  
   (d) None of the above

   answer: c — Transparent transfer of data between end-users  
   explanation: The **transport layer** (layer 4) is responsible for process-to-process (end-to-end) delivery of the whole message, giving transparent transfer of data between end users. Node-to-node delivery is the job of the data link layer, and encryption belongs to the presentation layer.

   **Main functions of the transport layer:**

   - **Service-point addressing:** uses port addresses so the message reaches the correct process on the destination computer.
   - **Segmentation and reassembly:** divides a message into segments, each with a sequence number, and reassembles them at the receiver.
   - **Flow control:** stops a fast sender from overwhelming a slow receiver.
   - **Error control:** makes sure the whole message arrives without damage, loss or duplication, using retransmission.
   - **Connection control:** connectionless (UDP) or connection-oriented (TCP).

30. **The Open Systems Interconnection (OSI) model has __ layers.** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) 6  
   (b) 4  
   (c) 9  
   (d) 7

   answer: d — 7  
   explanation: The **OSI** model has **7 layers**: Physical, Data Link, Network, Transport, Session, Presentation and Application. The TCP/IP model has 4 (or 5) layers.

31. **A handshaking procedure takes place in ______** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977]*  
   (a) TCP  
   (b) UDP  
   (c) ARP  
   (d) Both A and B

   answer: a — TCP  
   explanation: TCP is connection-oriented. Before data is sent it uses a three-way handshake (SYN, SYN-ACK, ACK) so that both sides synchronize sequence numbers and agree to communicate.

   UDP is connectionless and sends data without any handshake, and ARP simply maps an IP address to a MAC address with a request/reply.

32. **Which of the following is the protocol data unit (PDU) for the application layer in the Internet stack?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*  
   (a) Segment  
   (b) Datagram  
   (c) Message  
   (d) Frame

   answer: c — Message  
   explanation: The PDU is the unit of data at each layer:

   - Physical layer: bit
   - Data link layer: frame
   - Network layer: packet (datagram)
   - Transport layer: segment (TCP) or user datagram (UDP)
   - Application layer: **message**

33. **The Open Systems Interconnection (OSI) model has ____ layers.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   (a) 6  
   (b) 4  
   (c) 9  
   (d) 7

   answer: d — 7  
   explanation: The OSI model has **7 layers**:

   - Application
   - Presentation
   - Session
   - Transport
   - Network
   - Data link
   - Physical

34. **Handshaking procedure takes place in ______** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   (a) TCP  
   (b) UDP  
   (c) ARP  
   (d) Both A and B

   answer: a — TCP  
   explanation: **TCP** is connection-oriented, so before sending data it sets up a connection with a **three-way handshake** (SYN, SYN-ACK, ACK). UDP is connectionless and sends data without any handshake, and ARP is a simple request/reply for MAC addresses.

35. **______ provides a connection-oriented reliable service for sending messages.** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   (a) TCP  
   (b) IP  
   (c) UDP  
   (d) None of these

   answer: a — TCP  
   explanation: **TCP** (Transmission Control Protocol) is connection-oriented: it sets up a connection first, then delivers data reliably and in order using sequence numbers, acknowledgements and retransmission. IP is connectionless and best-effort, and UDP is connectionless and unreliable.

36. **Which of the following sends data packets over an unprotected (unreliable) system?** *[Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1021]*  
   (a) OSL  
   (b) NAT  
   (c) TCP  
   (d) UDP

   answer: d — UDP  
   explanation: **UDP** (User Datagram Protocol) sends datagrams (packets) without connection setup, acknowledgements or retransmission, so delivery is not guaranteed. It works like TCP but drops all the error-checking and back-and-forth communication, which makes it faster but unprotected. TCP, by contrast, is reliable and connection-oriented.

37. **Email protocols belong to which of the following layers?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) Physical layer  
   (b) Data link layer  
   (c) Application layer  
   (d) TCP layer

   answer: c — Application layer  
   explanation: Email protocols such as SMTP, POP3 and IMAP work at the **application layer**, because they deal directly with user services. The physical and data link layers only move bits and frames.

38. **How many layers does the Internet protocol suite (TCP/IP) have?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   (a) 7  
   (b) 5  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: The TCP/IP (Internet protocol suite) model has **4 layers**: Application, Transport, Internet and Network Access (Link). The OSI model has 7 layers; some textbooks show a 5-layer hybrid model, but the standard TCP/IP suite is 4 layers.

39. **How many layers are there in the software part of the networking framework (OSI model)?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) Three  
   (b) Seven  
   (c) Four  
   (d) Five

   answer: d — Five  
   explanation: The book marks (b), but its own explanation counts five software layers. Seven is the total number of OSI layers, not the software part.

   - **Software layers:** Application, Presentation, Session, Transport and Network (5).
   - **Hardware layers:** Data Link and Physical (2).
   - **Host layers:** Application, Presentation, Session, Transport.
   - **Media layers:** Network, Data Link and Physical.

40. **How many layers are there in the Internet protocol suite (TCP/IP)?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) 7  
   (b) 5  
   (c) 3  
   (d) 4

   answer: d — 4  
   explanation: The Internet protocol suite (TCP/IP model) has **4 layers**:

   - Application layer
   - Transport layer
   - Internet layer
   - Network access (link) layer

   The 7-layer model is OSI, and some textbooks show a 5-layer hybrid model, but the standard TCP/IP suite has 4.

41. **Which is not a function of the data link layer?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) Error control  
   (b) Adding MAC address  
   (c) Cabling  
   (d) None

   answer: c — Cabling  
   explanation: The data link layer handles framing, physical (**MAC**) addressing, **error control** and flow control. **Cabling** (wires, connectors and the physical signals) belongs to the **physical layer**, not the data link layer.

42. **In TCP/IP model which one is not a valid layer?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) Application Layer  
   (b) Internet Layer  
   (c) Transport Layer  
   (d) Physical Layer

   answer: d — Physical Layer  
   explanation: The TCP/IP model has four layers: **Application, Transport, Internet and Network Access (Link)**. There is no separate **Physical Layer** — that is a layer of the OSI model; in TCP/IP its job is folded into the Network Access layer.

43. **Which one is a layer 3 (Network Layer) protocol?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) UDP  
   (b) DNS  
   (c) TCP  
   (d) IP

   answer: d — IP  
   explanation: **IP (Internet Protocol)** works at the network layer (layer 3) and handles logical addressing and routing of packets. TCP and UDP are transport layer (layer 4) protocols, and DNS is an application layer protocol.

## Subnetting & IP Addressing (38)

1. **What is the primary function of Network Address Translation (NAT)?** *[Officer (IT) 2026 nipu bhai mcq 465]*  
   (a) Encrypt network traffic  
   (b) Convert private IP addresses into public IP addresses  
   (c) Assign MAC addresses  
   (d) Block viruses

   answer: b — Convert private IP addresses into public IP addresses  
   explanation: NAT rewrites the private IP address of a host into a public one on the way out and back again on the way in, so a whole private LAN can share a few public addresses. It does not encrypt traffic, hand out MAC addresses or block viruses.

2. **Which is a Class A IP Address?** *[Senior Officer (IT) 2026 nipu bhai mcq 465], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) 10.25.16.5  
   (b) 172.16.10.1  
   (c) 192.168.1.10  
   (d) 224.0.0.5

   answer: a — 10.25.16.5  
   explanation: Class A runs from 1.0.0.0 to 126.255.255.255, so 10.25.16.5 is Class A. 172.16.10.1 is Class B, 192.168.1.10 is Class C and 224.0.0.5 is Class D, which is reserved for multicast.

3. **Which is a Private IP Address?** *[Senior Officer (IT) 2026 nipu bhai mcq 466], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) 8.8.8.8  
   (b) 172.16.5.10  
   (c) 200.1.1.1  
   (d) 150.10.10.5

   answer: b — 172.16.5.10  
   explanation: Private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16, so 172.16.5.10 is private. 8.8.8.8, 200.1.1.1 and 150.10.10.5 are all public addresses that can be routed on the internet.

4. **192.168.1.100 এই IP address টি কোন class এর অন্তর্ভুক্ত?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 466]*  
   (a) Class A  
   (b) Class B  
   (c) Class C  
   (d) Class D

   answer: c — Class C  
   explanation: The first octet 192 falls in 192-223, which is Class C. Class A is 1-126, Class B is 128-191 and Class D (multicast) is 224-239.

5. **What is the broadcast address of 192.168.10.1/26?** *[Senior Officer (IT) 2026 nipu bhai mcq 466], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) 192.168.10.0  
   (b) 192.168.10.62  
   (c) 192.168.10.63  
   (d) 192.168.10.255

   answer: c — 192.168.10.63  
   explanation: Given IP Address: 192.168.10.1/26 Subnet mask: 255.255.255.192 Block size: 256 – 192 = 64 Subnet range: 192.168.10.0 – 192.168.10.63 Broadcast: 192.168.10.63

6. **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 483]*  
   (a) /20  
   (b) /24  
   (c) /23  
   (d) /21

   answer: b — /24  
   explanation: 2.2.2. 64/20 means 20 bits is assigned for network. We need 10 subnets so 10 + 2 =12 next highest power of 2 is 4(2^4=16) , the 4 bits will be borrowed from the host and added to the network portion. So our /20 network bits becomes /24 which represent the mask.

7. **কোনটি Private IP address?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) 192.169.10.10  
   (b) 11.5.10.10  
   (c) 1.1.1.1  
   (d) 172.16.5.3

   answer: d — 172.16.5.3  
   explanation: The private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. 172.16.5.3 falls inside 172.16.0.0/12, while 192.169.10.10, 11.5.10.10 and 1.1.1.1 are all public.

8. **What is not the advantage of IPV6 over IPV4?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) longer address  
   (b) Classification of traffic  
   (c) More real IP addresses  
   (d) Jumbo Payload

   answer: a — longer address  
   explanation: A longer address is not an advantage in itself; it is simply what IPv6 has, and it makes headers bigger. The real gains are traffic classification with the flow label, a far larger supply of real addresses and jumbo payload support.

9. **Which of the following TCP/IP addresses constitute the loopback address?** *[ICB Assistant Programmer 2017 nipu bhai mcq 486], [Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 486]*  
   (a) 1.1.1.1  
   (b) 255.255.255.255  
   (c) 127.0.0.0  
   (d) 127.0.0.1

   answer: d — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address a host uses to talk to itself; pinging it tests the local TCP/IP stack without touching the network. 127.0.0.0 is the network id of that block, not a usable address.

10. **Which Windows command performs a DNS query?** *[nipu bhai mcq 765]*  
   (a) ipconfig  
   (b) nslookup  
   (c) netstat  
   (d) tracert

   answer: b — nslookup  
   explanation: nslookup google.com এটি DNS server-কে query করে domain-এর IP address জানতে পারে। \*\*Example:\*\* google.com → IP address

11. **How many usable host addresses are there in a /26 IPv4 subnet?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) 30  
   (b) 64  
   (c) 126  
   (d) 62

   answer: d — 62  
   explanation: IPv4 subnet = /26 Number of host bits, 32 − 26 = 6 Usable hosts = $2^{\text{host bits}} - 2 = 2^6 - 2 = 62$

12. **The network address of host 172.16.45.200/20 is —** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) 172.16.40.0  
   (b) 172.16.32.0  
   (c) 172.16.45.0  
   (d) 172.16.0.0

   answer: b — 172.16.32.0  
   explanation: IP address = 172.16.45.200 CIDR = /20 subnet mask: /20=255.255.240.0 block size: 256−240=16 The third octet ranges are: 0–15, 16–31, 32–47, 48–63 Since 45 falls between 32 and 47, so the network address is: 172.16.32.0

13. **In Linux system administration, which file contains the local host-to-IP address static mappings?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) /etc/resolv.conf  
   (b) /etc/hosts  
   (c) /etc/network/interfaces  
   (d) /etc/nsswitch.conf

   answer: b — /etc/hosts  
   explanation: /etc/hosts → file stores static mappings between IP addresses and hostnames on a Linux system. The system checks this file before querying any external DNS server. /etc/resolv.conf → Lists the IP addresses of the DNS servers your system uses to look up external domains. /etc/network/interfaces — Configures network interfaces on systems that use this file. /etc/nsswitch.conf — Defines the order in which the system checks sources for information, such as hostname resolution.

14. **What is the default subnet mask for a Class B IPv4 network?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.240

   answer: b — 255.255.0.0  
   explanation: The default subnet masks and CIDR notations for IPv4 network classes are: Class A: 255.0.0.0 (/8) Class B: 255.255.0.0 (/16) Class C: 255.255.255.0 (/24)

15. **What is the maximum number of unable host addresses in in IPv4 subnet with a mask of /27?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) 14  
   (b) 30  
   (c) 32  
   (d) 62

   answer: b — 30  
   explanation: A /27 mask leaves 5 host bits, so the subnet holds 2⁵ = 32 addresses. One is the network address and one is the broadcast address, so 32 − 2 = 30 addresses are usable by hosts.

16. **You need to subnet the 10.1.0.0/16 network into small subnets that can support at least 5 host interfaces per point-to-point link or small segment with minimal wasted IP addresses. Which subnet mask offers the maximum efficiency?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) /28  
   (b) /29  
   (c) /30  
   (d) /31

   answer: b — /29  
   explanation: Prefix length = 32 – 3 = 29 Therefore, the subnet mask is 255.255.255.248 (/29).

17. **A network administrator splits the network 172.16.0.0/24 into subnets of /28 how many total subnets are created, and how many usable host?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) Total subnets: 16, Usable hosts per subnet: 14  
   (b) Total subnets: 32, Usable hosts per subnet: 30  
   (c) Total subnets: 8, Usable hosts per subnet: 6  
   (d) Total subnets: 64, Usable hosts per subnet: 62

   answer: a — Total subnets: 16, Usable hosts per subnet: 14  
   explanation: Number of subnets = $2^{\text{new prefix}-\text{original prefix}} = 2^{28-24} = 2^4 = 16$ Host bits: 32 – 28 = 4 Total addresses per subnet: $2^4 = 16$

18. **Which technique allows subnets of different sizes within the same network?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810]*  
   (a) NAT  
   (b) VLSM  
   (c) VLAN  
   (d) STP

   answer: b — VLSM  
   explanation: \*\*Variable Length Subnet Mask (VLSM)\*\* allows subnets of different sizes within the same network.

19. **IPv4 address size is:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) 16-bit  
   (b) 32-bit  
   (c) 64-bit  
   (d) 128-bit

   answer: b — 32-bit  
   explanation: IPv4 = 32-bit address. IPv6 = 128 bits address

20. **What is the correct binary representation of the IP address 192.168.1.1?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) 11000000.10101000.00000001.00000001  
   (b) 10100000.10101000.00000001.00000001  
   (c) 11000000.10001000.00000001.00000001  
   (d) 11000000.10101000.00000011.00000001

   answer: a — 11000000.10101000.00000001.00000001  
   explanation: 192=11000000, 168=10101000, 1=00000001 | Decimal | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 | |---|---|---|---|---|---|---|---|---| | 192 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | | 168 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

21. **Which statement best describes a public IP address?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) Used only within a local network  
   (b) Not routable on the Internet  
   (c) Assigned only by local routers  
   (d) Unique and globally routable on the Internet

   answer: d — Unique and globally routable on the Internet  
   explanation: Public IP = globally routable. A public IP address is an address used to identify a device/network on the Internet. It is like our home address. The public IP is globally routable, meaning Internet routers can use it to route traffic across the Internet.

22. **An IP address 192.168.3.0 is given and 254 usable hosts are needed. What is the CIDR value and subnet mask?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) 255.255.255.0  
   (b) 255.255.255.128  
   (c) 255.255.255.192  
   (d) 255.255.254.0

   answer: a — 255.255.255.0  
   explanation: 254 usable hosts need 254 + 2 = 256 addresses = $2^8$, so 8 host bits are needed. 32 − 8 = 24 network bits, so:

   - **CIDR value:** /24
   - **Subnet mask:** 255.255.255.0

   /25 (255.255.255.128) gives only 126 hosts and /26 only 62. /23 (255.255.254.0) gives 510 hosts, more than needed.

23. **What is the maximum number of IP addresses that can be assigned to hosts on a local subnet that uses the 255.255.255.224 subnet mask?** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) 16  
   (b) 32  
   (c) 31  
   (d) 30

   answer: d — 30  
   explanation: 255.255.255.224 = /27, so 32 − 27 = 5 host bits.

   - Total addresses = 2^5 = 32
   - Usable host addresses = 32 − 2 = **30** (the network address and the broadcast address cannot be given to hosts).

24. **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) 12.0.0.1  
   (b) 168.172.19.39  
   (c) 172.15.14.36  
   (d) 192.168.24.43

   answer: d — 192.168.24.43  
   explanation: The private IPv4 ranges are:

   - 10.0.0.0 – 10.255.255.255
   - 172.16.0.0 – 172.31.255.255
   - 192.168.0.0 – 192.168.255.255

   **192.168.24.43** is in the third range. 172.15.14.36 is just outside the 172.16–172.31 range, and the other two are public addresses.

25. **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) /20  
   (b) /24  
   (c) /23  
   (d) /21

   answer: b — /24  
   explanation: To make 10 subnets we need s subnet bits with 2^s ≥ 10.

   - 2^3 = 8 (not enough), 2^4 = 16 (enough), so s = 4.

   New prefix length = 20 + 4 = **/24**.

26. **On a class B network, how many hosts are available at each site with a subnet mask of 248?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 924]*  
   (a) 16,382  
   (b) 8,190  
   (c) 4,094  
   (d) 2,046

   answer: d — 2,046  
   explanation: A class B address has 16 host bits. A mask of 248 in the third octet is 255.255.248.0 = `11111000.00000000`, so 5 bits are borrowed for subnets and 3 + 8 = **11 host bits** remain.

   Hosts per subnet = $2^{11} - 2$ = 2048 - 2 = **2,046** (the network and broadcast addresses cannot be given to hosts).

   | Mask | Host bits | Hosts per subnet |
   |---|---|---|
   | 255.255.224.0 | 13 | 8,190 |
   | 255.255.240.0 | 12 | 4,094 |
   | 255.255.248.0 | 11 | 2,046 |
   | 255.255.252.0 | 10 | 1,022 |

27. **A Class C IP address uses ___ bits for the network part.** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) 8  
   (b) 16  
   (c) 24  
   (d) 30

   answer: c — 24  
   explanation: In classful addressing, a **Class C** address uses the first **24 bits** (3 octets) for the network and the last 8 bits for hosts (default mask 255.255.255.0). Class A uses 8 and Class B uses 16 network bits.

28. **A class C network address is 192.168.10.0 and the subnet mask is 255.255.255.192. How many valid hosts per subnet can be obtained?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   (a) 62  
   (b) 30  
   (c) 14  
   (d) 6

   answer: a — 62  
   explanation: Mask 255.255.255.192 = /26, so the last octet `11000000` has **6 host bits**.

   - Addresses per subnet = $2^6$ = 64
   - Valid hosts = 64 − 2 = **62** (one address is the network ID and one is the broadcast address).

   30, 14 and 6 would be the answers for /27, /28 and /29.

29. **How many IP addresses can be assigned using the IPv4 technique?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985]*  
   (a) $2^{32}$  
   (b) $2^{64}$  
   (c) $4^{32}$  
   (d) $4^{64}$

   answer: a — $2^{32}$  
   explanation: An IPv4 address is 32 bits long. Each bit has 2 values, so the total number of possible IPv4 addresses is $2^{32}$ (about 4.3 billion).

30. **Which one is the loopback address?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) 255.255.255.0  
   (b) 127.0.0.1  
   (c) 255.0.0.0  
   (d) 127.127.127.0

   answer: b — 127.0.0.1  
   explanation: **127.0.0.1** (localhost) is the standard loopback address: traffic sent to it never leaves the computer and comes straight back. 255.255.255.0 and 255.0.0.0 are subnet masks.

31. **Suppose you need to assign IPv4 addresses to two computers of your company so that both computers belong to the same subnet with mask 255.255.255.240. Which of the following is a valid assignment?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   (a) 172.16.5.14 and 172.16.5.17  
   (b) 172.16.5.29 and 172.16.5.33  
   (c) 172.16.5.17 and 172.16.5.29  
   (d) 172.16.5.33 and 172.16.5.4

   answer: c — 172.16.5.17 and 172.16.5.29  
   explanation: 255.255.255.240 is /28, so each subnet has 16 addresses: .0–.15, .16–.31, .32–.47, …

   - .17 and .29 are both in .16–.31 and are usable hosts (not .16 network or .31 broadcast) → **valid**.
   - (a) .14 and .17, (b) .29 and .33, (d) .33 and .4 fall in different subnets.

32. **A Class C IP address has a ______-bit network part.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) 8  
   (b) 16  
   (c) 24  
   (d) 30

   answer: c — 24  
   explanation: Class C uses **24 bits** for the network and 8 bits for hosts.

   | Class | Network bits | Host bits |
   |---|---|---|
   | A | 8 | 24 |
   | B | 16 | 16 |
   | C | 24 | 8 |

33. **To divide a class C network into a maximum of 14 subnets, each capable of having up to 14 hosts, the subnet mask used should be:** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) 255.255.255.0  
   (b) 255.255.255.192  
   (c) 255.255.255.240  
   (d) 255.255.255.78

   answer: c — 255.255.255.240  
   explanation: A class C network has 8 host bits in the last octet.

   - 14 hosts need 4 host bits: $2^4 - 2 = 14$ usable hosts.
   - That leaves 8 - 4 = 4 bits for subnets: $2^4 = 16$ subnets (14 if the all-0s and all-1s subnets are not used).

   Subnet bits 11110000 = 240, so the mask is **255.255.255.240** (/28).

34. **Which of the following TCP/IP addresses constitutes the loopback address?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   (a) 1.1.1.1  
   (b) 255.255.255.255  
   (c) 127.0.0.0  
   (d) 127.0.0.1

   answer: d — 127.0.0.1  
   explanation: A **loopback address** is used to test the network software on the local machine; packets sent to it come straight back to the same host without going on the network. The standard IPv4 loopback address is **127.0.0.1** (localhost). 127.0.0.0 is the network address of that block, and 255.255.255.255 is the limited broadcast address.

35. **To divide a class C network into a maximum of 14 subnets, each capable of having up to 14 hosts, the subnet mask used should be:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) 255.255.255.240  
   (b) 255.255.255.192  
   (c) 255.255.255.78  
   (d) 255.255.255.0

   answer: a — 255.255.255.240  
   explanation: A class C network has 8 host bits. Borrow 4 bits for subnets: 2^4 = 16 subnets (14 usable by the old rule that excludes the all-0s and all-1s subnets). The remaining 4 bits give 2^4 - 2 = 14 hosts per subnet. The last octet is 11110000 = 240, so the mask is **255.255.255.240**.

36. **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   (a) OSI  
   (b) NAT  
   (c) TCP  
   (d) UDP

   answer: b — NAT  
   explanation: Network Address Translation (NAT) is a method of remapping one IP address space into another by changing the address information in the IP header while packets pass through a router. It extends the addressing capability of a network, e.g. letting many private addresses share one public address. TCP and UDP are transport protocols that do not deal with addresses.

37. **Which of the following TCP/IP addresses constitutes the loopback address?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1032]*  
   (a) 1.1.1.1  
   (b) 255.255.255.255  
   (c) 127.0.0.0  
   (d) 127.0.0.1

   answer: d — 127.0.0.1  
   explanation: Loopback is a channel with only one endpoint: it lets client software talk to server software on the **same** computer. The usual loopback address is **127.0.0.1** (`localhost`). 127.0.0.0 is the network address of the loopback block, and 255.255.255.255 is the limited broadcast address.

38. **To divide a class C network into a maximum of 14 subnets, each capable of having up to 14 hosts, the subnet mask used should be:** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042]*  
   (a) 255.255.255.0  
   (b) 255.255.255.192  
   (c) 255.255.255.78  
   (d) 255.255.255.240

   answer: d — 255.255.255.240  
   explanation: **Subnet bits:** we need $2^n - 2 \ge 14$. With $n = 4$: $2^4 - 2 = 14$. So we borrow **4 bits** for subnetting.

   **Host bits:** a Class C network has **8 host bits**. Borrowing 4 leaves $8 - 4 = 4$ host bits, giving $2^4 - 2 = 14$ usable hosts per subnet.

   **Mask:** the last octet becomes $11110000_2 = 240$, so the subnet mask is **255.255.255.240**.

## Network Devices & Configuration (36)

1. **Which network device connects multiple computers within a Local Area Network (LAN)?** *[Officer (IT) 2026 nipu bhai mcq 441], [Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Modem  
   (b) Switch  
   (c) Scanner  
   (d) Printer

   answer: b — Switch  
   explanation: A switch joins many computers inside one LAN and forwards each frame only to the port where the destination MAC address sits. A modem connects the network to the ISP line, while a scanner and a printer are end devices, not connecting devices.

2. **কোন device টি Broadcast traffic আটকাতে পারে?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 448]*  
   (a) Hub  
   (b) Router  
   (c) Switch  
   (d) RJ45

   answer: b — Router  
   explanation: Hub → A hub forwards all incoming traffic to all ports, so it sends broadcast traffic to every connected device. Switch → Sends traffic only to the specific destination port (unicast), but can forward broadcasts within a LAN. Router → Does not forward broadcasts between networks. RJ45 → Connector, not a network device.

3. **Which command is used to find the MAC (Physical) address of a computer in Windows?** *[Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) ping  
   (b) tracert  
   (c) ipconfig /all  
   (d) nslookup

   answer: c — ipconfig /all  
   explanation: ipconfig /all lists every interface with its physical (MAC) address along with the IP address, mask, gateway and DNS servers. ping tests reachability, tracert shows the route and nslookup queries DNS.

4. **Which command is used to test connectivity between devices?** *[Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) ipconfig  
   (b) ping  
   (c) tracert  
   (d) nslookup

   answer: b — ping  
   explanation: ping sends ICMP echo requests and waits for replies, which is the simplest way to check whether another device is reachable. ipconfig shows local settings, tracert lists the hops and nslookup queries DNS.

5. **Which is a Layer 2 Device?** *[Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) Router  
   (b) Switch  
   (c) Gateway  
   (d) Repeater

   answer: b — Switch  
   explanation: A switch is a layer 2 (data link) device - it forwards frames by MAC address. A router and a gateway work at layer 3 and above, and a repeater works at layer 1.

6. **Router processes packets at 1 Gbps; if 10 packets (1200 bytes each) arrive at once, queuing delay for the 10th packet (in µs) is:** *[49th BCS nipu bhai mcq 482]*  
   (a) 96  
   (b) 86.4  
   (c) 115.2  
   (d) 120

   answer: b — 86.4  
   explanation: Each 1200-byte packet is 9,600 bits, which at 1 Gbps takes 9.6 microseconds. The 10th packet must wait for the 9 ahead of it: 9 x 9.6 = 86.4 microseconds.

7. **Operates at the network layer and is used to connect different networks?** *[49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router  
   explanation: A router works at the network layer and joins different networks, forwarding packets by IP address. A hub and a repeater work at the physical layer and a switch at the data link layer.

8. **A path for carrying signals between a source and a destination is known as -** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 484], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484]*  
   (a) Router  
   (b) Channel  
   (c) Link  
   (d) Block

   answer: b — Channel  
   explanation: A channel is the path that carries the signal from source to destination. A link is the physical connection, a router forwards packets and a block is a unit of data.

9. **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) analogue modem  
   (b) digital modem  
   (c) analogue interface  
   (d) interface

   answer: d — interface  
   explanation: An interface is any hardware or software that sits between two devices and lets them communicate. A modem is one particular kind of interface, not the general term.

10. **Which one is the reputed testing standard?** *[nipu bhai mcq 756]*  
   (a) QAI  
   (b) M Bridge awards  
   (c) ISO  
   (d) Microsoft

   answer: c — ISO  
   explanation: ISO is the recognised international standards body, and its standards (such as ISO/IEC 29119 for software testing) are the reputed testing standards. QAI is an institute and the others are not standards bodies.

11. **A PC is connected to a LAN through a switch and router. It wants to communicate with a server located on another network. Which sequence is most appropriate?** *[nipu bhai mcq 757]*  
   (a) PC → Router → Switch → Server  
   (b) PC → Switch → Default Gateway → Remote Network  
   (c) PC → DNS → Switch → Router  
   (d) PC → Hub → DNS → Server

   answer: b — PC → Switch → Default Gateway → Remote Network  
   explanation: For a remote destination: PC ↓ Switch ↓ Default Gateway/Router ↓ Other Networks ↓ Remote Server The default gateway is used when the destination is outside the local subnet.

12. **Four computers are connected using a traditional Ethernet hub. Later, the hub is replaced with an Ethernet switch. Which statement is generally TRUE?** *[nipu bhai mcq 758]*  
   (a) The number of broadcast domains necessarily increases  
   (b) Each switch port can form a separate collision domain  
   (c) CSMA/CD becomes mandatory  
   (d) MAC addresses are no longer required

   answer: b — Each switch port can form a separate collision domain  
   explanation: a switch does not necessarily create separate broadcast domains. VLANs or routers are typically used for broadcast-domain separation.

13. **Match List-I with List-II** *[nipu bhai mcq 759], [nipu bhai mcq 760], [nipu bhai mcq 761], [nipu bhai mcq 762]*  
   | List-I | List-II |
   |---|---|
   | A. Hub | P. Network Layer |
   | B. Switch | Q. Physical Layer |
   | C. Router | R. Data Link Layer |
   | D. Gateway | S. Protocol conversion / higher-layer operation |
   | | A | B | C | D |
   |---|---|---|---|---|
   | a) | Q | R | P | S |
   | b) | R | Q | P | S |
   | c) | Q | P | R | S |
   | d) | P | R | Q | S |

   (a)   
   (b)   
   (c)   
   (d) 

   answer: a —   
   explanation: Hub → L1 | Switch → L2 | Router → L3 | Gateway → Higher layers

14. **Networking** *[nipu bhai mcq 764]*  
   PC: 192.168.10.25/24
   Server: 192.168.20.10
   Which device forwards packets between these networks? [nipu bhai mcq 764]

   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router  
   explanation: দুটি আলাদা network: 192.168.10.0/24 192.168.20.0/24 এক network থেকে অন্য network-এ packet পাঠাতে Router প্রয়োজন।

15. **In telecommunications, what does BGP stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 783]*  
   (a) Basic Gateway Protocol  
   (b) Border Gateway Protocol  
   (c) Broadband Gateway Path  
   (d) Binary Grouping Protocol

   answer: b — Border Gateway Protocol  
   explanation: BGP (Border Gateway Protocol) is the protocol responsible for routing data between different networks on the Internet. Think of BGP as the postal service of the Internet—just as the postal service decides the best route to deliver mail, it determines the most efficient path for data to travel across the web. It’s the protocol that enables different networks, or Autonomous Systems (AS), to communicate and share routing information, ensuring that data packets reach their intended destination.

16. **Which device supplies power and data through a single Ethernet cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) UPS  
   (b) PoE switch  
   (c) Modem only  
   (d) Patch panel

   answer: b — PoE switch  
   explanation: A Power over Ethernet (PoE) switch sends both electrical power and network data simultaneously through a single Ethernet cable to powered devices like IP cameras, VoIP phones, and wireless access points.

17. **Which switching technology breaks loops in Ethernet networks at Layer 2?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) Border Gateway Protocol (BGP)  
   (b) Spanning Tree Protocol (STP)  
   (c) Open Shortest Path Find (OSPF)  
   (d) Virtual Local Area Network (VLAN)

   answer: b — Spanning Tree Protocol (STP)  
   explanation: \*\*STP\*\* prevents Layer 2 loops in Ethernet networks by blocking redundant paths while keeping backup paths available. This helps prevent broadcast storms and duplicate frames.

18. **Which Windows keyboard shortcut is used to switch between display modes (Duplicate, Extend, or Second screen only) when connecting a laptop to a projector?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) Windows + P  
   (b) Windows + D  
   (c) Windows + L  
   (d) Windows + R

   answer: a — Windows + P  
   explanation: a Win + P → Project/Display mode পরিবর্তন করে (Duplicate, Extend, Second screen only) (b) Win + D → Desktop দেখায়/লুকায় (সব window minimize/restore) (c) Win + L → Computer Lock করে (d) Win + R → Run dialog box খুলে

19. **Which network device connects multiple computers within a Local Area Network?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) Modem  
   (b) Switch  
   (c) Scanner  
   (d) Printer

   answer: b — Switch  
   explanation: a Modem → Internet connection-এর জন্য digital ↔ analog signal conversion করে। (b) Switch → GKB LAN-এর একাধিক computer/device-কে সংযুক্ত করে। (c) Scanner → Paper/document-এর image বা text digital form-এ convert করে। (d) Printer → Digital document-এর hard copy তৈরি করে।

20. **The Padma Multipurpose Bridge is how many kilometers long?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) 4.8 km  
   (b) 5.8 km  
   (c) 6.15 km  
   (d) 7.15 km

   answer: c — 6.15 km  
   explanation: The Padma Multipurpose Bridge is 6.15 km long (and 18.10 m wide), making it the longest bridge in Bangladesh.

21. **Which statement always executes at least one block?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) if  
   (b) switch  
   (c) if-else  
   (d) none

   answer: c — if-else  
   explanation: An if-else always runs exactly one of its two blocks: the if-block when the condition is true and the else-block when it is false. A plain if or a switch without a matching case may run nothing at all.

22. **A router processes packets at 1 Gbps; if 10 packets (1200 bytes each) arrive at once, queuing delay for the 10th packet (in µs) is:** *[49th Special BCS (Computer Science) nipu bhai mcq 827]*  
   (a) 96  
   (b) 86.4  
   (c) 115.2  
   (d) 120

   answer: b — 86.4  
   explanation: \*\*Given:\*\* Router speed = 1 Gbps = 10^9bits/sec Packet size = 1200 bytes 1 byte = 8 bits \*\*Packet size in bits:\*\* 1200 × 8 = 9600 bits Transmission time per packet: $9600/10^9 = 9.6 \times 10^{-6}$ s = 9.6µs For 10 packets arriving simultaneously, the 10th packet waits for 9 packets. 9 × 9.6 = 86.4 µs

23. **Which command is used to display the IP configuration on a Windows host?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) ipconfig  
   (b) route print  
   (c) netstat  
   (d) tracert

   answer: a — ipconfig  
   explanation: ipconfig shows Windows IP config. | | | |---|---| | ipconfig | Shows Windows IP configuration | | route print | Displays the routing table of the computer. | | netstat | Show network connection | | tracert | Shows the path packets take to reach a destination. |

24. **Which command is used to view active connections and ports?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) netstat  
   (b) ping  
   (c) nslookup  
   (d) ipconfig

   answer: a — netstat  
   explanation: netstat : Shows active network connections, listening ports, and statistics. ping: Tests connectivity to a host. nslookup: Queries DNS information for a domain. ipconfig: Shows IP configuration of the system.

25. **An administrator is troubleshooting network connectivity and would like to view the path that packets are taking from workstation A to server 1. Which of the following command line tools is MOST appropriate to use?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   (a) traceroute  
   (b) dig  
   (c) ping  
   (d) route

   answer: a — traceroute  
   explanation: \*\*Traceroute\*\* (called tracert in Windows) is used to identify the path that network packets take to reach a destination. It shows the sequence of router or hops through which the packets travel from the souce to the destination. \*\*Bash:\*\* ```bash traceroute google.com ``` \*\*Output:\*\* ``` 1- 192.168.1.1 2- 10.10.0.1 3- 172.16.5.1 4- google.com ```

26. **Which of the following network devices extends the transmission distance by amplifying signals between segments of the same type?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) Bridge  
   (b) Gateway  
   (c) Repeater  
   (d) Router

   answer: c — Repeater  
   explanation: A **repeater** receives a weak signal, regenerates (amplifies) it and retransmits it, extending the transmission distance between segments of the same type. It works at the physical layer.

   A bridge filters frames by MAC address, a router forwards packets between different networks, and a gateway converts between different protocols.

27. **Which of the following network devices extends the communication range by regenerating signals?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
   (a) Router  
   (b) Bridge  
   (c) Repeater  
   (d) Gateway

   answer: c — Repeater  
   explanation: A **repeater** regenerates (strengthens) weak signals and retransmits them, so signal loss is reduced and the communication distance increases.

   - Repeater → regenerates the signal
   - Hub → connects network devices
   - Switch → forwards data frames
   - Router → connects different networks

28. **Which of the following statements is connected with a managed switch?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) It can configure each port differently and make VLANs  
   (b) It can manage traffic like a router  
   (c) It can ensure transport layer security  
   (d) None of the above

   answer: a — It can configure each port differently and make VLANs  
   explanation: A **managed switch** can be configured: each port can get its own settings (speed, VLAN, QoS, port security) and the switch can create **VLANs**.

   It is still a layer-2 device, so it does not route traffic between networks like a router, and it does not provide transport layer security (TLS).

29. **The _____ is an HFC network device installed inside the distribution hub that receives data from the internet and passes them to the combiner.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) CM  
   (b) CMTS  
   (c) DOCSIS  
   (d) MCNS

   answer: b — CMTS  
   explanation: A cable (HFC) network uses two devices for data:

   - **CM (Cable Modem):** installed at the subscriber's premises; it is similar to an ADSL modem.
   - **CMTS (Cable Modem Transmission/Termination System):** installed by the cable company inside the distribution hub. It receives data from the internet and passes them to the combiner, which sends them to the subscribers, and vice versa.

   **DOCSIS** (Data Over Cable System Interface Specification) is not a device; it is the standard that defines the protocols used between the CMTS and the CM. MCNS is the industry group that created DOCSIS.

30. **A single switch port is considered as** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) A separate unicast domain  
   (b) A separate broadcast domain  
   (c) A separate multicast domain  
   (d) A separate collision domain

   answer: d — A separate collision domain  
   explanation: Each port of a Layer 2 switch is a **separate collision domain**, because the switch forwards frames only to the right port and each port has its own dedicated link. A hub, by contrast, puts all its ports in one collision domain. All ports of a switch (without VLANs) are still in the same broadcast domain; only a router (or VLANs) separates broadcast domains.

31. **An access point operates in which layer of the OSI model?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*  
   (a) Data link Layer  
   (b) Presentation layer  
   (c) Physical layer  
   (d) Transport layer

   answer: a — Data link Layer  
   explanation: A wireless **access point** is a layer 2 (**data link layer**) device. Like a switch or bridge, it forwards frames using MAC addresses, connecting wireless clients to the wired LAN. It cannot create a new network by itself; a router (layer 3) does that.

32. **Which information is wrong for a switch?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956]*  
   (a) Stores MAC address table  
   (b) Operates on data link layer  
   (c) Forwards the packet to the intended computer  
   (d) Has no memory

   answer: d — Has no memory  
   explanation: A switch is a layer-2 (data link layer) device. It learns which MAC address is on which port and keeps this in a **MAC address table**, then forwards each frame only to the intended computer.

   To keep that table (and to buffer frames) a switch **must have memory**, so "Has no memory" is the wrong statement.

33. **Which information is wrong for a Switch?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   (a) Stores MAC address table  
   (b) Operates on Data Link Layer  
   (c) Forwards the packet to the intended computer  
   (d) Has no memory

   answer: d — Has no memory  
   explanation: A switch works at the Data Link layer and keeps a MAC address table so it can forward each frame only to the intended computer. To store that table (and to buffer frames) it must have memory, so "Has no memory" is the wrong statement.

34. **Which of the following statements about the connecting devices between LANs is accurate?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) A gateway converts the protocols of the first to third layers of the OSI basic reference model  
   (b) A bridge relays frames based on IP address  
   (c) A repeater extends transmission distance by amplifying the signal between segments of the same type  
   (d) A router relays frames based on MAC address

   answer: c — A repeater extends transmission distance by amplifying the signal between segments of the same type  
   explanation: A **repeater** works at the physical layer: it regenerates/amplifies the signal so the same type of segment can be extended further.

   - A gateway can convert protocols up to the application layer (all seven layers), not only layers 1–3.
   - A bridge (like a switch) forwards frames using Layer 2 **MAC** addresses, not IP addresses.
   - A router forwards packets using Layer 3 **IP** addresses, not MAC addresses.

35. **A host machine is unable to communicate with the Google server. Which command is the most appropriate to run at the host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   (a) telnet 192.168.1.1  
   (b) ping 192.168.1.1  
   (c) tracert 192.168.1.1  
   (d) ftp 192.168.1.1

   answer: c — tracert 192.168.1.1  
   explanation: `tracert` (traceroute) shows the path a packet takes to a destination and lists every router (hop) it passes, with the time for each hop. The hop where the replies stop shows which intermediate device is failing. `ping` only tells whether the destination is reachable, not where the failure is.

36. **In data communication which device converts digital data to analog signal?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) Router  
   (b) Modem  
   (c) Switch  
   (d) HUB

   answer: b — Modem  
   explanation: A **modem** (modulator-demodulator) **modulates** digital data into an analog signal for sending over telephone/cable lines and **demodulates** the analog signal back to digital at the other end. Routers, switches and hubs forward digital data and do not do this conversion.

## Multiplexing & Data Rate (21)

1. **Which of the following is an appropriate description of throughput in a computer system?** *[Senior Officer (IT) 2025 nipu bhai mcq 582]*  
   (a) The time required to complete one process.  
   (b) The number of processes completed in a unit of time.  
   (c) The total CPU time spent per process.  
   (d) The ratio of busy to idle CPU time.

   answer: b — The number of processes completed in a unit of time.  
   explanation: Throughput is the number of processes completed per unit of time. Time for one process is turnaround time, not throughput.

2. **If link transmits 4000 frames per second and each slot has 8 bits, the transmission rate of circuit of this TDM is ______.** *[nipu bhai mcq 752]*  
   (a) 64 Kbps  
   (b) 32 Mbps  
   (c) 32 Kbps  
   (d) 64 Mbps

   answer: c — 32 Kbps  
   explanation: 15. Given the following statements : i) Frequency Division Multiplexing is a technique that can be applied when the bandwidth of a link is greater than combined bandwidth of signals to be transmitted. ii) Wavelength Division Multiplexing (WDM) is an analog multiplexing Technique to combine optical signals. iii) WDM is a Digital Multiplexing Technique. iv) TDM is a Digital Multiplexing Technique. [nipu bhai mcq 752] a) i, ii, iii, iv are true b) i, ii, iii, iv are false c) i, ii, iv true and iii false d) none Ans: c

3. **A pure ALOHA Network transmits 200 bit frames using a shared channel with 200 Kbps bandwidth. If the system (all stations put together) produces 500 frames per second, then the throughput of the system is ______.** *[nipu bhai mcq 752]*  
   (a) 0.384  
   (b) 0.184  
   (c) 0.286  
   (d) 0.586

   answer: b — 0.184  
   explanation: A 200-bit frame on a 200 kbps channel takes 200/200000 = 1 ms, so with 500 frames per second the offered load is G = 500 × 0.001 = 0.5. For pure ALOHA the throughput is S = G × e^(−2G) = 0.5 × e^(−1) = 0.184.

4. **Which mode is being used?** *[nipu bhai mcq 756]*  
   (a) Simplex  
   (b) Full-duplex  
   (c) Half-duplex  
   (d) Multiplex

   answer: c — Half-duplex  
   explanation: | Mode | Communication | |---|---| | Simplex | One direction only | | Half-duplex | Both directions, one at a time | | Full-duplex | Both directions simultaneously | Example of half-duplex: Walkie-talkie.

5. **If a channel has a bandwidth of 3 MHz and a Signal-to-Noise Ratio (SNR) of 31 (or approximately 15 dB), what is the theoretical maximum channel capacity according to Shannon's Capacity Theorem?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) 3 Mbps  
   (b) 12 Mbps  
   (c) 15 Mbps  
   (d) 30 Mbps

   answer: c — 15 Mbps  
   explanation: Given, Bandwidth, B = 3MHz = $3 \times 10^6$ Hz Signal-to-Noise Ratio, SNR = 31 Substitute the values into the formula: $C = B \log_2(1 + SNR)$ $C = 3 \times 10^6 \log_2(1 + 31)$ $C = 3 \times 10^6 \log_2(32)$ Since, $\log_2(32) = 5$, $C = 3 \times 10^6 \times 5$ $C = 15 \times 10^6$ bps = 15 Mbps

6. **Which video compression standard is widely used in modern surveillance systems?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810]*  
   (a) MPEG-1  
   (b) BMP  
   (c) TIFF  
   (d) H.265 (HEVC)

   answer: d — H.265 (HEVC)  
   explanation: Modern surveillance systems rely on efficient video compression to store and transmit high-quality footage while minimizing bandwidth and storage use. ▪ \*\*H.265 (HEVC)\*\* – High Efficiency Video Coding – is the \*\*most widely used\*\* standard today. It offers about \*\*50% better compression\*\* than H.264 while maintaining similar visual quality. ▪ \*\*MPEG-1\*\* is outdated, and \*\*BMP\*\* and \*\*TIFF\*\* are image formats, not video compression standards.

7. **During a phone conversation, which mode of communication takes place?** *[49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) Simplex  
   (b) Full-duplex  
   (c) Half-duplex  
   (d) Multiplex

   answer: b — Full-duplex  
   explanation: Full-duplex is a bi-directional communication simultaneously. Sender can send data and receiver can receive data simultaneously in both direction. | Communication Mode | Direction of Data Transmission | Example | |---|---|---| | Simplex | Data flows in one direction only | Keyboard → Computer, Traditional monitor | | Half-duplex | Data flows in both directions but not at the same time | Walkie-talkie | | Full-duplex | Data flows in both directions at the same time | Telephone call | | Multiplex | Multiple signals share one communication channel | Cable TV |

8. **____ combines multiple signals over a single medium by assigning different time slots.** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) FDM  
   (b) TDM  
   (c) WDM  
   (d) SDM

   answer: b — TDM  
   explanation: Time-division multiplexing (TDM) combines multiple signals over a single medium by assigning different time slots. \*\*FDM :\*\* Signals use different frequencies.Example: Radio. \*\*TDM (Correct) :\*\* Signals use different time slots. Example: Telephone system. \*\*WDM :\*\* Signals use different light wavelengths. Example: Fiber optics. \*\*SDM :\*\* Signals use different physical paths. Example: Multiple cables.

9. **Which one below is the most bandwidth efficient digital modulation?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) BPSK  
   (b) QPSK  
   (c) FSK  
   (d) 16 QAM

   answer: d — 16 QAM  
   explanation: 16-QAM carries 4 bits per symbol, making it more bandwidth-efficient than BPSK, QPSK, and FSK.

10. **The main disadvantage of TDM over FDM is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) Higher BW requirement  
   (b) Noise immunity  
   (c) Complex Synchronization  
   (d) Limited frequency usage

   answer: c — Complex Synchronization  
   explanation: TDM gives every channel the whole bandwidth for a short slot, so the transmitter and receiver must agree exactly on slot timing — synchronization is the hard part. FDM needs no such timing, since each channel keeps its own frequency band.

11. **Channel capacity (in kbps) of band limited Gaussian Channel (SNR = 15 bandwidth = 16 kHz) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 32  
   (b) 64  
   (c) 18  
   (d) 128

   answer: b — 64  
   explanation: Shannon's formula gives C = B log₂(1 + SNR) = 16 kHz × log₂(1 + 15) = 16 × log₂ 16 = 16 × 4 = 64 kbps.

12. **If the and modulating signal frequencies are 1 MHz and 10 kHz respectively, what is the required bandwidth for Amplitude modulated signal?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) 5 kHz  
   (b) 10 kHz  
   (c) 20 kHz  
   (d) 2 MHz

   answer: c — 20 kHz  
   explanation: An amplitude-modulated signal occupies twice the highest modulating frequency, so bandwidth = 2 × 10 kHz = 20 kHz. The 1 MHz carrier frequency only fixes where that band sits.

13. **What is the definition of "Throughput" in networking?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) The theoretical maximum speed of the medium  
   (b) The actual amount of data successfully transferred over a period  
   (c) The time it takes for a packet to travel to the destination  
   (d) The number of errors on the line

   answer: b — The actual amount of data successfully transferred over a period  
   explanation: Throughput = How much data is actually transferred successfully in a certain amount of time. For example, suppose you download a file and: 10 MB of data takes 2 seconds. Then the throughput is 10MB/2sec = 5MB/s

14. **What is the propagation time for a 2.5-kbyte message (an e-mail) if the network bandwidth is 1 Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at $2.4 \times 10^8$ m/s.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 923]*  
   (a) 50 ms  
   (b) 0.020 ms  
   (c) 100 ms  
   (d) 0.040 ms

   answer: a — 50 ms  
   explanation: The book marks (b), but 0.020 ms is the **transmission** time, not the propagation time that the question asks for.

   **Propagation time** = distance / propagation speed = $\frac{12{,}000 \times 1000}{2.4 \times 10^8}$ = 0.05 s = **50 ms**.

   **Transmission time** = message size / bandwidth = $\frac{2500 \times 8}{10^9}$ = 0.000020 s = 0.020 ms.

   Propagation time depends only on distance and signal speed, not on message size or bandwidth.

15. **What is the maximum data rate of a channel with a bandwidth of 200 kHz if we use four levels of digital signaling?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) 400 Kbps  
   (b) 800 Kbps  
   (c) 1000 Kbps  
   (d) 1200 Kbps

   answer: b — 800 Kbps  
   explanation: For a noiseless channel the **Nyquist** formula gives the maximum data rate.

   Given bandwidth B = 200 kHz = 200,000 Hz and L = 4 levels:

   $N_{max} = 2 \times B \times \log_2 L = 2 \times 200000 \times \log_2 4 = 2 \times 200000 \times 2$ = 800,000 bps = **800 Kbps**.

16. **The human voice normally contains frequencies from 0 to 4000 Hz. If you want to digitize the human voice, what is the bit rate, assuming 8 bits per sample?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) 8000 samples/second  
   (b) 8000 kbps  
   (c) 64 kbps  
   (d) 64 samples/second

   answer: c — 64 kbps  
   explanation: The highest frequency is 4000 Hz, so by Nyquist:

   - Sampling rate = 2 × 4000 = 8000 samples/s
   - Bit rate = 8000 × 8 = 64,000 bps = **64 kbps**

   Options (a) and (d) are sampling rates, not bit rates.

17. **Five channels, each with a 100 kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 5 kHz between the channels to prevent interference?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) 500 kHz  
   (b) 520 kHz  
   (c) 540 kHz  
   (d) 525 kHz

   answer: b — 520 kHz  
   explanation: Five channels placed side by side need only **four** guard bands between them.

   Minimum bandwidth = 5 × 100 + 4 × 5 = 500 + 20 = **520 kHz**.

18. **Assume we need to download text documents at the rate of 100 pages per second. Each page contains an average of 24 lines with 80 characters in each line. If one character requires 8 bits, what is the required bit rate of the channel?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) 1.92 Mbps  
   (b) 1.636 Mbps  
   (c) 1.82 Mbps  
   (d) 1.56 Mbps

   answer: d — 1.56 Mbps  
   explanation: Bit rate = pages/s × lines × characters × bits

   = 100 × 24 × 80 × 8 = 1,536,000 bps = **1.536 Mbps**.

   None of the printed options is exactly 1.536 Mbps; the book takes (d) 1.56 Mbps as the intended (closest) answer.

19. **Consider an extremely noisy channel in which the value of the signal-to-noise ratio is almost zero. If the bandwidth of this channel is B, what is the channel capacity?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) 0.137B  
   (b) 0  
   (c) 0.137  
   (d) Infinity

   answer: b — 0  
   explanation: Use Shannon's formula: C = B × log₂(1 + SNR).

   With SNR ≈ 0: C = B × log₂(1 + 0) = B × log₂1 = B × 0 = **0**.

   So the channel cannot carry any data, no matter how large the bandwidth is.

20. **Which one is the bandwidth for a signal transmitting at 12 Mbps for QPSK (d = 0)?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   (a) 2 MHz  
   (b) 4 MHz  
   (c) 6 MHz  
   (d) None of the above

   answer: c — 6 MHz  
   explanation: In QPSK, each signal element carries 2 bits, so r = 2.

   Signal (baud) rate: S = N × (1/r) = 12 Mbps × 1/2 = **6 Mbaud**

   Bandwidth: B = (1 + d) × S = (1 + 0) × 6 = **6 MHz**

21. **What is the maximum speed of a voice band channel?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   (a) 6900 bps  
   (b) 6900 kbps  
   (c) 9600 bps  
   (d) 9600 kbps

   answer: c — 9600 bps  
   explanation: Data-transmission channels are grouped by their speed (bandwidth):

   | Channel type | Example | Typical speed |
   |---|---|---|
   | Narrow band | Telegraph lines | up to about 300 bps |
   | Voice band | Ordinary telephone lines (about 300 Hz to 3.4 kHz) | up to **9600 bps** |
   | Broad band | Coaxial cable, microwave, optical fibre | above that (Mbps and more) |

   So in this classic classification the maximum speed of a voice band channel is **9600 bps**. Options in kbps are far too high for a plain voice line.

## Networking Fundamentals & Terminology (21)

1. **In a network, the response and transit time is used to assess —** *[Combined Bank Officer (IT) 2024 nipu bhai mcq 482]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  
   explanation: Response time and transit time are measures of how quickly the network does its work, so they assess performance. Reliability is about failure and recovery, and security is about protecting the data.

2. **Congestion control occur in which layer** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 485]*  
   (a) Physical  
   (b) data link  
   (c) Network  
   (d) Transport

   answer: d — Transport  
   explanation: Congestion control is handled at the transport layer, where TCP watches for loss and shrinks its sending window. The network layer only forwards packets.

3. **What are computer crimes conducted using the Internet called?** *[Senior Officer (IT) 2026 nipu bhai mcq 526]*  
   (a) Cyber Crimes  
   (b) Computer Hardware Crimes  
   (c) Software Errors  
   (d) Network Maintenance

   answer: a — Cyber Crimes  
   explanation: Crimes committed over the internet are called cyber crimes - fraud, hacking, identity theft and the rest.

4. **For a memory system, the cycle time is** *[nipu bhai mcq 750]*  
   (a) Same as the access time  
   (b) Longer than the access time  
   (c) Shorter than the access time  
   (d) multiple of the access time

   answer: b — Longer than the access time  
   explanation: For Memory Access Cycle time=Latency time + Transfer Time Latency time is overhead of finding the right memory location and preparing to access it Transfer Time = Time required to transfer the data. Hence cycle time is longer than access time .

5. **What is a key characteristic of microservices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) Single executable for all functions  
   (b) Independent deployment  
   (c) One shared process  
   (d) No network communication

   answer: b — Independent deployment  
   explanation: \*\*Microservices\*\* are small, loosely coupled services that can be developed, deployed, and scaled independently of one another. Each service typically handles a specific business function.

6. **Which component processes sensor data and controls IoT devices?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Microcontroller  
   (b) Scanner  
   (c) Printer  
   (d) Monitor

   answer: a — Microcontroller  
   explanation: Microcontroller (MCU) হলো IoT device-এর ছোট computer/controller। এটি sensor থেকে data নেয়, process করে এবং প্রয়োজন অনুযায়ী device control করে। Temperature Sensor → Microcontroller→ Fan ON/OFF

7. **What are computer crimes that are organized around the Internet called?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 824]*  
   (a) Cyber Crimes  
   (b) Computer Hardware Crimes  
   (c) Software Errors  
   (d) Network Maintenance

   answer: a — Cyber Crimes  
   explanation: Crimes committed through the Internet — hacking, phishing, online fraud, identity theft — are called cyber crimes.

8. **Which of the following is the appropriate concept of a thin client?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) A workstation that stores all programs locally.  
   (b) A terminal that performs most processing locally.  
   (c) A computer that relies on a server to execute applications and store data.  
   (d) A computer equipped with high-end graphics and storage for standalone use.

   answer: c — A computer that relies on a server to execute applications and store data.  
   explanation: A **thin client** is a computer that depends on a central server to run applications and store data. It has very little local processing power and storage; the server does the processing, software execution and data storage, and the thin client only shows the interface and sends the user's input to the server.

   Options (a), (b) and (d) describe a *thick (fat) client* or a standalone workstation.

9. **Which device is most dependent on network connectivity to function properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) A standalone desktop with installed software  
   (b) A thin client accessing virtual desktops  
   (c) A gaming console with offline mode  
   (d) A digital camera with internal memory

   answer: b — A thin client accessing virtual desktops  
   explanation: A **thin client** relies heavily on the network, because most of the processing, storage and applications run on a remote server or virtual desktop infrastructure (VDI). Without the network it can do almost nothing, while the other devices can still work offline.

10. **In a network, the response time and transit time are used to assess —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 897]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  
   explanation: Network **performance** is measured with metrics such as transit time (how long a message takes to travel from one device to another) and response time (the time between a request and its reply). Reliability is measured by failure frequency and recovery time, and security by protection against unauthorized access.

11. **In an e-mail address "abc@xxx.bd", the portion 'xxx' indicates:** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) Domain name  
   (b) TCP/IP layer name  
   (c) Domain type  
   (d) Protocol name

   answer: a — Domain name  
   explanation: An e-mail address has the form *username@domain*. Here **abc** is the user name and **xxx.bd** is the domain, where **xxx** is the domain name and **.bd** is the top-level (country) domain for Bangladesh.

   The domain type is shown by the top-level part (like .com, .org or .bd), not by 'xxx'.

12. **The combination of an IP address and a port number is known as:** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943]*  
   (a) Network number  
   (b) Socket address  
   (c) Subnet mask number  
   (d) MAC address

   answer: b — Socket address  
   explanation: A transport-layer protocol in the TCP/IP suite needs both the IP address and the port number at each end to make a connection. The combination of an IP address and a port number (e.g. `192.168.1.5:80`) is called a **socket address**.

   The client socket address identifies the client process uniquely, just as the server socket address identifies the server process uniquely.

13. **If the end office receives two bursts of analog signals with frequencies of 697 Hz and 1477 Hz, which number has been punched?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*
   | Frequencies | 1209 Hz | 1336 Hz | 1477 Hz |
   |---|---|---|---|
   | 697 Hz | 1 | 2 | 3 |
   | 770 Hz | 4 | 5 | 6 |
   | 852 Hz | 7 | 8 | 9 |
   | 941 Hz | * | 0 | # |

   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: A touch-tone telephone uses **dual-tone multi-frequency (DTMF)** signaling: every key press sends one low-frequency tone (the row) and one high-frequency tone (the column) together.

   697 Hz is the first row (1, 2, 3) and 1477 Hz is the third column (3, 6, 9, #). The key in both is **3**.

14. **The ___ was the first wide area packet switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958]*  
   (a) INTRANET  
   (b) UCLA  
   (c) CREN  
   (d) ARPANET

   answer: d — ARPANET  
   explanation: **ARPANET** (Advanced Research Projects Agency Network), started by the US Department of Defense in 1969, was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite (it switched to TCP/IP on 1 January 1983). It is the forerunner of today's Internet.

   UCLA was simply one of ARPANET's first nodes, and an intranet is a private network inside an organisation.

15. **The ______ was the first wide area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   (a) INTRANET  
   (b) UCLA  
   (c) CREN  
   (d) ARPANET

   answer: d — ARPANET  
   explanation: The Advanced Research Projects Agency Network (ARPANET) was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite. It is the forerunner of today's Internet.

16. **To check whether the web server you are trying to reach is available or is down, which command line utility should you use?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   (a) PING  
   (b) ICS  
   (c) Telnet  
   (d) None of these

   answer: a — PING  
   explanation: **ping** sends ICMP Echo Request packets to a host and waits for Echo Replies. If replies come back, the server is up and reachable; if not, it may be down or unreachable. ICS (Internet Connection Sharing) is not a test tool, and Telnet is a remote login tool.

17. **The five components that make up a data communications system are message, sender, receiver, medium and** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   (a) Code  
   (b) connecting device  
   (c) protocol  
   (d) All of these

   answer: c — protocol  
   explanation: The five components of data communication are **message, sender, receiver, transmission medium and protocol**. A **protocol** is a set of rules, agreed and followed at both ends of the communication channel, that controls how data is exchanged. Without it, the sender and receiver could be connected but still not understand each other.

18. **A server machine is connected to a:** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   (a) network  
   (b) client  
   (c) supercomputer  
   (d) host

   answer: b — client  
   explanation: In the **client-server model**, a server is a machine that provides services (files, web pages, databases, email) to **client** machines that request them over the network. So a server is connected to and serves clients.

19. **What type of architecture does Skype use during a conversation?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   (a) Client Server Architecture  
   (b) Peer To Peer Architecture  
   (c) Service oriented architecture  
   (d) MVC architecture

   answer: b — Peer To Peer Architecture  
   explanation: Classic Skype was built on a **peer-to-peer (P2P)** network: during a call, voice data flowed directly between the users' computers (or via other peers called supernodes) rather than through one central server. Client-server is used mainly for login and directory services.

20. **Which approach is used in the client server model of the cluster?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   (a) Load configuration  
   (b) FIFO  
   (c) LIFO  
   (d) Round robin

   answer: d — Round robin  
   explanation: In a client-server cluster, incoming client requests are handed to the servers one after another in **round-robin** order, so every node gets a fair share of the load and the cluster's performance improves. FIFO and LIFO are just queue orders, and "load configuration" is not a request-distribution method.

21. **Which type of internet connection might be compared to a regular telephone call in terms of its duration?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Baseband  
   (b) Broadband  
   (c) Dial up  
   (d) Satellite

   answer: c — Dial up  
   explanation: A **dial-up** connection uses the telephone line: the modem dials a number, the connection lasts only for that session, and it ends when you hang up — just like a regular phone call. Broadband and satellite connections are "always on".

## Physical Layer & Transmission Media (18)

1. **Which cable is commonly used for analog CCTV cameras?** *[Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810]*  
   (a) Coaxial Cable  
   (b) Fiber Optic Cable  
   (c) HDMI Cable  
   (d) SATA Cable

   answer: a — Coaxial Cable  
   explanation: Analog CCTV cameras are wired with coaxial cable, which carries the video signal well over long runs. Fiber is used for high-speed data links, HDMI for short display cables and SATA for internal drives.

2. **Which of the following is a guided transmission medium?** *[49th BCS nipu bhai mcq 481], [49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) Radiowave  
   (b) Microwave  
   (c) Coaxial Cable  
   (d) Infrared

   answer: c — Coaxial Cable  
   explanation: Transmission media are of two types: Guided (wired) – signal travels through a physical path Types: i. Twisted pair(frequency 0 to 3.5 khz), ii. Coaxial and iii. Optical fiber cable Unguided (wireless) – signal travels through air Types: i. Radio wave: Unidirectional transmission. example: Radio, TV (frequency 1 khz to 1 Ghz)), ii. Microwave: Omnidirectional transmission example: Cellular network(Frequency 1 Ghz to 100 Ghz), iii. Infrared: Speedy and data transmitted between shorter distance.(Frequency 100 ghz-300 ghz) Therefore, Coaxial Cable is guided.

3. **A company wants to connect desktop computers to an Ethernet switch using inexpensive twisted-pair cables without shielding. Which cable is most appropriate?** *[nipu bhai mcq 757]*  
   (a) STP  
   (b) UTP  
   (c) Coaxial cable only  
   (d) Fiber only

   answer: b — UTP  
   explanation: UTP = Unshielded Twisted Pair; It is widely used in Ethernet LANs. UTP → Unshielded Twisted Pair STP → Shielded Twisted Pair The twisting helps reduce electromagnetic interference and crosstalk.

4. **What is the minimum segment length for a 1000BASE-T Ethernet connection using standard Category 6 (Cat6) twisted-pair copper cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) 50 meters  
   (b) 100 meters  
   (c) 185 meters  
   (d) 500 meters

   answer: b — 100 meters  
   explanation: In 10/100/1000BASE-T applications, the maximum cable distance of a Cat 6 cable is 100 meters or 328 feet.

5. **What is Single Center Cable?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Single-mode Fiber Optic Cable  
   (b) Coaxial Cable  
   (c) Twisted Pair Cable  
   (d) Multi-mode Fiber Cable

   answer: a — Single-mode Fiber Optic Cable  
   explanation: \*\*Single-mode Fiber Optic Cable\*\* has a very narrow center core that allows only a single ray or mode of light to pass through.

6. **An optical fiber has a single solid dielectric cylinder known as the core, which is surrounded by a solid dielectric layer. What is that layer called?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Cladding.** The cladding surrounds the core and has a slightly lower refractive index than the core. This makes light reflect back into the core by total internal reflection, so the signal travels along the fiber.

7. **When a beam of light travels through media of two different densities, if the angle of incidence is greater than the critical angle, ------- occurs.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 930]*  
   (a) Refraction  
   (b) Reflection  
   (c) Incidence  
   (d) Criticism

   answer: b — Reflection  
   explanation: When light goes from a denser medium (e.g. water or glass) to a less dense one (e.g. air):

   - if the angle of incidence is **less** than the critical angle, the light **refracts** (bends) into the second medium;
   - if it **equals** the critical angle, the refracted ray travels along the boundary (angle of refraction = 90 degrees);
   - if it is **greater** than the critical angle, all the light is **reflected** back into the same medium. This is total internal reflection, the principle used in optical fiber.

8. **A line coding scheme of digital-to-digital conversion is given below. What is the name of this line coding technique?** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*
   ```
       0       1       0       0       1       1
    ___         ___ ___     ___         ___     ___

       |___ ___|       |___|   |___ ___|   |___|
   ```

   (a) NRZ  
   (b) RZ  
   (c) Manchester  
   (d) AMI

   answer: c — Manchester  
   explanation: The signal changes level in the **middle of every bit**, and the direction of that mid-bit change gives the bit (here 0 = high→low, 1 = low→high, IEEE 802.3). That is **Manchester** encoding. NRZ has no mid-bit change, RZ returns to zero in the middle, and AMI alternates +/− only for 1s.

9. **Which is the disadvantage of Optical Fiber?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975]*  
   (a) Resistance to corrosive materials  
   (b) Greater immunity to tapping  
   (c) Unidirectional light propagation  
   (d) None of these

   answer: c — Unidirectional light propagation  
   explanation: The book marks (d), but option (c) is a well-known disadvantage of optical fiber.

   Light in a fiber travels in only one direction, so two-way communication needs two fibers or two frequency bands (Forouzan lists this along with installation/maintenance difficulty and cost).

   Options (a) and (b) are advantages: glass does not corrode, and fiber is very hard to tap because it does not radiate signals. Other disadvantages are low-power light sources, fragility, and the need for repeaters over long distances.

10. **Which one of the following has higher bandwidth?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975]*  
   (a) Shielded Twisted Pair  
   (b) Unshielded Twisted Pair  
   (c) Coaxial Cable  
   (d) Fiber Optic Cables

   answer: d — Fiber Optic Cables  
   explanation: Among these four media, optical fiber has by far the highest bandwidth, because it carries data as light at very high frequencies with very low loss. Twisted pair has the lowest bandwidth and coaxial cable is in between.

11. **The BNC connector is a miniature quick connect/disconnect connector that is used for ______ cable.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976]*  
   (a) Ribbon Electric  
   (b) Shielded/Twisted Pair  
   (c) Coaxial cable  
   (d) Fibre Optics

   answer: c — Coaxial cable  
   explanation: The BNC (Bayonet Neill–Concelman) connector is a miniature quick connect/disconnect radio-frequency connector used for coaxial cable. Twisted pair uses RJ-45 connectors, and fiber uses ST/SC/LC connectors.

12. **Which is the disadvantage of Optical Fiber?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   (a) Resistance to corrosive materials  
   (b) Greater immunity to tapping  
   (c) Unidirectional light propagation  
   (d) None of these

   answer: c — Unidirectional light propagation  
   explanation: The book marks (d), but the answer is (c). Options (a) and (b) are **advantages** of optical fiber. According to Forouzan, the disadvantages of optical fiber are:

   - **Unidirectional light propagation**: light travels in only one direction, so two-way communication needs two fibers.
   - **Installation and maintenance**: fiber is fragile and needs skilled handling.
   - **Cost**: the cable and interfaces are expensive.

13. **Which one of the following has higher bandwidth?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   (a) Shielded Twisted Pair  
   (b) Unshielded Twisted Pair  
   (c) Coaxial Cable  
   (d) Fiber Optic Cables

   answer: d — Fiber Optic Cables  
   explanation: **Fiber optic cable** carries data as light, which has a far higher frequency range than electrical signals on copper. So it has the highest bandwidth of the four. Coaxial cable comes next, and twisted pair (shielded or unshielded) has the lowest.

14. **The BNC connector is a miniature quick connect/disconnect connector that is used for ______ cable.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   (a) Ribbon Electric  
   (b) Shielded/Twisted Pair  
   (c) Coaxial cable  
   (d) Fibre Optics

   answer: c — Coaxial cable  
   explanation: The **BNC** (Bayonet Neill–Concelman) connector is a small quick connect/disconnect radio-frequency connector used for **coaxial cable**, for example in old 10Base2 Ethernet and CCTV. Twisted pair uses RJ-45 and fiber uses connectors such as SC, ST or LC.

15. **Which of the following media is used for broadband local networks?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) Coaxial  
   (b) Optic fiber  
   (c) CATV  
   (d) DUTP

   answer: c — CATV  
   explanation: Broadband LANs carry many channels at different frequencies on the same cable, using the same 75-ohm **CATV** (community antenna/cable TV) coaxial cable technology used for cable television. So CATV is the medium named for broadband local networks.

16. **A path for carrying signals between a source and a destination is known as** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) Router  
   (b) Channel  
   (c) Link  
   (d) Block

   answer: b — Channel  
   explanation: A **channel** is the path (wire, fibre or radio frequency band) through which signals travel from a source to a destination. A router is a device that forwards packets, not the path itself.

17. **Which type of cable is used to connect the COM port of a host to the console port of a router or switch?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) Crossover  
   (b) Straight-through  
   (c) Rolled  
   (d) none of these

   answer: c — Rolled  
   explanation: A **rolled (rollover)** cable connects a PC's COM (serial) port to the console port of a Cisco router or switch for configuration. Its pins are reversed end to end (1↔8, 2↔7 ...). In practice an RJ45-to-DB9 female adapter is used on the PC side. Straight-through cables connect unlike devices (PC to switch) and crossover cables connect like devices (switch to switch).

18. **A path for carrying signals between a source and a destination is known as a:** *[Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   (a) Router  
   (b) Channel  
   (c) Link  
   (d) Block

   answer: b — Channel  
   explanation: In data communication, a **channel** is the path (a wire, optical fibre or a radio-frequency band) that carries signals from the sender to the receiver. A router is a device that forwards packets, and a block is a unit of data.

## IPv6 Addressing (13)

1. **একটি IPV6 address এর দৈর্ঘ্য কত?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) 32 bits  
   (b) 128 bits  
   (c) 64 bits  
   (d) 256 bits

   answer: b — 128 bits  
   explanation: An IPv6 address is 128 bits long, written as eight groups of four hexadecimal digits. IPv4 addresses are 32 bits.

2. **How long is an IPv6 address?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 486]*  
   (a) 32 bits  
   (b) 128 bits  
   (c) 64 bits  
   (d) 132 bits

   answer: b — 128 bits  
   explanation: An IPv6 address is 128 bits long, written as eight groups of four hexadecimal digits. IPv4 uses 32 bits.

3. **Which IPv6 address type is equivalent to the IPv4 private addresses defined in RFC 1918?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Global Unicast (2000::/3)  
   (b) Unique Local (FC00::/7)  
   (c) Link-Local (FE80::/10)  
   (d) Multicast (FF00::/8)

   answer: b — Unique Local (FC00::/7)  
   explanation: IPv6 \*\*Unique Local Addresses (ULAs)\*\* are equivalent to IPv4 private addresses defined in RFC 1918, such as 192.168.1.0/24 and 10.0.0.0/8. ▪ Global Unicast (2000::/3): Globally routable IPv6 addresses. ▪ Unique Local (FC00::/7): Intended for private use within organizations. ▪ Link-Local (FE80::/10): Used for communication on the local network link. ▪ Multicast (FF00::/8): Used to send packets to groups of interfaces.

4. **The size of the IPV6 address is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) 128 bits  
   (b) 4 bits  
   (c) 32 bits  
   (d) None of the above

   answer: a — 128 bits  
   explanation: \*\*Key Features of IPv6:\*\* ▪ 128-bit address space ($2^{128}$ possible addresses). ▪ Written in hexadecimal, separated by colons (:). ▪ Consists of 8 groups, each representing 2 bytes (16 bits). ▪ Each hexadecimal digit equals 4 bits (1 nibble). ▪ Groups are separated by a colon (:).

5. **Which of the following statements regarding IPv6 is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) IPv6 uses 32-bit addresses.  
   (b) IPv6 includes a checksum field in the header.  
   (c) IPv6 supports auto configuration and has a larger address space.  
   (d) IPv6 does not support multicast communication.

   answer: c — IPv6 supports auto configuration and has a larger address space.  
   explanation: IPv6 uses **128-bit** addresses, so it has a much larger address space than IPv4 (32-bit). It also supports **stateless address auto-configuration (SLAAC)**, so devices can give themselves an address automatically.

   - (a) 32-bit addresses belong to IPv4.
   - (b) The IPv6 header has no checksum field (it was removed to speed up routing).
   - (d) IPv6 fully supports multicast (it replaces broadcast with multicast).

6. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **128 bits.** An IPv6 address is 128 bits long, written as eight groups of four hexadecimal digits (e.g. `2001:0db8:0000:0000:0000:ff00:0042:8329`). An IPv4 address is only 32 bits.

7. **How long is an IPv6 address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) 32 bits  
   (b) 128 bits  
   (c) 64 bits  
   (d) 132 bits

   answer: b — 128 bits  
   explanation: An IPv6 address is **128 bits** long. It is written as 8 groups of 4 hexadecimal digits, for example `2001:0db8:0000:0000:0000:ff00:0042:8329`.

   32 bits is the length of an IPv4 address; 64 bits is only the interface-ID half of a typical IPv6 address.

8. **An IPv6 basic header is fixed as** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 935]*  
   (a) 32 bytes long  
   (b) 40 bytes long  
   (c) 64 bits long  
   (d) 128 bits long

   answer: b — 40 bytes long  
   explanation: The IPv6 base header is always **40 bytes** (320 bits) long. Its fields are:

   - Version (4 bits)
   - Traffic Class (8 bits)
   - Flow Label (20 bits)
   - Payload Length (16 bits)
   - Next Header (8 bits)
   - Hop Limit (8 bits)
   - Source Address (128 bits)
   - Destination Address (128 bits)

   4 + 8 + 20 + 16 + 8 + 8 + 128 + 128 = 320 bits = 40 bytes.

9. **How many IP addresses can be assigned using the IPv6 technique?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   (a) $2^{32}$  
   (b) $2^{64}$  
   (c) $4^{32}$  
   (d) $4^{64}$

   answer: d — $4^{64}$  
   explanation: IPv6 uses **128-bit** addresses, so there are $2^{128}$ (about 3.4 × $10^{38}$) addresses. Since $4^{64} = (2^2)^{64} = 2^{128}$, option (d) is the same number. $2^{32}$ (= $4^{16}$) is the IPv4 address space.

10. **How many bits are in an IPv6 address?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963]*  
   (a) 24  
   (b) 32  
   (c) 64  
   (d) 128

   answer: d — 128  
   explanation: An **IPv6** address is **128 bits** long, written as eight groups of four hex digits. An IPv4 address is 32 bits.

11. **How many bits are there in an IPv6 address?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) 32  
   (b) 64  
   (c) 128  
   (d) 156

   answer: c — 128  
   explanation: An IPv6 address is **128 bits** long, written as eight groups of four hex digits. IPv4 uses 32 bits.

12. **How many bits are in an IPv6 address?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) 24  
   (b) 32  
   (c) 64  
   (d) 128

   answer: d — 128  
   explanation: An IPv6 address is **128 bits** long; IPv4 addresses are 32 bits.

13. **What is not an advantage of IPv6 over IPv4?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   (a) Longer address  
   (b) Classification of traffic  
   (c) More real IP addresses  
   (d) Jumbo Payload

   answer: a — Longer address  
   explanation: IPv6 brings **more real IP addresses** (a huge address space), **traffic classification** (the Traffic Class and Flow Label fields for QoS) and **jumbo payloads** (packets larger than 64 KB). The **longer address** itself is not a benefit: 128-bit addresses make the header bigger and are harder to read and type. The benefit is the larger address space, which is option (c).

## Network Types & Topology (10)

1. **Which one is false with respect to a VLAN?** *[49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 827]*  
   (a) Provides a logical separation on Layer 2  
   (b) Improves security  
   (c) VLAN tag can distinguish traffic  
   (d) Increases network management complexity

   answer: d — Increases network management complexity  
   explanation: A VLAN actually simplifies management - one physical switch serves several logical networks, so moves and changes are done in software. Saying it increases management cost is therefore the false statement.

2. **How many pairs of stations can simultaneously communicate on Ethernet LAN?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) Multiple

   answer: a — 1  
   explanation: only 1 pair of stations can communicate on Ethernet LAN. LAN is defined as local area network. It is used for short distances.

3. **What type of network provides access to the regional service providers and typically span distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) LAN  
   (b) MAN  
   (c) WAN  
   (d) WLAN

   answer: c — WAN  
   explanation: A WAN spans a country or continent and reaches regional service providers, so it covers distances well over 100 miles. A LAN covers a building, a MAN a city and a WLAN a wireless local area.

4. **A full-mesh network contains 10 computers. How many point-to-point links are required?** *[nipu bhai mcq 757]*  
   (a) 10  
   (b) 20  
   (c) 45  
   (d) 90

   answer: c — 45  
   explanation: Links = n(n−1)/2 = 10(9)/2 = 45

5. **An enterprise network experiences high jitter and packet drops on VoIP calls over a WAN link. Which Quality of Service (QoS) mechanism should be deployed so prioritize voice traffic into a strict priority queue?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 783]*  
   (a) Weighted Random Early Detection (WRED)  
   (b) Low Latency Queuing (LLQ)  
   (c) Class-Based Weighted Fair Queuing (CBWFQ) without priority  
   (d) Traffic Shaping with Leaky Bucket

   answer: b — Low Latency Queuing (LLQ)  
   explanation: The question is asking which QoS mechanism should be used for VoIP (Voice over IP) calls to assign voice traffic the highest priority and place it in a Strict Priority Queue. Enterprise Network: A network used by an organization or company. WAN Link: A network connection between geographically separated offices. VoIP Calls: Voice calls made over an IP network, such as the internet. High Jitter: Variations in the time intervals between packets arriving at their destination. Packet Drops: The loss of packets during network transmission. QoS (Quality of Service): A set of techniques used to manage network traffic and prioritize important traffic. Strict Priority Queue: A queue that allows high-priority packets to be transmitted before packets in lower-priority queues. \*\*Weighted Random Early Detection (WRED):\*\* Drops packets selectively before a queue becomes full to help prevent congestion. It does not provide a strict priority queue for voice traffic. \*\*Low Latency Queuing (LLQ):\*\* Provides a strict priority queue for delay-sensitive traffic, such as VoIP. It reduces delay and jitter, making it the best choice. \*\*Class-Based Weighted Fair Queuing (CBWFQ) without priority:\*\* Allocates bandwidth to different traffic classes but does not provide a strict priority queue without the LLQ priority feature. \*\*Traffic Shaping with Leaky Bucket:\*\* Smooths traffic by controlling its transmission rate, helping manage congestion. However, it does not directly prioritize voice traffic in a strict priority queue. \*\*So, option (b) is correct.\*\*

6. **Which network topology connects all nodes to a central device (such as a switch or hub), where a single cable failure affects only that node?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 783]*  
   (a) Bus Topology  
   (b) Ring Topology  
   (c) Star Topology  
   (d) Mesh Topology

   answer: c — Star Topology  
   explanation: Star Topology connects all nodes to a central device (such as a switch or hub), where a single cable failure affects only that node in the other hand all nodes share a single central backbone cable in bus topology. If that main cable breaks, the entire network fails.

7. **A man walking at a speed of 5 km/hr crosses a bridge in 15 minutes. What is the length of the bridge?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 800]*  
   (a) 1000 meters  
   (b) 1250 meters  
   (c) 1500 meters  
   (d) 1750 meters

   answer: b — 1250 meters  
   explanation: 1hr = 60min In 60 min, a man can cross = 5000m (5km) In 15 min, a man can cross = $\frac{5000 \times 15}{60}$ m = 1250m

8. **What type of network provides access to regional service providers and typically spans distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   (a) LAN  
   (b) MAN  
   (c) WAN  
   (d) WLAN

   answer: c — WAN  
   explanation: A **WAN** (Wide Area Network) covers large areas, such as cities, countries or continents, often hundreds of miles, and links to regional service providers. A LAN covers a building, and a MAN covers a city.

9. **Distributed Queue Dual Bus (DQDB) is a standard for:** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   (a) MAN  
   (b) LAN  
   (c) WAN  
   (d) Wireless LAN

   answer: a — MAN  
   explanation: The book marks (a, b), but **DQDB** is defined in **IEEE 802.6**, the standard for **Metropolitan Area Networks (MAN)**. It uses two one-way buses to cover a city-wide area. LAN standards are IEEE 802.3/802.5, and wireless LAN is IEEE 802.11.

10. **In which network topology will the whole network break down if the central node is defective?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) Star  
   (b) Bus  
   (c) Mesh  
   (d) Hybrid

   answer: a — Star  
   explanation: In a **star topology** every computer is connected to one central node (hub or switch). If that central node fails, no computer can talk to another, so the **whole network goes down**. In a mesh topology there are many alternative paths, so one failed node does not break the network.

## Wireless & Mobile Communication (10)

1. **The type of internet connection might be compared to regular telephone call, in a term of its duration:** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486]*  
   (a) Baseband  
   (b) Broadband  
   (c) Dial up  
   (d) Satellite

   answer: c — Dial up  
   explanation: A dial-up connection is like an ordinary telephone call: you connect for the length of the session and hang up afterwards, and the line is busy while you are on it. Baseband and broadband describe signalling, not duration.

2. **____ is the modulation technique used in the GSM system.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) MSK  
   (b) FSK  
   (c) ASK  
   (d) GMSK

   answer: d — GMSK  
   explanation: GMSK is a type of continuous-phase frequency shift keying (CPFSK) that passes the signal through a Gaussian filter before modulation.

3. **____ is the mostly used multiple access technique in WLAN. 41.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) OFDMA  
   (b) TDMA  
   (c) CDMA  
   (d) TDMA + CDMA

   answer: a — OFDMA  
   explanation: Modern WLAN (Wi-Fi 6 / IEEE 802.11ax) uses OFDMA, which splits the channel into resource units so several stations can be served in the same transmission. TDMA and CDMA belong to cellular systems.

4. **Bluetooth is a type of radio wave information transmission system that is good for about —** *[Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 908]*  
   (a) 30 feet  
   (b) 30 yards  
   (c) 30 miles  
   (d) 300 miles

   answer: a — 30 feet  
   explanation: Bluetooth is a short-range wireless standard that exchanges data using radio waves in the 2.4 GHz ISM band. A typical (Class 2) Bluetooth device works within about **10 metres, i.e. about 30 feet**.

   - It replaces cables for devices like headphones, keyboards, mice and phones.
   - Newer versions (Bluetooth 5.0 and above) offer greater range, higher speed and lower power use, but the classic answer is about 30 feet.

5. **Which one of the following is false concerning 4G and 5G cellular networks?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 923]*  
   (a) 5G supports faster bandwidth compared to 4G.  
   (b) Latency in 4G networks is much higher than in 5G networks.  
   (c) 4G uses a narrow slice of the available spectrum from 600 MHz to 2.5 GHz.  
   (d) There will be a data session handoff feature in 5G networks which is not available in 4G networks.

   answer: d — There will be a data session handoff feature in 5G networks which is not available in 4G networks.  
   explanation: Option (d) is false: handoff (handover) of an active data session from one cell to another already exists in 4G (LTE), so it is not a 5G-only feature. The other statements are true: 5G is faster, has much lower latency, and 4G works in a narrow slice of spectrum (about 600 MHz to 2.5 GHz) while 5G also uses much higher bands.

   | Comparison | 2G | 3G | 4G | 5G |
   |---|---|---|---|---|
   | Introduced | 1993 | 2001 | 2009 | 2018 |
   | Technology | GSM | WCDMA | LTE, WiMAX | NR, massive MIMO |
   | Switching | Circuit switching for voice, packet switching for data | Packet switching | Packet switching | Packet switching |
   | Advantage | SMS, MMS, basic internet access | Higher security, international roaming | High-speed handoff, global mobility | Extremely high speed, low latency |
   | Applications | Voice call, short message | Video conferencing, mobile TV, GPS | High-speed mobile TV | High-resolution video streaming |

6. **What is the maximum data rate in IEEE 802.11n?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) 300 Mbps  
   (b) 600 Mbps  
   (c) 1 Gbps  
   (d) 832 Mbps

   answer: b — 600 Mbps  
   explanation: IEEE 802.11n (Wi-Fi 4) raised the maximum bit rate from 54 Mbps (802.11a/g) to **600 Mbps** by using MIMO with up to four spatial streams and 40 MHz channels. It works in the 2.4 GHz or 5 GHz band. 300 Mbps is the rate with only two streams.

7. **When an ongoing call or data session can communicate with two base stations at the same time, the phenomenon is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   (a) Soft Roaming  
   (b) Hard Roaming  
   (c) Soft Handoff  
   (d) Hard Handoff

   answer: c — Soft Handoff  
   explanation: In mobile phone systems, a **handoff** is the process of transferring a call in progress from one base station (tower) to another without dropping the call.

   - **Soft handoff** ("make before break"): the phone stays connected to more than one base station at the same time. It is used in CDMA systems.
   - **Hard handoff** ("break before make"): the old link is released before the new one is set up, so the phone talks to only one base station at a time.

8. **What is the current popular technology for maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977]*  
   (a) Wi-Fi Star Network Systems  
   (b) Wi-Fi Bus Network Systems  
   (c) Wi-Fi Mesh Network Systems  
   (d) Wi-Fi Ring Network Systems

   answer: c — Wi-Fi Mesh Network Systems  
   explanation: A mesh Wi-Fi (whole-home Wi-Fi) system has a main router connected to the modem plus several satellite nodes placed around the house. All nodes form one wireless network with the same SSID and password, so devices get strong coverage and steady throughput everywhere, unlike a single traditional router.

9. **What is the current popular technology for maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   (a) Wi-Fi Star Network Systems  
   (b) Wi-Fi Bus Network Systems  
   (c) Wi-Fi Mesh Network Systems  
   (d) Wi-Fi Ring Network Systems

   answer: c — Wi-Fi Mesh Network Systems  
   explanation: A **Wi-Fi mesh** (whole-home Wi-Fi) system has a main router connected to the modem plus several satellite nodes placed around the house. All nodes form one wireless network with the same SSID and password, so devices get strong coverage and smooth throughput everywhere.

10. **What is a hotspot?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) Special security system  
   (b) Cable-connected internet system  
   (c) Wireless internet system  
   (d) A program

   answer: c — Wireless internet system  
   explanation: A hotspot is a place (or a device such as a phone) that provides **wireless internet access** over a wireless local area network (WLAN), usually using Wi-Fi. It is not a cable connection, a security system or a program.

## Routing Protocols (8)

1. **Which routing protocol uses hop count as a metric?** *[Senior Officer (IT) 2026 nipu bhai mcq 467], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) OSPF  
   (b) RIP  
   (c) BGP  
   (d) EIGRP

   answer: b — RIP  
   explanation: RIP measures distance simply by the number of routers a packet must cross, the hop count, and caps it at 15. OSPF uses link cost from bandwidth, BGP uses path attributes and EIGRP uses a composite metric.

2. **Congestion Control কোন layer-এ করা হয়?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 468]*  
   (a) Physical  
   (b) Data link  
   (c) Network  
   (d) Transport

   answer: d — Transport  
   explanation: Congestion Control is primarily handled at the Network Layer (Layer 3). - It ensures that the network does not become overloaded by controlling packet entry and routing. - Example: Routing protocols like OSPF, BGP can help in managing traffic and avoiding congestion.

3. **Which routing algorithm is associated with RIP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) Link-state  
   (b) Distance-vector  
   (c) Path-vector  
   (d) Flooding only

   answer: b — Distance-vector  
   explanation: Routing Information Protocol (RIP) is associated with the \*\*distance-vector routing algorithm\*\*, specifically using the \*\*Bellman–Ford algorithm\*\* to calculate the shortest paths in a network. RIP → Distance vector OSPF → Link-state BGP → Path-vector

4. **Which routing protocol uses link-state information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) RIP  
   (b) OSPF  
   (c) ARP  
   (d) DHCP

   answer: b — OSPF  
   explanation: OSPF (Open Shortest Path First) is a link-state protocol that finds the shortest path using the Dijkstra algorithm.

5. **The outcome of Dijkstra’s calculation is used to populate the ______** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) Topology table  
   (b) Routing table  
   (c) Neighbor table  
   (d) Adjacency table

   answer: b — Routing table  
   explanation: The outcome of Djikstra’s calculation is the main source of entries in the routing table as it is the algorithm that is used to find the shortest path in OSPF. The calculations are done after receiving every new LSU.

6. **Which of the following pairs is an example of intra-domain routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) ALOHA, RIP  
   (b) OSPF, RIP  
   (c) RIP, FTP  
   (d) BGP, SMTP

   answer: b — OSPF, RIP  
   explanation: Intra-domain (interior gateway) routing protocols work inside one autonomous system; **OSPF** (link state) and **RIP** (distance vector) are both of this type. BGP is an inter-domain protocol, and ALOHA, FTP and SMTP are not routing protocols at all.

7. **Which of the following pairs is an example of routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) ALOHA, SMTP  
   (b) BGP, RIP  
   (c) OSPF, FTP  
   (d) FTP, SMTP

   answer: b — BGP, RIP  
   explanation: **BGP** (Border Gateway Protocol) and **RIP** (Routing Information Protocol) are both routing protocols: routers use them to share route information and build their routing tables.

   The other pairs each contain a non-routing protocol: ALOHA is a medium-access method, while SMTP and FTP are application-layer protocols for e-mail and file transfer. OSPF is a routing protocol, but FTP is not.

8. **An Ethernet LAN using the OSPF protocol with five attached routers can be called a ------- network.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) Point-to-point  
   (b) Stub  
   (c) Transient  
   (d) Virtual

   answer: c — Transient  
   explanation: OSPF defines these link types:

   - **Point-to-point:** connects exactly two routers with nothing in between.
   - **Transient:** a network with **several routers attached**, such as an Ethernet LAN with five routers; data can enter through one router and leave through another.
   - **Stub:** a network connected to only one router, so packets enter and leave through the same router.
   - **Virtual:** a link created by the administrator when the normal link between two routers is broken.

## LAN Technologies & Media Access (6)

1. **Consider the following network:** *[nipu bhai mcq 758]*  
   ```
   PC1
   |
   Hub
   / | \
   PC2  PC3  PC4
   ```
   All four PCs share the same Ethernet segment. PC1 and PC3 transmit simultaneously.
   **Which sequence is most appropriate?**

   (a) Hub detects the collision and selects a winner  
   (b) PC1 and PC3 detect collision and use binary exponential back off  
   (c) PC1 waits for a token from PC3  
   (d) Switch creates separate collision domains

   answer: b — PC1 and PC3 detect collision and use binary exponential back off  
   explanation: A hub operates at the physical layer and forwards signals to all connected ports. Since all PCs share the same collision domain: ``` PC1 ─┐ PC2 ─┤ PC3 ─┼── Same collision domain PC4 ─┘ ``` PC1 and PC3 can detect the collision and use CSMA/CD with binary exponential backoff.

2. **A token-ring network has 20 stations. Only the station holding the token is allowed to transmit.** *[nipu bhai mcq 759]*  
   Which statement is TRUE? [nipu bhai mcq 759]

   (a) Two stations can transmit simultaneously  
   (b) Collision probability is high  
   (c) Access is controlled by possession of the token  
   (d) CSMA/CD is required

   answer: c — Access is controlled by possession of the token  
   explanation: In token-passing networks, a special frame called a token circulates. A station must possess the token before transmitting.

3. **Why are Ethernet pairs twisted?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) Reduce cable weight  
   (b) Reduce interference and crosstalk  
   (c) Increase voltage  
   (d) Store signals

   answer: b — Reduce interference and crosstalk  
   explanation: Twisting Ethernet cable pairs helps reduce electromagnetic interference (EMI) and crosstalk between adjacent wire pairs, improving signal quality and reliable data transmission.

4. **Identify wrong one w.r.t. IEEE standards.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 802.5  
   (b) 802.11  
   (c) 802.16  
   (d) 802.15.4

   answer: a — 802.5  
   explanation: 802.11 (WLAN), 802.16 (WiMAX) and 802.15.4 (low-rate wireless PAN) are all current IEEE standards. 802.5, the Token Ring standard, has been withdrawn and its working group disbanded, so it is the odd one out.

5. **How many pairs of stations can simultaneously communicate on an Ethernet LAN?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) Multiple

   answer: a — 1  
   explanation: Classic Ethernet is a shared (bus) medium that uses CSMA/CD. Only one station can transmit on the shared cable at a time; if two transmit together, a collision happens. So only **one pair** of stations can communicate at a time on such an Ethernet LAN. (Modern switched Ethernet removes this limit, but the question refers to the shared LAN.)

6. **Typical data transfer rates in LAN are of the order of** *[Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   (a) Bits Per Sec  
   (b) Kilobits Per Sec  
   (c) Megabits per sec  
   (d) None of them

   answer: c — Megabits per sec  
   explanation: A LAN covers a small area, so it is fast. Common LAN technologies such as Ethernet run at 10 Mbps, 100 Mbps and 1000 Mbps, so typical LAN speeds are measured in **megabits per second**.

## Error Detection & Correction (5)

1. **A sender uses CRC for error detection. Which statement is correct?** *[nipu bhai mcq 758]*  
   (a) CRC can always correct any number of errors  
   (b) CRC is primarily an error-detection technique  
   (c) CRC is used only at the physical layer  
   (d) CRC eliminates the need for retransmission

   answer: b — CRC is primarily an error-detection technique  
   explanation: CRC (Cyclic Redundancy Check) is primarily used for error detection. If an error is detected, the receiver can request retransmission depending on the protocol.

2. **Which of the following is an error-detection method where, on the sender side, the data is sent together with the remainder of the data-bit sequence divided by a specific generator polynomial, while on the receiver side, error detection is performed by checking if the received sequence is divisible by the same polynomial?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) CRC  
   (b) Hamming code  
   (c) Horizontal parity check  
   (d) Vertical parity check

   answer: a — CRC  
   explanation: **CRC (Cyclic Redundancy Check)** uses a generator polynomial: the sender appends the remainder of the division, and the receiver checks that the whole received sequence divides exactly by the same polynomial.

   - **Hamming code:** uses parity bits placed at special positions to *correct* single-bit errors; no polynomial division.
   - **Horizontal parity check:** checks parity row-wise; a simpler method.
   - **Vertical parity check:** checks parity column-wise; a simpler method.

3. **ECC is used for error detection and correction in memory. When n + 2 redundant bits are required for a data bus having a width of $2^n$ bits, what is the number of redundant bits required for a data bus having a width of 128 bits?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 874]*  
   (a) 3  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9  
   explanation: Write the bus width as a power of 2: $128 = 2^7$, so n = 7.

   Redundant bits = n + 2 = 7 + 2 = **9**.

   (8 would be n + 1; 3 would be confusing n with the number of extra bits.)

4. **Which error detection method involves the use of parity bits?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) Simple parity check  
   (b) Two-dimensional parity check  
   (c) CRC  
   (d) (a) and (b)

   answer: d — (a) and (b)  
   explanation: The book marks (b), but **both** parity methods use parity bits, so the answer is (a) and (b).

   - **Simple parity check:** one parity bit is added to each data unit so that the number of 1s is even (or odd).
   - **Two-dimensional parity check:** data is arranged in rows; a parity bit is computed for every row and for every column, and all of them are sent with the data.
   - **CRC** uses division by a generator polynomial and sends a remainder, not parity bits.

   Example of two-dimensional (even) parity:

   ```
   Original data: 10011001 11100010 00100100 10000100

                          Row parities
                     1 0 0 1 1 0 0 1 | 0
                     1 1 1 0 0 0 1 0 | 0
                     0 0 1 0 0 1 0 0 | 0
                     1 0 0 0 0 1 0 0 | 0
   Column parities   1 1 0 1 1 0 1 1 | 0

   Data sent: 100110010 111000100 001001000 100001000 110110110
   ```

5. **The type of error which occurs when data is transferred from one device to another is classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   (a) transmission error  
   (b) interval error  
   (c) software error  
   (d) discontinued error

   answer: a — transmission error  
   explanation: A **transmission error** happens while data travels between devices: noise or interference flips bits, so the data received is different from the data sent. Methods like parity, checksum and CRC are used to detect such errors.

## Switching Techniques (2)

1. **Which switching technique is used by the Internet?** *[Officer (IT) 2026 nipu bhai mcq 466], [Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching  
   explanation: The internet uses packet switching: the message is cut into packets that travel independently and are reassembled at the destination. Circuit switching holds a dedicated path for the whole call, as the old telephone network did.

2. **In which type of circuit switching is delivery of data delayed because data must be stored and retrieved from RAM?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) Space-division  
   (b) Time-division  
   (c) Virtual  
   (d) Packet

   answer: b — Time-division  
   explanation: **Time-division** circuit switching uses a time-slot interchange (TSI), which writes each incoming time slot into RAM and reads the slots back out in a different order. Because data must be stored in and retrieved from RAM, delivery is slightly delayed. Space-division switching uses physically separate paths (crosspoints), so there is no such storage delay.

## Data Transmission & Modes (2)

1. **Communication between a computer and a keyboard involves ---------- transmission.** *[NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   (a) Automatic  
   (b) Half-duplex  
   (c) Full-duplex  
   (d) Simplex

   answer: d — Simplex  
   explanation: In **simplex** mode data flows in only one direction. A keyboard only sends data to the computer; the computer does not send data back to it. Half-duplex (walkie-talkie) and full-duplex (telephone) need two-way communication.

2. **Which of the following is not a standard synchronous communication protocol?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   (a) PAS  
   (b) SDLC  
   (c) SLIP  
   (d) SMTP

   answer: a — PAS  
   explanation: **SDLC** (Synchronous Data Link Control) is a well-known standard protocol, and SLIP and SMTP are also standard, published protocols. **PAS** is not a standard communication protocol at all, so it is the odd one out.
