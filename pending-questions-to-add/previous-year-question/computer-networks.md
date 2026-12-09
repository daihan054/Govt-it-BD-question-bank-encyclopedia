<!-- TOC START -->
**Table of Contents** — 14 subtopics · 159 questions

MCQ **previous-year questions** for **Computer Networks**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Application Layer Protocols (36)](#application-layer-protocols-36)
- [OSI & TCP-IP Model (27)](#osi--tcp-ip-model-27)
- [Network Devices & Configuration (25)](#network-devices--configuration-25)
- [Subnetting & IP Addressing (21)](#subnetting--ip-addressing-21)
- [Multiplexing & Data Rate (13)](#multiplexing--data-rate-13)
- [Network Types & Topology (7)](#network-types--topology-7)
- [Networking Fundamentals & Terminology (7)](#networking-fundamentals--terminology-7)
- [Routing Protocols (5)](#routing-protocols-5)
- [Physical Layer & Transmission Media (5)](#physical-layer--transmission-media-5)
- [LAN Technologies & Media Access (4)](#lan-technologies--media-access-4)
- [IPv6 Addressing (4)](#ipv6-addressing-4)
- [Wireless & Mobile Communication (3)](#wireless--mobile-communication-3)
- [Switching Techniques (1)](#switching-techniques-1)
- [Error Detection & Correction (1)](#error-detection--correction-1)

<!-- TOC END -->

---

## Application Layer Protocols (36)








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

## OSI & TCP-IP Model (27)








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

## Network Devices & Configuration (25)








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

## Subnetting & IP Addressing (21)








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

## Multiplexing & Data Rate (13)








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

## Network Types & Topology (7)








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

## Networking Fundamentals & Terminology (7)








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

## Routing Protocols (5)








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

## Physical Layer & Transmission Media (5)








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

## LAN Technologies & Media Access (4)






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

## IPv6 Addressing (4)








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

## Wireless & Mobile Communication (3)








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

## Switching Techniques (1)








1. **Which switching technique is used by the Internet?** *[Officer (IT) 2026 nipu bhai mcq 466], [Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching  
   explanation: The internet uses packet switching: the message is cut into packets that travel independently and are reassembled at the destination. Circuit switching holds a dedicated path for the whole call, as the old telephone network did.

## Error Detection & Correction (1)






1. **A sender uses CRC for error detection. Which statement is correct?** *[nipu bhai mcq 758]*  
   (a) CRC can always correct any number of errors  
   (b) CRC is primarily an error-detection technique  
   (c) CRC is used only at the physical layer  
   (d) CRC eliminates the need for retransmission

   answer: b — CRC is primarily an error-detection technique  
   explanation: CRC (Cyclic Redundancy Check) is primarily used for error detection. If an error is detected, the receiver can request retransmission depending on the protocol.
