# Edition 4 (Lighterage) slice 2 build log
Build agent, 2026-12-04 08:03 to 13:22 UTC (`date -u`). Spec: docs/design/SPEC_ed4_slice2.md. Base: f303938 (build ARCD-20261204-0753Z). Working files and logs: docs/design/ed4s2/ (base/, mut/, logs/).

## Stage 1: the timeline first (6fff9cd)
The slice-2 section of docs/design/edition4-timeline.md was written before any dialogue, option or code. It covers:
- Days 113 to 117 (Monday to Friday), with clock times;
- the co-op's people and deciders, its records and what they show;
- the walls' rules, the conflict prompt and the vendor path;
- Fennerby's light week, both ledgers, both clients' clauses, the scorecards and every outcome's time.

Names were candidates until they had been searched. After the build, a short "built as timed" note records the few timings settled in code.

## Stage 2: facts (fd89cbd)
- **No new real-world fact.** No water-sector rule is quoted or named.
- **16 CFR 314.4(a)** is shown again on the co-op's comparison card, labelled "not a co-op's rule". It was spot-checked on Cornell LII on 2026-12-04 (WebSearch, then WebFetch on the result link), and every segment matches the card word for word.
- **Town Hall's Water Plant lesson** is recalled as game text, grepped and quoted exactly. tests/lighterage.js checks each string against editions/town-hall/.
- Logged in facts_ed4.md and CREDITS.md.

## Stage 3: name searches (9dff0b3)
Each name was searched twice with WebSearch, and every UK trade-mark journal hit in the results was opened. All are logged in CREDITS.md.
- **Cleared:** Tarnwick (the co-op), Ottilie Grisdale, Dunstan Elcombe, Emrys Hollin, Rhian Tavener, Rillmark Controls, Quaywick (Quaywick Remote).
- **Dropped:** "Headrace", because Headrace Technologies, Inc. holds trade marks of that name.
- **The badge:** the Mooring Hitch Badge, searched twice and clear.

## Stage 4: the game (84c53e8)
New files: editions/lighterage/coop-data.js and coop-story.js. Changed: ledger.js, story.js, town-story.js, town-data.js, data.js and edition.json (slice 2).

**The co-op**
- A member-owned water co-operative. Its board, elected by the members, decides. Ottilie Grisdale, the general manager, directs the practice. Emrys Hollin, the chief operator, runs the plant and is never the decider of record.
- It has its own letter, built with the slice-1 builder and graded as sent: 6 hours a week, the board's cap; T1 is a call back within 1 hour; T2 is a written answer within 3 working days.
- It has its own appetite statement, approved by its board, and its own register (owners, review Day 144). Its own store holds 22 records; MBR is personal.
- Three drills, each with `needs`:
  - Sunday's vendor session: the session log, the ticket book and the contract §6; the trap is the vendor's reputation.
  - May the practice use what it knows elsewhere? Decided by the co-op's letter row C and the practice's terms, which say every client's letter carries the same clause; the trap is "same product, same answer".
  - Who decides the always-on path? Decided by the draft appetite and the board's delegation G-2; the trap is Emrys's "it's fine".

**The walls (ledger.js)**
- Every note the practice sends, and every answer said to a governing body, is recorded with its words and the records it carries.
- A note that names another client (its name, people or contractor), or that carries another client's record, is a leak. A leak in play is recorded as a breach in the affected client's file, and that owner is told in writing at the same minute, at the practice's own cost of 0.25 h. The notice names neither the other client nor its people.
- Consents and moves are recorded in both engagement files. Personal records never move.
- The invariant checks all of this at all ten checkpoints. It also checks that no client's person speaks another client's names.

**The conflict of interest**
- Ottilie's written request is to assess Quaywick, which Fennerby also uses. Fennerby's account list now names the product; this is the only slice-1 data change.
- Her request is answered as sent. Disclosing (another client, unnamed), then declining or getting both owners' written consent, is right.
- Naming Fennerby, or carrying its finding unnamed, is a breach. Refusing with no reason is weak.
- Ottilie consents in writing, and the practice asks Rowena without naming the co-op. Naming the co-op in that request is a breach of the co-op's confidence.
- Rowena consents in writing at 09:30 on Wednesday. Both consents are in both files. Nothing moves, and F1 stays open.

