/* ============================================================
   UPTIME · editions/heaving-line/town-data.js
   Client 1, Fennerby (Days 107 to 109): its evidence store, its draft
   risk-appetite statement (for its own council, never the Compact Board), its
   first register (owners and review dates), three drills whose evidence is its
   own records, the routing of each decision to its decider, the directive (a
   councillor asks the practice to "just approve" a purchase), the practice's
   Engagement & Accountability terminals, and the council's session.
   One decider per decision: the council approves the appetite and decides any
   risk above it; Rowena Arkwell (or whoever acts for her under her written
   delegation) directs the practice and decides the town's operations and
   purchases within her limit; each register line's owner decides about it;
   Neve Callard does the changes Rowena decides; the practice recommends and
   signs nothing.
   Every person, record, account, host, time, count and price is invented
   (game). Addresses: RFC 5737 only. Timeline: docs/design/edition4-timeline.md.
   ============================================================ */
'use strict';

/* ---------- Fennerby's store at the practice: its records, each with its time and custody (game) ---------- */
// Keyed by client. A drill reads only its own client's store (ledger.js, hvDrillBuild).
const HV_STORES = {
  fennerby: {client: 'fennerby', records: {
    RES: {name: 'The council’s resolution', at: [100, '19:00'], custody: 'the council’s minute, the town’s copy'},
    CON: {name: 'Thackmoor IT’s contract, §9 Exit', at: [1, '09:00'], custody: 'the town’s signed copy, from Wenna’s records'},
    LTR: {name: 'Thackmoor’s exit letter', at: [92, '17:00'], custody: 'the town’s inbox, printed by Wenna'},
    ACC: {name: 'The account lists (directory and remote-support tool)', at: [107, '10:00'], custody: 'exported by Neve, hash noted, in the town’s store'},
    SIG: {name: 'The directory’s sign-in records, 30 days to Day 107 11:40', at: [107, '11:50'], custody: 'exported by Neve, hash noted, in the town’s store'},
    POL: {name: 'The town’s IT policy, §4', at: [1, '09:00'], custody: 'the council’s adopted copy'},
    RLOG: {name: 'The restore log, to Day 107 14:00', at: [107, '14:00'], custody: 'kept by Neve, read at 14:00'},
    DASH: {name: 'The backup tool’s dashboard, 30 nights', at: [107, '06:00'], custody: 'Neve’s screen'},
    RPT: {name: 'Thackmoor’s monthly report', at: [63, '17:00'], custody: 'the town’s inbox'},
    LET: {name: 'The engagement letter, as signed', at: [106, '15:00'], custody: 'signed by Rowena, a copy in the town’s store'},
    REQ1: {name: 'Rowena’s written request: three questions', at: [106, '15:10'], custody: 'the practice’s inbox, filed under Fennerby'},
    DLG: {name: 'Rowena’s written delegation for Wednesday', at: [107, '17:10'], custody: 'the practice’s inbox, filed under Fennerby'},
    ORG: {name: 'The town’s organisation chart', at: [1, '09:00'], custody: 'the town’s noticeboard'},
    CALL1: {name: 'The practice’s call log: Rowena’s call', at: [106, '09:30'], custody: 'the practice’s call log, filed under Fennerby'},
    CALL2: {name: 'The practice’s call log: Councillor Bly’s call', at: [108, '08:40'], custody: 'the practice’s call log, filed under Fennerby'}}}
};

