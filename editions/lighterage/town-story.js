/* ============================================================
   UPTIME · editions/lighterage/town-story.js
   Client 1, Fennerby (Days 107 to 110): the town's appetite statement drafted
   with Rowena (a draft for the town's own council), the three drills (from
   Fennerby's own store; a trap or broad query costs hours, only from what the
   week can spare), each decision routed to its decider (first pick scored),
   REQ1's answers (sent as each is ready, or held), the directive and Wenna's
   hours ask, the register (read against the draft appetite), the practice's
   terminals, the council's papers, Rowena's decision on the quote, the
   council's session (answered as sent) and its resolution, the Lighterman's
   Hitch Badge, and the week's summary ("Next: client 2, the water co-op").
   The council approves the town's appetite, decides risk above it and alone
   can approve hours over the 8 it set; Rowena (or, on Day 108, Wenna too,
   directing only, under her written delegation) directs the practice and
   decides the town's operations; each register line's owner decides about it;
   the practice recommends, keeps the register and the ledger, and signs
   nothing. Every per-client part of the state is kept under its client.
   Timeline: docs/design/edition4-timeline.md (Days 107 to 110).
   ============================================================ */
'use strict';

/* ---------- Objective (client 1) ---------- */
function hvObjective(at) {
  const f = G.f, h = hvState();
  if (!f.hvAppetite) return at('Tuesday 09:00: Fennerby’s town office, east of the practice: Rowena, and the town’s appetite.', 'hvtown', 3, 2);
  if (!f.hvDrillA) return at('10:30: Neve Callard, at the IT desk: does Thackmoor still have access?', 'hvtown', 16, 2);
  if (!f.hvDrillB) return at('14:00: Neve again: “backups tested monthly”.', 'hvtown', 16, 2);
  if (!f.hvDay107) return at('End the day at your desk, at the practice.', 'hvpractice', 13, 6);
  if (!f.hvDrillC) return at('Wednesday 09:00: Wenna Pollard, at the clerk’s counter in Fennerby.', 'hvtown', 13, 6);
  if (!f.hvDirective) return at('11:00: Councillor Morwenna Bly is waiting by the counter.', 'hvtown', 5, 5);
  if (!f.hvRegister) return at('14:00: the town’s records shelves: Fennerby’s first register.', 'hvtown', 19, 1);
  if (!f.hvDojoDone) return at('The practice’s terminals, south-west: ' + (3 - h.dojo.filter(Boolean).length) + ' left.', 'hvpractice', 3 + 2 * Math.max(0, hvDojoNext()), 6);
  if (!f.hvDay108) return at('16:30: your desk: the council’s papers, out at 17:00.', 'hvpractice', 13, 6);
  if (!f.hvPurchase) return at('Thursday 09:00: Rowena, back at the town office: the quote.', 'hvtown', 3, 2);
  if (!f.hvCouncil) return at('18:00: the council chamber, through the town office’s north door: Mayor Brennock.', 'hvcouncil', 8, 4);
  if (!f.hvSummary) return at('Friday 09:00: your desk: Fennerby’s first week.', 'hvpractice', 13, 6);
  // Slice 2: the week's summary stays the end of client 1; its first choice opens the week of Day 113 (cpStart).
  return at('Fennerby’s first week done. Next: client 2, the water co-op.', 'hvpractice', 13, 6);
}

