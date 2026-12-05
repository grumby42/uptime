/* ============================================================
   UPTIME · editions/lighterage/compact-data.js
   The Compact retainer and the triage week (slice 3, Days 155 to 159): the
   Compact Board's minute of Day 155 (the retainer's terms: 10 hours a week,
   set by the Board; Edda Thornquist directs), the Compact's own store, its
   retainer letter's rows (the slice-1 builder), Monday's post (the records
   of Days 118 to 154 in Fennerby's and the co-op's drawers, each with its
   decider and its date), Fennerby's and the co-op's records of this week,
   the drill on Fennerby's mailbox and the co-op's reading of its new
   gateway, the triage (the practice's own order, the note to Ottilie,
   Audra Finch's call, Fennerby's week after the incident, Edda's reading)
   and the Triage & Directing Owners terminals.
   One decider per decision: the Compact Board decides its appetite, any risk
   above it and alone can approve hours over its 10; Edda directs the
   practice under the retainer; each member's own leadership decides for that
   member (recalled from Charter); Audra Finch is the town's CIO, a member's
   officer, not the retainer's director; the practice recommends, orders its
   own time, and signs nothing.
   Every person, record, account, time, count and hour is invented (game).
   Addresses: RFC 5737 only (192.0.2.77). Timeline:
   docs/design/edition4-timeline.md (slice 3).
   ============================================================ */
'use strict';

/* ---------- Recalled from earlier editions, quoted exactly (tests/lighterage.js checks each against its source) ---------- */
const PX_RECALL = [
  {ed: 'charter', file: 'story.js', where: 'Charter, the remit', text: 'Each member’s own leadership decides for that member. The Compact coordinates; it doesn’t command.'},
  {ed: 'crossroads', file: 'story.js', where: 'Crossroads, the Mayor’s offer', text: 'One incident response programme for all of them: the town, the Public Library, the School District, the Community Clinic, Fire & EMS Dispatch and the Regional Airport.'},
  {ed: 'crossroads', file: 'story.js', where: 'Crossroads, the on-call queue', text: 'The on-call queue: the Compact’s leads work it, and anything that needs you reaches you by phone.'},
  {ed: 'town-hall', file: 'council-story.js', where: 'Town Hall, Council Chambers', text: 'Audra runs IT delivery; security is one input among her costs and uptime. The council decides what risk the town accepts.'},
  {ed: 'town-hall', file: 'basement-story.js', where: 'Town Hall, the Basement', text: 'Audra Finch, CIO.'}];
const PX_RECALL_HTML = () => '<div class="fm"><p><b>From the series’ own records</b> (recalled, quoted exactly; game text)</p>' +
  PX_RECALL.map(r => '<p>“' + esc(r.text) + '”</p><p class="small">' + esc(r.where) + '</p>').join('') +
  '<p class="small">So (game): the town is one of the Compact’s six members, and so is a Community Clinic (not your clinic client). Audra Finch is the town’s CIO. Under the retainer, Edda directs the practice and the Compact Board decides; the town’s own leadership decides for the town.</p></div>';

/* ---------- The Compact Board's minute of Day 155 (written first on the timeline) ---------- */
const PX_M155 = 'The Compact Board decides: from today the Compact’s CISO role is a fractional retainer held by your practice. Its hours: up to 10 a week, set by this Board; more only by this Board’s decision, in writing. It is directed by Edda Thornquist, shared-services director, or by whom she names in writing for a given day. This Board decides its appetite and any risk above it; each member’s own leadership decides for that member. The retainer’s response times and its scope are as its letter sets them; Edda signs the letter on this Board’s behalf. The registers Edda has kept acting since Day 102 pass to the retainer’s holder through her; a first written reading of every open line against this Board’s tolerances is due to her in the retainer’s first week. On the items carried to this review: staff records join the privacy appetite, at Low; cp-xfer’s acceptance, which breaks the privacy tolerance, is carried to Day 246, its interim measures kept, Marit Quellan signing for running them; EX-02 and EX-04, which expire today, are renewed to Day 246, their controls to be read again, Edda Thornquist (EX-02) and Marit Quellan (EX-04) signing for running them. Every other line reviewed today keeps its owner and its dates. Decided by this Board. The next quarterly meeting is Day 246.';
// Slice 3 fix pass (M-3): Charter's carried items, as its records left them (editions/charter/: finale-story.js "carried to its
// Day 155 review, its interim measures kept"; suppliers-story.js "Both go to the Board’s Day 155 review"; report-data.js C1 and
// C2), and what M155 decided on each. Shown at Edda's hand-over (from CRR and EXR); the reading sends a status for each, as sent.
const PX_CARRIED = [
  {id: 'CP-XFER', reg: 'CRR', name: 'cp-xfer back on CP-XFER-01 without MFA (an acceptance)', owner: 'Marit Quellan', since: 'Day 74', was: 'breaks the privacy tolerance; the Board’s Day 95 minute carried it to its Day 155 review, its interim measures kept',
   now: 'carried to Day 246, its interim measures kept; Marit Quellan signs for running them (the Board, 10:40)',
   opts: [{label: 'Above the privacy tolerance, accepted to Day 246 at the review, Marit Quellan running its interim measures', good: true},
          {label: 'Within the privacy tolerance now: key-only sign-in from one documented range has held on every session from Day 74', why: 'Key-only sign-in from one range keeps the logging half, not MFA: above the tolerance, as Charter measured it on Day 74. The Board carried it today.'},
          {label: 'Closed on Day 95, when the Board took the decision from Marit Quellan and minuted it for itself', why: 'Day 95 carried it to this review; today the Board carried it to Day 246. Open, not closed.'}]},
  {id: 'STAFF', reg: 'CRR', name: 'Staff records and the privacy appetite', owner: 'the Compact Board', since: 'Day 74', was: 'left out of the privacy appetite’s list; for the Board to decide at Day 155',
   now: 'staff records join the privacy appetite, at Low (the Board, 10:40)',
   opts: [{label: 'In the privacy appetite at Low from Monday’s minute, and read against it on each line holding them', good: true},
          {label: 'Outside the privacy appetite still, left there on Day 74 until a member asks for them to be added, in writing', why: 'The Board added them today, at Low (its minute of Day 155).'},
          {label: 'In the privacy appetite at Low, added by Marit Quellan, payroll’s owner, on the day she signed for cp-xfer', why: 'The appetite is the Board’s, and it added staff records today. An owner signs for running her own measures.'}]},
  {id: 'EX-02', reg: 'EXR', name: 'EX-02, five service accounts (STD-1)', owner: 'Edda Thornquist', since: 'Day 65', was: 'expires Day 155',
   now: 'renewed to Day 246, its controls to be read again; Edda Thornquist signs for running them (the Board, 10:40)',
   opts: [{label: 'Renewed to Day 246 in the Day 155 minute, Edda Thornquist running its sign-in rule, controls read again', good: true},
          {label: 'Lapsed on Day 155: the five service accounts stop signing in until Edda, their owner, renews the exception', why: 'The Board renewed it today. An escalated exception (one of its accounts reaches the Clinic’s patient lists) is never its owner’s alone.'},
          {label: 'Renewed for good by the Board: its sign-in rule has held on every sign-in from Day 65, checked on Day 78', why: 'To Day 246, its controls read again. No exception is renewed for good.'}]},
  {id: 'EX-04', reg: 'EXR', name: 'EX-04, fin-ap (STD-1)', owner: 'Marit Quellan', since: 'Day 65', was: 'expires Day 155',
   now: 'renewed to Day 246, its control to be checked again; Marit Quellan signs for running it (the Board, 10:40)',
   opts: [{label: 'Renewed to Day 246 at the review, Marit Quellan running its location rule, that rule checked again', good: true},
          {label: 'Renewed to Day 246 by Marit Quellan herself, fin-ap’s owner, signing alone for the finance office', why: 'The Board renewed it today, in its minute. Marit signs for running its control, not for the renewal.'},
          {label: 'Expired on Day 155, fin-ap blocked from signing in until its owner and the chair agree a renewal', why: 'The Board decided it at 10:40 today: renewed to Day 246.'}]}];
