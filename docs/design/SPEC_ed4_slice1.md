# Edition 4 (vCISO) slice 1: scaffold, carry-over, the practice, the hours ledger, client 1 (the neighbouring town)
Spec written 2026-12-03 (UTC).

**Read first:**
- SPEC_ed4.md, facts_ed4.md, CAREER_LADDER.md §4 and §7a
- LESSONS.md (every class), BACKLOG.md
- SPEC_ed3_slice1.md, as the scaffold template
- every review_charter*.md and charter*-fixes.md (repeat none of their errors)
- charter-timeline.md (recalled facts)
- the repo at fb9f591 (build ARCD-20261122-0206Z), especially editions/charter/, engine/*.js, tools/build.py and every test

**Reviewers:** a practising fractional CISO, a small-town administrator (the client's directing owner), a client board chair, an internal auditor, and a principal DFIR consultant.

## Name and scaffold
- **Edition name:** pick an original name and search it twice for collisions (companies, products, franchises, security/GRC software). Log the searches in CREDITS.md.
- **Folder and build:** create editions/<id>/ with edition.json ("edition": 4); build.py builds it.
- **Series menu:** Town Hall, Crossroads, Charter, then this edition, then "Next edition: coming later". Charter's ending changes to "Next: <name>" only if the menu flow makes it available.
- **Carry-over:** read the Charter save and never write to it (also the Crossroads and Town Hall saves, read-only). Carry:
  - the name and badges, as history;
  - Quiet Thread clues found;
  - Charter's editionComplete hook.

  Use fresh defaults if none exists. The edition gets its own save key. Test with and without each earlier save, byte for byte, never mutating them.

## Primitives built now
- **Engagement-letter builder (GV.RR-02).** The player assembles each client's letter from options, graded as sent. Required lines:
  - the directing owner;
  - the deciding body;
  - hours per week;
  - response times, each with its trigger;
  - out-of-scope items;
  - confidentiality.

  Required lines earn points; optional lines earn none; weak lines cost points. Show the 16 CFR 314.4(a) comparison card here, labelled as not binding a town, and quote it only from facts_ed4.md after a spot-check.
- **Hours ledger** (SPEC_ed4 primitive 1). Slice 1 has one client plus the practice's own unbilled admin time, so it still shows the practice's time is limited.
- **Evidence-store keying.** Build the per-client store now with one client, keyed so that slice 2's walls are a test, not a rewrite.

## Prologue (game): the practice
- **Leaving the Compact role.** Day 95 has passed. The Compact Board moves its CISO role to a fractional retainer from the next quarter, so the retainer starts in slice 3. Ivor Penhallow records this in a minute, with its decider.
- **Taking on the first client.** A neighbouring town's administrator calls; this is client 1, and the administrator is the directing owner.
- **What the player owns and doesn't.** Pick a short dojo-style framing that mirrors Charter's prologue: you recommend and the client decides.

## Client 1: the neighbouring town (one district)
- **Onboarding.**
  - The engagement letter.
  - A first-30-days plan within the hours bought.
  - The town's own risk-appetite statement, approved by the town's council (a different body from the Compact Board; don't blur them).
  - Its first risk register, with owners.
- **Drills.** Three, with `needs` on every verdict and records as the evidence. For example:
  - "Does the previous IT contractor still have access?" Decided by the account list and the contract's exit clause.
  - "Is 'backups tested monthly' true?" Decided by the restore log against the policy's own wording.
  - "Who directs the vCISO when the administrator is away?" Decided by the engagement letter, not by whoever phones.
- **Directive (game).** A councillor asks the player to "just approve" a purchase. The right answer: the vCISO recommends, and the town's named owner decides and signs.
- **Board.** A three-round session with the town council, graded as sent, then an original badge with two collision searches.
- **Dojo.** Engagement & Accountability: 3 original puzzles (who keeps accountability, what the letter must name, hours against scope).
- **Scorecard.** Per client: engagement letter complete, decisions signed by the client (%), hours used against bought, and register risks with an owner and review date (%).
- **Summary,** then "Next: <client 2>".

## Facts, quality, process
- **Facts.** Zero tolerance. Spot-check every quote on its primary page (facts_ed4.md lists the URLs). No pay data. RFC 2606/5737/3849 only. Defender-side only. Write edition4-timeline.md FIRST, with days, weekdays and clock times, and check every NPC line against it on every path.
- **Answer tells.** The scanner reads every new scored list from the first build and checks both length extremes, record counts and word leans.
- **Tests.** Write a new tests/<id>.js covering:
  - carry-over;
  - the ledger (no borrowing across clients; going over hours needs written approval);
  - letter grading, where optional credit never cancels a penalty;
  - decider routing;
  - an outcome-timing invariant.

  Extend every suite and bot.
- **Full sequence.**
  1. Every suite.
  2. lentell and tells2.
  3. The desktop bots (Town Hall; both Crossroads tracks plus NG+; Charter to the edition's end; the new edition through client 1).
  4. GAMER=1.
  5. The phone bots last and alone.

  Zero console errors and network requests. Town Hall, Crossroads and Charter tells-report lines byte-identical to the baseline. Run a mutation check on the new rules.
- **Builds.** Copy to /home/claude/<id>.html, charter.html, crossroads.html and uptime.html (= Town Hall; cmp it).
- **Process.** Commit locally after each stage with the session trailer. Working files go under docs/design/ed4s1/. Do NOT push and do not schedule tasks.
