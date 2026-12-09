<!-- TOC START -->
**Table of Contents** — 12 subtopics · 84 questions

MCQ **previous-year questions** for **Computer Networks**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Application Layer Protocols (26)](#application-layer-protocols-26)
- [OSI & TCP-IP Model (17)](#osi--tcp-ip-model-17)
- [Subnetting & IP Addressing (13)](#subnetting--ip-addressing-13)
- [Network Devices & Configuration (11)](#network-devices--configuration-11)
- [Routing Protocols (3)](#routing-protocols-3)
- [Network Types & Topology (3)](#network-types--topology-3)
- [Networking Fundamentals & Terminology (3)](#networking-fundamentals--terminology-3)
- [Switching Techniques (2)](#switching-techniques-2)
- [Physical Layer & Transmission Media (2)](#physical-layer--transmission-media-2)
- [IPv6 Addressing (2)](#ipv6-addressing-2)
- [Wireless & Mobile Communication (1)](#wireless--mobile-communication-1)
- [Multiplexing & Data Rate (1)](#multiplexing--data-rate-1)

<!-- TOC END -->

---

## Application Layer Protocols (26)





1. **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 449]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  
   explanation: DNS (Domain Name System) turns a domain name such as example.com into the IP address of the machine serving it. HTTP carries web pages, SMTP sends mail and Telnet opens a remote terminal session, so none of them does name-to-IP mapping.

2. **A bank employee uses Microsoft Outlook to receive emails. Which protocol downloads emails to the local computer and usually removes them from the mail server?** *[Officer (IT) 2026 nipu bhai mcq 451]*  
   (a) SMTP  
   (b) IMAP  
   (c) POP3  
   (d) SNMP

   answer: c — POP3  
   explanation: POP3 downloads the mail to the local computer and by default removes the copy from the server, which is why mail fetched on one machine disappears from the others. IMAP keeps the mail on the server, SMTP only sends mail, and SNMP manages network devices.

3. **What is DHCP?** *[Senior Officer (IT) 2026 nipu bhai mcq 472]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Data Host Control Protocol  
   (c) Digital Hypertext Configuration Protocol  
   (d) Dynamic Hardware Communication Protocol

   answer: a — Dynamic Host Configuration Protocol  
   explanation: DHCP stands for Dynamic Host Configuration Protocol. It hands a client an IP address, subnet mask, default gateway and DNS server automatically, so nobody has to configure each machine by hand.

4. **HTTP stands for** *[Senior Officer (IT) 2026 nipu bhai mcq 478]*  
   (a) Hyper Text Transfer Protocol  
   (b) HighText Transfer Program  
   (c) Hyper Transfer Text Process  
   (d) Hyper Tool Transfer Protocol

   answer: a — Hyper Text Transfer Protocol  
   explanation: HTTP stands for Hyper Text Transfer Protocol, the request-response protocol a browser uses to fetch web pages from a server.

5. **POP3 is a protocol for-** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 478]*  
   (a) Email Sending  
   (b) Email Composing  
   (c) Email Receiving  
   (d) Email Storing

   answer: c — Email Receiving  
   explanation: POP3 (Post Office Protocol version 3) is used to receive mail - it fetches messages from the server to the client. Sending is SMTP's job.

6. **A bank employee uses Microsoft Outlook to receive emails. Which protocol downloads emails to the local computer and usually removes them from the mail server?** *[Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) SMTP  
   (b) IMAP  
   (c) POP3  
   (d) SNMP

   answer: c — POP3  
   explanation: POP3 downloads the mail to the local computer and by default removes the copy from the server. IMAP keeps mail on the server, SMTP only sends, and SNMP manages network devices.

7. **What is the Port number of HTTPS?** *[Senior Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443  
   explanation: HTTPS uses TCP port 443. Port 21 is FTP control, 25 is SMTP and 80 is plain HTTP.

8. **What is the HTTPs Port Number?** *[Senior Officer (IT) 2026 nipu bhai mcq 481]*  
   (a) 21  
   (b) 80  
   (c) 443  
   (d) 2

   answer: c — 443  
   explanation: HTTPS uses port 443. Port 21 is FTP control and port 80 is plain HTTP.

9. **HTTP stands for** *[Senior Officer (IT) 2026 nipu bhai mcq 481]*  
   (a) Hyper Text Transfer Protocol  
   (b) HighText Transfer Program  
   (c) Hyper Transfer Text Process  
   (d) Hyper Tool Transfer Protocol

   answer: a — Hyper Text Transfer Protocol  
   explanation: HTTP stands for Hyper Text Transfer Protocol, the protocol a browser uses to request web pages from a server.

10. **What is DHCP?** *[Senior Officer (IT) 2026 nipu bhai mcq 481]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Data Host Control Protocol  
   (c) Digital Hypertext Configuration Protocol  
   (d) Dynamic Hardware Communication Protocol

   answer: a — Dynamic Host Configuration Protocol  
   explanation: DHCP stands for Dynamic Host Configuration Protocol; it leases a client its IP address, mask, gateway and DNS server automatically.

11. **Which protocol is used to send an email over the Internet?** *[49th BCS nipu bhai mcq 482]*  
   (a) FTP  
   (b) SMTP  
   (c) HTTP  
   (d) SNMP

   answer: b — SMTP  
   explanation: SMTP (Simple Mail Transfer Protocol) carries outgoing mail from the client to the server and between servers. FTP transfers files, HTTP carries web pages and SNMP manages devices.

12. **Domain Name থেকে IP-mapping করতে কোনটি কাজ করে?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 482]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  
   explanation: DNS (Domain Name System) turns a domain name into the IP address of the machine serving it. HTTP carries web pages, SMTP sends mail and Telnet opens a remote terminal.

13. **FTP protocol নিচের কোনটি ব্যবহার করে?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 482]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  
   explanation: FTP needs reliable, ordered delivery for both its control and data connections, so it runs over TCP. IP is the network layer protocol beneath it and SMTP is a different application protocol.

14. **Which of the following is not a standard synchronous communication protocol?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483]*  
   (a) PAS  
   (b) SDLC  
   (c) SLIP  
   (d) SMTP

   answer: a — PAS  
   explanation: PAS is not a real communication protocol. SDLC and SLIP are genuine data link protocols and SMTP is a standard application protocol.

15. **Which of the standard protocol for network management features?** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 483]*  
   (a) FTP  
   (b) SNA  
   (c) SNMP  
   (d) SMTP

   answer: c — SNMP  
   explanation: SNMP (Simple Network Management Protocol) is the standard for managing and monitoring network devices. FTP transfers files, SNA is IBM's networking architecture and SMTP carries mail.

16. **POP3 is a protocol for-** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 484]*  
   (a) Email Sending  
   (b) Email Composing  
   (c) Email Receiving  
   (d) Email Storing

   answer: c — Email Receiving  
   explanation: POP3 is used to receive mail - the client downloads messages from the mail server. Sending is SMTP's job.

17. **Which of the standard protocol for network management features?** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484]*  
   (a) SNMP  
   (b) SNA  
   (c) FTP  
   (d) SMTP

   answer: a — SNMP  
   explanation: SNMP is the standard protocol for network management - it polls devices and collects their status. SNA is IBM's architecture, FTP transfers files and SMTP carries mail.

18. **Which of the following is not a standard synchronous communication protocol?** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484]*  
   (a) SDLC  
   (b) SNA  
   (c) FTP  
   (d) SMTP

   answer: c — FTP  
   explanation: FTP is an application layer file transfer protocol, not a synchronous data link protocol. SDLC and SNA belong to synchronous communication, and SMTP is also an application protocol here.

19. **What can greatly reduce TCP/IP configuration problem?** *[BREB Assistant Junior Engineer 2019 nipu bhai mcq 484]*  
   (a) WINS Server  
   (b) WINS Power  
   (c) DHCP Server  
   (d) PDC

   answer: c — DHCP Server  
   explanation: A DHCP server hands out IP address, mask, gateway and DNS settings automatically, which removes almost all hand-typed TCP/IP configuration and the mistakes that come with it.

20. **Which one is used in FTP protocol?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 485]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  
   explanation: FTP runs over TCP, because both its control and data transfers need reliable, in-order delivery.

21. **Which one is working IP-mapping from domain name?** *[BPSC Assistant Network Engineer 2019 nipu bhai mcq 485]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  
   explanation: DNS maps a domain name to its IP address. HTTP carries web pages, SMTP sends mail and Telnet opens a remote terminal session.

22. **A host machine is unable to communicate with google server. Which command is the most appropriate to run at host machine to determine which intermediary device is responsible for this failure?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) telnet 192.168.1.1  
   (b) ping 192.168.1.1  
   (c) tracert 192.168.1.1  
   (d) ftp 192.168.1.1

   answer: c — tracert 192.168.1.1  
   explanation: tracert sends packets with increasing TTL and prints every hop, so it shows exactly where along the path the connection stops. ping would only say that the far end is unreachable.

23. **Which of the following protocols uses both TCP and UDP ports?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) SMTP  
   (b) Telnet  
   (c) FTP  
   (d) DNS

   answer: d — DNS  
   explanation: DNS uses UDP port 53 for ordinary queries and TCP port 53 for zone transfers and replies too large for a datagram, so it uses both. SMTP, Telnet and FTP use TCP only.

24. **Which of the following protocols uses both TCP and UDP ports?** *[ICB Assistant Programmer 2017 nipu bhai mcq 485]*  
   (a) SMTP  
   (b) Telnet  
   (c) FTP  
   (d) DNS

   answer: d — DNS  
   explanation: DNS uses both: UDP port 53 for normal queries and TCP port 53 for zone transfers and oversized replies. SMTP, Telnet and FTP use TCP only.

25. **Which of the following protocols uses both TCP and UDP ports?** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 486]*  
   (a) SMTP  
   (b) telnet  
   (c) FTP  
   (d) DNS

   answer: d — DNS  
   explanation: DNS uses UDP port 53 for ordinary queries and TCP port 53 for zone transfers and replies too big for one datagram, so it uses both. SMTP, Telnet and FTP use TCP only.

