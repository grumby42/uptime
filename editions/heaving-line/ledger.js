/* ============================================================
   UPTIME · editions/heaving-line/ledger.js
   Heaving Line's primitives (game models):
   - the hours ledger (SPEC_ed4 primitive 1): each client buys a fixed number of
     hours a week (Monday to Sunday); every action is logged against the one
     client it was for; going over a client's hours needs that client's owner's
     written approval first (recorded with its time and who gave it); a
     client's work can be logged neither against another client nor against
     the practice's own unbilled time; the practice's own time is limited too
     (its weekly capacity, every client's bought hours and its admin);
   - response-time clauses: each clause starts at its trigger (the event the
     letter names), counted in hours or working days; a request from anyone
     the letter does not name as director starts no clock and is logged and
     passed on;
   - the per-client evidence store: every drill names its client, and each of
     its sources names a record in that client's store (HV_STORES); a source
     naming a record outside it is refused when the drill is built (the wall
     slice 2 tests with a second client), and so is a record dated after the
     drill's own time;
   - the engagement letter: rows with one sound wording and weak ones, graded
     as sent (only required rows earn, so optional credit never cancels a
     penalty);
   - the decisions log and routing (one decider per decision; the practice
     signs none of them), and the invariant (hvAuditNow) at each checkpoint;
   - the narrative clock (hvNow) and the outcomes' times (HV_OUTCOMES): no
     character speaks of an outcome before its time.
   State: G.hv (hvState() creates the parts a save lacks).
   Timeline: docs/design/edition4-timeline.md.
   ============================================================ */
'use strict';

const HV_PRACTICE_CAP = 40;   // the practice's own hours in a week (game)
const HV_CLIENTS = {
  fennerby: {id: 'fennerby', name: 'Fennerby', owner: 'Rowena Arkwell', ownerRole: 'town administrator', body: 'Fennerby’s town council', bought: 8, effective: [106, '15:00'],
    people: ['Rowena Arkwell', 'Wenna Pollard', 'Hugh Tremlett', 'Neve Callard', 'Hilde Brennock']}
};
const HV_DAYNAME = {106: 'Monday', 107: 'Tuesday', 108: 'Wednesday', 109: 'Thursday', 110: 'Friday'};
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
function hvState() {
  if (!G.hv) G.hv = {};
  const h = G.hv;
  const base = {carry: null, terms: null, letter: null, plan: null, ledger: null, appetite: null, register: null, drills: {}, needs: {met: 0, total: 0},
    routes: [], decisions: [], directive: null, dojo: [false, false, false], council: null, minute: null, audit: [], said: []};
  for (const k in base) if (h[k] === undefined) h[k] = base[k];
  if (!h.ledger) h.ledger = {entries: [], approvals: [], requests: []};
  return h;
}

/* ---------- The hours ledger ---------- */
// The client an action is for is fixed by the action; `bucket` is where someone tries to log it. Only a match is allowed:
// a client's work never goes on another client's hours (no borrowing) nor on the practice's unbilled time (no hiding).
function hvUsed(client, week) { return hvState().ledger.entries.filter(e => e.bucket === client && e.week === week).reduce((s, e) => s + e.h, 0); }
function hvApproved(client, week) { return hvState().ledger.approvals.filter(a => a.client === client && a.week === week).reduce((s, a) => s + a.h, 0); }
function hvLeft(client, week) { const c = HV_CLIENTS[client]; return c ? c.bought + hvApproved(client, week) - hvUsed(client, week) : Infinity; }
function hvPracticeUsed(week) { return hvState().ledger.entries.filter(e => e.week === week).reduce((s, e) => s + e.h, 0); }
// The practice's week: its capacity, every client's bought hours (committed whether used or not), its own admin.
function hvPracticeWeek(week) {
  const admin = hvState().ledger.entries.filter(e => e.bucket === 'practice' && e.week === week).reduce((s, e) => s + e.h, 0);
  const bought = Object.values(HV_CLIENTS).filter(c => hvMin([c.effective[0], c.effective[1]]) <= hvMin([hvWeekDays(week)[1], '23:59'])).reduce((s, c) => s + c.bought + hvApproved(c.id, week), 0);
  return {cap: HV_PRACTICE_CAP, bought, admin, free: HV_PRACTICE_CAP - bought - admin};
}
// Log hours. act: {client ('practice' for the practice's own time), h, what, at: [day, 'hh:mm'], bucket?}.
function hvLog(act) {
  const L = hvState().ledger, bucket = act.bucket || act.client, week = hvWeek(act.at[0]);
  if (bucket !== act.client) return {ok: false, reason: act.client === 'practice' ? 'the practice’s own time is not billed to a client' : bucket === 'practice' ? 'a client’s work goes on that client’s hours, not the practice’s own time' : 'no borrowing: ' + act.client + '’s work cannot go on ' + bucket + '’s hours'};
  if (act.client !== 'practice') {
    const c = HV_CLIENTS[act.client];
    if (!c) return {ok: false, reason: 'no engagement with ' + act.client};
    if (hvMin(act.at) < hvMin(c.effective)) return {ok: false, reason: 'before the engagement’s signature (' + hvAtText(c.effective) + '): the practice’s own time'};
    if (hvUsed(act.client, week) + act.h > c.bought + hvApproved(act.client, week) + 1e-9) return {ok: false, reason: 'over', over: hvUsed(act.client, week) + act.h - c.bought - hvApproved(act.client, week)};
  } else if (hvPracticeWeek(week).free - act.h < -1e-9) return {ok: false, reason: 'over the practice’s own week'};
  L.entries.push({client: act.client, bucket: bucket, h: act.h, what: act.what, at: act.at.slice(), week: week});
  return {ok: true};
}
// Written approval of extra hours: only the client's directing owner (or whoever acts for her under a written delegation
// that day) can give it; recorded with its time.
function hvActing(client, day) {
  const dl = hvState().delegation;
  return dl && dl.client === client && dl.day === day ? dl.to : HV_CLIENTS[client] && HV_CLIENTS[client].owner;
}
function hvApprove(client, week, h, by, at, inWriting) {
  if (!inWriting) return {ok: false, reason: 'not in writing'};
  if (by !== hvActing(client, at[0])) return {ok: false, reason: by + ' does not direct the practice for ' + client};
  hvState().ledger.approvals.push({client: client, week: week, h: h, by: by, at: at.slice()});
  return {ok: true};
}

