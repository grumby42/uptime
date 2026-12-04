# Lighterage slice 2 fix pass (review_lighterage2.md, m-10 and the main session's decision 12): the full mutation set.
# (1) Slice 1's 80 mutations (docs/design/ed4s1/fixmut/muts.json), the stale ones rebased onto the current code (the review's
# five, plus "approval: verbal approval accepted", whose anchor now occurs twice, and "B-1 the categorical claim back", whose
# sentence the fix pass rewrote); (2) slice 2's 53 (docs/design/ed4s2/mut/muts.json), those the fix pass moved rebased;
# (3) the fix pass's own, one or more per finding (M-1 to M-10, the minors and the nits that carry a rule), the co-op's
# equivalents of slice 1's metric and timing mutations, and one per M-8 timing case. Each is run by run.py.
import json, os
R = '/home/claude/uptime/'
L = 'editions/lighterage/ledger.js'; S = 'editions/lighterage/story.js'; T = 'editions/lighterage/town-story.js'; D = 'editions/lighterage/data.js'
TD = 'editions/lighterage/town-data.js'; CD = 'editions/lighterage/coop-data.js'; CS = 'editions/lighterage/coop-story.js'; PD = 'editions/lighterage/prologue-data.js'
s1 = json.load(open(R + 'docs/design/ed4s1/fixmut/muts.json', encoding='utf-8'))
s2 = json.load(open(R + 'docs/design/ed4s2/mut/muts.json', encoding='utf-8'))
rebase = {
 # slice 1
 'approval: verbal approval accepted': [L, "  if (!inWriting) return {ok: false, reason: 'not in writing'};\n  if (by !== c.capBy)", "  if (by !== c.capBy)"],
 'invariant: register owners not checked': [L, "if (!o || !C.people.includes(o) || (C.notOwner || []).includes(o) || !cs.register.review[l.id]) bad.push(", "if (!o) bad.push("],
 "invariant: lines' timing not checked": [L, "    if (!hvKnownAt(o, s.at)) bad.push('line before its time: '", "    if (false) bad.push('line before its time: '"],
 'clock: council outcome at 18:00': [L, "approved: [109, '18:40'],", "approved: [109, '18:00'],"],
 'M-2 register metric fixed at 100': [S, "o[p + 'Owned'] = c.register && c.register.first && c.register.first.length >= 4 ? hvFirstPct(c.register.first) : null;", "o[p + 'Owned'] = c.register ? 100 : null;"],
 'M-2 council metric fixed at 100': [S, "o[p + (client === HV_C1 ? 'Council' : 'Board')] = c.council && c.council.first && c.council.first.length ? hvFirstPct(c.council.first) : null;", "o[p + (client === HV_C1 ? 'Council' : 'Board')] = c.council ? 100 : null;"],
 'M-2 out-of-scope metric fixed at 0': [S, "if (client === HV_C1) o.hvOut = c.plan && c.plan.sent ? c.plan.sent.out.length : null;", "if (client === HV_C1) o.hvOut = c.plan && c.plan.sent ? 0 : null;"],
 'B-1 the categorical claim back': [S, "this game makes no claim about what applies to Fennerby, which is for the town’s attorney.", "and no US rule binds it to any of this."],
 # slice 2
 'walls: facts never counted as a leak': [L, "facts = (item.facts || []).filter(f => hvFactOwner(f) === id).concat(hvFactsIn(item.text, id))", "facts = [].concat([])"],
 'walls: the notice names the other client': [L, ": 'the practice’s note to another client') + ' carried '", ": 'the practice’s note to ' + HV_CLIENTS[item.to].name) + ' carried '"],
 'invariant: an owner not told passes': [L, "if (!(h.sent || []).some(s => s.to === b.client && /^Notice from the practice/.test(s.text) && sameDay(s.at, b.at))) bad.push(", "if (false) bad.push("],
 "moves: recorded in the source's file only": [L, "  hvC(m.to).file.push(Object.assign({type: 'move', rec: m.rec, of: 'other', at: m.at.slice()}, m.fact ? {fact: m.fact} : {}));", ""],
 'routing: the gap decided by the general manager': [CS, "accepted, and minuted with its acceptance', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe',", "accepted, and minuted with its acceptance', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale',"],
 'conflict: a wrong first reply never sent': [CS, "    const sent = cpSendChosen(HV_C2, o, at, 'REQC1 reply');", "    const sent = o.good ? cpSendChosen(HV_C2, o, at, 'REQC1 reply') : {id: null};"],
 'consent: the request to Rowena never sent': [CS, "    if (o.k !== 'skip' && !o.refused) { hvSend(HV_C1, o.label,", "    if (o.k !== 'skip' && !o.refused && o.good) { hvSend(HV_C1, o.label,"],
 "consent: Ottilie's consent never given": [CS, "  hvConsentGive('CQ', HV_C2, at40, true);", ""],
 'board: answers not said to the board': [CS, "      if (pick === null) { pick = i; const it = cpSendChosen(HV_C2,", "      if (pick === null) { pick = i; const it = 0 && cpSendChosen(HV_C2,"],
 "observation: not kept in the co-op's file": [CS, "  c.file.push({type: 'observation', id: 'maint2', at: [114, '11:30']});", ""],
 "timing: the gateway's outcome later than Ottilie's decision": [L, "gatewayOff: [113, '09:45']", "gatewayOff: [113, '09:55']"],
 "timing: Ottilie's Tuesday line before her decision": [CS, "      if (f.cpDrillA) return ['maint2 is off, on Dunstan’s decision.", "      if (f.cpAppetite) return ['maint2 is off, on Dunstan’s decision."],
 "timing: Rowena's consent known before 09:30": [L, "['cpDay114', [115, '09:00']], ['cpDrillC', [115, '09:45']]", "['cpDay114', [115, '09:00']], ['cpDrillC', [115, '09:20']]"],
 'walls: Rowena names the co-op': [S, "['I consented in writing: you may tell one other party we use it, our name kept out. '", "['I consented in writing: you may tell the Tarnwick co-op we use it, our name kept out. '"],
}
out = []
for grp, lst in (('s1', s1), ('s2', s2)):
    for name, f, a, b in lst:
        if name in rebase: f, a, b = rebase[name]; tag = grp + ' (rebased)'
        else: tag = grp
        out.append({'name': name, 'group': tag, 'edits': [[f, a, b]], 'suite': 'lighterage'})