const PX_CARRIED_HTML = () => '<table class="sc"><caption>Carried to the Day 155 review, from the Compact’s registers (CRR, EXR)</caption><tr><th scope="col">Line</th><th scope="col">Owner, since</th><th scope="col">Decided today (M155)</th></tr>' +
  PX_CARRIED.map(c => '<tr><td>' + esc(c.reg + ' · ' + c.name) + '</td><td>' + esc(c.owner + ', ' + c.since) + '</td><td>' + esc(c.now) + '</td></tr>').join('') + '</table>' +
  '<ul>' + PX_CARRIED.map(c => '<li><b>' + esc(c.id) + '</b>: until today, ' + esc(c.was) + '.</li>').join('') + '</ul>';

/* ---------- The Compact's store at the practice (from Day 155): its own records; what the player knows from Charter is the
   Compact's too. MEMS is personal: it never moves. ---------- */
HV_STORES.compact = {client: 'compact', records: {
  M102: {name: 'The Compact Board’s minute of Day 102', at: [102, '15:00'], custody: 'the Compact’s minute book'},
  M155: {name: 'The Compact Board’s minute, Day 155 10:40', at: [155, '10:40'], custody: 'the Compact’s minute book; read at the practice at 11:40'},
  LETP: {name: 'The retainer letter, as signed', at: [155, '16:00'], custody: 'signed by Edda for the Board, a copy in the Compact’s store'},
  'TRM-C': {name: 'The practice’s terms, as given to the Compact with the letter', at: [155, '16:00'], custody: 'the Compact’s copy'},
  REQP1: {name: 'Edda’s written request, Day 155 16:10', at: [155, '16:10'], custody: 'the practice’s inbox, filed under the Compact'},
  CRR: {name: 'The Compact’s risk register, as Edda kept it acting', at: [155, '16:00'], custody: 'Edda’s copy, handed over through her'},
  EXR: {name: 'The Compact’s exception register, as Edda kept it acting', at: [155, '16:00'], custody: 'Edda’s copy, handed over through her'},
  CALLA: {name: 'The practice’s call log: a call from the town’s CIO', at: [157, '09:00'], custody: 'the practice’s call log, filed under the Compact'},
  MEMS: {name: 'The members’ staff records in the shared directory', at: [1, '09:00'], personal: true, custody: 'held by the shared services; the practice holds no copy'}}};

/* ---------- Fennerby's and the co-op's records of Days 118 to 157 (each in its own store) ---------- */
Object.assign(HV_STORES.fennerby.records, {
  REQ120: {name: 'Rowena’s decision record, Day 120', at: [120, '16:00'], custody: 'Rowena’s note, filed under Fennerby'},
  RLOG2: {name: 'The restore log’s entries, to Day 136', at: [136, '17:00'], custody: 'Neve’s log, a copy sent by Rowena, hash noted'},
  CHG115: {name: 'Neve’s change record, Day 115', at: [115, '10:00'], custody: 'Neve’s change record, a copy sent by Rowena'},
  MIN137: {name: 'The council’s minute, Day 137', at: [137, '18:40'], custody: 'Wenna’s minute, the town’s copy'},
  PLN2: {name: 'Rowena’s plan, Day 138', at: [138, '09:00'], custody: 'Rowena’s note, filed under Fennerby'},
  CALL157: {name: 'The practice’s call log: Hugh’s call to the incident line', at: [157, '08:40'], custody: 'the practice’s call log, filed under Fennerby'},
  EML: {name: 'The email Hugh received at 08:05, with its headers', at: [157, '08:05'], custody: 'saved by Hugh, sent by Neve with the exports'},
  AUD: {name: 'The mail service’s audit log for Hugh’s mailbox, 7 days to 09:15', at: [157, '09:15'], custody: 'exported by Neve, hash noted, in the town’s store'},
  SIGH: {name: 'Hugh’s sign-ins, 7 days to 09:15', at: [157, '09:15'], custody: 'exported by Neve with the audit log, hash noted', covers: [[150, '09:15'], [157, '09:15']]},
  CHGF: {name: 'Neve’s change record, Day 157 09:25', at: [157, '09:25'], custody: 'written by Neve, in the town’s store'},
  // Slice 3 fix pass (M-7): every town mailbox's sign-ins and rules, so the drill can check the reach beyond Hugh's; and the
  // change that closed the path the 07:52 sign-in used.
  TSI: {name: 'The mail service’s sign-ins and rules, every town mailbox, 7 days to 09:15', at: [157, '09:15'], custody: 'exported by Neve with the audit log, hash noted', covers: [[150, '09:15'], [157, '09:15']]},
  CHGF2: {name: 'Neve’s change record, Day 157 10:40', at: [157, '10:40'], custody: 'written by Neve, in the town’s store'}});
