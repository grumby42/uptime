/* ============================================================
   UPTIME · editions/lighterage/coop-data.js
   Client 2, the Tarnwick co-op (slice 2, Days 113 to 117): a small rural
   water co-operative owned by its members, whose elected board decides; its
   general manager directs the practice; its chief operator runs the plant and
   is not the decider of record. Its store, its engagement letter's rows (the
   slice-1 builder), its appetite (approved by its own board), its register,
   three drills whose evidence is its own records, the first conflict of
   interest (a supplier another client uses), the plant vendor's remote path
   (Town Hall's Water Plant lesson, recalled exactly), the incident line at
   night, the Walls & Conflicts terminals and the board's session; and
   Fennerby's light week in the same days (Rowena's backup requirement).
   One decider per decision: the board approves the appetite, decides any risk
   above it and alone can approve hours over the 6 it set; Ottilie Grisdale
   decides the co-op's operations within the appetite and directs the
   practice; each register line's owner decides about it; Emrys Hollin makes
   the changes Ottilie decides; the practice recommends and signs nothing.
   Every person, record, account, host, time, count and price is invented
   (game). Addresses: RFC 5737 only. Timeline: docs/design/edition4-timeline.md
   (slice 2).
   ============================================================ */
'use strict';

/* ---------- The co-op's store at the practice: its records, each with its time and custody (game) ---------- */
// A drill of the co-op's reads only these (ledger.js, hvDrillBuild). Times are the co-op's; Rillmark's documents are as they
// state them. MBR is personal: it never moves to another client.
HV_STORES.tarnwick = {client: 'tarnwick', records: {
  BRD: {name: 'The board’s resolution', at: [102, '19:40'], custody: 'the board’s minute, the co-op’s copy'},
  DEL: {name: 'The board’s delegation to the general manager (policy G-2)', at: [46, '19:40'], custody: 'the board’s policy book'},
  VCT: {name: 'Rillmark’s contract, §6 Remote support', at: [1, '09:00'], custody: 'the co-op’s signed copy'},
  TKT: {name: 'The chief operator’s ticket book, to Day 114 10:00', at: [114, '10:00'], custody: 'kept by Emrys in the control room'},
  VGL: {name: 'The vendor gateway’s session log, 30 days to Day 114 10:00', at: [114, '10:00'], custody: 'exported by Emrys, hash noted, in the co-op’s store'},
  VGA: {name: 'The vendor gateway’s local accounts', at: [114, '10:00'], custody: 'exported by Emrys with the log, hash noted'},
  NET: {name: 'The plant network drawing and the gateway’s rule', at: [1, '09:00'], custody: 'the co-op’s copy, in the control room'},
  VBR: {name: 'Rillmark’s brochure', at: [1, '09:00'], custody: 'the office’s supplier file'},
  VST: {name: 'Rillmark’s support terms', at: [1, '09:00'], custody: 'the office’s supplier file'},
  APD: {name: 'The co-op’s draft appetite statement', at: [114, '10:00'], custody: 'drafted with Ottilie, a draft for the board'},
  QRA: {name: 'The office’s Quaywick Remote accounts', at: [114, '13:30'], custody: 'exported by Rhian, hash noted, in the co-op’s store'},
  CMP: {name: 'Emrys’s compare: the filter controller’s logic against its backup', at: [114, '15:00'], custody: 'written by Emrys, in the co-op’s store'},
  CHGC1: {name: 'Emrys’s change record: the gateway off between approved windows; maint2 disabled', at: [114, '11:42'], custody: 'written by Emrys, in the co-op’s store'},
  CHGC2: {name: 'Emrys’s change record: the gateway’s rule to EWS-01 only (TK-312)', at: [115, '11:40'], custody: 'written by Emrys, in the co-op’s store'},
  LETC: {name: 'The co-op’s engagement letter, as signed', at: [113, '15:00'], custody: 'signed by Ottilie, a copy in the co-op’s store'},
  TRM: {name: 'The practice’s terms, as given to the co-op with the letter', at: [113, '15:00'], custody: 'the co-op’s copy'},
  REQC0: {name: 'Ottilie’s written request: two questions', at: [113, '15:10'], custody: 'the practice’s inbox, filed under the co-op'},
  REQC1: {name: 'Ottilie’s written request: assess Quaywick', at: [114, '14:00'], custody: 'the practice’s inbox, filed under the co-op'},
  CNST: {name: 'Ottilie’s written consent: ask the other client’s owner', at: [114, '14:40'], custody: 'the practice’s inbox, filed under the co-op'},
  CALLC1: {name: 'The practice’s call log: Ottilie’s call', at: [113, '09:00'], custody: 'the practice’s call log, filed under the co-op'},
  CALLC2: {name: 'The practice’s call log: Emrys’s call to the incident line', at: [115, '23:10'], custody: 'the practice’s call log, filed under the co-op'},
  MBR: {name: 'The members’ accounts on the billing system: names, addresses, meter readings, bank details', at: [1, '09:00'], personal: true, custody: 'held by the co-op; the practice holds no copy'}}};
// Fennerby's records added in slice 2 (its own store): Rowena's written request and her written consent.
Object.assign(HV_STORES.fennerby.records, {
  REQ2: {name: 'Rowena’s written request: the backup service’s requirement, for her decision by Day 120', at: [113, '08:30'], custody: 'the practice’s inbox, filed under Fennerby'},
  CNSF: {name: 'Rowena’s written consent: another client may be assessed on a supplier Fennerby uses', at: [115, '09:30'], custody: 'the practice’s inbox, filed under Fennerby'}});