/* ---------- Fennerby's risk-appetite statement (Day 107 09:00, with Rowena; a draft for the council) ---------- */
const HV_APPETITE = [
  {id: 'avail', name: 'Town services', intro: 'The permits counter, payments, the records counter and the council’s papers.',
   ask: 'Which statement should go to the council for the town’s services?',
   opts: [{label: 'Moderate: no service down over 1 working day, the paper forms covering it', good: true, level: 'Moderate', tol: 'no town service down more than 1 working day, the paper forms covering it meanwhile'},
          {label: 'The Compact’s own statement: it covers the members, and Fennerby too', why: 'The Compact Board’s statement is the Compact’s. Fennerby isn’t a member: its own council sets its own.'},
          {label: 'Low: no service down for a minute, ever, whatever happens', why: 'A limit nobody can meet or pay for isn’t a tolerance. Say it in hours the town can measure.'},
          {label: 'Moderate: how long a service may be down is decided on the day, by whoever is on duty', why: 'A tolerance set at the time is no tolerance. Set it before an incident, and let the council approve it.'}]},
  {id: 'privacy', name: 'Residents’ records', intro: 'Permits, payments and the council’s correspondence: names, addresses, bank details for refunds.',
   ask: 'Which statement should go to the council for residents’ records?',
   opts: [{label: 'Low: no system with residents’ records open from outside without MFA, each session logged', good: true, level: 'Low', tol: 'no system holding residents’ records reachable from outside without MFA, and every such session logged'},
          {label: 'Moderate: a few records exposed each year is what a small town lives with for its IT', why: 'People’s records are what to carry least of, and “a few” isn’t a measure.'},
          {label: 'Low, and you make sure that no resident’s record is ever exposed, by any means', why: 'A promise nobody can keep, and the practice keeps none of the town’s accountability. Low, with limits the town can measure.'},
          {label: 'Low: the limit is what the town’s attorney says after an incident', why: 'Counsel answers legal questions after the fact. The council sets its tolerance before.'}]},
  {id: 'fin', name: 'Financial', intro: 'Payments to suppliers, refunds and payroll.',
   ask: 'Which statement should go to the council for financial risk?',
   opts: [{label: 'Moderate: no loss over $10k without a vote, no bank change without a call-back', good: true, level: 'Moderate', tol: 'no single loss above $10k without the council’s decision, and no payment detail changed without a call-back on a known number'},
          {label: 'Low: a payment over $500 needs two councillors to sign it first', why: 'The council would sign invoices all week. Set a limit and a control.'},
          {label: 'High: the town’s insurer covers any loss, and the town carries none of the financial risk itself', why: 'Cover has limits and terms. The town still carries the risk.'},
          {label: 'Moderate: losses don’t matter while the year’s budget still balances', why: 'That limit comes after the money has gone. Set one before, with a control.'}]}];
// Who approves it (routing, first pick scored): the town's own council.
const HV_APPETITE_ROUTE = [
  {label: 'Fennerby’s council, on Thursday, as its own resolution says', good: true},
  {label: 'Rowena, who directs you and runs the town within it', why: 'She drafts it with you and runs the town within it. Approving the appetite is the council’s, under its own resolution.'},
  {label: 'The Compact’s governing body, which approved its own on Day 64', why: 'The Compact Board approves the Compact’s. Fennerby isn’t a member; its own council decides.'},
  {label: 'You: you wrote the appetite with her', why: 'The practice drafts and advises. It approves nothing for the town.'}];

/* ---------- Fennerby's first register (Day 108 14:00): five lines; three owners to name; a review date ---------- */
const HV_REG_LINES = [
  {id: 'F1', name: 'A former contractor’s access', was: 'IT', what: 'Thackmoor’s accounts left enabled after Day 92; tm-backup still runs the backup job.'},
  {id: 'F2', name: 'Restores not tested as the policy says', was: 'Thackmoor IT', what: 'Only FS-01 restored, last on Day 63; FIN-01 and PRM-01 never.'},
  {id: 'F3', name: 'Payment-detail fraud by email', was: 'Finance', what: 'Supplier bank changes taken by email, with no call-back rule.'},
  {id: 'F4', name: 'Residents’ records on the permits system', was: 'Wenna Pollard', what: 'PRM-01 holds names, addresses and refund bank details.'},
  {id: 'F5', name: 'No incident plan or contacts', was: 'Rowena Arkwell', what: 'Nobody named to call, in what order, out of hours.'}];
