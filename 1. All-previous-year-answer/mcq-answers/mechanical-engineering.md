<!-- TOC START -->
**Table of Contents** — 7 subtopics · 40 questions

- [Engineering Mechanics & Strength of Materials (13)](#engineering-mechanics--strength-of-materials-13)
- [Thermodynamics & Heat Transfer (9)](#thermodynamics--heat-transfer-9)
- [Engineering Materials & Manufacturing (7)](#engineering-materials--manufacturing-7)
- [Machining & Workshop Practice (6)](#machining--workshop-practice-6)
- [Industrial & Production Engineering (3)](#industrial--production-engineering-3)
- [Engineering Drawing (1)](#engineering-drawing-1)
- [Fluid Mechanics (1)](#fluid-mechanics-1)

<!-- TOC END -->

---

## Engineering Mechanics & Strength of Materials (13)

1. **N rpm গতিতে ঘূর্ণায়মান, D ব্যাসবিশিষ্ট একটি পুলিতে তার দিয়ে সংযুক্ত বস্তুর প্রতি সেকেন্ডে রৈখিক বেল কত হবে?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) IIND/60  
   b) IIND/180  
   c) 2IIND/60  
   d) 2IIND/180

   answer: a — IIND/60  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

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

   </blockquote>
   </details>

2. **কোন বস্তুকে টানা বল (tension force) দিয়ে ভাঙ্গা হলে, সেই বস্তুর শূন্য লোড থেকে ব্রেকিং লোড পর্যন্ত স্ট্রেইস, স্ট্রেইন কার্ডের অন্তর্গত এরিয়াকে কী বলা হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 60 (ET: BUET)]*  
   a) মডুলাস অব ইলাস্টিসিটি  
   b) মডুলাস অব টাফনেস  
   c) মডুলাস অব রিজিডিটি  
   d) উপরের কোনটিই নয়

   answer: b — মডুলাস অব টাফনেস  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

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

   </blockquote>
   </details>

3. **একটি পাতলা বেলনাকার (cylindrical) প্রেসার ভেসেলের লঙ্গিটিউডিনাল স্ট্রেস ও সারকামফারেনশিয়াল স্ট্রেস এর অনুপাত কত হয়?** *[BTCL Junior Assistant Manager (JAM) 2022 compact it 61 (ET: BUET)]*  
   a) \frac{1}{2}  
   b) 1  
   c) 2  
   d) 3

   answer: a — \frac{1}{2}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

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

   </blockquote>
   </details>

4. **Moment of Inertia এর একক হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*  
   (ক) \text{mm}^4  
   (খ) \text{mm}^3  
   (গ) \text{mm}^2  
   (ঘ) \text{mm}^5

   answer: ক — \text{mm}^4  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) mm⁴.** Area moment of inertia is area multiplied by distance squared, so its unit is length to the fourth power (mm⁴ or m⁴).

   In strength of materials, **moment of inertia** usually means the **second moment of area** ($I$). It tells how the area of a cross-section is spread around an axis, and so how strongly a beam resists bending. It is defined as:

   $$I = \int y^2 \, dA$$

   Each small area $dA$ (unit mm²) is multiplied by the square of its distance $y$ from the axis (unit mm²). So the unit is mm² × mm² = **mm⁴**. For example, a rectangle of width $b$ and depth $d$ has $I = bd^3/12$, which is clearly length⁴.

   Note: the **mass** moment of inertia used in dynamics (rotation) is $I = \sum m r^2$, with unit **kg·m²**. In a mechanics/strength question that gives only length units, the area moment of inertia is meant.

   Why the other options are wrong:

   - **(খ) mm³** — unit of **section modulus** $Z = I/y$ (and of volume).
   - **(গ) mm²** — unit of **area**.
   - **(ঘ) mm⁵** — no common section property has this unit.

   **Remember for the exam**

   | Property | Formula | Unit |
   |---|---|---|
   | Area | A | mm² |
   | First moment of area | A·ȳ | mm³ |
   | Area moment of inertia | ∫y²dA | mm⁴ |
   | Polar moment of inertia | J = Iₓ + I_y | mm⁴ |
   | Section modulus | Z = I/y_max | mm³ |
   | Radius of gyration | k = √(I/A) | mm |
   | Mass moment of inertia | Σmr² | kg·m² |

   - Rectangle: $I = bd^3/12$; solid circle: $I = \pi D^4/64$.

   </blockquote>
   </details>

5. **শিয়ার পীড়ন ও শিয়ার বিকৃতি এর অনুপাত হলো–** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) পয়সনের অনুপাত  
   (খ) বাল্ক মডুলাস  
   (গ) মডুলাস অফ রিজিডিটি  
   (ঘ) মডুলাস অফ ইলাস্টিসিটি

   answer: গ — মডুলাস অফ রিজিডিটি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Modulus of rigidity.** Shear stress divided by shear strain, within the elastic limit, is the modulus of rigidity (also called shear modulus, symbol G or C).

   When forces act **parallel** to a surface, they try to make one layer slide over another. The force per unit area is **shear stress** ($\tau$). The resulting change in the right angle of the element (in radians) is **shear strain** ($\gamma$). Within the elastic limit, Hooke's law says these are proportional:

   $$\tau = G\,\gamma \quad\Rightarrow\quad G = \frac{\tau}{\gamma}$$

   $G$ is the **modulus of rigidity**. It shows how stiff a material is against twisting and shearing. It is used in shaft (torsion) design: $\dfrac{T}{J} = \dfrac{G\theta}{L}$. For steel, $G \approx 80$ GPa.

   Why the other options are wrong:

   - **(ক) Poisson's ratio** — lateral strain ÷ longitudinal strain; it has no unit.
   - **(খ) Bulk modulus (K)** — direct (volumetric) stress ÷ volumetric strain.
   - **(ঘ) Modulus of elasticity (E)** — normal (tensile or compressive) stress ÷ normal strain (Young's modulus).

   **Remember for the exam**

   | Constant | Ratio | Symbol |
   |---|---|---|
   | Young's modulus | normal stress / normal strain | E |
   | Modulus of rigidity | shear stress / shear strain | G or C |
   | Bulk modulus | volumetric stress / volumetric strain | K |
   | Poisson's ratio | lateral strain / longitudinal strain | μ or ν |

   - Relations: $E = 2G(1+\mu)$, $E = 3K(1-2\mu)$, $E = \dfrac{9KG}{3K+G}$.
   - Poisson's ratio for most metals is 0.25–0.33; its maximum possible value is 0.5.

   </blockquote>
   </details>

6. **Degree of freedom কতটি?** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) ৯টি  
   (খ) ১২টি  
   (গ) ১১টি  
   (ঘ) ১৮টি

   answer: none of the printed options is correct — see the explanation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **No answer can be confirmed.** The question asks "how many degrees of freedom?" but does not say *of what* — the figure or system it refers to is missing from the paper. Without it, none of the options (9, 12, 11, 18) can be checked, so the answer is left blank.

   **Degree of freedom (DOF)** is the number of independent values (coordinates) needed to fix the position of a body or a mechanism completely. The answer always depends on the system:

   - A free particle in a plane: 2 (x, y). In space: 3 (x, y, z).
   - A free rigid body in a plane: **3** (two translations + one rotation).
   - A free rigid body in space: **6** (three translations along x, y, z + three rotations about them).
   - Two separate free rigid bodies in space: 6 × 2 = 12, which shows how a number like 12 could come from a system the question did not describe.

   For a **planar mechanism** the DOF (mobility) is found with **Kutzbach–Grübler's equation**:

   $$F = 3(n - 1) - 2j - h$$

   where $n$ = number of links (including the fixed frame), $j$ = number of lower pairs (simple joints such as revolute or sliding pairs) and $h$ = number of higher pairs (point or line contact, like a cam).

   **Remember for the exam**

   | Result of F | Meaning |
   |---|---|
   | F = 1 | Constrained mechanism (one input gives definite motion) — e.g. four-bar chain |
   | F > 1 | Unconstrained mechanism (needs more inputs) — e.g. five-bar chain, F = 2 |
   | F = 0 | Structure (no motion) — e.g. three links pinned as a triangle |
   | F < 0 | Super-structure (statically indeterminate) |

   - For a spatial mechanism: $F = 6(n-1) - 5j_1 - 4j_2 - 3j_3 - 2j_4 - j_5$.
   - A spherical (ball) joint has 3 DOF; a revolute (hinge) joint and a prismatic (sliding) joint have 1 each.

   </blockquote>
   </details>

