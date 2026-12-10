<!-- TOC START -->
**Table of Contents** — 13 subtopics · 467 questions

- [Application Layer Protocols (95)](#application-layer-protocols-95)
- [Networking Fundamentals & Terminology (90)](#networking-fundamentals--terminology-90)
  - [Core Networking Concepts & Protocols (68)](#core-networking-concepts--protocols-68)
  - [Network Types & Topology (12)](#network-types--topology-12)
  - [Off-topic / Misplaced Content (10)](#off-topic--misplaced-content-10)
- [Network Devices & Configuration (56)](#network-devices--configuration-56)
- [Subnetting & IP Addressing (53)](#subnetting--ip-addressing-53)
- [OSI & TCP-IP Model (31)](#osi--tcp-ip-model-31)
- [Wireless & Mobile Communication (27)](#wireless--mobile-communication-27)
- [Physical Layer & Transmission Media (25)](#physical-layer--transmission-media-25)
- [Multiplexing & Data Rate (24)](#multiplexing--data-rate-24)
- [Data Transmission & Modes (19)](#data-transmission--modes-19)
- [Routing Protocols (19)](#routing-protocols-19)
- [IPv6 Addressing (19)](#ipv6-addressing-19)
- [Error Detection & Correction (5)](#error-detection--correction-5)
- [Switching Techniques (4)](#switching-techniques-4)

<!-- TOC END -->

---

## Application Layer Protocols (95)

1. **What is the default port number of HTTPS?** *[Assistant Maintenance Engineer 28-11-2026], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   A) 22  
   B) 80  
   C) 443  
   D) 25

   answer: C — 443  
   explanation: HTTPS commonly uses TCP port 443.

2. **Which protocol automatically assigns IP addresses to network devices?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) DHCP  
   C) SMTP  
   D) FTP

   answer: B — DHCP  
   explanation: DHCP automatically provides IP configuration such as IP address, subnet mask, gateway, and DNS server.

3. **Which protocol translates domain names into IP addresses?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) DNS  
   C) SNMP  
   D) SSH

   answer: B — DNS  
   explanation: DNS resolves names such as example.com to IP addresses.

4. **Which protocol is commonly used to securely access and manage a remote Linux server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Telnet  
   B) FTP  
   C) SSH  
   D) HTTP

   answer: C — SSH  
   explanation: SSH provides encrypted remote command-line access; its default TCP port is 22.

5. **Which protocol is used to retrieve email from a mail server?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) POP3  
   C) ARP  
   D) DHCP

   answer: B — POP3  
   explanation: POP3 retrieves email from a mail server. IMAP is another retrieval protocol; SMTP is used to send email.

6. **Which port is used by DNS by default?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 25  
   B) 80  
   C) 53  
   D) 110

   answer: C — 53  
   explanation: DNS normally uses port 53 over UDP and TCP.

7. **Which protocol is commonly used to synchronize network device clocks?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) SMTP  
   B) LDAP  
   C) NTP  
   D) TFTP

   answer: C — NTP  
   explanation: Network Time Protocol synchronizes clocks across networked devices.

8. **Which protocol provides directory access and is commonly used with centralized authentication services?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DHCP  
   B) DNS  
   C) LDAP  
   D) SMTP

   answer: C — LDAP  
   explanation: LDAP accesses and manages directory information. Active Directory commonly supports LDAP; authentication may also use Kerberos or other mechanisms.

9. **Which protocol is commonly used to send email between mail servers?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) SMTP  
   (b) FTP  
   (c) SNMP  
   (d) DHCP

   answer: a — SMTP  
   explanation: SMTP (Simple Mail Transfer Protocol) is commonly used to send emails between mail servers. In shortly, SMTP → Sending emails. POP3 → Receiving/downloading emails. IMAP → Accessing and synchronizing emails.

10. **What is the default port number for HTTPS?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 870]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  
   explanation: IP Address identifies a device and Port Number identifies the specific service or application running on that device. Like a server IP address is 192.168.1.10 if we user HTTP website then port number 80 , HTTPS website then port number 443 and so on. So, 192.168.1.10:443 mean we are using a HTTPS website.

11. **Which HTTP method is commonly used to retrieve a resource from a server?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) GET  
   (b) POST  
   (c) DELETE  
   (d) PATCH

   answer: a — GET  
   explanation: HTTP GET method is commonly used to retrieve (fetch) a resource or data from a server. GET → Retrieve data. POST → Submit or create data. DELETE → Delete a resource. PATCH → Partially update a resource.

12. **Which protocol resolves domain names to IP addresses?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) DHCP  
   (b) DNS  
   (c) ARP  
   (d) NAT

   answer: b — DNS  
   explanation: DNS (Domain Name System) translates human-readable domain names into IP addresses. When you enter a website name in your browser, DNS helps find the corresponding IP address so your device can communicate with the web server.

13. **Which server is used to map ip address dynamically while connecting to the internet?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) DNS  
    খ) Proxy  
    গ) DHCP  
    ঘ) All of the above

    answer: গ — DHCP  
    explanation: `DHCP` (Dynamic Host Configuration Protocol) সার্ভার নেটওয়ার্কে যুক্ত ডিভাইসগুলোকে স্বয়ংক্রিয়ভাবে ও ডায়নামিকভাবে IP address বরাদ্দ (assign/map) করে।

14. **Which protocol is primarily used to browse websites?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) FTP  
    খ) HTTP  
    গ) SMTP  
    ঘ) POP3

    answer: খ — HTTP  
    explanation: ওয়েবসাইট ব্রাউজ করার জন্য প্রাথমিক প্রোটোকল হিসেবে `HTTP` (Hypertext Transfer Protocol) বা এর নিরাপদ সংস্করণ HTTPS ব্যবহৃত হয়। FTP ফাইল ট্রান্সফার এবং SMTP/POP3 ইমেইলের জন্য ব্যবহৃত হয়।

15. **Which protocol is used by network management applications to query and collect monitoring data from routers, switches, and servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) SMTP  
   (b) SNMP  
   (c) NTP  
   (d) TFTP

   answer: b — SNMP  
   explanation: SNMP is an application-layer protocol used to monitor, manage, and collect information from network devices such as routers, switches, servers, printers, firewalls, and load balancers. SNMP usages default response port UDP 161. So, SNMP is used to monitor network.

16. **What is the standard port number used by Secure Shell (SSH) for encrypted remote access?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Port 20  
   (b) Port 22  
   (c) Port 25  
   (d) Port 443

   answer: b — Port 22  
   explanation: SSH uses TCP port 22 for encrypted remote login and file transfer. Port 20 is FTP data, 25 is SMTP and 443 is HTTPS.

17. **What is the full form of DHCP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Digital Host Configuration Protocol  
   (c) Dynamic Hardware Communication Protocol  
   (d) Data Host Communication Process

   answer: a — Dynamic Host Configuration Protocol  
   explanation: DHCP stands for Dynamic Host Configuration Protocol. It hands out IP addresses, subnet masks, gateways and DNS servers to hosts automatically, so nothing has to be typed in by hand.

18. **Which protocol operates at the Application Layer to provide automatic dynamic IP address configuration to host devices?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 782]*  
   (a) ARP  
   (b) DHCP  
   (c) ICMP  
   (d) IGMP

   answer: b — DHCP  
   explanation: ARP (Address Resolution Protocol): Maps IP addresses to physical MAC addresses at the Data Link Layer on a local area network (LAN). DHCP (Dynamic Host Configuration Protocol): Automatically assigns dynamic IP addresses to devices at the Application Layer. ICMP (Internet Control Message Protocol): Used for network diagnostics and error reporting (such as ping) at the Network Layer. IGMP (Internet Group Management Protocol): Manages IP multicast group memberships at the Network Layer.

19. **Which protocol is commonly used to securely access a remote Linux server through a command-line interface?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) Telnet  
   (b) SSH  
   (c) FTP  
   (d) SNMP

   answer: b — SSH  
   explanation: SSH (Secure Shell) creates an \*\*encrypted cryptographic tunnel\*\* over an unsecured network. It operates on \*\*port 22\*\* by default and protects sensitive data, usernames, and passwords from interception. It is the industry standard for managing remote Linux/Unix servers via the command line. Telnet: While it provides remote command-line access, it transmits all data including passwords in \*\*plain text.\*\* It is highly insecure and has been largely replaced by SSH. \*\*FTP (File Transfer Protocol):\*\* This protocol is specifically designed for \*\*transferring files\*\* between systems, not for executing command-line interfaces or managing operating systems. \*\*SNMP (Simple Network Management Protocol):\*\* This is used for \*\*monitoring and managing network devices\*\* (like routers, switches) to gather status metrics, not for providing an interactive remote command-line login.

20. **A bank employee uses Microsoft Outlook to receive emails. Which protocol downloads emails to the local computer and usually removes them from the mail server?** *[nipu bhai mcq clouditorg exam], [Officer (IT) 2026 nipu bhai mcq 451], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) SMTP  
   (b) IMAP  
   (c) POP3  
   (d) SNMP

   answer: c — POP3
   explanation: POP3 downloads emails to the local computer and usually deletes them from the server; IMAP keeps them on the server.

21. **What is the Port number of HTTPS?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443
   explanation: HTTPS uses port 443 (HTTP uses 80).

22. **What is DHCP?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 472], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Data Host Control Protocol  
   (c) Digital Hypertext Configuration Protocol  
   (d) Dynamic Hardware Communication Protocol

   answer: a — Dynamic Host Configuration Protocol
   explanation: DHCP automatically assigns IP configuration to hosts.

23. **HTTP stands for** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 478], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) Hyper Text Transfer Protocol  
   (b) HighText Transfer Program  
   (c) Hyper Transfer Text Process  
   (d) Hyper Tool Transfer Protocol

   answer: a — Hyper Text Transfer Protocol
   explanation: HTTP = Hyper Text Transfer Protocol.

24. **What is the HTTPs Port Number?** *[Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) 21  
   (b) 80  
   (c) 443  
   (d) 2

   answer: c — 443  
   explanation: HTTPS uses port 443. Port 21 is FTP control and port 80 is plain HTTP.

25. **Which protocol is used for file transfer?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) SMTP  
   (b) FTP  
   (c) NMP  
   (d) TELNET

   answer: b — FTP  
   explanation: SMTP – Simple Mail Transfer Protocol FTP – File Transfer Protocol SNMP – Simple Network Management Protocol TELNET – Telecommunication Network

26. **Which protocol is primarily used for securely browsing the web?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) HTTP  
   (b) FTP  
   (c) HTTPS  
   (d) SMTP

   answer: c — HTTPS  
   explanation: HTTPS is secure browsing protocol.

27. **A user reports the internet is down. You can Ping 8.8.8.8 but cannot browse "www.google.com". What is the most likely issue?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) The ISP gateway is down  
   (b) The DNS server is unreachable or misconfigured  
   (c) The network cable is unplugged  
   (d) The DHCP server is full

   answer: b — The DNS server is unreachable or misconfigured  
   explanation: The Internet connection itself is probably working, but the computer cannot resolve the domain name into an IP address. So it is a DNS issue. Can ping IP but not domain → DNS issue.

28. **Which port must be open to allow sending emails from a client to a server?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) 25 or 587  
   (b) 110  
   (c) 143  
   (d) 443

   answer: a — 25 or 587  
   explanation: 25 or 587 : Ports used for SMTP (sending emails). 110: Used for POP3 (receiving emails). 143: Used for IMAP (receiving emails). 443: Used for HTTPS (secure web traffic).

29. **Which of the following service use TCP?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) DHCP  
   (b) SMTP  
   (c) CSMA  
   (d) DNS

   answer: b — SMTP  
   explanation: DHCP : Uses UDP, not TCP. SMTP : Uses TCP for reliable email transmission. CSMA: Network access protocol, not a transport protocol. DNS: Primarily uses UDP, TCP only for large queries or zone transfers.

30. **Which standard TCP port is assigned for contacting SSH servers?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) 21  
   (b) 22  
   (c) 23  
   (d) 24

   answer: b — 22  
   explanation: 21: FTP (File Transfer Protocol) 22: SSH (Secure Shell) uses TCP port 22 23: Telnet (unsecured remote login) 24: Not standardly assigned for SSH

31. **Which one below retrieves emails from a server?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) SMTP  
   (b) SNMP  
   (c) RIP  
   (d) POP3

   answer: d — POP3  
   explanation: POP3 (Post Office Protocol version 3) is used to retrieve/download emails from a mail server to the user's email client. \*\*SMTP\*\* → Sends outgoing emails \*\*SNMP\*\* → Manages/monitors network devices \*\*RIP\*\* → Routing protocol \*\*POP3\*\* → Retrieves emails from a server

32. **Which of these is the default port number for many web servers when using HTTPS?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 896]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  
   explanation: HTTPS listens on TCP port 443 by default.

33. **Expansion of FTP is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) Fine Transfer Protocol  
   b) File Transfer Protocol  
   c) First Transfer Protocol  
   d) Fast Transfer Protocol

   answer: b — File Transfer Protocol  
   explanation: FTP moves files between a client and a server, using port 21 for control and port 20 for data.

34. **What does stands for HTTPs?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) Hyper Text Transfer Protocol Secure  
   b) Hyper Text Transfer Protocol System  
   c) Hyper Text Transfer Packet System  
   d) Hyper Text Transport Protocol Secure

   answer: a — Hyper Text Transfer Protocol Secure  
   explanation: HTTPS is HTTP carried inside an encrypted TLS connection.

35. **Which of the following is commonly used to remotely access a computer system?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)]*  
   a HTTP  
   b) FTP  
   c) SSH  
   d) SMTP

   answer: c — SSH  
   explanation: SSH gives an encrypted remote login and command shell on another machine.

36. **Which of the following protocols is used for receiving e-mails?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 7 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   a) SMTP  
   b) POP3  
   c) HTTP  
   d) FTP

   answer: b — POP3  
   explanation: POP3 downloads mail from the server to the client; SMTP is for sending.

37. **What is the port address of Oracle Database?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) 1520  
   (b) 1521  
   (c) 1522  
   (d) 1523

   answer: b — 1521  
   explanation: The Oracle TNS listener uses TCP port 1521 by default.

38. **What is the port address of FTP protocol?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   (a) 21  
   (b) 23  
   (c) 80  
   (d) 25

   answer: a — 21  
   explanation: FTP uses port 21 for the control connection and port 20 for data transfer.

39. **DNS port number is:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) 63  
   (খ) 21  
   (গ) 53  
   (ঘ) 24

   answer: গ — 53  
   explanation: DNS queries use port 53, over UDP normally and TCP for large replies or zone transfers.

40. **Who is controlling "Domain" in the world?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) CCNA  
   (খ) WWW3  
   (গ) ICANN  
   (ঘ) ISDN

   answer: গ — ICANN  
   explanation: ICANN coordinates the global domain name system and IP address allocation.

41. **Which protocol assigns IP address to the client connected in the internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) DHCP  
   (খ) IP  
   (গ) RFC  
   (ঘ) WWW

   answer: ক — DHCP  
   explanation: DHCP leases an IP address, subnet mask, gateway and DNS server to a client automatically.

42. **In an email address "abc@xxx.bd", the portion 'xxx' indicate** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)], [Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486], [Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Domain name  
   (খ) TCPAP layer name  
   (গ) Domain type  
   (ঘ) Protocol name

   answer: ক — Domain name  
   explanation: In user@domain, everything after the @ names the mail domain, and .bd is the country top-level domain.

43. **Which protocol assigns IP addresses to clients connected to the Internet?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) DHCP  
   (b) IP  
   (c) RFC  
   (d) WWW

   answer: a — DHCP  
   explanation: **DHCP (Dynamic Host Configuration Protocol)** automatically gives a client an IP address, subnet mask, default gateway and DNS server. IP is the addressing/routing protocol itself, RFC is a type of standards document, and WWW is the web service.

44. **DHCP is–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) Dynamic Host Control Protocol  
   b) Distributed Host Configuration Protocol  
   c) Dynamic Host Configuration Protocol  
   d) Domain Host Configuration Protocol

   answer: c — Dynamic Host Configuration Protocol  
   explanation: DHCP hands out IP configuration to hosts automatically as they join the network.

45. **A DNS client is called a ____________** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 116 (ET: N/A)]*  
   a) DNS updater  
   b) DNS resolver  
   c) DNS handler  
   d) DNS host

   answer: b — DNS resolver  
   explanation: The resolver is the client-side code that sends queries to DNS servers and returns the answer to the application.

46. **A DNS response is classified as ____ if the information comes from a cache memory.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 932]*  
   (a) Authoritative  
   (b) Recursive  
   (c) Unauthoritative  
   (d) Iterative

   answer: c — Unauthoritative  
   explanation: An answer served from cache rather than by the zone's own name server is marked non-authoritative.

47. **An email contains a textual birthday greeting, a picture of a cake, and a song. The order is not important. What is the Content-type?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 932]*  
   (a) Multipart/digest  
   (b) Multipart/alternative  
   (c) Multipart/mixed  
   (d) Multipart/parallel

   answer: d — Multipart/parallel  
   explanation: multipart/parallel is used when the parts should be presented together and their order does not matter; multipart/mixed keeps them in sequence.

48. **_______ is a client-server program that provides and IP address, subnet mask, IP address of a router, and IP address of a name server to a computer.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) NAT  
   (b) DHCP  
   (c) CIDR  
   (d) ISP

   answer: b — DHCP  
   explanation: A DHCP server supplies the IP address, subnet mask, default gateway and DNS server to a client.

49. **Which of the following services uses both TCP and UDP ports?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 935]*  
   (a) DNS  
   (b) TFTP  
   (c) SSH  
   (d) TELNET

   answer: a — DNS  
   explanation: DNS uses UDP port 53 for ordinary queries and TCP port 53 for zone transfers and oversized responses.

50. **What is the full form of SMTP?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 87 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 945]*  
   a. Single Mail Text Protocol  
   b. Single Mail Transfer Problem  
   c. Simple Mail Transfer Protocol  
   d. Simple Mail Textual Protocol

   answer: c — Simple Mail Transfer Protocol  
   explanation: SMTP is the standard protocol for sending and relaying email between servers.

51. **Which protocol dynamically assigns IP addresses in a TCP/IP network?** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 88 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 175 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 920], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 946], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   a. ARP  
   b. RIP  
   c. SMTP  
   d. DHCP

   answer: d — DHCP  
   explanation: DHCP dynamically leases IP addresses to hosts on a TCP/IP network.

52. **Which protocol is used to send a destination network unknown message back to the originating host?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. TCP  
   b. ARP  
   c. ICMP  
   d. BootP

   answer: c — ICMP  
   explanation: A router reports "destination network unreachable" back to the source with an ICMP error message.

53. **A receiving host has failed to receive all of the segments that is should acknowledge what can the host do the improve the reliability of this communication session?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Send a different source port number  
   b. Restart the virtual circuit  
   c. Decrease the sequence number  
   d. Decrease the window size

   answer: d — Decrease the window size  
   explanation: A smaller TCP window means fewer unacknowledged segments in flight, so the receiver is less likely to be overrun.

54. **Which symbol must remain in e-mail address?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*  
   ক. $  
   খ. N  
   গ. @  
   ঘ. &

   answer: গ — @  
   explanation: The @ sign separates the user name from the domain in every email address.

55. **নিচের কোনটি E-mail protocol?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 186 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) SMTP  
   B) USB  
   C) IOT  
   D) OTB

   answer: A — SMTP  
   explanation: SMTP is the mail transfer protocol; USB, IoT and OTB are not email protocols.

56. **E-mail service এর সাথে সম্পর্কযুক্ত কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Telnet  
   B) SSH  
   C) DHCP  
   D) SMTP

   answer: D — SMTP  
   explanation: SMTP is the protocol used to send email.

57. **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 482]*  
   A) IP  
   B) TCP  
   C) UDP  
   D) SMTP

   answer: B — TCP  
   explanation: FTP needs reliable, ordered delivery for files, so it runs over TCP.

58. **Consider the activities A1, A2 and A3 related to email:** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   A1: Send an email from a mail client to a mail server  
   A2: download an email from mailbox server to a mail client  
   A3: Checking email in a web browser  
   Which is the application level protocols used in each activity?  
   a) A1: HTTP A2: SMTP A3: POP  
   b) A1: SMTP A2: FTP A3: HTTP  
   c) A1: SMTP A2: POP A3: HTTP  
   d) A1: POP A2: SMTP A3: IMAP

   answer: c — A1: SMTP A2: POP A3: HTTP  
   explanation: The client pushes mail out with SMTP, pulls it down with POP3, and webmail is read in a browser over HTTP.

59. **Which one of the following is the default port of HTTP?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   a) 23  
   b) 25  
   c) 80  
   d) 45

   answer: c — 80  
   explanation: HTTP uses TCP port 80 by default.

60. **DHCP means?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   a) Dynamic Host Control Protocol  
   b) Domain Host Configuration Protocol  
   c) Distributed Host Configuration Protocol  
   d) Dynamic Host Configuration Protocol

   answer: d — Dynamic Host Configuration Protocol  
   explanation: DHCP automatically configures hosts with IP address, mask, gateway and DNS.

61. **When a web browser interacts with a web server, which of the following actions takes place first?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   (a) The web browser requests a webpage using HTTP  
   (b) The web browser establishes a TCP connection with the web server  
   (c) The web server sends the requested webpage using HTTP  
   (d) The web browser resolves the domain name using DNS

   answer: d — The web browser resolves the domain name using DNS  
   explanation: The browser first needs the server's IP address, so it resolves the domain name using **DNS**. Then it opens a TCP connection (usually port 80/443), sends an HTTP GET request, and finally the server replies with the webpage in an HTTP response.

