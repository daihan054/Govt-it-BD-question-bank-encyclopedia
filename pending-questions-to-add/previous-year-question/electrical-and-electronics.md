<!-- TOC START -->
**Table of Contents** — 7 subtopics · 41 questions

MCQ **previous-year questions** for **Electrical And Electronics**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Transistors, Op-Amps & Amplifier Circuits (10)](#transistors-op-amps--amplifier-circuits-10)
- [Power Systems & Generation (8)](#power-systems--generation-8)
- [Semiconductor Devices & Diodes (7)](#semiconductor-devices--diodes-7)
- [Signals & Systems (7)](#signals--systems-7)
- [Circuits & Components (5)](#circuits--components-5)
- [Circuit Analysis & Network Theorems (3)](#circuit-analysis--network-theorems-3)
- [Electromagnetic Fields (1)](#electromagnetic-fields-1)

<!-- TOC END -->

---

## Transistors, Op-Amps & Amplifier Circuits (10)

1. **A dynamic RAM consists of** *[nipu bhai mcq 751]*  
   (a) 6 transistors  
   (b) 2 transistors and 2 capacitors  
   (c) 1 transistor and 1 capacitor  
   (d) None of these

   answer: c — 1 transistor and 1 capacitor  
   explanation: One DRAM cell is just a single transistor acting as a switch plus a single capacitor holding the charge that represents the bit. That tiny cell is why DRAM is so dense and cheap; an SRAM cell needs about six transistors.

2. **What are the correct names of the three terminal connections over a Bipolar Junction Transistor?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 804]*  
   (a) Anode, Cathode, Gate  
   (b) Source, Drain, Gate  
   (c) Emitter, Base, Collector  
   (d) Positive, Negative, Neutral

   answer: c — Emitter, Base, Collector  
   explanation: A Bipolar Junction Transistor (BJT) has three terminals: ▪ Emitter: Supplies the charge carriers (electrons or holes). ▪ Base: Controls the flow of charge carriers. ▪ Collector: Collects the charge carriers.

3. **The relation between a, B in the transistor is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 851]*  
   (a) $\beta = \alpha/(1 + \alpha)$  
   (b) $\beta = 1 - \alpha$  
   (c) $\alpha = \beta^2$  
   (d) $\beta = a/(1 - \alpha)$

   answer: d — $\beta = a/(1 - \alpha)$  
   explanation: In a transistor the common-base gain α = I_C/I_E and the common-emitter gain β = I_C/I_B are linked by β = α/(1 − α) (and α = β/(1 + β)). So as α approaches 1, β becomes very large.

4. **What gate voltage needs to be applied to Enhancement-type N-channel MOSFET?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) + VDD  
   (b) −VDD  
   (c) 0  
   (d) None of the above

   answer: a — + VDD  
   explanation: An enhancement-type N-channel MOSFET has no channel until one is induced, and that needs a positive gate-to-source voltage (towards +VDD). With 0 V or a negative gate voltage it stays off.

5. **What is the value of maximum efficiency of a transformer coupled class-A power amplifier?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) 25%  
   (b) 30%  
   (c) 50%  
   (d) 78%

   answer: c — 50%  
   explanation: A transformer-coupled class-A amplifier has a theoretical maximum collector efficiency of 50%, against only 25% for the directly coupled class-A stage, because the transformer removes the DC loss in the load.

6. **Which of the following amplifiers is used in a digital to analog converter circuit?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 914]*  
   (a) Non-inverting amplifier  
   (b) Summer circuit  
   (c) Voltage follower circuit  
   (d) Difference amplifier circuit

   answer: b — Summer circuit  
   explanation: A DAC (for example the binary-weighted resistor DAC) uses an op-amp **summing amplifier (summer)**. Each digital bit drives a resistor whose value is weighted by the bit's place value, and the summer adds these weighted currents into one analog output voltage.

7. **When a step signal input is applied to an op-amp integrator, the output will be:** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) A ramp  
   (b) A sinusoidal wave  
   (c) A rectangular wave  
   (d) A triangular wave with dc bias

   answer: a — A ramp  
   explanation: An integrator's output is proportional to the integral of its input. The integral of a constant (a step) is a straight line that grows with time, so the output is a **ramp**: Vout = −(1/RC)·∫Vin dt = −(Vin/RC)·t.

   A triangular wave would come from integrating a square wave, not a single step.

8. **Generally, the gain of a transistor amplifier falls at high frequency due to the:** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) Internal capacitance of the device  
   (b) coupling capacitor at the input  
   (c) Skin effect  
   (d) coupling capacitor at the output

   answer: a — Internal capacitance of the device  
   explanation: At high frequency, the transistor's **internal junction capacitances** (and stray wiring capacitance) have low reactance (Xc = 1/2πfC), so they bypass the signal and the gain falls.

   Coupling capacitors do the opposite: they reduce the gain at **low** frequency, where their reactance is high.

