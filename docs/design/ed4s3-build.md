# Edition 4 (Lighterage) slice 3 build log
Build agent, 2026-12-04 19:31 to FINISH UTC (`date -u`). Spec: docs/design/SPEC_ed4_slice3.md. Base: b1415ae (build ARCD-20261204-1929Z). Working files and logs: docs/design/ed4s3/ (base/, mut/, logs/).

## Stage 1: the timeline first (58ec80a)
The slice-3 section of docs/design/edition4-timeline.md was written at 19:45 UTC, before any dialogue, option or code: Days 155 to 159 (Monday to Friday) with clock times; the Compact Board's minute M155; the recalled Charter, Crossroads and Town Hall strings; client 3 and why; the sector card plan; the clinics' records; Days 118 to 154 as records; the triage; the four ledgers; every clause; key-person risk; the walls; the time of every outcome. A "built as timed" note at the end records the four timings settled in code (stage 4 to 6).

## Stage 2: facts (fb3817e)
Each found with WebSearch, then fetched with WebFetch on the result link (Cornell LII, 2026-12-04 19:46 to 19:47 UTC, from the tool log), spot-checked whole, logged in facts_ed4.md and CREDITS.md with URL and date. eCFR was tried as a second source and failed at its site; nothing from it is used.
- 45 CFR 160.103, "Covered entity means:" and part (3), https://www.law.cornell.edu/cfr/text/45/160.103
- 45 CFR 164.308(a)(2), "Standard: Assigned security responsibility. Identify the security official who is responsible for the development and implementation of the policies and procedures required by this subpart for the covered entity or business associate.", https://www.law.cornell.edu/cfr/text/45/164.308
- 45 CFR 164.530(a)(1)(i), "A covered entity must designate a privacy official who is responsible for the development and implementation of the policies and procedures of the entity.", https://www.law.cornell.edu/cfr/text/45/164.530

