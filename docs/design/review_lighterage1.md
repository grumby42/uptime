# Review: Lighterage (edition 4) slice 1, the practice and client 1 (Fennerby)
Independent review panel, stamped 2026-12-04 02:13 UTC (`date -u`). Five roles: a practising fractional CISO; Fennerby's administrator (the client's directing owner); a client council chair; an internal auditor; a principal DFIR consultant. Reviewed at dd1c1d9 (build ARCD-20261203-2329Z). Scope: editions/lighterage/ (edition.json, ledger.js, data.js, prologue-data.js, story.js, town-data.js, town-story.js), tests/lighterage.js, the Lighterage rows of tests/tells.js, CREDITS.md (Lighterage), README.md, index.html (the series menu) and Charter's "Next" lines. These were checked against SPEC_ed4.md, SPEC_ed4_slice1.md, facts_ed4.md, CAREER_LADDER.md, LESSONS.md (every class), BACKLOG.md, edition4-timeline.md, ed4s1-build.md (including "Decisions for Ted"), review_charter4.md, review_charter5.md and both fix logs.

Nothing in the repo was edited except this file. Nothing was committed, pushed or scheduled, and no bot was run. Commands run, all read-only:
- `node tests/lighterage.js`: exit 0, passed 31, failed 0.
- `node tests/tells.js`: exit 0, no FAIL.
- `node tools/lentell.js` and `node tools/tells2.js`: lines 1-22 and 1-23 are identical to docs/design/ed4s1/base.
- `node tests/tells.js --report`: lines 1-585 are byte-identical to the base (cmp).
- A vm harness in the scratchpad, outside the repo, that loads the three data files and measures every scored list.

Line numbers are for each file on its own.

Severity scale (as requested):
- **Blocker:** a real-world fact is wrong as published, or the slice breaks its own hard rule.
- **Major:** a LESSONS class recurs, the game teaches something wrong, or the primitive will not carry slice 2 as built.
- **Minor:** a real weakness that teaches nothing wrong outright.
- **Nit:** a small point.

---

## Verdict
**Not ready to ship as is. One blocker and eight majors, all fixable without changing the design.**

The quoted facts match their primary pages word for word: 16 CFR 314.4(a), GV.RR-02 and its example, T1060, T1779, version 2.0.0 and NIST's work-roles sentence. The comparison card is labelled correctly. Addresses are RFC 5737 only, there is no pay data, and no real organisation is named in the story. The carry-over leaves every earlier save untouched, and the Town Hall, Crossroads and Charter tells are byte-identical.

**The blocker** is one sentence of narration. It claims that no US rule binds a town to any of this, but at least one US state statute requires a town's governing body to adopt a cybersecurity program.

**The edition's own primitive does not hold together.**
- The council's resolution caps the hours at 8, yet the letter's sound wording, the ledger, the dojo and Wenna's question all teach that the administrator (or the clerk, for a day) can approve more.
- Hours are fixed per action, so the hours line on the scorecard reads 8 of 8 on every path. So do the register line and the breaches count. These are fixed numbers shown as earned.
- The walls are keyed per client, but the state around them is not: the drills, routes, needs, letter, appetite, register, council and delegation are not keyed. Slice 2 would need a rewrite there.

**The DFIR content needs tightening.** The council is told that no Thackmoor account signed in after Day 90, but the backup service account signs in every night. Thackmoor's access is also left half-closed until Friday.

**Answer tells.** The letter's sound wording is never the longest or the shortest wording in any of its 9 rows. By chance that happens about 1 time in 1,700.

---

## Blocker

### B-1. "No US rule binds it to any of this" is a categorical legal claim, and it is false for at least one state
- **Where:** editions/lighterage/story.js:347 ("Before you draft": "Rowena’s town is not a financial institution, and no US rule binds it to any of this."). It is contradicted by the edition's own note at data.js:154 ("Lighterage never says what any law requires of Fennerby").
- **Problem:** "Any of this" means a designated security lead, direction and oversight, and a security program. The sentence goes beyond facts_ed4.md, which scopes the rule to "the financial institutions the FTC rule covers". It is the same class as review_charter5 B-1, where a scoped fact became a categorical claim. Fennerby's state is never named, so the sentence asserts something about every US jurisdiction, and that is wrong.
- **Evidence:** Ohio Revised Code §9.64, https://codes.ohio.gov/ohio-revised-code/section-9.64, fetched 2026-12-04 (UTC). Heading: "Section 9.64 | Political subdivision cybersecurity." Division (C): "The legislative authority of a political subdivision shall adopt a cybersecurity program." Effective date shown: September 30, 2025. A town in Ohio is therefore bound by a US (state) rule to adopt a program, through its council.
- **Fix:** replace the sentence with one scoped to the card: "Rowena’s town is not a financial institution, and the rule on this card does not bind it; what any law requires of Fennerby is for the town’s attorney. But one US rule for certain financial institutions frames a contracted security lead in a shape worth seeing." Add a tests/lighterage.js check that no Lighterage text says "no US rule", "no law" or "no rule binds". CREDITS needs no new entry, because the game should not cite Ohio. The panel cites it here only as evidence.

---

## Major