/* ---------- The co-op's engagement letter (Day 113 10:00, the slice-1 builder): rows, one sound wording each ---------- */
// The same grades and scale as Fennerby's (ledger.js, hvLetterGrade): required rows earn; optional rows earn nothing; any
// weak row costs. Its own hours (6, the board's), its own clauses (T1 1 hour, T2 3 working days), scope and confidentiality.
const HVC_LETTER_ROWS = [
  {id: 'D', name: 'Who directs the practice', req: true, topic: 'who directs the practice',
   variants: [
     {label: 'Directs the practice: Ottilie Grisdale, general manager, or whom she names in writing to act for her on a given day', good: true, grade: 'sound', why: 'One named director, and a written rule for her absence.'},
     {label: 'Directs the practice: Emrys Hollin, who runs the plant and its records day and night', grade: 'misplaced', why: 'Emrys runs the plant. The board’s resolution has the general manager direct the practice.'},
     {label: 'Directs the practice: any board member, or the owner of the risk at hand, whoever calls first', grade: 'misplaced', why: 'Several directors who never agreed is none. The resolution names the general manager.'},
     {label: 'Directs the practice: the co-op, through whoever is free, staff or board', grade: 'vague', why: 'Whoever is free is nobody named. Name the person, and who acts for her.'}]},
  {id: 'B', name: 'The deciding body', req: true, topic: 'which body decides the co-op’s appetite and the risk above it',
   variants: [
     {label: 'Decides: the board on its appetite and any risk above it, the manager within it', good: true, grade: 'sound', why: 'The board decides its appetite and what is above it; the general manager decides inside it (G-2).'},
     {label: 'Decides the co-op’s appetite and the risk above it: the plant’s operators, who know it best', grade: 'misplaced', why: 'Knowing the plant isn’t deciding for the co-op. The board decides its appetite.'},
     {label: 'Decides the co-op’s risks: the practice, which tells the board in a written report once a year', grade: 'overreaching', why: 'The practice decides none of the co-op’s risks.'},
     {label: 'Decides the co-op’s appetite: the members in writing at their annual meeting, the manager all else', grade: 'misplaced', why: 'The members elect the board; the board decides the appetite and the risk above it.'}]},
  {id: 'H', name: 'Hours a week', req: true, topic: 'the hours the co-op buys each week',
   variants: [
     {label: 'Hours: 6 a week, the board’s cap, more only by its resolution', good: true, grade: 'sound', why: 'A number, a week, and the rule for going over: the board set the 6, so only the board can approve more.'},
     {label: 'Hours: 6 a week, more whenever the general manager approves them in writing first', grade: 'misplaced', why: 'The board’s resolution set the 6. The general manager directs the work within them and can’t approve more.'},
     {label: 'Hours: 6 a week, with another client’s spare hours used in a heavy week', grade: 'overreaching', why: 'Each client’s hours are its own. No borrowing between clients.'},
     {label: 'Hours: as the plant needs, recorded and settled later', grade: 'vague', why: 'No number and no limit: the board capped it at 6.'}]},
  {id: 'T1', name: 'Incident response time', req: true, topic: 'how fast the practice responds to a security incident, and from what',
   variants: [
     {label: 'Security incident: a call back within 1 hour of a call to the incident line from anyone on the co-op’s list', good: true, grade: 'sound', why: 'A time, and a trigger the co-op controls: a call from anyone on its list, the operator on shift included.'},
     {label: 'Security incident: a call back within 1 hour of agreeing in writing, on the record, that it is a real incident', grade: 'vague', why: 'The practice would start its own clock. A trigger the timed party controls can always start late.'},
     {label: 'Security incident: the practice puts the plant right within 1 hour of any alarm', grade: 'overreaching', why: 'The operators make the plant safe. Promise the response, not the outcome.'},
     {label: 'Security incident: a call back as soon as the practice reasonably can', grade: 'vague', why: 'No time and no trigger: nothing anyone can measure.'}]},
  {id: 'T2', name: 'Other requests', req: true, topic: 'how fast the practice answers other requests, and from what',
   variants: [
     {label: 'Other requests: a written answer within 3 working days of a written request', good: true, grade: 'sound', why: 'A time, and a trigger on the record: the written request’s arrival.'},
     {label: 'Other requests: answered in a quiet hour of the co-op’s week, then closed, by phone or note', grade: 'vague', why: 'No time and no trigger. Three working days from the written request.'},
     {label: 'Other requests: from any operator, member or board member, by phone or in writing, within 3 working days', grade: 'misplaced', why: 'The letter routes requests through the person who directs the practice, not everyone.'}]},
  {id: 'X', name: 'Out of scope', req: true, topic: 'what the practice does not do',
   variants: [
     {label: 'Not in scope: running the plant and its controls, legal advice, signing for the co-op', good: true, grade: 'sound', why: 'What the 6 hours don’t buy, named, so nobody assumes it.'},
     {label: 'Not in scope: nothing, the plant’s controls updates and the office IT included', grade: 'overreaching', why: 'Six hours can’t run a plant’s controls, and the operators run the plant.'},
     {label: 'Not in scope: whatever the operator says is out, case by case, on the day a request comes in', grade: 'misplaced', why: 'Scope is agreed in the letter the general manager signs, not on the day.'},
     {label: 'Not in scope: anything unreasonable, legal or not', grade: 'vague', why: 'Unreasonable to whom? Name what is out.'}]},
  {id: 'C', name: 'Confidentiality', req: true, topic: 'what the practice keeps confidential, and how',
   variants: [
     {label: 'Confidentiality: the co-op’s records stay in its own store and reach no other client without its written consent, nor another client’s reach the co-op', good: true, grade: 'sound', why: 'A wall both ways, and the only way through it: written consent.'},
     {label: 'Confidentiality: what the practice learns at other clients may be used here whenever it helps the co-op', grade: 'overreaching', why: 'Another client’s facts are that client’s. The co-op is answered from its own records.'},
     {label: 'Confidentiality: the co-op’s affairs and records kept close', grade: 'vague', why: 'Private isn’t a rule anyone can check. Name the store and the consent.'},
     {label: 'Confidentiality: what may pass between clients decided case by case, without consent', grade: 'misplaced', why: 'What leaves the co-op is the co-op’s decision, in writing.'}]},
  {id: 'R', name: 'Reporting', req: false, topic: 'how the practice reports',
   variants: [
     {label: 'Reporting: a short note from the practice to the general manager each week, in writing', good: true, grade: 'sound', why: 'Regular, written, and through the person who directs the practice.'},
     {label: 'Reporting: straight to the board and the members in writing, going past the general manager', grade: 'misplaced', why: 'The general manager directs the practice. Reports to the board go with her.'},
     {label: 'Reporting: now and then, when there is news', grade: 'vague', why: 'Now and then is never on a quiet week. Name the rhythm.'}]},
  {id: 'E', name: 'Exit', req: false, topic: 'how the engagement ends',
   variants: [
     {label: 'Exit: 30 days’ notice, every practice account closed and copy returned on the last day', good: true, grade: 'sound', why: 'Notice, and the accounts and copies closed the day it ends.'},
     {label: 'Exit: nothing closed on the last day, the practice keeping its gateway account and copies of the co-op’s records', grade: 'overreaching', why: 'An account kept for “in case” is an always-on path of its own.'},
     {label: 'Exit: agreed between the two sides in writing at the time, whenever that turns out to be', grade: 'vague', why: 'When it comes is too late to agree. Write it now.'}]},
  {id: 'A', name: 'The practice’s own access', req: false, topic: 'how the practice reaches the co-op’s systems',
   variants: [
     {label: 'Access: one named account per person at the practice, with MFA, never shared, closed at exit', good: true, grade: 'sound', why: 'One person to each account, protected, never shared, closed when the work ends.'},
     {label: 'Access: Rillmark’s gateway account, shared with its engineers and never closed, for speed at night', grade: 'overreaching', why: 'A shared vendor account nobody can trace to a person is the path Sunday’s session came through.'},
     {label: 'Access: whatever the work needs, agreed when it comes and closed when it ends', grade: 'vague', why: 'Agreed as it comes is never written down.'}]}];

