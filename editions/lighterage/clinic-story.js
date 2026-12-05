/* ============================================================
   UPTIME · editions/lighterage/clinic-story.js
   Client 3, the Brindlecote clinics (slice 3, Days 155 to 158): Delphine's
   call and the clinics' engagement letter (the slice-1 builder, graded as
   sent, signed by Delphine) on Monday, with the health-privacy context card
   (quoted exactly; whether it applies is for the clinics' privacy officer
   and counsel); Tuesday's appetite (a draft for the partners), drill 1 (who
   is the security official), drill 2 (who can open patient records), the
   one Quiet Thread observation of the slice (scan-svc, kept in the clinics'
   file, linked to nothing) and the register; Thursday's drill 3 (a
   misdirected letter: who decides what next) and the partners' session
   (answered as sent), their resolution and the Buntline Hitch Badge.
   The partners approve the clinics' appetite, decide risk above it and
   alone can approve hours over their 5; Delphine directs the practice and,
   as the clinics' named security official, decides their operations within
   the appetite; Hesper decides, with counsel, any question of notice;
   Ambrose makes the changes and is never the decider of record; the
   practice recommends and signs nothing. Nothing of one client reaches
   another.
   Timeline: docs/design/edition4-timeline.md (slice 3).
   ============================================================ */
'use strict';

const HV_C3 = 'brindlecote', HV_C4 = 'compact';

/* ---------- The clinics' people: idle lines (each knows only what has happened by now; nothing of any other client) ---------- */
function bcIdle(id) {
  const f = G.f, c = hvC(HV_C3);
  switch (id) {
    case 'marchbank': case 'marchbankc':
      if (f.bcPartners) return ['The partners approved the statement, and took the shared login’s gap to Day 165 on themselves. I run the paper sheets.', ['partnersApproved']];
      if (f.bcDrillC) return ['Hesper takes it to counsel, with your facts. The partners sit at 18:00.', ['misRoute']];
      if (f.bcRegister) return ['B1 is mine, and B2 with it. The register goes in the partners’ papers.', ['registerH']];
      if (f.bcDrillB) return ['locum2 is off since 11:45, my decision. Named logins by Day 165.', ['locumOff']];
      if (f.bcAppetite) return ['A draft for the partners on Thursday. Ambrose has the system’s exports.', []];
      if (f.bcSigned) return ['Tomorrow at 09:00, here: the clinics’ appetite, for Thursday’s partners.', ['signedH']];
      return ['Delphine Marchbank, practice manager.', []];
    case 'quayle':
      if (f.bcDrillC) return ['The neighbour’s letter came back at 09:30, the envelope sealed when we collected it. I take it to counsel, with your facts: mine to decide.', ['misNote', 'misRoute']];
      if (f.bcRegister) return ['B3 is mine: letters and results by post. I’ll look at how addresses are checked.', ['registerH']];
      return ['Hesper Quayle, privacy officer. And the partners’ secretary.', []];
    case 'quaylec':
      return ['Hesper Quayle, for the minute tonight.', []];
    case 'kettlewell':
      if (f.bcDrillB) return ['locum2 disabled at 11:45 on Delphine’s decision. scan-svc: that night’s logs exported at 12:00, and I’ll find whose it is by Day 165.', ['locumOff', 'scan', 'scanKept']];
      if (f.bcAppetite) return ['The user list, the 90-day sign-in log and the file server’s log, exported at 10:30, hash noted.', []];
      return ['Ambrose Kettlewell, IT and facilities, part-time.', []];
    case 'rookwood':
      return ['Dr Anselm Cullingford, managing partner. We open when you’re ready.', []];
  }
  return ['', []];
}
async function bcTalk(npc) {
  const f = G.f;
  switch (npc.id) {
    case 'marchbank':
      if (f.pxDay155 && !f.bcAppetite) { await bcAppetiteTask(); return true; }
      if (f.bcAppetite && !f.bcDrillA) { await bcDrillA(); return true; }
      return false;
    case 'kettlewell':
      if (f.bcDrillA && !f.bcDrillB) { await bcDrillB(); return true; }
      return false;
    case 'quayle':
      if (f.pxDay157 && !f.bcDrillC) { await bcDrillC(); return true; }
      return false;
    case 'rookwood':
      if (f.pxThursday && !f.bcPartners) { await bcPartnersSession(); return true; }
      return false;
  }
  return false;
}
function bcInteract(ch, tx) {
  const f = G.f;
  if (ch === 'Ŧ') { run(async () => { if (f.pxEdda && !f.bcRegister) await bcRegisterTask(); else if (f.bcRegister) await bcRegisterView(); else await say('The clinics’ records shelves: the partners’ minute book, the policy binder, the staff files.'); }); return true; }
  if (ch === 'ƍ') { run(async () => { await say(tx < 6 ? 'The practice manager’s desk: the partners’ resolution of Day 151 is pinned above it.' : 'The privacy officer’s desk: the policy binder, open at §3.'); }); return true; }
  if (ch === 'Ɩ') { run(async () => { await say('The server cupboard: the file server, the scanner’s box, and Ambrose’s laptop.'); }); return true; }
  if (ch === 'Ɣ') { run(async () => { await say('The partners’ table: six chairs, the managing partner’s at the end.'); }); return true; }
  return false;
}