### M-1. The council caps the hours at 8, but the letter, the ledger, the dojo and Wenna's question all let the administrator (or the clerk) approve more (LESSONS 3, 8; governance)
- **Where:**
  - The record: RES, town-data.js:207 ("Day 100: retain a part-time security lead, up to 8 hours a week, directed by the administrator.").
  - Rowena at story.js:392: "That’s … against the 32 the council’s resolution buys. I won’t approve more in writing: **it caps the hours**." The H row's own rebuttal at prologue-data.js:57 says the same: "the council’s resolution caps it at 8".
  - Against that:
    - The sound H wording, prologue-data.js:56: "Hours: 8 a week, every week, more only with the administrator’s written approval first".
    - hvSpend, town-story.js:40-55: the "ask" branch is always approved, by Rowena or by Wenna.
    - hvApprove and hvActing, ledger.js:89-98.
    - The right answer to HV_HOURS_ASK, town-data.js:256: "No, not in this client’s 8 this week: with your written approval first, or next week", said to Wenna, the clerk acting for one day.
    - Dojo 3, town-data.js:274: "2 now, then the client owner’s written approval first for 2 more".
    - Council round 3, town-data.js:295: "A new letter, signed by the administrator", for a help desk that cannot fit in the council's 8 hours.
- **Problem:** the record the letter is built on says the council caps the hours. The administrator herself says so. Yet the game's "sound" wording and its right answers teach that the administrator, or the clerk for a day, can authorise spending past the governing body's resolution. An internal auditor would treat that as an unauthorised commitment. A council chair would treat it as the administrator overriding the council. The timeline (edition4-timeline.md:82, "she approves up to 2 hours in week 1") has the same conflict and is not even what the code does.
- **On the brief's question** (is Day 108's "Wenna acting" rule justified by the letter as written?):
  - **Direction: yes.** The signed D row reads "or whom she names in writing to act for her", LET (town-data.js:202) carries it, and DLG names Wenna for Day 108.
  - **Extra hours: no.** Not for Wenna, and not for Rowena either, because the council caps them. Wenna's own behaviour shows the delegation does not carry spending authority: at 11:20 she defers a purchase within the administrator's limit to Rowena (town-story.js:159). Yet hvActing makes her the only person who could approve hours that day.
- **Fix (choose one and pin it in the tests):**
  - (a) Amend RES and CALL1: "8 hours a week; up to 2 more in any week with the administrator’s written approval; more than that only by this council". The H sound wording then names that limit. Rowena's plan refusal becomes "the plan stays within the 32; the 2 extra a week are for what nobody planned". hvApprove refuses anything past 2 and routes the excess to the council.
  - (b) Keep the hard cap. The H sound wording becomes "8 a week, the council’s cap; more only by the council’s resolution". The HV_HOURS_ASK and dojo 3 right answers become "not this week: next week, or the council decides more". hvSpend's "ask" goes to the council.

  In either case:
  - Scope DLG to "directs the practice on Wednesday; spending stays with me".
  - Let hvApprove accept the principal as well as the delegate (see m-3).
  - Change council round 3's right answer to "Out of this letter’s scope and its hours. More hours are this council’s to decide; the letter then changes, signed by the administrator".

### M-2. Three of the four scorecard lines, and the breaches count, are the same on every path: fixed numbers shown as earned (LESSONS hard rule "fixed numbers never shown as earned"; LESSONS 12)
- **Where:**
  - Hours: every hvSpend cost is a constant (town-story.js:72, 102, 118, 134, 147, 181, 244). The total is 8.0 on every path.
  - Register: hvOwnedPct (story.js:99-102) can only read 100%. Every owner question loops until the right answer (town-story.js:186-192), and the review date is always set to Day 137 (:204).
  - Breaches: REQ1 is always answered at 11:45, 15:15 and 09:45 (town-story.js:109, 124, 136), so the count is always 0.
  - The scorecard says: "Scored on your advice: … the hours logged against Fennerby, and the register as recorded" (story.js:123).
- **Evidence:** tests/lighterage.js's off-path played run records "hours 8 of 8; register owners and dates 100%" beside "letter complete 43%" and "routing 38%". The recommended run gives the same 8 of 8 and 100%. The "Over the hours bought" modal (town-story.js:43-47) can never be reached in play. tests/lighterage.js reaches it only through direct API calls. The timeline's variable costs (edition4-timeline.md:82: "each broad query in a drill costs 0.5 hours more, each trap query 0.25") were never built. The build log's decisions record "Hours are fixed per action".
- **Problem:** the edition's first primitive never binds a player. The scorecard credits a poor path with three targets met. "Best" for hours shows the week's lowest reading (1.0 on Monday), which means nothing (N-2).
- **Fix:**
  - Build the timeline's costs: each broad query +0.5 h and each trap query +0.25 h, logged against the drill's client. A wasteful player then meets the over-hours modal, and with M-1 it routes correctly.
  - Replace "Register risks with an owner and a review date" with "Register owners named right first time (%)", from `register.first`.
  - Replace "Hours used against bought" with "Hours over bought without written approval (target 0)", plus "hours spent on queries that decided nothing". Or keep it and label it "(fixed in this slice, game)".
  - Drop the breaches line until a clock can be missed, or let the player choose when to send the REQ1 answers.
  - Add an off-path test that the three numbers differ from the recommended run.

### M-3. The council is told "no sign-in by them after Day 90", but tm-backup signs in every night, and the sign-in export that would decide it is never read (LESSONS 1; DFIR)
- **Where:**
  - The council round 2 right answer, town-data.js:289: "By the town’s records, no sign-in by them after Day 90. Beyond that, not known". "Them" means Thackmoor's accounts, which is what Councillor Bly asked about.
  - The evidence for it, ACC at town-data.js:116: "tm-backup: enabled … the nightly backup job runs as it (**last sign-in 01:00 today**, from FS-01)".
  - SIG ("sign-in records, 30 days to Day 107 11:40", town-data.js:28) is in the store but is not a source in any drill.
  - The drill 1 alternative "tm-admin was used after Day 92" is marked "Ruled out by these records" (town-data.js:135) from the account list's last-sign-in field.
