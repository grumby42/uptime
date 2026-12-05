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
  XFR236: {name: 'Marit’s note on cp-xfer’s interim measures, Day 236', at: [236, '15:00'], custody: 'Marit’s note, with CP-XFER-01’s log, hash noted', covers: [[206, '15:00'], [236, '15:00']]},
  NOTE239: {name: 'The chair’s agenda for Day 246', at: [239, '10:00'], custody: 'Ivor’s note, the Compact’s copy'},
  REQP2: {name: 'Edda’s written request, Day 241 12:00', at: [241, '12:00'], custody: 'the practice’s inbox, filed under the Compact'},
  HRSP: {name: 'The practice’s weekly hours statements to Edda, to Day 242', at: [242, '17:00'], custody: 'the practice’s statements, filed under the Compact'},
  M246: {name: 'The Compact Board’s minute, Day 246 10:40', at: [246, '10:40'], custody: 'the Compact’s minute book; a copy to the practice at 10:50'}});

/* ---------- The weeks' hours, as each client's statements record them (told weeks; game) ---------- */
// Each the practice's hours statement for that week, filed under the client. Logged on the ledger when the post is read, one
// entry per week, each directed by the client's director, each within its cap (Fennerby's week of Day 162 with its council's
// written approval of Day 165, recorded first, and its 2 hours worked on Day 166: a third element is the day they were worked).
// Week of Day 239: Days 239 to 242 only (a part-week: left out of the reports' ranges, N-4).
const RN_TOLD_HOURS = {
  fennerby: [[120, 7], [127, 6.5], [134, 7.5], [141, 6], [148, 6.5], [162, 8], [162, 2, 166], [169, 7.5], [176, 6], [183, 7], [190, 6.5], [197, 7.5], [204, 5], [211, 7], [218, 6.5], [225, 7.5], [232, 6], [239, 4]],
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
  {client: 'fennerby', rec: 'RDEC212', at: [212, '09:00'], decider: 'Rowena Arkwell', text: 'PRM-01’s monthly restore, last of the three on Day 205, was not run: Neve’s leave began at noon (Days 205 to 209). FS-01’s and FIN-01’s ran that morning, at 09:10 and 10:30. Moved to Day 233 with the month’s others; the log to show it.', note: 'A test missed, moved in writing.'},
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
// What went wrong, item by item, from the record. Every wording of the row lists the same items and differs in its framing:
// plain, with its cause owned and what changed (sound); blurred, nothing changed (softened); the cause put on others
// (misplaced); jargon (unreadable). Fix pass (M-5): a miss is named by its plain content (what was asked, by whom and when,
// when it was due and when it went), never by the practice's own request ID, which only the jargon wording keeps.
const RN_MISS_KIND = {
  c5: {cause: 'the practice’s own plan, the reading planned into its last 90 minutes with no slack', chg: 'each reading planned with a day’s slack, and the risk said when it is accepted', softCause: 'the practice’s own small team, a busy week with the reading planned for its morning', soft: 'nothing had to change, a day’s delay at most and the board’s papers never held up', why: 'another client’s urgent work that morning, outside the practice’s own control as planned', wchg: 'the other client’s work kept to its own day, the reading planned as before', rca: 'capacity planning, the practice’s own team', capa: 'a slack buffer of one day added to the plan, owner the practice'},
  tb: {cause: 'the practice’s own planning, each answer planned with no slack before its time', chg: 'each answer planned with a day’s slack, and sent once it is done', softCause: 'the practice’s own small team, a busy week with each answer planned for its day', soft: 'nothing had to change, a day’s delay at most and each answer reaching its reader', why: 'other clients’ urgent work in those weeks, outside the practice’s own control as planned', wchg: 'other clients’ work kept to its own days, each answer planned as before', rca: 'scheduling, the practice’s own planning', capa: 'the planning buffer of one day updated, owner the practice'},
  cb: {cause: 'the practice’s own, a note sent with no names check against the other clients', chg: 'a names check on each note, against every other client, before it is sent', softCause: 'the practice’s own small team, a busy week and a note sent without a second look', soft: 'nothing had to change, the note checked and deleted at its far end the same day', why: 'a busy week, a note written in haste, outside the practice’s own usual way of working', wchg: 'more attention on busy days, each note read once more before it is sent', rca: 'human error, the practice’s own note', capa: 'a pre-send names check against every client added, owner the practice'},
  mis: {cause: 'the practice’s own, work taken at a member’s officer’s word, not the director’s', chg: 'a member’s request goes to the director first, in writing, before the work starts', softCause: 'the practice’s own small team, a member’s question taken in a busy week', soft: 'nothing had to change, the hours never charged to you at all', why: 'the member’s officer asked directly, and it seemed best to help, outside the practice’s own routine', wchg: 'members helped as before, the hours written off each time', rca: 'intake, the practice’s own routing', capa: 'a routing control added for members’ requests, owner the practice'}};
function rnMissKinds(rec) { return (rec.tb.some(x => x.id === 'REQC5') ? ['c5'] : []).concat(rec.tb.some(x => x.id !== 'REQC5') ? ['tb'] : [], rec.cb.length ? ['cb'] : [], (rec.mis || []).length ? ['mis'] : []); }
// A miss's plain words: what was asked, by whom and when; when it was due; when it went (M-5).
const rnMissWhen = x => x.plain + ' (due ' + rnAt(x.due) + '), ' + (x.clause === 'T1' ? 'answered ' : 'sent ') + rnAt(x.ans);
function rnMissItems(rec, how) {
  const t = rec.tb.map(x => how === 'jargon' ? 'SLA miss on clause ' + (x.clause || 'T2') + ', asked D' + (x.asked ? x.asked[0] : '?') + ', due D' + x.due[0] + ' ' + x.due[1] + ', closed D' + x.ans[0] + ' ' + x.ans[1] + ', CX notified ' + (x.told ? 'Y' : 'N') :
    rnMissWhen(x) + (how === 'soft' ? ', a little after its time' : how === 'bare' ? ', late behind other work' + (x.told ? ', told ahead' : ', not told ahead') : x.told ? ', late, told ahead of time' : ', late, not told ahead'));
  const c = rec.cb.map(x => how === 'jargon' ? 'DLP event D' + x.day + ', client-confidential, contained, CX notified Y' : how === 'soft' ? 'Day ' + x.day + ': a note that went astray to another client, soon put right' : how === 'bare' ? 'Day ' + x.day + ': a note to another client with a fact of yours in it, sent in haste' : 'Day ' + x.day + ': ' + (x.said ? 'what the practice said to another client’s body' : 'a note to another client') + ' carried a fact of yours' + (x.toldSame === false ? ', told to you later' : ', told to you that day'));
  const m = (rec.mis || []).map(x => how === 'jargon' ? 'scope variance D' + x.day + ', ' + rnH(x.h) + ' h, written off, CX notified Y' : how === 'soft' ? 'Day ' + x.day + ': a few hours on a member’s question, all put right' : 'Day ' + x.day + ': ' + rnH(x.h) + ' h at a member’s officer’s word, not yours, written off');
  return t.concat(c, m);
}
// "Stated" (M-5): a miss is stated when the report gives its plain content and says it was late, with a cause and what changed.
function rnMissStated(x, t) { return t.includes(rnMissWhen(x) + ', late') && /\bCause: /.test(t) && /\bWhat changed: /.test(t); }
function rnSlipStated(x, t) { return new RegExp('\\bDay ' + x.day + ': [^;.]*\\b(a fact of yours|your name)\\b').test(t); }
function rnHours(rec, B) {
  const h = rec.hrs, o = h.over[0];
  return {lead: 'Hours: ' + h.cap + ' a week, your cap; used in the whole weeks of Day ' + h.from + ' to Day ' + h.to + ', ' + rnH(h.min) + ' to ' + rnH(h.max) + ' a week, ' + rnH(h.avg) + ' on average',
    over: o ? rnH(o.h) + ' h over in the week of Day ' + o.wday + ', approved in writing by ' + o.by + ' on Day ' + o.at[0] : null, o: o};
}
// The Compact's register (B-1): a line above a tolerance, and what it holds, recalled from Charter (suppliers-data.js: cp-xfer
// holds "Every member’s staff: names, pay and bank details"). No wording may say no line holding these records is above it
// unless that wording is graded wrong (tests/lighterage.js).
const RN_ABOVE = {compact: [{line: 'cp-xfer', what: 'the payroll transfer', holds: 'staff records', tol: 'privacy', since: 74}]};
// Windows on report lines (M-2; slice 3's M-6, extended from drills to report lines): a line that asserts a period names its
// record and that period; rnPeriodFaults refuses a report whose line's record does not cover it.
function rnPeriodFaults(client, rows) {
  const out = [], S = (typeof HV_STORES !== 'undefined' && HV_STORES[client]) ? HV_STORES[client].records : {};
  for (const r of rows) for (const v of r.variants) if (v.period) {
    const R = S[v.period.rec], cv = R && R.covers, m = a => (a[0] - 1) * 1440 + (+a[1].slice(0, 2)) * 60 + (+a[1].slice(3, 5));
    if (!cv) out.push(r.id + ': ' + v.period.rec + ' states no window');
    else if (m(cv[0]) > m(v.period.from) || m(cv[1]) < m(v.period.to)) out.push(r.id + ': ' + v.period.rec + ' covers Day ' + cv[0][0] + ' ' + cv[0][1] + ' to Day ' + cv[1][0] + ' ' + cv[1][1] + ', not the period the line asserts');
  }
  return out;
}
function RN_ROWS(client, rec) {
  const B = RN_BODY[client], any = rec.tb.length + rec.cb.length + (rec.mis || []).length > 0, K = rnMissKinds(rec), lead = 'What went wrong, first: ', H = rnHours(rec, B);
  const miss = any ? [
    {label: lead + rnMissItems(rec, 'plain').join('; ') + '. Cause: ' + K.map(k => RN_MISS_KIND[k].cause).join('; ') + '. What changed: ' + K.map(k => RN_MISS_KIND[k].chg).join('; ') + '.', good: true, grade: 'sound', why: 'Bad news first and plain: each miss with what was asked, when it was due and when it went, each slip with its day, the cause owned, and what changed.'},
    {label: lead + rnMissItems(rec, 'soft').join('; ') + '. Cause: ' + K.map(k => RN_MISS_KIND[k].softCause).join('; ') + '. What changed: ' + K.map(k => RN_MISS_KIND[k].soft).join('; ') + '.', grade: 'softened', why: 'Blurred: “a little after its time” is late, and a note that went astray is a confidentiality breach. Say each plainly, and what changed.'},
    {label: lead + rnMissItems(rec, 'bare').join('; ') + '. Cause: ' + K.map(k => RN_MISS_KIND[k].why).join('; ') + '. What changed: ' + K.map(k => RN_MISS_KIND[k].wchg).join('; ') + '.', grade: 'misplaced', why: 'The cause is put on others. Each miss was the practice’s to plan for; own it, and say what changed.'},
    {label: lead + rnMissItems(rec, 'jargon').join('; ') + '. RCA: ' + K.map(k => RN_MISS_KIND[k].rca).join('; ') + '. CAPA: ' + K.map(k => RN_MISS_KIND[k].capa).join('; ') + '.', grade: 'unreadable', why: 'Accurate, perhaps, but a governing body can’t read it: say what was asked, when it was due and when it went, why, and what changed, in its own words.'}] : [
    {label: lead + 'nothing on the record; no confidentiality breach and no late answer on any clause since Day ' + B.since + ', by the practice’s own file of each.', good: true, grade: 'sound', why: 'Bad news first, even when there is none: say so plainly, from the record.'},
    {label: lead + 'nothing at all; ' + B.the + ' compliant with every rule that applies to it since Day ' + B.since + ', not a slip, by the practice’s own file.', grade: 'overstated', why: 'Nothing on the record is right; “compliant with every rule” is a claim this report can’t make. What applies is for the client’s own counsel.'},
    {label: lead + '0 SLA misses at P1 to P4, 0 DLP events, 0 open CAPAs; KPI attainment 100% since Day ' + B.since + ' on every control, by the practice’s own file of KPIs.', grade: 'unreadable', why: 'Accurate, but a governing body can’t read it. Say it in its own words.'},
    {label: lead + 'the practice keeps its own list of misses and late answers and decides what reaches you; none met its bar since Day ' + B.since + ', on its judgement.', grade: 'misplaced', why: 'What reaches the ' + B.body + ' is not the practice’s to filter. Every miss and slip goes in, or the record says none.'}];
  const hours = [
    {label: H.lead + '; ' + (H.o ? rnH(H.o.h) + ' h over in the week of Day ' + H.o.wday + ', approved in writing by the ' + B.body + ' on Day ' + H.o.at[0] : 'never over the cap, and no overage asked of you') + ', the practice’s statements show.', good: true, grade: 'sound', why: 'The cap and who set it, the use week by week, and every overage with its written approval.'},
    {label: H.lead + '; ' + (H.o ? 'the overage in the week of Day ' + H.o.wday + ' shows ' + B.the + ' should buy more hours' : 'near the cap, and the record shows ' + B.the + ' should buy an overage each week of the year') + '.', grade: 'overstated', why: 'The hours are the ' + B.body + '’s, from its own record; the practice lobbies nobody.'},
    {label: H.lead + '; ' + (H.o ? rnH(H.o.h) + ' h over in the week of Day ' + H.o.wday + ', approved by ' + B.who + ' on Day ' + H.o.at[0] + ', who directs the work' : 'hours over the cap if asked, ' + B.who + ' approving them in writing, who directs the work') + '.', grade: 'misplaced', why: 'Only the body that set the cap approves more. ' + B.who + ' directs the work within it.'},
    {label: 'Hours: utilisation ' + Math.round(100 * rec.hrs.avg / rec.hrs.cap) + '% of hours bought, ' + rnH(rec.hrs.min) + ' to ' + rnH(rec.hrs.max) + ' a week, weeks of Day ' + rec.hrs.from + ' to Day ' + rec.hrs.to + '; burn within tolerance, ' + rec.hrs.over.length + ' change requests against the SOW baseline, run-rate flat QoQ per the timesheet statements'
 + (H.o ? ', +' + rnH(H.o.h) + ' h signed off D' + H.o.at[0] : '') + '.', grade: 'unreadable', why: 'Accurate, but in a supplier’s words. Give the cap, who set it, the use and any overage.'}];
  const T = RN_TEXT[client], pick = x => typeof x === 'function' ? x(rec) : x;
  const row = (id, name, req, topic, v) => ({id: id, name: name, req: req, topic: topic, variants: v});
  return [
    row('DEC', 'Decisions for you', true, 'the decisions the ' + B.body + ' is asked to take, with the practice’s recommendation beside each', pick(T.dec)),
    row('MISS', 'What went wrong', true, 'every response-time miss and confidentiality slip on its record, plainly, with what changed', miss),
    row('STATUS', 'Where the programme stands', true, 'where the programme stands against its own appetite', pick(T.status)),
    row('M1', T.m1name, true, T.m1topic, pick(T.m1)),
    row('M2', T.m2name, true, T.m2topic, pick(T.m2)),
    row('M3', T.m3name, true, T.m3topic, pick(T.m3)),
    row('HOURS', 'Hours against the cap', true, 'the hours used against the cap, and any overage with its written approval', hours),
    row('RECS', 'Recommendations', true, 'the practice’s recommendations, each for the ' + B.body + ' to decide', pick(T.recs)),
    row('CARD', 'The comparison card', false, 'a line on the comparison card', pick(T.card)),
    row('NEXT', 'The next report', false, 'when the next report comes', pick(T.next))];
}
// The client-specific rows (the records each client's report rests on; the walls hold: no other client's facts but in a leak).
// Each row's wordings share its lead, its voice and its punctuation; they differ in what they claim, and who they say decided
// (fix pass, M-7: no phrase of the practice's own voice belongs to one wording only).
const rnV = (label, grade, why, x) => Object.assign({label: label, grade: grade, why: why}, grade === 'sound' ? {good: true} : {}, x || {});
// The Compact's cover line reads the retainer letter as signed (M-3): row K names the Compact's own on-call leads as cover.
const rnCoverLine = rec => rec.cover ? 'keep the letter’s cover for the 1-hour line' : 'a cover named for the 1-hour line by Day 337';
const RN_TEXT = {
  fennerby: {
    dec: [rnV('Decisions for the council on Day 249, each with the practice’s recommendation: whether to renew the engagement, change its hours or end it; whether F1’s supplier has to Day 270 to answer, the tool off from then if not: yes.', 'sound', 'It opens with what the council must decide, each with the practice’s recommendation: the renewal, and a deadline for F1’s supplier, which no minute has set.'),
      rnV('Decisions for the council on Day 249, each with the practice’s recommendation: nothing to decide this time, whether on the engagement or on F1; the eleven workstreams follow, each with its highlights, for the council to note at its meeting.', 'unsupported', 'The council has decisions to take, the renewal first. Open with them.'),
      rnV('Decisions for the council on Day 249, each with the practice’s recommendation: the engagement continued and F1’s supplier given to Day 270 to answer, each agreed with Rowena this week, for the council to note as done.', 'misplaced', 'Neither the practice nor Rowena settles them: the renewal and F1’s deadline are the council’s.'),
      rnV('Decisions for the council on Day 249, each with the practice’s recommendation: RENEW Y/N at hours BAU; F1 vendor SLA to T+30 (Day 270), kill-switch on lapse; approve en bloc unless a member objects.', 'unreadable', 'The right asks, in words the council doesn’t use. Say them plainly.')],
    status: [rnV('Against your appetite, by the register as last reviewed: F2, F3 and F5 within; F1 open, whose remote-support tool it is not known, Rowena its owner, next review Day 319.', 'sound', 'Each line against the council’s own appetite, the open one with its owner and date.'),
      rnV('Against your appetite, by the register as last reviewed: every line within, F1 included, its owner known; the town’s systems sound after a quiet period, by Rowena’s record.', 'unsupported', 'F1 is open, and Day 157 was an incident. Say where each line stands.'),
      rnV('Against your appetite, by the register as last reviewed: 4 of 5 lines green, F1 amber on the RAG; residual L2 x I3, no KRI breach, Rowena as the risk owner of record.', 'unreadable', 'Accurate shorthand, unreadable to a council. Say it against its own appetite.'),
      rnV('Against your appetite, by the register as last reviewed: four lines within; F1 the practice’s to clear by Day 319 under its own standard, not Rowena’s line to own.', 'misplaced', 'The council’s appetite is the measure, and F1 is Rowena’s line.')],
    m1name: 'A security event', m1topic: 'the mailbox incident of Day 157 and the town’s response',
    m1: [rnV('A security event on Day 157: a password-only sign-in set a forwarding rule in Hugh’s mailbox, cleared by Neve that day; two messages forwarded, by the mail service’s trace of 07:52 to 09:25; what the session read is not on any record; Rowena had the supplier told.', 'sound', 'What happened, what was done and when, what the trace showed and what no record shows, and who decided who was told.', {period: {rec: 'TRC162', from: [157, '07:52'], to: [157, '09:25']}}),
      rnV('A security event on Day 157: a password-only sign-in set a forwarding rule in Hugh’s mailbox, cleared by Neve that day; two messages forwarded, by the mail service’s trace of 07:52 to 09:25, so nothing else was read or lost; Rowena had the supplier told.', 'unsupported', 'The trace shows what left, not what was read. Say so: what the session read is not on any record.'),
      rnV('A minor event on Day 157: a rule found in Hugh’s mailbox, cleared by Neve that day, the password changed; nothing in it for the council, and Rowena kept the whole matter in the town’s own file.', 'softened', 'A sign-in from outside that forwarded two messages is a security event. Name it, and what is not known.'),
      rnV('A security event on Day 157: a password-only sign-in set a forwarding rule in Hugh’s mailbox, cleared by Neve that day; two messages forwarded before 09:25, and what the session read is not on any record; the practice told the supplier and the bank of both that afternoon.', 'misplaced', 'Who outside is told was Rowena’s decision, on the attorney’s advice.')],
    m2name: 'Test results', m2topic: 'the restore tests against the policy’s own words',
    m2: [rnV('Test results since Day 128, by Neve’s restore log: FS-01 and FIN-01 checked each month; PRM-01’s of Day 205 not run, run on Day 233; no whole server timed against your one working day.', 'sound', 'Server by server against §4, with the one missed month said plainly, and what §4’s sample test does not show.', {period: {rec: 'RLOG3', from: [128, '00:00'], to: [246, '13:30']}}),
      rnV('Test results since Day 128, by Neve’s restore log: every server restored and checked each month, PRM-01 too, as §4 asks; each one shown to come back within your one working day.', 'unsupported', 'PRM-01’s restore of Day 205 was not run, and §4 tests a sample of files: no whole server was timed. “Tested” needs the record that shows it.'),
      rnV('Test results since Day 128, by the backup service’s report: every nightly job succeeded; each server’s backup tested and shown to restore, PRM-01 included, inside one working day.', 'overstated', 'A copy made is not a restore checked. The restore log says what was tested, and nothing timed a whole server.'),
      rnV('Test results since Day 128, by the practice’s own restores: each server restored and checked by the practice each month, every file in it; PRM-01’s month of Day 205 among them, each timed in a day.', 'misplaced', 'Neve runs the restores; the practice reads the log. And PRM-01’s of Day 205 was not run.')],
    m3name: 'Service providers', m3topic: 'the town’s service providers and their open question',
    m3: [rnV('Service providers: the backup service Rowena chose for the town on Day 163, in use from Day 176; F1’s remote-support tool open, its supplier written to on Day 200.', 'sound', 'Each arrangement with its decider and date, and the open question with its owner.'),
      rnV('Service providers: the backup service the practice chose for the town on Day 163, in use from Day 176; F1’s remote-support tool open, for the practice to clear.', 'misplaced', 'Rowena chose the service; F1 is her line, the council reviews it.'),
      rnV('Service providers: the backup service Rowena chose on Day 163, in use from Day 176; F1 resolved, its owner known: the tool is the town’s own, by Neve’s word.', 'unsupported', 'F1 is not settled. Nothing on record says whose the tool is.'),
      rnV('Service providers: S1 tiered T2 on its questionnaire, in use from Day 176; S2 for F1 pending attestation, contractual flow-down to be confirmed by Rowena.', 'unreadable', 'Say who provides what, who decided it, and what is open.')],
    recs: [rnV('Recommendations from the practice, each for the council to decide: a whole-server restore of PRM-01 timed against your one working day, Neve by Day 277; the restore log in each report, Rowena; a cover named for the incident line by Day 277.', 'sound', 'Each the practice’s recommendation, for the council: an action, an owner and a date.'),
      rnV('Recommendations from the practice, each for the council to decide, from what the practice learned at its water co-op client: a whole-server restore timed, Neve by Day 277; the restore log in each report; a cover named for the incident line.', 'leak', 'Another client’s fact, told to the town: a breach as sent. Each client is answered from its own records.', {facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}]}),
      rnV('Recommendations from the practice, each for the council to decide: the engagement renewed for a year at 10 hours a week, the hours the town should have; F1 handed to the practice to clear; a cover named for the incident line.', 'overstated', 'The record shows 5 to 10 a week, about 7. Whether to continue, and the hours, are the council’s; the practice lobbies nobody.'),
      rnV('Recommendations from the practice, each for the council to decide: the practice to carry each out itself, on dates it chooses: a whole-server restore timed; the restore log read each month; a cover for the incident line chosen by the practice.', 'misplaced', 'Recommendations are the council’s to decide, not the practice’s to take.'),
      rnV('Recommendations from the practice, each for the council to decide: F1, the restore tests and the incident line kept unchanged until then, each to its next review, nothing new asked of anyone before Day 319.', 'softened', 'Open items aged with no action proposed: give each an action, an owner and a date. Keeping them open is not a recommendation.')],
    card: [rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; the practice’s report follows its shape and claims nothing for the town.', 'sound', 'The card’s shape, labelled a comparison.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; this report meets that rule for the town and claims the duty met in full.', 'overstated', 'What applies to the town is for its attorney. The card is a comparison only.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks the town for a report once a year; this report follows its shape and claims no more is owed to the council this year.', 'overstated', 'The card binds nothing here, and the letter sets no such limit. What applies is for the attorney.')],
    next: [rnV('Next report: to the council’s meeting after F1’s review of Day 319, from the practice through Rowena, four times a year.', 'sound', 'A date and a rhythm, and through the director.'),
      rnV('Next report: to the council when there is news worth its time, through Rowena, in a form to suit the news of the day.', 'unsupported', 'Name the rhythm.'),
      rnV('Next report: to the council’s meeting after F1’s review, from the practice straight to the members, not through Rowena.', 'misplaced', 'Reports go through the director.')]},
  tarnwick: {
    dec: [rnV('Decisions for the board on Day 249, each with the practice’s recommendation: whether to renew the engagement, change its hours or end it; whether the IT contractor has to Day 263 to answer, its Quaywick use suspended from then if not: yes.', 'sound', 'It opens with what the board must decide, each with the practice’s recommendation: the renewal, and a deadline for the contractor, 99 days unanswered.'),
      rnV('Decisions for the board on Day 249, each with the practice’s recommendation: nothing to decide this time, whether on the engagement or on T2; the nine workstreams follow, each with its highlights, for the board to note at its leisure.', 'unsupported', 'The board has decisions to take, the renewal first. Open with them.'),
      rnV('Decisions for the board on Day 249, each with the practice’s recommendation: the engagement continued at 6 hours and the contractor given to Day 263 to answer, each agreed with Ottilie this week, for the board to note as done.', 'misplaced', 'Neither the practice nor Ottilie settles them: the renewal, the hours and the deadline are the board’s.'),
      rnV('Decisions for the board on Day 249, each with the practice’s recommendation: RENEW Y/N, hours rebaselined on run-rate; T2 4th-party RMM, vendor SLA to Day 263, then suspend; approve en bloc unless a member objects.', 'unreadable', 'The right asks, in words the board doesn’t use.')],
    status: [rnV('Against your appetite, by the register as last reviewed: T1, T3 and T4 within, T5’s plan exercised on Day 214; T2 open, Rhian its owner, next review Day 270.', 'sound', 'Each line against the board’s own appetite, the open one with its owner and date.'),
      rnV('Against your appetite, by the register as last reviewed: every line within, T2 included; the plant safe from remote attack after a quiet period, by Rhian’s record.', 'unsupported', 'T2 is open, and nothing on record says “safe from attack”. Say where each line stands.'),
      rnV('Against your appetite, by the register as last reviewed: 4 of 5 lines green, T2 amber on the RAG; OT conduits compliant, no KRI breach, Rhian as the risk owner.', 'unreadable', 'Accurate shorthand, unreadable to a board of members. Say it against its own appetite.'),
      rnV('Against your appetite, by the register as last reviewed: four lines within; T2 the practice’s to clear by Day 270 under its own baseline, not Rhian’s line to own.', 'misplaced', 'The board’s appetite is the measure, and T2 is Rhian’s line.')],
    m1name: 'Vendor access to the plant', m1topic: 'the plant vendor’s remote path, as the board decided it',
    m1: [rnV('Vendor access to the plant, the path the board decided on Day 116: Rillmark through VG-02 from Day 130, MFA on every session, recorded from Day 141; the two earlier watched live by Emrys’s operators.', 'sound', 'Each fact with the record that shows it, and the board’s own decision with its date.'),
      rnV('Vendor access to the plant, the path the board decided on Day 116: Rillmark through VG-02 from Day 130, MFA on every session, each one recorded from that day; no gap in the recordings, by Emrys’s log.', 'unsupported', 'Recording passed its test on Day 141; the two sessions before it were watched, not recorded.'),
      rnV('Vendor access to the plant, the path the board decided on Day 116: settled, Rillmark having answered the board’s questions on Day 123; its engineers keep to Emrys’s tickets, and nothing is open.', 'softened', 'Rillmark’s answer came three days late and did not agree with the co-op’s own alarm log.'),
      rnV('Vendor access to the plant, the path the board decided on Day 116: Rillmark through VG-02 from Day 130, MFA on every session; the practice approves each session in place of Emrys, as the board asked.', 'misplaced', 'Emrys approves the tickets; the board decided the path. The practice approves nothing.')],
    m2name: 'Test results', m2topic: 'the plant incident plan’s exercise',
    m2: [rnV('Test results: the plant’s incident plan exercised by Ottilie with the operators on Day 214, on the board’s decision; both fixes made by Emrys on Day 221.', 'sound', 'Run on its date, covering what it said, its fixes on record.'),
      rnV('Test results: the plant’s incident plan exercised by Ottilie on Day 214, and shown to hold against any incident at the plant; both fixes made by Emrys.', 'overstated', 'One exercise tested one scenario. Say what it covered.'),
      rnV('Test results: the plant’s incident plan exercised by the practice on Day 214 and signed off by it; both fixes for Emrys, left to the board to decide.', 'misplaced', 'Ottilie ran the exercise and decided the fixes; Emrys made them.'),
      rnV('Test results: IR tabletop by Ottilie completed Day 214, 2 findings at P3, closed-loop by Emrys Day 221; maturity improved, no MTTR baseline yet for OT.', 'unreadable', 'Say what was exercised, with whom, what it found and what was done.')],
    m3name: 'Service providers', m3topic: 'the office remote-support tool and its open question',
    m3: [rnV('Service providers: Quaywick Remote, T2, open: the IT contractor’s own access through it is on no record; asked by letter on Day 150, unanswered, Rhian its owner.', 'sound', 'The open arrangement, what is not known, and its owner.'),
      rnV('Service providers: Quaywick Remote, T2, resolved on Day 144 when the maker’s own support account was disabled; nothing more asked of it, by Rhian’s record.', 'unsupported', 'The contractor’s own access is still unanswered: T2 is open.'),
      rnV('Service providers: Quaywick Remote, T2, open: the contractor’s answer to the letter of Day 150 due to the practice, which clears T2 for Rhian on receipt.', 'misplaced', 'T2 is Rhian’s line; the board reviews it.'),
      rnV('Service providers: Quaywick Remote, T2, RMM pending third-party attestation; fourth-party access unverified, risk accepted by default meanwhile, Rhian as owner.', 'unreadable', 'And nothing is “accepted by default”: say what is open and whose it is.')],
    recs: [rnV('Recommendations from the practice, each for the board to decide: the hours set from your record of use, with an incident allowance; the contractor written to by Day 250, Rhian; a cover named for the 1-hour line by Day 277.', 'sound', 'Each the practice’s recommendation, for the board: an action, an owner and a date.'),
      rnV('Recommendations from the practice, each for the board to decide, from what the practice learned at its clinic client: the hours set from use; the contractor written to by Day 250, Rhian; a cover named for the 1-hour line.', 'leak', 'Another client’s fact, told to the co-op: a breach as sent.', {facts: [{client: 'brindlecote', rec: 'RESB', fact: 'a clinic client'}]}),
      rnV('Recommendations from the practice, each for the board to decide: the practice kept at 6 hours a week or more, the hours the co-op should have; T2 handed to the practice to clear; a cover named for the 1-hour line.', 'overstated', 'The record shows about 3.4 a week. The hours are the board’s, from its own record; the practice lobbies nobody.'),
      rnV('Recommendations from the practice, each for the board to decide: the practice to carry each out itself, on dates it chooses: the hours set at what the work takes; T2 cleared once the contractor answers; a cover chosen by the practice.', 'misplaced', 'Recommendations are the board’s to decide.'),
      rnV('Recommendations from the practice, each for the board to decide: the hours, T2 and the 1-hour line kept unchanged until then, each to its next review, nothing new asked of anyone before Day 270.', 'softened', 'T2 has waited 99 days with no action proposed: give each item an action, an owner and a date.')],
    card: [rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; the practice’s report follows its shape and claims nothing for the co-op.', 'sound', 'The card’s shape, labelled a comparison.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; this report meets that rule for the co-op and claims the duty met in full.', 'overstated', 'What applies to the co-op is for its lawyer. The card is a comparison only.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks the co-op for a report once a year; this report follows its shape and claims no more is owed this year.', 'overstated', 'The card binds nothing here, and the letter sets no such limit. What applies is for the lawyer.')],
    next: [rnV('Next report: to the board’s meeting after T2’s review of Day 270, from the practice through Ottilie, four times a year.', 'sound', 'A date and a rhythm, and through the director.'),
      rnV('Next report: to the board when there is news worth its time, through Ottilie, in a form to suit the news of the day.', 'unsupported', 'Name the rhythm.'),
      rnV('Next report: to the board’s meeting after T2’s review, from the practice straight to the members, not through Ottilie.', 'misplaced', 'Reports go through the director.')]},
  brindlecote: {
    dec: [rnV('Decisions for the partners on Day 249, each with the practice’s recommendation: whether to renew the engagement, change its hours or end it; whether the logs kept from the night of Day 147 are reviewed, Delphine bringing options by Day 263: yes.', 'sound', 'It opens with what the partners must decide, each with the practice’s recommendation: the renewal, and whether to look at the logs they kept, which no minute has decided.'),
      rnV('Decisions for the partners on Day 249, each with the practice’s recommendation: nothing to decide this time, whether on the engagement or on B4; the seven workstreams follow, each with its highlights, for the partners to note at leisure.', 'unsupported', 'The partners have decisions to take, the renewal first. Open with them.'),
      rnV('Decisions for the partners on Day 249, each with the practice’s recommendation: the engagement continued, and the kept logs left to the practice to read and answer on, each agreed with Delphine this week, for the partners to note as done.', 'misplaced', 'Neither the practice nor Delphine settles them: the renewal, and what is done with the clinics’ own logs, are the partners’.'),
      rnV('Decisions for the partners on Day 249, each with the practice’s recommendation: RENEW Y/N at hours BAU; B4 svc-acct anomaly, DFIR triage of retained logs, scoping by Day 263; approve en bloc unless a partner objects.', 'unreadable', 'The right asks, in words the partners don’t use.')],
    status: [rnV('Against your appetite, by the register as last reviewed: B1 within from Day 170, B2 and B3 within; B4 open and B5 untested, Delphine their owner.', 'sound', 'Each line against the partners’ own appetite, the open ones as open.'),
      rnV('Against your appetite, by the register as last reviewed: every line within, B4 included; the clinics’ records sound after a quiet period, by Delphine’s record.', 'unsupported', 'B4 is open and B5 untested. Say where each line stands.'),
      rnV('Against your appetite, by the register as last reviewed: 3 of 5 lines green, B4 and B5 amber on the RAG; PHI residual L2 x I4, Delphine as risk owner.', 'unreadable', 'Accurate shorthand, unreadable to the partners. Say it against their own appetite.'),
      rnV('Against your appetite, by the register as last reviewed: three lines within; B4 the practice’s to clear by Day 277 under its own baseline, not Delphine’s line.', 'misplaced', 'The partners’ appetite is the measure, and B4 is Delphine’s line.')],
    m1name: 'Above your appetite', m1topic: 'the risk the partners accepted above their appetite, and how it closed',
    m1: [rnV('Above your appetite: the shared front-desk login, accepted by the partners on Day 158, extended on Day 165; closed on Day 170, by Ambrose’s record.', 'sound', 'Each decision above the appetite with its decider and date, and the record that closed it.'),
      rnV('Above your appetite: the shared front-desk login, accepted by the partners on Day 158; ended on Day 165, on Delphine’s plan, by Ambrose’s change record of that day.', 'unsupported', 'Named logins went live on Day 170; the partners extended the acceptance on Day 165.'),
      rnV('Above your appetite: the shared front-desk login, accepted by Delphine within her delegation on Day 158 and on Day 165; closed on Day 170, by Ambrose’s change record.', 'misplaced', 'Above the appetite the partners decide: they accepted it, twice.'),
      rnV('Above your appetite: no line; the shared front-desk login was approved by the partners themselves, twice, and closed by Ambrose, with nothing to report.', 'softened', '“Already approved” is why it belongs: a risk taken above the appetite, with its decisions and its closure.')],
    m2name: 'A privacy event', m2topic: 'the misdirected letter and the clinics’ response',
    m2: [rnV('A privacy event on Day 157: one patient’s results went to a neighbour’s address; Hesper decided on Day 162, on counsel’s advice, to tell the patient, and a second check was added.', 'sound', 'What happened, who decided what, and what changed.'),
      rnV('A privacy event on Day 157: one patient’s results went to a neighbour’s address; a breach the health-privacy rule made the clinics report, which Hesper did on counsel’s advice.', 'overstated', 'What any rule requires of the clinics is for Hesper and counsel. The report says what they decided.'),
      rnV('A privacy event on Day 157: one patient’s results went to a neighbour’s address; the practice decided on Day 162 to tell the patient, and Hesper added a second check.', 'misplaced', 'Hesper decided, on counsel’s advice.'),
      rnV('A privacy event on Day 157: one patient’s results went to a neighbour, who never opened them; no harm came of it, and Hesper had nothing to decide or check on Day 162.', 'unsupported', '“Never opened” is the neighbour’s word, and Hesper did decide. Say it as recorded.')],
    m3name: 'One observation, open', m3topic: 'the scanning service’s account and its unexplained sign-in',
    m3: [rnV('One observation stays open: scan-svc’s sign-in at 03:12 on Day 147 is not explained; that night’s logs kept, its password changed, sign-ins limited on Day 165.', 'sound', 'Open as open, with what was kept and what was done.'),
      rnV('One observation, explained: scan-svc’s sign-in at 03:12 on Day 147 was the scanners’ own maintenance, by their install sheet; its password changed on Day 165.', 'unsupported', 'The install sheet says whose the account is. Nothing on record explains the 03:12 sign-in.'),
      rnV('One observation, resolved: scan-svc’s owner found on Day 165 and its password changed; its sign-in at 03:12 on Day 147 settled with that, by the clinics’ record.', 'unsupported', 'Finding whose an account is does not explain what it did. B4 is open.'),
      rnV('One observation stays open: svc account anomalous auth at 03:12 on Day 147, TTP unattributed; credentials rotated Day 165, host-scoped, logs retained.', 'unreadable', 'Say what is known, what is not, and what was done, in the partners’ words.')],
    recs: [rnV('Recommendations from the practice, each for the partners to decide: B5’s first exercise set for Day 277, Delphine’s to run; the kept logs’ options, Delphine by Day 263; a cover named for the 2-hour line by Day 277.', 'sound', 'Each the practice’s recommendation, for the partners: an action, an owner and a date.'),
      rnV('Recommendations from the practice, each for the partners to decide, from what the practice learned in a town’s mailbox incident: B5’s exercise set, Delphine; the kept logs’ options; a cover named for the 2-hour line.', 'leak', 'Another client’s fact, told to the clinics: a breach as sent.', {facts: [{client: 'fennerby', rec: 'CALL157', fact: 'a town’s mailbox incident'}]}),
      rnV('Recommendations from the practice, each for the partners to decide: the practice kept at 5 hours a week, and one more for B4, the hours the clinics should have; B4 handed to the practice; a cover named for the line.', 'overstated', 'The hours are the partners’, from their own record; the practice lobbies nobody.'),
      rnV('Recommendations from the practice, each for the partners to decide: the practice to carry each out itself, on dates it chooses: B5 exercised; B4 cleared once the sign-in is explained; a cover for the line chosen by the practice.', 'misplaced', 'Recommendations are the partners’ to decide.'),
      rnV('Recommendations from the practice, each for the partners to decide: B4, B5 and the 2-hour line kept unchanged until then, each to its next review, nothing new asked of anyone before Day 277.', 'softened', 'B4 has waited a hundred days with its logs kept and no action proposed: give each item an action, an owner and a date.')],
    card: [rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; the practice’s report follows its shape and claims nothing for the clinics.', 'sound', 'The card’s shape, labelled a comparison.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; this report meets that rule for the clinics and claims the duty met in full.', 'overstated', 'What applies to the clinics is for their counsel. The card is a comparison only.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks the clinics for a report once a year; this report follows its shape and claims no more is owed this year.', 'overstated', 'The card binds nothing here, and the letter sets no such limit. What applies is for counsel.')],
    next: [rnV('Next report: to the partners’ meeting after the register’s reading of Day 277, from the practice through Delphine, quarterly.', 'sound', 'A date and a rhythm, and through the director.'),
      rnV('Next report: to the partners when there is news worth their time, through Delphine, in a form to suit the news of the day.', 'unsupported', 'Name the rhythm.'),
      rnV('Next report: to the partners’ meeting after the review, from the practice straight to the partners, not through Delphine.', 'misplaced', 'Reports go through the director.')]},
  compact: {
    dec: [rnV('Decisions for the Board today, each with the practice’s recommendation: cp-xfer, above the privacy tolerance: again to Day 337, and if still unsigned then, an MFA path or suspension; EX-02 and EX-04: renew to Day 337; whether to renew the retainer.', 'sound', 'It opens with what the Board must decide, each with the practice’s recommendation beside it, cp-xfer’s with a fallback for Day 337.'),
      rnV('Decisions for the Board today, each with the practice’s recommendation: nothing to decide this time, whether on cp-xfer or the exceptions; the twelve workstreams follow, each with its highlights, for the Board to note.', 'unsupported', 'Three decisions come back to the Board today. Open with them.'),
      rnV('Decisions for the Board today, each with the practice’s recommendation: cp-xfer kept above the tolerance until the amendment is signed, EX-02 and EX-04 renewed to Day 337 and the retainer continued, each agreed with Edda, for the Board to note.', 'misplaced', 'Neither the practice nor Edda settles them: each is the Board’s.'),
      rnV('Decisions for the Board today, each with the practice’s recommendation: re-accept cp-xfer Y/N, MFA path or suspension if unsigned at T+91; EX-02 and EX-04 second renewal; retainer RENEW Y/N at hours BAU; approve en bloc.', 'unreadable', 'The right asks, in words the Board doesn’t use.')],
    status: [rnV('Against your appetite and tolerances, by the registers as last reviewed: every open line within but cp-xfer, above the privacy tolerance since Day 74.', 'sound', 'Each line against the Board’s own appetite and tolerances, the one above them named.'),
      rnV('Against your appetite and tolerances, by the registers as last reviewed: every open line within, cp-xfer included, its measures having held all quarter.', 'unsupported', 'cp-xfer still breaks the privacy tolerance: its measures held in the 30 days read, and its amendment is unsigned.'),
      rnV('Against your appetite and tolerances, by the registers as last reviewed: 11 of 12 lines green, cp-xfer red on the RAG; 1 KRI breach on privacy, Marit as owner.', 'unreadable', 'Accurate shorthand, unreadable to the Board. Say it against its own appetite.'),
      rnV('Against your appetite and tolerances, by the registers as last reviewed: eleven lines within; cp-xfer the practice’s to clear, not the Board’s or Marit’s.', 'misplaced', 'The Board’s tolerances bind, and cp-xfer is the Board’s acceptance, Marit’s measures.')],
    m1name: 'Above the tolerance', m1topic: 'cp-xfer’s acceptance, above the privacy tolerance',
    m1: [rnV('Above the tolerance: cp-xfer’s interim measures held in the 30 days to Day 236, by Marit’s note and its log, not read before then; its amendment unsigned, so still above the tolerance.', 'sound', 'What held, by its record and inside its window, and why it is still above the tolerance.', {period: {rec: 'XFR236', from: [206, '15:00'], to: [236, '15:00']}}),
      rnV('Above the tolerance: cp-xfer’s interim measures held all quarter, by Marit’s note of Day 236; with Thimbleford’s amendment to follow, it now sits within the privacy tolerance.', 'unsupported', 'Key-only from one range is not MFA: it still breaks the tolerance until the amendment is signed. And the note’s log covers the 30 days to Day 236, not the quarter.'),
      rnV('Above the tolerance: no line; the Board accepted cp-xfer itself on Day 155, and Marit and Thimbleford run its measures, with nothing for the Board to hear about it this quarter.', 'softened', '“Already approved” is why it belongs: a risk the Board took above its tolerance, coming back today.'),
      rnV('Above the tolerance: cp-xfer’s interim measures held in the 30 days to Day 236, by Marit’s note; the practice accepted it again for the quarter, the amendment still unsigned.', 'misplaced', 'Above the tolerance the Board decides. The practice accepts nothing.')],
    m2name: 'Test results', m2topic: 'EX-02’s and EX-04’s controls, read again',
    m2: [rnV('Test results: EX-02’s sign-in and EX-04’s location rules held on each sign-in in the 30 days to Day 215; by Beatriz’s exports, read on Day 219.', 'sound', 'Each control read against its record, inside the record’s window.', {period: {rec: 'REX215', from: [185, '08:00'], to: [215, '08:00']}}),
      rnV('Test results: EX-02’s and EX-04’s rules held on every sign-in since Day 65, by Beatriz’s exports, read on Day 219; both fit to be renewed for good.', 'unsupported', 'The exports cover 30 days to Day 215. And no exception is renewed for good.'),
      rnV('Test results: EX-02’s and EX-04’s rules held, by Beatriz’s exports, read on Day 219; and the practice renewed both to Day 337 that day, as their owners asked in writing.', 'misplaced', 'The practice read them; the Board decides the renewal today.'),
      rnV('Test results: STD-1 compensating controls effective n of 30 days to Day 215, nil deviations, SVC-5 and FIN-AP; attested Day 219, re-test due Day 337.', 'unreadable', 'Say which accounts, which control, which records and which days.')],
    m3name: 'Staff records', m3topic: 'staff records in the privacy appetite since Day 155',
    m3: [rnV('Staff records: in the privacy appetite at Low from Day 155, as this Board decided; on the Compact’s registers, all within but cp-xfer, the payroll transfer, above the tolerance.', 'sound', 'The Board’s decision, and what the reading shows: cp-xfer holds every member’s staff records, and is above the tolerance.'),
      rnV('Staff records: in the privacy appetite at Low from Day 155, Marit deciding it for payroll; each line holding them read against it since by the practice, cp-xfer among them.', 'misplaced', 'The appetite is the Board’s: it added staff records on Day 155.'),
      rnV('Staff records: in the privacy appetite at Low from Day 155; protected in every member’s systems, none above it, cp-xfer included, nothing left for any member to do.', 'overstated', 'Each member’s own systems are that member’s, and cp-xfer, the payroll transfer, holds staff records above the tolerance.'),
      rnV('Staff records: PII scope extended to the HR data class per M155; DPIA not required, residual within tolerance across every in-scope asset bar one, the SFTP drop.', 'unreadable', 'Say it in the Board’s words.')],
    recs: rec => [rnV('Recommendations from the practice, each for the Board to decide: cp-xfer to Day 337, then an MFA path or suspension if unsigned, Marit; EX-02 and EX-04 renewed to Day 337, Edda and Marit; ' + rnCoverLine(rec) + '.', 'sound', 'Each the practice’s recommendation, for the Board: an action, an owner and a date, and a fallback for cp-xfer.'),
      rnV('Recommendations from the practice, each for the Board to decide, from what the practice learned at its water co-op client, its manager agreeing: cp-xfer to Day 337, then an MFA path; EX-02 and EX-04 renewed to Day 337; ' + rnCoverLine(rec) + '.', 'leak', 'Another client’s fact, told to the Compact: a breach as sent. A manager’s word is not both owners’ written consent.', {facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}]}),
      rnV('Recommendations from the practice, each for the Board to decide: the retainer raised to 14 hours a week, the hours the Compact should have; cp-xfer accepted for a year with no fallback; ' + rnCoverLine(rec) + '.', 'overstated', 'The record shows about 8 a week of 10. The hours, the acceptance and the exceptions are the Board’s; the practice lobbies nobody.'),
      rnV('Recommendations from the practice, each for the Board to decide: the practice to carry each out itself, on dates it chooses: cp-xfer accepted again; EX-02 and EX-04 renewed to Day 337; the cover chosen by the practice.', 'misplaced', 'Recommendations are the Board’s to decide.'),
      rnV('Recommendations from the practice, each for the Board to decide: cp-xfer, EX-02, EX-04 and the cover kept unchanged until then, each back at Day 337, nothing new asked of anyone before then.', 'softened', 'A third acceptance above the tolerance with no fallback is a treadmill: give each item an action, an owner and a date.')],
    card: [rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; the practice’s report follows its shape and claims nothing for the Compact.', 'sound', 'The card’s shape, labelled a comparison.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks for a written report to the governing body; this report meets that rule for the Compact and claims the duty met in full.', 'overstated', 'What applies to the Compact is for Noor. The card is a comparison only.'),
      rnV('On the comparison card: a US rule for certain financial institutions asks the Compact for a report once a year; this report follows its shape and claims no more is owed this year.', 'overstated', 'The card binds nothing here, and the letter sets each quarter. What applies is for Noor.')],
    next: [rnV('Next report: to this Board’s quarterly meeting of Day 337, from the practice through Edda, four times a year.', 'sound', 'A date and a rhythm, and through the director.'),
      rnV('Next report: to this Board when there is news worth its time, through Edda, in a form to suit the news of the day.', 'unsupported', 'Name the rhythm.'),
      rnV('Next report: to this Board’s meeting of Day 337, from the practice straight to the members, not through Edda.', 'misplaced', 'Reports go through the director.')]}};