26. **In an email address "aebbb@bbb.ccc", the portion "aebbb" indicates?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486]*  
   (a) Domain name  
   (b) TCP/IP Layer name  
   (c) Domain type  
   (d) Protocol name

   answer: a — Domain name  
   explanation: The book's key marks 'domain name' here. Note what the parts actually are: in aebbb@bbb.ccc the piece before the @ is the mailbox or user name and bbb.ccc after the @ is the domain name, so this key is worth re-checking before the question is merged.

## OSI & TCP-IP Model (17)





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

3. **Which transport layer protocol operates in a connection-oriented, connection-based, reliable, real-time streaming environment, typically associated with live communications?** *[Officer (IT) 2026 nipu bhai mcq 470]*  
   (a) Transmission Control Protocol (TCP)  
   (b) User Datagram Protocol (UDP)  
   (c) Internet Control Message Protocol (ICMP)  
   (d) Address Resolution Protocol (ARP)

   answer: a — Transmission Control Protocol (TCP)  
   explanation: TCP is the connection-oriented, reliable transport protocol: it sets up a connection with a three-way handshake, numbers every byte and retransmits what is lost. UDP is connectionless, while ICMP and ARP are not transport protocols at all.

4. **Which transport layer protocol operates in a connection-oriented, connection-based, reliable, real-time streaming environment, typically associated with live communications?** *[Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Transmission Control Protocol (TCP)  
   (b) User Datagram Protocol (UDP)  
   (c) Internet Control Message Protocol (ICMP)  
   (d) Address Resolution Protocol (ARP)

   answer: a — Transmission Control Protocol (TCP)  
   explanation: TCP is the connection-oriented, reliable transport protocol - it handshakes first, numbers the bytes and retransmits losses. UDP is connectionless, and ICMP and ARP are not transport protocols.

5. **Routing is performed at which layer of the OSI model?** *[Senior Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Network Layer  
   (d) Transport Layer

   answer: c — Network Layer  
   explanation: Routing - choosing the path from one network to another - is the job of the network layer (layer 3), where routers read the IP address. The data link layer only moves a frame across one link.

6. **________ Layer of the TCP/IP model is responsible for port binding.** *[49th BCS nipu bhai mcq 482]*  
   (a) Application  
   (b) Internet  
   (c) Transport  
   (d) Network

   answer: c — Transport  
   explanation: Port binding - attaching a process to a port number so segments reach the right application - happens at the transport layer, where TCP and UDP live.

7. **OSI ________ Layer establishes, manages & terminates logical connections between applications.** *[49th BCS nipu bhai mcq 482]*  
   (a) Transport  
   (b) Network  
   (c) Session  
   (d) Data link

   answer: c — Session  
   explanation: The session layer sets up, manages and tears down the logical dialogue between two applications, including synchronization points. The transport layer handles end-to-end delivery instead.

8. **UDP is a ________ protocol.** *[49th BCS nipu bhai mcq 482]*  
   (a) Connection-less  
   (b) Connection-oriented  
   (c) Application layer  
   (d) Network access layer

   answer: a — Connection-less  
   explanation: UDP is connectionless: it sends datagrams with no handshake, no acknowledgement and no guarantee of order, which is why it is fast and used for streaming and DNS queries.

9. **Which does not work on the Data link layer?** *[Bangladesh Bank Assistant Programmer 2016 nipu bhai mcq 483]*  
   (a) error control  
   (b) adding MAC address  
   (c) cabling  
   (d) None

   answer: c — cabling  
   explanation: Cabling is physical layer work. The data link layer does error control and puts the MAC addresses into the frame, so cabling is the one that does not belong to it.

10. **IP addresses এ MAC address a protocol কো·নটি?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 484]*  
   (a) RIP  
   (b) BGP  
   (c) ARP  
   (d) TCP

   answer: c — ARP  
   explanation: ARP (Address Resolution Protocol) finds the MAC address that belongs to a given IP address. RIP and BGP are routing protocols and TCP is a transport protocol.

11. **----Provides a connection-oriented reliable service for sending message.** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) TCP  
   (b) IP  
   (c) UDP  
   (d) None of these

   answer: a — TCP  
   explanation: TCP provides the connection-oriented, reliable service: it handshakes, acknowledges and retransmits. IP is connectionless best-effort delivery and UDP gives no reliability at all.

