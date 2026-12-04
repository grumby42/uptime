# Lighterage (edition 4) slice 1 fix pass (review_lighterage1.md)
Fix agent, 2026-12-04 02:24 to 07:53 UTC (`date -u`). Reviewed build ARCD-20261203-2329Z at dd1c1d9; review committed at 4884c79. Timeline first: 0aba99f (edition4-timeline.md, every "(fix pass)" line), before any game change. Every finding below: finding → change → file → test. Working files and logs: docs/design/ed4s1/fixlogs/ (the sequence) and docs/design/ed4s1/fixmut/ (the mutation check).

Decisions made by the main session were followed as given (B-1, M-1 to M-8, N-1). Where a finding had more than one fix, the choice and the LESSONS class behind it are given with the finding.

## Blocker
- **B-1 (a categorical legal claim).** The narration before the card no longer says "no US rule binds it to any of this". It now reads: "Rowena’s town is not a financial institution, and the rule on this card binds certain financial institutions, not a town; what any law requires of Fennerby is for the town’s attorney. But that one US rule frames a contracted security lead in a shape worth seeing." It makes no claim about state law (the town is fictional and has no named state). The whole edition, CREDITS, README and docs/design were grepped for "no US rule", "no law", "no rule binds", "no statute", "nothing binds", "binds it to", "not bound" and "any law". The only other hit, data.js's game note, was already scoped to the card; it now says "binds certain financial institutions, not a town … that is for the town’s attorney". README's card line was brought into line. CREDITS gets no Ohio citation (the panel's evidence only). → editions/lighterage/story.js (hvLetterTask), data.js (GAME_NOTES), README.md, CREDITS.md. → tests/lighterage.js: "no categorical legal claim (B-1)" reads every Lighterage source file and fails on any of those phrases, and requires the scoped sentence. Mutation "B-1 the categorical claim back" is caught.

## Major
- **M-1 (the council's cap).** The main session's decision: the council's resolution sets the 8 hours a week, so only the council can approve going over them, in writing. Neither the administrator nor an acting deputy can. This is the review's option (b).
  - Changes:
    - HV_CLIENTS gains `capBy` (Fennerby’s town council). hvApprove refuses anyone else, and anything not in writing.
    - The invariant reports any approval by anyone but the body that set the cap, or one not in writing.
    - The letter's sound H wording is now "Hours: 8 a week, the council’s cap, any over it by its resolution". The old sound wording, the administrator's written approval, is now a misplaced H wording, with the rebuttal that the council set the 8.
    - The practice's terms (2 of 4): "whoever set that client’s hours" decides more.
    - The plan's refusal: "More is the council’s to decide, not mine: it set the hours."
    - Wenna's ask: the right answer is "No: not in this client’s 8 this week. Extra hours are the council’s call". Her approving it is a wrong answer.
    - Dojo 3: the right answer is "2 now and 2 next week, unless whoever set the 8 adds more". "2 now, then 2 more with the administrator’s written approval first" is now a wrong answer.
    - Council round 3: "Out of this letter’s scope and its hours. Extra hours are this council’s to set, and then the letter changes".
    - The new over-hours screen (M-2) refuses the administrator's approval in her own words.
    - The Field Manual (hvledger, hvplan) and the terms' list say the same.
    - DLG is scoped: "she directs the practice; spending stays with me". Wenna directs the practice on Day 108 as the letter says, and approves no hours.
    - The "Decisions for Ted" entry in ed4s1-build.md and the timeline's ledger section were rewritten to match.
  - Files: ledger.js (HV_CLIENTS, hvApprove, hvAuditNow), prologue-data.js (H, terms), town-data.js (HV_HOURS_ASK, HV_DOJO, HV_COUNCIL_SPECS, HV_OVER, DLG), story.js, data.js.
  - Tests in tests/lighterage.js:
    - "ledger (M-1)": the administrator on Tuesday and Wednesday, Wenna acting, a councillor, the practice, and the council by phone are all refused; the council in writing is accepted.
    - The invariant test re-creates an approval by each of the administrator, Wenna, Bly, the practice and the mayor alone, and by the council not in writing; each is caught.
    - "the council’s cap (M-1)" checks the right answers on every surface, and that no answer letting the administrator approve is right.
    - The played poor path: asking the administrator at the over-hours screen is refused in her words.
  - Mutations caught: the owner may approve; whoever directs may approve; the invariant passes an owner's or an unwritten approval; the administrator's wording graded sound; dojo 3's right answer flipped; Rowena approving more than 32 in the plan.
- **M-2 (fixed numbers shown as earned).** Every scorecard figure is now earned from play.
  - **Query costs.** The timeline's per-query costs are built: a broad query costs 0.5 h more and a trap 0.25 h, logged against the drill's client and flagged as hours that decided nothing. This needed one engine hook, `onQuery` in engine/drill.js. It does nothing unless a drill spec defines it, so no other edition's play changes.
  - **The week's committed work** (HV_CLIENTS.fennerby.committed: nine items, 7.5 h) is reserved. Queries come only from the week's spare hours (hvSpare), so the committed work always fits. The council's session is now 1.0 h and the papers 0.5 h on Wednesday (m-5), which leaves 0.5 h of slack on the recommended path. The panel's CISO called a week with no slack "tight".
  - **The over-hours screen** ("Over what the week can spare") is reached in play by any query the week cannot spare. Its right answer is not to run the query. Asking the administrator is refused by her. Logging it on the practice's own time is refused. "Ask the council on Thursday, after" is wrong, because hours are approved before. The first pick is a routing pick (who decides more hours).
  - **REQ1's answers.** After each drill the player sends that answer now, or holds it (or phones it) for one note on Wednesday at 16:30. That note is past the 15:10 due time, so a held answer gives one breach, earned. The choice is final; its consequence is told when the note goes.
  - **The scorecard's eight rows:**
    - letter complete;
    - decisions routed to the client's decider (Wenna's ask no longer counted, m-6);
    - hours used against bought ("Best" shows "—", N-2);
    - hours on queries that decided nothing;
    - register owners named right first time (from `register.first`);
    - council answered right first time;
    - plan: out-of-scope items sent;
    - response-time breaches.
  - Files: ledger.js, town-story.js (hvQueryHook, hvAnswerAsk, townDesk), town-data.js (HV_OVER, HV_ANSWER_SEND), story.js (hvMetricsFor, EDITION_METRICS, editionScorecard), engine/drill.js.
  - Tests:
    - The poor path (played) reads letter 43%, routed 38%, hours 8.0, wasted 0.5, owners 67%, council 67%, out-of-scope 1, breaches 1. The recommended path reads 100%, 100%, 7.5, 0, 100%, 100%, 0, 0.
    - "scorecard earned from play (M-2)" fails if any of the eight figures is missing or the same on both paths.
    - The played run reaches the over-hours screen through two traps and a broad query.
  - Mutations caught: queries cost nothing; a query runs whatever the week can spare; committed work not reserved; waste not counted; each metric fixed (register, council, out-of-scope); held answers sent on time; the hours ask counted; the over-hours pick not recorded.
- **M-3 (the council told "no sign-in"; SIG unread).**
  - SIG is now exported at 10:00 with ACC: the directory's sign-in records and the remote-support tool's session log, 30 days, hash noted. It is a key source in drill 1, and the right verdict needs all three records (acc, con, sig), so the drill's budget rises to 4. The account list's last-sign-in values are labelled as the list's own fields.
  - The good alternatives now say "Not seen in the sign-in records (SIG, to 10:00)" and no longer "Ruled out".
  - Council round 2's right answer: "By the sign-in records, none after Day 90 but tm-backup’s nightly job from FS-01. Beyond that, not known".
  - The after-change export is kept as SIG2 (11:50).
  - Files: town-data.js (HV_STORES, drill access, round 2).
  - Tests: "DFIR (M-3, M-4)" checks that SIG is needed and shows tm-backup; that every council answer saying no one signed in names tm-backup's nightly job; and that no alternative says "Ruled out". Mutations caught: SIG not needed; the old council answer; "Ruled out" on a summary field.
- **M-4 (tm-backup's password; the remote-support tool).**
  - Rowena's 11:40 decisions are now two, both recorded with her as decider. `disable`: tm-admin and the support account off now. `rotate`: tm-backup's password changed now and the job's stored credential with it; the job moves to a town account and tm-backup is retired by Friday.
  - Neve makes the changes at 11:42 and 11:45, recorded as CHG.
  - Rowena asks Thackmoor for "a list of every credential and copy it held, and their deletion confirmed under section 9", no longer "its word". CON's §9 gains the deletion clause.
  - Whose remote-support tool it is, and who owns it, is asked and not resolved. It is planted for slice 5 in Rowena's 11:40 line, Neve's idle line, the drill's response, F1 ("whose remote-support tool it is, not yet known") and the summary ("Still open, on F1"). Nothing foreshadows beyond the question.
  - Defender-side only. The one address is still 203.0.113.24 (RFC 5737).
  - Files: town-story.js, town-data.js, story.js.
  - Tests: "DFIR (M-3, M-4)" (the rotation, the deletion wording, the tenant question, F1). The played run checks `rotate` at Day 107 11:40 by Rowena, and the summary checks the password change on record. Mutations caught: no rotation decision; the password left to Friday; the tenant question dropped.
- **M-5 (the sound wording never at a length extreme).**
  - The letter rows were rebalanced. The sound wording is now the longest in 3 rows (D, T1, E), the shortest in 3 (H, X, R) and in the middle in 4 (B, T2, C, A). Chance is 2.75 each.
  - tests/tells.js adds `rankAvoid`, a two-sided rank-avoidance check across a population: in single-answer lists of three or more options, the right answer must sit at a length extreme in at least chance − 2 sd of them. It is enforced for Lighterage: hv-prologue 9 of 14 (floor 4.0), hv-town 12 of 26 (9.0), overall 21 of 40 (15.4) and the letter's rows 6 of 10 (2.6).
  - Run on the reviewed build, the check fails: letter rows 0 of 9, prologue 2 of 13, overall 14 of 38.
  - For the earlier editions it is report-only, printed after every earlier --report line, so lines 1-585 are byte-identical. It flags Charter's Budget (4 of 13, floor 4.3), Suppliers (5 of 19, floor 5.9) and Charter overall (60 of 138, floor 66.2). As instructed, Charter was not changed; the finding is logged in BACKLOG.md.
  - The rewording tripped the scanner's other Lighterage checks (deciders as the lone mark, semicolons, the client, writing, you, record, absolute, because and decide groups, and the "nam", "under", "not" and "more" lone features). Every one was brought back in band by moving a word or mark, never by changing what an answer teaches.
- **M-6 (lines before their time; hand-tagged knowledge).**
  - Both fixes were made:
    - The practice's east door is locked until the letter is signed. Before the call it says "The east door: the drive out. No client to visit yet."; after the call, "Fennerby’s office: not your client until the letter is signed."
    - The unreachable Monday lines now know nothing: Rowena "Rowena Arkwell, administrator."; the mayor "Hilde Brennock, mayor. The council sits at 18:00.".
  - The hand tags are kept, and the check no longer depends on them. HV_SIGNS (ledger.js) gives each outcome the words that show a line knows it. hvSay records each line's text, and the invariant checks both tags and words at every checkpoint. The new outcomes are statementAsked (Day 106 15:10, Rowena's own request), rotated and papers.
  - Rowena's call lines now carry their own time (09:30) and `call1`.
  - tests/lighterage.js walks every step of the chain. It records which maps can be reached (doors locked or not), and checks the idle line of every person present at that step, reachable or not, by tags and by words. It also catches untagged lines whose words know the engagement, the statement or tm-backup's new password early.
  - Mutations caught: the door open on Monday; lines checked by tags only; Rowena's old Monday line; the mayor in the chamber all week (caught by the Wednesday check that the chamber is empty).
- **M-7 (the incident clock).**
  - T1 starts at a call to the incident line from any caller the letter names. The signed letter names them: Rowena, Wenna, Hugh and Neve. Whoever directs the practice that day is told (`told`).
  - T1's sound wording now reads "… within 2 hours of the town’s call to the practice’s incident line, from a caller on its list", and the signed letter shows the list.
  - T2 still needs a written request from whoever directs the practice. The Field Manual's hvdirects says both rules.
  - Files: ledger.js (hvRequest), prologue-data.js, data.js.
  - Tests: Neve's incident call at Day 107 23:30 starts T1, is due Day 108 01:30, and Rowena is told. Hugh's at 02:00 on Wednesday: Wenna is told. A councillor's starts no clock. Mutations caught: T1 only for the owner; T1 from anyone; the director not told.
- **M-8 (per-client state; the record-less source).**
  - All per-client state is under G.hv.c[client] (hvC): the letter, plan, appetite, register, council, directive, minute, delegation, drills, routes, needs, REQ answers and hours ask.
  - HV_DRILLS is keyed by client (HV_DRILLS.fennerby.access), and HV_REG by client. Routes carry their client, and are unique per client and key. hvSignedPct, hvBreaches and the metrics take the client. HV_DAYNAME became hvDayName (every day).
  - A source with no record must name a `person` of that client ("Neve’s memory" names Neve), or the drill is refused.
  - Each drill result records the store it read and the store it wrote to, and the invariant compares both with the client. It also checks every source and every route's client.
  - hvMove moves a fact between clients only with both owners' written consent, and never a personal record. PRM, PRM-01's residents' records, is marked `personal: true`.
  - A save from before the fix pass is moved into the per-client shape.
  - tests/modalcases.js reads a client-keyed drill set one level down. Flat sets (every earlier edition) are read as before.
  - Tests:
    - A stub second client with the same drill and route names: results, routes, needs and signed % stay apart, and no routing is dropped.
    - A drill result that read another client's store, one recorded under a key the client has no drill for, and another client's drill set placed under this client are all caught.
    - Refused at build: "what you remember from Fennerby", another client's person, another client's record.
    - Moves: personal, one consent or a phoned consent are refused; both written consents are accepted; a personal move is caught by the invariant.
    - The migration.
  - Mutations caught: the record-less source unchecked; read/wrote not compared; a drill under the wrong client; routes keyed by key alone (silently dropped); a personal record moving; one owner's consent enough; moves unchecked; the save not migrated.

## Minor
- **m-1.** Rowena's call says "resolved on Day 100". The timeline says the same. → story.js; timeline.
- **m-2.** The narration now reads "From Day 155 the Compact’s CISO role is a retainer, on terms its Board will set; you hope to hold it." → story.js.
- **m-3.** A delegation adds a director for its day, within its stated scope. On Day 108 Rowena and Wenna both direct, and each decision still has one decider (LESSONS 8). → ledger.js (hvDirectors, hvOnDuty). Tests: both start T2 on Wednesday, and only Rowena on Tuesday. Mutation "the delegation replaces the owner" is caught.
- **m-4.** Wenna's decisions are now logged: `defer-quote` (11:20) and `hours-108` (11:25), each decided and signed by her. → town-story.js. Test: the played run checks both, with times.
- **m-5.** The papers go out on Wednesday at 17:00. The 0.5 h "papers" entry is logged on Day 108 at 16:30, at the desk, and the objective says so. Wenna's lines and the timeline match. → town-story.js, story.js. Test: Thursday check (papers at 108 16:30).
- **m-6.** The scorecard now has "Council answered right first time" and "Plan: out-of-scope items sent". Wenna's hours ask is recorded on its own (`hoursAsk`), not as a client decision. Test: the poor path's routes have no `hours`.
- **m-7.** The hours ask has a "No:" distractor, and the right answer opens "No:" too, so neither is a lone opener. Dojo 3's distractors no longer both open "All 4 now". "Written approval" is now in wrong answers (the old H, dojo 3, the hours ask). "The Compact" is in two right answers (the appetite route, council round 1), and "Bly" in the directive's right answer. The scanner's band, lone-mark and lone-feature checks pass.
- **m-8.** Drill 3's two alternatives now read "Weighed: a delegation by phone wouldn’t count under the letter; the only written one names Wenna" and "Weighed: the council’s only resolution on it, Day 100, has the administrator direct".
- **m-9.** The register is read against the draft appetite: a column, plus a note on each line. F2 and F3 are above it. The council's resolution carries them to Day 137 with their owners running the interim measures (decision `carry`, the council's, signed by the mayor; LESSONS 9). The review allowed this to wait for slice 4; it was cheap now, and it closes LESSONS 9 for this slice.
- **m-10.** The letter has an optional row A for the practice's own access. Its sound wording is "one account per person at the practice, with MFA, none shared, closed at exit", and it earns nothing. Plan item p5 is "A one-page incident plan: contacts, and who may order a server off out of hours".
- **m-11.** In the timeline, Day 88 is now Thursday and Day 90 Saturday, and the ledger section was regenerated from the code. Test: a weekday check over every day the game names.
- **m-12.** The quote is "a one-year contract, $9,600 (game)", within the administrator's limit.
- **m-13.**
  - The nameplate's textarea has `aria-label="Name on the practice’s door"`.
  - The register shows each owner's full name.
  - The ledger tile's colour stays; its text says the same, and settings.js checks the tick.
  - The engine modal's missing role="dialog", aria-modal and focus move are carried from the first edition, so they went to BACKLOG.md and were not fixed here.
