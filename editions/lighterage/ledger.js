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
   - slice 2 fix pass (review_lighterage2.md): a leak is found by a client's names, by
     the records a note carries (fact tags), and by its facts in a note's own words
     even with no name (HV_CLIENTS[c].facts: with one other client, "unnamed" names
     it); a breach is contained, not only told (the owner told and the recipient asked
     to disregard and delete it, the same day, as the letters and terms say, and its
     confirmation recorded); the practice keeps its own store and runs its own drills,
     whose results go to no client; a co-op decision on the plant's safe running before
     its board approves an appetite is the board's, or its president's between
     meetings (policy G-1), and the board's next minute notes it; outcomes whose time
     depends on the path are read from the state (hvOutcomeAt); decisions and records
     are checked by their own words too.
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
    // Fix pass (M-6): this client's facts as another client would read them with no name attached. The practice has one
    // other client, so "another client uses it" names Fennerby. Each pattern is a statement derived from Fennerby's store.
    facts: [{rec: 'ACC', fact: 'uses Quaywick Remote', re: /\b(another|other|one) (client|party|council|town)\b[^.]{0,80}?\b(uses?|has|runs) (it|Quaywick)\b|\b(councils|towns|clients) [^.]{0,30}\buse (it|Quaywick)\b/i},
      {rec: 'ACC', fact: 'a contractor’s account left enabled', re: /\b(contractor|supplier|technician)’s? (technician )?account (was )?left (enabled|on)\b|\baccount left (enabled|on) after\b/i},
      // Slice 3: the incident of Day 157, as another client would read it with no name.
      {rec: 'CALL157', fact: 'a town’s mailbox incident', re: /\b(a|another|one) town’s (mailbox|incident|finance)\b|\b(mailbox|forwarding rule|payment run)\b[^.]{0,40}\b(another client|a town|a council)\b|\b(another client|a town|a council)\b[^.]{0,40}\b(mailbox|forwarding rule|payment run)\b/i}],
    flags: {register: 'hvRegister', approved: 'approved', signed: 'hvSigned'}, capNote: 'The 8 are the council’s cap, set by its resolution.',
    // The week's committed work (weeks of Days 106 and 113): each item's hours, logged when it is done.
    committed: {106: [['plan', 1], ['appetite', 1.5], ['drill:access', 1], ['drill:restore', 1], ['drill:directs', 0.5], ['directive', 0.5], ['register', 0.5], ['papers', 0.5], ['council', 1]],
      // Week 2 (fix pass, m-1): the requirement and the note, and the plan's approved week-2 items, told not played (each only
      // if Rowena's plan approved it: the third element names the plan item).
      113: [['requirement', 1.5], ['note', 0.5], ['plan:p7', 2, 'p7'], ['plan:p5', 2, 'p5']],
      // Slice 3 (week of Day 155): Rowena's plan of Day 138 (PLN2): the quotes read against the requirement, the incident plan's
      // first tabletop with Neve, and the weekly note. An item a decider defers (hvC(client).deferred) leaves the week.
      155: [['quotes', 3.5], ['tabletop', 2.5], ['note', 0.5]],
      // Slice 4 (the reporting week, Day 246): drill 1, the council's report, the week's note.
      246: [['drill:tested', 1], ['report', 1.5], ['note', 0.5]]},
    secretary: 'Wenna Pollard', secOf: 'the council’s',
    // Slice 3 fix pass (N-2): each decision of the week of Day 155 names the role it is decided in; the invariant checks the
    // decider (and the signer) against that role. 'body' is decided by the body and signed by its chair.
    roles: {director: 'Rowena Arkwell', finance: 'Hugh Tremlett', body: 'Fennerby’s town council', chair: 'Hilde Brennock'}},
  // Client 2 (slice 2): the water co-op. Its board set the 6 hours (resolution of Day 102); the general manager directs.
  tarnwick: {id: 'tarnwick', name: 'the Tarnwick co-op', owner: 'Ottilie Grisdale', ownerRole: 'general manager', body: 'the co-op’s board',
    capBy: 'the co-op’s board', bought: 6, effective: [113, '15:00'],
    people: ['Ottilie Grisdale', 'Emrys Hollin', 'Rhian Tavener', 'Dunstan Elcombe'],
    callers: ['Ottilie Grisdale', 'Emrys Hollin', 'Rhian Tavener'],
    notOwner: ['Emrys Hollin'],   // the chief operator runs operations; he is not the decider of record
    clauses: {T1: {h: 1}, T2: {wd: 3}},
    names: ['Tarnwick', 'Ottilie', 'Grisdale', 'Emrys', 'Hollin', 'Rhian', 'Tavener', 'Dunstan', 'Elcombe', 'Rillmark'],
    facts: [{rec: 'BRD', fact: 'a water co-op', re: /\bwater (co-op|co-operative|plant)\b/i},
      {rec: 'REQC1', fact: 'asks to assess Quaywick', re: /\b(another|other|one) (client|party)\b[^.]{0,40}\b(asks?|wants)\b[^.]{0,30}\bassess/i}],
    // Fix pass (M-1, M-5): policy G-2 makes any risk to the plant's safe running the board's until it approves an appetite;
    // policy G-1 has its president decide for it between meetings what cannot wait, in writing, reported at its next meeting.
    president: 'Dunstan Elcombe', interimRule: 'G-1',
    flags: {register: 'cpRegister', approved: 'boardApproved', signed: 'cpSigned'}, capNote: 'The 6 are the board’s cap, set by its resolution.',
    // Fix pass (m-4): drill 2 is the practice's own conflict check, unbilled; drill 1 reads the 90-day log and the plant's own
    // records (1.5 h).
    committed: {113: [['appetite', 1], ['drill:session', 1.5], ['drill:decides', 0.5], ['vendorpath', 0.5], ['register', 0.5], ['papers', 0.25], ['incident', 0.25], ['board', 1]],
      // Slice 3 (week of Day 155): Ottilie's REQC5 reading (a drill) and the week's note.
      155: [['drill:vg02', 1.5], ['note', 0.5]],
      246: [['drill:renewal', 0.5], ['report', 1.5], ['note', 0.5]]},
    secretary: 'Rhian Tavener', secOf: 'the board’s',
    roles: {director: 'Ottilie Grisdale', body: 'the co-op’s board', chair: 'Dunstan Elcombe'}},
  // Client 3 (slice 3): the Brindlecote clinics. The partners' board set the 5 hours (resolution of Day 151); the practice
  // manager directs, and is the clinics' named security official; the privacy officer decides privacy questions with counsel.
  brindlecote: {id: 'brindlecote', name: 'the Brindlecote clinics', short: 'The clinics', owner: 'Delphine Marchbank', ownerRole: 'practice manager', body: 'the partners’ board',
    capBy: 'the partners’ board', bought: 5, effective: [155, '15:00'],
    people: ['Delphine Marchbank', 'Hesper Quayle', 'Ambrose Kettlewell', 'Anselm Cullingford'],
    callers: ['Delphine Marchbank', 'Hesper Quayle', 'Ambrose Kettlewell'],
    notOwner: ['Ambrose Kettlewell'],   // the IT and facilities lead makes the changes; never a risk's owner
    clauses: {T1: {h: 2}, T2: {wd: 2}},
    names: ['Brindlecote', 'Delphine', 'Marchbank', 'Anselm', 'Cullingford', 'Hesper', 'Quayle', 'Ambrose', 'Kettlewell'],
    // Its facts as another client would read them with no name: that a client of the practice is a clinic, or holds patients' records.
    facts: [{rec: 'RESB', fact: 'a clinic client', re: /\b(a|another|one|new|other) (new )?(clinic|clinics) client\b|\b(another|other|one) client\b[^.]{0,40}\b(clinic|patients?)\b/i}],
    flags: {register: 'bcRegister', approved: 'partnersApproved', signed: 'bcSigned'}, capNote: 'The 5 are the partners’ cap, set by their resolution.',
    committed: {155: [['appetite', 1], ['drill:official', 0.5], ['drill:access', 0.75], ['register', 0.5], ['papers', 0.25], ['drill:misdirect', 0.5], ['partners', 1], ['note', 0.25]],
      246: [['drill:material', 0.5], ['report', 1.5], ['note', 0.25]]},
    secretary: 'Hesper Quayle', secOf: 'the partners’',
    roles: {director: 'Delphine Marchbank', privacy: 'Hesper Quayle', body: 'the partners’ board', chair: 'Anselm Cullingford'}},
  // The Compact retainer (slice 3, from Day 155): the Compact Board set the 10 hours (minute M155); Edda Thornquist directs.
  // Audra Finch, the town's CIO, is one of the Compact's members' people: she neither directs the practice nor is on its list.
  compact: {id: 'compact', name: 'the Compact', short: 'The Compact', owner: 'Edda Thornquist', ownerRole: 'shared-services director', body: 'the Compact Board',
    capBy: 'the Compact Board', bought: 10, effective: [155, '16:00'],
    // Slice 3 fix pass (M-3): Marit Quellan, payroll's owner (recalled from Charter), runs cp-xfer's and EX-04's interim measures.
    people: ['Edda Thornquist', 'Ivor Penhallow', 'Beatriz Solano', 'Noor Castellanos', 'Audra Finch', 'Marit Quellan'],
    callers: ['Edda Thornquist', 'Beatriz Solano', 'the Compact’s on-call lead'],
    notOwner: ['Beatriz Solano', 'Audra Finch'],
    clauses: {T1: {h: 1}, T2: {wd: 2}},
    names: ['Compact', 'Edda', 'Thornquist', 'Ivor', 'Penhallow', 'Beatriz', 'Solano', 'Audra', 'Finch', 'Noor', 'Castellanos', 'Marit', 'Quellan', 'Thimbleford', 'Ilka', 'Thrushcombe'],
    // Its facts with no name: its member clinic; the registers handed over to the practice.
    facts: [{rec: 'CRR', fact: 'a member clinic', re: /\b(another|other|one) (client|party)\b[^.]{0,50}\b(member|members)\b|\b(its|their) (Community )?Clinic\b[^.]{0,30}\b(member|shared services)\b|\bthe Community Clinic\b/i}],
    flags: {register: null, approved: null, signed: 'pxSigned'}, capNote: 'The 10 are the Compact Board’s cap, set by its minute of Day 155.',
    committed: {155: [['reading:1', 1], ['reading:2', 2], ['note', 0.5]],
      // Slice 4: the report for the Board's papers (Friday, Day 243), then the Board and the week's note.
      239: [['report', 2]], 246: [['board', 1], ['note', 0.5]]},
    // Fix pass (N-2): Ivor is the Board's chair, and keeps its minute; he is addressed as such (no secretary is invented).
    secretary: 'Ivor Penhallow', secOf: 'the Board’s', secAs: 'the Board’s chair, who keeps its minute',
    roles: {director: 'Edda Thornquist', body: 'the Compact Board', chair: 'Ivor Penhallow', counsel: 'Noor Castellanos', payroll: 'Marit Quellan'}}
};
// Slice 3 fix pass (N-2): a decision's decider (and signer) against the role it names; null when it holds.
function hvRoleFault(d) {
  const C = HV_CLIENTS[d.client]; if (!C || !C.roles) return null;
  if (!d.role) return 'names no role';
  const who = C.roles[d.role]; if (!who) return 'names the role ' + d.role + ', which ' + C.name + ' does not have';
  if (d.role === 'body') return d.decider === C.roles.body && d.signedBy === C.roles.chair ? null : 'the body’s decision, decided by ' + d.decider + ' and signed by ' + d.signedBy + ', not ' + C.roles.body + ' signed by its chair ' + C.roles.chair;
  return d.decider === who && d.signedBy === who ? null : 'the ' + d.role + '’s decision, decided by ' + d.decider + ' and signed by ' + d.signedBy + ', not ' + who;
}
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
  const base = {carry: null, terms: null, ledger: null, decisions: [], dojo: [false, false, false], dojo2: [false, false, false], dojo3: [false, false, false], audit: [], said: [], narr: [], moves: [], c: {},
    sent: [], breaches: [], consents: [], triage: null, post: null, dojo4: [false, false, false], post4: null};
  for (const k in base) if (h[k] === undefined) h[k] = base[k];
  if (!h.ledger) h.ledger = {entries: [], approvals: [], requests: []};
  return h;
}
// One client's own state, created on first use.
function hvC(client) {
  const h = hvState(), c = h.c[client] || (h.c[client] = {});
  const base = {letter: null, plan: null, appetite: null, register: null, council: null, directive: null, minute: null, delegation: null,
    drills: {}, routes: [], needs: {met: 0, total: 0}, answers: {}, hoursAsk: null, file: [], records: {}, deferred: {}};
  for (const k in base) if (c[k] === undefined) c[k] = base[k];
  return c;
}