- **Problem:**
  - The answer the game grades right is false for one of the three accounts, given to a governing body on Thursday.
  - A last-sign-in attribute on an account list is a summary field. It can lag or be overwritten, and it is not the sign-in record. The sign-in record (SIG) was exported, hash noted, and then never read.
  - Nothing covers the remote-support tool's own session log beyond the account list's "last session".
  - A DFIR principal would not let "ruled out" stand on a summary field while the log sits unread.
- **Fix:**
  - Round 2's right answer: "By the town’s sign-in records: tm-admin none after Day 90, the remote-support account none after Day 88; tm-backup only the nightly job from FS-01. Beyond those records, not known". Keep it within the length band.
  - Add SIG to drill 1 as a key source, or to a short follow-up beat at 11:50 before the council papers.
  - Change the alternative's why to "Not seen in the sign-in records (SIG, to 11:40): last Day 90 16:42".
  - Add a test that no council answer says "no sign-in" without tm-backup's exception.

### M-4. Thackmoor's access is left half-open: tm-backup's known password stays live to Friday, and the remote-support tool's tenant and agents are not addressed (LESSONS 5, 6; DFIR, fractional CISO)
- **Where:** the drill 1 response, town-data.js:140 ("tm-backup not disabled blind … retired by Friday"); Rowena at town-story.js:107; the decision at :105. The account "Remote-support tool: “Thackmoor technician”" is at town-data.js:116.
- **Problem:**
  - Not stopping the backup job is right. But the password of a departed contractor's service account stays valid for three more days. Rotating that password and updating the job's stored credential takes minutes, stops nothing and destroys nothing. That is LESSONS 5's shape: containment delayed when it would cost no evidence.
  - Whose remote-support tool it is never comes up. If the tenant is Thackmoor's, disabling one named account in it leaves Thackmoor able to reach every endpoint whose agent reports to that tenant.
  - This matters for the series: the slice 5 finale is a compromised remote-management supplier. Slice 1 should teach "whose tenant, and where its agents report" now.
  - Asking Thackmoor for "its word, in writing, that every credential is back" asks for another letter of the kind the drill has just shown to be wrong.
- **Fix:**
  - Rowena's 11:40 decision: "tm-backup’s password changed now and the job’s credential updated with it; the account retired by Friday".
  - Add a line: "the remote-support tool is the town’s own tenant (Neve’s console): Thackmoor’s technician account off, and its agents report to the town’s tenant only". Or, if it is Thackmoor's tenant: "its agents uninstalled from the town’s machines by Friday, Neve’s list".
  - Replace "its word in writing" with "a written list of every credential and copy it held, and its deletion confirmed under §9".
  - Add a register line F1 note and a test.

### M-5. The letter's sound wording is never the longest or the shortest in any of its 9 rows (LESSONS 14; about 1 in 1,700)
- **Where:** prologue-data.js:41-92 (HV_LETTER_ROWS). The check is tests/tells.js's letter-rows test ("the sound wording is the longest or second-longest in 4 of 9 rows (chance 5.0), and the shortest or third-longest or lower in 5").
- **Evidence (character lengths; the sound wording is marked \*):**

  | Row | Lengths | Sound wording's rank |
  |---|---|---|
  | D | \*96 / 110 / 118 / 58 | 3rd of 4 |
  | B | \*90 / 105 / 108 / 75 | 3rd of 4 |
  | H | \*86 / 100 / 101 / 67 | 3rd of 4 |
  | T1 | \*96 / 106 / 97 / 86 | 3rd of 4 |
  | X | \*82 / 108 / 90 / 35 | 3rd of 4 |
  | C | \*112 / 90 / 65 / 114 | 2nd of 4 |
  | T2 | \*95 / 72 / 108 | middle of 3 |
  | R | \*54 / 87 / 50 | middle of 3 |
  | E | \*82 / 123 / 57 | middle of 3 |

  The sound wording is at a length extreme in 0 of 9 rows, against 5.0 expected by chance (sd 1.5). The chance of no extremes is (1/2)^6 × (1/3)^3 = 1/1728. The rule "drop the two longest and the shortest" picks the sound line in 5 of 7 required rows, and this is the list that carries points. The tells.js check groups rank 2 with "longest" and rank 3 with "shortest", so it cannot see a middle tell. The prologue district shows the same lean: lentell gives longest 1 against 4.0 expected and shortest 2 against 4.0.
- **Fix:** make the sound wording the longest in two rows and the shortest in two (for example, X sound: "Not in scope: the town’s IT, legal advice, signing for the town"; C sound lengthened with "…, nor to any other client’s owner"). Add a two-sided "never extreme" check to tells.js for the letter rows and for each district: extremes ≥ chance − 2 sd.

### M-6. On Monday the player can walk into Fennerby before the call: Rowena and the mayor speak of the engagement and the statement before they exist (LESSONS 2), and the invariant cannot see it
- **Where:**
  - data.js:52-99 (door at :66): the practice's east door to hvtown has no lock, and Rowena's `cond` (data.js:106) is true on Day 106.
  - story.js:189: Rowena at 08:30 Monday says "You’ll want my letter signed before anything else", an hour before CALL1 (09:30). That day she is supposed to be on the phone at 09:30 and 13:30.
  - story.js:204: the mayor says "Bring the statement: the council decides it". The appetite statement is first raised by Rowena on Tuesday at 09:00.
  - story.js:201: Hugh tells an unengaged outsider "Suppliers do send us new bank details by email".
  - Every one of these idle lines carries `knows: []`, so hvAuditNow and the "outcome timing" test (tests/lighterage.js:324) cannot catch them. The `knows` tags are assigned by hand.