62. **Which of the followings is the Protocol Data Unit (PDU) for the application layer in the Internet stack?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 183 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 996]*  
   a) Segment  
   b) Datagram  
   c) Message  
   d) Frame

   answer: c — Message  
   explanation: The application layer PDU is a message; transport uses segments, network datagrams and data link frames.

63. **URL stands for-** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) Universal Resource Locator  
   b) Uniform Resource Locator  
   c) Unique Resource Locator  
   d) None

   answer: b — Uniform Resource Locator  
   explanation: A URL is the uniform way of writing the address of a resource on the web.

64. **DHCP discover message টি কোন ধরনের?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) Unicast  
   B) Multicast  
   C) Broadcast  
   D) Anycast

   answer: C — Broadcast  
   explanation: The client has no address yet and does not know the server, so DHCPDISCOVER goes to 255.255.255.255 as a broadcast.

65. **Email service এর সাথে কোনটি সম্পৃক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) Telnet  
   B) SMTP  
   C) SSH  
   D) DHCP

   answer: B — SMTP  
   explanation: SMTP is the email sending protocol.

66. **কোনটি UDP protocol use করে?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) SMTP  
   B) HTTP  
   C) DNS  
   D) FTP

   answer: C — DNS  
   explanation: DNS uses UDP for normal queries because a single small request and reply does not need a connection.

67. **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 449], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 482]*  
   A) HTTP  
   B) SMTP  
   C) DNS  
   D) Telnet

   answer: C — DNS  
   explanation: DNS translates human-readable domain names into IP addresses.

68. **POP3 is a protocol for-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 478], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 484], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) Email Sending  
   B) Email Composing  
   C) Email Receiving  
   D) Email Storing

   answer: C — Email Receiving  
   explanation: POP3 retrieves messages from the mail server to the client.

69. **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)], [BREB Assistant Junior Engineer 2019 nipu bhai mcq 484]*  
   A) WINS Server  
   B) WINS Power  
   C) DHCP Server  
   D) PDC

   answer: C — DHCP Server  
   explanation: Central automatic configuration removes the typing mistakes and duplicate addresses that come with manual setup.

70. **Which one is used in FTP protocol?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 485]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  
   explanation: FTP runs over TCP, because both its control and data transfers need reliable, in-order delivery.

71. **Which one is working IP-mapping from domain name?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 485]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  
   explanation: DNS maps a domain name to its IP address. HTTP carries web pages, SMTP sends mail and Telnet opens a remote terminal session.

72. **Which server can you use to dynamically assign IP addresses to the PCs in a LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 207 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016]*  
   A) DHCP Server  
   B) Web Server  
   C) DNS Server  
   D) FTP Server

   answer: A — DHCP Server  
   explanation: A DHCP server leases IP addresses to LAN clients automatically.

73. **To cheek to see of the Web server you are trying to reach is available or is down, which command line utility should you use?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) PING  
   B) ICS  
   C) Telnet  
   D) None of these

   answer: A — PING  
   explanation: ping sends ICMP echo requests, and a reply shows the host is reachable and responding.

74. **Which of the following protocol used TCP and UDP ports?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) FTP  
   B) SMTP  
   C) Telnet  
   D) DNS

   answer: D — DNS  
   explanation: DNS runs on both UDP 53 for queries and TCP 53 for zone transfers and large answers.

75. **Which of the following TCP/IP address constitute the loopback address?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 236 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  
   explanation: 127.0.0.1 is the standard loopback address that a host uses to reach itself.

76. **Email is a protocol of following layer-** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) Physical layer  
   B) Data Link Layer  
   C) Application layer  
   D) TCP layer

   answer: C — Application layer  
   explanation: Email protocols such as SMTP, POP3 and IMAP are application layer protocols.

77. **How many layer internet protocol suites?** *[Combined Bank Maintenance Engineer 2018 compact it 226 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) 7  
   B) 5  
   C) 3  
   D) 4

   answer: D — 4  
   explanation: The TCP/IP suite has four layers: Application, Transport, Internet and Network Access.

78. **Which protocol is used for secure web browsing?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) WWW  
   B) RSA  
   C) ftp  
   D) https

   answer: D — https  
   explanation: HTTPS encrypts web traffic with TLS, protecting it from eavesdropping and tampering.

79. **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) telnet 192.168.1.1  
   B) ping 192.168.1.1  
   C) tracert 192.168.1.1  
   D) ftp 192.168.1.1

   answer: C — tracert 192.168.1.1  
   explanation: tracert lists each hop along the path, so the last hop that answers shows where the failure begins.

80. **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485], [ICB Assistant Programmer 2017 nipu bhai mcq 485], [Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 486], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023], [ICB Assistant Programmer 2017 nipu bhai mcq 1031]*  
   A) SMTP  
   B) Telnet  
   C) FTP  
   D) DNS

   answer: D — DNS  
   explanation: DNS is the classic service that listens on both TCP and UDP port 53.

81. **Domain name to IP address mapping is done by-** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   A) Web server  
   B) Database server  
   C) DNS server  
   D) Proxy Server

   answer: C — DNS server  
   explanation: A DNS server resolves domain names to IP addresses.

82. **Which protocol can cause overload on a CPU of a managed device?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 233 (ET: N/A)], [Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1034], [ICB Assistant Programmer 2017 nipu bhai mcq 486]*  
   A) Net flow  
   B) WCCP  
   C) IP SLA  
   D) SNMP

   answer: D — SNMP  
   explanation: Frequent SNMP polling makes the managed device build many responses, which can load its CPU heavily.

83. **Email is a protocol of the following layer?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485], [Sonali Bank Ltd. Assistant Engineer 2016 nipu bhai mcq 486], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023]*  
   A) Physical Layer  
   B) Datalink layer  
   C) Application Layer  
   D) TCP layer

   answer: C — Application Layer  
   explanation: Email works through application layer protocols like SMTP and POP3.

84. **Which of the following TCP/IP address constitute the loopback address?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) 1.1.1.1  
   B) 255.255.255.0  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address pointing back at the local host.

85. **Which protocol is used for secured web browsing?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) WWW  
   B) RSA  
   C) https  
   D) ftp

   answer: C — https  
   explanation: HTTPS secures browsing by running HTTP over TLS.

86. **How many layers Internet protocol suite?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)]*  
   A) 7  
   B) 5  
   C) 3  
   D) 4

   answer: D — 4  
   explanation: The internet protocol suite is a four-layer model: Application, Transport, Internet, Network Access.

87. **POP3(Post Office Protocol V3) is a protocol for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 247 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) Email Sending  
   B) Email Receiving  
   C) Email Composing  
   D) Email Storing

   answer: B — Email Receiving  
   explanation: POP3 downloads incoming mail from the server to the user's client.

88. **What does DNS database contain?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486]*  
   A) Name server Records  
   B) Hostname-to-address records  
   C) Hostname Aliases  
   D) All of these

   answer: D — All of these  
   explanation: A DNS zone holds NS records, A records mapping hostnames to addresses, and CNAME alias records.

89. **Which of the following ports would be commonly used for FTP traffic?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. 23  
   b. 22  
   c. 21  
   d. 25

   answer: c — 21  
   explanation: FTP's control connection uses TCP port 21.

90. **Which of the following is a commonly used protocol for VoIP network communication?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. SNMP  
   b. SSH  
   c. DNS  
   d. RTP

   answer: d — RTP  
   explanation: RTP carries the actual voice and video stream in VoIP, usually over UDP with SIP handling call setup.

91. **A reserved set of IP addresses in a DHCP scope is commonly assigned to which of the following network devices?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Server  
   b. Workstation  
   c. Hub  
   d. Laptop

   answer: a — Server  
   explanation: Servers, printers and other fixed infrastructure get reserved DHCP addresses so their IP never changes.

92. **What is SMTP?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Simple Mail Transport protocol  
   b. Simple Mailer Transport protocol  
   c. Single Mail Transfer Protocol  
   d. None of These

   answer: a — Simple Mail Transport protocol  
   explanation: SMTP is properly "Simple Mail Transfer Protocol"; option (a) is the intended choice despite writing "Transport".

93. **VOID stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Voice Over Internet Protocol  
   b. Voice Over Instant Protocol  
   c. Variable Optical Internet Protocol  
   d. None of these

   answer: a — Voice Over Internet Protocol  
   explanation: VoIP carries voice calls as digital packets across an IP network instead of the traditional phone circuit.

94. **Which protocol is used to send an email over the Internet?** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) FTP  
   (b) SMTP  
   (c) HTTP  
   (d) SNMP

   answer: b — SMTP
   explanation: SMTP is used to send email.

95. **________is used to store web addresses for future use?** *[49th Special BCS (Computer Science) nipu bhai mcq 826]*  
   (a) Routing  
   (b) DNS resolution  
   (c) Caching  
   (d) ARP resolution

   answer: c — Caching  
   explanation: Caching stores frequently accessed data (like web pages or addresses) temporarily so they can be retrieved faster later. In networking, DNS caching temporarily stores resolved domain-to-IP mappings on a local device, browser, or router. This speeds up future website loads by avoiding repeated lookups on the internet. \*\*Other options:\*\* Routing → Determines the path between source and destination. DNS Resolution → Converts a readable domain name (e.g., google.com) into an IP address. Caching → Stores previously resolved/accessed information for future use. ARP resolution – ARP(Address Resolution Protocol) Resolution is the process of finding the MAC (physical) address of a device from its IP address within a local network.

## Networking Fundamentals & Terminology (90)

### Core Networking Concepts & Protocols (68)

1. **Which command is commonly used to test network connectivity between two hosts?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) format  
   B) ping  
   C) chkdsk  
   D) netstat

   answer: B — ping  
   explanation: Ping sends ICMP Echo requests and checks for replies.

2. **Which Windows command displays the current IP configuration?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) net user  
   B) ipconfig  
   C) diskpart  
   D) ping

   answer: B — ipconfig  
   explanation: ipconfig displays Windows network interface configuration; ipconfig /all shows detailed information.

3. **Which Windows command displays active network connections and listening ports?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) dir  
   B) copy  
   C) netstat  
   D) cls

   answer: C — netstat  
   explanation: netstat displays network connections, listening ports, and related statistics.

4. **Which protocol resolves an IPv4 address to a MAC address on a local network?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) DNS  
   B) ARP  
   C) DHCP  
   D) Default gateway

   answer: B — ARP  
   explanation: ARP discovers the Layer 2 MAC address associated with a local IPv4 address.

5. **Which protocol is used by the ping utility to test network reachability?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) FTP  
   B) HTTP  
   C) ICMP  
   D) SMTP

   answer: C — ICMP  
   explanation: Ping uses ICMP Echo Request and Echo Reply messages.

6. **An enterprise network experiences high jitter and packet drops on VoIP calls over a WAN link. Which Quality of Service (QoS) mechanism should be deployed so prioritize voice traffic into a strict priority queue?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 783]*  
   (a) Weighted Random Early Detection (WRED)  
   (b) Low Latency Queuing (LLQ)  
   (c) Class-Based Weighted Fair Queuing (CBWFQ) without priority  
   (d) Traffic Shaping with Leaky Bucket

   answer: b — Low Latency Queuing (LLQ)  
   explanation: The question is asking which QoS mechanism should be used for VoIP (Voice over IP) calls to assign voice traffic the highest priority and place it in a Strict Priority Queue. Enterprise Network: A network used by an organization or company. WAN Link: A network connection between geographically separated offices. VoIP Calls: Voice calls made over an IP network, such as the internet. High Jitter: Variations in the time intervals between packets arriving at their destination. Packet Drops: The loss of packets during network transmission. QoS (Quality of Service): A set of techniques used to manage network traffic and prioritize important traffic. Strict Priority Queue: A queue that allows high-priority packets to be transmitted before packets in lower-priority queues. \*\*Weighted Random Early Detection (WRED):\*\* Drops packets selectively before a queue becomes full to help prevent congestion. It does not provide a strict priority queue for voice traffic. \*\*Low Latency Queuing (LLQ):\*\* Provides a strict priority queue for delay-sensitive traffic, such as VoIP. It reduces delay and jitter, making it the best choice. \*\*Class-Based Weighted Fair Queuing (CBWFQ) without priority:\*\* Allocates bandwidth to different traffic classes but does not provide a strict priority queue without the LLQ priority feature. \*\*Traffic Shaping with Leaky Bucket:\*\* Smooths traffic by controlling its transmission rate, helping manage congestion. However, it does not directly prioritize voice traffic in a strict priority queue. \*\*So, option (b) is correct.\*\*

7. **The client in socket programming must know which information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792], [nipu bhai mcq 493]*  
   (a) IP address of Server  
   (b) Port number  
   (c) Both IP address of Server & Port number  
   (d) Only its own IP address

   answer: c — Both IP address of Server & Port number  
   explanation: The client in socket programming must know IP address of Server as it has to use that IP address in order to initialize the socket class constructor. That is how the client requests a connection to the server.

8. **During a packet analysis using Wireshark, a sequence shows an ICMP packet with Type 3, Code 3. What does this message represent?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 782]*  
   (a) Echo Request  
   (b) Echo Reply  
   (c) Time Exceeded: TIL expired in transit  
   (d) Destination Unreachable: Port Unreachable

   answer: d — Destination Unreachable: Port Unreachable  
   explanation: Wireshark is a free, open-source network protocol analyzer used to capture, inspect, and troubleshoot network traffic in real time. ICMP Type 3 indicates Destination Unreachable, and Code 3 specifies Port Unreachable. \*\*ICMP Type 3 Message Codes:\*\* | Code Value | Meaning | |---|---| | 0 | Net Unreachable | | 1 | Host Unreachable | | 2 | Protocol Unreachable | | 3 | Port Unreachable | | 4 | Fragmentation Needed and Don't Fragment was Set | | 5 | Source Route Failed |

9. **Which of the following is the appropriate concept of a thin client?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) A workstation that stores all programs locally.  
   (b) A terminal that performs most processing locally.  
   (c) A computer that relies on a server to execute applications and store data.  
   (d) A computer equipped with high-end graphics and storage for standalone use.

   answer: c — A computer that relies on a server to execute applications and store data.  
   explanation: A **thin client** is a computer that depends on a central server to run applications and store data. It has very little local processing power and storage; the server does the processing, software execution and data storage, and the thin client only shows the interface and sends the user's input to the server.

   Options (a), (b) and (d) describe a *thick (fat) client* or a standalone workstation.

10. **Which device is most dependent on network connectivity to function properly?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) A standalone desktop with installed software  
   (b) A thin client accessing virtual desktops  
   (c) A gaming console with offline mode  
   (d) A digital camera with internal memory

   answer: b — A thin client accessing virtual desktops  
   explanation: A **thin client** relies heavily on the network, because most of the processing, storage and applications run on a remote server or virtual desktop infrastructure (VDI). Without the network it can do almost nothing, while the other devices can still work offline.

11. **Short Questions: 5\*2=10** *[Bangladesh Computer Council (BCC) Post: Assistant Programmer/Technical Writer (TW), Assistant Network Engineer Marks: 80; Date: 18 Oct 2025 [bitbox it book 240]]*  
   a) Which are the transmission protocols?  
   b) What is SSL?  
   c) What is DHCP?  
   d) In which layer does routing occur? e) [সম্পূর্ণ প্রশ্ন সংগ্রহ করা সম্ভব হয়নি]

   answer: a) TCP and UDP; b) SSL is Secure Sockets Layer; c) DHCP is Dynamic Host Configuration Protocol; d) routing happens at the Network layer  
   explanation: SSL/TLS encrypts a transport connection, DHCP hands out IP addresses, masks, gateway and DNS automatically, and routers forward packets at layer 3. Part (e) is missing from the source.

12. **What is the primary function of a Repeater in a computer network?** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 217]]*  
   (a) To filter network traffic and manage bandwidth  
   (b) To route data packets between different networks based on IP addresses  
   (c) To regenerate and amplify signals to extend the physical length of the network  
   (d) To connect networks with different architectures or protocols

   answer: c — To regenerate and amplify signals to extend the physical length of the network  
   explanation: A repeater is a layer-1 device that cleans up and retransmits a weakened signal so the cable run can be longer.

13. **(b) Which transmission medium is usually used in a LAN? What is its maximum length and bit rate? Write the name of data at different layers of the TCP/IP model.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 236]]*

   answer: Twisted pair (UTP) cable — maximum 100 m per segment, up to 1 Gbps on Cat5e/Cat6  
   explanation: TCP/IP data units by layer: Application — message/data; Transport — segment (TCP) or datagram (UDP); Internet — packet/datagram; Network Access — frame, and bits on the wire.

14. **Which of these is the default port number when using HTTPS?[ HTTPS ব্যবহারের সময় ডিফল্ট পোর্ট নম্বর কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*  
   (a) 443  
   (b) 80  
   (c) 20  
   (d) 40

   answer: a — 443  
   explanation: HTTPS uses TCP port 443 by default, while plain HTTP uses 80.

15. **In a network, the response and transit time is used to assess—[ নেটওয়ার্কে রেসপন্স এবং ট্রানজিট টাইম কী মূল্যায়নের জন্য ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 502]]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  
   explanation: Response time and transit time are the measures of how quickly the network carries data.

16. **In a network, the response and transit time is used to assess-** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 2024 nipu bhai mcq 482], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 897]*  
   (a) Reliability  
   (b) Longevity  
   (c) Performance  
   (d) Security

   answer: c — Performance  
   explanation: Response time and transit time measure how fast the network delivers data, which is its performance.

17. **Given, IP address: 102.168.1.50 and Subnet Mask: 255.255.255.240** *[Jamuna Oil Company Ltd Post: Junior Officer (MIS & IT); Date: 23 May, 2024 Exam Taker: JOCL [compact it 397]]*  
   i. Find the range of valid host address?  
   ii. Find Network Address?  
   iii. Find Broadcast address?

   answer: Network 102.168.1.48; valid hosts 102.168.1.49 to 102.168.1.62; broadcast 102.168.1.63  
   explanation: 255.255.255.240 is /28, giving a block size of 16, and .50 falls in the 48–63 block.

18. **Set of rules is called _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)]*  
   a) domain  
   b) resource locator  
   c) hypertext  
   d) protocol

   answer: d — protocol  
   explanation: A protocol is the agreed set of rules governing how devices format, send and acknowledge data.

19. **a) Write full form: DHCP and ARP** *[Financial Reporting Council Bangladesh Post: Junior IT Manager; Date: 10 May, 2024 Exam taker: FRCB; Marks: Non:60 Tech:40 [compact it 402]]*  
   b) Answer the following question give IP  
   192. 168.10.100/26  
   (i) Find Network address.  
   (ii) Maximum Number of Host.  
   (iii) Broadcast address of the IP address  
   9. 1.5.31 and default subnet mask  
   250. 0.0.0

   answer: DHCP is Dynamic Host Configuration Protocol and ARP is Address Resolution Protocol; for 192.168.10.100/26 the network is 192.168.10.64, maximum hosts 62 and broadcast 192.168.10.127  
   explanation: /26 leaves 6 host bits so 2⁶-2 = 62 usable addresses; for 9.1.5.31 with the Class A default mask 255.0.0.0 the network address is 9.0.0.0.

20. **From the given table of IP addresses, identify which address is a Loopback address. Explain the reason behind your answer and mention the standard range of loopback addresses.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 382]]*

   answer: 127.0.0.1 is the loopback address; the reserved range is 127.0.0.0 to 127.255.255.255 (127.0.0.0/8)  
   explanation: Anything sent to 127.x.x.x is looped back inside the host's own TCP/IP stack and never reaches the network, so it is used to test that the stack works.

21. **You are given the IP address 192.168.10.100/26. Answer the following question.** *[National Skills Development Authority – NSDA Post: Assistant Programmer; Date: 10 March, 2024 Exam Taker: NSDA; Total:100 GK:60, T:40 [bitbox it book 378]]*  
   a) What is the subnet address?  
   b) What is the first valid host address?  
   c) What is the last valid host address?  
   d) What is the broadcast address?  
   e) What is the subnet mask?

   answer: Subnet 192.168.10.64; first host 192.168.10.65; last host 192.168.10.126; broadcast 192.168.10.127; mask 255.255.255.192  
   explanation: /26 leaves 6 host bits, so the block size is 64 and .100 falls in the 64–127 block.

22. **Which protocol is used to send emails? [ ইমেইল পাঠানোর জন্য কোন প্রোটোকল ব্যবহৃত হয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (a) FTP  
   (b) HTTP  
   (c) SMTP  
   (d) SNMP

   answer: c — SMTP  
   explanation: Simple Mail Transfer Protocol sends and relays outgoing mail; POP3 and IMAP retrieve it.

23. **When a host on network A sends a message to a host on network B, which address does the router look at?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   (a) Port  
   (b) IP  
   (c) Physical  
   (d) Subnet mask  
   Page fault occurs when *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 25 (ET: BIBM)]*  
   (a) When a requested page is in memory  
   (b) When a requested page is not in memory  
   (c) When a page is corrupted  
   (d) When an exception is thrown

   answer: b — IP  
   explanation: A router forwards between networks using the destination IP address in the packet header. The stray item pasted here: a page fault occurs (b) when a requested page is not in memory.

24. **Mapping of a known IP address to a MAC layer address is done by which of the following protocols?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) Dynamic Host Control Protocol (DHCP)  
   b) Open Shortest Path First (OSPF) Protocol  
   c) Address Resolution Protocol (ARP)  
   d) Network Address Translation (NAT)

   answer: c — Address Resolution Protocol (ARP)  
   explanation: ARP broadcasts "who has this IP?" on the LAN and the owner replies with its MAC address.