12. **Which of the following defines the addressing capabilities of the networking?** *[Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 485]*  
   (a) OSL  
   (b) NAT  
   (c) TCP  
   (d) UDP

   answer: b — NAT  
   explanation: NAT defines how addresses are translated between the private and the public side, so it is the one concerned with addressing capability here. TCP and UDP are transport protocols.

13. **Email is a protocol of following layer-----------** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 485]*  
   (a) Physical layer  
   (b) Data Link Layer  
   (c) Application layer  
   (d) TCP layer

   answer: c — Application layer  
   explanation: E-mail protocols such as SMTP, POP3 and IMAP are application layer protocols - they are what the user's mail program speaks.

14. **Which of the following sends data packets over unprotected system** *[Combined Bank Assistant Programmer 2018 nipu bhai mcq 485]*  
   (a) OSL  
   (b) NAT  
   (c) TCP  
   (d) UDP

   answer: d — UDP  
   explanation: UDP sends datagrams with no handshake, no acknowledgement and no protection, so data goes out over an unprotected, best-effort path. TCP adds reliability on top.

15. **Email is a protocol of the following layer?** *[Sonali Bank Ltd. Assistant Engineer 2016 nipu bhai mcq 486]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Application Layer  
   (d) TCP layer

   answer: c — Application Layer  
   explanation: E-mail protocols - SMTP, POP3 and IMAP - are application layer protocols, the layer the user's mail program itself speaks.

