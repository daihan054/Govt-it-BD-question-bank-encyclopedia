<!-- TOC START -->
**Table of Contents** — 12 subtopics · 87 questions

MCQ **practice questions** for **Computer Networks** — with answers and explanations. These came from no real exam, so they are kept out of `all-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Application Layer Protocols (18)](#application-layer-protocols-18)
- [Subnetting & IP Addressing (18)](#subnetting--ip-addressing-18)
- [Network Devices & Configuration (13)](#network-devices--configuration-13)
- [OSI & TCP-IP Model (11)](#osi--tcp-ip-model-11)
- [Multiplexing & Data Rate (6)](#multiplexing--data-rate-6)
- [Physical Layer & Transmission Media (5)](#physical-layer--transmission-media-5)
- [Switching Techniques (5)](#switching-techniques-5)
- [Networking Fundamentals & Terminology (4)](#networking-fundamentals--terminology-4)
- [Wireless & Mobile Communication (2)](#wireless--mobile-communication-2)
- [Routing Protocols (2)](#routing-protocols-2)
- [Error Detection & Correction (2)](#error-detection--correction-2)
- [Data Transmission & Modes (1)](#data-transmission--modes-1)

<!-- TOC END -->

---

## Application Layer Protocols (18)


1. **The range of port numbers (16-bit) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 0 to 65535  
   (b) 0 to 255  
   (c) 0 to 1023 only  
   (d) 1 to 32767

   answer: a — 0 to 65535
   explanation: Well-known ports are 0 to 1023.

2. **SSH uses port number** *[nipu bhai mcq clouditorg exam]*  
   (a) 21  
   (b) 23  
   (c) 25  
   (d) 22

   answer: d — 22
   explanation: 21 = FTP, 23 = Telnet, 25 = SMTP.

3. **DNS is used to** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) give IP addresses automatically  
   (b) encrypt traffic  
   (c) convert a domain name to an IP address  
   (d) filter packets

   answer: c — convert a domain name to an IP address
   explanation: It is the phonebook of the Internet.

4. **The DNS record that shows the mail server of a domain is** *[nipu bhai mcq clouditorg exam]*  
   (a) A  
   (b) MX  
   (c) NS  
   (d) PTR

   answer: b — MX
   explanation: MX = Mail Exchanger.

5. **The first message sent by a DHCP client is** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Discover  
   (b) Offer  
   (c) Request  
   (d) Acknowledge

   answer: a — Discover
   explanation: DORA = Discover, Offer, Request, Acknowledge.

6. **The DHCP server listens on UDP port** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 53  
   (b) 68  
   (c) 25  
   (d) 67

   answer: d — 67
   explanation: The client uses 68.

7. **A bank employee uses Microsoft Outlook to receive emails. Which protocol downloads emails to the local computer and usually removes them from the mail server?** *[nipu bhai mcq clouditorg exam]*  
   (a) SMTP  
   (b) IMAP  
   (c) POP3  
   (d) SNMP

   answer: c — POP3
   explanation: POP3 downloads emails to the local computer and usually deletes them from the server; IMAP keeps them on the server.

8. **What is the Port number of HTTPS?** *[nipu bhai mcq clouditorg exam]*  
   (a) 21  
   (b) 25  
   (c) 80  
   (d) 443

   answer: d — 443
   explanation: HTTPS uses port 443 (HTTP uses 80).

9. **HTTP stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) Hyper Text Transfer Protocol  
   (b) HighText Transfer Program  
   (c) Hyper Transfer Text Process  
   (d) Hyper Tool Transfer Protocol

   answer: a — Hyper Text Transfer Protocol
   explanation: HTTP = Hyper Text Transfer Protocol.

10. **What is DHCP?** *[nipu bhai mcq clouditorg exam]*  
   (a) Dynamic Host Configuration Protocol  
   (b) Data Host Control Protocol  
   (c) Digital Hypertext Configuration Protocol  
   (d) Dynamic Hardware Communication Protocol

   answer: a — Dynamic Host Configuration Protocol
   explanation: DHCP automatically assigns IP configuration to hosts.

11. **Which protocol is used to send an email over the Internet?** *[nipu bhai mcq clouditorg exam]*  
   (a) FTP  
   (b) SMTP  
   (c) HTTP  
   (d) SNMP

   answer: b — SMTP
   explanation: SMTP is used to send email.

12. **Which of the following does Domain Name to IP mapping?** *[nipu bhai mcq clouditorg exam]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS
   explanation: DNS translates domain names into IP addresses.

13. **Which of the following does the FTP protocol use?** *[nipu bhai mcq clouditorg exam]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP
   explanation: FTP uses TCP (ports 20/21) for reliable file transfer.

14. **What is the default port number of HTTP?** *[nipu bhai mcq clouditorg exam]*  
   (a) 443  
   (b) 21  
   (c) 25  
   (d) 80

   answer: d — 80
   explanation: HTTP uses port 80; HTTPS uses 443.

15. **DNS client is called** *[nipu bhai mcq clouditorg exam]*  
   (a) DNS server  
   (b) DNS Name  
   (c) DNS resolver  
   (d) DNS inquirer

   answer: c — DNS resolver
   explanation: DNS resolver sends queries to DNS servers.

16. **Entire hostname can have maximum** *[nipu bhai mcq clouditorg exam]*  
   (a) 511 characters  
   (b) 255 characters  
   (c) 127 characters  
   (d) 31 characters

   answer: b — 255 characters
   explanation: In DNS a full domain name (hostname) can be at most 255 characters (each label up to 63) (the source key said 511).

17. **Wildcard domain labels begin with** *[nipu bhai mcq clouditorg exam]*  
   (a) .  
   (b) 0

   answer: a — .
   explanation: A wildcard DNS label actually starts with an asterisk (\*.example.com); the options do not include it, and the source key is '.'.

18. **Correct statement about IRC** *[nipu bhai mcq clouditorg exam]*  
   (a) sends messages in virtual time  
   (b) it is an application layer protocol  
   (c) works on proxy model  
   (d) all of these

   answer: b — it is an application layer protocol
   explanation: IRC is an application-layer real-time chat protocol.

## Subnetting & IP Addressing (18)


1. **The default subnet mask of a Class C network is** *[nipu bhai mcq clouditorg exam]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.128

   answer: c — 255.255.255.0
   explanation: Class A = /8, B = /16, C = /24.

2. **The subnet mask for /26 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 255.255.255.128  
   (b) 255.255.255.192  
   (c) 255.255.255.224  
   (d) 255.255.255.240

   answer: b — 255.255.255.192
   explanation: 26 bits = 24 + 2; the last octet = 11000000 = 192.

3. **Usable host addresses in a /24 network are** *[nipu bhai mcq clouditorg exam]*  
   (a) 254  
   (b) 256  
   (c) 255  
   (d) 253

   answer: a — 254
   explanation: 2^8 - 2 = 254 (network and broadcast removed).

4. **Usable host addresses in a /27 network are** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 62  
   (c) 14  
   (d) 30

   answer: d — 30
   explanation: 2^5 - 2 = 30.

5. **You have an IP address of 172.16.13.5 with a 255.255.255.128 subnet mask. What is your class of address, subnet address, and broadcast address?** *[nipu bhai mcq clouditorg exam]*  
   (a) Class A, Subnet 172.16.13.0, Broadcast address 172.16.13.127  
   (b) Class B, Subnet 172.16.13.0, Broadcast address 172.16.13.127  
   (c) Class B, Subnet 172.16.13.0, Broadcast address 172.16.13.255  
   (d) Class B, Subnet 172.16.0.0, Broadcast address 172.16.255.255

   answer: b — Class B, Subnet 172.16.13.0, Broadcast address 172.16.13.127
   explanation: 172.x is Class B; /25 mask gives subnet 172.16.13.0 with broadcast 172.16.13.127.

6. **Default network mask for CLASS B is?** *[nipu bhai mcq clouditorg exam]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.255

   answer: b — 255.255.0.0
   explanation: Class B uses /16 = 255.255.0.0.

7. **What is the primary function of Network Address Translation (NAT)?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Encrypt network traffic  
   (b) Convert private IP addresses into public IP addresses  
   (c) Assign MAC addresses  
   (d) Block viruses

   answer: b — Convert private IP addresses into public IP addresses
   explanation: NAT translates private IP addresses to public IP addresses so many devices can share one public address.

8. **Which is a Class A IP Address?** *[nipu bhai mcq clouditorg exam]*  
   (a) 10.25.16.5  
   (b) 172.16.10.1  
   (c) 192.168.1.10  
   (d) 224.0.0.5

   answer: a — 10.25.16.5
   explanation: Class A addresses start with 1-126, so 10.x.x.x is Class A.

9. **Which is a Private IP Address?** *[nipu bhai mcq clouditorg exam]*  
   (a) 8.8.8.8  
   (b) 172.16.5.10  
   (c) 200.1.1.1  
   (d) 150.10.10.5

   answer: b — 172.16.5.10
   explanation: Private ranges are 10.0.0.0/8, 172.16.0.0-172.31.255.255 and 192.168.0.0/16.

10. **What is the broadcast address of 192.168.10.1/26?** *[nipu bhai mcq clouditorg exam]*  
   (a) 192.168.10.0  
   (b) 192.168.10.62  
   (c) 192.168.10.63  
   (d) 192.168.10.255

   answer: c — 192.168.10.63
   explanation: Subnet mask 255.255.255.192, block size 256 - 192 = 64. Subnet range: 192.168.10.0 - 192.168.10.63, so the broadcast address is 192.168.10.63.

11. **Address block 192.168.16.0/20 contains ______ IP addresses.** *[nipu bhai mcq clouditorg exam]*  
   (a) 1024  
   (b) 4096  
   (c) 2048  
   (d) 65536

   answer: b — 4096
   explanation: 2^(32-20) = 2^12 = 4096 addresses.

12. **The first octet of a Class A IP address ranges from:** *[nipu bhai mcq clouditorg exam]*  
   (a) 192 to 223  
   (b) 128 to 191  
   (c) 1 to 126  
   (d) 224 to 239

   answer: c — 1 to 126
   explanation: Class A addresses start with 1-126 (127 is reserved for loopback).

13. **What is the broadcast address of 192.168.5.70/26?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 192.168.5.126  
   (b) 192.168.5.127  
   (c) 192.168.5.63  
   (d) 192.168.5.255

   answer: b — 192.168.5.127  
   explanation: /26 gives blocks of 64; 70 lies in 64-127, so the broadcast address is 192.168.5.127.

14. **How many usable host addresses are there in a /28 network?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 15  
   (b) 30  
   (c) 16  
   (d) 14

   answer: d — 14  
   explanation: 2^4 - 2 = 14.

15. **What is the broadcast address of 172.20.130.45/21?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 172.20.131.255  
   (b) 172.20.130.255  
   (c) 172.20.143.255  
   (d) 172.20.135.255

   answer: d — 172.20.135.255  
   explanation: /21 gives blocks of 8 in the third octet: 128-135, so the broadcast is 172.20.135.255.

16. **The number of usable host addresses in a /22 network is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 1024  
   (b) 1022  
   (c) 2046  
   (d) 510

   answer: b — 1022  
   explanation: 2^10 - 2 = 1022.

17. **What is the network address of 10.5.77.200/18?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 10.5.0.0  
   (b) 10.5.64.0  
   (c) 10.5.77.0  
   (d) 10.5.128.0

   answer: b — 10.5.64.0  
   explanation: /18 gives blocks of 64 in the third octet; 77 lies in 64-127.

18. **The maximum number of usable hosts in a Class B network (no subnetting) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 65534  
   (b) 16382  
   (c) 254  
   (d) 65536

   answer: a — 65534  
   explanation: 2^16 - 2 = 65534.

## Network Devices & Configuration (13)


1. **The device that connects different networks and forwards packets using IP addresses is a** *[nipu bhai mcq clouditorg exam]*  
   (a) hub  
   (b) router  
   (c) repeater  
   (d) switch

   answer: b — router
   explanation: Router works at the Network layer.

2. **A switch forwards frames using the** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) MAC address table  
   (b) IP routing table only  
   (c) DNS cache  
   (d) port number list

   answer: a — MAC address table
   explanation: Switch works at the Data Link layer.

3. **Which device sends incoming data to all of its ports?** *[nipu bhai mcq clouditorg exam]*  
   (a) switch  
   (b) router  
   (c) firewall  
   (d) hub

   answer: d — hub
   explanation: A hub is a simple Layer 1 device.

4. **Which of the following devices takes data sent from one network device and forwards it to the destination node based on MAC address?** *[nipu bhai mcq clouditorg exam]*  
   (a) Modem  
   (b) Switch  
   (c) Hub  
   (d) Gateway

   answer: b — Switch
   explanation: A switch forwards frames using MAC addresses.

5. **Which command is used to find the MAC (Physical) address of a computer in Windows?** *[nipu bhai mcq clouditorg exam]*  
   (a) ping  
   (b) tracert  
   (c) ipconfig /all  
   (d) nslookup

   answer: c — ipconfig /all
   explanation: ipconfig /all shows the physical (MAC) address along with other network details.

6. **Which network device connects multiple computers within a Local Area Network (LAN)?** *[nipu bhai mcq clouditorg exam]*  
   (a) Modem  
   (b) Switch  
   (c) Scanner  
   (d) Printer

   answer: b — Switch
   explanation: A switch connects multiple devices in a LAN.

7. **Which command is used to test connectivity between devices?** *[nipu bhai mcq clouditorg exam]*  
   (a) ipconfig  
   (b) ping  
   (c) tracert  
   (d) nslookup

   answer: b — ping
   explanation: ping sends ICMP echo requests to test connectivity.

8. **Which is a Layer 2 Device?** *[nipu bhai mcq clouditorg exam]*  
   (a) Router  
   (b) Switch  
   (c) Gateway  
   (d) Repeater

   answer: b — Switch
   explanation: A switch works at the Data Link layer (Layer 2).

9. **Which device operates at the network layer and is used to connect different networks?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router
   explanation: A router connects different networks at the Network layer.

10. **Which is true about ping command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Ping stands for Packet Internet Generator  
   (b) checks port-level connectivity  
   (c) summarizes packet loss and round-trip delay between two IP endpoints  
   (d) activates RARP protocol

   answer: c — summarizes packet loss and round-trip delay between two IP endpoints
   explanation: ping reports latency and packet loss statistics.

11. **Second name of proxy server is** *[nipu bhai mcq clouditorg exam]*  
   (a) Proxy tools  
   (b) Application proxy  
   (c) Application-level gateway  
   (d) All of these

   answer: c — Application-level gateway
   explanation: Proxy server is commonly called application-level gateway.

12. **Which utility uses TTL to elicit ICMP errors?** *[nipu bhai mcq clouditorg exam]*  
   (a) Ping  
   (b) Route  
   (c) Traceroute  
   (d) Ifconfig

   answer: c — Traceroute
   explanation: traceroute sends packets with increasing TTL values.

13. **Which is not a networking device?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Switch  
   (c) Bridge  
   (d) None of these

   answer: d — None of these
   explanation: Hub, switch, and bridge are all networking devices.

## OSI & TCP-IP Model (11)


1. **How many layers are there in the OSI model?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 7  
   (b) 4  
   (c) 5  
   (d) 6

   answer: a — 7
   explanation: Physical, Data link, Network, Transport, Session, Presentation, Application.

2. **IP addressing and routing work in the** *[nipu bhai mcq clouditorg exam]*  
   (a) Data link layer  
   (b) Transport layer  
   (c) Session layer  
   (d) Network layer

   answer: d — Network layer
   explanation: Layer 3 handles logical addressing and routing.

3. **Encryption, compression and data format translation are done in the** *[nipu bhai mcq clouditorg exam]*  
   (a) Session layer  
   (b) Transport layer  
   (c) Presentation layer  
   (d) Application layer

   answer: c — Presentation layer
   explanation: Layer 6 = Presentation.

4. **The data unit (PDU) of the Data Link layer is called a** *[nipu bhai mcq clouditorg exam]*  
   (a) packet  
   (b) frame  
   (c) segment  
   (d) bit

   answer: b — frame
   explanation: Network = packet, Transport = segment, Data link = frame, Physical = bit.

5. **Which transport layer protocol operates in a connection-oriented, connection-based, reliable, real-time streaming environment, typically associated with live communications?** *[nipu bhai mcq clouditorg exam]*  
   (a) Transmission Control Protocol (TCP)  
   (b) User Datagram Protocol (UDP)  
   (c) Internet Control Message Protocol (ICMP)  
   (d) Address Resolution Protocol (ARP)

   answer: a — Transmission Control Protocol (TCP)
   explanation: TCP is the connection-oriented, reliable transport protocol; it delivers ordered data streams.

6. **Routing is performed at which layer of the OSI model?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Physical Layer  
   (b) Data Link Layer  
   (c) Network Layer  
   (d) Transport Layer

   answer: c — Network Layer
   explanation: Routing uses IP addresses at the Network layer (Layer 3).

7. **The ______ layer of the TCP/IP model is responsible for port binding.** *[nipu bhai mcq clouditorg exam]*  
   (a) Application  
   (b) Internet  
   (c) Transport  
   (d) Network

   answer: c — Transport
   explanation: Port numbers are handled by the Transport layer.

8. **The ______ OSI layer establishes, manages and terminates logical connections between applications.** *[nipu bhai mcq clouditorg exam]*  
   (a) Transport  
   (b) Network  
   (c) Session  
   (d) Data link

   answer: c — Session
   explanation: The Session layer controls dialogues (sessions) between applications.

9. **UDP is a ______ protocol.** *[nipu bhai mcq clouditorg exam]*  
   (a) Connection-less  
   (b) Connection-oriented  
   (c) Application layer  
   (d) Network access layer

   answer: a — Connection-less
   explanation: UDP is a connection-less transport protocol.

10. **HTTP protocol works on which layer?** *[nipu bhai mcq clouditorg exam]*  
   (a) Physical  
   (b) Data-link  
   (c) Application  
   (d) None of these

   answer: c — Application
   explanation: HTTP is an application-layer protocol.

11. **Destination port size in UDP is** *[nipu bhai mcq clouditorg exam]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 20 bits  
   (d) 32 bits

   answer: b — 16 bits
   explanation: UDP source/destination ports are 16-bit fields.

## Multiplexing & Data Rate (6)


1. **Router processes packets at 1 Gbps; if 10 packets (1200 bytes each) arrive at once, queuing delay for the 10th packet (in µs) is:** *[nipu bhai mcq clouditorg exam]*  
   (a) 96  
   (b) 86.4  
   (c) 115.2  
   (d) 120

   answer: b — 86.4
   explanation: Each packet takes 1200 x 8 / 10^9 s = 9.6 µs. The 10th packet waits for 9 packets: 9 x 9.6 = 86.4 µs.

2. **Correct statement about DWDM** *[nipu bhai mcq clouditorg exam]*  
   (a) It can transmit data at very high speeds  
   (b) It can transmit very slow speeds  
   (c) DWSM stands for digital wave division multiplexing  
   (d) None of these

   answer: a — It can transmit data at very high speeds
   explanation: DWDM supports high-capacity optical transmission.

3. **Stop-and-wait: transmission time 2 ms, one-way propagation delay 10 ms. The link utilisation is approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 8.3%  
   (b) 20%  
   (c) 16.7%  
   (d) 9.09%

   answer: d — 9.09%  
   explanation: U = Tt/(Tt + 2Tp) = 2/(2 + 20) ≈ 9.09%.

4. **The maximum sender window size in Go-Back-N with 5-bit sequence numbers is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 32  
   (b) 16  
   (c) 15  
   (d) 31

   answer: d — 31  
   explanation: Go-Back-N window ≤ 2^k - 1 = 31.

5. **A router transmits at 1 Gbps. Eight 1500-byte packets arrive at once. The queuing delay of the 8th packet is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 72 µs  
   (b) 96 µs  
   (c) 84 µs  
   (d) 12 µs

   answer: c — 84 µs  
   explanation: Each packet takes 12,000 bits / 10⁹ = 12 µs; the 8th waits for 7 packets: 7 x 12 = 84 µs.

6. **Propagation delay of a 2000 km link with signal speed 2 x 10⁸ m/s is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 20 ms  
   (b) 1 ms  
   (c) 100 ms  
   (d) 10 ms

   answer: d — 10 ms  
   explanation: Delay = distance / speed = 2 x 10⁶ / 2 x 10⁸ = 0.01 s = 10 ms.

## Physical Layer & Transmission Media (5)


1. **Which cable is commonly used for analog CCTV cameras?** *[nipu bhai mcq clouditorg exam]*  
   (a) Coaxial Cable  
   (b) Fiber Optic Cable  
   (c) HDMI Cable  
   (d) SATA Cable

   answer: a — Coaxial Cable
   explanation: Analog CCTV cameras commonly use coaxial cable.

2. **Which of the following is a guided transmission medium?** *[nipu bhai mcq clouditorg exam]*  
   (a) Radiowave  
   (b) Microwave  
   (c) Coaxial Cable  
   (d) Infrared

   answer: c — Coaxial Cable
   explanation: Guided media use a physical path such as coaxial cable; the others are wireless.

3. **Maximum data transfer rate of optical fiber wire (given options)** *[nipu bhai mcq clouditorg exam]*  
   (a) 50 kbps  
   (b) 1000 kbps  
   (c) 1000 Mbps  
   (d) None of these

   answer: c — 1000 Mbps
   explanation: Among the options, optical fiber's data rate is at least 1000 Mbps (1 Gbps); in reality it can be much higher.

4. **SONET stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) Signal Operation Network  
   (b) Synchronous Optical Network  
   (c) System Optical Network  
   (d) Signal Optical Network

   answer: b — Synchronous Optical Network
   explanation: SONET means Synchronous Optical Network.

5. **Maximum length of STP wire is** *[nipu bhai mcq clouditorg exam]*  
   (a) 20 ft  
   (b) 50 ft  
   (c) 50 meters  
   (d) 100 meters

   answer: d — 100 meters
   explanation: Typical Ethernet twisted-pair limit is 100 meters.

## Switching Techniques (5)


1. **ATM networks are?** *[nipu bhai mcq clouditorg exam]*  
   (a) connectionless  
   (b) Connection oriented  
   (c) Interconnected  
   (d) All of the mentioned

   answer: b — Connection oriented
   explanation: ATM sets up virtual circuits before sending cells, so it is connection oriented.

2. **Which switching technique is used by the Internet?** *[nipu bhai mcq clouditorg exam]*  
   (a) Circuit Switching  
   (b) Packet Switching  
   (c) Message Switching  
   (d) Bus Switching

   answer: b — Packet Switching
   explanation: The Internet is a packet-switched network.

3. **In which switching method message is divided into small packets?** *[nipu bhai mcq clouditorg exam]*  
   (a) Message switching  
   (b) Packet switching  
   (c) Virtual switching  
   (d) None of these

   answer: b — Packet switching
   explanation: Packet switching sends data in packets.

4. **Which switching method creates point-to-point physical connection?** *[nipu bhai mcq clouditorg exam]*  
   (a) Message switching  
   (b) Packet switching  
   (c) Circuit switching  
   (d) None of these

   answer: c — Circuit switching
   explanation: Circuit switching sets up a dedicated physical path (point-to-point) between two ends before communication; message switching is store-and-forward (the source key said Message switching).

5. **POTS network works on principle of** *[nipu bhai mcq clouditorg exam]*  
   (a) Telephone switching  
   (b) Proxy server  
   (c) File system  
   (d) Circuit system

   answer: d — Circuit system
   explanation: POTS is based on circuit-switched communication. In two-port network, second port is used as

## Networking Fundamentals & Terminology (4)


1. **The server that stores the Active Directory database and checks logins is the** *[nipu bhai mcq clouditorg exam]*  
   (a) Print server  
   (b) DHCP relay  
   (c) Domain Controller  
   (d) Web proxy

   answer: c — Domain Controller
   explanation: It uses Kerberos and LDAP.

2. **What is the internet?** *[nipu bhai mcq clouditorg exam]*  
   (a) A network of interconnected local area networks  
   (b) A collection of unrelated computers  
   (c) Interconnection of wide area networks  
   (d) A single network

   answer: a — A network of interconnected local area networks
   explanation: The Internet is a global network of interconnected networks (the source key said C).

3. **MAC Address কয় bit?** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 48  
   (c) 64  
   (d) 128

   answer: b — 48
   explanation: MAC address length is 48 bits.

4. **Which server allows LAN users to share data?** *[nipu bhai mcq clouditorg exam]*  
   (a) Data server  
   (b) Point server  
   (c) File server  
   (d) Communication server

   answer: c — File server
   explanation: File server provides shared file/data services.

## Wireless & Mobile Communication (2)


1. **Which of the following is a type of wireless communication?** *[nipu bhai mcq clouditorg exam]*  
   (a) LAN  
   (b) WAN  
   (c) PAN  
   (d) All of the mentioned

   answer: d — All of the mentioned
   explanation: WLAN, WWAN and WPAN are all wireless network types.

2. **Which modulation scheme is used by Bluetooth?** *[nipu bhai mcq clouditorg exam]*  
   (a) GFSK  
   (b) DQPSK  
   (c) BPSK  
   (d) MSK

   answer: a — GFSK
   explanation: Basic-rate Bluetooth uses Gaussian frequency-shift keying (GFSK).

## Routing Protocols (2)


1. **Which Routing Protocol Uses Hop Count as a Metric?** *[nipu bhai mcq clouditorg exam]*  
   (a) OSPF  
   (b) RIP  
   (c) BGP  
   (d) EIGRP

   answer: b — RIP
   explanation: RIP uses hop count (maximum 15) as its metric.

2. **During IP forwarding by router, which header field is updated?** *[nipu bhai mcq clouditorg exam]*  
   (a) Repeater  
   (b) Source address  
   (c) Destination address  
   (d) Checksum

   answer: d — Checksum
   explanation: TTL changes and header checksum is recalculated.

## Error Detection & Correction (2)


1. **Which statement is true about error detection techniques?** *[nipu bhai mcq clouditorg exam]*  
   (a) CRC can detect and correct errors  
   (b) Error detection cannot be used on simplex links  
   (c) Hamming code can detect up to 3-bit errors  
   (d) All of these

   answer: d — All of these
   explanation: The key given is All of these, but CRC only detects errors (it cannot correct them) and Hamming code (d=3) detects up to 2-bit errors, so the question looks flawed.

2. **Minimum number of parity bits needed in a Hamming code for 7 data bits is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 5  
   (b) 3  
   (c) 4  
   (d) 7

   answer: c — 4  
   explanation: 2^r ≥ m + r + 1: r = 3 gives 8 ≥ 11 (no), r = 4 gives 16 ≥ 12 (yes).

## Data Transmission & Modes (1)


1. **Maximum efficiency of slotted aloha at G=1 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 36.8  
   (b) 35.8  
   (c) 35.5  
   (d) 37.8

   answer: a — 36.8
   explanation: Efficiency is 1/e = 0.368 = 36.8%.
