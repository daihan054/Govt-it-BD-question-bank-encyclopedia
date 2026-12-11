<!-- TOC START -->
**Table of Contents** — 4 subtopics · 143 questions

- [Circuits & Components (104)](#circuits--components-104)
  - [Power Systems, Transformers, Machines & Protection (26)](#power-systems-transformers-machines--protection-26)
  - [Circuit Analysis & Network Theorems (25)](#circuit-analysis--network-theorems-25)
  - [Transistors, Op-Amps & Amplifier Circuits (23)](#transistors-op-amps--amplifier-circuits-23)
  - [Passive Components & Materials (13)](#passive-components--materials-13)
  - [Semiconductor Devices & Diodes (13)](#semiconductor-devices--diodes-13)
  - [Signals & Waveforms (Misplaced) (3)](#signals--waveforms-misplaced-3)
  - [Off-topic / Misplaced (1)](#off-topic--misplaced-1)
- [Power Systems & Generation (19)](#power-systems--generation-19)
  - [Power Systems & Generation (16)](#power-systems--generation-16)
  - [Off-topic / Misplaced (Mechanical Engineering) (3)](#off-topic--misplaced-mechanical-engineering-3)
- [Signals & Systems (15)](#signals--systems-15)
- [Diodes & Rectifiers (5)](#diodes--rectifiers-5)

<!-- TOC END -->

---

## Circuits & Components (104)

### Power Systems, Transformers, Machines & Protection (26)

1. **In 3-phase system, phase difference between two consecutive phases is:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 60^{\circ}  
    খ) 90^{\circ}  
    গ) 120^{\circ}  
    ঘ) 180^{\circ}

   answer: গ — 120^{\circ}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 120°.** A balanced 3-phase system has three equal voltages, and each one is shifted from the next by $360^\circ / 3 = 120^\circ$.

   A *3-phase system* is an AC supply that uses three separate alternating voltages instead of one. The generator has three coils placed $120^\circ$ apart around the machine. As the rotor turns, each coil reaches its peak one third of a cycle after the coil before it. So phase R peaks first, phase Y peaks $120^\circ$ later and phase B peaks another $120^\circ$ later. Because the shifts are equal, the three voltages add up to zero at every instant when the load is balanced.

   ![Three sine waves of a 3-phase supply, each peak shifted 120 degrees from the next](images/electrical-and-electronics-three-phase-waveform-120-degree.png)
   *Figure: The three phase voltages are 120° apart. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - (ক) 60° – this would need six phases ($360/6$), not three.
   - (খ) 90° – this is the shift in a 2-phase system, or between voltage and current in a pure L or C.
   - (ঘ) 180° – this is two waves exactly opposite each other, as in a centre-tapped single-phase supply.

   **Remember for the exam**
   - Phase shift $= 360^\circ / n$ for $n$ phases.
   - Star (Y): $V_L = \sqrt{3}\,V_{ph}$, $I_L = I_{ph}$.
   - Delta (Δ): $V_L = V_{ph}$, $I_L = \sqrt{3}\,I_{ph}$.
   - 3-phase power: $P = \sqrt{3}\,V_L I_L \cos\phi$.
   - Standard phase sequence: R-Y-B (or A-B-C).

   </details>

2. **Which device is used to protect an electrical circuit from excessive current?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Circuit Breaker  
   (b) Fuse  
   (c) Transformer  
   (d) Resistor

   answer: a — Circuit Breaker  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Circuit Breaker.** A circuit breaker is an automatic switch that opens the circuit when the current goes above a safe limit, so it protects the circuit from excessive current.

   *Overcurrent* means a current larger than the circuit is designed to carry. It heats the wires and can start a fire or damage equipment. A circuit breaker senses this extra current. In a common breaker such as an MCB (miniature circuit breaker), a heated bimetal strip handles slow overloads and an electromagnet handles sudden short circuits. Either one trips a spring-loaded switch, which opens the contacts and stops the current. Once the fault is fixed, you reset the breaker by pushing its lever back, so it can be used again and again.

   A fuse does the same job, and some books give "fuse" as the answer to this question. The bank's key is (a).

   **Why the other options are wrong or weaker**
   - (b) Fuse – also protects against overcurrent, but its wire melts and the fuse must be replaced after every fault.
   - (c) Transformer – steps AC voltage up or down; it gives no protection.
   - (d) Resistor – limits current in a circuit by design, but it does not cut off a fault.

   **Remember for the exam**

   | Device | Protects against | Reusable? |
   |---|---|---|
   | Fuse | Overcurrent / short circuit | No, replace it |
   | MCB (miniature circuit breaker) | Overcurrent / short circuit | Yes, reset |
   | ELCB / RCCB | Earth leakage (shock) | Yes |
   | Surge protector | Voltage spikes | Yes |
   | Lightning arrester | Lightning surges on lines | Yes |

   - Fuses and breakers are both connected in **series** with the load, on the live (phase) wire.
   - MCB: thermal trip for overload, magnetic trip for short circuit.

   </details>

3. **Which instrument is used to measure the insulation resistance of an electrical circuit?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Fault Tester  
   (b) Megger  
   (c) Digital Multimeter  
   (d) Wattmeter

   answer: b — Megger  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Megger.** A megger is an insulation resistance tester. It applies a high DC voltage (for example 500 V or 1000 V) and reads the resistance in megaohms (MΩ).

   *Insulation resistance* is the resistance of the insulating material between a conductor and earth, or between two conductors. Good insulation has a very high resistance, usually many megaohms. If the insulation is damp or damaged, this value drops and current can leak, which is unsafe. An ordinary meter uses a small battery voltage, which is too low to show such weak points. The megger uses a high test voltage, so it shows how the insulation behaves under real working stress. The name comes from "meg-ohm meter".

   **Why the other options are wrong**
   - (a) Fault tester – a general term for tools that find faults; it is not the standard insulation-resistance instrument.
   - (c) Digital multimeter – measures voltage, current and ordinary resistance at low test voltage; it cannot test insulation properly.
   - (d) Wattmeter – measures electric power in watts.

   **Remember for the exam**

   | Instrument | Measures |
   |---|---|
   | Megger | Insulation resistance (MΩ) |
   | Ammeter | Current (connected in series) |
   | Voltmeter | Voltage (connected in parallel) |
   | Wattmeter | Power |
   | Energy meter | Energy (kWh) |
   | Ohmmeter | Ordinary resistance |
   | Galvanometer | Very small currents |

   </details>

4. **DC current invented by ______.** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*  
   (a) Edison  
   (b) William Stanley Jr  
   (c) Michael Faraday  
   (d) Westinghouse

   answer: a — Edison  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Edison.** Thomas Edison built and promoted the first direct-current (DC) power system for lighting cities, so exams credit him with DC.

   *Direct current (DC)* flows in one direction only, like the current from a battery. In 1882 Edison opened the Pearl Street Station in New York, which supplied DC power to nearby customers. DC had one big problem: its voltage could not be raised or lowered easily, so it could not travel far without heavy losses. This led to the "War of the Currents" between Edison's DC and the AC (alternating current) system backed by Nikola Tesla and George Westinghouse. AC won for long-distance transmission because transformers can change its voltage.

   **Why the other options are wrong**
   - (b) William Stanley Jr. – built a practical AC transformer for Westinghouse in 1886.
   - (c) Michael Faraday – discovered electromagnetic induction (1831), the basis of generators and transformers.
   - (d) Westinghouse – George Westinghouse promoted AC, Edison's rival.

   **Remember for the exam**
   - AC system: Nikola Tesla (induction motor, polyphase AC) and Westinghouse.
   - Electromagnetic induction: Faraday.
   - Battery (voltaic pile): Alessandro Volta.
   - Unit of current, ampere, is named after André-Marie Ampère.
   - Bangladesh supply: AC, 50 Hz, 230 V single phase / 400 V three phase.

   </details>

5. **The rating of fuse is expressed as ______** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) Ampere-hours  
   (খ) Ampere-volts  
   (গ) KWH  
   (ঘ) Amperes

   answer: ঘ — Amperes  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Amperes.** A fuse is rated by the current it can carry safely without melting, so its rating is given in amperes (A).

   A fuse protects a circuit from overcurrent. What matters for a fuse is the current through it, because the current heats the fuse wire. So we write "5 A fuse", "10 A fuse" and so on. A 10 A fuse carries up to 10 A continuously; above that it heats up and melts after some time, which depends on how large the overload is.

   **Why the other options are wrong**
   - (ক) Ampere-hours – the unit of battery capacity (charge), not of a fuse.
   - (খ) Ampere-volts – this is apparent power (VA), the unit used to rate transformers and UPS.
   - (গ) KWH – kilowatt-hour, the unit of electrical energy shown on your electricity bill.

   **Remember for the exam**

   | Item | Rated in |
   |---|---|
   | Fuse, circuit breaker | Amperes (A) |
   | Transformer, alternator, UPS | kVA |
   | Motor | kW or HP |
   | Battery | Ampere-hour (Ah) |
   | Energy | kWh (1 unit = 1 kWh) |

   - *Fusing factor* = minimum fusing current ÷ rated current, always greater than 1.
   - Fuse wire needs a low melting point and low resistance.

   </details>

6. **পাওয়ার ফ্যাক্টর কি?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) ভোল্টেজ এবং কারেন্টের কৌণিক পার্থক্যের কোসাইন  
   b) ভোল্টেজ এবং কারেন্টের অনুপাত  
   c) ভোল্টেজ এবং কারেন্টের কৌণিক পার্থক্যের সাইন  
   d) উপরে কোনটিই না।

   answer: a — ভোল্টেজ এবং কারেন্টের কৌণিক পার্থক্যের কোসাইন  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a)** – power factor is the cosine of the angle between voltage and current, $\text{PF} = \cos\phi$.

   In an AC circuit the current does not always peak at the same moment as the voltage. The angle between them is called the *phase angle* $\phi$. Only part of the supplied power does useful work. That useful part is the *real power* $P = VI\cos\phi$, in watts. The product $VI$ is the *apparent power* $S$, in volt-amperes. So

   $$\text{PF} = \cos\phi = \frac{P}{S} = \frac{R}{Z}$$

   PF is a number between 0 and 1. A PF near 1 means almost all the current does useful work.

   ![Power triangle with real power P on the base, reactive power Q upward and apparent power S as the hypotenuse at angle theta](images/electrical-and-electronics-power-triangle.jpg)
   *Figure: Power triangle; power factor = cos θ = P/S. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - (b) Ratio of voltage to current – that is impedance $Z = V/I$, in ohms.
   - (c) Sine of the angle – $\sin\phi$ is the *reactive factor*, linked to reactive power $Q = VI\sin\phi$.
   - (d) None of the above – wrong, because (a) is correct.

   **Remember for the exam**
   - Pure resistor: PF = 1 (unity). Pure L or pure C: PF = 0.
   - Inductive load (motor): lagging PF. Capacitive load: leading PF.
   - $S^2 = P^2 + Q^2$; units W, VAR, VA.
   - Low PF is improved by connecting **capacitors in parallel** (or a synchronous condenser).

   </details>

7. **Condition of electricity transmission is-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) high voltage transmission  
   (খ) using heavy wire  
   (গ) using copper conductor  
   (ঘ) using bundled conductor

   answer: ক — high voltage transmission  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) high voltage transmission.** Sending power at high voltage keeps the current small, which keeps the $I^2R$ loss in the line small.

   The power sent is $P = VI$. For a fixed power, if the voltage goes up, the current goes down in the same ratio. The heat lost in the line wire is $P_{loss} = I^2R$. Because the loss depends on the *square* of the current, doubling the voltage cuts the current in half and cuts the loss to one quarter. A smaller current also means a smaller voltage drop along the line and thinner, cheaper conductors. This is why power is stepped up by a transformer at the power station and stepped down again near the users.

   **Why the other options are wrong**
   - (খ) Heavy wire – thicker wire lowers resistance a little but costs much more and needs stronger towers; it is not the main condition.
   - (গ) Copper conductor – overhead lines mostly use aluminium (ACSR), which is lighter and cheaper.
   - (ঘ) Bundled conductor – used on extra-high-voltage lines to reduce corona, but it is a detail, not the basic condition of transmission.

   **Remember for the exam**
   - Line loss $\propto 1/V^2$ for the same power and power factor.
   - Common overhead conductor: ACSR (Aluminium Conductor Steel Reinforced).
   - Bangladesh grid transmission: 400 kV, 230 kV and 132 kV; distribution at 33 kV and 11 kV.
   - Bundled conductors reduce corona loss and line reactance.

   </details>

8. **The emf generated in a DC generator is directly proportional to-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)]*  
   (ক) Flux per pole  
   (খ) No. of poles  
   (গ) speed of armature  
   (ঘ) all of the above

   answer: ঘ — all of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) all of the above.** The EMF equation of a DC generator is $E = \dfrac{P\,\Phi\,Z\,N}{60\,A}$, so the EMF rises with flux per pole, number of poles and armature speed.

   *EMF* (electromotive force) is the voltage produced inside the generator. By Faraday's law, a conductor makes voltage when it cuts magnetic flux, and the voltage depends on how much flux is cut each second. In the equation:
   - $P$ = number of poles
   - $\Phi$ = flux per pole, in webers
   - $Z$ = total number of armature conductors
   - $N$ = speed in revolutions per minute (rpm)
   - $A$ = number of parallel paths ($A = 2$ for wave winding, $A = P$ for lap winding)

   $P$, $\Phi$ and $N$ are all in the numerator, so increasing any one of them increases $E$. For a given machine, $P$, $Z$ and $A$ are fixed, so in practice $E \propto \Phi N$.

   **Why the other options are incomplete**
   - (ক), (খ), (গ) – each is true on its own, but each names only one of the three factors.

   **Remember for the exam**
   - Generator: $E_g = V + I_a R_a$. Motor: $E_b = V - I_a R_a$ (back EMF).
   - Speed of a DC motor: $N \propto E_b/\Phi$.
   - Lap winding: $A = P$ (high current). Wave winding: $A = 2$ (high voltage).
   - Commutator turns the generated AC into DC at the brushes.

   </details>

9. **The affected parameter by shunt capacitance are ______** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)]*  
   (ক) real power  
   (খ) reactive power  
   (গ) frequency  
   (ঘ) all of these

   answer: খ — reactive power  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) reactive power.** A shunt capacitor (or the shunt capacitance of a line) supplies leading reactive power, so the quantity it directly changes is reactive power.

   *Shunt* means connected in parallel, between the line and earth. A capacitor stores energy in its electric field and gives it back every half cycle. It takes no real power (watts), only *reactive power* (VAR), and its current leads the voltage by $90^\circ$. Most loads, such as motors, are inductive and draw lagging reactive power. A shunt capacitor supplies part of that reactive power locally, so less of it has to flow through the line. The results are a better power factor, a lower line current and a higher voltage at the load end. A long transmission line also has natural shunt capacitance between its conductors; at light load this produces a voltage rise called the *Ferranti effect*.

   **Why the other options are wrong**
   - (ক) Real power – an ideal capacitor takes no real power; real power is set by the load.
   - (গ) Frequency – frequency is fixed by the speed of the generators, not by capacitors.
   - (ঘ) All of these – wrong, since real power and frequency are not affected.

   **Remember for the exam**
   - Real power (P) is linked to **frequency**; reactive power (Q) is linked to **voltage**.
   - Shunt capacitor: improves PF and raises voltage. Shunt reactor: absorbs reactive power and lowers voltage (used at light load).
   - Series capacitor: cancels line inductance, improves stability.
   - Capacitor output $Q = V^2/X_C$, so it falls when voltage falls.

   </details>

10. **The applied voltage of a certain transformer is increased by 50%, while the frequency is reduced by 50%. The Maximum core flux density will.** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 49 (ET: N/A)]*  
   (ক) become three times  
   (খ) become 1.5 times  
   (গ) become half  
   (ঘ) remain the same

   answer: ক — become three times  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) become three times.** The maximum core flux density is proportional to $V/f$, and $\dfrac{1.5V}{0.5f} = 3\,\dfrac{V}{f}$.

   The EMF equation of a transformer is

   $$V \approx E = 4.44\, f\, N\, B_m\, A$$

   where $f$ is frequency, $N$ the number of turns, $B_m$ the maximum flux density and $A$ the core area. For a given transformer, $N$ and $A$ do not change, so

   $$B_m \propto \frac{V}{f}$$

   Step 1: New voltage $= 1.5V$ (increased by 50%).
   Step 2: New frequency $= 0.5f$ (reduced by 50%).
   Step 3: New $B_m \propto \dfrac{1.5V}{0.5f} = 3\,\dfrac{V}{f}$, so the flux density becomes **3 times**.

   In a real transformer this would drive the core deep into saturation, cause a huge magnetising current and overheat it. That is why the V/f ratio must be kept constant.

   **Why the other options are wrong**
   - (খ) 1.5 times – this counts only the voltage change and ignores frequency.
   - (গ) become half – this treats $B$ as proportional to $f$, which is backwards.
   - (ঘ) remain the same – true only if $V$ and $f$ change in the same ratio.

   **Remember for the exam**
   - $E = 4.44 f N \Phi_m$; turns ratio $V_1/V_2 = N_1/N_2 = I_2/I_1$.
   - Hysteresis loss $\propto f B_m^{1.6}$; eddy current loss $\propto f^2 B_m^2 t^2$.
   - Core (iron) loss is constant; copper loss varies with load squared.
   - Variable-frequency drives keep V/f constant for the same reason.

   </details>

11. **ট্রান্সফরমারের কোন উইন্ডিং এ বেশি প্যাঁচ থাকে? সেকন্ডারি উইন্ডিং** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the high-voltage winding – which is the secondary winding in a step-up transformer.** The bank's answer "secondary winding" is right for a step-up transformer; in a step-down transformer it is the primary that has more turns.

   A transformer changes voltage in the same ratio as its turns: $\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1}$. So the winding on the **high-voltage** side always has more turns. Which side that is depends on the type:

   | Type | Primary turns | Secondary turns | Example |
   |---|---|---|---|
   | Step-up | fewer | **more** | Generator transformer at a power station |
   | Step-down | **more** | fewer | 11 kV/0.4 kV distribution transformer |

   The *primary* winding is the one connected to the supply; the *secondary* winding is the one connected to the load. The high-voltage winding has many turns of thin wire because it carries a small current. The low-voltage winding has fewer turns of thick wire because it carries a large current.

   ![Transformer symbol with a small primary coil on the left and a larger secondary coil with more turns on the right](images/electrical-and-electronics-step-up-transformer-turns.png)
   *Figure: Step-up transformer symbol – the secondary (right) has more turns. Source: Wikimedia Commons.*

   **Remember for the exam**
   - $\dfrac{V_1}{V_2} = \dfrac{N_1}{N_2} = \dfrac{I_2}{I_1}$ (ideal transformer).
   - HV winding: more turns, thinner wire. LV winding: fewer turns, thicker wire.
   - The LV winding is placed next to the core, because it needs less insulation from the core.
   - A transformer works only on AC, and it does not change frequency or power (ideally).

   </details>

12. **ট্রান্সফরমারের কোন উইন্ডিং এ বেশি প্যাঁচ থাকে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   **Ans:** সেকেন্ডারি উইন্ডিং

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: the high-voltage winding – the secondary in a step-up transformer.** The bank's answer "secondary winding" holds for a step-up transformer; in a step-down transformer the primary has more turns.

   A transformer changes voltage in the same ratio as its turns: $\dfrac{V_2}{V_1} = \dfrac{N_2}{N_1}$. So the winding on the **high-voltage** side always has more turns. Which side that is depends on the type:

   | Type | Primary turns | Secondary turns | Example |
   |---|---|---|---|
   | Step-up | fewer | **more** | Generator transformer at a power station |
   | Step-down | **more** | fewer | 11 kV/0.4 kV distribution transformer |

   The *primary* winding is the one connected to the supply; the *secondary* winding is the one connected to the load. The high-voltage winding has many turns of thin wire because it carries a small current. The low-voltage winding has fewer turns of thick wire because it carries a large current.

   **Remember for the exam**
   - Turns ratio $a = N_1/N_2$: $a > 1$ is step-down, $a < 1$ is step-up.
   - Current is inversely proportional to turns: the winding with more turns carries less current.
   - The power stays (almost) the same on both sides: $V_1 I_1 \approx V_2 I_2$.
   - Frequency is the same on both sides.

   </details>

13. **নিম্নের কোনটি কমানোর জন্য ট্রান্সফরমারের কোর লেমিনেটিং করা হয়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*  
   **Ans:** এডি কারেন্ট লস

   <details>
   <summary><b>Explanation</b></summary>

   **Answer: eddy current loss.** The core is made of thin, insulated steel sheets (laminations) so that eddy currents have only small, high-resistance paths, which cuts the eddy current loss.

   The alternating flux in a transformer core also cuts the core itself. By Faraday's law it induces small circulating currents inside the steel, called *eddy currents*. They do no useful work; they only heat the core, which wastes energy. In a solid core these loops are large and the loss is big. If the core is built from thin sheets (about 0.35–0.5 mm thick), each coated with varnish or oxide, every eddy loop is trapped inside one thin sheet. The path becomes long and narrow, its resistance rises, and the current and loss fall sharply. Eddy current loss is proportional to the square of the lamination thickness.

   ![Solid core with large eddy current loops on the left and laminated core with small loops in each thin sheet on the right](images/electrical-and-electronics-laminated-core-eddy-currents.png)
   *Figure: Laminating the core breaks big eddy current loops into small ones. Source: Wikimedia Commons.*

   **Remember for the exam**

   | Core loss | Reduced by |
   |---|---|
   | Eddy current loss $\propto f^2 B_m^2 t^2$ | Thin insulated laminations |
   | Hysteresis loss $\propto f B_m^{1.6}$ | Silicon steel / CRGO (grain-oriented) steel |

   - Core (iron) loss = hysteresis + eddy current loss; it is constant at any load.
   - Copper loss = $I^2R$ in the windings; it varies with load.
   - Maximum efficiency occurs when copper loss = core loss.

   </details>

14. **In a step down transformer, there is a change of 15A in the load current. This results in changing of supply current of -** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (ক) Less than 15 A  
   (খ) Greater than 21 A  
   (গ) More than 15 A  
   (ঘ) None of the above

   answer: ক — Less than 15 A  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Less than 15 A.** In a step-down transformer the primary (supply) current is smaller than the secondary (load) current, so a 15 A change on the load side shows up as a smaller change on the supply side.

   A *step-down transformer* lowers the voltage: $V_2 < V_1$. For an ideal transformer, power in equals power out, $V_1 I_1 = V_2 I_2$. So

   $$I_1 = I_2 \times \frac{V_2}{V_1} = I_2 \times \frac{N_2}{N_1}$$

   Because $V_2/V_1 < 1$, any change in load current is multiplied by a number less than 1 before it appears in the supply. Example: a 220 V/110 V transformer has ratio 0.5, so a 15 A change in load current changes the supply current by only $15 \times 0.5 = 7.5$ A.

   **Why the other options are wrong**
   - (খ) Greater than 21 A – the supply change would be larger than the load change only in a step-up transformer.
   - (গ) More than 15 A – same mistake; that happens in a step-up transformer.
   - (ঘ) None of the above – wrong, since (ক) is correct.

   **Remember for the exam**
   - Step-down: low voltage, high current on the secondary. Step-up: the opposite.
   - $\dfrac{I_1}{I_2} = \dfrac{N_2}{N_1} = \dfrac{V_2}{V_1}$.
   - The winding carrying the larger current uses thicker wire.
   - An ideal transformer has 100% efficiency; real ones reach about 95–99%.

   </details>

15. **Impedance and capacitance of a transmission line depend upon-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (ক) current in the line alone  
   (খ) voltage in the line alone  
   (গ) Both (ক) and (খ)  
   (ঘ) Physical configuration of conductors in space

   answer: ঘ — Physical configuration of conductors in space  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) Physical configuration of conductors in space.** The inductance (which sets the impedance) and the capacitance of a line are fixed by the size of the conductors and the distance between them, not by the current or voltage.

   A transmission line has four *line constants*: resistance (R), inductance (L), capacitance (C) and conductance (G). The inductance per km depends on $\ln(D/r')$ and the capacitance per km on $1/\ln(D/r)$, where $D$ is the spacing between conductors and $r$ is the conductor radius. These depend only on geometry and on the material around the wires (air). The voltage and current only decide how much reactive power these L and C handle; they do not change L or C themselves.

   **Why the other options are wrong**
   - (ক) Current alone – current flows through the line's impedance but does not create it.
   - (খ) Voltage alone – voltage charges the line capacitance but does not change its value.
   - (গ) Both (ক) and (খ) – wrong for the same reasons.

   **Remember for the exam**
   - Wider spacing $D$: inductance **up**, capacitance **down**.
   - Thicker conductor $r$: inductance **down**, capacitance **up**.
   - Bundled conductors increase the effective radius, so they lower inductance and corona.
   - *Transposition* of conductors balances the inductance of the three phases.
   - Short line: below about 80 km (capacitance ignored); medium: 80–250 km; long: above 250 km.

   </details>

16. **The use of a high speed circuit breaker-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 43 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) reduces the short circuit current  
   (খ) increases the short circuit current  
   (গ) improves system stability  
   (ঘ) decrease system stability

   answer: গ — improves system stability  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) improves system stability.** A high-speed circuit breaker removes a fault quickly, so the generators stay in step with each other, which improves the transient stability of the power system.

   *Stability* is the ability of a power system to keep all its synchronous generators running in step (in synchronism) after a disturbance. During a short circuit, the generators cannot deliver their normal power, so their rotors speed up and their angles move apart. If the fault lasts too long, the angle passes a critical value and the machines fall out of step. A fast breaker clears the fault before that critical clearing time, so the system returns to normal. This is why high-speed breakers and fast relays are a standard way to improve *transient stability*.

   **Why the other options are wrong**
   - (ক) Reduces short-circuit current – the fault current is set by the source voltage and system impedance; the breaker only interrupts it, it does not reduce its size. (Current-limiting reactors or fuses do that.)
   - (খ) Increases short-circuit current – a breaker does not add any current.
   - (ঘ) Decreases system stability – the opposite is true.

   **Remember for the exam**
   Ways to improve transient stability:
   - High-speed circuit breakers and fast relays.
   - Auto-reclosing breakers (most faults are temporary).
   - Higher system voltage and series capacitors (lower line reactance).
   - Fast-acting excitation systems.
   - *Equal area criterion* is the method used to judge transient stability.

   </details>

17. **For successful operation of two single phase transformers connected in parallel, the most essential condition is that them** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Percentage independence are equal  
   (খ) Polarities are properly connected  
   (গ) Turns ration are exactly equal  
   (ঘ) KVA rating are equal

   answer: খ — Polarities are properly connected  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Polarities are properly connected.** If two transformers are paralleled with the wrong polarity, their secondary voltages add up around the loop and cause a dead short circuit, so correct polarity is the one condition that can never be relaxed.

   *Parallel operation* means connecting two transformers' primaries to the same supply and their secondaries to the same load, so they share it. *Polarity* tells which terminal is positive at a given instant. If like terminals are joined, the two secondary voltages oppose each other around the loop and no current circulates. If unlike terminals are joined, the two voltages add, and since the only opposition is the tiny winding impedance, a huge current flows, like a short circuit. The other conditions only affect how well the load is shared; polarity decides whether the connection works at all.

   **Why the other options are wrong**
   - (ক) Equal percentage impedance – desirable so that the load divides in proportion to the kVA ratings, but small differences are tolerated.
   - (গ) Exactly equal turns ratio – desirable to avoid a circulating current, but a small mismatch is allowed.
   - (ঘ) Equal kVA rating – not needed at all; transformers of different ratings can share a load.

   **Remember for the exam**

   | Condition | Mandatory? |
   |---|---|
   | Same polarity | Yes (single-phase and three-phase) |
   | Same phase sequence and phase shift | Yes (three-phase only) |
   | Same voltage (turns) ratio | Desirable |
   | Same per-unit impedance and X/R ratio | Desirable |
   | Same kVA rating | Not needed |

   </details>

18. **_______ helps prevent power surges.** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 101 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 925]*  
   (a) Surge suppressor  
   (b) Surge protector  
   (c) UPS system  
   (d) High-grade multi-meter

   answer: a — Surge suppressor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Surge suppressor.** A surge suppressor protects equipment from power surges by clamping sudden voltage spikes and sending the extra energy to ground.

   A *power surge* (or spike) is a very short rise in voltage far above the normal 220–230 V. It can come from lightning, switching of heavy loads, or faults on the grid, and it can damage computers and network devices. A surge suppressor contains parts such as a *metal oxide varistor (MOV)*. An MOV has a very high resistance at normal voltage, so it does nothing. When the voltage jumps, its resistance drops suddenly and it diverts the surge to the earth wire, so the equipment sees only a safe voltage.

   Note: "surge suppressor" and "surge protector" are two names for the same device, so option (b) is not really wrong. The keyed answer for this question is (a), the term used in the source.

   **Why the other options are less suitable**
   - (b) Surge protector – the same device under another name; accepted in real life, but not the keyed option.
   - (c) UPS system – mainly gives backup power during a power cut; only some models include surge protection.
   - (d) High-grade multimeter – a measuring instrument; it protects nothing.

   **Remember for the exam**

   | Problem | Device |
   |---|---|
   | Voltage spike / surge | Surge suppressor (MOV) |
   | Power cut (blackout) | UPS |
   | Long-term high or low voltage | Voltage stabiliser / AVR |
   | Lightning on power lines | Lightning arrester |
   | Electrical noise | Line filter |

   </details>

19. **Y-Y Connection এ neutral করা হয় কেন?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) শূন্য বিদ্যুৎ প্রবাহিত করার জন্য  
   b) সম্পূর্ণ বিদ্যুৎ প্রবাহিত করার জন্য  
   c) বিদ্যুৎ প্রবাহের হার সমান রাখার জন্য  
   d) কোনটি নয়

   answer: c — বিদ্যুৎ প্রবাহের হার সমান রাখার জন্য  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) to keep the flow of current balanced.** In a star (Y-Y) connection, the neutral wire carries the unbalanced part of the current back to the source, so the three phase voltages stay equal and the system stays balanced.

   In a *star connection* one end of each of the three windings is joined at a common point called the *star point* or *neutral point*. A wire taken from this point is the *neutral*. If the three loads are exactly equal, the three currents cancel and the neutral carries **zero** current. In real life the loads are rarely equal (houses on different phases use different power). Then the currents do not cancel, and the difference returns through the neutral. Without a neutral, the star point would shift, some phases would get too high a voltage and others too low. The neutral also allows single-phase loads (phase to neutral, 230 V) to be supplied, and it is usually earthed for safety.

   **Why the other options are wrong**
   - (a) To carry zero current – the neutral carries zero current only when the load is balanced; that is a result, not the reason it is provided.
   - (b) To carry the full current – the neutral carries only the unbalanced difference, not the full line current.
   - (d) None – wrong, since (c) gives the purpose.

   **Remember for the exam**
   - Balanced load: $I_N = I_R + I_Y + I_B = 0$.
   - Star: $V_L = \sqrt{3}\,V_{ph}$ (400 V line, 230 V phase).
   - 3-phase 4-wire system = 3 phases + neutral; used for distribution.
   - Delta connection has no neutral point.

   </details>

