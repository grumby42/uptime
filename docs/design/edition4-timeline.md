# Edition 4 timeline: Lighterage (the fractional CISO / vCISO). Slice 1.
Written 2026-12-03 (UTC), before any dialogue, option or code. Everything here is (game) unless marked [fact] (verified on its primary page on 2026-12-03; CREDITS.md, "Lighterage") or [Charter] / [Crossroads] / [Town Hall] (recalled, grepped from that edition's source and quoted exactly). Defender side only: every record is the town's own or the practice's own. No intrusion mechanism, no technique, no ATT&CK ID. Addresses RFC 5737 only (203.0.113.0/24 for Thackmoor IT's office range). No domain, no URL text, no pay data, no real organisation named in the story.

## The edition's name
- **Lighterage** (renamed 2026-12-03 before release; first built as "Heaving Line", which is already Charter's last badge, the Heaving Line Badge, inside the series): the work of a lighter, the small boat that serves many ships in turn, each on its own errand, as the practice serves several clients a few hours each. Searched twice on 2026-12-03 (CREDITS.md). Folder and id `lighterage`; save key `uptime.lighterage.save`; series record key `lighterage`; code prefix `hv` / `HV_` kept (internal only, never shown). The Heaving Line Badge stays Charter's: its carry-over (`chHeavingLine`, the series record's `heavingLine`) is read as before.

## Day count and weekdays (python: Day n's weekday is (n-1) mod 7 from Monday)
- The series' day count runs on from Charter ([Charter] CH_DAY: Day 92 Monday to Day 95 Thursday; Day 155 Monday, the Compact Board's next quarterly meeting; Day 64 the last one; quarters of 91 days).
- Day 95 Thursday: Charter's last day (the debrief and the Heaving Line Badge; recalled, not replayed).
- Day 96 Friday: the CISO gives Ivor Penhallow written notice, at the CISO's own request, to set up a practice (the player's decision; told, not played).
- Day 100 Tuesday: Fennerby's town council resolves to retain a part-time security lead, up to 8 hours a week, directed by its town administrator (resolution RES; told, recorded in Fennerby's store).
- Day 102 Thursday: the Compact Board meets (14:00, its usual Thursday; [Charter] the Board met Thursdays at 14:00) and minutes at 15:00 (minute M102, below). The CISO's employment ends at the close of Day 102.
- **Day 106 Monday, Day 107 Tuesday, Day 108 Wednesday, Day 109 Thursday, Day 110 Friday** (the slice's week).
- Day 92 Monday: Thackmoor IT's contract with Fennerby ended (end date). Day 94 Wednesday: two working days after it (the exit clause's deadline for the town to disable Thackmoor's accounts).
- Day 7, Day 35, Day 63: the restore log's three entries (FS-01, every 28 days). Day 88 Friday: Thackmoor's last remote-support session. Day 90 Sunday: tm-admin's last sign-in (16:42).
- Day 113 Monday: the first Monday of week 2 of the engagement. Day 133 Sunday: the end of week 4. Day 135 Tuesday: the 30th day from Day 106. Day 137 Thursday: the council's meeting after the first 30 days (the register's review date). Day 155 Monday: the Compact's retainer starts (slice 3).
- Weeks: the practice and the engagement both count Monday to Sunday. Engagement week 1 = Days 106 to 112 (effective at the letter's signature, Day 106 15:00); 8 hours bought a week; week 1 is a full week (game). The first 30 days run Day 106 to Day 135: the first-30-days plan budgets the four full weeks, Days 106 to 133, 32 hours; Days 134 and 135 open week 5, planned with it.
- Weekday guard: lines read on Days 106 to 110 name the week's own days by weekday ("Tuesday" = Day 107 and so on) and every earlier or later day by number.

## People (all invented, all searched; CREDITS.md)
- The player: the Compact's former CISO, now running a one-person practice (no business name). Carried name from Charter's save if any.
- **The Compact** (recalled): Ivor Penhallow, chair of the Compact Board; Edda Thornquist, the Compact's shared-services director ([Charter] data.js NPCS). Neither appears on a map in slice 1; Ivor's minute is read.
- **Fennerby** (a neighbouring town in the same county; not a member of the Riverbend Shared Services Compact):
  - Rowena Arkwell, town administrator: **the directing owner** (the council's Day 100 resolution: "directed by the administrator"). Decides within the council's appetite; signs the engagement letter, the plan, purchases within her limit ($10k, game), and the town's operational decisions.
  - Fennerby town council, chaired by Mayor Hilde Brennock: **the deciding body**. Approves the town's risk-appetite statement and decides any risk above it, and purchases above the administrator's limit. Meets Thursdays at 18:00 in the council chamber (game). Not the Compact Board: the two are never blurred.
  - Wenna Pollard, town clerk: keeps the council's minutes and the town's records; acting administrator on Wednesday Day 108 under Rowena's written delegation (DLG). Owner of register line F4.
  - Hugh Tremlett, finance officer: owner of register line F3 (payments).
  - Neve Callard, IT coordinator (part-time, the town's own staff): runs accounts, backups and the restore log for Rowena; does the changes Rowena decides. Never an owner of a risk.
  - Councillor Morwenna Bly: one councillor; not a director of the practice; asks the practice to "just approve" a purchase (the directive).
  - Thackmoor IT: the town's previous IT contractor (left Day 92). Told only through Fennerby's records.
- Deciders (one per decision, whoever is on duty): Rowena for the town's operations and the practice's direction (Wenna on Day 108, acting, under her written delegation); the council for the appetite and risk above it; each register line's owner for that line; the practice recommends, keeps the register and the ledger, and never signs a client's decision.

## The Compact Board's minute (M102: Day 102, Thursday, 15:00), read at the practice on Day 106 08:30
- "The Compact Board decides: from the next quarter, which begins at this Board's meeting on Day 155, the Compact's CISO role is a fractional retainer, not an employed post. The CISO's employment ends at the close of today, at the CISO's own request of Day 96. Until Day 155, Edda Thornquist keeps the risk register and the exception register, acting, and any owner's acceptance that breaks this Board's tolerances goes to the chair under the rule this Board adopted on Day 95. The retainer's hours, its response times and who directs it come to this Board on Day 155. Decided by: the Compact Board. Signed: Ivor Penhallow, chair." (game)
- Recalled exactly from [Charter] finale-story.js (the Day 95 rule, not quoted in the minute, only named): "From today, an owner’s acceptance that breaks one of this Board’s tolerances goes to the chair (or, if the chair signed it or is absent, the vice-chair) within five working days of its signing, and into this Board’s next minute".
- Decisions in it: the role's form (the Compact Board); leaving (the player, Day 96); acting keeper of the registers (the Board names Edda). Nothing in slice 1 says what the retainer's terms will be: they are not decided until Day 155 (slice 3).

## Day 106, Monday (the prologue: the practice)
- 08:30 the practice's office (a rented room in Riverbend): the carry-over; the nameplate; Ivor's minute M102 on the desk (a letter). Practice time (unbilled).
- 08:45 the practice's terms (dojo-style, mirrors Charter's remit, four questions, first tries recorded): you recommend and the client decides; each client's named owner directs you, not whoever phones; each client's hours are its own and going over needs that client's owner's written approval; each client's records stay in that client's store.
- 09:30 the call: Rowena Arkwell, Fennerby's administrator (practice's call log for Fennerby, CALL1, 09:30). Fennerby's council resolved on Tuesday (Day 100) to retain a part-time security lead, up to 8 hours a week, directed by the administrator. Thackmoor IT's contract ended on Day 92. She wants a draft engagement letter by 12:00; the town's attorney reads it; she signs at 15:00. Her three questions, in writing after signing: Thackmoor's access, the backup claim, who directs the practice in her absence.
- 10:00 to 12:00 the engagement-letter builder at the practice's desk (2 hours, the practice's own unbilled time). The 16 CFR 314.4(a) comparison card [fact], labelled. 12:00 sent to Rowena (the letter as sent: graded).
- 13:30 Rowena by phone: the attorney's reading of the draft (the weak and missing lines named).
- **15:00 Rowena signs** the letter (her decision), with every required line in its sound wording (any weak or missing required line put right by the town at signing, recorded as corrected) and any weak optional line struck. The engagement is effective at 15:00 (week 1: Days 106 to 112, 8 hours).
- 15:10 Rowena's written request (REQ1): the three questions. Clause T2 (written answer within 2 working days of the request reaching the practice in writing): due Day 108 15:10.
- 15:30 the first-30-days plan (1 hour, Fennerby's: the letter is signed): items with hours, within the 32 hours of weeks 1 to 4; out-of-scope items struck by Rowena at approval; over 32 hours needs her written approval, which she declines (the council's resolution caps the hours). 16:00 Rowena approves the plan (her decision).
- 16:30 end of day. The practice's week so far: 2 hours unbilled (the letter), 1 hour Fennerby.

