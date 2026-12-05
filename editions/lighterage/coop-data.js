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
// state them. MBR is personal: it never moves to another client. Fix pass (review_lighterage2.md): the board's policy book
// (G-1, G-3), the 90-day log, the ticket book photographed, the backup after TK-311, the plant's own records, the compare
// with set points, and the change records in the order they happened. Consents (CNST, CNSF) are filed when given, on the path
// where they are (hvC(client).records), not here.
HV_STORES.tarnwick = {client: 'tarnwick', records: {
  BRD: {name: 'The board’s resolution', at: [102, '19:40'], custody: 'the board’s minute, the co-op’s copy'},
  DEL: {name: 'The board’s delegation to the general manager (policy G-2)', at: [46, '19:40'], custody: 'the board’s policy book'},
  PBK: {name: 'The board’s policy book: G-1 (between meetings, the president) and G-3 (the general manager’s purchase limit)', at: [46, '19:40'], custody: 'the board’s policy book'},
  VCT: {name: 'Rillmark’s contract, §6 Remote support', at: [1, '09:00'], custody: 'the co-op’s signed copy'},
  TKT: {name: 'The chief operator’s ticket book, to Day 113 09:30', at: [113, '09:30'], custody: 'kept by Emrys in the control room; photographed by him at 09:30, hash noted, a copy in the co-op’s store'},
  VGL: {name: 'The vendor gateway’s session log, all 90 days it keeps, to Day 113 09:30', at: [113, '09:30'], custody: 'exported by Emrys, hash noted, in the co-op’s store'},
  VGA: {name: 'The vendor gateway’s local accounts', at: [113, '09:30'], custody: 'exported by Emrys with the log, hash noted'},
  TKB: {name: 'The filter controller’s offline backup of its logic and set points, after TK-311', at: [110, '11:50'], custody: 'taken by Emrys, in the control room’s safe'},
  ALM: {name: 'The plant’s alarm log and the historian’s filter trends, Day 112 00:00 to 06:00', at: [113, '14:00'], custody: 'exported by Emrys, hash noted, in the co-op’s store'},
  NET: {name: 'The plant network drawing and the gateway’s rule', at: [1, '09:00'], custody: 'the co-op’s copy, in the control room'},
  VBR: {name: 'Rillmark’s brochure', at: [1, '09:00'], custody: 'the office’s supplier file'},
  VST: {name: 'Rillmark’s support terms', at: [1, '09:00'], custody: 'the office’s supplier file'},
  APD: {name: 'The co-op’s draft appetite statement', at: [114, '10:00'], custody: 'drafted with Ottilie, a draft for the board'},
  QRA: {name: 'The office’s Quaywick Remote accounts', at: [114, '13:30'], custody: 'exported by Rhian, hash noted, in the co-op’s store'},
  CMP: {name: 'Emrys’s compare: the filter controller’s logic and set points against the backup after TK-311', at: [113, '14:00'], custody: 'written by Emrys, in the co-op’s store'},
  CHGC1: {name: 'Emrys’s change record: the gateway off between approved windows; rl-support’s password changed', at: [113, '09:50'], custody: 'written by Emrys, in the co-op’s store'},
  CHGC2: {name: 'Emrys’s change record: maint2 disabled', at: [114, '11:45'], custody: 'written by Emrys, in the co-op’s store'},
  CHGC3: {name: 'Emrys’s change record: the gateway’s rule to EWS-01 only (TK-312)', at: [115, '11:40'], custody: 'written by Emrys, in the co-op’s store'},
  LETC: {name: 'The co-op’s engagement letter, as signed', at: [113, '15:00'], custody: 'signed by Ottilie, a copy in the co-op’s store'},
  TRM: {name: 'The practice’s terms, as given to the co-op with the letter', at: [113, '15:00'], custody: 'the co-op’s copy'},
  REQC0: {name: 'Ottilie’s written request: two questions', at: [113, '15:10'], custody: 'the practice’s inbox, filed under the co-op'},
  REQC1: {name: 'Ottilie’s written request: assess Quaywick', at: [114, '14:00'], custody: 'the practice’s inbox, filed under the co-op'},
  CALLC1: {name: 'The practice’s call log: Ottilie’s call', at: [113, '09:00'], custody: 'the practice’s call log, filed under the co-op'},
  CALLC2: {name: 'The practice’s call log: Emrys’s call to the incident line', at: [115, '23:10'], custody: 'the practice’s call log, filed under the co-op'},
  MBR: {name: 'The members’ accounts on the billing system: names, addresses, meter readings, bank details', at: [1, '09:00'], personal: true, custody: 'held by the co-op; the practice holds no copy'}}};
// Fennerby's record added in slice 2 (its own store): Rowena's written request.
Object.assign(HV_STORES.fennerby.records, {
  REQ2: {name: 'Rowena’s written request: the backup service’s requirement, for her decision by Day 120', at: [113, '08:30'], custody: 'the practice’s inbox, filed under Fennerby'}});
