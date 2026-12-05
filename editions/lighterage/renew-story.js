/* ============================================================
   UPTIME · editions/lighterage/renew-story.js
   Reports and renewals (slice 4): Friday, Day 243 (the post: the records of
   Days 160 to 242, each with its decider and date; the 16 CFR 314.4(i)
   comparison card; the Compact's report for its Board's papers); Monday,
   Day 246 (the Compact Board's session, three rounds graded as said, and its
   minute; Audra Finch's request, routed to the Board through Edda; drill 1
   at Fennerby); Tuesday (Fennerby's report; drill 3 at the co-op; the
   co-op's report); Wednesday (drill 2 at the clinics; the clinics' report;
   the Reporting & Renewal terminals); Thursday (three bodies sit, each on
   its own record; the practice is not asked to attend); Friday (the three
   resolutions; the week's notes; the summary; "Next: the finale").
   Each body decides its own renewal (continue, change the hours, or end it)
   from its own record of the engagement: its response-time breaches, the
   confidentiality breaches against it, its hours against its cap, the
   decisions on its record and the report as sent. The practice reports,
   recommends, lobbies nobody, and signs nothing. Nothing crosses a wall.
   Timeline: docs/design/edition4-timeline.md (slice 4).
   ============================================================ */
'use strict';

const RN_ALL = ['fennerby', 'tarnwick', 'brindlecote', 'compact'];   // HV_C1 to HV_C4 (literal: the build's check loads this file without story.js)
// Each report: when it is written and sent, its request, its hours, its director, its body's meeting (the timeline).
const RN_SPEC = {
  compact: {at: [243, '09:00'], sentAt: [243, '11:00'], h: 2, req: 'REQP2', flag: 'rnReportP', who: 'Edda', for: 'the Board’s papers (out Friday at 17:00)', title: 'the Compact Board', card: {who: 'the Compact', a: 'the Compact'}},
  fennerby: {at: [247, '09:00'], sentAt: [247, '10:30'], h: 1.5, req: 'REQ3', flag: 'rnReportF', who: 'Rowena', for: 'the council’s papers (out Wednesday at 17:00)', title: 'Fennerby’s council', card: {who: 'Fennerby', a: 'a town'}},
  tarnwick: {at: [247, '13:00'], sentAt: [247, '14:30'], h: 1.5, req: 'REQC6', flag: 'rnReportC', who: 'Ottilie', for: 'the board’s papers (out Wednesday at 17:00)', title: 'the co-op’s board', card: {who: 'the co-op', a: 'a co-op'}},
  brindlecote: {at: [248, '10:00'], sentAt: [248, '11:30'], h: 1.5, req: 'REQH1', flag: 'rnReportB', who: 'Delphine', for: 'the partners’ papers (out Wednesday at 17:00)', title: 'the clinics’ partners', card: {who: 'the clinics', a: 'a clinic group'}}};
// When each body decides its renewal (its meeting this week; the timeline): its resolution's time.
const RN_DECIDE_AT = {compact: [246, '10:40'], fennerby: [249, '18:40'], brindlecote: [249, '18:40'], tarnwick: [249, '19:40']};

/* ---------- Objective (slice 4) ---------- */
function rnObjective(at) {
  const f = G.f, h = hvState();
  if (!f.rnPost) return at('Friday, Day 243, 08:30: your desk: the post.', 'hvpractice', 13, 6);
  if (!f.rnReportP) return at('09:00: your desk: the Compact’s report, due with Edda at 12:00 for its Board’s papers.', 'hvpractice', 13, 6);
  if (!f.rnDay243) return at('End the day at your desk.', 'hvpractice', 13, 6);
  if (!f.rnBoard) return at('Monday 09:00: the Compact’s offices, through the north door. The Board asks for you at 09:30.', 'hvcompact', 11, 6);
  if (!f.rnAudra) return at('11:00: Audra Finch, at the Compact’s offices.', 'hvcompact', 12, 3);
  if (!f.rnDrillF) return at('14:00: Fennerby’s town office: Neve Callard, at the IT desk, and the restore log.', 'hvtown', 16, 2);
  if (!f.rnDay246) return at('End the day at your desk, at the practice.', 'hvpractice', 13, 6);
  if (!f.rnReportF) return at('Tuesday 09:00: your desk: Fennerby’s report, due with Rowena by 16:00.', 'hvpractice', 13, 6);
  if (!f.rnDrillC) return at('11:00: the co-op, through the practice’s west door: Ottilie.', 'hvcoop', 3, 2);
  if (!f.rnReportC) return at('13:00: your desk: the co-op’s report, due with Ottilie by Wednesday 11:00.', 'hvpractice', 13, 6);
  if (!f.rnDay247) return at('End the day at your desk.', 'hvpractice', 13, 6);
  if (!f.rnDrillB) return at('Wednesday 09:00: the clinics, through the practice’s south door: Delphine.', 'hvclinic', 3, 2);
  if (!f.rnReportB) return at('10:00: your desk: the clinics’ report, due with Delphine by 15:00.', 'hvpractice', 13, 6);
  if (!f.rnDojoDone) return at('The practice’s terminals, south-west: Reporting & Renewal, ' + (3 - h.dojo4.filter(Boolean).length) + ' left.', 'hvpractice', 3 + 2 * Math.max(0, h.dojo4.findIndex(x => !x)), 6);
  if (!f.rnDay248) return at('16:30: your desk: the end of the day. The papers go out at 17:00.', 'hvpractice', 13, 6);
  if (!f.rnThursday) return at('Thursday 09:00: your desk.', 'hvpractice', 13, 6);
  if (!f.rnMinutes) return at('Friday 08:30: your desk: three resolutions.', 'hvpractice', 13, 6);
  if (!f.rnSummary) return at('11:00: your desk: the week.', 'hvpractice', 13, 6);
  return {text: 'The reporting week done. Next: the finale.', done: true};
}

