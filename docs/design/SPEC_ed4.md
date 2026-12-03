# Edition 4 (the fractional CISO / vCISO): edition spec
Spec written 2026-12-03 (UTC). Read CAREER_LADDER.md §4, §6 and §7a; facts_ed4.md (the only source for new real-world facts); LESSONS.md (every class, including the slice 4 and 5 reviews); SPEC_ed3*.md (all hard rules carry over); BACKLOG.md; charter-timeline.md (for recalled facts).

## Premise (game)
After the Compact Board's Day 95 minute, the player sets up a small fractional-CISO practice:
- **The Compact** keeps the player on a fractional retainer for continuity. Edda Thornquist stays its counterpart. Audra Finch, the town's CIO since Town Hall, is the CIO counterpart whose requests compete for the same budget (CAREER_LADDER §7a).
- **Three new invented clients** come from elsewhere in the county:
  - a neighbouring town;
  - a rural water co-op (where the Quiet Thread's interest in building and plant systems pays off);
  - a small private clinic group or a school, whichever the build agent finds cleaner.

All are original, and every name is searched twice for collisions (companies, products, franchises, security and GRC software).

## The core rule (the edition's lesson)
**Each client keeps the accountability. You advise and run the programme, and each client's named internal owner directs you.** This is modelled on the structure of 16 CFR 314.4(a), shown only as a labelled comparison card ("How a US rule for certain financial institutions frames a contracted security lead, comparison only").

Every engagement letter (GV.RR-02) names:
- the client's directing owner;
- the governing body that decides;
- the hours bought per week and the contracted response times;
- what is out of scope.

The player never signs a client's decision.

## Primitives (new)
1. **Hours ledger.** Each client buys a fixed number of hours a week. Every action costs hours and is logged against one client. Response-time clauses start at the clause's trigger (the Charter Suppliers lesson). Going over the hours bought needs that client's owner to approve in writing. You can't borrow hours from one client for another.
2. **Separate evidence stores (confidentiality walls).** A drill's `needs` can only be met from the same client's store. Evidence from client A never satisfies client B. Moving any fact between clients needs both owners' written consent, and personal records never cross at all. A systemic invariant test checks every checkpoint for cross-client leakage, the way Charter's tolerance invariant works.
3. **Conflict-of-interest prompts.** For example: client B asks you to assess a supplier that client A uses; client C wants a reference about client A. The right answer is to disclose, and to decline or get consent, recorded in the engagement file.
4. **Per-client scorecards** (CAREER_LADDER §4):
   - the CISO metrics, per client;
   - hours used against hours bought;
   - the share of client decisions signed by the client;
   - response-time breaches;
   - confidentiality breaches (target 0);
   - clients retained at renewal.

## Slices (one per review cycle)
1. **Scaffold, carry-over and the practice.**
   - The prologue (the practice and the engagement-letter builder).
   - The hours ledger.
   - Client 1, the neighbouring town: onboarding, a risk-appetite statement with its own owner and Board, its first register, and 3 drills.
2. **Client 2, the water co-op.**
   - Confidentiality walls built and tested.
   - The first conflict-of-interest prompt.
   - A plant-vendor remote-access question, which reuses Town Hall's Water Plant lesson, recalled exactly.
3. **Client 3, plus the Compact retainer.**
   - A triage week: competing emergencies, response-time clauses and the hours ledger under pressure.
   - Audra Finch's directive competes with Edda's.
4. **Reporting and renewal.**
   - A written report to each client's governing body (a comparison card for 314.4(i): "regularly and at least annually"), graded as sent on Charter's scale. Only required lines earn, and optional credit never cancels a penalty.
   - Renewals: the clients you keep.
5. **Finale: a shared IT-management supplier (an original RMM vendor) is compromised and hits several clients.**
   - Defender-side only: each client's own records, each client's own decider, and a separate response and notice for each client.
   - The Kaseya VSA guidance is retold in outline only (facts_ed4.md).
   - The Quiet Thread is seen across two clients (AA24-038A framing: the same patterns across many victims). It advances but is not resolved; the CIO edition resolves it.
   - Final badge, edition scorecard, credits, and "Next edition: coming later (the CIO edition)".

## Hard rules (carried)
- **Content:** defender-side only. RFC 2606/5737/3849 only. No pay data. No real organisation named in the story.
- **Facts:** zero tolerance, with URLs and dates in CREDITS.md. Recalled facts are grepped and quoted exactly. Write the timeline first (edition4-timeline.md).
- **Governance:** one decider per decision. A CISO's choice is recorded as a recommendation. Tolerances bind.
- **Answer tells:** checked at both length extremes, plus record counts and word leans, all in the scanner from the first build.
- **Outcome timing:** NPC lines know nothing before its time, on every send path.
- **Tests and process:**
  - Full sequence, with the phone bots last and alone.
  - Town Hall, Crossroads and Charter tables byte-identical.
  - Commit locally after each stage. Do not push and do not schedule tasks.
  - The independent review, then a fix pass, after every slice.