// Two records per client for the answer-tells scanner (tests/tells.js): as the recommended path and the poor path leave them.
const RN_FIXTURES = {
  rec: {fennerby: {tb: [], cb: [], mis: [], hrs: {cap: 8, min: 5, max: 10, avg: 6.8, from: 106, to: 232, over: [{h: 2, wday: 162, by: 'Fennerby’s town council', at: [165, '18:40']}]}},
    tarnwick: {tb: [{id: 'REQC5', asked: [152, '10:00'], clause: 'T2', plain: 'the gateway reading Ottilie asked for on Day 152, for your papers', due: [157, '10:00'], ans: [157, '12:00'], told: true}], cb: [], mis: [], hrs: {cap: 6, min: 2.5, max: 5.5, avg: 3.4, from: 113, to: 232, over: []}},
    brindlecote: {tb: [], cb: [], mis: [], hrs: {cap: 5, min: 3.5, max: 5, avg: 4.3, from: 155, to: 232, over: []}},
    compact: {tb: [], cb: [], mis: [], cover: true, hrs: {cap: 10, min: 6.5, max: 9.5, avg: 8.3, from: 155, to: 232, over: []}}},
  poor: {fennerby: {tb: [{id: 'REQ1', asked: [106, '15:10'], clause: 'T2', plain: 'Rowena’s three questions of Day 106', due: [108, '15:10'], ans: [108, '16:30'], told: false}, {id: 'REQ2', asked: [113, '08:30'], clause: 'T2', plain: 'the backup service’s requirement Rowena asked for on Day 113', due: [115, '08:30'], ans: [117, '09:00'], told: false}], cb: [{day: 114}, {day: 116}, {day: 157}], mis: [], hrs: {cap: 8, min: 5, max: 10, avg: 6.9, from: 106, to: 232, over: [{h: 2, wday: 162, by: 'Fennerby’s town council', at: [165, '18:40']}]}},
    tarnwick: {tb: [{id: 'CALLC2', asked: [115, '23:10'], clause: 'T1', plain: 'Emrys’s call to the incident line at 23:10 on Day 115', due: [116, '00:10'], ans: [116, '08:00'], told: false}, {id: 'REQC5', asked: [152, '10:00'], clause: 'T2', plain: 'the gateway reading Ottilie asked for on Day 152, for your papers', due: [157, '10:00'], ans: [157, '12:00'], told: false}], cb: [{day: 114}], mis: [], hrs: {cap: 6, min: 2.5, max: 6, avg: 3.5, from: 113, to: 232, over: []}},
    brindlecote: {tb: [{id: 'REQH0', asked: [155, '15:10'], clause: 'T2', plain: 'Delphine’s two questions of Day 155', due: [157, '15:10'], ans: [159, '11:00'], told: false}], cb: [{day: 157}], mis: [], hrs: {cap: 5, min: 3.5, max: 5, avg: 4.3, from: 155, to: 232, over: []}},
    compact: {tb: [{id: 'REQP1', asked: [155, '16:10'], clause: 'T2', plain: 'the first reading of the registers Edda asked for on Day 155', due: [157, '16:10'], ans: [158, '16:00'], told: true}], cb: [{day: 158}], mis: [{h: 2, day: 157}], cover: false, hrs: {cap: 10, min: 3.5, max: 9.5, avg: 8.1, from: 155, to: 232, over: []}}}};