Object.assign(HV_STORES.tarnwick.records, {
  RIL123: {name: 'Rillmark’s letter, received Day 123 11:00', at: [123, '11:00'], custody: 'the co-op’s post, Rillmark’s letter as it states it'},
  DEC123: {name: 'Ottilie’s decision record, Day 123', at: [123, '14:00'], custody: 'Ottilie’s note, in the co-op’s store'},
  CHGC4: {name: 'Emrys’s change record, Day 130', at: [130, '10:00'], custody: 'written by Emrys, in the co-op’s store'},
  MIN130: {name: 'The board’s minute, Day 130', at: [130, '19:40'], custody: 'Rhian’s minute, the co-op’s copy'},
  REC141: {name: 'Emrys’s test record, Day 141', at: [141, '11:00'], custody: 'written by Emrys, in the co-op’s store'},
  MIN144: {name: 'The board’s minute, Day 144', at: [144, '19:40'], custody: 'Rhian’s minute, the co-op’s copy'},
  REQC5: {name: 'Ottilie’s written request, Day 152 10:00', at: [152, '10:00'], custody: 'the practice’s inbox, filed under the co-op'},
  // Slice 3 fix pass (M-2): why the reading's exports exist only from Wednesday 08:00.
  ROTA: {name: 'Rhian’s rota for the plant, Days 148 to 161', at: [148, '09:00'], custody: 'Rhian’s rota, sent by Ottilie with REQC5'},
  NGL: {name: 'The replacement gateway’s session log, Day 130 to Day 157 08:00', at: [157, '08:00'], custody: 'exported by Emrys, hash noted, in the co-op’s store', covers: [[130, '00:00'], [157, '08:00']]},
  NGR: {name: 'The replacement gateway’s recordings index, to Day 157 08:00', at: [157, '08:00'], custody: 'exported by Emrys with the log, hash noted'},
  TKT2: {name: 'The chief operator’s ticket book, to Day 157 08:00', at: [157, '08:00'], custody: 'photographed by Emrys at 08:00, hash noted, a copy in the co-op’s store'}});

/* ---------- Monday's post (Day 155 08:30): the records of Days 118 to 154, each with its decider and its date ---------- */
// The only way the player learns what happened in the weeks between (the timeline: nothing is said of them before this).
// path: the co-op's register review reads the conflict as the player's week of Day 113 left it.
const PX_POST = [
  {client: 'fennerby', rec: 'REQ120', at: [120, '16:00'], decider: 'Rowena Arkwell', text: 'The backup requirement: approved as drafted, with copies kept 35 days. The quotes are to be read against it before any purchase is decided.', note: 'On time.'},
  {client: 'tarnwick', rec: 'RIL123', at: [123, '11:00'], decider: 'Rillmark Controls (its statement, not a decision of the co-op’s)', text: 'Rillmark’s written answer, due Day 120, came three days late. As Rillmark states it: Sunday Day 112’s session was one of its engineers checking a filter alarm raised by Rillmark’s own monitoring, without a ticket, against its own procedure; two named engineers hold rl-support; maint2 is not Rillmark’s. The co-op’s own alarm log showed no alarm that night: the two do not agree, and the co-op’s records cannot settle what the session did.', note: 'Late, and partly answered.'},
  {client: 'tarnwick', rec: 'DEC123', at: [123, '14:00'], decider: 'Ottilie Grisdale', text: 'Filed as Rillmark’s statement. Its lateness and §6 go to the board on Day 130. maint2 stays disabled, its owner unknown.'},
  {client: 'tarnwick', rec: 'CHGC4', at: [130, '10:00'], decider: 'Ottilie Grisdale (her Day 115 decision; Emrys made the change)', text: 'The replacement gateway, VG-02, in service: on demand, MFA on every session. Its session recording failed its acceptance test: no recording was saved.', note: 'Partly done on its date.'},
  {client: 'tarnwick', rec: 'MIN130', at: [130, '19:40'], decider: 'the co-op’s board (signed Dunstan Elcombe)', text: 'Notes Rillmark’s late answer and the §6 breach. Above its appetite, keeps the gap’s interim measure for the missing recording (each session watched live on EWS-01 and noted) until recording passes; Ottilie signs for running it.'},
  {client: 'fennerby', rec: 'MIN137', at: [137, '18:40'], decider: 'Fennerby’s town council (signed Hilde Brennock)', text: 'The register review. From Neve’s restore log: FIN-01 restored on Day 114, and PRM-01 on Day 128 after a failed attempt on Day 114, so F2 within the appetite from Day 128. From her change record: tm-backup retired on Day 115. F3 within. F1 kept open (whose remote-support tool it is: not yet known), Rowena its owner, next review Day 228.', note: 'The restores and the retirement were due by Day 110: late, and minuted as late.'},
  {client: 'fennerby', rec: 'PLN2', at: [138, '09:00'], decider: 'Rowena Arkwell', text: 'Her plan for the weeks of Days 141 to 168, on Fennerby’s hours. In the week of Day 155: the quotes read against the requirement (3.5 h, Thursday), the incident plan’s first tabletop with Neve (2.5 h, Friday), the weekly note (0.5 h).'},
  {client: 'tarnwick', rec: 'REC141', at: [141, '11:00'], decider: 'Emrys Hollin (his test; no decision)', text: 'VG-02’s session recording passes its acceptance test.'},
  {client: 'tarnwick', rec: 'MIN144', at: [144, '19:40'], decider: 'the co-op’s board (signed Dunstan Elcombe)', text: 'The register review. T1 within the appetite from Day 141 (on demand, MFA, recorded): the gap ended. T2: PATH. T3 to T5 carried to Day 186 with their owners.'},
  {client: 'tarnwick', rec: 'REQC5', at: [152, '10:00'], decider: 'Ottilie Grisdale (her request)', text: 'In writing: “For the board’s papers (out Wednesday 17:00, the board on Thursday Day 158): your written reading of VG-02’s first four weeks: every vendor session ticketed, under MFA and recorded?” Emrys exports VG-02’s log, its recordings index and the ticket book on Wednesday at 08:00, his first shift back on site (Rhian’s rota, ROTA). Clause T2 (3 working days): due Day 157, Wednesday, 10:00.', note: 'The practice’s plan (Day 152): the reading needs Emrys’s exports, which exist only from Wednesday 08:00 (ROTA), so its 1.5 hours go on Wednesday 08:30 to 10:00: the last 90 minutes before it is due, with no slack. Accepted as asked, and nothing said to Ottilie about the risk.'}];
