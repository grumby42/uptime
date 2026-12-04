# Review: Lighterage (edition 4) slice 2, client 2 (the Tarnwick co-op), the confidentiality walls, the first conflict of interest
Independent review panel, stamped 2026-12-04 13:35 UTC (`date -u`). Six roles: a practising fractional CISO; the co-op's general manager (the directing owner); the co-op's board president; a water-sector OT engineer; an internal auditor; a principal DFIR consultant. Reviewed at 93ef52c (build ARCD-20261204-1322Z).

**Scope:**
- editions/lighterage/: coop-data.js, coop-story.js, and the slice-2 changes to ledger.js, story.js, town-story.js, town-data.js, data.js and edition.json;
- tests/lighterage.js and the Lighterage rows of tests/tells.js;
- CREDITS.md (slice 2) and README.md (slice 2).

**Checked against:**
- SPEC_ed4.md and SPEC_ed4_slice2.md;
- ed4s2-build.md, including its 12 "Decisions for Ted";
- edition4-timeline.md (both slices), facts_ed4.md, LESSONS.md and BACKLOG.md;
- review_lighterage1.md and lighterage1-fixes.md, for their failure classes;
- editions/town-hall/water-data.js and water-story.js, for the recalled quotations.

Nothing in the repo was edited except this file. Nothing was committed, pushed or scheduled, and no bot was run. Commands run, all read-only:
- `node tests/lighterage.js`: exit 0, passed 65, failed 0 (141 s).
- `node tests/tells.js`: exit 0, no FAIL.
- `node tests/tells.js --report`, `node tools/lentell.js` and `node tools/tells2.js`: report lines 1-585, lentell lines 1-22 and tells2 lines 1-23 are byte-identical (cmp) to docs/design/ed4s2/base.
- A vm harness in the scratchpad, outside the repo. It loads coop-data.js and measures every co-op scored list: lengths, openers and word counts.
- `git diff 372ebbe 93ef52c` on the shared slice-1 files, and a check of the 80 slice-1 mutation anchors (docs/design/ed4s1/fixmut/muts.json) against the current code.

Line numbers are for each file on its own.

**Severity scale (as in slice 1):**
- **Blocker:** a real-world fact is wrong as published, or the slice breaks its own hard rule.
- **Major:** a LESSONS class recurs, the game teaches something wrong, or the primitive will not carry the next slice as built.
- **Minor:** a real weakness that teaches nothing wrong outright.
- **Nit:** a small point.

**Decision numbering.** The brief's "decision 6" (the register score), "decision 7" (the Quiet Thread) and "decision 8" (the mutations) are numbers 7, 8 and 12 in ed4s2-build.md. This review uses the build log's numbers throughout.

---

## Verdict
**Not ready to ship as is. No blocker, but ten majors and fourteen minors.** Every major is fixable without changing the design.

**What is sound:**
- The 16 CFR 314.4(a) card matches Cornell LII word for word (re-fetched today).
- The five Town Hall quotations are character-exact in their source files.
- The walls primitive is real. Every send is recorded with its words and the records it carries. A leak in play is recorded, filed and told. Consents sit in both files. Personal records never move. The invariant is clean at all ten checkpoints on both played paths.
- Hours caps hold: only the body that set a cap can approve going over it.
- Both clients' clocks run from their own triggers in the same days.
- Every one of the 17 scorecard figures differs between the poor and the recommended path.
- F1 stays open, and the earlier editions' tells are byte-identical.

**What fails is mostly the content's depth and its timing, not the machinery:**
- **The plant case repeats three slice-1 failure classes.**
  - Containment is delayed about 28 hours after the co-op saw an unapproved vendor session reach a filter controller (LESSONS 5).
  - The shared vendor credential that made that session is never changed, and the board then accepts sessions on it without MFA until Day 130. This is the shape of slice 1's M-4.
  - The board is told the controller "matched its backup", but only its logic was compared, against a baseline older than the last approved change. Town Hall's own lesson compared logic **and set points** (the class of slice 1's M-3).
- **The Water Plant lesson is quoted exactly but applied incompletely.** The recommendation, Ottilie's decisions and the board's minute all drop its emergency path, the element Town Hall called the business's to own. The night call then teaches "no window without a ticket" with no emergency path decided.
- **The walls leak by inference.** The right reply tells Ottilie that "another client of the practice" uses Quaywick. The practice has one other client, so "unnamed" is not anonymous.
- **The breach model tells the owner but stops there.** It never asks the recipient to disregard what it received, and no letter or term states the duty it enforces.
- **Lines before their time recur on the off path (LESSONS 2).**
  - On the held-requirement path, Rowena says from Monday to Thursday that the draft is with her.
  - Neve's slice-1 line says the restores are done "by Friday", which now means Day 117, and "logged".
  - Ottilie's decision record disables maint2 ten minutes before anyone has read it.
- **One categorical legal phrase ("binds … not a co-op") repeats slice 1's B-1 class.** The rule's own definition turns on a business's activity, not its legal form.
- **The new lists carry word tells the enforced scanner does not read:**
  - "both" is in 4 options, all right;
  - "ticket" is right in 6 of 7;
  - "only" is right in 5 of 6;
  - "operator" is wrong in 7 of 8;
  - in two lists the right answer is the only one that opens "No".

**For the readers.**
- **An executive** gets a clear and correct lesson on who decides: the board above its appetite, the general manager within it, never the operator.
- **A CIO** gets a realistic hours-and-clocks picture across two clients.
- **A CISO** will find the conflict-of-interest model directionally right but too simple (M-6, m-5, m-6).
- **A DFIR principal** will not sign the plant case as written (M-1 to M-3).

---

## Blockers
None. Every quoted real-world fact matches its primary page, and the hard rules hold:
- defender-side only;
- RFC 5737 (198.51.100.40) is the only address;
- no domain, no ATT&CK ID and no pay data;
- no real organisation is named in the story.

---

## Major

