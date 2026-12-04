# Lighterage slice 2: the mutation set. Each new rule of slice 2 broken on purpose (the walls and their invariant, breaches and
# notices, consents and moves in both files, personal records, the co-op's clauses, cap and committed week, the two clocks,
# board-only overage, decider routing, the conflict prompt as sent, the night call, Fennerby's requirement, the recalled Town
# Hall strings, F1, outcome timing and the walls on every line, the scorecard), each run against tests/lighterage.js in a
# copy of the repo (run.py).
import json
L='editions/lighterage/ledger.js'; S='editions/lighterage/story.js'; T='editions/lighterage/town-story.js'; D='editions/lighterage/data.js'
TD='editions/lighterage/town-data.js'; CD='editions/lighterage/coop-data.js'; CS='editions/lighterage/coop-story.js'
m=[
 # ---- the walls and their invariant ----
 ["walls: names never detected",L,"if (!C || !C.names) return [];","if (true) return [];"],
 ["walls: facts never counted as a leak",L,"facts = (item.facts || []).filter(f => f.client === id);","facts = [];"],
 ["walls: a leak sent is not recorded as a breach",L,"  if (!o.noBreachCheck) for (const L of hvLeaksOf(item, to)) hvBreach(L.client, item, L);",""],
 ["walls: a breach not filed in the affected client's file",L,"  hvC(client).file.push({type: 'breach', id: b.id, at: item.at.slice(), told: b.told});",""],
 ["walls: the affected owner not told",L,"  hvSend(client, notice, item.at, {what: 'breach notice', noBreachCheck: true});",""],
 ["walls: the notice names the other client",L,"' the practice’s note to another client carried '","' the practice’s note to ' + HV_CLIENTS[item.to].name + ' carried '"],
 ["walls: the breach notice costs no practice time",L,"  hvLog({client: 'practice', h: 0.25, what: 'A confidentiality breach notice to '","  0 && hvLog({client: 'practice', h: 0.25, what: 'A confidentiality breach notice to '"],
 ["invariant: an unrecorded leak passes",L,"if (!(h.breaches || []).some(b => b.sent === it.id && b.client === L.client)) bad.push('wall: ' + it.id","if (false) bad.push('wall: ' + it.id"],
 ["invariant: a personal record sent passes",L,"if (f.client !== it.to && R && R.personal) bad.push(","if (false) bad.push("],
 ["invariant: a breach unfiled passes",L,"if (!(h.c[b.client] && h.c[b.client].file.some(e => e.type === 'breach' && e.id === b.id))) bad.push(","if (false) bad.push("],
 ["invariant: an owner not told passes",L,"/^Notice from the practice/.test(s.text) && hvMin(s.at) === hvMin(b.at))) bad.push(","/^Notice from the practice/.test(s.text) && hvMin(s.at) === hvMin(b.at)) && false) bad.push("],
 ["invariant: consents checked in one file only",L,"for (const c of k.clients) if (!(h.c[c] && h.c[c].file.some(e => e.type === 'consent'","for (const c of k.clients.slice(0, 1)) if (!(h.c[c] && h.c[c].file.some(e => e.type === 'consent'"],
 ["invariant: a client's person may speak another's names",L,"if (id !== own && hvNamesIn(s.text, id).length) bad.push('wall: ' + s.who","if (false) bad.push('wall: ' + s.who"],
 ["invariant: moves not checked in both files",L,"    if (!(h.c[m.from] && h.c[m.from].file.some(e => e.type === 'move'","    if (false) if (!(h.c[m.from] && h.c[m.from].file.some(e => e.type === 'move'"],
 ["invariant: a move checked in the receiving file only",L,"    if (!(h.c[m.from] && h.c[m.from].file.some(e => e.type === 'move'","    if (false && !(h.c[m.from] && h.c[m.from].file.some(e => e.type === 'move'"],
 # ---- consents and moves ----
 ["consents: a phoned consent accepted",L,"  if (!inWriting) return {ok: false, reason: 'not in writing'};\n  k.by[client]","  k.by[client]"],
 ["consents: recorded in the giver's file only",L,"  for (const c of k.clients) hvC(c).file.push({type: 'consent', id: id,","  for (const c of [client]) hvC(c).file.push({type: 'consent', id: id,"],
 ["moves: recorded in the source's file only",L,"  hvC(m.to).file.push({type: 'move', rec: m.rec, of: 'other', at: m.at.slice()});",""],
 ["moves: a move covers names too",L,"if (names.length || !facts.length) return false;","if (names.length) return true; if (!facts.length) return false;"],
 # ---- the co-op's engagement terms ----
 ["co-op: T1 is 2 hours",L,"clauses: {T1: {h: 1}, T2: {wd: 3}},","clauses: {T1: {h: 2}, T2: {wd: 3}},"],
 ["co-op: T2 is 2 working days",L,"clauses: {T1: {h: 1}, T2: {wd: 3}},","clauses: {T1: {h: 1}, T2: {wd: 2}},"],
 ["clocks: every client on Fennerby's clauses",L,"function hvWindow(clause, client) { const C = client && HV_CLIENTS[client];","function hvWindow(clause, client) { const C = null;"],
 ["co-op: its general manager may approve hours",L,"    capBy: 'the co-op’s board', bought: 6,","    capBy: 'Ottilie Grisdale', bought: 6,"],
 ["co-op: 8 hours bought",L,"    capBy: 'the co-op’s board', bought: 6,","    capBy: 'the co-op’s board', bought: 8,"],
 ["co-op: no reserve for the incident line",L,"['papers', 0.25], ['incident', 0.25], ['board', 1]]}}","['papers', 0.25], ['board', 1]]}}"],
 ["co-op: the chief operator may own a risk",L,"    notOwner: ['Emrys Hollin'],","    notOwner: [],"],
 # ---- decider routing ----
 ["routing: the chief operator may decide",L,"    if (c && (c.notOwner || []).some(n => n === d.decider || n === d.signedBy)) bad.push(","    if (false) bad.push("],
 ["routing: above the appetite, anyone may decide",L,"    if (c && d.above && d.decider !== c.body) bad.push(","    if (false) bad.push("],
 ["routing: the gap decided by the general manager",CS,"  hvDecide({id: 'gap', client: HV_C2, above: true, what: 'Above its appetite, until Day 130: vendor sessions on demand by hand, under a ticket, the operators told, to EWS-01 only, without MFA or recording; accepted, and minuted with its acceptance', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe',","  hvDecide({id: 'gap', client: HV_C2, above: true, what: 'Above its appetite, until Day 130: vendor sessions on demand by hand, under a ticket, the operators told, to EWS-01 only, without MFA or recording; accepted, and minuted with its acceptance', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale',"],
 # ---- the conflict, the consents, the board and the night, as sent ----
 ["conflict: a wrong first reply never sent",CS,"    cpSendChosen(HV_C2, o, [114, sent ? '14:35' : '14:30'], 'REQC1 reply'); sent++;","    if (o.good) cpSendChosen(HV_C2, o, [114, sent ? '14:35' : '14:30'], 'REQC1 reply'); sent++;"],
 ["conflict: the reply carries no record",CS,"function cpSendChosen(to, o, at, what) { return hvSend(to, o.label, at, {facts: o.facts || [], what: what}); }","function cpSendChosen(to, o, at, what) { return hvSend(to, o.label, at, {facts: [], what: what}); }"],
 ["consent: the request to Rowena never sent",CS,"    if (o.k !== 'skip') { hvSend(HV_C1, o.label,","    if (o.k !== 'skip' && o.good) { hvSend(HV_C1, o.label,"],
 ["consent: Rowena's consent never given",CS,"  hvConsentGive('CQ', HV_C1, [115, '09:30'], true);",""],
 ["consent: Ottilie's consent never given",CS,"  hvConsentGive('CQ', HV_C2, [114, '14:40'], true);",""],
 ["board: answers not said to the board",CS,"      if (pick === null) { pick = i; cpSendChosen(HV_C2,","      if (pick === null) { pick = i; 0 && cpSendChosen(HV_C2,"],
 ["night: the call back always on time",CS,"  const at = first === 'morning' ? [116, '08:00'] : [115, '23:20'];","  const at = [115, '23:20'];"],
 ["night: the incident call starts no clock",CS,"  hvRequest({id: 'CALLC2', client: HV_C2, from: 'Emrys Hollin', clause: 'T1',","  hvRequest({id: 'CALLC2', client: HV_C2, from: 'Emrys Hollin', clause: 'T3',"],
 # ---- Fennerby's week ----
 ["requirement: held, it still goes at 17:00 on Monday",CS,"  c.req2 = {firstWhen: firstWhen, firstWhat: firstWhat, when: when,","  when = 'now'; c.req2 = {firstWhen: firstWhen, firstWhat: firstWhat, when: when,"],
 ["requirement: the quotes cost nothing",CS,"    if (k === 'quotes' && !wasted) { wasted = true; hvLog(","    if (k === 'quotes' && !wasted) { wasted = true; 0 && hvLog("],
 ["requirement: decided in this slice by the practice",CS,"  await hvRouteAsk(HV_C1, 'requirement', HVF_REQ_ROUTE, 'Rowena Arkwell');","  await hvRouteAsk(HV_C1, 'requirement', HVF_REQ_ROUTE, 'Rowena Arkwell'); hvDecide({id: 'requirement', client: HV_C1, what: 'x', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [113, '17:00']});"],
 # ---- the recall, F1, the observation ----
 ["recall: one quotation not exact",CD,"the session recorded, the box switched off when the window ends","the session recorded, the gateway switched off when the window ends"],
 ["recall: the card leaves one out",CD,"  HVC_RECALL.map(r =>","  HVC_RECALL.slice(1).map(r =>"],
 ["F1: resolved in slice 2",TD,"whose remote-support tool it is, not yet known.'","the remote-support tool is Thackmoor’s tenant.'"],
 ["observation: not kept in the co-op's file",CS,"  c.file.push({type: 'observation', id: 'maint2', at: [114, '11:50']});",""],
 # ---- doors, timing, lines ----
 ["door: the co-op open before its letter is signed",D,"return f.cpSigned ? undefined : f.cpCall ?","return true ? undefined : f.cpCall ?"],
 ["timing: the gateway's outcome later than Ottilie's decision",L,"gatewayOff: [114, '11:40']","gatewayOff: [114, '11:45']"],
 ["timing: Ottilie's Tuesday line before her decision",CS,"      if (f.cpDrillA) return ['The gateway’s off between approved windows, my decision.","      if (f.cpAppetite) return ['The gateway’s off between approved windows, my decision."],
 ["timing: Rowena's consent known before 09:30",S,"      if (f.cpDrillC) return ['I consented in writing:","      if (f.cpConflict) return ['I consented in writing:"],
 ["walls: Rowena names the co-op",S,"I consented in writing: another client of yours, unnamed,","I consented in writing: the Tarnwick co-op,"],
 ["walls: Emrys names Fennerby's contractor",CS,"Emrys Hollin, chief operator. The gateway’s on, as it always has been.","Emrys Hollin, chief operator. The gateway’s on, as Thackmoor’s was."],
 # ---- the scorecard ----
 ["scorecard: confidentiality breaches fixed at 0",S,"  o[p + 'Conf'] = on ? hvConfBreaches(client) : null;","  o[p + 'Conf'] = on ? 0 : null;"],
 ["scorecard: the co-op's response-time breaches fixed",S,"  o[p + 'Breaches'] = on ? hvBreaches(client) : null;","  o[p + 'Breaches'] = on ? (client === 'tarnwick' ? 0 : hvBreaches(client)) : null;"],
 ["scorecard: register counts owners only",S,"c.register.first.length >= 4 ? hvFirstPct(c.register.first) : null;","c.register.first.length >= 4 ? hvFirstPct(c.register.first.slice(0, 3)) : null;"],
]
json.dump(m, open(__import__('os').path.dirname(__import__('os').path.abspath(__file__)) + '/muts.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(m))
