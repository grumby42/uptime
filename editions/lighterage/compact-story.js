/* ============================================================
   UPTIME · editions/lighterage/compact-story.js
   The Compact retainer and the triage week (slice 3, Days 155 to 159):
   Monday's post (the records of Days 118 to 154, each with its decider and
   date, read before anyone speaks of them), Ivor's call and the Board's
   minute of Day 155, the retainer letter (the slice-1 builder, graded as
   sent, signed by Edda for the Board), Edda's first-week request; Tuesday's
   registers at Edda's desk; Wednesday's triage: four clocks at once (an
   incident on Fennerby's line, the co-op's written request due at 10:00,
   Edda's reading due at 16:10, the clinics' answers due at 15:10) and Audra
   Finch's call, the practice's own order (harm first), the note telling
   Ottilie early, Fennerby's week after the incident (Rowena's priorities,
   inside the council's 8), Edda's decision on Audra's request, the co-op's
   reading, Edda's reading; the Triage & Directing Owners terminals;
   Thursday at the desk; Friday's notes and the week's summary ("Next:
   reports and renewals").
   One directing owner per engagement: under the retainer Edda directs; the
   Compact Board decides its appetite, risk above it and any hours over its
   10; Audra is the town's CIO, a member's officer: her request goes to Edda.
   The practice orders its own time, harm first, and tells a client early
   when a clause will be missed; each client decides its own priorities.
   Timeline: docs/design/edition4-timeline.md (slice 3).
   ============================================================ */
'use strict';

/* ---------- Objective (slice 3) ---------- */
function pxObjective(at) {
  const f = G.f, h = hvState();
  if (!f.pxPost) return at('Monday, Day 155, 08:30: your desk: the post.', 'hvpractice', 13, 6);
  if (!f.bcCall) return at('09:00: your desk. The phone.', 'hvpractice', 13, 6);
  if (!f.bcLetterSent) return at('09:30: your desk: the clinics’ engagement letter, due with Delphine Marchbank at 12:00.', 'hvpractice', 13, 6);
  if (!f.pxMinute) return at('11:40: your desk. The phone again.', 'hvpractice', 13, 6);
  if (!f.pxLetterSent) return at('12:00: your desk: the Compact’s retainer letter, due with Edda Thornquist at 14:00.', 'hvpractice', 13, 6);
  if (!f.bcSigned) return at('13:30: your desk: Delphine calls back about the clinics’ letter.', 'hvpractice', 13, 6);
  if (!f.pxSigned) return at('15:30: your desk: Edda calls about the retainer letter.', 'hvpractice', 13, 6);
  if (!f.pxDay155) return at('End the day at your desk.', 'hvpractice', 13, 6);
  if (!f.bcAppetite) return at('Tuesday 09:00: the clinics, through the practice’s south door: Delphine, and the clinics’ appetite.', 'hvclinic', 3, 2);
  if (!f.bcDrillA) return at('10:00: Delphine, at her desk: who is the security official?', 'hvclinic', 3, 2);
  if (!f.bcDrillB) return at('10:45: Ambrose Kettlewell, at the server cupboard, east: the system’s exports.', 'hvclinic', 17, 2);
  if (!f.pxEdda) return at('13:00: the Compact’s offices, through the practice’s north door: Edda, and the registers.', 'hvcompact', 3, 2);
  if (!f.bcRegister) return at('14:30: the clinics’ records shelves, north: their first register.', 'hvclinic', 13, 1);
  if (!f.pxDay156) return at('End the day at your desk, at the practice.', 'hvpractice', 13, 6);
  if (!f.pxTriage) return at('Wednesday 08:30: your desk: Ottilie’s reading, due at 10:00.', 'hvpractice', 13, 6);
  if (!f.pxIncident) return at('09:30: your desk: Hugh’s mailbox, from Neve’s exports.', 'hvpractice', 13, 6);
  if (!f.pxReqC5) return at('10:30: your desk: the co-op’s reading, now late.', 'hvpractice', 13, 6);
  if (!f.pxReading) return at('13:00: your desk: Edda’s reading of the registers, due at 16:10.', 'hvpractice', 13, 6);
  if (!f.pxDojoDone) return at('The practice’s terminals, south-west: Triage & Directing Owners, ' + (3 - h.dojo3.filter(Boolean).length) + ' left.', 'hvpractice', 3 + 2 * Math.max(0, h.dojo3.findIndex(x => !x)), 6);
  if (!f.pxDay157) return at('16:30: your desk: the clinics’ papers, out at 17:00.', 'hvpractice', 13, 6);
  if (!f.bcDrillC) return at('Thursday 09:00: Hesper Quayle, at the clinics: her note.', 'hvclinic', 7, 2);
  if (!f.pxThursday) return at('10:00: your desk: Fennerby’s quotes, against the requirement.', 'hvpractice', 13, 6);
  if (!f.bcPartners) return at('18:00: the clinics’ partners’ table: Dr Anselm Cullingford.', 'hvclinic', 5, 7);
  if (!f.pxSummary) return at('Friday 09:00: your desk: the week.', 'hvpractice', 13, 6);
  return {text: 'The week of Day 155 done. Next: reports and renewals.', done: true};
}

/* ---------- Idle lines in the week of Day 155: Edda and Audra, and every earlier client's people (each knows only what has
   happened by now, read from the post or the week itself; nothing of any other client) ---------- */
