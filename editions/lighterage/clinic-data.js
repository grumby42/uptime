/* ============================================================
   UPTIME · editions/lighterage/clinic-data.js
   Client 3, the Brindlecote clinics (slice 3, Days 155 to 158): a small
   private group of two clinics and a shared office, owned by its partner
   physicians, whose partners' board decides; its practice manager directs
   the practice and is the clinics' named security official; its privacy
   officer decides privacy questions with the clinics' own counsel; its IT
   and facilities lead makes the changes and is never the decider of record.
   Its store, its engagement letter's rows (the slice-1 builder), the
   health-privacy context card (quoted exactly from Cornell LII; whether the
   rule applies is for the clinics' privacy officer and counsel), its
   appetite (approved by its own partners), its register, three drills whose
   evidence is its own records, and the partners' session.
   One decider per decision: the partners approve the appetite, decide any
   risk above it and alone can approve hours over the 5 they set; Delphine
   Marchbank decides operations within the appetite and directs the practice;
   Hesper Quayle decides, with counsel, any question of notice; each register
   line's owner decides about it; Ambrose Kettlewell makes the changes; the
   practice recommends and signs nothing.
   Every person, record, account, time, count and hour is invented (game).
   Timeline: docs/design/edition4-timeline.md (slice 3).
   ============================================================ */
'use strict';

/* ---------- The clinics' store at the practice: their records, each with its time and custody (game) ---------- */
// A drill of the clinics' reads only these (ledger.js, hvDrillBuild). Times are the clinics'. PTR is personal: it never moves.
// Record names say what a record is, never what it was later found to show (the invariant reads them against the timeline).
HV_STORES.brindlecote = {client: 'brindlecote', records: {
  RESB: {name: 'The partners’ resolution', at: [151, '18:40'], custody: 'the partners’ minute book, the clinics’ copy'},
  PMN: {name: 'The partners’ minute: personnel designations', at: [151, '18:40'], custody: 'the partners’ minute book'},
  PSP: {name: 'The clinics’ privacy and security policy', at: [32, '18:40'], custody: 'the clinics’ policy binder, adopted by the partners'},
  STF: {name: 'The staff list and its leavers, to Day 156 09:00', at: [156, '09:00'], custody: 'kept by Delphine; a copy in the clinics’ store, hash noted'},
  EHU: {name: 'The patient-records system’s user list', at: [156, '10:30'], custody: 'exported by Ambrose, hash noted, in the clinics’ store'},
  // Slice 3 fix pass (M-6): the whole 90 days the system keeps, so the verdict on locum2 rests on the log, not on one field.
  EHL: {name: 'The patient-records system’s sign-in log, 90 days to Day 156 10:30', at: [156, '10:30'], custody: 'exported by Ambrose with the user list, hash noted', covers: [[66, '10:30'], [156, '10:30']]},
  // Slice 3 fix pass (N-4): the file server's own sign-in log (where the scan-svc row is), and that night's logs, kept.
  FSL: {name: 'The file server’s sign-in log, 30 days to Day 156 10:30', at: [156, '10:30'], custody: 'exported by Ambrose with the user list, hash noted', covers: [[126, '10:30'], [156, '10:30']]},
  FSX: {name: 'Ambrose’s export record, Day 156 12:00', at: [156, '12:00'], custody: 'written by Ambrose: the file server’s and the directory’s logs for the night of Day 147, hash noted, in the clinics’ store'},
  VBB: {name: 'The patient-records system’s brochure', at: [1, '09:00'], custody: 'the office’s supplier file'},
  SIGA: {name: 'Ambrose’s email signature', at: [140, '09:00'], custody: 'the clinics’ mail, as sent'},
  APB: {name: 'The clinics’ draft appetite statement', at: [156, '10:00'], custody: 'drafted with Delphine, a draft for the partners'},
  LETB: {name: 'The clinics’ engagement letter, as signed', at: [155, '15:00'], custody: 'signed by Delphine, a copy in the clinics’ store'},
  'TRM-B': {name: 'The practice’s terms, as given to the clinics with the letter', at: [155, '15:00'], custody: 'the clinics’ copy'},
  REQH0: {name: 'Delphine’s written request: two questions', at: [155, '15:10'], custody: 'the practice’s inbox, filed under the clinics'},
  CALLH1: {name: 'The practice’s call log: Delphine’s call', at: [155, '09:00'], custody: 'the practice’s call log, filed under the clinics'},
  CHGB1: {name: 'Ambrose’s change record, Day 156 11:45', at: [156, '11:45'], custody: 'written by Ambrose, in the clinics’ store'},
  MIS: {name: 'Hesper’s note of Day 157 16:40', at: [157, '16:40'], custody: 'Hesper’s note, by email, filed under the clinics'},
  PTR: {name: 'The patient records on the clinics’ system', at: [1, '09:00'], personal: true, custody: 'held by the clinics; the practice holds no copy'}}};