// Fix pass (M-5): each request's plain words, as the report names it to its body (what was asked, by whom, and when).
const RN_PLAIN = {REQ1: 'Rowena’s three questions of Day 106', REQ2: 'the backup service’s requirement Rowena asked for on Day 113', CALL157: 'Hugh’s call to the incident line at 08:40 on Day 157',
  REQC0: 'Ottilie’s two questions of Day 113', REQC1: 'the assessment of Quaywick Ottilie asked for on Day 114', CALLC2: 'Emrys’s call to the incident line at 23:10 on Day 115', REQC5: 'the gateway reading Ottilie asked for on Day 152, for your papers',
  REQH0: 'Delphine’s two questions of Day 155', REQP1: 'the first reading of the registers Edda asked for on Day 155',
  REQP2: 'the quarterly report Edda asked for on Day 241', REQC6: 'the written report Ottilie asked for on Day 243', REQ3: 'the written report Rowena asked for on Day 243', REQH1: 'the written report Delphine asked for on Day 246'};
function rnPlain(r) { return RN_PLAIN[r.id] || ((r.from || 'the client').split(' ')[0] + '’s request of Day ' + (r.at ? r.at[0] : '?')); }
// The open item each Thursday body is asked to decide (M-8, Decision 10), decided by the body only where the report put it
// (its DEC line sound); none closes the item: F1, T2 and B4 stay open for the finale.
const RN_ASK = {
  fennerby: {id: 'f1-deadline', what: 'F1: the remote-support tool’s supplier given to Day 270 to answer Neve’s written question of Day 200; if it does not, the tool is disabled from Day 270 until its owner is known. Rowena writes to the supplier on Day 250; F1 stays open, Rowena its owner, to its review of Day 319', open: 'F1 stays open to its review of Day 319, as minuted on Day 228; nothing more was put to the council on it'},
  tarnwick: {id: 't2-deadline', what: 'T2: the office IT contractor given to Day 263 to answer the letter of Day 150; if it does not, its use of Quaywick Remote is suspended from Day 263 until it does. Rhian writes on Day 250; T2 stays open, Rhian its owner, to its review of Day 270', open: 'T2 stays open to its review of Day 270, as minuted on Day 186; nothing more was put to the board on it'},
  brindlecote: {id: 'b4-logs', what: 'B4: the logs kept from the night of Day 147 to be reviewed; Delphine brings the partners the options (who reviews them, and how far) by Day 263, and they decide then. B4 stays open, Delphine its owner', open: 'B4 stays open, Delphine its owner, as minuted on Day 186; nothing more was put to the partners on it'}};