9. **With zero volts on both inputs, what is the ideal output of an operational amplifier?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 972]*  
   (a) Equal to zero  
   (b) Same as positive input voltage  
   (c) None of the above  
   (d) Same as negative input voltage

   answer: a — Equal to zero  
   explanation: The output of an ideal op-amp is $V_o = A \cdot V_d$, where A is the open-loop gain and $V_d = V_1 - V_2$ is the difference between the two input voltages.

   With zero volts on both inputs, $V_1 = 0$ and $V_2 = 0$, so $V_d = 0 - 0 = 0$ and $V_o = A \times 0 = 0$.

   So an ideal op-amp gives an output **equal to zero**. (A real op-amp may show a small output because of its offset voltage.)

10. **With zero volts on both inputs, what is the ideal output of an Operational Amplifier?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1002]*  
   (a) Equal to Zero  
   (b) Same as positive input voltage  
   (c) None of the above  
   (d) Same as negative input voltage

   answer: a — Equal to Zero  
   explanation: Output voltage of an ideal op-amp: $V_o = A \cdot V_d$

   - $A$ = open-loop gain of the op-amp
   - $V_d = V_1 - V_2$ = difference between the two input voltages

   With zero volts on both inputs, $V_1 = 0$ and $V_2 = 0$, so $V_d = 0 - 0 = 0$.

   So $V_o = A \times 0 = 0$. An ideal op-amp amplifies only the **difference** between its inputs, so with zero volts on both inputs the output is ideally **zero**.

## Power Systems & Generation (8)

1. **Which device is used to protect an electrical circuit from excessive current?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Circuit Breaker  
   (b) Fuse  
   (c) Transformer  
   (d) Resistor

   answer: a — Circuit Breaker  
   explanation: a Circuit Breaker – অতিরিক্ত current হলে circuit স্বয়ংক্রিয়ভাবে বন্ধ করে; এটিও protection device. (b) Fuse – অতিরিক্ত current হলে fuse-এর wire গলে গিয়ে circuit বিচ্ছিন্ন করে, ফলে circuit রক্ষা পায়। (c) Transformer – AC voltage বাড়ায় বা কমায়; circuit protection-এর প্রধান কাজ নয়। (d) Resistor – Current-এর প্রবাহ নিয়ন্ত্রণ/সীমিত করে; protection device হিসেবে ব্যবহৃত হয় না।

2. **The power factor of a purely resistive load is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 858]*  
   (a) 1  
   (b) 0  
   (c) -1  
   (d) ∞

   answer: c — -1  
   explanation: For a purely resistive load the current is in phase with the voltage, so the phase angle is 0° and the power factor cosφ = 1. NOTE: the book keys −1, which is wrong — the answer is 1.

3. **In a step-down transformer, there is a change of 15 A in the load current. This results in a change of supply current of:** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) Less than 15 A  
   (b) Greater than 21 A  
   (c) More than 15 A  
   (d) None of the above

   answer: a — Less than 15 A  
   explanation: In a transformer, the currents are in the inverse ratio of the turns: I₁/I₂ = N₂/N₁.

   A step-down transformer has N₁ > N₂, so the primary (supply) current is smaller than the secondary (load) current. A 15 A change on the load side therefore produces a change of 15 × (N₂/N₁) A on the supply side, which is **less than 15 A**.