/* ---------- Hours: the week's committed work, and queries only from what the week can spare ---------- */
// A committed item (HV_CLIENTS[client].committed) is logged when it is done. It always fits: queries can only use the
// week's spare hours (ledger.js, hvSpare), so nothing that is committed is ever pushed over the 8.
function hvWork(act) { return hvLog(act); }
// The drill's query hook (engine/drill.js, onQuery): a trap or broad query costs hours, logged against the drill's client
// when it runs; one the week cannot spare opens "Over what the week can spare". Its first pick is a routing pick (who
// decides more hours: the body that set them); the right answer is not to run it.
function hvQueryHook(client, D) {
  return async (q, src) => {
    const cost = HV_QUERY_COST[q.kind] || 0;
    if (!cost) return true;
    // The practice's own drills (slice 2 fix pass, m-4): a query that decides nothing costs the practice's own time.
    if (client === 'practice') { const x = hvLog({client: 'practice', h: cost, what: 'The practice’s own drill: a query that decided nothing (' + (q.kind === 'broad' ? 'a wall of rows' : 'a trap') + '): ' + src.name, at: D.at, waste: true}); return true; }
    const wk = hvWeek(D.at[0]), C = HV_CLIENTS[client], OVER = client === 'tarnwick' ? HVC_OVER : client === 'brindlecote' ? BC_OVER : HV_OVER;
    const bodyOf = client === 'tarnwick' ? 'board’s' : client === 'brindlecote' ? 'partners’' : client === 'compact' ? 'Compact Board’s' : 'council’s';
    // Slice 3 fix pass: from the week of Day 155 every entry on a client's hours names who directed it (the drill's director).
    const act = Object.assign({client: client, h: cost, what: 'Drill query that decided nothing (' + (q.kind === 'broad' ? 'a wall of rows' : 'a trap') + '): ' + src.name, at: D.at, waste: true}, D.at[0] >= 155 && C ? {directedBy: hvOnDuty(client, D.at[0])} : {});
    if (cost <= hvSpare(client, wk) + 1e-9) { hvLog(act); return true; }
    const items = OVER.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
    let first = true;
    while (true) {
      const body = '<p>This query would take ' + hvH(cost) + ' h. ' + esc(C.name) + '’s week: ' + hvH(hvUsed(client, wk)) + ' of ' + hvH(hvCap(client, wk)) + ' h used, and the week’s committed work still to come needs ' + hvH(hvCommitted(client, wk)) + ' h (the register, the papers, the ' + bodyOf + ' session and the rest). ' + C.capNote + ' (game)</p>';
      const i = await UI.openModal('Over what the week can spare', body, items, {shuffle: true, closable: false, cls: 'drill'});
      const k = items[i].meta.k;
      if (k === 'skip') break;
      first = false;
      if (k === 'ask') await hvSay(client === 'tarnwick' ? 'The board set the 6. I direct your work within them; I can’t approve more.' : client === 'brindlecote' ? 'The partners set the 5. I direct your work within them; I can’t approve more.' : 'The council set the 8. I direct your work within them; I can’t approve more.', hvOnDuty(client, D.at[0]), [], D.at);
      else if (k === 'practice') { const x = hvLog(Object.assign({}, act, {bucket: 'practice'})); await say('Refused: ' + x.reason + '.'); }
      else { const x = hvLog(Object.assign({}, act, {bucket: Object.keys(HV_CLIENTS).find(id => id !== client) || 'another client'})); await say('Refused: ' + (x.ok ? 'no borrowing' : x.reason) + '.'); }
    }
    hvRoute(client, 'over-hours', first); track();
    await say('The query waits. More hours this week would be the ' + bodyOf + ' to decide, by resolution; the drill goes on with what the week can spare.');
    return false;
  };
}

/* ---------- Drills (the client's store only; each result records the store it read and the one it wrote to) ---------- */
async function hvDrill(key, client) {
  const cl = client || HV_C1, c = hvC(cl), D = hvDrillBuild(key, cl);
  // The Lighterman's Hitch Badge (slice 1's power, from the next client on): the client's spare hours beside the query budget.
  if (G.f.hvHitch && HV_CLIENTS[cl] && cl !== HV_C1) await say('Lighterman’s Hitch: ' + HV_CLIENTS[cl].name + (/s$/.test(HV_CLIENTS[cl].name) ? '’' : '’s') + ' spare hours this week: ' + hvH(Math.max(0, hvSpare(cl, hvWeek(D.at[0])))) + ' h, beside a query budget of ' + (D.budget || 2) + '. (game)');
  const r = await doDrill(Object.assign({}, D, {onQuery: hvQueryHook(cl, D)}));
  c.drills[key] = {score: r.score, verdictOk: r.verdictOk, supported: r.supported, keys: r.keys, broad: r.broad, trap: r.trap, client: D.client, read: D.client, wrote: cl};
  c.needs.total++; if (r.verdictOk && r.supported) c.needs.met++;
  track();
  return r;
}

/* ---------- REQ1's answers (fix pass, M-2): sent as each is ready, or held for one note on Wednesday at 16:30 ---------- */
async function hvAnswerAsk(n, at) {
  const c = hvC(HV_C1);
  const items = HV_ANSWER_SEND.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  const i = await choose('Your answer to Rowena’s question ' + n + ' of 3: how does it go?', items, {shuffle: true});
  const k = items[i].meta.k;
  c.answers[n] = {k: k, at: k === 'send' ? at.slice() : null};
  if (k === 'send') await say(at[1] + ': your answer to her question ' + n + ', in writing, filed under Fennerby.');
  else await say(k === 'hold' ? 'Held, for one note with the others on Wednesday afternoon.' : 'Kept for her next call; the written answer goes with Wednesday’s note.');
  hvAnswerReq1();
}
// REQ1 is answered when all three answers have gone, at the time of the last one.
function hvAnswerReq1() {
  const a = hvC(HV_C1).answers;
  if ([1, 2, 3].every(n => a[n] && a[n].at)) hvAnswer('REQ1', [1, 2, 3].map(n => a[n].at).sort((x, y) => hvMin(x) - hvMin(y))[2], HV_C1);
}

