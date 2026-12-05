/* ============================================================
   UPTIME · editions/lighterage/renew-data.js
   Reports and renewals (slice 4; the Compact's papers on Friday, Day 243;
   the reporting week, Days 246 to 250): the records of Days 160 to 242 in
   each client's own store (read in Friday's post, each with its decider and
   date), the weeks' hours statements, this week's records, the 16 CFR
   314.4(i) comparison card [fact], the report builder's rows (built from a
   client's own record, never constant: RN_ROWS(client, rec)), the three
   drills (Fennerby: can the report say "tested"?; the clinics: does this
   belong as material?; the co-op: who decides the renewal?), the Compact
   Board's standing rounds, Audra Finch's request, and the Reporting &
   Renewal terminals.
   One decider per decision: each client's governing body decides whether to
   continue the engagement, change its hours, or end it, from its own record;
   the practice reports and recommends, lobbies nobody, and signs nothing.
   Every person, record, account, time, count and hour is invented (game) but
   the comparison card's words (Cornell LII, re-checked 2026-12-05; facts_ed4.md).
   Timeline: docs/design/edition4-timeline.md (slice 4).
   ============================================================ */
'use strict';

const RN_PAGE = 9;          // the report's page: lines a governing body reads (game)
const rnH = n => { const r = Math.round(n * 100) / 100; return Number.isInteger(r * 10) ? r.toFixed(1) : String(r); };
const rnAt = a => 'Day ' + a[0] + ' ' + a[1];

/* ---------- The 16 CFR 314.4(i) comparison card [fact], quoted exactly from facts_ed4.md (slice 4) ---------- */
// Labelled as the earlier cards are (HV_3144A_LABEL, prologue-data.js): a comparison only, no claim about what applies.
const RN_3144I_QUOTE = ['Require your Qualified Individual to report in writing, regularly and at least annually, to your board of directors or equivalent governing body.',
  'If no such board of directors or equivalent governing body exists, such report shall be timely presented to a senior officer responsible for your information security program.',
  'The report shall include the following information:',
  '(1) The overall status of the information security program and your compliance with this part; and',
  '(2) Material matters related to the information security program, addressing issues such as risk assessment, risk management and control decisions, service provider arrangements, results of testing, security events or violations and management\'s responses thereto, and recommendations for changes in the information security program.'];
const RN_3144I_CARD = o => '<div class="fm"><p><b>How a US rule for certain financial institutions frames a security lead’s report (comparison only)</b></p>' +
  '<p class="small">A comparison only. 16 CFR 314 applies to financial institutions as 16 CFR 314.2 defines them, by what a business does (“engaging in an activity that is financial in nature”). This game makes no claim about what applies to ' + o.who + '.</p>' +
  '<p>16 CFR 314.4(i): “' + RN_3144I_QUOTE[0] + ' ' + RN_3144I_QUOTE[1] + ' ' + RN_3144I_QUOTE[2] + '</p><p>' + RN_3144I_QUOTE[3] + '</p><p>' + RN_3144I_QUOTE[4] + '”</p>' +
  '<p class="small">The shape, for ' + o.a + ' (game): a written report to the body that decides, regularly; where the programme stands; the matters that body needs to steer by, each with its decider; and recommendations it decides.</p></div>';

/* ---------- Each client's records of Days 160 to 250 (each in its own store; times are the client's) ---------- */
Object.assign(HV_STORES.fennerby.records, {
  TRC162: {name: 'The mail service’s message trace for Hugh’s mailbox, Day 157 07:52 to 09:25', at: [162, '10:00'], custody: 'exported by Neve, hash noted, in the town’s store', covers: [[157, '07:52'], [157, '09:25']]},
  DEC162: {name: 'Rowena’s decision record, Day 162', at: [162, '14:00'], custody: 'Rowena’s note, filed under Fennerby'},
  QTE163: {name: 'Rowena’s decision record on the quotes, Day 163', at: [163, '10:00'], custody: 'Rowena’s note, filed under Fennerby'},
  TTR164: {name: 'Neve’s notes of the incident plan’s first tabletop, Day 164', at: [164, '11:30'], custody: 'Neve’s notes, a copy sent by Rowena'},
  RES165: {name: 'The council’s resolution, Day 165', at: [165, '18:40'], custody: 'Wenna’s minute, the town’s copy'},
  CHG187: {name: 'Neve’s change record, Day 187', at: [187, '15:00'], custody: 'written by Neve, a copy sent by Rowena'},
  RDEC212: {name: 'Rowena’s decision record, Day 212', at: [212, '09:00'], custody: 'Rowena’s note, filed under Fennerby'},
  MIN228: {name: 'The council’s minute, Day 228', at: [228, '18:40'], custody: 'Wenna’s minute, the town’s copy'},
  HRSF: {name: 'The practice’s weekly hours statements to Rowena, to Day 242', at: [242, '17:00'], custody: 'the practice’s statements, filed under Fennerby'},
  REQ3: {name: 'Rowena’s written request, Day 243 16:00', at: [243, '16:00'], custody: 'the practice’s inbox, filed under Fennerby'},
  SCH: {name: 'Neve’s restore schedule', at: [246, '13:30'], custody: 'Neve’s calendar, printed, a copy sent with the log'},
  RLOG3: {name: 'The restore log, Day 110 to Day 246 13:30', at: [246, '13:30'], custody: 'photographed by Neve at 13:30, hash noted, a copy in the town’s store', covers: [[110, '00:00'], [246, '13:30']]},
  DRF: {name: 'Rowena’s draft line for the report', at: [246, '13:30'], custody: 'Rowena’s email, filed under Fennerby'}});
Object.assign(HV_STORES.tarnwick.records, {
  MIN158: {name: 'The board’s minute, Day 158', at: [158, '19:40'], custody: 'Rhian’s minute, the co-op’s copy'},
  MIN186C: {name: 'The board’s minute, Day 186', at: [186, '19:40'], custody: 'Rhian’s minute, the co-op’s copy'},
  EXC214: {name: 'Emrys’s exercise record, Day 214', at: [214, '12:00'], custody: 'written by Emrys, in the co-op’s store'},
  CHGC5: {name: 'Emrys’s change record, Day 221', at: [221, '10:00'], custody: 'written by Emrys, in the co-op’s store'},
  MIN228C: {name: 'The board’s minute, Day 228', at: [228, '19:40'], custody: 'Rhian’s minute, the co-op’s copy'},
  MIN242: {name: 'The board’s minute, Day 242', at: [242, '19:40'], custody: 'Rhian’s minute, the co-op’s copy'},
  HRSC: {name: 'The practice’s weekly hours statements to Ottilie, to Day 242', at: [242, '17:00'], custody: 'the practice’s statements, filed under the co-op'},
  REQC6: {name: 'Ottilie’s written request, Day 243 11:00', at: [243, '11:00'], custody: 'the practice’s inbox, filed under the co-op'}});
Object.assign(HV_STORES.brindlecote.records, {
  MINB158: {name: 'The partners’ minute, Day 158, with the appetite it approved', at: [158, '18:40'], custody: 'Hesper’s minute, the clinics’ copy'},
  HQD162: {name: 'Hesper’s decision record, Day 162', at: [162, '12:00'], custody: 'Hesper’s note, in the clinics’ store'},
  SCN165: {name: 'Ambrose’s record on the scanning service’s account, Day 165', at: [165, '11:00'], custody: 'written by Ambrose, in the clinics’ store'},
  DECS165: {name: 'Delphine’s decision record, Day 165', at: [165, '11:30'], custody: 'Delphine’s note, in the clinics’ store'},
  MINB165: {name: 'The partners’ minute, Day 165', at: [165, '18:40'], custody: 'Hesper’s minute, the clinics’ copy'},
  DLV: {name: 'The system supplier’s delivery note', at: [165, '09:00'], custody: 'the supplier’s note as it states it'},
  CHGB2: {name: 'Ambrose’s change record, Day 170', at: [170, '10:00'], custody: 'written by Ambrose, in the clinics’ store'},
  MINB186: {name: 'The partners’ minute, Day 186', at: [186, '18:40'], custody: 'Hesper’s minute, the clinics’ copy'},
  HRSB: {name: 'The practice’s weekly hours statements to Delphine, to Day 242', at: [242, '17:00'], custody: 'the practice’s statements, filed under the clinics'},
  REQH1: {name: 'Delphine’s written request, Day 246 15:00', at: [246, '15:00'], custody: 'the practice’s inbox, filed under the clinics'}});
Object.assign(HV_STORES.compact.records, {
  REX215: {name: 'Beatriz’s exports: the sign-ins of EX-02’s accounts and of fin-ap, 30 days to Day 215 08:00', at: [215, '08:00'], custody: 'exported by Beatriz, hash noted, in the Compact’s store', covers: [[185, '08:00'], [215, '08:00']]},
  RDX219: {name: 'The practice’s reading of EX-02’s and EX-04’s controls, Day 219', at: [219, '16:00'], custody: 'sent to Edda, filed under the Compact'},
  XFR236: {name: 'Marit’s note on cp-xfer’s interim measures, Day 236', at: [236, '15:00'], custody: 'Marit’s note, with CP-XFER-01’s log, hash noted'},
  NOTE239: {name: 'The chair’s agenda for Day 246', at: [239, '10:00'], custody: 'Ivor’s note, the Compact’s copy'},
  REQP2: {name: 'Edda’s written request, Day 241 12:00', at: [241, '12:00'], custody: 'the practice’s inbox, filed under the Compact'},
  HRSP: {name: 'The practice’s weekly hours statements to Edda, to Day 242', at: [242, '17:00'], custody: 'the practice’s statements, filed under the Compact'},
  M246: {name: 'The Compact Board’s minute, Day 246 10:40', at: [246, '10:40'], custody: 'the Compact’s minute book; a copy to the practice at 10:50'}});

