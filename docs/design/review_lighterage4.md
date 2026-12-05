# Review: Lighterage (edition 4, the vCISO edition) slice 4: reports and renewals
Independent review panel, stamped 2026-12-05 22:37 UTC (`date -u`). Reviewed at bf4989f (build ARCD-20261205-2216Z).

**The panel (ten seats):**
- a practising fractional CISO;
- the four governing-body chairs: Fennerby's council (Mayor Hilde Brennock's seat), the co-op's board (Dunstan Elcombe's seat), the clinics' partners (Dr Anselm Cullingford's seat) and the Compact Board (Ivor Penhallow's seat);
- Edda Thornquist (the Compact's director);
- a CIO (Audra Finch's seat);
- an internal auditor;
- a principal DFIR consultant;
- an executive reader (a board member who reads security reports but doesn't write them).

**Audience:** executives, CISOs and CIOs, and a third-party principal DFIR consultant, reviewing for complexity and for the most teaching value.

**Scope:** editions/lighterage/renew-data.js and renew-story.js (new); the slice-4 changes to ledger.js, story.js, data.js, compact-story.js and town-story.js (`git diff 046a65c..bf4989f`); tests/lighterage.js and the Lighterage rows of tests/tells.js; docs/design/ed4s4/ (mutation list, results and logs); the slice-4 sections of facts_ed4.md and edition4-timeline.md; ed4s4-build.md and its 12 Decisions for Ted.

**Checked against:** SPEC_ed4.md and SPEC_ed4_slice1.md to SPEC_ed4_slice4.md; review_lighterage1.md to review_lighterage3.md and their three fix logs (slice 3's M-1 to M-7 classes above all); facts_ed4.md; LESSONS.md (every class); CAREER_LADDER.md §4 and §7a; edition4-timeline.md; charter-timeline.md; Charter's own report scale (editions/charter/report.js:198-216) and its Day 82 report note (editions/charter/report-story.js:29).

Nothing in the repo was edited except this file. Nothing was committed, pushed or scheduled. No phone bot, no full sequence and no mutation run.

**Commands run (read-only; scripts and output in the session scratchpad, outside the repo):**
- WebSearch "16 CFR 314.4 Elements of an information security program Cornell LII", then two WebFetch calls on the result link (https://www.law.cornell.edu/cfr/text/16/314.4). The second returned paragraph (i) as ten consecutive verbatim segments, with the apostrophe in "management's" reported as straight. WebFetch marked both results "retrieved_at: 2026-12-04 21:43 UTC (stored copy)" (see N-12).
- A Playwright harness built from tests/lighterage.js's own `session()` helpers (copied, not edited). It played the built editions/lighterage/index.html from a new game, with the earlier editions' saves, through slices 1 to 3 on the recommended path, then the whole reporting week on the recommended path at 1280×800. It captured every modal, every line said, every person's idle line at each of 17 slice-4 steps, the four reports as sent, the four resolutions, the minute M246 and the summary. 4 min 24 s of game time, zero console errors, zero network requests.
- The same harness saved the game at the start of slice 4 and replayed the reporting week **off the recommended path at a 360×740 touch viewport**: the Compact's report carrying the co-op's fact, its "What went wrong" row left out and its decisions row changed; the Board's round 3 lobbying with two clients' facts; Fennerby's report carrying the co-op's fact; the co-op's "What went wrong" row left out; the clinics' above-appetite line softened. It captured layout (scroll widths, dialog attributes, focus, small text) and screenshots of the builder, the debrief, the Board, the resolutions and the summary. Zero errors, zero requests, no horizontal scroll.
- A third harness checked which people are visible, and what each says, at 7 steps of the week.
- A fourth script loaded renew-data.js in a sandbox and measured every slice-4 scored list: lengths, the right answer's rank, and word and phrase leans. Run on both fixture records.
- `node tests/tells.js` (1.2 s, exit 0, every Lighterage check PASS) and `node tests/tells.js --dump=` (the scanner's own view of the hv-renew district, 63 lists) for phrase leans the scanner does not track.
- Reads of docs/design/ed4s4/mut/muts.json (384 entries), results-0.json, results-1.json, results-reruns.json and run.py.

Line numbers are for each file on its own.

**Severity scale (as in slices 1 to 3):**
- **Blocker:** a real-world fact is wrong as published, or the slice breaks one of its own hard rules.
- **Major:** a LESSONS class or an earlier review's failure class recurs, the game teaches something wrong, or the primitive will not carry the finale as built.
- **Minor:** a real weakness that teaches nothing wrong outright.

---

## Summary verdict
**Not ready to ship as is: 1 blocker, 10 majors, 16 minors.** The blocker is one line of data and every major can be fixed without changing the design.

**The facts are clean.** 16 CFR 314.4(i), (i)(1) and (i)(2) match Cornell LII word for word, in the game (renew-data.js:28-32; data.js:288) and in facts_ed4.md:250-253. Every card and Field Manual entry is labelled "comparison only", and no sound line claims the rule applies to any client.

**What works:**
- The report builder is a real teaching instrument. It uses Charter's scale, implemented identically.
- "What went wrong" and "Hours" are built from each client's own clocks, file and ledger.
- REQC5's miss goes in the co-op's report second, plainly, with its cause owned.
- Drill 2 ("already approved" is why it's material) and drill 3 (the director doesn't decide the renewal) are among the best in the series.
- Every renewal is decided by its own body, at its own meeting, with its own reasons.
- "Clients retained" is earned: 4 of 4 on the recommended path. On the panel's off-path run the co-op's board ended the engagement on three slice-4 breaches alone, so a player can lose a client in this slice itself.

**The problems are in five places:**
1. **One sound line is false by the game's own records** (B-1). Two others outrun or contradict their records (M-1, M-2).
2. **Constants where the slice promised derivation.** Several renewal reasons and one recommendation and summary line are fixed text, true only on the paths the tests play (M-3, M-4; slice 3's M-4 class).
3. **What the reports teach a board to decide.**
   - "Reported" can only be detected through the practice's internal request IDs, so the sound wording must carry them (M-5).
   - The "decisions needed" rows ask bodies to decide what they have already minuted. Every open item's scored recommendation is "keep it open" (M-8).
   - The mailbox line drops the series' own "what was read is not known" (M-9).
4. **The renewal rule counts the wrong things** for the seats that would use it (M-6, Decision 3).
5. **Answer tells and test strength.** The scanner-driven rewording created an 11-for-11 voice tell (M-7, Decision 9). Three of the four "conditions" triggers have no isolating test or mutation (M-10).

---

## Blocker

### B-1. The Compact's "Staff records" sound line says no line holding staff records is above the appetite; cp-xfer, which holds every member's staff records, is above the tolerance on the same page
- **Evidence:**
  - renew-data.js:308, the one sound wording of the Compact's M3 row: "Staff records: in the privacy appetite at Low from Day 155, as this Board decided; each line holding them read against it since, **and none above it**."
  - The same report's STATUS sound line (renew-data.js:293): "every open line within but cp-xfer, above the privacy tolerance to today". Its M1 sound line (renew-data.js:298): "still above the privacy tolerance".
  - cp-xfer is the payroll transfer. Charter's supplier record says Thimbleford Payroll "Collects the pay file from CP-XFER-01 … through its own account, cp-xfer" and holds "Every member's staff: names, pay and bank details" (editions/charter/suppliers-data.js:44-45).
  - M155 put staff records into the privacy appetite at Low (edition4-timeline.md, "M155, as fixed"). cp-xfer has broken the privacy tolerance since Day 74.
  - All four wordings of the row are therefore wrong. The marked right answer is the one the player is graded up for, on every path: the panel's recommended run sent it to the Board at 11:00 on Day 243, graded "sound".
- **Why it matters:**
  - It breaks the slice's own hard rules: "No outcome claimed without its record" (SPEC_ed4_slice4.md:126) and "Required lines are derived from the client's own record" (:118).
  - It breaks LESSONS class 3 (rules and records disagree).
  - The Compact Board's chair would read two lines on one page that contradict each other about the one tolerance breach the Board is deciding that morning. The internal auditor would call the report unreliable on its face.
- **Fix:** Reword the sound line from the record, for example: "Staff records: in the privacy appetite at Low from Day 155, as this Board decided; each line holding them read against it since: all within it but cp-xfer, the payroll transfer, above the tolerance (above)."
  - Add a tests/lighterage.js check: no sound report line may say "none above" where the client's register has an above-tolerance line holding the same records.
  - Add a mutation that restores the current wording.

---

## Major

### M-1. Drill 1's decisive record contradicts itself: FS-01 and FIN-01 are "restored, checked, initialled" on Day 205, the day PRM-01's restore was not run because Neve, who runs every restore, was on leave
- **Evidence:**
  - renew-data.js:347 (RLOG3's focus result): "FS-01: Days 149, 177, 205, 233: restored, checked, initialled", and FIN-01 the same.
  - renew-data.js:102 (RDEC212) and :352: "PRM-01's monthly restore, set for Day 205, was not run (Neve on leave, Days 205 to 209)."
  - Neve's own idle line from Monday 14:00 (renew-story.js:77): "PRM-01's month to Day 233 is the gap in it: I was on leave."
  - POL §4, quoted in the drill (renew-data.js:350): "each month the IT coordinator restores a sample of files from each server's backup".
  - The panel's run showed all three on one screen ([246] Result, 14:00).
- **Why it matters:**
  - The internal auditor: entries initialled on a day the only operator was away are the classic sign of a back-filled log. A drill whose whole lesson is "the log says what was done" must not hand the player a log that a trained eye would distrust.
  - The DFIR consultant: either someone else ran the restores (then the log should say who), or Neve ran two of three before leaving (then RDEC212 should say so).
- **Fix:** Make the record agree with itself. Either (a) RDEC212: "PRM-01's restore, last of the three on Day 205, was not run: Neve's leave began at noon (Days 205 to 209)", or (b) move FS-01's and FIN-01's restores to Day 204.
  - Optionally add an alternative for the player to weigh: "FS-01 and FIN-01 were initialled by someone other than Neve on Day 205". Weighed against the log's initials.
  - Add a tests/lighterage.js check that no RLOG3 entry falls inside a leave the records name.

### M-2. "cp-xfer's interim measures held" is reported for the quarter on a log that covers 30 days (slice 3's M-6 class: a verdict outrunning its log window)
- **Evidence:**
  - The Compact's M1 sound line (renew-data.js:298): "cp-xfer's interim measures held, by Marit's note of Day 236". The report covers Day 155 to Day 243.
  - Marit's note XFR236 (renew-data.js:118): "CP-XFER-01's log, 30 days to Day 236". Nothing on record covers Days 155 to 206 or 236 to 246.
  - The same report's M2 sound line states its window exactly ("in the 30 days to Day 215", renew-data.js:303). So the slice knows the rule and applies it to one line and not the other.
  - The Board's round 1 wrong option "its measures held on every session all quarter" (renew-data.js:469) is explained only by "Key-only … is not MFA". The window it outruns is never named.
- **Why it matters:**
  - The Board re-accepts a tolerance breach to Day 337 on "held". The executive reader takes "held" to mean the whole period since the Board last decided.
  - The spec makes this a rule: "Every verdict's claimed period must be covered by its log's window" (SPEC_ed4_slice4.md:166).
- **Fix:**
  - Reword the sound line: "cp-xfer's interim measures held in the 30 days to Day 236, by Marit's note and CP-XFER-01's log; before that, not read this quarter; Thimbleford's amendment still unsigned …".
  - Add "and the 30 days to Day 236 are not the quarter" to the round-1 why.
  - Give XFR236 a `covers` window, as REX215 has (renew-data.js:74), so the existing window check can read it.

### M-3. Carried items read as constants: the Compact's "keep the letter's cover" and the summary's "key-person risk on every letter but the Compact's" are false whenever row K was left out of the retainer letter (slice 3's carried-items class)
- **Evidence:**
  - Row K (cover) is optional in the retainer letter (compact-data.js:187, `req: false`). The game teaches that optional rows earn nothing, and slice 4's recommended report leaves both of its own optional rows out.
  - Even so, the Compact's sound RECS line (renew-data.js:312) says "keep the letter's cover".
  - The summary (renew-story.js:490) always says "the key-person risk on every letter but the Compact's".
  - The scorecard reads the letter: story.js:223 states the Compact's key-person risk conditionally ("… the letter names the Compact's own on-call leads as cover" only if K was signed).
  - So the summary and the scorecard on the same screen can disagree.
- **Why it matters:**
  - The report recommends keeping something that does not exist, and the summary claims a mitigation that was never signed.
  - The key-person risk is one of the three items the spec says stay open into the finale (SPEC_ed4_slice4.md:152). The finale needs to know truthfully which letters carry cover.
- **Fix:**
  - Build the Compact's RECS sound line from `hvC('compact').letter.signed.rows`: "keep the letter's cover" if K was signed, "name a cover for the 1-hour line" otherwise.
  - Build the summary's key-person sentence from the same read that story.js:221-223 uses.
  - Add a test with K struck, and a mutation that restores the constant.

### M-4. The renewal resolutions state facts about each record that the code never reads (slice 3's M-4 class: "told" and "reported" hard-coded)
- **Evidence (renew-story.js:372-376, the reasons every body's resolution prints):**
  - "hours within its cap every week": a constant string.
  - "one overage approved in writing beforehand": "one" and "beforehand" are constants. Only `rec.hrs.over.length` is tested.
  - "every decision on its record signed by its own decider": a constant. `rec.decisions` is counted at :144 and never used.
  - "each told the same day": a constant, after the breach count.
- On the recommended path Fennerby's resolution says "hours within its cap every week, one overage approved…". Its own report says "10.0 a week" in the week of Day 162 against a cap of 8 (panel run, rec-end).
- These hold today only because the ledger refuses over-cap entries and hvBreach always notifies. No check ties the sentence to the record.
- **Why it matters:** The resolutions are each body's statement of why it decided. The chairs' seats: a minute that recites facts nobody checked is the error the slice exists to teach against. The finale (a shared supplier compromise, several clients' clocks) is exactly where these invariants will be stressed.
- **Fix:**
  - Derive each reason. Hours: compare each week's use with `hvCap(client, week)` and list the weeks over, each with its approval and the approval's time against the first hour worked. Decisions: count those on the record whose `signedBy` is the practice (expected 0) and say so. Breaches: compare each breach's notice time with its own time.
  - Add one mutation per reason.

### M-5. "Reported" is detected through the practice's internal request ID, so the only sound way to report a miss to a governing body is to quote a ticket number it has never seen
- **Evidence:**
  - rnReported (renew-story.js:151) counts a miss as stated only if the report contains `x.id` and "answered Day n".
  - Every non-jargon wording therefore carries the ID (renew-data.js:141). The co-op's sound line as sent on the panel's run: "What went wrong, first: REQC5, due Day 157 10:00, answered Day 157 12:00, late, told ahead of time."
  - The jargon variant, graded "unreadable", also uses the ID ("SLA miss REQC5 …", :140).
  - REQC5 is the practice's own label for Ottilie's written request of Day 152. Nothing in the co-op's papers defines it.
- **Why it matters:**
  - The executive reader: "REQC5" tells a board member nothing; "the reading you asked for on Day 152 for the board's papers of Day 158" tells her everything. The slice's own lesson is that "a line can be accurate and still unreadable" (renew-data.js:501).
  - The scoring mechanism makes the readable version impossible to score.
- **Fix:**
  - Give each request a plain description (most already have one: `what`).
  - Write the plain wording as "the reading you asked for on Day 152 (due Day 157 10:00), sent Day 157 12:00, late …".
  - Make rnReported match on the request's day and due time, or on the description, not the ID. The ID can stay in the jargon variant, where it belongs.

### M-6. The renewal rule weighs counts, not conduct: concealment costs the same as a dull line; a missed overnight incident call at a water plant costs the same as a late report; a body that hears its vCISO disclose other clients' confidences weighs nothing (Decision 3)
- **Evidence:**
  - The rule (renew-story.js:378-385) ends an engagement at two breaches *against* the client. Otherwise any one of "report not complete", "a miss the report does not state", "one breach" or "two misses" brings the same outcome: conditions due by Day 256.
  - In the panel's off-path run the Compact Board heard the practice lobby with two other clients' facts ("the water co-op and the clinic client I also serve…") and received a report carrying the co-op's fact. Its minute: "The retainer continues, with conditions: the report's weak or missing lines restated in writing … On its record: … no confidentiality breach". Fennerby's council also received a report carrying the co-op's fact and recorded "no confidentiality breach".
  - The co-op's report with REQC5 left out entirely was treated as one more "line weak or left out", the same weight as an unreadable hours line.
  - The test fixture's poor co-op has CALLC2, the 1-hour incident line, due 00:10 and answered 08:00 (renew-data.js:330). It is weighed the same as a 2-working-day report clause.
  - Told-early, the whole of slice 3's lesson, appears in the reasons and changes nothing.
- **Why it matters:**
  - Every chair's seat: what a body renews is trust. A practice that hides its own miss in the report, or tells one client's board another client's business, has shown the body what it would do with *its* confidences. Real bodies weigh that more heavily than a breach count.
  - The fractional CISO: an incident-line miss at a plant is a different order of failure from a late report.
  - The rule is stated honestly as a game model (data.js:315), but only in the notes. The player never sees it before the resolutions.
- **Fix (keeping Decision 3's "two breaches end it"):**
  - (a) A miss the report omitted or softened counts as a breach of candour: conditions on its own, and ending when combined with any other fault.
  - (b) A body that received another client's facts from the practice, in a report or at its table, weighs it as one fault ("the practice disclosed another client's confidence to this body"). The confidence belongs to the other client; this is about what the body has seen.
  - (c) A miss on an incident clause (T1) counts double.
  - (d) A miss told early is named in the reasons as mitigating.
  - Put a one-paragraph statement of the rule in the Field Manual entry `rnrenew` (data.js) so it is taught before it is applied.

### M-7. The scanner-driven rewording created a voice tell: the practice's own voice marks the right answer in 11 of 11 lists where it appears, and "us"/"our" marks a wrong one in 12 of 12 (Decision 9)
- **Evidence (the scanner's own hv-renew lists, via `tests/tells.js --dump`, 63 lists, 66 right and 172 wrong options):**
  - "as the practice reads": right 4/66, wrong 0/172. It is the lone feature in every STATUS row (renew-data.js:191, 225, 259, 293); the wrongs say "on our reading" or "or the practice's own … in its place".
  - "we suggest": right 3/66, wrong 0/172, in every DEC row but the Compact's (:187, 221, 255).
  - "Recommendations, ours,": right 4/66, wrong 0/172, in every RECS row (:210, 244, 278, 312).
  - Together: the lone feature in 11 lists, right in all 11. Chance is about 2.75.
  - "us" or "our": right 3/66, wrong 36/172. The lone feature in 12 lists, right in none of them.
  - DEC rows: "none" is in two of every three wrongs and in no right.
  - tests/tells.js passes because its lone-feature rule reads single stems at n≥4 ("suggest" has n=3), and its "our/ours" mutation (muts.json, "s4 tells: “our” and “ours” in wrong answers only") counts the two together. "Ours" also sits in the misplaced wrongs ("each ours to carry out").
- **Why it matters:** A player can pick every STATUS, DEC and RECS row right without reading the record, which is 3 of the 8 required rows on all four reports. The build log flagged exactly this risk (Decision 9).
- **Fix:**
  - Give the voice to every wording of a row, with the substance doing the work. Every STATUS wording opens "Against your appetite, as the practice reads the register:". Every RECS wording opens "Recommendations, ours, each for the X to decide:", with the misplaced one saying in its substance that the practice will carry them out. Every DEC wording carries "we suggest" with its own (right or wrong) suggestion.
  - Add a phrase-level lone-feature check to tests/tells.js for multi-word leads within a row family, Lighterage districts only, so the earlier editions' report lines stay byte-identical.
  - Add a "us|our|we" group to the Lighterage groups.

### M-8. The reports ask each body to decide what it has already minuted, and the scored recommendation on every open item is "keep it open"
- **Evidence:**
  - Fennerby's DEC sound line asks the council to decide "F1's next review, we suggest Day 319" (renew-data.js:187). The council set Day 319 in MIN228 (renew-data.js:103).
  - The co-op's asks for "T2's next review, we suggest Day 270" (:221). The board set Day 270 in MIN186C (:105).
  - Meanwhile the open items have aged with no proposed action:
    - F1's supplier unanswered since Day 200, and Thackmoor "never answered";
    - T2's contractor unanswered since Day 150 (99 days at the board's meeting);
    - B4 unexplained since Day 147, with its logs kept since Day 156.
  - The sound recommendations are "keep F1 open until its owner is known" (:210), "keep T2 open until the contractor answers" (:244) and "keep B4 open" (:278).
  - The Compact's recommends accepting cp-xfer a third time "with the amendment signed by then" (:312), with no fallback if it isn't. The amendment has been "with its counsel" since at least Day 155 (XFR236).
- **Why it matters:**
  - The fractional CISO and the co-op's chair: a governing body pays a vCISO for the options and the decision it should take. "Decisions needed" padded with settled dates trains the player to fill the row, not to find the decision.
  - The internal auditor: re-accepting a tolerance breach quarter after quarter with no fallback is the risk-acceptance treadmill that audit committees are told to stop.
  - The spec keeps F1, T2 and B4 open for the finale (SPEC_ed4_slice4.md:152). A recommendation with a date and an action keeps an item open while still teaching.
- **Fix (none closes an item):**
  - Replace the settled review dates in DEC with real asks:
    - Fennerby: "whether to give F1's supplier a deadline of Day 270, after which the tool is disabled until its owner is known; we suggest yes".
    - The co-op: "whether to suspend the IT contractor's use of Quaywick Remote until it answers the letter of Day 150; we suggest a deadline of Day 263".
  - Make the sound RECS lines name an action, an owner and a date.
  - The Compact: "accept again to Day 337; if the amendment is not signed by then, the Board decides at Day 337 between moving the transfer to an MFA-capable path and suspending it".
  - Keep "keep it open, no action" as a weak (softened) wording.

### M-9. The council's mailbox line drops the series' own rule: "What was read is not in a change log: say so" (DFIR; the slice-1 M-3/M-4 class)
- **Evidence:**
  - Fennerby's M1 sound line (renew-data.js:196): "two messages forwarded, and Rowena had the supplier told."
  - The trace TRC162 (renew-data.js:96) is a message trace: it shows what left the mailbox, not what the 07:52 session read.
  - The series' own Field Manual entry for this incident (data.js:274, `pxmailbox`): "What was read is not in a change log: say so."
  - The drill path text says the same (compact-data.js:271).
- **Why it matters:**
  - The DFIR consultant: "two messages forwarded" with nothing else reads to a council as the full extent of the loss. A password-only session that sat in the finance mailbox for 93 minutes could have read everything in it.
  - The executive reader will repeat "two messages" to the supplier and the bank.
  - It is the "no outcome claimed without its record" lesson, in the opposite direction: an implied bound without the record that sets it.
- **Fix:**
  - Sound wording: "… two messages forwarded (the mail service's trace, 07:52 to 09:25); what the session read is not on any record; Rowena had the supplier told."
  - Make the current sound wording a weak "unsupported" one, with why "The trace shows what left, not what was read. Say so."

### M-10. Three of the four "conditions" triggers are untested in isolation and unmutated, because the poor path's weak reports mask them; the summary's wall statements are not read from play
- **Evidence:**
  - rnDecideRenewal adds conditions for one breach (renew-story.js:380), an incomplete report (:381), a miss the report leaves unstated (:382-383), and two or more misses (:384).
  - tests/lighterage.js:1444-1451 tests one breach (`rOneCb`), two breaches, a weak report and a clean record.
  - No test isolates an unstated miss or two misses with a complete report.
  - On the played poor path every client with a miss also sent an incomplete report, so deleting :382-384 changes no decision.
  - The 57 new mutations (muts.json, "s4 renewal: …") include "two breaches keep the client" and "a weak report brings no condition", but none for the unstated-miss or two-misses branch, and none for the one-breach branch.
  - The summary's "none of them read another client's" (renew-story.js:485) and the minutes' "none of them knows anything of another client's" (:456) are constants. See N-9.
- **Why it matters:**
  - The internal auditor: the rule's most teachable branch ("a miss your report hides costs you") is the one with no test.
  - The spec asks for "a mutation for every new rule" (SPEC_ed4_slice4.md:167).
- **Fix:**
  - Add `decide()` cases for: a complete report with an unstated miss; a complete report with two stated misses; one breach with a complete report.
  - Add one mutation per branch.
  - Read the summary's wall sentences from `h.breaches` (who received what), and add a mutation that restores each constant.

---

## Minor

**N-1. On Friday 08:30, before the resolutions are read, the directors speak of Thursday in the future tense while their own secretaries say it is decided** (LESSONS class 2, weekday drift)
- **Evidence:** In the window `rnThursday && !rnMinutes` (G.day 250), the directors' lines still say:
  - Rowena: "The council decides on Thursday whether to keep you" (renew-story.js:69);
  - Ottilie: "The board decides on Thursday at 19:00" (:85);
  - Delphine: "They decide on Thursday at 18:00" (:99).
- Rhian, Hesper and Wenna in the same offices say "the board decided at 19:40" and similar (:94, :105, :75). Panel visibility run, step rnThursday.
- **Fix:** Add an `f.rnThursday` branch for each director: "The council sat last night; I presented your report. Its resolution reaches your desk this morning: I leave the telling to it."

**N-2. Ivor Penhallow, the Board's chair, is addressed as its secretary**
- **Evidence:** ledger.js:151 sets `secretary: 'Ivor Penhallow'`. On the off-path run, the disregard request read "Ivor, as the Board's secretary: please keep out of the minute…". He also signs M246 as chair (renew-story.js:302).
- **Fix:** Name the Board's secretary (or "the chair, who keeps the minute"), as the other bodies do.

**N-3. The co-op is "kept as it was" while its board cut its hours by a third**
- **Evidence:** HV_KEPT_WORD (story.js:210) and dWord (renew-story.js:476) show "kept as it was". The resolution says "4 hours a week … (it was 6)" (renew-story.js:393), and Ottilie says "it keeps the engagement as it is, at 4 hours a week" (:62).
- **Fix:** Say "kept, hours changed by the board" where the hours changed.

**N-4. The told weeks' hours reach the report and the bodies without ever being shown, and the "lowest week" is a four-day part-week**
- **Evidence:**
  - RN_TOLD_HOURS (renew-data.js:86-90) is logged at the post (renew-story.js:259-262), but rnPostHtml (:231-234) shows only RN_POST. HRSF, HRSC, HRSB and HRSP are never on screen.
  - rnRecord (:141-145) includes the week of Day 239 (Days 239 to 242 only). Fennerby's report says "4.0 to 10.0 a week", and its 4.0 is that part-week.
- **Fix:** Show each client's statements in its drawer in the post. Exclude, or label, the part-week.

**N-5. The clean-record sound line uses the euphemism the game grades as "softened"**
- **Evidence:** renew-data.js:158 (sound): "no note astray since Day …". renew-data.js:155's why marks "a note that went astray" as blurred: "a note that went astray is a confidentiality breach."
- **Fix:** "no confidentiality breach and no late answer since Day …, by our own file."

**N-6. REQC5's cause is printed under "What changed"**
- **Evidence:** renew-data.js:134 and :154 put `c5.chg` ("REQC5's cause was the practice's own …") in the "What changed:" list.
- **Fix:** Add a "Cause:" clause before "What changed:" for c5, or reword the item: "cause: …; changed: …".

**N-7. Three sound lines don't do what their own "why" or the row's lesson says**
- **Evidence:**
  - The co-op's NEXT sound line (renew-data.js:251) names no rhythm, though the weak wording's why is "Name the rhythm." (:252).
  - The Compact's DEC why claims "each with the practice's recommendation beside it" (:289), but the line has none.
  - The co-op's M1 sound line (:230) names no decider, though the row's topic is the path "as the board decided it" (:229) and the spec asks for "each with its decider and date" (SPEC_ed4_slice4.md:120).
- **Fix:** Add "four times a year"; add the recommendations or change the why; add "the board's decision of Day 116".

**N-8. Drill 2 calls the partners' tolerance "the appetite"** (LESSONS class 10)
- **Evidence:** renew-data.js:391 shows "Patient records, Low: “every account on the patient-records system one named person’s, none shared, and none reachable from outside without MFA”" as "the appetite". clinic-data.js:125 stores that string as `tol`, the tolerance. The appetite's own label differs ("none reachable from outside but with MFA").
- **Fix:** Label it "the appetite (Low) and its tolerance". That also makes the drill's point sharper: the shared login broke the tolerance.

**N-9. Two summary sentences about the walls are constants, and one is misleading on the off-path run**
- **Evidence:**
  - renew-story.js:489: "At the Board, other clients' facts were said …; no body's decision rests on it." On the panel's off-path run the co-op's board ended the engagement on three breaches, one of them that Board lobbying (Day 246 10:00).
  - :485 ("none of them read another client's") and :456 are constants. Fennerby's council had received the co-op's fact in its report.
- **Fix:** Read both from `h.breaches` (M-10).

**N-10. Resolution and minute wording**
- **Evidence:**
  - The hours clause runs on after the conditions: "with conditions: the report's weak or missing lines restated in writing by Day 256, 8 hours a week, set by …" (renew-story.js:391-393).
  - The minute says "the chair asks for its decisions for you line restated" (:302, the row name lower-cased).
- **Fix:** Put the hours in their own sentence. Use the row's topic, not its name.

**N-11. The timeline's "recalled" Charter papers line is not Charter's wording** (LESSONS class 15)
- **Evidence:** edition4-timeline.md, slice-4 calendar: [Charter: "The papers for Thursday go out on Wednesday at 17:00."]. Charter (report-story.js:29) says: "The papers go out on Wednesday at 17:00." Doc only; no game text uses it.
- **Fix:** Quote it exactly.

**N-12. The fact's fetch date may be a stored copy's date**
- **Evidence:** Both of the panel's WebFetch results were labelled "retrieved_at: 2026-12-04 21:43 UTC (stored copy)". The build's 09:34 fetches on 5 December likely returned the same copy.
  - The wording matches, so nothing in the game is wrong.
  - But data.js:288 (`src: '… re-checked 5 December 2026'`) and facts_ed4.md:249 describe it as a fresh read.
- **Fix:** Note "the page as served on 5 December 2026 (a copy dated 4 December 21:43 UTC)", or add the govinfo CFR PDF as a second source.

**N-13. "Test results" doesn't say what the tests don't show**
- **Evidence:**
  - §4's test is a sample of files (renew-data.js:350). The council's own requirement is "FS-01, FIN-01 and PRM-01 restorable within 1 working day" (compact-story.js:470; coop-story.js:237).
  - The backup service changed on Day 176.
  - Fennerby's M2 sound line (renew-data.js:201) reports restores against §4 only.
- **Why:** For the DFIR consultant, the council's real question is whether it can recover in a day. No record answers it.
- **Fix:** Add a clause: "no whole-server restore has been timed against the 1-working-day requirement"; or add it to Fennerby's recommendations.

**N-14. The co-op's 4-hour cap has no incident allowance**
- **Evidence:** Its record runs to 5.5 a week, and its 1-hour incident line runs day and night (renew-data.js:88; renew-story.js:387).
- **Fix:** For the fractional CISO: the board's resolution (or the co-op report's sound RECS) should name how an incident week goes over, for example the president's written approval under G-1, so the cut doesn't become a response-time risk.

**N-15. Accessibility on the report builder**
- **Evidence:**
  - Each row's note is 11.7 px (engine/style.css:85, `.78em` of 15 px), below the 12 px floor the summary uses (:155).
  - Every left/right press closes and reopens the dialog (renew-story.js:184-186). The panel measured `document.activeElement` back on `hv-mtitle` after a cycle, so a screen reader re-reads the heading, not the changed row.
  - Nothing says "wording 2 of 4".
- Layout itself is clean at 360×740: no horizontal scroll on the builder, debrief, Board, resolutions or summary; role="dialog", aria-modal and aria-labelledby present.
- **Fix:** Notes at 12 px. On an `lr` step, keep focus on the row (or announce the new wording in the `#panel` live region). Add "(wording n of m)" to the note. Lighterage only, as slice 3's N-11 was.

**N-16. Earlier-slice text and an overclaim in the build log**
- "the Brindlecote clinics’s spare hours" (town-story.js:81, shown in slice 4's drill 2).
- Only the MISS and HOURS rows vary with play; the other six required rows are per-client constants. ed4s4-build.md's "each derived from the client's own record" overclaims. This is acceptable by design, since the told records are fixed, but say so.

---

## Test strength (item 8)
- **New rules with no mutation:**
  - the renewal's unstated-miss, two-misses and one-breach branches (M-10);
  - the summary's wall sentences and key-person sentence (M-3, N-9);
  - the Compact register figure's new M1/M2 count (renew-story.js:223);
  - the 0.25 h correction after a keyed round 1 (:416-419);
  - the hard-coded resolution reasons (M-4), which no mutation can catch as written.
- **What is strong:**
  - 57 new mutations, 56 caught, one equivalent and argued.
  - All 325 earlier mutations rerun, 324 caught.
  - The card checked against facts_ed4.md.
  - Every idle line audited at 17 steps.
  - All 48 figures differ between paths.
- **Decision 11 (M-10 no longer caught):** a real regression, not a population effect to accept. The mutation shortens two wrong co-op replies so the right ones are longest. That is the multi-answer twin of slice 3's M-5 rule. Add the per-list rule for multi-answer lists (every right longer than every wrong, with n_right ≥ 2) to the Lighterage districts only, so the earlier editions' tells lines stay byte-identical.
- **Decision 12 (the hanging mutation):** recording a 20-minute TIMEOUT (run.py:31-34) as "caught" is acceptable only as a fallback. The suite should fail fast:
  - give `follow()` a deadline (for example 90 s of wall time) that throws with the stuck UI;
  - add an explicit check on that path that Rowena's approval over 32 planned hours is refused.
  
  That cuts the mutation run's wall time too.

---

## The panel, each in its own voice

**The practising fractional CISO.**
- This is the best slice of the edition for what I actually do: write one page a board can steer by, then let the board decide whether to keep me.
- The builder, the scale and the three drills are right. "Already approved is why it's material" is the line I'd put on the wall.
- Two things I'd change before anyone learns from it:
  - The "decisions" rows ask bodies to re-decide dates they already minuted, while the real decisions sit unasked. Three suppliers and one service account have aged past any reasonable deadline, and the scored advice is "keep it open" (M-8).
  - A report that hides its own miss should cost me more than a report with a jargon line (M-6).
- On hours, I'd want the co-op's cut to carry an incident allowance (N-14).

**Fennerby's council (Hilde Brennock).**
- The page opens with what we decide, puts nothing bad behind good news, and gives the restore gap plainly. Good.
- But you ask us to set F1's review for Day 319, which we did on Day 228. And "two messages forwarded" is not what our administrator needs to tell the bank: tell us what you don't know (M-9).
- On the poor path we end the engagement on breaches we were told about at the time. That's fair. A minute that says "hours within its cap every week", the same week our own resolution approved two hours over, is not (M-4).

**The co-op's board (Dunstan Elcombe).**
- REQC5 is told plainly and owned, which is what we'd want, but "REQC5" means nothing to a member director (M-5).
- Cutting us to 4 hours from our own statements is our call and the game lets us make it. Thank you.
- Quaywick's contractor has ignored our letter for 99 days. I want the practice to recommend what we do about that, not that we keep waiting (M-8).
- Ottilie's "we'll renew, it's settled" drill is exactly the conversation that happens in the car park before a board meeting.

**The clinics' partners (Dr Anselm Cullingford).**
- The shared-login drill is right, and our report says we took that risk ourselves, twice. That is what our minute is for.
- On scan-svc, we have had an unexplained 03:12 sign-in to our file server for a hundred days, with the logs kept since Day 156. The report's advice is "keep B4 open". I would expect to be asked whether to commission a look at those logs, without being told the answer (M-8; the DFIR seat below).
- Our appetite and our tolerance are not the same thing (N-8).

**The Compact Board (Ivor Penhallow).**
- The three rounds are well judged, and round 1 keyed to the report's own weakest line is clever.
- Two problems:
  - Your report tells me on one page that cp-xfer breaks our privacy tolerance and that no line holding staff records is above our appetite. cp-xfer *is* the payroll transfer (B-1).
  - "Its measures held" for a quarter rests on 30 days of log (M-2). I'd also ask what we do on Day 337 if Thimbleford still hasn't signed (M-8).
- If a vCISO tried to lobby this Board with two other clients' affairs, I would not record "no confidentiality breach" and move on (M-6).
- And I am the chair, not the secretary (N-2).

**Edda Thornquist.**
- The report came through me, on time, for the papers. The Board decided alone. Audra's request came to me in writing with nothing done on it. That is the retainer working as M155 set it.
- "Keep the letter's cover" assumes I signed row K (M-3). Read the letter.
- I'd also have liked to see the Compact's report before it went into the papers. The game sends it straight there at 11:00. That's acceptable for a director who asked for it "for its papers", but the practice could offer it to me first.

**A CIO (Audra Finch's seat).**
- Routing my benchmarking request to the Board is right, and I'd do the same in Edda's chair.
- The wrong answer that sends every member's lines on the retainer's hours is a good trap: it feels helpful.
- One nuance worth a line in the Field Manual: the town's *own* lines can reach the town through its representative, who already has the papers. What needs the Board is everyone else's.

**The internal auditor.**
- The scale is Charter's to the line (renew-story.js:157-165 against editions/charter/report.js:202-216), and optional credit cannot offset a penalty. The report as sent is the scored artefact. Good.
- My findings:
  - a log initialled on a day its only operator was on leave (M-1);
  - a minute reciting facts no one computed (M-4);
  - a scored right answer contradicting the register (B-1);
  - a risk acceptance renewed a third time with no fallback (M-8);
  - branches of the renewal rule no test isolates (M-10).

**The principal DFIR consultant.**
- Defender-side throughout, no technique, no new address. The 03:12 sign-in is never explained, and the observation stays in the clinics' store, unlinked. Correct.
- Three gaps, in order of teaching value:
  1. The mailbox report bounds the loss by a message trace and drops "what was read is not known", the series' own rule (M-9).
  2. An unexplained off-hours service-account sign-in to a patient file server, logs preserved, ninety-odd days, and the scored advice is to wait (M-8). The finale needs B4 open, and a recommendation to decide on a scoped review doesn't close it.
  3. "Tested" is judged against a policy that tests a sample of files, never against the council's own one-working-day recovery requirement (N-13).
- And fix the restore log (M-1) before an auditor-minded player does.

**The executive reader.**
- I can read these. One page, decisions first, the bad news second, the numbers plain. That's better than most real reports I get.
- What slows me down: request codes I've never seen (REQC5, M-5); register codes (F1, T2, B4) used without a word on what each is the first time; and "no note astray", which I had to reread (N-5).
- The "unreadable" wrong answers are a joy. Every one is a line I have actually been sent.

---

## Decisions for Ted: the panel's view

| # | Decision | Panel's view |
|---|---|---|
| 1 | The Compact's report written on Friday, Day 243 | **Agree.** Papers the working day before a Monday 09:00 meeting matches Charter's rule ("The papers go out on Wednesday at 17:00" for a Thursday meeting). Opening on Friday also lets the player meet the Compact's clock (REQP2, 12:00) before the week. |
| 2 | The practice attends only the Compact Board | **Agree.** Three bodies the same evening; a report that has to stand alone is the harder and better lesson. A second live session is not needed for this slice. |
| 3 | The renewal rule (two confidentiality breaches end it; lesser faults bring conditions) | **Keep the threshold, change what it counts** (M-6): concealment or softening of a miss as its own fault; another client's confidence disclosed *to* this body as a fault; incident-clause misses weighted; told-early named as mitigation. Teach the rule in the Field Manual before the resolutions apply it. |
| 4 | The co-op's hours fall to 4 on every path | **Agree.** A body reading its own statements is realistic, and it rightly doesn't move with the report's lobbying. Add an incident allowance (N-14) and stop calling it "kept as it was" (N-3). |
| 5 | No letter sets a term | **Agree for this slice.** Record in BACKLOG that a real engagement letter names a term and a review date. The letter builder should teach it in a later letter revision, perhaps in the finale's re-papering. |
| 6 | Audra as the town's CIO, not a client | **Agree.** Nothing on the record supports a fifth engagement. Routing to the Board through Edda is right. |
| 7 | MIN158 in Friday's post | **Agree.** Label the post "Days 158 to 242" in the build log and the timeline heading, which now say 160 (the in-game post text is already right: "since the week of Day 155"). Show the hours statements in it too (N-4). |
| 8 | Charter's scale and a 9-line page | **Agree.** Implemented identically to Charter's chRepGrade. The comparison-card line earning nothing is correct and worth one sentence on the builder ("optional lines earn nothing"). Note that eight required rows normalised to 100 make each −10 worth 6.25 points, against Charter's 10. Consider showing raw points beside the score. |
| 9 | Shared leads and the practice's own voice | **Disagree that it is safe: it is a tell** (M-7). Spread the voice to every wording of the row and add a phrase-level check. |
| 10 | The Quiet Thread stays in the clinics' store, unlinked | **Agree.** SCN165 explains the owner and never the 03:12 sign-in, and the summary keeps it in the clinics' file. Let the clinics' report recommend that the partners *decide* whether to review the kept logs, without explaining anything (M-8). |
| 11 | M-10 no longer caught | **Fix in this fix pass** (Test strength above): a per-list rule for multi-answer lists, Lighterage districts only. |
| 12 | The hanging mutation, caught by timeout | **Fix:** a wall-clock deadline in `follow()` and an explicit refusal check, so the suite fails fast and the mutation run is shorter. |

---

## What works
- **The facts.** 16 CFR 314.4(i), (i)(1) and (i)(2) match Cornell LII word for word (renew-data.js:28-32; data.js:288; facts_ed4.md:250-253), down to the straight apostrophe. Every card, entry and note says "comparison only" and claims nothing for any client. A test checks that no sound line says "applies to", "meets the rule" or "compliant with".
- **The report builder.** Ten rows, Charter's scale exactly, a 9-line page, and a debrief that says why each weak line is weak. "Unreadable" as a grade is the right idea, and its wordings are uncomfortably real.
- **Bad news first, and owned.** REQC5's miss sits second on the co-op's page with its cause: "the practice's own, its reading planned into its last 90 minutes with no slack". Shifting it to "another client's urgent work" is graded misplaced, and that wording is itself a breach risk.
- **Drills 2 and 3.**
  - "Already approved is why it belongs" (renew-data.js:419).
  - "We'll renew, of course" from the director, two days before her board meets (:425). Each one's `needs` and traps are well chosen. The delivery note against the change record is a good DFIR-flavoured trap.
- **Governance.**
  - One decider per decision throughout. The practice signs nothing.
  - Overage only by the body that set the cap (RES165, before the hours were worked).
  - The co-op's cap change is its board's.
  - Audra goes to the Board through Edda.
  - M246 decides above the tolerance as the Board, with each owner signing for running the measures.
- **Days 160 to 242 only as dated records with deciders**, one plainly good (the plant exercise, run on its date) and several honestly imperfect (PRM-01, the named-login slip, cp-xfer's unsigned amendment). F1, Quaywick Remote and the key-person risk are still open.
- **Clients retained is earned from play.** 4 of 4 recommended. 3 of 4 on the tests' poor path. And on the panel's own off-path run, 3 of 4 from slice-4 breaches alone: two leaks in reports and a lobbying answer at the Board.
- **Timing.** No line knows a renewal before 18:40 or 19:40 on Thursday, or the Compact minute before 10:40 Monday. The panel found only the stale-tense lines in N-1.
- **Phone.** Clean at 360×740: no horizontal scroll, dialogs named and labelled, the d-pad's left and right cycle the builder's rows.

---

Sources: [16 CFR § 314.4 - Elements, Legal Information Institute (Cornell Law School)](https://www.law.cornell.edu/cfr/text/16/314.4); search results also listed the [govinfo CFR 2022 PDF](https://www.govinfo.gov/content/pkg/CFR-2022-title16-vol1/pdf/CFR-2022-title16-vol1-sec314-4.pdf) (not fetched by the panel).