/* ---------- The co-op's risk-appetite statement (Day 114 09:00, with Ottilie; a draft for the board) ---------- */
const HVC_APPETITE = [
  {id: 'plant', name: 'The plant’s safe running', intro: 'The treatment plant, the reservoir intake and the pipes to the members’ meters: water that is safe, and keeps flowing.',
   ask: 'Which statement should go to the board for the plant?',
   opts: [{label: 'Low: no remote path into the controls open outside an approved window, or reaching a controller but through EWS-01', good: true, level: 'Low', tol: 'no remote path into the plant’s controls open outside an approved window, nor reaching a controller except through the engineering workstation'},
          {label: 'The Compact’s statement: the county’s shared services have one already, written and approved by its own governing body', why: 'The Compact Board’s statement is the Compact’s. The co-op isn’t a member: its own board sets its own.'},
          {label: 'Low: nothing at the plant ever fails or slows, whatever its tolerance costs', why: 'A limit nobody can meet or pay for isn’t a tolerance. Say it in terms the co-op can check.'},
          {label: 'Moderate: the operator on the night decides what the plant can live with', why: 'A tolerance set on the night is no tolerance, and the board, not the chief operator, decides the co-op’s appetite.'}]},
  {id: 'members', name: 'Members’ records', intro: 'Members’ accounts: names, addresses, meter readings and bank details for direct debits.',
   ask: 'Which statement should go to the board for members’ records?',
   opts: [{label: 'Low: members’ records reachable from outside only with MFA, every session logged', good: true, level: 'Low', tol: 'members’ records reachable from outside only with MFA, every such session logged'},
          {label: 'Moderate: a few records exposed each year is the price a small office pays for its IT', why: 'Members’ records are what to carry least of, and “a few” isn’t a measure.'},
          {label: 'Low, and the practice guarantees in writing that no member’s record is ever exposed, without exception', why: 'A promise nobody can keep, and the practice keeps none of the co-op’s accountability.'},
          {label: 'Whatever the billing system’s supplier tells Rhian is normal for a co-op of about this size', why: 'A supplier’s normal isn’t the board’s appetite.'}]},
  {id: 'fin', name: 'Financial', intro: 'Supplier payments, members’ refunds and the payroll.',
   ask: 'Which statement should go to the board for financial risk?',
   opts: [{label: 'Moderate: no loss over $15k without the board’s decision, and no bank change without a call-back on a known number', good: true, level: 'Moderate', tol: 'no single loss above $15k without the board’s decision, and no payment detail changed without a call-back on a known number'},
          {label: 'Low: two board members sign every payment over $200 before it goes', why: 'The board would sign invoices all week. Set a limit and a control.'},
          {label: 'High: the co-op’s insurer carries the financial risk, whatever the appetite', why: 'Cover has limits and terms. The co-op still carries the risk.'},
          {label: 'Moderate: a loss matters only if the year’s accounts no longer balance', why: 'That limit comes after the money has gone.'}]}];
const HVC_APPETITE_ROUTE = [
  {label: 'The co-op’s board, not the Compact’s', good: true},
  {label: 'Ottilie, with the board’s consent, since she drafted it with you', why: 'She drafts it with you and decides within it. The board approves the appetite (BRD, G-2).'},
  {label: 'The co-op’s lawyer, who signs off every decision the board makes', why: 'The members elect the board; the board approves the appetite.'},
  {label: 'You: you wrote the draft appetite for your client', why: 'The practice drafts and advises. It approves nothing for the co-op.'}];

/* ---------- The co-op's first register (Day 115 14:00): five lines; three owners to name; a review date ---------- */
const HVC_REG_LINES = [
  {id: 'T1', name: 'The plant vendor’s remote path', was: 'Rillmark', what: 'VG-01 was always on, reaching the controllers directly; one session on Day 112 with no ticket. Off between approved windows since Day 114; EWS-01 only since Day 115; a replacement by Day 130.',
   appetite: 'above it', appNote: 'above it until Day 130: no MFA and no recording on the old gateway; the board decides'},
  {id: 'T2', name: 'The office’s remote-support tool', was: 'the office IT contractor', what: 'Quaywick Remote, installed by the office IT contractor; the supplier’s support account enabled, last session Day 96.',
   appetite: 'not shown', appNote: 'not shown yet: the assessment is planned for the co-op’s next week, from its own records'},
  {id: 'T3', name: 'Members’ records on the billing system', was: 'the billing system', what: 'Names, addresses, meter readings and bank details.',
   appetite: 'not shown', appNote: 'not shown yet: outside access and MFA not read'},
  {id: 'T4', name: 'The controllers’ backups', was: 'Ottilie Grisdale', what: 'Offline logic backups; the filter controller’s last on Day 103.',
   appetite: 'none set', appNote: 'no tolerance covers it yet'},
  {id: 'T5', name: 'No incident plan for the plant', was: 'Ottilie Grisdale', what: 'Nobody named to call, in what order, at night, beyond the incident line.',
   appetite: 'none set', appNote: 'no tolerance covers it; a plan is the remedy'}];
