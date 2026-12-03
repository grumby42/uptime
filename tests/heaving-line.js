// Heaving Line (edition 4, the fractional CISO / vCISO) slice 1 checks, with real keyboard input where it plays.
// Covers: the series menu (Town Hall, Crossroads, Charter, Heaving Line, then "Next edition: coming later"); the carry-over
// with no earlier save (fresh defaults), with only the Charter save, with only Charter's series record, with every earlier
// save (Town Hall, Crossroads, Crossroads New Game+, Charter), and with a damaged Charter save, every earlier save
// byte-for-byte unchanged (the name, Charter's badges as history, the Quiet Thread notes, Charter's editionComplete hook:
// Focus +2, and the Heaving Line Badge's note); another edition's save code refused; the hours ledger (each action on its
// one client; no borrowing between clients, tested with a second client added for the test; a client's work refused on
// the practice's own time; over the hours bought only with the directing owner's written approval first, or the acting
// owner's under a written delegation, never a councillor's, never by phone; the practice's own week limited too); the
// response-time clauses (each from its trigger, in hours or working days, weekends skipped; a request from anyone the
// letter does not name starts no clock and is passed to the person who directs the practice that day); the engagement
// letter graded as sent (required lines earn, optional earn nothing, weak lines cost: optional credit never cancels a
// penalty, exact scores), signed by the town with its corrections; the evidence store's wall (a drill reads only its own
// client's store; a record from another client's store, or a drill built for the wrong client, or a record dated after
// the drill, is refused) and every drill's `needs` on two key sources in the store; decider routing (first pick scored,
// one decider each, the practice signs nothing); the invariant at every checkpoint and its failures re-created and
// caught; the outcome-timing invariant (no character's line knows an outcome before its time, at every step of the
// objective chain; a re-created early line caught); a played run off the recommended path (a weak letter corrected at
// signing, a plan over the hours refused then sent with an out-of-scope item struck, wrong first routes scored, a wrong
// first answer at the council) and its scorecard; the recommended run to the week's summary ("Next: client 2, the water
// co-op"), the series record, the earlier saves unchanged; zero console errors and network requests.
// Usage: node tests/heaving-line.js   (UPTIME_FILE=file:///.../heaving-line/index.html to test another build)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const FILE = process.env.UPTIME_FILE || 'file://' + path.resolve(__dirname, '../editions/heaving-line/index.html');
const MENU = path.resolve(__dirname, '../index.html');
const OUT = process.env.UPTIME_OUT || __dirname + '/out';
fs.mkdirSync(OUT, { recursive: true });
const KEY = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', a: 'z', b: 'x', start: 'Enter', select: 'Shift' };
const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const once = re => { re.once = true; return re; };
const results = {}; let failed = false;
function check(name, ok, info) { results[name] = ok ? 'ok' : 'FAIL ' + (info !== undefined ? JSON.stringify(info).slice(0, 900) : ''); if (!ok) failed = true; }

function checksum(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); }
const code = obj => { const json = JSON.stringify(obj); return 'UPT1.' + Buffer.from(json, 'utf8').toString('base64') + '.' + checksum(json); };
const TH_SAVE = code({ v: 1, seed: 3, rank: 'Security team lead', badge: true, f: { mrSeal: true, crShield: true, wtTide: true, ccCharter: true, ccSummary: true }, qt: { stage: 2, cluesFound: ['th-signin', 'th-logclear', 'rh-vault'], evicted: false } });
const CR_SAVE = code({ v: 1, edition: 'crossroads', seed: 4, name: 'Avery Lane', trackId: 'manager', rank: 'IR manager', f: { lbBookmark: true, sdSlate: true, fnCompass: true, fnSummary: true }, qt: { stage: 2, cluesFound: ['lb-rdp', 'sd-probe', 'ap-accounts'], evicted: false } });
const NG_SAVE = code({ v: 1, edition: 'crossroads', seed: 5, name: 'Lead', trackId: 'dfir', ngPlus: true, ngFrom: 'manager', rank: 'Principal DFIR consultant', f: { lbBookmark: true }, qt: { stage: 1, cluesFound: ['cn-folders'], evicted: false } });
const CH_SAVE = code({ v: 1, edition: 'charter', seed: 6, name: 'Morgan Reyes', rank: 'CISO', day: 95, f: { chBallast: true, chHawser: true, chSheetBend: true, chRollingHitch: true, chHeavingLine: true, chFinSummary: true }, qt: { stage: 2, cluesFound: ['lb-rdp', 'dp-conns'], evicted: false } });
const CH_PART = code({ v: 1, edition: 'charter', seed: 7, name: 'Sam Okafor', rank: 'CISO', day: 81, f: { chBallast: true, chHawser: true }, qt: { stage: 0, cluesFound: [], evicted: false } });
const SERIES_CH = JSON.stringify({ v: 1, quietThread: { stage: 0, cluesFound: [], evicted: false }, editions: { charter: { started: true, finale: true, editionComplete: true, heavingLine: true } } });