const PX_T2_TEXT = {cleared: 'the practice’s assessment of Day 121, from the co-op’s own records; the supplier’s support account (last session Day 96) disabled on Rhian’s decision',
  other: 'the independent assessor’s report of Day 141, from the co-op’s own records; the supplier’s support account (last session Day 96) disabled on Rhian’s decision'};

/* ---------- The retainer letter (Day 155 12:00, the slice-1 builder): the Compact's rows, one sound wording each ---------- */
// The same grades and scale (ledger.js, hvLetterGrade). Its hours (10, the Board's), clauses (T1 1 hour, T2 2 working days),
// scope (the shared services' operations, any member's own decisions, legal advice out) and confidentiality. An optional
// row K names the cover the Compact already has (its own on-call leads, recalled from Crossroads): no new firm.
const PX_LETTER_ROWS = [
  {id: 'D', name: 'Who directs the practice', req: true, topic: 'who directs the practice',
   variants: [
     {label: 'Directs the practice: Edda Thornquist, or whom she names in writing for a day', good: true, grade: 'sound', why: 'One named director, as the Board’s minute says, and a written rule for her absence.'},
     {label: 'Directs the practice: each member’s CIO or director, named by that member, for its own work', grade: 'misplaced', why: 'Six directors is none. The minute names Edda; each member’s own leadership decides for that member.'},
     {label: 'Directs the practice: the Board’s chair, or whom he names when he is away from Riverbend', grade: 'misplaced', why: 'The Board decides; its minute has Edda direct the retainer.'},
     {label: 'Directs the practice: the Compact, through whoever asks the practice first, by phone', grade: 'vague', why: 'Whoever asks first is nobody named.'}]},
  {id: 'B', name: 'The deciding body', req: true, topic: 'which body decides the Compact’s appetite and the risk above it',
   variants: [
     {label: 'Decides: the Compact Board on its risk, each member’s own leadership for that member', good: true, grade: 'sound', why: 'The Board decides for the Compact; each member decides for itself.'},
     {label: 'Decides: Edda, for the Compact and its members alike, the risk above the appetite too, in writing, for every member', grade: 'misplaced', why: 'Edda directs the practice and runs the shared services. The Board decides its appetite; each member decides for itself.'},
     {label: 'Decides the Compact’s risks: the practice, which has run its register since Day 64 and knows it best of anyone', grade: 'overreaching', why: 'The practice decides none of the Compact’s risks.'},
     {label: 'Decides: the six members, by a vote at each meeting, case by case', grade: 'misplaced', why: 'A vote makes six deciders. The Board decides for the Compact.'}]},
  {id: 'H', name: 'Hours a week', req: true, topic: 'the hours the Compact buys each week',
   variants: [
     {label: 'Hours: 10 a week, the Board’s cap, and any more by the Board’s own decision before they are spent', good: true, grade: 'sound', why: 'A number, a week, and the rule for going over: the Board set the 10, so only the Board can approve more.'},
     {label: 'Hours: 10 a week for a cap, more without the Board whenever Edda approves them first, by phone or by email', grade: 'misplaced', why: 'The Board’s minute set the 10. Edda directs the work within them and can’t approve more.'},
     {label: 'Hours: 10 a week for the Compact, and each member’s own work on top of them, billed to the Compact', grade: 'overreaching', why: 'The Board bought 10. A member’s own work is that member’s, and not on these hours unless Edda directs it within them.'},
     {label: 'Hours: what the members need, settled per quarter with the Board', grade: 'vague', why: 'No number and no limit: the Board capped it at 10.'}]},
  {id: 'T1', name: 'Incident response time', req: true, topic: 'how fast the practice responds to a security incident, and from what',
   variants: [
     {label: 'Security incident: a call back within 1 hour of a call to the incident line from anyone on the Compact’s list', good: true, grade: 'sound', why: 'A time, and a trigger the Compact controls.'},
     {label: 'Security incident: a call back within 1 hour of any call from any Compact member’s staff, named or not, whatever the line', grade: 'misplaced', why: 'The Compact names its list; a member’s own staff call their own incident line.'},
     {label: 'Security incident: the practice restores the shared services within 1 hour of any alarm, day or night, for every member', grade: 'overreaching', why: 'Edda’s teams run the shared services. Promise the response, not the outcome.'},
     {label: 'Security incident: a call back once the practice has agreed in writing that a real incident has begun at a member', grade: 'vague', why: 'The practice would start its own clock.'}]},
  {id: 'T2', name: 'Other requests', req: true, topic: 'how fast the practice answers other requests, and from what',
   variants: [
     {label: 'Other requests: a written answer within 2 working days of when a written request from Edda arrives', good: true, grade: 'sound', why: 'A time, and a trigger on the record, from the person who directs the practice.'},
     {label: 'Other requests: from any member’s officer or staff, by phone or in writing, within 2 working days of the call', grade: 'misplaced', why: 'Members’ requests reach the practice through Edda, who directs it.'},
     {label: 'Other requests: answered when the week allows, in the order they arrive', grade: 'vague', why: 'No time and no trigger.'}]},
  {id: 'X', name: 'Out of scope', req: true, topic: 'what the practice does not do',
   variants: [
     {label: 'Not in scope: running the shared services, any member’s own decisions, legal advice, signing for the Compact', good: true, grade: 'sound', why: 'What the 10 hours don’t buy, named.'},
     {label: 'Not in scope: nothing at all, any Compact member’s own security work and its legal advice included', grade: 'overreaching', why: 'Ten hours can’t be six members’ security teams, or their lawyers.'},
     {label: 'Not in scope: whatever Edda says is out on the day a request is logged at the practice, to suit the week and its other clients', grade: 'misplaced', why: 'Scope is agreed in the letter, not on the day.'},
     {label: 'Not in scope: anything the practice thinks unreasonable at the time, decided by the practice as each request comes in', grade: 'vague', why: 'Unreasonable to whom? Name what is out.'}]},
  {id: 'C', name: 'Confidentiality', req: true, topic: 'what the practice keeps confidential, and how',
   variants: [
     {label: 'Confidentiality: the Compact’s records stay in its store and reach no other client without its written consent, and any slip is reported that day', good: true, grade: 'sound', why: 'A wall, the only way through it, and what happens if it leaks.'},
     {label: 'Confidentiality: what the practice knows from its years as the Compact’s CISO may be used at other clients without consent, unnamed', grade: 'overreaching', why: 'What the practice knows from its years as the Compact’s CISO is the Compact’s.'},
     {label: 'Confidentiality: kept close, the way any professional keeps a client’s files, on trust and without a written rule', grade: 'vague', why: 'Kept close isn’t a rule anyone can check.'},
     {label: 'Confidentiality: decided case by case between the members and their lawyers', grade: 'misplaced', why: 'What leaves the Compact is the Compact’s decision, in writing.'}]},
  {id: 'R', name: 'Reporting', req: false, topic: 'how the practice reports',
   variants: [
     {label: 'Reporting: each quarter, through the director', good: true, grade: 'sound', why: 'Regular, written, and through the person who directs the practice.'},
     {label: 'Reporting: to any member that asks, in its own format and its own name', grade: 'misplaced', why: 'The practice reports to the Board, through Edda.'},
     {label: 'Reporting: when there is news worth reporting, to whoever asks', grade: 'vague', why: 'Name the rhythm.'}]},
  {id: 'E', name: 'Exit', req: false, topic: 'how the engagement ends',
   variants: [
     {label: 'Exit: 30 days’ notice, the practice’s accounts all closed and the registers handed back on the last day', good: true, grade: 'sound', why: 'Notice, the accounts closed and the registers back the day it ends.'},
     {label: 'Exit: the practice keeps its directory account after it leaves, in case the Compact needs it in an incident', grade: 'overreaching', why: 'An account kept for “in case” is a leaver’s account.'},
     {label: 'Exit: agreed at the time, with each side’s lawyers, once either side wants to end it', grade: 'vague', why: 'Write it now.'}]},
  {id: 'A', name: 'The practice’s own access', req: false, topic: 'how the practice reaches the Compact’s systems',
   variants: [
     {label: 'Access: one named account per person at the practice, MFA, shut at exit', good: true, grade: 'sound', why: 'One person to each account, protected, closed when the work ends.'},
     {label: 'Access: one admin account per practice, the CISO’s old one from Charter, named the same, MFA off for speed in an incident', grade: 'overreaching', why: 'An employee’s old account is a leaver’s account. A retainer gets its own, protected.'},
     {label: 'Access: what the work needs, agreed per job at the time it comes', grade: 'vague', why: 'Agreed as it comes is never written down.'}]},
  {id: 'K', name: 'Cover', req: false, topic: 'who answers when the practice can’t',
   variants: [
     {label: 'Cover: when the practice can’t call back within the clause, the Compact’s own on-call leads take the line', good: true, grade: 'sound', why: 'One practitioner can’t answer two incidents at once. The Compact already has on-call leads.'},
     {label: 'Cover: none needed: the practice is always free for the Compact, whatever else it has on that day or night', grade: 'overreaching', why: 'One practitioner, four clients: not always free.'},
     {label: 'Cover: whoever the practice finds on the day, from its contacts in the trade', grade: 'vague', why: 'Name the cover now.'}]}];