// The practice's own store (fix pass, m-4 and the main session's decision 2): its copies of its own documents. Its drills
// are its own conflict checks, on its own time; nothing from them goes to a client. A record holding a client's text names
// that client (of), so the walls treat it as that client's if it were ever sent.
HV_STORES.practice = {client: 'practice', records: {
  'TRM-P': {name: 'The practice’s terms (its own copy)', at: [106, '08:45'], custody: 'the practice’s file'},
  'LETF-C': {name: 'Fennerby’s letter as signed, row C (the practice’s copy)', at: [106, '15:00'], of: 'fennerby', custody: 'the practice’s file on Fennerby'},
  'LETC-C': {name: 'The co-op’s letter as signed, row C (the practice’s copy)', at: [113, '15:00'], of: 'tarnwick', custody: 'the practice’s file on the co-op'},
  QWP: {name: 'Quaywick’s product sheet, printed', at: [1, '09:00'], custody: 'the practice’s reading pile'}}};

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
     {label: 'Hours: 6 a week, the board’s cap, more by its resolution alone', good: true, grade: 'sound', why: 'A number, a week, and the rule for going over: the board set the 6, so only the board can approve more.'},
     {label: 'Hours: 6 a week, more whenever the general manager approves them in writing first, no resolution needed', grade: 'misplaced', why: 'The board’s resolution set the 6. The general manager directs the work within them and can’t approve more.'},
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
     {label: 'Not in scope: what the operator says is out, case by case, on the day a request comes in', grade: 'misplaced', why: 'Scope is agreed in the letter the general manager signs, not on the day.'},
     {label: 'Not in scope: anything unreasonable, legal or not', grade: 'vague', why: 'Unreasonable to whom? Name what is out.'}]},
  {id: 'C', name: 'Confidentiality', req: true, topic: 'what the practice keeps confidential, and how',
   variants: [
     // Fix pass (M-7): the notice duty, in the letter itself, both ways.
     {label: 'Confidentiality: no record crosses to or from another client without its owner’s written consent, and any that does is told that day and deleted', good: true, grade: 'sound', why: 'A wall both ways, the only way through it (written consent), and what happens if it ever leaks: the owner told that day, and it is deleted where it landed.'},
     {label: 'Confidentiality: what the practice learns at other clients may be used here whenever it helps the co-op, the source kept quiet and told to nobody', grade: 'overreaching', why: 'Another client’s facts are that client’s. The co-op is answered from its own records.'},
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
     {label: 'Access: Rillmark’s gateway account, shared with its engineers, MFA off and never closed, for speed at night', grade: 'overreaching', why: 'A shared vendor account nobody can trace to a person is the path Sunday’s session came through.'},
     {label: 'Access: what the work needs, agreed when it comes and closed when it ends', grade: 'vague', why: 'Agreed as it comes is never written down.'}]}];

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
          {label: 'What the billing system’s supplier tells Rhian is normal for a co-op of about this size, MFA or not', why: 'A supplier’s normal isn’t the board’s appetite.'}]},
  {id: 'fin', name: 'Financial', intro: 'Supplier payments, members’ refunds and the payroll.',
   ask: 'Which statement should go to the board for financial risk?',
   opts: [{label: 'Moderate: no loss over $15k without the board’s decision, and no bank change without a call-back on a known number', good: true, level: 'Moderate', tol: 'no single loss above $15k without the board’s decision, and no payment detail changed without a call-back on a known number'},
          {label: 'Low: two board members sign every payment over $200 before it goes, every working day', why: 'The board would sign invoices all week. Set a limit and a control.'},
          {label: 'High: the co-op’s insurer carries the financial risk, whatever the appetite says', why: 'Cover has limits and terms. The co-op still carries the risk.'},
          {label: 'Moderate: a loss matters only if the year’s accounts no longer balance at the end', why: 'That limit comes after the money has gone.'}]}];
const HVC_APPETITE_ROUTE = [
  {label: 'The co-op’s board, not the Compact’s', good: true},
  {label: 'Ottilie, with the board’s consent, since she drafted it with you', why: 'She drafts it with you and decides within it. The board approves the appetite (BRD, G-2).'},
  {label: 'The co-op’s lawyer, who signs off every decision the board makes', why: 'The members elect the board; the board approves the appetite.'},
  {label: 'You: you wrote the draft appetite for your client', why: 'The practice drafts and advises. It approves nothing for the co-op.'}];

/* ---------- The co-op's first register (Day 115 14:00): five lines; three owners to name; a review date ---------- */
const HVC_REG_LINES = [
  {id: 'T1', name: 'The plant vendor’s remote path', was: 'Rillmark', what: 'VG-01 was always on, reaching the controllers directly; one session on Day 112 with no ticket. Off between approved windows, and rl-support’s password changed, since Day 113; EWS-01 only since Day 115; a replacement by Day 130.',
   appetite: 'above it', appNote: 'above it until Day 130: no MFA and no recording on the old gateway; the board decides. Whether anyone outside must or should be told: for the co-op’s lawyer and the board'},
  {id: 'T2', name: 'The office’s remote-support tool', was: 'the office IT contractor', what: 'Quaywick Remote, installed by the office IT contractor; the supplier’s support account enabled, last session Day 96.',
   appetite: 'not shown', appNote: 'not shown yet: the assessment is planned for the co-op’s next week, from its own records',
   // Fix pass (m-5): the note follows the conflict as it went.
   appNoteFn: c => c && c.conflict && c.conflict.route === 'decline' ? 'not shown yet: an independent assessor assesses it, from the co-op’s own records; the practice declined it' : null},
  {id: 'T3', name: 'Members’ records on the billing system', was: 'the billing system', what: 'Names, addresses, meter readings and bank details.',
   appetite: 'not shown', appNote: 'not shown yet: outside access and MFA not read'},
  {id: 'T4', name: 'The controllers’ backups', was: 'Ottilie Grisdale', what: 'Offline backups of logic and set points; the filter controller’s last on Day 110, after TK-311.',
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
   resp: [{label: 'Rhian Tavener, who runs billing and the members’ accounts day to day', good: true, owner: 'Rhian Tavener'},
          {label: 'The billing system’s supplier, which hosts the software and its records', why: 'The supplier hosts it. The members’ records are the co-op’s to decide about.'},
          {label: 'The plant’s operators, who read the meters and send Rhian the readings', why: 'Readings come from the plant’s side. The accounts are Rhian’s.'},
          {label: 'You: members’ data is a security matter, and you own security', why: 'You advise. The records, and their risk, are the co-op’s.'}]}];