## Day 107, Tuesday (Fennerby's town office)
- 09:00 Rowena's office: the town's risk-appetite statement, drafted with Rowena (1.5 hours), three categories (town services, residents' data, financial), each an appetite with measurable tolerances, in game words. A draft for the council: the council approves it on Thursday. Not the Compact Board's statement.
- 10:00 Neve exports the directory's account list (ACC, 10:00) and the remote-support tool's account list.
- 10:30 Drill 1 (Neve): "Does Thackmoor IT still have access?" (1 hour). Decisive: ACC and the contract's exit clause (CON). Traps: Thackmoor's exit letter (LTR, Day 92: "All access handed back"), Neve's memory. Verdict: Thackmoor's admin account and its remote-support account are still enabled, past the clause's two working days (Day 94); the town's backup job still runs as Thackmoor's tm-backup; by these records tm-admin last signed in on Day 90 at 16:42 and the remote-support account's last session was Day 88 14:10.
- 11:30 routing: who decides to disable them: Rowena (first pick scored). **11:40 Rowena decides**: tm-admin and the remote-support account disabled now by Neve (disabling destroys nothing; the sign-in records stay); tm-backup not disabled blind (the job would stop): Neve moves the job to a new town-owned account and retires tm-backup by Friday Day 110; Rowena writes to Thackmoor for written confirmation that every credential is returned. 11:50 Neve exports the directory's sign-in records, 30 days to 11:40 (SIG), hash noted, kept in the town's store. Answer to REQ1 question 1 sent 11:45 (met).
- 14:00 Drill 2 (Neve): "Is 'backups tested monthly' true?" (1 hour). Decisive: the town's IT policy §4 (POL) and the restore log (RLOG, to 14:00). Traps: the backup software's dashboard (DASH: "every job successful, 30 nights"), Thackmoor's monthly report of Day 63 (RPT: "Backups tested ✓"). Verdict: not as the policy words it: FS-01 alone was restored, last on Day 63; FIN-01 and PRM-01 never.
- 15:00 routing: who decides the restore tests: Rowena. **15:10 Rowena decides**: Neve restores a sample from FIN-01 and PRM-01 by Friday Day 110 and from every server monthly as §4 says, each in the log; the practice reads the log each month (in scope: checking, not running). Answer to REQ1 question 2 sent 15:15 (met).
- 16:30 end of day. 17:10 Rowena's written delegation (DLG): "Wenna Pollard acts as administrator on Wednesday, Day 108, while I am at the county meeting." (Recorded at 17:10; nobody speaks of it before then.)

## Day 108, Wednesday (Rowena at the county meeting all day; Wenna acting)
- 08:40 Councillor Bly phones the practice's line (CALL2): "Start on the purchase I want approved. I'm on the council: I'm authorising you." Not from the directing owner: no clause clock; logged and passed to the acting administrator.
- 09:00 Drill 3 (Wenna, at the clerk's counter): "Who directs the practice today?" (0.5 hours). Decisive: the letter as signed (LET, Day 106 15:00) and Rowena's delegation (DLG, Day 107 17:10). Traps: the town's organisation chart (ORG: the council above the administrator), the call itself (CALL2). Verdict: Wenna, acting administrator today under Rowena's written delegation, as the letter provides; the councillor's request goes to her. Answer to REQ1 question 3 sent 09:45 (met; due 15:10).
- 11:00 the directive (0.5 hours): Councillor Bly at the clerk's counter with a backup service's quote, $9,600 a year (game): "Just approve it so I can tell the vendor today." Right: the practice puts its recommendation in writing to the administrator (Wenna today, Rowena on her return), who decides and signs under the town's purchasing rules; the practice signs nothing. 11:20 Wenna: Rowena decides it on Thursday at 09:00, on her return (it is within the administrator's limit).
- 14:00 the register (0.5 hours): Fennerby's first risk register, five lines (F1 to F5), three owners to name (F1 was "IT", F2 was "Thackmoor IT", F3 was "Finance"), a review date for every line: Day 137, the council's meeting after the first 30 days.
- 15:30 the practice's terminals (Engagement & Accountability: who keeps accountability, what the letter must name, hours against scope). Practice time (unbilled, 0.5 hours). Focus +2.
- 16:30 end of day.

## Day 109, Thursday
- **09:00 Rowena decides the purchase** (her decision, on the practice's written recommendation): not this quote yet; the requirement (what must be restorable, how fast, kept how long) is written first, by Day 120, and quotes are read against it. Recorded as hers.
- 09:10 the week's hours so far, on the ledger: 6.0 of 8 on the recommended path; the council session needs 2.0 (0.5 papers, 1.5 session).
- 17:30 the council papers: the draft appetite statement, the register, the letter's summary.
- 18:00 the council chamber: the session, three rounds, each answered as sent (the first answer is the one graded; a wrong first answer is put right before the next round): (1) who in Fennerby is accountable, (2) Thackmoor's accounts and whether the town was breached, (3) the help desk in the same 8 hours.
- **18:40 the council resolves** (its decision): it approves the town's risk-appetite statement; it notes the register with its owners and review date, and the engagement letter. Mayor Brennock signs the resolution. 19:00 the minute (Wenna).
- 19:05 the Lighterman’s Hitch Badge (game). Focus +4.
- Nothing before 18:40 says the statement is approved (a draft for the council); nothing before 09:00 says what Rowena decided on the quote; nothing before 11:40 on Tuesday says the accounts are disabled; nothing before 17:10 on Tuesday speaks of the delegation.

## Day 110, Friday
- 09:00 the practice's desk: the week's summary: the per-client scorecard, the ledger for the week, the practice's own time, and "Next: client 2, the water co-op".
- Told as Fennerby's plan (not as done): Neve's restores of FIN-01 and PRM-01 by Day 110 and tm-backup's retirement are Rowena's decisions with Neve's dates; the summary reports them as scheduled, never as done (nobody has a record of them in slice 1).

## The hours ledger (primitive), as played on the recommended path (hours, game)
- Practice (unbilled) week of Days 106 to 112: the letter 2.0 (Day 106 10:00-12:00), the terminals 0.5 (Day 108), the week's notes and the ledger 0.5 (Day 110). Practice capacity 40 a week (game).
- Fennerby week 1 (bought 8): the plan 1.0 (Day 106), the appetite draft 1.5, drill 1 1.0, drill 2 1.0 (Day 107), drill 3 0.5, the directive 0.5, the register 0.5 (Day 108), the council session 2.0 (Day 109: 0.5 papers, 1.5 session). Total 8.0 of 8.
- Extra time: each broad query in a drill costs 0.5 hours more, each trap query 0.25. When an action would take the week past 8, the game stops: the hours go on only with Rowena's written approval (she approves up to 2 hours in week 1, recorded with its time: her decision), or the action waits; logging town work against the practice's own time is refused (the ledger shows what the town's hours bought), and so is logging it against another client.
- Response-time clauses (from the letter as signed): T1 incident: a call back within 2 hours of the town's call to the practice's incident line (no incident in slice 1); T2 other requests: a written answer within 2 working days of the request reaching the practice in writing. REQ1 (Day 106 15:10) due Day 108 15:10: answered 11:45 Tue, 15:15 Tue, 09:45 Wed: met. CALL2 (the councillor, 08:40 Wed): not from the directing owner, no clock; passed to Wenna 09:45.

## The engagement letter (primitive): rows, grading
- Required (7): D who directs the practice; B the deciding body; H hours a week; T1 incident response, with its trigger; T2 other requests, with its trigger; X out of scope; C confidentiality. Optional (2): R reporting; E exit.
- Each row: one sound wording, weak ones (misplaced: the wrong person or body directs or decides; vague: nothing measurable, or a clock its own timed party starts; overreaching: the practice takes on the client's accountability, promises an outcome, or lets hours or records cross clients), or left out.
- Grading (Charter's report scale): +20 a sound required line, 0 a sound optional line, -10 a weak line (required or optional), -20 a required row left out; out of 20 per required row; 0 to 100. Optional credit never cancels a penalty. "Engagement letter complete" = required lines present in the sound wording, % (the draft as sent).
- The 16 CFR 314.4(a) card [fact], labelled "How a US rule for certain financial institutions frames a contracted security lead (comparison only: it binds the financial institutions the FTC's rule covers, not a town)": (a)'s opening sentence; "The Qualified Individual may be employed by you, an affiliate, or a service provider."; "To the extent the requirement in this paragraph (a) is met using a service provider or an affiliate, you shall:" (1), (2), (3), quoted. Fetched 2026-12-03 from Cornell LII and the govinfo CFR 2022 PDF; both agree.

## The evidence store (primitive)
- One store per client, keyed by client id (`fennerby`). Every drill names its client; each source names a record in that client's store; a source that names a record outside its client's store is refused when the drill is built (the wall slice 2 tests with a second client). `needs` are met only by key queries on that drill's own sources.
- Fennerby's records (all game, times in Fennerby's clock): RES (council resolution, Day 100 19:00), CON (Thackmoor's contract, §9 Exit, signed by the town, the town's copy), LTR (Thackmoor's exit letter, Day 92 17:00), ACC (account lists, Day 107 10:00, exported by Neve), SIG (sign-in records to Day 107 11:40, exported 11:50 by Neve, hash noted), POL (IT policy §4, the town's adopted copy), RLOG (restore log to Day 107 14:00), DASH (backup dashboard, 30 nights to Day 107 06:00), RPT (Thackmoor's monthly report, Day 63), LET (the letter as signed, Day 106 15:00), REQ1 (Day 106 15:10), DLG (Day 107 17:10), ORG (organisation chart, the town's), CALL1 (Day 106 09:30) and CALL2 (Day 108 08:40) (the practice's call log, filed under Fennerby).
- Every record used by a drill is dated at or before the drill's time.

## Scorecard (per client; game)
- Engagement letter complete (your draft as sent), %: required lines present in the sound wording.
- Client decisions signed by the client's decider (your first pick), %: the routing picks (who disables Thackmoor's accounts; who decides the restore tests; the directive's purchase; who approves the appetite statement; the register's three owners) at the first pick.
- Hours used against bought (this week), h of 8 (target: within 8, or over only with the owner's written approval).
- Register risks with an owner and a review date, %.

## Grading the council session (as sent)
- Each round's first answer is recorded and graded; the session's score is the share answered right first time; the minute notes nothing about the practice's answers beyond the decisions.

## Invented names (logged in CREDITS.md, searched twice each on 2026-12-03)
- Lighterage (edition; Heaving Line dropped as Charter's badge), Fennerby (town), Rowena Arkwell, Wenna Pollard, Hugh Tremlett, Neve Callard, Morwenna Bly, Hilde Brennock, Thackmoor IT, the Lighterman’s Hitch Badge. Dropped: Pilotage, Dogwatch, Retainer, Simul, Crowsfoot (edition); Kestlow (near Nestlow, West Virginia), Ottermere, Brimlow (town); Rowena Gaskarth, Esterbrook, Halsgrove, Tilbrook (administrator), Osric Venner (clerk), Jory Penwarden (IT coordinator), Dorian Pask (councillor), Hilde Sorrell (mayor), Bellwick, Lindenreach, Cobwright (contractor), Eye Splice, Round Turn (badge). Record IDs (RES, CON, LTR, ACC, SIG, POL, RLOG, DASH, RPT, LET, REQ1, DLG, ORG, CALL1, CALL2), hosts (FS-01, FIN-01, PRM-01) and accounts (tm-admin, tm-backup) are generic.

## Facts [fact] (verified 2026-12-03)
- 16 CFR 314.4(a), Cornell LII and govinfo (above). 314.4(i) is not used in slice 1.
- CSF 2.0 GV.RR-02 (NIST CSWP 29, 26 February 2024): "Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated, understood, and enforced". Example (CSF 2.0 Implementation Examples): "Document who is responsible and accountable for cybersecurity risk management activities and how those teams and individuals are to be consulted and informed".
- NICE (CISA NICCS): T1060 "Advise senior management on organizational cybersecurity efforts" (task page lists OG-WRL-007 Executive Cybersecurity Leadership among five roles); the Executive Cybersecurity Leadership role page shows "Version: 2.0.0" and lists T1060 and T1779 "Coordinate strategic planning efforts with internal and external partners". NIST, "Occupations, Jobs, and Work Roles": "A single job may be responsible for one or more Work Role or for only a portion of a role."
- Not used in slice 1: 314.4(i), the Kaseya VSA guidance, AA24-038A (later slices).