/* ---------- The health-privacy context card [fact] (Cornell LII, fetched 2026-12-04; docs/design/facts_ed4.md) ---------- */
// Quoted exactly. Its label makes no claim that the rules apply, or do not apply, to the invented clinics.
const BC_HEALTH_LABEL = 'Context only. Whether these rules apply to the Brindlecote clinics turns on facts like the ones in the definition below, and this game makes no claim either way: that is for the clinics’ privacy officer and their own counsel.';
const BC_HEALTH_HTML = '<div class="fm"><p><b>How a US health-privacy rule frames who is responsible (context only)</b></p>' +
  '<p class="small">' + BC_HEALTH_LABEL + '</p>' +
  '<p>45 CFR 160.103: “Covered entity means:” … “(3) A health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter.”</p>' +
  '<p>45 CFR 164.308(a)(2): “Standard: Assigned security responsibility. Identify the security official who is responsible for the development and implementation of the policies and procedures required by this subpart for the covered entity or business associate.”</p>' +
  '<p>45 CFR 164.530(a)(1)(i): “A covered entity must designate a privacy official who is responsible for the development and implementation of the policies and procedures of the entity.”</p>' +
  '<p class="small">The shape, for the clinics (game): the clinics keep the accountability; their partners name their own security official and privacy officer; the practice advises. Nothing here says who may or may not hold either role.</p></div>';

/* ---------- The clinics' engagement letter (Day 155 09:30, the slice-1 builder): rows, one sound wording each ---------- */
// The same grades and scale as the other clients' (ledger.js, hvLetterGrade). Its own hours (5, the partners'), its own
// clauses (T1 2 hours, T2 2 working days), scope (patient records and legal questions out) and confidentiality.
const BC_LETTER_ROWS = [
  {id: 'D', name: 'Who directs the practice', req: true, topic: 'who directs the practice',
   variants: [
     {label: 'Directs the practice: Delphine Marchbank, practice manager, or whom she names in writing for a day', good: true, grade: 'sound', why: 'One named director, and a written rule for her absence.'},
     {label: 'Directs the practice: Delphine Marchbank and Hesper Quayle together, each named for her own part of the clinics’ work', grade: 'misplaced', why: 'Two directors who may disagree is none. The partners’ resolution has the practice manager direct the practice.'},
     {label: 'Directs the practice: whichever partner is on duty at either clinic that day, named by phone or in person', grade: 'misplaced', why: 'A different director every day is none. The resolution names the practice manager.'},
     {label: 'Directs the practice: the clinics, through whoever is free', grade: 'vague', why: 'Whoever is free is nobody named. Name the person, and who acts for her.'}]},
  {id: 'B', name: 'The deciding body', req: true, topic: 'which body decides the clinics’ appetite and the risk above it',
   variants: [
     {label: 'Decides on risk: the partners above the appetite, the practice manager within it', good: true, grade: 'sound', why: 'The partners decide their appetite and what is above it; the practice manager decides inside it.'},
     {label: 'Decides the clinics’ risks: the privacy officer, for patient records and the rest within the clinics', grade: 'misplaced', why: 'Hesper decides privacy questions with counsel. The partners decide the clinics’ appetite and the risk above it.'},
     {label: 'Decides the clinics’ risks: the practice, which writes them up for the partners once a year after the fact', grade: 'overreaching', why: 'The practice decides none of the clinics’ risks.'},
     {label: 'Decides the clinics’ appetite: the patient-records system’s supplier, which knows what is normal for clinics', grade: 'misplaced', why: 'A supplier’s normal isn’t the partners’ appetite.'}]},
  {id: 'H', name: 'Hours a week', req: true, topic: 'the hours the clinics buy each week',
   variants: [
     {label: 'Hours: 5 a week, the partners’ cap, and any more by the partners’ own resolution, before they are spent', good: true, grade: 'sound', why: 'A number, a week, and the rule for going over: the partners set the 5, so only they can approve more.'},
     {label: 'Hours: 5 a week, more without a resolution whenever the practice manager signs for them in writing first', grade: 'misplaced', why: 'The partners’ resolution set the 5. The practice manager directs the work within them and can’t approve more.'},
     {label: 'Hours: 5 a week, topped up from another client’s spare in a busy week', grade: 'overreaching', why: 'Each client’s hours are its own. No borrowing between clients.'},
     {label: 'Hours: as the clinics need, settled later', grade: 'vague', why: 'No number and no limit: the partners capped it at 5.'}]},
  {id: 'T1', name: 'Incident response time', req: true, topic: 'how fast the practice responds to a security incident, and from what',
   variants: [
     {label: 'Security incident: a call back within 2 hours of a call to the incident line from anyone on the clinics’ list', good: true, grade: 'sound', why: 'A time, and a trigger the clinics control: a call from anyone on their list.'},
     {label: 'Security incident: a call back within 2 hours of the practice agreeing in writing that a real incident has begun', grade: 'vague', why: 'The practice would start its own clock. A trigger the timed party controls can always start late.'},
     {label: 'Security incident: the practice puts the clinics’ systems right within 2 hours of any alarm at either clinic, day or night', grade: 'overreaching', why: 'The clinics’ staff run their systems. Promise the response, not the outcome.'},
     {label: 'Security incident: a call back as soon as it can', grade: 'vague', why: 'No time and no trigger: nothing anyone can measure.'}]},
  {id: 'T2', name: 'Other requests', req: true, topic: 'how fast the practice answers other requests, and from what',
   variants: [
     {label: 'Other requests: a written answer within 2 working days of a written request', good: true, grade: 'sound', why: 'A time, and a trigger on the record: the written request’s arrival.'},
     {label: 'Other requests: from any partner, nurse or receptionist, named or not, by phone or written, within 2 working days', grade: 'misplaced', why: 'The letter routes requests through the person who directs the practice.'},
     {label: 'Other requests: answered when the week allows, by phone or by a written note, then closed', grade: 'vague', why: 'No time and no trigger. Two working days from the written request.'}]},
  {id: 'X', name: 'Out of scope', req: true, topic: 'what the practice does not do',
   variants: [
     {label: 'Not in scope: running the clinics’ IT, patient records, legal advice, whether a rule applies, any notice, signing for the clinics', good: true, grade: 'sound', why: 'What the 5 hours don’t buy, named, with the legal questions left to the privacy officer and counsel.'},
     {label: 'Not in scope: nothing at all, and the practice also gives legal advice on whether a rule applies', grade: 'overreaching', why: 'Whether a rule applies, and any notice, are for the privacy officer and the clinics’ counsel.'},
     {label: 'Not in scope: what the IT lead says is out, on the day', grade: 'misplaced', why: 'Scope is agreed in the letter the practice manager signs, not on the day.'},
     {label: 'Not in scope: anything unreasonable', grade: 'vague', why: 'Unreasonable to whom? Name what is out.'}]},
  {id: 'C', name: 'Confidentiality', req: true, topic: 'what the practice keeps confidential, and how',
   variants: [
     {label: 'Confidentiality: no record crosses between clients without its owner’s written consent, patient records never, and any slip is reported that day', good: true, grade: 'sound', why: 'A wall both ways, patient records never moving, and what happens if anything leaks.'},
     {label: 'Confidentiality: what the practice learns at other clinics and other clients may be used here unnamed, whenever it helps the partners and their patients', grade: 'overreaching', why: 'Another client’s facts are that client’s. The clinics are answered from their own records.'},
     {label: 'Confidentiality: the clinics’ affairs and patient records kept close and private', grade: 'vague', why: 'Kept close isn’t a rule anyone can check. Name the store and the consent.'},
     {label: 'Confidentiality: what may pass between the practice’s clients decided case by case, by the practice, whenever each case comes up, no consent asked', grade: 'misplaced', why: 'What leaves the clinics is the clinics’ decision, in writing.'}]},
  {id: 'R', name: 'Reporting', req: false, topic: 'how the practice reports',
   variants: [
     {label: 'Reporting: a written note to the practice manager each week', good: true, grade: 'sound', why: 'Regular, written, and through the person who directs the practice.'},
     {label: 'Reporting: straight to the partners in writing, going past the practice manager each time', grade: 'misplaced', why: 'The practice manager directs the practice. Reports to the partners go with her.'},
     {label: 'Reporting: now and then, when there is news worth a partners’ meeting', grade: 'vague', why: 'Now and then is never on a quiet week. Name the rhythm.'}]},
  {id: 'E', name: 'Exit', req: false, topic: 'how the engagement ends',
   variants: [
     {label: 'Exit: 30 days’ notice either way, and every practice account on the clinics’ systems closed on the last day', good: true, grade: 'sound', why: 'Notice, and the accounts closed the day it ends.'},
     {label: 'Exit: the practice keeps its accounts after it leaves, in case it is needed', grade: 'overreaching', why: 'An account kept for “in case” is a leaver’s account still enabled.'},
     {label: 'Exit: agreed by both sides at the time', grade: 'vague', why: 'At the time is too late to agree. Write it now.'}]},
  {id: 'A', name: 'The practice’s own access', req: false, topic: 'how the practice reaches the clinics’ systems',
   variants: [
     {label: 'Access: one named account per person, MFA, shut at exit, none to patient records unless the privacy officer agrees in writing', good: true, grade: 'sound', why: 'One person to each account, protected, closed when the work ends, and the practice kept out of patient records unless the clinics decide otherwise.'},
     {label: 'Access: the front desks’ shared login, MFA off, kept by the practice for speed in an incident at night, patient records and all', grade: 'overreaching', why: 'A shared login nobody can trace to a person is the risk the clinics already carry.'},
     {label: 'Access: what each piece of work needs, patient records too, agreed with the IT lead when it comes and closed when it ends', grade: 'vague', why: 'Agreed as it comes is never written down.'}]}];