4. **Impedance and capacitance of a transmission line depend upon:** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
   (a) current in the line alone  
   (b) voltage in the line alone  
   (c) Both current and voltage  
   (d) physical configuration of conductors in space

   answer: d — physical configuration of conductors in space  
   explanation: The inductance (and so the impedance) and the capacitance of a transmission line are set by its geometry: the conductor size, the spacing between conductors, their height above ground and how they are arranged.

   They do **not** depend on how much current flows or what voltage is applied, so options (a), (b) and (c) are wrong.

5. **The use of a high-speed circuit breaker:** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) reduces the short-circuit current  
   (b) increases the short-circuit current  
   (c) improves system stability  
   (d) decreases system stability

   answer: c — improves system stability  
   explanation: A high-speed circuit breaker clears a fault very quickly. The shorter the fault lasts, the less the generators swing out of step, so the power system's (transient) **stability improves**.

   The breaker does not change the size of the short-circuit current itself; that is decided by the system impedance (or by current-limiting reactors).

6. **For successful operation of two single-phase transformers connected in parallel, the most essential condition is that their:** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) Percentage impedances are equal  
   (b) Polarities are properly connected  
   (c) Turns ratios are exactly equal  
   (d) KVA ratings are equal

   answer: b — Polarities are properly connected  
   explanation: The book marks (d), but the correct answer is (b). If the polarities are connected wrongly, the two secondaries are in series against each other around the loop, which is a dead short circuit, so parallel operation is impossible. That is why correct **polarity** is the one condition that must be met.

   Equal percentage impedances and equal turns ratios are only desirable: if they differ slightly, the transformers still work, just with unequal load sharing or a small circulating current. Equal KVA ratings are **not** required at all; transformers of different ratings are paralleled routinely.

7. **Which device converts mechanical energy into electrical energy?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 973]*  
   (a) Solar cell  
   (b) Motor  
   (c) Generator  
   (d) Chemical cell

   answer: c — Generator  
   explanation: An **electric generator** converts mechanical energy (a turning shaft) into electrical energy by electromagnetic induction.

   A motor does the opposite (electrical → mechanical), a solar cell converts light into electricity, and a chemical cell converts chemical energy into electricity.

8. **Which device converts mechanical energy into electrical energy?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1004]*  
   (a) Solar cell  
   (b) Motor  
   (c) Generator  
   (d) Chemical cell

   answer: c — Generator  
   explanation: An electric **generator** turns mechanical energy (a spinning shaft) into electrical energy. A motor does the opposite (electrical to mechanical), a solar cell converts light to electricity, and a chemical cell converts chemical energy to electricity.

## Semiconductor Devices & Diodes (7)

1. **Memory consisting of electronic circuits attached into silicon chip is known as** *[nipu bhai mcq 751]*  
   (a) Magnetic core memory  
   (b) Semiconductor memory  
   (c) Thin film memory  
   (d) None of these

   answer: b — Semiconductor memory  
   explanation: Memory built as electronic circuits on a silicon chip is called semiconductor memory — RAM and ROM are both of this kind. Magnetic core and thin film were the older, pre-chip technologies.

2. **Which semiconductor material is most commonly used in electronic devices?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) Copper  
   (b) Silicon  
   (c) Aluminum  
   (d) Iron

   answer: b — Silicon  
   explanation: Silicon is the dominant semiconductor material used in modern integrated circuits and electronic devices. Why silicon? ▪ Abundant ▪ Relatively inexpensive ▪ Good thermal stability ▪ Electrical properties can be controlled through doping ▪ Forms high-quality silicon dioxide (SiO₂), important in semiconductor fabrication

3. **Working principle of a Tunnel Diode:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 848]*  
   (a) Quantum mechanical tunneling  
   (b) Zener breakdown  
   (c) Avalanche breakdown  
   (d) lonization tunneling

   answer: a — Quantum mechanical tunneling  
   explanation: A Tunnel Diode works based on the principle of quantum mechanical tunneling. It is a heavily doped p-n junction, which creates a very thin depletion region. Because the depletion layer is extremely thin, electrons can tunnel through the potential barrier even when they normally would not have enough energy to cross it.