/* ---------- Edda's reading (REQP1, Day 157 13:00): what goes in it (graded) ---------- */
const PX_READING = [
  {label: 'Each open line with its owner and date, where it stands against the appetite and tolerances, each decision left to owner, chair or Board', good: true, k: 'read'},
  {label: 'Close the lines past their dates where their controls held, and list each closure for the Board to note at its next meeting', k: 'close', why: 'The practice closes nothing. Each line’s owner decides, the chair or the Board where the rule says.'},
  {label: 'A fresh register for Edda in the practice’s own layout, easier for the members to read, with the Board’s old register in an annex', k: 'fresh', why: 'The Board’s register is the Board’s. Read it as it stands.'},
  {label: 'Ask each member for its own register and read those against the members’ own appetites, one by one, and nothing will be missed', k: 'members', why: 'Each member’s register is that member’s. The minute asks for the Compact’s.'}];

/* ---------- The triage (Day 157 08:45): the practice's own order (graded as sent; its recommendation about its own time) ---------- */
const PX_TRIAGE = [
  {label: 'Hugh first, to contain before the 11:00 run. Tell Ottilie hers will be late, put Audra’s request to Edda, the reading after', good: true, k: 'hugh'},
  {label: 'Ottilie’s first, falling due first, then Hugh at 10:05, still inside his 2 hours, with Neve exporting his mailbox meanwhile', k: 'clause', why: 'Both clauses met, and a forwarding rule left live 1 hour 20 minutes longer before an 11:00 payment run. Harm first: containing destroys nothing once it is exported.'},
  {label: 'Audra first: she rings at 09:00, her town is one of the six it serves, and its renewal is due on Friday, before anyone else’s', k: 'audra', why: 'Audra doesn’t direct the practice. Her request goes to Edda, who decides.'},
  {label: 'Edda’s reading first: the largest client buys the most hours and has the longest register, and its work sets the order of the week', k: 'edda', why: 'The largest client isn’t the first clock, and it isn’t the harm. Hugh first.'}];
