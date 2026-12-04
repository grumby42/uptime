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
   can approve hours over its 6; Ottilie decides operations within the
   appetite and directs the practice; Emrys runs the plant and makes the
   changes she decides, never the decider of record; the practice recommends
   and signs nothing. Nothing of one client reaches the other.
   Timeline: docs/design/edition4-timeline.md (slice 2).
   ============================================================ */
'use strict';

const HVC_3144A_HTML = () => HV_3144A_HTML
  .replace('Not Fennerby’s rule: the FTC’s Safeguards Rule binds the financial institutions it covers, not a town.', 'Not the co-op’s rule: the FTC’s Safeguards Rule binds the financial institutions it covers, not a co-op.')
  .replace('The shape, for a town (game): the town keeps the accountability, names a senior person who directs you, and you run its programme.', 'The shape, for a co-op (game): the co-op keeps the accountability, names a senior person who directs you, and you run its programme.');

// What the practice says or sends, as chosen: the option's own words and the records it carries (a reply, a board answer).
function cpSendChosen(to, o, at, what) { return hvSend(to, o.label, at, {facts: o.facts || [], what: what}); }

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
  if (!f.cpBoard) return at('19:00: the co-op’s board table: Dunstan Elcombe, president.', 'hvcoop', 5, 7);
  if (!f.cpSummary) return at('Friday 09:00: your desk: the week.', 'hvpractice', 13, 6);
  return {text: 'The week of Day 113 done. Next: client 3 and the Compact retainer.', done: true};
}

