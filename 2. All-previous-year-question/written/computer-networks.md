<!-- TOC START -->
**Table of Contents** — 33 subtopics · 649 questions

- [Subnetting & IP Addressing (137)](#subnetting--ip-addressing-137)
  - [Subnetting & CIDR Calculations (95)](#subnetting--cidr-calculations-95)
  - [IP Address Classes & Public/Private Ranges (29)](#ip-address-classes--publicprivate-ranges-29)
  - [IP Addressing Fundamentals & Special Addresses (13)](#ip-addressing-fundamentals--special-addresses-13)
- [OSI & TCP/IP Reference Model (61)](#osi--tcpip-reference-model-61)
  - [OSI Model (32)](#osi-model-32)
  - [TCP/IP Model (12)](#tcpip-model-12)
  - [OSI vs TCP/IP Comparison (8)](#osi-vs-tcpip-comparison-8)
  - [Off-topic / Misplaced Content (5)](#off-topic--misplaced-content-5)
  - [Networking Protocols & PDU Concepts (4)](#networking-protocols--pdu-concepts-4)
- [Networking Fundamentals & Terminology (36)](#networking-fundamentals--terminology-36)
- [Application Layer Protocols & Troubleshooting (DNS, DHCP, HTTPS) (34)](#application-layer-protocols--troubleshooting-dns-dhcp-https-34)
- [Networking Devices (28)](#networking-devices-28)
  - [Networking Devices (Hub, Switch, Router, Bridge, Gateway) (23)](#networking-devices-hub-switch-router-bridge-gateway-23)
  - [Off-topic / Misplaced (4)](#off-topic--misplaced-4)
  - [Network Topology (1)](#network-topology-1)
- [Wireless Networks & IoT (mmWave) (27)](#wireless-networks--iot-mmwave-27)
- [Transport Layer (TCP & UDP) (24)](#transport-layer-tcp--udp-24)
- [Routing Protocols & Route Configuration (24)](#routing-protocols--route-configuration-24)
  - [Routing Protocols & Route Configuration (23)](#routing-protocols--route-configuration-23)
  - [Off-topic Math Problem (1)](#off-topic-math-problem-1)
- [Physical Layer & Transmission Media (Cables & Wiring) (24)](#physical-layer--transmission-media-cables--wiring-24)
  - [Physical Layer & Transmission Media (18)](#physical-layer--transmission-media-18)
  - [Off-topic / Misplaced (6)](#off-topic--misplaced-6)
- [Multiplexing & Bandwidth (22)](#multiplexing--bandwidth-22)
  - [Multiplexing & Bandwidth Calculations (21)](#multiplexing--bandwidth-calculations-21)
  - [Off-topic Math Problem (1)](#off-topic-math-problem-1-1)
- [Communication System & Transmission Modes (22)](#communication-system--transmission-modes-22)
- [Network Address Translation (NAT) (19)](#network-address-translation-nat-19)
  - [NAT & PAT (15)](#nat--pat-15)
  - [Off-topic (English/GK/math) (4)](#off-topic-englishgkmath-4)
- [Data Rate & Channel Capacity (Nyquist, Shannon) (19)](#data-rate--channel-capacity-nyquist-shannon-19)
- [Error Detection & Data Communication (CRC, Throughput) (18)](#error-detection--data-communication-crc-throughput-18)
- [IPv6 Addressing (18)](#ipv6-addressing-18)
- [Flow Control & Data Link Layer (Stop-and-Wait) (18)](#flow-control--data-link-layer-stop-and-wait-18)
- [Network Topologies (16)](#network-topologies-16)
- [Email Architecture & Protocols (SMTP, POP3, IMAP) (15)](#email-architecture--protocols-smtp-pop3-imap-15)
- [Physical Layer & Optical Fiber (Attenuation & Power Budget) (14)](#physical-layer--optical-fiber-attenuation--power-budget-14)
- [Digital Modulation & Signal Processing (BPSK, QPSK) (12)](#digital-modulation--signal-processing-bpsk-qpsk-12)
- [Network Services (DHCP, NAT) (11)](#network-services-dhcp-nat-11)
- [Pulse Code Modulation (PCM) & Signal Processing (7)](#pulse-code-modulation-pcm--signal-processing-7)
- [Application Layer & Well-Known Port Numbers (6)](#application-layer--well-known-port-numbers-6)
- [Switching Techniques (Circuit vs Packet Switching) (6)](#switching-techniques-circuit-vs-packet-switching-6)
- [WAN Technologies (SONET/SDH, ATM, WDM) (6)](#wan-technologies-sonetsdh-atm-wdm-6)
- [Network Layer (Packet Fragmentation & Tunneling) (6)](#network-layer-packet-fragmentation--tunneling-6)
- [Satellite Communication (4)](#satellite-communication-4)
- [Address Resolution (ARP & RARP) (4)](#address-resolution-arp--rarp-4)
- [Analog Modulation & Radio Receivers (3)](#analog-modulation--radio-receivers-3)
- [Spread Spectrum & Multiple Access (CDMA, FHSS, DSSS) (3)](#spread-spectrum--multiple-access-cdma-fhss-dsss-3)
- [Line Coding & Digital Encoding (2)](#line-coding--digital-encoding-2)
- [VLANs & Subnetting Comparison (2)](#vlans--subnetting-comparison-2)
- [High Availability & Redundancy Protocols (VRRP, HSRP) (1)](#high-availability--redundancy-protocols-vrrp-hsrp-1)

<!-- TOC END -->

---

# Subnetting & IP Addressing (137)

## Subnetting & CIDR Calculations (95)

### 1. Divide the network 192.168.10.0/24 into four equal-sized subnets and determine the following for each subnet: *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*
   - Network address
   - Subnet mask
   - Usable host
   - Broadcast address

### 2. Given the network 192.168.0.0/24, divide it into 4 equal subnets. For each subnet, find the Network Address, Subnet Mask, Usable IP Range, and Broadcast Address. *[Combined Bank Assistant Network Engineer 16-10-2026]*

### 3. Design a VLSM subnet scheme for network 10.100.0.0/22 to accommodate subnets for 250 hosts, 120 hosts, and 50 hosts. State the CIDR notation, subnet mask, network address, broadcast address, and usable IP range for each subnet. *[Combined Bank Assistant Network Engineer 16-10-2026]*

### 4. Given the base network address 192.168.10.0/24, perform Variable Length Subnet Masking (VLSM) to accommodate the following host requirements. Determine the network address and subnet mask for each subnet. *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

| Subnet | Required Hosts |
|---|---|
| A | 25 |
| B | 22 |
| C | 8 |
| D | 2 |
| E | 2 |

### 5. Network Address, Broadcast Address, Subnet Mask and Usable Host IP Range of: 10.0.0.0/30, 192.168.0.0/23, 172.16.1.0/24. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

### 6. An organization has been assigned the IPv4 network address 192.168.1.0/24. As part of the network deployment, the network administrator is required to divide the address space into four equal-sized subnets to support different departments. Determine the Network Address, Subnet Mask (both CIDR and dotted-decimal notation). *[Officer (IT) 31 Jul 2026 bscs 01 (ET: N/A)]*

### 7. An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for both subnets. [SO IT 25-07-2026]

### 8. What is subnetting? For the network 192.168.1.0/22, how many usable host addresses does it have? *[NPCBL Sub-Assistant Engineer (Cyber Security Analyst) 11.07.2026 (ET: N/A)]*

### 9. A /22 network is to be divided into five subnets for five departments with host requirements of 250, 250, 125, 120, and 60. Determine the network address, subnet mask, and usable host range for each subnet. *[ICB Securities Trading Company Limited Assistant Programmer 27.06.2026 debug it (ET: N/A)]*

### 10. A bank has the network block 192.168.10.0/24. The IT manager wants to divide this into 4 equal subnets. *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*
(a) How many bits do you need to borrow to make 4 subnets?
(b) What is the new Subnet Mask in dotted-decimal format?
(c) Write down the Network Address, the First Usable IP, and the Broadcast Address for the second subnet created. Show your calculation.

### 11. Subnetting logic requires precise binary calculation. A network engineer is tasked with dividing the internal network 192.168.10.0/24 into exactly 4 equal subnets for four different bank branches. Show the mathematical calculation to determine how many bits must be borrowed to create 4 subnets, and state the new Subnet Mask in both CIDR notation and decimal format. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

### 12. What is the maximum number of valid hosts in a network? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 13. Given IP address 10.2.3.20/22 find the Total valid Host address in this IP? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 14. Given IP address 10.0.0.100 and Subnet mask 255.255.240.0 which is network address? *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 CMPCT 1449 (ET: N/A)]*

### 15. Given IP address 192.168.0.0/28, determine Network address, Broadcast address, First usable IP, Last usable IP. *[BCC Assistant Network Engineer 18.10.2025 CMPCT 1441 (ET: BCC)]*

### 16. Calculate the Network address, Broadcast address, Minimum host address, and Maximum host address of the following IP: 192.168.111.165/28 *[BCC Assistant Programmer/Technical Writer/Assistant Network Engineer 18.10.2025 BTBX 239]*

### 17. Subnet mask & Total host calculation. *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

### 18. Given an IP address 192.168.111.169/28. Then Determine the (i) Network address (ii) Broadcast address (iii) First usable Host (iv) Last usable Host. *[BBA Assistant Maintenance Engineer 12.07.2025 CMPCT 1431 (ET: BUET)]*

### 19. Given the network 245.248.128.0/20, divide the address space among three departments as follows:
   **(a) Manager: half of the address space.**
   **(b) HR: one-quarter of the address space.**
   **(c) Admin: the remaining one-quarter.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 CMPCT 1437 (ET: BUET)]*

   **For each department, determine:**
   **(i) The network block (in CIDR notation).**
   **(ii) The IP address valid range.**
   **(iii) The number of valid hosts.** *[Dhaka WASA Assistant Maintenance Engineer (Network) 04.07.2025 CMPCT 1438 (ET: BUET)]*

### 20. Given IP address 10.10.0.0/16, you have divide the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP addresses of third subnet. *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1362 (ET: BUET)], [DPDC Junior Assistant Manager (JAM) 27.06.2025 CMPCT 1440 (ET: BUET)]*

### 21. Given IP address 10.10.0.0/16, you have divided the network into eight equal subnets. Find the subnet mask in dotted decimal and CIDR notation. Also find the first and last usable IP address of the third subnet. *[DPDC Junior Assistant Manager 27.06.2025 BTBX 83 (ET: BUET)]*

### 22. Find out the network address and Broadcast address of the address: 192.168.0.0/28 *[DESCO Sub-Assistant Engineer 20.06.2025 CMPCT 1360 (ET: BUET)]*

### 23. (a) A network has been assigned to the IP address 200.1.2.0/24 It has 3 subnets. Determine the following for each subnet: *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 71 (ET: BPSC)]*
(i) Total number of IP addresses (ii) Range of usable IP addresses (iii) Network address (iv) Direct broadcast address (v) Limited broadcast address.

### 24. (a) A network has been assigned the IP address 200.1.2.0/24. It has 3 subnets. Determine the following for each subnet: *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1352 (ET: N/A)]*
 * **(i) Total number of IP addresses**
 * **(ii) Range of usable IP addresses**
 * **(iii) Network address**
 * **(iv) Direct broadcast address**
 * **(v) Limited broadcast address.**

### 25. The IP address of a device in a network is 172.16.128.123/22. Answer the following questions: *[BPSC (Ministry of Food) Network/Website Manager (ICT) 21.05.2025 CMPCT 1343 (ET: N/A)]*
   * **i) What is the network address?**
   * **ii) What is the subnet mask for the given network?**
   * **iii) What is the broadcast address?**
   * **iv) What is the maximum number of devices this network can connect?**
   * **v) What is the IP address of the first host device in the network?**

### 26. Find the network address, subnet mask, broadcast address, and usable host IP range for the following IP address: 192.9.205.31/16. *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1339 (ET: N/A)]*

### 27. (a) An organization wants to divide its LAN IP address 192.168.0.0/24 into 4 subnets according to buildings. The buildings IP address creiteria are given below.

| Building block | Hosts need |
|---|---|
| A | 110 |
| B | 50 |
| C | 20 |
| D | 8 |

**Calculate the network and broadcast address of this network for each building block.** *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1443 (ET: N/A)]*

### 28. What is the CIDR Prefixes exactly represents the range of IP addresses 10.12.2.0 to 10.12.3.255? *[BCIC Assistant Programmer 14.02.2025 CMPCT 1328 (ET: BUET)]*

### 29. (a) Given 4 Network interface in a table and find which of the following network is on which network. *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 CMPCT 433 (ET: BUET)]*

### 30. Given a (slash) /26 based network address. Find Subnet mask, broadcast address, number of host, Number of valid host and number of subnet. *[BKSP Assistant Programmer 13.07.2024 CMPCT 1459 (ET: N/A)]*

### 31. Given IP Address: 192.168.5.154/27, Calculate a) Network Address b) First valid host c) Last valid host d) Broadcast address e) Subnet mask *[NSDA Assistant Maintenance Engineer 11.05.2024 CMPCT 383 (ET: N/A)]*

### 32. Given IP address 192.168.1.50, Subnet Mask: 255.255.255.240. Find the valid IP range. Also find Network address and Broadcast address. *[NWPGCL Assistant Manager (ICT) 12.01.2024 CMPCT 292 (ET: BUET)], [BTCL Assistant Manager (Technical) 2023 CMPCT 594 (ET: BUET)], [BPDB Assistant Engineer (CSE) 10.05.2024 CMPCT 389 (ET: BUET)], [BIWTA Assistant Engineer (CSE) 24.02.2023 CMPCT 456 (ET: BUET)]*

### 33. Given an IP address: 212.15.180.0/24 and wants to divide into 16 subnet. *[Financial Reporting Council Bangladesh Assistant Programmer 10.05.2024 CMPCT 401 (ET: FRCB)]*
a) What will be the subnet mask and how many hosts belongs to every subnet. b) What is the first and last address of first and last subnet address?

### 34. Given the IP address 192.2.1.0/24 *[BR-Powergen Assistant Engineer 29.03.2024 BTBX 386-387 (ET: BUET)]*
(i) Design subnets for each of the 5 floors in a building. Determine the IP address and IP address range for each subnet. Provide a brief explanation for your subnetting choices. (ii) What is the usable host of the IP address 20.20.20.20/20?

### 35. Given IP address 192.168. 2.0/ 24; Determine to network address and broadcast address. *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 405 (ET: N/A)]*

### 36. Given a Sub net mask 255.255.255.240 and IP address 192.168.1.50. Then find the network address, usable host range and broadcast address. *[North-West Power Generation Company Limited Assistant Manager (ICT) 24.02.2024 BTBX 372 (ET: BUET)]*

### 37. A device in a network has an IP Address 172.16.128.120/25. Based on this information answer the following: [5 marks] *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 335 (ET: BPSC)]*
(i) What is the network address for this network? (ii) What is the maximum number of devices can be connected with this network?

### 38. 6.10 An organization is granted the IPv4 network block 14.24.74.0/24 and needs to segment it into two subnets: Subnet A (requires 120 addresses) and Subnet B (requires 60 addresses). Allocating sequentially from the requirement first to maximize remaining address space, state only the Network Address (with its CIDR mask) and the Broadcast Address for both subnets. *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

### 39. What do you mean by Subnet and Subnet Mask? The network address of 172.16.0.0/19 provides how many subnets and hosts? What is the function of OSPF? *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 536 (ET: MIST)]*

### 40. (b) Find out the default mask, network address and broadcast address of the classful IPv4 address: 172.16.99.45 *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 480 (ET: N/A)]*

### 41. An IP address subnet mask is 255.255.255.224 which is the subnet address in this block? *[Sheikh Hasina National Institute of Youth Development Instructor ICT 20.05.2023 CMPCT 507 (ET: N/A)]*

### 42. In HR department have 12 IP enable devices are available in our office and have a big IP block 172.16.5.0/24. To consider your HR department find a suitable IP block than also answer the following question.
   **i. Subnet mask; ii. Number of usable IP address; iii. First and last IP Address of that block iv. Broadcast IP address** *[Ministry of Land Assistant Maintenance Engineer 2023 CMPCT 596 (ET: N/A)]*

### 43. Given IP: 168.20.96.63, Subnet mask: 255.255.192.0 Find network address, broadcast address and number of host. *[Petrobangla Assistant Manager (IT) 16.09.2022 CMPCT 712 (ET: BUET)]*

### 44. What is subnet mask? Given IP address 192.168.0.0/29 find 10^{\text{th}} and 22^{\text{th}} subnet first host address and last host address. *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 701 (ET: BUET)]*

### 45. Identify the class, network IP address, direct broadcast address and limited broadcast address of the following IP address: (i) 1.2.3.4 (ii) 130.1.2.3 (iii) 220.15.1.10 (iv) 200.1.10.100 *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 637 (ET: N/A)]*

### 46. What is the subnet mask in 10.2.1.3/22 network? *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 637 (ET: N/A)]*

### 47. Given IP Address: 192.168.5.154/26, Calculate network address and subnet mask. *[NSDA Assistant Programmer 04.03.2022 CMPCT 657 (ET: N/A)]*

### 48. Which subnet mask would be appropriate for address range to submit for up to LANs, with each LAN contains 5 to 26 hosts? *[NSDA Assistant Maintenance Engineer 04.03.2022 CMPCT 659 (ET: N/A)]*

### 49. Given IP Address: 192.168.19.24/29, find out the following IP Class & type, Number of Host, Network address, Broadcast address, Wildcard, and Subnet mask. *[NSDA Assistant Maintenance Engineer 04.03.2022 CMPCT 659 (ET: N/A)]*

### 50. Find network address, subnet mask, broadcast address and IP host range of 192.168.100.128/26 *[GTCL Assistant Engineer (CSE) 2022 CMPCT 685 (ET: BUET)]*

### 51. An IP address is: 172.162.100.25/27, Find out the following: (a) Network Address (b) IP class (c) Subnet mask (d) Broadcast address (e) Hosts per subnet *[IDRA Assistant Network Administrator 2022 CMPCT 727 (ET: N/A)]*

### 52. A network IP address is 172.16.236.92/27. Find out the: (a) Subnet mask (b) Network Address (c) Broadcast Address *[NWPGCL Junior Assistant Manager (IT) 2022 CMPCT 731 (ET: N/A)]*

### 53. Given IP address 172.3.16.156/23 and find out the following answer: (i) Network address (ii) Subnet mask (iii) Number of host *[BOF Assistant Programmer 2022 CMPCT 733 (ET: MIST)]*

### 54. (a) What is the subnet mask of 10.2.1.3/26 and What is the usable number of IP address on network that has a 26 mask? *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 886 (ET: N/A)]*

### 55. What is the range of class C IPv4 address? Suppose, Class C network has four subnets. How many usable PC needed each subnet? *[BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 875-876 (ET: BUET)]*

### 56. Find Network address, Valid Host, Subnet mask and Broadcast address from 172.16.128.120/25. *[APSCL Assistant Engineer (ICT/MIS) 12.11.2021 CMPCT 867 (ET: BUET)]*

### 57. A network address is given 172.18.10.0/23, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 843-844 (ET: N/A)]*

### 58. A network address is given 172.168.0.0/28, divide this network address into 4 subnets and find every subnet address, start address, subnet mask, broadcast address etc. *[RAKUB Maintenance Engineer (PO) 05.10.2021 CMPCT 856 (ET: N/A)]*

### 59. In a “Class A” network total 20 subnets are needed with maximum 260 hosts per subnets. Can 255.255.255.0 subnet mask be used in this? *[PGCB Assistant Engineer (CSE) 30.09.2021 CMPCT 862 (ET: BUET)]*

### 60. Answer the following: (i) 192.168.10.2/28, Find subnet mask. (ii) 192.168.10.2/28, Find Network Address. (iii) 192.168.10.2/28, Find IP Address of the first host? (iv) 192.168.10.2/28, Find IP Address of the last host? (v) 192.168.10.2/28, Find Broadcast Address. *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*

### 61. Answer the following: (i) 192.168.10.0/23, How many usable address? (ii) 192.168.10.0/23, Find subnet mask. (iii) 192.168.10.0/23, Find Broadcast Address. (iv) 192.168.10.0/23, What is last usable host? *[BTCL Assistant Manager (Technical) 2021 CMPCT 764 (ET: BUET)]*

### 62. (ii) CIDR কী? 192.168.100.9/26 IP address থেকে (a) Total subnets (b) Block size (c) Valid Hosts (d) Total hosts বের করুন। *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 788 (ET: N/A)]*

### 63. (a) What is the usable number of host IP addresses available on a network that has a /26 mask? Write down the subset mask of this network. Write down the first and the last IP address that can be assigned to host PCs if the network address is 192.168.30.128/26. What address should be used for broadcast purpose in this Network? *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 801-802 (ET: N/A)]*

### 64. 172.168.128.0/20 এর Broadcast Address বের কর এবং কতগুলো Computer (Host) Connect করা যাবে? *[NESCO Junior Assistant Manager (ICT) 2021 CMPCT 913 (ET: BUET)]*

### 65. Suppose a network with IP address 192.16.0.0 is divided into 2 subnets, find number of hosts per subnet. Also for the first subnet, find- (i) First Subnet address (ii) First host address (iii) Last host address (iv) Broadcast address *[BAUST Assistant Programmer 2021 CMPCT 919 (ET: N/A)]*

### 66. Find the Subnet mask from the following IP: 192.168.3.0/22 *[BOF Assistant Engineer (EEE/ME/CSE) 2021 CMPCT 922 (ET: N/A)]*

### 67. VLSM Subnetting. Given an IP address, 192.168.0.0/20 For creating 4 subnets department of A, B, C, D with 2000, 1000, 6000 and 8000 hosts, find out every department first and last IP address. Also write the subnet mask of q.x.y.z/notation. *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 927 (ET: CTI)]*

### 68. You are given a IP address 172.16.20.0/25 have four subnets. For each department find the following information. (CSE, EEE, IPE, PME) *[NRCC Assistant Programmer 2021 CMPCT 931 (ET: N/A)]*

### 69. Using the IP address 192.168.10.0/23 find out- (i) Subnet/First address (ii) Last Address (iii) Subnet mask *[SGFL Assistant General Engineer 2021 CMPCT 936 (ET: BUET)]*

### 70. Consider the IP address 10.20.30.0/25 now answer the below question: (i) What is the subnet mask of the above IP address? (ii) How many host per subnet have? (iii) What is the Broadcast address of this 10.20.30.0/3 IP address? *[Janata Bank Assistant System Administrator 2021 CMPCT 938 (ET: N/A)]*

### 71. ২. 192.168.10.0/28 এর জন্য সাবনেট মাস্ক হবে কোনটি? *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 941 (ET: N/A)]*

### 72. A IP Address is: 172.16.128.120/25 now answers the following questions: (i) What is the network address of this IP? (ii) What is the subnet mask? (iii) What is the broadcast address? (iv) How many connection is possible in this network? *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 975 (ET: BUET)]*

### 73. (a) A IP address is 172.20.0.0/27. How many subnets and hosts per subnet? *[National University Assistant Programmer 2020 CMPCT 977 (ET: DU)]*

### 74. Given IP address 172.16.128.120/25 what is the subnet mask, network address, broadcast address and total usable host in this network? *[NACTAR Assistant Instructor (ICT) 2020 CMPCT 991 (ET: N/A)], [46th BCS Computer Science (971) (ET: BPSC)]*

### 75. Given IP address is 172.168.10.0/24, administrator wants to create 32 subnets, then find out sub netmask, number of address of each subnet, first and last address of subnet 1, first and last address of subnet 32. *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1012 (ET: DU)], [Janata Bank Ltd. Assistant Network Engineer (SO) 2020 (ET: N/A)]*

### 76. Given IP Address 180.79.35.5/24, Find the (i) Network address (ii) Broadcast address (iii) Subnet mask (iv) Total valid host (v) IP address class *[PGCB Sub-Assistant Engineer (CSE) 2020 CMPCT 1043 (ET: BUET)]*

### 77. (b) Find subnet of 172.16.2.1/22 which will be applicable for your office room having 50 and 23 PCs. Also find the first and last usable ip addresses along with board cast address. *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1141 (ET: N/A)]*

### 78. Find the subnet and host number of 255.255.240.0 *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1160 (ET: BUET)]*

### 79. Find subnet mask and number of host on each subnet mask at a class B IP address is 172.16.2.1/23. *[Palli Sanchay Bank Assistant Programmer 2018 CMPCT 1168 (ET: N/A)]*

### 80. Find Network Address, Broadcast Address, Net mask, valid host of the IP address is: 192.16.13.0/30 *[NESCO Assistant Manager (MIS & ICT) 2018 CMPCT 1176-1177 (ET: N/A)]*

### 81. Given an IP address is 240.133.10.20/8 Find out network address, number of host and subnet mask. *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1192 (ET: N/A)]*

### 82. Calculate subnet mask and network address from the given IP address 192.168.5.44/26. *[Jiban Bima Corporation Assistant Programmer 2018 CMPCT 1212 (ET: N/A)]*

### 83. How many subnets and hosts per subnet can you get from the network 172.20.0.0/27? *[Bangladesh Bank Assistant Maintenance Engineer 2017 CMPCT 1226 (ET: N/A)]*

### 84. A block address is granted to a small organization. If one of the addresses is 205.16.37.39/28, what is the first and last address of the block? *[Multiple Ministry Assistant Programmer 2017 CMPCT 1230 (ET: N/A)]*

### 85. Given an IP address 10.2.3.20/22, Find out the number of host and subnet mask. *[BTCL Assistant Manager (Technical) 2017 CMPCT 1254 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*

**Briefly explain what is meant by NAT. how can NAT help in IP address depletion?** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 42 (ET: BRiCM)]*

**Find Network Address, Broadcast Address, Net mask, valid host of the IP: 192.16.13.0/30.** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 42 (ET: BRiCM)]*

### 86. Subnet the class C IP address 195.1.1.0 So that you have at least 2 subnets each subnet must have room for 48 hosts. What are the two possible subnet masks? *[BTCL Assistant Engineer (CSE) 10.01.2017]*

### 87. An ISP has been assigned the networks 192.168.0.0/24, 192.168.1.0/24, 192.168.2.0/24, and 192.168.3.0/24. To reduce routing table entries, the network engineer decides to use CIDR-based route aggregation. Determine the supernet address and explain how supernetting improves routing efficiency. *[Combined Bank Assistant Database Administrator 08.05.2026]*

### 88. Differentiate between IPv4 and IPv6. Given the IP address 192.168.10.0/24, calculate. Number of subnets if borrowed bits = 3 and hosts per subnet. *[Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

### 89. Given IP address 192.168.1.0 and divided four subnets in equal size: A) find the new subnet mask (CIDR) B) find out first usable host address of subnetting *[Sonali Bank Assistant Database Administrator 09.01.2026]*

### 90. Given an IP address 10.10.250.0/24. Find total number of computer connected in a network and list of network ID *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*

### 91. Using this IP 172.16.16.137/22 find the answer of the following question. *[Combined Bank Senior Officer (IT) 31.01.2022]*

i. Subnet Mask
ii. Block Size.
iii. Network Address
iv. Broadcast Address
v. Total valid Host.

### 92. A Classless IP Address is: 105.38.89.230/20. Find out the answer of the following question. *[Combined 3 Bank AE (IT)/ AHME/ SO 24.12.2021 (ET: ANZA)]*

(i) What is Net id and Host id?
(ii) What is network address and broadcast address?
(ii) What is network size?
(iv) If this classless IP address is used to classfull IP address what will be the class?

### 93. 2. (b) Consider the IPv4 address 172.16.68.230, the original subnet mask 255.255.0.0, and new subnet mask 255.255.240.0. Using those parameters, determine the following: *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

   (i) Number of subnets that will be created
   (ii) Number of hosts per subnet
   (iii)Broadcast address in the network of the current IP address.(6 marks)

### 94. 5(a) You are assigned to a subnet 199.2.1.0/24. You have to assign subnets into five floors each. Now determine the range of ip address with a subnet? *[BR-Powergen Assistant Engineer 29.03.2024 (ET: BUET)]*

### 95. 5(b) 20.20.2.1/20 how many possible host in this ip address ? *[BR-Powergen Assistant Engineer 29.03.2024 (ET: BUET)]*

## IP Address Classes & Public/Private Ranges (29)

### 1. (a) IP address এবং MAC/MU এর পার্থক্য লেখ।
   (b) Classfull এবং Classless IP address এর মধ্যে পার্থক্য লেখ।
   (c) 11000001 00001001 00001010 00010101 এই IP এর Class লিখ। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

### 2. Which is Class C Default Subnet Mask? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 3. Write down the private IP address rang for class B? *[BCC Assistant Programmer 18.10.2025 CMPCT 1442 (ET: BCC)]*

### 4. Write range of private IP address Class A, B and C. *[BCC Assistant Network Engineer 18.10.2025 CMPCT 1441 (ET: BCC)]*

### 5. Write down the Private IP address ranges of Class A, Class B, and Class C. *[BCC Assistant Programmer/Technical Writer/Assistant Network Engineer 18.10.2025 BTBX 240]*

### 6. What are the private IP Ranges for the following IP classes? Class A, Class B and Class C *[BBA Assistant Maintenance Engineer 12.07.2025 CMPCT 1431 (ET: BUET)]*

### 7. Check the valid IP address from the following table. *[BREB Assistant Programmer (AP) 21.02.2025 CMPCT 1335 (ET: N/A)]*

### 8. (b) What is a subnet? What benefits will you get using subnets for this office? *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 324 (ET: BIBM)]*

### 9. Write down the Public and Private IPv4 address for Class A, Class B and Class C. *[NSDA Assistant Maintenance Engineer 11.05.2024 CMPCT 384 (ET: N/A)]*

### 10. Write Class A private IP range. *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

### 11. Mention the public and private address ranges of IPv4 for class A, class B and class C. *[NSDA Assistant Programmer 10.03.2024 BTBX 378 (ET: NSDA)]*

### 12. What is the primary motivation for classful IP address to classless IP addressing? *[Sonali Bank PLC Assistant Database Administrator 23.02.2024 CMPCT 316 (ET: N/A)]*

### 13. (খ) Classful এবং Classless IP address এর পার্থক্য কী? নিচের IP গুলোর Class নির্ণয় করুন। *[Passport Office Assistant Programmer 2024 (ET: N/A)]*
i) 00000001 00001011 00001011 11101111
ii) 211.10.15.4

### 14. Write down the basic differences of the following:
   **(i) Public vs Private IP address** *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 534 (ET: MIST)]*

### 15. Convert the decimal IP address 192.168.101.5 into binary IP address. Fill-up the following in tabular form: *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 539 (ET: MIST)]*
| Address Class | First Octet Decimal Range | Example of IP Address (IPA) | Network ID of IPA | Host ID of IPA |
|---|---|---|---|---|
| Class A |  |  |  |  |
| Class B |  |  |  |  |
| Class C |  |  |  |  |

### 16. What is IP address? Explain the necessity of IP address in network? *[Pubali Bank Limited Hardware Engineer 18.03.2023 CMPCT 564 (ET: N/A)]*

### 17. What is private IP range class A, B and C with maximum host of each class? *[BREB Assistant Programmer 18.02.2023 CMPCT 470 (ET: N/A)]*

### 18. What is subnet mask? Why it is used? *[Mongla Port Authority Assistant Programmer 2023 CMPCT 573 (ET: N/A)]*

### 19. What is the range of IPv4 address class A, B and C? *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 699 (ET: BUET)]*

### 20. What is default subnet mask? *[BARC Data Entry Officer 10.09.2022 CMPCT 702 (ET: N/A)]*

### 21. In IPv4 show the network address and host address range of class A, B and C. *[NSDA Assistant Programmer 04.03.2022 CMPCT 656 (ET: N/A)]*

### 22. Mention the maximum number of networks and hosts used in Class A, B and C networks. *[NSDA Assistant Maintenance Engineer 04.03.2022 CMPCT 659 (ET: N/A)]*

### 23. What is Public and Private IP? *[IDRA Assistant Network Administrator 2022 CMPCT 728 (ET: N/A)]*

### 24. ৯. ক্লাস C এর ডিফল্ট সাবনেট মাস্ক কত? *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 941 (ET: N/A)]*

### 25. What is private IP? List the class B private IP. *[Bangladesh Television Assistant Programmer 2019 CMPCT 1066 (ET: N/A)]*

### 26. Identify the IP address: (i) 192.168.1.1 (ii) 1.1.191.168 *[DESCO Sub-Assistant Engineer (CSE) 2019 CMPCT 1119 (ET: BUET)]*

### 27. Write 3 private IP address range. *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1160 (ET: BUET)]*

### 28. Explain why subnet mask is used? *[Multiple Ministry Assistant Programmer 2017 CMPCT 1232-1233 (ET: N/A)]*

### 29. 6. (c) An MAC address is stated a 183.125.67.13; what do you understand by this address. 4 marks *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

## IP Addressing Fundamentals & Special Addresses (13)

### 1. Complete the following table by identifying the source IP address and destination IP address of each packet (P1-P5) based on the network diagram. *[BPDB Assistant Engineer (CSE) 09.10.2026 (ET: N/A)]*

```
                                      [PC] 192.168.0.18
                                            |
                                       Process 4
                                            v
   [PC] 192.168.0.10 --- Process 1 --> [Switch] 192.168.0.15
                     <-- Process 5 ---       |
                                       Process 2
                                            v
                                    (Server) 192.168.0.17
                                            |
                                       Process 3
                                            v
                                      [PC] 192.168.0.19
```

### 2. Mapping between MAC to IP address? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 3. How many bits are in a MAC address? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 4. Write Command for check LAN connecte? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1462 (ET: N/A)]*

### 5. Local loopback address কি? কোন কমান্ড ব্যবহার করে কানেক্টিভিটি টেস্ট করা হয়? *[BTCL - Junior Assistant Manager ( Technical) 05.04.2024 CMPCT 383 (ET: BUET)]*

### 6. How many bits need to identify an IP address in IPv4? *[BARI Assistant Maintenance Engineer 26.08.2022 CMPCT 702 (ET: N/A)]*

### 7. Select the correct answer: (i) Which cannot IP address 172.16.28.0/16- (a) .0 (b) .1 (c) .255 (d) All (ii) Which at the follow Dynamically Assign Protocol? (a) DHCP (b) ARP (c) ICMP (d) TCP (iii) Which one is Private IP address? (a) 10.10.10.10 (b) 172.172.172.172 (c) 192.192.192.192 (d) All (iv) SSH Protocol port number is _____. (v) Which is the name of Symmetric key encryption algorithm? (a) AES (b) 3DES (c) Re4 (d) None *[Titas Gas Assistant Engineer (CSE) 2021 CMPCT 824 (ET: BUET)]*

### 8. Define IP 127.0.0.1, what is localhost? *[BMA Signal Assistant Engineer (Computer) 2021 CMPCT 932 (ET: BUET)]*

### 9. What is static IP Address and dynamic IP Address? *[BMA Signal Assistant Engineer (Computer) 2021 CMPCT 932 (ET: BUET)]*

### 10. ১১. নিচের কোনটি লুপ ব্যাক আইপি এড্রেস? *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 941 (ET: N/A)]*

### 11. (c) What is loopback address of a computer? *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1143 (ET: N/A)]*

### 12. Define the states of the DNS (Domain Name System). How does DNS resolve a domain name into an IP address? *[Senior Officer (IT) 17.10.2015 BTBX 224-225]*

### 13. What is Subnet mask and Localhost IP address? *[The Security Printing Corporation (Bangladesh) Ltd. Sub Assistant Maintenance Engineer 15.01.2022]*

# OSI & TCP/IP Reference Model (61)

## OSI Model (32)

### 1. Explain the OSI reference model and the functions of its seven layers. *[Combined bank Assistant Programmer / Senior Officer (Assistant Programmer) 31-10-2026]*

### 2. Draw and explain the 7 layers of the OSI Model. *[Combined Bank Assistant Network Engineer 16-10-2026]*

### 3. OSI মডেলের ৭টি স্তরের কাজ কি? এই সমগ্র স্তরগুলোর ভূমিকা কি? *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

### 4. (b) Name the OSI layers and give one example of a cyber threat at any tree of those layers. *[NPCBL Sub-Assistant Engineer (Cyber Security Analyst) 11.07.2026 (ET: N/A)]*

### 5. What is the OSI model? Explain the functions of each layer with examples. *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

### 6. Mention the layers of the OSI Model and the function of each layer. *[Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)]*

### 7. How many Layers of OSI? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1450 (ET: N/A)]*

### 8. রাউটার OSI এর কোন লেয়ারে থাকে? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1450 (ET: N/A)]*

### 9. Write bottom to top OSI reference Model. *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 CMPCT 1449 (ET: N/A)]*

### 10. Write the name of OSI layers. *[NSDA Assistant Maintenance Engineer 11.05.2024 CMPCT 384 (ET: N/A)]*

### 11. Write the name of OSI layers protocol for every layers. *[NSDA Assistant Maintenance Engineer 11.05.2024 CMPCT 384 (ET: N/A)]*

### 12. Write down the OSI model. *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 404 (ET: N/A)]*

### 13. Which layer is used to link the network support layers and user support layers? *[BCC Assistant Programmer 11.11.2023 CMPCT 547 (ET: N/A)]*

### 14. What is the number for the Network layer and the support layer? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

### 15. (c) Write the all layers of OSI model. *[BARC Programmer 04.08.2023 CMPCT 598 (ET: N/A)]*

### 16. (a) List down the layers of OSI model in top-down manner. *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 480 (ET: N/A)]*

### 17. What is OSI Model? Write all layer name sequence should be top to bottom or bottom to top. *[DESCO Assistant Engineer 20.05.2023 CMPCT 581 (ET: DESCO)]*

### 18. In order to prevent that the company decided to add end to end encryption techniques which layer of the OSI model is suitable to work in considering parameters like development time, software maintainability and development cost, Give reasons for your concepts. *[Bangladesh Bank Assistant Programmer 03.02.2023 CMPCT 438 (ET: BIBM)]*

### 19. (a) What is OSI model? Explain how two computers can exchange information using the OSI model. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 694 (ET: N/A)]*

### 20. What is OSI model? Write different layers of OSI model. *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 699 (ET: BUET)]*

### 21. What is OSI model? Write down the name of OSI model layer. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 837 (ET: N/A)]*

### 22. (খ) Computer network এর OSI 7-Layer গুলো উদাহরণসহ লিখুন। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 767 (ET: N/A)]*

### 23. Computer Network এ OSI Model এর Layer কয়টি? *[BPSC Computer Operator 2021 CMPCT 781 (ET: N/A)]*

### 24. OSI Model এর কাজ কী? এর লেয়ারসমূহ কী কী? *[BTRC Sub-Assistant Director (Technical) 2021 CMPCT 811 (ET: IBA)]*

### 25. Write down the functionality of OSI model. *[Combined 4 Banks Assistant Programmer 2020 CMPCT 1007-1008 (ET: DU)]*

### 26. OSI Model এর Layer গুলো বর্ণনা করুন। *[BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1019 (ET: N/A)]*

### 27. (ক) OSI Model (Layer) এর সাতটি Layer কী কী? প্রথম দুটি সংক্ষেপে বর্ণনা করুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1097-1098 (ET: N/A)]*

### 28. Describe the OSI layers. Draw a diagram to show the hierarchy when the data is transmitted or received. *[Combined Bank Senior Officer (IT/ICT) 2019 CMPCT 1114 (ET: DU)]*

### 29. OSI model এর layer গুলোর নাম লিখ। *[NPCBL Junior Technical Engineer 2019 CMPCT 1148 (ET: BUET)], [Gas Transmission Company Limited Sub Assistant Engineer (CSE) 26.11.2021 (ET: BUET)]*

### 30. What is OSI model? Which layers are important for data transfer and user interaction? *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1189 (ET: N/A)]*

### 31. Name OSI layer that transmitted bit stream to frames. *[NWPGCL Assistant Engineer (CSE) 2018 CMPCT 1213-1214 (ET: N/A)]*

### 32. OSI model এর চারটি ধাপ লিখুন । *[Jalalabad Gas Transmission and Distribution System Ltd Sub Assistant Engineer (Computer) 17.09.2021 (ET: BUET)]*

## TCP/IP Model (12)

### 1. In the TCP/IP model, how is data known in the different layers? *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)]*

### 2. (b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1352 (ET: N/A)]*

### 3. (b) Explain the TCP/IP protocol switch layers. *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1444 (ET: N/A)]*

### 4. How many TCP/IP layer? Write its Layer name? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

### 5. Tabular representation of TCP/IP layer, functions of each layer, Associate protocols, device, and software in each layer. Different types of network firewalls. Explain NGFW compared to traditional firewall. *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 CMPCT 301 (ET: BIBM)]*

### 6. Explain TCP/IP model and its protocol and device. *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 404 (ET: N/A)]*

### 7. What is TCP/IP model? Briefly explain TCP/IP model. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 837 (ET: N/A)], [EGCB Sub-Divisional Engineer (ICT) 28.01.2023 CMPCT 563 (ET: BUET)], [46th BCS Computer Science (971) (ET: BPSC)]*

### 8. TCP/IP model এর Layer গুলোর কাজ লিখুন। *[DESCO Sub-Assistant Engineer (CSE) 16.09.2022 CMPCT 698 (ET: DPI)]*

### 9. TCP/IP protocol suite -এর বিভিন্ন স্তরের নাম লিখুন? HTTPs কী? এর ব্যবহারের প্রয়োজনীয়তা সংক্ষেপে বর্ণনা করুন? *[41th BCS 2021 CMPCT 882 (ET: N/A)]*

### 10. বর্তমানে Hybrid network model জনপ্রিয় একটি মডেল। এই মডেলের পাঁচটি Layer হচ্ছে, Application, Transport, Physical, Data link and Network Layer। এদের কাজ দেওয়া আছে বামপাশের কলামে, ডানপাশের কলামে কাজ অনুসারে Layer গুলোর নাম লিখুন। *[DPDC ( Technical part) Junior Assistant Manager (ICT) 2020 CMPCT 975-976 (ET: BUET)]*

### 11. TCP/IP মডেলের Layers সমূহের কাজ সংক্ষেপে লিখুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1042-1043 (ET: DPI)]*

### 12. (খ) TCP/IP প্রোটোকল কী কাজ করে তা বর্ণনা করুন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1098 (ET: N/A)]*

## OSI vs TCP/IP Comparison (8)

### 1. Differentiate between OSI Model and TCP/IP Model. Draw the diagram of 4 Layers of TCP/IP Model including the main function of each layer and related protocols. List some basic functions performed at MAC layer. *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 530 (ET: MIST)]*

### 2. Difference between OSI model and TCP/IP model. Relation between Data, Segment, Packet and Bit in OSI model. *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 510 (ET: MIST)]*

### 3. What is the difference between DOD and OSI model? *[DESCO Assistant Engineer (CSE) 10.09.2022 CMPCT 700 (ET: BUET)]*

### 4. What is OSI and TCP/IP model and briefly explain? *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 870-872 (ET: N/A)]*

### 5. (d) What do you mean by network protocol? Compare TCP/IP protocol suite and OSI reference model. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1028 (ET: N/A)]*

### 6. How many layers are used in OSI and TCP/IP model? Draw the layer. *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1152 (ET: KUET)]*

### 7. Explain: ISO, OSI and TCP/IP model with figure. *[ICT Ministry Assistant Programmer 2017 CMPCT 1241-1242 (ET: N/A)]*

**Explain Functionality of OSI reference model.** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 40 (ET: BRiCM)]*

### 8. What is OSI model? Describe briefly about OSI model layer? Difference between OSI and TCP IP layer? *[The Security Printing Corporation (Bangladesh) Ltd. Sub Assistant Maintenance Engineer 15.01.2022]*

## Off-topic / Misplaced Content (5)

### 1. Add suitable prepositions (২টি বাক্য দেওয়া হয়). *[BCC Assistant Programmer/Technical Writer/Assistant Network Engineer 18.10.2025 BTBX 238]*

### 2. (b) Given following values: *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 70 (ET: BPSC)]*
True Positive (TP) = 560 True Negative (TN) = 330 False Positive (FP) = 60 False Negative (FN) = 50 Calculate the following: (i) Accuracy (ii) Precision (iii) Recall (iv) F1 Score

### 3. Preposition: *[NSDA Programmer 10.03.2024 BTBX 376 (ET: NSDA)]*

### 4. Given a positive integer N, return the \\text\{N\}^\\text\{th\} row of Pascal's triangle. (Pascal's triangle is a triangular array of the binomial coefficients formed by summing up the elements or previous row. *[ICB Standard Aptitude Test (SAT) Assistant Programmer 01.01.2024 BTBX 324 (ET: FBS, DU)]*

### 5. Write a Java class named BankAccount having the following: Private fields: account_name, account_number, balance (encapsulation), Methods: deposit(), withdraw(), display(). Show code with access control and method implementation. *[Senior Officer (IT) 17.10.2015 BTBX 226-228]*

## Networking Protocols & PDU Concepts (4)

### 1. Fill up the following protocol table by work at which layer? *[BPDB Assistant Engineer (CSE) 24.02.2023 CMPCT 452 (ET: BUET)]*
| Protocol Name | Layer |
|---|---|
| Carrier-Sense Multiple Access (CSMA) |  |
| Open Shortest Path First (OSPF) |  |
| Transmission Control Protocol (TCP) |  |
| Routing Information Protocol (RIP) |  |
| User datagram protocol (UDP) |  |

### 2. What is PDU? *[BARC Data Entry Officer 10.09.2022 CMPCT 702 (ET: N/A)]*

### 3. Which layer data packet receive port from sender to destination? (a) Data link layer (b) Network layer (c) Transport layer (d) None *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*

### 4. Give answer of the following question: *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1161 (ET: BUET)]*
   a) IP address converted into physical address \_\_\_\_\_\_\_\_?
   b) Name are converted into domain name \_\_\_\_\_\_\_\_?
   c) Mail is transferred between various devices using \_\_\_\_\_\_\_\_ protocol.
   d) Data link layer responsible for convert IP address into \_\_\_\_\_\_\_\_?
   e) HTTP service provides using which protocol \_\_\_\_\_\_\_\_?

# Networking Fundamentals & Terminology (36)

## 1. Define Computer Network. Describe different types of Computer Networks. *[Senior Officer (IT) (Job ID: 10225) 22.05.2026 (ET: N/A)]*

## 2. (ক) IP address এবং MAC Address- এর মাঝে তুলনা করুন। *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

## 3. (ক) সংজ্ঞা লিখুন: (i) Propagation delay, (ii) Transmission delay. *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

## 4. (b) Define following terms: (i) Bandwidth (ii) Latency (iii) MAC Address (iv) IP address *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 491 (ET: N/A)]*

## 5. Write short note: Network, Protocol, link, gateway, Node. *[BREB Assistant Programmer 18.02.2023 CMPCT 470 (ET: N/A)]*

## 6. (ক) সংজ্ঞা লিখুন: WWW, URL, HTTP, IP Address, Router. *[Software Assistant Programmer 13.10.2022 CMPCT 708 (ET: N/A)]*

## 7. What is Interface protocol? *[BARC Data Entry Officer 10.09.2022 CMPCT 703 (ET: N/A)]*

## 8. Write short note: (i) web server (ii) ISP (iii) Router (iv) Search Engine *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 680 (ET: N/A)]*

## 9. Define networking and Internetworking. What are the different types of network? Explain in details. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 672 (ET: N/A)]*

## 10. What is computer network? *[CAAB Assistant Programmer (AP) 2022 CMPCT 726 (ET: N/A)]*

## 11. What is SDN? *[IDRA Assistant Network Administrator 2022 CMPCT 727 (ET: N/A)]*

## 12. How to works networks? *[IDRA Assistant Network Administrator 2022 CMPCT 727 (ET: N/A)]*

## 13. Name of the Following figure: *[NWPGCL Assistant Engineer (IT) 03.12.2021 CMPCT 880 (ET: BUET)]*
   Broadcast
   Unicast
   Multicast

## 14. If you have a company of two branch in the same city and they are connected. Which connection is used between then? (a) LAN (b) MAN (c) WAN (d) NONE *[BCC Assistant Programmer 12.02.2021 CMPCT 811 (ET: BUET)]*

## 15. (খ) Address গুলির সংক্ষিপ্ত বর্ণনা দিন। (i) Port Number (ii) IP অ্যাড্রেস (iii) MAC অ্যাড্রেস। *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 775 (ET: N/A)]*

## 16. (i) নিচের MAC Address গুলো কোন ধরনের বের করুন। (a) 4C:23:10:4A:1A:2A (b) 45:24:56:2B:24:12 (c) FF:FF:FF:FF:FF:FF *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 788 (ET: N/A)]*

## 17. Short Question: a) What are the protocol for connectionless and connection oriented? b) Why UTP cable are twisted? c) What are the main requirement of optical fiber splicing? d) Why use subnet mask? e) What the major difference between multicast and broadcast? *[BPDB Assistant Engineer (CSE) 2021 CMPCT 816 (ET: BUET)]*

## 18. (i) Computer network কী? বিভিন্ন প্রকার Computer network সম্পর্কে আলোচনা করুন। *[BPSC Assistant Network Engineer 2020 CMPCT 955-956 (ET: N/A)]*

## 19. What is difference between MAC Address and IP Address? *[BPSC Assistant Maintenance Engineer (CSE) 2020 CMPCT 1018-1019 (ET: N/A)]*

## 20. (b) List the factors that affect the performance of a network. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1027 (ET: N/A)]*

## 21. (a) Write a brief history of the internet. How to access to the internet? *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1028-1029 (ET: N/A)]*

## 22. (b) Define computer network. Sate some merits and demerits of a computer network. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1029 (ET: N/A)]*

## 23. b) Two IP address map to same Ethernet address. Will both of them receive packets? *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1033 (ET: BUET)]*

## 24. Write short note: Node, Backbone, Router and Gateway. *[Bangladesh Bank Assistant Maintenance Engineer 2019 CMPCT 1049 (ET: BUET)]*

## 25. (খ) Public and Private Network-এর মধ্যে পার্থক্য লিখুন? IP address কী? *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1073 (ET: N/A)]*

## 26. What is MAC address? *[BREB Assistant Hardware & Network Engineer 2019 CMPCT 1124 (ET: BREB)]*

## 27. (a) To setup a network among the computers of your office which type of network and network features will you prefer? Justify your choice? *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1140-1141 (ET: N/A)]*

## 28. (b) Suppose, your office needs to setup a network which can uses for internet purpose only? What will be your steps to setup that network in terms of: *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1144 (ET: N/A)]*

## 29. What is an access network? Briefly describe the available access network. *[BTRC Assistant Director (Technical) 2019 CMPCT 1147 (ET: N/A)]*

## 30. Explain the terms Domains, Bandwidth, Broadcast and Multicast. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1232 (ET: N/A)]*

## 31. Differentiate between Intranet and Extranet. *[Bangladesh Bank Assistant Maintenance Engineer 2016 CMPCT 1264 (ET: N/A)]*

## 32. a) Briefly discuss what a computer network means. *[Ministry of Finance Programmer 2013 CMPCT 1272 (ET: N/A)]*

## 33. সার্চ ইঞ্জিন কী? উদাহরণসহ লিখুন। *[BPSC Assistant Programmer 08-12-2026]*

## 34. Describe Internet Exchange (IX) national and international level data communication function. *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

## 35. 5 (a) For each of the following pairs of terms, explain them: (i) DNS and ARP (ii) IPv4 address and MAC address 4 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 36. Which network is suitable for approximately 100 km coverage? (MAN, WAN, PAN) *[BKKB Assistant Programmer 21.08.2026]*

# Application Layer Protocols & Troubleshooting (DNS, DHCP, HTTPS) (34)

## 1. A bank branch can communicate with its local network devices but cannot connect to the central server. Identify the possible causes of the problem and suggest appropriate troubleshooting steps to resolve it. *[Combined Bank Assistant Engineer (IT) 28.11.2026 (ET: CTI)]*

## 2. A system can successfully ping the public DNS IP 8.8.8.8, but cannot access web domains by name (e.g., website URL). What is the exact DNS/network issue, and how would you diagnose and resolve it step-by-step? *[Combined Bank Assistant Network Engineer 16-10-2026]*

## 3. [http://BSCPL.bd.gov](http://BSCPL.bd.gov) is connected to multiple international ISPs, and users can successfully access other websites, but they are unable to access the [http://BSCPL.bd.gov](http://BSCPL.bd.gov) website. The network uses essential services such as DNS, DHCP, and HTTPS, each performing different functions in the communication process. Identify the roles of DNS, DHCP, and HTTPS, determine which component or configuration could be responsible for this site-specific failure, and explain the possible causes and troubleshooting steps. [BSCCPL AME 21-08-2026 (BUET)]

## 4. A corporate network pool experiences exhaustion due to a high volume of transient guest devices. What lease duration parameters adjustment resolves this? *[RAKUB Assistant Network Engineer 05-06-2026]*

## 5. Which protocol is used by the ping tools? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

## 6. Which server can be used to dinamically assign IP address to the PCs is a LAN? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1452 (ET: N/A)]*

## 7. Write down the DNS function. *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 CMPCT 1449 (ET: N/A)]*

## 8. What is DHCP? *[BCC Assistant Network Engineer 18.10.2025 CMPCT 1441 (ET: BCC)]*

## 9. Why does the Domain Name System (DNS) primarily use UDP as its transport layer protocol instead of TCP? Describe the sequence of events that take place during the DNS name resolution process when a user enters www.companybd.com into a web browser and presses Enter. *[Combined Bank Senior Officer (IT) 17.10.2025 CMPCT 1421 (ET: E-Zone)]*

## 10. a. What is SQL, b. What is API c. What is recursion d. DNS port number? *[Bangladesh Bridge Authority Assistant Programmer 12.07.2025 BTBX 91-92 (ET: IBA)]*

## 11. Explain how do DHCP work? *[Pubali Bank Limited Hardware Engineer 18.03.2023 CMPCT 565 (ET: N/A)], [BREB Assistant Programmer (AP) 21.02.2025 CMPCT 1335 (ET: N/A)]*

## 12. What is DNS? What is forward and reverse lookup DNS? *[NSDA Assistant Maintenance Engineer 04.03.2022 CMPCT 658 (ET: N/A)]*

## 13. What is ICMP, SMTP, POP server, Boot loader and Clustering? *[NSDA Assistant Maintenance Engineer 04.03.2022 CMPCT 659 (ET: N/A)]*

## 14. SMTP, DNS, DHCP, NAT এর কাজ কি লিখ? *[BTCL Junior Assistant Manager 2022 CMPCT 639 (ET: BUET)]*

## 15. Write a command how to find DNS www.egcb.gov.bd and which protocol uses? *[EGCB Assistant Engineer (CSE) 2022 CMPCT 716 (ET: BUET)]*

## 16. For the following description of various IP networking protocols write down the protocol name and its full form in the following table: *[BTCL Assistant Manager (Technical) 2021 CMPCT 764 (ET: BUET)]*

## 17. (a) How does a browser retrieve IP address from URL? *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 794 (ET: N/A)]*

## 18. (d) What is DNS? “TCP/IP is used in DNS”- justify the statement. *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 795 (ET: N/A)]*

## 19. (b) How is Hierarchical DNS resolution done in Domain Naming System? Give an example resolution for xyz.uv.gov.bd domain name. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 802 (ET: N/A)]*

## 20. What is Web cashing? Why we use web cashing? *[Sonali Bank Ltd. Officer IT 2021 CMPCT 908 (ET: N/A)]*

## 21. What is DNS Resolver? *[Sonali Bank Ltd. Officer IT 2021 CMPCT 908-909 (ET: N/A)]*

## 22. DNS server এবং DHCP server এর কাজ কী? *[NESCO Junior Assistant Manager (ICT) 2021 CMPCT 911 (ET: BUET)]*

## 23. দূরবর্তী কম্পিউটার সংযোগ এর জন্য কোন প্রোটোকল ব্যবহার করা হয়? *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 CMPCT 944 (ET: N/A)]*

## 24. (a) Differentiate between DNS server and caches. *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1142 (ET: N/A)]*

## 25. What is the difference between DNS server and caches? What is the importance of DNS cache in World Wide Web? *[Bangladesh Water Development Board Assistant Programmer 2018 CMPCT 1189 (ET: N/A)]*

## 26. Write short notes on DHCP and SMTP. *[Bangladesh Bank Assistant Maintenance Engineer 2017 CMPCT 1227 (ET: N/A)]*

**What is the DHCP in computer networking? What is the purpose of DHCP in network.** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 41 (ET: BRiCM)]*

## 27. Write short notes on DNS, Cloud server and Firewall. *[BPSC Technical (Computer technology) 2025 (ET: BPSC)]*

## 28. ৩. নিচের Network Administrator গুলোর কাজ লিখ। *[Bakhrabad Gas Distribution Company Limited Sub Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

i.config ii.Arp-a iii.nslookup iv.natestat V. traceroute

## 29. Troubleshooting Internet Connection through Ethernet *[Bangladesh Bank Data Entry Operator (IT) 2020 (ET: N/A)]*

## 30. What is DNS? How DNS work? *[Sonali Bank Assistant Database Administrator 09.01.2026]*

## 31. DNS uses UDP rather than TCP. Justify your answer. *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*

## 32. Web-caching, is it available for every user request? Why or why not? *[Combined Bank Senior Officer (IT) 31.01.2022]*

## 33. 5. (c) What is the purpose of ICMP protocol? Why is FTP server used? (5 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

## 34. 4(b) traceroute to reach marketplace.com where the traceroute sequence is given bellow, *[Titas Gas Assistant Engineer (CSE) 24.05.2024 (ET: BUET)]*

   1. gateway.titasgas.gov.bd ip time
   2. backup.titasgas.gov.bd ip time
   .
   .
   8. global.com ip time
   9.***
   10.***
   11.***
   12. marketplace.com
   How many hops are required to reach 12? what will be in line 9 to 11? Explain.

# Networking Devices (28)

## Networking Devices (Hub, Switch, Router, Bridge, Gateway) (23)

### 1. Describe the functions of a Switch and a Router and explain two key differences between these networking devices. *[Officer (IT) 31 Jul 2026 bscs 02 (ET: N/A)]*

### 2. Briefly describe the following network devices: Repeater, Hub, Bridge, Switch and Router. *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 325 (ET: BIBM)]*

### 3. How many collision domians are created when you segment a network with a 12-port switch? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

### 4. Differentiate between Collision Domain and Broadcast Domain in computer network. What is the function of DNS and DHCP? *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 535 (ET: MIST)]*

### 5. What is gateway? Is router and gateway have any difference? *[BEPZA Programmer 03.11.2023 CMPCT 562 (ET: N/A)]*

### 6. Difference among Switch, Bridge and Router. *[Sonali & Janata Bank Officer (IT) 14.10.2023 CMPCT 524 (ET: MIST)]*

### 7. Write the Difference among Network Switch, Hub and Router. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1023 (ET: N/A)], [DESCO Sub-Assistant Engineer 20.05.2023 CMPCT 581 (ET: DESCO)], [BMA Signal Assistant Engineer (Computer) 2021 CMPCT 933 (ET: BUET)]*

### 8. Write down the difference between gateway and firewall. *[Dhaka Mass Transit Company Limited (DMTCL) Assistant Engineer (ICT) 27.01.2023 CMPCT 476 (ET: N/A)]*

### 9. অথবা, (ক) ডেটা ট্রান্সমিশনে Router ও Gateway এর মধ্যে কোনটি অধিকতর সুবিধাজনক-মতামত ব্যক্ত করুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 615 (ET: N/A)]*

### 10. (iii) Router and Gateway এর ফাংশন লিখুন। *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 789 (ET: N/A)]*

### 11. Write down the difference between Hub and Switch. *[DMLC Assistant Teacher (ICT) 2021 CMPCT 825 (ET: N/A)]*

### 12. Wi-Fi access point বলতে কী বুঝানো হয়? Router and Switch -এর মধ্যে পার্থক্য লিখুন। *[41th BCS 2021 CMPCT 883 (ET: N/A)]*

### 13. হাব, সুইচ ও রাউটার এর মধ্যে পার্থক্য লিখ। *[PGCL Sub Assistant Engineer (CSE) 2021 CMPCT 947 (ET: BUET)]*

### 14. (c) Briefly describe three devices using which different LANs can be connected. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1030 (ET: N/A)]*

### 15. (ক) Hub এবং Switch কী? কোনটির ব্যবহার সুবিধাজনক সপক্ষে যুক্তি দিন। *[16th NTRCA Lecturer (ICT) (ICT): 2019 CMPCT 1098 (ET: N/A)]*

### 16. Difference among HUB, Switch and Router. *[DESCO Assistant Engineer (CSE) 2019 CMPCT 1119 (ET: BUET)]*

### 17. (a) What are the difference among Hub, Switch and Routers? *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1144 (ET: N/A)]*

### 18. Difference between Router and Switch. *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1151 (ET: KUET)], [NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

### 19. Describe about Hub, Switch and Router. *[BPDB Assistant Engineer (CSE) 2018 CMPCT 1214 (ET: N/A)]*

**Two math from data communication (forget it)** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 42 (ET: BRiCM)]*

### 20. (১০) মডেম কী? মডেমের ব্যবহার লিখুন।৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

### 21. 9(c) Differentiate between Switch and Router. If you need to block a particular site in your network, which device can be used for this purpose? 5 *[46th BCS Computer Science (971) (ET: BPSC)]*

### 22. (iii) Switch and Router in network *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

### 23. Which device uses MAC addresses for forwarding? (Switch, Router, Hub) *[BKKB Assistant Programmer 21.08.2026]*

## Off-topic / Misplaced (4)

### 1. (ক) একটি বিদ্যালয়ে প্রত্যেকে ১০পয়সা করে চাঁদা দিলে ৯০ টাকা হয়।কতজন শিক্ষার্থী ছিলো? *[Bangladesh Bridge Authority Assistant Programmer 12.07.2025 BTBX 92 (ET: IBA)]*
(খ) a+b=7, ab=10 হলে (1/a^2 + 1/b^2) এর মান কত? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

### 2. (ক) চীন, যুক্তরাষ্ট্র, জাপান ও কানাডা এদের মধ্যে কে G-7 এর সদস্য নয়। *[Bangladesh Bridge Authority Assistant Programmer 12.07.2025 BTBX 92 (ET: IBA)]*
(খ) chat gpt এর প্রতিষ্ঠাতা কে? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

(গ) Nam, Asian, oic এর মধ্যে বাংলাদেশ কোনটির সদস্য নয়। __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

(ঘ) বিমসটেক এর চেয়ারম্যান কোন দেশ এবং এর সদস্য সংখ্যা কয়টি? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

(ঙ) নির্বাচন সংস্কার কমিশন ও সংবিধান সংস্কার কমিশনের প্রধান কে? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

(চ) প্রতিবাদী তারুণ্যের জন্য ২১ শে পদক পেয়েছেন কে? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

(ছ) wisi কোন দেশের উপজাতি? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

(জ) নির্বাচন কমিশন সংবিধানের কত নং অনুচ্ছেদ এবং নির্বাচন কমিশন নিয়োগ দেন কে তার নাম। __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

(ঝ) বাংলাদেশ মহিলা ফুটবল দল আন্তর্জাতিক কোন টুর্নামেন্ট এর জন্য নির্বাচিত হয়েছেন? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

### 3. (ক) থ্রি জিরো তত্ত্বের উদ্ভাবক কে? সংক্ষেপে লিখ। *[Bangladesh Bridge Authority Assistant Programmer 12.07.2025 BTBX 92 (ET: IBA)]*
(খ) STP কত সালে প্রনয়ন করা হয়? এর সাথে মেট্রোরেলের সম্পর্ক কি? __(Bangladesh Bridge Authority Post: Assistant Programmer; Date: 12 July, 2025 Exam Taker: IBA; Written: 80 Marks Tech: 3\*10=30, Non-Tech: Bangla 10, Math 10, English 15, GK 15) [BTBX 92]__

### 4. (c) Define context switch with proper example. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 73 (ET: BPSC)]*

## Network Topology (1)

### 1. What is the topology in data communication? What are the differences between Bus, Ring, Tree & star topology? *[Combined Bank Senior Officer (IT) 04.10.2024 BTBX 515 (ET: ANZA)]*

# Wireless Networks & IoT (mmWave) (27)

## 1. Describe Wi-Fi, Bluetooth, and WiMAX. *[NPCBL Sub-Assistant Engineer (Cyber Security Analyst) 11.07.2026 (ET: N/A)]*

## 2. What is the use of mmWave in IoT? *[Bangladesh Oil Gas Mineral Corporation (PetroBangla) Assistant Manager (CSE/IT) 31.06.2024 CMPCT 1454 (ET: BUET)]*

## 3. What is IoT? Brefly explain. *[Mongla Port Authority Assistant Programmer 2023 CMPCT 571 (ET: N/A)]*

## 4. How to work WiMax technology? *[Mongla Port Authority Assistant Programmer 2023 CMPCT 571 (ET: N/A)]*

## 5. (a) Write down the features of 4G wireless networks. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 695 (ET: N/A)]*

## 6. How can you define IoT? What are the basic components of IoT? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 680 (ET: N/A)]*

## 7. Briefly describe the basis structure at a mobile cellular system with a proper figure. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 676 (ET: N/A)]*

## 8. 5G প্রথম কত সালে ও কোথায় চালু হয়? *[BWMRI Assistant Maintenance Engineer 2022 CMPCT 736 (ET: N/A)]*

## 9. (c) Difference between broadband Wi-Fi and Wi-Max communication technology. *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 896 (ET: N/A)]*

## 10. Wi-Fi, Bluetooth, Wi-Max, Cellure network এইগুলোকে দূরত্বের ক্রমানুসারে ছোট থেকে বড় এর দিক অনুসারে লিখ? *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 CMPCT 867 (ET: BUET)]*

## 11. (ক) Wi-Fi Network সম্পর্কে সংক্ষিপ্ত বিবরণ দিন। Wi-Fi Sensor Network এবং Ad Hoc Network এর মধ্যে পার্থক্য লিখুন। *[BPSC Assistant Programmer (ICT Ministry) 2021 CMPCT 769 (ET: N/A)]*

## 12. Call Drop কী? এর কারণ গুলো উল্লেখ করুন। *[BTRC Sub-Assistant Director (Technical) 2021 CMPCT 810 (ET: IBA)]*

## 13. LTE কী? এর এডভান্সড প্রযুক্তির নাম লিখুন। *[BTRC Sub-Assistant Director (Technical) 2021 CMPCT 811 (ET: IBA)]*

## 14. What is wireless network system? Why CSMA/CA used instead of CSMA/CD? *[BOF Assistant Engineer (EEE/ME/CSE) 2021 CMPCT 922-923 (ET: N/A)]*

## 15. Write about 5G disadvantages: (a) Increased High Costs (b) Draining Battery of devices. (c) Increased infrastructure development cost *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 928 (ET: CTI)]*

## 16. Make a list of LTE Network elements. *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 988 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

## 17. Explain Bluetooth, Wi-Fi and Cellular Network. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1023 (ET: N/A)]*

## 18. (b) How cellular networks handoff works? *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1142 (ET: N/A)]*

## 19. Write the basic function of GGSN and SGSN. Describe LTE radio technology. *[BTRC Assistant Director (Technical) 2019 CMPCT 1145 (ET: N/A)]*

## 20. Precision agriculture uses which technology? *[BKKB Assistant Programmer 21.08.2026]*

## 21. (iv) 5-G versus Wi-Fi *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 22. 6. (a) What are the different frequency range and data range of IEEE 802.11 wireless LAN? (3 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

## 23. ১ (খ) IoT , *[Gas Transmission Company Limited Sub Assistant Engineer (CSE) 26.11.2021 (ET: BUET)]*

## 24. (৩)(গ) GPRS কী? GPRS এর বৈশিষ্ট্য ও সুবিধা সমূহ লিখুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 25. What is GGSN? Write main function of GGSN. *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

## 26. (৯) Wi-Max কী? Wi-Max এর সুবিধা ও অসুবিধা গুলো লিখুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

অথবা

## 27. (৮) ডিজিটাল টেলিফোন ও মোবাইল ফোনের মধ্যে পার্থক্য লিখুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

অথবা

# Transport Layer (TCP & UDP) (24)

## 1. A client needs to send 4000\text{ bytes} of data to a database server. The client divides the data into packets of 500\text{ bytes} each. The sequence number of the first packet is 3001. After 2500\text{ bytes} have been successfully sent, 2 packets are lost/failed. Assuming TCP cumulative ACK, complete the following table: [BSCCPL AME 21-08-2026 (BUET)]

| SL | Client Packet Sequence No. | DB Server Sequence No. | ACK Sequence No. |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |
| 6 | | | |
| 7 | | | |
| 8 | | | |

Assumption: The first 5 packets (2500\text{ bytes}) are sent successfully. Packets 6 and 7 are lost, while packet 8 arrives. The server sends a cumulative ACK for the next byte it is expecting. Find the missing values in the table.

## 2. (b) Distinguish between TCP and UDP protocols. *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 886 (ET: N/A)], [Combined Bank Officer (IT) 03.01.2026 debug it (ET: N/A)], [BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 694 (ET: N/A)]*

## 3. What is the deference between TCP and UDP? *[BCC Assistant Network Engineer 18.10.2025 CMPCT 1441 (ET: BCC)]*

## 4. Write the difference between TCP and UDP. *[BCC Assistant Programmer/Technical Writer/Assistant Network Engineer 18.10.2025 BTBX 241]*

## 5. (b) Draw the diagram of TCP/IP protocol suite and mention the name of protocols used in different layers of TCP/IP. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 71 (ET: BPSC)]*

## 6. Show the pictorial representation of TCP 3-way handshaking protocol for establishing a connection between a server and a client. *[BPSC (Ministry of Food) Network/Website Manager (CSE) 21.05.2025 CMPCT 1339 (ET: N/A)]*

## 7. Write a TCP/UDP used service name? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

## 8. a) Explain Three-Way Handshaking in TCP Protocol. *[NSDA Assistant Programmer 10.03.2024 BTBX 379 (ET: NSDA)], [BRiCM Assistant Programmer 24.02.2025 (ET: BRiCM)]*

## 9. b) Draw the TCP/IP and OSI reference Model diagram. *[NSDA Assistant Programmer 10.03.2024 BTBX 379 (ET: NSDA)]*

## 10. Write the full form of the protocols: NAT, DHCP, MAC, TCP-IP, HTTPS *[NSDA Assistant Programmer 10.03.2024 BTBX 379 (ET: NSDA)]*

## 11. 3-way handshake protocol for TCP connection using diagram. *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 403 (ET: N/A)], [BGDCL (Bakhrabad Gas) Assistant Engineer (CSE) 19.11.2021 CMPCT 876-877 (ET: BUET)]*

## 12. Difference between TCP and UDP. Distinguish between Cat5 and Cat6. Difference among exFAT, FAT32 and NTFS. *[Sonali & Janata Bank Officer (IT) 14.10.2023 CMPCT 523 (ET: MIST)]*

## 13. What is UDP protocol? UDP is reliable or not? Explain why or why not? *[BDCCL Assistant Manager (Cyber Security) 14.10.2022 CMPCT 754 (ET: N/A)]*

## 14. Differecne between TCP and UDP. *[NSDA Assistant Maintenance Engineer 04.03.2022 CMPCT 658 (ET: N/A)]*

## 15. Show a 3-way handshake protocol in TCP connection established using a diagram. *[BICIC Assistant Programmer 2022 CMPCT 630 (ET: BUET)]*

## 16. (c) What is purpose of routers? How congestion control works in the TCP? *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 886-887 (ET: N/A)]*

## 17. The primary function of the Transmission Control Protocol (TCP). TCP performs six basic functions. What are the basic function performing by TCP? *[BTRC Assistant Director (Technical) 2021 CMPCT 807-808 (ET: IBA)]*

## 18. What is a TCP Three-way handshaking step? *[Sonali Bank Ltd. Officer IT 2021 CMPCT 909 (ET: N/A)], [NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

## 19. The primary function of the Transmission Control Protocol (TCP) is to turn an unreliable network into a reliable network that is free from lost and duplicate packets. What are the functions performed by TCP to make a network more reliable? *[Sonali & Janata Bank Officer (IT) 2020 CMPCT 990 (ET: DU)]* *[Bangladesh Bank Recruitment Test 2020 (ET: N/A)]*

## 20. a) A live video stream will be transmitted. Which Transport layer protocol will you use and why? *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1033 (ET: BUET)]*

## 21. (c) What is TCP protocol? How does it work? *[BPSC Assistant Programmer (CSE) 2019 CMPCT 1125-1127 (ET: N/A)]*

## 22. Write down difference between TCP and UDP with write down some TCP and UDP protocols. *[Dutch Bangla Bank Assistant Network/Hardware Engineer 2019 CMPCT 1160 (ET: BUET)]*

**Explain Three-Way Handshaking in TCP Protocol.** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 39 (ET: BRiCM)]*

**Using the TCP/IP model, match each device and protocol to its appropriate layer and explain how they work together to enable communication between two computers on the internet.** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 39 (ET: BRiCM)]*
Devices: Router, Switch, Network Interface Card (NIC), Web Server. Protocols: HTTP, TCP, IP, Ethernet

## 23. Difference between TCP and UDP, HTTP and HTTPs. *[The Security Printing Corporation (Bangladesh) Ltd. Sub Assistant Maintenance Engineer 15.01.2022]*

## 24. Compare TCP and UDP in terms of connection, reliability, and speed. Give one real-life use case of UDP. *[Combined Bank Assistant Programmer 22.05.2026]*

# Routing Protocols & Route Configuration (24)

## Routing Protocols & Route Configuration (23)

### 1. OSPF & Dijkstra Algorithm: What is Link-State Advertisement (LSA) used for in OSPF? How does Dijkstra's shortest path algorithm work in OSPF routing? *[Combined Bank Assistant Network Engineer 16-10-2026]*

### 2. Border Gateway Protocol (BGP): List 5 steps/attributes used by BGP for best path selection, ordered from highest to lowest priority. *[Combined Bank Assistant Network Engineer 16-10-2026]*

### 3. A BGP router receives multiple routes to the same destination network from different neighboring autonomous systems. The available routes are given in the following table, containing Path, LOCAL_PREF, AS_PATH, ORIGIN, and MED values. Using the standard BGP best-path selection rules, analyze the attributes in the given order and determine which path will be selected as the best route, showing the comparison and justification for each step. [BSCCPL AME 21-08-2026 (BUET)]

| Path | LOCAL_PREF | AS_PATH | ORIGIN | MED |
|---|---|---|---|---|
| Path 1 | 200 | 65001 65010 | IGP | 50 |
| Path 2 | 150 | 65020 | IGP | 5 |
| Path 3 | 200 | 65030 65040 | IGP | 10 |
| Path 4 | 200 | 65050 65060 | IGP | 20 |

### 4. A core router receives a packet with destination IP address 192.168.20.45. The router's forwarding table contains the following overlapping routes: 192.168.0.0/16, 192.168.16.0/20, 192.168.20.0/22, 192.168.20.32/27. Identify the exact routing interface the router will use to forward this packet. *[RAKUB Assistant Network Engineer 05-06-2026]*

### 5. BGP is __________ protocol. *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 6. Which of the following is a pair of routing protocol? *[BCC Assistant Network Engineer 18.10.2025 CMPCT 1441 (ET: BCC)]*
   * **(A) TCP and IP**
   * **(B) HTTP and FTP**
   * **(C) RIP and OSPF**
   * **(D) ARP and RARP**

### 7. What is OSPF? Briefly Explain. *[DESCO Sub-Assistant Engineer 20.06.2025 CMPCT 1358 (ET: BUET)]*

### 8. Static route Configuration: Configure R0 to reach PC1 you can assume any Vendor, Cisco, Huawei, juniper *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 CMPCT 1331 (ET: BUET)]*

### 9. BGP stands for __________? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

### 10. Which routing protocol use Dijkstra Algorithm? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

### 11. What is Routing? Explain different types of Routing? Why using benefit of an Adhoce routing? Which routing algorithm is used in shortest path algorithm? *[Sonali & Janata Bank Officer (IT) 14.10.2023 CMPCT 525 (ET: MIST)]*

### 12. (b) Distinguish between routing and forwarding. What are the advantages of net specific routing over host specific routing? *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 490 (ET: N/A)]*

### 13. Consider the following routing table at an IP router: *[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 461 (ET: BUET)]*
| Network | Subnet mask | Outgoing Interface |
|---|---|---|
| 172.168.164.0 | 255.255.254.0 | Interface 0 |
| 172.168.166.0 | 255.255.254.0 | Interface 1 |
| 172.168.168.0 | 255.255.254.0 | Interface 2 |
| 172.168.170.0 | 255.255.254.0 | Interface 3 |
| 0.0.0.0 | Default | Interface 4 |

   **For each IP address in Group: I indentify the correct choice of the outgoing from Group: II using the entries from the routing table above.**
| Group: I | Group: II |
|---|---|
| 172.168.165.121 | Interface 0 |
| 172.168.167.151 | Interface 1 |
| 172.168.163.151 | Interface 2 |
| 172.168.171.92 | Interface 3 |
| 0.0.0.0 | Interface 4 |
*[BAPEX Assistant General Manager (ICT) 20.01.2023 CMPCT 462 (ET: BUET)]*

### 14. Define distance Vector and Link state routing protocols. *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 635 (ET: N/A)]*

### 15. What are static and dynamic routing? Given their relative advantages. *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 635 (ET: N/A)]*

### 16. What is Routing? Write down the difference between static routing and dynamic routing. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 837-838 (ET: N/A)]*

### 17. Name of the Algorithm RIP, OSPF and EIGRP routing protocol. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 838 (ET: N/A)]*

### 18. What is Autonomous system? What is the difference between Link state routing protocol and Distance vector routing protocol? *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 838-839 (ET: N/A)]*

### 19. Cost calculation of EIGRP formula. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 839 (ET: N/A)]*

### 20. Given a totology of distance vector routing. Find the table of each node for the 1^{\text{st}} route. *[JGTDSL Assistant Engineer (CSE) 08.10.2021 CMPCT 859-860 (ET: N/A)]*

### 21. What is difference between link state routing and distance vector routing? *[Sonali Bank Ltd. Officer IT 2021 CMPCT 909 (ET: N/A)]*

### 22. At which layer of the OSI model does a standard Router primarily operate, and what is the specific name of the Protocol Data Unit (PDU) at this layer? A router has four contiguous /24 routing table entries: 10.1.0.0/24, 10.1.1.0/24, 10.1.2.0/24, and 10.1.3.0/24. If you summarize these into a single route, what will be the new CIDR notation? *[Combined Bank Assistant Engineer (IT) / AME 08.05.2026]*

### 23. Apply the concept of IP addressing and routing to explain how packets are delivered across networks using Open Shortest Path First (OSPF) at the network layer. *[Combined Bank Assistant Programmer 17.01.2026]*

## Off-topic Math Problem (1)

### 1. The trip from Dhata to Rajshahi takes 4\\frac\{1\}\{2\} hours when travelling at a constant speed of 70 miles per hour. How long, in hours, does the trip take when travelling at a constant speed of 60 miles per hour. *[Combined Bank Assistant Programmer 15.02.2024 BTBX 357 (ET: ANZA)]*

# Physical Layer & Transmission Media (Cables & Wiring) (24)

## Physical Layer & Transmission Media (18)

### 1. IEEE __________ Standard used Ethernet LAN? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 2. What is the connector name copper cable in LAN? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1452 (ET: N/A)]*

### 3. Straight through connection vs Crossover connection. *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 CMPCT 1448 (ET: N/A)]*

### 4. Which transmission medium is used in LAN? Write their maximum length and capacity (bps). *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1452 (ET: N/A)]*

### 5. What are the different types of transmission media used for data communication? Explain their advantages and disadvantages. *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 326 (ET: BIBM)]*

### 6. What is the main benefit of broadband transmission system compared to baseband? What is the attenuation of transmission media? Distinguish between twisted pair, co-axial cable and fiber optics in tabular form. *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 530 (ET: MIST)]*

### 7. Difference between Guided and Unguided media. Difference between STP and UTP. Why using benefit UTP instead of STP? *[Sonali & Janata Bank Officer (IT) 14.10.2023 CMPCT 523 (ET: MIST)]*

### 8. Why we used straight-through and cross cable with example? *[Ministry of Land Assistant Maintenance Engineer 2023 CMPCT 595 (ET: N/A)]*

### 9. (খ) Fiber optic cable, Twisted pair cable এবং Co-axial cable এর সুবিধাগুলো বর্ণনা করুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 629 (ET: N/A)]*

### 10. What happens when you use cables longer than the prescribed length in a network? *[BOF Assistant Programmer 2022 CMPCT 732 (ET: MIST)]*

### 11. Explain 10baseT. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 839 (ET: N/A)]*

### 12. Which media transfer data with higher bandwidth? Advantages of this media. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 843 (ET: N/A)]*

### 13. (ii) ব্যাখ্যা করুন: (a) 10Base5 (b) 10BaseF *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 789 (ET: N/A)]*

### 14. (a) What are the problems that transmission lines suffer from? Briefly describe any one of them. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1026-1027 (ET: N/A)]*

### 15. Explain 10Base2, 10Base5, 10BaseT and Ethernet. *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 1276-1277 (ET: N/A)]*

### 16. A network administrator is connecting hosts A and B directly through their Ethernet interfaces, as shown in the illustration. Ping attempts between the hosts are unsuccessful. What can be done to provide connectivity between the hosts? Write some reason how the problem will identify? *[The Security Printing Corporation (Bangladesh) Ltd. Sub Assistant Maintenance Engineer 15.01.2022]*

![](images/computer-networks-hosts-direct-straight-through-cable.webp)

### 17. Write connection type? *[The Security Printing Corporation (Bangladesh) Ltd. Sub Assistant Maintenance Engineer 15.01.2022]*

i. Router to Router
ii. Router to switch
iii. Computer to computer
iv. Hub to Switch

### 18. 2(b) What is Ethernet? Briefly describe technical specifications of 100 Base-T and Gigabit Ethernet standards. *[47th BCS Computer Science (971) (ET: BPSC)]*

## Off-topic / Misplaced (6)

### 1. Consider the following C Program. (05) *[BREB Assistant Programmer 21.12.2025 BTBX 310]*
\#include <stdio.h>

int main () \{

    int m = 10;

    int n, n1;

    n = ++m;

    n1 = m++;

    n--;

    --n1;

    n -= n1;

    printf("%d", n);

    return 0;

\}

The output of the program is ________.?

### 2. (c) Explain the rule of BIOS (Basic Input Output System) in the boot process of a PC. Describe the steps involved in booting a computer from power on to loading the operating system. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 66 (ET: BPSC)]*

### 3. Write a program for sum of digits of a number. Without using library function other than basic input output. *[Financial Reporting Council Bangladesh Junior IT Manager 10.05.2024 CMPCT 402 (ET: FRCB)]*

### 4. Solve the following problem: *[BR-Powergen Assistant Engineer 29.03.2024 BTBX 387 (ET: BUET)]*
What is the output of V_o, and I_D

### 5. What is the output of the following program? Also explain the output. *[Combined Bank Assistant Programmer 15.02.2024 BTBX 352-353 (ET: ANZA)]*
\#include <iostream>

using namespace std;

void counter(int n) \{

    if (n > 0) \{

        cout << n << " ";

        counter(n - 1);

        cout << n << " ";

    \}

\}

int main() \{

    int number = 5;

    counter(number);

    return 0;

\}

### 6. b) After compiling and executing the following code what will be the output? *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 340 (ET: BPSC)]*
Output: The recursive function is: F(n) = F(n-1)+F(n-2); with F(0)=0, F(1)=1

# Multiplexing & Bandwidth (22)

## Multiplexing & Bandwidth Calculations (21)

### 1. Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference? [SO IT 25-07-2026]

### 2. ব্যান্ডউইথ (Bandwidth) বলতে কী বুঝায়? *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

### 3. 6.9 Five channels, each with a 100-kHz bandwidth, are to be multiplexed together. What is the minimum bandwidth of the link if there is a need for a guard band of 10 kHz between the channels to prevent interference? *[Bangladesh Bank Senior Officer (IT), Grade-9 (Job ID-25104) 2024 (ET: N/A)]*

### 4. Describe the different types of Multiplexing. *[Combined Bank Assistant Maintenance Engineer/ Assistant Hardware Engineer 23.11.2023 CMPCT 554 (ET: BIBM)]*

### 5. What technique allows simultaneous transmission of multiple signals across a single data link? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

### 6. Differentiate among TDM, FDM and WDM. How does working process in TDM? *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 511 (ET: MIST)]*

### 7. (খ) FDM এবং TDM এর পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 615 (ET: N/A)]*

### 8. Assume a TDMA based communication system having 8 transmission receiver pairs. Each source is sampled at 8KHz. That generates 16bits per sample if two synchronization bits are added to each frame calculate the data rate of TDMA line. *[BDCCL Assistant Engineer (Network) 2022 CMPCT 742 (ET: N/A)], [Water Supply and Sewerage Authority (WASA); Assistant Programmer 25.11.2022 CMPCT 763 (ET: N/A)], [BTCL Assistant Manager (Technical) 2021 CMPCT 765 (ET: BUET)]*

### 9. Show that the data rate of T-1 carrier is 1.544 Mbps. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

### 10. Suppose you are appointed as an Assistant Engineer in a Government organization. The number of telephone connections required for the organization is 1000. The per year increment of telephone connection is 100. Considering the life time of telephone equipment is to be 15 years, design a T-carrier based TDM system for the organization. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

### 11. Compare between TDM and TDMA techniques. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 676 (ET: N/A)]*

### 12. (a) Distinguish between Frequency Division Multiplexing (FDM) and Time Division Multiplexing (TDM). *[BPSC (Security Services Division) Assistant Programmer 13.12.2021 CMPCT 888 (ET: N/A)]*

### 13. What is Multiplexing? Write about Time division Multiplexing. *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 870 (ET: N/A)]*

### 14. Two channels, one with a bit rate of 190kbps and another with a bit rate 180 kbps are to be multiplexed using pulse stuffing TDM with no synchronization bits. Answer the following questions: (a) What is the size of a frame in bits? (b) What is the frame rate? (c) What is the duration of a frame? (d) What is the date rate? *[RAKUB Maintenance Engineer (PO) 05.10.2021 CMPCT 857 (ET: N/A)]*

### 15. TDM math: rate= 1.536 Mbps, message size= 960000, Slot=32, end to end circuit Switch time=800ms, calculate transfer time. *[Sonali Bank Ltd. Officer IT 2021 CMPCT 910 (ET: N/A)]*

### 16. A want to send 2 files the size of each file is 500000 bit's data to B through TDM channel which has slot 16 channel bit rate 1.5 Mbps and 30 millisecond delay time, if no propagation delay; find out time to send the data. *[Rupali Bank Limited Assistant Network Engineer (ANE) 2021 CMPCT 925 (ET: CTI)]*

### 17. We have four sources, each creating 250 characters per second. If the interleaved unit is a character and 1 synchronizing bit is added to each frame. Now find- (a) the data rate of each source. (b) the duration of each character in each source. *[BREB Assistant General Manager (IT) 2021 CMPCT 934 (ET: N/A)]*

### 18. Figure shows synchronous TOM with a data stream for each input and one data stream for the output. The unit of data is 1bit. Find (a) the input bit duration (b) the output bit duration (c) the output bit rate and (d) the output frame rate. *[Janata Bank Ltd Senior Officer ( Assistant Network Engineer) 2020 CMPCT 1009 (ET: N/A)]*

**A file of 10 MB needs to be sent over a network link with a bandwidth of 5 Mbps. Calculate: How long will it take to transmit the file? And What is the transmission delay if the propagation delay is 20 ms?** *[BRiCM Assistant Maintenance Engineer 24.02.2025 BTBX 42 (ET: BRiCM)]*

### 19. How long does it take to send a file of 640,000 bits from host A to host B over a circuit-switched network? *[Combined 3 Bank AE (IT)/ AHME/ SO 24.12.2021 (ET: ANZA)]*

- All links are 1.536 Mbps
- Each link uses TDM with 24 slots/sec
- 500msec to establish end to end circuit.

### 20. 1. (a) Assume that a voice channel occupies a bandwidth of 4KHz. We need to multiplex 10 voice channels with guard bands of 500 Hz using FDM. Calculate the required bandwidth. (5 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

### 21. What is multiplexing? Describe different type of multiplexing? *[The Security Printing Corporation (Bangladesh) Ltd. Sub Assistant Maintenance Engineer 15.01.2022]*

## Off-topic Math Problem (1)

### 1. What are the propagation time and the transmission time for a 2.5-Kbyte message and if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 12,000 km and that light travels at 2.4\*10^8 m/s. *[ICB Asset Management Company Ltd. Assistant Programmer 01.01.2024 BTBX 317 (ET: FBS, DU)]*

# Communication System & Transmission Modes (22)

## 1. What is a communication system? Describe the different types of transmission modes with examples. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

## 2. How many types of modes are used in data transferring through networks? Briefly explain those modes. Differentiate between TCP vs UDP. *[Combined Bank Senior Officer (IT) 17.05.2024 CMPCT 338 (ET: BIBM)]*

## 3. What is the difference between Synchronous and Asynchronous transmission? *[CAAB Assistant Maintenance Engineer (AME) 2022 CMPCT 723 (ET: N/A)], [RAKUB Assistant Network System Engineer 03.11.2023 CMPCT 550 (ET: BIBM)]*

## 4. (b) Name and define five components of Data communication system with necessary diagram. *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 487 (ET: N/A)], [Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)], [Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

## 5. (a) Differentiate between half-duplex and full duplex transmission. *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 489 (ET: N/A)]*

## 6. (গ) উদাহরণসহ Simplex, half-duplex এবং duplex কমিউনিকেশন সিস্টেমের পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 628 (ET: N/A)]*

## 7. (ক) Data Communication System এর পাঁচটি প্রধান Component এর চিত্রসহকারে বর্ণনা দিন। *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 CMPCT 704 (ET: N/A)]*

## 8. (খ) Data Communication কত প্রকার? উদাহরণসহ সংক্ষিপ্ত বর্ণনা দিন। *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 CMPCT 704 (ET: N/A)]*

## 9. Write down the Data Communication elements. *[BARI Assistant Maintenance Engineer 26.08.2022 CMPCT 702 (ET: N/A)]*

## 10. Describe the data communication system with necessary diagram. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 679 (ET: N/A)]*

## 11. Briefly mention the main रणनीति impairments in telecommunication channel. Considering these impairments explain which communication is better between analog and digital communication systems? *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 674 (ET: N/A)]*

## 12. Define full duplex with an example. *[CAAB Assistant Programmer (AP) 2022 CMPCT 726 (ET: N/A)]*

## 13. Which communication mode use serial communication? (a) Duplex (b) Half Duplex (c) Simplex (d) All *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*

## 14. (c) Illustrate a communication model in simplified form. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1027-1028 (ET: N/A)]*

## 15. (a) Draw a general model of communication system. Discuss different modes of communications. *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1141-1142 (ET: N/A)]*

## 16. Write down the problem of asynchronous data transmission? How to solve this Problem using synchronous data transmission? *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1152 (ET: KUET)]*

## 17. What is data communication? Define Simplex, half duplex and full duplex. *[ICT Ministry Assistant Programmer 2017 CMPCT 1239 (ET: N/A)]*

## 18. ক) Serial ও Parallel Transmission এর মধ্যে পার্থক্য লিখ । *[Bakhrabad Gas Distribution Company Limited Sub Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

## 19. ৫ খ) Asynchronous ও Synchronous Communication এর সুবিধা ও অসুবিধা গুলো লিখুন। *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

## 20. 5(a) Distinguish between baseband and broadband transmission. *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

## 21. A network administrator is replacing a hub-based LAN with a switch-based LAN. Explain the differences between half-duplex and full-duplex communication and discuss how the change affects network performance. *[Combined Bank Assistant Database Administrator 08.05.2026]*

## 22. ১. খ) 8-bitএর Serial ও Parallel Transmission এর diagram আঁক। *[Bakhrabad Gas Distribution Company Limited Sub Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

# Network Address Translation (NAT) (19)

## NAT & PAT (15)

### 1. What is Port Address Translation (PAT) and how does it work? *[Combined Bank Assistant Network Engineer 16-10-2026]*

### 2. Network Address Translation (NAT) maps internal networks to the public internet.
   * (a) Explain the historical IP addressing limitation that made NAT a necessity globally.
   * (b) Explain the step-by-step logical translation process that occurs at a branch router when an internal employee (IP 192.168.1.5) sends a web request to an external server, and how the router correctly handles the returning response packet. *[Combined Bank Officer (IT) 09.05.2026 debug it (ET: N/A)]*

### 3. Connection between Public IP to Private IP is called __________. *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

### 4. Explain NAT? Differenc between IPv4 and IPv6. *[RAKUB Assistant Network System Engineer 03.11.2023 CMPCT 549 (ET: BIBM)]*

### 5. What is NAT? Explain with topological diagram. *[Sylhet Gas Field Limited (SGFL) Assistant Engineer (IT) 2023 CMPCT 589 (ET: BUET)]*

### 6. What is NAT? Write down the list of private IP address. *[Telephone Shilpa Sangstha Ltd. (TSS) Assistant Programmer 2022 CMPCT 717 (ET: N/A)]*

### 7. Briefly explain Network Address Translation (NAT). *[IDRA Assistant Network Administrator 2022 CMPCT 727 (ET: N/A)]*

### 8. Why do we need NAT? Draw a topology diagram to explain NAT. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 841 (ET: N/A)]*

### 9. What is PAT? How does a network PAT work? *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 841 (ET: N/A)]*

### 10. (i) Network Address Translation (NAT) ছবি সহ ব্যাখ্যা করুন। *[BPSC Assistant Programmer (Ministry of Commerce) 2021 CMPCT 787 (ET: N/A)]*

### 11. (b) What is NAT? Mention its advantages. *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 794 (ET: N/A)]*

### 12. (a) Why do we need NAT? What are its advantages? Draw a topology diagram to explain NAT. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 799 (ET: N/A)]*

### 13. What is NAT? *[BREB Assistant Hardware & Network Engineer 2019 CMPCT 1124 (ET: BREB)]*

### 14. Show the translation process of a NAT Box. *[Agrani Bank Ltd. Officer (ICT) 2017 CMPCT 1224 (ET: N/A)]*

### 15. What is NAT? Why we used it and how NAT translate? *[Combined 3 Bank AE (IT)/ AHME/ SO 24.12.2021 (ET: ANZA)]*

## Off-topic (English/GK/math) (4)

### 1. Prove that n^2 < 2^n, for all natural number n \\ge 5. *[Jamuna Oil Company Ltd. Junior Officer (MIS & IT) 23.05.2024 CMPCT 398 (ET: JOCL)], [BPDB Assistant Engineer (ICT) 10.05.2024 (ET: BUET)]*

### 2. Read the following passage and answer the questions that follow: *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 329-330 (ET: BPSC)]*
“The acquisition of knowledge is one of the most essential things of life. Man is not only a being, he is a being with mind, conscience and intelligence. These faculties of his mind can be made to grow and develop only with patience and knowledge. Where the universe is concerned, knowledge means knowing man, nature and the universe and their relationship. Man is born ignorant of the knowledge of the world. But he can attain it through learning and education. If man is capable of it in the future, he must attain the truth from man himself. Will he use his power cleverly? Philosophy should make it known that the truth can be revealed only when the tyranny of prejudice and blind traditions is broken away. And if philosophy can help us feel the value of true things, then it can bring light into a world of darkness.” Questions: (2 \\times 5 = 10) (a) Why is the acquisition of knowledge essential? (b) How can knowledge grow? (c) Who is the being with mind, conscience and intelligence? (d) Where does the future danger to man come from? (e) How can philosophy bring light into a world of darkness?

### 3. জাতীয় ক্রীড়া পরিষদ (National Sports Council) কী? এর দায়িত্ব কী? *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 330 (ET: BPSC)]*

### 4. NATO কী? এর সদস্য রাষ্ট্রসমূহের মধ্যে বর্তমান বিশ্ব প্রেক্ষাপটে কী ধরনের বিভক্তি লক্ষ্য করা যায়? *[BPSC Assistant Maintenance Engineer 09.02.2024 BTBX 330 (ET: BPSC)]*

# Data Rate & Channel Capacity (Nyquist, Shannon) (19)

## 1. Nyquist math: See in Data Communication & Networking Chapter *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 499 (ET: N/A)]*

## 2. Suppose that a digitized TV picture is to be transmitted from a source that uses a matrix of 480 × 500 picture elements (pixels), where each pixel can take on one of 32 intensity values. Assume that 30 pictures are sent per second. (This digital source is roughly equivalent to broadcast TV standards that have been adopted). Find the source rate R (bps). *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*

## 3. One of the drawbacks of a small packet size is that a large function of link bandwidth is consumed by overhead bytes. To this end, supposed that the packet consists of P bytes and 5 bytes of header. Consider sending a digitally encoded voice source directly. Suppose the source is encoded a constant rate of 128 kbps. Assume each packet is entirely filled before the source sends the packet into the network. The time required to fill a packet is the packetization delay. Determine the packetization delay for length L-1500 bytes (roughly corresponding to maximum-sized Ethernet packet). *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*

## 4. (ক) Bandwidth এবং Through put এর মধ্যে পার্থক্য কী? *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 628 (ET: N/A)]*

## 5. (গ) নিম্নে উল্লিখিত ডাটা ট্রান্সফার রেট গুলিকে bit/sec এর পরিণত করুন 50Mb/S; 10KB/S; 20MB/S; 10Kb/S. *[BPSC Sub-Assistant Maintenance Engineer 13.10.2022 CMPCT 704 (ET: N/A)]*

## 6. The power of signal is 10\text{mW} and the power of the noise is 1\mu\text{W}; What are the values of \text{SNR} and \text{SNR}_{\text{dB}}? *[MGMCL Assistant Manager (ICT) 20.05.2022 CMPCT 651 (ET: BUET)]*

## 7. We need to send 265\text{ kbps} over a noiseless channel with a bandwidth of 20\text{kHz}. How many signal levels do we need? *[MGMCL Assistant Manager (ICT) 20.05.2022 CMPCT 652 (ET: BUET)]*

## 8. A telephone line normally has a bandwidth of 3000\text{ Hz} (300\text{ to } 3300\text{ Hz}) assigned foe data communications. The signal-to-noise ratio is usually 3162. Calculate the capacity for this channel? *[RPGCL Assistant Manager (ICT) 2022 CMPCT 656 (ET: BUET)], [Combined Bank Senior Officer (IT) 31.01.2022]*

## 9. Consider that a signal is transmitted over a channel of bandwidth 200kHz and the total path loss in the channel is found to be 60dB. The noise power per hertz at the receiver is- 100 dBm. Determine the required transmit power to achieve data rate of 40kb/s. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 10. What is the channel capacity for a teleprinter channel with a 300 Hz bandwidth and a signal-to-noise ratio of 3 dB? *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 CMPCT 719 (ET: N/A)]*

## 11. Using the Nyquist theorem, we can sample 12 million times/sec. Four–level signals provide 2 bits per sample, for a total data rate of 24 Mbps. *[NESCO Assistant Manager (ICT) 2021 CMPCT 908 (ET: BUET)]*

## 12. In serial communication employing 8 data bits, a parity bit and 2 stop bits. What is the minimum band rate requested to sustain a transfer rate of 300 characters per second? *[BAUST Assistant Programmer 2021 CMPCT 918 (ET: N/A)]*

## 13. Find signal bit per second bound rate 1000 and 16-QAM signal. *[BREB Assistant General Manager (IT) 2021 CMPCT 934 (ET: N/A)]*

## 14. Channel capacity related math. (প্রশ্ন সংগ্রহ করা সম্ভব হয়নি) *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1038 (ET: BUET)]*

## 15. a) Determine the Nyquist sampling rate and the Nyquist sampling interval for the signal $X(t) = \sin(2100\pi t)$ *[38th BCS 2018 CMPCT 1177 (ET: N/A)]*

## 16. Consider a noiseless channel with a bandwidth of 3 KHz transmitting a signal with two signal levels. What is the maximum bit rate? *[Multiple Ministry Assistant Programmer 2017 CMPCT 1232 (ET: N/A)]*

## 17. 5(b) State the Nyquist theorem. Suppose , the audio signal bandwidth is 15 kHz. For telephonic Communication component above 3400 Hz are eliminated by low pass filter. What will be the Nyquist sampling rate of this output audio signal? 2+4 = 6 *[BPSC (Ministry) Assistant Maintenance Engineer 2022 (ET: BPSC)]*

## 18. 1 (b) What do you mean by transmission speed and Bandwidth? 4 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 19. ৫. (গ) ডেটা ট্রান্সমিশন স্পিড কী? এর প্রকারভেদ আলোচনা করুন।৫ *[15th NTRCA Lecturer (Business Management Institute) (Computer Operation ICT) 2019]*

অথবা

# Error Detection & Data Communication (CRC, Throughput) (18)

## 1. Networking Related Math: (just figure is given) *[BUET Msc 03.10.2026 CMPCT 1465 (ET: BUET)]*

## 2. (a) CMY color model এর উপাদানগুলো লিখুন (CMY color model এর কাজ কী?)
   (b) CRC এর কাজ কী? (IIB CRC-16 এর ক্ষেত্র এবং প্রশ্নগুলো আলোচনা করুন)
   (c) Data communication এর ক্ষেত্রে bandwidth এবং throughput এর মধ্যে পার্থক্য লিখুন। *[Assistant Programmer - Department of Immigration & Passports 15.07.2026 CMPCT 1464 (ET: N/A)]*

## 3. 10Mbps bandwidth, average packet length 1500 bytes what is maximum packet arrival rate support without causing congestion. *[Bangladesh Satellite Company Limited Assistant Engineer (CSE) 23.08.2025 CMPCT 1430 (ET: BUET)]*

## 4. Data communication mathematical problems. *[DPDC Assistant Manager (ICT) 27.06.2025 CMPCT 1368 (ET: BUET)]*

## 5. Question on data communication transmission and signal related math. *[DPDC Junior Assistant Manager (JAM) 27.06.2025 CMPCT 1441 (ET: BUET)]*

## 6. What is Total Latency for a 3-kbyte message (an e-mail) if the bandwidth of the network is 1Gbps? Assume that the distance between the sender and the receiver is 300\text{ km} and that light travels at 2 \times 10^8\text{ m/s}. Round Trip Time 50ms Queuing Time 5ms? *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT 1320 (ET: DU)]*

## 7. Differentiate the following terms in tabular form: *[Combined Bank Assistant Maintenance Engineer/ Assistant Engineer (IT) 24.02.2024 CMPCT 300 (ET: BIBM)]*
   * **A. CSMA/CD and CSMA/CA.**
   * **B. Optical Communication and Satellite Communication.**
   * **C. Parity bit check, CRC and Checksum.**

## 8. Two math from data communication. *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 405 (ET: N/A)]*

## 9. (গ) Data communication-এর সাপেক্ষে bandwidth এবং troughput এর সংজ্ঞা লিখুন। *[Passport Office Assistant Programmer 2024 (ET: N/A)]*

## 10. Which technique is used for binary division check in network? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

## 11. CRC is a redundancy error technique used to determine the error. Suppose the original data is 11100 and divisor is 1001. *[Combined Bank Assistant Programmer 09.06.2023 CMPCT 493 (ET: N/A)]*

## 12. A telephone line normally has a bandwidth of 3000 Hz (300 to 3300 Hz) assigned for data communication. The SNR is usually 3162. What will be the capacity for this channel? *[Combined Bank Assistant Programmer 09.06.2023 CMPCT 497 (ET: N/A)]*

## 13. Explain parity method for error detection. Write down the bit strings of “Delta” using ASCII. *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 (ET: BIBM)]*

## 14. An end system sends 50 packets per second using the User Datagram Protocol (UDP) over a full duplex 100 Mbps ethernet LAN connection. Each packet consists 1500B of ethernet frame payload data. What is the throughput, when measured at the UDP layer? *[Microcredit Regulatory Authority (MRA) Assistant Maintenance Engineer 2022 CMPCT 718 (ET: N/A)]*

## 15. The message 11001001 is to be transmitted using the CRC polynomial x^3+1 to protect it from the errors. Now find out the message that should be transmitted. *[BAUST Assistant Programmer 2021 CMPCT 917-918 (ET: N/A)]*

## 16. Explain the logic of a "Checksum". How is it used to verify data integrity during file transfer? *[Combined Bank Assistant Programmer 17.01.2026]*

## 17. 3 (a) What is error control? Suppose message M=11100. Find the transmitted code and correct the received code when there is error using Hamming Method with even parity. 6 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 18. Which bit is used for error detection when transmitting a byte? *[BKKB Assistant Programmer 21.08.2026]*

# IPv6 Addressing (18)

## 1. IPv4 vs IPv6: List 3 major differences between IPv4 and IPv6. What is used as a substitute for ARP in IPv6? *[Combined Bank Assistant Network Engineer 16-10-2026]*

## 2. 4B:30:10:21:2A:1B, 4C:20:1B:2E:08:E7 Identify which of the given IPv6 addresses represent Unicast and Multicast communication, and determine whether any of them represents a Broadcast address. Explain your answer based on the IPv6 addressing rules. [BSCCPL AME 21-08-2026 (BUET)]

## 3. A host is connected to an IPv6 network and needs to configure its own IPv6 address automatically using Stateless Address Autoconfiguration (SLAAC). Arrange the steps in the correct order and explain the purpose of each step. [BSCCPL AME 21-08-2026 (BUET)]

## 4. (a) What are the differences between IPv4 and IPv6, and why is IPv6 considered more secure? *[NPCBL Sub-Assistant Engineer (Cyber Security Analyst) 11.07.2026 (ET: N/A)]*

## 5. IPv6 headers enable faster processing and resulting throughput across intermediates transit routers than the legacy IPv4. Explain the key reasons. *[RAKUB Assistant Network Engineer 05-06-2026]*

## 6. (ক) IP Address কী? IPv4 এবং IPv6 এর মধ্যে চারটি প্রধান পার্থক্য লিখুন। *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 415 (ET: N/A)]*

## 7. How many bits in IPv4 and IPv6 address? Why NAT is not required in IPv6? *[PGCB Assistant Engineer (CSE) 17.05.2024 CMPCT 398 (ET: BUET)]*

## 8. (a) Differentiate between IPV4 and IPV6. *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 CMPCT 896 (ET: N/A)], [BREB Assistant General Manager (IT) 2021 CMPCT 934 (ET: N/A)], [WZPGCL Assistant Engineer (CSE) 27.05.2023 CMPCT 501 (ET: N/A)], [BMA Signal Assistant Engineer (Computer) 2021 CMPCT 932 (ET: BUET)]*

## 9. IPv4 and IPv6 how many bits and Why is NAT not needed in IPv6? *[RPGCL Assistant Manager (ICT) 2022 CMPCT 652 (ET: BUET)]*

## 10. What is the difference between stateful DHCPv6 and stateless DHCPv6? *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 840-841 (ET: N/A)]*

## 11. What is DHCPv6? *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 841 (ET: N/A)]*

## 12. Explain IPv6 link local address and multicast address. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 843 (ET: N/A)]*

## 13. IPv6 address কত বিটের? *[BPSC Computer Operator 2021 CMPCT 781 (ET: N/A)]*

## 14. Write down the difference between IPv4 and IPv6. *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 1122-1123 (ET: BREB)]*

## 15. How many bits for IPv6? Write an example IPv6? *[WZPDCL Assistant Engineer (CSE) 2019 CMPCT 1150 (ET: KUET)]*

## 16. 10(a) Compare between IPv4 and IPv6 headers. *[47th BCS Computer Science (971) (ET: BPSC)]*

## 17. ১ (গ) IPv6 *[Gas Transmission Company Limited Sub Assistant Engineer (CSE) 26.11.2021 (ET: BUET)]*

## 18. What is IPv6? Why IPv6 needed? *[The Security Printing Corporation (Bangladesh) Ltd. Sub Assistant Maintenance Engineer 15.01.2022]*

# Flow Control & Data Link Layer (Stop-and-Wait) (18)

## 1. Spanning Tree Protocol (STP): Why is Spanning Tree Protocol used? Why do loops occur in switches, and how does STP work to prevent loops? *[Combined Bank Assistant Network Engineer 16-10-2026]*

## 2. A single-mode optical fiber communication link connects two locations 250\text{ km} apart using WDM technology with 50 channels, where each channel provides a bit rate of 10\text{ Gbps}. The refractive index of the fiber is 1.5, and data is transmitted using the Stop-and-Wait protocol. A 1\text{ GB} file is divided into suitable data frames, and after successfully receiving each frame, the receiver sends a 54-byte acknowledgment (ACK) back to the sender. Assuming no processing or queuing delay, determine the total time required to completely transfer the 1\text{ GB} file, including data transmission time, propagation delay, ACK transmission time, and the Stop-and-Wait waiting time. [BSCCPL AME 21-08-2026 (BUET)]

## 3. Excessive broadcast traffic in LAN. What is the cause and solution? *[RAKUB Assistant Network Engineer 05-06-2026]*

## 4. A satellite link has a one-way propagation delay of 250 ms and a transmission rate 1 Mbps. Frame size 1000 bytes, calculate utilization efficiency if stop-and-wait protocol is used what is the minimum window size required to achieve 100% efficiency. *[RAKUB Assistant Network Engineer 05-06-2026]*

## 5. Using an explanation of the difference between flow-control and congestion control, discuss the impact of a stable end-to-end latency. *[Combined 2 Bank (Sonali & Janata) Officer IT 04.10.2024 CMPCT 424 (ET: BIBM)]*

## 6. (খ) Congestion কী? Network-এ কীভাবে Congestion নিয়ন্ত্রণ করা যায়? আলোচনা করুন। *[18th NTRCA - College Lecturer (ICT) 13.07.2024 CMPCT 415 (ET: N/A)]*

## 7. Unit of data link layer? *[BCC Assistant Programmer 11.11.2023 CMPCT 547 (ET: N/A)]*

## 8. How STP works? Explain congestion control algorithm. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 842-843 (ET: N/A)]*

## 9. (ক) নেটওয়ার্কে ডাটা প্যাকেটে trailer কোথায় এবং কেন ব্যবহার করা হয়? উদাহরণ দিন। *[BPSC Sub-Assistant Engineer (Ministry of Food) 2021 CMPCT 775 (ET: N/A)]*

## 10. Host A is sending data to Host B over a full duplex link. A and B are using the sliding window protocol for flow control. The send and receive window size are 5 packets each. Data packets (sent only from A to B) are all 1000 bytes long and transmission time for such a packet is 50\mu\text{s}. Acknowledgement packets (sent only from B to A) are very small and require negligible transmission time. The propagation delay over the link is 200\mu\text{s}. What is the maximum achievable throughput in this communication? *[BAUST Assistant Programmer 2021 CMPCT 918 (ET: N/A)]*

## 11. What is the piggybacking and MAC Address? *[BOF Assistant Engineer (EEE/ME/CSE) 2021 CMPCT 921 (ET: N/A)]*

## 12. (i) Congestion Control কী? কী কী ভাবে Congestion Control করা যায়? *[BPSC Assistant Network Engineer 2020 CMPCT 950 (ET: N/A)]*

## 13. Two OSI layers which known as “flow Control” which are those? Write them and explain. *[Bangladesh Bank Assistant Programmer 2019 CMPCT 1156 (ET: DU)]*

## 14. What is piggybacking in Networking? Difference among Hub, Switch and Router. *[BCC-4TDC Assistant Programmer 2019 CMPCT 1161 (ET: BCC)]*

## 15. Explain IEEE 802.3 frame format. *[Multiple Ministry Assistant Programmer 2017 CMPCT 1233 (ET: N/A)]*

## 16. 7 (c) Describe CSMA/CD protocol for medium access control. *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 (ET: N/A)]*

## 17. How stop and wait ARQ is used for reliable data transfer? *[Combined Bank Senior Officer (IT) 31.01.2022]*

## 18. 10(b) Elaborate the processes of CSMA/CD and CSMA/CA. *[47th BCS Computer Science (971) (ET: BPSC)]*

# Network Topologies (16)

## 1. What is network topology? Define and describe different types of network topology. *[Combined Bank Assistant Network Engineer 16-10-2026]*

## 2. What is Star vs Mesh Topology? *[National Legal Aid Services Organization Assistant Maintenance Engineer 18.10.2025 CMPCT 1449 (ET: N/A)]*

## 3. (b) Define network topology and classify it. *[Cadet College (Combined) Lecturer ICT 11.05.2025 CMPCT 1446 (ET: N/A)]*

## 4. Write 4 topology name? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

## 5. What is Network Topology? Distinguish between Bus, Ring, Tree and Star topology. Discuss how the Bus topology works. *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 530 (ET: MIST)]*

## 6. What is Topology in data communication? What are differences between Bus, Ring, Tree and Star topology? Purpose of IEEE 802.11 committee. *[Combined Bank Senior Officer (IT) 13.10.2023 CMPCT 512 (ET: MIST)]*

## 7. What is Personal Area Network? What is needed component and explain? *[Mongla Port Authority Assistant Programmer 2023 CMPCT 572 (ET: N/A)]*

## 8. (খ) একটি নেটওয়ার্কে n সংখ্যক ডিভাইসের জন্যে Bus, Mesh এবং Star টপোলজিতে তারের লিংকগুলোর সংখ্যা কত? *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 628 (ET: N/A)]*

## 9. Write down the types of topology. *[BARI Assistant Maintenance Engineer 26.08.2022 CMPCT 702 (ET: N/A)]*

## 10. What is network topology? Write the name all different topology used in computer networking with example, diagram and their activities. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 673 (ET: N/A)]*

## 11. Write down the Disadvantages of Bus topology. *[DMLC Assistant Teacher (ICT) 2021 CMPCT 825 (ET: N/A)]*

## 12. (b) Define network topologies with features. *[National University Assistant Programmer 2020 CMPCT 977 (ET: DU)]*

## 13. (d) List some various types of Topologies. What are the factors to choose a topology? *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1030 (ET: N/A)]*

## 14. (খ) Bus and Ring টপোলজির মধ্যে কোনটি ভালো এবং কেন? *[16th NTRCA Lecturer (ICT) (CSE): 2019 CMPCT 1067 (ET: N/A)]*

## 15. Draw Different type of Network topologies and mention their features. *[Sonali & Janata Bank Senior Officer (IT/ICT) 2018 CMPCT 1166 (ET: N/A)], [Bangladesh Bank Data Entry Operator (IT) 2020 (ET: N/A)]*

## 16. Which topology is used when one PC relates to two servers, transfer data simultaneously? Justify your answer. *[Dutch Bangla Bank MTO Card Operation 16.02.2024 (ET: BUET)]*

# Email Architecture & Protocols (SMTP, POP3, IMAP) (15)

## 1. Sinthia wants to send an email to her friend (Afsana). He sends the email through application and transport layer. *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 CMPCT 1323 (ET: DU)]*
   * (a) Mention the protocol of application layer and transport layer.
   * (b) Write down the steps of Mail transfer from Afsana to Sinthia.

## 2. Which protocol is used for email received? *[BCC Assistant Programmer 11.11.2023 CMPCT 548 (ET: N/A)]*

## 3. Difference between: (i) SMTP and SNMP (ii) HTTP and HTTPs *[RAKUB Assistant Network System Engineer 03.11.2023 CMPCT 550 (ET: BIBM)]*

## 4. (a) Distinguish the purpose of SMTP and IMAP in email communication. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (CSE) 13.09.2022 CMPCT 688 (ET: N/A)]*

## 5. E-mail পাঠানো এবং রিসিভ করার জন্য একটি করে প্রোটোকলের নাম লিখ? *[PGCB Sub-Assistant Engineer (CSE) 30.09.2021 CMPCT 866 (ET: BUET)]*

## 6. Which of the following is correct email formate? (a) compact@webmail.com (b) compact@webmail@com (c) compact.webmail.com (d) None *[BCC Assistant Programmer 12.02.2021 CMPCT 812 (ET: BUET)]*

## 7. Email এর ক্ষেত্রে CC এবং BCC এর অর্থ কি বুঝায়? *[BPSC Computer Operator 2021 CMPCT 780 (ET: N/A)]*

## 8. Which protocol provides e-mail facility amount different hosts? *[BSEC Assistant Director (MIS) 2021 CMPCT 937 (ET: IBA)]*

## 9. ই-মেইল করার ক্ষেত্রে TO, CC ও BCC কোন ব্যবহার করা হয়? *[BPSC Ministry of Women and Children Affairs Computer Trainer 2021 CMPCT 945 (ET: N/A)]*

## 10. (a) What is SMTP? How SMTP works? *[BPSC Assistant Programmer (ICT) 2019 CMPCT 1143 (ET: N/A)]*

## 11. An email mailbox has a storage quota of 2 GB. The following storage is occupied: *[Bangladesh Bank Data Entry Operator 16.10.2026]*

   - Sent Items: 350 MB
   - Inbox: 1.25 GB
   - Trash: 900 KB
   - Drafts: 120 MB

   Given that 1 GB = 1,000 MB and 1 MB = 1,000 KB:

   1. How much mailbox storage is remaining?
   2. What should the email recipient do to receive a 300 MB file?

## 12. Show different steps of SMTP protocol using block diagram. 5 *[Ministry of Food Database Manager 29.11.2022 (ET: BPSC)]*

## 13. Which protocol is used to send email? *[BKKB Assistant Programmer 21.08.2026]*

## 14. ৭. Mail এ TO, CC, BCC এর কাজ কি? Mail server এর মধ্যে কি থাকে? *[Bakhrabad Gas Distribution Company Limited Sub Assistant Engineer (CSE) 19.11.2021 (ET: BUET)]*

## 15. How many types of email recipients are commonly used? *[BKKB Assistant Programmer 21.08.2026]*

# Physical Layer & Optical Fiber (Attenuation & Power Budget) (14)

## 1. A fiber optic network is designed using single-mode fiber with an attenuation of 0.35 dB/km. The network includes a splitter with a 14 dB loss as specified in the datasheet. Additionally, there are two mechanical splices (each with 0.1 dB loss) and two connectors (each with 0.75 dB loss). Given the following parameters:
   * **Transmitter Power: 5 dBm**
   * **Receiver Sensitivity: -14 dBm**
   * **Fiber Attenuation: 0.35 dB/km**
   **Calculate the maximum fiber length (D) that can be used between the OLT (Optical Line Terminal) and ONU (Optical Network Unit) while maintaining an acceptable signal level.** *[Islami Bank PLC Senior Officer (Network/System) 14.03.2025 CMPCT 1332 (ET: BUET)]*

## 2. (a) Why fiber optic cable is used in submarine instead of satellite? *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 CMPCT 431 (ET: BUET)]*

## 3. (b) Why the submarine cable is damaged under water? *[Bangladesh Submarine Cables PLC (BSCPLC) Assistant Manager (Engineering) 13.12.2024 CMPCT 432 (ET: BUET)]*

## 4. (ক) ফাইবার অপটিক ক্যাবলের গঠন ও বৈশিষ্ট্য ব্যাখ্যা করুন। *[17th NTRCA Lecturer (ICT) (CSE): 2023 CMPCT 614 (ET: N/A)]*

## 5. Write down the Working principle of Optical Fibre. *[MGMCL Assistant Manager (ICT) 20.05.2022 CMPCT 649 (ET: BUET)]*

## 6. Define the principle of data transmission through the fiber optic cable. *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 676 (ET: N/A)]*

## 7. Define the attenuation and dispersion in an optical fiber. Draw the block diagram of a long-haul optical fiber communication system. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 8. How can you do fix the signal attenuation problems? *[BOF Assistant Programmer 2022 CMPCT 734 (ET: MIST)]*

## 9. Where are the low loss transmission windows of silicon based optical fiber and Which window is the most popular in communication and wave. Draw diagram of a long haul WDM Transmission system. *[BTCL Assistant Manager (Technical) 2021 CMPCT 765 (ET: BUET)]*

## 10. A 1550nm fiber optic transmission Link if of 50km length without repeating with a signal mode fiber having loss of 0.2dB/km. The fiber is joined ever 2km with conductor each with 0.5dB loss. Determine the minimum average power which should be lunched in to the fiver in order to Tarantion an average optical power level of 10 micro-watts at the receiver. *[BTCL Assistant Manager (Technical) 2021 CMPCT 766 (ET: BUET)]*

## 11. কোন মাধ্যমে আলোর Pulse ব্যবহৃত হয়? *[BPSC Computer Operator 2021 CMPCT 781 (ET: N/A)]*

## 12. What is 3dB? *[BTRC Assistant Director (Technical) 2019 CMPCT 1145-1146 (ET: N/A)]*

## 13. From single mode fiber and multimode fiber which one is suitable for LAN? *[NWPGCL Assistant Engineer (CSE) 2019 CMPCT 1153 (ET: RUET)]*

## 14. Answer the following: *[BTCL Assistant Engineer (CSE) 10.01.2017]*
   (a) The attenuation of a signal is -10dB. What is the final signal power of it was originally 5W?
   (b) A signal has passed through three cascaded amplifiers, each with a 4dB gain.
   (c) If the bandwidth of the channel is 5Kbps, how long does it take to send a frame of 100000 bits out of this device?

# Digital Modulation & Signal Processing (BPSK, QPSK) (12)

## 1. A net link utilizes 16QAM. If the underlying signal system operates at bound rate 2400 Baud. Calculate exact Corresponding data in bps. *[RAKUB Assistant Network Engineer 05-06-2026]*

## 2. Draw Bit Error Rate vs Signal to Noise Ratio curve of QPSK and BPSK. *[NWPGCL Assistant Manager (ICT) 12.01.2024 CMPCT 293 (ET: BUET)]*

## 3. What is baseband and passband frequency? *[Bangladesh Livestock Research Institute Assistant Maintenance Engineer 20.05.2023 CMPCT 499 (ET: N/A)]*

## 4. অথবা, (ক) Low-pass Channel এবং Band-pass Channel এর মধ্যে উদাহরণসহ পার্থক্য লিখুন। *[17th NTRCA Lecturer (ICT) (ICT): 2023 CMPCT 628 (ET: N/A)]*

## 5. What is modulation? Why is it necessary? *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 637 (ET: N/A)]*

## 6. Amplitude Modulation related problem. (Approximate) *[NPCBL Executive Trainee (IT) 2022 CMPCT 644 (ET: BUET)]*

## 7. Compare between (i) AM and ASK and (ii) FM and FSK considering modulation scheme, bandwith requirement, noise tolerance and circuit complexity. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 8. What are the advantages of PSK and explain why coherent detection is necessary for demodulating the PSK signal? *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 9. Draw the constellation diagram of QPSK, 8-PSK and 32-QAM. Why these multilevel signals prefereed and what are the challenges for multilevel modulation? *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 10. a) What is QAM? Explain it. *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1030 (ET: N/A)]*

## 11. b) Draw diagram for 16 QAM having? (i) 3 amplitudes, 12 phases (ii) 4 amplitudes, 8 phases *[BPSC Assistant Maintenance Engineer (ICT) 2020 CMPCT 1030-1031 (ET: N/A)]*

## 12. An analog signal has a bit rate of 8000 bps and a baud rate of 1000 baud. How many data elements are carried by each signal element? How many signal elements are need? *[Sonali Bank Ltd. Officer IT 2021 (ET: N/A)]*

# Network Services (DHCP, NAT) (11)

## 1. NAT Stands for __________? *[BARI Assistant Maintenance Engineer 10.05.2024 CMPCT 1461 (ET: N/A)]*

## 2. What is the DHCP in computer networking? *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 405 (ET: N/A)]*

## 3. What is the NAT in Computer networking? *[BRiCM Assistant Maintenance Engineer 24.02.2024 CMPCT 405 (ET: N/A)]*

## 4. Which two services are required to enable a computer to receive dynamic IP address and access internet using domain names? *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 634 (ET: N/A)]*

## 5. What is DHCP Server and why it is needed in a computer network. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 670 (ET: N/A)]*

## 6. What is APIPA? *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 840 (ET: N/A)]*

## 7. (b) Explain the message flow between a DHCP server and client. Show necessary timing diagram. *[BPSC Sub-Assistant Engineer (Ministry of Agriculture) 2021 CMPCT 799 (ET: N/A)]*

## 8. What do you mean by DHCP server? Explain the benefits of using dedicated DHCP server. Briefly describe the main benefits of using IPv6 protocol. *[BPSC Assistant Programmer (Ministry of Health) 2021 CMPCT 914 (ET: N/A)]*

## 9. ১৬. DHCP uses UDP port _____ for sending data to the server. *[BPSC Ministry of Women and Children Affairs Assistant Programmer (CSE) 2021 CMPCT 942 (ET: N/A)]*

## 10. DHCP কি? DHCP কিভাবে কাজ করে লিখুন। *[NWPGCL Assistant Manager(ICT) 2020 CMPCT 1043 (ET: DPI)]*

## 11. Write the disadvantage of manual IP. Name the protocol of dynamic IP assigning. DHCP how works? *[BTCL Assistant Manager (Technical) 2017 CMPCT 1255 (ET: N/A)], [BTCL Assistant Engineer (CSE) 10.01.2017]*

# Pulse Code Modulation (PCM) & Signal Processing (7)

## 1. A PCM system have step resolution of 2V. Sinusoidal signal amplitude 10V. SNR=? And total number of bits=? *[DPDC Assistant Engineer (CSE) 17.10.2025 CMPCT 1453 (ET: N/A)], [BTCL Assistant Manager (Technical) 2021 CMPCT 765 (ET: BUET)]*

## 2. Draw Delta modulation figure and math. (Approximate) *[NPCBL Executive Trainee (IT) 2022 CMPCT 648 (ET: BUET)]*

## 3. A singla-tone message signal of bandwidth 4KHZ and amplitude 10V is transmitted by \Delta-modulation with step size 2V. Determine the data rate so that slope overloading noise is the minimum. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 4. A single-tone message signal of bandwidth 4 KHZ is sampled by using a pulse train of frequency 200% higher than the Nyquist rate of the message signal to obtain PAM signal. The duty cycle of the pulse train is 20%. By drawing the amplitude spectrum of the PAM signal, determine its bandwidth. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 676 (ET: N/A)]*

## 5. Define pulse amplitude modulation. Explaine the different type of computer network. *[Sonali & Janata Bank Officer (IT/ICT) 2019 CMPCT 1107 (ET: AUST)]*

## 6. Consider an audio signal with spectral component limited to the frequency band to 3300Hz. Assume that a sampling rate of 8000s/s with be used to generate a signal power to average needs to be 30dB. *[NWPGCL Assistant Engineer (CSE) 2019 CMPCT 1154 (ET: RUET)]*
   a) What the minimum number of bit per sample?
   b) Calculate the minimum channel bandwidth required for transmission of such a PCM signal.

## 7. A voice signal is band-limited to 4 kHz. Each sample is quantized using 256 discrete levels. Find the resulting bit rate in a Pulse Code Modulation (PCM) system. *[Combined Bank Assistant Programmer 22.05.2026]*

# Application Layer & Well-Known Port Numbers (6)

## 1. Full Form and Port Number – SSH, FTP, SMTP, DNS, IMAP. *[BEPRC Assistant Programmer 08.08.2026 (ET: N/A)]*

## 2. What is the port number used by DNS? *[BBA Assistant Programmer 12.07.2025 CMPCT 1432 (ET: BUET)], [BCC Assistant Programmer 18.10.2025 CMPCT 1442 (ET: BCC)], [BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

## 3. HTTPS এর পোর্ট নাম্বার কত? *[BARI Assistant Maintenance Engineer 15.11.2025 CMPCT 1451 (ET: N/A)]*

## 4. Write the port address of the following applications of data communications. (i) HTTP; (ii) HTTPS; (iii) FTP; (iv) SMTP; (v) POP *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 671 (ET: N/A)]*

## 5. Describe TCP/IP protocols and its ports. *[BDCCL Assistant Engineer (Network) 2022 CMPCT 742 (ET: N/A)]*

## 6. A server has port number 1223. A user is requesting the server (www.example.com) but it is showing server is not reached. How can you solve this? *[Microcredit Regulatory Authority Assistant Maintenance Engineer 2020 CMPCT 1032 (ET: BUET)]*

# Switching Techniques (Circuit vs Packet Switching) (6)

## 1. Why is packet switching more suitable for internet communication? *[NPCBL Sub-Assistant Engineer (Cyber Security Analyst) 11.07.2026 (ET: N/A)]*

## 2. Difference between circuit switching and packet switching. Identify which of the two is predominantly used in Internet communication and justify why? *[BUET Assistant Programmer 21.06.2025 CMPCT 1435 (ET: BUET)]*

## 3. (c) Compare circuit switching and packet switching. *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Director (ICT) (CS/CSE) 29.05.2025 CMPCT 1353 (ET: N/A)]*, *[BPSC (Ministry of Power, Energy & Mineral Resources) Assistant Maintenance Engineer 30.05.2025 BTBX 72 (ET: BPSC)]*

## 4. Do you prefer packet switching compared to circuit switching in communication network? If Yes, why? How does packet switching work step by step? What applications use packet switching? *[Rupali Bank Ltd. Assistant Network Engineer 04.11.2023 CMPCT 536 (ET: MIST)]*

## 5. Why is packet suiting suitable for digital data transmission? *[BPSC (Ministry of Agriculture) Assistant Programmer 15.02.2022 CMPCT 681 (ET: N/A)]*

## 6. Explain packet switching. A packet passes through 4 routers with each router introducing 2 ms processing delay. Transmission delay per link is 5 ms. Calculate total end-to-end delay (ignore propagation). *[Combined Bank Assistant Engineer (IT) / AME 24.01.2026]*

# WAN Technologies (SONET/SDH, ATM, WDM) (6)

## 1. White short notes on: (i) SONET/SDH; (ii) IP telephony; (iii) WDM technology; (iv) ATM network *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 2. Write down the difference between IPoE and PPPoE. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 839-840 (ET: N/A)]*

## 3. (c) Explain IPTV and VOIP. *[BPSC Workshop Maintenance Engineer (CSE) 2021 CMPCT 794 (ET: N/A)]*

## 4. Write the full form of the given technologies CX, IGW and IIG. Write feature of there technologies. *[BTRC Assistant Director (Technical) 2021 CMPCT 806 (ET: IBA)]*

## 5. TSCM এর কাজ কী? VoIP পরিচালনায় কী কী সরঞ্জামের প্রয়োজন হয়? *[BTRC Sub-Assistant Director (Technical) 2021 CMPCT 810 (ET: IBA)]*

## 6. 6. (b) What are the different data rates of T<sup>1</sup>, T<sup>3</sup>, SONET and SDH? (3 marks) *[NTMC Assistant Maintenance Engineer (AME) 06.06.2022 (ET: BPSC)]*

# Network Layer (Packet Fragmentation & Tunneling) (6)

## 1. (a) How do you define packet fragmentation? Explain briefly the transparent and non-transparent fragmentation with necessary diagram. *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 481 (ET: N/A)]*

## 2. (b) Describe briefly the TCP/IP tunneling using appropriate diagram. *[BPSC (Multiple Ministry) Assistant Programmer (CSE) 19.07.2023 CMPCT 482 (ET: N/A)]*

## 3. Why network need packet fragmentation? Define different types of packet fragmentation with necessary diagram. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 666 (ET: N/A)]*

## 4. Suppose a 22-byte packet is to be transmitted through a network of \text{MTU} = 3\text{ byte}. The elementary fragment size is 1\text{ byte}. Show the segment numbering of the above packet. Packet number is 217. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (CSE) 2022 CMPCT 667 (ET: N/A)]*

## 5. 5 (b) Explain different types of packet fragmentation with necessary diagram. Suppose a 29-byte packet is to be transmitted through a network of MTU-3 byte. The elementary fragment size is 1 byte. Show the segment numbering of the above packet [Packet No-213] 5 marks *[Ministry of Food Network/Website Manager 30.11.2022 (ET: BPSC)]*

## 6. 7 (b) Why is IP considered as a best effort protocol? *[BPSC (Security Services Division) Assistant Maintenance Engineer 15.12.2021 (ET: N/A)]*

# Satellite Communication (4)

## 1. (b) Difference between active and passive satellites. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 695 (ET: N/A)]*

## 2. (c) Briefly describe different types of earth orbital satellite. *[BPSC (Ministry of Home Affairs) Senior Computer Operator (ICT) 13.09.2022 CMPCT 695 (ET: N/A)]*

## 3. Satellite ভিত্তিক যোগাযোগের একটি অসুবিধা লিখুন। *[DMLC Assistant Teacher (ICT) 2021 CMPCT 825 (ET: N/A)]*

## 4. How does mobile work? How many satellites are required to cover the earth? *[Bangladesh Bank Assistant Maintenance Engineer 2011 CMPCT 1279-1280 (ET: N/A)]*

# Address Resolution (ARP & RARP) (4)

## 1. (a) Discuss the main role of Address Resolution Protocol (ARP) in the network layer of TCP/IP protocol suite. *[BPSC (Multiple Ministry) Assistant Programmer (ICT) 19.07.2023 CMPCT 490 (ET: N/A)]*

## 2. What is ARP? Briefly explain ARP. *[RAKUB Network System Engineer (PO) 10.10.2021 CMPCT 841-842 (ET: N/A)]*

## 3. 2(a) What are the purposes of using the protocols ARP and DVR? Explain with examples. *[47th BCS Computer Science (971) (ET: BPSC)]*

## 4. ARP used in TCP/IP for perform some operation, write the functions of ARP. *[Sonali and Developement Bank Senior Officer (IT) 03.11.2020]*

# Analog Modulation & Radio Receivers (3)

## 1. With appropriate figures, distinguish between homodyne and heterodyne detection processes. Draw the block diagram of a super heterodyne AM receiver. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 2. Difference between AM and FM. (a) Which is prefer for long distance communication? (b) Which has low distortion? (c) Which has low interference? *[EGCB Assistant Engineer (CSE) 2022 CMPCT 716 (ET: BUET)]*

## 3. A sinusoidal modulating waveform of amplitude 5V and frequency of 2 kHz is applied to FM generator, which has a frequency sensitivity of 40Hz/volt. Calculate the frequency deviation, modulation index and bandwidth. *[BOF Assistant Programmer 2022 CMPCT 734 (ET: MIST)]*

# Spread Spectrum & Multiple Access (CDMA, FHSS, DSSS) (3)

## 1. What are the limitaions of CDMA? *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 2. Mention the basic differences between frequency-hopped spread spectrum (FHSS) and direct sequence spread spectrum (DSSS) techniques. *[BPSC (Ministry of Home Affairs) Assistant Database Administrator (ICT) 2022 CMPCT 675 (ET: N/A)]*

## 3. What is CDMA? Briefly explain. *[BREB Assistant Junior Engineer (IT) 2019 CMPCT 1122 (ET: BREB)]*

# Line Coding & Digital Encoding (2)

## 1. Assume we want to transmit the following binary string: 01001110. Show the resulting signal on the one using the following line coding techniques: (i) NRZ-L (ii) Manchester NRZ (iii) Unipolar RZ (binary string: 11011000100) *[BPSC (Ministry of Home Affairs) Assistant Engineer 17.05.2022 CMPCT 638 (ET: N/A)]*

## 2. What is Line coding? What is the different line coding techniques? *[SPCBL Assistant Maintenance Engineer 20.11.2021 CMPCT 869-870 (ET: N/A)]*

# VLANs & Subnetting Comparison (2)

## 1. A large organization wants to isolate different departments and user groups within the same physical network to improve security, reduce broadcast traffic, and manage network resources efficiently. The network administrator is considering either subnetting or VLANs to achieve this isolation. Compare subnetting and VLANs in this scenario and determine which technique is more appropriate for logical network isolation, explaining how the selected technique improves security and traffic management. [BSCCPL AME 21-08-2026 (BUET)]

## 2. What is VLAN? Difference between static and dynamic VLAN. *[RAKUB Assistant Network System Engineer 03.11.2023 CMPCT 550 (ET: BIBM)]*

# High Availability & Redundancy Protocols (VRRP, HSRP) (1)

## 1. State the network protocol of VRRP? *[DESCO Sub-Assistant Engineer 20.06.2025 CMPCT 1359 (ET: BUET)]*