7. **Lami's Theorem কি ধরনের বলের ক্ষেত্রে প্রযোজ্য?** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) সমতলীয় বল  
   (খ) সমবিন্দু বল  
   (গ) সমতলীয় সমবিন্দু বল  
   (ঘ) লম্বিক বল

   answer: গ — সমতলীয় সমবিন্দু বল  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Coplanar concurrent forces.** Lami's theorem applies to **three** forces that lie in one plane (coplanar), meet at one point (concurrent) and keep that point in equilibrium.

   **Coplanar** means all forces act in the same plane. **Concurrent** means their lines of action pass through one common point. If exactly three such forces hold a body at rest, **Lami's theorem** says each force is proportional to the **sine of the angle between the other two forces**:

   $$\frac{F_1}{\sin\alpha} = \frac{F_2}{\sin\beta} = \frac{F_3}{\sin\gamma}$$

   Here $\alpha$ is the angle between $F_2$ and $F_3$ (the angle opposite $F_1$), and so on. It comes from the triangle of forces and the sine rule.

   ![Three forces F1, F2 and F3 acting at one point, with angle alpha between F2 and F3, beta between F3 and F1, and gamma between F1 and F2](images/mechanical-engineering-lamis-theorem-three-forces.png)
   *Figure: Three coplanar concurrent forces in equilibrium for Lami's theorem. Source: GeeksforGeeks.*

   A common use: finding the tensions in two strings that hold up a hanging weight.

   Why the other options are wrong:

   - **(ক) Coplanar forces** — not enough; coplanar forces that do not meet at one point (non-concurrent) can also cause rotation, so Lami's theorem does not apply.
   - **(খ) Concurrent forces** — not enough; concurrent forces may lie in 3-D space, not in one plane.
   - **(ঘ) Perpendicular forces** — the theorem is not limited to forces at right angles.

   **Remember for the exam**

   - Lami's theorem works only for **exactly three** coplanar concurrent forces **in equilibrium**.
   - Conditions of equilibrium for coplanar concurrent forces: $\sum F_x = 0$, $\sum F_y = 0$.
   - For coplanar non-concurrent forces add $\sum M = 0$.
   - Triangle law of forces: three forces in equilibrium can be drawn as the sides of a closed triangle taken in order.
   - Polygon law: more than three forces in equilibrium form a closed polygon.

   </blockquote>
   </details>

8. **রেডিয়াস অফ জাইরেশন (k) হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) \sqrt{\frac{A}{I}}  
   (খ) \sqrt{\frac{I}{A}}  
   (গ) \sqrt{AI}  
   (ঘ) \sqrt{\frac{I}{AI}}

   answer: খ — \sqrt{\frac{I}{A}}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) √(I/A).** The radius of gyration is defined by $I = A\,k^2$, so $k = \sqrt{I/A}$.

   The **radius of gyration** ($k$) is the distance from an axis at which the **whole area** of a section could be imagined to be concentrated without changing its moment of inertia. In other words, if you squeezed all of the area $A$ into a thin strip at distance $k$ from the axis, the moment of inertia would still be $I$:

   $$I = A\,k^2 \quad\Rightarrow\quad k = \sqrt{\frac{I}{A}}$$

   Its unit is length (mm), because mm⁴ ÷ mm² = mm², and the square root gives mm. It is very important in **column** design: Euler's buckling load depends on the **slenderness ratio** $L_e/k$. The smaller $k$, the easier the column buckles.

   Check the units of the wrong options:

   - **(ক) √(A/I)** — gives 1/mm, which is not a length.
   - **(গ) √(AI)** — gives mm³, not a length.
   - **(ঘ) √(I/AI)** — simplifies to √(1/A) = 1/mm, not a length.

   **Remember for the exam**

   | Section | I (about centroid) | k |
   |---|---|---|
   | Solid circle, dia D | πD⁴/64 | D/4 |
   | Rectangle b × d (about horizontal axis) | bd³/12 | d/√12 ≈ 0.289d |
   | Hollow circle D, d | π(D⁴ − d⁴)/64 | √(D² + d²)/4 |

   - Slenderness ratio = effective length ÷ least radius of gyration ($L_e/k_{min}$).
   - For a mass: $I = M k^2$ (mass moment of inertia).

   </blockquote>
   </details>

9. **D ব্যাস বিশিষ্ট একটি সলিড শ্যাফটের সেকশন মডুলাস হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) \frac{\pi D^3}{64}  
   (খ) \frac{\pi D^3}{32}  
   (গ) \frac{\pi D^3}{16}  
   (ঘ) \frac{\pi D^3}{64}

   answer: খ — \frac{\pi D^3}{32}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) πD³/32.** The section modulus of a solid circular section is $Z = I/y_{max} = \dfrac{\pi D^4/64}{D/2} = \dfrac{\pi D^3}{32}$.

   **Section modulus** ($Z$) tells how strong a cross-section is in **bending**. It is the moment of inertia about the neutral axis divided by the distance from the neutral axis to the farthest fibre:

   $$Z = \frac{I}{y_{max}}, \qquad M = \sigma\,Z$$

   so for a given allowable stress $\sigma$, a bigger $Z$ means the beam or shaft can carry a bigger bending moment $M$.

   For a solid circle of diameter $D$:

   - Step 1: $I = \dfrac{\pi D^4}{64}$
   - Step 2: farthest fibre is at the surface, $y_{max} = D/2$
   - Step 3: $Z = \dfrac{\pi D^4}{64} \times \dfrac{2}{D} = \dfrac{\pi D^3}{32}$

   Why the other options are wrong:

   - **(ক)/(ঘ) πD³/64** — confuses Z with I (I has πD⁴/64); the divisor 64 is wrong for Z.
   - **(গ) πD³/16** — this is the **polar section modulus** $Z_p = J/(D/2)$ used in **torsion**, from $T = \tau \dfrac{\pi D^3}{16}$.

   **Remember for the exam**

   | Section | Z (bending) |
   |---|---|
   | Solid circle | πD³/32 |
   | Hollow circle | π(D⁴ − d⁴)/(32D) |
   | Rectangle b × d | bd²/6 |
   | Square side a | a³/6 |

   - Polar moment of inertia of solid shaft $J = \pi D^4/32$; torque $T = \dfrac{\pi}{16}\tau D^3$.
   - Bending moment $M = \dfrac{\pi}{32}\sigma D^3$.

   </blockquote>
   </details>

10. **কিসের ভিত্তিতে শ্যাফট ডিজাইন করা হয়?** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) স্ট্রেন্থ  
   (খ) রিজিডিটি  
   (গ) স্ট্রেন্থ ও রিজিডিটি  
   (ঘ) ক, খ, গ এর কোনটি নয়

   answer: গ — স্ট্রেন্থ ও রিজিডিটি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Strength and rigidity.** A shaft is designed so that it does not fail under the load (strength) and does not twist or bend too much (rigidity).

   A **shaft** is a rotating machine part that carries power from one place to another, for example from a motor to a pump. It is loaded by **torque** (twisting), and often also by **bending** from pulleys and gears.

   - **Design for strength** — the shear stress (and bending stress) in the shaft must stay below the allowable value, so the shaft does not break. Torsion equation: $T = \dfrac{\pi}{16}\tau D^3$.
   - **Design for rigidity (stiffness)** — even a strong shaft is useless if it twists too much, because gears go out of mesh and timing is lost. So the **angle of twist** is limited (a common limit is about 0.25° per metre length): $\dfrac{T}{J} = \dfrac{G\theta}{L}$. Lateral deflection is also limited so that bearings and gears work properly.

   Both checks are done, and the **larger** diameter is chosen. For long shafts, rigidity often decides the size.

   Why the other options are wrong:

   - **(ক) Strength only** and **(খ) Rigidity only** — each is half of the design; a real shaft must satisfy both.
   - **(ঘ) None** — wrong because (গ) is correct.

   **Remember for the exam**

   - Torsion equation: $\dfrac{T}{J} = \dfrac{\tau}{r} = \dfrac{G\theta}{L}$.
   - Power transmitted: $P = \dfrac{2\pi N T}{60}$ (N in rpm, T in N·m, P in W).
   - For the same weight, a **hollow shaft** is stronger and stiffer than a solid shaft.
   - Combined bending and torsion: equivalent torque $T_e = \sqrt{M^2 + T^2}$, equivalent bending moment $M_e = \tfrac{1}{2}(M + \sqrt{M^2 + T^2})$.
   - Common shaft material: mild steel / plain carbon steel.

   </blockquote>
   </details>

11. **প্রধান তলে শিয়ার স্ট্রেস হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) সর্বোচ্চ  
   (খ) সর্বনিম্ন  
   (গ) সর্বোচ্চ ও সর্বনিম্নএর গড়  
   (ঘ) শূন্য

   answer: ঘ — শূন্য  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) Zero.** Principal planes are, by definition, the planes on which shear stress is zero; only normal stress (the principal stress) acts on them.

   At any point in a loaded body, the stress depends on the direction of the plane you look at. As you rotate the plane, the normal stress changes. There are always planes where the normal stress reaches its **maximum** and **minimum** values. These planes are called **principal planes**, and the normal stresses on them are the **principal stresses** ($\sigma_1$, $\sigma_2$). On these planes the **shear stress is exactly zero**.

   In **Mohr's circle** (a graph of normal stress on the horizontal axis and shear stress on the vertical axis), the principal stresses are the points where the circle cuts the horizontal axis — where shear stress = 0.

   ![Mohr's circles with the principal stresses sigma 1, sigma 2 and sigma 3 lying on the horizontal normal-stress axis where shear stress is zero](images/mechanical-engineering-mohr-circle-principal-stresses.svg)
   *Figure: Mohr's circles — principal stresses lie on the σ-axis, where τ = 0. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **(ক) Maximum** — maximum shear stress acts on planes at **45°** to the principal planes, not on them.
   - **(খ) Minimum** and **(গ) Average** — shear on a principal plane is not just small; it is exactly zero.

   **Remember for the exam**

   - Principal stresses: $\sigma_{1,2} = \dfrac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\dfrac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}$
   - Position of principal planes: $\tan 2\theta_p = \dfrac{2\tau_{xy}}{\sigma_x - \sigma_y}$.
   - The two principal planes are **90°** apart.
   - Maximum shear stress $\tau_{max} = \dfrac{\sigma_1 - \sigma_2}{2}$ = radius of Mohr's circle; its plane is at 45° to the principal planes.
   - On planes of maximum shear the normal stress is **not** zero; it equals $(\sigma_1 + \sigma_2)/2$.

   </blockquote>
   </details>