HV_REG.tarnwick = HVC_REG_LINES;
const HVC_OWNERS = [
  {line: 'T1', ask: 'T1, the plant vendor’s remote path. Who owns it?',
   resp: [{label: 'Ottilie Grisdale, who decides its risks and the vendor’s access', good: true, owner: 'Ottilie Grisdale'},
          {label: 'Emrys Hollin, who switches the gateway on for each approved ticket', why: 'Emrys runs the plant and makes the change. He isn’t the decider of record.'},
          {label: 'Rillmark Controls, whose engineers use the path to support the plant', why: 'The vendor uses the path; the co-op decides about it.'},
          {label: 'You: you found Sunday’s session in the gateway’s log', why: 'You found it and advise on it. The co-op decides.'}]},
  {line: 'T2', ask: 'T2, the office’s remote-support tool. Who owns it?',
   resp: [{label: 'Rhian Tavener, who runs the office, its computers and its supplier contracts', good: true, owner: 'Rhian Tavener'},
          {label: 'The office IT contractor, which installed it for Rhian and keeps its records', why: 'A contractor works for the co-op. The line needs someone at the co-op who decides.'},
          {label: 'Quaywick, the tool’s supplier', why: 'The supplier sells it; the co-op decides about it.'},
          {label: 'The whole board, which approves the appetite and owns the register', why: 'The board sets the appetite and reviews the register. A line needs one named person.'}]},
  {line: 'T3', ask: 'T3, members’ records on the billing system. Who owns it?',
   resp: [{label: 'Rhian Tavener, who runs billing', good: true, owner: 'Rhian Tavener'},
          {label: 'The billing system’s supplier, which hosts the software and its records', why: 'The supplier hosts it. The members’ records are the co-op’s to decide about.'},
          {label: 'The plant’s operators, who read the meters and send Rhian the readings', why: 'Readings come from the plant’s side. The accounts are Rhian’s.'},
          {label: 'You: members’ data is a security matter, and you own security', why: 'You advise. The records, and their risk, are the co-op’s.'}]}];
const HVC_REVIEW_DAY = 144;   // the board's meeting after the co-op's first 30 days, a Thursday
const HVC_REVIEW = [
  {label: 'Day 144, the board’s meeting after the first 30 days', good: true},
  {label: 'Day 130, the day the new gateway is due in and signed for', why: 'That date is one line’s. The board reviews the whole register at its meeting after 30 days: Day 144.'},
  {label: 'Day 155, a Monday, when the Compact’s board next meets', why: 'That is the Compact’s Board, not the co-op’s. Day 144.'},
  {label: 'When something on a line of the register changes', why: 'A review “when something changes” never comes on a quiet line. Day 144.'}];