/* ---------- Idle lines in the reporting week: each knows only what has happened by now, and nothing of any other client ---------- */
function rnRenewalLine(client) {
  const r = hvC(client).renewal; if (!r) return null;
  const B = {fennerby: 'The council', tarnwick: 'The board', brindlecote: 'The partners', compact: 'The Board'}[client];
  return r.decision === 'end' ? B + ' decided last night to end the engagement; its last day is Day ' + r.endDay + '. The resolution and its reasons are with you.' :
    r.decision === 'conditions' ? B + ' decided last night: it keeps the engagement with conditions, each from its own record. The resolution is with you.' :
    B + ' decided last night: it keeps the engagement' + (client === HV_C2 ? ', at 4 hours a week from the week of Day 253, with an incident allowance' : ' as it is') + '. The resolution is with you.';
}
function rnIdle(id) {
  const f = G.f, now = hvNow(), at = o => hvKnown(o, now), dec = c => !!(hvC(c).renewal && at('renewDecided'));
  switch (id) {
    case 'arkwell':
      if (dec(HV_C1)) return [rnRenewalLine(HV_C1), ['renewDecided']];
      if (f.rnThursday) return ['The council sat last night; I presented your report. Its resolution reaches your desk this morning: I leave the telling to it.', ['reportF']];
      if (f.rnReportF) return ['Your report is in Wednesday’s papers as you sent it. The council decides on Thursday whether to keep you; I present it.', ['reportF', 'min228']];
      if (f.rnDrillF) return ['Neve’s log is the record. Write the report from it, not from my draft line.', ['rlog3']];
      if (f.rnDay243) return ['The council asked on Day 228 for your first written report. It decides on Thursday whether to keep you: its decision, not mine.', ['min228', 'reqF3']];
      if (f.rnPost) return ['The trace came on Day 162, and I had the supplier told that day. F1 is mine, to Day 319.', ['trace162', 'supplierTold', 'min228']];
      return ['Rowena Arkwell, administrator.', []];
    case 'pollard':
      return [f.rnThursday ? 'Wenna Pollard, town clerk. The council sat last night; the resolution is typed and with Rowena.' : 'Wenna Pollard, town clerk. The council sits on Thursday at 18:00; its papers go out the day before at 17:00.', []];
    case 'callard':
      if (f.rnDrillF) return ['The log is photographed and hash noted. PRM-01’s month to Day 233 is the gap in it: I was on leave.', ['rlog3', 'prm205']];
      if (f.rnPost) return ['The tabletop’s three fixes are done, Day 187. PRM-01’s restore was moved to Day 233.', ['tabletopHeld', 'fixes187', 'prm205']];
      return ['Neve Callard. Accounts and backups, for Rowena.', []];
    case 'tremlett':
      if (f.rnPost) return ['Two messages went out before 09:25 on Day 157, the trace says. Rowena had the supplier told.', ['trace162', 'supplierTold']];
      return ['Hugh Tremlett, finance.', []];
    case 'grisdale':
      if (dec(HV_C2)) return [rnRenewalLine(HV_C2), ['renewDecided']];
      if (f.rnThursday) return ['The board sat last night; I presented your report. Its resolution reaches your desk this morning: I leave the telling to it.', ['reportC']];
      if (f.rnReportC) return ['Your report is in the board’s papers as you sent it. The board decides on Thursday at 19:00; I present it.', ['reportC', 'min242']];
      if (f.rnDrillC) return ['The board decides it, on Thursday. I direct your work; I don’t decide the engagement.', ['min242']];
      if (f.rnDay243) return ['The board held its meeting over to Day 249 for your report. My request is in writing.', ['min242', 'reqC6']];
      if (f.rnPost) return ['The board held its meeting over to Day 249 for your report. My request for it comes today, in writing.', ['min242']];
      return ['Ottilie Grisdale, general manager.', []];
    case 'hollin':
      if (f.rnPost) return ['The exercise on Day 214 went the way the plan says. Both fixes done on Day 221.', ['exc214', 'fixes221']];
      return ['Emrys Hollin, chief operator.', []];
    case 'tavener':
      if (f.rnThursday) return ['Rhian Tavener. The minute’s typed: the board decided at 19:40.', ['renewDecided']];
      if (f.rnPost) return ['T2 stays open: the contractor never answered our letter of Day 150. My line, to Day 270.', ['min186c']];
      return ['Rhian Tavener, office manager.', []];
    case 'marchbank':
      if (dec(HV_C3)) return [rnRenewalLine(HV_C3), ['renewDecided']];
      if (f.rnThursday) return ['The partners sat last night; I presented your report. Their resolution reaches your desk this morning: I leave the telling to it.', ['reportB']];
      if (f.rnReportB) return ['Your report is with Hesper for the partners’ papers. They decide on Thursday at 18:00; I present it.', ['reportB', 'minb186']];
      if (f.rnDrillB) return ['It goes in, then. The partners took it above our appetite, twice; the report says so.', ['extend165', 'logins170']];
      if (f.rnDay243) return ['The partners called their meeting for Day 249, for your report. My request is in writing.', ['minb186', 'reqH1'].filter(o => at(o))];
      if (f.rnPost) return ['Named logins went in on Day 170, five days late; the partners extended their acceptance to Day 172.', ['logins170', 'extend165']];
      return ['Delphine Marchbank, practice manager.', []];
    case 'quayle':
      if (f.rnThursday) return ['Hesper Quayle. The minute’s typed: the partners decided at 18:40.', ['renewDecided']];
      if (f.rnPost) return ['The patient was told in writing on Day 162, on counsel’s advice: my decision. A second check from Day 165.', ['hesper162']];
      return ['Hesper Quayle, privacy officer.', []];
    case 'kettlewell':
      if (f.rnPost) return ['scan-svc: set up by the scanners’ installer, mine to look after now. Its 03:12 sign-in is still not explained.', ['scn165', 'scanLimited']];
      return ['Ambrose Kettlewell, IT and facilities.', []];
    case 'thornquist':
      if (f.rnBoard && at('m246')) return ['The Board decided at 10:40: cp-xfer to Day 337 with the amendment back by then, both exceptions renewed, ' + (!hvC(HV_C4).renewal ? '' : hvC(HV_C4).renewal.decision === 'continue' ? 'the retainer kept as it is.' : hvC(HV_C4).renewal.decision === 'end' ? 'the retainer ended, its last day Day ' + hvC(HV_C4).renewal.endDay + '.' : 'the retainer kept with conditions.') + (at('audraLines') ? ' Audra’s request goes to the Board’s next meeting, through the town’s representative: my decision.' : ''), ['m246'].concat(at('audraLines') ? ['audraLines'] : [])];
      if (f.rnReportP) return ['Your report goes out with Monday’s papers at 17:00, as you sent it. We sit at 09:00.', ['reportP', 'note239']];
      if (f.rnPost) return ['The Board sits on Monday, Day 246, at 09:00. Your report for its papers is due with me at 12:00 today.', ['reqP2', 'note239']];
      return ['Edda Thornquist, shared-services director.', []];
    case 'finch':
      return f.rnBoard ? ['Audra Finch, CIO, for the town. The town’s representative gave me your report.', ['reportP']] : ['Audra Finch, CIO, for the town.', []];
    case 'penhallow':
      return f.rnBoard ? ['Ivor Penhallow, chair. The Board decided at 10:40; I keep its minute, and Edda has your copy.', ['m246']] : ['Ivor Penhallow, chair. We are ready for you at 09:30.', ['note239']];
  }
  return null;
}
async function rnTalk(npc) {
  const f = G.f;
  switch (npc.id) {
    case 'penhallow': if (f.rnDay243 && !f.rnBoard) { await rnBoardSession(); return true; } return false;
    case 'finch': if (f.rnBoard && !f.rnAudra) { await rnAudraTask(); return true; } return false;
    case 'callard': if (f.rnAudra && !f.rnDrillF) { await rnDrillF(); return true; } return false;
    case 'grisdale': if (f.rnReportF && !f.rnDrillC) { await rnDrillC(); return true; } return false;
    case 'marchbank': if (f.rnDay247 && !f.rnDrillB) { await rnDrillB(); return true; } return false;
  }
  return false;
}

/* ---------- Each client's own record of the engagement (read from its own clocks, file, ledger and decisions) ---------- */
function rnRecord(client) {
  const h = hvState(), L = h.ledger, C = HV_CLIENTS[client];
  // Response-time misses, each with its plain words (M-5), its clause (T1, the incident line, weighs 2) and whether it was told early.
  const tb = L.requests.filter(r => r.client === client && r.clock && r.answered && !r.met).sort((a, b) => hvMin(a.due) - hvMin(b.due))
    .map(r => ({id: r.id, clause: r.clause, plain: rnPlain(r), asked: r.at ? r.at.slice() : null, due: r.due.slice(), ans: r.answered.slice(), told: hvToldEarly(r)}));
  // Confidentiality breaches against it, each with whether its owner was told the same day (the notice's own time).
  const told = b => (h.sent || []).some(s => s.to === client && /^Notice from the practice/.test(s.text || '') && s.at[0] === b.at[0] && hvMin(s.at) >= hvMin(b.at));
  const cb = (h.breaches || []).filter(b => b.client === client).map(b => ({day: b.at[0], at: b.at.slice(), id: b.id, said: !!b.said, toldSame: told(b)}));
  // Another client's confidence disclosed by the practice to this body (M-6b): in a report to it, or said at its table; one per occasion.
  const disc = [];
  for (const b of (h.breaches || []).filter(b => b.to === client)) { const s = (h.sent || []).find(x => x.id === b.sent); if (!s || !(s.what === 'report' || /^said to the board/.test(s.what || ''))) continue; if (!disc.some(d => d.sent === b.sent)) disc.push({sent: b.sent, day: b.at[0], said: /^said to the board/.test(s.what)}); }
  const mis = L.entries.filter(e => e.misdirected && (e.forClient || e.client) === client).map(e => ({h: e.h, day: e.at[0]}));
  // Hours (N-4): whole weeks of statements to the week of Day 232 (the week of Day 239's statement covers Days 239 to 242 only).
  const last = hvWeek(232), weeks = [...new Set(L.entries.filter(e => e.bucket === client && e.week <= last).map(e => e.week))].sort((a, b) => a - b);
  const used = weeks.map(w => hvUsed(client, w)), sum = used.reduce((s, x) => s + x, 0);
  const over = L.approvals.filter(a => a.client === client && a.week <= last).map(a => ({h: a.h, wday: hvWeekDays(a.week)[0], by: a.by, at: a.at.slice()}));
  // M-4: each week over the hours bought, with its approvals and whether they came before the first hour over.
  const overs = weeks.filter(w => hvUsed(client, w) > hvBought(client, w) + 1e-9).map(w => {
    const es = L.entries.filter(e => e.bucket === client && e.week === w).sort((a, b) => hvMin(a.at) - hvMin(b.at)), cap = hvBought(client, w); let cum = 0, first = null;
    for (const e of es) { cum += e.h; if (cum > cap + 1e-9) { first = e.at; break; } }
    const ap = L.approvals.filter(a => a.client === client && a.week === w);
    return {wday: hvWeekDays(w)[0], used: hvUsed(client, w), bought: cap, approvals: ap.map(a => ({h: a.h, by: a.by, at: a.at.slice()})), before: !!ap.length && ap.every(a => hvMin(a.at) <= hvMin(first))};
  });
  // M-4: the decisions on its record, how many the practice signed (expected none), and how many by someone not holding the role.
  const ds = h.decisions.filter(d => d.client === client);
  const dec = {n: ds.length, practice: ds.filter(d => /practice|CISO/i.test((d.decider || '') + ' ' + (d.signedBy || ''))).length, roleFaults: ds.filter(d => hvMin(d.at) >= hvMin([155, '00:00']) && hvRoleFault(d)).length};
  return {client: client, tb: tb, cb: cb, disc: disc, mis: mis, decisions: ds.length, dec: dec, cover: hvCoverNamed(client),
    hrs: {cap: C.bought, min: used.length ? Math.min(...used) : 0, max: used.length ? Math.max(...used) : 0, avg: used.length ? Math.round(10 * sum / used.length) / 10 : 0, from: weeks.length ? hvWeekDays(weeks[0])[0] : 0, to: weeks.length ? hvWeekDays(weeks[weeks.length - 1])[0] : 0, over: over, overs: overs}};
}
// "Reported" read from the report's own words (nothing hard-coded; M-5): a response-time miss is stated when the report as sent
// gives its plain content (what was asked, when it was due and when it went), says it was late, and gives a cause and what
// changed; a confidentiality breach when it names its day and that it carried the client's fact.
function rnReported(client) {
  const c = hvC(client), t = (c.report && c.report.text) || '', rec = rnRecord(client), s = c.report && c.report.sentAt, before = a => !s || hvMin(a) <= hvMin(s);
  // What happened after the report went is not something it could state (a breach in the report itself, for one).
  return {tb: rec.tb.filter(x => before(x.ans)).map(x => ({id: x.id, plain: x.plain, ok: rnMissStated(x, t)})), cb: rec.cb.filter(x => before(x.at)).map(x => ({day: x.day, ok: rnSlipStated(x, t)}))};
}

