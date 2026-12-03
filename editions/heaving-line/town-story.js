/* ============================================================
   UPTIME · editions/heaving-line/town-story.js
   Client 1, Fennerby (Days 107 to 110): the town's appetite statement drafted
   with Rowena (a draft for the town's own council), the three drills (from
   Fennerby's own store), each decision routed to its decider (first pick
   scored), the directive and the hours it would take, the register, the
   practice's terminals, Rowena's decision on the quote, the council's session
   (answered as sent) and its resolution, the Lighterman's Hitch Badge, and the
   week's summary ("Next: client 2, the water co-op").
   The council approves the town's appetite and decides risk above it; Rowena
   (or Wenna, acting for her under her written delegation) directs the practice
   and decides the town's operations; each register line's owner decides about
   it; the practice recommends, keeps the register and the ledger, and signs
   nothing.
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
  if (!f.hvDay108) return at('End the day at your desk.', 'hvpractice', 13, 6);
  if (!f.hvPurchase) return at('Thursday 09:00: Rowena, back at the town office: the quote.', 'hvtown', 3, 2);
  if (!f.hvCouncil) return at('18:00: the council chamber, through the town office’s north door: Mayor Brennock.', 'hvcouncil', 8, 4);
  if (!f.hvSummary) return at('Friday 09:00: your desk: Fennerby’s first week.', 'hvpractice', 13, 6);
  return {text: 'Fennerby’s first week done. Next: client 2, the water co-op.', done: true};
}

/* ---------- Hours: every action on its client's ledger; over needs the owner's written approval first ---------- */
// Before an action: if it would take the client's week past its bought hours, the practice asks for written approval first,
// or the action waits. Town work never goes on the practice's own time or on another client's hours (hvLog refuses both).
async function hvSpend(act, who) {
  let r = hvLog(act);
  while (!r.ok && r.reason === 'over') {
    const items = [
      {label: 'Ask ' + who + ' in writing for ' + hvH(r.over) + ' more hours first', meta: {good: true, k: 'ask'}},
      {label: 'Put the extra on the practice’s own time instead', meta: {k: 'practice'}},
      {label: 'Leave it: the work waits for next week', meta: {k: 'wait'}}];
    const i = await UI.openModal('Over the hours bought', '<p>' + esc(act.what) + ' would take ' + HV_CLIENTS[act.client].name + '’s week to ' + hvH(hvUsed(act.client, hvWeek(act.at[0])) + act.h) + ' of ' + (HV_CLIENTS[act.client].bought + hvApproved(act.client, hvWeek(act.at[0]))) + ' hours. The letter: more only with the administrator’s written approval first. (game)</p>', items, {shuffle: true, closable: false, cls: 'drill'});
    const k = items[i].meta.k;
    if (k === 'practice') { const x = hvLog(Object.assign({}, act, {bucket: 'practice'})); await say('Refused: ' + x.reason + '.'); continue; }
    if (k === 'wait') return {ok: false, reason: 'waits'};
    hvApprove(act.client, hvWeek(act.at[0]), r.over, who, act.at, true);
    await say(who + ' approves ' + hvH(r.over) + ' more hours this week, in writing, at ' + act.at[1] + '. Her decision. (game)');
    r = hvLog(act);
  }
  return r;
}

/* ---------- Drills (Fennerby's store only) ---------- */
async function hvDrill(key) {
  const h = hvState(), D = hvDrillBuild(key, 'fennerby');
  const r = await doDrill(D);
  h.drills[key] = {score: r.score, verdictOk: r.verdictOk, supported: r.supported, keys: r.keys, client: D.client};
  h.needs.total++; if (r.verdictOk && r.supported) h.needs.met++;
  track();
  return r;
}