- **Fix:**
  - Lock the east door until `hvSigned`: "Fennerby’s office: not your client until the letter is signed".
  - Or give Monday lines that know nothing: Rowena: "Rowena Arkwell. I’ll call you." The mayor: "The council meets Thursdays at 18:00."
  - Tag Rowena's "my letter" line with `call1` and the mayor's line with a new `statementAsked` outcome (Day 107 09:00).
  - Add a test that walks to every NPC at the `start` step and at each step after it.

### M-7. The incident clock (T1) starts only for the administrator's call, but the signed letter says "the town’s call" (LESSONS 3; teaches incident routing wrong)
- **Where:** ledger.js:113-118 (hvRequest: `clock = r.from === by && r.clause && …`, applied to T1 as well); the signed T1 wording, prologue-data.js:62 ("within 2 hours of **the town’s call** to the practice’s incident line", "a trigger the town controls"); the Field Manual hvdirects, data.js:137 ("a request from anyone else is logged and passed to the person the letter names").
- **Problem:** under the code, Neve calling the incident line at 02:00 about encrypted servers starts no clock and is "passed to Rowena". That breaks the letter's own wording. It also teaches the opposite of incident practice: the incident line takes calls from the client's staff, and the practice then informs the director. Slice 2 (the water co-op, where a plant operator will be the one who calls) and the slice 5 finale will inherit this primitive.
- **Fix:** T1's clock starts on any call to the incident line from a person on the client's list (`HV_CLIENTS[c].people`), and the director is told. Only T2's "other requests" need the director. Reword hvdirects as "a request …; an incident call starts the incident clock whoever at the client makes it". Add a test: Neve's incident call at 23:30 starts T1 and is due 01:30.

### M-8. The evidence store is keyed per client, but the state around it is not: slice 2 needs a rewrite, not just a test, and there is one leak path now
- **Where and problem:**
  - `h.drills[key]` (town-story.js:62) and `HV_DRILLS` are keyed by the drill's name alone ("access", "restore", "directs"). The water co-op will plausibly need "access" (plant vendor access) and "restore". Its result would overwrite Fennerby's.
  - `hvRoute` (ledger.js:179) records a route only if no route with that key exists. A second client's "restore" or "disable" routing would be **silently dropped** from its scorecard.
  - `h.needs` (ledger.js:54) is one counter for the whole practice, yet the scorecard calls it Fennerby's.
  - `h.letter`, `h.plan`, `h.appetite`, `h.register`, `h.council`, `h.directive`, `h.minute` and `h.delegation` are single values, not one per client. `HV_DAYNAME` covers Days 106-110 only.
  - **Leak path now:** hvDrillBuild skips any source without `rec` (ledger.js:135, `if (!s.rec) continue;`). "Neve’s memory" passes the wall without a check. In slice 2, a source such as "what you remember from Fennerby" would pass too, and that is exactly the leak terms 4 of 4 teaches against ("Your own memory of similar clients").
  - hvAuditNow's wall check (ledger.js:219) re-derives each source's client from the drill itself, so it only repeats the build-time check. It never checks what was shown, where a result was written, or any move between clients.
- **Fix, now, while one client makes it cheap:**
  - Key all per-client state as `h.c[client] = {letter, plan, appetite, register, council, directive, minute, delegation, drills, routes, needs}`.
  - Key routes by `client + ':' + key`.
  - Give every source that has no record a `person` that must be in `HV_CLIENTS[client].people`; refuse any other source.
  - Record on each drill result the store it read and the store it wrote to, and have the invariant compare them.
  - Add the test slice 2 will need now, with a dummy second client: drills, routes and needs stay apart; a source naming another client's person is refused; a personal record (PRM-01's residents' data, flagged `personal: true`) can never be moved.

---

## Minor

### m-1. "Our council resolved on Tuesday" on Monday Day 106 means Day 100, but reads as tomorrow (LESSONS 2, the timeline's own weekday rule)
story.js:299. edition4-timeline.md:258: "lines read on Days 106 to 110 name the week's own days by weekday … and every earlier or later day by number." **Fix:** "resolved on Day 100". The timeline at :281 says the same and should follow.

### m-2. "The Compact keeps you from Day 155" says more than the minute decides
story.js:152. The minute (story.js:149) decides that the role becomes a fractional retainer. It leaves the retainer's hours, response times and director to Day 155, and it names no holder. The narration presumes the Board's choice of who holds it. **Fix:** "From Day 155 the Compact’s CISO role is a retainer, on terms its Board will set; you hope to hold it."

### m-3. The delegation is modelled as a transfer, not an addition
hvActing (ledger.js:89-92) makes Wenna the only valid approver on Day 108. Rowena, reachable at a county meeting, is refused (tests/lighterage.js pins "Wenna, not Rowena, on Wednesday"). Wenna's delegation also has no stated scope. **Fix:** accept either the principal or the named delegate within the delegation's stated scope. Scope DLG to "directs the practice; spending stays with me" (see M-1). LESSONS 8's "whoever is on duty" still holds, because each decision is recorded with one decider.

### m-4. Wenna's two decisions are not in the decisions log (LESSONS 9)
Deferring the quote to Rowena (town-story.js:159) and declining extra hours ("My call, for today", :161) are decisions with a decider, but they are not hvDecide records. The auditor cannot trace them. **Fix:** add the decisions `defer-quote` and `hours-108`, decided and signed by Wenna, at 11:20 and 11:25.

