/* ============================================================
   UPTIME · editions/lighterage/story.js
   Lighterage (edition 4, the fractional CISO / vCISO): EDITION settings,
   state, the carry-over (read only: the Charter save, and the Crossroads,
   Crossroads New Game+ and Town Hall saves, are never written), the engine
   hooks, the per-client scorecard, the objective chain, the NPC lines (each
   knows only what has happened by its time), and the prologue (Day 106,
   Monday): the Compact Board's minute, the practice's terms, Fennerby's call,
   the engagement letter (graded as sent, signed by the town) and the
   first-30-days plan. Client 1's week is in town-*.js; the primitives (the
   hours ledger, the evidence store, the letter's grading, the invariant) in
   ledger.js.
   Timeline: docs/design/edition4-timeline.md.
   ============================================================ */
'use strict';

const EDITION = {
  id: 'lighterage',
  saveKey: 'uptime.lighterage.save',
  ownMetrics: true,           // the analyst scorecard is replaced by the practice's, per client (EDITION_METRICS)
  noTools: true,              // no tool console: the practice's tools are the letter, the ledger and each client's records
  badgeFlags: ['hvHitch'],
  title: 'Lighterage edition',
  blurb: 'After Charter, the Compact Board moves its CISO role to a fractional retainer from the next quarter, and you set up a small practice of your own. Your first client is a neighbouring town: draft its engagement letter, keep every hour on its ledger, and run its first week with its own records, its own register and its own council. You recommend; the client decides and signs.',
  fmActionsCat: 'Practice notes (game)',
  fmIntro: 'Descriptions are our own words. No ATT&amp;CK technique in this edition so far; the entries not met yet open later.',
  creditsName: 'Lighterage edition',
  creditsFacts: 'Lighterage (the prologue and Fennerby): the FTC’s Safeguards Rule, 16 CFR 314.4(a), quoted from the Legal Information Institute (Cornell Law School) and the Code of Federal Regulations (govinfo), as a labelled comparison only (it binds the financial institutions it covers, not a town); NIST CSF 2.0 GV.RR-02 as worded in the CSF 2.0 Core, NIST CSWP 29 (26 February 2024), with one example from the Implementation Examples; NICE Framework task T1060 and T1779 and the Executive Cybersecurity Leadership work role (OG-WRL-007), as shown on CISA NICCS (version 2.0.0 on the role page), and NIST’s page “Occupations, Jobs, and Work Roles”. No ATT&CK technique. Facts recalled from Charter are quoted from Charter.'
};
const HV_CH_KEY = 'uptime.charter.save', HV_TH_KEY = 'uptime.slice1.save', HV_CR_KEY = 'uptime.crossroads.save', HV_NG_KEY = 'uptime.crossroads.ngplus.save';   // read for the carry-over, never written
const HV_CH_BADGES = [['Ballast', 'chBallast'], ['Hawser', 'chHawser'], ['Sheet Bend', 'chSheetBend'], ['Rolling Hitch', 'chRollingHitch'], ['Heaving Line', 'chHeavingLine']];
const HV_CR_BADGES = [['Bookmark', 'lbBookmark'], ['Slate', 'sdSlate'], ['Pulse', 'cnPulse'], ['Relay', 'dpRelay'], ['Windsock', 'apWindsock'], ['Compass', 'fnCompass']];
const HV_TH_BADGES = [['Key', g => g.badge], ['Seal', g => g.f && g.f.mrSeal], ['Shield', g => g.f && g.f.crShield], ['Lantern', g => g.f && g.f.mkLantern],
  ['Vault', g => g.f && g.f.rhVault], ['Beacon', g => g.f && g.f.bmBeacon], ['Crown', g => g.f && g.f.svCrown], ['Tide', g => g.f && g.f.wtTide], ['Charter', g => g.f && g.f.ccCharter]];

/* ---------- State ---------- */
function newState(seed) {
  return {
    v: 1, edition: 'lighterage', seed: seed, map: 'hvpractice', x: 13, y: 7, dir: 'up',
    day: 106, f: {}, party: [], active: 0, items: {guide: 0},
    focus: 50, focusMax: 50, rep: 50, uptime: 99.95,
    health: {}, rank: 'Fractional CISO', badge: false, track: {}, name: 'Lead',
    m: {closed: 0, judged: 0, correctShown: 0, evOk: 0, ttaSum: 0, ttaN: 0, esc: 0, escOk: 0, missed: 0, surfaced: 0, overreact: 0, autoClosed: 0, events: 0, today: 0},
    targets: {hvLetter: 100, hvSigned: 100, hvHours: 8, hvWaste: 0, hvOwned: 100, hvCouncil: 100, hvOut: 0, hvBreaches: 0},
    mfaSet: [], fm: {}, csf: {}, brief: {}, pcs: {}, dojo: [false, false, false],
    fpWeight: 50, queue: 0, steps: 0, auto: false, autoReview: false, playMs: 0,
    hv: null
  };
}
function editionFixup() { hvState(); }