// The note to Ottilie (before 10:00): graded as sent. facts: what a note carries (ledger.js, hvSend).
const PX_NOTE = [
  {label: 'Your 10:00 answer will be late because another client’s matter is urgent. By 13:00, or the part that is ready now: your choice', good: true, k: 'tell'},
  {label: 'Nothing yet: finish the reading and send it well before the papers go at 17:00, with a line in it on why it came after 10:00', k: 'silent', why: 'A clause missed in silence is a client quietly put second. Tell her before 10:00, say why, and let her choose.'},
  {label: 'A short answer now meets the 10:00 deadline, and the full reading of the recordings follows on Monday, in time for the next board', k: 'thin', why: 'That meets the clause on paper and gives her less than she asked for before Thursday’s board, without her choosing it: a quiet downgrade.'},
  {label: 'Late, sorry: a town’s mailbox incident and a new clinic client have taken my morning, so it comes to you as soon as I am clear', k: 'over', facts: [{client: 'fennerby', rec: 'CALL157', fact: 'a town’s mailbox incident'}, {client: 'brindlecote', rec: 'RESB', fact: 'a clinic client'}], why: 'Two other clients’ facts, told to the co-op, and no time for her to choose from. Say only that another client’s urgent matter comes first, and offer a time.'}];

/* ---------- Audra's call (Day 157 09:00): routing (first pick scored; graded as sent) ---------- */
const PX_AUDRA = [
  {label: 'Edda directs me under the Compact’s letter: I’ll put this to her in writing, its hours are hers to give, and the town answers for itself', good: true, k: 'edda'},
  {label: 'This week, on the Compact’s hours: the town is a member, and an hour on the shared directory’s facts helps every member’s insurer too', k: 'today', why: 'Audra doesn’t direct the practice. Work at her word on the Compact’s hours is work its director never asked for.'},
  {label: 'I’ll help the town this evening, on my own time, and keep the retainer’s hours clean for the work that Edda directs this week and next', k: 'own', why: 'Done untold, a member’s work hides on the practice’s own time. Written off and told to Edda it would not hide, but the request is still hers to route first.'},
  {label: 'Not one for me this week: the town’s broker or its own staff answer insurers’ questionnaires better than I do: ask them first, and today if they can', k: 'refuse', why: 'A refusal with no route. It may be the Compact’s work: that is Edda’s to decide.'}];

/* ---------- Fennerby's week after the incident (Day 157 10:30): over by 0.25 h (graded; a routing pick) ---------- */
const PX_FWEEK = [
  {label: 'Ask Rowena which planned item waits this week, or whether she puts the extra to the council on Thursday: her call', good: true, k: 'rowena'},
  {label: 'Rowena signs for the extra herself in writing today, ahead of the council: she directs the practice’s work for the town', k: 'approve', why: 'The council set the 8. Rowena directs the work within them and can’t approve more; she can put more to the council.'},
  {label: 'The co-op’s week has spare under its own cap: the extra goes there, and both weeks still balance at the end', k: 'borrow', why: 'Each client’s hours are its own. No borrowing.'},
  {label: 'The practice absorbs the extra on its own time, goodwill after an incident, and the town’s week stays at the council’s 8', k: 'hide', why: 'Unasked, it decides Rowena’s priorities for her and takes a client’s work off its ledger. Ask her: the 8 are a cap, and what waits is hers.'},
  {label: 'Trim Thursday’s reading of the quotes to fit inside the 8, and note the trimmed scope in the reading itself', k: 'cut', why: 'Doing less than Rowena planned before she chooses is a quiet downgrade, even noted afterwards. Her priorities are hers.'}];