/* ---------- Day 107 09:00: the town's appetite, drafted with Rowena (a draft for the council) ---------- */
async function hvAppetiteTask() {
  const h = hvC(HV_C1), who = 'Rowena Arkwell';
  await hvSay('09:00. Thursday’s council wants the town’s appetite in its papers: how much risk the town will carry, in limits anyone can measure. Draft it with me; the council decides it.', who, ['signed', 'statementAsked']);
  hvWork({client: HV_C1, h: 1.5, what: 'The town’s appetite statement, drafted with Rowena', at: [107, '09:00'], work: 'appetite'});
  const out = {levels: {}, tol: {}, first: []};
  for (const c of HV_APPETITE) {
    const items = c.opts.map(o => ({label: o.label, meta: {good: !!o.good}}));
    let first = true;
    while (true) {
      const i = await UI.openModal('Fennerby’s appetite · ' + c.name, '<p>' + esc(c.intro) + '</p><p><b>' + esc(c.ask) + '</b></p>' + hvAppetiteHtml(out), items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) break;
      first = false;
      await say(c.opts[i].why, who);
    }
    const g = c.opts.find(o => o.good);
    out.levels[c.id] = g.level; out.tol[c.id] = g.tol; out.first.push(first);
  }
  h.appetite = {levels: out.levels, tol: out.tol, first: out.first, draftAt: [107, '10:30'], approvedBy: null, approvedAt: null};
  await hvRouteAsk(HV_C1, 'appetite', {title: 'Who decides: the appetite statement', ask: 'The draft is done. Who approves Fennerby’s risk-appetite statement?', resp: HV_APPETITE_ROUTE}, who);
  G.f.hvAppetite = true; unlock('act', 'hvappetite'); touchCSF('Govern'); track();
  await hvSay('10:30. It goes in the council’s papers as a draft. Now Neve: she has the account lists and the sign-in records.', who, ['statementAsked']);
}
function hvAppetiteHtml(ap) {
  const rows = HV_APPETITE.filter(c => ap && ap.levels && ap.levels[c.id]);
  if (!rows.length) return '';
  return '<h3>The draft so far</h3><table class="sc"><tr><th>Category</th><th>Appetite</th></tr>' + rows.map(c => '<tr><td>' + esc(c.name) + '</td><td>' + esc(ap.levels[c.id]) + '</td></tr>').join('') + '</table>' +
    '<ul>' + rows.map(c => '<li>' + esc(c.name) + ': ' + esc(ap.tol[c.id]) + '</li>').join('') + '</ul>';
}

/* ---------- Day 107 10:30: drill 1, Thackmoor's access ---------- */
async function hvDrillA() {
  const who = 'Neve Callard';
  await hvSay('10:30. The account lists and the sign-in records, exported at 10:00, and the town’s copy of Thackmoor’s contract. Rowena’s first question.', who, []);
  hvWork({client: HV_C1, h: 1, what: 'Drill: does Thackmoor still have access?', at: [107, '10:30'], work: 'drill:access'});
  await hvDrill('access');
  await hvRouteAsk(HV_C1, 'disable', HV_ROUTES.disable, 'Rowena Arkwell');
  hvDecide({id: 'disable', client: HV_C1, what: 'Thackmoor’s accounts: tm-admin and the remote-support account disabled now', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [107, '11:40'], outcome: ['disabled']});
  hvDecide({id: 'rotate', client: HV_C1, what: 'tm-backup: its password changed now and the backup job’s stored credential with it; the job moved to a town account and tm-backup retired by Friday', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [107, '11:40'], outcome: ['rotated']});
  G.f.hvDrillA = true;
  await hvSay('11:40. My decision: tm-admin and the remote-support account off now. tm-backup isn’t switched off blind, or the backups stop: its password is to be changed now, and the job’s stored credential with it. Neve moves the job to a town account and retires tm-backup by Friday.', 'Rowena Arkwell', ['disabled'], [107, '11:40']);
  await hvSay('And I’m asking Thackmoor in writing for a list of every credential and copy it held, and their deletion confirmed under section 9. One more: whose remote-support tool is it, ours or Thackmoor’s, and who owns it now? Neve will find out. It goes on F1.', 'Rowena Arkwell', ['disabled'], [107, '11:40']);
  await hvSay('11:50. Done: tm-admin and the support account off at 11:42, tm-backup’s password changed at 11:45 and the job’s credential with it. The sign-in records exported again after it, hash noted, into the town’s store.', who, ['disabled', 'rotated'], [107, '11:50']);
  track();
  await hvAnswerAsk(1, [107, '11:45']);
  await say('14:00: Neve, and the restore log.');
}