async function session(ctx, seed) {
  const page = await ctx.newPage();
  const errors = [], requests = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) requests.push(r.url()); });
  if (seed) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); for (const k in s) localStorage.setItem(k, s[k]); } }, seed);
  await page.goto(FILE);
  await page.waitForFunction(() => window.__UPTIME && window.__UPTIME.peek().ui);
  await page.evaluate(() => { __UPTIME.seed(43); __UPTIME.turbo(true); });
  const peek = () => page.evaluate(() => __UPTIME.peek());
  const press = b => page.keyboard.press(KEY[b]);
  async function waitUI() { for (let i = 0; i < 400; i++) { const p = await peek(); if (p.ui) return p; await sleep(15); } throw new Error('no ui'); }
  async function pickLabel(re) {
    const p = await waitUI(); const u = p.ui;
    const idx = u.options.findIndex(o => re.test(o.label) && !o.disabled);
    if (idx < 0) throw new Error('no option ' + re + ' in ' + JSON.stringify(u.options.map(o => o.label)));
    let guard = 0;
    while ((await peek()).ui.cursor !== idx && guard++ < 40) await press(u.type === 'modal' ? 'down' : (u.cols > 1 ? 'right' : 'down'));
    await press('a'); await sleep(20);
  }
  const modalText = () => page.evaluate(() => (document.querySelector('#modal') || {}).textContent || '');
  // Answer with the good option (or the bot's hint, or a preferred label) until the UI is gone, or until stop matches.
  const used = new Set();
  async function settle(prefs, stop) {
    for (let i = 0; i < 6000; i++) {
      await sleep(12);
      const p = await peek();
      if (!p.ui) { if (!p.busy) return null; continue; }
      if (stop) { const t = p.ui.type === 'modal' ? await modalText() : p.ui.text || ''; if (stop.test(t)) return p; }
      if (p.ui.type === 'say') { await press('a'); continue; }
      if (p.ui.type === 'modal' && p.ui.multi) {
        const todo = p.ui.options.findIndex((o, j) => o.meta && o.meta.good && !p.ui.sel.includes(j));
        const idx = p.ui.sel.length < p.ui.multi && todo >= 0 ? todo : p.ui.options.findIndex(o => o.done);
        let guard = 0; while ((await peek()).ui.cursor !== idx && guard++ < 30) await press('down');
        await press('a'); await sleep(20); continue;
      }
      const re = (prefs || []).find(r => !used.has(r) && p.ui.options.some(o => r.test(o.label) && !o.disabled));
      if (re) { if (re.once) used.add(re); await pickLabel(re); continue; }
      let g = p.ui.options.findIndex(o => o.meta && o.meta.bot && !o.disabled);
      if (g < 0) g = p.ui.options.findIndex(o => o.meta && o.meta.good && !o.disabled);
      if (g < 0) g = p.ui.options.findIndex(o => !o.disabled);
      await pickLabel(new RegExp('^' + esc(p.ui.options[g].label) + '$'));
    }
    throw new Error('settle timed out: ' + JSON.stringify((await peek()).ui).slice(0, 300));
  }
  async function doorsMap() { return page.evaluate(() => Object.fromEntries(Object.entries(MAPS).map(([k, v]) => [k, Object.entries(v.doors || {}).filter(([, d]) => d.to && !d.locked).map(([xy, d]) => [xy, d.to])]))); }
  function bfs(p, gx, gy, onTile) {
    const H = p.solid.length, W = p.solid[0].length, ds = new Set(Object.keys(p.doors || {}));
    const ok = (x, y) => x >= 0 && y >= 0 && x < W && y < H && !p.solid[y][x] && (!ds.has(x + ',' + y) || (x === gx && y === gy));
    const goals = onTile ? [[gx, gy]] : Object.values(DIR).map(([dx, dy]) => [gx + dx, gy + dy]).filter(([x, y]) => ok(x, y));
    const prev = new Map([[p.x + ',' + p.y, null]]), q = [[p.x, p.y]];
    while (q.length) {
      const [x, y] = q.shift();
      if (goals.some(([a, b]) => a === x && b === y)) { const out = []; let k = x + ',' + y; while (prev.get(k)) { const [d, pk] = prev.get(k); out.unshift(d); k = pk; } return out; }
      for (const [d, [dx, dy]] of Object.entries(DIR)) { const nx = x + dx, ny = y + dy, nk = nx + ',' + ny; if (!prev.has(nk) && ok(nx, ny)) { prev.set(nk, [d, x + ',' + y]); q.push([nx, ny]); } }
    }
    throw new Error('no path to ' + gx + ',' + gy + ' on ' + p.map);
  }
  async function stepOnce(d) {
    const p0 = await peek(); const before = [p0.map, p0.x, p0.y].join();
    await press(d);
    for (let i = 0; i < 80; i++) { await sleep(12); const q = await peek(); if (q.ui) return 'ui'; if (!q.moving && !q.busy && [q.map, q.x, q.y].join() !== before) return; }
  }
  // Walk to the objective's spot (through doors) and press A on it; returns once a UI opens.
  async function goTo(map, x, y) {
    for (let n = 0; n < 800; n++) {
      const p = await peek();
      if (p.ui || p.busy) return 'ui';
      if (p.map !== map) {
        const D = await doorsMap(), prev = new Map([[p.map, null]]), q = [p.map]; let hop = null;
        while (q.length) { const m = q.shift(); if (m === map) { let k = m; while (prev.get(k)) { hop = prev.get(k); k = hop[0]; } break; } for (const [xy, t] of D[m] || []) if (!prev.has(t)) { prev.set(t, [m, xy]); q.push(t); } }
        if (!hop) throw new Error('no door route to ' + map + ' from ' + p.map);
        const [dx, dy] = hop[1].split(',').map(Number); const pth = bfs(p, dx, dy, true);
        if (await stepOnce(pth.length ? pth[0] : p.dir) === 'ui') return 'ui';
        continue;
      }
      const pth = bfs(p, x, y, false);
      if (!pth.length) {
        const d = Object.entries(DIR).find(([, [dx, dy]]) => p.x + dx === x && p.y + dy === y)[0];
        if (p.dir !== d) { await press(d); await sleep(30); }
        await press('a'); await sleep(40); return 'ui';
      }
      if (await stepOnce(pth[0]) === 'ui') return 'ui';
    }
    throw new Error('goTo timed out');
  }
  async function objectiveStep(prefs, stop) { const p = await peek(); const o = p.objective; if (o.done) return 'done'; await goTo(o.map, o.x, o.y); return settle(prefs, stop); }
  // Follow the objective chain until cond(peek) is true (or a UI matches stop).
  async function follow(cond, prefs, stop) {
    for (let n = 0; n < 80; n++) {
      const p = await peek();
      if (!p.ui && !p.busy && cond(p)) return p;
      if (p.ui) { const r = await settle(prefs, stop); if (r) return r; continue; }
      const r = await objectiveStep(prefs, stop); if (r && r !== 'done') return r;
    }
    throw new Error('follow: condition never met');
  }
  async function newGame() { await pickLabel(/^New game$/); }
  return { page, errors, requests, peek, press, pickLabel, settle, goTo, follow, newGame, modalText };
}