4. **What is the work of a rectifier?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Converts DC to AC  
   (b) Converts AC to DC  
   (c) Stores Electrical Energy  
   (d) Increases Voltage

   answer: b — Converts AC to DC  
   explanation: A **rectifier** (built from diodes) converts alternating current (AC) into direct current (DC).

   Converting DC to AC is the job of an *inverter*; storing energy is a capacitor/battery; increasing voltage is a step-up transformer.

5. **What should be true for a Zener diode?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) Reverse bias for amplifying  
   (b) Operates in forward bias only  
   (c) Works in reverse breakdown region  
   (d) Used for rectification

   answer: c — Works in reverse breakdown region  
   explanation: A Zener diode is made to work in the **reverse breakdown region**. Once the reverse voltage reaches the Zener voltage, the voltage across it stays almost constant, which is why it is used as a voltage regulator. It is not an amplifier, it does not work in forward bias only, and rectification is the job of an ordinary PN diode.

6. **A Zener diode is a ______ conducting device.** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Unidirectional  
   (b) Bidirectional  
   (c) Multidirectional  
   (d) Tri-directional

   answer: b — Bidirectional  
   explanation: A Zener diode conducts in the forward direction like a normal diode. It also conducts in the reverse direction once the Zener breakdown voltage is reached. This two-way conduction makes it **bidirectional**, unlike an ordinary unidirectional diode.

7. **Which device is needed to convert AC to DC?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 889]*  
   (a) Transformer  
   (b) Rectifier  
   (c) Inverter  
   (d) Amplifier

   answer: b — Rectifier  
   explanation: A **rectifier**, usually made of diodes, lets current flow in one direction only and so converts AC to DC. A transformer changes the AC voltage level, an inverter does the opposite job (DC to AC), and an amplifier increases signal strength.

## Signals & Systems (7)

1. **Which of the following is an appropriate explanation of feedback control?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 880]*  
   (a) It performs control in a fixed order regardless of changes in the system.  
   (b) It performs control so that the output stays close to the target value.  
   (c) It performs control only when the system stops.  
   (d) It performs control without using the output information.

   answer: b — It performs control so that the output stays close to the target value.  
   explanation: **Feedback control** measures the actual output of a system and compares it with the desired target. If there is a difference (error), the system adjusts its operation to reduce the error and keep the output close to the target.

   Options (a) and (d) describe *sequence control* or *open-loop control*, which do not use the output.

2. **A sine wave is offset 1/6 cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976]*  
   (a) 60° and 1.046 rad  
   (b) 30° and 0.5236 rad  
   (c) 90° and 2.046 rad  
   (d) 360° and 6.2832 rad

   answer: a — 60° and 1.046 rad  
   explanation: One complete cycle is 360°, so $\frac{1}{6}$ cycle is:

   $\frac{1}{6} \times 360^\circ = 60^\circ$

   In radians: $60 \times \frac{2\pi}{360} = \frac{\pi}{3} \approx 1.047$ rad.

   Option (a) matches (the book rounds it to 1.046 rad). 30° = 0.5236 rad is 1/12 cycle, not 1/6.

3. **What is the bandwidth required for a signal transmitting at 12 Mbps using QPSK (d = 0)?** *[Sonali, Janata and RAKUB Assistant Engineer (IT)/ Assistant Hardware Maintenance Engineer/ Assistant Maintenance Engineer 2020 nipu bhai mcq 976]*  
   (a) 2 MHz  
   (b) 4 MHz  
   (c) 6 MHz  
   (d) None of the above

   answer: c — 6 MHz  
   explanation: For QPSK, one signal element carries 2 bits, so r = 2.

   Signal (baud) rate: S = N × (1/r) = 12 × 1/2 = 6 Mbaud.

   Bandwidth: B = (1 + d) × S = (1 + 0) × 6 = 6 MHz.