/* ---------- Carry-over (read only) ---------- */
function hvRead(key) {
  let raw = null; try { raw = localStorage.getItem(key); } catch (e) { raw = null; }
  if (!raw) return null;
  try { return decodeSave(raw); } catch (e) { return null; }
}
function hvCarry() {
  const ch = hvRead(HV_CH_KEY), th = hvRead(HV_TH_KEY), cr = hvRead(HV_CR_KEY), ng = hvRead(HV_NG_KEY), ser = Series.load();
  const sch = ser.editions.charter || {}, scr = ser.editions.crossroads || {}, sth = ser.editions['town-hall'] || {};
  for (const g of [ch, th, cr, ng]) if (g && g.qt) Series.merge(g.qt);   // the series record is shared; the saves themselves are never written
  const chBadges = HV_CH_BADGES.filter(([, k]) => ch && ch.f && ch.f[k]).map(([n]) => n);
  if (!ch && sch.heavingLine) chBadges.push('Heaving Line');
  const crBadges = HV_CR_BADGES.filter(([, k]) => (cr && cr.f && cr.f[k]) || (ng && ng.f && ng.f[k])).map(([n]) => n);
  const thBadges = th ? HV_TH_BADGES.filter(([, t]) => t(th)).map(([n]) => n) : [];
  const nm = [ch, cr, ng].map(g => g && typeof g.name === 'string' ? g.name.trim().slice(0, 24) : '').find(n => n && n !== 'Lead');
  const clues = Series.qt().cluesFound;
  // Charter's editionComplete hook: the series record (finale, editionComplete) or the save's own end flag.
  const chDone = !!((ch && ch.f && ch.f.chFinSummary) || sch.editionComplete);
  return {
    ch: ch ? 'save' : (sch.started || sch.editionComplete ? 'series' : 'none'), chBadges: chBadges, chDone: chDone,
    heavingLine: !!((ch && ch.f && ch.f.chHeavingLine) || sch.heavingLine),
    cr: cr || ng ? 'save' : (scr.track ? 'series' : 'none'), crBadges: crBadges,
    th: th ? 'save' : (sth.done || sth.editionComplete ? 'series' : 'none'), thBadges: thBadges,
    name: nm || null, clues: clues.length
  };
}
function hvCarryHtml(c) {
  let h = '';
  h += c.ch === 'none' ? '<p>No Charter save in this browser. You start as the Compact’s former CISO with a clean history (game).</p>'
    : '<p>Charter, from your ' + (c.ch === 'save' ? 'save' : 'series record') + ': ' + (c.chDone ? 'the edition finished' : 'the edition not finished there (Lighterage starts you after it anyway, game)') + '. Badges, as history: <b>' + (c.chBadges.length ? c.chBadges.map(esc).join(' · ') : 'none recorded') + '</b>.</p>';
  if (c.cr !== 'none') h += '<p>Crossroads, from your ' + (c.cr === 'save' ? 'saves' : 'series record') + '. Badges, as history: <b>' + (c.crBadges.length ? c.crBadges.map(esc).join(' · ') : 'none recorded') + '</b>.</p>';
  if (c.th !== 'none') h += '<p>Town Hall, from your ' + (c.th === 'save' ? 'save' : 'series record') + '. Badges, as history: <b>' + (c.thBadges.length ? c.thBadges.map(esc).join(' · ') : 'none recorded') + '</b>.</p>';
  h += '<p>The suspicion file: <b>' + c.clues + '</b> unexplained note' + (c.clues === 1 ? '' : 's') + ' in this browser’s series record. Still open: who, and why.</p>';
  if (c.heavingLine) h += '<p>The Heaving Line Badge: every facts packet in this edition will arrive with its rule’s due time beside it (game). None is due this week.</p>';
  h += '<p class="small">Carried into play (game): Focus +2 if Charter was finished. Nothing here changes your Charter, Crossroads or Town Hall saves; Lighterage keeps its own.</p>';
  return h;
}

/* ---------- Engine hooks ---------- */
function hudStatus() { return 'Day ' + G.day + ' (' + hvDayName(G.day) + ') · ' + G.rank + ' · Focus ' + G.focus + '/' + G.focusMax + ' · ' + (G.map === 'hvpractice' ? 'the practice' : 'Fennerby'); }
async function editionQueue() { await say('No alert queue at the practice: each client’s own staff work their alerts, and what needs you reaches you as a request, logged against that client.'); }
function editionTile(d, ch) { if (ch === 'Ħ' && G.f.hvSigned) d.pal = 'hvLedgerOk'; return d; }
function surfaceMissed() { return Promise.resolve(); }   // no wild alerts here, so nothing can be missed
async function evolveCheck() {}
function triggers() { return false; }

