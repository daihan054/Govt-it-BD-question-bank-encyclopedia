<!-- TOC START -->
**Table of Contents** — 1 subtopic · 5 questions

Written **practice questions** for **Computer Network Security** — with model answers. These came from no real exam, so they are kept out of `2. All-previous-year-question/written/` and are never counted in the previous-year count reports.

- [Current Affairs: Dec 2026 Bangladesh Bank Cyberattack Alerts (5)](#current-affairs-dec-2026-bangladesh-bank-cyberattack-alerts-5)

<!-- TOC END -->

---

# Computer Network Security

## Current Affairs: Dec 2026 Bangladesh Bank Cyberattack Alerts (5)

### 1. What is the difference between Core Banking System (CBS) and Internet Banking channels in terms of security architecture? *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

Answer: The two systems are placed in different layers of the bank's network, and that placement is the real security difference between them — CBS is built to stay hidden from the outside world, while Internet Banking is built to be reached by it.

The Core Banking System, or CBS, is the software that keeps the bank's main records: every customer's account balance, every deposit, every loan ledger and every transaction history. Because this data is the most valuable thing the bank owns, the CBS server is placed deep inside the bank's private network. It usually sits behind two layers of protection — an outer firewall and an inner firewall, with a buffer zone called a DMZ (Demilitarized Zone) in between. A DMZ is simply a separate, watched part of the network where public-facing services are allowed to sit, away from the truly private systems. Only bank staff, through approved branch terminals or tightly controlled internal links, can reach the CBS directly. An ordinary person on the internet cannot even see that this server exists, so the "attack surface" — the number of doors an attacker can knock on — is very small.

Internet Banking, the mobile app, e-Wallet, and similar services are completely different. They are called "application layer" or "customer-facing" services because they are built on purpose to be opened by any customer's browser or phone, anywhere in the world. That same openness is what makes them risky. Anyone, including an attacker, can reach the login page, so these channels face the full range of common web attacks: SQL Injection (tricking a form into leaking database data), Cross-Site Scripting, password guessing, and Distributed Denial of Service (DDoS), where huge fake traffic is sent just to crash the service.

| Point | Core Banking System (CBS) | Internet Banking / App / e-Wallet |
|---|---|---|
| Who can reach it | Bank staff only, from inside | Any customer, from the public internet |
| Network position | Deep inside, behind DMZ + firewalls | Facing the internet, in or near the DMZ |
| Main risk | Insider misuse, physical access | DDoS, credential attacks, web exploits |
| What it stores | Master account and ledger data | A thin "window" that talks to the CBS |

This difference explains a real event: in December 2026, when Sonali Bank and a few other Bangladeshi banks received cyberattack warnings, they switched off internet-facing services such as e-Wallet, BEFTN transfers, e-challan and QR payments, but the CBS and the ATM network kept working as normal. The bank was not shutting down "the bank" — it was simply closing the exposed front door while the strong room stayed locked and safe.

![A dual-firewall DMZ: the untrusted internet reaches an external firewall, then the semi-trusted DMZ holding the public-facing servers, then an internal firewall, and finally the trusted internal network where the core system lives](images/dmz-architecture.png)

*A DMZ keeps internet-facing services in a watched middle zone, so a break-in there still cannot reach the core banking system directly.*

Points to note
- CBS security depends on isolation (staying unreachable); Internet Banking security depends on active defence (surviving constant exposure).
- This layered design is called "Defense in Depth" — even if the outer layer is breached, the inner layer still protects the real data.
- During a live threat, suspending the exposed channel first is a standard, low-cost precaution; it does not mean the core system was ever compromised.

### 2. Explain how Rate Limiting, WAF (Web Application Firewall), and Multi-Factor Authentication (MFA) prevent Brute Force and Credential Stuffing attacks in a banking application. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

Answer: Each of the three controls blocks the attack at a different stage, and together they stop a login-based attack from succeeding even if one stage fails.

First, understand the two attacks being defended against. A Brute Force Attack is when an attacker's script tries password after password against one chosen account, hoping to eventually guess correctly. A Credential Stuffing attack is different: the attacker already has real username-password pairs, usually stolen from some other website's data leak, and simply tries the same pairs on the bank's login page — betting that the customer reused the same password here. Both attacks depend on the same thing: being able to make thousands of login attempts automatically and quickly.

Rate Limiting stops that speed advantage. It is a rule set on the server that says, for example, "no more than five login attempts from one IP address or one account within one minute." A human typing a password occasionally never notices this limit, but a script trying thousands of combinations per second is slowed down so much that the attack becomes impractical before it succeeds.

A WAF, or Web Application Firewall, sits in front of the banking website and inspects every incoming request before it reaches the application. It looks for patterns that a normal customer would never produce — for instance, hundreds of login attempts arriving from the same source in a few seconds, or requests shaped like known attack tools. When it sees such a pattern, it blocks that traffic automatically. A WAF also catches other common attacks, such as SQL Injection, at the same checkpoint.

MFA, or Multi-Factor Authentication, adds a second proof of identity after the password. Even if Credential Stuffing finds a password that is correct, the attacker is still asked for something they do not have — a one-time password (OTP) sent to the customer's phone, a code from an authenticator app, or a fingerprint. Without that second factor, the stolen password alone is useless.

| Control | What it stops | How |
|---|---|---|
| Rate Limiting | Repeated automated attempts | Caps attempts per IP/account per time window |
| WAF | Malicious request patterns | Filters traffic before it reaches the app |
| MFA/OTP | Access using only a stolen password | Demands a second proof of identity |

Points to note
- No single control is complete on its own; using all three together is called "Defense in Depth."
- Rate Limiting and WAF act on the network/application side; MFA acts at the final identity-check step.
- Customers can also help by never reusing the same password across different websites, which is the exact weakness Credential Stuffing relies on.

### 3. Write short notes on any four of the following: Zero-Day Vulnerability, RTGS vs. BEFTN, BGD e-GOV CIRT, DMZ. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

Answer:

**Zero-Day Vulnerability** — This is a weakness in a piece of software that its own maker does not know about yet, so there is no official fix (called a "patch") available when an attacker finds and uses it. The name "zero-day" means the developer has had zero days to prepare a fix. Because security tools usually detect known threats by matching a known pattern, a brand-new, unreported weakness slips past them. Old software that is rarely updated is at higher risk, because any flaw in it tends to stay unpatched for a long time, giving attackers a bigger window to find and use it.

**RTGS vs. BEFTN** — Both are ways to move money electronically between banks in Bangladesh, but they work on different timing. RTGS stands for Real-Time Gross Settlement: each payment is processed on its own, immediately, one at a time, and is mainly used for large or urgent amounts. BEFTN stands for Bangladesh Electronic Funds Transfer Network: it collects many smaller payments together and processes them in batches at fixed times during the day, so a BEFTN transfer can take a few hours to complete, unlike the instant settlement of RTGS.

**BGD e-GOV CIRT** — The full name is Bangladesh Government e-Government Computer Incident Response Team. It is the national body that watches over the cyber security of government systems and other critical sectors, including banks. Its main jobs are to send out warning notices ("security advisories") when a new threat is found, to help organisations respond when they are actually attacked, and to share intelligence about ongoing threats so that banks and agencies can take precautions in advance, exactly as happened before the December 2026 bank alerts.

**DMZ (Demilitarized Zone)** — In networking, a DMZ is a separate section of a company's network set aside for services the public needs to reach, such as a website or an email server. It sits between the open internet and the private internal network, with a firewall on each side. If an attacker breaks into a server placed in the DMZ, they still cannot step straight into the private internal network, because the inner firewall stands in the way — the damage stays contained in the outer zone.

Points to note
- Zero-day flaws are dangerous specifically because no patch exists yet; patching promptly once one is released closes the window.
- RTGS trades speed for being used sparingly (big/urgent payments); BEFTN trades speed for handling high volumes cheaply.
- A DMZ does not stop every attack — it limits how far a successful attack can spread.

### 4. What is NPSB (National Payment Switch Bangladesh) and, with reference to a recent incident, explain its security importance. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

Answer: NPSB is the shared national switch that lets a card or account from one Bangladeshi bank work at another bank's ATM, point-of-sale machine, or payment system — and it matters for security because a weakness at any single connected bank can turn into a loss that reaches the whole network through this shared switch.

Before NPSB existed, a customer of Bank A generally could not use an ATM or payment terminal belonging to Bank B. NPSB, run by Bangladesh Bank (the central bank), removed that limit by acting as a common middle system: when a customer uses their card or app at another bank's channel, the request passes through NPSB, which checks it and forwards it to the customer's own bank for approval, then carries the result back. This is called interoperability — many different banks' systems working together as one.

This shared design brings a real security lesson. During the December 2026 period of bank cyberattack alerts, a related incident was reported at Bangladesh Development Bank (BDBL), where unauthorised transactions worth about Tk 12 to 13 lakh were carried out from customer accounts through NPSB, using the bank's own mobile application as the entry point. This shows that the switch itself does not need to be broken into for money to be lost — if one connected bank's mobile app or authentication step is weak, an attacker can use that single weak door to move money through the shared NPSB rails, affecting a service that many other banks also depend on.

Because of this, every bank connected to NPSB carries a shared responsibility: each one must keep its own login security, One-Time Password checks, device verification, and transaction monitoring strong, because the overall safety of the interbank network is only as strong as its weakest connected member. Bangladesh Bank, as the operator, also runs its own monitoring and sets minimum security rules that every connected bank must follow.

Points to note
- NPSB = interoperability switch for ATM/POS/card/mobile transactions between different banks.
- A single bank's weak app security can cause losses that travel through the shared NPSB network.
- The fix is layered: NPSB-level monitoring plus strong security at every individual connected bank.

### 5. Name any three risks from the OWASP Top 10 and explain their impact on a banking web application. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

Answer: The OWASP Top 10 is a well-known list, published by a non-profit security project called OWASP (Open Web Application Security Project), of the most common and most dangerous weaknesses found in web applications; three of the risks most relevant to a banking website are SQL Injection, Cross-Site Scripting, and Broken Authentication.

SQL Injection happens when an attacker types specially crafted text into an ordinary input box, such as a login or search field, in a way that changes the meaning of the database command running behind it. If the banking application does not check its inputs carefully, this can let the attacker read other customers' account details, or even change balances, directly from the database. The standard defence is to validate and clean every input, and to use "parameterised queries," a safer way of writing database commands that treats user input as plain data and never as a command.

Cross-Site Scripting, or XSS, happens when an attacker manages to insert a small malicious script into a web page, for example through a comment box or a message field that is not properly filtered. When another customer later opens that page, their own browser runs the hidden script without knowing it. This can be used to steal the customer's active session (letting the attacker act as that customer) or to redirect them to a fake page designed to steal their login details.

Broken Authentication covers weaknesses in how a website checks and manages who is logged in — for example, session identifiers that do not expire, no limit on login attempts, or a password policy that is too weak. If authentication is broken, an attacker who steals or guesses a session token can act as a logged-in customer without ever knowing the real password.

| Risk | How it is exploited | Typical impact on a bank |
|---|---|---|
| SQL Injection | Malicious input changes a database command | Leaked or altered account/transaction data |
| Cross-Site Scripting | Malicious script runs in another user's browser | Stolen session, phishing, fake pages |
| Broken Authentication | Weak session or login controls | Account takeover without the real password |

In a banking application, any one of these three can lead directly to financial loss, leaked personal data, and damaged customer trust, which is why regular security testing (called penetration testing) and writing code with security built in from the start (secure coding practice) are treated as mandatory, not optional, steps before such a system goes live.

Points to note
- All three risks are about trusting user input or user sessions too much; the fix is always to verify, never assume.
- Multi-Factor Authentication reduces the damage of Broken Authentication even if a session or password is compromised.
- The OWASP Top 10 list is updated periodically, so banks review their defences against the latest version regularly.
