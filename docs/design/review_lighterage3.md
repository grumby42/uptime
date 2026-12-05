# Review: Lighterage (edition 4, the vCISO edition) slice 3: the Brindlecote clinics, the Compact retainer, the triage week
Independent review panel, stamped 2026-12-05 01:48 UTC (`date -u`). Reviewed at d7f535d (build ARCD-20261205-0131Z).

**The panel (eight seats):**
- a practising fractional CISO;
- the clinics' directing owner (Delphine Marchbank's seat);
- the partners' board chair (Dr Anselm Rookwood's seat);
- Edda Thornquist (the Compact's counterpart);
- a CIO (Audra Finch's seat);
- an internal auditor;
- a principal DFIR consultant;
- a health-privacy and compliance officer.

**Audience:** executives, CISOs and CIOs, and a third-party principal DFIR consultant, reviewing for complexity and for the most teaching value.

**Scope:**
- editions/lighterage/clinic-data.js, clinic-story.js, compact-data.js and compact-story.js;
- the slice-3 changes to ledger.js, story.js, data.js, coop-story.js and town-story.js;
- tests/lighterage.js and the Lighterage rows of tests/tells.js;
- docs/design/ed4s3/ (the mutation list and the logs);
- the slice-3 sections of CREDITS.md, README.md, facts_ed4.md and edition4-timeline.md.

**Checked against:**
- SPEC_ed4.md, SPEC_ed4_slice1.md, SPEC_ed4_slice2.md and SPEC_ed4_slice3.md;
- review_lighterage1.md, review_lighterage2.md, lighterage1-fixes.md and lighterage2-fixes.md;
- LESSONS.md, CAREER_LADDER.md §4 and §7a, edition4-timeline.md and charter-timeline.md;
- ed4s3-build.md, including "Decisions for Ted".

Nothing in the repo was edited except this file. Nothing was committed, pushed or scheduled. No phone bot and no full sequence was run.

**Commands run (all read-only; scripts and output in the session scratchpad, outside the repo):**
- WebSearch, then WebFetch on the result link, for each of the three 45 CFR sections on Cornell LII (below).
- A Playwright harness built from tests/lighterage.js's own `session()` helpers. It played the built editions/lighterage/index.html from a new game, with the Charter save, through to the week of Day 155's summary, at a 360×740 touch viewport, on two paths:
  - recommended: Ottilie told early, Audra routed to Edda;
  - poor: the over-explaining note, Audra taken at her word.

  At each slice-3 screen it captured the modal text, horizontal scroll, dialog attributes and table markup. It recorded zero console errors and zero network requests on both paths.
- A second harness rendered the 08:45 clocks table at 320×640 and 640×360.
- A third harness measured every slice-3 scored list in the page: lengths, length rank, openers and one-sided words.
- `node tests/tells.js` and `node tests/tells.js --report`: exit 0, every Lighterage check PASS.
- One run of `node tests/lighterage.js`: exit 0, 108 passed, 0 failed.
- `git diff b1415ae d7f535d` on the shared files, and a read of docs/design/ed4s3/mut/muts.json (262 entries).
- Grep counts of each recalled string in its source edition.

Line numbers are for each file on its own.

**Severity scale (as in slices 1 and 2):**
- **Blocker:** a real-world fact is wrong as published, or the slice breaks one of its own hard rules.
- **Major:** a LESSONS class recurs, the game teaches something wrong, or the primitive will not carry the next slice as built.
- **Minor:** a real weakness that teaches nothing wrong outright.

---

## Summary verdict
**Not ready to ship as is. No blocker, 7 majors, 14 minors.** Every major can be fixed without changing the design.

The slice is ambitious and mostly sound:
- The three health-privacy quotations are word for word what Cornell LII shows today.
- No sentence anywhere claims the rule applies, or does not apply, to the invented clinics.
- Audra's request starts no clock and goes to Edda.
- The walls hold across four clients.
- Days 118 to 154 arrive only as dated records, each with its decider, and two of them are deliberately imperfect.
- The phone layout is clean.

**The problems are in five places:**
1. **The slice's own lesson.** The "forced" miss is not forced by the game's own calendar (M-2). The plan that makes it forced knows about two engagements before they exist (M-1). The "told early" figure scores the wrong things (M-4).
2. **Continuity with Charter.** The Day 155 Board leaves untouched the items Charter carried to its Day 155 review, one of them a tolerance-breaking acceptance (M-3).
3. **Answer tells, gathered in the headline lists** (M-5).
4. **Two DFIR gaps from earlier slices' failure classes.** The locum2 conclusion rests on a 30-day export when the log keeps 90 days (slice 1's M-3 class, M-6). The mailbox is called "contained" with the password-only path still open (slice 1's M-4 and slice 2's M-2 class, M-7).
5. **The tests.** They pin two of the wrong "told early" values in place.

---

## Blocker
None.

**1. Facts (zero tolerance): verified.** Each section was re-fetched today on Cornell LII with WebSearch, then WebFetch on the result link: https://www.law.cornell.edu/cfr/text/45/160.103, …/164.308 and …/164.530.
- 160.103 part (3) reads, in segments joined, "A health care provider who transmits any health information in electronic form in connection with a transaction" / "covered by this subchapter." WebFetch confirmed the whole sentence: "Yes".
- 164.308(a)(2) reads "(2) Standard: Assigned security responsibility." / "Identify the security official who is responsible for the development" / "and implementation of the policies and procedures required by this subpart" / "for the covered entity or business associate." Confirmed: "Yes".
- 164.530(a)(1)(i) was confirmed character for character: "Yes", ending "policies and procedures of the entity."
- **The game text matches all three exactly:**
  - clinic-data.js:51-53 (the card);
  - data.js:275 (the Field Manual);
  - facts_ed4.md:58-66;
  - CREDITS.md:342-344.

**2. Categorical applicability claims: none.** The panel searched every slice-3 source, README.md and CREDITS.md for "covered entit", "HIPAA", "business associate", "applies to", "apply to" and "binds":
- Every hit is either the quote itself or a "makes no claim either way" label (clinic-data.js:48, clinic-story.js:92, data.js:275 and :297).
- Drill 3's trap "The rule on the card settles it for any clinic" is graded wrong (clinic-data.js:292).

**3. Recalled strings: verified.** Each was grepped in its source; each count is ≥ 1:
- Charter story.js (the remit);
- Crossroads story.js (the offer, and the on-call queue);
- Town Hall council-story.js and basement-story.js (Audra);
- Charter data.js ("counsel for the town and the shared services").

**4. Hard rules: hold.**
- 192.0.2.77 (RFC 5737) is the only address. No domain and no pay data. ("$100" in an appetite option, clinic-data.js:134, is a payment threshold, not pay.)
- No real organisation is named in the story. Defender-side only.

---

## Major

### M-1. Monday's post knows two engagements before they exist (LESSONS 2; "no outcome before its time")
- **Where:**
  - compact-data.js:89 (PX_POST, REQC5's note);
  - edition4-timeline.md:467;
  - shown in the modal at compact-story.js:136-140.
- **Evidence (captured from play at Day 155 08:30, before any call):** "The practice’s plan: Monday and Tuesday are the clinics’ and the Compact’s first days, so its 1.5 hours go on Wednesday 08:30 to 10:00".
  - The plan dates from Ottilie's request of Day 152 (Friday).
  - The practice first hears of the clinics at 09:00 Monday. Delphine introduces them: "Delphine Marchbank, practice manager at the Brindlecote Family Clinics: two clinics and an office…", clinic-story.js:84.
  - The Compact Board decides the retainer at 10:40 Monday. Ivor tells the practice at 11:40 (compact-story.js:157), and the prologue says only "you hope to hold it" (story.js:232).
- **Why it matters:** this is the edition's zero-tolerance timing rule, in the slice's own headline beat. A director reading the post sees the practice planning around two clients it does not yet have. The invariant cannot catch it, because it reads `hvSay` lines, decisions and record names, never modal narration (ledger.js:610-671).
- **Fix:**
  - Rewrite the note as what the practice knew on Day 152, for example: "The practice’s plan (Day 152): Emrys’s exports are ready Wednesday 08:00, so its 1.5 hours go on Wednesday 08:30 to 10:00." The reason must come from the co-op's own records (see M-2).
  - Run the same `hvSigns` and foreknowledge check over every PX_POST `text` and `note` against its record's `at`.
  - Add a mutation that puts "the clinics" back into the note.

### M-2. The "forced" miss is not forced by the game's own calendar, and the slice never owns its cause (pedagogy; LESSONS 3; Decision 1)
- **Where:**
  - compact-story.js:211 ("the first hour and a half of the week that was free for it");
  - compact-data.js:89;
  - edition4-timeline.md:477-478 (Tuesday: the register 14:30 to 15:00, then "16:30 end of day");
  - ed4s3-build.md:77 (Decision 1: "no order meets both clauses").
- **Evidence:**
  - On the timeline and in play, Tuesday 15:00 to 16:30 is empty: the `bcRegister` step is 156 15:00 and `pxDay156` is 157 08:30 (ledger.js HV_STEPS). That is exactly REQC5's 1.5 hours.
  - Monday 14:00 to 15:00 is also partly free.
  - The only thing that ties the work to Wednesday is that NGL, NGR and TKT2 are exported "Day 157 08:00" (compact-data.js:72-74). That is a scheduling choice the game made, not something the player could see or change.
- **Why it matters:**
  - The slice teaches half of honest triage well: tell early, say why without naming anyone, offer a time, let the client choose.
  - It tells the player the miss was unavoidable, when its own calendar shows slack.
  - It never says the root cause: a clause-bound deliverable was planned into the last 90 minutes before it was due, with no buffer.
  - A fractional CISO's first question about any missed clause is "why was there no slack?" The game answers it falsely.
- **Fix (keep the forced miss; see Decision 1):**
  - Make the Wednesday-only constraint true and visible on the co-op's own records. For example, Emrys can export only when he is on site on Wednesday at 08:00 (his shift, in REQC5 or a co-op record). Or fill Tuesday 15:00 to 16:30 with real committed work, such as the second half of Edda's register hand-over.
  - Add one line to the summary and to the dojo's second puzzle: "Plan clause-bound work with slack before its due time; when you cannot, say so when you accept it."
  - Have tests/lighterage.js check that no practice-free block of REQC5's length exists between the request's evidence time and its due time. Otherwise the miss is not forced.

### M-3. The Day 155 Board ignores what Charter carried to its Day 155 review (timeline continuity; LESSONS 10, 15; Edda's and the auditor's seats)
- **Where:**
  - PX_M155, compact-data.js:37;
  - edition4-timeline.md:414;
  - PX_READING, compact-data.js:161-165;
  - compact-story.js:343-359.
- **Evidence (Charter's dated commitments to this very meeting):**
  - charter-timeline.md:63:
    - "C1 (staff records into the privacy appetite: the Board decides, at Day 155 …)";
    - "C2 (EX-02 and EX-04 expire Day 155 … recommendation renew to Day 246 …)".
  - charter-timeline.md:150, and editions/charter/finale-story.js:319: cp-xfer's acceptance, "which breaks the privacy tolerance", is "carried to its Day 155 review, its interim measures kept".
  - editions/charter/suppliers-story.js:131: "Both go to the Board’s Day 155 review".
  - None of these appears in M155, in the post, in Edda's hand-over (compact-story.js:193) or in the reading. grep finds "EX-02", "cp-xfer" and "Day 155 review" nowhere in editions/lighterage/ or edition4-timeline.md.
  - The reading itself is one multiple-choice pick and a fixed sentence (compact-story.js:355). The player never sees a single line of CRR or EXR.
- **Why it matters:**
  - Edda asks for "every open line against the Board’s tolerances". The one line the series has already marked as breaking a tolerance, and the two exceptions that expire that very day, are absent.
  - Tolerances bind (LESSONS 10). A Board that meets on the day an acceptance above its tolerance was due back, and minutes nothing about it, is the failure Charter was built to teach.
  - The auditor's seat calls this the slice's largest records gap.
- **Fix:**
  - M155 records what the Board decided on its carried items. This can be path-neutral: "the items carried to this review (cp-xfer's acceptance; EX-02; EX-04; staff records in the privacy appetite) are carried to Day 246 with their interim measures kept, decided by this Board". Or it decides them.
  - Edda's reading shows those lines from CRR and EXR, each with its owner, date and decider. Let the player choose a status for each as sent (this also gives the Compact an earned register figure: Decision 2).
  - Add a test that greps Charter for "Day 155 review" items and checks that each is named in M155 or the reading.

### M-4. "Missed clauses told early" scores the wrong things, and Ottilie answers an offer that was never made (LESSONS 12, scoring; LESSONS 3)
- **Where:**
  - pxMissed, compact-story.js:426-434 (`told = r.id === 'REQC5' ? … : false`);
  - the note branch, compact-story.js:236-242 and :276;
  - PX_NOTE `over`, compact-data.js:178;
  - the test pin, tests/lighterage.js:1077 (`'REQC5:true,REQH0:false,REQP1:false'`, `pxTold === 33`).
- **Evidence (played poor path):**
  1. **The REQP1 notice is not credited.** At 15:00 the practice writes to Edda: "…Your reading is now late." That is 70 minutes before REQP1 is due at 16:10 (`misdirection told`, compact-story.js:333). The scorecard still says "Told before it was due: no": the code gives every request but REQC5 `told: false`.
  2. **The over-explaining note is credited.** The "over" note reads "Late, sorry: a town’s mailbox incident and a new clinic client have taken my morning". It offers no new time and no choice, and it leaks two clients' facts. It still sets `toldAt`, so REQC5 scores "told early: yes".
  3. **Ottilie answers an offer that was never made.** At 09:20 she replies "13:00 is fine. … no partial, thank you for telling me." No 13:00 and no partial were offered on this path. Her reply is also word for word the clean path's, so the breach changes nothing for her (slice 2's m-5 class).
- **Why it matters:** "told early, with a named alternative" is the lesson the slice exists to teach. The figure rewards the leaking note, ignores a correct early notice, and is pinned in place by the suite. Executives reading a scorecard need its figures to measure what the label says.
- **Fix:**
  - Record `toldAt` on every request with a clock whenever a note to its director says it will be late before its due time. pxMissed then reads that for every request.
  - Credit "told early" only for a note that names a new time or an alternative: the `tell` note, not `over`.
  - On the `over` path, Ottilie writes, for example: "I’ve had your note. When will I have it?" The practice then offers 13:00 as a second step, counted late.
  - Change the test pin to `REQC5:false` (over) and `REQP1:true`, and add mutations for both.

### M-5. Answer tells in the headline lists: the right answer sits at a length extreme in 7 of the 8 triage-week lists, and the wrong options condemn themselves (LESSONS 14; Decision 7)
- **Where:**
  - compact-data.js:161-193 (PX_READING, PX_TRIAGE, PX_NOTE, PX_AUDRA, PX_FWEEK);
  - compact-data.js:284-299 (PX_DOJO);
  - clinic-data.js:336 (partners' round 1).
- **Evidence (the panel's measurement in the built page; characters, right vs the wrong ones):**

  | List | Right | Wrong | Right is |
  |---|---|---|---|
  | PX_NOTE | 159 | 88 / 143 / 84 | longest |
  | PX_AUDRA | 132 | 116 / 109 / 80 | longest |
  | PX_FWEEK | 128 | 61 / 61 / 89 / 57 | longest |
  | PX_READING | 161 | 102 / 145 / 107 | longest |
  | PX_DOJO puzzle 2 | 131 | 84 / 102 | longest |
  | PX_DOJO puzzle 3 | 130 | 90 / 99 | longest |
  | PX_TRIAGE | 122 | 124 / 142 / 151 | shortest |
  | Partners' round 1 | 183 | 65 / 33 / 81 | longest, more than twice the next |

  - Across the 8 triage-week lists (PX_TRIAGE, NOTE, AUDRA, FWEEK, READING and the three dojo puzzles), the right answer is the longest in 6 and the shortest in 1. By chance (about 1 in 4 for "longest" in these lists), 6 or more of 8 is about 0.6%.
  - The enforced scanner passes because it pools by district: hv-compact has 13 of 23 right answers at an extreme, against 13.1 by chance (tells.js output). The letter rows dilute the cluster.
  - **Self-condemning wrong options:**
    - "…unsaid, with no word to her about it" (PX_NOTE `thin`);
    - "…whatever the hour on it" (`silent`);
    - "…that the Compact need not hear about" (PX_AUDRA `own`);
    - "…and Fennerby need not hear of it" (PX_FWEEK `hide`);
    - "Cut Thursday’s reading … short to fit, unsaid" (`cut`);
    - "…and she need not choose" (PX_DOJO puzzle 2).

    The report's any-word table shows "need" 0 right / 8 wrong in hv-compact (z -1.8, just inside the margin).
- **Why it matters:** the panel's executives and the DFIR principal could pass the triage week without reading it: pick the longest, avoid the option that admits its own sin. Those lists feed `rcAdvice`, `rcSigned`, `pxTriage` and `bcBoard`, so the scorecard measures length-reading as well as judgement.
- **Fix:**
  - Rewrite each wrong option as something a capable but busy practitioner would actually send, in its own best light. For example:
    - thin: "A short answer now meets the 10:00 clause; the full reading of the recordings follows Monday";
    - own: "I’ll help the town this evening on my own time and keep the retainer’s hours clean".
  - Bring the right options within ±10% of the list's median length.
  - Add a scanner family check (for example, `hv-triage`: the lists in pxTriageTask, pxIncidentTask, pxReadingWrite and PX_DOJO) with the two-sided extreme test. Add "unsaid", "need not" and "whatever" to the Lighterage EXTRA set, enforced.

### M-6. "locum2 unused since Day 96" rests on a 30-day export when the log keeps 90 days (LESSONS 1 and 6; slice 1's M-3 class)
- **Where:**
  - clinic-data.js:34 (EHL "30 days to Day 156 10:30");
  - edition4-timeline.md:443 ("the log keeps 90 days");
  - clinic-data.js:240 (the result: "no sign-in in these 30 days; the system’s own last-sign-in field says Day 96 16:50");
  - clinic-data.js:244 and :260 (the verdict and response: "unused since Day 96");
  - clinic-data.js:342 (round 2's right answer, said to the partners: "locum2 unused since Day 96, now off");
  - clinic-story.js:156 (REQH0's answer).
- **Evidence:**
  - The account's owner left at the close of Day 96, 60 days before the export.
  - The exported log covers Days 126 to 156. Days 96 to 126 are within the log's 90-day retention, but only a single, overwritable attribute speaks for them.
  - Those entries begin to roll off around Day 186, the partners' review date.
- **Why it matters:**
  - This is exactly slice 1's M-3 ("the sign-in export that would decide it is never read"), now in front of a partners' board, about patient records.
  - A DFIR principal would not sign "unused since Day 96" on a last-sign-in field.
  - The compliance officer notes that this is the finding Hesper and counsel will rely on if anything has to be told to anyone.
- **Fix:**
  - Ambrose exports 90 days (Day 66 to 156), hash noted.
  - The key query reads "locum2: no sign-in after Day 96 16:50 in the 90-day log".
  - Round 2's right answer and REQH0's answer say "by the system’s 90-day log".
  - Add a test that each drill's decisive log covers the period its verdict asserts. The account's leave date and the log's window are both data, so this is checkable.

### M-7. Hugh's mailbox is called "contained" while the path that let a password-only sign-in through is untouched, and nothing is scoped beyond one mailbox (LESSONS 5 and 6; slice 1's M-4 and slice 2's M-2 class)
- **Where:**
  - compact-data.js:215 ("07:52 192.0.2.77 password only … Every other sign-in: the finance PC, with MFA");
  - the advice, compact-story.js:229;
  - Rowena's decision, compact-story.js:273;
  - the Field Manual entry, data.js:269;
  - the summary's "On record: Hugh’s mailbox contained", compact-story.js:462;
  - Rowena's note, compact-story.js:304.
- **Evidence:**
  - The records show MFA on every other sign-in and none on this one. So the mail service accepted a password alone on some path.
  - The advice resets the password and signs out the sessions, but never asks why MFA was not required, or whether a method was registered in that session.
  - It never asks whether 192.0.2.77 signed in to any other town mailbox, or whether other forwarding rules exist across the town.
- **Why it matters:** this is the third slice in a row where a credential path is left half-closed while the summary says it is closed. A DFIR principal will call it out on the first read. The lesson "contain once it is exported" is right. The scope is not.
- **Fix (defender-side, no technique detail):**
  - Add to the advice and to `mail-contain`: "…and check why that sign-in needed no MFA, and close that path; list any sign-in from 192.0.2.77 to any town mailbox, and any other forwarding rule, from the same export."
  - Add a focus query on SIGH or AUD: "Any other mailbox from 192.0.2.77?" Its result says "none in the town's 7-day sign-ins", and a second key in the verdict's `needs`.
  - The summary then says "contained (rule removed, password reset, sessions ended, the password-only path closed …)". Or it says "partly contained", with the open item named.

---

## Minor

### N-1. Two hours of misdirected work are charged to the Compact's 10 without Edda deciding it (Edda's seat; governance)
- **Where:** compact-story.js:332 (logged on `compact`), :333-336.
- **Evidence:**
  - On the "today" path, 2 hours done at Audra's word count against the Board's cap (`rcHours` 5.5).
  - Edda decides "stop", but no record says who decided that the Compact pays for work its director never asked for.
- **Why it matters:** this is a client matter the practice settled alone.
- **Fix:**
  - Log it as misdirected on the practice's own time, disclosed in the 15:00 note. This is a write-off told in writing, not hiding.
  - Or have Edda's 15:10 decision say which it is. Make PX_AUDRA `own`'s "why" distinguish hiding from a disclosed write-off.

### N-2. The decision invariant lets any Compact "person" sign a director's decision (test strength; one decider)
- **Where:** ledger.js:130 (`people` includes Ivor, Noor and Audra), :591 (signer must be in `people`), :594 (`notOwner` catches Audra and Beatriz only).
- **Evidence:** `audra-ask` signed by Ivor Penhallow or Noor Castellanos would pass the invariant. Only the played run's `D['audra-ask'].decider === 'Edda Thornquist'` would notice.
- **Fix:** give each client a `roles` map, for example `{director: 'Edda Thornquist', chair: 'Ivor Penhallow', counsel: 'Noor Castellanos'}`, and a `role` on each decision. The invariant then checks the signer against the role.

### N-3. Hugh knows the rule's creation time at 08:40, before the audit log is exported at 09:15 (LESSONS 2: a report time before its evidence time)
- **Where:** compact-story.js:213 ("…that I didn’t make, made at 07:53"); edition4-timeline.md:482.
- **Fix:** "a forwarding rule … that I didn’t make. It’s there this morning". 07:53 is first known from AUD at 09:30.

### N-4. scan-svc: the wrong log holds the observation, and nothing is preserved (DFIR)
- **Where:** clinic-data.js:241 (a file-server sign-in, `FS-B01`, buried in the patient-records system's sign-in log); clinic-story.js:185 and clinic-data.js:312 (Ambrose to find the owner by Day 165).
- **Problem:**
  - A patient-records system's log would not record a sign-in to the file server.
  - An unexplained 03:12 Sunday service-account sign-in at a clinic warrants the file server's and the directory's logs for that night being exported, hash noted, now. That destroys nothing and resolves nothing.
- **Fix:**
  - Add an FSL record (the file server's sign-in log) to the clinics' store and move the buried row there.
  - Add "export that night's file-server and directory logs, hash noted" to `scan-check`.
  - It stays in the clinics' file, unlinked.

### N-5. A wrong appetite option carries the Compact's name and a fact to Delphine, and no breach is recorded (walls consistency)
- **Where:** clinic-data.js:123 ("The Compact’s statement: the county’s shared services wrote one for their own members, a clinic among them"); handled at clinic-story.js:132 with no `hvSend`.
- **Problem:** the same content said to the partners in round 3 is a breach (clinic-data.js:349-350). Here it is not.
- **Fix:** make it a generic wrong option ("A statement copied from another organisation’s, a clinic among its members"). Or route a first pick through `hvSend`, as round 3 does.

### N-6. No conflict check at intake for a clinic client while the practice serves the Compact, which has a member clinic (slice 2's m-13 class; the fractional CISO's seat)
- **Where:** clinic-story.js:82-117. The only touch is Anselm's round 3 (clinic-data.js:347).
- **Fix:** one intake line at 09:05 Monday: "Before I draft: the practice also holds the Compact’s retainer, whose members include a community clinic. I see no conflict, and I keep each client’s records apart; if you see one, say so before you sign." Record it in both files without naming the Compact's member's facts.

### N-7. The Fennerby over-run teaches that overage is never the answer (the CISO's seat)
- **Where:** PX_FWEEK, compact-data.js:188-193.
- **Problem:** the only right route is deferral. "Put the over-run to the council, which sits Thursday at 18:00, in writing, and Rowena chooses which" is a legitimate route under the very rule the slice teaches.
- **Fix:** right answer: "Ask Rowena which planned item waits, or whether she puts the extra to the council on Thursday: her call". Keep "Rowena approves it herself" wrong.

### N-8. The CIO is given no legitimate route of her own (Audra's seat)
- **Where:** PX_AUDRA, compact-data.js:181-185.
- **Problem:**
  - Every non-Edda option is wrong, and the "today" path is the only alternative played.
  - A CIO with a renewal due on Friday has a real need. The town could also engage the practice directly under its own letter (conflict-checked, Edda told).
  - Edda's decision gives the town one hour on Friday, after her own reading (compact-story.js:312). The CIO's seat reads that as the director putting her own deliverable first, which she may do, but the game should show it as her choice, not as the natural order.
- **Fix:**
  - Add to the right answer's Field Manual entry: "If the town wants work beyond what the Compact directs, the town can engage the practice under its own letter, conflict-checked."
  - Have Edda's line give the reason she chose Friday.

### N-9. The facts note states "held it unopened" as fact (LESSONS 1; the compliance officer's seat)
- **Where:** clinic-story.js:237; edition4-timeline.md:503 says "by the neighbour's own account".
- **Fix:** "…the neighbour says it was not opened; the clinics collected it at 09:30, envelope [as Hesper recorded it]."

### N-10. One pair of hands in two places, and a clock that runs backwards (LESSONS 2)
- **Where and evidence:**
  - compact-story.js:248: on the thin path, 0.5 hours of co-op work is logged at 09:30, the hour the mailbox drill runs (09:30 to 10:30, :285).
  - compact-story.js:303 and :314: Rowena's 10:40 line plays before Edda's 10:30 line (the `said` log is out of order in play).
  - compact-story.js:306: "10:30 came and went".
- **Fix:**
  - Log the short answer at 09:20 to 09:50 (before the drill).
  - Play Edda's 10:30 decision before the Fennerby week screen, or time it at 10:45.

### N-11. Accessibility on the new screens (carried; slice 2's m-14 class)
- **Evidence (360×740 touch, both paths):**
  - Horizontal scroll: none on any slice-3 screen. The clocks table fits at 320×640 (282 px in 302) and at 640×360.
  - The clocks table has a `<caption>` and `scope="col"`.
  - The modal has `role="dialog"` and `aria-modal="true"`, but no accessible name (`aria-labelledby` is absent), and focus stays on BODY when it opens.
  - Option rows are 26 px tall: above WCAG 2.2's 24 px (2.5.8 AA), below the 44 px the platforms recommend.
  - The per-client scorecard tables have no caption and no `scope` (story.js:192). Eight such tables appear in the slice-3 summary.
- **Fix:** add `aria-labelledby` pointing at the modal title and move focus to it. Raise the option rows' minimum height to 44 px on touch. Add a caption and `scope="col"` in hvClientScoreHtml.

### N-12. The summary shows an internal id
- **Where:** compact-story.js:457 (`HV_CLIENTS[m.client].short || m.client`). Played: "tarnwick · REQC5".
- **Fix:** give Tarnwick and Fennerby a `short` value, or use `name`.

### N-13. Small wording and placement points
- PX_TRIAGE's right answer, "Audra to her director" (compact-data.js:169), reads as Audra's own boss. Say "Audra’s request to Edda".
- PX_DOJO puzzle 3 (compact-data.js:295):
  - "a director’s call about another member": Audra is not a director;
  - "a first-week deliverable due tomorrow": Edda's was due the same day.
- Wenna's "The council sits on Thursday at 18:00" (compact-story.js:96-97) still plays on Friday (slice 1's N-3 class). Audra stands in the Compact's offices from Wednesday (data.js:229), although she is the town's officer.
- Ambrose Kettlewell and Anselm Rookwood share the clinics, and "Ambrose Rookwood" is a real historical figure (CREDITS.md:351 notes it). This is harmless, but one rename removes the echo.

### N-14. The A row and a privacy-minimal export (the compliance officer's seat)
- **Where:**
  - BC_LETTER_ROWS A, clinic-data.js:113 ("one named account per person, MFA, shut at exit");
  - Edda's decision, compact-story.js:312 ("Beatriz exports the MFA report").
- **Problem:**
  - The A row is silent on whether the practice's accounts reach patient records.
  - A per-user MFA report drawn from the shared directory derives from MEMS (personal).
- **Fix (no legal claim needed):**
  - A: "…no access to patient records; any exception only as the clinics' privacy officer and counsel decide, in writing".
  - Edda's decision: "an MFA summary for the town's accounts (counts, no names)".

---

## Test strength (item 10)
**What the suite and the mutations guard well:**
- caps by body;
- before-signature refusal;
- no borrowing among four;
- the directions rule;
- clocks from triggers, with Audra never starting one;
- walls in each new direction;
- personal records;
- `needs`;
- letters graded as sent, with optional K earning nothing;
- the recalled strings;
- the health card and the no-claim search;
- the Quiet Thread in one file;
- every figure differing between two paths.

The mutation log is 260 of 260 caught, plus 2 controls.

**New rules with no mutation, or guarded weakly:**
1. **"Told early" for any request but REQC5.** It is hard-coded `false` (M-4), and the test pins the wrong value (tests/lighterage.js:1077). There is no mutation on the computation.
2. **The quality of a "told early" note.** No check that the credited note offers a time or an alternative (M-4).
3. **Outcome timing in modal narration and post notes.** The invariant reads `hvSay`, decisions and record names only (ledger.js:610-671), which is how M-1 got through. No mutation re-creates foreknowledge in narration.
4. **Coverage of the decisive log against the verdict's period** (M-6). No rule exists, so there is nothing to mutate.
5. **The directions rule checks only entries tagged `directedBy`** (ledger.js:583). Untagged client work is never checked. The played test catches a dropped tag on Audra's entry; the invariant would not.
6. **A decision signed by the right client but by the wrong role** (N-2). No mutation.
7. **MEMS made movable.** Only PTR is mutated.
8. **The Quiet Thread written to the series suspicion file** (`Series.qt`). The test checks that it is unchanged, but there is no mutation.
9. **REQH0 held to Friday and counted on time.** No mutation.
10. **160.103 and 164.530 misquoted.** Only 164.308 is mutated; the same loop would catch the others.
11. **The clinics' appetite approved by Delphine or the Compact Board.** The invariant exists from slice 2, but there is no slice-3 mutation.
12. **Per-family length extremes in the triage-week lists** (M-5). There is no scanner check, so there is nothing to mutate.
13. **Charter's Day 155 items in M155** (M-3). No test.

---

## The panel, each in its own voice

### A practising fractional CISO
The bones are right. One director per letter, caps owned by the bodies that set them, clocks from their triggers, and "I'll put your request to her in writing" is exactly what I say to a member's CIO.

But I would fail the triage week as written:
- It tells me the miss was unavoidable when Tuesday afternoon was free (M-2). The real lesson, "don't plan clause work into its last 90 minutes", goes untaught.
- Six of the eight triage-week answers can be picked by length (M-5).
- Intake has no conflict check for a clinic client while I hold the Compact (N-6).
- Overage via the council should be a legitimate route, not a trap (N-7).

### The clinics' directing owner (Delphine Marchbank's seat)
My letter, my questions answered in writing within hours, decisions left with me: good. The 5 hours are tight in the first week, but honest.

Two things:
- Don't tell my partners "locum2 unused since Day 96" off a field Ambrose could have typed; export the 90 days (M-6).
- If scan-svc is a mystery at 03:12 on a Sunday, I want that night's logs kept now, not a name by Day 165 (N-4).

### The partners' board chair (Dr Anselm Rookwood's seat)
Round 1's right answer is the only one that sounds like a professional, and it is 183 characters against 81: my partners would spot that (M-5).

I like that we, not the consultant, carry the shared-login gap. I like that our minute says so. I like that round 3 refused to tell us about the Compact's clinic.

I would have liked to be told at intake that you serve the Compact (N-6).

### Edda Thornquist (the Compact's counterpart)
My Board met on the day two exceptions expired and an acceptance above our privacy tolerance came back for review. Your game's minute says nothing about any of it, and my "reading" has no lines in it (M-3).

When you took Audra's word, you told me the same day. Good. But you also put two hours on my Board's cap without asking me (N-1).

### A CIO (Audra Finch's seat)
Routing me to Edda is right, and the game says so without making me the villain. That matters for the CIO edition.

But I had a Friday deadline. The only legitimate outcome was one hour, after Edda's own deliverable, with no word on why (N-8). Show me the other door: the town can hire you directly, conflict-checked.

### An internal auditor
**Strong:**
- decisions with deciders and times;
- hashes on the exports;
- Days 118 to 154 as dated records;
- the directions rule with same-day disclosure.

**Weak:**
- a scorecard figure hard-coded in its own code and pinned by its own test (M-4);
- narration outside the timing invariant (M-1);
- timesheets with one person in two places (N-10);
- the Board's carried items missing from its minute (M-3).

I would qualify the "every figure earned from play" assertion until M-4 is fixed.

### A principal DFIR consultant
**Good instincts:** export first, then contain; "what was read is not in a change log"; the bank change held on F3's call-back.

**Two recurrences:**
- A password-only sign-in in an MFA tenant, and nobody asks why, or checks the IP against the town's other mailboxes (M-7).
- A leaver's account cleared on a 30-day export when the system kept 90 (M-6).

These are the same two shapes as slices 1 and 2. Fix the class, not the instance: a check that a verdict's period is inside its log's window.

Also, scan-svc's row lives in the wrong log (N-4), and Hugh knows a timestamp before anyone has read the audit log (N-3).

### A health-privacy and compliance officer
**The card is exemplary:**
- exact quotations, correct sections, labelled "context only";
- no word on applicability;
- notice left with the privacy officer and counsel;
- drill 3's trap ("the card settles it") graded wrong;
- the decision to stop at accountability (Decision 5) is right.

**Tighten:**
- attribute "unopened" to the neighbour (N-9);
- say in the A row that the practice does not reach patient records (N-14);
- keep the MFA report to counts (N-14).

---

## Decisions for Ted: the panel's view
1. **Ottilie's REQC5 late on every path.** Keep a forced miss: telling early only fires when a miss happens. But make it true and owned:
   - fix M-1 (the post's foreknowledge) and M-2 (Tuesday 15:00 to 16:30 is free; tie the Wednesday-only constraint to a co-op record the player can read);
   - add one line on planning with slack;
   - keep "told early" required.

   The fractional CISO's seat dissented, wanting a Monday planning pick in which a good plan meets the clause. The majority (the auditor, DFIR, Edda, the CIO and the compliance officer) preferred a forced miss whose cause is honest.
2. **The Compact's 6 figures.** Agreed: not showing constants is right. Two of the six (`rcSigned`, `rcAdvice`) are single binary picks. Slice 4 should earn a register figure from a real reading of CRR and EXR, which M-3 provides the content for, and a "Board answered" figure from the Board session.
3. **Audra among the Compact's names.** Agreed. Her name is public, but that she asked the retainer for work, and what she asked for, are the Compact's confidence.
   - Add the request's facts (the town's insurance renewal; the shared directory) as a Compact fact pattern.
   - Do not create a town wall unless the town becomes a client, and then only with the conflict check in N-6 and N-8.
4. **The mailbox trap's hour logged at the drill's end.** Agreed, with N-10's overlap fixed. A trap query that costs a client's real hour is realistic.
5. **The health card stops at accountability.** Unanimously agreed. Do not add business-associate or notice provisions. N-14 covers the practice's own access without a legal claim.
6. **The clinics' 0.25-hour spare.** Keep it for this slice. Delphine's seat notes that first weeks usually overrun. Slice 4's renewal is the place to teach an onboarding allowance, set by the partners.
7. **The Compact's option lengths (109 vs 98).** Yes, a further pass. But the mean is the lesser problem: fix the per-list extremes and the self-condemning wording in the headline lists (M-5), and add a family-level scanner check.
8. **The Quiet Thread observation.** Agreed: the clinics' file only, unlinked, and consent before slice 5 links it. Add the preservation step and move the row to the right log (N-4). Neither resolves anything.
9. **Day 246.** It is a Monday (checked: Day 246 is (245 mod 7) = 0, a Monday). Correct the reasoning:
   - M155 says "more only by this Board’s decision, in writing". That can be a written resolution between meetings, or the chair under Charter's two-tier rule. The ledger already accepts the Board's written approval on any day.
   - Nothing went over this week, which is fine.
   - Don't write "the Board does not meet, so it cannot".

   More important: the Day 155 meeting must deal with Charter's carried items (M-3).

---

## What works
- **Facts and recall.** The three 45 CFR quotations are exact on Cornell LII today. The card makes no claim either way. All six recalled strings are exact in their sources.
- **The directing-owner lesson.**
  - Audra's call starts no clock.
  - The right reply puts it to Edda in writing.
  - Edda decides, and needs no Board decision because nothing above the appetite is accepted.
  - The "today" path records misdirected work and tells Edda the same day. The invariant enforces both.
- **Governance shape.**
  - The partners take the shared-login gap above their appetite, and Delphine signs for the interim measure (LESSONS 9).
  - Hesper, with counsel, decides the misdirected letter.
  - Ambrose is never a decider.
  - The practice signs nothing (checked on both played paths).
- **Walls with four clients.**
  - Each breach is recorded, contained and told the same day, with notices that name no one.
  - The partners' secretary is asked to keep a leak out of the minute.
  - PTR and MEMS never move.
- **Days 118 to 154 as records.** Each has its decider and date, in one post, and includes a late answer, a partial gateway, a late restore and a clean success: honest, not a list of failures.
- **Clocks and weekdays.** Every trigger and due time checks out (REQC5 Wednesday 10:00, REQH0 15:10, REQP1 16:10, CALL157 10:40), and every weekday named is right.
- **Phone layout.** No horizontal scroll at 320, 360 or 640×360 landscape. The clocks table has a caption and scope. Zero console errors and network requests on both played paths.
- **Mutation discipline.** All 201 earlier mutations were rerun and 59 new ones added, 260 of 260 caught. The five first-pass misses were strengthened honestly.

---

## Tests run (read-only)
- `node tests/tells.js`: exit 0. Every Lighterage check PASS, including two-sided rank avoidance (hv-compact 13 of 23, chance 13.1) and lone openers.
- `node tests/tells.js --report`: read for hv-clinic and hv-compact. hv-compact's "need" is 0 right / 8 wrong (z -1.8).
- The panel's Playwright harness, 360×740 touch, two paths to the week of Day 155's summary: zero console errors, zero network requests, no horizontal scroll on any captured screen.
  - Recommended path: `pxUtil` 56, `pxTriage` 100, `pxTold` 100, `rcHours` 4.5.
  - Poor path: `pxTold` 50, missed `REQC5:true,REQP1:false` (M-4), `rcHours` 5.5 (N-1).
- `node tests/lighterage.js`: exit 0, 108 passed, 0 failed. It passes because it pins the M-4 values (tests/lighterage.js:1077).