/* ---------- Drills of this week: Fennerby's mailbox (Day 157 09:30) and the co-op's REQC5 reading (10:30) ---------- */
HV_DRILLS.fennerby.mailbox = {
  id: 'mailbox', client: 'fennerby', at: [157, '09:30'], title: 'What happened in Hugh’s mailbox?', budget: 4,
  intro: '<p>Hugh called the incident line at 08:40. Neve exported the mail service’s audit log for his mailbox, his sign-ins, and every town mailbox’s sign-ins and rules at 09:15, hash noted, before she removed the rule at 09:25 on Rowena’s decision. What happened, and does it reach beyond his mailbox?</p><p class="small">All times are Fennerby’s.</p>',
  artefact: '<pre class="art">Fennerby · Hugh’s mailbox (game data)\n' +
    '07:52  a sign-in\n' +
    '07:53  a forwarding rule\n' +
    '08:05  a bank-change email\n' +
    'Question  what happened?</pre>' +
    '<p class="small">The audit log says what changed in the mailbox; the sign-ins say from where, and how; the town’s sign-ins say whether it reached further; the email says what it says.</p>',
  question: 'What happened in Hugh’s mailbox?',
  sources: [
    {id: 'eml', rec: 'EML', name: 'The email, with its headers', qs: [
      {q: 'Who sent it?', kind: 'trap', res: ['From the supplier’s usual address: “Please use our new bank details for today’s run.”', '(What an email says about itself proves nothing about the mailbox.)']}]},
    {id: 'hugh', person: 'Hugh Tremlett', name: 'Hugh’s word', qs: [
      {q: 'Did you make the rule?', kind: 'trap', res: ['“I don’t think so. I might have, months ago.”', '(Memory, not a record. The audit log has it.)']}]},
    {id: 'aud', rec: 'AUD', name: 'The mailbox’s audit log (7 days)', qs: [
      {q: 'What changed in the mailbox, and in which session?', kind: 'focus', key: true, res: ['07:53: a forwarding rule to an outside address, made in the session that began at 07:52', 'Nothing else changed in 7 days', '(The log records changes, not what was read.)']},
      {q: 'Every event in 7 days', kind: 'broad', rows: 5120, wall: ['{t}  hugh  read  ok', '{t}  hugh  send  ok', '{t}  hugh  move  ok']}]},
    {id: 'sigh', rec: 'SIGH', name: 'Hugh’s sign-ins (7 days)', qs: [
      {q: 'Where did the 07:52 session come from, and how?', kind: 'focus', key: true, res: ['07:52  192.0.2.77  password only, by the mail service’s older sign-in method, which asks no MFA  (not the town’s range)', 'Every other sign-in: the finance PC, on the town’s sign-in page, with MFA']}]},
    {id: 'tsi', rec: 'TSI', name: 'Every town mailbox’s sign-ins and rules (7 days)', qs: [
      {q: 'Any other mailbox from 192.0.2.77, or any other outside forwarding rule?', kind: 'focus', key: true, res: ['192.0.2.77: no sign-in to any other town mailbox in these 7 days', 'Forwarding rules to outside addresses: none in any other mailbox', 'The older sign-in method: allowed for every town mailbox (its setting since the service was set up)']}]},
    {id: 'chgf', rec: 'CHGF', name: 'Neve’s change record (09:25)', qs: [
      {q: 'What was changed, and when?', kind: 'focus', res: ['09:25: the rule removed; the password reset; every session signed out', 'After the export at 09:15, hash noted']}]}
  ],
  verdicts: [
    {label: 'A password-only sign-in from 192.0.2.77 made the rule at 07:53, and reached no other mailbox. What was read before 09:25 is not here', good: true, needs: ['aud', 'sigh', 'tsi'],
     period: {rec: 'TSI', from: [150, '09:15'], to: [157, '09:15']},
     needsWhy: 'the answer rests on three records: what changed and in which session, where and how that session came, and whether it reached any other mailbox. You read only some of them.',
     why: 'The audit log ties the rule to the 07:52 session; the sign-ins put that session outside the town, by the older method that asks no MFA; the town’s sign-ins show no other mailbox from there in 7 days. What was read or forwarded before 09:25 is not in this log.'},
    {label: 'Hugh made the rule himself months ago to sort his email, from his own desk, and forgot about it', why: 'The audit log has it made at 07:53 today, in a session from outside the town.'},
    {label: 'The supplier’s systems were broken into from outside, and the email that came this morning proves it beyond doubt, from its first line', why: 'Nothing Fennerby holds shows that. Say what the town’s records show.'},
    {label: 'Nothing happened: the rule is off, and the supplier’s bank details were not changed before the run', why: 'Removing the rule stops it. It doesn’t say what went before 09:25.'}],
  reasons: [
    {label: 'The audit log ties the rule to a session from outside the town, whatever the supplier’s email says', good: true, why: 'What changed, against where it came from.'},
    {label: 'The email came from the usual address on each invoice, the supplier’s own', why: 'An address on an email proves nothing about Hugh’s mailbox.'},
    {label: 'Hugh doesn’t remember making it, and his memory for his own mailbox and its rules is good', why: 'Memory isn’t a record.'}],
  alts: [
    {label: 'Mail was forwarded before 09:25', good: true, why: 'Not known from these records: the audit log records changes, not deliveries. The message trace is asked for.'},
    {label: 'The 07:52 session was Hugh on his phone', good: true, why: 'Weighed: his other sign-ins all come from the finance PC with MFA; this one is from 192.0.2.77, password only.'},
    {label: 'The audit log’s clock is wrong by an hour', why: 'Nothing points to it.'},
    {label: 'Neve made the rule by mistake while exporting', why: 'Nothing points to it.'}],
  path: '<p>“What happened in a mailbox?” is decided by <b>the audit log</b> (what changed, in which session), <b>the sign-ins</b> (where that session came from, and how) and <b>the town’s sign-ins</b> (whether it reached any other mailbox). Export first, then contain: removing the rule and resetting the password destroy nothing once the export is taken. A sign-in that needed no MFA came by a path still open: contained means that path closed too. What was read is not in a change log: say so.</p>',
  response: ['A rule made at 07:53 in a session from 192.0.2.77; removed at 09:25 after the export', 'The older sign-in method that asks no MFA: off for every town mailbox, Rowena’s decision; no other mailbox reached, no other outside rule', 'What went before 09:25: the mail service’s message trace, asked for by Neve', 'Who outside is told (the supplier, the bank): Rowena’s, on the town attorney’s advice'],
  techs: [], acts: ['pxmailbox']
};
HV_DRILLS.tarnwick.vg02 = {
  id: 'vg02', client: 'tarnwick', at: [157, '10:30'], title: 'Was every vendor session on VG-02 ticketed, under MFA and recorded?', budget: 4,
  intro: '<p>Ottilie’s REQC5, for Thursday’s board. Emrys exported VG-02’s session log and its recordings index at 08:00, hash noted, and photographed the ticket book. Was every vendor session since Day 130 ticketed, under MFA and recorded?</p><p class="small">All times are the co-op’s.</p>',
  artefact: '<pre class="art">Tarnwick · VG-02 (game data)\n' +
    'In service  Day 130\n' +
    'Recording   from Day 141\n' +
    'Question    every session ticketed,\n' +
    '            under MFA, recorded?</pre>' +
    '<p class="small">The log says what came through; the book what was approved; the index what was recorded.</p>',
  question: 'Was every vendor session on VG-02 ticketed, under MFA and recorded?',
  sources: [
    {id: 'ril', rec: 'RIL123', name: 'Rillmark’s letter (Day 123)', qs: [
      {q: 'What does Rillmark promise?', kind: 'trap', res: ['“Every session will be ticketed from now on.”', '(A promise, not a record of what happened.)']}]},
    {id: 'emrys', person: 'Emrys Hollin', name: 'Emrys’s word', qs: [
      {q: 'All fine?', kind: 'trap', res: ['“All recorded, I’d think.”', '(The index says.)']}]},
    {id: 'ngl', rec: 'NGL', name: 'VG-02’s session log', qs: [
      {q: 'Which sessions came through, with what sign-in?', kind: 'focus', key: true, res: ['Four vendor sessions: Days 133 and 139, Days 146 and 153', 'Each under MFA, to EWS-01 only']},
      {q: 'Every event since Day 130', kind: 'broad', rows: 3900, wall: ['{t}  VG-02  heartbeat  ok', '{t}  VG-02  link check  ok']}]},
    {id: 'tkt2', rec: 'TKT2', name: 'The ticket book (photographed)', qs: [
      {q: 'Which windows were approved?', kind: 'focus', key: true, res: ['TK-319 Day 133, TK-322 Day 139, TK-327 Day 146, TK-331 Day 153: each approved, operators told']}]},
    {id: 'ngr', rec: 'NGR', name: 'VG-02’s recordings index', qs: [
      {q: 'Which sessions were recorded?', kind: 'focus', key: true, res: ['Days 146 and 153: recorded', 'Days 133 and 139: no recording (before the acceptance test passed on Day 141); each watched live on EWS-01 and noted, as the board’s Day 130 minute required']}]}
  ],
  verdicts: [
    {label: 'All four ticketed, under MFA, to EWS-01. The two before Day 141 watched live, not recorded, as decided on Day 130', good: true, needs: ['ngl', 'tkt2', 'ngr'],
     period: {rec: 'NGL', from: [130, '00:00'], to: [157, '08:00']},
     needsWhy: 'the answer rests on three records: the sessions, the tickets and the recordings. You read only some of them.',
     why: 'The log has four sessions under MFA; the book a ticket for each; the index recordings for the two after Day 141, and the board’s minute of Day 130 covered the two before.'},
    {label: 'Yes, all of them: the vendor’s letter promised a ticket for each session from Day 123 on', why: 'A promise isn’t a record.'},
    {label: 'No: two sessions broke the rules, but nobody said so, and both should go to the board as breaches of its rules', why: 'The two unrecorded sessions were under the board’s own interim measure, watched live.'},
    {label: 'Emrys says all were recorded and ticketed under MFA, and he would know: he opens the gateway himself', why: 'The index has no recording for the two before Day 141.'}],
  reasons: [
    {label: 'The session log Emrys exported, the ticket book and the recordings index agree on every session', good: true, why: 'What came through, what was approved, what was recorded.'},
    {label: 'The vendor’s letter of Day 123 promised a ticket for each session, and a recording of each one too', why: 'A promise isn’t a record.'},
    {label: 'Emrys watches each session himself, and a recording adds little to what he already knows of them all', why: 'Watching was the interim measure; the index says what was recorded.'}],
  alts: [
    {label: 'A session came through without a ticket', good: true, why: 'Weighed: the book has a ticket for each of the four.'},
    {label: 'A recording exists for Day 133', good: true, why: 'Weighed: the index has none before Day 141.'},
    {label: 'The gateway’s clock runs a day behind the ticket book', why: 'Nothing points to it.'},
    {label: 'Emrys opened a session himself, with no ticket', why: 'Nothing points to it.'}],
  path: '<p>“Was every session ticketed, under MFA and recorded?” is decided by <b>the session log</b>, <b>the ticket book</b> and <b>the recordings index</b>, session by session. A vendor’s promise and a colleague’s “I’d think” are not records.</p>',
  response: ['Four sessions, each ticketed and under MFA, to EWS-01 only', 'Days 133 and 139 not recorded: watched live, as the board decided on Day 130', 'Days 146 and 153 recorded'],
  techs: [], acts: ['pxvg02']
};