/* ---------- Day 107 09:00: the town's appetite, drafted with Rowena (a draft for the council) ---------- */
async function hvAppetiteTask() {
  const h = hvState(), who = 'Rowena Arkwell';
  await hvSay('09:00. Thursday’s council wants the town’s appetite in its papers: how much risk the town will carry, in limits anyone can measure. Draft it with me; the council decides it.', who, ['signed']);
  await hvSpend({client: 'fennerby', h: 1.5, what: 'The town’s appetite statement, drafted with Rowena', at: [107, '09:00']}, 'Rowena Arkwell');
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
  await hvRouteAsk('appetite', {title: 'Who decides: the appetite statement', ask: 'The draft is done. Who approves Fennerby’s risk-appetite statement?', resp: HV_APPETITE_ROUTE}, who);
  G.f.hvAppetite = true; unlock('act', 'hvappetite'); touchCSF('Govern'); track();
  await hvSay('10:30. It goes in Thursday’s papers as a draft. Now Neve: she has the account lists.', who, []);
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
  await hvSay('10:30. The account lists, exported at 10:00, and the town’s copy of Thackmoor’s contract. Rowena’s first question.', who, []);
  await hvSpend({client: 'fennerby', h: 1, what: 'Drill: does Thackmoor still have access?', at: [107, '10:30']}, 'Rowena Arkwell');
  await hvDrill('access');
  await hvRouteAsk('disable', HV_ROUTES.disable, 'Rowena Arkwell');
  hvDecide({id: 'disable', client: 'fennerby', what: 'Thackmoor’s accounts: tm-admin and the remote-support account disabled; tm-backup retired by Friday', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [107, '11:40']});
  G.f.hvDrillA = true;
  await hvSay('11:40. My decision: tm-admin and the remote-support account off now. tm-backup isn’t switched off blind, or the backups stop: Neve moves the job to a town account and retires it by Friday. And I’m writing to Thackmoor for its word, in writing, that every credential is back.', 'Rowena Arkwell', ['disabled'], [107, '11:40']);
  await hvSay('11:50. Done, and the sign-in records exported after it, hash noted, into the town’s store.', who, ['disabled'], [107, '11:50']);
  hvAnswer('REQ1', [107, '11:45']);
  track();
  await say('11:45: your answer to her first question, in writing, filed under Fennerby. 14:00: Neve, and the restore log.');
}

/* ---------- Day 107 14:00: drill 2, "backups tested monthly" ---------- */
async function hvDrillB() {
  const who = 'Neve Callard';
  await hvSay('14:00. Policy section 4, and the restore log, read at 14:00. Rowena’s second question.', who, []);
  await hvSpend({client: 'fennerby', h: 1, what: 'Drill: is “backups tested monthly” true?', at: [107, '14:00']}, 'Rowena Arkwell');
  await hvDrill('restore');
  await hvRouteAsk('restore', HV_ROUTES.restore, 'Rowena Arkwell');
  hvDecide({id: 'restore', client: 'fennerby', what: 'Restores from FIN-01 and PRM-01 by Friday, then from every server monthly, logged', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [107, '15:10']});
  G.f.hvDrillB = true;
  await hvSay('15:10. My decision: Neve restores a sample from FIN-01 and PRM-01 by Friday, and from every server every month, as section 4 says, each in the log. You read the log each month and tell me what it shows.', 'Rowena Arkwell', ['restoreDecided'], [107, '15:10']);
  hvAnswer('REQ1', [107, '15:15']);
  unlock('act', 'hvstore'); track();
  await say('15:15: your answer to her second question, in writing. End the day at your desk, at the practice.');
}

/* ---------- Day 108 09:00: drill 3, who directs the practice today ---------- */
async function hvDrillC() {
  const who = 'Wenna Pollard';
  hvRequest({id: 'CALL2', client: 'fennerby', from: 'Morwenna Bly', at: [108, '08:40'], what: 'Start on the purchase she wants approved'});
  await hvSay('09:00. Rowena’s at the county meeting all day. Councillor Bly says she phoned you at 08:40.', who, ['delegation', 'call2']);
  await hvSpend({client: 'fennerby', h: 0.5, what: 'Drill: who directs the practice today?', at: [108, '09:00']}, 'Wenna Pollard');
  await hvDrill('directs');
  hvAnswer('CALL2', [108, '09:45']); hvAnswer('REQ1', [108, '09:45']);
  G.f.hvDrillC = true; track();
  await hvSay('09:45. Then I direct you today, as Rowena’s note says. The councillor’s request is with me now. She’s coming in at 11:00 about a quote: hear her, then give me your view in writing for Rowena.', who, ['delegation']);
  await say('09:45: your answer to Rowena’s third question, in writing. 11:00: the councillor, by the counter.');
}