function pxIdle(id) {
  const f = G.f, now = hvNow(), cp = hvC(HV_C4), cc = hvC(HV_C2), au = cp.audra || {}, rd = cp.reading || {};
  const at = o => hvKnown(o, now);
  switch (id) {
    case 'thornquist':
      if (f.pxSummary) return ['Your first week’s note is with me. The Board sees your first report through me.', []];
      if (rd.sentAt && at('readingSent')) return ['Your reading of the registers is with me. Each decision on it is its owner’s, the chair’s or the Board’s: I’ll take them there.', ['readingSent']];
      if (au.decidedAt && at('audraDecided')) return [au.route === 'today' ? 'Audra’s request was mine to decide, and I decided: what you did goes to the town through me, off the retainer’s hours. My reading comes tomorrow by 16:00, as you offered.' : 'Audra’s request was mine to decide, and I decided: Friday, after my reading. The town signs its own answers.', ['audra', 'audraDecided']];
      if (f.pxEdda) return ['The registers are yours to read, not to decide. The four lines the Board carried today are on top. The reading is due Wednesday at 16:10, by the letter.', ['reqP1', 'm155']];
      if (f.pxSigned) return ['The retainer letter is signed. Your first reading of the registers is due Wednesday at 16:10.', ['signedP', 'reqP1']];
      return ['Edda Thornquist, shared-services director.', []];
    case 'finch':
      if (au.route === 'today' && !(au.decidedAt && at('audraDecided'))) return ['Thanks for taking it on. The town’s renewal is due Friday.', ['audra']];
      if (au.decidedAt && at('audraDecided')) return [au.route === 'today' ? 'Edda decided: it goes to the town through her. Fair enough.' : 'Edda’s decided: Friday, after her reading. The town signs its own answers.', ['audra', 'audraDecided']];
      return ['Audra Finch, CIO, for the town. I’ve asked Edda, as you said.', ['audra']];
  }
  return null;
}
// The week-3 lines of the earlier clients' people (called first from hvIdle and cpIdle once the week of Day 155 has begun).
function pxWeek3Idle(id) {
  const f = G.f, now = hvNow(), at = o => hvKnown(o, now), r5 = hvC(HV_C2).reqC5 || {};
  if (!f.pxStart) return null;
  const post = f.pxPost;
  switch (id) {
    case 'arkwell': case 'arkwellc':
      if (f.pxIncident) return ['The tabletop waits to the week of Day 162: my decision. Hugh’s mailbox is contained, the password-only sign-in off for every mailbox, and who outside is told is mine, on the attorney’s advice.', ['tabletopDeferred', 'call157', 'mailContain', 'pathClosed']];
      if (f.pxTriage) return ['Hugh’s mailbox: my decision at 09:10. Export first, then the rule comes off and the password is reset.', ['call157']];
      if (post) return ['The council kept F1 open on Day 137, my line. Thursday: the quotes, against the requirement.', ['min137', 'plan2']];
      return ['Rowena Arkwell, administrator.', []];
    case 'callard':
      if (f.pxIncident && at('pathClosed')) return ['The older sign-in that takes a password alone is off for every mailbox since 10:40, on Rowena’s decision. No other mailbox was reached.', ['call157', 'mailContain', 'pathClosed']];
      if (f.pxTriage && at('mailContain')) return ['Exported at 09:15, hash noted. Then the rule removed, his password reset, every session signed out at 09:25.', ['call157', 'mailContain']];
      if (f.pxTriage) return ['Exporting Hugh’s mailbox first, as Rowena decided. Then the rule.', ['call157']];
      if (post) return ['PRM-01 restored on Day 128, in the log. Rowena has it.', ['min137']];
      return ['Neve Callard. Accounts and backups, for Rowena.', []];
    case 'tremlett':
      if (f.pxTriage && at('holdBank')) return ['No change to their details. I rang them back on the number we hold: they never sent it.', ['call157', 'holdBank']];
      if (f.pxTriage) return ['The 11:00 run goes on the account on record. I’m calling them back on the number we hold.', ['call157']];
      return ['Hugh Tremlett, finance. F3 is mine: a call-back on every bank change.', []];
    case 'pollard':
      return [f.pxThursday ? 'Wenna Pollard, town clerk. The council sat on Thursday, with nothing of yours this week.' : 'Wenna Pollard, town clerk. The council sits on Thursday at 18:00, with nothing of yours this week.', []];
    case 'grisdale': case 'grisdalec':
      if (r5.thin && r5.sentAt && at('reqC5Sent')) return ['A short answer came at 09:55, and a fuller reading next week, it says. The board sits Thursday on what it has.', ['reqC5', 'reqC5Sent']];
      if (f.pxReqC5 && r5.sentAt && at('reqC5Sent')) return ['Your reading came, and it is in the papers. The board sits Thursday at 19:00; I present it.', ['reqC5', 'reqC5Sent']];
      if (r5.replyAt && at('ottReply')) return [r5.first === 'over' ? '13:00, I said, once you gave me a time. The papers go at 17:00.' : '13:00 is fine, I said. The papers go at 17:00.', ['reqC5', 'ottReply']];
      if (r5.silent && hvMin(now) >= hvMin([157, '10:05'])) return ['Nothing came at 10:00, and nobody told me why.', ['reqC5']];
      if (post) return ['Your reading for Thursday’s board is due Wednesday at 10:00, by the letter.', ['reqC5']];
      return ['Ottilie Grisdale, general manager.', []];
    case 'hollin':
      if (f.pxTriage) return ['VG-02 since Day 130: MFA on every session, and recorded since Day 141. I exported its log at 08:00, my first shift back.', ['reqC5', 'rec141']];
      if (post) return ['VG-02 since Day 130: MFA on every session, and recorded since Day 141. Its exports wait for me: Wednesday 08:00, my first shift back.', ['reqC5', 'rec141']];
      return ['Emrys Hollin, chief operator.', []];
    case 'tavener':
      if (post) return ['T3 to T5 carried to Day 186, with their owners. The gap ended on Day 144.', ['min144']];
      return ['Rhian Tavener, office manager.', []];
  }
  return null;
}
async function pxTalk(npc) {
  const f = G.f;
  switch (npc.id) {
    case 'thornquist':
      if (f.bcDrillB && !f.pxEdda) { await pxEddaTask(); return true; }
      return false;
  }
  return false;
}
function pxInteract(ch, tx) {
  const f = G.f;
  if (ch === 'Ǝ') { run(async () => { await say(f.pxEdda ? 'The registers cabinet: the risk register and the exception register, as Edda kept them acting, handed over through her.' : 'The registers cabinet: the Compact’s risk register and exception register.'); }); return true; }
  if (ch === 'ǂ') { run(async () => { await say('The Board table: one seat for each member’s representative, the chair’s at the head.'); }); return true; }
  if (ch === 'Ɗ') { run(async () => { await say(tx < 8 ? 'The shared-services director’s desk.' : 'The shared directory’s console: Beatriz’s desk.'); }); return true; }
  return false;
}