4. **A complex bandpass signal has a bandwidth of 300 kHz. What is the minimum sampling rate for this signal?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) 600,000 samples per second  
   (b) 60,000 samples per second  
   (c) 600 kHz  
   (d) None of the above

   answer: a — 600,000 samples per second  
   explanation: By the Nyquist idea used in this exam, the sampling rate must be at least twice the bandwidth:

   Sampling rate = 2 × 300 kHz = **600,000 samples per second**.

   Note: strictly, for a bandpass signal the exact minimum depends on where the band sits in the spectrum (Forouzan says it cannot be found without knowing the highest frequency), but the intended exam answer is 2 × bandwidth.

5. **Which one is not a purpose of modulation in a communication system?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 992]*  
   (a) To reduce antenna size  
   (b) To save energy to transmit information  
   (c) To transmit signals from various sources  
   (d) To make the system simpler and cost effective

   answer: d — To make the system simpler and cost effective  
   explanation: The book marks (c), but sending signals from various sources over one channel is **multiplexing**, which is a standard purpose of modulation (each source gets its own carrier frequency).

   Purposes of modulation include: reducing antenna size, avoiding mixing of signals, multiplexing, increasing communication range, and radiating power more efficiently (improving reception). Modulation adds modulator and demodulator circuits, so it does **not** make the system simpler; option (d) is the one that is not a purpose.

6. **What is the output power in watts of the following three-stage system?** *[Sonali & Janata Bank Ltd. Assistant Maintenance Engineer 2020 nipu bhai mcq 995]*
   ```text
   Pin = -12 dBm ===> [ 40 dB ] ===> [ -35 dB ] ===> [ 25 dB ] ===> Pout
   ```

   (a) 0.431 Watt  
   (b) 0.5 Watt  
   (c) 18 Watt  
   (d) 0.0631 Watt

   answer: d — 0.0631 Watt  
   explanation: Gains and losses in decibels simply add:

   P_out = −12 + 40 − 35 + 25 = **18 dBm**

   Convert: 10^(18/10) mW ≈ 63.1 mW = **0.0631 W**.

   Here the input level is taken in dBm (relative to 1 mW); 18 W would be wrong because a dB value is not a power in watts.

7. **A sine wave is offset 1/6 cycle with respect to time 0. What is its phase in degrees and radians?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1006]*  
   (a) 60° and 1.046 rad  
   (b) 30° and 0.5236 rad  
   (c) 90° and 2.046 rad  
   (d) 360° and 6.2832 rad

   answer: a — 60° and 1.046 rad  
   explanation: One complete cycle is 360°, so 1/6 cycle is:

   $\frac{1}{6} \times 360^\circ = 60^\circ$

   In radians: $60 \times \frac{2\pi}{360} = \frac{\pi}{3} \approx 1.046$ rad (more exactly 1.047 rad).

## Circuits & Components (5)

1. **Which instrument is used to measure the insulation resistance of an electrical circuit?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 802]*  
   (a) Fault Tester  
   (b) Megger  
   (c) Digital Multimeter  
   (d) Wattmeter

   answer: b — Megger  
   explanation: a Fault Tester – Electrical circuit-এর fault/ত্রুটি শনাক্ত করতে ব্যবহৃত হয়। (b) Megger – Electrical circuit-এর insulation resistance মাপতে ব্যবহৃত হয়। (c) Digital Multimeter – সাধারণত Voltage, Current ও Resistance মাপতে ব্যবহৃত হয়। (d) Wattmeter – Electrical Power (Watt) মাপতে ব্যবহৃত হয়।

2. **The phase difference between voltage and current in a series RLC circuit with** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   R = 100 Ω, XL = 300 Ω and XC = 100 Ω is: (49th Special BCS-2025 Information and Communication Technology (281) Exam: 10.10.2025) [nipu bhai mcq 849]

   (a) 0°  
   (b) 90°  
   (c) 45°  
   (d) 60°

   answer: d — 60°  
   explanation: For a series RLC circuit, the phase angle is: tan φ = (XL - XC) / R Given: R = 100 Ω XL = 300 Ω XC = 100 Ω So, tan φ = (300 - 100) / 100 = 200 / 100 = 2 Therefore, φ = tan⁻¹(2) ≈ 63.4°

