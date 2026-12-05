/* ============================================================
   UPTIME · editions/lighterage/story.js
   Lighterage (edition 4, the fractional CISO / vCISO): EDITION settings,
   state, the carry-over (read only: the Charter save, and the Crossroads,
   Crossroads New Game+ and Town Hall saves, are never written), the engine
   hooks, the per-client scorecard, the objective chain, the NPC lines (each
   knows only what has happened by its time), and the prologue (Day 106,
   Monday): the Compact Board's minute, the practice's terms, Fennerby's call,
   the engagement letter (graded as sent, signed by the town) and the
   first-30-days plan. Client 1's week is in town-*.js, client 2's (slice 2,
   the water co-op) in coop-*.js; the primitives (the hours ledger, the
   evidence store and its walls, the letter's grading, the invariant) in
   ledger.js. Slice 2 generalises the letter, the scorecard and the ledger
   view to every client.
   Timeline: docs/design/edition4-timeline.md.
   ============================================================ */
'use strict';

const EDITION = {
  id: 'lighterage',
  saveKey: 'uptime.lighterage.save',
  ownMetrics: true,           // the analyst scorecard is replaced by the practice's, per client (EDITION_METRICS)
  noTools: true,              // no tool console: the practice's tools are the letter, the ledger and each client's records
  badgeFlags: ['hvHitch', 'cpMooring', 'bcBuntline'],
  title: 'Lighterage edition',
  blurb: 'After Charter, the Compact Board moves its CISO role to a fractional retainer from the next quarter, and you set up a small practice of your own. Your first client is a neighbouring town; your second, a rural water co-op; your third, a small group of clinics; and from Day 155 the Compact itself, on retainer. Draft each one’s engagement letter, keep every hour on its own ledger, keep each client’s records behind its own wall, take direction only from each client’s named owner, and when the clocks collide, put harm first and tell a client early. You recommend; the client decides and signs.',
  fmActionsCat: 'Practice notes (game)',
  fmIntro: 'Descriptions are our own words. No ATT&amp;CK technique in this edition so far; the entries not met yet open later.',
  creditsName: 'Lighterage edition',
  creditsFacts: 'Lighterage (the prologue, Fennerby and the Tarnwick co-op): the FTC’s Safeguards Rule, 16 CFR 314.4(a), quoted from the Legal Information Institute (Cornell Law School) and the Code of Federal Regulations (govinfo), as a labelled comparison only, with 16 CFR 314.2(h)(1)’s words on what a financial institution does (“engaging in an activity that is financial in nature”) and no claim about what applies to the town or the co-op; NIST CSF 2.0 GV.RR-02 as worded in the CSF 2.0 Core, NIST CSWP 29 (26 February 2024), with one example from the Implementation Examples; NICE Framework task T1060 and T1779 and the Executive Cybersecurity Leadership work role (OG-WRL-007), as shown on CISA NICCS (version 2.0.0 on the role page), and NIST’s page “Occupations, Jobs, and Work Roles”. Since slice 3: 45 CFR 160.103 (the definition of a covered entity, part 3), 164.308(a)(2) and 164.530(a)(1)(i), quoted from the Legal Information Institute (Cornell Law School) as context only, with no claim about what applies to the clinics (for their privacy officer and counsel). No ATT&CK technique. Facts recalled from Charter, Crossroads and Town Hall are quoted from those editions.'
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
    targets: {hvLetter: 100, hvSigned: 100, hvHours: 8, hvWaste: 0, hvOwned: 100, hvCouncil: 100, hvOut: 0, hvBreaches: 0, hvConf: 0,
      cpLetter: 100, cpSigned: 100, cpHours: 6, cpWaste: 0, cpOwned: 100, cpBoard: 100, cpBreaches: 0, cpConf: 0, cpAdvice: 100, cpWalls: 100, hvReq2: 100,
      bcLetter: 100, bcSigned: 100, bcHours: 5, bcWaste: 0, bcOwned: 100, bcBoard: 100, bcBreaches: 0, bcConf: 0,
      rcLetter: 100, rcSigned: 100, rcAdvice: 100, rcRegister: 100, rcHours: 10, rcBreaches: 0, rcConf: 0, pxUtil: 100, pxTriage: 100, pxTold: 100,
      hvReport: 100, hvKept: 2, cpReport: 100, cpKept: 2, bcReport: 100, bcKept: 2, rcReport: 100, rcKept: 2, rcBoard: 100, pxRetained: 4},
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
function hudStatus() { return 'Day ' + G.day + ' (' + hvDayName(G.day) + ') · ' + G.rank + ' · Focus ' + G.focus + '/' + G.focusMax + ' · ' + (G.map === 'hvpractice' ? 'the practice' : G.map === 'hvcoop' ? 'the co-op' : G.map === 'hvclinic' ? 'the clinics' : G.map === 'hvcompact' ? 'the Compact' : 'Fennerby'); }
async function editionQueue() { await say('No alert queue at the practice: each client’s own staff work their alerts, and what needs you reaches you as a request, logged against that client.'); }
// The ledger ticks once a letter is signed; the co-op's gateway once it is off between approved windows (Monday 09:45, known by the letter's time; its text says so too).
function editionTile(d, ch) { if (ch === 'Ħ' && G.f.hvSigned) d.pal = 'hvLedgerOk'; if (ch === 'Ɯ' && G.f.cpLetterSent) d.pal = 'hvGateOk'; return d; }
function surfaceMissed() { return Promise.resolve(); }   // no wild alerts here, so nothing can be missed
async function evolveCheck() {}
function triggers() { return false; }

/* ---------- Metrics: the per-client scorecard (fix pass, M-2: every figure earned from play) ---------- */
const HV_C1 = 'fennerby', HV_C2 = 'tarnwick';   // clients 1 and 2; every per-client figure below is read from G.hv.c[client]
const hvFirstPct = a => a && a.length ? Math.round(100 * a.filter(Boolean).length / a.length) : null;
// Each client's figures under its own prefix (hv: Fennerby, cp: the co-op): earned from play, the engagement to date, hours
// for the current week. Register: every first pick on its owners and its review date (slice 2: "owners and review dates").
const HV_PREFIX = {fennerby: 'hv', tarnwick: 'cp', brindlecote: 'bc', compact: 'rc'};
function hvMetricsFor(client) {
  const c = (G.hv && G.hv.c && G.hv.c[client]) || {}, L = G.hv && G.hv.ledger, wk = hvWeek(Math.max(106, G.day)), C = HV_CLIENTS[client], on = !!(G.f[C.flags.signed] && L), p = HV_PREFIX[client], o = {};
  o[p + 'Letter'] = c.letter && c.letter.grade ? c.letter.grade.complete : null;
  o[p + 'Signed'] = c.routes && c.routes.length ? hvSignedPct(client) : null;
  o[p + 'Hours'] = on ? +hvH(hvUsed(client, wk)) : null;
  // Slice 3: the Compact retainer keeps no register, governing-body session or drill of its own this week: those figures are
  // not shown for it (none is constant; none is shown at all).
  if (client !== 'compact') {
    o[p + 'Waste'] = on ? +hvH(hvWaste(client, wk)) : null;
    o[p + 'Owned'] = c.register && c.register.first && c.register.first.length >= 4 ? hvFirstPct(c.register.first) : null;
    o[p + (client === HV_C1 ? 'Council' : 'Board')] = c.council && c.council.first && c.council.first.length ? hvFirstPct(c.council.first) : null;
  }
  if (client === HV_C1) o.hvOut = c.plan && c.plan.sent ? c.plan.sent.out.length : null;
  o[p + 'Breaches'] = on ? hvBreaches(client) : null;
  o[p + 'Conf'] = on ? hvConfBreaches(client) : null;
  // Slice 2 fix pass (m-2, m-3): the practice's own advice as sent, and the conflict and the walls, each first pick.
  if (client === HV_C2) { o.cpAdvice = c.advice && c.advice.length ? hvFirstPct(c.advice) : null; o.cpWalls = c.walls && c.walls.length ? hvFirstPct(c.walls) : null; }
  if (client === HV_C1) o.hvReq2 = c.req2 && c.req2.firstWhat ? hvFirstPct([c.req2.firstWhen === 'now', c.req2.firstWhat === 'req']) : null;
  // Slice 3: the Compact's figures: the practice's advice (Edda's reading as sent).
  if (client === 'compact') o.rcAdvice = c.advice && c.advice.length ? hvFirstPct(c.advice) : null;
  // Fix pass (M-3, Decision 2): the carried lines' status in Edda's reading, each first pick as sent.
  if (client === 'compact') o.rcRegister = c.register && c.register.first && c.register.first.length ? hvFirstPct(c.register.first) : null;
  // Slice 4: the report as sent (required lines in their sound wording) and the body's renewal decision (2 kept as it was, 1 kept with
  // conditions, 0 not kept); the Compact Board's three rounds as said. Each earned from play; shown from the reporting week on.
  if (G.f && G.f.rnStart) {
    o[p + 'Report'] = c.report && c.report.grade ? c.report.grade.complete : null;
    o[p + 'Kept'] = c.renewal ? (c.renewal.decision === 'continue' ? 2 : c.renewal.decision === 'conditions' ? 1 : 0) : null;
    if (client === 'compact') o.rcBoard = c.board2 && c.board2.first && c.board2.first.length ? hvFirstPct(c.board2.first) : null;
  }
  return o;
}
// Slice 3: the practice's own figures (the week of Day 155): its hours used against its 40; its own triage first picks (the
// order, the note to the client whose clause would be missed, the routing of a member's request, the week after the incident);
// and the share of missed clauses whose client was told before the clause was due.
function pxMetrics() {
  const h = G.hv || {}, t = h.triage, on = !!(G.f && G.f.pxStart && h.ledger), wk = hvWeek(Math.max(106, G.day));
  const missed = on && G.f.pxReqC5 ? pxMissed() : [];
  return {pxUtil: on && G.f.pxPost ? Math.round(100 * pxUsedWeek(wk) / HV_PRACTICE_CAP) : null,
    pxTriage: t && t.picks && t.picks.length ? hvFirstPct(t.picks) : null,
    pxTold: G.f && G.f.pxReqC5 ? (missed.length ? hvFirstPct(missed.map(m => m.told)) : 100) : null,
    // Slice 4: the clients retained at renewal (kept as they were, or with conditions), once every body has decided.
    pxRetained: G.f && G.f.rnMinutes ? ['fennerby', 'tarnwick', 'brindlecote', 'compact'].filter(c => { const r = h.c && h.c[c] && h.c[c].renewal; return r && r.decision !== 'end'; }).length : null};
}
function editionMetricVals() { return Object.assign(hvMetricsFor(HV_C1), hvMetricsFor(HV_C2), G.f && G.f.pxStart ? Object.assign(hvMetricsFor('brindlecote'), hvMetricsFor('compact'), pxMetrics()) : {}); }
const EDITION_METRICS = [
  {k: 'hvLetter', c: 'fennerby', label: 'Engagement letter complete (your draft as sent)', unit: '%', higher: true},
  {k: 'hvSigned', c: 'fennerby', label: 'Client decisions routed to the client’s decider (your first pick)', unit: '%', higher: true},
  {k: 'hvHours', c: 'fennerby', label: 'Hours used against bought, this week', unit: ' h', higher: false},
  {k: 'hvWaste', c: 'fennerby', label: 'Hours that decided nothing, this week', unit: ' h', higher: false},
  {k: 'hvOwned', c: 'fennerby', label: 'Register owners and review date right first time', unit: '%', higher: true},
  {k: 'hvCouncil', c: 'fennerby', label: 'Council answered right first time', unit: '%', higher: true},
  {k: 'hvOut', c: 'fennerby', label: 'Plan: out-of-scope items sent', unit: '', higher: false},
  {k: 'hvBreaches', c: 'fennerby', label: 'Response-time breaches', unit: '', higher: false},
  {k: 'hvConf', c: 'fennerby', label: 'Confidentiality breaches', unit: '', higher: false},
  {k: 'hvReq2', c: 'fennerby', label: 'Week 2: the requirement right first time (when, and what)', unit: '%', higher: true, when: () => !!G.f.cpStart},
  {k: 'cpLetter', c: 'tarnwick', label: 'Engagement letter complete (your draft as sent)', unit: '%', higher: true},
  {k: 'cpSigned', c: 'tarnwick', label: 'Client decisions routed to the client’s decider (your first pick)', unit: '%', higher: true},
  {k: 'cpAdvice', c: 'tarnwick', label: 'Your advice right first time (the first call, the vendor path, the night call)', unit: '%', higher: true},
  {k: 'cpWalls', c: 'tarnwick', label: 'Conflict and walls right first time (your reply, your request)', unit: '%', higher: true},
  {k: 'cpHours', c: 'tarnwick', label: 'Hours used against bought, this week', unit: ' h', higher: false},
  {k: 'cpWaste', c: 'tarnwick', label: 'Hours that decided nothing, this week', unit: ' h', higher: false},
  {k: 'cpOwned', c: 'tarnwick', label: 'Register owners and review date right first time', unit: '%', higher: true},
  {k: 'cpBoard', c: 'tarnwick', label: 'Board answered right first time', unit: '%', higher: true},
  {k: 'cpBreaches', c: 'tarnwick', label: 'Response-time breaches', unit: '', higher: false},
  {k: 'cpConf', c: 'tarnwick', label: 'Confidentiality breaches', unit: '', higher: false},
  // Slice 3: the clinics, the Compact, and the practice's own week.
  {k: 'bcLetter', c: 'brindlecote', label: 'Engagement letter complete (your draft as sent)', unit: '%', higher: true},
  {k: 'bcSigned', c: 'brindlecote', label: 'Client decisions routed to the client’s decider (your first pick)', unit: '%', higher: true},
  {k: 'bcHours', c: 'brindlecote', label: 'Hours used against bought, this week', unit: ' h', higher: false},
  {k: 'bcWaste', c: 'brindlecote', label: 'Hours that decided nothing, this week', unit: ' h', higher: false},
  {k: 'bcOwned', c: 'brindlecote', label: 'Register owners and review date right first time', unit: '%', higher: true},
  {k: 'bcBoard', c: 'brindlecote', label: 'Partners answered right first time', unit: '%', higher: true},
  {k: 'bcBreaches', c: 'brindlecote', label: 'Response-time breaches', unit: '', higher: false},
  {k: 'bcConf', c: 'brindlecote', label: 'Confidentiality breaches', unit: '', higher: false},
  {k: 'rcLetter', c: 'compact', label: 'Retainer letter complete (your draft as sent)', unit: '%', higher: true},
  {k: 'rcSigned', c: 'compact', label: 'Requests routed to the directing owner (your first pick)', unit: '%', higher: true},
  {k: 'rcAdvice', c: 'compact', label: 'Your advice right first time (Edda’s reading)', unit: '%', higher: true},
  {k: 'rcRegister', c: 'compact', label: 'Register lines read right first time (the carried lines, in Edda’s reading)', unit: '%', higher: true},
  {k: 'rcHours', c: 'compact', label: 'Hours used against bought, this week', unit: ' h', higher: false},
  {k: 'rcBreaches', c: 'compact', label: 'Response-time breaches', unit: '', higher: false},
  {k: 'rcConf', c: 'compact', label: 'Confidentiality breaches', unit: '', higher: false},
  {k: 'pxUtil', c: 'practice', label: 'The practice’s week: hours used of its 40', unit: '%', higher: false},
  {k: 'pxTriage', c: 'practice', label: 'Triage right first time (your order, your note, the routing, the week)', unit: '%', higher: true},
  {k: 'pxTold', c: 'practice', label: 'Missed clauses whose client was told early', unit: '%', higher: true},
  // Slice 4: the reports and the renewals (shown from the reporting week on).
  {k: 'hvReport', c: 'fennerby', label: 'Report: required lines sound (as sent)', unit: '%', higher: true, when: () => !!G.f.rnStart},
  {k: 'hvKept', c: 'fennerby', label: 'Kept at renewal (the council’s decision)', unit: '', higher: true, when: () => !!G.f.rnStart},
  {k: 'cpReport', c: 'tarnwick', label: 'Report: required lines sound (as sent)', unit: '%', higher: true, when: () => !!G.f.rnStart},
  {k: 'cpKept', c: 'tarnwick', label: 'Kept at renewal (the board’s decision)', unit: '', higher: true, when: () => !!G.f.rnStart},
  {k: 'bcReport', c: 'brindlecote', label: 'Report: required lines sound (as sent)', unit: '%', higher: true, when: () => !!G.f.rnStart},
  {k: 'bcKept', c: 'brindlecote', label: 'Kept at renewal (the partners’ decision)', unit: '', higher: true, when: () => !!G.f.rnStart},
  {k: 'rcReport', c: 'compact', label: 'Report: required lines sound (as sent)', unit: '%', higher: true, when: () => !!G.f.rnStart},
  {k: 'rcBoard', c: 'compact', label: 'Board answered right first time', unit: '%', higher: true, when: () => !!G.f.rnStart},
  {k: 'rcKept', c: 'compact', label: 'Kept at renewal (the Board’s decision)', unit: '', higher: true, when: () => !!G.f.rnStart},
  {k: 'pxRetained', c: 'practice', label: 'Clients retained at renewal (of 4)', unit: '', higher: true, when: () => !!G.f.rnStart}
];
const HV_SLICE1_METRICS = ['hvLetter', 'hvSigned', 'hvHours', 'hvWaste', 'hvOwned', 'hvCouncil', 'hvOut', 'hvBreaches'];
// One table per client (each under its own heading; a client not yet engaged shows no table).
const HV_CLIENT_TITLE = {fennerby: 'Client 1: Fennerby', tarnwick: 'Client 2: the Tarnwick co-op', brindlecote: 'Client 3: the Brindlecote clinics', compact: 'The Compact (retainer)'};
const HV_KEPT_WORD = ['not kept', 'kept with conditions', 'kept as it was'];
// Fix pass (N-3): a body that kept the engagement but changed its hours did not keep it "as it was".
const hvKeptWord = (client, x) => x === 2 && hvC(client).renewal && hvC(client).renewal.hours !== HV_CLIENTS[client].bought ? 'kept, hours changed by its ' + HV_CLIENTS[client].body.replace(/^.*’s /, '').replace(/^the /, '') : HV_KEPT_WORD[x];
// Fix pass (M-3): whether a client's signed letter names a cover for its incident line (only the retainer has row K: the
// Compact's own on-call leads). The scorecard, the report's rows and the summary all read it here.
function hvCoverNamed(client) { const c = hvC(client); return !!(c && c.letter && c.letter.signed && c.letter.signed.rows.some(r => r.id === 'K')); }
function hvClientScoreHtml(client, v) {
  const c = hvC(client), C = HV_CLIENTS[client], wk = hvWeek(Math.max(106, G.day)), cap = hvCap(client, wk), p = HV_PREFIX[client];
  const fmt = (d, x) => x === null || x === undefined ? '—' : d.k === p + 'Kept' ? hvKeptWord(client, x) : (d.k === p + 'Hours' ? hvH(x) + ' of ' + (Number.isInteger(cap) ? cap : hvH(cap)) : d.k === p + 'Waste' ? hvH(x) : x) + d.unit;
  const tgt = d => d.k === p + 'Hours' ? '≤ ' + C.bought + ' h' : d.k === p + 'Waste' ? '0 h' : d.k === p + 'Kept' ? HV_KEPT_WORD[2] : d.higher ? '≥ 100%' : '0';
  // "Best" for the hours used is meaningless (the week's lowest reading is Monday's): shown as "—" (N-2).
  const rows = METRICS.filter(d => d.c === client && (!d.when || d.when())).map(d => { const tr = G.track[d.k] || {}; return '<tr><td>' + d.label + '</td><td><b>' + fmt(d, v[d.k]) + '</b></td><td>' + (d.k === p + 'Hours' ? '—' : fmt(d, tr.best)) + '</td><td>' + tgt(d) + '</td></tr>'; }).join('');
  return '<h3>' + HV_CLIENT_TITLE[client] + '</h3><table class="sc score"><caption>' + HV_CLIENT_TITLE[client] + ': scorecard</caption><tr><th scope="col">Metric</th><th scope="col">Now</th><th scope="col">Best</th><th scope="col">Target</th></tr>' + rows + '</table>' +
    '<p class="small">' + (c.letter && c.letter.grade ? 'Letter score <b>' + c.letter.grade.score + '</b> / 100 (only required lines earn). ' : 'No letter sent yet. ') + 'Drills with every needs met: <b>' + c.needs.met + ' of ' + c.needs.total + '</b>.' +
    // Fix pass (m-12): the co-op's 1-hour call back, day and night, rests on one person. Slice 3: stated for every client the
    // same way; the Compact's letter may name the cover it already has (its own on-call leads; no new firm).
    (client === HV_C2 ? ' A key-person risk, stated: the co-op’s 1-hour call back, day and night, rests on one practitioner, and the letter names no cover. (game)' :
     client === 'brindlecote' ? ' A key-person risk, stated: the clinics’ 2-hour call back rests on one practitioner, and the letter names no cover. (game)' :
     client === 'compact' ? ' A key-person risk, stated: the Compact’s 1-hour call back rests on one practitioner' + (hvCoverNamed(client) ? '; the letter names the Compact’s own on-call leads as cover. (game)' : ', and the letter names no cover. (game)') : '') + '</p>';
}
function editionScorecard() {
  const v = metricVals(), h = hvState(), wk = hvWeek(Math.max(106, G.day));
  const pw = hvPracticeWeek(wk);
  const px = G.f.pxStart ? '<h3>The practice’s own week</h3><table class="sc score"><caption>The practice’s own week: scorecard</caption><tr><th scope="col">Metric</th><th scope="col">Now</th><th scope="col">Target</th></tr>' + METRICS.filter(d => d.c === 'practice' && (!d.when || d.when())).map(d => '<tr><td>' + d.label + '</td><td><b>' + (v[d.k] === null || v[d.k] === undefined ? '—' : v[d.k] + d.unit) + '</b></td><td>' + (d.k === 'pxUtil' ? '≤ 100%' : d.k === 'pxRetained' ? '4' : '≥ 100%') + '</td></tr>').join('') + '</table>' : '';
  return hvClientScoreHtml(HV_C1, v) + (G.f.cpCall ? hvClientScoreHtml(HV_C2, v) : '') + (G.f.bcCall ? hvClientScoreHtml('brindlecote', v) : '') + (G.f.pxMinute ? hvClientScoreHtml('compact', v) : '') + px +
    '<p>Scored on your advice as sent: the letters you drafted, your first pick for each decision’s decider, the hours your work took, your first answers on each register and to each governing body, when your answers went, and what your notes carried across the walls.</p>' +
    '<h3>The practice’s week (Days ' + hvWeekDays(wk)[0] + ' to ' + hvWeekDays(wk)[1] + ')</h3><table class="sc"><caption>The practice’s hours this week</caption><tr><th scope="col">Hours</th><th scope="col">This week</th></tr>' +
    '<tr><td>The practice’s own time</td><td>' + hvH(pw.cap) + '</td></tr><tr><td>Bought by clients</td><td>' + hvH(pw.bought) + '</td></tr><tr><td>Unbilled admin</td><td>' + hvH(pw.admin) + '</td></tr><tr><td>Free for new clients</td><td>' + hvH(pw.free) + '</td></tr></table>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Day ' + G.day + ' (' + hvDayName(G.day) + ') · Lighterman’s Hitch Badge: ' + (G.f.hvHitch ? 'yes' : 'not yet') + (G.f.cpCall ? ' · Mooring Hitch Badge: ' + (G.f.cpMooring ? 'yes' : 'not yet') : '') + (G.f.bcCall ? ' · Buntline Hitch Badge: ' + (G.f.bcBuntline ? 'yes' : 'not yet') : '') + '</p>' +
    (h.carry ? '<p class="small">Carried: Charter ' + (h.carry.chDone ? 'finished' : h.carry.ch === 'none' ? 'not played here' : 'not finished') + (h.carry.chBadges.length ? ' · Charter badges ' + h.carry.chBadges.join(', ') : '') + ' · suspicion file ' + qtCount() + ' notes.</p>' : '') +
    '<p class="small">Every number here is a game model (game). Objective: ' + esc(objective().text) + '</p>';
}
function peekExtra() { return {hvSummary: !!(G.f && G.f.rnSummary), hvWeek3: !!(G.f && G.f.pxSummary), hvWeek2: !!(G.f && G.f.cpSummary), hvWeek1: !!(G.f && G.f.hvSummary), hv: G.hv ? JSON.parse(JSON.stringify(G.hv)) : null, now: hvNow(), series: Series.load().editions['lighterage'] || null}; }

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
  if (f.pxSummary && f.rnStart) return rnObjective(at);
  if (f.cpSummary && f.pxStart) return pxObjective(at);
  if (f.hvSummary && f.cpStart) return cpObjective(at);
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
  // Slice 4: in the reporting week every person speaks from Friday's post and the week itself (rnIdle).
  if (f.rnStart) { const w = rnIdle(id); if (w) return w; }
  // Slice 3: in the week of Day 155 every earlier client's person speaks from the post and the week itself (pxWeek3Idle).
  if (f.pxStart) { const w = pxWeek3Idle(id); if (w) return w; }
  switch (id) {
    case 'arkwell': case 'arkwellc':
      // Slice 2: Rowena knows Fennerby's own week, and of the co-op only "another client", unnamed, from 09:30 Wednesday.
      // Fix pass (M-8, m-5): what she knows follows what reached her, on every path (the draft, a breach notice, her answer).
      if (f.cpStart) return hvRowenaWeek2();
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
      // Fix pass of slice 2 (M-8): in week 2 she reports nothing done that no record shows, and no week-1 weekday.
      if (f.cpStart) return ['The restore log goes to Rowena, not to you: ask her for it in writing.', []];
      if (f.hvDrillB) return ['FIN-01 and PRM-01 to be restored by Friday, each in the log. Then every server, every month.', ['restoreDecided']];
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
    default: {
      const px = pxIdle(id); if (px) return px;
      const bc = bcIdle(id); if (bc[0]) return bc;
      return cpIdle(id);
    }
  }
  return ['', []];
}