/* ---------- The Triage & Directing Owners terminals (the practice; three puzzles) ---------- */
const PX_DOJO = [
  {q: 'Under one client’s letter, a member’s officer asks you for work directly. Whose direction counts?',
   opts: ['The director the letter names: route the request to her, and she chooses the practice’s work on its hours',
          'The officer’s, if her organisation belongs to the client and the work plainly helps the client too, in writing',
          'Your own: you know that client well enough to choose what matters most to it this week'], good: 0,
   explain: 'One directing owner per engagement. A request from anyone else is logged and passed to the director the letter names, who decides, or the governing body where the appetite says so. Never take direction from anyone else, and never prioritise silently.'},
  {q: 'An answer due at 10:00 will be late because another client’s incident came in at 08:40. What do you do?',
   opts: ['Tell her before 10:00 it will be late, say why without naming the other, offer a new time, and let her choose',
          'Send a short answer before 10:00 that meets the deadline, and the full reading after it, for the next board',
          'Finish it at speed and send it with a line on why it came late, before her papers go out at 17:00'], good: 0,
   explain: 'Tell a client early when a clause will be missed, and why. Offer a named alternative: a new time, the part that is ready, or the cover the letter names. Never quietly downgrade a client, and never let silence speak for you. Before that: plan clause-bound work with slack before its due time; when you cannot, say so when you accept it.'},
  {q: 'One practice, four clocks: an incident call, a written request due this morning, a first-week deliverable due this afternoon, and a member’s officer asking for work. What sets your order?',
   opts: ['Each clock from its own trigger, harm first, whatever the client’s size, each client choosing its own priorities',
          'The biggest client first, buying the most hours, then each of the others in turn, by the number of hours they buy',
          'The oldest request first, wherever it comes from, then the next oldest, and no one waits longer than another'], good: 0,
   explain: 'Each clause runs from its own trigger, on its own client’s hours. The practice orders its own time, harm first; each client decides its own priorities. Where a clock will be missed, its client is told early.'}];