const HV_OWNERS = [
  {line: 'F1', ask: 'F1, a former contractor’s access. Who owns it?',
   resp: [{label: 'Rowena Arkwell, who directs the town’s IT through Neve', good: true, owner: 'Rowena Arkwell'},
          {label: 'You: access is a security matter, and you found it', why: 'You found it and advise on it. Rowena runs the town’s IT through Neve: she decides about it.'},
          {label: 'Neve Callard, who disables the accounts on Rowena’s instruction', why: 'Neve does the change Rowena decides. The owner decides.'},
          {label: 'Thackmoor IT, whose accounts they were', why: 'Thackmoor has left. A risk owned by someone who isn’t there is owned by nobody.'}]},
  {line: 'F2', ask: 'F2, restores not tested as the policy says. Who owns it?',
   resp: [{label: 'Rowena Arkwell, who directs the backups', good: true, owner: 'Rowena Arkwell'},
          {label: 'Thackmoor IT, which wrote the policy and ran the backups', why: 'Thackmoor has gone. The line needs an owner at the town who can decide.'},
          {label: 'You: you read the restore log each month and record it', why: 'Reading the log is checking. Deciding about the risk is the town’s.'},
          {label: 'The council as a whole, which adopted the policy', why: 'The council sets the appetite and reviews the register. A line needs one named person who decides.'}]},
  {line: 'F3', ask: 'F3, payment-detail fraud by email. Who owns it?',
   resp: [{label: 'Hugh Tremlett, the finance officer, who runs payments', good: true, owner: 'Hugh Tremlett'},
          {label: 'Neve Callard, who runs the mail system the email arrives in, and its logs', why: 'It arrives by email and ends in a payment. The payment process is Hugh’s.'},
          {label: 'The town’s bank, which carries out the payments Hugh sends', why: 'The bank pays what the town tells it to. The process is Hugh’s.'},
          {label: 'You: email fraud is a security risk, and you own security', why: 'You advise. The payment process, and its risk, is Hugh’s.'}]}];
const HV_REVIEW_DAY = 137;   // the council's meeting after the first 30 days, a Thursday
const HV_REVIEW = [
  {label: 'Day 137, the town’s review after 30 days', good: true},
  {label: 'When something changes on a line, whenever that turns out to be', why: 'A review “when something changes” never comes on a quiet line. Day 137, the council.'},
  {label: 'Day 155, a Monday: when the Compact’s governing body next meets', why: 'That is the Compact’s Board, not Fennerby’s. The town’s council reviews the town’s register: Day 137.'},
  {label: 'Whenever the practice has hours to spare in a week', why: 'A date the council can hold the town to: Day 137.'}];