// Rowena in week 2 (fix pass, M-8, m-5): the requirement draft "with me" only once it is; a breach notice once she has one; her
// Wednesday answer only if she was asked, as she gave it; nothing of the co-op beyond "one other party".
function hvRowenaWeek2() {
  const f = G.f, h = hvState(), fc = hvC(HV_C1), now = hvNow(), k = (h.consents || []).find(x => x.id === 'CQ');
  const sent = fc.req2 && fc.req2.sentAt && hvMin(fc.req2.sentAt) <= hvMin(now);
  const req = sent ? (fc.req2.when === 'now' ? 'Your requirement draft is with me. I decide it by Day 120, as I said.' : 'Your draft came with Friday’s note, late. I decide it by Day 120.') :
    !fc.req2 ? 'I sent you the request this morning: the requirement draft, for my decision by Day 120.' :
    hvMin(now) >= hvMin([115, '08:30']) ? 'Your requirement draft was due on Wednesday at 08:30. I’m still waiting.' : 'I’m waiting on your requirement draft: Wednesday at 08:30, by the letter.';
  const reqK = sent ? ['req2Sent'] : ['req2'];
  if (k && k.refused && k.refused.fennerby && hvMin(k.refused.fennerby.at) <= hvMin(now)) return ['I said no in writing: not this week, after Tuesday’s notice. ' + req, ['refusedF', 'breachToldF'].concat(reqK)];
  if (k && k.by && k.by.fennerby && hvMin(k.by.fennerby.at) <= hvMin(now)) return ['I consented in writing: you may tell one other party we use it, our name kept out. ' + req, ['consentF'].concat(reqK)];
  const b = (h.breaches || []).find(x => x.client === HV_C1 && hvMin(x.at) <= hvMin(now));
  if (b) return ['Your notice of Day ' + b.at[0] + ' is on my desk. Nothing more of ours goes anywhere. ' + req, ['breachToldF'].concat(reqK)];
  return [req, reqK];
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
  if (G.map === 'hvcoop' && cpInteract(ch, tx, ty)) return;
  if (G.map === 'hvclinic' && bcInteract(ch, tx)) return;
  if (G.map === 'hvcompact' && pxInteract(ch, tx)) return;
  if (ch === 'Y') run(hvDesk);
  else if (ch === 'Ħ') run(hvLedgerView);
  else if (ch === 'ŧ') run(async () => { await say(f.pxSigned ? 'The filing cabinet: four drawers now, one per client, and nothing passes between them: Fennerby’s, the co-op’s, the clinics’ and the Compact’s.' : f.cpSigned ? 'The filing cabinet: one drawer per client, and nothing passes between them. Fennerby’s holds Fennerby’s records; the co-op’s holds the co-op’s, and its engagement file.' : f.hvSigned ? 'The filing cabinet: one drawer per client. Fennerby’s holds its own records, and nothing else: the letter, its requests, the call log, the exports Neve sends.' : 'The filing cabinet: one drawer per client, all empty.'); });
  else if (ch === '¤') run(() => hvDojoPuzzle([3, 5, 7].indexOf(tx)));
  else if (ch === 'Ŧ') run(async () => { if (f.hvDirective && !f.hvRegister) await hvRegisterTask(); else if (f.hvRegister) await hvRegisterView(); else await say('The town’s records shelves: the council’s minutes, the policy binder, the contracts drawer.'); });
  else if (ch === 'Ɓ') run(async () => { await say(tx < 5 ? 'The administrator’s desk: the council’s resolution of Day 100 is pinned above it.' : tx < 10 ? 'The finance desk: payment runs and a tray of supplier letters.' : 'The IT desk: Neve’s console, and the restore log in a binder.'); });
  else if (ch === 'Č') run(async () => { await say('The clerk’s counter: permits, payments, and the council’s papers.'); });
  else if (ch === 'Ɠ') run(async () => { await say('The council table: seven seats, the mayor’s at the middle.'); });
  else if (ch === '±') run(async () => { await say('The council’s minutes, by year.'); });
}
async function talk(npc) {
  const f = G.f, who = npc.name;
  if (f.rnStart && await rnTalk(npc)) return;   // slice 4: the reporting week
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
    default:
      if (await cpTalk(npc)) return;
      if (await bcTalk(npc)) return;
      if (await pxTalk(npc)) return;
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
  await UI.openModal('The practice’s terms (game)', '<ul><li>Each client keeps the accountability for its own security: its governing body decides its appetite and any risk above it, and the owner it names decides the rest and signs.</li><li>Each client’s named owner directs you, in writing. A call from anyone else is a request, logged and passed on.</li><li>Each client buys its own hours. Every hour goes on that client’s ledger; going over needs whoever set the hours to decide it first, in writing.</li><li>Each client’s records stay in its own store. Nothing crosses between clients without both owners’ written consent; personal records never do. If one client’s record or name ever reaches another client, the practice tells the first client’s owner in writing the same day, and asks the other to disregard and delete it and to confirm in writing.</li><li>You recommend, and run the programme a client directs. You sign nothing for a client.</li></ul>',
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
function hvLetterPicks(client) { const cl = client || HV_C1, c = hvC(cl); if (!c.letter) c.letter = {picks: null, sent: null, grade: null, signed: null}; if (!c.letter.picks) c.letter.picks = Object.fromEntries(hvLetterRows(cl).map(r => [r.id, 0])); return c.letter.picks; }
function hvLetterHtml(picks, signed, client) {
  const cl = client || HV_C1, rows = hvLetterRows(cl);
  const L = signed ? signed.rows.map(x => x.text) : rows.filter(r => picks[r.id]).map(r => hvLetterText(r, picks[r.id]));
  return '<p class="small">' + (cl === 'compact' ? 'Retainer letter: the practice and the Riverbend Shared Services Compact' : 'Engagement letter: the practice and ' + ({fennerby: 'the Town of Fennerby', tarnwick: 'the Tarnwick Water Co-operative', brindlecote: 'the Brindlecote Family Clinics'})[cl]) + ' (game).' + (signed ? ' Signed by ' + esc(signed.by) + ', ' + hvAtText(signed.at) + '.' : ' Draft.') + '</p>' +
    (L.length ? '<ol>' + L.map(t => '<li>' + esc(t) + '</li>').join('') + '</ol>' : '<p>The letter is empty.</p>') +
    (signed && signed.callers ? '<p class="small">Named for the incident line (the client’s list, at signing): ' + signed.callers.map(esc).join(', ') + '.</p>' : '');
}
async function hvLetterEdit(client) {
  const cl = client || HV_C1, own = cl === HV_C1 ? {who: 'Rowena', title: 'Fennerby', card: HV_3144A_HTML} : cl === HV_C2 ? {who: 'Ottilie', title: 'the Tarnwick co-op', card: HVC_3144A_HTML()} :
    cl === 'brindlecote' ? {who: 'Delphine', title: 'the Brindlecote clinics', card: HV_3144A_CARD({who: 'the clinics', a: 'a clinic group', the: 'the clinics'})} : {who: 'Edda', title: 'the Compact', card: HV_3144A_CARD({who: 'the Compact', a: 'the Compact', the: 'the Compact'})};
  const picks = hvLetterPicks(cl);
  let cur = 0;
  while (true) {
    const rows = hvLetterRows(cl), done = rows.every(r => picks[r.id] === hvLetterRec(r));
    const items = rows.map(r => ({label: picks[r.id] ? hvLetterText(r, picks[r.id]) : 'Left out: ' + r.name, note: (r.req ? own.who + '’s call asks for it. ' : 'Optional. ') + '(A cycles)', meta: {k: r.id, lr: true, bot: picks[r.id] !== hvLetterRec(r)}}));
    items.push({label: 'Read the comparison card (16 CFR 314.4(a))', meta: {k: 'card'}});
    items.push({label: 'Read the letter as it stands', meta: {k: 'read'}});
    items.push({label: 'Send the draft to ' + own.who, meta: {k: 'send', bot: done}});
    const body = '<p>Each line: left/right (or A) changes its wording, or leaves it out. ' + own.who + ' asked for who directs you, the body that decides, the hours, the response times and what starts each, what is out of scope, and confidentiality. (game)</p>';
    const r = await UI.openModal('The engagement letter · ' + own.title, body, items, {closable: false, cursor: cur, inView: true, lr: true, cls: 'drill'});
    const step = (i, d) => { const row = rows[i]; if (!row) return; const cy = hvLetterCycle(row), at = cy.indexOf(picks[row.id] || 0); picks[row.id] = cy[(at + (d > 0 ? 1 : cy.length - 1)) % cy.length]; cur = i; };
    if (r && typeof r === 'object' && r.lr) { step(r.i, r.d); continue; }
    if (r >= 0 && r < rows.length) { step(r, 1); continue; }
    const k = items[r] && items[r].meta.k;
    if (k === 'card') { await UI.openModal('A comparison card', own.card, [{label: 'Back to the letter', meta: {back: true}}], {closable: false, cls: 'summary'}); cur = r; continue; }
    if (k === 'read') { await UI.openModal('The letter as it stands', hvLetterHtml(picks, null, cl), [{label: 'Back to the letter', meta: {back: true}}], {closable: false, cls: 'summary'}); cur = r; continue; }
    if (k === 'send') {
      const out = rows.filter(x => x.req && !picks[x.id]);
      const j = await UI.openModal('Send the draft?', hvLetterHtml(picks, null, cl) + (out.length ? '<p>Left out, though ' + own.who + ' asked for it: <b>' + out.map(x => esc(x.name)).join(', ') + '</b>.</p>' : '') + '<p>It goes to ' + own.who + ' as you send it, and it is yours: the scorecard reads it as sent.</p>',
        [{label: 'Send it', meta: {k: 'go', bot: true}}, {label: 'Back to the letter', meta: {k: 'back'}}], {closable: false, cursor: 1});
      if (j === 0) return Object.assign({}, picks);
      cur = r;
    }
  }
}
function hvLetterDebriefHtml(g, client) {
  const rowsOf = hvLetterRows(client || HV_C1), who = ({fennerby: 'Rowena', tarnwick: 'Ottilie', brindlecote: 'Delphine', compact: 'Edda'})[client || HV_C1];
  return '<table class="sc"><tr><th>Line</th><th>Sent as</th></tr>' + g.rows.filter(x => x.in || x.required).map(x => '<tr><td>' + esc(x.id + ' · ' + x.name) + '</td><td>' + esc(HV_GRADE_WORD[x.grade]) + '</td></tr>').join('') + '</table>' +
    '<ul>' + g.rows.filter(x => x.in && x.grade !== 'sound').map(x => '<li><b>' + esc(x.id + ' · ' + x.name) + '</b>: ' + esc(x.grade) + ', “' + esc(x.line) + '”. ' + esc(x.why) + '</li>').join('') +
    g.rows.filter(x => x.grade === 'omitted').map(x => '<li><b>' + esc(x.id + ' · ' + x.name) + '</b>: left out. ' + who + ' asked for ' + esc(rowsOf.find(r => r.id === x.id).topic) + '. Leaving it out costs more than a dull line would.</li>').join('') + '</ul>' +
    '<p>Required lines in their sound wording <b>' + g.complete + '%</b> · letter score <b>' + g.score + '</b> / 100 (game; only required lines earn, and a weak line costs)</p>';
}
async function hvLetterTask() {
  const h = hvC(HV_C1);
  // Fix pass (B-1): scoped to the card's rule; what any law requires of Fennerby is for the town's attorney.
  // Slice 2 fix pass (M-9): no claim at all about what applies to the town.
  await UI.openModal('Before you draft', '<p>This card is a comparison only. The rule on it applies to financial institutions as 16 CFR 314.2 defines them, by what a business does; this game makes no claim about what applies to Fennerby, which is for the town’s attorney. But that one US rule frames a contracted security lead in a shape worth seeing.</p>' + HV_3144A_HTML,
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
  if (await rnDesk()) return;
  if (await townDesk()) return;
  if (await pxDesk()) return;
  if (await coopDesk()) return;
  await say(f.cpSigned ? 'Your desk: two clients’ ledgers, each on its own screen, and two drawers that never share a file.' : f.hvSigned ? 'Your desk: Fennerby’s ledger on one screen, its drawer of records on the other.' : 'Your desk: an empty in-tray and a new nameplate.');
}
// The hours ledger on the practice's wall.
function hvLedgerHtml() {
  const h = hvState(), L = h.ledger, wk = hvWeek(Math.max(106, G.day));
  const short = id => id === 'practice' ? 'Practice' : id === HV_C1 ? 'Fennerby' : id === HV_C2 ? 'The co-op' : (HV_CLIENTS[id] && HV_CLIENTS[id].short) || id;
  const rows = L.entries.filter(e => e.week === wk).map(e => '<tr><td>' + esc(short(e.client)) + '</td><td>Day ' + e.at[0] + ' ' + e.at[1] + '</td><td>' + hvH(e.h) + '</td></tr><tr><td colspan="3" class="small">' + esc(e.what) + '</td></tr>').join('');
  // The Mooring Hitch Badge (slice 2): every client's open clocks side by side, soonest first.
  const rq = G.f.cpMooring ? L.requests.slice().sort((a, b) => (a.clock && !a.answered ? 0 : 1) - (b.clock && !b.answered ? 0 : 1) || (hvMin(a.due) || 0) - (hvMin(b.due) || 0)) : L.requests;
  const req = rq.map(r => '<li>' + esc(short(r.client) + ' · ' + r.id + ' · ' + r.from + ', ' + hvAtText(r.at)) + (r.clock ? ': clause ' + r.clause + ', due ' + hvAtText(r.due) + (r.told ? ', ' + esc(r.told) + ' told' : '') + (r.answered ? ', answered ' + hvAtText(r.answered) + (r.met ? ' (met)' : ' (late)') : ', open') : ': no clock (not a clause’s trigger); passed to ' + esc(r.passedTo || '') + (r.answered ? ', ' + hvAtText(r.answered) : '')) + '</li>').join('');
  const engaged = Object.keys(HV_CLIENTS).filter(id => G.f[HV_CLIENTS[id].flags.signed]);
  const line = id => { const c = HV_CLIENTS[id]; return esc(short(id)) + ': <b>' + hvH(hvUsed(id, wk)) + '</b> of ' + hvH(hvCap(id, wk)) + ' h used' + (hvApproved(id, wk) ? ' (' + hvH(hvApproved(id, wk)) + ' approved by ' + esc(c.capBy) + ')' : '') + '; committed work still to come ' + hvH(hvCommitted(id, wk)) + ' h; spare ' + hvH(Math.max(0, hvSpare(id, wk))) + ' h.'; };
  return '<p>Week of Days ' + hvWeekDays(wk)[0] + ' to ' + hvWeekDays(wk)[1] + '. ' + engaged.map(line).join(' ') + ' Each client’s hours are its own. (game)</p>' +
    (rows ? '<table class="sc"><tr><th>For</th><th>When</th><th>h</th></tr>' + rows + '</table>' : '<p>Nothing logged this week.</p>') +
    '<h3>Requests and their clocks</h3>' + (req ? '<ul class="small">' + req + '</ul>' : '<p class="small">None yet.</p>');
}
async function hvLedgerView() {
  if (!G.f.hvLetterSent) { await say('The hours ledger: a whiteboard ruled into weeks, one row per client. No client yet.'); return; }
  await UI.openModal('The hours ledger', hvLedgerHtml(), [{label: 'Back', meta: {back: true}}], {closable: false, cls: 'summary'});
}

/* ---------- Accessibility (slice 3 fix pass, N-11; Lighterage only) ----------
   Every modal gets an accessible name (aria-labelledby on #modal, pointing at its title) and focus moves to the title when it
   opens (not when the page holds a text box, which keeps its own focus); option rows are at least 44 px tall on touch. The
   shared engine is unchanged: doing this there would change the earlier editions' behaviour (BACKLOG.md). */
(function hvA11y() {
  if (typeof UI === 'undefined' || !UI.openModal || UI.hvA11y) return;
  const open = UI.openModal;
  UI.openModal = function (title, body, items, o) {
    const p = open.call(this, title, body, items, o);
    try {
      const m = this.modalEl, head = m && m.querySelector('.mhead');
      if (m && head) {
        head.id = 'hv-mtitle'; head.setAttribute('tabindex', '-1');
        if (title) { m.setAttribute('aria-labelledby', 'hv-mtitle'); m.removeAttribute('aria-label'); } else { m.removeAttribute('aria-labelledby'); m.setAttribute('aria-label', 'Lighterage'); }
        // Slice 4 fix pass (N-15): after a left or right press in the report builder, the focus stays on the row that changed.
        const row = o && o.hvRowFocus ? m.querySelector('.mopts .opt.cur') : null;
        if (row) { row.setAttribute('tabindex', '-1'); row.focus({preventScroll: true}); }
        else if (!m.querySelector('textarea, input') && head.focus) head.focus({preventScroll: true});
      }
    } catch (e) { /* never block a modal */ }
    return p;
  };
  UI.hvA11y = true;
  // Slice 4 fix pass (N-15): option notes at 12 px (the summary's floor), not .78em of 15 px.
  try { const st = document.createElement('style'); st.textContent = 'body.touch .mopts .opt{min-height:44px}body.touch #popts .opt{min-height:44px}.mopts .opt .note{font-size:12px}'; document.head.appendChild(st); } catch (e) { /* no DOM */ }
})();