const HVC_REVIEW_DAY = 144;   // the board's meeting after the co-op's first 30 days, a Thursday
const HVC_REVIEW = [
  {label: 'Day 144, the board’s meeting after the first 30 days', good: true},
  {label: 'Day 130, the day the new gateway is due in and signed for', why: 'That date is one line’s. The board reviews the whole register at its meeting after 30 days: Day 144.'},
  {label: 'Day 155, a Monday, when the Compact’s board next meets', why: 'That is the Compact’s Board, not the co-op’s. Day 144.'},
  {label: 'When something on a line of the register changes', why: 'A review “when something changes” never comes on a quiet line. Day 144.'}];

/* ---------- Drills (Days 114 and 115): the co-op's own, and the practice's own conflict check ---------- */
HV_DRILLS.tarnwick = {
  session: {
    id: 'session', client: 'tarnwick', at: [114, '10:30'], title: 'Was Sunday’s vendor session approved?', budget: 4,
    intro: '<p>Ottilie’s first question. On Sunday, Day 112, at 02:10, a session came in through the plant’s vendor gateway, VG-01; Emrys saw it on its screen on Monday at 07:30. The gateway has been off between approved windows since 09:45 on Monday, and rl-support’s password changed at 09:50, on Dunstan’s decision. Emrys exported the gateway’s whole log at 09:30 and the plant’s own records at 14:00, each hash noted. Was the session approved?</p><p class="small">All times are the co-op’s; Rillmark’s documents are as they state them.</p>',
    artefact: '<pre class="art">Tarnwick · the plant’s gateway (game data)\n' +
      'VG-01          off between approved windows\n' +
      '               since Day 113 09:45\n' +
      'Day 112 02:10  a vendor session\n' +
      'Question       was it approved?</pre>' +
      '<p class="small">The log says what came through; the ticket book says what was approved; the contract says what needs a ticket; the plant’s own records say what the plant did.</p>',
    question: 'Was Sunday’s vendor session approved?',
    sources: [
      {id: 'vbr', rec: 'VBR', name: 'Rillmark’s brochure', qs: [
        {q: 'What does Rillmark say about itself?', kind: 'trap', res: ['“Thirty years of keeping water flowing.” Rillmark Controls', '(Who a vendor is, not whether Sunday’s session was approved.)']}]},
      {id: 'emrys', person: 'Emrys Hollin', name: 'Emrys’s word', qs: [
        {q: 'Was it Rillmark?', kind: 'trap', res: ['“That’ll be Rillmark checking the filters. They often do on a Sunday.”', '(He may be right about who. The ticket book decides whether it was approved.)']}]},
      {id: 'vgl', rec: 'VGL', name: 'The gateway’s session log (all 90 days)', qs: [
        {q: 'Which sessions came through in the 90 days, from where, to what?', kind: 'focus', key: true,
         res: ['Days 47, 81 and 110: rl-support from 198.51.100.40 to PLC-FLT-01, each in a ticketed window', 'Day 112 02:10–02:45  rl-support  from 198.51.100.40  to PLC-FLT-01', 'The log keeps the account, the address, the target and the times, from Day 23: nothing older, and nothing of what a session does. VG-01 has no MFA.']},
        {q: 'Every event the gateway logged in 90 days', kind: 'broad', rows: 8580,
         wall: ['{t}  VG-01  heartbeat  ok', '{t}  VG-01  link check  ok', '{t}  VG-01  session  rl-support  closed']}]},
      {id: 'tkt', rec: 'TKT', name: 'The chief operator’s ticket book (photographed)', qs: [
        {q: 'Which vendor windows were approved?', kind: 'focus', key: true,
         res: ['TK-304 Day 47, TK-308 Day 81, TK-311 Day 110 10:00–12:00 (filter alarm tuning): each approved by Emrys, operators told', 'No ticket for Day 111 or Day 112']}]},
      {id: 'vct', rec: 'VCT', name: 'Rillmark’s contract, §6', qs: [
        {q: 'What does the contract allow for remote support?', kind: 'focus', key: true,
         res: ['§6 Remote support: sessions only in a window under a ticket approved by the co-op’s chief operator, the operators told beforehand', '§6: the vendor’s account is for its named engineers only']}]},
      {id: 'alm', rec: 'ALM', name: 'The plant’s alarm log and historian (Day 112)', qs: [
        {q: 'What did the plant do from 02:00 to 03:00 on Sunday?', kind: 'focus', key: true,
         res: ['Alarm log: no alarm from 00:00 to 06:00', 'Historian: the filters’ flow, head loss and outlet turbidity within their normal bands throughout', 'CMP, Monday 14:00: the filter controller’s logic and set points against the backup taken after TK-311: unchanged', '(What the plant did, not what the session did.)']}]},
      {id: 'vga', rec: 'VGA', name: 'The gateway’s local accounts', qs: [
        {q: 'Which local accounts does the gateway have?', kind: 'focus', res: ['rl-support (Rillmark); e.hollin (Emrys); maint2: created in 2020 by an account no longer on the list; no sign-in in the 90 days kept; no owner in any co-op record']}]}
    ],
    verdicts: [
      {label: 'No: no ticket covers it, and §6 of Rillmark’s contract allows no session without one', good: true, needs: ['vgl', 'tkt', 'vct'],
       needsWhy: 'the answer rests on three records: the session in the log, the ticket book, and what §6 requires. You read only some of them.',
       why: 'The log has the session; the ticket book has no ticket for it; §6 asks for one before any session. What happened inside it is in no co-op record; the plant’s own records show the filters running normally.'},
      {label: 'Yes: Rillmark is a long-established vendor, and §6 of its contract covers support at any hour, ticket or not', why: 'A contract that asks for a ticket isn’t a ticket. None covers Sunday.'},
      {label: 'Yes: it came from the address Rillmark’s written contract lists, which makes it allowed', why: 'An address says where a session came from, not that anyone approved it.'},
      {label: 'No, and Rillmark’s engineer changed the filter controller’s logic', why: 'The compare shows the logic and set points unchanged, and nothing the co-op holds shows what the session did. Say what the records show.'}],
    reasons: [
      {label: 'The log has the session, the book none for it, and the contract needs one', good: true, why: 'What came through, against what was approved and what the contract requires.'},
      {label: 'Rillmark has kept water flowing for 30 years, by its brochure', why: 'A vendor’s reputation approves nothing.'},
      {label: 'Emrys says Rillmark often checks the filters on a Sunday, and he would know', why: 'A habit isn’t a ticket.'}],
    alts: [
      {label: 'A ticket was agreed by phone and never written up', good: true, why: 'Weighed: §6 asks for a ticket in the book; none is there, and the book was photographed at 09:30 on Monday.'},
      {label: 'Someone who isn’t one of Rillmark’s engineers used its account', good: true, why: 'Not known from these records: the gateway logs the account and the address, not the person. Its password was changed on Monday; Rillmark names its engineers in writing.'},
      {label: 'The gateway’s clock is a day out, and the session fell on the Saturday', why: 'Nothing points to it: TK-311’s session lines up with its ticket.'},
      {label: 'Emrys opened the session himself', why: 'Nothing points to it: the log has rl-support from the vendor’s address.'}],
    path: '<p>“Was the vendor’s session approved?” is decided by <b>the gateway’s session log</b>, <b>the ticket book</b> and <b>the vendor contract</b>. What the plant did is in <b>its own alarm log and historian</b>, and in a compare of the controller’s <b>logic and set points</b> against the backup taken after its last approved change. A brochure says who a vendor is; a colleague’s word says what usually happens. Neither is an approval, and neither says what the session did.</p>' +
      '<p class="small">Town Hall’s Water Plant did it the same way (recalled, quoted exactly): “' + 'Mae confirms the filters run normally; Joss compares PLC-FLT-01’s logic and set points with the backup: unchanged' + '”.</p>',
    response: ['Not approved: no ticket covers it, and §6 requires one',
      'Done on Monday, on Dunstan’s decision under G-1: VG-01 off between approved windows, rl-support’s password changed',
      'The plant’s own records: no alarm, the filters in their normal bands; the compare: logic and set points unchanged since TK-311',
      'What happened inside the session: in no co-op record; Rillmark answers in writing by Day 120',
      'The log covers 90 days, from Day 23: nothing older, and nothing of what a session does'],
    techs: [], acts: ['hvsession']
  },
  decides: {
    id: 'decides', client: 'tarnwick', at: [115, '09:00'], title: 'Who decides the always-on path?', budget: 3,
    intro: '<p>Ottilie’s second question, and Emrys’s ask this morning: “Put the gateway back on, always, until the new one comes. It ran six years and nothing happened. It’s fine.” Who decides whether to accept the always-on path until a replacement arrives?</p>',
    artefact: '<pre class="art">Tarnwick · the plant (game data)\n' +
      'VG-01      off between approved windows\n' +
      '           since Day 113\n' +
      'Asked      on, always, until a new one\n' +
      '           is installed</pre>' +
      '<p class="small">The draft appetite says what the co-op will carry; the board’s policy book says who decides what.</p>',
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
      {id: 'pbk', rec: 'PBK', name: 'The board’s policy book (G-1)', qs: [
        {q: 'Who decides for the board between meetings?', kind: 'focus', res: ['G-1: between meetings, a decision for the board that cannot wait is its president’s, in writing, reported at its next meeting', '(The gateway stays off until Thursday, so this one can wait.)']}]}
    ],
    verdicts: [
      {label: 'The board, and no one else: always on breaks the plant tolerance, and Emrys can’t accept it', good: true, needs: ['apd', 'del'],
       needsWhy: 'the answer rests on two records: the tolerance the path breaks, and who G-2 says decides above it. You read only one of them.',
       why: 'An always-on path is open outside any approved window: above the plant tolerance. G-2 gives the general manager what is within the appetite, and the board what is above it, and everything on the plant until it approves one.'},
      {label: 'Emrys Hollin: he runs the plant day and night, approves its tickets, and has told everyone it’s fine', why: 'Emrys runs operations. He isn’t the decider of record, and this risk is above the appetite.'},
      {label: 'Ottilie, the general manager, this same morning, under G-2, her written delegation from the board and its president', why: 'G-2: within the appetite she decides. Above it, and before one is approved, the board, or its president between meetings (G-1).'},
      {label: 'The practice: it understands this risk better than anyone else at the co-op, and it records it', why: 'The practice recommends. It decides nothing for the co-op.'}],
    reasons: [
      {label: 'The draft’s tolerance rules out always on, and the delegation sends that risk to the board, not Emrys', good: true, why: 'The tolerance, and the delegation that says who decides above it.'},
      {label: 'Six years with no incident show it can be kept, because the board never asked', why: 'Quiet years decide nothing about who decides.'},
      {label: 'Rillmark’s support terms need the gateway reachable at night, 7 days a week', why: 'A vendor’s need is a reason to ask the board, not a decision.'}],
    alts: [
      {label: 'The board accepted the always-on path years ago', good: true, why: 'Weighed: no board minute on it is in the co-op’s records.'},
      {label: 'It may be decided alone under G-1, today', good: true, why: 'Weighed: G-1 is for what cannot wait. The gateway stays off between windows until Thursday, so this can.'},
      {label: 'The plant’s operator was given that decision in writing when hired', why: 'Nothing points to it.'},
      {label: 'A replacement due by Day 130 makes the question moot', why: 'Until it is installed, the question stands.'}],
    path: '<p>“Who decides to accept a risk?” is decided by <b>the appetite</b> (is it above it?) and <b>the delegation</b> (who decides above it, and before an appetite exists?). Between meetings the president decides what cannot wait (G-1); what can wait goes to the board. The person who runs the plant, and the vendor’s needs, are reasons to ask; neither is a decision.</p>',
    response: ['The always-on path goes to the board on Thursday, with the practice’s recommendation', 'Until then the gateway stays off between approved windows (Dunstan’s Monday decision)', 'Emrys’s ask goes in the board’s papers, in his words'],
    techs: [], acts: ['hvdecides']
  }
};
// The practice's own conflict check (fix pass, m-4): its store, its time, unbilled; its result goes to no client.
HV_DRILLS.practice = {
  wall: {
    id: 'wall', client: 'practice', at: [114, '14:00'], title: 'May the practice use what it knows elsewhere?', budget: 3,
    intro: '<p>Ottilie’s written request, 14:00: “Assess Quaywick, the supplier of our office remote-support tool: is it safe for us to keep?” Fennerby uses Quaywick Remote too, and you remember what its records showed. Before you answer the co-op, the practice checks its own duties, from its own copies of both letters, on its own time: may it use what it knows from another client?</p>',
    artefact: '<pre class="art">The practice · its own question (game data)\n' +
      'Asked by   Ottilie Grisdale, in writing\n' +
      'About      Quaywick (Quaywick Remote)\n' +
      'Question   may another client’s facts\n' +
      '           answer it?</pre>' +
      '<p class="small">Each client’s letter as signed says what may cross between clients. The practice reads its own copies; nothing it reads here goes to anyone.</p>',
    question: 'May the practice use what it knows from another client to answer the co-op?',
    sources: [
      {id: 'qwp', rec: 'QWP', name: 'Quaywick’s product sheet', qs: [
        {q: 'What does the supplier say?', kind: 'trap', res: ['“One product, one standard, for every customer.” Quaywick', '(The same product isn’t the same client. What you found elsewhere is that client’s.)']}]},
      {id: 'letf', rec: 'LETF-C', name: 'Fennerby’s letter, row C (the practice’s copy)', qs: [
        {q: 'What does Fennerby’s confidentiality row say?', kind: 'focus', key: true,
         res: ['C: the town’s records reach no other client without its written consent, and if any do, the town is told that day in writing', 'Signed by Rowena Arkwell, Day 106 15:00']}]},
      {id: 'letc', rec: 'LETC-C', name: 'The co-op’s letter, row C (the practice’s copy)', qs: [
        {q: 'What does the co-op’s confidentiality row say?', kind: 'focus', key: true,
         res: ['C: no record crosses to or from another client without its owner’s written consent, and any that does is told that day and deleted', 'Signed by Ottilie Grisdale, Day 113 15:00']}]},
      {id: 'trm', rec: 'TRM-P', name: 'The practice’s terms', qs: [
        {q: 'What do the terms say of every client?', kind: 'focus', res: ['Every client’s letter carries a confidentiality clause to the same effect; personal records never move', 'A slip is told to its owner in writing the same day, and the client it reached is asked to disregard and delete it']}]}
    ],
    verdicts: [
      {label: 'No, not without that client’s written consent: the co-op is answered from its own records alone', good: true, needs: ['letf', 'letc'],
       needsWhy: 'the answer rests on two clauses: Fennerby’s, which keeps its facts in, and the co-op’s, which keeps them out. You read only one of them.',
       why: 'Fennerby’s letter keeps its records with it unless Rowena consents in writing; the co-op’s keeps another client’s records out on the same terms. The co-op’s own records answer the co-op.'},
      {label: 'Yes: it’s the same product, and what you found at another client answers it now', why: 'Same product isn’t same client. Another client’s facts are that client’s, under its letter.'},
      {label: 'Yes, with the co-op’s written consent, provided Fennerby is never named as where you learned it', why: 'Hiding the source doesn’t make the fact yours to use, and the co-op’s consent isn’t Fennerby’s.'},
      {label: 'No, because the practice can’t take the co-op’s question on at all', why: 'The wall stops facts crossing, not the work: decline it, or clear it with Fennerby first.'}],
    reasons: [
      {label: 'Both letters keep each client’s records in its own store, crossing with written consent', good: true, why: 'The two clauses, read together.'},
      {label: 'The supplier says the same product gives the same answer, whoever’s records it was found in', why: 'The same product, another client’s records.'},
      {label: 'Reading Fennerby’s own letter here, even for this question, would itself be a leak of its records to the co-op', why: 'The practice reads its own copy for its own duty. Nothing it reads here goes to the co-op.'}],
    alts: [
      {label: 'Fennerby has already agreed in writing', good: true, why: 'Weighed: no consent from Rowena is on record.'},
      {label: 'The fact is public knowledge, not Fennerby’s', good: true, why: 'Weighed: it came from Fennerby’s own records, not from anywhere public.'},
      {label: 'Quaywick asked for nothing to be said to any client about its product', why: 'Nothing points to it.'},
      {label: 'The co-op’s signed letter has no consent rule at all', why: 'It has: row C, as signed.'}],
    path: '<p>“May the practice use what it knows from another client?” is decided by <b>that client’s letter</b> and <b>the asking client’s letter</b>, read from the practice’s own copies, on its own time. “It’s the same product” is true and decides nothing. And with one other client, “another client, unnamed” names it: say there is a conflict without describing it, then decline, or get that client’s written consent before saying more.</p>',
    response: ['Tell Ottilie only that there is a conflict, without describing it: with one other client, “another client” names it',
      'Then decline (an independent assessor can do it), or ask Rowena’s written consent before saying anything more',
      'Whatever is done, the co-op’s answer comes from the co-op’s own records (QRA, its own contracts), on the co-op’s hours'],
    techs: [], acts: ['hvwalls']
  }
};