### m-5. The council's papers go out 30 minutes before a meeting that approves the appetite
story.js:194 ("The council’s papers go out on Thursday at 17:30"); edition4-timeline.md:309. A council chair would not accept a risk-appetite statement on 30 minutes' notice, and public bodies normally post agendas well ahead. Charter used "papers out Wednesday 17:00" (charter-timeline.md:58). **Fix:** papers out Wednesday at 17:00 (the register is set at 14:30). Move the 0.5 h "papers" entry to Day 108.

### m-6. "Graded as sent" for the council, and the plan's choices, carry nothing to the scorecard; one routing line is mislabelled
- `h.council.first` appears only in prose (town-story.js:257-259; story.js summary) and on no scorecard line.
- The plan (story.js:398-409) accepts out-of-scope items and drops recommended ones at no cost.
- The scorecard line "Client decisions signed by the client’s decider" also counts the `hours` pick (town-story.js:160). That pick is the practice's own reply, not a client decision.

**Fix:** add "Council: answered right first time (%)", and "Plan: out-of-scope items sent" (target 0). Count `hours` under its own label, or not at all.

### m-7. Answer tells in the scored lists (LESSONS 14)
- HV_HOURS_ASK (town-data.js:256-259): the right answer is the only refusal opener ("No, …"; the others open "Fine", "I’ll", "Happily").
- Dojo 3 (town-data.js:274-276): both distractors open "All 4 now", so the right answer is the odd one out.
- The scanner reports "approval" right in 4 of 4 options that use it, "written" right in 3 of 5, "nam(e)" right in 6 of 7, and "Compact" (0 of 5) and "Bly" (0 of 3) never right. Each passes its rule, but each is a reliable way to rule options in or out.

**Fix:** open one hours-ask distractor with "No:" (for example, "No: and I’ll tell the councillor the town can’t afford it"). Make one dojo 3 distractor "2 now and 2 more on Wenna’s word by phone". Put "written approval" into one wrong answer, and "the Compact" into one right one (for example, a routing answer: "Not the Compact’s Board: Fennerby’s council").

### m-8. "Ruled out" is used where the records only fail to show something (LESSONS 1)
town-data.js:221 ("She named someone else by phone later": "Ruled out: the letter asks for a written delegation"). A phone naming is not *ruled out*; it would simply not count. The same applies at :222 ("The council voted to direct the practice itself": "Ruled out: its resolution of Day 100"). A vote after Day 100 is not excluded by the Day 100 resolution. **Fix:** "Weighed: a delegation by phone wouldn’t count under the letter; the only written one names Wenna" and "Weighed: the council’s only resolution on it, Day 100, has the administrator direct".

### m-9. The register is never read against the appetite the council has just approved
- HV_REG_LINES (town-data.js:69-74) has owners and dates, but no rating against the three tolerances.
- F2 (FIN-01 and PRM-01 never restored) cannot be shown to meet "no town service down more than 1 working day". F4 cannot be shown to meet the MFA tolerance for residents' records.
- Neither line is routed to the council as risk above appetite, even though "the council … decides any risk above it" is the edition's core rule.

**Fix:** a "within appetite?" column at the register step (F2: "not shown: above appetite until the restores are logged"), and one line in the council's resolution (the council notes F2 above appetite until Day 110's restores, its decision). This can wait for the slice 4 report if the timeline says so.

### m-10. The letter lacks two rows a fractional CISO would insist on
The two rows:
- **The practice's own access** to the town's systems: named accounts only, MFA, logged, and disabled at exit. This is the Thackmoor lesson turned on the practice. E covers only the exit.
- **Out-of-hours incident authority:** who may tell Neve to isolate a server at 02:00 if Rowena cannot be reached.

**Fix:** an optional row A ("Access: named accounts for the practice, MFA, logged; none shared") and a sentence in T1's sound wording or the incident-plan item p5. Optional rows earn nothing, so scoring is unaffected.

### m-11. Timeline errors and drift (process; LESSONS 2, 3)
- edition4-timeline.md:15: "Day 88 Friday" and "Day 90 Sunday". By the timeline's own formula ((n−1) mod 7 from Monday), Day 88 is a **Thursday** and Day 90 a **Saturday**. The game names no weekday for either, so no player-facing text is affected.
- edition4-timeline.md:82 describes extra-hours costs and "she approves up to 2 hours in week 1". Neither exists in code (M-2).

**Fix:** correct both lines, and regenerate the timeline's ledger section from the code after M-1 and M-2.

### m-12. Purchase limit against contract value (administrator)
The quote is "$9,600 a year" against a "$10k" limit (town-story.js:145, 159). Municipal purchasing rules usually apply the limit to a contract's total value, so a multi-year term would exceed it. **Fix:** "a one-year contract, $9,600 (game)", or have Wenna ask the term.

### m-13. Accessibility, from the code
- The nameplate `<textarea id="codebox">` (story.js:144) has only a placeholder: no `<label>` and no `aria-label` (WCAG 1.3.1, 3.3.2, 4.1.2). **Fix:** `aria-label="Name on the practice’s door"`.
- The register table shows each owner's first word only (town-story.js:175), so a line reads "IT", "Thackmoor" or "Finance" before the owners are named. **Fix:** show the full name, or "(was IT)".
- The signed state of the ledger tile is shown by colour alone (story.js:93; WCAG 1.4.1). It is decorative, so this is acceptable if the ledger text keeps saying it.
- The engine's modal (engine/engine.js:300-304) has no `role="dialog"`, `aria-modal` or focus move. This is carried from earlier editions and not new here, but Lighterage's long letter editor relies on it. Put it on BACKLOG.

