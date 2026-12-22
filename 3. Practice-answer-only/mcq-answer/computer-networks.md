<!-- TOC START -->
**Table of Contents** — 14 subtopics · 293 questions

MCQ **practice questions** for **Computer Networks** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [OSI & TCP-IP Model (47)](#osi--tcp-ip-model-47)
- [Application Layer Protocols (40)](#application-layer-protocols-40)
- [Networking Fundamentals & Terminology (39)](#networking-fundamentals--terminology-39)
- [Network Devices & Configuration (31)](#network-devices--configuration-31)
- [LAN Technologies & Media Access (22)](#lan-technologies--media-access-22)
- [Subnetting & IP Addressing (19)](#subnetting--ip-addressing-19)
- [Multiplexing & Data Rate (19)](#multiplexing--data-rate-19)
- [Physical Layer & Transmission Media (13)](#physical-layer--transmission-media-13)
- [Wireless & Mobile Communication (12)](#wireless--mobile-communication-12)
- [Switching Techniques (11)](#switching-techniques-11)
- [Data Transmission & Modes (11)](#data-transmission--modes-11)
- [Data Link Layer & Flow Control (11)](#data-link-layer--flow-control-11)
- [Routing Protocols (10)](#routing-protocols-10)
- [Error Detection & Correction (8)](#error-detection--correction-8)

<!-- TOC END -->

---

## OSI & TCP-IP Model (47)

1. **How many layers are there in the OSI model?** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One], [nipu bhai mcq 487]*  
   (a) 7  
   (b) 4  
   (c) 5  
   (d) 6

   answer: a — 7  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 7.** The OSI (Open Systems Interconnection) model splits network communication into seven layers, each with its own job.

   The OSI model is a *reference model* made by ISO (International Organization for Standardization). It does not send data itself; it is a map that tells us which job happens where. From bottom to top, the layers are Physical, Data Link, Network, Transport, Session, Presentation and Application. A common memory trick (top to bottom) is **"All People Seem To Need Data Processing"**.

   ![OSI model with seven layers beside the TCP/IP model and its main protocols](images/computer-networks-osi-vs-tcp-ip-model.webp)
   *Figure: OSI model (7 layers) compared with the TCP/IP model and its protocols. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) 4: this is the number of layers in the original TCP/IP (DoD) model, not OSI.
   - (c) 5: this is the "hybrid" TCP/IP model used in many textbooks (Physical, Data Link, Network, Transport, Application).
   - (d) 6: no standard model has six layers.

   **Remember for the exam:**

   | Layer no. | OSI layer | Data unit (PDU) | Example |
   |---|---|---|---|
   | 7 | Application | Data / message | HTTP, FTP, SMTP, DNS |
   | 6 | Presentation | Data | Encryption, compression, SSL/TLS |
   | 5 | Session | Data | Dialog control, RPC |
   | 4 | Transport | Segment | TCP, UDP |
   | 3 | Network | Packet | IP, ICMP, router |
   | 2 | Data Link | Frame | Ethernet, PPP, switch |
   | 1 | Physical | Bit | Cable, hub, repeater |

   - In the TCP/IP model, OSI's Session and Presentation jobs are merged into the Application layer.

   </blockquote>
   </details>

2. **IP addressing and routing work in the** *[nipu bhai mcq clouditorg exam]*  
   (a) Data link layer  
   (b) Transport layer  
   (c) Session layer  
   (d) Network layer

   answer: d — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Network layer.** The Network layer (Layer 3) gives every device a logical address (the IP address) and chooses the path a packet takes from source to destination. That path choosing is called *routing*.

   The Data Link layer can only move a frame to the next device on the same link, using a physical (MAC) address. To cross many networks, we need an address that works worldwide and a way to pick the next hop. The Network layer adds an IP header with the source and destination IP addresses. Routers read this header and forward the packet toward its destination using their *routing tables* (lists of known networks and where to send packets for them).

   **Why the other options are wrong:**
   - (a) Data link layer: uses MAC (physical) addresses and works only hop to hop on one link.
   - (b) Transport layer: uses port numbers to reach the right process; it does not route.
   - (c) Session layer: opens, manages and closes sessions (dialogs); it has no addressing role.

   **Remember for the exam:**

   | Layer | Address used | Device |
   |---|---|---|
   | Data Link (L2) | MAC address, 48 bits | Switch, bridge |
   | Network (L3) | IP address, 32 bits (IPv4) / 128 bits (IPv6) | Router |
   | Transport (L4) | Port number, 16 bits | — |

   - Network layer jobs: logical addressing, routing, packet forwarding, fragmentation, internetworking.
   - Network layer protocols: IP, ICMP, IGMP, routing protocols (RIP, OSPF).

   </blockquote>
   </details>

3. **Encryption, compression and data format translation are done in the** *[nipu bhai mcq clouditorg exam]*  
   (a) Session layer  
   (b) Transport layer  
   (c) Presentation layer  
   (d) Application layer

   answer: c — Presentation layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Presentation layer.** The Presentation layer (Layer 6) prepares data so that the receiver can understand it: it translates formats, encrypts and decrypts, and compresses and decompresses data.

   Two computers may store data in different ways (for example ASCII vs EBCDIC character codes). The Presentation layer converts the data into a common format before sending and back again on arrival. This is called *translation*. It also does *encryption* (scrambling data so only the right receiver can read it) and *compression* (making data smaller so it travels faster). That is why it is often called the "syntax layer" or "translator" of the network.

   **Why the other options are wrong:**
   - (a) Session layer: sets up, keeps and ends a session, and adds checkpoints (synchronization); it does not change the data format.
   - (b) Transport layer: does segmentation, port addressing, flow control and error control end to end.
   - (d) Application layer: gives network services (web, mail, file transfer) to the user; it does not do the format work.

   **Remember for the exam:**
   - Presentation layer = **Translation + Encryption + Compression**.
   - Examples linked to Layer 6: SSL/TLS (encryption), JPEG, GIF, MPEG (formats), ASCII, EBCDIC.
   - Session layer = dialog control + synchronization (checkpoints).
   - Application layer = user services such as HTTP, FTP, SMTP, DNS, Telnet.

   </blockquote>
   </details>

4. **The data unit (PDU) of the Data Link layer is called a** *[nipu bhai mcq clouditorg exam]*  
   (a) packet  
   (b) frame  
   (c) segment  
   (d) bit

   answer: b — frame  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) frame.** At the Data Link layer, a packet from the Network layer is wrapped with a header and a trailer, and this unit is called a *frame*.

   Each layer adds its own control information (a header, sometimes a trailer) to the data it gets from the layer above. This wrapping is called *encapsulation*. The name of the data unit changes at each layer; this name is the layer's *PDU* (Protocol Data Unit). The Data Link layer adds a header with the source and destination MAC addresses, and a trailer with an error check value (FCS, usually a CRC). The result is a frame.

   **Why the other options are wrong:**
   - (a) packet: the PDU of the Network layer.
   - (c) segment: the PDU of the Transport layer (for UDP it is often called a datagram).
   - (d) bit: the unit sent by the Physical layer over the wire.

   **Remember for the exam:**

   | Layer | PDU |
   |---|---|
   | Application / Presentation / Session | Data (message) |
   | Transport | Segment (TCP) / Datagram (UDP) |
   | Network | Packet (IP datagram) |
   | Data Link | Frame |
   | Physical | Bits |

   - Memory trick (top to bottom): **D**ata, **S**egment, **P**acket, **F**rame, **B**it — "Do Some People Fear Birthdays".
   - Only the Data Link layer adds a trailer as well as a header.

   </blockquote>
   </details>

5. **HTTP protocol works on which layer?** *[nipu bhai mcq clouditorg exam]*  
   (a) Physical  
   (b) Data-link  
   (c) Application  
   (d) None of these

   answer: c — Application  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Application.** HTTP (HyperText Transfer Protocol) is an Application layer protocol. It is the rule set that web browsers and web servers use to ask for and send web pages.

   The Application layer is the top layer. It is the layer the user's program talks to directly. A browser sends an HTTP *request* (such as `GET /index.html`) and the server answers with an HTTP *response*. HTTP itself does not move bits on a cable or find a route; it hands its message down to TCP (Transport layer), which uses IP (Network layer), and so on.

   **Why the other options are wrong:**
   - (a) Physical: deals with bits, cables, voltages and signals, not web pages.
   - (b) Data-link: deals with frames and MAC addresses on one link.
   - (d) None of these: wrong because Application is correct.

   **Remember for the exam:**

   | Protocol | Layer | Transport used | Default port |
   |---|---|---|---|
   | HTTP | Application | TCP | 80 |
   | HTTPS | Application | TCP | 443 |
   | FTP | Application | TCP | 20 (data), 21 (control) |
   | SMTP | Application | TCP | 25 |
   | DNS | Application | UDP (mainly) | 53 |
   | Telnet / SSH | Application | TCP | 23 / 22 |

   - HTTP is *stateless*: the server does not remember earlier requests by itself.

   </blockquote>
   </details>

6. **Destination port size in UDP is** *[nipu bhai mcq clouditorg exam]*  
   (a) 8 bits  
   (b) 16 bits  
   (c) 20 bits  
   (d) 32 bits

   answer: b — 16 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 16 bits.** In the UDP header, the destination port field is 16 bits long, so a port number can be any value from 0 to 65,535.

   UDP (User Datagram Protocol) is a simple Transport layer protocol. Its header is fixed at only **8 bytes** and has four fields, each 16 bits (2 bytes) wide: source port, destination port, length, and checksum. A *port number* tells the receiving computer which program (process) should get the data.

   ![UDP header with four 16-bit fields: source port, destination port, length and checksum](images/computer-networks-udp-header-format.webp)
   *Figure: UDP header format (8 bytes). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 8 bits: would allow only 256 ports.
   - (c) 20 bits: no UDP field has this size; 20 bytes is the minimum TCP or IPv4 header size.
   - (d) 32 bits: the size of an IPv4 address, or of TCP's sequence number field.

   **Remember for the exam:**
   - UDP header = 8 bytes; TCP header = 20 to 60 bytes.
   - Port numbers in both TCP and UDP are 16 bits (0 – 65,535).
   - Well-known ports: 0 – 1023; registered: 1024 – 49151; dynamic/private: 49152 – 65535.
   - UDP length field (16 bits) covers header + data, so the minimum value is 8.
   - UDP checksum is optional in IPv4 but mandatory in IPv6.

   </blockquote>
   </details>

7. **Application layer offers ________ service.** *[nipu bhai mcq 490]*  
   (a) End to end  
   (b) Process to process  
   (c) Both End to end and Process to process  
   (d) None of the mentioned

   answer: a — End to end  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) End to end.** In this standard question set, the Application layer is said to give *end-to-end* service, while *process-to-process* delivery is the job of the Transport layer.

   *End-to-end* means the communication is between the two end hosts only; routers in the middle never look at Application layer data. In Forouzan's description of the TCP/IP model, the Application, Transport and Network layers are all end-to-end layers, while Data Link and Physical work hop to hop. *Process-to-process* delivery means bringing data to the correct running program on a host, which is done using port numbers — a Transport layer task (TCP or UDP).

   Note: some books loosely say the application layer handles "process-to-process communication", so the wording can be confusing. For exam keys, Transport = process-to-process.

   **Why the other options are wrong:**
   - (b) Process to process: this is the classic description of the Transport layer service.
   - (c) Both: the key assigns process-to-process to the Transport layer only.
   - (d) None of the mentioned: wrong because (a) is accepted.

   **Remember for the exam:**

   | Delivery type | Layer | Address used |
   |---|---|---|
   | Node-to-node (hop-to-hop) | Data Link | MAC address |
   | Host-to-host (source to destination) | Network | IP address |
   | Process-to-process | Transport | Port number |

   - A socket = IP address + port number; it identifies one end of a process-to-process connection.

   </blockquote>
   </details>

8. **Match the following Layers and Protocols for a user browsing with SSL:** *[nipu bhai mcq 489]*  
   | List-1 | List-2 |
   |---|---|
   | (a) Application of layer | 1. TCP |
   | (b) Transport layer | 2. IP |
   | (c) Network layer | 3. PPP |
   | (d) Data Link layer | 4. HTTP |

   (a) A-4, B-1, C-2, D-3  
   (b) A-3, B-2, C-1, D-4  
   (c) A-2, B-3, C-4, D-1  
   (d) A-3, B-1, C-4, D-2

   answer: a — A-4, B-1, C-2, D-3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A-4, B-1, C-2, D-3.** When a user browses a web page, HTTP works at the Application layer, TCP at the Transport layer, IP at the Network layer, and PPP at the Data Link layer.

   Each layer of the stack needs its own protocol to do its job:
   - **HTTP** (Application) carries the web request and response. With SSL/TLS added, it becomes HTTPS.
   - **TCP** (Transport) gives a reliable, ordered byte stream between the browser and the server.
   - **IP** (Network) puts source and destination IP addresses on each packet and lets routers forward it.
   - **PPP** (Point-to-Point Protocol, Data Link) frames the packets over a direct link such as a dial-up or DSL line.

   **Why the other options are wrong:**
   - (b) puts PPP at the Application layer and TCP at the Network layer — both wrong.
   - (c) puts IP at the Application layer and HTTP at the Network layer — wrong.
   - (d) puts HTTP at the Network layer and IP at the Data Link layer — wrong.

   **Remember for the exam:**

   | Layer | Common protocols |
   |---|---|
   | Application | HTTP, FTP, SMTP, POP3, IMAP, DNS, Telnet, SNMP |
   | Presentation | SSL/TLS (often placed here), JPEG, MPEG |
   | Transport | TCP, UDP, SCTP |
   | Network | IP, ICMP, IGMP, ARP (often placed between L2 and L3), RIP, OSPF |
   | Data Link | Ethernet, PPP, HDLC, Frame Relay |

   </blockquote>
   </details>

9. **Match List-I with List-II and select the correct answer using the codes given below the lists:** *[nipu bhai mcq 446]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A-3, B-2, C-4, D-1.** Session layer organises the data exchange (with sync points), Transport layer gives end-to-end connectivity, Application layer supports the user process (file transfer), and MDI connects the device to the physical channel.

   - **Session layer → 3:** It sets up and controls a dialog between two users. It also inserts *synchronization points* (checkpoints) so a long transfer can resume from the last checkpoint after a failure.
   - **Transport layer → 2:** It provides end-to-end (source host to destination host, process to process) delivery, with segmentation, flow control and error control.
   - **Application layer → 4:** It directly supports the end user's process, offering services like file transfer (FTP), e-mail and remote login.
   - **MDI → 1:** The *Medium Dependent Interface* is the physical port/connector (for example an RJ-45 jack) that ties the DCE (Data Circuit-terminating Equipment) to the transmission medium. This is a Physical layer item.

   **Why the other options are wrong:**
   - (a) gives Transport = file transfer and Application = end-to-end; these are swapped.
   - (c) gives Session = end-to-end and MDI = organised exchange; wrong.
   - (d) gives Session = file transfer and Transport = organised exchange; wrong.

   **Remember for the exam:**
   - Session layer: dialog control (simplex, half-duplex, full-duplex), synchronization/checkpoints, token management.
   - Transport layer: port addressing, segmentation and reassembly, end-to-end flow and error control.
   - DTE = Data Terminal Equipment (computer); DCE = Data Circuit-terminating Equipment (modem).

   </blockquote>
   </details>

10. **Which of the following OSI level is more closely related to the physical communications facilities?** *[nipu bhai mcq 446]*  
   (a) Application  
   (b) Session  
   (c) Network  
   (d) Data link

   answer: d — Data link  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Data link.** Among the given options, the Data Link layer sits right above the Physical layer, so it is the one most closely tied to the physical communication facilities.

   The Physical layer (Layer 1) is the layer that actually deals with cables, signals and connectors, but it is not in the options. The Data Link layer (Layer 2) works directly on top of it. It takes the raw bit stream from the physical link and turns it into frames, adds MAC addresses, and detects errors on that one link. So it is the layer that controls access to the physical medium (through its MAC sublayer). The higher layers (Network, Session, Application) are further away and do not care what kind of wire or radio is used.

   **Why the other options are wrong:**
   - (a) Application: the top layer, closest to the user, furthest from the hardware.
   - (b) Session: manages dialogs between programs; it has no link to the medium.
   - (c) Network: deals with logical (IP) addresses and routes across many links; it is independent of any single physical link.

   **Remember for the exam:**
   - Lower layers (1–3) are "network support" layers; upper layers (5–7) are "user support" layers; Layer 4 links the two.
   - Data Link has two sublayers: **LLC** (Logical Link Control, upper) and **MAC** (Media Access Control, lower, next to the hardware).
   - Physical layer: bit encoding, data rate, cables, connectors, topology, transmission mode.

   </blockquote>
   </details>

11. **Match the following:** *[nipu bhai mcq 446]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A-3, B-1, C-4, D-2.** Data Link detects and recovers from errors, Physical keeps the circuit between DTE and DCE, Presentation handles data syntax, and Network does routing.

   - **Data link layer → 3:** It adds a check value (CRC) to each frame to detect transmission errors, and can ask for a resend (ARQ, Automatic Repeat reQuest) to recover from them.
   - **Physical layer → 1:** It is the lowest layer. It defines the electrical and mechanical rules to activate, maintain and deactivate the physical circuit between the DTE (computer) and the DCE (modem).
   - **Presentation layer → 4:** It deals with the *syntax* (format) and meaning of the data — translation, encryption and compression.
   - **Network layer → 2:** It handles logical addressing and routing of packets between networks.

   **Why the other options are wrong:**
   - (b) gives Data link = routing and Network = error recovery; swapped.
   - (c) gives Data link = syntax and Presentation = routing; wrong.
   - (d) gives Presentation = error recovery and Network = syntax; wrong.

   **Remember for the exam:**

   | Layer | Key words to spot in a matching question |
   |---|---|
   | Physical | bits, voltage, circuit activation, DTE–DCE, cable, connector |
   | Data Link | framing, MAC address, error detection (CRC), hop-to-hop flow control |
   | Network | routing, logical/IP address, congestion control |
   | Transport | end-to-end, port, segmentation, reliable delivery |
   | Session | dialog control, synchronization points |
   | Presentation | syntax, translation, encryption, compression |
   | Application | user services, file transfer, e-mail |

   </blockquote>
   </details>

12. **Choose the best matching between List-I and List-II.** *[nipu bhai mcq 447]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) P-1, Q-4, R-3.** The Data Link layer makes delivery over one point-to-point link reliable, the Network layer routes data from node to node, and the Transport layer gives end-to-end communication between processes.

   - **Data link layer → 1:** It works over one physical link between two directly connected nodes. It uses framing, error detection (CRC) and, where needed, retransmission, so that the data crossing that one link arrives correctly.
   - **Network layer → 4:** It decides the next hop for each packet using routing tables, moving it from one network node (router) to the next until it reaches the destination network.
   - **Transport layer → 3:** It connects one *process* (running program) on the sender to one process on the receiver, using port numbers. This is end-to-end, process-to-process delivery.
   - Item 2 ("encodes/decodes data for physical transmission") belongs to the **Physical layer**, which is not in List-I, so it is left unused.

   **Why the other options are wrong:**
   - (b) and (c) give Data link = item 2, but encoding bits into signals is the Physical layer's job.
   - (d) gives Network = end-to-end process delivery and Transport = encoding; both wrong.

   **Remember for the exam:**
   - Hop-to-hop (node-to-node) = Data Link; host-to-host = Network; process-to-process = Transport.
   - This is a GATE CS 2004 question; the official key is P-1, Q-4, R-3.

   </blockquote>
   </details>

13. **Which of the following connectivity devices typically work at the physical layer of the OS model?** *[nipu bhai mcq 447]*  
   (a) Routers  
   (b) Bridges  
   (c) Repeaters  
   (d) Gateways

   answer: c — Repeaters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Repeaters.** A repeater works at the Physical layer. It only receives a weak signal and regenerates it to full strength; it does not read any address.

   As a signal travels along a cable, it gets weaker (this is called *attenuation*). A repeater picks up the weak signal, rebuilds the original bit pattern, and sends it on. It does not understand frames, MAC addresses or IP addresses — it only sees bits. That is exactly the Physical layer's level. A *hub* is simply a repeater with many ports, so it is also a Layer 1 device.

   **Why the other options are wrong:**
   - (a) Routers: read IP addresses and choose paths, so they work at the Network layer (Layer 3).
   - (b) Bridges: read MAC addresses to filter frames, so they work at the Data Link layer (Layer 2).
   - (d) Gateways: translate between different protocols; they can work up to the Application layer (all layers).

   **Remember for the exam:**

   | Device | OSI layer | Works on |
   |---|---|---|
   | Repeater, Hub, Modem, Cable | Physical (L1) | Bits / signals |
   | Bridge, Switch, NIC, Access Point | Data Link (L2) | Frames, MAC address |
   | Router, Layer-3 switch | Network (L3) | Packets, IP address |
   | Brouter | L2 + L3 | Bridges or routes |
   | Gateway, Firewall (application level) | Transport to Application (L4–L7) | Protocol conversion |

   - Hub = multiport repeater; switch = multiport bridge.
   - A hub has one collision domain; each switch port is its own collision domain.

   </blockquote>
   </details>

14. **Which statement is/are false about OSI and TCP/ IP model.** *[nipu bhai mcq 449]*  
   (a) All the functions of TCP/IP layers are fully implemented.  
   (b) TCP/IP appears prior to OSI model.  
   (c) OSI model appears prior to TCP/IP model.  
   (d) Open system inter-communication is not possible with TCP/IP model.

   answer: c, d — OSI model appears prior to TCP/IP model.; Open system inter-communication is not possible with TCP/IP model.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) and (d) are false.** TCP/IP came before the OSI model, so (c) is false; and TCP/IP is exactly what lets different systems talk to each other, so (d) is false too.

   **History:** TCP/IP was built in the 1970s for ARPANET by the US Department of Defense. ARPANET switched to TCP/IP on 1 January 1983. The OSI reference model was published by ISO in 1984, after TCP/IP was already working. So statement (b) "TCP/IP appears prior to OSI" is true and (c) is its false opposite.

   **Practice vs theory:** OSI is mainly a *theoretical reference model* used for teaching; many of its protocols were never widely used. TCP/IP is a *practical model*: its protocols (TCP, UDP, IP, HTTP...) are fully implemented and run the whole Internet. That is why statement (a) is taken as true.

   **Open systems:** An *open system* is one that follows public standards so that machines from different vendors can talk. TCP/IP is an open standard and links almost every kind of computer, so (d) "open system inter-communication is not possible with TCP/IP" is false.

   **Why the other statements are true:**
   - (a) True: TCP/IP's layers are all implemented in real software.
   - (b) True: TCP/IP (1970s–1983) is older than OSI (1984).

   **Remember for the exam:**

   | Point | OSI | TCP/IP |
   |---|---|---|
   | Layers | 7 | 4 (original) / 5 (hybrid) |
   | Made by | ISO | US DoD (ARPANET) |
   | Nature | Theoretical reference model | Practical, used on the Internet |
   | Session & Presentation | Separate layers | Merged into Application |
   | Network layer service | Connectionless and connection-oriented | Connectionless only (IP) |
   | Transport layer service | Connection-oriented | Both (TCP and UDP) |

   </blockquote>
   </details>

15. **Which of the following is/are true about TCP** *[nipu bhai mcq 449]*  
   (a) In TCP, a unique sequence number is assign to each byte.  
   (b) In TCP, TCP leader size should be minimum 20 byte.  
   (c) Minimum value of thunder length field is 0101 to achieve TCP Header size 20 byte.  
   (d) If the size of data is less than the TCP Header size then that problem is called silly window syndrome.

   answer: a, b, c, d — In TCP, a unique sequence number is assign to each byte.; In TCP, TCP leader size should be minimum 20 byte.; Minimum value of thunder length field is 0101 to achieve TCP Header size 20 byte.; If the size of data is less than the TCP Header size then that problem is called silly window syndrome.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: all four — (a), (b), (c) and (d) are true.** (In the options, "leader size" means *header size* and "thunder length field" means the *header length* field.)

   **(a) True — one sequence number per byte.** TCP treats data as a *byte stream*. Every byte gets its own number. The sequence number in a segment's header is the number of the first byte in that segment. The receiver uses these numbers to put bytes back in order and to spot missing data.

   **(b) True — minimum header is 20 bytes.** The fixed part of the TCP header is 20 bytes. Up to 40 bytes of options can be added, so the maximum is 60 bytes.

   **(c) True — header length 0101.** The 4-bit header length field (HLEN, also called *data offset*) counts the header in 4-byte words. Binary 0101 = 5, and 5 × 4 = 20 bytes, the minimum header. The largest value 1111 = 15 gives 15 × 4 = 60 bytes.

   **(d) True — silly window syndrome.** When the sender's application makes data one byte at a time, or the receiver keeps advertising a tiny window, TCP ends up sending segments whose data is smaller than the header itself (for example 1 byte of data with 40 bytes of TCP + IP headers). This waste is called *silly window syndrome*.

   ![TCP segment header fields: ports, sequence and acknowledgement numbers, HLEN, flags, window, checksum, urgent pointer and options](images/computer-networks-tcp-segment-header.png)
   *Figure: TCP segment header (20–60 bytes). Source: GeeksforGeeks.*

   **Remember for the exam:**
   - Sequence number and acknowledgement number: 32 bits each.
   - Ports: 16 bits each; window size: 16 bits; checksum: 16 bits (mandatory in TCP).
   - Six classic flags: URG, ACK, PSH, RST, SYN, FIN.
   - Silly window fixes: **Nagle's algorithm** (sender side), **Clark's solution** and delayed ACK (receiver side).

   </blockquote>
   </details>

16. **Which of the following assertions is FALSE about the Internet Protocol (IP)?** *[nipu bhai mcq 451]*  
   (a) It is possible for a computer to have multiple IP addresses.  
   (b) IP packets from the same source to the same destination can take different routes in the network.  
   (c) IP ensures that a packet is farwarded if it is unable to reach its destination within a given number of hopes.  
   (d) The packet source cannot set the route of an outgoing packets; the route is determined only by the routing tables in the routers on the way.

   answer: d — The packet source cannot set the route of an outgoing packets; the route is determined only by the routing tables in the routers on the way.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d).** The statement in (d) is false because IP has a *source routing* option that lets the sender itself set the route a packet should follow. So the route is not decided only by routers' tables.

   IPv4 has two header options for this: **Strict Source Route** (the packet must follow exactly the listed routers) and **Loose Source Route** (the packet must pass through the listed routers but may use others in between). Normally routing is done hop by hop with routing tables, but these options show the source *can* set the route. (Today most networks block source routing for security, but the protocol allows it.)

   **Why the other statements are true:**
   - (a) True: a computer with two network cards, or one card with several addresses, has multiple IP addresses. An IP address belongs to an *interface*, not to the whole machine. This is called *multihoming*.
   - (b) True: IP is a *datagram* (connectionless) service. Each packet is routed on its own, so packets from the same source to the same destination may take different paths and even arrive out of order.
   - (c) The real statement (GATE CS 2003) is "IP ensures that a packet is **discarded** if it cannot reach its destination within a given number of hops". This is true: the TTL (Time To Live) field is reduced by 1 at each router, and when it hits 0 the packet is dropped. The word "farwarded" here is a misprint.

   **Remember for the exam:**
   - TTL is 8 bits; it stops packets from looping forever. When TTL reaches 0, the router drops the packet and sends an ICMP "Time Exceeded" message (this is how `traceroute` works).
   - IP is connectionless, unreliable, best-effort; reliability comes from TCP above it.
   - IPv4 header: 20–60 bytes; IPv6 header: fixed 40 bytes.

   </blockquote>
   </details>

17. **End-to-end connectivity is provided from host-to-host in** *[nipu bhai mcq 455]*  
   (a) Network layer  
   (b) Session layer  
   (c) Data link layer  
   (d) Transport layer

   answer: d — Transport layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Transport layer.** The Transport layer gives true end-to-end connectivity between the two end hosts; in the old DoD/TCP-IP model this layer is even called the "Host-to-Host" layer.

   The layers below it only see part of the path. The Data Link layer works on one link at a time (hop to hop). The Network layer moves each packet through many routers, but every router handles it again. The Transport layer exists only in the two end systems: routers in the middle do not run TCP or UDP on the passing traffic. So TCP's connection, flow control, error control and retransmission all run *end to end*, directly between sender and receiver.

   **Why the other options are wrong:**
   - (a) Network layer: gives source-to-destination *delivery* of packets, but each packet is handled hop by hop by routers; it offers no end-to-end connection or reliability.
   - (b) Session layer: manages dialogs and checkpoints between applications; it relies on the Transport layer for the actual connection.
   - (c) Data link layer: works only node to node over a single link.

   **Remember for the exam:**

   | Layer | Scope of delivery | Address |
   |---|---|---|
   | Data Link | Hop-to-hop (node-to-node) | MAC |
   | Network | Host-to-host (across networks) | IP |
   | Transport | End-to-end, process-to-process | Port |

   - Original TCP/IP (DoD) model layers: Network Access, Internet, Host-to-Host (Transport), Application.
   - Transport layer jobs: port addressing, segmentation and reassembly, connection control, end-to-end flow control, end-to-end error control.

   </blockquote>
   </details>

18. **An example of a network layer is** *[nipu bhai mcq 468]*  
   (a) Internet Protocol (IP)-ARPANET  
   (b) X.25 Packet Level Protocol (PLP)-ISO  
   (c) Source routing and domain naming-USENE  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** IP of ARPANET, the X.25 Packet Level Protocol, and USENET's source routing with domain naming all do Network-layer work — addressing packets and moving them between networks.

   - **IP (ARPANET):** The Internet Protocol was built for ARPANET, the network that grew into the Internet. It gives every host a logical address and routes datagrams between networks — the classic Network layer protocol.
   - **X.25 PLP (ISO):** X.25 is an older ITU-T/ISO standard for packet-switched networks. It has three levels: Physical, Frame (LAPB, Data Link) and **Packet Level Protocol**. PLP sets up virtual circuits and moves packets, so it sits at Layer 3.
   - **Source routing and domain naming (USENET):** In early USENET (UUCP), the sender wrote the full path of machines (for example `host1!host2!user`) — this is source routing, a path-choosing (Network layer) job.

   **Why the other options alone are not the answer:**
   - (a), (b) and (c) are each correct examples, so picking just one would be incomplete.

   **Remember for the exam:**
   - X.25 levels: Physical (X.21), Data Link (LAPB), Network (PLP).
   - X.25 is connection-oriented (virtual circuits); IP is connectionless (datagrams).
   - Other Network layer protocols: ICMP, IGMP, IPsec, routing protocols like RIP, OSPF, BGP (BGP actually runs over TCP).
   - Frame Relay is often called the faster successor of X.25; it removes most error checking at each hop.

   </blockquote>
   </details>

19. **At which layer of the OSI model the router configuration problem reside** *[nipu bhai mcq 468]*  
   (a) Transport  
   (b) Network  
   (c) Logical Link  
   (d) Physical

   answer: b — Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Network.** A router is a Network layer (Layer 3) device, so a problem with its configuration — wrong IP addresses, wrong routes, missing routing table entries — is a Network layer problem.

   A router reads the destination IP address of each packet and looks it up in its *routing table* to pick the next hop. Configuring a router mainly means setting interface IP addresses, subnet masks, static routes and routing protocols (RIP, OSPF, etc.). All of these are Layer 3 settings. If the config is wrong, packets go to the wrong place or get dropped, and the fault lies in the Network layer.

   **Why the other options are wrong:**
   - (a) Transport: deals with ports, TCP/UDP connections and end-to-end reliability, not router settings.
   - (c) Logical Link: the LLC sublayer of the Data Link layer; it handles framing and flow control on a link.
   - (d) Physical: covers cables, connectors and signals — a broken cable is a Layer 1 problem, not a configuration problem.

   **Remember for the exam (troubleshooting by layer):**

   | Problem | Layer |
   |---|---|
   | Loose cable, bad NIC, no link light | Physical (L1) |
   | Duplex mismatch, VLAN or MAC problem, switch issue | Data Link (L2) |
   | Wrong IP, subnet mask, default gateway or route | Network (L3) |
   | Port blocked, TCP connection failure | Transport (L4) |
   | Wrong URL, DNS name or application error | Application (L7) |

   - `ping` and `traceroute` test Layer 3 reachability (they use ICMP).

   </blockquote>
   </details>

20. **Which of the following TCP/IP internet protocol a diskless machine uses to obtain its IP address from a server?** *[nipu bhai mcq 469]*  
   (a) RDP  
   (b) RARP  
   (c) RIP  
   (d) X 25

   answer: b — RARP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RARP.** RARP (Reverse Address Resolution Protocol) lets a diskless machine, which knows only its own MAC (hardware) address, ask a server for its IP address.

   A diskless workstation has no hard disk to store its IP setting. When it boots, it can read only its MAC address from its network card. It broadcasts a RARP request saying "this is my MAC address — what is my IP?" A RARP server on the same network looks up the MAC in its table and replies with the matching IP address. RARP is defined in RFC 903. It is now obsolete and has been replaced by BOOTP and then DHCP, which can also give the subnet mask, gateway and more.

   **Why the other options are wrong:**
   - (a) RDP: Remote Desktop Protocol, used to control another computer's desktop over a network.
   - (c) RIP: Routing Information Protocol, a distance-vector routing protocol (hop count, max 15).
   - (d) X.25: an old packet-switching WAN standard, not an address-finding protocol.

   **Remember for the exam:**

   | Protocol | Gives | From | Notes |
   |---|---|---|---|
   | ARP | MAC address | IP address | Broadcast request, unicast reply |
   | RARP | IP address | MAC address | Diskless hosts; needs server on same LAN |
   | BOOTP | IP + boot info | MAC address | Works across routers (UDP 67/68) |
   | DHCP | IP, mask, gateway, DNS (leased) | MAC address | Modern replacement, UDP 67/68 |
   | InARP | IP address | DLCI (Frame Relay) | Inverse ARP |

   </blockquote>
   </details>

21. **Which TCP/IP transport layer protocol is faster?** *[nipu bhai mcq 469]*  
   (a) ICMP-because it is connection-oriented  
   (b) TCP-because it is connected-oriented  
   (c) UDP because it is connection-less  
   (d) IP-because it is connection-less

   answer: c — UDP because it is connection-less  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) UDP, because it is connection-less.** UDP sends data at once without setting up a connection, without waiting for acknowledgements, and with a tiny header, so it is faster than TCP.

   TCP is *connection-oriented*: before sending data it does a three-way handshake (SYN, SYN-ACK, ACK), then numbers every byte, waits for acknowledgements, resends lost data, and controls flow and congestion. All this makes TCP reliable but slower. UDP is *connectionless*: it just wraps the data in an 8-byte header and sends it. No handshake, no ACKs, no resends. This makes UDP fast and light, so it suits video streaming, voice calls (VoIP), online games and DNS lookups.

   **Why the other options are wrong:**
   - (a) ICMP: a Network layer error-reporting protocol (used by `ping`), not a Transport protocol — and it is not connection-oriented.
   - (b) TCP: it *is* a Transport protocol, but connection-oriented service makes it slower, not faster.
   - (d) IP: a Network layer protocol, not a Transport layer protocol.

   **Remember for the exam:**

   | Feature | TCP | UDP |
   |---|---|---|
   | Connection | Connection-oriented | Connectionless |
   | Reliability | Reliable (ACK, retransmit) | Unreliable, best effort |
   | Ordering | In order | No order guarantee |
   | Header size | 20–60 bytes | 8 bytes |
   | Flow / congestion control | Yes | No |
   | Speed | Slower | Faster |
   | Used by | HTTP, FTP, SMTP, SSH | DNS, DHCP, SNMP, TFTP, VoIP |

   </blockquote>
   </details>

22. **What is the maximum size of data that the application layer can pass on the TCP layer below?** *[nipu bhai mcq 470]*  
   (a) Any size  
   (b) 116 byte  
   (c) 216 byte  
   (d) 1500 byte

   answer: a — Any size  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Any size.** The application can hand TCP a stream of data of any length; TCP itself cuts it into segments that fit the network.

   This is GATE CS 2008. TCP is a *byte-stream* protocol. The application simply writes bytes into TCP's send buffer, as much as it wants. TCP then breaks the stream into segments, each limited by the *MSS* (Maximum Segment Size, often 1460 bytes on Ethernet; default 536 bytes). So the limit is on each segment, not on what the application gives. This breaking up is called *segmentation*, and the receiver's TCP puts the pieces back in order.

   **Why the other options are wrong:**
   - (b) / (c) "116 / 216 byte": misprints of $2^{16}$ bytes. $2^{16}$ (65,535) is the maximum size of an IP packet (16-bit total length field), which limits one segment, not the application's data.
   - (d) 1500 bytes: this is the Ethernet *MTU* (Maximum Transmission Unit), a Data Link limit on one frame's payload.

   **Remember for the exam:**
   - MTU (Ethernet) = 1500 bytes; MSS = MTU − IP header (20) − TCP header (20) = 1460 bytes.
   - IPv4 maximum packet size = 65,535 bytes (16-bit total length).
   - TCP default MSS (if not negotiated) = 536 bytes.
   - TCP segments the data; IP fragments packets that are bigger than the link's MTU.

   </blockquote>
   </details>

23. **In TCP, a unique sequence number is assigned to each** *[nipu bhai mcq 470], [nipu bhai mcq 471]*  
   (a) Byte  
   (b) Word  
   (c) Segment  
   (d) Message

   answer: a — Byte  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Byte.** TCP numbers every single byte of data it sends; the sequence number in a segment is the number of its first byte.

   TCP sees the data from the application as a continuous *stream of bytes*, not as separate messages. At connection setup, each side picks a random *Initial Sequence Number* (ISN). After that, every data byte gets the next number. For example, if the ISN is 1000 and a segment carries 200 bytes, it covers bytes 1001–1200, and the next segment starts at 1201. The receiver's *acknowledgement number* is the number of the next byte it expects (here, 1201). Numbering bytes lets TCP detect lost or duplicate data and put out-of-order segments back in order.

   **Why the other options are wrong:**
   - (b) Word: TCP has no idea of words; it counts bytes.
   - (c) Segment: segments are not numbered one by one; a segment's sequence number is just the number of its first byte.
   - (d) Message: TCP does not keep message boundaries at all (unlike UDP or SCTP).

   **Remember for the exam:**
   - Sequence number field = 32 bits, so numbers wrap around after $2^{32}$ bytes (4 GB).
   - SYN and FIN each use up one sequence number even though they carry no data.
   - Acknowledgement is *cumulative*: ACK = n means all bytes up to n − 1 have arrived.
   - The ISN is random, to avoid confusion with old connections and to resist spoofing attacks.

   </blockquote>
   </details>

24. **Which one of the following statements is FALSE?** *[nipu bhai mcq 471], [nipu bhai mcq 467]*  
   (a) TCP guarantees a minimum communication rate  
   (b) TCP ensures in-order delivery  
   (c) TCP reacts to congestion by reducing sender window size  
   (d) TCP employs retransmission to compensate for packet loss

   answer: a — TCP guarantees a minimum communication rate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) TCP guarantees a minimum communication rate.** This is false — TCP gives no promise about speed. The other three statements are true features of TCP.

   TCP promises *reliability*: data will arrive, in order, without errors. It does not promise *throughput* (speed) or delay. In fact, TCP's congestion control will slow the sender down whenever the network is busy, so the rate can drop very low. Services that need a guaranteed rate (like some real-time video) need special network support such as QoS, not plain TCP. This question is GATE IT 2004.

   **Why the other statements are true:**
   - (b) TCP ensures in-order delivery: sequence numbers let the receiver reorder segments before giving data to the application.
   - (c) TCP reacts to congestion by reducing the sender window: when it sees loss (timeout or three duplicate ACKs), it cuts the congestion window (cwnd).
   - (d) TCP uses retransmission for packet loss: lost segments are sent again after a timeout or a fast retransmit.

   **Remember for the exam:**
   - TCP gives: reliable, in-order, error-checked, full-duplex, connection-oriented byte stream with flow control and congestion control.
   - TCP does NOT give: a minimum rate, a delay bound, or security (that needs TLS).
   - Flow control uses the receiver's *window size* (rwnd); congestion control uses *cwnd*.
   - Congestion control phases: slow start (exponential growth), congestion avoidance (linear growth, AIMD), fast retransmit and fast recovery.

   </blockquote>
   </details>

25. **Error control is a mandatory service of** *[nipu bhai mcq 472]*  
   (a) Network layer  
   (b) Transport layer  
   (c) Session layer  
   (d) Data link layer

   answer: d — Data link layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Data link layer.** As per this question's source, error control is a required service of the Data Link layer: every frame carries a check value, so errors on each link are always caught.

   The Data Link layer works on a single link, where noise can flip bits. To catch this, the sender adds a *Frame Check Sequence* (FCS) — usually a CRC (Cyclic Redundancy Check) — to the trailer of **every** frame. The receiver recomputes it; if it does not match, the frame is damaged. Then the frame is either discarded or resent using *ARQ* (Automatic Repeat reQuest) methods such as Stop-and-Wait, Go-Back-N and Selective Repeat.

   Note: many modern textbooks say that error *detection* is always done at Layer 2, but error *recovery* there is optional (for example, Ethernet just drops bad frames), and full reliability is left to the Transport layer (TCP). So the question is somewhat debatable; the standard key is Data link layer.

   **Why the other options are wrong:**
   - (a) Network layer: IP is best-effort; it checks only its own header and does no error recovery.
   - (b) Transport layer: TCP does end-to-end error control, but UDP offers none, so it is not mandatory there.
   - (c) Session layer: does dialog control and synchronization, not error control.

   **Remember for the exam:**
   - Data Link layer services: framing, physical (MAC) addressing, flow control, error control, access control.
   - Error detection codes: parity, checksum, CRC; error correction: Hamming code.
   - ARQ types: Stop-and-Wait (window 1), Go-Back-N (sender window up to $2^m - 1$), Selective Repeat (window up to $2^{m-1}$).

   </blockquote>
   </details>

26. **Which layer of OSI model is responsible for compression and decompression of data?** *[nipu bhai mcq 473]*  
   (a) Application  
   (b) Presentation  
   (c) Session  
   (d) Transport

   answer: b — Presentation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Presentation.** The Presentation layer (Layer 6) compresses data before sending and decompresses it on arrival, to reduce the number of bits sent.

   *Compression* means storing the same information in fewer bits. Smaller data travels faster and uses less bandwidth — very useful for images, audio and video. The Presentation layer deals with *how data looks* (its format), so compression, along with encryption and translation, is its job. Compression can be *lossless* (exact original comes back, e.g. ZIP) or *lossy* (some detail is lost, e.g. JPEG, MP3).

   **Why the other options are wrong:**
   - (a) Application: gives services such as web, e-mail and file transfer to the user; it does not do format work in the OSI model.
   - (c) Session: controls the dialog and adds checkpoints; it does not change the data.
   - (d) Transport: handles segmentation, ports and end-to-end reliability; it treats data as plain bytes.

   **Remember for the exam:**
   - Presentation layer = Translation (ASCII ↔ EBCDIC), Encryption/Decryption, Compression/Decompression.
   - Lossless compression: ZIP, PNG, GIF, Huffman coding, LZW, Run-Length Encoding.
   - Lossy compression: JPEG, MP3, MPEG.
   - In the TCP/IP model there is no separate Presentation layer; these jobs are done by the Application layer.

   </blockquote>
   </details>

27. **At network layer protocol defined by TCP/IP is** *[nipu bhai mcq 473]*  
   (a) TCP  
   (b) UDP  
   (c) IP  
   (d) None of these

   answer: c — IP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IP.** In the TCP/IP model, the main protocol of the Network layer (called the *Internet layer*) is IP, the Internet Protocol.

   IP gives every device a logical address (IPv4: 32 bits, IPv6: 128 bits) and carries data in units called *datagrams* from the source host to the destination host, through routers. It is *connectionless* and *best effort*: it does not set up a connection and does not promise delivery. Helper protocols live with it in the same layer: ICMP (error and control messages, used by `ping`), IGMP (multicast group management) and ARP/RARP (address mapping, often placed at the boundary with the Data Link layer).

   **Why the other options are wrong:**
   - (a) TCP: a Transport layer protocol — reliable and connection-oriented.
   - (b) UDP: also a Transport layer protocol — fast and connectionless.
   - (d) None of these: wrong because IP is correct.

   **Remember for the exam:**

   | TCP/IP layer | Protocols |
   |---|---|
   | Application | HTTP, FTP, SMTP, DNS, Telnet, SNMP, DHCP |
   | Transport | TCP, UDP, SCTP |
   | Internet (Network) | IP, ICMP, IGMP, ARP, RARP |
   | Network Access (Link) | Ethernet, PPP, Token Ring, Frame Relay |

   - Despite the name "TCP/IP", TCP is Layer 4 and IP is Layer 3.
   - IP protocol numbers inside the IP header: ICMP = 1, TCP = 6, UDP = 17.

   </blockquote>
   </details>

28. **Which one of the following is not a function of network layer?** *[nipu bhai mcq 487]*  
   (a) congestion control  
   (b) error control  
   (c) routing  
   (d) inter-networking

   answer: b — error control  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) error control.** Error control is not a Network layer job; it is done by the Data Link layer (per link) and the Transport layer (end to end).

   The Network layer's work is to move packets from the source network to the destination network. For this it does:
   - **Routing** — finding the best path using routing algorithms.
   - **Congestion control** — preventing or reducing traffic jams inside the network of routers.
   - **Inter-networking** — joining different kinds of networks so that packets can cross them (IP is the "glue" of the Internet).

   IP gives a *best-effort* service: it does not resend lost packets or fix damaged data. IPv4 only has a header checksum, and IPv6 removed even that. Recovery from errors is left to the layers that are designed for it.

   **Why the other options are wrong:**
   - (a) Congestion control: a Network layer job (TCP also helps from the Transport layer).
   - (c) Routing: the main Network layer job.
   - (d) Inter-networking: joining networks is exactly what the Network layer and routers do.

   **Remember for the exam:**

   | Function | Layer(s) |
   |---|---|
   | Error control | Data Link (hop-to-hop), Transport (end-to-end) |
   | Flow control | Data Link (hop-to-hop), Transport (end-to-end) |
   | Congestion control | Network (and TCP at Transport) |
   | Routing, logical addressing, fragmentation | Network |
   | Framing, MAC addressing | Data Link |

   </blockquote>
   </details>

29. **What is the term for an endpoint of an inter-process communication flow across a computer network?** *[nipu bhai mcq 488]*  
   (a) port  
   (b) machine  
   (c) socket  
   (d) pipe

   answer: c — socket  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) socket.** A socket is one endpoint of a two-way communication link between two processes (running programs) over a network.

   A network connection is not just between two computers; it is between two *processes*. To reach the right process, we need both the computer's IP address and the program's port number. This pair — **IP address + port number** — is called a *socket address*, and the software object a program uses to send and receive data through it is the *socket*. For example, a web server listening at `192.168.1.5:80` has a socket bound to port 80. A TCP connection is uniquely identified by the two sockets at its ends (source IP, source port, destination IP, destination port).

   **Why the other options are wrong:**
   - (a) port: only a 16-bit number that identifies a process on one host; it is part of a socket, not the whole endpoint.
   - (b) machine: a whole computer may run many processes, so it is not the endpoint of one flow.
   - (d) pipe: an inter-process channel inside one machine (as in Unix `|`), not across a network.

   **Remember for the exam:**
   - Socket = IP address + port number.
   - Stream socket (`SOCK_STREAM`) uses TCP; datagram socket (`SOCK_DGRAM`) uses UDP; raw socket gives direct IP access.
   - Server socket calls: `socket()`, `bind()`, `listen()`, `accept()`; client: `socket()`, `connect()`.
   - Berkeley (BSD) sockets is the classic socket API; Winsock is the Windows version.

   </blockquote>
   </details>

30. **Which layer does the data link layer take packets from and encapsulate them into frames for transmission?** *[nipu bhai mcq 488]*  
   (a) transport layer  
   (b) application layer  
   (c) network layer  
   (d) physical layer

   answer: c — network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) network layer.** The Data Link layer receives packets from the Network layer just above it, adds a header and a trailer, and so forms frames.

   As data goes down the stack at the sender, each layer wraps what it got from the layer above. This is called *encapsulation*:
   - The Application layer produces data (a message).
   - The Transport layer adds a TCP/UDP header → **segment**.
   - The Network layer adds an IP header → **packet**.
   - The Data Link layer adds a frame header (MAC addresses) and a trailer (CRC for error detection) → **frame**.
   - The Physical layer sends the frame as **bits**.

   At the receiver, the reverse (*decapsulation*) happens: each layer removes its own header and passes the rest up.

   ![Encapsulation: application data gets a UDP header, then an IP header, then a frame header and footer at the link layer](images/computer-networks-data-encapsulation-udp-ip-frame.png)
   *Figure: Data encapsulation down the TCP/IP stack. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - (a) transport layer: hands segments to the Network layer, not directly to the Data Link layer.
   - (b) application layer: sits at the top; its data passes through Transport and Network first.
   - (d) physical layer: is *below* the Data Link layer; it receives frames from it and sends them as bits.

   **Remember for the exam:**
   - Each layer talks only with the layer directly above and below it (through *service access points*).
   - Only the Data Link layer adds both a header and a trailer.
   - The frame's MAC addresses change at every hop; the packet's source and destination IP addresses stay the same end to end (without NAT).

   </blockquote>
   </details>

31. **Which of the following layers of the OSI Reference model is also called end-to-end layer?** *[nipu bhai mcq 489]*  
   (a) Network layer  
   (b) Data Link layer  
   (c) Session layer  
   (d) Transport layer

   answer: d — Transport layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Transport layer.** The transport layer (Layer 4) is called the *end-to-end layer* because it talks only between the two end computers, not with the routers in between.

   **Why it is right:** A message from your browser passes through many routers. Routers work only up to the network layer; they never open the transport header. Only the sending host and the receiving host run TCP or UDP. So the transport layer forms a logical link from one end system straight to the other end system. That is why we call it *end-to-end*. It also uses *port numbers* (16-bit numbers that identify a program on a host) to hand data to the right application.

   ![Two end systems joined by a logical end-to-end connection across several intermediate routers](images/computer-networks-transport-end-to-end-connection.png)
   *Figure: The transport layer connects the two end systems directly, across all routers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Network layer: works host-to-host, and every router on the path takes part, so it is not "end-to-end only".
   - (b) Data Link layer: works node-to-node, i.e. one hop (one link) at a time.
   - (c) Session layer: manages dialogs (opening, keeping and closing a session); it is not called the end-to-end layer.

   **Remember for the exam:**

   | Layer | Delivery type | Data unit | Example protocols |
   |---|---|---|---|
   | Data Link (L2) | Node-to-node (hop-to-hop) | Frame | Ethernet, PPP |
   | Network (L3) | Host-to-host (source to destination) | Packet | IP, ICMP, ARP |
   | Transport (L4) | Process-to-process (end-to-end) | Segment (TCP) / Datagram (UDP) | TCP, UDP |

   - Transport layer = end-to-end layer = process-to-process layer.
   - Routers implement layers 1 to 3 only; hosts implement all layers.

   </blockquote>
   </details>

32. **Which layer of OSI is responsible for end-to-end delivery?** *[nipu bhai mcq 489]*  
   (a) Data Link  
   (b) Network  
   (c) Transport  
   (d) Session

   answer: c — Transport  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Transport.** The transport layer is responsible for end-to-end delivery, i.e. delivering the whole message from the sending process to the receiving process.

   **Why it is right:** Each OSI layer has its own "delivery" job. The data link layer moves a frame across one link. The network layer moves a packet from the source host to the destination host. But a host runs many programs at the same time. The transport layer adds *port numbers* so the data reaches the correct program at the far end. It also makes sure the full message arrives: TCP puts segments back in order, checks for errors with a checksum, and re-sends lost data. Because it works only between the two end hosts, this is called *end-to-end delivery*.

   **Why the other options are wrong:**
   - (a) Data Link: node-to-node (hop-to-hop) delivery of frames on a single link.
   - (b) Network: host-to-host delivery of packets using IP addresses and routing; it does not know which process should get the data.
   - (d) Session: sets up, maintains and ends sessions (dialog control); it does not deliver data.

   **Remember for the exam:**

   | Layer | Delivery type | Data unit | Example protocols |
   |---|---|---|---|
   | Data Link (L2) | Node-to-node (hop-to-hop) | Frame | Ethernet, PPP |
   | Network (L3) | Host-to-host (source to destination) | Packet | IP, ICMP, ARP |
   | Transport (L4) | Process-to-process (end-to-end) | Segment (TCP) / Datagram (UDP) | TCP, UDP |

   - Addresses used: MAC address (L2), IP address (L3), port number (L4).
   - TCP = reliable, connection-oriented; UDP = unreliable, connectionless. Both are transport protocols.

   </blockquote>
   </details>

33. **Which of the following is the network layer protocol for the internet?** *[nipu bhai mcq 489]*  
   (a) hypertext transfer protocol  
   (b) file transfer protocol  
   (c) ethernet  
   (d) internet protocol

   answer: d — internet protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) internet protocol.** IP (Internet Protocol) is the main network-layer protocol of the Internet. It gives every host a logical address (the IP address) and carries packets from the source host to the destination host.

   **Why it is right:** The network layer (Layer 3) does two jobs: *logical addressing* and *routing* (choosing a path through routers). On the Internet, IP does both. Every packet carries a source IP address and a destination IP address in its header, and each router reads the destination address to decide where to forward it. Helper protocols such as ICMP (error and ping messages) and IGMP (multicast groups) also sit at this layer and work together with IP.

   ![OSI model layers mapped to the TCP/IP model with protocols: HTTP, SMTP, FTP, DNS at application; TCP and UDP at transport; IP, ARP, ICMP, IGMP at network; Ethernet at the bottom](images/computer-networks-osi-vs-tcp-ip-model.webp)
   *Figure: OSI vs TCP/IP model with the protocols of each layer. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) HTTP: an application-layer protocol for web pages.
   - (b) FTP: an application-layer protocol for file transfer.
   - (c) Ethernet: a data link layer (and physical layer) technology for LANs.

   **Remember for the exam:**

   | Layer | Common protocols |
   |---|---|
   | Application | HTTP, FTP, SMTP, DNS, DHCP, Telnet, SSH |
   | Transport | TCP, UDP, SCTP |
   | Network | IP (IPv4/IPv6), ICMP, IGMP, OSPF, RIP (routing) |
   | Data Link | Ethernet, PPP, HDLC |

   - ARP is often listed with the network layer (it maps an IP address to a MAC address), though some books place it between L2 and L3.

   </blockquote>
   </details>

34. **Which layer provides the services to user?** *[nipu bhai mcq 490]*  
   (a) physical layer  
   (b) presentation layer  
   (c) session layer  
   (d) application layer

   answer: d — application layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) application layer.** The application layer is the top layer, and it is the only layer that directly gives network services to the user and the user's programs.

   **Why it is right:** When you browse a web site, send an email or download a file, your program talks to the application layer. This layer offers ready-made services such as web access (HTTP), email (SMTP, POP3, IMAP), file transfer (FTP) and name lookup (DNS). The lower layers only help to move the data; the user never deals with them directly. That is why the application layer is called the *interface between the user (or user's program) and the network*. It is the top layer in both the OSI model and the TCP/IP model.

   **Why the other options are wrong:**
   - (a) physical layer: sends raw bits over cables or radio signals; it gives no service to users.
   - (b) presentation layer: translates, encrypts and compresses data for the application layer above it.
   - (c) session layer: opens, keeps and closes the dialog between two systems; it serves the presentation layer, not the user.

   **Remember for the exam:**

   | OSI layer | Main job |
   |---|---|
   | L7 Application | Services to the user (HTTP, FTP, SMTP, DNS) |
   | L6 Presentation | Translation, encryption, compression |
   | L5 Session | Dialog control, synchronization (checkpoints) |
   | L4 Transport | End-to-end delivery, ports, segmentation |
   | L3 Network | Logical addressing, routing |
   | L2 Data Link | Framing, MAC address, error detection |
   | L1 Physical | Bits on the medium |

   - Memory trick (top to bottom): "All People Seem To Need Data Processing".

   </blockquote>
   </details>

35. **The packet of information at the application layer is called ________** *[nipu bhai mcq 490]*  
   (a) Packet  
   (b) Message  
   (c) Segment  
   (d) Frame

   answer: b — Message  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Message.** Data at the application layer is called a *message*.

   **Why it is right:** As data moves down the layers, each layer wraps it with its own header. This is called *encapsulation*. Each layer gives its data unit a special name, called the *PDU* (Protocol Data Unit). The application layer simply creates a message, for example an HTTP request or an email. The transport layer then breaks the message into segments, the network layer puts each segment into a packet, and the data link layer puts each packet into a frame.

   **Why the other options are wrong:**
   - (a) Packet: the data unit of the network layer (IP adds its header to a segment).
   - (c) Segment: the data unit of the transport layer (TCP); for UDP it is often called a datagram.
   - (d) Frame: the data unit of the data link layer.

   **Remember for the exam:**

   | Layer | PDU name |
   |---|---|
   | Application (and presentation, session in OSI) | Message / Data |
   | Transport | Segment (TCP), Datagram (UDP) |
   | Network | Packet (IP datagram) |
   | Data Link | Frame |
   | Physical | Bits |

   - Encapsulation happens at the sender (headers added going down). De-encapsulation happens at the receiver (headers removed going up).
   - Only the data link layer usually adds a trailer too (for error detection, e.g. CRC).

   </blockquote>
   </details>

36. **Application developer has permission to decide the following on transport layer side** *[nipu bhai mcq 490]*  
   (a) Transport layer protocol  
   (b) Maximum buffer size  
   (c) Both Transport layer protocol and Maximum buffer size  
   (d) None of the mentioned

   answer: c — Both Transport layer protocol and Maximum buffer size  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both Transport layer protocol and Maximum buffer size.** On the transport side, a developer can choose which transport protocol to use and can set a few parameters such as buffer sizes; everything else is controlled by the operating system.

   **Why it is right:** A program sends data through a *socket*. A socket is the door between the application process and the transport layer. The developer has full control of the application side of this door, but very little control of the transport side, because TCP and UDP are built into the operating system. The standard textbook (Kurose and Ross) lists the two things a developer *can* still decide:
   - The **choice of transport protocol**, for example TCP for reliable delivery or UDP for fast, connectionless delivery.
   - A few **transport parameters**, such as the **maximum buffer size** and the maximum segment size. In code this is done with socket options such as `SO_SNDBUF` and `SO_RCVBUF`.

   **Why the other options are wrong:**
   - (a) and (b): each is only half of the answer; the developer can decide both.
   - (d) None of the mentioned: wrong, because both of these choices are open to the developer.

   **Remember for the exam:**
   - Socket = interface between the application layer and the transport layer (an API).
   - Socket address = IP address + port number.
   - Things the OS controls (not the developer): retransmission, congestion control, flow control windows, routing.
   - TCP socket in Java: `Socket` (client) and `ServerSocket` (server). UDP socket in Java: `DatagramSocket` and `DatagramPacket`.

   </blockquote>
   </details>

37. **Which classes are used for connection-less socket programming?** *[nipu bhai mcq 493]*  
   (a) Datagram Socket  
   (b) Datagram Packet  
   (c) Both Datagram Socket & Datagram Packet  
   (d) Server Socket

   answer: c — Both Datagram Socket & Datagram Packet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both Datagram Socket & Datagram Packet.** In Java, connection-less (UDP) socket programming uses the `DatagramSocket` class together with the `DatagramPacket` class.

   **Why it is right:** *Connection-less* means no connection is set up before sending; each piece of data travels alone, like a letter in the post. This is how UDP works. A *datagram* is one such independent packet; it has no guarantee that it will arrive, arrive in order, or arrive on time. Java splits the work into two classes:
   - `DatagramSocket` is the socket that sends and receives datagrams (`send()` and `receive()`).
   - `DatagramPacket` is the container that holds the data plus the destination IP address and port (when sending), or an empty buffer (when receiving).

   You need both: one is the "post box", the other is the "envelope".

   ```java
   DatagramSocket ds = new DatagramSocket();
   byte[] buf = "Hello".getBytes();
   DatagramPacket dp = new DatagramPacket(buf, buf.length, InetAddress.getByName("127.0.0.1"), 3000);
   ds.send(dp);
   ds.close();
   ```

   **Why the other options are wrong:**
   - (a) and (b): each class alone is not enough; one sends, the other carries the data.
   - (d) Server Socket: `ServerSocket` waits for TCP connections, so it is used for connection-oriented programming. UDP has no server-socket idea.

   **Remember for the exam:**

   | Style | Protocol | Java classes |
   |---|---|---|
   | Connection-oriented | TCP | `Socket`, `ServerSocket` |
   | Connection-less | UDP | `DatagramSocket`, `DatagramPacket` |

   - Both classes are in the `java.net` package.
   - `ServerSocket.accept()` waits for a client and returns a `Socket`.

   </blockquote>
   </details>

38. **Suppose a TCP connection is transferring a file of 1000 bytes. The first byte is numbered 10001. What is the sequence number of the segment if all data is sent in only one segment?** *[nipu bhai mcq 494]*  
   (a) 10000  
   (b) 10001  
   (c) 12001  
   (d) 11001

   answer: b — 10001  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 10001.** The sequence number of a TCP segment is the number of the *first data byte* in that segment. All 1000 bytes go in one segment, and the first byte is 10001, so the segment's sequence number is 10001.

   **Why it is right:** TCP numbers every *byte* it sends, not every segment. The first byte gets a starting number (chosen at random during connection set-up), and each next byte gets the next number. The 32-bit *Sequence Number* field in the TCP header then holds the number of the first byte carried in that segment.

   Step 1: Bytes are numbered 10001, 10002, ..., up to 10001 + 1000 − 1 = 11000.
   Step 2: Only one segment carries all of them, so its first byte is 10001.
   Step 3: Sequence number of the segment = 10001.

   ![TCP segment header showing source port, destination port, 32-bit sequence number, 32-bit acknowledgement number, header length, flags, window size, checksum and urgent pointer](images/computer-networks-tcp-segment-header.png)
   *Figure: TCP header; the sequence number is a 32-bit field. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) 10000: this is one less than the first byte; no byte is numbered 10000 here.
   - (c) 12001: has no link to the numbers in the question.
   - (d) 11001: this would be the number of the *next* byte after the data (the ACK number the receiver sends back).

   **Remember for the exam:**
   - Sequence number of a segment = number of its first byte.
   - Last byte number = first byte + length − 1 (here 11000).
   - Acknowledgement number = next byte expected (here 11001).
   - If a 5000-byte file is split into 5 segments of 1000 bytes starting at 10001: segments start at 10001, 11001, 12001, 13001, 14001.
   - SYN and FIN each use up one sequence number, even though they carry no data.

   </blockquote>
   </details>

39. **In the ______ layer of OSI model, packet filtering firewalls are implemented.** *[nipu bhai mcq 523]*  
   (a) Application layer  
   (b) Session layer  
   (c) Presentation layer  
   (d) Network layer

   answer: d — Network layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Network layer.** A packet filtering firewall works at the network layer (Layer 3) of the OSI model. It checks each packet's header and either lets it pass or drops it.

   **Why it is right:** A *firewall* is a guard between a trusted network and an untrusted network, such as the Internet. A *packet filter* is the simplest firewall, often built into a router. For every incoming or outgoing packet, it reads header fields such as the source IP address, destination IP address, protocol (TCP, UDP, ICMP) and port numbers. It compares them with a list of rules (an *access control list*). If a rule allows the packet, it forwards it; otherwise it discards it. It looks at each packet alone and does not read the data inside, which makes it fast but simple. Because it mainly works with IP-level information, it is placed at the network layer (it also peeks at transport port numbers).

   ![Packet-filtering router that lets allowed incoming packets into the protected network and discards disallowed packets](images/computer-networks-packet-filter-firewall.png)
   *Figure: A packet-filtering router forwards allowed packets and discards the rest. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Application layer: that is where an *application-level gateway* (proxy firewall) works; it reads the actual data.
   - (b) Session layer: a *circuit-level gateway* is usually linked with the session level (between transport and application).
   - (c) Presentation layer: no common firewall type is placed here.

   **Remember for the exam:**

   | Firewall type | OSI layer | What it checks |
   |---|---|---|
   | Packet filter (stateless) | Network (L3) | IP addresses, protocol, ports |
   | Stateful inspection | Network/Transport | Also remembers connection state |
   | Circuit-level gateway | Session (L5) | TCP handshake / session validity |
   | Application gateway (proxy) | Application (L7) | Full application data, user authentication |

   </blockquote>
   </details>

40. **Which of the following OSI Layer performs error checking of data?** *[nipu bhai mcq 757]*  
   (a) Network  
   (b) Transport  
   (c) Data link  
   (d) Phvsical

   answer: c — Data link  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Data link.** In the OSI model, error checking of data is the classic job of the data link layer, which checks each frame for errors as it crosses a link.

   **Why it is right:** Bits can get flipped by noise on a wire or a radio link. The data link layer adds a *trailer* to every frame. This trailer holds an error-detecting code, most often a *CRC* (Cyclic Redundancy Check, a checksum computed by polynomial division). The receiver recomputes the CRC; if it does not match, the frame is damaged and is dropped or re-sent. So error detection (and, in some protocols, correction) is a main service of Layer 2.

   A small note: the transport layer (TCP) also has a checksum and does end-to-end error control. But when an exam asks which OSI layer performs error checking, the standard answer is the data link layer.

   **Why the other options are wrong:**
   - (a) Network: handles logical addressing and routing. IPv4 checks only its own header checksum, not the data.
   - (b) Transport: does end-to-end error control too, but it is not the layer usually named for error checking of frames.
   - (d) Physical: only sends raw bits; it has no idea whether a bit is wrong.

   **Remember for the exam:**
   - Data link sub-layers: LLC (logical link control, flow and error control) and MAC (media access control).
   - Error detection methods: parity bit, checksum, CRC (most common in Ethernet).
   - Error correction method: Hamming code.
   - Data link = hop-to-hop error control; Transport = end-to-end error control.
   - Flow control is done by both the data link layer (per link) and the transport layer (end to end).

   </blockquote>
   </details>

41. **Packets of the same session may be routed through different paths in** *[nipu bhai mcq 467]*  
   (a) TCP, but not UDP  
   (b) TCP and UDP  
   (c) UDP, but not TCP  
   (d) Neither TCP nor UDP

   answer: b — TCP and UDP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) TCP and UDP.** Choosing the path of a packet is done by the network layer (IP), not by TCP or UDP. So packets of the same session may take different paths whether TCP or UDP is used. This is GATE CS 2005 question 23.

   **Why it is right:** TCP and UDP live only in the two end hosts. Routers in the middle do not look at the transport header; they only read the destination IP address and pick the best next hop at that moment. IP is a *datagram* (connectionless) service, so each packet is routed on its own. If a link fails or a route changes, the next packet can go another way. TCP being *connection-oriented* only means the two ends agree to talk and keep state (sequence numbers, acknowledgements); it does not reserve one fixed path. TCP then fixes any out-of-order arrival using sequence numbers, while UDP leaves that to the application.

   **Why the other options are wrong:**
   - (a) TCP, but not UDP: UDP packets can also take different paths.
   - (c) UDP, but not TCP: a TCP "connection" is logical, not a fixed path, so TCP packets can also take different routes.
   - (d) Neither TCP nor UDP: wrong, because IP routing does not keep a fixed path for either.

   **Remember for the exam:**

   | Point | TCP | UDP |
   |---|---|---|
   | Connection set-up | Yes (3-way handshake) | No |
   | Reliable, in-order delivery | Yes | No |
   | Fixed route through network | No | No |
   | Header size | 20 to 60 bytes | 8 bytes |

   - Virtual-circuit networks (e.g. ATM, Frame Relay) do use one fixed path for all packets; IP datagram networks do not.

   </blockquote>
   </details>

42. **The —— measures the number of lost or garbled messages as a fraction of the total sent in the sampling period.** *[nipu bhai mcq 475]*  
   (a) Residual error rate  
   (b) Transfer failure probability  
   (c) Connection release failure probability  
   (d) Connection establishment failure probability

   answer: a — Residual error rate  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Residual error rate.** The residual error rate (or residual error ratio) is the fraction of messages that were lost or garbled out of all messages sent in the measuring period.

   **Why it is right:** The transport layer offers a *quality of service* (QoS), and textbooks such as Tanenbaum list some parameters to measure it. "Residual" means "left over": these are the errors that remain even after the network and transport layer have done their error control. In theory this value should be zero, because the transport layer is supposed to hide all network errors from the user. In practice it is a very small number.

   **Why the other options are wrong:**
   - (b) Transfer failure probability: the chance that the transport layer fails to deliver the promised service (for example throughput or delay) during the sampling period.
   - (c) Connection release failure probability: the chance that a connection is not closed properly within the allowed time.
   - (d) Connection establishment failure probability: the chance that a requested connection is not set up within the allowed time.

   **Remember for the exam (transport layer QoS parameters):**
   - Connection establishment delay: time between asking for a connection and getting the confirmation.
   - Connection establishment failure probability.
   - Throughput: number of bytes of user data moved per second.
   - Transit delay: time from sending a message to its arrival at the other end.
   - Residual error ratio: lost or garbled messages ÷ total messages sent.
   - Protection: guard against third parties reading or changing data.
   - Priority: which connections get served first when the network is busy.
   - Resilience: the chance that the transport layer itself ends a connection because of internal problems or congestion.

   </blockquote>
   </details>

43. **Consider the following statement regarding IP. Fragmentation.** *[nipu bhai mcq 477]*  
   S1 : At the sender host fragmentation is not required.
   S2 : In case of Ethernet the maximum data/payload after fragmentation is 1500 Bytes.
   Which is/are correct option.

   (a) S1 Correct  
   (b) S2 Incorrect  
   (c) S1 Incorrect  
   (d) S2 Correct

   answer: b, c — S2 Incorrect; S1 Incorrect  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) S2 Incorrect and (c) S1 Incorrect.** Both statements are false. In IPv4 the sender host can fragment a datagram, and on Ethernet 1500 bytes is the MTU for the whole IP datagram (header plus data), so a fragment can carry at most 1480 bytes of data.

   **Why it is right:** *Fragmentation* means cutting one IP datagram into smaller pieces so that each piece fits the *MTU* (Maximum Transmission Unit, the biggest packet a link can carry). Ethernet's MTU is 1500 bytes.

   - **S1 is incorrect.** In IPv4, fragmentation can happen at the *source host* or at any *router* on the path. If an application (for example over UDP) gives IP a datagram bigger than the MTU of the sender's own link, the sender must fragment it. Reassembly happens only at the destination. (In IPv6, only the source host may fragment; routers never do.)
   - **S2 is incorrect.** The 1500-byte MTU includes the IP header. With a 20-byte header, each fragment can carry 1500 − 20 = 1480 bytes of data. 1480 is also a multiple of 8, which is required because the *fragment offset* field counts in 8-byte units.

   ![Three IP fragments, each with a 20-byte header and 176 bytes of data, with fragment offsets 0, 22 and 44 and MF flags 1, 1, 0](images/computer-networks-ip-fragment-offset.webp)
   *Figure: Each fragment = 20-byte header + data; offset is in 8-byte units (GfG example with a 200-byte MTU). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) S1 Correct: false, because the source host can and sometimes must fragment in IPv4.
   - (d) S2 Correct: false, because the data in each fragment is at most 1480 bytes, not 1500.

   **Remember for the exam:**
   - Fragmentation fields: Identification (16 bits), flags DF and MF, Fragment Offset (13 bits, in 8-byte units).
   - MF = 1 on every fragment except the last; DF = 1 means "do not fragment" (router drops it and sends an ICMP error).
   - Offset = (bytes of data before this fragment) ÷ 8.
   - Reassembly is done only at the final destination.

   </blockquote>
   </details>

44. **Which layer is responsible for process to process delivery in a general network model?** *[nipu bhai mcq 489]*  
   (a) session layer  
   (b) data link layer  
   (c) transport layer  
   (d) network layer

   answer: c — transport layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) transport layer.** The transport layer gives process-to-process delivery: it delivers data from one running program (process) on the sender to the correct program on the receiver, using port numbers.

   **Why it is right:** A *process* is a program that is running, like a browser or an email client. One computer runs many processes at once. The network layer can bring a packet to the right *computer* (using the IP address), but it cannot tell which program should get it. The transport layer solves this with *port numbers* (16-bit numbers, 0 to 65535). At the sender, it collects data from many processes and adds their port numbers (*multiplexing*). At the receiver, it reads the destination port and hands the data to the matching process (*demultiplexing*).

   ![Several processes feeding a multiplexer above IP at the sender, and a demultiplexer above IP at the receiver delivering data to the right processes](images/computer-networks-transport-process-to-process-delivery.png)
   *Figure: Process-to-process delivery using multiplexing and demultiplexing. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) session layer: controls the dialog (start, checkpoint, end) between applications; it does not deliver data to processes.
   - (b) data link layer: node-to-node delivery between two directly connected devices using MAC addresses.
   - (d) network layer: host-to-host delivery using IP addresses; it stops at the computer, not the process.

   **Remember for the exam:**

   | Delivery | Layer | Address used |
   |---|---|---|
   | Node-to-node | Data link | MAC address (48-bit) |
   | Host-to-host | Network | IP address (32-bit in IPv4) |
   | Process-to-process | Transport | Port number (16-bit) |

   - Socket address = IP address + port number; it identifies one process on the Internet.

   </blockquote>
   </details>

45. **Segmentation is done in** *[nipu bhai mcq 757]*  
   (a) Transport layer  
   (b) Network layer  
   (c) Data link layer  
   (d) Physical layer

   answer: a — Transport layer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Transport layer.** Segmentation, cutting a large message into smaller pieces called *segments*, is done by the transport layer.

   **Why it is right:** An application can hand over a very large message, for example a big file. The network cannot send it in one piece. So the transport layer at the sender breaks the message into segments. It adds a header to each segment with the port numbers and, in TCP, a *sequence number* so the receiver knows the correct order. At the receiver, the transport layer uses these sequence numbers to put the segments back together (*reassembly*) before giving the message to the application. In TCP, the size of each segment is limited by the *MSS* (Maximum Segment Size), so that each segment fits inside one IP packet.

   **Why the other options are wrong:**
   - (b) Network layer: it does *fragmentation*, which is a different thing: it cuts an IP packet that is too big for a link's MTU.
   - (c) Data link layer: it does *framing*, wrapping each packet into a frame with a header and trailer.
   - (d) Physical layer: it only turns bits into signals; it does not split messages.

   **Remember for the exam:**

   | Word | Layer | Meaning |
   |---|---|---|
   | Segmentation and reassembly | Transport | Message → segments (sequence numbers) |
   | Fragmentation | Network | Packet → fragments to fit the MTU |
   | Framing | Data link | Packet → frame with header and trailer |
   | Encoding | Physical | Bits → signals |

   - Default MSS for IPv4 is 536 bytes; on Ethernet a typical MSS is 1460 bytes (1500 − 20 IP − 20 TCP).

   </blockquote>
   </details>

46. **What is the full form of OSI?** *[nipu bhai mcq 487]*  
   (a) optical service implementation  
   (b) open service Internet  
   (c) open system interconnection  
   (d) operating system interface

   answer: c — open system interconnection  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) open system interconnection.** OSI stands for *Open Systems Interconnection*. It is a 7-layer reference model made by ISO (the International Organization for Standardization).

   **Why it is right:** "Open system" means any system that follows the same public standards, whatever the maker, so that computers from different companies can talk to each other. "Interconnection" means linking these systems. The OSI model splits the job of network communication into seven layers. Each layer does one clear task and serves the layer above it. Because it is a *reference* model, it is mainly used for teaching, designing and troubleshooting; the real Internet runs on the TCP/IP model.

   **Why the other options are wrong:**
   - (a) optical service implementation: not a real expansion of OSI.
   - (b) open service Internet: not a real expansion of OSI.
   - (d) operating system interface: not a real expansion; OSI is about networks, not operating systems.

   **Remember for the exam:**
   - Developed by ISO; published around 1984 (standard ISO 7498).
   - 7 layers, top to bottom: Application, Presentation, Session, Transport, Network, Data Link, Physical.
   - TCP/IP model has 4 layers (Application, Transport, Internet, Network Access); some books show 5.
   - In TCP/IP, the OSI application, presentation and session layers are merged into one application layer.
   - ISO is the organization, OSI is the model: "ISO made OSI".

   </blockquote>
   </details>

47. **Match List-I with List-II** *[nipu bhai mcq 759]*  
   | List-I | List-II |
   |---|---|
   | A. Transport Layer | P. Logical addressing and routing |
   | B. Network Layer | Q. End-to-end delivery and flow control |
   | C. Data Link Layer | R. Framing and MAC addressing |
   | D. Session Layer | S. Dialog/session management |
   | | A | B | C | D |
   |---|---|---|---|---|
   | (a) | Q | P | R | S |
   | (b) | P | Q | S | R |
   | (c) | R | P | Q | S |
   | (d) | Q | R | P | S |

   (a)   
   (b)   
   (c)   
   (d) 

   answer: a —   

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A-Q, B-P, C-R, D-S.** Transport gives end-to-end delivery and flow control, Network does logical addressing and routing, Data Link does framing and MAC addressing, and Session manages dialogs.

   **Why it is right:** Match each layer with its main job:
   - **A. Transport layer → Q.** It delivers data end-to-end between processes and uses flow control so a fast sender does not flood a slow receiver (TCP sliding window).
   - **B. Network layer → P.** It gives every host a logical address (IP address) and chooses a path through routers (routing).
   - **C. Data Link layer → R.** It wraps packets into frames (*framing*) and uses physical MAC addresses to deliver a frame on one link.
   - **D. Session layer → S.** It opens, maintains and closes sessions and controls who talks when (dialog management).

   So the codes are Q, P, R, S, which is option (a).

   **Why the other options are wrong:**
   - (b) P, Q, S, R: swaps the transport and network jobs, and gives framing to the session layer.
   - (c) R, P, Q, S: gives framing to the transport layer and end-to-end delivery to the data link layer.
   - (d) Q, R, P, S: gives framing to the network layer and routing to the data link layer.

   **Remember for the exam:**

   | Layer | Key words to spot in a matching question |
   |---|---|
   | Application | User services, HTTP, FTP, SMTP, DNS |
   | Presentation | Translation, encryption, compression |
   | Session | Dialog control, synchronization, checkpoints |
   | Transport | End-to-end, ports, segmentation, flow control |
   | Network | IP address, routing, packets |
   | Data Link | Frames, MAC address, error detection (CRC) |
   | Physical | Bits, signals, cables, hubs |

   </blockquote>
   </details>

## Application Layer Protocols (40)

1. **The range of port numbers (16-bit) is** *[nipu bhai mcq clouditorg exam]*  
   (a) 0 to 65535  
   (b) 0 to 255  
   (c) 0 to 1023 only  
   (d) 1 to 32767

   answer: a — 0 to 65535  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 0 to 65535.** A port number is 16 bits long, so it can hold 2^16 = 65,536 different values, from 0 to 65535.

   **Why it is right:** A *port number* tells the transport layer (TCP or UDP) which program on a computer should get the data. The port field in the TCP and UDP header is 16 bits wide. With 16 bits, the smallest value is 0 and the largest is 2^16 − 1 = 65535. So the full range is 0 to 65535.

   **Why the other options are wrong:**
   - (b) 0 to 255: that is the range of an 8-bit number (for example one part of an IPv4 address).
   - (c) 0 to 1023 only: that is just the *well-known* port range, a part of the full range.
   - (d) 1 to 32767: that is the positive range of a 16-bit *signed* number; port numbers are unsigned.

   **Remember for the exam:**

   | Range | Name | Used for |
   |---|---|---|
   | 0 to 1023 | Well-known (system) ports | Standard services (HTTP 80, SSH 22) |
   | 1024 to 49151 | Registered ports | Assigned by IANA to applications |
   | 49152 to 65535 | Dynamic / private (ephemeral) ports | Temporary client ports |

   - Port numbers are managed by IANA (Internet Assigned Numbers Authority).
   - Socket = IP address + port number.

   </blockquote>
   </details>

2. **SSH uses port number** *[nipu bhai mcq clouditorg exam]*  
   (a) 21  
   (b) 23  
   (c) 25  
   (d) 22

   answer: d — 22  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 22.** SSH (Secure Shell) uses TCP port 22.

   **Why it is right:** SSH is a protocol for logging in to a remote computer and running commands on it safely. It *encrypts* everything, including passwords, so nobody on the network can read them. It replaced Telnet, which sends everything, even passwords, as plain text. The well-known port reserved for SSH is 22. Tools that run over SSH, such as SFTP (secure file transfer) and SCP (secure copy), also use port 22.

   **Why the other options are wrong:**
   - (a) 21: FTP control connection.
   - (b) 23: Telnet (remote login without encryption).
   - (c) 25: SMTP (sending email).

   **Remember for the exam:**

   | Port | Protocol | Transport |
   |---|---|---|
   | 20 / 21 | FTP data / FTP control | TCP |
   | 22 | SSH, SFTP, SCP | TCP |
   | 23 | Telnet | TCP |
   | 25 | SMTP | TCP |
   | 53 | DNS | UDP (and TCP) |
   | 67 / 68 | DHCP server / client | UDP |
   | 69 | TFTP | UDP |
   | 80 | HTTP | TCP |
   | 110 | POP3 | TCP |
   | 143 | IMAP | TCP |
   | 161 / 162 | SNMP / SNMP trap | UDP |
   | 443 | HTTPS | TCP |

   </blockquote>
   </details>

3. **DNS is used to** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) give IP addresses automatically  
   (b) encrypt traffic  
   (c) convert a domain name to an IP address  
   (d) filter packets

   answer: c — convert a domain name to an IP address  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) convert a domain name to an IP address.** DNS (Domain Name System) turns a name people can remember, like `www.example.com`, into the IP address computers need, like `93.184.216.34`.

   **Why it is right:** Computers find each other using IP addresses, but people find numbers hard to remember. DNS works like the phone book of the Internet: you give it a name, it gives back the number. DNS is a *distributed database*: no single server holds all names. Instead, root servers, TLD servers (for `.com`, `.bd` and so on) and authoritative servers each hold a part, and a resolver asks them step by step. DNS is an application-layer protocol and mainly uses UDP port 53 (TCP port 53 for large replies and zone transfers).

   **Why the other options are wrong:**
   - (a) give IP addresses automatically: that is the job of DHCP (Dynamic Host Configuration Protocol).
   - (b) encrypt traffic: done by TLS/SSL, IPsec or VPNs, not by DNS.
   - (d) filter packets: done by a firewall.

   **Remember for the exam:**
   - Forward lookup: name → IP (A record for IPv4, AAAA for IPv6).
   - Reverse lookup: IP → name (PTR record).
   - DNS hierarchy: root (.) → top-level domain (.com, .org, .bd) → second-level domain (example.com) → host (www).
   - There are 13 named root server identities (A to M).
   - ARP maps IP → MAC; DNS maps name → IP. Do not mix them up.

   </blockquote>
   </details>

4. **The DNS record that shows the mail server of a domain is** *[nipu bhai mcq clouditorg exam]*  
   (a) A  
   (b) MX  
   (c) NS  
   (d) PTR

   answer: b — MX  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) MX.** The MX (Mail Exchanger) record names the mail server that accepts email for a domain.

   **Why it is right:** When someone sends an email to `user@example.com`, the sender's mail server asks DNS: "Which server receives mail for example.com?" DNS answers with the domain's MX record(s), for example `mail.example.com`. Each MX record also has a *preference* (priority) number; the server with the lowest number is tried first, and the others act as backups. The sender's server then looks up the IP address of that mail server and delivers the email using SMTP.

   **Why the other options are wrong:**
   - (a) A: maps a host name to an IPv4 address; it does not say which server handles mail.
   - (c) NS: names the *authoritative name servers* of a domain (the DNS servers that hold its records).
   - (d) PTR: used for reverse lookup, mapping an IP address back to a name.

   **Remember for the exam:**

   | Record | Purpose |
   |---|---|
   | A | Name → IPv4 address |
   | AAAA | Name → IPv6 address |
   | CNAME | Alias name → real (canonical) name |
   | MX | Mail server of the domain (with priority) |
   | NS | Authoritative name server of the domain |
   | PTR | IP address → name (reverse lookup) |
   | SOA | Start of Authority: main facts about the zone |
   | TXT | Free text (used for SPF, domain verification) |

   </blockquote>
   </details>

5. **The first message sent by a DHCP client is** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) Discover  
   (b) Offer  
   (c) Request  
   (d) Acknowledge

   answer: a — Discover  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Discover.** A DHCP client starts by broadcasting a DHCPDISCOVER message to find any DHCP server on the network.

   **Why it is right:** DHCP (Dynamic Host Configuration Protocol) gives a computer its IP address, subnet mask, default gateway and DNS server automatically. A new computer has no IP address yet and does not know where the server is, so it must *broadcast* (send to everyone on the LAN). The whole exchange has four messages, remembered as **DORA**:
   - Step 1: **Discover** – client broadcasts: "Is there any DHCP server?"
   - Step 2: **Offer** – server replies with an available IP address and settings.
   - Step 3: **Request** – client asks for the offered address (and so tells other servers it has chosen one).
   - Step 4: **Acknowledge (ACK)** – server confirms, and the address is *leased* to the client for a fixed time.

   **Why the other options are wrong:**
   - (b) Offer: the second message, sent by the server, not the client.
   - (c) Request: the third message; the client can only request after it has received an offer.
   - (d) Acknowledge: the last message, sent by the server to confirm.

   **Remember for the exam:**
   - DHCP runs over UDP: server port 67, client port 68.
   - Discover uses source IP 0.0.0.0 and destination 255.255.255.255 (broadcast).
   - Other DHCP messages: DHCPNAK (server refuses), DHCPDECLINE (client says the address is already in use), DHCPRELEASE (client gives the address back), DHCPINFORM.
   - A DHCP relay agent forwards DHCP messages between subnets.
   - DHCP grew out of the older BOOTP protocol.

   </blockquote>
   </details>

6. **The DHCP server listens on UDP port** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 53  
   (b) 68  
   (c) 25  
   (d) 67

   answer: d — 67  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 67.** The DHCP server listens on UDP port 67, and the DHCP client uses UDP port 68.

   **Why it is right:** DHCP uses UDP because the client has no IP address yet and needs quick broadcast messages, not a TCP connection. Two fixed well-known ports are used so both sides know where to listen, even for broadcast replies. The server waits for DHCPDISCOVER and DHCPREQUEST messages on port 67. It sends its DHCPOFFER and DHCPACK replies to port 68, where the client listens. Using a fixed client port (instead of a random one) is needed because the server may have to broadcast its reply, and every client must know which port to listen on.

   **Why the other options are wrong:**
   - (a) 53: DNS.
   - (b) 68: the DHCP *client* port, not the server port.
   - (c) 25: SMTP (email sending), which uses TCP.

   **Remember for the exam:**

   | Service | Port(s) | Transport |
   |---|---|---|
   | DHCP / BOOTP | 67 (server), 68 (client) | UDP |
   | DNS | 53 | UDP (TCP for zone transfer) |
   | TFTP | 69 | UDP |
   | SNMP | 161, 162 (trap) | UDP |
   | NTP | 123 | UDP |
   | SMTP | 25 | TCP |

   - DORA order: Discover → Offer → Request → Acknowledge.

   </blockquote>
   </details>

7. **Which of the following does Domain Name to IP mapping?** *[nipu bhai mcq clouditorg exam]*  
   (a) HTTP  
   (b) SMTP  
   (c) DNS  
   (d) Telnet

   answer: c — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DNS.** DNS (Domain Name System) maps domain names to IP addresses, so you can type a name instead of a number.

   **Why it is right:** Every device on the Internet is reached by its IP address. People prefer names such as `www.google.com`. When you type a name, your computer's DNS resolver asks DNS servers for the matching IP address, and only then does the browser connect to that address. This "name to IP" mapping is exactly the job of DNS. DNS is an application-layer protocol that mainly runs on UDP port 53.

   **Why the other options are wrong:**
   - (a) HTTP: transfers web pages after the IP address is already known; it does no name lookup.
   - (b) SMTP: sends email between mail servers.
   - (d) Telnet: gives remote login (text terminal) on another computer, with no encryption.

   **Remember for the exam:**

   | Protocol | Maps / does |
   |---|---|
   | DNS | Domain name → IP address |
   | ARP | IP address → MAC address |
   | RARP | MAC address → IP address |
   | DHCP | Gives an IP address to a host automatically |
   | NAT | Private IP ↔ public IP |

   - The local `hosts` file was used for name mapping before DNS; DNS replaced it because one file could not scale.
   - DNS was designed by Paul Mockapetris (1983).

   </blockquote>
   </details>

8. **Which of the following does the FTP protocol use?** *[nipu bhai mcq clouditorg exam]*  
   (a) IP  
   (b) TCP  
   (c) UDP  
   (d) SMTP

   answer: b — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) TCP.** FTP (File Transfer Protocol) runs on top of TCP, because a file must arrive complete and in the right order.

   **Why it is right:** When you copy a file, even one missing byte can damage it. TCP is *reliable*: it numbers every byte, waits for acknowledgements, re-sends lost data and puts data back in order. So FTP uses TCP. FTP is special because it opens **two TCP connections**:
   - A *control connection* on port 21, which carries commands (like `USER`, `PASS`, `RETR`) and replies. It stays open for the whole session.
   - A *data connection* on port 20 (in active mode), which carries the actual file. It opens for each file and closes after it.

   Because the commands travel on a different connection from the data, FTP is said to send control information *out-of-band*.

   **Why the other options are wrong:**
   - (a) IP: every Internet protocol uses IP underneath, but the question asks which transport FTP uses; IP alone is not reliable.
   - (c) UDP: unreliable; TFTP (Trivial FTP) uses UDP port 69, not FTP.
   - (d) SMTP: another application protocol (email), not something FTP runs on.

   **Remember for the exam:**

   | Protocol | Transport | Port |
   |---|---|---|
   | FTP | TCP | 20 (data), 21 (control) |
   | TFTP | UDP | 69 |
   | SFTP | TCP (over SSH) | 22 |
   | FTPS | TCP (FTP over TLS) | 990 (implicit) |

   - FTP sends passwords as plain text; SFTP and FTPS encrypt them.
   - Active mode: server connects back from port 20; passive mode: client opens both connections.

   </blockquote>
   </details>

9. **What is the default port number of HTTP?** *[nipu bhai mcq clouditorg exam]*  
   (a) 443  
   (b) 21  
   (c) 25  
   (d) 80

   answer: d — 80  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 80.** The default port of HTTP (HyperText Transfer Protocol) is TCP port 80.

   **Why it is right:** HTTP is the application-layer protocol that browsers use to fetch web pages. When you type `http://example.com` without a port, the browser connects to TCP port 80 on the server by default. The secure version, HTTPS (HTTP over TLS), encrypts the traffic and uses port 443 by default. Port 8080 is a common *alternative* HTTP port, often used by proxies or test servers, but it is not the default.

   **Why the other options are wrong:**
   - (a) 443: default port of HTTPS, not plain HTTP.
   - (b) 21: FTP control connection.
   - (c) 25: SMTP for sending email.

   **Remember for the exam:**

   | Port | Service |
   |---|---|
   | 80 | HTTP |
   | 443 | HTTPS |
   | 8080 | Alternative HTTP (proxy, test servers) |
   | 21 | FTP control |
   | 25 | SMTP |
   | 110 | POP3 |
   | 143 | IMAP |
   | 3389 | RDP (Remote Desktop) |
   | 3306 | MySQL |

   - HTTP is *stateless*: the server does not remember earlier requests; cookies are used to keep state.
   - HTTP/1.1 and HTTP/2 run on TCP; HTTP/3 runs on QUIC over UDP.

   </blockquote>
   </details>

10. **DNS client is called** *[nipu bhai mcq clouditorg exam]*  
   (a) DNS server  
   (b) DNS Name  
   (c) DNS resolver  
   (d) DNS inquirer

   answer: c — DNS resolver  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DNS resolver.** The DNS client is called the *resolver*. It is the part that asks DNS servers for the IP address of a name.

   **Why it is right:** When a program needs an IP address, it calls the resolver (a small library in the operating system, the *stub resolver*). The resolver first checks its local cache. If the answer is not there, it sends a query to a DNS server, usually a *recursive resolver* run by the ISP or by a public service such as 8.8.8.8. That recursive resolver asks the root server, then the TLD server (for example `.com`), and finally the authoritative server, and then returns the IP address to the client. So "resolver" is the standard name for the DNS client side.

   ![DNS lookup: user and browser ask a recursive DNS resolver, which queries the root, TLD and authoritative DNS servers and returns the answer so the browser can reach the website](images/computer-networks-dns-lookup-steps.webp)
   *Figure: How a DNS resolver looks up a name through root, TLD and authoritative servers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) DNS server: the side that *answers* queries, not the client.
   - (b) DNS Name: a domain name itself, such as `www.example.com`, not a program.
   - (d) DNS inquirer: not a real DNS term.

   **Remember for the exam:**
   - Recursive query: "give me the final answer" (client → recursive resolver).
   - Iterative query: "tell me who to ask next" (resolver → root → TLD → authoritative).
   - Answers from the authoritative server are *authoritative*; answers from cache are *non-authoritative*.
   - Each record is kept in cache for its TTL (Time To Live).
   - `nslookup` and `dig` are command-line tools to test DNS.

   </blockquote>
   </details>

11. **Entire hostname can have maximum** *[nipu bhai mcq clouditorg exam]*  
   (a) 511 characters  
   (b) 255 characters  
   (c) 127 characters  
   (d) 31 characters

   answer: b — 255 characters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 255 characters.** RFC 1035 limits a full domain name (hostname) to 255 octets in total, and each label (the part between dots) to 63 octets.

   **Why it is right:** A domain name is made of *labels* separated by dots, for example `www`, `example` and `com` in `www.example.com`. The DNS standard (RFC 1035) sets two limits:
   - Each label: 1 to 63 octets (characters).
   - The whole name: at most 255 octets.

   So among the options, 255 is the standard answer. A small detail: in DNS messages each label is stored with a length byte in front, so the longest name you can actually *type* is 253 characters. Wikipedia gives 253 for the written form, but MCQ books and the RFC use 255.

   **Why the other options are wrong:**
   - (a) 511 characters: twice the real limit; no standard uses it.
   - (c) 127 characters: too small; the DNS tree can be up to 127 levels deep, but that is not the character limit.
   - (d) 31 characters: much too small; even a single label can be 63 characters.

   **Remember for the exam:**
   - Label length: 1 to 63 characters.
   - Full domain name: 255 octets (253 typed characters).
   - Allowed characters (classic hostname rule): letters a–z, digits 0–9 and hyphen; a label cannot start or end with a hyphen.
   - DNS names are not case-sensitive (`EXAMPLE.com` = `example.com`).
   - The root label is empty and is written as a final dot (`www.example.com.`); a name ending with that dot is a *fully qualified domain name* (FQDN).

   </blockquote>
   </details>

12. **Wildcard domain labels begin with** *[nipu bhai mcq clouditorg exam]*  
   (a) .  
   (b) 0

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the printed options.** A wildcard DNS label begins with an asterisk (`*`), as in `*.example.com`. Neither "." nor "0" is correct.

   **Why it is right:** A *wildcard DNS record* is a record that matches any name that does not have its own record. For example, a record for `*.example.com` will answer for `abc.example.com`, `shop.example.com` and so on, if those names are not defined separately. The rules are:
   - The wildcard label is a single asterisk `*`.
   - It must be the leftmost label of the name.
   - An asterisk anywhere else (for example `abc.*.example.com` or `*abc.example.com`) is treated as a plain character, not as a wildcard.

   The standard MCQ for this question has the options @, *, &, # and its answer is `*`. Here the options were printed wrongly, so no option is correct.

   **Why the printed options are wrong:**
   - (a) `.`: the dot is the *separator* between labels (and the name of the root), not the start of a wildcard label.
   - (b) `0`: a digit is just a normal character in a label; it has no wildcard meaning.

   **Remember for the exam:**
   - Wildcard symbol in DNS: `*` (leftmost label only), e.g. `*.example.com`.
   - Wildcard SSL/TLS certificates use the same form: `*.example.com` covers one level of sub-domain.
   - `@` in a zone file means the zone's own name (the "origin"), e.g. `@ IN MX 10 mail.example.com.`
   - Each label: up to 63 characters; full name: up to 255 octets.

   </blockquote>
   </details>

13. **Correct statement about IRC** *[nipu bhai mcq clouditorg exam]*  
   (a) sends messages in virtual time  
   (b) it is an application layer protocol  
   (c) works on proxy model  
   (d) all of these

   answer: b — it is an application layer protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) it is an application layer protocol.** IRC (Internet Relay Chat) is an application-layer protocol for text chat in real time.

   **Why it is right:** IRC was created in 1988 by Jarkko Oikarinen in Finland. Users run an IRC *client* program and connect to an IRC *server*. They join *channels* (group chat rooms whose names start with `#`) or send private messages. Messages are passed on (relayed) from server to server, so users on different servers can talk to each other. IRC runs over TCP, usually on port 6667 (or 6697 with TLS encryption). Like HTTP or SMTP, it sits at the top of the TCP/IP stack, so it is an application-layer protocol.

   **Why the other options are wrong:**
   - (a) sends messages in virtual time: IRC sends messages in *real time* (as they are typed); "virtual time" is not a property of IRC.
   - (c) works on proxy model: IRC uses the *client-server* model, with servers linked in a spanning-tree network, not a proxy model.
   - (d) all of these: wrong, because (a) and (c) are false.

   **Remember for the exam:**
   - IRC: application layer, TCP, port 6667 (6697 for TLS), client-server, real-time text chat.
   - Channel names start with `#`; commands start with `/` (e.g. `/join`, `/nick`).
   - DCC (Direct Client-to-Client) lets two IRC users chat or send files directly.
   - Other chat protocols: XMPP (Jabber, port 5222), SIP for voice/video calls (port 5060).

   </blockquote>
   </details>

14. **With electronic mail you can do which of the following?** *[nipu bhai mcq 474]*  
   1. Send and read mail
   2. Delete, reply to, or forward
   3. Delete someone else's mail
   4. Can't say

   (a) Only 1  
   (b) 1 and 3  
   (c) 1 and 2  
   (d) All of these

   answer: c — 1 and 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 and 2.** With e-mail you can send and read your own mail, and you can delete, reply to or forward it. You cannot delete mail that sits in another person's mailbox.

   **Why it is right:** E-mail (electronic mail) is a service that moves messages from one user's mailbox to another user's mailbox over a network. Each user owns a private *mailbox* on a mail server, protected by a username and password. Your mail program (called a *user agent*, such as Outlook or Gmail) lets you work only on the messages inside your own mailbox: compose and send, read, reply, forward and delete.

   **Why the other options are wrong:**
   - (a) Only 1 - incomplete; delete, reply and forward (statement 2) are also normal e-mail actions.
   - (b) 1 and 3 - statement 3 is false. Another person's mailbox is private; you have no right to delete mail there.
   - (d) All of these - includes the false statement 3 and the meaningless "Can't say".

   **Remember for the exam:**
   - User agent (UA) = the program the user works with (Outlook, Thunderbird, Gmail web page).
   - SMTP = sends/pushes mail to the receiver's mail server (port 25, 587 for submission).
   - POP3 = downloads mail to the client, usually removes it from the server (port 110).
   - IMAP = reads mail while keeping it on the server, supports folders (port 143).
   - MIME = lets e-mail carry attachments such as images, audio and video.
   - Common actions in a mail client: Compose, Send, Reply, Reply All, Forward, Delete, Attach.

   </blockquote>
   </details>

15. **Which protocol is a signaling communication protocol used for controlling multimedia communication sessions?** *[nipu bhai mcq 490]*  
   (a) session initiation protocol  
   (b) session modelling protocol  
   (c) session maintenance protocol  
   (d) resource reservation protocol

   answer: a — session initiation protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) session initiation protocol.** SIP (Session Initiation Protocol) is the signaling protocol that starts, changes and ends real-time multimedia sessions such as voice and video calls.

   **Why it is right:** *Signaling* means exchanging control messages that set up and manage a call, not carrying the voice or video itself. SIP sends text messages such as INVITE (start a call), ACK (confirm), BYE (end a call) and REGISTER (tell the server where a user is). Once the call is set up, the actual audio and video travel using RTP (Real-time Transport Protocol), and the media details (codecs, ports) are described with SDP (Session Description Protocol). SIP is an application layer protocol and can run over UDP, TCP or TLS.

   **Why the other options are wrong:**
   - (b) session modelling protocol - no such standard protocol.
   - (c) session maintenance protocol - no such standard protocol.
   - (d) resource reservation protocol - RSVP reserves bandwidth along a path for quality of service; it does not set up or control calls.

   **Remember for the exam:**

   | Protocol | Job |
   |---|---|
   | SIP | sets up, modifies and ends multimedia sessions (VoIP signaling) |
   | H.323 | older ITU standard for the same job |
   | RTP | carries the real-time audio/video |
   | RTCP | reports quality/statistics for RTP streams |
   | SDP | describes the media of a session |

   - SIP ports: 5060 (plain), 5061 (over TLS).
   - SIP is text-based and looks like HTTP (requests and response codes like 200 OK).

   </blockquote>
   </details>

16. **Pick the odd one out.** *[nipu bhai mcq 491]*  
   (a) File transfer  
   (b) File download  
   (c) E-mail  
   (d) Interactive games

   answer: d — Interactive games  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Interactive games.** File transfer, file download and e-mail are data services that need every bit delivered but can wait; interactive games are *time-sensitive* and can tolerate a little data loss.

   **Why it is right:** Network applications can be grouped by what they need from the network:
   - *Data loss*: can the app accept some lost data?
   - *Timing*: does the app need replies within a few milliseconds?
   - *Throughput*: does it need a fixed minimum speed?

   File transfer, file download and e-mail need **no data loss** (one wrong byte breaks a file), but they are **not time-sensitive** and are **elastic** (they work with whatever speed is available). An interactive game is the opposite: it is **loss-tolerant** and **time-sensitive**, because a late move is useless, roughly within 100 ms. So the game is the odd one out.

   **Why the other options are wrong:**
   - (a) File transfer, (b) File download, (c) E-mail - all three belong to the same group: reliable, delay-tolerant data transfer, usually over TCP.

   **Remember for the exam:**

   | Application | Data loss | Throughput | Time-sensitive |
   |---|---|---|---|
   | File transfer / download | no loss | elastic | no |
   | E-mail | no loss | elastic | no |
   | Web pages | no loss | elastic | no |
   | Real-time audio/video | loss-tolerant | needs minimum | yes (100s of ms) |
   | Stored audio/video | loss-tolerant | needs minimum | yes (few seconds) |
   | Interactive games | loss-tolerant | a few kbps | yes (about 100 ms) |

   </blockquote>
   </details>

17. **Application layer protocol defines ________** *[nipu bhai mcq 491]*  
   (a) types of messages exchanged  
   (b) message format, syntax and semantics  
   (c) rules for when and how processes send and respond to messages  
   (d) all of the mentioned

   answer: d — all of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the mentioned.** An application layer protocol defines the types of messages, their format (syntax and meaning) and the rules for when and how processes send and respond to them.

   **Why it is right:** Two programs on different computers (for example, a browser and a web server) can talk only if they follow the same rules. An application layer protocol writes those rules down. It defines:
   - **Types of messages** - for example, request messages and response messages in HTTP.
   - **Syntax** - the fields in each message and how they are laid out.
   - **Semantics** - what each field means, such as what a status code 404 means.
   - **Rules** - when a process should send a message and how it should reply.

   Option (a), (b) and (c) are each one part of this definition, so the full answer is (d).

   **Why the other options are wrong:**
   - (a), (b), (c) - each is correct, but each alone is incomplete.

   **Remember for the exam:**
   - Application layer = layer 7 of OSI, the top layer of TCP/IP; closest to the user.
   - *Open* protocols are public standards in RFCs (HTTP, SMTP, DNS); *proprietary* ones are owned by a company (for example, old Skype).
   - Common application layer protocols and ports: HTTP 80, HTTPS 443, FTP 20/21, SMTP 25, DNS 53, Telnet 23, SSH 22, POP3 110, IMAP 143, SNMP 161/162, DHCP 67/68.
   - An application layer protocol runs on end hosts only, not on routers.

   </blockquote>
   </details>

18. **Which one of the following is not an application layer protocol?** *[nipu bhai mcq 491]*  
   (a) media gateway protocol  
   (b) dynamic host configuration protocol  
   (c) resource reservation protocol  
   (d) session initiation protocol

   answer: c — resource reservation protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) resource reservation protocol.** RSVP (Resource Reservation Protocol) is not an application layer protocol; it works below the application layer to reserve network resources for quality of service (QoS).

   **Why it is right:** RSVP lets a receiver ask every router on a path to keep aside bandwidth and buffer space for a data flow, such as a video stream. It is part of the *Integrated Services* (IntServ) model of QoS. It does not carry user data and does not offer a service to the user directly. Wikipedia lists RSVP as a transport layer protocol, while its RFC (RFC 2205) calls it an Internet control protocol like ICMP. Either way, it is not an application layer protocol. The other three options all are.

   **Why the other options are wrong:**
   - (a) media gateway protocol (MGCP) - an application layer signaling protocol that controls VoIP media gateways.
   - (b) dynamic host configuration protocol (DHCP) - an application layer protocol that gives IP addresses to hosts; uses UDP ports 67/68.
   - (d) session initiation protocol (SIP) - an application layer protocol that sets up voice/video calls.

   **Remember for the exam:**

   | Protocol | Layer (TCP/IP) |
   |---|---|
   | DHCP, DNS, SIP, MGCP, SNMP, HTTP, FTP, SMTP | Application |
   | TCP, UDP, SCTP, (RSVP per Wikipedia) | Transport |
   | IP, ICMP, IGMP, ARP* | Network / Internet |

   - *ARP is usually placed between the network and data link layers.
   - IntServ uses RSVP (per-flow reservation); DiffServ marks packets with DSCP instead.

   </blockquote>
   </details>

19. **Which of the following is an application layer service?** *[nipu bhai mcq 491]*  
   (a) Network virtual terminal  
   (b) File transfer, access, and management  
   (c) Mail service  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Network virtual terminal, file transfer/access/management and mail service are all classic services of the application layer.

   **Why it is right:** The application layer is the layer that gives network services directly to the user. Textbooks (Forouzan) list these standard services:
   - **Network virtual terminal (NVT)** - a software version of a terminal that lets you log in to a remote computer as if you were sitting at it (Telnet uses NVT).
   - **File transfer, access and management (FTAM)** - lets a user copy, read, change and manage files that are stored on a remote computer.
   - **Mail service** - sending, forwarding and storing e-mail.
   - **Directory services** - access to distributed databases of information about objects and services (for example, X.500 / LDAP).

   So all three options given are application layer services.

   **Why the other options are wrong:**
   - (a), (b), (c) - each one is a correct service, but picking only one leaves out the others.

   **Remember for the exam:**

   | OSI layer | Main job |
   |---|---|
   | Application (7) | user services: NVT, FTAM, mail, directory |
   | Presentation (6) | translation, encryption, compression |
   | Session (5) | dialog control, synchronization (checkpoints) |
   | Transport (4) | process-to-process delivery, segmentation, flow/error control |

   - Telnet is the standard example of a virtual terminal service; FTP is the standard example of file transfer.

   </blockquote>
   </details>

20. **Which of the following protocol is used for transferring electronic mail messages from one machine to another?** *[nipu bhai mcq 448]*  
   (a) FTP  
   (b) SNMP  
   (c) SMTP  
   (d) RPC

   answer: c — SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) SMTP.** SMTP (Simple Mail Transfer Protocol) is the protocol that carries e-mail messages from one machine to another, from the sender's client to its mail server and between mail servers.

   **Why it is right:** SMTP is a *push* protocol: the sending side opens a TCP connection and pushes the message to the receiving server. The client and server talk with simple text commands such as HELO (greeting), MAIL FROM (sender), RCPT TO (recipient), DATA (the message body) and QUIT (close). SMTP uses TCP port 25 between servers and port 587 when a user's mail program submits a message. SMTP only *sends*. The receiver reads mail from its server with a *pull* protocol, POP3 or IMAP.

   **Why the other options are wrong:**
   - (a) FTP - File Transfer Protocol; copies files between hosts, not mail.
   - (b) SNMP - Simple Network Management Protocol; monitors and manages network devices.
   - (d) RPC - Remote Procedure Call; lets a program run a procedure on another computer.

   **Remember for the exam:**

   | Protocol | Job | Port |
   |---|---|---|
   | SMTP | send / relay mail (push) | 25, 587 (465 for SMTPS) |
   | POP3 | download mail, usually deletes from server | 110 (995 secure) |
   | IMAP | read mail on server, folders, many devices | 143 (993 secure) |
   | MIME | adds attachments (images, audio) to mail | - |

   - SMTP carries only 7-bit ASCII text, so MIME encodes binary attachments (Base64) first.

   </blockquote>
   </details>

21. **Consider the three commands: PROMPT, HEAD and RCPT. Which of the following options indicate a correct association of these commands with protocols where these are used?** *[nipu bhai mcq 473]*  
   (a) HTTP, SMTP, FTP  
   (b) FTP, HTTP, SMTP  
   (c) HTTP, FTP, SMTP  
   (d) SMTP, HTTP, FTP

   answer: b — FTP, HTTP, SMTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) FTP, HTTP, SMTP.** PROMPT is an FTP client command, HEAD is an HTTP request method and RCPT is an SMTP command. (GATE IT 2005)

   **Why it is right:**
   - **PROMPT (FTP)** - in the command-line FTP client, `prompt` turns off the yes/no question asked for each file during `mget` (get many files) or `mput` (put many files).
   - **HEAD (HTTP)** - an HTTP method that asks for only the *headers* of a page, not the body. It is used to check things like the size, type or last-modified date of a page without downloading it.
   - **RCPT (SMTP)** - short for `RCPT TO`, which tells the mail server who the *recipient* of the message is.

   **Why the other options are wrong:**
   - (a) HTTP, SMTP, FTP - PROMPT is not HTTP, HEAD is not SMTP, RCPT is not FTP.
   - (c) HTTP, FTP, SMTP - PROMPT is not an HTTP method; HEAD is not an FTP command.
   - (d) SMTP, HTTP, FTP - PROMPT is not SMTP; RCPT is not FTP.

   **Remember for the exam:**

   | Protocol | Typical commands / methods |
   |---|---|
   | SMTP | HELO/EHLO, MAIL FROM, RCPT TO, DATA, QUIT |
   | FTP | USER, PASS, PORT, PASV, RETR, STOR, LIST, (client: get, put, mget, mput, prompt) |
   | HTTP | GET, HEAD, POST, PUT, DELETE, OPTIONS, TRACE |
   | POP3 | USER, PASS, LIST, RETR, DELE, QUIT |

   </blockquote>
   </details>

22. **HELO and PORT, respectively, are commands from the protocols** *[nipu bhai mcq 474]*  
   (a) FTP and HTTP  
   (b) TELNET and POP3  
   (c) HTTP and TELNET  
   (d) SMTP and FTP

   answer: d — SMTP and FTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) SMTP and FTP.** HELO is the greeting command of SMTP, and PORT is the FTP command that tells the server where to open the data connection. (GATE IT 2006)

   **Why it is right:**
   - **HELO (SMTP)** - the first command an SMTP client sends after connecting. It says "hello" and gives the client's domain name, so the mail server knows who is talking. Its newer form is **EHLO** (Extended HELO), used by ESMTP.
   - **PORT (FTP)** - FTP uses two connections: a *control* connection on port 21 for commands and a separate *data* connection for files. In **active mode**, the client sends `PORT` with its IP address and a port number, and the server connects back to that port (from its port 20) to send data.

   **Why the other options are wrong:**
   - (a) FTP and HTTP - HELO is not an FTP command; PORT is not an HTTP method.
   - (b) TELNET and POP3 - neither protocol uses HELO or PORT.
   - (c) HTTP and TELNET - HELO is not HTTP; PORT is not a Telnet command.

   **Remember for the exam:**
   - FTP active mode: client sends PORT, server connects from port 20.
   - FTP passive mode: client sends PASV, server gives a port and the client connects to it (works better through firewalls).
   - FTP is *out-of-band* (control and data on separate connections); HTTP and SMTP are *in-band*.
   - SMTP command order: HELO/EHLO, MAIL FROM, RCPT TO, DATA, QUIT.

   </blockquote>
   </details>

23. **Which of the following TCP/IP protocol is used for the file transfer with minimal capability and minimal overhead?** *[nipu bhai mcq 474]*  
   (a) RARP  
   (b) FTP  
   (c) TFTP  
   (d) TELNET

   answer: c — TFTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) TFTP.** TFTP (Trivial File Transfer Protocol) is the simple, low-overhead file transfer protocol: it runs over UDP and has no login and no directory listing.

   **Why it is right:** "Trivial" means very simple. TFTP can only read a file from a server or write a file to it. It uses **UDP port 69**, not TCP, so there is no connection set-up. It sends the file in blocks of 512 bytes and waits for an acknowledgement (ACK) for each block before sending the next one - this simple stop-and-wait scheme gives just enough reliability. Because it is so small, it is used where memory is limited, such as booting diskless workstations, network booting (PXE) and loading firmware or configuration files onto routers and switches.

   **Why the other options are wrong:**
   - (a) RARP - Reverse ARP; finds an IP address from a MAC address. It does not transfer files.
   - (b) FTP - transfers files, but it is full-featured (login, directory listing, two TCP connections), so it is not minimal.
   - (d) TELNET - remote login to another computer, not file transfer.

   **Remember for the exam:**

   | Feature | FTP | TFTP |
   |---|---|---|
   | Transport | TCP | UDP |
   | Port | 20 (data), 21 (control) | 69 |
   | Authentication (login) | yes | no |
   | Directory listing | yes | no |
   | Overhead | higher | minimal |
   | Typical use | general file transfer | boot files, router configs |

   </blockquote>
   </details>

24. **Which of the following protocol is used for remote terminal connection service?** *[nipu bhai mcq 474]*  
   (a) TELNET  
   (b) FTP  
   (c) RARP  
   (d) UDP

   answer: a — TELNET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) TELNET.** TELNET (Teletype Network) gives a remote terminal connection: you type commands on your computer and they run on a distant computer.

   **Why it is right:** A *terminal* is the keyboard-and-screen interface used to give commands to a computer. TELNET makes your local screen act as a terminal of a remote machine. It is a client-server protocol that runs on **TCP port 23**. To work with many types of computers, TELNET uses a common format called the *Network Virtual Terminal (NVT)*: the client turns your keystrokes into NVT characters, and the server turns them back into the form the remote system understands.

   **Why the other options are wrong:**
   - (b) FTP - copies files between hosts; it does not give an interactive terminal.
   - (c) RARP - Reverse ARP; maps a MAC address to an IP address.
   - (d) UDP - a transport layer protocol; it carries data for other protocols but is not a remote login service.

   **Remember for the exam:**
   - TELNET sends everything, including passwords, as plain text, so it is insecure.
   - SSH (Secure Shell, TCP port 22) is the secure, encrypted replacement for TELNET.
   - rlogin is an older Unix remote login tool (port 513).
   - Remote desktop with a graphical screen: RDP (port 3389), VNC (port 5900).

   </blockquote>
   </details>

25. **Identify the correct sequence in which the following packets are transmitted on the network by a host when a browser requests a webpage from a remote server, assuming that the host has just been restarted.** *[nipu bhai mcq 474]*  
   (a) HTTP GET request, DNS query, TCP SYN  
   (b) DNS query, HTTP GET request, TCP SYN  
   (c) DNS query, TCP SYN, HTTP GET request  
   (d) TCP SYN, DNS query, HTTP GET request

   answer: c — DNS query, TCP SYN, HTTP GET request  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DNS query, TCP SYN, HTTP GET request.** The host must first learn the server's IP address (DNS), then open a TCP connection (SYN), and only then send the HTTP GET. (GATE CS 2016)

   **Why it is right:** Follow what a just-restarted host must do when you type a web address:
   - Step 1: **DNS query.** Its DNS cache is empty after the restart, so it does not know the server's IP address. It sends a DNS query (over UDP port 53) to turn the name into an IP address.
   - Step 2: **TCP SYN.** HTTP runs over TCP, so the browser must open a TCP connection using the *three-way handshake*: client sends SYN, server replies SYN-ACK, client sends ACK.
   - Step 3: **HTTP GET request.** Only on the open TCP connection can the browser send `GET /page HTTP/1.1` to ask for the page.

   (Before the DNS query the host may also send an ARP request to find its gateway's MAC address, but ARP is not among the options.)

   **Why the other options are wrong:**
   - (a) HTTP GET first - impossible; there is no IP address and no TCP connection yet.
   - (b) GET before SYN - HTTP data cannot be sent before the TCP connection exists.
   - (d) SYN before DNS - SYN needs the server's IP address, which only DNS gives.

   **Remember for the exam:**
   - Full order: ARP (for gateway MAC) - DNS query/response - TCP SYN, SYN-ACK, ACK - HTTP GET - HTTP response - TCP FIN to close.
   - DNS normally uses UDP 53 (TCP 53 for zone transfers and large replies).
   - HTTP 80, HTTPS 443; HTTPS adds a TLS handshake after the TCP handshake and before the GET.

   </blockquote>
   </details>

26. **Which of the following is/are true?** *[nipu bhai mcq 478], [nipu bhai mcq 467]*  
   (a) ARP Protocol is use to find MAC address corresponding to IP address of Host.  
   (b) The exist dedicated RARP server for Every host.  
   (c) DHCP Protocol use only one centralized DHCP Server  
   (d) Boot Protocol is an application layer Protocol.

   answer: a, d — ARP Protocol is use to find MAC address corresponding to IP address of Host.; Boot Protocol is an application layer Protocol.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) and (d).** ARP finds the MAC address that matches a known IP address, and BOOTP is an application layer protocol. Statements (b) and (c) are false.

   **Why it is right:**
   - **(a) True.** ARP (Address Resolution Protocol) broadcasts "Who has IP X?" on the local network, and the owner replies with its MAC (hardware) address. So ARP maps IP address to MAC address.
   - **(d) True.** BOOTP (Bootstrap Protocol) gives a booting machine its IP address and boot information. Its messages travel inside UDP datagrams (server port 67, client port 68), so it is an application layer protocol. DHCP is its newer extension and uses the same ports.

   **Why the other options are wrong:**
   - (b) False - there is no RARP server for every host. A RARP server serves all hosts of its network segment. RARP's real weakness is that it works at the link layer, so one RARP server is needed on **each physical network (subnet)**, not each host. This is why BOOTP replaced it.
   - (c) False - DHCP does not have to use one central server. A network may run several DHCP servers (for backup or split address pools), and *DHCP relay agents* forward requests to servers on other subnets.

   **Remember for the exam:**

   | Protocol | Maps / gives | Layer |
   |---|---|---|
   | ARP | IP to MAC | network / link |
   | RARP | MAC to IP (obsolete) | link |
   | BOOTP | IP + boot info, static table | application (UDP 67/68) |
   | DHCP | IP + mask + gateway + DNS, dynamic lease | application (UDP 67/68) |

   - DHCP steps: Discover, Offer, Request, Acknowledge (DORA).

   </blockquote>
   </details>

27. **Which of the following is/are stateless Application layer protocol.** *[nipu bhai mcq 478]*  
   (a) HTTP  
   (b) TCP  
   (c) FTP  
   (d) DNS

   answer: a, d — HTTP; DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) HTTP and (d) DNS.** Both are stateless application layer protocols: the server answers each request on its own and keeps no memory of earlier requests.

   **Why it is right:** A protocol is **stateless** when the server does not store any information (state) about the client between requests. Every request carries all the information needed to answer it.
   - **HTTP** - the web server treats each request separately. It does not remember that you visited a page a second ago. Websites add memory with *cookies* and *sessions* on top of HTTP.
   - **DNS** - a client asks "What is the IP of this name?" and the server answers. One query, one reply, nothing kept about the client.

   A **stateful** protocol keeps a session. **FTP** is stateful: after you log in, the server remembers your user name and your current directory until you quit.

   **Why the other options are wrong:**
   - (b) TCP - stateful (it tracks sequence numbers and connection state), and it is a **transport** layer protocol, not an application layer one.
   - (c) FTP - an application layer protocol, but stateful: it keeps login and working-directory state for the whole session.

   **Remember for the exam:**

   | Stateless | Stateful |
   |---|---|
   | HTTP, DNS, UDP, IP | FTP, Telnet, TCP, POP3, SMTP session |
   | no session memory on server | server keeps session info |
   | easier to scale and recover from crashes | can resume, but server uses memory per client |

   - GATE CS 2016 asked the reverse: FTP and POP3 are stateful application layer protocols.

   </blockquote>
   </details>

28. **Which of the following allows you to connect and login to a remote computer?** *[nipu bhai mcq 490]*  
   (a) SMTP  
   (b) HTTP  
   (c) FTP  
   (d) Telnet

   answer: d — Telnet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Telnet.** Telnet lets you connect to a remote computer, log in with a user name and password, and then use its command line as if you were sitting at it.

   **Why it is right:** Telnet is a client-server application layer protocol that runs over **TCP port 23**. The Telnet client on your machine connects to the Telnet server on the remote machine. The server asks for your login name and password, and after that every command you type is carried to the remote computer and its output is sent back to your screen. This is called *remote login*.

   **Why the other options are wrong:**
   - (a) SMTP - sends e-mail between mail servers; no login session.
   - (b) HTTP - fetches web pages; it is not an interactive remote login.
   - (c) FTP - you do log in to an FTP server, but only to transfer files; you cannot run commands on the remote computer.

   **Remember for the exam:**
   - **Local login**: you log in to the computer in front of you. **Remote login**: you log in to a computer over the network (Telnet, SSH).
   - Telnet sends data, including the password, as **plain text**; SSH (port 22) encrypts it and has replaced Telnet.
   - Telnet uses the Network Virtual Terminal (NVT) so that different kinds of computers can understand each other's keystrokes.
   - Telnet is also used to test whether a TCP port is open, for example `telnet mail.example.com 25`.

   </blockquote>
   </details>

29. **Which is not a application layer protocol?** *[nipu bhai mcq 490]*  
   (a) HTTP  
   (b) SMTP  
   (c) FTP  
   (d) TCP

   answer: d — TCP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) TCP.** TCP (Transmission Control Protocol) is a transport layer protocol, not an application layer protocol.

   **Why it is right:** The *transport layer* gives process-to-process delivery: it carries data between two programs on two hosts. TCP does this reliably - it sets up a connection, numbers the bytes, resends lost data and controls the sending speed. Application layer protocols such as HTTP, SMTP and FTP do not do this themselves; they *use* TCP underneath them to move their messages.

   **Why the other options are wrong:**
   - (a) HTTP - application layer; transfers web pages (port 80).
   - (b) SMTP - application layer; sends e-mail (port 25).
   - (c) FTP - application layer; transfers files (ports 20/21).

   **Remember for the exam:**

   | Layer (TCP/IP) | Protocols |
   |---|---|
   | Application | HTTP, HTTPS, FTP, SMTP, POP3, IMAP, DNS, DHCP, Telnet, SSH, SNMP |
   | Transport | TCP, UDP, SCTP |
   | Internet (Network) | IP, ICMP, IGMP |
   | Network access (Link) | Ethernet, Wi-Fi, PPP, (ARP) |

   - Over TCP: HTTP, FTP, SMTP, Telnet, SSH, POP3, IMAP.
   - Over UDP: DNS queries, DHCP, TFTP, SNMP, RIP.

   </blockquote>
   </details>

30. **Which one of the following allows a user at one site to establish a connection to another site and then pass keystrokes from local host to remote host?** *[nipu bhai mcq 491]*  
   (a) HTTP  
   (b) FTP  
   (c) Telnet  
   (d) TCP

   answer: c — Telnet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Telnet.** Telnet lets a user at one site connect to a remote site and then passes every keystroke from the local host to the remote host.

   **Why it is right:** In a Telnet session the remote computer does the work and your computer only acts as its keyboard and screen. The figure shows the path of one keystroke:
   - The local terminal driver gives the keystroke to the **Telnet client**.
   - The client turns it into a standard form called **NVT** (Network Virtual Terminal) characters and sends it over TCP/IP (port 23).
   - The **Telnet server** on the remote host turns the NVT characters back into local characters.
   - It hands them to a **pseudo-terminal driver**, which feeds them to the remote program as if they were typed there. The output travels back the same way.

   ![Telnet remote login: keystrokes go from the local terminal to the Telnet client, across the network in NVT form, to the Telnet server and a pseudo terminal driver on the remote host](images/computer-networks-telnet-remote-login.png)
   *Figure: Remote login with Telnet. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) HTTP - a browser asks for web pages; it does not pass keystrokes to a remote shell.
   - (b) FTP - transfers whole files, not individual keystrokes.
   - (d) TCP - the transport protocol Telnet runs on; it is not the remote-login service itself.

   **Remember for the exam:**
   - Telnet: TCP port 23, plain text, uses NVT; SSH: TCP port 22, encrypted.
   - Telnet control commands start with the byte **IAC** (Interpret As Command, value 255).
   - Telnet can work in character-at-a-time mode or line mode.

   </blockquote>
   </details>

31. **Which one of the following protocol delivers/stores mail to reciever server?** *[nipu bhai mcq 491]*  
   (a) simple mail transfer protocol  
   (b) post office protocol  
   (c) internet mail access protocol  
   (d) hypertext transfer protocol

   answer: a — simple mail transfer protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) simple mail transfer protocol.** SMTP pushes the mail from the sender's side and delivers it to the receiver's mail server, where it is stored in the receiver's mailbox.

   **Why it is right:** E-mail delivery has two separate stages:
   - **Push stage (SMTP):** the sender's mail program hands the message to its mail server, and that server opens a TCP connection (port 25) to the receiver's mail server and pushes the message across. Programs that do this are called *Message Transfer Agents* (MTAs). The message is stored in the receiver's mailbox on that server.
   - **Pull stage (POP3/IMAP):** later, the receiver's mail program fetches the message from its server. Programs that do this are called *Message Access Agents* (MAAs).

   So the protocol that *delivers and stores* the mail on the receiver's server is SMTP.

   ![SMTP model: the sender's user agent passes mail to an MTA client, which sends it across the Internet to the receiver's MTA server; the receiver later fetches it through an MAA server](images/computer-networks-smtp-mail-transfer-model.webp)
   *Figure: SMTP mail transfer with MTA and MAA. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) post office protocol (POP3) - the receiver uses it to *download* mail from its server; it does not deliver mail to the server.
   - (c) internet mail access protocol (IMAP) - also a *retrieval* protocol; it reads mail that is already on the server.
   - (d) hypertext transfer protocol - transfers web pages (webmail uses it between browser and server, but server-to-server delivery is still SMTP).

   **Remember for the exam:**
   - SMTP = push protocol; POP3 and IMAP = pull protocols.
   - Ports: SMTP 25/587, POP3 110, IMAP 143.
   - POP3 normally deletes mail from the server after download; IMAP keeps it on the server.

   </blockquote>
   </details>

32. **Which one of the following is an internet standard protocol for managing devices on IP network?** *[nipu bhai mcq 491]*  
   (a) dynamic host configuration protocol  
   (b) simple network management protocol  
   (c) internet message access protocol  
   (d) media gateway protocol

   answer: b — simple network management protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) simple network management protocol.** SNMP is the Internet standard protocol for monitoring and managing devices such as routers, switches, servers and printers on an IP network.

   **Why it is right:** SNMP has three main parts:
   - **SNMP manager** (Network Management Station, NMS) - the central computer that asks devices for information and can change their settings.
   - **SNMP agent** - a small program that runs on each managed device and answers the manager.
   - **MIB** (Management Information Base) - the list of values the agent keeps about the device, such as interface status or CPU load. Each value has an ID called an *OID*.

   SNMP is an application layer protocol. Its messages travel over **UDP**: the manager sends requests to the agent on port **161**, and the agent sends alerts called *traps* to the manager on port **162**.

   ![SNMP architecture: SNMP manager software and NMS on one side, agent devices with SNMP agent software and MIB database on the other, exchanging commands and responses over the network](images/computer-networks-snmp-architecture.jpg)
   *Figure: SNMP architecture. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) dynamic host configuration protocol - gives IP addresses to hosts; it does not manage devices.
   - (c) internet message access protocol - reads e-mail stored on a mail server.
   - (d) media gateway protocol - controls VoIP media gateways.

   **Remember for the exam:**
   - SNMP messages (PDUs): GetRequest, GetNextRequest, GetBulkRequest (v2), SetRequest, Response, Trap, InformRequest (v2).
   - SNMPv1 and v2c use plain-text *community strings*; SNMPv3 adds authentication and encryption.
   - SNMP uses SMI (rules for naming objects) and MIB (the objects themselves).

   </blockquote>
   </details>

33. **SNMP is the framework for managing devices in an internet using the ________** *[nipu bhai mcq 492]*  
   (a) TCP/IP protocol  
   (b) UDP  
   (c) SMTP  
   (d) None

   answer: a — TCP/IP protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) TCP/IP protocol.** SNMP is the framework for managing devices in an internet that uses the TCP/IP protocol suite.

   **Why it is right:** This is the textbook definition (Forouzan): SNMP lets a few *manager* stations control many *agents* (routers, switches, hosts) in a network built on the **TCP/IP protocol suite**. SNMP itself is an application layer protocol inside that suite. Because the manager and agents are ordinary TCP/IP hosts, SNMP can manage devices from different makers running on different physical networks.

   **Why the other options are wrong:**
   - (b) UDP - SNMP messages are *carried* by UDP (ports 161 and 162), but UDP is only the transport it uses, not the protocol suite whose devices it manages. The question asks about the framework, so the full suite (TCP/IP) is the expected answer.
   - (c) SMTP - the e-mail sending protocol; it has nothing to do with network management.
   - (d) None - wrong, because (a) is correct.

   **Remember for the exam:**
   - Management framework = **SMI** (Structure of Management Information: names and data types) + **MIB** (Management Information Base: the objects) + **SNMP** (the protocol that reads and writes them).
   - Manager to agent: UDP port 161; agent to manager (trap): UDP port 162.
   - SNMP is in the application layer of TCP/IP.
   - Versions: v1 (basic), v2c (adds GetBulk, Inform), v3 (adds security).

   </blockquote>
   </details>

34. **Which protocol resolves domain name into IP address?** *[nipu bhai mcq 765]*  
   (a) ARP  
   (b) DHCP  
   (c) DNS  
   (d) ICMP

   answer: c — DNS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) DNS.** DNS (Domain Name System) turns a domain name such as `google.com` into the IP address of the server, for example `142.250.x.x`.

   **Why it is right:** People remember names; computers send packets to IP addresses. DNS is the Internet's "phone book" that links the two. When you open a website, your computer sends a DNS query (normally over UDP port 53) to a DNS server and gets back the IP address of that name. Only then can it connect to the server.

   **Why the other options are wrong:**
   - (a) ARP - Address Resolution Protocol; finds the **MAC address** for a known IP address on the local network.
   - (b) DHCP - Dynamic Host Configuration Protocol; *gives* a host its own IP address, subnet mask, gateway and DNS server address.
   - (d) ICMP - Internet Control Message Protocol; carries error and diagnostic messages (used by `ping` and `traceroute`).

   **Remember for the exam:**

   | Protocol | Converts / does |
   |---|---|
   | DNS | domain name to IP address |
   | Reverse DNS | IP address to domain name (PTR record) |
   | ARP | IP address to MAC address |
   | RARP | MAC address to IP address (obsolete) |
   | DHCP | assigns IP configuration automatically |
   | ICMP | error reporting and diagnostics |

   - DNS record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail server), NS (name server), PTR (reverse).

   </blockquote>
   </details>

35. **E-mail is ________** *[nipu bhai mcq 491]*  
   (a) Loss-tolerant application  
   (b) Bandwidth-sensitive application  
   (c) Elastic application  
   (d) None of the mentioned

   answer: c — Elastic application  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Elastic application.** E-mail is elastic because it can work with whatever throughput (speed) the network has at the moment - fast or slow, the mail still gets through.

   **Why it is right:** An **elastic application** is one that does not need a fixed minimum bandwidth. If the network is busy it simply takes longer; if the network is free it finishes quicker. E-mail, file transfer and web browsing are elastic. E-mail is also **not loss-tolerant**: every byte of a message or attachment must arrive correctly. That is why e-mail runs over TCP, which retransmits lost data.

   **Why the other options are wrong:**
   - (a) Loss-tolerant application - wrong; losing part of an e-mail or attachment would corrupt it. Loss-tolerant apps are real-time audio/video, where a small glitch is acceptable.
   - (b) Bandwidth-sensitive application - wrong; bandwidth-sensitive apps (such as live video or Internet telephony) need a minimum throughput to work. E-mail does not.
   - (d) None of the mentioned - wrong, because (c) is correct.

   **Remember for the exam:**

   | Application | Loss | Throughput | Time-sensitive | Transport |
   |---|---|---|---|---|
   | E-mail | no loss | elastic | no | TCP (SMTP) |
   | File transfer | no loss | elastic | no | TCP (FTP) |
   | Web | no loss | elastic | no | TCP (HTTP) |
   | Internet telephony / video call | loss-tolerant | bandwidth-sensitive | yes | usually UDP (RTP) |
   | Interactive games | loss-tolerant | few kbps | yes | usually UDP |

   </blockquote>
   </details>

36. **The ________ translates internet domain and host names to IP address.** *[nipu bhai mcq 491]*  
   (a) domain name system  
   (b) routing information protocol  
   (c) network time protocol  
   (d) internet relay chat

   answer: a — domain name system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) domain name system.** DNS (Domain Name System) translates Internet domain and host names, such as `www.example.com`, into IP addresses.

   **Why it is right:** Every server on the Internet is reached by an IP address, but long numbers are hard to remember. DNS lets people use names instead. When you type a website name, a DNS resolver asks the DNS servers in order - root server, then top-level domain (TLD) server such as `.com`, then the domain's *authoritative* server - and returns the IP address. The answer is saved in a cache for a while (its TTL, time to live) so the next lookup is faster.

   **Why the other options are wrong:**
   - (b) routing information protocol (RIP) - a routing protocol that lets routers share routes using hop count (maximum 15 hops).
   - (c) network time protocol (NTP) - keeps the clocks of computers in sync (UDP port 123).
   - (d) internet relay chat (IRC) - a text chat protocol.

   **Remember for the exam:**
   - DNS port: 53 (UDP for normal queries, TCP for zone transfers and large replies).
   - Hierarchy: root (.) - TLD (.com, .org, .bd) - second-level domain (example.com) - subdomain (www.example.com).
   - There are 13 named root server addresses (A to M).
   - **Recursive** query: the resolver does all the work and returns the final answer. **Iterative** query: each server returns a referral to the next server.
   - FQDN = Fully Qualified Domain Name, e.g. `www.example.com.`

   </blockquote>
   </details>

37. **Which Windows command performs a DNS query?** *[nipu bhai mcq 765]*  
   (a) ipconfig  
   (b) nslookup  
   (c) netstat  
   (d) tracert

   answer: b — nslookup  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) nslookup.** `nslookup` (name server lookup) sends a DNS query to a DNS server and shows the IP address for a domain name.

   **Why it is right:** For example:

   ```text
   C:\> nslookup google.com
   Server:  dns.google
   Address: 8.8.8.8

   Name:    google.com
   Address: 142.250.x.x
   ```

   The tool tells you which DNS server answered and the address it returned. It can also look up other record types, for example `nslookup -type=mx gmail.com` to find mail servers. That makes it the standard Windows tool for testing DNS.

   **Why the other options are wrong:**
   - (a) ipconfig - shows the computer's own IP settings (IP, mask, gateway, DNS server). `ipconfig /flushdns` clears the DNS cache, but it does not send a query.
   - (c) netstat - lists active connections and listening ports.
   - (d) tracert - shows each router (hop) on the path to a destination, using ICMP.

   **Remember for the exam:**

   | Command | Purpose |
   |---|---|
   | nslookup / dig (Linux) | query DNS |
   | ipconfig (Windows) / ifconfig, ip addr (Linux) | show IP settings |
   | ipconfig /flushdns | clear DNS cache |
   | ping | test reachability (ICMP Echo) |
   | tracert (Windows) / traceroute (Linux) | list hops to a host |
   | netstat | show connections and ports |
   | arp -a | show the ARP cache |

   </blockquote>
   </details>

38. **Which of the following maintains the Domain Name System?** *[nipu bhai mcq 488]*  
   (a) a single server  
   (b) a single computer  
   (c) distributed database system  
   (d) none of the mentioned

   answer: c — distributed database system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) distributed database system.** DNS is kept in a distributed database: the name records are split across many servers around the world, arranged in a hierarchy.

   **Why it is right:** A *distributed database* is one whose data is stored on many computers that work together as one system. No single DNS server holds all the names of the Internet. Instead:
   - **Root servers** know where the top-level domain servers are.
   - **TLD servers** (for `.com`, `.org`, `.bd` ...) know which servers are responsible for each domain.
   - **Authoritative servers** hold the actual records (A, MX, ...) for their own domain.

   Each organisation manages its own part, called a *zone*. This design avoids a single point of failure, spreads the load and lets the system grow to billions of names.

   ![DNS hierarchy: the root domain at the top, top-level domains .com, .org and .in below it, then the second-level domain geeksforgeeks.org and the subdomain www.geeksforgeeks.org](images/computer-networks-dns-domain-hierarchy.webp)
   *Figure: DNS domain hierarchy. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) a single server - one server would be a single point of failure and could never handle the whole Internet's traffic.
   - (b) a single computer - the same problem; DNS is spread over thousands of servers.
   - (d) none of the mentioned - wrong, because (c) is correct.

   **Remember for the exam:**
   - DNS is hierarchical, distributed and uses caching.
   - The DNS tree is an inverted tree with up to 128 levels; each label is at most 63 characters, and a full name at most 255.
   - Primary server holds the original zone file; secondary servers copy it by *zone transfer* (TCP 53).
   - Generic domains (.com, .edu), country domains (.bd, .in), and the inverse domain (in-addr.arpa) for reverse lookup.

   </blockquote>
   </details>

39. **DNS is used to locate the:** *[nipu bhai mcq 472]*  
   (a) MAC address of URL  
   (b) IP address of URL  
   (c) Root domain of URL  
   (d) Domain name of a URL

   answer: b — IP address of URL  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) IP address of URL.** DNS takes the domain name inside a URL (for example `www.example.com` in `https://www.example.com/page`) and finds the IP address of the server.

   **Why it is right:** A browser cannot connect to a name; it needs an IP address. The lookup works like this (see the figure):
   - The browser/OS first checks its own cache.
   - If the address is not there, it asks a **recursive DNS resolver** (usually run by the ISP).
   - The resolver asks a **root server**, which points it to the **TLD server** (for `.com`).
   - The TLD server points it to the domain's **authoritative DNS server**, which returns the IP address.
   - The resolver gives the IP back to the browser, and the browser connects to the website.

   ![DNS lookup steps: user and browser ask a recursive DNS resolver, which queries the root, TLD and authoritative DNS servers, then the browser connects to the destination server](images/computer-networks-dns-lookup-steps.webp)
   *Figure: How a DNS lookup works. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) MAC address of URL - URLs have no MAC address; MAC addresses are found with ARP on the local network.
   - (c) Root domain of URL - the root (".") is the same for every name; DNS starts there but does not "locate" it for you.
   - (d) Domain name of a URL - the domain name is already written in the URL; DNS converts it, it does not find it (except in reverse DNS, which goes from IP to name).

   **Remember for the exam:**
   - URL parts: `https` (scheme/protocol) + `www.example.com` (host/domain) + `:443` (port) + `/page` (path).
   - Forward lookup: name to IP (A/AAAA record). Reverse lookup: IP to name (PTR record).
   - Resolver order: browser cache, OS cache / hosts file, resolver, root, TLD, authoritative.

   </blockquote>
   </details>

40. **The ASCII encoding of binary data is called** *[nipu bhai mcq 491]*  
   (a) base 64 encoding  
   (b) base 32 encoding  
   (c) base 16 encoding  
   (d) base 8 encoding

   answer: a — base 64 encoding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) base 64 encoding.** Base64 turns any binary data into plain ASCII text characters, so it can travel safely through text-only systems such as e-mail.

   **Why it is right:** SMTP was designed to carry only 7-bit ASCII text. A photo or a PDF is raw binary, and some of its bytes could be misread or changed by mail servers. Base64 solves this:
   - Take the data **3 bytes (24 bits)** at a time.
   - Split the 24 bits into **4 groups of 6 bits**.
   - Each 6-bit value (0 to 63) is replaced by one of **64 printable characters**: `A-Z`, `a-z`, `0-9`, `+` and `/`.
   - If the last group is short, `=` is added as padding.

   So every 3 bytes become 4 characters, and the output is about **33% larger** than the input. MIME uses Base64 for e-mail attachments.

   **Why the other options are wrong:**
   - (b) base 32 encoding - a real scheme (5 bits per character), but it is not the standard ASCII encoding of binary data used by MIME.
   - (c) base 16 encoding - this is hexadecimal (4 bits per character); it doubles the size.
   - (d) base 8 encoding - octal; not used for this purpose.

   **Remember for the exam:**
   - MIME transfer encodings: 7bit, 8bit, binary, **base64** (for binary data), **quoted-printable** (for text that is mostly ASCII).
   - Base64: 6 bits per character, 4 characters per 3 bytes, `=` padding.
   - Base64 is encoding, not encryption: anyone can decode it.
   - Also used in data URLs, HTTP Basic authentication headers and storing binary data in XML/JSON.

   </blockquote>
   </details>

## Networking Fundamentals & Terminology (39)

1. **The server that stores the Active Directory database and checks logins is the** *[nipu bhai mcq clouditorg exam]*  
   (a) Print server  
   (b) DHCP relay  
   (c) Domain Controller  
   (d) Web proxy

   answer: c — Domain Controller  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Domain Controller.** A domain controller (DC) is the Windows server that stores the Active Directory database and checks users' logins for the domain.

   **Why it is right:** *Active Directory (AD)* is Microsoft's directory service. It keeps one central list of users, computers, groups and their passwords and permissions. A **domain** is a group of these objects managed together. The server that holds a copy of the AD database (the file `NTDS.dit`) and answers login requests is the domain controller. When a user signs in, the DC verifies the password using **Kerberos** (with NTLM as an older fallback). Programs search and read the directory using **LDAP** (Lightweight Directory Access Protocol). A domain usually has two or more DCs that copy (replicate) the database to each other for backup.

   **Why the other options are wrong:**
   - (a) Print server - manages printers and print jobs.
   - (b) DHCP relay - forwards DHCP requests to a DHCP server on another subnet; it stores no user accounts.
   - (d) Web proxy - forwards and caches web requests for clients.

   **Remember for the exam:**
   - AD database file: `NTDS.dit`.
   - Authentication: Kerberos (port 88); directory access: LDAP (port 389), LDAPS (port 636).
   - Kerberos needs clocks in sync (default allowed skew: 5 minutes).
   - AD structure: Forest > Tree > Domain > Organizational Unit (OU) > objects.
   - Group Policy (GPO) settings are delivered to domain computers through the DCs.

   </blockquote>
   </details>

2. **What is the internet?** *[nipu bhai mcq clouditorg exam], [nipu bhai mcq 441]*  
   (a) A network of interconnected local area networks  
   (b) A collection of unrelated computers  
   (c) Interconnection of wide area networks  
   (d) A single network

   answer: c — Interconnection of wide area networks  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Interconnection of wide area networks.** The Internet is a worldwide "network of networks", built by joining many wide area networks (WANs) that cover cities, countries and continents.

   **Why it is right:** A **WAN** (Wide Area Network) covers a large geographic area, such as an ISP's national network. The Internet is formed when these WANs - and the many smaller networks attached to them - are linked by routers and all use the common **TCP/IP** protocol suite. Since its backbone is made of WANs joined together, standard references describe the Internet as the interconnection of WANs. (It also reaches millions of LANs at the edges, which is why option (a) looks tempting, but the usual key is WANs.)

   **Why the other options are wrong:**
   - (a) A network of interconnected local area networks - LANs cover only a home, office or campus; the Internet's global reach comes from linking WANs.
   - (b) A collection of unrelated computers - the computers are connected and follow common protocols, so they are not unrelated.
   - (d) A single network - the Internet is many independent networks owned by different organisations.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | LAN | network in a small area (room, building, campus) |
   | MAN | network covering a city |
   | WAN | network covering a country or the world |
   | Internet | public global network of networks using TCP/IP |
   | Intranet | private network of one organisation using Internet technologies |
   | Extranet | intranet partly opened to outside partners |

   - ARPANET (1969) is the ancestor of the Internet; TCP/IP became its standard on 1 January 1983.

   </blockquote>
   </details>

3. **MAC Address কয় bit?** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 48  
   (c) 64  
   (d) 128

   answer: b — 48  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 48.** A MAC address is 48 bits (6 bytes) long.

   **Why it is right:** A **MAC address** (Media Access Control address) is the hardware address burned into a network card. It is written as 12 hexadecimal digits in 6 pairs, for example `00:1A:2B:3C:4D:5E`. Each hex digit is 4 bits, so 12 x 4 = 48 bits. The first 24 bits are the **OUI** (Organizationally Unique Identifier), which identifies the maker; the last 24 bits are given by the maker to each card.

   **Why the other options are wrong:**
   - (a) 32 - this is the size of an IPv4 address.
   - (c) 64 - this is the size of an EUI-64 identifier (used to build IPv6 interface IDs), not a normal MAC address.
   - (d) 128 - this is the size of an IPv6 address.

   **Remember for the exam:**

   | Address | Size | Layer | Example format |
   |---|---|---|---|
   | MAC | 48 bits (6 bytes) | Data link | 00:1A:2B:3C:4D:5E |
   | IPv4 | 32 bits (4 bytes) | Network | 192.168.1.1 |
   | IPv6 | 128 bits (16 bytes) | Network | 2001:db8::1 |
   | Port number | 16 bits | Transport | 80, 443 |

   - Broadcast MAC address: `FF:FF:FF:FF:FF:FF`.
   - MAC is also called physical / hardware / burned-in address; ARP maps IP to MAC.

   </blockquote>
   </details>

4. **Which server allows LAN users to share data?** *[nipu bhai mcq clouditorg exam]*  
   (a) Data server  
   (b) Point server  
   (c) File server  
   (d) Communication server

   answer: c — File server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) File server.** A file server is a computer on the LAN whose main job is to store files and let other users on the network open, save and share them.

   A *server* is a computer that gives a service to other computers, called *clients*. In a LAN (Local Area Network, a network inside one building or campus), one powerful machine is often given a large disk and set up as a **file server**. Users save their documents, data and even programs on it, so everyone with permission can use the same copy. This saves disk space, keeps one up-to-date version of each file and makes backup easy.

   **Why the other options are wrong:**
   - **(a) Data server** – not a standard server type name in networking books; the shared-file role is called a file server.
   - **(b) Point server** – no such server type exists.
   - **(d) Communication server** – handles communication links (modems, remote access, gateways), not shared storage of files.

   **Remember for the exam:**

   | Server | Main job |
   |---|---|
   | File server | Stores and shares files and programs |
   | Print server | Shares one or more printers |
   | Communication server | Handles remote access / external links |
   | Database server | Runs a DBMS and answers queries |
   | Web server | Serves web pages over HTTP |
   | Mail server | Stores and forwards e-mail (SMTP, POP3, IMAP) |
   | DNS server | Turns domain names into IP addresses |

   </blockquote>
   </details>

5. **Which of the following is not a service primitive?** *[nipu bhai mcq 469]*  
   (a) Connect  
   (b) Listen  
   (c) Send  
   (d) Sound

   answer: d — Sound  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Sound.** Listen, Connect and Send are real *service primitives* of a connection-oriented service; "Sound" is not a primitive at all.

   A **service primitive** is a basic operation that a user program (or a higher layer) calls to use the service of a lower layer. For a connection-oriented service such as TCP, Tanenbaum lists a small set of primitives:
   - **LISTEN** – the server waits for an incoming connection.
   - **CONNECT** – the client asks to set up a connection with a waiting peer.
   - **ACCEPT** – the server accepts the incoming connection.
   - **RECEIVE** – wait for a message to arrive.
   - **SEND** – send a message to the peer.
   - **DISCONNECT** – close the connection.

   These map directly to socket calls such as `listen()`, `connect()`, `accept()`, `send()` and `recv()`.

   **Why the other options are wrong:**
   - **(a) Connect**, **(b) Listen**, **(c) Send** – all three are standard primitives, so none of them is the "not a primitive" answer.

   **Remember for the exam:**
   - The four general OSI primitive types are **Request → Indication → Response → Confirm**.
     - Request: user asks the layer for a service.
     - Indication: the layer tells the other side that something happened.
     - Response: the other side replies to the indication.
     - Confirm: the first side is told that its request was completed.
   - Connectionless service primitives: **Unitdata** (send one packet) and **Facility/Report** (get network status).
   - In TCP, `connect()` on the client is what sends the first SYN of the three-way handshake.

   </blockquote>
   </details>

6. **In a client/server networking environment, the processing** *[nipu bhai mcq 469]*  
   (a) Takes place only on the client side  
   (b) Of requests by the client is handled by the server  
   (c) Takes place only on the server side  
   (d) None of these

   answer: b — Of requests by the client is handled by the server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Of requests by the client is handled by the server.** In the client/server model the client sends a request, and the server does the work needed to answer it.

   In a **client/server** network, a *client* is the computer or program a user works on (for example a web browser). A *server* is a more powerful machine that waits for requests and provides a service (web pages, files, database results). The client sends a request, the server processes it and sends back a response. The client still does some processing of its own, such as showing the result on screen, so processing is not limited to one side.

   **Why the other options are wrong:**
   - **(a) Takes place only on the client side** – the client cannot answer its own request for shared data; the server does that work.
   - **(c) Takes place only on the server side** – clients also process things locally (user interface, input checks), so "only" is false.
   - **(d) None of these** – wrong because (b) is correct.

   **Remember for the exam:**

   | Point | Client/Server | Peer-to-Peer (P2P) |
   |---|---|---|
   | Who provides service | Dedicated server | Every peer can be client and server |
   | Control | Centralised | Decentralised |
   | Single point of failure | Yes, the server | No |
   | Example | Web (HTTP), e-mail | BitTorrent, file sharing |

   - Thin client: most processing on the server. Thick (fat) client: much processing on the client.
   - Request-response is the basic pattern of client/server communication.

   </blockquote>
   </details>

7. **Which connection is necessary for a computer to join the internet?** *[nipu bhai mcq 490]*  
   (a) internet society  
   (b) internet service provider  
   (c) different computer  
   (d) internet architecture board

   answer: b — internet service provider  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) internet service provider.** A computer joins the Internet through an **ISP** (Internet Service Provider), the company that gives it a connection and an IP address.

   The Internet is a "network of networks". A home or office computer cannot plug itself into it directly. It must connect to an **ISP**, which owns links to bigger networks. The ISP gives the user an access line (fibre, DSL, cable, mobile data), assigns a **public IP address** (a unique number that identifies a device on the Internet), and carries the traffic onward. Small local ISPs connect to regional ISPs, which connect to large backbone (Tier-1) providers.

   **Why the other options are wrong:**
   - **(a) Internet Society (ISOC)** – a non-profit body that supports Internet standards and policy; it does not give connections.
   - **(c) Different computer** – another computer alone does not give Internet access.
   - **(d) Internet Architecture Board (IAB)** – a committee that oversees Internet architecture and the IETF; it does not connect users.

   **Remember for the exam:**
   - ISP tiers: **Tier 1** (global backbone) → **Tier 2** (regional) → **Tier 3** (local, serves end users).
   - **IETF** writes Internet standards (RFCs); **IANA/ICANN** manage IP addresses and domain names; **IAB** guides architecture; **ISOC** is the umbrella organisation.
   - In Bangladesh, ISPs are licensed by **BTRC**.
   - Ways an ISP connects users: dial-up, DSL, cable, fibre (FTTH), mobile (3G/4G/5G), satellite.

   </blockquote>
   </details>

8. **In which topology does the failure of a single communication link generally have the least effect on overall connectivity?** *[nipu bhai mcq 757]*  
   (a) Bus  
   (b) Ring  
   (c) Star  
   (d) Full mesh

   answer: d — Full mesh  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Full mesh.** In a full mesh every device has its own direct link to every other device, so if one link breaks, traffic simply uses another path.

   A **topology** is the way devices in a network are connected. In a **full mesh**, each pair of devices has a dedicated *point-to-point link* (a cable that joins only those two devices). Because there are many alternative paths, the failure of one link cuts off nobody. This is why mesh is the most *fault-tolerant* (able to keep working when a part fails) topology. The price is cost: with $n$ devices you need $n(n-1)/2$ links and each device needs $n-1$ ports.

   ![Full mesh topology with four nodes where every node is joined to every other node by its own link](images/computer-networks-mesh-topology.webp)
   *Figure: Mesh topology – 4 nodes need 4×3/2 = 6 links. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Bus** – all devices share one backbone cable; if the backbone breaks, the whole network fails.
   - **(b) Ring** – a break in a (single) ring stops the circle and can disrupt everyone.
   - **(c) Star** – one cable failure cuts off one device, but if the central hub fails, the whole network fails.

   **Remember for the exam:**

   | Topology | Cables for n devices | Effect of failure |
   |---|---|---|
   | Mesh | $n(n-1)/2$ | Very robust, many paths |
   | Star | $n$ | Hub failure kills all |
   | Bus | 1 backbone + n drop lines | Backbone failure kills all |
   | Ring | $n$ | One break can stop all (unless dual ring) |

   - Mesh: most reliable and most expensive; used in WAN backbones.

   </blockquote>
   </details>

9. **Which of the following computer network is built on the top of another network?** *[nipu bhai mcq 487]*  
   (a) overlay network  
   (b) prime network  
   (c) prior network  
   (d) chief network

   answer: a — overlay network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) overlay network.** An *overlay network* is a logical network built on top of another, existing network.

   An **overlay network** is made of virtual (logical) links laid over a real physical network called the *underlay*. Two nodes in the overlay may look directly connected, but their traffic actually travels through many routers of the network underneath. The Internet itself started as an overlay on the telephone network. Today, common overlays are:
   - **VPN** (Virtual Private Network) – a private network tunnelled over the public Internet.
   - **P2P** (peer-to-peer) networks such as BitTorrent – peers link to each other over existing Internet paths.
   - **CDN** (Content Delivery Network) – a set of caching servers that form their own logical network.

   **Why the other options are wrong:**
   - **(b) prime network**, **(c) prior network**, **(d) chief network** – these are not networking terms; they are made-up distractors.

   **Remember for the exam:**
   - Overlay = **logical** network; underlay = **physical** network that carries it.
   - Overlays usually work by **encapsulation** (putting one packet inside another), e.g. VXLAN, GRE, IPsec tunnels.
   - VPN, P2P, CDN and Tor are standard examples of overlay networks.
   - **Virtual LAN (VLAN)** splits one physical LAN into separate logical LANs – related idea, but at layer 2.

   </blockquote>
   </details>

10. **Which three areas have advanced due to significant contributions from Broadband Network and Services?** *[nipu bhai mcq 493]*  
   (a) ATM, SONET/SDH, and broadband access technology  
   (b) MPLS, Switching technology, and broadband technology  
   (c) Frame Relay, ISDN and narrowband access technology  
   (d) VPN, Firewall, and WAN technology

   answer: a — ATM, SONET/SDH, and broadband access technology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ATM, SONET/SDH, and broadband access technology.** Broadband networks and services pushed forward fast cell switching (ATM), fast optical transport (SONET/SDH) and broadband access links to homes and offices.

   Older services such as Frame Relay and narrowband ISDN could not give the large *bandwidth* (data rate) that video and multimedia need. This led to **Broadband ISDN (B-ISDN)**. Its key pieces became the three areas named in option (a):
   - **ATM** (Asynchronous Transfer Mode) – switches small fixed-size *cells* of 53 bytes; it was chosen as the switching technology of B-ISDN.
   - **SONET/SDH** (Synchronous Optical Network / Synchronous Digital Hierarchy) – standards for sending data at very high speed over optical fibre; they carry ATM cells.
   - **Broadband access technology** – DSL, cable modem, fibre (FTTH) and wireless links that bring high speed to the user.

   **Why the other options are wrong:**
   - **(b) MPLS, switching technology, broadband technology** – MPLS came later and is not one of the three classic areas.
   - **(c) Frame Relay, ISDN, narrowband access** – these are the *older, slower* technologies that broadband replaced.
   - **(d) VPN, firewall, WAN technology** – these are security and network-design topics, not broadband contributions.

   **Remember for the exam:**
   - ATM cell = **53 bytes** (5-byte header + 48-byte payload).
   - SONET basic rate **OC-1 = 51.84 Mbps**; SDH basic rate **STM-1 = 155.52 Mbps** (= OC-3).
   - Narrowband ISDN BRI = 2B + D = **144 kbps**; PRI = 23B + D (T1) or 30B + D (E1).
   - Frame Relay uses variable-length frames; ATM uses fixed-length cells.

   </blockquote>
   </details>

11. **What was the name of the first network?** *[nipu bhai mcq 489]*  
   (a) ASAPNET  
   (b) ARPANET  
   (c) CNNET  
   (d) NSFNET

   answer: b — ARPANET  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ARPANET.** ARPANET (Advanced Research Projects Agency Network), started by the US Department of Defense in 1969, is known as the first packet-switched wide-area network and the ancestor of the Internet.

   ARPANET first linked four sites in 1969: UCLA, Stanford Research Institute (SRI), UC Santa Barbara and the University of Utah. The first message was sent from UCLA to SRI on 29 October 1969. It used **packet switching**, which means data is cut into small packets that travel separately and are put back together at the destination. At first ARPANET used a protocol called **NCP** (Network Control Program). It switched to **TCP/IP** on 1 January 1983, a date often called the "birth of the Internet". (So the old claim that ARPANET used TCP/IP in 1969 is not correct.)

   **Why the other options are wrong:**
   - **(a) ASAPNET** – not a real historic network.
   - **(c) CNNET** – not a real historic network.
   - **(d) NSFNET** – a later network (1985–86) built by the US National Science Foundation; it became the Internet backbone after ARPANET.

   **Remember for the exam:**
   - ARPANET: **1969**, US DoD, 4 nodes, packet switching, first message UCLA → SRI.
   - TCP/IP adopted on ARPANET: **1 January 1983**. ARPANET was shut down in **1990**.
   - TCP/IP inventors: **Vint Cerf and Bob Kahn** ("fathers of the Internet").
   - World Wide Web: **Tim Berners-Lee**, 1989–1991, at CERN.
   - First e-mail on ARPANET: **Ray Tomlinson**, 1971 (introduced the `@` sign).

   </blockquote>
   </details>

12. **Bulletin board system** *[nipu bhai mcq 475]*  
   (a) is a public access message system.  
   (b) is a modem capable of accepting commands.  
   (c) Converts analog signals to digital signals.  
   (d) Converts digital signals to analog signals.

   answer: a — is a public access message system.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) is a public access message system.** A Bulletin Board System (BBS) is a computer that users dial into to read and post public messages and exchange files.

   A **BBS** is a server that runs special software so that other users can connect to it, usually by dialling its phone number with a **modem** and using a terminal program. Once logged in, a user can read and post messages on public message boards, send private messages, upload and download files, and play simple online games. The first public dial-up BBS, **CBBS**, was started by Ward Christensen and Randy Suess in Chicago in 1978. BBSes were popular before the World Wide Web and are the ancestors of today's online forums.

   **Why the other options are wrong:**
   - **(b) A modem capable of accepting commands** – that describes a "smart" (Hayes-compatible) modem, which accepts AT commands; it is a device, not a BBS.
   - **(c) Converts analog signals to digital signals** – that is *demodulation*, a job of a modem.
   - **(d) Converts digital signals to analog signals** – that is *modulation*, also a modem job.

   **Remember for the exam:**
   - **Modem** = **Mo**dulator + **Dem**odulator; modulation = digital → analog, demodulation = analog → digital.
   - Hayes Smartmodem introduced the **AT command set**.
   - **Usenet** (1980) = distributed discussion system of newsgroups, a cousin of BBS.
   - **FidoNet** connected many BBSes so they could exchange messages.

   </blockquote>
   </details>

13. **Which network topology requires a central controller or hub?** *[nipu bhai mcq 489], [nipu bhai mcq 441]*  
   (a) Ring  
   (b) Bus  
   (c) Star  
   (d) Mesh

   answer: c — Star  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Star.** In a star topology every device is wired to one central device – a hub or switch – and all traffic passes through it.

   In a **star topology**, devices are not linked to each other directly. Each one has its own cable (a dedicated point-to-point link) to a central **hub** or **switch**, which acts as the controller. When one computer sends data, it goes to the hub, and the hub passes it on (a hub repeats it to all ports; a switch sends it only to the right port). Star networks are easy to install and manage: adding a device just means adding one cable, and a broken cable affects only one device. The weak point is the centre – if the hub fails, the whole network stops.

   ![Star topology with five devices each connected by its own cable to a central hub](images/computer-networks-star-topology.webp)
   *Figure: Star topology – every device connects to a central hub/switch. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Ring** – each device links to its two neighbours in a closed loop; no central controller.
   - **(b) Bus** – all devices tap into one shared backbone cable; no central hub.
   - **(d) Mesh** – devices link directly to each other; no central device is needed.

   **Remember for the exam:**
   - Star: **n cables** for n devices; **single point of failure = hub**.
   - Most modern Ethernet LANs are physical **star** networks built around a switch.
   - **Tree** topology = several stars joined by a backbone (hierarchical).
   - **Extended star** = stars connected to a central star.

   </blockquote>
   </details>

14. **What is a computer network?** *[nipu bhai mcq 440]*  
   (a) A device used to display information on a computer screen  
   (b) A collection of interconnected computers and devices that can communicate and share resources  
   (c) A type of software used to create documents and presentations  
   (d) The physical casing that protects a computer's internal components

   answer: b — A collection of interconnected computers and devices that can communicate and share resources  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A collection of interconnected computers and devices that can communicate and share resources.** That is the definition of a computer network.

   A **computer network** is two or more computers and other devices (printers, phones, servers) joined by links – cables or wireless signals – so they can exchange data and share resources. *Resources* include files, printers, storage and an Internet connection. The devices on a network are called **nodes**, and the links that join them form the network's **topology**. For communication to work, all nodes follow the same **protocols** (agreed rules).

   **Why the other options are wrong:**
   - **(a) A device that displays information** – that is a monitor (an output device).
   - **(c) Software for documents and presentations** – that is office application software, such as MS Word or PowerPoint.
   - **(d) The physical casing** – that is the computer case (chassis), a hardware part, not a network.

   **Remember for the exam:**
   - Five parts of data communication: **message, sender, receiver, transmission medium, protocol**.
   - Network criteria: **performance, reliability, security**.
   - Networks by size: **PAN < LAN < CAN < MAN < WAN**.
   - Networks by design: **client/server** and **peer-to-peer**.
   - Data flow modes: **simplex** (one way), **half duplex** (both ways, one at a time), **full duplex** (both ways at once).

   </blockquote>
   </details>

15. **________ is a communication system that spans through a large area.** *[nipu bhai mcq 440]*  
   (a) Wide Area Networks (WAN)  
   (b) Metropolitan Area Networks (MAN)  
   (c) Local Area Networks (LAN)  
   (d) Personal Area Network (PAN)

   answer: a — Wide Area Networks (WAN)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Wide Area Networks (WAN).** A WAN covers a very large area – a country, a continent or the whole world.

   A **Wide Area Network (WAN)** links computers and smaller networks (LANs) that are far apart. Since the distances are huge, a WAN usually uses links leased from telecom companies: fibre-optic lines, undersea cables, microwave links and satellites. Because the links are long and shared, WANs are slower and have more errors than LANs, and they are often owned by many organisations together. The **Internet** is the largest WAN.

   ![Several LANs, each with computers and a server, joined to one another by long-distance links to form a WAN](images/computer-networks-wide-area-network.webp)
   *Figure: A WAN joins separate LANs across large distances. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) MAN** – covers one city or town, not a large area like a country.
   - **(c) LAN** – covers one room, building or campus.
   - **(d) PAN** – covers about 1–10 metres around one person (phone, earbuds, smartwatch).

   **Remember for the exam:**

   | Type | Typical range | Example |
   |---|---|---|
   | PAN | 1–10 m | Bluetooth earbuds with a phone |
   | LAN | Building / campus | Office or computer lab Ethernet/Wi-Fi |
   | MAN | City (up to ~50 km) | City cable TV network, city ISP |
   | WAN | Country / world | The Internet |

   - Speed and error-free rate: **LAN highest, WAN lowest**.
   - WAN technologies: leased line, X.25, Frame Relay, ATM, MPLS, satellite.

   </blockquote>
   </details>

16. **Which type of network usually covers a city?** *[nipu bhai mcq 440]*  
   (a) LAN  
   (b) MAN  
   (c) WAN  
   (d) PAN

   answer: b — MAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) MAN.** A Metropolitan Area Network (MAN) covers a city or a large town.

   A **MAN** is bigger than a LAN but smaller than a WAN. It usually joins many LANs – offices, college campuses, government buildings and homes – spread across one city. MANs are often built with high-speed **fibre-optic** cables, microwave links or Metro Ethernet, and are run by a city authority, a large company or an ISP. A city-wide cable TV network is the classic textbook example. A MAN can be connected to a WAN so its users reach the rest of the world.

   ![A central MAN node linking groups of office buildings, residential areas, college campus blocks and government buildings across a city](images/computer-networks-metropolitan-area-network.webp)
   *Figure: A MAN connects LANs spread across one city. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) LAN** – limited to a room, building or campus.
   - **(c) WAN** – covers a country, continent or the world, much more than a city.
   - **(d) PAN** – only a few metres around a single person.

   **Remember for the exam:**
   - Size order: **PAN < LAN < CAN < MAN < WAN**.
   - MAN range: about **5 – 50 km**.
   - MAN standards: **IEEE 802.6 (DQDB)** and **IEEE 802.16 (WiMAX)**.
   - LAN standards: **IEEE 802.3 (Ethernet)**, **802.11 (Wi-Fi)**; PAN: **802.15 (Bluetooth)**.
   - **CAN** (Campus Area Network) sits between LAN and MAN – e.g. a university campus.

   </blockquote>
   </details>

17. **Which of the following is an example of a LAN?** *[nipu bhai mcq 440]*  
   (a) Internet  
   (b) College computer lab  
   (c) City cable TV network  
   (d) Mobile Bluetooth

   answer: b — College computer lab  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) College computer lab.** The computers in a lab are joined within one room or building, which is exactly what a LAN is.

   A **Local Area Network (LAN)** connects devices in a small area such as a home, office, lab, building or campus. A college lab's PCs are usually wired to a switch with Ethernet cables or joined by Wi-Fi, and they share a printer, a file server and one Internet connection. LANs are usually privately owned and give high speed (100 Mbps to 10 Gbps) with very few errors, because the distances are short.

   ![Several computers and a server connected together inside one local area](images/computer-networks-local-area-network.webp)
   *Figure: A LAN joins computers and a server within a small area. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Internet** – spans the whole world, so it is a **WAN** (the largest one).
   - **(c) City cable TV network** – covers a city, so it is a **MAN**.
   - **(d) Mobile Bluetooth** – connects devices within a few metres of one person, so it is a **PAN**.

   **Remember for the exam:**

   | Example | Network type |
   |---|---|
   | Phone + Bluetooth earbuds / smartwatch | PAN |
   | Home Wi-Fi, office network, computer lab | LAN |
   | University campus with many buildings | CAN |
   | City cable TV, city-wide ISP network | MAN |
   | Internet, bank's nationwide branch network | WAN |

   - LAN standards: **IEEE 802.3 Ethernet** (wired) and **IEEE 802.11 Wi-Fi** (wireless).
   - Common LAN device: **switch**; device that joins a LAN to other networks: **router**.

   </blockquote>
   </details>

18. **A local area network** *[nipu bhai mcq 440]*  
   (a) That connects thirty personal computers can provide more computing power than a minicomputer.  
   (b) Controls error detection and correction.  
   (c) Constructs packets of data and sends them across the network.  
   (d) None of these

   answer: a — That connects thirty personal computers can provide more computing power than a minicomputer.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) That connects thirty personal computers can provide more computing power than a minicomputer.** By linking many PCs, a LAN pools their combined processing power and resources, which can be more than one shared minicomputer gives.

   A **Local Area Network (LAN)** joins computers in a small area so they can share files, printers and an Internet connection. In the 1980s, firms used a single **minicomputer** (a mid-sized shared computer) with many dumb terminals. When cheap PCs arrived, linking around thirty of them in a LAN gave every user their own processor, while still letting everyone share data and devices through the network. The total computing power of the group could be greater than one minicomputer. This idea – spreading work over many networked machines – is the basis of *distributed computing*.

   **Why the other options are wrong:**
   - **(b) Controls error detection and correction** – that is a job of the **Data Link Layer** (and Transport Layer) protocols, not a definition of a LAN.
   - **(c) Constructs packets and sends them across the network** – packet building is done by protocol layers (e.g. Network Layer) inside every network, not a defining feature of a LAN.
   - **(d) None of these** – wrong because (a) is the accepted answer.

   **Remember for the exam:**

   | LAN feature | Typical value |
   |---|---|
   | Area | Room, building or campus |
   | Ownership | Private |
   | Speed | 100 Mbps – 10 Gbps |
   | Error rate | Very low |
   | Media | Twisted pair, fibre, Wi-Fi |
   | Topology | Mostly star (switch-based) |

   - Error detection/correction → **Data Link Layer** (CRC, parity, Hamming code).

   </blockquote>
   </details>

19. **A network which is constructed by using public wires to connect to a private network is called ________** *[nipu bhai mcq 442]*  
   (a) Local Area Network  
   (b) Wide Area Network  
   (c) Personal Area Network  
   (d) Virtual Private Network

   answer: d — Virtual Private Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Virtual Private Network.** A VPN uses public lines such as the Internet to build a secure, private connection into an organisation's network.

   A **Virtual Private Network (VPN)** creates an encrypted *tunnel* across a public network. *Tunnelling* means wrapping each private packet inside another packet so it can travel over the Internet. *Encryption* scrambles the data so outsiders cannot read it. To the user it feels like being plugged straight into the office LAN, even when sitting at home. It is "virtual" because no private cable is laid – the public wires are reused – and "private" because the traffic is protected. Banks and companies use VPNs to join branch offices and to let staff work remotely.

   **Why the other options are wrong:**
   - **(a) Local Area Network** – a private network within one building; it does not rely on public wires.
   - **(b) Wide Area Network** – a general large-area network; it is not specifically a private network carried over public lines.
   - **(c) Personal Area Network** – a few metres around one person (Bluetooth); nothing to do with public wires.

   **Remember for the exam:**
   - VPN protocols: **IPsec** (network layer), **SSL/TLS VPN**, **PPTP**, **L2TP** (often with IPsec), **OpenVPN**, **WireGuard**.
   - Types: **remote-access VPN** (one user to a network) and **site-to-site VPN** (branch office to head office).
   - **Intranet** = private network for staff; **Extranet** = intranet opened to partners; a VPN is often used to reach both.
   - A VPN is an example of an **overlay network**.

   </blockquote>
   </details>

20. **Protocols are** *[nipu bhai mcq 443]*  
   (a) Agreements on how communication components and DTE's are to communicate.  
   (b) Logical communication channels used for transferring data.  
   (c) Physical communication channels used for transferring data.  
   (d) None of the above

   answer: a — Agreements on how communication components and DTE's are to communicate.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Agreements on how communication components and DTE's are to communicate.** A protocol is a set of agreed rules that lets two devices communicate.

   A **protocol** is a set of rules that both the sender and the receiver follow, so they understand each other. **DTE** (Data Terminal Equipment) means the end device, such as a computer or terminal, that creates or uses the data. A protocol decides:
   - **Syntax** – the format and structure of the data (which bits mean what).
   - **Semantics** – the meaning of each part and what action to take.
   - **Timing** – when data should be sent and how fast.

   It also covers how to start and end a connection and how to handle errors. Without a shared protocol, two machines would be like two people speaking different languages.

   **Why the other options are wrong:**
   - **(b) Logical communication channels** – a logical channel (like a virtual circuit) is a path for data, not a set of rules.
   - **(c) Physical communication channels** – these are the transmission media (cables, radio), not rules.
   - **(d) None of the above** – wrong because (a) is correct.

   **Remember for the exam:**
   - Three key elements of a protocol: **syntax, semantics, timing**.
   - A **standard** is a protocol that a standards body has agreed on (ISO, ITU-T, IEEE, IETF, ANSI).
   - Examples by layer: HTTP, FTP, SMTP (application); TCP, UDP (transport); IP (network); Ethernet (data link).
   - **DTE** = computer/terminal; **DCE** (Data Circuit-terminating Equipment) = modem or network device that connects the DTE to the line.

   </blockquote>
   </details>

21. **The X.25 standard specifies a** *[nipu bhai mcq 471]*  
   (a) Technique for dial access  
   (b) Technique for start-stop data  
   (c) Data bit rare  
   (d) DTE/DCE interface

   answer: d — DTE/DCE interface  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) DTE/DCE interface.** X.25 is an ITU-T standard that defines the interface between a user's DTE and the network's DCE on a packet-switched public data network.

   **X.25** was published by the CCITT (now ITU-T) in 1976. It does not describe how the inside of the network works; it only describes how a user device talks to the network. **DTE** (Data Terminal Equipment) is the user's computer or terminal. **DCE** (Data Circuit-terminating Equipment) is the network-side device, such as a modem or packet switch. X.25 sends data in packets over **virtual circuits** (logical paths set up before data is sent) and does heavy error checking at every hop, because the lines of that time were noisy.

   **Why the other options are wrong:**
   - **(a) Technique for dial access** – dial access is about modems and the telephone network, not X.25's purpose.
   - **(b) Technique for start-stop data** – start-stop is *asynchronous* character transmission; X.25 is a synchronous packet interface. Async terminals need a **PAD** to reach X.25.
   - **(c) Data bit rate** – X.25 does not fix a data rate; it defines a protocol interface.

   **Remember for the exam:**
   - X.25 has **3 layers**: physical (**X.21**), data link (**LAPB**), packet layer (PLP) → match OSI layers 1–3.
   - Uses **SVC** (switched virtual circuit) and **PVC** (permanent virtual circuit).
   - Typical speed: **64 kbps** (slow).
   - **PAD** = Packet Assembler/Disassembler (standards X.3, X.28, X.29).
   - **Frame Relay** replaced X.25: it drops per-hop error control, so it is faster.

   </blockquote>
   </details>

22. **When a collection of various computers appears as a single coherent system to its clients, what is this called?** *[nipu bhai mcq 487]*  
   (a) mail system  
   (b) networking system  
   (c) computer network  
   (d) distributed system

   answer: d — distributed system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) distributed system.** When many independent computers work together and look like one single system to the user, it is called a distributed system.

   A **distributed system** is a group of independent computers that talk to each other by passing messages over a network and work towards one common goal. The key idea is **transparency**: the user does not see the separate machines, their locations or their failures – everything appears as one coherent system. A plain **computer network** is different: it just links computers, and the user knows which machine they are using (for example, logging in to a particular server). In short, the network is the "roads", and the distributed system is the software that makes many cars act like one fleet.

   **Why the other options are wrong:**
   - **(a) mail system** – an application for sending e-mail; not a definition of many computers acting as one.
   - **(b) networking system** – a vague term; it does not mean the computers appear as a single system.
   - **(c) computer network** – connects computers, but each machine stays visible and separate to the user.

   **Remember for the exam:**
   - Examples of distributed systems: **World Wide Web**, Google search, cloud platforms, distributed databases, blockchain.
   - Types of transparency: **access, location, migration, replication, concurrency, failure**.
   - Benefits: resource sharing, scalability, fault tolerance, higher performance.
   - Challenges: no global clock, partial failures, keeping data consistent.

   </blockquote>
   </details>

23. **What are nodes in a computer network?** *[nipu bhai mcq 487]*  
   (a) the computer that routes the data  
   (b) the computer that terminates the data  
   (c) the computer that originates the data  
   (d) all of the mentioned

   answer: d — all of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) all of the mentioned.** A node is any device on the network that can send (originate), receive (terminate) or forward (route) data.

   A **node** is any connection point in a network that can create, receive or pass on data. So a node can be:
   - a computer that **originates** data (the sender, or source),
   - a computer that **terminates** data (the receiver, or destination),
   - a device that **routes** data, such as a router or switch, which forwards it towards its destination.

   Computers, servers, printers, phones, routers, switches and access points are all nodes. The links between nodes and the way they are arranged form the **topology** of the network.

   **Why the other options are wrong:**
   - **(a)**, **(b)** and **(c)** – each describes only one role of a node. Since a node can play any of these roles, choosing one alone is incomplete.

   **Remember for the exam:**
   - **Node** = any device on a network; **link** = the connection between two nodes.
   - **End system / host** = a node at the edge that runs applications (PC, phone, server).
   - **Intermediate node** = forwards data (router, switch, bridge).
   - In a mesh of $n$ nodes: links = $n(n-1)/2$; in a star: $n$ links.

   </blockquote>
   </details>

24. **Transit time and response time measure the ______ of a network** *[nipu bhai mcq 515]*  
   (a) Performance  
   (b) Reliability  
   (c) Security  
   (d) Longevity

   answer: a — Performance  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Performance.** Transit time and response time measure how fast a network does its work, which is its performance.

   A good network is judged by three criteria: **performance, reliability and security**. Performance is about speed:
   - **Transit time** – the time a message takes to travel from one device to another.
   - **Response time** – the time between sending a request and getting the reply.

   Performance depends on the number of users, the type of transmission medium, the hardware and the software. It is also measured by **throughput** (how much data is actually delivered per second) and **delay** (latency). We usually want more throughput and less delay, but pushing more data in can raise congestion and therefore delay.

   **Why the other options are wrong:**
   - **(b) Reliability** – measured by frequency of failure, recovery time and robustness in a catastrophe, not by timing.
   - **(c) Security** – about protecting data from unauthorized access, damage and loss.
   - **(d) Longevity** – not one of the standard network criteria.

   **Remember for the exam:**

   | Criterion | Measured by |
   |---|---|
   | Performance | Transit time, response time, throughput, delay |
   | Reliability | Frequency of failure, recovery time, robustness in catastrophe |
   | Security | Protection from unauthorized access, damage, data loss |

   - Factors affecting performance: **number of users, transmission medium, hardware, software**.

   </blockquote>
   </details>

25. **Network failure is primarily a ______ issue.** *[nipu bhai mcq 515]*  
   (a) Performance  
   (b) Reliability  
   (c) Security  
   (d) Longevity

   answer: b — Reliability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Reliability.** Whether a network goes down, and how often, is a question of its reliability.

   **Reliability** means how dependable a network is – how well it keeps working over time. Following the standard network criteria (performance, reliability, security), reliability is measured by:
   - **Frequency of failure** – how often the network breaks down.
   - **Recovery time** – how long it takes to come back after a failure.
   - **Robustness in a catastrophe** – how well it survives fire, flood or a major outage.

   So a network failure is first of all a reliability problem. Two common numbers are **MTBF** (Mean Time Between Failures – higher is better) and **MTTR** (Mean Time To Repair – lower is better).

   **Why the other options are wrong:**
   - **(a) Performance** – about speed (transit time, response time, throughput), not failures.
   - **(c) Security** – about stopping unauthorized access and protecting data.
   - **(d) Longevity** – not one of the standard network criteria.

   **Remember for the exam:**
   - Network criteria: **Performance – Reliability – Security**.
   - Availability $= \dfrac{MTBF}{MTBF + MTTR}$.
   - Ways to improve reliability: redundant links (mesh), backup power, dual rings, backups and disaster recovery sites.
   - Unauthorized access and viruses → **security** issues.

   </blockquote>
   </details>

26. **______ is a network reliability issue.** *[nipu bhai mcq 515]*  
   (a) The number of users  
   (b) The type of transmission medium  
   (c) The frequency of failure  
   (d) Unauthorized access

   answer: c — The frequency of failure  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The frequency of failure.** How often a network fails is a direct measure of its reliability.

   **Reliability** describes how dependable a network is. It is measured by three things:
   - **Frequency of failure** – how often something breaks.
   - **Recovery time** – how long it takes to get the network working again.
   - **Robustness in a catastrophe** – how well it survives disasters such as fire or earthquake.

   A network with a low failure rate and fast recovery is reliable.

   **Why the other options are wrong:**
   - **(a) The number of users** – more users means more traffic and slower responses, so it affects **performance**.
   - **(b) The type of transmission medium** – the medium (copper, fibre, radio) sets the speed limit, so it mainly affects **performance**.
   - **(d) Unauthorized access** – this is a **security** issue.

   **Remember for the exam:**

   | Issue | Criterion |
   |---|---|
   | Transit time, response time, throughput, number of users, medium, hardware, software | Performance |
   | Frequency of failure, recovery time, catastrophe robustness | Reliability |
   | Unauthorized access, viruses, data loss/damage | Security |

   - Reliability numbers: **MTBF** (higher = better), **MTTR** (lower = better).

   </blockquote>
   </details>

27. **A network that requires human intervention to route signals is called a** *[nipu bhai mcq 475]*  
   (a) Bus network  
   (b) Ring network  
   (c) Star network  
   (d) T-switched network

   answer: d — T-switched network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) T-switched network.** In the quiz banks this question comes from, a network whose signals are routed by a human operator is called a T-switched network.

   The idea comes from early **telephone switching**. In the first telephone exchanges, a human **operator** sat at a switchboard and joined callers by plugging cables into sockets. The network could not route a call on its own – a person had to make every connection. Quiz sources call such a manually switched network a **T-switched network**. Modern networks do this automatically: telephone exchanges use electronic switches, and data networks use routers and switches that decide the path without human help.

   **Why the other options are wrong:**
   - **(a) Bus network** – a topology where devices share one cable; signals reach all devices without human routing.
   - **(b) Ring network** – a topology where data passes from node to node around a loop automatically.
   - **(c) Star network** – a topology where a hub or switch forwards the data automatically.

   **Remember for the exam:**
   - Bus, ring, star and mesh are **topologies** (layouts); they describe shape, not who routes the data.
   - Switching methods: **circuit switching** (dedicated path, e.g. old telephone), **packet switching** (Internet), **message switching** (store-and-forward whole messages).
   - Early telephone exchanges were **manual** (operator switchboards); the **Strowger** switch (1891) made automatic switching possible.

   </blockquote>
   </details>

28. **Working of the WAN generally involves** *[nipu bhai mcq 478]*  
   (a) Satellite  
   (b) Frame Delay  
   (c) ATM  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** WANs are built using technologies such as satellite links, Frame Relay ("Frame Delay" in the option is a misprint) and ATM.

   A **Wide Area Network (WAN)** joins LANs that are far apart – across a country or the world. Because no single cable can do that, WANs use long-distance carrier technologies:
   - **Satellite** – radio links through satellites, useful for remote areas and across oceans.
   - **Frame Relay** – a fast packet-switching WAN service that sends variable-length frames over virtual circuits; it replaced X.25.
   - **ATM** (Asynchronous Transfer Mode) – a cell-switching technology that sends fixed 53-byte cells and supports voice, video and data together.

   All three are classic WAN technologies, so "all of these" is correct.

   **Why the other options are wrong:**
   - **(a)**, **(b)** and **(c)** alone – each is only one of several WAN technologies; picking just one leaves out the others.

   **Remember for the exam:**

   | WAN technology | Key point |
   |---|---|
   | Leased line (T1/E1) | Dedicated, 1.544 / 2.048 Mbps |
   | X.25 | Old packet switching, heavy error control |
   | Frame Relay | Variable frames, faster than X.25, uses DLCI |
   | ATM | Fixed 53-byte cells, uses VPI/VCI |
   | MPLS | Label switching, modern carrier WAN |
   | Satellite / VSAT | Long delay (~250 ms one way for GEO) |

   </blockquote>
   </details>

29. **Which among the following network topologies has the highest transmission speed?** *[nipu bhai mcq 487]*  
   (a) LAN  
   (b) WAN  
   (c) MAN  
   (d) Both LAN and WAN have equal transmission speeds.

   answer: a — LAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) LAN.** A Local Area Network gives the highest data rate because its links are short, private and have little interference.

   (Note: LAN, MAN and WAN are not *topologies* – a topology is a layout like star or bus. They are network **types by size**. The question means "which network type is fastest".)

   A **LAN** covers a small area such as a building. Short cables mean signals lose little strength and pick up little noise, and the owner controls all the equipment. So LANs reach 1–10 Gbps (and more) with very low error rates. A **MAN** covers a city and a **WAN** covers a country or the world. Over long distances signals weaken, links are leased and shared by many users, and traffic crosses many routers, so speed is lower and delay and errors are higher.

   **Why the other options are wrong:**
   - **(b) WAN** – the slowest of the three because of long, shared and costly links.
   - **(c) MAN** – faster than a WAN but generally slower than a LAN.
   - **(d) Both LAN and WAN equal** – false; WAN speeds are typically far below LAN speeds.

   **Remember for the exam:**

   | Point | LAN | MAN | WAN |
   |---|---|---|---|
   | Area | Building/campus | City | Country/world |
   | Speed | Highest | Medium | Lowest |
   | Error rate | Lowest | Medium | Highest |
   | Ownership | Private | Private/public | Mostly public/leased |
   | Cost | Lowest | Medium | Highest |
   | Example | Office LAN | City cable TV | Internet |

   </blockquote>
   </details>

30. **Which topology requires a multipoint connection?** *[nipu bhai mcq 488]*  
   (a) Ring  
   (b) Bus  
   (c) Star  
   (d) Mesh

   answer: b — Bus  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Bus.** In a bus topology all devices share one cable, which is a multipoint connection.

   There are two types of line configuration:
   - **Point-to-point** – a dedicated link between exactly two devices.
   - **Multipoint (multidrop)** – one link shared by more than two devices.

   In a **bus topology**, a single long cable called the **backbone** runs through the network. Each device joins it through a short *drop line* and a *tap*, and both ends of the backbone have **terminators** to stop signals bouncing back. Every device shares this one link, so bus is the topology that uses a multipoint connection. Only one device can send at a time, and a break in the backbone stops the whole network.

   ![Bus topology showing four nodes attached by drop lines to a single backbone cable with terminators at both ends](images/computer-networks-bus-topology.webp)
   *Figure: Bus topology – all nodes share one backbone cable (multipoint). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Ring** – each device has dedicated point-to-point links to its two neighbours.
   - **(c) Star** – each device has a dedicated point-to-point link to the central hub.
   - **(d) Mesh** – each pair of devices has its own dedicated point-to-point link.

   **Remember for the exam:**

   | Topology | Line configuration |
   |---|---|
   | Bus | **Multipoint** |
   | Ring | Point-to-point |
   | Star | Point-to-point (to hub) |
   | Mesh | Point-to-point |

   - Bus uses **1 backbone + n drop lines**; needs **terminators** at both ends.
   - Classic bus Ethernet (10Base2, 10Base5) used **coaxial cable** and CSMA/CD.

   </blockquote>
   </details>

31. **Which one of the following is an architecture paradigms?** *[nipu bhai mcq 490]*  
   (a) Peer to peer  
   (b) Client-server  
   (c) HTTP  
   (d) Both Peer-to-Peer & Client-Server

   answer: d — Both Peer-to-Peer & Client-Server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both Peer-to-Peer & Client-Server.** The two main network architecture paradigms are client/server and peer-to-peer; HTTP is a protocol, not an architecture.

   An **architecture paradigm** is the overall model that decides how the computers in a network share work and talk to each other. There are two main ones:
   - **Client-server** – dedicated servers provide services; clients send requests and get responses. Control is central. Example: the web, e-mail.
   - **Peer-to-peer (P2P)** – every computer (peer) can act as both client and server and share resources directly with others. Control is spread out. Example: BitTorrent.

   Since both are architecture paradigms, option (d) is the complete answer.

   **Why the other options are wrong:**
   - **(a) Peer to peer** alone and **(b) Client-server** alone – each is correct but incomplete, as both are paradigms.
   - **(c) HTTP** – the HyperText Transfer Protocol is an application-layer **protocol** (a set of rules for web traffic). It runs on top of the client-server model; it is not an architecture.

   **Remember for the exam:**

   | Point | Client-Server | Peer-to-Peer |
   |---|---|---|
   | Server | Dedicated, always on | Any peer can serve |
   | Scalability | Server can become a bottleneck | Grows as peers join |
   | Security/management | Easier, central | Harder, spread out |
   | Examples | HTTP, FTP, SMTP, DNS | BitTorrent, Skype (early), blockchain |

   - **Hybrid** model: mixes both (e.g. a central server for lookup, peers for data transfer).

   </blockquote>
   </details>

32. **Which of the following allows LAN users to share computer programs and data?** *[nipu bhai mcq 492]*  
   (a) File server  
   (b) Network  
   (c) Communication server  
   (d) Print server

   answer: a — File server  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) File server.** A file server stores programs and data centrally so that every LAN user can share them.

   A **file server** is a computer on a LAN that holds shared files and applications on its disks. Users can open, save and run them from their own computers, subject to access rights. This keeps one central copy of data, saves disk space on each PC and makes backup and security easier. File sharing on a LAN is usually done with file-sharing protocols such as **SMB/CIFS** (Windows) or **NFS** (Unix/Linux); **FTP** (ports 20 and 21) is a different protocol used mostly for transferring files across the Internet.

   **Why the other options are wrong:**
   - **(b) Network** – the network is only the connection; the device that stores and shares programs and data is the file server.
   - **(c) Communication server** – handles external communication (remote access, modems, gateways), not shared storage.
   - **(d) Print server** – manages shared printers and print queues, not programs and data.

   **Remember for the exam:**

   | Server | Shares / does |
   |---|---|
   | File server | Files and programs (SMB, NFS) |
   | Print server | Printers |
   | Communication server | Remote/dial-in access |
   | Database server | DBMS queries |
   | Web server | Web pages (HTTP 80, HTTPS 443) |
   | FTP server | File transfer (ports 20 data, 21 control) |

   - **NAS** (Network Attached Storage) is a ready-made file server appliance.

   </blockquote>
   </details>

33. **A full-mesh network contains 10 computers. How many point-to-point links are required?** *[nipu bhai mcq 757]*  
   (a) 10  
   (b) 20  
   (c) 45  
   (d) 90

   answer: c — 45  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 45.** A full mesh of $n$ devices needs $n(n-1)/2$ links, so 10 computers need $10 \times 9 / 2 = 45$ links.

   In a **full mesh**, every device has its own dedicated point-to-point link to every other device. Count it step by step:

   Step 1: Each of the 10 computers must connect to the other 9, so each needs **9 ports**.

   Step 2: Multiplying gives $10 \times 9 = 90$. But this counts every link twice – the link A–B is counted once from A and once from B.

   Step 3: Divide by 2 to remove the double counting: $90 / 2 = 45$ links.

   **Why the other options are wrong:**
   - **(a) 10** – that is the number of cables for a **star** or **ring** of 10 devices, not a mesh.
   - **(b) 20** – has no basis in the mesh formula.
   - **(d) 90** – this is $n(n-1)$, the total number of **ports** (or the number of links if each simplex link is counted separately); it counts each duplex link twice.

   **Remember for the exam:**

   | Topology (n devices) | Links / cables |
   |---|---|
   | Full mesh (duplex) | $n(n-1)/2$ |
   | Full mesh, ports per device | $n-1$ |
   | Full mesh, total ports | $n(n-1)$ |
   | Star | $n$ |
   | Ring | $n$ |
   | Bus | 1 backbone + $n$ drop lines |

   - Quick values: 4 → 6, 5 → 10, 6 → 15, 8 → 28, 10 → 45, 12 → 66 links.

   </blockquote>
   </details>

34. **ICMP (Internet Control Message) Protocol is** *[nipu bhai mcq 474]*  
   (a) A protocol used to dynamically bind a high level IP Address to a low-level physical hardware address.  
   (b) A protocol for transferring files from one machine to another.  
   (c) A protocol used to monitor computers.  
   (d) A protocol that handles error and control messages.

   answer: d — A protocol that handles error and control messages.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A protocol that handles error and control messages.** ICMP (Internet Control Message Protocol) is the helper protocol of IP. Routers and hosts use it to report problems and to send small control messages.

   **Why it is right:** IP itself is *unreliable* — it just sends packets and does not tell anyone when something goes wrong. ICMP fills this gap. When a router has to drop a packet, it sends an ICMP message back to the sender to say why. ICMP works at the **network layer** (Layer 3) and its messages travel inside IP packets (IP protocol number 1). Two kinds of message exist:
   - **Error-reporting messages** — Destination Unreachable, Time Exceeded, Source Quench, Parameter Problem, Redirect.
   - **Query messages** — Echo Request / Echo Reply (used by `ping`), Timestamp Request / Reply.

   **Why the other options are wrong:**
   - **(a)** Binding an IP address to a hardware (MAC) address is the job of **ARP**.
   - **(b)** Moving files between machines is the job of **FTP** (or TFTP).
   - **(c)** Monitoring and managing network devices is the job of **SNMP**.

   **Remember for the exam:**

   | ICMP type | Message | Used by |
   |---|---|---|
   | 0 | Echo Reply | ping |
   | 3 | Destination Unreachable | error report |
   | 5 | Redirect | router tells host a better route |
   | 8 | Echo Request | ping |
   | 11 | Time Exceeded (TTL = 0) | traceroute |

   - ICMP never reports an error about another ICMP error message.
   - ICMPv6 (for IPv6) also does the job of ARP through *Neighbor Discovery*.

   </blockquote>
   </details>

35. **Which type of network shares the communication channel among all the machines?** *[nipu bhai mcq 488]*  
   (a) anycast network  
   (b) multicast network  
   (c) unicast network  
   (d) broadcast network

   answer: d — broadcast network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) broadcast network.** In a broadcast network all machines share one single communication channel, so a packet sent by any machine is received by every other machine on it.

   **Why it is right:** A *broadcast network* (also called a multi-access or shared-medium network) has only one channel. When one station transmits, every station hears the frame. Each station then checks the destination address inside the frame: if the address is its own it keeps the frame, otherwise it ignores it. Classic Ethernet on a bus or hub and wireless LANs (Wi-Fi) work this way. Because all stations share the channel, only one can talk at a time, so a *medium access control* method such as CSMA/CD or CSMA/CA is needed to avoid or handle collisions.

   The opposite design is a **point-to-point network**, where each pair of machines has its own dedicated link.

   **Why the other options are wrong:**
   - **(a) Anycast** sends data to the *nearest one* of a group of receivers; it describes delivery, not a shared channel.
   - **(b) Multicast** sends data to a *chosen group* of stations, not to everyone.
   - **(c) Unicast** sends data to *one* specific station.

   **Remember for the exam:**

   | Delivery type | Receivers |
   |---|---|
   | Unicast | one to one |
   | Multicast | one to a group |
   | Broadcast | one to all |
   | Anycast | one to the nearest member of a group |

   - IPv4 broadcast address of a subnet = last address of the subnet; limited broadcast = `255.255.255.255`.
   - IPv6 has **no broadcast**; it uses multicast instead.
   - MAC broadcast address = `FF:FF:FF:FF:FF:FF`.

   </blockquote>
   </details>

36. **The topology with highest reliability is** *[nipu bhai mcq 441]*  
   (a) Bus topology  
   (b) Star topology  
   (c) Ring topology  
   (d) Mesh topology

   answer: d — Mesh topology  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Mesh topology.** In a full mesh every device has its own dedicated point-to-point link to every other device, so if one link fails the data simply takes another path.

   **Why it is right:** *Reliability* means the network keeps working when something breaks. In a mesh there are many alternative paths between any two devices. A broken cable affects only the two devices on that cable, and even they can still talk through other devices. A dedicated link also carries traffic for only two devices, so there is no sharing, less congestion and better privacy. The price is cost: a full mesh of $n$ devices needs $n(n-1)/2$ cables and each device needs $n-1$ ports.

   ![Mesh topology in which every computer has a direct cable to every other computer](images/computer-networks-mesh-topology.webp)
   *Figure: Mesh topology. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Bus** — one backbone cable; if it breaks, the whole network stops.
   - **(b) Star** — every device depends on the central hub/switch; if the hub fails, everything fails.
   - **(c) Ring** — a break in a (single) ring can stop traffic for all devices.

   **Remember for the exam:**

   | Topology | Cables for n devices | Single point of failure |
   |---|---|---|
   | Mesh | n(n-1)/2 | none |
   | Star | n | central hub |
   | Bus | 1 backbone + drop lines | backbone |
   | Ring | n | any link (single ring) |

   - Most reliable / most expensive: **mesh**. Easiest to install and add devices: **star**. Cheapest cabling: **bus**.
   - Example: 5 devices in full mesh need 5 x 4 / 2 = **10** links and 4 ports per device.

   </blockquote>
   </details>

37. **How do two devices become part of a network?** *[nipu bhai mcq 488]*  
   (a) PIDs of the processes running of different devices are same  
   (b) a process in one device is able to exchange information with a process in another device  
   (c) a process is active and another is inactive  
   (d) a process is running on both devices

   answer: b — a process in one device is able to exchange information with a process in another device  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) a process in one device is able to exchange information with a process in another device.** Two devices are said to be in a network when a program running on one can send data to, and receive data from, a program running on the other.

   **Why it is right:** A *process* is a program that is running. Networking is really communication between processes, not between boxes. For example, your web browser (a process on your laptop) talks to a web server program (a process on a remote machine). For this to happen there must be a link (wired or wireless) and both sides must follow the same set of rules, called a *protocol*. Once process-to-process data exchange is possible, the two devices are part of the same network. This is also why the transport layer uses **port numbers** — they identify which process on a host should get the data.

   **Why the other options are wrong:**
   - **(a)** A PID (process ID) is a local number given by each operating system. Equal PIDs mean nothing for networking.
   - **(c)** One active and one inactive process cannot exchange anything.
   - **(d)** Processes simply running on both devices is not enough; they must actually be able to communicate.

   **Remember for the exam:**
   - Host-to-host delivery: **network layer** (IP address).
   - Process-to-process delivery: **transport layer** (port number).
   - Node-to-node (hop-to-hop) delivery: **data link layer** (MAC address).
   - Socket = IP address + port number; it identifies one end of a process-to-process connection.

   </blockquote>
   </details>

38. **How many digits of the network user Address are known as the DNIC (Data Network Identification Code)?** *[nipu bhai mcq 468]*  
   (a) First three  
   (b) First four  
   (c) First five  
   (d) First seven

   answer: b — First four  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) First four.** In the ITU-T X.121 numbering plan for public data networks, the **DNIC (Data Network Identification Code)** is the first four digits of the international data number.

   **Why it is right:** X.121 is the addressing plan used by older public data networks such as X.25 packet networks. A full international data number is split like this:
   - **DNIC — 4 digits.** The first 3 digits are the **DCC (Data Country Code)**, which identifies the country. The 4th digit identifies a particular network inside that country.
   - **NTN (Network Terminal Number)** — up to 10 more digits that identify the terminal on that network.

   So a country with one DCC can have up to 10 public data networks (network digit 0 to 9). The ITU assigns the DCCs, and each country's regulator assigns the network digit.

   **Why the other options are wrong:**
   - **(a) First three** — that is only the Data Country Code, not the whole DNIC.
   - **(c) First five** and **(d) First seven** — too many; the DNIC is fixed at four digits.

   **Remember for the exam:**

   | Part | Digits | Meaning |
   |---|---|---|
   | DCC | 3 | country |
   | Network digit | 1 | network within the country |
   | DNIC = DCC + network digit | 4 | identifies the data network |
   | NTN | up to 10 | terminal on the network |

   - Full X.121 address: up to **14 digits** (4-digit DNIC + up to 10-digit NTN).
   - X.121 addresses are used by **X.25** networks.

   </blockquote>
   </details>

39. **Match List-I with List-II** *[nipu bhai mcq 761]*  
   | List-I | List-II |
   |---|---|
   | A. NAT | P. Logically separates a Layer-2 network |
   | B. VLAN | Q. Translates private and public addresses |
   | C. VPN | R. Provides secure communication over an untrusted network |
   | D. Firewall | S. Controls traffic according to security rules |
   | | A | B | C | D |
   |---|---|---|---|---|
   | a) | Q | P | R | S |
   | b) | P | Q | S | R |
   | c) | Q | R | P | S |
   | d) | S | P | R | Q |

   (a)   
   (b)   
   (c)   
   (d) 

   answer: a —   

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A-Q, B-P, C-R, D-S.** NAT translates addresses, a VLAN splits a Layer-2 network, a VPN gives a secure tunnel over an untrusted network, and a firewall filters traffic by security rules.

   **Why it is right:**
   - **NAT (Network Address Translation) → Q.** NAT runs on a router. It swaps private addresses (like `192.168.x.x`) for a public address when packets leave the network, and swaps them back for replies. This lets many devices share one public IP.
   - **VLAN (Virtual LAN) → P.** A VLAN divides one physical switch into several logical Layer-2 networks. Each VLAN is a separate *broadcast domain*, even though the devices share the same hardware.
   - **VPN (Virtual Private Network) → R.** A VPN builds an encrypted *tunnel* across an untrusted network such as the Internet, so data stays private.
   - **Firewall → S.** A firewall checks every packet against a set of rules (rule base) and allows or blocks it.

   **Why the other options are wrong:**
   - **(b)** swaps NAT and VLAN, and swaps VPN and firewall.
   - **(c)** gives VLAN the VPN job and VPN the VLAN job.
   - **(d)** gives NAT the firewall job and the firewall the NAT job.

   **Remember for the exam:**

   | Technology | Layer (mainly) | Key standard / protocol |
   |---|---|---|
   | VLAN | Layer 2 | IEEE 802.1Q tagging |
   | NAT / PAT | Layer 3 (and 4 for PAT) | RFC 3022 |
   | VPN | Layer 2/3 | IPsec, SSL/TLS, L2TP, PPTP |
   | Firewall | Layer 3 to 7 | packet filter, stateful, proxy |

   - Private IPv4 ranges used with NAT: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.
   - Inter-VLAN traffic needs a **router** or a **Layer-3 switch**.

   </blockquote>
   </details>

## Network Devices & Configuration (31)

1. **The device that connects different networks and forwards packets using IP addresses is a** *[nipu bhai mcq clouditorg exam]*  
   (a) hub  
   (b) router  
   (c) repeater  
   (d) switch

   answer: b — router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) router.** A router joins different networks and decides where to send each packet by looking at its destination **IP address**.

   **Why it is right:** A router works at the **network layer** (Layer 3). Each router keeps a *routing table*, which lists known networks and the next hop to reach them. When a packet arrives, the router reads the destination IP address, finds the best match in the table, and forwards the packet out of the right interface. Routing tables are filled by hand (static routes) or by routing protocols such as RIP, OSPF and BGP. Routers also separate *broadcast domains*: a broadcast on one network does not cross into another.

   **Why the other options are wrong:**
   - **(a) Hub** — a Layer-1 device that copies bits to all ports; it reads no address at all.
   - **(c) Repeater** — a Layer-1 device that only regenerates a weak signal.
   - **(d) Switch** — a Layer-2 device that forwards frames inside one LAN using **MAC** addresses, not IP addresses.

   **Remember for the exam:**

   | Device | OSI layer | Uses | Breaks collision domain? | Breaks broadcast domain? |
   |---|---|---|---|---|
   | Hub / Repeater | 1 | signals | No | No |
   | Bridge / Switch | 2 | MAC address | Yes | No |
   | Router | 3 | IP address | Yes | Yes |
   | Gateway | up to 7 | protocol conversion | Yes | Yes |

   </blockquote>
   </details>

2. **A switch forwards frames using the** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) MAC address table  
   (b) IP routing table only  
   (c) DNS cache  
   (d) port number list

   answer: a — MAC address table  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) MAC address table.** A switch reads the destination MAC address of each frame and looks it up in its MAC address table to find the one port where that device lives.

   **Why it is right:** A switch works at the **data link layer** (Layer 2). It *learns* addresses by itself: whenever a frame comes in, the switch writes the frame's **source** MAC address and the incoming port into its MAC address table (on Cisco it is also called the *CAM table*). To forward a frame, it looks up the **destination** MAC address:
   - **Found** → send the frame out of that one port only (*forwarding*).
   - **Not found** → send it out of every port except the one it came in on (*flooding*).
   - **Destination is on the same port it came from** → drop it (*filtering*).

   Entries age out (about 300 seconds by default) if the device stays silent.

   **Why the other options are wrong:**
   - **(b) IP routing table** — used by routers (Layer 3), not by a plain Layer-2 switch.
   - **(c) DNS cache** — stores name-to-IP lookups on hosts; it has nothing to do with frame forwarding.
   - **(d) Port number list** — port numbers (like 80, 443) are Layer-4 ideas used by TCP/UDP, not by a switch.

   **Remember for the exam:**
   - Switch = **multiport bridge**; every switch port is its own **collision domain**, but all ports are one **broadcast domain** (unless VLANs are used).
   - Switching methods: *store-and-forward* (checks CRC), *cut-through* (reads only destination MAC), *fragment-free* (reads first 64 bytes).
   - Cisco command to see the table: `show mac address-table`.

   </blockquote>
   </details>

3. **Which device sends incoming data to all of its ports?** *[nipu bhai mcq clouditorg exam]*  
   (a) switch  
   (b) router  
   (c) firewall  
   (d) hub

   answer: d — hub  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) hub.** A hub is a Layer-1 device: whatever signal comes in on one port is copied out to all the other ports, without looking at any address.

   **Why it is right:** A hub works at the **physical layer**. It only understands electrical signals (bits), so it cannot tell which computer a frame is meant for. It simply repeats the signal to every port. Each computer then checks the frame and drops it if it is not addressed to it. Because all ports share the same bandwidth, two computers sending at once cause a **collision** — the whole hub is one collision domain. This wastes bandwidth and is insecure, since every device sees every frame. That is why hubs have been replaced by switches.

   **Why the other options are wrong:**
   - **(a) Switch** — learns MAC addresses and sends a frame only to the port of the destination (it floods only unknown or broadcast frames).
   - **(b) Router** — forwards packets between networks using IP addresses; it never floods data to all ports.
   - **(c) Firewall** — checks traffic against rules and allows or blocks it.

   **Remember for the exam:**
   - Hub = **multiport repeater**; works in **half-duplex**.
   - Hub: 1 collision domain, 1 broadcast domain.
   - Switch: 1 collision domain **per port**, 1 broadcast domain.
   - Router: 1 broadcast domain **per interface**.
   - Types of hub: *active* (regenerates signal), *passive* (just passes it), *intelligent/smart* (has management features).

   </blockquote>
   </details>

4. **Which is true about ping command?** *[nipu bhai mcq clouditorg exam]*  
   (a) Ping stands for Packet Internet Generator  
   (b) checks port-level connectivity  
   (c) summarizes packet loss and round-trip delay between two IP endpoints  
   (d) activates RARP protocol

   answer: c — summarizes packet loss and round-trip delay between two IP endpoints  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) summarizes packet loss and round-trip delay between two IP endpoints.** At the end of a run, `ping` prints how many packets were sent, how many came back (packet loss) and the minimum / average / maximum round-trip time (RTT).

   **Why it is right:** `ping` sends ICMP **Echo Request** messages to a target IP address. If the target is reachable, it answers with ICMP **Echo Reply** messages. For every reply, ping measures the *round-trip time* — the time from sending the request until the reply arrives. At the end it shows a summary such as `4 packets transmitted, 4 received, 0% packet loss` and `rtt min/avg/max`. So ping answers two questions: "Is the host reachable?" and "How long is the delay?"

   **Why the other options are wrong:**
   - **(a)** Ping is usually expanded as **Packet Internet Groper**, not "Generator" (the name also comes from sonar's "ping" sound).
   - **(b)** ICMP has no port numbers, so ping cannot check whether a TCP/UDP **port** is open. Tools like `telnet`, `nc` or `nmap` do that.
   - **(d)** Ping uses ICMP; it has nothing to do with **RARP** (which finds an IP address from a MAC address).

   **Remember for the exam:**

   | Tool | What it does | Protocol |
   |---|---|---|
   | ping | reachability + RTT + packet loss | ICMP Echo Request (8) / Echo Reply (0) |
   | traceroute / tracert | lists every router (hop) on the path | increasing TTL, ICMP Time Exceeded (11) |
   | ipconfig / ifconfig | shows local IP settings | — |
   | nslookup / dig | DNS lookup | DNS |
   | netstat | shows open connections and ports | — |

   - `ping 127.0.0.1` tests the host's own TCP/IP stack (loopback).

   </blockquote>
   </details>

5. **Second name of proxy server is** *[nipu bhai mcq clouditorg exam]*  
   (a) Proxy tools  
   (b) Application proxy  
   (c) Application-level gateway  
   (d) All of these

   answer: c — Application-level gateway  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Application-level gateway.** A proxy server that sits between users and outside servers and checks requests at the application layer is called an *application-level gateway* (also known as a proxy firewall).

   **Why it is right:** A proxy server works **on behalf of** the client. The user's browser sends its request to the proxy, not straight to the Internet. The proxy reads the full application message (for example the HTTP request), checks it against rules, and then makes a fresh connection to the real server itself. The inside network therefore never connects directly to the outside. Because this checking happens at the application layer (Layer 7), the textbook name for this kind of firewall is **application-level gateway**. It can, for example, allow HTTP `GET` but block `PUT`, or block certain websites. It is slower than a packet filter because it must open and read every message.

   **Why the other options are wrong:**
   - **(a) Proxy tools** — not a recognised name for a proxy server.
   - **(b) Application proxy** — this is a loose description, but the standard textbook (Forouzan) second name is *application-level gateway*.
   - **(d) All of these** — wrong because "proxy tools" is not a proper name for it.

   **Remember for the exam:**

   | Firewall type | Works at | Checks |
   |---|---|---|
   | Packet-filter firewall | Layer 3/4 | IP addresses, ports, protocol |
   | Stateful inspection firewall | Layer 3/4 | packets + connection state |
   | Application-level gateway (proxy) | Layer 7 | content of the message |
   | Circuit-level gateway | Layer 5 (session) | TCP handshake only |

   - An application gateway placed on the outer edge of a network is often called a **bastion host**.
   - *Forward proxy* hides clients; *reverse proxy* hides servers.

   </blockquote>
   </details>

6. **Which utility uses TTL to elicit ICMP errors?** *[nipu bhai mcq clouditorg exam]*  
   (a) Ping  
   (b) Route  
   (c) Traceroute  
   (d) Ifconfig

   answer: c — Traceroute  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Traceroute.** Traceroute deliberately sends packets with a small, increasing **TTL** so that each router on the path drops one and replies with an ICMP *Time Exceeded* error.

   **Why it is right:** Every IP packet has a **TTL (Time To Live)** field. Each router lowers it by 1; when it becomes 0 the router drops the packet and sends an ICMP **Time Exceeded** (type 11) message back to the sender. Traceroute uses this on purpose:
   - Step 1: send a packet with TTL = 1 → the 1st router replies → its address is learned.
   - Step 2: send a packet with TTL = 2 → the 2nd router replies.
   - Step 3: keep going until the destination itself replies (Echo Reply, or *Port Unreachable* for UDP probes).

   It usually sends 3 probes per hop and shows the delay of each, so you see every router (hop) and its delay.

   ![A local host connected to a remote host through a chain of routers; traceroute discovers each router one hop at a time](images/computer-networks-traceroute-working.png)
   *Figure: The path traceroute discovers, hop by hop. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Ping** — sends ICMP Echo Requests with a normal TTL; it tests reachability, not each hop.
   - **(b) Route** — shows or edits the local routing table.
   - **(d) Ifconfig** — shows or sets the local network interface settings.

   **Remember for the exam:**
   - Windows command: `tracert`; Linux/macOS: `traceroute`.
   - Linux traceroute sends **UDP** probes by default; Windows tracert sends **ICMP Echo** probes.
   - `* * *` in the output = that router did not reply (often blocked by a firewall).
   - `pathping` (Windows) = ping + tracert combined.

   </blockquote>
   </details>

7. **Which is not a networking device?** *[nipu bhai mcq clouditorg exam]*  
   (a) Hub  
   (b) Switch  
   (c) Bridge  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** Hub, switch and bridge are all networking devices, so none of the listed items is a "non-networking" device.

   **Why it is right:** A *networking device* is hardware that connects computers and moves data between them. All three options do this:
   - **Hub** — a Layer-1 device that joins many computers and repeats every signal to all ports.
   - **Switch** — a Layer-2 device that forwards frames only to the right port using MAC addresses.
   - **Bridge** — a Layer-2 device that joins two LAN segments and filters frames by MAC address.

   Since every option is a networking device, the correct choice is "None of these". Exams often put a non-network item such as *CPU*, *keyboard* or *monitor* in this kind of question — those are computer components, not networking devices.

   **Why the other options are wrong:**
   - **(a) Hub**, **(b) Switch**, **(c) Bridge** — each is a real networking device, so none of them can be "not a networking device".

   **Remember for the exam:**

   | Device | Layer | Main idea |
   |---|---|---|
   | Repeater | 1 | regenerates a weak signal |
   | Hub | 1 | multiport repeater |
   | Bridge | 2 | joins 2 LAN segments, filters by MAC |
   | Switch | 2 | multiport bridge |
   | Router | 3 | joins networks, uses IP |
   | Brouter | 2 + 3 | bridge + router |
   | Gateway | up to 7 | joins networks with different protocols |
   | NIC | 1 + 2 | connects a computer to the network |

   </blockquote>
   </details>

8. **Which of the following devices forwards packets between networks by processing the routing information included in the packet?** *[nipu bhai mcq 488]*  
   (a) firewall  
   (b) bridge  
   (c) hub  
   (d) router

   answer: d — router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) router.** A router reads the routing information (the destination IP address) in each packet and uses its routing table to forward the packet from one network to another.

   **Why it is right:** A router is a **Layer-3 (network layer)** device that connects two or more different networks, for example your home LAN and your ISP. For every incoming packet it:
   - reads the destination IP address in the IP header,
   - looks for the best matching route in its **routing table** (longest prefix match),
   - lowers the TTL by 1 and sends the packet out of the chosen interface toward the next hop.

   Routing tables are built by hand (static routing) or learned automatically through **routing protocols** such as RIP (distance vector, hop count), OSPF (link state, cost) and BGP (between ISPs / autonomous systems). On the Internet, routers do all the traffic-directing work.

   **Why the other options are wrong:**
   - **(a) Firewall** — allows or blocks traffic by security rules; its job is protection, not path selection.
   - **(b) Bridge** — forwards frames *inside* a LAN using MAC addresses; it does not move packets between different networks.
   - **(c) Hub** — repeats bits to every port; it reads no address at all.

   **Remember for the exam:**

   | Routing protocol | Type | Metric |
   |---|---|---|
   | RIP | distance vector | hop count (max 15) |
   | OSPF | link state | cost (bandwidth) |
   | EIGRP | advanced distance vector (Cisco) | bandwidth + delay |
   | BGP | path vector | AS path / policy |

   - Router = Layer 3; separates both collision and broadcast domains.

   </blockquote>
   </details>

9. **A bridge can—** *[nipu bhai mcq 443]*  
   (a) Filter a frame  
   (b) Forward a frame  
   (c) Extend a LAN  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** A bridge can filter a frame, forward a frame and extend a LAN — all three are its normal jobs.

   **Why it is right:** A *bridge* is a **Layer-2 (data link)** device that connects two LAN segments that use the same protocol. It keeps a table of MAC addresses and the side (port) each one is on. For every frame it:
   - **Filters** — if the destination is on the same side the frame came from, the bridge drops it, so local traffic stays local.
   - **Forwards** — if the destination is on the other side, the bridge passes it across.
   - **Extends the LAN** — by joining two segments, it makes them behave as one bigger LAN and also regenerates the frame, so the network can reach farther.

   A *transparent bridge* learns its table automatically by watching source MAC addresses, so hosts do not even know it is there.

   **Why the other options are wrong:**
   - **(a)**, **(b)** and **(c)** are each only one of the bridge's jobs. Since a bridge does all three, choosing just one is incomplete.

   **Remember for the exam:**
   - Bridge **does** divide collision domains (each port = one collision domain).
   - Bridge **does not** divide broadcast domains (broadcasts cross it).
   - Types: *transparent* (learning) bridge, *source-routing* bridge (Token Ring), *translational* bridge (joins different LAN types, e.g. Ethernet and Token Ring).
   - Bridges use the **Spanning Tree Protocol (IEEE 802.1D)** to avoid loops.
   - A switch is a **multiport bridge**.

   </blockquote>
   </details>

10. **Which of the following items is not used in local area network (LAN)?** *[nipu bhai mcq 443]*  
   (a) Computer  
   (b) Modem  
   (c) Printer  
   (d) Cable

   answer: b — Modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Modem.** A LAN is built from computers, shared devices like printers, cables and connecting devices like switches; a modem is not needed inside a LAN.

   **Why it is right:** A **LAN (Local Area Network)** links devices in a small area such as an office or a building. All its devices already use digital signals over the same cables or Wi-Fi, so no conversion is needed. A **modem** (modulator-demodulator) is used when digital data must travel over an analog line, such as a telephone line, usually over long distances to an ISP. In other words, a modem connects a network to the *outside* (a WAN or the Internet); it is not a building block of the LAN itself.

   **Why the other options are wrong:**
   - **(a) Computer** — the main nodes of any LAN.
   - **(c) Printer** — a shared resource; sharing printers is one of the main reasons to build a LAN.
   - **(d) Cable** — the transmission medium (twisted pair, coaxial or fiber) that links LAN devices.

   **Remember for the exam:**
   - Parts of a LAN: nodes (computers, printers, servers), **NIC**, cables, **hub/switch**, and often a server.
   - Common LAN technologies: **Ethernet (IEEE 802.3)**, **Wi-Fi (IEEE 802.11)**, Token Ring (IEEE 802.5).
   - Typical LAN cable: twisted pair (Cat5e/Cat6) with **RJ-45** connectors; maximum length about 100 m.
   - Modem is needed for: dial-up, DSL, cable Internet — i.e. links to a WAN.

   </blockquote>
   </details>

11. **Different computers are connected to a LAN by a cable and** *[nipu bhai mcq 443]*  
   (a) Modem  
   (b) Interface card  
   (c) Special wires  
   (d) Telephone lines

   answer: b — Interface card  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Interface card.** Each computer joins a LAN through a cable plugged into its **network interface card (NIC)**.

   **Why it is right:** A **NIC (Network Interface Card)**, also called a network adapter or LAN card, is the hardware that lets a computer talk on a network. It has a port (for example an RJ-45 socket for Ethernet) where the LAN cable is plugged in, or an antenna for Wi-Fi. The NIC turns the computer's data into signals on the cable and back again. Every NIC has a unique 48-bit **MAC address** burned in by the maker, which LAN devices such as switches use to deliver frames. So the two basic needs for a wired LAN connection are a **cable** and a **NIC**.

   **Why the other options are wrong:**
   - **(a) Modem** — converts digital data to analog for telephone/cable lines to reach a WAN or ISP; not needed to join a LAN.
   - **(c) Special wires** — LANs use standard cables (twisted pair, coax, fiber), not "special wires".
   - **(d) Telephone lines** — used by dial-up or DSL links to the outside world, not to join computers in a LAN.

   **Remember for the exam:**
   - NIC works at **Layer 1 and Layer 2** (physical + data link).
   - MAC address = **48 bits** (6 bytes), written in hex, e.g. `00:1A:2B:3C:4D:5E`; first 24 bits = **OUI** (maker's ID).
   - Common LAN connector: **RJ-45**; telephone connector: **RJ-11**.

   </blockquote>
   </details>

12. **Which of the following is/are true regarding a bridge?** *[nipu bhai mcq 448]*  
   (a) Bridge reduce collision domain.  
   (b) Bridge is use to Connect two or more LAN segment.  
   (c) Bridge is Data link layer device.  
   (d) Bridge reduce broadcast domain.

   answer: a, b, c — Bridge reduce collision domain.; Bridge is use to Connect two or more LAN segment.; Bridge is Data link layer device.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a), (b) and (c) are true; (d) is false.** A bridge is a data link layer device that joins LAN segments and reduces collision domains, but it does **not** reduce the broadcast domain.

   **Why it is right:**
   - **(c) Data link layer device — true.** A bridge reads MAC addresses in frames, which is Layer-2 information.
   - **(b) Connects two or more LAN segments — true.** That is the main job of a bridge.
   - **(a) Reduces the collision domain — true.** A *collision domain* is a part of the network where two frames sent at the same time can crash into each other. Each bridge port is a separate collision domain, so a frame on one side does not collide with a frame on the other side.
   - **(d) Reduces the broadcast domain — false.** A *broadcast domain* is the set of devices that receive a broadcast frame (destination `FF:FF:FF:FF:FF:FF`). A bridge forwards broadcasts to all its ports, so everything on both sides is still one broadcast domain. Only a **router** (or VLANs on a switch) splits broadcast domains.

   **Remember for the exam:**

   | Device | Collision domains | Broadcast domains |
   |---|---|---|
   | Hub (n ports) | 1 | 1 |
   | Bridge / Switch (n ports) | n | 1 |
   | Router (n interfaces) | n | n |

   - Example: a 24-port switch with no VLANs = 24 collision domains, 1 broadcast domain.

   </blockquote>
   </details>

13. **A T-switch is used to** *[nipu bhai mcq 454]*  
   (a) Control how messages are passed between computers.  
   (b) Echo every character that is received.  
   (c) Transmit characters one at a time.  
   (d) Rearrange the connections between computing equipments.

   answer: d — Rearrange the connections between computing equipments.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Rearrange the connections between computing equipments.** A T-switch is a simple switch box that lets you change which devices are linked to each other, for example letting two computers share one printer.

   **Why it is right:** A *T-switch* (also called a switch box or data switch) has one common port and two or more device ports, shaped like the letter "T" in its simplest form. By turning a knob or pressing a button, you choose which device is connected to the common port. Common uses were:
   - two computers sharing one printer or modem,
   - one computer choosing between two printers,
   - switching a serial (RS-232) line between several terminals.

   So its job is to **rearrange the physical connections** between pieces of computing equipment without unplugging cables. Units with 2, 4 or 6 device ports existed.

   **Why the other options are wrong:**
   - **(a)** Controlling how messages are passed between computers is the job of a **protocol** or a communication controller, not a manual switch box.
   - **(b)** Echoing every received character is **echoplex** (echo checking), a terminal feature.
   - **(c)** Sending characters one at a time is **serial / asynchronous transmission**, not what a T-switch does.

   **Remember for the exam:**
   - **Null modem** — joins two DTEs (computers) directly without modems.
   - **Multiplexer** — combines many signals onto one line.
   - **Concentrator** — combines many low-speed lines into fewer higher-speed lines.
   - **Patch panel** — a passive panel where cables are re-connected by hand.

   </blockquote>
   </details>

14. **Null modems are a type of** *[nipu bhai mcq 455]*  
   (a) Modem eliminator  
   (b) Modem  
   (c) Multiplexer  
   (d) Protocol converter

   answer: a — Modem eliminator  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Modem eliminator.** A null modem connects two computers (DTEs) directly by crossing their wires, so it removes the need for a pair of modems — that is why it is called a *modem eliminator*.

   **Why it is right:** In RS-232 serial communication, a **DTE (Data Terminal Equipment)** such as a computer normally talks to a **DCE (Data Circuit-terminating Equipment)** such as a modem. Two computers close to each other do not need modems at all. A *null modem* cable or adapter connects DTE to DTE directly by crossing the lines:
   - Transmit Data (TD) ↔ Receive Data (RD)
   - Request To Send (RTS) ↔ Clear To Send (CTS)
   - Data Terminal Ready (DTR) ↔ Data Set Ready (DSR)

   Each computer then "sees" what it expects to see from a modem, even though no modem exists. The name means "a modem of nothing": it provides the DTE-DCE interface **without** the DCEs.

   **Why the other options are wrong:**
   - **(b) Modem** — a null modem does no modulation or demodulation at all.
   - **(c) Multiplexer** — combines several signals onto one channel; a null modem links just two devices.
   - **(d) Protocol converter** — changes one protocol into another; a null modem only re-wires signals.

   **Remember for the exam:**
   - DTE = computer/terminal; DCE = modem.
   - Null modem = DTE to DTE; straight-through serial cable = DTE to DCE.
   - RS-232 connectors: **DB-25** and **DB-9**.
   - Ethernet equivalent idea: a **crossover cable** joins two PCs directly.

   </blockquote>
   </details>

15. **A hub in network is** *[nipu bhai mcq 455]*  
   (a) A multiport signal repeater or concentrator.  
   (b) A multiplug like device to allow many computers to be connected.  
   (c) The server which serves every node.  
   (d) The central power supply.

   answer: a — A multiport signal repeater or concentrator.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A multiport signal repeater or concentrator.** A hub takes the signal arriving on one port, regenerates it and sends it out of all its other ports, so it is simply a repeater with many ports.

   **Why it is right:** A *repeater* is a Layer-1 device that cleans up and boosts a weak signal. A **hub** does the same thing but has many ports (4, 8, 16, 24...). Every computer in a star-shaped LAN plugs into the hub, so the hub is the central meeting point — that is why it is also called a **concentrator**. All devices connected to a hub form one network segment: they share the same bandwidth, one collision domain and one broadcast domain. The hub never looks at MAC or IP addresses.

   **Why the other options are wrong:**
   - **(b)** A "multiplug" suggests a power strip. A hub does carry data between computers, but describing it as a plug board misses its real job of repeating signals.
   - **(c)** A server provides services (files, web pages) to clients; a hub provides no services and stores nothing.
   - **(d)** A hub is not a power supply for the network.

   **Remember for the exam:**
   - Hub types: **active** (regenerates signal, needs power), **passive** (just connects, no power), **intelligent** (adds management/monitoring).
   - Hub works in **half-duplex** and uses **CSMA/CD**.
   - Hub = Layer 1; switch = Layer 2; router = Layer 3.
   - A hub forms a **physical star** but a **logical bus** (everyone hears everything).
   - Ethernet's old **5-4-3 rule**: at most 5 segments, 4 repeaters/hubs, 3 populated segments in one collision domain.

   </blockquote>
   </details>

16. **In a network of LANs connected by bridges, packets are sent from one LAN to another through intermediate bridges. Since more than one path may exist between two LANs, packets may have to be routed through multiple bridges. Why is the spanning tree algorithm used for bridge-routing?** *[nipu bhai mcq 459]*  
   (a) For shortest path routing between LANS  
   (b) For avoiding loops in the routing paths  
   (c) For fault tolerance  
   (d) For minimizing collisions

   answer: b — For avoiding loops in the routing paths  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) For avoiding loops in the routing paths.** The spanning tree algorithm switches off extra (redundant) bridge links so that only one active path exists between any two LANs, which removes loops.

   **Why it is right:** Engineers add extra bridge links for backup, but extra links create **loops**. A loop is deadly at Layer 2 because Ethernet frames have no TTL field: a broadcast frame keeps going round forever, causing a **broadcast storm**, duplicate frames and an unstable MAC table. The **Spanning Tree Protocol (STP, IEEE 802.1D)** fixes this. The bridges exchange messages called **BPDUs (Bridge Protocol Data Units)** and:
   - Step 1: elect a **root bridge** — the one with the lowest Bridge ID (priority + MAC address).
   - Step 2: every other bridge picks its **root port** — its port with the lowest path cost to the root.
   - Step 3: each LAN segment picks one **designated port**.
   - Step 4: every remaining port is put in the **blocking** state.

   The result is a loop-free tree. If an active link fails, STP unblocks a backup port.

   ![Three switches exchange BPDUs; the switch with the lowest Bridge ID, SW1, is elected the root switch](images/computer-networks-stp-root-switch-election.png)
   *Figure: Root switch election in STP. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a)** STP does not look for the shortest path between LANs; it only keeps a loop-free tree, which may not be the shortest path.
   - **(c)** Fault tolerance comes from the redundant links themselves; STP merely keeps them blocked until needed.
   - **(d)** Collisions are reduced by splitting collision domains, not by STP.

   **Remember for the exam:**
   - STP port states: Blocking → Listening → Learning → Forwarding (and Disabled).
   - Default bridge priority = **32768**; lowest Bridge ID wins.
   - Faster versions: **RSTP (802.1w)**, **MSTP (802.1s)**; Cisco: **PVST+** (one tree per VLAN).

   </blockquote>
   </details>

17. **Which of the following statements is FALSE regarding a bridge?** *[nipu bhai mcq 460]*  
   (a) Bridge is a layer 2 device  
   (b) Bridge reduces collision domain  
   (c) Bridge is used to connect two or more LAN segments  
   (d) Bridge reduces broadcast domain

   answer: d — Bridge reduces broadcast domain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Bridge reduces broadcast domain.** This statement is false: a bridge forwards broadcast frames to all its ports, so it does not break up the broadcast domain.

   **Why it is right:** Two terms are key here:
   - **Collision domain** — the part of a network where two frames sent at the same moment can collide.
   - **Broadcast domain** — the set of devices that all receive a broadcast frame (MAC address `FF:FF:FF:FF:FF:FF`).

   A bridge works at **Layer 2** and makes forwarding decisions by MAC address. Each of its ports is a separate collision domain, so it **does** reduce collision domains. But when it receives a broadcast, it must send it out of every port, so all devices on all sides still form **one** broadcast domain. Only a **Layer-3 device (router)** — or VLANs on a switch — splits broadcast domains.

   **Why the other options are wrong (they are all true statements):**
   - **(a)** A bridge is a Layer-2 (data link) device — true.
   - **(b)** A bridge reduces (splits) the collision domain — true.
   - **(c)** A bridge connects two or more LAN segments — true.

   **Remember for the exam:**

   | Device | Splits collision domain? | Splits broadcast domain? |
   |---|---|---|
   | Hub / Repeater | No | No |
   | Bridge / Switch | Yes | No |
   | Router | Yes | Yes |

   - A hub separates neither; a router separates both.
   - Too many broadcasts in one big domain cause a **broadcast storm**; routers and VLANs are the cure.

   </blockquote>
   </details>

18. **Which of the following is NOT true with respect to a transparent bridge and a router?** *[nipu bhai mcq 471]*  
   (a) Both bridge and router selectively forward data packets  
   (b) A bridge uses IP addresses while a router uses MAC addresses  
   (c) A bridge builds up its routing table by inspecting incoming packets  
   (d) A router can connect between a LAN and a WAN

   answer: b — A bridge uses IP addresses while a router uses MAC addresses  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A bridge uses IP addresses while a router uses MAC addresses.** This is the false statement — it is exactly backwards: a bridge uses **MAC** addresses (Layer 2) and a router uses **IP** addresses (Layer 3).

   **Why it is right:** A **transparent bridge** sits inside a LAN. It looks only at the MAC addresses in frame headers. It is called *transparent* because hosts do not know it exists — they need no setup for it. A **router** connects different networks. It reads the destination **IP address** in the packet header and uses its routing table to choose the next hop. So statement (b) swaps the two address types and is not true.

   **Why the other options are wrong (they are all true statements):**
   - **(a)** Both devices forward selectively: a bridge forwards a frame only to the side where the destination is, and a router forwards a packet only to the chosen next hop.
   - **(c)** A transparent bridge builds its table by itself, by reading the **source** MAC address of every incoming frame (*backward learning*).
   - **(d)** A router can join a LAN to a WAN — for example, an office LAN to an ISP link. This is a typical router job.

   **Remember for the exam:**

   | Feature | Transparent bridge | Router |
   |---|---|---|
   | OSI layer | 2 (data link) | 3 (network) |
   | Address used | MAC | IP |
   | Table | MAC/forwarding table, self-learned | routing table, static or by routing protocol |
   | Broadcasts | forwarded | blocked |
   | Loop control | Spanning Tree Protocol | TTL + routing protocols |

   </blockquote>
   </details>

19. **A device that can convert digital signals to analog signals is (only in networking)** *[nipu bhai mcq 475]*  
   (a) A packet  
   (b) A modem  
   (c) An emulator  
   (d) None of these

   answer: b — A modem  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) A modem.** A modem (modulator-demodulator) changes a computer's digital signal into an analog signal that can travel on a telephone or cable line, and changes it back at the other end.

   **Why it is right:** Computers work with *digital* signals (0s and 1s). Many long-distance lines, such as telephone lines, were built to carry *analog* signals (smooth waves, like voice). A **modem** solves this mismatch:
   - **Modulator** (sending side) — puts the digital bits onto an analog *carrier wave* by changing the wave's amplitude, frequency or phase. This is called *modulation*.
   - **Demodulator** (receiving side) — reads the analog wave and recovers the original bits. This is called *demodulation*.

   The common digital-to-analog methods are **ASK** (Amplitude Shift Keying), **FSK** (Frequency Shift Keying), **PSK** (Phase Shift Keying) and **QAM** (Quadrature Amplitude Modulation, which mixes amplitude and phase).

   **Why the other options are wrong:**
   - **(a) A packet** — a unit of data sent over a network, not a device.
   - **(c) An emulator** — software or hardware that imitates another system; it does not convert signals.
   - **(d) None of these** — wrong, because a modem is listed.

   **Remember for the exam:**

   | Conversion | Name | Examples |
   |---|---|---|
   | Digital → Analog | digital-to-analog (modulation) | ASK, FSK, PSK, QAM |
   | Analog → Digital | analog-to-digital | PCM, Delta Modulation |
   | Digital → Digital | line coding | NRZ, Manchester, AMI |
   | Analog → Analog | analog modulation | AM, FM, PM |

   - Dial-up modem top speed: **56 kbps**.
   - Modem works at the **physical layer**.

   </blockquote>
   </details>

20. **Which command is used to check whether the trunking is configured or not?** *[nipu bhai mcq 487]*  
   (a) switchport mode trunk  
   (b) switchport mode access  
   (c) show interface trunk  
   (d) show running configuration

   answer: c — show interface trunk  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) show interface trunk.** On a Cisco switch, `show interfaces trunk` lists which ports are working as trunks and which VLANs each trunk carries.

   **Why it is right:** A **trunk** is a switch link that carries traffic for many VLANs at once. Each frame gets a VLAN tag (IEEE **802.1Q**) so the other switch knows which VLAN it belongs to. After configuring trunks, you need to *verify* them, and that is what the `show` commands are for. `show interfaces trunk` displays, for each trunk port, its mode, encapsulation (802.1q), status, native VLAN and the list of allowed / active VLANs. If the output is empty, no trunk is up.

   ```text
   Switch# show interfaces trunk
   Port    Mode  Encapsulation  Status    Native vlan
   Gi0/1   on    802.1q         trunking  1
   ```

   **Why the other options are wrong:**
   - **(a) `switchport mode trunk`** — *configures* a port as a trunk; it does not check anything.
   - **(b) `switchport mode access`** — *configures* a port as an access port (one VLAN only).
   - **(d) `show running-config`** — shows the whole current configuration. You could spot the trunk command there, but it does not show whether the trunk is actually up and trunking.

   **Remember for the exam:**
   - `show vlan brief` — lists VLANs and their access ports.
   - `show interfaces switchport` — shows mode (access/trunk) of each port.
   - `switchport trunk allowed vlan 10,20` — limits VLANs on a trunk.
   - Native VLAN (untagged on 802.1Q trunks) = **VLAN 1** by default.
   - Cisco's old trunking protocol: **ISL**; standard: **802.1Q**; auto-negotiation: **DTP**.

   </blockquote>
   </details>

21. **Which command is used to reboot a switch?** *[nipu bhai mcq 487]*  
   (a) shutdown  
   (b) copy run start  
   (c) exit  
   (d) reload

   answer: d — reload  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) reload.** On Cisco IOS switches and routers, the privileged-mode command `reload` restarts (reboots) the device.

   **Why it is right:** When you type `reload` in privileged EXEC mode (`Switch#`), IOS asks for confirmation and then restarts. When it boots again, it loads the **startup-config** saved in NVRAM. Any change that is only in the **running-config** (in RAM) and was not saved will be lost, so IOS warns you to save first.

   ```text
   Switch# copy running-config startup-config
   Switch# reload
   Proceed with reload? [confirm]
   ```

   **Why the other options are wrong:**
   - **(a) `shutdown`** — used inside interface configuration mode to disable one port (administratively down); it does not reboot the switch. `no shutdown` turns the port back on.
   - **(b) `copy run start`** — short for `copy running-config startup-config`; it **saves** the current configuration to NVRAM. It does not restart anything.
   - **(c) `exit`** — leaves the current mode and goes back one level (e.g. from interface mode to global config mode).

   **Remember for the exam:**

   | Memory | Holds |
   |---|---|
   | RAM | running-config (lost on reload) |
   | NVRAM | startup-config |
   | Flash | IOS image |
   | ROM | bootstrap, POST, ROMMON |

   - `write memory` (old) = `copy running-config startup-config`.
   - `erase startup-config` + `reload` = factory-style reset.
   - `end` or `Ctrl+Z` jumps straight back to privileged EXEC mode.

   </blockquote>
   </details>

22. **Which of this is not a network edge device?** *[nipu bhai mcq 488], [nipu bhai mcq 441]*  
   (a) Switch  
   (b) PC  
   (c) Smartphones  
   (d) Servers

   answer: a — Switch  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Switch.** A switch belongs to the network core/infrastructure that moves data; it is not an *end system* (host) sitting at the network edge.

   **Why it is right:** In the textbook model of the Internet (Kurose & Ross), the network is split into two parts:
   - **Network edge** — the *end systems* or *hosts*: PCs, laptops, smartphones, servers, IoT devices. They run application programs such as web browsers, email clients and web servers. Data starts and ends here.
   - **Network core** — the mesh of **packet switches** (routers and link-layer switches) and links that carry data between hosts.

   A switch does not run user applications; it only forwards frames between other devices. So it is part of the interconnecting infrastructure, not an edge device. (In some vendor marketing, an "edge switch" or "access switch" is the switch closest to users, but in this classic exam question the edge means end hosts.)

   **Why the other options are wrong:**
   - **(b) PC**, **(c) Smartphones**, **(d) Servers** — all are hosts that run applications, so they are all network edge devices.

   **Remember for the exam:**
   - Hosts are divided into **clients** (request services) and **servers** (provide services).
   - Network core uses **packet switching** (Internet) or **circuit switching** (old telephone network).
   - Two kinds of packet switch: **routers** (Layer 3) and **link-layer switches** (Layer 2).
   - Access networks connect the edge to the core: DSL, cable, FTTH, Wi-Fi, 4G/5G.

   </blockquote>
   </details>

23. **For default gateway, which of following commands will you use on a Cisco router?** *[nipu bhai mcq 490]*  
   (a) IP default network  
   (b) IP default gateway  
   (c) IP default route  
   (d) Default network

   answer: a — IP default network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) IP default network.** On a Cisco router that is routing, the command `ip default-network` marks a network as the candidate default route, which acts as the router's way out to unknown destinations.

   **Why it is right:** A *default route* (gateway of last resort) is the path a router uses when no other route matches the destination. Cisco gives three ways to set it, and which one works depends on whether IP routing is on:
   - **`ip default-network <network>`** — used when **IP routing is enabled** (a normal router). It flags a network as the candidate default; the router then uses the route to that network as its gateway of last resort.
   - **`ip route 0.0.0.0 0.0.0.0 <next-hop>`** — a static default route; also used on routing devices (and very common in practice).
   - **`ip default-gateway <ip>`** — used only when **IP routing is disabled**, e.g. on a Layer-2 switch or a router in boot mode. It behaves like a PC's default gateway.

   Among the given options, only `ip default-network` is the router command.

   **Why the other options are wrong:**
   - **(b) IP default gateway** — for devices that are *not* routing (Layer-2 switches); a routing router ignores it.
   - **(c) IP default route** — not a real Cisco IOS command.
   - **(d) Default network** — incomplete; the IOS command needs the `ip` prefix.

   **Remember for the exam:**

   | Device / situation | Command |
   |---|---|
   | Router, routing enabled | `ip default-network` or `ip route 0.0.0.0 0.0.0.0 <next-hop>` |
   | Layer-2 switch (no routing) | `ip default-gateway <ip>` |
   | Check the result | `show ip route` → "Gateway of last resort is ..." |

   </blockquote>
   </details>

24. **Which of the following statements is true about modems?** *[nipu bhai mcq 493]*  
   (a) Modems use the telephone lines  
   (b) Modem stands for modulator and demodulator  
   (c) Modem are no longer used in secure network  
   (d) Both 1 and 2

   answer: d — Both 1 and 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both 1 and 2** — i.e. both (a) and (b) are true. MODEM stands for **MO**dulator-**DEM**odulator, and modems are the devices that let computers send data over telephone lines.

   **Why it is right:**
   - **(b) is true.** The name itself comes from its two jobs: the *modulator* turns digital bits into an analog signal, and the *demodulator* turns the analog signal back into bits.
   - **(a) is also true.** Telephone lines were built for voice and carry only a narrow band of audio frequencies (roughly 300 Hz to 3300 Hz). Digital pulses cannot go over them directly, so a modem turns the bits into audio tones. Two modems, one at each end, let two computers talk over an ordinary phone line. Dial-up and DSL modems both use the telephone line. (Cable modems use the TV coax line instead, but the classic textbook modem is the telephone modem.)

   Since both statements are true, (d) is the best answer, not (b) alone.

   ![Computer data passes through a parallel-to-serial converter and a modem, travels over telephone lines as audio tones, and a modem at the other end turns it back into bits](images/computer-networks-modem-telephone-line-communication.png)
   *Figure: Data communication over telephone lines using modems. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a)** alone and **(b)** alone are each only half the answer, because both statements are true.
   - **(c)** is false: modems are still used (DSL, cable, cellular), and being in a "secure network" has nothing to do with whether a modem is used.

   **Remember for the exam:**
   - Dial-up modem: max **56 kbps**, uses the **PSTN**.
   - DSL modem: uses the phone line but higher frequencies, so voice and data work together (ADSL = asymmetric).
   - Cable modem: uses the cable TV coaxial line, standard **DOCSIS**.
   - Low-speed modems used **FSK**; faster ones use **PSK/QAM**.
   - Modem connects **DTE** (computer) to the line, so a modem is a **DCE**.

   </blockquote>
   </details>

25. **Packet filtering firewalls are deployed on ______** *[nipu bhai mcq 523]*  
   (a) routers  
   (b) switches  
   (c) hubs  
   (d) repeaters

   answer: a — routers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) routers.** A packet filtering firewall is usually a set of rules (an *access control list*, ACL) running on a router, most often the border router that joins the private network to the Internet.

   A *packet filtering firewall* checks every packet's header — source IP, destination IP, protocol, and port numbers — against a rule list. If a rule allows the packet, it is forwarded; otherwise it is dropped. These are exactly the fields a router already reads when it forwards packets at the network layer (Layer 3). That is why router vendors such as Cisco build packet filtering into their routers as ACLs. It is cheap, fast, and needs no extra box.

   ![A packet-filtering router sits between incoming packets and the protected network, forwarding allowed packets and discarding disallowed ones](images/computer-networks-packet-filter-firewall.png)
   *Figure: Packet-filtering router protecting a network. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(b) switches** — a normal switch works at Layer 2 with MAC addresses; it does not look at IP addresses or ports.
   - **(c) hubs** — a hub is a Layer 1 device that simply repeats bits to all ports; it cannot inspect anything.
   - **(d) repeaters** — a repeater only regenerates a weak signal; it has no idea what a packet is.

   **Remember for the exam**
   | Firewall type | Works at | Checks |
   |---|---|---|
   | Packet filter | Network layer (L3/L4 headers) | IP, port, protocol; stateless |
   | Stateful inspection | Network/transport | Also tracks connection state |
   | Circuit-level gateway | Session layer | TCP handshake validity |
   | Application gateway (proxy) | Application layer | Full content of the request |

   - Packet filters are the fastest and cheapest, but cannot see the data inside the packet.

   </blockquote>
   </details>

26. **A PC is connected to a LAN through a switch and router. It wants to communicate with a server located on another network. Which sequence is most appropriate?** *[nipu bhai mcq 757]*  
   (a) PC → Router → Switch → Server  
   (b) PC → Switch → Default Gateway → Remote Network  
   (c) PC → DNS → Switch → Router  
   (d) PC → Hub → DNS → Server

   answer: b — PC → Switch → Default Gateway → Remote Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) PC → Switch → Default Gateway → Remote Network.** When the destination is on another network, the PC hands the frame to its local switch, and the switch delivers it to the default gateway (the router), which forwards it toward the remote network.

   The PC first compares the server's IP address with its own IP and subnet mask. If both are on the same subnet, the PC sends directly. If not, the PC sends the packet to its *default gateway* — the router interface on the local LAN. The PC uses ARP to find the gateway's MAC address, then sends the frame through the switch. The switch forwards it at Layer 2 to the router's port. The router reads the destination IP, checks its routing table, and sends the packet onward until it reaches the server's network.

   Why the other options are wrong:
   - **(a) PC → Router → Switch → Server** — the PC is plugged into the switch, so the switch comes first, not the router.
   - **(c) PC → DNS → Switch → Router** — DNS only turns a name into an IP address; it is not a hop that the data passes through.
   - **(d) PC → Hub → DNS → Server** — there is no hub in this setup, and DNS again is not a forwarding device.

   **Remember for the exam**
   - Same subnet → send directly (ARP for the destination's MAC).
   - Different subnet → send to the default gateway (ARP for the gateway's MAC).
   - The destination **IP** stays the same end to end; the **MAC** addresses change at every router hop.
   - Switch = Layer 2 (MAC); router = Layer 3 (IP); DNS = name-to-IP lookup service.

   </blockquote>
   </details>

27. **Four computers are connected using a traditional Ethernet hub. Later, the hub is replaced with an Ethernet switch. Which statement is generally TRUE?** *[nipu bhai mcq 758]*  
   (a) The number of broadcast domains necessarily increases  
   (b) Each switch port can form a separate collision domain  
   (c) CSMA/CD becomes mandatory  
   (d) MAC addresses are no longer required

   answer: b — Each switch port can form a separate collision domain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Each switch port can form a separate collision domain.** A switch gives every port its own collision domain, while all ports still share one broadcast domain.

   A *collision domain* is the part of a network where two frames sent at the same time can crash into each other. A *broadcast domain* is the set of devices that receive a broadcast frame (for example an ARP request). A hub repeats every signal to all ports, so all four PCs share one collision domain. A switch learns MAC addresses and sends each frame only to the right port. Each port becomes its own collision domain, and with full-duplex links collisions disappear. But a switch still floods broadcasts to all ports, so the broadcast domain does not change.

   ![A router-bounded broadcast domain containing a switch whose every port is its own collision domain, and a hub whose PCs share one collision domain](images/computer-networks-collision-broadcast-domains.png)
   *Figure: Collision domains vs broadcast domain. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a)** A plain switch keeps one broadcast domain; only routers or VLANs split broadcast domains.
   - **(c)** CSMA/CD is not needed on full-duplex switch ports; it was needed with the hub.
   - **(d)** A switch depends on MAC addresses to forward frames, so they are still required.

   **Remember for the exam**
   | Device | Layer | Collision domains | Broadcast domains |
   |---|---|---|---|
   | Hub / repeater | 1 | 1 for all ports | 1 |
   | Switch / bridge | 2 | 1 per port | 1 (unless VLANs) |
   | Router | 3 | 1 per port | 1 per port |

   </blockquote>
   </details>

28. **Match List-I with List-II** *[nipu bhai mcq 759], [nipu bhai mcq 760], [nipu bhai mcq 761], [nipu bhai mcq 762]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A–Q, B–R, C–P, D–S.** A hub works at the Physical layer, a switch at the Data Link layer, a router at the Network layer, and a gateway does protocol conversion at higher layers.

   Each device works at the layer whose information it understands:
   - A **hub** only sees electrical signals (bits). It repeats them out of every port → *Physical layer* (Q).
   - A **switch** reads the MAC address inside each frame and sends it to the right port → *Data Link layer* (R).
   - A **router** reads the IP address and chooses a path between different networks → *Network layer* (P).
   - A **gateway** connects networks that use different protocols and translates between them, so it can work at any layer up to the Application layer → *protocol conversion / higher-layer operation* (S).

   Why the other options are wrong:
   - **(b)** swaps hub and switch (hub is not Layer 2, switch is not Layer 1).
   - **(c)** puts the switch at the Network layer and the router at the Data Link layer — both wrong.
   - **(d)** puts the hub at the Network layer and the router at the Physical layer.

   **Remember for the exam**
   | Device | OSI layer | Works with |
   |---|---|---|
   | Repeater, Hub | 1 Physical | Bits / signals |
   | Bridge, Switch | 2 Data Link | MAC address, frames |
   | Router (Layer 3 switch) | 3 Network | IP address, packets |
   | Gateway | Up to 7 | Protocol conversion |
   | Modem | 1 Physical | Digital ↔ analog signal |

   </blockquote>
   </details>

29. **Networking** *[nipu bhai mcq 764]*  
   PC: 192.168.10.25/24
   Server: 192.168.20.10
   Which device forwards packets between these networks? [nipu bhai mcq 764]

   (a) Hub  
   (b) Switch  
   (c) Router  
   (d) Repeater

   answer: c — Router  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Router.** The PC is on network 192.168.10.0/24 and the server is on 192.168.20.0/24; only a router can forward packets between two different IP networks.

   With a /24 mask, the first three octets are the network part. The PC's network is 192.168.**10**.0 and the server's network is 192.168.**20**.0. They differ, so they are two separate networks (subnets). Moving a packet from one IP network to another is *routing*, which happens at the Network layer (Layer 3). A router reads the destination IP address, looks in its routing table, and sends the packet out of the correct interface. The PC sends such packets to its default gateway, which is the router.

   Why the other options are wrong:
   - **(a) Hub** — a Layer 1 device that repeats bits to all ports; it does not understand IP networks.
   - **(b) Switch** — a normal (Layer 2) switch forwards frames by MAC address inside one network; it cannot route between subnets.
   - **(d) Repeater** — it only boosts a weak signal over distance.

   **Remember for the exam**
   - Same network check: apply the mask to both IPs; if the results match, they are on the same network.
   - /24 = 255.255.255.0 → 256 addresses, 254 usable hosts.
   - Inter-VLAN or inter-subnet traffic needs a router or a Layer 3 switch.
   - A router splits broadcast domains; a switch does not.

   </blockquote>
   </details>

30. **Which command is used to configure telnet for remote access?** *[nipu bhai mcq 493]*  
   (a) enable  
   (b) login  
   (c) line vty 0 4  
   (d) interface fastEthernet 0/1

   answer: c — line vty 0 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) line vty 0 4.** This command enters the configuration of the virtual terminal (VTY) lines, which are the lines Telnet and SSH sessions use for remote access to a Cisco device.

   A *VTY line* is a software "virtual" console line. Each remote Telnet or SSH user takes one VTY line. `0 4` selects lines 0 to 4, so five users can log in at the same time. A typical setup is:

   ```text
   Router(config)# line vty 0 4
   Router(config-line)# password cisco
   Router(config-line)# login
   Router(config-line)# transport input telnet
   ```

   Without a password and `login`, the router refuses the Telnet session with "Password required, but none set".

   Why the other options are wrong:
   - **(a) enable** — moves you from user EXEC mode to privileged EXEC mode; it does not set up remote access.
   - **(b) login** — only tells the line to ask for a password; it is used *inside* line vty mode, not to select the lines.
   - **(d) interface fastEthernet 0/1** — opens the configuration of one physical Ethernet port.

   **Remember for the exam**
   | Command | Purpose |
   |---|---|
   | `line console 0` | Local console port access |
   | `line vty 0 4` | Remote Telnet/SSH lines (5 sessions; newer IOS has 0–15) |
   | `enable secret` | Encrypted password for privileged mode |
   | `transport input ssh` | Allow only SSH on VTY lines |
   | Telnet port 23, SSH port 22 | Telnet sends data in plain text; SSH encrypts |

   </blockquote>
   </details>

31. **How to enable different ports to access a VLAN?** *[nipu bhai mcq 487]*  
   (a) switchport access vlan  
   (b) switchport mode access  
   (c) interface vlan  
   (d) switchport mode trunk

   answer: a — switchport access vlan  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) switchport access vlan.** The interface command `switchport access vlan <id>` places a switch port into the given VLAN, so the device on that port becomes a member of that VLAN.

   A *VLAN* (Virtual LAN) splits one physical switch into several logical networks. An *access port* carries traffic for exactly one VLAN and connects to an end device such as a PC. A common sequence on a Cisco switch is:

   ```text
   Switch(config)# interface fastEthernet 0/1
   Switch(config-if)# switchport mode access
   Switch(config-if)# switchport access vlan 10
   ```

   The first line selects the port. The second makes it an access port. The third actually assigns it to VLAN 10. Without the third command, an access port stays in VLAN 1, the default VLAN.

   Why the other options are wrong:
   - **(b) switchport mode access** — only sets the port type to access; it does not choose which VLAN.
   - **(c) interface vlan** — creates/opens a virtual VLAN interface (SVI) used to give the VLAN an IP address.
   - **(d) switchport mode trunk** — makes the port a trunk that carries many VLANs between switches.

   **Remember for the exam**
   - Access port = one VLAN, connects to end devices; frames are untagged.
   - Trunk port = many VLANs, switch-to-switch or switch-to-router; frames tagged with **IEEE 802.1Q**.
   - Default VLAN = VLAN 1; native VLAN on a trunk is untagged (VLAN 1 by default).
   - `vlan 10` + `name SALES` creates and names a VLAN.

   </blockquote>
   </details>

## LAN Technologies & Media Access (22)

1. **Which one of the following is not a class of LAN** *[nipu bhai mcq 442]*  
   (a) Broadband  
   (b) CSMA/CD  
   (c) Token bus  
   (d) Token ring

   answer: a — Broadband  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Broadband.** CSMA/CD, Token Bus and Token Ring are LAN access methods (ways stations share the medium); broadband is only a signalling technique, not a class of LAN.

   LANs are usually classified by their *medium access control* (MAC) method — the rule that decides which station may transmit and when. The IEEE 802 committee defined three classic LAN classes:
   - **IEEE 802.3** — CSMA/CD (Ethernet): listen first, transmit, detect collisions.
   - **IEEE 802.4** — Token Bus: a token is passed in a logical ring over a physical bus.
   - **IEEE 802.5** — Token Ring: a token travels around a physical ring.

   *Broadband* means the cable carries several signals on different frequency channels at once (the opposite of *baseband*, where one digital signal uses the whole cable). It describes how signals are put on the wire, so it can be used under different access methods. It is not itself a LAN class.

   Why the other options are wrong:
   - **(b) CSMA/CD** — a real LAN class (Ethernet, 802.3).
   - **(c) Token bus** — a real LAN class (802.4).
   - **(d) Token ring** — a real LAN class (802.5).

   **Remember for the exam**
   | IEEE standard | Technology |
   |---|---|
   | 802.3 | Ethernet (CSMA/CD) |
   | 802.4 | Token Bus |
   | 802.5 | Token Ring |
   | 802.11 | Wi-Fi (CSMA/CA) |
   | 802.15 | Bluetooth / WPAN |
   | 802.1Q | VLAN tagging |

   - Baseband = one signal uses the full bandwidth; broadband = many signals on different frequencies.

   </blockquote>
   </details>

2. **Local area networks can transmit** *[nipu bhai mcq 454]*  
   (a) Faster than telecommunications over public telephone lines.  
   (b) Slower than telecommunications over public telephone lines.  
   (c) Using twisted-pair wiring or coaxial cables.  
   (d) Both (a) and (c)

   answer: d — Both (a) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (c).** A LAN sends data much faster than a modem link over the public telephone line, and it commonly uses twisted-pair or coaxial cable.

   A *Local Area Network* (LAN) covers a small area such as one building, and the organisation owns the cables. Because the distances are short and the cable is dedicated, a LAN runs at high speed — classic Ethernet at 10 Mbps, Fast Ethernet at 100 Mbps, and Gigabit Ethernet at 1 Gbps. A dial-up modem on a public telephone line was limited to about 56 kbps, which is far slower. Typical LAN media are *twisted-pair* cable (UTP/STP, e.g. Cat5e/Cat6) and *coaxial* cable (used by old 10Base2 and 10Base5 Ethernet). Fibre optic is also used for the backbone.

   Why the other options are wrong:
   - **(a) alone** — true, but incomplete, because (c) is also true.
   - **(b)** — false; LANs are faster, not slower, than telephone-line links.
   - **(c) alone** — true, but incomplete, because (a) is also true.

   **Remember for the exam**
   | Network | Area | Typical speed | Owner |
   |---|---|---|---|
   | PAN | A few metres | Low | One person |
   | LAN | Building / campus | 10 Mbps – 10 Gbps | Private |
   | MAN | City | Medium–high | Company / city |
   | WAN | Country / world | Varies, often lower per link | Telecom carriers |

   - Ethernet names: 10Base-T (twisted pair), 10Base2 (thin coax, 185 m), 10Base5 (thick coax, 500 m), 10Base-F (fibre).

   </blockquote>
   </details>

3. **FDDI is** *[nipu bhai mcq 454]*  
   (a) Ring network  
   (b) Star network  
   (c) Mesh network  
   (d) Bus based network

   answer: a — Ring network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Ring network.** FDDI (Fiber Distributed Data Interface) is a 100 Mbps fibre-optic LAN built as two counter-rotating token rings.

   FDDI is an ANSI/ISO standard based on the token-ring idea. It uses two rings of optical fibre. The *primary ring* carries data. The *secondary ring* carries data in the opposite direction and is a backup. If a cable breaks, the stations on both sides of the break join the two rings into one loop, so the network keeps working. Access to the ring is by *token passing* — only the station that holds the token may send. Each ring runs at 100 Mbps and the network can span up to about 100 km (200 km for a single ring).

   Why the other options are wrong:
   - **(b) Star network** — in a star all nodes connect to a central hub/switch; FDDI connects stations in a loop.
   - **(c) Mesh network** — in a mesh every node has links to many others; FDDI does not.
   - **(d) Bus based network** — a bus uses one shared cable with two ends (like old Ethernet); FDDI has no ends.

   **Remember for the exam**
   - FDDI: 100 Mbps, fibre optic, dual ring, token passing, up to ~1000 stations, ~100 km.
   - CDDI = the same design over copper twisted pair.
   - Dual-attachment station (DAS) connects to both rings; single-attachment station (SAS) connects via a concentrator.
   - FDDI's MTU (largest frame data) is 4352 bytes.
   - Token Ring = IEEE 802.5 (4/16 Mbps); FDDI = ANSI X3T9.5.

   </blockquote>
   </details>

4. **What is the default maximum packet size for 16 MB Token Ring Network?** *[nipu bhai mcq 455]*  
   (a) 576 bytes  
   (b) 1101 bytes  
   (c) 2202 bytes  
   (d) 4352 bytes

   answer: d — 4352 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4352 bytes.** Among the given options, 4352 bytes is the only realistic maximum packet size for a 16 Mbps Token Ring; the other three values are far too small for that network.

   The *maximum packet size* (often called the *MTU*, Maximum Transmission Unit) is the largest block of data one frame can carry on a network. Token Ring allows much larger frames than Ethernet, because only the token holder sends and there are no collisions to limit frame length. A 4 Mbps ring allows frames of about 4.5 KB, and a 16 Mbps ring allows even larger ones. The quiz books list 4352 bytes as the default maximum for 16 Mbps Token Ring.

   Note on ambiguity: Microsoft's MTU table (KB 314496) gives 17,914 bytes as the MTU of 16 Mbps Token Ring and 4352 bytes as the MTU of FDDI. So 4352 is the intended answer here, but the true hardware limit is larger.

   Why the other options are wrong:
   - **(a) 576 bytes** — the minimum datagram size every IP host must accept (also the X.25 MTU), not a Token Ring maximum.
   - **(b) 1101 bytes** and **(c) 2202 bytes** — not standard values for 16 Mbps Token Ring; both are smaller even than Ethernet's 1500-byte MTU.

   **Remember for the exam**
   | Network | Default MTU (bytes) |
   |---|---|
   | 16 Mbps Token Ring | 17,914 (Microsoft table) |
   | 4 Mbps Token Ring | 4,464 |
   | FDDI | 4,352 |
   | Ethernet | 1,500 |
   | IEEE 802.3 / 802.2 | 1,492 |
   | PPPoE | 1,480 |
   | X.25 / minimum IP datagram | 576 |
   | ARCnet (standard packet) | 508 |

   </blockquote>
   </details>

5. **PURE ALOHA** *[nipu bhai mcq 456]*  
   (a) Does not require global time synchronization  
   (b) Does require global time synchronization  
   (c) Both (a) and (b)  
   (d) None of these

   answer: a — Does not require global time synchronization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Does not require global time synchronization.** In pure ALOHA a station sends a frame the moment it has one, so there are no shared time slots and no clock agreement is needed.

   *ALOHA* is the oldest random-access protocol, used in the 1970s radio network of the University of Hawaii. In **pure ALOHA** a station transmits whenever it has data. If two frames overlap, even partly, both are destroyed. The sender learns about the loss when no acknowledgement arrives, waits a *random* back-off time, and sends again. The wait must be random; if both stations waited the same time they would collide again and again. Because transmissions can start at any instant, the *vulnerable time* (the window in which another frame can destroy yours) is two frame times, 2 × Tfr.

   Why the other options are wrong:
   - **(b) Does require global time synchronization** — that describes **slotted** ALOHA, not pure ALOHA.
   - **(c) Both (a) and (b)** — the two statements contradict each other.
   - **(d) None of these** — (a) is correct.

   **Remember for the exam**
   | Feature | Pure ALOHA | Slotted ALOHA |
   |---|---|---|
   | Send time | Any time | Only at slot start |
   | Clock sync | Not needed | Needed |
   | Vulnerable time | 2 × Tfr | Tfr |
   | Throughput S | G·e^(−2G) | G·e^(−G) |
   | Max throughput | 18.4% at G = 0.5 | 36.8% at G = 1 |

   </blockquote>
   </details>

6. **Slotted ALOHA** *[nipu bhai mcq 456]*  
   (a) Divide time into discrete intervals  
   (b) Require global time synchronization  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** Slotted ALOHA divides time into fixed slots of one frame time each, and every station must be synchronised to the same slot boundaries, so both statements are true.

   Slotted ALOHA was proposed to improve pure ALOHA. Time is cut into equal *slots*, each exactly as long as one frame takes to send. A station may start sending only at the beginning of a slot. If it gets data in the middle of a slot, it waits for the next one. For this to work, all stations must agree on where each slot starts. This needs *global time synchronization* — for example, a special station sends a short timing signal ("pip") at the start of each slot. Because frames can now only collide if they choose the same slot, the vulnerable time halves from 2 × Tfr to Tfr, and the maximum throughput doubles.

   ![Four stations on a time axis divided into slots; each frame starts exactly at a slot boundary and colliding stations retransmit after a random delay](images/computer-networks-slotted-aloha-working.webp)
   *Figure: Working of slotted ALOHA. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) alone** — true but incomplete; dividing time into slots is useless without synchronised clocks.
   - **(b) alone** — true but incomplete for the same reason.
   - **(d) None of these** — both (a) and (b) are correct.

   **Remember for the exam**
   - Slotted ALOHA throughput: S = G·e^(−G); maximum 1/e ≈ 0.368 (36.8%) at G = 1.
   - Pure ALOHA throughput: S = G·e^(−2G); maximum 1/(2e) ≈ 0.184 (18.4%) at G = 0.5.
   - Vulnerable time: pure = 2 × Tfr, slotted = Tfr.
   - Pure ALOHA needs no synchronisation; slotted ALOHA does.

   </blockquote>
   </details>

7. **CSMA/CD** *[nipu bhai mcq 456]*  
   (a) Is an important protocol  
   (b) Is IEEE 802.3 (ethernet)  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** CSMA/CD is an important medium access protocol, and it is the access method defined in IEEE 802.3, the classic Ethernet standard.

   *CSMA/CD* stands for **Carrier Sense Multiple Access with Collision Detection**:
   - *Carrier sense* — a station listens to the cable before sending.
   - *Multiple access* — many stations share the same cable.
   - *Collision detection* — while sending, the station keeps listening. If the signal it hears differs from what it sent, a collision has happened.

   On a collision the station stops at once, sends a short *jam signal* so that everyone knows, then waits a random time chosen by *binary exponential back-off* and tries again. This made shared (bus or hub-based) Ethernet work, which is why CSMA/CD is one of the most important LAN protocols and is part of IEEE 802.3.

   Why the other options are wrong:
   - **(a) alone** and **(b) alone** — each is true but incomplete.
   - **(d) None of these** — both statements are correct.

   **Remember for the exam**
   | Protocol | Used in | Main idea |
   |---|---|---|
   | CSMA/CD | Wired Ethernet (802.3) | Detect collision, then back off |
   | CSMA/CA | Wi-Fi (802.11) | Avoid collision (RTS/CTS, IFS, ACK) |
   | Token passing | Token Ring 802.5, FDDI | Only token holder sends |

   - Collision detection needs Tx ≥ 2 × Tp (transmission time at least twice the propagation delay).
   - Minimum Ethernet frame = 64 bytes; back-off gives up after 16 attempts.

   </blockquote>
   </details>

8. **In the carrier sense network if the prevailing condition is a 'channel busy, then if the technique used is** *[nipu bhai mcq 456]*  
   (a) Non-persistent then it results in randomized wait and sense.  
   (b) 1-persistent then the channel is continually sensed.  
   (c) p-persistent then randomized retransmission is done,  
   (d) Both (a) and (b)

   answer: d — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (a) and (b).** When the channel is busy, a non-persistent station waits a random time and senses again, and a 1-persistent station keeps sensing the channel continuously; the p-persistent statement is wrong.

   *CSMA* stations always listen before sending. The three *persistence methods* differ in what a station does when it finds the channel **busy**:
   - **1-persistent** — keep sensing non-stop; send at once (with probability 1) as soon as the channel becomes idle. Simple, but many waiting stations start together and collide. Used by Ethernet.
   - **Non-persistent** — stop sensing, wait a *random* time, then sense again. Fewer collisions, but the channel can sit idle while stations wait.
   - **p-persistent** (for slotted channels) — keep sensing until the channel is idle. Then send with probability *p*, or wait for the next slot with probability 1 − p and repeat.

   Why the other options are wrong:
   - **(c)** — when the channel is busy, a p-persistent station does **not** do randomized retransmission; it keeps sensing until idle, and only then uses probability p.
   - **(a)** and **(b)** alone are true but incomplete.

   **Remember for the exam**
   | Method | Channel busy | Channel idle | Collisions | Delay |
   |---|---|---|---|---|
   | 1-persistent | Sense continuously | Send immediately | Highest | Lowest |
   | Non-persistent | Wait random time, re-sense | Send immediately | Lowest | Highest |
   | p-persistent | Sense continuously | Send with prob. p | Medium | Medium |

   </blockquote>
   </details>

9. **In some types of networks, a special packet called the token is used to guarantee access to the network media which of the following network can't use this method?** *[nipu bhai mcq 458]*  
   (a) ARCnet  
   (b) FDDI  
   (c) ATM  
   (d) Token Ring

   answer: c — ATM  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) ATM.** ARCnet, FDDI and Token Ring all control access with a token, but ATM is a cell-switching technology that uses no token at all.

   *Token passing* means a special control frame, the *token*, moves from station to station. Only the station holding the token may transmit, so collisions never happen.
   - **ARCnet** (Attached Resource Computer network, 2.5 Mbps) passes the token among stations in order of their addresses.
   - **Token Ring** (IEEE 802.5, 4/16 Mbps) passes the token around a physical ring.
   - **FDDI** (100 Mbps, dual fibre ring) also uses a timed token.

   *ATM* (Asynchronous Transfer Mode) works differently. It breaks all traffic into small fixed-size *cells* of 53 bytes (5-byte header + 48-byte payload). Each device has a dedicated link to an ATM switch, and the switch forwards cells along a *virtual circuit* set up before data flows. There is no shared medium to fight over, so no token is needed. ATM was designed to carry voice, video and data together with low delay.

   Why the other options are wrong:
   - **(a) ARCnet**, **(b) FDDI**, **(d) Token Ring** — all three are token-passing networks.

   **Remember for the exam**
   - ATM cell = 53 bytes (5 header + 48 data); connection-oriented; uses VPI/VCI to identify virtual paths and circuits.
   - Token Bus = IEEE 802.4; Token Ring = IEEE 802.5.
   - Token-passing networks are collision-free and give a guaranteed maximum waiting time.

   </blockquote>
   </details>

10. **In the Ethernet network, what method is used to access the media?** *[nipu bhai mcq 458]*  
   (a) Demand priority  
   (b) CSMA/CD  
   (c) Polling  
   (d) CSMA/CA

   answer: b — CSMA/CD  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) CSMA/CD.** Classic (shared, half-duplex) Ethernet uses CSMA/CD — Carrier Sense Multiple Access with Collision Detection — to decide who may use the cable.

   In CSMA/CD a station first listens to the medium (*carrier sense*). If it is idle, it starts sending. While sending, it keeps listening; if a *collision* is detected, it stops, sends a jam signal, and waits a random back-off time before trying again. This method is defined in IEEE 802.3, the Ethernet standard. Modern full-duplex switched Ethernet has no collisions, so CSMA/CD is not active there, but it remains the access method named for Ethernet.

   Why the other options are wrong:
   - **(a) Demand priority** — the access method of 100VG-AnyLAN (IEEE 802.12), where a hub grants permission based on request priority.
   - **(c) Polling** — a central controller asks each station in turn whether it has data (used in some mainframe and Bluetooth links).
   - **(d) CSMA/CA** — collision *avoidance*, used by Wi-Fi (IEEE 802.11), because radios cannot detect collisions while sending.

   **Remember for the exam**
   | Network | Access method |
   |---|---|
   | Ethernet (802.3) | CSMA/CD |
   | Wi-Fi (802.11) | CSMA/CA |
   | Token Ring (802.5), FDDI | Token passing |
   | 100VG-AnyLAN (802.12) | Demand priority |
   | Bluetooth piconet | Polling by master |

   </blockquote>
   </details>

11. **Consider's be the average number of new frames generated per frame time. If s > 1, then (nearly)** *[nipu bhai mcq 458]*  
   (a) Frame not at all collide  
   (b) Every frame will suffer collision  
   (c) Maximum utilization of channel  
   (d) No change in throughput

   answer: b — Every frame will suffer collision  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Every frame will suffer collision.** If on average more than one new frame is generated per frame time, the stations are offering more traffic than the channel can carry, so nearly every frame collides.

   In ALOHA analysis, *frame time* is the time needed to send one standard frame. Let S be the average number of new frames created per frame time. The channel can successfully carry at most one frame per frame time. So:
   - If 0 < S < 1, the channel can, in principle, keep up, though some collisions still happen.
   - If S > 1, frames arrive faster than the channel can possibly send them. Frames overlap all the time, and almost all of them are destroyed.

   This is the reasoning used in Tanenbaum's analysis of ALOHA. For reasonable throughput we need S well below 1 (pure ALOHA tops out at 0.184 and slotted ALOHA at 0.368).

   Why the other options are wrong:
   - **(a) Frame not at all collide** — the opposite; collisions are almost certain.
   - **(c) Maximum utilization of channel** — overload causes collisions, so useful throughput drops, not rises.
   - **(d) No change in throughput** — throughput falls sharply when the load is too high.

   **Remember for the exam**
   - S = throughput (successful frames per frame time); G = offered load (all attempts, new + retransmitted).
   - Pure ALOHA: S = G·e^(−2G), best at G = 0.5 → 18.4%.
   - Slotted ALOHA: S = G·e^(−G), best at G = 1 → 36.8%.

   </blockquote>
   </details>

12. **A 2 Km long broadcast LAN has 10^7 bps bandwidth and uses CSMA/CD. The signal travels along the wire at 2 × 10^8 m/s. What is the minimum packet size that can be used on this network?** *[nipu bhai mcq 459]*  
   (a) 50 bytes  
   (b) 100 bytes  
   (c) 200 bytes  
   (d) None of these

   answer: d — None of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) None of these.** The minimum frame size is 200 bits, which is 25 bytes — not 50, 100 or 200 bytes. (This is GATE CS 2003; the official answer is (d).)

   In CSMA/CD a sender must still be transmitting when news of a collision comes back from the far end of the cable. The worst case is a round trip, so the *transmission time* must be at least twice the *propagation delay*:

   $T_x \ge 2 \times T_p$, so minimum frame size $L = 2 \times T_p \times B$

   Step 1: Propagation delay
   $T_p = \dfrac{d}{v} = \dfrac{2 \times 10^3\ \text{m}}{2 \times 10^8\ \text{m/s}} = 10^{-5}\ \text{s}$

   Step 2: Minimum frame size
   $L = 2 \times 10^{-5} \times 10^7 = 200\ \text{bits}$

   Step 3: Convert to bytes
   $200 / 8 = 25\ \text{bytes}$

   25 bytes is not among (a), (b) or (c). Option (c) "200 bytes" is a trap — the number is 200 **bits**.

   Why the other options are wrong:
   - **(a) 50 bytes**, **(b) 100 bytes** — do not match the calculation.
   - **(c) 200 bytes** — confuses bits with bytes; 200 bytes would be 1600 bits.

   **Remember for the exam**
   - $L_{min} = 2 \times T_p \times B$; if the frame is shorter, the station may finish sending before it hears the collision.
   - Standard Ethernet: 10 Mbps, slot time 51.2 µs → minimum frame 512 bits = 64 bytes.
   - Efficiency of CSMA/CD = 1 / (1 + 6.44a), where a = Tp / Tx.

   </blockquote>
   </details>

13. **A and B are the only two stations on an Ethernet. Each has a steady queue of frames to send. Both A and B attempt to transmit a frame, collide, and A wins the first back off race. At the end of this successful transmission by A, both A and B at tempt to transmit and collide. The probability that A wins the second back off race is—** *[nipu bhai mcq 459]*  
   (a) 0.5  
   (b) 0.625  
   (c) 0.75  
   (d) 1.0

   answer: b — 0.625  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 0.625.** In the second race A is on its 1st collision (picks K from {0, 1}) while B is on its 2nd collision (picks K from {0, 1, 2, 3}), so A wins in 5 of the 8 equally likely cases: 5/8 = 0.625. (GATE CS 2004.)

   Ethernet uses *binary exponential back-off*. After the n-th collision of the same frame, a station picks a random number K from 0 to 2ⁿ − 1 and waits K slot times. The station with the smaller K sends first and "wins"; equal K values collide again.

   Step 1: First race — both are at n = 1, K ∈ {0, 1}. A won, so A's frame left. B's frame has now collided once.

   Step 2: Second race — A sends a **new** frame, so its collision count restarts: after this collision n = 1, K ∈ {0, 1}. B is sending the **same old** frame, now collided twice: n = 2, K ∈ {0, 1, 2, 3}.

   Step 3: Count outcomes (2 × 4 = 8 equally likely pairs):
   - A = 0: A wins if B ∈ {1, 2, 3} → 3 cases
   - A = 1: A wins if B ∈ {2, 3} → 2 cases

   P(A wins) = (3 + 2) / 8 = 5/8 = **0.625**. Also P(B wins) = 1/8 and P(collision) = 2/8.

   ![Station A with n = 1 choosing K from 0 to 1 and station B with n = 2 choosing K from 0 to 3, with a table of all 8 K combinations](images/computer-networks-backoff-race-case2.png)
   *Figure: Second back-off race between A and B. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) 0.5** — assumes both stations have the same range, ignoring B's doubled window.
   - **(c) 0.75** — only the A = 0 case (3/4), forgetting that A may pick 1.
   - **(d) 1.0** — A can still lose or collide.

   **Remember for the exam**
   - First race: P(A wins) = 1/4, P(B wins) = 1/4, P(collision) = 1/2.
   - The winner gets an advantage in later races — this is the *capture effect*.
   - K range stops growing after 10 collisions (max 1023); the frame is dropped after 16 attempts.

   </blockquote>
   </details>

14. **Which of the following statements is TRUE about CSMA/CD** *[nipu bhai mcq 460]*  
   (a) IEEE 802.11 wireless LAN runs CSMA/CD protocol  
   (b) Ethernet is not based on CSMA/CD protocol  
   (c) CSMA/CD is not suitable for a high propagation delay network like satellite network  
   (d) There is no contention in a CSMA/CD network

   answer: c — CSMA/CD is not suitable for a high propagation delay network like satellite network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) CSMA/CD is not suitable for a high propagation delay network like satellite network.** With a very long propagation delay, collisions are detected too late and frames would have to be enormous, so efficiency becomes very poor.

   CSMA/CD only works if a sender is still transmitting when a collision signal returns, i.e. Tx ≥ 2Tp. In a satellite link the one-way delay is about 270 ms. To satisfy the rule, every frame would have to be huge, and the channel would sit wasted during long collision periods. The efficiency formula, 1 / (1 + 6.44a) with a = Tp / Tx, shows that efficiency falls sharply as Tp grows. Also, a ground station often cannot hear the other stations directly, so it cannot sense the carrier or detect collisions at all.

   Why the other options are wrong:
   - **(a)** — IEEE 802.11 wireless LAN uses **CSMA/CA** (collision avoidance), because a radio cannot listen while it transmits.
   - **(b)** — classic Ethernet (IEEE 802.3) is exactly the network that is based on CSMA/CD.
   - **(d)** — CSMA/CD is a *contention* protocol: stations compete for the shared medium, which is why collisions happen.

   **Remember for the exam**
   - Contention protocols: ALOHA, CSMA, CSMA/CD, CSMA/CA.
   - Contention-free (controlled access): token passing, polling, reservation.
   - Satellite and long links use reservation or TDMA/FDMA schemes instead.
   - CSMA/CD condition: Tx ≥ 2Tp, i.e. L ≥ 2 × Tp × B.

   </blockquote>
   </details>

15. **Which of the following is not a field in the Ethernet message packet?** *[nipu bhai mcq 465]*  
   (a) Type  
   (b) Data  
   (c) Pin-code  
   (d) Address

   answer: c — Pin-code  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Pin-code.** An Ethernet frame has address, type/length, data and CRC fields; there is no "pin-code" field.

   An *Ethernet frame* is the unit of data sent on an Ethernet LAN at the Data Link layer. Its fields carry everything a receiver needs: who it is for, who sent it, what kind of data is inside, the data itself, and a check value to detect errors. A pin-code (a postal code or a security PIN) has nothing to do with this.

   ![IEEE 802.3 Ethernet frame format: Preamble 7 bytes, SFD 1 byte, Destination address 6 bytes, Source address 6 bytes, Length 2 bytes, Data 46 to 1500 bytes, CRC 4 bytes](images/computer-networks-ieee-802-3-ethernet-frame-format.png)
   *Figure: IEEE 802.3 Ethernet frame format. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Type** — Ethernet II has a 2-byte Type field (e.g. 0x0800 = IPv4, 0x0806 = ARP); IEEE 802.3 uses this position as Length.
   - **(b) Data** — the payload field, 46 to 1500 bytes.
   - **(d) Address** — the frame carries a 6-byte destination and a 6-byte source MAC address.

   **Remember for the exam**
   - Preamble 7 B + SFD 1 B (pattern 10101011) are for synchronisation and are not counted in frame size.
   - Header = 6 + 6 + 2 = 14 bytes; CRC (FCS) = 4 bytes.
   - Minimum frame 64 bytes (data padded to 46); maximum 1518 bytes (MTU 1500).
   - MAC address = 48 bits; broadcast address = FF:FF:FF:FF:FF:FF.

   </blockquote>
   </details>

16. **Contention is** *[nipu bhai mcq 469]*  
   (a) One or more conductors that serve as a common connection for a related group of devices.  
   (b) A continuous frequency capable of being modulated or impressed with a second signal.  
   (c) The condition when two or more stations attempt to use the same channel at the same time.  
   (d) A collection of interconnected functional units that provides a data communications service among stations attached to the network.

   answer: c — The condition when two or more stations attempt to use the same channel at the same time.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) The condition when two or more stations attempt to use the same channel at the same time.** Contention means competition among stations for one shared medium.

   When many stations share one channel and none of them is in charge, each station decides for itself when to send. If two or more want to send at the same moment, they are *contending* for the channel. Contention can lead to *collisions*, where signals overlap and are destroyed. Protocols that allow this free competition — ALOHA, CSMA, CSMA/CD, CSMA/CA — are called *contention-based* or *random access* protocols.

   Why the other options are wrong:
   - **(a)** describes a **bus** — conductors that form a common connection for a group of devices.
   - **(b)** describes a **carrier** — a continuous frequency that can be modulated with another signal.
   - **(d)** describes a **network** — interconnected units providing data communication among stations.

   **Remember for the exam**
   | Category | Examples | Collisions? |
   |---|---|---|
   | Random access (contention) | ALOHA, CSMA, CSMA/CD, CSMA/CA | Yes |
   | Controlled access | Token passing, polling, reservation | No |
   | Channelization | FDMA, TDMA, CDMA | No |

   </blockquote>
   </details>

17. **Which of the following has the smallest default maximum Physical Receive Packet size?** *[nipu bhai mcq 470]*  
   (a) ARCnet  
   (b) Ethernet  
   (c) Token Ring [4 Mbps]  
   (d) Token Ring [16 Mbps]

   answer: a — ARCnet  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ARCnet.** Standard ARCnet can carry packets of at most 508 bytes, which is smaller than Ethernet (1500 bytes) and both Token Ring speeds.

   The *maximum packet size* (MTU) is the largest block of data a single frame can carry on a given network. *ARCnet* (Attached Resource Computer network) is an old token-passing LAN that runs at 2.5 Mbps. Its hardware buffers are small, so a standard ARCnet packet holds up to 508 bytes of data. That is even below the 576-byte minimum that every IP host must accept, so IP over ARCnet (RFC 1201) needs a special fragmentation layer to send bigger datagrams. All the other choices allow larger frames:
   - Ethernet: 1500 bytes of data per frame.
   - Token Ring 4 Mbps: about 4464 bytes.
   - Token Ring 16 Mbps: about 17,914 bytes.

   Why the other options are wrong:
   - **(b) Ethernet** — 1500 bytes, about three times ARCnet's limit (the book's key picked this because its table left ARCnet out).
   - **(c) Token Ring [4 Mbps]** — about 4.5 KB, much bigger.
   - **(d) Token Ring [16 Mbps]** — the largest of all, about 17.9 KB.

   **Remember for the exam**
   | Network | Default MTU (bytes) |
   |---|---|
   | ARCnet | 508 |
   | X.25 / minimum IP | 576 |
   | Ethernet | 1500 |
   | FDDI | 4352 |
   | Token Ring 4 Mbps | 4464 |
   | Token Ring 16 Mbps | 17,914 |

   - ARCnet: 2.5 Mbps, token passing, invented by Datapoint in 1977.

   </blockquote>
   </details>

18. **Which of the following statement is/are false about CSMA/CD protocol.** *[nipu bhai mcq 478]*  
   (a) To detect collision in CSMD/CD transmission time should be greater than or equal to twice of propagation delay (Tx>2Tp).  
   (b) Ethernet is not based on CSMA/CD.  
   (c) There is no contention in CSMA/CD Network.  
   (d) There is contention in CSMA/CD Network.

   answer: b, c — Ethernet is not based on CSMA/CD.; There is no contention in CSMA/CD Network.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) and (c) are the false statements.** Ethernet *is* based on CSMA/CD, and a CSMA/CD network *does* have contention; statements (a) and (d) are true.

   *CSMA/CD* lets many stations share one cable. Each station listens, sends when the channel is idle, and watches for collisions while sending. Because no one controls the order, stations compete for the medium — this competition is called *contention*. That is why CSMA/CD is classed as a *contention* (random access) protocol. Classic Ethernet, defined in IEEE 802.3, uses exactly this method.

   For a sender to notice a collision, it must still be sending when the collision signal comes back from the farthest station. The worst case takes a full round trip, so the *transmission time* must be at least twice the *propagation delay*: Tx ≥ 2Tp.

   Checking each statement:
   - **(a) Tx ≥ 2Tp is needed to detect a collision** — true; this condition sets the minimum frame size (64 bytes in 10 Mbps Ethernet).
   - **(b) Ethernet is not based on CSMA/CD** — **false**; IEEE 802.3 Ethernet is the standard CSMA/CD network.
   - **(c) There is no contention in CSMA/CD** — **false**; stations do compete, which causes collisions.
   - **(d) There is contention in CSMA/CD** — true.

   **Remember for the exam**
   - Minimum frame size: L = 2 × Tp × B.
   - Efficiency of CSMA/CD = 1 / (1 + 6.44a), where a = Tp / Tx.
   - On a collision: stop, send a 48-bit jam signal, back off with binary exponential back-off, give up after 16 tries.
   - Wi-Fi uses CSMA/CA, not CSMA/CD.

   </blockquote>
   </details>

19. **Which of the following are Gigabit Ethernets?** *[nipu bhai mcq 488]*  
   (a) 1000 BASE-LX  
   (b) 1000 BASE-CX  
   (c) 1000 BASE-SX  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** 1000BASE-LX, 1000BASE-CX and 1000BASE-SX are all Gigabit Ethernet physical layers defined in IEEE 802.3z; they run at 1000 Mbps (1 Gbps).

   The name of an Ethernet standard tells you its features. **1000** = 1000 Mbps speed, **BASE** = baseband signalling, and the suffix tells you the medium. *Gigabit Ethernet* (GbE) carries Ethernet frames at 1 Gbps and keeps the same frame format as older Ethernet. IEEE 802.3z (1998) defined the 1000BASE-X family:
   - **1000BASE-SX** — S = *short* wavelength (850 nm) laser over multimode fibre, up to about 550 m.
   - **1000BASE-LX** — L = *long* wavelength (1300 nm) laser over single-mode or multimode fibre, up to about 5 km.
   - **1000BASE-CX** — C = *copper*, shielded balanced cable, only about 25 m (for equipment rooms).

   Why the other options are wrong:
   - **(a)**, **(b)**, **(c)** alone — each is a Gigabit Ethernet standard, but picking only one ignores the other two.

   **Remember for the exam**
   | Standard | Medium | Max distance | IEEE |
   |---|---|---|---|
   | 1000BASE-SX | Multimode fibre, 850 nm | ~550 m | 802.3z |
   | 1000BASE-LX | Single/multimode fibre, 1300 nm | ~5 km | 802.3z |
   | 1000BASE-CX | Shielded copper (STP) | 25 m | 802.3z |
   | 1000BASE-T | 4 pairs Cat5/Cat5e UTP | 100 m | 802.3ab |

   - 10BASE-T = Ethernet (10 Mbps); 100BASE-TX = Fast Ethernet; 10GBASE = 10 Gigabit Ethernet (802.3ae).

   </blockquote>
   </details>

20. **Consider the following network:** *[nipu bhai mcq 758]*  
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

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) PC1 and PC3 detect collision and use binary exponential back off.** A hub has no intelligence, so the sending PCs themselves notice the collision and each waits a random back-off time before retrying.

   A *hub* is a Physical layer (Layer 1) device. It takes the bits that arrive on one port and repeats them out of all other ports. All four PCs therefore share one *collision domain*. When PC1 and PC3 transmit together, their signals overlap on the shared segment. Both are running *CSMA/CD*: while sending they also listen, so each one sees that the signal on the wire is not what it sent. Each then:
   - stops sending and sends a short *jam signal* so all stations know,
   - picks a random number K from 0 to 2ⁿ − 1 (n = collisions so far) — this is *binary exponential back-off*,
   - waits K slot times, senses the channel again, and retransmits.

   Why the other options are wrong:
   - **(a)** — a hub cannot detect collisions or pick a winner; it just repeats signals.
   - **(c)** — tokens are used in Token Ring, not in a hub-based Ethernet.
   - **(d)** — there is no switch in this network; only a switch would split collision domains.

   **Remember for the exam**
   - Hub = 1 collision domain + 1 broadcast domain; half-duplex; CSMA/CD needed.
   - Switch = 1 collision domain per port; full-duplex; no collisions.
   - Back-off: after the 1st collision K ∈ {0,1}, after the 2nd K ∈ {0..3}; capped at 1023 after 10 collisions; frame dropped after 16 tries.
   - Slot time in 10 Mbps Ethernet = 51.2 µs (512 bit times).

   </blockquote>
   </details>

21. **A token-ring network has 20 stations. Only the station holding the token is allowed to transmit.** *[nipu bhai mcq 759]*  
   Which statement is TRUE? [nipu bhai mcq 759]

   (a) Two stations can transmit simultaneously  
   (b) Collision probability is high  
   (c) Access is controlled by possession of the token  
   (d) CSMA/CD is required

   answer: c — Access is controlled by possession of the token  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Access is controlled by possession of the token.** In a token ring, a station may transmit only while it holds the token, so the token decides who uses the ring.

   *Token Ring* (IEEE 802.5) connects stations in a logical ring. A small special frame called the *token* travels from one station to the next. A station that has data waits for the free token, grabs it, and sends its frame. The frame goes around the ring; the destination copies it, and the sender removes it when it returns. The sender then releases a new free token to the next station. Since only one station holds the token at a time, only one station sends at a time. There are no collisions, and every station gets a turn within a known maximum time.

   Why the other options are wrong:
   - **(a)** — only the single token holder can transmit, so two stations never send at the same time.
   - **(b)** — collisions do not happen in a correctly working token ring.
   - **(d)** — CSMA/CD is the Ethernet method; token passing replaces it.

   **Remember for the exam**
   - Token Ring: IEEE 802.5, 4 or 16 Mbps, physical star wired to a MAU (Multistation Access Unit), logical ring.
   - Token Bus: IEEE 802.4, physical bus, logical ring.
   - FDDI: 100 Mbps dual fibre ring, timed token.
   - A *monitor station* watches for a lost token and creates a new one.
   - Token passing = controlled access, collision-free, fair, but adds waiting time for the token.

   </blockquote>
   </details>

22. **A pure ALOHA Network transmits 200 bit frames using a shared channel with 200 Kbps bandwidth. If the system (all stations put together) produces 500 frames per second, then the throughput of the system is ______.** *[nipu bhai mcq 752]*  
   (a) 0.384  
   (b) 0.184  
   (c) 0.286  
   (d) 0.586

   answer: b — 0.184  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 0.184.** The frame time is 1 ms, so 500 frames per second gives an offered load G = 0.5, and pure ALOHA throughput S = G·e^(−2G) = 0.5 × e^(−1) ≈ 0.184.

   In pure ALOHA, *G* is the average number of frames offered per frame time, and *S* (throughput) is the fraction of frame times that carry a successful frame. A frame succeeds only if no other frame starts within one frame time before or after it, so the vulnerable time is 2 frame times.

   Step 1: Frame time
   $T_{fr} = \dfrac{200\ \text{bits}}{200 \times 10^3\ \text{bps}} = 1\ \text{ms}$

   Step 2: Offered load
   $G = 500\ \text{frames/s} \times 10^{-3}\ \text{s} = 0.5$

   Step 3: Throughput
   $S = G \, e^{-2G} = 0.5 \times e^{-1} = 0.5 \times 0.368 = 0.184$

   So about 18.4% of the time slots carry a good frame, i.e. 500 × 0.184 ≈ 92 frames per second succeed. Here G = 0.5 is exactly the load that gives pure ALOHA its maximum throughput.

   Why the other options are wrong:
   - **(a) 0.384**, **(c) 0.286**, **(d) 0.586** — none matches G·e^(−2G) at G = 0.5; pure ALOHA can never exceed 0.184.

   **Remember for the exam**
   | | Pure ALOHA | Slotted ALOHA |
   |---|---|---|
   | Formula | S = G·e^(−2G) | S = G·e^(−G) |
   | Best load | G = 0.5 | G = 1 |
   | Max throughput | 0.184 (18.4%) | 0.368 (36.8%) |

   - Common variants: 1000 frames/s → G = 1 → S = e^(−2) ≈ 0.135; 250 frames/s → G = 0.25 → S ≈ 0.152.

   </blockquote>
   </details>

## Subnetting & IP Addressing (19)

1. **The default subnet mask of a Class C network is** *[nipu bhai mcq clouditorg exam]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.128

   answer: c — 255.255.255.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 255.255.255.0.** A Class C address uses the first 24 bits for the network, so its default mask is /24, which is 255.255.255.0.

   A *subnet mask* marks which bits of an IP address belong to the network part (1s) and which belong to the host part (0s). In *classful addressing* the first bits of the address fix its class, and each class has a default mask. Class C addresses start with bits 110, so the first octet is 192–223. The first three octets (24 bits) are the network ID and the last octet (8 bits) is the host ID. That gives 2⁸ − 2 = 254 usable hosts per Class C network.

   ![Classful IPv4 address layout: Class A /8, Class B /16, Class C /24 with network and host bits, Class D multicast and Class E reserved](images/computer-networks-classful-ip-address-classes.webp)
   *Figure: IPv4 address classes and their network/host split. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) 255.0.0.0** — the Class A default mask (/8).
   - **(b) 255.255.0.0** — the Class B default mask (/16).
   - **(d) 255.255.255.128** — a /25 mask; it is a subnet of a Class C network, not the default.

   **Remember for the exam**
   | Class | First octet | Leading bits | Default mask | Usable hosts |
   |---|---|---|---|---|
   | A | 1–126 | 0 | 255.0.0.0 (/8) | 16,777,214 |
   | B | 128–191 | 10 | 255.255.0.0 (/16) | 65,534 |
   | C | 192–223 | 110 | 255.255.255.0 (/24) | 254 |
   | D | 224–239 | 1110 | — (multicast) | — |
   | E | 240–255 | 1111 | — (reserved) | — |

   - 127.x.x.x is reserved for loopback.

   </blockquote>
   </details>

2. **The subnet mask for /26 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 255.255.255.128  
   (b) 255.255.255.192  
   (c) 255.255.255.224  
   (d) 255.255.255.240

   answer: b — 255.255.255.192  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 255.255.255.192.** A /26 mask has 26 ones: 24 ones fill the first three octets, and the last 2 ones sit at the left of the fourth octet, giving `11000000` = 192.

   A *subnet mask* is a 32-bit pattern. The 1-bits mark the network part of an IP address and the 0-bits mark the host part. The number after the slash (CIDR notation) simply counts the 1-bits.

   For /26:
   - Octets 1 to 3: `11111111.11111111.11111111` = 255.255.255
   - Octet 4: `11000000` = 128 + 64 = 192

   So the mask is 255.255.255.192.

   Why the other options are wrong:
   - (a) 255.255.255.128 is /25 (only one extra 1-bit).
   - (c) 255.255.255.224 is /27 (three extra 1-bits).
   - (d) 255.255.255.240 is /28 (four extra 1-bits).

   **Remember for the exam**

   | Prefix | Subnet mask | Block size | Usable hosts |
   |---|---|---|---|
   | /24 | 255.255.255.0 | 256 | 254 |
   | /25 | 255.255.255.128 | 128 | 126 |
   | /26 | 255.255.255.192 | 64 | 62 |
   | /27 | 255.255.255.224 | 32 | 30 |
   | /28 | 255.255.255.240 | 16 | 14 |
   | /29 | 255.255.255.248 | 8 | 6 |
   | /30 | 255.255.255.252 | 4 | 2 |

   - Quick trick: block size = 256 − last mask octet (256 − 192 = 64).
   - Usable hosts = $2^{h} - 2$, where *h* = 32 − prefix.

   </blockquote>
   </details>

3. **Usable host addresses in a /24 network are** *[nipu bhai mcq clouditorg exam]*  
   (a) 254  
   (b) 256  
   (c) 255  
   (d) 253

   answer: a — 254  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 254.** A /24 network leaves 8 host bits, which give $2^8 = 256$ addresses; two of them are reserved, so 254 can be given to hosts.

   In every subnet, two addresses cannot be assigned to a device:
   - the **network address** – all host bits are 0 (it names the network itself);
   - the **broadcast address** – all host bits are 1 (it sends to every host on the network).

   So for /24: host bits = 32 − 24 = 8, total = 256, usable = 256 − 2 = 254. Example: in 192.168.1.0/24, the network is 192.168.1.0, the broadcast is 192.168.1.255, and hosts are 192.168.1.1 to 192.168.1.254.

   Why the other options are wrong:
   - (b) 256 is the total number of addresses, not the usable ones.
   - (c) 255 removes only one reserved address.
   - (d) 253 removes one address too many.

   **Remember for the exam**
   - Usable hosts = $2^{(32 - n)} - 2$.
   - /24 → 254, /25 → 126, /26 → 62, /27 → 30, /28 → 14, /29 → 6, /30 → 2.
   - /31 is a special case used on point-to-point links (2 addresses, no broadcast).

   </blockquote>
   </details>

4. **Usable host addresses in a /27 network are** *[nipu bhai mcq clouditorg exam]*  
   (a) 32  
   (b) 62  
   (c) 14  
   (d) 30

   answer: d — 30  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 30.** A /27 leaves 5 host bits: $2^5 = 32$ addresses, minus the network and broadcast addresses, gives 30 usable hosts.

   The prefix /27 means 27 bits belong to the network. The rest, 32 − 27 = 5 bits, form the host part. Five bits can make 32 different patterns. The all-zeros pattern is the network address and the all-ones pattern is the broadcast address, so neither can be given to a computer. That leaves 30.

   The mask for /27 is 255.255.255.224, and each /27 block holds 32 addresses (for example .0–.31, .32–.63, and so on).

   Why the other options are wrong:
   - (a) 32 is the total block size, not usable hosts.
   - (b) 62 is the usable count for /26.
   - (c) 14 is the usable count for /28.

   **Remember for the exam**
   - Formula: usable hosts = $2^{h} - 2$, where *h* is the number of host bits.
   - Number of subnets made by borrowing *s* bits = $2^{s}$ (a Class C split into /27 gives $2^3 = 8$ subnets).
   - /27 → mask .224, block 32, 30 hosts.

   </blockquote>
   </details>

5. **You have an IP address of 172.16.13.5 with a 255.255.255.128 subnet mask. What is your class of address, subnet address, and broadcast address?** *[nipu bhai mcq clouditorg exam]*  
   (a) Class A, Subnet 172.16.13.0, Broadcast address 172.16.13.127  
   (b) Class B, Subnet 172.16.13.0, Broadcast address 172.16.13.127  
   (c) Class B, Subnet 172.16.13.0, Broadcast address 172.16.13.255  
   (d) Class B, Subnet 172.16.0.0, Broadcast address 172.16.255.255

   answer: b — Class B, Subnet 172.16.13.0, Broadcast address 172.16.13.127  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Class B, Subnet 172.16.13.0, Broadcast address 172.16.13.127.** The first octet 172 falls in 128–191, so it is Class B; the mask .128 makes blocks of 128 in the last octet, and 5 falls in the block 0–127.

   Step 1: Find the class. The first octet is 172. Class B covers 128–191, so the address is Class B.

   Step 2: Find the subnet. The mask 255.255.255.128 is /25. Block size = 256 − 128 = 128. So the fourth octet is split into 0–127 and 128–255. The host part .5 lies in 0–127, so the subnet (network) address is 172.16.13.0.

   Step 3: Find the broadcast. The broadcast is the last address of the block: 172.16.13.127.

   Why the other options are wrong:
   - (a) 172 is not a Class A address (Class A is 1–126).
   - (c) .255 would be the broadcast of a /24, not a /25.
   - (d) 172.16.0.0 and 172.16.255.255 use the default Class B mask /16, ignoring the given .128 mask.

   **Remember for the exam**
   - Network address = IP AND mask (all host bits 0).
   - Broadcast address = network address with all host bits set to 1.
   - 172.16.0.0 – 172.31.255.255 is the private range inside Class B.
   - Usable range here: 172.16.13.1 – 172.16.13.126 (126 hosts).

   </blockquote>
   </details>

6. **Default network mask for CLASS B is?** *[nipu bhai mcq clouditorg exam]*  
   (a) 255.0.0.0  
   (b) 255.255.0.0  
   (c) 255.255.255.0  
   (d) 255.255.255.255

   answer: b — 255.255.0.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 255.255.0.0.** In classful addressing a Class B address uses the first 16 bits for the network and the last 16 bits for hosts, so its default mask is /16 = 255.255.0.0.

   A *default mask* is the mask an address class uses when no subnetting is done. Class B was designed for medium-size networks: 16 network bits (the first two bits are fixed as `10`) and 16 host bits, giving $2^{16} - 2 = 65{,}534$ usable hosts per network.

   Why the other options are wrong:
   - (a) 255.0.0.0 is the Class A default mask (/8).
   - (c) 255.255.255.0 is the Class C default mask (/24).
   - (d) 255.255.255.255 is not a network mask; it is the *limited broadcast* address.

   **Remember for the exam**

   | Class | First octet | Leading bits | Default mask | Usable hosts/network |
   |---|---|---|---|---|
   | A | 1–126 | 0 | 255.0.0.0 (/8) | 16,777,214 |
   | B | 128–191 | 10 | 255.255.0.0 (/16) | 65,534 |
   | C | 192–223 | 110 | 255.255.255.0 (/24) | 254 |
   | D | 224–239 | 1110 | none (multicast) | – |
   | E | 240–255 | 1111 | none (experimental) | – |

   </blockquote>
   </details>

7. **The first octet of a Class A IP address ranges from:** *[nipu bhai mcq clouditorg exam]*  
   (a) 192 to 223  
   (b) 128 to 191  
   (c) 1 to 126  
   (d) 224 to 239

   answer: c — 1 to 126  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1 to 126.** A Class A address starts with the bit `0`, so its first octet can be 0–127; 0 and 127 are reserved, leaving 1–126 for real networks.

   In *classful addressing* (the old IPv4 scheme), the first few bits of an address decide its class. For Class A the first bit is `0`, so the first octet ranges from `00000000` (0) to `01111111` (127). Two values are kept aside:
   - **0** means "this network" and is not used for hosts.
   - **127** is the *loopback* range (127.0.0.1 tests your own machine).

   So usable Class A networks have a first octet of 1 to 126. Some books write the raw range 0–127; exam keys usually want 1–126.

   ![Classful IPv4 address formats showing how many bits are network and host bits in Class A, B, C, D and E](images/computer-networks-classful-ip-address-classes.webp)
   *Figure: Network and host bits in each IP address class. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) 192–223 is Class C.
   - (b) 128–191 is Class B.
   - (d) 224–239 is Class D (multicast).

   **Remember for the exam**
   - Class A: 8 network bits, 24 host bits, 126 usable networks, 16,777,214 hosts each.
   - Class E: 240–255, reserved for experiments.
   - Private Class A block: 10.0.0.0/8.

   </blockquote>
   </details>

8. **What is the broadcast address of 192.168.5.70/26?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 192.168.5.126  
   (b) 192.168.5.127  
   (c) 192.168.5.63  
   (d) 192.168.5.255

   answer: b — 192.168.5.127  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 192.168.5.127.** A /26 splits the last octet into blocks of 64; .70 lies in the block 64–127, so the broadcast address is the last one, 192.168.5.127.

   Step 1: /26 → mask 255.255.255.192. Block size = 256 − 192 = 64.

   Step 2: The blocks in the fourth octet are 0–63, 64–127, 128–191, 192–255.

   Step 3: 70 falls in 64–127. So:
   - Network address = 192.168.5.64
   - Broadcast address = 192.168.5.127
   - Usable hosts = 192.168.5.65 to 192.168.5.126 (62 hosts)

   The *broadcast address* is the address with every host bit set to 1. A packet sent to it reaches every host in that subnet.

   Why the other options are wrong:
   - (a) .126 is the last usable host, not the broadcast.
   - (c) .63 is the broadcast of the previous block (0–63).
   - (d) .255 is the broadcast of the whole /24, not of this /26.

   **Remember for the exam**
   - Broadcast = next block's network address − 1.
   - First usable host = network + 1; last usable host = broadcast − 1.
   - 255.255.255.255 is the *limited broadcast* (never forwarded by routers).

   </blockquote>
   </details>

9. **How many usable host addresses are there in a /28 network?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) 15  
   (b) 30  
   (c) 16  
   (d) 14

   answer: d — 14  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 14.** A /28 leaves 4 host bits: $2^4 = 16$ addresses, minus the network and broadcast addresses, gives 14.

   Host bits = 32 − 28 = 4. Four bits make 16 patterns (0000 to 1111). The pattern 0000 is the network address and 1111 is the broadcast address, so 16 − 2 = 14 addresses can be given to devices. The mask for /28 is 255.255.255.240, and each block holds 16 addresses (.0–.15, .16–.31, …).

   Why the other options are wrong:
   - (a) 15 removes only one reserved address.
   - (b) 30 is the usable count for /27.
   - (c) 16 is the total block size, not usable hosts.

   **Remember for the exam**
   - /28 → mask .240, block 16, 14 hosts.
   - /29 → mask .248, block 8, 6 hosts.
   - /30 → mask .252, block 4, 2 hosts (common on router-to-router links).

   </blockquote>
   </details>

10. **What is the broadcast address of 172.20.130.45/21?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 172.20.131.255  
   (b) 172.20.130.255  
   (c) 172.20.143.255  
   (d) 172.20.135.255

   answer: d — 172.20.135.255  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 172.20.135.255.** A /21 mask makes blocks of 8 in the third octet; 130 lies in 128–135, so the broadcast is 172.20.135.255.

   Step 1: /21 = 8 + 8 + 5 bits. The interesting octet is the third one, where 5 bits belong to the network. Mask = 255.255.248.0 (`11111000` = 248).

   Step 2: Block size in the third octet = 256 − 248 = 8. Blocks: …, 120–127, **128–135**, 136–143, …

   Step 3: The third octet is 130, which lies in 128–135. So:
   - Network address = 172.20.128.0
   - Broadcast address = 172.20.135.255 (last third-octet value 135, all host bits 1 → .255)

   Why the other options are wrong:
   - (a) 172.20.131.255 is a /22 style block (128–131).
   - (b) 172.20.130.255 is the broadcast of a /24.
   - (c) 172.20.143.255 is the broadcast of a /20 (128–143).

   **Remember for the exam**
   - Find the "interesting octet" (where the mask is not 255 or 0), then use block size = 256 − mask value.
   - /21 holds $2^{11} - 2 = 2046$ usable hosts.
   - /20 → 255.255.240.0, /21 → 255.255.248.0, /22 → 255.255.252.0, /23 → 255.255.254.0.

   </blockquote>
   </details>

11. **The number of usable host addresses in a /22 network is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 1024  
   (b) 1022  
   (c) 2046  
   (d) 510

   answer: b — 1022  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1022.** A /22 leaves 10 host bits: $2^{10} = 1024$ addresses, minus 2 reserved ones, gives 1022 usable hosts.

   Host bits = 32 − 22 = 10. Ten bits make 1024 patterns. The all-zeros host part is the network address and the all-ones host part is the broadcast address, so 1024 − 2 = 1022. A /22 covers four /24 blocks (for example 10.0.0.0 to 10.0.3.255), and its mask is 255.255.252.0.

   Why the other options are wrong:
   - (a) 1024 is the total address count, not usable hosts.
   - (c) 2046 is the usable count for /21.
   - (d) 510 is the usable count for /23.

   **Remember for the exam**

   | Prefix | Mask | Usable hosts |
   |---|---|---|
   | /20 | 255.255.240.0 | 4094 |
   | /21 | 255.255.248.0 | 2046 |
   | /22 | 255.255.252.0 | 1022 |
   | /23 | 255.255.254.0 | 510 |
   | /24 | 255.255.255.0 | 254 |

   </blockquote>
   </details>

12. **What is the network address of 10.5.77.200/18?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 10.5.0.0  
   (b) 10.5.64.0  
   (c) 10.5.77.0  
   (d) 10.5.128.0

   answer: b — 10.5.64.0  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 10.5.64.0.** A /18 mask is 255.255.192.0, which makes blocks of 64 in the third octet; 77 lies in 64–127, so the network address is 10.5.64.0.

   Step 1: /18 = 8 + 8 + 2 bits. In the third octet only 2 bits are network bits: `11000000` = 192. Mask = 255.255.192.0.

   Step 2: Block size = 256 − 192 = 64. Blocks in the third octet: 0–63, **64–127**, 128–191, 192–255.

   Step 3: 77 lies in 64–127. The *network address* has every host bit set to 0, so the third octet becomes 64 and the fourth becomes 0: **10.5.64.0**. (Its broadcast is 10.5.127.255.)

   You can also do a bitwise AND: 77 = `01001101`, 192 = `11000000`, AND = `01000000` = 64.

   Why the other options are wrong:
   - (a) 10.5.0.0 is the first /18 block (0–63), which does not contain 77.
   - (c) 10.5.77.0 uses a /24 mask, not /18.
   - (d) 10.5.128.0 is the third block (128–191).

   **Remember for the exam**
   - Network address = IP AND mask.
   - /18 holds $2^{14} - 2 = 16{,}382$ usable hosts.
   - 10.0.0.0/8 is a private range, so this is a private address.

   </blockquote>
   </details>

13. **The maximum number of usable hosts in a Class B network (no subnetting) is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 65534  
   (b) 16382  
   (c) 254  
   (d) 65536

   answer: a — 65534  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 65534.** A Class B network has 16 host bits: $2^{16} = 65{,}536$ addresses, minus the network and broadcast addresses, gives 65,534 usable hosts.

   Class B uses the default mask 255.255.0.0 (/16). The first two octets name the network and the last two octets (16 bits) name the host. Without subnetting, one Class B network such as 150.10.0.0 runs from 150.10.0.0 (network) to 150.10.255.255 (broadcast), and every address in between can be a host.

   Why the other options are wrong:
   - (b) 16382 = $2^{14} - 2$, which is the usable host count of a /18 network, not of a whole Class B network.
   - (c) 254 is the usable count for a Class C network.
   - (d) 65536 is the total number of addresses, including the two reserved ones.

   **Remember for the exam**
   - Class A: $2^{24} - 2 = 16{,}777{,}214$ hosts per network; 126 networks.
   - Class B: $2^{16} - 2 = 65{,}534$ hosts per network; $2^{14} = 16{,}384$ networks.
   - Class C: $2^{8} - 2 = 254$ hosts per network; $2^{21} = 2{,}097{,}152$ networks.

   </blockquote>
   </details>

14. **Which of the following is not a class A host address?** *[nipu bhai mcq 466]*  
   (a) 128.4.5.6  
   (b) 117.4.5.1  
   (c) 117.0.0.0  
   (d) 117.8.0.0

   answer: a — 128.4.5.6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 128.4.5.6.** Its first octet is 128, which is in the Class B range (128–191), so it is not a Class A address at all.

   A Class A address has a first octet from 0 to 127 (1–126 usable). Here:
   - 128.4.5.6 → first octet 128 → **Class B**. This is the intended answer.
   - 117.4.5.1 → Class A, a normal host address.
   - 117.8.0.0 → Class A. With the default /8 mask the host part is 8.0.0, which is not all zeros, so it is a valid host.
   - 117.0.0.0 → Class A, but its host part (0.0.0) is all zeros, so strictly it is the *network address* of 117.0.0.0/8, not a host.

   So the question is slightly ambiguous: under the strict classful rules (c) is also not a host address. The standard key, which reads the question as "which address is not Class A", gives (a).

   Why the other options are not the intended answer:
   - (b) 117.4.5.1 is a normal Class A host.
   - (c) 117.0.0.0 is Class A (though it is the network ID).
   - (d) 117.8.0.0 is a valid Class A host.

   **Remember for the exam**
   - Host part all 0s → network address; all 1s → broadcast address. Neither is a host.
   - Class A network IDs: 1.0.0.0 to 126.0.0.0.
   - 127.x.x.x is loopback, never a host on a network.

   </blockquote>
   </details>

15. **Which of the following is a class B host address?** *[nipu bhai mcq 466]*  
   (a) 230.0.0.0  
   (b) 130.4.5.6  
   (c) 230.0.0.0  
   (d) 30.4.5.6

   answer: b — 130.4.5.6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 130.4.5.6.** Its first octet 130 lies in 128–191, which is the Class B range, and its host part (5.6) is neither all 0s nor all 1s.

   To find the class, look only at the first octet:
   - 1–126 → Class A
   - 128–191 → Class B
   - 192–223 → Class C
   - 224–239 → Class D (multicast)
   - 240–255 → Class E (experimental)

   130 is between 128 and 191, so 130.4.5.6 is a Class B host. In binary, 130 = `10000010` – it starts with `10`, which is exactly the Class B leading-bit pattern.

   Why the other options are wrong:
   - (a) and (c) 230.0.0.0 has first octet 230 → Class D (multicast), not a host address.
   - (d) 30.4.5.6 has first octet 30 → Class A.

   **Remember for the exam**
   - Leading bits: A = `0`, B = `10`, C = `110`, D = `1110`, E = `1111`.
   - Class B private range: 172.16.0.0 – 172.31.255.255.
   - Class B default mask: 255.255.0.0.

   </blockquote>
   </details>

16. **How many bits internet address is assigned each host on a TCP/IP internet which is used all communication with the host?** *[nipu bhai mcq 468]*  
   (a) 16 bits  
   (b) 32 bits  
   (c) 48 bits  
   (d) 64 bits

   answer: b — 32 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 32 bits.** On a TCP/IP internet each host gets a 32-bit IPv4 address, which is used for all communication with that host.

   An *IP address* is the logical address that the Internet Protocol uses to deliver packets to the right machine. IPv4 addresses are 32 bits long and are written in *dotted decimal* form as four 8-bit octets, for example 192.168.1.10. A 32-bit space gives $2^{32}$ ≈ 4.3 billion addresses.

   Why the other options are wrong:
   - (a) 16 bits is the size of a TCP/UDP *port number*, not an address.
   - (c) 48 bits is the size of a *MAC* (hardware) address.
   - (d) 64 bits is the interface-ID half of an IPv6 address; full IPv6 addresses are 128 bits.

   **Remember for the exam**

   | Address | Size | Layer |
   |---|---|---|
   | IPv4 | 32 bits | Network |
   | IPv6 | 128 bits | Network |
   | MAC | 48 bits | Data link |
   | Port | 16 bits | Transport |

   </blockquote>
   </details>

17. **IP address can be used to specify a broadcast and map to hardware broadcast if available. By conversion broadcast address has hosted all bits** *[nipu bhai mcq 466]*  
   (a) 0  
   (b) 1  
   (c) Both (a) and (b)  
   (d) None of these

   answer: b — 1  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 1.** By convention, a broadcast address has every bit of its host part set to 1.

   In an IP address, the network part says *which network* and the host part says *which machine*. Two host-part patterns are special:
   - **All 1s** → *broadcast address*. A packet sent here is delivered to every host on that network. If the underlying LAN supports it, IP maps this to the hardware broadcast (for Ethernet, MAC address FF:FF:FF:FF:FF:FF).
   - **All 0s** → the network address itself (it names the network, not a host).

   Example: for 192.168.1.0/24, the broadcast address is 192.168.1.255 (host part `11111111`).

   Why the other options are wrong:
   - (a) All 0s in the host part means the network address, not broadcast.
   - (c) Both cannot be true; each pattern has a different meaning.
   - (d) is wrong because (b) is correct.

   **Remember for the exam**
   - Directed broadcast: network part kept, host bits all 1 (e.g. 10.255.255.255 for 10.0.0.0/8); routers can forward it.
   - Limited broadcast: 255.255.255.255; stays inside the local network.
   - Ethernet broadcast MAC: FF:FF:FF:FF:FF:FF.

   </blockquote>
   </details>

18. **The subnet mask for a particular network is 255.255.31.0 Which of the following pairs of IP addresses could belong to this network?** *[nipu bhai mcq 471]*  
   (a) 172.57.88.62 and 172.56.87.23.2  
   (b) 10.35.28.2 and 10.35.29.4  
   (c) 191.203.31.87 and 191.234.31.88  
   (d) 128.8.129.43 and 128.8.161.55

   answer: d — 128.8.129.43 and 128.8.161.55  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 128.8.129.43 and 128.8.161.55.** When each address is ANDed with the mask 255.255.31.0, both give the same network part, 128.8.1.0, so they can be on the same network.

   This is GATE CS 2003. The mask 255.255.31.0 is unusual (non-contiguous), but the rule does not change: two hosts are on the same network if *IP AND mask* gives the same result for both.

   Mask in binary: `11111111.11111111.00011111.00000000`. So the first two octets must match fully, and in the third octet only the lowest 5 bits matter.

   Check (d):
   - 129 = `10000001` → AND `00011111` = `00000001` = 1
   - 161 = `10100001` → AND `00011111` = `00000001` = 1
   - Both give 128.8.1.0 → same network.

   Why the other options are wrong:
   - (a) The second octets differ (57 vs 56), so the networks differ. (The second address is printed with an extra dot; the GATE paper has 172.56.87.233.)
   - (b) 28 AND 31 = 28, but 29 AND 31 = 29 → different networks.
   - (c) The second octets differ (203 vs 234).

   **Remember for the exam**
   - Same network ⇔ (IP1 AND mask) = (IP2 AND mask).
   - Bits that are 0 in the mask are ignored when comparing.
   - Real networks use contiguous masks; non-contiguous masks appear only in such tricky exam questions.

   </blockquote>
   </details>

19. **ARP (Address Resolution Protocol) is** *[nipu bhai mcq 474]*  
   (a) A protocol used to dynamically bind IP Address to a low-level physical hardware address.  
   (b) A high level protocol for transferring files from one machine to another.  
   (c) A protocol used to monitor computers.  
   (d) A protocol that handles error and control messages.

   answer: a — A protocol used to dynamically bind IP Address to a low-level physical hardware address.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A protocol used to dynamically bind IP Address to a low-level physical hardware address.** ARP finds the MAC address that belongs to a known IP address on the local network.

   A packet carries the destination *IP address* (logical address). But on a LAN such as Ethernet, a frame can only be delivered using the *MAC address* (the 48-bit physical address burned into the network card). ARP (Address Resolution Protocol) fills this gap:
   - The sender broadcasts an **ARP request**: "Who has IP 192.168.1.5?"
   - Only the owner of that IP replies with an **ARP reply** (unicast) containing its MAC address.
   - The sender stores the pair in its **ARP cache** so it does not have to ask again for a while.

   Because this mapping is learned at run time, it is called *dynamic* binding.

   Why the other options are wrong:
   - (b) Transferring files is the job of FTP.
   - (c) Monitoring and managing devices is the job of SNMP.
   - (d) Error and control messages are handled by ICMP.

   **Remember for the exam**
   - ARP: IP → MAC. RARP: MAC → IP (old; replaced by BOOTP/DHCP).
   - ARP request is a broadcast; ARP reply is a unicast.
   - ARP works between the network layer and the data link layer; IPv6 uses NDP instead of ARP.

   </blockquote>
   </details>

## Multiplexing & Data Rate (19)

1. **Correct statement about DWDM** *[nipu bhai mcq clouditorg exam]*  
   (a) It can transmit data at very high speeds  
   (b) It can transmit very slow speeds  
   (c) DWSM stands for digital wave division multiplexing  
   (d) None of these

   answer: a — It can transmit data at very high speeds  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) It can transmit data at very high speeds.** DWDM sends many light signals of different wavelengths through one optical fibre at the same time, so the total capacity of the fibre becomes very large.

   *WDM* (Wavelength Division Multiplexing) is FDM for light: each input signal is given its own wavelength (colour) and all of them travel together through a single fibre. *DWDM* (Dense WDM) packs these wavelengths very close together, so one fibre can carry dozens or even well over a hundred channels. If each channel carries, say, 100 Gbps, the fibre carries terabits per second. That is why DWDM is used in long-distance and submarine backbone links.

   Why the other options are wrong:
   - (b) DWDM is built for high capacity, not slow speeds.
   - (c) DWDM stands for **Dense** Wavelength Division Multiplexing, not "digital wave division".
   - (d) is wrong because (a) is correct.

   **Remember for the exam**
   - WDM is an analog multiplexing technique used on optical fibre (it is FDM applied to light).
   - CWDM = Coarse WDM: wide channel spacing, fewer channels, cheaper, shorter distances.
   - DWDM = Dense WDM: narrow spacing, many channels, long haul; uses optical amplifiers (EDFA) and OADMs.

   </blockquote>
   </details>

2. **Stop-and-wait: transmission time 2 ms, one-way propagation delay 10 ms. The link utilisation is approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 8.3%  
   (b) 20%  
   (c) 16.7%  
   (d) 9.09%

   answer: d — 9.09%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 9.09%.** Stop-and-wait utilisation is $U = \frac{T_t}{T_t + 2T_p} = \frac{2}{2 + 2 \times 10} = \frac{2}{22} \approx 0.0909$, i.e. about 9.09%.

   In *stop-and-wait*, the sender sends one frame and then waits for its acknowledgement (ACK) before sending the next. One full cycle therefore takes:
   - the transmission time $T_t$ (time to push the frame's bits onto the link) = 2 ms,
   - the propagation time to the receiver $T_p$ = 10 ms,
   - the propagation time of the ACK back = 10 ms (ACK transmission time is usually ignored).

   Useful time is only $T_t$, so:

   Step 1: Cycle time = 2 + 10 + 10 = 22 ms.
   Step 2: $U = 2 / 22 = 0.0909$ → **9.09%**.

   Using $a = T_p / T_t = 5$: $U = \frac{1}{1 + 2a} = \frac{1}{11}$, the same result.

   ![Stop-and-wait flow: the sender sends one data frame and waits for the ACK before sending the next](images/computer-networks-stop-and-wait-flow.png)
   *Figure: Stop-and-wait: one frame, then wait for its ACK. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) 8.3% = 2/24, adds an extra 2 ms that is not there.
   - (b) 20% = 2/10, ignores the ACK's return trip.
   - (c) 16.7% = 2/12, counts the propagation delay only once.

   **Remember for the exam**
   - Stop-and-wait efficiency $= \frac{1}{1 + 2a}$, with $a = T_p / T_t$.
   - Throughput = efficiency × bandwidth.
   - Sliding window with window *W*: efficiency $= \frac{W}{1 + 2a}$ (capped at 100%).
   - Stop-and-wait is efficient only when $a$ is small (short links, large frames).

   </blockquote>
   </details>

3. **The maximum sender window size in Go-Back-N with 5-bit sequence numbers is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 32  
   (b) 16  
   (c) 15  
   (d) 31

   answer: d — 31  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 31.** With *k*-bit sequence numbers, the Go-Back-N sender window can be at most $2^k - 1$; for k = 5 that is $32 - 1 = 31$.

   *Go-Back-N (GBN)* is a sliding window protocol. The sender may send up to *W* frames without waiting for ACKs, but the receiver window is only 1 – it accepts frames strictly in order. If a frame is lost, the sender goes back and resends that frame and every frame after it.

   With 5 bits there are $2^5 = 32$ sequence numbers (0–31). The rule is $W_s + W_r \le 2^k$. Since $W_r = 1$, $W_s \le 31$. If the window were 32, the receiver could not tell a brand-new frame 0 from a resent old frame 0 after all ACKs were lost.

   ![Go-Back-N example where packet 2 is lost, later packets are discarded, and the window is sent again](images/computer-networks-go-back-n-lost-packet.jpg)
   *Figure: Go-Back-N resends the whole window from the lost frame. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (a) 32 = $2^k$; using all sequence numbers causes duplicate confusion.
   - (b) 16 = $2^{k-1}$ is the maximum window for **Selective Repeat**.
   - (c) 15 has no matching rule for 5 bits.

   **Remember for the exam**

   | Protocol | Sender window | Receiver window |
   |---|---|---|
   | Stop-and-wait | 1 | 1 |
   | Go-Back-N | $2^k - 1$ | 1 |
   | Selective Repeat | $2^{k-1}$ | $2^{k-1}$ |

   - GBN uses cumulative ACKs; Selective Repeat resends only the lost frame.

   </blockquote>
   </details>

4. **A router transmits at 1 Gbps. Eight 1500-byte packets arrive at once. The queuing delay of the 8th packet is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 72 µs  
   (b) 96 µs  
   (c) 84 µs  
   (d) 12 µs

   answer: c — 84 µs  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 84 µs.** Each packet needs 12 µs to be transmitted, and the 8th packet must wait while the 7 packets ahead of it are sent: 7 × 12 = 84 µs.

   *Queuing delay* is the time a packet waits in the router's buffer before its own transmission starts. *Transmission delay* is the time to push all bits of one packet onto the link: $T_t = L / R$.

   Step 1: Packet size L = 1500 bytes × 8 = 12,000 bits.
   Step 2: $T_t = 12{,}000 / 10^9$ s = 12 × 10⁻⁶ s = **12 µs**.
   Step 3: All 8 packets arrive together. Packet 1 waits 0, packet 2 waits 12 µs, …, packet *n* waits (n − 1) × 12 µs.
   Step 4: Packet 8 waits 7 × 12 = **84 µs**.

   Why the other options are wrong:
   - (a) 72 µs = 6 × 12, one packet too few.
   - (b) 96 µs = 8 × 12; this is when packet 8 *finishes* transmission (queuing + its own transmission), not its queuing delay.
   - (d) 12 µs is the transmission time of a single packet.

   **Remember for the exam**
   - Total nodal delay = processing + queuing + transmission + propagation.
   - Transmission delay = L / R (depends on packet size and bandwidth).
   - Propagation delay = d / s (depends on distance and signal speed).
   - Average queuing delay of N packets arriving together = $\frac{(N-1)}{2} \times T_t$.

   </blockquote>
   </details>

5. **Propagation delay of a 2000 km link with signal speed 2 x 10⁸ m/s is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 20 ms  
   (b) 1 ms  
   (c) 100 ms  
   (d) 10 ms

   answer: d — 10 ms  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 10 ms.** Propagation delay = distance ÷ signal speed = $\frac{2 \times 10^6 \text{ m}}{2 \times 10^8 \text{ m/s}} = 0.01$ s = 10 ms.

   *Propagation delay* is the time a single bit takes to travel from one end of the link to the other. It depends only on the length of the link and how fast the signal moves in the medium – not on packet size or bandwidth.

   Step 1: Distance d = 2000 km = 2,000,000 m = 2 × 10⁶ m.
   Step 2: Speed s = 2 × 10⁸ m/s (typical for copper or fibre, about 2/3 of the speed of light).
   Step 3: $T_p = d / s = 10^{-2}$ s = **10 ms**.

   Why the other options are wrong:
   - (a) 20 ms is the round-trip time (2 × T_p), not the one-way delay.
   - (b) 1 ms would need a link of only 200 km.
   - (c) 100 ms is ten times too large (a unit slip).

   **Remember for the exam**
   - Propagation delay $T_p = d / s$; transmission delay $T_t = L / R$.
   - RTT ≈ 2 × T_p (when transmission time is ignored).
   - Speed of light in vacuum = 3 × 10⁸ m/s; in cable/fibre ≈ 2 × 10⁸ m/s.
   - Bandwidth-delay product = R × T_p (bits "in flight" on the link).

   </blockquote>
   </details>

6. **Baud means the** *[nipu bhai mcq 472]*  
   (a) Number of bits transmitted per unit time  
   (b) Number of bytes transmitted per unit time  
   (c) Rate at which the signal changes  
   (d) None of these

   answer: c — Rate at which the signal changes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Rate at which the signal changes.** Baud (baud rate) counts the number of signal elements – signal changes or symbols – sent per second.

   A *signal element* (or *symbol*) is the smallest unit of a signal, such as one voltage level or one phase state held for a short time. Baud rate tells how many of these units are sent each second. One signal element can carry one bit or several bits, depending on how many levels the signal has. So:

   Bit rate = Baud rate × bits per signal element.

   Example: if a modem sends 1000 symbols per second and each symbol carries 2 bits, the baud rate is 1000 baud and the bit rate is 2000 bps.

   Why the other options are wrong:
   - (a) Bits per second is the **bit rate**, not baud. They are equal only when each symbol carries exactly one bit.
   - (b) Bytes per second is a throughput unit, not baud.
   - (d) is wrong because (c) is correct.

   **Remember for the exam**
   - Baud rate = signal rate = symbol rate = modulation rate.
   - Bit rate ≥ baud rate when a symbol carries more than one bit.
   - Bits per symbol = $\log_2 L$, where *L* = number of signal levels.
   - Bandwidth needed depends on the baud rate, not directly on the bit rate.

   </blockquote>
   </details>

7. **The ________ rate defines the number of data elements sent in 1s; the ________ rate is the number of signal elements sent in 1s** *[nipu bhai mcq 479]*  
   (a) data; signal  
   (b) signal; data  
   (c) baud; bit  
   (d) none of the above

   answer: a — data; signal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) data; signal.** The *data rate* is the number of data elements (bits) sent in 1 second; the *signal rate* is the number of signal elements sent in 1 second.

   Forouzan's data communications text separates two ideas:
   - A **data element** is the smallest piece of information – a bit. The *data rate* (bit rate) counts bits per second (bps).
   - A **signal element** is the smallest piece of the physical signal – one level or one symbol held for a short time. The *signal rate* counts signal elements per second and is measured in baud.

   They are linked by the ratio *r* = data elements per signal element:

   $S = c \times N \times \frac{1}{r}$ baud, where N = data rate and c = a case factor (often taken as 1/2 on average).

   Why the other options are wrong:
   - (b) Reverses the two terms.
   - (c) "baud; bit" also reverses them – baud is the signal rate, bit rate is the data rate.
   - (d) is wrong because (a) is correct.

   **Remember for the exam**
   - Data rate = bit rate (bps). Signal rate = baud rate = pulse rate = modulation rate.
   - Goal in line coding: high data rate with low signal rate (needs less bandwidth).
   - If r = 1, data rate = signal rate.

   </blockquote>
   </details>

8. **The signal rate is sometimes called the ________ rate** *[nipu bhai mcq 479]*  
   (a) baud  
   (b) bit  
   (c) signal  
   (d) none of the above

   answer: a — baud  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) baud.** The signal rate – the number of signal elements sent per second – is also called the *baud rate* (or pulse rate / modulation rate).

   A signal element (symbol) is one unit of the transmitted signal, such as one voltage level. Counting these per second gives the signal rate, and its unit is the *baud*, named after the telegraph inventor Émile Baudot. The *bit rate* is a different quantity: it counts data bits per second. When one signal element carries more than one bit, the bit rate is higher than the baud rate.

   Why the other options are wrong:
   - (b) Bit rate is the **data** rate, not the signal rate.
   - (c) Saying "signal rate is called signal rate" adds nothing; the alternative name is baud rate.
   - (d) is wrong because (a) is correct.

   **Remember for the exam**
   - Bit rate = baud rate × bits per symbol.
   - Other names for signal rate: pulse rate, modulation rate, symbol rate.
   - Example: 1000 baud with 4 bits/symbol → 4000 bps.

   </blockquote>
   </details>

9. **A digital communication system transmits 4 bits per signal element at a rate of 1200 baud.** *[nipu bhai mcq 757]*  
   What is the bit rate? [nipu bhai mcq 757]

   (a) 300 bps  
   (b) 1200 bps  
   (c) 2400 bps  
   (d) 4800 bps

   answer: d — 4800 bps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 4800 bps.** Bit rate = baud rate × bits per signal element = 1200 × 4 = 4800 bps.

   *Baud rate* tells how many signal elements (symbols) are sent each second. Each signal element here carries 4 bits, which means the signal uses $2^4 = 16$ different levels or states (for example 16-QAM).

   Step 1: Baud rate = 1200 symbols per second.
   Step 2: Bits per symbol = 4.
   Step 3: Bit rate = 1200 × 4 = **4800 bits per second**.

   Why the other options are wrong:
   - (a) 300 bps comes from dividing 1200 by 4, which is the reverse of the rule.
   - (b) 1200 bps would be true only if each symbol carried 1 bit.
   - (c) 2400 bps would be true for 2 bits per symbol.

   **Remember for the exam**
   - Bit rate = Baud × $\log_2 L$ (L = number of signal levels).
   - Baud = Bit rate ÷ bits per symbol.
   - 16 levels → 4 bits/symbol; 8 levels → 3 bits/symbol; 4 levels → 2 bits/symbol.

   </blockquote>
   </details>

10. **How is a single channel shared by multiple signals in a computer network?** *[nipu bhai mcq 487]*  
   (a) multiplexing  
   (b) phase modulation  
   (c) analog modulation  
   (d) digital modulation

   answer: a — multiplexing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) multiplexing.** Multiplexing combines several signals so they can share a single channel or link, and a demultiplexer separates them again at the other end.

   *Multiplexing* lets many users share one costly link instead of laying a separate cable for each. A device called a **multiplexer (MUX)** combines the inputs onto one link, and a **demultiplexer (DEMUX)** at the far end splits them back to their destinations. The main kinds are:
   - **FDM** – each signal gets its own frequency band (radio, cable TV).
   - **TDM** – each signal gets its own time slot (digital telephone trunks).
   - **WDM** – each signal gets its own wavelength of light (optical fibre).
   - **CDM** – each signal gets its own code (CDMA mobile systems).

   Why the other options are wrong:
   - (b) *Phase modulation* changes the phase of a carrier to carry data; it does not let many signals share one channel.
   - (c) *Analog modulation* (AM, FM, PM) puts one signal on a carrier.
   - (d) *Digital modulation* (ASK, FSK, PSK, QAM) puts digital data on a carrier; again one signal, not sharing.

   **Remember for the exam**
   - Multiplexing is a physical-layer technique.
   - FDM and WDM are analog techniques; TDM is a digital technique.
   - Synchronous TDM gives fixed slots; statistical TDM gives slots only to active inputs.

   </blockquote>
   </details>

11. **FDM devices can operate** *[nipu bhai mcq 455]*  
   (a) On multipoint analog data channels  
   (b) More efficiently than dumb TDMS  
   (c) More efficiently than smart TDMs  
   (d) Like modem sharing devices

   answer: a — On multipoint analog data channels  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) On multipoint analog data channels.** FDM is an analog technique, so FDM devices work on analog channels, such as telephone lines, where several stations share one line by using different frequency bands.

   *Frequency Division Multiplexing (FDM)* divides the total bandwidth of a link into smaller frequency bands. Each signal is shifted to its own band, and narrow unused strips called *guard bands* keep neighbouring bands from interfering. All signals travel at the same time. Because the combined signal is analog, FDM is used on analog channels: old telephone trunk lines, radio and TV broadcasting, and cable TV. On a multipoint line (one line shared by several stations), each station can be given its own frequency band.

   ![FDM multiplexer and demultiplexer sharing one link among channels 1 to n](images/computer-networks-fdm-mux-demux-channels.png)
   *Figure: A MUX combines n channels onto one link and a DEMUX separates them. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - (b) and (c) FDM is not generally more efficient than TDM; guard bands waste bandwidth, and *smart* (statistical) TDMs, which skip idle inputs, are usually the most efficient.
   - (d) A modem-sharing device lets several terminals share one modem; it is a different device, not how FDM works.

   **Remember for the exam**
   - FDM → analog, frequency bands, guard bands, signals sent simultaneously.
   - TDM → digital, time slots; synchronous ("dumb") TDM gives fixed slots, statistical ("smart") TDM gives slots on demand.
   - WDM is FDM for light on optical fibre.

   </blockquote>
   </details>

12. **Satellite switched Time-division multiple access (SS/TDMA) is** *[nipu bhai mcq 456]*  
   (a) The method of determining which device has access to the transmission medium at any time.  
   (b) A medium access control technique for multiple access transmission media..  
   (c) A form of TDMA in which act switching is used to dynamically change the channel assignments.  
   (d) All of these

   answer: c — A form of TDMA in which act switching is used to dynamically change the channel assignments.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) A form of TDMA in which act switching is used to dynamically change the channel assignments.** SS/TDMA is TDMA in which the satellite's on-board switch reconnects beams (a circuit-switching action) to change channel assignments from frame to frame. The word "act" in the option is a misprint of "circuit".

   *TDMA* (Time Division Multiple Access) lets several earth stations share one satellite channel by giving each station its own time slot in a repeating frame. In **Satellite-Switched TDMA (SS/TDMA)**, the satellite has several spot beams and a fast switch matrix on board. In step with the TDMA frame, the switch connects each uplink beam to a chosen downlink beam. By changing these connections, the system dynamically changes which station is connected to which, so channel assignments can follow traffic demand. Intelsat VI used this method.

   Why the other options are wrong:
   - (a) "Determining which device has access to the medium at any time" is the definition of *medium access control* in general.
   - (b) "A medium access control technique for multiple-access media" describes TDMA/FDMA/CDMA in general, not SS/TDMA specifically.
   - (d) Since (a) and (b) are general definitions, "all of these" is not correct.

   **Remember for the exam**
   - FDMA → frequency bands; TDMA → time slots; CDMA → unique codes.
   - SS/TDMA → TDMA + on-board beam switching (spot beams).
   - Satellite links have high propagation delay (about 270 ms one way for GEO).

   </blockquote>
   </details>

13. **Non-polling system is** *[nipu bhai mcq 457]*  
   (a) TDMA  
   (b) Stop and wait  
   (c) Continuous ARQ  
   (d) None of these

   answer: a — TDMA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) TDMA.** In TDMA (Time Division Multiple Access) every station already owns a fixed time slot, so no central controller has to ask ("poll") each station before it may send.

   **Why it is right:** A *polling* system has a master station (the primary) that asks each secondary station in turn, "Do you have data to send?" Only the station that is asked may transmit. In TDMA the shared channel time is cut into repeating frames, and every frame is cut into slots. Station 1 always sends in slot 1, station 2 in slot 2, and so on. The slots are pre-assigned, so stations never wait for a poll message and never collide. That is why TDMA is called a **non-polling** (fixed assignment) system.

   **Why the other options are wrong:**
   - **(b) Stop and wait** is an error/flow control method: send one frame, then wait for its ACK (acknowledgement). It says nothing about who gets the channel.
   - **(c) Continuous ARQ** (Go-Back-N, Selective Repeat) is also an error control method that sends many frames before waiting for ACKs. It is not a channel access method.
   - **(d) None of these** is wrong because TDMA fits.

   **Remember for the exam:**

   | Family | Methods | Key idea |
   |---|---|---|
   | Random access | ALOHA, CSMA, CSMA/CD, CSMA/CA | Anyone sends; collisions possible |
   | Controlled access | Reservation, **Polling**, Token passing | A station must get permission |
   | Channelization | FDMA, **TDMA**, CDMA | Channel split by frequency, time or code |

   - Polling uses *select* (primary sends to secondary) and *poll* (primary asks secondary to send) messages.
   - ARQ = Automatic Repeat reQuest: Stop-and-Wait, Go-Back-N, Selective Repeat.

   </blockquote>
   </details>

14. **How many characters per sec (7 bits + 1 parity) can be transmitted over a 2400 bps line if the transfer is synchronous (1 start and 1 stop bit)?** *[nipu bhai mcq 457]*  
   (a) 300  
   (b) 240  
   (c) 250  
   (d) 275

   answer: a — 300  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 300.** In synchronous transfer, start and stop bits are not sent, so each character is only 8 bits (7 data + 1 parity), and $2400 \div 8 = 300$ characters per second.

   **Why it is right:** In *synchronous* transmission, sender and receiver share a common clock, and data goes as a continuous block of bits. The receiver does not need a start bit to know where a character begins, so the "(1 start and 1 stop bit)" in the question is not used.

   Step 1: Bits per character = 7 data bits + 1 parity bit = 8 bits.

   Step 2: Characters per second = line rate / bits per character = $2400 / 8 = 300$.

   **Why the other options are wrong:**
   - **(b) 240** is the **asynchronous** answer: $7 + 1 + 1 + 1 = 10$ bits per character, so $2400 / 10 = 240$. The question says synchronous.
   - **(c) 250** and **(d) 275** do not come from any valid bit count.

   **Remember for the exam:**

   | Feature | Asynchronous | Synchronous |
   |---|---|---|
   | Start/stop bits | Yes, per character | No |
   | Unit of transfer | One character (byte) at a time | Block or frame of bits |
   | Clock | No shared clock | Shared clock / sync characters |
   | Efficiency | Lower (extra bits) | Higher |
   | Example | Keyboard, RS-232 serial | Ethernet frames, SONET |

   - Async efficiency with 8 data bits + 1 start + 1 stop = 8/10 = 80%.

   </blockquote>
   </details>

15. **If the data rate of ring is 20 Mbps, signal propagation speed is 200 m/us, then the number of bits that can be placed on the channel of 200 km is** *[nipu bhai mcq 457]*  
   (a) 2,000 bits  
   (b) 20,000 bits  
   (c) 1,000 bits  
   (d) None of these

   answer: b — 20,000 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 20,000 bits.** The bits "in flight" on a channel equal data rate × propagation time. Here the signal needs 1 ms to cross 200 km, and in 1 ms a 20 Mbps link puts 20,000 bits on the wire.

   **Why it is right:** *Propagation time* is the time a signal takes to travel from one end of the medium to the other. While the first bit is still travelling, the sender keeps pushing more bits. The number of bits that fit on the medium at one moment is called the **bandwidth-delay product**.

   Step 1: Speed = 200 m/µs = $200 \div 10^{-6}$ m/s = $2 \times 10^{8}$ m/s.

   Step 2: Distance = 200 km = $2 \times 10^{5}$ m.

   Step 3: Propagation time = distance / speed = $(2 \times 10^{5}) / (2 \times 10^{8}) = 10^{-3}$ s = 1 ms.

   Step 4: Bits on the channel = data rate × time = $20 \times 10^{6} \times 10^{-3} = 20{,}000$ bits.

   **Why the other options are wrong:**
   - **(a) 2,000 bits** would need a 2 Mbps rate or a 20 km ring.
   - **(c) 1,000 bits** has no match with the given numbers.
   - **(d) None of these** is wrong because (b) is exact.

   **Remember for the exam:**
   - Propagation delay $T_p$ = distance / signal speed.
   - Transmission delay $T_t$ = frame size / data rate.
   - Bandwidth-delay product = data rate × $T_p$ = bits that fill the link.
   - Signal speed in copper or fiber is about $2 \times 10^{8}$ m/s (two-thirds of light speed in vacuum).
   - Bit length on the wire = speed / data rate; here $2 \times 10^{8} / 2 \times 10^{7}$ = 10 m per bit.

   </blockquote>
   </details>

16. **The frame relay committed information rate represents** *[nipu bhai mcq 467]*  
   (a) Maximum data rate on the network  
   (b) Steady state data rate on the network  
   (c) Minimum data rate on the network  
   (d) Interface data rate

   answer: c — Minimum data rate on the network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Minimum data rate on the network.** The CIR (Committed Information Rate) is the rate the Frame Relay provider *guarantees* to carry for a virtual circuit under normal conditions, so it is the minimum rate the customer can count on.

   **Why it is right:** Frame Relay is an older packet-switched WAN service. A customer buys a virtual circuit and agrees a CIR with the provider. Traffic up to the CIR is always delivered. The customer may send bursts above the CIR when the network has spare capacity, but those extra frames are marked **DE** (Discard Eligible) and may be dropped during congestion. So CIR is the floor (guaranteed minimum), not the ceiling. CIR is measured over a time interval $T_c$:

   $$CIR = \frac{B_c}{T_c}$$

   where $B_c$ is the committed burst size (bits the network promises to carry in $T_c$).

   **Why the other options are wrong:**
   - **(a) Maximum data rate** is the access/port rate or the peak rate ($B_c + B_e$ over $T_c$), not the CIR.
   - **(b) Steady state data rate** sounds close because CIR is an average over $T_c$, but the key idea exam keys and providers stress is the *guaranteed minimum*.
   - **(d) Interface data rate** is the physical access rate (for example a full T1 port), which is usually higher than the CIR.

   **Remember for the exam:**
   - $B_c$ = committed burst size; $B_e$ = excess burst size.
   - Traffic above $B_c$ but within $B_c + B_e$ is marked DE = 1; traffic beyond $B_c + B_e$ is discarded.
   - Frame Relay works at the physical and data link layers and uses DLCI (Data Link Connection Identifier) to name virtual circuits.
   - FECN / BECN bits signal congestion forward / backward.

   </blockquote>
   </details>

17. **Choose the correct statements(s):** *[nipu bhai mcq 475]*  
   (a) Baseband network uses analog technology.  
   (b) Baseband network is Time Division Multiplexed.  
   (c) Broadband network uses digital technology.  
   (d) In broadband network, the carrier signals operate at lower frequency.

   answer: b — Baseband network is Time Division Multiplexed.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Baseband network is Time Division Multiplexed.** A baseband network sends one digital signal that uses the whole bandwidth of the cable, so stations share it by taking turns in time (TDM).

   **Why it is right:** In **baseband** transmission, digital pulses go straight onto the wire without being placed on a carrier wave. The signal takes the full bandwidth, so only one channel exists. Several users can still share it by sending at different times, which is time division multiplexing (TDM). Classic Ethernet is baseband (the "Base" in 10BASE-T). In **broadband** transmission, the data is modulated onto analog carrier waves of different frequencies, so the cable carries many channels at once using frequency division multiplexing (FDM). Cable TV is broadband.

   **Why the other options are wrong:**
   - **(a)** Baseband uses **digital**, not analog, signaling.
   - **(c)** Broadband uses **analog** carrier signals, not digital ones.
   - **(d)** In broadband, the carriers sit at **higher** (radio) frequencies, not lower ones.

   **Remember for the exam:**

   | Point | Baseband | Broadband |
   |---|---|---|
   | Signal | Digital | Analog (modulated carrier) |
   | Channels | One | Many |
   | Multiplexing | TDM | FDM |
   | Direction | Bidirectional | Usually unidirectional |
   | Coax impedance | 50 ohm | 75 ohm |
   | Example | Ethernet 10BASE-T | Cable TV, DSL |

   </blockquote>
   </details>

18. **The amount of uncertainty in a system of symbol is called** *[nipu bhai mcq 476]*  
   (a) Bandwidth  
   (b) Entropy  
   (c) Loss  
   (d) Quantum

   answer: b — Entropy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Entropy.** In information theory, entropy is the average uncertainty (or average information) of the symbols a source produces.

   **Why it is right:** Claude Shannon defined entropy in 1948. If a source emits symbols with probabilities $p_i$, its entropy is

   $$H = -\sum_i p_i \log_2 p_i \quad \text{bits per symbol}$$

   The more unpredictable the next symbol, the higher the entropy. A fair coin has 1 bit of entropy. A source that always sends the same symbol has 0 entropy, because there is no surprise at all.

   **Why the other options are wrong:**
   - **(a) Bandwidth** is the range of frequencies (Hz) or the data capacity of a channel, not uncertainty.
   - **(c) Loss** is the drop in signal strength (attenuation) along a medium.
   - **(d) Quantum** is a smallest fixed unit (for example a time quantum in scheduling); it is not a measure of uncertainty.

   **Remember for the exam:**
   - Self-information of one symbol: $I = \log_2 (1/p)$ bits.
   - Entropy is maximum when all symbols are equally likely: $H_{max} = \log_2 N$.
   - Entropy = minimum average bits per symbol for lossless coding (Shannon's source coding theorem); Huffman coding gets close to it.
   - Unit: bits (log base 2), nats (natural log), decits/Hartleys (log base 10).

   </blockquote>
   </details>

19. **If a link transmits 4000 frames per second, and each slot has 8 bits, what is the transmission rate of the circuit using Time Division Multiplexing (TDM)?** *[nipu bhai mcq 491]*  
   (a) 500kbps  
   (b) 32kbps  
   (c) 32bps  
   (d) 500bps

   answer: b — 32kbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 32 kbps.** Transmission rate = frames per second × bits per slot = $4000 \times 8 = 32{,}000$ bps = 32 kbps.

   **Why it is right:** In **synchronous TDM** (Time Division Multiplexing), the link time is divided into repeating *frames*. Each frame is divided into *slots*, and each input source owns one slot in every frame, even if it has nothing to send. If 4000 frames pass every second and the slot carries 8 bits, then the slot alone carries:

   Step 1: Frame rate = 4000 frames/s.

   Step 2: Bits per slot = 8.

   Step 3: Rate = $4000 \times 8 = 32{,}000$ bps = 32 kbps.

   (The question gives the size of one slot only, so the expected answer is the rate carried by that slot per frame.)

   ![Synchronous TDM: four computers feed a multiplexer, and each frame on the output link has one fixed slot for each computer, some slots left empty](images/computer-networks-synchronous-tdm-slots.png)
   *Figure: Synchronous TDM with fixed slots per frame. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 500 kbps** and **(d) 500 bps** come from dividing (4000 / 8), which is the wrong operation.
   - **(c) 32 bps** forgets the factor of 1000 (kilo).

   **Remember for the exam:**
   - Frame rate = input unit rate; frame duration = 1 / frame rate (here 0.25 ms).
   - Link rate with n sources = n × (bits per slot) × frame rate (+ framing bits).
   - T1 line: 24 channels × 8 bits + 1 framing bit = 193 bits × 8000 frames/s = 1.544 Mbps.
   - E1 line: 32 slots × 8 bits × 8000 = 2.048 Mbps.
   - Synchronous TDM wastes empty slots; **statistical TDM** gives slots only to sources that have data.

   </blockquote>
   </details>

## Physical Layer & Transmission Media (13)

1. **Maximum data transfer rate of optical fiber wire (given options)** *[nipu bhai mcq clouditorg exam]*  
   (a) 50 kbps  
   (b) 1000 kbps  
   (c) 1000 Mbps  
   (d) None of these

   answer: c — 1000 Mbps  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 1000 Mbps.** Among the given choices, only 1000 Mbps (1 Gbps) is in the range of optical fiber; real fiber links go much higher (10 Gbps, 100 Gbps and beyond).

   **Why it is right:** Optical fiber carries data as pulses of light through a thin glass core. Light has a very high frequency (about $10^{14}$ Hz), so fiber has a huge bandwidth, very low loss and no electromagnetic interference. Gigabit Ethernet over fiber (1000BASE-SX/LX) runs at 1000 Mbps, and modern links run at 10–400 Gbps. The question says "given options", so we pick the highest realistic value offered.

   **Why the other options are wrong:**
   - **(a) 50 kbps** is dial-up modem speed.
   - **(b) 1000 kbps** (1 Mbps) is far too slow, even for old copper Ethernet (10 Mbps).
   - **(d) None of these** could be argued because fiber can exceed 1 Gbps, but the question asks us to choose among the options, and 1000 Mbps is the one that fits.

   **Remember for the exam:**

   | Medium | Typical max speed | Max length (typical) |
   |---|---|---|
   | UTP Cat 5e / Cat 6 | 1 Gbps / 10 Gbps (short) | 100 m |
   | Coaxial (thin / thick) | 10 Mbps | 185 m / 500 m |
   | Multimode fiber | 10 Gbps+ | ~550 m – 2 km |
   | Single-mode fiber | 100 Gbps+ | tens of km |

   - Fiber works on **total internal reflection**; core refractive index > cladding.

   </blockquote>
   </details>

2. **SONET stands for** *[nipu bhai mcq clouditorg exam]*  
   (a) Signal Operation Network  
   (b) Synchronous Optical Network  
   (c) System Optical Network  
   (d) Signal Optical Network

   answer: b — Synchronous Optical Network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Synchronous Optical Network.** SONET is the North American standard for sending many digital streams over optical fiber using one shared master clock.

   **Why it is right:** SONET was defined by ANSI (based on a Bellcore proposal). "Synchronous" means every device in the network is timed from a common clock, so streams can be added or dropped easily. "Optical" means it runs on fiber. Its basic signal is **STS-1** (Synchronous Transport Signal level 1) at 51.84 Mbps; the optical form is called **OC-1** (Optical Carrier 1). The international version by ITU-T is **SDH** (Synchronous Digital Hierarchy).

   **Why the other options are wrong:**
   - **(a) Signal Operation Network**, **(c) System Optical Network** and **(d) Signal Optical Network** are made-up expansions.

   **Remember for the exam:**

   | SONET | SDH | Rate |
   |---|---|---|
   | STS-1 / OC-1 | (STM-0) | 51.84 Mbps |
   | STS-3 / OC-3 | STM-1 | 155.52 Mbps |
   | STS-12 / OC-12 | STM-4 | 622.08 Mbps |
   | STS-48 / OC-48 | STM-16 | 2488.32 Mbps |

   - A SONET frame is 9 rows × 90 columns = 810 bytes, sent 8000 times per second.
   - SONET devices: STS multiplexer, regenerator, add/drop multiplexer.

   </blockquote>
   </details>

3. **Maximum length of STP wire is** *[nipu bhai mcq clouditorg exam]*  
   (a) 20 ft  
   (b) 50 ft  
   (c) 50 meters  
   (d) 100 meters

   answer: d — 100 meters  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 100 meters.** For Ethernet over twisted-pair cable (shielded STP or unshielded UTP), one cable run from the switch to the device can be at most 100 meters.

   **Why it is right:** *Twisted pair* cable has pairs of copper wires twisted around each other to cancel noise. **STP** (Shielded Twisted Pair) adds a metal foil or braided shield around the pairs to block outside electromagnetic interference (EMI). Even with the shield, the signal gets weaker (attenuation) and more distorted as the cable gets longer. The Ethernet cabling standards (10BASE-T, 100BASE-TX, 1000BASE-T) therefore fix the maximum segment length at **100 m** (90 m of fixed cable + 10 m of patch cords). Beyond that, you need a switch, repeater or fiber.

   ![Shielded twisted pair: two twisted copper wires surrounded by a protective metal shield and an outer jacket](images/computer-networks-shielded-twisted-pair.png)
   *Figure: Shielded twisted pair (STP) cable. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) 20 ft** and **(b) 50 ft** (about 6 m and 15 m) are far too short.
   - **(c) 50 meters** is only half the allowed length.

   **Remember for the exam:**
   - 10BASE-T / 100BASE-TX / 1000BASE-T: **100 m** over twisted pair.
   - 10BASE2 (thin coax): 185 m; 10BASE5 (thick coax): 500 m.
   - The "5-4-3 rule" (old Ethernet): 5 segments, 4 repeaters, 3 populated segments.
   - STP costs more than UTP and is harder to install, but resists EMI better.

   </blockquote>
   </details>

4. **Which of the following frequency ranges is used for AM radio transmission?** *[nipu bhai mcq 476]*  
   (a) Very Low Frequency: 3 kHz to 30 kHz  
   (b) Medium Frequency: 300 kHz to 3 MHz  
   (c) High Frequency: 3 MHz to 30 MHz  
   (d) Very High Frequency: 30 MHz to 300 MHz

   answer: b — Medium Frequency: 300 kHz to 3 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Medium Frequency: 300 kHz to 3 MHz.** AM (medium-wave) radio broadcasts between about 535 kHz and 1605 kHz, which lies inside the MF band.

   **Why it is right:** The ITU (International Telecommunication Union) splits the radio spectrum into bands that grow ten times at each step. AM stands for *Amplitude Modulation*: the strength (amplitude) of the carrier wave is changed to carry the sound. MF waves travel along the ground (ground waves) and, at night, bounce off the ionosphere, so AM stations can be heard over long distances.

   **Why the other options are wrong:**
   - **(a) VLF (3–30 kHz)** is used for submarine communication and navigation.
   - **(c) HF (3–30 MHz)** is used for shortwave broadcasting and amateur radio.
   - **(d) VHF (30–300 MHz)** is used for FM radio and TV.

   **Remember for the exam:**

   | Band | Range | Typical use |
   |---|---|---|
   | VLF | 3–30 kHz | Submarine, navigation |
   | LF | 30–300 kHz | Marine, long-wave radio |
   | MF | 300 kHz–3 MHz | **AM radio** (535–1605 kHz) |
   | HF | 3–30 MHz | Shortwave, amateur radio |
   | VHF | 30–300 MHz | **FM radio** (88–108 MHz), TV |
   | UHF | 300 MHz–3 GHz | TV, mobile phones, Wi-Fi, Bluetooth |
   | SHF | 3–30 GHz | Microwave links, satellite, radar |
   | EHF | 30–300 GHz | Radar, mm-wave, 5G |

   </blockquote>
   </details>

5. **What frequency range is used for FM radio transmission?** *[nipu bhai mcq 476]*  
   (a) Very Low Frequency: 3 kHz to 30 kHz  
   (b) Low Frequency: 30 kHz to 300 kHz  
   (c) High Frequency: 3 MHz to 30 MHz  
   (d) Very High Frequency: 30 MHz to 300 MHz

   answer: d — Very High Frequency: 30 MHz to 300 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Very High Frequency: 30 MHz to 300 MHz.** FM radio broadcasts between 88 and 108 MHz, which sits inside the VHF band.

   **Why it is right:** FM stands for *Frequency Modulation*: the frequency of the carrier wave is changed to carry the sound, while its amplitude stays fixed. Because noise mostly changes amplitude, FM sounds cleaner than AM. VHF waves travel mostly in straight lines (line-of-sight), so an FM station covers a city-sized area, and the antenna height matters. The same VHF band is also used for some TV channels and aircraft radio.

   **Why the other options are wrong:**
   - **(a) VLF (3–30 kHz)** is for submarine communication and navigation.
   - **(b) LF (30–300 kHz)** is for marine and long-wave radio.
   - **(c) HF (3–30 MHz)** is for shortwave and amateur radio.

   **Remember for the exam:**
   - AM radio → **MF** (535–1605 kHz).
   - FM radio → **VHF** (88–108 MHz).
   - TV → VHF and **UHF** (300 MHz–3 GHz).
   - Mobile phones, Wi-Fi 2.4 GHz, Bluetooth, GPS → **UHF**.
   - Satellite, microwave links, radar → **SHF** (3–30 GHz).
   - Each band is 10 times wider than the previous one (3, 30, 300 ...).

   </blockquote>
   </details>

6. **What frequency range is used for TV transmission and low power microwave applications?** *[nipu bhai mcq 476]*  
   (a) Very Low Frequency: 3 kHz to 30 kHz  
   (b) Medium Frequency: 300 kHz to 3 MHz  
   (c) Ultra High Frequency: 300 MHz to 3000 MHz  
   (d) Super High Frequency: 3000 MHz to 30000 MHz

   answer: c — Ultra High Frequency: 300 MHz to 3000 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Ultra High Frequency: 300 MHz to 3000 MHz.** UHF carries TV broadcasting and low-power microwave uses such as mobile phones, Wi-Fi at 2.4 GHz, Bluetooth and microwave ovens.

   **Why it is right:** UHF waves have wavelengths between 10 cm and 1 m. They travel by line-of-sight and pass through walls reasonably well, and the antennas are small. This makes UHF ideal for TV channels (UHF TV), cellular phones, GPS and short-range, low-power microwave devices. The lower edge of the microwave region is usually taken as 300 MHz, so UHF is the "low-power microwave" band.

   **Why the other options are wrong:**
   - **(a) VLF (3–30 kHz)** is used for submarines and navigation, not TV.
   - **(b) MF (300 kHz–3 MHz)** is used for AM radio.
   - **(d) SHF (3–30 GHz)** is used for high-power microwave links, satellite and radar.

   **Remember for the exam:**

   | Band | Use asked in exams |
   |---|---|
   | MF | AM radio |
   | VHF | FM radio, TV |
   | **UHF** | **TV, low-power microwave, mobile phones** |
   | SHF | Microwave communication, satellite, radar |
   | EHF | Radar, millimeter-wave, satellite |

   - Microwaves: roughly 300 MHz – 300 GHz; they need line-of-sight and are **unidirectional**.
   - Radio waves (3 kHz – 1 GHz) are **omnidirectional**.

   </blockquote>
   </details>

7. **Manchester code is a** *[nipu bhai mcq 456]*  
   (a) Non-return to zero code  
   (b) Polar code  
   (c) Both (a) and (b)  
   (d) None of these

   answer: c — Both (a) and (b)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both (a) and (b).** Manchester code uses only two voltage levels, +V and −V, so it is a **polar** code, and it never rests at a zero level during a bit, so communication textbooks also list it as a **non-return-to-zero** (split-phase, "Manchester NRZ") format.

   **Why it is right:** In Manchester encoding each bit is split into two halves. The signal is high for one half and low for the other, and there is always a transition in the middle of the bit. The direction of that mid-bit transition gives the bit value (in IEEE 802.3 Ethernet: low-to-high = 1, high-to-low = 0). Because both levels are on opposite sides of zero, it is polar. Because the signal moves directly between +V and −V and never sits at 0 V, it does not "return to zero" like RZ codes do. Networking books such as Forouzan place it in the **polar → biphase** family and describe it as a mix of the RZ idea (mid-bit transition) and NRZ-L.

   **Why the other options are wrong:**
   - **(a)** alone and **(b)** alone each give only half of the description.
   - **(d) None of these** is wrong because Manchester is clearly polar.

   **Remember for the exam:**
   - Manchester is **self-clocking** (the mid-bit transition gives the clock) and has **no DC component**.
   - It needs **twice the bandwidth** of NRZ; baud rate = 2 × bit rate.
   - Manchester → Ethernet (IEEE 802.3); Differential Manchester → Token Ring (IEEE 802.5).
   - Line code families: unipolar (NRZ), polar (NRZ-L, NRZ-I, RZ, Manchester, Differential Manchester), bipolar (AMI, pseudoternary).

   </blockquote>
   </details>

8. **Which one is the least expensive that can support 100 Mbps?** *[nipu bhai mcq 458]*  
   (a) Coaxial  
   (b) UTP  
   (c) Fiber-optic  
   (d) STP

   answer: b — UTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) UTP.** Unshielded Twisted Pair (Cat 5 and above) supports 100 Mbps (Fast Ethernet, 100BASE-TX) and is the cheapest of the four media.

   **Why it is right:** UTP is just copper pairs twisted together inside a plastic jacket, with no metal shield. The twisting cancels much of the noise, it is light, flexible and easy to install, and it costs the least per meter. Category 5 UTP was designed for 100 Mbps, and Cat 5e/Cat 6 carry 1 Gbps. So when the goal is "100 Mbps at the lowest cost", UTP is the standard choice in every office LAN.

   **Why the other options are wrong:**
   - **(a) Coaxial** cable in LANs (10BASE2, 10BASE5) was limited to 10 Mbps and is bulkier and costlier to install.
   - **(c) Fiber-optic** supports 100 Mbps easily, but the cable, connectors and optics are the most expensive.
   - **(d) STP** adds a metal shield, so it costs more than UTP for the same speed.

   **Remember for the exam:**

   | Medium | Cost | Noise immunity | Typical LAN speed |
   |---|---|---|---|
   | UTP | Lowest | Low | 10 Mbps – 10 Gbps (by category) |
   | STP | Higher | Better | 10 Mbps – 10 Gbps |
   | Coaxial | Medium | Good | 10 Mbps (old Ethernet) |
   | Fiber | Highest | Best (no EMI) | 1 Gbps – 100+ Gbps |

   - Cat 3 → 10 Mbps; Cat 5 → 100 Mbps; Cat 5e → 1 Gbps; Cat 6 → 1 Gbps (10 Gbps up to 55 m); Cat 6a → 10 Gbps.

   </blockquote>
   </details>

9. **The frequency range at which the LAN coaxial cables will be used is** *[nipu bhai mcq 465]*  
   (a) 10^6 to 10^8 Hz  
   (b) 10^0 to 10^11 Hz  
   (c) 10^3 to 10^4 Hz  
   (d) 10^14 to 10^15 Hz

   answer: a — 10^6 to 10^8 Hz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) $10^6$ to $10^8$ Hz.** In the standard picture of the electromagnetic spectrum used for communication (Tanenbaum's figure), coaxial cable covers roughly the MHz range, about $10^6$ to $10^8$ Hz.

   **Why it is right:** Coaxial cable has a central copper conductor, an insulating layer, a braided metal shield and an outer jacket. The shield keeps the signal inside and noise outside, so coax can carry much higher frequencies than twisted pair. That is why it is used for cable TV and old Ethernet LANs (10BASE2, 10BASE5). Each medium has its own "window" on the spectrum, as the table at the end shows.

   **Why the other options are wrong:**
   - **(b) $10^0$ to $10^{11}$ Hz** is far too wide; no single cable covers DC to 100 GHz.
   - **(c) $10^3$ to $10^4$ Hz** is the voice band carried by telephone twisted pair.
   - **(d) $10^{14}$ to $10^{15}$ Hz** is the infrared/visible light region used by **optical fiber**.

   **Remember for the exam:**

   | Medium | Approximate frequency range |
   |---|---|
   | Twisted pair | up to about $10^6$ Hz (kHz – low MHz) |
   | Coaxial cable | about $10^6$ – $10^8$ Hz (MHz) |
   | Radio / microwave | about $10^4$ – $10^{11}$ Hz |
   | Optical fiber | about $10^{14}$ – $10^{15}$ Hz |

   - Coax connectors: BNC (thin Ethernet, CCTV), F-type (cable TV).
   - Coax grades by RG number: RG-58 (thin Ethernet, 50 ohm), RG-8/RG-11 (thick Ethernet), RG-59 (cable TV, 75 ohm).

   </blockquote>
   </details>

10. **A company wants to connect desktop computers to an Ethernet switch using inexpensive twisted-pair cables without shielding. Which cable is most appropriate?** *[nipu bhai mcq 757]*  
   (a) STP  
   (b) UTP  
   (c) Coaxial cable only  
   (d) Fiber only

   answer: b — UTP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) UTP.** Unshielded Twisted Pair is the low-cost, unshielded twisted-pair cable used to connect desktop computers to an Ethernet switch.

   **Why it is right:** The question gives two clues: *twisted pair* and *without shielding*. UTP is exactly that: pairs of insulated copper wires twisted together inside a plastic jacket, with no metal foil or braid. The twisting makes noise affect both wires of a pair equally, so it cancels out at the receiver and also reduces crosstalk (signal leaking from one pair into another). UTP with RJ-45 connectors is the normal cable for office and home Ethernet.

   ![Unshielded twisted pair: two copper wires twisted around each other with no shield, only an outer jacket](images/computer-networks-unshielded-twisted-pair.jpg)
   *Figure: Unshielded twisted pair (UTP). Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) STP** is twisted pair, but it is *shielded*, which the question rules out, and it costs more.
   - **(c) Coaxial cable** is not twisted pair; it has one central conductor and a shield.
   - **(d) Fiber** carries light, not electricity, and is the most expensive option.

   **Remember for the exam:**
   - UTP connector: **RJ-45** (8 pins); telephone uses RJ-11.
   - Straight-through cable: PC ↔ switch; crossover cable: PC ↔ PC or switch ↔ switch (older devices).
   - Wiring standards: **T568A** and **T568B**.
   - Max Ethernet run on UTP: **100 m**.
   - More twists per unit length → less crosstalk → higher category.

   </blockquote>
   </details>

11. **In ________, the level of the voltage determines the value of the bit.** *[nipu bhai mcq 479]*  
   (a) NRZ-I  
   (b) NRZ-L  
   (c) both (a) and (b)  
   (d) neither (a) nor (b)

   answer: b — NRZ-L  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) NRZ-L.** In NRZ-L (Non-Return-to-Zero Level), the voltage *level* itself tells the bit value: one level means 0 and the other means 1.

   **Why it is right:** NRZ-L and NRZ-I are both **polar** line codes, which means they use a positive and a negative voltage. They differ in what carries the data:
   - **NRZ-L** (Level): the receiver looks at the level during the bit. In Forouzan's convention, positive = 0 and negative = 1 (some books swap it).
   - **NRZ-I** (Invert): the receiver looks for a *change*. If the signal flips at the start of the bit, the bit is 1; if it does not flip, the bit is 0. So the level alone does not decide the bit.

   ![Two waveforms for the bits 01001110: the top NRZ-L signal changes level only when the bit value changes, the bottom NRZ-I signal inverts at every 1 bit](images/computer-networks-nrz-l-vs-nrz-i.jpg)
   *Figure: NRZ-L (top) and NRZ-I (bottom) for the same bit stream. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) NRZ-I** uses the presence or absence of a transition, not the level.
   - **(c) Both** is wrong because only NRZ-L is level-based.
   - **(d) Neither** is wrong because NRZ-L fits exactly.

   **Remember for the exam:**

   | Scheme | Bit decided by | Self-clocking? | Notes |
   |---|---|---|---|
   | NRZ-L | Voltage level | No | Long runs of 0s or 1s lose sync |
   | NRZ-I | Transition for 1 | No | Long runs of 0s lose sync; used in USB (with bit stuffing) |
   | RZ | Level + return to 0 mid-bit | Yes | Needs 3 levels, more bandwidth |
   | Manchester | Direction of mid-bit transition | Yes | Ethernet |
   | Diff. Manchester | Transition at bit start | Yes | Token Ring |

   - Baseline wandering and DC problems are worse in NRZ-L than in NRZ-I.

   </blockquote>
   </details>

12. **In ________ encoding, the duration of the bit is divided into two halves. The voltage remains at one level during the first half and moves to the other level in the second half. The transition at the middle of the bit provides synchronization.** *[nipu bhai mcq 479]*  
   (a) Manchester  
   (b) differential Manchester  
   (c) both (a) and (b)  
   (d) neither (a) nor (b)

   answer: a — Manchester  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Manchester.** The sentence is the textbook (Forouzan) definition of Manchester encoding: each bit is split into two halves, the level flips in the middle, and that mid-bit flip gives both the bit value and the clock.

   **Why it is right:** In Manchester encoding, the signal sits at one level for the first half of the bit and at the other level for the second half. The *direction* of the middle transition is the data: in IEEE 802.3 Ethernet, low-to-high = 1 and high-to-low = 0. Because a transition happens in every bit, the receiver can keep its clock in step with the sender, so the code is *self-synchronizing*. Manchester combines the RZ idea (transition in the middle of the bit) with NRZ-L (level-based bits).

   ![Bit stream 010011 drawn twice: Manchester flips in the middle of every bit with the direction giving the value; Differential Manchester also flips mid-bit but shows the bit by an inversion or no inversion at the start of each bit](images/computer-networks-manchester-and-differential-manchester.jpg)
   *Figure: Manchester and Differential Manchester encoding. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(b) Differential Manchester** also has a mid-bit transition, but its bit value is decided by whether there is a transition at the *start* of the bit, not by which level comes first. The question's wording describes Manchester.
   - **(c) Both** is the trap: the mid-bit synchronization is shared, but the "first half one level, second half the other level" description that carries the bit is Forouzan's Manchester definition; the next question in the same set describes Differential Manchester separately.
   - **(d) Neither** is wrong because Manchester fits.

   **Remember for the exam:**
   - Manchester → IEEE 802.3 (10 Mbps Ethernet); Differential Manchester → IEEE 802.5 (Token Ring).
   - Both are **biphase** (polar) codes, self-clocking, no DC component.
   - Both need **twice the bandwidth** of NRZ (minimum bandwidth = bit rate N, versus N/2 for NRZ).
   - Differential Manchester = idea of RZ + NRZ-I; Manchester = idea of RZ + NRZ-L.

   </blockquote>
   </details>

13. **In ________ there is always a transition at the middle of the bit, but the bit values are determined at the beginning of the bit. If the next bit is 0, there is a transition; if the next bit is 1, there is none.** *[nipu bhai mcq 479]*  
   (a) Manchester  
   (b) differential Manchester  
   (c) both (a) and (b)  
   (d) neither (a) nor (b)

   answer: b — differential Manchester  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) differential Manchester.** In differential Manchester there is always a mid-bit transition for the clock, and the bit value is shown by whether the signal also changes at the *start* of the bit: change = 0, no change = 1.

   **Why it is right:** Differential Manchester mixes two ideas. From RZ it takes the transition in the middle of every bit, which keeps sender and receiver in sync. From NRZ-I it takes "data is a change, not a level". So the receiver checks only the bit boundary: if the level flips there, the bit is 0; if it stays, the bit is 1. Because only the presence of a transition matters, not its direction, the code still works even if the two wires are swapped (polarity reversed).

   **Why the other options are wrong:**
   - **(a) Manchester** has a mid-bit transition too, but its bit value comes from the *direction* of that mid-bit transition, not from a transition at the start of the bit.
   - **(c) Both** is wrong because the rule "decide the bit at the beginning" belongs only to differential Manchester.
   - **(d) Neither** is wrong because differential Manchester matches exactly.

   **Remember for the exam:**

   | Point | Manchester | Differential Manchester |
   |---|---|---|
   | Mid-bit transition | Always; carries data + clock | Always; clock only |
   | Bit decided by | Direction of mid-bit change | Change or no change at bit start |
   | Built from | RZ + NRZ-L | RZ + NRZ-I |
   | Polarity swap safe? | No | Yes |
   | Used in | Ethernet (802.3) | Token Ring (802.5) |

   </blockquote>
   </details>

## Wireless & Mobile Communication (12)

1. **Which of the following is a type of wireless communication?** *[nipu bhai mcq clouditorg exam]*  
   (a) LAN  
   (b) WAN  
   (c) PAN  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** LAN, WAN and PAN can all be built without wires, as WLAN, WWAN and WPAN.

   **Why it is right:** The names LAN, WAN and PAN describe the *size* of the area a network covers, not the medium. Any of them can use radio waves instead of cables:
   - **Wireless PAN (WPAN):** a few meters around one person, e.g. Bluetooth earbuds, Zigbee.
   - **Wireless LAN (WLAN):** a home, office or campus, e.g. Wi-Fi (IEEE 802.11).
   - **Wireless WAN (WWAN):** a country or the globe, e.g. cellular 4G/5G and satellite links.

   **Why the other options are wrong:**
   - **(a) LAN**, **(b) WAN** and **(c) PAN** are each correct on their own, so picking just one is incomplete.

   **Remember for the exam:**

   | Wireless network | IEEE standard | Example |
   |---|---|---|
   | WPAN | 802.15 | Bluetooth (802.15.1), Zigbee (802.15.4) |
   | WLAN | 802.11 | Wi-Fi |
   | WMAN | 802.16 | WiMAX |
   | WWAN | 3GPP (not IEEE) | GSM, LTE, 5G |

   </blockquote>
   </details>

2. **Which modulation scheme is used by Bluetooth?** *[nipu bhai mcq clouditorg exam]*  
   (a) GFSK  
   (b) DQPSK  
   (c) BPSK  
   (d) MSK

   answer: a — GFSK  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) GFSK.** Classic Bluetooth (Basic Rate, 1 Mbps) and Bluetooth Low Energy both use GFSK, Gaussian Frequency Shift Keying.

   **Why it is right:** In *Frequency Shift Keying* (FSK), a 1 and a 0 are sent as two slightly different carrier frequencies. In **GFSK**, the data pulses are first smoothed by a Gaussian filter, so the frequency changes gently instead of jumping. This keeps the signal inside a narrow channel and reduces interference with neighbouring channels, which suits cheap, low-power radios. Bluetooth sends this signal in the 2.4 GHz ISM band and hops among channels 1600 times per second (FHSS, Frequency Hopping Spread Spectrum).

   **Why the other options are wrong:**
   - **(b) DQPSK** (π/4-DQPSK) is used only by the faster **Enhanced Data Rate** mode (2 Mbps), not as the basic Bluetooth scheme.
   - **(c) BPSK** is used in Wi-Fi 802.11b at 1 Mbps (with DSSS) and in satellites, not in basic Bluetooth.
   - **(d) MSK** is the base for GMSK, which **GSM** uses, not Bluetooth.

   **Remember for the exam:**
   - Bluetooth: IEEE **802.15.1**, 2.4 GHz ISM band, **79 channels × 1 MHz** (BLE: 40 channels × 2 MHz).
   - Basic Rate: GFSK, 1 Mbps; EDR: π/4-DQPSK (2 Mbps) and 8DPSK (3 Mbps).
   - A **piconet** = 1 master + up to 7 active slaves; linked piconets form a **scatternet**.
   - Range: about 10 m (Class 2).

   </blockquote>
   </details>

3. **In AMPS, the communication between mobile and base station is:** *[nipu bhai mcq 492]*  
   (a) Digital  
   (b) Analog  
   (c) Encrypted digital  
   (d) Packet-switched

   answer: b — Analog  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Analog.** AMPS (Advanced Mobile Phone System) is a first-generation (1G) cellular system that carries voice between the phone and the base station as an analog FM (frequency modulation) signal.

   **Why it is right:** AMPS was developed by Bell Labs and launched in the USA in 1983. The voice was not turned into bits; the sound wave directly changed the frequency of the radio carrier (analog FM). Each call got its own pair of 30 kHz channels (one up, one down), which is FDMA. Because the signal was analog, anyone with a scanner could listen to calls, and capacity was low.

   **Why the other options are wrong:**
   - **(a) Digital** describes 2G and later (GSM, IS-95).
   - **(c) Encrypted digital** is a 2G feature; AMPS had no encryption.
   - **(d) Packet-switched** data came with 2.5G (GPRS) and later; AMPS voice was circuit-switched.

   **Remember for the exam:**

   | Generation | Example | Signal | Access |
   |---|---|---|---|
   | 1G | AMPS, NMT, TACS | Analog FM voice | FDMA |
   | 2G | GSM, IS-95 (cdmaOne) | Digital voice + SMS | TDMA / CDMA |
   | 2.5G | GPRS, EDGE | Packet data added | TDMA |
   | 3G | UMTS (WCDMA), CDMA2000 | Digital, mobile data | CDMA |
   | 4G | LTE | All-IP | OFDMA |

   - AMPS band: 800 MHz, channel spacing 30 kHz.

   </blockquote>
   </details>

4. **Compared to analog systems, digital cellular systems have:** *[nipu bhai mcq 492]*  
   (a) Higher call drop rates  
   (b) Higher security and capacity  
   (c) Less voice clarity  
   (d) More interference

   answer: b — Higher security and capacity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Higher security and capacity.** Digital cellular systems turn voice into bits, so they can encrypt it (security) and compress and multiplex it so that more users share the same spectrum (capacity).

   **Why it is right:** In an analog system (1G, like AMPS), each call needs a whole radio channel and the voice travels as a plain FM wave that anyone can listen to. In a digital system (2G onward), the voice is sampled, coded and compressed into a small bit stream. Bits can be scrambled with a secret key, so eavesdropping becomes hard. Many compressed calls can share one channel using TDMA or CDMA, so one cell serves many more users. Digital also allows error correction, SMS and data.

   **Why the other options are wrong:**
   - **(a) Higher call drop rates** – digital systems generally drop fewer calls thanks to better handoff and error control.
   - **(c) Less voice clarity** – error correction usually gives clearer voice until the signal is very weak.
   - **(d) More interference** – digital coding and power control reduce the effect of interference.

   **Remember for the exam:**
   - Benefits of digital (2G+): encryption, higher capacity, error correction, SMS/data, longer battery life, smaller phones.
   - GSM uses the **SIM** card for authentication and A5 ciphers for encryption.
   - GSM: TDMA with 8 time slots per 200 kHz carrier.
   - Analog 1G weak points: no security, low capacity, no data service.

   </blockquote>
   </details>

5. **What frequency range is used for microwave communications, satellite and radar?** *[nipu bhai mcq 476]*  
   (a) Low Frequency: 30 kHz to 300 kHz  
   (b) Medium Frequency: 300 kHz to 3 MHz  
   (c) Super High Frequency: 3000 MHz to 30000 MHz  
   (d) Extremely High Frequency: 30,000 MHz

   answer: c — Super High Frequency: 3000 MHz to 30000 MHz  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Super High Frequency: 3000 MHz to 30000 MHz.** The SHF band (3–30 GHz) is the main band for microwave relay links, satellite communication and most radar.

   **Why it is right:** SHF waves have wavelengths of 1–10 cm. Small dish antennas can focus them into narrow beams, and the atmosphere absorbs them only a little. That is exactly what point-to-point microwave links, satellite up/down links (C band 4–8 GHz, Ku band 12–18 GHz) and radar need. Wikipedia's ITU band table lists satellite communications, most modern radar and microwave relay under SHF.

   **Why the other options are wrong:**
   - **(a) LF (30–300 kHz)** is for long-wave radio and marine navigation.
   - **(b) MF (300 kHz–3 MHz)** is for AM radio.
   - **(d) EHF (30–300 GHz)** is also used for some radar and satellite links (millimeter waves), but it suffers heavy rain loss and is not the main band for these services. The option is also printed as just "30,000 MHz", not as a range.

   **Remember for the exam:**

   | Band | Range | Main use |
   |---|---|---|
   | MF | 300 kHz–3 MHz | AM radio |
   | VHF | 30–300 MHz | FM radio, TV |
   | UHF | 300 MHz–3 GHz | TV, mobile phones, low-power microwave |
   | **SHF** | **3–30 GHz** | **Microwave, satellite, radar** |
   | EHF | 30–300 GHz | mm-wave radar, 5G mmWave, radio astronomy |

   - Satellite bands: L (1–2 GHz), C (4–8 GHz), X (8–12 GHz), Ku (12–18 GHz), Ka (26–40 GHz).

   </blockquote>
   </details>

6. **Which of the following is an example of an analog cellular system?** *[nipu bhai mcq 492]*  
   (a) GSM  
   (b) CDMA  
   (c) AMPS  
   (d) LTE

   answer: c — AMPS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) AMPS.** AMPS (Advanced Mobile Phone System) is the classic first-generation (1G) analog cellular system; GSM, CDMA and LTE are all digital.

   **Why it is right:** AMPS was built by Bell Labs and started commercial service in the USA in 1983. It sent voice as an analog FM signal and gave each call its own frequency channel (FDMA, Frequency Division Multiple Access). It introduced the cellular idea itself: dividing an area into small *cells*, reusing frequencies in distant cells, and *handoff* (passing a call from one cell to the next).

   **Why the other options are wrong:**
   - **(a) GSM** (Global System for Mobile communication) is a 2G **digital** system using TDMA.
   - **(b) CDMA** (IS-95, cdmaOne) is a 2G **digital** system using spread-spectrum codes.
   - **(d) LTE** (Long Term Evolution) is a 4G **digital**, all-IP system using OFDMA.

   **Remember for the exam:**
   - 1G analog systems: **AMPS** (USA), **NMT** (Nordic), **TACS** (UK).
   - 2G digital: GSM (Europe/Asia, incl. Bangladesh), IS-95/cdmaOne (USA, Korea), D-AMPS (IS-136).
   - 3G: UMTS/WCDMA, CDMA2000, TD-SCDMA.
   - 4G: LTE, WiMAX; 5G: NR (New Radio).
   - Bangladesh's first mobile operator (Citycell, 1993) started on AMPS, later moving to CDMA.

   </blockquote>
   </details>

7. **Which generation of cellular systems primarily uses digital transmission?** *[nipu bhai mcq 492]*  
   (a) 1G  
   (b) 2G  
   (c) 3G  
   (d) 0G

   answer: b — 2G  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2G.** Second-generation cellular systems (GSM, IS-95) were the first to carry voice digitally; 1G was analog.

   **Why it is right:** 2G phones convert speech into bits with a speech codec, compress it, protect it with error-correcting codes and send it over the radio as digital symbols. This brought encryption, higher capacity, clearer voice, SMS and later basic data (GPRS, EDGE). GSM launched in Finland in 1991 and became the world's main 2G standard.

   **Why the other options are wrong:**
   - **(a) 1G** (AMPS, NMT) used **analog** FM voice.
   - **(c) 3G** is also digital, but it was not the first; the question asks which generation *primarily* introduced digital transmission. 3G's main new feature was mobile broadband data.
   - **(d) 0G** refers to pre-cellular mobile radio telephones (for example MTS, IMTS), which were analog.

   **Remember for the exam:**

   | Gen | Key change | Example |
   |---|---|---|
   | 0G | Pre-cellular radio phone | MTS, IMTS |
   | 1G | Analog voice, cells, handoff | AMPS |
   | 2G | **Digital voice**, SMS | GSM, IS-95 |
   | 2.5G / 2.75G | Packet data | GPRS / EDGE |
   | 3G | Mobile broadband | UMTS, CDMA2000 |
   | 4G | All-IP, high speed | LTE |
   | 5G | Very high speed, low latency | NR |

   </blockquote>
   </details>

8. **Which multiple access technique is used in analog AMPS systems?** *[nipu bhai mcq 492]*  
   (a) FDMA  
   (b) TDMA  
   (c) CDMA  
   (d) OFDMA

   answer: a — FDMA  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) FDMA.** AMPS used Frequency Division Multiple Access: the spectrum is split into 30 kHz channels, and each call gets its own channel pair for the whole call.

   **Why it is right:** In FDMA the available band is cut into many narrow frequency channels. Each active user gets one channel (in AMPS, one for the uplink and one for the downlink) and keeps it until the call ends. Analog FM voice fits naturally into this, because each voice signal just needs its own slice of frequency. Different users are separated by frequency, not by time or code.

   **Why the other options are wrong:**
   - **(b) TDMA** (Time Division Multiple Access) shares a channel by giving users time slots; it needs digital signals and was used by 2G GSM and D-AMPS.
   - **(c) CDMA** (Code Division Multiple Access) lets all users share the same band at the same time using unique codes; used by IS-95 and 3G.
   - **(d) OFDMA** (Orthogonal FDMA) splits the band into many sub-carriers shared among users; used in 4G LTE and Wi-Fi 6.

   **Remember for the exam:**

   | Technique | Users separated by | Used in |
   |---|---|---|
   | FDMA | Frequency | 1G AMPS |
   | TDMA | Time slots | 2G GSM (with FDMA), D-AMPS |
   | CDMA | Codes | IS-95 (2G), WCDMA / CDMA2000 (3G) |
   | OFDMA | Sub-carriers | 4G LTE, 5G, Wi-Fi 6 |

   - GSM actually uses FDMA + TDMA together: 200 kHz carriers, each with 8 time slots.

   </blockquote>
   </details>

9. **Which cellular system generation introduced data services like SMS?** *[nipu bhai mcq 492]*  
   (a) 1G  
   (b) 2G  
   (c) 3G  
   (d) 4G

   answer: b — 2G  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 2G.** SMS (Short Message Service) was introduced with the 2G digital GSM system; the first SMS was sent in 1992.

   **Why it is right:** Because 2G sends everything as digital bits, it can carry short text messages on the signalling channels used for call setup, even while no call is active. An SMS holds up to 160 characters (7-bit alphabet). 2G also brought basic circuit-switched data (around 9.6 kbps), later improved by GPRS (2.5G) and EDGE (2.75G).

   **Why the other options are wrong:**
   - **(a) 1G** was analog voice only; it had no text messaging or data service.
   - **(c) 3G** added mobile broadband (internet, video calls), but SMS already existed.
   - **(d) 4G** brought all-IP high-speed data, long after SMS.

   **Remember for the exam:**
   - SMS: max **160 characters** (7-bit GSM alphabet) or 70 characters (Unicode, e.g. Bangla).
   - MMS (pictures, audio) came with **2.5G** (GPRS).
   - GPRS ≈ up to 114 kbps; EDGE ≈ up to 384 kbps.
   - 3G: video calling and mobile internet; 4G: all-IP, VoLTE.

   </blockquote>
   </details>

10. **CDMA technology is primarily associated with:** *[nipu bhai mcq 492]*  
   (a) Analog cellular systems  
   (b) 2G digital systems  
   (c) 3G digital systems  
   (d) 1G analog systems

   answer: c — 3G digital systems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3G digital systems.** CDMA (Code Division Multiple Access) is the air-interface technology behind every major 3G standard: UMTS/WCDMA, CDMA2000 and TD-SCDMA.

   **Why it is right:** In CDMA all users transmit on the same wide frequency band at the same time. Each user's data is multiplied by a unique spreading code. The receiver uses the same code to pull out its own signal; everyone else's signal looks like low-level noise. This *spread spectrum* method gives high capacity, soft handoff and good resistance to interference, which is why the ITU's 3G (IMT-2000) family is built on it. CDMA did first appear in 2G as IS-95 (cdmaOne), but most 2G networks in the world (GSM) used TDMA; only in 3G did CDMA become the main technology everywhere.

   **Why the other options are wrong:**
   - **(a) Analog cellular systems** and **(d) 1G analog systems** used FDMA, not CDMA; CDMA needs digital signals.
   - **(b) 2G digital systems** is partly true (IS-95 is 2G CDMA), but 2G is mainly associated with GSM/TDMA, so it is not the *primary* association.

   **Remember for the exam:**
   - IS-95 / cdmaOne = **2G CDMA** (Qualcomm), first launched 1995.
   - CDMA2000 = 3G upgrade of IS-95; **WCDMA** = 3G for GSM operators (UMTS).
   - CDMA principles: spreading codes (Walsh codes), **soft handoff**, frequency reuse factor 1, power control.
   - 4G LTE dropped CDMA for **OFDMA**.

   </blockquote>
   </details>

11. **What is the main advantage of digital over analog cellular systems?** *[nipu bhai mcq 492]*  
   (a) Limited coverage  
   (b) Better voice quality and security  
   (c) Higher interference  
   (d) More power consumption

   answer: b — Better voice quality and security  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Better voice quality and security.** A digital cellular system turns the voice into bits, so it can fix errors and scramble (encrypt) the call.

   **Why it is right**

   First-generation (1G) mobile phones, such as AMPS, were *analog*: the voice was sent as a continuous radio wave. Any noise on the way was added to the voice, and anyone with a simple radio scanner could listen in. Second-generation (2G) systems, such as GSM and CDMA, are *digital*. The voice is first converted into 0s and 1s. Because of that, the network can:

   - add *error-correcting codes* (extra bits that let the receiver fix small mistakes), so the voice sounds clearer;
   - *encrypt* the bits (scramble them with a secret key), so a casual listener hears nothing useful;
   - squeeze more calls into the same spectrum, so capacity also goes up.

   **Why the other options are wrong**

   - (a) Limited coverage is a drawback, not an advantage, and it is not what separates digital from analog.
   - (c) Digital systems actually reduce the effect of interference, not increase it.
   - (d) Digital phones generally use *less* power, which gives longer battery life.

   **Remember for the exam**

   | Generation | Type | Example | Key point |
   |---|---|---|---|
   | 1G | Analog | AMPS, NMT | Voice only, no encryption |
   | 2G | Digital | GSM, IS-95 CDMA | Digital voice, SMS, encryption |
   | 3G | Digital | UMTS, CDMA2000 | Mobile data / internet |
   | 4G | Digital, all-IP | LTE | High-speed broadband |

   - Digital advantages: better voice quality, security, higher capacity, longer battery life, data services.

   </blockquote>
   </details>

12. **Which of the following is a disadvantage of analog cellular systems?** *[nipu bhai mcq 492]*  
   (a) Susceptible to eavesdropping  
   (b) Better capacity  
   (c) Encrypted communication  
   (d) High spectrum efficiency

   answer: a — Susceptible to eavesdropping  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Susceptible to eavesdropping.** An analog call travels as a plain radio wave, so anyone with a suitable radio receiver can tune in and listen.

   **Why it is right**

   *Eavesdropping* means secretly listening to someone else's conversation. In an analog cellular system (1G, e.g. AMPS), the voice is sent as a continuous FM radio signal with no encryption. A scanner tuned to the right channel hears the call directly. Digital systems (2G and later) convert the voice into bits and *encrypt* them, so a listener only gets meaningless data.

   **Why the other options are wrong**

   - (b) Better capacity is an advantage, and it belongs to digital systems, not analog ones.
   - (c) Encrypted communication is a feature of digital systems; analog systems have no encryption.
   - (d) High spectrum efficiency is also a digital advantage; analog systems waste spectrum because each call needs its own full channel.

   **Remember for the exam**

   Disadvantages of analog (1G) cellular systems:

   - easy to eavesdrop (no encryption);
   - easy to clone a phone's identity (fraud);
   - poor voice quality in noise;
   - low capacity, poor spectrum efficiency;
   - voice only, no data/SMS.

   Digital (2G+) systems fix all of these.

   </blockquote>
   </details>

## Switching Techniques (11)

1. **ATM networks are?** *[nipu bhai mcq clouditorg exam]*  
   (a) connectionless  
   (b) Connection oriented  
   (c) Interconnected  
   (d) All of the mentioned

   answer: b — Connection oriented  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Connection oriented.** ATM first sets up a *virtual circuit* (a fixed logical path) between the two ends, and only then sends data.

   **Why it is right**

   *ATM (Asynchronous Transfer Mode)* is a switching technology that sends data in small fixed-size units called *cells*. Each cell is 53 bytes: a 5-byte header plus 48 bytes of data. Before any cell moves, the network sets up a *virtual circuit* between sender and receiver. Every cell of that connection then carries a short label (VPI/VCI) instead of a full address and follows the same path. "Set up a connection first, then send" is exactly what *connection oriented* means.

   **Why the other options are wrong**

   - (a) Connectionless networks (like plain IP) send each packet on its own with a full address and no setup; ATM does not work this way.
   - (c) "Interconnected" is not a type of network service; it just means linked together.
   - (d) Since (a) and (c) are wrong, "All of the mentioned" is wrong.

   **Remember for the exam**

   | Fact | ATM |
   |---|---|
   | Unit of data | Cell |
   | Cell size | 53 bytes (5 header + 48 payload) |
   | Service type | Connection oriented (virtual circuits) |
   | Labels in header | VPI (Virtual Path Identifier), VCI (Virtual Channel Identifier) |
   | Switching type | Cell switching (a form of packet switching) |
   | Used for | Voice, video and data together (B-ISDN) |

   </blockquote>
   </details>

2. **In which switching method message is divided into small packets?** *[nipu bhai mcq clouditorg exam]*  
   (a) Message switching  
   (b) Packet switching  
   (c) Virtual switching  
   (d) None of these

   answer: b — Packet switching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Packet switching.** In packet switching, a message is cut into small pieces called *packets*, and each packet is sent through the network separately.

   **Why it is right**

   A *packet* is a small block of data with a *header* (a label holding addresses and a sequence number). In packet switching, the sender breaks a large message into many packets. Each router stores a packet, checks its header and forwards it toward the destination. Packets may take different routes and are put back in order at the receiver. Because no path is reserved, many users share the same links, so bandwidth is used well.

   **Why the other options are wrong**

   - (a) Message switching sends the *whole* message as one unit from switch to switch (store-and-forward); it does not divide it.
   - (c) "Virtual switching" is not a standard switching method. (A *virtual circuit* is one style of packet switching, but the term in the option is not a switching technique.)
   - (d) Since (b) is correct, "None of these" is wrong.

   **Remember for the exam**

   | Method | Data unit | Path reserved? | Example |
   |---|---|---|---|
   | Circuit switching | Continuous stream | Yes, dedicated | Telephone (PSTN) |
   | Message switching | Whole message | No, store-and-forward | Telegram, early email |
   | Packet switching | Packets | No | Internet |

   - Packet switching has two styles: *datagram* (connectionless, e.g. IP) and *virtual circuit* (connection oriented, e.g. ATM, X.25, Frame Relay).

   </blockquote>
   </details>

3. **Which switching method creates point-to-point physical connection?** *[nipu bhai mcq clouditorg exam]*  
   (a) Message switching  
   (b) Packet switching  
   (c) Circuit switching  
   (d) None of these

   answer: c — Circuit switching  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Circuit switching.** Circuit switching sets up one dedicated end-to-end path between the two devices before they talk, and keeps it reserved for the whole session.

   **Why it is right**

   In *circuit switching*, the switches between two users are connected together to form a fixed path, called a *circuit*. The whole capacity of that path belongs to these two users until they hang up. This works like a private wire from one point to the other, which is why it is described as a point-to-point physical connection. The classic example is an ordinary telephone call.

   ![Circuit switching: a dedicated path through several switches connects one device to another for the whole call](images/computer-networks-circuit-switching-dedicated-path.gif)
   *Figure: Circuit switching - a dedicated path is built through the switches between two devices. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Message switching is *store-and-forward*: each switch stores the whole message and then sends it on. No dedicated path is created.
   - (b) Packet switching breaks data into packets that share the links with other traffic; no path is reserved.
   - (d) Since (c) is correct, "None of these" is wrong.

   **Remember for the exam**

   - Circuit switching has three phases: setup, data transfer, teardown.
   - It gives a fixed, constant delay and in-order delivery.
   - It wastes bandwidth when the users are silent, because the circuit stays reserved.
   - Used in: PSTN / POTS telephone networks.
   - Packet switching and message switching are both store-and-forward; circuit switching is not.

   </blockquote>
   </details>

4. **POTS network works on principle of** *[nipu bhai mcq clouditorg exam]*  
   (a) Telephone switching  
   (b) Proxy server  
   (c) File system  
   (d) Circuit system

   answer: d — Circuit system  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Circuit system.** POTS (Plain Old Telephone Service) works on circuit switching: a dedicated path is set up between two phones for the length of the call.

   **Why it is right**

   *POTS* is the traditional landline phone service that carries analog voice over copper wires. When you dial a number, the telephone exchanges connect a chain of links into one continuous *circuit* from your phone to the other phone. That circuit belongs only to your call until you hang up. This is exactly the principle of *circuit switching*, which the option calls "circuit system".

   **Why the other options are wrong**

   - (a) "Telephone switching" is not the name of a switching principle; the telephone network itself uses circuit switching.
   - (b) A proxy server is a computer that forwards web requests for clients; it has nothing to do with POTS.
   - (c) A file system is how an operating system stores files on disk; it is unrelated.

   **Remember for the exam**

   - POTS = Plain Old Telephone Service (originally "Post Office Telephone Service").
   - POTS and PSTN (Public Switched Telephone Network) are often used for the same thing.
   - PSTN is circuit switched; the basic channel is 64 kbps (DS0).
   - Voice band of a phone line: about 300 Hz to 3400 Hz.
   - Dial-up modems carried data over POTS lines; VoIP carries voice over packet-switched IP networks instead.

   </blockquote>
   </details>

5. **Which of the following is/are true regarding circuit switching technique.** *[nipu bhai mcq 477]*  
   (a) The whole message' is sent from source to destination without being divided into packets.  
   (b) One global header is Present with the entire message as message leaves the source machine.  
   (c) Reordering of message is not required at the destination.  
   (d) The whole message is sent from source to destination is divided into many packets.

   answer: a, c — The whole message' is sent from source to destination without being divided into packets.; Reordering of message is not required at the destination.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) and (c).** In circuit switching the whole message flows over one reserved path without being cut into packets, so it arrives in the same order it was sent and needs no reordering.

   **Why it is right**

   *Circuit switching* first reserves a dedicated path between sender and receiver. After that, the data flows as one continuous stream along that single path, like water through one pipe. Because:

   - the data is not split into packets, statement (a) is true;
   - every bit follows the same path, nothing can overtake anything else, so the data arrives in order. No reordering is needed at the destination, so statement (c) is true.

   **Why the other options are wrong**

   - (b) A header attached to the data is a feature of message switching and packet switching, where each unit must carry its destination address. In circuit switching the path is already set up, so the data needs no such header.
   - (d) Dividing the message into many packets is packet switching, not circuit switching.

   **Remember for the exam**

   | Feature | Circuit switching | Packet switching |
   |---|---|---|
   | Data divided into packets | No | Yes |
   | Header on each unit | No | Yes |
   | Path reserved | Yes | No |
   | Order at receiver | Always in order | May need reordering (datagram) |
   | Delay | Constant | Variable |
   | Bandwidth use | Wasteful when idle | Efficient, shared |

   </blockquote>
   </details>

6. **Communication via circuit switching involves three phases which are:** *[nipu bhai mcq 454]*  
   (a) Circuit establishment, data transfer, circuit disconnect.  
   (b) Circuit establishment, data compression, circuit disconnect.  
   (c) Data transfer, data compression, circuit disconnect.  
   (d) Circuit establishment, data compression.

   answer: a — Circuit establishment, data transfer, circuit disconnect.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Circuit establishment, data transfer, circuit disconnect.** Every circuit-switched call goes through these three phases: build the path, use it, then release it.

   **Why it is right**

   - *Circuit establishment (setup)*: before any data is sent, a dedicated path is built through the switches from the caller to the receiver. In a phone call, this is when you dial and the exchanges connect you.
   - *Data transfer*: the two ends exchange data (or voice) over the reserved path.
   - *Circuit disconnect (teardown)*: when either side hangs up, the switches release the links so others can use them.

   **Why the other options are wrong**

   - (b) and (c) include *data compression*, which is about making data smaller. It is not a phase of circuit switching.
   - (d) Leaves out data transfer, the whole purpose of the circuit, and adds data compression.

   **Remember for the exam**

   - Circuit switching: 3 phases (setup, data transfer, teardown).
   - Virtual circuit packet switching: also 3 phases (setup, data transfer, teardown), but no physical resources are fully reserved.
   - Datagram packet switching: only 1 phase, data transfer; no setup or teardown.
   - Message switching: no setup; whole message is stored and forwarded at each node.
   - Setup delay is the main extra cost of circuit switching; after setup, delay is constant.

   </blockquote>
   </details>

7. **A packet-switching network** *[nipu bhai mcq 465]*  
   (a) Is free  
   (b) Can reduce the cost of using an information utility  
   (c) Allows communications channels to be shared among more than one user  
   (d) Both (b) and (c)

   answer: d — Both (b) and (c)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both (b) and (c).** Packet switching lets many users share the same lines, and that sharing makes it cheaper to use a remote information service.

   **Why it is right**

   In *packet switching*, data is split into small *packets*. No line is reserved for one user. Instead, packets from many users are mixed on the same links, one after another. This gives two benefits:

   - **Sharing (option c):** one communication channel carries packets from many conversations, so the channel is busy almost all the time instead of sitting idle.
   - **Lower cost (option b):** an *information utility* is a remote service that users connect to, such as an online database or timesharing computer. Because the lines are shared, you pay only for the data you actually send, not for a whole line held open for the full session. Public packet networks (like X.25 networks) were built for exactly this reason.

   **Why the other options are wrong**

   - (a) A packet-switching network is not free; users still pay for the service, usually by the amount of data sent.
   - (b) and (c) alone are each only half of the answer, since both are true.

   **Remember for the exam**

   - Packet switching = store-and-forward of packets, shared links, efficient bandwidth use.
   - Advantages: efficient line use, lower cost, can route around failures.
   - Disadvantages: variable delay (jitter), packets may arrive out of order, header overhead.
   - Examples: Internet (IP), X.25, Frame Relay, ATM.

   </blockquote>
   </details>

8. **What does each packet contain in a virtual circuit network?** *[nipu bhai mcq 489]*  
   (a) only source address  
   (b) only destination address  
   (c) full source and destination address  
   (d) a short VC number

   answer: d — a short VC number  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) a short VC number.** In a virtual circuit network, each packet carries only a small *virtual circuit identifier (VCI)*, not the full source and destination addresses.

   **Why it is right**

   A *virtual circuit (VC)* network is packet switching with a setup step. During setup, a path is chosen and each switch on the path writes an entry in its table, like "packets arriving on port 1 with VC number 14 go out on port 3 with VC number 22". After that, every data packet only needs this short VC number. A switch looks it up in its table, changes it to the outgoing number and forwards the packet. A short number is smaller and faster to look up than a full address. VC numbers are *local*: they can change from link to link.

   **Why the other options are wrong**

   - (a) and (b) A single address is not what the packet carries; the route is already fixed during setup, so neither address is needed in data packets.
   - (c) Full source and destination addresses are carried by packets in a *datagram* network (like IP), where every packet is routed independently. They are used in a VC network only in the setup request.

   **Remember for the exam**

   | Point | Virtual circuit | Datagram |
   |---|---|---|
   | Setup phase | Yes | No |
   | Address in each packet | Short VC number | Full destination address |
   | Route | Same for all packets | Can differ per packet |
   | Order | In order | May be out of order |
   | Examples | ATM, X.25, Frame Relay | IP (Internet) |

   </blockquote>
   </details>

9. **In a packet switching network, if the message size is 48 bytes and each packet contains a header of 3 bytes. If 24 packets are required to transmit the message, the packet size is ________** *[nipu bhai mcq 489]*  
   (a) 2 bytes  
   (b) 1 byte  
   (c) 4 bytes  
   (d) 5 bytes

   answer: d — 5 bytes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 5 bytes.** Each packet carries 2 bytes of the message plus a 3-byte header, so each packet is 5 bytes.

   **Why it is right**

   A *packet* = *header* (control information like addresses) + *payload* (the actual piece of the message).

   Step 1: Find how much message data each packet carries.

   $$\text{payload per packet} = \frac{\text{message size}}{\text{number of packets}} = \frac{48 \text{ bytes}}{24} = 2 \text{ bytes}$$

   Step 2: Add the header.

   $$\text{packet size} = \text{payload} + \text{header} = 2 + 3 = 5 \text{ bytes}$$

   Check: 24 packets x 2 bytes of data = 48 bytes, which is the whole message. Total bytes sent = 24 x 5 = 120 bytes.

   **Why the other options are wrong**

   - (a) 2 bytes is only the payload; it forgets the 3-byte header.
   - (b) 1 byte is smaller than the header itself, so it is impossible.
   - (c) 4 bytes would mean a 1-byte payload, which needs 48 packets, not 24.

   **Remember for the exam**

   - Number of packets = message size / payload per packet (round up).
   - Packet size = payload + header.
   - Total overhead = number of packets x header size (here 24 x 3 = 72 bytes).
   - Smaller packets mean more packets and more header overhead, but less waiting at each store-and-forward router.

   </blockquote>
   </details>

10. **Which of the following statements is False?** *[nipu bhai mcq 493]*  
   (a) Packet switching leads to better utilization of bandwidth resources than circuit switching.  
   (b) Packet switching results in less variation in the delay than circuit switching.  
   (c) Packet switching sender and receiver can use any bit rate, format or framing method unlike circuit switching.  
   (d) Packet switching can lead to reordering unlike circuit switching.

   answer: b — Packet switching results in less variation in the delay than circuit switching.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) is the FALSE statement.** Packet switching gives *more* variation in delay than circuit switching, not less.

   **Why it is right**

   *Delay variation*, also called *jitter*, means that different pieces of data take different amounts of time to arrive. In *circuit switching*, all data flows over one reserved path with no queuing, so every bit has the same delay. In *packet switching*, each packet waits in router queues, and queue length changes with traffic. In datagram networks, packets may even take different routes. So packet delay varies a lot, and statement (b) is false.

   **Why the other options are true (so not the answer)**

   - (a) True. Packet switching shares bandwidth among many users, so links are rarely idle. A circuit wastes its reserved bandwidth during silence.
   - (c) True. Packet switching works store-and-forward, so routers can convert between links; the two ends are not tied to one fixed bit rate and framing as in a circuit.
   - (d) True. In datagram packet switching, packets can take different routes and arrive out of order. In circuit switching, data always arrives in order.

   **Remember for the exam**

   | Point | Circuit switching | Packet switching |
   |---|---|---|
   | Phases | Setup, transfer, teardown | Transfer only (datagram) |
   | Delay | Constant | Variable (jitter) |
   | Order | In order | Reordering may be needed |
   | Resource reservation | Yes | No |
   | Bandwidth use | Wasteful | Efficient |
   | Processing at routers | Little | Per-packet processing |

   </blockquote>
   </details>

11. **Establishing a virtual "connection" is functionally equivalent to** *[nipu bhai mcq 471]*  
   (a) Placing a telephone call prior to a conversation  
   (b) Connecting a virtual memory  
   (c) Physically connecting a DTE and DCE  
   (d) None of the above

   answer: a — Placing a telephone call prior to a conversation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Placing a telephone call prior to a conversation.** Just as you dial and get connected before you start talking, a virtual connection is set up first and only then is data sent.

   **Why it is right**

   A *virtual connection* (or *virtual circuit*) is a logical path through a packet-switched network. Before data moves, the sender sends a setup request, the switches agree on a route and record it, and the receiver accepts. Only then does the data flow, and at the end the connection is closed. A phone call works the same way: dial (setup), talk (data transfer), hang up (release). The difference is that a phone call reserves a physical circuit, while a virtual connection only reserves table entries and shares the links with other traffic.

   **Why the other options are wrong**

   - (b) *Virtual memory* is an operating system idea (using disk as extra RAM); it has nothing to do with network connections.
   - (c) Physically connecting a *DTE* (Data Terminal Equipment, e.g. a computer) to a *DCE* (Data Circuit-terminating Equipment, e.g. a modem) is a cable connection at the physical layer, not a logical connection setup.
   - (d) Since (a) is correct, "None of the above" is wrong.

   **Remember for the exam**

   - Connection-oriented service = telephone model (setup, use, release). Examples: TCP, ATM, X.25, Frame Relay.
   - Connectionless service = postal model (each letter/packet carries the full address). Examples: IP, UDP.
   - DTE = user device (computer, terminal); DCE = network side device (modem, CSU/DSU).

   </blockquote>
   </details>

## Data Transmission & Modes (11)

1. **Maximum efficiency of slotted aloha at G=1 is** *[nipu bhai mcq clouditorg exam]*  
   (a) 36.8  
   (b) 35.8  
   (c) 35.5  
   (d) 37.8

   answer: a — 36.8  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 36.8.** Slotted ALOHA reaches its best throughput of $1/e \approx 0.368$, i.e. 36.8%, when the load $G = 1$.

   **Why it is right**

   *ALOHA* is a simple random-access protocol: a station sends whenever it has data, and if two frames collide, both are resent later. In *slotted ALOHA*, time is divided into equal *slots*, and a station may only start sending at the beginning of a slot. This halves the *vulnerable time* (the window in which another frame can collide with yours) from 2 frame times to 1.

   *G* = average number of frames offered per frame time. The *throughput* S (fraction of time carrying successful frames) is:

   $$S = G\,e^{-G}$$

   This is largest at $G = 1$: $S = 1 \times e^{-1} = 0.368$ = **36.8%**.

   **Why the other options are wrong**

   - (b) 35.8, (c) 35.5 and (d) 37.8 are not equal to $1/e$. They are distractors close to the real value.

   **Remember for the exam**

   | Protocol | Throughput formula | Best G | Maximum efficiency | Vulnerable time |
   |---|---|---|---|---|
   | Pure ALOHA | $S = G e^{-2G}$ | 0.5 | $1/(2e)$ = 18.4% | $2 \times T_{fr}$ |
   | Slotted ALOHA | $S = G e^{-G}$ | 1 | $1/e$ = 36.8% | $T_{fr}$ |

   - Slotted ALOHA is exactly twice as efficient as pure ALOHA.
   - Slotted ALOHA needs clock synchronization among stations.
   - ALOHA was developed at the University of Hawaii.

   </blockquote>
   </details>

2. **Unmodulated signal coming from a transmitter is known as** *[nipu bhai mcq 475]*  
   (a) Carrier signal  
   (b) Baseband signal  
   (c) Primary signal  
   (d) None of these

   answer: b — Baseband signal  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Baseband signal.** The original signal from the source, before it is modulated onto a carrier, is called the *baseband signal*.

   **Why it is right**

   A *baseband signal* is the raw message signal: for example, your voice from a microphone or the bit stream from a computer. Its frequencies start at or near 0 Hz. *Modulation* is the process of placing this signal onto a high-frequency *carrier* wave so that it can travel by radio or share a cable with other signals. Before that step, the signal is unmodulated, and that is what we call baseband.

   **Why the other options are wrong**

   - (a) A *carrier signal* is the high-frequency wave that carries the message after modulation. It is not the message itself.
   - (c) "Primary signal" is not a standard term in this sense.
   - (d) Since (b) is correct, "None of these" is wrong.

   **Remember for the exam**

   - Baseband signal = unmodulated, low-frequency message signal.
   - Carrier = high-frequency wave used to carry the message.
   - Modulated (bandpass) signal = carrier changed by the message.
   - Types of modulation: AM / FM / PM for analog; ASK / FSK / PSK / QAM for digital data.
   - Baseband transmission example: Ethernet over twisted pair (digital pulses sent directly).

   </blockquote>
   </details>

3. **Baseband is** *[nipu bhai mcq 476]*  
   (a) Transmission of signals without modulation  
   (b) A signal all of whose energy is contains within a finite frequency range is finite by near to zero.  
   (c) The simultaneous transmission of data to number of stations  
   (d) All of the above

   answer: a — Transmission of signals without modulation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Transmission of signals without modulation.** In baseband transmission, the digital signal is put straight onto the wire as voltage pulses, without riding on a carrier wave.

   **Why it is right**

   *Baseband transmission* sends the signal in its original form. A computer's bits are turned into voltage levels by a *line code* (such as Manchester encoding) and sent directly. The signal uses the whole bandwidth of the cable, so only one signal can travel at a time. Classic Ethernet LANs are the standard example.

   **Why the other options are wrong**

   - (b) This sentence describes a *band-limited* signal in general (energy inside a finite frequency range). It is not the definition the question is asking for, and the wording is garbled.
   - (c) Sending many signals to many stations at the same time is a feature of *broadband*, which divides the cable into many frequency channels (FDM).
   - (d) Since (b) and (c) are not right, "All of the above" is wrong.

   **Remember for the exam**

   | Point | Baseband | Broadband |
   |---|---|---|
   | Modulation | None | Yes (carrier used) |
   | Signal | Digital | Analog |
   | Channels on cable | One at a time | Many at once |
   | Multiplexing | TDM | FDM |
   | Encoding | Manchester / Differential Manchester | PSK |
   | Example | Ethernet LAN | Cable TV, cable internet |

   </blockquote>
   </details>

4. **Broadband uses** *[nipu bhai mcq 476]*  
   (a) Manchester encoding  
   (b) FSK encoding  
   (c) ASK encoding  
   (d) PSK encoding

   answer: d — PSK encoding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) PSK encoding.** Broadband transmission puts data on analog carrier waves, and the standard comparison tables list *PSK (Phase Shift Keying)* as its encoding method.

   **Why it is right**

   *Broadband* divides a cable into many frequency channels, each with its own *carrier* wave. To put bits on a carrier, the sender must *modulate* it. In *PSK*, the *phase* of the carrier (where the wave starts its cycle) is shifted to show 0s and 1s, for example 0 degrees for 0 and 180 degrees for 1. Textbook tables on baseband vs broadband state that baseband uses Manchester / Differential Manchester while broadband uses PSK. (For example, the old 10Broad36 Ethernet used a form of PSK.)

   **Why the other options are wrong**

   - (a) Manchester encoding is a *line code* for baseband: it sends voltage pulses directly, with no carrier.
   - (b) and (c) FSK and ASK are also modulation methods, but they are not the answer that the standard baseband-vs-broadband comparison gives.

   **Remember for the exam**

   | Technique | What changes | Used in |
   |---|---|---|
   | ASK (Amplitude Shift Keying) | Amplitude | Optical fibre (on/off) |
   | FSK (Frequency Shift Keying) | Frequency | Old low-speed modems |
   | PSK (Phase Shift Keying) | Phase | Broadband, Wi-Fi, satellite |
   | QAM | Amplitude + phase | Cable modems, 4G/5G |

   - Baseband = digital, line coding (Manchester), TDM.
   - Broadband = analog carriers, modulation (PSK), FDM.

   </blockquote>
   </details>

5. **In a ________ scheme, all the signal levels are on one side of the time axis, either above or below.** *[nipu bhai mcq 479]*  
   (a) polar  
   (b) bipolar  
   (c) unipolar  
   (d) all of the above

   answer: c — unipolar  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) unipolar.** In a unipolar scheme, every voltage level is on one side of the time axis: for example, 1 = positive voltage and 0 = zero volts.

   **Why it is right**

   A *line coding scheme* turns bits into voltage levels on a wire. "Uni" means one, so *unipolar* uses only one polarity. The usual example is *unipolar NRZ* (Non-Return-to-Zero): bit 1 is sent as +V for the whole bit time and bit 0 as 0 V. The signal never goes below the axis.

   ![Unipolar NRZ waveform for bits 1 0 1 1 0, where 1 is a positive level and 0 is zero, all above the time axis](images/computer-networks-unipolar-nrz-line-coding.jpg)
   *Figure: Unipolar NRZ - all signal levels are on one side of the time axis. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) *Polar* schemes use both positive and negative voltages (e.g. 1 = +V, 0 = -V), so levels are on both sides of the axis.
   - (b) *Bipolar* schemes use three levels: positive, zero and negative (e.g. AMI, where 0 = zero volts and 1s alternate between +V and -V).
   - (d) Since only (c) fits, "all of the above" is wrong.

   **Remember for the exam**

   | Category | Levels | Examples |
   |---|---|---|
   | Unipolar | One side only (+V and 0) | Unipolar NRZ |
   | Polar | Both sides (+V and -V) | NRZ-L, NRZ-I, RZ, Manchester, Differential Manchester |
   | Bipolar | Three (+V, 0, -V) | AMI, Pseudoternary |
   | Multilevel | Many levels | 2B1Q, 8B6T, 4D-PAM5 |

   - Unipolar NRZ has a DC component and poor synchronization, so it is rarely used now.
   - Manchester gives self-clocking (a transition in the middle of every bit).

   </blockquote>
   </details>

6. **What type of transmission is involved in communication between a computer and a keyboard?** *[nipu bhai mcq 492], [nipu bhai mcq 442]*  
   (a) Half-duplex  
   (b) Full-duplex  
   (c) Simplex  
   (d) Automatic

   answer: c — Simplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Simplex.** A keyboard only sends data to the computer; the computer does not send typing data back, so the flow is one-way.

   **Why it is right**

   *Transmission mode* tells in which direction data can travel between two devices. In *simplex* mode, data goes in one direction only: one device is always the sender and the other is always the receiver. When you press a key, the keyboard sends a code to the computer. The data never travels from the computer to the keyboard as part of normal use, so the link is simplex.

   **Why the other options are wrong**

   - (a) *Half-duplex* allows both sides to send, but one at a time (like a walkie-talkie). A keyboard does not receive typing data.
   - (b) *Full-duplex* allows both sides to send at the same time (like a phone call).
   - (d) "Automatic" is not a transmission mode.

   **Remember for the exam**

   | Mode | Direction | Examples |
   |---|---|---|
   | Simplex | One way only | Keyboard to computer, mouse, monitor, radio / TV broadcast |
   | Half-duplex | Both ways, one at a time | Walkie-talkie, CB radio, single railway track |
   | Full-duplex | Both ways at the same time | Telephone, mobile call, modern switched Ethernet |

   - Simplex uses the full channel capacity in one direction.
   - Full-duplex needs two paths (or two frequency bands): one for each direction.

   </blockquote>
   </details>

7. **Which mode is being used?** *[nipu bhai mcq 756]*  
   (a) Simplex  
   (b) Full-duplex  
   (c) Half-duplex  
   (d) Multiplex

   answer: c — Half-duplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Half-duplex.** The question originally showed a picture (most likely a walkie-talkie style link), where both sides can talk but only one at a time - that is half-duplex.

   **Why it is right**

   The figure that went with this question is not available, so the answer follows the source key. In *half-duplex* mode, both devices can send and receive, but not at the same time. They share one channel and take turns. A walkie-talkie is the classic example: you press the button to talk, release it to listen, and only one person can speak at a time.

   **Why the other options are wrong**

   - (a) *Simplex* is one-way only (e.g. keyboard to computer, TV broadcast); the receiver can never reply.
   - (b) *Full-duplex* lets both sides send at the same moment (e.g. a telephone call).
   - (d) *Multiplex* is not a direction mode at all. *Multiplexing* means sharing one link among many signals (FDM, TDM, WDM).

   **Remember for the exam**

   | Mode | Direction | Channel use | Example |
   |---|---|---|---|
   | Simplex | One way | Full capacity one way | Keyboard, radio, TV |
   | Half-duplex | Both ways, one at a time | Full capacity, taking turns | Walkie-talkie |
   | Full-duplex | Both ways at once | Capacity split or two links | Telephone |

   - Hint words: "take turns", "push-to-talk", "over" = half-duplex; "at the same time", "simultaneously" = full-duplex.

   </blockquote>
   </details>

8. **Which of the following isn't a type of transmission mode?** *[nipu bhai mcq 442]*  
   (a) physical  
   (b) simplex  
   (c) full duplex  
   (d) half duplex

   answer: a — physical  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) physical.** There are only three transmission modes - simplex, half-duplex and full-duplex. "Physical" is not one of them.

   **Why it is right**

   *Transmission mode* (also called *communication mode* or *directionality*) describes the direction in which data can flow between two connected devices. The three modes are:

   ![Tree showing transmission mode split into simplex mode, half duplex mode and full duplex mode](images/computer-networks-transmission-modes-types.webp)
   *Figure: The three transmission modes. Source: GeeksforGeeks.*

   - *Simplex*: one direction only.
   - *Half-duplex*: both directions, but only one at a time.
   - *Full-duplex*: both directions at the same time.

   "Physical" names an OSI layer (the Physical layer), or describes a physical medium. It is not a direction of data flow.

   **Why the other options are wrong**

   - (b) Simplex is a real transmission mode (e.g. keyboard to computer).
   - (c) Full duplex is a real transmission mode (e.g. telephone).
   - (d) Half duplex is a real transmission mode (e.g. walkie-talkie).

   **Remember for the exam**

   | Mode | Direction | Example |
   |---|---|---|
   | Simplex | One way | Keyboard, mouse, radio, TV |
   | Half-duplex | Two way, one at a time | Walkie-talkie |
   | Full-duplex | Two way, simultaneous | Telephone, mobile phone |

   - Transmission mode is decided at the Physical layer of the OSI model.
   - Do not mix it up with *serial vs parallel* or *synchronous vs asynchronous* transmission, which describe how bits are sent, not direction.

   </blockquote>
   </details>

9. **The method of communication in which transmission takes place in both directions, but only in one directions at a time is called** *[nipu bhai mcq 442]*  
   (a) Simplex  
   (b) Four wire circuit  
   (c) Full duplex  
   (d) Half duplex

   answer: d — Half duplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Half duplex.** In half-duplex, data can travel in both directions, but the two sides must take turns - only one direction at a time.

   **Why it is right**

   In *half-duplex* mode both devices can send and receive. They share one channel, so when A is sending, B can only listen, and when B is sending, A can only listen. The whole capacity of the channel goes to whichever side is sending at that moment.

   ![Half duplex: first A sends while B receives, then B sends while A receives](images/computer-networks-half-duplex-mode.png)
   *Figure: Half-duplex mode - both directions are possible, but only one at a time. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) *Simplex* allows only one direction, ever.
   - (b) A *four-wire circuit* is a type of line with separate wire pairs for each direction; it is used for full-duplex, and it is not a mode name.
   - (c) *Full duplex* allows both directions at the same time, with no turn-taking.

   **Remember for the exam**

   | Mode | Both directions? | At the same time? | Example |
   |---|---|---|---|
   | Simplex | No | - | Keyboard, TV broadcast |
   | Half-duplex | Yes | No | Walkie-talkie, single-track railway |
   | Full-duplex | Yes | Yes | Telephone |

   - Old Ethernet hubs work in half-duplex (and need CSMA/CD); switches allow full-duplex.
   - Two-wire line = usually half-duplex; four-wire line = full-duplex.

   </blockquote>
   </details>

10. **In a broad sense, a railway track is an example of** *[nipu bhai mcq 442]*  
   (a) Simplex  
   (b) Half-duplex  
   (c) Full-duplex  
   (d) All of these

   answer: b — Half-duplex  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Half-duplex.** A single railway track can carry trains in both directions, but only one direction at a time - just like a half-duplex link.

   **Why it is right**

   Think of the track as the communication channel and trains as data. A train can go from station A to station B, and later another train can come from B to A. But two trains cannot run on the same single track in opposite directions at the same time, or they would crash. The trains must take turns. That is exactly the rule of *half-duplex*: two-way traffic, one direction at a time. (A double-line track, with one line for each direction, would be like full-duplex, but the question means the basic single track.)

   **Why the other options are wrong**

   - (a) *Simplex* would mean trains can move in only one direction, ever. A railway track is used in both directions.
   - (c) *Full-duplex* would mean trains in both directions at the same moment on the same track, which is not possible on a single track.
   - (d) Only one mode fits, so "All of these" is wrong.

   **Remember for the exam**

   Common analogies asked in exams:

   | Analogy | Mode |
   |---|---|
   | One-way street, TV, radio, keyboard | Simplex |
   | Single railway track, one-lane bridge, walkie-talkie | Half-duplex |
   | Two-lane road, telephone call | Full-duplex |

   </blockquote>
   </details>

11. **Start bit tells the receiver that it about to receive a byte and stop bit is used to detect band rate or byte length mismatch** *[nipu bhai mcq 455]*  
   (a) Error detection  
   (b) Synchronization  
   (c) Error correction  
   (d) Slowing down the communication

   answer: b — Synchronization  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Synchronization.** Start and stop bits let the receiver know exactly where each byte begins and ends, so its timing lines up with the sender for every character.

   **Why it is right**

   In *asynchronous serial transmission* (e.g. a UART or RS-232 link), the sender and receiver do not share a clock signal. Each byte is wrapped like this:

   ```text
   idle(1) | start bit (0) | 8 data bits | [parity] | stop bit (1) | idle(1)
   ```

   - The *start bit* (a change from 1 to 0) wakes the receiver and tells it "a byte is coming now". The receiver starts its own timer and samples the next bits at the agreed *baud rate* (signalling speed).
   - The *stop bit* (back to 1) marks the end of the byte. If the receiver does not see a 1 where it expects the stop bit, it knows the baud rate or byte length does not match (a *framing error*).

   Because timing is reset at every start bit, small clock differences never build up. This job of keeping the receiver in step with the sender is called *synchronization*. The start and stop bits carry no user data.

   **Why the other options are wrong**

   - (a) Error detection is done by a *parity bit*, checksum or CRC, not by start/stop bits.
   - (c) Error correction needs codes like Hamming code; start/stop bits cannot fix errors.
   - (d) The extra bits add a little overhead, but slowing down is not their purpose.

   **Remember for the exam**

   - Common format 8N1: 1 start + 8 data + no parity + 1 stop = 10 bits per byte (80% efficiency).
   - Asynchronous = start/stop bits per character, gaps allowed between characters.
   - Synchronous = blocks of data with a shared clock or sync characters, no per-byte start/stop bits, more efficient.

   </blockquote>
   </details>

## Data Link Layer & Flow Control (11)

1. **A channel has a bit rate of 4 Kbps and one-way propagation delay of 20 ms. The channel uses stop and wait protocol. The transmission time of the acknowledgement frame is negligible. To get a channel efficiency of at least 50%, the minimum frame size should be** *[nipu bhai mcq 477]*  
   (a) 80 bytes  
   (b) 80 bits  
   (c) 160 bytes  
   (d) 160 bits

   answer: d — 160 bits  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 160 bits.** For stop-and-wait efficiency to be at least 50%, the frame's transmission time must be at least twice the one-way propagation delay, which gives $L \ge 160$ bits.

   **Why it is right**

   In *stop-and-wait*, the sender sends one frame and then waits for the acknowledgement (ACK) before sending the next.

   ![Stop-and-wait: the sender sends one data frame, waits for the ACK, then sends the next frame](images/computer-networks-stop-and-wait-flow.png)
   *Figure: Stop-and-wait - one frame, then wait for its ACK. Source: GeeksforGeeks.*

   - *Transmission time* $T_t = L / B$ (frame length / bit rate).
   - *Propagation delay* $T_p$ = time for a bit to travel one way = 20 ms.
   - ACK transmission time is negligible.

   Efficiency:

   $$\eta = \frac{T_t}{T_t + 2T_p}$$

   Step 1: Set $\eta \ge 0.5$:
   $\dfrac{T_t}{T_t + 2T_p} \ge \dfrac{1}{2} \Rightarrow 2T_t \ge T_t + 2T_p \Rightarrow T_t \ge 2T_p$

   Step 2: $T_t \ge 2 \times 20 \text{ ms} = 40 \text{ ms}$

   Step 3: $L = T_t \times B \ge 0.040 \text{ s} \times 4000 \text{ bps} = 160 \text{ bits}$

   So the minimum frame size is **160 bits** (= 20 bytes).

   **Why the other options are wrong**

   - (a) 80 bytes = 640 bits; it works but is not the minimum.
   - (b) 80 bits gives $T_t$ = 20 ms, so efficiency = 20/(20+40) = 33%, below 50%.
   - (c) 160 bytes = 1280 bits; it mixes up bits and bytes.

   **Remember for the exam**

   - $a = T_p / T_t$, efficiency $\eta = \dfrac{1}{1 + 2a}$.
   - 50% efficiency means $a = 0.5$, i.e. $T_t = 2T_p$.
   - Throughput = $\eta \times$ bandwidth.
   - Go-Back-N with window N: $\eta = \dfrac{N}{1 + 2a}$ (max 1). Stop-and-wait is the case N = 1.

   </blockquote>
   </details>

2. **Which of the following tasks is not done by data link layer?** *[nipu bhai mcq 453]*  
   (a) framing  
   (b) error control  
   (c) flow control  
   (d) channel coding

   answer: d — channel coding  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) channel coding.** Channel coding belongs to the physical layer. Framing, error control and flow control are the data link layer's own jobs.

   **Why it is right**

   *Channel coding* means adding redundancy and shaping bits so they survive the noisy physical medium (for example, convolutional codes or line coding in a modem or radio). It works on the raw bit stream, which is the job of the *physical layer* (layer 1).

   The *data link layer* (layer 2) sits on top of it and makes the link look reliable to the network layer. Its main jobs are:

   - *Framing*: grouping bits into frames with start/end markers.
   - *Error control*: detecting errors (CRC) and resending lost or damaged frames (ARQ).
   - *Flow control*: stopping a fast sender from flooding a slow receiver.
   - *Access control* (MAC): deciding who may use a shared medium.
   - *Physical (MAC) addressing*.

   **Why the other options are wrong**

   - (a) Framing is done by the data link layer.
   - (b) Error control is done by the data link layer.
   - (c) Flow control is done by the data link layer.

   **Remember for the exam**

   | Layer | Data unit | Key jobs |
   |---|---|---|
   | Physical (1) | Bits | Signals, line/channel coding, bit rate, cables |
   | Data link (2) | Frames | Framing, MAC address, error & flow control, access control |
   | Network (3) | Packets | Logical (IP) addressing, routing |

   - Sub-layers of the data link layer: LLC (Logical Link Control) and MAC (Media Access Control).

   </blockquote>
   </details>

3. **What is flow control?** *[nipu bhai mcq 454]*  
   (a) To find the best route to a destination.  
   (b) To be able to send a beacon message when congestion occurs.  
   (c) To determine which machine transmits packets on the wire on a given instance.  
   (d) To keep the transmitting device from transmitting no faster than the receiving device can receive.

   answer: d — To keep the transmitting device from transmitting no faster than the receiving device can receive.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) To keep the transmitting device from transmitting faster than the receiving device can receive.** Flow control matches the sender's speed to what the receiver can handle. (The option's "no faster" is a printing slip for "faster"; the meaning is clear.)

   **Why it is right**

   Every receiver has a limited *buffer* (temporary memory) and limited processing speed. If a fast sender keeps sending, the buffer fills up and new frames are dropped. *Flow control* is a set of rules that tells the sender how much it may send before it must wait for permission (an acknowledgement or a window update) from the receiver. Simple methods are *stop-and-wait* and *sliding window*.

   **Why the other options are wrong**

   - (a) Finding the best route to a destination is *routing*, done at the network layer.
   - (b) Sending a beacon or warning message when the network is overloaded is a *congestion* signal, not flow control. Congestion control protects the network; flow control protects the receiver.
   - (c) Deciding which machine may transmit on a shared wire at a given moment is *media access control* (MAC), e.g. CSMA/CD.

   **Remember for the exam**

   | Concept | Protects | Layer | Examples |
   |---|---|---|---|
   | Flow control | The receiver | Data link, Transport | Stop-and-wait, sliding window, TCP receive window |
   | Congestion control | The network | Network, Transport | TCP slow start, choke packets |
   | Error control | Data correctness | Data link, Transport | CRC, ARQ (Stop-and-wait, Go-Back-N, Selective Repeat) |

   </blockquote>
   </details>

4. **BSC is a** *[nipu bhai mcq 457]*  
   (a) Character-oriented protocol  
   (b) Bit-oriented protocol  
   (c) Full-duplex protocol  
   (d) None of these

   answer: a — Character-oriented protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Character-oriented protocol.** BSC (Binary Synchronous Communication, or Bisync) is IBM's character-oriented data link protocol: its frames are built from special control characters.

   **Why it is right**

   A *character-oriented* (or *byte-oriented*) protocol treats the data as a series of characters (bytes) and uses special control characters to mark the frame, for example SYN for synchronization, STX for start of text and ETX for end of text. BSC, introduced by IBM in 1967, works this way. Because a received block must be acknowledged before the next is sent, BSC runs in *half-duplex*. When the data itself contains a control character, BSC inserts an extra DLE character in front of it (*byte stuffing*) so it is not misread.

   **Why the other options are wrong**

   - (b) *Bit-oriented* protocols such as SDLC and HDLC treat data as a plain bit stream and use a flag bit pattern (01111110). BSC is not one of them.
   - (c) BSC is a half-duplex protocol, not a full-duplex one.
   - (d) Since (a) is correct, "None of these" is wrong.

   **Remember for the exam**

   | Protocol | Type | Frame marker / stuffing |
   |---|---|---|
   | BSC (Bisync) | Character-oriented | SYN, STX, ETX; byte stuffing with DLE |
   | SDLC (IBM) | Bit-oriented | Flag 01111110; bit stuffing |
   | HDLC (ISO) | Bit-oriented | Flag 01111110; bit stuffing |
   | PPP | Byte-oriented | Flag 0x7E; byte stuffing with escape 0x7D |

   </blockquote>
   </details>

5. **HDLC is** *[nipu bhai mcq 457]*  
   (a) Bit-oriented  
   (b) Code dependent  
   (c) Both (a) and (b)  
   (d) None of these

   answer: a — Bit-oriented  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Bit-oriented.** HDLC treats the frame as a plain stream of bits and marks its edges with a special bit pattern called a *flag* (01111110).

   **Why it is right**

   *HDLC (High-Level Data Link Control)* is an ISO data link protocol based on IBM's SDLC. In a *bit-oriented* protocol, no bit pattern has a fixed character meaning; data can be any bits. To keep the flag from appearing by chance inside the data, HDLC uses *bit stuffing* (it inserts a 0 after every five 1s in a row). Because it does not depend on any character set, HDLC is *code independent* (also called *transparent*). That is why option (b) "code dependent" is wrong.

   **Why the other options are wrong**

   - (b) HDLC is *code independent*; it can carry any bit pattern, not just characters of one code like ASCII or EBCDIC.
   - (c) Since (b) is false, "Both (a) and (b)" is wrong.
   - (d) Since (a) is correct, "None of these" is wrong.

   **Remember for the exam**

   - HDLC flag = 01111110 (7E in hex).
   - Frame types: *I-frame* (information, user data), *S-frame* (supervisory, ACK/flow control), *U-frame* (unnumbered, link management).
   - Station types: primary, secondary, combined.
   - Transfer modes: NRM (Normal Response Mode), ABM (Asynchronous Balanced Mode), ARM.
   - Works on point-to-point and multipoint links, half- and full-duplex.
   - PPP is derived from HDLC but is byte-oriented.

   </blockquote>
   </details>

6. **Bit stuffing refers to** *[nipu bhai mcq 457]*  
   (a) Inserting a '0' in user stream to differentiate it with a flag  
   (b) Inserting a '0' in flag stream to avoid ambiguity  
   (c) Appending a nibble to the flag sequence  
   (d) Appending a nibble to the use data stream

   answer: a — Inserting a '0' in user stream to differentiate it with a flag  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Inserting a '0' in user stream to differentiate it with a flag.** In bit stuffing, the sender adds a 0 into the *data* after every five 1s in a row, so the data can never look like the flag 01111110.

   **Why it is right**

   Bit-oriented protocols like HDLC mark the start and end of a frame with a *flag*: 01111110 (six 1s in a row inside). If the user data happened to contain six 1s in a row, the receiver would think the frame had ended. *Bit stuffing* fixes this:

   - **Sender:** after any five consecutive 1s in the data, it inserts an extra 0.
   - **Receiver:** after five consecutive 1s, if the next bit is 0, it removes it (destuffing). If the next bit is 1, it is part of a real flag.

   So six 1s in a row only ever appear in a real flag.

   ![Bit stuffing: data from the upper layer gets extra 0 bits inserted before framing, and the receiver removes them to get the original data back](images/computer-networks-bit-stuffing-frame.jpg)
   *Figure: Bit stuffing at the sender and destuffing at the receiver. Source: GeeksforGeeks.*

   Example: data `0111111` becomes `01111101` after stuffing.

   **Why the other options are wrong**

   - (b) The 0 is inserted into the user data, not into the flag. The flag must stay exactly 01111110.
   - (c) and (d) Bit stuffing adds single bits, not a *nibble* (4 bits), and it does not append anything to the end.

   **Remember for the exam**

   | Point | Bit stuffing | Byte (character) stuffing |
   |---|---|---|
   | Used in | Bit-oriented protocols (HDLC, SDLC) | Byte-oriented protocols (BSC, PPP) |
   | Flag | 01111110 | Special flag byte (e.g. 0x7E) |
   | What is inserted | 0 after five 1s | ESC byte before a flag/ESC byte in data |
   | Removed by | Receiver | Receiver |

   </blockquote>
   </details>

7. **The maximum window size for data transmission using—** *[nipu bhai mcq 458]*  
   (a) Selective repeat protocol with n bit frame sequence number is 2^n-1.  
   (b) Go-Back N protocol is N  
   (c) Stop and wait ARQ Protocol is1.  
   (d) Go-Back N Protocol is log₂(N).

   answer: a, b, c — Selective repeat protocol with n bit frame sequence number is 2^n-1.; Go-Back N protocol is N; Stop and wait ARQ Protocol is1.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a), (b) and (c).** Only (d) is false. A window size is never a logarithm like $\log_2 N$; it is a count of frames.

   A *sliding window protocol* lets the sender send several frames before it waits for an *acknowledgement* (ACK, a "got it" message). The *window size* is how many unacknowledged frames can be "in flight" at the same time. With an *n-bit sequence number*, frames are numbered from 0 to $2^n - 1$, so there are $2^n$ different numbers. The window must be small enough that the receiver never confuses an old frame with a new one that reuses the same number.

   - **(a) Selective Repeat:** the window can be at most half of the number space, $2^n / 2 = 2^{(n-1)}$. The option is printed as "2^n-1", which is true only if you read it as $2^{(n-1)}$.
   - **(b) Go-Back-N:** the protocol is named after its window size N, so its window is N. With n bits, N can be at most $2^n - 1$.
   - **(c) Stop-and-Wait:** the sender sends one frame and waits, so the window is exactly 1.

   Why (d) is wrong:
   - **(d)** $\log_2(N)$ is the number of *bits* needed to number N frames, not the window size.

   **Remember for the exam**

   | Protocol | Sender window | Receiver window | Max window with n bits |
   |---|---|---|---|
   | Stop-and-Wait | 1 | 1 | 1 |
   | Go-Back-N | N | 1 | $2^n - 1$ |
   | Selective Repeat | N | N | $2^{(n-1)}$ |

   - Sequence numbers needed: Go-Back-N needs at least N + 1; Selective Repeat needs at least 2N.
   - Go-Back-N resends the lost frame **and every frame after it**; Selective Repeat resends **only** the lost frame.

   </blockquote>
   </details>

8. **The maximum window size for data transmission using selective reject protocol with n bit frame, sequence number is —** *[nipu bhai mcq 458]*  
   (a) 2^n  
   (b) 2^(n-1)  
   (c) 2^n-1  
   (d) 2^(n-2)

   answer: b — 2^(n-1)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) $2^{(n-1)}$.** In Selective Repeat (also called *selective reject*), the window can be at most half of the sequence number space.

   With an *n-bit sequence number*, frames are numbered 0 to $2^n - 1$, so there are $2^n$ numbers. In Selective Repeat **both** the sender and the receiver keep a window of size N, and the receiver stores (buffers) frames that arrive out of order. If the window were bigger than half the number space, the receiver's new window could overlap its old one. Then a *retransmitted* old frame (sent again because its ACK was lost) would look like a brand-new frame with the same number, and wrong data would be accepted. Keeping the window at $2^n / 2 = 2^{(n-1)}$ makes the old and new windows never overlap.

   Example: with 3 bits there are 8 numbers (0 to 7), so the Selective Repeat window is at most 4.

   ![Selective Repeat sliding window: sender and receiver windows of size 2, frame 2 is lost, the receiver sends NAK 2 and only frame 2 is resent](images/computer-networks-selective-repeat-sliding-window.jpg)
   *Figure: Selective Repeat resends only the lost frame. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) $2^n$:** that is the whole number space; old and new windows would clash.
   - **(c) $2^n - 1$:** this is the limit for **Go-Back-N**, whose receiver window is only 1.
   - **(d) $2^{(n-2)}$:** this is only a quarter of the space; it is safe but not the maximum.

   **Remember for the exam**
   - Stop-and-Wait: window 1, needs only 1 bit (0 and 1).
   - Go-Back-N: sender window $\le 2^n - 1$, receiver window 1.
   - Selective Repeat: sender window = receiver window $\le 2^{(n-1)}$.
   - Rule of thumb: sequence numbers needed $\ge$ sender window + receiver window.

   </blockquote>
   </details>

9. **What is the main purpose of a data link content monitor?** *[nipu bhai mcq 459]*  
   (a) To detect problems in protocols.  
   (b) To determine the type of transmission used in data link  
   (c) To determine the type of switching used in data link  
   (d) To determine the flow of data

   answer: a — To detect problems in protocols.  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) To detect problems in protocols.** A data link content monitor watches the frames on a link so that faults in the protocol can be found.

   A *data link* is the connection between two directly connected devices, and the *data link protocol* is the set of rules they follow to exchange frames (for example HDLC or PPP). A *content monitor* (also called a protocol analyser) is a test device that sits on the link, captures every frame, and shows what is inside it: addresses, control fields, sequence numbers and data. An engineer reads this output to see whether the devices obey the protocol rules, for example whether frames are lost, repeated, badly formed or answered at the wrong time. So its main job is **troubleshooting protocol problems**.

   Why the other options are wrong:
   - **(b)** The type of transmission (simplex, half-duplex, full-duplex) is a design choice, not something a monitor exists to find out.
   - **(c)** The switching type (circuit or packet switching) is decided by the network design, not by a link monitor.
   - **(d)** Controlling or measuring the flow of data is the job of *flow control*, not of a content monitor.

   **Remember for the exam**
   - Protocol analyser / data link monitor: captures and decodes frames to find protocol faults.
   - Data link layer jobs: framing, physical (MAC) addressing, error detection (CRC), flow control and access control.
   - Common data link protocols: HDLC, PPP, Ethernet (IEEE 802.3), Wi-Fi (IEEE 802.11).

   </blockquote>
   </details>

10. **On a wireless link, the probability of packet error is 0.2. A stop-and-wait protocol is used to transfer data across the link. The channel condition is assumed to be independent from transmission to transmission. What is the average number of transmission attempts required to transfer 100 packets?** *[nipu bhai mcq 477]*  
   (a) 100  
   (b) 125  
   (c) 150  
   (d) 200

   answer: b — 125  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 125.** If each try fails with probability 0.2, one packet needs on average $1 / (1 - 0.2) = 1.25$ tries, so 100 packets need $100 \times 1.25 = 125$ tries.

   In *Stop-and-Wait ARQ* the sender sends one packet and waits. If the packet is damaged, it is sent again, and this repeats until it gets through. Each try is independent (the question says so), and each try succeeds with probability $1 - P$, where $P$ is the packet error probability. The number of tries until the first success follows a *geometric distribution*, whose average is $1 / (1 - P)$.

   Step 1: Probability of success on one try $= 1 - 0.2 = 0.8$.

   Step 2: Average tries for one packet $= 1 / 0.8 = 1.25$.

   Step 3: Average tries for 100 packets $= 100 \times 1.25 = 125$.

   Why the other options are wrong:
   - **(a) 100:** this assumes no errors at all.
   - **(c) 150:** this needs 1.5 tries per packet, which happens only when $P = 1/3$.
   - **(d) 200:** this would be the answer only if $P = 0.5$.

   **Remember for the exam**
   - Average transmissions per packet $= \dfrac{1}{1 - P}$.
   - Average **retransmissions** per packet $= \dfrac{P}{1 - P}$ (here $0.25$, so 25 extra tries for 100 packets).
   - A common trap: $100 \times (1 + P) = 120$ is wrong, because a resent packet can fail again.

   </blockquote>
   </details>

11. **In a sliding window ARQ scheme, the transmitter's window size is N and the receiver's window size is M. The minimum number of distinct sequence numbers required to ensure correct operation of the ARQ scheme is** *[nipu bhai mcq 466]*  
   (a) min (M, N)  
   (b) max (M, N)  
   (c) M + N  
   (d) MN

   answer: c — M + N  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) M + N.** The sender and the receiver windows must never share a sequence number, so at least M + N different numbers are needed.

   In a *sliding window ARQ* scheme the sender may have up to **N** frames sent but not yet acknowledged, and the receiver may be waiting to accept up to **M** new frames. Think of the worst case: the receiver has received all N frames and moved its window forward by N, but all the ACKs are lost. The sender times out and resends the **old** N frames. If any old frame number also appears in the receiver's **new** window of M numbers, the receiver will wrongly accept a duplicate as new data. To stop this, the old N numbers and the new M numbers must all be different, so we need at least $N + M$ distinct sequence numbers.

   Check with known cases:
   - Go-Back-N: receiver window M = 1, so numbers needed = N + 1.
   - Selective Repeat: M = N, so numbers needed = 2N, which gives the window limit $2^{(n-1)}$.

   Why the other options are wrong:
   - **(a) min(M, N)** and **(b) max(M, N):** too few; old and new windows would overlap.
   - **(d) MN:** more than enough, but the question asks for the **minimum**.

   **Remember for the exam**
   - Minimum sequence numbers = sender window + receiver window.
   - Bits needed $= \lceil \log_2(M + N) \rceil$.
   - Stop-and-Wait: 1 + 1 = 2 numbers, so 1 bit is enough.

   </blockquote>
   </details>

## Routing Protocols (10)

1. **During IP forwarding by router, which header field is updated?** *[nipu bhai mcq clouditorg exam]*  
   (a) Repeater  
   (b) Source address  
   (c) Destination address  
   (d) Checksum

   answer: d — Checksum  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Checksum.** Each router lowers the TTL by 1, so the IP header changes, and the header checksum must be recalculated.

   When a router forwards an IPv4 packet it looks at the destination address, picks the next hop, and before sending it on it does two things to the header:
   - It reduces the **TTL** (*Time To Live*, a hop counter) by 1. If TTL becomes 0, the packet is dropped and an ICMP "Time Exceeded" message is sent back.
   - Because the header has changed, it **recomputes the header checksum**. The checksum is a 16-bit value that lets a device check whether the header got corrupted.

   TTL is not among the options, so the field that is updated here is the checksum.

   Why the other options are wrong:
   - **(a) Repeater:** this is a physical-layer device, not a header field.
   - **(b) Source address:** a normal router never changes it (only NAT does).
   - **(c) Destination address:** it stays the same from source to final host.

   **Remember for the exam**

   | IPv4 field | Changed by a normal router? |
   |---|---|
   | TTL | Yes, minus 1 at every hop |
   | Header checksum | Yes, recalculated |
   | Total length, flags, fragment offset | Yes, only if the packet is fragmented |
   | Source / destination IP | No (only NAT changes them) |

   - IPv6 has no header checksum, so its routers only lower the *Hop Limit*.

   </blockquote>
   </details>

2. **When is it prominent to use border gateway protocol?** *[nipu bhai mcq 493]*  
   (a) When AS is not aware of path selection  
   (b) When routers have less capacity  
   (c) When autonomous system is stab AS  
   (d) when autonomous system is transit AS

   answer: d — when autonomous system is transit AS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) When the autonomous system is a transit AS.** BGP is most important for an AS that carries other networks' traffic across itself.

   An *autonomous system (AS)* is a group of networks run by one organisation under one routing policy, such as an ISP or a large university. *BGP (Border Gateway Protocol)* is the routing protocol used **between** autonomous systems, so it is called an *inter-domain* or *exterior gateway* protocol. It is a *path vector* protocol: each route carries the list of ASes it passes through.

   A **transit AS** lets traffic from one AS pass through it to reach another AS. Internet service providers are transit ASes. Such an AS must learn routes from many neighbours, choose paths by policy and tell other ASes which destinations it can reach. That is exactly what BGP is built for, so BGP is essential here.

   Why the other options are wrong:
   - **(a)** BGP is a path-selection protocol; it is used *to* choose paths, not when path selection is unknown.
   - **(b)** Router capacity is not the reason for choosing BGP; BGP tables are actually very large.
   - **(c)** A **stub AS** has only one exit to the rest of the internet, so a simple default route is enough and BGP is usually not needed.

   **Remember for the exam**
   - BGP runs over **TCP port 179**. Current version: **BGP-4**.
   - eBGP: between different ASes. iBGP: between routers inside the same AS.
   - Interior protocols (inside one AS): RIP, OSPF, EIGRP, IS-IS.
   - AS types: stub (one connection), multihomed (several connections, no transit), transit (carries others' traffic).

   </blockquote>
   </details>

3. **Adaptive or dynamic directory used in packet routing changes** *[nipu bhai mcq 457]*  
   (a) Within each user session  
   (b) With each user session  
   (c) At system generation time only  
   (d) None of these

   answer: a — Within each user session  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Within each user session.** An adaptive (dynamic) routing directory is updated while a session is running, as network conditions change.

   A *routing directory* (routing table) tells a node which path to use to reach a destination. There are two kinds:
   - **Static (non-adaptive):** the table is built once, for example when the system is set up, and does not change by itself.
   - **Adaptive (dynamic):** the table changes automatically as traffic load, link failures or new routes appear. Because the network can change at any moment, the directory can change **during** a session, even between packets of the same session.

   So an adaptive directory changes *within* each user session, not only once per session.

   Why the other options are wrong:
   - **(b) With each user session:** this means the route is chosen once at the start of a session and kept fixed (session routing, as in virtual circuits). That is less dynamic than adaptive routing.
   - **(c) At system generation time only:** this describes a **static** directory.
   - **(d) None of these:** (a) is correct.

   **Remember for the exam**
   - Static routing: set by the administrator, no overhead, does not react to failures.
   - Dynamic (adaptive) routing: built by protocols such as RIP, OSPF and BGP; reacts to failures and congestion.
   - Datagram networks decide the route for **each packet**; virtual circuit networks decide it once, at **connection setup**.

   </blockquote>
   </details>

4. **The main characteristic of routing algorithm is the following:** *[nipu bhai mcq 467]*  
   (a) The algorithm should produce results in a stable manner in varying traffic conditions.  
   (b) The algorithm must be fair in selecting routes.  
   (c) The algorithm must be able to cope with changes in topology.  
   (d) All of these

   answer: d — All of these  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of these.** A good routing algorithm must be stable, fair and robust to topology changes, so all three statements are desired properties.

   A *routing algorithm* is the method a router uses to decide which output line an incoming packet should go to. Standard textbooks list the properties that a good routing algorithm should have:
   - **Correctness:** it must deliver packets to the right destination.
   - **Simplicity:** it should not need too much processing or memory.
   - **Robustness:** it must keep working when links or routers fail and the *topology* (the layout of the network) changes. This is option (c).
   - **Stability:** its results should settle down and not keep swinging back and forth when traffic changes. This is option (a).
   - **Fairness:** it should not starve some connections to favour others. This is option (b).
   - **Efficiency (optimality):** it should give low delay and high throughput.

   Since (a), (b) and (c) are each a required property, the answer is (d).

   **Remember for the exam**
   - Fairness and efficiency often **conflict**; a real algorithm finds a balance.
   - Non-adaptive (static) algorithms: shortest path (fixed), flooding.
   - Adaptive algorithms: distance vector (RIP, uses Bellman-Ford) and link state (OSPF, uses Dijkstra).
   - Flooding is very robust but creates many duplicate packets.

   </blockquote>
   </details>

5. **RIP is** *[nipu bhai mcq 468]*  
   (a) Protocol used for transmission of IP datagram across a serial line  
   (b) Resource information protocol  
   (c) Protocol used to exchange information between the routers  
   (d) Protocol used to exchanger information between the layers

   answer: c — Protocol used to exchange information between the routers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Protocol used to exchange information between the routers.** RIP (Routing Information Protocol) lets routers share their routing tables with neighbouring routers.

   RIP is one of the oldest *dynamic routing protocols*. It is a *distance vector* protocol: each router keeps a list (vector) of the distance to every network, and sends this list to its direct neighbours. Distance is measured in **hops**, which means the number of routers a packet must pass through. Each router uses the neighbours' lists to build its own best routes using the Bellman-Ford method. RIP is used inside one autonomous system, so it is an *interior gateway protocol (IGP)*.

   Why the other options are wrong:
   - **(a)** Carrying IP datagrams over a serial line is the job of **SLIP** or **PPP**.
   - **(b)** RIP stands for *Routing* Information Protocol, not "Resource Information Protocol".
   - **(d)** Layers of one host talk through *interfaces*; RIP works between routers.

   **Remember for the exam**
   - RIP sends a full table update every **30 seconds**.
   - Maximum hop count is **15**; **16 means unreachable** ("infinity").
   - RIP uses **UDP port 520** (RIPng for IPv6 uses port 521).
   - RIPv1 is *classful* and broadcasts; RIPv2 is *classless* (supports VLSM) and uses multicast 224.0.0.9.
   - Administrative distance of RIP on Cisco routers: 120.

   </blockquote>
   </details>

6. **Count to infinity is a problem associated with** *[nipu bhai mcq 473]*  
   (a) link state routing protocol  
   (b) distance vector routing protocol  
   (c) DNS while resolving host name  
   (d) TCP for congestion control

   answer: b — distance vector routing protocol  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) distance vector routing protocol.** Count to infinity is a routing loop where routers keep raising a bad route's distance step by step, and it happens in distance vector protocols such as RIP.

   In *distance vector routing* a router does not see the whole network. It only knows what its neighbours tell it ("I can reach X in d hops"). This "routing by rumour" causes trouble when a link breaks.

   ![Three routers A, B and C in a line, each link with cost 1](images/computer-networks-count-to-infinity-three-routers.jpg)
   *Figure: Three routers in a line, used to show the count-to-infinity problem. Source: GeeksforGeeks.*

   Suppose the link between A and B fails. B no longer reaches A directly, but C still advertises "A is 2 hops away from me". B believes it and sets its distance to A as 3 (via C). Then C updates to 4 (via B), B to 5, and so on:

   | Update | B's distance to A | C's distance to A |
   |---|---|---|
   | Before failure | 1 | 2 |
   | After 1st exchange | 3 | 2 |
   | After 2nd exchange | 3 | 4 |
   | After 3rd exchange | 5 | 4 |
   | ... | keeps growing | until "infinity" |

   Why the other options are wrong:
   - **(a) Link state:** every router knows the full map and runs Dijkstra, so it does not count up slowly.
   - **(c) DNS:** name resolution has no hop counting.
   - **(d) TCP congestion control:** it uses windows and slow start, not hop counts.

   **Remember for the exam**
   - In RIP, infinity = **16** hops.
   - Fixes: **split horizon** (do not send a route back to the neighbour you learned it from), **route poisoning** (advertise a dead route as 16), **poison reverse**, **hold-down timers** and **triggered updates**.
   - Good news travels fast, bad news travels slowly in distance vector routing.

   </blockquote>
   </details>

7. **Which OSPF show command describes a list of OSPF adjacencies?** *[nipu bhai mcq 490]*  
   (a) Show ip ospf interface  
   (b) Show ip ospf  
   (c) Show ip route  
   (d) Show ip ospf neighbor

   answer: d — Show ip ospf neighbor  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) show ip ospf neighbor.** This Cisco command lists every OSPF neighbour of the router and the state of each adjacency.

   *OSPF (Open Shortest Path First)* is a link state routing protocol. Before routers swap routing information they must form a *neighbour relationship* and then an *adjacency*, which means they agree to exchange their link state databases. The command `show ip ospf neighbor` shows, for each neighbour, its router ID, priority, state (for example `FULL` or `2WAY`), dead timer, IP address and the interface used. A state of **FULL** means the adjacency is complete.

   Why the other options are wrong:
   - **(a) show ip ospf interface:** shows OSPF settings per interface (area, cost, hello/dead timers, DR/BDR), not the list of adjacencies.
   - **(b) show ip ospf:** shows general OSPF process information such as router ID and SPF statistics.
   - **(c) show ip route:** shows the whole routing table; OSPF routes are marked with `O`.

   **Remember for the exam**

   | Command | Shows |
   |---|---|
   | `show ip ospf neighbor` | neighbours and adjacency states |
   | `show ip ospf interface` | per-interface OSPF details, DR/BDR |
   | `show ip ospf database` | the link state database (LSAs) |
   | `show ip protocols` | which routing protocols are running |

   - OSPF neighbour states in order: Down, Init, 2-Way, ExStart, Exchange, Loading, Full.
   - OSPF uses IP protocol number **89**, multicast 224.0.0.5 (all OSPF routers) and 224.0.0.6 (DR/BDR).

   </blockquote>
   </details>

8. **Which protocol gives a full route table update every 30 seconds?** *[nipu bhai mcq 493]*  
   (a) IEGRP  
   (b) RIP  
   (c) ICMP  
   (d) IP

   answer: b — RIP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RIP.** RIP (Routing Information Protocol) sends its complete routing table to its neighbours every 30 seconds.

   RIP is a *distance vector* routing protocol. It does not send small change messages only; by default every router *periodically* sends its **whole** routing table to its neighbours every 30 seconds, whether anything has changed or not. Neighbours use these tables to find the route with the fewest hops. This regular full update is simple but wastes bandwidth on large networks, which is one reason RIP is used only in small networks.

   Why the other options are wrong:
   - **(a) IGRP / EIGRP:** IGRP sends full updates every **90 seconds**; EIGRP sends only partial, triggered updates.
   - **(c) ICMP:** it reports errors and runs tests such as `ping`; it carries no routing tables.
   - **(d) IP:** it carries packets; it is not a routing protocol.

   **Remember for the exam**

   | RIP timer | Default value |
   |---|---|
   | Update | 30 s |
   | Invalid (timeout) | 180 s |
   | Hold-down | 180 s |
   | Flush (garbage collection) | 240 s |

   - OSPF sends updates only when something changes, plus a refresh every **30 minutes**.
   - RIP: max 15 hops, UDP port 520.

   </blockquote>
   </details>

9. **Which of the following is an advantage of the link state routing?** *[nipu bhai mcq 494]*  
   (a) Uses more memory  
   (b) Flood of advertisements  
   (c) Less routing loops  
   (d) Need for administrator

   answer: c — Less routing loops  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Less routing loops.** In link state routing every router knows the full network map, so routing loops are much less likely than in distance vector routing.

   In *link state routing* (used by OSPF and IS-IS), each router sends *link state advertisements (LSAs)* describing its own links to **all** routers in the area. This is called *flooding*. Every router therefore builds the same complete map (the link state database) and runs **Dijkstra's shortest path algorithm** on it by itself. Because no router depends on second-hand "rumours" from neighbours, the wrong beliefs that cause loops and the count-to-infinity problem rarely happen, and the network *converges* (agrees on new routes) quickly.

   Why the other options are wrong:
   - **(a) Uses more memory:** this is true, but it is a **disadvantage**; the whole map must be stored.
   - **(b) Flood of advertisements:** also true and also a **disadvantage**; flooding LSAs uses bandwidth.
   - **(d) Need for administrator:** careful design (areas, etc.) is a drawback, not an advantage.

   **Remember for the exam**

   | Feature | Distance vector | Link state |
   |---|---|---|
   | Algorithm | Bellman-Ford | Dijkstra |
   | Knowledge | neighbours only | whole topology |
   | Updates | periodic, full table | triggered, LSAs only |
   | Convergence | slow | fast |
   | Loops / count to infinity | yes | rare |
   | CPU and memory | low | high |
   | Examples | RIP, IGRP | OSPF, IS-IS |

   </blockquote>
   </details>

10. **During normal IP packet forwarding by routers which of the following packet fields are updated** *[nipu bhai mcq 468]*  
   (a) IP header source address  
   (b) IP header destination address  
   (c) IP header TTL  
   (d) IP header check sum

   answer: c, d — IP header TTL; IP header check sum  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) IP header TTL and (d) IP header checksum.** A router lowers the TTL by 1 at every hop, and because the header has changed it must also recompute the header checksum. If only one option may be marked, TTL is the field the router changes on purpose, and the checksum changes as a result.

   An IPv4 packet starts with a *header* that carries control information. When a router forwards a packet it:
   - reads the **destination address** to choose the next hop (it does not change it);
   - decrements the **TTL (Time To Live)** by 1. TTL stops a packet from looping forever. If TTL reaches 0, the packet is dropped and an ICMP "Time Exceeded" message is sent back;
   - recalculates the **header checksum**, a 16-bit value that covers the header only. Since TTL is part of the header, the old checksum is no longer valid.

   ![IPv4 datagram header showing Version, HLEN, Type of Service, Total Length, Identification, flags, Fragment Offset, TTL, Protocol, Header Checksum, Source IP and Destination IP](images/computer-networks-ipv4-datagram-header.jpg)
   *Figure: IPv4 datagram header. TTL and Header Checksum sit in the third row. Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) Source address** and **(b) destination address:** they stay the same end to end. Only a NAT device rewrites addresses, and that is not normal forwarding.

   **Remember for the exam**
   - Fields that change at a router: TTL, header checksum, and, if the packet is fragmented, total length, MF flag and fragment offset.
   - The field a normal router never changes: source address.
   - IPv4 header size: 20 bytes minimum, 60 bytes maximum.
   - IPv6 removed the header checksum to make forwarding faster; TTL became *Hop Limit*.

   </blockquote>
   </details>

## Error Detection & Correction (8)

1. **Which statement is true about error detection techniques?** *[nipu bhai mcq clouditorg exam]*  
   (a) CRC can detect and correct errors  
   (b) Error detection cannot be used on simplex links  
   (c) Hamming code can detect up to 3-bit errors  
   (d) All of these

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: none of the options is true.** Each statement (a), (b) and (c) is false, so (d) "All of these" is also wrong. The question is flawed.

   *Error detection* means finding out that bits were changed during transmission. *Error correction* means also finding **which** bits changed and fixing them. Check each statement:

   - **(a) "CRC can detect and correct errors" – false.** *CRC (Cyclic Redundancy Check)* divides the data by a fixed binary number (the *generator*) and sends the remainder with the data. If the receiver's remainder is not zero, an error happened. CRC only **detects**; the fix is to ask for the frame again (ARQ).
   - **(b) "Error detection cannot be used on simplex links" – false.** A *simplex* link sends data in one direction only. The receiver can still check a CRC or parity bit and throw away a bad frame. What a simplex link cannot do is ask for **retransmission**, because there is no return path. For that, *forward error correction (FEC)* such as Hamming code is used.
   - **(c) "Hamming code can detect up to 3-bit errors" – false.** A standard Hamming code has minimum distance $d_{min} = 3$. A code detects up to $d_{min} - 1 = 2$ bit errors and corrects up to $\lfloor (d_{min} - 1)/2 \rfloor = 1$ bit error.
   - **(d) "All of these" – false**, because (a), (b) and (c) are all false.

   **Remember for the exam**

   | Technique | Detects | Corrects |
   |---|---|---|
   | Simple parity | any odd number of bit errors | no |
   | Checksum | most errors | no |
   | CRC | all burst errors up to the generator's degree | no |
   | Hamming code ($d_{min}=3$) | 2-bit errors | 1-bit errors |
   | Extended Hamming, SECDED ($d_{min}=4$) | 2-bit errors | 1-bit errors (and tells 1 from 2) |

   - To detect $s$ errors you need $d_{min} \ge s + 1$; to correct $t$ errors you need $d_{min} \ge 2t + 1$.

   </blockquote>
   </details>

2. **Minimum number of parity bits needed in a Hamming code for 7 data bits is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 5  
   (b) 3  
   (c) 4  
   (d) 7

   answer: c — 4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 4.** The number of parity bits $r$ must satisfy $2^r \ge m + r + 1$; for $m = 7$ data bits the smallest such $r$ is 4.

   In a *Hamming code* we add *parity bits* (also called redundant bits) to the data. Together, the parity bits must be able to point to any single bit that went wrong, or say "no error". With $r$ parity bits we can make $2^r$ different patterns. We need one pattern for each of the $m + r$ bit positions plus one for "no error", so:

   $$2^r \ge m + r + 1$$

   Try values with $m = 7$:

   | r | $2^r$ | $m + r + 1$ | OK? |
   |---|---|---|---|
   | 3 | 8 | 11 | no |
   | 4 | 16 | 12 | yes |

   So 4 parity bits are needed, and the codeword has $7 + 4 = 11$ bits. The parity bits sit at positions that are powers of 2: 1, 2, 4 and 8.

   ![Table of positions 1 to 11 showing which positions each parity bit R1, R2, R4 and R8 checks](images/computer-networks-hamming-code-parity-bit-positions.png)
   *Figure: Bit positions covered by each parity bit in an 11-bit Hamming code (7 data + 4 parity). Source: GeeksforGeeks.*

   Why the other options are wrong:
   - **(a) 5:** it works, but it is not the **minimum**.
   - **(b) 3:** $2^3 = 8$ is less than $11$, so it fails the rule.
   - **(d) 7:** far more than needed.

   **Remember for the exam**
   - 4 data bits need 3 parity bits: the classic **Hamming (7,4)** code.
   - 7 data bits: 4 parity bits, (11,7) code. 11 data bits: 4 parity bits, (15,11) code. 16 data bits: 5 parity bits.
   - Parity bit $R_k$ checks every position whose binary form has that bit set, e.g. R1 checks 1, 3, 5, 7, 9, 11.

   </blockquote>
   </details>

3. **Hamming distance is** *[nipu bhai mcq 616], [nipu bhai mcq 628]*  
   (a) A theoretical way of measuring errors  
   (b) A technique for assigning codes to a se items known to occur with a given probab  
   (c) A technique for optimizing the intermediate code.  
   (d) None of the above

   answer: a — A theoretical way of measuring errors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) A theoretical way of measuring errors.** Hamming distance counts how many positions differ between two strings, so it measures how many errors turned one into the other.

   The *Hamming distance* between two strings of the same length is the number of positions where their symbols are different. For bit strings you can find it by XOR-ing them and counting the 1s. For example, `1011` and `1001` differ in one position, so their distance is 1.

   It is used in two places:
   - **Data communication:** the *minimum Hamming distance* ($d_{min}$) of a code tells how many bit errors the code can detect and correct.
   - **Compilers:** during syntax analysis, a compiler can repair a misspelled token by picking the valid word with the smallest distance, e.g. `whlie` to `while`. This is called *minimum distance error correction*.

   Why the other options are wrong:
   - **(b)** Assigning codes to items based on how often they occur is **Huffman coding**.
   - **(c)** Optimizing intermediate code is done by **code optimization** techniques such as constant folding, not by Hamming distance.
   - **(d)** (a) is correct.

   **Remember for the exam**
   - Detect up to $s$ errors: $d_{min} \ge s + 1$.
   - Correct up to $t$ errors: $d_{min} \ge 2t + 1$.
   - Hamming distance of two bit strings = number of 1s in their XOR.
   - *Hamming weight* = number of 1s in a single string.

   </blockquote>
   </details>

4. **In CRC if the data unit is 100111001 and the divisor is 1011 then what is dividend at the receiver?** *[nipu bhai mcq 452]*  
   (a) 100111001101  
   (b) 100111001011  
   (c) 100111001  
   (d) 100111001110

   answer: b — 100111001011  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) 100111001011.** The CRC remainder is 011, and the sender attaches it to the data, so the receiver gets (and divides) 100111001 followed by 011.

   *CRC (Cyclic Redundancy Check)* works like long division in binary, using XOR instead of subtraction. The divisor 1011 has 4 bits, so its degree is 3. The sender:

   Step 1: Appends 3 zeros to the data: `100111001` becomes `100111001000`.

   Step 2: Divides by `1011` using XOR. Each time the leftmost remaining bit is 1, XOR the divisor under it:

   ```text
   100111001000
   1011                 XOR at bit 1
   ------------
   001011001000
     1011               XOR at bit 3
   ------------
   000000001000
           1011         XOR at bit 9
   ------------
   000000000011   ->  remainder = 011
   ```

   Step 3: Replaces the 3 zeros with the remainder: codeword = `100111001` + `011` = `100111001011`.

   The receiver divides this whole codeword by 1011. If the remainder is 000, the frame has no detected error. So the dividend at the receiver is **100111001011**.

   Why the other options are wrong:
   - **(a) ...101** and **(d) ...110:** wrong remainders.
   - **(c) 100111001:** this is the raw data without the CRC bits.

   **Remember for the exam**
   - Append (number of divisor bits $-$ 1) zeros before dividing.
   - Remainder has (divisor bits $-$ 1) bits.
   - Receiver remainder 0 means accept; non-zero means error.
   - CRC detects all single-bit errors, all double-bit errors (with a good generator) and all burst errors of length $\le$ degree of the generator.

   </blockquote>
   </details>

5. **Error detection at the data link layer is achieved by** *[nipu bhai mcq 454]*  
   (a) Bit Stuffing  
   (b) Hamming codes  
   (c) Cyclic Redundancy Codes  
   (d) Equalization

   answer: c — Cyclic Redundancy Codes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Cyclic Redundancy Codes.** The data link layer adds a CRC field to every frame so the receiver can detect damaged frames.

   The *data link layer* (layer 2 of OSI) moves frames between two directly connected devices. At the end of each frame it adds a *trailer* called the *FCS (Frame Check Sequence)*, which holds a CRC value. The receiver recalculates the CRC; if it does not match, the frame is discarded or a retransmission is requested. Ethernet, for example, uses a 32-bit CRC (CRC-32). CRC is popular because it is cheap to compute in hardware and catches burst errors very well.

   Why the other options are wrong:
   - **(a) Bit stuffing:** used for **framing**. It inserts a 0 after five 1s so that data never looks like the flag `01111110`.
   - **(b) Hamming codes:** used for **error correction** (forward error correction), for example in ECC memory; not the usual data link detection method.
   - **(d) Equalization:** a **physical layer** technique that reduces signal distortion on the line.

   **Remember for the exam**
   - Data link layer duties: framing, MAC addressing, error control (CRC), flow control, medium access control.
   - Ethernet FCS = CRC-32 (4 bytes).
   - Error detection at layers: data link uses CRC; IP, TCP and UDP use a 16-bit checksum.
   - Framing methods: character count, byte (character) stuffing, bit stuffing.

   </blockquote>
   </details>

6. **The Hamming distance between 001111 and 010011 is** *[nipu bhai mcq 455]*  
   (a) 1  
   (b) 2  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** XOR the two strings and count the 1s: `001111` XOR `010011` = `011100`, which has three 1s.

   The *Hamming distance* between two bit strings of the same length is the number of positions where the bits differ. The easy way to find it is the XOR operation: XOR gives 1 where the bits differ and 0 where they match.

   | Position | 1 | 2 | 3 | 4 | 5 | 6 |
   |---|---|---|---|---|---|---|
   | 001111 | 0 | 0 | 1 | 1 | 1 | 1 |
   | 010011 | 0 | 1 | 0 | 0 | 1 | 1 |
   | XOR | 0 | 1 | 1 | 1 | 0 | 0 |

   The XOR result has 1s in positions 2, 3 and 4, so the distance is 3.

   Why the other options are wrong:
   - **(a) 1, (b) 2, (d) 4:** they do not match the count of differing positions.

   **Remember for the exam**
   - Hamming distance $d(x, y)$ = number of 1s in $x \oplus y$.
   - The *minimum* Hamming distance $d_{min}$ of a code is the smallest distance between any two valid codewords.
   - Detect $s$ errors: $d_{min} \ge s + 1$. Correct $t$ errors: $d_{min} \ge 2t + 1$.
   - Example: $d_{min} = 3$ detects 2 and corrects 1 error; $d_{min} = 5$ corrects 2 errors.

   </blockquote>
   </details>

7. **Minimum hamming distance method is used for connection of** *[nipu bhai mcq 614], [nipu bhai mcq 627]*  
   (a) Syntactic errors  
   (b) Semantic errors  
   (c) Algorithm errors  
   (d) Transcription errors

   answer: a — Syntactic errors  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Syntactic errors.** A compiler uses minimum Hamming distance to repair misspelled tokens, which are syntax errors. (The word "connection" in the question is a typo for "correction".)

   A *syntactic error* (syntax error) breaks the grammar rules of a programming language, for example a misspelled keyword or a missing semicolon. When the *parser* (syntax analyser) finds an unknown token, it can try *minimum distance error correction*: it picks the valid token that needs the fewest single-character changes. For example `whlie` is closest to `while`, and `itn` is closest to `int`. The number of changes needed is a distance measure in the same spirit as Hamming distance.

   Why the other options are wrong:
   - **(b) Semantic errors:** errors in meaning, such as type mismatch or using an undeclared variable. The text is spelled correctly, so distance does not help.
   - **(c) Algorithm errors:** logic mistakes in the program design; no compiler method fixes them.
   - **(d) Transcription errors:** copying mistakes made by people; the classic compiler answer for minimum distance correction is syntactic errors.

   **Remember for the exam**

   | Error type | Found in phase | Example |
   |---|---|---|
   | Lexical | lexical analysis | illegal character like `@` in a name |
   | Syntactic | syntax analysis | missing `;`, misspelled keyword |
   | Semantic | semantic analysis | type mismatch, undeclared variable |
   | Logical | not found by compiler | wrong formula |

   - Parser recovery methods: panic mode, phrase level, error productions, global correction.

   </blockquote>
   </details>

8. **A sender uses CRC for error detection. Which statement is correct?** *[nipu bhai mcq 758]*  
   (a) CRC can always correct any number of errors  
   (b) CRC is primarily an error-detection technique  
   (c) CRC is used only at the physical layer  
   (d) CRC eliminates the need for retransmission

   answer: b — CRC is primarily an error-detection technique  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) CRC is primarily an error-detection technique.** CRC tells the receiver that a frame is damaged, but it does not tell which bits are wrong, so it cannot fix them.

   *CRC (Cyclic Redundancy Check)* treats the data as one long binary number and divides it by a fixed *generator* polynomial using XOR. The remainder (the CRC bits) is sent with the data. The receiver divides the received frame by the same generator. A zero remainder means "no error found"; a non-zero remainder means "error". The receiver then drops the frame, and a protocol such as *ARQ (Automatic Repeat reQuest)* makes the sender transmit it again.

   Why the other options are wrong:
   - **(a)** CRC does not correct errors at all, let alone "any number" of them.
   - **(c)** CRC is mainly used at the **data link layer** (Ethernet's FCS), and also in storage, ZIP files and more; not only the physical layer.
   - **(d)** CRC only detects; **retransmission** is still needed to recover the data.

   **Remember for the exam**
   - Detection only: parity, checksum, CRC.
   - Detection and correction: Hamming code, Reed-Solomon, convolutional codes (used in forward error correction, FEC).
   - Common generators: CRC-8, CRC-16, CRC-CCITT, CRC-32 (Ethernet).
   - CRC catches all burst errors whose length is at most the degree of the generator.

   </blockquote>
   </details>