/* ---------- Metrics: the per-client scorecard (fix pass, M-2: every figure earned from play) ---------- */
const HV_C1 = 'fennerby';   // client 1; every per-client figure below is read from G.hv.c[client]
const hvFirstPct = a => a && a.length ? Math.round(100 * a.filter(Boolean).length / a.length) : null;
function hvMetricsFor(client) {
  const c = (G.hv && G.hv.c && G.hv.c[client]) || {}, L = G.hv && G.hv.ledger, wk = hvWeek(Math.max(106, G.day));
  return {hvLetter: c.letter && c.letter.grade ? c.letter.grade.complete : null,
    hvSigned: c.routes && c.routes.length ? hvSignedPct(client) : null,
    hvHours: G.f.hvSigned && L ? +hvH(hvUsed(client, wk)) : null,
    hvWaste: G.f.hvSigned && L ? +hvH(hvWaste(client, wk)) : null,
    hvOwned: c.register && c.register.first && c.register.first.length >= 3 ? hvFirstPct(c.register.first.slice(0, 3)) : null,
    hvCouncil: c.council && c.council.first && c.council.first.length ? hvFirstPct(c.council.first) : null,
    hvOut: c.plan && c.plan.sent ? c.plan.sent.out.length : null,
    hvBreaches: G.f.hvSigned && L ? hvBreaches(client) : null};
}
function editionMetricVals() { return hvMetricsFor(HV_C1); }
const EDITION_METRICS = [
  {k: 'hvLetter', label: 'Engagement letter complete (your draft as sent)', unit: '%', higher: true},
  {k: 'hvSigned', label: 'Client decisions routed to the client’s decider (your first pick)', unit: '%', higher: true},
  {k: 'hvHours', label: 'Hours used against bought, this week', unit: ' h', higher: false},
  {k: 'hvWaste', label: 'Hours on queries that decided nothing', unit: ' h', higher: false},
  {k: 'hvOwned', label: 'Register owners named right first time', unit: '%', higher: true},
  {k: 'hvCouncil', label: 'Council answered right first time', unit: '%', higher: true},
  {k: 'hvOut', label: 'Plan: out-of-scope items sent', unit: '', higher: false},
  {k: 'hvBreaches', label: 'Response-time breaches', unit: '', higher: false}
];
function editionScorecard() {
  const v = metricVals(), h = hvState(), c = hvC(HV_C1), wk = hvWeek(Math.max(106, G.day));
  const cap = hvCap(HV_C1, wk), fmt = (d, x) => x === null || x === undefined ? '—' : (d.k === 'hvHours' ? hvH(x) + ' of ' + (Number.isInteger(cap) ? cap : hvH(cap)) : d.k === 'hvWaste' ? hvH(x) : x) + d.unit;
  const tgt = d => d.k === 'hvHours' ? '≤ ' + HV_CLIENTS[HV_C1].bought + ' h' : d.k === 'hvWaste' ? '0 h' : d.higher ? '≥ 100%' : '0';
  // "Best" for the hours used is meaningless (the week's lowest reading is Monday's): shown as "—" (N-2).
  const rows = METRICS.filter(d => !d.when || d.when()).map(d => { const tr = G.track[d.k] || {}; return '<tr><td>' + d.label + '</td><td><b>' + fmt(d, v[d.k]) + '</b></td><td>' + (d.k === 'hvHours' ? '—' : fmt(d, tr.best)) + '</td><td>' + tgt(d) + '</td></tr>'; }).join('');
  const pw = hvPracticeWeek(wk);
  return '<h3>Client 1: Fennerby</h3><table class="sc score"><tr><th>Metric</th><th>Now</th><th>Best</th><th>Target</th></tr>' + rows + '</table>' +
    '<p>Scored on your advice as sent: the letter you drafted, your first pick for each decision’s decider, the hours your queries took, your first answers on the register’s owners and to the council, the plan you sent, and when your answers went. ' +
    (c.letter && c.letter.grade ? 'Letter score <b>' + c.letter.grade.score + '</b> / 100 (only required lines earn). ' : 'No letter sent yet. ') +
    'Drills with every needs met: <b>' + c.needs.met + ' of ' + c.needs.total + '</b>.</p>' +
    '<h3>The practice’s week (Days ' + hvWeekDays(wk)[0] + ' to ' + hvWeekDays(wk)[1] + ')</h3><table class="sc"><tr><th>Hours</th><th>This week</th></tr>' +
    '<tr><td>The practice’s own time</td><td>' + hvH(pw.cap) + '</td></tr><tr><td>Bought by clients</td><td>' + hvH(pw.bought) + '</td></tr><tr><td>Unbilled admin</td><td>' + hvH(pw.admin) + '</td></tr><tr><td>Free for new clients</td><td>' + hvH(pw.free) + '</td></tr></table>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Day ' + G.day + ' (' + hvDayName(G.day) + ') · Lighterman’s Hitch Badge: ' + (G.f.hvHitch ? 'yes' : 'not yet') + '</p>' +
    (h.carry ? '<p class="small">Carried: Charter ' + (h.carry.chDone ? 'finished' : h.carry.ch === 'none' ? 'not played here' : 'not finished') + (h.carry.chBadges.length ? ' · Charter badges ' + h.carry.chBadges.join(', ') : '') + ' · suspicion file ' + qtCount() + ' notes.</p>' : '') +
    '<p class="small">Every number here is a game model (game). Objective: ' + esc(objective().text) + '</p>';
}
function peekExtra() { return {hvSummary: !!(G.f && G.f.hvSummary), hv: G.hv ? JSON.parse(JSON.stringify(G.hv)) : null, now: hvNow(), series: Series.load().editions['lighterage'] || null}; }