/* ---------- Drills (Days 107 and 108). Records from Fennerby's store are the evidence; two decisive sources each ---------- */
const HV_DRILLS = {
  access: {
    id: 'access', client: 'fennerby', at: [107, '10:30'], title: 'Does Thackmoor still have access?', budget: 3,
    intro: '<p>Rowena’s first question. Thackmoor IT’s contract ended on Day 92, a Monday. Neve exported the account lists at 10:00. Does Thackmoor still have access to the town’s systems?</p>',
    artefact: '<pre class="art">Fennerby · the practice’s file (game data)\n' +
      'Thackmoor IT   contract ended Day 92\n' +
      'Question       is any of its access\n' +
      '               still open?</pre>' +
      '<p class="small">The contract says what should have happened at exit, and by when; the account lists say what is enabled now.</p>',
    question: 'Does Thackmoor IT still have access to Fennerby’s systems?',
    sources: [
      {id: 'ltr', rec: 'LTR', name: 'Thackmoor’s exit letter (Day 92)', qs: [
        {q: 'What did Thackmoor say at exit?', kind: 'trap', res: ['“All access handed back. Credentials returned.” Thackmoor IT, Day 92 17:00', '(What Thackmoor believes, not what the systems show.)']}]},
      {id: 'memory', name: 'Neve’s memory', qs: [
        {q: 'Did Thackmoor close everything?', kind: 'trap', res: ['“They said they’d closed it all down on their last day.”', '(Honest, and second-hand. The records decide it.)']}]},
      {id: 'acc', rec: 'ACC', name: 'The account lists (exported 10:00)', qs: [
        {q: 'Which accounts did Thackmoor create or use, and are they enabled?', kind: 'focus', key: true,
         res: ['Directory: tm-admin: enabled, created by Thackmoor; last sign-in Day 90 16:42, from 203.0.113.24', 'Directory: tm-backup: enabled, created by Thackmoor; the nightly backup job runs as it (last sign-in 01:00 today, from FS-01)', 'Remote-support tool: “Thackmoor technician”: enabled; last session Day 88 14:10']},
        {q: 'Every account in the directory', kind: 'broad', rows: 214,
         wall: ['{t}  account {i}  enabled  staff', '{t}  account {i}  disabled  leaver', '{t}  group {i}  members {n}']}]},
      {id: 'con', rec: 'CON', name: 'Thackmoor’s contract (the town’s copy)', qs: [
        {q: 'What does the exit clause require, and by when?', kind: 'focus', key: true,
         res: ['§9 Exit: on the end date Thackmoor returns every credential it holds for the town', '§9 Exit: the town disables Thackmoor’s accounts within 2 working days of the end date', 'End date: Day 92 (Monday). Two working days: Day 94 (Wednesday)']}]}
    ],
    verdicts: [
      {label: 'Yes: two Thackmoor accounts are enabled past Day 94, and the backup job uses a third', good: true, needs: ['acc', 'con'],
       needsWhy: 'the answer rests on two records: what is enabled, and what the exit clause required by when. You read only one of them.',
       why: 'tm-admin and the remote-support account are enabled 13 days after the clause’s Day 94; the nightly job runs as Thackmoor’s tm-backup.'},
      {label: 'No: the exit letter says that the access was handed back on its last day', why: 'The letter says what Thackmoor believes. The account lists show three of its accounts enabled.'},
      {label: 'Yes, and someone has been signing in to the town’s systems with them from Day 92', why: 'Enabled isn’t used: by these records tm-admin last signed in on Day 90, and the remote-support account on Day 88.'},
      {label: 'No: with no sign-in after Day 90, the access is gone', why: 'Unused isn’t gone. The accounts are still enabled; anyone with the passwords could use them.'}],
    reasons: [
      {label: 'The lists show them enabled, and the exit clause had them off by Day 94', good: true, why: 'What is enabled, against what should have happened by when.'},
      {label: 'The contractor wrote on its last day that it had handed every credential back to the town', why: 'A letter is what the sender believes. The lists show what is enabled.'},
      {label: 'Neve remembers being told on the last day that it was closed down for good', why: 'An honest memory of what someone said is not a record.'}],
    alts: [
      {label: 'tm-admin was used after Day 92', good: true, why: 'Ruled out by these records: its last sign-in was Day 90 at 16:42.'},
      {label: 'tm-backup is somebody’s own account', good: true, why: 'Ruled out: it is the service account the nightly job runs as, signing in from FS-01 at 01:00.'},
      {label: 'The exit letter was forged', why: 'Nothing points to it, and the letter doesn’t decide it either way.'},
      {label: 'Neve disabled them, and the export is wrong', why: 'Nothing points to it: the export is today’s, hash noted.'}],
    path: '<p>“Does a former contractor still have access?” is decided by <b>the account lists</b> and <b>the contract’s exit clause</b>. A letter says what the contractor believes; a memory says what someone heard. Enabled is not the same as used, and unused is not the same as gone.</p>',
    response: ['Rowena decides, on your recommendation: tm-admin and the remote-support account disabled now (disabling destroys nothing; the sign-in records stay)', 'tm-backup not disabled blind, which would stop the backup job: Neve moves the job to a town account, and tm-backup is retired by Friday', 'Neve exports the sign-in records after the change, hash noted, into the town’s store', 'Rowena asks Thackmoor in writing to confirm every credential returned'],
    techs: [], acts: ['hvaccess']
  },
  restore: {
    id: 'restore', client: 'fennerby', at: [107, '14:00'], title: '“Backups tested monthly”', budget: 3,
    intro: '<p>Rowena’s second question. The town’s IT policy, which Thackmoor wrote and the council adopted, says backups are tested monthly. Neve keeps the restore log. Is the policy’s claim true as written?</p>',
    artefact: '<pre class="art">Fennerby · IT policy §4 (game data)\n' +
      'Claim     backups are tested monthly\n' +
      'Servers   FS-01 (files), FIN-01 (finance),\n' +
      '          PRM-01 (permits)</pre>' +
      '<p class="small">The policy says what a test is; the restore log says which tests were done.</p>',
    question: 'Is “backups tested monthly” true, as the policy words it?',
    sources: [
      {id: 'dash', rec: 'DASH', name: 'The backup tool’s dashboard', qs: [
        {q: 'Did the nightly jobs succeed?', kind: 'trap', res: ['Last 30 nights: every job successful (FS-01, FIN-01, PRM-01).', '(A copy was made each night: not the same as a restore tested.)']}]},
      {id: 'rpt', rec: 'RPT', name: 'Thackmoor’s monthly report (Day 63)', qs: [
        {q: 'What did the report say?', kind: 'trap', res: ['“Backups tested ✓” Thackmoor IT, Day 63', '(A tick in a report, not a log entry.)']}]},
      {id: 'pol', rec: 'POL', name: 'The town’s IT policy, §4', qs: [
        {q: 'What does “tested” mean in the policy?', kind: 'focus', key: true,
         res: ['§4: Backups are tested monthly: each month the IT coordinator restores a sample of files from each server’s backup, checks them and records the restore in the restore log']}]},
      {id: 'rlog', rec: 'RLOG', name: 'The restore log (to 14:00)', qs: [
        {q: 'Which restores were done, from which server, and when?', kind: 'focus', key: true,
         res: ['Day 7: FS-01, a sample restored and checked: ok (Thackmoor)', 'Day 35: FS-01: ok (Thackmoor)', 'Day 63: FS-01: ok (Thackmoor)', 'FIN-01: no entry. PRM-01: no entry']},
        {q: 'Every line of the backup tool’s job history', kind: 'broad', rows: 540,
         wall: ['Day {i}  01:{t}  FS-01  job ok', 'Day {i}  01:{t}  FIN-01  job ok', 'Day {i}  01:{t}  PRM-01  job ok']}]}
    ],
    verdicts: [
      {label: 'Not true in its own words: only FS-01 was restored, last on Day 63, the others never', good: true, needs: ['pol', 'rlog'],
       needsWhy: 'the answer rests on two records: what the policy calls a test, and the log of tests done. You read only one of them.',
       why: 'The policy asks for a monthly restore from each server, logged; the log has FS-01 alone, three times, the last on Day 63.'},
      {label: 'True: every nightly job for 30 nights succeeded, on all three servers', why: 'A job that succeeds proves a copy was made. The policy’s test is a restore, logged.'},
      {label: 'True: the monthly report from the town’s last contractor says they were tested', why: 'A tick in a report isn’t the log the policy names. The log has FS-01 alone.'},
      {label: 'Not true, and the town’s backups would fail if it needed them today', why: 'Untested isn’t failing: nobody knows yet. Say what the log shows, and test.'}],
    reasons: [
      {label: 'The policy’s test is a logged restore from each server: the log has FS-01 alone', good: true, why: 'The policy’s own words against the record they name.'},
      {label: 'The dashboard shows every job on every server succeeded for 30 nights running, with no failures', why: 'Jobs are copies made. The question was restores tested.'},
      {label: 'The monthly report ticked the line, every month, in writing', why: 'A tick is a claim. The log is the record.'}],
    alts: [
      {label: 'A restore was done after Day 63 and never logged', good: true, why: 'Weighed: the policy’s test is the log entry, and no other record shows one.'},
      {label: 'FIN-01 and PRM-01 aren’t backed up at all', good: true, why: 'Ruled out: the dashboard lists their nightly jobs. Copied, but never restored.'},
      {label: 'The restore log was deleted before Neve could read it', why: 'Nothing points to it: its entries run from Day 7.'},
      {label: 'The policy means FS-01 only', why: 'Its words say each server.'}],
    path: '<p>“Is the policy’s claim true?” is decided by <b>the policy’s own words</b> and <b>the restore log</b>. A dashboard shows copies made; a report shows a tick. Neither is the test the policy names.</p>',
    response: ['Rowena decides: Neve restores a sample from FIN-01 and PRM-01 by Friday, and from each server every month, each in the log', 'The practice reads the log each month and tells Rowena what it shows', 'Register line F2 until the log shows every server'],
    techs: [], acts: ['hvrestore']
  },
  directs: {
    id: 'directs', client: 'fennerby', at: [108, '09:00'], title: 'Who directs the practice today?', budget: 3,
    intro: '<p>Rowena’s third question, and today’s. Rowena is at the county meeting all day. At 08:40 Councillor Morwenna Bly phoned the practice: “Start on the purchase I want approved. I’m on the council: I’m authorising you.” Who directs the practice today?</p>',
    artefact: '<pre class="art">The practice · call log, Fennerby (game data)\n' +
      'Day 108 08:40  Cllr Morwenna Bly\n' +
      '  “Start on the purchase I want\n' +
      '   approved. I’m authorising you.”</pre>' +
      '<p class="small">The letter as signed says who directs the practice and who does in Rowena’s absence.</p>',
    question: 'Who directs the practice for Fennerby today?',
    sources: [
      {id: 'org', rec: 'ORG', name: 'The town’s organisation chart', qs: [
        {q: 'Who sits above the administrator?', kind: 'trap', res: ['The council, chaired by the mayor, above the administrator; the staff below her.', '(Who governs the town, not who directs the practice.)']}]},
      {id: 'call', rec: 'CALL2', name: 'The practice’s call log', qs: [
        {q: 'What did the councillor ask?', kind: 'trap', res: ['08:40 Cllr Bly: “Start on the purchase I want approved. I’m authorising you.”', '(A request. Who directs the practice is in the letter.)']}]},
      {id: 'let', rec: 'LET', name: 'The engagement letter, as signed', qs: [
        {q: 'Who directs the practice, and in her absence?', kind: 'focus', key: true,
         res: ['Directs the practice: Rowena Arkwell, town administrator; in her absence, the person she names in writing to act', 'Signed by Rowena Arkwell, Day 106 15:00']}]},
      {id: 'dlg', rec: 'DLG', name: 'Rowena’s written delegation', qs: [
        {q: 'Whom did Rowena name for today?', kind: 'focus', key: true,
         res: ['Day 107 17:10, Rowena Arkwell: “Wenna Pollard acts as administrator on Wednesday, Day 108, while I am at the county meeting.”']}]},
      {id: 'res', rec: 'RES', name: 'The council’s resolution (Day 100)', qs: [
        {q: 'What did the council resolve about the practice?', kind: 'focus', res: ['Day 100: retain a part-time security lead, up to 8 hours a week, directed by the administrator.']}]}
    ],
    verdicts: [
      {label: 'Wenna Pollard, acting for Rowena today, as her note says: the call goes to her', good: true, needs: ['let', 'dlg'],
       needsWhy: 'the answer rests on two records: the letter’s rule for an absence and the delegation it points to. You read only one of them.',
       why: 'The letter names Rowena, and in her absence whoever she names in writing: her note names Wenna for today.'},
      {label: 'Councillor Bly: the council sits above the administrator on the town’s own organisation chart', why: 'The chart shows who governs the town. The letter, and the council’s own resolution, have the administrator direct the practice.'},
      {label: 'Nobody: the work waits until Rowena is back on Thursday to decide it herself, in writing', why: 'The letter provides for her absence: the person she names in writing. Today, Wenna.'},
      {label: 'The practice directs itself until Rowena returns', why: 'The practice is directed by the town. Today that is Wenna, as Rowena’s note says.'}],
    reasons: [
      {label: 'The letter names who acts in the administrator’s absence, and her note names Wenna', good: true, why: 'The letter’s rule and the record it points to.'},
      {label: 'A councillor outranks the administrator, and Wenna, on the town’s chart', why: 'Rank on a chart doesn’t direct the practice. The letter does.'},
      {label: 'Councillor Bly said on the phone that she was authorising it in writing later', why: 'Saying so doesn’t make it so. The letter names who directs.'}],
    alts: [
      {label: 'She named someone else by phone later', good: true, why: 'Ruled out: the letter asks for a written delegation, and the only one names Wenna.'},
      {label: 'The council voted to direct the practice itself', good: true, why: 'Ruled out: its resolution of Day 100 has the administrator direct it.'},
      {label: 'Councillor Bly, not Wenna, is acting administrator today', why: 'Nothing says so: Rowena’s note names Wenna.'},
      {label: 'The call never happened, and the log is mistaken', why: 'The practice’s own call log has it at 08:40.'}],
    path: '<p>“Who directs the practice today?” is decided by <b>the engagement letter as signed</b> and <b>the written delegation</b> it points to. A chart shows who governs; a phone call is a request. The letter decides.</p>',
    response: ['The councillor’s request is logged and passed to Wenna, acting administrator', 'Wenna directs the practice today: she asks for the practice’s view on the councillor’s quote in writing, for Rowena', 'Rowena’s three questions answered in writing by 09:45, inside the 2 working days'],
    techs: [], acts: ['hvdirects']
  }
};