20. **Efficiency এবং power factor বাড়ালে induction motor Gi speed কি হবে?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Neutral  
   b) Decrease  
   c) Increase  
   d) a&b

   answer: a — Neutral  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer (as keyed): (a) Neutral – the speed stays essentially unchanged.** The speed of an induction motor is fixed by the supply frequency and the number of poles, not by its efficiency or power factor.

   An *induction motor* runs a little below its *synchronous speed* $N_s = \dfrac{120f}{P}$, where $f$ is supply frequency and $P$ the number of poles. The small difference is called *slip*, usually 2–5%. Power factor can be improved by adding a capacitor across the motor; this reduces the reactive current drawn from the supply but does not change $f$ or $P$, so the speed stays the same. Efficiency depends on losses (copper, iron, friction); a more efficient motor wastes less energy, but it still runs close to $N_s$.

   **Why the other options are wrong**
   - (b) Decrease – speed falls only when the load rises (slip grows), not because PF or efficiency improve.
   - (c) Increase – speed cannot go above $N_s$; improving PF does not change $N_s$.
   - (d) a & b – contradictory.

   **Remember for the exam**
   - $N_s = 120f/P$; slip $s = (N_s - N)/N_s$; rotor speed $N = N_s(1 - s)$.
   - At no load PF is very low (about 0.2) because the motor draws mostly magnetising current; PF rises with load.
   - Rotor copper loss $= s \times$ air-gap power.
   - Speed control of induction motor: change frequency (VFD), change poles, or change slip.

   </details>

21. **Stator winding single phase motor 97 PETIT RT?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Stator এর ভিতর  
   b) Rotor এর ভিতর  
   c) Stator এর বাহিরে  
   d) Rotor এর বাহিরে

   answer: a — Stator এর ভিতর  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Inside the stator.** The stator winding of a single-phase motor sits in slots cut on the inner surface of the stator core, facing the rotor across the air gap.

   A motor has two main parts. The *stator* is the stationary outer part: a hollow cylinder made of laminated steel, with slots on its inner surface. The *rotor* is the rotating part inside it, usually a squirrel-cage rotor in small single-phase motors. The stator winding is placed in the stator slots so that its magnetic field crosses the small air gap and acts on the rotor. A single-phase induction motor has two stator windings: a *main (running) winding* and an *auxiliary (starting) winding*, both in the stator slots.

   **Why the other options are wrong**
   - (b) Inside the rotor – the rotor of a single-phase induction motor carries bars (squirrel cage), not the stator winding.
   - (c) Outside the stator – the outer side is the frame/yoke; the winding must face the rotor.
   - (d) Outside the rotor – vague; the air gap lies there, not a winding.

   **Remember for the exam**
   - A single-phase induction motor is **not self-starting**, because a single winding gives a pulsating, not rotating, field.
   - Starting methods: split-phase, capacitor-start, capacitor-start capacitor-run, shaded-pole.
   - Ceiling fans use a capacitor-run motor; small table fans may use shaded-pole.
   - The centrifugal switch disconnects the starting winding at about 75% of full speed.

   </details>

22. **Synchronous motor run in What type of power factor at under excitation** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Unity  
   b) Lagging  
   c) Leading  
   d) None of these

   answer: b — Lagging  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Lagging.** An under-excited synchronous motor does not make enough magnetic field from its own DC field winding, so it draws magnetising (lagging) current from the supply and runs at a lagging power factor.

   A *synchronous motor* runs at exactly synchronous speed and has a DC field winding on the rotor. The DC field current is called the *excitation*. By changing it, we change the motor's power factor without changing its speed:
   - **Under-excitation** (low field current): back EMF is less than supply voltage; the motor takes reactive power from the supply, so PF is **lagging**.
   - **Normal excitation**: PF is unity and the armature current is minimum.
   - **Over-excitation** (high field current): the motor supplies reactive power to the system, so PF is **leading**.

   Plotting armature current against field current gives a V-shaped curve, called the *V curve*.

   ![V curves of a synchronous motor: armature current against field current, with under-excitation on the left, unity power factor at the bottom of each curve and over-excitation on the right](images/electrical-and-electronics-synchronous-motor-v-curve.png)
   *Figure: V curves – left of the minimum is under-excited (lagging), right is over-excited (leading). Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - (a) Unity – happens only at normal excitation.
   - (c) Leading – happens at over-excitation.
   - (d) None – wrong, since (b) is correct.

   **Remember for the exam**
   - An over-excited synchronous motor at no load is a *synchronous condenser*, used to improve PF.
   - PF against field current gives an *inverted V curve*.
   - A synchronous motor is not self-starting; it uses damper windings to start.
   - Speed $N_s = 120f/P$ is constant at all loads.

   </details>

23. **What will be speed if pole no is increased in alternator?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Increase  
   b) Decrease  
   c) Synchronous  
   d) None of these

   answer: b — Decrease  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Decrease.** For a fixed frequency, the speed of an alternator is $N_s = \dfrac{120f}{P}$, so more poles means a lower speed.

   An *alternator* (AC generator) must run at *synchronous speed* to produce a set frequency. Each pair of poles that passes a conductor produces one full cycle of AC. With more poles, more cycles are made in each revolution, so the rotor needs to turn more slowly to produce the same 50 Hz. Example for 50 Hz:

   | Poles (P) | Speed $N_s = 6000/P$ (rpm) | Typical machine |
   |---|---|---|
   | 2 | 3000 | Steam turbine (turbo-alternator) |
   | 4 | 1500 | Gas / diesel generator |
   | 24 | 250 | Hydro generator |

   **Why the other options are wrong**
   - (a) Increase – speed is inversely proportional to poles, not directly.
   - (c) Synchronous – the alternator is always at synchronous speed, but the question asks how that speed changes; it falls.
   - (d) None – wrong, since (b) is correct.

   **Remember for the exam**
   - $f = \dfrac{PN}{120}$.
   - High-speed turbo-alternators use a **cylindrical (non-salient) rotor** with 2 or 4 poles.
   - Low-speed hydro alternators use a **salient-pole rotor** with many poles and a large diameter.
   - In an alternator the armature is usually on the stator and the field on the rotor.

   </details>

24. **Which device converts mechanical energy into electrical energy?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 175 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   a) Solar cell  
   b) Motor  
   c) Generator  
   c) Chemical cell

   answer: c — Generator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Generator.** A generator converts mechanical energy (the rotation of its shaft) into electrical energy by electromagnetic induction.

   *Electromagnetic induction*, discovered by Michael Faraday, says that a voltage is produced in a conductor when it moves through a magnetic field or when the field around it changes. In a generator, an engine, turbine or water wheel turns a coil inside a magnetic field (or turns a magnet inside a coil). The moving conductors cut the magnetic flux, so a voltage is induced and current flows to the load. A motor works the same way in reverse: it takes electrical energy and gives mechanical rotation.

   **Why the other options are wrong**
   - (a) Solar cell – converts light energy into electrical energy.
   - (b) Motor – converts electrical energy into mechanical energy, the opposite.
   - (c) Chemical cell (the second "c") – converts chemical energy into electrical energy, like a battery.

   **Remember for the exam**

   | Device | Energy conversion |
   |---|---|
   | Generator / dynamo / alternator | Mechanical → Electrical |
   | Motor | Electrical → Mechanical |
   | Solar cell | Light → Electrical |
   | Battery / cell | Chemical → Electrical |
   | Microphone | Sound → Electrical |
   | Loudspeaker | Electrical → Sound |
   | Bulb | Electrical → Light (and heat) |

   - Generator rule: Fleming's **right**-hand rule. Motor rule: Fleming's **left**-hand rule.

   </details>

25. **The fact that the conductor carries more current on the surface of core is known as-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Permeability  
   (b) Surface tension  
   (c) Corona  
   (d) skin effect

   answer: d — skin effect  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) skin effect.** In an AC conductor, current tends to flow more near the outer surface than at the centre; this is called skin effect.

   When AC flows in a wire, it makes a changing magnetic field inside the wire. This field induces a back EMF that is strongest at the centre of the conductor, because the centre is linked by the most flux. So the centre offers more opposition, and the current is pushed towards the surface. The depth at which most of the current flows is called the *skin depth* $\delta$. It gets smaller as frequency increases. Because the middle of the wire is used less, the effective area falls and the AC resistance becomes higher than the DC resistance. With DC there is no skin effect, since the current does not change.

   ![Cross-section of a round wire, red near the surface and white at the centre, with skin depth delta marked](images/electrical-and-electronics-skin-effect-current-density.png)
   *Figure: Skin effect – current density is highest near the surface; δ is the skin depth. Source: Wikimedia Commons.*

   **Why the other options are wrong**
   - (a) Permeability – a property of a material that tells how easily it carries magnetic flux.
   - (b) Surface tension – a property of liquids, not of current.
   - (c) Corona – the glow and hissing caused when air around a high-voltage conductor ionises.

   **Remember for the exam**
   - Skin effect increases with frequency, conductor size and permeability.
   - Reduced by stranded conductors (ACSR), hollow conductors and Litz wire.
   - *Proximity effect* – current crowding caused by a nearby conductor.
   - *Ferranti effect* – receiving-end voltage higher than sending-end on a lightly loaded long line.

   </details>

26. **A transformer transforms ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Frequency  
   b. Voltage  
   c. Current  
   d. Voltage and Current

   answer: d — Voltage and Current  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Voltage and Current.** A transformer raises or lowers the voltage, and the current changes in the opposite ratio, while the frequency stays the same.

   A *transformer* has two coils wound on a common iron core. AC in the primary coil makes an alternating flux in the core, and this flux induces a voltage in the secondary coil (mutual induction). The voltage ratio equals the turns ratio, $V_2/V_1 = N_2/N_1$. Since the power is (almost) the same on both sides, $V_1 I_1 \approx V_2 I_2$, so when voltage goes up, current goes down by the same factor. So a transformer transforms both voltage and current. It cannot change frequency, because the secondary voltage follows the same flux that the primary creates.

   **Why the other options are wrong**
   - (a) Frequency – stays exactly the same on both sides.
   - (b) Voltage – true, but incomplete, because current also changes.
   - (c) Current – true, but incomplete, because voltage also changes.

   **Remember for the exam**
   - A transformer does **not** change: frequency, and (ideally) power.
   - It works on mutual induction and only on AC; with DC there is no changing flux.
   - Rating is in kVA, because its losses depend on voltage and current, not on power factor.
   - Current transformer (CT) and potential transformer (PT) are instrument transformers for metering.

   </details>

### Circuit Analysis & Network Theorems (25)

1. **Power factor of a purely resistive circuit is:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 0  
    খ) 0.5  
    গ) 1  
    ঘ) -1

   answer: গ — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 1.** In a purely resistive circuit, voltage and current are in phase ($\phi = 0^\circ$), so the power factor is $\cos 0^\circ = 1$.

   *Power factor* is the cosine of the angle between voltage and current. A *resistor* opposes current in the same way at every instant, so the current rises and falls exactly together with the voltage. There is no time shift, so the phase angle is zero and the PF is 1, called *unity power factor*. All the supplied power is used as real power (heat or light), and no reactive power flows. Examples are an electric heater, an iron and an incandescent bulb.

   **Why the other options are wrong**
   - (ক) 0 – the PF of a pure inductor or pure capacitor, where $\phi = 90^\circ$.
   - (খ) 0.5 – PF when $\phi = 60^\circ$; not a pure resistor.
   - (ঘ) –1 – power factor is quoted as a positive value from 0 to 1 (with "lagging" or "leading" added).

   **Remember for the exam**

   | Circuit | Phase angle | PF |
   |---|---|---|
   | Pure R | 0° | 1 (unity) |
   | Pure L | current lags 90° | 0 lagging |
   | Pure C | current leads 90° | 0 leading |
   | RL | 0° to 90° lag | lagging |
   | RC | 0° to 90° lead | leading |
   | Series RLC at resonance | 0° | 1 |

   </details>

2. **An electrical circuit consists of a resistor R Ohm, inductor H Henry and capacitor C Farad which are connected in series. A voltage with frequency f is applied. Which relation is true during resonance?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) f^2 = \frac{1}{4\pi LC}  
    খ) f^2 = \frac{1}{2\pi LC}  
    গ) f = \frac{1}{\sqrt{LC}}  
    ঘ) f = \frac{1}{2\pi\sqrt{LC}}

   answer: ঘ — f = \frac{1}{2\pi\sqrt{LC}}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) $f = \dfrac{1}{2\pi\sqrt{LC}}$.** At resonance in a series RLC circuit, inductive reactance equals capacitive reactance, and solving this gives the resonant frequency.

   *Inductive reactance* is $X_L = 2\pi f L$ and it grows with frequency. *Capacitive reactance* is $X_C = \dfrac{1}{2\pi f C}$ and it falls with frequency. At one frequency they become equal, cancel each other, and the circuit behaves like a pure resistor. That frequency is the *resonant frequency*.

   Step 1: Set $X_L = X_C$: $\;2\pi f L = \dfrac{1}{2\pi f C}$
   Step 2: Rearrange: $\;f^2 = \dfrac{1}{4\pi^2 LC}$
   Step 3: Take the square root: $\;f = \dfrac{1}{2\pi\sqrt{LC}}$

   **Why the other options are wrong**
   - (ক) $f^2 = \dfrac{1}{4\pi LC}$ – $\pi$ must be squared ($4\pi^2$).
   - (খ) $f^2 = \dfrac{1}{2\pi LC}$ – wrong constant and missing $\pi^2$.
   - (গ) $f = \dfrac{1}{\sqrt{LC}}$ – this is the angular frequency $\omega_0$ in rad/s, not $f$ in Hz.

   **Remember for the exam**
   - At series resonance: impedance is minimum ($Z = R$), current is maximum, PF = 1.
   - At parallel resonance: impedance is maximum, line current is minimum.
   - Quality factor (series): $Q = \dfrac{1}{R}\sqrt{\dfrac{L}{C}}$; bandwidth $= f_0/Q$.
   - Below $f_0$ a series RLC circuit is capacitive; above $f_0$ it is inductive.

   </details>

3. **If voltage across a 10\Omega resistor is 20V, its current and power are:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) 1A, 1W  
    খ) 2A, 40W  
    গ) 0.5A, 10W  
    ঘ) 0.5A, 40W

   answer: খ — 2A, 40W  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 2 A, 40 W.** Ohm's law gives the current, and $P = VI$ gives the power.

   *Ohm's law* says the current through a resistor equals the voltage across it divided by its resistance.

   Step 1: Current $I = \dfrac{V}{R} = \dfrac{20}{10} = 2$ A
   Step 2: Power $P = V \times I = 20 \times 2 = 40$ W
   Check: $P = I^2R = 2^2 \times 10 = 40$ W, and $P = V^2/R = 400/10 = 40$ W. All three agree.

   **Why the other options are wrong**
   - (ক) 1 A, 1 W – the current would need $R = 20\,\Omega$, and the power is far too small.
   - (গ) 0.5 A, 10 W – this is $R/V$ instead of $V/R$.
   - (ঘ) 0.5 A, 40 W – the power is right but the current is wrong.

   **Remember for the exam**
   - $V = IR$; $P = VI = I^2R = V^2/R$.
   - Energy $= P \times t$; 1 kWh = 1 unit = $3.6 \times 10^6$ J.
   - Series: $R_{eq} = R_1 + R_2$. Parallel: $\dfrac{1}{R_{eq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$.
   - Same voltage, lower resistance → more power ($V^2/R$).

   </details>

4. **The phase difference between voltage and current in a series RLC circuit with** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   R = 100 Ω, XL = 300 Ω and XC = 100 Ω is: (49th Special BCS-2025 Information and Communication Technology (281) Exam: 10.10.2025) [nipu bhai mcq 849]

   (a) 0°  
   (b) 90°  
   (c) 45°  
   (d) 60°

   answer: d — 60°  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 60° (nearest option).** The exact phase angle is $\phi = \tan^{-1}\!\left(\dfrac{X_L - X_C}{R}\right) = \tan^{-1}(2) \approx 63.4^\circ$, and 60° is the closest printed choice.

   In a series RLC circuit, the inductor and capacitor push the current in opposite directions. Their net reactance is $X = X_L - X_C$. The *phase angle* between voltage and current comes from the impedance triangle, where $R$ is the base and $X$ is the height.

   Step 1: Net reactance $X = X_L - X_C = 300 - 100 = 200\,\Omega$
   Step 2: $\tan\phi = \dfrac{X}{R} = \dfrac{200}{100} = 2$
   Step 3: $\phi = \tan^{-1}(2) = 63.43^\circ$
   Step 4: Because $X_L > X_C$, the circuit is inductive and the current **lags** the voltage by about 63.4°.

   Impedance: $Z = \sqrt{100^2 + 200^2} \approx 223.6\,\Omega$, and PF $= R/Z \approx 0.447$ lagging.

   **Why the other options are wrong**
   - (a) 0° – would need $X_L = X_C$ (resonance).
   - (b) 90° – would need $R = 0$ (pure reactance).
   - (c) 45° – would need $X = R$, i.e. net reactance 100 Ω.

   **Remember for the exam**
   - $\tan\phi = 1 \Rightarrow 45^\circ$; $\tan\phi = \sqrt{3} \approx 1.73 \Rightarrow 60^\circ$; $\tan\phi = 2 \Rightarrow 63.4^\circ$.
   - $X_L > X_C$: inductive, lagging. $X_C > X_L$: capacitive, leading.
   - $Z = \sqrt{R^2 + (X_L - X_C)^2}$, PF $= \cos\phi = R/Z$.

   </details>

5. **The relationship between line voltage (VL) and phase voltage (VP) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) VL = VP  
   (b) VL = VP  
   (c) VL = VP /  
   (d) VL = 3VP

   answer: b — VL = VP  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) VL = √3 VP** (the √3 sign was lost when the options were printed). In a star (Y) connected three-phase system, the line voltage is √3 times the phase voltage.

   In a three-phase system there are two kinds of voltage:

   - **Phase voltage (VP)**: the voltage across one winding (one phase), from a line to the neutral point.
   - **Line voltage (VL)**: the voltage between any two lines (for example R and Y).

   In a **star connection**, one end of every winding is joined at a common neutral point. The line voltage between R and Y is the phasor difference of two phase voltages that are 120° apart. That difference works out to √3 × VP and leads the phase voltage by 30°. In a **delta connection**, each winding sits directly between two lines, so the line voltage is the same as the phase voltage.

   ![Star connection with phase voltages VR, VY, VB, line voltage VRY and the phasor diagram showing the 30 degree shift](images/electrical-and-electronics-star-connection-line-phase-voltage.png)
   *Figure: Line and phase voltages in a star connection. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - (a) VL = VP is true only for a delta connection, not the usual answer to this question.
   - (c) VL = VP/√3 is upside down; line voltage is larger, not smaller.
   - (d) VL = 3VP uses 3 instead of √3.

   **Remember for the exam**

   | Connection | Voltage | Current |
   |---|---|---|
   | Star (Y) | VL = √3 VP | IL = IP |
   | Delta (Δ) | VL = VP | IL = √3 IP |

   - Three-phase power (both connections): P = √3 VL IL cos φ.
   - Star has a neutral point, so it can give two voltages (e.g. 400 V line, 230 V phase).
   - √3 ≈ 1.732.

   </details>

6. **Which of the following is true for the Superposition Theorem?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Duality  
   (b) Linearity  
   (c) Reciprocity  
   (d) Non-linearity

   answer: b — Linearity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Linearity.** The Superposition Theorem works only in linear circuits, because it depends on the rule that responses can be added.

   The **Superposition Theorem** says: in a linear circuit with more than one independent source, the current (or voltage) in any element equals the sum of the currents (or voltages) caused by each source acting alone. While one source acts, the others are "turned off":

   - an ideal voltage source is replaced by a short circuit,
   - an ideal current source is replaced by an open circuit.

   A **linear circuit** is one made of elements like resistors, inductors and capacitors whose output is directly proportional to input. Only in such a circuit can you add the separate responses. Diodes and transistors are non-linear, so the theorem fails for them.

   Why the other options are wrong:

   - (a) Duality is a different idea: swapping series↔parallel, voltage↔current, L↔C to get a "dual" circuit.
   - (c) Reciprocity is a separate theorem: swapping source and meter positions gives the same reading.
   - (d) Non-linearity is the opposite; superposition does not hold in non-linear circuits.

   **Remember for the exam**

   - Superposition applies to voltage and current, **not to power** (power ∝ I² is not linear).
   - It needs **at least two independent sources**; dependent sources stay in the circuit.
   - Theorems that need linearity: Superposition, Thevenin, Norton.
   - Reciprocity theorem: valid for linear, bilateral circuits with a single source.

   </details>

7. **The impedance of a series RLC circuit:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) $R + j(X_L + X_C)$  
   (b) $R(X_L + X_C)$  
   (c) $\sqrt{R^2 + (X_L - X_C)^2}$  
   (d) $R^{2+}(X_L + X_C)^2$

   answer: c — $\sqrt{R^2 + (X_L - X_C)^2}$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) $\sqrt{R^2 + (X_L - X_C)^2}$.** In a series RLC circuit the inductive and capacitive reactances act in opposite directions, so we subtract them and then combine the result with R using Pythagoras.

   **Impedance (Z)** is the total opposition an AC circuit gives to current. It is measured in ohms. It has two parts:

   - **Resistance R**: does not depend on frequency and is in phase with the current.
   - **Reactance X**: comes from the inductor ($X_L = 2\pi f L$) and the capacitor ($X_C = 1/(2\pi f C)$).

   The inductor voltage leads the current by 90° and the capacitor voltage lags by 90°. They point in opposite directions, so the net reactance is $X_L - X_C$. Resistance and net reactance are at 90° to each other, so they form a right-angled "impedance triangle". R is the base, $(X_L - X_C)$ is the height, and Z is the hypotenuse:

   $|Z| = \sqrt{R^2 + (X_L - X_C)^2}$, phase angle $\theta = \tan^{-1}\frac{X_L - X_C}{R}$.

   Why the other options are wrong:

   - (a) $R + j(X_L + X_C)$ adds the reactances; the complex form should be $R + j(X_L - X_C)$.
   - (b) $R(X_L + X_C)$ multiplies R by reactance, which has no physical meaning here.
   - (d) is a garbled form that again adds $X_L$ and $X_C$.

   **Remember for the exam**

   - $X_L > X_C$: circuit is inductive, current **lags** voltage.
   - $X_C > X_L$: circuit is capacitive, current **leads** voltage.
   - $X_L = X_C$: **resonance**, Z = R (minimum), current is maximum, $f_r = \frac{1}{2\pi\sqrt{LC}}$.
   - Power factor = cos θ = R/Z.

   </details>

8. **As per maximum power transfer theorem, maximum power transfer occurs when:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) $R_L = 0$  
   (b) $R_L = R_S$  
   (c) $R_L = \alpha$  
   (d) $R_L = 0$ or α

   answer: b — $R_L = R_S$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) $R_L = R_S$.** A load gets the most power when its resistance equals the internal (source or Thevenin) resistance of the source.

   The **Maximum Power Transfer Theorem** answers this question: "What load resistance takes the most power from a given source?" Think of a source with voltage $V_S$ and internal resistance $R_S$ feeding a load $R_L$.

   ![Voltage source VS with internal resistance RS connected to a load resistor RL](images/electrical-and-electronics-maximum-power-transfer-source-load.png)
   *Figure: A source with internal resistance RS feeding a load RL. Source: GeeksforGeeks.*

   Load power is $P_L = \frac{V_S^2 R_L}{(R_S + R_L)^2}$.

   - If $R_L$ is very small, current is high but the voltage across the load is almost zero, so power is small.
   - If $R_L$ is very large, voltage is high but current is almost zero, so power is again small.
   - The peak is in between, exactly at $R_L = R_S$. Then $P_{max} = \frac{V_S^2}{4R_S}$.

   Why the other options are wrong:

   - (a) $R_L = 0$ is a short circuit; the load voltage is zero, so load power is zero.
   - (c) $R_L = \infty$ is an open circuit; no current flows, so power is zero.
   - (d) Both these extreme cases give zero power, not maximum power.

   **Remember for the exam**

   - Condition (DC): $R_L = R_{th}$.
   - $P_{max} = V_{th}^2 / (4R_{th})$.
   - Efficiency at maximum power transfer = **50%** (half the power is lost in $R_S$).
   - AC case: $Z_L$ = complex conjugate of $Z_{th}$ ($R_L = R_{th}$, $X_L = -X_{th}$).
   - Used in communication circuits (matching); power systems aim for high efficiency instead.

   </details>

9. **In the given circuit, resistors of 10$\Omega$, 20$\Omega$, and 30$\Omega$ are connected in parallel, and a voltage source of 60V is applied across them. What is the equivalent current flowing from the voltage source?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) 8 A  
   (b) 9 A  
   (c) 11 A  
   (d) 12 A

   answer: c — 11 A  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 11 A.** In a parallel circuit every resistor gets the full 60 V, so we find each branch current and add them.

   In a **parallel connection**, all resistors are connected across the same two points, so they share the same voltage. The source current splits among the branches, and by **Kirchhoff's Current Law (KCL)** the total current is the sum of the branch currents.

   Step 1: Branch currents with Ohm's law ($I = V/R$):

   - $I_1 = 60/10 = 6$ A
   - $I_2 = 60/20 = 3$ A
   - $I_3 = 60/30 = 2$ A

   Step 2: Total current $= 6 + 3 + 2 = 11$ A.

   Check with equivalent resistance: $\frac{1}{R_{eq}} = \frac{1}{10} + \frac{1}{20} + \frac{1}{30} = \frac{11}{60}$, so $R_{eq} = 5.45\ \Omega$ and $I = 60 / 5.45 = 11$ A.

   Why the other options are wrong:

   - (a) 8 A, (b) 9 A and (d) 12 A do not match the sum 6 + 3 + 2.

   **Remember for the exam**

   - Parallel: same voltage, currents add; $R_{eq}$ is smaller than the smallest resistor.
   - Series: same current, voltages add; $R_{eq} = R_1 + R_2 + \dots$
   - Two resistors in parallel: $R_{eq} = \frac{R_1 R_2}{R_1 + R_2}$.
   - n equal resistors R in parallel: $R_{eq} = R/n$.

   </details>

10. **Two resistors R1 and R2 are connected in parallel with R1 < R2. Choose all correct answers below. The total resistance of the combination below is: ______.** *[Bangladesh Bank Assistant Maintenance Engineer 04.02.2023 compact it 23 (ET: BIBM)]*  
   (a) less than R1  
   (b) less than R2  
   (c) greater than R2  
   (d) greater than 2*R2

   answer: a — less than R1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) less than R1.** The total resistance of resistors in parallel is always smaller than the smallest resistor in the group. Since R1 < R2, the total is below R1.

   When resistors are in **parallel**, each one gives the current an extra path. More paths make it easier for current to flow, so the combined resistance goes down. For two resistors:

   $R_T = \frac{R_1 R_2}{R_1 + R_2} = R_1 \times \frac{R_2}{R_1 + R_2}$

   The fraction $\frac{R_2}{R_1 + R_2}$ is always less than 1, so $R_T < R_1$. The same argument shows $R_T < R_2$.

   Example: 4 Ω ∥ 12 Ω = 48/16 = 3 Ω, which is less than 4 Ω.

   About the options:

   - (a) **Less than R1** — true, and it is the tightest correct statement.
   - (b) Less than R2 — also true (if it is below R1, it is surely below R2). Since the question says "choose all", (a) and (b) are both correct; if only one is allowed, pick (a).
   - (c) Greater than R2 — wrong; parallel never increases resistance.
   - (d) Greater than 2R2 — wrong for the same reason.

   **Remember for the exam**

   - Parallel total < smallest resistor; series total > largest resistor.
   - Two equal resistors R in parallel give R/2.
   - Adding any extra resistor in parallel always lowers the total.
   - Conductances add in parallel: $G_T = G_1 + G_2$ (G = 1/R, unit siemens).

   </details>

11. **The total charge entering a terminal is given by q=5t\sin 4\mu t\text{ mC}. What is the current at t=0.5\text{ S}?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) 3.142\text{ mA}  
   (খ) 31.42\text{ mA}  
   (গ) 28.37\text{ mA}  
   (ঘ) 8.34\text{ mA}

   answer: খ — 31.42\text{ mA}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 31.42 mA.** Current is the rate of change of charge, $i = dq/dt$. Differentiating and putting t = 0.5 s gives $10\pi \approx 31.42$ mA.

   The question has a typo: "4μt" should be "4πt", so $q = 5t\sin 4\pi t$ mC.

   **Electric current** is how fast charge passes a point: $i = \frac{dq}{dt}$. One ampere is one coulomb per second, so mC per second gives mA.

   Step 1: Differentiate with the product rule, $(uv)' = u'v + uv'$, where $u = 5t$ and $v = \sin 4\pi t$:

   $i = 5\sin 4\pi t + 5t \cdot 4\pi\cos 4\pi t = 5\sin 4\pi t + 20\pi t\cos 4\pi t$ mA

   Step 2: Put t = 0.5 s. Then $4\pi t = 2\pi$, so $\sin 2\pi = 0$ and $\cos 2\pi = 1$:

   $i = 5(0) + 20\pi(0.5)(1) = 10\pi \approx 31.42$ mA

   Why the other options are wrong:

   - (ক) 3.142 mA is π, ten times too small.
   - (গ) 28.37 mA and (ঘ) 8.34 mA come from wrong differentiation or from using degrees instead of radians.

   **Remember for the exam**

   - $i = dq/dt$ and $q = \int i\,dt$.
   - $1\text{ A} = 1\text{ C/s}$; charge of one electron $= 1.602 \times 10^{-19}$ C.
   - Power $p = vi$; energy $w = \int p\,dt$.
   - In calculus problems, angles in sin/cos are always in radians.

   </details>

