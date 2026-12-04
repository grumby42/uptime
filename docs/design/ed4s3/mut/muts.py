# Lighterage slice 3: the full mutation set. (1) Every earlier Lighterage mutation (docs/design/ed4s2/fixmut/muts.json: slice 1's
# 80, slice 2's 53 and its fix pass's 68, 201 in all), the two whose anchors slice 3 moved rebased (the co-op's and Fennerby's
# committed lists now carry a week-of-Day-155 entry after them); (2) slice 3's own, one or more per new rule. Each is run by
# run.py: a mutation is caught when its suite (tests/lighterage.js after a Lighterage build, with UPTIME_FAILFAST=1, or
# tests/tells.js) fails.
import json
R = '/home/claude/uptime/'
L = 'editions/lighterage/ledger.js'; S = 'editions/lighterage/story.js'; D = 'editions/lighterage/data.js'
BD = 'editions/lighterage/clinic-data.js'; BS = 'editions/lighterage/clinic-story.js'; PD = 'editions/lighterage/compact-data.js'; PS = 'editions/lighterage/compact-story.js'
old = json.load(open(R + 'docs/design/ed4s2/fixmut/muts.json', encoding='utf-8'))
rebase = {
 'co-op: no reserve for the incident line': [L, "['papers', 0.25], ['incident', 0.25], ['board', 1]],", "['papers', 0.25], ['board', 1]],"],
 'm-1: the plan’s week-2 items not committed': [L, "      113: [['requirement', 1.5], ['note', 0.5], ['plan:p7', 2, 'p7'], ['plan:p5', 2, 'p5']],", "      113: [['requirement', 1.5], ['note', 0.5]],"],
}
out = []
for m in old:
    m = dict(m)
    if m['name'] in rebase: m['edits'] = [rebase[m['name']]]; m['group'] = m['group'] + ' (rebased, s3)'
    out.append(m)