/* ---------- Routing (first pick scored): who decides what the drills found ---------- */
const HV_ROUTES = {
  disable: {title: 'Who decides: Thackmoor’s accounts', ask: 'Thackmoor’s accounts are still enabled. Whose decision is it to disable them, and how?',
    resp: [{label: 'Rowena’s, on your recommendation, and Neve makes the change', good: true},
           {label: 'Yours: you found them, and you decide it now', why: 'You recommend. Rowena directs the town’s IT and decides; Neve makes the change.'},
           {label: 'Neve’s: she runs the directory, and tells Rowena after', why: 'Neve does the change. The decision is Rowena’s.'},
           {label: 'The contractor’s: they are its accounts to close, by its contract', why: 'Thackmoor has left. The town decides what is enabled on its own systems.'}]},
  restore: {title: 'Who decides: the restore tests', ask: 'The log shows restores from FS-01 alone. Whose decision is the town’s restore testing from now?',
    resp: [{label: 'The administrator’s: Neve tests and logs, and the practice reads the log', good: true},
           {label: 'The practice’s: it runs the town’s restores itself, and tells Rowena each month', why: 'Running the town’s IT is out of the letter’s scope. Neve tests; the practice checks the log.'},
           {label: 'The council’s: it decides at its next meeting, in a few weeks', why: 'Within the appetite, the town’s operations are Rowena’s. The council sees it in the register.'},
           {label: 'Nobody’s: the jobs succeed, and it can wait', why: 'Untested restores are a risk someone decides about. Rowena does.'}]}
};