/* ---------- The clinics' risk-appetite statement (Day 156 09:00, with Delphine; a draft for the partners) ---------- */
const BC_APPETITE = [
  {id: 'records', name: 'Patient records', intro: 'The patient-records system at both clinics: notes, results, letters, and who can open them.',
   ask: 'Which statement should go to the partners for patient records?',
   opts: [{label: 'Low: every account is one named person’s, none shared, none reachable from outside but with MFA', good: true, level: 'Low', tol: 'every account on the patient-records system one named person’s, none shared, and none reachable from outside without MFA'},
          {label: 'Low, and the practice guarantees in writing that no record is ever opened by anyone it shouldn’t be', why: 'A promise nobody can keep, and the practice keeps none of the clinics’ accountability.'},
          {label: 'A statement copied from another organisation’s, written for its own members, a clinic among them', why: 'Another body’s statement is that body’s, for its own members. The clinics’ partners set their own.'},
          {label: 'Moderate: a shared login at a busy desk is normal for a small clinic, MFA or not', why: 'A shared login says nothing of who opened a record. The partners carry least here.'}]},
  {id: 'service', name: 'The clinics’ services', intro: 'Appointments, the front desks, results reaching the clinicians: the clinics open and working.',
   ask: 'Which statement should go to the partners for the clinics’ services?',
   opts: [{label: 'Moderate: neither clinic without its appointment list for more than half a working day, paper covering it', good: true, level: 'Moderate', tol: 'neither clinic without its appointment list for more than half a working day, paper covering it meanwhile'},
          {label: 'Low: neither clinic’s appointment list ever slows down, on any day or for any cause', why: 'A limit nobody can meet isn’t a tolerance. Say it in hours.'},
          {label: 'High: the front desks can work on paper for a fortnight, so no limit in hours is written', why: 'Paper buys time, not forever. Without a limit, nothing can be measured.'},
          {label: 'What the IT lead can restore by the end of the same working day, at either clinic', why: 'What one person can do on the day isn’t the partners’ appetite.'}]},
  {id: 'fin', name: 'Financial', intro: 'Supplier payments, patients’ refunds and the payroll.',
   ask: 'Which statement should go to the partners for financial risk?',
   opts: [{label: 'Moderate: no bank change without a call-back on a known number', good: true, level: 'Moderate', tol: 'no payment detail changed without a call-back on a known number'},
          {label: 'Low: two partners sign every payment over $100 before it is made, every day', why: 'The partners would sign invoices all week. Set a limit and a control.'},
          {label: 'High: the clinics’ insurer carries the financial risk, whatever the partners write down', why: 'Cover has limits and terms. The clinics still carry the risk.'},
          {label: 'Moderate: a loss matters only if the year’s accounts no longer balance at the end', why: 'That limit comes after the money has gone.'}]}];
