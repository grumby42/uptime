/* ============================================================
   UPTIME · editions/lighterage/ledger.js
   Lighterage's primitives (game models):
   - the hours ledger (SPEC_ed4 primitive 1): each client buys a fixed number of
     hours a week (Monday to Sunday); every action is logged against the one
     client it was for; a client's work can be logged neither against another
     client nor against the practice's own unbilled time; the practice's own
     time is limited too (its weekly capacity, every client's bought hours and
     its admin). Going over a client's hours needs the body that set them to
     decide it first, in writing (for Fennerby, its council: the administrator
     directs the work within the hours and cannot approve more). Each client's
     week has its committed work; a drill's extra queries (a broad one +0.5 h, a
     trap +0.25 h) come only from the week's spare hours, so the committed work
     always fits;
   - response-time clauses: each clause starts at its trigger, counted in hours
     or working days. T1 (an incident) starts at a call to the incident line
     from any caller the letter names, and whoever directs the practice that day
     is told; T2 (other requests) at a written request from whoever directs the
     practice (the owner, or the person her written delegation names for that
     day). Anything else starts no clock: it is logged and passed on;
   - the per-client evidence store and its walls: every drill names its client,
     and each of its sources names a record in that client's store, or a person
     who is that client's; anything else is refused when the drill is built,
     and so is a record dated after the drill. Each drill's result records the
     store it read and the store it wrote to. A fact moves between clients only
     with both owners' written consent, and a personal record never moves;
   - all per-client state is keyed by client (G.hv.c[client]): the letter, the
     plan, the appetite, the register, the council, the directive, the minute,
     the delegation, the drills, the routes, the needs, REQ answers;
   - the engagement letter: rows with one sound wording and weak ones, graded
     as sent (only required rows earn, so optional credit never cancels a
     penalty);
   - the decisions log and routing (one decider per decision; the practice
     signs none of them), and the invariant (hvAuditNow) at each checkpoint;
   - the narrative clock (hvNow) and the outcomes' times (HV_OUTCOMES): no
     character speaks of an outcome before its time, checked from each line's
     own words (HV_SIGNS) as well as its tags.
   - slice 2 (the water co-op): a second client with its own hours (set by its
     board), clauses, store, letter and register; the confidentiality walls
     built whole: every note the practice sends to a client is recorded (to
     whom, when, its words, the records it carries); a note or a client's line
     that names another client, or carries another client's fact, is a leak; a
     leak in play is recorded as a breach against the client whose confidence
     was broken, and its owner told in writing the same day; consents are
     recorded in both clients' engagement files; the invariant checks all of it.
   State: G.hv (hvState() creates the parts a save lacks, and moves a save from
   before the fix pass into the per-client shape).
   Timeline: docs/design/edition4-timeline.md.
   ============================================================ */
'use strict';

const HV_PRACTICE_CAP = 40;   // the practice's own hours in a week (game)
const HV_QUERY_COST = {broad: 0.5, trap: 0.25};   // a drill's extra queries, on top of the drill's own hours (game)
const HV_CLIENTS = {
  fennerby: {id: 'fennerby', name: 'Fennerby', owner: 'Rowena Arkwell', ownerRole: 'town administrator', body: 'Fennerby’s town council',
    capBy: 'Fennerby’s town council',   // its resolution of Day 100 set the hours: only it can approve more
    bought: 8, effective: [106, '15:00'],
    people: ['Rowena Arkwell', 'Wenna Pollard', 'Hugh Tremlett', 'Neve Callard', 'Hilde Brennock'],
    callers: ['Rowena Arkwell', 'Wenna Pollard', 'Hugh Tremlett', 'Neve Callard'],   // named for the incident line in the letter as signed
    notOwner: ['Neve Callard'],   // makes the changes the owner decides: never a risk's owner
    clauses: {T1: {h: 2}, T2: {wd: 2}},
    // The words that identify this client to anyone else (its name, its people, its contractor): a note to another client,
    // or another client's person's line, that carries one of them is a leak (slice 2, the walls).
    names: ['Fennerby', 'Rowena', 'Arkwell', 'Wenna', 'Pollard', 'Tremlett', 'Neve', 'Callard', 'Morwenna', 'Bly', 'Hilde', 'Brennock', 'Thackmoor'],
    flags: {register: 'hvRegister', approved: 'approved', signed: 'hvSigned'}, capNote: 'The 8 are the council’s cap, set by its resolution.',
    // The week's committed work (weeks of Days 106 and 113): each item's hours, logged when it is done.
    committed: {106: [['plan', 1], ['appetite', 1.5], ['drill:access', 1], ['drill:restore', 1], ['drill:directs', 0.5], ['directive', 0.5], ['register', 0.5], ['papers', 0.5], ['council', 1]],
      113: [['requirement', 1.5], ['note', 0.5]]}},
  // Client 2 (slice 2): the water co-op. Its board set the 6 hours (resolution of Day 102); the general manager directs.
  tarnwick: {id: 'tarnwick', name: 'the Tarnwick co-op', owner: 'Ottilie Grisdale', ownerRole: 'general manager', body: 'the co-op’s board',
    capBy: 'the co-op’s board', bought: 6, effective: [113, '15:00'],
    people: ['Ottilie Grisdale', 'Emrys Hollin', 'Rhian Tavener', 'Dunstan Elcombe'],
    callers: ['Ottilie Grisdale', 'Emrys Hollin', 'Rhian Tavener'],
    notOwner: ['Emrys Hollin'],   // the chief operator runs operations; he is not the decider of record
    clauses: {T1: {h: 1}, T2: {wd: 3}},
    names: ['Tarnwick', 'Ottilie', 'Grisdale', 'Emrys', 'Hollin', 'Rhian', 'Tavener', 'Dunstan', 'Elcombe', 'Rillmark'],
    flags: {register: 'cpRegister', approved: 'boardApproved', signed: 'cpSigned'}, capNote: 'The 6 are the board’s cap, set by its resolution.',
    committed: {113: [['appetite', 1], ['drill:session', 1], ['drill:wall', 0.5], ['drill:decides', 0.5], ['vendorpath', 0.5], ['register', 0.5], ['papers', 0.25], ['incident', 0.25], ['board', 1]]}}
};
const HV_WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const hvDayName = d => HV_WEEKDAYS[(d - 1) % 7];
const hvAt = (d, t) => [d, t];
const hvMin = a => a ? (a[0] - 1) * 1440 + (+a[1].slice(0, 2)) * 60 + (+a[1].slice(3, 5)) : null;
const hvAtText = a => a ? 'Day ' + a[0] + ' ' + a[1] : '—';
const hvWeek = day => Math.floor((day - 1) / 7);          // Monday-to-Sunday weeks: Days 106 to 112 are one week
const hvWeekDays = w => [w * 7 + 1, w * 7 + 7];
const hvH = n => { const r = Math.round(n * 100) / 100; return Number.isInteger(r * 10) ? r.toFixed(1) : String(r); };
function hvWorkingDaysAfter(a, n) {
  let d = a[0];
  for (let k = 0; k < n;) { d++; if ((d - 1) % 7 < 5) k++; }
  return [d, a[1]];
}