Phone layout: the letter editor's longest row is 123 characters plus its note. layout.js and modalfit cover the letter editor, plan, register, resolution and summary at 360 px (per the build log; not re-run here). Nothing in the markup forces a width.

### m-14. Custody of two records is weaker than the rest (internal auditor, DFIR)
town-data.js:30-31: RLOG "kept by Neve, read at 14:00" and DASH "Neve’s screen". There is no copy in the town's store and no hash, while ACC and SIG have both. No time base is stated: Thackmoor's letter and report are in Thackmoor's time. Charter's fix pass S-4 added a time base. **Fix:** "RLOG: photographed at 14:00 by Neve, hash noted, in the town’s store"; "DASH: screenshot 14:05, hash noted"; and one line in the drill: "All times are Fennerby’s; Thackmoor’s as it states them".

---

## Nits
- **N-1.** The card and data.js:143 put straight `"Qualified Individual"` inside curly outer quotes. LII shows curly “ ” (WebFetch, 2026-12-04) and govinfo's 2022 PDF shows ‘‘ ’’. The words match exactly; render the inner marks as on LII.
- **N-2.** The "Best" column for hours (story.js:118-120) shows the week's minimum (1.0 on Monday). Show "—" for hvHours.
- **N-3.** Thursday after 09:00, Wenna's idle line (story.js:192) still says "Rowena decides the quote when she’s back, Thursday at 09:00". Wenna stands at the counter while "Wenna for the minute" is in the chamber, and the mayor sits in an empty chamber all week. Make the line past tense, and show Brennock and Wenna only on Thursday evening.
- **N-4.** story.js:84: "Unexplained note(s)" is capitalised mid-sentence.
- **N-5.** The Lighterman's Hitch Badge's power (town-story.js:260: requests "logged against its client, with its clause’s trigger time beside it") is already what the ledger does for everyone (story.js:431). Give it a power the base game lacks.
- **N-6.** The restore log runs every 28 days (Days 7, 35, 63). FS-01's own Day 91 test was also missed, and the verdict could say so.
- **N-7.** RPT (Day 63, 17:00) and every restore entry fall on Sundays.
- **N-8.** The summary logs "Fennerby’s invoice" (town-story.js:293), but the letter has no fee row. Add "fees: outside the game (no pay data)" to GAME_NOTES, or call it "the hours statement".

---

## The panel, each in its own voice

### A practising fractional CISO
- **What works.** The letter's spine (who directs, who decides, hours, clocks with triggers, out of scope, confidentiality) is what I put in every engagement letter. Grading the draft as sent while the client's attorney redlines it is how it really goes. The town correcting your weak lines is realistic and humbling. The "practice’s own time is not where a client’s work goes to hide" rule is right, and it is rarely taught.
- **What I'd fix first.**
  - M-1 (the cap): I cannot invoice hours the resolution doesn't authorise, whoever signs the note.
  - M-7: my incident line takes the IT coordinator's 2 a.m. call. Anything else is malpractice.
  - m-10: my own access is the first row I write after the Thackmoor story.
- **Realism.**
  - Eight hours fully used in week one with no slack is tight but believable.
  - Drafting a risk appetite on day two before any baseline assessment is fast. I'd say so in a line ("a first statement, to be revisited after the 30 days").
  - Doing the appetite before the register is defensible if the register is then read against it (m-9).

### Fennerby's administrator (Rowena Arkwell's chair, so to speak)
- **The letter.** D is how I'd write it: me, or whom I name in writing. But my note for Wednesday made Wenna *direct* the practice. It did not hand her my purchasing authority, and the game knows it, because Wenna sends the quote back to me. Then it lets her approve spending (M-1, m-3).
- **The cap.** The council's 8 hours are the council's. I said so myself at the plan. Don't make me contradict myself on Wednesday.
- **Purchasing.** A $9,600-a-year quote is within my limit only if it is one year (m-12).
- **Directive.** The councillor's "just approve" is handled correctly: logged, passed to the person acting, a written recommendation, and my decision on my return.

### A client council chair
- **Who decides what.** The council approves its own appetite, not the Compact Board. That is right and clearly held: every Compact-flavoured answer is rebutted, and the invariant checks it. The resolution's wording (approve the appetite; note the register and the letter) is how a minute should read. The Mayor signs and the clerk minutes.
- **What I'd object to.**
  - Papers 30 minutes before the meeting (m-5).
  - Being told "no sign-in after Day 90" when the backup account signs in nightly (M-3).
  - Being told a help desk is a matter for a new letter signed by the administrator, when it is a matter of the council's hours (M-1).
- **Directly questioning the vCISO.** I would also expect the vCISO to answer me *with* the administrator present, as here, and to say "this is the administrator's decision" where it is. Rounds 1 and 3 do that.

### An internal auditor
- **The trail is good.** Every decision has one decider and one signer, the practice signs nothing, and the invariant runs at five checkpoints. The letter's corrections at signing are recorded. Hashes are noted for ACC and SIG. Records are dated at or before the drill that reads them. The 39-of-39 mutation check is a real control.
- **Gaps.**
  - Wenna's decisions are not logged (m-4).
  - Two records have no copy and no hash (m-14).
  - Three scorecard metrics cannot vary (M-2). An auditor reading "every metric at its target" on a poor path would call that a design defect in the control.
  - The wall invariant checks only what the build already checked (M-8).
  - The `knows` tags are self-declared, so the timing control misses lines nobody tagged (M-6). The control should check lines from their text and flags, not trust labels.