12. **একটি বস্তুর দূরত্ব পরিবর্তন হারকে বলা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) ত্বরণ  
   (খ) বেগ  
   (গ) মোমেন্টাম  
   (ঘ) কোনটি নয়

   answer: খ — বেগ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Velocity.** The rate of change of position (displacement) of a body with time is its velocity. (Strictly, the rate of change of *distance* is *speed*, but speed is not among the options, so the question means velocity.)

   Two words are often confused:

   - **Distance** is the total path length travelled. It is a **scalar** (only size).
   - **Displacement** is the straight-line change in position, with direction. It is a **vector** (size + direction).

   Their rates of change with time give:

   $$\text{speed} = \frac{\text{distance}}{\text{time}}, \qquad \vec{v} = \frac{d\vec{s}}{dt} \ (\text{velocity})$$

   Velocity has unit m/s. If a car moves 100 m north in 10 s, its velocity is 10 m/s north.

   Why the other options are wrong:

   - **(ক) Acceleration** — rate of change of **velocity**, $a = dv/dt$ (unit m/s²).
   - **(গ) Momentum** — mass × velocity, $p = mv$ (unit kg·m/s); it is not a rate of change of distance.
   - **(ঘ) None** — not chosen, because velocity is the standard textbook answer here.

   **Remember for the exam**

   | Quantity | Definition | Scalar/Vector | SI unit |
   |---|---|---|---|
   | Speed | distance / time | Scalar | m/s |
   | Velocity | displacement / time | Vector | m/s |
   | Acceleration | change in velocity / time | Vector | m/s² |
   | Momentum | mass × velocity | Vector | kg·m/s |
   | Force | rate of change of momentum | Vector | N |

   - Equations of motion: $v = u + at$, $s = ut + \tfrac{1}{2}at^2$, $v^2 = u^2 + 2as$.
   - Slope of a displacement–time graph = velocity; slope of a velocity–time graph = acceleration; area under a v–t graph = displacement.

   </blockquote>
   </details>

13. **একটি সেকশনের যখন শেয়ার ফোর্স শূন্য তখন বেন্ডিং মোমেন্ট।** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (ক) শূন্য  
   (খ) সর্বোচ্চ  
   (গ) সর্বনিম্ন  
   (ঘ) সর্বনিম্ন অথবা সর্বোচ্চ

   answer: ঘ — সর্বনিম্ন অথবা সর্বোচ্চ  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) Minimum or maximum.** Where the shear force is zero (or changes sign), the bending moment has a maximum or a minimum value.

   **Shear force (SF)** at a section of a beam is the total vertical force on one side of the section. **Bending moment (BM)** is the total moment of those forces about the section. The two are related by:

   $$\frac{dM}{dx} = V$$

   This says the **slope** of the bending moment diagram equals the shear force. From calculus, a function has a maximum or minimum where its slope is zero. So where $V = 0$ (or where the shear force diagram crosses the zero line), $dM/dx = 0$ and the bending moment is a **local maximum or minimum**. This is how engineers find the section of **maximum bending moment** for beam design.

   ![Simply supported beam with a point load P, its shear force diagram T changing sign at x = a, and its bending moment diagram Mf peaking at x = a](images/mechanical-engineering-simply-supported-beam-sfd-bmd.svg)
   *Figure: Simply supported beam with a point load. The shear force (T) changes sign under the load, and the bending moment (Mf) is maximum there. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **(ক) Zero** — BM is zero at simple supports and free ends, not where SF is zero.
   - **(খ) Maximum** alone and **(গ) Minimum** alone — each is only half the truth; the point can be either, so (ঘ) is the complete answer. (Many books say "maximum", because in common beams it is the maximum.)

   **Remember for the exam**

   - $\dfrac{dV}{dx} = -w$ (load intensity) and $\dfrac{dM}{dx} = V$.
   - **Point of contraflexure**: where the BM changes sign (BM = 0) — found in overhanging beams.
   - Simply supported beam, central point load W: max BM = $WL/4$.
   - Simply supported beam, UDL w: max BM = $wL^2/8$ at mid-span.
   - Cantilever, end point load W: max BM = $WL$ at the fixed end; with UDL: $wL^2/2$.
   - Under a UDL, SFD is linear and BMD is parabolic; under point loads only, SFD is stepped and BMD is straight lines.

   </blockquote>
   </details>

## Thermodynamics & Heat Transfer (9)

1. **আপেক্ষিক তাপের একক কি ?** *[Rural Power Company Limited (RPCL) Sub-Assistant Engineer 25.04.2025 bitbox it book 46 (ET: BUET)]*
   ক. \text{J/Kg}
   খ. \text{Pa-5}
   গ. \text{J/Kg-K}
   ঘ. উপরের সবগুলি

   answer: গ — \text{J/Kg-K}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) J/kg-K.** Specific heat is heat energy per unit mass per unit rise in temperature, so its unit is joule per kilogram per kelvin.

   **Specific heat** (or *specific heat capacity*, symbol $c$) is the heat needed to raise the temperature of **1 kg** of a substance by **1 K** (or 1 °C). It comes from the heat equation:

   $$Q = m \, c \, \Delta T \quad\Rightarrow\quad c = \frac{Q}{m\,\Delta T}$$

   Here $Q$ is heat in joules (J), $m$ is mass in kilograms (kg) and $\Delta T$ is the temperature change in kelvin (K). Dividing J by kg and by K gives **J/(kg·K)**, written J kg⁻¹ K⁻¹.

   Why the other options are wrong:

   - **(ক) J/kg** has no temperature part. It is the unit of *specific latent heat* or *specific energy*, not specific heat.
   - **(খ) Pa-5** is not a unit of heat at all; Pa (pascal) is a unit of pressure.
   - **(ঘ) All of the above** is wrong because only one option is correct.

   **Remember for the exam**

   | Quantity | Formula | SI unit |
   |---|---|---|
   | Heat (Q) | $Q = mc\Delta T$ | J |
   | Specific heat (c) | $Q/(m\Delta T)$ | J/(kg·K) |
   | Heat capacity (C) | $Q/\Delta T = mc$ | J/K |
   | Molar heat capacity | $Q/(n\Delta T)$ | J/(mol·K) |
   | Specific latent heat (L) | $Q/m$ | J/kg |

   - Specific heat of water ≈ 4186 J/(kg·K), or 1 cal/(g·°C) — one of the highest of common substances.
   - For gases there are two values: $C_p$ (constant pressure) and $C_v$ (constant volume); $C_p > C_v$ and $\gamma = C_p/C_v$ (about 1.4 for air).

   </blockquote>
   </details>

2. **একটি হিমায়ন চক্রের হিমায়ক কর্তৃক তাপ শোষিত হয়** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*  
   (ক) কন্ডেন্সারে  
   (খ) ইভাপোরেটরে  
   (গ) কম্প্রেসরে  
   (ঘ) থ্রোটল ভালবে

   answer: খ — ইভাপোরেটরে  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Evaporator.** In a refrigeration cycle the refrigerant takes heat from the cold space inside the evaporator, where it boils from liquid to vapour.

   A **refrigerant** is the working fluid of a refrigerator (for example R-134a or R-600a). In the common *vapour compression* cycle it flows through four parts in a closed loop:

   - **Compressor** — takes low-pressure vapour and squeezes it to high pressure and high temperature. This is where work (electric power) is put in.
   - **Condenser** — the hot vapour gives out heat to the room air and turns into liquid.
   - **Expansion (throttle) valve** — the liquid passes through a narrow opening, so its pressure and temperature drop sharply.
   - **Evaporator** — the cold, low-pressure liquid takes in heat from the food compartment and evaporates. Taking this heat is the "cooling" we want.

   The heat taken in the evaporator is called the **refrigerating effect**.

   ![Vapour compression refrigeration cycle showing compressor, condenser, expansion valve and evaporator connected in a loop, with warm air cooled at the evaporator](images/mechanical-engineering-vapor-compression-refrigeration-cycle.png)
   *Figure: Single-stage vapour compression refrigeration cycle. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **(ক) Condenser** — heat is **rejected** (given out) here, not absorbed.
   - **(গ) Compressor** — work is **added** here; it raises pressure and temperature.
   - **(ঘ) Throttle valve** — only pressure drops here; ideally no heat is exchanged (constant enthalpy process).

   **Remember for the exam**

   | Component | What happens | Process |
   |---|---|---|
   | Compressor | Work input, pressure ↑ | Isentropic compression |
   | Condenser | Heat rejected, vapour → liquid | Constant pressure |
   | Expansion valve | Pressure ↓ | Constant enthalpy (throttling) |
   | Evaporator | Heat absorbed, liquid → vapour | Constant pressure |

   - COP of refrigerator = refrigerating effect ÷ compressor work.
   - 1 ton of refrigeration (TR) = 3.5 kW (about 210 kJ/min).

   </blockquote>
   </details>