25. **A workstation has just been installed on an Ethernet LAN, but cannot communicate with the network. What should you check first?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Reinstall the network protocols  
   b) Reinstall the network interface card driver  
   c) Verify the IP configuration on the workstation  
   d) Verify the link status on the computer's network card

   answer: d — Verify the link status on the computer's network card  
   explanation: Troubleshooting starts at the physical layer — check the link light and cable before touching drivers or protocol settings.

26. **The combination of an IP address and a port number is known as ____.** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 919], [6 Banks & Financial Institutions Assistant Programmer 18.03.2021 nipu bhai mcq 943]*  
    a. network number  
    b. socket address  
    c. subnet mask number  
    d. MAC address  

    answer: b — socket address  
    explanation: IP address plus port number is called a socket address.

8.1. **An n x n array v is- defined as follows; v[i, j]=i-j for all i, j, 1<=i <=n, 1<=j <=n. The sum of the elements of the array v is-** *[6 Banks & Financial Institutions Assistant Programmer 18.03.2021 compact it 86 (ET: N/A)]*  
    a. 0  
    b. n-1  
    c. n^2-3n+2  
    d. n^2(n+1)/2

    answer: a — 0  
    explanation: The sum of v[i,j] = i-j is 0, because every (i-j) cancels with (j-i).

27. **The combination of an IP address and a port number is known as ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Network number  
   b. Socket address  
   c. Subnet mask number  
   d. MAC address

   answer: b — Socket address  
   explanation: An IP address identifies the host and the port identifies the process, and together they form the socket address.

28. **The address resolution protocol (ARP) is used for-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Finding the IP address from the DNS  
   b. Finding the IP address of the default gateway  
   c. Finding the IP address that corresponds to a MAC address  
   d. Finding the MAC address that corresponds to an IP address

   answer: d — Finding the MAC address that corresponds to an IP address  
   explanation: ARP maps a known layer-3 IP address to the layer-2 MAC address needed to build the frame.

29. **ARPANET stands for-** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. Advanced Research Project Automatic Network  
   b. Advanced Research Programmed Auto Network  
   c. Advanced Research Project Agency Network  
   d. Advanced Research Project Authorized Network

   answer: c — Advanced Research Project Agency Network  
   explanation: ARPANET, funded by the US Advanced Research Projects Agency, was the ancestor of the internet.

30. **কম্পিউটারকে নিম্নলিখিতভাবে Internet এর সাথে সংযুক্ত করা যায়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Phase-line modem  
   B) DSL  
   C) Cable modem  
   D) All of these

   answer: D — All of these  
   explanation: Dial-up modem, DSL and cable modem are all ways of connecting a computer to the internet.

31. **কোনটি প্রথম Network?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
   A) CNNET  
   B) NSFNET  
   C) ASPANET  
   D) ARPANET

   answer: D — ARPANET  
   explanation: ARPANET, which went live in 1969, was the first packet-switching network.

32. **ইন্টারনেট নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) CSMA/CD  
   (b) CSMA/CA  
   (c) Polling  
   (d) None

   answer: a — CSMA/CD  
   explanation: The internet's wired Ethernet uses CSMA/CD: a station listens before sending and, if two send together, detects the collision and backs off. CSMA/CA is used by wireless LANs instead.

33. **IP address থেকে MAC address আনার protocol কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 466], [BPSC Assistant Programmer 2020 nipu bhai mcq 484]*  
   A) RIP  
   B) BGP  
   C) ARP  
   D) TCP

   answer: C — ARP  
   explanation: ARP resolves a known IP address into the corresponding MAC address on the local network.

34. **Handshaking procedure takes place in ________.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 179 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) TCP  
   b) UDP  
   c) ARP  
   d) Both A and B

   answer: a — TCP  
   explanation: TCP opens a connection with the three-way handshake (SYN, SYN-ACK, ACK); UDP is connectionless and does no handshake.

35. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses is Bangladesh”- In which case is the above true?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)]*  
   A) Satellite  
   B) Fiber Optic  
   C) Twisted Pair  
   D) Radio Link

   answer: A — Satellite  
   explanation: A satellite hop takes about the same propagation time whatever the ground distance, since the signal always travels up to orbit and back.

36. **Which of the standard protocol for network management features?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) SNMP  
   B) SNA  
   C) FTP  
   D) SMTP

   answer: A — SNMP  
   explanation: SNMP is the standard protocol for network management, letting a manager poll and set values on agents.

37. **Which of the following is not a standard synchronous communication protocol?** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 217 (ET: AUST)], [nipu bhai mcq clouditorg exam]*  
   A) SDLC  
   B) SLIP  
   C) PAS  
   D) SMTP

   answer: C — PAS  
   explanation: PAS is not a real communication protocol; SDLC, SLIP and SMTP all exist.

38. **The abbreviation of bps stands for-** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. bytes per second  
   B. bit per second  
   C. bandwidth per second  
   D. baud rate per second.

   answer: B — bit per second  
   explanation: bps measures how many bits are transmitted each second.

39. **FTP site are often called ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. Server  
   B. host  
   C. groups  
   D. domain

   answer: A — Server  
   explanation: A machine running an FTP service and hosting downloadable files is called an FTP server.

40. **An email address has a user name, the @ symbol and the ________ computer's Name** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. Provider  
   B. Host  
   C. Server  
   D. Client

   answer: B — Host  
   explanation: An email address is username@host, where the part after @ names the mail host or domain.

41. **Wi-Fi stands for the Wireless ________** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. Fidelity  
   B. Final  
   C. Fidel  
   D. Field

   answer: A — Fidelity  
   explanation: Wi-Fi is short for Wireless Fidelity.

42. **Sockets and Winsock কোন ধরনের সফটওয়্যারের উদাহরণ?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. VCR  
   B. DSL  
   C. IPX  
   D. API

   answer: D — API  
   explanation: Sockets and Winsock are programming interfaces that let applications call network services, which makes them APIs.

43. **The ratio of number of successful calls to the number of all call attempts is known as:** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. Call back rate (CBR)  
   B. Call completion rate (CCR)  
   C. Busy hour call rate (BHCR)  
   D. Effective call rate (ECR)

   answer: B — Call completion rate (CCR)  
   explanation: CCR is the proportion of attempted calls that are successfully connected.

44. **What is the acceptance value of dividing point between the wander and jitter?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. 200 Hz  
   B. 50 Hz  
   C. 20 Hz  
   D. 10 Hz

   answer: D — 10 Hz  
   explanation: Phase variation faster than 10 Hz is called jitter and slower than 10 Hz is called wander.

45. **If the voice channel is free in PSTN then what would be the maximum data rate supported by 3.1 KHz bandwidth of voice channel?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. 4000 bps  
   B. 5000 bps  
   C. 6000 bps  
   D. 8000 bps

   answer: C — 6000 bps  
   explanation: By Nyquist the maximum binary signalling rate is 2 × bandwidth = 2 × 3100 ≈ 6200 bps, which matches the 6000 bps option.

46. **Which one transfers data at the highest speed?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. UTP  
   B. STP  
   C. Co-axial-cable  
   D. Fiber optic cable

   answer: D — Fiber optic cable  
   explanation: Optical fibre carries light and offers far higher bandwidth and speed than any copper cable.

47. **Which one acts as the backbone of global village?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 201 (ET: IBA)]*  
   A. Hardware  
   B. Software  
   C. Networks and connectivity  
   D. Data

   answer: C — Networks and connectivity  
   explanation: The global village exists because networks connect people worldwide; hardware, software and data ride on that connectivity.

48. **Which of the following is not standard synchronous communication protocol?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 205 (ET: AUST)], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) PAS  
   B) SDLC  
   C) SLIP  
   D) SMTP

   answer: A — PAS  
   explanation: SDLC is a genuine synchronous protocol and SLIP and SMTP are real protocols, but PAS is not a standard communication protocol at all.

49. **Which of the standard protocol for network management features?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) FTP  
   B) SNA  
   C) SNMP  
   D) SMTP

   answer: C — SNMP  
   explanation: Simple Network Management Protocol is the standard for monitoring and managing network devices.

50. **A path for carrying signals between a source and a destination is known as-** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)], [Probashi Kallyan Bank Assistant Programmer: 2019 compact it 216 (ET: AUST)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 484], [Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1043]*  
   A) Router  
   B) Channel  
   C) Link  
   D) Block

   answer: B — Channel  
   explanation: A channel is the path over which a signal travels from source to destination.

51. **Which of the following medium is used for broadband local networks?** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) DUTP

   answer: A — Coaxial  
   explanation: Broadband local networks traditionally run on coaxial cable, which carries many frequency-division channels at once.

52. **How many layers are there in the software part of networking framework?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 485], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Three  
   B) Seven  
   C) Four  
   D) Five

   answer: A — Three  
   explanation: Of the seven OSI layers, the top three — application, presentation and session — form the software part.

53. **The full form of “Wi-Fi” is-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Wireless Internet  
   B) Wireless-Fidelity  
   C) Wireless Field  
   D) Wireless Fiction

   answer: B — Wireless-Fidelity  
   explanation: Wi-Fi stands for Wireless Fidelity, the brand name for IEEE 802.11 wireless LAN.

54. **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 485], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) OSL  
   B) NAT  
   C) TCP  
   D) UDP

   answer: B — NAT  
   explanation: NAT defines how addresses are translated between the private and the public side, so it is the one concerned with addressing capability here. TCP and UDP are transport protocols.

55. **RPC provides a(an) ________ on the client side, a separate one for each remote procedure.** *[Combined 3 Bank Assistant Programmer 2018 compact it 229 (ET: N/A)], [Combined 3 Bank Assistant Programmer 2018 nipu bhai mcq 1019]*  
   A) stub  
   B) identifier  
   C) name  
   D) process identifier

   answer: A — stub  
   explanation: RPC puts a client stub in place of each remote procedure; it packs the arguments, sends them and unpacks the reply.

56. **“The time to communicate between Bangladesh and USA is the same as that to communicate between two adjacent houses in Bangladesh,”- In which case is the above true?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 248 (ET: N/A)]*  
   A) Fiber optic  
   B) Satellite  
   C) Twisted pair  
   D) Radio link

   answer: B — Satellite  
   explanation: A satellite link's delay is dominated by the trip to orbit and back, so ground distance barely matters.

57. **Which of the following is not a standard synchronous communication protocol?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) SDLC  
   B) PAS  
   C) SLIP  
   D) SMTP

   answer: B — PAS  
   explanation: PAS is not a standard communication protocol, unlike SDLC, SLIP and SMTP.

58. **Which of the following medium is used for broadband local networks?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) Coaxial  
   B) Optic fiber  
   C) CATV  
   D) UTP

   answer: A — Coaxial  
   explanation: Coaxial cable is the classic broadband local network medium, carrying many channels on one cable.

59. **Which of the following is an example of a client server model?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) TELNET  
   B) FTP  
   C) DNS  
   D) All

   answer: D — All  
   explanation: TELNET, FTP and DNS all work by a client sending requests to a server that answers them.

60. **In client server system what does the client program?** *[DESCO Assistant Engineer (CSE) 2016 compact it 258 (ET: N/A)]*  
   a. Share data with other computer  
   b. Serve information to others computer  
   c. control others connected computers  
   d. Asked for information

   answer: d — Asked for information  
   explanation: The client requests a service or data and the server supplies it.

61. **Typical data transfer rates in LAN are of the order of-** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Bits per sec  
   B) Kilobits per sec  
   C) Megabits per sec  
   D) None of them

   answer: C — Megabits per sec  
   explanation: Ethernet LANs run at 10, 100 or 1000 Mbps, so the order is megabits per second.

62. **What type of architecture does Skype use while conversation?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486]*  
   A) Client Server Architecture  
   B) Peer to Peer Architecture  
   C) Service oriented architecture  
   D) MVC architecture

   answer: B — Peer to Peer Architecture  
   explanation: Skype set up calls through a peer-to-peer overlay, with media flowing directly between the callers where possible.

63. **Which approach is used in the client server model of the cluster?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1053]*  
   A) Load configuration  
   B) FIFO  
   C) LIFO  
   D) Round robin

   answer: D — Round robin  
   explanation: Requests are handed to the cluster nodes in turn, which spreads the load evenly.

64. **Which type of internet connection might be compared to a regular telephone call in terms of its duration?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055], [Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486]*  
   (a) Baseband  
   (b) Broadband  
   (c) Dial up  
   (d) Satellite

   answer: c — Dial up  
   explanation: A **dial-up** connection uses the telephone line: the modem dials a number, the connection lasts only for that session, and it ends when you hang up — just like a regular phone call. Broadband and satellite connections are "always on".

65. **An administrator would like to monitor the network to evaluate which employees are using an excessive amount of bandwidth on peer to peer sharing services. Which of the following monitoring techniques would be best?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. Stateful packet inspection  
   b. Load balancing  
   c. Packet sniffing  
   d. Throughput testing

   answer: c — Packet sniffing  
   explanation: A sniffer captures and inspects the actual traffic, so it shows which hosts are using peer-to-peer services and how much bandwidth.

66. **Rules used to establish & maintain communication is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Dialogue  
   b. Protocol  
   c. Agenda  
   d. Constraint

   answer: b — Protocol  
   explanation: A protocol is the set of rules that establishes and maintains communication between devices.

67. **Which of the following does not require a computer for transmission?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. E-mail  
   b. Fax  
   c. Webiner  
   d. Video conferencing

**Starlink একটি-** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 45]]*
   ক. কম্পিউটার
   খ. সফটওয়্যার
   গ. স্যাটেলাইট
   ঘ. ইন্টারনেট সেবাদানকারী প্রতিষ্ঠান

   answer: b — Fax  
   explanation: A fax machine sends a scanned page straight over the telephone line and needs no computer.

68. **Answer the following short questions: 5*2=10 \*\*(Bangladesh Computer Council (BCC) Post: AP/TW Mark: 4*10=40; Date: 18 Oct 2025) \*\*** *[bitbox it book 242]*  
   a. What is API?  
   b. What is the port number of DNS?  
   c. Why is NAND called a universal gate?  
   d. What is the private IP address range for Class B? e. Which protocol is used to send mail?

   answer: a) API is an Application Programming Interface; b) DNS uses port 53; c) NAND is universal because AND, OR and NOT can all be built from it; d) Class B private range is 172.16.0.0–172.31.255.255; e) SMTP sends mail  
   explanation: A universal gate can implement any Boolean function on its own — NOT is a NAND with tied inputs, AND is a NAND followed by that NOT, and OR is a NAND of two inverted inputs.

### Network Types & Topology (12)

1. **Which network topology connects all nodes to a central device (such as a switch or hub), where a single cable failure affects only that node?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 783]*  
   (a) Bus Topology  
   (b) Ring Topology  
   (c) Star Topology  
   (d) Mesh Topology

   answer: c — Star Topology  
   explanation: Star Topology connects all nodes to a central device (such as a switch or hub), where a single cable failure affects only that node in the other hand all nodes share a single central backbone cable in bus topology. If that main cable breaks, the entire network fails.

2. **Which one is an example of hybrid network?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. LAN  
   B. RAN  
   C. WAN  
   D. TAN

   answer: C — WAN  
   explanation: A WAN is built by joining many LANs and MANs over different media and technologies, so it is hybrid in nature.

3. **What type of network provides access to the regional service providers and typically span distances greater than 100 miles?** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) LAN  
   B) MAN  
   C) WAN  
   D) WLAN

   answer: C — WAN  
   explanation: A Wide Area Network links regional service providers and spans hundreds or thousands of miles.

4. **Which one of the following is a private network based on public network?** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)], [nipu bhai mcq 488]*  
   (a) Local Area Network  
   (b) Virtual Private Network  
   (c) Storage Area Network  
   (d) Enterprise Private Network

   answer: b — Virtual Private Network  
   explanation: A VPN builds an encrypted tunnel across the public internet so it behaves like a private network.

5. **Extranet allows-** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)], [Sonali & Janata Bank Ltd. Senior Officer (IT/ICT) 2018 nipu bhai mcq 485]*  
   A) insiders only  
   B) authorized outsides only  
   C) all outside  
   D) both inside and authentic outsides

   answer: D — both inside and authentic outsides  
   explanation: An extranet extends the intranet to selected outside partners, so both employees and authorised outsiders get access.

6. **Distributed Queue Dual Bus is a standard for------** *[Combined Bank Maintenance Engineer 2018 compact it 228 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1026]*  
   A) MAN  
   B) LAN  
   C) WAN  
   D) Wireless LAN

   answer: A — MAN  
   explanation: DQDB (IEEE 802.6) is the standard for metropolitan area networks.

7. **Distributed Queue Dual Bus is a standard for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) MAN  
   B) WAN  
   C) Wireless LAN  
   D) PAN

   answer: A — MAN  
   explanation: Distributed Queue Dual Bus is the IEEE 802.6 metropolitan area network standard.

8. **A network that requires human intervention of route signals is called a-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)]*  
   A) T-switched network  
   B) Bus network  
   C) Ring network  
   D) Star network

   answer: A — T-switched network  
   explanation: In a T-switched network an operator has to connect the circuits manually to route the signal.

9. **A communication network which is used by large organizations over regional, national or global area is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) LAN  
   B) WAN  
   C) MAN  
   D) Intranet

   answer: B — WAN  
   explanation: A Wide Area Network connects an organisation's sites across regions, countries or the world.

10. **Whole network will break if node is defect in which network topology?** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)]*  
   A) Star  
   B) Bus  
   C) Mesh  
   D) Hybrid

   answer: B — Bus  
   explanation: All stations share one backbone cable in a bus topology, so a break or fault on that cable brings the whole network down.

11. **In which network topology will the whole network break down if the central node is defective?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1045]*  
   (a) Star  
   (b) Bus  
   (c) Mesh  
   (d) Hybrid

   answer: a — Star  
   explanation: In a **star topology** every computer is connected to one central node (hub or switch). If that central node fails, no computer can talk to another, so the **whole network goes down**. In a mesh topology there are many alternative paths, so one failed node does not break the network.

12. **Which one is false with respect to a VLAN?** *[49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 827]*  
   (a) Provides a logical separation on Layer 2  
   (b) Improves security  
   (c) VLAN tag can distinguish traffic  
   (d) Increases network management complexity

   answer: d — Increases network management complexity  
   explanation: A VLAN actually simplifies management - one physical switch serves several logical networks, so moves and changes are done in software. Saying it increases management cost is therefore the false statement.

### Off-topic / Misplaced Content (10)

1. **Fill in the blanks: (05)** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 316]]*  
   (a) You cannot count ________ him to get the job done.  
   (b) We must adapt ourselves ________ all circumstances.  
   (c) No sooner had I seen the bird ________ it flew away.  
   (d) He speaks ________ he were a scientist. (e) If I ________ you, I wouldn't risk it.

   answer: (a) on (b) to (c) than (d) as if (e) were  
   explanation: "count on", "adapt to", "no sooner ... than", "as if" with the unreal past, and the subjunctive "if I were you" are all fixed patterns.

2. **On a 2 km road, a total of 201 trees are planted on the side of the road at equal distances. How many such trees will be planted on a 50 km road such that the distance between two consecutive trees is the same as that of the consecutive trees on the 2 km road. [ একটি ২ কিমি রাস্তার পাশে সমান দূরত্বে মোট ২০১টি গাছ লাগানো হয়েছে। যদি ৫০ কিমি রাস্তার পাশে একই ধরণের গাছ লাগানো হয়, যেখানে দুটি গাছের মধ্যে দূরত্ব একই থাকে, কতটি গাছ লাগানো হবে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 495]]*  
   (a) 501  
   (b) 1000  
   (c) 5000  
   (d) 5001

   answer: d — 5001  
   explanation: 201 trees leave 200 gaps over 2000 m, so the spacing is 10 m; 50,000 m gives 5000 gaps and therefore 5001 trees.

3. **Which of the following ecosystem covers the largest area of the earth’s surface?[ পৃথিবীর সর্বাধিক এলাকা আচ্ছাদিত ইকোসিস্টেম কোনটি? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 498]]*  
   (a) Desert Ecosystem  
   (b) Grassland Ecosystem  
   (c) Mountain Ecosystem  
   (d) Marine Ecosystem

   answer: d — Marine Ecosystem  
   explanation: Oceans cover about 71% of the earth's surface, far more than any land ecosystem.

4. **What does Cross-validation mean in AI?[ AI-তে ক্রস-ভ্যালিডেশন (Cross-validation) বলতে কী বোঝায়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 503]]*  
   (a) The process of training a model on a neural network  
   (b) The process of training model on multiple datasets  
   (c) The process of splitting data into training and testing sets  
   (d) The technique for evaluating model performance using multiple subsets of data

   answer: d — The technique for evaluating model performance using multiple subsets of data  
   explanation: k-fold cross-validation trains and tests k times on different folds, which estimates performance more reliably than a single split.

5. **What is the name of American built spacecraft landed in the lunar's southern polar region on February 22, 2024? [ ২২শে ফেব্রুয়ারি ২০২৪ সালে চাঁদের দক্ষিণ মেরু অঞ্চলে অবতরণকারী আমেরিকান মহাকাশযানটির নাম কী? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 342]]*  
   (a) Apollo-17  
   (b) Odysseus  
   (c) Chandrayaan-3  
   (d) Luna-25

   answer: b — Odysseus  
   explanation: Intuitive Machines' Odysseus (IM-1) touched down near the Moon's south pole on 22 February 2024.

6. **The Manager said, “Well, what can I do for you?”** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 344]]*  
   (a) The Manager asked what he could do for him.  
   (b) The Manager wondered what he could do for him.  
   (c) The Manager wanted to know what he could do for him.  
   (d) The Manager said that he could do anything for him.

   answer: c — The Manager wanted to know what he could do for him  
   explanation: "Well" marks hesitation before an offer, so the reporting verb becomes "wanted to know", the question becomes a statement and "can" shifts to "could".

