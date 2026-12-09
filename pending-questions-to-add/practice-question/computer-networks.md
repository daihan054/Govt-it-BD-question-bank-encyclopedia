<!-- TOC START -->
**Table of Contents** — 16 subtopics · 115 questions

MCQ **practice questions** for **Computer Networks**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [OSI & TCP-IP Model (21)](#osi--tcp-ip-model-21)
- [LAN Technologies & Media Access (18)](#lan-technologies--media-access-18)
- [Network Devices & Configuration (12)](#network-devices--configuration-12)
- [Networking Fundamentals & Terminology (10)](#networking-fundamentals--terminology-10)
- [Data Link Layer & Flow Control (9)](#data-link-layer--flow-control-9)
- [Multiplexing & Data Rate (9)](#multiplexing--data-rate-9)
- [Application Layer Protocols (8)](#application-layer-protocols-8)
- [Data Transmission & Modes (5)](#data-transmission--modes-5)
- [Routing Protocols (5)](#routing-protocols-5)
- [Subnetting & IP Addressing (4)](#subnetting--ip-addressing-4)
- [Error Detection & Correction (3)](#error-detection--correction-3)
- [Physical Layer & Transmission Media (3)](#physical-layer--transmission-media-3)
- [Switching Techniques (3)](#switching-techniques-3)
- [Network Topologies (2)](#network-topologies-2)
- [Network Types & Topology (2)](#network-types--topology-2)
- [Wireless & Mobile Communication (1)](#wireless--mobile-communication-1)

<!-- TOC END -->

---

## OSI & TCP-IP Model (21)


1. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 446]*  
   | List-I | List-II |
   |---|---|
   | A. Session layer | 1. Connects DCE into physical channel. |
   | B. Transport layer | 2. Provides end to end connectivity. |
   | C. Application layer | 3. Provides organized means to exchange data between users. (Like synchronization points). |
   | D. MDI (Medium Dependent Interface) | 4. Supports an end user process and performs required file transfer. |

   (a) A-3, B-4, C-2, D-1  
   (b) A-3, B-2, C-4, D-1  
   (c) A-2, B-4, C-1, D-3  
   (d) A-4, B-3, C-2, D-1

   answer: b — A-3, B-2, C-4, D-1  
   explanation: Session layer provide organized means to exchange data between uses. Layer support an end user process and performs required file transfer. Transport layer provides end to end connectivity. Medium dependent interface connects DCE into physical channel.

2. **Which of the following OSI level is more closely related to the physical communications facilities?** *[nipu bhai mcq 446]*  
   (a) Application  
   (b) Session  
   (c) Network  
   (d) Data link

   answer: d — Data link  
   explanation: OSI model layer division is as application layer, session layer, transport layer, network layer, data link layer, physical layer. Hence the ISO level which is more closely related to the physical communication facilities is data link layer among other given layers.

3. **Match the following:** *[nipu bhai mcq 446]*  
   | List-I | List-II |
   |---|---|
   | A. Data link layer | 1. The lowest layer whose function is to activate, deactivate and maintain the circuit between DTE and DCE. |
   | B. Physical layer | 2. Performs routing and communication. |
   | C. Presentation layer | 3. Detection and recovery from errors in the transmitted data. |
   | D. Network layer | 4. Concerned with for the syntax of the data. |

   (a) A-3, B-1, C-4, D-2  
   (b) A-2, B-1, C-4, D-3  
   (c) A-4, B-1, C-2, D-3  
   (d) A-2, B-1, C-3, D-4

   answer: a — A-3, B-1, C-4, D-2  
   explanation: Data link layer: It is associated with the detection and recovery from the errors in the transmitted data. Physical layer: It is the lowest layer whose function is to activate, deactivate and maintain the circuit between Data Terminal Equipment (DTE). Presentation layer: It is concerned with the syntax and semantics of the information exchanged between two systems. Network layer: This layer has some specific responsibilities: (i) Logical addressing [communication] (ii) Routing

4. **Choose the best matching between List-I and List-II.** *[nipu bhai mcq 447]*  
   | List-I | List-II |
   |---|---|
   | P. Data link layer | 1. Ensures reliable transport of data over physical point-to-point link |
   | Q. Network layer | 2. Encodes / decodes data for physic transmission |
   | R. Transport layer | 3. Allow end-to-end communication between processes |
   | | 4. Routes data from one network node to the next |

   (a) P-1, Q-4, R-3  
   (b) P-2, Q-4, R-1  
   (c) P-2, Q-3, R-1  
   (d) P-1, Q-3, R-2

   answer: a — P-1, Q-4, R-3  
   explanation: P. Data link layer: 1. Ensures reliable transport of data over a physical point-to point link-Reliable mens error correction and detection done by Data link layer. Q. Network layer: 4. Routes data from one network node to the next according to routing algorithm. R. Transport layer:

5. **Which of the following connectivity devices typically work at the physical layer of the OS model?** *[nipu bhai mcq 447]*  
   (a) Routers  
   (b) Bridges  
   (c) Repeaters  
   (d) Gateways

   answer: c — Repeaters  
   explanation: Router — network layer Bridges — data link layer Repeater — physical layer Gateways — application layer

6. **Which statement is/are false about OSI and TCP/ IP model.** *[nipu bhai mcq 449]*  
   (a) All the functions of TCP/IP layers are fully implemented.  
   (b) TCP/IP appears prior to OSI model.  
   (c) OSI model appears prior to TCP/IP model.  
   (d) Open system inter-communication is not possible with TCP/IP model.

   answer: c, d  
   explanation: TCP/IP was built and in use before the OSI model was published, so (b) is true and (c) is false. Open system inter-communication is exactly what TCP/IP makes possible, so (d) is false too. The two false statements are therefore (c) and (d).

7. **Which of the following is/are true about TCP** *[nipu bhai mcq 449]*  
   (a) In TCP, a unique sequence number is assign to each byte.  
   (b) In TCP, TCP leader size should be minimum 20 byte.  
   (c) Minimum value of thunder length field is 0101 to achieve TCP Header size 20 byte.  
   (d) If the size of data is less than the TCP Header size then that problem is called silly window syndrome.

   answer: a, b, c, d  
   explanation: All four statements hold for TCP. Every byte of the stream gets its own sequence number, the header is 20 bytes at minimum, the header length field value 0101 (5 words of 4 bytes) gives that 20-byte header, and the receiver advertising a window smaller than one segment is the silly window syndrome.

8. **Which of the following assertions is FALSE about the Internet Protocol (IP)?** *[nipu bhai mcq 451]*  
   (a) It is possible for a computer to have multiple IP addresses.  
   (b) IP packets from the same source to the same destination can take different routes in the network.  
   (c) IP ensures that a packet is farwarded if it is unable to reach its destination within a given number of hopes.  
   (d) The packet source cannot set the route of an outgoing packets; the route is determined only by the routing tables in the routers on the way.

   answer: d — The packet source cannot set the route of an outgoing packets; the route is determined only by the routing tables in the routers on the way.  
   explanation: Consider each choice separately Choice (a): It is possible for a computer to have multiple IP addresses-IP addresses specify the network connection not to a host computer so if a host computer moves from one network to another, its IP address must change. In the network the IP address for a computer is unique but when we move the host computes from one network to another network, its IP address must be changed. Choice (b): IP packets from the same source to the same destination can take different routes in the network. In packet switching network the routes are determined by routing algorithms. It may be possible that different networks follow different routing algorithms so the statement is true. Choice (c): IP ensures that a packet is discarded if it is unable to reach its destination within a given number of hops, so statement is true. Choice (d): The packet source cannot set the route of an outgoing packet, the route is determined only by the routing tables in the routers on the way. The usual IP routing algorithm employs an internet routing table on each machine (computer) that stores informations about possible destination and how to reach them. Because both hosts (computer) and routers route datagrams both have IP routing tables so the statement is false.

9. **End-to-end connectivity is provided from host-to-host in** *[nipu bhai mcq 455]*  
   (a) Network layer  
   (b) Session layer  
   (c) Data link layer  
   (d) Transport layer

   answer: d — Transport layer  
   explanation: Network layer provides host-to-host connectivity. Hop-to-hop connectivity is provided by data link layer. Transport layer provides end to end (process-to-process) connectivity.

10. **How many bits internet address is assigned each host on a TCP/IP internet which is used all communication with the host?** *[nipu bhai mcq 468]*  
   (a) 16 bits  
   (b) 32 bits  
   (c) 48 bits  
   (d) 64 bits

   answer: b — 32 bits  
   explanation: Internet address has 32 bits, which is assigned to each host for communication on network.

11. **An example of a network layer is** *[nipu bhai mcq 468]*  
   (a) Internet Protocol (IP)-ARPANET  
   (b) X.25 Packet Level Protocol (PLP)-ISO  
   (c) Source routing and domain naming-USENE  
   (d) All of these

   answer: d — All of these  
   explanation: Internet protocol (IP-ARPANET, X.25 packet level protocol-ISO and source routing and domain. naming-USENET are example of network layer.

12. **At which layer of the OSI model the router configuration problem reside** *[nipu bhai mcq 468]*  
   (a) Transport  
   (b) Network  
   (c) Logical Link  
   (d) Physical

   answer: b — Network  
   explanation: Routers are the networking devices that operate on network layer. Hence at network layer, the router configuration problem reside.

13. **Which of the following TCP/IP internet protocol a diskless machine uses to obtain its IP address from a server?** *[nipu bhai mcq 469]*  
   (a) RDP  
   (b) RARP  
   (c) RIP  
   (d) X 25

   answer: b — RARP  
   explanation: The reverse address resolution protocol (RARP) is an obsolete computer network protocol used by a client computer to required is IP address from a computer network, when all it has available is its link layer or hardware address such as the MAC address

14. **Which TCP/IP transport layer protocol is faster?** *[nipu bhai mcq 469]*  
   (a) ICMP-because it is connection-oriented  
   (b) TCP-because it is connected-oriented  
   (c) UDP because it is connection-less  
   (d) IP-because it is connection-less

   answer: c — UDP because it is connection-less  
   explanation: Both ICMP and IP are network layer protocols not transport layers protocols. TCP and UDP are both transport layer protocols, but UDP is faster than TCP because UDP is a connectionless service

15. **What is the maximum size of data that the application layer can pass on the TCP layer below?** *[nipu bhai mcq 470]*  
   (a) Any size  
   (b) 116 byte  
   (c) 216 byte  
   (d) 1500 byte

   answer: a — Any size  
   explanation: Application layer does not has any limit for data size. So it can pass any size of data to TCP layer

16. **In TCP, a unique sequence number is assigned to each** *[nipu bhai mcq 470]*  
   (a) Byte  
   (b) Word  
   (c) Segment  
   (d) Message

   answer: a — Byte  
   explanation: TCP has responsibility to provide a reliability, end to end two-way data transmission in the form bytes.

17. **Which one of the following statements is FALSE?** *[nipu bhai mcq 471]*  
   (a) TCP guarantees a minimum communication rate  
   (b) TCP ensures in-order delivery  
   (c) TCP reacts to congestion by reducing sender window size  
   (d) TCP employs retransmission to compensate for packet loss

   answer: a — TCP guarantees a minimum communication rate  
   explanation: Some of the services that TCP does not provide. It does not guarantee a minimum transmission rate, a sending process is not permitted to transmit at any rate it wishes, the sending rate is regulated by TCP congestion control, or it may force the sender to send at a low average rate. Hence 1st statement is false. All other statements are true.

18. **In TCP, a unique sequence number assigned to each** *[nipu bhai mcq 471]*  
   (a) Byte  
   (b) Word  
   (c) Segment  
   (d) Message

   answer: d — Message  
   explanation: TCP sequences each byte in the packet. Assigning a sequence number to indicate the first byte in a multi-byte packet does this. The second packet will have a sequence number equal to the first sequence number plus the number of bytes in the first packet.

19. **Error control is a mandatory service of** *[nipu bhai mcq 472]*  
   (a) Network layer  
   (b) Transport layer  
   (c) Session layer  
   (d) Data link layer

   answer: d — Data link layer  
   explanation: Protocol does not implement all the services but there are some mandatory services as in data link layer, error, control is mandatory service.

20. **Which layer of OSI model is responsible for compression and decompression of data?** *[nipu bhai mcq 473]*  
   (a) Application  
   (b) Presentation  
   (c) Session  
   (d) Transport

   answer: b — Presentation  
   explanation: Presentation layer is OSI model is responsible for data compression and decompression of data.

21. **At network layer protocol defined by TCP/IP is** *[nipu bhai mcq 473]*  
   (a) TCP  
   (b) UDP  
   (c) IP  
   (d) None of these

   answer: c — IP  
   explanation: IP is a network layer protocol.

## LAN Technologies & Media Access (18)


1. **Which one of the following is not a class of LAN** *[nipu bhai mcq 442]*  
   (a) Broadband  
   (b) CSMA/CD  
   (c) Token bus  
   (d) Token ring

   answer: a — Broadband  
   explanation: Broadband is not used in LAN. CSMA/CD, Token Bus (this is a logical LAN topology), and Token Ring are all access methods or protocols used in Local Area Networks (LANs) to manage how devices share the communication medium. Broadband, on the other hand, refers to a type of transmission or network connection, typically used in Wide Area Networks (WANs) and internet access specifically tied to LAN communication protocols.

2. **Local area networks can transmit** *[nipu bhai mcq 454]*  
   (a) Faster than telecommunications over public telephone lines.  
   (b) Slower than telecommunications over public telephone lines.  
   (c) Using twisted-pair wiring or coaxial cables.  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)  
   explanation: Local area network can transmit faster than telecommunications over public telephone lines because they uses twisted pair wiring or coaxial cable, which has faster data transmission rate.

3. **FDDI is** *[nipu bhai mcq 454]*  
   (a) Ring network  
   (b) Star network  
   (c) Mesh network  
   (d) Bus based network

   answer: a — Ring network  
   explanation: Fiber Distributed Data Interface (FDDI) is a local area network. It supports data rates of 100 Mbps and provides a high speed alternative to Ethernet and Token Ring. It is a ring network.

4. **What is the default maximum packet size for 16 MB Token Ring Network?** *[nipu bhai mcq 455]*  
   (a) 576 bytes  
   (b) 1101 bytes  
   (c) 2202 bytes  
   (d) 4352 bytes

   answer: d — 4352 bytes  
   explanation: 16 MB token ring has min packet size is 576 B, maximum and default packet size is 4352B.

5. **PURE ALOHA** *[nipu bhai mcq 456]*  
   (a) Does not require global time synchronization  
   (b) Does require global time synchronization  
   (c) Both (a) and (b)  
   (d) None of these

   answer: a — Does not require global time synchronization  
   explanation: Pure ALOHA does not require global time synchronization. If the frames are destroyed when collision occurs, the sender just waits a random amount of time and sends it again. The waiting time must be random or the same frames will collide over and over, in lock step.

6. **Slotted ALOHA** *[nipu bhai mcq 456]*  
   (a) Divide time into discrete intervals  
   (b) Require global time synchronization  
   (c) Both (a) and (b)  
   (d) None of these

   answer: a — Divide time into discrete intervals  
   explanation: Slotted ALOHA divide time into discrete intervals, each interval corresponding to one frame.

7. **CSMA/CD** *[nipu bhai mcq 456]*  
   (a) Is an important protocol  
   (b) Is IEEE 802.3 (ethernet)  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  
   explanation: Carrier-sense multiple access with collision. detection (CSMA/CA) is a media control method used in ethernet technology for LAN. It uses a carrier-sending scheme in which a transmitting station detects collision by sensing. transmission from other stations while transmitting a frame.

8. **In the carrier sense network if the prevailing condition is a 'channel busy, then if the technique used is** *[nipu bhai mcq 456]*  
   (a) Non-persistent then it results in randomized wait and sense.  
   (b) 1-persistent then the channel is continually sensed.  
   (c) p-persistent then randomized retransmission is done,  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  
   explanation: 1-persistent: When the transmitting node is ready to transmit it senses the transmission medium for idle or busy. If idle, then it transmits immediately. Non-persistent: When the transmitting node is ready to transmit data, it senses the transmission medium for idle or busy. If idle, then it transmits immediately. If busy, then it waits for a random period of time before repeating the whole cycle again. P-persistent: When the transmitting node is ready to transmit data, it senses the transmission medium for idle or busy. If idle, then it transmits a frame with probability 'p'. If busy, then it senses the transmission medium continuously until it becomes idle, the transmits with probability 'p'.

9. **In some types of networks, a special packet called the token is used to guarantee access to the network media which of the following network can't use this method?** *[nipu bhai mcq 458]*  
   (a) ARCnet  
   (b) FDDI  
   (c) ATM  
   (d) Token Ring

   answer: c — ATM  
   explanation: Asynchronous transfer mode (ATM) is a tele-communication concept for carriage of a compute range of user traffic, including voice, data and video signals. It was designed for a network that must handle both traditionals high-throughput data traffic and real-time, low-latency context such as voice and video.

10. **In the Ethernet network, what method is used to access the media?** *[nipu bhai mcq 458]*  
   (a) Demand priority  
   (b) CSMA/CD  
   (c) Polling  
   (d) CSMA/CA

   answer: b — CSMA/CD  
   explanation: CSMA/CD is used on ethernet to access the media.

11. **Consider's be the average number of new frames generated per frame time. If s > 1, then (nearly)** *[nipu bhai mcq 458]*  
   (a) Frame not at all collide  
   (b) Every frame will suffer collision  
   (c) Maximum utilization of channel  
   (d) No change in throughput

   answer: b — Every frame will suffer collision  
   explanation: S > 1, the user is generating frames at a higher rate than the channel can handle and nearly every frame will suffer collisions.

12. **A 2 Km long broadcast LAN has 10^7 bps bandwidth and uses CSMA/CD. The signal travels along the wire at 2 × 10^8 m/s. What is the minimum packet size that can be used on this network?** *[nipu bhai mcq 459]*  
   (a) 50 bytes  
   (b) 100 bytes  
   (c) 200 bytes  
   (d) None of these

   answer: d — None of these  
   explanation: In CSMA/CD the minimum frame size = 2 × Z × Data rate (Bandwidth) ∵ Z = d / v = Distance / Velocity d = 2 Km = 2 × 10^3 m v = 2 × 10^8 m/sec Z = d / v = (2 × 10^3 m) / (2 × 10^8 m/sec) = 10^-5 sec Data rate = 10^7 bps Minimum packet size = 2 \* 10^-5 \* 10^7 = 2 \* 10^2 = 200 bits = 200 / 8 = 25 bytes

13. **A and B are the only two stations on an Ethernet. Each has a steady queue of frames to send. Both A and B attempt to transmit a frame, collide, and A wins the first back off race. At the end of this successful transmission by A, both A and B at tempt to transmit and collide. The probability that A wins the second back off race is—** *[nipu bhai mcq 459]*  
   (a) 0.5  
   (b) 0.625  
   (c) 0.75  
   (d) 1.0

   answer: b — 0.625  
   explanation: When both station A and B transmit and collied: Probability of A win 1 back off race = 1/4 = 0.25 When again A and B transmit and collied Probability of A win 2nd backoff race = 5/8 = 0.625

14. **Which of the following statements is TRUE about CSMA/CD** *[nipu bhai mcq 460]*  
   (a) IEEE 802.11 wireless LAN runs CSMA/CD protocol  
   (b) Ethernet is not based on CSMA/CD protocol  
   (c) CSMA/CD is not suitable for a high propagation delay network like satellite network  
   (d) There is no contention in a CSMA/CD network

   answer: c — CSMA/CD is not suitable for a high propagation delay network like satellite network  
   explanation: IEEE 802.11 wireless LAN run CSMA/CA instead of CSMA/CD, while ethernet uses CSMA/CD. - In CSMA/CD network more one station can transmit data at a same time, hance contention possible. - CSMA/CD is not used for network which has high propagation delay since, efficiency will be very less when collision is happen.

15. **Which of the following is not a field in the Ethernet message packet?** *[nipu bhai mcq 465]*  
   (a) Type  
   (b) Data  
   (c) Pin-code  
   (d) Address

   answer: c — Pin-code  
   explanation: Pincode is not related to ethernet message packet.

16. **Contention is** *[nipu bhai mcq 469]*  
   (a) One or more conductors that serve as a common connection for a related group of devices.  
   (b) A continuous frequency capable of being modulated or impressed with a second signal.  
   (c) The condition when two or more stations attempt to use the same channel at the same time.  
   (d) A collection of interconnected functional units that provides a data communications service among stations attached to the network.

   answer: c — The condition when two or more stations attempt to use the same channel at the same time.  
   explanation: Contention is the situation when two or more stations attempts to use the same channel at same time which will increase chances of collision

17. **Which of the following has the smallest default maximum Physical Receive Packet size?** *[nipu bhai mcq 470]*  
   (a) ARCnet  
   (b) Ethernet  
   (c) Token Ring [4 Mbps]  
   (d) Token Ring [16 Mbps]

   answer: b — Ethernet  
   explanation: | | Min | Default maximum | |---|---|---| | Ethernet | 576 | 1500 | | Token ring (4 Mbps) | 576 | 2002 | | Token ring [16 Mbps] | 576 | 4352 |

18. **Which of the following statement is/are false about CSMA/CD protocol.** *[nipu bhai mcq 478]*  
   (a) To detect collision in CSMD/CD transmission time should be greater than or equal to twice of propagation delay (Tx>2Tp).  
   (b) Ethernet is not based on CSMA/CD.  
   (c) There is no contention in CSMA/CD Network.  
   (d) There is contention in CSMA/CD Network.

   answer: b, c  
   explanation: Ethernet is built on CSMA/CD and a CSMA/CD network does have contention - stations compete for the shared medium - so (b) and (c) are the false statements. The Tx >= 2Tp condition in (a) is the real requirement for detecting a collision.

## Network Devices & Configuration (12)


1. **A bridge can—** *[nipu bhai mcq 443]*  
   (a) Filter a frame  
   (b) Forward a frame  
   (c) Extend a LAN  
   (d) All of these

   answer: d — All of these  
   explanation: A bridge is a product that connects a LAN to another LAN that uses the same protocol. It can filter a frame, forward a frame and used to extend a LAN. - Filter a frame: It can inspect incoming frames and decide whether they should be forwarded or discarded, based on MAC addresses. This helps reduce unnecessary traffic. - Forward a frame: If the destination is on another segment, the bridge will send it there just like a good traffic cop! - Extend a LAN: Bridges connect different LAN segments, allowing them to function as a single larger network. So, bridges are multitaskers of the networking world.

2. **Which of the following items is not used in local area network (LAN)?** *[nipu bhai mcq 443]*  
   (a) Computer  
   (b) Modem  
   (c) Printer  
   (d) Cable

   answer: b — Modem  
   explanation: Modem is not used in LAN

3. **Different computers are connected to a LAN by a cable and** *[nipu bhai mcq 443]*  
   (a) Modem  
   (b) Interface card  
   (c) Special wires  
   (d) Telephone lines

   answer: b — Interface card  
   explanation: To connect different computer to a LAN cable and interface card are required

4. **Which of the following is/are true regarding a bridge?** *[nipu bhai mcq 448]*  
   (a) Bridge reduce collision domain.  
   (b) Bridge is use to Connect two or more LAN segment.  
   (c) Bridge is Data link layer device.  
   (d) Bridge reduce broadcast domain.

   answer: a, b, c  
   explanation: A bridge is a data link layer (layer 2) device, it joins two or more LAN segments, and because each port is its own collision domain it cuts collisions down. What it does not do is cut the broadcast domain - a broadcast frame still crosses the bridge - so (d) is the one false statement.

5. **A T-switch is used to** *[nipu bhai mcq 454]*  
   (a) Control how messages are passed between computers.  
   (b) Echo every character that is received.  
   (c) Transmit characters one at a time.  
   (d) Rearrange the connections between computing equipments.

   answer: d — Rearrange the connections between computing equipments.  
   explanation: We have 2, 4, 6 device T-switches. It we use 4 device T-switch then T-switch used to manage a shared resource between 4 devices.

6. **Null modems are a type of** *[nipu bhai mcq 455]*  
   (a) Modem eliminator  
   (b) Modem  
   (c) Multiplexer  
   (d) Protocol converter

   answer: a — Modem eliminator  
   explanation: Null Modem: A null modem provides the DTE-DCE interface without the DCEs. Hence, it operates as modem-eliminator.

7. **A hub in network is** *[nipu bhai mcq 455]*  
   (a) A multiport signal repeater or concentrator.  
   (b) A multiplug like device to allow many computers to be connected.  
   (c) The server which serves every node.  
   (d) The central power supply.

   answer: a — A multiport signal repeater or concentrator.  
   explanation: A hub is a network hardware device for connecting multiple ethernet devices together and making then act as a single network segment. It has multiple I/O ports, in which a signal introduced at the input of any port appears at the output of every port except the original incoming.

8. **In a network of LANs connected by bridges, packets are sent from one LAN to another through intermediate bridges. Since more than one path may exist between two LANs, packets may have to be routed through multiple bridges. Why is the spanning tree algorithm used for bridge-routing?** *[nipu bhai mcq 459]*  
   (a) For shortest path routing between LANS  
   (b) For avoiding loops in the routing paths  
   (c) For fault tolerance  
   (d) For minimizing collisions

   answer: b — For avoiding loops in the routing paths  
   explanation: The spanning tree approach is a mechanism in which bridges automatically develop a routing table and update that table in response to changing topology. The algorithm consists of three mechanisms i. Frame Forwarding ii. Address Learning iii. Loop resolution

9. **Which of the following statements is FALSE regarding a bridge?** *[nipu bhai mcq 460]*  
   (a) Bridge is a layer 2 device  
   (b) Bridge reduces collision domain  
   (c) Bridge is used to connect two or more LAN segments  
   (d) Bridge reduces broadcast domain

   answer: d — Bridge reduces broadcast domain  
   explanation: Bridge is a 2 layer device i.e. work at physical and data link layer. It can reduce collision domain but cannot reduce broadcast domain. Bridge can connect more than one LAN. Note: Hub is neither collision nor broadcast domain separator.

10. **Which of the following is NOT true with respect to a transparent bridge and a router?** *[nipu bhai mcq 471]*  
   (a) Both bridge and router selectively forward data packets  
   (b) A bridge uses IP addresses while a router uses MAC addresses  
   (c) A bridge builds up its routing table by inspecting incoming packets  
   (d) A router can connect between a LAN and a WAN

   answer: b — A bridge uses IP addresses while a router uses MAC addresses  
   explanation: Choice (b) is not true. A bridge operates at layer 2 (Data Link Layer),, so it use MAC address while routes operates at layer 3 (Network Layer), so it uses IP addresses.

11. **A device that can convert digital signals to analog signals is (only in networking)** *[nipu bhai mcq 475]*  
   (a) A packet  
   (b) A modem  
   (c) An emulator  
   (d) None of these

   answer: b — A modem  
   explanation: Modem stands for modulator/demodulator. Modulator converts a digital signal into an analog signal using ASK, FSK, PSK or QAM. Demodulator converts an analog signal into a digital signal.

12. **Bulletin board system** *[nipu bhai mcq 475]*  
   (a) is a public access message system.  
   (b) is a modem capable of accepting commands.  
   (c) Converts analog signals to digital signals.  
   (d) Converts digital signals to analog signals.

   answer: a — is a public access message system.  
   explanation: Bulletin Board System (BBS) is a computer or an application dedicated to the sharing or exchange of message or other files on a network.

## Networking Fundamentals & Terminology (10)


1. **What is a computer network?** *[nipu bhai mcq 440]*  
   (a) A device used to display information on a computer screen  
   (b) A collection of interconnected computers and devices that can communicate and share resources  
   (c) A type of software used to create documents and presentations  
   (d) The physical casing that protects a computer's internal components

   answer: b — A collection of interconnected computers and devices that can communicate and share resources  
   explanation: A computer network is two or more computers and devices joined by links so they can exchange messages and share resources such as files, printers and one internet connection. A screen, office software and the casing of a computer are not networks.

2. **________ is a communication system that spans through a large area.** *[nipu bhai mcq 440]*  
   (a) Wide Area Networks (WAN)  
   (b) Metropolitan Area Networks (MAN)  
   (c) Local Area Networks (LAN)  
   (d) Personal Area Network (PAN)

   answer: a — Wide Area Networks (WAN)  
   explanation: Internet communication is an example of WAN technology. Wide Area Network (WAN), as the name suggests is used for covering large areas in a network such as a state, country, etc. MANs are used to cover the network of the Metropolitan regions. LANs cover a limited area. PAN is used for individual network purposes.

3. **Which type of network usually covers a city?** *[nipu bhai mcq 440]*  
   (a) LAN  
   (b) MAN  
   (c) WAN  
   (d) PAN

   answer: b — MAN  
   explanation: MAN (Metropolitan Area Network) covers a city or metropolitan area. - It is larger than a LAN but smaller than a WAN. - Example: City-wide cable TV network or ISP network within a city.

4. **Which of the following is an example of a LAN?** *[nipu bhai mcq 440]*  
   (a) Internet  
   (b) College computer lab  
   (c) City cable TV network  
   (d) Mobile Bluetooth

   answer: b — College computer lab  
   explanation: LAN (Local Area Network) connects computers within a limited area like a building or campus. Internet → WAN (global network) City cable TV network → MAN (city-level network) Mobile Bluetooth → PAN (personal area network, very small range)

5. **A local area network** *[nipu bhai mcq 440]*  
   (a) That connects thirty personal computers can provide more computing power than a minicomputer.  
   (b) Controls error detection and correction.  
   (c) Constructs packets of data and sends them across the network.  
   (d) None of these

   answer: a — That connects thirty personal computers can provide more computing power than a minicomputer.  
   explanation: A Local Area Network (LAN) that connect thirty personal computers can provide more computing power than a minicomputer. It is because LAN'S are designed to allow resources to be shared between personal computers or workstations A LAN connects devices within a limited area like a home, school, or office allowing them to share resources such as files, printers, and internet access. A LAN allows multiple PCs to share resources and potentially distribute computing tasks. Components of a LAN: Devices (Nodes), Switches, Routers, Cable/Wi-Fi, NIC's | LAN Feature | Details | |---|---| | Geographical Range | Small (typically within a single building or campus) | | Ownership | Usually privately owned | | Speed | High-speed (typically 100 Mbps to 10 Gbps) | | Transmission | Wired (Ethernet) or wireless (Wi-Fi) | | Topology | Star, Bus, Ring, or Mesh | | Devices connected | Computers, printers, servers, routers, switches, etc. | Controls error detection and correction: This is a function of the Data Link Layer in the OSI model, not specifically the LAN as a concept.

6. **What is internet?** *[nipu bhai mcq 441]*  
   (a) A network of interconnected local area networks  
   (b) A collection of unrelated computers  
   (c) Interconnection of wide area networks  
   (d) A single network

   answer: c — Interconnection of wide area networks  
   explanation: The internet is a global network formed by connecting wide area networks (WANs), enabling worldwide communication and data sharing. Intranet: An Intranet is a private network that uses Internet technologies (like web browsers, servers, TCP/IP) but is restricted to an organization.

7. **Which of this is not a network edge device?** *[nipu bhai mcq 441]*  
   (a) PC  
   (b) Smartphones  
   (c) Servers  
   (d) Switch

   answer: d — Switch  
   explanation: Network edge devices refer to host systems, which can host applications like web browser. A switch can't operate as a host, but as a central device which can be used to manage network communication.

8. **A network which is constructed by using public wires to connect to a private network is called ________** *[nipu bhai mcq 442]*  
   (a) Local Area Network  
   (b) Wide Area Network  
   (c) Personal Area Network  
   (d) Virtual Private Network

   answer: d — Virtual Private Network  
   explanation: A VPN uses public wires (like the Internet) to create a secure connection to a private network. It ensures privacy, encryption, and secure access for remote users.

9. **Protocols are** *[nipu bhai mcq 443]*  
   (a) Agreements on how communication components and DTE's are to communicate.  
   (b) Logical communication channels used for transferring data.  
   (c) Physical communication channels used for transferring data.  
   (d) None of the above

   answer: a — Agreements on how communication components and DTE's are to communicate.  
   explanation: Protocols is a set of rules. It is an agreement between the communicating parties on how communication should proceed. A protocol is a set of rules and conventions that define how devices communicate over a network. This includes: - How data is formatted - How data is transmitted and received - How errors are handled - How devices establish and terminate connections

10. **The X.25 standard specifies a** *[nipu bhai mcq 471]*  
   (a) Technique for dial access  
   (b) Technique for start-stop data  
   (c) Data bit rare  
   (d) DTE/DCE interface

   answer: d — DTE/DCE interface  
   explanation: X.25 is an interface between data terminal equipment (DTE) and data circuit-terminating equipment (DCE) for terminal operation in the packet mode on public data network.

## Data Link Layer & Flow Control (9)


1. **Which of the following tasks is not done by data link layer?** *[nipu bhai mcq 453]*  
   (a) framing  
   (b) error control  
   (c) flow control  
   (d) channel coding

   answer: d — channel coding  
   explanation: Channel coding is the function of physical layer. Data link layer mainly deals with framing, error control and flow control. Data link layer is the layer where the packets are encapsulated into frames.

2. **What is flow control?** *[nipu bhai mcq 454]*  
   (a) To find the best route to a destination.  
   (b) To be able to send a beacon message when congestion occurs.  
   (c) To determine which machine transmits packets on the wire on a given instance.  
   (d) To keep the transmitting device from transmitting no faster than the receiving device can receive.

   answer: d — To keep the transmitting device from transmitting no faster than the receiving device can receive.  
   explanation: Flow control keeps a fast sender from sending faster than the receiver can take in, so nothing is lost for want of buffer space - the receiver tells the sender how much it may send. Finding the best route is routing, and deciding who may transmit at a given moment is media access control.

3. **BSC is a** *[nipu bhai mcq 457]*  
   (a) Character-oriented protocol  
   (b) Bit-oriented protocol  
   (c) Full-duplex protocol  
   (d) None of these

   answer: a — Character-oriented protocol  
   explanation: Binary Synchronous Communication (BSC) is a character oriented data link protocol usable in both point-to-point and multipoint configuration.

4. **HDLC is** *[nipu bhai mcq 457]*  
   (a) Bit-oriented  
   (b) Code dependent  
   (c) Both (a) and (b)  
   (d) None of these

   answer: a — Bit-oriented  
   explanation: HDLC is a bit oriented data link protocol designed to support both half-duplex and full duplex communication over point-to-point and multipoint links.

5. **Bit stuffing refers to** *[nipu bhai mcq 457]*  
   (a) Inserting a '0' in user stream to differentiate it with a flag  
   (b) Inserting a '0' in flag stream to avoid ambiguity  
   (c) Appending a nibble to the flag sequence  
   (d) Appending a nibble to the use data stream

   answer: a — Inserting a '0' in user stream to differentiate it with a flag  
   explanation: Bit stuffing is required when there is a flag of bits to represent one of the incidents like start of frame, end of frame, etc. If the same flag of bits appear in the data stream, a zero can be inserted. The receiver deletes this zero from the data stream.

6. **The maximum window size for data transmission using—** *[nipu bhai mcq 458]*  
   (a) Selective repeat protocol with n bit frame sequence number is 2^n-1.  
   (b) Go-Back N protocol is N  
   (c) Stop and wait ARQ Protocol is1.  
   (d) Go-Back N Protocol is log₂(N).

   answer: a, b, c  
   explanation: The wrong statement is (d): with n-bit sequence numbers the Go-Back-N window is 2^n - 1 (written as N here), never log2(N). Stop-and-wait keeps a window of exactly 1, so (b) and (c) are true. Note that for selective repeat the standard result is 2^(n-1), the value question 68 of this set uses.

7. **The maximum window size for data transmission using selective reject protocol with n bit frame, sequence number is —** *[nipu bhai mcq 458]*  
   (a) 2^n  
   (b) 2^(n-1)  
   (c) 2^n-1  
   (d) 2^(n-2)

   answer: b — 2^(n-1)  
   explanation: In selective reject (or selective rereat) protocol the maximum window size must be halt the sequence number space = 2^n / 2 = 2^(n-1)

8. **What is the main purpose of a data link content monitor?** *[nipu bhai mcq 459]*  
   (a) To detect problems in protocols.  
   (b) To determine the type of transmission used in data link  
   (c) To determine the type of switching used in data link  
   (d) To determine the flow of data

   answer: a — To detect problems in protocols.  
   explanation: The data link content monitor is used to detects problems in protocol used in data link layer.

9. **On a wireless link, the probability of packet error is 0.2. A stop-and-wait protocol is used to transfer data across the link. The channel condition is assumed to be independent from transmission to transmission. What is the average number of transmission attempts required to transfer 100 packets?** *[nipu bhai mcq 477]*  
   (a) 100  
   (b) 125  
   (c) 150  
   (d) 200

   answer: b — 125  
   explanation: In sliding window protocol (stop and wait): Average number of transmission of single packet = (1 / (1 – P)) (where P = probability of packet error) So for 100 packets = 100 × (1 / (1 – 0.2)) = 100 × (1 / 0.8) = 125

## Multiplexing & Data Rate (9)


1. **FDM devices can operate** *[nipu bhai mcq 455]*  
   (a) On multipoint analog data channels  
   (b) More efficiently than dumb TDMS  
   (c) More efficiently than smart TDMs  
   (d) Like modem sharing devices

   answer: a — On multipoint analog data channels  
   explanation: Frequency-division multiplexing (FDM) is an analog technique that can be applied when the bandwidth of a link is greater than the combined bandwidth of the signals to be transmitted. FDM devices can operate on multipoint analog data channels e.g. telephone lines.

2. **Satellite switched Time-division multiple access (SS/TDMA) is** *[nipu bhai mcq 456]*  
   (a) The method of determining which device has access to the transmission medium at any time.  
   (b) A medium access control technique for multiple access transmission media..  
   (c) A form of TDMA in which act switching is used to dynamically change the channel assignments.  
   (d) All of these

   answer: c — A form of TDMA in which act switching is used to dynamically change the channel assignments.  
   explanation: Satellite switched Time-division multiple access (SS/TDMA) is a form of TDMA in which circuit switching is used to dynamically change the channel assignment

3. **Non-polling system is** *[nipu bhai mcq 457]*  
   (a) TDMA  
   (b) Stop and wait  
   (c) Continuous ARQ  
   (d) None of these

   answer: a — TDMA  
   explanation: Time division multiple access is a non-polling system.

4. **How many characters per sec (7 bits + 1 parity) can be transmitted over a 2400 bps line if the transfer is synchronous (1 start and 1 stop bit)?** *[nipu bhai mcq 457]*  
   (a) 300  
   (b) 240  
   (c) 250  
   (d) 275

   answer: a — 300  
   explanation: Start and stop bits are not needed in synchronous transfer of data. Hence, it is 2400/8 = 300.

5. **If the data rate of ring is 20 Mbps, signal propagation speed is 200 m/us, then the number of bits that can be placed on the channel of 200 km is** *[nipu bhai mcq 457]*  
   (a) 2,000 bits  
   (b) 20,000 bits  
   (c) 1,000 bits  
   (d) None of these

   answer: b — 20,000 bits  
   explanation: Given, Data Rate = 20 Mbps Propagation speed Tp = 200 m/µ sec = 200 × 10^6 m/sec Time to travel 200 km = (200 × 10^3 m) / (200 × 10^6 m/s) = 10^-3 sec Data in 10^-3 sec = 10^-3 × 20 Mbps = 10^-3 × 20 × 10^6 = 20 × 10^3 Number of bits = 20,000 bits

6. **The frame relay committed information rate represents** *[nipu bhai mcq 467]*  
   (a) Maximum data rate on the network  
   (b) Steady state data rate on the network  
   (c) Minimum data rate on the network  
   (d) Interface data rate

   answer: c — Minimum data rate on the network  
   explanation: Frame relay committed information rate represents minimum data rate on the network. CIR = Bc/T bps T → time period Here cumulative number of bits sent during the predefined period should not exceed Bc.

7. **Choose the correct statements(s):** *[nipu bhai mcq 475]*  
   (a) Baseband network uses analog technology.  
   (b) Baseband network is Time Division Multiplexed.  
   (c) Broadband network uses digital technology.  
   (d) In broadband network, the carrier signals operate at lower frequency.

   answer: b — Baseband network is Time Division Multiplexed.  
   explanation: Baseband transmission typically use digital signaling over a single wire. Using this, it is possible to transmit multiple signals on a single cable by time-division multiplexing. In broadband transmission multiple channels are created using frequency-division multiplexing.

8. **The amount of uncertainty in a system of symbol is called** *[nipu bhai mcq 476]*  
   (a) Bandwidth  
   (b) Entropy  
   (c) Loss  
   (d) Quantum

   answer: b — Entropy  
   explanation: Entropy is the measure of amount of uncertainty in a system of symbol.

9. **A channel has a bit rate of 4 Kbps and one-way propagation delay of 20 ms. The channel uses stop and wait protocol. The transmission time of the acknowledgement frame is negligible. To get a channel efficiency of at least 50%, the minimum frame size should be** *[nipu bhai mcq 477]*  
   (a) 80 bytes  
   (b) 80 bits  
   (c) 160 bytes  
   (d) 160 bits

   answer: d — 160 bits  
   explanation: Propagation time 20 msec Bandwidth = 4 Kbps = 4 \* 10^3 bps transmission delay = Length / Bandwidth = Length / (4 \* 10^3) ≥ 0.5 When efficiency is at least 50%, then T.T. ≥ 2 P.T. x / 4 Kbps ≥ 2 × 20 msec x ≥ 2 × 20 × 10^-3 + 4 × 10^3 bits x ≥ 40 × 4 bits x ≥ 160 bits

## Application Layer Protocols (8)


1. **Which of the following protocol is used for transferring electronic mail messages from one machine to another?** *[nipu bhai mcq 448]*  
   (a) FTP  
   (b) SNMP  
   (c) SMTP  
   (d) RPC

   answer: c — SMTP  
   explanation: SMTP (Simple Mail Transfer Protocol) Purpose: Used to send and relay email messages between mail servers. Port: Usually TCP port 25 (or 587 for submission). Function: Transfers email from the sender's email client to the mail server. POP3 (Post Office Protocol version 3) Purpose: Used by email clients to retrieve emails from the mail server. Port: TCP port 110 (or 995 for POP3 over SSL). Function: Downloads email messages from the server to the client. Typically deletes mail from the server after download (though some clients allow leaving mail on server). IMAP (Internet Message Access Protocol) Purpose: Another protocol for retrieving emails, but more advanced than POP3. Port: TCP port 143 (or 993 for IMAP over SSL). Function: Allows users to view emails on the server without downloading them. Supports folder management, message flags (read/unread), and multiple clients accessing the same mailbox. MIME (Multipurpose Internet Mail Extensions) Purpose: Extension of the original email format to support non-text attachments like images, audio, video, and formatted text. How it works: Encodes multimedia files into ASCII text so that SMTP can handle them. Defines headers to describe message content types. Why not the others? (a) FTP (File Transfer Protocol): Used for transferring files, not email. (b) SNMP (Simple Network Management Protocol): Used for network management and monitoring. (d) RPC (Remote Procedure Call): Used to execute programs on remote systems, not for email transfer.

2. **Consider the three commands: PROMPT, HEAD and RCPT. Which of the following options indicate a correct association of these commands with protocols where these are used?** *[nipu bhai mcq 473]*  
   (a) HTTP, SMTP, FTP  
   (b) FTP, HTTP, SMTP  
   (c) HTTP, FTP, SMTP  
   (d) SMTP, HTTP, FTP

   answer: b — FTP, HTTP, SMTP  
   explanation: RCPT: Recipient to, As the name suggest it is used in SMTP (Simple Mail Transfer protocol). HEAD: This is used in HTTP to get the meta information, to decide the category of packet. Prompt: Turns off prompting for individual files when using the mget or mput commands.

3. **HELO and PORT, respectively, are commands from the protocols** *[nipu bhai mcq 474]*  
   (a) FTP and HTTP  
   (b) TELNET and POP3  
   (c) HTTP and TELNET  
   (d) SMTP and FTP

   answer: d — SMTP and FTP  
   explanation: HELO is the greeting an SMTP client sends to the mail server, and PORT is the FTP command that tells the server which port to open for the data connection. So the pair comes from SMTP and FTP.

4. **Which of the following TCP/IP protocol is used for the file transfer with minimal capability and minimal overhead?** *[nipu bhai mcq 474]*  
   (a) RARP  
   (b) FTP  
   (c) TFTP  
   (d) TELNET

   answer: c — TFTP  
   explanation: TFTP (Trivial File Transfer Protocol) is the cut-down file transfer protocol: it runs over UDP, has no login and no directory listing, so its overhead is minimal. FTP is the full-featured one.

5. **Which of the following protocol is used for remote terminal connection service?** *[nipu bhai mcq 474]*  
   (a) TELNET  
   (b) FTP  
   (c) RARP  
   (d) UDP

   answer: a — TELNET  
   explanation: TELNET opens a remote terminal session, so commands typed locally run on the distant machine. FTP moves files, RARP maps a MAC address to an IP address and UDP is only a transport protocol.

6. **Identify the correct sequence in which the following packets are transmitted on the network by a host when a browser requests a webpage from a remote server, assuming that the host has just been restarted.** *[nipu bhai mcq 474]*  
   (a) HTTP GET request, DNS query, TCP SYN  
   (b) DNS query, HTTP GET request, TCP SYN  
   (c) DNS query, TCP SYN, HTTP GET request  
   (d) TCP SYN, DNS query, HTTP GET request

   answer: c — DNS query, TCP SYN, HTTP GET request  
   explanation: A freshly restarted host knows nothing, so it must first resolve the server name with a DNS query, then open the connection with a TCP SYN, and only then can it send the HTTP GET request.

7. **Which of the following is/are true?** *[nipu bhai mcq 478]*  
   (a) ARP Protocol is use to find MAC address corresponding to IP address of Host.  
   (b) The exist dedicated RARP server for Every host.  
   (c) DHCP Protocol use only one centralized DHCP Server  
   (d) Boot Protocol is an application layer Protocol.

   answer: a, d  
   explanation: ARP does find the MAC address that matches a host's IP address, and BOOTP is an application layer protocol, so (a) and (d) are true. There is no dedicated RARP server for every host, and a network can run more than one DHCP server.

8. **Which of the following is/are stateless Application layer protocol.** *[nipu bhai mcq 478]*  
   (a) HTTP  
   (b) TCP  
   (c) FTP  
   (d) DNS

   answer: a, d  
   explanation: HTTP and DNS are stateless: each request is handled on its own with no memory of the last one. FTP keeps a control connection and session state, and TCP is a transport protocol, not an application layer one.

## Data Transmission & Modes (5)


1. **Which of the following isn't a type of transmission mode?** *[nipu bhai mcq 442]*  
   (a) physical  
   (b) simplex  
   (c) full duplex  
   (d) half duplex

   answer: a — physical  
   explanation: There are three modes of transmission: simplex, half duplex and full duplex. Transmission modes tell the direction of signal flow between two devices. Transmission modes describe the direction of data flow between devices: - Simplex → One-way communication (e.g., keyboard → computer) - Half Duplex → Two-way, but only one direction at a time (e.g., walkie-talkie) - Full Duplex → Two-way simultaneous communication (e.g., telephone)

2. **The method of communication in which transmission takes place in both directions, but only in one directions at a time is called** *[nipu bhai mcq 442]*  
   (a) Simplex  
   (b) Four wire circuit  
   (c) Full duplex  
   (d) Half duplex

   answer: d — Half duplex  
   explanation: In simplex mode, transmission takes place in one direction. In duplex mode, transmission take place simultaneously in both direction. In half-duplex transmission take place in both direction but not at the same time.

3. **In a broad sense, a railway track is an example of** *[nipu bhai mcq 442]*  
   (a) Simplex  
   (b) Half-duplex  
   (c) Full-duplex  
   (d) All of these

   answer: b — Half-duplex  
   explanation: In half duplex mode the transmission is takes place in both direction, but only in one direction at a time. Hence, railway track is an example of this half- duplex mode.

4. **What type of transmission is involved in communication between a computer and a keyboard?** *[nipu bhai mcq 442]*  
   (a) Half-duplex  
   (b) Full-duplex  
   (c) Simplex  
   (d) Automatic

   answer: c — Simplex  
   explanation: In simplex transmission, data flows in single direction which in this case refers to the data flowing from the keyboard to the computer. Another example would be of the mouse where the data flows from the mouse to the computer only.

5. **Start bit tells the receiver that it about to receive a byte and stop bit is used to detect band rate or byte length mismatch** *[nipu bhai mcq 455]*  
   (a) Error detection  
   (b) Synchronization  
   (c) Error correction  
   (d) Slowing down the communication

   answer: b — Synchronization  
   explanation: Start and stop bits used in serial communication to achieve synchronization. These are not a part of data.

## Routing Protocols (5)


1. **Adaptive or dynamic directory used in packet routing changes** *[nipu bhai mcq 457]*  
   (a) Within each user session  
   (b) With each user session  
   (c) At system generation time only  
   (d) None of these

   answer: a — Within each user session  
   explanation: Dynamic directory used in packet routing changes within each user session.

2. **Which of the following is/are true?** *[nipu bhai mcq 467]*  
   (a) OSPF Protocol is use to implement distance vector routing algorithm.  
   (b) RIP Protocol is use to implement distance vector routing algorithm.  
   (c) OSPF Protocol is use to implement link state routing algorithm.  
   (d) RIP protocol is use to implement Link State Routing algorithm.

   answer: b, c  
   explanation: RIP is a distance vector protocol and OSPF is a link state protocol, so (b) and (c) are the true pair. Statements (a) and (d) swap the two.

3. **The main characteristic of routing algorithm is the following:** *[nipu bhai mcq 467]*  
   (a) The algorithm should produce results in a stable manner in varying traffic conditions.  
   (b) The algorithm must be fair in selecting routes.  
   (c) The algorithm must be able to cope with changes in topology.  
   (d) All of these

   answer: d — All of these  
   explanation: Routing algorithm: (i) Produce results in a stable manner in varying traffic conditions. (ii) It is fair in selecting routes for communication. (iii) The changes in the topology are well adjusged (iv) Correctness and Simplicity: The algorithm must produce valid and loop-free routes

4. **RIP is** *[nipu bhai mcq 468]*  
   (a) Protocol used for transmission of IP datagram across a serial line  
   (b) Resource information protocol  
   (c) Protocol used to exchange information between the routers  
   (d) Protocol used to exchanger information between the layers

   answer: c — Protocol used to exchange information between the routers  
   explanation: Routing Information Protocol (RIP) is a routing protocol based on the distance vector algorithm. In this each router periodically shares its knowledge about the entire network with its neighbors.

5. **Count to infinity is a problem associated with** *[nipu bhai mcq 473]*  
   (a) link state routing protocol  
   (b) distance vector routing protocol  
   (c) DNS while resolving host name  
   (d) TCP for congestion control

   answer: b — distance vector routing protocol  
   explanation: In distance vector routing the count-to-infinity problem happens when a router is unable to reach an adjoining network. A second router hop away from the first router, thinks that the unreachable network is 2 hops away. Meanwhile, the first router then updates records to say it is 3 hops away from the unreachable network based on the fact it is hop from the second router, which says it is hops from the unreachable network. The routers continue incrementing their hop count until the maximum (15), "infinity" is reached

## Subnetting & IP Addressing (4)

1. **IP address can be used to specify a broadcast and map to hardware broadcast if available. By conversion broadcast address has hosted all bits** *[nipu bhai mcq 466]*  
   (a) 0  
   (b) 1  
   (c) Both (a) and (b)  
   (d) None of these

   answer: b — 1  
   explanation: IP address can be used to specify a broadcast and map to hardware broadcast if available. By conversion broadcast address has hosted with all bits '1'.

2. **The subnet mask for a particular network is 255.255.31.0 Which of the following pairs of IP addresses could belong to this network?** *[nipu bhai mcq 471]*  
   (a) 172.57.88.62 and 172.56.87.23.2  
   (b) 10.35.28.2 and 10.35.29.4  
   (c) 191.203.31.87 and 191.234.31.88  
   (d) 128.8.129.43 and 128.8.161.55

   answer: d — 128.8.129.43 and 128.8.161.55  
   explanation: Subnet mask for a particular network, 255.255.31.0. OR we can say that subnet mask is, 11111111.11111111.00011111.0. So, only the set of IP addresses i.e, 128.8.129.43 and 128.8.161.55 belongs to this particular network

3. **ARP (Address Resolution Protocol) is** *[nipu bhai mcq 474]*  
   (a) A protocol used to dynamically bind IP Address to a low-level physical hardware address.  
   (b) A high level protocol for transferring files from one machine to another.  
   (c) A protocol used to monitor computers.  
   (d) A protocol that handles error and control messages.

   answer: a — A protocol used to dynamically bind IP Address to a low-level physical hardware address.  
   explanation: ARP binds a known IP address to the hardware (MAC) address of the machine that owns it, which is what a frame needs before it can go out on the LAN. Transferring files is FTP, monitoring devices is SNMP and reporting errors is ICMP.

4. **ICMP (Internet Control Message) Protocol is** *[nipu bhai mcq 474]*  
   (a) A protocol used to dynamically bind a high level IP Address to a low-level physical hardware address.  
   (b) A protocol for transferring files from one machine to another.  
   (c) A protocol used to monitor computers.  
   (d) A protocol that handles error and control messages.

   answer: d — A protocol that handles error and control messages.  
   explanation: ICMP carries error and control messages about the network itself - destination unreachable, time exceeded, echo request and reply used by ping. Binding IP to MAC is ARP, file transfer is FTP and device monitoring is SNMP.

## Error Detection & Correction (3)


1. **In CRC if the data unit is 100111001 and the divisor is 1011 then what is dividend at the receiver?** *[nipu bhai mcq 452]*  
   (a) 100111001101  
   (b) 100111001011  
   (c) 100111001  
   (d) 100111001110

   answer: b — 100111001011  
   explanation: So dividend at receiver end = 100111001011. ![CRC long division: 1011 into 100111001000, quotient 10100001, remainder 011](images/computer-network-p453-q35-crc-division.jpg)

2. **Error detection at the data link layer is achieved by** *[nipu bhai mcq 454]*  
   (a) Bit Stuffing  
   (b) Hamming codes  
   (c) Cyclic Redundancy Codes  
   (d) Equalization

   answer: c — Cyclic Redundancy Codes  
   explanation: Error detection at data link layer is achieved by CRC. (a) Bit Stuffing: This is used for framing, not for error detection. It ensures that special bit patterns (like frame delimiters) do not appear in the data. (b) Hamming codes: Hamming codes are used for error correction, typically at lower layers or in memory systems, not specifically for error detection at the Data Link Layer. (d) Equalization: This is a technique used in the physical layer to combat signal distortion, not for error detection.

3. **The Hamming distance between 001111 and 010011 is** *[nipu bhai mcq 455]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: The hamming distance is the minimum number of positions where any two legal code words differ by bit. Hamming distance between 001111 and 010011 is 3.

## Physical Layer & Transmission Media (3)


1. **Manchester code is a** *[nipu bhai mcq 456]*  
   (a) Non-return to zero code  
   (b) Polar code  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  
   explanation: In bipolar code the signal varies among three levels. In non-return to zero code the signal remains the same throughout-out the bit cell. In unipolar code, there will be no signal either below zero or above zero. In Manchester code, the signal level will not vary in the middle and is unipolar.

2. **Which one is the least expensive that can support 100 Mbps?** *[nipu bhai mcq 458]*  
   (a) Coaxial  
   (b) UTP  
   (c) Fiber-optic  
   (d) STP

   answer: b — UTP  
   explanation: Coaxial: 10 Mbps UTP : 4-Mbps to 1 Gbps STP : 10 to 100 Mbps Fiberoptic : 10 Gbps

3. **The frequency range at which the LAN coaxial cables will be used is** *[nipu bhai mcq 465]*  
   (a) 10^6 to 10^8 Hz  
   (b) 10^0 to 10^11 Hz  
   (c) 10^3 to 10^4 Hz  
   (d) 10^14 to 10^15 Hz

   answer: a — 10^6 to 10^8 Hz  
   explanation: The frequency range of coaxial cable = 10^6 Hz to 10^8 Hz

## Switching Techniques (3)


1. **Communication via circuit switching involves three phases which are:** *[nipu bhai mcq 454]*  
   (a) Circuit establishment, data transfer, circuit disconnect.  
   (b) Circuit establishment, data compression, circuit disconnect.  
   (c) Data transfer, data compression, circuit disconnect.  
   (d) Circuit establishment, data compression.

   answer: a — Circuit establishment, data transfer, circuit disconnect.  
   explanation: Circuit switching involves connection establishment data transfer and connection release as three phases in communication

2. **A packet-switching network** *[nipu bhai mcq 465]*  
   (a) Is free  
   (b) Can reduce the cost of using an information utility  
   (c) Allows communications channels to be shared among more than one user  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)  
   explanation: Packet-switching network reduce cost using an information utility and allow communication channels to be shared among more than one user.

3. **Which one of the following statements is FALSE?** *[nipu bhai mcq 467]*  
   (a) Packet switching leads to better utilization of bandwidth resources than circuit switching  
   (b) Packet switching results in less variation in delay than circuit switching  
   (c) Packet switching requires more per-packet processing than circuit switching  
   (d) Packet switching can lead to reordering unlike in circuit switching

   answer: b — Packet switching results in less variation in delay than circuit switching  
   explanation: Circuit switching has 3 phase: connection establishment, Data transfer and tear down, while packet switching has only one phase data transfer based on routing. - Circuit switching has less variation in packets than packet switching. - Circuit switching send packet in order, while packet switching send out of order, so reordering needs in packet switching. - In packet switching no resource reservation needed while circuit switching has resource reservation so packet switching leads to better utilization of resources i.e. bandwidth. - In circuit switching no packet processing needed at intermediate path routers while in packet switching needed. So, packet switching require more packet processing time than circuit switching.

## Network Topologies (2)


1. **The topology with highest reliability is** *[nipu bhai mcq 441]*  
   (a) Bus topology  
   (b) Star topology  
   (c) Ring topology  
   (d) Mesh topology

   answer: d — Mesh topology  
   explanation: In a Mesh Topology, every device has a dedicated point-to-point link to every other device, i.e. the link carries traffic between only the two devices it connects. For this reason the communication between two links is reliable.

2. **Which network topology requires a central controller or hub?** *[nipu bhai mcq 441]*  
   (a) Ring  
   (b) Bus  
   (c) Star  
   (d) Mesh

   answer: c — Star  
   explanation: In star topology, no computer is connected to another computer directly but all the computers are connected to a central hub. Every message sent from a source computer goes through the hub and the hub then forwards the message only to the intended destination computer

## Network Types & Topology (2)

1. **A network that requires human intervention to route signals is called a** *[nipu bhai mcq 475]*  
   (a) Bus network  
   (b) Ring network  
   (c) Star network  
   (d) T-switched network

   answer: d — T-switched network  
   explanation: T-switched network requires human intervention to route signals.

2. **Working of the WAN generally involves** *[nipu bhai mcq 478]*  
   (a) Satellite  
   (b) Frame Delay  
   (c) ATM  
   (d) All of these

   answer: d — All of these  
   explanation: WAN is used to connect LAN's and other types of network, its working includes satellites, frame way and asynchronous transfer mode.

## Wireless & Mobile Communication (1)

1. **What frequency range is used for microwave communications, satellite and radar?** *[nipu bhai mcq 476]*  
   (a) Low Frequency: 30 kHz to 300 kHz  
   (b) Medium Frequency: 300 kHz to 3 MHz  
   (c) Super High Frequency: 3000 MHz to 30000 MHz  
   (d) Extremely High Frequency: 30,000 MHz

   answer: d — Extremely High Frequency: 30,000 MHz  
   explanation: Extremely high frequency range for microwave communication. Used for satellite, radar, backhaul, 5G cellular.