def mut(name, edits, suite='lighterage'): out.append({'name': name, 'group': 's3', 'edits': edits, 'suite': suite})
# Controls: no edit at all; each must NOT be caught (the suites pass on the unmutated copy).
out.append({'name': 'control: no mutation (lighterage)', 'group': 'control', 'edits': [], 'suite': 'lighterage'})
out.append({'name': 'control: no mutation (tells)', 'group': 'control', 'edits': [], 'suite': 'tells'})
# ---- The ledger and the four clients ----
mut('s3 ledger: the Compact’s cap raisable by Edda', [[L, "capBy: 'the Compact Board', bought: 10,", "capBy: 'Edda Thornquist', bought: 10,"]])
mut('s3 ledger: the clinics’ cap raisable by Delphine', [[L, "capBy: 'the partners’ board', bought: 5,", "capBy: 'Delphine Marchbank', bought: 5,"]])
mut('s3 ledger: the Compact’s retainer in effect before Edda signs', [[L, "capBy: 'the Compact Board', bought: 10, effective: [155, '16:00'],", "capBy: 'the Compact Board', bought: 10, effective: [155, '08:00'],"]])
mut('s3 ledger: the clinics buy 6', [[L, "capBy: 'the partners’ board', bought: 5,", "capBy: 'the partners’ board', bought: 6,"]])
mut('s3 committed: a deferred item still counted', [[L, " && !def[it[0]]);", ");"]])
mut('s3 committed: the Compact’s reading under one id', [[L, "committed: {155: [['reading:1', 1], ['reading:2', 2], ['note', 0.5]]},", "committed: {155: [['reading', 3], ['note', 0.5]]},"]])
# ---- Clocks ----
mut('s3 clock: Audra may call the Compact’s incident line', [[L, "callers: ['Edda Thornquist', 'Beatriz Solano', 'the Compact’s on-call lead'],", "callers: ['Edda Thornquist', 'Beatriz Solano', 'the Compact’s on-call lead', 'Audra Finch'],"]])
mut('s3 clock: the Compact’s T1 at 2 hours', [[L, "    clauses: {T1: {h: 1}, T2: {wd: 2}},", "    clauses: {T1: {h: 2}, T2: {wd: 2}},"]])
mut('s3 clock: the clinics’ T2 at 3 working days', [[L, "    notOwner: ['Ambrose Kettlewell'],   // the IT and facilities lead makes the changes; never a risk's owner\n    clauses: {T1: {h: 2}, T2: {wd: 2}},", "    notOwner: ['Ambrose Kettlewell'],   // the IT and facilities lead makes the changes; never a risk's owner\n    clauses: {T1: {h: 2}, T2: {wd: 3}},"]])
mut('s3 clock: Hugh not a named caller', [[L, "callers: ['Rowena Arkwell', 'Wenna Pollard', 'Hugh Tremlett', 'Neve Callard'],", "callers: ['Rowena Arkwell', 'Wenna Pollard', 'Neve Callard'],"]])
# ---- Directions ----
mut('s3 directions: misdirected work not checked', [[L, "    if (!e.misdirected) bad.push('direction: '", "    if (false) bad.push('direction: '"]])
mut('s3 directions: the director told any day', [[L, "    else if (!e.toldAt || e.toldAt[0] !== e.at[0]) bad.push(", "    else if (!e.toldAt) bad.push("]])
mut('s3 directions: Audra’s work not recorded as misdirected', [[PS, "directedBy: 'Audra Finch', misdirected: true, toldAt: [157, '15:00']});", "directedBy: 'Audra Finch'});"]])
mut('s3 directions: Edda told the next day', [[PS, "directedBy: 'Audra Finch', misdirected: true, toldAt: [157, '15:00']});", "directedBy: 'Audra Finch', misdirected: true, toldAt: [158, '09:00']});"]])
mut('s3 directions: Audra’s request not routed (no clock passed to Edda)', [[L, "told: clock && r.clause === 'T1' ? duty : null, passedTo: clock ? null : duty});", "told: clock && r.clause === 'T1' ? duty : null, passedTo: null});"]])
# ---- Decisions ----
mut('s3 decisions: Audra may decide for the Compact', [[L, "    notOwner: ['Beatriz Solano', 'Audra Finch'],", "    notOwner: ['Beatriz Solano'],"]])
mut('s3 decisions: the gap kept open by Ottilie, above the appetite', [[PS, "accepted, and minuted with its acceptance (its recording failed its acceptance test)', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe',", "accepted, and minuted with its acceptance (its recording failed its acceptance test)', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale',"]])
mut('s3 decisions: the shared login accepted by Delphine', [[BS, "accepted, and minuted with its acceptance', decider: 'the partners’ board', signedBy: 'Anselm Rookwood', at: [158, '18:40']});", "accepted, and minuted with its acceptance', decider: 'Delphine Marchbank', signedBy: 'Delphine Marchbank', at: [158, '18:40']});"]])
mut('s3 decisions: Audra’s request decided by the practice', [[PS, "after the reading; nothing beyond the 10; no risk above the appetite, so no Board decision', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist',", "after the reading; nothing beyond the 10; no risk above the appetite, so no Board decision', decider: 'the practice', signedBy: 'the practice',"]])
mut('s3 decisions: the tabletop deferred by the practice', [[PS, "the quotes stay on Thursday', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell'", "the quotes stay on Thursday', decider: 'the practice', signedBy: 'the practice'"]])
# ---- Walls ----
mut('s3 walls: the clinics’ name not a leak', [[L, "names: ['Brindlecote', 'Delphine',", "names: ['Delphine',"]])
mut('s3 walls: Edda’s name not a leak', [[L, "names: ['Compact', 'Edda', 'Thornquist',", "names: ['Compact', 'Thornquist',"]])
mut('s3 walls: “a clinic client” not a leak', [[L, "re: /\\b(a|another|one|new|other) (new )?(clinic|clinics) client\\b|", "re: /\\bzzz-never\\b|"]])
mut('s3 walls: “a town’s mailbox incident” not a leak', [[L, "re: /\\b(a|another|one) town’s (mailbox|incident|finance)\\b|", "re: /\\bzzz-never\\b|"]])
mut('s3 walls: the clinics’ patient records may move', [[BD, "PTR: {name: 'The patient records on the clinics’ system', at: [1, '09:00'], personal: true,", "PTR: {name: 'The patient records on the clinics’ system', at: [1, '09:00'],"]])
mut('s3 walls: the note to Ottilie carries no facts', [[PD, "{label: 'Late, sorry: a town’s mailbox incident and a new clinic client have taken my morning', k: 'over', facts: [{client: 'fennerby', rec: 'CALL157', fact: 'a town’s mailbox incident'}, {client: 'brindlecote', rec: 'RESB', fact: 'a clinic client'}],", "{label: 'Late, sorry: two other matters have taken my morning', k: 'over', facts: [],"]])
mut('s3 walls: the partners’ secretary not asked', [[L, "  const ask = said ? sec.split(' ')[0] + ', as ' + secOf + ' secretary: please", "  const ask = said ? 'Rhian, as the board’s secretary: please"]])
# ---- Outcome timing ----
mut('s3 timing: Neve reports the containment at 09:20', [[PS, "      if (f.pxTriage && at('mailContain')) return ['Exported at 09:15,", "      if (f.pxTriage) return ['Exported at 09:15,"]])
mut('s3 timing: Ottilie’s thin-path line says the reading came', [[PS, "      if (r5.thin && r5.sentAt && at('reqC5Sent')) return [", "      if (false) return ["]])
mut('s3 timing: Edda’s decision on Audra recorded after she speaks of it', [[PS, "    cp.audra.decidedAt = [157, '10:30'];", "    cp.audra.decidedAt = [157, '11:30'];"]])
mut('s3 timing: the containment sign removed', [[L, "  ['mailContain', /\\b(the rule’s off|rule removed|password reset|signed out every session)\\b/i],\n", ""]])
mut('s3 timing: the post read before it arrives', [[L, "['pxStart', [155, '08:30']], ['pxPost', [155, '08:50']]", "['pxStart', [155, '08:30']], ['pxPost', [155, '08:35']]"]])
mut('s3 timing: the clinics’ drill step before Delphine’s scan decision', [[L, "['bcDrillB', [156, '11:55']]", "['bcDrillB', [156, '11:50']]"]])
mut('s3 timing: locum2 off known at 11:40', [[L, "locumOff: [156, '11:45']", "locumOff: [156, '11:35']"]])
# ---- Triage, as sent ----
mut('s3 triage: Ottilie told early scored wrong', [[PS, "  const told = r.id === 'REQC5' ? !!(hvC(HV_C2).reqC5 && hvC(HV_C2).reqC5.toldAt && hvMin(hvC(HV_C2).reqC5.toldAt) < hvMin(r.due)) : false;", "  const told = false;"]])
mut('s3 triage: the mailbox drill’s hour before the drill', [[PS, "  await hvDrill('mailbox', HV_C1);\n  hvWork({client: HV_C1, h: 1, what: 'Drill: what happened in Hugh’s mailbox?', at: [157, '09:30'], directedBy: 'Rowena Arkwell'});", "  hvWork({client: HV_C1, h: 1, what: 'Drill: what happened in Hugh’s mailbox?', at: [157, '09:30'], directedBy: 'Rowena Arkwell'});\n  await hvDrill('mailbox', HV_C1);"]])
mut('s3 triage: Rowena may approve the over-run', [[PS, "    if (o.good) break;\n    first = false;\n    if (o.k === 'approve')", "    if (o.good || o.k === 'approve') break;\n    first = false;\n    if (o.k === 'approve')"]])
mut('s3 triage: the tabletop not deferred', [[PS, "  fc.deferred = Object.assign({}, fc.deferred, {tabletop: true});", ""]])
mut('s3 triage: REQC5 answered on time', [[PS, "    hvAnswer('REQC5', [157, '12:00'], HV_C2);", "    hvAnswer('REQC5', [157, '09:59'], HV_C2);"]])
mut('s3 triage: the Audra route scored right on the today path', [[PS, "  hvRoute(HV_C4, 'audra', aFirst === 'edda');", "  hvRoute(HV_C4, 'audra', true);"]])
# ---- Scorecards: each figure earned ----
mut('s3 scorecard: hours fixed for every client', [[S, "  o[p + 'Hours'] = on ? +hvH(hvUsed(client, wk)) : null;", "  o[p + 'Hours'] = on ? 4 : null;"]])
mut('s3 scorecard: waste fixed at 0', [[S, "    o[p + 'Waste'] = on ? +hvH(hvWaste(client, wk)) : null;", "    o[p + 'Waste'] = on ? 0 : null;"]])
mut('s3 scorecard: told early fixed at 100', [[S, "    pxTold: G.f && G.f.pxReqC5 ? (missed.length ? hvFirstPct(missed.map(m => m.told)) : 100) : null};", "    pxTold: G.f && G.f.pxReqC5 ? 100 : null};"]])
mut('s3 scorecard: utilisation fixed', [[S, "  return {pxUtil: on && G.f.pxPost ? Math.round(100 * pxUsedWeek(wk) / HV_PRACTICE_CAP) : null,", "  return {pxUtil: on && G.f.pxPost ? 56 : null,"]])
mut('s3 scorecard: the Compact’s advice fixed at 100', [[S, "  if (client === 'compact') o.rcAdvice = c.advice && c.advice.length ? hvFirstPct(c.advice) : null;", "  if (client === 'compact') o.rcAdvice = c.advice && c.advice.length ? 100 : null;"]])
# ---- The Quiet Thread, the doors, the facts, the recalled strings ----
mut('s3 quiet: the observation filed in the Compact’s file too', [[BS, "  c.file.push({type: 'observation', id: 'scan-svc', at: [156, '11:50']});", "  c.file.push({type: 'observation', id: 'scan-svc', at: [156, '11:50']}); hvC(HV_C4).file.push({type: 'observation', id: 'scan-svc', at: [156, '11:50']});"]])
mut('s3 quiet: the observation linked', [[BS, "when no scan job runs; no owner in any clinic record. Not explained.', at: [156, '11:50'], linked: null};", "when no scan job runs; no owner in any clinic record. Not explained.', at: [156, '11:50'], linked: 'tarnwick'};"]])
mut('s3 doors: the clinics open before their letter is signed', [[D, "return f.bcSigned ? undefined : f.bcCall ?", "return true ? undefined : f.bcCall ?"]])
mut('s3 doors: the Compact open before its letter is signed', [[D, "return f.pxSigned ? undefined : f.pxMinute ?", "return true ? undefined : f.pxMinute ?"]])
mut('s3 facts: 164.308(a)(2) misquoted', [[BD, "Identify the security official who is responsible for the development", "Identify the security officer who is responsible for the development"]])
mut('s3 facts: a categorical claim about the clinics', [[BD, "and this game makes no claim either way: that is for the clinics’ privacy officer and their own counsel.", "and the clinics are a covered entity, so these rules bind them."]])
mut('s3 recall: Audra’s line misremembered', [[PD, "text: 'Audra runs IT delivery; security is one input among her costs and uptime. The council decides what risk the town accepts.'}", "text: 'Audra runs IT delivery and security for the town. The council decides what risk the town accepts.'}"]])
mut('s3 letter: the clinics’ C loses the notice duty', [[BD, "patient records never, and any slip is reported that day', good: true,", "patient records never', good: true,"]])
mut('s3 letter: the Compact’s sound H lets Edda approve more', [[PD, "{label: 'Hours: 10 a week, the Board’s cap, and any more by the Board’s own decision before they are spent', good: true,", "{label: 'Hours: 10 a week, the Board’s cap, and any more by Edda’s approval before they are spent', good: true,"]])
mut('s3 letter: optional K earns credit', [[L, "function hvLetterGrade(picks, rows) {", "function hvLetterGrade(picks, rows) { if (rows && rows.some(r => r.id === 'K') && picks.K) return Object.assign(hvLetterGradeX(picks, rows), {score: 100});\n  return hvLetterGradeX(picks, rows); }\nfunction hvLetterGradeX(picks, rows) {"]])
# ---- The scanner on slice 3's words ----
mut('s3 tells: semicolons in three right answers', [[PD, "'Hugh first, to contain before the 11:00 run. Tell Ottilie", "'Hugh first; to contain before the 11:00 run. Tell Ottilie"], [PD, "'Ask Rowena which of her planned items waits this week:", "'Ask Rowena which of her planned items waits this week;"], [PD, "'Edda directs me under the Compact’s letter:", "'Edda directs me under the Compact’s letter;"]], 'tells')
mut('s3 tells: the right reading made the longest by far', [[PD, "{label: 'Ask each member for its own register instead, and read those against the members’ own appetites, one by one',", "{label: 'Ask each member',"], [PD, "'Close the lines past their dates yourself, the retainer’s holder reading them against the appetite now'", "'Close the lines yourself'"], [PD, "'A fresh register in the practice’s own format, the Board’s old one retired for the members to read from Day 160 on, line by line, in a new layout'", "'A fresh register'"],
     [PD, "{label: 'Ask Rowena which of her planned items waits this week:", "{label: 'Ask Rowena, as the one who directs the practice for Fennerby under its letter, which of her planned items waits this week, in writing:"], [PD, "{label: 'Your 10:00 answer will be late today:", "{label: 'Your 10:00 answer, the one the clause in our letter sets, will be late today, and I am telling you now:"]], 'tells')