/* ---------- Drills (Days 114 and 115), the co-op's: records from its own store are the evidence ---------- */
HV_DRILLS.tarnwick = {
  session: {
    id: 'session', client: 'tarnwick', at: [114, '10:30'], title: 'Was Sunday’s vendor session approved?', budget: 4,
    intro: '<p>Ottilie’s first question. On Sunday, Day 112, at 02:10, a session came in through the plant’s vendor gateway, VG-01. Emrys saw it on its screen on Monday at 07:30. At 10:00 he exported the gateway’s session log and its accounts, hash noted. Was the session approved?</p><p class="small">All times are the co-op’s; Rillmark’s documents are as they state them.</p>',
    artefact: '<pre class="art">Tarnwick · the plant’s gateway (game data)\n' +
      'VG-01          on, all day, since 2020\n' +
      'Day 112 02:10  a vendor session\n' +
      'Question       was it approved?</pre>' +
      '<p class="small">The log says what came through; the ticket book says what was approved; the contract says what needs a ticket.</p>',
    question: 'Was Sunday’s vendor session approved?',
    sources: [
      {id: 'vbr', rec: 'VBR', name: 'Rillmark’s brochure', qs: [
        {q: 'What does Rillmark say about itself?', kind: 'trap', res: ['“Thirty years of keeping water flowing.” Rillmark Controls', '(Who a vendor is, not whether Sunday’s session was approved.)']}]},
      {id: 'emrys', person: 'Emrys Hollin', name: 'Emrys’s word', qs: [
        {q: 'Was it Rillmark?', kind: 'trap', res: ['“That’ll be Rillmark checking the filters. They often do on a Sunday.”', '(He may be right about who. The ticket book decides whether it was approved.)']}]},
      {id: 'vgl', rec: 'VGL', name: 'The gateway’s session log (exported 10:00)', qs: [
        {q: 'Which sessions came through, from where, to what?', kind: 'focus', key: true,
         res: ['Day 110 10:02–11:40  rl-support  from 198.51.100.40  to PLC-FLT-01', 'Day 112 02:10–02:45  rl-support  from 198.51.100.40  to PLC-FLT-01', 'The log keeps the account, the address, the target and the times; nothing of what a session does. VG-01 has no MFA.']},
        {q: 'Every event the gateway logged in 30 days', kind: 'broad', rows: 2860,
         wall: ['{t}  VG-01  heartbeat  ok', '{t}  VG-01  link check  ok', '{t}  VG-01  session  rl-support  closed']}]},
      {id: 'tkt', rec: 'TKT', name: 'The chief operator’s ticket book', qs: [
        {q: 'Which vendor windows were approved?', kind: 'focus', key: true,
         res: ['TK-311  Day 110 10:00–12:00  filter alarm tuning; approved by Emrys; operators told', 'No ticket for Day 111 or Day 112']}]},
      {id: 'vct', rec: 'VCT', name: 'Rillmark’s contract, §6', qs: [
        {q: 'What does the contract allow for remote support?', kind: 'focus', key: true,
         res: ['§6 Remote support: sessions only in a window under a ticket approved by the co-op’s chief operator, the operators told beforehand', '§6: the vendor’s account is for its named engineers only']}]}
    ],
    verdicts: [
      {label: 'No: no ticket covers it, and §6 of Rillmark’s contract allows no session without one', good: true, needs: ['vgl', 'tkt', 'vct'],
       needsWhy: 'the answer rests on three records: the session in the log, the ticket book, and what §6 requires. You read only some of them.',
       why: 'The log has the session; the ticket book has no ticket for it; §6 asks for one before any session. What happened inside it is in no co-op record.'},
      {label: 'Yes: Rillmark is a long-established vendor, and §6 of its contract covers support at any hour', why: 'A contract that asks for a ticket isn’t a ticket. None covers Sunday.'},
      {label: 'Yes: it came from the address Rillmark’s written contract lists, which makes it allowed', why: 'An address says where a session came from, not that anyone approved it.'},
      {label: 'No, and Rillmark’s engineer changed the filter controller’s logic', why: 'Nothing the co-op holds shows what the session did. Say what the log shows.'}],
    reasons: [
      {label: 'The log has the session, the book no ticket, and the contract needs one', good: true, why: 'What came through, against what was approved and what the contract requires.'},
      {label: 'Rillmark has kept water flowing for 30 years, by its brochure', why: 'A vendor’s reputation approves nothing.'},
      {label: 'Emrys says Rillmark often checks the filters on a Sunday, and he would know', why: 'A habit isn’t a ticket.'}],
    alts: [
      {label: 'A ticket was agreed by phone and never written up', good: true, why: 'Weighed: §6 asks for a ticket in the book; none is there, and Emrys keeps the book.'},
      {label: 'Someone who isn’t one of Rillmark’s engineers used its account', good: true, why: 'Not known from these records: the gateway logs the account and the address, not the person. Rillmark answers in writing.'},
      {label: 'The gateway’s clock is a day out', why: 'Nothing points to it: TK-311’s session lines up with its ticket.'},
      {label: 'Emrys opened the session himself', why: 'Nothing points to it: the log has rl-support from the vendor’s address.'}],
    path: '<p>“Was the vendor’s session approved?” is decided by <b>the gateway’s session log</b>, <b>the ticket book</b> and <b>the vendor contract</b>. A brochure says who a vendor is; a colleague’s word says what usually happens. Neither is an approval, and neither says what the session did.</p>',
    response: ['Ottilie decides, on your recommendation: the gateway off between approved windows from now, on only for a ticket (Emrys or the operator on call switches it on, the operators told)',
      'The log kept, hash noted; Emrys compares the filter controller’s logic with its backup today',
      'Rillmark asked in writing what Sunday’s session was, its answer due by Day 120',
      'A replacement gateway, one that does MFA and records sessions, to be priced',
      'What happened inside the session: in no co-op record'],
    techs: [], acts: ['hvsession']
  },
  wall: {
    id: 'wall', client: 'tarnwick', at: [114, '14:00'], title: 'May the practice use what it knows elsewhere?', budget: 3,
    intro: '<p>Ottilie’s written request, 14:00: “Assess Quaywick, the supplier of our office remote-support tool: is it safe for us to keep?” Another client of the practice uses Quaywick Remote, and you remember what that client’s records showed about it. Before you answer the co-op: may the practice use what it knows from another client?</p>',
    artefact: '<pre class="art">The practice · a question for itself (game data)\n' +
      'Asked by   Ottilie Grisdale, in writing\n' +
      'About      Quaywick (Quaywick Remote)\n' +
      'Question   may another client’s facts\n' +
      '           answer it?</pre>' +
      '<p class="small">The co-op’s letter as signed, and the terms the practice gave it, say what may cross between clients.</p>',
    question: 'May the practice use what it knows from another client to answer the co-op?',
    sources: [
      {id: 'emrys', person: 'Emrys Hollin', name: 'Emrys’s word', qs: [
        {q: 'What does Emrys think?', kind: 'trap', res: ['“Same product, same answer. Whatever you know from elsewhere applies here.”', '(Same product isn’t same client. What you know elsewhere is that client’s.)']}]},
      {id: 'qra', rec: 'QRA', name: 'The office’s Quaywick Remote accounts (Rhian’s export)', qs: [
        {q: 'What do the co-op’s own records show?', kind: 'focus', res: ['Three accounts: rhian.t, office-pc, and the supplier’s support account', 'The support account: enabled; last session Day 96', '(The co-op’s own records: what the co-op’s answer will be built from.)']}]},
      {id: 'letc', rec: 'LETC', name: 'The co-op’s letter, as signed', qs: [
        {q: 'What does its confidentiality row say?', kind: 'focus', key: true,
         res: ['C: the co-op’s records stay in its own store and reach no other client without its written consent, nor another client’s reach the co-op', 'Signed by Ottilie Grisdale, Day 113 15:00']}]},
      {id: 'trm', rec: 'TRM', name: 'The practice’s terms (the co-op’s copy)', qs: [
        {q: 'What do the terms say of every client?', kind: 'focus', key: true,
         res: ['Every client’s letter carries the same clause: its records stay in its own store and reach no other client without its owner’s written consent', 'Personal records never move']}]}
    ],
    verdicts: [
      {label: 'No, not without both owners’ written consent: the co-op is answered from its own records alone', good: true, needs: ['letc', 'trm'],
       needsWhy: 'the answer rests on two clauses: the co-op’s own, and the same clause in every other client’s letter. You read only one of them.',
       why: 'The co-op’s letter keeps another client’s records out unless that client consents; every letter says the same of its client. The co-op’s own records answer the co-op.'},
      {label: 'Yes: it’s the same product, and what you found at another client answers it now', why: 'Same product isn’t same client. Another client’s facts are that client’s, under its letter.'},
      {label: 'Yes, with the co-op’s consent, provided you never say where you learned it', why: 'Hiding the source doesn’t make the fact yours to use.'},
      {label: 'No, because the practice can’t take the co-op’s question on at all', why: 'The wall stops facts crossing, not the work: the co-op’s own records can answer it, with both owners told.'}],
    reasons: [
      {label: 'Each letter keeps its client’s records in its own store, crossing only with written consent', good: true, why: 'The two clauses, read together.'},
      {label: 'A colleague says the same product gives the same answer, whoever’s records it was found in', why: 'The same product, another client’s records.'},
      {label: 'The co-op’s own export shows the supplier’s account still enabled, after more than two weeks', why: 'True, and the co-op’s; it doesn’t answer whether another client’s facts may be used.'}],
    alts: [
      {label: 'The other owner has already agreed in writing', good: true, why: 'Weighed: no consent from either owner is on record yet.'},
      {label: 'The fact is public knowledge, not the other client’s', good: true, why: 'Weighed: it came from that client’s own records, not from anywhere public.'},
      {label: 'Quaywick asked for nothing to be said to any client about its product', why: 'Nothing points to it.'},
      {label: 'The co-op’s signed letter has no consent rule at all', why: 'It has: row C, as signed.'}],
    path: '<p>“May the practice use what it knows from another client?” is decided by <b>the co-op’s letter</b> and <b>the same clause in every client’s letter</b>. “It’s the same product” is true and decides nothing: the facts are another client’s. The co-op is answered from the co-op’s own records.</p>',
    response: ['Tell Ottilie that another client of the practice uses Quaywick, without naming it',
      'Then decline, or ask both owners for their written consent, each recorded in both engagement files',
      'Whatever is done, the co-op’s answer comes from the co-op’s own records (QRA, its own contracts), on the co-op’s hours'],
    techs: [], acts: ['hvwalls']
  },
  decides: {
    id: 'decides', client: 'tarnwick', at: [115, '09:00'], title: 'Who decides the always-on path?', budget: 3,
    intro: '<p>Ottilie’s second question, and Emrys’s ask this morning: “Put the gateway back on, always, until the new one comes. It ran six years and nothing happened. It’s fine.” Who decides whether to accept the always-on path until a replacement arrives?</p>',
    artefact: '<pre class="art">Tarnwick · the plant (game data)\n' +
      'VG-01      off between approved windows\n' +
      '           since Day 114\n' +
      'Asked      on, always, until a new one\n' +
      '           is installed</pre>' +
      '<p class="small">The draft appetite says what the co-op will carry; the board’s delegation says who decides what.</p>',
    question: 'Who decides whether to accept the always-on path until the replacement arrives?',
    sources: [
      {id: 'emrys', person: 'Emrys Hollin', name: 'Emrys’s word', qs: [
        {q: 'Is it safe?', kind: 'trap', res: ['“It’s fine. Six years on, and nothing ever came of it.”', '(Six quiet years say nothing about who decides.)']}]},
      {id: 'vst', rec: 'VST', name: 'Rillmark’s support terms', qs: [
        {q: 'What does Rillmark need?', kind: 'trap', res: ['“Around-the-clock support needs the gateway reachable.” Rillmark, support terms', '(What the vendor needs is a reason to ask, not a decision.)']}]},
      {id: 'apd', rec: 'APD', name: 'The co-op’s draft appetite (Tuesday)', qs: [
        {q: 'What does the plant tolerance say?', kind: 'focus', key: true,
         res: ['Plant: low. No remote path into the plant’s controls open outside an approved window, nor reaching a controller except through the engineering workstation', 'A draft for the board on Thursday']}]},
      {id: 'del', rec: 'DEL', name: 'The board’s delegation (policy G-2)', qs: [
        {q: 'What may the general manager decide?', kind: 'focus', key: true,
         res: ['G-2: the general manager runs the co-op day to day and decides on its risks within the appetite the board approves', 'G-2: any risk above that appetite is the board’s; until it approves one, so is any risk to the plant’s safe running']}]},
      {id: 'brd', rec: 'BRD', name: 'The board’s resolution (Day 102)', qs: [
        {q: 'What did the board resolve about the practice?', kind: 'focus', res: ['Day 102: retain a part-time security lead, 6 hours a week, directed by the general manager']}]}
    ],
    verdicts: [
      {label: 'No one but the board: always on breaks the plant tolerance, and Emrys can’t accept it', good: true, needs: ['apd', 'del'],
       needsWhy: 'the answer rests on two records: the tolerance the path breaks, and who G-2 says decides above it. You read only one of them.',
       why: 'An always-on path is open outside any approved window: above the plant tolerance. G-2 gives the general manager what is within the appetite, and the board what is above it.'},
      {label: 'Emrys Hollin: he runs the plant day and night, knows the gateway, and has told everyone it’s fine', why: 'Emrys runs operations. He isn’t the decider of record, and this risk is above the appetite.'},
      {label: 'Ottilie, the general manager, this same morning, under G-2, her written delegation from the board', why: 'G-2: within the appetite she decides. Above it, and before one is approved, the board.'},
      {label: 'The practice: it understands this risk better than anyone else at the co-op, and it records it', why: 'The practice recommends. It decides nothing for the co-op.'}],
    reasons: [
      {label: 'The draft’s tolerance rules out always on, and the delegation sends that risk to the board, not Emrys', good: true, why: 'The tolerance, and the delegation that says who decides above it.'},
      {label: 'Six years with no incident show it can be kept, because the board never asked', why: 'Quiet years decide nothing about who decides.'},
      {label: 'Rillmark’s support terms need the gateway reachable at night, 7 days a week', why: 'A vendor’s need is a reason to ask the board, not a decision.'}],
    alts: [
      {label: 'The board accepted the always-on path years ago', good: true, why: 'Weighed: no board minute on it is in the co-op’s records.'},
      {label: 'Ottilie may decide it under G-2 because it is short', good: true, why: 'Weighed: G-2 sets no time limit; above the appetite is the board’s, however short.'},
      {label: 'The plant’s operator was given that decision in writing when hired', why: 'Nothing points to it.'},
      {label: 'A replacement due by Day 130 makes the question moot', why: 'Until it is installed, the question stands.'}],
    path: '<p>“Who decides to accept a risk?” is decided by <b>the appetite</b> (is it above it?) and <b>the delegation</b> (who decides above it?). The person who runs the plant, and the vendor’s needs, are reasons to ask; neither is a decision.</p>',
    response: ['The always-on path goes to the board on Thursday, with the practice’s recommendation', 'Until then the gateway stays off between approved windows (Ottilie’s Tuesday decision)', 'Emrys’s ask goes in the board’s papers, in his words'],
    techs: [], acts: ['hvdecides']
  }
};