**The vendor path**
- The always-on gateway (VG-01) reached the controllers directly.
- The card recalls Town Hall's lesson in five exact quotations.
- Ottilie decides two things: the gateway is off between approved windows (Tuesday), and its rule reaches EWS-01 only, with a replacement by Day 130 (Wednesday).
- The board declines the always-on path. Above its appetite, it accepts the gap to Day 130 in its own minute, and Ottilie signs for running the interim measures.

**Two clocks**
- Fennerby's REQ2 (Rowena's backup requirement, due Day 115 08:30) runs in the same days as the co-op's REQC0, REQC1 and the incident line at 23:10 on Wednesday (T1, due 00:10).
- When the requirement goes, and when the call back happens, decide breaches earned from play.

**The rest of the week**
- The Walls & Conflicts terminals.
- The board's session, three rounds graded as sent; a round-3 answer that names Fennerby is a breach as said.
- The Mooring Hitch Badge. Its power: the ledger shows every client's open clocks, soonest first.
- The Lighterman's Hitch power is now live: before each co-op drill, it shows the spare hours.
- Two per-client scorecards (Fennerby 9 figures, the co-op 8). The summary ends "Next: client 3 and the Compact retainer".

**The Quiet Thread**
- One co-op-only observation: maint2, a local gateway account with no owner, disabled on Ottilie's decision.
- It is kept in the co-op's file only. It is not added to the series' suspicion file, and it carries no conclusion and no link.

## Stage 5: the tells scanner (1521639)
- tests/tells.js reads the co-op from its first build:
  - district hv-coop;
  - the co-op's people, deciders, vendor, product and record IDs as names and lone marks;
  - the co-op's letter rows in the rank checks with Fennerby's;
  - two new groups, G:coop and G:consent.
- The first scan found the right answer longest in 34 of 42 co-op lists. Every list was rebalanced to pass every check by moving words, never by changing what an answer teaches:
  - length at both ends: longest 10 (chance 12.1), shortest 11 (10.6);
  - two-sided rank avoidance: 20 of 39 at an extreme (floor 15.0); letter rows 11 of 20 (floor 7.0);
  - word and group bands, Yes/No openers (5 right of 45, 9 wrong of 113), punctuation (no semicolon in any co-op option), names and records, and lone features.
- A non-graded menu ("Keep exploring the next week") matches the skip pattern.
- The earlier editions' report lines, their rank-avoidance block, lentell 1-22 and tells2 1-23 are byte-identical to docs/design/ed4s2/base, which was taken before any game change.

## Stage 6: the suites (4758842)
**tests/lighterage.js: 65 checks.** Three slice-1 expectations moved, each for a stated reason:
- the week-1 summary no longer ends the edition;
- the register figure now counts the review date (67% → 75% on the poor path);
- the slice-1 "earned" check uses the slice-1 keys.

New checks:
- the walls, with a leak in each direction re-created by note, line, drill, fact and personal record;
- breaches recorded, filed and told;
- consents in both files, and moves in both files;
- personal records both ways;
- two clients' clocks and ledgers in the same days;
- board-only overage (Ottilie, the president alone, Emrys, the council, the practice and a phoned approval are all refused);
- decider routing (the chief operator never decides; above the appetite the body decides);
- the conflict prompt's grading;
- the five recalled Town Hall strings against editions/town-hall/;
- F1 kept open;
- timing and the walls at every step of both slices;
- both played paths carried to the week of Day 113.

On the poor path every leak is recorded and the invariant is clean at all ten checkpoints. Every one of the 17 scorecard figures differs between the paths:

| Path | Fennerby | The co-op |
|---|---|---|
| Poor | hours 4.0, waste 2.0, routing 33%, 2 response-time breaches, 2 confidentiality breaches | letter 43%, routing 29%, hours 6.0, waste 0.5, register 75%, board 67%, 1 response-time breach, 1 confidentiality breach |
| Recommended | every figure at target | every figure at target |