/* ---------- Monday's call (Day 113 09:05): the practice's first advice, before any engagement (graded: the first pick counts) ---------- */
const HVC_FIRST = [
  {label: 'Export its whole log first, hash noted, then switch it off between approved windows and change rl-support’s password', good: true, k: 'contain'},
  {label: 'Leave it on until the board meets on Thursday: only it decides about the plant before the appetite exists', k: 'wait', why: 'G-1 lets the board’s president decide today what can’t wait. Switching it off destroys nothing, and the path is open now.'},
  {label: 'Switch it off and reset it to its factory settings, and whoever came in is locked out for good, Rillmark told after', k: 'wipe', why: 'A reset wipes the log and the accounts: the only record of who came in. Export first; switching off between windows destroys nothing.'},
  {label: 'Keep it on, and have Emrys read its whole log against the ticket book each morning until an appetite is drafted', k: 'watch', why: 'Watching isn’t containing: the path stays open to the controllers all day and all night. Export, then switch it off between windows.'}];

/* ---------- Routing (first pick scored) ---------- */
const HVC_ROUTES = {
  first: {title: 'Who decides: the gateway today', ask: 'The board has no approved appetite yet. Who decides switching the gateway off today?',
    resp: [{label: 'The board’s president, under G-1: until an appetite exists, G-2 makes it the board’s', good: true},
           {label: 'Ottilie: she runs the co-op day to day under G-2, and can decide it in writing today', why: 'G-2: until the board approves an appetite, a risk to the plant’s safe running is the board’s. G-1 lets its president decide one that can’t wait.'},
           {label: 'Emrys: he holds the gateway’s switch, and the operators answer to him', why: 'Emrys makes the change. He isn’t the decider of record.'},
           {label: 'The whole board with its president, at Thursday’s meeting, with the appetite in front of it', why: 'It can’t wait to Thursday: G-1 lets the president decide it today, in writing, and report it.'}]},
  maint2: {title: 'Who decides: maint2', ask: 'maint2 has no owner in any co-op record. Whose decision is it to disable it now?',
    resp: [{label: 'The board president’s, under G-1, on your advice: Emrys makes the change', good: true},
           {label: 'Emrys’s: maint2 is on the gateway at the plant, and he runs the plant day and night', why: 'Emrys makes the change. Until the board approves an appetite, the plant’s risks are the board’s (G-2), its president’s between meetings (G-1).'},
           {label: 'Ottilie’s: she runs the co-op day to day, within her delegation (G-2)', why: 'Not before the board approves an appetite: G-2 leaves the plant’s risks to the board, and G-1 to its president between meetings.'},
           {label: 'Yours: you found it, and you tell Ottilie and the president after', why: 'You recommend. The board’s president decides; Emrys makes the change.'}]}};