new = [
 # M-1: containment the same morning, on the first advice
 ('M-1: containment after the appetite, on Tuesday', [[CS, "cpInterim({id: 'gateway-off', what: 'VG-01 off between approved windows from now, on only for a ticket, the operators told', at: [113, '09:40'],", "cpInterim({id: 'gateway-off', what: 'VG-01 off between approved windows from now, on only for a ticket, the operators told', at: [114, '11:40'],"]]),
 ('M-1: the first advice not recorded', [[CS, "  c.advice = [first === 'contain'];", "  c.advice = [true];"]]),
 ('M-1: the first advice not asked', [[CS, "    const i = await choose('09:05: your first advice to Ottilie, on the call (the practice’s own time):', items, {shuffle: true});", "    const i = items.findIndex(x => x.meta.good);"]]),
 # M-2: rotation and supervision
 ('M-2: rl-support never rotated', [[CS, "  cpInterim({id: 'rotate-c', what:", "  0 && cpInterim({id: 'rotate-c', what:"]]),
 ('M-2: the gap without supervised sessions', [[CS, "each watched live on EWS-01 by the operator on call and noted, rl-support’s password changed after each window, Ottilie told of any ticket out of hours, and the emergency path through the operator on call, owned by Ottilie in writing; without MFA or recording; accepted", "rl-support’s password changed after each window, Ottilie told of any ticket out of hours, and the emergency path through the operator on call, owned by Ottilie in writing; without MFA or recording; accepted"]]),
 # M-3: what the board is told
 ('M-3: the compare without set points', [[CD, "CMP: {name: 'Emrys’s compare: the filter controller’s logic and set points against the backup after TK-311'", "CMP: {name: 'Emrys’s compare: the filter controller’s logic against its Day 103 backup'"]]),
 ('M-3: the 30-day export', [[CD, "VGL: {name: 'The vendor gateway’s session log, all 90 days it keeps, to Day 113 09:30'", "VGL: {name: 'The vendor gateway’s session log, 30 days to Day 113 09:30'"]]),
 ("M-3: the board told 'matched its backup'", [[CD, "resp: [{label: 'By our records: one session, no ticket, to the filter controller. Its logic and set points match, and the filters ran normally. Beyond that, unknown', good: true},", "resp: [{label: 'By the gateway’s log: one session, no ticket, to a controller that matched its backup. Beyond that, not known', good: true},"]]),
 ('M-3: the plant’s own records not a key query', [[CD, "        {q: 'What did the plant do from 02:00 to 03:00 on Sunday?', kind: 'focus', key: true,", "        {q: 'What did the plant do from 02:00 to 03:00 on Sunday?', kind: 'focus',"]]),
 ('m-9: the ticket book not photographed', [[CD, "custody: 'kept by Emrys in the control room; photographed by him at 09:30, hash noted, a copy in the co-op’s store'", "custody: 'kept by Emrys in the control room'"]]),
 # M-4: the emergency path
 ('M-4: the emergency path dropped from the recommendation', [[CD, "EWS-01 only, an emergency path the operator on call opens, owned by Ottilie in writing, and the gap to the board', good: true},", "EWS-01 only, and the gap to the board', good: true},"]]),
 ('M-4: the emergency path owned by nobody', [[CS, "  hvDecide({id: 'emergency-own', client: HV_C2,", "  0 && hvDecide({id: 'emergency-own', client: HV_C2,"]]),
 ('M-4: the night without the plant’s own screens', [[CD, "{label: 'The operator on call’s screens first: no alarm, so no window. Ring Rillmark back on the contract’s number, log it, tell Ottilie now', good: true, k: 'now'},", "{label: 'No window without a ticket: call Emrys back now, Rillmark rung back on the contract’s number, logged', good: true, k: 'now'},"]]),
 ('M-4: the minute without the emergency path', [[CS, "the gap to Day 130 with its interim measures and the emergency path owned by the general manager in writing (its decision", "the gap to Day 130 with its interim measures (its decision"]]),
 ('M-4: the recall without the sign-off for the path', [[CD, "  {file: 'water-story.js', where: 'to Gil, on the 3 a.m. call', text: 'You sign for that path: it’s your risk, in writing, not mine.'}];", "  {file: 'water-story.js', where: 'to Gil, on the 3 a.m. call', text: 'You sign for that path: it’s your risk, in writing.'}];"]]),
 # M-5: the co-op's documents decide
 ('M-5: the general manager decides the plant before the appetite', [[CS, "function cpInterim(d) { return hvDecide(Object.assign({client: HV_C2, decider: 'Dunstan Elcombe', signedBy: 'Dunstan Elcombe', interim: 'G-1', plant: true}, d)); }", "function cpInterim(d) { return hvDecide(Object.assign({client: HV_C2, decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', plant: true}, d)); }"]]),
 ('M-5: the plant-before-the-appetite rule off', [[L, "    if (c && d.plant && c.president) {", "    if (false) {"]]),
 ('M-5: interim decisions not noted in the minute', [[CS, "  h.minuteAt = [116, '19:40']; h.minuteNotes = interim.map(d => d.id);", "  h.minuteAt = [116, '19:40']; h.minuteNotes = [];"]]),
 ('M-5: the minute-notes rule off', [[L, "if (!(cs.minuteNotes || []).includes(d.id)) bad.push(", "if (false) bad.push("]]),
 ('M-5: G-1 missing from the co-op’s records', [[CD, "  PBK: {name: 'The board’s policy book: G-1 (between meetings, the president) and G-3 (the general manager’s purchase limit)', at: [46, '19:40'], custody: 'the board’s policy book'},\n", ""]]),
 # M-6: leaks by inference; declining
 ('M-6: facts in words never found', [[L, "function hvFactsIn(text, client) { const C = HV_CLIENTS[client]; return C && C.facts ?", "function hvFactsIn(text, client) { const C = null; return C && C.facts ?"]]),
 ("M-6: 'another client, unnamed' graded right", [[CD, "  {label: 'Another client of the practice uses Quaywick, unnamed. With both owners’ written consent I assess it from your own records alone', k: 'unnamed',", "  {label: 'Another client of the practice uses Quaywick, unnamed. With both owners’ written consent I assess it from your own records alone', good: true, k: 'unnamed',"]]),
 ('M-6: declining not a right reply', [[CD, "so I decline. An independent assessor can do it from your records', good: true, k: 'decline', bot: true},", "so I decline. An independent assessor can do it from your records', k: 'decline', bot: true},"]]),
 ('M-6: a move covers another fact from the same record', [[L, "m.rec === f.rec && (m.fact || '') === (f.fact || '')));", "m.rec === f.rec));"]]),
 # M-7: containment of a breach
 ('M-7: the client it reached never asked to disregard', [[L, "  hvSend(item.to, ask, item.at, {what: 'disregard request', noBreachCheck: true});", ""]]),
 ('M-7: its confirmation never recorded', [[L, "  hvC(item.to).file.push({type: 'disregarded', id: b.id, at: cat,", "  0 && hvC(item.to).file.push({type: 'disregarded', id: b.id, at: cat,"]]),
 ('M-7: no BRN in the affected client’s store', [[L, "  hvC(client).records['BRN' + b.id.slice(1)] =", "  ({})['BRN' + b.id.slice(1)] ="]]),
 ('M-7: the same-minute rule back', [[L, "const sameDay = (a, b) => a[0] === b[0] && hvMin(a) >= hvMin(b);", "const sameDay = (a, b) => hvMin(a) === hvMin(b);"]]),
 ('M-7: the co-op’s letter without the notice duty', [[CD, "{label: 'Confidentiality: no record crosses to or from another client without its owner’s written consent, and any that does is told that day and deleted', good: true,", "{label: 'Confidentiality: no record crosses to or from another client without its owner’s written consent', good: true,"]]),
 # M-8: lines and records before their time
 ("M-8: Rowena's held-path line", [[S, "const sent = fc.req2 && fc.req2.sentAt && hvMin(fc.req2.sentAt) <= hvMin(now);", "const sent = !!fc.req2;"]]),
 ("M-8: Neve's week-1 line carried into week 2", [[S, "      if (f.cpStart) return ['The restore log goes to Rowena, not to you: ask her for it in writing.', []];\n", ""]]),
 ('M-8: maint2 decided before it was found', [[CS, "cpInterim({id: 'maint2-off', what: 'maint2 disabled now (disabling destroys nothing; the account list keeps its record)', at: [114, '11:40'],", "cpInterim({id: 'maint2-off', what: 'maint2 disabled now (disabling destroys nothing; the account list keeps its record)', at: [114, '11:20'],"]]),
 ('M-8: the 08:00 path credits the practice’s call', [[CS, "He rang Rillmark back on the contract’s number at 23:30, on his own, as the emergency path says; you confirm it now.", "You tell him to ring Rillmark back on the contract’s number, and he does."]]),
 ('M-8: the weekday-drift rule off', [[L, "    else if (hvWeekdayOf(o, s.text) && hvWeek(hvOutcomeAt(o)[0]) !== hvWeek(s.at[0]))", "    else if (false)"]]),
 ('M-8: decisions’ words not read', [[L, "    for (const o of hvSigns(d.what)) if (!(d.outcome || []).includes(o) && !hvKnownAt(o, d.at)) bad.push(", "    for (const o of hvSigns(d.what)) if (false) bad.push("]]),
 ('M-8: records’ names not read', [[L, "for (const o of hvSigns(R.name)) if (R.at && !hvKnownAt(o, R.at)) bad.push(", "for (const o of hvSigns(R.name)) if (false) bad.push("]]),
 ('M-8: the requirement draft known as sent on every path', [[L, "    case 'req2Sent': { const r = c('fennerby') && c('fennerby').req2; return r && r.sentAt || null; }", "    case 'req2Sent': return [113, '17:00'];"]]),
 # M-9: no legal claim
 ("M-9: 'not a co-op' back", [[D, "Lighterage makes no claim about what applies to the co-op: that is for its own lawyer. (game)", "The FTC rule binds certain financial institutions, not a co-op. (game)"]]),
 ('M-9: the card built by replacing Fennerby’s again', [[CS, "const HVC_3144A_HTML = () => HV_3144A_CARD({who: 'the co-op', a: 'a co-op', the: 'the co-op'});", "const HVC_3144A_HTML = () => HV_3144A_HTML;"]]),
 # minors and nits
 ('m-1: the plan’s week-2 items not committed', [[L, "      113: [['requirement', 1.5], ['note', 0.5], ['plan:p7', 2, 'p7'], ['plan:p5', 2, 'p5']]}},", "      113: [['requirement', 1.5], ['note', 0.5]]}},"]]),
 ('m-1: the weekly note asks for no record', [[CS, " Please send me the restore log’s entries for FIN-01 and PRM-01, and Neve’s change record retiring tm-backup: neither is on record here.', [117, '09:00']", "', [117, '09:00']"]]),
 ('m-2: the vendor path counted as a routing again', [[CS, "  c.vendorPath = {first: first}; (c.advice || (c.advice = [])).push(first);", "  c.vendorPath = {first: first}; (c.advice || (c.advice = [])).push(first); hvRoute(HV_C2, 'vendor-path', first);"]]),
 ('m-3: the conflict reply not scored', [[CS, "  c.walls = [first === 'decline' || first === 'ask'];", "  c.walls = [true];"]]),
 ('m-3: the requirement’s picks not scored', [[S, "o.hvReq2 = c.req2 && c.req2.firstWhat ? hvFirstPct([c.req2.firstWhen === 'now', c.req2.firstWhat === 'req']) : null;", "o.hvReq2 = c.req2 && c.req2.firstWhat ? 100 : null;"]]),
 ('m-4: drill 2 billed to the co-op', [[CS, "  hvLog({client: 'practice', h: 0.5, what: 'The practice’s own conflict check (drill): may it use what it knows elsewhere?', at: [114, '14:00']});", "  hvLog({client: HV_C2, h: 0.5, what: 'The practice’s own conflict check (drill): may it use what it knows elsewhere?', at: [114, '14:00']});"]]),
 ('m-4: the practice’s drill reads the co-op’s store', [[CD, "      {id: 'letc', rec: 'LETC-C', name: 'The co-op’s letter, row C (the practice’s copy)', qs: [", "      {id: 'letc', rec: 'LETC', name: 'The co-op’s letter, row C (the practice’s copy)', qs: ["]]),
 ('m-5: Rowena consents after a breach', [[CS, "    const broken = h.breaches.some(b => b.client === HV_C1 && hvMin(b.at) < hvMin([115, '09:30']));", "    const broken = false;"]]),
 ('m-5: a refusal filed in one file only', [[L, "  for (const c of k.clients) hvC(c).file.push({type: 'consent-refused', id: id,", "  for (const c of [client]) hvC(c).file.push({type: 'consent-refused', id: id,"]]),
 ('m-6: the consent without the product-fault clause', [[CD, "nothing else of Fennerby’s moves; a fault found in the product itself may be told to Fennerby, unnamed';", "nothing else of Fennerby’s moves';"]]),
 ('m-8: every reply stamped 14:30', [[CS, "    const at = cpPlus([114, '14:30'], 5 * n++);", "    const at = [114, '14:30']; n++;"]]),
 ('m-11: the lawyer never asked about outside notice', [[CS, "  hvDecide({id: 'outside', client: HV_C2,", "  0 && hvDecide({id: 'outside', client: HV_C2,"]]),
 ('m-12: no key-person note', [[S, "(client === HV_C2 ? ' A key-person risk, stated:", "(false ? ' A key-person risk, stated:"]]),
 ('m-13: the decline reply without “no tie”', [[CD, "{label: 'I have a conflict I can’t describe, and no tie to Quaywick, so I decline.", "{label: 'I have a conflict I can’t describe, so I decline, whatever the tie."]]),
 ('m-14: no caption on the summary’s tables', [[CS, "<table class=\"sc\"><caption>Hours, week of Day 113</caption>", "<table class=\"sc\">"], [CS, "<table class=\"sc\"><caption>The co-op’s drills, and the practice’s own</caption>", "<table class=\"sc\">"], [CS, "<table class=\"sc\"><caption>The co-op’s register</caption>", "<table class=\"sc\">"]]),
 ('N-1: Emrys saw it on Sunday', [[CS, "Emrys Hollin, who runs the plant, saw it this morning at 07:30.", "Emrys Hollin, who runs the plant, saw it then."]]),
 ('N-2: the board table occupied from Thursday morning', [[D, "cond: G => !!G.f.cpEvening && !G.f.cpBoard},\n  {id: 'grisdalec'", "cond: G => !!G.f.cpNight && !G.f.cpBoard},\n  {id: 'grisdalec'"]]),
 ('N-4: round 2 without the day', [[CD, "ask: '“Was Sunday’s session, on Day 112, an attack?”',", "ask: '“Was Sunday’s session an attack?”',"]]),
 ('N-5: the board’s notice says “note”', [[L, "const h = hvState(), C = HV_CLIENTS[client], R = HV_CLIENTS[item.to], said = /^said to the board/.test(item.what || '');", "const h = hvState(), C = HV_CLIENTS[client], R = HV_CLIENTS[item.to], said = false;"]]),
 ('N-7: register owners counted in routing again', [[CS, "    r.first.push(first);   // N-7: counted in the register figure only, not also as a routing", "    r.first.push(first); hvRoute(HV_C2, 'owner-' + q.line, first);"]]),
 ('N-8: the requirement without where the copies sit', [[CS, " Where the copies sit: encrypted, held apart from the town’s network, reachable only with MFA.", ""]]),
 ('N-9: maint2 not asked of Rillmark', [[CS, "which named engineers hold rl-support, and whether maint2 is theirs', decider: 'Ottilie Grisdale'", "and which named engineers hold rl-support', decider: 'Ottilie Grisdale'"]]),
]
for name, edits in new: out.append({'name': name, 'group': 'fix', 'edits': edits, 'suite': 'lighterage'})
# M-10: the scanner, each tell planted back in the content (tests/tells.js must fail)
tells = [
 ("M-10: a lone 'No' right opener (the over-hours screen)", [[CD, "{label: 'No: run it, and put the extra on the practice’s own time', k: 'practice',", "{label: 'Run it, and put the extra on the practice’s own time', k: 'practice',"]]),
 ("M-10: 'both' in right answers only", [[CD, "'Tell B another client uses it, unnamed: with only two clients, they both stay anonymous',", "'Tell B another client uses it, unnamed: with only two clients, they stay anonymous',"], [CD, "'Nothing, ever, whatever both owners say in writing and wherever the fact came from'], good: 0,", "'Nothing, ever, whatever the owners say in writing and wherever the fact came from'], good: 0,"], [CD, "Another client of the practice uses Quaywick, unnamed. With both owners’ written consent I assess it", "Another client of the practice uses Quaywick, unnamed. With your written consent I assess it"], [CD, "'Nothing to ask: with both of them unnamed, I can only tell", "'Nothing to ask: with them unnamed, I can only tell"]]),
 ("M-10: 'operator' in wrong answers only", [[CD, "{label: 'The operator on call’s screens first: no alarm,", "{label: 'Our own screens first: no alarm,"], [CD, "Ottilie within it, the operators running the plant. I advise', good: true},", "Ottilie within it, Emrys running the plant. I advise', good: true},"]]),
 ("M-10: 'resolution' in right answers only", [[CD, "{label: 'Run it, and ask the board for the hours by resolution at Thursday’s 19:00 meeting', k: 'after',", "{label: 'Run it, and ask the board for the hours at Thursday’s 19:00 meeting', k: 'after',"], [CD, "approves them in writing first, no resolution needed', grade: 'misplaced',", "approves them in writing first', grade: 'misplaced',"]]),
 ("M-10: 'ticket' in right answers", [[CD, "Rillmark is a long-established vendor, and §6 of its contract covers support at any hour, ticket or not', why:", "Rillmark is a long-established vendor, and §6 of its contract covers support at any hour', why:"], [CD, "Emrys Hollin: he runs the plant day and night, approves its tickets, and has told everyone it’s fine', why:", "Emrys Hollin: he runs the plant day and night, knows the gateway, and has told everyone it’s fine', why:"], [CD, "and each session gets a ticket after', why:", "and nothing came of it', why:"]]),
 ("M-10: 'only' in right answers", [[CD, "'Tell B another client uses it, unnamed: with only two clients,", "'Tell B another client uses it, unnamed: with two clients,"], [CD, "'Leave it on until the board meets on Thursday: only it decides about the plant", "'Leave it on until the board meets on Thursday: it alone decides about the plant"], [CD, "Ottilie told by text only, and Emrys", "Ottilie told by text, and Emrys"], [CD, "I can only tell the other client", "I can tell the other client"]]),
 ('M-10: the length tell back (the reply’s right answers longest)', [[CD, "With both owners’ written consent I assess it from your own records alone', k: 'unnamed',", "With both owners’ consent I assess it', k: 'unnamed',"], [CD, "{label: 'Fennerby, another client of mine, uses it too: with your consent I can tell you what its records showed', k: 'name',", "{label: 'Fennerby uses it too', k: 'name',"]]),
]
for name, edits in tells: out.append({'name': name, 'group': 'fix (scanner)', 'edits': edits, 'suite': 'tells'})
# Check every anchor against the current tree (each must occur exactly once, in order within its file).
bad = []
for m in out:
    tmp = {}
    for f, a, b in m['edits']:
        s = tmp.get(f) or open(R + f, encoding='utf-8').read()
        if s.count(a) != 1: bad.append((m['name'], f, s.count(a))); break
        tmp[f] = s.replace(a, b)
json.dump(out, open(os.path.dirname(os.path.abspath(__file__)) + '/muts.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(out), 'mutations:', sum(1 for m in out if m['group'].startswith('s1')), 'slice 1,', sum(1 for m in out if m['group'].startswith('s2')), 'slice 2,', sum(1 for m in out if m['group'].startswith('fix')), 'fix pass; anchors missing:', bad)