mut('s3 tells: Edda named only in right answers', [[PD, "'Not in scope: running the shared services, any member’s own decisions, legal advice, signing for the Compact'", "'Not in scope: running the shared services, any member’s own decisions, legal advice, signing for Edda'"], [PD, "'Exit: 30 days’ notice, the practice’s accounts all closed", "'Exit: 30 days’ notice to Edda, the practice’s accounts all closed"], [PD, "'Reporting: each quarter, through the director'", "'Reporting: each quarter, through Edda'"], [PD, "'Hugh first, to contain before the 11:00 run. Tell Ottilie when hers will be late, Audra to her director, the reading after'", "'Hugh first, to contain before the 11:00 run. Tell Ottilie when hers will be late, Audra to Edda, the reading after'"]], 'tells')
mut('s3 tells: a lone “Yes” opener on the right answer', [[BD, "{label: 'No: the partners alone add to their 5, by their own resolution', good: true, k: 'skip'},", "{label: 'Yes, but only the partners add to their 5, by their own resolution', good: true, k: 'skip'},"]], 'tells')
json.dump(out, open(R + 'docs/design/ed4s3/mut/muts.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(out), 'entries;', sum(1 for m in out if m['group'] == 's3'), 'new;', sum(1 for m in out if m['group'] == 'control'), 'controls')