12. **A certain amount of water is boiled by inserting a current carrying resistor in water. The heat energy required to boil the water is 99kJ. The current taken by the resistor is 5A at 220V. What is the time required to boil water?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) 120\text{s}  
   (খ) 180\text{s}  
   (গ) 90\text{s}  
   (ঘ) 70\text{s}

   answer: গ — 90\text{s}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 90 s.** The heater's power is $P = VI = 220 \times 5 = 1100$ W, and time = energy ÷ power = 99,000 ÷ 1100 = 90 s.

   When current flows through a resistor, electrical energy turns into heat (the **Joule heating effect**). The heat given in time t is $H = VIt$ (also $I^2Rt$ or $\frac{V^2}{R}t$).

   Step 1: Power drawn by the heater: $P = V \times I = 220 \times 5 = 1100$ W (1100 joules every second).

   Step 2: Energy needed: 99 kJ = 99,000 J.

   Step 3: Time: $t = \frac{E}{P} = \frac{99000}{1100} = 90$ s.

   Why the other options are wrong:

   - (ক) 120 s would need only 825 W; (খ) 180 s would need 550 W; (ঘ) 70 s would need about 1414 W. None match 1100 W.

   **Remember for the exam**

   - Joule's law: $H = I^2Rt$ joules.
   - $P = VI = I^2R = V^2/R$.
   - 1 kWh = 3.6 × 10⁶ J = 1 "unit" of electricity.
   - 1 calorie ≈ 4.2 J.

   </details>

13. **Bulbs in street lighting are connected in ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 57 (ET: N/A)]*  
   (ক) Parallel  
   (খ) Series  
   (গ) Series-parallel  
   (ঘ) End to end

   answer: ক — Parallel  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Parallel.** Street lamps are connected in parallel so that every lamp gets the full supply voltage and one failed lamp does not switch off the others.

   In a **series** circuit there is only one path for current. If one lamp burns out, the path breaks and every lamp in the chain goes dark. In a **parallel** circuit each lamp has its own path between the two supply wires, so:

   - each lamp gets the same full supply voltage and glows at its rated brightness,
   - a fault in one lamp does not stop current to the others,
   - lamps can be switched or replaced one at a time.

   Very old street-lighting systems sometimes used series loops, but the standard textbook answer, and modern practice, is parallel.

   Why the other options are wrong:

   - (খ) Series: one fault darkens the whole row, and each lamp gets only part of the voltage.
   - (গ) Series-parallel: not the normal way street lamps are wired.
   - (ঘ) End to end is just another name for series.

   **Remember for the exam**

   - House wiring, street lights and sockets: **parallel**.
   - Decorative (fairy) light strings and fuses with the load: **series**.
   - Parallel: same voltage, currents add; series: same current, voltages add.

   </details>

14. **একটি ঘরে ব্যবহৃত বৈদ্যুতিক যন্ত্রপাতি কিভাবে লাগানো থাকে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) শ্রেণী সংযোগে  
   b) শ্রেণী এবং সমান্তরাল উভয় সংযোগেই  
   c) সমান্তরাল সংযোগে  
   d) T-সংযোগে

   answer: c — সমান্তরাল সংযোগে  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Parallel connection.** Household appliances are connected in parallel, so each one gets the full mains voltage and can be switched on or off on its own.

   In a house, the supply comes on two wires (live and neutral). Every appliance — fan, light, fridge, TV — is connected across these same two wires. This is a **parallel connection**. Its benefits:

   - Every appliance gets the full supply voltage (220 V in Bangladesh), which is the voltage it is designed for.
   - Each appliance draws its own current, so a 40 W lamp and a 1500 W iron can run together.
   - Turning off or a fault in one appliance does not affect the others.

   Why the other options are wrong:

   - (a) Series: voltage would be shared among appliances, and switching one off would switch all off.
   - (b) Both series and parallel: the appliances themselves are not wired in series; only the switch and fuse are in series with each appliance.
   - (d) T-connection: this is a two-port network shape, not a house-wiring method.

   **Remember for the exam**

   - Switch and fuse/circuit breaker are in **series** with the appliance (on the live wire).
   - Appliances are in **parallel** with each other.
   - Total current from the mains = sum of all appliance currents, so too many appliances can overload a circuit.

   </details>

15. **কোন পরিবাহীর তারের ব্যাস দ্বিগুণ এবং দৈর্ঘ্য চারগুণ করা হলে উহার রোধ কত হবে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) অর্ধেক  
   (খ) দ্বিগুণ  
   (গ) চারগুণ  
   (ঘ) একই থাকবে  
   **Ans: গ**

   answer: ঘ — একই থাকবে  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) It stays the same.** Resistance is $R = \rho L / A$. Doubling the diameter makes the area 4 times larger, and making the length 4 times longer cancels that exactly.

   The resistance of a wire depends on:

   - **Length L**: longer wire, more resistance ($R \propto L$).
   - **Cross-sectional area A**: thicker wire, less resistance ($R \propto 1/A$).
   - **Resistivity ρ**: a property of the material (and temperature).

   So $R = \rho \frac{L}{A}$, and for a round wire $A = \frac{\pi d^2}{4}$, so area depends on the **square** of the diameter d.

   Step 1: Diameter doubled: $A_{new} = \frac{\pi (2d)^2}{4} = 4A$.

   Step 2: Length 4 times: $L_{new} = 4L$.

   Step 3: $R_{new} = \rho \frac{4L}{4A} = \rho \frac{L}{A} = R$. No change.

   Why the other options are wrong:

   - (ক) Half and (খ) Double come from treating area as proportional to diameter (not diameter squared).
   - (গ) Four times (the printed key) forgets that area also grows 4 times.

   **Remember for the exam**

   - Diameter ×2 → area ×4 → resistance ÷4.
   - Wire stretched to n times its length (same volume) → R becomes **n²** times.
   - Wire cut into n equal parts → each part has R/n.
   - Resistivity unit: Ω·m; it does not change with length or area.

   </details>

16. **A circuit has two different voltage sources that are connected in a series-opposing form. If the sources are rated at 6V and 9V, what is the total source voltage?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 102 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) 3 V  
   (b) 16 V  
   (c) 7.5 V  
   (d) 8 V

   answer: a — 3 V  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 3 V.** In a series-opposing connection the two sources push current in opposite directions, so their voltages subtract: 9 V − 6 V = 3 V.

   When voltage sources are in series, the total voltage is the **algebraic sum** of their voltages, taking polarity into account.

   - **Series-aiding**: the + of one source connects to the − of the next. Both push current the same way, so voltages add: 9 + 6 = 15 V.
   - **Series-opposing**: like terminals face each other (+ to + or − to −). They push against each other, so voltages subtract: 9 − 6 = 3 V. Current flows in the direction set by the larger (9 V) source.

   Why the other options are wrong:

   - (b) 16 V is not even the aiding sum (that would be 15 V).
   - (c) 7.5 V is the average of 6 and 9, which has no meaning here.
   - (d) 8 V does not come from any correct rule.

   **Remember for the exam**

   - Aiding: $V_T = V_1 + V_2$; opposing: $V_T = |V_1 - V_2|$, polarity of the larger source.
   - Identical cells in series: voltage adds, capacity (Ah) stays the same.
   - Identical cells in parallel: voltage stays the same, current capacity adds.
   - Never connect unequal ideal voltage sources in parallel (KVL is violated).

   </details>

17. **একটি বাল্বে 60W-220V লেখা থাকলে তার রোধ কত ওহম?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. 16.36  
   B. 160.67  
   C. 280.36  
   D. 806.67

   answer: D — 806.67  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. 806.67 Ω.** For a lamp rated 60 W, 220 V, the resistance is $R = V^2 / P = 220^2 / 60 = 806.67\ \Omega$.

   A lamp's rating tells you the power P it uses when the rated voltage V is applied. From $P = VI$ and Ohm's law $V = IR$ we get $P = \frac{V^2}{R}$, so:

   $R = \frac{V^2}{P} = \frac{220 \times 220}{60} = \frac{48400}{60} = 806.67\ \Omega$

   (The rated current is $I = P/V = 60/220 = 0.27$ A.)

   Why the other options are wrong:

   - A. 16.36 is $P^2/V$ ($60^2/220$), a wrong formula.
   - B. 160.67 and C. 280.36 do not come from $V^2/P$.

   **Remember for the exam**

   - $R = V^2 / P$ (from the rating), $I = P / V$.
   - Higher-watt lamp at the same voltage has **lower** resistance (100 W, 220 V → 484 Ω).
   - Two lamps in series: the lower-watt (higher R) lamp glows brighter.
   - Two lamps in parallel: the higher-watt lamp glows brighter.

   </details>

18. **33 (ohm) resistor সার্কিটে 2amp তড়িৎপ্রবাহ চালিত হলে রেজিস্টারের ভোল্টেজ কত?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. 33 V  
   B. 66V  
   C. 80V  
   D. 132V

   answer: B — 66V  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. 66 V.** By Ohm's law, $V = IR = 2 \times 33 = 66$ V.

   **Ohm's law** says the current through a conductor is directly proportional to the voltage across it, at constant temperature: $V = I \times R$.

   Here $I = 2$ A and $R = 33\ \Omega$, so $V = 2 \times 33 = 66$ V.

   Why the other options are wrong:

   - A. 33 V would need only 1 A.
   - C. 80 V and D. 132 V (that would be 4 A) do not match 2 A × 33 Ω.

   **Remember for the exam**

   - $V = IR$, $I = V/R$, $R = V/I$.
   - Power in the resistor: $P = I^2R = 4 \times 33 = 132$ W (a common trap option).
   - Ohm's law does not hold for non-linear devices like diodes and transistors.

   </details>

19. **বর্তনীতে তড়িৎ প্রবাহে সৃষ্টি করে কোনটি?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. প্রোটনের প্রবাহ  
   B. নিউট্রনের প্রবাহ  
   C. ইলেকট্রনের প্রবাহ  
   D. তাপের প্রবাহ

   answer: C — ইলেকট্রনের প্রবাহ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. Flow of electrons.** In a metal wire, electric current is made by free electrons drifting through the conductor.

   In metals the outer electrons are loosely held and move freely; these are **free electrons**. When a voltage is applied, they drift from the negative terminal toward the positive terminal. This movement of charge is electric current. The positive nuclei stay fixed in the metal lattice.

   By convention, **conventional current** is shown flowing from + to −, which is the opposite of the actual electron flow.

   Why the other options are wrong:

   - A. Protons are fixed inside the nucleus; they do not move through a wire.
   - B. Neutrons have no charge, so their movement would not be a current.
   - D. Heat is energy, not charge; it does not create current (current creates heat).

   **Remember for the exam**

   - Current $I = Q/t$; 1 A = 1 C/s.
   - Charge carriers: metals → electrons; electrolytes → positive and negative ions; semiconductors → electrons and holes.
   - Electron charge = $1.6 \times 10^{-19}$ C.

   </details>

20. **১০০ ওয়াটের একটি বৈদ্যুতিক বাতি প্রতিদিন ৭ ঘণ্টা জ্বললে ২০২০ সালের ফেব্রুয়ারী মাসে কত তড়িৎ শক্তি খরচ হবে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. 20.3k Wh  
   B. 203k Wh  
   C. 21.3k Wh  
   D. 290k Wh

   answer: A — 20.3k Wh  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A. 20.3 kWh.** February 2020 had 29 days (2020 is a leap year), so energy = 100 W × 7 h × 29 = 20,300 Wh = 20.3 kWh.

   **Electrical energy** is power multiplied by time: $E = P \times t$. If power is in watts and time in hours, energy comes out in watt-hours (Wh). 1000 Wh = 1 kWh = 1 "unit" on the electricity bill.

   Step 1: Daily energy = 100 W × 7 h = 700 Wh.

   Step 2: 2020 is divisible by 4 (and is not a century year), so it is a leap year and February has **29 days**.

   Step 3: Monthly energy = 700 × 29 = 20,300 Wh = **20.3 kWh**.

   Why the other options are wrong:

   - B. 203 kWh is ten times too large.
   - C. 21.3 kWh does not match any day count (28 days would give 19.6 kWh).
   - D. 290 kWh is far too large.

   **Remember for the exam**

   - 1 kWh = 1 Board of Trade unit = 3.6 × 10⁶ J.
   - Leap year: divisible by 4; century years must be divisible by 400 (2000 yes, 1900 no).
   - Cost = units (kWh) × rate per unit.

   </details>

21. **১০০ ওয়াট ও ২০০ ভোল্ট বিশিষ্ট একটি বাতির রোধ কত?** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (ক) ১০০ ওহম  
   (খ) ২০০ ওহম  
   (গ) ৪০০ ওহম  
   (ঘ) ৫০ ওহম

   answer: গ — ৪০০ ওহম  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 400 Ω.** For a lamp rated 100 W at 200 V, $R = V^2/P = 200^2/100 = 400\ \Omega$.

   The rating on a lamp gives the power it draws at its rated voltage. Since $P = V^2 / R$:

   $R = \frac{V^2}{P} = \frac{200 \times 200}{100} = \frac{40000}{100} = 400\ \Omega$

   The rated current is $I = P/V = 100/200 = 0.5$ A, and $V/I = 200/0.5 = 400\ \Omega$ confirms it.

   Why the other options are wrong:

   - (ক) 100 Ω, (খ) 200 Ω and (ঘ) 50 Ω do not satisfy $V^2/P$; they come from dividing V by P or similar mistakes.

   **Remember for the exam**

   - $R = V^2/P$, $I = P/V$.
   - If the same lamp runs at half voltage, power falls to one quarter (P ∝ V² for fixed R).
   - A lamp's hot-filament resistance is much higher than its cold resistance.

   </details>

22. **A wire resistance is 12 ohms. If it is divided into two parts and the parts are then connected in a parallel combination what will be resistance?** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*  
   A. 3 ohm  
   B. 6 ohm  
   C. 12 ohm  
   D. 24 ohm

   answer: A — 3 ohm  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A. 3 ohm.** Cutting the 12 Ω wire into two equal parts gives two 6 Ω pieces, and 6 Ω in parallel with 6 Ω is 3 Ω.

   Resistance is proportional to length ($R = \rho L/A$). So half the length means half the resistance: each piece is 12/2 = 6 Ω.

   For two resistors in parallel:

   $R_{eq} = \frac{R_1 R_2}{R_1 + R_2} = \frac{6 \times 6}{6 + 6} = \frac{36}{12} = 3\ \Omega$

   (Shortcut: n equal resistors R in parallel give R/n, so 6/2 = 3 Ω.)

   Why the other options are wrong:

   - B. 6 ohm is the resistance of one piece, not the parallel pair.
   - C. 12 ohm is the original series value.
   - D. 24 ohm would need the resistance to increase, which parallel never does.

   **Remember for the exam**

   - Wire of resistance R cut into n equal parts, all joined in parallel: $R_{eq} = R / n^2$ (here 12/4 = 3 Ω).
   - Wire stretched to n times its length: $R_{new} = n^2 R$.
   - Parallel total is always below the smallest branch.

   </details>

23. **The concept of which Superposition theorem is based on-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Reciprocity  
   (b) duality  
   (c) non-linearity  
   (d) linearity

   answer: d — linearity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) linearity.** The Superposition theorem is based on linearity: in a linear circuit, the total response is the sum of the responses to each source acting alone.

   A system is **linear** when it has two properties:

   - **Additivity**: response to (input 1 + input 2) = response 1 + response 2.
   - **Homogeneity (scaling)**: doubling the input doubles the output.

   Superposition uses exactly the additivity property. To apply it, keep one independent source at a time and turn the others off (voltage source → short circuit, current source → open circuit). Find the current or voltage due to each source, then add them with signs.

   Why the other options are wrong:

   - (a) Reciprocity: a separate theorem about swapping the source and the measured response; it is not the basis of superposition.
   - (b) Duality: the pairing of voltage↔current, series↔parallel, L↔C; a different concept.
   - (c) Non-linearity: the theorem fails in non-linear circuits (diodes, transistors).

   **Remember for the exam**

   - Superposition is valid for **current and voltage, not power**.
   - Elements must be linear and bilateral (R, L, C).
   - Dependent sources are never switched off during superposition.
   - Thevenin and Norton theorems also need linear circuits.

   </details>

24. **A load is connected to a network. At the terminal to which the load is connected, R_{\text{th}}=10 and V_{\text{th}}=40\text{V}. The maximum possible power supplied to the load is-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) 160\text{ W}  
   (b) 80\text{ W}  
   (c) 40\text{ W}  
   (d) 1\text{ W}

   answer: c — 40\text{ W}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 40 W.** Maximum power reaches the load when $R_L = R_{th} = 10\ \Omega$, and then $P_{max} = \frac{V_{th}^2}{4R_{th}} = \frac{40^2}{4 \times 10} = 40$ W.

   The **Thevenin equivalent** replaces any linear network, as seen from two terminals, by one voltage source $V_{th}$ in series with one resistor $R_{th}$. By the **Maximum Power Transfer Theorem**, the load takes the most power when $R_L = R_{th}$.

   Step 1: Set $R_L = 10\ \Omega$.

   Step 2: Current $I = \frac{V_{th}}{R_{th} + R_L} = \frac{40}{20} = 2$ A.

   Step 3: Load power $P = I^2 R_L = 2^2 \times 10 = 40$ W.

   Same result from the formula: $\frac{1600}{40} = 40$ W.

   Why the other options are wrong:

   - (a) 160 W is $V_{th}^2/R_{th}$; it forgets the factor 4 in the formula.
   - (b) 80 W is the total power from the source (load + $R_{th}$), not the load share.
   - (d) 1 W has no basis.

   **Remember for the exam**

   - $P_{max} = V_{th}^2 / (4R_{th})$; using Norton: $P_{max} = I_N^2 R_N / 4$.
   - At this point efficiency is 50%: 40 W in the load, 40 W lost in $R_{th}$.

   </details>

25. **A power system is providing 200\text{ V ac at }25\text{ A}. The phase angle between current and voltage is 25^\circ. What is the power consumed by the system?** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. 2113 w  
   b. 4531 w  
   c. 5517 w  
   d. 11831 w

   answer: b — 4531 w  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 4531 W.** Real (active) power in an AC circuit is $P = VI\cos\phi = 200 \times 25 \times \cos 25° \approx 4531$ W.

   In AC circuits, current and voltage may be out of step by a **phase angle φ**. Only the part of the current that is in phase with the voltage does useful work. So:

   - **Apparent power** $S = VI$ (volt-ampere, VA)
   - **Real (active) power** $P = VI\cos\phi$ (watt, W) — the power actually consumed
   - **Reactive power** $Q = VI\sin\phi$ (VAR) — energy that moves back and forth

   $\cos\phi$ is called the **power factor**.

   Step 1: $S = 200 \times 25 = 5000$ VA.

   Step 2: $\cos 25° = 0.9063$.

   Step 3: $P = 5000 \times 0.9063 = 4531.5 \approx 4531$ W.

   Why the other options are wrong:

   - (a) 2113 W is $VI\sin 25°$ ($5000 \times 0.4226$), the reactive power in VAR, not watts.
   - (c) 5517 W is $VI/\cos 25°$, a wrong formula.
   - (d) 11831 W is far above the apparent power, which is impossible.

   **Remember for the exam**

   - $S^2 = P^2 + Q^2$ (power triangle).
   - Power factor = cos φ = P/S = R/Z; ranges from 0 to 1.
   - Pure resistor: φ = 0°, pf = 1; pure L or C: φ = 90°, P = 0.
   - Three-phase: $P = \sqrt{3} V_L I_L \cos\phi$.

   </details>

### Transistors, Op-Amps & Amplifier Circuits (23)

1. **What are the correct names of the three terminal connections over a Bipolar Junction Transistor?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) Anode, Cathode, Gate  
   (b) Source, Drain, Gate  
   (c) Emitter, Base, Collector  
   (d) Positive, Negative, Neutral

   answer: c — Emitter, Base, Collector  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Emitter, Base, Collector.** A Bipolar Junction Transistor (BJT) has three terminals named emitter, base and collector.

   A **BJT** is a three-layer semiconductor device (NPN or PNP) with two p-n junctions. It is called "bipolar" because both electrons and holes carry the current. Each layer has its own terminal:

   - **Emitter (E)**: sends (emits) charge carriers into the base. It is the most heavily doped region.
   - **Base (B)**: the thin, lightly doped middle layer. A small base current controls the large collector current.
   - **Collector (C)**: collects the carriers coming through the base. It is the largest region.

   ![Construction of an NPN BJT showing n-type emitter, p-type base and n-type collector with the two junctions](images/electrical-and-electronics-bjt-npn-construction.png)
   *Figure: Layers and terminals of an NPN BJT. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - (a) Anode, Cathode, Gate: terminals of an SCR (thyristor); a diode has only anode and cathode.
   - (b) Source, Drain, Gate: terminals of a FET (JFET or MOSFET).
   - (d) Positive, Negative, Neutral: names used for power supply wiring, not transistors.

   **Remember for the exam**

   | Device | Terminals | Controlled by |
   |---|---|---|
   | BJT | Emitter, Base, Collector | Current (base current) |
   | FET / MOSFET | Source, Gate, Drain | Voltage (gate voltage) |
   | SCR | Anode, Cathode, Gate | Gate pulse |
   | Diode | Anode, Cathode | — |

   - Current relation: $I_E = I_B + I_C$.
   - Symbol arrow is on the emitter: points out for NPN, in for PNP.

   </details>

2. **The relation between a, B in the transistor is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) $\beta = \alpha/(1 + \alpha)$  
   (b) $\beta = 1 - \alpha$  
   (c) $\alpha = \beta^2$  
   (d) $\beta = a/(1 - \alpha)$

   answer: d — $\beta = a/(1 - \alpha)$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) $\beta = \alpha/(1 - \alpha)$.** This follows directly from the definitions of α and β and the fact that $I_E = I_B + I_C$.

   Two current gains describe a BJT:

   - **α (alpha)**: common-base current gain, $\alpha = I_C / I_E$. It is slightly less than 1 (typically 0.95–0.995).
   - **β (beta)**: common-emitter current gain, $\beta = I_C / I_B$. It is large (typically 20–500).

   Derivation:

   Step 1: $I_E = I_B + I_C$, so $I_B = I_E - I_C$.

   Step 2: $\beta = \frac{I_C}{I_B} = \frac{I_C}{I_E - I_C}$.

   Step 3: Divide top and bottom by $I_E$: $\beta = \frac{\alpha}{1 - \alpha}$.

   Example: α = 0.98 gives β = 0.98/0.02 = 49. As α gets closer to 1, β grows very large.

   Why the other options are wrong:

   - (a) $\alpha/(1+\alpha)$ would always be below 0.5, but β is large.
   - (b) $1 - \alpha$ would be a tiny number (about 0.02).
   - (c) $\alpha = \beta^2$ would make α huge, but α is below 1.

   **Remember for the exam**

   - $\beta = \frac{\alpha}{1-\alpha}$ and $\alpha = \frac{\beta}{1+\beta}$.
   - $\gamma$ (common-collector current gain) $= I_E/I_B = \beta + 1 = \frac{1}{1-\alpha}$.
   - CB: current gain α < 1; CE: β (high); CC: β + 1 (highest).

   </details>

3. **What gate voltage needs to be applied to Enhancement-type N-channel MOSFET?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) + VDD  
   (b) −VDD  
   (c) 0  
   (d) None of the above

   answer: a — + VDD  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) +VDD.** An enhancement-type N-channel MOSFET is normally OFF and turns ON only when a positive gate-to-source voltage, larger than its threshold voltage, is applied.

   A **MOSFET** (Metal-Oxide-Semiconductor Field-Effect Transistor) controls drain current with the gate voltage. In the **enhancement type**, no channel exists when the gate voltage is zero — the device is "normally off".

   For an **N-channel** enhancement MOSFET built on a p-type body:

   - A **positive** gate voltage pushes holes away and pulls electrons to the surface under the gate.
   - When $V_{GS}$ rises above the **threshold voltage** $V_{TH}$ (often 1–4 V), these electrons form an n-type channel and current flows from drain to source.
   - In digital circuits (like CMOS) the gate is simply driven to +VDD to turn it fully ON.

   Why the other options are wrong:

   - (b) −VDD: a negative gate voltage repels electrons, so no channel forms; the device stays OFF. (Negative gate voltage is what a P-channel enhancement MOSFET needs.)
   - (c) 0 V: at $V_{GS} = 0$ the enhancement MOSFET is OFF by definition.
   - (d) None of the above: wrong, because (a) is correct.

   **Remember for the exam**

   | MOSFET type | At $V_{GS} = 0$ | To turn ON |
   |---|---|---|
   | N-channel enhancement | OFF | $V_{GS} > +V_{TH}$ |
   | P-channel enhancement | OFF | $V_{GS} < -V_{TH}$ |
   | N-channel depletion | ON | negative $V_{GS}$ turns it off |

   - MOSFET gate is insulated by SiO₂, so input impedance is extremely high.
   - MOSFET is a voltage-controlled device.

   </details>

4. **What is the value of maximum efficiency of a transformer coupled class-A power amplifier?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) 25%  
   (b) 30%  
   (c) 50%  
   (d) 78%

   answer: c — 50%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) 50%.** The maximum theoretical efficiency of a transformer-coupled class A power amplifier is 50%, double the 25% of a series-fed (resistive load) class A amplifier.

   **Efficiency** of a power amplifier is the AC power delivered to the load divided by the DC power taken from the supply. A **class A** amplifier keeps the transistor conducting for the full 360° of the input cycle, so it always draws a large DC bias current. This makes it low in distortion but wasteful.

   - In a **series-fed (directly coupled)** class A stage, the DC bias current also flows through the load resistor and wastes power there. Maximum efficiency is only **25%**.
   - In a **transformer-coupled** class A stage, the load is connected through a transformer. The primary winding has almost no DC resistance, so no DC power is wasted in the load, and the collector voltage can swing up to 2 × $V_{CC}$. This raises the maximum to **50%**.

   In real circuits the efficiency is lower (often below 40%) because of transformer and transistor losses.

   Why the other options are wrong:

   - (a) 25%: this is the limit of the series-fed (resistive load) class A amplifier.
   - (b) 30%: a typical practical value, not the theoretical maximum.
   - (d) 78%: this is the maximum for a class B push-pull amplifier (π/4 = 78.5%).

   **Remember for the exam**

   | Class | Conduction angle | Max efficiency |
   |---|---|---|
   | A (series-fed) | 360° | 25% |
   | A (transformer-coupled) | 360° | 50% |
   | B (push-pull) | 180° | 78.5% |
   | AB | 180°–360° | between A and B |
   | C | less than 180° | above 90% (RF use) |

   - Class B push-pull suffers crossover distortion; class AB removes it.

   </details>

5. **আদর্শ ভোল্টেজ উৎসের অভ্যন্তরীণ রোধ কত?** *[Rural Power Company Limited (RPCL) Sub Assistant Engineer; Date: 25 April, 2025 Exam Taker: BUET; Total: MCQ:50 [bitbox it book 48]]*
   ক. অসীম
   খ. অতি ক্ষুদ্র
   গ. শূন্য
   ঘ. অনেক বড়

   answer: গ — শূন্য  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Zero.** An ideal voltage source has zero internal resistance, so its terminal voltage stays the same no matter how much current the load draws.

   A real source (like a battery) has some **internal resistance** $r$. When it supplies current $I$, part of the voltage is lost inside it, so the terminal voltage is $V = E - Ir$. The more current drawn, the more the voltage drops.

   An **ideal voltage source** is a model with $r = 0$. Then $V = E$ for every load current, so the voltage is perfectly constant. A good real voltage source tries to have internal resistance as small as possible.

   Why the other options are wrong:

   - (ক) Infinite: this is the internal resistance of an ideal **current** source, connected in parallel with it.
   - (খ) Very small: true for a good practical voltage source, but an ideal one has exactly zero.
   - (ঘ) Very large: a large series resistance would make the voltage drop heavily with load — the opposite of a voltage source.

   **Remember for the exam**

   | Source | Internal resistance | Keeps constant |
   |---|---|---|
   | Ideal voltage source | 0 (in series) | Voltage |
   | Ideal current source | ∞ (in parallel) | Current |

   - In superposition/Thevenin: turn off a voltage source → short circuit; a current source → open circuit.
   - Source conversion: $V = I \times R$ with the same R moved from series to parallel.

   </details>

6. **Which configuration of Bipolar Junction Transistor is known as voltage follower?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) Common collector  
   (খ) Common base  
   (গ) Common emitter  
   (ঘ) None of them

   answer: ক — Common collector  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Common collector.** In the common collector configuration the output (emitter voltage) follows the input (base voltage) with a voltage gain of about 1, so it is called an emitter follower or voltage follower.

   In a **common collector (CC)** circuit, the input goes to the base, the output is taken from the emitter, and the collector is common to both (connected to the supply, which is AC ground). The emitter voltage is always about 0.7 V below the base voltage. So when the base voltage rises or falls, the emitter voltage rises or falls by the same amount — it "follows" the input.

   Because of this:

   - voltage gain ≈ 1 (slightly less),
   - no phase shift (0°),
   - high input impedance and low output impedance, so it is used as a **buffer** (impedance matching stage).

   Why the other options are wrong:

   - (খ) Common base: high voltage gain, current gain α < 1, low input impedance; not a follower.
   - (গ) Common emitter: high voltage gain with a 180° phase shift; the output is inverted, not following.
   - (ঘ) None of them: wrong, because common collector is the voltage follower.

   **Remember for the exam**

   | Configuration | Voltage gain | Current gain | Phase shift | Input Z | Output Z |
   |---|---|---|---|---|---|
   | Common Base | High | α (< 1) | 0° | Low | High |
   | Common Emitter | High | β (high) | 180° | Medium | Medium |
   | Common Collector | ≈ 1 | β + 1 (high) | 0° | High | Low |

   - CE is the most widely used amplifier configuration.
   - Op-amp voltage follower: output tied to the inverting input, gain = 1.

   </details>