3. **এক বায়ুমন্ডলীয় চাপ সমান-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*  
   (ক) ১৪.৭ কেজি/সে.মি  
   (খ) ১ কেজি/মি.  
   (গ) ১.০৩৩ কেজি/সে.মি  
   (ঘ) ১.০৩৩ কেজি/মি

   answer: গ — ১.০৩৩ কেজি/সে.মি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) 1.033 kg/cm².** One standard atmosphere is about 1.033 kilogram-force per square centimetre. (The option prints "kg/cm", but the intended unit is kg/cm²; pressure always needs an area unit.)

   **Pressure** is force per unit area. One **standard atmosphere (atm)** is the average air pressure at sea level. It is defined as exactly **101,325 Pa**. In the older gravitational (MKS) unit, the force is in kilogram-force (kgf), where 1 kgf = 9.80665 N. So:

   $$1\ \text{atm} = \frac{101325\ \text{N/m}^2}{9.80665\ \text{N/kgf}} = 10332\ \text{kgf/m}^2 = 1.0332\ \text{kgf/cm}^2$$

   (1 m² = 10,000 cm², so 10,332 kgf/m² becomes 1.033 kgf/cm².)

   Why the other options are wrong:

   - **(ক) 14.7 kg/cm** — 14.7 is the value in **psi** (pound per square inch), not in kg/cm².
   - **(খ) 1 kg/m** — far too small and has the wrong unit.
   - **(ঘ) 1.033 kg/m** — the number is right but the unit is per metre; 1 atm is 10,332 kgf/m², not 1.033.

   **Remember for the exam**

   | 1 standard atmosphere equals |
   |---|
   | 101.325 kPa ≈ 1.01325 bar |
   | 1.033 kgf/cm² |
   | 14.7 psi |
   | 760 mm of mercury (760 torr) |
   | 10.33 m of water column |

   - 1 bar = 10⁵ Pa = 100 kPa (slightly less than 1 atm).
   - Absolute pressure = gauge pressure + atmospheric pressure.

   </blockquote>
   </details>

4. **IC ইঞ্জিনের জ্বালানী দহন ঘটে-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) সিলিন্ডারের বাইরে  
   (খ) সিলিন্ডারের অভ্যন্তরে  
   (গ) কোথাও দহন ঘটে না  
   (ঘ) উপরের কোনটি নয়।

   answer: খ — সিলিন্ডারের অভ্যন্তরে  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Inside the cylinder.** In an internal combustion (IC) engine, fuel burns inside the engine cylinder itself, and the hot gases push the piston directly.

   An **engine** turns the heat of burning fuel into mechanical work. The word *internal* tells you where the burning happens. In an IC engine (petrol or diesel), the air–fuel mixture is burned in the **combustion chamber** at the top of the cylinder. The gas pressure rises suddenly and pushes the piston down. The piston turns the crankshaft through the connecting rod. The working fluid (burning gas) and the combustion products are the same.

   In an **external combustion (EC) engine**, such as a steam engine, the fuel burns **outside** in a boiler furnace. That heat makes steam, and the steam then enters the cylinder to do work.

   Why the other options are wrong:

   - **(ক) Outside the cylinder** — this describes an external combustion engine (steam engine, steam turbine).
   - **(গ) No combustion happens** — an engine that burns fuel must have combustion; IC literally means internal **combustion**.
   - **(ঘ) None of the above** — wrong, because (খ) is correct.

   **Remember for the exam**

   | Point | IC engine | EC engine |
   |---|---|---|
   | Where fuel burns | Inside cylinder | Outside (boiler) |
   | Example | Petrol, diesel engine | Steam engine, steam turbine |
   | Working fluid | Air–fuel mixture | Steam |
   | Size for same power | Smaller | Larger |

   - Petrol engine = **SI** (spark ignition), works on the **Otto** cycle.
   - Diesel engine = **CI** (compression ignition), works on the **Diesel** cycle; it has no spark plug.
   - Four-stroke order: suction → compression → power → exhaust.

   </blockquote>
   </details>

5. **যে কোন মুহূর্তে বয়লারের পানির সঠিক লেভেল জানা যায় যে যন্ত্রের সাহায্যে সেটি হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) ওয়াটার লেভেল ইন্ডিকেটর  
   (খ) ফিড চেক ভালব  
   (গ) ব্লো অফ-কক  
   (ঘ) স্টপ ভালব

   answer: ক — ওয়াটার লেভেল ইন্ডিকেটর  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Water level indicator.** The water level indicator (gauge glass) shows the exact water level inside a boiler at any moment.

   A **boiler** is a closed vessel that turns water into steam. The water level must never fall too low; if it does, the heating surfaces become dry, overheat and can burst. So every boiler carries a **water level indicator** — a strong glass tube connected to the steam space at the top and the water space at the bottom. Water stands in the tube at the same level as inside the boiler, so the operator can see it directly. Normally a boiler has **two** water level indicators for safety.

   Devices fitted on the boiler for safe operation are called **boiler mountings**. Devices that improve efficiency are called **boiler accessories**.

   Why the other options are wrong:

   - **(খ) Feed check valve** — lets feed water into the boiler and stops it from flowing back if the feed pump fails. It does not show the level.
   - **(গ) Blow-off cock** — drains mud and sediment from the bottom of the boiler.
   - **(ঘ) Stop valve** — controls the flow of steam from the boiler to the steam pipe.

   **Remember for the exam**

   | Boiler mountings (safety) | Job |
   |---|---|
   | Water level indicator | Shows water level |
   | Pressure gauge | Shows steam pressure |
   | Safety valve | Releases steam when pressure is too high |
   | Fusible plug | Melts and puts out the fire if water level gets too low |
   | Feed check valve | Controls feed water, stops back-flow |
   | Blow-off cock | Removes sediment |
   | Steam stop valve | Controls steam outflow |

   - **Accessories** (efficiency): economiser (heats feed water), air preheater (heats air for combustion), superheater (makes steam superheated), feed pump, injector.

   </blockquote>
   </details>

6. **ডোমেস্টিক রেফ্রিজারেটরের কো-এফিসিয়েন্ট অফ পারফরমেন্স (COP) হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) ১.০ এর সমান  
   (খ) ১.০ কম  
   (গ) ১.০ এর বেশি  
   (ঘ) ক, খ, গ এর যে কোন মান

   answer: গ — ১.০ এর বেশি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Greater than 1.0.** A domestic refrigerator removes more heat from the food space than the electrical work its compressor uses, so its COP is above 1 (typically about 2 to 4).

   **Coefficient of performance (COP)** measures how well a refrigerator works:

   $$\text{COP}_{ref} = \frac{\text{heat removed from the cold space } (Q_L)}{\text{work input } (W)}$$

   COP is not called "efficiency" because it can be larger than 1. A refrigerator does not *make* heat; it only *moves* heat from a cold place to a warm place. Moving heat costs much less work than the amount of heat moved. For example, if the compressor uses 100 J and the evaporator removes 300 J from inside, COP = 300/100 = 3.

   The upper limit is the reversed Carnot cycle: $\text{COP}_{max} = \dfrac{T_L}{T_H - T_L}$ (temperatures in kelvin). For a fridge, $T_L$ and $T_H$ are close, so this limit is large and the real COP stays well above 1.

   Why the other options are wrong:

   - **(ক) Equal to 1.0** — only by chance; it is not the normal value.
   - **(খ) Less than 1.0** — that would mean the machine uses more work than the heat it removes; normal domestic fridges do better than this.
   - **(ঘ) Any of these** — a working domestic refrigerator is designed to have COP above 1.

   **Remember for the exam**

   - $\text{COP}_{HP} = Q_H / W$ (heat pump) and $\text{COP}_{HP} = \text{COP}_{ref} + 1$.
   - Efficiency of a heat engine is always **less than 1**; COP of a refrigerator is usually **more than 1**.
   - COP falls when the gap between condenser and evaporator temperature grows.
   - 1 TR (ton of refrigeration) = 3.5 kW.

   </blockquote>
   </details>

7. **কোনটি নন-পজিটিভ ডিসপ্লেসমেন্ট কম্প্রেসর** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) রেসিপ্রোকেটিং কম্প্রেসর  
   (খ) সেন্ট্রিফিউগাল কম্প্রেসর  
   (গ) এক্সিয়াল কম্প্রেসর  
   (ঘ) খ ও গ উভয়টি সঠিক

   answer: ঘ — খ ও গ উভয়টি সঠিক  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) Both (খ) and (গ).** Centrifugal and axial compressors are both non-positive-displacement (dynamic) compressors.

   Compressors raise the pressure of a gas, and they are of two families:

   - **Positive displacement** — a fixed volume of gas is **trapped** and then squeezed into a smaller space. Example: a reciprocating (piston-cylinder) compressor, rotary screw, vane and lobe (Roots) compressors.
   - **Non-positive displacement (dynamic)** — the gas is **not trapped**. Fast rotating blades (an *impeller* or *rotor*) give the gas high velocity, and then a *diffuser* slows it down, turning that velocity into pressure.

   In a **centrifugal compressor**, gas enters at the centre (eye) of the impeller and is thrown outward **radially**. In an **axial compressor**, gas flows **parallel to the shaft** through many rows of moving and fixed blades. Both work on the velocity-to-pressure principle, so both are non-positive displacement.

   Why the other options are wrong:

   - **(ক) Reciprocating compressor** — a piston traps and squeezes gas in a cylinder, so it is positive displacement.
   - **(খ)** and **(গ)** alone are each only half the answer; option (ঘ) includes both.

   **Remember for the exam**

   | Type | Family | Flow / pressure | Typical use |
   |---|---|---|---|
   | Reciprocating | Positive displacement | Low flow, high pressure ratio | Workshop air, refrigeration |
   | Rotary screw / vane / lobe | Positive displacement | Medium | Industrial air |
   | Centrifugal | Dynamic | Medium-high flow | Large plant air, turbochargers |
   | Axial | Dynamic | Very high flow, low pressure ratio per stage | Jet engines, gas turbines |

   - Surging is a problem of dynamic (centrifugal/axial) compressors at low flow.

   </blockquote>
   </details>