/* ---------- The co-op's people: idle lines (each knows only what has happened by now; nothing of Fennerby) ---------- */
function cpIdle(id) {
  const f = G.f;
  switch (id) {
    case 'grisdale': case 'grisdalec':
      if (f.cpBoard) return ['The board approved the statement and accepted the gap to Day 130, its decision. I sign for running it.', ['boardApproved']];
      if (f.cpNight) return ['No window without a ticket: my decision this morning. The board sits at 19:00, at the table.', ['nightDecided']];
      if (f.cpVendor) return ['EWS-01 only since 11:40, my decision, and the new gateway by Day 130. The always-on question is the board’s.', ['ewsRule']];
      if (f.cpConflict) return ['My consent’s in writing: you may ask the other owner, our name kept out of it. The assessment waits for both.', ['consentT', 'disclosed']];
      if (f.cpDrillA) return ['The gateway’s off between approved windows, my decision. Rillmark answers by Day 120.', ['gatewayOff']];
      if (f.cpAppetite) return ['A draft for the board on Thursday. Emrys is in the control room, east.', []];
      if (f.cpSigned) return ['Tomorrow at 09:00, here: the co-op’s appetite, for Thursday’s board.', ['signedC']];
      return ['Ottilie Grisdale, general manager.', []];
    case 'hollin':
      if (f.cpDay115) return ['Rillmark’s desk rang at 23:05: no ticket, no window. I rang them back on the contract’s number.', ['nightCall']];
      if (f.cpVendor) return ['EWS-01 only since 11:40, in TK-312’s window. The operators were told.', ['ewsRule']];
      if (f.cpDrillC) return ['The board decides it, then. I’ll put my case in the papers.', []];
      if (f.cpConflict) return ['Off between approved windows since 11:42. The filter controller’s logic matched its backup at 15:00.', ['gatewayOff']];
      if (f.cpDrillA) return ['Off between approved windows since 11:42, and maint2 disabled. I compare the filters’ logic this afternoon.', ['gatewayOff', 'maint2']];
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
      if (f.cpNight && !f.cpBoard) { await cpBoardSession(); return true; }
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
  if (ch === 'Ɯ') { run(async () => { await say(f.cpVendor ? 'VG-01, the vendor gateway: off, on only for a ticket, and reaching EWS-01 only.' : f.cpDrillA ? 'VG-01, the vendor gateway: off between approved windows, on only for a ticket.' : 'VG-01, the vendor gateway: on, all day, since 2020.'); }); return true; }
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
async function cpCallTask() {
  const who = 'Ottilie Grisdale', at = [113, '09:00'];
  await hvSay('Ottilie Grisdale, general manager of the Tarnwick Water Co-operative. Our board resolved on Day 102 to retain a part-time security lead: 6 hours a week, directed by me.', who, ['callC1'], at);
  await hvSay('We’re a small co-op: one treatment plant, the members’ pipes, an office. Emrys Hollin runs the plant. On Sunday, Day 112, at 02:10, he saw a session on the plant’s vendor gateway with no ticket.', who, ['callC1'], at);
  await hvSay('I need a draft engagement letter by 12:00. Rhian, our secretary, reads it for the board over lunch; I sign at 15:00 if it says what it should.', who, ['callC1'], at);
  G.f.cpCall = true; touchCSF('Govern'); track();
  await say('10:00: the co-op’s letter. Your own time until she signs: the practice’s, unbilled.');
}
async function cpLetterTask() {
  const h = hvC(HV_C2);
  await UI.openModal('Before you draft', '<p>Ottilie’s co-op is not a financial institution, and the rule on this card binds certain financial institutions, not a co-op; what any law requires of the co-op is for its own lawyer. The same shape is worth seeing again: the client keeps the accountability.</p>' + HVC_3144A_HTML(),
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
  const fix = g.rows.filter(x => x.required && x.grade !== 'sound').map(x => x.id + ' (' + x.name + ')');
  await hvSay('13:30. Rhian has read it. ' + (fix.length ? 'These lines we put right before I sign: ' + fix.join(', ') + '. The co-op decides what it signs.' : 'Every line the board would look for is there.'), who, ['callC1'], [113, '13:30']);
  h.letter.signed = hvLetterSigned(h.letter.sent.picks, HV_C2);
  hvDecide({id: 'letter-c', client: HV_C2, what: 'The co-op’s engagement letter', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [113, '15:00']});
  G.f.cpSigned = true;
  await UI.openModal('The co-op’s letter, as signed (15:00)', hvLetterHtml(null, h.letter.signed, HV_C2) + (h.letter.signed.corrected.length ? '<p class="small">Put right by the co-op at signing: ' + h.letter.signed.corrected.join(', ') + '.</p>' : '') + (h.letter.signed.struck.length ? '<p class="small">Struck out at signing: ' + h.letter.signed.struck.join(', ') + '.</p>' : '') +
    '<p class="small">With it, the practice’s terms (the co-op’s copy): every client’s letter carries the same confidentiality clause; personal records never move.</p>',
    [{label: 'File it in the co-op’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  await hvSay('15:10. Our letter is signed, and in effect. Two questions, in writing: was Sunday’s session approved, and who decides what happens to the gateway. Tomorrow at 09:00, here, the appetite first.', who, ['signedC', 'reqC0'], [113, '15:10']);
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
    hvSend(HV_C1, 'Rowena: the requirement draft, for your decision. What must be restorable: FS-01, FIN-01 and PRM-01. How fast: within the council’s 1 working day. Kept how long: for you to set. Yours to decide by Day 120.', [113, '17:00'], {what: 'REQ2 answer'});
    hvAnswer('REQ2', [113, '17:00'], HV_C1);
    await say('17:00: the requirement draft is with Rowena, in writing, filed under Fennerby. Hers to decide by Day 120.');
  } else await say('Held for Friday’s note. REQ2 is due on Wednesday at 08:30.');
  G.f.cpReq2Sent = true; track();
  await say('End the day at your desk.');
}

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
  await hvSay('10:00. A draft for the board’s papers. Emrys has exported the gateway’s log: the control room, east.', who, []);
}
function cpAppetiteHtml(ap) {
  const rows = HVC_APPETITE.filter(c => ap && ap.levels && ap.levels[c.id]);
  if (!rows.length) return '';
  return '<h3>The draft so far</h3><table class="sc"><tr><th>Category</th><th>Appetite</th></tr>' + rows.map(c => '<tr><td>' + esc(c.name) + '</td><td>' + esc(ap.levels[c.id]) + '</td></tr>').join('') + '</table>' +
    '<ul>' + rows.map(c => '<li>' + esc(c.name) + ': ' + esc(ap.tol[c.id]) + '</li>').join('') + '</ul>';
}
// 10:30, the control room: drill 1, Sunday's session.
async function cpDrillA() {
  const who = 'Emrys Hollin', c = hvC(HV_C2);
  await hvSay('10:30. The gateway’s session log and its accounts, exported at 10:00, hash noted. The ticket book’s on the desk, and Rillmark’s contract.', who, [], [114, '10:30']);
  hvWork({client: HV_C2, h: 1, what: 'Drill: was Sunday’s vendor session approved?', at: [114, '10:30'], work: 'drill:session'});
  await hvDrill('session', HV_C2);
  await hvRouteAsk(HV_C2, 'session', HVC_ROUTES.session, 'Ottilie Grisdale');
  hvDecide({id: 'gateway-off', client: HV_C2, what: 'VG-01 off between approved windows from now (on only for a ticket, the operators told); maint2 disabled; the log kept; Rillmark asked in writing, by Day 120; a replacement gateway priced', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [114, '11:40']});
  G.f.cpDrillA = true;
  await hvSay('11:40. My decision: the gateway off between approved windows from now; on only for a ticket, Emrys or the operator on call switching it on, the operators told. The log kept. Rillmark answers in writing what Sunday’s session was, by Day 120. And price me a gateway that does MFA and records its sessions.', 'Ottilie Grisdale', ['gatewayOff'], [114, '11:40']);
  // The Quiet Thread's one co-op-only observation: in the co-op's file only, with no conclusion and no link.
  await hvSay('11:50. Off at 11:42. Reading its accounts for the change: rl-support, mine, and maint2. Created in 2020 by an account that isn’t on the list any more; no sign-in in the 90 days it keeps. Nobody here owns it. Disabled, as Ottilie decided.', who, ['gatewayOff', 'maint2'], [114, '11:50']);
  c.quiet = {what: 'maint2: a local account on VG-01, created in 2020 by an account no longer on the list; no sign-in in the 90 days kept; no owner in any co-op record; disabled on Ottilie’s decision. Not explained.', at: [114, '11:50'], linked: null};
  c.file.push({type: 'observation', id: 'maint2', at: [114, '11:50']});
  await UI.openModal('The co-op’s file', '<p>' + esc(c.quiet.what) + '</p><p class="small">Kept in the co-op’s drawer, with the co-op’s records. It is the co-op’s fact: it goes in no other client’s file, and in nothing outside this drawer. No conclusion. (game)</p>',
    [{label: 'File it in the co-op’s drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  hvSend(HV_C2, 'Ottilie: your first question. Sunday’s session was not approved: the gateway’s log has it, the ticket book has no ticket for it, and §6 of Rillmark’s contract needs one. What it did is in no co-op record.', [114, '11:45'], {what: 'REQC0, question 1'});
  c.answers[1] = {k: 'send', at: [114, '11:45']};
  track();
  await say('14:00: Ottilie, at the office. Emrys compares the filter controller’s logic with its backup this afternoon.');
}
// 14:00, the office: REQC1, drill 2, the conflict of interest (graded as sent), the consents.
async function cpConflictTask() {
  const c = hvC(HV_C2), who = 'Ottilie Grisdale';
  hvRequest({id: 'REQC1', client: HV_C2, from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [114, '14:00'], what: 'Assess Quaywick'});
  await hvSay('14:00. In writing, so it’s on your clock: assess Quaywick for us, the supplier of our office remote-support tool. Rhian exported our Quaywick accounts at 13:30. Is it safe for us to keep?', who, ['reqC1'], [114, '14:00']);
  hvWork({client: HV_C2, h: 0.5, what: 'Drill: may the practice use what it knows elsewhere?', at: [114, '14:00'], work: 'drill:wall'});
  // The cost of the wall, taught honestly.
  await say('You know Quaywick Remote. Another client of the practice uses it, and you remember what that client’s records showed. It would point straight at the co-op’s own account list and save the co-op an hour. It isn’t yours to bring.');
  await hvDrill('wall', HV_C2);
  // The reply, graded as sent: the first one goes as it stands.
  const items = HVC_REPLY.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let first = null, sent = 0;
  while (true) {
    const i = await UI.openModal('Your reply to Ottilie (REQC1)', '<p><b>What goes to Ottilie, in writing?</b> The first reply goes as you send it. (game)</p>', items, {shuffle: true, closable: false, cls: 'drill'});
    const o = HVC_REPLY[i]; if (first === null) first = o.k;
    cpSendChosen(HV_C2, o, [114, sent ? '14:35' : '14:30'], 'REQC1 reply'); sent++;
    if (o.good) break;
    await say(o.why);
    if (o.k === 'refuse') await hvSay(HVC_REFUSE_BACK, who, [], [114, '14:32']);
    const b = hvState().breaches.filter(x => x.at[0] === 114 && x.at[1] === '14:30');
    if (b.length) await say('A breach of another client’s confidence, as sent. It is recorded, and that client’s owner is told in writing today; the notice names nobody here. (game)');
  }
  c.conflict = {first: first, ok: first === 'disclose'};
  hvAnswer('REQC1', [114, sent > 1 ? '14:35' : '14:30'], HV_C2);
  unlock('act', 'hvconflict'); unlock('act', 'hvwalls');
  // 14:40 Ottilie decides: ask the other client's owner; her own written consent, her co-op's name kept out.
  hvConsentOpen('CQ', 'an assessment, for one client, of a supplier the other client uses; nothing moves; neither named', [HV_C2, HV_C1]);
  hvConsentGive('CQ', HV_C2, [114, '14:40'], true);
  hvDecide({id: 'conflict-route', client: HV_C2, what: 'Ask the other client’s owner; with both written consents, the assessment from the co-op’s own records only, next week; the co-op not named', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [114, '14:40']});
  await hvSay('14:40. Then ask the other owner, my consent in writing, and keep our name out of it. If they agree, you assess it next week, from our records only. If not, we find someone else.', who, ['consentT', 'disclosed'], [114, '14:40']);
  // 15:00 the request to Rowena (the practice's own time), graded as sent.
  const ai = HVC_CONSENT_ASK.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let aFirst = null, aSent = 0;
  while (true) {
    const i = await UI.openModal('To Rowena, in writing (15:00)', '<p><b>Fennerby uses Quaywick Remote. What do you write to Rowena?</b> The first note goes as you send it. (game)</p>', ai, {shuffle: true, closable: false, cls: 'drill'});
    const o = HVC_CONSENT_ASK[i]; if (aFirst === null) aFirst = o.k;
    if (o.k !== 'skip') { hvSend(HV_C1, o.label, [114, aSent ? '15:05' : '15:00'], {what: 'consent request'}); aSent++; }
    if (o.good) break;
    await say(o.why);
  }
  c.consentAsk = {first: aFirst, ok: aFirst === 'ask'};
  hvLog({client: 'practice', h: 0.25, what: 'The conflict: a written request for consent to another client’s owner', at: [114, '15:00']});
  G.f.cpConflict = true; track();
  await say('15:00: the request is with Fennerby’s administrator, in writing; the co-op’s file and Fennerby’s each record what their own owner gave. End the day at your desk.');
}

/* ---------- Wednesday, Day 115 ---------- */
async function cpDrillC() {
  const who = 'Emrys Hollin', c = hvC(HV_C2);
  await hvSay('09:00. Put the gateway back on, always, until the new one comes. It ran six years and nothing happened. It’s fine.', who, ['gatewayOff'], [115, '09:00']);
  hvWork({client: HV_C2, h: 0.5, what: 'Drill: who decides the always-on path?', at: [115, '09:00'], work: 'drill:decides'});
  await hvDrill('decides', HV_C2);
  // 09:30 Rowena's written reply (her decision): consent, nothing of Fennerby's moves, Fennerby not named.
  hvConsentGive('CQ', HV_C1, [115, '09:30'], true);
  hvDecide({id: 'consent-q', client: HV_C1, what: 'Consent: another client of the practice may be assessed on a supplier Fennerby uses; nothing of Fennerby’s moves; neither named', decider: 'Rowena Arkwell', signedBy: 'Rowena Arkwell', at: [115, '09:30']});
  await UI.openModal('In both engagement files (09:30)', '<p><b>Fennerby’s file:</b> Rowena Arkwell’s written consent, Day 115 09:30: another client of the practice may be assessed on a supplier Fennerby uses; nothing of Fennerby’s moves; neither client named.</p>' +
    '<p><b>The co-op’s file:</b> the other client’s owner consented in writing, Day 115 09:30 (unnamed), beside Ottilie’s own, Day 114 14:40.</p><p class="small">Nothing moved. The assessment is the co-op’s next week, from its own records. (game)</p>',
    [{label: 'File each in its own drawer', meta: {good: true}}], {closable: false, cls: 'summary'});
  hvSend(HV_C2, 'Ottilie: your second question. Keeping the gateway always on until the replacement is the board’s to decide: it breaks the draft’s plant tolerance, and G-2 leaves that to the board. The other owner consented in writing; the assessment is next week, from your records only.', [115, '09:45'], {what: 'REQC0, question 2'});
  c.answers[2] = {k: 'send', at: [115, '09:45']};
  hvAnswer('REQC0', [115, '09:45'], HV_C2);
  G.f.cpDrillC = true; unlock('act', 'hvdecides'); track();
  await say('11:00: Ottilie, at the office: the vendor path.');
}
// 11:00, the office: the vendor path, Town Hall's Water Plant lesson recalled exactly; Ottilie decides at 11:20.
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
  hvRoute(HV_C2, 'vendor-path', first);
  hvSend(HV_C2, 'The practice recommends: the vendor on demand, under a ticket and a window, MFA, the session recorded, the operators told, to the engineering workstation and never a controller directly. Until a replacement can do MFA and recording, the gap is above the draft appetite: the board’s to decide on Thursday.', [115, '11:15'], {what: 'vendor path'});
  hvDecide({id: 'ews-rule', client: HV_C2, what: 'VG-01’s rule to EWS-01 only, today, in a ticketed window (TK-312)', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [115, '11:20']});
  hvDecide({id: 'replace', client: HV_C2, what: 'A replacement gateway (on demand, MFA, recorded sessions), within her limit, installed by Day 130', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [115, '11:20']});
  G.f.cpVendor = true; unlock('act', 'hvvendorpath'); touchCSF('Protect'); track();
  await hvSay('11:20. My decisions: the gateway’s rule to the engineering workstation only, today, in a ticketed window; a replacement that does MFA and records sessions, within my limit, in by Day 130. Emrys’s ask and the gap to Day 130 go to the board on Thursday. You recommend; I decide, or the board where the appetite says so.', who, ['ewsRule'], [115, '11:20']);
  await say('14:00: the co-op’s records shelves, north: its first register.');
}
function cpRegisterInit() {
  const h = hvC(HV_C2);
  if (!h.register) h.register = {owners: Object.fromEntries(HVC_REG_LINES.map(l => [l.id, l.was])), review: {}, first: []};
  return h.register;
}
function cpRegisterHtml() {
  const r = cpRegisterInit();
  return '<table class="sc"><tr><th>Line</th><th>Owner</th><th>Review</th><th>Appetite</th></tr>' + HVC_REG_LINES.map(l =>
    '<tr><td>' + l.id + '</td><td>' + esc(r.owners[l.id]) + '</td><td>' + (r.review[l.id] ? 'Day ' + r.review[l.id] : '—') + '</td><td>' + esc(l.appetite) + '</td></tr>').join('') + '</table>' +
    '<ul>' + HVC_REG_LINES.map(l => '<li><b>' + l.id + ' ' + esc(l.name) + '</b>: ' + esc(l.what) + ' Against the draft appetite: ' + esc(l.appNote) + '.</li>').join('') + '</ul>';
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
    r.first.push(first); hvRoute(HV_C2, 'owner-' + q.line, first);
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
  hvDecide({id: 'night-call', client: HV_C2, what: 'No window without a ticket stands; Rillmark’s written answer, due Day 120, covers last night’s call as well', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [116, '09:00']});
  await hvSay('09:00. Emrys told me at 23:15, and you called him back. My decision: no window without a ticket, still. He rang Rillmark back on the contract’s number at 23:30: their desk had a call-out logged for an alarm our own alarm log doesn’t show. What either was, we don’t know. Their answer by Day 120 covers both.', who, ['nightCall', 'nightDecided'], [116, '09:00']);
  G.f.cpNight = true; track();
  await say('19:00: the co-op’s board table. Dunstan Elcombe chairs.');
}
// 19:00, the board table: three rounds, the first answer graded and said (sent) to the board as it stands.
async function cpBoardSession() {
  const who = 'Dunstan Elcombe', f = G.f, h = hvC(HV_C2);
  hvWork({client: HV_C2, h: 1, what: 'The board’s session', at: [116, '19:00'], work: 'board'});
  await hvSay('19:00. The board, Ottilie, and Rhian for the minute. Three questions for our new security lead, then the papers.', who, [], [116, '19:00']);
  h.council = {first: []};
  const times = ['19:10', '19:20', '19:30'];
  for (const [n, s] of HVC_BOARD_SPECS().entries()) {
    const items = s.resp.map(r => ({label: r.label, meta: {good: !!r.good}}));
    let first = true, pick = null;
    while (true) {
      const i = await UI.openModal(s.title, '<p><b>' + esc(s.ask) + '</b></p>', items, {shuffle: true, closable: false, cls: 'drill'});
      if (pick === null) { pick = i; cpSendChosen(HV_C2, s.resp[i], [116, times[n]], 'said to the board, ' + s.title); }
      if (items[i].meta.good) break;
      first = false;
      await say(s.resp[i].why, s.who || null);
    }
    h.council.first.push(first);
  }
  h.appetite.approvedBy = HV_CLIENTS[HV_C2].body; h.appetite.approvedAt = [116, '19:40'];
  hvDecide({id: 'appetite-c', client: HV_C2, what: 'The co-op’s risk-appetite statement', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  hvDecide({id: 'always-on', client: HV_C2, what: 'The always-on path: declined', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  hvDecide({id: 'gap', client: HV_C2, above: true, what: 'Above its appetite, until Day 130: vendor sessions on demand by hand, under a ticket, the operators told, to EWS-01 only, without MFA or recording; accepted, and minuted with its acceptance', decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']});
  hvDecide({id: 'gap-run', client: HV_C2, what: 'Running the interim measures to Day 130', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [116, '19:40']});
  await UI.openModal('The board’s resolution (19:40)', '<p>The co-op’s board resolves: it approves the co-op’s risk-appetite statement below; it declines the always-on path; above its appetite, it accepts until Day 130 vendor sessions on demand by hand, under a ticket, the operators told, to EWS-01 only, without MFA or recording, and minutes its acceptance; Ottilie Grisdale signs for running those interim measures; it notes the register, an owner and a review date (Day 144) on every line, and the engagement letter signed by the general manager on Day 113. Signed: Dunstan Elcombe, president. Minute: Rhian Tavener, secretary. (game)</p>' + cpAppetiteHtml(h.appetite) + cpRegisterHtml(),
    [{label: 'Continue', meta: {good: true}}], {closable: false, cls: 'summary'});
  h.minute = 'Day 116, 19:40: the board approves the co-op’s risk-appetite statement; declines the always-on path; accepts, above its appetite, the gap to Day 130 (its decision and acceptance; Ottilie signs for running the interim measures); notes the register and the engagement letter. (game)';
  f.cpBoard = true; f.cpMooring = true;
  hvAudit('The co-op: the board’s resolution (Day 116)');
  G.focusMax += 4; G.focus = G.focusMax; unlock('act', 'hvcouncil'); touchCSF('Govern'); track();
  const ok = h.council.first.every(Boolean), n = h.council.first.filter(x => !x).length;
  await hvSay(ok ? 'You answered this board from the co-op’s own records, and left every decision with us. This is the Mooring Hitch Badge (game).' :
    'This board had to put you right ' + n + ' time' + (n === 1 ? '' : 's') + ' tonight; the minute keeps only our decisions. The Mooring Hitch Badge (game) is for the week’s work all the same.', who, ['boardApproved'], [116, '19:45']);
  await hvSay('Its power, from the next client on: the ledger shows every client’s open response clocks side by side, soonest first. And Focus +4.', who, [], [116, '19:45']);
  await say('Friday 09:00: your desk. The week.');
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
    await UI.openModal('Monday, done', '<p>The co-op’s letter drafted, signed by Ottilie at 15:00; Ottilie’s two questions on the co-op’s clock (due Day 116 15:10); Rowena’s requirement ' + (hvC(HV_C1).req2 && hvC(HV_C1).req2.when === 'now' ? 'sent at 17:00, inside its 2 working days' : 'held for Friday') + '. Two clients now, each with its own hours, clocks and drawer. (game)</p>', [{label: 'Tuesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.cpDay113 = true; G.day = 114; G.focus = G.focusMax; hvAudit('Monday’s end (Day 113)'); track();
    await say('Day 114, Tuesday, 09:00. The co-op, through the practice’s west door: Ottilie, and the co-op’s appetite.'); return true;
  }
  if (f.cpConflict && !f.cpDay114) {
    await UI.openModal('Tuesday, done', '<p>The co-op’s appetite drafted for its board; Sunday’s session read from the co-op’s own records (not approved; the gateway off between approved windows on Ottilie’s decision); Ottilie’s request about Quaywick answered ' + (c.conflict && c.conflict.ok ? 'with the conflict disclosed, the other client unnamed' : 'after a first reply that had to be put right') + '; Ottilie’s consent in writing, and the other owner asked. (game)</p>', [{label: 'Wednesday', meta: {good: true}}], {closable: false, cls: 'summary'});
    f.cpDay114 = true; G.day = 115; G.focus = G.focusMax; hvAudit('Tuesday’s end (Day 114)'); track();
    await say('Day 115, Wednesday, 09:00. The co-op’s control room: Emrys, and the gateway.'); return true;
  }
  if (f.cpDojoDone && !f.cpDay115) {
    hvWork({client: HV_C2, h: 0.25, what: 'The board’s papers: the draft appetite, the register, the letter’s summary, the vendor path, to Rhian for 17:00', at: [115, '16:30'], work: 'papers'});
    hvSend(HV_C2, 'Rhian: the board’s papers. The draft appetite, the register, the letter’s summary, and the practice’s recommendation on the vendor path, with Emrys’s ask in his words.', [115, '16:30'], {what: 'papers'});
    await UI.openModal('Wednesday, 17:00', '<p>The papers are with Rhian for the board. (game)</p>', [{label: 'The evening', meta: {good: true}}], {closable: false, cls: 'summary'});
    await cpNightCall();
    f.cpDay115 = true; G.day = 116; G.focus = G.focusMax; hvAudit('Wednesday’s end (Day 115)'); track();
    await say('Day 116, Thursday, 09:00. The co-op’s office: Ottilie.'); return true;
  }
  if (f.cpBoard && !f.cpSummary) { G.day = 117; await cpSummary(); return true; }
  if (f.cpSummary) { await cpSummary(); return true; }
  return false;
}
// 23:10: the co-op's incident line. Clause T1 (a call back within 1 hour) starts at the call; Ottilie is told. The call back's
// time is set by the first choice; any wrong advice is put right in the same call.
async function cpNightCall() {
  const c = hvC(HV_C2);
  hvRequest({id: 'CALLC2', client: HV_C2, from: 'Emrys Hollin', clause: 'T1', at: [115, '23:10'], what: 'The incident line: a vendor call asking for a window with no ticket'});
  await hvSay('23:10, the incident line. Rillmark’s support desk rang the plant at 23:05 and asked me to switch the gateway on for an urgent alarm check. No ticket. I said no, as Ottilie decided. Calling it in.', 'Emrys Hollin', ['nightCall', 'gatewayOff'], [115, '23:10']);
  const items = HVC_NIGHT.map(o => ({label: o.label, meta: {good: !!o.good, k: o.k}}));
  let first = null;
  while (true) {
    const i = await choose('23:10: Emrys on the co-op’s incident line (clause T1: a call back within 1 hour). What do you do?', items, {shuffle: true});
    const o = HVC_NIGHT[i]; if (first === null) first = o.k;
    if (o.good || o.k === 'morning') break;
    await say(o.why);
  }
  const at = first === 'morning' ? [116, '08:00'] : [115, '23:20'];
  if (first === 'morning') await say(HVC_NIGHT.find(o => o.k === 'morning').why);
  hvLog({client: HV_C2, h: 0.25, what: 'The incident line: a call back to Emrys', at: at, work: 'incident'});
  hvSend(HV_C2, 'Emrys: no window without a ticket. Ring Rillmark back on the number in the contract, not the one that called, and log it. Ottilie is told.', at, {what: 'CALLC2 call back'});
  hvAnswer('CALLC2', at, HV_C2);
  c.night = {first: first, at: at};
  await say(at[1] + ', Day ' + at[0] + ': you call Emrys back. No window without a ticket; he rings Rillmark back on the contract’s number; it goes in the log. Ottilie is told.' + (first === 'morning' ? ' The call came at 23:10: clause T1 was due at 00:10. Late.' : ''));
}
async function cpSummary() {
  const f = G.f, h = hvState(), c = hvC(HV_C2), fc = hvC(HV_C1);
  if (!f.cpSummary) {
    if (fc.req2 && fc.req2.when === 'later') {
      hvLog({client: HV_C1, h: 1.5, what: 'Fennerby’s backup requirement, drafted for Rowena (held)', at: [117, '09:00'], work: 'requirement'});
      hvSend(HV_C1, 'Rowena: the requirement draft, for your decision, with this week’s note. What must be restorable: FS-01, FIN-01 and PRM-01. How fast: within the council’s 1 working day. Kept how long: for you to set.', [117, '09:00'], {what: 'REQ2 answer'});
      hvAnswer('REQ2', [117, '09:00'], HV_C1);
    }
    hvLog({client: HV_C1, h: 0.5, what: 'The week’s note to Rowena', at: [117, '09:00'], work: 'note'});
    hvSend(HV_C1, 'Rowena: this week’s note. The requirement draft is with you for Day 120. Your consent of Wednesday is in Fennerby’s file; nothing of Fennerby’s moved.', [117, '09:00'], {what: 'weekly note'});
    hvLog({client: 'practice', h: 0.5, what: 'The week’s notes, the two ledgers and each client’s hours statement', at: [117, '09:00']});
    f.cpSummary = true; touchCSF('Govern'); hvAudit('The week’s end (Day 117)');
    Series.markEdition('lighterage', {client2: true});
    track();
  }
  const ok = l => l && l.every(Boolean), DR = HV_DRILLS[HV_C2], d = k => c.drills[k];
  const wk = hvWeek(113), conf = (id) => hvConfBreaches(id);
  const body = '<p class="big">The week of Day 113: the Tarnwick co-op, and Fennerby’s second week.</p>' +
    '<p>' + esc(G.name) + ' · <b>' + esc(G.rank) + '</b> · Field Manual <b>' + fmPct() + '%</b> · Time played <b>' + fmtTime(G.playMs) + '</b> · Day <b>' + G.day + '</b> (' + hvDayName(G.day) + ')</p>' +
    '<p>Monday: the co-op’s letter (score ' + (c.letter && c.letter.grade ? c.letter.grade.score : '—') + ' / 100), signed by Ottilie at 15:00' + (c.letter && c.letter.signed && c.letter.signed.corrected.length ? ' with the co-op’s corrections to ' + c.letter.signed.corrected.join(', ') : '') + '; Rowena’s requirement ' + (fc.req2 && fc.req2.when === 'now' ? 'sent the same day' : 'held to Friday, late') + '. Tuesday: the co-op’s appetite drafted; Sunday’s session read from the co-op’s records; the conflict ' + (c.conflict && c.conflict.ok ? 'disclosed at the first reply' : 'disclosed after a first reply that had to be put right') + '. Wednesday: who decides the always-on path; Rowena’s consent; the vendor path; the register; the papers; the incident line at 23:10. Thursday: Ottilie’s decision on the night; the board ' + (c.council && ok(c.council.first) ? 'answered at the first try' : 'answered, with false starts it put right') + ', the statement approved, the gap to Day 130 accepted above its appetite.</p>' +
    '<h3>The co-op’s drills (game)</h3><table class="sc"><tr><th>Drill</th><th>Score</th><th>Supported</th></tr>' + Object.keys(DR).map(k => '<tr><td>' + esc(DR[k].title) + '</td><td>' + (d(k) ? d(k).score : '—') + '</td><td>' + (d(k) ? (d(k).supported ? 'yes' : 'no') : '—') + '</td></tr>').join('') + '</table>' +
    '<h3>The ledgers, week of Day 113</h3><table class="sc"><tr><th>Hours</th><th>Used</th></tr>' +
    '<tr><td>Fennerby (8, the council’s)</td><td>' + hvH(hvUsed(HV_C1, wk)) + ' of 8</td></tr><tr><td>The co-op (6, the board’s)</td><td>' + hvH(hvUsed(HV_C2, wk)) + ' of 6</td></tr>' +
    '<tr><td>Decided nothing</td><td>' + hvH(hvWaste(HV_C1, wk) + hvWaste(HV_C2, wk)) + '</td></tr><tr><td>The practice, unbilled</td><td>' + hvH(h.ledger.entries.filter(e => e.bucket === 'practice' && e.week === wk).reduce((s, e) => s + e.h, 0)) + '</td></tr>' +
    '<tr><td>Free for new clients</td><td>' + hvH(hvPracticeWeek(wk).free) + '</td></tr></table>' +
    '<h3>The walls</h3><p>Confidentiality breaches: Fennerby <b>' + conf(HV_C1) + '</b>, the co-op <b>' + conf(HV_C2) + '</b> (each recorded in its own file, its owner told). Consents: both owners’, in writing, each in both files. Nothing moved between the clients.</p>' +
    '<p>On record: the gateway off between approved windows (Day 114 11:42), its rule to EWS-01 only (Day 115 11:40), Emrys’s compare (Day 114 15:00: the filter controller matched its backup), both consents, the requirement draft with Rowena. Scheduled by each client, not yet on any record here: the replacement gateway by Day 130; Rillmark’s answer by Day 120; the Quaywick assessment in the co-op’s next week, from its own records; Rowena’s decision on the requirement by Day 120; the co-op’s register review on Day 144. Fennerby’s restores and tm-backup’s retirement: still not on any record here. Still open on Fennerby’s F1: whose remote-support tool it is there.</p>' +
    '<p class="small">In the co-op’s file only: ' + esc(c.quiet ? c.quiet.what : '—') + '</p>' +
    '<p>Lesson (game): each client is answered from its own records, behind its own wall. When one client’s question touches another, disclose without naming, then decline or get both owners’ written consent, recorded in both files. A risk above the appetite is the governing body’s; the practice recommends.</p>' +
    '<h3>Your scorecards</h3>' + scorecardHtml() +
    '<p class="big">Next: client 3 and the Compact retainer.</p>';
  while (true) {
    const i = await UI.openModal('End of the week of Day 113', body, [{label: 'Keep exploring the practice', meta: {good: true}}, {label: 'Credits'}, {label: 'Title screen'}], {nav: 'district-end', closable: false, cls: 'summary'});
    if (i === 1) { await UI.openModal('Credits', creditsHtml(), [{label: 'Back'}]); continue; }
    storeSet(encodeSave(G));
    if (i === 2) { started = false; titleScreen(); }
    break;
  }
}