- **m-14.** RLOG and DASH were photographed or screenshotted at 13:55, hash noted, with a copy in the town's store. Drills 1 and 2 state the time base: "All times are Fennerby’s; Thackmoor’s letter (report) is as it states it."

## Nits
- **N-1.** The defined term is now in curly “ ”, as on LII (re-checked by WebFetch, 2026-12-04: U+201C, U+201D). This is in the card, the Field Manual and CREDITS. Test: the card and the Field Manual hold the exact sentence and no straight mark. Mutation caught.
- **N-2.** The hours row's "Best" shows "—". The cap is shown as "8", so the cell keeps to one line at 360 px. Test: the recommended run's scorecard.
- **N-3.**
  - Wenna's Thursday lines are in the past tense ("Rowena decided the quote at 09:00").
  - On Thursday evening she is in the chamber for the minute (`pollardc`), not at the counter.
  - The mayor is in the chamber only on Thursday evening.
  - Tests: Thursday check (Wenna in the chamber, not at the counter); Wednesday check (the chamber is empty).
- **N-4.** "unexplained notes" is now lower-case.
- **N-5.** The badge's power is now one the base game lacks: from the next client on, before each drill, the ledger shows that client's spare hours beside the query budget. The game notes say the same.
- **N-6.** The restore verdict says FS-01's own next test (Day 93) was missed too.
- **N-7.** The restore entries are on Days 9, 37 and 65 and the report is on Day 65, all Tuesdays. They were Sundays.
- **N-8.** "Fennerby’s invoice" is now "Fennerby’s hours statement". The game notes add "Fees are outside the game: no fee or pay figure is shown".