8. **থার্মোডাইনামিক্স এর প্রথম সূত্রটি কোন সমীকরণ দ্বারা প্রকাশ করা হয়।** *[BPSC Senior Instructor (MEW) 2021 compact it 146 (ET: N/A)]*  
   (ক) W = JH  
   (খ) H = JW  
   (গ) W = J + H  
   (ঘ) H = J + W

   answer: ক — W = JH  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) W = JH.** In its classic (Joule) form, the first law of thermodynamics says that work and heat are equivalent: the work done is proportional to the heat produced, $W = J\,H$.

   The **first law of thermodynamics** is the law of **conservation of energy** for heat and work. James Joule showed by experiment (the paddle-wheel experiment) that a fixed amount of mechanical work always produces the same amount of heat. So:

   $$W \propto H \quad\Rightarrow\quad W = J\,H$$

   Here $W$ is work, $H$ is heat and $J$ is the **mechanical equivalent of heat** (Joule's constant), $J \approx 4.186\ \text{J/cal}$ (about 4.2 J of work gives 1 calorie of heat). When both work and heat are measured in joules, $J = 1$.

   For a closed system going through a full **cycle**, the law is written $\oint \delta Q = \oint \delta W$. For a single **process** it becomes $Q = \Delta U + W$, where $\Delta U$ is the change in internal energy.

   Why the other options are wrong:

   - **(খ) H = JW** — reverses the relation; J converts heat into work units, so it multiplies H, not W.
   - **(গ) W = J + H** and **(ঘ) H = J + W** — J is a conversion factor, not an energy, so it cannot be added to heat or work.

   **Remember for the exam**

   | Law | Idea |
   |---|---|
   | Zeroth law | Thermal equilibrium → basis of temperature measurement |
   | First law | Energy is conserved; $Q = \Delta U + W$; $W = JH$ |
   | Second law | Heat cannot fully change into work; defines entropy |
   | Third law | Entropy of a perfect crystal is zero at 0 K |

   - A machine that creates energy from nothing is a **perpetual motion machine of the first kind (PMM-1)** — the first law says it is impossible.

   </blockquote>
   </details>

9. **একটি গ্যাসের রুদ্ধতাপীয় প্রসারণ কোন সূত্র দ্বারা প্রকাশ করা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*  
   (a) \text{PV} = \text{constant}  
   (b) \text{PV}^\gamma = \text{constant}  
   (c) \text{PV}^\alpha = \text{constant}  
   (d) \text{PV}^\circ = \text{constant}

   answer: b — \text{PV}^\gamma = \text{constant}  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) PV^γ = constant.** In an adiabatic process of an ideal gas, pressure and volume are linked by $PV^\gamma = \text{constant}$, where $\gamma = C_p/C_v$.

   An **adiabatic process** is one in which **no heat enters or leaves** the gas ($Q = 0$). This happens when the gas is perfectly insulated or the change is so fast that heat has no time to flow. From the first law, $Q = \Delta U + W$, so with $Q = 0$ the work done by the gas comes entirely from its internal energy. That is why a gas **cools when it expands adiabatically** and heats up when compressed adiabatically (as in a diesel engine).

   Solving the first law with the ideal gas law gives:

   $$PV^\gamma = \text{constant}, \qquad \gamma = \frac{C_p}{C_v}$$

   $\gamma$ (gamma) is the **ratio of specific heats**, about **1.4 for air** and 1.67 for a monatomic gas.

   Why the other options are wrong:

   - **(a) PV = constant** — this is the **isothermal** (constant temperature) process, Boyle's law.
   - **(c) PV^α = constant** — α is not the standard symbol here; the exponent must be γ = Cp/Cv.
   - **(d) PV^0 = constant** — means P = constant, which is the **isobaric** process.

   **Remember for the exam** — all are special cases of $PV^n = C$:

   | Process | Index n | Law |
   |---|---|---|
   | Isobaric | 0 | P = constant |
   | Isothermal | 1 | PV = constant |
   | Polytropic | n | PVⁿ = constant |
   | Adiabatic (reversible) | γ | PV^γ = constant |
   | Isochoric | ∞ | V = constant |

   - Other adiabatic forms: $TV^{\gamma-1} = C$ and $T^\gamma P^{1-\gamma} = C$.
   - On a P–V graph, the adiabatic curve is **steeper** than the isothermal curve.

   </blockquote>
   </details>

## Engineering Materials & Manufacturing (7)

1. **গিয়ার তৈরিতে সাধারণত ব্যবহৃত হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*  
   (ক) Cast Iron  
   (খ) Steel  
   (গ) Copper  
   (ঘ) Wrought Iron

   answer: খ — Steel  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Steel.** Most power-transmitting gears are made of steel because it is strong, tough, wears well and can be surface-hardened.

   A **gear** transmits power through teeth that press against each other. Each tooth suffers two kinds of stress: **bending stress** at its root, and high **contact stress** on its face, which causes wear and pitting. A gear material therefore needs high strength, good toughness (to take shocks) and a hard surface. **Steel** — plain carbon steel or alloy steel — gives all of these. Its tooth surfaces can be made very hard by case hardening, carburising or induction hardening, while the core stays tough.

   Why the other options are less suitable:

   - **(ক) Cast iron** — cheap, easy to cast, good wear resistance and quiet running, so it is used for large, slow, lightly loaded gears. But it is **brittle** and weak in tension, so it is not the general choice.
   - **(গ) Copper** — too soft and weak for gear teeth. (Copper **alloys** like phosphor bronze are used for the **worm wheel** in worm gearing.)
   - **(ঘ) Wrought iron** — soft, low strength and poor wear resistance; not used for gears.

   **Remember for the exam**

   | Gear material | Typical use |
   |---|---|
   | Plain carbon / alloy steel | Most power gears (automobile, machine tools) |
   | Cast iron | Large, slow, lightly loaded gears |
   | Phosphor bronze | Worm wheel (with steel worm) |
   | Nylon / plastics | Light, quiet gears (toys, printers) |

   - Lewis equation is used for **bending strength** of gear teeth; Buckingham's equation for **dynamic load** and **wear**.
   - In a gear pair, the **pinion** (smaller gear) is usually made of a harder/stronger material, because its teeth engage more often.

   </blockquote>
   </details>

2. **ধাতুর যে ধর্মের কারনে পিটিয়ে পাত (sheet) এ পরিণত করা যায় তা হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) Ductility  
   (খ) Brittleness  
   (গ) Malleability  
   (ঘ) Toughness

   answer: গ — Malleability  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Malleability.** Malleability is the property of a metal that lets it be hammered or rolled into thin sheets without cracking.

   When you beat a metal with a hammer or pass it between rollers, it is squeezed — it is under **compressive** stress. A **malleable** metal spreads out under this squeezing into a thin sheet instead of breaking. Gold is the most malleable metal; it can be beaten into leaf only a few hundred atoms thick. Aluminium foil is another everyday example.

   Why the other options are wrong:

   - **(ক) Ductility** — the ability to be **drawn into thin wire** under **tensile** (pulling) stress. Malleability is about sheets; ductility is about wires.
   - **(খ) Brittleness** — the opposite: a brittle material (glass, cast iron) breaks suddenly with little deformation.
   - **(ঘ) Toughness** — the ability to absorb energy (especially shock) before breaking; it is not about forming sheets.

   **Remember for the exam**

   | Property | Meaning | Example |
   |---|---|---|
   | Malleability | Can be hammered/rolled into sheets (compression) | Gold (highest), silver, aluminium |
   | Ductility | Can be drawn into wires (tension) | Gold, silver, copper |
   | Brittleness | Breaks with little deformation | Cast iron, glass |
   | Toughness | Absorbs energy before fracture; tested by impact tests (Izod/Charpy) | Mild steel |
   | Hardness | Resists scratching and indentation | Diamond |
   | Elasticity | Returns to original shape after load is removed | Steel spring |
   | Plasticity | Keeps permanent shape after load | Clay, lead |

   - Lead is very malleable but has poor ductility; malleability and ductility are not the same.

   </blockquote>
   </details>

3. **Cast Iron তৈরিতে ব্যবহৃত ফার্নেস হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) Blast furnace  
   (খ) Cupola furnace  
   (গ) Open hearth furnace  
   (ঘ) Bessemer Converter

   answer: খ — Cupola furnace  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Cupola furnace.** The cupola is the furnace used in foundries to melt pig iron and scrap to produce cast iron for castings.

   A **cupola** is a tall, vertical, cylindrical steel shell lined with fire bricks. It is charged from the top through a **charging door** with alternate layers of **coke** (fuel), **pig iron and scrap** (metal) and **limestone** (flux). Air is blown in near the bottom through openings called **tuyeres**. The coke burns, the iron melts and trickles down, and molten cast iron is tapped from the **iron spout** at the bottom. Slag (impurities joined with the limestone flux) floats on top of the iron and leaves through the **slag spout**. Cupolas are cheap to build and run continuously, so they produce a large share of the world's cast iron castings.

   ![Cross-section of a cupola furnace showing the charging door at the top, alternate layers of pig iron and coke, tuyeres for air, and the iron and slag spouts at the bottom](images/mechanical-engineering-cupola-furnace-section.jpg)
   *Figure: Section of a cupola furnace for remelting pig iron. Source: Wikimedia Commons (Encyclopaedia Britannica 1911).*

   Why the other options are wrong:

   - **(ক) Blast furnace** — reduces **iron ore** to **pig iron**; it does not make foundry cast iron castings.
   - **(গ) Open hearth furnace** — makes **steel** from pig iron and scrap.
   - **(ঘ) Bessemer converter** — converts molten pig iron into **steel** by blowing air through it.

   **Remember for the exam**

   | Furnace | Product |
   |---|---|
   | Blast furnace | Pig iron (from iron ore) |
   | Cupola | Cast iron (from pig iron + scrap) |
   | Puddling furnace | Wrought iron |
   | Bessemer converter, open hearth, LD (basic oxygen) | Steel |
   | Electric arc / induction furnace | Steel and alloy steel |
   | Crucible furnace | Non-ferrous metals (brass, aluminium) |

   - Charge of a cupola: coke + pig iron/scrap + limestone (flux).

   </blockquote>
   </details>