7. **নন-ইনভারটিং অপারেশনাল অ্যাম্প্লিফায়ারের ইনপুট রেজিস্টেন্স ১০ কিলো ওহম এবং ফিডব্যাক রেজিস্টেন্স ২০ কিলো ওহম হলে ক্লোজড-লুপ গেইন কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) ১  
   (খ) ২  
   (গ) ৩  
   (ঘ) ৪  
   **Ans: গ**

   answer: গ — ৩  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 3.** The closed-loop gain of a non-inverting op-amp is $A_v = 1 + \frac{R_f}{R_{in}} = 1 + \frac{20\text{ k}\Omega}{10\text{ k}\Omega} = 3$.

   An **operational amplifier (op-amp)** is a high-gain amplifier with two inputs: inverting (−) and non-inverting (+). In the **non-inverting amplifier**, the signal goes to the + input. A feedback resistor $R_f$ connects the output to the − input, and a resistor $R_{in}$ (often called $R_1$) connects the − input to ground.

   ![Non-inverting op-amp: Vin at the plus input, R1 from the minus input to ground, R2 from output back to the minus input](images/electrical-and-electronics-non-inverting-op-amp.svg)
   *Figure: Non-inverting amplifier (here R2 is the feedback resistor Rf and R1 is Rin). Source: Wikimedia Commons.*

   With negative feedback, the − input is held at the same voltage as the + input (the "virtual short"), so $V_- = V_{in}$. The divider gives $V_- = V_{out}\frac{R_{in}}{R_{in}+R_f}$. Solving:

   $A_v = \frac{V_{out}}{V_{in}} = 1 + \frac{R_f}{R_{in}} = 1 + \frac{20}{10} = 3$

   Why the other options are wrong:

   - (ক) 1: this is the gain of a voltage follower ($R_f = 0$).
   - (খ) 2: this is just $R_f/R_{in}$, the size of the **inverting** amplifier's gain (−2).
   - (ঘ) 4: does not follow from either formula.

   **Remember for the exam**

   - Non-inverting: $A_v = 1 + R_f/R_{in}$, output in phase, gain ≥ 1.
   - Inverting: $A_v = -R_f/R_{in}$, output 180° out of phase.
   - Voltage follower: gain = 1, very high input impedance (buffer).
   - Ideal op-amp: infinite gain, infinite input impedance, zero output impedance.

   </details>

8. **জাংশন ফিল্ড ইফেক্ট ট্রানজিস্টর- কারেন্ট নিয়ন্ত্রিত** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: The statement is false — a JFET (Junction Field-Effect Transistor) is a voltage-controlled device, not current-controlled.** Its drain current is controlled by the gate-to-source voltage, and the gate draws almost no current.

   A **JFET** has a channel of n-type (or p-type) semiconductor between the **source** and the **drain**. The **gate** is a p-n junction formed on the side of this channel. In normal use the gate junction is **reverse-biased**:

   - A reverse-biased junction passes almost no current, so the gate current is nearly zero and the input impedance is very high.
   - Making $V_{GS}$ more negative (for an n-channel JFET) widens the depletion region, squeezes the channel and reduces the drain current $I_D$.
   - At the **pinch-off voltage** $V_P$ (also called $V_{GS(off)}$) the channel closes and $I_D$ drops to zero.

   So it is the gate **voltage**, not a gate current, that controls the output current. This is why every FET is called a voltage-controlled device. A BJT, by contrast, is current-controlled: a small base current controls the collector current.

   **Remember for the exam**

   | Feature | BJT | JFET / MOSFET |
   |---|---|---|
   | Controlled by | Current ($I_B$) | Voltage ($V_{GS}$) |
   | Carriers | Both (bipolar) | One type (unipolar) |
   | Input impedance | Low to medium | Very high |
   | Terminals | E, B, C | S, G, D |

   - Shockley equation: $I_D = I_{DSS}\left(1 - \frac{V_{GS}}{V_P}\right)^2$.
   - $I_{DSS}$ is the maximum drain current, at $V_{GS} = 0$.

   </details>

9. **বাইপোলার জংশন ট্রানজিস্টরের-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) মাঝের লেয়ারটি সর্বদা N টাইপ  
   (খ) ইমিটার লেয়ার সবচেয়ে বেশি প্রশস্ত  
   (গ) বেস লেয়ারের ডোপিং ঘনত্ব সবচেয়ে বেশি  
   (ঘ) কালেক্টর লেয়ার সবচেয়ে বেশি প্রশস্ত

   answer: ঘ — কালেক্টর লেয়ার সবচেয়ে বেশি প্রশস্ত  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) The collector layer is the widest.** In a BJT the collector is made the largest region because it must collect almost all the carriers and get rid of the most heat.

   A BJT has three regions, and each is built differently for its job:

   - **Emitter**: medium size, **most heavily doped**, so it can inject many carriers into the base.
   - **Base**: **thinnest** and **most lightly doped**, so very few carriers recombine there and almost all pass on to the collector.
   - **Collector**: **widest (largest)**, moderately doped. Most power is dissipated at the collector-base junction, so a large area helps remove heat.

   ![NPN BJT layers: n-type emitter, thin p-type base, n-type collector](images/electrical-and-electronics-bjt-npn-construction.png)
   *Figure: The three regions of an NPN BJT. Source: GeeksforGeeks.*

   Why the other options are wrong:

   - (ক) The middle layer is always N-type: false. It is N-type only in a PNP transistor; in an NPN transistor the base is P-type.
   - (খ) The emitter is the widest: false. The emitter is the most heavily doped, but the collector is the widest.
   - (গ) The base has the highest doping: false. The base is the most lightly doped; the emitter has the highest doping.

   **Remember for the exam**

   | Region | Doping | Width |
   |---|---|---|
   | Emitter | Heaviest | Medium |
   | Base | Lightest | Thinnest |
   | Collector | Moderate | Widest |

   - Active region: emitter-base junction forward-biased, collector-base junction reverse-biased.
   - $I_E = I_B + I_C$; $I_B$ is only a few percent of $I_E$.
   - Emitter and collector are not interchangeable, because their doping and size differ.

   </details>

10. **জংশন ফিল্ড ইফেক্ট ট্রানজিস্টর-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   **Ans:** কারেন্ট নিয়ন্ত্রিত

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: voltage controlled.** In a JFET (Junction Field Effect Transistor), the voltage between gate and source ($V_{GS}$) controls the drain current. The gate draws almost no current.

   A JFET has a *channel* (a narrow path of n-type or p-type semiconductor) between the **source** and the **drain**. The **gate** forms a p-n junction with this channel. In normal use, this gate junction is kept **reverse biased**. A reverse-biased junction lets almost no current through, so the gate current is nearly zero.

   When you make $V_{GS}$ more negative (for an n-channel JFET), the *depletion region* (a zone with no free charge carriers) grows into the channel. The channel becomes narrower, so less drain current flows. So a **voltage** controls the current. That is why a JFET is called a voltage-controlled device.

   The printed key "current controlled" is wrong. "Current controlled" describes the BJT, where a small base current controls a larger collector current.

   **Remember for the exam**

   | Device | Controlled by | Input impedance |
   |---|---|---|
   | BJT | base current ($I_B$) | low to medium |
   | JFET | gate-source voltage ($V_{GS}$) | very high (reverse-biased gate) |
   | MOSFET | gate-source voltage ($V_{GS}$) | extremely high (insulated gate) |

   - JFET is a **unipolar** device: only one type of carrier (electrons in n-channel) carries current. BJT is **bipolar**.
   - The $V_{GS}$ at which drain current becomes zero is called the **pinch-off voltage** ($V_P$) or cut-off voltage.
   - $I_{DSS}$ is the maximum drain current, when $V_{GS} = 0$.
   - A JFET is a **depletion-mode** device: it is ON at $V_{GS} = 0$.

   </details>

11. **ইমিটার ফলোয়ার ব্যবহারের প্রধান উদ্দেশ্য কি?-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*  
   **Ans:** কারেন্ট গেইন

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: impedance matching (buffering).** The main purpose of an emitter follower is to connect a high-impedance source to a low-impedance load without loading the source. It has very high input impedance and very low output impedance.

   An **emitter follower** is the common collector (CC) BJT amplifier. The input goes to the base and the output is taken from the emitter. The emitter voltage stays about 0.7 V below the base voltage, so it "follows" the input. This means its **voltage gain is about 1** — it does not make the voltage bigger.

   So why use it? *Impedance* is the opposition a circuit offers to current. A source with high output impedance cannot drive a low-resistance load directly; the voltage would drop. The emitter follower sits in between as a **buffer**:

   - Its **input impedance is very high**, so it draws very little current from the source.
   - Its **output impedance is very low**, so it can drive a heavy load.

   It does give a large **current gain** (about $\beta + 1$), which is how it can feed the load. But that current gain is a side effect of the impedance change. Standard references list impedance matching / buffering as the main use. The printed answer "current gain" is therefore only partly right.

   ![Common collector (emitter follower) amplifier: input at the base through C_in, output taken from the emitter resistor R_L through C_out, collector tied to Vcc](images/electrical-and-electronics-common-collector-amplifier.webp)
   *Figure: Common collector (emitter follower) amplifier circuit. Source: GeeksforGeeks.*

   **Remember for the exam**

   | Configuration | Voltage gain | Current gain | Input Z | Output Z | Main use |
   |---|---|---|---|---|---|
   | Common Emitter (CE) | high | high | medium | medium | general amplifier |
   | Common Base (CB) | high | about 1 (α) | very low | very high | high-frequency amplifier |
   | Common Collector (CC) | about 1 | high (β+1) | very high | very low | buffer, impedance matching |

   - CC = emitter follower; its phase shift is 0°. CE gives 180° phase shift.

   </details>

12. **ট্রানজিস্টরের সার্কিট সঠিকভাবে বায়াসিং করা না হলে-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*  
   **Ans:** আউটপুট সিগন্যাল বিকৃত হতে পারে

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: the output signal can be distorted.** Wrong biasing places the operating point near cut-off or saturation, so part of the signal gets clipped.

   *Biasing* means applying fixed DC voltages to a transistor so that it sits at a steady working point before any signal arrives. This working point is called the **Q-point** (quiescent point). It is written as $(V_{CE}, I_C)$ and lies on the **DC load line**.

   For a transistor to work as a linear amplifier, the Q-point must be in the **active region**, ideally near the middle of the load line. Then the AC input signal can swing the current up and down equally without leaving the active region.

   If the bias is wrong:

   - **Q-point too close to cut-off:** on one half of the input cycle, the transistor turns fully OFF. That part of the output wave is cut flat.
   - **Q-point too close to saturation:** on the other half, the transistor turns fully ON. That part is cut flat too.

   In both cases the output is no longer a faithful, enlarged copy of the input. This change in shape is called **distortion** (clipping).

   **Remember for the exam**

   | Region | B-E junction | B-C junction | Use |
   |---|---|---|---|
   | Active | forward | reverse | amplifier |
   | Saturation | forward | forward | switch ON |
   | Cut-off | reverse | reverse | switch OFF |

   - Best Q-point for a class A amplifier: the **middle of the DC load line**.
   - Voltage divider bias is the most stable common biasing method.
   - **Thermal runaway**: rising temperature raises collector current, which heats the transistor more; good bias design prevents it.

   </details>

13. **Which of the following amplifier is used in a digital to analog coverter circuit?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 48 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (ক) Non-inverting amplifier  
   (খ) Summer circuit  
   (গ) Voltage follower circuit  
   (ঘ) Difference amplifier circuit

   answer: খ — Summer circuit  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Summer circuit.** A DAC (Digital-to-Analog Converter) adds the weighted value of each input bit. The op-amp circuit that adds several inputs is the summing amplifier (summer).

   A digital number like 1011 means $1\times8 + 0\times4 + 1\times2 + 1\times1$. To turn it into a voltage, a DAC gives each bit a "weight" (a power of 2) and then **adds** all the weighted parts.

   In a **binary-weighted resistor DAC**, each bit drives a resistor connected to the inverting input of an op-amp. The resistors are $R$, $2R$, $4R$, $8R$… so the most significant bit sends the largest current. The op-amp with a feedback resistor $R_f$ adds these currents and gives:

   $$V_{out} = -R_f\left(\frac{V_1}{R_1} + \frac{V_2}{R_2} + \dots\right)$$

   That is exactly the formula of an **inverting summing amplifier**. The R-2R ladder DAC also feeds a summing point at the op-amp.

   Why the others are wrong:

   - **Non-inverting amplifier:** amplifies one input; it does not add several inputs.
   - **Voltage follower:** gain of 1, used only as a buffer.
   - **Difference amplifier:** gives the difference of two inputs, not a weighted sum of many.

   **Remember for the exam**

   | Op-amp circuit | Output |
   |---|---|
   | Inverting amplifier | $-\frac{R_f}{R_{in}}V_{in}$ |
   | Non-inverting amplifier | $(1+\frac{R_f}{R_1})V_{in}$ |
   | Voltage follower | $V_{in}$ (gain 1) |
   | Summing amplifier | weighted sum of inputs → used in DAC, audio mixer |
   | Difference amplifier | $V_2 - V_1$ (scaled) |
   | Integrator | ramp from step; triangle from square |
   | Differentiator | spikes from square wave |

   - Two DAC types: **binary-weighted resistor** (needs many resistor values) and **R-2R ladder** (needs only two values, more practical).

   </details>

14. **When a step signal input is applying to an-amp integrator, the output will be-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) A ramp  
   (খ) A sinusoidal wave  
   (গ) A Rectangular Wave  
   (ঘ) A triangular wave with bc bias

   answer: ক — A ramp  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) A ramp.** An op-amp integrator gives an output that is the time integral of the input. The integral of a constant (step) voltage is a straight line that grows with time — a ramp.

   An **op-amp integrator** is an inverting amplifier in which the feedback resistor is replaced by a capacitor $C_F$. Its output is:

   $$V_{out} = -\frac{1}{R_1 C_F}\int_0^t V_{in}\,dt$$

   A **step input** means the input jumps suddenly to a fixed value $V$ and stays there. A constant current $V/R_1$ then flows into the capacitor. A capacitor charged by a constant current has a voltage that rises at a constant rate. So:

   $$V_{out} = -\frac{V}{R_1 C_F}\,t$$

   This is a straight line with slope $-V/(R_1C_F)$ — a **ramp** (negative-going, because the circuit inverts). In a real circuit the ramp keeps going until the op-amp hits its supply limit (saturation).

   ![Op-amp integrator: input through resistor R1 to the inverting input, capacitor CF from output back to the inverting input, non-inverting input grounded](images/electrical-and-electronics-op-amp-integrator-circuit.png)
   *Figure: Op-amp integrator circuit. Source: Wikimedia Commons.*

   Why the others are wrong:

   - **Sinusoidal wave:** you get a sine (cosine) out only when you put a sine in.
   - **Rectangular wave:** integrating never produces sudden jumps.
   - **Triangular wave:** this comes from a **square wave** input, not a single step.

   **Remember for the exam**

   | Input | Integrator output | Differentiator output |
   |---|---|---|
   | Step (DC) | ramp | spike (impulse) |
   | Square wave | triangular wave | spikes |
   | Sine wave | cosine (90° shifted) | cosine (90° shifted) |
   | Ramp | parabola | step |

   - A practical integrator puts a large resistor in parallel with $C_F$ to stop DC drift.
   - An integrator acts like a **low-pass filter**; a differentiator acts like a **high-pass filter**.

   </details>

15. **Generally, the gain of a transistor amplifier falls at high frequency due to the** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 47 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Internal capacitance of the device  
   (খ) coupling capacitor at the input  
   (গ) Skin effect  
   (ঘ) coupling capacitor at the output

   answer: ক — Internal capacitance of the device  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Internal capacitance of the device.** At high frequency, the tiny junction capacitances inside the transistor pass the signal away, so gain falls.

   Every BJT has small built-in capacitances across its junctions: between base and emitter ($C_{be}$) and between base and collector ($C_{bc}$). They are only a few picofarads. The reactance of a capacitor is $X_C = \frac{1}{2\pi fC}$, so at low frequency these capacitors act like open circuits and do nothing.

   As frequency rises, $X_C$ becomes small. These capacitors start to behave like short paths that send part of the signal to ground instead of into the transistor. The base-collector capacitance is made even worse by the **Miller effect**: in an inverting amplifier, it appears at the input multiplied by $(1 + A_v)$, where $A_v$ is the voltage gain. This big input capacitance and the source resistance form a low-pass RC filter, so gain rolls off.

   Why the others are wrong:

   - **Coupling capacitor at input/output:** these are large external capacitors. They cause gain to fall at **low** frequency, not high frequency.
   - **Skin effect:** current crowding to a conductor's surface; it matters for wires at very high RF, not for amplifier gain roll-off.

   **Remember for the exam**

   | Frequency range | What reduces gain |
   |---|---|
   | Low frequency | coupling and bypass (emitter) capacitors |
   | Mid band | nothing — gain is flat (capacitors ignored) |
   | High frequency | internal junction capacitances + stray wiring capacitance, Miller effect |

   - **Bandwidth** = upper cut-off frequency − lower cut-off frequency (the −3 dB points).
   - Miller capacitance: $C_M = C_{bc}(1 + A_v)$.

   </details>

16. **n-p-n ট্রানজিস্টরে 'P' অংশটি কী?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. নিঃসরক  
   B. সংগ্রাহক  
   C. ভিত্তি  
   D. বিাবর্ধক

   answer: C — ভিত্তি  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C (base).** In an n-p-n transistor, the thin middle p-layer is the base.

   A BJT (Bipolar Junction Transistor) is made of three doped semiconductor layers. In an **n-p-n** transistor, a thin p-type layer sits between two n-type layers:

   - **Emitter** (option A) — one outer n-layer. It is heavily doped and emits charge carriers (electrons in npn).
   - **Base** (option C) — the middle p-layer. It is very thin and lightly doped, so most electrons pass through it.
   - **Collector** (option B) — the other outer n-layer. It is moderately doped and the largest region, because it must collect carriers and get rid of heat.

   So the "P" part of n-p-n is the **base**. In a p-n-p transistor it is the opposite: the middle n-layer is the base.

   ![NPN transistor structure: n-type emitter, thin p-type base in the middle, n-type collector, with its circuit symbol](images/electrical-and-electronics-npn-bjt-structure.svg)
   *Figure: NPN BJT structure and symbol. Source: Wikimedia Commons.*

   Option D (amplifier) is a use of the transistor, not one of its regions.

   **Remember for the exam**

   | Region | Doping | Width |
   |---|---|---|
   | Emitter | heaviest | medium |
   | Base | lightest | thinnest |
   | Collector | moderate | widest |

   - In the symbol, the **arrow is on the emitter**. NPN: arrow points **out** ("Not Pointing iN"). PNP: arrow points **in**.
   - In npn, the main carriers are **electrons**; in pnp, **holes**.
   - $I_E = I_B + I_C$.

   </details>

17. **Active region এ BJT এর base-emitter and base collector কোন bias এ থাকে?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Forward - Reverse  
   b) Reverse - Forward  
   c) Forward -Forward  
   d) Reverse -Reverse

   answer: a — Forward - Reverse  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Forward - Reverse.** In the active region, the base-emitter junction is forward biased and the base-collector junction is reverse biased.

   A BJT has two p-n junctions. *Forward bias* means the junction is pushed to conduct; *reverse bias* means it is pushed to block. Which way each junction is biased decides the transistor's operating region.

   In the **active region**:

   - The **base-emitter (B-E)** junction is **forward biased** (about 0.7 V for silicon). So the emitter sends many carriers into the base.
   - The **base-collector (B-C)** junction is **reverse biased**. Its strong electric field sweeps those carriers across into the collector.

   Because the base is thin, most carriers reach the collector. Then the collector current is $I_C = \beta I_B$ — a small base current controls a big collector current. That is why the active region is used for **amplification**.

   Why the others are wrong:

   - **Reverse - Forward:** this is the *reverse active* (inverse) mode; gain is very poor.
   - **Forward - Forward:** both junctions conduct — **saturation**, transistor fully ON (closed switch).
   - **Reverse - Reverse:** both junctions block — **cut-off**, transistor OFF (open switch).

   **Remember for the exam**

   | Mode | B-E | B-C | Use |
   |---|---|---|---|
   | Active | Forward | Reverse | amplifier |
   | Saturation | Forward | Forward | switch ON |
   | Cut-off | Reverse | Reverse | switch OFF |
   | Reverse active | Reverse | Forward | rarely used |

   - In a digital switch, a transistor moves between **cut-off** and **saturation**.
   - In saturation, $V_{CE(sat)} \approx 0.2$ V.

   </details>

18. **For an n-channel enhancement type MOSFET, if the source is connected at a higher potential than that of the bulk (i.e. V_{SB} > 0), the threshold voltage V_T of the MOSFET will-** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Remain unchanged  
   b) decrease  
   c) Change polarity  
   d) increase

   answer: d — increase  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) increase.** When the source is at a higher potential than the body ($V_{SB} > 0$), the threshold voltage of an n-channel MOSFET goes up. This is called the **body effect**.

   The **threshold voltage** ($V_T$) is the minimum gate-source voltage needed to form a conducting channel between source and drain. The **body** (also called the bulk or substrate) is the p-type base on which an n-channel MOSFET is built. It acts like a second, "back" gate.

   If $V_{SB} > 0$, the source-body p-n junction becomes more **reverse biased**. The *depletion region* (a layer with no free carriers, only fixed negative charge) under the channel gets wider. This extra negative charge must be balanced by the gate before a channel can form, so the gate needs a larger voltage. The threshold voltage therefore increases:

   $$V_T = V_{T0} + \gamma\left(\sqrt{2\phi_F + V_{SB}} - \sqrt{2\phi_F}\right)$$

   Here $V_{T0}$ is the threshold at $V_{SB} = 0$, $\gamma$ is the body-effect coefficient (positive), and $\phi_F$ is the Fermi potential. With $V_{SB} > 0$, the bracket is positive, so $V_T > V_{T0}$.

   Why the others are wrong:

   - **Remain unchanged:** true only when source and body are tied together ($V_{SB} = 0$).
   - **Decrease / change polarity:** a reverse-biased body never lowers $V_T$ of an nMOS this way, and it does not flip its sign.

   **Remember for the exam**

   - Body effect = change of $V_T$ due to $V_{SB}$. It is also called the **substrate bias effect** or back-gate effect.
   - $\gamma$ grows with substrate doping ($N_A$) and oxide thickness ($t_{ox}$).
   - In stacked transistors of a CMOS gate, upper transistors suffer body effect and switch more slowly.
   - An enhancement MOSFET is OFF at $V_{GS} = 0$; a depletion MOSFET is ON at $V_{GS} = 0$.

   </details>

19. **Op-amp এর ক্ষেত্রে কোনটি সত্য?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Large input impedance  
   b) Large output impedance  
   c) Small input impedance  
   d) All of these

   answer: a — Large input impedance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Large input impedance.** An op-amp has a very large (ideally infinite) input impedance, so its inputs draw almost no current.

   An **op-amp** (operational amplifier) is a high-gain differential amplifier. It amplifies the difference between its two inputs: the non-inverting input (+) and the inverting input (−).

   *Input impedance* is how much the input opposes current. A large input impedance means the op-amp barely loads the circuit feeding it. Real op-amps have input impedance of about 1 MΩ (BJT input) to over $10^{12}$ Ω (FET input). Ideally it is infinite.

   *Output impedance* is the internal resistance seen at the output. An op-amp's output impedance is **small** (ideally zero), so the output voltage does not drop when a load is connected.

   Why the others are wrong:

   - **b) Large output impedance:** false — output impedance is small, ideally zero.
   - **c) Small input impedance:** false — input impedance is large.
   - **d) All of these:** b and c are false, and a and c contradict each other.

   **Remember for the exam — ideal op-amp**

   | Property | Ideal value |
   |---|---|
   | Open-loop voltage gain | infinite |
   | Input impedance | infinite |
   | Output impedance | zero |
   | Bandwidth | infinite |
   | CMRR | infinite |
   | Slew rate | infinite |
   | Offset voltage | zero |

   - **Virtual short**: with negative feedback, $V_+ \approx V_-$.
   - Input current is about zero because input impedance is infinite.
   - The popular IC **741** is a general-purpose op-amp.

   </details>

20. **With zero volts on both inputs, what is the ideal output of an Operational Amplifier?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 compact it 174 (ET: N/A)], [Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   a) Equal to Zero  
   b) Same as positive input voltage  
   c) None of the above  
   d) Same as negative input voltage

   answer: a — Equal to Zero  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a) Equal to Zero.** An ideal op-amp amplifies only the difference between its two inputs. With 0 V on both, the difference is zero, so the output is zero.

   An op-amp's output follows this rule:

   $$V_{out} = A_{OL}\,(V_+ - V_-)$$

   where $A_{OL}$ is the open-loop gain, $V_+$ is the non-inverting input and $V_-$ is the inverting input. If $V_+ = V_- = 0$ V, then $V_+ - V_- = 0$, and $A_{OL} \times 0 = 0$. So the ideal output is **0 V**, no matter how big the gain is.

   In a **real** op-amp, a tiny output may still appear because the two input transistors are not perfectly matched. This is called **offset**. The *input offset voltage* is the small voltage you must apply between the inputs to bring the output back to zero. An ideal op-amp has zero offset.

   Why the others are wrong:

   - **b) and d) Same as positive / negative input voltage:** the output depends on the difference, not on one input alone.
   - **c) None of the above:** wrong because a) is correct.

   **Remember for the exam**

   - Same signal on both inputs = **common-mode signal**. An ideal op-amp rejects it fully.
   - **CMRR** (Common-Mode Rejection Ratio) = differential gain ÷ common-mode gain; ideally infinite.
   - **Input offset voltage**: ideally 0; for the 741 it is a few millivolts.
   - **Slew rate**: maximum rate of change of output voltage (V/µs); 741 ≈ 0.5 V/µs.
   - **Comparator**: open-loop op-amp; output swings to + or − saturation depending on which input is larger.

   </details>

21. **In common base circuit of a transistor, current amplification factor is 0.95. Calculate the emitter current if base current is 0.2mA.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*  
   A. 2mA  
   B. 4mA  
   C. 6mA  
   D. 8mA

   answer: B — 4mA  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. 4mA.** Using $I_B = I_E(1 - \alpha)$ with $\alpha = 0.95$ and $I_B = 0.2$ mA gives $I_E = 4$ mA.

   In the **common base** connection, the current amplification factor is **α (alpha)**:

   $$\alpha = \frac{I_C}{I_E}$$

   It is always a little less than 1, because a small part of the emitter current leaves through the base.

   The three currents are related by Kirchhoff's current law:

   $$I_E = I_B + I_C$$

   **Step 1:** Write $I_C$ in terms of $I_E$: $I_C = \alpha I_E = 0.95\,I_E$.

   **Step 2:** Put it in the current law: $I_B = I_E - I_C = I_E - 0.95\,I_E = 0.05\,I_E$.

   **Step 3:** Solve: $I_E = \dfrac{I_B}{0.05} = \dfrac{0.2\text{ mA}}{0.05} = 4\text{ mA}$.

   **Check:** $I_C = 0.95 \times 4 = 3.8$ mA, and $3.8 + 0.2 = 4$ mA. Correct.

   Why the others are wrong: 2 mA, 6 mA and 8 mA do not satisfy $I_B = 0.05\,I_E$ (they would give $I_B$ = 0.1, 0.3 and 0.4 mA).

   **Remember for the exam**

   | Quantity | Formula | Typical value |
   |---|---|---|
   | α (common base gain) | $I_C / I_E$ | 0.95 – 0.995 |
   | β (common emitter gain) | $I_C / I_B$ | 20 – 500 |
   | γ (common collector gain) | $I_E / I_B = \beta + 1$ | 21 – 501 |
   | α from β | $\alpha = \frac{\beta}{1+\beta}$ | |
   | β from α | $\beta = \frac{\alpha}{1-\alpha}$ | |

   - Here $\beta = \frac{0.95}{0.05} = 19$, and $I_C = \beta I_B = 19 \times 0.2 = 3.8$ mA — the same answer.

   </details>

22. **The common collector amplifier is also known as ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Collector follower  
   b. Base follower  
   c. Emitter follower  
   d. Integrator

   answer: c — Emitter follower  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c. Emitter follower.** In a common collector amplifier, the output is taken from the emitter, and the emitter voltage "follows" the input base voltage. So it is called an emitter follower.

   In the **common collector (CC)** configuration, the collector is connected to the supply (AC ground), the input goes into the **base**, and the output is taken across a resistor at the **emitter**.

   The emitter voltage is always about 0.7 V (for silicon) below the base voltage. When the base voltage goes up by 1 V, the emitter goes up by almost 1 V too. So the output copies (follows) the input, with:

   - voltage gain ≈ 1 (slightly less),
   - no phase inversion (0° phase shift),
   - high current gain ($\beta + 1$),
   - very high input impedance and very low output impedance.

   Because of these impedances it is widely used as a **buffer** for impedance matching. The same circuit built with an op-amp is called a **voltage follower**.

   Why the others are wrong:

   - **Collector follower / Base follower:** not standard names; the output is not taken from the collector or the base.
   - **Integrator:** an op-amp circuit with a capacitor in feedback; it is not a transistor configuration.

   **Remember for the exam**

   | Configuration | Common terminal | Input | Output | Other name |
   |---|---|---|---|---|
   | Common Emitter | emitter | base | collector | — |
   | Common Base | base | emitter | collector | — |
   | Common Collector | collector | base | emitter | emitter follower |

   - FET equivalent of the emitter follower: **source follower** (common drain).
   - Op-amp equivalent: **voltage follower** (unity-gain buffer).

   </details>

23. **Negative feedback in an amplifier ________.** *[Bangladesh Bank Assistant Maintenance Engineer 2013 compact it 262 (ET: N/A)]*  
   a. Reduces the gain  
   b. Increases the gain  
   c. Is harmful  
   d. Converts the amplifier into an oscillator

   answer: a — Reduces the gain  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: a. Reduces the gain.** Negative feedback sends part of the output back to the input in opposite phase, so it partly cancels the input and the overall gain becomes smaller.

   *Feedback* means taking a part of the output and feeding it back to the input. In **negative feedback**, the fed-back signal is **opposite** in phase to the input, so it subtracts from it. If the amplifier's gain without feedback is $A$ and the fraction fed back is $\beta$, the gain with feedback is:

   $$A_f = \frac{A}{1 + A\beta}$$

   Since $1 + A\beta > 1$, $A_f$ is always less than $A$. So negative feedback **reduces gain**. In return, we get many benefits, which is why almost every practical amplifier uses it.

   Why the others are wrong:

   - **b. Increases the gain:** that is what *positive* feedback does.
   - **c. Is harmful:** no — it improves stability, bandwidth and distortion.
   - **d. Converts the amplifier into an oscillator:** oscillators need **positive** feedback with loop gain $A\beta = 1$ (Barkhausen criterion).

   **Remember for the exam**

   | Property | Negative feedback | Positive feedback |
   |---|---|---|
   | Gain | decreases | increases |
   | Gain stability | improves | gets worse |
   | Bandwidth | increases | decreases |
   | Distortion and noise | decrease | increase |
   | Main use | amplifiers | oscillators |

   - Gain × bandwidth stays roughly constant: gain falls by $(1 + A\beta)$ and bandwidth rises by about the same factor.
   - When $A\beta \gg 1$, $A_f \approx 1/\beta$ — gain depends only on the feedback network, not on the transistor.
   - Voltage-series feedback raises input impedance and lowers output impedance.

   </details>