3. **The relationship between line voltage (VL) and phase voltage (VP) is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) VL = VP  
   (b) VL = VP  
   (c) VL = VP /  
   (d) VL = 3VP

   answer: b — VL = VP  
   explanation: To determine the correct relationship, it is important to distinguish between the two primary three-phase circuit configurations: ▪ \*\*Star (Y) Connection:\*\* The line voltage is √3 times the phase voltage (VL = √3VP ). ▪ \*\*Delta (Δ) Connection:\*\* The line voltage is equal to the phase voltage (VL = VP).

4. **What does inductance depend on?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 887]*  
   (a) Number of turns in the coil  
   (b) Permeability of the core material  
   (c) Cross-sectional area of the coil  
   (d) All of the above

   answer: d — All of the above  
   explanation: The inductance of a coil is $L = \dfrac{\mu N^2 A}{l}$, where N is the number of turns, μ the permeability of the core, A the cross-sectional area and l the length of the coil. All three listed factors appear in the formula, so the answer is **All of the above**.

5. **A circuit has two different voltage sources connected in a series-opposing form. What is the total source voltage if the sources are rated at 6 V and 9 V?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 927]*  
   (a) 3 V  
   (b) 16 V  
   (c) 7.5 V  
   (d) 8 V

   answer: a — 3 V  
   explanation: In **series-opposing** form the two sources push current in opposite directions, so their voltages subtract: 9 V - 6 V = **3 V**.

   In series-aiding form they would add: 9 V + 6 V = 15 V.

## Circuit Analysis & Network Theorems (3)

1. **Which of the following is true for the Superposition Theorem?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 856]*  
   (a) Duality  
   (b) Linearity  
   (c) Reciprocity  
   (d) Non-linearity

   answer: b — Linearity  
   explanation: Superposition only holds for linear circuits: the response to several sources equals the sum of the responses to each source taken alone, which is exactly the property of linearity.

2. **The impedance of a series RLC circuit:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 860]*  
   (a) $R + j(X_L + X_C)$  
   (b) $R(X_L + X_C)$  
   (c) $\sqrt{R^2 + (X_L - X_C)^2}$  
   (d) $R^{2+}(X_L + X_C)^2$

   answer: c — $\sqrt{R^2 + (X_L - X_C)^2}$  
   explanation: For a series RLC circuit the impedance magnitude is |Z| = √(R² + (X_L − X_C)²), since the inductive and capacitive reactances are in opposite directions and partly cancel. At X_L = X_C the circuit is at resonance and |Z| = R.

3. **In the given circuit, resistors of 10 Ω, 20 Ω and 30 Ω are connected in parallel, and a voltage source of 60 V is applied across them. What is the equivalent current flowing from the voltage source?** *[Bangladesh Bank Assistant Director (ICT) 07.02.2025 nipu bhai mcq 885]*  
   (a) 8 A  
   (b) 9 A  
   (c) 11 A  
   (d) 12 A

   answer: c — 11 A  
   explanation: The book marks (d), but the correct answer is (c).

   In parallel, every resistor has the full 60 V across it, so add the branch currents (I = V/R):

   - 60 / 10 = 6 A
   - 60 / 20 = 3 A
   - 60 / 30 = 2 A

   Total current = 6 + 3 + 2 = **11 A**.

   Check with the equivalent resistance: 1/R = 1/10 + 1/20 + 1/30 = 11/60, so R = 60/11 Ω and I = 60 ÷ (60/11) = 11 A.

## Electromagnetic Fields (1)

1. **Which of the following statements holds true for the divergence of electric and magnetic flux densities?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 916]*  
   (a) Both are zero  
   (b) These are zero for static flux densities but non-zero for time-varying flux densities  
   (c) It is zero for electric flux densities  
   (d) It is zero for magnetic flux densities

   answer: d — It is zero for magnetic flux densities  
   explanation: Maxwell's equations give:

   - ∇·**D** = ρᵥ (Gauss's law): the divergence of electric flux density equals the free charge density, so it is not zero wherever charge exists.
   - ∇·**B** = 0 (Gauss's law for magnetism): the divergence of magnetic flux density is **always zero**, because isolated magnetic poles (monopoles) do not exist.

   This holds for both static and time-varying fields, so only option (d) is true.