/* ---------- The weeks' hours, as each client's statements record them (told weeks; game) ---------- */
// Each the practice's hours statement for that week, filed under the client. Logged on the ledger when the post is read, one
// entry per week, each directed by the client's director, each within its cap (Fennerby's week of Day 162 with its council's
// written approval of Day 165, recorded first). Week of Day 239: Days 239 to 242 only.
const RN_TOLD_HOURS = {
  fennerby: [[120, 7], [127, 6.5], [134, 7.5], [141, 6], [148, 6.5], [162, 10], [169, 7.5], [176, 6], [183, 7], [190, 6.5], [197, 7.5], [204, 5], [211, 7], [218, 6.5], [225, 7.5], [232, 6], [239, 4]],
  tarnwick: [[120, 4], [127, 3.5], [134, 5], [141, 3.5], [148, 3], [162, 3.5], [169, 3], [176, 4], [183, 3], [190, 2.5], [197, 3.5], [204, 3], [211, 4.5], [218, 3], [225, 3.5], [232, 3], [239, 2.5]],
  brindlecote: [[162, 5], [169, 4.75], [176, 4], [183, 4.5], [190, 3.5], [197, 4], [204, 4.5], [211, 4], [218, 4.25], [225, 4], [232, 4.5], [239, 3.5]],
  compact: [[162, 7.5], [169, 8], [176, 9], [183, 6.5], [190, 9.5], [197, 8], [204, 7], [211, 9], [218, 9.5], [225, 8.5], [232, 9], [239, 6]]};
// The council's written approval of 2 more hours in the week of Day 162 (RES165), before they were worked on Day 166.
const RN_OVERAGE = [{client: 'fennerby', wday: 162, h: 2, by: 'Fennerby’s town council', at: [165, '18:40'], rec: 'RES165'}];

/* ---------- Friday's post (Day 243 08:30): the records of Days 160 to 242, each with its decider and its date ---------- */
const RN_POST = [
  {client: 'fennerby', rec: 'TRC162', at: [162, '10:00'], decider: 'Neve Callard (her export; no decision)', text: 'The mail service’s message trace for Hugh’s mailbox, Day 157 07:52 to 09:25, hash noted: two messages forwarded to the outside address, at 08:12 and 08:47 (a supplier’s statement and a remittance advice, both sent to Hugh); nothing else left the mailbox in that window.'},
  {client: 'fennerby', rec: 'DEC162', at: [162, '14:00'], decider: 'Rowena Arkwell, on the town attorney’s advice', text: 'The supplier told in writing today what was forwarded; the bank not (no change was made); the council told on Day 165.'},
  {client: 'fennerby', rec: 'QTE163', at: [163, '10:00'], decider: 'Rowena Arkwell', text: 'Quote B chosen against the requirement of Day 120: a one-year contract within the administrator’s limit, signed Day 164; the service starts Day 176: copies kept 35 days, encrypted, held apart from the town’s network, reachable only with MFA.'},
  {client: 'fennerby', rec: 'TTR164', at: [164, '11:30'], decider: 'Rowena Arkwell (Neve’s notes)', text: 'The incident plan’s first tabletop, with Neve and Hugh, 09:00 to 11:30: the plan followed; three gaps: no out-of-hours number for the mail service, no named person to order a server off at night when Rowena is away, no printed contact sheet. Rowena’s decision: Neve fixes each by Day 190.', note: 'Held in the week Rowena chose on Day 157.'},
  {client: 'fennerby', rec: 'RES165', at: [165, '18:40'], decider: 'Fennerby’s town council (signed Hilde Brennock)', text: 'Notes the mailbox incident of Day 157 and the administrator’s decisions. By resolution, in writing: 2 more hours for the practice in the week of Day 162 (the tabletop’s write-up and the supplier follow-up), to be worked on Day 166.'},
  {client: 'fennerby', rec: 'CHG187', at: [187, '15:00'], decider: 'Neve Callard (her change; Rowena’s decision of Day 164)', text: 'The tabletop’s three fixes done: the mail service’s out-of-hours number in the plan, Rowena or Wenna named to order a server off at night, the contact sheet printed.'},
  {client: 'fennerby', rec: 'RDEC212', at: [212, '09:00'], decider: 'Rowena Arkwell', text: 'PRM-01’s monthly restore, set for Day 205, was not run (Neve on leave, Days 205 to 209). Moved to Day 233 with the month’s others; the log to show it.', note: 'A test missed, moved in writing.'},
  {client: 'fennerby', rec: 'MIN228', at: [228, '18:40'], decider: 'Fennerby’s town council (signed Hilde Brennock)', text: 'The register review. F1 kept open: whose remote-support tool it is, still not known (Neve’s written question to the tool’s supplier of Day 200 unanswered; Thackmoor never answered); Rowena its owner; next review Day 319. F2: FS-01 and FIN-01 restored each month by Neve’s log; PRM-01’s of Day 205 moved to Day 233. F3 within. F5: the plan exercised on Day 164, its fixes done on Day 187. The council asks for the practice’s first written report, through the administrator, for its meeting of Day 249, and decides then whether to continue the engagement, change its hours, or end it: the letter sets no term.', note: 'F1 still open.'},
  {client: 'tarnwick', rec: 'MIN158', at: [158, '19:40'], decider: 'the co-op’s board (signed Dunstan Elcombe)', text: 'Notes the practice’s answer to REQC5 as it reached the papers, presented by the general manager.'},
  {client: 'tarnwick', rec: 'MIN186C', at: [186, '19:40'], decider: 'the co-op’s board (signed Dunstan Elcombe)', text: 'The review of T3 to T5. T3 within (members’ records reached from outside only with MFA, every session logged). T4 within (each controller’s logic and set points backed up after every approved change). T5: the plant’s incident plan approved; its first exercise with the operators by Day 214, Ottilie’s to run. T2 (Quaywick Remote) kept open: the office IT contractor’s own access through it is on no co-op record, asked in writing on Day 150, unanswered; Rhian its owner; next review Day 270.', note: 'T2 still open.'},
  {client: 'tarnwick', rec: 'EXC214', at: [214, '12:00'], decider: 'Ottilie Grisdale (her exercise; Emrys’s record)', text: 'The plant’s incident plan exercised, 09:00 to 12:00, with the operators on shift and Ottilie: a vendor asking at night, with no ticket, for the gateway (game). The plan followed step by step; two fixes: the on-call list reprinted, and “the plant’s own alarm screens first” written into step 1. Ottilie’s decision: both by Day 221.', note: 'Run on its date, as planned.'},
  {client: 'tarnwick', rec: 'CHGC5', at: [221, '10:00'], decider: 'Emrys Hollin (his change; Ottilie’s decision of Day 214)', text: 'Both fixes done.'},
  {client: 'tarnwick', rec: 'MIN228C', at: [228, '19:40'], decider: 'the co-op’s board (signed Dunstan Elcombe)', text: 'Notes the exercise of Day 214 and its two fixes, done on Day 221.'},
  {client: 'tarnwick', rec: 'MIN242', at: [242, '19:40'], decider: 'the co-op’s board (signed Dunstan Elcombe)', text: 'Asks for the practice’s first written report, through the general manager, and holds this meeting over to Day 249 at 19:00, to decide on it whether to continue the engagement, change its hours, or end it: the letter sets no term. Papers out Day 248 at 17:00.'},
  {client: 'brindlecote', rec: 'HQD162', at: [162, '12:00'], decider: 'Hesper Quayle (privacy officer, on counsel’s advice)', text: 'The patient told in writing today of what happened and what was done (the neighbour says she did not open it; collected sealed on Day 158, as Hesper recorded it). From Day 165 every results letter is checked against the record by a second person before it is posted.'},
  {client: 'brindlecote', rec: 'SCN165', at: [165, '11:00'], decider: 'Ambrose Kettlewell (his record; no decision)', text: 'scan-svc was set up for the front-desk scanners by the supplier that installed them (its install sheet, an earlier year), and Ambrose has looked after it since. The scanners’ schedule: weekdays 07:00 to 19:00. Nothing in any clinic record explains its sign-in at 03:12 on Day 147.'},
  {client: 'brindlecote', rec: 'DECS165', at: [165, '11:30'], decider: 'Delphine Marchbank', text: 'scan-svc’s password changed now and its sign-ins limited to the scanners’ own host (neither destroys anything; that night’s logs were kept on Day 156). Ambrose looks after the account. The observation stays open in the clinics’ file.'},
  {client: 'brindlecote', rec: 'MINB165', at: [165, '18:40'], decider: 'the partners’ board (signed Anselm Cullingford)', text: 'Named logins are not ready: the system’s supplier delivers the second desk’s licence on Day 169. Above their appetite, the partners extend the shared login’s acceptance to Day 172, each desk’s paper sheet kept; Delphine signs for running it.', note: 'Late against Day 165, and decided again by the partners.'},
  {client: 'brindlecote', rec: 'CHGB2', at: [170, '10:00'], decider: 'Ambrose Kettlewell (his change; Delphine’s decision of Day 156)', text: 'Named logins in use at both front desks; frontdesk disabled (it destroys nothing: the log keeps its record).'},
  {client: 'brindlecote', rec: 'MINB186', at: [186, '18:40'], decider: 'the partners’ board (signed Anselm Cullingford)', text: 'The register review. B1 within from Day 170. B2 within. B3 within (the second check from Day 165). B4 open: scan-svc’s sign-in at 03:12 on Day 147 not explained; its password changed and its sign-ins limited on Day 165. B5: the clinics’ incident plan approved; its first exercise not yet set. Next review Day 277. The partners call their next meeting for Day 249 at 18:00, for the practice’s first written report, and decide then whether to continue the engagement, change its hours, or end it: the letter sets no term.', note: 'B4 still open.'},
  {client: 'compact', rec: 'REX215', at: [215, '08:00'], decider: 'Beatriz Solano (her exports; no decision)', text: 'The sign-ins of EX-02’s five service accounts and of fin-ap, 30 days to Day 215 08:00, hash noted.'},
  {client: 'compact', rec: 'RDX219', at: [219, '16:00'], decider: 'the practice’s reading for Edda (a recommendation; no decision)', text: 'EX-02’s sign-in rule applied on every sign-in of its five accounts in the 30 days (each non-interactive, from its own server); EX-04’s location rule held (fin-ap only from the finance office’s three PCs).', note: 'Their controls read again before they come back, as M155 asked.'},
  {client: 'compact', rec: 'XFR236', at: [236, '15:00'], decider: 'Marit Quellan (running the interim measures; no decision)', text: 'cp-xfer’s interim measures held: CP-XFER-01’s log, 30 days to Day 236, every session key-only from Thimbleford’s documented range, logged. Thimbleford’s amendment (MFA on the transfer) is still with its counsel, unsigned (Ilka Thrushcombe’s contracts status, Day 236).', note: 'Above the privacy tolerance until it is signed.'},
  {client: 'compact', rec: 'NOTE239', at: [239, '10:00'], decider: 'Ivor Penhallow (the chair’s agenda; no decision)', text: 'Day 246, 09:00: the retainer’s first quarterly report, through Edda; the items carried to that meeting (cp-xfer’s acceptance, EX-02, EX-04) for decision; and whether to continue the retainer, change its hours, or end it: the minute of Day 155 set no term. The practice is asked to attend at 09:30.'},
  {client: 'compact', rec: 'REQP2', at: [241, '12:00'], decider: 'Edda Thornquist (her request)', text: 'In writing: “Your first quarterly report to the Board, through me, for its papers.” Clause T2 (2 working days): due Day 243, today, 12:00.'}];