## Where a finding had more than one fix
- **M-1:** (b) the hard cap, by the main session's decision.
- **M-2, breaches:** the review allowed dropping the line or making it missable. It was made missable, to follow LESSONS 12 (score the advice as sent): the player chooses when each answer goes.
- **M-2, hours:** the per-query costs and the over-hours screen were built. Labelling the row "(fixed in this slice)" would have kept a fixed number on a scorecard.
- **M-6:** both the lock and the know-nothing lines, plus the word-derived check. This follows LESSONS 2: a line's own words decide what it knows.
- **m-9:** done now, not left to slice 4, because LESSONS 9 is a hard class.
- **m-13:** the full owner name, not "(was IT)".

## Facts and names
- One quote changed (N-1), spot-checked on its primary page (Cornell LII, 2026-12-04).
- No new real fact.
- No new invented name. CHG, SIG2 and PRM are generic record IDs, and "Test Owner" exists only in the tests.
- No pay data.
- The only address is 203.0.113.24.

## Results
Final build **ARCD-20261204-0753Z** (2026-12-04 07:53 UTC). Logs are in docs/design/ed4s1/fixlogs/ (suites/, desktop/, phone/, build-final.log) and docs/design/ed4s1/fixmut/. The scripts are suites.sh, desktop.sh and phone.sh in fixlogs/, and run.py and muts.py in fixmut/.