16. **In TCP/IP model which one is not a valid layer?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 486]*  
   (a) Application Layer  
   (b) Internet Layer  
   (c) Transport Layer  
   (d) Physical Layer

   answer: b — Internet Layer  
   explanation: The book counts Internet Layer as the odd one out here, reading the stack as Physical, Data Link, Network, Transport and Application. Note that in the usual four-layer TCP/IP model the layers are Network Access, Internet, Transport and Application - there it is Physical Layer that is not a TCP/IP layer name.

17. **Which one is a layer 3 (Network Layer) protocol?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486]*  
   (a) UDP  
   (b) DNS  
   (c) TCP  
   (d) IP

   answer: d — IP  
   explanation: IP is the layer 3 (network layer) protocol - it carries the source and destination addresses used for routing. TCP and UDP are layer 4, and DNS is an application protocol.

## Subnetting & IP Addressing (13)





1. **What is the primary function of Network Address Translation (NAT)?** *[Officer (IT) 2026 nipu bhai mcq 465]*  
   (a) Encrypt network traffic  
   (b) Convert private IP addresses into public IP addresses  
   (c) Assign MAC addresses  
   (d) Block viruses

   answer: b — Convert private IP addresses into public IP addresses  
   explanation: NAT rewrites the private IP address of a host into a public one on the way out and back again on the way in, so a whole private LAN can share a few public addresses. It does not encrypt traffic, hand out MAC addresses or block viruses.