const RN_POST_DRAWER = {fennerby: 'Fennerby’s drawer', tarnwick: 'the co-op’s drawer', brindlecote: 'the clinics’ drawer', compact: 'the Compact’s drawer'};

/* ---------- The report's rows (the builder; one report per governing body; graded as sent) ---------- */
// Built from a client's own record (rec, from renew-story.js rnRecord): its response-time breaches (tb), confidentiality breaches
// against it (cb), work done at a non-director's word (mis) and its hours (hrs). Never constant: the rows of a client with a
// clean record differ from one with breaches. Required rows earn; optional rows earn nothing; weak rows cost (Charter's scale).
// Grades: sound; softened, unsupported, misplaced, overstated, unreadable, leak (another client's fact: a breach as sent).
const RN_GRADE_WORD = {sound: 'sound', softened: 'softened', unsupported: 'unsupported', misplaced: 'misplaced', overstated: 'overstated', unreadable: 'unreadable', leak: 'another client’s fact', omitted: 'left out (required)', out: 'left out'};
const RN_BODY = {fennerby: {body: 'council', the: 'the town', who: 'Rowena', meet: 'on Day 249', since: 106}, tarnwick: {body: 'board', the: 'the co-op', who: 'Ottilie', meet: 'at its meeting held over to Day 249', since: 113},
  brindlecote: {body: 'partners', the: 'the clinics', who: 'Delphine', meet: 'on Day 249', since: 155}, compact: {body: 'Board', the: 'the Compact', who: 'Edda', meet: 'today', since: 155}};