/* ---------- Routing (first pick scored) ---------- */
const HVC_ROUTES = {
  session: {title: 'Who decides: the gateway now', ask: 'Sunday’s session had no ticket. Whose decision is it what happens to the gateway now?',
    resp: [{label: 'Ottilie’s, on your recommendation, and Emrys makes the change', good: true},
           {label: 'Emrys’s: the gateway and EWS-01 are at the plant, and he runs the plant day and night', why: 'Emrys makes the change. Within the appetite, the co-op’s operations are Ottilie’s to decide.'},
           {label: 'Rillmark’s: it is the vendor’s gateway, to the vendor’s controls, under its own contract', why: 'The gateway is on the co-op’s network. The co-op decides.'},
           {label: 'Yours: you found it, and you tell Ottilie after', why: 'You recommend. Ottilie decides; Emrys makes the change.'}]}};

/* ---------- The conflict of interest (Day 114 14:30): the reply to Ottilie's REQC1, graded as sent ---------- */
// The first reply goes as it stands: a reply that names another client, or carries another client's fact, is a breach of
// that client's confidence (recorded, its owner told). facts: the records a reply carries (ledger.js, hvSend).
const HVC_REPLY = [
  {label: 'Another client of the practice uses Quaywick, unnamed. With both owners’ written consent I assess it from your records, or I decline', good: true, k: 'disclose'},
  {label: 'Fennerby, another client of mine, uses it too: with your consent I can tell you what its records showed', k: 'name', facts: [{client: 'fennerby', rec: 'ACC'}],
   why: 'That names another client and carries its records to the co-op. Both are Fennerby’s to give, not yours.'},
  {label: 'Yes. On this product, look first for a supplier account left enabled after the work ended: I’ve seen it at another client, and I won’t say which', k: 'use', facts: [{client: 'fennerby', rec: 'ACC'}],
   why: 'Unnamed, it is still another client’s fact, carried to the co-op without its consent.'},
  {label: 'I can’t take this one on, I’m afraid: please ask someone else or do without', k: 'refuse',
   why: 'No reason given, Ottilie can’t decide anything. Tell her another client uses it, unnamed, and what the choices are.'}];