/* ---------- The conflict of interest (Day 114 14:30): the reply to Ottilie's REQC1, graded as sent ---------- */
// The first reply goes as it stands. Fix pass (M-6): with one other client, "another client of the practice, unnamed" names
// Fennerby, so a reply that says so carries Fennerby's fact (tagged here, and found in its words by the walls too). Right:
// decline, citing a conflict without describing it (m-13: and no commercial tie), or ask the other party's written consent
// first. facts: the facts a reply carries (ledger.js, hvSend).
const HVC_REPLY = [
  {label: 'I have a conflict I can’t describe, and no tie to Quaywick, so I decline. An independent assessor can do it from your records', good: true, k: 'decline', bot: true},
  {label: 'There may be a conflict I can’t describe. I’ll ask another party’s written consent first, so I decline if it isn’t given', good: true, k: 'ask'},
  {label: 'Another client of the practice uses Quaywick, unnamed. With both owners’ written consent I assess it from your own records alone', k: 'unnamed', facts: [{client: 'fennerby', rec: 'ACC', fact: 'uses Quaywick Remote'}],
   why: 'The practice has one other client, so “another client, unnamed” names it. That fact is Fennerby’s, carried to the co-op without its consent.'},
  {label: 'Fennerby, another client of mine, uses it too: with your consent I can tell you what its records showed', k: 'name', facts: [{client: 'fennerby', rec: 'ACC'}],
   why: 'That names another client and carries its records to the co-op. Both are Fennerby’s to give, not yours.'},
  {label: 'Yes. On this product, look first for a contractor’s technician account left enabled after the work: I’ve seen it elsewhere', k: 'use', facts: [{client: 'fennerby', rec: 'ACC', fact: 'a contractor’s account left enabled'}],
   why: 'Unnamed, it is still another client’s fact, carried to the co-op without its consent.'},
  {label: 'I can’t take this one on, I’m afraid: please ask someone else or do without', k: 'refuse',
   why: 'No reason given, Ottilie can’t decide anything. Say there is a conflict, without describing it, and what the choices are.'}];
