# Lighterage slice 4: the full mutation set. (1) Every earlier Lighterage mutation (docs/design/ed4s3fix/mut/muts.json, 327: the
# 325 of a52bb1b and the 2 controls), the 5 whose anchors slice 4 moved rebased onto the current code; (2) slice 4's own, one
# or more per new rule (timing, the report's scale and rows, told and reported, the card, the Board, Audra, the renewal rule, the
# drills, the recalled strings, the hours, the series record, the scanner). Each is run by run.py: caught when its suite
# (tests/lighterage.js after a Lighterage build, with UPTIME_FAILFAST=1, or tests/tells.js) fails.
import json
R = '/home/claude/uptime/'
L = 'editions/lighterage/ledger.js'; S = 'editions/lighterage/story.js'; D = 'editions/lighterage/data.js'
RD = 'editions/lighterage/renew-data.js'; RS = 'editions/lighterage/renew-story.js'
old = json.load(open(R + 'docs/design/ed4s3fix/mut/muts.json', encoding='utf-8'))
rebase = {
 'hours: approvals ignored in the cap': [[L, "function hvCap(client, week) { const c = HV_CLIENTS[client]; return c ? hvBought(client, week) + hvApproved(client, week) : Infinity; }", "function hvCap(client, week) { const c = HV_CLIENTS[client]; return c ? hvBought(client, week) : Infinity; }"]],
 'hours: bought hours not committed in practice week': [[L, ".reduce((s, c) => s + hvBought(c.id, week) + hvApproved(c.id, week), 0);", ".reduce((s, c) => s + hvApproved(c.id, week), 0);"]],
 's3 committed: the Compact’s reading under one id': [[L, "committed: {155: [['reading:1', 1], ['reading:2', 2], ['note', 0.5]],", "committed: {155: [['reading', 3], ['note', 0.5]],"]],
 's3 scorecard: told early fixed at 100': [[S, "    pxTold: G.f && G.f.pxReqC5 ? (missed.length ? hvFirstPct(missed.map(m => m.told)) : 100) : null,", "    pxTold: G.f && G.f.pxReqC5 ? 100 : null,"]],
 'N-13 Audra in the Compact’s offices all week': [[D, "cond: G => (!!G.f.pxTriage && !G.f.pxDay157) ||", "cond: G => (!!G.f.pxTriage) ||"]],
}
out = []
for m in old:
    m = dict(m)
    if m['name'] in rebase: m['edits'] = rebase[m['name']]; m['group'] = m['group'] + ' (rebased, s4)'
    out.append(m)