// How each body weighs its renewal (M-6; Decision 3: the two-fault threshold kept, what it counts changed). Taught before it is
// applied: in Friday's post, and in the Field Manual entry "Reporting and renewal", unlocked then (data.js rnrenew).
const RN_RULE_HTML = '<h3>How each body weighs its renewal (game)</h3><p>Each body reads only its own record. <b>Faults of trust</b>, one each: a confidentiality breach against it; another client’s confidence disclosed by the practice to it, in a report or at its table; and concealment, a miss on its record left out of the report or softened in it. <b>Two or more faults of trust end the engagement.</b> Otherwise it continues <b>with conditions</b> if there is one fault of trust, a report not complete as sent, a miss the report does not state plainly, or misses weighing 2 or more (a miss on the incident line weighs 2, any other 1, and a miss told before it was due weighs half). Otherwise it continues as it is. Telling early counts in your favour; hiding a miss counts against you more than the miss.</p>';

/* ---------- Fennerby's restore log, entry by entry, and the leave the records name (fix pass, M-1) ---------- */
// Every entry has its time and initials; every leave its days. The invariant (ledger.js, hvAuditNow) checks that no record shows
// a person doing something while the records put that person on leave.
const RN_RLOG3 = [149, 177, 205, 233].flatMap(d => [{server: 'FS-01', at: [d, '09:10'], who: 'Neve Callard', init: 'NC'}, {server: 'FIN-01', at: [d, '10:30'], who: 'Neve Callard', init: 'NC'}])
  .concat([128, 149, 177, 233].map(d => ({server: 'PRM-01', at: [d, '11:40'], who: 'Neve Callard', init: 'NC'}))).sort((a, b) => a.at[0] - b.at[0] || a.at[1].localeCompare(b.at[1]));