### Runs stopped and rerun whole
- The first suites run (02:54) stopped with a Charter crash at its save-and-reload step ("no option /^Continue$/"). charter.js then passed alone (171 of 171), so the crash was a load flake. That run also showed a layout wrap.
- The second run (03:21) showed the layout wrap again: "7.5 of 8" in the summary's ledger table at 360 px. The new row's long label squeezed the number column. The cap is now shown as "8", and the row's label is "Wasted on queries".
- Each time, the stage was rerun from the top. The third run (03:51 to 04:31) is the one logged.

### Stage A: suites and tools
- Every suite exits 0:
  - Town Hall: frontdesk, mailroom, clerks, market, records, basement, server, water, council, quiet;
  - crossroads; charter (171 of 171); lighterage (44 of 44);
  - layout, modalfit, highlight, doors, sprites, settings, tells (no FAIL);
  - highlight and doors for Charter and Lighterage, and doors for Crossroads.
- tests/lighterage.js changed after this stage (the two mutation gaps below). It was rerun on its own: 44 of 44, exit 0.
- Byte-identical to the baseline (docs/design/ed4s1/base), compared with cmp:
  - tools/lentell.js lines 1-22;
  - tools/tells2.js lines 1-23;
  - `tests/tells.js --report` lines 1-585 (Town Hall, Crossroads, Charter).