### Passive Components & Materials (13)

1. **Which element stores electrical energy in an electric field?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) inductor  
    খ) capacitor  
    গ) transformer  
    ঘ) resistor

   answer: খ — capacitor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: খ) capacitor.** A capacitor stores electrical energy in the electric field between its two plates.

   A **capacitor** is made of two conductors (plates) separated by an insulator called a *dielectric*. When a voltage is applied, one plate gets positive charge and the other gets negative charge. An **electric field** forms in the dielectric between them, and the energy is stored in this field. The stored energy is:

   $$E = \frac{1}{2}CV^2$$

   where $C$ is capacitance (in farads) and $V$ is voltage.

   Why the others are wrong:

   - **Inductor:** stores energy in a **magnetic field**, created by current flowing through its coil ($E = \frac{1}{2}LI^2$).
   - **Transformer:** transfers energy from one coil to another through a changing magnetic field; it is not meant to store energy.
   - **Resistor:** does not store energy at all; it turns electrical energy into heat ($P = I^2R$).

   **Remember for the exam**

   | Component | Stores energy in | Energy formula | Unit |
   |---|---|---|---|
   | Capacitor | electric field | $\frac{1}{2}CV^2$ | farad (F) |
   | Inductor | magnetic field | $\frac{1}{2}LI^2$ | henry (H) |
   | Resistor | none (dissipates heat) | $I^2R$ (power) | ohm (Ω) |

   - A capacitor blocks DC and passes AC; an inductor passes DC and opposes changes in current.
   - Capacitor voltage cannot change suddenly; inductor current cannot change suddenly.

   </details>

2. **Which one is a passive electronic component?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Transistor  
    খ) Operational Amplifier  
    গ) Resistor  
    ঘ) SCR

   answer: গ — Resistor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: গ) Resistor.** A resistor is a passive component: it cannot amplify a signal or give power gain, and it does not need a power source to do its job.

   Electronic components fall into two groups:

   - **Passive components** cannot add energy to a signal. They can only resist, store or pass energy. Examples: **resistor, capacitor, inductor, transformer**.
   - **Active components** can control the flow of current and can give **power gain** (amplify), using energy from an external supply. Examples: **transistor, op-amp, SCR, vacuum tube**.

   A resistor only opposes current and turns some electrical energy into heat. It can never make a signal larger, so it is passive.

   Why the others are wrong:

   - **Transistor:** a small base current controls a large collector current — it can amplify, so it is active.
   - **Operational amplifier:** a high-gain amplifier IC — active.
   - **SCR (Silicon Controlled Rectifier):** a semiconductor switch where a small gate signal controls a large current — active.

   **Remember for the exam**

   | Passive | Active |
   |---|---|
   | Resistor | Transistor (BJT, FET, MOSFET) |
   | Capacitor | Op-amp and other ICs |
   | Inductor | SCR / thyristor, TRIAC |
   | Transformer | Vacuum tube |
   | — | Battery / voltage source (supplies energy) |

   - A simple quick test: "Can it amplify or supply power?" Yes → active. No → passive.
   - A plain p-n diode is classed as passive by some books and active by others; a tunnel diode (negative resistance) is active.

   </details>

3. **_____ acts as an active component in a circuit.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) Register  
   (b) Transistor  
   (c) Inductor  
   (d) Capacitor

   answer: b — Transistor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Transistor.** A transistor is an active component because it can amplify a signal and control a large current with a small one.

   An **active component** can inject power into a circuit or give **power gain**, using energy from a DC supply. A transistor does this: in a BJT, a small base current controls a much larger collector current ($I_C = \beta I_B$). That is why transistors are used as **amplifiers** and **switches**.

   A **passive component** cannot amplify. It can only resist current, or store energy for a while and give it back.

   Why the others are wrong:

   - **(a) Register:** this is most likely a misprint of "Resistor", which is passive. A *register* in computing is a small digital storage unit inside a CPU, not a basic circuit component. Either way it is not the answer.
   - **(c) Inductor:** passive — stores energy in a magnetic field.
   - **(d) Capacitor:** passive — stores energy in an electric field.

   **Remember for the exam**

   | Active components | Passive components |
   |---|---|
   | Transistor (BJT, JFET, MOSFET) | Resistor |
   | Op-amp, ICs | Capacitor |
   | SCR, TRIAC, DIAC | Inductor |
   | Tunnel diode, vacuum tube | Transformer |

   - Transistor invented in **1947** at Bell Labs by Bardeen, Brattain and Shockley.
   - Three transistor uses: amplifier, switch, oscillator.

   </details>

4. **What does inductance depend on?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Number of turns in the coil  
   (b) Permeability of the core material  
   (c) Cross-sectional area of the coil  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) All of the above.** The inductance of a coil depends on the number of turns, the permeability of the core, and the cross-sectional area of the coil (and also its length).

   *Inductance* ($L$) is the property of a coil that opposes any change in the current through it. Its unit is the **henry (H)**. For a long coil (solenoid):

   $$L = \frac{\mu N^2 A}{l}$$

   - $N$ = **number of turns**. $L$ grows with $N^2$, so doubling the turns makes $L$ four times larger.
   - $\mu$ = **permeability of the core** ($\mu = \mu_0\mu_r$). An iron core (high $\mu_r$) gives far more inductance than air.
   - $A$ = **cross-sectional area** of the coil. A bigger area links more magnetic flux, so $L$ rises.
   - $l$ = **length** of the coil. A longer coil (same turns) gives less inductance.

   So options a, b and c are all correct factors, and the answer is "All of the above".

   **Remember for the exam**

   | Change | Effect on $L$ |
   |---|---|
   | Double the turns $N$ | ×4 |
   | Double the area $A$ | ×2 |
   | Double the length $l$ | ×½ |
   | Use iron core instead of air | much larger (×$\mu_r$) |
   | Thicker wire (same $N$, $A$, $l$) | no direct effect |

   - Energy stored: $E = \frac{1}{2}LI^2$, in the magnetic field.
   - Induced EMF: $e = -L\frac{di}{dt}$ (the minus sign is **Lenz's law**).
   - Inductive reactance: $X_L = 2\pi fL$; series inductors add like resistors.

   </details>

5. **কোন পদার্থ দিয়ে ইনসুলেটর তৈরি করা হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) স্টিল  
   b) কপার  
   c) পোরসেলিন  
   d) এলুমিনিয়াম

   answer: c — পোরসেলিন  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) porcelain.** Porcelain is a ceramic with very high electrical resistance, so it is widely used to make insulators, especially for power lines.

   An **insulator** is a material that does not let electric current flow easily, because it has almost no free electrons. Insulators hold up and separate live wires so current does not leak to poles, towers or the ground.

   High-voltage line insulators are usually made of **porcelain**, **glass** or **polymer composites**. Porcelain is made from clay, quartz (or alumina) and feldspar, and it is covered with a smooth glaze so rain runs off. It is strong, does not age quickly in sunlight, and has high dielectric strength.

   Why the others are wrong:

   - **a) Steel:** a metal — it conducts electricity; used for the strength core of ACSR conductors and towers.
   - **b) Copper:** one of the best conductors; used for wires and cables.
   - **d) Aluminium:** a good, light conductor; used for overhead transmission lines.

   **Remember for the exam**

   | Group | Examples |
   |---|---|
   | Conductors | silver (best), copper, gold, aluminium, steel |
   | Semiconductors | silicon, germanium, gallium arsenide |
   | Insulators | porcelain, glass, mica, rubber, PVC, dry wood |

   - Types of line insulators: pin, suspension (disc), strain, shackle, post.
   - **ACSR** = Aluminium Conductor Steel Reinforced.

   </details>

6. **১ পিকো ফ্যারাডে = কত ফ্যারাডে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) 10^{-9}  
   (খ) 10^{-10}  
   (গ) 10^{-11}  
   (ঘ) 10^{-12}  
   **Ans: ঘ**

   answer: ঘ — 10^{-12}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) $10^{-12}$.** The prefix "pico" means $10^{-12}$, so 1 picofarad = $10^{-12}$ farad.

   The **farad (F)** is the SI unit of capacitance. One farad is a very large value, so real capacitors are usually given in smaller units with SI prefixes:

   - 1 µF (microfarad) = $10^{-6}$ F
   - 1 nF (nanofarad) = $10^{-9}$ F
   - 1 pF (picofarad) = $10^{-12}$ F

   So 1 pF = 0.000000000001 F.

   Why the others are wrong: $10^{-9}$ is nano; $10^{-10}$ and $10^{-11}$ have no standard SI prefix.

   **Remember for the exam**

   | Prefix | Symbol | Value |
   |---|---|---|
   | giga | G | $10^{9}$ |
   | mega | M | $10^{6}$ |
   | kilo | k | $10^{3}$ |
   | milli | m | $10^{-3}$ |
   | micro | µ | $10^{-6}$ |
   | nano | n | $10^{-9}$ |
   | pico | p | $10^{-12}$ |
   | femto | f | $10^{-15}$ |

   - 1 µF = 1000 nF = $10^{6}$ pF.

   </details>

7. **পাইজোইলেক্ট্রিক ইফেক্টও কারণ কি?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) ক্রিস্টাল উপর ম্যাগনেটিক ফিল্ডের প্রভাব  
   (খ) দুটি ক্রিস্টালের সংযোগস্থলে তাপ প্রভাব  
   (গ) ক্রিস্টালের উপর চাপ প্রয়োগ  
   (ঘ) ক্রিস্টালের সাথে ভেজাল মিশ্রণ  
   **Ans: গ**

   answer: গ — ক্রিস্টালের উপর চাপ প্রয়োগ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) applying pressure on a crystal.** The piezoelectric effect is the electric charge (voltage) that appears across certain crystals when mechanical pressure or stress is applied to them.

   The word "piezo" comes from Greek and means "to press". Some crystals, like **quartz**, have no centre of symmetry in their structure. When you squeeze or bend such a crystal, its positive and negative charges shift slightly apart. This creates a voltage across the crystal's faces. This is the **direct piezoelectric effect**.

   It also works the other way. If you apply a voltage to the crystal, it changes shape slightly. This is the **inverse (converse) piezoelectric effect**. Using both effects, a quartz crystal vibrates at a very exact natural frequency, which is why it is used in clocks and computers.

   Why the others are wrong:

   - **(ক) Magnetic field on a crystal:** that relates to magnetostriction or the Hall effect, not piezoelectricity.
   - **(খ) Heat at the junction of two crystals:** that is the thermoelectric (Seebeck) effect.
   - **(ঘ) Mixing impurities into a crystal:** that is *doping*, used to make n-type and p-type semiconductors.

   **Remember for the exam**

   | Effect | Cause → Result |
   |---|---|
   | Piezoelectric | pressure → voltage |
   | Inverse piezoelectric | voltage → mechanical vibration |
   | Seebeck (thermoelectric) | temperature difference → voltage |
   | Photoelectric | light → electron emission |

   - Materials: quartz, Rochelle salt, tourmaline, PZT (lead zirconate titanate).
   - Uses: crystal oscillators (CPU clock), quartz watches, gas lighters, microphones, ultrasound transducers.

   </details>

8. **ইন্ডাক্টরের ইন্ডাক্টেন্স নিম্নের কোনটির উপর নির্ভর করেনা?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)]*  
   (ক) ব্যবহৃত কোরের প্রস্থচ্ছেদের ক্ষেত্রফল  
   (খ) ব্যবহৃত তারের প্যাচ সংখ্যা  
   (গ) ব্যবহৃত তারের পুরুত্ব  
   (ঘ) ব্যবহৃত কোরের দৈর্ঘ্য  
   **Ans: গ**

   answer: গ — ব্যবহৃত তারের পুরুত্ব  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) thickness of the wire used.** The inductance of a coil depends on the turns, core area, core length and core permeability — not on how thick the wire is.

   *Inductance* ($L$) measures how strongly a coil opposes a change in its current. For a coil wound on a core:

   $$L = \frac{\mu N^2 A}{l}$$

   - $N$ = number of turns → option খ is a factor.
   - $A$ = cross-sectional area of the core → option ক is a factor.
   - $l$ = length of the core → option ঘ is a factor.
   - $\mu$ = permeability of the core material.

   The wire thickness (diameter) does not appear in this formula. A thicker wire mainly lowers the coil's **resistance** and lets it carry more current. (Indirectly, a thicker wire may fit fewer turns into the same length, but that effect is counted through $N$.)

   **Remember for the exam**

   | Factor | Relation with $L$ |
   |---|---|
   | Number of turns $N$ | $L \propto N^2$ |
   | Core area $A$ | $L \propto A$ |
   | Core length $l$ | $L \propto 1/l$ |
   | Permeability $\mu$ | $L \propto \mu$ |
   | Wire thickness | no direct effect (affects resistance) |

   - Unit of inductance: **henry (H)**.
   - Energy stored: $\frac{1}{2}LI^2$ in a magnetic field.
   - Iron core → high $\mu$ → high $L$; air core → low $L$, used at high frequency.

   </details>

9. **নিচের কোন সেলটি শুষ্ক কিন্তু পুনরায় চার্জযোগ্য?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*  
   (ক) নিকেল-ক্যাডমিয়াম  
   (খ) মারকারি  
   (গ) লেড এসিড  
   (ঘ) সোলার  
   **Ans: ক**

   answer: ক — নিকেল-ক্যাডমিয়াম  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) nickel-cadmium.** A Ni-Cd cell is a sealed dry-type cell that can be recharged hundreds of times.

   A **dry cell** uses a paste or a sealed electrolyte instead of free liquid, so it does not spill. A **rechargeable** (secondary) cell can be charged again by passing current through it in the reverse direction.

   The **nickel-cadmium (Ni-Cd)** cell has a nickel oxide-hydroxide positive plate, a cadmium negative plate and an alkaline potassium hydroxide electrolyte held inside a sealed case. Its voltage is about **1.2 V** per cell. It was widely used in cordless tools, emergency lights and older portable devices. (Very large industrial Ni-Cd cells can be vented wet cells, but the common small Ni-Cd cell is sealed.)

   Why the others are wrong:

   - **(খ) Mercury cell:** dry, but a **primary** cell — it cannot be recharged.
   - **(গ) Lead-acid cell:** rechargeable, but it is a **wet** cell with liquid sulphuric acid.
   - **(ঘ) Solar cell:** it converts light directly into electricity; it does not store charge, so it is not a rechargeable battery.

   **Remember for the exam**

   | Cell | Type | Voltage per cell |
   |---|---|---|
   | Zinc-carbon (Leclanché dry cell) | primary | 1.5 V |
   | Alkaline | primary | 1.5 V |
   | Mercury | primary | 1.35 V |
   | Lead-acid | secondary, wet | 2.0 V |
   | Ni-Cd | secondary, dry/sealed | 1.2 V |
   | Ni-MH | secondary | 1.2 V |
   | Lithium-ion | secondary | 3.6–3.7 V |

   - Ni-Cd suffers from the **memory effect**.

   </details>

10. **দুইটি সমান্তরাল পরিবাহী কে কোন অপরিবাহী দ্বারা পৃথক করা হলে তাকে কি বলে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: capacitor.** Two parallel conductors separated by an insulating material form a capacitor, which stores electric charge.

   A **capacitor** is built from two conducting plates placed close to each other. Between them is an insulator called a **dielectric** — for example air, paper, mica, ceramic or plastic film. When a voltage is applied, one plate collects positive charge and the other collects equal negative charge. The dielectric does not let the charges cross, so they stay stored and create an electric field.

   For a parallel-plate capacitor:

   $$C = \frac{\varepsilon A}{d}$$

   where $\varepsilon$ is the permittivity of the dielectric, $A$ is the plate area and $d$ is the distance between the plates. So larger plates, a thinner gap, or a better dielectric give more capacitance.

   **Remember for the exam**

   | Change | Effect on $C$ |
   |---|---|
   | Increase plate area $A$ | increases |
   | Increase gap $d$ | decreases |
   | Dielectric with higher $\varepsilon_r$ | increases |

   - Unit: **farad (F)**; charge $Q = CV$; energy $= \frac{1}{2}CV^2$.
   - Capacitors in **parallel add** ($C = C_1 + C_2$); in **series** they combine like resistors in parallel.
   - A capacitor blocks DC and passes AC; capacitive reactance $X_C = \frac{1}{2\pi fC}$.

   </details>

11. **ইন্ডাক্টরের ইন্ডাক্টেন্স নিম্নের কোনটির উপর নির্ভর করে না?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) ব্যবহৃত কোরের প্রস্থচ্ছেদের ক্ষেত্রফল  
   (খ) ব্যবহৃত তারের প্যাচ সংখ্যা  
   (গ) ব্যবহৃত তারের পুরুত্ব  
   (ঘ) ব্যবহৃত কোরের দৈর্ঘ্য

   answer: গ — ব্যবহৃত তারের পুরুত্ব  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) thickness of the wire used.** Inductance depends on the number of turns, the core's cross-sectional area, the core's length and the core's permeability — but not on the wire's thickness.

   *Inductance* is the ability of a coil to oppose changes in the current flowing through it, by producing a back-EMF. For a coil, the standard formula is:

   $$L = \frac{\mu N^2 A}{l}$$

   Look at what is inside the formula:

   - **Number of turns** ($N$, option খ): inductance grows with the square of the turns.
   - **Core cross-sectional area** ($A$, option ক): more area means more magnetic flux, so more inductance.
   - **Core length** ($l$, option ঘ): a longer core spreads the field out, so inductance falls.
   - **Permeability** ($\mu$): an iron core greatly increases inductance.

   There is no term for wire thickness. A thicker wire changes the coil's **DC resistance** and its current-carrying capacity, not its inductance. So option গ is the one that inductance does not depend on.

   **Remember for the exam**

   - Unit: **henry (H)**, named after Joseph Henry.
   - Inductors in **series add**: $L = L_1 + L_2$. In **parallel**: $\frac{1}{L} = \frac{1}{L_1} + \frac{1}{L_2}$.
   - Inductive reactance $X_L = 2\pi fL$ — it rises with frequency, so an inductor blocks high-frequency AC and passes DC.
   - Mutual inductance $M = k\sqrt{L_1 L_2}$, where $k$ is the coupling coefficient.

   </details>

12. **নিচের কোন সেলটি শুষ্ক কিন্তু পুনরায় চার্জযোগ্য?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) নিকেল-ক্যাডমিয়াম  
   (খ) মার্কারি  
   (গ) লোড এসিড  
   (ঘ) সোলার

   answer: ক — নিকেল-ক্যাডমিয়াম  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) nickel-cadmium.** The Ni-Cd cell is a sealed, dry-type cell that can be recharged many times.

   A cell is **primary** if it can be used only once, and **secondary** (rechargeable) if its chemical reaction can be reversed by charging. A **dry** cell keeps its electrolyte as a paste or sealed inside, so it does not leak.

   Ni-Cd cells use nickel oxide-hydroxide and cadmium electrodes with an alkaline electrolyte sealed inside the case. They give about **1.2 V** per cell and can be charged and discharged hundreds of times. So they are both dry (sealed) and rechargeable.

   Why the others are wrong:

   - **(খ) Mercury cell:** a dry cell, but primary — not rechargeable.
   - **(গ) Lead-acid cell (misprinted in the option):** rechargeable but **wet**, with liquid sulphuric acid.
   - **(ঘ) Solar cell:** converts light to electricity; it is not a storage battery.

   **Remember for the exam**

   | Cell | Rechargeable? | Dry or wet |
   |---|---|---|
   | Zinc-carbon | no | dry |
   | Mercury | no | dry |
   | Lead-acid | yes | wet |
   | Ni-Cd | yes | dry (sealed) |
   | Lithium-ion | yes | dry (sealed) |

   - Lead-acid: 2 V per cell; a 12 V car battery has 6 cells.
   - Ni-Cd shows the **memory effect** (loses capacity if often recharged before fully discharged); Ni-MH and Li-ion largely avoid it.

   </details>

13. **কোন ধরনের ম্যাটেরিয়ালের Permeability স্পেস এর তুলনায় কম?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Ferromagnetic  
   b) Paramagnetic  
   c) Diamagnetic  
   d) Bipolar

   answer: c — Diamagnetic  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: c) Diamagnetic.** Diamagnetic materials have relative permeability slightly less than 1, so their permeability is lower than that of free space.

   *Permeability* ($\mu$) tells how easily a material lets magnetic field lines pass through it. Free space (vacuum) has permeability $\mu_0$. We compare materials using **relative permeability** $\mu_r = \mu/\mu_0$, and *magnetic susceptibility* $\chi = \mu_r - 1$.

   **Diamagnetic** materials, when placed in a magnetic field, produce a weak magnetic field in the **opposite** direction. So they are weakly **repelled** by a magnet. Because they push field lines out a little, $\mu_r < 1$ and $\chi$ is small and **negative**. Examples: copper, silver, gold, water, bismuth (strongest common one). A superconductor is a perfect diamagnet ($\mu_r = 0$).

   Why the others are wrong:

   - **Ferromagnetic:** $\mu_r \gg 1$ (hundreds to thousands) — iron, nickel, cobalt.
   - **Paramagnetic:** $\mu_r$ slightly **more** than 1 — aluminium, platinum, oxygen.
   - **Bipolar:** not a class of magnetic material.

   **Remember for the exam**

   | Type | $\mu_r$ | Susceptibility $\chi$ | Behaviour in a field | Examples |
   |---|---|---|---|---|
   | Diamagnetic | slightly < 1 | small, negative | weakly repelled | Cu, Ag, Au, Bi, water |
   | Paramagnetic | slightly > 1 | small, positive | weakly attracted | Al, Pt, O₂ |
   | Ferromagnetic | ≫ 1 | large, positive | strongly attracted | Fe, Ni, Co |

   - Above the **Curie temperature**, a ferromagnetic material becomes paramagnetic.

   </details>

### Semiconductor Devices & Diodes (13)

1. **Which semiconductor material is most commonly used in electronic devices?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) Copper  
   (b) Silicon  
   (c) Aluminum  
   (d) Iron

   answer: b — Silicon  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Silicon.** Silicon is the most widely used semiconductor material in electronic devices and integrated circuits.

   A **semiconductor** is a material whose conductivity is between that of a conductor and an insulator. Its conductivity can be controlled by **doping** — adding tiny amounts of impurities to make n-type or p-type material. Silicon (Si) has 4 valence electrons, which makes it ideal for this.

   Why silicon is preferred:

   - It is very **abundant** (from sand) and fairly cheap.
   - It works well at higher temperatures than germanium, because of its larger band gap (about 1.1 eV vs 0.67 eV).
   - It forms a high-quality insulating oxide, **silicon dioxide (SiO₂)**, which is key for making MOSFETs and ICs.
   - Its leakage current is lower than germanium's.

   Why the others are wrong:

   - **Copper, Aluminum, Iron:** these are metals, which are **conductors**, not semiconductors. Copper and aluminium are used for wires and chip interconnects, not as the active semiconductor.

   **Remember for the exam**

   | Material | Type | Band gap | Note |
   |---|---|---|---|
   | Silicon (Si) | elemental | ~1.1 eV | most used |
   | Germanium (Ge) | elemental | ~0.67 eV | used in early transistors |
   | Gallium arsenide (GaAs) | compound | ~1.42 eV | second most common; LEDs, lasers, microwave ICs |

   - Trivalent dopants (boron, gallium) make **p-type**; pentavalent dopants (phosphorus, arsenic) make **n-type**.
   - Pure semiconductor = **intrinsic**; doped = **extrinsic**.

   </details>

2. **Working principle of a Tunnel Diode:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Quantum mechanical tunneling  
   (b) Zener breakdown  
   (c) Avalanche breakdown  
   (d) lonization tunneling

   answer: a — Quantum mechanical tunneling  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Quantum mechanical tunneling.** A tunnel diode works because electrons pass straight through its extremely thin junction barrier by quantum tunneling.

   A **tunnel diode** (also called the **Esaki diode**, after Leo Esaki who invented it in 1957) is a p-n junction in which both sides are **very heavily doped**. Heavy doping makes the junction (depletion region) extremely thin — around 10 nm.

   In classical physics, an electron needs enough energy to climb over the junction's potential barrier. But in quantum mechanics, when a barrier is very thin, an electron has a real chance to pass **through** it even without enough energy. This is called **tunneling**.

   Because of tunneling, the tunnel diode has a special region in forward bias where current **falls** as voltage **rises**. This is called **negative resistance**. It lets the diode work as a very fast oscillator and amplifier at microwave frequencies.

   Why the others are wrong:

   - **(b) Zener breakdown:** the reverse-bias breakdown used in a Zener diode for voltage regulation.
   - **(c) Avalanche breakdown:** breakdown by carriers colliding and freeing more carriers, in lightly doped diodes at high reverse voltage.
   - **(d) "Ionization tunneling":** not a real diode principle.

   **Remember for the exam**

   | Diode | Working principle | Main use |
   |---|---|---|
   | Tunnel diode | quantum tunneling, negative resistance | microwave oscillator, fast switch |
   | Zener diode | Zener breakdown in reverse bias | voltage regulator |
   | LED | electroluminescence | light source |
   | Photodiode | light creates carriers | light sensor |
   | Varactor | voltage-controlled capacitance | tuning circuits |
   | Schottky diode | metal-semiconductor junction | fast switching, low drop |

   - Esaki won the **1973 Nobel Prize** in Physics.

   </details>

3. **একটি ডায়োডের সাংকেতিক চিত্রে দেখানো তীর চিহ্নটি কী নির্দেশ করে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) গ্রাউন্ড  
   b) ইলেকট্রন প্রবাহের দিক  
   c) অ্যানোড কারেন্ট প্রবাহের দিক  
   d) বিদ্যুৎ (current) প্রবাহের দিক

   answer: d — বিদ্যুৎ (current) প্রবাহের দিক  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: d) direction of current flow.** The arrow (triangle) in a diode symbol points in the direction in which conventional current flows when the diode is forward biased.

   A **diode** lets current flow easily in one direction only. Its symbol is a triangle (arrow) pointing at a bar:

   - The flat side of the triangle is the **anode** (p-side).
   - The bar is the **cathode** (n-side). On a real diode, the cathode is marked with a painted band.

   *Conventional current* is the flow of positive charge, from + to −. When the diode is forward biased (anode more positive than cathode), conventional current flows from anode to cathode — exactly the way the arrow points.

   ![Diode circuit symbol: triangle pointing toward a bar, with anode on the triangle side and cathode on the bar side](images/electrical-and-electronics-diode-symbol.svg)
   *Figure: Diode symbol showing anode and cathode. Source: Wikimedia Commons.*

   Why the others are wrong:

   - **a) Ground:** ground has its own symbol (horizontal lines getting shorter).
   - **b) Direction of electron flow:** electrons move **opposite** to the arrow, from cathode to anode.
   - **c) Anode current direction:** not the standard description; the arrow shows the direction of (conventional) current through the diode as a whole.

   **Remember for the exam**

   - Arrow direction = conventional current = **anode → cathode**.
   - Electron flow is opposite: **cathode → anode**.
   - Forward voltage drop: about **0.7 V** for silicon, **0.3 V** for germanium.
   - In a BJT symbol, the arrow on the emitter also shows conventional current: NPN arrow points out, PNP arrow points in.

   </details>

4. **একটি ডায়োডে ডিপলেশন লেয়ার কখন তৈরি হয়?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) ফরওয়ার্ড বায়াস করলে  
   (খ) রিভার্স বায়াস করলে  
   (গ) ডায়োড তৈরির সময়  
   (ঘ) তাপমাত্রা বাড়লে  
   **Ans: গ**

   answer: গ — ডায়োড তৈরির সময়  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) ডায়োড তৈরির সময় (when the diode is made).** The depletion layer forms by itself the moment the p-region and the n-region are joined. No battery or bias is needed.

   **Why it forms.** A *p-type* region has many *holes* (missing electrons that act like positive carriers). An *n-type* region has many free electrons. When the two touch, electrons from the n-side *diffuse* (spread from high to low concentration) into the p-side and fill holes there. Holes diffuse the other way. Near the junction this leaves fixed positive donor ions on the n-side and fixed negative acceptor ions on the p-side. These ions cannot move, and the thin zone around the junction now has no free carriers. That zone is the *depletion layer*. The ions create an electric field (the *barrier potential*), which soon stops more diffusion, so the layer settles at a fixed width.

   **Why the other options are wrong:**
   - (ক) Forward bias does not create the layer; it only makes the existing layer **narrower**.
   - (খ) Reverse bias does not create it either; it makes the existing layer **wider**.
   - (ঘ) Temperature changes the barrier voltage a little, but it is not what creates the layer.

   **Remember for the exam:**

   | Condition | Depletion layer | Barrier | Current |
   |---|---|---|---|
   | No bias (just made) | forms, fixed width | about 0.7 V (Si), 0.3 V (Ge) | none |
   | Forward bias | narrows | lowered | large |
   | Reverse bias | widens | raised | tiny leakage |

   - The depletion layer is also called the *space-charge region* or *transition region*.
   - Its built-in field points from the n-side to the p-side.

   </details>

5. **ব্রেকডাউন ঘটলে জিনার ডায়োডের ক্ষেত্রে কোনটি প্রায় অপরিবর্তিত থাকে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) ভোল্টেজ  
   (খ) কারেন্ট  
   (গ) ইম্পিডেন্স  
   (ঘ) ক্যাপাসিটেন্স  
   **Ans: ক**

   answer: ক — ভোল্টেজ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) ভোল্টেজ (voltage).** After breakdown, the voltage across a Zener diode stays almost fixed at its Zener voltage $V_Z$, even when the current through it changes a lot.

   **Why it is right.** A *Zener diode* is a heavily doped diode built to work safely in *reverse breakdown*. Breakdown means the reverse voltage is high enough that a large reverse current suddenly starts to flow. In a normal diode this can burn the device, but a Zener diode is designed for it. Once it reaches $V_Z$, a small extra rise in voltage lets a big extra current flow, so the voltage across it barely moves. This is why a Zener diode is used as a **voltage regulator** and a **voltage reference**: put it in parallel with a load, and the load voltage stays near $V_Z$.

   **Why the other options are wrong:**
   - (খ) Current changes widely in breakdown; that is exactly what keeps the voltage fixed.
   - (গ) Impedance (the dynamic resistance) changes with current; it is not the constant quantity.
   - (ঘ) Capacitance is not the property that stays constant in breakdown.

   **Remember for the exam:**
   - Zener diode works in **reverse bias**; an ordinary diode is used in forward bias.
   - Below about 5 V, breakdown is mainly by the *Zener effect* (tunnelling); above about 5 to 6 V it is mainly *avalanche breakdown*.
   - A series resistor is always used to limit Zener current.
   - In forward bias a Zener diode acts like a normal diode (about 0.7 V drop for silicon).

   </details>