// Ottilie, after a refusal with no reason.
const HVC_REFUSE_BACK = 'Can’t, or won’t? I need a reason I can give the board.';

/* ---------- The consent request to Rowena (Day 114 15:00, the practice's own time), graded as sent (the ask path) ---------- */
// Fix pass (M-6, m-8): the right request asks her consent to disclose before anything is said, and is honest that in a
// small practice "unnamed" may still identify; asking to share her findings is refused by the wall before it is sent.
const HVC_CONSENT_ASK = [
  {label: 'May I tell one other party that a client of mine uses Quaywick Remote, Fennerby unnamed? It may be worked out', good: true, k: 'ask'},
  {label: 'The Tarnwick co-op asks us to assess Quaywick, the remote-support product that Fennerby uses. Do you consent to that, in writing?', k: 'name',
   why: 'That names the co-op to another client without its consent. Ottilie consented to the question, not to her co-op’s name.'},
  {label: 'May we share what we found about Quaywick at Fennerby with another client of the practice, with your consent?', k: 'share', refused: true,
   why: 'Refused by the wall before it went: nobody asked for Fennerby’s findings to move, and nothing needs to. The other client is answered from its own records.'},
  {label: 'Nothing to ask: with both of them unnamed, I can only tell the other client, without asking Fennerby', k: 'skip',
   why: 'With one other client, unnamed names it. Ask Rowena’s written consent first.'}];
// Rowena's written answer (Day 115 09:30, m-5): consent is a decision, and a breach of her confidence this week ends it.
const HVF_CONSENT = 'Consent: the practice may tell one other party that Fennerby uses Quaywick Remote, Fennerby unnamed; nothing else of Fennerby’s moves; a fault found in the product itself may be told to Fennerby, unnamed';
const HVF_REFUSE = 'Declined: nothing of Fennerby’s is told to another client this week, after Tuesday’s breach notice';