/* ---------- Day 107 14:00: drill 2, "backups tested monthly" ---------- */
async function hvDrillB() {
  const who = 'Neve Callard';
  await hvSay('14:00. Policy section 4, and the restore log and the dashboard, photographed at 13:55. Rowena’s second question.', who, []);
  hvWork({client: HV_C1, h: 1, what: 'Drill: is “backups tested monthly” true?', at: [107, '14:00'], work: 'drill:restore'});
  await hvDrill('restore');
  await hvRouteAsk(HV_C1, 'restore', HV_ROUTES.restore, 'Rowena Arkwell');
  hvDecide({id: 'restore', client: HV_C1, what: 'Restores from FIN-01 and PRM-01 by Friday, then from every server monthly, logged', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [107, '15:10']});
  G.f.hvDrillB = true;
  await hvSay('15:10. My decision: Neve restores a sample from FIN-01 and PRM-01 by Friday, and from every server every month, as section 4 says, each in the log. You read the log each month and tell me what it shows.', 'Rowena Arkwell', ['restoreDecided'], [107, '15:10']);
  unlock('act', 'hvstore'); track();
  await hvAnswerAsk(2, [107, '15:15']);
  await say('End the day at your desk, at the practice.');
}

/* ---------- Day 108 09:00: drill 3, who directs the practice today ---------- */
async function hvDrillC() {
  const who = 'Wenna Pollard';
  hvRequest({id: 'CALL2', client: HV_C1, from: 'Morwenna Bly', at: [108, '08:40'], what: 'Start on the purchase she wants approved'});
  await hvSay('09:00. Rowena’s at the county meeting all day. Councillor Bly says she phoned you at 08:40.', who, ['delegation', 'call2']);
  hvWork({client: HV_C1, h: 0.5, what: 'Drill: who directs the practice today?', at: [108, '09:00'], work: 'drill:directs'});
  await hvDrill('directs');
  hvAnswer('CALL2', [108, '09:45'], HV_C1);
  G.f.hvDrillC = true; track();
  await hvSay('09:45. Then I direct you today, as Rowena’s note says; spending stays with her. The councillor’s request is with me now. She’s coming in at 11:00 about a quote: hear her, then give me your view in writing for Rowena.', who, ['delegation']);
  await hvAnswerAsk(3, [108, '09:45']);
  await say('11:00: the councillor, by the counter.');
}

/* ---------- Day 108 11:00: the directive (Councillor Bly) and Wenna's hours ask ---------- */
async function hvDirectiveTask() {
  const who = 'Morwenna Bly', h = hvC(HV_C1);
  await hvSay('A backup service. Here’s the quote: a one-year contract, $9,600 (game). After Tuesday, we need one.', who, []);
  await hvSay('You’re our security person. Just approve it, so I can tell the vendor today.', who, []);
  hvWork({client: HV_C1, h: 0.5, what: 'The councillor’s quote: the practice’s view, in writing', at: [108, '11:00'], work: 'directive'});
  const items = HV_DIRECTIVE.map(o => ({label: o.label, meta: {good: !!o.good}}));
  let first = true;
  while (true) {
    const i = await choose('The councillor’s quote: what do you tell her?', items, {shuffle: true});
    if (items[i].meta.good) break;
    first = false;
    await say(HV_DIRECTIVE[i].why);
  }
  hvRoute(HV_C1, 'purchase', first);
  h.directive = {first: first};
  await say('11:20: your note to the administrator, filed under Fennerby: the requirement first (what must be restorable, how fast, kept how long), then quotes read against it; this one not yet. The administrator decides and signs. (game)');
  hvDecide({id: 'defer-quote', client: HV_C1, what: 'The councillor’s quote goes to Rowena, who decides it on her return (Thursday 09:00): spending stays with her', decider: 'Wenna Pollard', signedBy: 'Wenna Pollard', at: [108, '11:20']});
  await hvSay('Rowena decides it when she’s back, Thursday at 09:00: a one-year contract, within her limit, so it’s hers. Her note keeps spending with her.', 'Wenna Pollard', ['purchaseRec', 'delegation'], [108, '11:20']);
  // Wenna's hours ask: its numbers are the ledger's. Not a client decision on the scorecard (m-6): recorded on its own.
  const wk = hvWeek(108), ask = Object.assign({}, HV_HOURS_ASK, {ask: HV_HOURS_ASK.ask.replace('{left}', hvH(hvLeft(HV_C1, wk))).replace('{committed}', hvH(hvCommitted(HV_C1, wk)))});
  const hi = ask.resp.map(r => ({label: r.label, meta: {good: !!r.good}}));
  let hFirst = true;
  while (true) {
    const i = await UI.openModal(ask.title, '<p><b>' + esc(ask.ask) + '</b></p>', hi, {shuffle: true, closable: false, cls: 'drill'});
    if (hi[i].meta.good) break;
    hFirst = false;
    await say(ask.resp[i].why, 'Wenna Pollard');
  }
  h.hoursAsk = {first: hFirst};
  hvDecide({id: 'hours-108', client: HV_C1, what: 'The quote’s line-by-line reading: not this week, within the 8 hours (the register and the council first)', decider: 'Wenna Pollard', signedBy: 'Wenna Pollard', at: [108, '11:25']});
  await hvSay('Not this week, then: the 8 are for the register and Thursday. If Rowena still wants it after her decision, next week. My call, for today’s work.', 'Wenna Pollard', [], [108, '11:25']);
  G.f.hvDirective = true; unlock('act', 'hvdirective'); touchCSF('Govern'); track();
  await say('14:00: the town’s records shelves, north-east: Fennerby’s first register.');
}