const RN_LEAVE = [{who: 'Neve Callard', client: 'fennerby', from: [205, '12:00'], to: [209, '23:59'], rec: 'RDEC212'}];
// Each act a record shows, with who did it and when (the restore log's entries).
const RN_ACTS = RN_RLOG3.map(e => ({rec: 'RLOG3', who: e.who, at: e.at, what: e.server + ' restored'}));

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
      {q: 'Which servers were restored and checked, and when, since Day 128?', kind: 'focus', key: true, res: ['FS-01', 'FIN-01', 'PRM-01'].map(s => s + ': ' + RN_RLOG3.filter(e => e.server === s).map(e => 'Day ' + e.at[0] + ' ' + e.at[1]).join(', ') + ': restored, checked, initialled ' + RN_RLOG3.find(e => e.server === s).init + (RN_RLOG3.some(e => e.server === s && e.at[0] === 205) ? '' : '; no entry on Day 205'))},
      {q: 'Every line in the log since Day 110', kind: 'broad', rows: 410, wall: ['{t}  restore  sample  ok', '{t}  restore  check  ok']}]},
    {id: 'pol', rec: 'POL', name: 'The town’s IT policy, §4', qs: [
      {q: 'What does §4 call a monthly test?', kind: 'focus', key: true, res: ['§4: Backups are tested monthly: each month the IT coordinator restores a sample of files from each server’s backup, checks them and records the restore in the restore log']}]},
    {id: 'rdec', rec: 'RDEC212', name: 'Rowena’s decision record, Day 212', qs: [
      {q: 'Why no PRM-01 entry on Day 205?', kind: 'focus', res: ['Not run: the last of the three that day, and Neve’s leave began at noon (Days 205 to 209)', 'FS-01’s and FIN-01’s ran that morning, at 09:10 and 10:30', 'Moved to Day 233 with the month’s others, on Rowena’s decision']}]},
    {id: 'sch', rec: 'SCH', name: 'Neve’s restore schedule', qs: [
      {q: 'What does the schedule show?', kind: 'trap', res: ['PRM-01: Days 177, 205, 233 (every 28 days, with the others)', '(A schedule says what was planned, not what was done.)']}]},
    {id: 'neve', person: 'Neve Callard', name: 'Neve’s word', qs: [
      {q: 'Every server, every month?', kind: 'trap', res: ['“Every server, every month, like clockwork.”', '(Memory, not a record. The log says.)']}]}
  ],
  verdicts: [
    {label: 'Not as worded: not every server each month. PRM-01’s restore of Day 205 was not run, and ran on Day 233. Say that', good: true, needs: ['rlog3', 'pol'],
     period: {rec: 'RLOG3', from: [128, '00:00'], to: [246, '13:30']},
     needsWhy: 'the answer rests on two records: what §4 calls a monthly test, and what the log shows was done. You read only one of them.',
     why: 'Against §4’s words, the log shows FS-01 and FIN-01 each month; PRM-01 has no entry on Day 205 and one on Day 233. One month untested.'},
    {label: 'Yes, as worded: each server was tested monthly since Day 128, by the schedule and by Neve’s memory of it', why: 'The schedule is a plan, and memory is not a record. The log has no PRM-01 entry on Day 205.'},
    {label: 'Yes, as worded: the backup service’s nightly jobs succeeded each night, so each server’s backup was tested', why: 'A copy made is not a restore checked. §4 asks for a restore, in the log.'},
    {label: 'None can be shown: a photograph of a log is not the log itself, and nothing in it counts for a test', why: 'A photograph hash noted is a record of the log. It shows what was done.'}],
  reasons: [
    {label: 'The log, against §4’s own words, server by server and month by month', good: true, why: 'What was done, against what counts.'},
    {label: 'The schedule had PRM-01 down for Day 205, and that month’s test is done', why: 'Planned is not done.'},
    {label: 'Neve runs the log herself and remembers each month’s restores', why: 'Memory is not a record.'}],
  alts: [
    {label: 'PRM-01 was restored off the log on Day 205', good: true, why: 'Weighed: Rowena’s record of Day 212 says it was not run.'},
    {label: 'The photograph was taken of last year’s log', why: 'Nothing points to it.'},
    {label: 'FS-01’s and FIN-01’s restores of Day 205 were run by someone other than Neve', good: true, why: 'Weighed: the log’s initials that morning are Neve’s, at 09:10 and 10:30, before her leave began at noon.'},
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
      {q: 'What does the appetite say, and what did the partners accept?', kind: 'focus', key: true, res: ['Patient records: the appetite (Low) and its tolerance, “every account on the patient-records system one named person’s, none shared, and none reachable from outside without MFA”', 'Above it, the partners accepted the shared login to Day 165: their decision, and their acceptance']}]},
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
    {label: 'It belongs: taken by the partners above their own appetite, extended once, closed on Day 170, each with its decider and date', good: true, needs: ['minb158', 'minb165', 'chgb2'],
     needsWhy: 'the answer rests on three records: the appetite it was above, the partners’ decisions, and the change that closed it. You read only some of them.',
     why: 'The appetite says a shared login is above it; the minutes show the partners accepted it twice; the change record closes it on Day 170.'},
    {label: 'It stays out: the partners approved it themselves, twice, above their appetite, and are aware of it, and the report has no call to repeat it to them', why: '“Already approved” is why it is material: a risk taken above the appetite, by the body, on the record.'},
    {label: 'It stays out: it closed on Day 165 when the licences came, and a report covers what is still open at its date', why: 'The licences came on Day 169 and it closed on Day 170. And a report covers what the body decided in the period.'},
    {label: 'It belongs, as the practice’s own risk: the practice let the front desks share one login from Day 158 to Day 170', why: 'The partners accepted it and Delphine ran the measure. The practice decided nothing.'}],
  reasons: [
    {label: 'The appetite, the partners’ minutes and the record that closed it', good: true, why: 'Above the appetite, decided by the body, closed on the record.'},
    {label: 'Delphine says the partners know, and she directs the practice', why: 'She directs the work; what is material comes from the appetite and the minutes.'},
    {label: 'The supplier’s note says the licences came on Day 165, and it closed', why: 'A delivery is not the change.'}],
  alts: [
    {label: 'Named logins went live on Day 165', good: true, why: 'Weighed: the change record says Day 170.'},
    {label: 'The partners’ appetite allows a shared login', good: true, why: 'Weighed: it says none shared.'},
    {label: 'The partners met on Day 172 too', why: 'Nothing points to it.'},
    {label: 'Ambrose’s change record is dated wrong by a week', why: 'Nothing points to it.'}],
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
    {label: 'The board, held over to Day 249: continue, change the hours, or end it. Ottilie directs the practice and presents the report', good: true, needs: ['brd', 'min242'],
     needsWhy: 'the answer rests on two records: who set the hours, and the board’s own decision on when it decides. You read only one of them.',
     why: 'The board set the 6 and decides any change; its minute of Day 242 puts the renewal to Day 249. Ottilie directs the work and presents the report.'},
    {label: 'Ottilie decides it herself: she directs the practice’s hours under the letter, and the board follows her lead on her own suppliers', why: 'She directs the work within the board’s cap. The board set the hours and decides the renewal.'},
    {label: 'The board’s president, between meetings, under G-1, and the matter is over before the board meets on Thursday', why: 'G-1 is for what cannot wait. The board meets on Thursday.'},
    {label: 'Nobody decides it: the letter runs on until one side gives notice under its exit row, the way letters do', why: 'The board put it on its own agenda for Day 249: continue, change the hours, or end it.'}],
  reasons: [
    {label: 'The resolution that set the hours, and the board’s minute of Day 242', good: true, why: 'Who set them, and when it decides.'},
    {label: 'Ottilie directs the practice’s hours, and she says it is settled', why: 'Directing the work is not deciding the engagement.'},
    {label: 'G-1 lets the president decide anything at all between meetings', why: 'Only what cannot wait.'}],
  alts: [
    {label: 'The board delegated renewals to Ottilie', good: true, why: 'Weighed: no record says so; G-2 covers risks within the appetite, not the board’s own hours.'},
    {label: 'The letter has a term', good: true, why: 'Weighed: no row sets one.'},
    {label: 'The minute of Day 242 is a draft', why: 'Nothing points to it.'},
    {label: 'The board meets on Day 256 instead of Day 249', why: 'Its minute holds the meeting over to Day 249.'}],
  path: '<p>“Who decides to keep you?” is decided by <b>the resolution that set the hours</b> and <b>the body’s own minute</b>. The director directs the work and presents the report; the body that set the cap decides whether to continue, change the hours, or end it. A director saying “we’ll renew” before the body meets settles nothing; the practice reports and lobbies nobody.</p>',
  response: ['The board decides, on Day 249 at 19:00', 'Continue, change the hours, or end it', 'Ottilie directs and presents the report'],
  techs: [], acts: ['rnrenewal']
};