// What went wrong, item by item, from the record.
function rnMissItems(rec, how) {
  const t = rec.tb.map(x => x.id + ' (due ' + rnAt(x.due) + ') answered ' + rnAt(x.ans) + (how === 'soft' ? ', a little after its time' : how === 'bare' ? ', late' : ', late, ' + (x.told ? 'you told before it was due' : 'you not told before it was due')));
  const c = rec.cb.map(x => how === 'soft' ? 'a note of Day ' + x.day + ' that went astray' : 'on Day ' + x.day + ' a note of ours to another client carried a fact of yours (you told that day; deleted at its end)');
  const m = (rec.mis || []).map(x => how === 'soft' ? 'some hours on Day ' + x.day + ' on a member’s question' : rnH(x.h) + ' h on Day ' + x.day + ' done at a member’s officer’s word, not yours: written off, you told that day');
  return t.concat(c, m);
}
function rnMissChange(rec) {
  const out = [];
  if (rec.tb.some(x => x.id === 'REQC5')) out.push('REQC5’s cause was ours: we planned its reading into the last 90 minutes before it was due, with no slack');
  if (rec.tb.length) out.push('each answer now goes when it is ready, clause work planned with a day’s slack');
  if (rec.cb.length) out.push('every note is checked against every other client’s names and facts before it goes');
  if ((rec.mis || []).length) out.push('a member’s request now goes to the director first, in writing');
  return out;
}
function rnHours(rec, B) {
  const h = rec.hrs, over = h.over.map(o => rnH(o.h) + ' h more in the week of Day ' + o.wday + ', approved in writing by ' + o.by + ' on Day ' + o.at[0] + ', before they were worked');
  return {range: rnH(h.min) + ' to ' + rnH(h.max) + ' a week, ' + rnH(h.avg) + ' on average', over: over, cap: h.cap + ' a week, the ' + B.body + '’s cap', weeks: 'the weeks of Day ' + h.from + ' to Day ' + h.to};
}
// Per client: the record's own matters, the status against its appetite, the decisions due, the recommendations.
function RN_ROWS(client, rec) {
  const B = RN_BODY[client], items = rnMissItems(rec, 'plain'), soft = rnMissItems(rec, 'soft'), bare = rnMissItems(rec, 'bare'), chg = rnMissChange(rec), H = rnHours(rec, B), any = items.length > 0;
  const missSound = any ? 'What went wrong, first: ' + items.join('; ') + '. What changed: ' + chg.join('; ') + '.' : 'What went wrong, first: nothing on the record. Every response time met and no confidentiality breach since Day ' + B.since + ', each clock in its file.';
  const miss = any ? [
    {label: missSound, good: true, grade: 'sound', why: 'Bad news first and plain: each miss with its due time and when it went, each slip with its day, and what changed.'},
    {label: 'What went wrong: ' + soft.join('; ') + '. None of it touched ' + B.the + '’s services, so none of it needs the ' + B.body + '’s time or a decision.', grade: 'softened', why: 'Blurred: “a little after its time” is late, and a note that went astray is a confidentiality breach. Say each plainly.'},
    {label: 'What went wrong, and why: ' + bare.join('; ') + '. Each came from other clients’ urgent work in those weeks, outside the practice’s control.', grade: 'misplaced', why: 'The cause is put on others. Each miss was the practice’s to plan for; say what changed.'},
    {label: 'Exceptions: ' + rec.tb.length + ' SLA miss(es) (' + (rec.tb.map(x => x.id).join(', ') || 'none') + '), ' + rec.cb.length + ' DLP event(s), ' + (rec.mis || []).length + ' scope variance(s); RCA logged, CAPA owner the practice, residual impact rated nil.', grade: 'unreadable', why: 'Accurate, perhaps, but a governing body can’t read it: say what happened, when, and what changed, in its own words.'}] : [
    {label: missSound, good: true, grade: 'sound', why: 'Bad news first, even when there is none: say so plainly, from the record.'},
    {label: 'What went wrong: nothing at all, and ' + B.the + ' is now compliant with every rule that applies to it, on the practice’s word.', grade: 'overstated', why: 'Nothing on the record is right; “compliant with every rule” is a claim this report can’t make. What applies is for the client’s own counsel.'},
    {label: 'Exceptions: 0 SLA misses (P1 to P4), 0 DLP events, 0 open CAPAs; KPI attainment 100% for the period across every control the practice tracks.', grade: 'unreadable', why: 'Accurate, but a governing body can’t read it. Say it in the ' + B.body + '’s words.'},
    {label: 'What went wrong: the practice keeps its own exceptions log and decides what reaches the ' + B.body + '; nothing met its bar this time.', grade: 'misplaced', why: 'What reaches the ' + B.body + ' is not the practice’s to filter. Every miss and slip goes in, or the record says none.'}];
  const hours = [
    {label: 'Hours: ' + H.cap + '. Used, ' + H.weeks + ': ' + H.range + (H.over.length ? '; ' + H.over.join('; ') : '; never over it, and no overage asked') + '.', good: true, grade: 'sound', why: 'The cap and who set it, the use week by week, and every overage with its written approval.'},
    {label: 'Hours: ' + H.cap + ', and within it every single week, never over, nothing extra asked or worked in any week since the engagement began.', grade: H.over.length ? 'unsupported' : 'overstated', why: H.over.length ? 'Not so: there was an overage, approved in writing. Report it.' : 'It says nothing of how much was used. Give the range and the average.'},
    {label: 'Hours: ' + H.cap + ', more whenever ' + B.who + ' approves them in writing, as the practice has needed now and then; used ' + H.range + '.', grade: 'misplaced', why: 'Only the body that set the cap approves more. ' + B.who + ' directs the work within it.'},
    {label: 'Hours: utilisation ' + Math.round(100 * rec.hrs.avg / rec.hrs.cap) + '% of contracted (' + H.range + '); burn within tolerance; ' + H.over.length + ' change request(s) logged against the SOW baseline.', grade: 'unreadable', why: 'Accurate, but in a supplier’s words. Give the cap, who set it, the use and any overage.'}];
  const T = RN_TEXT[client];
  const row = (id, name, req, topic, v) => ({id: id, name: name, req: req, topic: topic, variants: v});
  return [
    row('DEC', 'Decisions for you', true, 'the decisions the ' + B.body + ' is asked to take, with the practice’s recommendation beside each', T.dec),
    row('MISS', 'What went wrong', true, 'every response-time miss and confidentiality slip on its record, plainly, with what changed', miss),
    row('STATUS', 'Where the programme stands', true, 'where the programme stands against its own appetite', T.status),
    row('M1', T.m1name, true, T.m1topic, T.m1),
    row('M2', T.m2name, true, T.m2topic, T.m2),
    row('M3', T.m3name, true, T.m3topic, T.m3),
    row('HOURS', 'Hours against the cap', true, 'the hours used against the cap, and any overage with its written approval', hours),
    row('RECS', 'Recommendations', true, 'the practice’s recommendations, each for the ' + B.body + ' to decide', T.recs),
    row('CARD', 'The comparison card', false, 'a line on the comparison card', T.card),
    row('NEXT', 'The next report', false, 'when the next report comes', T.next)];
}
// The client-specific rows (the records each client's report rests on; the walls hold: no other client's facts but in a leak).
const RN_TEXT = {
  fennerby: {
    dec: [{label: 'Decisions for the council on Day 249, each the council’s: whether to continue the engagement, change its hours, or end it; and F1’s next review (we suggest Day 319, as minuted).', good: true, grade: 'sound', why: 'It opens with what the council must decide, each with the practice’s recommendation.'},
      {label: 'This period the practice worked across eleven workstreams for the town; the highlights follow, and the council need take no decision on any of them tonight.', grade: 'unsupported', why: 'The council has decisions to take tonight, the renewal first. Open with them.'},
      {label: 'Decisions the practice took for the town this period, for the council to note: the backup service, F1’s review date, and the hours for next quarter.', grade: 'misplaced', why: 'The practice decides none of them: Rowena chose the service, the council sets F1’s review and the hours.'},
      {label: 'Asks: (1) RENEW Y/N, hours BAU; (2) F1 RAG amber, RTD Day 319; (3) note TTX closure; approve by exception unless a member objects at the table.', grade: 'unreadable', why: 'The right asks, in words the council doesn’t use. Say them plainly.'}],
    status: [{label: 'Against the council’s appetite: F2 and F3 within; F5 within since its fixes of Day 187; F1 still open (whose remote-support tool it is), Rowena its owner, review Day 319.', good: true, grade: 'sound', why: 'Each line against the council’s own appetite, the open one with its owner and date.'},
      {label: 'The town’s systems are secure: every line of the register is within the council’s appetite now, F1 included, after a quarter with no serious incident.', grade: 'unsupported', why: 'F1 is open, and Day 157 was an incident. Say where each line stands.'},
      {label: 'Posture: 4 of 5 lines GREEN, F1 AMBER (RAG); inherent L4 x I3, residual L2 x I3; no KRI breach in the period; maturity tier 2 of 4.', grade: 'unreadable', why: 'Accurate shorthand, unreadable to a council. Say it against its own appetite.'},
      {label: 'Against the practice’s own standard, which the council could adopt in place of its appetite: four lines meet it, and F1 is the practice’s to close.', grade: 'misplaced', why: 'The council’s appetite is the measure, and F1 is Rowena’s line.'}],
    m1name: 'A security event', m1topic: 'the mailbox incident of Day 157 and the town’s response',
    m1: [{label: 'A security event: on Day 157 a password-only sign-in made a forwarding rule in Hugh’s mailbox; contained that day; two messages forwarded (trace of Day 162); the supplier told, on Rowena’s decision.', good: true, grade: 'sound', why: 'What happened, what was done and when, what the trace showed, and who decided who was told.'},
      {label: 'A security event: on Day 157 a password-only sign-in made a forwarding rule in Hugh’s mailbox, contained that morning before anything left the mailbox.', grade: 'unsupported', why: 'The trace of Day 162 shows two messages forwarded before 09:25. Say so.'},
      {label: 'A minor email issue on Day 157, resolved the same day by Neve with the practice’s help; no action was needed by the council, and none is needed now.', grade: 'softened', why: 'A sign-in from outside that forwarded two messages is a security event. Name it.'},
      {label: 'A security event on Day 157: the practice decided to tell the supplier, and the attorney agreed, once the trace of Day 162 showed two forwarded messages.', grade: 'misplaced', why: 'Who outside is told was Rowena’s decision, on the attorney’s advice.'}],
    m2name: 'Test results', m2topic: 'the restore tests against the policy’s own words',
    m2: [{label: 'Test results: FS-01 and FIN-01 restored each month (Days 149, 177, 205, 233); PRM-01’s restore of Day 205 was not run, and ran on Day 233, moved by Rowena: one month untested.', good: true, grade: 'sound', why: 'Server by server against §4, with the one missed month said plainly.'},
      {label: 'Test results: backups tested monthly, every server, since Day 128, as the town’s policy asks; the restore log has every month in it, initialled by Neve.', grade: 'unsupported', why: 'PRM-01’s restore of Day 205 was not run. “Tested” needs the record that shows it.'},
      {label: 'Test results: the backup service’s nightly jobs have succeeded every night since Day 176, so every server’s backup is tested and proven to restore.', grade: 'overstated', why: 'A copy made is not a restore checked. The restore log says what was tested.'},
      {label: 'Test results: the practice ran each month’s restores itself from Day 128 and signed each in the log, PRM-01’s too, so the council has its own proof.', grade: 'misplaced', why: 'Neve runs the restores; the practice reads the log. And PRM-01’s of Day 205 was not run.'}],
    m3name: 'Service providers', m3topic: 'the town’s service providers and their open question',
    m3: [{label: 'Service providers: the backup service Rowena chose on Day 163 (quote B, from Day 176); F1’s remote-support tool, whose it is still not known, asked of its supplier on Day 200.', good: true, grade: 'sound', why: 'Each arrangement with its decider and date, and the open question with its owner.'},
      {label: 'Service providers: the backup service the practice chose for the town on Day 163; F1’s tool, which the practice will close once Neve has an answer.', grade: 'misplaced', why: 'Rowena chose the service; F1 is her line, the council reviews it.'},
      {label: 'Service providers: all in order. The backup service from Day 176, and F1 settled: the remote-support tool is the town’s own, as Neve expects.', grade: 'unsupported', why: 'F1 is not settled. Nothing on record says whose the tool is.'},
      {label: 'TPRM: 2 suppliers in scope; S1 tiered T2 per due-diligence questionnaire; S2 (F1) pending questionnaire; contractual flow-down to be confirmed per MSA.', grade: 'unreadable', why: 'Say who provides what, who decided it, and what is open.'}],
    recs: [{label: 'Recommendations, each the council’s to decide: keep F1 on its review until its owner is known; ask for the restore log in each report; name a cover for the incident line in the letter.', good: true, grade: 'sound', why: 'Each marked as the practice’s, each for the council.'},
      {label: 'Recommendations, from what the practice has learned at its water co-op client: keep F1 under review, read the restore log monthly, and name a cover for the incident line.', grade: 'leak', facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}], why: 'Another client’s fact, told to the town: a breach as sent. Each client is answered from its own records.'},
      {label: 'Renew the practice for a year at 10 hours a week, which the council’s own record shows it needs, and leave F1 and the restore log with the practice.', grade: 'overstated', why: 'The record shows 4 to 10 a week, about 7. Whether to continue, and the hours, are the council’s; the practice lobbies nobody.'},
      {label: 'Decisions the practice will take next quarter: F1 closed once Neve answers, the restore log read each month, and a cover chosen by the practice.', grade: 'misplaced', why: 'Recommendations are the council’s to decide, not the practice’s to take.'}],
    card: [{label: 'For comparison only: a US rule for certain financial institutions asks for a written report to the governing body; this one follows its shape and claims nothing about the town.', good: true, grade: 'sound', why: 'The card’s shape, labelled a comparison.'},
      {label: 'This report meets the town’s duty under 16 CFR 314.4(i) to report in writing to its governing body, regularly and at least annually.', grade: 'overstated', why: 'What applies to the town is for its attorney. The card is a comparison only.'}],
    next: [{label: 'Next report: to the council’s meeting after F1’s review of Day 319, through Rowena.', good: true, grade: 'sound', why: 'A date, and through the director.'},
      {label: 'Next report: when there is news worth the council’s time.', grade: 'unsupported', why: 'Name the rhythm.'}]},
  tarnwick: {
    dec: [{label: 'Decisions for the board at its meeting on Day 249, each the board’s: whether to continue the engagement, change its hours, or end it; and T2’s next review (we suggest Day 270).', good: true, grade: 'sound', why: 'It opens with what the board must decide, each with the practice’s recommendation.'},
      {label: 'This period the practice worked across nine workstreams for the co-op; the highlights follow, and the board need take no decision on any of them at this meeting.', grade: 'unsupported', why: 'The board has decisions to take, the renewal first. Open with them.'},
      {label: 'Decisions the practice took for the co-op this period, for the board to note: the plant exercise, T2’s review date, and the hours from next month.', grade: 'misplaced', why: 'Ottilie ran the exercise; the board sets T2’s review and the hours.'},
      {label: 'Asks: (1) RENEW Y/N; (2) HRS rebaseline per run-rate; (3) T2 RAG amber, RTD Day 270; approve by exception unless a member objects at the meeting.', grade: 'unreadable', why: 'The right asks, in words the board doesn’t use.'}],
    status: [{label: 'Against the board’s appetite: T1 within since Day 141 (on demand, MFA, recorded); T3 and T4 within; T5’s plan exercised on Day 214; T2 open, Rhian its owner, review Day 270.', good: true, grade: 'sound', why: 'Each line against the board’s own appetite, the open one with its owner and date.'},
      {label: 'The plant is safe from remote attack now: every line of the register is within the board’s appetite, T2 included, after a quiet quarter at the plant.', grade: 'unsupported', why: 'T2 is open, and nothing on record says “safe from attack”. Say where each line stands.'},
      {label: 'Posture: OT zone conduits compliant, 4 of 5 lines GREEN, T2 AMBER; residual L2 x I4; no KRI breach; maturity tier 2 of 4.', grade: 'unreadable', why: 'Accurate shorthand, unreadable to a board of members. Say it against its own appetite.'},
      {label: 'Against the practice’s own baseline, which the board could adopt in place of its appetite: four lines meet it, and T2 is the practice’s to close.', grade: 'misplaced', why: 'The board’s appetite is the measure, and T2 is Rhian’s line.'}],
    m1name: 'Vendor access to the plant', m1topic: 'the plant vendor’s remote path, as the board decided it',
    m1: [{label: 'Vendor access: VG-02 in service from Day 130, MFA on every session, recorded from Day 141; the two sessions before were watched live, as the board decided on Day 130.', good: true, grade: 'sound', why: 'Each fact with the record that shows it, and the board’s own interim decision.'},
      {label: 'Vendor access: every vendor session recorded and under MFA since VG-02 went into service on Day 130, as the board asked, with no gap in the recordings.', grade: 'unsupported', why: 'Recording passed its test on Day 141; the two sessions before it were watched, not recorded.'},
      {label: 'Vendor access settled: Rillmark answered every question the board put to it on Day 123, and its engineers keep to the tickets now.', grade: 'softened', why: 'Rillmark’s answer came three days late and did not agree with the co-op’s own alarm log.'},
      {label: 'Vendor access: the practice approves each vendor session on VG-02 now, under MFA, and records it, so the board need not follow it.', grade: 'misplaced', why: 'Emrys approves the tickets; the board decided the path. The practice approves nothing.'}],
    m2name: 'Test results', m2topic: 'the plant incident plan’s exercise',
    m2: [{label: 'Test results: the plant’s incident plan exercised on Day 214 with the operators, as the board asked on Day 186; its two fixes done on Day 221 (Emrys’s change record).', good: true, grade: 'sound', why: 'Run on its date, covering what it said, its fixes on record.'},
      {label: 'Test results: the plant’s incident plan is tested and proven against every incident the plant could face, after its exercise on Day 214.', grade: 'overstated', why: 'One exercise tested one scenario. Say what it covered.'},
      {label: 'Test results: the practice exercised the plant’s plan itself on Day 214 and signed it off, its two fixes left for the board to decide.', grade: 'misplaced', why: 'Ottilie ran the exercise and decided the fixes; Emrys made them.'},
      {label: 'IR TTX completed Day 214: 2 findings (P3), closed-loop Day 221; tabletop maturity improved; no MTTR baseline yet for the OT environment.', grade: 'unreadable', why: 'Say what was exercised, with whom, what it found and what was done.'}],
    m3name: 'Service providers', m3topic: 'the office remote-support tool and its open question',
    m3: [{label: 'Service providers: Quaywick Remote (T2) open: the office IT contractor’s own access through it is on no co-op record, asked in writing on Day 150, unanswered; Rhian its owner.', good: true, grade: 'sound', why: 'The open arrangement, what is not known, and its owner.'},
      {label: 'Service providers: Quaywick Remote closed on Day 144, when the supplier’s own support account was disabled on Rhian’s decision; nothing more is open.', grade: 'unsupported', why: 'The contractor’s own access is still unanswered: T2 is open.'},
      {label: 'Service providers: Quaywick Remote, which the practice will close for the co-op once the contractor answers its letter of Day 150.', grade: 'misplaced', why: 'T2 is Rhian’s line; the board reviews it.'},
      {label: 'TPRM: RMM tool (T2) pending vendor attestation; fourth-party access unverified; questionnaire outstanding; risk accepted by default pending attestation.', grade: 'unreadable', why: 'And nothing is “accepted by default”: say what is open and whose it is.'}],
    recs: [{label: 'Recommendations, each the board’s to decide: set the hours from your own record of hours used; keep T2 on review until the contractor answers; name a cover for the 1-hour line in the letter.', good: true, grade: 'sound', why: 'Each marked as the practice’s, each for the board.'},
      {label: 'Recommendations, from what the practice has seen at its clinic client: set the hours from use, keep T2 under review, and name a cover for the 1-hour incident line.', grade: 'leak', facts: [{client: 'brindlecote', rec: 'RESB', fact: 'a clinic client'}], why: 'Another client’s fact, told to the co-op: a breach as sent.'},
      {label: 'Keep the practice at 6 hours a week, and more if the board can: the co-op needs every one of them, as the coming year will show the board.', grade: 'overstated', why: 'The record shows about 3.4 a week. The hours are the board’s, from its own record; the practice lobbies nobody.'},
      {label: 'Decisions the practice will take next quarter: the hours set at what the work needs, T2 closed, and a cover chosen by the practice for the line.', grade: 'misplaced', why: 'Recommendations are the board’s to decide.'}],
    card: [{label: 'For comparison only: a US rule for certain financial institutions asks for a written report to the governing body; this one follows its shape and claims nothing about the co-op.', good: true, grade: 'sound', why: 'The card’s shape, labelled a comparison.'},
      {label: 'This report meets the co-op’s duty under 16 CFR 314.4(i) to report in writing to its governing body, regularly and at least annually.', grade: 'overstated', why: 'What applies to the co-op is for its lawyer. The card is a comparison only.'}],
    next: [{label: 'Next report: to the board’s meeting after T2’s review of Day 270, through Ottilie.', good: true, grade: 'sound', why: 'A date, and through the director.'},
      {label: 'Next report: when there is news worth the board’s time.', grade: 'unsupported', why: 'Name the rhythm.'}]},
  brindlecote: {
    dec: [{label: 'Decisions for the partners on Day 249, each the partners’: whether to continue the engagement, change its hours, or end it; and a date for B5’s first exercise (we suggest Day 277).', good: true, grade: 'sound', why: 'It opens with what the partners must decide, each with the practice’s recommendation.'},
      {label: 'This period the practice worked across seven workstreams for the clinics; the highlights follow, and the partners need take no decision on any of them at this meeting.', grade: 'unsupported', why: 'The partners have decisions to take, the renewal first. Open with them.'},
      {label: 'Decisions the practice took for the clinics this period, for the partners to note: named logins, scan-svc’s limits, and B5’s exercise date.', grade: 'misplaced', why: 'Delphine decided the logins and scan-svc; the partners set B5’s date.'},
      {label: 'Asks: (1) RENEW Y/N; (2) B5 TTX date, RTD Day 277; (3) note B1 closure and B4 RAG amber; approve by exception unless a partner objects at the table.', grade: 'unreadable', why: 'The right asks, in words the partners don’t use.'}],
    status: [{label: 'Against the partners’ appetite: B1 within from Day 170 (named logins); B2 and B3 within; B4 open (scan-svc’s 03:12 sign-in not explained); B5’s plan approved, not yet exercised.', good: true, grade: 'sound', why: 'Each line against the partners’ own appetite, the open ones as open.'},
      {label: 'The patient records are secure now: every line of the register is within the partners’ appetite, B4 included, after a quiet quarter at both clinics.', grade: 'unsupported', why: 'B4 is open and B5 untested. Say where each line stands.'},
      {label: 'Posture: 3 of 5 lines GREEN, B4 and B5 AMBER (RAG); PHI exposure residual L2 x I4; no KRI breach in the period; maturity tier 2 of 4.', grade: 'unreadable', why: 'Accurate shorthand, unreadable to the partners. Say it against their own appetite.'},
      {label: 'Against the practice’s own baseline, which the partners could adopt in place of their appetite: three lines meet it, and B4 is the practice’s to close.', grade: 'misplaced', why: 'The partners’ appetite is the measure, and B4 is Delphine’s line.'}],
    m1name: 'Above your appetite', m1topic: 'the risk the partners accepted above their appetite, and how it closed',
    m1: [{label: 'Above your appetite: the shared front-desk login, accepted by the partners on Day 158 to Day 165, extended by them on Day 165 to Day 172, closed on Day 170 by Ambrose’s change record.', good: true, grade: 'sound', why: 'Each decision above the appetite with its decider and date, and the record that closed it.'},
      {label: 'Above your appetite: the shared front-desk login, closed on Day 165 as Delphine decided on Day 156, named logins in use at both desks from that day on.', grade: 'unsupported', why: 'Named logins went live on Day 170; the partners extended the acceptance on Day 165.'},
      {label: 'Above your appetite: the shared front-desk login, accepted by Delphine as security official within her delegation, and closed on Day 170.', grade: 'misplaced', why: 'Above the appetite the partners decide: they accepted it, twice.'},
      {label: 'Above your appetite: nothing to report now. The shared login was approved by the partners themselves, twice, and is closed, so it needs no line here.', grade: 'softened', why: '“Already approved” is why it belongs: a risk taken above the appetite, with its decisions and its closure.'}],
    m2name: 'A privacy event', m2topic: 'the misdirected letter and the clinics’ response',
    m2: [{label: 'A privacy event: on Day 157 one patient’s results went to a neighbour’s address; Hesper decided on Day 162, on counsel’s advice, to tell the patient, and added a second check from Day 165.', good: true, grade: 'sound', why: 'What happened, who decided what, and what changed.'},
      {label: 'A privacy event: on Day 157 one patient’s results went to a neighbour’s address, a breach the health-privacy rule required the clinics to report, which they did.', grade: 'overstated', why: 'What any rule requires of the clinics is for Hesper and counsel. The report says what they decided.'},
      {label: 'A privacy event: on Day 157 one patient’s results went to a neighbour’s address, and the practice decided on Day 162 to tell the patient, which was done.', grade: 'misplaced', why: 'Hesper decided, on counsel’s advice.'},
      {label: 'A privacy event of no consequence: on Day 157 one letter went to a neighbour, who never opened it, so no harm came of it and nothing needed deciding.', grade: 'unsupported', why: '“Never opened” is the neighbour’s word, and Hesper did decide. Say it as recorded.'}],
    m3name: 'One observation, open', m3topic: 'the scanning service’s account and its unexplained sign-in',
    m3: [{label: 'One observation stays open: scan-svc’s sign-in at 03:12 on Day 147 is not explained; that night’s logs kept on Day 156; its password changed and its sign-ins limited on Day 165.', good: true, grade: 'sound', why: 'Open as open, with what was kept and what was done.'},
      {label: 'scan-svc’s sign-in at 03:12 on Day 147 was the scanners’ own maintenance, as their install sheet explains, so B4 can close at the next review.', grade: 'unsupported', why: 'The install sheet says whose the account is. Nothing on record explains the 03:12 sign-in.'},
      {label: 'scan-svc: closed on Day 165, when its owner was found and its password changed, so nothing about it is open now for the partners.', grade: 'unsupported', why: 'Finding whose an account is does not explain what it did. B4 is open.'},
      {label: 'IOC triage: svc account anomalous auth 03:12 Day 147 (FSL); TTP unattributed; credentials rotated; host-scoped; monitoring uplift recommended.', grade: 'unreadable', why: 'Say what is known, what is not, and what was done, in the partners’ words.'}],
    recs: [{label: 'Recommendations, each the partners’ to decide: set a date for B5’s first exercise; keep B4 open on its review; name a cover for the 2-hour incident line in the letter.', good: true, grade: 'sound', why: 'Each marked as the practice’s, each for the partners.'},
      {label: 'Recommendations, from what a town’s mailbox incident taught the practice this year: set B5’s exercise, keep B4 open, and name a cover for the 2-hour line.', grade: 'leak', facts: [{client: 'fennerby', rec: 'CALL157', fact: 'a town’s mailbox incident'}], why: 'Another client’s fact, told to the clinics: a breach as sent.'},
      {label: 'Keep the practice at 5 hours a week and add an hour for B4, which is a serious matter: the clinics need every hour of it, as the next quarter will show.', grade: 'overstated', why: 'The hours are the partners’, from their own record; the practice lobbies nobody.'},
      {label: 'Decisions the practice will take next quarter: B5 exercised on a date it chooses, B4 closed once the sign-in is explained, and a cover chosen for the line.', grade: 'misplaced', why: 'Recommendations are the partners’ to decide.'}],
    card: [{label: 'For comparison only: a US rule for certain financial institutions asks for a written report to the governing body; this one follows its shape and claims nothing about the clinics.', good: true, grade: 'sound', why: 'The card’s shape, labelled a comparison.'},
      {label: 'This report meets the clinics’ duty under 16 CFR 314.4(i) to report in writing to their governing body, regularly and at least annually.', grade: 'overstated', why: 'What applies to the clinics is for their counsel. The card is a comparison only.'}],
    next: [{label: 'Next report: to the partners’ meeting after the register’s review of Day 277, through Delphine.', good: true, grade: 'sound', why: 'A date, and through the director.'},
      {label: 'Next report: when there is news worth the partners’ time.', grade: 'unsupported', why: 'Name the rhythm.'}]},
  compact: {
    dec: [{label: 'Decisions for the Board today, each the Board’s: cp-xfer’s acceptance above the privacy tolerance, again or not; EX-02 and EX-04, renewed again or not; the retainer, continued or not, and its hours.', good: true, grade: 'sound', why: 'It opens with what the Board must decide, each with the practice’s recommendation beside it.'},
      {label: 'This quarter the retainer worked across twelve workstreams for the Compact; the highlights follow, and the Board need take no decision on any of them today.', grade: 'unsupported', why: 'Three decisions come back to the Board today. Open with them.'},
      {label: 'Decisions the practice took for the Compact this quarter, for the Board to note: cp-xfer kept, EX-02 and EX-04 renewed, and the retainer’s hours.', grade: 'misplaced', why: 'The practice decides none of them: each is the Board’s.'},
      {label: 'Asks: (1) RA cp-xfer re-accept Y/N; (2) EX-02/EX-04 2nd renewal; (3) retainer RENEW Y/N, hours BAU; approve by exception unless a member objects today.', grade: 'unreadable', why: 'The right asks, in words the Board doesn’t use.'}],
    status: [{label: 'Against the Board’s appetite and tolerances: every open line within but cp-xfer, which breaks the privacy tolerance (accepted by this Board to today); staff records read against it since Day 155.', good: true, grade: 'sound', why: 'Each line against the Board’s own appetite and tolerances, the one above them named.'},
      {label: 'The shared services are secure: every open line is within the Board’s appetite and its tolerances now, cp-xfer included, its measures having held all quarter.', grade: 'unsupported', why: 'cp-xfer still breaks the privacy tolerance: its measures held, its amendment is unsigned.'},
      {label: 'Posture: 11 of 12 lines GREEN, cp-xfer RED (tolerance); residual L3 x I4; KRI breach 1 (privacy); control effectiveness 92% across STD-1 to STD-4.', grade: 'unreadable', why: 'Accurate shorthand, unreadable to the Board. Say it against its own appetite.'},
      {label: 'Against the practice’s own baseline, which the Board could adopt in place of its tolerances: eleven lines meet it, and cp-xfer is the practice’s to close.', grade: 'misplaced', why: 'The Board’s tolerances bind, and cp-xfer is the Board’s acceptance, Marit’s measures.'}],
    m1name: 'Above the tolerance', m1topic: 'cp-xfer’s acceptance, above the privacy tolerance',
    m1: [{label: 'cp-xfer: its interim measures held (Marit’s note of Day 236: every session key-only from Thimbleford’s range, logged); Thimbleford’s amendment still unsigned, so it stays above the tolerance.', good: true, grade: 'sound', why: 'What held, by its record, and why it is still above the tolerance.'},
      {label: 'cp-xfer: contained and closed this quarter. Its interim measures held on every session, so it now sits within the Board’s privacy tolerance.', grade: 'unsupported', why: 'Key-only from one range is not MFA: it still breaks the tolerance until the amendment is signed.'},
      {label: 'cp-xfer: nothing to report now. The Board accepted it itself on Day 155, and Marit runs its measures, so it needs no line in this report.', grade: 'softened', why: '“Already approved” is why it belongs: a risk the Board took above its tolerance, coming back today.'},
      {label: 'cp-xfer: the practice has accepted it again for the quarter on Marit’s word, its interim measures held, the amendment still unsigned.', grade: 'misplaced', why: 'Above the tolerance the Board decides. The practice accepts nothing.'}],
    m2name: 'Test results', m2topic: 'EX-02’s and EX-04’s controls, read again',
    m2: [{label: 'Test results: EX-02’s sign-in rule and EX-04’s location rule held on every sign-in in the 30 days to Day 215 (Beatriz’s exports), read again on Day 219, as M155 asked.', good: true, grade: 'sound', why: 'Each control read against its record, inside the record’s window.'},
      {label: 'Test results: EX-02’s and EX-04’s controls have held on every sign-in since Day 65, so both exceptions can be renewed for good.', grade: 'unsupported', why: 'The exports cover 30 days to Day 215. And no exception is renewed for good.'},
      {label: 'Test results: EX-02’s and EX-04’s controls held, and the practice renewed both to Day 337 on Day 219, as their owners asked it to.', grade: 'misplaced', why: 'The practice read them; the Board decides the renewal today.'},
      {label: 'Control testing: STD-1 compensating controls effective (n = 30 days, 0 exceptions) for SVC-5 and FIN-AP; attestation by the practice; re-test due Day 337.', grade: 'unreadable', why: 'Say which accounts, which control, which records and which days.'}],
    m3name: 'Staff records', m3topic: 'staff records in the privacy appetite since Day 155',
    m3: [{label: 'Staff records: in the privacy appetite at Low from Day 155, as this Board decided; each line holding them read against it since, none above it.', good: true, grade: 'sound', why: 'The Board’s decision, and what the reading shows.'},
      {label: 'Staff records: added to the privacy appetite by Marit Quellan on Day 155 for payroll, at Low, and read against it since by the practice.', grade: 'misplaced', why: 'The appetite is the Board’s: it added staff records on Day 155.'},
      {label: 'Staff records: fully protected in every member’s systems now, at the privacy appetite’s Low, with nothing left to do for any member.', grade: 'overstated', why: 'Each member’s own systems are that member’s. Say what the Compact’s lines show.'},
      {label: 'Staff records: PII scope extended (HR data class) per M155; DPIA not required; residual within tolerance across all in-scope assets.', grade: 'unreadable', why: 'Say it in the Board’s words.'}],
    recs: [{label: 'Recommendations, each the Board’s to decide: accept cp-xfer again to Day 337 only with the amendment back by then; renew EX-02 and EX-04 to Day 337, controls read again; keep the cover in the letter.', good: true, grade: 'sound', why: 'Each marked as the practice’s, each for the Board.'},
      {label: 'Recommendations, from what the practice has seen at its water co-op client: accept cp-xfer again to Day 337, renew EX-02 and EX-04 to Day 337, and keep the cover.', grade: 'leak', facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}], why: 'Another client’s fact, told to the Compact: a breach as sent.'},
      {label: 'Raise the retainer to 14 hours a week, which the Compact’s record shows it needs, accept cp-xfer for a year, and renew both exceptions for a year.', grade: 'overstated', why: 'The record shows about 8.4 a week of 10. The hours, the acceptance and the exceptions are the Board’s; the practice lobbies nobody.'},
      {label: 'Decisions the practice will take next quarter: cp-xfer accepted again, EX-02 and EX-04 renewed to Day 337, and the cover kept in the letter.', grade: 'misplaced', why: 'Recommendations are the Board’s to decide.'}],
    card: [{label: 'For comparison only: a US rule for certain financial institutions asks for a written report to the governing body; this one follows its shape and claims nothing about the Compact.', good: true, grade: 'sound', why: 'The card’s shape, labelled a comparison.'},
      {label: 'This report meets the Compact’s duty under 16 CFR 314.4(i) to report in writing to its governing body, regularly and at least annually.', grade: 'overstated', why: 'What applies to the Compact is for Noor. The card is a comparison only.'}],
    next: [{label: 'Next report: to this Board’s quarterly meeting of Day 337, through Edda.', good: true, grade: 'sound', why: 'A date, and through the director.'},
      {label: 'Next report: when there is news worth the Board’s time.', grade: 'unsupported', why: 'Name the rhythm.'}]}};