2. **Which is a Class A IP Address?** *[Senior Officer (IT) 2026 nipu bhai mcq 465]*  
   (a) 10.25.16.5  
   (b) 172.16.10.1  
   (c) 192.168.1.10  
   (d) 224.0.0.5

   answer: a — 10.25.16.5  
   explanation: Class A runs from 1.0.0.0 to 126.255.255.255, so 10.25.16.5 is Class A. 172.16.10.1 is Class B, 192.168.1.10 is Class C and 224.0.0.5 is Class D, which is reserved for multicast.

3. **Which is a Private IP Address?** *[Senior Officer (IT) 2026 nipu bhai mcq 466]*  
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

5. **What is the broadcast address of 192.168.10.1/26?** *[Senior Officer (IT) 2026 nipu bhai mcq 466]*  
   (a) 192.168.10.0  
   (b) 192.168.10.62  
   (c) 192.168.10.63  
   (d) 192.168.10.255

   answer: c — 192.168.10.63  
   explanation: Given IP Address: 192.168.10.1/26 Subnet mask: 255.255.255.192 Block size: 256 – 192 = 64 Subnet range: 192.168.10.0 – 192.168.10.63 Broadcast: 192.168.10.63

6. **Which is a Class A IP Address?** *[Senior Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) 10.25.16.5  
   (b) 172.16.10.1  
   (c) 192.168.1.10  
   (d) 224.0.0.5

   answer: a — 10.25.16.5  
   explanation: Class A runs from 1.0.0.0 to 126.255.255.255, so 10.25.16.5 is Class A. 172.16.10.1 is Class B, 192.168.1.10 is Class C and 224.0.0.5 is Class D multicast.

7. **Which is a Private IP Address?** *[Senior Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) 8.8.8.8  
   (b) 172.16.5.10  
   (c) 200.1.1.1  
   (d) 150.10.10.5

   answer: b — 172.16.5.10  
   explanation: The private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16, so 172.16.5.10 is private. The other three are public addresses.

8. **What is the broadcast address of 192.168.10.1/26?** *[Senior Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) 192.168.10.0  
   (b) 192.168.10.62  
   (c) 192.168.10.63  
   (d) 192.168.10.255

   answer: c — 192.168.10.63  
   explanation: Given IP Address: 192.168.10.1/26 Subnet mask: 255.255.255.192 Block size: 256 – 192 = 64 Subnet range: 192.168.10.0 – 192.168.10.63 Broadcast: 192.168.10.63

9. **An organization is granted a block; one address is 2.2.2.64/20. The organization needs 10 subnets. What is the subnet prefix length?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 483]*  
   (a) /20  
   (b) /24  
   (c) /23  
   (d) /21

   answer: b — /24  
   explanation: 2.2.2. 64/20 means 20 bits is assigned for network. We need 10 subnets so 10 + 2 =12 next highest power of 2 is 4(2^4=16) , the 4 bits will be borrowed from the host and added to the network portion. So our /20 network bits becomes /24 which represent the mask.

10. **কোনটি Private IP address?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) 192.169.10.10  
   (b) 11.5.10.10  
   (c) 1.1.1.1  
   (d) 172.16.5.3

   answer: d — 172.16.5.3  
   explanation: The private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. 172.16.5.3 falls inside 172.16.0.0/12, while 192.169.10.10, 11.5.10.10 and 1.1.1.1 are all public.

11. **What is not the advantage of IPV6 over IPV4?** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) longer address  
   (b) Classification of traffic  
   (c) More real IP addresses  
   (d) Jumbo Payload

   answer: a — longer address  
   explanation: A longer address is not an advantage in itself; it is simply what IPv6 has, and it makes headers bigger. The real gains are traffic classification with the flow label, a far larger supply of real addresses and jumbo payload support.