/* ---------- Day 108 11:00: the directive (Councillor Bly) and the hours it would take ---------- */
async function hvDirectiveTask() {
  const who = 'Morwenna Bly', h = hvState();
  await hvSay('A backup service. Here’s the quote: $9,600 a year (game). After Tuesday, we need one.', who, []);
  await hvSay('You’re our security person. Just approve it, so I can tell the vendor today.', who, []);
  await hvSpend({client: 'fennerby', h: 0.5, what: 'The councillor’s quote: the practice’s view, in writing', at: [108, '11:00']}, 'Wenna Pollard');
  const items = HV_DIRECTIVE.map(o => ({label: o.label, meta: {good: !!o.good}}));
  let first = true;
  while (true) {
    const i = await choose('The councillor’s quote: what do you tell her?', items, {shuffle: true});
    if (items[i].meta.good) break;
    first = false;
    await say(HV_DIRECTIVE[i].why);
  }
  hvRoute('purchase', first);
  h.directive = {first: first};
  await say('11:20: your note to the administrator, filed under Fennerby: the requirement first (what must be restorable, how fast, kept how long), then quotes read against it; this one not yet. The administrator decides and signs. (game)');
  await hvSay('Rowena decides it when she’s back, Thursday at 09:00. It’s within her limit, so it’s hers.', 'Wenna Pollard', ['purchaseRec'], [108, '11:20']);
  await hvRouteAsk('hours', HV_HOURS_ASK, 'Wenna Pollard');
  await hvSay('Next week, then, after Rowena has decided on the quote. My call, for today.', 'Wenna Pollard', []);
  G.f.hvDirective = true; unlock('act', 'hvdirective'); touchCSF('Govern'); track();
  await say('14:00: the town’s records shelves, north-east: Fennerby’s first register.');
}