/* ---------- State ---------- */
const HV_PER_CLIENT = ['letter', 'plan', 'appetite', 'register', 'council', 'directive', 'minute', 'delegation', 'drills', 'routes', 'needs'];
function hvState() {
  if (!G.hv) G.hv = {};
  const h = G.hv;
  // A save from before the fix pass kept Fennerby's parts at the top: move them under the client they belong to.
  const old = HV_PER_CLIENT.filter(k => h[k] !== undefined);
  if (old.length) {
    if (!h.c) h.c = {};
    const f = h.c.fennerby || (h.c.fennerby = {});
    for (const k of old) { if (f[k] === undefined || f[k] === null) f[k] = h[k]; delete h[k]; }
    if (Array.isArray(f.routes)) f.routes.forEach(r => { r.client = 'fennerby'; });
    if (f.drills) for (const k in f.drills) Object.assign(f.drills[k], {read: 'fennerby', wrote: 'fennerby'});
  }
  const base = {carry: null, terms: null, ledger: null, decisions: [], dojo: [false, false, false], dojo2: [false, false, false], audit: [], said: [], moves: [], c: {},
    sent: [], breaches: [], consents: []};
  for (const k in base) if (h[k] === undefined) h[k] = base[k];
  if (!h.ledger) h.ledger = {entries: [], approvals: [], requests: []};
  return h;
}
// One client's own state, created on first use.
function hvC(client) {
  const h = hvState(), c = h.c[client] || (h.c[client] = {});
  const base = {letter: null, plan: null, appetite: null, register: null, council: null, directive: null, minute: null, delegation: null,
    drills: {}, routes: [], needs: {met: 0, total: 0}, answers: {}, hoursAsk: null, file: []};
  for (const k in base) if (c[k] === undefined) c[k] = base[k];
  return c;
}