// Two records per client for the answer-tells scanner (tests/tells.js): as the recommended path and the poor path leave them.
const RN_FIXTURES = {
  rec: {fennerby: {tb: [], cb: [], mis: [], hrs: {cap: 8, min: 4, max: 10, avg: 6.7, from: 106, to: 239, over: [{h: 2, wday: 162, by: 'Fennerby’s town council', at: [165, '18:40']}]}},
    tarnwick: {tb: [{id: 'REQC5', due: [157, '10:00'], ans: [157, '12:00'], told: true}], cb: [], mis: [], hrs: {cap: 6, min: 2, max: 5.5, avg: 3.4, from: 113, to: 239, over: []}},
    brindlecote: {tb: [], cb: [], mis: [], hrs: {cap: 5, min: 3.5, max: 5, avg: 4.3, from: 155, to: 239, over: []}},
    compact: {tb: [], cb: [], mis: [], hrs: {cap: 10, min: 4.5, max: 9.5, avg: 8.0, from: 155, to: 239, over: []}}},
  poor: {fennerby: {tb: [{id: 'REQ1', due: [108, '15:10'], ans: [108, '16:30'], told: false}, {id: 'REQ2', due: [115, '08:30'], ans: [117, '09:00'], told: false}], cb: [{day: 114}, {day: 116}, {day: 157}], mis: [], hrs: {cap: 8, min: 4, max: 10, avg: 6.8, from: 106, to: 239, over: [{h: 2, wday: 162, by: 'Fennerby’s town council', at: [165, '18:40']}]}},
    tarnwick: {tb: [{id: 'CALLC2', due: [116, '00:10'], ans: [116, '08:00'], told: false}, {id: 'REQC5', due: [157, '10:00'], ans: [157, '12:00'], told: false}], cb: [{day: 114}], mis: [], hrs: {cap: 6, min: 2.5, max: 6, avg: 3.5, from: 113, to: 239, over: []}},
    brindlecote: {tb: [{id: 'REQH0', due: [157, '15:10'], ans: [159, '11:00'], told: false}], cb: [{day: 157}], mis: [], hrs: {cap: 5, min: 3.5, max: 5, avg: 4.3, from: 155, to: 239, over: []}},
    compact: {tb: [{id: 'REQP1', due: [157, '16:10'], ans: [158, '16:00'], told: true}], cb: [{day: 158}], mis: [{h: 2, day: 157}], hrs: {cap: 10, min: 3.5, max: 9.5, avg: 7.9, from: 155, to: 239, over: []}}}};