(async () => {
  const t0 = Date.now();
  const browser = await chromium.launch();

  // ---- The series menu ----
  {
    const html = fs.readFileSync(MENU, 'utf8');
    const iT = html.indexOf('editions/town-hall/index.html'), iC = html.indexOf('editions/crossroads/index.html'), iH = html.indexOf('editions/charter/index.html'), iV = html.indexOf('editions/heaving-line/index.html'), iS = html.indexOf('Next edition: coming later');
    check('series menu: Town Hall, Crossroads, Charter, Heaving Line (4), then “Next edition: coming later”', iT > 0 && iC > iT && iH > iC && iV > iH && iS > iV && /<b>4\. Heaving Line<\/b>/.test(html), { iT, iC, iH, iV, iS });
  }

  // ======== Carry-over ========
  async function carryRun(seed, label) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const S = await session(ctx, seed);
    await S.newGame();
    const p = await S.settle([], /What you carry into Heaving Line/);
    const html = await S.modalText();
    await S.settle([], /^08:45: your desk/);
    const st = await S.page.evaluate(keys => ({ carry: G.hv.carry, name: G.name, focusMax: G.focusMax, keep: Object.fromEntries(keys.map(k => [k, localStorage.getItem(k)])), own: !!localStorage.getItem('uptime.heaving-line.save') || true, clues: Series.qt().cluesFound.slice() }),
      ['uptime.slice1.save', 'uptime.crossroads.save', 'uptime.crossroads.ngplus.save', 'uptime.charter.save']);
    st.html = html; st.errors = S.errors; st.requests = S.requests;
    await ctx.close();
    return st;
  }
  {
    const a = await carryRun(null, 'fresh');
    check('carry-over, no earlier save: fresh defaults (no Charter save, name “Lead”, Focus 50, no notes, no badges); no earlier save created',
      a.carry.ch === 'none' && a.carry.cr === 'none' && a.carry.th === 'none' && a.name === 'Lead' && a.focusMax === 50 && a.carry.clues === 0 && !a.carry.chBadges.length && /No Charter save in this browser/.test(a.html) &&
      Object.values(a.keep).every(v => v === null) && !a.errors.length && !a.requests.length, a);
    const b = await carryRun({ 'uptime.charter.save': CH_SAVE }, 'charter');
    check('carry-over, Charter save only: the name, Charter’s five badges as history, the Quiet Thread notes, the editionComplete hook (Focus +2) and the Heaving Line Badge’s note; the Charter save byte-for-byte unchanged',
      b.carry.ch === 'save' && b.name === 'Morgan Reyes' && b.carry.chBadges.join() === 'Ballast,Hawser,Sheet Bend,Rolling Hitch,Heaving Line' && b.carry.chDone && b.carry.heavingLine && b.focusMax === 52 && b.carry.clues === 2 &&
      /the edition finished/.test(b.html) && /every facts packet in this edition will arrive with its rule’s due time beside it/.test(b.html) && b.keep['uptime.charter.save'] === CH_SAVE && !b.errors.length, b);
    const c = await carryRun({ 'uptime.series': SERIES_CH }, 'series');
    check('carry-over, Charter’s series record only (no save): the editionComplete hook read from the series record (Focus +2), the badge’s note, no save created',
      c.carry.ch === 'series' && c.carry.chDone && c.carry.heavingLine && c.focusMax === 52 && c.keep['uptime.charter.save'] === null && !c.errors.length, c);
    const d = await carryRun({ 'uptime.slice1.save': TH_SAVE, 'uptime.crossroads.save': CR_SAVE, 'uptime.crossroads.ngplus.save': NG_SAVE, 'uptime.charter.save': CH_PART }, 'all');
    check('carry-over, every earlier save: Charter unfinished (no Focus bonus), its two badges, Crossroads’ and Town Hall’s badges as history, the notes merged (Town Hall 3, Crossroads 4), the name from Charter; all four saves byte-for-byte unchanged',
      d.carry.ch === 'save' && !d.carry.chDone && d.focusMax === 50 && d.carry.chBadges.join() === 'Ballast,Hawser' && d.carry.crBadges.join() === 'Bookmark,Slate,Compass' && d.carry.thBadges.join() === 'Key,Seal,Shield,Tide,Charter' &&
      d.name === 'Sam Okafor' && d.carry.clues === 7 && d.keep['uptime.slice1.save'] === TH_SAVE && d.keep['uptime.crossroads.save'] === CR_SAVE && d.keep['uptime.crossroads.ngplus.save'] === NG_SAVE && d.keep['uptime.charter.save'] === CH_PART && /not finished there/.test(d.html) && !d.errors.length, d);
    const e = await carryRun({ 'uptime.charter.save': 'UPT1.garbage.0', 'uptime.crossroads.save': CR_SAVE }, 'damaged');
    check('carry-over, a damaged Charter save: ignored (fresh Charter defaults), no error, the damaged save and Crossroads’ left as they were',
      e.carry.ch === 'none' && e.focusMax === 50 && e.name === 'Avery Lane' && e.keep['uptime.charter.save'] === 'UPT1.garbage.0' && e.keep['uptime.crossroads.save'] === CR_SAVE && !e.errors.length, e);
  }

  // ======== Primitives, in the page ========
  const ctxU = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const U = await session(ctxU, null);
  {
    const r = await U.page.evaluate(() => {
      const out = {};
      G = newState(1); started = true; hvState();
      // ---- The ledger ----
      const L = () => G.hv.ledger;
      out.pre = hvLog({client: 'fennerby', h: 1, what: 'before signature', at: [106, '10:00']});
      out.prac = hvLog({client: 'practice', h: 2, what: 'the letter', at: [106, '10:00']});
      out.hide = hvLog({client: 'fennerby', bucket: 'practice', h: 1, what: 'town work hidden', at: [106, '16:00']});
      HV_CLIENTS.coop = {id: 'coop', name: 'The co-op (test)', owner: 'Test Owner', body: 'the co-op board', bought: 4, effective: [106, '09:00'], people: ['Test Owner']};
      out.borrow = hvLog({client: 'fennerby', bucket: 'coop', h: 1, what: 'borrowing', at: [106, '16:00']});
      out.borrow2 = hvLog({client: 'coop', bucket: 'fennerby', h: 1, what: 'borrowing back', at: [106, '16:00']});
      out.fill = [1, 2, 3, 4, 5, 6, 7, 8].map(i => hvLog({client: 'fennerby', h: 1, what: 'hour ' + i, at: [107, '09:00']}).ok);
      out.over = hvLog({client: 'fennerby', h: 0.5, what: 'over', at: [107, '15:00']});
      out.coopLeft = hvLeft('coop', hvWeek(107));
      out.apBly = hvApprove('fennerby', hvWeek(107), 1, 'Morwenna Bly', [107, '15:00'], true);
      out.apPhone = hvApprove('fennerby', hvWeek(107), 1, 'Rowena Arkwell', [107, '15:00'], false);
      out.apWenna107 = hvApprove('fennerby', hvWeek(107), 1, 'Wenna Pollard', [107, '15:00'], true);
      G.hv.delegation = {client: 'fennerby', day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10']};
      out.apRowena108 = hvApprove('fennerby', hvWeek(108), 1, 'Rowena Arkwell', [108, '10:00'], true);
      out.apWenna108 = hvApprove('fennerby', hvWeek(108), 1, 'Wenna Pollard', [108, '10:00'], true);
      out.afterAp = hvLog({client: 'fennerby', h: 0.5, what: 'over, approved', at: [108, '10:05']});
      out.over2 = hvLog({client: 'fennerby', h: 1, what: 'past the approval', at: [108, '11:00']});
      out.used = hvUsed('fennerby', hvWeek(107)); out.coopUsed = hvUsed('coop', hvWeek(106));
      out.audit0 = hvAuditNow();
      L().entries.push({client: 'fennerby', bucket: 'coop', h: 1, what: 'pushed past the rule', at: [108, '12:00'], week: hvWeek(108)});
      out.auditBorrow = hvAuditNow().filter(x => /logged on coop/.test(x)).length;
      L().entries.pop();
      L().entries.push({client: 'fennerby', bucket: 'fennerby', h: 3, what: 'pushed over', at: [108, '12:00'], week: hvWeek(108)});
      out.auditOver = hvAuditNow().filter(x => /without written approval/.test(x)).length;
      L().entries.pop();
      L().approvals.push({client: 'fennerby', week: hvWeek(108), h: 1, by: 'Morwenna Bly', at: [108, '12:00']});
      out.auditBly = hvAuditNow().filter(x => /approved by Morwenna Bly/.test(x)).length;
      L().approvals.pop();
      // The practice's own week: capacity 40, every client's bought hours committed.
      const pw = hvPracticeWeek(hvWeek(107)); out.pw = pw;
      out.pracOver = hvLog({client: 'practice', h: 40, what: 'too much admin', at: [107, '09:00']});
      delete HV_CLIENTS.coop;
      // ---- Response clocks ----
      out.dueT2 = hvDue('T2', [106, '15:10']); out.dueT2Fri = hvDue('T2', [110, '16:00']); out.dueT1 = hvDue('T1', [107, '23:30']);
      G.hv.delegation = null;
      out.req1 = hvRequest({id: 'R1', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [106, '15:10']});
      out.reqPhone = hvRequest({id: 'R2', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: false, at: [106, '15:10']});
      G.hv.delegation = {client: 'fennerby', day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10']};
      out.reqBly = hvRequest({id: 'R3', client: 'fennerby', from: 'Morwenna Bly', at: [108, '08:40']});
      out.reqBlyT2 = hvRequest({id: 'R5', client: 'fennerby', from: 'Morwenna Bly', clause: 'T2', inWriting: true, at: [108, '08:40']});
      out.weeks = [hvWeek(105) !== hvWeek(106), hvWeek(106) === hvWeek(112), hvWeek(112) !== hvWeek(113)];
      out.ans1 = hvAnswer('R1', [108, '15:10']).met; out.ans1late = (hvRequest({id: 'R4', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [106, '15:10']}), hvAnswer('R4', [108, '15:11']).met);
      // ---- The letter, graded as sent ----
      const P = over => Object.assign(Object.fromEntries(HV_LETTER_ROWS.map(r => [r.id, r.req ? hvLetterGood(r) : 0])), over || {});
      const weakOf = id => { const r = HV_LETTER_ROWS.find(x => x.id === id); return r.variants.findIndex(v => !v.good) + 1; };
      const goodOf = id => hvLetterGood(HV_LETTER_ROWS.find(x => x.id === id));
      out.dull = hvLetterGrade(P());
      out.padded = hvLetterGrade(P({R: goodOf('R'), E: goodOf('E')}));
      out.omitPad = hvLetterGrade(P({T2: 0, R: goodOf('R'), E: goodOf('E')}));
      out.omit = hvLetterGrade(P({T2: 0}));
      out.weakOpt = hvLetterGrade(P({E: weakOf('E')}));
      out.weakReq = hvLetterGrade(P({B: weakOf('B'), R: goodOf('R'), E: goodOf('E')}));
      out.empty = hvLetterGrade(Object.fromEntries(HV_LETTER_ROWS.map(r => [r.id, 0])));
      out.signedB = goodOf('B'); out.signed = hvLetterSigned(P({B: weakOf('B'), T2: 0, R: goodOf('R'), E: weakOf('E')}));
      out.letterRows = HV_LETTER_ROWS.map(x => ({id: x.id, req: !!x.req, good: hvLetterGood(x), labels: x.variants.map(v => v.label)}));
      out.rowsReq = HV_LETTER_ROWS.filter(r => r.req).map(r => r.id).join();
      out.oneSound = HV_LETTER_ROWS.every(r => r.variants.filter(v => v.good).length === 1 && r.variants.every(v => v.good ? v.grade === 'sound' : ['misplaced', 'vague', 'overreaching'].includes(v.grade)));
      // ---- The evidence store's wall ----
      out.build = (() => { try { return Object.keys(HV_DRILLS).every(k => !!hvDrillBuild(k, 'fennerby')); } catch (e) { return e.message; } })();
      HV_STORES.coop = {client: 'coop', records: {MTR: {name: 'a meter log', at: [107, '08:00']}}};
      HV_DRILLS.walltest = {id: 'walltest', client: 'coop', at: [107, '09:00'], sources: [{id: 'a', rec: 'MTR', qs: []}, {id: 'b', rec: 'ACC', qs: []}]};
      out.wall = (() => { try { hvDrillBuild('walltest', 'coop'); return 'built'; } catch (e) { return e.message; } })();
      out.wrongClient = (() => { try { hvDrillBuild('access', 'coop'); return 'built'; } catch (e) { return e.message; } })();
      delete HV_DRILLS.walltest; delete HV_STORES.coop;
      const keepAt = HV_STORES.fennerby.records.ACC.at; HV_STORES.fennerby.records.ACC.at = [107, '11:00'];
      out.late = (() => { try { hvDrillBuild('access', 'fennerby'); return 'built'; } catch (e) { return e.message; } })();
      HV_STORES.fennerby.records.ACC.at = keepAt;
      out.needs = Object.values(HV_DRILLS).map(D => { const g = D.verdicts.find(v => v.good); const n = [].concat(g.needs || []);
        return {id: D.id, n: n.length, keys: n.every(id => { const s = D.sources.find(x => x.id === id); return s && s.rec && HV_STORES[D.client].records[s.rec] && s.qs.some(q => q.key); }), traps: D.sources.filter(s => s.qs.every(q => q.kind === 'trap')).length}; });
      // ---- Decisions and the invariant's other failures ----
      G = newState(1); started = true; hvState(); G.f.hvSummary = true;
      hvDecide({id: 'x', client: 'fennerby', what: 'test', decider: 'the practice', signedBy: 'the practice', at: [106, '15:00']});
      out.auditPractice = hvAuditNow().filter(x => /decided or signed by the practice/.test(x)).length;
      G.hv.decisions = []; hvDecide({id: 'y', client: 'fennerby', what: 'test', decider: 'Rowena Arkwell', signedBy: 'Morwenna Bly', at: [106, '15:00']});
      out.auditBlySigns = hvAuditNow().filter(x => /not one of Fennerby’s deciders/.test(x)).length;
      G.hv.decisions = []; G.f.hvSummary = false; hvDecide({id: 'z', client: 'fennerby', what: 'test', decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [109, '18:40']});
      out.auditFuture = hvAuditNow().filter(x => /decision z: recorded at Day 109 18:40, after now/.test(x)).length; G.f.hvSummary = true;
      G.hv.decisions = []; G.hv.appetite = {approvedBy: 'the Compact Board'};
      out.auditCompact = hvAuditNow().filter(x => /appetite: approved by the Compact Board/.test(x)).length;
      G.hv.appetite = null; G.f.hvRegister = true; G.hv.register = {owners: {F1: 'Thackmoor IT', F2: 'Rowena Arkwell', F3: 'Hugh Tremlett', F4: 'Wenna Pollard', F5: 'Rowena Arkwell'}, review: {F1: 137, F2: 137, F3: 137, F4: 137, F5: 137}};
      out.auditOwner = hvAuditNow().filter(x => /register: F1/.test(x)).length;
      G.hv.register.owners.F1 = 'Neve Callard';
      out.auditNeve = hvAuditNow().filter(x => /register: F1/.test(x)).length;
      G.hv.register.owners.F1 = 'Rowena Arkwell'; out.auditClean = hvAuditNow();
      // ---- Outcome timing: at every step of the chain, each person's line knows only what has happened ----
      const ids = ['arkwell', 'arkwellc', 'pollard', 'callard', 'tremlett', 'brennock', 'blyc'];
      const bad = [], nows = [];
      G = newState(1); started = true; hvState();
      for (const [k] of HV_STEPS) {
        if (k !== 'start') G.f[k] = true;
        const now = hvNow(); nows.push(hvMin(now));
        for (const id of ids) { const [t, kn] = hvIdle(id); for (const o of kn) if (!hvKnown(o, now)) bad.push(k + ' ' + id + ' knows ' + o); if (!t) bad.push(k + ' ' + id + ' says nothing'); }
      }
      out.timing = bad; out.monotonic = nows.every((m, i) => !i || m >= nows[i - 1]);
      G.hv.said.push({who: 'Wenna Pollard', at: [109, '09:00'], knows: ['approved']});
      out.auditEarly = hvAuditNow().filter(x => /line before its time: Wenna Pollard knew approved/.test(x)).length;
      G.hv.said = [{who: 'Wenna Pollard', at: [109, '18:30'], knows: ['approved']}, {who: 'Wenna Pollard', at: [107, '12:00'], knows: ['delegation']}, {who: 'Wenna Pollard', at: [109, '18:40'], knows: ['approved']}, {who: 'Wenna Pollard', at: [107, '17:10'], knows: ['delegation']}];
      out.auditEdges = hvAuditNow().filter(x => /line before its time/.test(x));
      // Another edition's save code is refused here.
      out.refuse = (() => { try { sameEdition(decodeSave(arguments[0] || '')); return 'loaded'; } catch (e) { return e.message; } })();
      return out;
    });
    check('ledger: before the letter’s signature a client’s work is refused (the practice’s own time); the practice’s own time logs; town work refused on the practice’s time (no hiding); no borrowing either way between two clients (a second client added for the test)',
      !r.pre.ok && /before the engagement’s signature/.test(r.pre.reason) && r.prac.ok && !r.hide.ok && /not the practice’s own time/.test(r.hide.reason) && !r.borrow.ok && /no borrowing/.test(r.borrow.reason) && !r.borrow2.ok && /no borrowing/.test(r.borrow2.reason) && r.coopLeft === 4 && r.coopUsed === 0, r);
    check('ledger: 8 hours log, the ninth half-hour is refused (over); written approval only from the person who directs the practice that day (not a councillor, not by phone, not Wenna on Tuesday; Wenna, not Rowena, on Wednesday under the delegation); the approved half-hour then logs, nothing past it',
      r.fill.every(Boolean) && !r.over.ok && r.over.reason === 'over' && !r.apBly.ok && !r.apPhone.ok && /not in writing/.test(r.apPhone.reason) && !r.apWenna107.ok && !r.apRowena108.ok && r.apWenna108.ok && r.afterAp.ok && !r.over2.ok && r.used === 8.5, r);
    check('ledger: the invariant is clean on the rules kept, and catches a client’s work on another client’s hours, a week over without approval, and an approval by someone who does not direct the practice (re-created)',
      !r.audit0.length && r.auditBorrow === 1 && r.auditOver === 1 && r.auditBly === 1, r);
    check('ledger: the practice’s own week is limited too (40 h; each client’s bought hours, and any approved over them, committed: Fennerby 8 + 1, the test client 4; admin counted); 40 more hours of admin refused', r.pw.cap === 40 && r.pw.bought === 13 && r.pw.admin === 2 && r.pw.free === 25 && !r.pracOver.ok, r.pw);
    check('response clocks: each from its trigger (T2 two working days, Friday to Tuesday over the weekend; T1 two hours, past midnight); a request not in writing, or from a councillor, starts no clock and is passed to whoever directs the practice that day (Wenna on Wednesday), even a councillor’s written request; weeks run Monday (Day 106) to Sunday (Day 112); met on time, late a minute after',
      r.dueT2.join() === '108,15:10' && r.dueT2Fri.join() === '114,16:00' && r.dueT1.join() === '108,01:30' && r.req1.clock && r.req1.due.join() === '108,15:10' && !r.reqPhone.clock && !r.reqBly.clock && r.reqBly.passedTo === 'Wenna Pollard' && !r.reqBlyT2.clock && r.reqBlyT2.passedTo === 'Wenna Pollard' && r.weeks.every(Boolean) && r.ans1 === true && r.ans1late === false, r);
    check('letter grading as sent: the required rows are D, B, H, T1, T2, X and C, each row one sound wording and weak ones in the three classes; the dull letter scores 100 and so does it padded; one required row left out scores 71 with or without both optional rows sound (optional credit never cancels a penalty); a weak optional line 93; a weak required line 79 even with both optional rows sound; the empty letter 0',
      r.rowsReq === 'D,B,H,T1,T2,X,C' && r.oneSound && r.dull.score === 100 && r.dull.complete === 100 && r.padded.score === 100 && r.omit.score === 71 && r.omitPad.score === 71 && r.omitPad.complete === 86 && r.weakOpt.score === 93 && r.weakOpt.complete === 100 && r.weakReq.score === 79 && r.weakReq.complete === 86 && r.empty.score === 0 && r.empty.complete === 0, { d: r.dull.score, p: r.padded.score, o: r.omit.score, op: r.omitPad.score, wo: r.weakOpt.score, wr: r.weakReq.score });
    check('the letter as the town signs it: every required row in its sound wording (B and T2 put right at signing), the sound optional row kept, the weak optional row struck, signed by Rowena at Day 106 15:00',
      r.signed.corrected.join() === 'B,T2' && r.signed.struck.join() === 'E' && r.signed.rows.length === 8 && r.signed.rows.every(x => { const row = r.letterRows.find(y => y.id === x.id); return row.labels.indexOf(x.text) === row.good - 1 && (row.req || x.id === 'R'); }) && r.signed.by === 'Rowena Arkwell' && r.signed.at.join() === '106,15:00', r.signed);
    check('the evidence store’s wall: every drill builds from Fennerby’s store; a drill naming a record from another client’s store is refused; a drill built for the wrong client is refused; a record dated after the drill is refused',
      r.build === true && /wall: record ACC is not in coop’s store/.test(r.wall) && /wall: drill access is fennerby’s, not coop’s/.test(r.wrongClient) && /dated after the drill/.test(r.late), r);
    check('drills: three, each right verdict with `needs` on two sources, each a key query on a record in Fennerby’s store, and at least one trap each', r.needs.length === 3 && r.needs.every(x => x.n === 2 && x.keys && x.traps >= 1), r.needs);
    check('decisions: the invariant catches a decision decided or signed by the practice, one recorded before its time, one signed by a councillor, the appetite approved by the Compact Board, a register line owned by the departed contractor or by Neve (who makes the changes), and is clean when each line has its owner (all re-created)',
      r.auditPractice === 1 && r.auditFuture === 1 && r.auditBlySigns === 1 && r.auditCompact === 1 && r.auditOwner === 1 && r.auditNeve === 1 && !r.auditClean.length, r);
    check('outcome timing: at every step of the objective chain the narrative clock only moves forward, and no person’s line knows an outcome before its time; a line re-created early (Wenna knowing the council’s approval on Thursday at 09:00) is caught, and so is one a minute-range early at the edges (the council’s approval at 18:30, Rowena’s delegation at noon on Tuesday), not one at the outcome’s own time',
      r.monotonic && !r.timing.length && r.auditEarly === 1 && r.auditEdges.length === 2 && /knew approved at Day 109 18:30/.test(r.auditEdges.join()) && /knew delegation at Day 107 12:00/.test(r.auditEdges.join()), {timing: r.timing, edges: r.auditEdges});
  }
  {
    const crCode = CR_SAVE;
    const msg = await U.page.evaluate(c => { try { sameEdition(decodeSave(c)); return 'loaded'; } catch (e) { return e.message; } }, crCode);
    const msg2 = await U.page.evaluate(c => { try { sameEdition(decodeSave(c)); return 'loaded'; } catch (e) { return e.message; } }, CH_SAVE);
    check('import: a Crossroads or a Charter save code is refused by Heaving Line', /another Uptime edition/.test(msg) && /another Uptime edition/.test(msg2), { msg, msg2 });
    const fm = await U.page.evaluate(() => { G = newState(1); hvState(); return { cat: EDITION.fmActionsCat, intro: EDITION.fmIntro, key: EDITION.saveKey, techs: Object.keys(TECH).length, threats: Object.keys(THREATS).length, facts: Object.keys(FACTS) }; });
    check('Field Manual and edition: practice notes (game), no ATT&CK technique, no alert mix, its own save key, the three verified facts', fm.cat === 'Practice notes (game)' && fm.techs === 0 && fm.threats === 0 && fm.key === 'uptime.heaving-line.save' && fm.facts.join() === 'hv3144a,hvgvrr,hvnice', fm);
    const card = await U.page.evaluate(() => HV_3144A_HTML);
    check('the comparison card quotes 16 CFR 314.4(a) as fetched (its opening, “may be employed by”, “To the extent”, (1) to (3)) and is labelled as binding the financial institutions the FTC’s rule covers, not a town',
      /comparison only/.test(card) && /not a town/.test(card) && card.includes('“Designate a qualified individual responsible for overseeing and implementing your information security program and enforcing your information security program (for purposes of this part, "Qualified Individual").”') &&
      card.includes('“The Qualified Individual may be employed by you, an affiliate, or a service provider.”') && card.includes('(1) Retain responsibility for compliance with this part;') && card.includes('(2) Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and') &&
      card.includes('(3) Require the service provider or affiliate to maintain an information security program that protects you in accordance with the requirements of this part.”'), card.slice(0, 300));
    check('primitives run: no console errors or network requests', !U.errors.length && !U.requests.length, { e: U.errors, r: U.requests });
  }
  await ctxU.close();

  // ======== A played run off the recommended path ========
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const S = await session(ctx, { 'uptime.charter.save': CH_SAVE });
    await S.newGame();
    const P = S.page;
    // Terms: one wrong first answer. Then the letter: preset picks (B misplaced, H vague, T1 vague, T2 left out, E weak), sent as is.
    await S.follow(p => p.f.hvCall, [once(/^You sign it in writing/)]);
    await P.evaluate(() => { const r = id => HV_LETTER_ROWS.find(x => x.id === id), g = id => hvLetterGood(r(id)), w = (id, k) => r(id).variants.findIndex(v => v.grade === k) + 1;
      G.hv.letter = {picks: {D: g('D'), B: w('B', 'misplaced'), H: w('H', 'vague'), T1: w('T1', 'vague'), T2: 0, X: g('X'), C: g('C'), R: g('R'), E: w('E', 'overreaching')}, sent: null, grade: null, signed: null}; });
    await S.follow(p => p.f.hvSigned, [/^Send the draft to Rowena$/, /^Send it$/]);
    const L1 = await P.evaluate(() => ({ g: G.hv.letter.grade, s: G.hv.letter.signed, said: G.hv.said.map(x => x.who).join() }));
    check('played: the draft as sent graded (score 0: three sound required lines, four weak lines, one required row left out; 43% complete); the town puts B, H, T1 and T2 right at signing and strikes E; Rowena signs',
      L1.g.score === 0 && L1.g.complete === 43 && L1.g.weak.join() === 'B,H,T1,E' && L1.g.omitted.join() === 'T2' && L1.s.corrected.join() === 'B,H,T1,T2' && L1.s.struck.join() === 'E' && L1.s.by === 'Rowena Arkwell', L1);
    // The plan: everything in (44 h) is refused; then a plan within 32 h with an out-of-scope item, which Rowena strikes.
    await P.evaluate(() => { G.hv.plan = {sel: Object.fromEntries(HV_PLAN_ITEMS.map(it => [it.id, true])), sent: null, asked: null}; });
    await S.follow(p => p.ui && p.ui.type === 'say' && /I won’t approve more in writing/.test(p.ui.text), [/^Send the plan to Rowena$/], /I won’t approve more in writing/);
    await P.evaluate(() => { const s = G.hv.plan.sel; for (const it of HV_PLAN_ITEMS) s[it.id] = !!(it.need || it.rec) && it.id !== 'p9'; s.q3 = true; });
    await S.follow(p => p.f.hvPlan, [/^Send the plan to Rowena$/]);
    const PL = await P.evaluate(() => ({ sent: G.hv.plan.sent, approved: G.hv.plan.approved, asked: G.hv.plan.asked }));
    check('played: a plan over the 32 hours is refused (the council’s resolution caps them; no written approval to go over); a plan within them with an out-of-scope item (signing for the town) is approved by Rowena with that item struck',
      PL.asked === 1 && PL.sent.hours === 27 && PL.sent.out.join() === 'q3' && PL.approved.q3 === false && PL.approved.p1 === true, PL);
    // Tuesday to Thursday, with wrong first picks on four routes and one register owner, and at the council's second round.
    await S.follow(p => p.f.hvCouncil, [once(/^The Compact’s governing body, which approved its own on Day 64$/), once(/^Yours: you found them, and you decide it now$/), once(/^Approve it: Rowena would only sign it anyway/), once(/^Fine: the 2 hours go on the practice’s own time/), once(/^Neve Callard, who disables the accounts on Rowena’s instruction$/), once(/^Yes: their people were in our systems/)]);
    await S.follow(p => p.f.hvSummary, []);
    const st = await P.evaluate(() => ({ m: metricVals(), routes: G.hv.routes, council: G.hv.council, audit: G.hv.audit, decisions: G.hv.decisions, ledger: G.hv.ledger, keep: localStorage.getItem('uptime.charter.save'), sc: scorecardHtml(), owners: G.hv.register.owners }));
    const rmap = Object.fromEntries(st.routes.map(x => [x.key, x.first]));
    check('played: the scorecard on the advice as sent: letter complete 43%; decisions signed by the client’s decider 38% (first picks: appetite, disable, purchase, hours and F1 wrong; restore, F2 and F3 right); hours 8 of 8; register owners and dates 100%; the council’s second round recorded as answered wrong first',
      st.m.hvLetter === 43 && st.m.hvSigned === 38 && st.m.hvHours === 8 && st.m.hvOwned === 100 && !rmap.appetite && !rmap.disable && !rmap.purchase && !rmap.hours && !rmap['owner-F1'] && rmap.restore && rmap['owner-F2'] && rmap['owner-F3'] && st.council.first.join() === 'true,false,true' && st.owners.F1 === 'Rowena Arkwell', { m: st.m, routes: st.routes, council: st.council });
    check('played: one decider per decision, a Fennerby person or its council each time, never the practice; the ledger’s entries each on their own client; the invariant clean at all five checkpoints; the Charter save byte-for-byte unchanged',
      st.decisions.length === 6 && st.decisions.every(d => /Rowena Arkwell|Hilde Brennock/.test(d.signedBy)) && st.ledger.entries.every(e => e.bucket === e.client) && st.audit.length === 5 && st.audit.every(a => !a.bad.length) && st.keep === CH_SAVE, { d: st.decisions, a: st.audit });
    check('played: no console errors or network requests', !S.errors.length && !S.requests.length, { e: S.errors, r: S.requests });
    await ctx.close();
  }

  // ======== The recommended run, to the week's summary ========
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const seed = { 'uptime.slice1.save': TH_SAVE, 'uptime.crossroads.save': CR_SAVE, 'uptime.charter.save': CH_SAVE };
    const S = await session(ctx, seed);
    await S.newGame();
    const P = S.page;
    await S.follow(p => p.f.hvDay106, []);
    const mon = await P.evaluate(() => ({ day: G.day, ledger: G.hv.ledger, req: G.hv.ledger.requests, now: hvNow() }));
    check('Monday’s end: Day 107 (Tuesday); 2 h of the practice’s own time (the letter), 1 h of Fennerby’s (the plan); REQ1 on its clock, due Day 108 15:10',
      mon.day === 107 && mon.ledger.entries.length === 2 && mon.ledger.entries[0].bucket === 'practice' && mon.ledger.entries[1].bucket === 'fennerby' && mon.req[0].due.join() === '108,15:10' && mon.now.join() === '107,09:00', mon);
    await S.follow(p => p.f.hvDrillC, []);
    const wed = await P.evaluate(() => ({ req: G.hv.ledger.requests, dl: G.hv.delegation, arkwell: NPCS.find(n => n.id === 'arkwell').cond(G) }));
    check('Wednesday: Rowena away (not at the town office), Wenna acting under the 17:10 delegation; REQ1 answered by 09:45 (met), the councillor’s call passed to Wenna with no clock',
      wed.dl.to === 'Wenna Pollard' && !wed.arkwell && wed.req.find(r => r.id === 'REQ1').met === true && wed.req.find(r => r.id === 'CALL2').clock === false && wed.req.find(r => r.id === 'CALL2').passedTo === 'Wenna Pollard', wed);
    await S.follow(p => p.f.hvSummary, [], /^End of Fennerby’s first week/);
    const end = await S.modalText();
    const fin = await P.evaluate(() => ({ m: metricVals(), obj: objective(), ser: Series.load().editions['heaving-line'], audit: G.hv.audit, keep: ['uptime.slice1.save', 'uptime.crossroads.save', 'uptime.charter.save'].map(k => localStorage.getItem(k)), appetite: G.hv.appetite, hitch: G.f.hvHitch, focusMax: G.focusMax }));
    check('recommended run: the week’s summary (the ledger 8.0 of 8, the practice’s 3.0 unbilled, 29.0 free; the town’s scheduled work reported as scheduled, not done; the lesson) and “Next: client 2, the water co-op”; every metric at its target; the appetite approved by Fennerby’s council at 18:40; the badge; Focus 50 + 2 (Charter finished) + 2 (terminals) + 4 (badge)',
      /Next: client 2, the water co-op\./.test(end) && /8\.0 of 8/.test(end) && /not yet on any record here/.test(end) && /The practice recommends/.test(end) && fin.m.hvLetter === 100 && fin.m.hvSigned === 100 && fin.m.hvHours === 8 && fin.m.hvOwned === 100 &&
      fin.appetite.approvedBy === 'Fennerby’s town council' && fin.appetite.approvedAt.join() === '109,18:40' && fin.hitch && fin.focusMax === 58, { m: fin.m, f: fin.focusMax, end: end.slice(0, 400) });
    check('recommended run: the series record (started, client 1), the objective done (“Next: client 2, the water co-op.”), the invariant clean at all five checkpoints, the Town Hall, Crossroads and Charter saves byte-for-byte as seeded',
      fin.ser.started && fin.ser.client1 && fin.obj.done && /Next: client 2, the water co-op\./.test(fin.obj.text) && fin.audit.length === 5 && fin.audit.every(a => !a.bad.length) && fin.keep[0] === TH_SAVE && fin.keep[1] === CR_SAVE && fin.keep[2] === CH_SAVE, fin);
    check('recommended run: no console errors or network requests', !S.errors.length && !S.requests.length, { e: S.errors, r: S.requests });
    await ctx.close();
  }

  await browser.close();
  const out = { suite: 'heaving-line', seconds: Math.round((Date.now() - t0) / 1000), passed: Object.values(results).filter(v => v === 'ok').length, failed: Object.values(results).filter(v => v !== 'ok').length, results };
  console.log(JSON.stringify(out, null, 1));
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error('HEAVING LINE FAILED:', e.stack || e.message); process.exit(2); });