7. **Which of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) 64-bit processor is more capable than a 32-bit processor because it can handle more data at once  
   (b) A Computer works with Hexa-Decimal number system  
   (c) A 32-bit system can access 232 memory addresses  
   (d) None of the above statements is false

   answer: b — A Computer works with Hexa-Decimal number system  
   explanation: Computers operate in binary; hexadecimal is only a shorthand people use to write binary values compactly.

8. **Which one of the following statements is false?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) Data mining is considered as a process of extracting data from large data sets  
   (b) Data warehouse is the process of pooling all the relevant data together.  
   (c) Data warehouse is created with the data generated by data mining for future use.  
   (d) None of the above statements is false

   answer: c — Data warehouse is created with the data generated by data mining for future use  
   explanation: The order is the other way round: the warehouse is built first, and data mining then searches it for patterns.

9. **Which one of the following statements is true?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) Cache memory is a small amount of memory which is a part of the Random-Access memory  
   (b) Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   (c) Cache Memory is cheaper memory  
   (d) All of the above statements are true

   answer: b — Cache memory is used to temporarily hold instructions and data that the CPU is likely to reuse  
   explanation: Cache is fast, expensive SRAM sitting between the CPU and main memory — it is not part of RAM and it is not cheap.

10. **Answer the following questions (i–x)** *[compact it 522]*  
   i. Which organization was created as a result of the language movement?  
   ii. UNDP works in different countries and territories to eradicate poverty while protecting the planet. The headquarters of UNDP is located in which country?  
   iii. On 17 November 2015, UNESCO declared International Day for Universal Access to Information. Which day is observed as International Information Day?  
   iv. In which year did the first coal-fired Ultra Super Critical Thermal Power Plant start the commercial power supply to the national grid of Bangladesh?  
   v. What is the name of the first Bangladeshi film at the Oscars?  
   vi. Which campaign works toward building an international consensus and sustained global movement of leaders and citizens to eliminate nuclear weapons?  
   vii. American poet and activist Allen Ginsberg wrote a poem, inspired by the plight of the East Bengali refugees from the 1971 Bangladesh Liberation War. What is the name of the poem?  
   viii. How many priority sector(s) fall under the Blue Economy for Bangladesh?  
   ix. What is the hardest substance available on earth?  
   x. As per the declaration of the government, Bangladesh will turn into ‘Smart Bangladesh’ by which year?

   answer: i. Bangla Academy; ii. USA (New York); iii. 28 September; iv. 2020; v. Matir Moina (The Clay Bird); vi. ICAN; vii. September on Jessore Road; viii. 6; ix. Diamond; x. 2041  
   explanation: Payra was the first ultra-supercritical coal plant to supply the national grid, ICAN is the International Campaign to Abolish Nuclear Weapons, and Allen Ginsberg wrote his 1971 refugee poem about the Jessore Road exodus. 

## Network Devices & Configuration (56)

1. **Which device regenerates network signals to extend a transmission distance?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Router  
   B) Firewall  
   C) Repeater  
   D) Gateway

   answer: C — Repeater  
   explanation: A repeater regenerates or retimes a signal so it can travel farther.

2. **Which device primarily forwards packets between different IP networks?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 768]*  
   (a) Hub  
   (b) Router  
   (c) SNMP  
   (d) DHCP

   answer: b — Router  
   explanation: A Router is a networking device that forwards packets between different IP networks. It uses IP addresses and routing tables to determine the appropriate path for packet delivery. Hub: Broadcasts incoming data to all connected ports. SNMP: A network management protocol, not a networking device. DHCP: A protocol that automatically assigns IP addresses to devices.

3. **Which technology distributes incoming requests across multiple servers?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) ARP  
   (b) Load balancing  
   (c) Subnetting  
   (d) Encapsulation

   answer: b — Load balancing  
   explanation: Load balancing distributes incoming requests across multiple servers to improve performance, reliability, and availability. Suppose a website runs on three servers. Instead of sending all requests to one server, the load balancer distributes them among available servers.

4. **When using the command tcpdump -i eth0 -n "tcp port 80 and host 192.168.1.100" on a Linux server, what packet stream is captured?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 785]*  
   (a) All UDP and TCP traffic originating from host 192.168.1.100  
   (b) Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  
   (c) ICMP and TCP port 80 broadcast frames targeting interface eth0.  
   (d) All traffic from 192.168.1.100 except port 80 HTTP requests.

   answer: b — Only HTTP (TCP port 80) traffic involving host 192.168.1.100 on interface eth0, with IP resolution disabled  
   explanation: ▪ -i eth0: Captures packets on the eth0 network interface. ▪ -n: Disables address and port name resolution, displaying numeric values. ▪ tcp port 80: Matches TCP packets with source or destination port 80. ▪ host 192.168.1.100: Matches packets to or from the specified host. Therefore, the command captures TCP port 80 traffic involving 192.168.1.100 on interface eth0, without resolving IP addresses to hostnames.

5. **Which command-line tool provides active socket connections, listening ports, and routing tables on Linux/Windows hosts?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) dig  
   (b) ipconfig  
   (c) netstat  
   (d) arp

   answer: c — netstat  
   explanation: | Command | Primary Function | Layer (OSI) | Primary OS | |---|---|---|---| | dig | Queries Domain Name System (DNS) servers for records | Application | Linux / macOS | | ipconfig | Displays and manages local TCP/IP configurations | Network | Windows | | netstat | Displays active connections, listening ports, and routing tables | Transport / Network | Windows / Linux / macOS | | arp | Displays and modifies the local IP-to-MAC address mappings | Data Link | Windows / Linux / macOS |

6. **Which device supplies power and data through a single Ethernet cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) UPS  
   (b) PoE switch  
   (c) Modem only  
   (d) Patch panel

   answer: b — PoE switch  
   explanation: A Power over Ethernet (PoE) switch sends both electrical power and network data simultaneously through a single Ethernet cable to powered devices like IP cameras, VoIP phones, and wireless access points.

7. **Which switching technology breaks loops in Ethernet networks at Layer 2?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) Border Gateway Protocol (BGP)  
   (b) Spanning Tree Protocol (STP)  
   (c) Open Shortest Path Find (OSPF)  
   (d) Virtual Local Area Network (VLAN)

   answer: b — Spanning Tree Protocol (STP)  
   explanation: \*\*STP\*\* prevents Layer 2 loops in Ethernet networks by blocking redundant paths while keeping backup paths available. This helps prevent broadcast storms and duplicate frames.

8. **An engineer needs to configure an access list (ACL) to block standard web traffic (HTTP) targeting a specific web server host at 172.16.1.50. Which statement represents a valid extended ACL rule syntax?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) access-list 10 deny host 172.16.1.50 eq 80  
   (b) access-list 101 deny tep any host 172.16.1.50 eq 80  
   (c) access-list 101 block http host 172.16.1.50  
   (d) access-list 10 deny tcp host 172.16.1.50 any port 80

   answer: b — access-list 101 deny tep any host 172.16.1.50 eq 80  
   explanation: The valid extended ACL rule is: \*\*access-list 101 deny tcp any host 172.16.1.50 eq 80\*\* 101 — Extended ACL number. deny — Blocks matching traffic tcp — Specifies TCP traffic any — Matches traffic from any source. host 172.16.1.50 — Specifies the destination web server. eq 80 — Matches destination port 80 (HTTP).

9. **Which network device connects multiple computers within a Local Area Network (LAN)?** *[nipu bhai mcq clouditorg exam], [Officer (IT) 2026 nipu bhai mcq 441], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) Modem  
   (b) Switch  
   (c) Scanner  
   (d) Printer

   answer: b — Switch
   explanation: A switch connects multiple devices in a LAN.

10. **Which command is used to find the MAC (Physical) address of a computer in Windows?** *[nipu bhai mcq clouditorg exam], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) ping  
   (b) tracert  
   (c) ipconfig /all  
   (d) nslookup

   answer: c — ipconfig /all
   explanation: ipconfig /all shows the physical (MAC) address along with other network details.

11. **Which command is used to test connectivity between devices?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) ipconfig  
   (b) ping  
   (c) tracert  
   (d) nslookup

   answer: b — ping
   explanation: ping sends ICMP echo requests to test connectivity.

12. **Which is a Layer 2 Device?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 822]*  
   (a) Router  
   (b) Switch  
   (c) Gateway  
   (d) Repeater

   answer: b — Switch
   explanation: A switch works at the Data Link layer (Layer 2).

13. **Which command is used to display the IP configuration on a Windows host?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 863]*  
   (a) ipconfig  
   (b) route print  
   (c) netstat  
   (d) tracert

   answer: a — ipconfig  
   explanation: ipconfig shows Windows IP config. | | | |---|---| | ipconfig | Shows Windows IP configuration | | route print | Displays the routing table of the computer. | | netstat | Show network connection | | tracert | Shows the path packets take to reach a destination. |

14. **Which command is used to view active connections and ports?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 865]*  
   (a) netstat  
   (b) ping  
   (c) nslookup  
   (d) ipconfig

   answer: a — netstat  
   explanation: netstat : Shows active network connections, listening ports, and statistics. ping: Tests connectivity to a host. nslookup: Queries DNS information for a domain. ipconfig: Shows IP configuration of the system.

15. **An administrator is troubleshooting network connectivity and would like to view the path that packets are taking from workstation A to server: 1. Which of the following command line tools is MOST appropriate to use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)], [Officer (IT) 2026 Preliminary Exam nipu bhai mcq 868]*  
   a. nslookup  
   b. route  
   c. traceroute  
   d. ping

   answer: c — traceroute  
   explanation: traceroute sends packets with increasing TTL so each router along the path reports itself.

16. **Which of the following network devices extends the transmission distance by amplifying signals between segments of the same type?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) Bridge  
   (b) Gateway  
   (c) Repeater  
   (d) Router

   answer: c — Repeater  
   explanation: A **repeater** receives a weak signal, regenerates (amplifies) it and retransmits it, extending the transmission distance between segments of the same type. It works at the physical layer.

   A bridge filters frames by MAC address, a router forwards packets between different networks, and a gateway converts between different protocols.

17. **Which of the following network devices extends the communication range by regenerating signals?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 882]*  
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

18. **Which command loads a new version of the Cisco IOS into a router** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)]*  
   a) copy flash ftp  
   b) copy ftp flash  
   c) copy flash tftp  
   d) copy tftp flash

   answer: d — copy tftp flash  
   explanation: The syntax is copy <source> <destination>, so a new IOS image is pulled from the TFTP server into the router's flash.

19. **Which device converts digital to analog signal?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) Router  
   (b) Switch  
   (c) Modem  
   (d) Hub

   answer: c — Modem  
   explanation: A modem modulates digital data onto an analog carrier and demodulates it back at the far end.

20. **নিচের কোনটি নেটওয়ার্ক ডিভাইস নয়? **Ans: Wi-Fi**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*

   answer: Wi-Fi  
   explanation: Wi-Fi is a wireless networking technology or standard, not a physical network device like a router, switch or hub.

21. **NIC Stands for–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) Network Interface Card  
   b) Network Interface Circuit  
   c) Network Internal Card  
   d) Network Input Card

   answer: a — Network Interface Card  
   explanation: The NIC is the adapter that connects a computer to the network and holds its MAC address.

22. **Which of the following is a device that is used to connect a number of LANs?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Bridge  
   b) Switch  
   c) Router  
   d) Repeater

   answer: c — Router  
   explanation: A router joins separate networks and forwards packets between them using IP addresses.

23. **A proxy server is used as the computer–** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 128 (ET: N/A)]*  
   a) With external access  
   b) Acting as a backup  
   c) Performing file handling  
   d) Accessing user permissions

   answer: a — With external access  
   explanation: A proxy sits between the internal network and the internet, making outside requests on behalf of internal clients and caching the replies.

24. **A single switch port is considered as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) A separate unicast domain  
   (b) A separate broadcast domain  
   (c) A separate multicast domain  
   (d) A separate collision domain

   answer: d — A separate collision domain  
   explanation: Each switch port is its own collision domain, but all ports in a VLAN still share one broadcast domain.

25. **An Ethernet LAN using the OSPF protocol with five attached routers can be called a _______ network.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) Point-to-point  
   (b) Stub  
   (c) Transient  
   (d) Virtual

   answer: c — Transient  
   explanation: In OSPF a network with several routers attached is a transient link, since traffic can pass through it; a stub has only one router.

26. **Which of the following statements is FALSE regarding a bridge?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. Bridge is a layer 3 device  
   b. Bridge reduces collision domain  
   c. Bridge is used to connect two or more LAN segments  
   d. Bridge reduces broadcast domain

   answer: a — Bridge is a layer 3 device  
   explanation: A bridge works at layer 2 using MAC addresses; it also does not reduce the broadcast domain, so statement (d) is wrong as well.

27. **Which of the following devices takes data sent from one network device and forward it to the destination node based on MAC address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. Hub  
   b. Modem  
   c. Switch  
   d. Gateway

   answer: c — Switch  
   explanation: A switch reads the destination MAC address and forwards the frame only to the port where that device sits.

28. **Which layer 1 devices can be used to enlarge the area covered by a single LAN segment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)]*  
   a. Switch only  
   b. RF45 connector only  
   c. Switch and Hub  
   d. Hub and Repeater

   answer: d — Hub and Repeater  
   explanation: Hubs and repeaters work at layer 1, regenerating the signal to extend the reach of one LAN segment.

29. **Using Loopbacks (plug) which task can be done from the given list?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 176 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 974], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   a) measuring voltage  
   b) Test serial and parallel port  
   c) Check series connectivity  
   d) Check resistivity

   answer: b — Test serial and parallel port  
   explanation: A loopback plug feeds a port's output back to its own input to check that the port sends and receives correctly.

**Which one is the output of the above program?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 176 (ET: N/A)]*  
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
   explanation: The embedded C program prints the characters at offset 1 and 2 of the struct. The value 'c'+3 is 99+3 = 102, which is the ASCII code for 'f'.

30. **Which information is wrong for Switch?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 165 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 956], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 982], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 988]*  
   a) Stores MAC address table  
   b) Operates of Data Link Layer  
   c) Forward the packet to intendent computer  
   d) Has no memory

   answer: d — Has no memory  
   explanation: A switch does have memory — it stores the MAC address table and buffers frames — so this statement is wrong.

31. **Which of the following statements about connecting device between LANs is accurate?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 184 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   a) Gateway converts the protocols of the first to third layers of the OSI basic reference model  
   b) Bridge relays frames based on IP address  
   c) Repeater extends transmission distance by amplifying the signal between segments of the same type  
   d) Router relays frames based on MAC address

   answer: c — Repeater extends transmission distance by amplifying the signal between segments of the same type  
   explanation: A repeater is a layer-1 amplifier; bridges relay on MAC not IP, routers relay on IP not MAC, and a gateway converts all layers.

32. **The BNC connector is a miniature quick connect/disconnect connector that is used for ________ cable.** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   a) Ribbon Electric  
   b) Shielded/Twisted Pair  
   c) Coaxial  
   d) Fibre Optics

   answer: c — Coaxial  
   explanation: BNC is the bayonet twist-lock connector used on thin coaxial Ethernet and video cable.

33. **A system connects a server, two clients and a printer via LAN as shown in the figure below. This system provides access to the data stored in the server from the printer based on the commands issued by a client. If the availability of the server, each of the client and the printer is a, b and c, respectively, what is the availability of the system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*  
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
   explanation: The server and printer must both work (a × c) and at least one of the two clients must work, whose probability is 1-(1-b)².

34. **What device separates a single network into two segments but lets the two segments appear as one to higher protocols?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) Switch  
   B) Bridge  
   C) Gateway  
   D) Router

   answer: B — Bridge  
   explanation: A bridge splits a LAN into two collision domains but keeps it as one logical network to the layers above.

35. **সাধারণত Star topology LAN এর central controller কে কি বলা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 198 (ET: N/A)]*  
   A) Node  
   B) Hub  
   C) Router  
   D) Modem

   answer: B — Hub  
   explanation: In a star topology every node connects to a central hub (or switch) that relays the traffic.

36. **Bridge is a ________ device.** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Layer-2  
   (b) Layer-3  
   (c) Layer-1  
   (d) Layer-2 and Layer-3

   answer: a — Layer-2  
   explanation: A bridge forwards frames using MAC addresses, which is the data link layer.

37. **Device which converts digital signals into sound and sound from telephone handset into digital signals is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) digital coupler  
   B) analogue coupler  
   C) acoustic coupler  
   D) terminal coupler

   answer: C — acoustic coupler  
   explanation: An acoustic coupler turns digital signals into sound for a telephone handset and converts the returning sound back to digital.

38. **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   A) analogue modem  
   B) digital modem  
   C) analogue interface  
   D) interface

   answer: D — interface  
   explanation: An interface is the hardware or software boundary that lets two devices exchange information.

39. **কোন device টি Broadcast traffic আটকাতে পারে?** *[BPSC Assistant Network Engineer 2019 compact it 195 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 448]*  
   A) Hub  
   B) Router  
   C) Switch  
   D) RJ45

   answer: B — Router  
   explanation: Routers do not forward broadcasts, so each router interface bounds a broadcast domain.

40. **How many pairs of stations can simultaneously communicate on Ethernet LAN?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 206 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 250 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1015]*  
   A) 1  
   B) 2  
   C) 3  
   D) Multiple

   answer: A — 1  
   explanation: Classic Ethernet is a shared medium with CSMA/CD, so only one pair may transmit at a time; two at once is a collision.

41. **A device that allows one of several analog or digital input signals which are to be selected and transmits input that is selected into a single medium is called-** *[Probashi Kallyan Bank Programmer: 2019 compact it 213 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) signal changer  
   B) multiplexer  
   C) de-multiplexer  
   D) digital transmitter

   answer: B — multiplexer  
   explanation: A multiplexer selects one of several inputs and passes it onto a single shared output line.

42. **Server machine is connected to—** *[Bangladesh Bank Assistant Programmer 2016 compact it 245 (ET: N/A)], [nipu bhai mcq clouditorg exam], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   A) Network  
   B) Client  
   C) supercomputer  
   D) Host

   answer: B — Client  
   explanation: In the client-server model the server exists to answer requests from its clients over the network. 

43. **In data communication which device converts digital data to analog signal?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) Router  
   (b) Modem  
   (c) Switch  
   (d) HUB

   answer: b — Modem  
   explanation: A **modem** (modulator-demodulator) **modulates** digital data into an analog signal for sending over telephone/cable lines and **demodulates** the analog signal back to digital at the other end. Routers, switches and hubs forward digital data and do not do this conversion.

44. **Which of the following devices can be used to break-up a broadcast domain?** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*  
   a. Unmanaged switch  
   b. Router  
   c. DHCP Server  
   d. Bridge

   answer: b — Router  
   explanation: A router does not pass broadcasts, so it separates one broadcast domain from another.

45. **A media converter is also known as a-** *[Pubali Bank Limited Officer (IT) 2012 compact it 262 (ET: N/A)]*  
   a. transceiver  
   b. hub  
   c. modem  
   d. repeater

   answer: a — transceiver  
   explanation: A media converter transmits and receives on both media types (for example copper to fibre), which makes it a transceiver.

46. **Which of the following commands can be used to find the MAC address of a connecting router?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. arp  
   b. tracer oute  
   c. ping  
   d. ping sweep

   answer: a — arp  
   explanation: arp -a lists the IP-to-MAC mappings the host has learned, including the router's.

47. **Which of the following commands would MOST likely be used to list the status of all established TCP connections on port 80?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. netstat-p tcp  
   b. netstat-aupn  
   c. netstat-1  
   d. netstat-p top

   answer: a — netstat-p tcp  
   explanation: netstat -p tcp restricts the output to TCP connections, which can then be filtered for port 80.

48. **A new LAN switch is installed with on fiber ports. Which of the following would a technician need on the new switch to allow compatibility to the existing fiber network?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Router  
   b. Repeater  
   c. Media converter  
   d. Hub

   answer: c — Media converter  
   explanation: A media converter bridges the new switch's port type to the existing fibre, letting the two connect.

49. **The task of replacing hubs with switches reduces retransmissions by increasing which of the following?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. Frequency domains  
   b. Broadcast domains  
   c. Domain kiting  
   d. Collision domains

   answer: d — Collision domains  
   explanation: Every switch port is its own collision domain, so more domains means fewer collisions and fewer retransmissions.

50. **Which of the following network components would be used to create VLANs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Routers  
   b. Gateways  
   c. Switches  
   d. Bridges

   answer: c — Switches  
   explanation: VLANs are created on managed switches, which tag ports into separate logical broadcast domains.

51. **Which of the following cables is used to connect multiple layer 2 switches?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Loopback  
   b. Crossover  
   c. Serial  
   d. Rollover

   answer: b — Crossover  
   explanation: Connecting two like devices such as two switches needs a crossover cable, unless the ports support auto-MDIX.

52. **Which of the following devices will segment a network and help cut down on network congestion?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. Switch  
   b. Repeater  
   c. Gateway  
   d. Hub

   answer: a — Switch  
   explanation: A switch gives each port its own collision domain and sends frames only where they are needed, cutting congestion.

53. **Which of the following devices uses the IEEE 1394 standard?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. FireWire  
   b. USB 2.0  
   c. ISCSI  
   d. Parallel

   answer: a — FireWire  
   explanation: IEEE 1394 is the standard known commercially as FireWire.

54. **Which of the following devices is used to extend the signal strength on network segment?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. Repeater  
   b. NIC  
   c. Transceiver  
   d. Modem

   answer: a — Repeater  
   explanation: A repeater regenerates a weakened signal so the segment can run further.