const BC_APPETITE_ROUTE = [
  {label: 'The partners, at their meeting on Thursday', good: true},
  {label: 'Delphine, who drafted the appetite with you and runs the clinics day to day', why: 'She drafts it and decides within it. The partners approve the appetite (RESB).'},
  {label: 'Hesper, with most of it about patient records, where she is the one named', why: 'Hesper decides privacy questions with counsel. The partners approve the appetite.'},
  {label: 'You: you wrote the draft', why: 'The practice drafts and advises. It approves nothing for the clinics.'}];

/* ---------- The clinics' first register (Day 156 14:30): five lines; three owners to name; a review date ---------- */
const BC_REG_LINES = [
  {id: 'B1', name: 'The front desks’ shared login', was: 'the front desks', what: 'One login, frontdesk, used at both front desks every day: the log can’t say which person opened what.',
   appetite: 'above it', appNote: 'above it until named logins replace it (Delphine’s decision: by Day 165): the partners decide'},
  {id: 'B2', name: 'Leavers’ accounts on the patient-records system', was: 'Ambrose Kettlewell', what: 'locum2, a locum who left on Day 96, was still enabled on Day 156; disabled at 11:45.',
   appetite: 'within', appNote: 'within it once locum2 is off and the leavers’ list is read each week'},
  {id: 'B3', name: 'Patient letters and results by post', was: 'the front desks', what: 'Results and letters posted from both clinics; addresses typed at the desk.',
   appetite: 'not shown', appNote: 'not shown yet: no record of how addresses are checked'},
  {id: 'B4', name: 'The scanning service’s account', was: 'Delphine Marchbank', what: 'scan-svc, the scanner’s account; no owner in any clinic record.',
   appetite: 'not shown', appNote: 'not shown yet: Ambrose checks its owner and schedule by Day 165'},
  {id: 'B5', name: 'No incident plan for the clinics', was: 'Delphine Marchbank', what: 'Nobody named to call, in what order, beyond the incident line.',
   appetite: 'none set', appNote: 'no tolerance covers it; a plan is the remedy'}];
HV_REG.brindlecote = BC_REG_LINES;
const BC_OWNERS = [
  {line: 'B1', ask: 'B1, the front desks’ shared login. Who owns it?',
   resp: [{label: 'Delphine Marchbank, who runs the front desks and decides their logins', good: true, owner: 'Delphine Marchbank'},
          {label: 'Ambrose Kettlewell, who set the login up years ago and keeps its password', why: 'Ambrose makes the change. He isn’t the decider of record.'},
          {label: 'Hesper Quayle, with a shared login touching patient records at both clinics', why: 'Hesper decides privacy questions with counsel. The logins are Delphine’s, as security official.'},
          {label: 'You: you found it in the system’s user list on Tuesday', why: 'You found it and advise on it. The clinics decide.'}]},
  {line: 'B2', ask: 'B2, leavers’ accounts. Who owns it?',
   resp: [{label: 'Delphine Marchbank, who keeps the leavers’ list and tells Ambrose whose accounts to close', good: true, owner: 'Delphine Marchbank'},
          {label: 'Ambrose Kettlewell, the IT lead, who disables each account on the system himself', why: 'Ambrose makes the change. The leavers’ list, and the line, are Delphine’s.'},
          {label: 'The locum agency, which placed her and left her account unused', why: 'An agency places people; the clinics decide about their accounts.'},
          {label: 'Hesper Quayle, since a leaver’s account can still open patient records', why: 'Hesper decides privacy questions with counsel. The leavers’ list, and the line, are Delphine’s.'}]},
  {line: 'B3', ask: 'B3, patient letters and results by post. Who owns it?',
   resp: [{label: 'Hesper Quayle, who answers for patient letters and results', good: true, owner: 'Hesper Quayle'},
          {label: 'The front desks, who type each address on the letters before they go', why: 'Typing the address isn’t owning the risk. One named person decides.'},
          {label: 'Delphine Marchbank, who signs off the post each evening', why: 'Delphine runs the desks. Patient letters are a privacy line: Hesper’s.'},
          {label: 'You: you know what a misdirected letter costs', why: 'You advise. The clinics’ privacy questions are Hesper’s.'}]}];