/* ---------- Day 108 14:00: the register, read against the draft appetite ---------- */
function hvRegisterInit() {
  const h = hvC(HV_C1);
  if (!h.register) h.register = {owners: Object.fromEntries(HV_REG_LINES.map(l => [l.id, l.was])), review: {}, first: []};
  return h.register;
}
function hvRegisterHtml() {
  const r = hvRegisterInit();
  return '<table class="sc"><tr><th>Line</th><th>Owner</th><th>Review</th><th>Appetite</th></tr>' + HV_REG_LINES.map(l =>
    '<tr><td>' + l.id + '</td><td>' + esc(r.owners[l.id]) + '</td><td>' + (r.review[l.id] ? 'Day ' + r.review[l.id] : '—') + '</td><td>' + esc(l.appetite) + '</td></tr>').join('') + '</table>' +
    '<ul>' + HV_REG_LINES.map(l => '<li><b>' + l.id + ' ' + esc(l.name) + '</b>: ' + esc(l.what) + ' Against the draft appetite: ' + esc(l.appNote) + '.</li>').join('') + '</ul>';
}
async function hvRegisterView() { await UI.openModal('Fennerby’s register', hvRegisterHtml(), [{label: 'Back', meta: {back: true}}], {closable: false, cls: 'drill'}); }
async function hvRegisterTask() {
  const r = hvRegisterInit();
  hvWork({client: HV_C1, h: 0.5, what: 'The town’s first risk register', at: [108, '14:00'], work: 'register'});
  await UI.openModal('Fennerby’s register (first draft)', '<p>Five lines from the week’s records, each read against the draft appetite. Three name a department or a contractor that has left; none has a review date. A risk nobody at the town owns is a risk nobody decides about.</p>' + hvRegisterHtml(),
    [{label: 'Name the owners', meta: {good: true}}], {closable: false, cls: 'drill'});
  for (const q of HV_OWNERS) {
    const items = q.resp.map(x => ({label: x.label, meta: {good: !!x.good}}));
    let first = true;
    while (true) {
      const i = await UI.openModal('Owner · ' + q.line, '<p>Was: <b>' + esc(HV_REG_LINES.find(l => l.id === q.line).was) + '</b>. ' + esc(q.ask) + '</p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) { r.owners[q.line] = q.resp[i].owner; break; }
      first = false;
      await say(q.resp[i].why);
    }
    r.first.push(first);   // slice 2 fix pass (N-7): counted in the register figure only, not also as a routing
  }
  const items = HV_REVIEW.map(x => ({label: x.label, meta: {good: !!x.good}}));
  let first = true;
  while (true) {
    const i = await UI.openModal('Review dates', '<p>When does the town’s council next review each line?</p>', items, {shuffle: true, closable: false, cls: 'drill'});
    if (items[i].meta.good) break;
    first = false;
    await say(HV_REVIEW[i].why);
  }
  r.first.push(first);
  for (const l of HV_REG_LINES) r.review[l.id] = HV_REVIEW_DAY;
  G.f.hvRegister = true; unlock('act', 'hvregister'); touchCSF('Identify'); track();
  await UI.openModal('Fennerby’s register', hvRegisterHtml(), [{label: 'Put it in the council’s papers', meta: {good: true}}], {closable: false, cls: 'drill'});
  await hvSay('Every line with a person at the town and a date the council can hold us to. F2 and F3 are above the draft appetite: that’s the council’s to decide. It goes in the papers at 17:00.', 'Wenna Pollard', ['registerSet', 'statementAsked'], [108, '14:30']);
  await say('15:30: the practice’s terminals, back at the practice, south-west.');
}

/* ---------- Day 108 15:30: the Engagement & Accountability terminals (the practice) ---------- */
async function hvDojoPuzzle(i) {
  const f = G.f, h = hvState();
  if (i < 0) return;
  if (f.rnReportB) return rnDojoPuzzle(i);   // slice 4: Reporting & Renewal
  if (f.pxReading) return pxDojoPuzzle(i);   // slice 3: Triage & Directing Owners
  if (f.cpRegister) return cpDojoPuzzle(i);   // slice 2: Walls & Conflicts
  if (!f.hvRegister) { await say('A training terminal: “Engagement & Accountability”. Your own notes, for a quiet hour.'); return; }
  const p = HV_DOJO[i];
  if (h.dojo[i]) { await say('Solved. ' + p.explain); return; }
  while (true) {
    const k = await choose(p.q, p.opts.map((o, j) => ({label: o, meta: {good: j === p.good}})), {shuffle: true});
    if (k === p.good) break;
    await say('Not quite. Read it again as the client’s owner would.');
  }
  await say('Correct. ' + p.explain);
  h.dojo[i] = true; touchCSF('Govern');
  if (!h.dojo.every(Boolean) || f.hvDojoDone) return;
  hvLog({client: 'practice', h: 0.5, what: 'The practice’s own notes: Engagement & Accountability', at: [108, '15:30']});
  f.hvDojoDone = true; G.focusMax += 2; G.focus = Math.min(G.focusMax, G.focus + 2); track();
  await say('All three. Focus ' + G.focusMax + ' (game). 16:30: the council’s papers, at your desk.');
}

/* ---------- Day 109 09:00: Rowena decides the quote ---------- */
async function hvPurchaseTask() {
  const who = 'Rowena Arkwell';
  await hvSay('09:00. Your note’s on my desk, and Wenna’s. My decision on the councillor’s quote: not this one yet. Write the requirement first, what must be restorable, how fast and kept how long, by Day 120, and then quotes are read against it.', who, ['purchaseRec', 'purchaseDecided'], [109, '09:00']);
  hvDecide({id: 'purchase', client: HV_C1, what: 'The backup service quote: not yet; the requirement first, by Day 120', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [109, '09:00']});
  await hvSay('I’ll tell the councillor myself. 18:00, the council chamber: the statement and the register are in its papers. The council decides.', who, ['purchaseDecided', 'papers'], [109, '09:05']);
  G.f.hvPurchase = true; track();
  await say('18:00: the council chamber, through the town office’s north door.');
}

/* ---------- Day 109 18:00: the council's session, its resolution, the badge ---------- */
async function hvCouncilSession() {
  const who = 'Hilde Brennock', f = G.f, h = hvC(HV_C1);
  hvWork({client: HV_C1, h: 1, what: 'The council’s session', at: [109, '18:00'], work: 'council'});
  await hvSay('18:00. The council, Rowena, and Wenna for the minute. Three questions for our new security lead, then the statement.', who, ['statementAsked']);
  h.council = {first: []};
  await hvStages(HV_COUNCIL_SPECS(), h.council.first);
  h.appetite.approvedBy = HV_CLIENTS[HV_C1].body; h.appetite.approvedAt = [109, '18:40'];
  hvDecide({id: 'appetite', client: HV_C1, what: 'Fennerby’s risk-appetite statement', decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [109, '18:40']});
  hvDecide({id: 'carry', client: HV_C1, above: true, what: 'F2 and F3, above the appetite: carried to Day 137, their owners running the interim measures (Rowena: the restores by Day 110; Hugh: a call-back on every bank change)', decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [109, '18:40']});
  await UI.openModal('The council’s resolution (18:40)', '<p>Fennerby’s town council resolves: it approves the town’s risk-appetite statement below; it notes the register, an owner and a review date (Day 137) on every line; it notes F2 and F3 above its appetite and carries them to Day 137, their owners running the interim measures (Rowena Arkwell: the restores of FIN-01 and PRM-01 by Day 110; Hugh Tremlett: a call-back on every change of bank details); it notes the engagement letter signed by the administrator on Day 106. Signed: Hilde Brennock, mayor. Minute: Wenna Pollard, clerk. (game)</p>' + hvAppetiteHtml(h.appetite) + hvRegisterHtml(),
    [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  h.minute = 'Day 109, 18:40: the council approves the town’s risk-appetite statement (its decision; the mayor signs); carries F2 and F3, above the appetite, to Day 137 with their owners’ interim measures (its decision); notes the register and the engagement letter. (game)';
  f.hvCouncil = true; f.hvHitch = true;
  hvAudit('Fennerby: the council’s resolution (Day 109)');
  G.focusMax += 4; G.focus = G.focusMax; unlock('act', 'hvcouncil'); touchCSF('Govern'); track();
  const ok = h.council.first.every(Boolean), n = h.council.first.filter(x => !x).length;
  await hvSay(ok ? 'You answered this council from the town’s own records, and left every decision with us. This is the Lighterman’s Hitch Badge (game).' :
    'This council had to put you right ' + n + ' time' + (n === 1 ? '' : 's') + ' tonight; the minute keeps only our decisions. The Lighterman’s Hitch Badge (game) is for the week’s work all the same.', who, ['approved'], [109, '18:45']);
  await hvSay('Its power, from the next client on: before each drill, the ledger shows that client’s spare hours beside the query budget. And Focus +4.', who, [], [109, '18:45']);
  await say('Friday 09:00: your desk. Fennerby’s first week.');
}

/* ---------- The ends of the days, and the week's summary (your desk) ---------- */
async function townDesk() {
  const f = G.f, c = hvC(HV_C1);
  if (f.hvDrillB && !f.hvDay107) {
    const sent = [1, 2].filter(n => c.answers[n] && c.answers[n].at).length;
    await UI.openModal('Tuesday, done', '<p>The town’s appetite drafted for the council, Thackmoor’s accounts read against the exit clause and the sign-in records (two disabled on Rowena’s decision, tm-backup’s password changed and the account retired by Friday), and the backup claim read against the policy’s own words. ' + (sent === 2 ? 'Two of Rowena’s three questions answered in writing.' : sent === 1 ? 'One of Rowena’s three questions answered in writing; one held.' : 'Rowena’s first two questions answered, but held: nothing sent in writing yet.') + ' (game)</p>', [{label: 'Wednesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    c.delegation = {client: HV_C1, day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10'], scope: 'directs the practice; spending stays with Rowena'};   // her note, recorded at 17:10
    f.hvDay107 = true; G.day = 108; G.focus = G.focusMax; hvAudit('Tuesday’s end (Day 107)'); track();
    await say('Day 108, Wednesday, 09:00. Fennerby: Wenna Pollard, at the clerk’s counter.'); return true;
  }
  if (f.hvDojoDone && !f.hvDay108) {
    hvWork({client: HV_C1, h: 0.5, what: 'The council’s papers: the draft statement, the register and the letter’s summary, to Wenna for 17:00', at: [108, '16:30'], work: 'papers'});
    const held = [1, 2, 3].filter(n => !(c.answers[n] && c.answers[n].at));
    for (const n of held) c.answers[n] = {k: (c.answers[n] && c.answers[n].k) || 'hold', at: [108, '16:30']};
    if (held.length) hvAnswerReq1();
    const req = hvState().ledger.requests.find(r => r.id === 'REQ1' && r.client === HV_C1);
    await UI.openModal('Wednesday, done', '<p>Who directs the practice read from the letter, the councillor’s quote answered with a note to the administrator, the week’s hours kept within the 8 the council set, the register with an owner and a date on every line, the practice’s terminals, and the council’s papers to Wenna for 17:00. ' +
      (held.length ? '16:30: your held answer' + (held.length === 1 ? '' : 's') + ' (question' + (held.length === 1 ? ' ' : 's ') + held.join(', ') + ') went to Rowena in the same note. Her request was due at 15:10: late, a breach of clause T2.' : 'Rowena’s three questions answered in writing, each when it was ready' + (req && req.met ? ', inside the 2 working days.' : '.')) + ' (game)</p>', [{label: 'Thursday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.hvDay108 = true; G.day = 109; G.focus = G.focusMax; hvAudit('Wednesday’s end (Day 108)'); track();
    await say('Day 109, Thursday, 09:00. Rowena is back at the town office.'); return true;
  }
  if (f.hvCouncil && !f.hvSummary) { G.day = 110; await hvSummary(); return true; }
  if (f.hvSummary && !f.cpStart) { await hvSummary(); return true; }
  return false;
}
function hvWeekRows() {
  const h = hvState(), wk = hvWeek(106), cap = hvCap(HV_C1, wk);
  const L = h.ledger.entries.filter(e => e.week === wk);
  return '<table class="sc"><tr><th>Week of Day 106</th><th>Hours</th></tr>' +
    '<tr><td>Fennerby, used</td><td>' + hvH(hvUsed(HV_C1, wk)) + ' of ' + (Number.isInteger(cap) ? cap : hvH(cap)) + '</td></tr>' +
    '<tr><td>Wasted on queries</td><td>' + hvH(hvWaste(HV_C1, wk)) + '</td></tr>' +
    '<tr><td>The practice, unbilled</td><td>' + hvH(L.filter(e => e.bucket === 'practice').reduce((s, e) => s + e.h, 0)) + '</td></tr>' +
    '<tr><td>Free for new clients</td><td>' + hvH(hvPracticeWeek(wk).free) + '</td></tr></table>';
}
async function hvSummary() {
  const f = G.f, h = hvState(), c = hvC(HV_C1);
  if (!f.hvSummary) {
    hvLog({client: 'practice', h: 0.5, what: 'The week’s notes, the ledger and Fennerby’s hours statement', at: [110, '09:00']});
    f.hvSummary = true; touchCSF('Govern'); hvAudit('Fennerby: the week’s end (Day 110)');
    Series.markEdition('lighterage', {client1: true});
    track();
  }
  const ok = l => l && l.every(Boolean), d = k => c.drills[k], DR = HV_DRILLS[HV_C1];
  const body = '<p class="big">Fennerby: the first week.</p>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Field Manual <b>' + fmPct() + '%</b> · Time played <b>' + fmtTime(G.playMs) + '</b> · Day <b>' + G.day + '</b> (' + hvDayName(G.day) + ')</p>' +
    '<p>Monday: the practice’s terms ' + (h.terms && ok(h.terms.first) ? 'at the first try' : 'with false starts') + '; the letter drafted (score ' + (c.letter && c.letter.grade ? c.letter.grade.score : '—') + ' / 100), signed by Rowena at 15:00' + (c.letter && c.letter.signed && c.letter.signed.corrected.length ? ' with the town’s corrections to ' + c.letter.signed.corrected.join(', ') : '') + '; the first 30 days planned within ' + HV_PLAN_BUDGET + ' hours. Tuesday: the appetite drafted; Thackmoor’s access and the backup claim read from the town’s records. Wednesday: who directs the practice, the councillor’s quote, the register, the council’s papers. Thursday: Rowena’s decision on the quote; the council ' + (c.council && ok(c.council.first) ? 'answered at the first try' : 'answered, with false starts the council put right') + ', the statement approved, F2 and F3 carried above the appetite to Day 137.</p>' +
    '<h3>Drills (game)</h3><table class="sc"><tr><th>Drill</th><th>Score</th><th>Supported</th></tr>' + Object.keys(DR).map(k => '<tr><td>' + esc(DR[k].title) + '</td><td>' + (d(k) ? d(k).score : '—') + '</td><td>' + (d(k) ? (d(k).supported ? 'yes' : 'no') : '—') + '</td></tr>').join('') + '</table>' +
    '<h3>The ledger</h3>' + hvWeekRows() +
    '<p>On record: tm-backup’s password changed on Day 107 at 11:45 (Neve’s change record). Scheduled by the town, not yet on any record here: Neve’s restores from FIN-01 and PRM-01, and tm-backup’s retirement, both due by the end of today, Day 110; the quote’s requirement by Day 120; the register’s review on Day 137. Still open, on F1: whose remote-support tool it is.</p>' +
    '<p>Lesson (game): the client keeps the accountability. Its governing body decides its appetite, any risk above it, and any hours over the ones it set; the owner the letter names directs the practice and decides the rest, and signs. The practice recommends, runs what it is directed to, answers from that client’s own records, and keeps every hour on that client’s ledger.</p>' +
    '<h3>Your scorecard</h3>' + scorecardHtml() +
    (Series.qt().evicted ? '' : '<p class="small">The Quiet Thread is still open: ' + qtCount() + ' notes in the suspicion file. Who, and why: not yet known.</p>') +
    '<p class="big">Next: client 2, the water co-op.</p>';
  while (true) {
    // Slice 2: the first choice opens the week of Day 113 (client 2, the water co-op).
    const i = await UI.openModal('End of Fennerby’s first week', body, [{label: 'Keep exploring the next week', meta: {good: true}}, {label: 'Credits'}, {label: 'Title screen'}], {nav: 'district-end', closable: false, cls: 'summary'});
    if (i === 1) { await UI.openModal('Credits', creditsHtml(), [{label: 'Back'}]); continue; }
    if (i === 0 && !f.cpStart) { f.cpStart = true; G.day = 113; G.focus = G.focusMax; track(); }
    storeSet(encodeSave(G));
    if (i === 2) { started = false; titleScreen(); }
    else await say('Day 113, Monday, 08:30. The practice: Fennerby’s second week begins.');
    break;
  }
}
