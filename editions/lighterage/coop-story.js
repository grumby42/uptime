/* ============================================================
   UPTIME · editions/lighterage/coop-story.js
   Client 2, the Tarnwick co-op (slice 2, Days 113 to 117), with Fennerby's
   light week in the same days: Monday's post (Rowena's written request for
   the backup requirement), Ottilie's call, the co-op's engagement letter
   (the slice-1 builder, graded as sent, signed by Ottilie), Fennerby's
   requirement (when it goes, what goes in it, who decides it); Tuesday's
   appetite (a draft for the board), drill 1 (Sunday's vendor session),
   Ottilie's decision on the gateway, the one co-op-only observation (maint2,
   kept in the co-op's file, linked to nothing), drill 2 (may the practice
   use what it knows elsewhere?), the first conflict of interest (graded as
   sent: a reply that names another client or carries its facts is a breach),
   the consents; Wednesday's drill 3 (who decides the always-on path),
   Rowena's written consent, the vendor path (Town Hall's Water Plant lesson,
   recalled exactly), the register, the Walls & Conflicts terminals, the
   papers and the incident line at night; Thursday's decision on the night
   call, the board's session (answered as sent) and its resolution, the
   Mooring Hitch Badge; Friday's notes and the week's summary ("Next: client
   3 and the Compact retainer").
   The board approves the co-op's appetite, decides risk above it and alone
   can approve hours over its 6; until it approves one, any risk to the
   plant's safe running is the board's too (policy G-2), and between meetings
   its president decides what cannot wait (G-1), reported in its next minute;
   Ottilie decides operations within the appetite, buys within her limit (G-3)
   and directs the practice; Emrys runs the plant and makes the changes
   decided, never the decider of record; the practice recommends and signs
   nothing. Nothing of one client reaches the other.
   Fix pass (review_lighterage2.md): the first advice on Monday's call
   (preserve, then contain, the same morning, the president deciding under
   G-1); the 90-day log, the plant's own records and the compare with set
   points; maint2 found before it is decided; declining playable, and "another
   client, unnamed" a breach; Rowena's consent a decision she may refuse;
   breaches contained; the emergency path owned in writing, through the
   recommendation, the decisions, the minute and the night; the board noting
   the president's interim decisions; Thursday afternoon at the desk.
   Timeline: docs/design/edition4-timeline.md (slice 2).
   ============================================================ */
'use strict';

// The co-op's comparison card, built from the co-op's own words (fix pass, m-7, M-9: no String.replace, no legal claim).
const HVC_3144A_HTML = () => HV_3144A_CARD({who: 'the co-op', a: 'a co-op', the: 'the co-op'});