55. **Which of the following will list the destination MAC addresses?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. arp  
   b. ping  
   c. dig  
   d. nbtstat

   answer: a — arp  
   explanation: The ARP cache lists the destination MAC addresses learned for the IP addresses the host has contacted.

56. **Which device operates at the network layer and is used to connect different networks?** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 830]*  
   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router
   explanation: A router connects different networks at the Network layer.

## Subnetting & IP Addressing (53)

1. **How many usable host addresses are available in a conventional IPv4 /27 subnet?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 14  
   B) 30  
   C) 32  
   D) 62

   answer: B — 30  
   explanation: A /27 has 32 total addresses; subtract network and broadcast addresses: 32 − 2 = 30.

2. **Which IPv4 address belongs to a private IP address range?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 8.8.8.8  
   B) 172.20.10.5  
   C) 203.0.113.10  
   D) 1.1.1.1

   answer: B — 172.20.10.5  
   explanation: The private IPv4 ranges are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16.

3. **How many usable host addresses are there in a /26 IPv4 subnet?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) 30  
   (b) 64  
   (c) 126  
   (d) 62

   answer: d — 62  
   explanation: IPv4 subnet = /26 Number of host bits, 32 − 26 = 6 Usable hosts = $2^{\text{host bits}} - 2 = 2^6 - 2 = 62$

4. **The network address of host 172.16.45.200/20 is —** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 772]*  
   (a) 172.16.40.0  
   (b) 172.16.32.0  
   (c) 172.16.45.0  
   (d) 172.16.0.0

   answer: b — 172.16.32.0  
   explanation: IP address = 172.16.45.200 CIDR = /20 subnet mask: /20=255.255.240.0 block size: 256−240=16 The third octet ranges are: 0–15, 16–31, 32–47, 48–63 Since 45 falls between 32 and 47, so the network address is: 172.16.32.0

5. **What is the main purpose of Network Address Translation (NAT) in modern networking?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Encrypting data packets in transit  
   (b) Conserving public IPv4 addresses by mapping private IPs to public IPs  
   (c) Automatically assigning IP addresses to end devices  
   (d) Translating domain names into IP addresses

   answer: b — Conserving public IPv4 addresses by mapping private IPs to public IPs  
   explanation: Network Address Translation (NAT) translates private IP addresses into public IP addresses, allowing multiple devices on a private network to share a public IPv4 address.

6. **What is the default subnet mask for a Class B IPv4 network?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.240

   answer: b — 255.255.0.0  
   explanation: The default subnet masks and CIDR notations for IPv4 network classes are: Class A: 255.0.0.0 (/8) Class B: 255.255.0.0 (/16) Class C: 255.255.255.0 (/24)

7. **What is the maximum number of unable host addresses in in IPv4 subnet with a mask of /27?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 792]*  
   (a) 14  
   (b) 30  
   (c) 32  
   (d) 62

   answer: b — 30  
   explanation: A /27 mask leaves 5 host bits, so the subnet holds 2⁵ = 32 addresses. One is the network address and one is the broadcast address, so 32 − 2 = 30 addresses are usable by hosts.

8. **You need to subnet the 10.1.0.0/16 network into small subnets that can support at least 5 host interfaces per point-to-point link or small segment with minimal wasted IP addresses. Which subnet mask offers the maximum efficiency?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) /28  
   (b) /29  
   (c) /30  
   (d) /31

   answer: b — /29  
   explanation: Prefix length = 32 – 3 = 29 Therefore, the subnet mask is 255.255.255.248 (/29).

9. **A network administrator splits the network 172.16.0.0/24 into subnets of /28 how many total subnets are created, and how many usable host?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) Total subnets: 16, Usable hosts per subnet: 14  
   (b) Total subnets: 32, Usable hosts per subnet: 30  
   (c) Total subnets: 8, Usable hosts per subnet: 6  
   (d) Total subnets: 64, Usable hosts per subnet: 62

   answer: a — Total subnets: 16, Usable hosts per subnet: 14  
   explanation: Number of subnets = $2^{\text{new prefix}-\text{original prefix}} = 2^{28-24} = 2^4 = 16$ Host bits: 32 – 28 = 4 Total addresses per subnet: $2^4 = 16$

10. **What is the primary function of Network Address Translation (NAT)?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810], [Officer (IT) 2026 nipu bhai mcq 465]*  
   (a) Encrypt network traffic  
   (b) Convert private IP addresses into public IP addresses  
   (c) Assign MAC addresses  
   (d) Block viruses

   answer: b — Convert private IP addresses into public IP addresses
   explanation: NAT translates private IP addresses to public IP addresses so many devices can share one public address.

11. **Which technique allows subnets of different sizes within the same network?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810]*  
   (a) NAT  
   (b) VLSM  
   (c) VLAN  
   (d) STP

   answer: b — VLSM  
   explanation: \*\*Variable Length Subnet Mask (VLSM)\*\* allows subnets of different sizes within the same network.

12. **Which is a Class A IP Address?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 465], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) 10.25.16.5  
   (b) 172.16.10.1  
   (c) 192.168.1.10  
   (d) 224.0.0.5

   answer: a — 10.25.16.5
   explanation: Class A addresses start with 1-126, so 10.x.x.x is Class A.

13. **Which is a Private IP Address?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 466], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) 8.8.8.8  
   (b) 172.16.5.10  
   (c) 200.1.1.1  
   (d) 150.10.10.5

   answer: b — 172.16.5.10
   explanation: Private ranges are 10.0.0.0/8, 172.16.0.0-172.31.255.255 and 192.168.0.0/16.

14. **What is the broadcast address of 192.168.10.1/26?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 466], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) 192.168.10.0  
   (b) 192.168.10.62  
   (c) 192.168.10.63  
   (d) 192.168.10.255

   answer: c — 192.168.10.63
   explanation: Subnet mask 255.255.255.192, block size 256 - 192 = 64. Subnet range: 192.168.10.0 - 192.168.10.63, so the broadcast address is 192.168.10.63.

15. **IPv4 address size is:** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 861]*  
   (a) 16-bit  
   (b) 32-bit  
   (c) 64-bit  
   (d) 128-bit

   answer: b — 32-bit  
   explanation: IPv4 = 32-bit address. IPv6 = 128 bits address

16. **Which statement best describes a public IP address?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 869]*  
   (a) Used only within a local network  
   (b) Not routable on the Internet  
   (c) Assigned only by local routers  
   (d) Unique and globally routable on the Internet

   answer: d — Unique and globally routable on the Internet  
   explanation: Public IP = globally routable. A public IP address is an address used to identify a device/network on the Internet. It is like our home address. The public IP is globally routable, meaning Internet routers can use it to route traffic across the Internet.

17. **An IP address is given 192.168.3.0, need to 254 useable host. What is the CIDR value and subnet mask?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   a) 255.255.255.0  
   b) 255.255.255.128  
   c) 255.255.255.192  
   d) 255.255.254.0

   answer: a — 255.255.255.0  
   explanation: 254 usable hosts needs 8 host bits (2⁸-2 = 254), which is /24, or 255.255.255.0.

18. **What is IP class and number of sub-networks if the subnet mask is 255.224.0.0?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) Class A, 3  
   (B) Class A, 8  
   (C) Class B, 3  
   (D) Class B, 32

   answer: A — Class A, 3  
   explanation: The first octet 255 means a Class A default mask of /8, and 224 = 11100000 borrows 3 more bits for subnetting.

19. **Which of the following cannot be used as a public IP address?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)], [Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*  
   a. 17.0.0.1  
   b. 168.172.19.34  
   c. 172.15.29.63  
   d. 192.168.13.18

   answer: d — 192.168.13.18  
   explanation: 192.168.0.0–192.168.255.255 is reserved for private use, so it is never routed on the public internet.

20. **How many address is there 200.10.10.10/20** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 25 (ET: BIBM)]*  
   (a) 4096  
   (b) 1024  
   (c) 2048  
   (d) 1022

   answer: a — 4096  
   explanation: /20 leaves 12 host bits, so the block holds 2¹² = 4096 addresses (4094 of them usable).

21. **Which is suitable subnet mask for 200 host?** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 26 (ET: BIBM)]*  
   (a) 255.255.0.200  
   (b) 255.255.255.0  
   (c) 255.0.0.0  
   (d) 255.255.200.0

   answer: b — 255.255.255.0  
   explanation: 200 hosts need at least 8 host bits, which /24 provides with 254 usable addresses.

22. **Which one is Private IP address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) 192.168.10.10  
   (b) 11.15.10.10  
   (c) 1.1.1.1  
   (d) 172.16.5.3

   answer: a — 192.168.10.10  
   explanation: 192.168.0.0/16 is a reserved private range; note 172.16.5.3 in option (d) is private too, so the option set is loose.

23. **What is the maximum number of IP addresses that can be assigned to be the host on a local subnet that uses the 255.255.255.224 subnet mask?** *[NPCBL Executive Trainee (Software) 2023 compact it 38 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) 16  
   b) 32  
   b) 31  
   d) 30

   answer: d — 30  
   explanation: /27 leaves 5 host bits, giving 32 addresses, minus the network and broadcast addresses = 30 usable.

24. **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (ক) 12.0.0.1  
   (খ) 168.172.19.39  
   (গ) 172.15.14.36  
   (ঘ) 192.168.24.43

   answer: ঘ — 192.168.24.43  
   explanation: Only 192.168.x.x falls in a private range here — 172.15.x.x is outside the 172.16–172.31 private block.

25. **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 483], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) /20  
   (খ) /24  
   (গ) /23  
   (ঘ) /21

   answer: খ — /24  
   explanation: Ten subnets need 4 borrowed bits (2⁴ = 16 ≥ 10), so /20 + 4 = /24.

26. **Which of the following is a private IP address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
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

27. **What is the network address for the IP address 178.112.13.10/8?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 126 (ET: N/A)]*  
   a) 178.0.0.0  
   b) 178.112.0.0  
   c) 255.0.0.0  
   d) 255.255.0.0

   answer: a — 178.0.0.0  
   explanation: /8 keeps only the first octet as network, so the rest is zeroed to give 178.0.0.0.

28. **Which one is the loopback address?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) 255.255.255.0  
   b) 127.0.0.1  
   c) 255.0.0.0  
   d) 127.127.127.0

   answer: b — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address a host uses to reach its own TCP/IP stack.

29. **On a class B network, how many hosts are available at each site with subnet mask of 248?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 924]*  
   (a) 16,382  
   (b) 8,190  
   (c) 4,094  
   (d) 2,046

   answer: d — 2,046  
   explanation: A mask ending in 248 makes it /21, leaving 11 host bits, so 2¹¹ - 2 = 2046 hosts per subnet.

30. **Which of the following is not a valid IP address?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. 3FFE::1:200:F8FF:FE75:50DF  
   b. 10.25.26.24  
   c. ABCD::100::F8FF:FE75:50DF  
   d. 13.15.17.19

   answer: c — ABCD::100::F8FF:FE75:50DF  
   explanation: The :: shorthand for a run of zeros may appear only once in an IPv6 address; this one uses it twice.

31. **Network 10.20.30.0 was assigned to the ITGod company to connect its ISP. The administrator of ITGod would like to configure one router with commands to access the internet. Which commands could be configured on the Gateway Router to allow internet access to the center network?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
   A. Gateway(config)# ip route 0.0.0.0 0.0.0.0 10.20.30.2  
   B. Gateway(config)# router rip  
   C. Gateway(config)# network 10.20.30.0  
   D. Gateway(config)# ip default-network 10.20.30.0  
   a. A only  
   b. C only  
   c. A, B and D  
   d. A and D

   answer: d — A and D  
   explanation: A static default route (ip route 0.0.0.0 0.0.0.0) and ip default-network both give the router a path of last resort to the ISP.

32. **Classless Inter Domain Routing (CIDR) receives a packet with address 131.23.151.76. The routers routing table has the following entries** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 82 (ET: N/A)]*  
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
   explanation: CIDR uses the longest matching prefix: 131.23.151.76 matches both /12 and 131.22.0.0/15, and the /15 is longer, so interface 1.

33. **Suppose you need to assign IPv4 address to two computers of your company so that the both computers belong to the subnet. 255.255.255.240. Which of the following is a valid assignment?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 81 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 185 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 997]*  
   a. 172.16.5.14 and 172.16.5.17  
   b. 172.16.5.17 and 172.16.5.29  
   c. 172.16.5.29 and 172.16.5.33  
   d. 172.16.5.33 and 172.16.5.4

   answer: b — 172.16.5.17 and 172.16.5.29  
   explanation: /28 gives a block size of 16, so 16–31 is one subnet and both .17 and .29 fall inside it.

34. **How many IP addresses can be assigned using IPv4 techniques?** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 167 (ET: N/A)]*  
   a) 2^{32}  
   b) 2^{64}  
   c) 4^{32}  
   d) 4^{64}

   answer: a — 2^32  
   explanation: IPv4 addresses are 32 bits, giving about 4.3 billion possible addresses.

35. **Class C IP address is for ________ bit network.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: A — 24  
   explanation: Class C uses the first three octets — 24 bits — for the network and the last 8 for hosts.

36. **উল্লেখিত কোনটি Private IP address?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) 192.169.10.10  
   B) 11.5.10.10  
   C) 1.1.1.1  
   D) 172.16.5.3

   answer: D — 172.16.5.3  
   explanation: 172.16.0.0–172.31.255.255 is private; note 192.169.10.10 is public because the private block is 192.168, not 192.169.

37. **A Class C IP address uses ___ bits for the network part.** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) 8  
   (b) 16  
   (c) 24  
   (d) 30

   answer: c — 24  
   explanation: In classful addressing, a **Class C** address uses the first **24 bits** (3 octets) for the network and the last 8 bits for hosts (default mask 255.255.255.0). Class A uses 8 and Class B uses 16 network bits.

38. **Suppose, a Class C network address is 192.168.10.0 and subnet mask is 255.255.255.192. How many valid hosts per subnet can be obtainable?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 153 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 968]*  
   a) 62  
   b) 30  
   c) 14  
   d) 6

   answer: a — 62  
   explanation: 255.255.255.192 is /26, leaving 6 host bits, so 2⁶ - 2 = 62 usable hosts.

39. **How many IP addresses can be assigned using the IPv4 technique?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 979], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 985], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 952]*  
   (a) $2^{32}$  
   (b) $2^{64}$  
   (c) $4^{32}$  
   (d) $4^{64}$

   answer: a — $2^{32}$  
   explanation: An IPv4 address is 32 bits long. Each bit has 2 values, so the total number of possible IPv4 addresses is $2^{32}$ (about 4.3 billion).

40. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask used should be:** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)]*  
   A) 255.255.255.0  
   B) 255.255.255.192  
   C) 255.255.255.240  
   D) 255.255.255.78

   answer: C — 255.255.255.240  
   explanation: 4 borrowed bits give 16 subnets and the remaining 4 host bits give 14 usable hosts each, which matches the requirement.

41. **Which class of IP address provides a maximum of only 254 host address per network ID?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Class A  
   (b) Class B  
   (c) Class C  
   (d) Class D

   answer: c — Class C  
   explanation: Class C leaves 8 host bits, so 2⁸ - 2 = 254 hosts per network.

42. **192.168.1.100 এই IP address টি কোন class এর অন্তর্ভুক্ত?** *[BPSC Assistant Network Engineer 2019 compact it 194 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 466]*  
   A) Class A  
   B) Class B  
   C) Class C  
   D) Class D

   answer: C — Class C  
   explanation: A first octet from 192 to 223 is Class C, and 192 falls in that range.

43. **Which of the following TCP/IP addresses constitute the loopback address?** *[Sonali & Janata Bank Officer (IT/ICT)- 2019 compact it 208 (ET: AUST)], [nipu bhai mcq clouditorg exam], [ICB Assistant Programmer 2017 nipu bhai mcq 486], [Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 486], [Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 1016], [ICB Assistant Programmer 2017 nipu bhai mcq 1032]*  
   A) 1.1.1.1  
   B) 255.255.255.255  
   C) 127.0.0.0  
   D) 127.0.0.1

   answer: D — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address used to test the local TCP/IP stack.

44. **To divide a class C network into a maximum of 14 subnets – each capable of having up to 14 hosts, the subnet mask use should be-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 246 (ET: N/A)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1023], [Sonali Bank Limited Assistant Engineer (IT) 2016 nipu bhai mcq 1042], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485], [Sonali Bank Ltd. Assistant Engineer 2016 nipu bhai mcq 486]*  
   A) 255.255.255.0  
   B) 255.255.255.192  
   C) 255.255.255.78  
   D) 255.255.255.240

   answer: D — 255.255.255.240  
   explanation: Four subnet bits and four host bits produce 16 subnets of 14 hosts each.

45. **To divide a class C network into a maximum of 14 subnets- each capable of having up to 14 hosts. The subnet mask used should be ____** *[Combined Bank Maintenance Engineer 2018 compact it 225 (ET: N/A)]*  
   A) 255.255.255.240  
   B) 255.255.255.192  
   C) 255.255.255.78  
   D) 255.255.255.0

   answer: A — 255.255.255.240  
   explanation: /28 gives 16 subnets and 14 usable hosts in each, satisfying both limits.

46. **What is the maximum number of IP addresses that can be assigned to hosts on a local subnet that uses the 255.255.255.224 subnet mask?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)], [nipu bhai mcq clouditorg exam]*  
   a. 14  
   b. 15  
   c. 16  
   d. 30

   answer: d — 30  
   explanation: The /27 mask leaves 5 host bits, so 32 addresses of which 30 can be assigned to hosts.

47. **You need to subnet a network that has 5 subnets, each with at least 16 hosts. Which classful subnet mask you use?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. 255.255.255.192  
   b. 255.255.255.248  
   c. 255.255.255.224  
   d. 255.255.255.240

   answer: c — 255.255.255.224  
   explanation: /27 gives 8 subnets (≥5) and 30 usable hosts each (≥16), so it meets both requirements.

48. **The network address of 172.16.0.0/19 provides how many subnets and hosts?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. 7 subnets, 30 hosts each  
   b. 8 subnets, 8190 hosts each  
   c. 8 subnets, 2046 hosts each  
   d. 7 subnets, 2046 hosts each

   answer: b — 8 subnets, 8190 hosts each  
   explanation: /19 borrows 3 bits from the Class B /16 giving 8 subnets, and the 13 remaining host bits give 2¹³ - 2 = 8190 hosts.

49. **What is the subnetwork number of a host with an IP address of 172.16.66.0/21?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. 172.16.36.0  
   b. 172.16.48.0  
   c. 172.16.64.0  
   d. 172.16.0.0

   answer: c — 172.16.64.0  
   explanation: /21 makes the third-octet block size 8, and 66 falls in the block starting at 64.

50. **Which of the following classes is the address 208.177.23.1?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Class A  
   b. Class B  
   c. Class C  
   d. Class D

   answer: c — Class C  
   explanation: A first octet between 192 and 223 is Class C, and 208 is in that range.

51. **Two networks in different offices have been using DHCP set up for 192.168.00/24. After consolidating the offices networks, they have run out of IP Addresses. Which of the following is the MOST cost effect solution?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Request another class C IP scope from the ISP  
   b. Switch to static IP addressing  
   c. Change the subnet mask to 255.255.254.0  
   d. Add a router to connect both networks

   answer: c — Change the subnet mask to 255.255.254.0  
   explanation: Widening the mask to /23 doubles the address pool to 510 usable hosts without buying anything or adding hardware.

52. **Which of the following subnet masks identifies 192.168.7.1 and 192.168.8.1 as being on the same subnet?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. 255.255.240.0  
   b. 255.255.255.128  
   c. 255.255.255.0  
   d. 255.255.255.240

   answer: a — 255.255.240.0  
   explanation: /20 makes the third-octet block size 16, so both 192.168.7.1 and 192.168.8.1 sit in the 192.168.0.0 block.

53. **Address block 192.168.16.0/20 contains ______ IP addresses.** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 832]*  
   (a) 1024  
   (b) 4096  
   (c) 2048  
   (d) 65536

   answer: b — 4096
   explanation: 2^(32-20) = 2^12 = 4096 addresses.

## OSI & TCP-IP Model (31)

1. **Which OSI layer is responsible for logical addressing and routing?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data Link layer  
   B) Network layer  
   C) Transport layer  
   D) Session layer

   answer: B — Network layer  
   explanation: The Network layer (Layer 3\) handles logical addressing and packet routing; IP operates at this layer.

2. **Which OSI layer is responsible for routing packets between networks?** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 767]*  
   (a) Physical layer  
   (b) Data Link layer  
   (c) Network layer  
   (d) Presentation layer

   answer: c — Network layer  
   explanation: Network Layer of the OSI model is responsible for routing packets between different networks. Its main functions include: ▪ Routing: Determines the best path for data transmission between networks. ▪ Logical addressing: Uses IP addresses to identify source and destination devices. ▪ Packet forwarding: Forwards packets toward their destination.

3. **What is the fundamental difference between TCP and UDP headers in terms of header size and fields?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) TCP header is bytes, UDP header is 20 bytes.  
   (b) TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  
   (c) TCP header lacks port numbers, UDP header includes sequence numbers.  
   (d) Both TCP and UDP headers are fixed at 12 bytes with mandatory options.

   answer: b — TCP header minimum size is 20 bytes; UDP header fixed size is 8 bytes.  
   explanation: TCP: Uses sequence numbers, acknowledgment numbers, flags, and other fields to provide reliable, ordered data delivery. Its header is at least 20 bytes and can grow to 60 bytes with options. UDP: Has only four 2-byte fields: source port, destination port, length, and checksum. Therefore, its header is always 8 bytes.