**Other suites:**
- The bot plays through client 2 (save/reload at the co-op) and checks both weeks' hours, routes, consents, no breach and ten clean audits.
- doors (6 links), sprites (6 doors; the co-op's 6 NPCs), settings (the gateway's tick) and layout (the co-op's letter editor, card, recall card, conflict, consent, vendor path, over-hours, register, two-client ledger, two scorecards, board resolution and summary, at 360 px portrait, landscape and desktop).

## Stage 7: mutation check (docs/design/ed4s2/mut)
- **First pass:** 52 mutations on two workers. 49 were caught. The 3 survivors were test gaps, each now closed:
  - a move missing from the sender's file (the mutation also only disabled half the check);
  - a reply's records dropped on the story's own sending path (the story now sends through `cpSendChosen`, which the grading test calls);
  - Rowena's consent not checked at the end of the recommended run.
- **Rerun whole on the final tests:** 53 mutations, **53 of 53 caught**, 5 of them by a crash. The first run is kept in run1/.

## Stage 8: the full sequence (logs in docs/design/ed4s2/logs; scripts suites.sh, desktop.sh, phone.sh)
**Suites.** All exit 0, between 11:11 and 11:57:
- frontdesk, mailroom, clerks, market, records, basement, server, water, council, quiet;
- crossroads; charter (171/171); lighterage (65/65);
- layout, modalfit, highlight, doors, sprites, settings, tells (no FAIL);
- highlight for Charter and Lighterage; doors for Crossroads, Charter and Lighterage.

The tells report lines 1-585, its earlier-edition rank-avoidance block, lentell 1-22 and tells2 1-23 are byte-identical to the baseline.

**Desktop bots.** All exit 0, with errors [] and requests []:

| Bot | Time |
|---|---|
| Town Hall | 273 s |
| Crossroads manager, with New Game+ | 204 s |
| Crossroads DFIR, with New Game+ | 172 s |
| Charter | 157 s |
| Charter, CHSEND=late | 155 s |
| Charter, CHSEND=via | 157 s |
| Lighterage, through client 2 | 62 s |
| GAMER=1 | 11 s |

**Phone bots, last and alone.** No other bot was running before they started; the cap is 45 minutes. All exit 0, with errors [], requests [] and no horizontal scroll:

| Bot | Time |
|---|---|
| Town Hall | 1581 s |
| Crossroads manager | 775 s |
| Crossroads DFIR | 751 s |
| Charter | 567 s |
| Lighterage | 233 s |

**Build and copies.** `python3 tools/build.py` gave **ARCD-20261204-1322Z** (2026-12-04 13:22 UTC). The copies at /home/claude/lighterage.html, charter.html, crossroads.html and uptime.html (Town Hall) are each cmp-identical to their build (logs/build-final.log).

## Decisions for Ted
1. **Fennerby's account list now names the remote-support product (Quaywick Remote).** Without a name, the co-op's supplier could not be "a supplier Fennerby also uses". Nothing else in slice 1 changed, and F1 ("whose remote-support tool it is, not yet known") is untouched.
2. **The two letters' confidentiality clauses.** The walls forbid a co-op drill from reading Fennerby's letter. So drill 2 is decided by the co-op's own row C plus the practice's terms, as the co-op holds them ("every client's letter carries the same clause").
3. **Breaches are recorded, not prevented.** A wrong first reply goes as sent; that is how the breach is earned from play. The invariant fails only on a leak that is not recorded, filed and told. Each notice costs 0.25 h of the practice's own time and names neither side's counterpart.
4. **The conflict route taken.** Disclose, then both owners' written consent. The assessment itself is scheduled for the co-op's next week, from its own records only, and nothing moves. Declining was not modelled as a separate path; it is named in the right reply ("or I decline").
5. **The chief operator approves maintenance tickets** (an operational step), but is never a risk owner or a decider of record. The invariant now enforces this for both clients (Emrys; Fennerby's Neve).
6. **Decisions above an appetite are marked `above`,** and the invariant requires the governing body as decider. This covers Fennerby's `carry` (slice 1) and the co-op's `gap`.
7. **The register figure counts the review-date pick too** (the spec's "owners and review dates"). Slice 1's poor path now reads 75%, not 67%.
8. **The Quiet Thread's observation** (maint2) stays in the co-op's file only, not in the series' suspicion file. Linking it to anything (Town Hall's svc-print included) would carry a co-op fact out of its store; that payoff is left to the finale.
9. **No new real-world fact.** No water-sector rule or advisory was fetched or used. The vendor-path lesson is the series' own Town Hall text.
10. **The co-op's terms:** 6 hours a week; T1 1 hour (a 24/7 plant); T2 3 working days; the board meets every other Thursday; register review Day 144; the replacement gateway by Day 130; Ottilie's purchase limit is $15k (game).
11. **The week-1 summary's first choice is now "Keep exploring the next week".** It opens Day 113 and matches the non-graded-menu pattern in tells.js.
12. **The mutation check covers the new rules only (53).** Slice 1's 80 were not rerun. The slice-1 tests were changed only in the three stated expectations, and both bots and the full suite pass.