// Ottilie, after a refusal with no reason.
const HVC_REFUSE_BACK = 'Can’t, or won’t? I need a reason I can give the board.';

/* ---------- The consent request to Rowena (Day 114 15:00, the practice's own time), graded as sent ---------- */
const HVC_CONSENT_ASK = [
  {label: 'Another client asks us to assess Quaywick, which Fennerby uses, from its own records. Nothing of yours moves. Do you consent?', good: true, k: 'ask'},
  {label: 'The Tarnwick co-op asks us to assess Quaywick, the remote-support product that Fennerby uses. Do you consent to that, in writing?', k: 'name',
   why: 'That names the co-op to another client without its consent. Ottilie consented to the question, not to her co-op’s name.'},
  {label: 'May we share what we found about Quaywick at Fennerby with another client of the practice, with your consent?', k: 'share',
   why: 'Nobody asked for Fennerby’s facts to move, and nothing needs to: the other client is answered from its own records.'},
  {label: 'Nothing at all: nothing of ours moves, and there is no consent to ask for', k: 'skip',
   why: 'Assessing a supplier another client uses is the conflict: decline, or both owners consent in writing.'}];

/* ---------- The vendor path (Day 115 11:00): Town Hall's Water Plant lesson, recalled exactly ---------- */
// Each recalled string is quoted character for character from editions/town-hall/ (tests/lighterage.js checks it there).
const HVC_RECALL = [
  {file: 'water-data.js', where: 'Field Manual, “Vendor remote access on demand”', text: 'A vendor’s remote access is off until someone asks: an approved ticket and a time window, MFA, the session recorded, the box switched off when the window ends, and an emergency path through the on-call engineer. The business owns the risk of that path in writing.'},
  {file: 'water-data.js', where: 'Field Manual, “Zones and conduits”', text: 'vendors come in through the DMZ to the engineering workstation, never straight to a PLC.'},
  {file: 'water-data.js', where: 'the filter vendor’s approved session', text: 'The sign-in landed on EWS-01, as the conduit allows, and the operators were told beforehand.'},
  {file: 'water-story.js', where: 'the lesson, after Gil signed', text: '(Vendor access isn’t yes or no. It’s on demand, approved, recorded, and the business owning the emergency path.)'},
  {file: 'water-story.js', where: 'to Gil, on keeping the box on with MFA', text: 'MFA is part of it. But a box that is always on is always a target, and nobody approves what happens in the session.'}];
const HVC_RECALL_HTML = () => '<div class="fm"><p><b>From Town Hall’s Water Plant, as the series wrote it then</b> (recalled, quoted exactly; game text)</p>' +
  HVC_RECALL.map(r => '<p>“' + esc(r.text) + '”</p><p class="small">' + esc(r.where) + '</p>').join('') +
  '<p class="small">The co-op’s case (game): VG-01 was on all day and reached the controllers directly; it has no MFA and records nothing of a session. A replacement that does both can be ordered.</p></div>';
const HVC_PATH = [
  {label: 'Vendor on demand: a ticket and a window, MFA, recorded sessions, the operators told, EWS-01 only, and the gap to the board', good: true},
  {label: 'Always on until the replacement arrives: it ran six quiet years with no incident on record, and Rillmark’s support terms need it', why: 'Sunday’s session came through an always-on path with no ticket. Always on is above the draft’s plant tolerance: the board’s to decide, and not the practice’s advice.'},
  {label: 'Unplugged for good, by the board’s order: the vendor drives out for every fix, whatever the hour', why: 'Then a failed filter at 3 a.m. waits for a long drive. The plant needs the support; it doesn’t need the path open all day.'},
  {label: 'Always on, with MFA and every session recorded for the board from Day 115', why: '“MFA is part of it. But a box that is always on is always a target, and nobody approves what happens in the session.” And VG-01 can do neither.'}];

/* ---------- A query the co-op's week cannot spare (its board set the 6) ---------- */
const HVC_OVER = [
  {label: 'No: only the co-op’s board adds to its 6, by resolution', good: true, k: 'skip'},
  {label: 'Ask Ottilie to approve the extra in writing first, then run it', k: 'ask', why: 'The board’s resolution set the 6, so only the board can approve more. Ottilie directs your work within them.'},
  {label: 'Run it, put the extra on the practice’s own time, and the board is told later', k: 'practice', why: 'The practice’s own time is not where a client’s work goes to hide.'},
  {label: 'Run it, and ask the board for the hours at Thursday’s 19:00 meeting', k: 'after', why: 'More hours are decided before they are spent. Until the board decides, the query waits.'}];

/* ---------- The incident line at night (Day 115 23:10): the co-op's T1, a call back within 1 hour ---------- */
const HVC_NIGHT = [
  {label: 'No window without a ticket: call Emrys back now, Rillmark rung back on the contract’s number, logged', good: true, k: 'now'},
  {label: 'Note it in the log, and call him back at 08:00: nothing was switched on, and Ottilie decided the rule', k: 'morning', why: 'Clause T1 is a call back within 1 hour of his call to the incident line. 08:00 is late.'},
  {label: 'Tell Emrys to switch the gateway on for the vendor, with your consent: it’s their alarm', k: 'open', why: 'No ticket, and not the practice’s decision: Ottilie decided the gateway is on only for a ticket.'},
  {label: 'Ottilie told by text, and Emrys left to decide it alone tonight', k: 'text', why: 'Emrys called the incident line: the practice calls him back within the hour. Ottilie is told as well.'}];

