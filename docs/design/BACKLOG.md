# Backlog (recovered 2026-11-21)
- Town Hall Yes/No odd-one-out tell (5 of 6 lists) — S
- Crossroads "No:" rescan — M
- Town Hall lone-feature leans (report-only)
- Charter word leans: "without", "two", "used" (flagged, within pass rule)
- Bot repeatability with a fixed-step clock
- Finale map: a town desk; the reused trap pair (N2/N8)
- Dispatch map positions
- Verify the Chris Sanders credit before release
- Audra Finch (CAREER_LADDER §7a's CIO counterpart) — use in a later slice; Edda Thornquist is Charter's counterpart
- Rebuild charter-timeline.md (rebuild from editions/charter/ before slice 4 dialogue)
- Charter finale (from review_charter4 S-7, carried from slices 1 and 2): an owner's risk acceptance that breaks the Board's own tolerance (cp-xfer, against the privacy tolerance) stays with one owner until Day 155, while an exception that breaks a tolerance escalates to the chair within five working days (LESSONS 11). Decide in the finale spec: record the chair's endorsement of each tolerance-breaking acceptance (as 6.2a does for exceptions), or make the Board the decider of record at Day 155. The slice-4 fix pass only states it on the page ("before this Board at its Day 155 review"). Also: report the current residual and the target separately in the finale's report (A3 now names both readings).
  - **Decided in the finale build (2026-11-21; docs/design/charter5-build.md):** the Board is the decider of record for any owner's acceptance that breaks one of the Board's own tolerances (LESSONS 9: risk beyond the Board's own appetite is minuted as the Board's decision), and until its next minute the chair decides it within five working days of the signing (LESSONS 11's two-tier rule, as 6.2a does for exceptions). The Day 95 minute adopts the rule and decides the one open case (cp-xfer's return, Marit, Day 74, the privacy tolerance: carried to the Day 155 review, its interim measures kept); the invariant enforces it from that minute on (tests/charter.js re-creates the failure). The finale's end reports the register's residual today and the target on the Board's plan in separate columns. Done; for Ted to confirm.
- Rank avoidance, both ends (tests/tells.js --report, since the Lighterage slice-1 review M-5; report only for the earlier editions, whose content this check does not change): the right answer sits at a length extreme less often than chance - 2 sd in Charter's Budget (4 of 13, floor 4.3), Suppliers (5 of 19, floor 5.9) and Charter overall (60 of 138, floor 66.2). "Rule out the longest and the shortest" beats those populations. Town Hall overall (143 of 246, floor 141.0) and Crossroads overall (142 of 273, floor 138.4) pass narrowly. A Charter content task — M
- The engine's modal (engine/engine.js) has no role="dialog", aria-modal or focus move (from review_lighterage1 m-13; carried from the first edition; Lighterage's long letter editor relies on it) — S
- Finale (Charter slice 5) leftovers: NG+ for Charter not built (the series record carries finale/editionComplete/heavingLine as the hook for the next edition); T1221 not used (its own NICCS task page not fetched).