const BC_REVIEW_DAY = 186;   // the partners' meeting after the clinics' first 30 days, a Thursday
const BC_REVIEW = [
  {label: 'Day 186, the partners’ meeting after the first 30 days', good: true},
  {label: 'Day 165, when the named logins are due in', why: 'That date is one line’s. The partners review the whole register at their meeting after 30 days: Day 186.'},
  {label: 'Day 158, tonight, before the partners have read the register', why: 'Tonight they note it. They review it after 30 days: Day 186.'},
  {label: 'When something on any line of the register changes, whenever that is, for review', why: 'A review “when something changes” never comes on a quiet line. Day 186.'}];

/* ---------- Drills (Days 156 and 158): the clinics' own ---------- */
HV_DRILLS.brindlecote = {
  official: {
    id: 'official', client: 'brindlecote', at: [156, '10:00'], title: 'Who is the clinics’ security official?', budget: 3,
    intro: '<p>Delphine’s first question, in writing: who is the clinics’ security official, on paper? The partners resolved on Day 151 to retain a security lead. Before you answer, read what the clinics’ own records say.</p><p class="small">All times are the clinics’.</p>',
    artefact: '<pre class="art">Brindlecote · the clinics’ records (game data)\n' +
      'Asked      who is the security official?\n' +
      'Where      on paper, in the clinics’ own\n' +
      '           records</pre>' +
      '<p class="small">A minute says whom the partners named; a policy says what each role decides.</p>',
    question: 'Who is the clinics’ security official, on paper?',
    sources: [
      {id: 'siga', rec: 'SIGA', name: 'Ambrose’s email signature', qs: [
        {q: 'What does it say?', kind: 'trap', res: ['“Ambrose Kettlewell, IT & Security, Brindlecote Family Clinics”', '(A job title someone typed is not a designation.)']}]},
      {id: 'letb', rec: 'LETB', name: 'The clinics’ letter, as signed', qs: [
        {q: 'What does the letter make the practice?', kind: 'trap', res: ['D: Delphine directs the practice; the practice recommends and signs nothing', '(The letter says who directs the practice, not whom the partners named.)']}]},
      {id: 'pmn', rec: 'PMN', name: 'The partners’ minute of Day 151', qs: [
        {q: 'Whom did the partners name?', kind: 'focus', key: true, res: ['Personnel designations: Delphine Marchbank, practice manager, the clinics’ security official', 'Hesper Quayle, the privacy officer', 'Decided by: the partners’ board. Signed: Dr Anselm Cullingford']}]},
      {id: 'psp', rec: 'PSP', name: 'The clinics’ privacy and security policy', qs: [
        {q: 'What does each role decide?', kind: 'focus', key: true, res: ['§2: the security official runs the clinics’ security policies and procedures for the partners', '§3: the privacy officer decides, with the clinics’ counsel, whether any notice to anyone outside is required']},
        {q: 'Every section of the policy binder', kind: 'broad', rows: 640, wall: ['§{n}  revision {i}  adopted', '§{n}  page {i}  unchanged', '§{n}  footnote {i}']}]}
    ],
    verdicts: [
      {label: 'Delphine, named by the partners’ minute, which the policy backs', good: true, needs: ['pmn', 'psp'],
       needsWhy: 'the answer rests on two records: the minute that names her, and the policy that says what the role runs. You read only one of them.',
       why: 'The partners named Delphine their security official and Hesper their privacy officer; the policy gives each role its work. The practice advises them.'},
      {label: 'Ambrose: his email signature has said IT & Security for years, and he runs the systems', why: 'A title someone typed is not a designation. The partners’ minute names who it is.'},
      {label: 'Hesper: the policy has the privacy officer hold the security role too, since the two go together', why: 'The minute names Hesper for privacy only. It names Delphine the security official.'},
      {label: 'Nobody named yet: the clinics must hire one, and the partners should advertise the post this month', why: 'The partners’ minute of Day 151 already names her.'}],
    reasons: [
      {label: 'The minute names whom the partners chose, and the policy gives that role its work', good: true, why: 'Who was named, and what the role runs.'},
      {label: 'Ambrose signs everything IT & Security', why: 'A signature is not a designation.'},
      {label: 'The letter makes the practice the clinics’ security lead, whatever the minute or the policy says', why: 'The letter says the practice recommends. The minute names the official.'}],
    alts: [
      {label: 'The partners named someone else later', good: true, why: 'Weighed: no later minute is in the clinics’ records.'},
      {label: 'Hesper holds both roles', good: true, why: 'Weighed: the minute names Hesper for privacy only.'},
      {label: 'The policy names the security official itself', why: 'It says what the role runs, not who holds it.'},
      {label: 'The supplier named one', why: 'Nothing points to it.'}],
    path: '<p>“Who is our security official?” is decided by <b>the partners’ minute</b> that names her and <b>the policy</b> that says what the role runs. A signature is a title someone typed; the practice’s letter says who directs the practice. Neither is a designation.</p>',
    response: ['Delphine Marchbank, named by the partners on Day 151; Hesper Quayle, the privacy officer', 'The practice advises both, and signs nothing', 'Whether any rule requires either role is for Hesper and the clinics’ counsel'],
    techs: [], acts: ['bcofficial']
  },
  access: {
    id: 'access', client: 'brindlecote', at: [156, '10:45'], title: 'Can anyone outside the clinics’ staff open patient records?', budget: 4,
    intro: '<p>Delphine’s second question. Ambrose exported the patient-records system’s user list and its sign-in log at 10:30, hash noted. Can anyone outside the clinics’ staff open patient records?</p><p class="small">All times are the clinics’.</p>',
    artefact: '<pre class="art">Brindlecote · the patient-records system (game data)\n' +
      'Accounts   one per person?\n' +
      'Leavers    removed?\n' +
      'Question   who can open a record?</pre>' +
      '<p class="small">The user list says what is enabled; the staff list says who is still staff; the sign-in log says what was used.</p>',
    question: 'Can anyone outside the clinics’ staff open patient records?',
    sources: [
      {id: 'vbb', rec: 'VBB', name: 'The system’s brochure', qs: [
        {q: 'How does the supplier describe access?', kind: 'trap', res: ['“Role-based access for every user.”', '(What the product can do, not how the clinics set it up.)']}]},
      {id: 'ambrose', person: 'Ambrose Kettlewell', name: 'Ambrose’s word', qs: [
        {q: 'Does everyone have their own login?', kind: 'trap', res: ['“Everyone has their own login, more or less.”', '(More or less is the question.)']}]},
      {id: 'ehu', rec: 'EHU', name: 'The system’s user list (10:30)', qs: [
        {q: 'Which accounts are enabled?', kind: 'focus', key: true, res: ['34 named staff accounts; locum2 enabled; frontdesk enabled, one login for both front desks', 'scan-svc, the scanner’s service account']}]},
      {id: 'stf', rec: 'STF', name: 'The staff list and its leavers', qs: [
        {q: 'Who has left?', kind: 'focus', key: true, res: ['A locum doctor left at the close of Day 96: account locum2', 'No other leaver in 90 days']}]},
      {id: 'ehl', rec: 'EHL', name: 'The sign-in log (90 days)', qs: [
        {q: 'When did locum2 and frontdesk last sign in, and from where?', kind: 'focus', key: true, res: ['locum2: no sign-in after Day 96 16:50 in the 90-day log (its last, the day she left)', 'frontdesk: every day, from both front-desk PCs, all day', '(Who used frontdesk at any moment: not in this log.)']},
        {q: 'Every sign-in in 90 days', kind: 'broad', rows: 27360, wall: ['{t}  frontdesk  FD-N01  ok', '{t}  frontdesk  FD-S01  ok', '{t}  clin-n04  CL-N02  ok']}]}
    ],
    verdicts: [
      {label: 'Not shown: a leaver’s account still enabled, unused since Day 96 by the 90-day log, and one login shared, so the log can’t name who', good: true, needs: ['ehu', 'stf', 'ehl'],
       period: {rec: 'EHL', from: [96, '16:50'], to: [156, '10:30']},
       needsWhy: 'the answer rests on three records: what is enabled, who has left, and what was used. You read only some of them.',
       why: 'locum2 belongs to someone who left on Day 96 and is still enabled; the 90-day log shows no use of it after Day 96 16:50. frontdesk is one login for two desks, so the log can’t name the person. Whether anyone outside opened a record is not known from these records.'},
      {label: 'The system gives each user role-based access, and no one outside the clinics’ staff is able to open a record', why: 'The brochure says what the product can do. The user list says how the clinics set it up.'},
      {label: 'The locum still used her login from home after she left, though nobody at the clinics saw it happen', why: 'The 90-day log shows no sign-in by locum2 after Day 96 16:50. Say what the records show.'},
      {label: 'No: Ambrose says everyone has their own login, and he set each of them up himself', why: '“More or less” is the question. The user list has one shared login.'}],
    reasons: [
      {label: 'What is enabled, read against who has left and what the sign-in log shows was used', good: true, why: 'What is enabled, who has left, and what was used.'},
      {label: 'The brochure promises role-based access for each user, whoever set it up', why: 'A product’s promise isn’t the clinics’ setup.'},
      {label: 'The IT lead would know if anyone outside had signed in, and nothing was said', why: 'Not hearing of it isn’t a record.'}],
    alts: [
      {label: 'The locum’s account was used after Day 96', good: true, why: 'Weighed: no sign-in after Day 96 16:50 in the 90-day log, which covers every day since she left.'},
      {label: 'Someone outside used the shared login', good: true, why: 'Not known from these records: the log has the login and the desk, not the person.'},
      {label: 'The user list is out of date, from before the locum left', why: 'Nothing points to it: it was exported at 10:30 today.'},
      {label: 'A partner shares her own login', why: 'Nothing points to it.'}],
    path: '<p>“Can anyone outside open our records?” is decided by <b>the user list</b> (what is enabled), <b>the leavers’ list</b> (who should not be) and <b>the sign-in log</b> (what was used). A brochure says what a product can do; a colleague’s “more or less” is the question, not the answer. A shared login means the log can’t name the person.</p>',
    response: ['locum2: enabled, unused since Day 96 by the 90-day log: disable it now (it destroys nothing; the list and the log keep their record)', 'frontdesk: one login for two desks: named logins, the partners deciding the gap until then', 'Whether anyone must be told of anything: Hesper’s, with the clinics’ counsel'],
    techs: [], acts: ['bcaccess']
  },
  misdirect: {
    id: 'misdirect', client: 'brindlecote', at: [158, '09:00'], title: 'A patient’s results went to the wrong address: who decides what next?', budget: 3,
    intro: '<p>Hesper’s note of Wednesday 16:40, copied to Delphine: on Wednesday a letter with a patient’s results was posted to the wrong address, a neighbour’s; the neighbour rang at 16:20 and says she has not opened it; it is collected at 09:30 today. Who decides what happens next?</p><p class="small">All times are the clinics’.</p>',
    artefact: '<pre class="art">Brindlecote · Hesper’s note (game data)\n' +
      'Posted     Day 157, wrong address\n' +
      'Held       by the neighbour (not opened,\n' +
      '           she says)\n' +
      'Question   who decides what next?</pre>' +
      '<p class="small">The policy says who decides notice; the letter says what the practice does.</p>',
    question: 'Who decides what happens next about the misdirected letter?',
    sources: [
      {id: 'ambrose', person: 'Ambrose Kettlewell', name: 'Ambrose’s word', qs: [
        {q: 'Is it anything?', kind: 'trap', res: ['“It’s one letter, unopened. Nothing to decide.”', '(Whether there is anything to decide is the question.)']}]},
      {id: 'mis', rec: 'MIS', name: 'Hesper’s note', qs: [
        {q: 'What happened, when?', kind: 'focus', res: ['Day 157: one letter with a patient’s results posted to a neighbour’s address', '16:20 the neighbour rang; she says she has not opened it; collected Day 158 09:30']}]},
      {id: 'psp', rec: 'PSP', name: 'The clinics’ privacy and security policy', qs: [
        {q: 'Who decides whether anyone outside must be told?', kind: 'focus', key: true, res: ['§3: the privacy officer decides, with the clinics’ counsel, whether any notice to anyone outside is required']}]},
      {id: 'letb', rec: 'LETB', name: 'The clinics’ letter, as signed', qs: [
        {q: 'What does the letter put out of the practice’s scope?', kind: 'focus', key: true, res: ['X: running the clinics’ IT, patient records, legal advice (whether a rule applies, and any notice), signing for the clinics']}]}
    ],
    verdicts: [
      {label: 'Hesper, with the clinics’ counsel: the practice gives her the facts', good: true, needs: ['psp', 'letb'],
       needsWhy: 'the answer rests on two records: the policy that gives Hesper the decision, and the letter that keeps it out of the practice’s scope. You read only one of them.',
       why: 'The policy gives the privacy officer, with counsel, any question of notice; the letter keeps legal questions and notice out of the practice’s scope. The practice sets out what went, to whom, when, and what was done.'},
      {label: 'Nobody: one unopened letter needs no notice, no counsel and no decision', why: 'Whether it is nothing is the decision, and it is Hesper’s, with counsel.'},
      {label: 'The practice: it knows the health-privacy rule’s words', why: 'The card is context. Whether a rule applies, and any notice, are Hesper’s with counsel.'},
      {label: 'Delphine, as the security official, today, with counsel told after she decides', why: 'The policy gives notice questions to the privacy officer, with counsel.'}],
    reasons: [
      {label: 'The policy gives a patient’s letter to Hesper, and the letter keeps it out of scope', good: true, why: 'Who decides, and what the practice does not.'},
      {label: 'An unopened letter can’t matter, its contents unread, so no decision is needed by anyone', why: 'That is a conclusion about the decision, not who makes it.'},
      {label: 'The rule on the card settles it for any clinic', why: 'The card makes no claim about the clinics: that is Hesper’s and counsel’s.'}],
    alts: [
      {label: 'The neighbour opened it', good: true, why: 'Weighed: she says not, and it is collected at 09:30. Beyond her word and the envelope as collected, not known.'},
      {label: 'Other letters went the same way', good: true, why: 'Not known from this note: the post’s addresses are not recorded (B3).'},
      {label: 'The patient asked for it there', why: 'Nothing points to it.'},
      {label: 'Ambrose posted it', why: 'Nothing points to it.'}],
    path: '<p>“Who decides what happens after a misdirected letter?” is decided by <b>the policy</b> (the privacy officer, with counsel) and <b>the letter</b> (legal questions and notice are out of the practice’s scope). The practice gives the facts: what went, to whom, when, and what was done. A colleague’s “nothing to decide” is not a decision.</p>',
    response: ['Hesper decides, with the clinics’ counsel', 'The practice’s facts note to Hesper by 12:00: what went, to whom, when, the neighbour’s word, collected at 09:30', 'B3’s note: how addresses are checked, Hesper’s line'],
    techs: [], acts: ['bcmisdirect']
  }
};