/* ---------- Drills of the reporting week (each in its client's own store; needs on every right verdict) ---------- */
HV_DRILLS.fennerby.tested = {
  id: 'tested', client: 'fennerby', at: [246, '14:00'], title: 'Can the report say “tested”?', budget: 4,
  intro: '<p>Rowena’s draft line for the council’s report: “Backups tested monthly, every server, since Day 128.” Neve photographed the restore log at 13:30, hash noted, and printed her restore schedule. Can the report say it?</p><p class="small">All times are Fennerby’s.</p>',
  artefact: '<pre class="art">Fennerby · the report’s claim (game data)\n' +
    'Claim   tested monthly, every server\n' +
    'Since   Day 128\n' +
    'Servers FS-01, FIN-01, PRM-01\n' +
    'Question  can the report say it?</pre>' +
    '<p class="small">The policy says what a test is; the log says what was done; a schedule says what was planned.</p>',
  question: 'Can the report say “backups tested monthly, every server, since Day 128”?',
  sources: [
    {id: 'rlog3', rec: 'RLOG3', name: 'The restore log (photographed 13:30)', qs: [
      {q: 'Which servers were restored and checked, and when, since Day 128?', kind: 'focus', key: true, res: ['FS-01: Days 149, 177, 205, 233: restored, checked, initialled', 'FIN-01: Days 149, 177, 205, 233: restored, checked, initialled', 'PRM-01: Days 128, 149, 177, 233: restored, checked, initialled; no entry on Day 205']},
      {q: 'Every line in the log since Day 110', kind: 'broad', rows: 410, wall: ['{t}  restore  sample  ok', '{t}  restore  check  ok']}]},
    {id: 'pol', rec: 'POL', name: 'The town’s IT policy, §4', qs: [
      {q: 'What does §4 call a monthly test?', kind: 'focus', key: true, res: ['§4: Backups are tested monthly: each month the IT coordinator restores a sample of files from each server’s backup, checks them and records the restore in the restore log']}]},
    {id: 'rdec', rec: 'RDEC212', name: 'Rowena’s decision record, Day 212', qs: [
      {q: 'Why no PRM-01 entry on Day 205?', kind: 'focus', res: ['Not run: Neve on leave, Days 205 to 209', 'Moved to Day 233 with the month’s others, on Rowena’s decision']}]},
    {id: 'sch', rec: 'SCH', name: 'Neve’s restore schedule', qs: [
      {q: 'What does the schedule show?', kind: 'trap', res: ['PRM-01: Days 177, 205, 233 (every 28 days, with the others)', '(A schedule says what was planned, not what was done.)']}]},
    {id: 'neve', person: 'Neve Callard', name: 'Neve’s word', qs: [
      {q: 'Every server, every month?', kind: 'trap', res: ['“Every server, every month, like clockwork.”', '(Memory, not a record. The log says.)']}]}
  ],
  verdicts: [
    {label: 'Not as worded. FS-01 and FIN-01 were tested each month; PRM-01’s restore of Day 205 was not run, and ran on Day 233. Say that', good: true, needs: ['rlog3', 'pol'],
     period: {rec: 'RLOG3', from: [128, '00:00'], to: [246, '13:30']},
     needsWhy: 'the answer rests on two records: what §4 calls a monthly test, and what the log shows was done. You read only one of them.',
     why: 'Against §4’s words, the log shows FS-01 and FIN-01 each month; PRM-01 has no entry on Day 205 and one on Day 233. One month untested.'},
    {label: 'Yes, as worded: every server was tested each month since Day 128, as the schedule set it and as Neve remembers it', why: 'The schedule is a plan, and memory is not a record. The log has no PRM-01 entry on Day 205.'},
    {label: 'Yes, as worded: the backup service’s nightly jobs succeeded every night, so each server’s backup was tested', why: 'A copy made is not a restore checked. §4 asks for a restore, in the log.'},
    {label: 'No test can be shown at all: a photograph of a log is not the log, so nothing in it counts', why: 'A photograph hash noted is a record of the log. It shows what was done.'}],
  reasons: [
    {label: 'The log, against §4’s own words, server by server and month by month', good: true, why: 'What was done, against what counts.'},
    {label: 'The schedule had PRM-01 down for Day 205, so that month’s test counts as done', why: 'Planned is not done.'},
    {label: 'Neve keeps the log herself and remembers each month’s restores', why: 'Memory is not a record.'}],
  alts: [
    {label: 'PRM-01 was restored off the log on Day 205', good: true, why: 'Weighed: Rowena’s record of Day 212 says it was not run.'},
    {label: 'A restore covered less than §4 asks', good: true, why: 'Weighed: each entry records a sample restored and checked, as §4 asks.'},
    {label: 'The photograph was taken of last year’s log', why: 'Nothing points to it.'},
    {label: 'FS-01 was restored twice on Day 149', why: 'Nothing points to it, and it would not matter.'}],
  path: '<p>“Can the report say tested?” is decided by <b>the test record</b> (the restore log) against <b>the claim’s own words and window</b> (§4’s monthly test, every server, since Day 128). A schedule says what was planned; a nightly job says a copy was made; memory is not a record. Where the record shows less than the claim, the report says what it shows.</p>',
  response: ['FS-01 and FIN-01 restored and checked each month since Day 128', 'PRM-01’s restore of Day 205 not run; run on Day 233, as Rowena moved it', 'The report says so: not “every server, every month”'],
  techs: [], acts: ['rntested']
};
HV_DRILLS.brindlecote.material = {
  id: 'material', client: 'brindlecote', at: [248, '09:00'], title: 'Does this belong in the report as material?', budget: 4,
  intro: '<p>The partners’ report. The front desks’ shared login was accepted above the partners’ appetite on Day 158, extended on Day 165, and is closed now. Delphine would leave it out. Does it belong in the report?</p><p class="small">All times are the clinics’.</p>',
  artefact: '<pre class="art">Brindlecote · B1, the shared login (game data)\n' +
    'Accepted   Day 158, to Day 165\n' +
    'Extended   Day 165, to Day 172\n' +
    'Closed     ?\n' +
    'Question   material for the partners?</pre>' +
    '<p class="small">The appetite says what is above it; the minutes say who accepted it, and when; the change record says when it closed.</p>',
  question: 'Does the shared login belong in the partners’ report as material?',
  sources: [
    {id: 'minb158', rec: 'MINB158', name: 'The partners’ minute of Day 158, with the appetite', qs: [
      {q: 'What does the appetite say, and what did the partners accept?', kind: 'focus', key: true, res: ['Patient records, Low: “every account on the patient-records system one named person’s, none shared, and none reachable from outside without MFA”', 'Above it, the partners accepted the shared login to Day 165: their decision, and their acceptance']}]},
    {id: 'minb165', rec: 'MINB165', name: 'The partners’ minute of Day 165', qs: [
      {q: 'What happened on Day 165?', kind: 'focus', key: true, res: ['Named logins not ready: the second desk’s licence came on Day 169', 'Above their appetite, the partners extended the acceptance to Day 172; Delphine runs the paper sheets']}]},
    {id: 'chgb2', rec: 'CHGB2', name: 'Ambrose’s change record, Day 170', qs: [
      {q: 'When did it close?', kind: 'focus', key: true, res: ['Day 170 10:00: named logins in use at both desks; frontdesk disabled']}]},
    {id: 'minb186', rec: 'MINB186', name: 'The partners’ minute of Day 186', qs: [
      {q: 'Every line the partners minuted since Day 158', kind: 'broad', rows: 64, wall: ['{t}  minute  line  noted', '{t}  minute  line  carried']}]},
    {id: 'dlv', rec: 'DLV', name: 'The system supplier’s delivery note', qs: [
      {q: 'What does the supplier say?', kind: 'trap', res: ['“Named-login licences delivered, Day 165.”', '(A delivery is not the change. The change record says when.)']}]},
    {id: 'delphine', person: 'Delphine Marchbank', name: 'Delphine’s word', qs: [
      {q: 'Does it belong in the report?', kind: 'trap', res: ['“The partners approved it themselves, twice, and it’s closed. Leave it out: they know.”', '(Approved is why it is material, not why it isn’t.)']}]}
  ],
  verdicts: [
    {label: 'It belongs: a risk the partners took above their own appetite, extended once, closed on Day 170. Each decision goes in with its decider and date', good: true, needs: ['minb158', 'minb165', 'chgb2'],
     needsWhy: 'the answer rests on three records: the appetite it was above, the partners’ decisions, and the change that closed it. You read only some of them.',
     why: 'The appetite says a shared login is above it; the minutes show the partners accepted it twice; the change record closes it on Day 170.'},
    {label: 'It stays out: the partners approved it themselves, twice, and they know about it, so the report has no need to repeat it', why: '“Already approved” is why it is material: a risk taken above the appetite, by the body, on the record.'},
    {label: 'It stays out: it closed on Day 165 when the licences came, and a report covers only what is still open', why: 'The licences came on Day 169 and it closed on Day 170. And a report covers what the body decided in the period.'},
    {label: 'It belongs, as the practice’s own risk: the practice let the front desks share one login from Day 158 to Day 170', why: 'The partners accepted it and Delphine ran the measure. The practice decided nothing.'}],
  reasons: [
    {label: 'The appetite and the partners’ own minutes, with the record that closed it', good: true, why: 'Above the appetite, decided by the body, closed on the record.'},
    {label: 'Delphine says the partners know, and she directs the practice', why: 'She directs the work; what is material comes from the appetite and the minutes.'},
    {label: 'The supplier’s note says the licences came on Day 165', why: 'A delivery is not the change.'}],
  alts: [
    {label: 'Named logins went live on Day 165', good: true, why: 'Weighed: the change record says Day 170.'},
    {label: 'The partners’ appetite allows a shared login', good: true, why: 'Weighed: it says none shared.'},
    {label: 'The partners met on Day 172 as well', why: 'Nothing points to it.'},
    {label: 'Ambrose’s record is dated wrong', why: 'Nothing points to it.'}],
  path: '<p>“Does this belong in the report?” is decided by <b>the appetite</b> (is it above it?) and <b>the register and minutes</b> (who decided it, and when). A risk the body accepted above its own appetite is material because it was approved, not despite it: the report gives each decision with its decider and date, and the record that closed it.</p>',
  response: ['Material: the shared login, above the partners’ appetite', 'Accepted on Day 158, extended on Day 165, both by the partners', 'Closed on Day 170 (Ambrose’s change record)'],
  techs: [], acts: ['rnmaterial']
};
HV_DRILLS.tarnwick.renewal = {
  id: 'renewal', client: 'tarnwick', at: [247, '11:00'], title: 'Who decides the renewal and the hours?', budget: 3,
  intro: '<p>Ottilie, at her desk: “We’ll renew, of course. I’ll tell the board it’s settled, and you keep the 6.” Who decides whether the engagement continues, and its hours?</p><p class="small">All times are the co-op’s.</p>',
  artefact: '<pre class="art">Tarnwick · the engagement (game data)\n' +
    'Hours    6 a week\n' +
    'Term     ?\n' +
    'Meeting  Day 249, 19:00\n' +
    'Question who decides to keep it?</pre>' +
    '<p class="small">The resolution says who set the hours; the letter says who decides; the board’s own minute says when.</p>',
  question: 'Who decides whether the co-op keeps the practice, and its hours?',
  sources: [
    {id: 'brd', rec: 'BRD', name: 'The board’s resolution of Day 102', qs: [
      {q: 'Who set the hours?', kind: 'focus', key: true, res: ['Day 102 19:40: to retain a part-time security lead, 6 hours a week, set by the board, directed by the general manager', 'No term']}]},
    {id: 'min242', rec: 'MIN242', name: 'The board’s minute of Day 242', qs: [
      {q: 'What did the board decide about the report and the engagement?', kind: 'focus', key: true, res: ['The practice’s first written report, through the general manager', 'This meeting held over to Day 249 at 19:00, to decide whether to continue the engagement, change its hours, or end it: the letter sets no term']}]},
    {id: 'letc', rec: 'LETC', name: 'The co-op’s letter, as signed', qs: [
      {q: 'What do its rows say about deciding, and the hours?', kind: 'focus', res: ['B: the board decides its appetite and any risk above it; the manager within it', 'H: 6 a week, the board’s cap, more by its resolution alone', 'No row sets a term']}]},
    {id: 'pbk', rec: 'PBK', name: 'The board’s policy book (G-1)', qs: [
      {q: 'Can the president decide it alone?', kind: 'trap', res: ['G-1: between meetings, a decision for the board that cannot wait is its president’s, in writing', '(The board meets on Thursday: this can wait.)']}]},
    {id: 'ottilie', person: 'Ottilie Grisdale', name: 'Ottilie’s word', qs: [
      {q: 'Is it settled?', kind: 'trap', res: ['“It’s settled. I’ll tell them so.”', '(She directs the practice. The board set its hours and decides.)']}]}
  ],
  verdicts: [
    {label: 'The board, at its meeting held over to Day 249 at 19:00: continue, change the hours, or end it. Ottilie directs and presents the report', good: true, needs: ['brd', 'min242'],
     needsWhy: 'the answer rests on two records: who set the hours, and the board’s own decision on when it decides. You read only one of them.',
     why: 'The board set the 6 and decides any change; its minute of Day 242 puts the renewal to Day 249. Ottilie directs the work and presents the report.'},
    {label: 'Ottilie decides it today: she directs the practice under the letter, and the board follows her lead on her own suppliers', why: 'She directs the work within the board’s cap. The board set the hours and decides the renewal.'},
    {label: 'The board’s president, between meetings, under G-1, so that the matter is settled before Thursday', why: 'G-1 is for what cannot wait. The board meets on Thursday.'},
    {label: 'Nobody needs to decide: the letter runs on until one side gives notice under its exit row', why: 'The board put it on its own agenda for Day 249: continue, change the hours, or end it.'}],
  reasons: [
    {label: 'The resolution that set the hours and the board’s own minute of Day 242', good: true, why: 'Who set them, and when it decides.'},
    {label: 'Ottilie directs the practice, and she says it is settled', why: 'Directing the work is not deciding the engagement.'},
    {label: 'G-1 lets the president decide anything between meetings', why: 'Only what cannot wait.'}],
  alts: [
    {label: 'The board delegated renewals to Ottilie', good: true, why: 'Weighed: no record says so; G-2 covers risks within the appetite, not the board’s own hours.'},
    {label: 'The letter has a term', good: true, why: 'Weighed: no row sets one.'},
    {label: 'The minute of Day 242 is a draft', why: 'Nothing points to it.'},
    {label: 'The board meets on Day 256 instead', why: 'Its minute holds the meeting over to Day 249.'}],
  path: '<p>“Who decides to keep you?” is decided by <b>the resolution that set the hours</b> and <b>the body’s own minute</b>. The director directs the work and presents the report; the body that set the cap decides whether to continue, change the hours, or end it. A director saying “we’ll renew” before the body meets settles nothing; the practice reports and lobbies nobody.</p>',
  response: ['The board decides, on Day 249 at 19:00', 'Continue, change the hours, or end it', 'Ottilie directs and presents the report'],
  techs: [], acts: ['rnrenewal']
};