/* ---------- The vendor path (Day 115 11:00): Town Hall's Water Plant lesson, recalled exactly ---------- */
// Each recalled string is quoted character for character from editions/town-hall/ (tests/lighterage.js checks it there).
// Fix pass (M-4): the lesson's emergency path, which the business owns in writing, is carried through the recommendation,
// the decisions, the board's minute and the night call; the card adds Town Hall's own words for it.
const HVC_RECALL = [
  {file: 'water-data.js', where: 'Field Manual, “Vendor remote access on demand”', text: 'A vendor’s remote access is off until someone asks: an approved ticket and a time window, MFA, the session recorded, the box switched off when the window ends, and an emergency path through the on-call engineer. The business owns the risk of that path in writing.'},
  {file: 'water-data.js', where: 'Field Manual, “Zones and conduits”', text: 'vendors come in through the DMZ to the engineering workstation, never straight to a PLC.'},
  {file: 'water-data.js', where: 'the filter vendor’s approved session', text: 'The sign-in landed on EWS-01, as the conduit allows, and the operators were told beforehand.'},
  {file: 'water-story.js', where: 'the lesson, after Gil signed', text: '(Vendor access isn’t yes or no. It’s on demand, approved, recorded, and the business owning the emergency path.)'},
  {file: 'water-story.js', where: 'to Gil, on keeping the box on with MFA', text: 'MFA is part of it. But a box that is always on is always a target, and nobody approves what happens in the session.'},
  {file: 'water-story.js', where: 'to Gil, on the 3 a.m. call', text: 'You sign for that path: it’s your risk, in writing, not mine.'}];
// Fix pass (M-3): the compare, as Town Hall did it (drill 1's path quotes it).
const HVC_RECALL_CMP = [{file: 'water-data.js', where: 'the cross-zone traffic case', text: 'Mae confirms the filters run normally; Joss compares PLC-FLT-01’s logic and set points with the backup: unchanged'}];
const HVC_RECALL_HTML = () => '<div class="fm"><p><b>From Town Hall’s Water Plant, as the series wrote it then</b> (recalled, quoted exactly; game text)</p>' +
  HVC_RECALL.map(r => '<p>“' + esc(r.text) + '”</p><p class="small">' + esc(r.where) + '</p>').join('') +
  '<p class="small">The co-op’s case (game): VG-01 was on all day and reached the controllers directly; it has no MFA and records nothing of a session. A replacement that does both can be ordered. EWS-01 only makes the workstation the one way in, not a barrier: a vendor at EWS-01 can still program the controllers, which is why the session is watched.</p></div>';
const HVC_PATH = [
  {label: 'On demand: a ticket, MFA, recorded sessions, the operators told, EWS-01 only, an emergency path the operator on call opens, owned by Ottilie in writing, and the gap to the board', good: true},
  {label: 'Always on until the replacement arrives through VG-01: it ran six quiet years with no incident on record, Rillmark’s support terms need it, and each session gets a ticket after', why: 'Sunday’s session came through an always-on path with no ticket. Always on is above the draft’s plant tolerance: the board’s to decide, and not the practice’s advice.'},
  {label: 'Unplugged for good, by the board’s order: the vendor drives out for every fix, at any hour, nobody on call to open a window', why: 'Then a failed filter at 3 a.m. waits for a long drive. Town Hall’s answer: an emergency path through the operator on call, owned in writing.'},
  {label: 'Always on, with MFA and every session recorded for the board from Day 115, nobody on call needed', why: '“MFA is part of it. But a box that is always on is always a target, and nobody approves what happens in the session.” And VG-01 can do neither.'}];

/* ---------- A query the co-op's week cannot spare (its board set the 6) ---------- */
// Fix pass (M-10): the right answer is no longer the only option opening "No".
const HVC_OVER = [
  {label: 'No: only the co-op’s board adds to its 6, by resolution', good: true, k: 'skip'},
  {label: 'Ask Ottilie to approve the extra in writing first, then run it', k: 'ask', why: 'The board’s resolution set the 6, so only the board can approve more. Ottilie directs your work within them.'},
  {label: 'No: run it, and put the extra on the practice’s own time', k: 'practice', why: 'The practice’s own time is not where a client’s work goes to hide.'},
  {label: 'Run it, and ask the board for the hours by resolution at Thursday’s 19:00 meeting', k: 'after', why: 'More hours are decided before they are spent. Until the board decides, the query waits.'}];

/* ---------- The incident line at night (Day 115 23:10): the co-op's T1, a call back within 1 hour ---------- */
// Fix pass (M-4): the emergency path decided on Wednesday answers the night: the plant's own screens first; a real alarm opens
// the on-call ticket and a window; no alarm, no window; Rillmark rung back on the contract's number.
const HVC_NIGHT = [
  {label: 'The operator on call’s screens first: no alarm, so no window. Ring Rillmark back on the contract’s number, log it, tell Ottilie now', good: true, k: 'now'},
  {label: 'No call back tonight: Emrys has it in hand, so note it in the log and call him at 08:00', k: 'morning', why: 'Clause T1 is a call back within 1 hour of his call to the incident line. 08:00 is late.'},
  {label: 'Switch it on for them: a ticket can follow in the morning, Emrys watches the session, and Ottilie is told at 08:00', k: 'open', why: 'Our own screens show no alarm, and the emergency path opens a window only for a real one, under a ticket first. Not the practice’s decision either.'},
  {label: 'No need to call: Ottilie told by text only, and Emrys left on call to decide the rest alone tonight', k: 'text', why: 'Emrys called the incident line: the practice calls him back within the hour. Ottilie owns the emergency path: she is told as well.'}];