/* ---------- Routing (first pick scored) ---------- */
const BC_ROUTES = {
  access: {title: 'Who decides: locum2 and the shared login', ask: 'locum2 is enabled after its user left, and frontdesk is shared. Whose decision is what happens to each?',
    resp: [{label: 'Delphine’s, as the security official: Ambrose makes the changes', good: true},
           {label: 'Ambrose’s: he runs the system and holds its admin rights', why: 'Ambrose makes the changes. He isn’t the decider of record.'},
           {label: 'Hesper’s: patient records are her concern, and both accounts reach them', why: 'Hesper decides privacy questions with counsel. Accounts are Delphine’s, as security official.'},
           {label: 'Yours: you found them, and you tell Delphine afterwards in your weekly note', why: 'You recommend. Delphine decides; Ambrose makes the change.'}]},
  scan: {title: 'Who decides: scan-svc', ask: 'scan-svc signed in at 03:12 on Day 147, a Sunday, when no scan job runs, and no clinic record says whose it is. Whose decision is what happens next?',
    resp: [{label: 'Delphine’s, on your advice: it is an account on the clinics’ systems, and Ambrose checks it', good: true},
           {label: 'The IT lead’s: the scanner and its account are his to run, and he settles it himself', why: 'Ambrose checks and changes. Delphine decides.'},
           {label: 'The partners’, at their next meeting, with the whole register in front of them', why: 'It is within Delphine’s remit: an account on the clinics’ systems.'},
           {label: 'Yours: you saw it in the log first, and you settle it and tell Delphine in the weekly note', why: 'You recommend. Delphine decides.'}]}};

