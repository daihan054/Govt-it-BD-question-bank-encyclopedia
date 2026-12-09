<!-- TOC START -->
**Table of Contents** — 4 subtopics · 7 questions

MCQ **previous-year questions** for **Computer Networks**, transcribed from the Nipu bhai book (pages 440-465) - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Network Devices & Configuration (2)](#network-devices--configuration-2)
- [Application Layer Protocols (2)](#application-layer-protocols-2)
- [Subnetting & IP Addressing (2)](#subnetting--ip-addressing-2)
- [OSI & TCP-IP Model (1)](#osi--tcp-ip-model-1)

<!-- TOC END -->

---

## Network Devices & Configuration (2)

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

## Application Layer Protocols (2)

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

## Subnetting & IP Addressing (2)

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

## OSI & TCP-IP Model (1)

1. **Which of the following pairs is an example of transport layer protocols of the OSI model?** *[BPSC Assistant Maintenance Engineer 2022 nipu bhai mcq 445]*  
   (a) IP, ICMP  
   (b) ARP, IP  
   (c) TCP, IP  
   (d) UDP, TCP

   answer: d — UDP, TCP  
   explanation: TCP and UDP are the two transport layer protocols. IP and ICMP belong to the network layer, and ARP maps an IP address to a MAC address, so every other pair mixes in a non-transport protocol.
