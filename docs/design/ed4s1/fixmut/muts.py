# Lighterage fix pass (review_lighterage1.md): the mutation set. Every rule of slice 1 still pinned (the 39 of the build,
# re-anchored to the fix pass's code), and each new rule broken on purpose: the council-only overage, the scorecard earned
# from play, the incident clock's trigger, the walls and per-client state, outcome timing from a line's own words, the
# DFIR fixes, B-1 and N-1. Each is run against tests/lighterage.js in a copy of the repo (run.py).
import json
L='editions/lighterage/ledger.js'; S='editions/lighterage/story.js'; T='editions/lighterage/town-story.js'; D='editions/lighterage/data.js'; TD='editions/lighterage/town-data.js'; PD='editions/lighterage/prologue-data.js'
m=[
 # ---- the build's 39, re-anchored ----
 ["hours: borrowing allowed (bucket check off)",L,"  if (bucket !== act.client) return {ok: false, reason: act.client","  if (false) return {ok: false, reason: act.client"],
 ["hours: no refusal before signature",L,"if (hvMin(act.at) < hvMin(c.effective)) return","if (false) return"],
 ["hours: over-hours not refused",L,"if (hvUsed(act.client, week) + act.h > hvCap(act.client, week) + 1e-9) return","if (false) return"],
 ["hours: approvals ignored in the cap",L,"function hvCap(client, week) { const c = HV_CLIENTS[client]; return c ? c.bought + hvApproved(client, week) : Infinity; }","function hvCap(client, week) { const c = HV_CLIENTS[client]; return c ? c.bought : Infinity; }"],
 ["hours: practice week not capped",L,"} else if (hvPracticeWeek(week).free - act.h < -1e-9) return","} else if (false) return"],
 ["hours: weeks start on Sunday",L,"const hvWeek = day => Math.floor((day - 1) / 7);","const hvWeek = day => Math.floor(day / 7);"],
 ["hours: bought hours not committed in practice week",L,".reduce((s, c) => s + c.bought + hvApproved(c.id, week), 0);",".reduce((s, c) => s + hvApproved(c.id, week), 0);"],
 ["approval: verbal approval accepted",L,"  if (!inWriting) return {ok: false, reason: 'not in writing'};",""],
 ["approval: anyone may approve",L,"  if (by !== c.capBy) return {ok: false, reason:","  if (false) return {ok: false, reason:"],
 ["delegation: ignores its day",L,"return dl && dl.client === client && dl.day === day ? dl : null;","return dl && dl.client === client ? dl : null;"],
 ["clauses: T1 window 4h",L,"window: {h: 2}}","window: {h: 4}}"],
 ["clauses: T2 counts weekends",L,"if ((d - 1) % 7 < 5) k++;","k++;"],
 ["clauses: T2 clock without writing",L,"else if (C && r.clause === 'T2') clock = !!r.inWriting && hvDirectors","else if (C && r.clause === 'T2') clock = hvDirectors"],
 ["clauses: anyone starts a T2 clock",L,"clock = !!r.inWriting && hvDirectors(r.client, r.at[0]).includes(r.from);","clock = !!r.inWriting;"],
 ["clauses: late answers counted met",L,"r.met = r.clock ? hvMin(at) <= hvMin(r.due) : null;","r.met = r.clock ? true : null;"],
 ["wall: other client's drill builds",L,"  if (D.client !== client) throw new Error(","  if (false) throw new Error("],
 ["wall: record outside store accepted",L,"    if (!R) throw new Error('wall: record '","    if (false) throw new Error('wall: record '"],
 ["wall: later-dated record accepted",L,"if (R.at && hvMin(R.at) > hvMin(D.at)) throw","if (false) throw"],
 ["letter: optional sound rows earn",L,"soundReq = req.filter(x => x.grade === 'sound');","soundReq = out.filter(x => x.grade === 'sound');"],
 ["letter: weak lines cost nothing",L,"- 10 * weak.length -","- 0 * weak.length -"],
 ["letter: omission costs like weak",L,"- 20 * omitted.length;","- 10 * omitted.length;"],
 ["letter: weak required row signed as written",L,"if (r.req) { if (!v || !v.good) corrected.push(r.id); rows.push({id: r.id, text: r.variants[hvLetterGood(r) - 1].label}); }","if (r.req) { if (!v || !v.good) corrected.push(r.id); rows.push({id: r.id, text: v ? v.label : ''}); }"],
 ["letter: weak optional rows kept",L,"    else if (v) struck.push(r.id);","    else if (v) rows.push({id: r.id, text: v.label});"],
 ["routing: retries count as first",L,"c.routes.push({client: client, key: key, first: !!first});","c.routes.push({client: client, key: key, first: true});"],
 ["invariant: borrowing not checked",L,"for (const e of L.entries) if (e.bucket !== e.client) bad.push(","for (const e of L.entries) if (false) bad.push("],
 ["invariant: over-hours not checked",L,"if (hvUsed(c.id, w) > hvCap(c.id, w) + 1e-9) bad.push(","if (false) bad.push("],
 ["invariant: approver not checked",L,"if (!c || a.by !== c.capBy || !a.inWriting) bad.push(","if (false) bad.push("],
 ["invariant: practice may decide",L,"if (!d.decider || /practice|CISO|you\\b/i.test(d.decider) || /practice|CISO|you\\b/i.test(d.signedBy || '')) bad.push(","if (!d.decider) bad.push("],
 ["invariant: decision timing not checked",L,"if (hvMin(d.at) > hvMin(hvNow())) bad.push('decision '","if (false) bad.push('decision '"],
 ["invariant: appetite approver not checked",L,"(!C || cs.appetite.approvedBy !== C.body)) bad.push(","false) bad.push("],
 ["invariant: register owners not checked",L,"if (!o || !C.people.includes(o) || o === 'Neve Callard' || !cs.register.review[l.id]) bad.push(","if (!o) bad.push("],
 ["invariant: lines' timing not checked",L,"if (hvMin(HV_OUTCOMES[o]) > hvMin(s.at)) bad.push('line before its time: '","if (false) bad.push('line before its time: '"],
 ["clock: council outcome at 18:00",L,"approved: [109, '18:40']}","approved: [109, '18:00']}"],
 ["clock: delegation outcome on Day 107 morning",L,"delegation: [107, '17:10']","delegation: [107, '09:00']"],
 ["plan: over budget accepted",S,"    if (hrs > HV_PLAN_BUDGET) {","    if (false) {"],
 ["plan: out-of-scope items approved",S,"!!(sel[it.id] && !it.out) || !!it.need","!!sel[it.id] || !!it.need"],
 ["council: resolution recorded as the Board",T,"h.appetite.approvedBy = HV_CLIENTS[HV_C1].body;","h.appetite.approvedBy = 'The Compact Board';"],
 ["council: practice signs the appetite",T,"decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [109, '18:40']});\n  hvDecide({id: 'carry'","decider: 'Fennerby’s town council', signedBy: 'the practice', at: [109, '18:40']});\n  hvDecide({id: 'carry'"],
 ["summary: series not marked",T,"Series.markEdition('lighterage', {client1: true});",""],
 # ---- M-1: only the body that set the cap approves more hours ----
 ["M-1 approval: the owner may approve",L,"  if (by !== c.capBy) return {ok: false, reason:","  if (by !== c.capBy && by !== c.owner) return {ok: false, reason:"],
 ["M-1 approval: whoever directs that day may approve",L,"  if (by !== c.capBy) return {ok: false, reason:","  if (by !== c.capBy && !hvDirectors(client, at[0]).includes(by)) return {ok: false, reason:"],
 ["M-1 invariant: an approval by the owner passes",L,"if (!c || a.by !== c.capBy || !a.inWriting) bad.push(","if (!c || (a.by !== c.capBy && a.by !== c.owner) || !a.inWriting) bad.push("],
 ["M-1 invariant: an unwritten approval passes",L,"if (!c || a.by !== c.capBy || !a.inWriting) bad.push(","if (!c || a.by !== c.capBy) bad.push("],
 ["M-1 letter: the administrator's approval is the sound H",PD,"{label: 'Hours: 8 a week, going over with the administrator’s written approval first', grade: 'misplaced',","{label: 'Hours: 8 a week, going over with the administrator’s written approval first', good: true, grade: 'sound',"],
 ["M-1 dojo 3: the administrator's approval is right",TD,"'All 4 now: another client’s spare hours cover the other 2'], good: 0,","'All 4 now: another client’s spare hours cover the other 2'], good: 1,"],
 ["M-1 plan: Rowena approves more than 32",S,"More is the council’s to decide, not mine: it set the hours. Bring it within them.","I’ll approve more in writing this once."],
 # ---- M-2: the scorecard earned from play ----
 ["M-2 queries cost nothing",L,"const HV_QUERY_COST = {broad: 0.5, trap: 0.25};","const HV_QUERY_COST = {broad: 0, trap: 0};"],
 ["M-2 a query runs whatever the week can spare",T,"if (cost <= hvSpare(client, wk) + 1e-9) { hvLog(act); return true; }","if (true) { hvLog(Object.assign({}, act, {h: Math.min(cost, Math.max(0, hvLeft(client, wk)))})); return true; }"],
 ["M-2 committed work not reserved",L,"function hvSpare(client, week) { return hvLeft(client, week) - hvCommitted(client, week); }","function hvSpare(client, week) { return hvLeft(client, week); }"],
 ["M-2 waste not counted",L,"act.waste ? {waste: true} : {}","{}"],
 ["M-2 register metric fixed at 100",S,"hvOwned: c.register && c.register.first && c.register.first.length >= 3 ? hvFirstPct(c.register.first.slice(0, 3)) : null,","hvOwned: c.register ? 100 : null,"],
 ["M-2 council metric fixed at 100",S,"hvCouncil: c.council && c.council.first && c.council.first.length ? hvFirstPct(c.council.first) : null,","hvCouncil: c.council ? 100 : null,"],
 ["M-2 out-of-scope metric fixed at 0",S,"hvOut: c.plan && c.plan.sent ? c.plan.sent.out.length : null,","hvOut: c.plan && c.plan.sent ? 0 : null,"],
 ["M-2 held answers sent on time",T,"for (const n of held) c.answers[n] = {k: (c.answers[n] && c.answers[n].k) || 'hold', at: [108, '16:30']};","for (const n of held) c.answers[n] = {k: (c.answers[n] && c.answers[n].k) || 'hold', at: [108, '09:45']};"],
 ["M-2 the hours ask counted as a client decision",T,"  h.hoursAsk = {first: hFirst};","  h.hoursAsk = {first: hFirst}; hvRoute(HV_C1, 'hours', hFirst);"],
 ["M-2 the over-hours pick not recorded",T,"    hvRoute(client, 'over-hours', first); track();","    track();"],
 # ---- M-7: the incident clock's trigger ----
 ["M-7 T1 only for the owner",L,"if (C && r.clause === 'T1') clock = C.callers.includes(r.from);","if (C && r.clause === 'T1') clock = r.from === C.owner;"],
 ["M-7 T1 from anyone",L,"if (C && r.clause === 'T1') clock = C.callers.includes(r.from);","if (C && r.clause === 'T1') clock = true;"],
 ["M-7 T1 director not told",L,"told: clock && r.clause === 'T1' ? duty : null,","told: null,"],
 ["m-3 the delegation replaces the owner",L,"return [C.owner].concat(dl ? [dl.to] : []); }","return dl ? [dl.to] : [C.owner]; }"],
 # ---- M-8: the walls and per-client state ----
 ["M-8 record-less source unchecked",L,"      if (!s.person || !C || !C.people.includes(s.person)) throw new Error('wall: source '","      if (false) throw new Error('wall: source '"],
 ["M-8 invariant: read/wrote stores not compared",L,"if (r.read !== cid || r.wrote !== cid) bad.push('wall: drill '","if (false) bad.push('wall: drill '"],
 ["M-8 invariant: a drill under the wrong client passes",L,"if (!D || D.client !== cid) { bad.push('wall: drill ' + k + ' recorded under '","if (!D) { bad.push('wall: drill ' + k + ' recorded under '"],
 ["M-8 routes keyed by key alone",L,"function hvRoute(client, key, first) { const c = hvC(client); if (!c.routes.some(r => r.key === key))","function hvRoute(client, key, first) { const c = hvC(client); if (!Object.values(hvState().c).some(x => (x.routes || []).some(r => r.key === key)))"],
 ["M-8 a personal record may move",L,"  if (R.personal) return {ok: false, reason: 'personal records never move between clients'};",""],
 ["M-8 one owner's consent is enough",L,"const missing = [A.owner, B.owner].filter(","const missing = [A.owner].filter("],
 ["M-8 invariant: moves unchecked",L,"if (!R || R.personal) bad.push('wall: ' + m.rec + ' moved from '","if (false) bad.push('wall: ' + m.rec + ' moved from '"],
 ["M-8 save not migrated",L,"  if (old.length) {","  if (false) {"],
 # ---- M-6: outcome timing from a line's own words ----
 ["M-6 Fennerby's door open on Monday",D,"return f.hvSigned ? undefined : f.hvCall ?","return true ? undefined : f.hvCall ?"],
 ["M-6 lines checked by their tags only",L,"for (const o of new Set((s.knows || []).concat(hvSigns(s.text))))","for (const o of new Set(s.knows || []))"],
 ["M-6 Rowena's first line knows the letter",S,"      return ['Rowena Arkwell, administrator.', []];","      return ['Rowena Arkwell, administrator. You’ll want my letter signed before anything else.', []];"],
 ["M-6 the mayor in the chamber all week",D,"pal: 'brennock', cond: G => !!G.f.hvPurchase && !G.f.hvCouncil},","pal: 'brennock'},"],
 # ---- M-3, M-4: DFIR ----
 ["M-3 the sign-in records not needed",TD,"needs: ['acc', 'con', 'sig'],","needs: ['acc', 'con'],"],
 ["M-3 the council told no sign-in at all",TD,"{label: 'By the sign-in records, none after Day 90 but tm-backup’s nightly job from FS-01. Beyond that, not known', good: true},","{label: 'By the town’s records, no sign-in by them after Day 90. Beyond that, not known', good: true},"],
 ["M-3 ruled out on a summary field",TD,"why: 'Not seen in the sign-in records (SIG, to 10:00): its last sign-in was Day 90 at 16:42.'","why: 'Ruled out by these records: its last sign-in was Day 90 at 16:42.'"],
 ["M-4 no rotation decision",T,"  hvDecide({id: 'rotate', client: HV_C1,","  if (false) hvDecide({id: 'rotate', client: HV_C1,"],
 ["M-4 tm-backup's password left to Friday",TD,"its password changed now and the job’s stored credential with it; then the job moves to a town account, and tm-backup is retired by Friday","Neve moves the job to a town account, and tm-backup is retired by Friday"],
 ["M-4 the tenant question dropped",TD,"what: 'Thackmoor’s accounts left enabled after Day 92; tm-backup’s password changed, the account retired by Friday; whose remote-support tool it is, not yet known.',","what: 'Thackmoor’s accounts left enabled after Day 92; tm-backup’s password changed, the account retired by Friday.',"],
 # ---- B-1, N-1 ----
 ["B-1 the categorical claim back",S,"and the rule on this card binds certain financial institutions, not a town; what any law requires of Fennerby is for the town’s attorney.","and no US rule binds it to any of this."],
 ["N-1 straight quote marks back",PD,"(for purposes of this part, “Qualified Individual”).”</p>","(for purposes of this part, \"Qualified Individual\").”</p>"],
]
json.dump(m,open('muts.json','w',encoding='utf-8'),indent=1,ensure_ascii=False)
bad=0
for n,f,a,b in m:
    c=open('/home/claude/uptime/'+f,encoding='utf-8').read().count(a)
    if c!=1: print('ANCHOR',c,n); bad+=1
print(len(m),'mutations', bad, 'bad anchors')