/* ---------- Day 108 14:00: the register ---------- */
function hvRegisterInit() {
  const h = hvState();
  if (!h.register) h.register = {owners: Object.fromEntries(HV_REG_LINES.map(l => [l.id, l.was])), review: {}, first: []};
  return h.register;
}
function hvRegisterHtml() {
  const r = hvRegisterInit();
  return '<table class="sc"><tr><th>Line</th><th>Owner</th><th>Review</th></tr>' + HV_REG_LINES.map(l =>
    '<tr><td>' + l.id + '</td><td>' + esc(r.owners[l.id].split(' ')[0]) + '</td><td>' + (r.review[l.id] ? 'Day ' + r.review[l.id] : '—') + '</td></tr>').join('') + '</table>' +
    '<ul>' + HV_REG_LINES.map(l => '<li><b>' + l.id + ' ' + esc(l.name) + '</b>: ' + esc(l.what) + '</li>').join('') + '</ul>';
}
async function hvRegisterView() { await UI.openModal('Fennerby’s register', hvRegisterHtml(), [{label: 'Back', meta: {back: true}}], {closable: false, cls: 'drill'}); }
async function hvRegisterTask() {
  const r = hvRegisterInit();
  await hvSpend({client: 'fennerby', h: 0.5, what: 'The town’s first risk register', at: [108, '14:00']}, 'Wenna Pollard');
  await UI.openModal('Fennerby’s register (first draft)', '<p>Five lines from the week’s records. Three name a department or a contractor that has left; none has a review date. A risk nobody at the town owns is a risk nobody decides about.</p>' + hvRegisterHtml(),
    [{label: 'Name the owners', meta: {good: true}}], {closable: false, cls: 'drill'});
  for (const q of HV_OWNERS) {
    const items = q.resp.map(x => ({label: x.label, meta: {good: !!x.good}}));
    let first = true;
    while (true) {
      const i = await UI.openModal('Owner · ' + q.line, '<p>Was: <b>' + esc(HV_REG_LINES.find(l => l.id === q.line).was) + '</b>. ' + esc(q.ask) + '</p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) { r.owners[q.line] = q.resp[i].label.split(',')[0].split(':')[0]; break; }
      first = false;
      await say(q.resp[i].why);
    }
    r.first.push(first); hvRoute('owner-' + q.line, first);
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
  await UI.openModal('Fennerby’s register', hvRegisterHtml(), [{label: 'Put it in Thursday’s papers', meta: {good: true}}], {closable: false, cls: 'drill'});
  await hvSay('Every line with a person at the town and a date the council can hold us to. It goes in Thursday’s papers.', 'Wenna Pollard', ['registerSet'], [108, '14:30']);
  await say('15:30: the practice’s terminals, back at the practice, south-west.');
}

/* ---------- Day 108 15:30: the Engagement & Accountability terminals (the practice) ---------- */
async function hvDojoPuzzle(i) {
  const f = G.f, h = hvState();
  if (i < 0) return;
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
  await say('All three. Focus ' + G.focusMax + ' (game). End the day at your desk.');
}

/* ---------- Day 109 09:00: Rowena decides the quote ---------- */
async function hvPurchaseTask() {
  const who = 'Rowena Arkwell';
  await hvSay('09:00. Your note’s on my desk, and Wenna’s. My decision on the councillor’s quote: not this one yet. Write the requirement first, what must be restorable, how fast and kept how long, by Day 120, and then quotes are read against it.', who, ['purchaseRec', 'purchaseDecided'], [109, '09:00']);
  hvDecide({id: 'purchase', client: 'fennerby', what: 'The backup service quote: not yet; the requirement first, by Day 120', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [109, '09:00']});
  await hvSay('I’ll tell the councillor myself. 18:00, the council chamber: bring the statement and the register. The council decides.', who, ['purchaseDecided'], [109, '09:05']);
  G.f.hvPurchase = true; track();
  await say('18:00: the council chamber, through the town office’s north door.');
}

/* ---------- Day 109 18:00: the council's session, its resolution, the badge ---------- */
async function hvCouncilSession() {
  const who = 'Hilde Brennock', f = G.f, h = hvState();
  const r = await hvSpend({client: 'fennerby', h: 2, what: 'The council’s session: the papers and the session', at: [109, '17:30']}, 'Rowena Arkwell');
  if (!r.ok) { await say('The session waits for the hours. Talk to the mayor again when you are ready.'); return; }
  await hvSay('18:00. The council, Rowena, and Wenna for the minute. Three questions for our new security lead, then the statement.', who, []);
  h.council = {first: []};
  await hvStages(HV_COUNCIL_SPECS(), h.council.first);
  h.appetite.approvedBy = 'Fennerby’s town council'; h.appetite.approvedAt = [109, '18:40'];
  hvDecide({id: 'appetite', client: 'fennerby', what: 'Fennerby’s risk-appetite statement', decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [109, '18:40']});
  await UI.openModal('The council’s resolution (18:40)', '<p>Fennerby’s town council resolves: it approves the town’s risk-appetite statement below; it notes the register, an owner and a review date (Day 137) on every line; it notes the engagement letter signed by the administrator on Day 106. Signed: Hilde Brennock, mayor. Minute: Wenna Pollard, clerk. (game)</p>' + hvAppetiteHtml(h.appetite) + hvRegisterHtml(),
    [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  h.minute = 'Day 109, 18:40: the council approves the town’s risk-appetite statement (its decision; the mayor signs); notes the register and the engagement letter. (game)';
  f.hvCouncil = true; f.hvHitch = true;
  hvAudit('Fennerby: the council’s resolution (Day 109)');
  G.focusMax += 4; G.focus = G.focusMax; unlock('act', 'hvcouncil'); touchCSF('Govern'); track();
  const ok = h.council.first.every(Boolean);
  await hvSay(ok ? 'You answered this council from the town’s own records, and left every decision with us. This is the Lighterman’s Hitch Badge (game).' :
    'This council had to put you right ' + h.council.first.filter(x => !x).length + ' time' + (h.council.first.filter(x => !x).length === 1 ? '' : 's') + ' tonight; the minute keeps only our decisions. The Lighterman’s Hitch Badge (game) is for the week’s work all the same.', who, ['approved'], [109, '18:45']);
  await hvSay('Its power, from the next client on: every request that reaches the practice arrives logged against its client, with its clause’s trigger time beside it. And Focus +4.', who, []);
  await say('Friday 09:00: your desk. Fennerby’s first week.');
}

/* ---------- The ends of the days, and the week's summary (your desk) ---------- */
async function townDesk() {
  const f = G.f;
  if (f.hvDrillB && !f.hvDay107) {
    await UI.openModal('Tuesday, done', '<p>The town’s appetite drafted for the council, Thackmoor’s accounts read against the exit clause (two disabled on Rowena’s decision, the third retired by Friday), and the backup claim read against the policy’s own words. Two of Rowena’s three questions answered in writing. (game)</p>', [{label: 'Wednesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    hvState().delegation = {client: 'fennerby', day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10']};   // her note, recorded at 17:10
    f.hvDay107 = true; G.day = 108; G.focus = G.focusMax; hvAudit('Tuesday’s end (Day 107)'); track();
    await say('Day 108, Wednesday, 09:00. Fennerby: Wenna Pollard, at the clerk’s counter.'); return true;
  }
  if (f.hvDojoDone && !f.hvDay108) {
    await UI.openModal('Wednesday, done', '<p>Who directs the practice read from the letter, the councillor’s quote answered with a note to the administrator, the week’s hours kept within 8, the register with an owner and a date on every line, and the practice’s terminals. (game)</p>', [{label: 'Thursday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.hvDay108 = true; G.day = 109; G.focus = G.focusMax; hvAudit('Wednesday’s end (Day 108)'); track();
    await say('Day 109, Thursday, 09:00. Rowena is back at the town office.'); return true;
  }
  if (f.hvCouncil && !f.hvSummary) { G.day = 110; await hvSummary(); return true; }
  if (f.hvSummary) { await hvSummary(); return true; }
  return false;
}
function hvWeekRows() {
  const h = hvState(), wk = hvWeek(106), c = HV_CLIENTS.fennerby;
  const L = h.ledger.entries.filter(e => e.week === wk);
  return '<table class="sc"><tr><th>Week of Day 106</th><th>Hours</th></tr>' +
    '<tr><td>Fennerby, used</td><td>' + hvH(hvUsed('fennerby', wk)) + ' of ' + (c.bought + hvApproved('fennerby', wk)) + '</td></tr>' +
    '<tr><td>The practice, unbilled</td><td>' + hvH(L.filter(e => e.bucket === 'practice').reduce((s, e) => s + e.h, 0)) + '</td></tr>' +
    '<tr><td>Free for new clients</td><td>' + hvH(hvPracticeWeek(wk).free) + '</td></tr></table>';
}
async function hvSummary() {
  const f = G.f, h = hvState();
  if (!f.hvSummary) {
    hvLog({client: 'practice', h: 0.5, what: 'The week’s notes, the ledger and Fennerby’s invoice', at: [110, '09:00']});
    f.hvSummary = true; touchCSF('Govern'); hvAudit('Fennerby: the week’s end (Day 110)');
    Series.markEdition('heaving-line', {client1: true});
    track();
  }
  const ok = l => l && l.every(Boolean), d = k => h.drills[k];
  const body = '<p class="big">Fennerby: the first week.</p>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Field Manual <b>' + fmPct() + '%</b> · Time played <b>' + fmtTime(G.playMs) + '</b> · Day <b>' + G.day + '</b> (' + (HV_DAYNAME[G.day] || '') + ')</p>' +
    '<p>Monday: the practice’s terms ' + (h.terms && ok(h.terms.first) ? 'at the first try' : 'with false starts') + '; the letter drafted (score ' + (h.letter && h.letter.grade ? h.letter.grade.score : '—') + ' / 100), signed by Rowena at 15:00' + (h.letter && h.letter.signed && h.letter.signed.corrected.length ? ' with the town’s corrections to ' + h.letter.signed.corrected.join(', ') : '') + '; the first 30 days planned within ' + HV_PLAN_BUDGET + ' hours. Tuesday: the appetite drafted; Thackmoor’s access and the backup claim read from the town’s records. Wednesday: who directs the practice, the councillor’s quote, the register. Thursday: Rowena’s decision on the quote; the council ' + (h.council && ok(h.council.first) ? 'answered at the first try' : 'answered, with false starts the council put right') + ', the statement approved.</p>' +
    '<h3>Drills (game)</h3><table class="sc"><tr><th>Drill</th><th>Score</th><th>Supported</th></tr>' + Object.keys(HV_DRILLS).map(k => '<tr><td>' + esc(HV_DRILLS[k].title) + '</td><td>' + (d(k) ? d(k).score : '—') + '</td><td>' + (d(k) ? (d(k).supported ? 'yes' : 'no') : '—') + '</td></tr>').join('') + '</table>' +
    '<h3>The ledger</h3>' + hvWeekRows() +
    '<p>Scheduled by the town, not yet on any record here: Neve’s restores from FIN-01 and PRM-01, and tm-backup’s retirement, both due by the end of today, Day 110; the quote’s requirement by Day 120; the register’s review on Day 137.</p>' +
    '<p>Lesson (game): the client keeps the accountability. Its governing body decides its appetite and any risk above it; the owner the letter names directs the practice and decides the rest, and signs. The practice recommends, runs what it is directed to, answers from that client’s own records, and keeps every hour on that client’s ledger.</p>' +
    '<h3>Your scorecard</h3>' + scorecardHtml() +
    (Series.qt().evicted ? '' : '<p class="small">The Quiet Thread is still open: ' + qtCount() + ' notes in the suspicion file. Who, and why: not yet known.</p>') +
    '<p class="big">Next: client 2, the water co-op.</p>';
  while (true) {
    const i = await UI.openModal('End of Fennerby’s first week', body, [{label: 'Keep exploring the practice', meta: {good: true}}, {label: 'Credits'}, {label: 'Title screen'}], {nav: 'district-end', closable: false, cls: 'summary'});
    if (i === 1) { await UI.openModal('Credits', creditsHtml(), [{label: 'Back'}]); continue; }
    storeSet(encodeSave(G));
    if (i === 2) { started = false; titleScreen(); }
    break;
  }
}