### A principal DFIR consultant
- **What I'd sign.** The drills are defender-side and record-led, with good traps: the exit letter, the dashboard and the tick in the report. "Enabled isn't used, and unused isn't gone" is the right lesson. Disabling first because it destroys nothing is correct.
- **What I wouldn't sign.**
  - The council answer (M-3) rests on a summary field while the sign-in export sits unread, and it is wrong for tm-backup.
  - A departed contractor's service-account password stays live for three days. Rotating it now costs nothing (M-4).
  - Nobody asks whose remote-support tenant it is. With an RMM-supplier finale coming, this is the slice to plant it.
  - State a time base (m-14).
- **Depth.** For a CISO or DFIR reader the cases are a fair starting depth. Adding SIG as a key source, plus the tenant question, would make drill 1 a case they would discuss.

---

## Decisions for Ted: the panel's view
1. **Lighterage as the name, hv/HV_ kept internally, the Lighterman's Hitch Badge kept.** Agree. "Lighterman's hitch" is a real knot name (as "Rolling Hitch" was). Our searches (2026-12-04) found no organisation, product or game called Lighterage, Fennerby, Thackmoor or Rowena Arkwell. The name collision with Charter's Heaving Line Badge was caught and resolved properly.
2. **Series menu "Next edition: coming later (the CIO edition)"; Charter now says "Next: Lighterage, the fourth edition (the series menu)".** Agree. Verified in index.html:37-38, tools/build.py:142, editions/charter/finale-story.js:399, story.js:285 and edition.json.
3. **The Day 102 minute (leaving at the CISO's own request of Day 96; Edda acting; the retainer's terms on Day 155).** Agree, with m-2: the narration should not presume who holds the retainer.
4. **Fennerby is not a Compact member; its council approves its appetite.** Agree. It is held everywhere and enforced by the invariant.
5. **Hours fixed per action; over the week only with written approval by whoever directs the practice that day (Wenna on Day 108).** Disagree on both halves.
   - Fixed hours make the ledger and its metric fixed (M-2).
   - The approval rule conflicts with the council's cap and with the delegation's evident scope (M-1, m-3).
   - Build the timeline's per-query costs, and choose M-1 (a) or (b).
6. **Register review Day 137.** Agree. It is a Thursday, the council's first meeting after Day 135.
7. **Council graded as sent (first answer).** Agree, but surface the grade on the scorecard (m-6).
8. **The town corrects the letter at signing; the scorecard reads the letter as sent.** Agree. It is realistic and keeps LESSONS 12.
9. **Client 2 named only as "the water co-op".** Agree.

---

## Verified as correct
Pages fetched 2026-12-04 (UTC) unless noted.
- **16 CFR 314.4(a).**
  - Cornell LII, https://www.law.cornell.edu/cfr/text/16/314.4 (WebFetch; curl is blocked by this session's proxy), reads:
    - "Designate a qualified individual responsible for overseeing and implementing your information security program" / "and enforcing your information security program (for purposes of this part, “Qualified Individual”)."
    - "The Qualified Individual may be employed by you, an affiliate, or a service provider."
    - "To the extent the requirement in this paragraph (a) is met using a service provider or an affiliate, you shall:"
    - "Retain responsibility for compliance with this part;"
    - "Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and"
    - "Require the service provider or affiliate to maintain an information security program that protects you" / "in accordance with the requirements of this part."
  - govinfo, https://www.govinfo.gov/content/pkg/CFR-2022-title16-vol1/pdf/CFR-2022-title16-vol1-sec314-4.pdf, reads the same words; the defined term is in ‘‘ ’’.
  - The card (prologue-data.js:95-103), FACTS hv3144a (data.js:143) and CREDITS match word for word (N-1 is typography only).
  - Paragraph (i) (CREDITS only) matches: "Require your Qualified Individual to report in writing, regularly and at least annually," / "to your board of directors or equivalent governing body."
- **The card's label.** "How a US rule for certain financial institutions frames a contracted security lead (comparison only)" and "Not Fennerby’s rule: the FTC’s Safeguards Rule binds the financial institutions it covers, not a town." These appear on the card, in the Field Manual and in the dojo explanation ("for the financial institutions that rule covers"). The card says nothing binding about a town; B-1 is in separate narration.
- **CSF 2.0 GV.RR-02.**
  - NIST CSWP 29, https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf, dated "February 26, 2024": "Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated," / "understood, and enforced", with no closing punctuation. It matches story.js:355 and data.js:144.
  - Implementation Examples, https://www.nist.gov/system/files/documents/2024/02/21/CSF%202.0%20Implementation%20Examples.pdf, dated "February 26, 2024" on its first page: Ex2 "Document who is responsible and accountable for cybersecurity risk management activities" / "and how those teams and individuals are to be consulted and informed". It matches, and it is attributed to the IE rather than the Core.
- **NICE.**
  - https://niccs.cisa.gov/tools/nice-framework/task/t1060: "Advise senior management on organizational cybersecurity efforts", listed for OG-WRL-001, -003, -007 (Executive Cybersecurity Leadership), -008 and -014; no version shown.
  - https://niccs.cisa.gov/tools/nice-framework/work-role/executive-cybersecurity-leadership: "(Version: 2.0.0)", T1060 as above, and T1779 "Coordinate strategic planning efforts with internal and external partners".
  - NIST, https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center/occupations-jobs-and-work-roles: "A single job may be responsible for one or more Work Role or for only a portion of a role."
  - All quoted exactly in data.js:145 and CREDITS. The work-role ID OG-WRL-007 comes from the task page, which is the page CREDITS cites for it.