4. **What is the main purpose of ICMP-** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 788]*  
   (a) File transfer  
   (b) Hostname resolution  
   (c) Network error reporting and diagnostic messaging  
   (d) Dynamic IP address allocation

   answer: c — Network error reporting and diagnostic messaging  
   explanation: ICMP (Internet Control Message Protocol) used for network diagnostics and error reporting (such as ping) at the Network Layer.

5. **An administrator executes a packet capture using Wireshark and notices TCP flags set to SYN followed by SYN-ACK, but the client repeatedly sends RST instead of ACK. What condition does this pattern most strongly indicate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) Normal 3-way TCP handshake completion  
   (b) Port scanning or host discovery activity  
   (c) DNS cache poisoning attack  
   (d) Maximum Transmission Unit (MTU) path discovery

   answer: b — Port scanning or host discovery activity  
   explanation: In a TCP handshake, the client normally responds to the server’s SYN-ACK with an ACK. If the client instead sends an RST (Reset), it indicates that the connection is being rejected or aborted. This behavior can occur during port scanning or host discovery, where probes elicit responses but connections are not completed. However, an RST alone does not prove scanning; other client or application conditions can cause it too.

6. **Which layer of the TCP/IP model corresponds to the combined Data Link and Physical layers of the OSI model?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Internet Layer  
   (b) Network Access Layer  
   (c) Transport Layer  
   (d) Application Layer

   answer: b — Network Access Layer  
   explanation: The TCP/IP model's Network Access (link) layer does the work of both the OSI Data Link and Physical layers — framing, MAC addressing and the actual transmission of bits.

7. **Which transport layer protocol operates in a connection-oriented, connection-based, reliable, real-time streaming environment, typically associated with live communications?** *[nipu bhai mcq clouditorg exam], [Officer (IT) 2026 nipu bhai mcq 470], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Transmission Control Protocol (TCP)  
   (b) User Datagram Protocol (UDP)  
   (c) Internet Control Message Protocol (ICMP)  
   (d) Address Resolution Protocol (ARP)

   answer: a — Transmission Control Protocol (TCP)
   explanation: TCP is the connection-oriented, reliable transport protocol; it delivers ordered data streams.

8. **Routing is performed at which layer of the OSI model?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [Senior Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Network Layer  
   (d) Transport Layer

   answer: c — Network Layer
   explanation: Routing uses IP addresses at the Network layer (Layer 3).

9. **Which layer is responsible for routing in OSI model?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 862]*  
   (a) Network  
   (b) Transport  
   (c) Data Link  
   (d) Session

   answer: a — Network  
   explanation: \*\*Network :\*\* The Network Layer ( layer 3 ) of the OSI model responsible for logical addressing, routing, and end-to-end packet delivery across interconnected networks. Transport: Ensures reliable data delivery between end systems. \*\*Data Link:\*\* Handles node-to-node data transfer and error detection. \*\*Session:\*\* Manages sessions/communication between applications.

10. **TCP দিয়ে কোনটি বোঝানো হয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*  
   (ক) প্রোগ্রাম  
   (খ) প্রোটোকল  
   (গ) প্রোগ্রামিং  
   (ঘ) ফ্লোচার্ট

   answer: খ — প্রোটোকল  
   explanation: TCP (Transmission Control Protocol) is a communication protocol, not a program or a language.

11. **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)], [BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 445], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (ক) IP, ICMP  
   (খ) ARP, IP  
   (গ) TCP, IP  
   (ঘ) UDP, TCP

   answer: ঘ — UDP, TCP  
   explanation: TCP and UDP are the transport layer protocols; IP, ICMP and ARP work at the network layer and below.

12. **Major function of a transport layer in the OSI model is to perform** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) Peer to peer message encryption  
   (b) Node to node message delivery  
   (c) Transparent transfer of data between end users  
   (d) None of the above

   answer: c — Transparent transfer of data between end users  
   explanation: The transport layer gives end-to-end delivery between processes, hiding segmentation, error recovery and flow control from the application.

13. **In the diagram shown below. L1 is an Ethernet LAN and L2 is a Token-Ring LAN. An IP packet originates from sender S and traverses to R, as shown. The link within each ISP, and across two ISPs, are all point to point optical links. The initial value of TTL is 32. The maximum possible value of TTL field when R receives the datagram is-** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*  
   a. 25  
   b. 24  
   c. 26  
   d. 28

   answer: c — 26  
   explanation: TTL drops by one at each router on the path; with the maximum possible routing the datagram passes 6 routers, leaving 32 - 6 = 26.

14. **Assume that Source S and Destination D are connected through an intermediate router R. How many times a packet has to visit the network layer and data link layer during a transmission from S to D?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. Network layer -4 times, Data link layer -4 times  
   b. Network layer -4 times, Data link layer -6 times  
   c. Network layer -2 times, Data link layer -4 times  
   d. Network layer -3 times, Data link layer -4 times

   answer: d — Network layer -3 times, Data link layer -4 times  
   explanation: The packet reaches the network layer at S, R and D (3), but crosses a data link on each of the two hops, so the data link layer is used twice per hop at the ends and once each way at R — 4 in total.

15. **Open System Interconnection (OSI) model has ________ layer.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   A) 6  
   B) 5  
   C) 9  
   D) 7

   answer: D — 7  
   explanation: OSI has seven layers: physical, data link, network, transport, session, presentation and application.

16. **Which layer of OSI determines the interface of the system with the user?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) Network  
   B) Application  
   C) Data-link  
   D) Session

   answer: B — Application  
   explanation: The application layer is the topmost layer and is where user programs interact with the network.

17. **________ Provides a connection oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer: 2019 compact it 211 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1010]*  
   A) TCP  
   B) IP  
   C) UDP  
   D) None of these

   answer: A — TCP  
   explanation: TCP sets up a connection with a handshake and guarantees ordered, error-checked delivery; UDP does neither.

18. **Congestion Control কোন layer-এ করা হয়?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 485], [BPSC Assistant Network Engineer 2019 nipu bhai mcq 468]*  
   A) Physical  
   B) Data link  
   C) Network  
   D) Transport

   answer: D — Transport  
   explanation: Congestion control is handled at the transport layer, where TCP watches for loss and shrinks its sending window. The network layer only forwards packets.

19. **Which is not work of Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 compact it 244 (ET: N/A)], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 483], [Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 1046]*  
   A) Error control  
   B) Adding MAC address  
   C) Cabling  
   D) None

   answer: C — Cabling  
   explanation: Cabling is physical layer work; the data link layer does framing, MAC addressing and error control.

20. **In TCP/IP model, which one is not a valid layer?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 258 (ET: N/A)]*  
   A) Application Layer  
   B) Internet Layer  
   C) Transport Layer  
   D) Protocol Layer

   answer: D — Protocol Layer  
   explanation: TCP/IP has Application, Transport, Internet and Network Access layers — there is no "Protocol Layer".

21. **In TCP/IP model which one is not a valid layer?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1050]*  
   (a) Application Layer  
   (b) Internet Layer  
   (c) Transport Layer  
   (d) Physical Layer

   answer: b — Internet Layer  
   explanation: The book counts Internet Layer as the odd one out here, reading the stack as Physical, Data Link, Network, Transport and Application. Note that in the usual four-layer TCP/IP model the layers are Network Access, Internet, Transport and Application - there it is Physical Layer that is not a TCP/IP layer name.

22. **The end-to-end delivery of the entire message is the responsibility of the ________ layer.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Presentation

   answer: b — Transport  
   explanation: The transport layer takes responsibility for delivering the complete message from the source process to the destination process.

23. **Which one is a layer 3 (Network Layer) protocol?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486], [Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) UDP  
   (b) DNS  
   (c) TCP  
   (d) IP

   answer: d — IP  
   explanation: IP is the layer 3 (network layer) protocol - it carries the source and destination addresses used for routing. TCP and UDP are layer 4, and DNS is an application protocol.

24. **Which of the following BEST explains the functions of OSI layer 4?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. Connecting hosts on the same segment  
   b. Specifying signal timing and amplitude  
   c. Reliable delivery of packets  
   d. Routing packets across segments

   answer: c — Reliable delivery of packets  
   explanation: Layer 4 is transport, which handles segmentation, flow control, error recovery and reliable end-to-end delivery.

25. **Which of the following transport protocols should be used to avoid retransmitting lost packets?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. UDP  
   b. TCP  
   c. ARP  
   d. IGMP

   answer: a — UDP  
   explanation: UDP does not acknowledge or retransmit, so lost packets are simply dropped — which suits voice and video.

26. **In Which layer basic packet filtering firewall works of OSI model?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Layer 1  
   b. Layer 3  
   c. Layer 7  
   d. Layer 4

   answer: b — Layer 3  
   explanation: A basic packet filter inspects the IP header — source and destination addresses — which is the network layer.

27. **Which of the following OSI layers handles the routing of data across segments?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Network  
   b. Transport  
   c. Session  
   d. Data Link

   answer: a — Network  
   explanation: The network layer chooses paths and forwards packets between different network segments.

28. **The ______ layer of the TCP/IP model is responsible for port binding.** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 836]*  
   (a) Application  
   (b) Internet  
   (c) Transport  
   (d) Network

   answer: c — Transport
   explanation: Port numbers are handled by the Transport layer.

29. **The ______ OSI layer establishes, manages and terminates logical connections between applications.** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 837]*  
   (a) Transport  
   (b) Network  
   (c) Session  
   (d) Data link

   answer: c — Session
   explanation: The Session layer controls dialogues (sessions) between applications.

30. **UDP is a ______ protocol.** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 843]*  
   (a) Connection-less  
   (b) Connection-oriented  
   (c) Application layer  
   (d) Network access layer

   answer: a — Connection-less
   explanation: UDP is a connection-less transport protocol.

31. **OSI model Data Link Layer’s primary function:** *[49th Special BCS nipu bhai mcq 688], [49th Special BCS (Computer Science) nipu bhai mcq 840]*  
   (a) Packet routing  
   (b) Error detection & correction  
   (c) End-to-end communication  
   (d) Data encryption

   answer: b — Error detection & correction  
   explanation: Data Link Layer ensures reliable data transfer between adjacent nodes. Routing → Network Layer End-to-end communication → Transport Layer Encryption → Presentation Layer

## Wireless & Mobile Communication (27)

1. **____ is the modulation technique used in the GSM system.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) MSK  
   (b) FSK  
   (c) ASK  
   (d) GMSK

   answer: d — GMSK  
   explanation: GMSK is a type of continuous-phase frequency shift keying (CPFSK) that passes the signal through a Gaussian filter before modulation.

2. **____ is the mostly used multiple access technique in WLAN. 41.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) OFDMA  
   (b) TDMA  
   (c) CDMA  
   (d) TDMA + CDMA

   answer: a — OFDMA  
   explanation: Modern WLAN (Wi-Fi 6 / IEEE 802.11ax) uses OFDMA, which splits the channel into resource units so several stations can be served in the same transmission. TDMA and CDMA belong to cellular systems.

3. **Identify wrong one w.r.t. IEEE standards.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) 802.5  
   (b) 802.11  
   (c) 802.16  
   (d) 802.15.4

   answer: a — 802.5  
   explanation: 802.11 (WLAN), 802.16 (WiMAX) and 802.15.4 (low-rate wireless PAN) are all current IEEE standards. 802.5, the Token Ring standard, has been withdrawn and its working group disbanded, so it is the odd one out.

4. **Frequency range of the VHF band is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 3-30 MHz  
   (b) 30-300 MHz  
   (c) 300 MHz – 3 GHz  
   (d) 3 GHz – 30 GHz

   answer: b — 30-300 MHz  
   explanation: The VHF (Very High Frequency) band runs from 30 MHz to 300 MHz. 3–30 MHz is HF and 300 MHz–3 GHz is UHF.

5. **Bluetooth is a type of radio wave information transmission system that is good for about-** *[Combined Bank Officer (IT) 04.10.2024 compact it 17 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 908]*  
   (a) 30 feet  
   (b) 30 yards  
   (c) 30 miles  
   (d) 300 miles

   answer: a — 30 feet  
   explanation: Class 2 Bluetooth, used in phones and headsets, reaches about 10 metres, roughly 30 feet.

6. **LTE এর পূর্ণ নাম কি?** *[BTRC Assistant Director (Technical) 2022 compact it 64 (ET: MIST)]*  
   উত্তর: Long Term Evolution

   answer: Long Term Evolution  
   explanation: LTE is the 4G mobile broadband standard that followed 3G/UMTS.

7. **নিচের networking technology গুলোর মধ্যে কোনটি সাধারণত সবচেয়ে কম দূরত্বে (বা সবচেয়ে কাছাকাছি) তথ্য প্রেরণের জন্য ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*  
   a) Wimax  
   b) GSM  
   c) WiFi  
   d) Bluetooth

   answer: d — Bluetooth  
   explanation: Bluetooth is a personal area network technology covering about 10 metres, far less than Wi-Fi, GSM or WiMAX.

8. **VSAT বলতে বুঝায়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) Virtual Small Aperture Satellite  
   (খ) Very Small Aperture Terminal  
   (গ) Very Small Application Terminal  
   (ঘ) Vertical Satellite  
   **Ans: খ**

   answer: খ — Very Small Aperture Terminal  
   explanation: A VSAT is a small dish earth station used for two-way satellite data links.

9. **An Access point operates in which layer of OSI model?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 938]*  
   (a) Data link Layer  
   (b) Presentation layer  
   (c) Physical layer  
   (d) Transport layer

   answer: a — Data link Layer  
   explanation: An access point bridges wireless and wired frames using MAC addresses, so it works at layer 2 (with a layer 1 radio).

10. **Which one of the following is false with respect to 4G and 5G cellular network?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 923]*  
   (a) 5G supports faster bandwidth compared to 4G.  
   (b) Latency in 4G networks is much higher than 5G network.  
   (c) 4G uses a narrow slice of the available spectrum from 600 MHz to 2.5 GHz  
   (d) There will be data session handoff feature in 5G network which is not available in 4G network

   answer: d — There will be data session handoff feature in 5G network which is not available in 4G network  
   explanation: Handoff between cells already exists in 4G, so claiming it is new in 5G is false; the other three statements are correct.

11. **What is the maximum data rate in IEEE 802.11n?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 934]*  
   (a) 300 Mbps  
   (b) 600 Mbps  
   (c) 1 Gbps  
   (d) 832 Mbps

   answer: b — 600 Mbps  
   explanation: 802.11n reaches 600 Mbps using four MIMO streams on 40 MHz channels.

12. **বিশ্ব টেলিকমিউনিকেশন দিবস কবে পালিত হয়?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. 7 May  
   B. 14 May  
   C. 17 May  
   D. 21 May

   answer: C — 17 May  
   explanation: World Telecommunication and Information Society Day is observed on 17 May, marking the founding of the ITU in 1865.

13. **GPRS এর পূর্ণরূপ কি?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) General Packet Ratio Server  
   b) General Purpose Reduction Service  
   c) General Packet Radio Service  
   d) General Purpose Radio Server

   answer: c — General Packet Radio Service  
   explanation: GPRS added packet-switched data to GSM networks, often called 2.5G.

14. **কোনটা ওয়্যারলেস নেটওয়ার্ক হটস্পট?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) Wi-Fi Hotspot  
   b) Ethernet Hotspot  
   c) Fiber Hotspot  
   d) None

   answer: a — Wi-Fi Hotspot  
   explanation: A hotspot is a public place where a Wi-Fi access point gives wireless internet.

15. **Bluetooth কোন ধরনের device?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) WAN  
   b) PAN  
   c) LAN  
   d) MAN

   answer: b — PAN  
   explanation: Bluetooth covers only a few metres around a person, which is a Personal Area Network.

16. **Wi-fi কোন ধরনের নেটওয়ার্ক?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) Wifi LAN  
   b) Wireless PAN  
   c) Wifi MAN  
   d) Wifi WAN

   answer: a — Wifi LAN  
   explanation: Wi-Fi covers a home, office or campus, so it forms a wireless LAN.

17. **Wi-Fi for?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Wireless MAN  
   b) Wireless PAN  
   c) Wireless LAN  
   d) all of these

   answer: c — Wireless LAN  
   explanation: Wi-Fi is the IEEE 802.11 wireless local area network technology.

18. **Group sms is ________** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Unicast  
   b) Multicast  
   c) Telecast  
   d) Broadcast

   answer: b — Multicast  
   explanation: A group SMS goes to one defined group of recipients, not to everyone, which is multicast.

19. **Which of the following modulation is used in data communication?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Pulse Modulation  
   b) Amplitude Modulation  
   c) Phase Modulation  
   d) Frequency Modulation

   answer: c — Phase Modulation  
   explanation: Modems carry digital data mainly with phase shift keying and QAM; amplitude and frequency shift keying are also used, so the option set is loose. 

20. **When an ongoing call or data session can communicate with two base stations at the same time, the phenomenon is known as-** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 149 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   a) Soft Roaming  
   b) Hard Roaming  
   c) Soft Handoff  
   d) Hard Handoff

   answer: c — Soft Handoff  
   explanation: In a soft handoff the phone keeps links to both the old and new base station during the switch, so the call is never dropped.

21. **What is the current popular technology for Maintaining smooth Wi-Fi performance and throughput for gaming, video streaming, and smart home devices?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 977], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1007]*  
   a) Wi-Fi Star Network Systems  
   b) Wi-Fi Bus Network Systems  
   c) Wi-Fi Mesh Network Systems  
   d) Wi-Fi Ring Network Systems

   answer: c — Wi-Fi Mesh Network Systems  
   explanation: Mesh systems use several nodes that cooperate to cover the whole home evenly, keeping throughput steady as devices move.

22. **LTE means -** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Long Term Evaluation  
   (b) Long Time Evaluation  
   (c) Long Term Evolution  
   (d) Long Terminal Evolution

   answer: c — Long Term Evolution  
   explanation: LTE is the 4G standard developed by 3GPP.

23. **What is hotspot?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) Special Security System  
   B) Cable connected internet system  
   C) Wireless internet system  
   D) A program

   answer: C — Wireless internet system  
   explanation: A hotspot is a location offering internet access over a Wi-Fi access point.

24. **A frequency range 1\text{ GHz to }30\text{ GHz} is referred to as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Medium wave  
   b. Micro wave  
   c. Long wave  
   d. None

   answer: b — Micro wave  
   explanation: The microwave band runs roughly from 1 GHz to 30 GHz (and beyond to 300 GHz).

25. **Which of the following wireless networks is configured without an access point?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Ad-hoc  
   b. Multiport repeating  
   c. Local  
   d. Extended

   answer: a — Ad-hoc  
   explanation: In ad-hoc mode the wireless clients talk to each other directly, with no access point in the middle.

26. **A small office home office (SOHO) wireless user reports their new laptop is 802.11h and 802.11g capable but with not wirelessly connect faster than 11mbps. Which of the following is the cause of the problem?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. The laptop wireless card is running on a different frequency  
   b. The wireless router needs a firmware update  
   c. The wireless router is 802.11b only  
   d. The Wireless router is defective

   answer: c — The wireless router is 802.11b only  
   explanation: 11 Mbps is the maximum of 802.11b, so the router is the bottleneck even though the laptop supports faster standards.

27. **What medium is used to communicate by mobile phones?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Optical device  
   b. Laser device  
   c. LED source  
   d. Radio waves

   answer: d — Radio waves  
   explanation: Mobile phones exchange data with the base station over radio frequency electromagnetic waves.

## Physical Layer & Transmission Media (25)

1. **Which small-form-factor fiber connector is commonly used in SFP/SFP+ transceivers?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ST  
   B) SC  
   C) LC  
   D) BNC

   answer: C — LC  
   explanation: LC (Lucent Connector) is a small-form-factor fiber connector commonly used with SFP/SFP+ optics.

2. **Which connector is commonly used for a wired Ethernet network connection?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) VGA  
   B) HDMI  
   C) RJ-45  
   D) PS/2

   answer: C — RJ-45  
   explanation: An 8P8C connector commonly called RJ-45 is used for Ethernet twisted-pair cabling.

3. **In an optical fiber communication link, if the input power to a 20 km, optical fiber is 10 mW and the fiber attenuation coefficient is 0.5 dB/km, what is the output optical power at the end of the link?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) 0.1mW  
   (b) 1.0 mW  
   (c) 2.5 mW  
   (d) 5.0 mW

   answer: b — 1.0 mW  
   explanation: Given, Input optical power, $P_{in}$ = 10 mW Fiber length, L = 20 km Attenuation coefficient, α = 0.5 dB/m Total attenuation = α × L = 0.5 × 20 = 10 dB = 0.5 × 20 = 10 dB The attenuation formula is $10\log_{10}(P_{in} / P_{out})$ = Total attenuation → $10\log_{10}(10 / P_{out}) = 10$ → $(10 / P_{out}) = 10^{10/10}$ → $P_{out} = 10 / 10 = 1$ mW

4. **Which technique reduces external electromagnetic interference in a cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) Compression  
   (b) Shielding  
   (c) Routing  
   (d) Multiplexing

   answer: b — Shielding  
   explanation: Shielding is a technique that uses a conductive barrier (like a braided mesh or foil wrapper) around the internal wires of a cable. This barrier absorbs or reflects external electromagnetic interference (EMI) and radio frequency interference (RFI), protecting the electrical signals inside from being distorted.

5. **What is the minimum segment length for a 1000BASE-T Ethernet connection using standard Category 6 (Cat6) twisted-pair copper cable?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 784]*  
   (a) 50 meters  
   (b) 100 meters  
   (c) 185 meters  
   (d) 500 meters

   answer: b — 100 meters  
   explanation: In 10/100/1000BASE-T applications, the maximum cable distance of a Cat 6 cable is 100 meters or 328 feet.