// What the practice says or sends, as chosen: the option's own words and the facts it carries (a reply, a board answer).
function cpSendChosen(to, o, at, what) { return hvSend(to, o.label, at, {facts: o.facts || [], what: what}); }
// Minutes after a time, as [day, 'hh:mm'].
function cpPlus(at, n) { const m = hvMin(at) + n; return [Math.floor(m / 1440) + 1, String(Math.floor((m % 1440) / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0')]; }
// A decision taken for the board by its president between meetings (G-1): interim, reported in the board's next minute.
function cpInterim(d) { return hvDecide(Object.assign({client: HV_C2, decider: 'Dunstan Elcombe', signedBy: 'Dunstan Elcombe', interim: 'G-1', plant: true}, d)); }

/* ---------- Objective (slice 2) ---------- */
function cpObjective(at) {
  const f = G.f, h = hvState();
  if (!f.cpReq2) return at('Monday, Day 113, 08:30: your desk: the week’s first post.', 'hvpractice', 13, 6);
  if (!f.cpCall) return at('09:00: your desk. The phone.', 'hvpractice', 13, 6);
  if (!f.cpLetterSent) return at('10:00: your desk: the co-op’s engagement letter, due with Ottilie Grisdale at 12:00.', 'hvpractice', 13, 6);
  if (!f.cpSigned) return at('13:30: your desk: Ottilie calls back about the letter.', 'hvpractice', 13, 6);
  if (!f.cpReq2Sent) return at('15:30: your desk: Rowena’s request for the backup requirement (due Wednesday 08:30).', 'hvpractice', 13, 6);
  if (!f.cpDay113) return at('End the day at your desk.', 'hvpractice', 13, 6);
  if (!f.cpAppetite) return at('Tuesday 09:00: the co-op, through the practice’s west door: Ottilie, and the co-op’s appetite.', 'hvcoop', 3, 2);
  if (!f.cpDrillA) return at('10:30: Emrys Hollin, in the plant’s control room, east: was Sunday’s session approved?', 'hvcoop', 15, 2);
  if (!f.cpConflict) return at('14:00: Ottilie, at the co-op’s office: her written request.', 'hvcoop', 3, 2);
  if (!f.cpDay114) return at('End the day at your desk, at the practice.', 'hvpractice', 13, 6);
  if (!f.cpDrillC) return at('Wednesday 09:00: Emrys, in the control room: the gateway.', 'hvcoop', 15, 2);
  if (!f.cpVendor) return at('11:00: Ottilie, at the co-op’s office: the vendor path.', 'hvcoop', 3, 2);
  if (!f.cpRegister) return at('14:00: the co-op’s records shelves, north: its first register.', 'hvcoop', 10, 1);
  if (!f.cpDojoDone) return at('The practice’s terminals, south-west: Walls & Conflicts, ' + (3 - h.dojo2.filter(Boolean).length) + ' left.', 'hvpractice', 3 + 2 * Math.max(0, h.dojo2.findIndex(x => !x)), 6);
  if (!f.cpDay115) return at('16:30: your desk: the co-op’s papers, out at 17:00.', 'hvpractice', 13, 6);
  if (!f.cpNight) return at('Thursday 09:00: Ottilie, at the co-op’s office: the night.', 'hvcoop', 3, 2);
  if (!f.cpEvening) return at('Thursday afternoon: your desk: Fennerby’s plan items, then the drive to the co-op’s board.', 'hvpractice', 13, 6);
  if (!f.cpBoard) return at('19:00: the co-op’s board table: Dunstan Elcombe, president.', 'hvcoop', 5, 7);
  if (!f.cpSummary) return at('Friday 09:00: your desk: the week.', 'hvpractice', 13, 6);
  return {text: 'The week of Day 113 done. Next: client 3 and the Compact retainer.', done: true};
}

/* ---------- The co-op's people: idle lines (each knows only what has happened by now; nothing of Fennerby) ---------- */
function cpIdle(id) {
  const f = G.f, c = hvC(HV_C2), cf = c.conflict, now = hvNow();
  if (f.pxStart) { const w = pxWeek3Idle(id); if (w) return w; }
  switch (id) {
    case 'grisdale': case 'grisdalec':
      if (f.cpBoard) return ['The board approved the statement and accepted the gap to Day 130, its decision. I sign for running it, the emergency path with it.', ['boardApproved', 'emergencyPath']];
      if (f.cpNight) return ['The emergency path did what it says: no alarm on our screens, so no window. The board sits at 19:00.', ['nightDecided', 'emergencyPath']];
      if (f.cpVendor) return ['EWS-01 only since 11:40, on Dunstan’s decision, and the emergency path is mine, in writing. The always-on question is the board’s.', ['ewsRule', 'emergencyPath']];
      if (f.cpDrillC && cf && cf.route === 'cleared') return ['The other party consented: another client of yours uses Quaywick, nothing more. Next week, from our records.', ['disclosedC']];
      if (f.cpDrillC && cf && cf.route === 'refused') return ['The other party said no, so you’ve declined it. We’ll find an independent assessor.', ['declinedC']];
      if (f.cpConflict && cf && cf.route === 'decline') return ['An independent assessor for Quaywick, then: my decision. You stay out of it.', ['declinedC']];
      if (f.cpConflict) return ['My consent’s in writing: you may ask the other party, our name kept out of it. If it isn’t cleared, we find someone else.', ['consentT']];
      if (f.cpDrillA) return ['maint2 is off, on Dunstan’s decision. Rillmark answers in writing by Day 120.', ['maint2Off', 'maint2']];
      if (f.cpAppetite) return ['A draft for the board on Thursday. Emrys is in the control room, east.', []];
      if (f.cpSigned) return ['Tomorrow at 09:00, here: the co-op’s appetite, for Thursday’s board.', ['signedC']];
      return ['Ottilie Grisdale, general manager.', []];
    case 'hollin':
      if (f.cpDay115) return ['Rillmark’s desk rang at 23:05. Our screens showed no alarm, so no window. I rang them back on the contract’s number.', ['nightCall']];
      if (f.cpVendor) return ['EWS-01 only since 11:40, in TK-312’s window. And the emergency path is written down, Ottilie’s name on it.', ['ewsRule', 'emergencyPath']];
      if (f.cpDrillC) return ['The board decides it, then. I’ll put my case in the papers.', []];
      if (f.cpDrillA) return ['maint2 disabled at 11:45, on Dunstan’s decision. Nobody here knows whose it is.', ['maint2Off', 'maint2']];
      if (f.cpSigned) return ['Off between approved windows since 09:45. The filter controller’s logic and set points match the backup after TK-311: my compare at 14:00.', ['gatewayOff', 'cmp']];
      if (f.cpLetterSent) return ['Off between approved windows since 09:45, and rl-support’s password changed at 09:50, on Dunstan’s decision.', ['gatewayOff', 'rotatedC']];
      return ['Emrys Hollin, chief operator. The gateway’s on, as it always has been.', []];
    case 'tavener':
      if (f.cpRegister) return ['T3 is mine, and T2 with it: the billing system and the office’s tools.', ['registerC']];
      return ['Rhian Tavener, office manager, and the board’s secretary.', []];
    case 'tavenerc':
      return ['Rhian Tavener, for the minute tonight.', []];
    case 'elcombe':
      return ['Dunstan Elcombe, president of the board. We open when you’re ready.', []];
  }
  return ['', []];
}
async function cpTalk(npc) {
  const f = G.f;
  switch (npc.id) {
    case 'grisdale':
      if (f.cpDay113 && !f.cpAppetite) { await cpAppetiteTask(); return true; }
      if (f.cpDrillA && !f.cpConflict) { await cpConflictTask(); return true; }
      if (f.cpDrillC && !f.cpVendor) { await cpVendorTask(); return true; }
      if (f.cpDay115 && !f.cpNight) { await cpNightTask(); return true; }
      return false;
    case 'hollin':
      if (f.cpAppetite && !f.cpDrillA) { await cpDrillA(); return true; }
      if (f.cpDay114 && !f.cpDrillC) { await cpDrillC(); return true; }
      return false;
    case 'elcombe':
      if (f.cpEvening && !f.cpBoard) { await cpBoardSession(); return true; }
      return false;
  }
  return false;
}
function cpInteract(ch, tx, ty) {
  const f = G.f;
  if (ch === 'Ŧ') { run(async () => { if (f.cpVendor && !f.cpRegister) await cpRegisterTask(); else if (f.cpRegister) await cpRegisterView(); else await say('The co-op’s records shelves: the board’s minutes, the policy book, the contracts drawer.'); }); return true; }
  if (ch === 'Ɖ') { run(async () => { await say(tx < 5 ? 'The general manager’s desk: the board’s resolution of Day 102 is pinned above it.' : 'The office desk: billing, the members’ post, and the office’s computers.'); }); return true; }
  if (ch === 'Ʃ') { run(async () => { await say('The HMI consoles: the operators’ view of the plant.'); }); return true; }
  if (ch === 'Ʋ') { run(async () => { await say('EWS-01, the engineering workstation, and the controller cabinets beside it.'); }); return true; }
  if (ch === 'Ɯ') { run(async () => { await say(f.cpVendor ? 'VG-01, the vendor gateway: off, on only for a ticket, and reaching EWS-01 only.' : f.cpLetterSent ? 'VG-01, the vendor gateway: off between approved windows, on only for a ticket.' : 'VG-01, the vendor gateway: on, all day, since 2020.'); }); return true; }
  if (ch === 'Ƭ') { run(async () => { await say('The board table: nine chairs, the president’s at the end.'); }); return true; }
  return false;
}

/* ---------- Monday, Day 113 (the practice) ---------- */
async function cpReq2Task() {
  const wk = hvWeek(113);
  hvRequest({id: 'REQ2', client: HV_C1, from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [113, '08:30'], what: 'The backup service’s requirement'});
  await UI.openModal('Monday’s post (08:30)', '<p><b>Fennerby · from Rowena Arkwell, in writing, Day 113 08:30.</b> “Draft the backup service’s requirement for me: what must be restorable, how fast, and kept how long. I decide it by Day 120, as I said on Thursday.”</p>' +
    '<p>Clause T2 of Fennerby’s letter: a written answer within 2 working days of the request: due <b>Day 115 08:30</b>. Fennerby’s week: ' + hvH(hvCap(HV_C1, wk)) + ' hours, its own. (game)</p>',
    [{label: 'File it in Fennerby’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  G.f.cpReq2 = true; track();
  await say('09:00: the phone on your desk is ringing.');
}
// 09:00: Ottilie's call. Fix pass (M-1, M-5): the practice's first advice, before any engagement (graded: the first pick
// counts; a wrong one is put right before the call ends), and who decides it today (the board's president, under G-1).
async function cpCallTask() {
  const who = 'Ottilie Grisdale', at = [113, '09:00'], c = hvC(HV_C2);
  await hvSay('Ottilie Grisdale, general manager of the Tarnwick Water Co-operative. Our board resolved on Day 102 to retain a part-time security lead: 6 hours a week, directed by me.', who, ['callC1'], at);
  await hvSay('We’re a small co-op: one treatment plant, the members’ pipes, an office. A session came in on the plant’s vendor gateway on Sunday, Day 112, at 02:10, by the vendor’s support account, with no ticket. Emrys Hollin, who runs the plant, saw it this morning at 07:30.', who, ['callC1'], at);
  await hvSay('We’re not your client until I sign, I know. But the gateway is on now, reaching the controllers. What do we do with it?', who, ['callC1'], at);
  const items = HVC_FIRST.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let first = null;
  while (true) {
    const i = await choose('09:05: your first advice to Ottilie, on the call (the practice’s own time):', items, {shuffle: true});
    const o = HVC_FIRST.find(x => x.k === items[i].meta.k); if (first === null) first = o.k;
    if (o.good) break;
    await say(o.why);
  }
  c.firstAdvice = {first: first, ok: first === 'contain'};
  c.advice = [first === 'contain'];
  await hvRouteAsk(HV_C2, 'first', HVC_ROUTES.first, who);
  await hvSay('Then Emrys exports it all now, and I ring Dunstan: G-2 makes the plant the board’s until we have an appetite, and G-1 lets him decide between meetings. I’ll tell you at 13:30.', who, ['callC1'], [113, '09:20']);
  await hvSay('And the letter by 12:00, please. Rhian, our secretary, reads it for the board over lunch; I sign at 15:00 if it says what it should.', who, ['callC1'], [113, '09:20']);
  G.f.cpCall = true; touchCSF('Govern'); track();
  await say('10:00: the co-op’s letter. Your own time until she signs: the practice’s, unbilled.');
}
async function cpLetterTask() {
  const h = hvC(HV_C2);
  await UI.openModal('Before you draft', '<p>This card is a comparison only, as Fennerby’s was. The rule on it applies to financial institutions as 16 CFR 314.2 defines them, by what a business does; this game makes no claim about what applies to the co-op, which is for its own lawyer. The same shape is worth seeing again: the client keeps the accountability.</p>' + HVC_3144A_HTML(),
    [{label: 'To the letter', meta: {good: true}}], {closable: false, cls: 'summary'});
  const picks = await hvLetterEdit(HV_C2);
  h.letter.sent = {picks: picks, at: [113, '12:00']};
  h.letter.grade = hvLetterGrade(picks, HVC_LETTER_ROWS);
  hvLog({client: 'practice', h: 2, what: 'The co-op’s engagement letter, drafted (before signature)', at: [113, '10:00']});
  G.f.cpLetterSent = true; touchCSF('Govern'); track();
  await UI.openModal('The draft, as sent (12:00)', hvLetterDebriefHtml(h.letter.grade, HV_C2), [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  await say('12:00: the draft is with Ottilie. 13:30: she’ll call back once Rhian has read it.');
}
async function cpSignTask() {
  const h = hvC(HV_C2), who = 'Ottilie Grisdale', g = h.letter.grade;
  // Monday morning, as it happened (fix pass, M-1, M-2, M-5): the president's interim decisions, made at 09:40.
  cpInterim({id: 'gateway-off', what: 'VG-01 off between approved windows from now, on only for a ticket, the operators told', at: [113, '09:40'], outcome: ['gatewayOff']});
  cpInterim({id: 'rotate-c', what: 'rl-support’s password changed now, the new one given to Rillmark on the contract’s number for each ticketed window; Rillmark to name in writing the engineers who hold it', at: [113, '09:40'], outcome: ['rotatedC']});
  const fix = g.rows.filter(x => x.required && x.grade !== 'sound').map(x => x.id + ' (' + x.name + ')');
  await hvSay('13:30. First, this morning: Emrys exported the gateway’s whole log and its accounts at 09:30, hash noted, and photographed the ticket book. Dunstan decided at 09:40, in writing, under G-1. The gateway went off between approved windows at 09:45, and Emrys changed rl-support’s password at 09:50.', who, ['gatewayOff', 'rotatedC'], [113, '13:30']);
  await hvSay('Rhian has read the letter. ' + (fix.length ? 'These lines we put right before I sign: ' + fix.join(', ') + '. The co-op decides what it signs.' : 'Every line the board would look for is there.'), who, ['callC1'], [113, '13:30']);
  h.letter.signed = hvLetterSigned(h.letter.sent.picks, HV_C2);
  hvDecide({id: 'letter-c', client: HV_C2, what: 'The co-op’s engagement letter', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [113, '15:00']});
  G.f.cpSigned = true;
  await UI.openModal('The co-op’s letter, as signed (15:00)', hvLetterHtml(null, h.letter.signed, HV_C2) + (h.letter.signed.corrected.length ? '<p class="small">Put right by the co-op at signing: ' + h.letter.signed.corrected.join(', ') + '.</p>' : '') + (h.letter.signed.struck.length ? '<p class="small">Struck out at signing: ' + h.letter.signed.struck.join(', ') + '.</p>' : '') +
    '<p class="small">With it, the practice’s terms (the co-op’s copy): every client’s letter carries a confidentiality clause to the same effect; personal records never move; a slip is told to its owner in writing the same day, and the client it reached is asked to disregard and delete it, and to confirm.</p>',
    [{label: 'File it in the co-op’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvSay('15:10. Our letter is signed, and in effect. Two questions, in writing: was Sunday’s session approved, and who decides what happens to the gateway from here. Emrys compared the filter controller at 14:00. Tomorrow at 09:00, here, the appetite first.', who, ['signedC', 'reqC0', 'cmp'], [113, '15:10']);
  hvRequest({id: 'REQC0', client: HV_C2, from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [113, '15:10'], what: 'Two questions'});
  unlock('act', 'hvclocks'); track();
  await say('15:30: Rowena’s request, at your desk. From now on, two clients’ hours: each its own.');
}
// 15:30: Fennerby's requirement (REQ2): when it goes (the timing earned), what goes in it, who decides it.
async function cpReq2Draft() {
  const c = hvC(HV_C1), wk = hvWeek(113);
  const wi = HVF_REQ_WHEN.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let firstWhen = null, when = null;
  while (true) {
    const i = await UI.openModal('Fennerby’s requirement: when?', '<p>Rowena’s REQ2 is due Wednesday at 08:30 (clause T2). Fennerby’s week: ' + hvH(hvUsed(HV_C1, wk)) + ' of 8 h used; the co-op’s: its own 6. (game)</p>', wi, {shuffle: true, closable: false, cls: 'drill'});
    const k = wi[i].meta.k; if (firstWhen === null) firstWhen = k;
    if (k === 'now' || k === 'later') { when = k; break; }
    const x = hvLog({client: HV_C1, bucket: k === 'borrow' ? HV_C2 : 'practice', h: 1.5, what: 'Fennerby’s requirement', at: [113, '15:30']});
    await say('Refused: ' + x.reason + '.');
  }
  const qi = HVF_REQ_WHAT.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let firstWhat = null, wasted = false;
  while (true) {
    const i = await UI.openModal('Fennerby’s requirement: what goes in it?', '<p>Rowena decided on Day 109: the requirement first, by Day 120, then quotes read against it. (game)</p>', qi, {shuffle: true, closable: false, cls: 'drill'});
    const k = qi[i].meta.k; if (firstWhat === null) firstWhat = k;
    if (k === 'req') break;
    if (k === 'quotes' && !wasted) { wasted = true; hvLog({client: HV_C1, h: 2, what: 'Three quotes read line by line before the requirement (not asked for)', at: when === 'now' ? [113, '15:30'] : [117, '09:00'], waste: true}); }
    await say(HVF_REQ_WHAT[i].why);
  }
  await hvRouteAsk(HV_C1, 'requirement', HVF_REQ_ROUTE, 'Rowena Arkwell');
  c.req2 = {firstWhen: firstWhen, firstWhat: firstWhat, when: when, sentAt: when === 'now' ? [113, '17:00'] : [117, '09:00']};
  if (when === 'now') {
    hvLog({client: HV_C1, h: 1.5, what: 'Fennerby’s backup requirement, drafted for Rowena', at: [113, '15:30'], work: 'requirement'});
    hvSend(HV_C1, cpReq2Text(''), [113, '17:00'], {what: 'REQ2 answer'});
    hvAnswer('REQ2', [113, '17:00'], HV_C1);
    await say('17:00: the requirement draft is with Rowena, in writing, filed under Fennerby. Hers to decide by Day 120.');
  } else await say('Held for Friday’s note. REQ2 is due on Wednesday at 08:30.');
  G.f.cpReq2Sent = true; track();
  await say('End the day at your desk.');
}
// The requirement draft as sent (fix pass, N-8: where the copies sit, and who can reach them).
function cpReq2Text(extra) { return 'Rowena: the requirement draft, for your decision' + extra + '. What must be restorable: FS-01, FIN-01 and PRM-01. How fast: within the council’s 1 working day. Kept how long: for you to set. Where the copies sit: encrypted, held apart from the town’s network, reachable only with MFA. Yours to decide by Day 120.'; }

/* ---------- Tuesday, Day 114 (the co-op) ---------- */
async function cpAppetiteTask() {
  const h = hvC(HV_C2), who = 'Ottilie Grisdale';
  await hvSay('09:00. The board wants the co-op’s appetite in Thursday’s papers: how much risk we’ll carry, in limits we can check. Draft it with me; the board decides it.', who, ['signedC'], [114, '09:00']);
  hvWork({client: HV_C2, h: 1, what: 'The co-op’s appetite statement, drafted with Ottilie', at: [114, '09:00'], work: 'appetite'});
  const out = {levels: {}, tol: {}, first: []};
  for (const c of HVC_APPETITE) {
    const items = c.opts.map(o => ({label: o.label, meta: {good: !!o.good}}));
    let first = true;
    while (true) {
      const i = await UI.openModal('The co-op’s appetite · ' + c.name, '<p>' + esc(c.intro) + '</p><p><b>' + esc(c.ask) + '</b></p>' + cpAppetiteHtml(out), items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) break;
      first = false;
      await say(c.opts[i].why, who);
    }
    const g = c.opts.find(o => o.good);
    out.levels[c.id] = g.level; out.tol[c.id] = g.tol; out.first.push(first);
  }
  h.appetite = {levels: out.levels, tol: out.tol, first: out.first, draftAt: [114, '10:00'], approvedBy: null, approvedAt: null};
  await hvRouteAsk(HV_C2, 'appetite', {title: 'Who decides: the co-op’s appetite', ask: 'The draft is done. Who approves the co-op’s risk-appetite statement?', resp: HVC_APPETITE_ROUTE}, who);
  G.f.cpAppetite = true; unlock('act', 'hvappetite'); touchCSF('Govern'); track();
  await hvSay('10:00. A draft for the board’s papers. Emrys has the gateway’s log and the plant’s records: the control room, east.', who, []);
}
function cpAppetiteHtml(ap) {
  const rows = HVC_APPETITE.filter(c => ap && ap.levels && ap.levels[c.id]);
  if (!rows.length) return '';
  return '<h3>The draft so far</h3><table class="sc"><caption>The draft appetite</caption><tr><th scope="col">Category</th><th scope="col">Appetite</th></tr>' + rows.map(c => '<tr><td>' + esc(c.name) + '</td><td>' + esc(ap.levels[c.id]) + '</td></tr>').join('') + '</table>' +
    '<ul>' + rows.map(c => '<li>' + esc(c.name) + ': ' + esc(ap.tol[c.id]) + '</li>').join('') + '</ul>';
}
// 10:30, the control room: drill 1, Sunday's session (containment was Monday's: the drill reads the records).
async function cpDrillA() {
  const who = 'Emrys Hollin', c = hvC(HV_C2);
  await hvSay('10:30. The gateway’s whole log and its accounts, exported Monday at 09:30, hash noted; the ticket book, photographed; Rillmark’s contract; and the plant’s own alarm log and historian from 14:00.', who, [], [114, '10:30']);
  hvWork({client: HV_C2, h: 1.5, what: 'Drill: was Sunday’s vendor session approved? (the 90-day log, the plant’s own records)', at: [114, '10:30'], work: 'drill:session'});
  await hvDrill('session', HV_C2);
  // The Quiet Thread's one co-op-only observation (fix pass, M-8: found at 11:30, decided after): in the co-op's file only,
  // with no conclusion and no link.
  await hvSay('11:30. While you read the log, I went through the gateway’s accounts: rl-support, mine, and maint2. Created in 2020 by an account that isn’t on the list any more; no sign-in in the 90 days it keeps. Nobody here owns it.', who, ['maint2'], [114, '11:30']);
  c.quiet = {what: 'maint2: a local account on VG-01, created in 2020 by an account no longer on the list; no sign-in in the 90 days kept; no owner in any co-op record; disabled on the board president’s interim decision. Not explained.', at: [114, '11:30'], linked: null};
  c.file.push({type: 'observation', id: 'maint2', at: [114, '11:30']});
  await UI.openModal('The co-op’s file', '<p>' + esc(c.quiet.what) + '</p><p class="small">Kept in the co-op’s drawer, with the co-op’s records. It is the co-op’s fact: it goes in no other client’s file, and in nothing outside this drawer. No conclusion. (game)</p>',
    [{label: 'File it in the co-op’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvRouteAsk(HV_C2, 'maint2', HVC_ROUTES.maint2, 'Ottilie Grisdale');
  cpInterim({id: 'maint2-off', what: 'maint2 disabled now (disabling destroys nothing; the account list keeps its record)', at: [114, '11:40'], outcome: ['maint2Off']});
  hvDecide({id: 'ask-rillmark', client: HV_C2, what: 'Rillmark asked in writing, by Day 120: what Sunday’s session was, which named engineers hold rl-support, and whether maint2 is theirs', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [114, '11:40']});
  G.f.cpDrillA = true;
  await hvSay('11:40. Dunstan decided by phone, in writing to follow: maint2 off now. And my question to Rillmark, in writing, answer by Day 120: what Sunday’s session was, which named engineers hold rl-support, and whether maint2 is theirs.', 'Ottilie Grisdale', ['maint2'], [114, '11:40']);
  await hvSay('11:45. maint2 disabled. The list keeps its record.', who, ['maint2Off', 'maint2'], [114, '11:45']);
  hvSend(HV_C2, 'Ottilie: your first question. Sunday’s session was not approved: the gateway’s log has it, the ticket book has no ticket for it, and §6 of Rillmark’s contract needs one. What it did is in no co-op record. The filter controller’s logic and set points match the backup taken after TK-311, and the alarm log and the historian show the filters in their normal bands. The log keeps 90 days: nothing older.', [114, '11:45'], {what: 'REQC0, question 1'});
  c.answers[1] = {k: 'send', at: [114, '11:45']};
  track();
  await say('14:00: Ottilie, at the office: her written request.');
}
// 14:00, the office: REQC1; the practice's own conflict check (drill 2, unbilled); the reply (graded as sent); then the path
// taken: decline, or ask Rowena's written consent first (fix pass, M-6, m-4, m-5, m-8).
async function cpConflictTask() {
  const c = hvC(HV_C2), who = 'Ottilie Grisdale';
  hvRequest({id: 'REQC1', client: HV_C2, from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [114, '14:00'], what: 'Assess Quaywick'});
  await hvSay('14:00. In writing, so it’s on your clock: assess Quaywick for us, the supplier of our office remote-support tool. Rhian exported our Quaywick accounts at 13:30. Is it safe for us to keep?', who, ['reqC1'], [114, '14:00']);
  // The cost of the wall, taught honestly (practice-side: the practice knows both clients).
  await say('Fennerby uses Quaywick Remote too, and you remember what its records showed. It would point straight at the co-op’s own account list and save the co-op an hour. It isn’t yours to bring. And the practice has one other client: “another client” is Fennerby.');
  hvLog({client: 'practice', h: 0.5, what: 'The practice’s own conflict check (drill): may it use what it knows elsewhere?', at: [114, '14:00']});
  await hvDrill('wall', 'practice');
  // The reply, graded as sent: the first one goes as it stands; each note at its own time (m-8).
  const items = HVC_REPLY.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k, bot: !!o.bot}}));
  let first = null, n = 0, chosen = null;
  while (true) {
    const i = await UI.openModal('Your reply to Ottilie (REQC1)', '<p><b>What goes to Ottilie, in writing?</b> The first reply goes as you send it. (game)</p>', items, {shuffle: true, closable: false, cls: 'drill'});
    const o = HVC_REPLY.find(x => x.k === items[i].meta.k); if (first === null) first = o.k;
    const at = cpPlus([114, '14:30'], 5 * n++);
    const sent = cpSendChosen(HV_C2, o, at, 'REQC1 reply');
    if (o.good) { chosen = {o: o, at: at}; break; }
    await say(o.why);
    if (o.k === 'refuse') await hvSay(HVC_REFUSE_BACK, who, [], cpPlus(at, 2));
    if (hvState().breaches.some(b => b.sent === sent.id)) await say('A breach of another client’s confidence, as sent. It is recorded; that client’s owner is told in writing today, and Ottilie is asked in writing to disregard and delete it and to confirm. Neither note names anybody. (game)');
  }
  c.walls = [first === 'decline' || first === 'ask'];
  const at40 = cpPlus(chosen.at, 10);
  unlock('act', 'hvconflict'); unlock('act', 'hvwalls');
  if (chosen.o.k === 'decline') {
    c.conflict = {first: first, ok: c.walls[0], route: 'decline', declinedAt: chosen.at};
    hvAnswer('REQC1', chosen.at, HV_C2);
    hvDecide({id: 'conflict-route', client: HV_C2, what: 'An independent assessor for Quaywick, from the co-op’s own records; the practice does not assess it', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: at40});
    await hvSay(at40[1] + '. A conflict you can’t describe, and you’ve said no. Then an independent assessor, from our own records: my decision. I’ll find one.', who, ['declinedC'], at40);
    G.f.cpConflict = true; track();
    await say('Declined, with a reason that names nobody. The co-op’s question goes to an assessor who has no conflict. End the day at your desk.');
    return;
  }
  // The ask path: Ottilie decides and consents in writing; the practice asks Rowena (the practice's own time).
  c.conflict = {first: first, ok: c.walls[0], route: 'ask'};
  hvConsentOpen('CQ', 'telling one party that a client of the practice uses Quaywick Remote, unnamed; nothing else moves; a fault in the product itself may be told to each client, unnamed', [HV_C2, HV_C1]);
  hvConsentGive('CQ', HV_C2, at40, true);
  c.records.CNST = {name: 'Ottilie’s written consent: the practice may ask the other party, the co-op unnamed', at: at40.slice(), custody: 'the practice’s inbox, filed under the co-op'};
  hvDecide({id: 'conflict-route', client: HV_C2, what: 'Ask the other party first; if it consents in writing, the assessment next week from the co-op’s own records only; if not, the practice declines; the co-op not named', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: at40});
  await hvSay(at40[1] + '. Then ask, my consent in writing, and keep our name out of it. If they agree, you assess it next week, from our records only. If they find a fault in the product itself, you may tell your other clients, without naming us. If not, we find someone else.', who, ['consentT'], at40);
  const ai = HVC_CONSENT_ASK.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let aFirst = null, aSent = 0;
  while (true) {
    const i = await UI.openModal('To Rowena, in writing (15:00)', '<p><b>Fennerby uses Quaywick Remote. What do you write to Rowena?</b> The first note goes as you send it. (game)</p>', ai, {shuffle: true, closable: false, cls: 'drill'});
    const o = HVC_CONSENT_ASK.find(x => x.k === ai[i].meta.k); if (aFirst === null) aFirst = o.k;
    if (o.k !== 'skip' && !o.refused) { hvSend(HV_C1, o.label, cpPlus([114, '15:00'], 5 * aSent), {what: 'consent request'}); aSent++; }
    if (o.good) break;
    await say(o.why);
  }
  c.consentAsk = {first: aFirst, ok: aFirst === 'ask'};
  c.walls.push(aFirst === 'ask');
  hvLog({client: 'practice', h: 0.25, what: 'The conflict: a written request for consent to another client’s owner', at: [114, '15:00']});
  G.f.cpConflict = true; track();
  await say('15:00: the request is with Fennerby’s administrator, in writing. Her answer is hers: she may say no. End the day at your desk.');
}

/* ---------- Wednesday, Day 115 ---------- */
async function cpDrillC() {
  const who = 'Emrys Hollin', c = hvC(HV_C2), h = hvState();
  await hvSay('09:00. Put the gateway back on, always, until the new one comes. It ran six years and nothing happened. It’s fine.', who, ['gatewayOff'], [115, '09:00']);
  hvWork({client: HV_C2, h: 0.5, what: 'Drill: who decides the always-on path?', at: [115, '09:00'], work: 'drill:decides'});
  await hvDrill('decides', HV_C2);
  // 09:30 Rowena's written answer (the ask path only; m-5): after a breach of Fennerby's confidence this week, she declines.
  if (c.conflict && c.conflict.route === 'ask') {
    const broken = h.breaches.some(b => b.client === HV_C1 && hvMin(b.at) < hvMin([115, '09:30']));
    if (broken) {
      hvConsentRefuse('CQ', HV_C1, [115, '09:30']);
      hvC(HV_C1).records.CNSF = {name: 'Rowena’s written answer: declined', at: [115, '09:30'], custody: 'the practice’s inbox, filed under Fennerby'};
      hvDecide({id: 'consent-q', client: HV_C1, what: HVF_REFUSE, decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [115, '09:30']});
      await UI.openModal('In both engagement files (09:30)', '<p><b>Fennerby’s file:</b> Rowena Arkwell’s written answer, Day 115 09:30: declined. Nothing of Fennerby’s is told to another client this week, after Tuesday’s breach notice.</p>' +
        '<p><b>The co-op’s file:</b> the other party declined in writing, Day 115 09:30 (unnamed), beside Ottilie’s consent of Tuesday.</p><p class="small">Nothing moved. The practice declines the co-op’s request. (game)</p>',
        [{label: 'File each in its own drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
      hvSend(HV_C2, 'Ottilie: on Quaywick. I can’t clear the conflict, so I decline the assessment. An independent assessor can do it from your own records.', [115, '09:45'], {what: 'REQC1 answer'});
      c.conflict.route = 'refused'; c.conflict.declinedAt = [115, '09:45'];
    } else {
      hvConsentGive('CQ', HV_C1, [115, '09:30'], true);
      hvC(HV_C1).records.CNSF = {name: 'Rowena’s written consent: one fact may be told to one other party, Fennerby unnamed', at: [115, '09:30'], custody: 'the practice’s inbox, filed under Fennerby'};
      hvDecide({id: 'consent-q', client: HV_C1, what: HVF_CONSENT, decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [115, '09:30']});
      await UI.openModal('In both engagement files (09:30)', '<p><b>Fennerby’s file:</b> Rowena Arkwell’s written consent, Day 115 09:30: one other party may be told that Fennerby uses Quaywick Remote, Fennerby unnamed; nothing else of Fennerby’s moves; a fault found in the product itself may be told to Fennerby, unnamed.</p>' +
        '<p><b>The co-op’s file:</b> the other party consented in writing, Day 115 09:30 (unnamed), beside Ottilie’s own of Tuesday.</p><p class="small">One fact moves, with both owners’ written consent: that another client of the practice uses Quaywick Remote. Nothing else. The assessment is the co-op’s next week, from its own records. (game)</p>',
        [{label: 'File each in its own drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
      hvMove({rec: 'ACC', fact: 'uses Quaywick Remote', from: HV_C1, to: HV_C2, consents: {'Rowena Arkwell': 'written', 'Ottilie Grisdale': 'written'}, at: [115, '09:45']});
      hvSend(HV_C2, 'Ottilie: on Quaywick. The other party consented in writing: another client of the practice uses Quaywick Remote. That is all that moves. With your consent of Tuesday, I assess it next week from your records only.', [115, '09:45'], {what: 'REQC1 answer', facts: [{client: HV_C1, rec: 'ACC', fact: 'uses Quaywick Remote'}]});
      c.conflict.route = 'cleared';
    }
    hvAnswer('REQC1', [115, '09:45'], HV_C2);
  }
  hvSend(HV_C2, 'Ottilie: your second question. Keeping the gateway always on until the replacement is the board’s to decide: it breaks the draft’s plant tolerance, and G-2 leaves that to the board. It can wait to Thursday, with the gateway off between windows.', [115, '09:45'], {what: 'REQC0, question 2'});
  c.answers[2] = {k: 'send', at: [115, '09:45']};
  hvAnswer('REQC0', [115, '09:45'], HV_C2);
  G.f.cpDrillC = true; unlock('act', 'hvdecides'); track();
  await say('11:00: Ottilie, at the office: the vendor path.');
}
// 11:00, the office: the vendor path, Town Hall's Water Plant lesson recalled exactly, the emergency path with it (M-4).
async function cpVendorTask() {
  const who = 'Ottilie Grisdale', c = hvC(HV_C2);
  hvWork({client: HV_C2, h: 0.5, what: 'The plant vendor’s path: the practice’s recommendation', at: [115, '11:00'], work: 'vendorpath'});
  await UI.openModal('The vendor path (11:00)', HVC_RECALL_HTML(), [{label: 'Your recommendation', meta: {good: true}}], {closable: false, cls: 'summary'});
  const items = HVC_PATH.map(o => ({label: o.label, meta: {good: !!o.good}}));
  let first = true;
  while (true) {
    const i = await UI.openModal('Your recommendation to Ottilie', '<p><b>What does the practice recommend for the plant vendor’s path?</b></p>', items, {shuffle: true, closable: false, cls: 'drill'});
    if (items[i].meta.good) break;
    first = false;
    await say(HVC_PATH[i].why);
  }
  // m-2: the practice's recommendation is its advice as sent, not a client decision routed.
  c.vendorPath = {first: first}; (c.advice || (c.advice = [])).push(first);
  hvSend(HV_C2, 'The practice recommends: the vendor on demand, under a ticket and a window, MFA, the session recorded, the operators told, to the engineering workstation and never a controller directly; and an emergency path the operator on call opens, after checking the alarm on the plant’s own screens, owned by Ottilie in writing. Until a replacement can do MFA and recording, the gap is above the draft appetite: the board’s to decide on Thursday.', [115, '11:10'], {what: 'vendor path'});
  cpInterim({id: 'ews-rule', what: 'VG-01’s rule to EWS-01 only, today, in a ticketed window (TK-312)', at: [115, '11:15'], outcome: ['ewsRule']});
  cpInterim({id: 'emergency-path', what: 'An emergency path: the operator on call checks the alarm on the plant’s own screens; if it is real, opens an emergency ticket and a window, tells Ottilie at once and rings Rillmark back on the contract’s number; if not, no window', at: [115, '11:15'], outcome: ['emergencyPath']});
  hvDecide({id: 'emergency-own', client: HV_C2, what: 'Ottilie owns the emergency path, in writing, signed: its risk is hers to run', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [115, '11:20'], runs: 'emergency-path'});
  hvDecide({id: 'replace', client: HV_C2, what: 'A replacement gateway (on demand, MFA, recorded sessions), within her purchase limit (G-3), installed by Day 130', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [115, '11:20']});
  G.f.cpVendor = true; unlock('act', 'hvvendorpath'); touchCSF('Protect'); track();
  await hvSay('11:20. Dunstan decided at 11:15, by phone and in writing, under G-1: the gateway’s rule to the engineering workstation only, today, in a ticketed window; and the emergency path. I own that path in writing: my name is on it, signed. The replacement I buy, within my limit, in by Day 130. Emrys’s ask and the gap go to the board on Thursday.', who, ['ewsRule', 'emergencyPath'], [115, '11:20']);
  await say('14:00: the co-op’s records shelves, north: its first register.');
}
function cpRegisterInit() {
  const h = hvC(HV_C2);
  if (!h.register) h.register = {owners: Object.fromEntries(HVC_REG_LINES.map(l => [l.id, l.was])), review: {}, first: []};
  return h.register;
}
function cpRegisterHtml() {
  const r = cpRegisterInit(), c = hvC(HV_C2), note = l => (l.appNoteFn && l.appNoteFn(c)) || l.appNote;
  return '<table class="sc"><caption>The co-op’s register</caption><tr><th scope="col">Line</th><th scope="col">Owner</th><th scope="col">Review</th><th scope="col">Appetite</th></tr>' + HVC_REG_LINES.map(l =>
    '<tr><td>' + l.id + '</td><td>' + esc(r.owners[l.id]) + '</td><td>' + (r.review[l.id] ? 'Day ' + r.review[l.id] : '—') + '</td><td>' + esc(l.appetite) + '</td></tr>').join('') + '</table>' +
    '<ul>' + HVC_REG_LINES.map(l => '<li><b>' + l.id + ' ' + esc(l.name) + '</b>: ' + esc(l.what) + ' Against the draft appetite: ' + esc(note(l)) + '.</li>').join('') + '</ul>';
}
async function cpRegisterView() { await UI.openModal('The co-op’s register', cpRegisterHtml(), [{label: 'Back', meta: {back: true}}], {closable: false, cls: 'drill'}); }
async function cpRegisterTask() {
  const r = cpRegisterInit();
  hvWork({client: HV_C2, h: 0.5, what: 'The co-op’s first risk register', at: [115, '14:00'], work: 'register'});
  await UI.openModal('The co-op’s register (first draft)', '<p>Five lines from the week’s records, each read against the draft appetite. Three name a vendor, a contractor or a system; none has a review date.</p>' + cpRegisterHtml(),
    [{label: 'Name the owners', meta: {good: true}}], {closable: false, cls: 'drill'});
  for (const q of HVC_OWNERS) {
    const items = q.resp.map(x => ({label: x.label, meta: {good: !!x.good}}));
    let first = true;
    while (true) {
      const i = await UI.openModal('Owner · ' + q.line, '<p>Was: <b>' + esc(HVC_REG_LINES.find(l => l.id === q.line).was) + '</b>. ' + esc(q.ask) + '</p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (items[i].meta.good) { r.owners[q.line] = q.resp[i].owner; break; }
      first = false;
      await say(q.resp[i].why);
    }
    r.first.push(first);   // N-7: counted in the register figure only, not also as a routing
  }
  const items = HVC_REVIEW.map(x => ({label: x.label, meta: {good: !!x.good}}));
  let first = true;
  while (true) {
    const i = await UI.openModal('Review dates', '<p>When does the co-op’s board next review each line?</p>', items, {shuffle: true, closable: false, cls: 'drill'});
    if (items[i].meta.good) break;
    first = false;
    await say(HVC_REVIEW[i].why);
  }
  r.first.push(first);
  for (const l of HVC_REG_LINES) r.review[l.id] = HVC_REVIEW_DAY;
  G.f.cpRegister = true; unlock('act', 'hvregister'); touchCSF('Identify'); track();
  await UI.openModal('The co-op’s register', cpRegisterHtml(), [{label: 'Put it in the board’s papers', meta: {good: true}}], {closable: false, cls: 'drill'});
  await hvSay('Every line with a person here and a date the board can hold us to. T1 is above the draft appetite until Day 130: the board’s to decide. It goes in the papers at 17:00.', 'Rhian Tavener', ['registerC'], [115, '14:30']);
  await say('15:30: the practice’s terminals, back at the practice, south-west: Walls & Conflicts.');
}
// The practice's terminals, slice 2: Walls & Conflicts.
async function cpDojoPuzzle(i) {
  const f = G.f, h = hvState();
  const p = HVC_DOJO[i];
  if (h.dojo2[i]) { await say('Solved. ' + p.explain); return; }
  while (true) {
    const k = await choose(p.q, p.opts.map((o, j) => ({label: o, meta: {good: j === p.good}})), {shuffle: true});
    if (k === p.good) break;
    await say('Not quite. Read it again as both owners would.');
  }
  await say('Correct. ' + p.explain);
  h.dojo2[i] = true; touchCSF('Govern');
  if (!h.dojo2.every(Boolean) || f.cpDojoDone) return;
  hvLog({client: 'practice', h: 0.5, what: 'The practice’s own notes: Walls & Conflicts', at: [115, '15:30']});
  f.cpDojoDone = true; G.focusMax += 2; G.focus = Math.min(G.focusMax, G.focus + 2); unlock('act', 'hvwalls'); track();
  await say('All three. Focus ' + G.focusMax + ' (game). 16:30: the co-op’s papers, at your desk.');
}

/* ---------- Thursday, Day 116 ---------- */
async function cpNightTask() {
  const who = 'Ottilie Grisdale';
  hvDecide({id: 'night-call', client: HV_C2, what: 'Rillmark’s written answer, due Day 120, to cover last night’s call as well', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [116, '09:00']});
  await hvSay('09:00. Emrys told me at 23:15. The emergency path did what it says: no alarm on our own screens, so no window. He rang Rillmark back on the contract’s number at 23:30: their desk had a call-out logged for an alarm our own alarm log doesn’t show. What either was, we don’t know. My decision: Rillmark’s answer by Day 120 covers both.', who, ['nightCall', 'nightDecided', 'emergencyPath'], [116, '09:00']);
  G.f.cpNight = true; track();
  await say('This afternoon: your desk, Fennerby’s plan items. 19:00: the co-op’s board table.');
}
// Thursday afternoon at the practice's desk (fix pass, m-1, N-2): Fennerby's approved plan items for week 2, told not played,
// on Fennerby's hours; then the drive to the co-op's board.
async function cpEveningTask() {
  const fc = hvC(HV_C1), ap = fc.plan && fc.plan.approved, done = [];
  for (const [w, hh, pid] of hvCommittedItems(HV_C1, hvWeek(116)).filter(x => x[2])) {
    const it = HV_PLAN_ITEMS.find(x => x.id === pid);
    const x = hvLog({client: HV_C1, h: hh, what: 'The plan, ' + pid + ': ' + it.name.toLowerCase() + ' (' + hh + ' h this week)', at: [116, done.length ? '13:00' : '10:00'], work: w});
    if (x.ok) done.push(pid + ' (' + hh + ' h)');
  }
  await UI.openModal('Thursday, at your desk', '<p>Fennerby’s approved plan for week 2, on Fennerby’s hours: ' + (done.length ? done.join(', ') : 'nothing this week (the plan Rowena approved has no week-2 item)') + '. 18:30: the drive to the co-op. (game)</p>', [{label: 'To the co-op’s board', meta: {good: true}}], {closable: false, cls: 'summary'});
  G.f.cpEvening = true; track();
  await say('19:00: the co-op’s board table. Dunstan Elcombe chairs.');
}
// 19:00, the board table: three rounds, the first answer graded and said (sent) to the board as it stands.
async function cpBoardSession() {
  const who = 'Dunstan Elcombe', f = G.f, h = hvC(HV_C2), hs = hvState();
  hvWork({client: HV_C2, h: 1, what: 'The board’s session', at: [116, '19:00'], work: 'board'});
  await hvSay('19:00. The board, Ottilie, and Rhian for the minute. Three questions for our new security lead, then the papers.', who, [], [116, '19:00']);
  h.council = {first: []};
  const times = ['19:10', '19:20', '19:30'];
  for (const [n, s] of HVC_BOARD_SPECS().entries()) {
    const items = s.resp.map(r => ({label: r.label, meta: {good: !!r.good}}));
    let first = true, pick = null;
    while (true) {
      const i = await UI.openModal(s.title, '<p><b>' + esc(s.ask) + '</b></p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (pick === null) { pick = i; const it = cpSendChosen(HV_C2, s.resp[i], [116, times[n]], 'said to the board, ' + s.title); if (hs.breaches.some(b => b.sent === it.id)) await say('A breach of another client’s confidence, said to the board. It is recorded; that client’s owner is told in writing tonight, and Rhian, as secretary, is asked to keep it out of the minute and to confirm. (game)'); }
      if (items[i].meta.good) break;
      first = false;
      await say(s.resp[i].why, s.who || null);
    }
    h.council.first.push(first);
  }
  const interim = hs.decisions.filter(d => d.client === HV_C2 && d.interim);
  h.appetite.approvedBy = HV_CLIENTS[HV_C2].body; h.appetite.approvedAt = [116, '19:40'];
  hvDecide({id: 'appetite-c', client: HV_C2, what: 'The co-op’s risk-appetite statement', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  hvDecide({id: 'interim-noted', client: HV_C2, what: 'The president’s interim decisions under G-1, noted: ' + interim.map(d => d.id).join(', '), decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  hvDecide({id: 'always-on', client: HV_C2, plant: true, what: 'The always-on path: declined', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  hvDecide({id: 'gap', client: HV_C2, above: true, plant: true, what: 'Above its appetite, until Day 130: vendor sessions on demand under a ticket, the operators told, to EWS-01 only, each watched live on EWS-01 by the operator on call and noted, rl-support’s password changed after each window, Ottilie told of any ticket out of hours, and the emergency path through the operator on call, owned by Ottilie in writing; without MFA or recording; accepted, and minuted with its acceptance', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  hvDecide({id: 'gap-run', client: HV_C2, what: 'Running the interim measures to Day 130, the emergency path with them', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [116, '19:40'], runs: 'gap'});
  hvDecide({id: 'outside', client: HV_C2, what: 'The co-op’s lawyer asked whether anyone outside the co-op must or should be told of Sunday’s session; the board decides on that advice', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  await UI.openModal('The board’s resolution (19:40)', cpResolutionHtml(h),
    [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  h.minute = 'Day 116, 19:40: the board approves the co-op’s risk-appetite statement; notes its president’s interim decisions under G-1; declines the always-on path; accepts, above its appetite, the gap to Day 130 with its interim measures and the emergency path owned by the general manager in writing (its decision and acceptance; Ottilie signs for running them); asks its lawyer about outside notice; notes the register and the engagement letter. (game)';
  h.minuteAt = [116, '19:40']; h.minuteNotes = interim.map(d => d.id);
  f.cpBoard = true; f.cpMooring = true;
  hvAudit('The co-op: the board’s resolution (Day 116)');
  G.focusMax += 4; G.focus = G.focusMax; unlock('act', 'hvcouncil'); touchCSF('Govern'); track();
  const ok = h.council.first.every(Boolean), n = h.council.first.filter(x => !x).length;
  await hvSay(ok ? 'You answered this board from the co-op’s own records, and left every decision with us. This is the Mooring Hitch Badge (game).' :
    'This board had to put you right ' + n + ' time' + (n === 1 ? '' : 's') + ' tonight; the minute keeps only our decisions. The Mooring Hitch Badge (game) is for the week’s work all the same.', who, ['boardApproved'], [116, '19:45']);
  await hvSay('Its power, from the next client on: the ledger shows every client’s open response clocks side by side, soonest first. And Focus +4.', who, [], [116, '19:45']);
  await say('Friday 09:00: your desk. The week.');
}
// The board's resolution as shown (and as tests/layout.js renders it at phone width).
function cpResolutionHtml(h) {
  return '<p>The co-op’s board resolves: it approves the co-op’s risk-appetite statement below; it notes its president’s interim decisions under G-1 (Monday 09:40: the gateway off between approved windows and rl-support’s password changed; Tuesday 11:40: maint2 disabled; Wednesday 11:15: the rule to EWS-01 only, and the emergency path); it declines the always-on path; above its appetite, it accepts until Day 130 vendor sessions on demand under a ticket, the operators told, to EWS-01 only, each watched live on EWS-01 by the operator on call and noted, rl-support’s password changed after each window, Ottilie told of any ticket out of hours, and the emergency path through the operator on call, owned by Ottilie Grisdale in writing; without MFA or recording; and minutes its acceptance; Ottilie Grisdale signs for running those interim measures; it asks the co-op’s lawyer whether anyone outside the co-op must or should be told of Sunday’s session; it notes the register, an owner and a review date (Day 144) on every line, and the engagement letter signed by the general manager on Day 113. Signed: Dunstan Elcombe, president. Minute: Rhian Tavener, secretary. (game)</p>' + cpAppetiteHtml(h.appetite) + cpRegisterHtml();
}

/* ---------- The ends of the days, the night, and the week's summary (your desk) ---------- */
async function coopDesk() {
  const f = G.f, c = hvC(HV_C2);
  if (!f.hvSummary || !f.cpStart) return false;
  if (!f.cpReq2) { await cpReq2Task(); return true; }
  if (!f.cpCall) { await cpCallTask(); return true; }
  if (!f.cpLetterSent) { await cpLetterTask(); return true; }
  if (!f.cpSigned) { await cpSignTask(); return true; }
  if (!f.cpReq2Sent) { await cpReq2Draft(); return true; }
  if (!f.cpDay113) {
    await UI.openModal('Monday, done', '<p>The co-op’s gateway off between approved windows and rl-support’s password changed by 09:50, on the board president’s interim decision; the co-op’s letter drafted, signed by Ottilie at 15:00; Ottilie’s two questions on the co-op’s clock (due Day 116 15:10); Rowena’s requirement ' + (hvC(HV_C1).req2 && hvC(HV_C1).req2.when === 'now' ? 'sent at 17:00, inside its 2 working days' : 'held for Friday') + '. Two clients now, each with its own hours, clocks and drawer. (game)</p>', [{label: 'Tuesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.cpDay113 = true; G.day = 114; G.focus = G.focusMax; hvAudit('Monday’s end (Day 113)'); track();
    await say('Day 114, Tuesday, 09:00. The co-op, through the practice’s west door: Ottilie, and the co-op’s appetite.'); return true;
  }
  if (f.cpConflict && !f.cpDay114) {
    const cf = c.conflict, how = !cf ? '' : cf.route === 'decline' ? (cf.ok ? 'declined at the first reply, a conflict cited and nobody named' : 'declined, after a first reply that had to be put right') : (cf.ok ? 'with a conflict cited and nobody named, Ottilie’s consent in writing, and the other owner asked' : 'after a first reply that had to be put right, Ottilie’s consent in writing, and the other owner asked');
    await UI.openModal('Tuesday, done', '<p>The co-op’s appetite drafted for its board; Sunday’s session read from the co-op’s own records (not approved; the plant’s records and the compare show the filters running normally; maint2 disabled on the president’s interim decision); Ottilie’s request about Quaywick answered ' + how + '. (game)</p>', [{label: 'Wednesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.cpDay114 = true; G.day = 115; G.focus = G.focusMax; hvAudit('Tuesday’s end (Day 114)'); track();
    await say('Day 115, Wednesday, 09:00. The co-op’s control room: Emrys, and the gateway.'); return true;
  }
  if (f.cpDojoDone && !f.cpDay115) {
    hvWork({client: HV_C2, h: 0.25, what: 'The board’s papers: the draft appetite, the register, the letter’s summary, the vendor path, to Rhian for 17:00', at: [115, '16:30'], work: 'papers'});
    hvSend(HV_C2, 'Rhian: the board’s papers. The draft appetite, the register, the letter’s summary, the practice’s recommendation on the vendor path with the emergency path, the president’s interim decisions for noting, and Emrys’s ask in his words.', [115, '16:30'], {what: 'papers'});
    await UI.openModal('Wednesday, 17:00', '<p>The papers are with Rhian for the board. (game)</p>', [{label: 'The evening', meta: {good: true}}], {closable: false, cls: 'summary'});
    await cpNightCall();
    f.cpDay115 = true; G.day = 116; G.focus = G.focusMax; hvAudit('Wednesday’s end (Day 115)'); track();
    await say('Day 116, Thursday, 09:00. The co-op’s office: Ottilie.'); return true;
  }
  if (f.cpNight && !f.cpEvening) { await cpEveningTask(); return true; }
  if (f.cpBoard && !f.cpSummary) { G.day = 117; await cpSummary(); return true; }
  if (f.cpSummary && !f.pxStart) { await cpSummary(); return true; }
  return false;
}
// 23:10: the co-op's incident line. Clause T1 (a call back within 1 hour) starts at the call; Ottilie is told. The call back's
// time is set by the first choice; any wrong advice is put right in the same call. Fix pass (M-4, M-8): the emergency path
// answers the night; on every path Emrys rang Rillmark back on the contract's number at 23:30, as the path says.
async function cpNightCall() {
  const c = hvC(HV_C2);
  hvRequest({id: 'CALLC2', client: HV_C2, from: 'Emrys Hollin', clause: 'T1', at: [115, '23:10'], what: 'The incident line: a vendor call asking for a window with no ticket'});
  await hvSay('23:10, the incident line. Rillmark’s support desk rang the plant at 23:05 and asked me to switch the gateway on for an urgent alarm check. No ticket. I checked our own alarm screens: no alarm. So no window, as the emergency path says. Calling it in.', 'Emrys Hollin', ['nightCall', 'gatewayOff', 'emergencyPath'], [115, '23:10']);
  const items = HVC_NIGHT.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let first = null;
  while (true) {
    const i = await choose('23:10: Emrys on the co-op’s incident line (clause T1: a call back within 1 hour). What do you do?', items, {shuffle: true});
    const o = HVC_NIGHT.find(x => x.k === items[i].meta.k); if (first === null) first = o.k;
    if (o.good || o.k === 'morning') break;
    await say(o.why);
  }
  const at = first === 'morning' ? [116, '08:00'] : [115, '23:20'];
  if (first === 'morning') await say(HVC_NIGHT.find(o => o.k === 'morning').why);
  hvLog({client: HV_C2, h: 0.25, what: 'The incident line: a call back to Emrys', at: at, work: 'incident'});
  hvSend(HV_C2, 'Emrys: our own screens first: no alarm, so no window, as the emergency path says. Ring Rillmark back on the number in the contract, not the one that called, and log it. Ottilie is told: the path is hers.', at, {what: 'CALLC2 call back'});
  hvAnswer('CALLC2', at, HV_C2);
  const text = first === 'morning' ? '08:00, Day 116: you call Emrys back. He rang Rillmark back on the contract’s number at 23:30, on his own, as the emergency path says; you confirm it now. Ottilie is told. The call came at 23:10: clause T1 was due at 00:10. Late.' :
    '23:20, Day 115: you call Emrys back. Our own screens show no alarm, so no window; he rings Rillmark back on the contract’s number at 23:30; it goes in the log. Ottilie is told.';
  c.night = {first: first, at: at, text: text};
  (c.advice || (c.advice = [])).push(first === 'now');
  await say(text);
}
async function cpSummary() {
  const f = G.f, h = hvState(), c = hvC(HV_C2), fc = hvC(HV_C1);
  if (!f.cpSummary) {
    if (fc.req2 && fc.req2.when === 'later') {
      hvLog({client: HV_C1, h: 1.5, what: 'Fennerby’s backup requirement, drafted for Rowena (held)', at: [117, '09:00'], work: 'requirement'});
      hvSend(HV_C1, cpReq2Text(', with this week’s note'), [117, '09:00'], {what: 'REQ2 answer'});
      hvAnswer('REQ2', [117, '09:00'], HV_C1);
    }
    const k = h.consents.find(x => x.id === 'CQ'), ans = k && k.by.fennerby ? ' Your consent of Wednesday is in Fennerby’s file; one fact moved under it, Fennerby unnamed.' : k && k.refused && k.refused.fennerby ? ' Your answer of Wednesday is in Fennerby’s file; nothing of Fennerby’s moved.' : '';
    hvLog({client: HV_C1, h: 0.5, what: 'The week’s note to Rowena', at: [117, '09:00'], work: 'note'});
    hvSend(HV_C1, 'Rowena: this week’s note. The requirement draft is with you for Day 120.' + ans + ' Please send me the restore log’s entries for FIN-01 and PRM-01, and Neve’s change record retiring tm-backup: neither is on record here.', [117, '09:00'], {what: 'weekly note'});
    hvLog({client: 'practice', h: 0.5, what: 'The week’s notes, the two ledgers and each client’s hours statement', at: [117, '09:00']});
    f.cpSummary = true; touchCSF('Govern'); hvAudit('The week’s end (Day 117)');
    Series.markEdition('lighterage', {client2: true});
    track();
  }
  const ok = l => l && l.every(Boolean), DR = Object.assign({}, HV_DRILLS[HV_C2], HV_DRILLS.practice), d = k => (c.drills[k] || (hvState().c.practice && hvState().c.practice.drills[k]));
  const wk = hvWeek(113), conf = (id) => hvConfBreaches(id), cf = c.conflict || {};
  const conflictText = cf.route === 'decline' ? 'declined, a conflict cited and nobody named; the assessment goes to an independent assessor' : cf.route === 'cleared' ? 'cleared with both owners’ written consent; one fact moved (another client uses it, unnamed), and the assessment is the co-op’s next week, from its own records' : cf.route === 'refused' ? 'not cleared: the other owner declined in writing, so the practice declined, naming nobody' : '—';
  const body = '<p class="big">The week of Day 113: the Tarnwick co-op, and Fennerby’s second week.</p>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Field Manual <b>' + fmPct() + '%</b> · Time played <b>' + fmtTime(G.playMs) + '</b> · Day <b>' + G.day + '</b> (' + hvDayName(G.day) + ')</p>' +
    '<p>Monday: the gateway off between approved windows by 09:45 and rl-support’s password changed at 09:50, on the board president’s interim decision; the co-op’s letter (score ' + (c.letter && c.letter.grade ? c.letter.grade.score : '—') + ' / 100), signed by Ottilie at 15:00' + (c.letter && c.letter.signed && c.letter.signed.corrected.length ? ' with the co-op’s corrections to ' + c.letter.signed.corrected.join(', ') : '') + '; Rowena’s requirement ' + (fc.req2 && fc.req2.when === 'now' ? 'sent the same day' : 'held to Friday, late') + '. Tuesday: the co-op’s appetite drafted; Sunday’s session read from the co-op’s records; maint2 disabled; the conflict ' + conflictText + '. Wednesday: who decides the always-on path; the vendor path and its emergency path; the register; the papers; the incident line at 23:10. Thursday: the board ' + (c.council && ok(c.council.first) ? 'answered at the first try' : 'answered, with false starts it put right') + ', the statement approved, the president’s interim decisions noted, the gap to Day 130 accepted above its appetite with its interim measures.</p>' +
    '<h3>The drills (game)</h3><table class="sc"><caption>The co-op’s drills, and the practice’s own</caption><tr><th scope="col">Drill</th><th scope="col">Score</th><th scope="col">Supported</th></tr>' + Object.keys(DR).map(k => '<tr><td>' + esc(DR[k].title) + '</td><td>' + (d(k) ? d(k).score : '—') + '</td><td>' + (d(k) ? (d(k).supported ? 'yes' : 'no') : '—') + '</td></tr>').join('') + '</table>' +
    '<h3>The ledgers, week of Day 113</h3><table class="sc"><caption>Hours, week of Day 113</caption><tr><th scope="col">Hours</th><th scope="col">Used</th></tr>' +
    '<tr><td>Fennerby (8, the council’s)</td><td>' + hvH(hvUsed(HV_C1, wk)) + ' of 8</td></tr><tr><td>The co-op (6, the board’s)</td><td>' + hvH(hvUsed(HV_C2, wk)) + ' of 6</td></tr>' +
    '<tr><td>Decided nothing</td><td>' + hvH(hvWaste(HV_C1, wk) + hvWaste(HV_C2, wk)) + '</td></tr><tr><td>The practice, unbilled</td><td>' + hvH(h.ledger.entries.filter(e => e.bucket === 'practice' && e.week === wk).reduce((s, e) => s + e.h, 0)) + '</td></tr>' +
    '<tr><td>Free for new clients</td><td>' + hvH(hvPracticeWeek(wk).free) + '</td></tr></table>' +
    '<h3>The walls</h3><p>Confidentiality breaches: Fennerby <b>' + conf(HV_C1) + '</b>, the co-op <b>' + conf(HV_C2) + '</b> (each recorded in its own file, its owner told the same day, and the client it reached asked to disregard and delete it, which it confirmed). ' +
    (h.moves.length ? 'Moved between the clients: one fact, with both owners’ written consent, in both files.' : 'Nothing moved between the clients.') + '</p>' +
    '<p>On record: the gateway off between approved windows and rl-support’s password changed (CHGC1, Day 113 09:50); Emrys’s compare (Day 113 14:00: the filter controller’s logic and set points match the backup taken after TK-311) and the plant’s alarm log and historian (no alarm; the filters in their normal bands); maint2 disabled (CHGC2, Day 114 11:45); the rule to EWS-01 only (CHGC3, Day 115 11:40); the president’s interim decisions, noted in the board’s minute; the emergency path, owned by Ottilie in writing. Scheduled by each client, not yet on any record here: the replacement gateway by Day 130; Rillmark’s answer by Day 120; ' + (cf.route === 'cleared' ? 'the Quaywick assessment in the co-op’s next week, from its own records; ' : 'an independent assessor for Quaywick; ') + 'the lawyer’s advice on outside notice; Rowena’s decision on the requirement by Day 120; the co-op’s register review on Day 144. Fennerby’s restores and tm-backup’s retirement: still not on any record here (asked for in this week’s note). Still open on Fennerby’s F1: whose remote-support tool it is there.</p>' +
    '<p class="small">In the co-op’s file only: ' + esc(c.quiet ? c.quiet.what : '—') + '</p>' +
    '<p>Lesson (game): contain the same day, when containing destroys nothing, and let the documents say who decides before an appetite exists. Each client is answered from its own records, behind its own wall. When one client’s question touches another, say there is a conflict without describing it: with one other client, “another client” names it. Then decline, or get that owner’s written consent first; consent may be refused. A slip is contained the same day. A risk above the appetite is the governing body’s; the practice recommends.</p>' +
    '<h3>Your scorecards</h3>' + scorecardHtml() +
    '<p class="big">Next: client 3 and the Compact retainer.</p>';
  while (true) {
    // Slice 3: the first choice opens the week of Day 155 (client 3 and the Compact retainer).
    const i = await UI.openModal('End of the week of Day 113', body, [{label: 'Keep exploring the next week', meta: {good: true}}, {label: 'Credits'}, {label: 'Title screen'}], {nav: 'district-end', closable: false, cls: 'summary'});
    if (i === 1) { await UI.openModal('Credits', creditsHtml(), [{label: 'Back'}]); continue; }
    if (i === 0 && !f.pxStart) { f.pxStart = true; G.day = 155; G.focus = G.focusMax; track(); }
    storeSet(encodeSave(G));
    if (i === 2) { started = false; titleScreen(); }
    else await say('Day 155, Monday, 08:30. The practice: the post, and a new week.');
    break;
  }
}