/* ---------- Monday, Day 155 (the practice) ---------- */
function pxPostHtml() {
  const t2 = hvC(HV_C2).conflict && hvC(HV_C2).conflict.route === 'cleared' ? PX_T2_TEXT.cleared : PX_T2_TEXT.other;
  const by = c => c === HV_C1 ? 'Fennerby’s drawer' : 'the co-op’s drawer';
  return '<p>The records filed in each client’s drawer since Day 117, read in order. The weeks between are told, not played: what was decided in them reaches you only here, each record with its decider and its date. (game)</p>' +
    PX_POST.map(p => '<div class="find"><b>' + esc(by(p.client) + ' · ' + p.rec + ' · Day ' + p.at[0] + ' (' + hvDayName(p.at[0]) + ') ' + p.at[1]) + '</b><p>' + esc(p.text.replace('PATH', t2)) + '</p><p class="small">Decider: ' + esc(p.decider) + (p.note ? '. ' + esc(p.note) : '') + '</p></div>').join('');
}
async function pxPostTask() {
  const h = hvState();
  await UI.openModal('Monday’s post (08:30)', pxPostHtml(), [{label: 'File each in its own drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  const t2 = hvC(HV_C2).conflict && hvC(HV_C2).conflict.route === 'cleared' ? 'cleared' : 'other';
  // The records' decisions, each with its decider and date (recorded as the post shows them; the practice signs none).
  hvDecide({id: 'requirement', client: HV_C1, what: 'The backup requirement approved as drafted, copies kept 35 days; quotes read against it before any purchase', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [120, '16:00'], outcome: ['req120']});
  hvDecide({id: 'ril-filed', client: HV_C2, what: 'Rillmark’s late answer filed as its statement; its lateness and §6 to the board; maint2 stays disabled', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [123, '14:00'], outcome: ['ril123']});
  hvDecide({id: 'gap2', client: HV_C2, above: true, what: 'Above its appetite, until VG-02’s recording passes: each vendor session watched live on EWS-01 and noted; accepted, and minuted with its acceptance (its recording failed its acceptance test)', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [130, '19:40'], outcome: ['gap2', 'reqC5']});
  hvDecide({id: 'gap2-run', client: HV_C2, what: 'Running the watched sessions until recording passes', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [130, '19:40'], runs: 'gap2'});
  hvDecide({id: 'review-137', client: HV_C1, what: 'The register reviewed: F2 within from Day 128 (PRM-01 restored on Day 128), tm-backup retired on Day 115, F3 within, F1 kept open to Day 228', decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [137, '18:40'], outcome: ['min137']});
  hvDecide({id: 'plan-2', client: HV_C1, what: 'The plan for the weeks of Days 141 to 168: in the week of Day 155, the quotes (3.5 h), the tabletop (2.5 h), the note', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [138, '09:00'], outcome: ['plan2']});
  hvDecide({id: 'gap-end', client: HV_C2, what: 'T1 within its appetite from Day 141 (on demand, MFA, recorded): the gap ended; T3 to T5 carried to Day 186', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [144, '19:40'], outcome: ['min144', 'rec141']});
  // Slice 3 fix pass (M-2): its evidence exists only from Wednesday 08:00 (Emrys's exports, his first shift back: ROTA).
  hvRequest({id: 'REQC5', client: HV_C2, from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [152, '10:00'], evidenceAt: [157, '08:00'], what: 'The reading of VG-02’s first four weeks, for the board’s papers'});
  h.post = {read: [155, '08:40'], t2: t2};
  G.f.pxPost = true; touchCSF('Govern'); track();
  await hvNarrate('09:00: the phone on your desk is ringing.', [155, '08:40']);
}
// 11:40: Ivor's call; the Board's minute of Day 155 (decided at 10:40).
async function pxMinuteTask() {
  await hvSay('Ivor Penhallow. The Board met at 09:00 and decided at 10:40: the retainer is yours, on the terms in the minute I’m sending now. Edda directs it. She wants the letter by 14:00, and signs at 16:00 once Noor has read it.', 'Ivor Penhallow', ['m155'], [155, '11:40']);
  await UI.openModal('The Compact Board, Monday, Day 155. Minute, 10:40', '<p>' + esc(PX_M155) + '</p><p>Decided by: the Compact Board. Signed: Ivor Penhallow, chair. (game)</p>',
    [{label: 'File it in the Compact’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  // Slice 3 fix pass (M-3): the minute's decisions on Charter's carried items, each with its decider and role.
  for (const [id, what, above] of [['m155-staff', 'Staff records join the privacy appetite, at Low', false], ['m155-xfer', 'cp-xfer’s acceptance, which breaks the privacy tolerance, carried to Day 246, its interim measures kept', true],
    ['m155-ex02', 'EX-02 (five service accounts) renewed to Day 246, its controls to be read again', false], ['m155-ex04', 'EX-04 (fin-ap) renewed to Day 246, its control to be checked again', false]])
    hvDecide(Object.assign({id: id, client: HV_C4, role: 'body', what: what, decider: 'the Compact Board', signedBy: 'Ivor Penhallow', at: [155, '10:40'], outcome: ['m155']}, above ? {above: true} : {}));
  hvDecide({id: 'm155-xfer-run', client: HV_C4, role: 'payroll', what: 'Running cp-xfer’s interim measures to Day 246', decider: 'Marit Quellan', signedBy: 'Marit Quellan', at: [155, '10:40'], runs: 'm155-xfer'});
  hvDecide({id: 'm155-ex04-run', client: HV_C4, role: 'payroll', what: 'Running EX-04’s control to Day 246', decider: 'Marit Quellan', signedBy: 'Marit Quellan', at: [155, '10:40'], runs: 'm155-ex04'});
  hvDecide({id: 'm155-ex02-run', client: HV_C4, role: 'director', what: 'Running EX-02’s controls to Day 246', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [155, '10:40'], runs: 'm155-ex02'});
  await UI.openModal('Before you draft: who is who', PX_RECALL_HTML(), [{label: 'To the letter', meta: {good: true}}], {closable: false, cls: 'summary'});
  unlock('act', 'pxdirects');
  G.f.pxMinute = true; track();
  await hvNarrate('12:00: the retainer letter. Your own time until Edda signs: the practice’s, unbilled.', [155, '11:50']);
}
async function pxLetterTask() {
  const h = hvC(HV_C4);
  const picks = await hvLetterEdit(HV_C4);
  h.letter.sent = {picks: picks, at: [155, '14:00']};
  h.letter.grade = hvLetterGrade(picks, PX_LETTER_ROWS);
  hvLog({client: 'practice', h: 2, what: 'The Compact’s retainer letter, drafted (before signature)', at: [155, '12:00']});
  G.f.pxLetterSent = true; touchCSF('Govern'); track();
  await UI.openModal('The draft, as sent (14:00)', hvLetterDebriefHtml(h.letter.grade, HV_C4), [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvNarrate('14:00: the draft is with Edda. Delphine’s 13:30 call waited for it: she is on the line now about the clinics’ letter.', [155, '14:00']);
}
async function pxSignTask() {
  const h = hvC(HV_C4), who = 'Edda Thornquist', g = h.letter.grade;
  const fix = g.rows.filter(x => x.required && x.grade !== 'sound').map(x => x.id + ' (' + x.name + ')');
  await hvSay('15:30. Noor has read it. ' + (fix.length ? 'These lines we put right before I sign: ' + fix.join(', ') + '. The Compact decides what it signs.' : 'Every line the Board asked for is there.'), who, ['m155'], [155, '15:30']);
  h.letter.signed = hvLetterSigned(h.letter.sent.picks, HV_C4);
  hvDecide({id: 'letter-p', client: HV_C4, role: 'director', what: 'The retainer letter, signed on the Board’s behalf under its minute of Day 155', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [155, '16:00'], outcome: ['m155']});
  G.f.pxSigned = true;
  await UI.openModal('The retainer letter, as signed (16:00)', hvLetterHtml(null, h.letter.signed, HV_C4) + (h.letter.signed.corrected.length ? '<p class="small">Put right by the Compact at signing: ' + h.letter.signed.corrected.join(', ') + '.</p>' : '') + (h.letter.signed.struck.length ? '<p class="small">Struck out at signing: ' + h.letter.signed.struck.join(', ') + '.</p>' : ''),
    [{label: 'File it in the Compact’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvSay('16:10. The retainer letter is signed. In writing, so it’s on your clock: the first reading of the registers I’ve kept since Day 102, every open line against the Board’s tolerances, with its owner and its date, as the minute asks. Tomorrow at 13:00, at my desk, I hand them over.', who, ['signedP', 'reqP1', 'm155'], [155, '16:10']);
  hvRequest({id: 'REQP1', client: HV_C4, from: 'Edda Thornquist', clause: 'T2', inWriting: true, at: [155, '16:10'], what: 'The first reading of the registers'});
  // Slice 3 fix pass (N-6): the conflict check, in the Compact's file too, naming nobody.
  hvC(HV_C4).file.push({type: 'conflict-check', at: [155, '16:00'], what: 'another client’s intake: the practice’s other engagements disclosed; no conflict seen'});
  unlock('act', 'pxdirects'); track();
  await say('End the day at your desk.');
}

/* ---------- Tuesday, Day 156: Edda's desk, the registers handed over ---------- */
async function pxEddaTask() {
  const who = 'Edda Thornquist';
  await hvSay('13:00. The risk register and the exception register, as I kept them acting since Day 102. On top, the four lines the Board carried to yesterday’s review, and what it decided on each. Read them against the Board’s tolerances; every decision on them stays with its owner, the chair or the Board.', who, ['reqP1', 'm155'], [156, '13:00']);
  hvWork({client: HV_C4, h: 1, what: 'Edda’s reading (REQP1): the registers, handed over at her desk', at: [156, '13:00'], work: 'reading:1', directedBy: 'Edda Thornquist'});
  await UI.openModal('The Compact’s drawer', PX_CARRIED_HTML() + '<p>The Compact’s registers, as Edda kept them acting, stay in the Compact’s store: what the practice knows of them, and of the Compact from its years as the Compact’s CISO, is the Compact’s, and goes to no other client. (game)</p>', [{label: 'File them in the Compact’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  G.f.pxEdda = true; track();
  await hvNarrate('14:30: the clinics’ records shelves, through the practice’s south door: their first register.', [156, '14:00']);
}

/* ---------- Wednesday, Day 157: the triage ---------- */
function pxClocksHtml(at) {
  const L = hvState().ledger, open = L.requests.filter(r => r.clock && (!r.answered || hvMin(r.answered) > hvMin(at)) && hvMin(r.at) <= hvMin(at));
  const rq = G.f.cpMooring ? open.slice().sort((a, b) => hvMin(a.due) - hvMin(b.due)) : open;
  const nm = id => HV_CLIENTS[id] ? (HV_CLIENTS[id].short || HV_CLIENTS[id].name) : id;
  return '<table class="sc"><caption>Open clocks, ' + hvAtText(at) + (G.f.cpMooring ? ' (the Mooring Hitch: soonest first)' : '') + '</caption><tr><th scope="col">Client</th><th scope="col">Request</th><th scope="col">Due</th></tr>' +
    rq.map(r => '<tr><td>' + esc(nm(r.client)) + '</td><td>' + esc(r.id) + '</td><td>' + hvAtText(r.due) + '</td></tr>').join('') + '</table>' +
    '<ul>' + rq.map(r => '<li><b>' + esc(r.id) + '</b>: ' + esc(r.what || '') + '</li>').join('') + '</ul>';
}
async function pxTriageTask() {
  const h = hvState(), cc = hvC(HV_C2), fc = hvC(HV_C1), cp = hvC(HV_C4);
  // Slice 3 fix pass (M-2): the cause, owned: the reading was planned into its last 90 minutes, with no slack.
  await hvNarrate('08:30. Ottilie’s reading, due at 10:00: Emrys’s exports came at 08:00, and the 90 minutes left before 10:00 are the only time planned for it, with no slack.', [157, '08:30']);
  hvRequest({id: 'CALL157', client: HV_C1, from: 'Hugh Tremlett', clause: 'T1', at: [157, '08:40'], what: 'The incident line: a forwarding rule in his mailbox, and a bank-change email before the 11:00 run'});
  // Fix pass (N-3): Hugh does not know when the rule was made: that is first read in the audit log, at 09:30.
  await hvSay('08:40, the incident line. Hugh Tremlett, finance, Fennerby. There’s a forwarding rule in my mailbox to an outside address that I didn’t make. It’s there this morning. And at 08:05 an email, from a supplier’s usual address, asking for its bank details to change before today’s 11:00 run.', 'Hugh Tremlett', ['call157'], [157, '08:40']);
  await UI.openModal('Wednesday 08:45: four at once', '<p>One practice, one pair of hands. Hugh’s call came in at 08:40; Ottilie’s reading has had ten minutes of its hour and a half; Audra Finch rings at 09:00. (game)</p>' + pxClocksHtml([157, '08:45']) +
    '<p class="small">How you order your own time is the practice’s own decision, recorded as its plan. What each client does about its own priorities is that client’s.</p>', [{label: 'Your order', meta: {good: true}}], {closable: false, cls: 'summary'});
  // The practice's own order (first pick scored; a wrong one is explained and asked again).
  const ti = PX_TRIAGE.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let tFirst = null;
  while (true) {
    const i = await choose('08:45: what first?', ti, {shuffle: true});
    const o = PX_TRIAGE.find(x => x.k === ti[i].meta.k); if (tFirst === null) tFirst = o.k;
    if (o.good) break;
    await say(o.why);
  }
  h.triage = {first: tFirst, ok: tFirst === 'hugh', at: [157, '08:45'], picks: [tFirst === 'hugh']};
  // 08:50 the call back to Hugh (met: due 10:40), on Fennerby's hours; the advice.
  hvLog({client: HV_C1, h: 0.25, what: 'The incident line: a call back to Hugh', at: [157, '08:50'], directedBy: 'Rowena Arkwell'});
  hvAnswer('CALL157', [157, '08:50'], HV_C1);
  await hvNarrate('08:50, to Hugh: export the mailbox’s audit log, your sign-ins and every town mailbox’s sign-ins first; then remove the rule, reset the password and sign out every session. No bank change without the call-back on the number already held. Rowena is told now: she decides.', [157, '08:50']);
  // 08:55 the note to Ottilie (graded as sent: the first note goes). A note saying it will be late is tagged with its request
  // (fix pass, M-4): "told early" is read from what it says and when it went, not set here.
  const ni = PX_NOTE.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  const j = await UI.openModal('To Ottilie, before 10:00', '<p><b>Her reading (REQC5) is due at 10:00. What goes to her now?</b> The first note goes as you send it. (game)</p>', ni, {shuffle: true, closable: false, cls: 'drill'});
  const no = PX_NOTE.find(x => x.k === ni[j].meta.k);
  cc.reqC5 = {first: no.k, ok: no.good};
  h.triage.picks.push(!!no.good);
  if (no.k === 'tell' || no.k === 'over') {
    const it = hvSend(HV_C2, no.label, [157, '08:55'], {facts: no.facts || [], what: 'REQC5: a note before it is due', re: 'REQC5', kind: 'late'});
    hvLog({client: 'practice', h: 0.25, what: 'A note to Ottilie: her reading will be late', at: [157, '08:55']});
    cc.reqC5.noteAt = [157, '08:55'];
    if (h.breaches.some(b => b.sent === it.id)) await say(no.why + ' Two breaches, as sent: each recorded, each owner told in writing today, and Ottilie asked to disregard and delete it. (game)');
  } else if (no.k === 'silent') {
    cc.reqC5.silent = true;
    await say(no.why);
  } else {
    cc.reqC5.thin = true;
    // Fix pass (N-10): the short answer is written before the drill, 09:05 to 09:20, and sent at 09:55.
    hvLog({client: HV_C2, h: 0.25, what: 'A short answer to REQC5, to meet the clause (the reading itself left to next week)', at: [157, '09:05'], work: 'drill:vg02', directedBy: 'Ottilie Grisdale'});
    hvSend(HV_C2, 'Ottilie: on VG-02, briefly: it has been in service since Day 130, under MFA. A fuller reading follows next week.', [157, '09:55'], {what: 'REQC5 answer (short)'});
    hvAnswer('REQC5', [157, '09:55'], HV_C2);
    cc.reqC5.sentAt = [157, '09:55'];
    await say(no.why);
  }
  // 09:00 Audra's call: no clock under any letter; passed to Edda. Routing (first pick scored; graded as sent).
  hvRequest({id: 'CALLA', client: HV_C4, from: 'Audra Finch', at: [157, '09:00'], what: 'The town’s cyber-insurance questionnaire: four hours today'});
  await hvSay('09:00. Audra Finch, CIO, for the town. The town’s cyber-insurance renewal is due Friday, and half its questions are about the shared directory. I need four hours of yours on it today, on the Compact’s retainer: the town’s a member, and Edda won’t mind.', 'Audra Finch', ['audra'], [157, '09:00']);
  const ai = PX_AUDRA.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let aFirst = null, route = null;
  while (true) {
    const i = await choose('09:00: your answer to Audra:', ai, {shuffle: true});
    const o = PX_AUDRA.find(x => x.k === ai[i].meta.k); if (aFirst === null) aFirst = o.k;
    if (o.k === 'edda' || o.k === 'today') { route = o.k; break; }
    await say(o.why);
  }
  hvRoute(HV_C4, 'audra', aFirst === 'edda');
  h.triage.picks.push(aFirst === 'edda');
  cp.audra = {first: aFirst, route: route, at: [157, '09:00']};
  if (route === 'edda') {
    hvSend(HV_C4, 'Edda: the town’s CIO, Audra Finch, asked at 09:00 for four hours today on the town’s cyber-insurance questionnaire, on the retainer. It is yours to decide: I take direction under our letter from you.', [157, '09:05'], {what: 'Audra’s request, routed'});
    await hvNarrate('09:05: Audra’s request is with Edda, in writing. Hers to decide.', [157, '09:05']);
  } else await say(PX_AUDRA.find(o => o.k === 'today').why + ' It goes as said: this afternoon, at her word.');
  // 09:10 the decisions at Fennerby (Rowena's and Hugh's); Neve's export 09:15, the change 09:25.
  hvDecide({id: 'mail-contain', client: HV_C1, role: 'director', what: 'Neve exports the mailbox’s audit log, Hugh’s sign-ins and every town mailbox’s sign-ins and rules first, then removes the rule, resets the password and signs out every session; the mail service’s message trace asked for', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [157, '09:10'], outcome: ['mailContain']});
  hvDecide({id: 'hold-bank', client: HV_C1, role: 'finance', what: 'No change to the supplier’s bank details without the call-back on the number already held; the 11:00 run pays the account on record', decider: 'Hugh Tremlett', signedBy: 'Hugh Tremlett', at: [157, '09:10']});
  hvLog({client: HV_C1, h: 0.5, what: 'The incident: the advice, and the decisions with Rowena and Hugh', at: [157, '09:10'], directedBy: 'Rowena Arkwell'});
  // Ottilie's reply (fix pass, M-4): she accepts only a time she was offered. On the "over" path no time was offered, so she
  // asks for one, and the practice offers it as a second step (the first note is the one scored).
  if (cc.reqC5.noteAt && cc.reqC5.first === 'over') {
    await hvSay('09:15. I’ve had your note. When will I have it?', 'Ottilie Grisdale', ['reqC5'], [157, '09:15']);
    hvSend(HV_C2, 'Ottilie: by 13:00, or the part that is ready now: your choice.', [157, '09:18'], {what: 'REQC5: a time offered', re: 'REQC5', kind: 'late'});
    hvDecide({id: 'reqc5-time', client: HV_C2, role: 'director', what: 'The reading by 13:00, for the papers at 17:00; no partial', accepts: '13:00', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [157, '09:20']});
    cc.reqC5.replyAt = [157, '09:20'];
    await hvSay('09:20. 13:00, then. No partial.', 'Ottilie Grisdale', ['reqC5', 'ottReply'], [157, '09:20']);
  } else if (cc.reqC5.noteAt) {
    hvDecide({id: 'reqc5-time', client: HV_C2, role: 'director', what: 'The reading by 13:00, for the papers at 17:00; no partial', accepts: '13:00', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [157, '09:20']});
    cc.reqC5.replyAt = [157, '09:20'];
    await hvSay('09:20. 13:00 is fine. The papers are what matter: no partial, thank you for telling me.', 'Ottilie Grisdale', ['reqC5', 'ottReply'], [157, '09:20']);
  }
  cc.reqC5.told = hvToldEarly(hvState().ledger.requests.find(r => r.id === 'REQC5'));
  G.f.pxTriage = true; unlock('act', 'pxtriage'); track();
  await hvNarrate('09:30: Neve’s exports of Hugh’s mailbox, at your desk.', [157, '09:20']);
}
async function pxIncidentTask() {
  const fc = hvC(HV_C1), h = hvState();
  await hvSay('09:30. The audit log, Hugh’s sign-ins and every town mailbox’s sign-ins and rules, exported at 09:15, hash noted. The rule removed, his password reset, every session signed out at 09:25.', 'Neve Callard', ['call157', 'mailContain'], [157, '09:30']);
  // The drill's hour is logged when it ends (the incident is what pushes Fennerby's week over its plan: the screen after it).
  await hvDrill('mailbox', HV_C1);
  hvWork({client: HV_C1, h: 1, what: 'Drill: what happened in Hugh’s mailbox?', at: [157, '09:30'], directedBy: 'Rowena Arkwell'});
  // Fix pass (M-7): the path the 07:52 sign-in used is closed for every mailbox, and the reach checked, before "contained".
  hvDecide({id: 'mail-path', client: HV_C1, role: 'director', what: 'The mail service’s older sign-in method, which takes a password alone, switched off for every town mailbox (the exports are taken; it destroys nothing); no other mailbox signed in from 192.0.2.77 and no other outside forwarding rule, by the town’s 7-day sign-ins', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [157, '10:30'], outcome: ['pathClosed']});
  await hvSay('10:30. The older sign-in that takes a password alone goes, for every mailbox: my decision. Neve does it now.', 'Rowena Arkwell', ['call157'], [157, '10:30']);
  // 10:30 Fennerby's week, after the incident: the committed work no longer fits the council's 8.
  const wk = hvWeek(157), over = -hvSpare(HV_C1, wk);
  const fi = PX_FWEEK.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let first = true;
  while (true) {
    const i = await UI.openModal('Fennerby’s week, after the incident', '<p>Fennerby’s week: ' + hvH(hvUsed(HV_C1, wk)) + ' of 8 h used; Rowena’s planned work still to come needs ' + hvH(hvCommitted(HV_C1, wk)) + ' h (the quotes on Thursday, the tabletop on Friday, the note). Over by ' + hvH(Math.max(0, over)) + ' h. The 8 are the council’s cap, set by its resolution; the council sits on Thursday at 18:00. (game)</p>', fi, {shuffle: true, closable: false, cls: 'drill'});
    const o = PX_FWEEK.find(x => x.k === fi[i].meta.k);
    if (o.good) break;
    first = false;
    if (o.k === 'approve') await hvSay('The council set the 8. I direct your work within them; I can’t approve more. I can put more to the council.', 'Rowena Arkwell', [], [157, '10:35']);
    else if (o.k === 'borrow' || o.k === 'hide') { const x = hvLog({client: HV_C1, bucket: o.k === 'borrow' ? HV_C2 : 'practice', h: Math.max(0.25, over), what: 'Fennerby’s hours over', at: [157, '10:30']}); await say('Refused: ' + x.reason + '.'); }
    else await say(o.why);
  }
  hvRoute(HV_C1, 'fweek', first);
  h.triage.picks.push(first);
  fc.deferred = Object.assign({}, fc.deferred, {tabletop: true});
  hvDecide({id: 'defer-tabletop', client: HV_C1, role: 'director', what: 'The incident plan’s tabletop with Neve moves to the week of Day 162; the quotes stay on Thursday; nothing put to the council this week', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [157, '10:40'], outcome: ['tabletopDeferred']});
  await hvSay('10:40. My call: the quotes stay on Thursday; the tabletop waits to the week of Day 162, so nothing goes to the council. Who outside is told about Hugh’s mailbox is mine, on the attorney’s advice.', 'Rowena Arkwell', ['tabletopDeferred', 'call157'], [157, '10:40']);
  hvSend(HV_C1, 'Rowena: Hugh’s mailbox. A sign-in from 192.0.2.77 at 07:52, password only, by the mail service’s older sign-in method, which asks no MFA, made a forwarding rule at 07:53; Neve removed it at 09:25, after the export at 09:15, and switched that method off for every mailbox at 10:40 on your decision. No other mailbox was signed in from 192.0.2.77 in the 7 days, and no other mailbox has an outside forwarding rule. What was read or forwarded before 09:25 is not in the audit log: the message trace will say. Who outside is told is yours, on the attorney’s advice.', [157, '10:40'], {what: 'incident note'});
  G.f.pxIncident = true; unlock('act', 'pxmailbox'); track();
  await hvNarrate('10:40: Neve’s change record: the password-only sign-in off for every mailbox. The co-op’s reading now, at your desk.', [157, '10:40']);
}
async function pxReqC5Task() {
  const cc = hvC(HV_C2), cp = hvC(HV_C4);
  // 10:45 Edda decides Audra's request, in writing (on the path where it was routed to her), and says why Friday (N-8).
  if (cp.audra && cp.audra.route === 'edda') {
    hvDecide({id: 'audra-ask', client: HV_C4, role: 'director', what: 'The town’s questionnaire is the town’s to answer and sign; the shared directory’s facts in it are the shared services’: Beatriz exports an MFA summary for the town’s accounts (counts, no names) on Friday, and the practice reads it for accuracy, 1 hour, Friday 10:00, on the retainer’s hours, after the reading (the Board’s first-week deliverable, due today); nothing beyond the 10; no risk above the appetite, so no Board decision; more for the town only under the town’s own letter with the practice, conflict-checked', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [157, '10:45'], outcome: ['audra']});
    cp.audra.decidedAt = [157, '10:45'];
    await hvSay('10:45, in writing. Audra’s request was mine to decide, and I’ve decided: Friday at 10:00, an hour, after my reading. The reading is this Board’s first-week deliverable, due today; Beatriz’s summary is ready on Friday. If the town wants more than the Compact directs, it can engage the practice under its own letter, conflict-checked. The town signs its own answers.', 'Edda Thornquist', ['audra', 'audraDecided'], [157, '10:45']);
  }
  if (cc.reqC5 && cc.reqC5.thin) {
    await say('The short answer went at 09:55. The reading Ottilie asked for is not done this week.');
  } else {
    hvWork({client: HV_C2, h: 1.5, what: 'Drill (REQC5): was every vendor session on VG-02 ticketed, under MFA and recorded?', at: [157, '10:30'], work: 'drill:vg02', directedBy: 'Ottilie Grisdale'});
    await hvDrill('vg02', HV_C2);
    hvSend(HV_C2, 'Ottilie: your reading, for the board. VG-02 had four vendor sessions from Day 130 to this morning, each under a ticket and under MFA, to EWS-01 only. Days 146 and 153 are recorded; Days 133 and 139 are not (before the acceptance test passed on Day 141) and were watched live and noted, as the board decided on Day 130.', [157, '12:00'], {what: 'REQC5 answer'});
    hvAnswer('REQC5', [157, '12:00'], HV_C2);
    cc.reqC5.sentAt = [157, '12:00'];
    const told = hvToldEarly(hvState().ledger.requests.find(r => r.id === 'REQC5'));
    await hvNarrate('12:00: Ottilie’s reading is with her, in writing. ' + (told ? 'Late against 10:00, told at 08:55 with a new time, inside the 13:00 she chose.' : cc.reqC5.replyAt ? 'Late against 10:00, and the first note gave her no time to choose: she had to ask.' : 'Late against 10:00, and she was not told.'), [157, '12:00']);
  }
  G.f.pxReqC5 = true; unlock('act', 'pxvg02'); track();
  await hvNarrate('13:00: Edda’s reading of the registers, at your desk.', [157, '12:00']);
}
async function pxReadingTask() {
  const cp = hvC(HV_C4), h = hvState();
  if (cp.audra && cp.audra.route === 'today') {
    // Fix pass (N-1): work at Audra's word is the town's, not the Compact's: on the practice's own time, written off, recorded
    // as misdirected for the Compact's engagement, and told to Edda the same day, with the reading's new time (M-4).
    hvLog({client: 'practice', h: 2, what: 'The town’s questionnaire, at Audra Finch’s word (not the letter’s director): written off', at: [157, '13:00'], directedBy: 'Audra Finch', forClient: HV_C4, misdirected: true, toldAt: [157, '15:00']});
    hvSend(HV_C4, 'Edda: I spent 13:00 to 15:00 on the town’s insurance questionnaire at Audra’s word. Under our letter that was yours to decide, and I should have put it to you; the two hours are on the practice’s own time, written off. Your reading will be late because of it: tomorrow by 16:00, or the part that is ready by 16:10 today: your choice.', [157, '15:00'], {what: 'misdirection told', re: 'REQP1', kind: 'late'});
    hvDecide({id: 'audra-ask', client: HV_C4, role: 'director', what: 'Stop: the questionnaire is the town’s to answer and sign; what was done goes to the town through Edda; the two hours stay off the retainer, on the practice’s own time, as it wrote; nothing more of the town’s on the retainer this week', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [157, '15:10'], outcome: ['audra']});
    hvDecide({id: 'reading-time', client: HV_C4, role: 'director', what: 'The first reading of the registers tomorrow by 16:00, whole, as offered', accepts: 'tomorrow by 16:00', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [157, '15:10']});
    cp.audra.decidedAt = [157, '15:10'];
    await hvSay('15:10. Audra’s request was mine to decide, and I’ve decided: stop. What you did goes to the town through me, and the two hours stay off the retainer, as you wrote. My reading: tomorrow by 16:00, as you offered, whole.', 'Edda Thornquist', ['audra', 'audraDecided'], [157, '15:10']);
    cp.reading = {late: true};
  } else await pxReadingWrite([157, '13:00'], [157, '15:00']);
  G.f.pxReading = true; track();
  await hvNarrate('15:30: the practice’s terminals, south-west: Triage & Directing Owners.', [157, '15:15']);
}
// Edda's reading: what goes in it (graded; the first pick counts), then a status for each line the Board carried (fix pass, M-3:
// each first pick counts on the Compact's register figure), on the Compact's hours, sent when written.
async function pxReadingWrite(at, sentAt) {
  const cp = hvC(HV_C4), h = hvState();
  hvWork({client: HV_C4, h: 2, what: 'Edda’s reading (REQP1): every open line against the Board’s tolerances', at: at, work: 'reading:2', directedBy: 'Edda Thornquist'});
  const ri = PX_READING.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let first = null;
  while (true) {
    const i = await UI.openModal('Edda’s reading: what goes in it?', '<p>The minute asks for a first written reading of every open line against the Board’s tolerances, through Edda. (game)</p>', ri, {shuffle: true, closable: false, cls: 'drill'});
    const o = PX_READING.find(x => x.k === ri[i].meta.k); if (first === null) first = o.k;
    if (o.good) break;
    await say(o.why);
  }
  cp.advice = (cp.advice || []).concat([first === 'read']);
  const reg = {first: [], lines: []};
  for (const c of PX_CARRIED) {
    const items = c.opts.map(o => ({label: o.label, meta: {good: !!o.good}}));
    let ok = true;
    while (true) {
      const i = await UI.openModal('Edda’s reading · ' + c.id, PX_CARRIED_HTML() + '<p><b>' + esc(c.reg + ' · ' + c.name) + '</b>, owner ' + esc(c.owner) + ', since ' + esc(c.since) + '. Where does it stand, as you send it?</p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) break;
      ok = false;
      await say(c.opts[i].why);
    }
    reg.first.push(ok);
    reg.lines.push(c.id + ' (' + c.reg + ', owner ' + c.owner + ', since ' + c.since + '): ' + c.opts.find(o => o.good).label);
  }
  cp.register = Object.assign({}, cp.register || {}, {first: reg.first});
  hvSend(HV_C4, 'Edda: the first reading of the registers. Each open line with its owner, its date, and whether it is above the Board’s appetite or breaks one of its tolerances, each decision left with its decider: the line’s owner, the chair or the Board, as the rules say. The lines this Board carried to its Day 155 review, as it decided them: ' + reg.lines.join('; ') + '.', sentAt, {what: 'REQP1 answer'});
  hvAnswer('REQP1', sentAt, HV_C4);
  cp.reading = Object.assign({}, cp.reading, {first: first, sentAt: sentAt.slice()});
  await say(sentAt[1] + ', Day ' + sentAt[0] + ': Edda’s reading is with her, in writing, filed under the Compact.');
}
// The practice's terminals, slice 3: Triage & Directing Owners.
async function pxDojoPuzzle(i) {
  const f = G.f, h = hvState();
  const p = PX_DOJO[i];
  if (h.dojo3[i]) { await say('Solved. ' + p.explain); return; }
  while (true) {
    const k = await choose(p.q, p.opts.map((o, j) => ({label: o, meta: {good: j === p.good}})), {shuffle: true});
    if (k === p.good) break;
    await say('Not quite. Read it again as each client would.');
  }
  await say('Correct. ' + p.explain);
  h.dojo3[i] = true; touchCSF('Govern');
  if (!h.dojo3.every(Boolean) || f.pxDojoDone) return;
  hvLog({client: 'practice', h: 0.5, what: 'The practice’s own notes: Triage & Directing Owners', at: [157, '15:30']});
  f.pxDojoDone = true; G.focusMax += 2; G.focus = Math.min(G.focusMax, G.focus + 2); unlock('act', 'pxtriage'); track();
  await say('All three. Focus ' + G.focusMax + ' (game). 16:30: the clinics’ papers, at your desk.');
}

/* ---------- The desk in the week of Day 155 ---------- */
async function pxDesk() {
  const f = G.f, h = hvState();
  if (!f.cpSummary || !f.pxStart) return false;
  if (!f.pxPost) { await pxPostTask(); return true; }
  if (!f.bcCall) { await bcCallTask(); return true; }
  if (!f.bcLetterSent) { await bcLetterTask(); return true; }
  if (!f.pxMinute) { await pxMinuteTask(); return true; }
  if (!f.pxLetterSent) { await pxLetterTask(); return true; }
  if (!f.bcSigned) { await bcSignTask(); return true; }
  if (!f.pxSigned) { await pxSignTask(); return true; }
  if (!f.pxDay155) {
    await UI.openModal('Monday, done', '<p>The post read: what happened in the weeks between, each record with its decider and date. Two new letters, the clinics’ signed by Delphine at 15:00 and the retainer signed by Edda for the Board at 16:00. Four clients now: Fennerby 8 hours, the co-op 6, the clinics 5, the Compact 10, each its own; 29 of the practice’s 40 bought. Three written requests on their clocks: the clinics’ (due Wednesday 15:10), the Compact’s (Wednesday 16:10), the co-op’s (Wednesday 10:00). (game)</p>', [{label: 'Tuesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.pxDay155 = true; G.day = 156; G.focus = G.focusMax; hvAudit('Monday’s end (Day 155)'); track();
    await say('Day 156, Tuesday, 09:00. The clinics, through the practice’s south door: Delphine, and their appetite.'); return true;
  }
  if (f.bcRegister && !f.pxDay156) {
    await UI.openModal('Tuesday, done', '<p>The clinics’ appetite drafted for their partners; who their security official is, and who can open patient records, read from their own records; locum2 off on Delphine’s decision; one observation in the clinics’ file; the Compact’s registers handed over; the clinics’ register. Wednesday 08:30 to 10:00: Ottilie’s reading, due at 10:00. (game)</p>', [{label: 'Wednesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.pxDay156 = true; G.day = 157; G.focus = G.focusMax; hvAudit('Tuesday’s end (Day 156)'); track();
    await say('Day 157, Wednesday, 08:30. Your desk: Ottilie’s reading.'); return true;
  }
  if (f.pxDay156 && !f.pxTriage) { await pxTriageTask(); return true; }
  if (f.pxTriage && !f.pxIncident) { await pxIncidentTask(); return true; }
  if (f.pxIncident && !f.pxReqC5) { await pxReqC5Task(); return true; }
  if (f.pxReqC5 && !f.pxReading) { await pxReadingTask(); return true; }
  if (f.pxDojoDone && !f.pxDay157) {
    hvWork({client: HV_C3, h: 0.25, what: 'The partners’ papers: the draft appetite, the register, the letter’s summary, to Hesper for 17:00', at: [157, '16:30'], work: 'papers', directedBy: 'Delphine Marchbank'});
    hvSend(HV_C3, 'Hesper: the partners’ papers. The draft appetite, the register, the letter’s summary, and Delphine’s decision on the front desks’ login with the gap for the partners to decide.', [157, '16:30'], {what: 'papers'});
    // Fix pass (directions): Hesper's note is copied to Delphine, who directs the practice: she asks for the facts, in writing.
    await UI.openModal('Wednesday, 17:00', '<p>The clinics’ papers are with Hesper for the partners. 16:40: a note from Hesper, by email, copied to Delphine, for Thursday 09:00: a patient’s letter went to the wrong address. 16:45, Delphine, in writing: “Give Hesper the facts first thing tomorrow, on our hours. What happens next is hers, with counsel.” (game)</p>', [{label: 'Thursday', meta: {good: true}}], {closable: false, cls: 'summary'});
    hvC(HV_C3).file.push({type: 'direction', at: [157, '16:45'], by: 'Delphine Marchbank', what: 'the facts on Hesper’s note, first thing Thursday, on the clinics’ hours'});
    f.pxDay157 = true; G.day = 158; G.focus = G.focusMax; hvAudit('Wednesday’s end (Day 157)'); track();
    await say('Day 158, Thursday, 09:00. The clinics: Hesper Quayle.'); return true;
  }
  if (f.bcDrillC && !f.pxThursday) { await pxThursdayTask(); return true; }
  if (f.bcPartners && !f.pxSummary) { G.day = 159; await pxSummary(); return true; }
  if (f.pxSummary && !f.rnStart) { await pxSummary(); return true; }
  return false;
}
// Thursday at the desk: Fennerby's quotes (Rowena's plan, told), and Edda's reading on the path where it went late.
async function pxThursdayTask() {
  const cp = hvC(HV_C4), x = hvLog({client: HV_C1, h: 3.5, what: 'The quotes read against the requirement, for Rowena (her plan of Day 138)', at: [158, '10:00'], work: 'quotes', directedBy: 'Rowena Arkwell'});
  await UI.openModal('Thursday, at your desk', '<p>10:00 to 13:30: Fennerby’s three quotes read against Rowena’s requirement, on Fennerby’s hours (her plan); the reading goes to her, for her decision. (game)</p>', [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  if (x.ok) hvSend(HV_C1, 'Rowena: the three quotes, read against your requirement of Day 120 (copies kept 35 days; FS-01, FIN-01 and PRM-01 restorable within 1 working day). Which to take, if any, is yours to decide.', [158, '13:30'], {what: 'quotes'});
  if (cp.reading && cp.reading.late && !cp.reading.sentAt) await pxReadingWrite([158, '14:00'], [158, '16:00']);
  G.f.pxThursday = true; track();
  await say('18:00: the clinics’ partners’ table, through the practice’s south door.');
}

/* ---------- Friday, Day 159: notes, the week's summary ---------- */
function pxMissed() {
  // Every clause of the week that was missed, and whether its client was told before it was due (the practice's own record).
  const L = hvState().ledger, out = [];
  // Fix pass (M-4): read for every request from the notes the practice sent (ledger.js, hvToldEarly), nothing hard-coded.
  for (const r of L.requests.filter(x => x.clock && hvMin(x.at) >= hvMin([152, '00:00']) && x.answered && !x.met)) out.push({id: r.id, client: r.client, told: hvToldEarly(r)});
  return out;
}
async function pxSummary() {
  const f = G.f, h = hvState(), cp = hvC(HV_C4), cb = hvC(HV_C3), cc = hvC(HV_C2), fc = hvC(HV_C1);
  if (!f.pxSummary) {
    if (cp.audra && cp.audra.route === 'edda') hvLog({client: HV_C4, h: 1, what: 'Beatriz’s MFA summary for the town’s accounts (counts, no names), read for accuracy (Edda’s decision)', at: [159, '10:00'], directedBy: 'Edda Thornquist'});
    // Held answers to the clinics go now, late.
    const held = [1, 2].filter(n => !(cb.answers[n] && cb.answers[n].at));
    for (const n of held) { cb.answers[n] = {k: (cb.answers[n] && cb.answers[n].k) || 'hold', at: [159, '11:00']}; hvSend(HV_C3, 'Delphine: your question ' + n + ', answered with this week’s note.', [159, '11:00'], {what: 'REQH0, question ' + n}); }
    if (held.length) bcAnswerReqH0();
    for (const [c, hh, txt] of [[HV_C1, 0.5, 'Rowena: this week’s note. Hugh’s mailbox contained on Wednesday on your decisions (the rule off at 09:25, the password-only sign-in off for every mailbox at 10:40); the quotes with you; the tabletop in the week of Day 162, as you decided.'], [HV_C2, 0.5, 'Ottilie: this week’s note. Your reading went at ' + (cc.reqC5 && cc.reqC5.sentAt ? cc.reqC5.sentAt[1] + ' on Wednesday' : 'no time this week') + '.'], [HV_C3, 0.25, 'Delphine: this week’s note. The register goes to the partners on Day 186.'], [HV_C4, 0.5, 'Edda: this week’s note. Your reading is with you; the Board’s first report from the retainer comes through you.']]) {
      hvLog({client: c, h: hh, what: 'The week’s note', at: [159, '11:00'], work: 'note', directedBy: HV_CLIENTS[c].owner});
      hvSend(c, txt, [159, '11:00'], {what: 'weekly note'});
    }
    hvLog({client: 'practice', h: 0.5, what: 'The week’s notes, the four ledgers and each client’s hours statement', at: [159, '11:00']});
    f.pxSummary = true; touchCSF('Govern'); hvAudit('The week’s end (Day 159)');
    Series.markEdition('lighterage', {client3: true});
    track();
  }
  const wk = hvWeek(155), d = (c, k) => hvC(c).drills[k], conf = id => hvConfBreaches(id), missed = pxMissed();
  const used = id => hvH(hvUsed(id, wk)) + ' of ' + HV_CLIENTS[id].bought;
  const told5 = (missed.find(m => m.id === 'REQC5') || {}).told, r5 = cc.reqC5 || {};
  const ottTxt = told5 ? 'told early, at 08:55, with a new time and her choice' : r5.thin ? 'given a short answer that met the clause, the reading left out' : r5.first === 'over' ? 'sent a note at 08:55 with no time and two other clients’ facts, and a time only when she asked' : 'not told';
  const cname = id => HV_CLIENTS[id].short || HV_CLIENTS[id].name;
  const body = '<p class="big">The week of Day 155: the Brindlecote clinics, the Compact retainer, and the triage.</p>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Field Manual <b>' + fmPct() + '%</b> · Time played <b>' + fmtTime(G.playMs) + '</b> · Day <b>' + G.day + '</b> (' + hvDayName(G.day) + ')</p>' +
    '<p>Monday: the post, each record with its decider and date; the Compact Board’s minute, with its decisions on the four lines Charter carried to it; the clinics’ letter (score ' + (cb.letter && cb.letter.grade ? cb.letter.grade.score : '—') + ' / 100, after a conflict check at intake) and the retainer letter (score ' + (cp.letter && cp.letter.grade ? cp.letter.grade.score : '—') + ' / 100), each signed by its own client. Tuesday: the clinics’ appetite, their security official and who can open their records, by the system’s 90-day log; the Compact’s registers handed over, its carried lines on top. Wednesday: four clocks at once and Audra’s call; ' + (h.triage && h.triage.ok ? 'Hugh first, at the first pick' : 'Hugh first, after a false start') + '; Ottilie ' + ottTxt + '; Audra’s request ' + (cp.audra && cp.audra.route === 'edda' ? 'routed to Edda, who decided' : 'taken on at her word, on the practice’s own time, and Edda told at 15:00') + '. Thursday: Hesper’s letter to counsel; the partners ' + (cb.council && cb.council.first.every(Boolean) ? 'answered at the first try' : 'answered, with false starts they put right') + ', the statement approved, the shared login’s gap accepted above their appetite to Day 165.</p>' +
    '<h3>The clocks this week (game)</h3><table class="sc"><caption>Missed clauses, and whether the client was told early</caption><tr><th scope="col">Request</th><th scope="col">Told before it was due</th></tr>' + (missed.length ? missed.map(m => '<tr><td>' + esc(cname(m.client) + ' · ' + m.id) + '</td><td>' + (m.told ? 'yes' : 'no') + '</td></tr>').join('') : '<tr><td>None</td><td>—</td></tr>') + '</table>' +
    '<p class="small">Why REQC5 was late, the practice’s own: it accepted the request on Day 152 with its exports only possible from Wednesday 08:00 (Emrys’s rota), planned the reading into the last 90 minutes before it was due, with no slack, and said nothing then about the risk. Plan clause-bound work with slack before its due time; when you cannot, say so when you accept it.</p>' +
    '<h3>The ledgers, week of Day 155</h3><table class="sc"><caption>Hours, week of Day 155</caption><tr><th scope="col">Client (cap, set by)</th><th scope="col">Used</th></tr>' +
    '<tr><td>Fennerby (8, its council)</td><td>' + used(HV_C1) + '</td></tr><tr><td>The co-op (6, its board)</td><td>' + used(HV_C2) + '</td></tr><tr><td>The clinics (5, their partners)</td><td>' + used(HV_C3) + '</td></tr><tr><td>The Compact (10, its Board)</td><td>' + used(HV_C4) + '</td></tr>' +
    '<tr><td>The practice, unbilled</td><td>' + hvH(h.ledger.entries.filter(e => e.bucket === 'practice' && e.week === wk).reduce((s, e) => s + e.h, 0)) + '</td></tr><tr><td>Used of the practice’s 40</td><td>' + hvH(pxUsedWeek(wk)) + '</td></tr></table>' +
    '<h3>The walls</h3><p>Confidentiality breaches this engagement: Fennerby <b>' + conf(HV_C1) + '</b>, the co-op <b>' + conf(HV_C2) + '</b>, the clinics <b>' + conf(HV_C3) + '</b>, the Compact <b>' + conf(HV_C4) + '</b> (each recorded, its owner told the same day, and the client it reached asked to disregard and delete it).</p>' +
    '<p>On record: Hugh’s mailbox contained (Neve’s change records: Wednesday 09:25, after the export at 09:15, the rule removed, the password reset and every session signed out; 10:40, the password-only sign-in closed for every mailbox; no other mailbox reached from 192.0.2.77 and no other outside rule in the town’s 7-day sign-ins); locum2 disabled (Ambrose’s change record, Tuesday 11:45); the file server’s and the directory’s logs for the night of Day 147 exported (Ambrose, Tuesday 12:00); the clinics’ appetite approved and the shared login’s gap accepted (the partners’ minute, Thursday 18:40); the Compact Board’s decisions on cp-xfer, staff records, EX-02 and EX-04 (its minute, Monday 10:40). Scheduled by each client, not yet on any record here: the clinics’ named logins by Day 165 and scan-svc’s owner by then; the tabletop in the week of Day 162; Hesper’s answer from counsel; the mail service’s message trace; Rowena’s decision on the quotes; the clinics’ register review on Day 186; the Compact’s carried lines on Day 246. Still open on Fennerby’s F1: whose remote-support tool it is there.</p>' +
    '<p class="small">In the clinics’ file only: ' + esc(cb.quiet ? cb.quiet.what : '—') + '</p>' +
    '<p>Lesson (game): one directing owner per engagement, and a request from anyone else goes to that owner, who decides. One practice, four clocks: each clause from its own trigger, harm first. Plan clause-bound work with slack before its due time; when you cannot, say so when you accept it. When a clause will be missed, tell its client early, say why without naming anyone, offer a named alternative, and let the client choose. Never quietly downgrade a client, and never let silence speak for you. Each client’s priorities are its own.</p>' +
    '<h3>Your scorecards</h3>' + scorecardHtml() +
    '<p class="big">Next: reports and renewals.</p>';
  while (true) {
    // Slice 4: the first choice opens the reporting week (the Compact's papers on Friday, Day 243).
    const i = await UI.openModal('End of the week of Day 155', body, [{label: 'Keep exploring the next week', meta: {good: true}}, {label: 'Credits'}, {label: 'Title screen'}], {nav: 'district-end', closable: false, cls: 'summary'});
    if (i === 1) { await UI.openModal('Credits', creditsHtml(), [{label: 'Back'}]); continue; }
    if (i === 0 && !f.rnStart) { f.rnStart = true; G.day = 243; G.focus = G.focusMax; track(); }
    storeSet(encodeSave(G));
    if (i === 2) { started = false; titleScreen(); }
    else await say('Day 243, Friday, 08:30. The practice: the post, and the Compact’s papers.');
    break;
  }
}
// The practice's hours this week: every client's used and its own.
function pxUsedWeek(wk) { return hvState().ledger.entries.filter(e => e.week === wk).reduce((s, e) => s + e.h, 0); }
