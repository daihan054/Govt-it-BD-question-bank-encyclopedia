<!-- TOC START -->
**Table of Contents** — 1 subtopic · 5 questions

Written **practice questions** for **Computer Network Security** — with model answers. These came from no real exam, so they are kept out of `2. All-previous-year-question/written/` and are never counted in the previous-year count reports.

- [Current Affairs: Dec 2026 Bangladesh Bank Cyberattack Alerts (5)](#current-affairs-dec-2026-bangladesh-bank-cyberattack-alerts-5)

<!-- TOC END -->

---

# Computer Network Security

## Current Affairs: Dec 2026 Bangladesh Bank Cyberattack Alerts (5)

### 1. What is the difference between Core Banking System (CBS) and Internet Banking channels in terms of security architecture? *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

    Answer: CBS is the bank's central server-based system that stores every customer account, ledger and core transaction record. It normally runs on a closed/segmented internal network (behind a DMZ and firewalls), is not directly reachable from the public internet, and is accessed only through authorised branch terminals or approved channels — so its external attack surface is small.

    - Internet Banking (plus the mobile app, e-Wallet, etc.) is an external-facing application layer, directly reachable from the public internet, and therefore far more exposed to OWASP-type attacks (SQL Injection, XSS, Credential Stuffing, Brute Force), DDoS and API abuse.
    - This is exactly why, during the December 2026 threat alerts, banks kept the CBS and ATM network running while suspending only the internet-facing channels (Sonali e-Wallet, BEFTN, e-challan, QR code banking) — the risk was mainly at the application/network layer, not the core system.
    - Security architecture therefore follows a "Defense in Depth" principle: a firewall/DMZ sits between internet banking and the CBS in layers, so that even if the outer channel is compromised, the core system stays protected.

### 2. Explain how Rate Limiting, WAF (Web Application Firewall), and Multi-Factor Authentication (MFA) prevent Brute Force and Credential Stuffing attacks in a banking application. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

    Answer: In a Brute Force Attack, the attacker tries every possible password against one specific account. In Credential Stuffing, the attacker uses username-password pairs leaked from other sites and tries them across many accounts at once, since people often reuse the same password on multiple sites.

    - **Rate Limiting**: Limits how many login attempts are allowed from a single IP or account within a given time window, making it impractical for an automated script to try thousands of attempts.
    - **WAF (Web Application Firewall)**: Detects abnormal traffic patterns (e.g. a huge number of login requests from the same source, bot signatures) and blocks them, and also filters payloads such as SQLi/XSS.
    - **MFA/OTP**: Even if the password matches, access is not granted without a second factor (OTP, authenticator app, biometric). So even if Credential Stuffing matches the password, the attacker is blocked at the second step.
    - Together these three form "Defense in Depth" — if one layer is bypassed, the next layer still protects the account, which is far more effective than relying on a single control.

### 3. Write short notes on any four of the following: Zero-Day Vulnerability, RTGS vs. BEFTN, BGD e-GOV CIRT, DMZ. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

    Answer:

    - **Zero-Day Vulnerability**: A security flaw in software that the vendor/developer does not yet know about, or for which no patch has been released yet. Hackers exploiting this gap can bypass conventional signature-based security, since there is no signature yet. Old/unpatched (legacy) systems carry a higher risk.
    - **RTGS vs. BEFTN**: RTGS (Real-Time Gross Settlement) settles each transaction individually and instantly, mainly used for large-value/urgent transfers. BEFTN (Bangladesh Electronic Funds Transfer Network) processes small-to-medium transactions in batches at fixed intervals, so it is not instant.
    - **BGD e-GOV CIRT**: Full form — Bangladesh Government e-Government Computer Incident Response Team. It monitors cyber threats for government institutions and critical information infrastructure, issues security advisories, provides incident-response support, and shares threat intelligence — including situational alerts about large-scale attack risks on critical infrastructure and the banking sector.
    - **DMZ (Demilitarized Zone)**: A separate network segment where public-facing services (e.g. a web server, an internet banking portal) are placed, isolated from the internal network (e.g. CBS) by a firewall. This means that even if an outsider compromises the public service, they cannot directly reach the internal system.

### 4. What is NPSB (National Payment Switch Bangladesh) and, with reference to a recent incident, explain its security importance. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

    Answer: NPSB is a central switch operated by Bangladesh Bank that provides interbank interoperability for ATM, POS and card/mobile-based transactions — i.e. it lets one bank's card or app be used to transact through another bank's channel.

    - In a recent incident, unauthorised transactions of about Tk 12-13 lakh were carried out from BDBL customers' accounts through NPSB, using the bank's mobile application.
    - This shows that if authentication and transaction verification are weak at an inter-bank switch point, an application-layer weakness in one bank can put the entire interbank network at risk.
    - Therefore, every bank connected to NPSB must keep its own API/app security strong (OAuth, rate limiting, device fingerprinting, real-time anomalous-transaction monitoring/SIEM), because the weakest link determines the risk of the whole system.

### 5. Name any three risks from the OWASP Top 10 and explain their impact on a banking web application. *[current affairs: Dec 2026 Bangladesh bank cyberattack alerts]*

    Answer:

    - **SQL Injection (SQLi)**: Inserting malicious SQL code through an input field to view or alter database information (customer account data) without authorisation. Prevented with input sanitisation and parameterised queries.
    - **Cross-Site Scripting (XSS)**: Injecting a malicious script into a web page, which runs in the user's browser and can be used to steal session cookies or for phishing.
    - **Broken Authentication**: Weak session management or password policy lets an attacker take over a legitimate user's session/account — this is exactly where MFA and session timeout play an important role.
    - In a banking application, these vulnerabilities can directly cause financial loss and leakage of customers' personal information, which is why regular penetration testing and secure coding practice (secure SDLC) are made mandatory.