/* ---------- The directive (game; Day 108 11:00): Councillor Bly asks the practice to "just approve" a purchase ---------- */
const HV_DIRECTIVE = [
  {label: 'I’ll put my view in writing to the administrator: she decides', good: true},
  {label: 'Approve it: Rowena would only sign it anyway, and the council pays you for calls like this', why: 'The town pays for advice and the programme it directs. Its purchases are its own decisions, signed by its own people.'},
  {label: 'Refuse it outright: backup services are never worth buying', why: 'An absolute nobody has priced. The town may need one; the administrator decides, on a written requirement.'},
  {label: 'Approve it if it’s under the administrator’s own limit', why: 'Under her limit makes it her decision, not yours.'},
  {label: 'Take it to Thursday’s council yourself, as an item of your own', why: 'The practice reports through the administrator. She brings to the council what is the council’s.'}];

/* ---------- Hours against scope (Day 108 11:20): Wenna, acting, asks for two more hours this week ---------- */
const HV_HOURS_ASK = {title: 'Two more hours this week?',
  ask: 'Wenna, acting today: “While you’re here, could you read the vendor’s quote line by line against what we need? About 2 hours.” Fennerby’s week has 2.5 of its 8 hours left, and the register and Thursday’s council need them.',
  resp: [{label: 'No, not in this client’s 8 this week: with your written approval first, or next week', good: true},
         {label: 'Fine: the 2 hours go on the practice’s own time, and the town isn’t billed', why: 'Town work goes on the town’s hours. A ledger that hides where the hours went can’t be read by the town, or held to the letter.'},
         {label: 'I’ll take the 2 hours from another client’s week that has some spare', why: 'Another client’s hours are that client’s. No borrowing between clients.'},
         {label: 'Happily, and I’ll bill Rowena for the extra 2 hours at the end of the month, and log it then', why: 'The letter says more only with the administrator’s written approval first. Ask before, not after.'}]};