/* ---------- The hours ledger ---------- */
// The client an action is for is fixed by the action; `bucket` is where someone tries to log it. Only a match is allowed:
// a client's work never goes on another client's hours (no borrowing) nor on the practice's unbilled time (no hiding).
function hvUsed(client, week) { return hvState().ledger.entries.filter(e => e.bucket === client && e.week === week).reduce((s, e) => s + e.h, 0); }
function hvWaste(client, week) { return hvState().ledger.entries.filter(e => e.bucket === client && e.week === week && e.waste).reduce((s, e) => s + e.h, 0); }
function hvApproved(client, week) { return hvState().ledger.approvals.filter(a => a.client === client && a.week === week).reduce((s, a) => s + a.h, 0); }
function hvCap(client, week) { const c = HV_CLIENTS[client]; return c ? c.bought + hvApproved(client, week) : Infinity; }
function hvLeft(client, week) { return hvCap(client, week) - hvUsed(client, week); }
// The week's committed work not yet logged.
function hvCommitted(client, week) {
  const c = HV_CLIENTS[client], plan = c && c.committed && Object.entries(c.committed).find(([d]) => hvWeek(+d) === week);
  if (!plan) return 0;
  const done = new Set(hvState().ledger.entries.filter(e => e.bucket === client && e.week === week && e.work).map(e => e.work));
  return plan[1].filter(([id]) => !done.has(id)).reduce((s, [, h]) => s + h, 0);
}
// What the week can spare for anything beyond its committed work.
function hvSpare(client, week) { return hvLeft(client, week) - hvCommitted(client, week); }
function hvPracticeUsed(week) { return hvState().ledger.entries.filter(e => e.week === week).reduce((s, e) => s + e.h, 0); }
// The practice's week: its capacity, every client's bought hours (committed whether used or not), its own admin.
function hvPracticeWeek(week) {
  const admin = hvState().ledger.entries.filter(e => e.bucket === 'practice' && e.week === week).reduce((s, e) => s + e.h, 0);
  const bought = Object.values(HV_CLIENTS).filter(c => hvMin([c.effective[0], c.effective[1]]) <= hvMin([hvWeekDays(week)[1], '23:59'])).reduce((s, c) => s + c.bought + hvApproved(c.id, week), 0);
  return {cap: HV_PRACTICE_CAP, bought, admin, free: HV_PRACTICE_CAP - bought - admin};
}
// Log hours. act: {client ('practice' for the practice's own time), h, what, at: [day, 'hh:mm'], bucket?, work? (a committed
// item's id), waste? (a query that decided nothing)}.
function hvLog(act) {
  const L = hvState().ledger, bucket = act.bucket || act.client, week = hvWeek(act.at[0]);
  if (bucket !== act.client) return {ok: false, reason: act.client === 'practice' ? 'the practice’s own time is not billed to a client' : bucket === 'practice' ? 'a client’s work goes on that client’s hours, not the practice’s own time' : 'no borrowing: ' + act.client + '’s work cannot go on ' + bucket + '’s hours'};
  if (act.client !== 'practice') {
    const c = HV_CLIENTS[act.client];
    if (!c) return {ok: false, reason: 'no engagement with ' + act.client};
    if (hvMin(act.at) < hvMin(c.effective)) return {ok: false, reason: 'before the engagement’s signature (' + hvAtText(c.effective) + '): the practice’s own time'};
    if (hvUsed(act.client, week) + act.h > hvCap(act.client, week) + 1e-9) return {ok: false, reason: 'over', over: hvUsed(act.client, week) + act.h - hvCap(act.client, week)};
  } else if (hvPracticeWeek(week).free - act.h < -1e-9) return {ok: false, reason: 'over the practice’s own week'};
  L.entries.push(Object.assign({client: act.client, bucket: bucket, h: act.h, what: act.what, at: act.at.slice(), week: week}, act.work ? {work: act.work} : {}, act.waste ? {waste: true} : {}));
  return {ok: true};
}
// Written approval of hours over a client's bought hours: only the body that set them (HV_CLIENTS[c].capBy), in writing,
// recorded with its time. Neither the owner nor anyone acting for her can approve hours over the cap her governing body set.
function hvApprove(client, week, h, by, at, inWriting) {
  const c = HV_CLIENTS[client];
  if (!c) return {ok: false, reason: 'no engagement with ' + client};
  if (!inWriting) return {ok: false, reason: 'not in writing'};
  if (by !== c.capBy) return {ok: false, reason: by + ' did not set ' + c.name + '’s hours: only ' + c.capBy + ' can approve more, by resolution'};
  hvState().ledger.approvals.push({client: client, week: week, h: h, by: by, at: at.slice(), inWriting: true});
  return {ok: true};
}

/* ---------- Who directs the practice: the owner, and on a delegated day the person her written delegation names ---------- */
// A delegation adds a director for its day and scope; it does not take the owner's place (she can still be reached).
function hvDelegation(client, day) { const c = hvState().c[client], dl = c && c.delegation; return dl && dl.client === client && dl.day === day ? dl : null; }
function hvDirectors(client, day) { const C = HV_CLIENTS[client]; if (!C) return []; const dl = hvDelegation(client, day); return [C.owner].concat(dl ? [dl.to] : []); }
// Whoever is on duty that day (a request is passed to her; she is told of an incident call).
function hvOnDuty(client, day) { const dl = hvDelegation(client, day); return dl ? dl.to : HV_CLIENTS[client] && HV_CLIENTS[client].owner; }

