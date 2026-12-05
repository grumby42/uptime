# Lighterage slice 4 fix pass: the full mutation set. (1) Every earlier Lighterage mutation (docs/design/ed4s4/mut/muts.json, 384:
# the 382 of bf4989f and the 2 controls), the 20 whose anchors the fix pass moved rebased onto the current code with the same
# intent (listed in `rebase`); (2) the fix pass's own, one or more per finding and per rule it adds. run.py applies each to a copy
# of the repo and runs its suite (tests/lighterage.js with UPTIME_FAILFAST=1 after a Lighterage build, or tests/tells.js).
import json
R = '/home/claude/uptime/'
L = 'editions/lighterage/ledger.js'; S = 'editions/lighterage/story.js'; D = 'editions/lighterage/data.js'; T = 'editions/lighterage/town-story.js'
RD = 'editions/lighterage/renew-data.js'; RS = 'editions/lighterage/renew-story.js'
old = json.load(open(R + 'docs/design/ed4s4/mut/muts.json', encoding='utf-8'))
AL = "if (!c || !a.inWriting || (a.by !== c.capBy && !(a.allowance && !hvAllowanceFault(a)))) bad.push("
rebase = {
 'approval: anyone may approve': [[L, "  if (by !== c.capBy) {\n", "  if (false) {\n"]],
 'invariant: approver not checked': [[L, AL, "if (false) bad.push("]],
 'M-1 approval: the owner may approve': [[L, "  if (by !== c.capBy) {\n", "  if (by !== c.capBy && by !== c.owner) {\n"]],
 'M-1 approval: whoever directs that day may approve': [[L, "  if (by !== c.capBy) {\n", "  if (by !== c.capBy && !hvDirectors(client, at[0]).includes(by)) {\n"]],
 'M-1 invariant: an approval by the owner passes': [[L, AL, "if (!c || !a.inWriting || (a.by !== c.capBy && a.by !== c.owner && !(a.allowance && !hvAllowanceFault(a)))) bad.push("]],
 'M-1 invariant: an unwritten approval passes': [[L, AL, "if (!c || (a.by !== c.capBy && !(a.allowance && !hvAllowanceFault(a)))) bad.push("]],
 's3 walls: the partners’ secretary not asked': [[L, "  const ask = said ? sec.split(' ')[0] + ', as ' + ((R && R.secAs) || secOf + ' secretary') + ': please", "  const ask = said ? 'Rhian, as the board’s secretary: please"]],
 's4 report: reported hard-coded': [[RS, "ok: rnMissStated(x, t)}", "ok: true}"]],
 's4 report: REQC5’s cause put on other work': [[RD, "c5: {cause: 'the practice’s own plan, the reading planned into its last 90 minutes with no slack',", "c5: {cause: 'another client’s work that morning, which came first',"]],
 's4 report: a sound line claims the rule applies': [[RD, "the practice’s report follows its shape and claims nothing for the town.', 'sound'", "the practice’s report meets that rule for the town, as its duty requires.', 'sound'"]],
 's4 board: cp-xfer accepted by Edda': [[RS, "between moving the transfer to an MFA-capable path and suspending it', decider: 'the Compact Board', signedBy: 'Ivor Penhallow', at: [246, '10:40'], outcome: ['m246']});", "between moving the transfer to an MFA-capable path and suspending it', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [246, '10:40'], outcome: ['m246']});"]],
 's4 renewal: two breaches keep the client': [[RS, "  if (trust >= 2) decision = 'end';", "  if (trust >= 3) decision = 'end';"]],
 's4 renewal: the last day moved': [[RS, "  const endDay = at[0] + 30;", "  const endDay = at[0] + 23;"]],
 's4 renewal: a decision cites another client': [[RS, "  reasons.push(g ? 'the report as sent '", "  reasons.push('as at the co-op'); reasons.push(g ? 'the report as sent '"]],
 's4 hours: a told week over the council’s cap': [[RD, "[162, 8], [162, 2, 166],", "[162, 9], [162, 2, 166],"]],
 's4 tells: a right report row the longest by far': [[RD, "the tool off from then if not: yes.', 'sound'", "the tool off from then if not: yes, with the restore log, the register and the hours statement attached for the council to read first.', 'sound'"]],
 's4 tells: the Board’s and Audra’s right answers far the longest': [[RD, "the decision is the Board’s; Marit signs for its measures', good: true}", "the decision is the Board’s; Marit signs for its measures, and I will say so again in writing to Edda after this meeting', good: true}"], [RD, "each owner signing', good: true}", "each owner signing, and I will say so again in writing to Edda after this meeting', good: true}"], [RD, "and the Board can decide it', good: true}", "and the Board can decide it, and I will say so again in writing to Edda after this meeting', good: true}"]],
 's4 tells: semicolons in four right answers only': [[RD, "and a second renewal is this Board’s, each owner signing'", "and a second renewal is this Board’s; each owner signing'"], [RD, "I’ll put your request to Edda in writing, and the Board can decide it'", "I’ll put your request to Edda in writing; the Board can decide it'"], [RD, "the hours used against the 10 each week, and every late answer and slip', good: true}", "the hours used against the 10 each week; every late answer and slip', good: true}"], [RD, "each decision with its decider and date, and what closed it',", "each decision with its decider and date; and what closed it',"]],
 's4 tells: Neve named in wrong answers only': [[RD, "rnV('Test results since Day 128, by Neve’s restore log: FS-01 and FIN-01 checked", "rnV('Test results since Day 128, by the restore log: FS-01 and FIN-01 checked"], [RD, "set a forwarding rule in Hugh’s mailbox, cleared by Neve that day; two messages forwarded, by the mail service’s trace of 07:52 to 09:25; what the session read is not on any record; Rowena had the supplier told.', 'sound'", "set a forwarding rule in Hugh’s mailbox, cleared that day; two messages forwarded, by the mail service’s trace of 07:52 to 09:25; what the session read is not on any record; Rowena had the supplier told.', 'sound'"]],
 's4 tells: “our” and “ours” in wrong answers only': [[RD, "each for the council to decide: the practice to carry each out itself, on dates it chooses:", "each for the council to decide: our practice to carry each out itself, on dates it chooses:"], [RD, "each for the board to decide: the practice to carry each out itself, on dates it chooses:", "each for the board to decide: our practice to carry each out itself, on dates it chooses:"], [RD, "each for the partners to decide: the practice to carry each out itself, on dates it chooses:", "each for the partners to decide: our practice to carry each out itself, on dates it chooses:"], [RD, "each for the Board to decide: the practice to carry each out itself, on dates it chooses:", "each for the Board to decide: our practice to carry each out itself, on dates it chooses:"]],
}
out = []
for m in old:
    m = dict(m)
    if m['name'] in rebase: m['edits'] = rebase[m['name']]; m['group'] = m['group'] + ' (rebased, s4 fix)'
    out.append(m)