/* ---------- The hours ledger ---------- */
// The client an action is for is fixed by the action; `bucket` is where someone tries to log it. Only a match is allowed:
// a client's work never goes on another client's hours (no borrowing) nor on the practice's unbilled time (no hiding).
function hvUsed(client, week) { return hvState().ledger.entries.filter(e => e.bucket === client && e.week === week).reduce((s, e) => s + e.h, 0); }
function hvWaste(client, week) { return hvState().ledger.entries.filter(e => e.bucket === client && e.week === week && e.waste).reduce((s, e) => s + e.h, 0); }
function hvApproved(client, week) { return hvState().ledger.approvals.filter(a => a.client === client && a.week === week).reduce((s, a) => s + a.h, 0); }
// Slice 4: a body may change its cap from a later week (hvC(client).capFrom, its own decision): the bought hours that week.
function hvBought(client, week) { const c = HV_CLIENTS[client]; if (!c) return Infinity; const cs = G && G.hv && G.hv.c && G.hv.c[client], ch = cs && cs.capFrom ? cs.capFrom.filter(x => x.week <= week).sort((a, b) => b.week - a.week)[0] : null; return ch ? ch.h : c.bought; }
function hvCap(client, week) { const c = HV_CLIENTS[client]; return c ? hvBought(client, week) + hvApproved(client, week) : Infinity; }
function hvLeft(client, week) { return hvCap(client, week) - hvUsed(client, week); }
// The week's committed work not yet logged.
function hvCommitted(client, week) {
  const c = HV_CLIENTS[client], plan = c && c.committed && Object.entries(c.committed).find(([d]) => hvWeek(+d) === week);
  if (!plan) return 0;
  const done = new Set(hvState().ledger.entries.filter(e => e.bucket === client && e.week === week && e.work).map(e => e.work));
  return hvCommittedItems(client, week).filter(([id]) => !done.has(id)).reduce((s, [, h]) => s + h, 0);
}
// The week's committed items; a plan item only if the client's approved plan has it (fix pass, m-1).
function hvCommittedItems(client, week) {
  const c = HV_CLIENTS[client], plan = c && c.committed && Object.entries(c.committed).find(([d]) => hvWeek(+d) === week);
  if (!plan) return [];
  const cs = hvState().c[client], ap = cs && cs.plan && cs.plan.approved;
  const def = (cs && cs.deferred) || {};
  return plan[1].filter(it => (!it[2] || !!(ap && ap[it[2]])) && !def[it[0]]);
}
// What the week can spare for anything beyond its committed work.
function hvSpare(client, week) { return hvLeft(client, week) - hvCommitted(client, week); }
function hvPracticeUsed(week) { return hvState().ledger.entries.filter(e => e.week === week).reduce((s, e) => s + e.h, 0); }
// The practice's week: its capacity, every client's bought hours (committed whether used or not), its own admin.
function hvPracticeWeek(week) {
  const admin = hvState().ledger.entries.filter(e => e.bucket === 'practice' && e.week === week).reduce((s, e) => s + e.h, 0);
  const bought = Object.values(HV_CLIENTS).filter(c => hvMin([c.effective[0], c.effective[1]]) <= hvMin([hvWeekDays(week)[1], '23:59'])).reduce((s, c) => s + hvBought(c.id, week) + hvApproved(c.id, week), 0);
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
  L.entries.push(Object.assign({client: act.client, bucket: bucket, h: act.h, what: act.what, at: act.at.slice(), week: week}, act.work ? {work: act.work} : {}, act.waste ? {waste: true} : {},
    act.directedBy ? {directedBy: act.directedBy} : {}, act.misdirected ? {misdirected: true, toldAt: act.toldAt ? act.toldAt.slice() : null} : {}, act.forClient ? {forClient: act.forClient} : {}, act.told ? {told: true} : {}));
  return {ok: true};
}
// Written approval of hours over a client's bought hours: only the body that set them (HV_CLIENTS[c].capBy), in writing,
// recorded with its time. Neither the owner nor anyone acting for her can approve hours over the cap her governing body set.
// Slice 4 fix pass (Decision 4): a body may set an incident allowance in its own resolution (the co-op's board, Day 249): from a
// given week, in a week its incident line is used, up to n more hours by the person it names (its president, under G-1), in
// writing. hvAllowanceFault says why an approval under it does not hold (null when it does).
function hvAllowanceFault(a) {
  const al = G && G.hv && G.hv.c && G.hv.c[a.client] && G.hv.c[a.client].allowance;
  if (!al) return 'no allowance set by ' + (HV_CLIENTS[a.client] ? HV_CLIENTS[a.client].capBy : a.client);
  if (a.by !== al.by) return a.by + ' is not the one the allowance names (' + al.by + ')';
  if (a.week < al.fromWeek) return 'before the allowance runs (the week of Day ' + hvWeekDays(al.fromWeek)[0] + ')';
  if (!a.incident) return 'not an incident week';
  const sum = hvState().ledger.approvals.filter(x => x.client === a.client && x.week === a.week && x.allowance && x !== a).reduce((s, x) => s + x.h, 0);
  if (sum + a.h > al.h + 1e-9) return 'more than the allowance’s ' + al.h + ' hours in one week';
  return null;
}
function hvApprove(client, week, h, by, at, inWriting, o) {
  const c = HV_CLIENTS[client];
  if (!c) return {ok: false, reason: 'no engagement with ' + client};
  if (!inWriting) return {ok: false, reason: 'not in writing'};
  if (by !== c.capBy) {
    const a = {client: client, week: week, h: h, by: by, at: at.slice(), inWriting: true, allowance: true, incident: !!(o && o.incident)}, f = hvAllowanceFault(a);
    if (f) return {ok: false, reason: by + ' did not set ' + c.name + '’s hours: only ' + c.capBy + ' can approve more, by resolution (' + f + ')'};
    hvState().ledger.approvals.push(a); return {ok: true};
  }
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
// The practice's own drills (fix pass, m-4) read only the practice's store, have no people, and their results are sent to no
// client (the invariant checks it).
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
  // Slice 3 fix pass (M-6): a verdict that asserts a period ("unused since Day 96", "every session since Day 130", "no other
  // mailbox in 7 days") names its log, and the log's own window must cover that whole period, or the drill is refused.
  for (const v of D.verdicts || []) if (v.period) {
    const R = store.records[v.period.rec], w = R && R.covers;
    if (!R) throw new Error('log window: ' + v.period.rec + ' is not in ' + client + '’s store');
    if (!w || hvMin(w[0]) > hvMin(v.period.from) || hvMin(w[1]) < hvMin(v.period.to)) throw new Error('log window: ' + v.period.rec + ' covers ' + (w ? hvAtText(w[0]) + ' to ' + hvAtText(w[1]) : 'no stated window') + ', not the period its verdict asserts (' + hvAtText(v.period.from) + ' to ' + hvAtText(v.period.to) + ')');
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
  const mv = Object.assign({rec: m.rec, from: m.from, to: m.to, consents: Object.assign({}, m.consents), at: m.at.slice()}, m.fact ? {fact: m.fact} : {});
  hvState().moves.push(mv);
  // Recorded in both engagement files; each file names its own client's records, the other client unnamed.
  hvC(m.from).file.push(Object.assign({type: 'move', rec: m.rec, of: 'own', at: m.at.slice()}, m.fact ? {fact: m.fact} : {}));
  hvC(m.to).file.push(Object.assign({type: 'move', rec: m.rec, of: 'other', at: m.at.slice()}, m.fact ? {fact: m.fact} : {}));
  return {ok: true};
}

/* ---------- The confidentiality walls (slice 2): what the practice sends, consents, breaches ---------- */
// The words of another client in a text: its names (its own name, its people, its contractor). Case-sensitive, whole words.
function hvNamesIn(text, client) { const C = HV_CLIENTS[client]; if (!C || !C.names) return []; return C.names.filter(n => new RegExp('(^|[^\\p{L}])' + n + '(?![\\p{L}])', 'u').test(text || '')); }
// A client's facts in a text's own words, with or without a name (fix pass, M-6): each a statement derived from its store.
function hvFactsIn(text, client) { const C = HV_CLIENTS[client]; return C && C.facts ? C.facts.filter(f => f.re.test(text || '')).map(f => ({client: client, rec: f.rec, fact: f.fact})) : []; }
// Whose a carried record is: a practice record holding a client's text (the practice's copy of its letter) is that client's.
function hvFactOwner(f) { if (f.client !== 'practice') return f.client; const R = HV_STORES.practice && HV_STORES.practice.records[f.rec]; return R && R.of || null; }
// Which other clients a note or line reaches into: by their names in its words, by a record of theirs it carries (its fact
// tags), or by one of their facts in its words with no name (fix pass, M-6).
function hvLeaksOf(item, to) {
  const out = [];
  for (const id in HV_CLIENTS) {
    if (id === to) continue;
    const names = hvNamesIn(item.text, id), facts = (item.facts || []).filter(f => hvFactOwner(f) === id).concat(hvFactsIn(item.text, id))
      .filter((f, i, a) => a.findIndex(g => g.rec === f.rec && (g.fact || '') === (f.fact || '')) === i);
    if ((names.length || facts.length) && !hvMoveCovers(id, to, facts, names)) out.push({client: id, names: names, facts: facts.map(f => f.rec + (f.fact ? ': ' + f.fact : ''))});
  }
  return out;
}
// A recorded move (both owners' written consent) covers only the facts it moved (a record, or one fact from it), never a name.
function hvMoveCovers(from, to, facts, names) { if (names.length || !facts.length) return false; return facts.every(f => hvState().moves.some(m => m.from === from && m.to === to && m.rec === f.rec && (m.fact || '') === (f.fact || ''))); }
// The practice sends something to a client in writing (or says it to the client's governing body): recorded with its words and
// the records it carries. A leak is recorded as a breach against each client whose confidence it broke, and that client's
// owner is told in writing the same day (the practice's own time), without naming the client it reached.
function hvSend(to, text, at, opts) {
  const h = hvState(), o = opts || {};
  const item = Object.assign({id: 'S' + (h.sent.length + 1), to: to, at: at.slice(), text: text, facts: (o.facts || []).slice(), what: o.what || ''}, o.re ? {re: o.re} : {}, o.kind ? {kind: o.kind} : {});
  h.sent.push(item);
  if (!o.noBreachCheck) for (const L of hvLeaksOf(item, to)) hvBreach(L.client, item, L);
  return item;
}
// Fix pass (M-7): a breach is contained, as each letter's row C and the practice's terms say: the owner whose record or name
// went is told in writing the same day (BRN, in that client's store), and the client it reached is asked in writing the same
// day to disregard and delete it (said to a board: kept out of the minute) and to confirm; the confirmation is recorded in
// its own file. Both notes name nobody; both are the practice's own time.
const HV_CONFIRM_MIN = 5;   // the recipient's written confirmation, minutes after the request (game)
function hvBreach(client, item, L) {
  const h = hvState(), C = HV_CLIENTS[client], R = HV_CLIENTS[item.to], said = /^said to the board/.test(item.what || '');
  const b = {id: 'B' + (h.breaches.length + 1), client: client, sent: item.id, to: item.to, at: item.at.slice(), names: L.names, facts: L.facts, told: C ? C.owner : null, said: said};
  h.breaches.push(b);
  hvC(client).file.push({type: 'breach', id: b.id, at: item.at.slice(), told: b.told});
  hvC(client).records['BRN' + b.id.slice(1)] = {name: 'The practice’s written notice of a confidentiality breach', at: item.at.slice(), custody: 'the practice’s notice, in this client’s drawer'};
  // The notice: it names neither the other client nor its people.
  const notice = 'Notice from the practice: on Day ' + item.at[0] + ' at ' + item.at[1] + ' ' + (said ? 'what the practice said to another client’s governing body' : 'the practice’s note to another client') + ' carried ' + (L.names.length ? 'your name' : 'a fact from your records') + '. It should not have. That client has been asked in writing to disregard and delete it, and to confirm. Nothing more of yours goes to it.';
  hvSend(client, notice, item.at, {what: 'breach notice', noBreachCheck: true});
  hvLog({client: 'practice', h: 0.25, what: 'A confidentiality breach notice to ' + (C ? C.owner : client), at: item.at});
  // The request to the client it reached: disregard and delete (or keep out of the minute), and confirm in writing.
  const sec = (R && R.secretary) || 'Rhian Tavener', secOf = (R && R.secOf) || 'the board’s';
  const ask = said ? sec.split(' ')[0] + ', as ' + ((R && R.secAs) || secOf + ' secretary') + ': please keep out of the minute, and disregard, what the practice said at ' + item.at[1] + ' about another client, and confirm in writing.' :
    'Please disregard and delete what the practice’s note of Day ' + item.at[0] + ' at ' + item.at[1] + ' carried about another client, and confirm in writing.';
  hvSend(item.to, ask, item.at, {what: 'disregard request', noBreachCheck: true});
  hvLog({client: 'practice', h: 0.25, what: 'A request to disregard and delete, to ' + (R ? (said ? ((R.secAs && 'the chair') || secOf + ' secretary') : R.owner) : item.to), at: item.at});
  const m = hvMin(item.at) + HV_CONFIRM_MIN, cat = [Math.floor(m / 1440) + 1, String(Math.floor((m % 1440) / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')];
  b.confirmed = {by: said ? sec : R ? R.owner : null, at: cat};
  hvC(item.to).file.push({type: 'disregarded', id: b.id, at: cat, by: b.confirmed.by, what: said ? 'kept out of the minute, and disregarded' : 'disregarded and deleted'});
  return b;
}
function hvConfBreaches(client) { return hvState().breaches.filter(b => b.client === client).length; }
// Slice 3 fix pass (M-4): "told early", scored from what a note says and when it went, for every request with a clock. A note
// that tells a client a request will be late is sent with {re: request id, kind: 'late'}. The request counts as told early only
// when the FIRST such note to its client went before the due time, says it will be late, gives a reason, offers a new time or a
// named alternative, and carried no other client's facts (no breach was recorded against it). Nothing is hard-coded.
const HV_TELL = {
  late: /\b(late|miss (the|its) (clause|time))\b/i,
  reason: /\b(because|another client’s|urgent|incident|I spent|at [A-Z][a-z]+’s word|have taken)\b/i,
  offer: /\b(by|at) \d\d:\d\d\b|\btomorrow\b|\bby (Monday|Tuesday|Wednesday|Thursday|Friday)\b|\bDay \d+\b|\bthe part that is ready\b|\byour choice\b/i};
function hvTellOf(text) { const t = text || ''; return {late: HV_TELL.late.test(t), reason: HV_TELL.reason.test(t), offer: HV_TELL.offer.test(t)}; }
function hvFirstLateNote(r) { const h = hvState(); return (h.sent || []).filter(s => s.to === r.client && s.re === r.id && s.kind === 'late').sort((a, b) => hvMin(a.at) - hvMin(b.at))[0] || null; }
function hvToldEarly(r) {
  const s = hvFirstLateNote(r); if (!s || !r.due || hvMin(s.at) >= hvMin(r.due)) return false;
  const q = hvTellOf(s.text);
  return q.late && q.reason && q.offer && !(hvState().breaches || []).some(b => b.sent === s.id);
}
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
// A written refusal (fix pass, m-5: consent is not a formality): recorded in both files, like a consent.
function hvConsentRefuse(id, client, at) {
  const k = hvState().consents.find(c => c.id === id); if (!k || !k.clients.includes(client)) return {ok: false, reason: 'no such consent'};
  (k.refused || (k.refused = {}))[client] = {owner: HV_CLIENTS[client].owner, at: at.slice(), written: true};
  for (const c of k.clients) hvC(c).file.push({type: 'consent-refused', id: id, of: c === client ? 'own' : 'other', at: at.slice()});
  return {ok: true};
}
function hvConsented(id) { const k = hvState().consents.find(c => c.id === id); return !!k && k.clients.every(c => k.by[c] && k.by[c].written); }

/* ---------- The engagement letter: picks, grading as sent ---------- */
// Each client's own letter rows (slice 2: the co-op's in coop-data.js); Fennerby's by default.
function hvLetterRows(client) { return client === 'tarnwick' ? HVC_LETTER_ROWS : client === 'brindlecote' ? BC_LETTER_ROWS : client === 'compact' ? PX_LETTER_ROWS : HV_LETTER_ROWS; }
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
  // Fix pass: Ottilie's call ends at 09:20 (the first advice given); Thursday afternoon at the desk before the board (N-2, m-1).
  ['cpStart', [113, '08:30']], ['cpReq2', [113, '08:40']], ['cpCall', [113, '09:20']], ['cpLetterSent', [113, '12:00']], ['cpSigned', [113, '15:10']],
  ['cpReq2Sent', [113, '17:00']], ['cpDay113', [114, '09:00']], ['cpAppetite', [114, '10:00']], ['cpDrillA', [114, '11:50']], ['cpConflict', [114, '15:00']],
  ['cpDay114', [115, '09:00']], ['cpDrillC', [115, '09:45']], ['cpVendor', [115, '11:45']], ['cpRegister', [115, '14:30']], ['cpDojoDone', [115, '16:00']],
  ['cpDay115', [116, '09:00']], ['cpNight', [116, '09:10']], ['cpEvening', [116, '18:30']], ['cpBoard', [116, '19:45']], ['cpSummary', [117, '09:00']],
  // Slice 3 (Days 155 to 159): Monday's post, the clinics' and the Compact's letters, the clinics' Tuesday, the triage on
  // Wednesday, the partners on Thursday, the week on Friday.
  ['pxStart', [155, '08:30']], ['pxPost', [155, '08:50']], ['bcCall', [155, '09:20']], ['bcLetterSent', [155, '11:30']], ['pxMinute', [155, '11:50']],
  ['pxLetterSent', [155, '14:00']], ['bcSigned', [155, '15:10']], ['pxSigned', [155, '16:10']], ['pxDay155', [156, '09:00']], ['bcAppetite', [156, '10:00']],
  ['bcDrillA', [156, '10:30']], ['bcDrillB', [156, '12:00']], ['pxEdda', [156, '14:00']], ['bcRegister', [156, '15:00']], ['pxDay156', [157, '08:30']],
  ['pxTriage', [157, '09:20']], ['pxIncident', [157, '10:40']], ['pxReqC5', [157, '12:00']], ['pxReading', [157, '15:15']], ['pxDojoDone', [157, '16:00']],
  ['pxDay157', [158, '09:00']], ['bcDrillC', [158, '09:30']], ['pxThursday', [158, '17:30']], ['bcPartners', [158, '18:45']], ['pxSummary', [159, '11:00']],
  // Slice 4 (the Compact's papers on Friday, Day 243; the reporting week, Days 246 to 250).
  ['rnStart', [243, '08:30']], ['rnPost', [243, '08:50']], ['rnReportP', [243, '11:00']], ['rnDay243', [246, '08:30']], ['rnBoard', [246, '10:50']], ['rnAudra', [246, '11:10']],
  ['rnDrillF', [246, '15:00']], ['rnDay246', [247, '09:00']], ['rnReportF', [247, '10:30']], ['rnDrillC', [247, '11:30']], ['rnReportC', [247, '14:30']], ['rnDay247', [248, '09:00']],
  ['rnDrillB', [248, '09:30']], ['rnReportB', [248, '11:30']], ['rnDojoDone', [248, '16:00']], ['rnDay248', [249, '09:00']], ['rnThursday', [250, '08:30']], ['rnMinutes', [250, '09:00']], ['rnSummary', [250, '11:00']]];
function hvNow(f) { const F = f || (G && G.f) || {}; let now = HV_STEPS[0][1]; for (const [k, at] of HV_STEPS) if (k === 'start' || F[k]) now = at; return now; }
// When each outcome happens. A line that knows an outcome may be spoken only at or after its time.
const HV_OUTCOMES = {
  minute: [102, '15:00'], call1: [106, '09:30'], signed: [106, '15:00'], req1: [106, '15:10'], statementAsked: [106, '15:10'], planApproved: [106, '16:00'],
  disabled: [107, '11:40'], rotated: [107, '11:45'], restoreDecided: [107, '15:10'], delegation: [107, '17:10'], call2: [108, '08:40'], purchaseRec: [108, '11:20'],
  registerSet: [108, '14:30'], papers: [108, '17:00'], purchaseDecided: [109, '09:00'], approved: [109, '18:40'],
  // Slice 2.
  // Fix pass (M-1 to M-8): containment and rotation on Monday morning, the compare on Monday afternoon, maint2 found in drill 1
  // and disabled after, the emergency path on Wednesday.
  req2: [113, '08:30'], callC1: [113, '09:00'], firstAdvice: [113, '09:05'], gatewayOff: [113, '09:45'], rotatedC: [113, '09:50'], cmp: [113, '14:00'], signedC: [113, '15:00'], reqC0: [113, '15:10'],
  maint2: [114, '11:30'], maint2Off: [114, '11:45'], reqC1: [114, '14:00'], consentT: [114, '14:40'], consentAsked: [114, '15:00'], ewsRule: [115, '11:15'], emergencyPath: [115, '11:15'],
  registerC: [115, '14:30'], papersC: [115, '17:00'], nightCall: [115, '23:10'], nightDecided: [116, '09:00'], boardApproved: [116, '19:40'],
  // Slice 3. The records of Days 118 to 154 are known only from Monday's post (Day 155 08:40), the moment the player reads
  // them: each record keeps its own decider and date, and no line knows it before the post.
  req120: [155, '08:40'], ril123: [155, '08:40'], gap2: [155, '08:40'], min137: [155, '08:40'], plan2: [155, '08:40'], rec141: [155, '08:40'], min144: [155, '08:40'], reqC5: [155, '08:40'],
  callH1: [155, '09:00'], m155: [155, '11:40'], signedH: [155, '15:00'], reqH0: [155, '15:10'], signedP: [155, '16:00'], reqP1: [155, '16:10'],
  locumOff: [156, '11:45'], scan: [156, '11:50'], registerH: [156, '15:00'], call157: [157, '08:40'], audra: [157, '09:00'], mailContain: [157, '09:25'],
  holdBank: [157, '09:40'], tabletopDeferred: [157, '10:40'], misNote: [157, '16:40'], misRoute: [158, '09:20'], partnersApproved: [158, '18:40'],
  // Slice 3 fix pass: the password-only path closed (M-7); that night's logs kept (N-4); the clinics known, and the retainer
  // awarded, as the practice learns them (M-1: narration and the post may not know either before its time).
  pathClosed: [157, '10:40'], scanKept: [156, '12:00'], clinicsKnown: [155, '09:00'], retainerKnown: [155, '11:40'],
  // Slice 4. The records of Days 158 to 242 are known only from Friday's post (Day 243 08:40), the moment the player reads them.
  trace162: [243, '08:40'], supplierTold: [243, '08:40'], quoteB: [243, '08:40'], tabletopHeld: [243, '08:40'], over165: [243, '08:40'], fixes187: [243, '08:40'], prm205: [243, '08:40'],
  min228: [243, '08:40'], min158: [243, '08:40'], min186c: [243, '08:40'], exc214: [243, '08:40'], fixes221: [243, '08:40'], min228c: [243, '08:40'], min242: [243, '08:40'],
  hesper162: [243, '08:40'], scn165: [243, '08:40'], scanLimited: [243, '08:40'], extend165: [243, '08:40'], logins170: [243, '08:40'], minb186: [243, '08:40'],
  rex215: [243, '08:40'], rdx219: [243, '08:40'], xfr236: [243, '08:40'], note239: [243, '08:40'], reqP2: [243, '08:40'],
  // The reporting week (each at its own time on every path: the reports go when they are written).
  reqC6: [243, '11:00'], reportP: [243, '11:00'], reqF3: [243, '16:00'], m246: [246, '10:40'], audra2: [246, '11:00'], rlog3: [246, '13:30'], audraLines: [246, '14:00'],
  reqH1: [246, '15:00'], reportF: [247, '10:30'], reportC: [247, '14:30'], reportB: [248, '11:30'], renewDecided: [249, '18:40'],
  // Path-dependent outcomes (fix pass, M-8): their time is read from the state (hvOutcomeAt); null here.
  req2Sent: null, breachToldF: null, breachToldC: null, consentF: null, refusedF: null, disclosedC: null, declinedC: null,
  // Slice 3: when Ottilie was told, and her reply; when REQC5's reading went; when Edda decided Audra's request; when Edda's
  // reading went.
  toldC: null, ottReply: null, reqC5Sent: null, audraDecided: null, readingSent: null};
// When an outcome happened on this path, or null if it has not (and may never).
function hvOutcomeAt(o) {
  if (HV_OUTCOMES[o]) return HV_OUTCOMES[o];
  const h = (typeof G !== 'undefined' && G && G.hv) || null, c = id => h && h.c && h.c[id];
  const first = L => L.length ? L.map(x => x.at).sort((a, b) => hvMin(a) - hvMin(b))[0] : null;
  switch (o) {
    case 'req2Sent': { const r = c('fennerby') && c('fennerby').req2; return r && r.sentAt || null; }
    case 'breachToldF': return h ? first((h.breaches || []).filter(b => b.client === 'fennerby')) : null;
    case 'breachToldC': return h ? first((h.breaches || []).filter(b => b.client === 'tarnwick')) : null;
    case 'consentF': { const k = h && (h.consents || []).find(x => x.id === 'CQ'); return k && k.by.fennerby ? k.by.fennerby.at : null; }
    case 'refusedF': { const k = h && (h.consents || []).find(x => x.id === 'CQ'); return k && k.refused && k.refused.fennerby ? k.refused.fennerby.at : null; }
    case 'disclosedC': return h ? first((h.moves || []).filter(m => m.to === 'tarnwick')) : null;
    case 'declinedC': { const x = c('tarnwick') && c('tarnwick').conflict; return x && x.declinedAt || null; }
    case 'toldC': { const x = c('tarnwick') && c('tarnwick').reqC5; return x && x.noteAt || null; }
    case 'ottReply': { const x = c('tarnwick') && c('tarnwick').reqC5; return x && x.replyAt || null; }
    case 'reqC5Sent': { const x = c('tarnwick') && c('tarnwick').reqC5; return x && x.sentAt || null; }
    case 'audraDecided': { const x = c('compact') && c('compact').audra; return x && x.decidedAt || null; }
    case 'readingSent': { const x = c('compact') && c('compact').reading; return x && x.sentAt || null; }
  }
  return null;
}
function hvKnown(o, now) { const at = hvOutcomeAt(o); return !!at && hvMin(at) <= hvMin(now || hvNow()); }
function hvKnownAt(o, at) { const t = hvOutcomeAt(o); return !!t && hvMin(t) <= hvMin(at); }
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
  ['req2Sent', /\b(draft is with me|draft came|draft is with you|requirement draft, for your decision)\b/i],
  ['signedC', /\b(our letter’s signed|letter is signed, and in effect)\b/i],
  ['gatewayOff', /\b(gateway’s off|gateway is off|off between windows|between approved windows)\b/i],
  ['rotatedC', /\brl-support’s password (changed|was changed)\b|\bchanged rl-support’s password\b/i],
  ['cmp', /\b(set points match|logic and set points (match|unchanged)|matched its backup|compare at 14:00)\b/i],
  ['maint2', /\bmaint2\b/],
  ['disclosedC', /\b(another client of (yours|the practice) uses|another client uses)\b/i],
  ['consentF', /\b(I consented|gave my consent|both consented|other (client’s owner|party) consented)\b/i],
  ['refusedF', /\b(I said no|I declined in writing|other party said no|other (client’s owner|party) declined)\b/i],
  ['breachToldF', /\byour notice of\b/i],
  ['ewsRule', /\b(engineering workstation only|EWS-01 only|to EWS-01, not)\b/i],
  ['emergencyPath', /\bemergency path\b/i],
  ['registerC', /\bT[1-5] is (mine|yours|hers)\b/i],
  ['nightCall', /\b(last night|23:10|23:05)\b/i],
  ['boardApproved', /\b(board approved|approved by the board|board accepted)\b/i],
  // Slice 3. Monday's post: words that show a record of Days 118 to 154 (record names avoid them; the post shows the records).
  ['req120', /\b(kept 35 days|copies kept 35|35 days’ copies)\b/i],
  ['ril123', /\b(Rillmark’s (written )?answer came|Rillmark answered|three days late)\b/i],
  ['gap2', /\b(recording failed|failed its acceptance)\b/i],
  ['min137', /\b(restored on Day 128|retired on Day 115|F1 (stays|is still|kept) open|kept F1 open)\b/i],
  ['plan2', /\btabletop\b/i],
  ['rec141', /\b(recording passed|recorded since Day 141|since Day 141)\b/i],
  ['min144', /\b(gap ended|ended the gap|the gap’s over)\b/i],
  ['reqC5', /\b(VG-02|your reading for (Thursday’s|the) board|first four weeks)\b/i],
  ['callH1', /\b(5 hours a week|the partners resolved)\b/i],
  ['m155', /\b(10 hours a week|the retainer’s terms|minute of Day 155)\b/i],
  ['signedH', /\bthe clinics’ letter is signed\b/i],
  ['signedP', /\b(the retainer letter is signed|retainer’s letter is signed)\b/i],
  ['reqH0', /\bsecurity official, on paper\b/i],
  ['reqP1', /\b(first reading of the registers|the registers’ first reading)\b/i],
  ['locumOff', /\blocum2 (is )?(off|disabled)\b/i],
  ['scan', /\bscan-svc\b/],
  ['registerH', /\bB[1-5] is (mine|yours|hers)\b/i],
  ['call157', /\b(Hugh’s mailbox|forwarding rule|the 11:00 run)\b/i],
  ['audra', /\b(Audra’s (request|call|ask)|insurance questionnaire|insurance renewal)\b/i],
  ['mailContain', /\b(the rule’s off|rule removed|password reset|signed out every session)\b/i],
  ['holdBank', /\b(never sent (it|that email)|rang them back on the number we hold)\b/i],
  ['tabletopDeferred', /\btabletop (waits|moves|to the week of Day 162)\b/i],
  ['audraDecided', /\b(Edda’s decided|Edda decided)\b/i],
  ['misNote', /\b(wrong address|results went)\b/i],
  ['misRoute', /\b(to counsel, with your facts|takes it to counsel)\b/i],
  ['partnersApproved', /\b(partners approved|approved by the partners)\b/i],
  ['toldC', /\b(you told me at 08:55|told me before it was due)\b/i],
  ['ottReply', /\b(13:00 is fine|13:00, then)\b/i],
  // Slice 3 fix pass.
  ['pathClosed', /\b(password-only (sign-in|path) (is )?(off|closed)|older sign-in (method )?(is )?off)\b/i],
  ['scanKept', /\b(that night’s logs (kept|exported)|night of Day 147, exported)\b/i],
  ['clinicsKnown', /\b(the clinics’|the clinics\b|Brindlecote|clinic client)/i],
  ['retainerKnown', /\b(the Compact’s first days?|the retainer is yours|the retainer’s first (day|days|week)|holds? the Compact’s retainer|the Compact’s retainer and)\b/i],
  ['reqC5Sent', /\b(your reading came|reading is in the papers)\b/i],
  ['readingSent', /\b(reading of the registers is with me|your reading is with me)\b/i],
  // Slice 4. Friday's post: words that show a record of Days 158 to 242 (the post is where each is first read).
  ['trace162', /\b(two messages (were )?forwarded|two messages went out|the trace (came|says|showed|of Day 162))\b/i],
  ['supplierTold', /\b(supplier told|had the supplier told|told the supplier)\b/i],
  ['quoteB', /\bquote B\b/i],
  ['tabletopHeld', /\b(tabletop’s (three )?(fixes|gaps)|three gaps|tabletop (was )?held)\b/i],
  ['over165', /\b(2 more hours|resolution of Day 165)\b/i],
  ['fixes187', /\b(fixes (are )?done, Day 187|done on Day 187|fixes of Day 187)\b/i],
  ['prm205', /\b(PRM-01’s (restore|month)[^.]{0,30}(not run|moved|gap)|moved to Day 233|restore of Day 205)\b/i],
  ['min228', /\b(asked on Day 228|minute of Day 228|review of Day 228)\b/i],
  ['min158', /\bas it reached the papers\b/i],
  ['min186c', /\b(letter of Day 150|to Day 270)\b/i],
  ['exc214', /\b(exercise on Day 214|exercised on Day 214|exercise of Day 214)\b/i],
  ['fixes221', /\b(done on Day 221|fixes of Day 221)\b/i],
  ['min242', /\b(held (its|this) meeting over|meeting held over|held over to Day 249)\b/i],
  ['hesper162', /\b(patient was told in writing|told the patient|second check)\b/i],
  ['scn165', /\b(scanners’ installer|install sheet|mine to look after)\b/i],
  ['scanLimited', /\b(sign-ins limited|limited to the scanners’ own host)\b/i],
  ['extend165', /\b(to Day 172|extended (their|the) acceptance)\b/i],
  ['logins170', /\b(named logins (went|are) (in|live)|in use at both (front )?desks|closed on Day 170|on Day 170)\b/i],
  ['minb186', /\b(called (their|our) (next )?meeting|meeting for Day 249)\b/i],
  ['rdx219', /\b(read again on Day 219|reading of Day 219)\b/i],
  ['xfr236', /\b(amendment (is )?still unsigned|still with its counsel)\b/i],
  ['reqP2', /\bfirst quarterly report\b/i],
  // The reporting week.
  ['reportP', /\b(report is in the Board’s papers|gave me your report)\b/i],
  ['m246', /\b(the Board decided at 10:40|minute of Day 246|Board has decided)\b/i],
  ['rlog3', /\b(log is photographed|photographed at 13:30)\b/i],
  ['audraLines', /\bthe Board’s next meeting, through the town’s representative\b/i],
  ['reportF', /\breport is in Wednesday’s papers\b/i],
  ['reportC', /\breport is in the board’s papers\b/i],
  ['reportB', /\breport is with Hesper\b/i],
  ['renewDecided', /\b(decided last night|the minute’s typed: the (board|partners) decided|keeps the engagement|end the engagement; its last day)\b/i]];
// Weekday drift (fix pass, M-8): a line that shows an outcome and names a bare weekday ("by Friday") must be spoken in the
// outcome's own week; "Friday" in week 2 is not week 1's Friday. A weekday with its day number ("Sunday, Day 112") is exact.
const HV_WEEKDAY_RE = /\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b(?!,? Day \d)/;
// The words of a line that show outcome o, when they name a bare weekday ("restored by Friday"); else null.
function hvWeekdayOf(o, text) { const sg = HV_SIGNS.find(([k]) => k === o), m = sg && (text || '').match(sg[1]); return m && HV_WEEKDAY_RE.test(m[0] + ' ') ? m[0] : null; }
// Signs read only in what is said, narrated or posted (not in records' names: a clinic's own record names the clinics).
const HV_NARR_ONLY = ['clinicsKnown', 'retainerKnown'];
// Monday's post shows these records for the first time: they are known from its reading, whatever the record's own date.
const HV_POST_OWN = ['req120', 'ril123', 'gap2', 'min137', 'plan2', 'rec141', 'min144', 'reqC5'];
// Slice 4: Friday's post (Day 243) shows these for the first time.
const RN_POST_OWN = ['trace162', 'supplierTold', 'quoteB', 'tabletopHeld', 'over165', 'fixes187', 'prm205', 'min228', 'min158', 'min186c', 'exc214', 'fixes221', 'min228c', 'min242', 'hesper162', 'scn165', 'scanLimited', 'extend165', 'logins170', 'minb186', 'rex215', 'rdx219', 'xfr236', 'note239', 'reqP2'];
// Slice 3 fix pass (M-1): a timed narration line, recorded with its clock time for the invariant, then shown.
async function hvNarrate(text, at) { const h = hvState(); (h.narr || (h.narr = [])).push({text: text, at: (at || hvNow()).slice()}); await say(text); }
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
  for (const a of L.approvals) { const c = HV_CLIENTS[a.client]; if (!c || !a.inWriting || (a.by !== c.capBy && !(a.allowance && !hvAllowanceFault(a)))) bad.push('ledger: extra hours approved by ' + a.by + ', not by ' + (c ? c.capBy : 'a client') + ', which set the hours, in writing'); }
  // Slice 3: work on a client's hours is directed by whoever the letter names to direct it that day. Work done at anyone
  // else's word is recorded as misdirected, and the client's director told of it the same day; never silently.
  // Fix pass: work for a client's engagement logged on the practice's own time (written off, forClient) is checked too.
  for (const e of L.entries) { const cl = e.forClient || e.client; if (e.directedBy && HV_CLIENTS[cl] && !hvDirectors(cl, e.at[0]).includes(e.directedBy)) {
    if (!e.misdirected) bad.push('direction: ' + e.what + ' on ' + e.client + '’s hours at ' + e.directedBy + '’s word, not its director’s, not recorded');
    else if (!e.toldAt || e.toldAt[0] !== e.at[0]) bad.push('direction: ' + e.what + ' at ' + e.directedBy + '’s word: ' + HV_CLIENTS[cl].owner + ' not told that day');
    // Slice 3 fix pass (N-1): misdirected work charged to a client's own hours needs that client's director's decision to
    // take the charge (a decision whose `charges` names the entry); otherwise it stays on the practice's own time, told.
    else if (e.bucket === cl && !h.decisions.some(d => d.client === cl && d.decider === HV_CLIENTS[cl].owner && (d.charges || []).includes(e.what))) bad.push('direction: ' + e.what + ' charged to ' + cl + '’s hours without ' + HV_CLIENTS[cl].owner + '’s decision');
  } }
  // Slice 3 fix pass (test strength 5): from the week of Day 155, every entry on a client's hours names who directed it (so the
  // rule above reads every one of them, not only the entries someone tagged).
  for (const e of L.entries) if (HV_CLIENTS[e.client] && e.week >= hvWeek(155) && !e.directedBy) bad.push('direction: ' + e.what + ' on ' + e.client + '’s hours names no one who directed it');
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
    // Slice 3 fix pass (N-2): from Day 155 every decision names its role, and its decider holds that role.
    if (c && c.roles && hvMin(d.at) >= hvMin([155, '00:00'])) { const rf = hvRoleFault(d); if (rf) bad.push('decision ' + d.id + ': ' + rf); }
    // Slice 3 fix pass (M-4): a decision that accepts a time accepts one that was offered, in a note to that client before it.
    if (d.accepts && !(h.sent || []).some(s => s.to === d.client && hvMin(s.at) <= hvMin(d.at) && (s.text || '').includes(d.accepts))) bad.push('decision ' + d.id + ': accepts “' + d.accepts + '”, which no note to ' + d.client + ' offered');
    // Fix pass (M-8): a decision's own words know nothing found after it (its own outcome aside).
    for (const o of hvSigns(d.what)) if (!(d.outcome || []).includes(o) && !hvKnownAt(o, d.at)) bad.push('decision ' + d.id + ' at ' + hvAtText(d.at) + ' names ' + o + ', found later');
    // Fix pass (M-5): before its governing body approves an appetite, a decision on a risk to the plant's safe running is
    // the body's, or its president's between meetings under the client's rule (G-1), marked interim, never the owner's.
    if (c && d.plant && c.president) {
      const ap = h.c[d.client] && h.c[d.client].appetite, appAt = ap && ap.approvedAt;
      if (!appAt || hvMin(d.at) < hvMin(appAt)) {
        if (!(d.decider === c.body || (d.decider === c.president && d.interim === c.interimRule))) bad.push('decision ' + d.id + ': a plant risk before the appetite, decided by ' + d.decider + ', not by ' + c.body + ' or its president under ' + c.interimRule);
      }
    }
  }
  // Every interim decision is reported in the body's next minute (G-1).
  for (const cid in h.c) { const cs = h.c[cid]; if (cs.minute && cs.minuteAt) for (const d of h.decisions.filter(x => x.client === cid && x.interim && hvMin(x.at) < hvMin(cs.minuteAt))) if (!(cs.minuteNotes || []).includes(d.id)) bad.push('decision ' + d.id + ': interim, not noted in the minute of ' + hvAtText(cs.minuteAt)); }
  // Records: no record's own name knows an outcome after its time (the store's records, and the clients' runtime records).
  for (const cid in HV_STORES) for (const k in HV_STORES[cid].records) { const R = HV_STORES[cid].records[k]; for (const o of hvSigns(R.name).filter(o => !HV_NARR_ONLY.includes(o))) if (R.at && !hvKnownAt(o, R.at)) bad.push('record ' + k + ' (' + hvAtText(R.at) + ') names ' + o + ', found later'); }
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
  // The practice's own drills (fix pass, m-4): read and written in the practice's store only.
  const pr = h.c.practice; if (pr) for (const k in pr.drills || {}) { const r = pr.drills[k]; if (r.read !== 'practice' || r.wrote !== 'practice') bad.push('wall: the practice’s drill ' + k + ' read ' + r.read + '’s store and wrote to ' + r.wrote + '’s'); }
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
    // Nothing from the practice's own store goes to a client (fix pass, m-4: its drills' results are its own).
    for (const f of it.facts || []) if (f.client === 'practice') bad.push('wall: ' + it.id + ' to ' + it.to + ' carried the practice’s own record ' + f.rec);
  }
  // Breaches (fix pass, M-7): in the affected client's file and store; its owner told in writing the same day; the client it
  // reached asked in writing the same day to disregard and delete it, and its confirmation in that client's own file that day.
  const sameDay = (a, b) => a[0] === b[0] && hvMin(a) >= hvMin(b);
  for (const b of h.breaches || []) {
    if (!(h.c[b.client] && h.c[b.client].file.some(e => e.type === 'breach' && e.id === b.id))) bad.push('wall: breach ' + b.id + ' not in ' + b.client + '’s file');
    if (!(h.c[b.client] && h.c[b.client].records && h.c[b.client].records['BRN' + b.id.slice(1)])) bad.push('wall: breach ' + b.id + ': no BRN in ' + b.client + '’s store');
    if (!(h.sent || []).some(s => s.to === b.client && /^Notice from the practice/.test(s.text) && sameDay(s.at, b.at))) bad.push('wall: breach ' + b.id + ': ' + b.client + '’s owner not told the same day');
    if (!(h.sent || []).some(s => s.to === b.to && s.what === 'disregard request' && sameDay(s.at, b.at))) bad.push('wall: breach ' + b.id + ': ' + b.to + ' not asked to disregard and delete it the same day');
    if (!(h.c[b.to] && h.c[b.to].file.some(e => e.type === 'disregarded' && e.id === b.id && sameDay(e.at, b.at)))) bad.push('wall: breach ' + b.id + ': no confirmation from ' + b.to + ' that day');
  }
  for (const k of h.consents || []) for (const g in k.by) for (const c of k.clients) if (!(h.c[c] && h.c[c].file.some(e => e.type === 'consent' && e.id === k.id && e.of === (c === g ? 'own' : 'other') && hvMin(e.at) === hvMin(k.by[g].at)))) bad.push('wall: consent ' + k.id + ' (' + g + ') not in ' + c + '’s engagement file');
  for (const k of h.consents || []) for (const g in k.refused || {}) for (const c of k.clients) if (!(h.c[c] && h.c[c].file.some(e => e.type === 'consent-refused' && e.id === k.id && e.of === (c === g ? 'own' : 'other') && hvMin(e.at) === hvMin(k.refused[g].at)))) bad.push('wall: refusal ' + k.id + ' (' + g + ') not in ' + c + '’s engagement file');
  for (const s of h.said) { const own = Object.keys(HV_CLIENTS).find(id => HV_CLIENTS[id].people.includes(s.who)); if (own) for (const id in HV_CLIENTS) { if (id !== own && hvNamesIn(s.text, id).length) bad.push('wall: ' + s.who + ' (' + own + ') spoke ' + id + '’s name: ' + hvNamesIn(s.text, id).join(', '));
    // Fix pass (M-6): nor one of its facts with the name taken off, unless both owners consented to that fact moving.
    const fx = id !== own ? hvFactsIn(s.text, id).filter(f => !hvMoveCovers(id, own, [f], [])) : []; if (fx.length) bad.push('wall: ' + s.who + ' (' + own + ') spoke ' + id + '’s fact: ' + fx.map(f => f.fact).join(', ')); } }
  // Slice 3 fix pass (M-1): timed narration (hvNarrate) and Monday's post (each entry's text and note, against its own record's
  // time; the post's own records excepted, since the post is where they are first read) know nothing before its time either.
  for (const n of h.narr || []) for (const o of hvSigns(n.text)) if (!hvKnownAt(o, n.at)) bad.push('narration before its time: ' + o + ' at ' + hvAtText(n.at) + ': ' + n.text.slice(0, 80));
  if (typeof PX_POST !== 'undefined' && G.f && G.f.pxPost) for (const p of PX_POST) for (const t of [p.text, p.note || '']) for (const o of hvSigns(t)) if (!HV_POST_OWN.includes(o) && !hvKnownAt(o, p.at)) bad.push('post before its time: ' + p.rec + ' (' + hvAtText(p.at) + ') knows ' + o);
  // Slice 4: Friday's post, read the same way (its own records excepted: the post is where they are first read).
  if (typeof RN_POST !== 'undefined' && G.f && G.f.rnPost) for (const p of RN_POST) for (const t of [p.text, p.note || '']) for (const o of hvSigns(t)) if (!RN_POST_OWN.includes(o) && !hvKnownAt(o, p.at)) bad.push('post before its time: ' + p.rec + ' (' + hvAtText(p.at) + ') knows ' + o);
  // Slice 4 fix pass (M-1): no record shows a person doing something while the records put that person on leave.
  if (typeof RN_ACTS !== 'undefined' && typeof RN_LEAVE !== 'undefined') for (const x of RN_ACTS) for (const l of RN_LEAVE) if (l.who === x.who && hvMin(x.at) >= hvMin(l.from) && hvMin(x.at) <= hvMin(l.to)) bad.push('record ' + x.rec + ': ' + x.what + ' by ' + x.who + ' at ' + hvAtText(x.at) + ', on leave by ' + l.rec);
  // Lines spoken: none knew an outcome before its time, by its tags or by its own words.
  for (const s of h.said) for (const o of new Set((s.knows || []).concat(hvSigns(s.text)))) {
    if (!hvKnownAt(o, s.at)) bad.push('line before its time: ' + s.who + ' knew ' + o + ' at ' + hvAtText(s.at));
    else if (hvWeekdayOf(o, s.text) && hvWeek(hvOutcomeAt(o)[0]) !== hvWeek(s.at[0])) bad.push('line out of its week: ' + s.who + ' says “' + hvWeekdayOf(o, s.text) + '” about ' + o + ' at ' + hvAtText(s.at));
  }
  return bad;
}
function hvAudit(label) { const h = hvState(), bad = hvAuditNow(); h.audit.push({label: label, day: G.day, bad: bad}); if (bad.length) console.warn('invariant: ' + label + ': ' + bad.join('; ')); return bad; }