/* ---------- Response-time clauses (from the letter as signed) ---------- */
const HV_CLAUSES = {
  T1: {id: 'T1', name: 'Security incident', trigger: 'the town’s call to the practice’s incident line', window: {h: 2}},
  T2: {id: 'T2', name: 'Other requests', trigger: 'the written request reaching the practice', window: {wd: 2}}
};
function hvDue(clause, at) {
  const c = HV_CLAUSES[clause];
  if (!c.window.h) return hvWorkingDaysAfter(at, c.window.wd);
  const m = hvMin(at) + c.window.h * 60, t = m % 1440;
  return [Math.floor(m / 1440) + 1, String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0')];
}
// A request reaching the practice. From the client's directing owner (or the acting one) in the clause's way, a clock starts
// at its trigger; from anyone else it starts no clock: it is logged and passed to the director.
function hvRequest(r) {
  const L = hvState().ledger, by = hvActing(r.client, r.at[0]);
  const clock = r.from === by && r.clause && (r.clause !== 'T2' || r.inWriting);
  const rec = Object.assign({}, r, {at: r.at.slice(), clock: !!clock, due: clock ? hvDue(r.clause, r.at) : null, answered: null, passedTo: clock ? null : by});
  L.requests = L.requests.filter(x => x.id !== r.id).concat([rec]);
  return rec;
}
function hvAnswer(id, at) {
  const r = hvState().ledger.requests.find(x => x.id === id); if (!r) return null;
  r.answered = at.slice(); r.met = r.clock ? hvMin(at) <= hvMin(r.due) : null;
  return r;
}
function hvBreaches() { return hvState().ledger.requests.filter(r => r.clock && ((r.answered && !r.met) || (!r.answered && hvMin(hvNow()) > hvMin(r.due)))).length; }

/* ---------- The per-client evidence store (records in HV_STORES, town-data.js) ---------- */
// Build a drill for its own client: every source must name a record in that client's store, dated at or before the drill.
function hvDrillBuild(key, client) {
  const D = HV_DRILLS[key], store = HV_STORES[client];
  if (!D) throw new Error('no drill ' + key);
  if (D.client !== client) throw new Error('wall: drill ' + key + ' is ' + D.client + '’s, not ' + client + '’s');
  if (!store) throw new Error('wall: no store for ' + client);
  for (const s of D.sources) {
    if (!s.rec) continue;
    const R = store.records[s.rec];
    if (!R) throw new Error('wall: record ' + s.rec + ' is not in ' + client + '’s store');
    if (R.at && hvMin(R.at) > hvMin(D.at)) throw new Error('record ' + s.rec + ' is dated after the drill (' + hvAtText(R.at) + ' > ' + hvAtText(D.at) + ')');
  }
  return D;
}
// Every record a drill's sources name, by client: used by the invariant (no record of one client in another's drill).
function hvDrillRecords(key) { const D = HV_DRILLS[key]; return D.sources.filter(s => s.rec).map(s => ({client: D.client, rec: s.rec})); }

/* ---------- The engagement letter: picks, grading as sent ---------- */
function hvLetterRows() { return HV_LETTER_ROWS; }
function hvLetterGood(r) { return r.variants.findIndex(v => v.good) + 1; }
// A row's wordings in a seeded order (the first wording shown says nothing about its grade); 0 is "left out".
function hvLetterCycle(r) { return [0].concat(shuffleOrder(r.variants.map(v => ({label: v.label})), {shuffle: true}).map(i => i + 1)); }
function hvLetterRec(r) { return hvLetterGood(r); }   // the bot's letter: every row in its sound wording
function hvLetterText(r, pick) { return pick ? r.variants[pick - 1].label : ''; }
// Scale (Charter's report scale): +20 a sound required line, 0 a sound optional line, -10 a weak line (required or optional),
// -20 a required row left out; out of 20 per required row; 0 to 100. Only required rows earn, so optional credit never
// cancels a penalty. complete: the required lines present in their sound wording, %.
function hvLetterGrade(picks) {
  const out = HV_LETTER_ROWS.map(r => { const p = picks[r.id] || 0, v = p ? r.variants[p - 1] : null;
    return {id: r.id, name: r.name, required: !!r.req, pick: p, in: !!p, grade: v ? v.grade : r.req ? 'omitted' : 'out', why: v ? v.why : '', line: hvLetterText(r, p)}; });
  const req = out.filter(x => x.required), weak = out.filter(x => x.in && x.grade !== 'sound'), omitted = req.filter(x => !x.in), soundReq = req.filter(x => x.grade === 'sound');
  const points = 20 * soundReq.length - 10 * weak.length - 20 * omitted.length;
  return {rows: out, weak: weak.map(x => x.id), omitted: omitted.map(x => x.id), score: Math.max(0, Math.min(100, Math.round(100 * points / (20 * req.length)))),
    complete: Math.round(100 * soundReq.length / req.length), present: Math.round(100 * (req.length - omitted.length) / req.length)};
}
// The letter as Rowena signs it: every required row in its sound wording (any weak or missing one put right at signing,
// recorded as corrected by the town); sound optional rows kept; weak optional rows struck.
function hvLetterSigned(picks) {
  const rows = [], corrected = [], struck = [];
  for (const r of HV_LETTER_ROWS) {
    const p = picks[r.id] || 0, v = p ? r.variants[p - 1] : null;
    if (r.req) { if (!v || !v.good) corrected.push(r.id); rows.push({id: r.id, text: r.variants[hvLetterGood(r) - 1].label}); }
    else if (v && v.good) rows.push({id: r.id, text: v.label});
    else if (v) struck.push(r.id);
  }
  return {rows: rows, corrected: corrected, struck: struck, by: 'Rowena Arkwell', at: [106, '15:00']};
}
const HV_GRADE_WORD = {sound: 'sound', misplaced: 'misplaced', vague: 'vague', overreaching: 'overreaching', omitted: 'left out (required)', out: 'left out'};

/* ---------- Decisions and routing: one decider per decision; the practice signs none ---------- */
function hvDecide(d) { const h = hvState(); h.decisions = h.decisions.filter(x => x.id !== d.id).concat([Object.assign({}, d, {at: d.at.slice()})]); return d; }
function hvRoute(key, first) { const h = hvState(); if (!h.routes.some(r => r.key === key)) h.routes.push({key: key, first: !!first}); }
function hvSignedPct() { const r = hvState().routes; return r.length ? Math.round(100 * r.filter(x => x.first).length / r.length) : null; }

/* ---------- The narrative clock and the outcomes' times ---------- */
// Each step of the objective chain has its time; "now" is the time of the last step done (the next step's start before it).
const HV_STEPS = [
  ['start', [106, '08:30']], ['hvTerms', [106, '09:00']], ['hvCall', [106, '09:45']], ['hvLetterSent', [106, '12:00']], ['hvSigned', [106, '15:10']],
  ['hvPlan', [106, '16:00']], ['hvDay106', [107, '09:00']], ['hvAppetite', [107, '10:30']], ['hvDrillA', [107, '11:45']], ['hvDrillB', [107, '15:15']],
  ['hvDay107', [108, '09:00']], ['hvDrillC', [108, '09:45']], ['hvDirective', [108, '11:20']], ['hvRegister', [108, '14:30']], ['hvDojoDone', [108, '16:00']],
  ['hvDay108', [109, '09:00']], ['hvPurchase', [109, '09:10']], ['hvCouncil', [109, '19:05']], ['hvSummary', [110, '09:00']]];
function hvNow(f) { const F = f || (G && G.f) || {}; let now = HV_STEPS[0][1]; for (const [k, at] of HV_STEPS) if (k === 'start' || F[k]) now = at; return now; }
// When each outcome happens. A line that knows an outcome may be spoken only at or after its time.
const HV_OUTCOMES = {
  minute: [102, '15:00'], call1: [106, '09:30'], signed: [106, '15:00'], req1: [106, '15:10'], planApproved: [106, '16:00'], disabled: [107, '11:40'],
  restoreDecided: [107, '15:10'], delegation: [107, '17:10'], call2: [108, '08:40'], purchaseRec: [108, '11:20'], registerSet: [108, '14:30'],
  purchaseDecided: [109, '09:00'], approved: [109, '18:40']};
function hvKnown(o, now) { return hvMin(HV_OUTCOMES[o]) <= hvMin(now || hvNow()); }

/* ---------- The invariant (rules and records agree), at each checkpoint ---------- */
function hvAuditNow() {
  const h = hvState(), L = h.ledger, bad = [];
  // Hours: no client's week over its bought hours without its owner's written approval; no entry on another bucket.
  for (const e of L.entries) if (e.bucket !== e.client) bad.push('ledger: ' + e.what + ' logged on ' + e.bucket + ', not ' + e.client);
  for (const c of Object.values(HV_CLIENTS)) for (const w of [...new Set(L.entries.filter(e => e.client === c.id).map(e => e.week))]) {
    if (hvUsed(c.id, w) > c.bought + hvApproved(c.id, w) + 1e-9) bad.push('ledger: ' + c.name + ' week of Day ' + hvWeekDays(w)[0] + ' at ' + hvH(hvUsed(c.id, w)) + ' h, over ' + c.bought + ' without written approval');
  }
  for (const a of L.approvals) if (a.by !== hvActing(a.client, a.at[0])) bad.push('ledger: extra hours approved by ' + a.by + ', who does not direct the practice for ' + a.client);
  // Decisions: one decider each, a client's person; the practice signs none; none recorded before its own time.
  for (const d of h.decisions) {
    const c = HV_CLIENTS[d.client];
    if (!d.decider || /practice|CISO|you\b/i.test(d.decider) || /practice|CISO|you\b/i.test(d.signedBy || '')) bad.push('decision ' + d.id + ': decided or signed by the practice');
    else if (c && !c.people.includes(d.signedBy) && d.signedBy !== c.body) bad.push('decision ' + d.id + ': signed by ' + d.signedBy + ', not one of ' + c.name + '’s deciders');
    if (hvMin(d.at) > hvMin(hvNow())) bad.push('decision ' + d.id + ': recorded at ' + hvAtText(d.at) + ', after now');
  }
  // The appetite: the town's own council approves it, never the Compact Board; not before 18:40 on Thursday.
  if (h.appetite && h.appetite.approvedBy && h.appetite.approvedBy !== 'Fennerby’s town council') bad.push('appetite: approved by ' + h.appetite.approvedBy);
  if (h.appetite && h.appetite.approvedBy && !hvKnown('approved')) bad.push('appetite: approved before the council’s 18:40');
  // The register: every line an owner who is a Fennerby person (never the practice or a departed contractor) and a date.
  if (h.register && G.f.hvRegister) for (const l of HV_REG_LINES) { const o = h.register.owners[l.id]; if (!o || !HV_CLIENTS.fennerby.people.includes(o) || o === 'Neve Callard' || !h.register.review[l.id]) bad.push('register: ' + l.id + ' has no owner and review date that hold'); }
  // The walls: every drill played used only its own client's records.
  for (const k in h.drills) for (const x of hvDrillRecords(k)) if (!HV_STORES[x.client] || !HV_STORES[x.client].records[x.rec]) bad.push('wall: drill ' + k + ' read ' + x.rec + ' outside ' + x.client + '’s store');
  // Lines spoken: none knew an outcome before its time.
  for (const s of h.said) for (const o of s.knows || []) if (hvMin(HV_OUTCOMES[o]) > hvMin(s.at)) bad.push('line before its time: ' + s.who + ' knew ' + o + ' at ' + hvAtText(s.at));
  return bad;
}
function hvAudit(label) { const h = hvState(), bad = hvAuditNow(); h.audit.push({label: label, day: G.day, bad: bad}); if (bad.length) console.warn('invariant: ' + label + ': ' + bad.join('; ')); return bad; }