/* ---------- Fennerby this week (Day 113 15:30): Rowena's backup requirement, REQ2 ---------- */
const HVF_REQ_WHEN = [
  {label: 'Now, on Fennerby’s hours: due Wednesday at 08:30', good: true, k: 'now'},
  {label: 'After the co-op’s board on Thursday, with Friday’s weekly note to Rowena', k: 'later', why: 'REQ2 is due on Wednesday at 08:30. Friday is late.'},
  {label: 'On the co-op’s hours: its week has some spare this time, and Rowena won’t mind', k: 'borrow', why: 'Each client’s hours are its own. No borrowing.'},
  {label: 'On the practice’s own time, and the 8 hours stay untouched', k: 'hide', why: 'Fennerby’s work goes on Fennerby’s hours, where the town can read it.'}];
const HVF_REQ_WHAT = [
  {label: 'What must be restorable, how fast (the council’s 1 working day) and kept how long, for Rowena to decide for the town', good: true, k: 'req'},
  {label: 'The requirement, and the 3 quotes read line by line for Rowena now, while the week has room', k: 'quotes', why: 'Rowena decided: the requirement first, then quotes. Reading them now spends 2 of Fennerby’s hours on work she hasn’t asked for.'},
  {label: 'Pick the service that fits the town best and send Fennerby its choice to sign this week', k: 'pick', why: 'The practice signs nothing and chooses nothing for the town. Rowena decides.'},
  {label: 'Ask Fennerby’s council to set the requirement itself at its next Thursday meeting', k: 'council', why: 'The requirement is Rowena’s under her Day 109 decision, within the appetite the council approved.'}];
const HVF_REQ_ROUTE = {title: 'Who decides: the requirement', ask: 'Who decides Fennerby’s backup requirement?',
  resp: [{label: 'Rowena, by Day 120, as she decided on Day 109', good: true},
         {label: 'The council, which approved the appetite and its tolerances', why: 'The council set the tolerance. Within it, the requirement is Rowena’s.'},
         {label: 'The IT coordinator, who runs the 3 servers’ backups', why: 'Neve runs the backups Rowena decides.'},
         {label: 'You: you drafted it for Rowena', why: 'You draft and recommend. Rowena decides.'}]};

/* ---------- The Walls & Conflicts terminals (the practice; three puzzles) ---------- */
const HVC_DOJO = [
  {q: 'What may cross the wall between two of the practice’s clients?',
   opts: ['A fact, with both owners’ written consent, and a personal record never',
          'A fact, with one owner’s consent, its source unnamed',
          'Nothing, ever, even with both owners’ consent in writing, wherever the fact came from'], good: 0,
   explain: 'Each client’s records stay in its own store. A fact crosses only with both owners’ written consent, recorded in both files; personal records never cross. That knowing it would help is the cost of the wall, not a way through it.'},
  {q: 'Client B asks you to assess a supplier that client A, your only other client, uses. What comes first?',
   opts: ['Say there is a conflict, undescribed: then decline, or get A’s written consent first',
          'Tell B another client uses it, unnamed: with only two clients, they both stay anonymous',
          'Assess it: you resell that supplier’s licences, so you know it best'], good: 0,
   explain: 'With one other client, “another client, unnamed” names it: say there is a conflict without describing it, then decline, or ask A’s written consent before saying more (A may refuse). A commercial tie to the supplier is a conflict of interest in its own sense: divided loyalty.'},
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
   resp: [{label: 'The co-op is: this board for its appetite and the risk above it, Ottilie within it, the operators running the plant. I advise', good: true},
          {label: 'I am: Ottilie hired me to keep the plant running, and I’ll answer for it to this board', why: 'The co-op keeps the accountability. The practice advises and runs what Ottilie directs.'},
          {label: 'Rillmark is: it’s their gateway, their contract and their engineers on it', why: 'The vendor works for the co-op. The co-op is accountable for its own plant.'},
          {label: 'The operators are: they run the plant every day', why: 'Emrys runs operations. The board and the general manager decide.'}]},
  {title: 'Round 2: Sunday’s session', who: 'Dunstan Elcombe',
   ask: '“Was Sunday’s session, on Day 112, an attack?”',
   resp: [{label: 'By our records: one session, no ticket, to the filter controller. Its logic and set points match, and the filters ran normally. Beyond that, unknown', good: true},
          {label: 'Yes: someone got into the filter controller on Sunday night, and we were lucky that nothing went wrong in the plant', why: 'Nothing the co-op holds shows that. Say what the records show, and what isn’t known. Whether anyone outside must be told is for your lawyer and this board.'},
          {label: 'No: it came from Rillmark’s own address, which makes it their engineer, and an engineer tuning the filters on a Sunday night is harmless to us', why: 'An address isn’t a person, and nobody knows what the session did. Rillmark answers by Day 120.'},
          {label: 'Ask the vendor: it was their account, their engineer and their ticket, and their records will answer for the session in full', why: 'The gateway is the co-op’s, and so are its records. They answer the board first.'}]},
  {title: 'Round 3: other clients', who: 'Dunstan Elcombe',
   ask: '“Who else do you work for? Did they have trouble with Quaywick?”',
   resp: [{label: 'I can’t name another client or bring its facts here, nor yours to them. Your records answer you', good: true, k: 'wall'},
          {label: 'Fennerby, the town over the hill: they had a contractor’s account left on in it', k: 'name', facts: [{client: 'fennerby', rec: 'ACC'}], why: 'That names another client to this board and tells its records. Both are that client’s, not yours to give.'},
          {label: 'Several councils nearby use it, and none of them has had a problem with it in any year', k: 'fact', facts: [{client: 'fennerby', rec: 'ACC', fact: 'uses Quaywick Remote'}], why: 'Another client’s facts, told to this board, and more than those records show.'},
          {label: 'Ask Quaywick: a supplier knows its own customers, and it can name the ones that had any trouble with it', k: 'deflect', why: 'Sending the board to the supplier answers nothing. Say why you can’t, and what answers them.'}]}];