Use: one card before the clinics' letter, and its Field Manual entry, labelled "Context only": whether these rules apply to the invented clinics turns on facts like those in the definition, and the game makes no claim either way (the clinics' privacy officer and their own counsel decide). No other real-world fact is new. The recalled series strings (Charter's remit, Crossroads' offer and on-call queue, Town Hall's two Audra lines) are game text, grepped and quoted exactly; tests/lighterage.js checks each against its own edition's source.

## Stage 3: names (3d427e7)
Two WebSearch queries each (19:47 to 19:48 UTC, from the tool log), logged in CREDITS.md.
- Cleared: Brindlecote (Brindlecote Family Clinics), Delphine Marchbank, Anselm Rookwood, Hesper Quayle, Ambrose Kettlewell.
- The badge: the Buntline Hitch Badge (clear). Dropped: "Marlinspike Hitch" (Marlinspike Partners, a cybersecurity firm) and "Midshipman's Hitch" (US Navy and Naval Academy marks).
- No new incident-response firm, vendor or product is named. Edda Thornquist, Ivor Penhallow, Beatriz Solano, Noor Castellanos and Audra Finch are recalled from Charter and Town Hall.
- The search times in CREDITS.md and facts_ed4.md were first written from memory (19:48 to 19:52; 19:45 to 19:47) and corrected from the tool log in stage 4.

## Stage 4: the game (f08c9bf; fixes in 4e0d08d and 6ae68ff)
New files: editions/lighterage/clinic-data.js, clinic-story.js, compact-data.js, compact-story.js. Changed: ledger.js, story.js, town-story.js, coop-story.js, data.js, edition.json.

**Client 3: a small private clinic group, not a school.** Why: the health-privacy rule has two short provisions that frame the edition's lesson directly (the entity identifies its own security official; a covered entity designates its own privacy official), so the card teaches who is accountable rather than a list of duties; whether the rule applies turns on a fact its own definition names, so the card can show the question without the game answering it; a school would sit beside the Compact's own School District member, and student-records law turns on funding facts the game would have to invent at length; and the clinics' patient records are the cleanest personal records yet for the walls. A partners' board is also a governing body unlike a council, a co-op board or the Compact Board. The clinics are not the Compact's Community Clinic and not a member of the Compact.
- The Brindlecote Family Clinics: Delphine Marchbank (practice manager, directing owner, the clinics' security official by the partners' minute of Day 151); the partners' board, chaired by Dr Anselm Rookwood (deciding body; set the 5 hours); Hesper Quayle (privacy officer and the partners' secretary; privacy questions with counsel); Ambrose Kettlewell (IT and facilities; makes the changes, never a decider of record).
- Its own letter, built with the builder and graded as sent (required D, B, H, T1, T2, X, C; optional R, E, A; C carries the notice duty the same day); its own appetite (approved by the partners at 18:40 on Thursday); its own register (B1 to B5, owners, review Day 186); 5 hours a week, the partners' cap; T1 2 hours, T2 2 working days.
- Three drills, each with `needs` on every right verdict, in the clinics' store only: who is the clinics' security official (PMN, PSP); can anyone outside the staff open patient records (EHU, STF, EHL: `locum2` enabled since Day 96, `frontdesk` shared); a misdirected letter, who decides (PSP, the letter: Hesper, with counsel).
- The partners' session in three rounds, graded as sent; round 3 asks how they compare with the Compact's clinic (the right answer brings no other client's facts). Badge: the Buntline Hitch Badge.

**The Compact retainer (from Day 155 16:00).** M155 (the Board, 10:40): 10 hours a week, set by the Board, more only by its decision in writing; Edda Thornquist directs; the Board decides its appetite and anything above it. The retainer letter (required D, B, H, T1, T2, X, C; optional R, E, A and K, the cover by the Compact's own on-call leads); Edda signs at 16:00 for the Board. Audra Finch, the town's CIO (the town is one of the Compact's six members, as the Crossroads and Town Hall records say), asks for four hours on Wednesday: her request starts no clock and goes to Edda, who decides; taking it at her word is recorded as misdirected work and Edda is told the same day. A new invariant rule (directions) catches any client's work done at anyone else's word that is not so recorded.

**The triage week (Wednesday 08:45, four at once).** Hugh's incident call (Fennerby T1, due 10:40; a payment run at 11:00), Ottilie's REQC5 (due 10:00, 1.5 h of work), Edda's reading (due 16:10), the clinics' REQH0 (due 15:10), and Audra's call at 09:00. The practice's own order (first pick scored): Hugh first. The note to Ottilie, as sent: told early, why without naming anyone, a new time, her choice (she chooses 13:00 at 09:20). Fennerby's week after the incident no longer fits the council's 8: Rowena chooses what waits (the tabletop); no borrowing, nothing hidden, no approval asked of anyone but the council. REQC5 is late on every path (the lesson is telling early); every other clause is met on the recommended path.

**Days 118 to 154, only as records** (read in Monday's post, each with its decider and date; why each was chosen):
- Day 120, REQ120: Rowena approves the backup requirement as drafted (copies kept 35 days), on time. A plain success, so the post does not read as a list of failures.
- Day 123, RIL123 and DEC123: Rillmark's written answer, due Day 120, arrives three days late and says maint2 is not Rillmark's; Ottilie files it as Rillmark's statement and sends its lateness and the contract's §6 to the board. Imperfect (late, and it settles nothing the co-op's own records cannot).
- Day 130, CHGC4 and MIN130: VG-02 goes into service on demand with MFA, but its session recording fails its acceptance test; above its appetite, the board keeps the watched-session interim measure until recording passes (Ottilie runs it). Imperfect (partly done), and it sets up Ottilie's REQC5.
- Day 137, MIN137: Fennerby's council reviews its register: the restores (FIN-01 Day 114, PRM-01 Day 128 after a failed attempt) and tm-backup's retirement (Day 115) came after their Day 110 date; F1 (whose remote-support tool) is kept open to Day 228. Imperfect (late, and one line still open), so F1 stays honest.
- Day 144, REC141 and MIN144: recording passes on Day 141 and the board ends the gap. Shows a gap closed by its own body on its own record.

**The Quiet Thread.** One observation, in the clinics' file only, unlinked: scan-svc signed in to the file server at 03:12 on Sunday, Day 147, when no scan job runs; no owner in any clinic record. Delphine decides Ambrose checks it by Day 165. Nothing in the series record changes.

**Key-person risk.** Stated on each client's scorecard: one practitioner answers every incident line. The Compact's letter can name its own on-call leads as cover (row K, recalled from Crossroads); no incident-response firm is named.

**Dojo: Triage & Directing Owners.** Three puzzles: whose direction counts; telling a client early; one practice, four clocks.

**Scorecards.** Fennerby's 10 and the co-op's 10 carried on; the clinics' 8 (letter, routing, hours, waste, owners, partners, response-time and confidentiality breaches); the Compact's 6 (letter, requests routed to the director, advice, hours, breaches); the practice's 3 (utilisation against 40, triage first picks, missed clauses told early). The Compact keeps no register, session or drill of its own this week, so those figures are not shown for it. Summary, then "Next: reports and renewals".

## Stage 5: the scanner (3cc843e; the length pass in 6ae68ff)
tests/tells.js reads the two new districts (hv-clinic, hv-compact), their letter rows and names. Option texts were rebalanced until every Lighterage check passed (bands, names, lengths at both ends, punctuation, lone features, EXTRA words, any-word leans, openers). After the suites, a further pass lengthened sixteen short wrong options in the Compact's lists (its single-answer right/wrong mean length 109/98, was 109/86). tools/lentell.js and tools/tells2.js now list hv-clinic and hv-compact. Earlier editions' report lines are byte-identical to the b1415ae baseline (docs/design/ed4s3/base/).

## Stage 6: the suites (4e0d08d)
- tests/lighterage.js: slice-3 primitives (four clients and their caps; the ledger before signature, no borrowing among four, approvals only by each body; committed work and a deferral; every clock from its trigger, Audra's never; the directions rule with each failure re-created; decisions; the walls in each new direction, contained; personal records; the drills' stores and `needs`; both letters graded; the doors; slice-3 timing classes re-created; the recalled strings; the health card quoted exactly, no categorical claim in any source, README or CREDITS line); the timing walk on four slice-3 paths (told, told with two clients' facts, a short answer, silence; Audra routed or taken at her word); a poor run and a recommended run through the week of Day 155, the recommended one with the invariant at every one of its 23 steps; every one of the 37 figures different between the two paths.
- tests/bot.js plays Lighterage through slice 3 (two more save/reload checks); tests/layout.js adds 22 slice-3 screens at 360 px, phone landscape and desktop; doors (10 links), sprites (10 warps, the new NPCs), settings (the new palettes) extended.
- Found and fixed by them: Ottilie's line on the short-answer path; the clocks table wrapping at 360 px; the mailbox drill's hour logged at its end (so a poor player's trap is possible and costs Fennerby's week); the clinics' drill step at 11:55 (a decision was "after now" at 11:50); the secretary's wording per body; the holdBank sign narrowed (it matched Emrys's slice-2 line); amount-neutral over-run labels.

## Stage 7: the mutation check
MUTATIONS

## Stage 8: the full sequence
SEQUENCE

## The build
BUILD

## Decisions for Ted
DECISIONS