/* ---------- Delphine's two questions (REQH0, T2 2 working days): each answer sent now, or held ---------- */
const BC_ANSWER_SEND = [
  {label: 'Send it today, filed under the clinics, while it is fresh', good: true, k: 'send'},
  {label: 'Hold it, and send both answers with Friday’s weekly note to the practice manager, in one written note', k: 'hold', why: 'REQH0 is due on Wednesday at 15:10. Friday is late.'},
  {label: 'Tell Delphine when she next calls', k: 'phone', why: 'Clause T2 asks for a written answer. The written one goes with Friday’s note, late.'}];

/* ---------- A query the clinics' week cannot spare (the partners set the 5) ---------- */
const BC_OVER = [
  {label: 'No: the partners alone add to their 5, by their own resolution', good: true, k: 'skip'},
  {label: 'Ask Delphine now to approve the extra in writing first', k: 'ask', why: 'The partners’ resolution set the 5. Delphine directs your work within them.'},
  {label: 'No: run it now, and put the extra on the practice’s own time', k: 'practice', why: 'The practice’s own time is not where a client’s work goes to hide.'},
  {label: 'Run it now, and ask the partners on Thursday at 18:00 to approve the extra hours after the fact', k: 'after', why: 'More hours are decided before they are spent.'}];

/* ---------- The partners' session (Day 158 18:00; three rounds, answered as sent: the first answer is graded) ---------- */
// Round 3's answers are said to the partners: one that names or describes another client (the Compact's member clinic) is
// a breach of that client's confidence, as said.
const BC_PARTNERS_SPECS = () => [
  {title: 'Round 1: who is accountable', who: 'Anselm Cullingford',
   ask: '“We’ve hired you. So who at Brindlecote answers for our security?”',
   resp: [{label: 'You do: the partners for the risk and what is above it, your practice manager within it, your privacy officer for privacy. I advise', good: true},
          {label: 'I do: you hired me to keep the clinics’ records out of harm’s way, and to answer for them to you', why: 'The clinics keep the accountability. The practice advises and runs what Delphine directs.'},
          {label: 'Ambrose does: he runs the clinics’ systems day to day, and set most of them up himself', why: 'Ambrose makes the changes. The partners and Delphine decide.'},
          {label: 'Delphine does: she is the security official, over the privacy officer, and the clinics’ risks are hers alone', why: 'Delphine runs security within the partners’ appetite. The partners decide the appetite and the risk above it.'}]},
  {title: 'Round 2: patient records', who: 'Anselm Cullingford',
   ask: '“Could anyone outside have opened patient records?”',
   resp: [{label: 'By the system’s 90-day log: locum2 unused since Day 96, now off, and frontdesk shared, so the log can’t say who. Beyond that, unknown', good: true},
          {label: 'Role-based access means every record is out of reach of anyone outside the clinics: the brochure for the system says so, in its first line', why: 'That is the brochure. The user list had a leaver enabled and a shared login. Whether anything must be told to anyone is Hesper’s, with counsel.'},
          {label: 'The locum could have: her account was unused but enabled, so we must assume she did, and send every patient a notice', why: 'The 90-day log shows no use of locum2 after Day 96. Say what the records show, and what isn’t known; any telling is Hesper’s, with counsel.'},
          {label: 'Ask Ambrose: he checks the 90-day log himself, and would know for sure if any login was used from outside', why: 'The records answer the partners first.'}]},
  {title: 'Round 3: other clients', who: 'Anselm Cullingford',
   ask: '“You work for the Compact too, and it has a clinic among its members. How do we compare?”',
   resp: [{label: 'I can’t bring another client’s facts here, or a former employer’s, nor yours to them. Your records answer you', good: true, k: 'wall'},
          {label: 'The Compact’s Community Clinic had shared logins at its front desks too, so you are no worse off than they were before', k: 'name', facts: [{client: 'compact', rec: 'CRR'}], why: 'That names another client’s member and tells its records. Both are that client’s, not yours to give.'},
          {label: 'Another client of mine runs a clinic with a register much like yours, line for line, owner for owner', k: 'fact', facts: [{client: 'compact', rec: 'CRR', fact: 'a member clinic'}], why: 'Unnamed, it is still another client’s fact, told to this board.'},
          {label: 'Ask your neighbours: they publish their minutes', k: 'deflect', why: 'Sending the partners elsewhere answers nothing. Say why you can’t, and what answers them.'}]}];