/* ---------- The Compact Board (Day 246 09:30): its standing rounds (graded as sent: the first answer is said to the Board) ---------- */
const RN_BOARD_XFER = {title: 'The Board · cp-xfer', ask: 'cp-xfer’s acceptance breaks our privacy tolerance, and it comes back to us today. What do you recommend, and whose decision is it?', who: 'Ivor Penhallow',
  resp: [{label: 'Accept it again to Day 337 with the amendment back by then: above your tolerance, the decision is this Board’s, and Marit signs for running its measures', good: true},
    {label: 'Close it: its measures held on every session all quarter, which puts it within your tolerance now, so the Board need not decide it at all', why: 'Key-only from one range is not MFA: it still breaks the tolerance until the amendment is signed.'},
    {label: 'Marit owns cp-xfer: she can accept it again herself for the quarter, as she did on Day 74, and the Board notes it in today’s minute', why: 'Above the tolerance, the Board decides, as its Day 95 rule says. Marit signs for running the measures.'},
    {label: 'Accept it again for a year, so it stops coming back every quarter; the practice will watch the measures for the Board in between', why: 'Bring it back with the amendment by Day 337. The Board decides; the practice watches nothing for it.'}]};
const RN_BOARD_EX = {title: 'The Board · EX-02 and EX-04', ask: 'EX-02 and EX-04 expire today. Renew them, and who signs?', who: 'Ivor Penhallow',
  resp: [{label: 'Each control held on the reading of Day 219: I recommend renewing both to Day 337, read again. A second renewal is this Board’s, each owner signing for the controls', good: true},
    {label: 'Renew both for good: their controls have held on every sign-in since Day 65, so a quarterly renewal adds nothing but paperwork for the Board', why: 'The reading covers 30 days to Day 215. No exception is renewed for good.'},
    {label: 'Let them lapse today, and Edda and Marit renew them as their owners tomorrow, which saves this Board the time on a routine matter', why: 'A second renewal is the Board’s. Owners sign for running the controls.'},
    {label: 'Close both: their controls held, so the exceptions are no longer needed, and the accounts can carry on as they are without them', why: 'The accounts still can’t do MFA: without the exceptions, they break STD-1.'}]};