4. **Investment casting ব্যবহৃত হয় কোন Pattern?** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) Wax Pattern  
   (খ) Wooden Pattern  
   (গ) Polystyrene Pattern  
   (ঘ) Lead Pattern

   answer: ক — Wax Pattern  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Wax pattern.** Investment casting, also called the *lost-wax process*, uses a pattern made of wax that is melted out before the metal is poured.

   A **pattern** is a replica of the part, used to make the mould cavity. In **investment casting**:

   - Step 1: Wax patterns are made by injecting molten wax into a metal die. Several patterns are often joined to a wax "tree" (sprue).
   - Step 2: The wax tree is dipped again and again in a ceramic slurry and coated with fine refractory sand, building a hard ceramic shell. This coating is the *investment* — hence the name.
   - Step 3: The shell is heated so the wax melts and flows out (the wax is "lost"), leaving a hollow mould.
   - Step 4: The mould is fired to make it strong, then molten metal is poured in.
   - Step 5: After cooling, the ceramic shell is broken away to free the castings.

   Because the pattern never has to be pulled out of the mould, very complex shapes with fine detail, thin walls and excellent surface finish are possible. It is used for turbine blades, jewellery, dental work and surgical tools.

   Why the other options are wrong:

   - **(খ) Wooden pattern** — used in ordinary **sand casting**; it is removed from the mould, not melted out.
   - **(গ) Polystyrene pattern** — used in **full-mould / lost-foam (evaporative pattern) casting**, where the foam vaporises when the metal is poured.
   - **(ঘ) Lead pattern** — not a standard pattern for this process.

   **Remember for the exam**

   | Casting process | Pattern / mould |
   |---|---|
   | Sand casting | Wood, metal pattern; sand mould |
   | Investment (lost-wax) | Wax pattern; ceramic mould |
   | Lost-foam / full-mould | Expanded polystyrene pattern |
   | Shell moulding | Heated metal pattern; resin-sand shell |
   | Die casting | Permanent metal die, no pattern |

   - Other pattern materials for expendable patterns: mercury (Mercast process), plaster.

   </blockquote>
   </details>

5. **Rubber এর অপর নাম-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) Plastomer  
   (খ) Elastomer  
   (গ) Resin  
   (ঘ) Soft Plastic

   answer: খ — Elastomer  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Elastomer.** Rubber is called an elastomer: a polymer that can be stretched to several times its length and springs back to its original shape when released.

   A **polymer** is a material made of very long chain molecules. In an **elastomer**, the chains are coiled and lightly **cross-linked** (tied to each other at a few points). When you pull it, the coils straighten; when you let go, the cross-links pull the chains back. That is why rubber can stretch hundreds of percent and still recover. Natural rubber is **vulcanised** — heated with sulphur — to create these cross-links and make it stronger and less sticky. The word *elastomer* comes from *elastic polymer*.

   Why the other options are wrong:

   - **(ক) Plastomer** — a polymer with properties between a plastic and an elastomer; not the usual name for rubber.
   - **(গ) Resin** — a sticky natural or synthetic substance that hardens; used for adhesives and plastics, not a name for rubber.
   - **(ঘ) Soft plastic** — a loose term; plastics do not show rubber's large elastic recovery.

   **Remember for the exam**

   | Polymer type | Behaviour on heating | Examples |
   |---|---|---|
   | Thermoplastic | Softens on heating, can be remoulded | PVC, polyethylene, nylon, polystyrene |
   | Thermosetting | Sets permanently, does not soften | Bakelite, epoxy, melamine |
   | Elastomer | Large elastic stretch, cross-linked | Natural rubber, neoprene, silicone rubber, SBR |

   - Vulcanisation (Charles Goodyear) = heating rubber with sulphur.
   - Natural rubber is a polymer of **isoprene**; neoprene is a polymer of chloroprene.

   </blockquote>
   </details>

6. **কোন ধাতুর Ductility সর্বোচ্চ?** *[BPSC Senior Instructor (MEW) 2021 compact it 146 (ET: N/A)]*  
   (ক) Mild steel  
   (খ) Copper  
   (গ) Zinc  
   (ঘ) Aluminum

   answer: খ — Copper  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) Copper.** Among these four, copper can be stretched the most before breaking, so it has the highest ductility.

   **Ductility** is the ability of a material to undergo large permanent (plastic) deformation under **tension** before it fractures — for example, being drawn into a thin wire. It is measured in a tensile test by **percentage elongation** or **percentage reduction in area**: the larger the value, the more ductile the metal.

   Approximate percentage elongation (annealed condition):

   | Metal | % elongation (approx.) |
   |---|---|
   | Copper | 45–50 % |
   | Aluminium (pure, soft) | 35–45 % |
   | Mild steel | 25–30 % |
   | Zinc | very low (brittle at room temperature) |

   Copper has a **face-centred cubic (FCC)** crystal structure with many slip planes, so its layers of atoms slide easily without cracking. That is why copper is drawn into fine electrical wire.

   Why the other options are wrong:

   - **(ক) Mild steel** — quite ductile (it is the standard ductile material in tensile tests), but its elongation is lower than copper's. Some forum answer keys say mild steel; the measured data favour copper.
   - **(গ) Zinc** — has a hexagonal (HCP) structure with few slip planes, so it is relatively brittle at room temperature.
   - **(ঘ) Aluminium** — ductile, but generally less than copper.

   **Remember for the exam**

   - Gold and silver are the most ductile metals of all; among common engineering metals copper and aluminium are the usual examples of high ductility.
   - Order of malleability: gold > silver > aluminium > copper > tin > lead.
   - Ductile materials fail with a **cup-and-cone** fracture; brittle materials (cast iron) fail with a flat fracture.
   - A material with less than about 5 % elongation is usually called brittle.

   </blockquote>
   </details>

7. **কোনটি Mechanical Property?** *[BPSC Senior Instructor (MEW) 2021 compact it 146 (ET: N/A)]*  
   (ক) Density  
   (খ) Thermal conductivity  
   (গ) Hardness  
   (ঘ) Porosity

   answer: গ — Hardness  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) Hardness.** Hardness is a mechanical property because it describes how a material behaves under an applied force — its resistance to indentation, scratching and wear.

   **Mechanical properties** show how a material reacts when a **load (force)** is applied: whether it stretches, bends, dents or breaks. They are found by mechanical tests such as the tensile, hardness and impact tests. **Hardness** is tested by pressing a hard indenter into the surface with a known load and measuring the dent: Brinell (steel ball), Vickers (diamond pyramid) and Rockwell tests.

   **Physical properties** describe a material *without* loading it to deform it — such as density, colour, melting point, porosity. **Thermal properties** describe its response to heat.

   Why the other options are wrong:

   - **(ক) Density** — mass per unit volume; a physical property.
   - **(খ) Thermal conductivity** — how well heat flows through the material; a thermal (physical) property.
   - **(ঘ) Porosity** — the fraction of empty spaces (pores) in a material; a physical property.

   **Remember for the exam**

   | Mechanical properties | Physical / thermal properties |
   |---|---|
   | Strength, hardness | Density, colour |
   | Elasticity, plasticity | Melting point, porosity |
   | Ductility, malleability | Thermal conductivity |
   | Toughness, brittleness | Thermal expansion, specific heat |
   | Stiffness, fatigue, creep | Electrical conductivity (electrical property) |

   - Hardness tests: Brinell (BHN), Vickers (VHN, diamond pyramid), Rockwell (B and C scales), Mohs scale (scratch; diamond = 10).
   - **Fatigue** = failure under repeated (cyclic) loading; **creep** = slow deformation under constant load at high temperature.

   </blockquote>
   </details>

## Machining & Workshop Practice (6)

1. **ড্রিলিং মেশিন কর্তৃক কোন অপারেশন সম্পন্ন করা হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*  
   (ক) Spot facing  
   (খ) Reaming  
   (গ) Boring  
   (ঘ) সবকটি

   answer: ঘ — সবকটি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ঘ) All of these.** Besides drilling, a drilling machine can do spot facing, reaming, boring and several other hole-making operations by changing the tool.

   A **drilling machine** (drill press) rotates a cutting tool held in a vertical spindle and feeds it down into the job. Drilling makes a hole, but the same machine finishes and shapes holes too:

   - **Reaming** — a multi-edged tool called a *reamer* removes a very small amount of metal to make a drilled hole accurate in size and smooth.
   - **Boring** — a single-point tool enlarges an existing hole and corrects its size and roundness.
   - **Spot facing** — machines a small, flat, smooth surface around the top of a hole, so that a bolt head or nut sits square.
   - **Counterboring** — enlarges the top end of a hole with a flat-bottomed step, so a socket screw head can sit below the surface.
   - **Countersinking** — makes a cone-shaped enlargement for a countersunk (flat-head) screw.
   - **Tapping** — cuts internal threads in a hole with a *tap*.

   Since spot facing, reaming and boring are all done on a drilling machine, "all of these" is correct.

   **Remember for the exam**

   | Operation | Result |
   |---|---|
   | Drilling | Makes a round hole |
   | Reaming | Sizes and smooths a hole (small metal removal) |
   | Boring | Enlarges an existing hole |
   | Counterboring | Flat-bottomed step for bolt head |
   | Countersinking | Cone-shaped recess for flat-head screw |
   | Spot facing | Flat seat around a hole |
   | Tapping | Internal threads |
   | Trepanning | Cuts a large hole by removing only a ring of metal |

   - Standard twist drill point angle = **118°**.
   - A reamer is held loosely in a floating holder so it follows the drilled hole.
   - Radial drilling machine — used for large, heavy jobs; the drill head moves along a radial arm.

   </blockquote>
   </details>