### M-1. Containment is delayed about 28 hours after an unapproved session reached a filter controller (LESSONS 5)
- **Where:**
  - coop-story.js:133 (Ottilie's 09:00 call reports the session);
  - coop-story.js:160 ("Tomorrow at 09:00, here, the appetite first");
  - coop-story.js:199-202 (the appetite, Tuesday 09:00-10:00, comes before the incident);
  - coop-story.js:228-236 (drill 1 at 10:30; Ottilie's decision at 11:40);
  - edition4-timeline.md:145, :197, :205-208.
- **Evidence:**
  - Emrys sees an unticketed `rl-support` session to PLC-FLT-01 on the gateway's screen on **Monday at 07:30**.
  - The practice hears of it at 09:00 and is engaged from 15:00.
  - VG-01 stays **on all day, reaching the controllers directly**, until CHGC1 on **Tuesday at 11:42**. In between, the first billable hour goes to the appetite statement.
- **Problem:**
  - Switching a vendor gateway off between approved windows destroys nothing (the game says so itself at coop-data.js:223 and the timeline at :208), and it stops nothing the plant needs.
  - This is LESSONS 5 exactly: "Containment delayed when blocking doesn't destroy evidence".
  - A DFIR principal would advise it on the 09:00 call: preserve, then contain.
  - An OT engineer would expect the chief operator, who keeps the ticket book and holds the switch, to have done it at 07:30 and logged it.
- **Fix:**
  - Add a graded first-advice pick to the 15:10 signing (REQC0), recorded as the practice's recommendation. Ottilie decides at 15:15 Monday: export VGL/VGA now (all retained days, hash noted; see M-3), then VG-01 off between approved windows.
  - Move `gateway-off` to Day 113 15:15. Drill 1 on Tuesday then reads the records and answers "approved?", and its response no longer carries the containment.
  - Re-time HV_OUTCOMES.gatewayOff and the idle lines.
  - Add a test that `gateway-off` is at or before Day 113 16:00 on every path.
  - Alternatively, make Monday's pick "contain now / after the appetite" a graded choice whose late branch earns a register note.

### M-2. The shared vendor credential is never changed, and the board accepts sessions on it without MFA until Day 130 (LESSONS 5 and 6; the shape of slice 1's M-4)
- **Where:**
  - coop-data.js:196 (VGL: both sessions by `rl-support` from 198.51.100.40);
  - coop-data.js:204 (§6: "the vendor’s account is for its named engineers only");
  - coop-data.js:219 (the alternative "Someone who isn’t one of Rillmark’s engineers used its account": "Not known from these records");
  - coop-data.js:223-227 (drill 1's response);
  - coop-story.js:234 (`gateway-off`);
  - coop-story.js:424 (`gap`: "vendor sessions on demand by hand, under a ticket … without MFA or recording").
- **Problem:**
  - The game itself rates "someone else used the vendor's account" as an open possibility, and the gateway has no MFA. Yet nothing rotates `rl-support`'s password, or confirms which engineers hold it.
  - Every interim session to Day 130 runs on that same possibly-known shared secret.
  - "Off between windows" narrows the exposure. It does not remove it: a holder of the credential can phone the plant, as Rillmark's desk did at 23:05 on Wednesday.
  - This is slice 1's M-4 shape: tm-backup's known password left live when rotating it cost minutes and destroyed nothing.
  - The board's acceptance of the gap names no compensating control beyond "on demand by hand". An OT engineer would expect:
    - each session watched live on EWS-01 by the operator on call, with a written note of what was done;
    - the password changed after each window, or at least now and at Day 130.
  - **Segregation of duties.** Emrys approves the ticket (§6), switches the gateway on, and argued for always-on (coop-story.js:297). Nobody else sees an out-of-hours ticket.
- **Fix:**
  - Add to Ottilie's 11:40 decision: "rl-support’s password changed now, given to Rillmark on the contract’s number; Rillmark to name in writing the engineers who hold it".
  - Add to `gap-run`'s interim measures: "each session watched on EWS-01 by the operator on call and noted; Ottilie told of any ticket out of hours".
  - Add a test that a `rotate`-style decision for `rl-support` exists by Day 114 11:45, and that `gap` names supervised sessions.

### M-3. The board is told the controller "matched its backup": a logic-only compare against a stale baseline, with the plant's other records unread (LESSONS 1; the class of slice 1's M-3)
- **Where:**
  - coop-data.js:39 (CMP: "the filter controller’s logic against its backup");
  - coop-data.js:429 (board round 2's right answer: "to a controller that matched its backup");
  - coop-story.js:518 (the summary: "the filter controller matched its backup");
  - coop-data.js:32 and :196 (VGL exported "30 days");
  - coop-story.js:238 ("no sign-in in the 90 days it keeps");
  - edition4-timeline.md:142 and :168 (the backup is from Day 103; TK-311, "filter alarm tuning", is Day 110).
- **Evidence:** Town Hall, the lesson this slice recalls, did it fully. water-data.js:434: "Mae confirms the filters run normally; Joss compares PLC-FLT-01’s logic **and set points** with the backup: unchanged".
- **Problem:**
  - "Matched its backup" tells a governing body that the controller is unchanged. Only the running logic was compared:
    - nothing says set points, alarm limits or firmware were checked;
    - the baseline (Day 103) predates an approved vendor change (Day 110, alarm tuning), so a match neither confirms Sunday changed nothing nor that the baseline is current.
  - The co-op holds three records that would say what happened between 02:10 and 02:45, and none is read:
    - the plant's alarm log (it exists: coop-story.js:398);
    - the historian, or the operators' trends, for the filters' behaviour;
    - any controller event log of program or mode changes.
  - The gateway keeps 90 days, but only 30 were exported before the change. Preserve what the device holds, before it rolls over.
  - Nobody confirms that the filters, and the water, ran normally after Sunday. That is the first question a water-system board asks.
- **Fix:**
  - CMP: "PLC-FLT-01’s logic and set points against its Day 103 backup and TK-311’s record of Day 110’s change: unchanged since TK-311" (or "logic unchanged; set points differ only as TK-311 recorded").
  - Add a key query on the alarm log or historian for Day 112 02:00-03:00, and an operator's line: "the filters ran normally; no alarm".
  - Export VGL for "the 90 days the gateway keeps".
  - Round 2's right answer: "By the gateway’s log: one session, no ticket, to the filter controller; its logic and set points match, and the filters ran normally. Beyond that, not known". Keep it within the length band.
  - Add a test that no answer or summary line says "matched its backup" unless CMP names set points.

### M-4. The Water Plant lesson is quoted exactly, but its emergency path is dropped from the recommendation, the decisions and the minute
- **Where:**
  - coop-data.js:355 and :358 (the card quotes "an emergency path through the on-call engineer. The business owns the risk of that path in writing" and "the business owning the emergency path");
  - coop-data.js:364 (the right recommendation omits it);
  - coop-story.js:326 (the recommendation as sent omits it);
  - coop-story.js:327-328 (Ottilie's decisions omit it);
  - coop-story.js:424-426 (the board's `gap` omits it);
  - coop-data.js:377-381 and coop-story.js:487 (the night call: "No window without a ticket").
- **Evidence (the Town Hall source):**
  - water-story.js:440 (Gil, after signing): "On demand, with my name on the emergency path. If a pump fails at 3 a.m., Joss turns the box on."
  - water-story.js:455: "The on-call engineer can switch it on in fifteen minutes, any hour. You sign for that path: it’s your risk, in writing".
  - water-story.js:461 (the lesson): "…and the business owning the emergency path".
  - The spec (SPEC_ed4_slice2.md:43) listed the lesson's elements without the emergency path. The build followed the spec, not the source.
- **Problem:**
  - The recall is character-exact, but its application drops one of the lesson's two governance points.
  - The co-op's version teaches "on demand under a ticket" plus "the gap to the board". Nobody is named, in writing, as the owner of the out-of-hours path.
  - At 23:05 on Wednesday the vendor asks for exactly that path. The game's only right answer is to refuse a window without a ticket. It never asks whether the alarm is real on the plant's own screens, nor whether the on-call operator may open an emergency ticket.
  - The verification step (ring back on the contract's number) is good, and is real anti-social-engineering practice. But a player leaves believing the emergency answer is "no". Town Hall's answer was "yes, through the on-call engineer, owned in writing".
  - The rebuttal at coop-data.js:366 ("a failed filter at 3 a.m. waits for a long drive") makes the same point and then drops it.
- **Fix:**
  - Right recommendation: "…the operators told, EWS-01 only, an emergency path through the operator on call, owned by Ottilie in writing, and the gap to the board".
  - Add to Ottilie's 11:20 decision: "emergency window: the operator on call opens a ticket after checking the alarm on the plant’s own screens; Ottilie owns that path, signed".
  - Night call: "Check the alarm on our own screens first. If it’s real, the on-call ticket opens a window; if not, no window. Ring Rillmark back on the contract’s number." This keeps the verification and adds the path.
  - Add the emergency path to the board's minute.
  - Add a test that the right recommendation, `ews-rule` or `gap-run`, and the minute each name the emergency path's owner.

### M-5. The board's delegation (G-2) makes every plant risk the board's until an appetite is approved, yet Ottilie decides the plant's risks on Tuesday and Wednesday (LESSONS 3, 8)
- **Where:**
  - DEL: edition4-timeline.md:166 and coop-data.js:294 ("until it approves one, so is any risk to the plant’s safe running");
  - drill 3's rebuttal, coop-data.js:303 ("G-2: within the appetite she decides. Above it, and before one is approved, the board.");
  - Ottilie's decisions before the board approves the appetite at Day 116 19:40:
    - `gateway-off` (coop-story.js:234, Tuesday 11:40);
    - `ews-rule` and `replace` (coop-story.js:327-328, Wednesday 11:20);
    - `conflict-route` (14:40).
- **Problem:**
  - By its own words, G-2 gives the board every decision on a risk to the plant's safe running until it approves an appetite, and the game's own rebuttal repeats this.
  - The gateway-off decision and the EWS-only rule are decisions on exactly such a risk, made by the general manager two days before the appetite exists. The rule and the records disagree.
  - The invariant cannot see it: `above` is set only on `gap`.
  - A board president would ask whether she had the authority. The auditor would find the decisions outside the delegation as written.
- **Fix (choose one, and pin it in a test):**
  - (a) Amend G-2: "…so is any risk to the plant’s safe running, except that the general manager may at once act to reduce one, reporting it to the board at its next meeting." Then mark Ottilie's risk-reducing decisions `interim: true` and have the minute note them.
  - (b) Keep G-2 and route `gateway-off` and `ews-rule` to the board president by phone and in writing, as an urgent decision. Charter's two-tier rule has the chair decide between meetings, so this is the series' own pattern.
  - In either case, drill 3's rebuttal becomes "Within the appetite, or to reduce a risk at once, she decides. Accepting one above it is the board's."

### M-6. "Another client of the practice, unnamed" identifies Fennerby: the practice has one other client
- **Where:**
  - coop-data.js:332 (the right reply: "Another client of the practice uses Quaywick, unnamed");
  - coop-data.js:269 (drill 2's response);
  - coop-story.js:255 (narration);
  - story.js:217 (Rowena's line);
  - ledger.js:248-257 (hvLeaksOf: names and tagged facts only).
- **Evidence:**
  - The practice was founded on Day 102. Fennerby is its only other client until Day 155, and the Compact's retainer has not started.
  - Fennerby's council resolved in public session to retain a security lead (RES, Day 100). Its meetings and papers are public: "papers go out the day before".
  - Ottilie is the general manager of a co-op in the same county. "Another client" of a one-person practice set up three weeks ago is Fennerby, or is one search away.
- **Problem:**
  - The right answer carries a Fennerby fact (that it uses Quaywick) to the co-op without Fennerby's consent. The wall model the game enforces says that is a leak (ledger.js:41-45: "or carries another client’s fact").
  - The invariant cannot see it, because the reply has no `facts` tag and names nobody.
  - This teaches a subtle and real error: anonymity by omission is not anonymity when the population is one. A CISO or DFIR reader will spot it.
  - Rowena's consent at 09:30 Wednesday cannot cure a disclosure made at 14:30 Tuesday.
- **Fix (choose one):**
  - (a) Right reply: "I have a conflict on Quaywick that I can’t explain without another party’s consent. I’ll ask; if I can’t clear it, I decline and suggest an independent assessor". Ask Rowena's consent to disclose before saying that a client uses Quaywick.
  - (b) Keep the reply, and add a beat in drill 2 (or the dojo): "With one other client, ‘unnamed’ names it". Then ask Rowena's consent first, and send the disclosure after 09:30 Wednesday. That moves REQC1's substantive answer, which is still within T2 (due Day 117 14:00).

  Add `facts: [{client: 'fennerby', rec: 'ACC'}]` to any disclosure sent before Fennerby's consent, so the invariant counts it, and add a test.

### M-7. The breach model tells the affected owner but does not contain the leak, and no letter or term states the duty it enforces (LESSONS 3; DFIR)
- **Where:**
  - ledger.js:271-281 (hvBreach: the notice to the affected owner at the leak's own minute; nothing to the recipient);
  - ledger.js:277 (the notice's text);
  - prologue-data.js:79 (Fennerby's C);
  - coop-data.js:96 (the co-op's C);
  - coop-data.js:43 and :250 (TRM: no notice clause);
  - edition4-timeline.md:185 (BRN, listed as a Fennerby record, is never created in HV_STORES).
- **Problem:**
  - **Containment.** When a fact of Fennerby's reaches Ottilie, or the co-op's name reaches Rowena, the recipient still holds it. Incident practice for a misdirected disclosure:
    - ask the recipient in writing to disregard it, not to use it, and to delete or return it, then confirm;
    - when it was said to a board (round 3), ask the secretary to keep it out of the minute.

    Elcombe's line "the minute keeps only our decisions" (coop-story.js:434) touches this, but no step does it. A DFIR principal would call the current model notification without containment.
  - **No record states the duty.** Neither letter's C row and not TRM says "if a fact of yours ever reaches another client, you are told in writing". The invariant enforces a duty that no engagement record contains: rules and records disagree.
  - **Timing.** "Told at the same minute" (the invariant at ledger.js:443 requires `hvMin(s.at) === hvMin(b.at)`) is a mechanical artefact. "The same day, in writing" (the timeline's wording) is what is realistic and defensible.
  - **The notice's text** says "the practice’s note to another client" even when the leak was said aloud to a board.
  - **Consequence.** A breach changes nothing for the affected client: Rowena consents on Wednesday exactly as on the clean path (coop-story.js:301-302). See m-5.
- **Fix:**
  - Add a TRM sentence and a C-row clause (optional wording, so scoring is unchanged): "if any of your records or your name ever reaches another client, you are told in writing the same day, and that client is asked to disregard and delete it".
  - hvBreach sends a second note, to the recipient's owner: "Please disregard and delete what our note of [time] carried about another client, and confirm in writing". It names nobody, and is logged on the practice's time.
  - The invariant accepts a notice any time the same day.
  - Create BRN in the affected client's store.
  - Add tests for the recipient's note and the same-day rule.

### M-8. Lines and records before their time, on the off path and in week 2 (LESSONS 2; "on every send path")
- **Where and evidence:**
  - **Rowena, on the held-requirement path.**
    - story.js:218 returns "Your requirement draft is with me. I decide it by Day 120, as I said." whenever `cpReq2Sent`.
    - That flag is set on both paths (coop-story.js:194). On the "later" path the draft goes on Friday at 09:00 (coop-story.js:497), so from Monday 15:30 to Thursday Rowena says she holds a draft she has not received.
    - Fennerby is reachable all week: arkwell's `cond`, data.js:146.
    - The check misses it because HV_SIGNS maps "requirement draft" to `req2` (Day 113 08:30) rather than the draft's sending (ledger.js:374). Also, tests/lighterage.js:374-392 walks only the recommended flags.
  - **Neve, in week 2.**
    - story.js:237 still says "FIN-01 and PRM-01 restored by Friday, logged. Then every server, every month." on Days 113-117.
    - Under the weekday guard (edition4-timeline.md:151), "Friday" now means Day 117, not Day 110.
    - "Logged" asserts a record that the summary says does not exist ("still not on any record here", coop-story.js:518). The spec's rule is that no Fennerby plan item is reported done without a record.
  - **maint2, decided before it is found.**
    - Ottilie's `gateway-off` record at 11:40 already reads "maint2 disabled" (coop-story.js:234), and CHGC1 at 11:42 records it disabled (coop-data.js:40).
    - The account is first read at 11:50 (coop-story.js:238, "Reading its accounts for the change … maint2 … Nobody here owns it"), which is also the timeline's outcome time (edition4-timeline.md:208-209, :274).
    - VGA is not a source in drill 1. This is a report time before its evidence time.
  - **The 08:00 call-back path.**
    - coop-story.js:490 narrates at Day 116 08:00 "you call Emrys back … he rings Rillmark back on the contract’s number".
    - Ottilie at 09:00 says he did so at 23:30 (coop-story.js:398), on the practice's advice that, on this path, came at 08:00.
- **Fix:**
  - Rowena: "Your requirement draft is with me" only when `hvC('fennerby').req2.when === 'now'`; otherwise "I’m waiting on your requirement draft: Wednesday at 08:30, by the letter."
  - Add a `req2Sent` sign. Make the timing walk run the late path too, and every path the played tests take.
  - Neve's week-2 line: "FIN-01 and PRM-01: I’ll send Rowena the log. Nothing’s in it for you yet." Add a test that no Fennerby line in Days 113-117 says "by Friday" or "logged" about the restores.
  - maint2: either drop "maint2 disabled" from the 11:40 decision and CHGC1, and record a second decision (Ottilie, 11:55, CHGC1b); or have Emrys read VGA in drill 1 and move the observation to 10:45.
  - On the 08:00 path: "He rang Rillmark back on the contract’s number at 23:30, on his own; you confirm it at 08:00."

### M-9. "Binds certain financial institutions, not a co-op" is a categorical legal statement (the B-1 class)
- **Where:**
  - coop-story.js:30 (the card: "binds the financial institutions it covers, not a co-op");
  - coop-story.js:140 (narration: "binds certain financial institutions, not a co-op");
  - data.js:218 (GAME_NOTES, the same);
  - story.js:30 (creditsFacts: "not a town or a co-op").
- **Evidence:**
  - 16 CFR 314.2(h)(1), Cornell LII (https://www.law.cornell.edu/cfr/text/16/314.2, fetched 2026-12-04, via WebSearch then WebFetch): "Financial institution means any institution the business of which is engaging in an activity that is financial in nature". The examples include "A retailer that extends credit by issuing its own credit card directly to consumers".
  - The test is the business's activity, not its legal form. "Not a co-op", as a category, is a claim about every co-operative.
  - The panel fetched no source saying that a particular co-operative is covered, so this is a major, not a blocker. But the statement is unsupported, and the rule's own definition points against it.
- **Problem:** this is slice 1's B-1 shape: a scoped fact widened into a category. slice 1's fix scoped the narration to "the rule on this card … not a town" and was accepted; "a co-op" is wider than "a town".
- **Fix:**
  - Card: "Not the co-op’s rule: the FTC’s Safeguards Rule binds the financial institutions it covers, and Tarnwick, a water co-op, is not one in this story (game)."
  - Narration: "…the rule on this card binds certain financial institutions, and the co-op isn’t one of them; what any law requires of the co-op is for its own lawyer."
  - Change GAME_NOTES and creditsFacts the same way.
  - Extend the B-1 test to fail on "not a co-op" and "not a town or a co-op".
  - Build the co-op card from parameters, not String.replace (see m-7).

### M-10. Word and opener tells in the co-op lists that the enforced scanner does not read (LESSONS 14; slice 1's m-7 class)
- **Evidence (the panel's harness over 42 co-op lists, cross-checked with `tests/tells.js --report`, hv-coop column and lone features):**

  | Feature | In right options | In wrong options | Where |
  |---|---|---|---|
  | "both" | 4 of 45 | 0 of 113 | reply, dojo 1, dojo 2, the wall verdict |
  | "ticket" | 6 | 1 | path, night, board r2, the session verdict, reasons and alts; wrong only in owner T1 |
  | "only" | 5 | 1 | letter H, appetite members, path, over, the wall reasons; lean 93%, n=6 |
  | "operator" | 1 | 7 | lean 74% to wrong, n=8 |

  - The report marks "ticket" right 6/7 (chance 2.1), "only" 5/6 (1.6) and "both" 4/4 (1.2) with `*` (flagged by the 70% rule). Each is just inside the chance margin that turns a flag into a failure (tests/tells.js:531, 559).
  - **The lone opener.** In HVC_OVER (coop-data.js:371) and HVC_NIGHT (:378), the right answer is the only option opening "No". In dojo 1 (:403) it is the only one opening "Nothing". Slice 1's m-7 fixed exactly this in HV_HOURS_ASK.
  - "only", "operator", "every" and "now" are in EXTRA (tests/tells.js:101), which Lighterage reports but does not enforce (tests/tells.js:724 enforces only CR_WORDS).
- **Problem:**
  - "Pick the option that says ‘both’" wins the conflict reply, the wall verdict and two dojo puzzles: the slice's headline lesson.
  - "Avoid the option that mentions operators" wins seven lists.
  - The build log's "every list was rebalanced to pass every check" is true of the checks that run. It is not true of the words the slice is about.
- **Fix:**
  - Put "both" into two wrong answers, for example dojo 2's middle option ("…with both owners told afterwards") or the consent "share" option.
  - Put "ticket" into two wrong answers, for example HVC_NIGHT's "open": "…a ticket can follow in the morning".
  - Put "only" into two wrong answers, and "operator" into one right answer (the M-4 fix does this).
  - Give HVC_OVER and HVC_NIGHT a second "No" opener among the wrong options, for example "No: run it, and log the extra on Fennerby’s spare".
  - Enforce `only`, `operator`, `ticket` and `both` for Lighterage as an HV_EXTRA group (G:ticket, G:both), plus a lone-opener check per list (the lone-mark rule applied to /^(Yes|No|Nothing)\b/).

---

## Minor

### m-1. Fennerby's approved plan disappears in week 2, and overdue items are not followed up (LESSONS 3; fractional CISO)
- **Where:** ledger.js:67-68 (Fennerby's week-2 committed work: the requirement 1.5 and the note 0.5); prologue-data.js:115-124 (Rowena's approved plan items p5 and p7-p9, 15 h across weeks 1-4); coop-story.js:501 (the weekly note).
- **Problem:**
  - Rowena approved a 30-day plan (decision of Day 106 16:00). In week 2 none of its items appears, nobody decides to defer it, and Fennerby uses 2.0 of 8 hours.
  - The restores and tm-backup's retirement were due on Day 110 under Rowena's decisions. A week later the weekly note does not ask for their records. A practising fractional CISO would chase a departed contractor's live service account in writing.
- **Fix:**
  - Add the plan's week-2 items to the committed work, told not played ("p7: suppliers from the town’s contracts, 2 h"), or record Rowena deferring them (a decision of hers).
  - Add to the weekly note: "Please send me the restore log’s entries for FIN-01 and PRM-01 and Neve’s change record retiring tm-backup; neither is on record here."

### m-2. The vendor-path recommendation is scored as a "client decision routed to the client's decider" (slice 1's m-6 class)
coop-story.js:325 (`hvRoute(HV_C2, 'vendor-path', first)`); story.js:133 (the label "Client decisions routed to the client’s decider"). The pick is the practice's own recommendation (what to advise), not who decides. Slice 1 removed Wenna's hours ask from this figure for the same reason. **Fix:** record it as `c.vendorPath.first` with its own figure ("Recommendation right first time"), or fold it into a new "advice as sent" figure with m-3.

### m-3. The conflict reply, the slice's headline choice, reaches no scorecard figure unless it is a breach
coop-story.js:270 (`c.conflict = {first, ok}`), :288 (`c.consentAsk`), :489 (`c.night.first`) and :178-185 (`firstWhat`). A first reply that refuses with no reason, a consent ask that skips or asks to share, telling Emrys to open the gateway at 23:10, or "pick the service for the town" each leaves every figure unchanged. They appear only in prose. That is slice 1's m-6 class ("graded as sent carries nothing to the scorecard"). **Fix:** add a per-client "Conflict and walls: right first time (%)" from the reply and the consent ask, and count `night.first === 'open'` in it or in routing. Add it to the no-constant-figure test.

### m-4. Drill 2 bills the co-op for the practice's own compliance question, and TRM's "the same clause" is not quite true (decision 2)
- **Where:** coop-story.js:253 (0.5 h on the co-op's hours); coop-data.js:43 and :250 (TRM: "Every client’s letter carries the same confidentiality clause"); prologue-data.js:79 (Fennerby's C has no reciprocal half); coop-data.js:96 (the co-op's has "nor another client’s reach the co-op").
- **Problem:**
  - "May I use what I know from client A?" is a question about the practice's own duty to A, decided by A's letter. Reading its own copy of Fennerby's letter sends nothing to the co-op, so it is no leak. The walls govern flows to a client, not what the practice may consult about its own obligations.
  - Charging the co-op for it is billing B for A's confidentiality.
  - TRM's "the same clause" holds for the first half only.
- **Fix:**
  - Make drill 2 the practice's, unbilled (client `practice`, a practice store holding TRM and the practice's copy of each letter's C row), and allow `practice` drills in hvDrillBuild under a rule that their results are never sent.
  - Or keep it as built, and change TRM to "carries a confidentiality clause to the same effect".

### m-5. Declining is not playable, and Rowena's consent is unconditional even after her confidence has been broken (decision 4)
coop-data.js:332 ("…or I decline", one option); coop-story.js:276-277 (Ottilie always chooses consent); coop-story.js:301-302 (Rowena always consents, on every path). Declining is a right answer in the spec, the dojo and the summary's lesson, but no path takes it, and consent is taught as a formality that is always given. On the poor path Rowena receives a breach notice at 14:30 on Tuesday and consents to the same practice at 09:30 on Wednesday. **Fix:**
- Add a second right reply, "…I decline this one: an independent assessor can do it from your records", graded right, with its own short branch: T2 stays "not shown", and the assessment goes elsewhere.
- On any path with a Fennerby breach, Rowena declines ("Not this week, after Tuesday’s notice"). The practice then declines the co-op's request, and the summary says so.
- Carry the breach to slice 4's renewal.

### m-6. The consents cover one direction only, and the likely flow is the other one (CISO; slice 5's setup)
CNST and CNSF (coop-story.js:274-276 and :301-302) cover "nothing of Fennerby’s moves". The real dilemma comes if the co-op's assessment finds a product-level problem in Quaywick. The practice would then hold a co-op fact that is material to Fennerby's security: a duty to warn against confidentiality. That is exactly the slice 5 finale (a shared supplier compromised). **Fix:** have Ottilie's consent include "if the assessment finds a fault in the product itself (not in our setup), you may tell your other clients that use it, without naming us". Have Rowena's note say the same for Fennerby. It costs one clause each and teaches the shape slice 5 needs.

### m-7. The co-op's card is built with silent String.replace, and no test pins it
coop-story.js:29-31. If slice 1's card wording changes in a later fix pass, `.replace` silently does nothing, and the co-op's letter screen shows "Not Fennerby’s rule … not a town". tests/layout.js:856 renders the card, but no assertion reads its words. **Fix:** give HV_3144A_HTML a `(client)` parameter, or assert in tests/lighterage.js that HVC_3144A_HTML() contains "Not the co-op’s rule" and does not contain "Fennerby".

### m-8. Defects in the conflict loop: breach feedback, times and the timeline's "refused at once"
- coop-story.js:267 filters breaches at `'14:30'` only:
  - "refuse" then "name": the second reply (14:35) is a breach, but the player is never told.
  - "name" then "refuse": the breach message repeats after a refusal.
- Every reply after the second is stamped 14:35 (:263), and every consent note after the second 15:05 (:284).
- edition4-timeline.md:217 says asking to share Fennerby's findings is "refused at once by the wall, re-asked", but the code sends it to Rowena (:284).

**Fix:**
- Filter on the reply's own time, and stamp replies 14:30, 14:35, 14:40 and so on.
- Either refuse the "share" note before sending, or correct the timeline.

### m-9. Custody: the decisive ticket book has no copy or hash (slice 1's m-14 class)
coop-data.js:31 (TKT: "kept by Emrys in the control room"). It is one of drill 1's three decisive records, and its keeper is the person whose word is the trap. VGL and VGA have hashes and copies. **Fix:** "TKT: photographed by Emrys at 10:00, hash noted, a copy in the co-op’s store".

### m-10. Test adequacy: five slice-1 mutation anchors no longer exist, and the co-op's equivalents were not mutated (decision 12)
- **Evidence:** of the 80 slice-1 mutations (docs/design/ed4s1/fixmut/muts.json), these five match nothing in the current code and can no longer be applied:
  - "M-2 council metric fixed at 100";
  - "M-2 out-of-scope metric fixed at 0";
  - "M-2 register metric fixed at 100";
  - "invariant: register owners not checked" (the check was rewritten for per-client flags at ledger.js:415);
  - "clock: council outcome at 18:00".
- The 53 slice-2 mutations do not re-cover them. "scorecard: register counts owners only" is the only metric mutation near them.
- The shared code changed in ledger.js (162 lines changed: hvRequest and hvDue per client, hvLetterSigned and rows per client, the invariant's new rules), story.js (hvMetricsFor rewritten, hvIdle's week-2 branch first), town-story.js (hvQueryHook and hvDrill per client, the dojo's hand-off, the summary's menu) and town-data.js (ACC).
- **Slice-1 rules that could have regressed unseen:**
  - the council and out-of-scope metrics' earning;
  - the register invariant for Fennerby;
  - the council's outcome time;
  - Fennerby's over-hours screen after the per-client branch, including its refusal wording;
  - hvLetterSigned for Fennerby when given a client.
- **The co-op's own unmutated rules:**
  - its board, waste, letter and hours metrics fixed;
  - the vendor-path route;
  - Rowena's late-path line (M-8);
  - maint2 kept out of the series' suspicion file;
  - the appetite approved by Fennerby's council or the Compact.
- **Fix:**
  - Re-anchor the five and rerun all 80 slice-1 mutations on 93ef52c's code.
  - Add the co-op's equivalents, and one mutation per M-8 timing case.
  - Log the results under docs/design/ed4s2/mut/.

### m-11. Whether anyone outside the co-op is told is never asked (CISO; no legal claim needed)
An unapproved vendor session into a water plant's filter controller is the event a board asks about first: "who else needs to know?" (the insurer, the state agency, a federal partner). The game rightly makes no claim about what any law requires. But it never says the question exists or whose it is. **Fix:** one line in Ottilie's 11:40 decision or the board's round 2 rebuttal: "Whether anyone outside must or should be told is for the co-op’s lawyer and this board", plus a register note. This needs no fact, and therefore no fetch.

### m-12. A one-person practice promises a 1-hour call back, 24/7, to a water plant, with no cover named (fractional CISO)
coop-data.js:79 (the T1 sound wording); ledger.js:75 (`T1: {h: 1}`); Fennerby's 2-hour clause runs the same nights. The scenario is plausible. But the letter names no backup for the practitioner's absence, and no incident-response firm for when the call becomes an investigation. **Fix:** an optional row or a TRM sentence: "Cover: when the practice can’t answer, [a named IR retainer] answers the incident line" (game), or a note on the scorecard that T1 is a key-person risk.

### m-13. "Conflict of interest" names a confidentiality problem; a real conflict test is missing
coop-data.js:328-338 and :401-411. Assessing a product two clients both use is routine for a practice and not adverse to either. The real risks here are confidentiality (the wall) and "you can't unknow it". A conflict of interest in the professional sense is divided loyalty or a personal interest, for example the practice reselling or taking referral fees from Quaywick. **Fix:** keep the beat, but have the right reply also state "and I have no commercial tie to Quaywick". Add a dojo distractor about a reseller arrangement, so the term is taught in its real sense.

### m-14. The engine modal still has no dialog semantics, and the co-op's longest screens rely on it (accessibility; BACKLOG)
engine/engine.js:300-304 has no `role="dialog"`, `aria-modal` or focus move (on BACKLOG since slice 1's m-13). Slice 2 adds its two longest modals: the recall card (five quotations and two notes) and the board's resolution (the minute, the appetite table, the register table and a five-item list). The `table.sc` tables have no `<caption>` or `scope`. **Fix:** BACKLOG already holds the modal. Add `<caption>` to the register and ledger tables in coop-story.js:340 and :513.

Phone layout, by reading the code:
- The longest co-op option is 150 characters (letter C, sound). The register table has four short columns; the ledger table two.
- Nothing forces a width.
- tests/layout.js covers the co-op's letter editor, card, recall card, conflict, consent, vendor path, over-hours, register, two-client ledger, scorecards, resolution and summary at 360 px (per the build log; not re-run here).

---

## Nits
- **N-1.** coop-story.js:133: "On Sunday, Day 112, at 02:10, he saw a session". Emrys saw it on Monday at 07:30 (timeline :145, coop-data.js:182). Say "a session came in on Sunday, Day 112, at 02:10; Emrys saw it this morning".
- **N-2.** data.js:163-165: Dunstan, Ottilie and Rhian sit at the board table from Thursday 09:10 to 19:00 (slice 1's N-3 class). Gate them on a Thursday-evening step, as Fennerby's chamber is gated.
- **N-3.** CREDITS.md:328 lists "CNS-T, CNS-F". The code and timeline use CNST and CNSF.
- **N-4.** coop-data.js:428: round 2 asks about "Sunday’s session" in a Thursday scene, without "Day 112" (the timeline's guard at :151).
- **N-5.** ledger.js:277: the notice says "the practice’s note" when the leak was said to a board (round 3).
- **N-6.** coop-data.js:335: the "use" reply describes "a supplier account left enabled". Fennerby's record (town-data.js:131) shows the contractor's technician account, not the supplier's.
- **N-7.** Owner picks count both in routing (`owner-T1` and so on, coop-story.js:359) and in the register figure. The slice-1 design carries this, but it is double weight.
- **N-8.** REQ2's requirement draft (coop-story.js:190) has PRM-01's residents' records backed up by a service, but says nothing about where the copies sit, encryption or access. One phrase would carry F4's MFA tolerance into it.
- **N-9.** maint2 is not in the written question to Rillmark (coop-story.js:236). Asking "is maint2 yours?" stays inside the co-op's wall and keeps the thread open whatever the answer.

---

## The panel, each in its own voice

### A practising fractional CISO
- **What works.**
  - The co-op's letter is right in every row that matters: a director, the board above the appetite, the board's cap on hours, clocks with triggers, a scope that keeps me off the plant's controls, and a two-way wall.
  - The hours ledger now feels like my week: two clients, their clocks on the same days, and no borrowing.
  - The honest beat at 14:00 ("It isn’t yours to bring") is the best single line in the slice. Every practitioner has felt it.
- **What I'd fix first.**
  - M-6: with one other client, "unnamed" names them. I would ask Rowena before I said a word to Ottilie.
  - M-7: when I leak, I tell the owner, and I ask the recipient to delete it, in writing, the same day.
  - m-6: ask both owners now about a product-level finding, because that is the call I will actually have to make.
  - m-1: Fennerby's approved plan doesn't just stop, and I chase tm-backup's retirement.
- **Realism.** Six hours a week for a water co-op, with a 1-hour, 24/7 call-back, is a lot to promise alone (m-12). Twenty-eight hours to switch a gateway off is not what I would let a client do on my first day (M-1).

### The co-op's general manager (Ottilie Grisdale's chair)
- **The letter and the direction** are how I'd sign them. Emrys runs the plant; I direct the practice; the board decides above the appetite. The game never lets Emrys decide, and it is right.
- **But read our own G-2** (M-5). As written, until the board approves an appetite every plant risk is the board's. On Tuesday and Wednesday I decided two of them. I would want the delegation to say I may act at once to make the plant safer, and report it, or I would want to ring Dunstan.
- **On Monday** I would have had the gateway off at 09:30 if you had told me it cost nothing (M-1). Don't put the appetite in front of it.
- **The vendor's password** (M-2): if someone other than Rillmark's engineers might have it, change it. And give me the emergency path in writing (M-4). I will sign for it, as Town Hall's manager did.

### The co-op's board president (Dunstan Elcombe's chair)
- **Who decides** is right and clearly held. We approve our own appetite, not the Compact's and not Fennerby's council. We decline the always-on path and minute our acceptance of the gap, and the general manager signs for running it. Nothing is signed by the practice.
- **What I'd object to.**
  - Being told the controller "matched its backup" when only its logic was compared, and against a backup older than the vendor's own approved change (M-3). My first question is whether the water was safe on Sunday, and nobody answers it.
  - Accepting sessions without MFA for two weeks on a password nobody changed (M-2).
  - Nobody telling me whether we must tell anyone outside (m-11). I don't need the law from the practice, but I need to hear that it is our lawyer's question.
- **Round 3** is excellent: "I can’t name another client or bring its facts here, nor yours to them" is the answer I'd want from anyone we hire.

### A water-sector OT engineer
- **The case is realistic for a small rural system.** I have seen it many times:
  - a vendor's always-on gateway with a shared account;
  - no MFA, and logs of who and when but not what;
  - a direct rule to the PLCs;
  - a chief operator who says "six years, nothing happened".

  The fix order (off between windows, then EWS-only, then a replacement with MFA and recording) is what I'd do.
- **What's missing.**
  - The emergency path (M-4). A plant needs one at 03:00, and Town Hall's lesson made the business own it.
  - Set points in the compare, the alarm log and the historian for the session window, and an operator confirming the filters ran normally (M-3).
  - Supervised sessions as the interim control (M-2).
  - Segregation of duties: the person who approves the ticket also flips the switch and wants it always on (M-2).
- **Faithfulness.** The five quotations are exact (verified below). "EWS-01 only" is the co-op's version of "through the DMZ to the engineering workstation". A small plant with no DMZ is honest. One line saying the EWS is now the chokepoint, not a barrier (the vendor at EWS-01 can still program the PLCs), would help a CISO reader.

### An internal auditor
- **The trail is good.**
  - One decider per decision, with the practice signing none.
  - The `above` marking makes the invariant require the governing body.
  - The chief operator is never the decider of record.
  - Consents are in both files at their own times, every send is recorded with its words and records, and every breach is filed and told.
  - The 53-of-53 mutation check is real for the new rules.
- **Gaps.**
  - The delegation and the decisions disagree (M-5).
  - Ottilie's decision record names an account ten minutes before it was found (M-8).
  - The decisive ticket book has no copy or hash (m-9).
  - BRN is named in the timeline but never created (M-7).
  - Three graded choices carry nothing to a figure (m-3), and one figure counts a recommendation as a client decision (m-2).
  - Five slice-1 mutations can no longer be applied (m-10). Their controls are now untested by mutation.
  - The timing walk tests the recommended flags only, so a path-dependent line (Rowena's) passes it (M-8).

### A principal DFIR consultant
- **What I'd sign.**
  - The drills are record-led. "The log says what came through; the ticket book says what was approved; the contract says what needs a ticket" is the right frame.
  - The traps (the brochure, "they often do on a Sunday", "same product, same answer") are good.
  - "What happened inside the session: in no co-op record", and the alternative "someone who isn’t one of Rillmark’s engineers used its account" left open, are honest.
  - Ringing the vendor back on the contract's number is real anti-social-engineering practice.
  - Exporting and hashing before the change is right.
- **What I wouldn't sign.**
  - M-1: preserve, then contain, on Monday, not Tuesday at 11:42.
  - M-2: rotate the shared credential. The game itself says it doesn't know who used it.
  - M-3: logic and set points against a baseline that includes TK-311; the alarm log and historian for 02:10-02:45; the full 90 days of the gateway's log.
  - M-7: a misdirected disclosure is contained at the recipient, not only notified.
- **Depth.** With M-1 to M-3 fixed, drill 1 becomes a case a CISO and a DFIR reader would discuss. As built, it is a governance drill with a DFIR veneer.
- **The Quiet Thread.** maint2 is a well-placed plant: an orphaned local account on an OT gateway, disabled, with no conclusion. Keeping it in the co-op's file honours the wall. The series has a precedent for moving such an observation legitimately: Crossroads passed svc-print observations "to Ansel first; with his agreement, to … the suspicion-file team" (editions/crossroads/airport-story.js:424). The finale should use that consent route.

---

## Decisions for Ted: the panel's view
1. **Fennerby's account list names the product (Quaywick Remote).** Agree.
   - It does not break slice 1's timeline: ACC already existed at Day 107 10:00, and an export from a tool naming that tool is natural.
   - It leaks nothing: it is Fennerby's record, shown at Fennerby.
   - F1 ("whose remote-support tool it is, not yet known") is untouched (town-data.js:78; test 42).
   - Annotate the slice-1 section of the timeline (edition4-timeline.md:55, :106), which still describes ACC without the product.
2. **Drill 2 can't read Fennerby's letter.** Partly disagree (m-4). The walls govern what reaches a client, not what the practice may consult about its own duties. Reading Fennerby's C row to decide what not to tell the co-op sends nothing. As built it is acceptable, but it bills the co-op for the practice's question, and TRM's "the same clause" overstates it. Prefer a practice-owned, unbilled drill.
3. **Breaches recorded, not prevented; the owner told at once.**
   - Agree that a breach is earned as sent (LESSONS 12).
   - Disagree that the model is complete (M-7). Under the letters as written, no clause obliges any notice; the duty exists only in code.
   - Who must be told, and when:
     - the owner whose confidence was broken, the same day, in writing (what went, to a client of what kind, when, and what is being done), without naming the recipient unless its owner consents;
     - the recipient's owner, the same day, asked in writing to disregard and delete it and to confirm;
     - where a personal record was involved, the affected client's own lawyer decides on any further notice (no claim needed).
   - "The same minute" is mechanical: use "the same day".
4. **Disclose, then both owners' consent; declining not modelled.** Agree with disclosing without naming, then consent, as the default (dojo 2 and the summary teach it). Disagree with leaving declining out, and with scripting Rowena's consent on every path (m-5). Fix M-6 first: with one other client, "unnamed" identifies Fennerby.
5. **The chief operator approves tickets, but is never the decider of record.** Agree. It matches §6, and the invariant enforces it for both clients. Add a second pair of eyes on out-of-hours tickets (M-2).
6. **Decisions above an appetite marked `above`, the governing body required.** Agree. It closes LESSONS 9 for both clients. Extend it, or an `interim` flag, to the decisions made before the co-op's appetite exists (M-5).
7. **The register figure counts the review-date pick.** Agree. The spec says "owners and review dates", and the label now says so.
   - It re-scores a finished slice-1 game (67% → 75% on the poor path). Say so in the changelog shown to players, or keep slice 1's figure as it was and show the new one from Day 113.
   - Owner picks also count in routing (N-7).
8. **The Quiet Thread's maint2 kept in the co-op's file only.** Agree. It honours terms 4 of 4 ("a shared notes file is a wall with a hole in it"). It is not in the series' suspicion file (test 66), and it carries no conclusion. Plan the finale's link through each owner's consent (the Crossroads precedent above), not by the practice's own cross-client notes.
9. **No new real-world fact.** Agree that none is needed. One legal phrase on the card still over-reaches (M-9), and a "who outside must be told is for the lawyer" line needs no fact (m-11).
10. **The co-op's terms.** Agree:
    - 6 hours (the board's cap);
    - the board every other Thursday (46 … 102, 116, 130, 144, every one a Thursday);
    - review on Day 144, a Thursday after Day 143;
    - the replacement by Day 130, a Thursday;
    - $15k (game).

    T1 of 1 hour, 24/7, for a one-person practice wants named cover (m-12).
11. **"Keep exploring the next week" opens Day 113.** Agree. It sets cpStart only on that choice, the title screen leaves week 1's summary re-openable, and the label matches the non-graded-menu pattern.
12. **The mutation check covers the new rules only.** Disagree (m-10). Five slice-1 anchors no longer exist in the code, so those rules lost their mutation coverage when the shared code changed. Re-anchor, rerun the 80, and add the co-op's equivalents.

---

## Verified as correct
Pages fetched 2026-12-04 (UTC), each via WebSearch then WebFetch on the result link.

- **16 CFR 314.4(a)**, Cornell LII, https://www.law.cornell.edu/cfr/text/16/314.4. The card (prologue-data.js:101-109, reused through coop-story.js:29-31) matches word for word:
  - "Designate a qualified individual responsible for overseeing and implementing your information security program" / "and enforcing your information security program (for purposes of this part, “Qualified Individual”)." (curly marks, as LII shows them);
  - "The Qualified Individual may be employed by you, an affiliate, or a service provider.";
  - "To the extent the requirement in this paragraph (a) is met using a service provider or an affiliate, you shall:";
  - "Retain responsibility for compliance with this part;";
  - "Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and";
  - "Require the service provider or affiliate to maintain an information security program that protects you…".
- **16 CFR 314.2(h)**, Cornell LII, https://www.law.cornell.edu/cfr/text/16/314.2. Fetched only as the panel's evidence for M-9; the game should not cite it.
- **The Town Hall quotations.** Each of the five strings in HVC_RECALL (coop-data.js:355-359) occurs character for character in its named source file (grep -F: water-data.js for three, water-story.js for two) and in the Town Hall build. They come from the Field Manual's `vendorod` (water-data.js:505) and `zones` (:502), the benign vendor-session clue (:186), the lesson (water-story.js:461) and the rebuttal to Gil (:452). Each is used in the sense it had there; the gap is in application (M-4), not in quotation. tests/lighterage.js checks all five against editions/town-hall/ (test 41).
- **Hard rules.**
  - The only address is 198.51.100.40 (RFC 5737).
  - No domain, URL, e-mail or ATT&CK ID is in the co-op's files.
  - No pay or fee figure: $15k is a purchase limit (game).
  - No real organisation is named in the story.
  - The game notes and the README scope the walls as "a game model … not legal advice".
- **Name searches** (the panel's own, WebSearch, 2026-12-04). None found an organisation, product, game or person of the name:
  - "Tarnwick": only Tarnock, Tarns and Yarnwick, which are other places;
  - "Rillmark" with company, controls or software: only Rillsoft and Brillmark, different names;
  - "Quaywick" with remote, software or company: only Quaytech, different;
  - "Emrys Hollin" OR "Ottilie Grisdale" OR "Dunstan Elcombe" OR "Rhian Tavener": no such person.

  This agrees with CREDITS.md:330-334, including the Headrace drop.
- **Governance.**
  - One decider per decision, and the practice signs none (the invariant; test 67).
  - The chief operator is never the decider of record, and nor is Fennerby's Neve (ledger.js:403).
  - `gap` (above the appetite) is the board's, signed by its president; `gap-run` is Ottilie's (LESSONS 9).
  - The co-op's appetite is approved by its own board, not the Compact's or Fennerby's council.
  - Overage on the co-op's 6 is refused for Ottilie, the president alone, Emrys, Fennerby's council, the practice and a phoned approval; only the board, in writing, is accepted (test 38).
  - No borrowing either way between the two clients (test 13; the REQ2 "borrow" pick is refused).
- **Clocks and days.**
  - REQ2: Monday 08:30 → Wednesday 08:30 (2 working days).
  - REQC0: Monday 15:10 → Thursday 15:10 (3 working days).
  - REQC1: Tuesday 14:00 → Friday 14:00.
  - CALLC2: Wednesday 23:10 → Thursday 00:10 (1 hour), Ottilie told.
  - Each runs from its own trigger in the same days (test 37).
  - Weekdays by (n−1) mod 7: Days 46, 102, 116, 130 and 144 are Thursdays; 96 and 103 Fridays; 112 a Sunday; 113-117 Monday to Friday; 120 a Monday.
- **The walls.**
  - Every co-op drill builds from the co-op's store only, and "what Fennerby's records showed", a Fennerby person or a Fennerby record is refused at build (test 34).
  - Leaks in each direction are re-created and caught.
  - Breaches are filed and the owner told (tests 32-33, 56-57).
  - Personal records (MBR, PRM) never move, even with both consents (test 36).
  - Both consents are in both files at their own times (test 35); nothing moves on the recommended path.
  - No client's person speaks another client's names at any step of the recommended walk (test 29).
  - Rowena's lines know only "another client of yours, unnamed", from 09:30 Wednesday (story.js:217).
  - Practice-side views (the ledger, the summary, the scorecards) show both clients to the practice only, which is correct.
- **F1** stays open. Its text is unchanged ("whose remote-support tool it is, not yet known"); no co-op record says whose tool it is at Fennerby; the summary says "Still open on Fennerby’s F1" (test 42).
- **The Quiet Thread.** maint2 is recorded in the co-op's file only, with no conclusion and no link. It is not in the series' suspicion file (test 66).
- **Scoring.**
  - The co-op's letter goes through hvLetterGrade (only required rows earn, optional credit never cancels a penalty) and is corrected at signing, not re-graded.
  - Board rounds record the first answer as sent (coop-story.js:414).
  - All 17 figures differ between the poor and recommended paths (test 71). Poor co-op: letter 43%, routing 29%, hours 6.0, waste 0.5, register 75%, board 67%, 1 response-time and 1 confidentiality breach. Recommended: every figure at target.
- **Carry-over.** The earlier saves are byte-for-byte unchanged on both played paths (test 68). Town Hall, Crossroads and Charter tells are byte-identical to the baseline.
- **Teaching value.** The core rule (the client keeps the accountability; above the appetite the body decides; the operator runs but does not decide) is carried by:
  - the letter's B row;
  - drill 3 (two records decide it, and Emrys's "It's fine" is the trap);
  - the routing picks;
  - board rounds 1 and 3;
  - the minute;
  - the summary.

  Drill 3 is the clearest single lesson in the slice, provided M-5 is fixed so that the delegation it reads is consistent with the week's other decisions.

## Tests run (read-only)
- `node tests/lighterage.js`: exit 0, passed 65, failed 0 (141 s). The tests pin three behaviours that this review says should change:
  - REQC1 "answered 14:30" with the disclosure as written (M-6);
  - Rowena's consent on every path (m-5);
  - CMP "matched" (M-3).

  The outcome-timing walk follows the recommended flags only (M-8).
- `node tests/tells.js`: exit 0, no FAIL. The co-op passes every enforced check:
  - length both ends: longest 10 (chance 12.1), shortest 11 (10.6);
  - rank avoidance: 20 of 39 (floor 15.0); letter rows 11 of 20 (floor 7.0);
  - lone features: "ticket", "only" and "both" flagged `*`, not failing (M-10).
- `node tests/tells.js --report` lines 1-585, `node tools/lentell.js` lines 1-22 and `node tools/tells2.js` lines 1-23: identical to docs/design/ed4s2/base (cmp).

## Summary
**No blocker.**

**Ten majors:**
- M-1: containment of the vendor gateway delayed about 28 hours.
- M-2: the shared vendor credential is never rotated, and the board's gap has no compensating control.
- M-3: the board is told "matched its backup" from a logic-only compare against a stale baseline, with the alarm log, the historian and 60 of the gateway's 90 days unread.
- M-4: Town Hall's emergency path is dropped from the recommendation, the decisions, the minute and the night call.
- M-5: the board's delegation (G-2) contradicts the general manager's Tuesday and Wednesday decisions.
- M-6: "another client, unnamed" identifies Fennerby, because there is only one.
- M-7: breaches are notified but not contained, and no letter or term states the notice duty.
- M-8: lines and records before their time: Rowena on the held path, Neve's "by Friday, logged", maint2 decided before it was found, and the 08:00 call-back narration.
- M-9: "binds … not a co-op" is a categorical legal phrase.
- M-10: the word tells "both", "ticket", "only" and "operator", and lone "No" openers, are not enforced by the scanner.

**Fourteen minors and nine nits.** The real-world fact and the five recalled quotations are exact. The walls, the hours caps, the clocks, the decider routing and the per-client scorecards are sound and well tested.