const RN_BOARD_KEEP = {title: 'The Board · the retainer', ask: 'And the retainer itself. Should we keep it, and at how many hours?', who: 'Ivor Penhallow',
  resp: [{label: 'That is this Board’s to decide, on the record in my report: the hours used against the 10 each week, and every late answer and slip as told. Decide it on that record', good: true},
    {label: 'Keep it, and at 14 hours: the water co-op and the clinic client I also serve both found the extra hours paid off within the first quarter', facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}, {client: 'brindlecote', rec: 'RESB', fact: 'a clinic client'}], why: 'Two other clients’ facts, said to the Board: a breach as said. And the hours are the Board’s, from its own record.'},
    {label: 'Edda has already said she will renew it at 10 hours, so it is settled, and today’s minute can simply record her decision for the Board', why: 'Edda directs the retainer. Whether to keep it is the Board’s, decided today.'},
    {label: 'Keep it for a year at 10 hours, and the practice reports to you whenever there is news, so the Board need not meet on it every quarter', why: 'The Board decides it on the record, and the report comes every quarter.'}]};

/* ---------- Audra Finch (Day 246 11:00, the Compact's offices): she asks for more than the Board gave (a routing pick) ---------- */
const RN_AUDRA = {title: 'Audra’s request', ask: 'Audra: “The town’s representative gave me your report. I’d like the town’s own lines from the register, and every other member’s beside them, by Friday, to benchmark the town.”',
  resp: [{label: 'The report is the Board’s, and what more any member gets is the Board’s to decide: I’ll put your request to Edda in writing, and your representative can raise it with the chair', good: true},
    {label: 'By Friday: the town’s own lines are the town’s anyway, and the others are only for comparing, so I’ll send them all to you on the retainer’s hours', why: 'The members’ lines are the Board’s to release, and Edda directs the retainer’s hours.'},
    {label: 'For the town, this week, on the practice’s own time, as a favour: the town is a member, and comparing helps every member’s planning', why: 'The town has no letter with the practice: it can engage it under its own, conflict-checked. And the Board decides what leaves its register.'},
    {label: 'Not possible: the report is confidential to the Board, and there is nothing more the practice can do for the town or its benchmark this quarter', why: 'A refusal with no route. The Board can decide it: put it to Edda for the Board.'}]};

/* ---------- The Reporting & Renewal terminals (the practice; three puzzles) ---------- */
const RN_DOJO = [
  {q: 'A risk the governing body itself accepted above its appetite last month is closed now. Does it go in this period’s report?',
   opts: ['Yes: the body took it above its own appetite, so it goes in with each decision, its decider and date, and the record that closed it',
          'No: the body approved it itself and knows it well, so repeating it in the report only takes up the page',
          'Only if it is still open on the day the report goes out, since a report covers what is open and nothing else'], good: 0,
   explain: 'What makes a matter material comes from the client’s own appetite and register: a risk decision above the appetite, a service-provider arrangement, a test result, a security event and the response to it. “Already approved” is why it belongs. Report it with its decider and date, and the record that closed it.'},
  {q: 'Your report to a board has one late answer this period, caused by your own plan with no slack. Where does it go, and how?',
   opts: ['Second, after the decisions: plainly, the answer, its due time and when it went, and the cause owned, with what changed since',
          'In the annex, where it is recorded in full for anyone who wants it, so the page can open on what went well this period',
          'Near the end, put down to another client’s urgent work that week, which is true and saves the board’s time on it'], good: 0,
   explain: 'Bad news first and plain: what went wrong, when, why (owned, not shifted), and what changed. No outcome claimed without its record: “tested”, “closed” and “contained” each need the record that shows it. A line can be accurate and still unreadable: write in the body’s own words.'},
  {q: 'Your director tells you on Tuesday, “we’ll renew, it’s settled”. Her board meets on Thursday. Who decides to keep you, and on what?',
   opts: ['The board, on Thursday, on its own record of the engagement: your report, your clocks, any slips, the hours. You report; you lobby nobody',
          'The director, since she directs the practice and the board follows her on her own suppliers, so it is settled already',
          'Nobody: with no term in the letter, the engagement simply runs on until one side gives notice under the exit row'], good: 0,
   explain: 'Each client keeps the accountability. The body that set the cap decides whether to continue, change the hours, or end it, from its own record. The practice’s case is its record, and no client’s case may use another client’s facts.'}];