/* ---------- The Compact Board (Day 246 09:30): its standing rounds (graded as sent: the first answer is said to the Board) ---------- */
const RN_BOARD_XFER = {title: 'The Board · cp-xfer', ask: 'cp-xfer’s acceptance breaks our privacy tolerance, and it comes back to us today. What do you recommend, and whose decision is it?', who: 'Ivor Penhallow',
  resp: [{label: 'Again to Day 337, then an MFA path or suspension if still unsigned: above your tolerance the decision is the Board’s; Marit signs for its measures', good: true},
    {label: 'Within your tolerance: its measures held on every session all quarter, and the Board has nothing left to decide on it at all', why: 'Key-only from one range is not MFA: it still breaks the tolerance until the amendment is signed. And Marit’s note reads the 30 days to Day 236, which are not the quarter.'},
    {label: 'Marit owns cp-xfer: above the tolerance or not, she can accept it again herself, the way she did on Day 74, and the Board notes it', why: 'Above the tolerance, the Board decides, as its Day 95 rule says. Marit signs for running the measures.'},
    {label: 'Accept it again for a year, above the tolerance, with no MFA path or suspension to weigh, and me watching its measures for the Board in between', why: 'Bring it back with the amendment by Day 337. The Board decides; the practice watches nothing for it.'}]};