- **Attribution.** Every quote names its document: LII and govinfo for 314.4; the CSF Core for GV.RR-02; the IE for the example; the NICCS task and role pages and NIST's work-roles page for NICE.
- **Recalled Charter facts** were grepped and match: the Day 95 rule's wording (finale-story.js:345), "the light line thrown first, so the heavy one can follow" (:362), the badge's power (:363), CH_POL_NEXT_BOARD = 155, and Board rounds on Thursdays at 14:00.
- **Hard rules.**
  - The only address is 203.0.113.24 (RFC 5737). There is no domain, URL or e-mail in the edition's files.
  - There is no pay or fee figure; $9,600 and $10k are prices and limits, labelled (game).
  - No ATT&CK ID and no intrusion mechanism.
  - No real organisation is named in the story. FTC and NIST appear only in labelled fact cards.
- **Name searches** are logged in CREDITS.md (each name twice, with the dropped names). The panel's own searches (WebSearch, 2026-12-04: "Lighterage" with company, software and cybersecurity; "Fennerby" OR "Thackmoor" OR "Rowena Arkwell") found no collision. One medieval-records hit was opened and does not contain either name.
- **Governance (apart from M-1, M-7 and m-3).**
  - One decider per decision, and the practice signs nothing (enforced by hvAuditNow and its re-created failures).
  - The council, not the Compact Board, approves the appetite (ledger.js:214-215; routing rebuttals).
  - The councillor's "just approve" is logged, passed to the acting administrator with no clock, met with a written recommendation, and decided by Rowena on Thursday at 09:00.
  - No borrowing between clients, and no hiding client work on the practice's own time (hvLog; tested with a second client).
  - REQ1's clock starts at the written request (15:10), not at the morning call, and is due Day 108 15:10. T2 counts working days (Friday 16:00 → Tuesday 16:00).
- **Scoring.**
  - The letter is graded from the picks copied at send.
  - Only required rows earn: +20 for sound, −10 for weak, −20 for omitted, and optional rows 0 or −10. The tested scores 100, 100 padded, 71 and 71 padded, 93, 79 and 0 confirm that optional credit never cancels a penalty.
  - "Complete" counts required rows only. The council and routing record the first answer.
  - The panel found no path where a weak choice *earns* points. The fixed metrics in M-2 credit weak paths by default.
- **Outcome timing (apart from M-6 and N-3).**
  - Every tagged line is at or after its outcome: disabled 11:40, restore decision 15:10, delegation 17:10, call2 08:40, purchase recommendation 11:20 and decision 09:00, approval 18:40.
  - Rowena is absent on Wednesday.
  - The summary reports Neve's restores and tm-backup's retirement as scheduled, not done.
  - Days and weekdays in game text are right: Day 92 Monday, 94 Wednesday, 100 Tuesday, 102 Thursday, 106-110 Monday-Friday, 120 Monday, 135 Tuesday, 137 Thursday, 155 Monday.
- **Carry-over.**
  - Saves are read through hvRead only. The Charter, Town Hall, Crossroads and Crossroads NG+ saves are byte-identical after every test case.
  - The edition writes only `uptime.lighterage.save` and its own series record entry.
  - A damaged save is ignored, and Charter and Crossroads save codes are refused on import.
  - The Heaving Line Badge stays Charter's (chHeavingLine / the series record's heavingLine, shown as history), and the edition's badge flag is hvHitch.
- **Tells (apart from M-5 and m-7).** Every new list is scanned (42 lists, 157 options). The main lists are within chance at both ends: 15 extremes against 15.6 expected over 29 single-answer lists by the panel's harness. Openers in the access and restore verdicts and in terms 2 are balanced. The earlier editions' tells, lentell and tells2 lines are unchanged.
- **Teaching value.** The core rule ("the client keeps the accountability; its named owner directs you") is carried by the terms, the letter, all three drills, the routing, the directive, dojo 1 and 2, council round 1, the Field Manual and the summary's lesson line. Drill 3 in particular teaches "the letter decides, not the caller's rank" from two records. It is the clearest single lesson in the slice.

## Tests run (read-only)
- `node tests/lighterage.js`: exit 0, passed 31, failed 0 (52 s). The tests pin behaviour that M-1 (Wenna's approval on Day 108), M-2 (hours 8 of 8, register 100% on the off path) and m-3 ("not Rowena, on Wednesday") say should change.
- `node tests/tells.js`: exit 0, no FAIL. The letter-rows check passes on a ranking that cannot see M-5.
- `node tools/lentell.js`, `node tools/tells2.js` and `node tests/tells.js --report`: earlier editions identical to docs/design/ed4s1/base. hv-prologue: longest 1 (4.0), shortest 2 (4.0). hv-town: 7 (8.3) and 5 (6.8).

## Summary
**One blocker:** narration says no US rule binds a town to designate or run a security program. Ohio's ORC 9.64(C) does exactly that.

**Eight majors:**
- M-1: the council's 8-hour cap is contradicted by the letter, the ledger, the dojo and the right answers.
- M-2: three scorecard lines and the breaches count are fixed on every path.
- M-3: the council is told "no sign-in after Day 90", which is false for tm-backup, with the sign-in export never read.
- M-4: Thackmoor's service-account password stays live to Friday, and the remote-support tenant goes unasked.
- M-5: the letter's sound wording is never at a length extreme (about 1 in 1,700).
- M-6: Monday lines in Fennerby know the engagement before the call, unseen by the hand-tagged timing check.
- M-7: the incident clock starts only for the administrator, against the signed letter.
- M-8: per-client state is not keyed, routes would collide in slice 2, and record-less sources bypass the wall.

**Fourteen minors and eight nits.** The facts otherwise check out word for word, the 314.4(a) card is correctly labelled, and the carry-over and series wiring are sound.