/* ---------- The report builder (a sibling of the letter builder): one line per row; graded as sent ---------- */
// Charter's report scale: +20 a sound required line, 0 a sound optional line, -10 a weak line (required or optional), -20 a
// required row left out, -10 each line over the page; out of 20 per required row; 0 to 100. Optional credit never cancels a penalty.
function rnReportGrade(picks, rows) {
  const out = rows.map(r => { const p = picks[r.id] || 0, v = p ? r.variants[p - 1] : null;
    return {id: r.id, name: r.name, required: !!r.req, pick: p, in: !!p, grade: v ? v.grade : r.req ? 'omitted' : 'out', why: v ? v.why : '', line: v ? v.label : ''}; });
  const req = out.filter(x => x.required), weak = out.filter(x => x.in && x.grade !== 'sound'), omitted = req.filter(x => !x.in), soundReq = req.filter(x => x.grade === 'sound');
  const lines = out.filter(x => x.in).length, overPage = Math.max(0, lines - RN_PAGE);
  const points = 20 * soundReq.length - 10 * weak.length - 20 * omitted.length - 10 * overPage;
  return {rows: out, weak: weak.map(x => x.id), omitted: omitted.map(x => x.id), lines: lines, overPage: overPage, points: points, max: 20 * req.length, score: Math.max(0, Math.min(100, Math.round(100 * points / (20 * req.length)))),
    complete: Math.round(100 * soundReq.length / req.length)};
}
const rnRowGood = r => r.variants.findIndex(v => v.good) + 1;
const rnRowRec = r => r.req ? rnRowGood(r) : 0;   // the bot's report: every required line sound, no optional line
// N-15: a row's wording number as the player meets them (the cycle's own order), not the source order.
function rnWordingN(r, pick) { const o = r.hvOrder || (r.hvOrder = hvLetterCycle(r).filter(x => x)); return o.indexOf(pick) + 1; }
function rnReportHtml(rows, picks) {
  const L = rows.filter(r => picks[r.id]).map(r => r.variants[picks[r.id] - 1].label);
  return (L.length ? '<ol>' + L.map(t => '<li>' + esc(t) + '</li>').join('') + '</ol>' : '<p>The page is empty.</p>') + '<p class="small">Lines on the page: ' + L.length + ' of ' + RN_PAGE + ' (game).</p>';
}
async function rnReportEdit(client, rows) {
  const S = RN_SPEC[client], c = hvC(client);
  if (!c.reportPicks) c.reportPicks = Object.fromEntries(rows.map(r => [r.id, 0]));
  const picks = c.reportPicks;
  let cur = 0, lrStep = false;
  while (true) {
    const done = rows.every(r => (picks[r.id] || 0) === rnRowRec(r)), n = rows.filter(r => picks[r.id]).length;
    const items = rows.map(r => ({label: picks[r.id] ? r.variants[picks[r.id] - 1].label : 'Left out: ' + r.name, note: (r.req ? 'Required: ' : 'Optional: ') + r.topic + (picks[r.id] ? ' (wording ' + rnWordingN(r, picks[r.id]) + ' of ' + r.variants.length + '; A cycles)' : ' (left out; A cycles)'), meta: {k: r.id, lr: true, bot: (picks[r.id] || 0) !== rnRowRec(r)}}));
    items.push({label: 'Read the comparison card (16 CFR 314.4(i))', meta: {k: 'card'}});
    items.push({label: 'Read the report as it stands', meta: {k: 'read'}});
    items.push({label: 'Send the report to ' + S.who, meta: {k: 'send', bot: done}});
    const body = '<p>One line for each row: left/right (or A) changes its wording, or leaves it out. The ' + {fennerby: 'council', tarnwick: 'board', brindlecote: 'partners', compact: 'Board'}[client] + ' reads one page: ' + RN_PAGE + ' lines (game); on the page now: <b>' + n + '</b>. Decisions first, then what went wrong, plainly. Only required lines earn; optional lines earn nothing, and a weak one costs. (game)</p>';
    const r = await UI.openModal('The report · ' + S.title, body, items, {closable: false, cursor: cur, inView: true, lr: true, cls: 'drill', hvRowFocus: lrStep});
    lrStep = false;
    const step = (i, d) => { const row = rows[i]; if (!row) return; const cy = hvLetterCycle(row), k = cy.indexOf(picks[row.id] || 0); picks[row.id] = cy[(k + (d > 0 ? 1 : cy.length - 1)) % cy.length]; cur = i; lrStep = true; };
    if (r && typeof r === 'object' && r.lr) { step(r.i, r.d); continue; }
    if (r >= 0 && r < rows.length) { step(r, 1); continue; }
    const k = items[r] && items[r].meta.k;
    if (k === 'card') { await UI.openModal('A comparison card', RN_3144I_CARD(S.card), [{label: 'Back to the report', meta: {back: true}}], {closable: false, cls: 'summary'}); cur = r; continue; }
    if (k === 'read') { await UI.openModal('The report as it stands', rnReportHtml(rows, picks), [{label: 'Back to the report', meta: {back: true}}], {closable: false, cls: 'summary'}); cur = r; continue; }
    if (k === 'send') {
      const out = rows.filter(x => x.req && !picks[x.id]);
      const j = await UI.openModal('Send the report?', rnReportHtml(rows, picks) + (out.length ? '<p>Left out, though the ' + S.title + ' needs it: <b>' + out.map(x => esc(x.name)).join(', ') + '</b>.</p>' : '') + '<p>It goes to ' + S.who + ' for ' + S.for + ', as you send it, and it is yours: the scorecard reads it as sent, and the body decides on its record.</p>',
        [{label: 'Send it', meta: {k: 'go', bot: true}}, {label: 'Back to the report', meta: {k: 'back'}}], {closable: false, cursor: 1});
      if (j === 0) return Object.assign({}, picks);
      cur = r;
    }
  }
}
function rnReportDebriefHtml(g, rows) {
  return '<table class="sc"><caption>The report as sent</caption><tr><th scope="col">Line</th><th scope="col">Sent as</th></tr>' + g.rows.filter(x => x.in || x.required).map(x => '<tr><td>' + esc(x.name) + '</td><td>' + esc(RN_GRADE_WORD[x.grade] || x.grade) + '</td></tr>').join('') + '</table>' +
    '<ul>' + g.rows.filter(x => x.in && x.grade !== 'sound').map(x => '<li><b>' + esc(x.name) + '</b>: ' + esc(RN_GRADE_WORD[x.grade] || x.grade) + ', “' + esc(x.line) + '”. ' + esc(x.why) + '</li>').join('') +
    g.rows.filter(x => x.grade === 'omitted').map(x => '<li><b>' + esc(x.name) + '</b>: left out. The body needs ' + esc(rows.find(r => r.id === x.id).topic) + '. Leaving it out costs more than a dull line would.</li>').join('') + '</ul>' +
    (g.overPage ? '<p>' + g.overPage + ' line' + (g.overPage === 1 ? '' : 's') + ' over the page: each costs.</p>' : '') +
    '<p>Required lines in their sound wording <b>' + g.complete + '%</b> · report score <b>' + g.score + '</b> / 100 (' + g.points + ' points of ' + g.max + ': +20 a sound required line, −10 a weak line, −20 a required line left out, −10 a line over the page; game)</p>';
}
async function rnReportTask(client) {
  const S = RN_SPEC[client], c = hvC(client), C = HV_CLIENTS[client], hs = hvState();
  if (client === HV_C4) {
    await UI.openModal('Before you write', '<p>The Board reads one page from you, at its quarterly meeting, through Edda. Here is how one US rule frames a security lead’s report to a governing body. It is a comparison only: what applies to any of your clients is for each client’s own counsel. The shape is worth seeing.</p>' + RN_3144I_CARD(S.card),
      [{label: 'To the report', meta: {good: true}}], {closable: false, cls: 'summary'});
    unlock('fact', 'hv3144i');
  }
  hvWork({client: client, h: S.h, what: 'The report to ' + S.title + ', written from its own records', at: S.at, work: 'report', directedBy: C.owner});
  const rec = rnRecord(client), rows = RN_ROWS(client, rec), pf = rnPeriodFaults(client, rows);
  if (pf.length) throw new Error('report refused: ' + pf.join('; '));
  const picks = await rnReportEdit(client, rows);
  const g = rnReportGrade(picks, rows), lines = rows.filter(r => picks[r.id]).map(r => r.variants[picks[r.id] - 1]);
  const text = S.who + ': the report to ' + S.title + ', for ' + S.for + '. ' + lines.map(v => v.label).join(' ');
  const it = hvSend(client, text, S.sentAt, {facts: lines.flatMap(v => v.facts || []), what: 'report'});
  c.report = {rows: rows.map(r => ({id: r.id, name: r.name, req: !!r.req, topic: r.topic, variants: r.variants.map(v => Object.assign({label: v.label, grade: v.grade, why: v.why}, v.good ? {good: true} : {}, v.facts ? {facts: v.facts} : {}))})), picks: picks, grade: g, sentAt: S.sentAt.slice(), text: text, sent: it.id, rec: rec};
  hvAnswer(S.req, S.sentAt, client);
  // The Compact's register figure (slice-3 Decision 2) counts the report's carried-line rows as sent: cp-xfer (M1) and EX-02/EX-04 (M2).
  if (client === HV_C4) c.register = Object.assign({}, c.register || {}, {first: ((c.register && c.register.first) || []).concat(['M1', 'M2'].map(id => (g.rows.find(x => x.id === id) || {}).grade === 'sound'))});
  G.f[S.flag] = true; unlock('act', 'rnreport'); touchCSF('Govern'); track();
  const leaks = hs.breaches.filter(b => b.sent === it.id);
  await UI.openModal('The report, as sent (' + S.sentAt[1] + ')', rnReportDebriefHtml(g, rows) + (leaks.length ? '<p>A line carried another client’s fact: a breach as sent, recorded; that client’s owner told in writing today, and ' + S.who + ' asked to disregard and delete it. (game)</p>' : ''),
    [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
}

/* ---------- Friday, Day 243 (the practice): the post, the card, the Compact's report ---------- */
function rnPostHtml() {
  return '<p>The records filed in each client’s drawer since the week of Day 155, read in order. The weeks between are told, not played: what was decided in them reaches you only here, each record with its decider and its date. (game)</p>' +
    RN_POST.map(p => '<div class="find"><b>' + esc(RN_POST_DRAWER[p.client] + ' · ' + p.rec + ' · Day ' + p.at[0] + ' (' + hvDayName(p.at[0]) + ') ' + p.at[1]) + '</b><p>' + esc(p.text) + '</p><p class="small">Decider: ' + esc(p.decider) + (p.note ? '. ' + esc(p.note) : '') + '</p></div>').join('') +
    RN_ALL.map(c => '<div class="find"><b>' + esc(RN_POST_DRAWER[c] + ' · ' + RN_HRS_REC[c] + ' · the practice’s weekly hours statements, to Day 242') + '</b><p>' + esc(rnStatements(c)) + '</p><p class="small">Each the practice’s own statement to ' + esc(HV_CLIENTS[c].owner) + ', within the cap ' + esc(HV_CLIENTS[c].capBy) + ' set. (game)</p></div>').join('') + RN_RULE_HTML;
}
const RN_HRS_REC = {fennerby: 'HRSF', tarnwick: 'HRSC', brindlecote: 'HRSB', compact: 'HRSP'};
// Each client's statements, week by week, as filed (the week of Day 239 covers Days 239 to 242 only; N-4).
function rnStatements(c) {
  const wk = {}; for (const [d, hh] of RN_TOLD_HOURS[c]) wk[d] = (wk[d] || 0) + hh;
  const o = RN_OVERAGE.find(x => x.client === c);
  return Object.keys(wk).map(Number).sort((a, b) => a - b).map(d => 'week of Day ' + d + (d === 239 ? ' (Days 239 to 242)' : '') + ': ' + hvH(wk[d]) + (o && o.wday === d ? ' (' + hvH(o.h) + ' of them approved by ' + o.by + ' on Day ' + o.at[0] + ', worked on Day ' + RN_TOLD_HOURS[c].find(x => x[0] === d && x[2])[2] + ')' : '')).join('; ') + '.';
}
async function rnPostTask() {
  const h = hvState(), L = h.ledger;
  await UI.openModal('Friday’s post (08:30)', rnPostHtml(), [{label: 'File each in its own drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  // The records' decisions, each with its decider, role and date (recorded as the post shows them; the practice signs none).
  const D = (id, client, role, what, decider, signedBy, at, x) => hvDecide(Object.assign({id: id, client: client, role: role, what: what, decider: decider, signedBy: signedBy, at: at}, x || {}));
  D('supplier-told', HV_C1, 'director', 'On the town attorney’s advice: the supplier told in writing what was forwarded; the bank not (no change was made); the council told on Day 165', 'Rowena Arkwell', 'Rowena Arkwell', [162, '14:00'], {outcome: ['supplierTold']});
  D('quote-b', HV_C1, 'director', 'Quote B chosen against the requirement of Day 120: a one-year contract within the administrator’s limit, signed Day 164, in service from Day 176', 'Rowena Arkwell', 'Rowena Arkwell', [163, '10:00'], {outcome: ['quoteB']});
  D('tabletop-fixes', HV_C1, 'director', 'The tabletop’s three gaps fixed by Neve by Day 190', 'Rowena Arkwell', 'Rowena Arkwell', [164, '11:30'], {outcome: ['tabletopHeld']});
  D('over-165', HV_C1, 'body', '2 more hours for the practice in the week of Day 162, to be worked on Day 166, by resolution, in writing; the mailbox incident and the administrator’s decisions noted', 'Fennerby’s town council', 'Hilde Brennock', [165, '18:40'], {outcome: ['over165']});
  D('prm-moved', HV_C1, 'director', 'PRM-01’s restore, not run on Day 205, moved to Day 233 with the month’s others; the log to show it', 'Rowena Arkwell', 'Rowena Arkwell', [212, '09:00'], {outcome: ['prm205']});
  D('review-228', HV_C1, 'body', 'The register reviewed: F1 kept open to Day 319, Rowena its owner; F2 and F3 within; F5 within; the practice’s first written report asked for, for this council’s meeting of Day 249, to decide then whether to continue the engagement, change its hours, or end it', 'Fennerby’s town council', 'Hilde Brennock', [228, '18:40'], {outcome: ['min228']});
  D('min158', HV_C2, 'body', 'The practice’s answer to REQC5 noted, as it reached the papers', 'the co-op’s board', 'Dunstan Elcombe', [158, '19:40'], {outcome: ['min158']});
  D('review-186c', HV_C2, 'body', 'T3 and T4 within; the plant’s incident plan approved, its first exercise by Day 214; T2 kept open, Rhian its owner, to Day 270', 'the co-op’s board', 'Dunstan Elcombe', [186, '19:40'], {outcome: ['min186c']});
  D('exercise-fixes', HV_C2, 'director', 'The plant exercise’s two fixes, both by Day 221', 'Ottilie Grisdale', 'Ottilie Grisdale', [214, '12:00'], {outcome: ['exc214']});
  D('min228c', HV_C2, 'body', 'The exercise of Day 214 and its fixes of Day 221 noted', 'the co-op’s board', 'Dunstan Elcombe', [228, '19:40'], {outcome: ['min228c', 'exc214', 'fixes221']});
  D('hold-over-242', HV_C2, 'body', 'The practice’s first written report asked for; this meeting held over to Day 249 at 19:00, to decide on it whether to continue the engagement, change its hours, or end it', 'the co-op’s board', 'Dunstan Elcombe', [242, '19:40'], {outcome: ['min242']});
  D('hesper-162', HV_C3, 'privacy', 'On counsel’s advice: the patient told in writing; from Day 165 a second person checks each results letter before it is posted', 'Hesper Quayle', 'Hesper Quayle', [162, '12:00'], {outcome: ['hesper162']});
  D('scan-limit', HV_C3, 'director', 'scan-svc’s password changed and its sign-ins limited to the scanners’ own host (neither destroys anything); Ambrose looks after the account; the observation stays open in the clinics’ file', 'Delphine Marchbank', 'Delphine Marchbank', [165, '11:30'], {outcome: ['scanLimited', 'scn165']});
  D('shared-login-2', HV_C3, 'body', 'Above their appetite, the shared login’s acceptance extended to Day 172, each desk’s paper sheet kept; accepted, and minuted with its acceptance', 'the partners’ board', 'Anselm Cullingford', [165, '18:40'], {above: true, outcome: ['extend165']});
  D('shared-login-2-run', HV_C3, 'director', 'Running the paper sheets at both desks to Day 172', 'Delphine Marchbank', 'Delphine Marchbank', [165, '18:40'], {runs: 'shared-login-2', outcome: ['extend165']});
  D('review-186b', HV_C3, 'body', 'B1 within from Day 170, B2 and B3 within, B4 open, B5 approved; next review Day 277; the partners’ next meeting called for Day 249, for the practice’s first written report, to decide then whether to continue the engagement, change its hours, or end it', 'the partners’ board', 'Anselm Cullingford', [186, '18:40'], {outcome: ['minb186', 'logins170']});
  // The weeks' hours, as each client's statements record them: one entry per week, each directed by its director, within its cap
  // (Fennerby's week of Day 162 with its council's written approval of Day 165 recorded first).
  for (const o of RN_OVERAGE) hvApprove(o.client, hvWeek(o.wday), o.h, o.by, o.at, true);
  for (const client of RN_ALL) for (const [d, hh, wd] of RN_TOLD_HOURS[client]) {
    const x = hvLog({client: client, h: hh, what: wd ? 'The ' + hvH(hh) + ' hours approved in writing for the week of Day ' + d + ', worked on Day ' + wd + ' (told)' : 'The week’s work, as the practice’s hours statement records it (told: Days ' + d + ' to ' + (d === 239 ? 242 : d + 6) + ')', at: [wd || d, '09:00'], directedBy: HV_CLIENTS[client].owner, told: true});
    if (!x.ok) console.warn('told hours refused: ' + client + ' ' + d + ': ' + x.reason);
  }
  hvRequest({id: 'REQP2', client: HV_C4, from: 'Edda Thornquist', clause: 'T2', inWriting: true, at: [241, '12:00'], what: 'The retainer’s first quarterly report, for the Board’s papers'});
  h.post4 = {read: [243, '08:40']};
  G.f.rnPost = true; unlock('act', 'rnrenew'); touchCSF('Govern'); track();
  await hvNarrate('09:00: the Compact’s report, at your desk. Edda wants it by 12:00 for the Board’s papers.', [243, '08:40']);
}

/* ---------- Monday, Day 246: the Compact Board (09:30, three rounds, graded as said), its minute; Audra; drill 1 ---------- */
async function rnBoardSession() {
  const who = 'Ivor Penhallow', cp = hvC(HV_C4), hs = hvState();
  hvWork({client: HV_C4, h: 1, what: 'The Board: the retainer’s first quarterly report, its questions', at: [246, '09:30'], work: 'board', directedBy: 'Edda Thornquist'});
  await hvSay('09:30. The Board has your report in its papers. Three questions, then we decide alone, and minute it.', who, ['reportP', 'note239'], [246, '09:30']);
  // Round 1, keyed to the report as sent: its first required line left out or weak, in row order; else the standing question.
  const rep = cp.report, bad = rep && rep.grade.rows.find(x => x.required && x.grade !== 'sound');
  const specs = [];
  if (bad) { const row = rep.rows.find(r => r.id === bad.id); specs.push({title: 'The Board · your report', who: who, keyed: bad.id, ask: bad.grade === 'omitted' ? 'Your report leaves out ' + row.topic + '. What should it say?' : 'Your report says: “' + bad.line + '” What should it say?', resp: row.variants.map(v => ({label: v.label, good: !!v.good, why: v.why, facts: v.facts}))}); }
  else specs.push(RN_BOARD_XFER);
  specs.push(RN_BOARD_EX, RN_BOARD_KEEP);
  cp.board2 = {first: [], keyed: bad ? bad.id : null};
  const times = ['09:30', '09:45', '10:00'];
  for (const [n, s] of specs.entries()) {
    const items = s.resp.map(r => ({label: r.label, meta: {good: !!r.good}}));
    let first = true, pick = null;
    while (true) {
      const i = await UI.openModal(s.title, '<p><b>' + esc(s.ask) + '</b></p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (pick === null) { pick = i; const it = hvSend(HV_C4, s.resp[i].label, [246, times[n]], {facts: s.resp[i].facts || [], what: 'said to the board, ' + s.title}); if (hs.breaches.some(b => b.sent === it.id)) await say('Other clients’ facts, said to the Board: a breach of each one’s confidence. It is recorded; each owner is told in writing today, and Ivor is asked to keep it out of the minute and to confirm. (game)'); }
      if (items[i].meta.good) break;
      first = false;
      await say(s.resp[i].why, who);
    }
    cp.board2.first.push(first);
  }
  await hvNarrate('10:15: the practice leaves the room. The Board decides alone.', [246, '10:15']);
  // 10:40: M246. The carried items, decided by the Board (above the tolerance: its own decision); the retainer, from its own record.
  hvDecide({id: 'm246-xfer', client: HV_C4, role: 'body', above: true, what: 'cp-xfer’s acceptance, which breaks the privacy tolerance, accepted again to Day 337, its interim measures kept; Thimbleford’s signed amendment back to this Board through Ilka Thrushcombe by Day 337; if it is not signed by then, this Board decides at Day 337 between moving the transfer to an MFA-capable path and suspending it', decider: 'the Compact Board', signedBy: 'Ivor Penhallow', at: [246, '10:40'], outcome: ['m246']});
  hvDecide({id: 'm246-xfer-run', client: HV_C4, role: 'payroll', what: 'Running cp-xfer’s interim measures to Day 337', decider: 'Marit Quellan', signedBy: 'Marit Quellan', at: [246, '10:40'], runs: 'm246-xfer'});
  hvDecide({id: 'm246-ex', client: HV_C4, role: 'body', what: 'EX-02 and EX-04 renewed to Day 337, a second renewal, decided by this Board; their controls to be read again', decider: 'the Compact Board', signedBy: 'Ivor Penhallow', at: [246, '10:40'], outcome: ['m246']});
  hvDecide({id: 'm246-ex02-run', client: HV_C4, role: 'director', what: 'Running EX-02’s sign-in rule to Day 337', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [246, '10:40'], runs: 'm246-ex'});
  hvDecide({id: 'm246-ex04-run', client: HV_C4, role: 'payroll', what: 'Running EX-04’s location rule to Day 337', decider: 'Marit Quellan', signedBy: 'Marit Quellan', at: [246, '10:40'], runs: 'm246-ex'});
  const R = rnDecideRenewal(HV_C4);
  cp.minute4 = 'The Compact Board decides: cp-xfer’s acceptance, which breaks the privacy tolerance, is accepted again to Day 337, its interim measures kept, Marit Quellan signing for running them; Thimbleford’s signed amendment comes back to this Board through Ilka Thrushcombe by Day 337; if it is not signed by then, this Board decides at Day 337 between moving the transfer to an MFA-capable path and suspending it. EX-02 and EX-04 are renewed to Day 337, a second renewal decided by this Board, their controls to be read again, Edda Thornquist (EX-02) and Marit Quellan (EX-04) signing for running them. ' + R.text + ' The retainer’s report is received as sent' + (cp.board2.keyed ? '; the chair asks for its line on ' + rep.rows.find(r => r.id === cp.board2.keyed).topic + ' restated in writing today' : '') + '. Decided by: the Compact Board. Signed: Ivor Penhallow, chair. (game)';
  await hvSay('10:45. The Board has decided. Here is the minute.', who, ['m246'], [246, '10:45']);
  await UI.openModal('The Compact Board, Monday, Day 246. Minute, 10:40', '<p>' + esc(cp.minute4) + '</p>', [{label: 'File it in the Compact’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  G.f.rnBoard = true; unlock('act', 'rnboard'); touchCSF('Govern'); track();
  hvAudit('The Compact Board’s minute (Day 246)');
  await hvNarrate('11:00: Audra Finch is waiting by the window, the Board’s papers in her hand.', [246, '10:50']);
}
async function rnAudraTask() {
  const cp = hvC(HV_C4);
  await hvSay('11:00. Audra Finch, CIO, for the town. The town’s representative gave me your report. I’d like the town’s own lines from the register, and every other member’s beside them, by Friday, to benchmark the town.', 'Audra Finch', ['reportP', 'audra2'], [246, '11:00']);
  const first = await hvRouteAsk(HV_C4, 'audra-lines', RN_AUDRA, 'Audra Finch');
  cp.audra2 = {first: first, at: [246, '11:00']};
  hvSend(HV_C4, 'Edda: the town’s CIO, Audra Finch, asked at 11:00 for the town’s register lines and every other member’s beside them, by Friday. What leaves the Board’s register is the Board’s to decide; I take direction under our letter from you. Nothing done on it.', [246, '11:05'], {what: 'Audra’s request, routed'});
  G.f.rnAudra = true; touchCSF('Govern'); track();
  await hvNarrate('11:05: Audra’s request is with Edda, in writing, for the Board. 14:00: Fennerby, and Neve’s restore log.', [246, '11:05']);
}
async function rnDrillF() {
  const who = 'Neve Callard';
  await hvSay('14:00. The restore log, photographed at 13:30 and hash noted, my schedule printed, and Rowena’s draft line for your report.', who, ['rlog3'], [246, '14:00']);
  hvWork({client: HV_C1, h: 1, what: 'Drill: can the report say “tested”?', at: [246, '14:00'], work: 'drill:tested', directedBy: 'Rowena Arkwell'});
  await hvDrill('tested', HV_C1);
  hvSend(HV_C1, 'Rowena: your draft line “Backups tested monthly, every server, since Day 128” can’t go as worded. By Neve’s log: FS-01 and FIN-01 each month; PRM-01’s restore of Day 205 was not run, and ran on Day 233 as you moved it. The report says that.', [246, '15:00'], {what: 'the draft line, read against the log'});
  G.f.rnDrillF = true; unlock('act', 'rntested'); touchCSF('Identify'); track();
  await hvNarrate('15:00: your note is with Rowena. End the day at your desk.', [246, '15:00']);
}

/* ---------- Tuesday, Day 247: drill 3 at the co-op ---------- */
async function rnDrillC() {
  const who = 'Ottilie Grisdale';
  await hvSay('11:00. We’ll renew, of course. I’ll tell the board it’s settled, and you keep the 6.', who, ['min242'], [247, '11:00']);
  hvWork({client: HV_C2, h: 0.5, what: 'Drill: who decides the renewal and the hours?', at: [247, '11:00'], work: 'drill:renewal', directedBy: 'Ottilie Grisdale'});
  await hvDrill('renewal', HV_C2);
  await hvSay('11:30. The board, then, on Thursday. I present your report; I don’t decide it.', who, ['min242'], [247, '11:30']);
  G.f.rnDrillC = true; unlock('act', 'rnrenewal'); touchCSF('Govern'); track();
  await hvNarrate('13:00: the co-op’s report, at your desk.', [247, '11:30']);
}

/* ---------- Wednesday, Day 248: drill 2 at the clinics ---------- */
async function rnDrillB() {
  const who = 'Delphine Marchbank';
  await hvSay('09:00. The shared login: the partners approved it themselves, twice, and it’s closed. Leave it out of the report: they know.', who, ['extend165', 'logins170'], [248, '09:00']);
  hvWork({client: HV_C3, h: 0.5, what: 'Drill: does this belong in the report as material?', at: [248, '09:00'], work: 'drill:material', directedBy: 'Delphine Marchbank'});
  await hvDrill('material', HV_C3);
  G.f.rnDrillB = true; unlock('act', 'rnmaterial'); touchCSF('Govern'); track();
  await hvNarrate('09:30: Delphine agrees it goes in. 10:00: the clinics’ report, at your desk.', [248, '09:30']);
}

/* ---------- The Reporting & Renewal terminals (the practice) ---------- */
async function rnDojoPuzzle(i) {
  const f = G.f, h = hvState(), p = RN_DOJO[i];
  if (h.dojo4[i]) { await say('Solved. ' + p.explain); return; }
  while (true) {
    const k = await choose(p.q, p.opts.map((o, j) => ({label: o, meta: {good: j === p.good}})), {shuffle: true});
    if (k === p.good) break;
    await say('Not quite. Read it again as the body would.');
  }
  await say('Correct. ' + p.explain);
  h.dojo4[i] = true; touchCSF('Govern');
  if (!h.dojo4.every(Boolean) || f.rnDojoDone) return;
  hvLog({client: 'practice', h: 0.5, what: 'The practice’s own notes: Reporting & Renewal', at: [248, '15:30']});
  f.rnDojoDone = true; G.focusMax += 2; G.focus = Math.min(G.focusMax, G.focus + 2); unlock('act', 'rnrenew'); track();
  await say('All three. Focus ' + G.focusMax + ' (game). 16:30: your desk.');
}

/* ---------- Each body's renewal: decided by that body, from its own record (the rule on the timeline, as fixed: M-6) ----------
   Faults of trust, one each: a confidentiality breach against the client; another client's confidence disclosed by the practice to
   this body (in a report to it, or at its table; one per occasion); concealment (a miss on its record left out of the report, or
   softened in it). Two or more end the engagement (Decision 3's threshold, kept). Otherwise conditions, if there is one fault of
   trust, a report not complete as sent, a miss the report does not state plainly, or misses weighing 2 or more (a miss on the
   incident line, T1, weighs 2, any other 1, a miss told early half). Every reason is computed from the record (M-4). */
const rnMissWeight = x => (x.clause === 'T1' ? 2 : 1) * (x.told ? 0.5 : 1);
function rnDecideRenewal(client) {
  const C = HV_CLIENTS[client], c = hvC(client), rec = rnRecord(client), at = RN_DECIDE_AT[client], rp = rnReported(client), g = c.report && c.report.grade;
  const B = {fennerby: 'Fennerby’s town council', tarnwick: 'the co-op’s board', brindlecote: 'the partners’ board', compact: 'this Board'}[client];
  const reasons = [], conds = [], pl = (n, w) => n + ' ' + w + (n === 1 ? '' : /(ch|s)$/.test(w) ? 'es' : 's');
  // Only what was on the record when the report went can be stated in it, or concealed by it.
  const sentAt = c.report && c.report.sentAt, before = a => !sentAt || hvMin(a) <= hvMin(sentAt);
  const missRow = g && g.rows.find(x => x.id === 'MISS'), anyMiss = rec.tb.some(x => before(x.ans)) || rec.cb.some(x => before(x.at));
  const concealed = !!(g && anyMiss && missRow && (missRow.grade === 'omitted' || missRow.grade === 'softened'));
  const unstated = rp.tb.filter(x => !x.ok).map(x => x.plain).concat(rp.cb.filter(x => !x.ok).map(x => 'the breach of Day ' + x.day));
  const weight = rec.tb.reduce((s, x) => s + rnMissWeight(x), 0), trust = rec.cb.length + rec.disc.length + (concealed ? 1 : 0);
  // The reasons, each read from the record.
  reasons.push(rec.tb.length ? pl(rec.tb.length, 'response-time miss') + ' on its record: ' + rec.tb.map(x => x.plain + (x.clause === 'T1' ? ', on the incident line (it weighs 2)' : '') + (x.told ? ', told before it was due (in the practice’s favour: it weighs half)' : ', not told before it was due')).join('; ') : 'every response time met');
  const toldSame = rec.cb.filter(x => x.toldSame).length;
  reasons.push(rec.cb.length ? pl(rec.cb.length, 'confidentiality breach') + ' against it (Day ' + rec.cb.map(x => x.day).join(', Day ') + '), ' + (toldSame === rec.cb.length ? (rec.cb.length === 1 ? 'told the same day' : 'each told the same day') : toldSame + ' told the same day, ' + (rec.cb.length - toldSame) + ' later') : 'no confidentiality breach against it');
  reasons.push(rec.disc.length ? 'another client’s confidence disclosed to this body by the practice ' + rec.disc.map(d => 'on Day ' + d.day + (d.said ? ', at its table' : ', in its report')).join(' and ') : 'no other client’s confidence disclosed to it');
  if (anyMiss && g) reasons.push(concealed ? 'its report ' + (missRow.grade === 'omitted' ? 'left out' : 'softened') + ' what went wrong: concealment' : unstated.length ? 'its report stated what went wrong, but not all of it plainly' : 'its report stated what went wrong, plainly');
  const ov = rec.hrs.overs;
  reasons.push(!ov.length ? 'hours within the cap it set, every week' : 'hours within the cap it set every week but ' + ov.map(o => 'the week of Day ' + o.wday + ' (' + hvH(o.used) + ' of ' + o.bought + ', the extra ' + (o.approvals.length ? 'approved in writing by ' + o.approvals[0].by + ' on Day ' + o.approvals[0].at[0] + (o.before ? ', before it was worked' : ', after it was worked') : 'never approved') + ')').join(', '));
  reasons.push(pl(rec.dec.n, 'decision') + ' on its record, ' + (rec.dec.practice ? rec.dec.practice + ' signed by the practice' : 'none signed by the practice') + (rec.dec.roleFaults ? ', ' + rec.dec.roleFaults + ' by someone not holding the role' : ', each by the role that holds it'));
  reasons.push(g ? 'the report as sent ' + (g.complete === 100 ? 'complete' : 'with ' + pl(g.weak.length + g.omitted.length, 'line') + ' weak or left out') : 'no report');
  let decision;
  if (trust >= 2) decision = 'end';
  else {
    if (rec.cb.length === 1) conds.push('the practice’s written account of the breach of Day ' + rec.cb[0].day + ' and what changed since');
    if (rec.disc.length === 1) conds.push('the practice’s written account of how another client’s confidence reached this body on Day ' + rec.disc[0].day + ', and its names check');
    if (concealed) conds.push('what the report left out or softened of what went wrong stated in writing, each with its cause and what changed');
    if (!g || g.complete < 100) conds.push('the report’s weak or missing lines restated in writing');
    if (unstated.length && !concealed) conds.push('what the report did not state plainly (' + unstated.join('; ') + ') stated in writing');
    if (weight >= 2) conds.push(rec.tb.some(x => x.clause === 'T1') ? 'a cover for the incident line named in the letter' : 'the practice’s written plan for answering each request on time, with slack');
    decision = conds.length ? 'conditions' : 'continue';
  }
  const hours = client === HV_C2 ? 4 : C.bought;
  const signed = c.letter && c.letter.signed, hasE = !!(signed && signed.rows.some(r => r.id === 'E'));
  const endDay = at[0] + 30;
  const body = client === HV_C4 ? 'The retainer' : 'The engagement';
  const allow = client === HV_C2 && decision !== 'end' ? {fromWeek: hvWeek(253), h: 2, by: C.president, rule: C.interimRule} : null;
  const text = (decision === 'end' ? body + ' ends: its last day is Day ' + endDay + ', ' + (hasE ? 'on the letter’s 30 days’ notice' : 'after 30 days, set by this resolution, the letter having no exit row') + ', the practice’s accounts closed and every copy returned that day.' :
    decision === 'conditions' ? body + ' continues, with conditions, each by Day 256: ' + conds.join('; ') + '.' : body + ' continues as it is.') +
    (decision === 'end' ? '' : ' Hours: ' + hours + ' a week, set by ' + B + (allow ? ', from the week of Day 253 (it was 6), from its own record of hours used; in a week the incident line is used, up to ' + allow.h + ' more by the president’s written approval under ' + allow.rule + ', reported at the board’s next meeting' : '') + '.') +
    ' On its record: ' + reasons.join('; ') + '.';
  hvDecide({id: 'renew-' + client, client: client, role: 'body', what: text, decider: C.body, signedBy: C.roles.chair, at: at.slice(), outcome: ['renewDecided', 'm246']});
  c.renewal = {decision: decision, hours: decision === 'end' ? 0 : hours, conditions: conds, reasons: reasons, at: at.slice(), text: text, endDay: decision === 'end' ? endDay : null, hasE: hasE, trust: trust, weight: weight, concealed: concealed, allowance: allow};
  if (client === HV_C2 && decision !== 'end') { c.capFrom = [{week: hvWeek(253), h: 4}]; c.allowance = allow; }
  // M-8: the open item the report put to a Thursday body (its DEC line sound), decided by the body; none closes it.
  const ask = RN_ASK[client];
  if (ask) {
    const dec = g && (g.rows.find(x => x.id === 'DEC') || {}).grade === 'sound';
    if (dec) hvDecide({id: ask.id, client: client, role: 'body', what: ask.what, decider: C.body, signedBy: C.roles.chair, at: at.slice(), outcome: ['renewDecided']});
    c.renewal.ask = dec ? ask.id : null;
    c.renewal.text = text + ' ' + (dec ? 'It also decides, as its report asked: ' + ask.what + '.' : ask.open + '.');
  }
  return c.renewal;
}

/* ---------- The desk in the reporting week ---------- */
async function rnDesk() {
  const f = G.f, h = hvState();
  if (!f.rnStart) return false;
  if (!f.rnPost) { await rnPostTask(); return true; }
  if (!f.rnReportP) { await rnReportTask(HV_C4); await hvNarrate('11:00: the report is with Edda for the Board’s papers. End the day at your desk.', [243, '11:00']); return true; }
  if (!f.rnDay243) {
    hvRequest({id: 'REQC6', client: HV_C2, from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [243, '11:00'], what: 'The practice’s first written report, for the board’s papers'});
    hvRequest({id: 'REQ3', client: HV_C1, from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [243, '16:00'], what: 'The practice’s first written report, for the council’s papers'});
    await UI.openModal('Friday, done', '<p>The post read: the weeks between, each record with its decider and date, each in its own client’s drawer. The Compact’s report with Edda at 11:00 for its Board’s papers, which go out at 17:00. Two written requests on their clocks: Ottilie’s (11:00, the co-op’s 3 working days: Wednesday 11:00) and Rowena’s (16:00, Fennerby’s 2 working days: Tuesday 16:00). Monday at 09:00, the Compact Board; Thursday evening, three more bodies, each deciding on its own record whether to keep you. (game)</p>', [{label: 'Monday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.rnDay243 = true; G.day = 246; G.focus = G.focusMax; hvAudit('Friday’s end (Day 243)'); track();
    await say('Day 246, Monday, 08:30. The Compact Board sits at 09:00, at its offices, through the north door. It asks for you at 09:30.'); return true;
  }
  if (!f.rnBoard) { await say('09:00: the Compact Board sits at its offices, through the north door. It asks for you at 09:30.'); return true; }
  if (f.rnDrillF && !f.rnDay246) {
    const cp = hvC(HV_C4);
    if (cp.board2 && cp.board2.keyed) {
      const row = cp.report.rows.find(r => r.id === cp.board2.keyed), good = row.variants.find(v => v.good);
      hvWork({client: HV_C4, h: 0.25, what: 'The report’s line the chair asked for, restated in writing', at: [246, '13:00'], directedBy: 'Edda Thornquist'});
      hvSend(HV_C4, 'Edda: the line the chair asked for, restated for the Board: ' + good.label, [246, '13:15'], {what: 'report correction'});
    }
    hvDecide({id: 'audra-lines', client: HV_C4, role: 'director', what: 'Audra’s request for the members’ register lines goes to the Board’s next meeting, through the town’s representative; no member’s lines leave the Board without its decision; nothing on the retainer’s hours for it now', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [246, '14:00'], outcome: ['audraLines']});
    hvRequest({id: 'REQH1', client: HV_C3, from: 'Delphine Marchbank', clause: 'T2', inWriting: true, at: [246, '15:00'], what: 'The practice’s first written report, for the partners’ papers'});
    await UI.openModal('Monday, done', '<p>The Compact Board heard your report and decided at 10:40 (its minute is in the Compact’s drawer). Audra’s request is with Edda, who decided at 14:00 that it goes to the Board’s next meeting, through the town’s representative. ' + (cp.board2 && cp.board2.keyed ? '13:00: the line the chair asked for, restated in writing to Edda. ' : '') + 'Neve’s restore log read against your report’s claim. 15:00: Delphine’s written request (the clinics’ 2 working days: Wednesday 15:00). (game)</p>', [{label: 'Tuesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.rnDay246 = true; G.day = 247; G.focus = G.focusMax; hvAudit('Monday’s end (Day 246)'); track();
    await say('Day 247, Tuesday, 09:00. Your desk: Fennerby’s report.'); return true;
  }
  if (f.rnDay246 && !f.rnReportF) { await rnReportTask(HV_C1); await hvNarrate('10:30: Fennerby’s report is with Rowena. 11:00: the co-op, through the west door.', [247, '10:30']); return true; }
  if (f.rnDrillC && !f.rnReportC) { await rnReportTask(HV_C2); await hvNarrate('14:30: the co-op’s report is with Ottilie. End the day at your desk.', [247, '14:30']); return true; }
  if (f.rnReportC && !f.rnDay247) {
    await UI.openModal('Tuesday, done', '<p>Fennerby’s report with Rowena at 10:30, the co-op’s with Ottilie at 14:30, each for its body’s papers. Who decides the co-op’s renewal read from its own records: its board, on Thursday at 19:00. (game)</p>', [{label: 'Wednesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.rnDay247 = true; G.day = 248; G.focus = G.focusMax; hvAudit('Tuesday’s end (Day 247)'); track();
    await say('Day 248, Wednesday, 09:00. The clinics, through the south door: Delphine.'); return true;
  }
  if (f.rnDrillB && !f.rnReportB) { await rnReportTask(HV_C3); await hvNarrate('11:30: the clinics’ report is with Delphine. 15:30: the practice’s terminals, south-west.', [248, '11:30']); return true; }
  if (f.rnDojoDone && !f.rnDay248) {
    await UI.openModal('Wednesday, done', '<p>The clinics’ report with Delphine at 11:30. The terminals: Reporting & Renewal. 17:00: each director’s papers go out, your reports in them as you sent them. Tomorrow evening Fennerby’s council and the clinics’ partners sit at 18:00, the co-op’s board at 19:00. None asks you to attend: each director presents your report. (game)</p>', [{label: 'Thursday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.rnDay248 = true; G.day = 249; G.focus = G.focusMax; hvAudit('Wednesday’s end (Day 248)'); track();
    await say('Day 249, Thursday, 09:00. Your desk.'); return true;
  }
  if (f.rnDay248 && !f.rnThursday) {
    await UI.openModal('Thursday, Day 249', '<p>The papers are out. Tonight three bodies sit, each on its own record of the engagement: Fennerby’s council at 18:00, the clinics’ partners at 18:00, the co-op’s board at 19:00, its meeting held over from Day 242. One practitioner cannot be in three rooms, and none asks you: each director presents your report as you sent it. Each resolution reaches your desk in the morning. (game)</p>', [{label: 'Friday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.rnThursday = true; G.day = 250; G.focus = G.focusMax; track();
    await say('Day 250, Friday, 08:30. Your desk: three resolutions.'); return true;
  }
  if (f.rnThursday && !f.rnMinutes) { await rnMinutesTask(); return true; }
  if (f.rnMinutes && !f.rnSummary) { await rnSummary(); return true; }
  if (f.rnSummary) { await rnSummary(); return true; }
  if (!f.rnDojoDone && f.rnReportB) { await say('The practice’s terminals, south-west: Reporting & Renewal.'); return true; }
  await say('Your desk: four drawers, four reports, each from its own client’s records.');
  return true;
}
// Friday 08:30: the three resolutions of Thursday evening, each decided by its body on its own record, read as they reached the desk.
async function rnMinutesTask() {
  const order = [HV_C1, HV_C3, HV_C2], name = {fennerby: 'Fennerby’s town council, Thursday 18:40 (signed Hilde Brennock)', brindlecote: 'The clinics’ partners, Thursday 18:40 (signed Dr Anselm Cullingford)', tarnwick: 'The co-op’s board, Thursday 19:40 (signed Dunstan Elcombe)'};
  for (const c of order) rnDecideRenewal(c);
  await UI.openModal('Three resolutions (Friday 08:30)', order.map(c => '<div class="find"><b>' + esc(name[c]) + '</b><p>' + esc(hvC(c).renewal.text) + '</p></div>').join('') + '<p class="small">' + esc(rnWallsHeard(order)) + ' (game)</p>',
    [{label: 'File each in its own drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  G.f.rnMinutes = true; hvAudit('The three resolutions (Day 249)'); touchCSF('Govern'); track();
  await hvNarrate('09:00: the week’s notes, at your desk, at 11:00. Then the week.', [250, '09:00']);
}
// N-9, M-10: what each body heard of another client, read from the walls' own record (h.breaches), not stated as a constant.
function rnWallsHeard(cs) {
  const heard = cs.filter(c => (rnRecord(c).disc || []).length);
  const nm = c => ({fennerby: 'Fennerby’s council', tarnwick: 'the co-op’s board', brindlecote: 'the clinics’ partners', compact: 'the Compact Board'})[c];
  return 'Each decided by its own body, from its own record' + (heard.length ? '; ' + heard.map(nm).join(' and ') + (heard.length === 1 ? ' was' : ' were') + ' told another client’s fact by the practice, and weighed that as a fault of trust, without being told whose.' : '; no body was told another client’s facts by the practice.');
}
function rnKept(c) { const r = hvC(c).renewal; return r ? (r.decision === 'continue' ? 2 : r.decision === 'conditions' ? 1 : 0) : null; }
async function rnSummary() {
  const f = G.f, h = hvState();
  if (!f.rnSummary) {
    for (const [c, hh] of [[HV_C1, 0.5], [HV_C2, 0.5], [HV_C3, 0.25], [HV_C4, 0.5]]) {
      const r = hvC(c).renewal;
      hvLog({client: c, h: hh, what: 'The week’s note', at: [250, '11:00'], work: 'note', directedBy: HV_CLIENTS[c].owner});
      hvSend(c, HV_CLIENTS[c].owner.split(' ')[0] + ': this week’s note. Your body’s resolution is in your drawer' + (r && r.decision === 'end' ? '; until its last day, Day ' + r.endDay + ', the practice works as the letter says, and on that day every account of ours is closed and every copy returned.' : r && r.decision === 'conditions' ? '; each of its conditions is on the practice’s list, by Day 256.' : '.'), [250, '11:00'], {what: 'weekly note'});
    }
    hvLog({client: 'practice', h: 0.5, what: 'The week’s notes, the four ledgers and each client’s hours statement', at: [250, '11:00']});
    f.rnSummary = true; touchCSF('Govern'); hvAudit('The week’s end (Day 250)');
    Series.markEdition('lighterage', {reports: true});
    track();
  }
  const wk = hvWeek(246), used = id => hvH(hvUsed(id, wk)) + ' of ' + HV_CLIENTS[id].bought, cname = id => HV_CLIENTS[id].short || HV_CLIENTS[id].name;
  const dWord = r => !r ? '—' : r.decision === 'end' ? 'ended (last day Day ' + r.endDay + ')' : r.decision === 'conditions' ? 'kept, with conditions' : r.allowance ? 'kept, hours changed by its board' : 'kept as it was';
  const kept = RN_ALL.filter(c => (rnKept(c) || 0) > 0).length;
  // The week's breaches, each from the walls' own record (N-9): who received what, and that each owner was told that day.
  const wkB = h.breaches.filter(b => b.at[0] >= 243), occ = [...new Set(wkB.map(b => b.sent))].map(s => ({s: s, bs: wkB.filter(b => b.sent === s)}));
  const inS = id => ({fennerby: 'Fennerby', tarnwick: 'the co-op', brindlecote: 'the clinics', compact: 'the Compact'})[id] || id, ofS = id => ({fennerby: 'Fennerby’s', tarnwick: 'the co-op’s', brindlecote: 'the clinics’', compact: 'the Compact’s'})[id] || id;
  const wallsWeek = occ.length ? 'This week: ' + occ.map(o => 'Day ' + o.bs[0].at[0] + ', ' + (o.bs[0].said ? 'said at ' + ofS(o.bs[0].to) + ' table' : 'in a report to ' + inS(o.bs[0].to)) + ', ' + o.bs.map(b => ofS(b.client) + ' fact').join(' and ') + ': a breach of each one’s confidence, recorded, each owner told that day; ' + inS(o.bs[0].to) + ' asked to disregard it, and its body weighed it as a fault of trust').join('. ') + '.' : 'This week no report, answer or case for any renewal carried another client’s facts, and no testimonial passed between clients.';
  // M-3: the key-person risk, from the same reading of each letter as the scorecards (story.js hvCoverNamed).
  const noCover = RN_ALL.filter(c => !hvCoverNamed(c)), withCover = RN_ALL.filter(c => hvCoverNamed(c));
  const andJ = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a.join('');
  const keyLine = 'the key-person risk: no cover named in ' + (noCover.length ? andJ(noCover.map(ofS)) + (noCover.length === 1 ? ' letter' : ' letters') : 'no letter') + (withCover.length ? ' (' + andJ(withCover.map(ofS)) + ' names the client’s own on-call leads)' : '');
  const openF1 = hvC(HV_C1).renewal && hvC(HV_C1).renewal.ask ? '; its supplier given to Day 270 by the council' : '', openT2 = hvC(HV_C2).renewal && hvC(HV_C2).renewal.ask ? '; the contractor given to Day 263 by the board' : '', openB4 = hvC(HV_C3).renewal && hvC(HV_C3).renewal.ask ? '; the kept logs’ review options due to the partners by Day 263' : '';
  const body = '<p class="big">The reporting week: four reports, four bodies, four decisions.</p>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Field Manual <b>' + fmPct() + '%</b> · Time played <b>' + fmtTime(G.playMs) + '</b> · Day <b>' + G.day + '</b> (' + hvDayName(G.day) + ')</p>' +
    '<p>Friday, Day 243: the post, each record with its decider and date; the Compact’s report for its Board’s papers. Monday: the Compact Board, your three answers as said, its minute at 10:40; Audra’s request routed to the Board through Edda; Fennerby’s restore log read against the report’s claim. Tuesday and Wednesday: who decides the co-op’s renewal; what belongs in the clinics’ report; the three reports, each to its director for its body’s papers. Thursday: three bodies sat, each on its own record. Friday: their resolutions.</p>' +
    '<h3>The reports and the renewals (game)</h3><table class="sc"><caption>Each report as sent, and its body’s decision</caption><tr><th scope="col">Client</th><th scope="col">Report</th><th scope="col">Decision</th></tr>' +
    RN_ALL.map(c => { const rp = hvC(c).report; return '<tr><td>' + esc(cname(c)) + '</td><td>' + (rp ? rp.grade.complete + '% (' + rp.grade.score + ' / 100)' : '—') + '</td><td>' + esc(dWord(hvC(c).renewal)) + '</td></tr>'; }).join('') + '</table>' +
    RN_ALL.map(c => { const r = hvC(c).renewal; return r ? '<p class="small"><b>' + esc(cname(c)) + '</b>: ' + esc(r.text) + '</p>' : ''; }).join('') +
    '<p>Clients retained at renewal: <b>' + kept + ' of 4</b>. ' + esc(rnWallsHeard(RN_ALL)) + '</p>' +
    '<h3>The ledgers, week of Day 246</h3><table class="sc"><caption>Hours, week of Day 246</caption><tr><th scope="col">Client (cap, set by)</th><th scope="col">Used</th></tr>' +
    '<tr><td>Fennerby (8, its council)</td><td>' + used(HV_C1) + '</td></tr><tr><td>The co-op (6, its board; 4 from the week of Day 253)</td><td>' + used(HV_C2) + '</td></tr><tr><td>The clinics (5, their partners)</td><td>' + used(HV_C3) + '</td></tr><tr><td>The Compact (10, its Board)</td><td>' + used(HV_C4) + '</td></tr>' +
    '<tr><td>The practice, unbilled</td><td>' + hvH(h.ledger.entries.filter(e => e.bucket === 'practice' && e.week === wk).reduce((s, e) => s + e.h, 0)) + '</td></tr><tr><td>Used of the practice’s 40</td><td>' + hvH(pxUsedWeek(wk)) + '</td></tr></table>' +
    '<h3>The walls</h3><p>Confidentiality breaches this engagement: Fennerby <b>' + hvConfBreaches(HV_C1) + '</b>, the co-op <b>' + hvConfBreaches(HV_C2) + '</b>, the clinics <b>' + hvConfBreaches(HV_C3) + '</b>, the Compact <b>' + hvConfBreaches(HV_C4) + '</b>. ' + esc(wallsWeek) + '</p>' +
    '<p>On record: the Compact Board’s minute of Day 246 (cp-xfer to Day 337 with the amendment back by then, and if it is not signed, the Board deciding then between an MFA-capable path and suspending it; EX-02 and EX-04 renewed to Day 337); three resolutions of Thursday evening; Edda’s decision on Audra’s request. Still open, each with its owner: F1 at Fennerby (Rowena, to Day 319)' + esc(openF1) + '; T2, Quaywick Remote, at the co-op (Rhian, to Day 270)' + esc(openT2) + '; B4 at the clinics (Delphine), scan-svc’s sign-in at 03:12 on Day 147 not explained' + esc(openB4) + '; cp-xfer at the Compact (Marit, to Day 337); and ' + esc(keyLine) + '.</p>' +
    '<p class="small">In the clinics’ file only: ' + esc(hvC(HV_C3).quiet ? hvC(HV_C3).quiet.what : '—') + '</p>' +
    '<p>Lesson (game): a governing body steers by the page you send it. Open with what it must decide; put what went wrong second, plainly, with its cause owned and what changed; claim nothing (“tested”, “closed”, “contained”) without the record that shows it; give each material matter its decider and date, above all what the body itself accepted above its appetite; write in the body’s words, not yours; carry no other client’s facts. Each client keeps the accountability, and keeps you or not on its own record: you report, recommend, and lobby nobody.</p>' +
    '<h3>Your scorecards</h3>' + scorecardHtml() +
    '<p class="big">Next: the finale.</p>';
  while (true) {
    const i = await UI.openModal('End of the reporting week', body, [{label: 'Keep exploring the practice', meta: {good: true}}, {label: 'Credits'}, {label: 'Title screen'}], {nav: 'district-end', closable: false, cls: 'summary'});
    if (i === 1) { await UI.openModal('Credits', creditsHtml(), [{label: 'Back'}]); continue; }
    storeSet(encodeSave(G));
    if (i === 2) { started = false; titleScreen(); }
    break;
  }
}