/* ---------- Response-time clauses (from the letter as signed) ---------- */
const HV_CLAUSES = {
  T1: {id: 'T1', name: 'Security incident', trigger: 'the town’s call to the practice’s incident line, from a caller the letter names', window: {h: 2}},
  T2: {id: 'T2', name: 'Other requests', trigger: 'the written request reaching the practice', window: {wd: 2}}
};
// Each client's own clauses (HV_CLIENTS[c].clauses: the co-op's T1 is 1 hour, its T2 3 working days); Fennerby's by default.
function hvWindow(clause, client) { const C = client && HV_CLIENTS[client]; return (C && C.clauses && C.clauses[clause]) || HV_CLAUSES[clause].window; }
function hvDue(clause, at, client) {
  const w = hvWindow(clause, client);
  if (!w.h) return hvWorkingDaysAfter(at, w.wd);
  const m = hvMin(at) + w.h * 60, t = m % 1440;
  return [Math.floor(m / 1440) + 1, String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0')];
}
// A request reaching the practice. T1: a call to the incident line from any caller the letter names starts the clock, and
// whoever directs the practice that day is told. T2: a written request from whoever directs the practice starts it.
// Anything else starts no clock: it is logged and passed to whoever is on duty.
function hvRequest(r) {
  const L = hvState().ledger, C = HV_CLIENTS[r.client], duty = hvOnDuty(r.client, r.at[0]);
  let clock = false;
  if (C && r.clause === 'T1') clock = C.callers.includes(r.from);
  else if (C && r.clause === 'T2') clock = !!r.inWriting && hvDirectors(r.client, r.at[0]).includes(r.from);
  const rec = Object.assign({}, r, {at: r.at.slice(), clock: clock, due: clock ? hvDue(r.clause, r.at, r.client) : null, answered: null,
    told: clock && r.clause === 'T1' ? duty : null, passedTo: clock ? null : duty});
  L.requests = L.requests.filter(x => !(x.id === r.id && x.client === r.client)).concat([rec]);
  return rec;
}
function hvAnswer(id, at, client) {
  const r = hvState().ledger.requests.find(x => x.id === id && (!client || x.client === client)); if (!r) return null;
  r.answered = at.slice(); r.met = r.clock ? hvMin(at) <= hvMin(r.due) : null;
  return r;
}
function hvBreaches(client) { return hvState().ledger.requests.filter(r => (!client || r.client === client) && r.clock && ((r.answered && !r.met) || (!r.answered && hvMin(hvNow()) > hvMin(r.due)))).length; }

/* ---------- The per-client evidence store (records in HV_STORES, town-data.js; drills in HV_DRILLS[client]) ---------- */
// Build a drill for its own client: every source names a record in that client's store, dated at or before the drill, or a
// person who is that client's. Anything else (another client's record, "what you remember from another client") is refused.
function hvDrillBuild(key, client) {
  const D = (HV_DRILLS[client] || {})[key], store = HV_STORES[client], C = HV_CLIENTS[client];
  if (!D) throw new Error('no drill ' + key + ' for ' + client);
  if (D.client !== client) throw new Error('wall: drill ' + key + ' is ' + D.client + '’s, not ' + client + '’s');
  if (!store) throw new Error('wall: no store for ' + client);
  for (const s of D.sources) {
    if (!s.rec) {
      if (!s.person || !C || !C.people.includes(s.person)) throw new Error('wall: source ' + s.id + ' is neither a record in ' + client + '’s store nor one of ' + client + '’s people');
      continue;
    }
    const R = store.records[s.rec];
    if (!R) throw new Error('wall: record ' + s.rec + ' is not in ' + client + '’s store');
    if (R.at && hvMin(R.at) > hvMin(D.at)) throw new Error('record ' + s.rec + ' is dated after the drill (' + hvAtText(R.at) + ' > ' + hvAtText(D.at) + ')');
  }
  return D;
}
// Moving a fact between clients: both owners' written consent, and never a personal record.
function hvMove(m) {
  const S = HV_STORES[m.from], R = S && S.records[m.rec], A = HV_CLIENTS[m.from], B = HV_CLIENTS[m.to];
  if (!R || !A || !B) return {ok: false, reason: 'no record ' + m.rec + ' in ' + m.from + '’s store'};
  if (R.personal) return {ok: false, reason: 'personal records never move between clients'};
  const missing = [A.owner, B.owner].filter(n => !(m.consents && m.consents[n] === 'written'));
  if (missing.length) return {ok: false, reason: 'needs both owners’ written consent (missing: ' + missing.join(', ') + ')'};
  const mv = {rec: m.rec, from: m.from, to: m.to, consents: Object.assign({}, m.consents), at: m.at.slice()};
  hvState().moves.push(mv);
  // Recorded in both engagement files; each file names its own client's records, the other client unnamed.
  hvC(m.from).file.push({type: 'move', rec: m.rec, of: 'own', at: m.at.slice()});
  hvC(m.to).file.push({type: 'move', rec: m.rec, of: 'other', at: m.at.slice()});
  return {ok: true};
}

/* ---------- The confidentiality walls (slice 2): what the practice sends, consents, breaches ---------- */
// The words of another client in a text: its names (its own name, its people, its contractor). Case-sensitive, whole words.
function hvNamesIn(text, client) { const C = HV_CLIENTS[client]; if (!C || !C.names) return []; return C.names.filter(n => new RegExp('(^|[^\\p{L}])' + n + '(?![\\p{L}])', 'u').test(text || '')); }
// Which other clients a note or line reaches into: by their names in its words, or by a record of theirs it carries.
function hvLeaksOf(item, to) {
  const out = [];
  for (const id in HV_CLIENTS) {
    if (id === to) continue;
    const names = hvNamesIn(item.text, id), facts = (item.facts || []).filter(f => f.client === id);
    if ((names.length || facts.length) && !hvMoveCovers(id, to, facts, names)) out.push({client: id, names: names, facts: facts.map(f => f.rec)});
  }
  return out;
}
// A recorded move (both owners' written consent) covers only the records it moved, never a name.
function hvMoveCovers(from, to, facts, names) { if (names.length || !facts.length) return false; return facts.every(f => hvState().moves.some(m => m.from === from && m.to === to && m.rec === f.rec)); }
// The practice sends something to a client in writing (or says it to the client's governing body): recorded with its words and
// the records it carries. A leak is recorded as a breach against each client whose confidence it broke, and that client's
// owner is told in writing the same day (the practice's own time), without naming the client it reached.
function hvSend(to, text, at, opts) {
  const h = hvState(), o = opts || {};
  const item = {id: 'S' + (h.sent.length + 1), to: to, at: at.slice(), text: text, facts: (o.facts || []).slice(), what: o.what || ''};
  h.sent.push(item);
  if (!o.noBreachCheck) for (const L of hvLeaksOf(item, to)) hvBreach(L.client, item, L);
  return item;
}
function hvBreach(client, item, L) {
  const h = hvState(), C = HV_CLIENTS[client];
  const b = {id: 'B' + (h.breaches.length + 1), client: client, sent: item.id, to: item.to, at: item.at.slice(), names: L.names, facts: L.facts, told: C ? C.owner : null};
  h.breaches.push(b);
  hvC(client).file.push({type: 'breach', id: b.id, at: item.at.slice(), told: b.told});
  // The notice: the practice's own time; it names neither the other client nor its people.
  const notice = 'Notice from the practice: on Day ' + item.at[0] + ' at ' + item.at[1] + ' the practice’s note to another client carried ' + (L.names.length ? 'your name' : 'a fact from your records') + '. It should not have. Nothing more of yours goes to that client.';
  hvSend(client, notice, item.at, {what: 'breach notice', noBreachCheck: true});
  hvLog({client: 'practice', h: 0.25, what: 'A confidentiality breach notice to ' + (C ? C.owner : client), at: item.at});
  return b;
}
function hvConfBreaches(client) { return hvState().breaches.filter(b => b.client === client).length; }
// A consent between two clients' owners (a conflict of interest, or a move): each owner's own, in writing, recorded in BOTH
// engagement files (each file names only its own client; the other is "the other client").
function hvConsentOpen(id, about, clients) { const h = hvState(); if (!h.consents.some(c => c.id === id)) h.consents.push({id: id, about: about, clients: clients.slice(), by: {}}); return h.consents.find(c => c.id === id); }
function hvConsentGive(id, client, at, inWriting) {
  const k = hvState().consents.find(c => c.id === id); if (!k || !k.clients.includes(client)) return {ok: false, reason: 'no such consent'};
  if (!inWriting) return {ok: false, reason: 'not in writing'};
  k.by[client] = {owner: HV_CLIENTS[client].owner, at: at.slice(), written: true};
  for (const c of k.clients) hvC(c).file.push({type: 'consent', id: id, of: c === client ? 'own' : 'other', at: at.slice()});
  return {ok: true};
}
function hvConsented(id) { const k = hvState().consents.find(c => c.id === id); return !!k && k.clients.every(c => k.by[c] && k.by[c].written); }

/* ---------- The engagement letter: picks, grading as sent ---------- */
// Each client's own letter rows (slice 2: the co-op's in coop-data.js); Fennerby's by default.
function hvLetterRows(client) { return client === 'tarnwick' ? HVC_LETTER_ROWS : HV_LETTER_ROWS; }
function hvLetterGood(r) { return r.variants.findIndex(v => v.good) + 1; }
// A row's wordings in a seeded order (the first wording shown says nothing about its grade); 0 is "left out".
function hvLetterCycle(r) { return [0].concat(shuffleOrder(r.variants.map(v => ({label: v.label})), {shuffle: true}).map(i => i + 1)); }
function hvLetterRec(r) { return hvLetterGood(r); }   // the bot's letter: every row in its sound wording
function hvLetterText(r, pick) { return pick ? r.variants[pick - 1].label : ''; }
// Scale (Charter's report scale): +20 a sound required line, 0 a sound optional line, -10 a weak line (required or optional),
// -20 a required row left out; out of 20 per required row; 0 to 100. Only required rows earn, so optional credit never
// cancels a penalty. complete: the required lines present in their sound wording, %.
function hvLetterGrade(picks, rows) {
  const out = (rows || HV_LETTER_ROWS).map(r => { const p = picks[r.id] || 0, v = p ? r.variants[p - 1] : null;
    return {id: r.id, name: r.name, required: !!r.req, pick: p, in: !!p, grade: v ? v.grade : r.req ? 'omitted' : 'out', why: v ? v.why : '', line: hvLetterText(r, p)}; });
  const req = out.filter(x => x.required), weak = out.filter(x => x.in && x.grade !== 'sound'), omitted = req.filter(x => !x.in), soundReq = req.filter(x => x.grade === 'sound');
  const points = 20 * soundReq.length - 10 * weak.length - 20 * omitted.length;
  return {rows: out, weak: weak.map(x => x.id), omitted: omitted.map(x => x.id), score: Math.max(0, Math.min(100, Math.round(100 * points / (20 * req.length)))),
    complete: Math.round(100 * soundReq.length / req.length), present: Math.round(100 * (req.length - omitted.length) / req.length)};
}
// The letter as Rowena signs it: every required row in its sound wording (any weak or missing one put right at signing,
// recorded as corrected by the town); sound optional rows kept; weak optional rows struck. It names the incident line's callers.
function hvLetterSigned(picks, client) {
  const cl = client || 'fennerby', C = HV_CLIENTS[cl], rows = [], corrected = [], struck = [];
  for (const r of hvLetterRows(cl)) {
    const p = picks[r.id] || 0, v = p ? r.variants[p - 1] : null;
    if (r.req) { if (!v || !v.good) corrected.push(r.id); rows.push({id: r.id, text: r.variants[hvLetterGood(r) - 1].label}); }
    else if (v && v.good) rows.push({id: r.id, text: v.label});
    else if (v) struck.push(r.id);
  }
  return {rows: rows, corrected: corrected, struck: struck, callers: C.callers.slice(), by: C.owner, at: C.effective.slice()};
}
const HV_GRADE_WORD = {sound: 'sound', misplaced: 'misplaced', vague: 'vague', overreaching: 'overreaching', omitted: 'left out (required)', out: 'left out'};

/* ---------- Decisions and routing: one decider per decision; the practice signs none ---------- */
function hvDecide(d) { const h = hvState(); h.decisions = h.decisions.filter(x => x.id !== d.id).concat([Object.assign({}, d, {at: d.at.slice()})]); return d; }
// Routes are keyed by client and key: two clients' "disable" routes are two routes.
function hvRoute(client, key, first) { const c = hvC(client); if (!c.routes.some(r => r.key === key)) c.routes.push({client: client, key: key, first: !!first}); }
function hvSignedPct(client) { const r = hvC(client).routes; return r.length ? Math.round(100 * r.filter(x => x.first).length / r.length) : null; }

/* ---------- The narrative clock and the outcomes' times ---------- */
// Each step of the objective chain has its time; "now" is the time of the last step done (the next step's start before it).
const HV_STEPS = [
  ['start', [106, '08:30']], ['hvTerms', [106, '09:00']], ['hvCall', [106, '09:45']], ['hvLetterSent', [106, '12:00']], ['hvSigned', [106, '15:10']],
  ['hvPlan', [106, '16:00']], ['hvDay106', [107, '09:00']], ['hvAppetite', [107, '10:30']], ['hvDrillA', [107, '11:50']], ['hvDrillB', [107, '15:15']],
  ['hvDay107', [108, '09:00']], ['hvDrillC', [108, '09:45']], ['hvDirective', [108, '11:25']], ['hvRegister', [108, '14:30']], ['hvDojoDone', [108, '16:00']],
  ['hvDay108', [109, '09:00']], ['hvPurchase', [109, '09:10']], ['hvCouncil', [109, '19:05']], ['hvSummary', [110, '09:00']],
  // Slice 2 (Days 113 to 117): the co-op's week, with Fennerby's light week in the same days.
  ['cpStart', [113, '08:30']], ['cpReq2', [113, '08:40']], ['cpCall', [113, '09:15']], ['cpLetterSent', [113, '12:00']], ['cpSigned', [113, '15:10']],
  ['cpReq2Sent', [113, '17:00']], ['cpDay113', [114, '09:00']], ['cpAppetite', [114, '10:00']], ['cpDrillA', [114, '11:50']], ['cpConflict', [114, '15:00']],
  ['cpDay114', [115, '09:00']], ['cpDrillC', [115, '09:45']], ['cpVendor', [115, '11:45']], ['cpRegister', [115, '14:30']], ['cpDojoDone', [115, '16:00']],
  ['cpDay115', [116, '09:00']], ['cpNight', [116, '09:10']], ['cpBoard', [116, '19:45']], ['cpSummary', [117, '09:00']]];
function hvNow(f) { const F = f || (G && G.f) || {}; let now = HV_STEPS[0][1]; for (const [k, at] of HV_STEPS) if (k === 'start' || F[k]) now = at; return now; }
// When each outcome happens. A line that knows an outcome may be spoken only at or after its time.
const HV_OUTCOMES = {
  minute: [102, '15:00'], call1: [106, '09:30'], signed: [106, '15:00'], req1: [106, '15:10'], statementAsked: [106, '15:10'], planApproved: [106, '16:00'],
  disabled: [107, '11:40'], rotated: [107, '11:45'], restoreDecided: [107, '15:10'], delegation: [107, '17:10'], call2: [108, '08:40'], purchaseRec: [108, '11:20'],
  registerSet: [108, '14:30'], papers: [108, '17:00'], purchaseDecided: [109, '09:00'], approved: [109, '18:40'],
  // Slice 2.
  req2: [113, '08:30'], callC1: [113, '09:00'], signedC: [113, '15:00'], reqC0: [113, '15:10'], req2Sent: [113, '17:00'], gatewayOff: [114, '11:40'], maint2: [114, '11:50'],
  reqC1: [114, '14:00'], disclosed: [114, '14:30'], consentT: [114, '14:40'], consentAsked: [114, '15:00'], cmp: [114, '15:00'], consentF: [115, '09:30'], ewsRule: [115, '11:20'],
  registerC: [115, '14:30'], papersC: [115, '17:00'], nightCall: [115, '23:10'], nightDecided: [116, '09:00'], boardApproved: [116, '19:40']};
function hvKnown(o, now) { return hvMin(HV_OUTCOMES[o]) <= hvMin(now || hvNow()); }
// The signs of each outcome in a line's own words (fix pass, M-6: the timing check reads what a line says, not only how it
// was tagged). A line whose words show an outcome knows it, whatever its tags say.
const HV_SIGNS = [
  ['call1', /\b(my letter|engagement letter|security lead|8 hours a week|three questions|letter signed)\b/i],
  ['signed', /\b(signed, and in effect|in effect|the letter is signed|letter’s signed)\b/i],
  ['statementAsked', /\b(statement|appetite)\b/i],
  ['disabled', /\b(are off|off now|off since|disabled)\b/i],
  ['rotated', /\b(password changed|password’s changed|new password)\b/i],
  ['restoreDecided', /\b(every server, every month|restored by Friday)\b/i],
  ['delegation', /\b(I act for her|I direct you|acting administrator|she left a note|left a note)\b/i],
  ['call2', /\b(phoned you|councillor’s request)\b/i],
  ['purchaseRec', /\b(your note|decides the quote)\b/i],
  ['registerSet', /\bF[1-5] is (mine|yours|hers)\b/i],
  ['papers', /\b(papers went|papers are out)\b/i],
  ['purchaseDecided', /\b(requirement first|not that quote|not this one yet|decided the quote)\b/i],
  ['approved', /\b(approved the statement|approved, and signed|statement approved|council approved)\b/i],
  // Slice 2.
  ['req2', /\b(requirement draft|draft the requirement|draft of the requirement)\b/i],
  ['signedC', /\b(our letter’s signed|letter is signed, and in effect)\b/i],
  ['gatewayOff', /\b(gateway’s off|gateway is off|off between windows|between approved windows)\b/i],
  ['maint2', /\bmaint2\b/],
  ['disclosed', /\b(another client of (yours|the practice)|another client uses)\b/i],
  ['consentF', /\b(I consented|gave my consent|both consented|other client’s owner consented)\b/i],
  ['ewsRule', /\b(engineering workstation only|EWS-01 only|to EWS-01, not)\b/i],
  ['registerC', /\bT[1-5] is (mine|yours|hers)\b/i],
  ['nightCall', /\b(last night|23:10|23:05)\b/i],
  ['boardApproved', /\b(board approved|approved by the board|board accepted)\b/i]];
function hvSigns(text) { return HV_SIGNS.filter(([, re]) => re.test(text || '')).map(([o]) => o); }

/* ---------- The invariant (rules and records agree), at each checkpoint ---------- */
function hvAuditNow() {
  const h = hvState(), L = h.ledger, bad = [];
  // Hours: no entry on another bucket; no client's week over its bought hours without the body that set them approving
  // more in writing; no approval by anyone else.
  for (const e of L.entries) if (e.bucket !== e.client) bad.push('ledger: ' + e.what + ' logged on ' + e.bucket + ', not ' + e.client);
  for (const c of Object.values(HV_CLIENTS)) for (const w of [...new Set(L.entries.filter(e => e.client === c.id).map(e => e.week))]) {
    if (hvUsed(c.id, w) > hvCap(c.id, w) + 1e-9) bad.push('ledger: ' + c.name + ' week of Day ' + hvWeekDays(w)[0] + ' at ' + hvH(hvUsed(c.id, w)) + ' h, over ' + hvH(hvCap(c.id, w)) + ' without the approval of ' + c.capBy);
  }
  for (const a of L.approvals) { const c = HV_CLIENTS[a.client]; if (!c || a.by !== c.capBy || !a.inWriting) bad.push('ledger: extra hours approved by ' + a.by + ', not by ' + (c ? c.capBy : 'a client') + ', which set the hours, in writing'); }
  // Decisions: one decider each, a client's person; the practice signs none; none recorded before its own time.
  for (const d of h.decisions) {
    const c = HV_CLIENTS[d.client];
    if (!d.decider || /practice|CISO|you\b/i.test(d.decider) || /practice|CISO|you\b/i.test(d.signedBy || '')) bad.push('decision ' + d.id + ': decided or signed by the practice');
    else if (c && !c.people.includes(d.signedBy) && d.signedBy !== c.body) bad.push('decision ' + d.id + ': signed by ' + d.signedBy + ', not one of ' + c.name + '’s deciders');
    // Slice 2: whoever runs operations and makes the changes (the chief operator; Fennerby's IT coordinator) is never the
    // decider of record; a risk above the client's appetite is its governing body's to decide (LESSONS 9).
    if (c && (c.notOwner || []).some(n => n === d.decider || n === d.signedBy)) bad.push('decision ' + d.id + ': ' + d.decider + ' is not the decider of record');
    if (c && d.above && d.decider !== c.body) bad.push('decision ' + d.id + ': above the appetite, decided by ' + d.decider + ', not by ' + c.body);
    if (hvMin(d.at) > hvMin(hvNow())) bad.push('decision ' + d.id + ': recorded at ' + hvAtText(d.at) + ', after now');
  }
  for (const cid in h.c) {
    const cs = h.c[cid], C = HV_CLIENTS[cid];
    // The appetite: the client's own body approves it, never the Compact Board; not before its time.
    if (cs.appetite && cs.appetite.approvedBy && (!C || cs.appetite.approvedBy !== C.body)) bad.push('appetite: ' + cid + '’s approved by ' + cs.appetite.approvedBy);
    if (C && C.flags && cs.appetite && cs.appetite.approvedBy && !hvKnown(C.flags.approved)) bad.push('appetite: ' + cid + '’s approved before its body’s decision');
    // The register: every line an owner who is the client's person (never the practice, a departed contractor or the
    // person who makes the changes) and a review date.
    const lines = HV_REG[cid];
    if (cs.register && lines && C && C.flags && G.f[C.flags.register]) for (const l of lines) { const o = cs.register.owners[l.id]; if (!o || !C.people.includes(o) || (C.notOwner || []).includes(o) || !cs.register.review[l.id]) bad.push('register: ' + l.id + ' has no owner and review date that hold'); }
    // The walls: every drill result recorded under a client is that client's drill, read from its store and written to it,
    // and every source it names is a record in that store or a person of that client's.
    for (const k in cs.drills || {}) {
      const r = cs.drills[k], D = (HV_DRILLS[cid] || {})[k];
      if (!D || D.client !== cid) { bad.push('wall: drill ' + k + ' recorded under ' + cid + ' is not ' + cid + '’s'); continue; }
      if (r.read !== cid || r.wrote !== cid) bad.push('wall: drill ' + cid + ':' + k + ' read ' + r.read + '’s store and wrote to ' + r.wrote + '’s');
      for (const s of D.sources) {
        if (s.rec && !(HV_STORES[cid] && HV_STORES[cid].records[s.rec])) bad.push('wall: drill ' + cid + ':' + k + ' read ' + s.rec + ' outside ' + cid + '’s store');
        if (!s.rec && !(C && C.people.includes(s.person))) bad.push('wall: drill ' + cid + ':' + k + ' heard ' + (s.person || s.name) + ', not one of ' + cid + '’s people');
      }
    }
    for (const r of cs.routes || []) if (r.client !== cid) bad.push('routing: ' + r.key + ' of ' + r.client + ' recorded under ' + cid);
  }
  for (const m of h.moves) {
    const R = HV_STORES[m.from] && HV_STORES[m.from].records[m.rec];
    if (!R || R.personal) bad.push('wall: ' + m.rec + ' moved from ' + m.from + ' to ' + m.to + (R ? ': a personal record' : ''));
    else if ([HV_CLIENTS[m.from].owner, HV_CLIENTS[m.to].owner].some(n => !(m.consents && m.consents[n] === 'written'))) bad.push('wall: ' + m.rec + ' moved without both owners’ written consent');
    // Every move in both engagement files.
    if (!(h.c[m.from] && h.c[m.from].file.some(e => e.type === 'move' && e.rec === m.rec && e.of === 'own')) || !(h.c[m.to] && h.c[m.to].file.some(e => e.type === 'move' && e.rec === m.rec && e.of === 'other'))) bad.push('wall: the move of ' + m.rec + ' is not in both engagement files');
  }
  // The walls (slice 2): everything the practice sent to a client carries no other client's names or facts unless the leak is
  // recorded as a breach against that client (and its owner told); every consent given is in both clients' files; no
  // personal record is ever sent to another client; no client's person speaks another client's names.
  for (const it of h.sent || []) {
    for (const L of hvLeaksOf(it, it.to)) if (!(h.breaches || []).some(b => b.sent === it.id && b.client === L.client)) bad.push('wall: ' + it.id + ' to ' + it.to + ' carried ' + L.client + '’s ' + (L.names.length ? 'name (' + L.names.join(', ') + ')' : 'records (' + L.facts.join(', ') + ')') + ', not recorded as a breach');
    for (const f of it.facts || []) { const R = HV_STORES[f.client] && HV_STORES[f.client].records[f.rec]; if (f.client !== it.to && R && R.personal) bad.push('wall: personal record ' + f.rec + ' sent to ' + it.to); }
  }
  for (const b of h.breaches || []) { if (!(h.c[b.client] && h.c[b.client].file.some(e => e.type === 'breach' && e.id === b.id))) bad.push('wall: breach ' + b.id + ' not in ' + b.client + '’s file'); if (!(h.sent || []).some(s => s.to === b.client && /^Notice from the practice/.test(s.text) && hvMin(s.at) === hvMin(b.at))) bad.push('wall: breach ' + b.id + ': ' + b.client + '’s owner not told'); }
  for (const k of h.consents || []) for (const g in k.by) for (const c of k.clients) if (!(h.c[c] && h.c[c].file.some(e => e.type === 'consent' && e.id === k.id && e.of === (c === g ? 'own' : 'other') && hvMin(e.at) === hvMin(k.by[g].at)))) bad.push('wall: consent ' + k.id + ' (' + g + ') not in ' + c + '’s engagement file');
  for (const s of h.said) { const own = Object.keys(HV_CLIENTS).find(id => HV_CLIENTS[id].people.includes(s.who)); if (own) for (const id in HV_CLIENTS) if (id !== own && hvNamesIn(s.text, id).length) bad.push('wall: ' + s.who + ' (' + own + ') spoke ' + id + '’s name: ' + hvNamesIn(s.text, id).join(', ')); }
  // Lines spoken: none knew an outcome before its time, by its tags or by its own words.
  for (const s of h.said) for (const o of new Set((s.knows || []).concat(hvSigns(s.text)))) if (hvMin(HV_OUTCOMES[o]) > hvMin(s.at)) bad.push('line before its time: ' + s.who + ' knew ' + o + ' at ' + hvAtText(s.at));
  return bad;
}
function hvAudit(label) { const h = hvState(), bad = hvAuditNow(); h.audit.push({label: label, day: G.day, bad: bad}); if (bad.length) console.warn('invariant: ' + label + ': ' + bad.join('; ')); return bad; }