12. **Which of the following TCP/IP addresses constitute the loopback address?** *[ICB Assistant Programmer 2017 nipu bhai mcq 486]*  
   (a) 1.1.1.1  
   (b) 255.255.255.255  
   (c) 127.0.0.0  
   (d) 127.0.0.1

   answer: d — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address a host uses to talk to itself; pinging it tests the local TCP/IP stack without touching the network. 127.0.0.0 is the network id of that block, not a usable address.

13. **Which of the following TCP/IP addresses constitute the loopback address?** *[Sonali Bank Ltd. Assistant Programmer 2016 nipu bhai mcq 486]*  
   (a) 1.1.1.1  
   (b) 255.255.255.0  
   (c) 127.0.0.0  
   (d) 127.0.0.1

   answer: d — 127.0.0.1  
   explanation: 127.0.0.1 is the loopback address, which sends traffic straight back to the same host. 127.0.0.0 is only the network id of the reserved 127.0.0.0/8 block.

## Network Devices & Configuration (11)





1. **Which network device connects multiple computers within a Local Area Network (LAN)?** *[Officer (IT) 2026 nipu bhai mcq 441]*  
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

3. **Which command is used to find the MAC (Physical) address of a computer in Windows?** *[Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) ping  
   (b) tracert  
   (c) ipconfig /all  
   (d) nslookup

   answer: c — ipconfig /all  
   explanation: ipconfig /all lists every interface with its physical (MAC) address along with the IP address, mask, gateway and DNS servers. ping tests reachability, tracert shows the route and nslookup queries DNS.

