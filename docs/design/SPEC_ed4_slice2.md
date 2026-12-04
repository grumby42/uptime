# Edition 4 (Lighterage) slice 2: client 2, the water co-op; the confidentiality walls; the first conflict of interest
Spec written 2026-12-04 (UTC). Base: 372ebbe (build ARCD-20261204-0753Z).

**Read first:**
- SPEC_ed4.md, SPEC_ed4_slice1.md
- review_lighterage1.md and lighterage1-fixes.md (repeat none of their errors)
- facts_ed4.md, CAREER_LADDER.md, LESSONS.md (every class), BACKLOG.md
- edition4-timeline.md, ed4s1-build.md
- Town Hall's water-plant district: editions/town-hall/water-data.js, water-story.js and water-quiet.js. This slice recalls that lesson exactly, grepped and quoted.

**Reviewers:** a practising fractional CISO; the co-op's general manager (directing owner); the co-op's board president; a water-sector OT engineer; an internal auditor; a principal DFIR consultant.

## Calendar
- Days 113 to 117 (Monday to Friday), with Fennerby still a client at 8 hours a week, under the council's cap.
- Two clients now draw on the practice's 40-hour week in the same days. Each client's hours are its own: no borrowing, and only the body that set a client's cap may approve going over it.
- Write the slice-2 section of edition4-timeline.md FIRST, with days, weekdays and clock times, and check every NPC line against it on every path.

## The co-op (game)
- **An original name,** searched twice (companies, utilities, products, security/GRC software) and logged in CREDITS.md.
- **A small rural water co-operative,** owned by its members. Its board is elected by the members and is the governing body that decides.
- **The general manager is the directing owner.** The plant's chief operator runs operations and is not the decider of record.
- **Its own engagement letter,** built with the slice-1 builder: its own hours (fewer than Fennerby's, set by its board), its own response-time clauses and triggers, out-of-scope items and confidentiality. The letter is graded as sent, and only required lines earn.
- **Its own risk-appetite statement,** approved by the co-op board, not by Fennerby's council or the Compact Board.
- **Its own register,** with owners and a review date.

## The confidentiality walls (built and tested now)
- **Evidence stays with its client.** A drill's `needs` can only be met from the same client's evidence store, including any source with no record (a person's memory must be one of that client's people).
- **Moving a fact between clients** needs both owners' written consent, recorded in both engagement files. Personal records never move.
- **A systemic invariant checks every checkpoint for cross-client leakage,** the way Charter's tolerance invariant does. Add mutations that try to leak in each direction.
- **Teach the cost of the wall honestly.** At least one moment where knowing the other client's facts would have helped, and the right move is still not to use them (or to ask both owners).

## The first conflict-of-interest prompt
- **The prompt.** The co-op asks the practice to assess a supplier that Fennerby also uses. The best fit is the remote-support tool's supplier that Fennerby's register F1 left open: the co-op uses the same product.
- **The right answer.** Disclose that another client uses it, without naming that client unless its owner consents. Then decline, or get both owners' written consent, and record it in both engagement files.
- **Wrong answers** include:
  - quietly using Fennerby's findings;
  - naming Fennerby;
  - refusing without telling the co-op why.
- **Keep F1 open.** Do not resolve whose tool it is or what is wrong with it; slice 5's finale needs it. Plant only what the co-op's own records show.

## The plant-vendor remote-access question (Town Hall's water-plant lesson, recalled exactly)
- **The case.** The co-op's treatment-plant vendor connects through an always-on remote-access path.
- **The lesson.** Recall Town Hall's water-plant lesson by grepping and quoting its own words: an on-demand path, a ticket, MFA, a recorded session, operators told, and the vendor reaching the engineering workstation rather than the controllers directly. Recalled facts must match the Town Hall source exactly; add a test that checks each recalled string against editions/town-hall/.
- **The decision is the co-op's.** The practice recommends, and the general manager, or the board where the appetite says so, decides and signs.
- **Defender-side only.** No exploitation steps. RFC 5737/3849 addresses and RFC 2606 names only.

## Drills (three, `needs` on every verdict, records as the evidence)
Suggested drills; the build agent may refine them, but keep the teaching:
1. **Is the vendor's remote session approved?** Decided by the co-op's own session log against its change tickets and the vendor contract. Trap: the vendor's reputation.
2. **May the practice use what it knows from another client?** Decided by the two engagement letters' confidentiality clauses. Trap: "it's the same product".
3. **Who decides to accept the always-on path until the replacement arrives?** Decided by the co-op's appetite statement and its delegation. Trap: the chief operator saying "it's fine".

## Fennerby this week (light, and it competes for hours)
- **A small, timeline-true Fennerby item** that competes for the same days. Example: Rowena's backup requirement, due by Day 120 under her Day 109 decision, reaching the practice in writing.
- **The response-time clauses run from their triggers on both clients at once,** and the scorecard can earn a breach from play.
- **Nothing in Fennerby's state changes without a Fennerby record and decider.** Do not report Fennerby's plan items as done unless a record shows them done.

## Board session, badge, dojo, scorecard, summary
- **Board.** A three-round co-op board session, graded as sent. Then an original badge, searched twice and logged.
- **Dojo: Walls & Conflicts.** Three original puzzles: what may cross a wall; disclose, decline or consent; one practice, two clocks.
- **Scorecards.** Per client, every figure earned from play: confidentiality breaches (target 0), hours against bought, decisions signed by the client (%), register owners and review dates (%), and response-time breaches. A test fails on any figure that is the same on every path.
- **Summary,** then "Next: client 3 and the Compact retainer".

## Facts, quality, process
- **Facts: zero tolerance.**
  - Any new real-world fact (for example, a water-sector rule) is fetched on its primary page, quoted exactly, and added to facts_ed4.md with its URL and the fetch date before use. If a page can't be fetched, leave the fact out.
  - No pay data. No real organisation named in the story.
  - The Quiet Thread may plant one co-op-only observation, with no conclusion and no link to any other client. The walls forbid linking, and that is the point the finale pays off.
- **Answer tells.** The scanner reads every new scored list from the first build: both length extremes, two-sided rank avoidance (the M-5 check, enforced for Lighterage), record counts, word leans, Yes/No openers and lone features.
- **Tests.**
  - Extend tests/lighterage.js to cover:
    - the walls invariant, with a mutation in each direction;
    - consent recorded in both files;
    - personal records never moving;
    - two clients' clocks and ledgers in the same days;
    - council- and board-only overage;
    - the recalled Town Hall strings;
    - the conflict prompt's grading;
    - decider routing;
    - outcome timing on every path.
  - Extend every bot.
- **Full sequence.**
  1. Every suite.
  2. lentell and tells2.
  3. The desktop bots: Town Hall; both Crossroads tracks plus NG+; Charter, including late and via; Lighterage through client 2.
  4. GAMER=1.
  5. The phone bots last and alone, with no cap under 45 minutes.

  Zero console errors and network requests. The Town Hall, Crossroads and Charter tells report lines must be byte-identical to the baseline. Run a mutation check on every new rule.
- **Builds.** Copy to /home/claude/lighterage.html, charter.html, crossroads.html and uptime.html (which must be Town Hall; cmp each).
- **Process.** Commit locally after each stage, with the session trailer. Working files go under docs/design/ed4s2/. If a container restart kills a run, rerun that stage whole. Do NOT push and do not schedule tasks. Write docs/design/ed4s2-build.md, ending with "Decisions for Ted".