6. **ফুল-ওয়েভ রেক্টিফায়ারের কর্মদক্ষতা কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)]*  
   (ক) ৪০.৬%  
   (খ) ৮১.২%  
   (গ) ৯১.৬%  
   (ঘ) ১০০%  
   **Ans: খ**

   answer: খ — ৮১.২%  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) ৮১.২%.** The maximum theoretical efficiency of a full-wave rectifier is 81.2%, which is exactly twice the 40.6% of a half-wave rectifier.

   **Why it is right.** A *rectifier* changes AC into DC. *Efficiency* here means how much of the AC input power becomes DC power in the load: $\eta = P_{dc}/P_{ac}$. A full-wave rectifier uses **both** halves of the AC cycle (a centre-tapped circuit uses two diodes, a bridge uses four). For a full-wave output, $V_{dc} = 2V_m/\pi$ and $V_{rms} = V_m/\sqrt{2}$, so

   $\eta = \dfrac{(2V_m/\pi)^2}{(V_m/\sqrt{2})^2} = \dfrac{8}{\pi^2} \approx 0.812 = 81.2\%$

   A half-wave rectifier uses only one half of each cycle, so its efficiency is half of this: 40.6%.

   ![Full-wave rectifier waveforms: the sine input, then output current pulses taken alternately by diode D1 and diode D2, so the load gets a pulse on every half-cycle](images/electrical-and-electronics-full-wave-rectifier-waveforms.png)
   *Figure: Input and output of a centre-tapped full-wave rectifier. Source: GeeksforGeeks.*

   **Why the other options are wrong:**
   - (ক) 40.6% is the half-wave rectifier's efficiency.
   - (গ) 91.6% is not a standard rectifier figure.
   - (ঘ) 100% is impossible, because the output still contains AC ripple.

   **Remember for the exam:**

   | Quantity | Half-wave | Full-wave |
   |---|---|---|
   | Max efficiency | 40.6% | 81.2% |
   | Ripple factor | 1.21 | 0.48 |
   | $V_{dc}$ | $V_m/\pi$ | $2V_m/\pi$ |
   | Output ripple frequency | $f$ (50 Hz) | $2f$ (100 Hz) |
   | PIV per diode | $V_m$ | $2V_m$ (centre-tap), $V_m$ (bridge) |

   </details>

7. **নিম্নের কোনটি চার লেয়ার বিশিষ্ট ডিভাইস?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 35 (ET: BUET)], [BDCCL Assistant Manager (Transmission) 2022 compact it 71 (ET: N/A)]*  
   **Ans:** সিলিকন কন্ট্রোল রেক্টিফায়ার

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: সিলিকন কন্ট্রোল রেক্টিফায়ার (Silicon Controlled Rectifier, SCR).** An SCR is built from four semiconductor layers, P-N-P-N, so it is a four-layer device.

   **Why it is right.** An *SCR* is the best-known member of the *thyristor* family. Its four layers form three PN junctions, called J1, J2 and J3. It has three terminals: **anode** (outer P layer), **cathode** (outer N layer) and **gate** (the inner P layer). With the anode positive, the middle junction J2 is reverse biased, so the SCR blocks current. A small pulse of current into the gate turns it ON, and it then keeps conducting (it *latches*) even after the gate pulse is removed. It turns OFF only when the anode current falls below the *holding current*. This makes the SCR a controlled switch for large AC and DC power.

   ![SCR structure: four layers P, N, P, N in a row with junctions J1, J2, J3; anode on the outer P layer, cathode on the outer N layer, gate on the inner P layer](images/electrical-and-electronics-scr-pnpn-structure.png)
   *Figure: P-N-P-N structure of an SCR. Source: GeeksforGeeks.*

   **Remember for the exam:**

   | Device | Layers | Junctions | Terminals |
   |---|---|---|---|
   | Diode | 2 (PN) | 1 | 2 |
   | BJT | 3 (NPN/PNP) | 2 | 3 |
   | SCR | 4 (PNPN) | 3 | 3 (A, K, G) |
   | DIAC | 4-layer type, bidirectional | - | 2 |
   | TRIAC | two SCRs in anti-parallel | - | 3 (MT1, MT2, G) |

   - An SCR conducts in one direction only; a TRIAC conducts in both.
   - The Shockley diode is also a four-layer PNPN device, but it has no gate.

   </details>

8. **নিচের কোন ইলেকট্রনিক্স যন্ত্র AC থেকে DC তৈরি করতে পারে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Diode  
   B. Transistor  
   C. JET  
   D. FET

   answer: A — Diode  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A. Diode.** A diode lets current pass in one direction only, so it can turn AC into DC. This process is called *rectification*.

   **Why it is right.** *AC* (alternating current) changes direction every half-cycle. *DC* (direct current) flows in one direction only. A diode conducts when it is forward biased (anode more positive than cathode) and blocks when it is reverse biased. So when AC is applied, the diode passes one half of the wave and blocks the other. The load then sees current in one direction only, which is pulsating DC. A filter capacitor smooths it into steady DC. A circuit built for this job is called a *rectifier*.

   **Why the other options are wrong:**
   - B. A transistor is used mainly to amplify signals or to act as a switch, not to rectify AC.
   - C. "JET" is not a standard device; it is probably a misprint for JFET, which is a transistor.
   - D. A FET (field-effect transistor) is also an amplifier or switch, not a rectifier.

   **Remember for the exam:**
   - Half-wave rectifier: 1 diode. Centre-tapped full-wave: 2 diodes. Bridge rectifier: 4 diodes.
   - Device that changes AC to DC: **rectifier**. Device that changes DC to AC: **inverter**.
   - An SCR is a *controlled* rectifier: it rectifies and also lets you control the output.

   </details>

9. **ট্রানজিস্টরের সাথে ডায়াড বা রেজিস্টর এবং ক্যাপাসিটর দিয়ে তৈরি পূর্ণাঙ্গ সার্কিটকে কী বলে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. Motherboard  
   B. RAM  
   C. Processor  
   D. IC

   answer: D — IC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: D. IC (Integrated Circuit).** An IC is one small chip on which transistors, diodes, resistors and capacitors are all built and connected together to form a complete circuit.

   **Why it is right.** Before ICs, every component was a separate part wired by hand. In an *integrated circuit*, all these parts are made at the same time on one thin piece of silicon, called a *chip* or *die*. This makes the circuit smaller, cheaper, faster and more reliable. Jack Kilby (Texas Instruments, 1958) and Robert Noyce (Fairchild) built the first ICs. Computers of the **third generation** were based on ICs.

   **Why the other options are wrong:**
   - A. A motherboard is the main printed circuit board that holds the CPU, RAM and other chips; it is not one complete circuit on a chip.
   - B. RAM is a type of memory. It is made from ICs, but the term does not mean "a complete circuit built from these parts".
   - C. A processor (CPU) is one particular IC that does computing; the general name for such a chip is IC.

   **Remember for the exam:**

   | Scale | Approx. transistors per chip |
   |---|---|
   | SSI | up to about 100 |
   | MSI | 100 to 1,000 |
   | LSI | 1,000 to 100,000 |
   | VLSI | more than 100,000 (microprocessors) |

   - Main material of ICs: silicon.
   - Generations: vacuum tube (1st), transistor (2nd), IC (3rd), microprocessor/VLSI (4th).

   </details>

10. **সিলিকনের সাথে কোন পদার্থ যোগ করলে তা p-টাইপে পরিণত হয়?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. ফসফরাস  
   B. বোরন  
   C. হাইড্রোজেন  
   D. কার্বন

   answer: B — বোরন  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: B. বোরন (Boron).** Boron has three valence electrons, so adding it to silicon creates holes and turns the silicon into p-type material.

   **Why it is right.** Pure silicon has four valence electrons, and each one forms a bond with a neighbouring atom. *Doping* means adding a tiny amount of another element to change how well silicon conducts. A **trivalent** atom (three valence electrons) such as boron can make only three bonds. The missing fourth bond is a *hole*, a gap that can accept an electron and behaves like a positive charge carrier. Because boron accepts electrons, it is called an *acceptor* impurity. With holes as the majority carriers, the material is **p-type** (p for positive).

   **Why the other options are wrong:**
   - A. Phosphorus has five valence electrons. It gives an extra free electron, so it makes **n-type** silicon.
   - C. Hydrogen is not used as a dopant to make p-type silicon.
   - D. Carbon has four valence electrons, like silicon, so it adds neither a hole nor a free electron.

   **Remember for the exam:**

   | Type | Impurity valence | Examples | Majority carrier | Impurity name |
   |---|---|---|---|---|
   | p-type | 3 (trivalent) | Boron, Aluminium, Gallium, Indium | holes | acceptor |
   | n-type | 5 (pentavalent) | Phosphorus, Arsenic, Antimony | electrons | donor |

   - A doped semiconductor is called *extrinsic*; pure silicon is *intrinsic*.
   - Even after doping, a p-type or n-type crystal is electrically neutral overall.

   </details>

11. **Which type of capacitance form in forward bias.** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 136 (ET: N/A)]*  
   a) Transition  
   b) Junction  
   c) Diffusion Capacitance  
   d) a & b

   answer: c — Diffusion Capacitance  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Diffusion Capacitance.** Under forward bias, the capacitance of a PN junction is mainly *diffusion capacitance*, also called *storage capacitance*.

   **Why it is right.** A *capacitance* appears whenever stored charge changes with voltage. In **forward bias**, a large number of carriers cross the junction: electrons enter the p-side and holes enter the n-side, where they are *minority carriers*. These injected carriers pile up near the junction before they recombine. When the forward voltage rises, more charge is stored; when it falls, less is stored. This change of stored charge with voltage acts like a capacitor and is called diffusion capacitance. It grows with forward current and is usually much larger than the transition capacitance in forward bias.

   **Why the other options are wrong:**
   - (a) Transition capacitance (also called depletion or space-charge capacitance) comes from the depletion layer. It is the main capacitance in **reverse bias**, not forward bias.
   - (b) "Junction capacitance" is a general name usually used for the same depletion-layer capacitance, so it is not the forward-bias answer either.
   - (d) Since (a) and (b) are wrong, "a & b" is wrong.

   **Remember for the exam:**

   | Bias | Main capacitance | Cause | Changes with |
   |---|---|---|---|
   | Forward | Diffusion (storage) $C_D$ | stored minority carriers | proportional to forward current |
   | Reverse | Transition (depletion) $C_T$ | depletion layer acts like a dielectric between two plates | falls as reverse voltage rises (layer widens) |

   - A *varactor* (varicap) diode uses the transition capacitance in reverse bias as a voltage-controlled capacitor.

   </details>

12. **When there is no forbidden region between the conductance band and valence band, the substance is called.** *[BTRC Sub-Assistant Director (Technical) 2019 compact it 202 (ET: IBA)]*  
   A. semiconductor  
   B. super conductor  
   C. conductor  
   D. insulator

   answer: C — conductor  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C. conductor.** When there is no forbidden gap between the valence band and the conduction band (the two bands touch or overlap), the material is a conductor.

   **Why it is right.** In a solid, electrons can only have energies inside certain ranges called *bands*. The *valence band* holds the bound outer electrons. The *conduction band* is the higher band where electrons can move freely and carry current. The gap between them, where no electron can stay, is the *forbidden energy gap* or *band gap* ($E_g$). In metals such as copper, the two bands **overlap**, so $E_g = 0$. Electrons need no extra energy to start moving, and the material conducts very well even at room temperature.

   ![Band diagram of a metal, a semiconductor and an insulator: in the metal the valence and conduction bands overlap, the semiconductor has a small band gap, and the insulator has a large band gap](images/electrical-and-electronics-band-diagram-metal-semiconductor-insulator.png)
   *Figure: Band structures of metal, semiconductor and insulator. Source: Wikimedia Commons.*

   **Why the other options are wrong:**
   - A. A semiconductor has a **small** gap (about 1.1 eV for silicon, 0.7 eV for germanium).
   - B. A superconductor is defined by zero resistance below a critical temperature, not by the absence of a band gap.
   - D. An insulator has a **large** gap (more than about 5 eV; diamond about 5.5 eV).

   **Remember for the exam:**

   | Material | Band gap $E_g$ | Example |
   |---|---|---|
   | Conductor | 0 (bands overlap) | copper, aluminium |
   | Semiconductor | about 1 eV | Si 1.1 eV, Ge 0.7 eV |
   | Insulator | more than about 5 eV | diamond, glass |

   </details>

13. **At absolute zero temperature, a semiconductor behaves as a/an-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Good conductor  
   (b) Superconductor  
   (c) Insulator  
   (d) Variable resistor

   answer: c — Insulator  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Insulator.** At absolute zero (0 K), a pure semiconductor has no free electrons or holes, so it behaves like an insulator.

   **Why it is right.** A semiconductor has a small *forbidden energy gap* (band gap) between its *valence band* (bound electrons) and its *conduction band* (free electrons). For silicon this gap is about 1.1 eV. At room temperature, heat gives some electrons enough energy to jump across the gap. Each jump creates a free electron and a *hole*, and these carriers let current flow. At **0 K** there is no thermal energy at all. No electron can cross the gap, the conduction band is empty and the valence band is completely full. With no charge carriers, no current can flow, so the material acts as a perfect insulator.

   **Why the other options are wrong:**
   - (a) It would need free carriers to be a good conductor, but at 0 K it has none.
   - (b) A superconductor has zero resistance; a semiconductor at 0 K has very high (ideally infinite) resistance.
   - (d) "Variable resistor" does not describe any special behaviour at 0 K.

   **Remember for the exam:**
   - Semiconductors have a **negative temperature coefficient of resistance**: resistance falls as temperature rises.
   - Metals have a **positive** temperature coefficient: resistance rises with temperature.
   - At 0 K: semiconductor = insulator. At room temperature: semiconductor conducts a little.
   - Silicon band gap is about 1.1 eV; germanium about 0.7 eV.

   </details>

### Signals & Waveforms (Misplaced) (3)

1. **একটি সূষম সাইন তরঙ্গের পিক-টু-পিক ভোল্টেজ ২০ ভোল্ট হলে-** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) তরঙ্গটির গড়মান ১০ ভোল্ট  
   (খ) তরঙ্গটির গড়মান ৭.০৭ ভোল্ট  
   (গ) তরঙ্গটির আর.এম.এস মান ৬.৩৭ ভোল্ট  
   (ঘ) তরঙ্গটির আর.এম.এস মান ১৪.১৪ ভোল্ট  
   **Ans: ঘ**

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: none of the printed options is correct.** For a sine wave with peak-to-peak voltage 20 V, the peak is 10 V, so the **RMS value is 7.07 V** and the **average value (over a half-cycle) is 6.37 V**. Options (খ) and (গ) show these two numbers but with the labels swapped.

   **Step-by-step calculation.** A *sine wave* goes up to $+V_m$ and down to $-V_m$. Its *peak-to-peak* value is the full distance between them, $V_{pp} = 2V_m$.

   - Step 1: $V_m = V_{pp}/2 = 20/2 = 10$ V.
   - Step 2: RMS value (the DC value that gives the same heating) $V_{rms} = V_m/\sqrt{2} = 0.707 \times 10 = 7.07$ V.
   - Step 3: Average value over one half-cycle $V_{avg} = 2V_m/\pi = 0.637 \times 10 = 6.37$ V.
   - The average over a full cycle of a sine wave is 0.

   **Checking each option:**
   - (ক) Average 10 V is wrong; 10 V is the peak.
   - (খ) Average 7.07 V is wrong; 7.07 V is the RMS value.
   - (গ) RMS 6.37 V is wrong; 6.37 V is the average value.
   - (ঘ) RMS 14.14 V would be right only if 20 V were the **peak** ($20 \times 0.707 = 14.14$). The printed key (ঘ) assumes this, but the question clearly says peak-to-peak.

   **Remember for the exam:**

   | Quantity | Formula | Ratio |
   |---|---|---|
   | Peak-to-peak | $2V_m$ | - |
   | RMS | $V_m/\sqrt{2}$ | 0.707 $V_m$ |
   | Average (half-cycle) | $2V_m/\pi$ | 0.637 $V_m$ |
   | Form factor | $V_{rms}/V_{avg}$ | 1.11 |
   | Peak (crest) factor | $V_m/V_{rms}$ | 1.414 |

   </details>

2. **একটি তরঙ্গের পিরিয়ড ১০ মিলি সেকেন্ড হলে এটির ফ্রিকুয়েন্সি কত?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) ১০ হার্টজ  
   (খ) ২০ হার্টজ  
   (গ) ৫০ হার্টজ  
   (ঘ) ১০০ হার্টজ  
   **Ans: ঘ**

   answer: ঘ — ১০০ হার্টজ  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) ১০০ হার্টজ (100 Hz).** Frequency is the reciprocal of the period: $f = 1/T = 1/0.010\ \text{s} = 100$ Hz.

   **How to work it out.** The *period* $T$ is the time a wave takes to complete one full cycle. The *frequency* $f$ is the number of cycles in one second, measured in hertz (Hz). Since one cycle takes $T$ seconds, the number of cycles per second is $1/T$.

   - Step 1: Convert the period to seconds: 10 ms = 10 × 10⁻³ s = 0.01 s.
   - Step 2: $f = 1/T = 1/0.01 = 100$ Hz.

   **Why the other options are wrong:**
   - (ক) 10 Hz would need a period of 100 ms.
   - (খ) 20 Hz would need a period of 50 ms.
   - (গ) 50 Hz would need a period of 20 ms (this is the Bangladesh mains frequency).

   **Remember for the exam:**

   | Frequency | Period |
   |---|---|
   | 50 Hz (Bangladesh, UK, India mains) | 20 ms |
   | 60 Hz (USA mains) | 16.67 ms |
   | 100 Hz | 10 ms |
   | 1 kHz | 1 ms |
   | 1 MHz | 1 µs |

   - Angular frequency $\omega = 2\pi f$; for 50 Hz, $\omega \approx 314$ rad/s.
   - The output ripple of a full-wave rectifier on 50 Hz mains is 100 Hz.

   </details>

3. **Minimum SNR PC a pulg?** *[BREB Assistant General Manager (O&M/E&C) 2021 compact it 135 (ET: N/A)]*  
   a) Higher Channel Bandwidth  
   b) Lower Signal Power  
   c) Higher Signal Power  
   d) None

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: cannot be decided — the question text is garbled.** "Minimum SNR PC a pulg?" is not a readable question, so no option can be marked with certainty.

   **What the question is most likely about.** The options talk about channel bandwidth and signal power, which points to the *Shannon–Hartley theorem*. *SNR* (signal-to-noise ratio) is the signal power divided by the noise power. The theorem gives the highest error-free data rate, called the *channel capacity*:

   $C = B \log_2(1 + \text{SNR})$

   where $C$ is in bits per second and $B$ is the bandwidth in hertz. For a fixed data rate $C$, bandwidth and SNR can be traded: a **wider bandwidth lets the system work with a lower (minimum) SNR**, and a narrow bandwidth needs a higher SNR. So if the intended question was "what allows the minimum SNR to be lower for the same capacity?", option (a) Higher Channel Bandwidth would fit. If it asked "what raises SNR?", option (c) Higher Signal Power would fit. Because the wording is lost, both readings are possible.

   **Remember for the exam:**
   - SNR in decibels: $\text{SNR}_{dB} = 10 \log_{10}(P_{signal}/P_{noise})$; 30 dB = a power ratio of 1000.
   - Shannon capacity: $C = B \log_2(1 + S/N)$ (noisy channel).
   - Nyquist rate: $C = 2B \log_2 M$ (noiseless channel, $M$ signal levels).
   - Raising signal power raises SNR; raising noise or bandwidth (for fixed noise density) lowers it.
   - In PCM, each extra bit per sample improves the quantisation SNR by about 6 dB.

   </details>

### Off-topic / Misplaced (1)

1. **In a two-level memory hierarchy, the access time of the memory is 12 nanoseconds, and the access time of the main memory is 1.5 microseconds. The hit ratio is 0.98. What is the average access time of the two-level memory system?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 937]*  
   (a) 13.5 nsec  
   (b) 42 nsec  
   (c) 7.56 nsec  
   (d) 76 nsec

   answer: b — 42 nsec  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 42 nsec.** Average access time $= h \times t_c + (1-h) \times t_m = 0.98 \times 12 + 0.02 \times 1500 = 41.76 \approx 42$ ns.

   **Why it is right.** In a two-level memory, the CPU first looks in the fast memory (cache). The *hit ratio* $h$ is the fraction of accesses found there. A *miss* (fraction $1-h$) has to be served from the slow main memory. The average access time is the weighted average of the two times.

   - Step 1: Use the same unit. 1.5 µs = 1500 ns.
   - Step 2: Hit part: $0.98 \times 12 = 11.76$ ns.
   - Step 3: Miss part: $0.02 \times 1500 = 30$ ns.
   - Step 4: Average $= 11.76 + 30 = 41.76$ ns, which rounds to **42 ns**.

   If instead a miss is taken to cost cache time plus main-memory time (a *hierarchical* access), the miss part is $0.02 \times 1512 = 30.24$ ns and the total is $11.76 + 30.24 = 42.0$ ns. Both methods give 42 ns here.

   **Why the other options are wrong:**
   - (a) 13.5 ns ignores most of the main-memory penalty.
   - (c) 7.56 ns is smaller than the cache time itself, which is impossible.
   - (d) 76 ns does not come from either formula.

   **Remember for the exam:**
   - Simultaneous access: $T_{avg} = h\,t_c + (1-h)\,t_m$.
   - Hierarchical access: $T_{avg} = h\,t_c + (1-h)(t_c + t_m) = t_c + (1-h)\,t_m$.
   - Hit ratio = hits ÷ total accesses; miss ratio = 1 − hit ratio.
   - A small rise in hit ratio cuts average time a lot, because the main-memory time is so large.

   </details>

## Power Systems & Generation (19)

### Power Systems & Generation (16)

1. **The power factor of a purely resistive load is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 1  
   (b) 0  
   (c) -1  
   (d) ∞

   answer: a — 1  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1.** In a purely resistive load the current is in phase with the voltage, so the phase angle is 0° and the power factor is $\cos 0° = 1$ (unity).

   **Why it is right.** *Power factor* (PF) is the ratio of *real power* (watts actually used) to *apparent power* (volts × amps): $\text{PF} = P/S = \cos\phi$, where $\phi$ is the angle between the voltage and current waves. A resistor does not store energy, so its current rises and falls exactly together with the voltage. That gives $\phi = 0°$ and PF = 1. All the supplied power is turned into heat; there is no *reactive power*.

   **Why the other options are wrong:**
   - (b) 0 is the power factor of a **pure inductor or pure capacitor**, where current is 90° out of phase with voltage.
   - (c) −1 would mean $\phi = 180°$, so the load would be sending power back to the source. A resistor never does that. Power factor of an ordinary load lies between 0 and 1. The book key (c) is wrong.
   - (d) Power factor can never be infinite; it is a cosine, so it can never be more than 1.

   **Remember for the exam:**

   | Load | Phase angle $\phi$ | PF | Current |
   |---|---|---|---|
   | Pure resistive | 0° | 1 (unity) | in phase |
   | Pure inductive | 90° | 0 lagging | lags voltage |
   | Pure capacitive | 90° | 0 leading | leads voltage |
   | R-L (motors) | 0°–90° | between 0 and 1, lagging | lags |

   - Low power factor is improved by adding **capacitors** (or a synchronous condenser) in parallel.

   </details>

2. **For the protection of transformer, harmonic restraint is used to guard against ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) Magnetizing inrush current  
   (খ) Unbalanced operation  
   (গ) Lightning  
   (ঘ) Switching over voltage

   answer: ক — Magnetizing inrush current  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Magnetizing inrush current.** Harmonic restraint stops the transformer's differential relay from tripping falsely on the large inrush current that flows when the transformer is first switched on.

   **Why it is right.** A transformer's main protection is a *differential relay*. It compares the current entering the primary with the current leaving the secondary. If they do not match, it assumes an internal fault and trips. When an unloaded transformer is **energised**, its core can saturate for a short time and draw a big *magnetizing inrush current*, sometimes 6 to 10 times full-load current. This current flows only in the primary, so the relay sees a large difference and would trip even though there is no fault. Inrush current has a very distorted shape and is rich in the **second harmonic** (100 Hz on a 50 Hz system), while a real fault current is mostly pure 50 Hz. A *harmonic restraint* relay measures the second-harmonic content and blocks tripping when it is high.

   **Why the other options are wrong:**
   - (খ) Unbalanced operation is handled by negative-sequence protection, not harmonic restraint.
   - (গ) Lightning surges are handled by **lightning arresters** (surge arresters).
   - (ঘ) Switching over-voltages are handled by surge arresters and insulation coordination.

   **Remember for the exam:**
   - Differential protection = main protection of large transformers (and generators).
   - Second harmonic restraint → inrush current; **fifth harmonic** restraint → over-excitation (over-fluxing).
   - **Buchholz relay** protects oil-immersed transformers against internal faults (gas build-up).
   - Percentage (biased) differential relays tolerate CT mismatch and tap-changer errors.

   </details>

3. **A 4-pole 50Hz induction motor running at 1300 rpm. The speed of stator magnetic field with respect to rotor is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) 1500\text{rpm}  
   (খ) 200\text{ rpm}  
   (গ) 1300\text{ rpm}  
   (ঘ) 300\text{ rpm}

   answer: খ — 200\text{ rpm}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 200 rpm.** The stator field turns at the synchronous speed of 1500 rpm, and the rotor turns at 1300 rpm, so relative to the rotor the field moves at $1500 - 1300 = 200$ rpm.

   **Step-by-step.** In an *induction motor*, the stator winding creates a magnetic field that rotates at the *synchronous speed* $N_s$:

   - Step 1: $N_s = \dfrac{120 f}{P} = \dfrac{120 \times 50}{4} = 1500$ rpm.
   - Step 2: The rotor speed is $N = 1300$ rpm.
   - Step 3: Speed of the stator field as seen from the rotor = $N_s - N = 1500 - 1300 = 200$ rpm. This difference is called the *slip speed*.
   - Step 4 (extra): Slip $s = (N_s - N)/N_s = 200/1500 \approx 0.133$ (13.3%).

   The rotor must always be slower than the field. If it turned at $N_s$, the field would not cut the rotor bars, no current would be induced, and no torque would be produced.

   **Why the other options are wrong:**
   - (ক) 1500 rpm is the field speed relative to the **stator** (ground), not the rotor.
   - (গ) 1300 rpm is the rotor's own speed.
   - (ঘ) 300 rpm does not come from the given data.

   **Remember for the exam:**
   - Stator field w.r.t. stator = $N_s$; w.r.t. rotor = $sN_s$.
   - Rotor field w.r.t. rotor = $sN_s$; w.r.t. stator = $N_s$ (stator and rotor fields are stationary to each other).
   - Rotor current frequency $f_r = s f = 0.133 \times 50 \approx 6.7$ Hz.
   - Synchronous speeds on 50 Hz: 2-pole 3000, 4-pole 1500, 6-pole 1000, 8-pole 750 rpm.

   </details>

4. **A nuclear power plant is invariably used as a ______ plant.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 55 (ET: N/A)]*  
   (ক) Peak load  
   (খ) Base load  
   (গ) Standby  
   (ঘ) Spinning reserve

   answer: খ — Base load  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) Base load.** A nuclear power plant is run as a base load plant: it supplies the steady minimum demand of the grid 24 hours a day.

   **Why it is right.** The *load curve* of a grid has a lower part that never goes away (the *base load*) and an upper part that rises and falls during the day (the *peak load*). A nuclear plant has a **very high capital cost** but a **very low fuel cost**. It is most economical when it runs at full output all the time, so the high building cost is spread over as many units of energy as possible. Its reactor and turbines are also slow to change output and to start or stop. Both reasons make it a natural base load plant. Large coal plants and run-of-river hydro plants are used in the same role.

   **Why the other options are wrong:**
   - (ক) Peak load plants must start and change output quickly; gas turbines, diesel plants and pumped-storage hydro do this job.
   - (গ) Standby plants sit idle most of the time, which wastes a nuclear plant's huge investment.
   - (ঘ) Spinning reserve is spare capacity kept running at part load to meet sudden demand; again a poor fit for a nuclear plant.

   **Remember for the exam:**

   | Plant | Usual role | Reason |
   |---|---|---|
   | Nuclear | Base load | high capital, low fuel cost, slow response |
   | Steam (coal) | Base load | low running cost, slow start |
   | Hydro (with reservoir) | Base or peak | starts in minutes |
   | Gas turbine | Peak load | quick start |
   | Diesel | Peak / standby | quick start, high fuel cost |
   | Pumped storage | Peak load | stores off-peak energy |

   </details>

5. **In a 3-phase power measurement by two-wattmeters method, both wattmeters have identical reading. The power factor of the load is ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 56 (ET: N/A)]*  
   (ক) Unity  
   (খ) 0.8 lagging  
   (গ) 0.8 leading  
   (ঘ) Zero

   answer: ক — Unity  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) Unity.** When both wattmeters show the same reading, the phase angle is 0°, so the power factor is 1 (unity).

   **Why it is right.** The *two-wattmeter method* measures the total power of a 3-phase, 3-wire load using just two wattmeters. For a balanced load:

   - $W_1 = V_L I_L \cos(30° - \phi)$ and $W_2 = V_L I_L \cos(30° + \phi)$
   - Total power $P = W_1 + W_2 = \sqrt{3} V_L I_L \cos\phi$
   - $\tan\phi = \sqrt{3}\,\dfrac{W_1 - W_2}{W_1 + W_2}$

   If $W_1 = W_2$, the top of the fraction is zero, so $\tan\phi = 0$, $\phi = 0°$ and $\cos\phi = 1$. Both readings then equal $\frac{\sqrt{3}}{2} V_L I_L$.

   **Why the other options are wrong:**
   - (খ) and (গ) At 0.8 power factor ($\phi \approx 36.9°$) the two readings are clearly different, and their difference cannot tell lagging from leading anyway.
   - (ঘ) At zero power factor ($\phi = 90°$) the readings are equal in size but **opposite in sign**, so the total power is zero.

   **Remember for the exam:**

   | Power factor | $\phi$ | Wattmeter readings |
   |---|---|---|
   | 1 (unity) | 0° | equal, both positive |
   | 0.866 | 30° | one reads twice the other |
   | 0.5 | 60° | one reads **zero** |
   | below 0.5 | more than 60° | one reads **negative** (reverse its coil) |
   | 0 | 90° | equal and opposite, total = 0 |

   </details>

