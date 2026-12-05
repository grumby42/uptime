# Edition 4 (Lighterage) slice 4: reports and renewals
Spec written 2026-12-05 (UTC). Base: a52bb1b (build ARCD-20261205-0915Z).

**Read first:**
- SPEC_ed4.md and SPEC_ed4_slice1.md to SPEC_ed4_slice3.md
- review_lighterage1.md to review_lighterage3.md and all three fix logs (repeat none of their failure classes; slice 3's M-1 to M-7 especially: future-knowing narration, forced outcomes with false causes, carried items dropped, scoring hard-coded, per-list length tells, verdicts outrunning their log window, "contained" too early)
- facts_ed4.md, CAREER_LADDER.md (§4, §7a), LESSONS.md (every class), BACKLOG.md
- edition4-timeline.md, including "Slice 3 as fixed" and every commitment dated after Day 159
- charter-timeline.md and editions/charter/ (the Compact Board's reporting pattern: its Day 88 report and its quarterly Boards)
- ed4s3-build.md and lighterage3-fixes.md, including both "Decisions for Ted" lists

**Reviewers:**
- a practising fractional CISO;
- each client's governing-body chair (Fennerby's council, the co-op's board, the clinics' partners, the Compact Board);
- Edda Thornquist;
- a CIO (Audra Finch's seat);
- an internal auditor;
- a principal DFIR consultant;
- an executive reader (a CEO or board member who reads security reports but doesn't write them).

## Calendar
- **The reporting week is Days 246 to 250, Monday to Friday.** Day 246 is the Compact Board's quarterly meeting (timeline). The other bodies' meeting days that week are set on the timeline first, in their own cadences. Where a cadence was already recorded (Fennerby's council, the co-op's board, the partners), recall it by grepping, and invent nothing that contradicts it.
- **Between Day 160 and Day 245, dated commitments fall due:**
  - Day 162 (Fennerby's deferred tabletop);
  - Day 165 (the clinics' named logins; scan-svc's owner and schedule);
  - Day 186 (the clinics' register review; the co-op's T3 to T5);
  - Day 228 (Fennerby's register review);
  - every other date the slice-3 records name.
- **Their outcomes appear only as records,** each with its decider and date, at the moment the player first reads them. Choose each outcome deliberately and record why in the build log, as slice 3 did. At least one is imperfect, and at least one is plainly good.
- **scan-svc (the Quiet Thread) outcome.** Its Day 165 outcome is the clinics' own record. It may explain the account's owner but must NOT explain the 03:12 sign-in. The observation stays open, in the clinics' store only and unlinked, for slice 5.
- **Write the slice-4 section of edition4-timeline.md FIRST,** with days, weekdays and clock times. Check every NPC line, every narration line and every post entry against it on every path (the slice-3 M-1 class).

## Renewal terms (decide them on the timeline before any game text)
- **Check each engagement letter as built** (Fennerby, the co-op, the clinics, the Compact) for a term or renewal date.
  - Where a letter sets one, use it.
  - Where none was set, the renewal is the client's governing body deciding, at its meeting this week, whether to continue the engagement, change its hours, or end it. Record on the timeline that this is a body's decision, not a date in the letter.
- **Renewal is each client's decision, and earned from play.** It is decided by that client's body, from that client's own record of the engagement. That record includes:
  - response-time breaches;
  - confidentiality breaches (slice 3 kept a Fennerby breach in its file for this renewal; line 351 of the timeline);
  - hours against the cap;
  - decisions signed by the client;
  - the report itself.

  A poor path can lose a client, or keep it with conditions. The scorecard's "clients retained at renewal" figure must differ between paths.
- **The practice never lobbies across the wall.** No client's renewal case may use another client's facts, and no testimonial may come from one client to another without both owners' written consent.

## The written report (the slice's core)
- **One report per governing body,** built with the player (the report builder, a sibling of the letter builder), and graded as sent on Charter's report scale. Only required lines earn; weak lines cost; optional credit never cancels a penalty.
- **The 16 CFR 314.4(i) comparison card.** Spot-check (i), (i)(1) and (i)(2) again on Cornell LII before quoting them (WebSearch first; WebFetch refuses composed URLs). Quote them exactly from facts_ed4.md. Label it "comparison only", as slice 2's fixed label does, with no applicability claim for any client.
- **Required lines are derived from the client's own record,** never constant:
  - the programme's overall status against that client's appetite;
  - material matters, each with its decider and date: risk decisions made above appetite, service-provider arrangements (for example, the co-op's T2 and Quaywick Remote, as that client's record stands), test results, security events and the client's responses to them;
  - every response-time breach and confidentiality breach on that client's record, told plainly, with what changed;
  - hours used against the cap, and any overage with its written approval;
  - recommendations, each marked as the practice's recommendation for that body to decide.
- **Teach the hard parts of reporting:**
  - **Bad news first and plain.** Slice 3's REQC5 miss goes in the co-op's report as a miss, with its cause owned (the plan had no slack), not softened.
  - **No outcome claimed without its record** ("tested", "closed" and "contained" each need the record that shows it; the slice-1 M-3/M-4 and slice-3 M-6/M-7 class).
  - **An executive reader's needs.** The report is short, opens with decisions needed, and avoids jargon without losing precision. A wrong option can be accurate but unreadable.
  - **Nothing from another client.** The walls apply to reports; a report that mentions "another client" in a way that identifies it in a small practice is a breach (the slice-2 M-5 class).
- **The Compact Board's session (Day 246).** Three rounds, graded as sent. It reads the retainer's report, decides the items carried from Day 155 (cp-xfer, EX-02, EX-04, as the M155 minute carried them, recalled exactly), and decides the retainer's renewal and hours. This earns the Compact's held-back scorecard figures (slice-3 Decision 2): a register reading and a Board answered.
- **Audra Finch.** If the town engaged the practice under its own letter after Edda's Day 157 decision, model that only as the slice-3 records allow, and keep it a separate engagement with its own wall and conflict check. Otherwise Audra appears as the CIO reading the Compact's report as a member's officer. She can ask for more than the Board gave, and the right answer routes her to the Board.

## Drills (three, `needs` on every verdict, records as the evidence)
Suggested drills; the build agent may refine them, but keep the teaching:
1. **Can the report say "tested"?** Decided by the client's own test record against the claim's wording and window. Trap: a test that was scheduled but not run, or one that covered less than the claim.
2. **Does this belong in the report as material?** Decided by the client's appetite statement and its register. Trap: leaving out an above-appetite acceptance because it was "already approved".
3. **Who decides the renewal and the hours?** Decided by the letter and the body's own minute. Trap: the directing owner saying "we'll renew" before the body meets.

## Dojo, scorecards, summary
- **Dojo: Reporting & Renewal.** Three original puzzles: what makes a matter material; bad news first; who decides to keep you.
- **Scorecards.** Per client, every figure earned from play (a test fails on any constant figure across paths), including clients retained at renewal, plus the practice's own utilisation against capacity.
- **Summary,** then "Next: the finale".

## Carry and Decisions from slice 3
- **Keep slice 3's decisions as built unless Ted rules otherwise.** These include:
  - REQC5 late on every path;
  - the Compact's names including Audra;
  - Edda writing off the misdirected hours;
  - the Lighterage-only accessibility fix.

  If Ted's answers arrive before this build ends, apply them.
- **The engine modal accessibility item stays in BACKLOG** (a maintenance slice will apply it to all editions with byte-identical tells).
- **Key-person risk, F1 and Quaywick Remote stay open.** Slice 5 pays them off. A body's report may name them as open, with their owners.

## Facts, quality, process
Everything in SPEC_ed4_slice2.md's "Facts, quality, process" section carries over unchanged, with slice 3's additions:
- **The tells scanner for Lighterage,** checking:
  - both length extremes, per list (slice 3's M-5 rule);
  - the triage-family median rule, extended to the report and renewal lists;
  - two-sided rank avoidance;
  - record counts;
  - word leans (including "unsaid", "need not" and "whatever");
  - Yes/No/Nothing openers;
  - lone features.
- **The timing invariant** covers NPC lines, narration and post entries.
- **"Told" and "reported" are scored from content and timing, never hard-coded** (slice 3's M-4).
- **Every verdict's claimed period must be covered by its log's window** (slice 3's M-6).
- **Mutations:** a mutation for every new rule, plus a rerun of ALL earlier Lighterage mutations. If a run hits the 2-hour background limit, resume it and say so.
- **The full sequence,** with the phone bots last and alone and no cap under 45 minutes.
- **Byte-identical earlier-edition report lines.**
- **Copies:** cmp each copy, with uptime.html as Town Hall.
- **Commits** after each stage, with the trailer. No push and no scheduled tasks.

Working files go under docs/design/ed4s4/. Write docs/design/ed4s4-build.md, ending with "Decisions for Ted".
