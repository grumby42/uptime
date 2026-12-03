# Edition 4 (vCISO): verified facts
Fetched 2026-12-03 (UTC). These are the ONLY real-world facts the edition 4 build may use without its own fetch. WebFetch returns long sentences in segments, so before shipping, spot-check each quote on its primary page and copy it in exactly. If a page can't be fetched, say nothing beyond what is here.

## FTC Safeguards Rule, 16 CFR 314.4 (a comparison only: it binds the financial institutions the FTC rule covers, not a town, co-op or clinic)
Sources: Cornell LII, https://www.law.cornell.edu/cfr/text/16/314.4, and the govinfo CFR 2022 PDF, https://www.govinfo.gov/content/pkg/CFR-2022-title16-vol1/pdf/CFR-2022-title16-vol1-sec314-4.pdf. Both agree on the opening of (a).
- (a): "Designate a qualified individual responsible for overseeing and implementing your information security program and enforcing your information security program (for purposes of this part, "Qualified Individual")." This sentence was reassembled from two segments, so check it against the page before quoting it whole.
- (a): "The Qualified Individual may be employed by you, an affiliate, or a service provider."
- (a): "To the extent the requirement in this paragraph (a) is met using a service provider or an affiliate, you shall:"
  - "(1) Retain responsibility for compliance with this part;"
  - "(2) Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and"
  - "(3) Require the service provider or affiliate to maintain an information security program that protects you in accordance with the requirements of this part."
- (i): "Require your Qualified Individual to report in writing, regularly and at least annually, to your board of directors or equivalent governing body." If no such body exists, the report "shall be timely presented to a senior officer responsible for your information security program." The report includes:
  - "(1) The overall status of the information security program and your compliance with this part; and"
  - "(2) Material matters related to the information security program, addressing issues such as risk assessment, risk management and control decisions, service provider arrangements, results of testing, security events or violations and management's responses thereto, and recommendations for changes in the information security program."

## Kaseya VSA, July 2021 (retell in outline only; the game's vendor is original)
Source: CISA current-activity page "CISA-FBI Guidance for MSPs and their Customers Affected by the Kaseya VSA Supply-Chain Ransomware Attack", https://us-cert.cisa.gov/ncas/current-activity/2021/07/04/cisa-fbi-guidance-msps-and-their-customers-affected-kaseya-vsa. The URL is dated 4 July 2021; the fetched text showed no date, so cite the date as the URL's.
- The attack: "the recent supply-chain ransomware attack leveraging a vulnerability in Kaseya VSA software".
- For MSPs:
  - "Enable and enforce multi-factor authentication (MFA) on every single account that is under the control of the organization, and—to the maximum extent possible—enable and enforce MFA for customer-facing services." This sentence was reassembled from segments; spot-check it.
  - "Implement allowlisting to limit communication with remote monitoring and management (RMM) capabilities to known IP address pairs, and/or"
  - "Place administrative interfaces of RMM behind a virtual private network (VPN) or a firewall on a dedicated administrative network."
- For MSP customers:
  - "Ensure backups are up to date and stored in an easily retrievable location that is air-gapped from the organizational network;"
  - "Revert to a manual patch management process that follows vendor remediation guidance, including the installation of new patches as soon as they become available;"
  - "Implement: Multi-factor authentication; and Principle of least privilege on key network resources admin accounts."
- Defender-side only. Use no vulnerability details, no ransomware group name, and no victim counts (none were fetched).

## AA24-038A (Volt Typhoon), for the Quiet Thread across clients
Source fetched: ASD's ACSC copy of the joint advisory, https://www.cyber.gov.au/about-us/view-all-content/alerts-and-advisories/prc-state-sponsored-actors-compromise-and-maintain-persistent-access-us-critical-infrastructure. The CISA page and both PDFs failed to fetch from this session; the build agent tries the CISA page again and cites it if it loads. CISA's alert URL is dated 2024/02/07.
- Title: "PRC state-sponsored actors compromise and maintain persistent access to U.S. critical infrastructure"
- "Volt Typhoon actors are pre-positioning themselves on IT networks to enable lateral movement to OT assets"
- Victims confirmed in "Communications, Energy, Transportation Systems, and Water and Wastewater Systems sector organizations"
- "Volt Typhoon actors maintaining access and footholds within some victim IT environments for at least five years"
- "the use of living off the land (LOTL) techniques is a hallmark of Volt Typhoon actors' malicious cyber activity"
- The game never says the Quiet Thread actor is Volt Typhoon. The advisory is framing only: the same patterns are seen across many victims.

## Carried, already verified (re-check on the page before quoting)
- CSF 2.0 GV.RR-02 (Core, CSWP 29), as quoted in Charter's CREDITS.md.
- NICE OG-WRL-007 tasks T1060, T1310, T1054, T0006, T1234, T1779, T1476, each on its own NICCS page, version 2.0.0 as NICCS shows it.
- NICE has no vCISO or fractional-CISO role (CAREER_LADDER §4).