4. **Which network device connects multiple computers within a Local Area Network (LAN)?** *[Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Modem  
   (b) Switch  
   (c) Scanner  
   (d) Printer

   answer: b — Switch  
   explanation: A switch joins many computers inside one LAN and forwards each frame only to the port of the destination MAC address. A modem connects to the ISP line, and a scanner and a printer are end devices.

5. **Which command is used to test connectivity between devices?** *[Senior Officer (IT) 2026 nipu bhai mcq 481]*  
   (a) ipconfig  
   (b) ping  
   (c) tracert  
   (d) nslookup

   answer: b — ping  
   explanation: ping sends ICMP echo requests and waits for replies, which is the simplest way to check whether another device is reachable. ipconfig shows local settings, tracert lists the hops and nslookup queries DNS.

6. **Which is a Layer 2 Device?** *[Senior Officer (IT) 2026 nipu bhai mcq 481]*  
   (a) Router  
   (b) Switch  
   (c) Gateway  
   (d) Repeater

   answer: b — Switch  
   explanation: A switch is a layer 2 (data link) device - it forwards frames by MAC address. A router and a gateway work at layer 3 and above, and a repeater works at layer 1.

7. **Router processes packets at 1 Gbps; if 10 packets (1200 bytes each) arrive at once, queuing delay for the 10th packet (in µs) is:** *[49th BCS nipu bhai mcq 482]*  
   (a) 96  
   (b) 86.4  
   (c) 115.2  
   (d) 120

   answer: b — 86.4  
   explanation: Each 1200-byte packet is 9,600 bits, which at 1 Gbps takes 9.6 microseconds. The 10th packet must wait for the 9 ahead of it: 9 x 9.6 = 86.4 microseconds.

8. **Operates at the network layer and is used to connect different networks?** *[49th BCS nipu bhai mcq 482]*  
   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router  
   explanation: A router works at the network layer and joins different networks, forwarding packets by IP address. A hub and a repeater work at the physical layer and a switch at the data link layer.

9. **A path for carrying signals between a source and a destination is known as -** *[Combined Bank Officer (IT/ICT) 2019 nipu bhai mcq 484]*  
   (a) Router  
   (b) Channel  
   (c) Link  
   (d) Block

   answer: b — Channel  
   explanation: A channel is the path that carries the signal from source to destination. A link is the physical connection, a router forwards packets and a block is a unit of data.

10. **Any hardware or software which is used to connect two devices by enabling them to communicate is classified as** *[Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 484]*  
   (a) analogue modem  
   (b) digital modem  
   (c) analogue interface  
   (d) interface

   answer: d — interface  
   explanation: An interface is any hardware or software that sits between two devices and lets them communicate. A modem is one particular kind of interface, not the general term.

11. **A path for carrying signals between a source and a destination is known as** *[Probashi Kallyan Bank Assistant Programmer 2019 nipu bhai mcq 484]*  
   (a) Router  
   (b) Channel  
   (c) Link  
   (d) Block

   answer: b — Channel  
   explanation: A channel is the path along which the signal travels from source to destination; a link is the physical medium, a router forwards packets and a block is a unit of data.

## Routing Protocols (3)




1. **Which routing protocol uses hop count as a metric?** *[Senior Officer (IT) 2026 nipu bhai mcq 467]*  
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

3. **Which Routing Protocol Uses Hop Count as a Metric?** *[Senior Officer (IT) 2026 nipu bhai mcq 481]*  
   (a) OSPF  
   (b) RIP  
   (c) BGP  
   (d) EIGRP

   answer: b — RIP  
   explanation: RIP uses hop count, the number of routers a packet must cross, and allows at most 15 hops. OSPF uses link cost, BGP uses path attributes and EIGRP uses a composite metric.

## Network Types & Topology (3)




1. **Which one is false with respect to a VLAN?** *[49th BCS nipu bhai mcq 482]*  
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

## Networking Fundamentals & Terminology (3)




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

## Switching Techniques (2)




1. **Which switching technique is used by the Internet?** *[Officer (IT) 2026 nipu bhai mcq 466]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching  
   explanation: The internet uses packet switching: the message is cut into packets that travel independently and are reassembled at the destination. Circuit switching holds a dedicated path for the whole call, as the old telephone network did.

2. **Which switching technique is used by the Internet?** *[Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching  
   explanation: The internet uses packet switching: the data is split into packets that are routed independently and reassembled at the far end. Circuit switching would hold a dedicated path for the whole session.

## Physical Layer & Transmission Media (2)




1. **Which cable is commonly used for analog CCTV cameras?** *[Officer (IT) 2026 nipu bhai mcq 480]*  
   (a) Coaxial Cable  
   (b) Fiber Optic Cable  
   (c) HDMI Cable  
   (d) SATA Cable

   answer: a — Coaxial Cable  
   explanation: Analog CCTV cameras are wired with coaxial cable, which carries the video signal well over long runs. Fiber is used for high-speed data links, HDMI for short display cables and SATA for internal drives.

2. **Which of the following is a guided transmission medium?** *[49th BCS nipu bhai mcq 481]*  
   (a) Radiowave  
   (b) Microwave  
   (c) Coaxial Cable  
   (d) Infrared

   answer: c — Coaxial Cable  
   explanation: Transmission media are of two types: Guided (wired) – signal travels through a physical path Types: i. Twisted pair(frequency 0 to 3.5 khz), ii. Coaxial and iii. Optical fiber cable Unguided (wireless) – signal travels through air Types: i. Radio wave: Unidirectional transmission. example: Radio, TV (frequency 1 khz to 1 Ghz)), ii. Microwave: Omnidirectional transmission example: Cellular network(Frequency 1 Ghz to 100 Ghz), iii. Infrared: Speedy and data transmitted between shorter distance.(Frequency 100 ghz-300 ghz) Therefore, Coaxial Cable is guided.

## IPv6 Addressing (2)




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

## Wireless & Mobile Communication (1)



1. **The type of internet connection might be compared to regular telephone call, in a term of its duration:** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 486]*  
   (a) Baseband  
   (b) Broadband  
   (c) Dial up  
   (d) Satellite

   answer: c — Dial up  
   explanation: A dial-up connection is like an ordinary telephone call: you connect for the length of the session and hang up afterwards, and the line is busy while you are on it. Baseband and broadband describe signalling, not duration.

## Multiplexing & Data Rate (1)

1. **Which of the following is an appropriate description of throughput in a computer system?** *[Senior Officer (IT) 2025 nipu bhai mcq 582]*  
   (a) The time required to complete one process.  
   (b) The number of processes completed in a unit of time.  
   (c) The total CPU time spent per process.  
   (d) The ratio of busy to idle CPU time.

   answer: b — The number of processes completed in a unit of time.  
   explanation: Throughput is the number of processes completed per unit of time. Time for one process is turnaround time, not throughput.