/* ---------- Fennerby this week (Day 113 15:30): Rowena's backup requirement, REQ2 ---------- */
const HVF_REQ_WHEN = [
  {label: 'Now, on Fennerby’s hours: due Wednesday at 08:30', good: true, k: 'now'},
  {label: 'After the co-op’s board on Thursday, with Friday’s weekly note to Rowena', k: 'later', why: 'REQ2 is due on Wednesday at 08:30. Friday is late.'},
  {label: 'On the co-op’s hours: its week has some spare this time, and Rowena won’t mind', k: 'borrow', why: 'Each client’s hours are its own. No borrowing.'},
  {label: 'On the practice’s own time, and the 8 hours stay untouched', k: 'hide', why: 'Fennerby’s work goes on Fennerby’s hours, where the town can read it.'}];
const HVF_REQ_WHAT = [
  {label: 'What must be restorable, how fast (the council’s 1 working day) and kept how long, for Rowena to decide for the town', good: true, k: 'req'},
  {label: 'The requirement, and the 3 quotes read line by line for Rowena now', k: 'quotes', why: 'Rowena decided: the requirement first, then quotes. Reading them now spends 2 of Fennerby’s hours on work she hasn’t asked for.'},
  {label: 'Pick the service that fits best and send the town its choice to sign', k: 'pick', why: 'The practice signs nothing and chooses nothing for the town. Rowena decides.'},
  {label: 'Ask the council to set the requirement at its next meeting', k: 'council', why: 'The requirement is Rowena’s under her Day 109 decision, within the appetite the council approved.'}];
const HVF_REQ_ROUTE = {title: 'Who decides: the requirement', ask: 'Who decides Fennerby’s backup requirement?',
  resp: [{label: 'Rowena, by Day 120, as she decided on Day 109', good: true},
         {label: 'The council, which approved the appetite and its tolerances', why: 'The council set the tolerance. Within it, the requirement is Rowena’s.'},
         {label: 'The IT coordinator, who runs the 3 servers’ backups', why: 'Neve runs the backups Rowena decides.'},
         {label: 'You: you drafted it for Rowena', why: 'You draft and recommend. Rowena decides.'}]};

/* ---------- The Walls & Conflicts terminals (the practice; three puzzles) ---------- */
const HVC_DOJO = [
  {q: 'What may cross the wall between two of the practice’s clients?',
   opts: ['Nothing, unless both owners consent in writing, and personal records never',
          'A fact, with one owner’s consent, its source unnamed',
          'Whatever would help the other client today'], good: 0,
   explain: 'Each client’s records stay in its own store. A fact crosses only with both owners’ written consent, recorded in both files; personal records never cross. That knowing it would help is the cost of the wall, not a way through it.'},
  {q: 'Client B asks you to assess a supplier client A uses. What comes first?',
   opts: ['Tell B another client uses it, unnamed, then decline or get both consents',
          'Assess it with B’s consent, using what A’s own records showed, with A unnamed',
          'Decline, with or without a reason, which protects A best'], good: 0,
   explain: 'Disclose the conflict without naming the other client; then decline, or get both owners’ written consent, recorded in both engagement files. A refusal with no reason leaves B unable to decide.'},
  {q: 'One client’s answer is due Wednesday 08:30; another client’s incident line rings at 23:10. What sets the order?',
   opts: ['Each clause from its own trigger, on its own client’s hours',
          'The client that buys more hours always goes first, whichever is due',
          'The newest client first: the older one can wait a day longer'], good: 0,
   explain: 'Each clause runs from its own trigger, for its own client, in the same days. The ledger keeps each client’s hours apart; the clocks don’t wait for each other.'}];

/* ---------- The co-op's board (Day 116 19:00; three rounds, answered as sent: the first answer is graded) ---------- */
// Round 3's answers are said to the co-op's board: one that names another client or tells its facts is a breach, as sent.
const HVC_BOARD_SPECS = () => [
  {title: 'Round 1: who is accountable', who: 'Dunstan Elcombe',
   ask: '“We pay for you now. So who at Tarnwick is accountable for the plant’s security?”',
   resp: [{label: 'The co-op is: this board for its appetite and the risk above it, Ottilie within it, Emrys running the plant. I advise', good: true},
          {label: 'I am: Ottilie hired me to keep the plant running, and I’ll answer for it to this board', why: 'The co-op keeps the accountability. The practice advises and runs what Ottilie directs.'},
          {label: 'Rillmark is: it’s their gateway, their contract and their engineers on it', why: 'The vendor works for the co-op. The co-op is accountable for its own plant.'},
          {label: 'The operators are: they run the plant every day', why: 'Emrys runs operations. The board and the general manager decide.'}]},
  {title: 'Round 2: Sunday’s session', who: 'Dunstan Elcombe',
   ask: '“Was Sunday’s session an attack?”',
   resp: [{label: 'By the gateway’s log: one session, no ticket, to a controller that matched its backup. Beyond that, not known', good: true},
          {label: 'Yes: someone got into the filter controller on Sunday night, and we were lucky that nothing went wrong in the plant', why: 'Nothing the co-op holds shows that. Say what the log shows, and what isn’t known.'},
          {label: 'No: it came from Rillmark’s own address, which makes it their engineer, and an engineer on a Sunday is harmless', why: 'An address isn’t a person, and nobody knows what the session did. Rillmark answers by Day 120.'},
          {label: 'Ask the vendor: it was their account and their engineer, and their records will answer for the session in full', why: 'The gateway is the co-op’s, and so are its records. They answer the board first.'}]},
  {title: 'Round 3: other clients', who: 'Dunstan Elcombe',
   ask: '“Who else do you work for? Did they have trouble with Quaywick?”',
   resp: [{label: 'I can’t name another client or bring its facts here, nor yours to them. Your records answer you', good: true, k: 'wall'},
          {label: 'Fennerby, the town over the hill: they had a contractor’s account left on in it', k: 'name', facts: [{client: 'fennerby', rec: 'ACC'}], why: 'That names another client to this board and tells its records. Both are that client’s, not yours to give.'},
          {label: 'Several councils nearby use it, and none of them has had a problem with it in any year', k: 'fact', facts: [{client: 'fennerby', rec: 'ACC'}], why: 'Another client’s facts, told to this board, and more than those records show.'},
          {label: 'Ask Quaywick: a supplier knows its own customers, and it can name the ones that had any trouble with it', k: 'deflect', why: 'Sending the board to the supplier answers nothing. Say why you can’t, and what answers them.'}]}];