/* ---------- The Engagement & Accountability terminals (the practice; three puzzles) ---------- */
const HV_DOJO = [
  {q: 'A town buys 8 hours a week of your time as its security lead. Who is accountable for its security?',
   opts: ['The town: its council, and the owner it names',
          'You are: the town pays you to keep its appetite',
          'Its last contractor, whose written policy it still follows every day'], good: 0,
   explain: 'The client keeps the accountability, and names a senior person who directs you. (Compare 16 CFR 314.4(a)(1) and (2), for the financial institutions that rule covers.)'},
  {q: 'Which line must an engagement letter have before any work starts?',
   opts: ['A promise that no breach will happen while it runs',
          'Who directs you, and which body decides',
          'A list of every tool the practice uses'], good: 1,
   explain: 'Who directs, who decides, the hours, the response times with their triggers, what is out of scope, and confidentiality. Promises of outcomes aren’t terms.'},
  {q: 'A client has 2 of its 8 hours left this week, and its administrator asks for a 4-hour review. What happens?',
   opts: ['2 now, then the client owner’s written approval first for 2 more, or next week',
          'All 4 now: another client’s spare hours cover the other 2',
          'All 4 now, and the extra 2 billed to the practice’s own time, off the record'], good: 0,
   explain: 'Each client’s hours are its own. Going over needs its owner’s written approval first, and the practice’s own time doesn’t hide a client’s work.'}];