2. **টুল ম্যাটেরিয়াল হিসেবে ব্যবহৃত হয়-** *[BPSC Senior Instructor (MEW) 2021 compact it 143 (ET: N/A)]*  
   (ক) টুল স্টিল  
   (খ) কার্বন স্টিল  
   (গ) সিরামিক স্টিল  
   (ঘ) ডায়মন্ড স্টিল

   answer: ক — টুল স্টিল  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Tool steel.** Tool steel is the steel made specially for cutting tools: it is hard, wear-resistant and keeps its edge under the heat of cutting.

   A **cutting tool** must be much **harder** than the work it cuts, **tough** enough not to chip, and must keep its hardness at high temperature (*hot hardness* or *red hardness*). **Tool steels** are high-carbon steels (about 0.6–1.5 % C), often alloyed with tungsten, chromium, vanadium, molybdenum or cobalt, and hardened by heat treatment. The most famous tool steel for cutting is **high-speed steel (HSS)**, for example 18-4-1 HSS (18 % tungsten, 4 % chromium, 1 % vanadium). Drills, taps, reamers and milling cutters are commonly made of HSS.

   Why the other options are wrong:

   - **(খ) Carbon steel** — ordinary carbon steel (like mild steel) is too soft for cutting tools. Only *high-carbon tool steel*, which is a kind of tool steel, is used — so "tool steel" is the better answer.
   - **(গ) Ceramic steel** — no such material. Ceramics (aluminium oxide) are tool materials, but they are not steel.
   - **(ঘ) Diamond steel** — no such material. Diamond is a tool material by itself (for non-ferrous metals), not a steel.

   **Remember for the exam** — cutting tool materials in order of increasing hot hardness:

   | Tool material | Max working temperature (approx.) | Note |
   |---|---|---|
   | High-carbon tool steel | ~250 °C | Cheapest, low speeds |
   | High-speed steel (HSS) | ~600 °C | 18-4-1 (W-Cr-V) |
   | Cast cobalt alloy (Stellite) | ~800 °C | Co-Cr-W |
   | Cemented carbide | ~1000 °C | WC in cobalt binder |
   | Ceramic (Al₂O₃) | ~1200 °C | Hard but brittle |
   | Cubic boron nitride (CBN) | very high | For hardened steel |
   | Diamond | hardest | Not for steel (reacts with iron) |

   </blockquote>
   </details>

3. **Screw thread Gi Major Dia. I Minor dia. এর পার্থক্য-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) Depth of thread  
   (খ) Depth of teeth  
   (গ) Pitch  
   (ঘ) Whole depth

   answer: ক — Depth of thread  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Depth of thread.** The gap between the major diameter and the minor diameter of a screw thread comes from the *depth of thread*. To be exact, Major dia − Minor dia = 2 × depth of thread, because the thread depth is lost on both sides of the axis.

   A screw thread is a helical ridge cut on a cylinder. A few words describe it:

   - *Major diameter* is the largest diameter, measured over the crests (tops) of the thread.
   - *Minor diameter* is the smallest diameter, measured at the roots (bottoms) of the thread.
   - *Depth of thread* is the radial distance from crest to root.

   Picture a cut through the bolt. On the top side you drop by one thread depth to get from crest to root, and on the bottom side you drop by one more. So the two diameters differ by twice the depth, and the depth of thread is the quantity that separates them.

   ![Thread profile showing major diameter D, minor diameter D1, pitch diameter D2, pitch P and thread height H measured from the axis](images/mechanical-engineering-screw-thread-major-minor-pitch-diameter.jpg)
   *Figure: The three thread diameters and the thread height. Source: Wikimedia Commons.*

   Why the other options are wrong:

   - **(খ) Depth of teeth** is a gear term, not a screw-thread term.
   - **(গ) Pitch** is the distance between one crest and the next, measured along the axis, not across it.
   - **(ঘ) Whole depth** is also a gear term (addendum + dedendum).

   **Remember for the exam**

   | Term | Meaning |
   |---|---|
   | Major diameter | Diameter over the crests (nominal size of the bolt) |
   | Minor (root) diameter | Diameter at the roots; used for strength checks |
   | Pitch diameter | Middle diameter where thread and groove widths are equal |
   | Depth of thread | (Major − Minor) / 2 |
   | Pitch | Axial distance between two neighbouring crests |
   | Lead | Axial advance in one full turn = pitch × number of starts |

   </blockquote>
   </details>

4. **Planer Machine এ কার্যবস্তু-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (ক) স্থির থাকে  
   (খ) চলমান থাকে  
   (গ) উভয়ই চলমান থাকে  
   (ঘ) Tool চলমান থাকে

   answer: খ — চলমান থাকে  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) the workpiece moves.** On a planer machine, the work is clamped on a long table that moves back and forth under a fixed cutting tool.

   A *planer* is a machine tool that makes flat surfaces on large and heavy jobs. The job is bolted to a big table. The table makes a straight *reciprocating* motion, which means it goes forward (cutting stroke) and comes back (return stroke). The single-point tool stays in one place during the stroke. After each stroke the tool is moved a little sideways; this small step is called the *feed*.

   A *shaper* does the same kind of work but the other way round: the work stays still on the table, and the tool moves back and forth on a ram. Because a planer moves the heavy work instead of the tool, it is used for large jobs, and a shaper is used for small jobs.

   Why the other options are wrong:

   - **(ক) stays fixed** is true for a shaper, not a planer.
   - **(গ) both move** is wrong; during the cut only the table with the work moves.
   - **(ঘ) the tool moves** again describes a shaper.

   **Remember for the exam**

   | Point | Shaper | Planer |
   |---|---|---|
   | What reciprocates | Tool (on the ram) | Work (on the table) |
   | Feed given to | Work | Tool |
   | Job size | Small | Large and heavy |
   | Tools used at once | Usually one | Several can be used |
   | Quick-return mechanism | Crank and slotted link (common) | Reversing drive of the table |

   </blockquote>
   </details>

5. **নাট ও বোল্ট কর্তৃক গঠিত জোড়া হলো-** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (ক) টার্নিং জোড়া  
   (খ) রোলিং জোড়া  
   (গ) স্ক্রু জোড়া  
   (ঘ) স্ফেরিক্যাল জোড়া

   answer: গ — স্ক্রু জোড়া  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) screw pair.** When a nut turns on a bolt, it rotates and moves along the axis at the same time, and that combined motion defines a screw pair.

   A *kinematic pair* is two machine parts (links) joined so that their relative motion is fixed and known. Pairs are named by the kind of motion they allow. In a *screw pair* (also called a helical pair), matching threads are cut on both parts. So the two parts can only turn and slide together, in a fixed ratio. For every full turn, the nut moves one lead along the bolt. That is why a screw pair has only one degree of freedom, even though two motions happen.

   The nut and bolt is the textbook example. The lead screw and half-nut of a lathe and the screw of a screw jack are others. A screw pair has surface contact, so it is a *lower pair*.

   Why the other options are wrong:

   - **(ক) turning pair** only allows rotation, like a shaft in a bearing; there is no axial movement.
   - **(খ) rolling pair** has one link rolling on another, like a ball bearing or a wheel on a rail.
   - **(ঘ) spherical pair** is a ball turning in a socket, like a ball-and-socket joint.

   **Remember for the exam**

   | Pair | Relative motion | Example |
   |---|---|---|
   | Sliding pair | Straight sliding | Piston in cylinder, ram of a shaper |
   | Turning pair | Rotation only | Shaft in a journal bearing |
   | Rolling pair | Rolling | Ball bearing, wheel on rail |
   | Screw pair | Turning + sliding together | Nut and bolt, lead screw and nut |
   | Spherical pair | Rotation about a point | Ball-and-socket joint, car mirror |

   - Lower pair = surface contact (sliding, turning, screw, spherical).
   - Higher pair = point or line contact (cam and follower, gear teeth).

   </blockquote>
   </details>

6. **Dead centre কোন মেশিনে থাকে?** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*  
   (a) Lathe  
   (b) Shaper  
   (c) Milling  
   (d) Drill

   answer: a — Lathe  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Lathe.** A dead centre is a pointed support fitted in the tailstock of a lathe. It holds the free end of a long job and does not turn with it.

   A *lathe* is a machine that rotates the work and cuts it with a fixed tool. Long work is often held "between centres". The *live centre* sits in the headstock spindle and turns with the work. The *dead centre* sits in the *tailstock*, the movable unit at the right end of the bed, and it stays still. The work spins against its cone point. Both centres have a 60° point.

   Because the work rubs on a still point, a dead centre must be greased and is made fully hardened (sometimes carbide-tipped). In modern shops it is often replaced by a *revolving centre*, which has its own bearings and turns with the work.

   Why the other options are wrong:

   - **(b) Shaper** holds the job in a vise on the table; it has no centres.
   - **(c) Milling** machines use arbors, vises and dividing heads, not a tailstock dead centre.
   - **(d) Drill** machines hold the job on a table or in a vise.

   **Remember for the exam**

   | Lathe part | Job |
   |---|---|
   | Headstock | Holds the spindle, chuck and live centre; gives drive |
   | Tailstock | Holds the dead centre; supports long work; also holds drills |
   | Carriage | Carries the tool post and gives feed |
   | Lead screw | Moves the carriage for thread cutting |
   | Bed | Base on which all parts slide |

   - Live centre = turns with the work (headstock side).
   - Dead centre = does not turn (tailstock side).
   - Setting over the tailstock is one method of taper turning.

   </blockquote>
   </details>