6. **Why are Ethernet pairs twisted?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 790]*  
   (a) Reduce cable weight  
   (b) Reduce interference and crosstalk  
   (c) Increase voltage  
   (d) Store signals

   answer: b — Reduce interference and crosstalk  
   explanation: Twisting Ethernet cable pairs helps reduce electromagnetic interference (EMI) and crosstalk between adjacent wire pairs, improving signal quality and reliable data transmission.

7. **Which cable is commonly used for analog CCTV cameras?** *[nipu bhai mcq clouditorg exam], [Officer (IT) 2026 nipu bhai mcq 480], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810]*  
   (a) Coaxial Cable  
   (b) Fiber Optic Cable  
   (c) HDMI Cable  
   (d) SATA Cable

   answer: a — Coaxial Cable
   explanation: Analog CCTV cameras commonly use coaxial cable.

8. **What is Single Center Cable?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 821]*  
   (a) Single-mode Fiber Optic Cable  
   (b) Coaxial Cable  
   (c) Twisted Pair Cable  
   (d) Multi-mode Fiber Cable

   answer: a — Single-mode Fiber Optic Cable  
   explanation: \*\*Single-mode Fiber Optic Cable\*\* has a very narrow center core that allows only a single ray or mode of light to pass through.

9. **অপটিক্যাল ফাইবারে আলোর কোন ঘটনাটি ঘটে?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. প্রতিসরণ  
   খ. বিচ্ছুরণ  
   গ. অপবর্তন  
   ঘ. অভ্যন্তরীণ প্রতিসরণ

   answer: ঘ — অভ্যন্তরীণ প্রতিসরণ (পূর্ণ অভ্যন্তরীণ প্রতিফলন)  
   explanation: Light stays inside the fibre core because it strikes the cladding beyond the critical angle and is totally internally reflected.

10. **An optical fiber has a signal solid dielectric cylinder knowns as the core which is surrounded by a solid dielectric ______ is called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** cladding

   answer: cladding  
   explanation: The cladding is the lower-refractive-index layer around the core that keeps the light trapped inside by total internal reflection.

11. **An optical fiber has a single solid dielectric cylinder known as the core, which is surrounded by a solid dielectric layer. What is that layer called?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Cladding.** The cladding surrounds the core and has a slightly lower refractive index than the core. This makes light reflect back into the core by total internal reflection, so the signal travels along the fiber.

12. **অপটিক্যাল ফাইবার আলোর কোন নীতিতে কাজ করে?** *[BPSC Instructor 31.10.2022 compact it 68 (ET: N/A)]*  
   (ক) প্রতিফলন  
   (খ) প্রতিসরন  
   (গ) অপবর্তন  
   (ঘ) পূর্ণ অভ্যন্তরীণ প্রতিফলন  
   **উত্তর: ঘ**

   answer: ঘ — পূর্ণ অভ্যন্তরীণ প্রতিফলন  
   explanation: Optical fibre works on total internal reflection at the core-cladding boundary.

13. **Submarine ক্যাবল কয়টি?** *[BDCCL; Assistant Manager (Cloud) 14/10/2022 compact it 73 (ET: N/A)]*  
   ক) ২  
   খ) ৩  
   গ) 8  
   ঘ) ৬  
   **Ans: ক**

   answer: ক — ২  
   explanation: At the time of the exam Bangladesh was connected by two submarine cables, SEA-ME-WE 4 and SEA-ME-WE 5.

14. **Which of the following communication medium requires ‘line-of-sight’?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Micro wave  
   (খ) Fiber optic cable  
   (গ) Twisted-pair cable  
   (ঘ) Co-axial cable

   answer: ক — Micro wave  
   explanation: Terrestrial microwave travels in a straight beam, so the transmitting and receiving antennas must see each other.

15. **Which is the disadvantage of Optical Fiber?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) Resistance to corrosive materials  
   b) Greater immunity to tapping  
   c) Unidirectional light propagation  
   d) None of these

   answer: c — Unidirectional light propagation  
   explanation: Light travels one way in a fibre, so two-way communication needs two fibres or two wavelengths — that is a drawback, while corrosion resistance and tap immunity are advantages.

16. **Which one of the following have higher bandwidth?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   a) Shielded Twisted Pair  
   b) Unshielded Twisted Pair  
   c) Coaxial Cables  
   d) Fiber Optic Cables

   answer: d — Fiber Optic Cables  
   explanation: Optical fibre carries light and offers far more bandwidth than any copper medium.

17. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Probashi Kallyan Bank Assistant Programmer 2018 compact it 234 (ET: N/A)]*  
   A) Crossover  
   B) Straight through  
   C) Rolled  
   D) Shield twisted pair

   answer: C — Rolled  
   explanation: A rollover (console) cable connects a PC's COM/serial port to the console port of a router or switch.

18. **Which type of cable is used to connect the COM port of a host to the console port of a router or switch?** *[ICB Assistant Programmer 2017 nipu bhai mcq 1034]*  
   (a) Crossover  
   (b) Straight-through  
   (c) Rolled  
   (d) none of these

   answer: c — Rolled  
   explanation: A **rolled (rollover)** cable connects a PC's COM (serial) port to the console port of a Cisco router or switch for configuration. Its pins are reversed end to end (1↔8, 2↔7 ...). In practice an RJ45-to-DB9 female adapter is used on the PC side. Straight-through cables connect unlike devices (PC to switch) and crossover cables connect like devices (switch to switch).

19. **Which type of cable is used to connect the COM port of a host to the COM port of a router or switch?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) Crossover  
   B) Straight-through  
   C) Rolled  
   D) Shielded twisted pair

   answer: C — Rolled  
   explanation: The rollover cable reverses all the pins and is the standard console cable for router and switch management.

20. **Fiber optical cable is used for-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) LAN in an office  
   B) telephone lines  
   C) data connectivity among the branches of offices  
   D) None of the above

   answer: C — data connectivity among the branches of offices  
   explanation: Fibre's high bandwidth and long reach without repeaters make it the choice for linking sites over distance.

21. **Which of the following wiring standards would most likely be used to connect a single network node to a switch?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. Loopback  
   b. Straight  
   c. Rollover  
   d. Crossover

   answer: b — Straight  
   explanation: Connecting unlike devices — a PC to a switch — uses a straight-through cable; crossover is for like devices.

22. **Which of the following WAN technologies requires fiber optics?** *[Pubali Bank Limited Officer (IT) 2012 compact it 263 (ET: N/A)]*  
   a. POTS  
   b. SONET  
   c. ADSL  
   d. PSTN

   answer: b — SONET  
   explanation: SONET is an optical carrier standard and runs only over fibre; POTS, ADSL and PSTN use copper.

23. **Which of the following WAN technology types does not use an Ethernet cable as a medium for communication and is used for long distances?** *[Pubali Bank Limited Officer (IT) 2012 compact it 265 (ET: N/A)]*  
   a. DSL  
   b. WiMAX  
   c. E3/T3  
   d. ATM

   answer: b — WiMAX  
   explanation: WiMAX is a wireless broadband technology for long distances, so it uses radio rather than any cable.

24. **Which of the following is strictly used to convert analog to digital signals?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. NIC  
   b. Modem  
   c. Repeater  
   d. Hub

   answer: b — Modem  
   explanation: A modem is the only listed device that converts between analog and digital signals; NIC, repeater and hub do not.

25. **Which of the following is a guided transmission medium?** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 481], [49th Special BCS (Computer Science) nipu bhai mcq 825]*  
   (a) Radiowave  
   (b) Microwave  
   (c) Coaxial Cable  
   (d) Infrared

   answer: c — Coaxial Cable
   explanation: Guided media use a physical path such as coaxial cable; the others are wireless.

## Multiplexing & Data Rate (24)

1. **An analog speech signal has a maximum frequency component of 3.4 kHz. If the signal is sampled at 8 kHz and quantized using 8 bits per ample, what is the resulting PCM bit rate?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) 27.2 kbps  
   (b) 56.0 kbps  
   (c) 64.0 kbps  
   (d) 128.0 kbps

   answer: c — 64.0 kbps  
   explanation: Given- Maximum frequency = 3.4 kHz Sampling rate = 8 kHz = 8000 samples/s Quantization = 8 bits/sample So, PCM Bit Rate = Sampling Rate × Bits per Sample = 8000 × 8 = 64000 bits/s = 64 kbps

2. **If a channel has a bandwidth of 3 MHz and a Signal-to-Noise Ratio (SNR) of 31 (or approximately 15 dB), what is the theoretical maximum channel capacity according to Shannon's Capacity Theorem?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 793]*  
   (a) 3 Mbps  
   (b) 12 Mbps  
   (c) 15 Mbps  
   (d) 30 Mbps

   answer: c — 15 Mbps  
   explanation: Given, Bandwidth, B = 3MHz = $3 \times 10^6$ Hz Signal-to-Noise Ratio, SNR = 31 Substitute the values into the formula: $C = B \log_2(1 + SNR)$ $C = 3 \times 10^6 \log_2(1 + 31)$ $C = 3 \times 10^6 \log_2(32)$ Since, $\log_2(32) = 5$, $C = 3 \times 10^6 \times 5$ $C = 15 \times 10^6$ bps = 15 Mbps

3. **What is the definition of "Throughput" in networking?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 864]*  
   (a) The theoretical maximum speed of the medium  
   (b) The actual amount of data successfully transferred over a period  
   (c) The time it takes for a packet to travel to the destination  
   (d) The number of errors on the line

   answer: b — The actual amount of data successfully transferred over a period  
   explanation: Throughput = How much data is actually transferred successfully in a certain amount of time. For example, suppose you download a file and: 10 MB of data takes 2 seconds. Then the throughput is 10MB/2sec = 5MB/s

4. **Which one below is the most bandwidth efficient digital modulation?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) BPSK  
   (b) QPSK  
   (c) FSK  
   (d) 16 QAM

   answer: d — 16 QAM  
   explanation: 16-QAM carries 4 bits per symbol, making it more bandwidth-efficient than BPSK, QPSK, and FSK.

5. **The main disadvantage of TDM over FDM is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) Higher BW requirement  
   (b) Noise immunity  
   (c) Complex Synchronization  
   (d) Limited frequency usage

   answer: c — Complex Synchronization  
   explanation: TDM gives every channel the whole bandwidth for a short slot, so the transmitter and receiver must agree exactly on slot timing — synchronization is the hard part. FDM needs no such timing, since each channel keeps its own frequency band.

6. **Channel capacity (in kbps) of band limited Gaussian Channel (SNR = 15 bandwidth = 16 kHz) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 32  
   (b) 64  
   (c) 18  
   (d) 128

   answer: b — 64  
   explanation: Shannon's formula gives C = B log₂(1 + SNR) = 16 kHz × log₂(1 + 15) = 16 × log₂ 16 = 16 × 4 = 64 kbps.

7. **If the and modulating signal frequencies are 1 MHz and 10 kHz respectively, what is the required bandwidth for Amplitude modulated signal?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) 5 kHz  
   (b) 10 kHz  
   (c) 20 kHz  
   (d) 2 MHz

   answer: c — 20 kHz  
   explanation: An amplitude-modulated signal occupies twice the highest modulating frequency, so bandwidth = 2 × 10 kHz = 20 kHz. The 1 MHz carrier frequency only fixes where that band sits.

8. **If link transmits 4000 frames per second and each slot has 8 bits, the transmission rate of circuit of this TDM is _____** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)], [nipu bhai mcq 752]*  
   a) 64 Kbps  
   b) 32 Mbps  
   c) 32 Kbps  
   d) 64 MbpS

   answer: c — 32 Kbps  
   explanation: 4000 frames per second × 8 bits per slot = 32,000 bps = 32 Kbps.

9. **Assume we need to download text documents at the rate of 100 pages per second. A page is an average of 24 lines with 80 characters in each line and one character requires 8 bits. What is the required bit rate of the channel?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)]*  
   a) 25600 bps  
   b) 25800 bps  
   c) 4000 bps  
   d) 10000 bps

   answer: 1.536 Mbps — none of the four options matches  
   explanation: 100 pages × 24 lines × 80 characters × 8 bits = 1,536,000 bps; the printed options (25600, 25800, 4000, 10000 bps) belong to a different question. 

10. **What is the propagation time for a 2.5-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4 \times 10^8\text{ m/s}.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 100 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 923]*  
   (a) 50ms  
   (b) 0.020ms  
   (c) 100ms  
   (d) 0.040ms

   answer: a — 50ms  
   explanation: Propagation time is distance ÷ speed = 12,000,000 m ÷ 2.4×10⁸ m/s = 0.05 s = 50 ms; the bandwidth does not affect it.

11. **What is the maximum data rate of a channel with a bandwidth of 200 KHz if we use four levels of digital signaling?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) 400 Kbps  
   (b) 800 Kbps  
   (c) 1000 Kbps  
   (d) 1200 Kbps

   answer: b — 800 Kbps  
   explanation: Nyquist gives C = 2 × B × log₂L = 2 × 200,000 × log₂4 = 2 × 200,000 × 2 = 800 kbps.

12. **Suppose we want to download text documents at the rate of 100 pages per second. Assume that a page consists of an average of 24 lines with 80 characters in each line. What is the required bit rate of the channel?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. 182 kbps  
   b. 512 kbps  
   c. 1.248 Mbps  
   d. 1.536 Mbps

   answer: d — 1.536 Mbps  
   explanation: 100 × 24 × 80 × 8 = 1,536,000 bits per second.

13. **Consider a 50 Mbps satellite channel with a 500 milliseconds round top propagation delay. If the sender wants to transmit 1000 bit frames, how much time will it take for the receiver to receive the frame?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 79 (ET: N/A)]*  
   a. 250 milliseconds  
   b. 20 milliseconds  
   c. 520 milliseconds  
   d. 270 milliseconds

   answer: a — 250 milliseconds  
   explanation: One-way propagation is half the 500 ms round trip = 250 ms, and sending 1000 bits at 50 Mbps takes only 0.02 ms, so the total is about 250 ms.

14. **A number of signal can be carried simultaneously if each signal is modulated that a different carried frequency called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
   a) TDM  
   b) FDM  
   c) Frequency modulation  
   d) Pulse modulation

   answer: b — FDM  
   explanation: Frequency Division Multiplexing gives each signal its own carrier frequency so they share the link at the same time.

15. **The human voice normally contains frequencies from 0 to 4000Hz. If bits per sample?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) 8000 samples/second  
   b) 8000kbps  
   c) 64kbps  
   d) 64 samples/second

   answer: c — 64kbps  
   explanation: Voice up to 4000 Hz is sampled 8000 times per second and each sample is coded in 8 bits, giving 8000 × 8 = 64 kbps.

16. **Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 5 kHz between the channels to prevent interference?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) 500 kHz  
   b) 520 kHz  
   c) 540 kHz  
   d) 525 kHz

   answer: b — 520 kHz  
   explanation: Five 100 kHz channels need 500 kHz, plus four 5 kHz guard bands between them = 500 + 20 = 520 kHz.

17. **Assume we need to download text documents at the rate of 100 pages per sec. Each page contains an average of 24 lines with 80 characters in each line. If we assume that one character requires 8 bit, what is the required bit rate of the channel?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) 1.92 Mbps  
   b) 1.636Mbps  
   c) 1.82 Mbps  
   d) 1.56Mbps

   answer: d — 1.56Mbps  
   explanation: 100 × 24 × 80 × 8 = 1,536,000 bps = 1.536 Mbps, which the option prints rounded as 1.56 Mbps.

18. **Consider an extremely noisy channel in which the value of the signal-to-noise ratio is almost zero. For this channel, is the bandwidth is B then what is the channel capacity?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 993]*  
   a) 0.137B  
   b) 0  
   c) 0.137  
   d) Infinity

   answer: b — 0  
   explanation: Shannon gives C = B log₂(1 + SNR); with SNR ≈ 0 this is B log₂1 = 0, so no data can get through.

19. **A complex bandpass signal has a bandwidth of 300kHz. What is the minimum sampling rate for this signal?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) 600,000 samples per second  
   b) 600,00 samples per second  
   c) 600kHz  
   d) None of the above

   answer: a — 600,000 samples per second  
   explanation: Nyquist requires twice the bandwidth, so 2 × 300 kHz = 600,000 samples per second.

20. **Which multiplexing technique transmits digital signals?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) WDM  
   (b) FDM  
   (c) TDM  
   (d) All of the above

   answer: c — TDM  
   explanation: Time Division Multiplexing interleaves digital bit streams in separate time slots on one link.

21. **The bandwidth of a channel is 1MHz. The SNR for this channel is 63. What is the bit rate?** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) 4 Mbps  
   (b) 6 Mbps  
   (c) 8 Mbps  
   (d) 10 Mbps

   answer: b — 6 Mbps  
   explanation: Shannon gives C = B log₂(1+SNR) = 1,000,000 × log₂64 = 1,000,000 × 6 = 6 Mbps.

22. **Maximum speed of voice band is ---** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) 6900 bps  
   B) 6900 kbps  
   C) 9600 bps  
   D) 9600 kbps

   answer: C — 9600 bps  
   explanation: A standard analog voice-band telephone channel supports up to about 9600 bps with conventional modulation.

23. **Router processes packets at 1 Gbps; if 10 packets (1200 bytes each) arrive at once, queuing delay for the 10th packet (in µs) is:** *[nipu bhai mcq clouditorg exam], [49th BCS nipu bhai mcq 482], [49th Special BCS (Computer Science) nipu bhai mcq 827]*  
   (a) 96  
   (b) 86.4  
   (c) 115.2  
   (d) 120

   answer: b — 86.4
   explanation: Each packet takes 1200 x 8 / 10^9 s = 9.6 µs. The 10th packet waits for 9 packets: 9 x 9.6 = 86.4 µs.

24. **____ combines multiple signals over a single medium by assigning different time slots.** *[49th Special BCS (Computer Science) nipu bhai mcq 838]*  
   (a) FDM  
   (b) TDM  
   (c) WDM  
   (d) SDM

   answer: b — TDM  
   explanation: Time-division multiplexing (TDM) combines multiple signals over a single medium by assigning different time slots. \*\*FDM :\*\* Signals use different frequencies.Example: Radio. \*\*TDM (Correct) :\*\* Signals use different time slots. Example: Telephone system. \*\*WDM :\*\* Signals use different light wavelengths. Example: Fiber optics. \*\*SDM :\*\* Signals use different physical paths. Example: Multiple cables.

## Data Transmission & Modes (19)

1. **For the symbol times of QPSK (TQ) and BPSK (TB), we have:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) TQ = 0.25TB  
   (b) TQ = 4TB  
   (c) TQ = 0.5TB  
   (d) TQ = 2TB

   answer: d — TQ = 2TB  
   explanation: QPSK carries 2 bits per symbol against 1 bit for BPSK, so at the same bit rate each QPSK symbol lasts twice as long: TQ = 2TB.

2. **Which of the following offers a higher slope-overload and granular noise?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) DPCM  
   (b) DM  
   (c) APM  
   (d) PCM

   answer: b — DM  
   explanation: Delta modulation sends only one bit per sample, so a fast-changing signal outruns the step size (slope overload) and a slowly changing one makes the output hunt around the true value (granular noise). PCM and DPCM, with more bits per sample, suffer far less.

3. **Communication between a computer and a keyboard involves ______ transmission.** *[NPCBL Executive Trainee (Software) 2023 compact it 39 (ET: N/A)], [NPCBL Executive Trainee (Software) 2023 nipu bhai mcq 912]*  
   a) Automatic  
   b) Half-duplex  
   c) Full-duplex  
   d) Simplex

   answer: d — Simplex  
   explanation: A keyboard only sends to the computer and never receives from it, so the data flows in one direction.

4. **_______ is a standard to allow telephones on the public telephone network to talk to computers connected to the Internet.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 933]*  
   (a) SIP  
   (b) H.323  
   (c) IEEE 802.3  
   (d) V.90bis

   answer: b — H.323  
   explanation: H.323 is the ITU standard that lets telephones on the PSTN carry voice calls with computers on an IP network.

5. **The _______ is an HFC network device installed inside the distribution hub that receives data from the internet and passes them to the combiner.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) CM  
   (b) CMTS  
   (c) DOCSIS  
   (d) MCNS

   answer: b — CMTS  
   explanation: The Cable Modem Termination System sits in the distribution hub, takes data from the internet and hands it to the combiner for downstream transmission.

6. **If the end office receives two bursts of analog signals with frequencies of 697 and 1477 Hz, then the number ____ has been punched.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 103 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 929]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: In DTMF the 697 Hz row crossed with the 1477 Hz column is the key "3".

7. **A sine wave is offset \frac{1}{6} cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)]*  
   a) 60^{\circ} and 1.046\text{ rad}  
   b) 30^{\circ} and 0.5236\text{ rad}  
   c) 90^{\circ} and 2.046\text{ rad}  
   d) 360^{\circ} and 6.2832\text{ rad}

   answer: a — 60° and 1.046 rad  
   explanation: One sixth of a full cycle is 360/6 = 60°, and 60 × π/180 ≈ 1.046 radians.

8. **ইন্টারনেটে নেটওয়ার্কে Media Access করার জন্য কোন পদ্ধতি ব্যবহৃত হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) CSMA/CD  
   B) CSMA/CA  
   C) Demand Priority  
   D) Polling

   answer: A — CSMA/CD  
   explanation: Wired Ethernet uses Carrier Sense Multiple Access with Collision Detection: listen first, transmit, and back off if a collision is heard.