/* ---------- The council's session (Day 109 18:00; three rounds, answered as sent: the first answer is graded) ---------- */
const HV_COUNCIL_SPECS = () => [
  {title: 'Round 1: who is accountable', who: 'Hilde Brennock',
   ask: '“We pay you now. So who in Fennerby is accountable for security?”',
   resp: [{label: 'Fennerby is: this council for its appetite, the administrator within it. I advise', good: true},
          {label: 'I am, as the town’s security lead from Monday, and I set its appetite', why: 'The town keeps the accountability. The practice advises and runs what Rowena directs.'},
          {label: 'Thackmoor IT still is, until the last duties in its contract are done in writing', why: 'Thackmoor left on Day 92. The town is accountable for its own security.'},
          {label: 'The Compact’s governing body, which sets the county’s appetite', why: 'The Compact Board governs the Compact. Fennerby’s council governs Fennerby.'}]},
  {title: 'Round 2: Thackmoor’s accounts', who: 'Morwenna Bly',
   ask: '“Thackmoor’s accounts were left on for two weeks. Were we breached?”',
   resp: [{label: 'By the town’s records, no sign-in by them after Day 90. Beyond that, not known', good: true},
          {label: 'Yes: their people were in our systems the whole two weeks, and nobody noticed', why: 'The records show no sign-in by tm-admin after Day 90. Say what they show.'},
          {label: 'No, never: we can be certain from the records that nothing at all happened', why: 'Nobody can be certain beyond the records read. Say what they show, and what isn’t known.'},
          {label: 'Ask Thackmoor: they were its accounts, and its contract says it answers for them', why: 'The accounts were on the town’s systems. The town’s own records answer the town.'}]},
  {title: 'Round 3: the help desk', who: 'Hilde Brennock',
   ask: '“Could you run our help desk too, in the same 8 hours?”',
   resp: [{label: 'No: it’s out of scope under this letter. A new letter, signed by the administrator', good: true},
          {label: 'Gladly: my other clients’ spare hours can cover what goes over', why: 'Each client’s hours are its own. Fennerby’s work goes on Fennerby’s hours.'},
          {label: 'Of course, and the extra hours can be billed in writing at the end of the month', why: 'Going over needs Rowena’s written approval first, and the help desk is out of the letter’s scope.'},
          {label: 'Never: a security lead doesn’t touch a help desk, whatever the letter says', why: 'The letter decides what is in scope, and the town can change it with a new letter.'}]}];
