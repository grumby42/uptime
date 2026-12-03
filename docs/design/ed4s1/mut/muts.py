import json
L='editions/heaving-line/ledger.js'; S='editions/heaving-line/story.js'; T='editions/heaving-line/town-story.js'
m=[
 ["hours: borrowing allowed (bucket check off)",L,"  if (bucket !== act.client) return {ok: false, reason: act.client","  if (false) return {ok: false, reason: act.client"],
 ["hours: no refusal before signature",L,"if (hvMin(act.at) < hvMin(c.effective)) return","if (false) return"],
 ["hours: over-hours not refused",L,"if (hvUsed(act.client, week) + act.h > c.bought + hvApproved(act.client, week) + 1e-9) return","if (false) return"],
 ["hours: approvals ignored in the cap",L,"if (hvUsed(act.client, week) + act.h > c.bought + hvApproved(act.client, week) + 1e-9)","if (hvUsed(act.client, week) + act.h > c.bought + 1e-9)"],
 ["hours: practice week not capped",L,"} else if (hvPracticeWeek(week).free - act.h < -1e-9) return","} else if (false) return"],
 ["hours: weeks start on Sunday",L,"const hvWeek = day => Math.floor((day - 1) / 7);","const hvWeek = day => Math.floor(day / 7);"],
 ["hours: bought hours not committed in practice week",L,".reduce((s, c) => s + c.bought + hvApproved(c.id, week), 0);",".reduce((s, c) => s + hvApproved(c.id, week), 0);"],
 ["approval: verbal approval accepted",L,"  if (!inWriting) return {ok: false, reason: 'not in writing'};",""],
 ["approval: anyone may approve",L,"  if (by !== hvActing(client, at[0])) return {ok: false, reason: by + ' does not direct the practice for ' + client};",""],
 ["approval: delegation ignores its day",L,"dl.client === client && dl.day === day ? dl.to","dl.client === client ? dl.to"],
 ["clauses: T1 window 4h",L,"window: {h: 2}}","window: {h: 4}}"],
 ["clauses: T2 counts weekends",L,"if ((d - 1) % 7 < 5) k++;","k++;"],
 ["clauses: T2 clock without writing",L,"(r.clause !== 'T2' || r.inWriting)","(true)"],
 ["clauses: anyone starts a clock",L,"const clock = r.from === by && r.clause","const clock = r.clause"],
 ["clauses: late answers counted met",L,"r.met = r.clock ? hvMin(at) <= hvMin(r.due) : null;","r.met = r.clock ? true : null;"],
 ["wall: other client's drill builds",L,"  if (D.client !== client) throw new Error(","  if (false) throw new Error("],
 ["wall: record outside store accepted",L,"    if (!R) throw new Error('wall: record '","    if (false) throw new Error('wall: record '"],
 ["wall: later-dated record accepted",L,"if (R.at && hvMin(R.at) > hvMin(D.at)) throw","if (false) throw"],
 ["letter: optional sound rows earn",L,"soundReq = req.filter(x => x.grade === 'sound');","soundReq = out.filter(x => x.grade === 'sound');"],
 ["letter: weak lines cost nothing",L,"- 10 * weak.length -","- 0 * weak.length -"],
 ["letter: omission costs like weak",L,"- 20 * omitted.length;","- 10 * omitted.length;"],
 ["letter: weak required row signed as written",L,"if (r.req) { if (!v || !v.good) corrected.push(r.id); rows.push({id: r.id, text: r.variants[hvLetterGood(r) - 1].label}); }","if (r.req) { if (!v || !v.good) corrected.push(r.id); rows.push({id: r.id, text: v ? v.label : ''}); }"],
 ["letter: weak optional rows kept",L,"    else if (v) struck.push(r.id);","    else if (v) rows.push({id: r.id, text: v.label});"],
 ["routing: retries count as first",L,"h.routes.push({key: key, first: !!first});","h.routes.push({key: key, first: true});"],
 ["invariant: borrowing not checked",L,"for (const e of L.entries) if (e.bucket !== e.client) bad.push(","for (const e of L.entries) if (false) bad.push("],
 ["invariant: over-hours not checked",L,"if (hvUsed(c.id, w) > c.bought + hvApproved(c.id, w) + 1e-9) bad.push(","if (false) bad.push("],
 ["invariant: approver not checked",L,"for (const a of L.approvals) if (a.by !== hvActing(a.client, a.at[0])) bad.push(","for (const a of L.approvals) if (false) bad.push("],
 ["invariant: practice may decide",L,"if (!d.decider || /practice|CISO|you\\b/i.test(d.decider) || /practice|CISO|you\\b/i.test(d.signedBy || '')) bad.push(","if (!d.decider) bad.push("],
 ["invariant: decision timing not checked",L,"if (hvMin(d.at) > hvMin(hvNow())) bad.push('decision '","if (false) bad.push('decision '"],
 ["invariant: appetite approver not checked",L,"h.appetite.approvedBy !== 'Fennerby’s town council') bad.push(","false) bad.push("],
 ["invariant: register owners not checked",L,"if (!o || !HV_CLIENTS.fennerby.people.includes(o) || o === 'Neve Callard' || !h.register.review[l.id]) bad.push(","if (!o) bad.push("],
 ["invariant: lines' timing not checked",L,"for (const o of s.knows || []) if (hvMin(HV_OUTCOMES[o]) > hvMin(s.at)) bad.push(","for (const o of s.knows || []) if (false) bad.push("],
 ["clock: council outcome at 18:00",L,"approved: [109, '18:40']}","approved: [109, '18:00']}"],
 ["clock: delegation outcome on Day 107 morning",L,"delegation: [107, '17:10']","delegation: [107, '09:00']"],
 ["plan: over budget accepted",S,"    if (hrs > HV_PLAN_BUDGET) {","    if (false) {"],
 ["plan: out-of-scope items approved",S,"!!(sel[it.id] && !it.out) || !!it.need","!!sel[it.id] || !!it.need"],
 ["council: resolution recorded as the Board",T,"h.appetite.approvedBy = 'Fennerby’s town council';","h.appetite.approvedBy = 'The Compact Board';"],
 ["council: practice signs the appetite",T,"decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [109, '18:40']","decider: 'Fennerby’s town council', signedBy: 'the practice', at: [109, '18:40']"],
 ["summary: series not marked",T,"Series.markEdition('heaving-line', {client1: true});",""],
]
json.dump(m,open('muts.json','w',encoding='utf-8'),indent=1,ensure_ascii=False)
for n,f,a,b in m:
    c=open('/home/claude/uptime/'+f,encoding='utf-8').read().count(a)
    if c!=1: print('ANCHOR',c,n)
print(len(m))