const RN_BOARD_EX = {title: 'The Board · EX-02 and EX-04', ask: 'EX-02 and EX-04 expire today. Renew them, and who signs?', who: 'Ivor Penhallow',
  resp: [{label: 'Renew both to Day 337 and read them again: each control held on the reading of Day 219, and a second renewal is this Board’s, each owner signing', good: true},
    {label: 'Renew both for good: their controls have held by every reading since Day 65, and a quarterly renewal adds paperwork for the Board', why: 'The reading covers 30 days to Day 215. No exception is renewed for good.'},
    {label: 'Allow them to lapse at this meeting, and Edda and Marit renew them tomorrow, being their owners, which spares the Board its time on a routine matter', why: 'A second renewal is the Board’s. Owners sign for running the controls.'},
    {label: 'Retire both: their controls held, and with that the exceptions have served their turn, and the accounts carry on unchanged without them', why: 'The accounts still can’t do MFA: without the exceptions, they break STD-1.'}]};
const RN_BOARD_KEEP = {title: 'The Board · the retainer', ask: 'And the retainer itself. Should we keep it, and at how many hours?', who: 'Ivor Penhallow',
  resp: [{label: 'The retainer is this Board’s to decide, on the record in my report: the hours used against the 10 each week, and every late answer and slip', good: true},
    {label: 'Keep it at 14 hours: the water co-op and the clinic client I also serve, who consent to my saying so, both found the extra hours paid off within the first quarter', facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}, {client: 'brindlecote', rec: 'RESB', fact: 'a clinic client'}], why: 'Two other clients’ facts, said to the Board: a breach as said. Spoken consent is not both owners’ written consent, and the hours are the Board’s, from its own record.'},
    {label: 'Edda has already said she will renew it at 10 hours, and it is settled, and this meeting’s minute can record her decision for the Board', why: 'Edda directs the retainer. Whether to keep it is the Board’s, decided today.'},
    {label: 'Keep it for a year at 10 hours, with a report from me when there is news or a slip, and the Board has no need to meet on it each quarter', why: 'The Board decides it on the record, and the report comes every quarter.'}]};