- The new Lighterage rows:
  - lentell: hv-prologue longest 5 (chance 4.3), shortest 5 (4.3); hv-town longest 7 (8.5), shortest 5 (7.0).
  - Rank avoidance, both ends: prologue 9 of 14, town 12 of 26, letter rows 6 of 10.

### Stage B: mutation check (docs/design/ed4s1/fixmut)
- 80 mutations, each run against tests/lighterage.js in a copy of the repo, on three workers:
  - the build's 39, re-anchored to the new code;
  - 41 new ones, covering: the council-only overage (7), scorecard earning (10), the clock trigger and m-3 (4), the walls and per-client state (8), outcome timing (4), DFIR (6), B-1 and N-1.
- First run: 78 caught. Two survived, and both were gaps in the tests:
  - Rowena's old Monday line, unreachable behind the locked door. The walk now checks every person present at every step, not only those who can be reached.
  - A drill recorded under the wrong client. A new test places one client's drill set under another client.
- The whole check was rerun on the final tests: **80 of 80 caught**. Three were caught by a crash: the played run stalls waiting for a refusal that never comes, and the migration test fails. The first run's results are kept in run1/.

### Stage C: desktop bots (all exit 0, errors [], requests [])
| Bot | Time |
|---|---|
| Town Hall | 274 s |
| Crossroads manager, to the ending and New Game+ | 196 s |
| Crossroads DFIR, to the ending and New Game+ | 169 s |
| Charter | 150 s |
| Charter, CHSEND=late | 153 s |
| Charter, CHSEND=via | 158 s |
| Lighterage, through client 1 to the summary | 23 s |
| GAMER=1 | 10 s |