## Industrial & Production Engineering (3)

1. **Motion study chart I Therbligs symbol হল-** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) ২১টি  
   (খ) ১৭টি  
   (গ) ১৮টি  
   (ঘ) ১৫টি

   answer: গ — ১৮টি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (গ) 18.** The standard list of therbligs used in motion study has 18 basic hand motions.

   *Motion study* means watching how a worker moves while doing a task, then removing wasteful motions. Frank and Lillian Gilbreth broke every manual task into very small basic motions. They called these motions *therbligs* (their surname spelt nearly backwards). Each therblig has a short name, a symbol and a colour, so an analyst can draw a *SIMO chart* (simultaneous motion chart) for the left and right hands.

   The Gilbreths' first list was shorter. Later additions (such as *Find*, *Hold* and *Plan*) gave the list of 18 that textbooks use today. A few older books say 17, so the count can differ, but 18 is the usual exam answer.

   Why the other options are wrong:

   - **(ক) 21** is not any standard count.
   - **(খ) 17** comes from an older list that leaves out one motion; the accepted modern list has 18.
   - **(ঘ) 15** is too few.

   **Remember for the exam**

   - The 18 therbligs: Search, Find, Select, Grasp, Hold, Position, Pre-position, Assemble, Disassemble, Use, Inspect, Transport loaded, Transport empty, Release load, Unavoidable delay, Avoidable delay, Plan, Rest.
   - Effective (useful) therbligs include Grasp, Transport loaded, Assemble, Use, Release load.
   - Ineffective ones (to be removed) include Search, Select, Hold, delays.
   - Motion study → Gilbreths. Time study → F. W. Taylor (father of scientific management).
   - SIMO chart and micromotion study use therbligs and film.

   </blockquote>
   </details>

2. **Product life cycle এর পর্যায় কতটি?** *[BPSC Senior Instructor (MEW) 2021 compact it 144 (ET: N/A)]*  
   (ক) ৫টি  
   (খ) ৪টি  
   (গ) ৩টি  
   (ঘ) ২টি

   answer: খ — ৪টি  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) 4.** The standard product life cycle (PLC) has four stages: introduction, growth, maturity and decline.

   The *product life cycle* describes how the sales and profit of a product change from the day it enters the market until it is withdrawn.

   - **Introduction:** The product is new. Sales are low and grow slowly. Promotion costs are high, so profit is very low or negative.
   - **Growth:** More people buy it. Sales rise fast, profit rises, and competitors enter.
   - **Maturity:** Sales reach their peak and then flatten. The market is full (saturated) and competition is strongest.
   - **Decline:** Sales and profit fall as new products replace it.

   Some authors add a *development* (pre-commercialisation) stage before introduction and so speak of five stages. In that stage there are no sales at all, so the common four-stage model leaves it out. The usual exam answer is 4.

   Why the other options are wrong:

   - **(ক) 5** counts the development stage, which is not part of the standard model.
   - **(গ) 3** and **(ঘ) 2** leave out real stages.

   **Remember for the exam**

   | Stage | Sales | Profit | Competition |
   |---|---|---|---|
   | Introduction | Low, slow rise | Negative / low | Very little |
   | Growth | Rising fast | Rising | Increasing |
   | Maturity | Peak, then flat | Highest, then falls | Strongest |
   | Decline | Falling | Falling | Firms leave |

   - The PLC curve is S-shaped, then turns down.
   - Maturity is usually the longest stage.

   </blockquote>
   </details>

3. **উৎপাদন এর ক্ষেত্রে কোন নির্দিষ্ট সময়ে Output/Input এর অনুপাতকে বলে-** *[BPSC Senior Instructor (MEW) 2021 compact it 147 (ET: N/A)]*  
   (ক) Productivity  
   (খ) Efficiency  
   (গ) Production rate  
   (ঘ) Effectiveness

   answer: ক — Productivity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Productivity.** Productivity is the ratio of output to input over a given period of time.

   $$\text{Productivity} = \frac{\text{Output}}{\text{Input}}$$

   *Output* is what is produced (units, value of goods). *Input* is what is used to make it: labour hours, material, machine hours, energy or money. If a factory makes more units with the same labour, its productivity rises. Productivity can be measured for one input (*partial productivity*, e.g. units per worker-hour) or for all inputs together (*total productivity*).

   Why the other options are wrong:

   - **(খ) Efficiency** compares actual output with standard or expected output (actual ÷ standard), usually as a percentage. It is about how well resources are used against a target.
   - **(গ) Production rate** is just the number of units made per unit time (e.g. 50 pieces per hour); it does not divide by input.
   - **(ঘ) Effectiveness** is how far the goal or objective is reached, i.e. "doing the right things".

   **Remember for the exam**

   | Term | Formula / idea |
   |---|---|
   | Productivity | Output ÷ Input |
   | Labour productivity | Output ÷ Labour hours |
   | Total productivity | Total output ÷ All inputs |
   | Efficiency | Actual output ÷ Standard output × 100% |
   | Effectiveness | Degree to which objectives are met |
   | Production | The act of making goods (a quantity, not a ratio) |

   - Efficiency = doing things right; effectiveness = doing the right things.
   - Higher productivity means lower cost per unit.

   </blockquote>
   </details>

## Engineering Drawing (1)

1. **কোন Technical drawing এর ক্ষেত্রে অঙ্কিত দৈর্ঘ্য ও বস্তুর প্রকৃত দৈর্ঘ্যের অনুপাতকে বলে-** *[BPSC Senior Instructor (MEW) 2021 compact it 142 (ET: N/A)]*  
   (ক) Representative fraction  
   (খ) Scale  
   (গ) Dimension ratio  
   (ঘ) Distance fraction

   answer: ক — Representative fraction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (ক) Representative fraction.** The ratio of a length on the drawing to the real length of the object is called the representative fraction (R.F.).

   $$\text{R.F.} = \frac{\text{Length on drawing}}{\text{Actual length of object}}$$

   Both lengths must be in the same unit, so R.F. has no unit. For example, if 1 cm on paper stands for 1 m on the object, R.F. = 1 cm / 100 cm = 1/100, and the scale is written 1 : 100.

   - R.F. less than 1 → *reducing scale* (buildings, maps, machines).
   - R.F. equal to 1 → *full scale* (1 : 1).
   - R.F. greater than 1 → *enlarging scale* (watch parts, small components), e.g. 5 : 1.

   Why the other options are wrong:

   - **(খ) Scale** is the general idea or the drawn line used for measuring; the specific name of the ratio itself is the representative fraction. (A scale is *expressed* by its R.F.)
   - **(গ) Dimension ratio** is not a standard drawing term.
   - **(ঘ) Distance fraction** is not a standard drawing term.

   **Remember for the exam**

   | Scale type | Can show |
   |---|---|
   | Plain scale | Two units (e.g. m and dm) |
   | Diagonal scale | Three units (e.g. m, dm, cm) |
   | Vernier scale | Two units with fine reading, without diagonals |
   | Comparative scale | Same R.F. in two unit systems |
   | Scale of chords | Angles |

   - Length of scale = R.F. × maximum length to be measured.
   - Recommended scales (BIS/ISO): reducing 1:2, 1:5, 1:10 …; enlarging 2:1, 5:1, 10:1.

   </blockquote>
   </details>

## Fluid Mechanics (1)

1. **স্থির তরলের ক্ষেত্রে শেয়ার পীড়ন হল:** *[BPSC Senior Instructor (MEW) 2021 compact it 145 (ET: N/A)]*  
   (ক) সর্বোচ্চ  
   (খ) শূন্য  
   (গ) অপ্রত্যাশিত  
   (ঘ) কোনটি নয়।

   answer: খ — শূন্য  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (খ) zero.** A fluid at rest has no shear stress, because shear stress in a fluid appears only when its layers move relative to each other.

   *Shear stress* is a force per unit area that acts along a surface, trying to slide one layer over the next. In a fluid, Newton's law of viscosity says

   $$\tau = \mu \frac{du}{dy}$$

   where $\tau$ is shear stress, $\mu$ is viscosity and $du/dy$ is the *velocity gradient* (how fast the speed changes from one layer to the next). In a still fluid, every layer has zero velocity, so $du/dy = 0$ and therefore $\tau = 0$. In fact, a fluid is defined as a substance that keeps deforming under any shear stress, however small. So a fluid can stay at rest only if no shear stress acts on it. Only normal stress, that is *pressure*, acts in a static fluid, and it is the same in all directions at a point (Pascal's law).

   Why the other options are wrong:

   - **(ক) maximum** — there is no velocity gradient, so there is nothing to make shear stress large.
   - **(গ) unpredictable** — it is exactly known: zero.
   - **(ঘ) none of these** — option (খ) is correct.

   **Remember for the exam**

   - Fluid statics (hydrostatics) studies fluids at rest; only pressure acts.
   - Pressure at depth h: $p = \rho g h$ (gauge).
   - Ideal fluid: zero viscosity, so zero shear stress even when moving.
   - Newtonian fluid: $\tau$ proportional to $du/dy$ (water, air).
   - Non-Newtonian fluid: $\tau$ not proportional to $du/dy$ (blood, paint, toothpaste).
   - Unit of dynamic viscosity: Pa·s (N·s/m²); 1 poise = 0.1 Pa·s.

   </blockquote>
   </details>