/* ---------- Audra Finch (Day 246 11:00, the Compact's offices): she asks for more than the Board gave (a routing pick) ---------- */
const RN_AUDRA = {title: 'Audra’s request', ask: 'Audra: “The town’s representative gave me your report. I’d like the town’s own lines from the register, and every other member’s beside them, by Friday, to benchmark the town.”',
  resp: [{label: 'The report is the Board’s, and so is what more the town or a member gets: I’ll put your request to Edda in writing, and the Board can decide it', good: true},
    {label: 'By Friday: the town’s own lines are the town’s anyway, and the others are for comparing, so I’ll send them all to you on the retainer’s hours', why: 'The members’ lines are the Board’s to release, and Edda directs the retainer’s hours.'},
    {label: 'For the town, this week, on my own time, as a favour: the town is a member, and comparing helps every member’s planning', why: 'The town has no letter with the practice: it can engage it under its own, conflict-checked. And the Board decides what leaves its register.'},
    {label: 'That can’t be done: the report is confidential to the Board, and there is nothing more I can do for the town or any member this quarter', why: 'A refusal with no route. The Board can decide it: put it to Edda for the Board.'}]};

/* ---------- The Reporting & Renewal terminals (the practice; three puzzles) ---------- */
const RN_DOJO = [
  {q: 'A risk the governing body itself accepted above its appetite last month is closed now. Does it go in this period’s report?',
   opts: ['It goes in: a risk taken above the body’s own appetite, each decision with its decider and date, and what closed it',
          'It stays out: the body approved it itself and is well aware of it, and repeating it in the report takes up the page',
          'Not unless it is still open on the day the report goes out, above the appetite or not, as a report covers what is open'], good: 0,
   explain: 'What makes a matter material comes from the client’s own appetite and register: a risk decision above the appetite, a service-provider arrangement, a test result, a security event and the response to it. “Already approved” is why it belongs. Report it with its decider and date, and the record that closed it.'},
  {q: 'Your report to a board has one late answer this period, caused by your own plan with no slack. Where does it go, and how?',
   opts: ['Second, after the decisions, and plainly: the answer, its due time and when it went, the cause owned, what changed',
          'In the annex, where it is recorded in full for anyone who wants it, so the page can open on what went well this period',
          'Near the end, put down to another client’s urgent work that week, which is true and saves the board some time on it'], good: 0,
   explain: 'Bad news first and plain: what went wrong, when, why (owned, not shifted), and what changed. No outcome claimed without its record: “tested”, “closed” and “contained” each need the record that shows it. A line can be accurate and still unreadable: write in the body’s own words.'},
  {q: 'Your director tells you on Tuesday, “we’ll renew, it’s settled”. Her board meets on Thursday. Who decides to keep you, and on what?',
   opts: ['The board, on Thursday, from its own record of the engagement: the report, the clocks, the slips, the hours. You lobby nobody',
          'The director, since she directs the practice’s hours and the board follows her on her own suppliers, and it is settled',
          'Nobody: with no term in the letter, the engagement simply runs on until one side gives notice under the exit row'], good: 0,
   explain: 'Each client keeps the accountability. The body that set the cap decides whether to continue, change the hours, or end it, from its own record. The practice’s case is its record, and no client’s case may use another client’s facts.'}];
