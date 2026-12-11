<!-- TOC START -->
**Table of Contents** — 7 subtopics · 227 questions

- [Hardware Components & Peripherals (92)](#hardware-components--peripherals-92)
  - [Hardware Components & Peripherals (70)](#hardware-components--peripherals-70)
  - [Off-topic / Misplaced Questions (22)](#off-topic--misplaced-questions-22)
- [Software Types & Classification (48)](#software-types--classification-48)
- [Computer Fundamentals & Generations (31)](#computer-fundamentals--generations-31)
- [ICT & Emerging Technology (27)](#ict--emerging-technology-27)
- [Acronyms & Abbreviations (20)](#acronyms--abbreviations-20)
- [Keyboard Shortcuts (7)](#keyboard-shortcuts-7)
- [Number Systems & Data Representation (2)](#number-systems--data-representation-2)

<!-- TOC END -->

---

## Hardware Components & Peripherals (92)

### Hardware Components & Peripherals (70)

1. **Which component regulates the voltage supplied to computer components?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAM  
   B) SMPS  
   C) CMOS battery  
   D) Heat sink

   answer: B — SMPS  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) SMPS.** The SMPS (Switched-Mode Power Supply) is the computer's power supply unit. It changes the AC mains power from the wall into steady, *regulated* DC voltages for the parts inside.

   **Why it is right**

   Computer chips cannot use the 220 V AC that comes from the wall socket. The SMPS first converts AC into DC, then uses a fast electronic switch to keep each output at a fixed level. *Regulated* means the voltage stays almost the same even when the load changes. The main outputs are +3.3 V, +5 V and +12 V. The 3.3 V and 5 V rails feed the digital chips; the 12 V rail feeds the CPU, graphics card, fans and drive motors. An SMPS is smaller, lighter and more efficient than an old linear power supply.

   **Why the other options are wrong**

   - **A) RAM** stores running programs and data. It uses power; it does not supply it.
   - **C) CMOS battery** is a small coin cell that only keeps the clock and BIOS settings alive when the PC is off.
   - **D) Heat sink** is a metal block that removes heat from the CPU. It has nothing to do with voltage.

   **Remember for the exam**

   | Item | Fact |
   |---|---|
   | SMPS / PSU | Converts AC to regulated DC (3.3 V, 5 V, 12 V) |
   | UPS | External backup unit; gives power from a battery when mains fails |
   | Voltage stabilizer / AVR | Keeps AC input steady; does not give backup |
   | SMPS drawback | High-frequency switching creates electrical noise (EMI) |
   | ATX main connector | 24-pin (older boards: 20-pin) |

   </details>

2. **Which component maintains the system clock and BIOS/UEFI settings when a computer is powered off?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) RAM  
   B) CMOS battery  
   C) CPU cache  
   D) GPU

   answer: B — CMOS battery  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) CMOS battery.** A small coin cell on the motherboard keeps the real-time clock (RTC) running and keeps the BIOS/UEFI settings saved while the computer is switched off.

   **Why it is right**

   The BIOS settings (boot order, date, time, passwords and so on) are kept in a tiny memory called *CMOS RAM*. CMOS RAM is volatile, which means it forgets everything without power. So the motherboard has a battery, usually a **CR2032** lithium coin cell, that powers this memory and the real-time clock (the chip that counts the date and time). When the battery dies, the PC shows the wrong date and time at every start, and the BIOS settings go back to their defaults.

   **Why the other options are wrong**

   - **A) RAM** is main memory. It loses all data when power goes off and does not store BIOS settings.
   - **C) CPU cache** is very fast memory inside the processor. It is also volatile and is cleared at power-off.
   - **D) GPU** is the graphics processor. It draws images; it does not keep the clock.

   **Remember for the exam**

   - CMOS = *Complementary Metal-Oxide-Semiconductor*, the chip technology of that settings memory.
   - Usual battery: CR2032, 3 V, lasts about 3 years or more; it is not rechargeable.
   - Sign of a dead CMOS battery: wrong date/time and "CMOS checksum error" at boot.
   - Clearing CMOS (remove the battery or use the CLR_CMOS jumper) resets BIOS settings and the BIOS password.
   - The BIOS program itself is in flash ROM, so it is **not** lost when the battery dies; only the settings are.

   </details>

3. **A computer frequently restarts under heavy processing loads. Which hardware issue should be investigated first?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Faulty mouse  
   B) Overheating or insufficient power supply  
   C) Incorrect screen resolution  
   D) Corrupted browser cache

   answer: B — Overheating or insufficient power supply  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Overheating or insufficient power supply.** A restart that happens only under heavy load points to the two things that rise with load: heat and power demand.

   **Why it is right**

   When the CPU and graphics card work hard, they draw much more current and produce much more heat. Two safety reactions then cause a sudden restart or shutdown:

   - **Overheating:** if the CPU gets too hot (dust in the fan, dried thermal paste, a failed fan), it protects itself by shutting the system down.
   - **Weak power supply:** if the PSU (power supply unit) cannot give enough watts, or is old and failing, the voltage drops under load and the PC reboots.

   So a technician first checks CPU/GPU temperatures, cleans the fans and heat sink, and checks the PSU's wattage and health.

   **Why the other options are wrong**

   - **A) Faulty mouse** may stop the pointer from moving, but it cannot restart the PC.
   - **C) Incorrect screen resolution** only makes the display look wrong.
   - **D) Corrupted browser cache** is a software issue inside one program; it cannot reboot the machine.

   **Remember for the exam**

   | Symptom | First suspect |
   |---|---|
   | Restarts under heavy load | Overheating or weak PSU |
   | No power at all, no fan | PSU, power cable, power button |
   | Powers on, no display, beeps | RAM or graphics card |
   | Wrong date/time at every boot | CMOS battery |
   | Clicking noise, slow, SMART warning | Failing hard disk |

   </details>

4. **Which motherboard component manages communication between the CPU, RAM, storage, and other hardware?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Chipset  
   B) CMOS battery  
   C) Heat sink  
   D) Power connector

   answer: A — Chipset  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Chipset.** The chipset is a group of chips on the motherboard that controls the flow of data between the CPU, memory, storage and the other devices.

   **Why it is right**

   Think of the chipset as the traffic controller of the motherboard. Older PCs split it into two chips:

   - **Northbridge:** handled the fast links, such as RAM and the graphics slot.
   - **Southbridge:** handled the slower links, such as USB, SATA disks, audio and the BIOS chip.

   In modern PCs the memory controller and the main graphics link moved into the CPU itself. The rest is now one chip, which Intel calls the **PCH** (Platform Controller Hub). It still connects the CPU to storage, USB, network and other I/O.

   ![Motherboard with labelled CPU slot, RAM slots, southbridge, PCI and AGP slots, USB port and power connector](images/computer-fundamental-motherboard-parts.webp)
   *Figure: Main parts of a motherboard. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **B) CMOS battery** only keeps the clock and BIOS settings alive.
   - **C) Heat sink** only removes heat from a chip.
   - **D) Power connector** only brings power from the PSU to the board.

   **Remember for the exam**

   - Northbridge = fast devices (RAM, graphics); Southbridge = slow I/O (USB, SATA, audio, BIOS).
   - Intel PCH and AMD's "FCH" are today's single-chip chipsets.
   - The chipset decides which CPUs, RAM types and how many USB/SATA ports a board supports.
   - Motherboard = main circuit board; it holds the CPU socket, RAM slots, chipset, expansion slots and BIOS chip.

   </details>

5. **How many pins does a standard desktop DDR4 DIMM module have?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) 184 pins  
   B) 240 pins  
   C) 260 pins  
   D) 288 pins

   answer: D — 288 pins  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 288 pins.** A standard desktop DDR4 DIMM has 288 pins (contacts) along its edge.

   **Why it is right**

   *DIMM* (Dual In-line Memory Module) is the long RAM stick used in desktop PCs. Every RAM generation has its own pin count and its own notch position, so a module cannot be put into the wrong slot by mistake. DDR4 desktop modules have 288 pins and run at 1.2 V. Laptops use the shorter *SO-DIMM* (Small Outline DIMM), which for DDR4 has 260 pins.

   **Why the other options are wrong**

   - **A) 184 pins** is the pin count of a desktop DDR (DDR1) DIMM.
   - **B) 240 pins** is the pin count of desktop DDR2 and DDR3 DIMMs.
   - **C) 260 pins** is the DDR4 **laptop** SO-DIMM, not the desktop DIMM.

   **Remember for the exam**

   | Type | Desktop DIMM pins | Laptop SO-DIMM pins | Voltage |
   |---|---|---|---|
   | SDR SDRAM | 168 | 144 | 3.3 V |
   | DDR | 184 | 200 | 2.5 V |
   | DDR2 | 240 | 200 | 1.8 V |
   | DDR3 | 240 | 204 | 1.5 V |
   | DDR4 | 288 | 260 | 1.2 V |
   | DDR5 | 288 | 262 | 1.1 V |

   DDR3 and DDR4 notches are in different places, so the sticks are not interchangeable.

   </details>

6. **When testing an ATX power supply, what is the standard DC voltage on the yellow wire?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) +3.3 V  
   B) +5 V  
   C) +12 V  
   D) −12 V

   answer: C — +12 V  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) +12 V.** In an ATX power supply the yellow wires carry +12 V.

   **Why it is right**

   ATX is the standard shape and wiring for desktop motherboards and power supplies. The wires are colour-coded so a technician can test them with a multimeter. The +12 V (yellow) rail is the strongest rail. It feeds the CPU voltage regulator, the graphics card, fans and drive motors. The voltages must stay within about ±5% of their correct value.

   **Why the other options are wrong**

   - **A) +3.3 V** is carried by the **orange** wires.
   - **B) +5 V** is carried by the **red** wires.
   - **D) −12 V** is carried by the **blue** wire.

   **Remember for the exam**

   | Wire colour | Signal |
   |---|---|
   | Yellow | +12 V |
   | Red | +5 V |
   | Orange | +3.3 V |
   | Black | Ground (0 V) |
   | Blue | −12 V |
   | Purple | +5 V standby (5VSB) |
   | Green | PS_ON (short to ground to turn the PSU on) |
   | Grey | Power Good (PWR_OK) |

   - ATX main connector: 24 pins; extra CPU connector: 4 or 8 pins (12 V).
   - The "paper-clip test" joins green to a black wire to start a PSU outside a PC.

   </details>

7. **A laser printer produces pages where toner smears when touched. Which component has likely failed?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Drum unit  
   B) Fuser assembly  
   C) Pickup roller  
   D) Toner cartridge wiper blade

   answer: B — Fuser assembly  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Fuser assembly.** The fuser melts the toner and presses it into the paper. If it fails, the toner just sits on top of the page and smears when touched.

   **Why it is right**

   Toner is a fine plastic powder. After it is moved onto the paper, it is only held there loosely. The page then passes between two rollers in the fuser: a hot roller and a pressure roller. Heat melts the plastic and pressure pushes it into the paper fibres, so the print becomes permanent. A fuser that is not heating enough (worn heating element, bad thermistor, worn roller) leaves loose toner that rubs off with a finger.

   **Why the other options are wrong**

   - **A) Drum unit** builds the image. A bad drum gives repeated marks, lines or faded spots, not loose toner.
   - **C) Pickup roller** pulls paper from the tray. A bad one causes paper jams or no paper feed.
   - **D) Wiper (cleaning) blade** scrapes leftover toner off the drum. A bad blade causes streaks or ghost images.

   **Remember for the exam**

   Laser printing steps, in order:

   - Processing (page turned into a bitmap in printer memory)
   - Charging (drum gets a uniform negative charge)
   - Exposing / writing (laser draws the image on the drum)
   - Developing (toner sticks to the drawn areas)
   - Transferring (toner moves from drum to paper)
   - Fusing (heat + pressure bond toner to paper)
   - Cleaning (blade removes leftover toner)

   Laser = toner, non-impact. Inkjet = liquid ink. Dot matrix = impact with ribbon. Thermal = heat on special paper.

   </details>

8. **What is the primary purpose of preventive maintenance?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Increase user accounts  
   B) Reduce hardware failures  
   C) Increase storage usage  
   D) Replace operating systems

   answer: B — Reduce hardware failures  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Reduce hardware failures.** Preventive maintenance means checking and servicing equipment on a schedule, so small problems are fixed before they become breakdowns.

   **Why it is right**

   In preventive maintenance you do not wait for a machine to break. You inspect, clean and service it at regular times. For a computer this means removing dust from fans and heat sinks, checking cables and connectors, checking disk health (SMART), updating drivers and firmware, and replacing worn parts such as old batteries or fans. The result is fewer unexpected failures, less downtime and a longer equipment life.

   **Why the other options are wrong**

   - **A) Increase user accounts** is an administration task, not maintenance.
   - **C) Increase storage usage** is not a goal of maintenance at all.
   - **D) Replace operating systems** is an upgrade or reinstall, not routine preventive care.

   **Remember for the exam**

   | Type | When work is done |
   |---|---|
   | Preventive | On a fixed schedule, before failure |
   | Corrective / breakdown (reactive) | After something fails |
   | Predictive | When sensor data or trends show failure is coming |

   - Corrective (breakdown) maintenance is usually the most costly, because of downtime.
   - Common PC preventive tasks: dust cleaning, thermal paste renewal, backup, antivirus and OS updates, UPS battery check.

   </details>

9. **A computer powers on, but there is no display and POST fails. Which listed component is a likely cause?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Printer  
   B) Mouse  
   C) RAM  
   D) Speaker

   answer: C — RAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) RAM.** Among the listed parts, only RAM is checked during POST, and faulty or loose RAM is one of the most common reasons for "power on, no display".

   **Why it is right**

   *POST* (Power-On Self-Test) is the first check the BIOS runs when you switch on a PC. It tests the CPU, the RAM, the graphics adapter and other core parts. If the RAM is missing, badly seated or faulty, POST stops before it can show anything on screen. Usually the PC gives a beep code instead (for example, a long continuous beep on many boards). The usual fix is to remove the RAM stick, clean its contacts and seat it again, or test with another stick. The motherboard, CPU, graphics card or PSU can also cause this, so diagnosis is still needed.

   **Why the other options are wrong**

   - **A) Printer**, **B) Mouse** and **D) Speaker** are external peripherals. POST does not need them, so they cannot stop the screen from showing.

   **Remember for the exam**

   - POST is run by the BIOS/UEFI firmware, before the operating system loads.
   - One short beep = POST passed (on most BIOSes).
   - Continuous or repeated beeps = memory problem on many boards.
   - One long + two short beeps = video card problem (original IBM / CompTIA A+).
   - No beep and no fan = check power supply first.

   </details>

10. **What is the primary advantage of hot-swappable server drives?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Increased CPU speed  
   B) Drive replacement without shutting down  
   C) Automatic encryption  
   D) Reduced RAM usage

   answer: B — Drive replacement without shutting down  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Drive replacement without shutting down.** A hot-swappable drive can be pulled out and replaced while the server keeps running.

   **Why it is right**

   *Hot swapping* means removing or adding a part while the system is powered on and working. Servers use it so that a failed disk can be changed without stopping services, which means **no downtime**. It needs support from the hardware (a hot-swap drive bay and backplane, and an interface such as SATA or SAS) and usually a RAID array, so the data is still safe and available while one disk is missing. After the new disk goes in, the RAID controller rebuilds the data onto it.

   **Why the other options are wrong**

   - **A) Increased CPU speed** — hot swap does not change processing speed.
   - **C) Automatic encryption** — encryption is a separate feature (for example self-encrypting drives).
   - **D) Reduced RAM usage** — drive bays have nothing to do with memory use.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Hot swap | Remove or replace a part while the system runs |
   | Hot plug | Add a part while the system runs (e.g. USB device) |
   | Cold swap | System must be powered off first (e.g. desktop CPU, RAM) |
   | Hot spare | Extra disk already installed that takes over automatically |

   - Hot-swappable examples: USB, SATA/SAS drives in server bays, redundant power supplies.

   </details>

11. **What does SMART primarily monitor in storage devices?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Network speed  
   B) CPU utilization  
   C) Storage health indicators  
   D) RAM capacity

   answer: C — Storage health indicators  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Storage health indicators.** SMART is a self-check system built into hard disks and SSDs that watches the drive's health and warns before it fails.

   **Why it is right**

   *SMART* stands for **Self-Monitoring, Analysis and Reporting Technology**. The drive keeps counters called *attributes*, and compares them with safe limits set by the maker. If a value crosses its limit, the drive reports "failure predicted", so you can back up and replace it in time. Common attributes are:

   - Reallocated sectors count (bad sectors moved to spare space)
   - Current pending sectors and uncorrectable errors
   - Temperature
   - Power-on hours and power cycle count
   - For SSDs: wear level, program/erase failures, percentage used

   **Why the other options are wrong**

   - **A) Network speed** is measured by network tools, not by the drive.
   - **B) CPU utilization** is shown by Task Manager or `top`.
   - **D) RAM capacity** is reported by the BIOS/OS, not by SMART.

   **Remember for the exam**

   - SMART works in both HDDs and SSDs (NVMe drives have their own SMART/health log).
   - Tools that read SMART: `smartctl` (smartmontools), CrystalDiskInfo.
   - SMART is predictive: it warns, but it cannot catch every sudden failure.
   - A rising reallocated-sector count is the classic early sign of a dying hard disk.

   </details>

12. **Which one is an example of primary memory?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) HDD  
    খ) SSD  
    গ) RAM  
    ঘ) DVD

   answer: গ — RAM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) RAM.** RAM (Random Access Memory) is primary memory, also called main memory. The CPU reads and writes it directly.

   **Why it is right**

   *Primary memory* is the memory the CPU can use directly while a program runs. It is fast but small, and RAM loses its data when power goes off. *Secondary memory* (storage) keeps data permanently, but it is slower and the CPU cannot use it directly; data must first be loaded into RAM. Primary memory includes RAM and ROM (and cache, if counted). HDD, SSD and DVD are all secondary storage.

   ![Memory hierarchy pyramid from CPU registers at the top through cache, main memory, magnetic disk and optical disk to magnetic tape at the bottom](images/microprocessor-and-computer-architecture-memory-hierarchy-pyramid.webp)
   *Figure: Memory hierarchy — faster and costlier at the top, larger and slower at the bottom. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(ক) HDD** — magnetic hard disk; secondary storage.
   - **(খ) SSD** — flash-based drive; fast, but still secondary storage.
   - **(ঘ) DVD** — optical disc; secondary storage.

   **Remember for the exam**

   | Memory | Primary / Secondary | Volatile? |
   |---|---|---|
   | Registers, cache | Primary (inside / near CPU) | Yes |
   | RAM (DRAM) | Primary | Yes |
   | ROM | Primary | No |
   | HDD, SSD, pen drive | Secondary | No |
   | CD, DVD, Blu-ray | Secondary (optical) | No |
   | Magnetic tape | Secondary (sequential access) | No |

   - Speed order: register > cache > RAM > SSD > HDD > optical > tape.

   </details>

13. **What type of memory is RAM?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Permanent  
    খ) External  
    গ) Volatile  
    ঘ) Optical

   answer: গ — Volatile  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Volatile.** RAM is volatile memory: it loses everything stored in it as soon as the power is cut.

   **Why it is right**

   *Volatile* means "needs power to keep data". RAM stores each bit as an electric charge (DRAM) or in a small circuit (SRAM). Both need continuous power. That is why unsaved work is lost when the electricity fails, and why programs must be saved to a disk.

   **Why the other options are wrong**

   - **(ক) Permanent** — wrong, RAM is temporary. ROM, HDD and SSD are permanent (non-volatile).
   - **(খ) External** — RAM is internal memory on the motherboard, not an external device.
   - **(ঘ) Optical** — optical storage uses a laser (CD, DVD, Blu-ray). RAM is a semiconductor memory.

   **Remember for the exam**

   | Type | Volatile? | Notes |
   |---|---|---|
   | DRAM | Yes | Main memory; needs refreshing; 1 transistor + 1 capacitor per bit |
   | SRAM | Yes | Cache memory; faster, costlier; no refresh |
   | ROM / PROM / EPROM / EEPROM | No | Holds firmware |
   | Flash (SSD, pen drive) | No | A type of EEPROM |

   - RAM = read/write, random access, temporary. ROM = mostly read-only, permanent.

   </details>

14. **Which type of printer is most commonly used at bank cash counters to print multi-part deposit slips or carbon-copy receipts?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) Laser Printer  
   (b) Inkjet Printer  
   (c) Dot Matrix Printer  
   (d) Thermal Printer

   answer: c — Dot Matrix Printer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Dot Matrix Printer.** A dot matrix printer is an *impact* printer: its pins physically strike the paper, so the force goes through several layers and prints carbon copies at once.

   **Why it is right**

   A dot matrix printer has a print head with a column of small pins (usually 9 or 24). The pins hit an inked ribbon against the paper and form each character from dots. Because it uses real force, the impact also marks the carbon or carbonless sheets under the top page. This is why banks, post offices and shops use it for multi-part deposit slips, passbooks, invoices and continuous forms. It is slow and noisy, but cheap to run.

   **Why the other options are wrong**

   - **(a) Laser Printer** — non-impact; it fuses toner onto one sheet, so it cannot make carbon copies.
   - **(b) Inkjet Printer** — non-impact; it sprays ink droplets on one sheet only.
   - **(d) Thermal Printer** — non-impact; it uses heat on special heat-sensitive paper (ATM and POS receipts), with no pressure to make copies.

   **Remember for the exam**

   | Printer | Impact? | Prints with | Typical use |
   |---|---|---|---|
   | Dot matrix | Yes | Pins + ribbon | Multi-part forms, passbooks |
   | Daisy wheel | Yes | Character wheel | Letter-quality text (old) |
   | Line printer | Yes | Drum / chain | High-volume printouts |
   | Laser | No | Toner + laser + fuser | Office documents |
   | Inkjet | No | Liquid ink droplets | Photos, home use |
   | Thermal | No | Heat on thermal paper | POS / ATM receipts, labels |

   - Dot matrix speed is measured in CPS (characters per second); laser in PPM (pages per minute).

   </details>

15. **Which printer technology produces high-quality prints using toner?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) Inkjet Printer  
   (b) Dot Matrix Printer  
   (c) Laser Printer  
   (d) Thermal Printer

   answer: c — Laser Printer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Laser Printer.** A laser printer prints with **toner**, a fine dry plastic powder, and gives sharp, high-quality pages at high speed.

   **Why it is right**

   Inside a laser printer, a laser beam "draws" the page on a charged drum. Toner powder sticks only to the drawn parts. The drum rolls the toner onto the paper, and the **fuser** (a hot roller plus a pressure roller) melts the toner into the paper. Because the laser spot is very small, the text is crisp, so laser printers are the standard choice for office documents.

   **Why the other options are wrong**

   - **(a) Inkjet Printer** — sprays tiny drops of liquid ink, not toner. Good for colour photos.
   - **(b) Dot Matrix Printer** — pins strike an ink ribbon; low print quality.
   - **(d) Thermal Printer** — uses heat on heat-sensitive paper; no ink or toner at all.

   **Remember for the exam**

   - Laser printer consumables: toner cartridge, drum (imaging) unit, fuser.
   - Photocopiers use the same method (electrophotography / xerography).
   - Laser and inkjet are **non-impact** printers; dot matrix and daisy wheel are **impact** printers.
   - Print resolution is measured in DPI (dots per inch); speed of page printers in PPM (pages per minute).
   - Toner smears on the page = fuser problem; repeated marks down the page = drum problem.

   </details>

16. **Which of the following devices is NOT a computer peripheral?** *[Officer (IT) 2026 nipu bhai mcq 245], [Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) Keyboard  
   (b) Mouse  
   (c) CPU  
   (d) Printer

   answer: c — CPU  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) CPU.** The CPU is the core of the computer itself, so it is not a peripheral. A *peripheral* is an extra device connected to the computer to give input, show output or store data.

   **Why it is right**

   A computer system has a central part (the CPU and main memory, inside the system unit) and **peripheral devices** around it. Peripherals are added to the core to let it talk to the outside world. Without peripherals the computer still exists, but without the CPU there is no computer at all. So the CPU — the "brain" that executes instructions with its ALU and control unit — is never counted as a peripheral.

   **Why the other options are wrong**

   - **(a) Keyboard** — an input peripheral.
   - **(b) Mouse** — an input (pointing) peripheral.
   - **(d) Printer** — an output peripheral.

   **Remember for the exam**

   | Category | Examples |
   |---|---|
   | Input peripherals | Keyboard, mouse, scanner, joystick, microphone, webcam, light pen |
   | Output peripherals | Monitor, printer, speaker, projector, plotter |
   | Input + output | Touchscreen, modem, network card, headset with mic |
   | Storage peripherals | External HDD, pen drive, DVD drive |
   | Not peripherals | CPU, main memory (RAM), motherboard |

   - CPU = ALU + CU (control unit) + registers.

   </details>

17. **Which camera is most commonly installed inside banks and offices?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 811]*  
   (a) Bullet Camera  
   (b) Action Camera  
   (c) Thermal Camera  
   (d) Dome Camera

   answer: d — Dome Camera  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Dome Camera.** Dome cameras are the usual choice for indoor surveillance in banks and offices because they are compact, discreet, cover a wide area and are hard to tamper with.

   **Why it is right**

   A dome camera sits inside a round, tinted dome that is fixed to the ceiling. People cannot easily see which way the lens points, so the camera deters wrongdoing without being obvious. The dome also protects the lens from being knocked or turned (many are vandal-resistant), and its wide view can cover a whole lobby, teller area or corridor. It also looks neat indoors.

   **Why the other options are wrong**

   - **(a) Bullet Camera** — long, tube-shaped and easy to see; mostly used outdoors and for long-range views such as gates, car parks and boundaries.
   - **(b) Action Camera** — a small personal camera (e.g. GoPro) for sports and travel, not fixed surveillance.
   - **(c) Thermal Camera** — sees heat, not normal images; used for perimeter security, firefighting and fever screening. Too costly and not suited to identify faces at a counter.

   **Remember for the exam**

   | Camera | Best use |
   |---|---|
   | Dome | Indoor ceilings: banks, offices, shops |
   | Bullet | Outdoor, long range, visible deterrent |
   | PTZ (Pan-Tilt-Zoom) | Large areas, operator can move and zoom |
   | IP camera | Sends video over a network (to an NVR) |
   | Analog CCTV camera | Sends video over coaxial cable (to a DVR) |

   - CCTV = Closed-Circuit Television. DVR records analog cameras; NVR records IP cameras.

   </details>

18. **Raspberry Pi is best described as a:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Microprocessor only  
   (b) Network Switch  
   (c) Sensor Module  
   (d) Single-Board Computer

   answer: d — Single-Board Computer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Single-Board Computer.** A Raspberry Pi is a complete small computer built on one circuit board.

   **Why it is right**

   A *single-board computer* (SBC) puts everything a computer needs on one board: processor, RAM, input/output ports and storage interface. The Raspberry Pi, made by the Raspberry Pi Foundation (UK, first model in 2012), uses an ARM-based Broadcom *system-on-chip* (SoC — CPU, GPU and other parts in one chip). It has USB ports, HDMI, Ethernet/Wi-Fi, a microSD card slot for storage, and a 40-pin **GPIO** header (General-Purpose Input/Output pins) to connect sensors, LEDs and motors. It runs a full operating system such as Raspberry Pi OS (based on Debian Linux).

   **Why the other options are wrong**

   - **(a) Microprocessor only** — a microprocessor is just the CPU chip. The Pi has the CPU plus memory, ports and storage.
   - **(b) Network Switch** — a switch forwards network frames between devices; the Pi is a general computer.
   - **(c) Sensor Module** — a sensor only measures something (heat, light). The Pi reads sensors; it is not one.

   **Remember for the exam**

   | Board | Type | Runs an OS? |
   |---|---|---|
   | Raspberry Pi | Single-board computer (ARM) | Yes (Linux) |
   | Arduino Uno | Microcontroller board (ATmega328P) | No, runs one sketch |
   | Raspberry Pi Pico | Microcontroller board (RP2040) | No |

   - Microcontroller = CPU + RAM + ROM + I/O on one chip; microprocessor = CPU only.

   </details>

19. **In a CPU, which of the following is a special register that contains the address of the next instruction to be fetched? [ CPU-তে কোনটি এমন একটি বিশেষ রেজিস্টার যা পরবর্তী যে instructionটি fetch করা হবে তার ঠিকানা (address) সংরক্ষণ করে?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 213]]*  
   (a) Instruction Register  
   (b) Program Counter  
   (c) Index Register  
   (d) General Purpose Register

   answer: b — Program Counter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Program Counter.** The Program Counter (PC) holds the memory address of the **next** instruction the CPU will fetch.

   **Why it is right**

   The CPU runs a program in the *fetch–decode–execute* cycle. At the start of each cycle, the address in the PC is copied into the MAR (Memory Address Register), the instruction at that address is read from memory, and it is placed in the Instruction Register. Right after the fetch, the PC is increased to point to the next instruction. A jump, branch or function call changes the PC to a new address. In Intel 8086 the PC is called the **IP** (Instruction Pointer).

   ![CPU block diagram showing ALU, PC, IR, MAR, MDR, control unit, accumulator and general purpose registers connected to memory and I/O through buses](images/microprocessor-and-computer-architecture-von-neumann-cpu-registers-memory.webp)
   *Figure: Registers inside the CPU and their link to memory. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) Instruction Register** — holds the instruction **currently** being decoded/executed, not the next address.
   - **(c) Index Register** — holds an offset used to calculate addresses of array elements (indexed addressing).
   - **(d) General Purpose Register** — holds temporary data or results during calculations.

   **Remember for the exam**

   | Register | Holds |
   |---|---|
   | PC (Program Counter) | Address of next instruction |
   | IR (Instruction Register) | Current instruction |
   | MAR | Address of memory location to read/write |
   | MDR / MBR | Data being read from or written to memory |
   | Accumulator (AC) | Result of ALU operations |
   | SP (Stack Pointer) | Address of top of stack |
   | Flag / Status register | Condition bits: zero, carry, sign, overflow |

   </details>

20. **Out of all the following, which one isn’t a form of memory?[ নিচের কোনটি মেমোরির একটি রূপ নয়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 501]]*  
   (a) Translation lookaside buffer  
   (b) instruction opcode  
   (c) Instruction cache  
   (d) Instruction Register

   answer: b — instruction opcode  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) instruction opcode.** An opcode is not a storage place. It is a **field inside an instruction** that tells the CPU which operation to do.

   **Why it is right**

   A machine instruction is usually split into parts: the *opcode* (operation code, e.g. ADD, LOAD, JUMP) and the *operands* (the data or addresses it works on). So the opcode is a piece of information, a bit pattern, not a device that stores data. All the other three choices are real storage inside the processor, so they are forms of memory.

   **Why the other options are wrong**

   - **(a) Translation lookaside buffer (TLB)** — a small, fast cache that stores recent virtual-to-physical address translations (page table entries). It is memory.
   - **(c) Instruction cache** — a fast cache (SRAM) that stores recently used instructions near the CPU. It is memory.
   - **(d) Instruction Register** — a register that stores the instruction being executed. Registers are the fastest memory.

   **Remember for the exam**

   - Instruction format: `Opcode | Operand(s)`; the opcode says *what* to do, the operand says *on what*.
   - TLB hit → address found fast; TLB miss → CPU walks the page table in main memory.
   - Level 1 cache is often split into an **instruction cache** and a **data cache** (Harvard style).
   - Memory inside the CPU: registers, caches, TLB. Outside: RAM, ROM, disk.
   - This question is from GATE CS 2002.

   </details>

21. **c) তিনটি Optical Storage এর নাম লিখুন** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 450]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** Three optical storage media are **CD (Compact Disc)**, **DVD (Digital Versatile Disc)** and **Blu-ray Disc (BD)**.

   **Why these are optical**

   *Optical storage* stores data as tiny marks on a spinning disc and reads them with a **laser**. On a pressed disc the data is a spiral track of *pits* (small hollows) and *lands* (flat areas). The laser light reflects differently from pits and lands, and the drive turns this change into 0s and 1s. Recordable discs (CD-R, DVD-R) have a dye layer that a stronger laser "burns" to copy the same effect. A shorter laser wavelength makes a smaller spot, so pits can be packed closer and the disc holds more data. That is why Blu-ray holds far more than a CD.

   **Remember for the exam**

   | Disc | Laser | Wavelength | Capacity (single layer) |
   |---|---|---|---|
   | CD | Infrared | 780 nm | about 700 MB (80 min audio) |
   | DVD | Red | 650 nm | 4.7 GB (dual layer 8.5 GB) |
   | Blu-ray | Blue-violet | 405 nm | 25 GB (dual layer 50 GB) |

   - CD-ROM = read only; CD-R = write once; CD-RW = rewritable.
   - Optical discs are non-volatile, secondary storage.
   - Not optical: HDD and floppy (magnetic), SSD and pen drive (flash/semiconductor).

   </details>

22. **মাদার বোর্ডে কোনটি 'বিদ্যুৎ নিয়ন্ত্রণ' করে?** *[Bankers' Selection Committee Secretariat Post: Senior Office (ICT); Date: 17 May, 2024 Exam Taker: ANZA; Post: 156, MCQ [compact it 404]]*  
   ক. BIOS  
   খ. UPS  
   গ. CPU  
   ঘ. MPSU

   answer: ঘ — MPSU  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) MPSU.** The power supply unit is the part that regulates and supplies power to the motherboard. "MPSU" here most likely means the (motherboard) power supply unit, i.e. the SMPS/PSU.

   **Why it is right**

   The PSU (power supply unit), which in a PC is an SMPS (Switched-Mode Power Supply), takes AC power from the wall and gives the motherboard steady DC voltages: +3.3 V, +5 V and +12 V. It connects to the board through the 24-pin ATX connector and the 4/8-pin CPU connector. On the board, small voltage regulator circuits (VRMs) then lower the 12 V to the exact voltage the CPU needs. So power control is the job of the power supply side, which is what option (ঘ) points to. The term "MPSU" is unusual and is probably a misprint of SMPS or PSU.

   **Why the other options are wrong**

   - **(ক) BIOS** — firmware (a program in a ROM/flash chip) that starts the hardware; it does not supply power.
   - **(খ) UPS** — Uninterruptible Power Supply; an external box that gives backup power during a power cut. It is not part of the motherboard.
   - **(গ) CPU** — the processor; it uses power but does not control the power supply.

   **Remember for the exam**

   | Device | Job |
   |---|---|
   | SMPS / PSU | AC → regulated DC for the motherboard and drives |
   | VRM (on motherboard) | Steps 12 V down to CPU core voltage |
   | UPS | Battery backup during power failure |
   | Voltage stabilizer / AVR | Keeps AC input voltage steady |
   | CMOS battery | Keeps clock and BIOS settings when PC is off |

   </details>

23. **Write the name of the 8086 block diagram in following table.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 382]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** The 8086 block diagram has two main units: the **Bus Interface Unit (BIU)** and the **Execution Unit (EU)**.

   **How the two units work**

   The Intel 8086 is a 16-bit microprocessor with a 20-bit address bus, so it can address 1 MB of memory. It splits its work into two units that run at the same time. This overlap is called *pipelining*: while the EU executes one instruction, the BIU already fetches the next bytes.

   - **BIU (Bus Interface Unit)** — talks to memory and I/O. It fetches instruction bytes, reads/writes data and makes the 20-bit physical address. It holds:
     - Segment registers: CS, DS, SS, ES (16-bit each)
     - Instruction Pointer (IP)
     - Address adder (Σ): physical address = segment × 10H + offset
     - 6-byte instruction (prefetch) queue
   - **EU (Execution Unit)** — decodes and executes instructions. It holds:
     - 16-bit ALU
     - Control unit / instruction decoder
     - General purpose registers: AX, BX, CX, DX (each splits into 8-bit halves, e.g. AH and AL)
     - Pointer and index registers: SP, BP, SI, DI
     - Flag register

   ![Block diagram of the 8086 microprocessor showing the BIU with segment registers, IP, address adder and 6-byte queue, and the EU with general purpose registers, ALU, control unit and flags](images/microprocessor-and-computer-architecture-8086-block-diagram-biu-eu.jpg)
   *Figure: 8086 block diagram split into BIU and EU. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Item | Value |
   |---|---|
   | Data bus / ALU | 16-bit |
   | Address bus | 20-bit (1 MB memory) |
   | Instruction queue | 6 bytes (8088 has 4 bytes) |
   | Flags | 9 in total: 6 status (CF, PF, AF, ZF, SF, OF) + 3 control (TF, IF, DF) |
   | Example | CS = 1000H, IP = 0020H → physical address 10020H |

   </details>

24. **Which of the following is a non-volatile memory? [ নিচের কোনটি নন-ভোলাটাইল (Non-volatile) মেমোরি? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 350]]*  
   (a) RAM  
   (b) Cache  
   (c) ROM  
   (d) Register

   answer: c — ROM  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) ROM.** ROM (Read-Only Memory) is non-volatile: it keeps its contents even when the power is switched off.

   **Why it is right**

   *Non-volatile* memory does not need power to hold data. ROM is written once at the factory (or by special programming) and is mainly read afterwards. That is why it stores firmware such as the BIOS/boot program, which must be there the moment the computer is switched on. Modern "ROM" is usually flash memory (a kind of EEPROM), so it can be updated, but it is still non-volatile.

   ![RAM modules labelled temporary and volatile beside a ROM chip labelled permanent and non-volatile](images/computer-fundamental-ram-vs-rom.webp)
   *Figure: RAM is temporary and volatile; ROM is permanent and non-volatile. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(a) RAM** — main memory; loses all data at power-off.
   - **(b) Cache** — fast SRAM near the CPU; volatile.
   - **(d) Register** — tiny storage inside the CPU; volatile.

   **Remember for the exam**

   | ROM type | How it is written | Erased by |
   |---|---|---|
   | Mask ROM | At the factory | Cannot erase |
   | PROM | Once, by the user | Cannot erase |
   | EPROM | By programmer | Ultraviolet (UV) light |
   | EEPROM | Electrically | Electric signal, byte by byte |
   | Flash | Electrically | Electric signal, block by block |

   - Other non-volatile storage: HDD, SSD, pen drive, CD/DVD, magnetic tape.

   </details>

25. **The Expansion cards are inserted into ______ in a computer.** *[Pubali Bank Limited Hardware Engineer 18.03.2023 compact it 41 (ET: N/A)]*  
   (a) Slots of CPU  
   (b) Hard Disk of CPU  
   (c) Peripheral Devices  
   (d) None of above

   answer: a — Slots of CPU  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Slots of CPU.** Expansion cards are pushed into the **expansion slots** on the motherboard. In this question "CPU" means the system unit (the computer box), not the processor chip.

   **Why it is right**

   An *expansion card* is a small circuit board that adds a new feature to a computer, such as a better graphics card, a network card or a sound card. It fits into a long connector on the motherboard called an *expansion slot* (or bus slot). The slot connects the card to the system's bus, so the CPU can talk to it. Many people loosely call the whole cabinet the "CPU", which is the meaning used in this option.

   ![Motherboard with labelled PCI slot, AGP slot, RAM slots, CPU slot, southbridge and power connector](images/computer-fundamental-motherboard-parts.webp)
   *Figure: Expansion slots (PCI, AGP) on a motherboard. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - **(b) Hard Disk of CPU** — a hard disk stores data; nothing plugs into it.
   - **(c) Peripheral Devices** — peripherals are outside devices (keyboard, printer); cards go inside the box.
   - **(d) None of above** — wrong, because option (a) describes the expansion slots.

   **Remember for the exam**

   | Slot | Year | Note |
   |---|---|---|
   | ISA | 1981 | Oldest PC slot |
   | PCI | 1991 | Replaced ISA |
   | AGP | 1997 | Only for graphics cards |
   | PCI Express (PCIe) | 2004 | Replaced PCI and AGP; x1, x4, x8, x16 lanes |

   - Common cards: graphics (VGA) card, network interface card (NIC), sound card, RAID card.

   </details>

26. **কোনটি আউটপুট ডিভাইস?** *[BPSC Instructor 31.10.2022 compact it 69 (ET: N/A)]*  
   (ক) মাউস  
   (খ) প্রিন্টার  
   (গ) কি বোর্ড  
   (ঘ) স্ক্যানার  
   **উত্তর: খ**

   answer: খ — প্রিন্টার  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Printer.** A printer is an output device: it takes data from the computer and puts it on paper.

   **Why it is right**

   An *input device* sends data **into** the computer. An *output device* takes the processed result **out** of the computer in a form people can use. A printer turns digital data into a printed page, called *hard copy*. A monitor shows the result on screen, called *soft copy*.

   **Why the other options are wrong**

   - **(ক) Mouse** — input; it sends pointer movement and clicks.
   - **(গ) Keyboard** — input; it sends key presses.
   - **(ঘ) Scanner** — input; it reads a paper page and sends its image into the computer.

   **Remember for the exam**

   | Input devices | Output devices | Both input and output |
   |---|---|---|
   | Keyboard, mouse | Monitor, printer | Touchscreen |
   | Scanner, joystick | Speaker, projector | Modem, network card |
   | Microphone, webcam | Plotter, headphone | Headset with mic |
   | OCR, OMR, MICR, barcode reader | | |

   - Printer output = hard copy; monitor output = soft copy.
   - Plotter = output device for large engineering drawings.
   - MICR is used by banks to read cheques.

   </details>

27. **Which technology is used in Compact Disk (CD)?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) Mechanical  
   (খ) Laser  
   (গ) Electrical  
   (ঘ) Electro magnetic

   answer: খ — Laser  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Laser.** A CD is read (and written) with a laser beam, so it is an **optical** storage device.

   **Why it is right**

   Data on a CD is stored along one long spiral track as tiny *pits* (hollows) and *lands* (flat areas) on a shiny reflective layer. The drive shines an infrared laser (about 780 nm) on the track while the disc spins. Light bounces back differently from pits and lands, and a sensor turns this change into 0s and 1s. A CD writer uses a stronger laser to change a dye layer on a CD-R or CD-RW.

   **Why the other options are wrong**

   - **(ক) Mechanical** — nothing touches the data surface; reading is done with light.
   - **(গ) Electrical** — electrical (semiconductor) storage is used in RAM, SSD and pen drives.
   - **(ঘ) Electro magnetic** — magnetic storage is used in hard disks, floppy disks and magnetic tape.

   **Remember for the exam**

   | Technology | Examples |
   |---|---|
   | Optical (laser) | CD, DVD, Blu-ray |
   | Magnetic | HDD, floppy disk, magnetic tape, card stripe |
   | Semiconductor / flash | RAM, ROM, SSD, pen drive, memory card |

   - CD ≈ 700 MB; DVD 4.7 GB; Blu-ray 25 GB (single layer).
   - CD-ROM = read only; CD-R = write once; CD-RW = rewrite many times.

   </details>

28. **BIOS দিয়ে কি বোঝানো হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) Basic Input / Output System  
   b) Basic Interrupt / Output System  
   c) Basic Interrupt / Outcome System  
   d) ওপরের কোনটিই নয়।

   answer: a — Basic Input / Output System  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Basic Input / Output System.** BIOS is the firmware that starts the computer's hardware when it is switched on and then loads the operating system.

   **Why it is right**

   *Firmware* is software stored permanently in a chip on the hardware. The BIOS lives in a ROM/flash chip on the motherboard. When you press the power button, the BIOS:

   - runs **POST** (Power-On Self-Test) to check the CPU, RAM, graphics and keyboard,
   - sets up the basic hardware,
   - finds a bootable device in the set **boot order**,
   - loads the boot loader from that device, which then starts the operating system.

   **Why the other options are wrong**

   - **b) Basic Interrupt / Output System** and **c) Basic Interrupt / Outcome System** — not real expansions.
   - **d) None of the above** — wrong, because option a is the correct full form.

   **Remember for the exam**

   - BIOS program is in ROM/flash (non-volatile); BIOS **settings** are in CMOS RAM kept alive by the CMOS battery.
   - **UEFI** (Unified Extensible Firmware Interface) is the modern replacement for BIOS; it supports GPT disks larger than 2 TB and Secure Boot. Windows 11 needs UEFI.
   - Legacy BIOS boots from the MBR (Master Boot Record); UEFI boots from GPT.
   - Keys to open BIOS setup: usually Del, F2, F10 or Esc.
   - Booting = loading the OS into RAM; cold boot = start from power-off, warm boot = restart.

   </details>

29. **নিচের কোনটি ইনপুট ডিভাইস নয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*  
   (ক) মাউস  
   (খ) কীবোর্ড  
   (গ) মনিটর  
   (ঘ) জয়স্টিক

   answer: গ — মনিটর  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Monitor.** A monitor shows results on the screen, so it is an **output** device, not an input device.

   **Why it is right**

   An input device lets a user send data or commands into the computer. A monitor does the opposite: it displays the processed result as text, pictures or video. The display it gives is called *soft copy* because it is not on paper.

   **Why the other options are wrong**

   - **(ক) Mouse** — input; a pointing device that sends movement and clicks.
   - **(খ) Keyboard** — input; sends typed characters and commands.
   - **(ঘ) Joystick** — input; a lever used mainly for games and simulators to send direction.

   **Remember for the exam**

   | Input devices | Output devices |
   |---|---|
   | Keyboard, mouse, joystick, trackball | Monitor (CRT, LCD, LED) |
   | Scanner, light pen, digitizer | Printer, plotter |
   | Microphone, webcam | Speaker, headphone, projector |
   | OMR, OCR, MICR, barcode reader | |

   - Touchscreen is both input and output.
   - Monitor sharpness is described by resolution (e.g. 1920 × 1080 pixels); size is measured diagonally in inches.

   </details>

30. **How can you clear CMOS password?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Changing motherboard's jumper setting  
   b) Formatting the system  
   c) Removing BIOS battery  
   d) None of the above

   answer: c — Removing BIOS battery  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Removing BIOS battery.** Taking out the CMOS (BIOS) battery cuts power to the CMOS memory, so the saved settings, including the BIOS password, are erased. Note: option a (the clear-CMOS jumper) also works, so the question is ambiguous; the expected answer is c.

   **Why it is right**

   The BIOS password is stored in *CMOS RAM*, a tiny volatile memory on the motherboard. It keeps its data only because the coin-cell battery (usually a CR2032) powers it when the PC is off. To clear it:

   - Switch off and unplug the PC, and press the power button to drain leftover charge.
   - Remove the coin battery, wait a few minutes, then put it back.
   - All BIOS settings, including the password, go back to factory defaults.

   Most boards also have a **CLR_CMOS** (or JBAT1) jumper or button that does the same thing quickly, which is why option a is also technically correct.

   **Why the other options are wrong**

   - **b) Formatting the system** — formatting erases the hard disk, but the BIOS password is in CMOS on the motherboard, not on the disk.
   - **d) None of the above** — wrong, because c works.

   **Remember for the exam**

   - Clearing CMOS resets date/time, boot order and BIOS passwords; it does not delete files on the disk.
   - A hard-disk (drive) password is stored in the drive itself and is **not** removed by clearing CMOS.
   - Many laptops keep the supervisor password in a separate security chip, so removing the battery may not clear it.
   - Signs of a weak CMOS battery: wrong time at every boot, "CMOS checksum error".

   </details>

31. **What is the best way to protect your hard drive data?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 127 (ET: N/A)]*  
   a) Regular Backup  
   b) Run a regular diagnosis  
   c) Periodically defrag it  
   d) Run scandisk at least once a week

   answer: a — Regular Backup  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Regular Backup.** A *backup* is a second copy of your files kept on another drive, disc or cloud storage. If the hard drive dies, is stolen or gets infected, you can restore your data from that copy.

   A hard drive is a mechanical device with spinning platters and a moving head, so it can fail at any time without warning. No tool can promise that a drive will never fail. So the only real protection for the *data* is to have it saved somewhere else as well. That is why regular backup is the best answer.

   **Why the other options are wrong**
   - **b) Run a regular diagnosis:** a diagnostic tool can warn you that a drive is getting weak, but it cannot bring back data after a crash.
   - **c) Periodically defrag it:** defragmenting puts the pieces of each file next to each other to speed up reading. It improves speed, not safety.
   - **d) Run scandisk once a week:** ScanDisk/CHKDSK finds and marks bad sectors and fixes file-system errors. It repairs the disk, but it does not keep a spare copy of your files.

   **Remember for the exam**
   - Full backup = copy everything; incremental = copy only what changed since the *last backup*; differential = copy what changed since the *last full backup*.
   - 3-2-1 rule: keep 3 copies, on 2 types of media, with 1 copy off-site.
   - RAID 1 (mirroring) protects against one drive failing, but it is **not** a backup: a deleted file is deleted on both drives.
   - Defragmentation = speed; ScanDisk/CHKDSK = disk error repair; Backup = data protection.

   </details>

32. **Which would you do first when troubleshooting a faulty monitor?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 129 (ET: N/A)]*  
   a) Check its connections to the computer and power source  
   b) Use a meter to check the CRT and internal circuitry for continuity  
   c) Power down the monitor, then turn it on again to see if that corrects the problem  
   d) Power down the computer, then turn it on a pain to see if that corrects the problem

   answer: a — Check its connections to the computer and power source  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Check its connections to the computer and power source.** Good troubleshooting always starts with the simplest, cheapest and safest check, and a loose or unplugged cable is the most common reason a monitor shows nothing.

   A monitor needs two things to work: power (from the power cable) and a video signal (from the VGA/HDMI/DisplayPort cable coming from the computer). If either cable is loose, the screen stays blank or shows "No Signal". Checking these takes seconds and needs no tools, so a technician always does it first.

   **Why the other options are wrong**
   - **b) Use a meter to check the CRT and circuitry:** this means opening the monitor. A CRT monitor holds dangerous high voltage even after it is unplugged, so this is the last step and is done only by trained people.
   - **c) Power the monitor off and on:** useful, but only after you know power and signal actually reach it.
   - **d) Restart the computer:** this is a later step; it does not help if the cable is loose.

   **Remember for the exam**
   - Troubleshooting order: identify the problem, check the obvious (power, cables, switches), then test, then replace parts.
   - Blank screen: check power LED, cable, brightness/contrast, input source, then try another monitor.
   - Never open a CRT casing yourself; its capacitors can hold a lethal charge.

   </details>

33. **Most PCs give a single beep on boot up to indicate that the hardware is ok. If you do not get any beep, then what will be the first thing to check?** *[Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 131 (ET: N/A)]*  
   a) System board  
   b) RAM  
   c) Power supply  
   d) Speaker

   answer: c — Power supply  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Power supply.** The single beep comes from the POST (Power-On Self-Test) that the BIOS runs at start-up. If there is no beep at all, the most basic cause is that the board is not getting power, so the power supply is checked first.

   *POST* is a short hardware check run by the BIOS each time the computer is switched on. When every test passes, most older PCs give one short beep through a small speaker on the motherboard. If a test fails, they give a pattern of beeps (a *beep code*) that points to the faulty part.

   But POST can only run, and the speaker can only beep, if the motherboard gets proper power. So when there is no beep, no fan noise and no lights, the first thing to check is the power supply unit (PSU): the power cord, the wall socket, the PSU switch and the PSU's connectors to the motherboard.

   **Why the other options are wrong**
   - **a) System board:** a dead motherboard is possible, but it is checked only after you know power is reaching it.
   - **b) RAM:** a RAM fault normally gives a beep code (repeated beeps), not silence.
   - **d) Speaker:** a broken speaker is only suspected when the PC otherwise boots normally but makes no sound. (Many modern boards have no speaker at all.)

   **Remember for the exam**
   - 1 short beep = POST passed (on most BIOSes).
   - Beep codes differ by BIOS maker (AMI, Award, Phoenix).
   - Repeated/long beeps often point to RAM; several short beeps often to video or CPU.
   - POST is run by the BIOS, which is stored in ROM/flash on the motherboard.

   </details>

34. **Which one is wrong statement for BIOS of a computer?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 181 (ET: N/A)], [Sonali, Janata & Rupali Bank Ltd. Senior Officer (AHE) / Assistant Engineer (IT)/ Assistant Maintenance Engineer 25.10.2021 compact it 130 (ET: N/A)], [Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 991]*  
   a) Connect microprocessor and I/O  
   b) Manages data flow  
   c) Loads the operating system  
   d) Provide storage

   answer: d — Provide storage  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Provide storage.** BIOS is a small program that starts and controls the hardware. It is not a place to store user data, so "provide storage" is the wrong statement.

   *BIOS* means **Basic Input/Output System**. It is *firmware*: software kept permanently in a ROM or flash chip on the motherboard. When you switch on the computer, the CPU runs the BIOS first. It does these jobs:

   - Runs the **POST** (Power-On Self-Test) to check that RAM, keyboard, disk and other hardware are working.
   - Sets up the hardware and acts as the link between the **microprocessor and the I/O devices** (option a).
   - Gives basic routines to read the keyboard, write to the screen and read the disk, so it **manages data flow** between the CPU and devices (option b).
   - Finds the boot device and starts the boot loader, which **loads the operating system** (option c).

   Options a, b and c are therefore correct statements. BIOS does not give space to save files; that is the job of storage devices like the hard disk or SSD.

   **Remember for the exam**
   - BIOS = firmware, stored in ROM/EEPROM/flash on the motherboard.
   - BIOS settings (date, time, boot order) are kept in **CMOS** memory, powered by the small CMOS battery.
   - Boot order: power on, BIOS, POST, bootstrap loader, OS.
   - UEFI is the modern replacement for BIOS.

   </details>

35. **কি-বোর্ড একটি-** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) ট্রান্সডিউসার  
   b) ট্রান্সমিটার  
   c) চ্যানেল  
   d) সব কযটি

   answer: a — ট্রান্সডিউসার  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Transducer.** A transducer is any device that changes one form of energy into another. A keyboard changes the mechanical push of your finger into an electrical signal, so it is a transducer.

   When you press a key, a switch under the key closes (or the capacitance under the key changes). This creates an electrical signal. The keyboard's controller chip turns that signal into a *scan code* and sends it to the computer. So the input is mechanical energy and the output is electrical energy. That is exactly the job of a transducer. In general, most input devices are transducers: a microphone turns sound into an electrical signal, and a mouse turns hand movement into a signal.

   **Why the other options are wrong**
   - **b) Transmitter:** a transmitter sends a signal over a distance (for example a radio transmitter). The keyboard's main job is conversion, not long-distance sending.
   - **c) Channel:** a channel is the path or medium that carries a signal (a wire, fibre or radio band), not a device that creates it.
   - **d) All of these:** wrong, because b and c do not describe a keyboard.

   **Remember for the exam**
   - Transducer = converts one form of energy to another (microphone, speaker, keyboard, sensor).
   - A keyboard is an **input** device; it is also called an *encoder* because it encodes key presses into codes.
   - Communication system parts: transmitter, channel (medium), receiver.

   </details>

36. **What is the word length of a personal computer?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 137 (ET: N/A)]*  
   a) 32 bits  
   b) 8 bits  
   c) 64 bits  
   d) 16 bits

   answer: c — 64 bits  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) 64 bits.** *Word length* is the number of bits the CPU can handle in one operation. Almost every personal computer today uses a 64-bit processor (x86-64 or ARM64), so its word length is 64 bits.

   A *word* is the natural unit of data a processor works with. The word length sets the size of the CPU registers, how much data the ALU can add in one step, and how much memory can be addressed. A 64-bit CPU can process 64 bits at once and can address far more than the 4 GB limit of a 32-bit CPU.

   Word length has grown over time: the first microprocessors (Intel 8080) were 8-bit, the IBM PC's 8088 was 16-bit, the 80386 was 32-bit, and modern PCs are 64-bit. That is why old books give 8, 16 or 32 bits. This question is ambiguous for that reason; for a current PC, 64 bits is the standard answer.

   **Why the other options are wrong**
   - **a) 32 bits:** older PCs (386 to the early 2000s).
   - **b) 8 bits:** early microcomputers of the 1970s.
   - **d) 16 bits:** the original IBM PC era (8086/8088, 80286).

   **Remember for the exam**
   - Word length is measured in **bits**.
   - 8 bits = 1 byte; 16 bits = 2 bytes; 32 bits = 4 bytes; 64 bits = 8 bytes.
   - 32-bit CPU can address $2^{32}$ bytes = 4 GB of memory.
   - Larger word length = faster processing and more addressable memory.

   </details>

37. **Which one is output device?** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*  
   ক. Microphone  
   খ. CD-Drive  
   গ. Monitor  
   ঘ. None of them

   answer: গ — Monitor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Monitor (the third option).** An output device shows or gives results from the computer to the user. A monitor displays text, pictures and video, so it is an output device.

   The computer takes data in through *input devices*, processes it in the CPU, and gives the result through *output devices*. The monitor is the most common output device because it shows the result on a screen.

   **Why the other options are wrong**
   - **Microphone:** it captures sound and sends it into the computer, so it is an input device.
   - **CD-Drive:** it is a storage device. It reads (and a writer can also write) data on a disc.
   - **None of them:** wrong, because the monitor is an output device.

   **Remember for the exam**

   | Input | Output | Both |
   |---|---|---|
   | Keyboard, mouse, scanner, microphone, webcam, OMR, OCR, MICR, barcode reader | Monitor, printer, plotter, speaker, projector | Touch screen, modem, headset with mic |

   - Monitor is also called a **VDU** (Visual Display Unit).
   - Soft copy = output on screen; hard copy = output on paper (printer).

   </details>

38. **Data are entered into a computer through;** *[BREB Assistant Enforcement Coordinator 2021 compact it 140 (ET: N/A)]*  
   ক. Software  
   খ. Output device  
   গ. Input device  
   ঘ. Memory

   answer: গ — Input device  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Input device (the third option).** Data enters a computer through an input device, such as a keyboard, mouse or scanner. The input unit takes data from the user and changes it into a form the computer can understand.

   A computer works in four basic steps: **input, process, store, output**. The *input unit* accepts data and instructions from the outside world. The data goes to main memory, the CPU processes it, and the *output unit* shows the result.

   ![Block diagram of a computer showing the input unit, the CPU with control unit, ALU and internal memory, main memory, secondary storage and output unit, with data and control paths](images/computer-fundamental-functional-units-block-diagram.webp)
   *Figure: Basic components of a computer. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **Software:** software is a set of programs that tells the hardware what to do. It processes data; it is not the entry point for data.
   - **Output device:** it sends results *out* of the computer (monitor, printer).
   - **Memory:** memory stores data after it has entered; it does not take data from the user.

   **Remember for the exam**
   - Input devices: keyboard, mouse, scanner, microphone, joystick, light pen, OMR, OCR, MICR, barcode reader.
   - CPU = Control Unit + ALU (+ registers).
   - Data flow: Input, Memory, CPU (process), Output.
   - The keyboard is the most common input device.

   </details>

39. **কম্পিউটার মনিটরকে আরও বলা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) DVU  
   (খ) UVD  
   (গ) VDU  
   (ঘ) CCTV

   answer: গ — VDU  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: VDU (the third option).** A computer monitor is also called a **Visual Display Unit (VDU)**, because it is the unit that shows the computer's output visually.

   The term VDU was common in British English for computer screens and terminals, especially in the CRT era. Today we simply say "monitor" or "display", but exams still ask for the old name.

   **Why the other options are wrong**
   - **DVU and UVD:** jumbled letters; they are not standard terms.
   - **CCTV:** Closed-Circuit Television, a video surveillance system with cameras. It is not another name for a computer monitor.

   **Remember for the exam**
   - Monitor = VDU = output device; it produces *soft copy* output.
   - Monitor types: CRT (Cathode Ray Tube, old and bulky), LCD, TFT-LCD (active matrix), LED-backlit LCD, OLED, Plasma.
   - Screen sharpness is measured as **resolution** (pixels, e.g. 1920 x 1080); screen size is measured diagonally in inches.
   - A monitor and keyboard together used to be called a *terminal*.

   </details>

40. **Which technology has made possible to pinpoint precision to the optical storage?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. Optical fibers  
   b. Electronics guns  
   c. Magnetic heads  
   d. Laser beams

   answer: d — Laser beams  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. Laser beams.** Optical storage (CD, DVD, Blu-ray) is read and written with a very finely focused laser beam. The laser can hit a tiny spot, which gives optical storage its pinpoint precision.

   On an optical disc, data is stored as tiny *pits* (dips) and *lands* (flat areas) along a spiral track. The drive shines a laser on the track while the disc spins. A pit and a land reflect light differently, and a sensor reads these changes as 0s and 1s. To write a recordable disc, a stronger laser burns marks into a dye layer. The narrower the laser beam, the smaller the pits can be, and the more data fits on the disc.

   **Why the other options are wrong**
   - **a. Optical fibers:** they carry light signals in networks; they are not used to read discs.
   - **b. Electron guns:** they were used in CRT monitors to draw the picture on the screen.
   - **c. Magnetic heads:** they read and write *magnetic* storage such as hard disks and tapes, not optical discs.

   **Remember for the exam**

   | Disc | Laser colour | Typical capacity |
   |---|---|---|
   | CD | Infrared (about 780 nm) | about 700 MB |
   | DVD | Red (about 650 nm) | 4.7 GB single layer |
   | Blu-ray | Blue-violet (405 nm) | 25 GB per layer |

   - Shorter wavelength, smaller spot, more capacity; that is why Blu-ray holds the most.

   </details>

41. **How many generations are an available of USB specifications?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. One  
   b. Two  
   c. Three  
   d. Four

   answer: c — Three  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Three.** The answer key counts three generations of the USB (Universal Serial Bus) specification: USB 1.x, USB 2.0 and USB 3.x. Note that USB4 came out in 2019, so newer references count four; the exam follows the older count.

   *USB* is a standard for connecting devices like keyboards, mice, flash drives and phones to a computer. It also supplies power. Each new generation mainly made data transfer faster.

   **Why the other options are wrong**
   - **a. One** and **b. Two:** USB has clearly had more than two major versions.
   - **d. Four:** correct only if USB4 is counted. Older textbooks and this exam's key stop at USB 3.x.

   **Remember for the exam**

   | Version | Year | Max speed | Name |
   |---|---|---|---|
   | USB 1.0/1.1 | 1996/1998 | 1.5 / 12 Mbps | Low / Full Speed |
   | USB 2.0 | 2000 | 480 Mbps | High Speed |
   | USB 3.0 (3.2 Gen 1) | 2008 | 5 Gbps | SuperSpeed |
   | USB 3.1 (3.2 Gen 2) | 2013 | 10 Gbps | SuperSpeed+ |
   | USB4 | 2019 | 40 Gbps (80 Gbps in v2) | |

   - USB is a **serial**, **hot-pluggable**, plug-and-play interface.
   - One USB host controller can support up to 127 devices.
   - Connector types: Type-A, Type-B, Mini, Micro, and the reversible Type-C.

   </details>

42. **Small computer system interface (SCSI) is pronounced as ________?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. Asei  
   b. Scuzzy  
   c. SCSI  
   d. None

   answer: b — Scuzzy  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Scuzzy.** SCSI, which stands for **Small Computer System Interface**, is pronounced "scuzzy" (SKUZ-ee).

   SCSI is a set of standards for connecting computers to peripheral devices and moving data between them. It is best known for hard disks, but it also connects tape drives, scanners and optical drives. Old parallel SCSI used one shared bus to which many devices were chained, each with its own SCSI ID, and the bus had to be *terminated* at its end.

   **Why the other options are wrong**
   - **a. Asei:** not a real pronunciation.
   - **c. SCSI:** spelling out the letters is possible, but the standard spoken name is "scuzzy".
   - **d. None:** wrong, because b is correct.

   **Remember for the exam**
   - SCSI was common in servers and workstations; desktops mostly used IDE/PATA and later SATA.
   - Parallel SCSI bus: 8 devices (narrow) or 16 devices (wide), including the controller.
   - **SAS** (Serial Attached SCSI) is the modern serial version, replacing parallel SCSI since about 2005.
   - Other pronounced acronyms: GUI = "gooey", SQL = "sequel", WYSIWYG = "wiz-ee-wig".

   </details>

43. **BIOS কী** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 187 (ET: N/A)]*  
   A) Hardware  
   B) Firmware  
   C) Software  
   D) Combination of hardware and software

   answer: B — Firmware  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Firmware.** BIOS is a program (software) that is stored permanently in a ROM or flash chip on the motherboard. Software that is built into a hardware chip like this is called *firmware*.

   *Firmware* sits between hardware and software. It is code, like software, but it is saved in non-volatile memory on the device itself, so it stays there when power is off and runs as soon as the device starts. The *BIOS* (Basic Input/Output System) is the classic example. When the computer is switched on, the BIOS runs the POST, sets up the hardware, and then loads the operating system.

   **Why the other options are wrong**
   - **A) Hardware:** the ROM chip is hardware, but the BIOS itself is the program inside it.
   - **C) Software:** it is software in a broad sense, but the exact term for software stored in ROM is firmware.
   - **D) Combination of hardware and software:** this vague phrase is sometimes used to describe firmware, but "Firmware" is the precise and standard answer.

   **Remember for the exam**
   - BIOS = Basic Input/Output System; stored in ROM/EPROM/EEPROM/flash.
   - BIOS settings are kept in **CMOS** RAM, powered by a coin-cell battery.
   - BIOS functions: POST, bootstrap loader, BIOS drivers, BIOS setup utility.
   - Other firmware examples: router firmware, printer firmware, phone bootloader.
   - UEFI is the modern successor to BIOS.

   </details>

44. **Which one is not contained in MICR code?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 158 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
   A) Account number  
   B) Bank number  
   C) Cheque number  
   D) Country code

   answer: D — Country code  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Country code.** The MICR line at the bottom of a cheque holds the cheque number, the bank/branch (routing) number, the account number and a transaction code. It has no country code.

   *MICR* means **Magnetic Ink Character Recognition**. The numbers at the bottom of a cheque are printed with special ink that contains iron oxide, in a special font (E-13B or CMC-7). A reader magnetises the ink and reads the characters, so cheques can be sorted and processed very fast. Even if someone writes or stamps over the numbers, the machine can still read them, because normal ink is not magnetic.

   In Bangladesh, MICR cheques were introduced in 2010 by Bangladesh Bank. The MICR line holds the cheque serial number, the routing number (bank, district and branch codes with a check digit), the account number and the transaction code. Cheques are cleared inside one country, so no country code is needed.

   **Why the other options are wrong**
   - **A) Account number, B) Bank number, C) Cheque number:** all of these *are* printed in the MICR line.

   **Remember for the exam**
   - MICR is used mainly by **banks** for cheque processing.
   - Fonts: **E-13B** (14 characters: 10 digits + 4 symbols; used in the USA, UK, Asia) and **CMC-7** (41 characters; used in Europe and South America).
   - MICR = magnetic; OCR = optical reading of printed text; OMR = optical reading of filled bubbles (MCQ answer sheets).

   </details>

45. **Which one is the modifier key of the keyboard?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) Shift  
   B) Backspace  
   C) Esc  
   D) F4

   answer: A — Shift  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Shift.** A *modifier key* changes what another key does while you hold it down. Shift is a modifier key: Shift + a gives "A", and Shift + 1 gives "!".

   A modifier key does little or nothing when pressed alone. Its job is to change the meaning of the key pressed with it. That is how keyboard shortcuts work, for example Ctrl + C to copy or Alt + F4 to close a window.

   ![Standard US QWERTY keyboard layout showing the letter keys with Shift, Ctrl, Alt, Win, Tab, Caps Lock, Backspace and Enter keys](images/computer-fundamental-qwerty-keyboard-layout.png)
   *Figure: Standard QWERTY keyboard layout; the grey keys around the edge include the modifier keys Shift, Ctrl, Alt and Win. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - **B) Backspace:** an editing key; it deletes the character to the left of the cursor.
   - **C) Esc:** the Escape key cancels or exits the current action on its own.
   - **D) F4:** a function key; it does its own job (such as Alt + F4 when combined), but it is not a modifier.

   **Remember for the exam**
   - Modifier keys: **Shift, Ctrl, Alt, AltGr, Fn, Windows key**; on a Mac: **Command, Option, Control, Shift**.
   - Toggle keys (switch on/off): Caps Lock, Num Lock, Scroll Lock.
   - Function keys: F1 to F12 (F1 = Help, F5 = Refresh in most programs).
   - Navigation keys: arrow keys, Home, End, Page Up, Page Down.

   </details>

46. **The job of ________ is to translate the array of dots into text.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) MICR  
   B) VGA  
   C) OMR  
   D) OCR

   answer: D — OCR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) OCR.** *OCR* (Optical Character Recognition) software looks at the pattern of dots (pixels) in a scanned image and recognises which letters they form. It then turns them into real text that you can edit and search.

   When you scan a page, the scanner only gives a picture made of tiny dots. The computer does not know that a group of dots is the letter "A". OCR software compares the dot shapes with known letter shapes and outputs the matching characters. The result is a text file instead of a photo of text.

   **Why the other options are wrong**
   - **A) MICR:** reads characters printed in *magnetic ink* on cheques, not a scanned array of dots.
   - **B) VGA:** Video Graphics Array, a display standard for monitors and graphics cards, not a recognition tool.
   - **C) OMR:** Optical Mark Recognition detects whether marks (filled bubbles) are present in fixed places, as on MCQ answer sheets. It does not read text.

   **Remember for the exam**

   | Technology | Reads | Common use |
   |---|---|---|
   | OCR | Printed/typed characters | Converting scanned pages to editable text |
   | OMR | Pencil/pen marks in set positions | MCQ answer sheets, surveys |
   | MICR | Magnetic-ink characters | Bank cheques |
   | Barcode reader | Black-and-white bars | Shops, libraries |

   </details>

47. **A barcode reader emits ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) sound  
   B) light  
   C) beeps  
   D) smell

   answer: B — light  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) light.** A barcode reader shines light (from an LED or a laser) on the barcode. Black bars absorb the light and white spaces reflect it, and a sensor measures the reflected light to read the code.

   A *barcode* is a pattern of black bars and white spaces of different widths that stands for a number, such as a product code. Inside the reader, a light source lights up the barcode. A light sensor (photodiode or CCD) picks up the reflected light and turns it into an electrical signal, high for white and low for black. A decoder then changes this pattern into digits and sends them to the computer.

   **Why the other options are wrong**
   - **A) sound** and **C) beeps:** the reader may *beep* to tell you the scan worked, but the beep is only feedback; it does not read the code.
   - **D) smell:** no electronic reader emits smell.

   **Remember for the exam**
   - A barcode reader is an **input** device.
   - Types: pen (wand), laser scanner (moving mirror sweeps a laser), CCD/LED scanner, camera-based imager (also reads QR codes).
   - Common codes: UPC and EAN (retail products), QR code (2D, can hold URLs and text).
   - **UPC** = Universal Product Code, the barcode printed on goods in shops.

   </details>

48. **In a plasma display, gas is electrified by grid of ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) electronics  
   B) phosphors  
   C) electron  
   D) electrodes

   answer: D — electrodes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) electrodes.** In a plasma display, a grid of electrodes runs across the screen. Applying a voltage to a pair of crossing electrodes electrifies (ionises) the gas in that tiny cell.

   A *plasma display panel* has two glass plates with a mixture of neon and xenon gas sealed between them. Thin vertical electrodes are on one side and horizontal electrodes on the other, so together they form a grid. Each crossing point is a small *cell*. When the right voltage is applied to one vertical and one horizontal electrode, the gas in that cell turns into *plasma* (an electrically charged gas) and gives off ultraviolet light. This UV light hits a coating of red, green or blue *phosphor* in the cell, and the phosphor glows with visible light. Three such cells make one colour pixel.

   ![Exploded view of a plasma display panel showing a glass plate, vertical gold electrodes, neon gas panel cells and horizontal gold electrodes](images/computer-fundamental-plasma-display-panel.png)
   *Figure: Layers of a plasma display panel. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - **A) electronics:** too vague; it is not a component.
   - **B) phosphors:** phosphors *glow* when the UV light hits them; they do not electrify the gas.
   - **C) electron:** a single particle, not a grid. Electron *beams* are used in CRTs, not plasma panels.

   **Remember for the exam**
   - Plasma display = **gas discharge display**; it emits its own light (no backlight).
   - Gas used: neon + xenon (sometimes helium).
   - CRT uses an electron gun; LCD uses liquid crystals with a backlight; TFT = active-matrix LCD.

   </details>

49. **Active matrix displays use ________ Technology.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. TGT  
   B. TFT  
   C. FTF  
   D. TCT

   answer: B — TFT  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. TFT.** Active matrix displays use **Thin Film Transistor (TFT)** technology. Each pixel has its own tiny transistor that switches it on or off, which is why an active matrix LCD is usually called a TFT-LCD.

   An LCD screen is a grid of pixels made of liquid crystals that let light pass or block it. In an *active matrix* display, a thin film transistor (and a small capacitor) sits at every pixel. The transistor keeps the pixel in its state while other pixels are being updated. This gives a brighter, sharper picture, better contrast and faster response.

   In a *passive matrix* display there is no transistor at each pixel. Pixels are controlled only by row and column wires, so the image is dimmer, slower and can look blurry when things move.

   **Why the other options are wrong**
   - **A. TGT, C. FTF, D. TCT:** these are made-up letter combinations; none is a display technology.

   **Remember for the exam**

   | Feature | Active matrix (TFT) | Passive matrix |
   |---|---|---|
   | Transistor per pixel | Yes | No |
   | Picture | Bright, sharp | Dimmer, blurry in motion |
   | Response time | Fast | Slow |
   | Cost | Higher | Lower |

   - TFT-LCD is the dominant technology in today's monitors, laptops and phones.
   - "LED monitor" usually means an LCD with an LED backlight.

   </details>

50. **Which device converts the computer's digital data into analog signals?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. ATM  
   B. Router  
   C. Modem  
   D. Packet.

   answer: C — Modem  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. Modem.** A *modem* (MOdulator-DEModulator) converts the computer's digital data into an analog signal that can travel over a telephone or cable line, and converts the analog signal back to digital at the other end.

   A computer works with digital data (0s and 1s), but old telephone lines carry analog signals (smooth waves). The modem *modulates*: it changes the amplitude, frequency or phase of a carrier wave to represent the bits. At the receiving end, another modem *demodulates*: it reads the wave and recovers the bits.

   **Why the other options are wrong**
   - **A. ATM:** in networking it is Asynchronous Transfer Mode, a cell-switching technology (or, in banking, an Automated Teller Machine). It does not do digital-to-analog conversion.
   - **B. Router:** forwards data packets between different networks using IP addresses. It works with digital packets.
   - **D. Packet:** a packet is a small unit of data sent over a network, not a device.

   **Remember for the exam**
   - Modulation = digital to analog; demodulation = analog to digital.
   - Modulation types: ASK (amplitude), FSK (frequency), PSK (phase), QAM (amplitude + phase).
   - A modem is both an input and an output device.
   - Modem speed is measured in **bps** (bits per second); the old dial-up modem maximum was 56 kbps.
   - Types: dial-up, DSL, cable modem.

   </details>

51. **You can connect an electronic instrument to your computer via the ________ port.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. PS2  
   B. USB  
   C. HDX  
   D. MIDI

   answer: D — MIDI  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. MIDI.** **MIDI** (Musical Instrument Digital Interface) is the standard port and protocol for connecting electronic musical instruments, such as keyboards and synthesisers, to a computer.

   MIDI was published in 1983. The classic MIDI port uses a round 5-pin DIN connector; today MIDI is also sent over USB. MIDI does **not** carry sound. It carries *event messages* such as which note was played, how hard (velocity) and for how long. The computer or a synthesiser then makes the actual sound from these messages. That is why MIDI files are very small.

   **Why the other options are wrong**
   - **A. PS2:** the PS/2 port is a 6-pin mini-DIN port for an older keyboard (purple) or mouse (green).
   - **B. USB:** a general-purpose port; many modern instruments use MIDI-over-USB, but the port made specially for instruments is the MIDI port.
   - **C. HDX:** not a standard computer port.

   **Remember for the exam**
   - MIDI = Musical Instrument Digital Interface; file extension .mid.
   - MIDI stores note instructions, not recorded audio (unlike .wav or .mp3).
   - Other ports: VGA (video, 15 pins), HDMI (video + audio), RJ-45 (Ethernet), RJ-11 (telephone), serial (COM), parallel (LPT, old printers).

   </details>

52. **Portable computer এ কোন ধরনের Monitor সচরাচর ব্যবহৃত হয়?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. CRT  
   B. Monochrome  
   C. Flat panel display  
   D. Data projector

   answer: C — Flat panel display  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. Flat panel display.** Portable computers such as laptops use flat panel displays (usually LCD/TFT, now also OLED) because they are thin, light and use little power.

   A *flat panel display* is a thin screen only a few millimetres thick. A laptop must be light and run on a battery, so its screen must be slim and power-saving. Flat panels meet all these needs, which is why every laptop, tablet and phone uses one.

   **Why the other options are wrong**
   - **A. CRT:** a Cathode Ray Tube is deep, heavy and power-hungry; it cannot fit in a portable computer.
   - **B. Monochrome:** this describes colour (one colour only), not the screen technology. Some very early portables had monochrome screens, but it is not the usual type.
   - **D. Data projector:** a separate device that projects the picture onto a wall or screen; it is not a built-in monitor.

   **Remember for the exam**
   - Flat panel types: LCD (TFT/active matrix and passive matrix), LED-backlit LCD, OLED, plasma.
   - LCD needs a backlight; OLED and plasma emit their own light.
   - Laptop screens are usually **TFT-LCD** or OLED.
   - CRT works with an electron gun firing at a phosphor-coated screen.

   </details>

53. **Which is the easiest component to environmentally recycle?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) Motherboards  
   B) CMOS batteries  
   C) Toner cartridges  
   D) Cathode ray tubes

   answer: C — Toner cartridges  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Toner cartridges.** Used toner cartridges are the easiest to recycle. Printer makers and shops collect them, then clean, refill and reuse them, or break them down and recycle the plastic and metal.

   Toner cartridges are mostly plastic and metal parts with leftover toner powder. Makers like HP and Canon run take-back programmes, often with free return packaging, so recycling them is simple and widely available.

   **Why the other options are wrong**
   - **A) Motherboards:** they contain lead solder and many mixed metals, so they need special e-waste processing.
   - **B) CMOS batteries:** batteries contain chemicals that harm the environment and must go to a hazardous-waste or battery recycling point.
   - **D) Cathode ray tubes:** CRT glass contains a lot of lead, and the tube can implode. CRTs are among the hardest items to recycle.

   **Remember for the exam**
   - Hazardous items in a PC: CRT (lead), batteries (lithium, mercury, cadmium), circuit boards (lead, mercury), and LCD backlights in older screens (mercury in CCFL tubes).
   - An **MSDS** (Material Safety Data Sheet) tells you how to handle and dispose of a chemical product such as toner.
   - Never throw CRTs or batteries in normal waste; follow local e-waste rules.

   </details>

54. **Which of the following produces the best quality graphics reproduction?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Laser printer  
   B) Inkjet printer  
   C) Plotter  
   D) Dot matrix printer

   answer: C — Plotter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Plotter.** A plotter gives the best quality graphics reproduction, especially for line drawings, because it draws continuous lines directly from vector data instead of building the picture from dots.

   A *plotter* is a special output device used to print large, precise drawings such as engineering designs, building plans, maps and charts. A traditional pen plotter moves a pen across the paper to draw smooth, unbroken lines. Modern wide-format plotters (often inkjet-based) can print on very large sheets with high accuracy.

   **Why the other options are wrong**
   - **A) Laser printer:** good, sharp office printing, but it builds the image from dots and is limited to small paper sizes.
   - **B) Inkjet printer:** good for colour photos, but it also uses dots and is not designed for large precise drawings.
   - **D) Dot matrix printer:** an impact printer that strikes pins against a ribbon; it has the lowest print quality of the four.

   **Remember for the exam**

   | Printer | Type | Key point |
   |---|---|---|
   | Dot matrix | Impact | Noisy, low quality, can print carbon copies |
   | Daisy wheel | Impact | Letter-quality text, no graphics |
   | Inkjet | Non-impact | Sprays ink drops; good colour |
   | Laser | Non-impact | Uses toner and a drum; fast, sharp |
   | Plotter | Non-impact (pen/inkjet) | Large, precise vector drawings (CAD) |

   - Printer speed: dot matrix in **cps**, line printer in **lpm**, laser in **ppm**.

   </details>

55. **What type of device is computer keyboard?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Memory  
   B) Output  
   C) Storage  
   D) Input

   answer: D — Input  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Input.** A keyboard sends letters, numbers and commands *into* the computer, so it is an input device.

   Every key press is turned into a code (a *scan code*) that the computer reads. The keyboard does not show results or keep data. It only feeds data in. That is the definition of an input device.

   **Why the other options are wrong**
   - **A) Memory:** memory (RAM, ROM) holds data and programs inside the computer.
   - **B) Output:** output devices show results (monitor, printer, speaker).
   - **C) Storage:** storage devices keep data permanently (hard disk, SSD, pen drive).

   **Remember for the exam**
   - Keyboard and mouse are the two most common input devices.
   - Standard keyboard layout: **QWERTY**; a standard PC keyboard has 101 to 104 keys.
   - Keyboard ports: PS/2 (purple), USB, or wireless (Bluetooth/RF).
   - A keyboard is also described as a transducer or encoder, because it converts key presses into electrical codes.

   </details>

56. **To convert paper into an editable document, a scanner would employ ________ technology.** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   A) UPC  
   B) scanning  
   C) conversion  
   D) OCR

   answer: D — OCR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) OCR.** A scanner alone only takes a picture of the page. **OCR** (Optical Character Recognition) software reads the letters in that picture and turns them into editable text.

   When you scan a letter, you get an image file, like a photo. You cannot change a word in it with a word processor. OCR studies the shapes in the image, matches them to letters and numbers, and creates a text document (for example in Word) that you can edit, copy and search.

   **Why the other options are wrong**
   - **A) UPC:** Universal Product Code, the barcode on goods in a shop. It is not used to convert pages.
   - **B) scanning:** scanning only produces an image; it does not recognise text.
   - **C) conversion:** a general word, not a specific technology.

   **Remember for the exam**
   - OCR = printed text to editable text (scanner + software).
   - OMR = reads marks/bubbles (MCQ answer sheets).
   - MICR = reads magnetic ink characters (bank cheques).
   - ICR (Intelligent Character Recognition) = an advanced form of OCR that reads handwriting.
   - Scanner resolution is measured in **dpi**.

   </details>

57. **The resolution of a printer is measured in ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Megabits  
   b. Dots per inch (DPI)  
   c. Inches  
   d. GHz

   answer: b — Dots per inch (DPI)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Dots per inch (DPI).** Printer resolution tells how many ink or toner dots the printer can put in one inch of paper, so it is measured in DPI.

   A printed image is made of many tiny dots. The more dots in each inch, the finer and sharper the print. A printer of 600 DPI puts 600 dots in a one-inch line; a 1200 DPI printer puts twice as many, so curves and small text look smoother.

   **Why the other options are wrong**
   - **a. Megabits:** a unit of data size or speed (Mbps), not print sharpness.
   - **c. Inches:** a unit of length; it measures paper or screen size, not resolution.
   - **d. GHz:** a unit of frequency, used for processor clock speed.

   **Remember for the exam**
   - Printer and scanner resolution: **DPI**.
   - Monitor resolution: **pixels** (e.g. 1920 x 1080); pixel density: **PPI**.
   - Printer speed: **ppm** (pages per minute) for laser/inkjet, **cps** (characters per second) for dot matrix, **lpm** (lines per minute) for line printers.
   - Mouse sensitivity: **DPI/CPI**.

   </details>

58. **Common keyboard arrangement is called?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) QWERTY  
   (b) QWERTY  
   (c) QWERTY  
   (d) QWERTY

   answer: d — QWERTY  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) QWERTY.** All four printed options say the same thing, so any of them is correct. The most common keyboard arrangement is called **QWERTY**, named after the first six letters on the top letter row.

   The QWERTY layout was designed by Christopher Latham Sholes for typewriters in the 1870s. Letters that are often typed together were placed apart so that the typewriter's metal arms would not jam. Computers kept the same layout because people were already used to it, and it is still the standard on keyboards today.

   ![Standard US QWERTY keyboard layout showing the Q W E R T Y letters at the left of the top letter row](images/computer-fundamental-qwerty-keyboard-layout.png)
   *Figure: Standard QWERTY keyboard layout. Source: Wikimedia Commons.*

   **Remember for the exam**
   - QWERTY = the first six letters of the top letter row, from the left.
   - Other layouts: **Dvorak** (designed for faster, more comfortable typing), **AZERTY** (France, Belgium), **QWERTZ** (Germany).
   - The standard PC keyboard has 101 to 104 keys.
   - The F and J keys have small bumps to help you find the *home row* without looking.
   - Bangla layouts: Bijoy is the most used; the government standard is National (Jatiyo).

   </details>

59. **Which type of interface allows connecting and controlling musical instruments with a computer?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) MIDI  
   (b) DIMI  
   (c) DIM  
   (d) MDII

   answer: a — MIDI  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) MIDI.** **MIDI** stands for **Musical Instrument Digital Interface**. It is the standard that lets electronic instruments, computers and other music devices connect, control each other and exchange music data.

   MIDI was published in 1983 so that instruments from different makers could work together. A MIDI message says things like "play note C, this hard, now stop". It does not send recorded sound, only these instructions. A computer can record them, edit them and send them back to a synthesiser to play.

   **Why the other options are wrong**
   - **(b) DIMI, (c) DIM, (d) MDII:** these are jumbled letters; none is a real interface standard.

   **Remember for the exam**
   - MIDI uses a 5-pin DIN connector (or USB today).
   - MIDI files (.mid) are tiny because they store notes, not audio.
   - Audio formats that store real sound: WAV (uncompressed), MP3 and AAC (compressed).
   - A computer connects to MIDI instruments through a MIDI port or a MIDI interface.

   </details>

60. **Which one is both input and output device?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Plotter  
   (b) Touch screen  
   (c) Printer  
   (d) OMR

   answer: b — Touch screen  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Touch screen.** A touch screen shows output on its display and also takes input when you touch it, so it is both an input and an output device.

   A touch screen is a display panel with a touch-sensing layer on top. The display part shows pictures and text (output). The sensing layer, resistive or capacitive, finds where your finger touches and sends that position to the computer (input). Phones, tablets, ATMs and ticket machines use it.

   **Why the other options are wrong**
   - **(a) Plotter:** an output device only; it draws large graphics on paper.
   - **(c) Printer:** an output device only; it produces hard copy.
   - **(d) OMR:** Optical Mark Recognition is an input device only; it reads marks on answer sheets.

   **Remember for the exam**
   - Both input and output (I/O) devices: touch screen, modem, network card (NIC), headset with microphone, and multifunction printer (print + scan).
   - Storage devices like a hard disk or pen drive are also read (input) and written (output).
   - Touch screen types: resistive (pressure, works with a stylus) and capacitive (finger, used in smartphones).

   </details>

61. **Which of the following devices doesn't use scanning as a first step in its working principle?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Plotter  
   (b) Barcode Reader  
   (c) MICR  
   (d) OCR

   answer: a — Plotter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Plotter.** A plotter is an *output* device that draws pictures on paper, so it never scans anything. The other three are *input* devices that must first scan (read) marks or characters.

   An **input device** sends data into the computer. Barcode readers, MICR and OCR all start by scanning a printed surface with light or a magnetic head, then turn what they "see" into digital data. A **plotter** works the other way round: it receives finished drawings from the computer and draws them with pens or ink on large sheets of paper. Engineers and architects use it for maps, building plans and CAD drawings.

   Why the other options are wrong:

   - **(b) Barcode Reader** – shines light on the black and white bars, scans the reflection and decodes it into a product number.
   - **(c) MICR** (Magnetic Ink Character Recognition) – reads the special magnetic-ink characters printed at the bottom of bank cheques.
   - **(d) OCR** (Optical Character Recognition) – scans printed or typed text and converts it into editable text.

   **Remember for the exam**

   | Device | Type | Main use |
   |---|---|---|
   | OMR (Optical Mark Reader) | Input | Reads filled bubbles on MCQ answer sheets |
   | OCR | Input | Converts printed text into editable text |
   | MICR | Input | Reads cheque numbers in banks |
   | Barcode reader | Input | Reads product codes at shop counters |
   | Plotter (drum / flatbed) | Output | Large, precise engineering drawings |
   | Printer, monitor, speaker | Output | Hard copy, display, sound |

   </details>

62. **The term dot per inch refers to -------------** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Speed  
   (b) Resolution  
   (c) Output  
   (d) Colors

   answer: b — Resolution  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Resolution.** DPI (*dots per inch*) counts how many tiny dots a printer prints, or a scanner reads, in one inch. More dots in the same inch means finer detail, and that is what *resolution* means.

   Think of a picture made of very small ink dots. At 300 DPI there are 300 dots side by side in one inch; at 1200 DPI there are 1200. The 1200 DPI print shows sharper edges and smaller text, because each dot is smaller. So DPI tells you the *quality of detail*, not how fast or how colourful the device is.

   Why the other options are wrong:

   - **(a) Speed** – printer speed is measured in *PPM* (pages per minute) or *CPS* (characters per second), not DPI.
   - **(c) Output** – output is a general word for what a device produces; DPI is one property of it, not the output itself.
   - **(d) Colors** – colour range is given by *colour depth* (bits per pixel), not DPI.

   **Remember for the exam**

   | Unit | Measures | Used for |
   |---|---|---|
   | DPI | Dots per inch | Printers, scanners |
   | PPI | Pixels per inch | Screens, digital images |
   | PPM | Pages per minute | Printer speed |
   | CPS | Characters per second | Dot-matrix printer speed |
   | Hz | Refreshes per second | Monitor refresh rate |
   | Pixel | Smallest dot of a screen image | Screen resolution, e.g. 1920 × 1080 |

   </details>

63. **Which is the best choice for specification for a video card?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*  
   a. AGP  
   b. SCSI  
   c. PGA  
   d. SCASI

   answer: a — AGP  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. AGP.** AGP (*Accelerated Graphics Port*) is a slot made only for video (graphics) cards, so it is the right specification to look for when buying one.

   A **video card** (graphics card) turns data into the picture you see on the monitor. It needs a fast, direct path to the processor and memory. Intel introduced **AGP** in 1997 as a dedicated port for exactly this job, giving graphics cards much more bandwidth than the shared PCI bus. Later, AGP was replaced by **PCI Express (PCIe) x16**, which is the graphics slot used today.

   Why the other options are wrong:

   - **b. SCSI** (*Small Computer System Interface*) – a bus for connecting hard disks, tape drives and scanners, not graphics cards.
   - **c. PGA** (*Pin Grid Array*) – a way of packaging a chip (pins in a grid underneath), mostly used for CPUs. It is not a slot type.
   - **d. SCASI** – not a real standard; it is a misspelling of SCSI.

   **Remember for the exam**

   | Slot / bus | Main use |
   |---|---|
   | ISA | Very old expansion cards (8/16-bit) |
   | PCI | Sound cards, network cards |
   | AGP | Graphics cards only (1997 – mid 2000s) |
   | PCIe x16 | Modern graphics cards |
   | IDE / PATA, SATA | Hard disks and optical drives |
   | SCSI | Servers' disks and tape drives |
   | PGA, LGA, BGA | Chip packages (pin layouts), not slots |

   </details>

64. **IRQ1 is commonly assigned to ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*  
   a. It's usually open  
   b. System timer  
   c. Real time clock  
   d. Keyboard

   answer: d — Keyboard  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. Keyboard.** On a standard PC, IRQ 1 is fixed for the keyboard controller. IRQ 0 belongs to the system timer and IRQ 8 to the real-time clock.

   An **IRQ** (*Interrupt Request*) is a numbered line that a hardware device uses to get the CPU's attention. When you press a key, the keyboard controller raises IRQ 1, the CPU pauses its current work, runs the keyboard's interrupt handler, and then continues. In the classic PC there are 16 IRQ lines (0–15), handled by two *8259 PIC* (Programmable Interrupt Controller) chips joined together. IRQ 0 and IRQ 1 are reserved for the system and cannot be given to other devices.

   Why the other options are wrong:

   - **a. It's usually open** – IRQ 1 is never free; it is always taken by the keyboard.
   - **b. System timer** – this is IRQ 0.
   - **c. Real time clock** – this is IRQ 8, on the second (slave) PIC.

   **Remember for the exam**

   | IRQ | Standard device |
   |---|---|
   | 0 | System timer |
   | 1 | Keyboard |
   | 2 | Cascade to second PIC (redirected to IRQ 9) |
   | 3 | COM2 / COM4 |
   | 4 | COM1 / COM3 |
   | 5 | LPT2 or sound card |
   | 6 | Floppy disk controller |
   | 7 | LPT1 (printer port) |
   | 8 | Real-time clock (RTC) |
   | 12 | PS/2 mouse |
   | 13 | Math coprocessor (FPU) |
   | 14 / 15 | Primary / secondary IDE channel |

   </details>

65. **From what location are the 1st computer instructions available on boot up?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*  
   a. ROM BIOS  
   b. CPU  
   c. boot.ini  
   d. CONFIG.SYS

   answer: a — ROM BIOS  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. ROM BIOS.** When the computer is switched on, the CPU's very first instructions come from the BIOS program stored in ROM on the motherboard.

   At power-on, main memory (RAM) is empty, because RAM loses everything when power is off. So the CPU is built to start reading at a fixed address that points into **ROM** (*Read-Only Memory*), which keeps its contents without power. The program stored there is the **BIOS** (*Basic Input/Output System*). It first runs **POST** (*Power-On Self-Test*) to check the CPU, RAM and keyboard, then finds a bootable disk and loads the **bootloader** from its first sector. The bootloader then loads the operating system.

   Why the other options are wrong:

   - **b. CPU** – the CPU *executes* the instructions; it does not store the start-up program.
   - **c. boot.ini** – a Windows NT/XP text file on the disk that lists operating systems. It is read much later, after the bootloader runs.
   - **d. CONFIG.SYS** – a DOS configuration file on the disk, also read only after the OS starts loading.

   **Remember for the exam**

   - Boot order: Power on → BIOS (in ROM) → POST → bootloader (MBR) → OS kernel.
   - **Cold boot** = starting from power-off; **warm boot** = restart (Ctrl+Alt+Del) without cutting power.
   - **CMOS** chip stores BIOS settings (date, time, boot order) and is kept alive by a small battery.
   - Modern PCs use **UEFI**, the replacement for the old BIOS.
   - The first sector of a boot disk is the **MBR** (*Master Boot Record*), 512 bytes.

   </details>

66. **What is different between AT & ATX power supplies?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. They are identical except their shape  
   b. AT supplies use a single P1 power connector while ATX use P8 & P9  
   c. AT supplies use P8 & P9 while ATX use a single P1 power connector  
   d. AT power supplies run 120V AC current while ATX use 220V AC

   answer: c — AT supplies use P8 & P9 while ATX use a single P1 power connector  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. AT supplies use P8 & P9 while ATX use a single P1 power connector.** The old AT power supply fed the motherboard through two six-pin plugs, P8 and P9. ATX replaced them with one keyed 20-pin (later 24-pin) connector, often labelled P1.

   A **power supply unit (PSU)** converts wall AC into the low DC voltages (+5 V, +12 V, etc.) the motherboard needs. On **AT** boards the two plugs P8 and P9 looked alike, so a technician could swap them by mistake and burn the board. The safe rule was "black wires together in the middle". **ATX** (introduced by Intel in 1995) solved this with a single connector that fits only one way. ATX also added a **+3.3 V** line and a **+5 V standby** line, which lets the computer be switched on and off by software (soft power).

   Why the other options are wrong:

   - **a. Identical except shape** – they differ in connectors, voltages and power-switch design, not just shape.
   - **b.** This reverses the facts: P8/P9 belong to AT, not ATX.
   - **d.** Both types are made for the same mains voltages (usually with a 115/230 V switch or auto-range); the AC input is not the difference.

   **Remember for the exam**

   | Feature | AT | ATX |
   |---|---|---|
   | Main board connector | Two 6-pin (P8, P9) | One 20-pin, later 24-pin (P1) |
   | +3.3 V rail | No | Yes |
   | Standby power (soft-off) | No | Yes (+5 V SB) |
   | Power switch | Hard mechanical switch | Soft switch controlled by motherboard |
   | Wrong insertion possible | Yes | No (keyed) |

   </details>

67. **CRT monitor produce image by ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Laser beam  
   b. Electron beam  
   c. Light beam  
   d. ink jet

   answer: b — Electron beam  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Electron beam.** A CRT (*Cathode Ray Tube*) monitor shoots a beam of electrons at a phosphor-coated screen, and every spot the beam hits glows to form the picture.

   Inside the tube, an **electron gun** heats a cathode so that it releases electrons. A **control grid** sets how many electrons pass, which controls brightness. A **focusing system** squeezes them into a thin beam, and **deflection plates or coils** bend the beam left-right (X) and up-down (Y). The beam sweeps the screen line by line. Where it strikes the **phosphor** coating, the phosphor glows. A colour CRT has three guns, one each for red, green and blue phosphor dots.

   ![Diagram of a cathode ray tube showing the connector pins, electron gun, control grid, focusing system, X and Y deflection plates and the phosphor-coated screen hit by the electron beam](images/computer-fundamental-crt-cathode-ray-tube.png)
   *Figure: Parts of a cathode ray tube. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **a. Laser beam** – used in laser printers and optical (CD/DVD) drives, not CRT screens.
   - **c. Light beam** – LCDs control light from a backlight; a CRT makes light only when electrons hit phosphor.
   - **d. Ink jet** – an inkjet printer sprays ink drops on paper; it is not a display method.

   **Remember for the exam**

   - Phosphor glow fades quickly, so the screen must be **refreshed** many times per second.
   - **Fluorescence** = glow while the beam hits; **persistence (phosphorescence)** = glow that remains afterward.
   - **Raster scan**: beam covers the whole screen row by row (TVs, monitors). **Random (vector) scan**: beam draws only the lines of the picture.
   - Return of the beam to the left = horizontal retrace; to the top = vertical retrace.
   - LCD uses liquid crystals + backlight; LED monitors are LCDs with LED backlight.

   </details>

68. **Monitor image is refreshed at least ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. 1 times/sec  
   b. 50 times/sec  
   c. 60 time/sec  
   d. 100 times/sec

   answer: c — 60 time/sec  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. 60 times/sec.** Standard computer-graphics textbooks say a raster display must be refreshed at least about 60 times per second (60 Hz); below that, the picture visibly flickers.

   **Refresh rate** is how many times per second the whole screen picture is redrawn, measured in **hertz (Hz)**. In a CRT, the phosphor dots glow only for a very short time after the electron beam hits them, so the beam must come back and redraw them again and again. If it returns too slowly, the eye sees the dots dimming and brightening, which is called **flicker** and causes eye strain. Around 60 Hz is the accepted minimum; many CRT users preferred 75–85 Hz for a fully flicker-free picture.

   Why the other options are wrong:

   - **a. 1 time/sec** – far too slow; the screen would go dark between redraws.
   - **b. 50 times/sec** – close to the flicker limit and causes noticeable flicker on computer monitors (50 Hz was the old PAL TV field rate).
   - **d. 100 times/sec** – a good high rate, but it is not the *minimum* required.

   **Remember for the exam**

   - Refresh rate unit: **Hz** (times per second).
   - Frame rate (fps) = new images produced per second by the computer; refresh rate = times the monitor redraws.
   - **Interlacing** draws odd lines in one pass and even lines in the next, to reduce flicker at a low refresh rate.
   - Horizontal scan rate is measured in **kHz** (lines per second).
   - Modern LCD monitors: 60 Hz standard, gaming monitors 120/144/240 Hz.

   </details>

69. **What type of interface has the fastest data transfer?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Parallel  
   b. Serial  
   c. SCSI  
   d. IDE

   answer: c — SCSI  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. SCSI.** Among these four classic PC interfaces, SCSI (*Small Computer System Interface*) gives the highest data transfer rate and can also connect several devices on one bus.

   An **interface** is the connection and set of rules a device uses to send data to the computer. In the era this question comes from (early 2000s, A+ style), the **parallel port** reached only a few hundred KB/s to about 2 MB/s, the **serial (COM) port** about 115 kbit/s, and **IDE/ATA** up to 133 MB/s. **Ultra-320 SCSI** reached 320 MB/s and allowed up to 15 devices on one cable, which is why servers used it for fast disks.

   Why the other options are wrong:

   - **a. Parallel** – the printer (LPT) port; sends 8 bits at once but at low speed.
   - **b. Serial** – the old COM/RS-232 port; sends one bit at a time and is the slowest here.
   - **d. IDE** – a fast disk interface for desktops (max 133 MB/s), but slower than the fastest SCSI and limited to two devices per channel.

   Note: modern *serial* interfaces such as SATA, SAS, USB 3 and Thunderbolt are now faster than all of these, but in this question "serial" means the old COM port.

   **Remember for the exam**

   | Interface | Typical max speed | Devices |
   |---|---|---|
   | Serial (RS-232) | 115 kbit/s | 1 |
   | Parallel (LPT) | ~2 MB/s (ECP/EPP) | 1 |
   | IDE / PATA (ATA-133) | 133 MB/s | 2 per channel |
   | SATA III | 6 Gbit/s | 1 per port |
   | SCSI (Ultra-320) | 320 MB/s | 7 or 15 per bus |
   | USB 2.0 / 3.0 | 480 Mbit/s / 5 Gbit/s | up to 127 |

   </details>

70. **Simplifying the PC configuration means ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 271 (ET: N/A)]*  
   a. Disabling the keyboard  
   b. Disabling the power supply unit  
   c. Disabling the power system  
   d. Disabling some of driver software

   answer: d — Disabling some of driver software  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. Disabling some of driver software.** When troubleshooting, "simplifying the configuration" means reducing the PC to its simplest working setup by disabling or removing non-essential drivers and devices, so the faulty part can be found.

   This is a standard **fault-isolation** method. A problem may come from any of many devices, drivers or start-up programs. So the technician turns off everything that is not needed to boot (extra drivers, add-on cards, USB devices, start-up services). If the problem disappears, the items are switched back on **one at a time** until the problem returns; the last item enabled is the cause. Windows tools for this are **Safe Mode** (loads only basic drivers), **Device Manager** (disable a device) and **msconfig / clean boot** (turn off start-up items).

   Why the other options are wrong:

   - **a. Disabling the keyboard** – the keyboard is an essential input device; you need it to test the system.
   - **b. Disabling the power supply unit** – without power the PC cannot run at all, so nothing can be tested.
   - **c. Disabling the power system** – same problem; this just switches the computer off.

   **Remember for the exam**

   - Troubleshooting order: identify the problem → theory of cause → test → plan → fix → verify → document.
   - **Safe Mode** = minimum drivers; **Clean boot** = no third-party start-up programs.
   - **Last Known Good Configuration** (older Windows) restores the last working driver settings.
   - Change only **one thing at a time** so you know which change fixed the fault.

   </details>

**নিচের কোনটি output device নয়?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. monitor
   খ. microphone
   গ. printer
   ঘ. Speaker

   answer: খ — microphone

   <details>
   <summary><b>Explanation</b></summary>

   Microphone is an input device used to input audio; monitor, printer and speaker are output devices.

   </details>

### Off-topic / Misplaced Questions (22)

1. **What is the value printed by the following program? (05) \#include <stdio.h>

int f(int \*a, int n)\{

    if (n <=** *[বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB) তারিখ: ২১/১২/২০২৫ পূর্ণমান: ১০০ সময়: ২.০০ ঘণ্টা পদের নাম: সহকারী প্রোগ্রামার [bitbox it book 311]]*
   0) return 0;

    else if (\*a % 2 ==
   0) return \*a + f(a+1, n-1);

    else

        return \*a - f(a+1, n-1);

\}

int main ()\{

    int a[] = \{12, 7, 13, 4, 11, 6\};

    printf("%d", f(a,
   6) );

    return 0;

\}

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 15.** The function adds the current element when it is even and subtracts the rest of the result when it is odd. Working through the recursion gives 15. (The entry has no options, so the answer is the printed value.)

   The program:

   ```c
   int f(int *a, int n) {
       if (n <= 0) return 0;
       else if (*a % 2 == 0) return *a + f(a+1, n-1);
       else return *a - f(a+1, n-1);
   }
   int main() {
       int a[] = {12, 7, 13, 4, 11, 6};
       printf("%d", f(a, 6));
       return 0;
   }
   ```

   Here `*a` is the element the pointer `a` currently points to, and `a+1` moves to the next element. `n` counts how many elements are left. **Recursion** means the function calls itself on a smaller part of the array until the **base case** (`n <= 0`) returns 0.

   Trace it from the last call back to the first:

   - Step 1: `f(6, n=1)` → 6 is even → 6 + f(n=0) = 6 + 0 = **6**
   - Step 2: `f(11, n=2)` → 11 is odd → 11 − 6 = **5**
   - Step 3: `f(4, n=3)` → 4 is even → 4 + 5 = **9**
   - Step 4: `f(13, n=4)` → 13 is odd → 13 − 9 = **4**
   - Step 5: `f(7, n=5)` → 7 is odd → 7 − 4 = **3**
   - Step 6: `f(12, n=6)` → 12 is even → 12 + 3 = **15**

   So `printf` prints **15**.

   **Remember for the exam**

   - Always trace recursion **from the base case upward** (bottom-up); it avoids sign mistakes.
   - `x % 2 == 0` tests even; `%` is the remainder operator.
   - `*(a+1)` is the same as `a[1]`; pointer + 1 moves by one element, not one byte.
   - A subtraction inside recursion flips the sign of everything after it, so never just add or subtract all elements directly.
   - Every recursive function needs a base case, or it causes a stack overflow.

   </details>

2. **The main drawback of hill climbing is— [Hill climbing-এর প্রধান দুর্বলতা কী?]** *[Combined Bank Senior Officer (IT) Date: 17.10.2025 [bitbox it book 218]]*  
   (a) Expands all nodes  
   (b) Requires heuristic functions  
   (c) Can get stuck in local optima  
   (d) Uses too much memory

   answer: c — Can get stuck in local optima  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Can get stuck in local optima.** Hill climbing always moves to a better neighbouring state and stops when no neighbour is better, so it can stop on a small peak (a *local maximum*) instead of the best peak (the *global maximum*).

   **Hill climbing** is a *local search* algorithm in AI. It starts from one state, looks only at its immediate neighbours, and moves to the neighbour with the higher value of the *objective function* (the score it is trying to maximise). It keeps no search tree and never goes back. This makes it fast and light on memory, but "greedy": it cannot go downhill even when going down a little would lead to a higher peak later.

   ![Hill climbing state-space landscape showing the current state, a local maximum, a flat local maximum, a shoulder and the global maximum](images/ai-and-ml-hill-climbing-state-space.webp)
   *Figure: State-space landscape for hill climbing. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Expands all nodes** – that is exhaustive search like BFS; hill climbing looks only at the current state's neighbours.
   - **(b) Requires heuristic functions** – it does use an evaluation function, but this is a normal feature of informed search, not its main drawback.
   - **(d) Uses too much memory** – the opposite is true; it stores only the current state, so memory use is very small.

   **Remember for the exam**

   | Problem | Meaning |
   |---|---|
   | Local maximum | A peak higher than its neighbours but lower than the global maximum |
   | Plateau (flat local maximum) | Flat area where all neighbours have the same value, so no direction is better |
   | Shoulder | A plateau that still has an uphill edge |
   | Ridge | A higher area with a slope that single moves cannot climb directly |

   - Fixes: **random-restart** hill climbing, **stochastic** hill climbing, **simulated annealing** (sometimes accepts worse moves), backtracking.
   - Hill climbing is also called **greedy local search**.

   </details>

3. **(a) Find the output of this program.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 230]]*

   <details>
   <summary><b>Explanation</b></summary>

   **No answer can be given: the program is missing.** The entry asks to "find the output of this program", but the program code was not copied into the question, and there are no options.

   This was part (a) of a written question in the source paper. To answer a "find the output" question, you would trace the code line by line, keeping a small table of every variable's value after each statement, and write down exactly what each `printf` (or `cout`) prints, including spaces and new lines.

   **Remember for the exam**

   - Trace loops one iteration at a time and note the loop variable after each pass.
   - Watch for `i++` (use, then increase) versus `++i` (increase, then use).
   - Integer division in C drops the fraction: `7 / 2` is `3`.
   - `printf("%d", 'A')` prints `65`, the ASCII code.

   </details>

4. **(b) Class C has some features. Class D uses all features of Class C and has some extra features of its own. Identify the concept used here in Object-Oriented Programming (OOP) and explain with an example.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 230]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Inheritance.** When Class D gets all the features of Class C and then adds its own extra features, the OOP concept is *inheritance*: D is the *derived* (child) class and C is the *base* (parent) class.

   **Inheritance** lets a new class reuse the data members and methods of an existing class without writing them again. The child class can also add new members or change (override) inherited ones. This gives **code reuse** and an *"is-a"* relationship: a Dog *is an* Animal.

   Example in C++:

   ```cpp
   #include <iostream>
   using namespace std;

   class Animal {                 // Class C (base)
   public:
       void eat()   { cout << "Eating\n"; }
       void sleep() { cout << "Sleeping\n"; }
   };

   class Dog : public Animal {    // Class D (derived)
   public:
       void bark()  { cout << "Barking\n"; }
   };

   int main() {
       Dog d;
       d.eat();    // inherited from Animal
       d.sleep();  // inherited from Animal
       d.bark();   // Dog's own extra feature
       return 0;
   }
   ```

   `Dog` never defines `eat()` or `sleep()`, yet it can use them, because it inherits them from `Animal`. It also adds `bark()`, which `Animal` does not have.

   ![Five types of inheritance: single, multiple, multilevel, hierarchical and hybrid](images/oop-types-of-inheritance.jpg)
   *Figure: Types of inheritance. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Type | Shape |
   |---|---|
   | Single | A → B |
   | Multilevel | A → B → C |
   | Hierarchical | A → B, A → C |
   | Multiple | A, B → C (C++ yes; Java only through interfaces) |
   | Hybrid | A mix of the above |

   - Java keyword: `extends`; C++ syntax: `class D : public C`.
   - Private members of the base class are not directly accessible in the child.
   - The four OOP pillars: encapsulation, inheritance, polymorphism, abstraction.

   </details>

5. **(a) Let A= \{1,2,3,4,5,6,7,8\}. If five integers are selected from A, prove that at least one pair of the selected integers has a sum of 9. Use the Pigeonhole Principle.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 231]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer (proof):** Split A into four pairs that each add up to 9: {1, 8}, {2, 7}, {3, 6}, {4, 5}. Choosing 5 numbers from only 4 pairs forces two of them into the same pair, and that pair sums to 9.

   The **Pigeonhole Principle** says: if you put more than *n* items (pigeons) into *n* boxes (pigeonholes), at least one box must hold two or more items.

   Proof step by step:

   - Step 1: Every number in A = {1, 2, …, 8} has exactly one partner that makes 9: 1+8, 2+7, 3+6, 4+5.
   - Step 2: These give 4 disjoint pairs, and together they cover all 8 numbers. Treat each pair as a *pigeonhole*, so there are 4 holes.
   - Step 3: The 5 selected integers are the *pigeons*. Each one falls into the hole (pair) it belongs to.
   - Step 4: 5 pigeons into 4 holes means at least one hole gets 2 pigeons (because 5 > 4).
   - Step 5: The only two numbers in a hole are partners, so those two selected numbers add up to 9. ∎

   Why 5 is needed: choosing 4 numbers, one from each pair (e.g. 1, 2, 3, 4), gives no pair summing to 9. So 5 is the smallest number that guarantees it.

   **Remember for the exam**

   - Basic form: n + 1 pigeons in n holes → some hole has ≥ 2.
   - Generalised form: N items in k boxes → some box has at least ⌈N/k⌉ items.
   - Classic examples: among 13 people, two share a birth month; among 367 people, two share a birthday.
   - The hard part is always **choosing the right pigeonholes** (here, the pairs that sum to 9).

   </details>

6. **A signal has a frequency range of 300 Hz to 3400 Hz. A Pulse Code Modulation (PCM) system is used to digitize the signal. The maximum quantization error is \\pm\\Delta/2 = \\pm 1\\% full scale, and the signal voltage ranges from -1 V to +1 V. Determine the number of bits per sample (n) and the bit rate of the PCM system.** *[Dhaka Power Distribution Company Limited Assistant Engineer (ICT) Exam Date: 17.10.2025 Time: 1 Hour, Total Marks: 100 (MCQ: 20, Written: 8×10 = 80) [bitbox it book 237]]*

   <details>
   <summary><b>Explanation</b></summary>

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

   </details>

7. **Select the correct sentence from the following options. [ নিচের কোন বাক্যটি ব্যাকরণগতভাবে সঠিক? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 495]]*  
   (a) The man was tall who stole my bag  
   (b) The man stole my bag who was tall  
   (c) The man who stole my bag was tall  
   (d) The man was tall who is stealing my bag

   answer: c — The man who stole my bag was tall  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) The man who stole my bag was tall.** A relative clause ("who stole my bag") must come right after the noun it describes ("the man"); only option (c) does this.

   A **relative clause** is a group of words that starts with *who, which, that, whose* or *whom* and gives more information about a noun. The rule is simple: keep it **next to** the noun it describes. In (c), "who stole my bag" sits right after "The man", so the meaning is clear: the man (the one who stole my bag) was tall. The main sentence is "The man … was tall".

   Why the other options are wrong:

   - **(a) The man was tall who stole my bag** – the clause is separated from "the man" by "was tall"; this split is awkward and not standard.
   - **(b) The man stole my bag who was tall** – now "who was tall" sits next to "my bag", so it seems the *bag* was tall. This is a misplaced modifier.
   - **(d) The man was tall who is stealing my bag** – misplaced clause, and the tenses clash: "was" (past) with "is stealing" (present).

   **Remember for the exam**

   - *Who* for people, *which* for things, *that* for both (in defining clauses).
   - *Whose* shows possession: "the boy whose pen I took".
   - *Whom* is the object form: "the man whom I met".
   - A **misplaced modifier** is a describing phrase placed next to the wrong word, e.g. "I saw a dog running in my pyjamas".
   - Non-defining clauses take commas and never use *that*: "My father, who is a doctor, …".

   </details>

8. **Number of steps required to reach ‘aab’ from A \\to aA \\mid a \\mid b—[ A \\to aA \\mid a \\mid b থেকে ‘aab’ পেতে কয়টি ধাপ লাগে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 500]]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 1

   answer: b — 3  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 3.** The derivation is A ⇒ aA ⇒ aaA ⇒ aab, which uses the grammar's rules exactly three times.

   A **grammar** gives rules (called *productions*) for building strings. Here the rules are:

   - A → aA (write an `a` and keep the variable A)
   - A → a (write a final `a`)
   - A → b (write a final `b`)

   A **derivation step** means applying one rule once, written with ⇒. We want the string `aab`: two `a`s followed by a `b`.

   - Step 1: A ⇒ aA (use A → aA)
   - Step 2: aA ⇒ aaA (use A → aA again)
   - Step 3: aaA ⇒ aab (use A → b)

   There is no way to do it in fewer steps, because each step adds exactly one terminal symbol and `aab` has three symbols.

   Why the other options are wrong:

   - **(a) 4** – one step too many; no extra rule is needed.
   - **(c) 2** – two steps produce only two symbols (e.g. `ab` or `aa`).
   - **(d) 1** – one step gives only `aA`, `a` or `b`.

   **Remember for the exam**

   - This grammar is **right-linear (regular)**: every rule is A → xB or A → x. It generates `a*a | a*b`, i.e. strings of a's ending in a or b.
   - For such grammars, the number of derivation steps = length of the string.
   - **Terminals** are lowercase symbols that appear in the final string; **variables (non-terminals)** are uppercase and get replaced.
   - Leftmost derivation replaces the leftmost variable first; here there is only one variable, so leftmost and rightmost are the same.

   </details>

9. **To keep track of how many frames have been allocated, how many are there, and how many are available, the operating system maintains a—[ কতগুলো ফ্রেম বরাদ্দ হয়েছে, কতগুলো আছে এবং কতগুলো খালি—এগুলো ট্র্যাক করার জন্য OS কী রাখে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 500]]*  
   (a) Memory table  
   (b) Page table  
   (c) Mapping table  
   (d) Frame table

   answer: d — Frame table  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Frame table.** The OS keeps a *frame table* with one entry for each physical frame of memory, showing whether the frame is free or allocated, and if allocated, to which page of which process.

   In **paging**, physical memory (RAM) is divided into fixed-size blocks called **frames**, and each process's logical memory is divided into blocks of the same size called **pages**. When a process needs memory, the OS must quickly know which frames are free. So it keeps one system-wide **frame table**: entry *i* describes frame *i* (free/allocated, owner process, page number). This tells the OS how many frames exist, how many are allocated and how many are available.

   ![Paging: the CPU's logical address (page number p, offset d) is translated through the page table to a frame number f in physical memory](images/operating-system-paging-pages-to-frames.webp)
   *Figure: Pages of a process mapped to frames of physical memory through a page table. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(a) Memory table** – not the standard name of this OS structure.
   - **(b) Page table** – one per *process*; it maps that process's pages to frames, but it does not show which frames in the whole system are free.
   - **(c) Mapping table** – a general term, not the specific paging structure.

   **Remember for the exam**

   | Structure | One per | Entries indexed by | Purpose |
   |---|---|---|---|
   | Page table | Process | Page number | Page → frame mapping |
   | Frame table | System | Frame number | Free/allocated status of each frame |
   | Inverted page table | System | Frame number | Combines both: which (process, page) is in each frame |
   | TLB | CPU (hardware cache) | Recent pages | Speeds up page-table lookups |

   - Page size = frame size. Paging removes **external fragmentation** but can cause **internal fragmentation**.

   </details>

10. **An increase in a computer’s RAM leads to a typical improvement in performance because—[ RAM বাড়ালে সাধারণত পারফরম্যান্স কেন বাড়ে? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 501]]*  
   (a) Virtual memory increases  
   (b) Fewer segmentation faults occur  
   (c) A larger RAM is faster  
   (d) Fewer page faults occur

   answer: d — Fewer page faults occur  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Fewer page faults occur.** With more RAM, more of each program's pages can stay in memory, so the CPU less often has to fetch a missing page from the slow disk.

   In **virtual memory**, a program's pages are kept partly in RAM and partly on disk (in the swap file). A **page fault** happens when the CPU needs a page that is not in RAM. The OS must then stop the process, read the page from disk and maybe throw another page out. Disk access is thousands of times slower than RAM, so page faults are very costly. Extra RAM gives more frames, so more pages stay resident and page faults (and *thrashing*, constant swapping) go down.

   Why the other options are wrong:

   - **(a) Virtual memory increases** – virtual memory size depends on the address space and swap space, not on how much RAM is installed.
   - **(b) Fewer segmentation faults occur** – a segmentation fault is an illegal memory access (a program bug); more RAM does not fix bugs.
   - **(c) A larger RAM is faster** – RAM speed depends on its type and clock (DDR4, DDR5), not on its size.

   **Remember for the exam**

   - **Page hit**: page found in RAM. **Page fault**: page not in RAM, loaded from disk.
   - **Thrashing**: the system spends more time swapping pages than running programs; cure = more RAM or fewer processes.
   - **Belady's anomaly**: with FIFO replacement, more frames can sometimes cause *more* page faults.
   - Effective access time = (1 − p) × memory time + p × page-fault service time, where p = page-fault rate.
   - Replacement policies: FIFO, LRU, Optimal (lowest faults, used as a benchmark).

   </details>

11. **What type of variable should be used to store data that is important throughout an object’s life span?[ একটি অবজেক্টের জীবনকাল জুড়ে গুরুত্বপূর্ণ ডেটা সংরক্ষণ করতে কোন ধরনের ভেরিয়েবল ব্যবহার করা উচিত? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 504]]*  
   (a) A reference variable  
   (b) A method variable  
   (c) An instance variable  
   (d) A parameter variable

   answer: c — An instance variable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) An instance variable.** An instance variable is created when the object is created and lives as long as the object lives, so it is the right place for data the object needs throughout its life.

   In OOP, a **class** is a blueprint and an **object** is one thing built from it. Variables declared inside a class but outside any method are **instance variables** (also called *fields* or *attributes*). Every object gets its own copy, and the values stay there between method calls. For example, a `BankAccount` object keeps its `balance` for its whole life, so `balance` should be an instance variable.

   ```java
   class BankAccount {
       private double balance;          // instance variable: lives with the object

       void deposit(double amount) {    // amount: parameter variable
           double fee = 0.5;            // fee: local (method) variable
           balance = balance + amount - fee;
       }
   }
   ```

   `amount` and `fee` disappear when `deposit()` ends, but `balance` keeps its value.

   Why the other options are wrong:

   - **(a) A reference variable** – any variable that holds an object's address; it describes the *type*, not how long the data lives. A local reference dies when its method ends.
   - **(b) A method variable** – a local variable that exists only while the method runs.
   - **(d) A parameter variable** – receives a value when the method is called and disappears when the method returns.

   **Remember for the exam**

   | Variable | Declared | Lifetime | Default value (Java) |
   |---|---|---|---|
   | Local | Inside a method/block | Until the method/block ends | None (must initialise) |
   | Parameter | In method header | Until the method returns | Value passed by caller |
   | Instance | In class, no `static` | As long as the object | 0, false or null |
   | Class (static) | In class, with `static` | Whole program; shared by all objects | 0, false or null |

   </details>

12. **Level order traversal of a rooted tree can be done by starting from root and performing—[ একটি রুটেড ট্রির লেভেল অর্ডার ট্রাভার্সাল (Level order traversal) নিচের কোনটি সম্পাদন করে করা যায়? ]** *[Bankers' Selection Committee Secretariat Post: Senior Office (IT); Date: 04 October, 2024 Exam Taker: ANZA; Post: 222 [bitbox it book 507]]*  
   (a) Deep search  
   (b) Root search  
   (c) Depth first search  
   (d) Breadth first search

   answer: d — Breadth first search  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Breadth first search.** Level order traversal visits the root, then all nodes at depth 1, then all at depth 2, and so on, which is exactly how breadth first search (BFS) explores.

   **BFS** visits nodes "level by level", using a **queue** (first in, first out):

   - Step 1: Put the root in the queue.
   - Step 2: Take the front node out, visit it, and add its children to the back of the queue.
   - Step 3: Repeat until the queue is empty.

   Because children always join behind the nodes already waiting, every node of one level is visited before any node of the next level.

   ![A binary tree with root 5; level 1: 12, 13; level 2: 7, 14, 2; level 3: 17, 23, 27, 3, 8, 11](images/computer-fundamental-level-order-traversal-tree.jpg)
   *Figure: Example tree for level order traversal. Source: GeeksforGeeks.*

   For this tree, level order (BFS) gives: **5, 12, 13, 7, 14, 2, 17, 23, 27, 3, 8, 11**.

   Why the other options are wrong:

   - **(a) Deep search** – not a standard traversal name.
   - **(b) Root search** – not a standard traversal name either.
   - **(c) Depth first search** – DFS goes down one branch to the bottom before trying the next branch; it gives preorder, inorder or postorder, not level order.

   **Remember for the exam**

   | Traversal | Order | Data structure |
   |---|---|---|
   | Level order (BFS) | Level by level | Queue |
   | Preorder (DFS) | Root, Left, Right | Stack / recursion |
   | Inorder (DFS) | Left, Root, Right (gives sorted order in a BST) | Stack / recursion |
   | Postorder (DFS) | Left, Right, Root | Stack / recursion |

   - Time for every traversal: O(n). BFS also finds shortest paths in unweighted graphs.

   </details>

13. **Read the passage and answer the following questions.** *[Bangladesh Institute of Development Studies Programmer; Date: 06 July, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [bitbox it book 482]]*

   <details>
   <summary><b>Explanation</b></summary>

   **No answer can be given: the passage and its questions are missing.** The entry only says "Read the passage and answer the following questions", but neither the passage nor the questions were copied, and there are no options.

   This was a reading-comprehension item in the source paper. For such questions, the usual method is:

   - Read the questions first, so you know what to look for.
   - Read the passage once for the main idea, then go back for details.
   - Answer from the passage only, not from your own knowledge.
   - For "main idea" or "suitable title" questions, choose the option that covers the whole passage, not one paragraph.
   - For word-meaning questions, check the word in its sentence, because the meaning depends on context.

   </details>

14. **c) CPU Scheduling কি? ২টি CPU Scheduling algorithm এর নাম লিখুন।** *[Titas Gas Distribution Company Limited Post: Sub Assistant Enginner; Date: 24 May, 2024 Exam Taker: BUET; Total:MCQ:20, Written:40 [compact it 449]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** CPU scheduling is the job of the operating system that decides which process in the ready queue gets the CPU next. Two CPU scheduling algorithms are **First Come First Served (FCFS)** and **Round Robin (RR)**.

   A **process** is a program in execution. Many processes may be ready to run, but one CPU core can run only one at a time. The ready processes wait in the **ready queue**, and the **CPU scheduler** (short-term scheduler) picks one of them. The **dispatcher** then gives the CPU to that process. Good scheduling keeps the CPU busy and keeps waiting time and response time low.

   ![Processes P1, P2, P3 wait in the ready queue; the scheduler picks one and the CPU runs P1](images/operating-system-ready-queue-scheduler-cpu.webp)
   *Figure: The scheduler picks a process from the ready queue for the CPU. Source: GeeksforGeeks.*

   The two algorithms:

   - **FCFS** – the process that arrives first runs first, until it finishes (non-preemptive). Simple, but a long job can make short jobs wait (the *convoy effect*).
   - **Round Robin** – each process gets a fixed small time slice (*time quantum*); when it runs out, the process goes to the back of the queue (preemptive). Good for time-sharing systems.

   **Remember for the exam**

   | Algorithm | Preemptive? | Starvation? | Key point |
   |---|---|---|---|
   | FCFS | No | No | Convoy effect |
   | SJF | No | Yes | Minimum average waiting time |
   | SRTF | Yes | Yes | Preemptive SJF |
   | Priority | Either | Yes (fix: aging) | Highest priority first |
   | Round Robin | Yes | No | Time quantum; fair |
   | Multilevel queue | Either | Possible | Separate queues by process type |

   - Criteria: CPU utilisation, throughput, turnaround time, waiting time, response time.

   </details>

15. **Who is the author of the drama 'You never can tell'?** *[Bankers' Selection Committee Secretariat Post: Senior Office (ICT); Date: 17 May, 2024 Exam Taker: ANZA; Post: 156, MCQ [compact it 406]]*  
   a. William Shakespeare  
   b. George Bernard Shaw  
   c. Ben Jonson  
   d. Christopher Marlowe

   answer: b — George Bernard Shaw  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. George Bernard Shaw.** *You Never Can Tell* is a four-act comedy that Shaw wrote in 1897 and published in 1898 in his collection *Plays Pleasant*.

   The play follows the Clandon family, who come back to England after many years and meet Valentine, a young dentist, and, by chance, the father they never knew. A wise old waiter keeps saying "you never can tell", which gives the play its title. It is a light, witty comedy that also mocks Victorian social customs.

   Why the other options are wrong:

   - **a. William Shakespeare** – Elizabethan playwright of *Hamlet*, *Macbeth* and *Twelfth Night*.
   - **c. Ben Jonson** – Shakespeare's contemporary, known for *Volpone* and *Every Man in His Humour*.
   - **d. Christopher Marlowe** – wrote *Doctor Faustus* and *Tamburlaine the Great*.

   **Remember for the exam**

   | Play by G. B. Shaw | Note |
   |---|---|
   | *Arms and the Man* | Anti-romantic comedy about war (a "Play Pleasant") |
   | *Candida* | Another "Play Pleasant" |
   | *Mrs Warren's Profession* | A "Play Unpleasant" |
   | *Man and Superman* | Philosophy of the "Life Force" |
   | *Pygmalion* | Basis of the musical *My Fair Lady* |
   | *Saint Joan* | About Joan of Arc |

   - Shaw (1856–1950) was an Irish playwright; Nobel Prize in Literature 1925.

   </details>

16. **Write a C program to check whether a given integer is a palindrome number or not.** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 381-382]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** Reverse the digits of the number and compare the reversed number with the original. If both are equal, the number is a palindrome.

   A **palindrome number** reads the same forwards and backwards, for example 121, 1331 or 7. To reverse an integer we use two operators: `% 10` gives the last digit, and `/ 10` removes the last digit (integer division).

   ```c
   #include <stdio.h>

   int main() {
       int n, temp, digit, reversed = 0;

       printf("Enter an integer: ");
       scanf("%d", &n);

       temp = n;                         /* keep the original n safe */
       if (temp < 0) temp = -temp;       /* work with the absolute value */

       while (temp > 0) {
           digit = temp % 10;            /* take the last digit */
           reversed = reversed * 10 + digit;  /* append it */
           temp = temp / 10;             /* drop the last digit */
       }

       if (n >= 0 && n == reversed)
           printf("%d is a palindrome number.\n", n);
       else
           printf("%d is not a palindrome number.\n", n);

       return 0;
   }
   ```

   Trace for n = 121:

   - Step 1: digit = 1, reversed = 0 × 10 + 1 = 1, temp = 12
   - Step 2: digit = 2, reversed = 1 × 10 + 2 = 12, temp = 1
   - Step 3: digit = 1, reversed = 12 × 10 + 1 = 121, temp = 0 → loop stops
   - 121 == 121, so the output is "121 is a palindrome number."

   For n = 123 the reversed value is 321, which is not equal, so it is not a palindrome. A negative number such as −121 is not treated as a palindrome, because of the minus sign.

   **Remember for the exam**

   - `n % 10` → last digit; `n / 10` → number without its last digit.
   - Same loop also gives **sum of digits** (`sum += digit`) and **count of digits** (`count++`).
   - **Armstrong number**: sum of each digit raised to the number of digits equals the number (153 = 1³ + 5³ + 3³).
   - Time complexity: O(d), where d is the number of digits.

   </details>

17. **Multi Programming (Or Multi-tasking) enables more than a single process to apparently execute simultaneously. How is this achieved on a uniprocessor?** *[Bakhrabad Gas Distribution Company limited (BGDCL) Post: Assistant Engineer Date: 15 March, 2024 Exam Taker: BUET Marks: 20 MCQ; Written: 5\*8=40 [bitbox it book 383]]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer:** On a single CPU, multiprogramming is achieved by **time-sharing the CPU with fast context switching**. The OS runs one process for a short time, then saves its state and switches to another, so quickly that all of them appear to run at the same time.

   A uniprocessor can execute only one instruction stream at any instant, so the "simultaneous" running is only apparent (this is called **concurrency**, not true **parallelism**). It works like this:

   - Several processes are kept in memory, waiting in the **ready queue**.
   - The **CPU scheduler** picks one process and the **dispatcher** gives it the CPU.
   - The process runs until its **time slice** (quantum) ends, signalled by a **timer interrupt**, or until it **blocks** for I/O (e.g. waiting for the disk or keyboard).
   - The OS then performs a **context switch**: it saves the current process's registers, program counter and other state in its **PCB** (*Process Control Block*), and loads the saved state of the next process.
   - This repeats every few milliseconds. Since the CPU switches so fast, the user sees all programs making progress together.

   A big gain comes from overlapping CPU work with I/O: while one process waits for slow I/O, another uses the CPU, so the CPU is rarely idle.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Multiprogramming | Several programs in memory; CPU switches when one waits for I/O |
   | Multitasking / time-sharing | CPU switches on a timer too, giving quick response to users |
   | Multiprocessing | More than one CPU; true parallel execution |
   | Context switch | Saving one process's state and loading another's; pure overhead |
   | PCB | Stores process ID, state, program counter, registers |
   | Concurrency vs parallelism | Interleaved on one CPU vs at the same time on many CPUs |

   </details>

18. **GPT stands for— [ GPT এর পূর্ণরূপ হলো— ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 343]]*  
   (a) Generative Pre-trained Transformer  
   (b) Generative Program Technology  
   (c) Generative Process Technology  
   (d) Generative Pre-trained Technology

   answer: a — Generative Pre-trained Transformer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Generative Pre-trained Transformer.** GPT is a family of large language models built by OpenAI; the name describes what the model does (generates text), how it is trained (pre-trained on huge text data) and its design (the Transformer).

   Each word in the name has a meaning:

   - **Generative** – the model *creates* new content, predicting the next word again and again to form sentences.
   - **Pre-trained** – it is first trained on a very large collection of text to learn language patterns, and later fine-tuned for specific tasks such as chatting.
   - **Transformer** – the neural-network architecture it uses, introduced by Google researchers in the 2017 paper "Attention Is All You Need". Its key idea is *self-attention*, which lets the model weigh how each word relates to every other word in a sentence.

   OpenAI released GPT-1 in 2018; ChatGPT (launched November 2022) is a chat application built on GPT models.

   Why the other options are wrong:

   - **(b) Generative Program Technology**, **(c) Generative Process Technology**, **(d) Generative Pre-trained Technology** – made-up expansions; the "T" stands for *Transformer*, an architecture, not "Technology".

   **Remember for the exam**

   | Acronym | Full form |
   |---|---|
   | GPT | Generative Pre-trained Transformer (OpenAI) |
   | BERT | Bidirectional Encoder Representations from Transformers (Google) |
   | LLM | Large Language Model |
   | NLP | Natural Language Processing |
   | GAN | Generative Adversarial Network |
   | RNN / LSTM | Recurrent Neural Network / Long Short-Term Memory |

   </details>

19. **Let P be a singly linked list. Let Q be the pointer to an intermediate node x in the list. What is the worst-case time complexity of the best known algorithm to delete the node x from the list? [ সিংগলি লিঙ্কড লিস্ট থেকে একটি নোড (x) ডিলিট করার ওর্স্ট-কেস টাইম কমপ্লেক্সিটি কত? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 347]]*  
   (A) O(n)  
   (B) O(log2 n)  
   (C) O(log n)  
   (D) O(1)

   answer: D — O(1)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (D) O(1).** Because x is an *intermediate* node (it always has a next node), we can copy the next node's data into x and then unlink that next node. This takes a fixed number of steps, whatever the list length.

   In a **singly linked list**, each node has data and one pointer, `next`, to the following node. Normally, to delete a node you must change the `next` pointer of the node *before* it, and finding that previous node means walking from the head P, which takes O(n). But here we are given a pointer Q directly to x, and x is not the last node. So we use the "copy and skip" trick:

   ```c
   struct Node *temp = Q->next;   /* the node after x */
   Q->data = temp->data;          /* copy its data into x */
   Q->next = temp->next;          /* skip over it */
   free(temp);                    /* delete the old next node */
   ```

   After this, the list looks exactly as if x had been removed. These four statements take constant time, **O(1)**.

   Why the other options are wrong:

   - **(A) O(n)** – this is the cost of the ordinary method that walks from the head to find x's predecessor. It is needed only when x is the *last* node, which the question rules out by saying "intermediate".
   - **(B) O(log₂ n)** and **(C) O(log n)** – a linked list has no random access or ordering to support binary-search-like steps, so logarithmic time does not apply.

   **Remember for the exam**

   | Operation on singly linked list | Time |
   |---|---|
   | Insert / delete at head | O(1) |
   | Delete a given intermediate node (copy trick) | O(1) |
   | Delete last node / node needing predecessor | O(n) |
   | Search for a value | O(n) |
   | Access k-th element | O(n) |
   | Delete given node in a **doubly** linked list | O(1) (has a `prev` pointer) |

   </details>

20. **Which of the following is not a storage class specifier in C? [ নিচের কোনটি C ল্যাঙ্গুয়েজে স্টোরেজ ক্লাস নয়? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 348]]*  
   (A) auto  
   (B) register  
   (C) static  
   (D) extern (E) volatile

   answer: E — volatile  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (E) volatile.** C has four storage class specifiers: `auto`, `register`, `static` and `extern`. `volatile` is a *type qualifier*, not a storage class.

   A **storage class** tells the compiler *where* a variable is stored, its *scope* (where it can be used), its *lifetime* (how long it exists) and its *default value*. A **type qualifier** instead adds a special property to the type. `volatile` tells the compiler that the variable's value may change at any time from outside the program (for example, by hardware or an interrupt routine), so the compiler must read it from memory every time and must not optimise those reads away.

   ```c
   volatile int status_flag;   /* type qualifier: always re-read from memory */
   static int counter = 0;     /* storage class: keeps value between calls */
   ```

   ![Table of C storage classes auto, extern, static and register with their storage location, initial value, scope and lifetime](images/c-programming-storage-classes-overview.webp)
   *Figure: Storage classes in C. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(A) auto** – default storage class for local variables; stored on the stack.
   - **(B) register** – asks the compiler to keep the variable in a CPU register for speed; you cannot take its address with `&`.
   - **(C) static** – keeps its value for the whole program run; a static local is initialised only once.
   - **(D) extern** – declares a global variable defined in another file.

   **Remember for the exam**

   - Type qualifiers in C: `const`, `volatile`, `restrict` (C99), `_Atomic` (C11).
   - `typedef` is grouped with storage class specifiers in the C grammar only for syntax convenience; C11 also adds `_Thread_local`.
   - Default value: auto/register → garbage; static/extern → 0.
   - Only one storage class specifier is allowed per declaration (except `_Thread_local` with static/extern).

   </details>

21. **In C, static storage class cannot be used with: [ C-তে static কীওয়ার্ডটি নিচের কোনটির সাথে ব্যবহার করা যায় না? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Global variable  
   (B) Function parameter  
   (C) Function name  
   (D) Local variable

   answer: B — Function parameter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) Function parameter.** In C, the only storage class you may write on a function parameter is `register`. Writing `static` on a parameter is not allowed.

   A *storage class* tells the compiler where a variable lives, how long it lives (its *lifetime*) and who can see it (its *scope*). C has four: `auto`, `register`, `static` and `extern`.

   A function parameter is created fresh every time the function is called and is destroyed when the call ends. A `static` variable does the opposite: it is created once and keeps its value for the whole run of the program. These two ideas clash, so the C standard forbids `static` (and `extern`) in a parameter list. Only `register` is accepted there.

   ```c
   void f(static int x);    /* error: static not allowed on a parameter */
   void g(register int x);  /* OK */
   ```

   Why the other options are wrong:

   - **(A) Global variable** — `static int count;` at file level is legal. It hides the variable from other files.
   - **(C) Function name** — `static void helper(void)` is legal. It makes the function visible only inside its own file.
   - **(D) Local variable** — `static int calls = 0;` inside a function is legal. It keeps its value between calls.

   **Remember for the exam**

   | Storage class | Default value | Scope | Lifetime |
   |---|---|---|---|
   | `auto` | garbage | inside the block | until the block ends |
   | `register` | garbage | inside the block | until the block ends |
   | `static` | 0 | inside the block (or file) | whole program |
   | `extern` | 0 | global, across files | whole program |

   - Default storage class of a local variable: `auto`.
   - You cannot take the address (`&`) of a `register` variable.
   - `static` on a global variable or function = *internal linkage* (visible in one file only).

   </details>

22. **Which of the following storage classes have global visibility in C/C++? [ কোন স্টোরেজ ক্লাসের গ্লোবাল ভিজিবিলিটি (দৃশ্যমানতা) আছে? ]** *[Bankers' Selection Committee Secretariat Post: Assistant Programmer; Date: 15 Feb, 2024 Exam Taker: ANZA; Post: 35 [bitbox it book 349]]*  
   (A) Auto  
   (B) Extern  
   (C) Static  
   (D) Register

   answer: B — Extern  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (B) Extern.** An `extern` variable is global: it can be seen in every function and even in other source files of the same program.

   The keyword `extern` means "this variable is defined somewhere else; just use it here". The real variable is defined once, outside all functions, in one file. Any other file can then write `extern int total;` and use that same variable. This is called *external linkage* — the name is shared across the whole program. An `extern` variable lives from the start to the end of the program and starts at 0 by default.

   ![Table of the four C storage classes auto, extern, static and register with their storage place, initial value, scope and lifetime](images/c-programming-storage-classes-overview.webp)
   *Figure: Storage classes in C. Source: GeeksforGeeks.*

   ```c
   /* file1.c */  int total = 10;
   /* file2.c */  extern int total;   /* same variable as in file1.c */
   ```

   Why the other options are wrong:

   - **(A) Auto** — the default for local variables. Visible only inside its block.
   - **(C) Static** — a static local is visible only in its block; a static global is visible only in its own file. It is never visible across files.
   - **(D) Register** — a local variable kept (if possible) in a CPU register. Visible only inside its block.

   **Remember for the exam**

   - Global visibility across files → `extern`.
   - Keeps its value between function calls → `static`.
   - Fastest access, no `&` allowed → `register`.
   - Default for local variables → `auto`.
   - `static` and `extern` variables start at 0; `auto` and `register` start with a garbage value.
   - `extern int x;` only *declares* (no memory). `int x;` at file level *defines* (memory is given).

   </details>

## Software Types & Classification (48)

1. **Which one is not a web browser?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 819]*  
   (a) Google Chrome  
   (b) Mozilla Firefox  
   (c) Microsoft Edge  
   (d) Microsoft Excel

   answer: d — Microsoft Excel  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Microsoft Excel.** Excel is a spreadsheet program, not a web browser.

   A *web browser* is application software that fetches web pages from the Internet and shows them on the screen. You type a web address (URL) and the browser requests the page using HTTP/HTTPS, then draws its text, pictures and videos. Google Chrome, Mozilla Firefox and Microsoft Edge all do this job.

   Microsoft Excel belongs to Microsoft Office. It works with rows, columns and cells to store numbers and do calculations, charts and formulas. It is not made for browsing websites.

   Why the other options are wrong:

   - **(a) Google Chrome** — web browser made by Google.
   - **(b) Mozilla Firefox** — open-source web browser made by Mozilla.
   - **(c) Microsoft Edge** — Microsoft's web browser that replaced Internet Explorer.

   **Remember for the exam**

   | Type | Examples |
   |---|---|
   | Web browser | Chrome, Firefox, Edge, Safari, Opera, Internet Explorer, Lynx (text-only) |
   | Search engine | Google, Bing, Yahoo, DuckDuckGo, Baidu |
   | Spreadsheet | MS Excel, Google Sheets, LibreOffice Calc |
   | Word processor | MS Word, Google Docs, LibreOffice Writer |

   - First graphical browser that became popular: Mosaic (1993).
   - Default browser of Apple devices: Safari.

   </details>

2. **Which of the following is an example of an Operating System (OS)?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 820]*  
   (a) Microsoft Word  
   (b) Windows  
   (c) Google Chrome  
   (d) MySQL

   answer: b — Windows  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Windows.** Windows is an operating system made by Microsoft.

   An *operating system (OS)* is system software that manages the computer's hardware and gives a base on which other programs run. It handles the CPU (process management), memory, files, input/output devices and security. Without an OS, programs like Word or Chrome could not run. Windows does all of these jobs, so it is an OS.

   Why the other options are wrong:

   - **(a) Microsoft Word** — application software (a word processor) that runs *on top of* an OS.
   - **(c) Google Chrome** — application software (a web browser).
   - **(d) MySQL** — a database management system (DBMS), also an application that runs on an OS.

   **Remember for the exam**

   | Software type | Job | Examples |
   |---|---|---|
   | Operating system | manages hardware, runs programs | Windows, Linux, macOS, Unix, Android, iOS |
   | Utility software | maintenance tasks | antivirus, disk cleanup, file compression |
   | Language translator | turns code into machine code | compiler, interpreter, assembler |
   | Application software | does a user task | MS Word, Excel, Chrome, MySQL |

   - OS and utilities and translators together = *system software*.
   - The core part of an OS that stays in memory = *kernel*.
   - Mobile OS examples: Android (Linux-based), iOS.

   </details>

3. **Which of the following is the most appropriate description of open-source software?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 878]*  
   (a) Software that is free of charge and without license restrictions.  
   (b) Software whose source code is available for modification and redistribution.  
   (c) Software developed by a single vendor for profit.  
   (d) Software that runs on only one specific platform.

   answer: b — Software whose source code is available for modification and redistribution.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Software whose source code is available for modification and redistribution.** That is the heart of open-source software.

   *Source code* is the human-readable program text written by programmers. Open-source software publishes this code and gives everyone the right to read it, change it and share it again — under the terms of an open-source licence. The Open Source Initiative's definition also says the licence must not stop anyone from selling the software and must not ban business use.

   Why the other options are wrong:

   - **(a) Free of charge and without licence restrictions** — wrong on both counts. Open-source software always has a licence (GPL, MIT, Apache), and it may be sold. "Open source" is about freedom to use the code, not about price.
   - **(c) Developed by a single vendor for profit** — that describes *proprietary* (closed-source) software such as MS Office.
   - **(d) Runs on only one platform** — has nothing to do with being open source; Linux and Firefox run on many platforms.

   **Remember for the exam**

   | Term | Source code available? | Price |
   |---|---|---|
   | Open source | yes, can modify and share | free or paid |
   | Proprietary / closed source | no | usually paid |
   | Freeware | no | free |
   | Shareware | no | free trial, then pay |

   - Open-source examples: Linux, Android (AOSP), Firefox, LibreOffice, MySQL, Apache, Python.
   - Popular licences: GPL (copyleft — changes must stay open), MIT and Apache (permissive).

   </details>

4. **Which of the following is an appropriate explanation of middleware?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 879]*  
   (a) Software that directly manages computer hardware resources  
   (b) Software that connects different applications or systems to enable communication and data exchange  
   (c) Application software that provides specific end-user functions  
   (d) Software that translates high-level programs into machine code

   answer: b — Software that connects different applications or systems to enable communication and data exchange  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Software that connects different applications or systems to enable communication and data exchange.** Middleware is the "software glue" in the middle.

   *Middleware* sits between two or more programs (or between a program and a database or operating system). It lets them talk and share data even when they are written in different languages or run on different machines. It also often handles common jobs such as message passing, data conversion, login checks and connection to databases. Example: a mobile app sends a request to an API server, and the API server talks to the database — the server layer in the middle is middleware.

   Why the other options are wrong:

   - **(a) Directly manages hardware resources** — that is the operating system.
   - **(c) Provides specific end-user functions** — that is application software, like MS Word.
   - **(d) Translates high-level programs into machine code** — that is a compiler.

   **Remember for the exam**

   | Middleware type | What it does | Example |
   |---|---|---|
   | Message-oriented (MOM) | passes messages between apps | RabbitMQ, IBM MQ, Kafka |
   | RPC middleware | lets a program call a function on another computer | gRPC, Java RMI |
   | Database middleware | connects apps to databases | ODBC, JDBC |
   | Object middleware | lets objects on different machines work together | CORBA |
   | Transaction middleware | keeps transactions correct | TP monitors |

   - Middleware is the base of distributed systems and client–server apps.
   - API gateways and web servers are common modern middleware.

   </details>

5. **Which of the following statements about open-source software is correct?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 881]*  
   (a) It must be free of charge.  
   (b) Its source code is publicly available for use and modification.  
   (c) It cannot be distributed commercially.  
   (d) It is restricted to non-profit organizations.

   answer: b — Its source code is publicly available for use and modification.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Its source code is publicly available for use and modification.** This is the only correct statement.

   *Open-source software* gives its *source code* (the readable program text) to the public. Anyone may study it, change it and share it, following the rules of its licence. The Open Source Definition says the licence must allow free redistribution and must not limit who uses it or in which field — business use is allowed.

   Why the other options are wrong:

   - **(a) It must be free of charge** — not required. A company may sell open-source software or charge for support (Red Hat does this).
   - **(c) It cannot be distributed commercially** — wrong. The definition says a licence must not stop anyone from selling the software.
   - **(d) Restricted to non-profit organizations** — wrong. The definition forbids discrimination against any person, group or field of use, so companies may use it.

   **Remember for the exam**

   - Open source ≠ free of cost. "Free" in "free software" means *freedom*, not zero price.
   - Copyleft licence (GPL): modified versions must also stay open source.
   - Permissive licences (MIT, BSD, Apache): code can even be used inside closed-source products.
   - Famous open-source projects: Linux kernel, Android, Firefox, Apache web server, MySQL, LibreOffice, VLC.
   - Organisation that approves open-source licences: Open Source Initiative (OSI). Free Software Foundation (FSF) promotes the GPL.

   </details>

6. **Which of the following file format is not a Video file format?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) AVI  
   (খ) MOV  
   (গ) MPEG  
   (ঘ) JPG

   answer: ঘ — JPG  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) JPG.** JPG (JPEG) stores a single still picture, so it is an image format, not a video format.

   A *video file format* stores many pictures (frames) shown one after another, usually together with sound. AVI, MOV and MPEG all do this. JPG uses *lossy compression* — it throws away small details the eye hardly notices — to keep photos small. It stores only one frame.

   Why the other options are wrong:

   - **(ক) AVI** (Audio Video Interleave) — Microsoft's video container format.
   - **(খ) MOV** — Apple's QuickTime video format.
   - **(গ) MPEG** (Moving Picture Experts Group) — a family of video/audio formats such as MPEG-1, MPEG-2 and MPEG-4 (.mp4).

   **Remember for the exam**

   | Type | Common extensions |
   |---|---|
   | Video | .avi, .mov, .mp4, .mpeg/.mpg, .mkv, .wmv, .flv, .3gp, .webm |
   | Image | .jpg/.jpeg, .png, .gif, .bmp, .tiff, .svg, .webp |
   | Audio | .mp3, .wav, .aac, .wma, .flac, .ogg |
   | Document | .doc/.docx, .pdf, .txt, .xls/.xlsx, .ppt/.pptx |

   - GIF can hold a short animation, but it is still counted as an image format.
   - PNG is lossless; JPG is lossy.

   </details>

7. **Which one of the following is not a web browser?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 54 (ET: N/A)]*  
   (ক) Firefox  
   (খ) Facebook  
   (গ) Chrome  
   (ঘ) Safari

   answer: খ — Facebook  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Facebook.** Facebook is a social networking website, not a web browser.

   A *web browser* is a program installed on your device that downloads web pages and shows them on the screen. A *website* is the content you visit *with* a browser. You open Facebook by typing facebook.com into Chrome, Firefox or Safari — so Facebook is what you visit, and the browser is the tool you use to visit it.

   Why the other options are wrong:

   - **(ক) Firefox** — web browser from Mozilla.
   - **(গ) Chrome** — web browser from Google.
   - **(ঘ) Safari** — web browser from Apple.

   **Remember for the exam**

   | Category | Examples |
   |---|---|
   | Web browser | Chrome, Firefox, Safari, Edge, Opera, Internet Explorer, Lynx |
   | Search engine | Google, Bing, Yahoo, DuckDuckGo |
   | Social network site | Facebook, Twitter (X), LinkedIn, Instagram |

   - A browser is software; a website or social network is a service you reach through it.
   - Browser engines: Blink (Chrome, Edge, Opera), Gecko (Firefox), WebKit (Safari).

   </details>

8. **Which language is directly understood by the Computer without translating?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*  
   (ক) Machine language  
   (খ) Assemble  
   (গ) High level language  
   (ঘ) None

   answer: ক — Machine language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Machine language.** Machine language is written in 0s and 1s, which is the only form the CPU can run directly.

   The CPU (Central Processing Unit) is an electronic circuit. It understands only binary codes, called *machine instructions*. Each CPU family has its own set of these codes. A program in machine language is already in this binary form, so it needs no translator. Every other language must first be converted into machine language.

   Why the other options are wrong:

   - **(খ) Assembly** — uses short words called *mnemonics* (like `MOV`, `ADD`). An *assembler* must translate it to machine code.
   - **(গ) High level language** — C, Java, Python and others are close to English. They need a *compiler* or an *interpreter*.
   - **(ঘ) None** — wrong, because machine language is the correct answer.

   **Remember for the exam**

   | Generation | Language | Translator needed |
   |---|---|---|
   | 1GL | Machine language (binary) | none |
   | 2GL | Assembly language | assembler |
   | 3GL | High-level (C, Java, Python) | compiler / interpreter |
   | 4GL | SQL, report generators | its own processor |
   | 5GL | Prolog, AI languages | its own processor |

   - Machine language: fastest to run, hardest to write, machine-dependent (not portable).
   - Assembly and machine language together are called *low-level languages*.

   </details>

9. **A computer program that converts an entire program into machine language is called a/an:** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 58 (ET: N/A)]*  
   (ক) Interpreter  
   (খ) Converter  
   (গ) Simulator  
   (ঘ) Compiler

   answer: ঘ — Compiler  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Compiler.** A compiler translates the *whole* program into machine language at once, before the program runs.

   A *compiler* reads the complete source code, checks it for errors, and then produces an *object file* or an executable (`.exe`) in machine language. After that, the program can run many times without the compiler. Because the whole program is seen at once, the compiler can also optimise the code, so compiled programs usually run fast.

   ![Block diagram: source code in a high-level language goes into the compiler, which outputs object code in machine language](images/programming-languages-compiler-source-to-object-code.png)
   *Figure: A compiler turns source code into object code. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **(ক) Interpreter** — translates and runs the program *one line at a time*; it does not convert the entire program first.
   - **(খ) Converter** — a general word, not a language translator.
   - **(গ) Simulator** — imitates a real system or device; it does not translate code.

   **Remember for the exam**

   | Point | Compiler | Interpreter |
   |---|---|---|
   | Translates | whole program at once | one line at a time |
   | Execution speed | faster | slower |
   | Errors shown | after the whole program is checked | line by line, stops at first error |
   | Output file | yes (object code / .exe) | no |
   | Languages | C, C++ | Python, Ruby, PHP |

   - Assembler: assembly language → machine code.
   - Java uses both: compiler (`javac`) → bytecode, then the JVM interprets/JIT-compiles it.

   </details>

10. **নিচের কোনটি Browser নয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) Chrome  
   b) Firefox  
   c) Facebook  
   d) Safari

   answer: c — Facebook  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Facebook.** Facebook is a social networking website. Chrome, Firefox and Safari are web browsers.

   A *web browser* is software that requests web pages from servers on the Internet and displays them. Facebook is one of the websites you open *inside* a browser (or through its own app). So Facebook is a service on the web, not a tool for browsing the web.

   Why the other options are wrong:

   - **(a) Chrome** — Google's browser, the most widely used browser in the world.
   - **(b) Firefox** — Mozilla's open-source browser.
   - **(d) Safari** — Apple's browser, the default on Mac, iPhone and iPad.

   **Remember for the exam**

   | Browser | Maker | Engine |
   |---|---|---|
   | Chrome | Google | Blink |
   | Edge | Microsoft | Blink |
   | Opera | Opera Software | Blink |
   | Firefox | Mozilla | Gecko |
   | Safari | Apple | WebKit |
   | Lynx | University of Kansas | text-only browser |

   - Facebook, X (Twitter), LinkedIn → social networking sites.
   - Google, Bing, Yahoo → search engines (also reached through a browser).

   </details>

11. **নিচের কোনটি image ফাইলের extension হিসাবে ব্যবহৃত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*  
   a) .docx  
   b) .xls  
   c) .jpg  
   d) উপরের কোনটিই নয়।

   answer: c — .jpg  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) .jpg.** `.jpg` (JPEG) is the most common extension for photo and picture files.

   A *file extension* is the short code after the dot in a file name. It tells the operating system what kind of data the file holds and which program should open it. JPEG (Joint Photographic Experts Group) uses *lossy compression* — it removes tiny details to make photos much smaller — so it is used for camera pictures and web images.

   Why the other options are wrong:

   - **(a) .docx** — a Microsoft Word document file.
   - **(b) .xls** — an older Microsoft Excel spreadsheet file (newer one is `.xlsx`).
   - **(d) None of the above** — wrong, because `.jpg` is an image extension.

   **Remember for the exam**

   | Kind of file | Extensions |
   |---|---|
   | Image | .jpg/.jpeg, .png, .gif, .bmp, .tiff, .svg, .webp, .ico |
   | Word processing | .doc, .docx, .odt, .rtf, .txt |
   | Spreadsheet | .xls, .xlsx, .csv, .ods |
   | Presentation | .ppt, .pptx |
   | Video | .mp4, .avi, .mov, .mkv |
   | Audio | .mp3, .wav, .aac |

   - Lossless image formats: PNG, BMP, TIFF, GIF. Lossy: JPEG.
   - GIF supports simple animation; PNG supports transparency.

   </details>

12. **কোনটি ইমেজ ফাইল এক্সটেনশন নয়?** *[BCIC Assistant Programmer 2022 compact it 61 (ET: BUET)]*  
   (ক) Png  
   (খ) Jpeg  
   (গ) avi  
   (ঘ) gif

   answer: গ — avi  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) avi.** AVI is a video format, so it is not an image extension.

   AVI stands for *Audio Video Interleave*. Microsoft created it in 1992 as a *container* — a file that holds video and sound together, interleaved (mixed in small blocks) so they play in sync. An image file, on the other hand, holds just one still picture.

   Why the other options are wrong:

   - **(ক) PNG** (Portable Network Graphics) — image format with *lossless* compression (no detail is lost) and transparency support.
   - **(খ) JPEG** — image format with *lossy* compression, used for photos.
   - **(ঘ) GIF** (Graphics Interchange Format) — image format limited to 256 colours; can hold short animations.

   **Remember for the exam**

   | Image | Video | Audio |
   |---|---|---|
   | .png | .avi | .mp3 |
   | .jpg / .jpeg | .mp4 | .wav |
   | .gif | .mov | .aac |
   | .bmp | .mkv | .wma |
   | .tiff | .wmv | .flac |
   | .svg (vector) | .flv | .ogg |

   - SVG is a *vector* image (made of shapes, scales without blur); the others above are *raster* images (made of pixels).
   - MOV belongs to Apple QuickTime; WMV belongs to Microsoft.

   </details>

13. **Which of the following pairs of statements are not treated as identical by the compiler?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (ক) int foo(int *i); int foo(int i[])  
   (খ) a[i]=5; i[a]=5;  
   (গ) char c[10]; char *c;  
   (ঘ) void bar (int) ; void bar (int x);

   answer: গ — char c[10]; char *c;  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) `char c[10]; char *c;`** An array and a pointer are different things when they are declared as ordinary variables, so the compiler does not treat this pair as identical.

   `char c[10];` reserves memory for 10 characters, and `c` is the name of that block. `sizeof(c)` is 10 and you cannot assign a new address to `c`. `char *c;` reserves memory only for one pointer (an address). It points nowhere useful until you set it, and `sizeof(c)` is the pointer size (4 or 8 bytes). The array name only *decays* (is converted) to a pointer when it is used in an expression.

   ```c
   char c[10];   /* 10 bytes of storage, c cannot be reassigned */
   char *p;      /* storage for one address only */
   p = c;        /* OK: array name decays to &c[0] */
   c = p;        /* error: an array is not assignable */
   ```

   Why the other pairs ARE identical:

   - **(ক) `int foo(int *i);` and `int foo(int i[]);`** — in a function parameter list, an array parameter is automatically adjusted to a pointer. Both declare the same function.
   - **(খ) `a[i]=5;` and `i[a]=5;`** — C defines `a[i]` as `*(a + i)`. Addition is commutative, so `*(i + a)` = `i[a]`. Same statement.
   - **(ঘ) `void bar(int);` and `void bar(int x);`** — parameter names are optional in a prototype. Both declare the same function.

   **Remember for the exam**

   - `a[i]` ≡ `*(a+i)` ≡ `*(i+a)` ≡ `i[a]`.
   - Array parameters (`int a[]`, `int a[10]`) are really pointers inside the function, so `sizeof(a)` there gives the pointer size.
   - An array name is a constant address: `arr++` is an error, `ptr++` is fine.
   - `char s[] = "hi";` makes a modifiable copy; `char *s = "hi";` points to a read-only string literal.

   </details>

14. **Which one of the following is not a search engine?** *[Rupali Bank Ltd. Assistant Network Engineer (ANE) 2021 compact it 76 (ET: N/A)]*  
   a. Windows  
   b. Google  
   c. Yahoo  
   d. Bing

   answer: a — Windows  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Windows.** Windows is an operating system, not a search engine.

   A *search engine* is a website that helps you find pages on the Internet. It sends programs called *crawlers* (spiders) to visit pages, stores what they find in a big *index*, and then shows a ranked list of matching pages when you type a keyword. Google, Yahoo and Bing all work this way.

   Windows, made by Microsoft, is an *operating system* — the system software that manages the computer's hardware and runs other programs. You can open a search engine from a browser that runs on Windows, but Windows itself does not search the web.

   Why the other options are wrong:

   - **(b) Google** — the most used search engine in the world.
   - **(c) Yahoo** — a web portal with its own search service (its results are now powered by Bing).
   - **(d) Bing** — Microsoft's search engine.

   **Remember for the exam**

   | Category | Examples |
   |---|---|
   | Search engine | Google, Bing, Yahoo, DuckDuckGo, Baidu (China), Yandex (Russia), Ask |
   | Web browser | Chrome, Firefox, Edge, Safari, Opera |
   | Operating system | Windows, Linux, macOS, Android, iOS |

   - First Internet search tool: Archie (1990).
   - Search engine steps: crawling → indexing → ranking.

   </details>

15. **Which of the following language does not need any translation?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 159 (ET: N/A)]*  
   A) Machine language  
   B) 4GL  
   C) 3GL  
   D) Assembly language

   answer: A — Machine language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Machine language.** Machine language is already in binary (0s and 1s), the only form the CPU can execute, so it needs no translation.

   Every CPU has its own *instruction set* — a list of binary codes it can carry out directly. A program written straight in those codes runs as it is. Every other language is written for humans, so a *translator* program must first change it into machine language.

   Why the other options are wrong:

   - **B) 4GL** (fourth-generation language, e.g. SQL) — very close to English; it needs its own processor/translator.
   - **C) 3GL** (e.g. C, Java, Python) — needs a compiler or an interpreter.
   - **D) Assembly language** — uses mnemonics like `ADD`, `MOV`; needs an *assembler*.

   **Remember for the exam**

   | Language | Example | Translator |
   |---|---|---|
   | Machine (1GL) | `10110000 01100001` | none |
   | Assembly (2GL) | `MOV AL, 61h` | assembler |
   | High-level (3GL) | C, Java, Python | compiler / interpreter |
   | 4GL | SQL, MATLAB | language processor |
   | 5GL | Prolog | language processor |

   - Machine language is machine-dependent: code for one CPU family will not run on another.
   - Low-level = machine + assembly. High-level = 3GL and above.
   - Three language translators: assembler, compiler, interpreter.

   </details>

16. **Which is not a programming language below?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. Perl  
   b. Cobra  
   c. Joule  
   d. Tesla

   answer: d — Tesla  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Tesla.** Perl, Cobra and Joule are all programming languages; Tesla is not.

   Wikipedia's *List of programming languages* includes Perl, Cobra and Joule, but has no language called Tesla. The word *Tesla* is best known as the SI unit of magnetic flux density (named after Nikola Tesla) and as an electric-car company.

   Why the other options are wrong:

   - **(a) Perl** — a general-purpose scripting language created by Larry Wall (1987). Famous for text processing, system administration and CGI web scripts.
   - **(b) Cobra** — an object-oriented language for .NET and Mono, with Python-like syntax, created by Chuck Esterbrook.
   - **(c) Joule** — a concurrent dataflow programming language, designed for building distributed applications; it influenced the E language.

   **Remember for the exam**

   | Language | Main use / fact |
   |---|---|
   | Perl | text processing, "Swiss army chainsaw" of scripting |
   | Python | general purpose, created by Guido van Rossum |
   | Ruby | Ruby on Rails web framework |
   | COBOL | business data processing |
   | FORTRAN | first high-level language, scientific computing |
   | LISP | AI, list processing |
   | Prolog | logic programming, AI |
   | Ada | US defence, named after Ada Lovelace |

   - Trick names in exam options often come from units (Tesla, Ohm) or brands — check before choosing.

   </details>

17. **Which of the following is not standard compiler of C programming language?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 155 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 965]*  
   a) Microsoft Visual C/C++ Compiler  
   b) GNU GCC Compiler  
   c) CodeBlocks C Compiler  
   d) Borland C Compiler

   answer: c — CodeBlocks C Compiler  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) CodeBlocks C Compiler.** Code::Blocks is an IDE, not a compiler. It uses an outside compiler such as GCC (MinGW) to build your code.

   An *IDE* (Integrated Development Environment) is one program that bundles an editor, a build button, a debugger and project management. A *compiler* is the tool that actually turns C source code into machine code. Code::Blocks is a free, open-source, cross-platform IDE. When you click "Build", it calls a compiler it supports — GCC, Clang, Microsoft Visual C++ and others. On Windows it is usually shipped together with MinGW (GCC for Windows), which is why people mistakenly call it a compiler.

   Why the other options are wrong (they are real C compilers):

   - **(a) Microsoft Visual C/C++ Compiler (MSVC)** — Microsoft's compiler, used inside Visual Studio.
   - **(b) GNU GCC Compiler** — the GNU Compiler Collection, the standard compiler on Linux.
   - **(d) Borland C Compiler** — Borland's compiler, famous through Turbo C/C++.

   **Remember for the exam**

   | IDEs / editors (not compilers) | Compilers |
   |---|---|
   | Code::Blocks | GCC (GNU) |
   | Dev-C++ | Clang (LLVM) |
   | Visual Studio (IDE) | MSVC (cl.exe) |
   | Eclipse CDT | Borland C / Turbo C |
   | VS Code (editor) | Intel C Compiler (ICC) |

   - MinGW = "Minimalist GNU for Windows" — GCC ported to Windows.
   - Turbo C was an IDE + compiler package by Borland.

   </details>

18. **All programming languages require users to follow certain rules of ________.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 162 (ET: N/A)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964]*  
   A) style  
   B) syntax  
   C) grammar  
   D) procedures

   answer: B — syntax  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) syntax.** Every programming language has syntax rules, and the compiler rejects code that breaks them.

   *Syntax* is the set of rules that decides how symbols, keywords and punctuation must be arranged to form a valid statement. For example, in C every statement ends with `;` and every `{` needs a matching `}`. If you break a syntax rule, the compiler or interpreter stops and shows a *syntax error*. Syntax is about the *form* of the code; *semantics* is about its *meaning*.

   ```c
   int x = 5     /* syntax error: missing ; */
   int y = 5;    /* correct syntax */
   ```

   Why the other options are wrong:

   - **A) style** — coding style (indentation, naming) is a good habit, but the compiler does not force it.
   - **C) grammar** — the word is used for human languages; in programming the rules are called syntax (the formal grammar *defines* the syntax, but the standard answer is "syntax").
   - **D) procedures** — steps to solve a problem, not the rules of writing the language.

   **Remember for the exam**

   | Error type | When it is found | Example |
   |---|---|---|
   | Syntax error | at compile time | missing `;`, wrong keyword spelling |
   | Semantic error | compile time (type checks) | adding a string to a struct |
   | Run-time error | while running | divide by zero, null pointer |
   | Logical error | never by the compiler; wrong output | using `+` instead of `-` |

   - The compiler phase that checks syntax = *syntax analysis* (parsing).

   </details>

19. **A ________ translate file of program source code into machine language.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) Cluster  
   B) Datagram  
   C) Decoding  
   D) Compiler

   answer: D — Compiler  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Compiler.** A compiler translates a source-code file into machine language.

   *Source code* is the program a person writes in a high-level language like C. A *compiler* reads the whole source file, checks it for errors, and writes out an *object file* (machine code). A *linker* then joins object files and libraries into a final executable that the CPU can run.

   Why the other options are wrong:

   - **A) Cluster** — a group of computers working together, or a group of disk sectors. Not a translator.
   - **B) Datagram** — a self-contained packet of data sent over a network (as in UDP). Not a translator.
   - **C) Decoding** — the act of converting a code back to its original form (also a CPU step in the fetch–decode–execute cycle). It is a process, not the program that translates source files.

   **Remember for the exam**

   | Translator | Input | Output |
   |---|---|---|
   | Compiler | whole high-level program | object / machine code |
   | Interpreter | high-level program, one line at a time | runs it directly, no object file |
   | Assembler | assembly language | machine code |

   - C build steps: preprocessor → compiler → assembler → linker → loader.
   - Linker joins object files; loader puts the executable into memory to run.
   - File types in C: `.c` (source) → `.o`/`.obj` (object) → `.exe`/`a.out` (executable).

   </details>

20. **Object code is the ________ language file that tells the CPU what to do.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 163 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) programming  
   B) binary  
   C) machine  
   D) natural

   answer: C — machine  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) machine.** Object code is the machine-language file that the compiler produces from the source code.

   When a compiler translates source code (written by a person in C, C++ etc.), its output is called *object code*. Object code is made of machine instructions — binary codes for the CPU. It is usually saved as a `.o` or `.obj` file. A *linker* later joins one or more object files with library code to make the final executable.

   ![Block diagram: source code in a high-level language goes into the compiler, which outputs object code in machine language](images/programming-languages-compiler-source-to-object-code.png)
   *Figure: Source code becomes object code (machine language) through the compiler. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **A) programming** — "programming language" is what the *source* code is written in, not the object code.
   - **B) binary** — object code is indeed stored in binary, but the standard term asked here is "machine language"; "binary language" is not the textbook name.
   - **D) natural** — natural languages are human languages like English or Bangla; a CPU cannot read them.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Source code | program written by a human in a high-level language |
   | Object code | compiler output in machine language (`.o`, `.obj`) |
   | Executable | linked object code ready to run (`.exe`, `a.out`) |
   | Bytecode | intermediate code for a virtual machine (Java `.class`) |

   - Source code → compiler → object code → linker → executable → loader → memory.

   </details>

21. **Which one is the text based web browser?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 177 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 975], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1005]*  
   a) Chrome  
   b) Lynx  
   c) Safari  
   d) Microsoft Edge

   answer: b — Lynx  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Lynx.** Lynx is a text-based web browser that runs inside a terminal and shows pages as plain text.

   A *text-based browser* shows only the text of a web page. It does not display images or videos and does not run most scripts. You move around using the keyboard. Lynx was started in 1992 at the University of Kansas and is the oldest web browser still being maintained. It is useful on slow connections, on servers without a graphical screen, for blind users with screen readers, and for checking how search-engine crawlers "see" a page.

   Why the other options are wrong:

   - **(a) Chrome** — graphical browser from Google.
   - **(c) Safari** — graphical browser from Apple.
   - **(d) Microsoft Edge** — graphical browser from Microsoft.

   **Remember for the exam**

   | Text-based browsers | Graphical browsers |
   |---|---|
   | Lynx | Chrome |
   | Links | Firefox |
   | ELinks | Safari |
   | w3m | Edge, Opera |

   - First web browser: WorldWideWeb (later called Nexus), written by Tim Berners-Lee in 1990.
   - First popular graphical browser: Mosaic (1993), which led to Netscape Navigator.

   </details>

22. **The only language understood by a digital computer is called ________** *[Probashi Kallyan Bank Assistant Programmer: 2019 compact it 215 (ET: AUST)]*  
   A) Assembly Language  
   B) High level language  
   C) Machine language  
   D) None of these

   answer: C — Machine language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Machine language.** A digital computer understands only machine language — instructions written in binary (0s and 1s).

   Inside a digital computer, every circuit is either ON or OFF, which maps to 1 or 0. The CPU is built to decode and run a fixed set of binary instruction codes, called its *instruction set*. A program in this binary form is machine language. Any program in another language must first be translated into machine language before the computer can run it.

   Why the other options are wrong:

   - **A) Assembly language** — uses mnemonics such as `ADD`, `SUB`; an *assembler* must convert it first.
   - **B) High level language** — C, Java and Python need a *compiler* or an *interpreter* first.
   - **D) None of these** — wrong, because machine language is correct.

   **Remember for the exam**

   - Machine language = first-generation language (1GL); no translator needed.
   - It is machine-dependent: code for an Intel CPU will not run on an ARM CPU.
   - Advantage: fastest execution. Disadvantage: very hard to write, read and debug.
   - Assembly (2GL) → assembler. High-level (3GL) → compiler or interpreter.
   - Binary digit = *bit*; 8 bits = 1 *byte*; 4 bits = 1 *nibble*.

   </details>

23. **Consist of Instructions that control the computers ________.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. Programs  
   B. List  
   C. Keyboard  
   D. File

   answer: A — Programs  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A. Programs.** Programs are made of instructions that tell the computer what to do.

   The question is printed in a broken form; it means "*____ consist of instructions that control the computer*". A *program* is an ordered set of instructions written in a programming language. When the program runs, the CPU carries out these instructions one by one, so the program controls what the computer does. A collection of programs (plus their data and documents) is called *software*.

   Why the other options are wrong:

   - **B. List** — just a collection of items; it does not control the computer.
   - **C. Keyboard** — an input device (hardware), not a set of instructions.
   - **D. File** — a named unit of stored data on a disk. A file may *contain* a program, but "file" by itself does not mean instructions.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Instruction | one command the CPU can carry out |
   | Program | ordered set of instructions for one task |
   | Software | programs + data + documentation |
   | Algorithm | step-by-step method to solve a problem (before coding) |
   | Hardware | physical parts of the computer |

   - Software types: system software (OS, utilities, translators) and application software (Word, browser).
   - Instructions are carried out in the *fetch → decode → execute* cycle.

   </details>

24. **Which type of Software can translate scanned text into text that one can edit?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. OCS  
   B. ORC  
   C. OCR  
   D. ORS

   answer: C — OCR  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. OCR.** OCR (Optical Character Recognition) software turns the text in a scanned image into editable text.

   After a page is scanned, the computer sees it only as a picture made of pixels; you cannot edit or search its words. OCR software studies the picture: it changes it to black and white, separates dark shapes (characters) from the light background, and then recognises each shape as a letter or digit using pattern or feature matching. The result is real text that you can edit in a word processor or search.

   Why the other options are wrong:

   - **A. OCS, B. ORC, D. ORS** — these are made-up letter swaps. None is the name of a text-recognition technology.

   **Remember for the exam**

   | Technology | Reads | Used for |
   |---|---|---|
   | OCR | printed/typed characters | scanning documents, number-plate reading |
   | OMR (Optical Mark Recognition) | filled bubbles / marks | MCQ answer sheets |
   | MICR (Magnetic Ink Character Recognition) | magnetic-ink numbers | bank cheques |
   | Barcode reader | black-and-white bars | shop products |
   | ICR (Intelligent Character Recognition) | handwriting | forms |

   - MICR is the standard answer for "technology used by banks to process cheques".
   - OMR is the answer for "checking MCQ exam sheets".

   </details>

25. **To remove a program from your computer you can it,** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 199 (ET: IBA)]*  
   A. remove  
   B. delete  
   C. store  
   D. uninstall

   answer: D — uninstall  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. uninstall.** To remove a program properly, you uninstall it.

   *Installing* a program copies its files to many places, creates shortcuts, and adds settings (on Windows, entries in the *registry*, the central settings database). *Uninstalling* reverses all of this: it removes the program files, shortcuts, settings and registry entries in an organised way. On Windows you do it from **Settings → Apps** or **Control Panel → Programs and Features**.

   Why the other options are wrong:

   - **A. remove** — a general English word, not the technical term for removing software.
   - **B. delete** — deleting only the program folder leaves registry entries, shared files and shortcuts behind, and may break things.
   - **C. store** — means saving something; the opposite of removing it.

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Install | copy and set up a program so it can run |
   | Uninstall | remove an installed program completely |
   | Update / patch | fix or improve an installed program |
   | Upgrade | move to a newer major version |
   | Delete | remove a file or folder (goes to Recycle Bin on Windows) |

   - Shift + Delete deletes a file permanently, skipping the Recycle Bin.
   - Software that removes installed programs is called an *uninstaller*.

   </details>

26. **সর্বাধিক ব্যবহৃত Operating system কোনটি?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 200 (ET: IBA)]*  
   A. Linux  
   B. Windows  
   C. MAC OS  
   D. Unix

   answer: B — Windows  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. Windows.** Among the given options, Microsoft Windows is the most used operating system on personal computers worldwide.

   StatCounter's desktop figures show Windows on roughly three-quarters of the world's desktop and laptop computers, far ahead of macOS and Linux. (If phones are counted too, Android — which is built on the Linux kernel — has the biggest share overall, but Android is not one of the options, so the standard answer is Windows.)

   Why the other options are wrong:

   - **A. Linux** — very popular on servers and supercomputers, but has a small share of desktops.
   - **C. Mac OS** — Apple's OS, second on desktops but far behind Windows.
   - **D. Unix** — an older multi-user OS mostly used on servers and workstations; small user base today.

   **Remember for the exam**

   | OS | Maker / origin | Known for |
   |---|---|---|
   | Windows | Microsoft | most used desktop OS |
   | macOS | Apple | Mac computers, Unix-based |
   | Linux | Linus Torvalds (1991) | open source; servers, supercomputers |
   | Unix | Bell Labs (1969) | multi-user, multi-tasking; base of many OSs |
   | Android | Google | most used mobile OS, Linux kernel |
   | iOS | Apple | iPhone OS |

   - MS-DOS was Microsoft's command-line OS before Windows.
   - Almost all of the world's top supercomputers run Linux.

   </details>

27. **Which one is a Web Browser?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 217 (ET: N/A)]*  
   A) Google Chorme  
   B) Mozila Firefox  
   C) Internet Explorer  
   D) All

   answer: D — All  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) All.** Google Chrome, Mozilla Firefox and Internet Explorer are all web browsers.

   A *web browser* is application software that fetches web pages using HTTP/HTTPS and shows them on the screen. All three options do exactly this job, so "All" is correct. (The spellings "Chorme" and "Mozila" in the options are typing mistakes for Chrome and Mozilla.)

   Why choosing just one option is wrong:

   - **A) Google Chrome** — a browser, but not the only browser listed.
   - **B) Mozilla Firefox** — a browser, but not the only one.
   - **C) Internet Explorer** — Microsoft's old browser (retired in 2022, replaced by Edge), but not the only one.

   **Remember for the exam**

   | Browser | Maker | First released |
   |---|---|---|
   | WorldWideWeb | Tim Berners-Lee | 1990 (first browser) |
   | Mosaic | NCSA | 1993 |
   | Netscape Navigator | Netscape | 1994 |
   | Internet Explorer | Microsoft | 1995 |
   | Firefox | Mozilla | 2004 |
   | Chrome | Google | 2008 |
   | Edge | Microsoft | 2015 |

   - Chrome is the most used browser in the world today.
   - A browser is not a search engine: Google *Search* is a search engine, Google *Chrome* is a browser.

   </details>

28. **Which one is used to close running document?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) ctrl+W  
   B) ctrl+S  
   C) ctrl+A  
   D) None

   answer: A — ctrl+W  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) ctrl+W.** Ctrl+W closes the current document (or the current tab in a browser).

   Microsoft's list of Word shortcuts says Ctrl+W closes the document. The same shortcut closes the active tab in Chrome, Firefox and Edge. If the document has unsaved changes, Word first asks whether you want to save.

   Why the other options are wrong:

   - **B) ctrl+S** — saves the document.
   - **C) ctrl+A** — selects all the content.
   - **D) None** — wrong, because Ctrl+W does close the document.

   **Remember for the exam**

   | Shortcut | Action (MS Office) |
   |---|---|
   | Ctrl+N | new document |
   | Ctrl+O | open |
   | Ctrl+S | save |
   | F12 | Save As |
   | Ctrl+P | print |
   | Ctrl+W / Ctrl+F4 | close document |
   | Alt+F4 | close the whole program window |
   | Ctrl+Z / Ctrl+Y | undo / redo |
   | Ctrl+X / C / V | cut / copy / paste |
   | Ctrl+F / Ctrl+H | find / replace |

   </details>

29. **Some program exists for computers use to help it manage it task and devices, which are called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Software  
   (b) Application software  
   (c) System software  
   (d) Firmware

   answer: c — System software  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) System software.** System software is the group of programs that runs the computer itself: it manages the hardware devices and the computer's own tasks.

   **Why it is right:** A computer needs programs that work "behind the scenes" before any user program can run. These programs control memory, the processor, disks, the printer, the keyboard and so on. Together they are called *system software*. The most important one is the *operating system* (OS), the master program that shares the hardware between all other programs. *Device drivers* (small programs that let the OS talk to one device) and *utility programs* (tools like antivirus or disk cleanup) are also system software.

   ![Classification of software into system software (operating system, device drivers, firmware, language translators, utility software) and application software (word processors, presentation, multimedia, web browser, spreadsheet)](images/computer-fundamental-classification-of-software.webp)
   *Figure: Classification of software. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Software is the general name for all programs, not the specific group that manages the machine.
   - (b) Application software does a job for the user (typing a letter, browsing), not for the computer.
   - (d) Firmware is a small program fixed inside a hardware chip; it is only one narrow part of system software.

   **Remember for the exam:**

   | Type | Works for | Examples |
   |---|---|---|
   | System software | the computer | Windows, Linux, drivers, utilities, compilers |
   | Application software | the user | MS Word, Excel, Photoshop, Chrome |
   | Firmware | one device | BIOS/UEFI, router firmware |

   </details>

30. **Baidu is one kind of -** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Search Engine  
   (b) Book store  
   (c) Payment  
   (d) Operating

   answer: a — Search Engine  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Search Engine.** Baidu is a web search engine, and it is the most used search engine in China.

   **Why it is right:** A *search engine* is a website that collects (indexes) pages from the web and shows a ranked list of results when you type a query. Baidu was founded by Robin Li and launched in 2000. Robin Li used his earlier link-ranking technology, called RankDex, to build it. Inside China, Google is mostly blocked, so Baidu holds the largest share of searches there (more than half).

   **Why the other options are wrong:**
   - (b) Baidu is not a book store; Amazon started as an online book store.
   - (c) Baidu is not a payment service; Alipay and WeChat Pay are the big Chinese payment apps.
   - (d) Baidu is not an operating system like Windows or Android.

   **Remember for the exam:**

   | Search engine | Country / owner |
   |---|---|
   | Google | USA (Alphabet) |
   | Bing | USA (Microsoft) |
   | Baidu | China |
   | Yandex | Russia |
   | Naver | South Korea |
   | DuckDuckGo | USA, known for privacy |
   | Archie (1990) | first internet search tool |

   </details>

31. **The process of laying out a document with text, graphics, headlines and photographs is involved in:** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Deck Top Printing  
   (b) Desk Top Printing  
   (c) Desk Top Publishing  
   (d) Deck Top Publishing

   answer: c — Desk Top Publishing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Desk Top Publishing.** Desktop Publishing (DTP) means using page-layout software on a personal computer to arrange text, headlines, graphics and photos into finished pages.

   **Why it is right:** Before DTP, magazines and posters were laid out by hand and set by expensive typesetting machines. With DTP, one person at a desk can place columns of text, add pictures, choose fonts and make a page ready for printing or for the web. The term "desktop publishing" was coined by Paul Brainerd, the founder of Aldus. Aldus PageMaker (1985), together with Apple's Macintosh and LaserWriter printer, made DTP popular.

   **Why the other options are wrong:**
   - (a) and (d) "Deck Top" is not a real term; it is a distractor spelling.
   - (b) "Desk Top Printing" only means printing; the question is about *laying out* a document, which is publishing.

   **Remember for the exam:**
   - DTP software: Adobe InDesign (most popular today), QuarkXPress, Aldus/Adobe PageMaker, Scribus (free), Microsoft Publisher.
   - First popular DTP program: Aldus PageMaker, 1985.
   - A word processor (MS Word) is for writing text; DTP software is for page *layout*.
   - Bangla DTP work in Bangladesh is commonly done with Bijoy keyboard plus InDesign/PageMaker/Illustrator.

   </details>

32. **Type of software which is designed for users to customize programs is-** *[Probashi Kallyan Bank Programmer: 2019 compact it 209 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1009]*  
   A) freeware  
   B) shareware  
   C) macros  
   D) none of these

   answer: D — none of these  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) none of these.** The software type designed for users who want to customize (change) the programs they use is **open-source software**, and that is not among the printed options.

   **Why it is right:** This question comes from a well-known textbook MCQ: "This type of software is designed for users who want to customize the programs they use." The standard answer is *open-source software*. Open-source software comes with its *source code* (the human-readable program text), and its licence lets anyone read, change and share that code. So a user can really customize the program. In this exam's version, "open source" was not printed, so the correct choice is "none of these".

   **Why the other options are wrong:**
   - A) Freeware is free to use, but its source code is closed, so you cannot change the program.
   - B) Shareware is free to try for a limited time or with limited features; its code is also closed.
   - C) A macro is a recorded set of commands inside one program (for example, an Excel macro) that automates a repeated task. It is a feature of a program, not a type of software designed for customizing programs.

   **Remember for the exam:**

   | Type | Cost | Source code open? |
   |---|---|---|
   | Freeware | free | no |
   | Shareware | free trial, then pay | no |
   | Open-source | usually free | yes, can be modified |
   | Proprietary / commercial | paid | no |
   | Public domain | free, no copyright | often yes |

   </details>

33. **Language compilers and interpreters does not translate statements correctly when they have____** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) transcription error  
   B) base errors  
   C) syntax error  
   D) logical error

   answer: C — syntax error  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) syntax error.** A compiler or interpreter can translate a statement only if it follows the grammar rules of the language. A statement that breaks these rules has a *syntax error*, and the translator cannot translate it.

   **Why it is right:** *Syntax* means the grammar of a programming language: where semicolons go, how brackets pair up, how keywords are spelled. The translator first checks this grammar. If a semicolon is missing or a keyword is misspelt, it stops and shows an error message instead of producing machine code. That is why syntax errors are also called *compile-time errors*.

   **Why the other options are wrong:**
   - A) "Transcription error" is a typing or copying mistake in data entry, not a translator term.
   - B) "Base errors" is not a standard error type in programming.
   - D) A logical error does not stop translation. The program compiles and runs, but gives the wrong result (for example, using `+` where `-` was needed).

   **Remember for the exam:**

   | Error | Found when | Example |
   |---|---|---|
   | Syntax error | compile time | missing `;` |
   | Semantic error | compile time | `a + b = c;` |
   | Linker error | linking | `Main()` instead of `main()` |
   | Run-time error | while running | divide by zero |
   | Logical error | never by the tool; wrong output | wrong formula |

   - Debugging = finding and removing errors (bugs).

   </details>

34. **Which one of the following is not required in a game engine?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 239 (ET: N/A)]*  
   A) rendering  
   B) audio  
   C) physics  
   D) closure

   answer: D — closure  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) closure.** A game engine needs rendering, audio and physics, but "closure" is a programming-language idea, not a part of a game engine.

   **Why it is right:** A *game engine* is a ready-made software framework that game developers build games on, so they do not have to write everything from scratch. Its main subsystems are: the *rendering* engine (draws 2D/3D graphics on screen), the *physics* engine (makes objects fall, bounce and collide realistically), the *audio* system (plays sound and music), plus scripting, animation, AI, networking and memory management. A *closure*, on the other hand, is a function that remembers the variables of the place where it was created (common in JavaScript and Python). It belongs to language design, not to game engines.

   **Why the other options are wrong:**
   - A) Rendering is the core of every engine; without it nothing appears on screen.
   - B) Audio is a standard engine subsystem for sound effects and music.
   - C) Physics is a standard subsystem for gravity, collisions and motion.

   **Remember for the exam:**
   - Popular game engines: Unity (C#), Unreal Engine (C++), Godot (open source), CryEngine, GameMaker.
   - Physics engines: Havok, PhysX, Box2D.
   - Game engines can target many platforms: PC, consoles, mobile and the web (HTML5/WebGL, earlier Adobe Flash).

   </details>

35. **Source code is a(an) ________.** *[Combined Bank Senior Officer (IT) 2018 compact it 222 (ET: DU)]*  
   A) Program  
   B) List of commands  
   C) Source of variables  
   D) Algorithm

   answer: B — List of commands  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) List of commands.** Source code is the human-readable text listing of commands (instructions) that a programmer writes; a compiler or assembler later turns it into an executable program.

   **Why it is right:** When a programmer writes `printf("Hello");` in C, that text file is the *source code*. It is a list of commands written in a programming language, so people can read and edit it. The computer cannot run it directly. A *translator* (compiler, interpreter or assembler) converts it into *object code* or *machine code*, which the CPU can run. Textbook MCQs define source code as "a text listing of commands to be compiled or assembled into an executable computer program", which matches option B.

   **Why the other options are wrong:**
   - A) "Program" is loosely true, but the finished, runnable program is the executable; source code is the listing that produces it. The standard definition uses "list of commands".
   - C) Source code is not a "source of variables"; variables are only one thing written inside it.
   - D) An algorithm is the step-by-step logic of a solution, written in any form (plain English, flowchart). Source code is that logic written in a specific programming language.

   **Remember for the exam:**
   - Source code -> (compiler/assembler) -> object code -> (linker) -> executable file.
   - Object code / machine code is binary and is what the CPU runs.
   - Open-source software makes its source code public; closed-source (proprietary) software hides it.

   </details>

36. **All of the following are considered gaming engine except-** *[Combined Bank Senior Officer (IT) 2018 compact it 224 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Hex Editor  
   B) Unity  
   C) HTML 5  
   D) Adobe Flash

   answer: A — Hex Editor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Hex Editor.** A hex editor is a tool for viewing and editing the raw bytes of a file. It is not used to build or run games, so it is not a gaming engine.

   **Why it is right:** A *hex editor* shows a file as hexadecimal numbers (base 16, like `4D 5A 90 00`), one byte at a time. People use it to repair damaged files, patch executable programs or study file formats. It has no rendering, physics or audio system. A *gaming engine* (game engine), on the other hand, is a platform with these built-in parts so developers can make games quickly.

   **Why the other options are wrong:**
   - B) Unity is one of the most popular game engines; games are written in C# on it.
   - C) HTML5 (with the Canvas element and WebGL) is used to make browser games, and many engines (Phaser, Construct) export HTML5 games, so the exam treats it as a gaming platform.
   - D) Adobe Flash was used for thousands of web games (with ActionScript) until it was retired at the end of 2020.

   **Remember for the exam:**
   - Game engines: Unity, Unreal Engine, Godot, CryEngine, GameMaker, Phaser (HTML5).
   - Hex editor examples: HxD, Hex Workshop, `xxd` (command-line).
   - Hexadecimal uses 16 symbols: 0-9 and A-F; one byte = two hex digits.

   </details>

37. **Which one of the following is not a type of Web search engine?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   A) Computer-created  
   B) Human-organized  
   C) Hybrid  
   D) Portal

   answer: D — Portal  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Portal.** Web search engines are classified as computer-created (crawler-based), human-organized (directories) and hybrid. A portal is a kind of website, not a type of search engine.

   **Why it is right:** Search engines are grouped by *who builds the index* (the big list of pages the engine searches):
   - **Computer-created / crawler-based:** a program called a *crawler* or *spider* visits pages automatically and indexes them. Example: Google.
   - **Human-organized / directory:** people review websites and place them into categories by hand. Example: early Yahoo! Directory, DMOZ.
   - **Hybrid:** uses both crawler results and human-edited listings. Example: Yahoo after it added crawler search, MSN Search.

   A *web portal* is a single website that gathers many services in one place: news, email, weather, shopping and a search box (for example, Yahoo!, MSN, AOL). Many old portals *contained* a search engine, but "portal" is not a way of classifying search engines.

   **Why the other options are wrong:**
   - A) Computer-created is a real type (crawler-based).
   - B) Human-organized is a real type (directory).
   - C) Hybrid is a real type (mix of both).

   **Remember for the exam:**
   - Parts of a crawler search engine: crawler/spider -> indexer -> search (query) processor.
   - First internet search tool: Archie (1990, Alan Emtage); it searched FTP file names.
   - Meta-search engine: sends your query to several engines and merges the results (e.g. Dogpile).

   </details>

38. **The only language understood by a digital computer is called-** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)], [ICB Assistant Programmer 2017 nipu bhai mcq 1032]*  
   A) Assembly language  
   B) High level language  
   C) Machine language  
   D) None of the above

   answer: C — Machine language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Machine language.** Machine language, made only of binary 0s and 1s, is the only language that a digital computer's processor understands and runs directly.

   **Why it is right:** A digital computer works with electrical signals that are either on (1) or off (0). So every instruction must finally be a pattern of bits, such as `10110000 01100001`. This binary code is called *machine language* or *machine code*. It needs no translator. Every other language must first be converted into machine language:
   - Assembly language is converted by an *assembler*.
   - High-level languages (C, Java, Python) are converted by a *compiler* or an *interpreter*.

   **Why the other options are wrong:**
   - A) Assembly language uses short words called *mnemonics* (ADD, MOV); the CPU cannot read these until an assembler converts them.
   - B) High-level language uses English-like words; it needs a compiler or interpreter first.
   - D) Wrong, because machine language is the correct answer.

   **Remember for the exam:**

   | Level | Generation | Needs translator? | Machine dependent? |
   |---|---|---|---|
   | Machine language | 1GL | no | yes |
   | Assembly language | 2GL | yes, assembler | yes |
   | High-level language | 3GL | yes, compiler / interpreter | no (portable) |

   - Machine language runs fastest but is the hardest for humans to write and debug.

   </details>

39. **Which video File format is used for HDTV?** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 251 (ET: N/A)]*  
   A) AVI  
   B) BJMPEGI  
   C) MPEG2  
   D) MPEG4

   answer: C — MPEG2  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) MPEG2.** MPEG-2 is the video compression standard used for over-the-air HDTV broadcasting (the ATSC system) and also for DVD video.

   **Why it is right:** *MPEG* (Moving Picture Experts Group) makes standards for compressing video and audio. *Compression* means removing repeated or less-visible information so a video needs fewer bits. MPEG-2 (published in the mid-1990s) was designed for broadcast-quality TV. With some enhancements it supports high-definition formats like 720p and 1080i. The American ATSC digital TV standard uses MPEG-2 video as its standard format, and the European DVB and Japanese ISDB systems also use MPEG-2 for HDTV. That is why textbooks say "MPEG-2 is used for HDTV".

   **Why the other options are wrong:**
   - A) AVI (Audio Video Interleave) is Microsoft's container file format for PCs, not the HDTV broadcast standard.
   - B) "BJMPEGI" is not a real format.
   - D) MPEG-4 (and H.264/AVC inside it) is used for internet streaming, mobile video and newer HD services such as Blu-ray, but the classic HDTV broadcast answer is MPEG-2.

   **Remember for the exam:**

   | Standard | Main use |
   |---|---|
   | MPEG-1 | Video CD (VCD), MP3 audio (MPEG-1 Layer 3) |
   | MPEG-2 | DVD, digital TV, HDTV broadcast |
   | MPEG-4 / H.264 | streaming, mobile, Blu-ray |
   | MPEG-7 | describing multimedia content (metadata) |
   | MPEG-21 | multimedia framework / rights |

   </details>

40. **Which is not Application software?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)]*  
   a. Adobe Illustrator  
   b. MS Office  
   c. Redhat Linux  
   d. Open Office

   answer: c — Redhat Linux  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Redhat Linux.** Red Hat Linux is an operating system, which is system software. Adobe Illustrator, MS Office and Open Office are application software.

   **Why it is right:** *Application software* is a program that does a specific job for the user, such as drawing, typing or making a spreadsheet. *System software* runs the computer itself. Red Hat Linux was a popular Linux distribution (a complete operating system built around the Linux kernel) first released in 1995. Its line continues today as Red Hat Enterprise Linux (RHEL) and the community version Fedora. Because it is an operating system, it is system software, not application software.

   ![Classification of software into system software and application software with examples](images/computer-fundamental-classification-of-software.webp)
   *Figure: System software vs application software. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (a) Adobe Illustrator is a vector graphics drawing application.
   - (b) MS Office is an office suite (Word, Excel, PowerPoint), an application package.
   - (d) OpenOffice is a free office suite, also an application package.

   **Remember for the exam:**
   - Linux distributions (all system software): Red Hat/RHEL, Fedora, Ubuntu, Debian, CentOS, Linux Mint, Kali.
   - Office suites (application software): MS Office, OpenOffice, LibreOffice, WPS Office.
   - Linux kernel was created by Linus Torvalds in 1991.

   </details>

41. **Which is not application software?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) Bing  
   B) Red hat Linux  
   C) MS office  
   D) Adobe

   answer: B — Red hat Linux  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Red hat Linux.** Red Hat Linux is an operating system (system software), while Bing, MS Office and Adobe products are programs or services used by end users.

   **Why it is right:** System software controls the computer's hardware and gives a platform for other programs. An operating system is the main system software. Red Hat Linux is a Linux distribution, that is, a complete operating system, so it is not application software. The other three serve the user directly: MS Office for documents, Adobe products (Photoshop, Acrobat, Illustrator) for graphics and PDFs, and Bing for web search.

   **Why the other options are wrong:**
   - A) Bing is Microsoft's web search engine. It is a web application that a user opens in a browser, so for this question it sits on the user side, not the system side. (Strictly it is an online service rather than installed software, which makes this option a weak distractor, but it is clearly not system software.)
   - C) MS Office is an application package (office suite).
   - D) Adobe makes application software such as Photoshop, Illustrator and Acrobat Reader.

   **Remember for the exam:**
   - System software: operating systems (Windows, Linux, macOS, Android), device drivers, utilities, compilers/interpreters, firmware.
   - Application software: word processors, spreadsheets, browsers, media players, graphics tools, games.
   - Search engines: Google, Bing (Microsoft), Yahoo, Baidu (China), Yandex (Russia).

   </details>

42. **Which one is not operating system software?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) DOS  
   B) LINUX  
   C) Windows  
   D) Oracle

   answer: D — Oracle  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Oracle.** Oracle Database is a database management system (DBMS), not an operating system. DOS, Linux and Windows are all operating systems.

   **Why it is right:** An *operating system* (OS) manages the computer's hardware (CPU, memory, disks) and lets other programs run. A *database management system* (DBMS) is a program that stores, organizes and retrieves data in tables, using the query language SQL. Oracle Database was first released in 1979 by the company now called Oracle Corporation. It runs *on top of* an operating system such as Linux or Windows, so it is not an OS itself.

   **Why the other options are wrong:**
   - A) DOS (Disk Operating System, e.g. MS-DOS) is a command-line operating system.
   - B) Linux is an open-source operating system kernel used by many distributions.
   - C) Windows is Microsoft's graphical operating system.

   **Remember for the exam:**

   | Category | Examples |
   |---|---|
   | Operating systems | DOS, Windows, Linux, macOS, UNIX, Android, iOS, Solaris |
   | DBMS / RDBMS | Oracle, MySQL, SQL Server, PostgreSQL, DB2, MS Access |
   | Office software | MS Office, LibreOffice |

   - Oracle Corporation also owns Java (from Sun Microsystems, 2010) and MySQL.

   </details>

43. **Which language is used to build website?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) HTML  
   B) COBOL  
   C) Python  
   D) FORTRAN

   answer: A — HTML  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) HTML.** HTML (HyperText Markup Language) is the standard language for building web pages; it defines the structure and content that a browser shows.

   **Why it is right:** Every web page is an HTML document. HTML uses *tags* such as `<h1>` for a heading, `<p>` for a paragraph, `<a>` for a link and `<img>` for a picture. The browser reads these tags and draws the page. HTML is a *markup* language (it marks up text), not a programming language. It was created by Tim Berners-Lee for the World Wide Web. To build a full website it is used with CSS (for style) and JavaScript (for behaviour).

   **Why the other options are wrong:**
   - B) COBOL is an old business-oriented language for mainframe data processing, not for web pages.
   - C) Python can run the server side of a website (with frameworks like Django or Flask), but the pages the browser displays are still HTML. The language specifically for building web pages is HTML.
   - D) FORTRAN is a scientific and numeric computing language.

   **Remember for the exam:**
   - Front end (runs in the browser): HTML (structure), CSS (style), JavaScript (behaviour).
   - Back end (runs on the server): PHP, Python, Java, Node.js, Ruby, C#.
   - Latest HTML version: HTML5. HTML files use `.html` or `.htm`.

   </details>

44. **What are the three main types of computer languages?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 259 (ET: N/A)], [Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1051]*  
   A) Machine Language, assemble language and high-level language  
   B) Structural language, functional language and object-oriented language  
   C) Imperative Language, functional language and declarative language  
   D) all of this

   answer: A — Machine Language, assemble language and high-level language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Machine language, assembly language and high-level language.** Computer languages are grouped into these three main types by how close they are to the hardware.

   **Why it is right:** The basic classification of computer languages is by *level*:
   - **Machine language** (first generation, 1GL): pure binary 0s and 1s. The CPU runs it directly.
   - **Assembly language** (2GL): uses short words called *mnemonics* such as `ADD`, `MOV`. An *assembler* converts it to machine code. These two are *low-level* languages because they depend on the processor.
   - **High-level language** (3GL and above): English-like words, such as C, Java, Python. A *compiler* or *interpreter* converts it. It is machine-independent (portable).

   ![Programming languages divided into low level (first and second generation) and high level (third, fourth and fifth generation)](images/computer-fundamental-programming-language-generations.webp)
   *Figure: Low-level and high-level languages and their generations. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - B) Structured, functional and object-oriented are programming *paradigms* (styles of writing code), not the main types of computer language.
   - C) Imperative, functional and declarative are also paradigms.
   - D) "All of this" is wrong because B and C classify by style, not by level.

   **Remember for the exam:**
   - 4GL: SQL, MATLAB, report generators. 5GL: Prolog (logic, AI).
   - Fastest to run: machine language. Easiest to write: high-level language.
   - Translators: assembler (assembly), compiler (whole program at once), interpreter (line by line).

   </details>

45. **Which one is an application package?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1054]*  
   (a) DOS  
   (b) LOTUS  
   (c) LINUX  
   (d) UBUNTU

   answer: b — LOTUS  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) LOTUS.** Lotus 1-2-3 is an application package (a spreadsheet program); DOS, Linux and Ubuntu are operating systems.

   **Why it is right:** An *application package* is a ready-made program, sold or shared as one product, that does a particular job for users. Lotus 1-2-3 was a spreadsheet program released by Lotus Development Corporation in January 1983 for DOS PCs. Its name "1-2-3" stands for its three combined functions: spreadsheet calculation, charts/graphs and simple database work. It was the "killer app" that made IBM PCs popular in offices, until Microsoft Excel replaced it. Lotus later became part of IBM.

   **Why the other options are wrong:**
   - (a) DOS (Disk Operating System) is an operating system, i.e. system software.
   - (c) Linux is an open-source operating system.
   - (d) Ubuntu is a Linux distribution, also an operating system.

   **Remember for the exam:**

   | Program | Type |
   |---|---|
   | VisiCalc (1979) | first electronic spreadsheet |
   | Lotus 1-2-3 (1983) | spreadsheet, DOS era |
   | MS Excel | most used spreadsheet today |
   | WordStar, WordPerfect, MS Word | word processors |
   | dBASE, FoxPro, MS Access | database packages |

   </details>

46. **The file extension .EXE generally refers to what kind of file?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Excel File  
   (b) MS Access file  
   (c) Executable file  
   (d) Audio file

   answer: c — Executable file  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Executable file.** The `.EXE` extension marks an *executable* file: a program that DOS, Windows or OS/2 can run directly when you open it.

   **Why it is right:** A *file extension* is the short code after the dot in a file name; it tells the system what kind of file it is. `.exe` is short for "executable". It contains machine code that the operating system loads into memory and runs. Old MS-DOS programs used the *MZ* executable format, and modern Windows programs use the *PE* (Portable Executable) format, but both keep the `.exe` extension. Because an EXE file can run code, an unknown `.exe` attachment can carry a virus, so it should never be opened blindly.

   **Why the other options are wrong:**
   - (a) Excel files use `.xls` or `.xlsx`.
   - (b) MS Access databases use `.mdb` or `.accdb`.
   - (d) Audio files use extensions like `.mp3`, `.wav`, `.aac`.

   **Remember for the exam:**

   | Extension | File type |
   |---|---|
   | .exe, .com | executable program (Windows/DOS) |
   | .bat | batch file (DOS commands) |
   | .dll | Dynamic Link Library (shared code) |
   | .msi | Windows installer package |
   | .apk | Android app |
   | .docx / .xlsx / .pptx | Word / Excel / PowerPoint |
   | .zip, .rar | compressed archive |

   </details>

47. **What must be done to return compressed files to their original state?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Extract  
   (b) Archive  
   (c) Zip  
   (d) Delete

   answer: a — Extract  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Extract.** To get compressed files back to their original form, you *extract* them (also called unzip or decompress).

   **Why it is right:** *Compression* makes files smaller by storing repeated data in a shorter way. A ZIP file uses *lossless* compression, which means no data is lost. So when you extract a ZIP file, the software reverses the compression and gives back files that are exactly the same as the originals. In Windows you right-click the ZIP file and choose "Extract All". Tools like WinZip, WinRAR and 7-Zip do the same for many formats.

   **Why the other options are wrong:**
   - (b) Archive means packing many files into one file (often with compression); it is the opposite direction.
   - (c) Zip means compressing files into a .zip archive, again the opposite of what is asked.
   - (d) Delete removes the files; it does not restore anything.

   **Remember for the exam:**
   - Compress = zip = pack; Extract = unzip = decompress = unpack.
   - Lossless compression (ZIP, RAR, PNG, FLAC): original data comes back exactly.
   - Lossy compression (JPEG, MP3, MPEG): some detail is thrown away for a smaller size.
   - The ZIP format was designed by Phil Katz of PKWARE (PKZIP) in 1989.
   - Common archive extensions: .zip, .rar, .7z, .tar, .gz.

   </details>

48. **The software used to drive microprocessor based systems is called ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Assembly language programs  
   b. Firmware  
   c. BASIC interpreter instructions  
   d. Flowchart instructions

   answer: b — Firmware  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Firmware.** Firmware is the software permanently stored in non-volatile memory (ROM, EPROM, EEPROM or flash) inside a microprocessor-based device, and it drives that device's hardware.

   **Why it is right:** Many devices are built around a microprocessor or microcontroller: washing machines, routers, printers, digital cameras and the PC motherboard itself. Each needs a fixed program that starts the hardware and controls it. That program is written into a memory chip that keeps its contents without power, so it is "firm" (between hard-ware and soft-ware). The *BIOS/UEFI* of a PC is the best-known example: it runs the Power-On Self-Test and starts the boot process. Firmware can sometimes be updated ("flashing the firmware") to fix bugs.

   **Why the other options are wrong:**
   - a. Assembly language programs are a way of *writing* code; they are not the name for software built into a device.
   - c. A BASIC interpreter runs BASIC programs; it is a translator, not the device-driving software.
   - d. A flowchart is a diagram of logic, not software at all.

   **Remember for the exam:**
   - Firmware is stored in: ROM, PROM, EPROM, EEPROM, flash memory.
   - Examples: BIOS/UEFI, router firmware, printer firmware, phone baseband firmware.
   - Firmware is usually grouped under system software.
   - Firmware vs driver: firmware runs *inside* the device; a device driver runs in the operating system to talk to the device.

   </details>

## Computer Fundamentals & Generations (31)

1. **What is the primary function of POST (Power-On Self-Test)?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Load the operating system  
   B) Check hardware components during startup  
   C) Format the hard disk  
   D) Update BIOS

   answer: B — Check hardware components during startup  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Check hardware components during startup.** POST (Power-On Self-Test) is a set of tests the BIOS/UEFI firmware runs right after you switch on the computer, to make sure the essential hardware is working.

   **Why it is right:** When power comes on, the CPU first runs the firmware stored on the motherboard (BIOS or UEFI). This firmware performs POST. It checks the CPU registers, the BIOS code itself, main memory (RAM), the timer, the interrupt and DMA controllers, the keyboard, the video card and the storage devices it can boot from. If everything passes, PCs usually give one short beep and then call the *bootstrap loader*, a small program that loads the operating system. If a part fails, POST reports it with an error message on screen or a pattern of *beep codes* (for example, continuous beeping on an AMI BIOS means no RAM was detected).

   **Why the other options are wrong:**
   - A) Loading the OS happens *after* POST, done by the boot loader.
   - C) Formatting a disk is a separate, user-started operation; POST never erases data.
   - D) Updating BIOS ("flashing") is a manual maintenance job, not part of normal startup.

   **Remember for the exam:**
   - Boot order: power on -> BIOS/UEFI -> POST -> boot loader (e.g. GRUB, Windows Boot Manager) -> OS kernel.
   - Cold boot = starting from power off; warm boot = restart (Ctrl+Alt+Del) without cutting power.
   - BIOS = Basic Input/Output System, stored in ROM/flash; UEFI is its modern replacement.
   - CMOS stores BIOS settings (date, time, boot order) and is kept alive by a small battery.

   </details>

2. **Which design principle helps you make an important object standout on the screen by making it much darker or a completely different color than the background?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) Balance  
   (b) Alignment  
   (c) Rhythm  
   (d) Contrast

   answer: d — Contrast  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Contrast.** Contrast is the design principle of making an object clearly different from its surroundings, for example much darker, brighter or a different colour than the background, so that it stands out.

   **Why it is right:** Our eyes notice difference first. When a button is bright orange on a white page, or white text sits on a dark banner, the viewer sees it before anything else. Designers use contrast in colour, brightness, size, shape and font weight to show what is most important. The bigger the difference, the stronger the emphasis. Contrast must be used on only a few elements; if everything contrasts, nothing stands out.

   **Why the other options are wrong:**
   - (a) Balance is about spreading visual weight evenly on the page (symmetrical or asymmetrical) so the layout feels stable.
   - (b) Alignment means lining up text, images and buttons along common edges or centres so the page looks orderly.
   - (c) Rhythm is the repetition of elements at regular intervals that creates a visual flow, like a beat in music.

   **Remember for the exam:**

   | Principle | Main idea |
   |---|---|
   | Contrast | difference that makes something stand out |
   | Emphasis | the focal point that grabs attention first |
   | Balance | even distribution of visual weight |
   | Alignment | elements lined up on common edges |
   | Repetition / Rhythm | repeated elements create unity and flow |
   | Proximity | related items placed close together |
   | White space | empty space that gives breathing room |

   </details>

3. **একটি কম্পিউটারের আইকিউ কত?** *[PGCB Assistant Engineer (CSE) 05.04.2024 compact it 2 (ET: BUET)]*  
   ক. ০  
   খ. ১০০  
   গ. ১৫০  
   ঘ. ২০০

   answer: ক — ০  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) 0.** A computer has no intelligence of its own, so its IQ (Intelligence Quotient) is taken as zero.

   **Why it is right:** *IQ* is a score that measures a person's ability to think, reason and solve new problems. A traditional computer cannot think for itself. It only follows the instructions (programs) written by people. It processes input and produces output exactly as told, very fast and without mistakes, but it cannot decide anything that was not programmed. If the instructions are wrong, it gives wrong output without noticing ("garbage in, garbage out"). For this reason, computer-basics books and exam guides say a computer's IQ is zero. Research on measuring the "IQ" of modern AI systems exists, but it is not a standard measure, and for exam purposes the answer is 0.

   **Why the other options are wrong:**
   - (খ) 100 is the average IQ of a human, not of a computer.
   - (গ) 150 and (ঘ) 200 are very high human IQ scores; a computer has no intelligence score at all.

   **Remember for the exam:**
   - A computer is called a "dumb machine": it has no IQ, no common sense and no feelings.
   - Key qualities of a computer: speed, accuracy, diligence (no tiredness), versatility, large storage.
   - Main limitation: it cannot think on its own (no IQ).
   - GIGO = Garbage In, Garbage Out.

   </details>

4. **Which one is the first high level programming language?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) C  
   B) COBOL  
   C) FORTRAN  
   D) C++

   answer: C — FORTRAN  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) FORTRAN.** FORTRAN, developed by John Backus and his team at IBM, was the first widely used high-level programming language; its first compiler was delivered in April 1957.

   **Why it is right:** A *high-level language* uses English-like words and math formulas instead of binary or assembly code, and a *compiler* translates it into machine code. FORTRAN (FORmula TRANslation) was made for scientific and engineering calculations on the IBM 704 computer. Work started in 1954 and the compiler came out in 1957. It was the first high-level language to gain wide acceptance, so exams call it "the first high-level language". (Konrad Zuse's Plankalkül was designed earlier, in the 1940s, but it was not implemented in his time and is not among the options.)

   **Why the other options are wrong:**
   - A) C was created by Dennis Ritchie at Bell Labs in 1972.
   - B) COBOL came in 1959, after FORTRAN, for business data processing.
   - D) C++ was created by Bjarne Stroustrup in the early 1980s (1983 name).

   **Remember for the exam:**

   | Language | Year | Note |
   |---|---|---|
   | FORTRAN | 1957 | first high-level, scientific |
   | LISP | 1958 | AI, list processing |
   | COBOL | 1959 | business |
   | BASIC | 1964 | for beginners |
   | Pascal | 1970 | teaching |
   | C | 1972 | systems, UNIX |
   | C++ | 1983 | C with classes |
   | Java | 1995 | write once, run anywhere |

   </details>

5. **Which one is the first search engine?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
   A) Google  
   B) Archie  
   C) Alta vista  
   D) WAIS

   answer: B — Archie  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Archie.** Archie, created in 1990 by Alan Emtage, a student at McGill University in Montreal, is regarded as the first internet search engine.

   **Why it is right:** Before the World Wide Web became popular, files on the internet were shared through *FTP* (File Transfer Protocol) servers. Archie regularly collected the lists of file names on public FTP sites and let users search those names. It did not read the contents of the files, only their names, but it was the first tool built to search content on the internet. The name comes from "archive" without the "v".

   **Why the other options are wrong:**
   - A) Google was founded by Larry Page and Sergey Brin in 1998, much later.
   - C) AltaVista launched in 1995 and was one of the first full-text *web* search engines, but not the first search engine.
   - D) WAIS (Wide Area Information Server, about 1990-91) was an early text search system, but Archie came first and is the standard answer.

   **Remember for the exam:**

   | Search tool | Year | Note |
   |---|---|---|
   | Archie | 1990 | first; FTP file names |
   | Veronica / Jughead | 1992-93 | searched Gopher menus |
   | W3Catalog / Aliweb | 1993 | early web search |
   | WebCrawler | 1994 | first full-text web crawler engine |
   | Yahoo! | 1994 | started as a directory |
   | AltaVista | 1995 | early popular web engine |
   | Google | 1998 | PageRank algorithm |
   | Bing | 2009 | Microsoft |

   </details>

6. **Which of the following is the most commonly used encoding standard of Unicode?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) UTF-6  
   (খ) UTF-7  
   (গ) UTF-8  
   (ঘ) UTF-9

   answer: গ — UTF-8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) UTF-8.** UTF-8 is by far the most commonly used Unicode encoding; about 99% of websites use it.

   **Why it is right:** *Unicode* is a character set that gives every letter, digit and symbol of every writing system (including Bangla) a unique number called a *code point*. An *encoding* decides how these numbers are stored as bytes. UTF-8 is a *variable-length* encoding: it uses 1 to 4 bytes per character. English letters (the first 128 characters) take only 1 byte, with exactly the same values as ASCII, so old ASCII text is already valid UTF-8. This backward compatibility and space saving made it the dominant encoding on the web since 2008. It was designed by Ken Thompson and Rob Pike in 1992.

   **Why the other options are wrong:**
   - (ক) UTF-6 was only an old draft proposal for domain names; it is not a standard in use.
   - (খ) UTF-7 is a real but rare encoding made for old 7-bit email systems; it is now obsolete.
   - (ঘ) UTF-9 was a joke proposal (an April Fools' RFC), not a real encoding.

   **Remember for the exam:**

   | Encoding | Bytes per character |
   |---|---|
   | ASCII | 7 bits (128 characters) |
   | Extended ASCII | 8 bits (256 characters) |
   | UTF-8 | 1 to 4 bytes, ASCII compatible |
   | UTF-16 | 2 or 4 bytes (used inside Windows, Java) |
   | UTF-32 | always 4 bytes |

   - A Bangla letter takes 3 bytes in UTF-8.

   </details>

7. **Which was the world's first electronic computer?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 124 (ET: N/A)]*  
   a. ENIAC  
   b. EDVAC  
   c. UNIVAC  
   d. IBM

   answer: a — ENIAC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. ENIAC.** ENIAC (Electronic Numerical Integrator and Computer) is known as the first programmable, electronic, general-purpose digital computer. It was completed in 1945 and publicly dedicated in February 1946.

   **Why it is right:** ENIAC was built by John Mauchly and J. Presper Eckert at the University of Pennsylvania, USA. It used about 18,000 vacuum tubes, filled a large room and weighed around 30 tons. It was first used for real work in December 1945. Earlier machines such as the Atanasoff-Berry Computer (ABC) and Britain's Colossus were electronic too, but ENIAC was the first to combine being electronic, programmable and general-purpose. So exams call it the first electronic computer.

   **Why the other options are wrong:**
   - b. EDVAC was ENIAC's successor, designed with von Neumann's stored-program idea; it came after ENIAC.
   - c. UNIVAC I (1951) was the first commercial computer produced in the USA, also by Eckert and Mauchly, later than ENIAC.
   - d. IBM is a company, not a computer.

   **Remember for the exam:**

   | Machine | Year | Famous for |
   |---|---|---|
   | ABC | 1942 | first electronic digital computer (not programmable) |
   | Colossus | 1943-44 | code-breaking, Britain |
   | ENIAC | 1945-46 | first general-purpose electronic computer |
   | EDSAC | 1949 | first practical stored-program computer |
   | EDVAC | 1949-51 | stored program (von Neumann) |
   | UNIVAC I | 1951 | first commercial computer (USA) |
   | IBM 1620 | 1964 | first computer in Bangladesh (Atomic Energy Centre, Dhaka) |

   </details>

8. **EDSAC কম্পিউটার এ ডাটা সংরক্ষণের জন্য কি ধরণের মেমরি ব্যবহার হত?** *[Sonali and Janata Bank Assistant Database Administrator 25-09-2021 compact it 120 (ET: N/A)]*  
   a) RAM  
   b) ROM  
   c) Mercury Delay  
   d) Registers Lines

   answer: c — Mercury Delay  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Mercury Delay.** EDSAC stored its data and programs in *mercury delay line* memory.

   **Why it is right:** EDSAC (Electronic Delay Storage Automatic Calculator) was built by Maurice Wilkes and his team at the University of Cambridge, England, and ran its first program on 6 May 1949. In a *mercury delay line*, data bits are turned into sound pulses that travel through a long tube filled with mercury. When a pulse reaches the end, it is turned back into an electrical signal, amplified and sent into the start of the tube again. So the bits keep circulating and are "stored" while they travel. The word "Delay Storage" in EDSAC's name comes from this. Its memory first held 512 words (17-bit), later 1024 words. Logic was built with vacuum tubes.

   **Why the other options are wrong:**
   - a) RAM chips (semiconductor memory) came in the fourth generation, the 1970s.
   - b) ROM chips are also semiconductor devices of a much later time.
   - d) "Registers lines" is not a memory technology; registers are tiny storage cells inside the CPU.

   **Remember for the exam:**

   | Memory technology | Used in |
   |---|---|
   | Mercury delay line | EDSAC, EDVAC, UNIVAC I |
   | Magnetic drum | IBM 650 (first generation) |
   | Magnetic core | second and third generation |
   | Semiconductor RAM/ROM | fourth generation onward |

   - EDSAC was the first practical stored-program computer in regular service.

   </details>

9. **In which year were chips used inside the computer for the first time?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 107 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 928]*  
   (a) 1964  
   (b) 1974  
   (c) 1975  
   (d) 1981

   answer: a — 1964  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1964.** Chips (integrated circuits, ICs) began to be used inside computers with the third generation of computers, which starts in 1964.

   **Why it is right:** An *integrated circuit* (IC), also called a *chip*, puts many transistors, resistors and other parts on one small piece of silicon. It was invented by Jack Kilby (1958) and Robert Noyce (1959). Computer generations are dated by their main switching technology, and the third generation (1964-1971) is defined by ICs. The landmark machine of this start is IBM's System/360 family, announced on 7 April 1964. (Strictly, the System/360 used IBM's hybrid "Solid Logic Technology" modules rather than full monolithic chips, but textbooks mark 1964 as the start of IC-based computers.)

   ![Evolution of computers: first generation 1940-1956 vacuum tubes, second 1956-1963 transistors, third 1964-1971 integrated circuits, fourth 1971-present microprocessors, future generation artificial intelligence](images/computer-fundamental-generations-of-computer.webp)
   *Figure: Generations of computers. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (b) 1974 is in the fourth generation; microprocessors (Intel 4004, 1971) were already in use.
   - (c) 1975 is the year of the Altair 8800 personal computer and the founding of Microsoft.
   - (d) 1981 is the year the IBM PC was launched.

   **Remember for the exam:**

   | Generation | Years | Technology |
   |---|---|---|
   | First | 1940-1956 | vacuum tubes |
   | Second | 1956-1963 | transistors |
   | Third | 1964-1971 | integrated circuits (SSI/MSI) |
   | Fourth | 1971-present | microprocessors (LSI/VLSI) |
   | Fifth | present and future | AI, ULSI, parallel processing |

   </details>

10. **WWW (World Wide Web) এর জনক কে?** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*  
   (ক) বিল গেটস  
   (খ) স্টিভ জবস  
   (গ) টিম বার্নস লি.  
   (ঘ) জেফ বেজোফ

   answer: গ — টিম বার্নস লি.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Tim Berners-Lee.** Tim Berners-Lee, a British computer scientist, invented the World Wide Web (WWW) at CERN in Geneva in 1989 and is called its father.

   **Why it is right:** In March 1989, while working at CERN (the European nuclear research lab), Berners-Lee wrote a proposal for an information system that links documents through *hypertext* over the internet. To make it work he created three key things: *HTML* (the language of web pages), *HTTP* (the protocol for sending pages) and the *URL* (the address of a page). He also wrote the first web browser, called WorldWideWeb, and the first web server, CERN httpd. The first website went online on 20 December 1990, and the web was announced to the public in August 1991. In 1994 he founded the W3C (World Wide Web Consortium) to set web standards.

   **Why the other options are wrong:**
   - (ক) Bill Gates co-founded Microsoft (1975).
   - (খ) Steve Jobs co-founded Apple (1976).
   - (ঘ) Jeff Bezos founded Amazon (1994).

   **Remember for the exam:**
   - Internet vs WWW: the internet is the global network of computers; the web is a service that runs on top of it.
   - Father of the Internet: Vint Cerf (with Bob Kahn, TCP/IP).
   - First web browser: WorldWideWeb (later renamed Nexus); first popular graphical browser: Mosaic (1993).
   - W3C founded in 1994; WWW invented in 1989.

   </details>

11. **________ was a chess-playing computer developed by IBM?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. Bright Red  
   b. Deep Blue  
   c. Light Green  
   d. Dark Pink

   answer: b — Deep Blue  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Deep Blue.** Deep Blue was a chess-playing computer built by IBM. In 1997 it beat the world chess champion Garry Kasparov in a full match.

   Deep Blue was a special-purpose computer. It had custom chips that could check millions of chess positions every second and then pick the best move. In 1996 Kasparov won their first match 4–2. In the 1997 rematch Deep Blue won 3½–2½. This was the first time a computer beat a reigning world champion in a match played under normal tournament rules, so it became a famous milestone for *artificial intelligence (AI)*, which means making machines do tasks that normally need human thinking.

   **Why the other options are wrong:**
   - **Bright Red, Light Green, Dark Pink** – these are made-up colour names. No IBM computer had these names.

   **Remember for the exam:**

   | System | Made by | Famous for |
   |---|---|---|
   | Deep Blue | IBM | Beat Kasparov at chess (1997) |
   | Watson | IBM | Won the TV quiz show *Jeopardy!* (2011) |
   | AlphaGo | Google DeepMind | Beat Lee Sedol at Go (2016) |
   | ELIZA | Joseph Weizenbaum (MIT) | Early chatbot (1966) |

   - The *Turing Test* (Alan Turing, 1950) checks whether a machine can act like a human in conversation.

   </details>

12. **How many bits are there in Unicode?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. 8  
   b. 12  
   c. 16  
   d. 20

   answer: c — 16  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. 16.** Unicode was first designed as a 16-bit code, so each character took 16 bits and the code could hold $2^{16} = 65{,}536$ characters.

   A *character code* gives every letter, digit and symbol a number so that a computer can store text. ASCII used only 7 bits, which is enough for English letters but not for Bangla, Arabic, Chinese and other scripts. Unicode was made to give one unique number to every character of every language. Its first version (Unicode 1.0, 1991) was a 16-bit code, and that is the answer exams expect.

   Later (Unicode 2.0, 1996) the range was extended, so today Unicode has 1,114,112 possible code points (U+0000 to U+10FFFF). A character is now stored with an *encoding* such as UTF-8 (1–4 bytes), UTF-16 (2 or 4 bytes) or UTF-32 (always 4 bytes).

   **Why the other options are wrong:**
   - **8** – that is the size of extended ASCII / one byte, not Unicode.
   - **12** – no standard character code uses 12 bits.
   - **20** – not the Unicode size; the modern code space needs about 21 bits, not 20.

   **Remember for the exam:**

   | Code | Bits | Characters |
   |---|---|---|
   | BCD | 4 (6 for old BCD) | digits |
   | ASCII | 7 | 128 |
   | Extended ASCII | 8 | 256 |
   | EBCDIC | 8 | 256 (IBM mainframes) |
   | Unicode (original) | 16 | 65,536 |

   - UTF-8 is the most used encoding on the web and is backward-compatible with ASCII.

   </details>

13. **When was first artificial satellite established?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. 1940  
   b. 1960  
   c. 1950  
   d. 1957

   answer: d — 1957  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d. 1957.** The first artificial satellite, *Sputnik 1*, was launched by the Soviet Union on 4 October 1957.

   An *artificial satellite* is a man-made object placed in orbit around the Earth. Sputnik 1 was a small metal ball about 58 cm wide with four long radio antennas. It went round the Earth once every 96 minutes and sent simple radio beeps. It stayed in orbit for about three months. Its launch started the "Space Race" between the USSR and the USA, and it also pushed the USA to create ARPA, the agency that later built ARPANET, the network that grew into the Internet.

   **Why the other options are wrong:**
   - **1940** – World War II time; rockets could not yet reach orbit.
   - **1950** – no satellite had been launched yet.
   - **1960** – by then several satellites were already in orbit.

   **Remember for the exam:**
   - First US satellite: *Explorer 1*, 31 January 1958.
   - First human in space: Yuri Gagarin (USSR), 1961.
   - First Moon landing: Apollo 11, 1969 (Neil Armstrong).
   - Bangladesh's first satellite: *Bangabandhu Satellite-1*, launched 12 May 2018 (communication satellite).
   - ARPA was formed in 1958 as a reply to Sputnik; ARPANET started in 1969.

   </details>

14. **1 Terabyte ________ gigabyte in the decimal system?** *[Bangladesh Bank Data Entry Operator (IT) 2020 compact it 189 (ET: N/A)]*  
   a. 1000  
   b. 720  
   c. 1950  
   d. 1970

   answer: a — 1000  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. 1000.** In the decimal (SI) system every step up in unit size multiplies by 1000, so 1 terabyte (TB) = 1000 gigabytes (GB).

   Storage can be measured in two ways. The *decimal* (SI) way uses powers of 10, so kilo = $10^3$, mega = $10^6$, giga = $10^9$ and tera = $10^{12}$. Disk makers use this way. The *binary* way uses powers of 2, so each step is $2^{10} = 1024$. In binary, 1 TB = 1024 GB. The question clearly says "decimal system", so the answer is 1000.

   **Why the other options are wrong:**
   - **720, 1950, 1970** – none of these is a power of 10 or 1024; they are just random numbers.

   **Remember for the exam:**

   | Unit | Decimal (SI) | Binary |
   |---|---|---|
   | 1 KB | 1000 B | 1024 B |
   | 1 MB | 1000 KB | 1024 KB |
   | 1 GB | 1000 MB | 1024 MB |
   | 1 TB | 1000 GB | 1024 GB |
   | 1 PB | 1000 TB | 1024 TB |

   - Order: KB < MB < GB < TB < PB < EB < ZB < YB.
   - The strict binary names are KiB, MiB, GiB, TiB (kibi, mebi, gibi, tebi).

   </details>

15. **Who is known as the first computer programmer?** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 152 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   a) Alan Turing  
   b) Ada Lovelace  
   c) Charles Babbage  
   d) None of the above

   answer: b — Ada Lovelace  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Ada Lovelace.** Ada Lovelace is called the first computer programmer because she published a step-by-step method (an algorithm) for Charles Babbage's Analytical Engine in 1843.

   Ada Lovelace was an English mathematician. She translated an article about Babbage's *Analytical Engine*, a planned general-purpose mechanical computer, and added long notes of her own. In her "Note G" she wrote out, in full detail, how the machine could compute *Bernoulli numbers*. This is often called the first published computer program. The machine was never built, so the program never ran, but the idea was complete. She also saw that such a machine could work on symbols such as music, not just numbers.

   **Why the other options are wrong:**
   - **Alan Turing** – father of theoretical computer science and AI (Turing machine, Turing test), not the first programmer.
   - **Charles Babbage** – designed the engines and is called the father of the computer.
   - **None of the above** – wrong, because Ada Lovelace is listed.

   **Remember for the exam:**
   - The **Ada** programming language (US Department of Defense) is named after her.
   - Father of the computer: Charles Babbage.
   - Father of the modern computer / computer science: Alan Turing.
   - First electronic general-purpose computer: ENIAC (1945–46).
   - Ada Lovelace Day is celebrated on the second Tuesday of October.

   </details>

16. **English scientist ________ invented the World Wide Web in 1989.** *[Combined 4 Bank Assistant Programmer (AP) 2020 compact it 150 (ET: DU)], [Combined 4 Bank Assistant Programmer (AP) 2020 nipu bhai mcq 969]*  
   a) Vint Cerf  
   b) Robert Elliot Kahn  
   c) Alan Turing  
   d) Tim Berners-Lee

   answer: d — Tim Berners-Lee  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) Tim Berners-Lee.** Tim Berners-Lee, an English scientist working at CERN in Geneva, proposed the World Wide Web in March 1989.

   The *World Wide Web* (WWW) is a system of linked pages that you open with a browser. It runs on top of the *Internet*, which is the global network of connected computers. They are not the same thing: the Internet is the roads, and the Web is one service that uses those roads. To build the Web, Berners-Lee created three key parts: **HTML** (the language of web pages), **HTTP** (the rule for sending pages) and **URL** (the address of a page). He also wrote the first browser, called *WorldWideWeb*, and the first web server, *CERN httpd*. The first website went online on 20 December 1990.

   **Why the other options are wrong:**
   - **Vint Cerf** and **Robert Elliot Kahn** – they designed TCP/IP and are called the "fathers of the Internet", not the Web.
   - **Alan Turing** – a pioneer of computer science and AI; he died in 1954, long before the Web.

   **Remember for the exam:**
   - Web invented: 1989 (proposal), first site: 1990, at CERN.
   - First graphical browser that became popular: Mosaic (1993).
   - Berners-Lee founded the W3C (World Wide Web Consortium) in 1994, which makes web standards.
   - Internet's ancestor: ARPANET (1969).

   </details>

17. **All decimal values and integers are included in set of** *[Probashi Kallyan Bank Programmer: 2019 compact it 214 (ET: AUST)], [Probashi Kallyan Bank Programmer 2019 nipu bhai mcq 1012]*  
   A) whole numbers  
   B) natural numbers  
   C) real numbers  
   D) integers

   answer: C — real numbers  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) real numbers.** The set of real numbers contains every integer and every decimal value, so it is the only option that includes both.

   A *set of numbers* is a group of numbers that share a rule. The sets fit inside each other like boxes:

   - **Natural numbers** – 1, 2, 3, … (counting numbers).
   - **Whole numbers** – 0, 1, 2, 3, … (natural numbers plus 0).
   - **Integers** – …, −2, −1, 0, 1, 2, … (whole numbers plus negatives).
   - **Rational numbers** – any number that can be written as $p/q$ with $q \neq 0$, such as 0.5 or 4/3.
   - **Real numbers** – all rational numbers plus *irrational* numbers such as $\sqrt{2}$ and $\pi$, whose decimals never end or repeat.

   So every decimal value (ending, repeating or never-ending) and every integer lies in the real numbers.

   **Why the other options are wrong:**
   - **A) whole numbers** – no negatives and no decimals, such as 2.5.
   - **B) natural numbers** – no 0, no negatives, no decimals.
   - **D) integers** – no decimals or fractions.

   **Remember for the exam:**
   - Chain: Natural ⊂ Whole ⊂ Integers ⊂ Rational ⊂ Real ⊂ Complex.
   - Irrational examples: $\sqrt{2}$, $\sqrt{3}$, $\pi$, $e$.
   - 0 is a whole number and an integer, but not a natural number (in the school convention).

   </details>

18. **Who invented QWERTY keyboard?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) Steve jobs  
   B) Christopher Latham Sholes  
   C) Brain Sams  
   D) Anderson Palimar

   answer: B — Christopher Latham Sholes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Christopher Latham Sholes.** Christopher Latham Sholes, an American newspaper editor and printer, designed the QWERTY keyboard layout in the early 1870s for his typewriter.

   *QWERTY* is named after the first six letters on the top letter row of the keyboard. Sholes built it for the *Sholes and Glidden typewriter*, with help from Carlos Glidden and Samuel Soulé. In 1873 the rights were sold to E. Remington and Sons, who began selling the machine in 1874. A popular story says the letters were spread out so that the metal type-bars would not jam when common letter pairs were typed fast. The layout became a standard and was later copied to computer keyboards.

   **Why the other options are wrong:**
   - **A) Steve Jobs** – co-founder of Apple; he did not design QWERTY.
   - **C) Brain Sams** and **D) Anderson Palimar** – not real inventors linked with the keyboard; they are made-up distractors.

   **Remember for the exam:**
   - Other keyboard layouts: **Dvorak** (by August Dvorak, 1936, for faster typing), **AZERTY** (France), **QWERTZ** (Germany).
   - A standard PC keyboard has about 101–104 keys.
   - Keys like F1–F12 are *function keys*; Ctrl, Alt, Shift are *modifier keys*.
   - The keyboard is the most common *input device*.

   </details>

19. **Which of the following is the smallest size in the list?** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1030]*  
   A) Zettabyte  
   B) Gigabyte  
   C) Petabyte  
   D) Terabyte

   answer: B — Gigabyte  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Gigabyte.** In the list, gigabyte is the smallest unit, because the order is gigabyte < terabyte < petabyte < zettabyte.

   Each storage unit is about 1000 times (decimal) or 1024 times (binary) bigger than the one before it. So we can just place the units in order and pick the first one:

   | Unit | Symbol | Decimal size |
   |---|---|---|
   | Gigabyte | GB | $10^9$ bytes |
   | Terabyte | TB | $10^{12}$ bytes |
   | Petabyte | PB | $10^{15}$ bytes |
   | Exabyte | EB | $10^{18}$ bytes |
   | Zettabyte | ZB | $10^{21}$ bytes |
   | Yottabyte | YB | $10^{24}$ bytes |

   **Why the other options are wrong:**
   - **A) Zettabyte** – the largest in this list ($10^{21}$ bytes).
   - **C) Petabyte** – 1000 TB, much bigger than a GB.
   - **D) Terabyte** – 1000 GB, so bigger than a GB.

   **Remember for the exam:**
   - Full order: bit < nibble (4 bits) < byte (8 bits) < KB < MB < GB < TB < PB < EB < ZB < YB.
   - A memory trick: "**K**ing **M**ike **G**ave **T**om **P**eter's **E**xtra **Z**ebra **Y**esterday".
   - Newer SI prefixes (2022): ronna ($10^{27}$) and quetta ($10^{30}$).

   </details>

20. **Microprocessor is used first in which generation computers?** *[DESCO Assistant Engineer (CSE) 2016 compact it 257 (ET: N/A)]*  
   a. Second generation  
   b. Third generation  
   c. Fourth generation  
   d. Fifth generation

   answer: c — Fourth generation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Fourth generation.** Microprocessors were first used in fourth-generation computers, which began in 1971 when Intel made the 4004, the first microprocessor.

   A *microprocessor* is a single chip that holds the whole CPU (the control unit and the arithmetic logic unit). Before it, a CPU was built from many separate parts or many chips. Putting the whole CPU on one chip was possible because of **VLSI** (Very Large Scale Integration), which packs thousands or more transistors onto one chip. This made computers small and cheap enough for homes and offices, so personal computers such as the Apple II and IBM PC appeared in this generation.

   ![Timeline of five computer generations: first vacuum tubes, second transistors, third integrated circuits, fourth microprocessors, fifth artificial intelligence](images/computer-fundamental-generations-of-computer.webp)
   *Figure: The five generations of computers and their main technology. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a. Second generation** – used transistors.
   - **b. Third generation** – used integrated circuits (ICs) with SSI/MSI, not a full CPU on one chip.
   - **d. Fifth generation** – focuses on artificial intelligence and parallel processing; microprocessors already existed.

   **Remember for the exam:**

   | Generation | Period | Main technology | Examples |
   |---|---|---|---|
   | First | 1940–1956 | Vacuum tubes | ENIAC, UNIVAC, IBM 650 |
   | Second | 1956–1963 | Transistors | IBM 1401, IBM 7090 |
   | Third | 1964–1971 | Integrated circuits | IBM 360, PDP-11 |
   | Fourth | 1971–present | Microprocessors (VLSI) | IBM PC, Apple II |
   | Fifth | present and beyond | AI, ULSI | AI systems, robots |

   - First microprocessor: Intel 4004 (4-bit, 1971).

   </details>

21. **On which aspect the analog computers are better than digital?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047], [nipu bhai mcq clouditorg exam]*  
   A) Speed  
   B) Accuracy  
   C) Reliability  
   D) Automatic

   answer: A — Speed  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Speed.** An analog computer works on continuous signals and gives its result almost instantly, so for its own kind of problem it is faster than a digital computer, but it is less accurate.

   An *analog computer* uses continuously changing physical quantities, such as voltage, to stand for numbers. The circuit itself behaves like the equation, so the answer appears as soon as the input changes, with no step-by-step calculation. A *digital computer* works with discrete digits (0 and 1) and solves a problem through many small steps. For problems such as differential equations, simulations and measuring instruments, the analog machine solves all parts at the same moment, which is why exams say analog is better in speed.

   Note: some tutorial tables say digital computers are faster for general-purpose work. That is true for general tasks, but among the four options, speed is the only one where the analog machine can win.

   **Why the other options are wrong:**
   - **B) Accuracy** – digital computers are far more accurate; analog results suffer from noise and drift.
   - **C) Reliability** – digital computers are more reliable.
   - **D) Automatic** – digital computers are more automatic and programmable.

   **Remember for the exam:**

   | Point | Analog | Digital |
   |---|---|---|
   | Data | Continuous | Discrete (0/1) |
   | Accuracy | Low | High |
   | Memory | Very little | Large |
   | Examples | Speedometer, thermometer, voltmeter | PC, laptop, calculator |

   - *Hybrid computer* = analog + digital, e.g. ICU patient monitors and petrol pump machines.

   </details>

22. **How many numbers could ENIAC store in its internal memory?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 240 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1047]*  
   A) 100  
   B) 20  
   C) 80  
   D) 40

   answer: B — 20  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) 20.** ENIAC could store 20 numbers in its internal memory, because it had 20 *accumulators*, and each accumulator held one signed 10-digit decimal number.

   **ENIAC** (Electronic Numerical Integrator and Computer) was the first general-purpose electronic digital computer. It was built by John Mauchly and J. Presper Eckert at the University of Pennsylvania and was finished in 1945. An *accumulator* is a register that both stores a number and adds to it. ENIAC had no separate main memory, so its 20 accumulators were its only working storage. That is why it could hold only 20 numbers at a time. A small 100-word core memory was added much later, in 1953.

   **Why the other options are wrong:**
   - **A) 100** – this is the size of the core memory added in 1953, not the original internal storage.
   - **C) 80** and **D) 40** – ENIAC never had that many accumulators.

   **Remember for the exam:**
   - About 18,000 vacuum tubes, more than 30 tons, filled a large room.
   - Worked in **decimal**, not binary.
   - Programmed by setting switches and plugging cables, not by stored programs.
   - **EDVAC** introduced the *stored-program* idea (John von Neumann).
   - **UNIVAC I** (1951) was the first commercial computer in the USA.
   - ENIAC is a first-generation (vacuum tube) computer.

   </details>

23. **Which of the following is a class of computers based on model?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 241 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Digital Computers  
   B) Hybrid Computers  
   C) Analog Computers  
   D) AT Computers

   answer: D — AT Computers  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) AT Computers.** When computers are classified by *model*, the classes are XT, AT and PS/2, so AT computers is the class based on model.

   Computers can be grouped in several ways. By **working principle** (how they handle data) they are analog, digital or hybrid. By **size** they are micro, mini, mainframe and super computers. By **model** they are named after IBM's personal computer lines:

   - **XT** (eXtended Technology) – early PCs with the 8086/8088 processor and an 8-bit data bus.
   - **AT** (Advanced Technology) – IBM PC/AT, released in 1984 with the 80286 processor and a 16-bit bus.
   - **PS/2** (Personal System/2) – IBM's 1987 line, which introduced the PS/2 mouse and keyboard ports and VGA.

   **Why the other options are wrong:**
   - **A) Digital Computers**, **B) Hybrid Computers**, **C) Analog Computers** – these are classes based on how a computer works (type of data), not on model.

   **Remember for the exam:**

   | Basis | Classes |
   |---|---|
   | Working principle / data | Analog, Digital, Hybrid |
   | Size and power | Micro, Mini, Mainframe, Super |
   | Model | XT, AT, PS/2 |
   | Purpose | General-purpose, Special-purpose |

   - The 80286 microprocessor is linked with the AT model.

   </details>

24. **Which of the following is not true?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) Transistors are much smaller  
   B) Transistors produce low heat  
   C) Transistors were less reliable  
   D) Transistors were used in radios and other electronic devices

   answer: C — Transistors were less reliable  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Transistors were less reliable.** This statement is false. Transistors were much more reliable than the vacuum tubes they replaced.

   A *transistor* is a small semiconductor device that can switch or amplify an electric signal. It was invented at Bell Labs in 1947 and was used in second-generation computers (about 1956–1963). Before that, first-generation computers used *vacuum tubes*, which were large glass bulbs that got very hot, used a lot of power and burned out often. Replacing tubes with transistors made computers smaller, faster, cooler, cheaper and more reliable.

   **Why the other options are wrong (they are true statements):**
   - **A) Transistors are much smaller** – true; a transistor is tiny compared with a vacuum tube.
   - **B) Transistors produce low heat** – true; they waste far less energy as heat.
   - **D) Transistors were used in radios and other electronic devices** – true; the "transistor radio" was very popular in the 1950s and 1960s.

   **Remember for the exam:**

   | Point | Vacuum tube (1st gen) | Transistor (2nd gen) |
   |---|---|---|
   | Size | Large | Small |
   | Heat | High | Low |
   | Power use | High | Low |
   | Reliability | Low | High |
   | Language | Machine language | Assembly and early high-level (FORTRAN, COBOL) |

   - Transistor inventors: John Bardeen, Walter Brattain and William Shockley (Bell Labs, 1947).
   - Second-generation memory: magnetic core.

   </details>

25. **Which was the most popular first-generation computer?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 242 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) IBM 1650  
   B) IBM 360  
   C) IBM 1130  
   D) IBM 650

   answer: D — IBM 650  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) IBM 650.** The IBM 650 was the most popular first-generation computer. It was the first mass-produced computer and the most popular computer of the 1950s, with almost 2,000 units built.

   *First-generation* computers (about 1940–1956) used vacuum tubes for their logic circuits. The IBM 650 was announced in 1953 and first installed in 1954. It used vacuum tubes and a rotating *magnetic drum* as its main memory, holding 1,000 to 4,000 words. Because it was cheaper and smaller than other machines of its time, many universities and businesses bought it, so it became the most widely used computer of its generation.

   **Why the other options are wrong:**
   - **A) IBM 1650** – not a well-known IBM model of that era; it is a distractor.
   - **B) IBM 360** – a famous **third-generation** computer family (1964) using integrated circuits.
   - **C) IBM 1130** – a later (1965) computer built with IBM's SLT hybrid circuits, not vacuum tubes.

   **Remember for the exam:**
   - First generation examples: ENIAC, EDVAC, UNIVAC I, IBM 650, IBM 701.
   - Second generation examples: IBM 1401, IBM 7090/7094, CDC 3600.
   - Third generation examples: IBM 360, IBM 370, PDP-11.
   - UNIVAC I (1951) was the first commercial computer; IBM 650 was the first mass-produced one.
   - First-generation memory: magnetic drum; second generation: magnetic core.

   </details>

26. **Which of the following is not a form of data?** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1049]*  
   A) Numbers and characters  
   B) images  
   C) sound  
   D) None of this

   answer: D — None of this  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) None of this.** Numbers, characters, images and sound are all forms of data, so none of the listed options is "not a form of data".

   *Data* means raw facts that a computer can take in, store and process. Data has no meaning by itself; when it is processed and organised it becomes *information*. Inside a computer every kind of data is finally stored as bits (0s and 1s), so many different things can be data:

   - **Numbers and characters** – text and numeric values, e.g. 25, "Dhaka".
   - **Images** – pictures stored as pixels, e.g. JPEG, PNG.
   - **Sound** – audio stored as samples, e.g. MP3, WAV.
   - **Video** – a series of images with sound, e.g. MP4.

   **Why the other options are wrong:**
   - **A) Numbers and characters** – they are the most basic forms of data.
   - **B) images** – images are data (graphic data).
   - **C) sound** – sound is data (audio data).

   **Remember for the exam:**
   - Data → processing → information.
   - Data can be *qualitative* (descriptive, e.g. colour) or *quantitative* (numeric, e.g. age).
   - Data in a computer is measured in bits and bytes.
   - The cycle of a computer: Input → Process → Output, with Storage.

   </details>

27. **Which is equivalent is 1GB?** *[Janata Bank Limited Assistant Engineer (IT) 2015 compact it 261 (ET: N/A)]*  
   A) 1e+4B  
   B) 1e+6B  
   C) 1e+8B  
   D) 1e+9B

   answer: D — 1e+9B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) 1e+9B.** In decimal (SI) notation 1 GB = 1,000,000,000 bytes, which is $1 \times 10^9$ bytes, written in scientific form as 1e+9 B.

   The prefix *giga* means $10^9$ (one billion). The notation "1e+9" is *scientific notation* used by calculators and programs; "e+9" means "times 10 to the power 9". So 1e+9 B means $1 \times 10^9$ bytes. In the binary system 1 GB is $2^{30} = 1{,}073{,}741{,}824$ bytes, which is about 1.07e+9 B, so the closest and correct choice is still 1e+9 B.

   **Why the other options are wrong:**
   - **A) 1e+4B** – $10^4$ = 10,000 bytes, only 10 KB.
   - **B) 1e+6B** – $10^6$ bytes = 1 MB, not 1 GB.
   - **C) 1e+8B** – $10^8$ bytes = 100 MB.

   **Remember for the exam:**

   | Unit | Scientific form (decimal) | Binary value |
   |---|---|---|
   | 1 KB | 1e+3 B | $2^{10}$ = 1,024 B |
   | 1 MB | 1e+6 B | $2^{20}$ = 1,048,576 B |
   | 1 GB | 1e+9 B | $2^{30}$ = 1,073,741,824 B |
   | 1 TB | 1e+12 B | $2^{40}$ B |

   - 1 byte = 8 bits, so 1 GB = $8 \times 10^9$ bits.

   </details>

28. **CPU, ________ are the basic components of a computer system.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 261 (ET: N/A)]*  
   a. Keyboard and monitor  
   b. Main memory and I/O devices  
   c. Keyboard and I/O devices  
   d. Main memory and monitor

   answer: b — Main memory and I/O devices  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Main memory and I/O devices.** The three basic components of a computer system are the CPU, the main memory and the input/output (I/O) devices.

   - **CPU** (Central Processing Unit) – the "brain". It has the ALU (Arithmetic Logic Unit), which does calculations and comparisons, and the Control Unit, which directs all other parts.
   - **Main memory** (primary memory, mainly RAM) – holds the program and data the CPU is using right now.
   - **I/O devices** – input devices bring data in (keyboard, mouse); output devices show results (monitor, printer).

   These parts are joined by *buses* (sets of wires) that carry data, addresses and control signals. This design is called the *von Neumann architecture*.

   ![Block diagram of a computer: input unit, CPU with control unit, ALU and internal memory, output unit, main memory and secondary storage, with data and control paths](images/computer-fundamental-functional-units-block-diagram.webp)
   *Figure: Basic components of a computer. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **a. Keyboard and monitor** – these are only examples of I/O devices; memory is missing.
   - **c. Keyboard and I/O devices** – the keyboard is already an I/O device, and memory is missing.
   - **d. Main memory and monitor** – the monitor is just one output device; input is missing.

   **Remember for the exam:**
   - CPU = ALU + CU (+ registers).
   - Primary memory: RAM (volatile), ROM (non-volatile).
   - Secondary storage: HDD, SSD, pen drive (non-volatile, slower, larger).
   - The system bus = data bus + address bus + control bus.

   </details>

29. **Who among the following is associated with the invention of computer?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*  
   a. Edison  
   b. Babbage  
   c. Mac Millen  
   d. Rangabhashyam

   answer: b — Babbage  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Babbage.** Charles Babbage, an English mathematician, designed the Difference Engine and the Analytical Engine, so he is called the "father of the computer".

   The **Difference Engine** (1820s) was a mechanical calculator that could compute tables of polynomial values automatically. The **Analytical Engine** (designed from 1837) was much bigger in idea: it was a general-purpose, programmable machine. It had a *mill* (like today's CPU) to do arithmetic, a *store* (like memory) to hold numbers, and it took instructions on *punched cards*, an idea borrowed from the Jacquard loom. It could also make decisions (branching) and repeat steps (loops). These are the core ideas of every modern computer, even though the machine was never fully built in his lifetime.

   **Why the other options are wrong:**
   - **a. Edison** – Thomas Edison invented the practical electric bulb and the phonograph, not the computer.
   - **c. Mac Millen** – not linked to the invention of the computer.
   - **d. Rangabhashyam** – not linked to the invention of the computer.

   **Remember for the exam:**

   | Title | Person |
   |---|---|
   | Father of the computer | Charles Babbage |
   | First programmer | Ada Lovelace |
   | Father of modern computer science | Alan Turing |
   | Stored-program concept | John von Neumann |
   | ENIAC builders | Eckert and Mauchly |
   | Punched card tabulator (1890 census) | Herman Hollerith |

   </details>

30. **What are the four key functions of a computer system?** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 269 (ET: N/A)]*  
   a. input, processing, output & storage  
   b. keyboard, display, memory & disk drive  
   c. bits, bytes, words & OSI  
   d. word processing, spreadsheets & database

   answer: a — input, processing, output & storage  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. input, processing, output & storage.** Every computer does four basic jobs: it takes **input**, **processes** it, gives **output** and **stores** data for later use.

   This is often called the *IPOS cycle* (Input–Process–Output–Storage):

   - **Input** – data and instructions enter the computer through input devices such as a keyboard, mouse or scanner.
   - **Processing** – the CPU works on the data: it calculates, compares and arranges it.
   - **Output** – the result is shown or given out through devices such as a monitor, printer or speaker.
   - **Storage** – data and results are saved in memory (RAM) or on storage (hard disk, SSD) so they can be used again.

   Some books add a fifth function, **control**, which is done by the control unit to keep all steps in order.

   **Why the other options are wrong:**
   - **b. keyboard, display, memory & disk drive** – these are hardware devices, not functions.
   - **c. bits, bytes, words & OSI** – bits, bytes and words are data units, and OSI is a network model.
   - **d. word processing, spreadsheets & database** – these are application software types.

   **Remember for the exam:**
   - Input device examples: keyboard, mouse, scanner, microphone, OMR, OCR, MICR.
   - Output device examples: monitor, printer, speaker, plotter, projector.
   - Both input and output: touchscreen, modem.
   - Data → processing → information.
   - The processing is done by the CPU (ALU + Control Unit).

   </details>

31. **This is the smallest unit of data in a computer ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Bit  
   b. Byte  
   c. Nibble  
   d. Word

   answer: a — Bit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Bit.** A *bit* (binary digit) is the smallest unit of data in a computer. It can hold only one of two values: 0 or 1.

   A computer stores everything with electric states that are either off or on, so 0 and 1 are the natural building blocks. Bigger units are made by grouping bits:

   - **Nibble** – 4 bits (one hexadecimal digit).
   - **Byte** – 8 bits; usually enough to store one character in ASCII.
   - **Word** – the number of bits the CPU handles at one time; it depends on the processor (for example 16, 32 or 64 bits).

   **Why the other options are wrong:**
   - **b. Byte** – 8 bits, so it is bigger than a bit. It is the smallest *addressable* unit of memory, not the smallest unit of data.
   - **c. Nibble** – 4 bits, bigger than a bit.
   - **d. Word** – a group of bytes, the largest of these four.

   **Remember for the exam:**

   | Unit | Size |
   |---|---|
   | Bit | 0 or 1 |
   | Nibble | 4 bits |
   | Byte | 8 bits |
   | Kilobyte | 1024 bytes (binary) |
   | Word | CPU-dependent (16/32/64 bits) |

   - The term "bit" was made popular by Claude Shannon (1948); it is a short form of "binary digit".
   - With $n$ bits you can make $2^n$ different patterns, e.g. 8 bits give 256.

   </details>

## ICT & Emerging Technology (27)

1. **Which disaster recovery site is ready to operate with minimal delay?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Cold site  
   B) Empty site  
   C) Hot site  
   D) Storage-only site

   answer: C — Hot site  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Hot site.** A hot site is a fully equipped backup location that already has running systems and up-to-date data, so work can move there with very little delay.

   *Disaster recovery* (DR) means the plans and places an organisation uses to keep working after a fire, flood, cyber-attack or power failure. A *recovery site* is a second location where work can continue. Recovery sites come in three main types, based on how ready they are:

   - **Hot site** – a near copy of the main data centre, with hardware, software, network links and data kept in sync, often in real time. It can take over within minutes or hours. It is the most expensive.
   - **Warm site** – has some hardware and network links, but data may be days old. It takes hours to a day to start.
   - **Cold site** – only space, power, cabling and cooling. Equipment and data must be brought in, so it takes days or weeks. It is the cheapest.

   **Why the other options are wrong:**
   - **A) Cold site** – has no ready systems or current data; recovery is the slowest.
   - **B) Empty site** – not a standard DR term; an empty room cannot run anything.
   - **D) Storage-only site** – only keeps backups; it cannot run services by itself.

   **Remember for the exam:**
   - **RTO** (Recovery Time Objective) – the longest time a system may stay down.
   - **RPO** (Recovery Point Objective) – the most data (measured in time) that may be lost.
   - Hot site: lowest RTO, highest cost. Cold site: highest RTO, lowest cost.
   - A *mirrored site* is an exact live copy, even faster than a hot site.

   </details>

2. **Which famous concept was proposed by Satoshi Nakamoto?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Bitcoin  
   (b) Lite Coin  
   (c) Doge Coin  
   (d) Polkadot

   answer: a — Bitcoin  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Bitcoin.** Satoshi Nakamoto, an unknown person or group using that name, proposed Bitcoin in a white paper published on 31 October 2008.

   **Bitcoin** is a *cryptocurrency*, which is digital money protected by cryptography (secret-code techniques). It has no central bank. Instead, every transaction is recorded on a public **blockchain**, a shared ledger copied on thousands of computers. The white paper was called "Bitcoin: A Peer-to-Peer Electronic Cash System". Nakamoto mined the first block, called the *genesis block*, on 3 January 2009, which started the Bitcoin network. Bitcoin is the first decentralised cryptocurrency.

   **Why the other options are wrong:**
   - **(b) Lite Coin** – Litecoin was created by Charlie Lee in 2011.
   - **(c) Doge Coin** – Dogecoin was created by Billy Markus and Jackson Palmer in 2013, as a joke coin.
   - **(d) Polkadot** – created by Gavin Wood (a co-founder of Ethereum) around 2016–2020.

   **Remember for the exam:**
   - Bitcoin maximum supply: 21 million coins.
   - Smallest unit of Bitcoin: 1 **satoshi** = 0.00000001 BTC.
   - Bitcoin uses **Proof of Work** (miners solve hash puzzles) with the SHA-256 hash.
   - Ethereum was proposed by Vitalik Buterin (2013) and added *smart contracts*.
   - A crypto *wallet* stores the private keys, not the coins themselves.

   </details>

3. **A bank manager wants to send a security circular via email to 50 branch managers without revealing the email addresses of the recipients to each other. Which email field should the manager use to input the email addresses?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 801]*  
   (a) To  
   (b) CC (Carbon Copy)  
   (c) BCC  
   (d) Subject

   answer: c — BCC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) BCC.** BCC (Blind Carbon Copy) sends the email to every address in it but hides those addresses from the other recipients, so the 50 branch managers cannot see each other's email addresses.

   When you write an email there are three address fields:

   - **To** – the main recipients. Every recipient can see all addresses in To.
   - **CC** (Carbon Copy) – people who get a copy for their information. All recipients can see CC addresses too.
   - **BCC** (Blind Carbon Copy) – hidden recipients. They receive the mail, but their addresses are removed from the headers that others see.

   So for a bulk circular where privacy matters, the manager should put all 50 addresses in BCC. A common practice is to put the sender's own address in To and everyone else in BCC. This also stops "Reply All" storms and protects the addresses from spammers.

   **Why the other options are wrong:**
   - **(a) To** – all 50 addresses would be visible to everyone.
   - **(b) CC (Carbon Copy)** – CC addresses are also visible to every recipient.
   - **(d) Subject** – it holds the title of the message, not addresses.

   **Remember for the exam:**

   | Protocol | Job | Port |
   |---|---|---|
   | SMTP | Send email | 25 (587 for submission) |
   | POP3 | Download email (usually removes from server) | 110 |
   | IMAP | Read email kept on the server, synced | 143 |

   - An email address has two parts: *username* @ *domain*.
   - **MIME** lets email carry attachments such as images and files.

   </details>

4. **Which component processes sensor data and controls IoT devices?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 812]*  
   (a) Microcontroller  
   (b) Scanner  
   (c) Printer  
   (d) Monitor

   answer: a — Microcontroller  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Microcontroller.** A microcontroller reads the data from sensors, processes it and then controls the IoT device, so it acts as the "brain" of the device.

   **IoT** (Internet of Things) means everyday objects, such as fans, lights, meters and cameras, that have electronics and a network link so they can collect data and be controlled. A *microcontroller* (MCU) is a small computer on a single chip. It has a processor, a little memory (flash and RAM) and input/output pins, all in one package. In an IoT device:

   - **Sensors** (input) measure things such as temperature, light or motion and send signals to the MCU.
   - The **MCU** runs a small program that decides what to do with the readings.
   - **Actuators** (output), such as motors, relays or LEDs, do the action.

   Example: Temperature sensor → Microcontroller → Fan ON/OFF. Many MCUs, such as the ESP32, also have built-in Wi-Fi to send data to the cloud.

   **Why the other options are wrong:**
   - **(b) Scanner** – an input device that copies images of paper documents.
   - **(c) Printer** – an output device that prints on paper.
   - **(d) Monitor** – an output device that shows pictures on a screen.

   **Remember for the exam:**
   - Popular IoT boards: Arduino (ATmega328P MCU), ESP8266 / ESP32 (MCU with Wi-Fi), Raspberry Pi (a full single-board computer, not just an MCU).
   - Microprocessor = CPU only; microcontroller = CPU + memory + I/O on one chip.
   - Common IoT protocols: MQTT, CoAP, Zigbee, Bluetooth Low Energy.
   - The term "Internet of Things" was coined by Kevin Ashton (1999).

   </details>

5. **Which video compression standard is widely used in modern surveillance systems?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 810]*  
   (a) MPEG-1  
   (b) BMP  
   (c) TIFF  
   (d) H.265 (HEVC)

   answer: d — H.265 (HEVC)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) H.265 (HEVC).** H.265, also called HEVC (High Efficiency Video Coding), is the modern video compression standard used in new surveillance (CCTV/IP camera) systems because it makes video files much smaller at the same quality.

   *Video compression* means removing repeated or less important picture data so that video takes less storage and less network bandwidth. A *codec* (coder–decoder) is the method used to do it. HEVC was approved by the ITU-T in 2013. It gives about 25–50% better compression than the older **H.264 (AVC)** at the same visual quality. Surveillance cameras record 24 hours a day, often in high resolution (1080p or 4K), so saving half the storage and bandwidth is a big benefit. That is why modern NVRs and IP cameras support H.265.

   **Why the other options are wrong:**
   - **(a) MPEG-1** – an old 1993 video standard (used in Video CDs) with poor compression by today's standards.
   - **(b) BMP** – a still-image (bitmap) file format, not a video standard; it is usually uncompressed.
   - **(c) TIFF** – a still-image format used in printing and scanning, not video.

   **Remember for the exam:**

   | Standard | Year | Note |
   |---|---|---|
   | MPEG-1 | 1993 | Video CD; MP3 audio comes from MPEG-1 Layer 3 |
   | MPEG-2 | 1995 | DVD, digital TV |
   | H.264 / AVC (MPEG-4 Part 10) | 2003 | Blu-ray, most web video |
   | H.265 / HEVC | 2013 | About 2× better than H.264; 4K |
   | AV1 | 2018 | Royalty-free, by AOMedia |

   - Image formats: JPEG (lossy), PNG (lossless), GIF (256 colours), BMP, TIFF.

   </details>

6. **Blockchain is best described as:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 809]*  
   (a) A centralized database controlled by one organization  
   (b) A distributed and tamper-resistant digital ledger  
   (c) A computer virus  
   (d) A web browser technology

   answer: b — A distributed and tamper-resistant digital ledger  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) A distributed and tamper-resistant digital ledger.** A blockchain is a shared record book (ledger) that is copied across many computers and is linked with hashes so that old records cannot be quietly changed.

   A *ledger* is a list of records, such as transactions. In a blockchain the records are grouped into **blocks**. Each block stores the *hash* of the block before it. A *hash* is a short fixed-length "fingerprint" of data; if the data changes even a little, the hash changes completely. Because each block holds the previous block's hash, the blocks form a **chain**. The chain is kept on many computers (called *nodes*) at once, which makes it **distributed**. To change an old block, an attacker would have to redo every later block and also convince most of the network, which is practically impossible. That makes it **tamper-resistant**.

   **Why the other options are wrong:**
   - **(a) A centralized database controlled by one organization** – the opposite; a blockchain is decentralised with no single owner.
   - **(c) A computer virus** – a virus is harmful self-copying software, not a ledger.
   - **(d) A web browser technology** – browsers display web pages; they have nothing to do with ledgers.

   **Remember for the exam:**
   - Key properties: decentralised, transparent, immutable, secure (cryptographic hashing).
   - Consensus methods: Proof of Work (Bitcoin), Proof of Stake (Ethereum now).
   - Types: public (Bitcoin), private (one organisation), consortium (a group), hybrid.
   - First block = *genesis block*.
   - *Smart contract* = a program stored on a blockchain that runs automatically when conditions are met.

   </details>

7. **____ ensures that data cannot be altered in a block chain. 9.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Consensus mechanism  
   (b) Smart contract  
   (c) Immutability  
   (d) Distributed ledger

   answer: c — Immutability  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Immutability.** Immutability is the blockchain property that once data is written into a block, it cannot be altered or deleted.

   *Immutable* means "cannot be changed". A blockchain gets this property from the way its blocks are linked. Each block header stores the **hash** of the previous block. A hash is a fixed-length fingerprint of data; change one letter and the hash becomes totally different. So if someone edits an old block, that block's hash changes, the next block's "previous hash" no longer matches, and every later link breaks. Honest nodes in the network compare their copies, see the broken chain and reject it.

   ![Blockchain structure: blocks n-1, n and n+1 linked like a chain, each with header, previous block address (hash), timestamp, nonce and Merkle root](images/computer-fundamental-blockchain-structure.webp)
   *Figure: Each block stores the previous block's hash, which links the blocks and makes old data immutable. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - **(a) Consensus mechanism** – the method nodes use to agree on which new block to add (e.g. Proof of Work). It supports security but the property asked for is immutability.
   - **(b) Smart contract** – a self-running program on a blockchain; it does not stop data changes.
   - **(d) Distributed ledger** – describes *where* the data lives (copied on many nodes), not the "cannot be altered" property.

   **Remember for the exam:**
   - Block header parts: previous block hash, timestamp, nonce, Merkle root.
   - **Merkle root** – one hash that summarises all transactions in the block.
   - **Nonce** – the number miners change to find a valid hash in Proof of Work.
   - Bitcoin uses the SHA-256 hash function.
   - A *51% attack* happens when one group controls most of the mining power.

   </details>

8. **What is a distributed ledger on a peer-to-peer network called?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Block Chain

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Blockchain.** A distributed ledger that is shared and kept up to date on a peer-to-peer network is called a blockchain.

   - A **ledger** is a record book of transactions.
   - **Distributed** means that the same ledger is copied on many computers instead of one central server.
   - A **peer-to-peer (P2P) network** is a network where every computer (node) is equal; there is no main server, and nodes talk to each other directly.

   In a blockchain, the records are grouped into blocks, and each block holds the hash (a digital fingerprint) of the previous block, so the blocks form a chain. Every node keeps a full copy and checks new blocks using a *consensus mechanism*, a rule that lets all nodes agree on the correct state, such as Proof of Work or Proof of Stake. Because no single party controls it, nobody can secretly change the data.

   Note: "distributed ledger technology" (DLT) is the wider family; a blockchain is the most common kind of DLT. Exams that ask this question expect "blockchain".

   **Remember for the exam:**
   - First blockchain application: Bitcoin (2009), proposed by Satoshi Nakamoto.
   - Types of blockchain: public, private, consortium, hybrid.
   - Main features: decentralisation, transparency, immutability, security.
   - Uses: cryptocurrency, supply-chain tracking, land records, digital identity, voting.
   - Other DLTs that are not strict chains: Hedera Hashgraph, IOTA Tangle.

   </details>

9. **In which way blockchain data can be modified?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** Cannot Modify

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: It cannot be modified.** Data that is already confirmed on a blockchain cannot be edited or deleted; this property is called *immutability*.

   Each block stores the **hash** of the block before it. A hash is a short fingerprint of data that changes completely if the data changes even slightly. If someone changes a record in an old block:

   - Step 1: that block's hash changes.
   - Step 2: the next block still holds the old hash, so the link breaks.
   - Step 3: every later block becomes invalid too.
   - Step 4: the other nodes still have the correct copy, so they reject the tampered chain.

   To succeed, an attacker would have to redo the work for all later blocks faster than the rest of the network, which needs control of more than half of the network's power (a *51% attack*). In practice this is almost impossible on a large blockchain.

   So the only way to "fix" a wrong record is to add a **new** transaction that corrects it. The old record stays in the history for ever.

   **Remember for the exam:**
   - Immutability comes from hash linking + distributed copies + consensus.
   - *Append-only*: new blocks can only be added at the end.
   - *Genesis block* = the first block, with no previous block.
   - Hash function used by Bitcoin: SHA-256.
   - A private (permissioned) blockchain is still append-only, but fewer nodes guard it.

   </details>

10. **In which way can blockchain data be modified?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: It cannot be modified.** Blockchain data is *immutable*, which means that once a block is added to the chain, nobody can change it.

   **Why?** Every block carries its own *hash* (a short digital fingerprint computed from the block's contents) and also the hash of the block before it. If someone changes even one character in an old block, that block's hash changes. The next block still stores the old hash, so the link breaks, and every block after it becomes invalid. All the other *nodes* (computers that keep a copy of the chain) compare their copies, see the mismatch and reject the fake version.

   So a wrong entry is never edited. Instead, a **new transaction** is added that reverses or corrects it, and both records stay in the history.

   ![Chain of blocks n-1, n and n+1, where each block holds a header, the previous block address (hash), a timestamp, a nonce and a Merkle root](images/computer-fundamental-blockchain-structure.webp)
   *Figure: Each block stores the previous block's hash, which links the blocks into a chain. Source: GeeksforGeeks.*

   **Remember for the exam**
   - Blockchain = decentralized, distributed, append-only ledger.
   - Key property: **immutability** (tamper-proof).
   - A block holds: transactions, timestamp, nonce, Merkle root, previous block hash, its own hash.
   - *Nonce* = the number miners change during Proof of Work.
   - *Merkle root* = one hash that summarizes all transactions in the block.
   - First block of a chain = *genesis block*.

   </details>

11. **What is a distributed ledger on a peer-to-peer network called?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 911]*  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: Blockchain.** A blockchain is a *distributed ledger* that is shared and kept in sync over a *peer-to-peer (P2P)* network.

   A *ledger* is simply a book of records, such as a list of who paid whom. In a normal bank, one central server keeps this book. In a blockchain, every participating computer (called a *node*) keeps its own full copy. A *peer-to-peer network* means the nodes talk directly to each other, with no central server in the middle.

   When a new transaction happens, it is broadcast to the nodes. The nodes check it and agree on it using a *consensus mechanism* (a set of rules for agreeing, such as Proof of Work or Proof of Stake). Only then is it added to the chain. Because thousands of copies exist, there is no single point of failure, and no single owner can secretly change the records.

   **Remember for the exam**
   - Distributed ledger on a P2P network = **blockchain** (blockchain is the best-known type of DLT, Distributed Ledger Technology).
   - Node = a computer that stores a copy of the ledger and validates transactions.
   - Consensus mechanisms: **Proof of Work** (Bitcoin), **Proof of Stake**.
   - First blockchain application: **Bitcoin**, described by **Satoshi Nakamoto**.
   - Blockchain properties: decentralized, transparent, immutable, secured by cryptographic hashes.

   </details>

12. **What is Smart Bangladesh?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*  
   (a) Smart Citizens>Smart Government>Smart Economy>Smart Society  
   (b) Smart Citizens>Smart Government>Smart Industry>Smart Society  
   (c) Smart Citizens>Smart People>Smart Economy>Smart Society  
   (d) Smart Citizens>Smart Government>Smart Economy>Smart Learn

   answer: a — Smart Citizens>Smart Government>Smart Economy>Smart Society  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Smart Citizens > Smart Government > Smart Economy > Smart Society.** These are the four pillars of the *Smart Bangladesh Vision 2041*.

   Smart Bangladesh is the Government of Bangladesh's plan to follow *Digital Bangladesh* (Vision 2021). Digital Bangladesh mainly put services online. Smart Bangladesh goes one step further: it aims for a knowledge-based, innovative country by 2041, where citizens, government, business and society all use technology well.

   The four pillars are:
   - **Smart Citizen** – people with digital skills.
   - **Smart Government** – paperless, online, data-driven public services.
   - **Smart Economy** – a cashless, technology-driven economy.
   - **Smart Society** – an inclusive society connected by technology.

   **Why the other options are wrong**
   - (b) "Smart Industry" is not a pillar; the economy pillar is Smart **Economy**.
   - (c) "Smart People" is not a pillar; Smart **Government** is.
   - (d) "Smart Learn" is not a pillar; Smart **Society** is.

   **Remember for the exam**

   | Vision | Target year | Key idea |
   |---|---|---|
   | Digital Bangladesh | 2021 | Government and public services online |
   | Smart Bangladesh | 2041 | 4 pillars: Smart Citizen, Government, Economy, Society |

   - Trick to recall the order: **C-G-E-S** (Citizen, Government, Economy, Society).

   </details>

13. **What does a block in a Blockchain?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) A blockchain is a centralized digital ledger consisting of records called blocks  
   (b) A blockchain is a decentralized, distributed, digital ledger consisting of records called blocks  
   (c) A blockchain is a centralized digital ledger consisting of records called blocks  
   (d) None of the above

   answer: b — A blockchain is a decentralized, distributed, digital ledger consisting of records called blocks  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) A blockchain is a decentralized, distributed, digital ledger consisting of records called blocks.**

   Let us break the definition down:
   - **Digital ledger** – an electronic record book of transactions.
   - **Blocks** – the records. Each block holds a group of transactions.
   - **Decentralized** – no single company or server is in control.
   - **Distributed** – every node (participating computer) keeps a full copy of the ledger.

   Each block also stores the hash (digital fingerprint) of the previous block, so the blocks form a chain. Because the copies are spread over many nodes and linked by hashes, the records are very hard to change.

   ![Three network shapes: centralized with one hub, decentralized with several hubs, and distributed where every node links to many others](images/computer-fundamental-centralized-decentralized-distributed-network.png)
   *Figure: Centralized vs decentralized vs distributed networks. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) and (c) say *centralized*. A centralized ledger is controlled by one authority, like a bank's database. That is exactly what blockchain avoids.
   - (d) is wrong because (b) is correct.

   **Remember for the exam**
   - Centralized = one controller; Decentralized = several controllers; Distributed = everyone holds a copy.
   - Blockchain types: **public** (Bitcoin, Ethereum), **private** (one organization), **consortium** (a group of organizations), **hybrid**.
   - Bundle of transactions = **block**; first block = **genesis block**.
   - Blockchain is *append-only*: you can add blocks but not edit old ones.

   </details>

14. **Which one of the following process is the main task for the computer in mapping the geographical data?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Data storage  
   (খ) Data visualization  
   (গ) Data retrieving and drawing  
   (ঘ) Data collection

   answer: গ — Data retrieving and drawing  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Data retrieving and drawing.** In computer mapping, the main job of the computer is to take the stored geographic data out again and draw it as a map.

   Computer mapping (also called *computer cartography*) started so that map making could be automated. Geographic data, such as the location of roads, rivers or district boundaries, is first stored in a database. When a map is needed, the computer *retrieves* (reads back) the needed data, processes it (for example, changes the scale or the projection) and *draws* it as points, lines and polygons on the screen or on paper. Doing this by hand takes days; a computer does it in seconds and can redraw it any number of times.

   **Why the other options are weaker**
   - (ক) Data storage is only one step; storing data does not make a map.
   - (খ) Data visualization is part of the result, but the task the computer performs is fetching and drawing the data.
   - (ঘ) Data collection is done mostly by surveys, GPS and remote sensing, not by the mapping computer itself.

   **Remember for the exam**
   - *GIS* (Geographic Information System) = software to capture, store, manipulate, analyze and display geographic data.
   - Spatial data types: **point** (well, city), **line** (road, river), **polygon** (district, lake).
   - Data models: **vector** (points, lines, polygons) and **raster** (grid of cells, like a satellite image).
   - Main steps: data input, storage, retrieval/processing, display/output.

   </details>

15. **Which of the following is not in connection with blockchain technology?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Peer-to-Peer digital currency  
   (খ) Centralized social network  
   (গ) Peer-to-Peer social network  
   (ঘ) Distributed Ledger management

   answer: খ — Centralized social network  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Centralized social network.** Blockchain is built on *decentralization*, so a centralized system is the opposite of what blockchain offers.

   In a centralized social network, such as a normal social media site, one company owns the servers, stores all posts and decides who can see or delete them. A blockchain instead spreads the data over a *peer-to-peer* network: every node keeps a copy, and no single owner controls it. So a centralized network has no link with blockchain.

   **Why the other options are connected with blockchain**
   - (ক) **Peer-to-peer digital currency** – this is Bitcoin, the first use of blockchain.
   - (গ) **Peer-to-peer social network** – decentralized social platforms can run on blockchain, with no central owner.
   - (ঘ) **Distributed ledger management** – a blockchain *is* a distributed ledger.

   **Remember for the exam**
   - Blockchain keywords: decentralized, distributed, peer-to-peer, immutable, consensus, cryptographic hash.
   - Uses of blockchain: cryptocurrency, smart contracts (Ethereum), supply-chain tracking, digital identity, land records.
   - *Smart contract* = a program stored on the blockchain that runs automatically when its conditions are met.
   - "Centralized" or "single authority" in an option is usually the **not related** answer in blockchain MCQs.

   </details>

16. **Smallest unit of bit coin is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) unit coin  
   b) satoshis  
   c) etherum  
   d) litecoin

   answer: b — satoshis  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) satoshis.** The satoshi is the smallest unit of bitcoin. One bitcoin = 100,000,000 (one hundred million) satoshis, so 1 satoshi = 0.00000001 BTC.

   The unit is named after **Satoshi Nakamoto**, the pseudonymous person or group who published the Bitcoin white paper. Small units are useful because one bitcoin is expensive, so everyday payments and fees are often counted in satoshis ("sats").

   **Why the other options are wrong**
   - (a) "unit coin" is not a real bitcoin unit.
   - (c) Ethereum is a different blockchain platform; its coin is Ether and its smallest unit is the *wei*.
   - (d) Litecoin is a separate cryptocurrency, not a part of bitcoin.

   **Remember for the exam**

   | Fact | Value |
   |---|---|
   | Smallest unit of bitcoin | Satoshi (10⁻⁸ BTC) |
   | Creator | Satoshi Nakamoto |
   | Maximum supply | 21 million BTC |
   | New block time | about every 10 minutes |
   | Consensus | Proof of Work (mining) |
   | Ethereum's coin / smallest unit | Ether / wei |

   </details>

17. **In a block chain, a bundle of transaction is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 173 (ET: N/A)]*  
   a) node  
   b) block  
   c) chain  
   d) nonce

   answer: b — block  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) block.** In a blockchain, a group (bundle) of transactions is stored together in a **block**.

   Here is how it works. People send transactions to the network. These transactions are collected into a block. The block is then sent to all nodes, which check it. Once the nodes agree it is valid, the block is added to the end of the chain, and the money or data moves.

   ![Flow showing A sends money to B, a block of transactions is broadcast to every party, the parties approve it, it is added to the blockchain and the money moves from A to B](images/computer-fundamental-blockchain-transaction-flow.png)
   *Figure: How a block of transactions is created, approved and added to the blockchain. Source: GeeksforGeeks.*

   **Why the other options are wrong**
   - (a) **Node** – a computer in the network that stores a copy of the blockchain; it is not a bundle of transactions.
   - (c) **Chain** – the whole linked list of blocks, not one bundle.
   - (d) **Nonce** – a number ("number used once") that miners keep changing to find a valid block hash in Proof of Work.

   **Remember for the exam**
   - Block = group of transactions + timestamp + nonce + previous hash + Merkle root.
   - Chain = blocks linked by hashes.
   - First block = **genesis block**.
   - Miners = nodes that create new blocks in Proof of Work.
   - Bitcoin adds a new block about every 10 minutes.

   </details>

18. **The study of the way people work with tools is called.** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 161 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 964], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1001]*  
   A) debugging  
   B) programming  
   C) ergonomics  
   D) kinetics

   answer: C — ergonomics  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) ergonomics.** Ergonomics is the study of how people work with tools, machines and their workplace, so that these can be designed to fit the human body and mind.

   The word comes from Greek *ergon* (work) and *nomos* (natural law). In computing, ergonomics is about setting up keyboards, chairs, desks and screens so that users stay comfortable and avoid injury. Poor ergonomics can cause *repetitive strain injury (RSI)* and *carpal tunnel syndrome* (pain and numbness in the wrist and hand).

   **Why the other options are wrong**
   - A) **Debugging** – finding and fixing errors (bugs) in a program.
   - B) **Programming** – writing instructions for a computer.
   - D) **Kinetics** – a branch of physics/chemistry about motion and its causes, or about reaction rates.

   **Remember for the exam**
   - Ergonomic devices: split/ergonomic keyboard, vertical mouse, adjustable chair, wrist rest.
   - Health problems from bad setup: RSI, carpal tunnel syndrome, eye strain (computer vision syndrome), back pain.
   - Ergonomics is also called *human factors engineering*.

   </details>

19. **কোনটি Social media network নয়?** *[BPSC Assistant Network Engineer 2019 compact it 197 (ET: N/A)]*  
   A) LinkedIn  
   B) Google+  
   C) Internet Explorer  
   D) Twitter

   answer: C — Internet Explorer  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Internet Explorer.** Internet Explorer is a *web browser* made by Microsoft, not a social media network.

   A *web browser* is software used to open and view websites. A *social media network* is an online service where users create profiles, connect with others and share posts. Internet Explorer was Microsoft's browser for Windows; it was replaced by **Microsoft Edge** (released in 2015), and support for IE 11 ended in June 2022.

   **Why the other options are social networks**
   - A) **LinkedIn** – a professional social network for jobs and careers.
   - B) **Google+** – Google's social network (now shut down for consumers, but it was a social network).
   - D) **Twitter** – a microblogging social network, now renamed **X**.

   **Remember for the exam**

   | Web browsers | Social networks |
   |---|---|
   | Internet Explorer, Microsoft Edge | Facebook, LinkedIn |
   | Google Chrome, Mozilla Firefox | Twitter (X), Instagram |
   | Safari, Opera | Google+ (closed), WhatsApp (messaging) |

   - First graphical browser that became popular: **Mosaic**; first web browser: **WorldWideWeb** by Tim Berners-Lee.

   </details>

20. **Information, a combination of graphics, text, sound, video and animation is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 194 (ET: N/A)]*  
   (a) Multitask  
   (b) Multimedia  
   (c) Multiprocessor  
   (d) Multiprogramming me

   answer: b — Multimedia  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Multimedia.** Multimedia is content that combines text, graphics, sound (audio), video and animation, usually handled by a computer.

   "Multi" means many, and "media" means forms of communication. So multimedia simply means using several forms together. A tutorial video with narration, on-screen text and animated diagrams is a good example. When the user can control what they see, for example by clicking buttons in a game or website, it is called *interactive* or *non-linear* multimedia.

   **Why the other options are wrong**
   - (a) **Multitask(ing)** – an operating system running several tasks at the same time.
   - (c) **Multiprocessor** – a computer with two or more CPUs.
   - (d) **Multiprogramming** – keeping several programs in memory so the CPU always has one to run.

   **Remember for the exam**
   - Five components of multimedia: **text, graphics (images), audio, video, animation**.
   - *Linear* multimedia: user cannot control it (a movie). *Non-linear*: user controls it (a game, website).
   - *Hypermedia* = multimedia with hyperlinks between the pieces.
   - Common formats: JPEG/PNG (image), MP3 (audio), MP4 (video), GIF (simple animation).

   </details>

21. **Which one is not an example of disruptive technology?** *[Sonali & Janata Bank Assistant Programmer 2018 compact it 238 (ET: N/A)]*  
   A) 3D printing  
   B) Internet of things  
   C) Robotics  
   D) Executive dashboard

   answer: D — Executive dashboard  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Executive dashboard.** An executive dashboard only shows existing business data in charts. It does not change how an industry works, so it is not a disruptive technology.

   A *disruptive technology* (term made popular by Clayton Christensen in 1995–1997) is a new technology that changes a market so much that it replaces older products, companies or ways of working. Digital photography replacing film cameras and smartphones replacing feature phones are classic examples. The opposite is a *sustaining* technology, which just improves an existing product for existing customers.

   An *executive dashboard* is a screen in a management information system that shows key figures (sales, profit, KPIs) in one place. It is useful, but it is a reporting tool that improves an existing practice, not a technology that reshapes an industry.

   **Why the others are disruptive**
   - A) **3D printing** – builds objects layer by layer, changing manufacturing and prototyping.
   - B) **Internet of Things (IoT)** – connects everyday devices to the internet, changing homes, cities and factories.
   - C) **Robotics** – automates physical work, changing manufacturing, logistics and healthcare.

   **Remember for the exam**
   - Disruptive vs sustaining innovation: disruptive replaces the market; sustaining improves existing products.
   - Other common examples: AI, blockchain, cloud computing, autonomous vehicles.
   - Dashboards belong to MIS/DSS/EIS (Executive Information System) reporting.

   </details>

22. **Which one of the following is an example of redundancy?** *[Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1025]*  
   (a) Data center  
   (b) Aeroplane  
   (c) Motor car  
   (d) None of these

   answer: a — Data center  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Data center.** *Redundancy* means keeping extra copies of important parts so that the system keeps working if one part fails. A data center is the standard IT example.

   A data center is a building full of servers, storage and network equipment. It cannot be allowed to stop, so it is built with spare parts for everything: two or more power supplies, backup generators and UPS units, extra cooling, several network links, RAID disks, and even a backup site in another city (*geographic redundancy*). If one part fails, the spare takes over and users notice nothing.

   **About the other options:** an aeroplane also uses redundant parts (for example, triplicated flight-control units), so the question is a little ambiguous. But in an IT exam the expected answer is the data center, which is built entirely around redundancy. A motor car is a normal single-system machine.

   **Remember for the exam**
   - Redundancy removes a *single point of failure* (SPOF).
   - *Active* redundancy: a backup switches in automatically when a fault is detected. *Passive* redundancy: extra capacity absorbs a failure with no switching.
   - **N+1** = one more component than needed (e.g. 4 power units where 3 are enough).
   - IT examples: RAID 1 mirroring, redundant power supply, clustering, failover server, backup data center (disaster recovery site).

   </details>

23. **AR refers to which of the following environment—** *[Combined Bank Senior Officer (IT) 2018 compact it 223 (ET: DU)], [Combined Bank Senior Officer (IT/ICT) 2018 nipu bhai mcq 1029]*  
   A) Artificial Reality  
   B) Augmented Report  
   C) Artificial Report  
   D) Augmented Reality

   answer: D — Augmented Reality  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Augmented Reality.** AR stands for Augmented Reality, a technology that adds computer-made images, text or sounds on top of your live view of the real world.

   "Augment" means to add to. In AR you still see the real world, usually through a phone camera or smart glasses, but extra digital objects are placed in it. **Pokémon Go**, which shows cartoon creatures on the street through your phone camera, and **Snapchat/Instagram face filters** are well-known examples. A *heads-up display (HUD)* in a fighter jet or car is also a form of AR.

   **Why the other options are wrong**
   - A) "Artificial Reality" is not the standard expansion of AR.
   - B) and C) "Report" has nothing to do with this technology; the R stands for **Reality**.

   **Remember for the exam**

   | Term | Full form | What the user sees |
   |---|---|---|
   | AR | Augmented Reality | Real world + digital overlay |
   | VR | Virtual Reality | A fully computer-made 3-D world (real world blocked) |
   | MR | Mixed Reality | Real and virtual objects that interact |
   | XR | Extended Reality | Umbrella term for AR, VR and MR |

   - VR needs a headset (HMD, Head-Mounted Display), e.g. Meta Quest.

   </details>

24. **What is pipilika from www.pipilika.com?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) A Bangla Font  
   B) A Bangladeshi graphic Software  
   C) A Bangladeshi Browser  
   D) A Bangladeshi Game App

   answer: C — A Bangladeshi Browser  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) A Bangladeshi Browser (the exam key).** Strictly speaking, Pipilika was a Bangla *search engine*, not a browser. None of the four options says "search engine", so C is the closest option and the one the key marks.

   Pipilika (the word means "ant") was the first Bangla-language web search engine of Bangladesh. It was built as a project by Computer Science and Engineering students of **Shahjalal University of Science and Technology (SUST)**, Sylhet, and was launched on **13 April 2013**. It let people search the web in Bangla and English. Because it was a university project with little money and almost no promotion, it was shut down in **2021**.

   It helps to know the difference the question blurs:

   - A *search engine* (Google, Bing, Pipilika) is a website that finds web pages that match your keywords.
   - A *web browser* (Chrome, Firefox, Edge) is the program you use to open any website, including a search engine.

   The question setter used "browser" loosely to mean "a Bangladeshi web tool for finding things on the internet". Among the given choices, only C points to a web product, so tick C in the exam, but remember the exact term is *search engine*.

   **Why the other options are wrong**
   - A) It is not a font. Bangla fonts are things like SutonnyMJ, Kalpurush and Nikosh.
   - B) It is not graphics software.
   - D) It is not a game app.

   **Remember for the exam**
   - Pipilika: first Bangla search engine, SUST, launched 2013, closed 2021.
   - Bijoy: Bangla keyboard software by Mustafa Jabbar. Avro: free phonetic Bangla keyboard by Mehdi Hasan Khan.
   - Search engine is not the same as a web browser.

   </details>

25. **Which one is government base procurement website in Bangladesh?** *[BREB Assistant General Manager (IT) 2016 compact it 254 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1038]*  
   A) egp.gov.bd  
   B) eprocurement.gov.bd  
   C) procurement.gov.bd  
   D) eprocure.gov.bd

   answer: D — eprocure.gov.bd  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) eprocure.gov.bd.** The Bangladesh government's electronic procurement portal, called **e-GP (electronic Government Procurement)**, is at **www.eprocure.gov.bd**.

   *Procurement* means buying goods, works and services. Government offices use the e-GP portal to publish tenders, receive bids online, evaluate them and award contracts, instead of using paper tenders. This makes the process faster, cheaper and more transparent. The system was built by the **Central Procurement Technical Unit (CPTU)**, which has now become the **Bangladesh Public Procurement Authority (BPPA)**. The portal was inaugurated on **2 June 2011**, piloted in LGED, RHD, BWDB and REB, and then rolled out to all government agencies.

   **Why the other options are wrong**
   - A) egp.gov.bd, B) eprocurement.gov.bd and C) procurement.gov.bd are not the official e-GP address. "e-GP" is the system's name, but the domain is *eprocure*.

   **Remember for the exam**
   - e-GP = electronic Government Procurement; portal: **eprocure.gov.bd**.
   - Run by CPTU → now **BPPA**, under the Ministry of Planning (IMED).
   - Launched **2011**.
   - Related law: Public Procurement Act 2006 and Public Procurement Rules 2008.

   </details>

26. **What kind of image is created in virtual reality?** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   A) Three-Dimensional  
   B) Two-Dimensional  
   C) One Dimensional  
   D) Multi-Dimensional

   answer: A — Three-Dimensional  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Three-Dimensional.** Virtual reality (VR) creates a computer-generated **3-D** world that surrounds the user.

   In VR the user wears a headset (a *Head-Mounted Display*, HMD) that blocks the real world and shows a separate image to each eye. Because each eye sees the scene from a slightly different angle, the brain sees depth, so the world looks three-dimensional. Sensors track head movement, so when you turn your head, the view turns too. This feeling of "being inside" the scene is called *immersion*.

   **Why the other options are wrong**
   - B) Two-dimensional images are flat, like a normal photo or screen; that is not VR.
   - C) One-dimensional is just a line, not an image of a world.
   - D) "Multi-dimensional" is not the standard description; VR is described as 3-D.

   **Remember for the exam**
   - VR = fully simulated 3-D environment (real world hidden).
   - AR = digital objects added on top of the real world.
   - VR devices: Meta Quest (Oculus), HTC Vive, PlayStation VR; data gloves for touch input.
   - Uses: games, flight and medical training, virtual tours, architecture.

   </details>

27. **__________refers to information about data.** *[49th Special BCS (Computer Science) nipu bhai mcq 844]*  
   (a) Hyper data  
   (b) Tera data  
   (c) Meta data  
   (d) Big data

   answer: c — Meta data  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Meta data.** Metadata is "data about data" – information that describes other data.

   For example, a photo's actual data is the picture itself. Its metadata includes the file name, size, format (JPEG), date taken, camera model and GPS location. In a database, the *data dictionary* (also called the *system catalog*) stores metadata such as table names, column names, data types and constraints. Metadata helps people and programs find, organize and manage data.

   **Why the other options are wrong**
   - (a) **Hyper data** – not a standard term.
   - (b) **Tera data** – "tera" means 10¹² (as in terabyte); Teradata is also the name of a data-warehouse company. It does not mean data about data.
   - (d) **Big data** – extremely large and fast-growing data sets that need special tools to analyze.

   **Remember for the exam**
   - Types of metadata: **descriptive** (title, author, keywords), **structural** (how parts are organized), **administrative** (owner, access rights, creation date), **technical** (file type, size, resolution).
   - DBMS stores metadata in the **data dictionary / system catalog**.
   - Big data 3 Vs: **Volume, Velocity, Variety** (often + Veracity, Value).

   </details>

## Acronyms & Abbreviations (20)

1. **What does DPI stand for in scanner or printer resolution?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data Per Inch  
   B) Dots Per Inch  
   C) Digital Pixel Index  
   D) Density Per Image

   answer: B — Dots Per Inch  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Dots Per Inch.** DPI measures how many tiny ink or toner dots a printer can place (or a scanner can read) in one inch.

   A printed picture is made of very small dots. More dots in each inch means the dots are smaller and closer, so the print looks sharper and more detailed. Typical values: dot-matrix printers about 60–90 DPI, inkjet printers about 300–720 DPI, laser printers about 600–2,400 DPI.

   **Why the other options are wrong**
   - A) Data Per Inch, C) Digital Pixel Index and D) Density Per Image are made-up expansions.

   **Remember for the exam**

   | Term | Full form | Used for |
   |---|---|---|
   | DPI | Dots Per Inch | Printers, scanners |
   | PPI | Pixels Per Inch | Screens, digital images |
   | LPI | Lines Per Inch | Halftone printing |
   | CPI | Characters Per Inch | Text density (dot-matrix printers) |
   | PPM | Pages Per Minute | Printer speed |

   </details>

2. **What does API stand for?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 791]*  
   (a) Application Process Interface  
   (b) Application Programming Interface  
   (c) Advanced Programming Integration  
   (d) Automated Program Integration

   answer: b — Application Programming Interface  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Application Programming Interface.** An API is a set of rules that lets one software program talk to another and use its data or features.

   Think of an API as a waiter in a restaurant: you (one program) give your order to the waiter (the API), the waiter takes it to the kitchen (another program or server) and brings back the food (the data). For example, a weather app calls a weather API to get the temperature for your city and then shows it on screen. The app does not need to know how the weather service works inside; it just follows the API's rules.

   **Why the other options are wrong**
   - (a) "Process", (c) "Advanced ... Integration" and (d) "Automated Program Integration" are not the expansion of API.

   **Remember for the exam**
   - API styles: **REST** (resources over HTTP, often JSON), **SOAP** (XML messages, protocol), **GraphQL** (client asks for exactly the fields it needs).
   - By access: **public (open)**, **private (internal)**, **partner** APIs.
   - HTTP methods used in REST: GET (read), POST (create), PUT/PATCH (update), DELETE (remove).
   - Related: SDK = Software Development Kit; IDE = Integrated Development Environment.

   </details>

3. **What is the full form of QR Code?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 797]*  
   (a) Quick Response Code  
   (b) Quick Read Code  
   (c) Quality Response Code  
   (d) Quick Record Code

   answer: a — Quick Response Code  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Quick Response Code.** QR code stands for Quick Response code, a square barcode that a phone camera can read very quickly.

   A normal barcode stores data in one direction only (a row of lines), so it is a *one-dimensional (1D)* barcode. A QR code stores data in a square grid of black and white squares, in both directions, so it is a *two-dimensional (2D) matrix* barcode. This lets it hold much more data, such as a website link, payment details or contact information. It was invented in **1994** by **Masahiro Hara** of the Japanese company **Denso Wave** to track car parts. The name "quick response" comes from how fast it can be decoded.

   **Why the other options are wrong**
   - (b) Quick Read, (c) Quality Response and (d) Quick Record are wrong expansions.

   **Remember for the exam**
   - QR = Quick Response; 2D matrix barcode; Denso Wave, Japan, 1994.
   - Maximum capacity: **7,089 numeric digits** (largest version 40, low error correction).
   - It has built-in error correction, so a partly damaged code can still be read.
   - Common uses: mobile payments (bKash, Bangla QR), website links, tickets.
   - Barcode (UPC/EAN) = 1D; QR code = 2D.

   </details>

4. **UX stands for:** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 807]*  
   (a) User Execution  
   (b) User Experience  
   (c) Universal Extension  
   (d) Unified Exchange

   answer: b — User Experience  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) User Experience.** UX means the whole experience a person has while using a website, app, software or any product.

   Good UX means the product is easy to learn, fast, useful and pleasant. Take a banking app: if logging in is quick, the menus are easy to find, money transfer takes few steps and error messages are clear, the app has good UX. The term was made popular by **Don Norman** at Apple in the mid-1990s.

   UX is often confused with **UI (User Interface)**. UI is what you see and touch – buttons, colors, icons, layout. UX is how the whole journey feels. A good-looking UI can still give a bad UX if the steps are confusing.

   **Why the other options are wrong**
   - (a) User Execution, (c) Universal Extension and (d) Unified Exchange are not real expansions of UX.

   **Remember for the exam**

   | Term | Full form | Focus |
   |---|---|---|
   | UX | User Experience | How using the product feels (ease, speed, satisfaction) |
   | UI | User Interface | What the user sees and interacts with (layout, buttons) |
   | GUI | Graphical User Interface | Windows, icons, menus, pointer |
   | CLI | Command Line Interface | Typed text commands |

   </details>

5. **CBS full form** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Central Banking System  
   (b) Core Banking Solution  
   (c) Computer Banking Service  
   (d) Central Bank Software

   answer: b — Core Banking Solution  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Core Banking Solution.** In banking, CBS stands for Core Banking Solution (also called Core Banking System).

   *Core banking* is the central back-end software that processes a bank's daily transactions – deposits, withdrawals, loans, interest and payments – and keeps all customer accounts in one central database. Because every branch connects to this one system in real time, a customer can deposit or withdraw money at **any** branch, not only at the branch where the account was opened. ATMs, internet banking and mobile banking also run on top of it.

   The word **CORE** is often expanded as **Centralized Online Real-time Exchange** (or Environment), which describes exactly this idea.

   **Why the other options are wrong**
   - (a) Central Banking System – sounds like a central bank, which is a different thing.
   - (c) Computer Banking Service and (d) Central Bank Software are not the standard expansions.

   **Remember for the exam**
   - CBS = Core Banking Solution/System; CORE = Centralized Online Real-time Exchange.
   - Popular CBS software: Temenos T24, Infosys Finacle, Oracle FLEXCUBE.
   - Related banking acronyms: ATM (Automated Teller Machine), POS (Point of Sale), RTGS, BEFTN, NPSB.

   </details>

6. **What does RTGS stand for in banking?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 815]*  
   (a) Real-Time Gross Settlement  
   (b) Ready Transaction Gross System  
   (c) Reserve Transfer Gross System  
   (d) Real-Time General Settlement

   answer: a — Real-Time Gross Settlement  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Real-Time Gross Settlement.** RTGS is a system in which money moves between banks one payment at a time, immediately, with no waiting.

   The name explains how it works:
   - **Real-Time** – the payment is processed as soon as it is sent, not at the end of the day.
   - **Gross** – each payment is settled on its own, in full, not combined (netted) with other payments.
   - **Settlement** – the money is finally transferred between the banks' accounts at the central bank. Once settled, it is final and cannot be reversed.

   RTGS is usually run by the country's central bank. In Bangladesh it is **BD-RTGS**, run by **Bangladesh Bank**, and it is used mostly for large-value and urgent payments.

   **Why the other options are wrong**
   - (b) and (c) use "System" and invented words like "Ready Transaction" and "Reserve Transfer".
   - (d) says "General", but the G stands for **Gross**.

   **Remember for the exam**

   | System | Full form | How it settles |
   |---|---|---|
   | RTGS | Real-Time Gross Settlement | Each payment individually, instantly |
   | BEFTN | Bangladesh Electronic Funds Transfer Network | In batches (net settlement) |
   | NPSB | National Payment Switch Bangladesh | Interbank card/ATM/online switch |
   | BACH | Bangladesh Automated Clearing House | Cheque clearing + BEFTN |

   </details>

7. **What is the full meaning of RTGS?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 817]*  
   (a) Real Time Gross Settlement  
   (b) Real Transfer Global System  
   (c) Rapid Transaction Guarantee Service  
   (d) Real Time Gateway System

   answer: a — Real Time Gross Settlement  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Real Time Gross Settlement.** RTGS settles each interbank payment individually and immediately, through accounts held at the central bank.

   - **Real Time** – no waiting period; the transfer happens at once.
   - **Gross** – each transaction is settled separately, in full. It is *not* netted. (In *net settlement*, all payments of the day are added up and only the difference between two banks is paid at the end of the day.)
   - **Settlement** – the actual, final transfer of funds; it cannot be cancelled afterwards.

   Because every payment is settled instantly and finally, RTGS removes the risk that a bank fails before the end-of-day settlement. The cost is that banks need more cash ready (liquidity) during the day.

   **Why the other options are wrong**
   - (b) Real Transfer Global System, (c) Rapid Transaction Guarantee Service and (d) Real Time Gateway System are made-up expansions.

   **Remember for the exam**
   - RTGS = gross + real time; BEFTN = net + batch.
   - Bangladesh's system: **BD-RTGS**, operated by Bangladesh Bank (Payment Systems Department).
   - Other Bangladeshi payment acronyms: **BEFTN** (Bangladesh Electronic Funds Transfer Network), **NPSB** (National Payment Switch Bangladesh), **BACH** (Bangladesh Automated Clearing House).
   - India's equivalents: RTGS and NEFT (National Electronic Funds Transfer).

   </details>

8. **CMP এর পূর্ণ অভিব্যক্তি হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (ক) Common Project Method  
   (খ) Common Path Method a  
   (গ) Critical Project Method  
   (ঘ) Critical Path Method

   answer: ঘ — Critical Path Method  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Critical Path Method.** The question prints "CMP", but it means **CPM**, the Critical Path Method – a technique for scheduling the activities of a project.

   In CPM you list all activities of a project, how long each takes, and which activity must finish before another can start. These are drawn as a network. The **critical path** is the longest chain of dependent activities from start to finish. Its length is the shortest possible time to complete the whole project. Activities on the critical path have **zero float (slack)**: if any of them is delayed, the whole project is delayed.

   CPM was developed in the late 1950s by **Morgan R. Walker (DuPont)** and **James E. Kelley Jr. (Remington Rand)**.

   **Why the other options are wrong**
   - (ক) Common Project Method, (খ) Common Path Method and (গ) Critical Project Method are not real expansions.

   **Remember for the exam**

   | | CPM | PERT |
   |---|---|---|
   | Full form | Critical Path Method | Program Evaluation and Review Technique |
   | Time estimate | One fixed (deterministic) time | Three times: optimistic, most likely, pessimistic |
   | Best for | Repeated, well-known projects | New, uncertain (research) projects |

   - PERT expected time = $(t_o + 4t_m + t_p)/6$.
   - Critical path = longest path; float = 0 on it.

   </details>

9. **What is the full name of LCD?** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) Light control diode  
   B) Light crystal display  
   C) Liquid crystal diode  
   D) Liquid crystal display

   answer: D — Liquid crystal display  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Liquid crystal display.** LCD stands for Liquid Crystal Display, a flat-panel screen that uses liquid crystals to control light.

   *Liquid crystals* are materials that flow like a liquid but have molecules arranged like a crystal. They do **not** produce light themselves. Instead, a *backlight* (today usually LEDs) shines from behind. Each pixel's liquid crystal twists or untwists when a voltage is applied, and together with polarizing filters it lets more or less light pass. That is how the picture is formed. LCDs replaced bulky CRT monitors because they are thin, light and use less power.

   **Why the other options are wrong**
   - A) Light control diode and C) Liquid crystal diode – the D stands for **Display**, not diode.
   - B) Light crystal display – the L stands for **Liquid**.

   **Remember for the exam**
   - LCD needs a backlight; **OLED** pixels make their own light (true black).
   - "LED TV" is really an LCD with an LED backlight.
   - LCD panel types: **TN** (cheap, fast, narrow angles), **IPS** (best colors and viewing angles), **VA** (high contrast).
   - **TFT** (Thin-Film Transistor) = active-matrix LCD, one transistor per pixel.
   - **CRT** = Cathode Ray Tube (old, bulky monitors).

   </details>

10. **MIRC Means-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Magnetic Ink Character Reader  
   (b) Magnetic Ink Code Reader  
   (c) Magnetic Ink Case Reader  
   (d) None

   answer: a — Magnetic Ink Character Reader  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Magnetic Ink Character Reader.** The question means **MICR** ("MIRC" is a typo). MICR is the technology that reads the special characters printed in magnetic ink along the bottom of a bank cheque.

   The standard name of the technology is **Magnetic Ink Character Recognition**, and the machine that reads it is the MICR reader. The characters are printed with ink containing iron oxide, so they can be magnetized and read by a machine even if someone writes or stamps over them. People can also read these characters, unlike a barcode. The MICR line on a cheque usually holds the cheque number, bank/branch routing code and account number. MICR is mainly used by **banks** to process cheques quickly.

   **Why the other options are wrong**
   - (b) "Code" and (c) "Case" – the C in MICR stands for **Character**.
   - (d) None – wrong, because (a) is the accepted expansion here.

   **Remember for the exam**

   | Device | Full form | Reads |
   |---|---|---|
   | MICR | Magnetic Ink Character Recognition/Reader | Cheque numbers in magnetic ink |
   | OCR | Optical Character Recognition | Printed/handwritten text |
   | OMR | Optical Mark Recognition/Reader | Filled bubbles (exam answer sheets) |
   | BCR | Bar Code Reader | Barcodes |

   - MICR fonts: **E-13B** (14 characters; USA, UK, much of Asia) and **CMC-7** (Europe, South America).

   </details>

11. **An acronym for Conference/Committee on Data Systems Languages is?** *[Combined Bank Maintenance Engineer 2018 compact it 227 (ET: N/A)], [Combined Bank Assistant Maintenance Engineer 2018 nipu bhai mcq 1024]*  
   A) Collute  
   B) CCD  
   C) CODASYL  
   D) DASD

   answer: C — CODASYL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) CODASYL.** CODASYL is the acronym for the **Conference/Committee on Data Systems Languages**.

   CODASYL was a group of computer industry and US government representatives formed in **1959**. Its goal was to create a standard programming language that could run on many different computers. Its most famous result is **COBOL** (Common Business-Oriented Language), the language used for business and banking programs. Later, its **Data Base Task Group (DBTG)** published, in **1969**, the **CODASYL data model** – the standard form of the *network database model*, in which records are linked by owner–member *sets*.

   **Why the other options are wrong**
   - A) Collute – not a computing acronym.
   - B) CCD – Charge-Coupled Device, an image sensor in cameras and scanners.
   - D) DASD – Direct Access Storage Device, an IBM term for disks.

   **Remember for the exam**
   - CODASYL (1959) → **COBOL** and the **network data model** (DBTG, 1969).
   - Database models: hierarchical (IBM IMS), **network (CODASYL)**, relational (E. F. Codd, 1970), object-oriented.
   - COBOL = Common Business-Oriented Language; Grace Hopper's work strongly influenced it.

   </details>

12. **An acronym for Conference/Committee on Data Systems Languages is?** *[Sonali Bank Limited Assistant Programmer 2016 compact it 252 (ET: N/A)]*  
   A) DASD  
   B) CCD  
   C) CODASYL  
   D) None of them

   answer: C — CODASYL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) CODASYL.** CODASYL stands for **Conference/Committee on Data Systems Languages**.

   CODASYL was formed in **1959** to design a common programming language for business data processing that would work on many types of computers. This led to **COBOL**. In **1969** its Data Base Task Group (DBTG) also defined the **network database model**, often just called the *CODASYL model*. In that model, data is stored as records, and records are linked by *sets* (an owner record linked to many member records), so one record can have more than one parent – unlike the tree-shaped hierarchical model.

   **Why the other options are wrong**
   - A) DASD – Direct Access Storage Device (an IBM name for disk storage).
   - B) CCD – Charge-Coupled Device (an image sensor).
   - D) None of them – wrong, because C is correct.

   **Remember for the exam**

   | Acronym | Full form |
   |---|---|
   | CODASYL | Conference on Data Systems Languages |
   | DBTG | Data Base Task Group (of CODASYL) |
   | COBOL | Common Business-Oriented Language |
   | DASD | Direct Access Storage Device |
   | CCD | Charge-Coupled Device |

   </details>

13. **An acronym for conference of Data systems languages is –** *[Sonali Bank Limited Assistant Engineer (IT) 2016 compact it 249 (ET: N/A)]*  
   A) Collate  
   B) CODASYL  
   C) CCD  
   D) DASD

   answer: B — CODASYL  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) CODASYL.** CODASYL is the short name of the **Co**nference **o**n **Da**ta **Sy**stems **L**anguages.

   CODASYL was a group (a consortium) of computer makers, users and the US government, formed in 1959. Its first job was to design a common programming language for business data processing. That work produced **COBOL** (COmmon Business-Oriented Language). Later, its **Data Base Task Group (DBTG)** wrote the rules for the **network data model**, where records are linked to each other like a graph. Ideas such as *schema* (the full logical design of a database) and *subschema* (the part one program sees) came from this work. CODASYL faded in the 1980s when relational databases became popular.

   Why the other options are wrong:

   - **Collate** is an ordinary word meaning to gather and arrange pages or records in order. It is not an acronym.
   - **CCD** means *Charge-Coupled Device*, the light sensor used in cameras and scanners.
   - **DASD** means *Direct Access Storage Device*, an IBM term for disks that can reach any record directly.

   **Remember for the exam**

   | Term | Full form / fact |
   |---|---|
   | CODASYL | Conference on Data Systems Languages (1959) |
   | COBOL | Common Business-Oriented Language, made by CODASYL |
   | DBTG | Data Base Task Group, part of CODASYL |
   | CODASYL model | the network data model |
   | DASD | Direct Access Storage Device |
   | CCD | Charge-Coupled Device |

   </details>

14. **What is the full meaning of SQL?** *[BREB Assistant General Manager (IT) 2016 compact it 253 (ET: N/A)]*  
   A) Search and Query Language  
   B) Simulation of Query Language  
   C) Standard Query Language  
   D) Structured Query Language

   answer: D — Structured Query Language  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D) Structured Query Language.** SQL is the standard language used to store, read and change data in a *relational database* (a database that keeps data in tables of rows and columns).

   SQL was first built at IBM in the 1970s under the name **SEQUEL** (Structured English Query Language). The name was later shortened to SQL. Today it is an ANSI and ISO standard, so the same basic commands work in MySQL, Oracle, PostgreSQL, SQL Server and others.

   Why the other options are wrong:

   - **Search and Query Language** is not a real expansion; SQL does much more than search.
   - **Simulation of Query Language** is a made-up phrase.
   - **Standard Query Language** is a common mistake. SQL *is* a standard, but the letter "S" stands for *Structured*.

   **Remember for the exam**

   | Part of SQL | Meaning | Main commands |
   |---|---|---|
   | DDL | Data Definition Language | CREATE, ALTER, DROP, TRUNCATE |
   | DML | Data Manipulation Language | INSERT, UPDATE, DELETE |
   | DQL | Data Query Language | SELECT |
   | DCL | Data Control Language | GRANT, REVOKE |
   | TCL | Transaction Control Language | COMMIT, ROLLBACK, SAVEPOINT |

   - SQL is a *declarative* language: you say **what** data you want, not **how** to find it.
   - Original name: SEQUEL, made at IBM (by Chamberlin and Boyce).

   </details>

15. **OCR Stands for ________** *[BREB Assistant General Manager (IT) 2016 compact it 255 (ET: N/A)], [BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1039]*  
   A) Optical CPU recognition  
   B) Optical character recognition  
   C) Optical character reading  
   D) other character reading

   answer: B — Optical character recognition  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B) Optical character recognition.** OCR is the technology that reads letters and numbers from an image (a scanned page or a photo) and turns them into editable, machine-readable text.

   Here *optical* means "using light", because a scanner or camera captures the page as a picture. *Character recognition* means the software looks at the shapes in that picture and decides which letter or digit each shape is. After OCR, you can search, copy and edit the text instead of only viewing it as an image.

   Why the other options are wrong:

   - **Optical CPU recognition** has nothing to do with reading text; the CPU is the processor.
   - **Optical character reading** sounds close, but the correct word is *recognition*, because the software must recognise each shape.
   - **Other character reading** is a made-up phrase.

   **Remember for the exam**

   | Term | Full form | What it reads |
   |---|---|---|
   | OCR | Optical Character Recognition | printed or typed text |
   | OMR | Optical Mark Recognition (Reader) | filled bubbles on answer sheets |
   | MICR | Magnetic Ink Character Recognition | cheque numbers printed in magnetic ink (used by banks) |
   | BCR | Bar Code Reader | barcodes |
   | ICR | Intelligent Character Recognition | handwriting |

   - OCR, OMR, MICR and barcode readers are all **input devices / input technologies**.

   </details>

16. **The computer code of the interchange of information between terminals is—** *[Bangladesh Bank Assistant Director (IT) 2016 compact it 243 (ET: N/A)], [Bangladesh Bank Assistant Director (IT) 2016 nipu bhai mcq 1048]*  
   A) ASCII  
   B) BCD  
   C) EBCDIC  
   D) All of them

   answer: A — ASCII  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) ASCII.** ASCII stands for **American Standard Code for Information Interchange**. "Information interchange" means exchanging text between machines such as terminals, computers and printers, which is exactly what the question describes.

   ASCII gives every letter, digit, symbol and control signal a fixed number. For example, `A` = 65 and `a` = 97. Because every device agrees on these numbers, text typed on one terminal shows up the same on another. Standard ASCII uses **7 bits**, so it has $2^7 = 128$ codes (0 to 127).

   Why the other options are wrong:

   - **BCD** (Binary Coded Decimal) writes each decimal digit 0 to 9 as a 4-bit group. It only stores digits, not full text, so it is not an interchange code for terminals.
   - **EBCDIC** (Extended Binary Coded Decimal Interchange Code) is an 8-bit code, but it was IBM's own code for its mainframes. The standard code for exchanging data between terminals is ASCII.
   - **All of them** is wrong because BCD and EBCDIC are not the standard terminal interchange code.

   **Remember for the exam**

   | Code | Full form | Bits | Characters |
   |---|---|---|---|
   | BCD | Binary Coded Decimal | 4 (per digit) | digits 0 to 9 |
   | ASCII | American Standard Code for Information Interchange | 7 | 128 |
   | Extended ASCII (ASCII-8) | - | 8 | 256 |
   | EBCDIC | Extended Binary Coded Decimal Interchange Code | 8 | 256, used by IBM mainframes |
   | Unicode | universal code for all scripts | 8/16/32 (UTF-8/16/32) | over 1 lakh |

   </details>

17. **What is TEST SYNC?** *[Pubali Bank Limited Officer (IT) 2012 compact it 269 (ET: N/A)]*  
   a. A testing tool  
   b. A diagnostic tool  
   c. A tracking tool  
   d. A recovery tool

   answer: b — A diagnostic tool  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. A diagnostic tool.** TEST SYNC is treated as a diagnostic tool: a utility used to check whether two systems are properly **synchronised** (kept in step with each other) and to find faults when they are not.

   To *diagnose* means to find the cause of a problem. A *diagnostic tool* does not fix data or follow anything; it tests a system and reports what is wrong. In fault-tolerant systems, two copies of a server (for example, side A and side B of a Cisco ICM Central Controller) must stay in sync. A sync-testing utility checks that link and shows where the two sides disagree, which helps the engineer locate the fault.

   Why the other options are wrong:

   - **A testing tool** is too general. Every diagnostic tool tests something, but the key point is that it *finds the cause* of a sync problem.
   - **A tracking tool** follows items over time (like a bug tracker or a parcel tracker). TEST SYNC does not track anything.
   - **A recovery tool** restores lost or damaged data. TEST SYNC only checks; it does not recover.

   **Remember for the exam**

   - **Diagnostic tool**: finds the cause of a fault (e.g. `ping`, `traceroute`, hardware self-tests like POST).
   - **Recovery tool**: brings back lost data or a crashed system (e.g. backup restore, System Restore).
   - **Synchronisation**: keeping two clocks, copies of data or devices in step.
   - Cisco ICM test utilities named in its documentation include `rttest` (router), `opctest` (peripheral gateway) and `ctitest` (CTI server).

   </details>

18. **What is the full form ICM?** *[Pubali Bank Limited Officer (IT) 2012 compact it 269 (ET: N/A)]*  
   a. Cisco Intelligent Contact Management  
   b. Cisco intellectual connection management  
   c. Cisco isolated contact management  
   d. Cisco recovery management

   answer: a — Cisco Intelligent Contact Management  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Cisco Intelligent Contact Management.** ICM is Cisco's contact-centre software that decides where each customer call or contact should go.

   A *contact centre* (call centre) is a place where many agents answer customer calls, chats and emails. Cisco ICM watches all agents across one or many sites. When a customer calls, ICM runs a *routing script* (a set of business rules made by the company) and sends the call to the best available agent, for example the one with the right skill or the shortest queue. It can even route a call inside the phone carrier's network before the call reaches the company. ICM also gives real-time and historical reports. Its newer form is called **Cisco Unified ICM Enterprise**, and it is the core of **Unified Contact Center Enterprise (UCCE)**.

   Why the other options are wrong:

   - **Cisco intellectual connection management** is not a real product name.
   - **Cisco isolated contact management** is wrong; ICM connects sites together, it does not isolate them.
   - **Cisco recovery management** does not even match the letters I-C-M.

   **Remember for the exam**

   | Term | Full form |
   |---|---|
   | ICM | Intelligent Contact Management |
   | UCCE | Unified Contact Center Enterprise |
   | IPCC | IP Contact Center (older Cisco name) |
   | ACD | Automatic Call Distributor: sends calls to agents |
   | IVR | Interactive Voice Response: "press 1 for..." menus |
   | CTI | Computer Telephony Integration: links phones with computers |

   </details>

19. **Cisco IOS firewall is aware of VRF. What is the full from of VRF?** *[Pubali Bank Limited Officer (IT) 2012 compact it 269 (ET: N/A)]*  
   a. Virtual routing and forwarding  
   b. Visual route and forward  
   c. Virtual route and field  
   d. Visual field

   answer: a — Virtual routing and forwarding  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Virtual routing and forwarding.** VRF is a technology that lets one physical router keep **several separate routing tables** at the same time, as if it were many small virtual routers.

   A *routing table* is the list a router uses to decide where to send each packet. With VRF, each customer or department gets its own table. Traffic in one VRF is never forwarded into another VRF, so the groups stay isolated. Because of this, two customers can even use the **same IP addresses** (overlapping address spaces) on one router without any clash. Internet service providers use VRF to build separate VPNs for many customers, so it is also called **VPN Routing and Forwarding**. A "VRF-aware" firewall, like Cisco IOS Firewall, can apply different security rules to each VRF.

   Why the other options are wrong:

   - **Visual route and forward** is wrong; routers have nothing "visual" about them. The V means *virtual*.
   - **Virtual route and field** is wrong; "field" is not part of the term. The F means *forwarding*.
   - **Visual field** does not match the three letters V-R-F.

   **Remember for the exam**

   - VRF works at **Layer 3** (Network layer) of the OSI model.
   - **VRF-Lite**: the simple form of VRF, used without MPLS.
   - VRF is the Layer 3 version of separation; **VLAN** does a similar job at Layer 2.
   - **MPLS** (Multiprotocol Label Switching) VPNs use VRFs on the provider-edge routers.

   </details>

20. **DIP stands for ________** *[Bangladesh Bank Assistant Maintenance Engineer 2011 compact it 270 (ET: N/A)]*  
   a. Developer Induction Printer  
   b. Dual Inline Package  
   c. Durable Iclonic Plastic  
   d. Dual Independent

   answer: b — Dual Inline Package  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. Dual Inline Package.** DIP (also written *dual in-line package*) is a common chip package: a rectangular plastic or ceramic body with **two parallel rows of pins**, one row on each long side.

   A *package* is the outer case that holds and protects a tiny silicon chip (an integrated circuit, IC) and gives it pins to connect to the circuit board. In a DIP, the pins go **through holes** in the board and are soldered underneath, or they plug into a socket. This makes DIP chips easy to handle and replace by hand. The DIP was developed at Fairchild in 1964. Older RAM chips, BIOS chips and simple logic ICs (like the 7400 series) used DIP. Today most chips use smaller *surface-mount* packages instead.

   ![Several black DIP integrated circuit chips, each with two parallel rows of metal pins along its long sides](images/computer-fundamental-integrated-circuit.webp)
   *Figure: Integrated circuits in dual inline packages. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - **Developer Induction Printer** is a made-up phrase.
   - **Durable Iclonic Plastic** is not a real term.
   - **Dual Independent** is incomplete; the "P" (package) is missing.

   **Remember for the exam**

   | Term | Full form | Note |
   |---|---|---|
   | DIP | Dual Inline Package | two rows of through-hole pins |
   | SIP | Single Inline Package | one row of pins |
   | DIMM | Dual Inline Memory Module | RAM stick with separate contacts on both sides |
   | SIMM | Single Inline Memory Module | older RAM stick |
   | SMD | Surface-Mount Device | soldered on top of the board, no holes |
   | DIP switch | - | small switches in a DIP-shaped body, used for settings |

   </details>

## Keyboard Shortcuts (7)

1. **Which shortcut key is used for creating a new folder in Windows OS?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Ctrl+N  
    খ) Ctrl+Shift+N  
    গ) Alt+N  
    ঘ) Ctrl+Alt+N

   answer: খ — Ctrl+Shift+N  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: খ) Ctrl+Shift+N.** In Windows, pressing `Ctrl+Shift+N` on the desktop or inside File Explorer creates a new folder at once, ready for you to type its name.

   Microsoft's own keyboard-shortcut list gives this shortcut for "create a new folder". It saves you from right-clicking and choosing *New > Folder*. Note that the same keys do a different job inside a web browser: in Chrome and Edge, `Ctrl+Shift+N` opens a new *incognito/InPrivate* window.

   Why the other options are wrong:

   - **Ctrl+N** opens a *new window* in File Explorer, or a new document in programs such as Word.
   - **Alt+N** has no standard folder action in Windows; in Office programs it only opens a ribbon menu.
   - **Ctrl+Alt+N** is not a Windows shortcut for a new folder.

   **Remember for the exam**

   | Shortcut | Action in Windows |
   |---|---|
   | Ctrl+Shift+N | New folder |
   | F2 | Rename the selected file/folder |
   | Ctrl+N | New window (File Explorer) |
   | Win+E | Open File Explorer |
   | Win+D | Show/hide desktop |
   | Win+L | Lock the PC |
   | Shift+Delete | Delete permanently (skip Recycle Bin) |
   | Alt+F4 | Close the active window/app |
   | Ctrl+Shift+Esc | Open Task Manager |

   </details>

2. **Which Windows keyboard shortcut is used to switch between display modes (Duplicate, Extend, or Second screen only) when connecting a laptop to a projector?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) Windows + P  
   (b) Windows + D  
   (c) Windows + L  
   (d) Windows + R

   answer: a — Windows + P  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Windows + P.** `Win+P` opens the *Project* panel, where you choose how Windows uses a second screen such as a projector: **PC screen only, Duplicate, Extend** or **Second screen only**.

   Here *P* stands for "project". Microsoft lists `Win+P` as the shortcut to choose a presentation display mode. *Duplicate* shows the same picture on both screens, *Extend* makes the two screens one wide desktop, and *Second screen only* turns off the laptop screen and uses only the projector.

   Why the other options are wrong:

   - **Windows + D** shows the desktop by hiding all windows; press it again to bring them back.
   - **Windows + L** locks the computer.
   - **Windows + R** opens the *Run* dialog box, where you can type a command such as `cmd` or `notepad`.

   **Remember for the exam**

   | Shortcut | Action |
   |---|---|
   | Win+P | Project / display mode |
   | Win+D | Show/hide desktop |
   | Win+L | Lock PC |
   | Win+R | Run dialog |
   | Win+E | File Explorer |
   | Win+I | Settings |
   | Win+Tab | Task View |
   | Win+M | Minimise all windows |
   | Win+Shift+S | Screenshot of a part of the screen |

   </details>

3. **Which of the following keyboard shortcuts is commonly used to close a tab in most web browsers?** *[Combined Bank Senior Officer (IT) 17.05.2024 compact it 8 (ET: BIBM)]*  
   a) Ctrl + T  
   b) Ctrl + W  
   c) Ctrl + N  
   d) Ctrl + Q

   answer: b — Ctrl + W  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b) Ctrl + W.** In Chrome, Edge and Firefox, `Ctrl+W` closes the tab you are looking at. (On a Mac it is `Cmd+W`.)

   A *tab* is one page inside a browser window. Google's official Chrome shortcut list gives `Ctrl+W` (or `Ctrl+F4`) for "close the current tab". If you close a tab by mistake, `Ctrl+Shift+T` brings it back.

   Why the other options are wrong:

   - **Ctrl + T** opens a *new* tab, the opposite action.
   - **Ctrl + N** opens a *new window*.
   - **Ctrl + Q** does not close a tab. In some programs it quits the whole application, which closes every tab at once; in Chrome on Windows it is not used for this.

   **Remember for the exam**

   | Shortcut | Browser action |
   |---|---|
   | Ctrl+T | New tab |
   | Ctrl+W / Ctrl+F4 | Close current tab |
   | Ctrl+Shift+T | Reopen last closed tab |
   | Ctrl+N | New window |
   | Ctrl+Shift+N | New incognito window (Chrome) |
   | Ctrl+Shift+W | Close the whole window |
   | Ctrl+Tab | Go to next tab |
   | Ctrl+D | Bookmark the page |
   | Ctrl+H | History |
   | Ctrl+J | Downloads |
   | F5 / Ctrl+R | Reload page |

   </details>

4. **Which operation does F1 key perform for all types of application?** *[Combined Bank Assistant Programmer 09.02.2024 compact it 20 (ET: BIBM)], [Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 999]*  
   A) Windows shut down  
   B) File open  
   C) Help  
   D) Save

   answer: C — Help  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Help.** Pressing **F1** opens the Help screen or help pane in almost every Windows program.

   The keys F1 to F12 on top of the keyboard are called *function keys*. Their jobs change from program to program, but F1 is the one that almost all software agrees on: it shows help for the program or for the feature you are using. `Win+F1` opens Windows' own help.

   Why the other options are wrong:

   - **Windows shut down** is done from the Start menu or with `Alt+F4` on the desktop, not with F1.
   - **File open** is `Ctrl+O`.
   - **Save** is `Ctrl+S` (and F12 opens *Save As* in MS Word).

   **Remember for the exam**

   | Key | Common use |
   |---|---|
   | F1 | Help |
   | F2 | Rename selected file/folder |
   | F3 | Search / Find next |
   | F4 | Alt+F4 closes the window; address bar in File Explorer |
   | F5 | Refresh / reload; start slide show in PowerPoint |
   | F7 | Spelling & grammar check in Word |
   | F8 | Safe-mode menu at boot (older Windows); extend selection in Word |
   | F10 | Activates the menu bar |
   | F11 | Full-screen mode in browsers |
   | F12 | Save As in Word; developer tools in browsers |

   </details>

5. **কি-বোর্ডের Del বাটন চাপলে কি হয়?** *[BREB Assistant Programmer 2023 compact it 33 (ET: N/A)]*  
   **Ans:** কার্সরের পরের শব্দ মুছে যায়।

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: The Del (Delete) key removes the one character just to the right of the cursor.** If some text or a file is selected, Del removes the whole selection instead.

   The *cursor* (insertion point) is the blinking line that shows where typing will go. Del is often called **forward delete**, because it deletes *forward*, toward the right, while the cursor stays in the same place. The Backspace key does the opposite: it deletes the character on the **left** of the cursor and moves the cursor back by one place.

   Note: the printed answer in this entry says "the next word" (কার্সরের পরের শব্দ) is deleted. That is not right. One press of Del removes only **one character**. To delete a whole word to the right, use `Ctrl+Delete`.

   **Remember for the exam**

   | Key / shortcut | What it deletes |
   |---|---|
   | Delete (Del) | one character to the right of the cursor |
   | Backspace | one character to the left of the cursor |
   | Ctrl+Delete | the whole word to the right |
   | Ctrl+Backspace | the whole word to the left |
   | Del on a selected file | sends it to the Recycle Bin |
   | Shift+Del on a selected file | deletes it permanently |
   | Insert | switches between insert mode and overtype mode |

   </details>

6. **In the keyboard of a computer pressing F8 Key for three times selects?** *[National Security Intelligence (NSI) Assistant Programmer 08.10.2021 compact it 125 (ET: N/A)]*  
   a. A paragraph  
   b. A sentence  
   c. Entire document  
   d. A word

   answer: b — A sentence  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: b. A sentence.** In MS Word, pressing **F8** three times selects the sentence the cursor is in.

   F8 turns on **Extend mode** (extend selection mode). Each extra press makes the selection bigger by one step:

   | F8 presses | What gets selected |
   |---|---|
   | 1 time | Extend mode turns on (nothing selected yet) |
   | 2 times | the current word |
   | 3 times | the current sentence |
   | 4 times | the current paragraph |
   | 5 times | the whole document |

   So the third press gives a sentence. Microsoft describes F8 as expanding the selection step by step to the word, sentence, paragraph, section and document.

   Why the other options are wrong:

   - **A paragraph** needs four presses.
   - **Entire document** needs five presses (or simply `Ctrl+A`).
   - **A word** needs two presses, because the first press only turns Extend mode on.

   **Remember for the exam**

   - `Shift+F8` shrinks the selection one step at a time.
   - `Esc` turns Extend mode off (the selection stays).
   - In Extend mode, arrow keys extend the selection without holding Shift.
   - Mouse shortcuts: double-click = word, triple-click = paragraph, `Ctrl`+click = sentence.
   - `Ctrl+A` selects the whole document.

   </details>

7. **In most applications F1 stands for?** *[Sonali Bank Ltd. Senior Officer (IT) 2013 nipu bhai mcq 1055]*  
   (a) Save  
   (b) Saves  
   (c) Help  
   (d) Cut-Paste

   answer: c — Help  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Help.** In most programs, such as Windows tools, MS Office and web browsers, pressing **F1** opens the Help screen.

   F1 is the first of the *function keys* (F1 to F12). Each program can give these keys its own meaning, but F1 for **Help** is the one rule almost every program follows. In MS Excel, for example, F1 opens the help pane, and `Win+F1` opens Windows' own help.

   Why the other options are wrong:

   - **Save** and **Saves** are done with `Ctrl+S`; in Word, F12 opens *Save As*.
   - **Cut-Paste** uses `Ctrl+X` (cut) and `Ctrl+V` (paste); `Ctrl+C` copies.

   **Remember for the exam**

   | Key | Common use |
   |---|---|
   | F1 | Help |
   | F2 | Rename |
   | F5 | Refresh |
   | F7 | Spell check (Word) |
   | F11 | Full screen (browser) |
   | F12 | Save As (Word) |
   | Ctrl+S | Save |
   | Ctrl+X / Ctrl+C / Ctrl+V | Cut / Copy / Paste |
   | Ctrl+Z / Ctrl+Y | Undo / Redo |

   </details>

## Number Systems & Data Representation (2)

1. **How many bits are used in the ASCII-8 code?** *[BREB Assistant General Manager (IT) 2016 nipu bhai mcq 1040]*  
   (a) 2  
   (b) 4  
   (c) 8  
   (d) 16

   answer: c — 8  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 8.** ASCII-8 uses **8 bits** for each character, so it can represent $2^8 = 256$ different characters.

   *ASCII* (American Standard Code for Information Interchange) was first standardised in the 1960s as a **7-bit** code. With 7 bits you get $2^7 = 128$ codes (0 to 127), enough for English letters, digits, punctuation and control characters. Computers store data in 8-bit *bytes*, so an 8-bit version was made, called **ASCII-8** or **extended ASCII**. The extra bit doubles the codes to 256; codes 128 to 255 hold extra symbols, accented letters and box-drawing characters.

   Why the other options are wrong:

   - **2 bits** give only $2^2 = 4$ codes, far too few for text.
   - **4 bits** give only 16 codes; this size is used by BCD for a single decimal digit.
   - **16 bits** give 65,536 codes; that is the size of a UTF-16 unit in Unicode, not ASCII.

   **Remember for the exam**

   | Code | Bits | Total characters |
   |---|---|---|
   | BCD | 4 | 10 digits used (16 possible) |
   | ASCII (ASCII-7) | 7 | 128 |
   | ASCII-8 / Extended ASCII | 8 | 256 |
   | EBCDIC | 8 | 256 |
   | Unicode (UTF-16 unit) | 16 | 65,536 per unit |

   - Useful ASCII values: `A` = 65, `a` = 97, `0` = 48, space = 32.
   - Formula: $n$ bits give $2^n$ codes.

   </details>

2. **Which is equivalent to 1GB?** *[Janata Bank Ltd. AEO (IT) 2015 nipu bhai mcq 1052]*  
   (a) $10^4$ B  
   (b) $10^6$ B  
   (c) $10^8$ B  
   (d) $10^9$ B

   answer: d — $10^9$ B  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $10^9$ B.** In the standard decimal (SI) system, the prefix *giga* means one billion, so 1 GB = $10^9$ bytes = 1,000,000,000 bytes.

   There are two ways to count memory units:

   - **Decimal (SI) units**: each step is 1000. 1 KB = $10^3$ B, 1 MB = $10^6$ B, 1 GB = $10^9$ B. Hard-disk and pen-drive makers use these.
   - **Binary units**: each step is 1024 ($2^{10}$). 1 GB is then $2^{30}$ = 1,073,741,824 bytes. To avoid confusion, the IEC named this unit the **gibibyte (GiB)**. Windows shows sizes in this binary way, which is why a "500 GB" disk looks smaller in Windows.

   Among the options, only $10^9$ B matches a gigabyte.

   Why the other options are wrong:

   - **$10^4$ B** is 10,000 bytes, only about 10 KB.
   - **$10^6$ B** is 1 MB (megabyte).
   - **$10^8$ B** is 100 MB, one tenth of a GB.

   **Remember for the exam**

   | Unit | Decimal (SI) | Binary (IEC name) |
   |---|---|---|
   | Kilobyte | $10^3$ B | $2^{10}$ = 1024 B (KiB) |
   | Megabyte | $10^6$ B | $2^{20}$ B (MiB) |
   | Gigabyte | $10^9$ B | $2^{30}$ B (GiB) |
   | Terabyte | $10^{12}$ B | $2^{40}$ B (TiB) |
   | Petabyte | $10^{15}$ B | $2^{50}$ B (PiB) |

   - 1 byte = 8 bits; 1 nibble = 4 bits.
   - Order: bit < byte < KB < MB < GB < TB < PB < EB < ZB < YB.

   </details>