6. **কোনো সাইকেলকে কম্বাইন্ড সাইকেলে রূপান্তর করতে নিচের কোনটির প্রয়োজন হয়?** *[EGCB Sub-Assistant Engineer (ICT) 2022 compact it 64 (ET: BUET)]*  
   (ক) গ্যাস টারবাইন  
   (খ) স্টিম টারবাইন  
   (গ) কোল টারবাইন  
   (ঘ) হাইড্রো টারবাই

   answer: ক — গ্যাস টারবাইন  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) গ্যাস টারবাইন (gas turbine).** A combined cycle always needs a gas turbine as its first (*topping*) stage; its hot exhaust then makes steam for a steam turbine. This is the answer in the exam key, but the question is a little ambiguous (see below).

   **Why it is right.** A *combined cycle power plant* joins two heat engines. First, a **gas turbine** burns fuel (usually natural gas) and drives a generator; this follows the *Brayton cycle*. Its exhaust leaves at about 450 to 650 °C, which would be wasted in a *simple-cycle* (open-cycle) plant. In a combined cycle, that exhaust passes through a *heat recovery steam generator* (HRSG), a boiler that turns water into steam. The steam drives a **steam turbine** (*Rankine cycle*) and a second generator. Using the waste heat raises overall efficiency from about 35 to 40% to about 55 to 60%. Without a gas turbine there is no hot exhaust, so a gas turbine is the essential part of any combined cycle.

   Ambiguity: when an existing **simple-cycle gas turbine** plant is upgraded (as is common in Bangladesh), the part that is *added* is the HRSG plus a steam turbine. If the existing plant is a **steam** plant, adding a gas turbine converts it ("repowering"). The question does not say which, and the key picks the gas turbine.

   **Why the other options are wrong:**
   - (খ) A steam turbine alone (with a boiler) is just a normal steam plant; it is the bottoming stage, added only when a gas turbine already exists.
   - (গ) "Coal turbine" is not a real turbine type.
   - (ঘ) A hydro turbine uses falling water, not heat, so it cannot form a thermal combined cycle.

   **Remember for the exam:**
   - Combined cycle = gas turbine (Brayton) + HRSG + steam turbine (Rankine).
   - Typical efficiency: simple cycle 30–40%, combined cycle 55–60%+.

   </details>

7. **নিউক্লিয়ার পাওয়ার প্লান্টের পাওয়ার ট্রান্সমিশনের জন্য সর্বোচ্চ কত ট্রান্সমিশন ভোল্টেজ ব্যবহার করা হবে?** *[EGCB Sub-Assistant Engineer (ICT) 2022 compact it 64 (ET: BUET)]*  
   (ক) ১৩৩ কেভি  
   (খ) ৩৩ কেভি  
   (গ) ২৩০ কেভি  
   (ঘ) ৪০০ কেভি

   answer: ঘ — ৪০০ কেভি  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) ৪০০ কেভি (400 kV).** A nuclear power plant sends its output over the highest transmission voltage of the grid; in Bangladesh that is 400 kV, which is used to evacuate power from the Rooppur Nuclear Power Plant.

   **Why it is right.** A nuclear unit is very large (each Rooppur unit is 1,200 MW). The generator produces power at about 24 kV. A *step-up transformer* raises this to 400 kV before it goes on the line. Power is $P = VI$, so for the same power a higher voltage means a lower current. Line loss is $I^2R$, so a lower current means much smaller losses over long distances. That is why big plants are connected to the highest-voltage network. Bangladesh's PGCB has built 400 kV lines (for example Rooppur–Gopalganj and Rooppur–Bogura) to carry Rooppur's power, alongside 230 kV lines.

   **Why the other options are wrong:**
   - (ক) 132 kV is a sub-transmission / regional transmission level, too low for bulk nuclear output.
   - (খ) 33 kV is a distribution voltage.
   - (গ) 230 kV is used too, but it is not the **highest** level asked for.

   **Remember for the exam:**

   | Level in Bangladesh | Voltage |
   |---|---|
   | Highest transmission (EHV) | 400 kV |
   | Transmission | 230 kV, 132 kV |
   | Sub-transmission / distribution | 33 kV, 11 kV |
   | Consumer supply | 400 V (3-phase), 230 V (1-phase) |

   - Rooppur: 2 × 1,200 MW VVER-1200 reactors, built with Rosatom (Russia), in Pabna.

   </details>

8. **নিউক্লিয়ার পাওয়ার প্লান্টের পাওয়ার ইউনিটের আয়ুষ্কাল কত?** *[EGCB Sub-Assistant Engineer (ICT) 2022 compact it 64 (ET: BUET)]*  
   (ক) ৪০ বছর  
   (খ) ৫০ বছর  
   (গ) ৬০ বছর  
   (ঘ) ৭০ বছর।

   answer: গ — ৬০ বছর  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) ৬০ বছর (60 years).** The power units of a modern nuclear plant such as Bangladesh's Rooppur (VVER-1200 reactors) are designed for a service life of 60 years, which can be extended by about 20 more years.

   **Why it is right.** The *service life* or *design life* is the number of years a power unit is designed to run safely. Older reactor designs (Generation II, built in the 1970s–80s) were licensed for about 40 years. Newer **Generation III+** reactors such as the Russian VVER-1200, used at Rooppur, are designed for **60 years**. With inspections and part replacements, this can be extended, often by 20 years. Reports on Rooppur describe its two 1,200 MW units as having a design life of 60 years extendable by another 20 years.

   **Why the other options are wrong:**
   - (ক) 40 years is the typical licence period of older Generation II reactors, not the modern design life.
   - (খ) 50 years is the book key, but it does not match the published design life of the Rooppur units.
   - (ঘ) 70 years is not the design figure (60 + 20 extension gives 80, not 70).

   **Remember for the exam:**
   - Rooppur Nuclear Power Plant: Ishwardi, Pabna; 2 units × 1,200 MW = 2,400 MW.
   - Reactor type: VVER-1200 (pressurised water reactor), built by Rosatom.
   - Design life 60 years, extendable by 20 years.
   - Power is evacuated at 400 kV and 230 kV.

   </details>

9. **নিউক্লিয়ার পাওয়ার প্ল্যান্টের পাওয়ার ট্রান্সমিশনের জন্য সর্বোচ্চ ট্রান্সমিশন ভোল্টেজ কত? **Ans: 400KB**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 400 kV.** The highest transmission voltage used to carry a nuclear power plant's output in Bangladesh is 400 kV. (The "400KB" in the question is a typo for 400 kV.)

   **Why it is right.** A nuclear plant produces a very large block of power (each Rooppur unit is 1,200 MW). Its generator makes power at about 24 kV, and a *step-up transformer* raises it to 400 kV for the grid. For the same power $P = VI$, a higher voltage needs a lower current, and line loss $I^2R$ falls sharply. So bulk power from large plants is sent on the highest-voltage lines. Power Grid Company of Bangladesh (PGCB) built 400 kV lines from Rooppur, such as Rooppur–Gopalganj, with 230 kV lines as well.

   **Remember for the exam:**

   | Level in Bangladesh | Voltage |
   |---|---|
   | Highest transmission | 400 kV |
   | Transmission | 230 kV, 132 kV |
   | Distribution | 33 kV, 11 kV |
   | Consumer | 400 V / 230 V |

   - Rooppur generator voltage: about 24 kV, stepped up to 400 kV.
   - Higher transmission voltage = lower current = lower $I^2R$ loss.

   </details>

10. **নিউক্লিয়ার পাওয়ার প্ল্যান্টের “পাওয়ার ইউনিট” এর আয়ুষ্কাল কত বছর? **Ans: 50 Year**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: 60 years (not 50).** A modern nuclear "power unit" such as Rooppur's VVER-1200 has a design service life of 60 years, which can be extended by about 20 more years.

   **Why it is right.** The *service life* (design life) is how long a reactor unit is designed to run safely. Old Generation II reactors were licensed for about 40 years. Generation III+ reactors like the VVER-1200, used at Bangladesh's Rooppur plant, are designed for **60 years**. Published reports on Rooppur give its two 1,200 MW units "a design life of 60 years extendable by another 20 years". The printed answer of 50 years does not match this figure.

   **Remember for the exam:**
   - Rooppur NPP: Ishwardi, Pabna; 2 × 1,200 MW = 2,400 MW; built by Rosatom (Russia).
   - Reactor type: VVER-1200, a pressurised water reactor (PWR), Generation III+.
   - Design life: 60 years, extendable by 20 years.
   - Power evacuation: 400 kV and 230 kV lines.
   - Nuclear plants run as **base load** plants.

   </details>

11. **কোনো সাইকেলকে কম্বাইন্ড সাইকেলে রূপান্তর করতে নিচের কোন টারবাইনের প্রয়োজন হয়? **Ans: গ্যাস টারবাইন**** *[EGCB Assistant Engineer (ICT) 2022 compact it 72 (ET: BUET)]*

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: গ্যাস টারবাইন (gas turbine)**, as printed. Every combined cycle needs a gas turbine as its first stage, because its hot exhaust is what produces steam for the second stage.

   **Why it is right.** A *combined cycle* uses two turbines one after the other. The **gas turbine** burns fuel and drives a generator (*Brayton cycle*). Its exhaust is still very hot (about 450 to 650 °C). A *heat recovery steam generator* (HRSG) uses this waste heat to boil water. The steam drives a **steam turbine** (*Rankine cycle*) and a second generator. Because the same fuel makes electricity twice, overall efficiency rises to about 55 to 60%, compared with about 35 to 40% for one turbine alone.

   Ambiguity: in practice, when a simple-cycle **gas** plant is converted, the parts *added* are the HRSG and a **steam** turbine; when a **steam** plant is converted ("repowering"), a gas turbine is added. The question does not say which kind of plant it starts from; the printed key chooses the gas turbine.

   **Remember for the exam:**
   - Combined cycle = gas turbine + HRSG + steam turbine.
   - Gas turbine = topping cycle (Brayton); steam turbine = bottoming cycle (Rankine).
   - Simple (open) cycle gas plants start fast and are used as peaking plants.
   - Combined cycle efficiency: about 55–60%, the highest of fossil-fuel plants.

   </details>

12. **তাপ শক্তিকে যান্ত্রিক শক্তিতে রূপান্তর করা হয় কীভাবে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) অন্তর্দাহ ইঞ্জিনের সাহায্যে  
   b) স্টিম টারবাইনের সাহায্যে  
   c) গ্যাস টারবাইনের সাহায্যে  
   d) উপরের সবগুলোটি।

   answer: d — উপরের সবগুলোটি।  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) উপরের সবগুলোটি (all of the above).** Internal combustion engines, steam turbines and gas turbines are all *heat engines*: each one turns heat energy into mechanical energy.

   **Why it is right.** A *heat engine* takes heat from burning fuel (or another heat source), lets a working fluid (gas or steam) expand, and uses that expansion to push a piston or spin blades. Part of the heat becomes mechanical work; the rest is rejected as waste heat.

   - **Internal combustion engine** (petrol or diesel engine): fuel burns inside the cylinder, and the hot gas pushes a piston.
   - **Steam turbine**: fuel heats water in a boiler; the high-pressure steam spins the turbine blades.
   - **Gas turbine**: fuel burns with compressed air; the hot gas spins the turbine blades.

   Since all three do the same basic job, "all of the above" is correct.

   **Remember for the exam:**

   | Engine | Cycle | Combustion |
   |---|---|---|
   | Petrol engine | Otto | internal |
   | Diesel engine | Diesel | internal |
   | Steam turbine | Rankine | external (boiler) |
   | Gas turbine | Brayton | internal (combustor) |

   - Carnot efficiency (upper limit): $\eta = 1 - T_{cold}/T_{hot}$ (temperatures in kelvin).
   - A generator then turns this mechanical energy into electrical energy.

   </details>

13. **The speed of a DC shunt motor is required to be more than full load speed. This is possible by-** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 46 (ET: N/A)]*  
   (ক) reducing the field current  
   (খ) decreasing the armature current  
   (গ) increasing the armature current  
   (ঘ) None of the above

   answer: ক — reducing the field current  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ক) reducing the field current.** Weakening the shunt field reduces the flux, and a DC motor's speed rises when flux falls, so the motor runs above its normal full-load speed.

   **Why it is right.** The speed of a DC motor is

   $N \propto \dfrac{E_b}{\phi} = \dfrac{V - I_a R_a}{\phi}$

   where $E_b$ is the *back emf*, $\phi$ is the field flux and $I_a R_a$ is the small drop in the armature. In a *shunt motor*, the field winding is in parallel with the armature, and a variable resistor (*field rheostat*) in series with it sets the field current. Adding resistance lowers the field current and so lowers $\phi$. With less flux, the motor must spin faster to make the same back emf, so speed goes **above** normal. This is called *field control* or *flux weakening*. It wastes very little power because the field current is small.

   **Why the other options are wrong:**
   - (খ) and (গ) Armature current is set mainly by the load torque, not chosen to change speed. Speed control through the armature is done by changing the armature **voltage** or adding armature resistance, and that gives speeds **below** normal.
   - (ঘ) Since (ক) works, "none of the above" is wrong.

   **Remember for the exam:**
   - Field (flux) control → speeds **above** rated speed.
   - Armature resistance or voltage control → speeds **below** rated speed.
   - Ward-Leonard system → smooth control over a wide range in both directions.
   - Never open the field of a running shunt motor: flux drops to nearly zero and the speed can rise dangerously.

   </details>

14. **The ordinary efficiency of a given transformer is maximum when-** *[BPSC Assistant Maintenance Engineer 2019 compact it 189 (ET: N/A)]*  
   (a) It runs at half-load  
   (b) It runs at full-load  
   (c) Its copper loss is equal to iron loss  
   (d) It runs slightly overload

   answer: c — Its copper loss is equal to iron loss  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Its copper loss is equal to iron loss.** A transformer reaches maximum efficiency at the load where the variable copper loss equals the constant iron (core) loss.

   **Why it is right.** A transformer has two kinds of loss:

   - *Iron loss* (core loss) $P_i$: hysteresis and eddy-current loss in the core. It depends on voltage and frequency, so it stays **constant** at every load.
   - *Copper loss* $P_{cu}$: $I^2R$ heating in the windings. It grows with the **square** of the load current.

   Efficiency is $\eta = \dfrac{\text{output}}{\text{output} + P_i + P_{cu}}$. At light load the fixed iron loss is large compared with the output; at heavy load the copper loss grows fast. Working out where $\eta$ is highest gives the condition $P_{cu} = P_i$.

   The load at which this happens is: load fraction $x = \sqrt{P_i / P_{cu,FL}}$, where $P_{cu,FL}$ is the full-load copper loss.

   **Why the other options are wrong:**
   - (a) Half-load gives maximum efficiency only if the full-load copper loss happens to be four times the iron loss.
   - (b) Full-load is the maximum only if full-load copper loss equals iron loss; it is not the general rule.
   - (d) At overload, copper loss is bigger than iron loss, so efficiency is past its peak.

   **Remember for the exam:**
   - Iron loss is found by the **open-circuit test**; copper loss by the **short-circuit test**.
   - Distribution transformers are designed for maximum efficiency at a lower load (they are lightly loaded much of the day); power transformers near full load.
   - *All-day efficiency* = energy output ÷ energy input over 24 hours.

   </details>

15. **If two generators are running in parallel and field of one of the generators is weakened too much then it will-** *[BPSC Assistant Maintenance Engineer 2019 compact it 191 (ET: N/A)]*  
   (a) Take the smaller shunt of the total load  
   (b) Run as the motor in the same direction  
   (c) Take a large share of the total load  
   (d) Run in the opposite direction as motor

   answer: b — Run as the motor in the same direction  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Run as the motor in the same direction.** If one generator's field is weakened too much, its generated emf falls below the busbar voltage. Current then flows **into** it from the other machine, and it runs as a motor, still turning the same way.

   **Why it is right.** Two DC generators in parallel share the load according to their *induced emf* $E$. A machine delivers current only while $E$ is greater than the busbar voltage $V$, because $I_a = (E - V)/R_a$. Weakening the field lowers the flux and so lowers $E$. As $E$ drops, that machine gives a **smaller** share of the load, and the other machine takes more. If the field is weakened so much that $E < V$, the armature current reverses: the machine now draws power from the bus and acts as a **motor**. For a shunt machine the field current keeps its direction (it is fed from the same bus), only the armature current reverses, so the motoring torque acts in the same direction of rotation. The prime mover is then driven by the machine instead of driving it.

   **Why the other options are wrong:**
   - (a) It does take a smaller share at first, but "too much" weakening goes further and makes it motor.
   - (c) A weaker field gives a **smaller**, not larger, share of the load.
   - (d) Shunt field polarity does not change, so the rotation does not reverse.

   **Remember for the exam:**
   - Load sharing of parallel DC generators is adjusted by their **field rheostats**.
   - Shunt generators run well in parallel because of their drooping voltage characteristic.
   - Series and compound generators need an **equalizer bar** for stable parallel operation.
   - A **reverse current relay** trips a generator that starts motoring.

   </details>

16. **The sole purpose of a commutator in a DC generator is to-** *[BPSC Assistant Maintenance Engineer 2019 compact it 193 (ET: N/A)]*  
   (a) Increase output voltage  
   (b) Reduce sparking at brushes  
   (c) Provides smoother output  
   (d) Convert the induced AC to DC

   answer: d — Convert the induced AC to DC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) Convert the induced AC to DC.** The armature of a DC generator always produces alternating emf; the commutator acts as a mechanical rectifier that turns it into direct current for the external circuit.

   **Why it is right.** When an armature coil spins in a magnetic field, each side passes a north pole and then a south pole. So the emf induced in the coil reverses every half turn: it is **AC**. The *commutator* is a ring of copper segments, insulated from each other, fixed on the shaft and connected to the coil ends. Carbon *brushes* press on it. Just when the coil emf changes direction, the commutator swaps which coil end touches which brush. As a result, the brush that was positive stays positive, and the external load always receives current in one direction: **DC**. With many coils and segments, the output is nearly smooth DC.

   **Why the other options are wrong:**
   - (a) The output voltage depends on flux, speed and number of conductors ($E = \frac{P\phi ZN}{60A}$), not on the commutator.
   - (b) Sparking is reduced by interpoles and compensating windings; it is not the commutator's purpose (bad commutation actually causes sparking).
   - (c) A smoother output is a side benefit of many segments, but the main job is AC-to-DC conversion.

   **Remember for the exam:**
   - Commutator = mechanical rectifier in a generator; in a DC motor it acts as a mechanical *inverter* that keeps torque in one direction.
   - Brushes are usually carbon or graphite.
   - AC generators (alternators) use **slip rings** instead of a commutator.
   - Interpoles improve commutation and reduce sparking.

   </details>

### Off-topic / Misplaced (Mechanical Engineering) (3)

1. **N rpm গতিতে ঘূর্ণায়মান, D ব্যাসবিশিষ্ট একটি পুলিতে তার দিয়ে সংযুক্ত বস্তুর প্রতি সেকেন্ডে রৈখিক বেল কত হবে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) IIND/60  
   b) IIND/180  
   c) 2IIND/60  
   d) 2IIND/180

   answer: a — IIND/60  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) πDN/60.** In one turn a pulley of diameter D pulls in a length of rope equal to its circumference, πD. At N rpm it makes N/60 turns every second.

   **Why it is right**

   The rope (or belt) is wound on the rim of the pulley, so it moves exactly as fast as a point on the rim. A point on the rim travels one *circumference* per revolution:

   - Distance in one revolution = $\pi D$
   - rpm means *revolutions per minute*, so revolutions per second = $N/60$
   - Linear speed = distance per revolution × revolutions per second

   $$v = \pi D \times \frac{N}{60} = \frac{\pi D N}{60}\ \text{(per second)}$$

   Note: the options print π as "II", so "IIND/60" means πDN/60.

   **Why the other options are wrong**

   - (b) πDN/180 — dividing by 180 has no meaning; a minute has 60 seconds.
   - (c) 2πDN/60 — $2\pi$ goes with the **radius** ($2\pi r$), not the diameter. Since $D = 2r$, $\pi D$ already equals $2\pi r$.
   - (d) 2πDN/180 — wrong for both reasons above.

   **Remember for the exam**

   | Quantity | Formula |
   |---|---|
   | Circumference | $\pi D = 2\pi r$ |
   | Angular speed | $\omega = \dfrac{2\pi N}{60}$ rad/s |
   | Linear (peripheral) speed | $v = \omega r = \dfrac{\pi D N}{60}$ |
   | Belt speed ratio | $N_1 D_1 = N_2 D_2$ (no slip) |

   </details>

2. **কোন বস্তুকে টানা বল (tension force) দিয়ে ভাঙ্গা হলে, সেই বস্তুর শূন্য লোড থেকে ব্রেকিং লোড পর্যন্ত স্ট্রেইস, স্ট্রেইন কার্ডের অন্তর্গত এরিয়াকে কী বলা হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) মডুলাস অব ইলাস্টিসিটি  
   b) মডুলাস অব টাফনেস  
   c) মডুলাস অব রিজিডিটি  
   d) উপরের কোনটিই নয়

   answer: b — মডুলাস অব টাফনেস  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Modulus of toughness.** The whole area under the stress–strain curve, from zero load up to the breaking point, is the energy a unit volume of material absorbs before it breaks. This is called the modulus of toughness.

   **Why it is right**

   When you pull a bar, *stress* is the force per unit area and *strain* is the stretch per unit length. Stress × strain has the unit of energy per unit volume (J/m³). So the area under the stress–strain curve tells you how much energy the material stores or absorbs.

   - Area up to the **elastic limit** → energy that comes back when the load is removed → *modulus of resilience*.
   - Area up to **fracture (breaking load)** → total energy absorbed before breaking → *modulus of toughness*.

   A tough material (for example mild steel) has a large area because it is both strong and able to stretch a lot.

   **Why the other options are wrong**

   - (a) Modulus of elasticity (Young's modulus) is the **slope** of the straight part of the curve, $E = \sigma/\varepsilon$, not an area.
   - (c) Modulus of rigidity (shear modulus, G) is shear stress ÷ shear strain; it is not about a tension test area.
   - (d) Wrong, because (b) is correct.

   **Remember for the exam**

   | Term | What it is on the curve |
   |---|---|
   | Young's modulus (E) | slope of the linear part |
   | Modulus of resilience | area up to elastic limit, $\sigma^2/2E$ |
   | Modulus of toughness | total area up to fracture |
   | Ductility | large strain before fracture |
   | Brittle material | small area, breaks with little stretch |

   </details>

3. **একটি পাতলা বেলনাকার (cylindrical) প্রেসার ভেসেলের লঙ্গিটিউডিনাল স্ট্রেস ও সারকামফারেনশিয়াল স্ট্রেস এর অনুপাত কত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*  
   a) \frac{1}{2}  
   b) 1  
   c) 2  
   d) 3

   answer: a — \frac{1}{2}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 1/2.** In a thin cylinder the longitudinal stress is $pd/4t$ and the circumferential (hoop) stress is $pd/2t$, so longitudinal : hoop = 1 : 2.

   **Why it is right**

   A *thin cylinder* is a pressure vessel whose wall thickness t is small compared with its diameter d (usually $t < d/20$). Internal pressure p tries to burst it in two ways:

   - **Circumferential (hoop) stress** — tries to split the cylinder along its length:
     $\sigma_h = \dfrac{pd}{2t}$
   - **Longitudinal stress** — tries to pull the two end caps apart:
     $\sigma_l = \dfrac{pd}{4t}$

   $$\frac{\sigma_l}{\sigma_h} = \frac{pd/4t}{pd/2t} = \frac{1}{2}$$

   So the hoop stress is twice the longitudinal stress. This is why a thin pipe or boiler usually bursts along its length (a longitudinal crack).

   **Why the other options are wrong**

   - (b) 1 — that is true for a thin **sphere**, where stress is the same in every direction.
   - (c) 2 — that is hoop : longitudinal, the reverse ratio.
   - (d) 3 — no thin-shell formula gives this.

   **Remember for the exam**

   | Vessel | Stress | Formula |
   |---|---|---|
   | Thin cylinder | hoop | $pd/2t$ |
   | Thin cylinder | longitudinal | $pd/4t$ |
   | Thin sphere | in any direction | $pd/4t$ |
   | Thin cylinder | longitudinal joint is designed for | hoop stress (the larger one) |

   </details>

## Signals & Systems (15)

1. **Which of the following is an appropriate explanation of feedback control?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) It performs control in a fixed order regardless of changes in the system.  
   (b) It performs control so that the output stays close to the target value.  
   (c) It performs control only when the system stops.  
   (d) It performs control without using the output information.

   answer: b — It performs control so that the output stays close to the target value.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) It performs control so that the output stays close to the target value.** Feedback control measures the actual output, compares it with the target, and corrects the difference.

   **Why it is right**

   A *control system* makes a machine or process behave the way we want. In **feedback (closed-loop) control**:

   - The *reference input* (set point) is the target value, e.g. 25 °C on an air conditioner.
   - A *sensor* measures the actual output (the room temperature).
   - The *error detector* finds error = target − output.
   - The *controller* acts to make this error small.

   Because the output is fed back and checked all the time, the system corrects itself even when something disturbs it (a door opens, the load changes).

   ![Block diagram of a closed-loop control system: reference input goes to an error detector, then to the controller and the process; the output is fed back through a feedback block to the error detector](images/electrical-and-electronics-closed-loop-control-system.jpg)
   *Figure: Closed-loop (feedback) control system. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) Doing steps in a fixed order whatever happens is *sequence control* (open loop), e.g. a washing-machine timer.
   - (c) Control that works only when the system stops is not feedback control.
   - (d) Not using output information is the definition of *open-loop* control.

   **Remember for the exam**

   | Point | Open loop | Closed loop (feedback) |
   |---|---|---|
   | Uses output to correct? | No | Yes |
   | Accuracy | Lower | Higher |
   | Handles disturbance | Poorly | Well |
   | Stability problem possible? | Rarely | Yes (can oscillate) |
   | Example | Toaster, traffic-light timer | AC thermostat, cruise control |

   - *Negative feedback* reduces error and is used in almost all control systems; *positive feedback* adds to the input and is used in oscillators.

   </details>

2. **Which one of the following is true for Entropy?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 857]*  
   (a) $\sum_i P_i \log_2 P_i$  
   (b) $-\sum_i \log_2 P_i$  
   (c) $-\sum_i P_i \log_2 P_i$  
   (d) None

   answer: c — $-\sum_i P_i \log_2 P_i$  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) $-\sum_i P_i \log_2 P_i$.** This is Shannon's entropy: the average information carried by one symbol of a source.

   **Why it is right**

   In information theory, the *information* of a symbol with probability $P_i$ is $I_i = \log_2 \frac{1}{P_i} = -\log_2 P_i$ bits. A rare symbol carries more information than a common one.

   *Entropy* (H) is the **average** information per symbol, so each symbol's information is weighted by how often it appears:

   $$H = \sum_i P_i \cdot (-\log_2 P_i) = -\sum_i P_i \log_2 P_i \ \text{bits/symbol}$$

   The minus sign is needed because every probability is between 0 and 1, so $\log_2 P_i$ is negative. The minus sign makes H positive.

   Example: a fair coin, $P = 0.5$ each → $H = -(0.5\log_2 0.5 + 0.5\log_2 0.5) = 1$ bit.

   **Why the other options are wrong**

   - (a) Without the minus sign the result is negative, but entropy can never be negative.
   - (b) It forgets to weight each term by $P_i$, so it is not an average.
   - (d) Wrong, because (c) is the standard formula.

   **Remember for the exam**

   - Unit: **bits** when the log base is 2 (nats for base e).
   - Entropy is **maximum** when all M symbols are equally likely: $H_{max} = \log_2 M$.
   - Entropy is **zero** when one symbol is certain ($P = 1$).
   - Information rate $R = r \times H$ (r = symbols per second).
   - Shannon channel capacity: $C = B\log_2(1 + S/N)$.

   </details>

3. **The transfer function of an LTI system is given as \frac{1}{s+2}. What is the value of its impulse response at t=0?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) 0.0  
   (খ) 0.689  
   (গ) 1.0  
   (ঘ) 1.5

   answer: গ — 1.0  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) 1.0.** The impulse response is the inverse Laplace transform of the transfer function. For $\frac{1}{s+2}$ it is $h(t) = e^{-2t}$, and $h(0) = e^0 = 1$.

   **Why it is right**

   For an *LTI system* (linear, time-invariant), the **transfer function** $H(s)$ is the Laplace transform of the **impulse response** $h(t)$ — the output when the input is a very short spike (unit impulse).

   So to get $h(t)$, take the inverse Laplace transform:

   - Standard pair: $e^{-at}u(t) \leftrightarrow \dfrac{1}{s+a}$
   - Here $a = 2$, so $h(t) = e^{-2t}$ for $t \ge 0$.
   - At $t = 0$: $h(0) = e^{0} = 1$.

   Check with the *initial value theorem*: $h(0^+) = \lim_{s\to\infty} s\,H(s) = \lim_{s\to\infty} \dfrac{s}{s+2} = 1$. Same answer.

   **Why the other options are wrong**

   - (ক) 0 — that is the final value, as $t \to \infty$, not the value at $t = 0$.
   - (খ) 0.689 and (ঘ) 1.5 — no step of the calculation gives these values.

   **Remember for the exam**

   | Time function | Laplace transform |
   |---|---|
   | $\delta(t)$ (impulse) | 1 |
   | $u(t)$ (unit step) | $1/s$ |
   | $t\,u(t)$ (ramp) | $1/s^2$ |
   | $e^{-at}u(t)$ | $1/(s+a)$ |
   | $\sin\omega t$ | $\omega/(s^2+\omega^2)$ |

   - Initial value: $f(0^+) = \lim_{s\to\infty} sF(s)$; final value: $f(\infty) = \lim_{s\to 0} sF(s)$.

   </details>