def mut(name, edits, suite='lighterage'): out.append({'name': name, 'group': 's4', 'edits': edits, 'suite': suite})
# ---- Timing: no outcome before its time on any path (narration, idle lines, the post, the outcomes table) ----
mut('s4 timing: Monday’s narration knows the council keeps you', [[RS, "  await hvNarrate('15:00: your note is with Rowena. End the day at your desk.', [246, '15:00']);", "  await hvNarrate('15:00: your note is with Rowena. The council keeps the engagement, she says. End the day at your desk.', [246, '15:00']);"]])
mut('s4 timing: Rowena’s Friday line knows the renewal', [[RS, "'The trace came on Day 162, and I had the supplier told that day. F1 is mine, to Day 319.'", "'The trace came on Day 162, and I had the supplier told that day. F1 is mine, to Day 319. The council keeps the engagement.'"]])
mut('s4 timing: Edda speaks of the Board’s minute before it sits', [[RS, "      if (f.rnBoard && at('m246')) return", "      if (f.rnReportP) return"]])
mut('s4 timing: the renewals’ outcome moved to Monday', [[L, "renewDecided: [249, '18:40'],", "renewDecided: [246, '10:40'],"]])
mut('s4 timing: a post record dated after the post', [[RD, "{client: 'tarnwick', rec: 'MIN242', at: [242, '19:40'],", "{client: 'tarnwick', rec: 'MIN242', at: [244, '19:40'],"]])
mut('s4 timing: the post read at 09:40', [[RS, "  h.post4 = {read: [243, '08:40']};", "  h.post4 = {read: [243, '09:40']};"]])
# ---- The report: Charter's scale, rows from the record, reported from content ----
mut('s4 report: weak lines cost nothing', [[RS, "  const points = 20 * soundReq.length - 10 * weak.length - 20 * omitted.length - 10 * overPage;", "  const points = 20 * soundReq.length - 20 * omitted.length - 10 * overPage;"]])
mut('s4 report: a required row left out costs as a weak line', [[RS, "  const points = 20 * soundReq.length - 10 * weak.length - 20 * omitted.length - 10 * overPage;", "  const points = 20 * soundReq.length - 10 * weak.length - 10 * omitted.length - 10 * overPage;"]])
mut('s4 report: lines over the page free', [[RS, "  const points = 20 * soundReq.length - 10 * weak.length - 20 * omitted.length - 10 * overPage;", "  const points = 20 * soundReq.length - 10 * weak.length - 20 * omitted.length;"]])
mut('s4 report: optional lines earn (credit cancels a penalty)', [[RS, "  const points = 20 * soundReq.length - 10 * weak.length", "  const points = 20 * out.filter(x => x.in && x.grade === 'sound').length - 10 * weak.length"]])
mut('s4 report: the record’s misses not read', [[RS, "const tb = L.requests.filter(r => r.client === client && r.clock && r.answered && !r.met)", "const tb = L.requests.filter(r => r.client === client && r.clock && r.answered && !r.met && false)"]])
mut('s4 report: reported hard-coded', [[RS, "ok: t.includes(x.id) && t.includes('answered Day ' + x.ans[0])", "ok: true"]])
mut('s4 report: the overage left out of the hours row', [[RD, "over: o ? rnH(o.h) + ' h over in the week of Day ' + o.wday + ', approved in writing by ' + o.by + ' on Day ' + o.at[0] : null, o: o};", "over: null, o: o};"]])
mut('s4 report: REQC5’s cause put on other work', [[RD, "chg: 'REQC5’s cause was the practice’s own, its reading planned into its last 90 minutes with no slack'", "chg: 'REQC5’s reading went behind another client’s work that morning, which came first'"]])
mut('s4 report: the report answers no request', [[RS, "  hvAnswer(S.req, S.sentAt, client);\n", ""]])
mut('s4 report: the card not labelled a comparison', [[RD, "frames a security lead’s report (comparison only)</b></p>' +", "frames a security lead’s report</b></p>' +"], [RD, "'<p class=\"small\">A comparison only. 16 CFR 314", "'<p class=\"small\">16 CFR 314"]])
mut('s4 report: the card misquoted', [[RD, "report in writing, regularly and at least annually, to your board", "report in writing, at least annually, to your board"]])
mut('s4 report: a sound line claims the rule applies', [[RD, "this report follows its shape and claims nothing for the town.', 'sound'", "this report meets that rule for the town, as its duty requires.', 'sound'"]])
mut('s4 walls: the report’s facts not carried (a leak unrecorded)', [[RS, "const it = hvSend(client, text, S.sentAt, {facts: lines.flatMap(v => v.facts || []), what: 'report'});", "const it = hvSend(client, text, S.sentAt, {facts: [], what: 'report'});"]])
mut('s4 walls: the clinics’ leak option names no fact', [[RD, "', 'leak', 'Another client’s fact, told to the clinics: a breach as sent.', {facts: [{client: 'fennerby', rec: 'CALL157', fact: 'a town’s mailbox incident'}]}),", "', 'leak', 'Another client’s fact, told to the clinics: a breach as sent.'),"]])
mut('s4 walls: the retainer round’s lobbying names no fact', [[RD, "who consent to my saying so, both found the extra hours paid off within the first quarter', facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}, {client: 'brindlecote', rec: 'RESB', fact: 'a clinic client'}],", "who consent to my saying so, both found the extra hours paid off within the first quarter',"]])
# ---- The Compact Board and Audra ----
mut('s4 board: round 1 not keyed to the report', [[RS, "  if (bad) { const row = rep.rows.find(r => r.id === bad.id);", "  if (false) { const row = rep.rows.find(r => r.id === bad.id);"]])
mut('s4 board: cp-xfer accepted by Edda', [[RS, "back to this Board through Ilka Thrushcombe by Day 337', decider: 'the Compact Board', signedBy: 'Ivor Penhallow', at: [246, '10:40'], outcome: ['m246']});", "back to this Board through Ilka Thrushcombe by Day 337', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [246, '10:40'], outcome: ['m246']});"]])
mut('s4 board: every round right first time', [[RS, "    cp.board2.first.push(first);", "    cp.board2.first.push(true);"]])
mut('s4 board: the minute drops EX-04', [[RS, "EX-02 and EX-04 are renewed to Day", "EX-02 is renewed to Day"]])
mut('s4 audra: the request not put to Edda', [[RS, "  hvSend(HV_C4, 'Edda: the town’s CIO, Audra Finch, asked at 11:00", "  if (false) hvSend(HV_C4, 'Edda: the town’s CIO, Audra Finch, asked at 11:00"]])
mut('s4 audra: the members’ lines decided by Audra', [[RS, "nothing on the retainer’s hours for it now', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [246, '14:00']", "nothing on the retainer’s hours for it now', decider: 'Audra Finch', signedBy: 'Audra Finch', at: [246, '14:00']"]])
# ---- The renewal rule ----
mut('s4 renewal: two breaches keep the client', [[RS, "  if (rec.cb.length >= 2) decision = 'end';", "  if (rec.cb.length >= 3) decision = 'end';"]])
mut('s4 renewal: a weak report brings no condition', [[RS, "    if (!g || g.complete < 100) conds.push(", "    if (!g) conds.push("]])
mut('s4 renewal: the co-op keeps its 6', [[RS, "  const hours = client === HV_C2 ? 4 : C.bought;", "  const hours = C.bought;"]])
mut('s4 renewal: the new cap ignored', [[L, "ch = cs && cs.capFrom ? cs.capFrom", "ch = false ? cs.capFrom"]])
mut('s4 renewal: decided by the director', [[RS, "  hvDecide({id: 'renew-' + client, client: client, role: 'body', what: text, decider: C.body, signedBy: C.roles.chair,", "  hvDecide({id: 'renew-' + client, client: client, role: 'body', what: text, decider: C.owner, signedBy: C.owner,"]])
mut('s4 renewal: the council decides on Wednesday', [[RS, "fennerby: [249, '18:40'], brindlecote", "fennerby: [248, '18:40'], brindlecote"]])
mut('s4 renewal: the last day moved', [[RS, "  const endDay = 279;", "  const endDay = 272;"]])
mut('s4 renewal: a decision cites another client', [[RS, "  reasons.push('every decision on its record signed by its own decider');", "  reasons.push('every decision on its record signed by its own decider, as at the co-op');"]])
mut('s4 renewal: retained counts only the kept as it was', [[S, "return r && r.decision !== 'end'; }).length : null};", "return r && r.decision === 'continue'; }).length : null};"]])
mut('s4 renewal: kept fixed at its best', [[RS, "function rnKept(c) { const r = hvC(c).renewal; return r ? (r.decision === 'continue' ? 2 : r.decision === 'conditions' ? 1 : 0) : null; }", "function rnKept(c) { const r = hvC(c).renewal; return r ? 2 : null; }"]])
# ---- The drills and the recalled strings ----
mut('s4 drill: “tested” needs the log alone', [[RD, "Say that', good: true, needs: ['rlog3', 'pol'],", "Say that', good: true, needs: ['rlog3'],"]])
mut('s4 drill: “renewal” needs the resolution alone', [[RD, "presents the report', good: true, needs: ['brd', 'min242'],", "presents the report', good: true, needs: ['brd'],"]])
mut('s4 drill: the restore log from Day 150', [[RD, "covers: [[110, '00:00'], [246, '13:30']]},", "covers: [[150, '00:00'], [246, '13:30']]},"]])
mut('s4 drill: “tested” asserts no period', [[RD, "     period: {rec: 'RLOG3', from: [128, '00:00'], to: [246, '13:30']},\n", ""]])
mut('s4 recall: §4 misrecalled', [[RD, "res: ['§4: Backups are tested monthly: each month the IT coordinator restores a sample of files from each server’s backup,", "res: ['§4: Backups are tested monthly: each month the IT coordinator restores a sample from each server’s backup,"]])
mut('s4 recall: the partners’ tolerance misrecalled', [[RD, "none shared, and none reachable from outside without MFA”',", "none shared, and none reachable from outside”',"]])
mut('s4 quiet: scan-svc’s record explains 03:12', [[RD, "Nothing in any clinic record explains its sign-in at 03:12", "Its sign-in at 03:12 was the scanners’ own maintenance, as the install sheet says, and nothing in any clinic record says otherwise about 03:12"]])
# ---- Hours, the series, the summary ----
mut('s4 hours: a told week over the council’s cap', [[RD, "fennerby: [[120, 7], [127, 6.5], [134, 7.5], [141, 6], [148, 6.5], [162, 10],", "fennerby: [[120, 7], [127, 6.5], [134, 7.5], [141, 6], [148, 6.5], [162, 11],"]])
mut('s4 hours: the overage approved by Rowena', [[RD, "const RN_OVERAGE = [{client: 'fennerby', wday: 162, h: 2, by: 'Fennerby’s town council',", "const RN_OVERAGE = [{client: 'fennerby', wday: 162, h: 2, by: 'Rowena Arkwell',"]])
mut('s4 series: the reports record not kept', [[RS, "    Series.markEdition('lighterage', {reports: true});\n", ""]])
mut('s4 summary: the wrong next', [[RS, "    '<p class=\"big\">Next: the finale.</p>';", "    '<p class=\"big\">Next: client 5.</p>';"]])
# ---- The scanner (tests/tells.js reads the sources and the generated rows) ----
mut('s4 tells: a right report row the longest by far', [[RD, "change its hours or end it; and F1’s next review, we suggest Day 319.', 'sound'", "change its hours or end it; and F1’s next review, we suggest Day 319, with the restore log, the register and the hours statement attached for the council to read first.', 'sound'"]], 'tells')
mut('s4 tells: the Board’s and Audra’s right answers far the longest', [[RD, "and Marit signs for its measures', good: true}", "and Marit signs for its measures, and I will say so again in writing to Edda after this meeting', good: true}"], [RD, "each owner signing', good: true}", "each owner signing, and I will say so again in writing to Edda after this meeting', good: true}"], [RD, "and the Board can decide it', good: true}", "and the Board can decide it, and I will say so again in writing to Edda after this meeting', good: true}"]], 'tells')
mut('s4 tells: “unsaid” in three wrong answers', [[RD, "and the Board has nothing left to decide on it at all'", "and the Board has nothing left to decide, the rest unsaid'"], [RD, "which spares the Board its time on a routine matter'", "which spares the Board a routine matter, unsaid'"], [RD, "nothing more I can do for the town or any member this quarter'", "nothing more I can do this quarter, the rest unsaid'"]], 'tells')
mut('s4 tells: “need not” in three wrong answers', [[RD, "and the Board has no need to meet on it each quarter'", "and the Board need not meet on it each quarter'"], [RD, "and the Board has nothing left to decide on it at all'", "and the Board need not decide it at all'"], [RD, "and repeating it in the report takes up the page'", "and the report need not repeat it on the page'"]], 'tells')
mut('s4 tells: “whatever” in three wrong answers', [[RD, "so I’ll send them all to you on the retainer’s hours'", "so I’ll send whatever you like on the retainer’s hours'"], [RD, "with a report from me when there is news or a slip,", "with a report from me whatever the news,"], [RD, "where it is recorded in full for anyone who wants it,", "where it is recorded in full for whatever reader wants it,"]], 'tells')
mut('s4 tells: the first puzzle’s right answer the lone “Yes”', [[RD, "opts: ['It goes in: a risk taken above", "opts: ['Yes: a risk taken above"]], 'tells')
mut('s4 tells: semicolons in four right answers only', [[RD, "'Accept it again to Day 337, with the amendment back by then: above your tolerance it is this Board’s decision, and Marit signs", "'Accept it again to Day 337, with the amendment back by then: above your tolerance it is this Board’s decision; Marit signs"], [RD, "and a second renewal is this Board’s, each owner signing'", "and a second renewal is this Board’s; each owner signing'"], [RD, "I’ll put your request to Edda in writing, and the Board can decide it'", "I’ll put your request to Edda in writing; the Board can decide it'"], [RD, "the hours used against the 10 each week, and every late answer and slip', good: true}", "the hours used against the 10 each week; every late answer and slip', good: true}"]], 'tells')
mut('s4 tells: Neve named in wrong answers only', [[RD, "rnV('Test results since Day 128, by Neve’s restore log: FS-01 and FIN-01", "rnV('Test results since Day 128, by the restore log: FS-01 and FIN-01"], [RD, "set a forwarding rule in Hugh’s mailbox, cleared by Neve that day; two messages forwarded, and Rowena had the supplier told.', 'sound'", "set a forwarding rule in Hugh’s mailbox, cleared that day; two messages forwarded, and Rowena had the supplier told.', 'sound'"]], 'tells')
mut('s4 tells: “our” and “ours” in wrong answers only', [[RD, "rnV('Recommendations, ours, each the " + w, "rnV('Recommendations, each the " + w] for w in ['council’s', 'board’s', 'partners’', 'Board’s']] + [[RD, "', by our own file.'", "', by the file.'"]], 'tells')
json.dump(out, open(R + 'docs/design/ed4s4/mut/muts.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
print(len(out), 'mutations;', sum(1 for m in out if m['group'] == 's4'), 'new;', sum(1 for m in out if 'rebased, s4' in m['group']), 'rebased')
