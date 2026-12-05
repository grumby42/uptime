# Edition 4 (vCISO): verified facts
Fetched 2026-12-03 (UTC). These are the ONLY real-world facts the edition 4 build may use without its own fetch. WebFetch returns long sentences in segments, so before shipping, spot-check each quote on its primary page and copy it in exactly. If a page can't be fetched, say nothing beyond what is here.

## FTC Safeguards Rule, 16 CFR 314.4 (a comparison only: 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by activity; the game makes no claim about what applies to a town, a co-op or a clinic)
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

## Slice 2 (the water co-op), 2026-12-04 (UTC)
- **No new real-world fact.** No water-sector rule, standard or advisory is quoted or named in slice 2: the co-op's plant, its vendor, its gateway, its records and its board are invented (game), and the vendor-path lesson is the series' own (Town Hall's Water Plant, recalled exactly; it is game text, not a real-world fact).
- **Reused, spot-checked again before quoting:** 16 CFR 314.4(a), shown on the comparison card a second time for the co-op's letter, labelled as a comparison only (fix pass: the label no longer says "not a co-op's rule"; see 16 CFR 314.2 below). Cornell LII, https://www.law.cornell.edu/cfr/text/16/314.4, fetched 2026-12-04 (WebSearch, then WebFetch on the result link). In segments, word for word as the card has them: "Designate a qualified individual responsible for overseeing and implementing your information security program" / "and enforcing your information security program (for purposes of this part, “Qualified Individual”)."; "The Qualified Individual may be employed by you, an affiliate, or a service provider."; "To the extent the requirement in this paragraph (a) is met using a service provider or an affiliate, you shall:"; "Retain responsibility for compliance with this part;"; "Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and"; "Require the service provider or affiliate to maintain an information security program" / "that protects you in accordance with the requirements of this part." (The inner marks are LII's curly ones, as re-checked in the slice-1 fix pass, N-1.)
- **Recalled from Town Hall (game text, grepped and quoted exactly; tests/lighterage.js checks each string against editions/town-hall/):** water-data.js, the Field Manual's "Vendor remote access on demand" and "Zones and conduits" entries and the benign vendor-session clue; water-story.js, the lesson line and Gil's directive rebuttal. See edition4-timeline.md, slice 2, Day 115 11:00.
- Not used in slice 2: 314.4(i); the CISA-FBI Kaseya VSA guidance; AA24-038A (later slices).

## 16 CFR 314.2(h)(1), fix pass of slice 2 (review_lighterage2.md, M-9), 2026-12-04 (UTC)
Source: Cornell LII, https://www.law.cornell.edu/cfr/text/16/314.2, fetched 2026-12-04 13:47 UTC (WebSearch, then WebFetch on the result link). The page's heading: "16 CFR § 314.2 - Definitions." WebFetch returned (h)(1) in segments; joined in order they read:
- "Financial institution means any institution the business of which is engaging in an activity that is financial in nature" / " or incidental to such financial activities as described in section 4(k) of the Bank Holding Company Act of 1956," / " 12 U.S.C. 1843(k)."
- "An institution that is significantly engaged in financial activities, or significantly engaged in activities incidental" / " to such financial activities, is a financial institution."
- **Quoted in the game (one segment only, word for word):** "engaging in an activity that is financial in nature". The rest is here as context and is not shown in the game.
- Use: the comparison cards (Fennerby's and the co-op's) say only that 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by activity, and that the game makes no claim about what applies to the town or the co-op (each is for its own lawyer). No other claim is made.

## Slice 3 (client 3, the Brindlecote clinics; the Compact retainer; the triage week), 2026-12-04 (UTC)
Fetched 2026-12-04 19:46 to 19:47 UTC (from the tool log), each via WebSearch, then WebFetch on the result link. All three on the Legal Information Institute (Cornell Law School). eCFR (https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308) was tried as a second source and failed at its site; nothing from it is used. WebFetch returns quotes in segments of under 125 characters; each sentence below was then spot-checked whole on the same page ("yes, one sentence, those words in that order").
- **45 CFR 160.103, "Covered entity"** (https://www.law.cornell.edu/cfr/text/45/160.103; heading "45 CFR § 160.103 - Definitions."): "Covered entity means:" / "(1) A health plan." / "(2) A health care clearinghouse." / "(3) A health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter." (part (3) reassembled from two segments, "A health care provider who transmits any health information in electronic form" and "in connection with a transaction covered by this subchapter.", and spot-checked whole).
  - **Quoted in the game:** "Covered entity means:" and part (3) only.
  - **Use:** to show that whether the rule applies turns on facts the definition names (what a provider transmits, and in connection with what). The clinics are invented; the game invents no such fact and makes no claim either way: that is for the clinics' privacy officer and their own counsel.
- **45 CFR 164.308(a)(2)** (https://www.law.cornell.edu/cfr/text/45/164.308; heading "45 CFR § 164.308 - Administrative safeguards."): (a) opens "A covered entity or business associate must, in accordance with § 164.306:"; (a)(2): "Standard: Assigned security responsibility. Identify the security official who is responsible for the development and implementation of the policies and procedures required by this subpart for the covered entity or business associate." (reassembled from "Standard: Assigned security responsibility. Identify the security official who is responsible for the development" and "and implementation of the policies and procedures required by this subpart for the covered entity or business associate.", and spot-checked whole).
  - **Quoted in the game:** (a)(2), its heading and its sentence.
  - **Use:** the shape (the entity identifies its own security official). No claim that the rule requires or forbids a contractor in the role.
- **45 CFR 164.530(a)(1)(i)** (https://www.law.cornell.edu/cfr/text/45/164.530; heading "45 CFR § 164.530 - Administrative requirements."; (a)(1) is "Standard: Personnel designations."): "A covered entity must designate a privacy official who is responsible for the development and implementation of the policies and procedures of the entity." (reassembled from "A covered entity must designate a privacy official who is responsible for the development and implementation" and "of the policies and procedures of the entity.", and spot-checked whole).
  - **Quoted in the game:** (a)(1)(i).
  - **Use:** the shape (the entity designates its own privacy official). No claim about who must be told of anything, or when; that is the clinics' privacy officer's, with counsel.
- **Not used:** no breach-notification provision, no business-associate provision, no state law. No claim is made that any of these rules applies, or does not apply, to the invented clinics.
- **Reused, unchanged:** 16 CFR 314.4(a) and 314.2(h)(1) on the comparison card, reachable from the clinics' and the Compact's letters as before (spot-checked in slice 2's fix pass on 2026-12-04).
- **Recalled from earlier editions (game text, grepped and quoted exactly; tests/lighterage.js checks each against its source):**
  - Charter, editions/charter/story.js (the remit): "Each member’s own leadership decides for that member. The Compact coordinates; it doesn’t command."
  - Crossroads, editions/crossroads/story.js (the Mayor's offer): "One incident response programme for all of them: the town, the Public Library, the School District, the Community Clinic, Fire & EMS Dispatch and the Regional Airport."; and (the on-call queue) "The on-call queue: the Compact’s leads work it, and anything that needs you reaches you by phone."
  - Town Hall, editions/town-hall/council-story.js: "Audra runs IT delivery; security is one input among her costs and uptime. The council decides what risk the town accepts."; editions/town-hall/basement-story.js: "Audra Finch, CIO."
  - Charter, editions/charter/data.js (Noor's role): "counsel for the town and the shared services".

## Slice 4 (reports and renewals), 2026-12-05 (UTC)
Re-spot-checked before quoting, on the Legal Information Institute (Cornell Law School), https://www.law.cornell.edu/cfr/text/16/314.4 (heading "16 CFR § 314.4 - Elements."): WebSearch "16 CFR 314.4 Elements of an information security program Cornell LII" at 2026-12-05 09:34:11 UTC, then WebFetch on the result link at 09:34:14, 09:34:22 and 09:34:36 UTC (times from the tool log). The second fetch returned paragraph (i) in ten consecutive verbatim segments; the third confirmed each sentence whole ("Yes" to each) and that the paragraph is lettered (i).
- **(i)**, joined from its segments, word for word: "Require your Qualified Individual to report in writing, regularly and at least annually, to your board of directors or equivalent governing body." / "If no such board of directors or equivalent governing body exists, such report shall be timely presented to a senior officer responsible for your information security program." / "The report shall include the following information:"
- **(i)(1)**: "(1) The overall status of the information security program and your compliance with this part; and"
- **(i)(2)**: "(2) Material matters related to the information security program, addressing issues such as risk assessment, risk management and control decisions, service provider arrangements, results of testing, security events or violations and management's responses thereto, and recommendations for changes in the information security program."
- The apostrophe in "management's" is a straight one on the page as fetched (the fetch was asked, and said so); the game quotes it straight.
- These match the slice-1 entry above (fetched 2026-12-03) word for word; the slice-1 entry quoted only the first sentence of (i) and the second in part, so the whole of (i) is quoted here.
- **Quoted in the game:** (i)'s three sentences, (i)(1) and (i)(2), on one card before the Compact's report and in the Field Manual, labelled as the earlier cards are: "A comparison only. 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by what a business does (“engaging in an activity that is financial in nature”). This game makes no claim about what applies to [the client]." No sentence claims the rule applies, or does not apply, to the town, the co-op, the clinics or the Compact. The shape shown (game): a written report to the governing body, regularly, with the programme's overall status and its material matters.
- **No other new real-world fact in slice 4.** The renewal rule, the report scale, the page length, every record and every hour are game. Recalled series text (Charter's papers rule, the Compact's privacy tolerance, POL §4, the appetite statements) is game text, grepped and quoted exactly; tests/lighterage.js checks each against its source.