9. **Which one is the bandwidth for a signal transmitting at 12 Mbps for QPSK (d=0)?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 178 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976]*  
   a) 2MHz  
   b) 4MHz  
   c) 6 MHz  
   d) None of the above

   answer: c — 6 MHz  
   explanation: QPSK carries 2 bits per symbol, so 12 Mbps is 6 Mbaud, and with d = 0 the bandwidth equals the baud rate, 6 MHz.

10. **A line coding scheme of digital to digital conversion in given below. What is the name of this line coding technique?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 151 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 967]*  
   a) NRZ  
   b) RZ  
   c) Manchester  
   d) AMI

   answer: c — Manchester  
   explanation: The signal changes level in the **middle of every bit**, and the direction of that mid-bit change gives the bit (here 0 = high→low, 1 = low→high, IEEE 802.3). That is **Manchester** encoding. NRZ has no mid-bit change, RZ returns to zero in the middle, and AMI alternates +/− only for 1s.

11. **Which one is not the purpose of modulation in a communication system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 182 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   a) To reduce antennas size  
   b) To saves energy to transmit information  
   c) To transmit signals from various sources  
   d) To make the system simpler and cost effective

   answer: d — To make the system simpler and cost effective  
   explanation: Modulation shrinks antennas, saves transmit energy and allows many sources to share a medium, but it makes the system more complex, not simpler.

12. **The technique that is used to digitize analog signal by a codec is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) PCM  
   (b) Demodulation  
   (c) CDMA  
   (d) NRZ

   answer: a — PCM  
   explanation: Pulse Code Modulation samples the analog signal, quantises each sample and encodes it in binary.

13. **Which one of the following is the source of data communication?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) Modem  
   (b) Cable  
   (c) Router  
   (d) Computer

   answer: d — Computer  
   explanation: The source is the device that creates the data to be sent; modems, cables and routers only carry it.

14. **If the frequency spectrum of a signal has a bandwidth of 500Hz with the highest frequency is 600Hz. What should be the sampling rate according to the Nyquist theorem?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) 200 samples/S  
   (b) 500 samples/S  
   (c) 1000 samples/S  
   (d) 1200 samples/S

   answer: d — 1200 samples/S  
   explanation: Nyquist requires sampling at twice the highest frequency, so 2 × 600 = 1200 samples per second.

15. **Five components that make up a data communications system are message, sender, receiver, medium and-** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) Code  
   B) Connecting device  
   C) Protocol  
   D) All of these

   answer: C — Protocol  
   explanation: The five components are message, sender, receiver, transmission medium and protocol.

16. **The action of decoding a modulated signal is known as -** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Simulation  
   B) Emulation  
   C) Binary  
   D) None of the above

   answer: D — None of the above  
   explanation: Recovering the original information from a modulated carrier is called demodulation, which is not among the choices.

17. **Which of the following is a digital modulation technique?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. DM  
   b. PCM  
   c. PSK  
   d. All

   answer: c — PSK  
   explanation: Phase Shift Keying varies the carrier phase to carry digital bits; DM and PCM are techniques for digitising an analog signal, not modulation of a carrier.

18. **The three major components of a communication system are ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Source, data rate and response time  
   b. Source, Link and receiver  
   c. Transmitter, link and receiver  
   d. Source, link and detector

   answer: c — Transmitter, link and receiver  
   explanation: Every communication system needs something to send, a medium to carry the signal, and something to receive.

19. **During a phone conversation, which mode of communication takes place?** *[49th Special BCS (Computer Science) nipu bhai mcq 834]*  
   (a) Simplex  
   (b) Full-duplex  
   (c) Half-duplex  
   (d) Multiplex

   answer: b — Full-duplex  
   explanation: Full-duplex is a bi-directional communication simultaneously. Sender can send data and receiver can receive data simultaneously in both direction. | Communication Mode | Direction of Data Transmission | Example | |---|---|---| | Simplex | Data flows in one direction only | Keyboard → Computer, Traditional monitor | | Half-duplex | Data flows in both directions but not at the same time | Walkie-talkie | | Full-duplex | Data flows in both directions at the same time | Telephone call | | Multiplex | Multiple signals share one communication channel | Cable TV |

## Routing Protocols (19)

1. **In telecommunications, what does BGP stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 783]*  
   (a) Basic Gateway Protocol  
   (b) Border Gateway Protocol  
   (c) Broadband Gateway Path  
   (d) Binary Grouping Protocol

   answer: b — Border Gateway Protocol  
   explanation: BGP (Border Gateway Protocol) is the protocol responsible for routing data between different networks on the Internet. Think of BGP as the postal service of the Internet—just as the postal service decides the best route to deliver mail, it determines the most efficient path for data to travel across the web. It’s the protocol that enables different networks, or Autonomous Systems (AS), to communicate and share routing information, ensuring that data packets reach their intended destination.

2. **Which routing algorithm is associated with RIP?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 787]*  
   (a) Link-state  
   (b) Distance-vector  
   (c) Path-vector  
   (d) Flooding only

   answer: b — Distance-vector  
   explanation: Routing Information Protocol (RIP) is associated with the \*\*distance-vector routing algorithm\*\*, specifically using the \*\*Bellman–Ford algorithm\*\* to calculate the shortest paths in a network. RIP → Distance vector OSPF → Link-state BGP → Path-vector

3. **Which routing protocol uses link-state information?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 789]*  
   (a) RIP  
   (b) OSPF  
   (c) ARP  
   (d) DHCP

   answer: b — OSPF  
   explanation: OSPF (Open Shortest Path First) is a link-state protocol that finds the shortest path using the Dijkstra algorithm.

4. **The outcome of Dijkstra’s calculation is used to populate the ______** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791], [nipu bhai mcq 493]*  
   (a) Topology table  
   (b) Routing table  
   (c) Neighbor table  
   (d) Adjacency table

   answer: b — Routing table  
   explanation: The outcome of Djikstra’s calculation is the main source of entries in the routing table as it is the algorithm that is used to find the shortest path in OSPF. The calculations are done after receiving every new LSU.

5. **Which Routing Protocol Uses Hop Count as a Metric?** *[nipu bhai mcq clouditorg exam], [Senior Officer (IT) 2026 nipu bhai mcq 467], [Senior Officer (IT) 2026 nipu bhai mcq 481], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) OSPF  
   (b) RIP  
   (c) BGP  
   (d) EIGRP

   answer: b — RIP
   explanation: RIP uses hop count (maximum 15) as its metric.

6. **Which of the following pairs is an example of intra-domain routing protocols?** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 24 (ET: BIBM)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) ALOHA, RIP  
   (b) OSPF, RIP  
   (c) RIP, FTP  
   (d) BGP, SMTP

   answer: b — OSPF, RIP  
   explanation: Intra-domain (interior gateway) protocols run inside one autonomous system, and both OSPF and RIP do; BGP is inter-domain.

7. **Count-to-infinity problem occurs in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Distance vector routing  
   (খ) Shortest path first  
   (গ) Link state routing  
   (ঘ) Hierarchical routing

   answer: ক — Distance vector routing  
   explanation: Each router only knows its neighbours' distances, so bad news about a failed link spreads slowly and metrics creep upward towards infinity.

8. **Which of the following pairs is an example of intra-domain routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)]*  
   (ক) ALOHA, RIP  
   (খ) OSPF, RIP  
   (গ) RIP, FTP  
   (ঘ) BGP, SMTP

   answer: খ — OSPF, RIP  
   explanation: OSPF and RIP are interior gateway protocols used within a single autonomous system.

9. **Which of following statements is connected with managed switch?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) It can configure each port differently and make VLAN  
   (খ) It can manage traffic like a router  
   (গ) It can ensure transport layer security  
   (ঘ) None of the above

   answer: ক — It can configure each port differently and make VLAN  
   explanation: A managed switch allows per-port settings, VLANs, trunking and monitoring, which an unmanaged switch cannot do.

10. **Which of the following pairs is an example of routing protocols?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 44 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (ক) ALOHA, SMTP  
   (খ) BGP, RIP  
   (গ) OSPF, FTP  
   (ঘ) FTP, SMTP

   answer: খ — BGP, RIP  
   explanation: BGP and RIP are both routing protocols; SMTP, FTP and ALOHA are not.

11. **In a comparatively small organization if you want data forwarding among departments based on IP address which one of the following will be a better bet for networking?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 115 (ET: N/A)]*  
   a) Using Layer-3 routers  
   b) Using Layer-3 switches  
   c) Using Unmanaged switches  
   d) Combining a and b

   answer: b — Using Layer-3 switches  
   explanation: A layer-3 switch routes between VLANs at wire speed in hardware, which is cheaper and faster than a router for traffic inside one building.

12. **Distance vector routing algorithm is a dynamic routing algorithm. The routing tables in distance vector routing algorithm are updated ____.** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 77 (ET: N/A)]*  
   a. automatically  
   b. by server  
   c. with back up database  
   d. by exchanging information with neighbor nodes

   answer: d — by exchanging information with neighbor nodes  
   explanation: Each router periodically sends its whole distance table to its direct neighbours, and they update their own tables from it.

13. **কোন Routing Protocol এ Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)], [BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
   A) ARP  
   B) OSPF  
   C) RIP  
   D) IGRP

   answer: B — OSPF  
   explanation: OSPF is a link-state protocol that runs Dijkstra's shortest path first algorithm over the link-state database.

14. **কোন Routing Protocol টি Dijkstra Algorithm ব্যবহার করা হয়?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 123]*  
   (a) ARP  
   (b) OSPF  
   (c) RIP  
   (d) IGRP

   answer: b — OSPF

15. **Routing is clearly the major issue for:** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Transport layer  
   (b) Network layer  
   (c) Data-link layer  
   (d) Physical layer

   answer: b — Network layer  
   explanation: Choosing the path a packet takes between networks is the defining job of the network layer.

16. **Which of the following is the metric used for OSPF?** *[Pubali Bank Limited Officer (IT) 2012 compact it 264 (ET: N/A)]*  
   a. Latency  
   b. Cost  
   c. Bandwidth  
   d. Next hop

   answer: b — Cost  
   explanation: OSPF picks the path with the lowest total cost, which is normally derived from interface bandwidth.

17. **Which of the following describes a routing table that needs to be maintained manually?** *[Pubali Bank Limited Officer (IT) 2012 compact it 266 (ET: N/A)]*  
   a. Hop count based  
   b. Link state  
   c. Static  
   d. Dynamic

   answer: c — Static  
   explanation: Static routes are typed in by the administrator and never change on their own; dynamic protocols update themselves.

18. **How the router makes decisions for SQL server database logs?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. Call router  
   b. Response Router  
   c. Automatic Router  
   d. Static Router

   answer: a — Call router  
   explanation: In Cisco ICM the Call Router makes the routing decisions and the Logger writes those records into the SQL Server database. 

19. **Which of the following routing protocols uses As-path as one of the methods to build the routing table?** *[Pubali Bank Limited Officer (IT) 2012 compact it 268 (ET: N/A)]*  
   a. OSPF  
   b. ISIS  
   c. BGP  
   d. EIGRP

   answer: c — BGP  
   explanation: BGP is a path-vector protocol that records the list of autonomous systems (the AS-path) a route has crossed and uses it to choose and to avoid loops.

## IPv6 Addressing (19)

1. **Which IPv6 address type is equivalent to the IPv4 private addresses defined in RFC 1918?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 794]*  
   (a) Global Unicast (2000::/3)  
   (b) Unique Local (FC00::/7)  
   (c) Link-Local (FE80::/10)  
   (d) Multicast (FF00::/8)

   answer: b — Unique Local (FC00::/7)  
   explanation: IPv6 \*\*Unique Local Addresses (ULAs)\*\* are equivalent to IPv4 private addresses defined in RFC 1918, such as 192.168.1.0/24 and 10.0.0.0/8. ▪ Global Unicast (2000::/3): Globally routable IPv6 addresses. ▪ Unique Local (FC00::/7): Intended for private use within organizations. ▪ Link-Local (FE80::/10): Used for communication on the local network link. ▪ Multicast (FF00::/8): Used to send packets to groups of interfaces.

2. **Which of the following statements regarding IPv6 is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) IPv6 uses 32-bit addresses.  
   (b) IPv6 includes a checksum field in the header.  
   (c) IPv6 supports auto configuration and has a larger address space.  
   (d) IPv6 does not support multicast communication.

   answer: c — IPv6 supports auto configuration and has a larger address space.  
   explanation: IPv6 uses **128-bit** addresses, so it has a much larger address space than IPv4 (32-bit). It also supports **stateless address auto-configuration (SLAAC)**, so devices can give themselves an address automatically.

   - (a) 32-bit addresses belong to IPv4.
   - (b) The IPv6 header has no checksum field (it was removed to speed up routing).
   - (d) IPv6 fully supports multicast (it replaces broadcast with multicast).

3. **The size of the IPV6 address is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) 128 bits  
   (b) 4 bits  
   (c) 32 bits  
   (d) None of the above

   answer: a — 128 bits  
   explanation: \*\*Key Features of IPv6:\*\* ▪ 128-bit address space ($2^{128}$ possible addresses). ▪ Written in hexadecimal, separated by colons (:). ▪ Consists of 8 groups, each representing 2 bytes (16 bits). ▪ Each hexadecimal digit equals 4 bits (1 nibble). ▪ Groups are separated by a colon (:).

4. **How long is an IPv6 address?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 6 (ET: BIBM)], [BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 486], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   a) 32 bits  
   b) 128 bits  
   c) 64 bits  
   d) 132 bits

   answer: b — 128 bits  
   explanation: IPv6 uses 128-bit addresses, written as eight groups of four hex digits.

5. **IPv6 does not support which of the following addressing modes?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 21 (ET: BIBM)]*  
   (A) unicast addressing  
   (B) multicast addressing  
   (C) broadcast addressing  
   (D) anycast addressing

   answer: C — broadcast addressing  
   explanation: IPv6 dropped broadcast entirely and uses multicast (including all-nodes multicast) in its place, along with unicast and anycast.

6. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 compact it 35 (ET: N/A)]*  
   **Ans:** 128 bit

   answer: 128 bit  
   explanation: IPv6 expanded the address from IPv4's 32 bits to 128 bits, giving about 3.4×10³⁸ addresses.

7. **IPv6 is how many bits?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **128 bits.** An IPv6 address is 128 bits long, written as eight groups of four hexadecimal digits (e.g. `2001:0db8:0000:0000:0000:ff00:0042:8329`). An IPv4 address is only 32 bits.

8. **The IPv4 is encapsulated to IPv6 which is known as ______.** *[Bangladesh Bank Assistant Programmer 03.02.2023 compact it 27 (ET: BIBM)]*  
   (a) Tunneling  
   (b) hashing  
   (c) NAT  
   (d) Trasversing

   answer: a — Tunneling  
   explanation: Tunnelling wraps one protocol's packet inside another so it can cross a network that does not speak it natively.

9. **How many bits of IPv6 address?** *[BREB Assistant Programmer 2023 compact it 31 (ET: N/A)]*  
   (a) 128  
   (b) 32  
   (c) 12  
   (d) 48

   answer: a — 128  
   explanation: An IPv6 address is 128 bits long.

10. **How long is an IPv6 address?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)]*  
   (ক) 32 bits  
   (খ) 128 bits  
   (গ) 64 bits  
   (ঘ) 132 bis

   answer: খ — 128 bits  
   explanation: IPv6 addresses are 128 bits.

11. **How many bits in IPv6?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)]*  
   a) 32  
   b) 64  
   c)128  
   d) 156

   answer: c — 128  
   explanation: IPv6 uses 128-bit addressing.

12. **An IPv6 basic header is fixed as-** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 105 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 935]*  
   (a) 32 bytes long  
   (b) 40 bytes long  
   (c) 64 bits long  
   (d) 128-bit long

   answer: b — 40 bytes long  
   explanation: The IPv6 base header is a fixed 40 bytes; anything extra goes into optional extension headers.

13. **How many bit addresses of IPv6 version?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) 24  
   B) 32  
   C) 64  
   D) 128

   answer: D — 128  
   explanation: IPv6 addresses are 128 bits wide.

14. **একটি IPv6 address এর দৈর্ঘ্য কত?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)], [BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   A) 32 bits  
   B) 128 bits  
   C) 64 bits  
   D) 256 bits

   answer: B — 128 bits  
   explanation: An IPv6 address is 128 bits long.

15. **How many bits are in an IPv6 address?** *[Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   (a) 24  
   (b) 32  
   (c) 64  
   (d) 128

   answer: d — 128  
   explanation: An **IPv6** address is **128 bits** long, written as eight groups of four hex digits. An IPv4 address is 32 bits.

16. **How many bits are there in an IPv6 address?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) 32  
   (b) 64  
   (c) 128  
   (d) 156

   answer: c — 128  
   explanation: An IPv6 address is **128 bits** long, written as eight groups of four hex digits. IPv4 uses 32 bits.

17. **How long is an IPv6 address?** *[BPSC Assistant Maintenance Engineer 2019 compact it 192 (ET: N/A)]*  
   (a) 32-bits  
   (b) 128-byts  
   (c) 64-bits  
   (d) 128-bits

   answer: d — 128-bits  
   explanation: IPv6 addresses are 128 bits.

18. **What is not the advantage of IPv6 over IPv4?** *[Probashi Kallyan Bank Programmer: 2019 compact it 210 (ET: AUST)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) longer address  
   B) Classification of traffic  
   C) More real IP addresses  
   D) Jumbo Payload

   answer: A — longer address  
   explanation: A longer address is not an advantage in itself; it is simply what IPv6 has, and it makes headers bigger. The real gains are traffic classification with the flow label, a far larger supply of real addresses and jumbo payload support.

19. **Which of the following is the number of bits used for IPv6?** *[Pubali Bank Limited Officer (IT) 2012 compact it 267 (ET: N/A)]*  
   a. 128  
   b. 32  
   c. 64  
   d. 256

   answer: a — 128  
   explanation: IPv6 uses 128 bits per address.

## Error Detection & Correction (5)

1. **Which of the following is an error-detection method where, on the sender side, the data is sent together with the remainder of the data-bit sequence divided by a specific generator polynomial, while on the receiver side, error detection is performed by checking if the received sequence is divisible by the same polynomial?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 872]*  
   (a) CRC  
   (b) Hamming code  
   (c) Horizontal parity check  
   (d) Vertical parity check

   answer: a — CRC  
   explanation: **CRC (Cyclic Redundancy Check)** uses a generator polynomial: the sender appends the remainder of the division, and the receiver checks that the whole received sequence divides exactly by the same polynomial.

   - **Hamming code:** uses parity bits placed at special positions to *correct* single-bit errors; no polynomial division.
   - **Horizontal parity check:** checks parity row-wise; a simpler method.
   - **Vertical parity check:** checks parity column-wise; a simpler method.

2. **ECC is used for error detection and correction in memory. When n + 2 redundant bits are required for a data bus having a width of $2^n$ bits, what is the number of redundant bits required for a data bus having a width of 128 bits?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 874]*  
   (a) 3  
   (b) 8  
   (c) 9  
   (d) 10

   answer: c — 9  
   explanation: Write the bus width as a power of 2: $128 = 2^7$, so n = 7.

   Redundant bits = n + 2 = 7 + 2 = **9**.

   (8 would be n + 1; 3 would be confusing n with the number of extra bits.)

3. **Full meaning of CRC is-** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Cyclic Redundancy Check  
   (b) Cyclic Redundant Check  
   (c) Cyclic Redundancy Cycle  
   (d) Cyclic Redundancy Club

   answer: a — Cyclic Redundancy Check  
   explanation: CRC divides the data by a generator polynomial and sends the remainder, which the receiver uses to detect errors.

4. **Which error detection method involves the use of parity bits?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 104 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 931]*  
   (a) Simple parity check  
   (b) Two-dimensional parity check  
   (c) CRC  
   (d) a and b

   answer: d — a and b  
   explanation: Both the simple parity check and the two-dimensional parity check add parity bits; CRC uses polynomial division instead.

5. **Type of error which occurs when data is transferred from one device to another is classified as-** *[Probashi Kallyan Bank Programmer: 2019 compact it 212 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1011]*  
   A) transmission error  
   B) interval error  
   C) software error  
   D) discontinued error

   answer: A — transmission error  
   explanation: Errors introduced while data travels between devices — from noise, attenuation or interference — are transmission errors.

## Switching Techniques (4)

1. **Which switching technique is used by the Internet?** *[nipu bhai mcq clouditorg exam], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811], [Officer (IT) 2026 nipu bhai mcq 466], [Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching
   explanation: The Internet is a packet-switched network.

2. **In which type of circuit switching, delivery of data is delayed because data must be stored and retrieved from RAM.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) Space-division  
   (b) Time-division  
   (c) Virtual  
   (d) Packet

   answer: b — Time-division  
   explanation: A time-division switch writes incoming samples into RAM and reads them out in a different order, and that store-and-read step adds delay.

3. **The ________ was the first wide-area packet-switching network with distributed control and one of the first networks to implement the TCP/IP protocol suite.** *[Sonali Bank Ltd. Assistant Database Administrator 2020 compact it 166 (ET: N/A)], [Sonali Bank Ltd. Assistant Database Administrator 2020 nipu bhai mcq 958], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 983], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 989]*  
   a) INTRANET  
   b) UCLA  
   c) CREN  
   d) ARPANET

   answer: d — ARPANET  
   explanation: ARPANET was the first wide-area packet-switched network with distributed control and the first to adopt TCP/IP.

4. **The direct connection is made between sender & Receiver so data can be transmitted ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Packet switching  
   b. Circuit switching  
   c. Message switching  
   d. Data switching

   answer: b — Circuit switching  
   explanation: Circuit switching sets up a dedicated end-to-end path that stays reserved for the whole conversation.