The Lighterage bot ends with: 7.5 of 8 hours, no wasted query, 7 routes all right first time, REQ1's answers all sent when ready, no approval of extra hours, every metric at target, and the invariant clean at all five checkpoints.

### Stage D: phone bots, last and alone (0 other bots before; the cap is 45 minutes)
| Bot | Time |
|---|---|
| Town Hall | 1553 s |
| Crossroads manager, with New Game+ | 772 s |
| Crossroads DFIR, with New Game+ | 748 s |
| Charter | 558 s |
| Lighterage | 114 s |

All exit 0, with errors [], requests [] and no horizontal scroll.

### Builds and copies
`python3 tools/build.py` → ARCD-20261204-0753Z. Copied to /home/claude/lighterage.html, /home/claude/charter.html, /home/claude/crossroads.html and /home/claude/uptime.html (the Town Hall build). Each is cmp-identical to its editions/*/index.html.

## For Ted to decide
- **M-1:** the council alone approves hours over its 8, by resolution, in writing. The administrator cannot, and neither can Wenna acting for her. Wenna's delegation is scoped to directing the practice. The other option, (a), was an administrator's allowance of up to 2 hours a week; it was not taken.
- **M-2:** the recommended week is now 7.5 of 8 hours, leaving 0.5 for queries. The council's session is 1.0 h, and its papers 0.5 h on Wednesday. A query the week cannot spare is not run. No path in slice 1 needs the council to approve more; the rule is tested directly.
- **M-2, response times:** REQ1's answers can be held, and then go late. Holding an answer is the only way to earn a breach in slice 1.
- **M-4:** whose remote-support tool it is stays open on F1 for slice 5, and nothing more is said about it.
- **M-5:** the two-sided rank-avoidance check flags Charter's Budget, Suppliers and Charter overall, in the report only. It is logged in BACKLOG.md as a Charter content task; Charter was not changed.
- **m-9:** F2 and F3 are carried above the appetite by the council's own decision, to Day 137.
- **The engine:** engine/drill.js gains an inert `onQuery` hook, used only by Lighterage. Every earlier edition's bots and suites pass unchanged.