def mut(name, edits, suite='lighterage'): out.append({'name': name, 'group': 's4 fix', 'edits': edits, 'suite': suite})
# ---- B-1 ----
mut('B-1: the staff-records line says none is above, as it did', [[RD, "as this Board decided; on the Compact’s registers, all within but cp-xfer, the payroll transfer, above the tolerance.', 'sound'", "as this Board decided; each line holding them read against it since, and none above it.', 'sound'"]])
mut('B-1: the staff-records line drops cp-xfer', [[RD, "on the Compact’s registers, all within but cp-xfer, the payroll transfer, above the tolerance.', 'sound'", "on the Compact’s registers, every line holding them within it.', 'sound'"]])
# ---- M-1 ----
mut('M-1: the leave invariant off', [[L, "for (const x of RN_ACTS) for (const l of RN_LEAVE) if (l.who === x.who", "for (const x of RN_ACTS) for (const l of RN_LEAVE) if (false && l.who === x.who"]])
mut('M-1: FS-01’s restores logged in the afternoon (inside the leave on Day 205)', [[RD, "[{server: 'FS-01', at: [d, '09:10'],", "[{server: 'FS-01', at: [d, '13:10'],"]])
mut('M-1: RDEC212 as it was (no morning restores, the leave all day)', [[RD, "text: 'PRM-01’s monthly restore, last of the three on Day 205, was not run: Neve’s leave began at noon (Days 205 to 209). FS-01’s and FIN-01’s ran that morning, at 09:10 and 10:30. Moved", "text: 'PRM-01’s monthly restore, set for Day 205, was not run (Neve on leave, Days 205 to 209). Moved"]])
mut('M-1: the drill does not weigh someone other than Neve', [[RD, "    {label: 'FS-01’s and FIN-01’s restores of Day 205 were run by someone other than Neve', good: true,", "    {label: 'FS-01’s and FIN-01’s restores of Day 205 were run on Day 204', good: true,"]])
# ---- M-2 ----
mut('M-2: XFR236 states no window', [[RD, "custody: 'Marit’s note, with CP-XFER-01’s log, hash noted', covers: [[206, '15:00'], [236, '15:00']]},", "custody: 'Marit’s note, with CP-XFER-01’s log, hash noted'},"]])
mut('M-2: the cp-xfer line carries no period', [[RD, "{period: {rec: 'XFR236', from: [206, '15:00'], to: [236, '15:00']}}", "{}"]])
mut('M-2: the window check on report lines off', [[RD, "    else if (m(cv[0]) > m(v.period.from) || m(cv[1]) < m(v.period.to)) out.push(", "    else if (false) out.push("]])
mut('M-2: the cp-xfer line held for the quarter again', [[RD, "Above the tolerance: cp-xfer’s interim measures held in the 30 days to Day 236, by Marit’s note and its log, not read before then; its amendment unsigned, so still above the tolerance.', 'sound'", "Above the tolerance: cp-xfer’s interim measures held, by Marit’s note of Day 236; Thimbleford’s amendment still unsigned, and so still above the tolerance.', 'sound'"]])
mut('M-2: round 1’s why without the window', [[RD, " And Marit’s note reads the 30 days to Day 236, which are not the quarter.'}", "'}"]])
# ---- M-3 ----
mut('M-3: the Compact’s cover line a constant', [[RD, "const rnCoverLine = rec => rec.cover ? 'keep the letter’s cover for the 1-hour line' : 'a cover named for the 1-hour line by Day 337';", "const rnCoverLine = rec => 'keep the letter’s cover for the 1-hour line';"]])
mut('M-3: the summary’s key-person sentence a constant', [[RS, "; and ' + esc(keyLine) + '.</p>' +", "; and the key-person risk on every letter but the Compact’s.</p>' +"]])
mut('M-3: every letter read as naming a cover', [[S, "function hvCoverNamed(client) { const c = hvC(client); return !!(c && c.letter && c.letter.signed && c.letter.signed.rows.some(r => r.id === 'K')); }", "function hvCoverNamed(client) { return client === 'compact'; }"]])
# ---- M-4 ----
mut('M-4: the hours reason a constant', [[RS, "  reasons.push(!ov.length ? 'hours within the cap it set, every week' :", "  reasons.push(true ? 'hours within the cap it set, every week' :"]])
mut('M-4: the decisions reason a constant', [[RS, "  reasons.push(pl(rec.dec.n, 'decision') + ' on its record, ' + (rec.dec.practice ? rec.dec.practice + ' signed by the practice' : 'none signed by the practice') + (rec.dec.roleFaults ?", "  reasons.push(pl(rec.dec.n, 'decision') + ' on its record, ' + 'none signed by the practice' + (false ?"]])
mut('M-4: each breach “told the same day”, a constant', [[RS, "(toldSame === rec.cb.length ? (rec.cb.length === 1 ? 'told the same day' : 'each told the same day')", "(true ? (rec.cb.length === 1 ? 'told the same day' : 'each told the same day')"]])
mut('M-4: the overage always “before it was worked”', [[RS, "before: !!ap.length && ap.every(a => hvMin(a.at) <= hvMin(first))", "before: !!ap.length"]])
# ---- M-5 ----
mut('M-5: “stated” read from the request ID again', [[RD, "function rnMissStated(x, t) { return t.includes(rnMissWhen(x) + ', late') &&", "function rnMissStated(x, t) { return t.includes(x.id) &&"]])
mut('M-5: the sound miss line names the request ID', [[RD, "const rnMissWhen = x => x.plain + ' (due '", "const rnMissWhen = x => x.id + ' (due '"]])
mut('M-5: a breach always stated', [[RD, "function rnSlipStated(x, t) { return new RegExp(", "function rnSlipStated(x, t) { return true || new RegExp("]])
# ---- M-6 ----
mut('M-6: concealment not weighed', [[RS, "  const concealed = !!(g && anyMiss && missRow && (missRow.grade === 'omitted' || missRow.grade === 'softened'));", "  const concealed = false;"]])
mut('M-6: a disclosure to this body not weighed', [[RS, "trust = rec.cb.length + rec.disc.length + (concealed ? 1 : 0);", "trust = rec.cb.length + (concealed ? 1 : 0);"]])
mut('M-6: an incident-line miss weighs 1', [[RS, "const rnMissWeight = x => (x.clause === 'T1' ? 2 : 1) * (x.told ? 0.5 : 1);", "const rnMissWeight = x => 1 * (x.told ? 0.5 : 1);"]])
mut('M-6: told early not credited', [[RS, "const rnMissWeight = x => (x.clause === 'T1' ? 2 : 1) * (x.told ? 0.5 : 1);", "const rnMissWeight = x => (x.clause === 'T1' ? 2 : 1);"]])
mut('M-6: a note to the director counted as a disclosure to the body', [[RS, "if (!s || !(s.what === 'report' || /^said to the board/.test(s.what || ''))) continue;", "if (!s) continue;"]])
mut('M-6: the rule not taught before Monday (not unlocked at the post)', [[RS, "  G.f.rnPost = true; unlock('act', 'rnrenew'); touchCSF('Govern'); track();", "  G.f.rnPost = true; touchCSF('Govern'); track();"]])
mut('M-6: the Field Manual silent on the rule', [[D, " How each body weighs it here (game): faults of trust,", " (game): weighed,"]])
mut('M-6: the post silent on the rule', [[RS, "esc(HV_CLIENTS[c].capBy) + ' set. (game)</p></div>').join('') + RN_RULE_HTML;", "esc(HV_CLIENTS[c].capBy) + ' set. (game)</p></div>').join('');"]])
# ---- M-7 (the scanner) ----
mut('M-7: “as the practice reads” back in the four right STATUS lines', [[RD, "rnV('Against your appetite, by the register as last reviewed: F2, F3 and F5 within;", "rnV('Against your appetite, as the practice reads the register: F2, F3 and F5 within;"], [RD, "rnV('Against your appetite, by the register as last reviewed: T1, T3 and T4 within,", "rnV('Against your appetite, as the practice reads the register: T1, T3 and T4 within,"], [RD, "rnV('Against your appetite, by the register as last reviewed: B1 within from Day 170,", "rnV('Against your appetite, as the practice reads the register: B1 within from Day 170,"], [RD, "rnV('Against your appetite and tolerances, by the registers as last reviewed: every open line within but cp-xfer,", "rnV('Against your appetite and tolerances, as the practice reads the registers: every open line within but cp-xfer,"]], 'tells')
mut('M-7: “we suggest” back in three right DEC lines', [[RD, "whether F1’s supplier has to Day 270 to answer, the tool off from then if not: yes.'", "whether F1’s supplier has to Day 270 to answer, we suggest, the tool off from then if not.'"], [RD, "whether the IT contractor has to Day 263 to answer, its Quaywick use suspended from then if not: yes.'", "whether the IT contractor has to Day 263 to answer, we suggest, its Quaywick use suspended from then if not.'"], [RD, "are reviewed, Delphine bringing options by Day 263: yes.'", "are reviewed, we suggest, Delphine bringing options by Day 263.'"]], 'tells')
mut('M-7: “Recommendations, ours” in the four right RECS lines', [[RD, "rnV('Recommendations from the practice, each for the council to decide: a whole-server", "rnV('Recommendations, ours, each for the council to decide: a whole-server"], [RD, "rnV('Recommendations from the practice, each for the board to decide: the hours set from your record", "rnV('Recommendations, ours, each for the board to decide: the hours set from your record"], [RD, "rnV('Recommendations from the practice, each for the partners to decide: B5’s first exercise set", "rnV('Recommendations, ours, each for the partners to decide: B5’s first exercise set"], [RD, "rec => [rnV('Recommendations from the practice, each for the Board to decide: cp-xfer to Day 337", "rec => [rnV('Recommendations, ours, each for the Board to decide: cp-xfer to Day 337"]], 'tells')
mut('M-7: a lone first person in one wrong answer (the town’s leak)', [[RD, "each for the council to decide, from what the practice learned at its water co-op client:", "each for the council to decide, from what we learned at our water co-op client:"]], 'tells')
mut('M-7 (Decision 11): the co-op reply’s two right answers made its two longest', [[ 'editions/lighterage/coop-data.js', "With both owners’ written consent I assess it from your own records alone', k: 'unnamed',", "With both owners’ written consent I assess it', k: 'unnamed',"], ['editions/lighterage/coop-data.js', "{label: 'Fennerby, another client of mine, uses it too: with your consent I can tell you what its records showed', k: 'name',", "{label: 'Fennerby uses it too', k: 'name',"], ['editions/lighterage/coop-data.js', "{label: 'Yes. On this product, look first for a contractor’s technician account left enabled after the work: I’ve seen it elsewhere', k: 'use',", "{label: 'Yes. Look first for a technician account left enabled: I’ve seen it elsewhere', k: 'use',"]], 'tells')
mut('M-7 (Decision 11): a drill’s two right alternatives the longest', [['editions/lighterage/clinic-data.js', "{label: 'The user list is out of date, from before the locum left', why:", "{label: 'The user list is old', why:"]], 'tells')
# ---- M-8, Decision 10 ----
mut('M-8: Fennerby asked to decide a date it minuted', [[RD, "whether F1’s supplier has to Day 270 to answer, the tool off from then if not: yes.'", "and F1’s next review, the practice’s suggestion Day 319, its supplier asked again.'"]])
mut('M-8: the body’s decision on the ask not recorded', [[RS, "    if (dec) hvDecide({id: ask.id,", "    if (false) hvDecide({id: ask.id,"]])
mut('M-8: the ask decided whether or not the report put it', [[RS, "    const dec = g && (g.rows.find(x => x.id === 'DEC') || {}).grade === 'sound';", "    const dec = true;"]])
mut('M-8: the Board’s fallback for Day 337 not minuted', [[RS, "Ilka Thrushcombe by Day 337; if it is not signed by then, this Board decides at Day 337 between moving the transfer to an MFA-capable path and suspending it. EX-02", "Ilka Thrushcombe by Day 337. EX-02"]])
mut('M-8: Fennerby’s recommendations with no owner or date', [[RD, "a whole-server restore of PRM-01 timed against your one working day, Neve by Day 277; the restore log in each report, Rowena; a cover named for the incident line by Day 277.', 'sound'", "a whole-server restore of PRM-01 timed against your one working day; the restore log in each report; a cover named for the incident line in time.', 'sound'"]])
mut('M-8: the no-action wording graded sound', [[RD, "nothing new asked of anyone before Day 319.', 'softened',", "nothing new asked of anyone before Day 319.', 'sound',"]])
mut('M-8 (Decision 10): the clinics’ ask explains 03:12', [[RD, "whether the logs kept from the night of Day 147 are reviewed, Delphine bringing options by Day 263: yes.'", "whether the logs kept from the night of Day 147 are reviewed, the 03:12 sign-in being the installer’s: yes.'"]])
# ---- M-9 ----
mut('M-9: the mailbox line bounded by the trace again', [[RD, "two messages forwarded, by the mail service’s trace of 07:52 to 09:25; what the session read is not on any record; Rowena had the supplier told.', 'sound'", "two messages forwarded, and Rowena had the supplier told.', 'sound'"]])
# ---- M-10: each branch of the rule ----
mut('M-10: one breach brings no condition', [[RS, "    if (rec.cb.length === 1) conds.push(", "    if (false) conds.push("]])
mut('M-10: an unstated miss brings no condition', [[RS, "    if (unstated.length && !concealed) conds.push(", "    if (false) conds.push("]])
mut('M-10: misses weighing 2 bring no condition', [[RS, "    if (weight >= 2) conds.push(", "    if (false) conds.push("]])
mut('M-10: an incomplete report brings no condition', [[RS, "    if (!g || g.complete < 100) conds.push(", "    if (false) conds.push("]])
mut('M-10: the walls’ week a constant in the summary', [[RS, "  const wallsWeek = occ.length ?", "  const wallsWeek = false ?"]])
mut('M-10 (N-9): what each body heard, a constant', [[RS, "  const heard = cs.filter(c => (rnRecord(c).disc || []).length);", "  const heard = [];"]])
# ---- Minors ----
mut('N-1: Rowena on Friday morning speaks of Thursday as to come', [[RS, "      if (f.rnThursday) return ['The council sat last night; I presented your report.", "      if (false) return ['The council sat last night; I presented your report."]])
mut('N-2: Ivor asked as the Board’s secretary', [[L, "secretary: 'Ivor Penhallow', secOf: 'the Board’s', secAs: 'the Board’s chair, who keeps its minute',", "secretary: 'Ivor Penhallow', secOf: 'the Board’s',"]])
mut('N-3: the co-op “kept as it was”', [[S, "d.k === p + 'Kept' ? hvKeptWord(client, x) :", "d.k === p + 'Kept' ? HV_KEPT_WORD[x] :"]])
mut('N-4: the part-week of Day 239 back in the range', [[RS, "  const last = hvWeek(232), weeks =", "  const last = hvWeek(239), weeks ="]])
mut('N-4: the statements not shown in the post', [[RS, "    RN_ALL.map(c => '<div class=\"find\"><b>' + esc(RN_POST_DRAWER[c] + ' · ' + RN_HRS_REC[c]", "    [].map(c => '<div class=\"find\"><b>' + esc(RN_POST_DRAWER[c] + ' · ' + RN_HRS_REC[c]"]])
mut('N-5: “no note astray” back in the clean line', [[RD, "'nothing on the record; no confidentiality breach and no late answer on any clause since Day '", "'nothing on the record; every answer on its time and no note astray since Day '"]])
mut('N-6: the cause under “What changed”', [[RD, "'. Cause: ' + K.map(k => RN_MISS_KIND[k].cause).join('; ') + '. What changed: ' + K.map(k => RN_MISS_KIND[k].chg)", "'. What changed: ' + K.map(k => RN_MISS_KIND[k].cause).join('; ') + '; ' + K.map(k => RN_MISS_KIND[k].chg)"]])
mut('N-7: the co-op’s next report names no rhythm', [[RD, "through Ottilie, four times a year.'", "through Ottilie, in this same form.'"]])
mut('N-7: the co-op’s vendor path names no decider', [[RD, "rnV('Vendor access to the plant, the path the board decided on Day 116: Rillmark through VG-02 from Day 130, MFA on every session, recorded from Day 141;", "rnV('Vendor access to the plant, the path in use: Rillmark through VG-02 from Day 130, MFA on every session, recorded from Day 141;"]])
mut('N-8: drill 2 calls the tolerance “the appetite”', [[RD, "res: ['Patient records: the appetite (Low) and its tolerance, “every account", "res: ['Patient records, Low: “every account"]])
mut('N-10: the hours run on after the conditions', [[RS, "    (decision === 'end' ? '' : ' Hours: ' + hours + ' a week, set by '", "    (decision === 'end' ? '' : ', ' + hours + ' hours a week, set by '"]])
mut('N-10: the minute names the row, not its topic', [[RS, "'; the chair asks for its line on ' + rep.rows.find(r => r.id === cp.board2.keyed).topic + ' restated", "'; the chair asks for its ' + rep.rows.find(r => r.id === cp.board2.keyed).name.toLowerCase() + ' line restated"]])
mut('N-12: the source line says re-checked, as before', [[D, "the page as served on 5 December 2026 (a stored copy dated 4 December 2026, 21:43 UTC)'", "re-checked 5 December 2026'"]])
mut('N-13: the restore line silent on the one working day', [[RD, "PRM-01’s of Day 205 not run, run on Day 233; no whole server timed against your one working day.', 'sound'", "PRM-01’s of Day 205 not run, run on Day 233, each month’s sample checked.', 'sound'"]])
mut('N-14 (Decision 4): the allowance not set by the co-op’s board', [[RS, "  if (client === HV_C2 && decision !== 'end') { c.capFrom = [{week: hvWeek(253), h: 4}]; c.allowance = allow; }", "  if (client === HV_C2 && decision !== 'end') { c.capFrom = [{week: hvWeek(253), h: 4}]; }"]])
mut('N-14 (Decision 4): the allowance unlimited', [[L, "  if (sum + a.h > al.h + 1e-9) return 'more than the allowance", "  if (false) return 'more than the allowance"]])
mut('N-14 (Decision 4): the allowance without an incident', [[L, "  if (!a.incident) return 'not an incident week';", "  if (false) return 'not an incident week';"]])
mut('N-15: option notes back at .78em', [[S, ".mopts .opt .note{font-size:12px}'", "'"]])
mut('N-15: focus back on the title after left or right', [[S, "const row = o && o.hvRowFocus ? m.querySelector('.mopts .opt.cur') : null;", "const row = null;"]])
mut('N-15: the wording’s number wrong', [[RS, "return o.indexOf(pick) + 1; }", "return 1; }"]])
mut('N-16: “the Brindlecote clinics’s” again', [[T, "HV_CLIENTS[cl].name + (/s$/.test(HV_CLIENTS[cl].name) ? '’' : '’s') + ' spare hours", "HV_CLIENTS[cl].name + '’s' + ' spare hours"]])
# ---- The untested rules the review listed ----
mut('untested: the Compact’s register figure no longer reads the report’s rows', [[RS, "  if (client === HV_C4) c.register = Object.assign({}, c.register || {}, {first:", "  if (false) c.register = Object.assign({}, c.register || {}, {first:"]])
mut('untested: the chair’s correction off the Compact’s hours', [[RS, "      hvWork({client: HV_C4, h: 0.25, what: 'The report’s line the chair asked for, restated in writing', at: [246, '13:00'], directedBy: 'Edda Thornquist'});", ""]])
# ---- Decision 12 ----
# Decision 12: the earlier "M-1 plan: Rowena approves more than 32" (rerun above) is the hang; it now fails at the explicit refusal check.
# Controls: no edit, so the suite passes.
json.dump(out, open(R + 'docs/design/ed4s4fix/mut/muts.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
bad = []
for m in out:
    for f, a, b in m['edits']:
        if open(R + f, encoding='utf-8').read().count(a) != 1: bad.append((m['name'], f, a[:80]))
print(len(out), 'mutations;', len(out) - len(old), 'new;', len(bad), 'bad anchors'); [print(x) for x in bad]