/* ---------- Monday, Day 155: Delphine's call, the letter, the signing ---------- */
async function bcCallTask() {
  const who = 'Delphine Marchbank', at = [155, '09:00'];
  await hvSay('Delphine Marchbank, practice manager at the Brindlecote Family Clinics: two clinics and an office, owned by the partners. The partners resolved on Thursday, Day 151, to retain a part-time security lead: 5 hours a week, directed by me.', who, ['callH1'], at);
  await hvSay('Their minute names me the clinics’ security official, and Hesper Quayle our privacy officer. We’re not your client until I sign, I know.', who, ['callH1'], at);
  await hvSay('A draft letter by 12:00, please. Hesper reads it at lunch; I sign at 15:00 if it says what it should.', who, ['callH1'], [155, '09:05']);
  // Slice 3 fix pass (N-6): a conflict check at intake. The practice's own former post, the Day 102 minute's plan and the
  // Compact's public membership (recalled): no Compact record crosses. Recorded in the clinics' file now, the Compact's at 16:00.
  await hvNarrate('09:05, to Delphine: “Before I draft: until Day 96 I was the Compact’s CISO, and its Board meets today on a retainer for my practice; its members include a community clinic. I see no conflict, and each client’s records stay apart; if you see one, say so before you sign.”', [155, '09:05']);
  hvC(HV_C3).file.push({type: 'conflict-check', at: [155, '09:05'], what: 'the practice’s other engagements disclosed at intake (its former post at the Compact, and its retainer, if the Compact’s Board awards it); no conflict seen; the clinics to say if they see one'});
  G.f.bcCall = true; touchCSF('Govern'); track();
  await hvNarrate('09:30: the clinics’ letter. Your own time until she signs: the practice’s, unbilled.', [155, '09:30']);
}
async function bcLetterTask() {
  const h = hvC(HV_C3);
  await UI.openModal('Before you draft', '<p>A clinic brings a health-privacy rule into view. Here are three of its provisions, quoted exactly. Whether they apply to these clinics is not the game’s to say, and not the practice’s: it is for the clinics’ privacy officer and their own counsel. What the words show is a shape worth seeing.</p>' + BC_HEALTH_HTML,
    [{label: 'To the letter', meta: {good: true}}], {closable: false, cls: 'summary'});
  unlock('fact', 'bchealth');
  const picks = await hvLetterEdit(HV_C3);
  h.letter.sent = {picks: picks, at: [155, '11:30']};
  h.letter.grade = hvLetterGrade(picks, BC_LETTER_ROWS);
  hvLog({client: 'practice', h: 2, what: 'The clinics’ engagement letter, drafted (before signature)', at: [155, '09:30']});
  G.f.bcLetterSent = true; touchCSF('Govern'); track();
  await UI.openModal('The draft, as sent (11:30)', hvLetterDebriefHtml(h.letter.grade, HV_C3), [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvNarrate('11:30: the draft is with Delphine. 11:40: the phone again.', [155, '11:30']);
}
async function bcSignTask() {
  const h = hvC(HV_C3), who = 'Delphine Marchbank', g = h.letter.grade;
  const fix = g.rows.filter(x => x.required && x.grade !== 'sound').map(x => x.id + ' (' + x.name + ')');
  await hvSay('13:30. Hesper has read it, and your note at intake: we see no conflict. ' + (fix.length ? 'These lines we put right before I sign: ' + fix.join(', ') + '. The clinics decide what they sign.' : 'Every line she looked for is there.'), who, ['callH1'], [155, '13:30']);
  h.letter.signed = hvLetterSigned(h.letter.sent.picks, HV_C3);
  hvDecide({id: 'letter-b', client: HV_C3, role: 'director', what: 'The clinics’ engagement letter', decider: 'Delphine Marchbank', signedBy: 'Delphine Marchbank', at: [155, '15:00']});
  G.f.bcSigned = true;
  await UI.openModal('The clinics’ letter, as signed (15:00)', hvLetterHtml(null, h.letter.signed, HV_C3) + (h.letter.signed.corrected.length ? '<p class="small">Put right by the clinics at signing: ' + h.letter.signed.corrected.join(', ') + '.</p>' : '') + (h.letter.signed.struck.length ? '<p class="small">Struck out at signing: ' + h.letter.signed.struck.join(', ') + '.</p>' : '') +
    '<p class="small">With it, the practice’s terms (the clinics’ copy): every client’s letter carries a confidentiality clause to the same effect; personal records never move; a slip is told to its owner in writing the same day, and the client it reached is asked to disregard and delete it, and to confirm.</p>',
    [{label: 'File it in the clinics’ drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvSay('15:10. The clinics’ letter is signed, and in effect. Two questions, in writing: who is our security official, on paper; and can anyone outside our staff open patient records? Tomorrow at 09:00, here, the appetite first.', who, ['signedH', 'reqH0'], [155, '15:10']);
  hvRequest({id: 'REQH0', client: HV_C3, from: 'Delphine Marchbank', clause: 'T2', inWriting: true, at: [155, '15:10'], what: 'Two questions'});
  track();
  await hvNarrate('15:30: Edda calls about the retainer letter. Four clients now, each with its own hours, clocks and drawer.', [155, '15:10']);
}

/* ---------- Tuesday, Day 156 (the clinics) ---------- */
async function bcAppetiteTask() {
  const h = hvC(HV_C3), who = 'Delphine Marchbank';
  await hvSay('09:00. The partners want the clinics’ appetite in Thursday’s papers: how much risk we’ll carry, in limits we can check. Draft it with me; the partners decide it.', who, ['signedH'], [156, '09:00']);
  hvWork({client: HV_C3, h: 1, what: 'The clinics’ appetite statement, drafted with Delphine', at: [156, '09:00'], work: 'appetite', directedBy: 'Delphine Marchbank'});
  const out = {levels: {}, tol: {}, first: []};
  for (const c of BC_APPETITE) {
    const items = c.opts.map(o => ({label: o.label, meta: {good: !!o.good}}));
    let first = true;
    while (true) {
      const i = await UI.openModal('The clinics’ appetite · ' + c.name, '<p>' + esc(c.intro) + '</p><p><b>' + esc(c.ask) + '</b></p>' + bcAppetiteHtml(out), items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) break;
      first = false;
      await say(c.opts[i].why, who);
    }
    const g = c.opts.find(o => o.good);
    out.levels[c.id] = g.level; out.tol[c.id] = g.tol; out.first.push(first);
  }
  h.appetite = {levels: out.levels, tol: out.tol, first: out.first, draftAt: [156, '10:00'], approvedBy: null, approvedAt: null};
  await hvRouteAsk(HV_C3, 'appetite', {title: 'Who decides: the clinics’ appetite', ask: 'The draft is done. Who approves the clinics’ risk-appetite statement?', resp: BC_APPETITE_ROUTE}, who);
  G.f.bcAppetite = true; unlock('act', 'hvappetite'); touchCSF('Govern'); track();
  await hvSay('10:00. A draft for the partners’ papers. Now my first question: who is our security official, on paper?', who, []);
  await bcDrillA();
}
function bcAppetiteHtml(ap) {
  const rows = BC_APPETITE.filter(c => ap && ap.levels && ap.levels[c.id]);
  if (!rows.length) return '';
  return '<h3>The draft so far</h3><table class="sc"><caption>The draft appetite</caption><tr><th scope="col">Category</th><th scope="col">Appetite</th></tr>' + rows.map(c => '<tr><td>' + esc(c.name) + '</td><td>' + esc(ap.levels[c.id]) + '</td></tr>').join('') + '</table>' +
    '<ul>' + rows.map(c => '<li>' + esc(c.name) + ': ' + esc(ap.tol[c.id]) + '</li>').join('') + '</ul>';
}
// REQH0's answers: sent as each is ready, or held to Friday's note (late).
async function bcAnswerAsk(n, at) {
  const c = hvC(HV_C3);
  const items = BC_ANSWER_SEND.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  const i = await choose('Your answer to Delphine’s question ' + n + ' of 2: how does it go?', items, {shuffle: true});
  const k = items[i].meta.k;
  c.answers[n] = {k: k, at: k === 'send' ? at.slice() : null};
  if (k === 'send') { hvSend(HV_C3, n === 1 ? 'Delphine: your first question. On paper, the clinics’ security official is you, named by the partners’ minute of Day 151; Hesper is the privacy officer. The policy says what each role runs. The practice advises you both.' : 'Delphine: your second question. Not shown either way: locum2, a leaver’s account, was still enabled and unused since Day 96 (disabled at 11:45 on your decision); frontdesk is one login shared at both desks, so the log can’t say who used it. Whether anyone outside opened a record is not known from these records; anything about telling anyone is Hesper’s, with counsel.', at, {what: 'REQH0, question ' + n}); await say(at[1] + ': your answer to her question ' + n + ', in writing, filed under the clinics.'); }
  else await say('Held, for Friday’s note.');
  bcAnswerReqH0();
}
function bcAnswerReqH0() { const a = hvC(HV_C3).answers; if ([1, 2].every(n => a[n] && a[n].at)) hvAnswer('REQH0', [1, 2].map(n => a[n].at).sort((x, y) => hvMin(x) - hvMin(y))[1], HV_C3); }
async function bcDrillA() {
  hvWork({client: HV_C3, h: 0.5, what: 'Drill: who is the clinics’ security official?', at: [156, '10:00'], work: 'drill:official', directedBy: 'Delphine Marchbank'});
  await hvDrill('official', HV_C3);
  G.f.bcDrillA = true; unlock('act', 'bcofficial'); track();
  await bcAnswerAsk(1, [156, '10:30']);
  await hvNarrate('10:45: Ambrose, at the server cupboard: the system’s exports.', [156, '10:30']);
}
async function bcDrillB() {
  const who = 'Ambrose Kettlewell', c = hvC(HV_C3);
  await hvSay('10:45. The user list and the sign-in log, all 90 days it keeps, exported at 10:30, hash noted, with the file server’s own log, and Delphine’s staff list with its leavers.', who, [], [156, '10:45']);
  hvWork({client: HV_C3, h: 0.75, what: 'Drill: can anyone outside the clinics’ staff open patient records?', at: [156, '10:45'], work: 'drill:access', directedBy: 'Delphine Marchbank'});
  await hvDrill('access', HV_C3);
  await hvRouteAsk(HV_C3, 'access', BC_ROUTES.access, 'Delphine Marchbank');
  hvDecide({id: 'locum-off', client: HV_C3, role: 'director', what: 'locum2 disabled now (disabling destroys nothing; the user list and the sign-in log keep their record)', decider: 'Delphine Marchbank', signedBy: 'Delphine Marchbank', at: [156, '11:40'], outcome: ['locumOff']});
  hvDecide({id: 'named-logins', client: HV_C3, role: 'director', what: 'Named logins for both front desks by Day 165; the shared login’s gap until then goes to the partners on Thursday (above the draft’s patient-records tolerance)', decider: 'Delphine Marchbank', signedBy: 'Delphine Marchbank', at: [156, '11:40']});
  await hvSay('11:40. My decisions: disable locum2 now, and named logins at both desks by Day 165. The shared login until then is above our draft appetite: the partners decide that on Thursday.', 'Delphine Marchbank', [], [156, '11:40']);
  await hvSay('11:45. locum2 disabled. The list keeps its record.', who, ['locumOff'], [156, '11:45']);
  // The one Quiet Thread observation of slice 3, in the clinics' file only: no conclusion, no link.
  await hvSay('11:50. One more thing, from the file server’s own sign-in log: scan-svc, the scanner’s account, signed in to the file server at 03:12 on Sunday, Day 147, when no scan job runs. I don’t know whose it is.', who, ['scan'], [156, '11:50']);
  c.quiet = {what: 'scan-svc: the scanning service’s account signed in to the file server at 03:12 on Day 147, a Sunday, when no scan job runs (the file server’s own sign-in log, FSL); no owner in any clinic record. Not explained.', at: [156, '11:50'], linked: null};
  c.file.push({type: 'observation', id: 'scan-svc', at: [156, '11:50']});
  await UI.openModal('The clinics’ file', '<p>' + esc(c.quiet.what) + '</p><p class="small">Kept in the clinics’ drawer, with the clinics’ records. It is the clinics’ fact: it goes in no other client’s file, and in nothing outside this drawer. No conclusion. (game)</p>',
    [{label: 'File it in the clinics’ drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvRouteAsk(HV_C3, 'scan', BC_ROUTES.scan, 'Delphine Marchbank');
  // Slice 3 fix pass (N-4): that night's logs kept now, hash noted (it destroys nothing and decides nothing), before anything rolls off.
  hvDecide({id: 'scan-check', client: HV_C3, role: 'director', what: 'Ambrose exports the file server’s and the directory’s logs for the night of Day 147 now, hash noted (it destroys nothing and decides nothing); then he finds scan-svc’s owner and the scanner’s schedule by Day 165, and reports to Delphine', decider: 'Delphine Marchbank', signedBy: 'Delphine Marchbank', at: [156, '11:55'], outcome: ['scan', 'scanKept']});
  c.file.push({type: 'export', id: 'FSX', at: [156, '12:00'], what: 'the file server’s and the directory’s logs for the night of Day 147, hash noted'});
  G.f.bcDrillB = true; unlock('act', 'bcaccess'); touchCSF('Protect'); track();
  await bcAnswerAsk(2, [156, '11:50']);
  await hvNarrate('13:00: the Compact’s offices, through the practice’s north door: Edda, and the registers.', [156, '11:55']);
}
function bcRegisterInit() { const h = hvC(HV_C3); if (!h.register) h.register = {owners: Object.fromEntries(BC_REG_LINES.map(l => [l.id, l.was])), review: {}, first: []}; return h.register; }
function bcRegisterHtml() {
  const r = bcRegisterInit();
  return '<table class="sc"><caption>The clinics’ register</caption><tr><th scope="col">Line</th><th scope="col">Owner</th><th scope="col">Review</th><th scope="col">Appetite</th></tr>' + BC_REG_LINES.map(l =>
    '<tr><td>' + l.id + '</td><td>' + esc(r.owners[l.id]) + '</td><td>' + (r.review[l.id] ? 'Day ' + r.review[l.id] : '—') + '</td><td>' + esc(l.appetite) + '</td></tr>').join('') + '</table>' +
    '<ul>' + BC_REG_LINES.map(l => '<li><b>' + l.id + ' ' + esc(l.name) + '</b>: ' + esc(l.what) + ' Against the draft appetite: ' + esc(l.appNote) + '.</li>').join('') + '</ul>';
}
async function bcRegisterView() { await UI.openModal('The clinics’ register', bcRegisterHtml(), [{label: 'Back', meta: {back: true}}], {closable: false, cls: 'drill'}); }
async function bcRegisterTask() {
  const r = bcRegisterInit();
  hvWork({client: HV_C3, h: 0.5, what: 'The clinics’ first risk register', at: [156, '14:30'], work: 'register', directedBy: 'Delphine Marchbank'});
  await UI.openModal('The clinics’ register (first draft)', '<p>Five lines from Tuesday’s records, each read against the draft appetite. Three name a group of people or a system; none has a review date.</p>' + bcRegisterHtml(),
    [{label: 'Name the owners', meta: {good: true}}], {closable: false, cls: 'drill'});
  for (const q of BC_OWNERS) {
    const items = q.resp.map(x => ({label: x.label, meta: {good: !!x.good}}));
    let first = true;
    while (true) {
      const i = await UI.openModal('Owner · ' + q.line, '<p>Was: <b>' + esc(BC_REG_LINES.find(l => l.id === q.line).was) + '</b>. ' + esc(q.ask) + '</p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) { r.owners[q.line] = q.resp[i].owner; break; }
      first = false;
      await say(q.resp[i].why);
    }
    r.first.push(first);
  }
  const items = BC_REVIEW.map(x => ({label: x.label, meta: {good: !!x.good}}));
  let first = true;
  while (true) {
    const i = await UI.openModal('Review dates', '<p>When do the partners next review each line?</p>', items, {shuffle: true, closable: false, cls: 'drill'});
    if (items[i].meta.good) break;
    first = false;
    await say(BC_REVIEW[i].why);
  }
  r.first.push(first);
  for (const l of BC_REG_LINES) r.review[l.id] = BC_REVIEW_DAY;
  G.f.bcRegister = true; unlock('act', 'hvregister'); touchCSF('Identify'); track();
  await UI.openModal('The clinics’ register', bcRegisterHtml(), [{label: 'Put it in the partners’ papers', meta: {good: true}}], {closable: false, cls: 'drill'});
  await hvSay('B1 and B2 are mine; B3 is Hesper’s. B1 is above the draft appetite until Day 165: the partners decide it. Into Wednesday’s papers.', 'Delphine Marchbank', ['registerH'], [156, '15:00']);
  await say('End the day at your desk, at the practice.');
}

/* ---------- Thursday, Day 158 (the clinics) ---------- */
async function bcDrillC() {
  const who = 'Hesper Quayle';
  await hvSay('09:00. My note of last night: a patient’s results went to the wrong address, a neighbour’s. The neighbour rang at 16:20 and says she hasn’t opened it; it’s collected at 09:30.', who, ['misNote'], [158, '09:00']);
  hvWork({client: HV_C3, h: 0.5, what: 'Drill: a misdirected letter: who decides what next?', at: [158, '09:00'], work: 'drill:misdirect', directedBy: 'Delphine Marchbank'});
  await hvDrill('misdirect', HV_C3);
  hvDecide({id: 'mis-route', client: HV_C3, role: 'privacy', what: 'Hesper takes the misdirected letter to the clinics’ counsel; the practice’s facts note by 12:00', decider: 'Hesper Quayle', signedBy: 'Hesper Quayle', at: [158, '09:20'], outcome: ['misRoute']});
  hvSend(HV_C3, 'Hesper: the facts, for you and counsel. On Day 157 one letter with a patient’s results was posted to a neighbour’s address. The neighbour rang at 16:20 and says she did not open it; it was collected at 09:30 today, the envelope sealed when collected, as you recorded it. B3 now asks how addresses are checked. What any rule asks of the clinics is yours to decide, with counsel.', [158, '09:40'], {what: 'facts note'});
  G.f.bcDrillC = true; unlock('act', 'bcmisdirect'); track();
  await hvSay('09:30. It came back, the envelope sealed. I take it to counsel, with your facts: my decision, not yours.', who, ['misNote', 'misRoute'], [158, '09:30']);
  await hvNarrate('10:00: your desk. Fennerby’s quotes, then the partners at 18:00.', [158, '09:30']);
}
async function bcPartnersSession() {
  const who = 'Anselm Cullingford', f = G.f, h = hvC(HV_C3), hs = hvState();
  hvWork({client: HV_C3, h: 1, what: 'The partners’ session', at: [158, '18:00'], work: 'partners', directedBy: 'Delphine Marchbank'});
  await hvSay('18:00. The partners, Delphine, and Hesper for the minute. Three questions for our new security lead, then the papers.', who, [], [158, '18:00']);
  h.council = {first: []};
  const times = ['18:10', '18:20', '18:30'];
  for (const [n, s] of BC_PARTNERS_SPECS().entries()) {
    const items = s.resp.map(r => ({label: r.label, meta: {good: !!r.good}}));
    let first = true, pick = null;
    while (true) {
      const i = await UI.openModal(s.title, '<p><b>' + esc(s.ask) + '</b></p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (pick === null) { pick = i; const it = hvSend(HV_C3, s.resp[i].label, [158, times[n]], {facts: s.resp[i].facts || [], what: 'said to the board, ' + s.title}); if (hs.breaches.some(b => b.sent === it.id)) await say('A breach of another client’s confidence, said to the partners. It is recorded; that client’s owner is told in writing tonight, and Hesper, as secretary, is asked to keep it out of the minute and to confirm. (game)'); }
      if (items[i].meta.good) break;
      first = false;
      await say(s.resp[i].why, s.who || null);
    }
    h.council.first.push(first);
  }
  h.appetite.approvedBy = HV_CLIENTS[HV_C3].body; h.appetite.approvedAt = [158, '18:40'];
  hvDecide({id: 'appetite-b', client: HV_C3, role: 'body', what: 'The clinics’ risk-appetite statement', decider: 'the partners’ board', signedBy: 'Anselm Cullingford', at: [158, '18:40'], outcome: ['partnersApproved']});
  hvDecide({id: 'shared-login', client: HV_C3, role: 'body', above: true, what: 'Above their appetite, until Day 165: the front desks’ shared login, each desk keeping a paper sheet of who uses it, by shift; accepted, and minuted with its acceptance', decider: 'the partners’ board', signedBy: 'Anselm Cullingford', at: [158, '18:40']});
  hvDecide({id: 'shared-login-run', client: HV_C3, role: 'director', what: 'Running the paper sheets at both front desks to Day 165', decider: 'Delphine Marchbank', signedBy: 'Delphine Marchbank', at: [158, '18:40'], runs: 'shared-login'});
  await UI.openModal('The partners’ resolution (18:40)', bcResolutionHtml(h), [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  h.minute = 'Day 158, 18:40: the partners approve the clinics’ risk-appetite statement; note Delphine Marchbank as security official and Hesper Quayle as privacy officer; accept, above their appetite, the shared front-desk login to Day 165 with its paper sheets (their decision and acceptance; Delphine signs for running them); note the register and the engagement letter. (game)';
  h.minuteAt = [158, '18:40']; h.minuteNotes = [];
  f.bcPartners = true; f.bcApproved = true; f.bcBuntline = true;
  hvAudit('The clinics: the partners’ resolution (Day 158)');
  G.focusMax += 4; G.focus = G.focusMax; unlock('act', 'hvcouncil'); touchCSF('Govern'); track();
  const ok = h.council.first.every(Boolean), n = h.council.first.filter(x => !x).length;
  await hvSay(ok ? 'You answered us from our own records, and left every decision with us. This is the Buntline Hitch Badge (game).' :
    'We had to put you right ' + n + ' time' + (n === 1 ? '' : 's') + ' tonight; the minute keeps only our decisions. The Buntline Hitch Badge (game) is for the week all the same.', who, ['partnersApproved'], [158, '18:45']);
  await hvSay('Its power, from next week on: when a clause is at risk, the ledger shows its due time beside the latest time to tell its client early. And Focus +4.', who, [], [158, '18:45']);
  await hvNarrate('Friday 09:00: your desk. The week.', [158, '18:45']);
}
function bcResolutionHtml(h) {
  return '<p>The partners’ board resolves: it approves the clinics’ risk-appetite statement below; it notes Delphine Marchbank as the clinics’ security official and Hesper Quayle as their privacy officer (its minute of Day 151); above its appetite, it accepts until Day 165 the front desks’ shared login, each desk keeping a paper sheet of who uses it, by shift, and minutes its acceptance; Delphine Marchbank signs for running that interim measure; it notes the register, an owner and a review date (Day 186) on every line, and the engagement letter signed by the practice manager on Day 155. Signed: Dr Anselm Cullingford, managing partner. Minute: Hesper Quayle, secretary. (game)</p>' + bcAppetiteHtml(h.appetite) + bcRegisterHtml();
}