/* ---------- Intro (new game) ---------- */
async function introScript() {
  const h = hvState(), c = hvCarry();
  h.carry = c;
  if (c.name) G.name = c.name;
  G.focusMax = 50 + (c.chDone ? 2 : 0); G.focus = G.focusMax;
  qtMirror();
  Series.markEdition('lighterage', {started: true});
  await say('Day 106, Monday, 08:30. A rented room in Riverbend, a desk, a filing cabinet with one empty drawer, and a whiteboard ruled into hours. Your practice.');
  await UI.openModal('What you carry into Lighterage', hvCarryHtml(c), [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  const i = await UI.openModal('The nameplate on the practice’s door', '<p>What should it say? Type it, then tap or click your choice. (Leave it blank to keep “' + esc(G.name) + '”.)</p><textarea id="codebox" rows="1" maxlength="24" aria-label="Name on the practice’s door" placeholder="' + esc(G.name) + '"></textarea>',
    [{label: 'Keep “' + G.name + '”', meta: {good: true, k: 'keep'}}, {label: 'Use the name I typed', meta: {k: 'use'}}], {closable: false, nav: 'name-plate'});
  if (i === 1) { const n = String(lastImportText || '').replace(/[^\p{L}\p{N} .’'-]/gu, '').trim().slice(0, 24); if (n) G.name = n; }
  lastImportText = '';
  await UI.openModal('A letter from the Compact Board', '<p><b>The Compact Board, Thursday, Day 102. Minute, 15:00.</b></p>' +
    '<p>The Compact Board decides: from the next quarter, which begins at this Board’s meeting on Day 155, the Compact’s CISO role is a fractional retainer, not an employed post. The CISO’s employment ends at the close of today, at the CISO’s own request of Day 96. Until Day 155, Edda Thornquist keeps the risk register and the exception register, acting, and any owner’s acceptance that breaks this Board’s tolerances goes to the chair under the rule this Board adopted on Day 95. The retainer’s hours, its response times and who directs it come to this Board on Day 155.</p>' +
    '<p>Decided by: the Compact Board. Signed: Ivor Penhallow, chair. (game)</p>',
    [{label: 'File it in the Compact’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await say('From Day 155 the Compact’s CISO role is a retainer, on terms its Board will set; you hope to hold it. Until then, your own practice, and its first client, if one calls.');
  await say('Controls: move with the arrows or D-pad. A (Z) talks and confirms. B (X) goes back. Start (Enter) opens the menu: scorecard, Field Manual, save.');
  await say('08:45: your desk. Before any client, the practice’s terms.');
  track();
}

/* ---------- Objective ---------- */
function hvDojoNext() { return hvState().dojo.findIndex(x => !x); }
function objective() {
  const f = G.f, at = (text, map, x, y) => ({text: text, map: map, x: x, y: y});
  if (!f.hvTerms) return at('08:45: your desk: the practice’s terms, before any client.', 'hvpractice', 13, 6);
  if (!f.hvCall) return at('09:30: your desk. The phone.', 'hvpractice', 13, 6);
  if (!f.hvLetterSent) return at('10:00: your desk: Fennerby’s engagement letter, due with Rowena Arkwell at 12:00.', 'hvpractice', 13, 6);
  if (!f.hvSigned) return at('13:30: your desk: Rowena calls back about the letter.', 'hvpractice', 13, 6);
  if (!f.hvPlan) return at('15:30: your desk: the first 30 days, within the hours bought.', 'hvpractice', 13, 6);
  if (!f.hvDay106) return at('End the day at your desk.', 'hvpractice', 13, 6);
  return hvObjective(at);
}

/* ---------- NPC lines: each knows only what has happened by now (HV_OUTCOMES, ledger.js) ---------- */
// Spoken through hvSay, which records the line with its time, its words and what it is tagged as knowing; the invariant
// reads both the tags and the words (HV_SIGNS, ledger.js), so an untagged line that shows an outcome is caught too.
// at: the scene's own clock time (a line inside a scene is spoken at that scene's time, before its step is done).
async function hvSay(text, who, knows, at) {
  hvState().said.push({who: who || '', at: (at || hvNow()).slice(), knows: knows || [], text: text});
  await say(text, who);
}
// The idle line for each person, from the flags: [text, knows]. tests/lighterage.js reads it at every step.
function hvIdle(id) {
  const f = G.f;
  switch (id) {
    case 'arkwell': case 'arkwellc':
      if (f.hvCouncil) return ['The council approved the statement. It’s the town’s now, and so is the register.', ['approved']];
      if (f.hvPurchase) return ['Not that quote yet: the requirement first, by Day 120. My decision. The council at 18:00.', ['purchaseDecided']];
      if (f.hvDrillB) return ['Restores from every server, every month, in the log. Neve’s work, my decision.', ['restoreDecided']];
      if (f.hvDrillA) return ['tm-admin and Thackmoor’s remote-support account are off, my decision; tm-backup’s password changed, and it goes by Friday.', ['disabled', 'rotated']];
      if (f.hvAppetite) return ['A draft for the council. The council approves it, or doesn’t, on Thursday.', ['statementAsked']];
      if (f.hvSigned) return ['09:00 tomorrow, here: the town’s appetite, for the papers of Thursday’s council.', ['signed', 'statementAsked']];
      return ['Rowena Arkwell, administrator.', []];
    case 'pollard':
      if (f.hvCouncil) return ['The minute’s typed: the council approved the statement at 18:40, the mayor signed.', ['approved']];
      if (f.hvPurchase) return ['Rowena decided the quote at 09:00: the requirement first. The minute’s mine tonight.', ['purchaseDecided']];
      if (f.hvDay108) return ['The papers went out on Wednesday at 17:00. Rowena decides the quote this morning.', ['papers', 'purchaseRec']];
      if (f.hvDirective) return ['Rowena decides the quote when she’s back, Thursday at 09:00. Your note is on her desk.', ['purchaseRec']];
      if (f.hvDay107) return ['Rowena’s at the county meeting today. She left a note: I act for her.', ['delegation']];
      return ['Wenna Pollard, town clerk. The council meets on Thursdays at 18:00; its papers go out the day before.', []];
    case 'pollardc':
      return ['Wenna Pollard, for the minute tonight. The mayor opens when you’re ready.', []];
    case 'callard':
      if (f.hvDrillB) return ['FIN-01 and PRM-01 restored by Friday, logged. Then every server, every month.', ['restoreDecided']];
      if (f.hvDrillA) return ['tm-admin and the remote-support account are off since 11:42, and tm-backup’s password changed at 11:45. I’m moving the backup job off it. And I’ve asked whose remote-support tool it is.', ['disabled', 'rotated']];
      return ['Neve Callard. I run the accounts and the backups for Rowena, part-time. Thackmoor did most of it before.', []];
    case 'tremlett':
      if (f.hvRegister) return ['F3 is mine, then. A call-back on every bank change, on the number we already hold.', ['registerSet']];
      return ['Hugh Tremlett, finance. Payments, refunds, payroll. Suppliers do send us new bank details by email.', []];
    case 'brennock':
      if (f.hvCouncil) return ['Approved, and signed. The town’s appetite, the town’s register.', ['approved']];
      return ['Hilde Brennock, mayor. The council sits at 18:00.', []];
    case 'bly':
      return ['Councillor Bly. I’ve a quote for you.', []];
    case 'blyc':
      return ['I’ll be asking about Thackmoor’s accounts tonight.', []];
  }
  return ['', []];
}

/* ---------- Interactions ---------- */
function interact() {
  const [dx, dy] = DIRS[G.dir];
  const tx = G.x + dx, ty = G.y + dy;
  const npc = npcHere(G.map, tx, ty);
  if (npc) { run(() => talk(npc)); return; }
  const ch = tileChar(G.map, tx, ty), f = G.f;
  const door = doorAt(G.map, tx, ty);
  if (door && door.locked) { run(async () => { await say(door.locked); }); return; }
  if (ch === 'Y') run(hvDesk);
  else if (ch === 'Ħ') run(hvLedgerView);
  else if (ch === 'ŧ') run(async () => { await say(f.hvSigned ? 'The filing cabinet: one drawer per client. Fennerby’s holds its own records, and nothing else: the letter, its requests, the call log, the exports Neve sends.' : 'The filing cabinet: one drawer per client, all empty.'); });
  else if (ch === '¤') run(() => hvDojoPuzzle([3, 5, 7].indexOf(tx)));
  else if (ch === 'Ŧ') run(async () => { if (f.hvDirective && !f.hvRegister) await hvRegisterTask(); else if (f.hvRegister) await hvRegisterView(); else await say('The town’s records shelves: the council’s minutes, the policy binder, the contracts drawer.'); });
  else if (ch === 'Ɓ') run(async () => { await say(tx < 5 ? 'The administrator’s desk: the council’s resolution of Day 100 is pinned above it.' : tx < 10 ? 'The finance desk: payment runs and a tray of supplier letters.' : 'The IT desk: Neve’s console, and the restore log in a binder.'); });
  else if (ch === 'Č') run(async () => { await say('The clerk’s counter: permits, payments, and the council’s papers.'); });
  else if (ch === 'Ɠ') run(async () => { await say('The council table: seven seats, the mayor’s at the middle.'); });
  else if (ch === '±') run(async () => { await say('The council’s minutes, by year.'); });
}
async function talk(npc) {
  const f = G.f, who = npc.name;
  switch (npc.id) {
    case 'arkwell':
      if (f.hvDay106 && !f.hvAppetite) { await hvAppetiteTask(); return; }
      if (f.hvDay108 && !f.hvPurchase) { await hvPurchaseTask(); return; }
      break;
    case 'callard':
      if (f.hvAppetite && !f.hvDrillA) { await hvDrillA(); return; }
      if (f.hvDrillA && !f.hvDrillB) { await hvDrillB(); return; }
      break;
    case 'pollard':
      if (f.hvDay107 && !f.hvDrillC) { await hvDrillC(); return; }
      break;
    case 'bly':
      if (!f.hvDirective) { await hvDirectiveTask(); return; }
      break;
    case 'brennock':
      if (f.hvPurchase && !f.hvCouncil) { await hvCouncilSession(); return; }
      break;
  }
  const [t, k] = hvIdle(npc.id);
  await hvSay(t, who, k);
}

/* ---------- Graded stages, as sent: the first answer is recorded and graded; a wrong one is put right before going on ---------- */
async function hvStages(list, rec) {
  for (const s of list) {
    const items = s.resp.map(r => ({label: r.label, meta: {good: !!r.good}}));
    let first = true, pick = null;
    while (true) {
      const i = await UI.openModal(s.title, '<p><b>' + esc(s.ask) + '</b></p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (pick === null) pick = i;
      if (items[i].meta.good) break;
      first = false;
      await say(s.resp[i].why, s.who || null);
    }
    rec.push(first);
  }
}
// One routing question: who decides. The first pick is scored (hvRoute, under the client); a wrong pick is explained and asked again.
async function hvRouteAsk(client, key, spec, who) {
  const items = spec.resp.map(r => ({label: r.label, meta: {good: !!r.good}}));
  let first = true;
  while (true) {
    const i = await UI.openModal(spec.title, '<p><b>' + esc(spec.ask) + '</b></p>', items, {shuffle: true, closable: false, cls: 'drill'});
    if (items[i].meta.good) break;
    first = false;
    await say(spec.resp[i].why, who || null);
  }
  hvRoute(client, key, first);
  track();
  return first;
}

/* ---------- Prologue (Day 106 08:45, your desk): the practice's terms ---------- */
async function hvTermsTask() {
  const h = hvState();
  await UI.openModal('The practice’s terms (game)', '<ul><li>Each client keeps the accountability for its own security: its governing body decides its appetite and any risk above it, and the owner it names decides the rest and signs.</li><li>Each client’s named owner directs you, in writing. A call from anyone else is a request, logged and passed on.</li><li>Each client buys its own hours. Every hour goes on that client’s ledger; going over needs whoever set the hours to decide it first, in writing.</li><li>Each client’s records stay in its own store. Nothing crosses between clients without both owners’ written consent; personal records never do.</li><li>You recommend, and run the programme a client directs. You sign nothing for a client.</li></ul>',
    [{label: 'Four questions, to be sure', meta: {good: true}}], {closable: false, cls: 'summary'});
  h.terms = {first: []};
  await hvStages(HV_TERMS, h.terms.first);
  G.f.hvTerms = true; unlock('act', 'hvterms'); unlock('fact', 'hvnice'); touchCSF('Govern'); track();
  await say('09:30: the phone on your desk is ringing.');
}

/* ---------- Prologue (Day 106 09:30): Fennerby's call ---------- */
async function hvCallTask() {
  const who = 'Rowena Arkwell';
  await hvSay('Rowena Arkwell, Fennerby’s town administrator. Our council resolved on Day 100 to retain a part-time security lead, up to 8 hours a week, directed by me.', who, ['call1'], [106, '09:30']);
  await hvSay('Thackmoor IT ran our systems until Day 92, when its contract ended. Since then it’s Neve, our IT coordinator, part-time, and me.', who, ['call1'], [106, '09:30']);
  await hvSay('I need a draft engagement letter by 12:00. Our attorney reads it over lunch, and I sign at 15:00 if it says what it should. After that, three questions, in writing.', who, ['call1'], [106, '09:30']);
  G.f.hvCall = true; touchCSF('Govern'); track();
  await say('10:00: the letter. Your own time until she signs: the practice’s, unbilled.');
}

/* ---------- Prologue (Day 106 10:00): the engagement letter ---------- */
function hvLetterPicks() { const c = hvC(HV_C1); if (!c.letter) c.letter = {picks: null, sent: null, grade: null, signed: null}; if (!c.letter.picks) c.letter.picks = Object.fromEntries(HV_LETTER_ROWS.map(r => [r.id, 0])); return c.letter.picks; }
function hvLetterHtml(picks, signed) {
  const L = signed ? signed.rows.map(x => x.text) : HV_LETTER_ROWS.filter(r => picks[r.id]).map(r => hvLetterText(r, picks[r.id]));
  return '<p class="small">Engagement letter: the practice and the Town of Fennerby (game).' + (signed ? ' Signed by ' + esc(signed.by) + ', ' + hvAtText(signed.at) + '.' : ' Draft.') + '</p>' +
    (L.length ? '<ol>' + L.map(t => '<li>' + esc(t) + '</li>').join('') + '</ol>' : '<p>The letter is empty.</p>') +
    (signed && signed.callers ? '<p class="small">Named for the incident line (the town’s list, at signing): ' + signed.callers.map(esc).join(', ') + '.</p>' : '');
}
async function hvLetterEdit() {
  const picks = hvLetterPicks();
  let cur = 0;
  while (true) {
    const rows = HV_LETTER_ROWS, done = rows.every(r => picks[r.id] === hvLetterRec(r));
    const items = rows.map(r => ({label: picks[r.id] ? hvLetterText(r, picks[r.id]) : 'Left out: ' + r.name, note: (r.req ? 'Rowena’s call asks for it. ' : 'Optional. ') + '(A cycles)', meta: {k: r.id, lr: true, bot: picks[r.id] !== hvLetterRec(r)}}));
    items.push({label: 'Read the comparison card (16 CFR 314.4(a))', meta: {k: 'card'}});
    items.push({label: 'Read the letter as it stands', meta: {k: 'read'}});
    items.push({label: 'Send the draft to Rowena', meta: {k: 'send', bot: done}});
    const body = '<p>Each line: left/right (or A) changes its wording, or leaves it out. Rowena asked for who directs you, the body that decides, the hours, the response times and what starts each, what is out of scope, and confidentiality. (game)</p>';
    const r = await UI.openModal('The engagement letter · Fennerby', body, items, {closable: false, cursor: cur, inView: true, lr: true, cls: 'drill'});
    const step = (i, d) => { const row = rows[i]; if (!row) return; const cy = hvLetterCycle(row), at = cy.indexOf(picks[row.id] || 0); picks[row.id] = cy[(at + (d > 0 ? 1 : cy.length - 1)) % cy.length]; cur = i; };
    if (r && typeof r === 'object' && r.lr) { step(r.i, r.d); continue; }
    if (r >= 0 && r < rows.length) { step(r, 1); continue; }
    const k = items[r] && items[r].meta.k;
    if (k === 'card') { await UI.openModal('A comparison card', HV_3144A_HTML, [{label: 'Back to the letter', meta: {back: true}}], {closable: false, cls: 'summary'}); cur = r; continue; }
    if (k === 'read') { await UI.openModal('The letter as it stands', hvLetterHtml(picks), [{label: 'Back to the letter', meta: {back: true}}], {closable: false, cls: 'summary'}); cur = r; continue; }
    if (k === 'send') {
      const out = rows.filter(x => x.req && !picks[x.id]);
      const j = await UI.openModal('Send the draft?', hvLetterHtml(picks) + (out.length ? '<p>Left out, though Rowena asked for it: <b>' + out.map(x => esc(x.name)).join(', ') + '</b>.</p>' : '') + '<p>It goes to Rowena as you send it, and it is yours: the scorecard reads it as sent.</p>',
        [{label: 'Send it', meta: {k: 'go', bot: true}}, {label: 'Back to the letter', meta: {k: 'back'}}], {closable: false, cursor: 1});
      if (j === 0) return Object.assign({}, picks);
      cur = r;
    }
  }
}
function hvLetterDebriefHtml(g) {
  return '<table class="sc"><tr><th>Line</th><th>Sent as</th></tr>' + g.rows.filter(x => x.in || x.required).map(x => '<tr><td>' + esc(x.id + ' · ' + x.name) + '</td><td>' + esc(HV_GRADE_WORD[x.grade]) + '</td></tr>').join('') + '</table>' +
    '<ul>' + g.rows.filter(x => x.in && x.grade !== 'sound').map(x => '<li><b>' + esc(x.id + ' · ' + x.name) + '</b>: ' + esc(x.grade) + ', “' + esc(x.line) + '”. ' + esc(x.why) + '</li>').join('') +
    g.rows.filter(x => x.grade === 'omitted').map(x => '<li><b>' + esc(x.id + ' · ' + x.name) + '</b>: left out. Rowena asked for ' + esc(HV_LETTER_ROWS.find(r => r.id === x.id).topic) + '. Leaving it out costs more than a dull line would.</li>').join('') + '</ul>' +
    '<p>Required lines in their sound wording <b>' + g.complete + '%</b> · letter score <b>' + g.score + '</b> / 100 (game; only required lines earn, and a weak line costs)</p>';
}
async function hvLetterTask() {
  const h = hvC(HV_C1);
  // Fix pass (B-1): scoped to the card's rule; what any law requires of Fennerby is for the town's attorney.
  await UI.openModal('Before you draft', '<p>Rowena’s town is not a financial institution, and the rule on this card binds certain financial institutions, not a town; what any law requires of Fennerby is for the town’s attorney. But that one US rule frames a contracted security lead in a shape worth seeing.</p>' + HV_3144A_HTML,
    [{label: 'To the letter', meta: {good: true}}], {closable: false, cls: 'summary'});
  unlock('fact', 'hv3144a');
  const picks = await hvLetterEdit();
  h.letter.sent = {picks: picks, at: [106, '12:00']};
  h.letter.grade = hvLetterGrade(picks);
  hvLog({client: 'practice', h: 2, what: 'Fennerby’s engagement letter, drafted (before signature)', at: [106, '10:00']});
  G.f.hvLetterSent = true; unlock('act', 'hvletter'); unlock('fact', 'hvgvrr'); touchCSF('Govern'); track();
  await UI.openModal('The draft, as sent (12:00)', hvLetterDebriefHtml(h.letter.grade) + '<p class="small">CSF 2.0 (NIST CSWP 29) GV.RR-02: “Roles, responsibilities, and authorities related to cybersecurity risk management are established, communicated, understood, and enforced”.</p>',
    [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  await say('12:00: the draft is with Rowena. 13:30: she said she’d call back once the attorney had read it.');
}
// 13:30 Rowena by phone; 15:00 she signs, with the town's corrections; 15:10 her written request.
async function hvSignTask() {
  const h = hvC(HV_C1), who = 'Rowena Arkwell', g = h.letter.grade;
  const fix = g.rows.filter(x => x.required && x.grade !== 'sound').map(x => x.id + ' (' + x.name + ')');
  await hvSay('13:30. Our attorney has read it. ' + (fix.length ? 'These lines we’ll put right before I sign: ' + fix.join(', ') + '. The town decides what it signs.' : 'Every line she looked for is there, in words she can hold you to.'), who, ['call1'], [106, '13:30']);
  h.letter.signed = hvLetterSigned(h.letter.sent.picks);
  hvDecide({id: 'letter', client: HV_C1, what: 'The engagement letter', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [106, '15:00']});
  G.f.hvSigned = true; G.f.hvLetterSigned = true;
  await UI.openModal('The letter, as signed (15:00)', hvLetterHtml(null, h.letter.signed) + (h.letter.signed.corrected.length ? '<p class="small">Put right by the town at signing: ' + h.letter.signed.corrected.join(', ') + '.</p>' : '') + (h.letter.signed.struck.length ? '<p class="small">Struck out at signing: ' + h.letter.signed.struck.join(', ') + '.</p>' : ''),
    [{label: 'File it in Fennerby’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvSay('15:10. Signed, and in effect. My three questions, in writing: does Thackmoor still have access; is “backups tested monthly” true; and who directs you when I’m away. Tomorrow at 09:00, here, the appetite first.', who, ['signed', 'statementAsked'], [106, '15:10']);
  hvRequest({id: 'REQ1', client: HV_C1, from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [106, '15:10'], what: 'Three questions'});
  unlock('act', 'hvledger'); unlock('act', 'hvstore'); track();
  await say('15:30: the first 30 days, at your desk. From now on, Fennerby’s hours.');
}

/* ---------- Prologue (Day 106 15:30): the first-30-days plan ---------- */
function hvPlanRec(it) { return !!(it.need || it.rec); }
function hvPlanHours(sel) { return HV_PLAN_ITEMS.filter(it => sel[it.id]).reduce((s, it) => s + it.h, 0); }
async function hvPlanEdit() {
  const h = hvC(HV_C1);
  if (!h.plan) h.plan = {sel: Object.fromEntries(HV_PLAN_ITEMS.map(it => [it.id, !!it.need])), sent: null, asked: null};
  const sel = h.plan.sel;
  let cur = 0;
  while (true) {
    const hrs = hvPlanHours(sel), done = HV_PLAN_ITEMS.every(it => sel[it.id] === hvPlanRec(it));
    const items = HV_PLAN_ITEMS.map(it => ({label: (sel[it.id] ? 'In: ' : 'Out: ') + it.name + ' (' + it.h + ' h)', note: '(A switches)', meta: {k: it.id, lr: true, bot: sel[it.id] !== hvPlanRec(it)}}));
    items.push({label: 'Send the plan to Rowena', meta: {k: 'send', bot: done}});
    const body = '<p>The first four weeks, Days 106 to 133: <b>' + HV_PLAN_BUDGET + '</b> hours bought. In the plan: <b>' + hrs + '</b> hours' + (hrs > HV_PLAN_BUDGET ? ', <b>over by ' + (hrs - HV_PLAN_BUDGET) + '</b>' : '') + '. (game)</p>';
    const r = await UI.openModal('The first 30 days · Fennerby', body, items, {closable: false, cursor: cur, inView: true, lr: true, cls: 'drill'});
    if (r && typeof r === 'object' && r.lr) { const it = HV_PLAN_ITEMS[r.i]; if (it) { sel[it.id] = !sel[it.id]; cur = r.i; } continue; }
    if (r >= 0 && r < HV_PLAN_ITEMS.length) { const it = HV_PLAN_ITEMS[r]; sel[it.id] = !sel[it.id]; cur = r; continue; }
    if (hrs > HV_PLAN_BUDGET) {
      await hvSay('That’s ' + hrs + ' hours against the ' + HV_PLAN_BUDGET + ' the council’s resolution buys. More is the council’s to decide, not mine: it set the hours. Bring it within them.', 'Rowena Arkwell', ['signed'], [106, '15:30']);
      h.plan.asked = (h.plan.asked || 0) + 1; cur = r; continue;
    }
    return Object.assign({}, sel);
  }
}
async function hvPlanTask() {
  const h = hvC(HV_C1);
  const ok = hvLog({client: HV_C1, h: 1, what: 'The first-30-days plan', at: [106, '15:30'], work: 'plan'});
  const sel = await hvPlanEdit();
  const out = HV_PLAN_ITEMS.filter(it => sel[it.id] && it.out), need = HV_PLAN_ITEMS.filter(it => it.need && !sel[it.id]);
  h.plan.sent = {sel: sel, hours: hvPlanHours(sel), out: out.map(x => x.id), missing: need.map(x => x.id), logged: ok.ok};
  h.plan.approved = Object.fromEntries(HV_PLAN_ITEMS.map(it => [it.id, !!(sel[it.id] && !it.out) || !!it.need]));
  hvDecide({id: 'plan', client: HV_C1, what: 'The first-30-days plan', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [106, '16:00']});
  G.f.hvPlan = true; unlock('act', 'hvplan'); touchCSF('Govern'); track();
  await hvSay('16:00. Approved, my decision' + (out.length ? ', less what the letter puts out of scope: ' + out.map(x => x.name.toLowerCase()).join('; ') + '. Neve runs the town’s IT; I sign for the town' : '') + (need.length ? '. And I’ve put back what Thursday needs: ' + need.map(x => x.name.toLowerCase()).join('; ') : '') + '.', 'Rowena Arkwell', ['planApproved'], [106, '16:00']);
  await say('End the day at your desk.');
}

/* ---------- Your desk ---------- */
async function hvDesk() {
  const f = G.f;
  if (!f.hvTerms) { await hvTermsTask(); return; }
  if (!f.hvCall) { await hvCallTask(); return; }
  if (!f.hvLetterSent) { await hvLetterTask(); return; }
  if (!f.hvSigned) { await hvSignTask(); return; }
  if (!f.hvPlan) { await hvPlanTask(); return; }
  if (!f.hvDay106) {
    await UI.openModal('Monday, done', '<p>The practice’s terms, Fennerby’s letter drafted, signed by Rowena at 15:00, and the first 30 days planned within the hours bought. Rowena’s three questions are on the ledger, due Day 108 15:10. (game)</p>', [{label: 'Tuesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.hvDay106 = true; G.day = 107; G.focus = G.focusMax; hvAudit('Monday’s end (Day 106)'); track();
    await say('Day 107, Tuesday, 09:00. Fennerby’s town office, through the east door: Rowena, and the town’s appetite.'); return;
  }
  if (await townDesk()) return;
  await say(f.hvSigned ? 'Your desk: Fennerby’s ledger on one screen, its drawer of records on the other.' : 'Your desk: an empty in-tray and a new nameplate.');
}
// The hours ledger on the practice's wall.
function hvLedgerHtml() {
  const h = hvState(), L = h.ledger, wk = hvWeek(Math.max(106, G.day)), c = HV_CLIENTS[HV_C1];
  const rows = L.entries.filter(e => e.week === wk).map(e => '<tr><td>' + esc(e.client === 'practice' ? 'Practice' : HV_CLIENTS[e.client].name) + '</td><td>Day ' + e.at[0] + ' ' + e.at[1] + '</td><td>' + hvH(e.h) + '</td></tr><tr><td colspan="3" class="small">' + esc(e.what) + '</td></tr>').join('');
  const req = L.requests.map(r => '<li>' + esc(r.id + ' · ' + r.from + ', ' + hvAtText(r.at)) + (r.clock ? ': clause ' + r.clause + ', due ' + hvAtText(r.due) + (r.told ? ', ' + esc(r.told) + ' told' : '') + (r.answered ? ', answered ' + hvAtText(r.answered) + (r.met ? ' (met)' : ' (late)') : ', open') : ': no clock (not a clause’s trigger); passed to ' + esc(r.passedTo || '') + (r.answered ? ', ' + hvAtText(r.answered) : '')) + '</li>').join('');
  return '<p>Week of Days ' + hvWeekDays(wk)[0] + ' to ' + hvWeekDays(wk)[1] + '. Fennerby: <b>' + hvH(hvUsed(HV_C1, wk)) + '</b> of ' + hvH(hvCap(HV_C1, wk)) + ' h used' + (hvApproved(HV_C1, wk) ? ' (' + hvH(hvApproved(HV_C1, wk)) + ' approved by ' + esc(c.capBy) + ')' : '') + '; committed work still to come ' + hvH(hvCommitted(HV_C1, wk)) + ' h; spare ' + hvH(Math.max(0, hvSpare(HV_C1, wk))) + ' h. (game)</p>' +
    (rows ? '<table class="sc"><tr><th>For</th><th>When</th><th>h</th></tr>' + rows + '</table>' : '<p>Nothing logged this week.</p>') +
    '<h3>Requests and their clocks</h3>' + (req ? '<ul class="small">' + req + '</ul>' : '<p class="small">None yet.</p>');
}
async function hvLedgerView() {
  if (!G.f.hvLetterSent) { await say('The hours ledger: a whiteboard ruled into weeks, one row per client. No client yet.'); return; }
  await UI.openModal('The hours ledger', hvLedgerHtml(), [{label: 'Back', meta: {back: true}}], {closable: false, cls: 'summary'});
}