4. **A loss-less transmission line has L=8.5\text{ nH/m} and C=300\text{ pF/m}. What is the characteristic impedance of the line?** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 52 (ET: N/A)]*  
   (ক) 50\Omega  
   (খ) 5.32\Omega  
   (গ) 8.92\Omega  
   (ঘ) 4.32\Omega

   answer: খ — 5.32\Omega  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (খ) 5.32 Ω.** For a lossless line, $Z_0 = \sqrt{L/C}$, and with the given values this is about 5.32 Ω.

   **Why it is right**

   A *transmission line* has inductance L and capacitance C spread along its length (given per metre). Its **characteristic impedance** $Z_0$ is the ratio of voltage to current of a wave travelling on the line. In general:

   $$Z_0 = \sqrt{\frac{R + j\omega L}{G + j\omega C}}$$

   For a *lossless* line, R = 0 and G = 0, so it becomes simply $Z_0 = \sqrt{L/C}$.

   **Calculation**

   Step 1: $L = 8.5\ \text{nH/m} = 8.5\times10^{-9}$ H/m, $C = 300\ \text{pF/m} = 300\times10^{-12}$ F/m.

   Step 2: $\dfrac{L}{C} = \dfrac{8.5\times10^{-9}}{300\times10^{-12}} = 28.33$

   Step 3: $Z_0 = \sqrt{28.33} \approx 5.32\ \Omega$

   **Why the other options are wrong**

   - (ক) 50 Ω is the usual coaxial-cable value, but it does not come from these L and C.
   - (গ) 8.92 Ω and (ঘ) 4.32 Ω come from arithmetic slips, not from $\sqrt{L/C}$.

   **Remember for the exam**

   - Lossless line: $Z_0 = \sqrt{L/C}$; phase velocity $v = 1/\sqrt{LC}$.
   - Common values: coaxial cable 50 Ω or 75 Ω, twisted pair about 100 Ω, open-wire line 300–600 Ω.
   - A line ended in $Z_L = Z_0$ is *matched*: no reflection, VSWR = 1.
   - Reflection coefficient: $\Gamma = \dfrac{Z_L - Z_0}{Z_L + Z_0}$.

   </details>

5. **A voltage source supplies a signal of constant amplitude from 0 to 40kHz to a RC filter (low-pass). The load resistor experiences the maximum voltage at ______.** *[BPSC (Ministry) Assistant Programmer 21.09.2022 compact it 53 (ET: N/A)]*  
   (ক) 10\text{kHz}  
   (খ) 40\text{kHz}  
   (গ) 18\text{kHz}  
   (ঘ) DC

   answer: ঘ — DC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) DC.** A low-pass RC filter lets low frequencies through and weakens high ones, so the output (load) voltage is largest at the lowest frequency, which is DC (0 Hz).

   **Why it is right**

   In an RC low-pass filter the resistor R is in series and the capacitor C is across the output. A capacitor's opposition to AC, its *reactance*, is

   $$X_C = \frac{1}{2\pi f C}$$

   - At **DC (f = 0)**, $X_C$ is infinite, so the capacitor acts like an open circuit and almost the full input voltage appears at the output.
   - As f rises, $X_C$ falls, the capacitor shorts more of the signal, and the output drops.

   The gain is $\dfrac{V_{out}}{V_{in}} = \dfrac{1}{\sqrt{1 + (f/f_c)^2}}$, which is largest (= 1) at $f = 0$ and keeps falling. So in the 0–40 kHz sweep the maximum is at DC.

   **Why the other options are wrong**

   - (ক) 10 kHz, (গ) 18 kHz and (খ) 40 kHz are all above 0 Hz, so the filter weakens them more. 40 kHz gives the **minimum** output, not the maximum.

   **Remember for the exam**

   | Filter | Passes | Max output at |
   |---|---|---|
   | Low-pass | below $f_c$ | DC / low frequency |
   | High-pass | above $f_c$ | high frequency |
   | Band-pass | between $f_L$ and $f_H$ | centre frequency |
   | Band-stop (notch) | all except one band | outside the stop band |

   - Cut-off frequency of an RC filter: $f_c = \dfrac{1}{2\pi RC}$; at $f_c$ the output is 0.707 of the input (−3 dB).

   </details>

6. **অ্যাম্প্লিচিউড মডুলেশনে কি ঘটে?** *[BDCCL Assistant Manager (Transmission) 2022 compact it 70 (ET: N/A)], [BDCCL Assistant Manager (Transmission) 2022 compact it 34 (ET: BUET)]*  
   (ক) সিগন্যালের অ্যাম্প্লিচিউড পরিবর্তিত হয়  
   (খ) সিগন্যালের ফ্রিকুয়েন্সি পরিবর্তিত হয়  
   (গ) ক্যারিয়ার অ্যাম্প্লিচিউড পরিবর্তিত হয়  
   (ঘ) ক্যারিয়ার ফ্রিকুয়েন্সি পরিবর্তিত হয়  
   **Ans: গ**

   answer: গ — ক্যারিয়ার অ্যাম্প্লিচিউড পরিবর্তিত হয়  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) The carrier amplitude changes.** In amplitude modulation (AM), the amplitude (height) of the high-frequency carrier wave is changed in step with the message signal, while the carrier frequency stays fixed.

   **Why it is right**

   *Modulation* means putting a low-frequency message (voice, music) onto a high-frequency *carrier* wave so it can travel far through the air. In **AM**:

   - The **message signal** is the information we want to send.
   - The **carrier signal** is a steady high-frequency sine wave.
   - The modulator changes the **carrier's amplitude** so that its outline (*envelope*) follows the shape of the message.

   The carrier frequency and phase do not change. At the receiver, the envelope is detected to recover the message.

   ![Three waveforms: a low-frequency message signal, a high-frequency carrier signal, and the amplitude-modulated signal whose envelope follows the message](images/electrical-and-electronics-amplitude-modulation-waveforms.png)
   *Figure: Message, carrier and amplitude-modulated signal. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (ক) The message signal itself is not changed; it is what changes the carrier.
   - (খ) The signal's frequency is not changed by AM.
   - (ঘ) Changing the carrier frequency is *frequency modulation* (FM).

   **Remember for the exam**

   | Type | What of the carrier changes |
   |---|---|
   | AM | amplitude |
   | FM | frequency |
   | PM | phase |
   | ASK / FSK / PSK | digital versions of AM / FM / PM |

   - Modulation index $m = A_m / A_c$; $m > 1$ causes over-modulation (distortion).
   - AM bandwidth $= 2f_m$; AM radio (medium wave) is about 530–1700 kHz.
   - AM is more affected by noise than FM.

   </details>

7. **Which of the following statement holds true for the divergence of electric and magnetic flux densities?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (ক) Both are zero  
   (খ) These are zero for static flux densities but non-zero for time-varying flux densities  
   (গ) It is zero for electric flux densities  
   (ঘ) It is zero for magnetic flux densities.

   answer: ঘ — It is zero for magnetic flux densities.  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (ঘ) It is zero for magnetic flux densities.** Maxwell's equations say $\nabla\cdot\mathbf{B} = 0$ always, while $\nabla\cdot\mathbf{D} = \rho_v$, which is not zero where there is charge.

   **Why it is right**

   *Divergence* ($\nabla\cdot$) measures how much a field "flows out" of a tiny point, like water coming out of a source.

   - **Electric flux density D**: Gauss's law gives $\nabla\cdot\mathbf{D} = \rho_v$ (volume charge density). Electric field lines start on positive charges and end on negative charges, so where charge exists the divergence is non-zero.
   - **Magnetic flux density B**: Gauss's law for magnetism gives $\nabla\cdot\mathbf{B} = 0$. No *magnetic monopole* (a lone north or south pole) has ever been found. Magnetic field lines always form closed loops, so the net flux out of any closed surface is zero.

   This holds for both static and time-varying fields.

   **Why the other options are wrong**

   - (ক) D's divergence is not zero when charge is present.
   - (খ) $\nabla\cdot\mathbf{B} = 0$ is true for time-varying fields too; time variation appears in the curl equations, not the divergence ones.
   - (গ) It is the magnetic one that is always zero, not the electric one.

   **Remember for the exam**

   | Maxwell's equation (point form) | Name |
   |---|---|
   | $\nabla\cdot\mathbf{D} = \rho_v$ | Gauss's law (electric) |
   | $\nabla\cdot\mathbf{B} = 0$ | Gauss's law for magnetism |
   | $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$ | Faraday's law |
   | $\nabla\times\mathbf{H} = \mathbf{J} + \partial\mathbf{D}/\partial t$ | Ampère–Maxwell law |

   - A field with zero divergence is called *solenoidal*; a field with zero curl is called *irrotational*.

   </details>

8. **ঢাকা বেতার কেন্দ্র মিডিয়াম ওয়েভে 630Hz এ অনুষ্ঠান সম্প্রচার করে। রেডিও তরঙ্গে বেগ 3 \times 10^8\text{ ms}^{-1} হলে তরঙ্গ। দৈর্ঘ্য কত হবে?** *[BTRC Sub-Assistant Director (Tech.) 2021 compact it 148 (ET: IBA)]*  
   A. 476190m  
   B. 476.19m  
   C. 476190cm  
   D. 476.19cm

   answer: A — 476190m  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) 476190 m (for 630 Hz exactly as printed).** Wavelength = wave speed ÷ frequency, so $\lambda = \dfrac{3\times10^8}{630} \approx 476190$ m.

   **Why it is right**

   The *wavelength* (λ) is the distance a wave covers in one full cycle. The *frequency* (f) is how many cycles pass in one second. Their product is the wave speed:

   $$v = f\lambda \quad\Rightarrow\quad \lambda = \frac{v}{f}$$

   Radio waves travel at the speed of light, $c = 3\times10^8$ m/s.

   Step 1: $f = 630$ Hz (as printed).

   Step 2: $\lambda = \dfrac{3\times10^8}{630} = 476190.48$ m ≈ **476190 m** → option A.

   **A warning about the unit:** real medium-wave radio uses frequencies in **kHz**, and Dhaka Betar's medium-wave channel was 630 **kHz**. With $f = 630\times10^3$ Hz, $\lambda = 476.19$ m, which is option B. Option B is in the list exactly for that reading. If the exam paper says kHz, choose B; with Hz as printed here, choose A.

   **Why the other options are wrong (for 630 Hz)**

   - B) 476.19 m — this is the answer for 630 kHz, 1000 times too small for 630 Hz.
   - C) 476190 cm — right number, wrong unit (that is only 4761.9 m).
   - D) 476.19 cm — wrong number and wrong unit.

   **Remember for the exam**

   | Band | Frequency | Wavelength |
   |---|---|---|
   | Medium wave (AM radio) | 300 kHz – 3 MHz | 1000 m – 100 m |
   | Short wave | 3 – 30 MHz | 100 m – 10 m |
   | VHF (FM radio) | 30 – 300 MHz | 10 m – 1 m |

   - $\lambda = c/f$, with $c = 3\times10^8$ m/s. Higher frequency means shorter wavelength.

   </details>

9. **What is the output power in watts of the following three-stage system?** *[Janata Bank Ltd. Assistant Network Engineer (SO) 2020 compact it 186 (ET: N/A)]*  
   a) 0.431\text{ Watt}  
   b) 0.5\text{ Watt}  
   c) 18\text{ Watt}  
   d) 0.0631\text{ Watt}

   answer: d — 0.0631\text{ Watt}  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 0.0631 Watt** — assuming the standard figure for this question. The figure is missing from this entry. The same question, with the same four options, appears elsewhere in this bank with this figure:

   ```text
   Pin = -12 dBm ===> [ 40 dB ] ===> [ -35 dB ] ===> [ 25 dB ] ===> Pout
   ```

   **Why it is right**

   A *decibel (dB)* expresses a power ratio on a log scale: gain in dB = $10\log_{10}(P_{out}/P_{in})$. *dBm* is power measured against 1 mW: $P(\text{dBm}) = 10\log_{10}\dfrac{P}{1\ \text{mW}}$.

   The big advantage of dB is that for stages in a chain (a *cascade*), you simply **add** the gains (a loss is a negative gain):

   Step 1: Total gain = 40 − 35 + 25 = 30 dB.

   Step 2: Output level = −12 dBm + 30 dB = **18 dBm**.

   Step 3: Convert to watts: $P = 1\ \text{mW} \times 10^{18/10} = 63.1$ mW = **0.0631 W**.

   **Why the other options are wrong**

   - (c) 18 W — 18 is the output in **dBm**, not in watts; a dB number cannot be read as watts.
   - (a) 0.431 W and (b) 0.5 W — they do not come from 18 dBm.

   **Remember for the exam**

   | dBm | Power |
   |---|---|
   | 0 dBm | 1 mW |
   | 10 dBm | 10 mW |
   | 20 dBm | 100 mW |
   | 30 dBm | 1 W |
   | −30 dBm | 1 μW |

   - +3 dB ≈ double the power, −3 dB ≈ half the power.
   - In a cascade: total gain (dB) = sum of stage gains (dB); in plain ratios you multiply.

   </details>

10. **A sine wave is offset 1/6 cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   (a) 60° and 1.046 rad  
   (b) 30° and 0.5236 rad  
   (c) 90° and 2.046 rad  
   (d) 360° and 6.2832 rad

   answer: a — 60° and 1.046 rad  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) 60° and 1.046 rad.** One full cycle is 360° (or $2\pi$ radians), so 1/6 of a cycle is 60°, which equals $\pi/3 \approx 1.047$ rad.

   **Why it is right**

   The *phase* of a sine wave tells you how far the wave is shifted from a reference point (here, time 0). The shift is measured as a fraction of one full cycle:

   Step 1: In degrees: $\dfrac{1}{6}\times 360^\circ = 60^\circ$

   Step 2: In radians: $60^\circ \times \dfrac{\pi}{180^\circ} = \dfrac{\pi}{3} \approx 1.047$ rad

   Option (a) prints 1.046 rad, which is a tiny rounding slip of 1.047, so (a) is still the intended answer.

   **Why the other options are wrong**

   - (b) 30° and 0.5236 rad is **1/12** of a cycle.
   - (c) 90° is 1/4 cycle, and 90° is 1.571 rad, not 2.046 rad.
   - (d) 360° and 6.2832 rad is a **full** cycle.

   **Remember for the exam**

   | Fraction of a cycle | Degrees | Radians |
   |---|---|---|
   | 1/12 | 30° | $\pi/6$ = 0.5236 |
   | 1/6 | 60° | $\pi/3$ = 1.047 |
   | 1/4 | 90° | $\pi/2$ = 1.571 |
   | 1/2 | 180° | $\pi$ = 3.1416 |
   | 1 | 360° | $2\pi$ = 6.2832 |

   - Degrees → radians: multiply by $\pi/180$; 1 rad ≈ 57.3°.
   - Phase shift from a time shift: $\phi = 360^\circ \times \dfrac{\Delta t}{T}$.

   </details>

11. **What is the output power in watts of the following three-stage system?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*
   ```text
   Pin = -12 dBm ===> [ 40 dB ] ===> [ -35 dB ] ===> [ 25 dB ] ===> Pout
   ```

   (a) 0.431 Watt  
   (b) 0.5 Watt  
   (c) 18 Watt  
   (d) 0.0631 Watt

   answer: d — 0.0631 Watt  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (d) 0.0631 Watt.** In a cascade of stages, decibel gains and losses simply add: −12 + 40 − 35 + 25 = 18 dBm, and 18 dBm = 63.1 mW = 0.0631 W.

   **Why it is right**

   A *decibel (dB)* is a log-scale way to write a power ratio: gain (dB) $= 10\log_{10}(P_{out}/P_{in})$. *dBm* means power measured against 1 milliwatt: $P(\text{dBm}) = 10\log_{10}\dfrac{P}{1\ \text{mW}}$.

   Because logs turn multiplication into addition, for stages in series (a *cascade*) you just add the dB values. A loss is a negative gain.

   Step 1: Total gain = 40 + (−35) + 25 = 30 dB.

   Step 2: $P_{out}$ = −12 dBm + 30 dB = **18 dBm**.

   Step 3: Convert dBm to watts: $P = 1\ \text{mW}\times10^{18/10} = 1\ \text{mW}\times 63.1 = 63.1$ mW = **0.0631 W**.

   **Why the other options are wrong**

   - (c) 18 W — 18 is the answer in **dBm**; reading it as watts is a common trap.
   - (a) 0.431 W and (b) 0.5 W — neither equals 18 dBm.

   **Remember for the exam**

   | dBm | Power |
   |---|---|
   | 0 dBm | 1 mW |
   | 10 dBm | 10 mW |
   | 20 dBm | 100 mW |
   | 30 dBm | 1 W |
   | −30 dBm | 1 μW |

   - +3 dB ≈ double the power; −3 dB ≈ half the power; +10 dB = 10 times.
   - dBW = dBm − 30 (so 18 dBm = −12 dBW).
   - For voltage ratios use $20\log_{10}(V_2/V_1)$.

   </details>

12. **সিগন্যালের পারস্পরিক রূপান্তর করে-** *[BREB Assistant Junior Engineer (IT) 2019 compact it 218 (ET: N/A)]*  
   A) মডেম  
   B) হাব  
   C) রাউটার  
   D) গেটওয়ে

   answer: A — মডেম  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: A) Modem.** A modem converts the computer's digital signal into an analog signal for the telephone/cable line, and converts the analog signal back into digital at the other end.

   **Why it is right**

   *Modem* is short for **MO**dulator–**DEM**odulator.

   - **Modulation** (sending side): digital bits (0 and 1) are turned into an analog wave that can travel over a phone line or cable.
   - **Demodulation** (receiving side): the analog wave is turned back into digital bits for the computer.

   Because it converts signals in both directions (digital ↔ analog), it is the device that does "mutual conversion of signals".

   **Why the other options are wrong**

   - B) Hub — a simple device that repeats incoming data to all ports in a LAN; it does no signal conversion.
   - C) Router — forwards data packets between different networks using IP addresses.
   - D) Gateway — connects networks that use different **protocols** (it translates protocols, not analog/digital signals).

   **Remember for the exam**

   | Device | Main job | OSI layer |
   |---|---|---|
   | Modem | digital ↔ analog conversion | Physical |
   | Hub / Repeater | repeats signals | Physical |
   | Switch / Bridge | forwards by MAC address | Data link |
   | Router | forwards by IP address | Network |
   | Gateway | protocol conversion | All layers (up to Application) |

   - Modem speed is measured in **bps** (bits per second); *baud* is symbols per second.

   </details>

13. **একটি ওয়েভ এক সাইকেল এ যে দূরত্ব অতিক্রম করে তাকে বলে-** *[BREB Assistant Junior Engineer (IT) 2019 compact it 219 (ET: N/A)]*  
   A) Frequency  
   B) Cycle  
   C) Wave length  
   D) None

   answer: C — Wave length  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: C) Wave length.** Wavelength (λ) is the distance a wave travels during one complete cycle, for example from one crest to the next crest.

   **Why it is right**

   A wave repeats itself. One full repetition is called a *cycle*. The length of space covered by one cycle is the **wavelength**, written λ (lambda) and measured in metres.

   It is linked to speed and frequency by:

   $$v = f\lambda$$

   **Why the other options are wrong**

   - A) Frequency — the **number** of cycles per second (unit hertz, Hz), not a distance.
   - B) Cycle — one complete repetition of the wave itself, not the distance covered.
   - D) None — wrong, because C is correct.

   **Remember for the exam**

   | Term | Meaning | Unit |
   |---|---|---|
   | Wavelength (λ) | distance of one cycle | metre |
   | Frequency (f) | cycles per second | Hz |
   | Time period (T) | time of one cycle, $T = 1/f$ | second |
   | Amplitude | maximum height from the centre line | depends on wave |
   | Speed (v) | $v = f\lambda$ | m/s |

   </details>

14. **The unit-impulse response of a system is given by c(t) = 0.5e^{-0.5t}. Its transformer function is-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) 1/(s+2)  
   (b) 1/(1+2s)  
   (c) 2/(1+2s)  
   (d) 2/(s+2)

   answer: b — 1/(1+2s)  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) 1/(1+2s).** The transfer function is the Laplace transform of the impulse response: $\mathcal{L}\{0.5e^{-0.5t}\} = \dfrac{0.5}{s+0.5} = \dfrac{1}{2s+1}$.

   **Why it is right**

   For an LTI system, the *transfer function* $G(s)$ equals the Laplace transform of the *unit-impulse response* $c(t)$ (the output when the input is a unit impulse, whose transform is 1).

   Step 1: Use the pair $e^{-at} \leftrightarrow \dfrac{1}{s+a}$ with $a = 0.5$:

   $$\mathcal{L}\{0.5e^{-0.5t}\} = \frac{0.5}{s + 0.5}$$

   Step 2: Multiply top and bottom by 2:

   $$G(s) = \frac{1}{2s + 1} = \frac{1}{1 + 2s}$$

   This is a first-order system with time constant $\tau = 2$ s.

   (The question says "transformer function"; it means *transfer function*.)

   **Why the other options are wrong**

   - (a) $1/(s+2)$ gives $e^{-2t}$ — wrong exponent.
   - (c) $2/(1+2s)$ gives $e^{-0.5t}$ — twice the given response.
   - (d) $2/(s+2)$ gives $2e^{-2t}$ — wrong exponent and gain.

   **Remember for the exam**

   - Transfer function = $\dfrac{C(s)}{R(s)}$ with all initial conditions zero.
   - Impulse response = inverse Laplace of the transfer function.
   - Step response = inverse Laplace of $G(s)/s$.
   - First-order form $\dfrac{K}{1 + \tau s}$: K = DC gain, τ = time constant.

   </details>

15. **A filter having a single continuous transmission band with neither the upper nor the lower cutoff frequencies is zero or infinite is called-** *[BPSC Assistant Maintenance Engineer 2019 compact it 190 (ET: N/A)]*  
   (a) Band pass filter  
   (b) Low pass filter  
   (c) High pass filter  
   (d) Band stop filter

   answer: a — Band pass filter  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (a) Band pass filter.** A band-pass filter has one continuous pass band whose lower cut-off frequency is not zero and whose upper cut-off frequency is not infinite.

   **Why it is right**

   A *filter* passes some frequencies (the *pass band*) and blocks others (the *stop band*). The edges of the pass band are the *cut-off frequencies*.

   - In a **band-pass filter**, signals pass only between a lower cut-off $f_L$ and an upper cut-off $f_H$, and both are finite, non-zero values. Example: a radio tuner that passes only one station's band.

   So "a single continuous transmission band where neither cut-off is zero or infinite" is exactly a band-pass filter.

   **Why the other options are wrong**

   - (b) Low-pass — its pass band starts at **zero** (DC) and goes up to $f_c$.
   - (c) High-pass — its pass band goes from $f_c$ up to **infinity**.
   - (d) Band-stop — it blocks one band and passes two bands (below and above), so the pass region is not one continuous band.

   **Remember for the exam**

   | Filter | Pass band | Lower cut-off | Upper cut-off |
   |---|---|---|---|
   | Low-pass | 0 to $f_c$ | 0 | $f_c$ |
   | High-pass | $f_c$ to ∞ | $f_c$ | ∞ |
   | Band-pass | $f_L$ to $f_H$ | finite, non-zero | finite |
   | Band-stop (notch) | all except $f_L$–$f_H$ | — | — |

   - Bandwidth of a band-pass filter: $BW = f_H - f_L$; centre frequency $f_0 = \sqrt{f_L f_H}$.

   </details>

## Diodes & Rectifiers (5)

1. **The device used for AC to DC conversion is:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Inverter  
    খ) Oscillator  
    গ) Rectifier  
    ঘ) Transformer

   answer: গ — Rectifier  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (গ) Rectifier.** A rectifier converts AC (alternating current) into DC (direct current) by letting current flow in only one direction.

   **Why it is right**

   *AC* changes its direction many times every second (50 times per second in Bangladesh, 50 Hz). *DC* flows in one direction only. Most electronic devices (phones, computers) need DC.

   A rectifier uses *diodes* — parts that let current pass in one direction only — to block or flip the negative half of each AC cycle, so the output always flows the same way. The result is pulsating DC, which is then smoothed by a capacitor filter.

   **Why the other options are wrong**

   - ক) Inverter — does the opposite: DC to AC (used in IPS/UPS).
   - খ) Oscillator — produces an AC signal from a DC supply; it does not convert AC to DC.
   - ঘ) Transformer — only steps AC voltage up or down; its output is still AC.

   **Remember for the exam**

   | Device | Conversion |
   |---|---|
   | Rectifier | AC → DC |
   | Inverter | DC → AC |
   | Transformer | AC → AC (changes voltage) |
   | Converter (DC–DC) / Chopper | DC → DC (changes voltage) |
   | Cycloconverter | AC → AC (changes frequency) |

   </details>

2. **What is the Work of a Rectifier?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xviii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Converts DC to AC  
   (b) Converts AC to DC  
   (c) Stores Electrical Energy  
   (d) Increases Voltage

   answer: b — Converts AC to DC  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Converts AC to DC.** A rectifier uses diodes, which pass current in one direction only, to turn alternating current into direct current.

   **Why it is right**

   *Alternating current (AC)* reverses direction every half cycle. *Direct current (DC)* flows one way only. A *diode* acts like a one-way valve for current. When AC is fed through a diode:

   - During the positive half cycle the diode conducts, so current flows through the load.
   - During the negative half cycle the diode blocks, so no current flows.

   The load therefore always gets current in the same direction — pulsating DC. A filter capacitor then smooths it into steady DC.

   ![Half-wave rectifier circuit: an AC input feeds a transformer T, a single diode D passes only the positive half cycles to the load resistor, giving a pulsating DC output](images/electrical-and-electronics-half-wave-rectifier.webp)
   *Figure: Half-wave rectifier turning AC input into pulsating DC output. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) DC to AC is the job of an **inverter**.
   - (c) Storing electrical energy is done by a **capacitor** or a **battery**.
   - (d) Raising voltage is done by a **step-up transformer**.

   **Remember for the exam**

   | Rectifier | Diodes | Ripple frequency (50 Hz input) | Max efficiency |
   |---|---|---|---|
   | Half-wave | 1 | 50 Hz | 40.6% |
   | Full-wave centre-tap | 2 | 100 Hz | 81.2% |
   | Full-wave bridge | 4 | 100 Hz | 81.2% |

   - Ripple factor: half-wave 1.21, full-wave 0.48.
   - PIV of a half-wave or bridge diode = $V_m$; centre-tap diode = $2V_m$.

   </details>

3. **What should be true for a Zener Diode?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Reverse bias for amplifying  
   (b) Operates in forward bias only  
   (c) Works in reverse breakdown region  
   (d) Used for rectification

   answer: c — Works in reverse breakdown region  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (c) Works in reverse breakdown region.** A Zener diode is designed to work in reverse bias at its breakdown voltage, where the voltage across it stays almost constant even when the current changes.

   **Why it is right**

   A *Zener diode* is a heavily doped PN-junction diode. Heavy doping makes its reverse *breakdown voltage* (the Zener voltage, $V_Z$) low and sharp.

   - In **reverse bias** (positive of the supply on the cathode), almost no current flows until the voltage reaches $V_Z$.
   - At $V_Z$ the junction *breaks down*: current rises sharply, but the voltage across the diode stays nearly fixed at $V_Z$.
   - This breakdown is **not harmful** as long as the current stays under its rated maximum.

   This constant-voltage behaviour is why the Zener is used as a *voltage regulator*.

   ![V-I characteristic of a Zener diode: forward bias curve like a normal diode, and in reverse bias a sharp vertical drop at the breakdown voltage marked Zener breakdown and avalanche breakdown](images/electrical-and-electronics-zener-diode-vi-characteristics.png)
   *Figure: V-I characteristic of a Zener diode showing the reverse breakdown region. Source: GeeksforGeeks.*

   **Why the other options are wrong**

   - (a) A Zener diode is not an amplifier; transistors amplify.
   - (b) In forward bias it behaves like an ordinary diode; its special use is in reverse.
   - (d) Rectification is the job of an ordinary PN-junction (rectifier) diode.

   **Remember for the exam**

   | Point | Zener breakdown | Avalanche breakdown |
   |---|---|---|
   | Doping | heavy | light |
   | Breakdown voltage | low (below about 5–6 V) | higher |
   | Cause | tunnelling by strong electric field | collision ionisation |
   | Temperature coefficient | negative | positive |

   - Zener diode symbol: a diode with a bent "Z"-shaped bar.
   - Main use: voltage regulator / reference, overvoltage protection.

   </details>

4. **Zener diode is a _____ conducting device.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xix (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Unidirectional  
   (b) Bidirectional  
   (c) Multidirectional  
   (d) Tri-directional

   answer: b — Bidirectional  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Bidirectional.** A Zener diode conducts in the forward direction like a normal diode, and it also conducts in the reverse direction once the reverse voltage reaches its Zener (breakdown) voltage.

   **Why it is right**

   An ordinary PN-junction diode is *unidirectional*: it lets current flow only from anode to cathode. If the reverse voltage gets too high, it is damaged.

   A *Zener diode* is heavily doped and designed for reverse breakdown:

   - **Forward bias:** it conducts after about 0.7 V (silicon), just like a normal diode.
   - **Reverse bias:** it blocks until the voltage reaches $V_Z$, then it conducts safely and holds the voltage near $V_Z$.

   So current can flow through it in both directions (not at the same time), which is why it is called a *bidirectional* conducting device.

   **Why the other options are wrong**

   - (a) Unidirectional describes an ordinary rectifier diode, which conducts only one way.
   - (c) Multidirectional and (d) Tri-directional — a two-terminal diode has only two possible current directions, so these terms make no sense here.

   **Remember for the exam**

   | Device | Conducts |
   |---|---|
   | PN-junction (rectifier) diode | one direction only |
   | Zener diode | forward + reverse (after $V_Z$) |
   | DIAC / TRIAC | both directions (bidirectional thyristors) |
   | SCR | one direction, after a gate trigger |

   - A Zener is always connected in **reverse bias** when used as a voltage regulator.

   </details>

5. **Which device is need to converts AC to DC?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 compact it xxii (ET: DU)], [Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Transformer  
   (b) Rectifier  
   (c) Inverter  
   (d) Amplifier

   answer: b — Rectifier  

   <details>
   <summary><b>Explanation</b></summary>

   **Correct answer: (b) Rectifier.** A rectifier changes alternating current (AC) into direct current (DC).

   **Why it is right**

   Mains electricity is *AC*: its direction reverses many times per second. Electronic circuits need *DC*, which flows one way. A rectifier uses *diodes* (one-way current valves) so that the output current always flows in the same direction. A DC power supply (for example a mobile charger) works in this order:

   - Transformer: steps the AC voltage down.
   - Rectifier: converts AC to pulsating DC.
   - Filter (capacitor): smooths the ripples.
   - Regulator: keeps the DC voltage steady.

   **Why the other options are wrong**

   - (a) Transformer — changes the AC voltage level (step up or down); its output is still AC.
   - (c) Inverter — does the reverse job, DC to AC.
   - (d) Amplifier — makes a signal bigger; it does not change AC to DC.

   **Remember for the exam**

   | Device | Job |
   |---|---|
   | Rectifier | AC → DC |
   | Inverter | DC → AC |
   | Transformer | changes AC voltage, works only on AC |
   | Filter capacitor | removes ripple from rectified DC |
   | Voltage regulator (e.g. Zener, 7805 IC) | keeps output voltage constant |

   </details>
