# Lighterage (edition 4) slice 2 fix pass (review_lighterage2.md)
Fix agent, 2026-12-04 13:44 to 19:30 UTC (`date -u`). Reviewed build ARCD-20261204-1322Z at 93ef52c; review committed at e96ce54. Timeline first: b0c6db7 (13:53 UTC; edition4-timeline.md, "Slice 2 as fixed", and every superseded slice-2 line marked), before any game change. Facts: 436a686 (13:53). The game, the suites and the scanner: b36203d (14:30). Every finding below: finding → change → file → test. Working files and logs: docs/design/ed4s2/fixlogs/ (the sequence) and docs/design/ed4s2/fixmut/ (the mutation check).

The main session's decisions were followed as given (M-1 to M-10, decisions 2 and 12). Where a finding had more than one fix, the choice and the LESSONS class behind it are given with the finding, and gathered at the end.

## Major
- **M-1 (containment delayed 28 hours).** The always-on path is closed the morning it is reported. On Ottilie's 09:00 call (before any engagement, the practice's own time) the practice gives its **first advice**, graded (the first pick counts on a new figure; a wrong one is put right before the call ends): export the gateway's whole log and accounts first, hash noted, then switch VG-01 off between approved windows and change rl-support's password. A routing pick asks who decides it today (the board's president, under G-1). Emrys exports at 09:30 and photographs the ticket book; **Dunstan Elcombe decides at 09:40 (interim, under G-1)**; VG-01 off at 09:45, the password changed at 09:50 (CHGC1). Drill 1 on Tuesday reads the records and answers "approved?"; its response no longer carries the containment. → coop-data.js (HVC_FIRST, HVC_ROUTES.first, the drill), coop-story.js (cpCallTask, cpSignTask, cpInterim), ledger.js (HV_OUTCOMES gatewayOff 113 09:45). → Tests: "the co-op's documents decide" (unit); the recommended and poor played runs check `gateway-off` at Day 113 09:40, at or before 16:00, by the president under G-1, on both paths. Mutations: containment on Tuesday; the first advice not asked; not recorded.
- **M-2 (the shared credential; no compensating control).** `rotate-c` (Dunstan, G-1, Day 113 09:40): rl-support's password changed now, the new one given to Rillmark on the contract's number for each ticketed window, Rillmark to name in writing the engineers who hold it. The board's `gap` now carries the compensating measures: on demand under a ticket, the operators told, EWS-01 only, **each session watched live on EWS-01 by the operator on call and noted, the password changed after each window, Ottilie told of any ticket out of hours** (the second pair of eyes), and the emergency path. → coop-story.js. → Tests: the recommended run (rotate-c ≤ Day 114 11:45; `gap` names the supervised sessions); the poor run (rotate-c on that path too). Mutations: never rotated; the gap without supervision.
- **M-3 (the board told "matched its backup").** The board is told only what the evidence shows.
  - TKB: the filter controller's offline backup of logic **and set points**, taken by Emrys at 11:50 on Day 110 after TK-311's approved change. CMP (Monday 14:00): logic and set points against TKB: unchanged. Drill 1's path quotes Town Hall's own compare, exactly (water-data.js): "Mae confirms the filters run normally; Joss compares PLC-FLT-01’s logic and set points with the backup: unchanged".
  - ALM: the plant's alarm log and the historian's filter trends for Day 112 00:00 to 06:00 (no alarm; the filters in their normal bands): a **key query** in drill 1.
  - VGL: **all 90 days the gateway keeps** (from Day 23), and the drill says plainly what it cannot show: nothing older, nothing of what a session does.
  - Round 2's right answer: "By our records: one session, no ticket, to the filter controller. Its logic and set points match, and the filters ran normally. Beyond that, unknown". No text anywhere says "matched its backup".
  - → coop-data.js, coop-story.js (REQC0's first answer, the summary). → Tests: "what the board is told" (unit); the recall test checks the compare quote against editions/town-hall/ and in drill 1's path; the summary check. Mutations: the compare without set points; the 30-day export; the old round-2 answer; the plant's records not a key query.
- **M-4 (the emergency path dropped).** Carried, in Town Hall's own words, through every step:
  - the card adds water-story.js's sign-off, quoted exactly: "You sign for that path: it’s your risk, in writing, not mine." (six recalled strings now);
  - the recommendation (the right option and the note as sent): "an emergency path the operator on call opens, after checking the alarm on the plant’s own screens, owned by Ottilie in writing";
  - the decisions: `emergency-path` (Dunstan, G-1, Wednesday 11:15) and **`emergency-own` (Ottilie, 11:20: she owns it in writing, signed)**;
  - the board's minute and `gap`; `gap-run` ("the emergency path with them");
  - the night call: Emrys checks the plant's own screens first (no alarm, so no window); the right call back is "The operator on call’s screens first: no alarm, so no window. Ring Rillmark back on the contract’s number, log it, tell Ottilie now". The wrong "switch it on" now says "a ticket can follow in the morning".
  - → coop-data.js (HVC_RECALL, HVC_PATH, HVC_NIGHT), coop-story.js. → Tests: "the emergency path" (unit), the recall test (6 strings), the recommended run (the note as sent, `emergency-own`, the gap, the minute). Mutations: dropped from the recommendation; owned by nobody; the night without the screens; the minute without it; the recall's quote cut short.
- **M-5 (G-2 and the GM's decisions).** The review's option (b), with the documented power added to the co-op's records before the incident: **PBK, the board's policy book (Day 46): G-1, "Between meetings, a decision for the board that cannot wait is its president's, in writing, and is reported to the board at its next meeting"; G-3, the general manager's purchase limit.** G-2 is unchanged. Every decision on the plant before the appetite exists is Dunstan's, interim under G-1 (gateway-off, rotate-c on Monday; maint2-off on Tuesday; ews-rule, emergency-path on Wednesday), and the board's minute notes each (`interim-noted`). Ottilie decides what is hers: the letter, the question to Rillmark, the conflict route, the replacement (within G-3), the night call, and she owns the emergency path and runs the gap. Drill 3's rebuttal: "G-2: within the appetite she decides. Above it, and before one is approved, the board, or its president between meetings (G-1)"; a new good alternative: "It may be decided alone under G-1, today" (weighed: G-1 is for what cannot wait). The invariant (ledger.js): a `plant` decision before the appetite's approval must be the body's, or the president's under G-1, marked interim; and every interim decision must be in the next minute's notes. → Tests: "the co-op's documents decide" (re-created: the GM deciding, the president without G-1, a minute not noting it). Mutations: the GM decides; the rule off; not noted; the notes rule off; PBK missing.
- **M-6 ("another client, unnamed" names Fennerby).**
  - The right replies carry no Fennerby fact: **decline**, citing a conflict without describing it ("…and no tie to Quaywick, so I decline. An independent assessor can do it from your records"), or **ask first** ("There may be a conflict I can’t describe. I’ll ask another party’s written consent first, so I decline if it isn’t given"). "Another client of the practice uses Quaywick, unnamed" is now a wrong answer and a breach.
  - **Declining is playable and graded**: its own branch (Ottilie decides an independent assessor; REQC1 answered by the decline; register T2's note says so; the summary says the assessment goes elsewhere). The desktop and phone bots take it.
  - The ask path asks Rowena's written consent **to disclose**, honest that in a small practice it may be worked out; only after it, one fact moves (with both owners' written consent, in both files) and Ottilie is told.
  - **Rowena may refuse** (m-5 below).
  - The leak check is extended: each client has `facts`, statements derived from its store, found in a note's own words with no name (Fennerby: uses Quaywick; a contractor's account left enabled; the co-op: a water co-op; another client asking for an assessment). Fact tags carry the fact; a move covers one fact, not the whole record. A client's person speaking another client's fact is caught too.
  - Taught: drill 2's path and response, dojo 2 ("your only other client"; the wrong "with only two clients, they both stay anonymous"), the Field Manual and the summary.
  - → ledger.js (hvFactsIn, hvLeaksOf, hvMoveCovers, hvMove), coop-data.js, coop-story.js, data.js. → Tests: "leaks by inference" (untagged notes found by their words, both directions; a consented move covers that fact only); the grading test (both right replies carry no fact; "unnamed" a breach); the recommended run (ask, consent, one fact moved). Mutations: facts in words never found; "unnamed" graded right; declining not right; a move covering another fact.
- **M-7 (notified, not contained; no duty in writing).**
  - The duty is in writing: Fennerby's and the co-op's row C (sound wording) and the practice's terms (Day 106's fourth term, and TRM). Who is told and by when comes from them: the owner whose record or name went, in writing, the same day; the client it reached, asked in writing the same day to disregard and delete it (said to a board: the secretary asked to keep it out of the minute), and its confirmation recorded in its own file that day.
  - hvBreach: BRN in the affected client's store; the notice says "what the practice said to another client's governing body" when it was said to a board (N-5); the request to disregard; the confirmation (5 minutes later, game); each note 0.25 h of the practice's own time.
  - The invariant accepts a notice any time the same day, not the next; and requires the request, the confirmation and BRN.
  - → ledger.js, prologue-data.js, coop-data.js, story.js. → Tests: "breaches contained" (each part re-created missing; same day vs next day; the board's notice); the played poor path (two requests, Ottilie's and Rowena's confirmations; the board breach contained through Rhian). Mutations: no request; no confirmation; no BRN; the same-minute rule; the co-op's row C without the duty.
- **M-8 (lines and records before their time).**
  - Rowena's week-2 lines (hvRowenaWeek2): the draft "is with me" only once it is (Monday 17:00, or Friday's note on the held path); "I'm waiting… Wednesday at 08:30, by the letter", then "It was due on Wednesday at 08:30. I'm still waiting"; a breach notice once she has one; her Wednesday answer only if asked, as given.
  - Neve's week-2 line: "The restore log goes to Rowena, not to you: ask her for it in writing." Her week-1 line is a plan: "FIN-01 and PRM-01 to be restored by Friday, each in the log".
  - maint2 is found at 11:30 on Tuesday (Emrys reading VGA during drill 1) and disabled after, on its own decision (Dunstan, G-1, 11:40; CHGC2 11:45). Monday's decision and CHGC1 do not name it.
  - The 08:00 path: "He rang Rillmark back on the contract’s number at 23:30, on his own, as the emergency path says; you confirm it now."
  - The check catches each class: path-dependent outcomes are read from the state (hvOutcomeAt: req2Sent, breachToldF, consentF, refusedF, disclosedC, declinedC); a line naming a bare weekday about another week's outcome is caught ("restored by Friday" in week 2); a decision's own words, and a record's name, may name nothing found after it. The timing walk runs every path the played tests take: recommended (ask, consent), poor (held requirement, a breach, refusal), decline.
  - → story.js, coop-story.js, ledger.js. → Tests: the extended timing walk and "outcome timing (slice 2 fix pass, M-8)", which re-creates each class (Rowena held, Neve in week 2, a decision naming maint2 early, a record naming it early) and reads Rowena on every path. Mutations: one per case (Rowena held; Neve; maint2 early; the 08:00 narration), and each rule off (weekday drift, decisions' words, records' names, req2Sent fixed).
- **M-9 (a categorical legal phrase).** The card, both clients': "A comparison only. 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by what a business does (“engaging in an activity that is financial in nature”). This game makes no claim about what applies to [Fennerby | the co-op]." The narration before each card, GAME_NOTES, creditsFacts, the Field Manual, README and CREDITS say the same (Fennerby's "not a town" went too, by the main session's decision). 16 CFR 314.2(h)(1) was fetched on Cornell LII (2026-12-04 13:47 UTC, WebSearch then WebFetch) and logged in facts_ed4.md with its URL and date; only one segment is quoted. Every Lighterage source, README, CREDITS and docs/design were grepped for "not a co-op", "not a town", "binds", "is not a financial institution", "no law", "any law", "not covered", "does not apply". → Tests: the B-1 test now also fails on "not a co-op", "not a town", "not a financial institution" and "binds … not" in the sources, README and CREDITS, and requires both scoped narrations; the card test requires the 314.2 phrase. Mutations: "not a co-op" back; the card built by replacing Fennerby's.
- **M-10 (word tells the scanner did not enforce).** Every co-op list was rebalanced by moving words, never what an answer teaches; a few slice-1 options moved too (FS-01/FIN-01/PRM-01, "every", "only"). tests/tells.js now enforces for Lighterage:
  - G:ticket, G:both, G:only and G:operator in HV_EXTRA, held to the 35-65% band (n ≥ 3) per district and overall;
  - every EXTRA word (only, operator, every, now, compare, risk, owner, council …) at the 70% rule (n ≥ 5), per district, list type and overall;
  - any word at all, stem-matched, that sits only, or all but once, in right or in wrong answers (n ≥ 4, lean ≥ 70%) beyond chance (2.5 sd of the binomial on the population's share of right options);
  - the lone opener: no list's right answer may be its only option opening "Yes", "No" or "Nothing", and the lone opener is no better than chance either way.
  - The earlier editions are measured by the last two in --report only, printed before their rank-avoidance block, so their report lines 1-585, that block, lentell 1-22 and tells2 1-23 are byte-identical; what they flag is in BACKLOG.md.
  - → tests/tells.js; coop-data.js, town-data.js, prologue-data.js. → Mutations (run against tests/tells.js): a lone "No" right opener; "both", "operator", "resolution", "ticket" and "only" each planted back on one side; the length tell back.

## Minor
- **m-1.** Fennerby's committed week 2 includes Rowena's approved plan items, told not played on Thursday afternoon at the desk: p7 (suppliers from the town's contracts, 2 h) and p5 (the incident plan, a first draft, 2 h), each only if her plan approved it (6.0 of 8 on the recommended path). The weekly note asks for the restore log's entries and tm-backup's retirement record. → ledger.js (hvCommittedItems), coop-story.js (cpEveningTask, cpSummary). Tests: the recommended and poor runs' hours; the note's words. Mutations: plan items not committed; the note asks for nothing.
- **m-2.** The vendor-path pick is the practice's advice: it counts in the co-op's new "Your advice right first time" (with the first call and the night call), not as a routing. Test: the poor run's routing keys. Mutation: counted as a routing again.
- **m-3.** New figures: the co-op's "Conflict and walls right first time" (the reply, and the request to Rowena), and Fennerby's "Week 2: the requirement right first time" (when, what). The no-constant-figure test now covers 20 figures. Mutations: the reply not scored; the requirement not scored.
- **m-4 (and decision 2).** Drill 2 is the practice's own conflict check: client `practice`, its own store (TRM-P, LETF-C, LETC-C, QWP), on its own unbilled time, its result sent to no client (the invariant checks practice records sent, and a practice drill reading a client's store). It reads Fennerby's letter row C and the co-op's. TRM now says "a confidentiality clause to the same effect". The co-op's drill 1 is 1.5 h (the 90-day log, the plant's records), so its committed week stays 5.5 of 6. → ledger.js, town-story.js (hvQueryHook, hvDrill), coop-data.js. Tests: the practice drill built and caught when misused; the recommended Tuesday check. Mutations: billed to the co-op; reading the co-op's store.
- **m-5.** On any path with a breach of Fennerby's confidence before Wednesday 09:30, Rowena declines in writing (in both files, `hvConsentRefuse`), nothing moves, and the practice declines the co-op's request at 09:45, naming nobody. Declining is a right first reply (M-6). The breach is carried in the save for slice 4's renewal (the timeline notes it). Tests: refusals in both files (unit); the poor run. Mutations: she consents after a breach; a refusal filed once.
- **m-6.** Ottilie's consent (CNST) and Rowena's (CNSF) each allow a fault found in the product itself to be told to the other clients, the giver unnamed. Test: the recommended run reads Rowena's. Mutation: the clause dropped.
- **m-7.** The card is built from parameters (HV_3144A_CARD), and a test asserts the co-op's card says "the co-op" and no Fennerby word. Mutation: built by replacing again.
- **m-8.** Replies are stamped 14:30, 14:35, 14:40 …; breach feedback follows each reply's own record; asking to share Fennerby's findings is refused by the wall before it is sent. Tests: the poor run (14:35); the grading test (share refused). Mutation: every reply at 14:30.
- **m-9.** TKT photographed by Emrys at 09:30, hash noted, a copy in the co-op's store. Test and mutation.
- **m-10 (decision 12).** The stale slice-1 anchors were rebased onto the current code: the review's five, plus "approval: verbal approval accepted" (its anchor now occurs twice) and "B-1 the categorical claim back" (its sentence rewritten); fourteen slice-2 anchors the fix pass moved were rebased too. All 80 + 53 were rerun with 68 new ones. See "The mutation check".
- **m-11.** The board decides `outside`: its lawyer is asked whether anyone outside the co-op must or should be told of Sunday's session; register T1's note says so; round 2's rebuttal says it is for the lawyer and the board. No legal claim. Mutation: never asked.
- **m-12.** Chosen without a new name: the co-op's scorecard states the key-person risk (the 1-hour call back, day and night, rests on one practitioner, and the letter names no cover); the main session's rule that a new name needs two searches made a named IR retainer the heavier fix. Mutation: the note removed.
- **m-13.** The decline reply says there is no commercial tie to Quaywick; dojo 2's distractor ("you resell that supplier's licences") and its explanation teach a conflict of interest in its own sense. Mutation: "no tie" dropped.
- **m-14.** `<caption>` and `scope="col"` on the co-op's register, appetite, drills and ledger tables. The engine modal stays on BACKLOG. Mutation: captions removed (the recommended run counts them).

## Nits
- **N-1.** "A session came in … on Sunday, Day 112, at 02:10 … Emrys Hollin, who runs the plant, saw it this morning at 07:30."
- **N-2.** The board's table is occupied only from a Thursday-evening step (cpEvening, 18:30, after the afternoon at the desk). Test (unit) and mutation.
- **N-3.** CREDITS: CNST, CNSF.
- **N-4.** "Was Sunday’s session, on Day 112, an attack?" Test and mutation.
- **N-5.** The notice says "what the practice said to another client’s governing body" when it was. Test and mutation.
- **N-6.** The "use" reply describes "a contractor’s technician account left enabled".
- **N-7.** Register owner picks count only in the register figure, for both clients (slice 1's poor path routing now 20%, not 38%; the slice-1 test says so). Mutation: counted again.
- **N-8.** The requirement draft says where the copies sit: encrypted, held apart from the town's network, reachable only with MFA. Test and mutation.
- **N-9.** Ottilie's written question to Rillmark asks whether maint2 is theirs. Test and mutation. maint2 stays in the co-op's file only, linked to nothing (F1 and the Quiet Thread unchanged).

## Where a finding had more than one fix
- **M-1:** the containment on Monday's call, not at 15:10: the main session asked for the same day "as soon as it is seen", and the earliest the practice hears it is 09:00 (LESSONS 5).
- **M-5:** (b), the president under a documented G-1, not (a), an emergency power for the GM: it is the series' own chair-between-meetings pattern (LESSONS 11), it keeps G-2's text (which drill 3 reads) unchanged, and it keeps one decider per decision (LESSONS 8).
- **M-6:** both right replies (decline, or ask consent first), the main session's two options, with declining the bots' path and the ask path the suite's.
- **m-4:** the practice-owned, unbilled drill (decision 2), not only the TRM wording: billing the co-op for the practice's own duty to Fennerby is the class of LESSONS 12.
- **m-12:** the stated key-person note, not a named retainer: no new name (hard rule on names).
- **N-7:** fixed for both clients, so the two clients' figures mean the same (LESSONS 13).

## Facts and names
- One new real-world fact: 16 CFR 314.2(h)(1), one segment quoted, fetched and logged (facts_ed4.md, CREDITS.md).
- Two more Town Hall strings recalled, each grepped and checked by the suite.
- No new invented name (new record IDs and policy numbers are generic). No pay data. The only address is still 198.51.100.40 (RFC 5737). Defender side only.

## Results
Final build **ARCD-20261204-1929Z** (2026-12-04 19:29 UTC; it differs from the tested build ARCD-20261204-1430Z only in its stamp). Logs: docs/design/ed4s2/fixlogs/ (suites/, desktop/, phone/, build-final.log; scripts suites.sh, desktop.sh, phone.sh) and docs/design/ed4s2/fixmut/ (muts.py, muts.json, run.py, results-0/1.json; the first run in run1/).

### Stages 1 and 2: suites, lentell and tells2 (14:30 to 15:19 UTC)
- Every suite exits 0: frontdesk, mailroom, clerks, market, records, basement, server, water, council, quiet; crossroads; charter (171 of 171); **lighterage (76 of 76)**; layout, modalfit, highlight, doors, sprites, settings, **tells (no FAIL)**; highlight for Charter and Lighterage; doors for Crossroads, Charter and Lighterage.
- Byte-identical to docs/design/ed4s2/base (cmp): `tests/tells.js --report` lines 1-585 (Town Hall, Crossroads, Charter) and the earlier editions' rank-avoidance block; tools/lentell.js lines 1-22; tools/tells2.js lines 1-23.
- After the mutation check's first run, one assertion was added to tests/lighterage.js (below), and the Lighterage suite was rerun alone on the final tests at 16:44: 76 of 76, exit 0. No other suite reads that file.
- The new Lighterage report rows (lentell): hv-prologue longest 5 (chance 4.3), shortest 5; hv-town longest 7 (8.5), shortest 5 (7.0); hv-coop longest 12 (12.7), shortest 11 (10.8). Lone openers: no list's right answer is its only Yes/No/Nothing opener.

### Stage 3: the mutation check (docs/design/ed4s2/fixmut)
- 201 mutations, each run in a copy of the repo on two workers: tests/lighterage.js (with UPTIME_FAILFAST=1, which stops at the first failing check) after a Lighterage build, or tests/tells.js for the scanner's seven.
  - Slice 1's 80, eight rebased: the review's five ("M-2 council metric fixed at 100", "M-2 out-of-scope metric fixed at 0", "M-2 register metric fixed at 100", "invariant: register owners not checked", "clock: council outcome at 18:00"), plus "approval: verbal approval accepted" (its anchor occurred twice, so it could not be applied either), "invariant: lines' timing not checked" and "B-1 the categorical claim back" (both moved by this pass).
  - Slice 2's 53, fourteen rebased onto the moved code (the conflict loop, the consents, the board, maint2, the timing cases, the notice, moves, facts).
  - 68 new: one or more for every major (M-1 to M-10), the minors and nits that carry a rule, the co-op's equivalents of slice 1's metric and timing mutations, and one per M-8 timing case; seven plant a word tell back for the scanner.
- **First run (15:19 to 16:41): 200 of 201 caught.** The survivor, "conflict: the reply carries no record" (a reply sent without its fact tag), was still recorded as a breach, because the walls now find the fact in its words; the test now also checks that the reply as sent carries its tag. Kept in run1/.
- **Rerun whole on the final tests (16:44 to 18:05): 201 of 201 caught** (10 by a crash: a played run stalls or a page error). By group: slice 1 72 + 8 rebased; slice 2 39 + 14 rebased; fix pass 61 + 7 (scanner).

### Stages 4 and 5: desktop bots and GAMER=1 (18:05 to 18:24 UTC; all exit 0, errors [] and requests [])
| Bot | Time |
|---|---|
| Town Hall | 276 s |
| Crossroads manager, with New Game+ | 198 s |
| Crossroads DFIR, with New Game+ | 165 s |
| Charter | 147 s |
| Charter, CHSEND=late | 146 s |
| Charter, CHSEND=via | 146 s |
| Lighterage, through client 2 (the decline path) | 67 s |
| GAMER=1 | 11 s |

### Stage 6: phone bots, last and alone (18:25 to 19:29 UTC; no other bot running before; cap 45 minutes)
| Bot | Time |
|---|---|
| Town Hall | 1569 s |
| Crossroads manager | 765 s |
| Crossroads DFIR | 733 s |
| Charter | 548 s |
| Lighterage | 244 s |

All exit 0, with errors [], requests [] and no horizontal scroll. No container restart interrupted any stage.

### Builds and copies
`python3 tools/build.py` → ARCD-20261204-1929Z. Copied to /home/claude/lighterage.html, /home/claude/charter.html, /home/claude/crossroads.html and /home/claude/uptime.html (the Town Hall build); each cmp-identical to its editions/*/index.html (build-final.log). Town Hall, Crossroads and Charter: no source file changed; their builds differ from 93ef52c's only in the stamp.

## For Ted to decide
- **M-5:** the co-op's policy book now has G-1 (its president decides for the board between meetings what cannot wait, reported at the next meeting) and G-3 (the GM's $15k purchase limit), dated Day 46. All five plant decisions before Thursday's appetite are Dunstan's interim decisions; Ottilie decides nothing G-2 reserves. The alternative, an emergency power for the GM, was not taken.
- **M-1:** the practice gives its first advice on Monday's 09:00 call, before the letter is signed, on its own time. That is earlier than the review suggested (15:10), on the main session's "as soon as it is seen".
- **M-6 / m-5:** both right replies are taught; the bots take the decline path and the suite the ask path. On the ask path with Rowena's consent, one fact moves (that another client uses Quaywick Remote), with both written consents; she refuses after any breach of her confidence that week.
- **M-7:** each letter's row C now carries the notice duty; Fennerby's slice-1 letter wording changed with it (its sound row C is new text).
- **M-10:** the scanner enforces any-word leans and lone openers for Lighterage only. In the earlier editions the same checks flag words in most districts and a few lone right openers (report only, BACKLOG.md); fixing them would change those editions' content.
- **N-7:** the register's owner picks no longer count in routing, for Fennerby too, so slice 1's poor path now reads 20% routing (was 38%). A finished slice-1 game re-scores on load, as decision 7 already did; no changelog is shown to players.
- **m-12:** the key-person risk is stated on the co-op's scorecard; no named cover (it would need a new name).

