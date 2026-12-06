// Lighterage (edition 4, the fractional CISO / vCISO) slice 1 checks, with real keyboard input where it plays.
// Covers: the series menu (Town Hall, Crossroads, Charter, Lighterage, then "Next edition: coming later"); the carry-over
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
// Since the fix pass (review_lighterage1.md; docs/design/lighterage1-fixes.md): only the body that set a client's hours
// (Fennerby's council) approves more, in writing, and the invariant catches any other approver (M-1); the week's committed
// work and the per-query costs, the over-hours screen met in play, and every scorecard figure earned (the poor and the
// recommended paths differ on all eight, M-2); the sign-in records, tm-backup's rotation and the remote-support tool's
// owner asked (M-3, M-4); Fennerby locked until the letter is signed and every line checked by its own words at every step
// (M-6); the incident clock from any caller the letter names (M-7); all per-client state keyed by client, with a stub
// second client, record-less sources checked against the client's people, and moves between clients (M-8); no categorical
// legal claim (B-1); the card's quote marks (N-1); the weekdays (m-11, N-7); a save from before the fix pass migrated.
// Slice 2 (SPEC_ed4_slice2.md; client 2, the Tarnwick co-op): the walls invariant with a leak re-created in each direction
// (a note, a client's own line, a drill, a fact, a personal record), consents recorded in both engagement files, personal
// records never moving, two clients' clocks and ledgers in the same days, council- and board-only overage, the recalled Town
// Hall strings checked against editions/town-hall/, the conflict prompt's grading (each reply's breaches), decider routing
// (the chief operator never the decider of record; a risk above the appetite decided by the board), outcome timing at every
// step of both slices and on both played paths, the co-op-only Quiet Thread observation kept in the co-op's file, F1 kept
// open, and both played runs carried on to the week of Day 113's summary, every figure of both scorecards different.
// Usage: node tests/lighterage.js   (UPTIME_FILE=file:///.../lighterage/index.html to test another build)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const FILE = process.env.UPTIME_FILE || 'file://' + path.resolve(__dirname, '../editions/lighterage/index.html');
const MENU = path.resolve(__dirname, '../index.html');
const OUT = process.env.UPTIME_OUT || __dirname + '/out';
fs.mkdirSync(OUT, { recursive: true });
const KEY = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', a: 'z', b: 'x', start: 'Enter', select: 'Shift' };
const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const once = re => { re.once = true; return re; };
const hvMinT = a => (a[0] - 1) * 1440 + (+a[1].slice(0, 2)) * 60 + (+a[1].slice(3, 5));
const results = {}; let failed = false;
const FOLLOW_MS = +(process.env.UPTIME_FOLLOW_MS || 240000);
// UPTIME_FAILFAST=1 (the mutation check only): stop at the first failing check; a mutation is caught either way.
function check(name, ok, info) { results[name] = ok ? 'ok' : 'FAIL ' + (info !== undefined ? JSON.stringify(info).slice(0, 900) : ''); if (!ok) failed = true;
  if (!ok && process.env.UPTIME_FAILFAST) { console.log(JSON.stringify({suite: 'lighterage', failfast: true, passed: Object.values(results).filter(v => v === 'ok').length, failed: 1, results}, null, 1)); process.exit(1); } }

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
  async function settle(prefs, stop, ms) {
    const t0 = Date.now(), lim = ms || FOLLOW_MS;
    for (let i = 0; i < 6000; i++) {
      if (Date.now() - t0 > lim) throw new Error('settle: past its deadline of ' + Math.round(lim / 1000) + ' s; stuck at ' + JSON.stringify((await peek()).ui || null).slice(0, 300));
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
  // Follow the objective chain until cond(peek) is true (or a UI matches stop). Slice 4 fix pass (Decision 12): a wall-clock
  // deadline (FOLLOW_MS, 240 s by default; a step that should be quick passes its own) throws with the UI the run is stuck on,
  // so a mutation that loops the played run fails in minutes, not at the runner's 20-minute cap.
  async function follow(cond, prefs, stop, ms) {
    const t0 = Date.now(), lim = ms || FOLLOW_MS;
    for (let n = 0; n < 80; n++) {
      if (Date.now() - t0 > lim) throw new Error('follow: past its deadline of ' + Math.round(lim / 1000) + ' s; stuck at ' + JSON.stringify((await peek()).ui || null).slice(0, 300));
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
    const iT = html.indexOf('editions/town-hall/index.html'), iC = html.indexOf('editions/crossroads/index.html'), iH = html.indexOf('editions/charter/index.html'), iV = html.indexOf('editions/lighterage/index.html'), iS = html.indexOf('Next edition: coming later');
    check('series menu: Town Hall, Crossroads, Charter, Lighterage (4), then “Next edition: coming later”', iT > 0 && iC > iT && iH > iC && iV > iH && iS > iV && /<b>4\. Lighterage<\/b>/.test(html), { iT, iC, iH, iV, iS });
  }

  // ======== Carry-over ========
  async function carryRun(seed, label) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const S = await session(ctx, seed);
    await S.newGame();
    const p = await S.settle([], /What you carry into Lighterage/);
    const html = await S.modalText();
    await S.settle([], /^08:45: your desk/);
    const st = await S.page.evaluate(keys => ({ carry: G.hv.carry, name: G.name, focusMax: G.focusMax, keep: Object.fromEntries(keys.map(k => [k, localStorage.getItem(k)])), own: !!localStorage.getItem('uptime.lighterage.save') || true, clues: Series.qt().cluesFound.slice() }),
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
      const WK = hvWeek(107);
      // ---- The ledger ----
      const L = () => G.hv.ledger;
      out.pre = hvLog({client: 'fennerby', h: 1, what: 'before signature', at: [106, '10:00']});
      out.prac = hvLog({client: 'practice', h: 2, what: 'the letter', at: [106, '10:00']});
      out.hide = hvLog({client: 'fennerby', bucket: 'practice', h: 1, what: 'town work hidden', at: [106, '16:00']});
      HV_CLIENTS.coop = {id: 'coop', name: 'The co-op (test)', owner: 'Test Owner', body: 'the co-op board', capBy: 'the co-op board', bought: 4, effective: [106, '09:00'], people: ['Test Owner'], callers: ['Test Owner']};
      out.borrow = hvLog({client: 'fennerby', bucket: 'coop', h: 1, what: 'borrowing', at: [106, '16:00']});
      out.borrow2 = hvLog({client: 'coop', bucket: 'fennerby', h: 1, what: 'borrowing back', at: [106, '16:00']});
      // The week's committed work and what it can spare (fix pass, M-2): 7.5 committed of 8, 0.5 spare, before anything is done.
      out.committed0 = hvCommitted('fennerby', WK); out.spare0 = hvSpare('fennerby', WK);
      hvLog({client: 'fennerby', h: 1, what: 'the plan', at: [106, '15:30'], work: 'plan'});
      out.committed1 = hvCommitted('fennerby', WK); out.spare1 = hvSpare('fennerby', WK);
      hvLog({client: 'fennerby', h: 0.25, what: 'a trap', at: [107, '10:30'], waste: true});
      out.waste = hvWaste('fennerby', WK); out.spare2 = hvSpare('fennerby', WK);
      L().entries = L().entries.filter(e => e.bucket !== 'fennerby');
      out.fill = [1, 2, 3, 4, 5, 6, 7, 8].map(i => hvLog({client: 'fennerby', h: 1, what: 'hour ' + i, at: [107, '09:00']}).ok);
      out.over = hvLog({client: 'fennerby', h: 0.5, what: 'over', at: [107, '15:00']});
      out.coopLeft = hvLeft('coop', WK);
      // Approvals of hours over the cap (fix pass, M-1): only the body that set the cap (Fennerby's council), in writing.
      out.apBly = hvApprove('fennerby', WK, 1, 'Morwenna Bly', [107, '15:00'], true);
      out.apRowena = hvApprove('fennerby', WK, 1, 'Rowena Arkwell', [107, '15:00'], true);
      hvC('fennerby').delegation = {client: 'fennerby', day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10'], scope: 'directs the practice; spending stays with Rowena'};
      out.apWenna108 = hvApprove('fennerby', WK, 1, 'Wenna Pollard', [108, '10:00'], true);
      out.apRowena108 = hvApprove('fennerby', WK, 1, 'Rowena Arkwell', [108, '10:00'], true);
      out.apPractice = hvApprove('fennerby', WK, 1, 'the practice', [108, '10:00'], true);
      out.apCouncilPhone = hvApprove('fennerby', WK, 1, 'Fennerby’s town council', [108, '10:00'], false);
      out.apCouncil = hvApprove('fennerby', WK, 1, 'Fennerby’s town council', [109, '18:40'], true);
      out.afterAp = hvLog({client: 'fennerby', h: 0.5, what: 'over, approved', at: [109, '18:45']});
      out.over2 = hvLog({client: 'fennerby', h: 1, what: 'past the approval', at: [109, '19:00']});
      out.used = hvUsed('fennerby', WK); out.coopUsed = hvUsed('coop', hvWeek(106));
      out.audit0 = hvAuditNow();
      L().entries.push({client: 'fennerby', bucket: 'coop', h: 1, what: 'pushed past the rule', at: [108, '12:00'], week: hvWeek(108)});
      out.auditBorrow = hvAuditNow().filter(x => /logged on coop/.test(x)).length;
      L().entries.pop();
      L().entries.push({client: 'fennerby', bucket: 'fennerby', h: 3, what: 'pushed over', at: [108, '12:00'], week: hvWeek(108)});
      out.auditOver = hvAuditNow().filter(x => /without the approval of Fennerby’s town council/.test(x)).length;
      L().entries.pop();
      // The invariant: no overage approved by anyone but the body that set the cap (each re-created).
      out.auditApprovers = ['Rowena Arkwell', 'Wenna Pollard', 'Morwenna Bly', 'the practice', 'Hilde Brennock'].map(by => {
        L().approvals.push({client: 'fennerby', week: WK, h: 1, by: by, at: [108, '12:00'], inWriting: true});
        const n = hvAuditNow().filter(x => x.indexOf('ledger: extra hours approved by ' + by + ', not by Fennerby’s town council') === 0).length; L().approvals.pop(); return n; });
      L().approvals.push({client: 'fennerby', week: WK, h: 1, by: 'Fennerby’s town council', at: [108, '12:00'], inWriting: false});
      out.auditNotWriting = hvAuditNow().filter(x => /extra hours approved by Fennerby’s town council, not by/.test(x)).length; L().approvals.pop();
      // The practice's own week: capacity 40, every client's bought hours committed.
      const pw = hvPracticeWeek(WK); out.pw = pw;
      out.pracOver = hvLog({client: 'practice', h: 40, what: 'too much admin', at: [107, '09:00']});
      delete HV_CLIENTS.coop;
      // ---- Response clocks ----
      G = newState(1); started = true; hvState();
      out.dueT2 = hvDue('T2', [106, '15:10']); out.dueT2Fri = hvDue('T2', [110, '16:00']); out.dueT1 = hvDue('T1', [107, '23:30']);
      out.req1 = hvRequest({id: 'R1', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [106, '15:10']});
      out.reqPhone = hvRequest({id: 'R2', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: false, at: [106, '15:10']});
      // T1 (fix pass, M-7): an incident call from any caller the letter names starts the clock; the director that day is told.
      out.t1Neve = hvRequest({id: 'I1', client: 'fennerby', from: 'Neve Callard', clause: 'T1', at: [107, '23:30']});
      out.t1Bly = hvRequest({id: 'I2', client: 'fennerby', from: 'Morwenna Bly', clause: 'T1', at: [107, '23:30']});
      out.reqWenna107 = hvRequest({id: 'R6', client: 'fennerby', from: 'Wenna Pollard', clause: 'T2', inWriting: true, at: [107, '09:00']});
      hvC('fennerby').delegation = {client: 'fennerby', day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10'], scope: 'directs the practice; spending stays with Rowena'};
      out.t1Hugh108 = hvRequest({id: 'I3', client: 'fennerby', from: 'Hugh Tremlett', clause: 'T1', at: [108, '02:00']});
      out.reqBly = hvRequest({id: 'R3', client: 'fennerby', from: 'Morwenna Bly', at: [108, '08:40']});
      out.reqBlyT2 = hvRequest({id: 'R5', client: 'fennerby', from: 'Morwenna Bly', clause: 'T2', inWriting: true, at: [108, '08:40']});
      // m-3: on the delegated day either the principal or the named delegate directs the practice.
      out.reqWenna108 = hvRequest({id: 'R7', client: 'fennerby', from: 'Wenna Pollard', clause: 'T2', inWriting: true, at: [108, '10:00']});
      out.reqRowena108 = hvRequest({id: 'R8', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [108, '10:00']});
      out.directors108 = hvDirectors('fennerby', 108); out.directors107 = hvDirectors('fennerby', 107);
      out.weeks = [hvWeek(105) !== hvWeek(106), hvWeek(106) === hvWeek(112), hvWeek(112) !== hvWeek(113)];
      out.ans1 = hvAnswer('R1', [108, '15:10'], 'fennerby').met; out.ans1late = (hvRequest({id: 'R4', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [106, '15:10']}), hvAnswer('R4', [108, '15:11'], 'fennerby').met);
      out.dayNames = [92, 94, 100, 102, 106, 107, 108, 109, 110, 65, 88, 90, 137, 155].map(d => d + ' ' + hvDayName(d)).join(', ');
      // ---- The letter, graded as sent ----
      const P = over => Object.assign(Object.fromEntries(HV_LETTER_ROWS.map(r => [r.id, r.req ? hvLetterGood(r) : 0])), over || {});
      const weakOf = id => { const r = HV_LETTER_ROWS.find(x => x.id === id); return r.variants.findIndex(v => !v.good) + 1; };
      const goodOf = id => hvLetterGood(HV_LETTER_ROWS.find(x => x.id === id));
      out.dull = hvLetterGrade(P());
      out.padded = hvLetterGrade(P({R: goodOf('R'), E: goodOf('E'), A: goodOf('A')}));
      out.omitPad = hvLetterGrade(P({T2: 0, R: goodOf('R'), E: goodOf('E'), A: goodOf('A')}));
      out.omit = hvLetterGrade(P({T2: 0}));
      out.weakOpt = hvLetterGrade(P({E: weakOf('E')}));
      out.weakReq = hvLetterGrade(P({B: weakOf('B'), R: goodOf('R'), E: goodOf('E')}));
      out.empty = hvLetterGrade(Object.fromEntries(HV_LETTER_ROWS.map(r => [r.id, 0])));
      out.signed = hvLetterSigned(P({B: weakOf('B'), T2: 0, R: goodOf('R'), E: weakOf('E')}));
      out.letterRows = HV_LETTER_ROWS.map(x => ({id: x.id, req: !!x.req, good: hvLetterGood(x), labels: x.variants.map(v => v.label)}));
      out.rowsReq = HV_LETTER_ROWS.filter(r => r.req).map(r => r.id).join(); out.rowsOpt = HV_LETTER_ROWS.filter(r => !r.req).map(r => r.id).join();
      out.oneSound = HV_LETTER_ROWS.every(r => r.variants.filter(v => v.good).length === 1 && r.variants.every(v => v.good ? v.grade === 'sound' : ['misplaced', 'vague', 'overreaching'].includes(v.grade)));
      // M-1: every right answer about more hours names the council (the body that set the cap); none lets the administrator approve them.
      const H = HV_LETTER_ROWS.find(r => r.id === 'H');
      out.hoursRule = {H: H.variants[hvLetterGood(H) - 1].label, Hadmin: H.variants.find(v => /administrator’s written approval/.test(v.label)), ask: HV_HOURS_ASK.resp.find(x => x.good).label,
        dojo: HV_DOJO[2].opts[HV_DOJO[2].good], round3: HV_COUNCIL_SPECS()[2].resp.find(x => x.good).label, over: HV_OVER.find(x => x.good).label,
        terms: HV_TERMS[1].resp.find(x => x.good).label, adminWrong: [HV_HOURS_ASK.resp, HV_DOJO[2].opts.map((o, i) => ({label: o, good: i === HV_DOJO[2].good})), HV_OVER].map(L => L.filter(x => /administrator|acting administrator/.test(x.label)).every(x => !x.good))};
      // ---- The evidence store's walls (fix pass, M-8) ----
      out.build = (() => { try { return Object.keys(HV_DRILLS.fennerby).every(k => !!hvDrillBuild(k, 'fennerby')); } catch (e) { return e.message; } })();
      HV_CLIENTS.coop = {id: 'coop', name: 'The co-op (test)', owner: 'Test Owner', body: 'the co-op board', capBy: 'the co-op board', bought: 4, effective: [106, '09:00'], people: ['Test Owner'], callers: ['Test Owner']};
      HV_STORES.coop = {client: 'coop', records: {MTR: {name: 'a meter log', at: [107, '08:00']}}};
      const try_ = f => { try { f(); return 'built'; } catch (e) { return e.message; } };
      HV_DRILLS.coop = {access: {id: 'access', client: 'coop', at: [107, '09:00'], title: 'co-op access', sources: [{id: 'a', rec: 'MTR', qs: []}, {id: 'b', person: 'Test Owner', qs: []}], verdicts: [], reasons: [], alts: []}};
      out.coopBuild = try_(() => hvDrillBuild('access', 'coop'));
      HV_DRILLS.coop.leak = {id: 'leak', client: 'coop', at: [107, '09:00'], sources: [{id: 'a', rec: 'MTR', qs: []}, {id: 'b', rec: 'ACC', qs: []}]};
      out.wall = try_(() => hvDrillBuild('leak', 'coop'));
      HV_DRILLS.coop.memory = {id: 'memory', client: 'coop', at: [107, '09:00'], sources: [{id: 'm', name: 'What you remember from Fennerby', qs: []}]};
      out.wallMemory = try_(() => hvDrillBuild('memory', 'coop'));
      HV_DRILLS.coop.person = {id: 'person', client: 'coop', at: [107, '09:00'], sources: [{id: 'p', person: 'Neve Callard', name: 'Neve’s memory', qs: []}]};
      out.wallPerson = try_(() => hvDrillBuild('person', 'coop'));
      out.wrongClient = try_(() => { HV_DRILLS.coop.stolen = HV_DRILLS.fennerby.access; hvDrillBuild('stolen', 'coop'); });
      delete HV_DRILLS.coop.leak; delete HV_DRILLS.coop.memory; delete HV_DRILLS.coop.person; delete HV_DRILLS.coop.stolen;
      // The stub second client plays the same drill and route names as Fennerby: nothing leaks, nothing is dropped.
      G = newState(1); started = true; hvState(); G.f.hvSummary = true;
      hvC('fennerby').drills.access = {score: 80, client: 'fennerby', read: 'fennerby', wrote: 'fennerby'}; hvC('fennerby').needs = {met: 1, total: 1};
      hvC('coop').drills.access = {score: 20, client: 'coop', read: 'coop', wrote: 'coop'}; hvC('coop').needs = {met: 0, total: 1};
      hvRoute('fennerby', 'disable', true); hvRoute('coop', 'disable', false); hvRoute('coop', 'restore', true); hvRoute('fennerby', 'disable', false);
      out.stub = {fScore: G.hv.c.fennerby.drills.access.score, cScore: G.hv.c.coop.drills.access.score, fRoutes: G.hv.c.fennerby.routes.map(x => x.key + ':' + x.first).join(), cRoutes: G.hv.c.coop.routes.map(x => x.key + ':' + x.first).join(),
        fSigned: hvSignedPct('fennerby'), cSigned: hvSignedPct('coop'), fNeeds: G.hv.c.fennerby.needs.met + '/' + G.hv.c.fennerby.needs.total, cNeeds: G.hv.c.coop.needs.met + '/' + G.hv.c.coop.needs.total, audit: hvAuditNow()};
      G.hv.c.coop.drills.access.read = 'fennerby';
      out.auditRead = hvAuditNow().filter(x => /wall: drill coop:access read fennerby’s store/.test(x)).length; G.hv.c.coop.drills.access.read = 'coop';
      G.hv.c.fennerby.drills.walltest = {client: 'coop', read: 'coop', wrote: 'fennerby'};
      out.auditWrote = hvAuditNow().filter(x => /wall: drill walltest recorded under fennerby is not fennerby’s/.test(x)).length; delete G.hv.c.fennerby.drills.walltest;
      // A drill set under one client that is really another's (its own client field says so) is caught too.
      HV_DRILLS.coop.stolen = HV_DRILLS.fennerby.access; G.hv.c.coop.drills.stolen = {client: 'fennerby', read: 'coop', wrote: 'coop'};
      out.auditStolen = hvAuditNow().filter(x => /wall: drill stolen recorded under coop is not coop’s/.test(x)).length; delete G.hv.c.coop.drills.stolen; delete HV_DRILLS.coop.stolen;
      // Moving a fact between clients: both owners' written consent; a personal record never.
      out.movePersonal = hvMove({rec: 'PRM', from: 'fennerby', to: 'coop', consents: {'Rowena Arkwell': 'written', 'Test Owner': 'written'}, at: [108, '10:00']});
      out.moveOne = hvMove({rec: 'ACC', from: 'fennerby', to: 'coop', consents: {'Rowena Arkwell': 'written'}, at: [108, '10:00']});
      out.movePhone = hvMove({rec: 'ACC', from: 'fennerby', to: 'coop', consents: {'Rowena Arkwell': 'written', 'Test Owner': 'by phone'}, at: [108, '10:00']});
      out.moveOk = hvMove({rec: 'ACC', from: 'fennerby', to: 'coop', consents: {'Rowena Arkwell': 'written', 'Test Owner': 'written'}, at: [108, '10:00']});
      out.auditMoveOk = hvAuditNow().filter(x => /moved/.test(x)).length;
      G.hv.moves.push({rec: 'PRM', from: 'fennerby', to: 'coop', consents: {'Rowena Arkwell': 'written', 'Test Owner': 'written'}, at: [108, '11:00']});
      out.auditMovePersonal = hvAuditNow().filter(x => /PRM moved from fennerby to coop: a personal record/.test(x)).length;
      delete HV_DRILLS.coop; delete HV_STORES.coop; delete HV_CLIENTS.coop;
      const keepAt = HV_STORES.fennerby.records.ACC.at; HV_STORES.fennerby.records.ACC.at = [107, '11:00'];
      out.late = try_(() => hvDrillBuild('access', 'fennerby'));
      HV_STORES.fennerby.records.ACC.at = keepAt;
      out.needs = ['access', 'restore', 'directs'].map(k => HV_DRILLS.fennerby[k]).map(D => { const g = D.verdicts.find(v => v.good); const n = [].concat(g.needs || []);
        return {id: D.id, n: n.length, keys: n.every(id => { const s = D.sources.find(x => x.id === id); return s && s.rec && HV_STORES[D.client].records[s.rec] && s.qs.some(q => q.key); }), traps: D.sources.filter(s => s.qs.every(q => q.kind === 'trap')).length}; });
      // ---- DFIR (fix pass, M-3, M-4) ----
      const A = HV_DRILLS.fennerby.access;
      out.dfir = {sigNeeded: [].concat(A.verdicts.find(v => v.good).needs).includes('sig'), sigKey: A.sources.find(s => s.id === 'sig').qs.some(q => q.key && q.res.some(l => /tm-backup/.test(l))),
        sigAt: HV_STORES.fennerby.records.SIG.at.join(), council: HV_COUNCIL_SPECS().flatMap(s => s.resp.map(x => ({label: x.label, good: !!x.good}))),
        rotate: A.response.some(l => /password changed now/.test(l)), tenant: A.response.some(l => /whose remote-support tool/.test(l)), f1: HV_REG_LINES[0].what,
        deletion: A.response.some(l => /list of every credential and copy it held/.test(l)) && !A.response.some(l => /its word/.test(l)),
        ruledOut: A.alts.filter(a => a.good).map(a => a.why)};
      // ---- Decisions and the invariant's other failures ----
      G = newState(1); started = true; hvState(); G.f.hvSummary = true;
      hvDecide({id: 'x', client: 'fennerby', what: 'test', decider: 'the practice', signedBy: 'the practice', at: [106, '15:00']});
      out.auditPractice = hvAuditNow().filter(x => /decided or signed by the practice/.test(x)).length;
      G.hv.decisions = []; hvDecide({id: 'y', client: 'fennerby', what: 'test', decider: 'Rowena Arkwell', signedBy: 'Morwenna Bly', at: [106, '15:00']});
      out.auditBlySigns = hvAuditNow().filter(x => /not one of Fennerby’s deciders/.test(x)).length;
      G.hv.decisions = []; G.f.hvSummary = false; hvDecide({id: 'z', client: 'fennerby', what: 'test', decider: 'Fennerby’s town council', signedBy: 'Hilde Brennock', at: [109, '18:40']});
      out.auditFuture = hvAuditNow().filter(x => /decision z: recorded at Day 109 18:40, after now/.test(x)).length; G.f.hvSummary = true;
      G.hv.decisions = []; hvC('fennerby').appetite = {approvedBy: 'the Compact Board'};
      out.auditCompact = hvAuditNow().filter(x => /appetite: fennerby’s approved by the Compact Board/.test(x)).length;
      hvC('fennerby').appetite = null; G.f.hvRegister = true; hvC('fennerby').register = {owners: {F1: 'Thackmoor IT', F2: 'Rowena Arkwell', F3: 'Hugh Tremlett', F4: 'Wenna Pollard', F5: 'Rowena Arkwell'}, review: {F1: 137, F2: 137, F3: 137, F4: 137, F5: 137}};
      out.auditOwner = hvAuditNow().filter(x => /register: F1/.test(x)).length;
      hvC('fennerby').register.owners.F1 = 'Neve Callard';
      out.auditNeve = hvAuditNow().filter(x => /register: F1/.test(x)).length;
      hvC('fennerby').register.owners.F1 = 'Rowena Arkwell'; out.auditClean = hvAuditNow();
      // ---- Outcome timing (fix pass, M-6): at every step, walk to every person who can be met (doors locked or not) and
      // check each line by its own words (HV_SIGNS) as well as its tags ----
      const bad = [], nows = [], reach = [];
      // Slice 2 fix pass (M-8): the walk runs every path the played tests take: the recommended (the requirement now, the
      // ask path, Rowena's consent), the poor (the requirement held, a breach of Fennerby's confidence, her refusal, the call
      // back at 08:00), and the decline path. The state each path leaves (the requirement's time, breaches, consents, the
      // conflict's route, the move) is set at the step it happens, so every line is read as that path would speak it.
      // Slice 3: each path carries its week-3 state too: the note to Ottilie (told early, two breaches, a short answer that
      // meets the clause, or silence), Audra's request (routed to Edda, or taken at her word and Edda told at 15:00).
      const PATHS = {rec: {when: 'now', route: 'ask', breach: false, note: 'tell', audra: 'edda'}, poor: {when: 'later', route: 'ask', breach: true, note: 'over', audra: 'today'},
        decline: {when: 'now', route: 'decline', breach: false, note: 'thin', audra: 'edda'}, silent: {when: 'now', route: 'decline', breach: false, note: 'silent', audra: 'today'}};
      const pathState = (P, k) => {
        if (k === 'hvDay107') hvC('fennerby').delegation = {client: 'fennerby', day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10']};
        if (!P) return;
        if (k === 'cpReq2Sent') hvC('fennerby').req2 = {when: P.when, sentAt: P.when === 'now' ? [113, '17:00'] : [117, '09:00']};
        if (k === 'cpConflict') {
          if (P.breach) { G.hv.breaches.push({id: 'B1', client: 'fennerby', to: 'tarnwick', at: [114, '14:30'], names: ['Fennerby'], facts: []}); }
          hvC('tarnwick').conflict = P.route === 'decline' ? {route: 'decline', declinedAt: [114, '14:30']} : {route: 'ask'};
          if (P.route === 'ask') { hvConsentOpen('CQ', 'test', ['tarnwick', 'fennerby']); hvConsentGive('CQ', 'tarnwick', [114, '14:40'], true); }
        }
        if (k === 'cpDrillC' && P.route === 'ask') {
          if (P.breach) { hvConsentRefuse('CQ', 'fennerby', [115, '09:30']); hvC('tarnwick').conflict = {route: 'refused', declinedAt: [115, '09:45']}; }
          else { hvConsentGive('CQ', 'fennerby', [115, '09:30'], true); G.hv.moves.push({rec: 'ACC', fact: 'uses Quaywick Remote', from: 'fennerby', to: 'tarnwick', at: [115, '09:45']}); hvC('tarnwick').conflict = {route: 'cleared'}; }
        }
        // Slice 3: the triage's state, set at the step it happens, as compact-story.js sets it on each path.
        const cc = () => hvC('tarnwick'), cp = () => hvC('compact');
        if (k === 'pxTriage') {
          cc().reqC5 = P.note === 'tell' || P.note === 'over' ? {first: P.note, noteAt: [157, '08:55'], replyAt: [157, '09:20']} : P.note === 'thin' ? {first: 'thin', thin: true, sentAt: [157, '09:55']} : {first: 'silent', silent: true};
          cp().audra = {first: P.audra, route: P.audra, at: [157, '09:00']};
          if (P.note === 'over') G.hv.breaches.push({id: 'B9', client: 'fennerby', to: 'tarnwick', at: [157, '08:55'], names: [], facts: ['CALL157']}, {id: 'B10', client: 'brindlecote', to: 'tarnwick', at: [157, '08:55'], names: [], facts: ['RESB']});
        }
        if (k === 'pxIncident') hvC('fennerby').deferred = {tabletop: true};
        if (k === 'pxReqC5') { if (P.audra === 'edda') cp().audra.decidedAt = [157, '10:45']; if (P.note !== 'thin') cc().reqC5.sentAt = [157, '12:00']; }
        if (k === 'pxReading') { if (P.audra === 'today') { cp().audra.decidedAt = [157, '15:10']; cp().reading = {late: true}; } else cp().reading = {first: 'read', sentAt: [157, '15:00']}; }
        if (k === 'pxThursday' && P.audra === 'today') cp().reading.sentAt = [158, '16:00'];
      };
      const walk = (P, tag) => {
      G = newState(1); started = true; hvState();
      for (const [k] of HV_STEPS) {
        if (k !== 'start') G.f[k] = true;
        pathState(P, k);
        const now = hvNow(); if (!P) nows.push(hvMin(now));
        const maps = new Set(['hvpractice']), q = ['hvpractice'];
        while (q.length) { const m = q.shift(); for (const d of Object.values(MAPS[m].doors || {})) if (d.to && !d.locked && !maps.has(d.to)) { maps.add(d.to); q.push(d.to); } }
        if (!P) reach.push(k + ':' + [...maps].sort().join('+'));
        // Every person present at that step is checked, whether the player can reach the map yet or not (a line behind a
        // locked door must know nothing early either).
        for (const n of NPCS) {
          if (n.cond && !n.cond(G)) continue;
          const [t, kn] = hvIdle(n.id);
          if (!t) bad.push(k + ' ' + n.id + ' says nothing');
          for (const o of new Set(kn.concat(hvSigns(t)))) { if (!hvKnown(o, now)) bad.push(tag + ' ' + k + ' ' + n.id + ' knows ' + o + ': ' + t); else if (hvWeekdayOf(o, t) && hvWeek(hvOutcomeAt(o)[0]) !== hvWeek(now[0])) bad.push(tag + ' ' + k + ' ' + n.id + ' says a weekday from another week: ' + t); }
          // Slice 2 fix pass (M-8): in week 2 no Fennerby person reports the restores done, logged or "by Friday" (slice 3: the
          // restore log of Day 136 is in Monday's post, so from Day 155 they may).
          if (now[0] >= 113 && now[0] < 155 && HV_CLIENTS.fennerby.people.includes(n.name) && /(restore|FIN-01|PRM-01)/.test(t) && /\b(by Friday|logged|restored)\b/.test(t)) bad.push(tag + ' ' + k + ' ' + n.id + ' reports the restores: ' + t);
          if (now[0] >= 113) out.week2Lines = (out.week2Lines || []).concat([tag + ':' + k + ':' + n.id + ':' + t]);
          if (now[0] >= 155 && P) out.week3Lines = (out.week3Lines || []).concat([tag + ':' + k + ':' + n.id + ':' + t]);
          // Slice 2: the walls, at every step: no client's person speaks another client's names.
          const own = Object.keys(HV_CLIENTS).find(id => HV_CLIENTS[id].people.includes(n.name));
          if (own) for (const id in HV_CLIENTS) if (id !== own && (hvNamesIn(t, id).length || hvFactsIn(t, id).filter(x => !hvMoveCovers(id, own, [x], [])).length)) bad.push(tag + ' ' + k + ' ' + n.id + ' speaks ' + id + '’s name or fact: ' + t);
        }
      }
      };
      walk(null, 'flags'); walk(PATHS.rec, 'rec'); walk(PATHS.poor, 'poor'); walk(PATHS.decline, 'decline'); walk(PATHS.silent, 'silent');
      out.timing = bad; out.reach = reach; out.monotonic = nows.every((m, i) => !i || m >= nows[i - 1]);
      // The classes the check must catch, each re-created (M-8): Rowena's held-path line, Neve's week-1 line in week 2, a
      // decision that names what is found after it, and a record that does.
      G = newState(1); started = true; hvState(); hvC('fennerby').req2 = {when: 'later', sentAt: [117, '09:00']};
      G.hv.said = [{who: 'Rowena Arkwell', at: [114, '10:00'], knows: [], text: 'Your requirement draft is with me. I decide it by Day 120, as I said.'},
        {who: 'Neve Callard', at: [114, '10:00'], knows: [], text: 'FIN-01 and PRM-01 restored by Friday, logged. Then every server, every month.'}];
      G.hv.decisions = [{id: 'gateway-off', client: 'tarnwick', what: 'VG-01 off between approved windows; maint2 disabled', decider: 'Dunstan Elcombe', signedBy: 'Dunstan Elcombe', interim: 'G-1', plant: true, at: [113, '09:40'], outcome: ['gatewayOff']}];
      G.f.cpSummary = true;
      out.classes = hvAuditNow().filter(x => /before its time|out of its week|found later/.test(x));
      HV_STORES.tarnwick.records.CHGX = {name: 'Emrys’s change record: maint2 disabled', at: [114, '11:00']};
      out.classRecord = hvAuditNow().filter(x => /record CHGX .* names maint2, found later/.test(x)).length; delete HV_STORES.tarnwick.records.CHGX;
      G.hv.said.push({who: 'Wenna Pollard', at: [109, '09:00'], knows: ['approved']});
      out.auditEarly = hvAuditNow().filter(x => /line before its time: Wenna Pollard knew approved/.test(x)).length;
      // An untagged line whose words know an outcome is caught too (the class of M-6).
      G.hv.said = [{who: 'Rowena Arkwell', at: [106, '08:30'], knows: [], text: 'Rowena Arkwell, administrator. You’ll want my letter signed before anything else.'},
        {who: 'Hilde Brennock', at: [106, '08:30'], knows: [], text: 'Thursday at 18:00. Bring the statement: the council decides it.'},
        {who: 'Neve Callard', at: [107, '11:41'], knows: [], text: 'tm-backup’s password changed, and the job with it.'}];
      out.auditWords = hvAuditNow().filter(x => /line before its time/.test(x));
      G.hv.said = [{who: 'Wenna Pollard', at: [109, '18:30'], knows: ['approved']}, {who: 'Wenna Pollard', at: [107, '12:00'], knows: ['delegation']}, {who: 'Wenna Pollard', at: [109, '18:40'], knows: ['approved']}, {who: 'Wenna Pollard', at: [107, '17:10'], knows: ['delegation']}];
      out.auditEdges = hvAuditNow().filter(x => /line before its time/.test(x));
      // The east door (M-6): locked before the call and before the signing, open after.
      G = newState(1); const door = () => MAPS.hvpractice.doors['15,4'].locked;
      out.door = [door()]; G.f.hvCall = true; out.door.push(door()); G.f.hvSigned = true; out.door.push(door());
      // A save from before the fix pass (Fennerby's parts at the top) is moved under its client.
      G = newState(1); G.hv = {letter: {grade: {complete: 86}}, routes: [{key: 'disable', first: true}], drills: {access: {score: 70, client: 'fennerby'}}, needs: {met: 1, total: 1}, ledger: {entries: [], approvals: [], requests: []}};
      hvState(); out.migrated = {letter: G.hv.c.fennerby.letter.grade.complete, routes: G.hv.c.fennerby.routes.map(x => x.client + ':' + x.key).join(), read: G.hv.c.fennerby.drills.access.read, top: ['letter', 'routes', 'drills', 'needs'].filter(k => k in G.hv)};
      return out;
    });
    check('ledger: before the letter’s signature a client’s work is refused (the practice’s own time); the practice’s own time logs; town work refused on the practice’s time (no hiding); no borrowing either way between two clients (a second client added for the test)',
      !r.pre.ok && /before the engagement’s signature/.test(r.pre.reason) && r.prac.ok && !r.hide.ok && /not the practice’s own time/.test(r.hide.reason) && !r.borrow.ok && /no borrowing/.test(r.borrow.reason) && !r.borrow2.ok && /no borrowing/.test(r.borrow2.reason) && r.coopLeft === 4 && r.coopUsed === 0, r);
    check('ledger: the week’s committed work (7.5 h of the 8) and what it can spare (0.5 h); the plan logged leaves 6.5 committed; a trap query (0.25 h) counts as hours on queries that decided nothing and takes from the spare',
      r.committed0 === 7.5 && r.spare0 === 0.5 && r.committed1 === 6.5 && r.spare1 === 0.5 && r.waste === 0.25 && r.spare2 === 0.25, r);
    check('ledger (M-1): 8 hours log and the ninth half-hour is refused; hours over the cap are approved only by the body that set it, Fennerby’s council, in writing: not the administrator (Tuesday or Wednesday), not Wenna acting under the delegation, not a councillor, not the practice, not the council by phone; the approved half-hour then logs, nothing past it',
      r.fill.every(Boolean) && !r.over.ok && r.over.reason === 'over' && !r.apBly.ok && !r.apRowena.ok && /only Fennerby’s town council can approve more/.test(r.apRowena.reason) && !r.apWenna108.ok && !r.apRowena108.ok && !r.apPractice.ok && !r.apCouncilPhone.ok && /not in writing/.test(r.apCouncilPhone.reason) && r.apCouncil.ok && r.afterAp.ok && !r.over2.ok && r.used === 8.5, r);
    check('ledger: the invariant is clean on the rules kept, and catches a client’s work on another client’s hours, a week over without the council’s approval, and (M-1) every overage approved by anyone but the body that set the cap: the administrator, Wenna, a councillor, the practice, the mayor alone, or the council not in writing (re-created)',
      !r.audit0.length && r.auditBorrow === 1 && r.auditOver === 1 && r.auditApprovers.every(n => n === 1) && r.auditNotWriting === 1, r);
    check('ledger: the practice’s own week is limited too (40 h; each client’s bought hours, and any approved over them, committed: Fennerby 8 + 1, the test client 4; admin counted); 40 more hours of admin refused', r.pw.cap === 40 && r.pw.bought === 13 && r.pw.admin === 2 && r.pw.free === 25 && !r.pracOver.ok, r.pw);
    check('response clocks: each from its trigger (T2 two working days, Friday to Tuesday over the weekend; T1 two hours, past midnight); (M-7) an incident call from any caller the letter names starts T1 (Neve at Day 107 23:30, due Day 108 01:30, Rowena told; Hugh at 02:00 on Wednesday, Wenna told), a councillor’s does not; a request not in writing, or from a councillor, starts no clock and is passed to whoever directs that day; (m-3) on Wednesday both Rowena and Wenna direct the practice, on Tuesday only Rowena; weeks Monday to Sunday; met on time, late a minute after',
      r.dueT2.join() === '108,15:10' && r.dueT2Fri.join() === '114,16:00' && r.dueT1.join() === '108,01:30' && r.req1.clock && r.req1.due.join() === '108,15:10' && !r.reqPhone.clock &&
      r.t1Neve.clock && r.t1Neve.due.join() === '108,01:30' && r.t1Neve.told === 'Rowena Arkwell' && !r.t1Bly.clock && r.t1Bly.passedTo === 'Rowena Arkwell' && r.t1Hugh108.clock && r.t1Hugh108.told === 'Wenna Pollard' &&
      !r.reqWenna107.clock && !r.reqBly.clock && r.reqBly.passedTo === 'Wenna Pollard' && !r.reqBlyT2.clock && r.reqBlyT2.passedTo === 'Wenna Pollard' && r.reqWenna108.clock && r.reqRowena108.clock &&
      r.directors108.join() === 'Rowena Arkwell,Wenna Pollard' && r.directors107.join() === 'Rowena Arkwell' && r.weeks.every(Boolean) && r.ans1 === true && r.ans1late === false, r);
    check('weekdays (m-11, N-7): Day 92 Monday, 94 Wednesday, 100 Tuesday, 102 Thursday, 106 to 110 Monday to Friday, 65 Tuesday (the last restore and the report), 88 Thursday, 90 Saturday, 137 Thursday, 155 Monday',
      r.dayNames === '92 Monday, 94 Wednesday, 100 Tuesday, 102 Thursday, 106 Monday, 107 Tuesday, 108 Wednesday, 109 Thursday, 110 Friday, 65 Tuesday, 88 Thursday, 90 Saturday, 137 Thursday, 155 Monday', r.dayNames);
    check('letter grading as sent: the required rows are D, B, H, T1, T2, X and C, the optional R, E and A (m-10), each row one sound wording and weak ones in the three classes; the dull letter scores 100 and so does it padded; one required row left out scores 71 with or without every optional row sound (optional credit never cancels a penalty); a weak optional line 93; a weak required line 79 even with optional rows sound; the empty letter 0',
      r.rowsReq === 'D,B,H,T1,T2,X,C' && r.rowsOpt === 'R,E,A' && r.oneSound && r.dull.score === 100 && r.dull.complete === 100 && r.padded.score === 100 && r.omit.score === 71 && r.omitPad.score === 71 && r.omitPad.complete === 86 && r.weakOpt.score === 93 && r.weakOpt.complete === 100 && r.weakReq.score === 79 && r.weakReq.complete === 86 && r.empty.score === 0 && r.empty.complete === 0, { d: r.dull.score, p: r.padded.score, o: r.omit.score, op: r.omitPad.score, wo: r.weakOpt.score, wr: r.weakReq.score });
    check('the letter as the town signs it: every required row in its sound wording (B and T2 put right at signing), the sound optional row kept, the weak optional row struck, the incident line’s callers named (M-7), signed by Rowena at Day 106 15:00',
      r.signed.corrected.join() === 'B,T2' && r.signed.struck.join() === 'E' && r.signed.rows.length === 8 && r.signed.rows.every(x => { const row = r.letterRows.find(y => y.id === x.id); return row.labels.indexOf(x.text) === row.good - 1 && (row.req || x.id === 'R'); }) &&
      r.signed.callers.join() === 'Rowena Arkwell,Wenna Pollard,Hugh Tremlett,Neve Callard' && r.signed.by === 'Rowena Arkwell' && r.signed.at.join() === '106,15:00', r.signed);
    check('the council’s cap (M-1): the letter’s sound H names the council and its resolution, and “the administrator’s written approval” is a weak (misplaced) H; the right answers to the practice’s terms, Wenna’s ask, dojo 3, the council’s round 3 and the over-hours screen leave more hours to whoever set them (the council); no answer letting the administrator or the acting administrator approve them is right',
      /the council’s cap, any over it by its resolution/.test(r.hoursRule.H) && r.hoursRule.Hadmin && !/administrator/.test(r.hoursRule.H) && /council’s call/.test(r.hoursRule.ask) && /whoever set the 8/.test(r.hoursRule.dojo) && /this council’s to set/.test(r.hoursRule.round3) && /only its council/.test(r.hoursRule.over) && /whoever set that client’s hours/.test(r.hoursRule.terms) && r.hoursRule.adminWrong.every(Boolean), r.hoursRule);
    check('the evidence store’s walls (M-8): every Fennerby drill builds from its store; a stub second client’s drill builds from its own store and its own person; refused: a record from another client’s store, a source with no record and no person of the client’s (“what you remember from Fennerby”), another client’s person, a drill built for the wrong client, a record dated after the drill',
      r.build === true && r.coopBuild === 'built' && /wall: record ACC is not in coop’s store/.test(r.wall) && /wall: source m is neither a record in coop’s store nor one of coop’s people/.test(r.wallMemory) && /wall: source p is neither/.test(r.wallPerson) && /wall: drill stolen is fennerby’s, not coop’s/.test(r.wrongClient) && /dated after the drill/.test(r.late), r);
    check('per-client state (M-8): a stub second client with the same drill and route names as Fennerby: its drill result, routes, needs and signed % stay its own, Fennerby’s are untouched, no routing is dropped (coop disable and restore kept beside Fennerby’s disable), the invariant clean; a drill result that read another client’s store, or one recorded under the wrong client, is caught',
      r.stub.fScore === 80 && r.stub.cScore === 20 && r.stub.fRoutes === 'disable:true' && r.stub.cRoutes === 'disable:false,restore:true' && r.stub.fSigned === 100 && r.stub.cSigned === 50 && r.stub.fNeeds === '1/1' && r.stub.cNeeds === '0/1' && !r.stub.audit.length && r.auditRead === 1 && r.auditWrote === 1 && r.auditStolen === 1, r.stub);
    check('moving a fact between clients (M-8): refused for a personal record (PRM-01’s residents’ records) even with both consents, refused with one owner’s consent or one by phone, allowed with both owners’ written consent; the invariant catches a personal record moved',
      !r.movePersonal.ok && /personal records never move/.test(r.movePersonal.reason) && !r.moveOne.ok && /Test Owner/.test(r.moveOne.reason) && !r.movePhone.ok && r.moveOk.ok && r.auditMoveOk === 0 && r.auditMovePersonal === 1, r);
    check('drills: three, each right verdict with `needs` on at least two sources (drill 1 three: the account lists, the exit clause and the sign-in records), each a key query on a record in Fennerby’s store, and at least one trap each', r.needs.length === 3 && r.needs.every(x => x.n >= 2 && x.keys && x.traps >= 1) && r.needs[0].n === 3, r.needs);
    check('DFIR (M-3, M-4): the sign-in records (SIG, exported 10:00) are a key source drill 1 needs, and show tm-backup’s nightly sign-ins; every council answer that says no one signed in names tm-backup’s nightly job, and the right one does; the alternatives say “not seen in the sign-in records”, not “ruled out”; the response changes tm-backup’s password now, asks for a list of every credential and copy held and its deletion under §9 (not “its word”), and asks whose remote-support tool it is; F1 carries that question',
      r.dfir.sigNeeded && r.dfir.sigKey && r.dfir.sigAt === '107,10:00' && r.dfir.council.filter(x => /no sign-in|none (since|after)|nobody (signed|used)|not signed in/i.test(x.label)).every(x => /tm-backup/.test(x.label)) && r.dfir.council.some(x => x.good && /tm-backup’s nightly job/.test(x.label)) &&
      r.dfir.ruledOut.every(w => !/^Ruled out/.test(w)) && r.dfir.rotate && r.dfir.deletion && r.dfir.tenant && /whose remote-support tool it is, not yet known/.test(r.dfir.f1), r.dfir);
    check('decisions: the invariant catches a decision decided or signed by the practice, one recorded before its time, one signed by a councillor, the appetite approved by the Compact Board, a register line owned by the departed contractor or by Neve (who makes the changes), and is clean when each line has its owner (all re-created)',
      r.auditPractice === 1 && r.auditFuture === 1 && r.auditBlySigns === 1 && r.auditCompact === 1 && r.auditOwner === 1 && r.auditNeve === 1 && !r.auditClean.length, r);
    check('outcome timing (M-6; slice 2: every step of both slices, and no client’s person speaking another client’s names): at every step the narrative clock only moves forward; walking to every person who can be met at that step (Fennerby reachable only once the letter is signed), no line knows an outcome before its time, by its tags or by its own words; a line re-created early is caught by its tag, and untagged lines whose words know the engagement, the statement or tm-backup’s new password early are caught by their words; the edges (18:30 and noon on Tuesday caught, the outcome’s own time not)',
      r.monotonic && !r.timing.length && r.reach[0] === 'start:hvpractice' && r.reach[3] === 'hvLetterSent:hvpractice' && r.reach[4] === 'hvSigned:hvcouncil+hvpractice+hvtown' && r.auditEarly === 1 &&
      r.auditWords.length === 3 && /Rowena Arkwell knew call1/.test(r.auditWords.join()) && /Hilde Brennock knew statementAsked/.test(r.auditWords.join()) && /Neve Callard knew rotated/.test(r.auditWords.join()) &&
      r.auditEdges.length === 2 && /knew approved at Day 109 18:30/.test(r.auditEdges.join()) && /knew delegation at Day 107 12:00/.test(r.auditEdges.join()), {timing: r.timing, reach: r.reach, words: r.auditWords, edges: r.auditEdges});
    const w3 = (re, f) => (r.week3Lines || []).filter(l => re.test(l)), w3all = (re, ok) => { const L = w3(re); return L.length > 0 && L.every(ok); };
    const w3c = {c0: w3all(/^silent:pxIncident:grisdale:/, l => /nobody told me why/.test(l)) && w3all(/^silent:px(ReqC5|Reading):grisdale:/, l => /Your reading came/.test(l)), c1: w3all(/^decline:px(ReqC5|Reading):grisdale:/, l => /A short answer came at 09:55/.test(l)), c2: w3all(/^rec:px(ReqC5|Reading):grisdale:/, l => /Your reading came/.test(l)), c3: w3all(/^poor:pxTriage:grisdale:/, l => /13:00, I said, once you gave me a time/.test(l)) && w3all(/^rec:pxTriage:grisdale:/, l => /13:00 is fine, I said/.test(l)), c4: w3all(/^(poor|silent):px(Triage|Incident|ReqC5):finch:/, l => /Thanks for taking it on/.test(l)), c5: w3all(/^(poor|silent):px(Reading|DojoDone):finch:/, l => /it goes to the town through her/.test(l)), c6: w3all(/^(rec|decline):pxTriage:finch:/, l => /I’ve asked Edda/.test(l)), c7: w3all(/^(rec|decline):px(ReqC5|Reading):finch:/, l => /Edda’s decided: Friday/.test(l)), c8: w3all(/^(rec|decline):px(Reading|DojoDone):thornquist:/, l => /Your reading of the registers is with me/.test(l)), c9: w3all(/^(poor|silent):px(Reading|DojoDone|Day157):thornquist:/, l => /My reading comes tomorrow by 16:00, as you offered/.test(l)), c10: w3all(/^(poor|silent):pxThursday:thornquist:/, l => /Your reading of the registers is with me/.test(l)), c11: w3all(/^\w+:pxTriage:(arkwell|arkwellc):/, l => /Export first, then the rule comes off/.test(l)), c12: w3all(/^\w+:pxTriage:callard:/, l => /Exporting Hugh’s mailbox first/.test(l)), c13: w3all(/^\w+:pxIncident:callard:/, l => /off for every mailbox since 10:40/.test(l)), c14: w3all(/^\w+:pxIncident:(arkwell|arkwellc):/, l => /password-only sign-in off for every mailbox/.test(l)), c15: w3all(/^\w+:px(Thursday|Summary):pollard:/, l => /sat on Thursday/.test(l)) && w3all(/^\w+:px(Triage|Incident):pollard:/, l => /sits on Thursday/.test(l))};
    check('outcome timing (slice 3): the walk covers the week of Day 155 on four paths (Ottilie told early; told with two other clients’ facts; given a short answer; told nothing; Audra routed to Edda, or taken at her word), and every line speaks its own path: Ottilie hears nothing on the silent path until the reading comes at 12:00 (“nobody told me why” after 10:05), a short answer on the thin path, the reading on the others; Audra thanks the practice for taking it on until Edda stops it at 15:10 on the today path, and reports Edda’s Friday decision only after 10:30 on the routed one; Edda says her reading is with her only once it is',
      Object.values(w3c).every(Boolean), {failed: Object.keys(w3c).filter(k => !w3c[k]), lines: (r.week3Lines || []).filter(l => /^\w+:px(Triage|ReqC5|Reading|Thursday):(grisdale|finch|thornquist|callard)/.test(l)).slice(0, 80)});
    check('outcome timing (slice 2 fix pass, M-8): the walk covers the recommended, poor and decline paths, and the check catches each class re-created: Rowena saying the requirement draft is with her on the held path, Neve’s week-1 “restored by Friday, logged” spoken in week 2, a decision naming maint2 before it was found, and a record naming it before it was found; in week 2 no Fennerby person reports the restores; Rowena on the held path waits for the draft, and on the decline path says nothing of any consent',
      r.classes.some(x => /Rowena Arkwell knew req2Sent at Day 114 10:00/.test(x)) && r.classes.some(x => /Neve Callard says “restored by Friday” about restoreDecided/.test(x)) && r.classes.some(x => /decision gateway-off at Day 113 09:40 names maint2, found later/.test(x)) && r.classRecord === 1 &&
      r.week2Lines.filter(l => /^poor:cpDay113:arkwell:/.test(l)).every(l => /waiting on your requirement draft/.test(l)) && r.week2Lines.filter(l => /^poor:cpDay114:arkwell:/.test(l)).every(l => /notice of Day 114/.test(l) && /still waiting/.test(l)) && r.week2Lines.filter(l => /^poor:cpDrillC:arkwell:/.test(l)).every(l => /I said no in writing/.test(l)) &&
      r.week2Lines.filter(l => /^decline:.*:arkwell:/.test(l)).every(l => !/consent|said no/.test(l)) && r.week2Lines.filter(l => /^rec:cpDrillC:arkwell:/.test(l)).every(l => /I consented in writing/.test(l) && /is with me/.test(l)) && r.week2Lines.filter(l => /:callard:/.test(l)).every(l => !/by Friday|logged/.test(l)),
      {classes: r.classes, rec: r.classRecord, w2: (r.week2Lines || []).filter(l => /arkwell|callard/.test(l)).slice(0, 40)});
    check('the east door (M-6): locked before Rowena’s call (“No client to visit yet”) and after it until the letter is signed (“not your client until the letter is signed”), open once it is signed',
      /No client to visit yet/.test(r.door[0]) && /not your client until the letter is signed/.test(r.door[1]) && r.door[2] === undefined, r.door);
    check('a save from before the fix pass (Fennerby’s letter, routes, drills and needs at the top) is moved under Fennerby, its routes and drills marked as Fennerby’s', r.migrated.letter === 86 && r.migrated.routes === 'fennerby:disable' && r.migrated.read === 'fennerby' && !r.migrated.top.length, r.migrated);
  }
  // ======== Slice 2: the walls, consents, two clients' clocks and ledgers, board-only overage, the Town Hall recall ========
  {
    const TH = f => fs.readFileSync(path.resolve(__dirname, '../editions/town-hall', f), 'utf8');
    const r = await U.page.evaluate(() => {
      const out = {}, try_ = f => { try { f(); return 'built'; } catch (e) { return e.message; } };
      const fresh = () => { G = newState(1); started = true; hvState(); };
      // ---- The walls: a leak in each direction, by a note, a client's own line, a drill, a fact, a personal record ----
      fresh();
      const raw = (to, text, facts) => G.hv.sent.push({id: 'S' + (G.hv.sent.length + 1), to: to, at: [114, '14:30'], text: text, facts: facts || []});
      raw('tarnwick', 'Fennerby uses Quaywick too.'); out.leakToCoop = hvAuditNow().filter(x => /wall: S1 to tarnwick carried fennerby’s name \(Fennerby\), not recorded as a breach/.test(x)).length;
      fresh(); raw('fennerby', 'Ottilie Grisdale’s co-op asks about Quaywick.'); out.leakToTown = hvAuditNow().filter(x => /wall: S1 to fennerby carried tarnwick’s name \(Ottilie, Grisdale\)/.test(x)).length;
      fresh(); raw('tarnwick', 'A supplier account was left enabled elsewhere.', [{client: 'fennerby', rec: 'ACC'}]); out.factToCoop = hvAuditNow().filter(x => /carried fennerby’s records \(ACC\)/.test(x)).length;
      fresh(); raw('fennerby', 'On the gateway, see this.', [{client: 'tarnwick', rec: 'VGL'}]); out.factToTown = hvAuditNow().filter(x => /carried tarnwick’s records \(VGL\)/.test(x)).length;
      fresh(); raw('fennerby', 'Members’ accounts attached.', [{client: 'tarnwick', rec: 'MBR'}]); out.personalSent = hvAuditNow().filter(x => /wall: personal record MBR sent to fennerby/.test(x)).length;
      fresh(); G.hv.said.push({who: 'Rowena Arkwell', at: [115, '10:00'], knows: [], text: 'Is that the Tarnwick co-op asking?'}); out.lineTown = hvAuditNow().filter(x => /wall: Rowena Arkwell \(fennerby\) spoke tarnwick’s name: Tarnwick/.test(x)).length;
      fresh(); G.hv.said.push({who: 'Emrys Hollin', at: [115, '10:00'], knows: [], text: 'Thackmoor had one of these, I heard.'}); out.lineCoop = hvAuditNow().filter(x => /wall: Emrys Hollin \(tarnwick\) spoke fennerby’s name: Thackmoor/.test(x)).length;
      // Recorded through hvSend, the same leak is a breach: in the affected client's file, its owner told, the invariant clean.
      fresh(); const s1 = hvSend('tarnwick', 'Fennerby, another client of mine, uses it too.', [114, '14:30'], {facts: [{client: 'fennerby', rec: 'ACC'}]});
      out.sendBreach = {b: G.hv.breaches.map(b => b.client + '>' + b.to + '@' + b.at.join(' ') + ':' + b.told), file: G.hv.c.fennerby.file.map(e => e.type), notice: G.hv.sent.filter(s => s.to === 'fennerby').map(s => s.text), audit: hvAuditNow(), practice: G.hv.ledger.entries.filter(e => e.bucket === 'practice').map(e => e.h),
        // M-7: contained, not only told: the recipient asked the same day to disregard and delete, its confirmation in its own file; BRN in Fennerby's store.
        ask: G.hv.sent.filter(s => s.to === 'tarnwick' && s.what === 'disregard request').map(s => s.text + '@' + s.at.join(' ')), conf: G.hv.c.tarnwick.file.map(e => e.type + '@' + e.at.join(' ') + ':' + e.by), brn: Object.keys(G.hv.c.fennerby.records)};
      const keepSent = G.hv.sent.slice(); G.hv.sent = G.hv.sent.filter(s => s.what !== 'disregard request'); out.noAsk = hvAuditNow().filter(x => /wall: breach B1: tarnwick not asked to disregard and delete it the same day/.test(x)).length; G.hv.sent = keepSent;
      const keepTf = G.hv.c.tarnwick.file.slice(); G.hv.c.tarnwick.file = []; out.noConfirm = hvAuditNow().filter(x => /wall: breach B1: no confirmation from tarnwick that day/.test(x)).length; G.hv.c.tarnwick.file = keepTf;
      G.hv.c.fennerby.records = {}; out.noBrn = hvAuditNow().filter(x => /wall: breach B1: no BRN in fennerby’s store/.test(x)).length;
      // The same day, not the same minute: a notice at 16:00 that day is accepted, one the next morning is not.
      G.hv.c.fennerby.records.BRN1 = {}; G.hv.sent.find(s => /^Notice from the practice/.test(s.text)).at = [114, '16:00']; out.sameDayOk = hvAuditNow().filter(x => /owner not told/.test(x)).length;
      G.hv.sent.find(s => /^Notice from the practice/.test(s.text)).at = [115, '09:00']; out.nextDay = hvAuditNow().filter(x => /wall: breach B1: fennerby’s owner not told the same day/.test(x)).length;
      fresh(); hvSend('tarnwick', 'Fennerby’s council uses it.', [116, '19:30'], {what: 'said to the board, Round 3: other clients'}); out.boardNotice = G.hv.sent.filter(s => /^Notice from the practice/.test(s.text)).map(s => s.text).join() + ' | ' + G.hv.sent.filter(s => s.what === 'disregard request').map(s => s.text).join();
      fresh(); hvSend('tarnwick', 'Fennerby, another client of mine, uses it too.', [114, '14:30'], {facts: [{client: 'fennerby', rec: 'ACC'}]});
      G.hv.c.fennerby.file = []; out.breachNotFiled = hvAuditNow().filter(x => /wall: breach B1 not in fennerby’s file/.test(x)).length;
      fresh(); hvSend('fennerby', 'The Tarnwick co-op asks us to assess Quaywick.', [114, '15:00']); out.sendBreachCoop = G.hv.breaches.map(b => b.client + ':' + b.told).join();
      G.hv.sent = G.hv.sent.filter(s => !/^Notice/.test(s.text)); out.ownerNotTold = hvAuditNow().filter(x => /wall: breach B1: tarnwick’s owner not told/.test(x)).length;
      // A clean note naming only Quaywick (a product both use) to either: no leak.
      fresh(); hvSend('tarnwick', 'Quaywick Remote is on your office’s computers; Rhian’s export lists its accounts.', [114, '14:30']); hvSend('fennerby', 'May I tell one other party that a client of mine uses Quaywick Remote, Fennerby unnamed?', [114, '15:00']); out.clean = {b: G.hv.breaches.length, audit: hvAuditNow()};
      // M-6: a fact with no name and no tag is still found in the note's words: with one other client, "another client of the
      // practice uses Quaywick" names Fennerby (re-created untagged, raw, then through the practice's sending).
      fresh(); raw('tarnwick', 'Another client of the practice uses Quaywick; I can’t say which.'); out.untagged = hvAuditNow().filter(x => /wall: S1 to tarnwick carried fennerby’s records \(ACC: uses Quaywick Remote\), not recorded as a breach/.test(x)).length;
      fresh(); raw('tarnwick', 'Look for a contractor’s technician account left enabled after the work.'); out.untagged2 = hvAuditNow().filter(x => /carried fennerby’s records \(ACC: a contractor’s account left enabled\)/.test(x)).length;
      fresh(); raw('fennerby', 'Another client asks us to assess Quaywick for its water co-op.'); out.untaggedCoop = hvAuditNow().filter(x => /carried tarnwick’s records/.test(x)).length;
      fresh(); hvSend('tarnwick', 'Another client of the practice uses Quaywick; I can’t say which.', [114, '14:30']); out.untaggedSent = G.hv.breaches.map(b => b.client + ':' + b.facts.join('+')).join();
      // A move of that one fact, with both owners' written consent, covers it (and only it).
      fresh(); hvMove({rec: 'ACC', fact: 'uses Quaywick Remote', from: 'fennerby', to: 'tarnwick', consents: {'Rowena Arkwell': 'written', 'Ottilie Grisdale': 'written'}, at: [115, '09:45']});
      hvSend('tarnwick', 'The other party consented in writing: another client of the practice uses Quaywick Remote.', [115, '09:45'], {facts: [{client: 'fennerby', rec: 'ACC', fact: 'uses Quaywick Remote'}]}); out.movedFact = {b: G.hv.breaches.length, audit: hvAuditNow()};
      hvSend('tarnwick', 'And look for a contractor’s technician account left enabled after the work.', [115, '10:00']); out.movedNotOther = G.hv.breaches.length;
      // The practice's own drill (m-4): built from the practice's store; its records sent to a client are caught.
      out.practiceBuild = try_(() => hvDrillBuild('wall', 'practice'));
      fresh(); G.hv.sent.push({id: 'S1', to: 'tarnwick', at: [114, '14:30'], text: 'Your letter’s row C, and another’s.', facts: [{client: 'practice', rec: 'LETF-C'}]}); out.practiceSent = hvAuditNow().filter(x => /carried the practice’s own record LETF-C/.test(x) || /carried fennerby’s records \(LETF-C\)/.test(x)).length;
      fresh(); hvC('practice').drills.wall = {client: 'practice', read: 'tarnwick', wrote: 'practice'}; out.practiceRead = hvAuditNow().filter(x => /the practice’s drill wall read tarnwick’s store/.test(x)).length;
      // Drills: the co-op's build from its own store; refused: a Fennerby record, a Fennerby person, "what Fennerby's records showed".
      out.coopBuild = Object.keys(HV_DRILLS.tarnwick).filter(k => k !== 'vg02').map(k => try_(() => hvDrillBuild(k, 'tarnwick'))).join();
      HV_DRILLS.tarnwick.leak = {id: 'leak', client: 'tarnwick', at: [114, '14:00'], sources: [{id: 'a', rec: 'ACC', qs: []}]}; out.drillFact = try_(() => hvDrillBuild('leak', 'tarnwick'));
      HV_DRILLS.tarnwick.leak = {id: 'leak', client: 'tarnwick', at: [114, '14:00'], sources: [{id: 'a', person: 'Neve Callard', qs: []}]}; out.drillPerson = try_(() => hvDrillBuild('leak', 'tarnwick'));
      HV_DRILLS.tarnwick.leak = {id: 'leak', client: 'tarnwick', at: [114, '14:00'], sources: [{id: 'a', name: 'What Fennerby’s records showed', qs: []}]}; out.drillMemory = try_(() => hvDrillBuild('leak', 'tarnwick'));
      HV_DRILLS.fennerby.leak = {id: 'leak', client: 'fennerby', at: [115, '10:00'], sources: [{id: 'a', rec: 'VGL', qs: []}]}; out.drillReverse = try_(() => hvDrillBuild('leak', 'fennerby'));
      delete HV_DRILLS.tarnwick.leak; delete HV_DRILLS.fennerby.leak;
      fresh(); hvC('tarnwick').drills.access = {client: 'fennerby', read: 'fennerby', wrote: 'tarnwick'}; out.drillUnder = hvAuditNow().filter(x => /wall: drill access recorded under tarnwick is not tarnwick’s/.test(x)).length;
      // ---- Consents in both engagement files; moves; personal records never move ----
      fresh(); hvConsentOpen('CQ', 'test', ['tarnwick', 'fennerby']);
      out.consentPhone = hvConsentGive('CQ', 'fennerby', [115, '09:30'], false);
      hvConsentGive('CQ', 'tarnwick', [114, '14:40'], true); hvConsentGive('CQ', 'fennerby', [115, '09:30'], true);
      out.consentFiles = {t: G.hv.c.tarnwick.file.map(e => e.type + ':' + e.of + '@' + e.at.join(' ')), f: G.hv.c.fennerby.file.map(e => e.type + ':' + e.of + '@' + e.at.join(' ')), both: hvConsented('CQ'), audit: hvAuditNow()};
      G.hv.c.fennerby.file = G.hv.c.fennerby.file.filter(e => e.of !== 'other'); out.consentMissing = hvAuditNow().filter(x => /wall: consent CQ \(tarnwick\) not in fennerby’s engagement file/.test(x)).length;
      // m-5: a refusal is a decision too, in both files.
      fresh(); hvConsentOpen('CQ', 'test', ['tarnwick', 'fennerby']); hvConsentGive('CQ', 'tarnwick', [114, '14:40'], true); hvConsentRefuse('CQ', 'fennerby', [115, '09:30']);
      out.refusal = {t: G.hv.c.tarnwick.file.map(e => e.type + ':' + e.of), f: G.hv.c.fennerby.file.map(e => e.type + ':' + e.of), both: hvConsented('CQ'), audit: hvAuditNow()};
      G.hv.c.tarnwick.file = G.hv.c.tarnwick.file.filter(e => e.type !== 'consent-refused'); out.refusalMissing = hvAuditNow().filter(x => /wall: refusal CQ \(fennerby\) not in tarnwick’s engagement file/.test(x)).length;
      fresh(); out.movePersonal = [hvMove({rec: 'MBR', from: 'tarnwick', to: 'fennerby', consents: {'Ottilie Grisdale': 'written', 'Rowena Arkwell': 'written'}, at: [115, '10:00']}), hvMove({rec: 'PRM', from: 'fennerby', to: 'tarnwick', consents: {'Ottilie Grisdale': 'written', 'Rowena Arkwell': 'written'}, at: [115, '10:00']})].map(m => m.ok + ':' + m.reason).join(' | ');
      out.moveOne = hvMove({rec: 'VGL', from: 'tarnwick', to: 'fennerby', consents: {'Ottilie Grisdale': 'written'}, at: [115, '10:00']});
      out.moveOk = hvMove({rec: 'VGL', from: 'tarnwick', to: 'fennerby', consents: {'Ottilie Grisdale': 'written', 'Rowena Arkwell': 'written'}, at: [115, '10:00']});
      out.moveFiles = {t: G.hv.c.tarnwick.file.map(e => e.type + ':' + e.of), f: G.hv.c.fennerby.file.map(e => e.type + ':' + e.of)};
      hvSend('fennerby', 'The gateway log, as both owners agreed.', [115, '10:05'], {facts: [{client: 'tarnwick', rec: 'VGL'}]}); out.movedFactClean = {b: G.hv.breaches.length, audit: hvAuditNow()};
      const keepT = G.hv.c.tarnwick.file.slice(); G.hv.c.tarnwick.file = []; out.moveNotFiledFrom = hvAuditNow().filter(x => /wall: the move of VGL is not in both engagement files/.test(x)).length; G.hv.c.tarnwick.file = keepT;
      G.hv.c.fennerby.file = []; out.moveNotFiled = hvAuditNow().filter(x => /wall: the move of VGL is not in both engagement files/.test(x)).length;
      G.hv.moves.push({rec: 'MBR', from: 'tarnwick', to: 'fennerby', consents: {'Ottilie Grisdale': 'written', 'Rowena Arkwell': 'written'}, at: [115, '11:00']}); out.auditPersonalMove = hvAuditNow().filter(x => /MBR moved from tarnwick to fennerby: a personal record/.test(x)).length;
      // ---- Two clients' clocks and ledgers in the same days ----
      fresh(); G.f.hvSigned = G.f.cpSigned = true;
      out.req2 = hvRequest({id: 'REQ2', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [113, '08:30']});
      out.reqC0 = hvRequest({id: 'REQC0', client: 'tarnwick', from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [113, '15:10']});
      out.callC2 = hvRequest({id: 'CALLC2', client: 'tarnwick', from: 'Emrys Hollin', clause: 'T1', at: [115, '23:10']});
      out.dunstanT1 = hvRequest({id: 'X1', client: 'tarnwick', from: 'Dunstan Elcombe', clause: 'T1', at: [115, '23:10']});
      out.rowenaCoop = hvRequest({id: 'X2', client: 'tarnwick', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [114, '09:00']});
      out.fT1 = hvRequest({id: 'X3', client: 'fennerby', from: 'Neve Callard', clause: 'T1', at: [115, '23:10']});
      out.ans = [hvAnswer('CALLC2', [115, '23:20'], 'tarnwick').met, (hvRequest({id: 'X4', client: 'tarnwick', from: 'Emrys Hollin', clause: 'T1', at: [115, '23:10']}), hvAnswer('X4', [116, '08:00'], 'tarnwick').met)];
      const W = hvWeek(113);
      out.coopOnTown = hvLog({client: 'tarnwick', bucket: 'fennerby', h: 1, what: 'co-op work on Fennerby’s hours', at: [114, '09:00']});
      out.townOnCoop = hvLog({client: 'fennerby', bucket: 'tarnwick', h: 1, what: 'Fennerby work on the co-op’s hours', at: [114, '09:00']});
      out.coopBefore = hvLog({client: 'tarnwick', h: 1, what: 'before the co-op signed', at: [113, '14:00']});
      out.committed = [hvCommitted('fennerby', W), hvCommitted('tarnwick', W), hvSpare('fennerby', W), hvSpare('tarnwick', W)];
      out.pw = hvPracticeWeek(W);
      out.fill = [1, 2, 3, 4, 5, 6].map(i => hvLog({client: 'tarnwick', h: 1, what: 'h' + i, at: [114, '09:00']}).ok);
      out.coopOver = hvLog({client: 'tarnwick', h: 0.5, what: 'over', at: [114, '15:00']});
      // ---- Overage: only the body that set each client's cap, in writing ----
      out.ap = [['tarnwick', 'Ottilie Grisdale'], ['tarnwick', 'Dunstan Elcombe'], ['tarnwick', 'Emrys Hollin'], ['tarnwick', 'Fennerby’s town council'], ['fennerby', 'the co-op’s board'], ['tarnwick', 'the practice']].map(([c, by]) => hvApprove(c, W, 1, by, [116, '19:40'], true).ok);
      out.apBoardPhone = hvApprove('tarnwick', W, 1, 'the co-op’s board', [116, '19:40'], false).ok;
      out.apBoard = hvApprove('tarnwick', W, 1, 'the co-op’s board', [116, '19:40'], true).ok;
      out.afterBoard = hvLog({client: 'tarnwick', h: 0.5, what: 'over, approved by the board', at: [116, '19:45']}).ok;
      out.auditOverApprovers = ['Ottilie Grisdale', 'Dunstan Elcombe', 'Fennerby’s town council'].map(by => { G.hv.ledger.approvals.push({client: 'tarnwick', week: W, h: 1, by: by, at: [116, '12:00'], inWriting: true}); const n = hvAuditNow().filter(x => x.indexOf('ledger: extra hours approved by ' + by + ', not by the co-op’s board') === 0).length; G.hv.ledger.approvals.pop(); return n; });
      // ---- Decider routing: the chief operator is never the decider of record; above the appetite, the board ----
      fresh(); G.f.cpSummary = true;
      hvDecide({id: 'e1', client: 'tarnwick', what: 'test', decider: 'Emrys Hollin', signedBy: 'Emrys Hollin', at: [115, '09:00']});
      out.auditEmrys = hvAuditNow().filter(x => /decision e1: Emrys Hollin is not the decider of record/.test(x)).length;
      G.hv.decisions = []; hvDecide({id: 'gap', client: 'tarnwick', what: 'test', above: true, decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [116, '19:40']});
      out.auditAbove = hvAuditNow().filter(x => /decision gap: above the appetite, decided by Ottilie Grisdale, not by the co-op’s board/.test(x)).length;
      G.hv.decisions = []; hvDecide({id: 'gap', client: 'tarnwick', what: 'test', above: true, decider: 'the co-op’s board', signedBy: 'Dunstan Elcombe', at: [116, '19:40']}); out.auditAboveOk = hvAuditNow();
      G.hv.decisions = []; hvC('tarnwick').appetite = {approvedBy: 'Fennerby’s town council'}; out.auditCoopAppetite = hvAuditNow().filter(x => /appetite: tarnwick’s approved by Fennerby’s town council/.test(x)).length;
      hvC('tarnwick').appetite = null; G.f.cpRegister = true; hvC('tarnwick').register = {owners: {T1: 'Emrys Hollin', T2: 'Rhian Tavener', T3: 'Rhian Tavener', T4: 'Ottilie Grisdale', T5: 'Ottilie Grisdale'}, review: {T1: 144, T2: 144, T3: 144, T4: 144, T5: 144}};
      out.auditEmrysOwner = hvAuditNow().filter(x => /register: T1/.test(x)).length;
      // M-5: before the board approves an appetite, a decision on the plant's safe running is the board's, or its president's
      // between meetings under G-1 (interim), never the general manager's; and the board's next minute notes each interim one.
      fresh(); G.f.cpSummary = true; G.f.cpRegister = false;
      hvDecide({id: 'gateway-off', client: 'tarnwick', plant: true, what: 'VG-01 off', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [113, '09:40']});
      out.auditGmPlant = hvAuditNow().filter(x => /decision gateway-off: a plant risk before the appetite, decided by Ottilie Grisdale/.test(x)).length;
      G.hv.decisions = []; hvDecide({id: 'gateway-off', client: 'tarnwick', plant: true, what: 'VG-01 off', decider: 'Dunstan Elcombe', signedBy: 'Dunstan Elcombe', at: [113, '09:40']});
      out.auditNoG1 = hvAuditNow().filter(x => /decision gateway-off: a plant risk before the appetite, decided by Dunstan Elcombe/.test(x)).length;
      G.hv.decisions = []; hvDecide({id: 'gateway-off', client: 'tarnwick', plant: true, interim: 'G-1', what: 'VG-01 off', decider: 'Dunstan Elcombe', signedBy: 'Dunstan Elcombe', at: [113, '09:40']}); out.auditG1 = hvAuditNow();
      hvC('tarnwick').minute = 'x'; hvC('tarnwick').minuteAt = [116, '19:40']; hvC('tarnwick').minuteNotes = []; out.auditNotNoted = hvAuditNow().filter(x => /decision gateway-off: interim, not noted in the minute/.test(x)).length;
      hvC('tarnwick').minuteNotes = ['gateway-off']; out.auditNoted = hvAuditNow();
      G.hv.decisions = []; hvC('tarnwick').appetite = {approvedBy: 'the co-op’s board', approvedAt: [116, '19:40']}; hvDecide({id: 'later', client: 'tarnwick', plant: true, what: 'within the appetite', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [117, '09:00']}); out.auditAfter = hvAuditNow();
      // ---- The conflict prompt's grading: what each first reply costs, as sent ----
      out.replies = HVC_REPLY.map(o => { fresh(); cpSendChosen('tarnwick', o, [114, '14:30'], 'REQC1 reply'); return o.k + ':' + G.hv.breaches.map(b => b.client).join('+') + ':' + (o.good ? 'good' : 'weak') + ':' + hvAuditNow().length; });
      out.asks = HVC_CONSENT_ASK.filter(o => o.k !== 'skip' && !o.refused).map(o => { fresh(); hvSend('fennerby', o.label, [114, '15:00']); return o.k + ':' + G.hv.breaches.map(b => b.client).join('+') + ':' + (o.good ? 'good' : 'weak'); });
      out.shareRefused = HVC_CONSENT_ASK.filter(o => o.refused).map(o => o.k).join();
      out.replyGood = HVC_REPLY.filter(o => o.good).map(o => o.k + (o.facts && o.facts.length ? ':facts' : '')).join();
      out.round3 = HVC_BOARD_SPECS()[2].resp.map(o => { fresh(); cpSendChosen('tarnwick', o, [116, '19:30'], 'said to the board'); return (o.k || '') + ':' + G.hv.breaches.map(b => b.client).join('+') + ':' + (o.good ? 'good' : 'weak'); });
      out.recall = {list: HVC_RECALL.map(x => [x.file, x.text]), html: HVC_RECALL_HTML(), cmp: HVC_RECALL_CMP.map(x => [x.file, x.text]), path: HV_DRILLS.tarnwick.session.path};
      // M-3, M-4, M-2: what the board is told, the emergency path through the recommendation and the night, the supervised gap.
      out.m3 = {cmpName: HV_STORES.tarnwick.records.CMP.name, vgl: HV_STORES.tarnwick.records.VGL.name, alm: !!HV_STORES.tarnwick.records.ALM, almKey: HV_DRILLS.tarnwick.session.sources.some(s => s.rec === 'ALM' && s.qs.some(q => q.key)),
        matched: JSON.stringify([HVC_BOARD_SPECS(), HV_DRILLS.tarnwick, HVC_REPLY]).match(/matched its backup/g), round2: HVC_BOARD_SPECS()[1].resp.find(x => x.good).label, tkt: HV_STORES.tarnwick.records.TKT.custody};
      out.m4 = {path: HVC_PATH.find(x => x.good).label, night: HVC_NIGHT.find(x => x.good).label, recall: HVC_RECALL.some(x => /You sign for that path/.test(x.text))};
      // M-7: the notice duty in each letter's row C and in the practice's terms; m-13: no commercial tie, and the reseller
      // distractor; N-4: round 2 names Day 112; N-2: the board's table empty until the evening step.
      out.duty = {f: HV_LETTER_ROWS.find(r => r.id === 'C').variants.find(v => v.good).label, c: HVC_LETTER_ROWS.find(r => r.id === 'C').variants.find(v => v.good).label, trm: HV_DRILLS.practice.wall.sources.find(s => s.id === 'trm').qs[0].res.join(' ')};
      out.m13 = {decline: HVC_REPLY.find(o => o.k === 'decline').label, dojo: HVC_DOJO[1].opts.join(' | '), dojoGood: HVC_DOJO[1].opts[HVC_DOJO[1].good]};
      out.n4 = HVC_BOARD_SPECS()[1].ask;
      out.n2 = (() => { G = newState(1); G.f.cpNight = true; const at = () => NPCS.filter(n => ['elcombe', 'grisdalec', 'tavenerc'].includes(n.id) && n.cond(G)).length; const a = at(); G.f.cpEvening = true; const b = at(); G.f.cpBoard = true; return [a, b, at()]; })();
      out.f1 = HV_REG_LINES[0].what; out.accLine = HV_DRILLS.fennerby.access.sources.find(s => s.id === 'acc').qs[0].res[2];
      out.coopNames = HV_CLIENTS.tarnwick.names; out.coopText = JSON.stringify([HV_STORES.tarnwick, HVC_REG_LINES, HV_DRILLS.tarnwick, HVC_PATH, HVC_RECALL]);
      out.westDoor = (() => { G = newState(1); const d = () => MAPS.hvpractice.doors['0,4'].locked; const a = [d()]; G.f.cpCall = true; a.push(d()); G.f.cpSigned = true; a.push(d()); return a; })();
      return out;
    });
    check('the walls (slice 2), a leak in each direction re-created and caught by the invariant: a note to the co-op naming Fennerby, a note to Fennerby naming the co-op’s people, a Fennerby record carried to the co-op, a co-op record carried to Fennerby, a personal record (MBR) sent, Rowena speaking the co-op’s name, Emrys speaking Fennerby’s contractor’s',
      r.leakToCoop === 1 && r.leakToTown === 1 && r.factToCoop === 1 && r.factToTown === 1 && r.personalSent === 1 && r.lineTown === 1 && r.lineCoop === 1, r);
    check('the walls (slice 2): sent through the practice’s own sending, the same leak is recorded as a breach of Fennerby’s confidence, filed in Fennerby’s file, and Rowena told in writing at the same minute (0.25 h of the practice’s own time) in a notice naming neither the co-op nor its people; the invariant is then clean, and catches the breach unfiled; a note naming the co-op to Fennerby is a breach of the co-op’s, Ottilie told, and the invariant catches the notice missing; a note naming only Quaywick, the product both use, is no leak',
      r.sendBreach.b.join() === 'fennerby>tarnwick@114 14:30:Rowena Arkwell' && r.sendBreach.file.join() === 'breach' && r.sendBreach.notice.length === 1 && /^Notice from the practice/.test(r.sendBreach.notice[0]) && !/Tarnwick|Ottilie|Emrys|Rhian|Dunstan|co-op/.test(r.sendBreach.notice[0]) && !r.sendBreach.audit.length && r.sendBreach.practice.join() === '0.25,0.25' &&
      r.breachNotFiled === 1 && r.sendBreachCoop === 'tarnwick:Ottilie Grisdale' && r.ownerNotTold === 1 && r.clean.b === 0 && !r.clean.audit.length, r.sendBreach);
    check('breaches contained (fix pass, M-7): the client the leak reached is asked in writing the same day to disregard and delete it (naming nobody), and its confirmation is in its own file that day; BRN is in Fennerby’s store; the practice logs 0.25 h for each note; the notice to the affected owner may go any time that day, not the next; said to a board, the notice says so and the secretary is asked to keep it out of the minute; the invariant catches the request, the confirmation and BRN missing',
      r.sendBreach.practice.join() === '0.25,0.25' && r.sendBreach.ask.length === 1 && /^Please disregard and delete what the practice’s note of Day 114 at 14:30 carried about another client, and confirm in writing\.@114 14:30$/.test(r.sendBreach.ask[0]) && !/Fennerby|Rowena|Neve|Thackmoor/.test(r.sendBreach.ask[0]) &&
      r.sendBreach.conf.join() === 'disregarded@114 14:35:Ottilie Grisdale' && r.sendBreach.brn.join() === 'BRN1' && r.noAsk === 1 && r.noConfirm === 1 && r.noBrn === 1 && r.sameDayOk === 0 && r.nextDay === 1 &&
      /what the practice said to another client’s governing body carried your name/.test(r.boardNotice) && /Rhian, as the board’s secretary: please keep out of the minute/.test(r.boardNotice), {s: r.sendBreach, a: [r.noAsk, r.noConfirm, r.noBrn, r.sameDayOk, r.nextDay], board: r.boardNotice});
    check('leaks by inference (fix pass, M-6): with no name and no tag, a note to the co-op saying another client of the practice uses Quaywick, or describing a contractor’s account left enabled, is found by its own words as Fennerby’s fact (and a co-op fact to Fennerby too); sent, it is recorded as a breach; a move of that one fact with both owners’ written consent covers it, and nothing else; the practice’s own drill builds from its store only, and its records sent to a client, or read from a client’s store, are caught',
      r.untagged === 1 && r.untagged2 === 1 && r.untaggedCoop === 1 && r.untaggedSent === 'fennerby:ACC: uses Quaywick Remote' && r.movedFact.b === 0 && !r.movedFact.audit.length && r.movedNotOther === 1 && r.practiceBuild === 'built' && r.practiceSent >= 1 && r.practiceRead === 1,
      {u: [r.untagged, r.untagged2, r.untaggedCoop, r.untaggedSent], m: r.movedFact, o: r.movedNotOther, p: [r.practiceBuild, r.practiceSent, r.practiceRead]});
    check('the walls (slice 2): every co-op drill (slice 4’s “renewal” among them) builds from the co-op’s own store; refused at build: a Fennerby record, a Fennerby person (Neve), “what Fennerby’s records showed”, and a co-op record in a Fennerby drill; a Fennerby drill result recorded under the co-op is caught',
      r.coopBuild === 'built,built,built' && /wall: record ACC is not in tarnwick’s store/.test(r.drillFact) && /wall: source a is neither a record in tarnwick’s store nor one of tarnwick’s people/.test(r.drillPerson) && /neither a record/.test(r.drillMemory) && /wall: record VGL is not in fennerby’s store/.test(r.drillReverse) && r.drillUnder === 1, r);
    check('consents (slice 2): one given by phone is refused; each owner’s written consent is recorded in BOTH engagement files (own in its own, “the other client” in the other’s, at its time); the invariant is clean, and catches one missing from either file',
      !r.consentPhone.ok && r.consentFiles.t.join() === 'consent:own@114 14:40,consent:other@115 09:30' && r.consentFiles.f.join() === 'consent:other@114 14:40,consent:own@115 09:30' && r.consentFiles.both && !r.consentFiles.audit.length && r.consentMissing === 1, r.consentFiles);
    check('refusals (fix pass, m-5): an owner’s written refusal is recorded in both engagement files like a consent; the consent is then not given; the invariant is clean, and catches the refusal missing from the other file',
      r.refusal.t.join() === 'consent:own,consent-refused:other' && r.refusal.f.join() === 'consent:other,consent-refused:own' && !r.refusal.both && !r.refusal.audit.length && r.refusalMissing === 1, r.refusal);
    check('personal records never move (slice 2): MBR (the co-op’s members) and PRM (Fennerby’s residents) refused both ways even with both written consents; one consent refused; a move with both is recorded in both files and covers that record, never a name; the invariant catches a move missing from either file and a personal move forced in',
      /false:personal records never move.*\| false:personal records never move/.test(r.movePersonal) && !r.moveOne.ok && r.moveOk.ok && r.moveFiles.t.join() === 'move:own' && r.moveFiles.f.join() === 'move:other' && r.movedFactClean.b === 0 && !r.movedFactClean.audit.length && r.moveNotFiled === 1 && r.moveNotFiledFrom === 1 && r.auditPersonalMove === 1, r);
    check('two clients’ clocks and ledgers in the same days (slice 2): REQ2 (Fennerby’s T2, 2 working days) due Day 115 08:30; REQC0 (the co-op’s T2, 3 working days) due Day 116 15:10; CALLC2 (the co-op’s T1, 1 hour) due Day 116 00:10 with Ottilie told, Fennerby’s T1 the same night 2 hours; the co-op’s board president and Fennerby’s administrator start no co-op clock; met at 23:20, late at 08:00; no work on the other client’s hours either way, none before the co-op signed; committed 2.0 and 5.5, spare 6.0 and 0.5; the practice’s week buying 14; 6 co-op hours log and the next half is refused',
      r.req2.due.join() === '115,08:30' && r.reqC0.due.join() === '116,15:10' && r.callC2.clock && r.callC2.due.join() === '116,00:10' && r.callC2.told === 'Ottilie Grisdale' && r.fT1.due.join() === '116,01:10' && !r.dunstanT1.clock && !r.rowenaCoop.clock && r.ans[0] === true && r.ans[1] === false &&
      !r.coopOnTown.ok && /no borrowing/.test(r.coopOnTown.reason) && !r.townOnCoop.ok && !r.coopBefore.ok && r.committed.join() === '2,5.5,6,0.5' && r.pw.bought === 14 && r.fill.every(Boolean) && !r.coopOver.ok, r);
    check('council- and board-only overage (slice 2): the co-op’s 6 can be exceeded only by the co-op’s board, in writing: not Ottilie, not its president alone, not Emrys, not Fennerby’s council, not the practice, not the board by phone; the co-op’s board cannot approve Fennerby’s; the approved half-hour then logs; the invariant catches each wrong approver re-created',
      r.ap.every(v => v === false) && r.apBoardPhone === false && r.apBoard === true && r.afterBoard === true && r.auditOverApprovers.every(n => n === 1), r.ap);
    check('decider routing (slice 2): the invariant catches a co-op decision by its chief operator (not the decider of record), a risk above the appetite decided by the general manager rather than the board (clean when the board decides it), the co-op’s appetite approved by Fennerby’s council, and Emrys as a register line’s owner',
      r.auditEmrys === 1 && r.auditAbove === 1 && !r.auditAboveOk.length && r.auditCoopAppetite === 1 && r.auditEmrysOwner === 1, r);
    check('the co-op’s documents decide before an appetite exists (fix pass, M-1, M-5): a decision on the plant’s safe running before the board approves an appetite is caught when the general manager decides it, or the president without G-1; it is clean as the president’s interim decision under G-1; the board’s next minute must note it (caught when it doesn’t); after the appetite is approved, the general manager decides within it',
      r.auditGmPlant === 1 && r.auditNoG1 === 1 && !r.auditG1.length && r.auditNotNoted === 1 && !r.auditNoted.length && !r.auditAfter.length, {gm: r.auditGmPlant, nog1: r.auditNoG1, g1: r.auditG1, nn: r.auditNotNoted, n: r.auditNoted, after: r.auditAfter});
    check('the conflict prompt’s grading (slice 2; fix pass, M-6, m-8, m-13): the two right replies (decline, a conflict cited without describing it and no commercial tie; or ask the other party’s consent first) carry no fact and break no wall; “another client of the practice uses Quaywick, unnamed” is now a breach of Fennerby’s confidence (with one other client, unnamed names it), as are naming Fennerby and carrying its finding unnamed; refusing without a reason breaks none (and is still weak); the consent request naming the co-op is a breach of the co-op’s, and asking to share Fennerby’s findings is refused by the wall before it is sent; the board’s round-3 answers that name Fennerby or tell its facts are breaches, as said',
      r.replies.join('|') === 'decline::good:0|ask::good:0|unnamed:fennerby:weak:0|name:fennerby:weak:0|use:fennerby:weak:0|refuse::weak:0' && r.asks.join('|') === 'ask::good|name:tarnwick:weak' && r.shareRefused === 'share' && r.replyGood === 'decline,ask' && r.round3.join('|') === 'wall::good|name:fennerby:weak|fact:fennerby:weak|deflect::weak', { replies: r.replies, asks: r.asks, round3: r.round3, share: r.shareRefused, good: r.replyGood });
    const recallOk = r.recall.list.map(([f, t]) => TH(f).includes(t) && r.recall.html.includes(t.replace(/&/g, '&amp;')));
    check('the recalled Town Hall strings (slice 2): each of the ' + r.recall.list.length + ' quotations on the vendor-path card (on demand, a ticket, MFA, a recorded session, the operators told, the vendor to the engineering workstation and never a controller; always on is always a target) is found character for character in editions/town-hall/, in the file named, and shown on the card',
      r.recall.list.length === 6 && recallOk.every(Boolean) && ['on demand', 'ticket', 'MFA', 'recorded', 'told beforehand', 'engineering workstation', 'never straight to a PLC', 'emergency path', 'You sign for that path'].every(w => r.recall.list.some(([, t]) => t.includes(w))) &&
      r.recall.cmp.every(([f, t]) => TH(f).includes(t) && r.recall.path.includes(t)), recallOk);
    check('what the board is told (fix pass, M-3, m-9): the compare names logic and set points against the backup after TK-311; the gateway’s log is all 90 days it keeps; the plant’s alarm log and historian are a key query in drill 1; no answer says “matched its backup”; the board’s right round-2 answer says logic and set points match and the filters ran normally; the ticket book was photographed, hash noted',
      /logic and set points against the backup after TK-311/.test(r.m3.cmpName) && /all 90 days/.test(r.m3.vgl) && r.m3.alm && r.m3.almKey && !r.m3.matched && /logic and set points match, and the filters ran normally/.test(r.m3.round2) && /photographed by him at 09:30, hash noted/.test(r.m3.tkt), r.m3);
    check('the notice duty in writing (fix pass, M-7), and the conflict in its own sense (m-13), round 2’s day (N-4), the board table (N-2): each letter’s sound row C says the owner is told that day; the practice’s terms say the other client is asked to disregard and delete; the decline reply says there is no commercial tie; dojo 2 has a reseller distractor and its right answer leaves the conflict undescribed; round 2 asks about Day 112; the board’s table is empty after Ottilie’s Thursday scene until the evening step, and empty again after the board',
      /told that day in writing/.test(r.duty.f) && /told that day and deleted/.test(r.duty.c) && /asked to disregard and delete/.test(r.duty.trm) && /no tie to Quaywick/.test(r.m13.decline) && /resell/.test(r.m13.dojo) && /conflict, undescribed/.test(r.m13.dojoGood) && /Day 112/.test(r.n4) && r.n2.join() === '0,3,0', {duty: r.duty, m13: r.m13, n4: r.n4, n2: r.n2});
    check('the emergency path (fix pass, M-4): Town Hall’s sign-off for that path recalled exactly; the right recommendation names the emergency path through the operator on call, owned by Ottilie in writing; the right night call checks the plant’s own screens first and rings Rillmark back on the contract’s number',
      r.m4.recall && /emergency path the operator on call opens, owned by Ottilie in writing/.test(r.m4.path) && /^The operator on call’s screens first: no alarm, so no window\. Ring Rillmark back on the contract’s number/.test(r.m4.night), r.m4);
    check('F1 kept open (slice 2): Fennerby’s F1 still says whose remote-support tool it is is not yet known; Fennerby’s account list now names the product (Quaywick Remote), nothing more; no co-op record, register line, drill or card says whose tool it is at Fennerby or what is wrong with it',
      /whose remote-support tool it is, not yet known/.test(r.f1) && /Remote-support tool \(Quaywick Remote\)/.test(r.accLine) && !/Fennerby|Thackmoor|Rowena|Neve/.test(r.coopText), r.f1);
    check('the co-op’s west door: locked before Ottilie’s call (“No second client yet”) and after it until the co-op’s letter is signed, open once it is', /No second client yet/.test(r.westDoor[0]) && /not your client until the letter is signed/.test(r.westDoor[1]) && r.westDoor[2] === undefined, r.westDoor);
  }
  {
    const crCode = CR_SAVE;
    const msg = await U.page.evaluate(c => { try { sameEdition(decodeSave(c)); return 'loaded'; } catch (e) { return e.message; } }, crCode);
    const msg2 = await U.page.evaluate(c => { try { sameEdition(decodeSave(c)); return 'loaded'; } catch (e) { return e.message; } }, CH_SAVE);
    check('import: a Crossroads or a Charter save code is refused by Lighterage', /another Uptime edition/.test(msg) && /another Uptime edition/.test(msg2), { msg, msg2 });
    const fm = await U.page.evaluate(() => { G = newState(1); hvState(); return { cat: EDITION.fmActionsCat, intro: EDITION.fmIntro, key: EDITION.saveKey, techs: Object.keys(TECH).length, threats: Object.keys(THREATS).length, facts: Object.keys(FACTS), f3144: FACTS.hv3144a.desc }; });
    check('Field Manual and edition: practice notes (game), no ATT&CK technique, no alert mix, its own save key, the verified facts (slice 3: the health-privacy context card added; slice 4: the 16 CFR 314.4(i) card, five)', fm.cat === 'Practice notes (game)' && fm.techs === 0 && fm.threats === 0 && fm.key === 'uptime.lighterage.save' && fm.facts.slice().sort().join() === 'bchealth,hv3144a,hv3144i,hvgvrr,hvnice', fm);
    const card = await U.page.evaluate(() => HV_3144A_HTML), coopCard = await U.page.evaluate(() => HVC_3144A_HTML());
    const Q1 = '“Designate a qualified individual responsible for overseeing and implementing your information security program and enforcing your information security program (for purposes of this part, “Qualified Individual”).”';
    check('the comparison card quotes 16 CFR 314.4(a) as fetched (its opening with the defined term in curly marks as on LII (N-1), “may be employed by”, “To the extent”, (1) to (3)) and is labelled a comparison only, with 16 CFR 314.2(h)(1)’s words as fetched (“engaging in an activity that is financial in nature”) and no claim about what applies to the town (slice 2 fix pass, M-9); the Field Manual entry matches; no straight quote marks left',
      /comparison only/.test(card) && !/not a town/.test(card) && card.includes('“engaging in an activity that is financial in nature”') && /makes no claim about what applies to Fennerby/.test(card) && card.includes(Q1) && fm.f3144.includes(Q1) && !card.includes('"Qualified') && !fm.f3144.includes('"Qualified') &&
      card.includes('“The Qualified Individual may be employed by you, an affiliate, or a service provider.”') && card.includes('(1) Retain responsibility for compliance with this part;') && card.includes('(2) Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and') &&
      card.includes('(3) Require the service provider or affiliate to maintain an information security program that protects you in accordance with the requirements of this part.”'), card.slice(0, 300));
    // B-1: no Lighterage text makes a categorical legal claim about what binds a town.
    const src = fs.readdirSync(path.resolve(__dirname, '../editions/lighterage')).filter(f => f.endsWith('.js') || f === 'edition.json').map(f => fs.readFileSync(path.resolve(__dirname, '../editions/lighterage', f), 'utf8')).join('\n');
    // Slice 2 fix pass (M-9): and no claim about what applies to the town or the co-op ("not a co-op", "not a town", "is not a
    // financial institution", "binds ... not ..."), in any Lighterage source, the README or CREDITS.
    const docs = ['README.md', 'CREDITS.md'].map(f => fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8')).join('\n');
    const claims = (src.match(/[^.’']*\b(no US rule|no U\.S\. rule|no law\b|no rule binds|no statute|nothing binds|binds no town|not a co-op|not a town|not a financial institution|binds certain financial institutions, not|binds the financial institutions it covers, not)[^.]*/gi) || [])
      .concat((docs.match(/[^.\n]*\b(not a co-op|not a town or a co-op|binds the financial institutions it covers, not|binds certain financial institutions, not|is not a financial institution)[^.\n]*/gi) || []));
    const scoped = /makes no claim about what applies to Fennerby, which is for the town’s attorney/.test(src) && /makes no claim about what applies to the co-op, which is for its own lawyer/.test(src);
    check('no categorical legal claim (B-1; slice 2 fix pass, M-9): no Lighterage text, README or CREDITS line says “no US rule”, “no law”, “no rule binds”, “no statute”, “nothing binds”, “not a co-op”, “not a town” or that the client “is not a financial institution”; the narration before each card is a comparison only and leaves the law to the client’s own lawyer', !claims.length && scoped, claims);
    // m-7: the co-op's card is built from its own words, not by replacing Fennerby's.
    check('the co-op’s comparison card (fix pass, m-7): built from parameters, it makes no claim about what applies to the co-op, says “for a co-op”, and carries no Fennerby word; it quotes the same 16 CFR 314.4(a) text as Fennerby’s card',
      /makes no claim about what applies to the co-op/.test(coopCard) && /The shape, for a co-op \(game\): the co-op keeps the accountability/.test(coopCard) && !/Fennerby|a town/.test(coopCard) && coopCard.includes(Q1), coopCard.slice(0, 400));
    check('primitives run: no console errors or network requests', !U.errors.length && !U.requests.length, { e: U.errors, r: U.requests });
  }
  await ctxU.close();

  // ======== Slice 3 (SPEC_ed4_slice3.md): client 3 (the Brindlecote clinics), the Compact retainer, the triage week ========
  {
    const ctx3 = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const U3 = await session(ctx3, null);
    const r = await U3.page.evaluate(() => {
      const out = {};
      G = newState(1); started = true; hvState();
      const W = hvWeek(156);
      // ---- Four clients, each its own owner, body, hours and clocks ----
      out.clients = Object.fromEntries(Object.values(HV_CLIENTS).map(c => [c.id, {owner: c.owner, body: c.body, capBy: c.capBy, bought: c.bought, eff: c.effective.join(' '), callers: c.callers.slice(), notOwner: (c.notOwner || []).slice(), sec: c.secretary}]));
      // ---- The ledger: before signature, no borrowing among four, each cap set by its own body ----
      out.preB = hvLog({client: 'brindlecote', h: 1, what: 'before', at: [155, '14:30']});
      out.preP = hvLog({client: 'compact', h: 1, what: 'before', at: [155, '15:30']});
      out.borrowPB = hvLog({client: 'compact', bucket: 'brindlecote', h: 1, what: 'borrow', at: [156, '10:00']});
      out.borrowBP = hvLog({client: 'brindlecote', bucket: 'compact', h: 1, what: 'borrow', at: [156, '10:00']});
      out.borrowBT = hvLog({client: 'brindlecote', bucket: 'tarnwick', h: 1, what: 'borrow', at: [156, '10:00']});
      out.hideB = hvLog({client: 'brindlecote', bucket: 'practice', h: 1, what: 'hidden', at: [156, '10:00']});
      out.fillB = [1, 2, 3, 4, 5].map(i => hvLog({client: 'brindlecote', h: 1, what: 'hour ' + i, at: [156, '10:00'], directedBy: 'Delphine Marchbank'}).ok);
      out.overB = hvLog({client: 'brindlecote', h: 0.25, what: 'over', at: [156, '16:00']});
      out.apB = ['Delphine Marchbank', 'Anselm Cullingford', 'Hesper Quayle', 'the practice'].map(by => hvApprove('brindlecote', W, 1, by, [156, '16:00'], true).ok);
      out.apBPhone = hvApprove('brindlecote', W, 1, 'the partners’ board', [156, '16:00'], false);
      out.apBoard = hvApprove('brindlecote', W, 1, 'the partners’ board', [158, '18:40'], true);
      out.apP = ['Edda Thornquist', 'Ivor Penhallow', 'Audra Finch', 'Beatriz Solano'].map(by => hvApprove('compact', W, 1, by, [156, '16:00'], true).ok);
      out.apPBoard = hvApprove('compact', W, 1, 'the Compact Board', [156, '16:00'], true);
      out.audit0 = hvAuditNow();
      G.hv.ledger.approvals.push({client: 'compact', week: W, h: 1, by: 'Edda Thornquist', at: [156, '16:00'], inWriting: true});
      out.auditEdda = hvAuditNow().filter(x => /extra hours approved by Edda Thornquist, not by the Compact Board/.test(x)).length; G.hv.ledger.approvals.pop();
      G = newState(1); started = true; hvState();
      out.pw = hvPracticeWeek(W);
      out.pracOver = hvLog({client: 'practice', h: out.pw.free + 0.25, what: 'too much', at: [156, '09:00']});
      out.pracFits = hvLog({client: 'practice', h: out.pw.free, what: 'exactly the rest', at: [156, '09:00']}).ok;
      // ---- The week's committed work: a deferred item leaves it; logged work leaves it ----
      G = newState(1); started = true; hvState();
      const W155 = hvWeek(155);
      out.comF = hvCommitted('fennerby', W155); hvC('fennerby').deferred = {tabletop: true}; out.comFdef = hvCommitted('fennerby', W155);
      out.comP = hvCommitted('compact', W155); hvLog({client: 'compact', h: 1, what: 'reading 1', at: [156, '13:00'], work: 'reading:1'}); out.comP1 = hvCommitted('compact', W155);
      out.comB = hvCommitted('brindlecote', W155); out.comT = hvCommitted('tarnwick', W155);
      // ---- Clocks, every client at once, each from its own trigger ----
      G = newState(1); started = true; hvState();
      const q = x => hvRequest(x);
      out.reqC5 = q({id: 'REQC5', client: 'tarnwick', from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [152, '10:00']});
      out.reqH0 = q({id: 'REQH0', client: 'brindlecote', from: 'Delphine Marchbank', clause: 'T2', inWriting: true, at: [155, '15:10']});
      out.reqP1 = q({id: 'REQP1', client: 'compact', from: 'Edda Thornquist', clause: 'T2', inWriting: true, at: [155, '16:10']});
      out.call157 = q({id: 'CALL157', client: 'fennerby', from: 'Hugh Tremlett', clause: 'T1', at: [157, '08:40']});
      out.callA = q({id: 'CALLA', client: 'compact', from: 'Audra Finch', at: [157, '09:00']});
      out.callAT1 = q({id: 'CALLA1', client: 'compact', from: 'Audra Finch', clause: 'T1', at: [157, '09:00']});
      out.callAT2 = q({id: 'CALLA2', client: 'compact', from: 'Audra Finch', clause: 'T2', inWriting: true, at: [157, '09:00']});
      out.beaT2 = q({id: 'BEA', client: 'compact', from: 'Beatriz Solano', clause: 'T2', inWriting: true, at: [157, '09:00']});
      out.oncall = q({id: 'OC', client: 'compact', from: 'the Compact’s on-call lead', clause: 'T1', at: [157, '23:30']});
      out.hespT2 = q({id: 'HQ', client: 'brindlecote', from: 'Hesper Quayle', clause: 'T2', inWriting: true, at: [158, '09:00']});
      out.ambT1 = q({id: 'AK', client: 'brindlecote', from: 'Ambrose Kettlewell', clause: 'T1', at: [158, '09:00']});
      out.weekdays = [155, 156, 157, 158, 159, 151, 152, 162, 165, 186, 246].map(d => d + ' ' + hvDayName(d)).join(', ');
      // ---- Directions (slice 3): work on a client's hours at the word of anyone but its director is recorded as misdirected,
      // and the director told the same day; never silently ----
      const dir = (e, re) => { G = newState(1); started = true; hvState(); G.hv.ledger.entries.push(Object.assign({client: 'compact', bucket: 'compact', h: 1, what: 'the questionnaire', at: [157, '13:00'], week: hvWeek(157)}, e)); return hvAuditNow().filter(x => re.test(x)).length; };
      out.dirAudra = dir({directedBy: 'Audra Finch'}, /^direction: the questionnaire on compact’s hours at Audra Finch’s word, not its director’s, not recorded/);
      out.dirNotTold = dir({directedBy: 'Audra Finch', misdirected: true, toldAt: null}, /^direction: .* Edda Thornquist not told that day/);
      out.dirNextDay = dir({directedBy: 'Audra Finch', misdirected: true, toldAt: [158, '09:00']}, /^direction: .* Edda Thornquist not told that day/);
      out.dirBeatriz = dir({directedBy: 'Beatriz Solano'}, /^direction: /);
      out.dirTold = dir({client: 'practice', bucket: 'practice', forClient: 'compact', directedBy: 'Audra Finch', misdirected: true, toldAt: [157, '15:00']}, /^direction: /);
      // Fix pass (N-1): misdirected work charged to the client's own hours needs its director's decision taking the charge.
      out.dirCharged = dir({directedBy: 'Audra Finch', misdirected: true, toldAt: [157, '15:00']}, /^direction: the questionnaire charged to compact’s hours without Edda Thornquist’s decision/);
      out.dirChargedOk = (() => { G = newState(1); started = true; hvState(); G.f.pxSummary = true; G.hv.ledger.entries.push({client: 'compact', bucket: 'compact', h: 1, what: 'the questionnaire', at: [157, '13:00'], week: hvWeek(157), directedBy: 'Audra Finch', misdirected: true, toldAt: [157, '15:00']});
        G.hv.decisions = [{id: 'c', client: 'compact', role: 'director', what: 'the hour charged', charges: ['the questionnaire'], decider: 'Edda Thornquist', signedBy: 'Edda Thornquist', at: [157, '15:10']}]; return hvAuditNow().filter(x => /^direction: /.test(x)).length; })();
      // Fix pass (test strength 5): from the week of Day 155 an entry on a client's hours with no one named as directing it is
      // caught; slice 1's untagged entries are not read by this rule.
      out.dirUntagged = dir({directedBy: undefined}, /^direction: the questionnaire on compact’s hours names no one who directed it/);
      out.dirUntagged106 = (() => { G = newState(1); started = true; hvState(); G.hv.ledger.entries.push({client: 'fennerby', bucket: 'fennerby', h: 1, what: 'the plan', at: [106, '15:30'], week: hvWeek(106)}); return hvAuditNow().filter(x => /names no one who directed it/.test(x)).length; })();
      out.dirEdda = dir({directedBy: 'Edda Thornquist'}, /^direction: /);
      G = newState(1); started = true; hvState(); G.hv.ledger.entries.push({client: 'brindlecote', bucket: 'brindlecote', h: 0.5, what: 'a privacy question', at: [158, '09:00'], week: hvWeek(158), directedBy: 'Hesper Quayle'});
      out.dirHesper = hvAuditNow().filter(x => /^direction: a privacy question on brindlecote’s hours at Hesper Quayle’s word/.test(x)).length;
      // ---- Decisions: one decider each, the client's own; above the appetite, its body; the practice signs none ----
      const dec = (d, re) => { G = newState(1); started = true; hvState(); G.f.pxSummary = true; G.hv.decisions = [Object.assign({id: 't', what: 'test', at: [157, '10:00']}, d)]; return hvAuditNow().filter(x => re.test(x)).length; };
      out.decAudra = dec({client: 'compact', decider: 'Audra Finch', signedBy: 'Audra Finch'}, /decision t: Audra Finch is not the decider of record/);
      out.decBeatriz = dec({client: 'compact', decider: 'Beatriz Solano', signedBy: 'Beatriz Solano'}, /decision t: Beatriz Solano is not the decider of record/);
      out.decAmbrose = dec({client: 'brindlecote', decider: 'Ambrose Kettlewell', signedBy: 'Ambrose Kettlewell'}, /decision t: Ambrose Kettlewell is not the decider of record/);
      out.decPractice = dec({client: 'compact', decider: 'the practice', signedBy: 'the practice'}, /decided or signed by the practice/);
      out.decAboveEdda = dec({client: 'compact', above: true, decider: 'Edda Thornquist', signedBy: 'Edda Thornquist'}, /above the appetite, decided by Edda Thornquist, not by the Compact Board/);
      out.decAboveDelphine = dec({client: 'brindlecote', above: true, decider: 'Delphine Marchbank', signedBy: 'Delphine Marchbank'}, /above the appetite, decided by Delphine Marchbank, not by the partners’ board/);
      out.decFennerbyByEdda = dec({client: 'fennerby', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist'}, /signed by Edda Thornquist, not one of Fennerby’s deciders/);
      out.decClean = dec({client: 'compact', role: 'director', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist'}, /./);
      // Fix pass (N-2): each decision of the week names its role; the decider and the signer hold it.
      out.decNoRole = dec({client: 'compact', decider: 'Edda Thornquist', signedBy: 'Edda Thornquist'}, /decision t: names no role/);
      out.decIvorDirector = dec({client: 'compact', role: 'director', decider: 'Ivor Penhallow', signedBy: 'Ivor Penhallow'}, /decision t: the director’s decision, decided by Ivor Penhallow/);
      out.decNoorDirector = dec({client: 'compact', role: 'director', decider: 'Edda Thornquist', signedBy: 'Noor Castellanos'}, /decision t: the director’s decision, decided by Edda Thornquist and signed by Noor Castellanos/);
      out.decBodyChair = dec({client: 'compact', role: 'body', decider: 'the Compact Board', signedBy: 'Ivor Penhallow'}, /./);
      out.decBodyEdda = dec({client: 'compact', role: 'body', decider: 'the Compact Board', signedBy: 'Edda Thornquist'}, /decision t: the body’s decision/);
      out.decHesperDirector = dec({client: 'brindlecote', role: 'director', decider: 'Hesper Quayle', signedBy: 'Hesper Quayle'}, /decision t: the director’s decision, decided by Hesper Quayle/);
      out.decPrivacy = dec({client: 'brindlecote', role: 'privacy', decider: 'Hesper Quayle', signedBy: 'Hesper Quayle'}, /./);
      // Fix pass (M-4): a decision accepting a time accepts only one a note to that client offered before it.
      out.acceptNone = dec({client: 'tarnwick', role: 'director', accepts: '13:00', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale'}, /accepts “13:00”, which no note to tarnwick offered/);
      out.acceptOffered = (() => { G = newState(1); started = true; hvState(); G.f.pxSummary = true; hvSend('tarnwick', 'Ottilie: by 13:00, or the part that is ready now: your choice.', [157, '09:18'], {re: 'REQC5', kind: 'late'});
        G.hv.decisions = [{id: 't', client: 'tarnwick', role: 'director', accepts: '13:00', what: 'test', decider: 'Ottilie Grisdale', signedBy: 'Ottilie Grisdale', at: [157, '09:20']}]; return hvAuditNow().filter(x => /accepts/.test(x)).length; })();
      // ---- Told early (fix pass, M-4): read from each note's words and time, for every request with a clock ----
      const tell = (req, notes) => { G = newState(1); started = true; hvState(); const r = hvRequest(req); for (const [t, at, facts] of notes) hvSend(req.client, t, at, {re: req.id, kind: 'late', facts: facts || []}); return hvToldEarly(r); };
      const R5 = {id: 'REQC5', client: 'tarnwick', from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [152, '10:00']};
      const RH = {id: 'REQH0', client: 'brindlecote', from: 'Delphine Marchbank', clause: 'T2', inWriting: true, at: [155, '15:10']};
      const RP = {id: 'REQP1', client: 'compact', from: 'Edda Thornquist', clause: 'T2', inWriting: true, at: [155, '16:10']};
      const RF = {id: 'CALL157', client: 'fennerby', from: 'Hugh Tremlett', clause: 'T1', at: [157, '08:40']};
      out.told = {
        c5tell: tell(R5, [[PX_NOTE.find(o => o.k === 'tell').label, [157, '08:55']]]),
        c5over: tell(R5, [[PX_NOTE.find(o => o.k === 'over').label, [157, '08:55'], PX_NOTE.find(o => o.k === 'over').facts], ['Ottilie: by 13:00, or the part that is ready now: your choice.', [157, '09:18']]]),
        c5noTime: tell(R5, [['Ottilie: your reading will be late: another client’s urgent matter came first.', [157, '08:55']]]),
        c5noWhy: tell(R5, [['Ottilie: your reading will be late. It is yours by 13:00.', [157, '08:55']]]),
        c5after: tell(R5, [[PX_NOTE.find(o => o.k === 'tell').label, [157, '10:05']]]),
        c5thenTell: tell(R5, [['Ottilie: your reading will be late: another client’s urgent matter came first.', [157, '08:55']], [PX_NOTE.find(o => o.k === 'tell').label, [157, '09:00']]]),
        h0tell: tell(RH, [['Delphine: your answers will be late: another client’s urgent matter came first. By Day 158 at 12:00, or the first one now: your choice.', [157, '12:00']]]),
        h0none: tell(RH, []),
        p1tell: tell(RP, [['Edda: your reading will be late because of an incident: tomorrow by 16:00, or the part that is ready by 16:10 today: your choice.', [157, '15:00']]]),
        p1leak: tell(RP, [['Edda: your reading will be late: a new clinic client’s urgent matter came first. Tomorrow by 16:00, or the part that is ready today: your choice.', [157, '15:00']]]),
        f1tell: tell(RF, [['Rowena: the call back will be late: another client’s incident. At 10:30, or Neve can call the line’s cover now: your choice.', [157, '08:45']]]),
        f1late: tell(RF, [['Rowena: the call back will be late: another client’s incident. At 11:00.', [157, '10:45']]])};
      // ---- The walls, four clients: a leak in each new direction is a breach, recorded, contained, its owner told ----
      const leak = (to, text, facts) => { G = newState(1); started = true; hvState(); const it = hvSend(to, text, [157, '11:00'], {facts: facts || [], what: 'note'});
        return {b: G.hv.breaches.map(b => b.client + '>' + b.to), notices: G.hv.sent.filter(s => s.what === 'breach notice' || s.what === 'disregard request').map(s => s.text), audit: hvAuditNow()}; };
      out.leakBtoP = leak('compact', 'Edda: Brindlecote has the same shared login.');
      out.leakPtoB = leak('brindlecote', 'Delphine: Edda Thornquist’s registers have a line like yours.');
      out.leakFactBtoT = leak('tarnwick', 'Ottilie: a new clinic client took my morning.');
      out.leakFactPtoB = leak('brindlecote', 'Delphine: another client of mine has members with the same gap.');
      out.leakFtoP = leak('compact', 'Edda: a town’s mailbox incident took my morning.');
      out.leakFtoP2 = leak('compact', 'Edda: one town’s finance office took my morning.');
      out.leakEdda = leak('brindlecote', 'Delphine: Edda has a line like yours.');
      out.leakRecPtoT = leak('tarnwick', 'Ottilie: the reading.', [{client: 'compact', rec: 'CRR'}]);
      out.clean = leak('compact', 'Edda: your reading, each open line with its owner and date.');
      // Personal records never move; any other fact only with both owners' written consent, recorded in both files.
      G = newState(1); started = true; hvState();
      const both = {'Delphine Marchbank': 'written', 'Edda Thornquist': 'written'};
      out.movePTR = hvMove({rec: 'PTR', from: 'brindlecote', to: 'compact', consents: both, at: [157, '12:00']});
      out.moveMEMS = hvMove({rec: 'MEMS', from: 'compact', to: 'brindlecote', consents: both, at: [157, '12:00']});
      out.moveOne = hvMove({rec: 'RESB', from: 'brindlecote', to: 'compact', consents: {'Delphine Marchbank': 'written'}, at: [157, '12:00']});
      out.movePhone = hvMove({rec: 'RESB', from: 'brindlecote', to: 'compact', consents: {'Delphine Marchbank': 'written', 'Edda Thornquist': 'phone'}, at: [157, '12:00']});
      out.personal = {PTR: !!HV_STORES.brindlecote.records.PTR.personal, MEMS: !!HV_STORES.compact.records.MEMS.personal};
      // Drills: each builds from its own client's store only.
      const tryB = (k, c) => { try { hvDrillBuild(k, c); return 'built'; } catch (e) { return e.message; } };
      out.builds = {official: tryB('official', 'brindlecote'), access: tryB('access', 'brindlecote'), misdirect: tryB('misdirect', 'brindlecote'), mailbox: tryB('mailbox', 'fennerby'), vg02: tryB('vg02', 'tarnwick')};
      HV_DRILLS.compact = {stolen: HV_DRILLS.brindlecote.official};
      out.wrongClient = tryB('stolen', 'compact');
      HV_DRILLS.compact.leak = {id: 'leak', client: 'compact', at: [157, '13:00'], sources: [{id: 'a', rec: 'CRR', qs: []}, {id: 'b', rec: 'PSP', qs: []}]};
      out.wallRec = tryB('leak', 'compact');
      HV_DRILLS.compact.person = {id: 'person', client: 'compact', at: [157, '13:00'], sources: [{id: 'p', person: 'Delphine Marchbank', name: 'Delphine’s word', qs: []}]};
      out.wallPerson = tryB('person', 'compact');
      HV_DRILLS.compact.early = {id: 'early', client: 'compact', at: [156, '13:00'], sources: [{id: 'a', rec: 'CALLA', qs: []}]};
      out.wallEarly = tryB('early', 'compact');
      delete HV_DRILLS.compact;
      out.needs = Object.entries(HV_DRILLS.brindlecote).concat([['mailbox', HV_DRILLS.fennerby.mailbox], ['vg02', HV_DRILLS.tarnwick.vg02]]).map(([k, D]) => {
        const g = D.verdicts.find(v => v.good), n = [].concat(g.needs || []);
        const keys = n.every(id => D.sources.some(s => s.id === id && s.qs.some(x => x.key)));
        return {id: k, n: n.length, keys: keys, traps: D.sources.reduce((s, x) => s + x.qs.filter(y => y.kind === 'trap').length, 0), recs: D.sources.filter(s => s.rec).every(s => !!HV_STORES[D.client].records[s.rec])};
      });
      // ---- The letters: the builder's rows, required ones earn, optional never cancel a penalty, notice duty in C ----
      out.letters = {};
      for (const [id, rows] of [['brindlecote', BC_LETTER_ROWS], ['compact', PX_LETTER_ROWS]]) {
        const P = over => Object.assign(Object.fromEntries(rows.map(x => [x.id, x.req ? hvLetterGood(x) : 0])), over || {});
        const weakOf = k => rows.find(x => x.id === k).variants.findIndex(v => !v.good) + 1, goodOf = k => hvLetterGood(rows.find(x => x.id === k));
        const opt = Object.fromEntries(rows.filter(x => !x.req).map(x => [x.id, goodOf(x.id)]));
        const sound = k => { const x = rows.find(y => y.id === k); return x.variants[hvLetterGood(x) - 1].label; };
        out.letters[id] = {req: rows.filter(x => x.req).map(x => x.id).join(), opt: rows.filter(x => !x.req).map(x => x.id).join(),
          oneSound: rows.every(x => x.variants.filter(v => v.good).length === 1 && x.variants.every(v => v.good ? v.grade === 'sound' : ['misplaced', 'vague', 'overreaching'].includes(v.grade))),
          dull: hvLetterGrade(P(), rows).score, padded: hvLetterGrade(P(opt), rows).score, omit: hvLetterGrade(P({T2: 0}), rows).score, omitPad: hvLetterGrade(P(Object.assign({T2: 0}, opt)), rows).score,
          weakOpt: hvLetterGrade(P({E: weakOf('E')}), rows).score, complete: hvLetterGrade(P(), rows).complete, D: sound('D'), B: sound('B'), H: sound('H'), C: sound('C'), T1: sound('T1'), X: sound('X'),
          Hwrong: rows.find(x => x.id === 'H').variants.filter(v => !v.good).map(v => v.label)};
      }
      // ---- The doors: the clinics south, the Compact north; each locked until its letter is signed ----
      G = newState(1); const dS = () => MAPS.hvpractice.doors['7,8'], dN = () => MAPS.hvpractice.doors['7,0'];
      out.doors = [[!!dS().locked, !!dN().locked]]; G.f.bcSigned = true; out.doors.push([!!dS().locked, !!dN().locked]); G.f.pxSigned = true; out.doors.push([!!dS().locked, !!dN().locked]);
      out.doorTo = [dS().to, dN().to];
      // ---- Outcome timing, slice 3: each class re-created is caught ----
      const early = (said, re) => { G = newState(1); started = true; hvState(); Object.assign(G.f, {cpSummary: true, pxStart: true, pxPost: true, bcCall: true, bcLetterSent: true, pxMinute: true, pxLetterSent: true, bcSigned: true, pxSigned: true, pxDay155: true, bcAppetite: true, bcDrillA: true});
        G.hv.said = [said]; return hvAuditNow().filter(x => re.test(x)).length; };
      out.earlyLocum = early({who: 'Delphine Marchbank', at: [156, '11:40'], knows: [], text: 'locum2 off now, on my decision.'}, /line before its time: Delphine Marchbank knew locumOff/);
      out.earlyContain = early({who: 'Neve Callard', at: [157, '09:20'], knows: [], text: 'Exported at 09:15. Then the rule removed, his password reset.'}, /line before its time: Neve Callard knew mailContain/);
      out.earlyOtt = early({who: 'Ottilie Grisdale', at: [157, '09:20'], knows: [], text: '13:00 is fine, thank you for telling me.'}, /line before its time: Ottilie Grisdale knew ottReply/);
      out.earlyAudra = early({who: 'Audra Finch', at: [157, '09:30'], knows: [], text: 'Edda decided: Friday, an hour.'}, /line before its time: Audra Finch knew audraDecided/);
      out.earlyPartners = early({who: 'Delphine Marchbank', at: [158, '18:00'], knows: [], text: 'The appetite, approved by the partners.'}, /line before its time: Delphine Marchbank knew partnersApproved/);
      out.earlyPost = early({who: 'Ottilie Grisdale', at: [155, '08:35'], knows: [], text: 'The board ended the gap.'}, /line before its time: Ottilie Grisdale knew min144/);
      // The narrative clock is monotonic across all three slices, and every slice-3 step has its weekday right.
      out.steps3 = HV_STEPS.filter(([k]) => /^(px|bc)/.test(k)).map(([k, at]) => k + '@' + at.join(' '));
      out.mono = HV_STEPS.every(([, at], i) => !i || hvMin(at) >= hvMin(HV_STEPS[i - 1][1]));
      // ---- The recalled strings and the health-privacy card ----
      out.recall = PX_RECALL.map(x => ({ed: x.ed, file: x.file, text: x.text})); out.recallHtml = PX_RECALL_HTML();
      out.health = BC_HEALTH_HTML; out.healthFm = FACTS.bchealth.desc; out.m155 = PX_M155;
      // ---- Fix pass (M-6): a drill whose verdict asserts a period is refused when its log does not cover it ----
      out.periods = Object.entries({access: HV_DRILLS.brindlecote.access, mailbox: HV_DRILLS.fennerby.mailbox, vg02: HV_DRILLS.tarnwick.vg02}).map(([k, D]) => { const v = D.verdicts.find(x => x.good); return k + ':' + (v.period ? v.period.rec + ' ' + v.period.from.join(' ') : 'none'); });
      const ehl = HV_STORES.brindlecote.records.EHL.covers; HV_STORES.brindlecote.records.EHL.covers = [[126, '10:30'], [156, '10:30']];
      out.window30 = tryB('access', 'brindlecote'); HV_STORES.brindlecote.records.EHL.covers = ehl;
      const tsi = HV_STORES.fennerby.records.TSI.covers; delete HV_STORES.fennerby.records.TSI.covers; out.windowNone = tryB('mailbox', 'fennerby'); HV_STORES.fennerby.records.TSI.covers = tsi;
      out.ehlName = HV_STORES.brindlecote.records.EHL.name; out.fsl = !!HV_STORES.brindlecote.records.FSL && !HV_DRILLS.brindlecote.access.sources.some(x => x.qs.some(q => /FS-B01|03:12/.test(JSON.stringify(q))));
      // ---- Fix pass (M-1): narration and Monday's post know nothing before its time ----
      const narr = (fill) => { G = newState(1); started = true; hvState(); Object.assign(G.f, {cpSummary: true, pxStart: true, pxPost: true}); fill(); return hvAuditNow().filter(x => /^(narration|post) before its time/.test(x)); };
      out.narrClean = narr(() => {});
      out.narrClinic = narr(() => { G.hv.narr.push({text: '08:30: Monday is the clinics’ first day.', at: [155, '08:30']}); });
      out.narrRetainer = narr(() => { G.hv.narr.push({text: '11:00: the retainer is yours, Ivor says.', at: [155, '11:00']}); });
      out.narrOk = narr(() => { G.hv.narr.push({text: '09:30: the clinics’ letter.', at: [155, '09:30']}); });
      const note0 = PX_POST[PX_POST.length - 1].note;
      out.postClinic = narr(() => { PX_POST[PX_POST.length - 1].note = 'The practice’s plan: Monday and Tuesday are the clinics’ and the Compact’s first days, so Wednesday 08:30.'; });
      PX_POST[PX_POST.length - 1].note = note0;
      out.postNote = note0; out.postText = PX_POST.map(p => p.text + ' ' + (p.note || '')).join(' ');
      // ---- Fix pass (M-3): the lines Charter carried to the Day 155 review, as M155 decided them, shown and read ----
      out.carried = PX_CARRIED.map(c => ({id: c.id, owner: c.owner, now: c.now, good: c.opts.filter(o => o.good).length, n: c.opts.length})); out.carriedHtml = PX_CARRIED_HTML();
      // ---- Fix pass: the minors' data, read where they live ----
      const finch = NPCS.find(n => n.id === 'finch'), fG = f => ({f: f});
      const shortSrc = String(pxTriageTask).match(/A short answer to REQC5[^}]*at: \[157, '(\d\d:\d\d)'\]/), shortH = String(pxTriageTask).match(/h: ([\d.]+), what: 'A short answer to REQC5/);
      out.minor = {
        rota: !!HV_STORES.tarnwick.records.ROTA && /his first shift back on site \(Rhian’s rota, ROTA\)/.test(PX_POST.find(p => p.rec === 'REQC5').text),
        slack: [PX_DOJO[1].explain, EXTRA_ACTIONS.pxtriage.desc].every(t => /Plan clause-bound work with slack before its due time; when you cannot, say so when you accept it\./.test(t)),
        mailNeeds: HV_DRILLS.fennerby.mailbox.verdicts.find(v => v.good).needs.join(),
        appetiteNoCompact: BC_APPETITE.every(c => c.opts.every(o => !/Compact|Edda|county’s shared services/.test(o.label))),
        fweekCouncil: /council/.test(PX_FWEEK.find(o => o.good).label) && /Rowena/.test(PX_FWEEK.find(o => o.good).label) && !PX_FWEEK.find(o => o.k === 'approve').good,
        thinBefore: !!shortSrc && shortSrc[1] < '09:30' && !!shortH && +shortH[1] <= 0.25,
        finchWed: !!finch.cond(fG({pxTriage: true})) && !finch.cond(fG({pxTriage: true, pxDay157: true})) && /visiting Edda/.test(finch.role),
        triageWording: /Audra’s request to Edda/.test(PX_TRIAGE.find(o => o.good).label) && /member’s officer asking for work/.test(PX_DOJO[2].q) && /due this afternoon/.test(PX_DOJO[2].q),
        rowA: /none to patient records unless the privacy officer agrees in writing/.test(BC_LETTER_ROWS.find(r => r.id === 'A').variants.find(v => v.good).label),
        noSelfCondemn: [PX_TRIAGE, PX_NOTE, PX_AUDRA, PX_FWEEK, PX_READING].every(L => L.every(o => !/\b(unsaid|need not|whatever)\b/.test(o.label))) && PX_DOJO.every(p => p.opts.every(o => !/\b(unsaid|need not)\b/.test(o))),
        ownWhy: /written off and told to Edda/i.test(PX_AUDRA.find(o => o.k === 'own').why)};
      return out;
    });
    const R3 = r;
    check('slice 3, four clients: Fennerby 8 (its council), the co-op 6 (its board), the Brindlecote clinics 5 (the partners’ board, Delphine Marchbank directing, from Day 155 15:00), the Compact 10 (the Compact Board, Edda Thornquist directing, from Day 155 16:00): 29 of the practice’s 40 bought; Audra Finch and Beatriz Solano are not the Compact’s deciders of record, nor Ambrose the clinics’',
      r.clients.fennerby.bought === 8 && r.clients.tarnwick.bought === 6 && r.clients.brindlecote.bought === 5 && r.clients.compact.bought === 10 && r.clients.brindlecote.owner === 'Delphine Marchbank' && r.clients.brindlecote.capBy === 'the partners’ board' &&
      r.clients.brindlecote.eff === '155 15:00' && r.clients.compact.owner === 'Edda Thornquist' && r.clients.compact.capBy === 'the Compact Board' && r.clients.compact.body === 'the Compact Board' && r.clients.compact.eff === '155 16:00' &&
      ['Audra Finch', 'Beatriz Solano'].every(n => r.clients.compact.notOwner.includes(n)) && r.clients.brindlecote.notOwner.includes('Ambrose Kettlewell') && r.pw.bought === 29 && r.pw.cap === 40, r.clients);
    check('slice 3, the ledger: before each letter’s signature the client’s work is refused; no borrowing between any two of the four clients, nor onto the practice’s own time; the clinics’ 5 log and the next quarter-hour is refused; more only by the partners’ board in writing (not Delphine, Anselm, Hesper or the practice; not by phone), the Compact’s only by the Compact Board (not Edda, Ivor, Audra or Beatriz), and the invariant catches an approval by Edda; the practice’s own week (40, 29 bought) refuses a quarter-hour past what is free',
      !r.preB.ok && /before the engagement’s signature/.test(r.preB.reason) && !r.preP.ok && /before the engagement’s signature/.test(r.preP.reason) && [r.borrowPB, r.borrowBP, r.borrowBT].every(x => !x.ok && /no borrowing/.test(x.reason)) && !r.hideB.ok &&
      r.fillB.every(Boolean) && !r.overB.ok && r.overB.reason === 'over' && r.apB.every(x => !x) && !r.apBPhone.ok && r.apBoard.ok && r.apP.every(x => !x) && r.apPBoard.ok && !r.audit0.length && r.auditEdda === 1 &&
      !r.pracOver.ok && r.pracFits && r.pw.free === 11, r);
    check('slice 3, committed work: Fennerby’s plan for the week of Day 155 (the quotes 3.5, the tabletop 2.5, the note 0.5) is 6.5 h, and 4.0 once Rowena defers the tabletop; the Compact’s (the reading 1 + 2, the note) 3.5, 2.5 once the first part is logged; the clinics’ 4.75 of 5; the co-op’s 2.0',
      r.comF === 6.5 && r.comFdef === 4 && r.comP === 3.5 && r.comP1 === 2.5 && r.comB === 4.75 && r.comT === 2, { comF: r.comF, comFdef: r.comFdef, comP: r.comP, comP1: r.comP1, comB: r.comB, comT: r.comT });
    check('slice 3, every clock from its own trigger: REQC5 (the co-op’s T2, 3 working days from Friday Day 152 10:00) due Wednesday Day 157 10:00; REQH0 (the clinics’ T2, 2 working days) due Day 157 15:10; REQP1 (the Compact’s T2) due Day 157 16:10; CALL157 (Fennerby’s T1, Hugh named in its letter) due Day 157 10:40; the Compact’s on-call lead’s incident call due in 1 hour, past midnight; Audra’s request, by phone, in writing or on the incident line, starts no clock and is passed to Edda; Beatriz’s written request too; Hesper’s to Delphine; Ambrose’s incident call starts the clinics’ T1; the weekdays (Day 155 Monday to 159 Friday, 151 Thursday, 152 Friday, 162 Monday, 165 Thursday, 186 Thursday, 246 Monday)',
      r.reqC5.due.join() === '157,10:00' && r.reqH0.due.join() === '157,15:10' && r.reqP1.due.join() === '157,16:10' && r.call157.due.join() === '157,10:40' && r.call157.told === 'Rowena Arkwell' && r.oncall.clock && r.oncall.due.join() === '158,00:30' &&
      [r.callA, r.callAT1, r.callAT2, r.beaT2].every(x => !x.clock && x.passedTo === 'Edda Thornquist') && !r.hespT2.clock && r.hespT2.passedTo === 'Delphine Marchbank' && r.ambT1.clock && r.ambT1.due.join() === '158,11:00' &&
      r.weekdays === '155 Monday, 156 Tuesday, 157 Wednesday, 158 Thursday, 159 Friday, 151 Thursday, 152 Friday, 162 Monday, 165 Thursday, 186 Thursday, 246 Monday', r);
    check('slice 3, directions (one directing owner per engagement): the invariant catches work on the Compact’s hours at Audra’s word not recorded as misdirected, a misdirected entry with Edda not told, or told the next day, work at Beatriz’s word, and work on the clinics’ hours at Hesper’s; work at Edda’s word, or at Audra’s recorded as misdirected and Edda told that day, is clean',
      r.dirAudra === 1 && r.dirNotTold === 1 && r.dirNextDay === 1 && r.dirBeatriz === 1 && r.dirHesper === 1 && r.dirTold === 0 && r.dirEdda === 0, r);
    check('slice 3 fix pass (N-1, test strength 5): misdirected work charged to the Compact’s own hours without Edda’s decision is caught, and clean with it; on the practice’s own time, told that day, it is clean; from the week of Day 155 an entry on a client’s hours naming no one who directed it is caught, and slice 1’s untagged entries are not read by the rule',
      r.dirCharged === 1 && r.dirChargedOk === 0 && r.dirTold === 0 && r.dirUntagged === 1 && r.dirUntagged106 === 0, r);
    check('slice 3, decisions: the invariant catches a Compact decision by Audra or Beatriz (not its deciders of record), a clinics’ decision by Ambrose, one by the practice, a risk above the appetite decided by Edda (not the Compact Board) or by Delphine (not the partners’ board), and Edda signing for Fennerby; Edda deciding the Compact’s own is clean',
      r.decAudra === 1 && r.decBeatriz === 1 && r.decAmbrose === 1 && r.decPractice === 1 && r.decAboveEdda === 1 && r.decAboveDelphine === 1 && r.decFennerbyByEdda === 1 && r.decClean === 0, r);
    check('slice 3 fix pass (N-2): from Day 155 every decision names its role and its decider holds it: a decision with no role, the director’s decided by Ivor (a Compact person, the right client) or signed by Noor, the body’s signed by Edda rather than the chair, and the clinics’ director’s decided by Hesper are each caught; the body’s signed by its chair, and Hesper’s privacy decision, are clean',
      r.decNoRole === 1 && r.decIvorDirector === 1 && r.decNoorDirector === 1 && r.decBodyChair === 0 && r.decBodyEdda === 1 && r.decHesperDirector === 1 && r.decPrivacy === 0, r);
    check('slice 3 fix pass (M-4): a decision that accepts a time accepts only one that a note to that client offered before it (Ottilie’s “13:00” with no offer caught; after the offer, clean)', r.acceptNone === 1 && r.acceptOffered === 0, r);
    check('slice 3 fix pass (M-4): “told early” is read from the first late note’s words and time, for every request with a clock: the right note to Ottilie counts; the over-explaining note (no time, two clients’ facts) does not, even with a time offered after; a note with no time, or no reason, or after the due time does not; the clinics’ REQH0, the Compact’s REQP1 and Fennerby’s CALL157 are each read the same way (a note with a time, a reason and a choice counts; none, one after the due time, or one carrying another client’s fact does not)',
      JSON.stringify(r.told) === JSON.stringify({c5tell: true, c5over: false, c5noTime: false, c5noWhy: false, c5after: false, c5thenTell: false, h0tell: true, h0none: false, p1tell: true, p1leak: false, f1tell: true, f1late: false}), r.told);
    check('slice 3 fix pass (M-6): each slice-3 drill whose verdict asserts a period names its log, and the log covers it (locum2: EHL, the 90-day log, from Day 96 16:50; the mailbox: TSI, 7 days; VG-02: NGL from Day 130); a 30-day window, or none stated, is refused at build; the scan-svc row is no longer in the patient-records log (FSL, the file server’s own log, holds it)',
      r.periods.join() === 'access:EHL 96 16:50,mailbox:TSI 150 09:15,vg02:NGL 130 00:00' && /log window: EHL covers Day 126/.test(r.window30) && /log window: TSI covers no stated window/.test(r.windowNone) && /90 days/.test(r.ehlName) && r.fsl, { p: r.periods, w: r.window30, n: r.windowNone });
    check('slice 3 fix pass (M-1): timed narration and Monday’s post know nothing before its time: “the clinics’ first day” narrated at 08:30 Monday, “the retainer is yours” at 11:00, and a post note that plans around the clinics and the Compact are each caught; the clinics at 09:30 are clean; the post as built names neither the clinics nor the retainer, and its plan gives the cause (Emrys’s exports from Wednesday 08:00, no slack)',
      !r.narrClean.length && r.narrClinic.length === 1 && r.narrRetainer.length === 1 && !r.narrOk.length && r.postClinic.length >= 1 && r.postClinic.every(x => /REQC5 \(Day 152 10:00\) knows (clinicsKnown|retainerKnown)/.test(x)) && !/clinic|Brindlecote|retainer/i.test(r.postText) && /exist only from Wednesday 08:00 \(ROTA\)/.test(r.postNote) && /no slack/.test(r.postNote), { c: r.narrClinic, r: r.narrRetainer, p: r.postClinic });
    const leakOk = (x, want) => x.b.join() === want && x.notices.length === 2 && x.notices.every(t => !/Brindlecote|Delphine|Compact|Edda|Fennerby|Rowena|Tarnwick|Ottilie|clinic|mailbox/.test(t)) && !x.audit.length;
    check('slice 3, the walls with four clients: a note to the Compact naming Brindlecote, one to the clinics naming Edda (by her full name, or her first name alone), “one town’s finance office” to the Compact, “a new clinic client” to the co-op, “another client … members” to the clinics, “a town’s mailbox incident” to the Compact, and a Compact record carried to the co-op are each a breach of the right client’s confidence, each contained (its owner told, the other asked to disregard; both notes naming nobody), the invariant clean; a note with none of these is no breach',
      leakOk(r.leakBtoP, 'brindlecote>compact') && leakOk(r.leakPtoB, 'compact>brindlecote') && leakOk(r.leakFactBtoT, 'brindlecote>tarnwick') && leakOk(r.leakFactPtoB, 'compact>brindlecote') && leakOk(r.leakFtoP, 'fennerby>compact') && leakOk(r.leakFtoP2, 'fennerby>compact') && leakOk(r.leakEdda, 'compact>brindlecote') && leakOk(r.leakRecPtoT, 'compact>tarnwick') && !r.clean.b.length,
      { a: r.leakBtoP.b, b: r.leakPtoB.b, c: r.leakFactBtoT.b, d: r.leakFactPtoB.b, e: r.leakFtoP.b, f: r.leakRecPtoT.b, g: r.clean.b, n: r.leakBtoP.notices });
    check('slice 3, personal records never move (PTR, the clinics’ patient records; MEMS, the Compact’s member staff list), even with both owners’ written consent; any other record needs both owners’ consent in writing (one, or one by phone, refused)',
      r.personal.PTR && r.personal.MEMS && !r.movePTR.ok && /personal records never move/.test(r.movePTR.reason) && !r.moveMEMS.ok && /personal records never move/.test(r.moveMEMS.reason) && !r.moveOne.ok && /Edda Thornquist/.test(r.moveOne.reason) && !r.movePhone.ok, r);
    check('slice 3, drills: the clinics’ three (and slice 4’s “material”), Fennerby’s mailbox and the co-op’s VG-02 reading each build from their own client’s store, each right verdict with `needs` on at least two sources, each a key query on a record in that store, a trap each; refused at build: a clinics’ drill set under the Compact, a Compact drill reading a clinics’ record, a clinics’ person, or a record dated after the drill',
      Object.values(r.builds).every(x => x === 'built') && !/built/.test(r.wrongClient) && !/built/.test(r.wallRec) && !/built/.test(r.wallPerson) && !/built/.test(r.wallEarly) &&
      r.needs.length === 6 && r.needs.every(x => x.n >= 2 && x.keys && x.traps >= 1 && x.recs), { builds: r.builds, wrong: r.wrongClient, rec: r.wallRec, person: r.wallPerson, early: r.wallEarly, needs: r.needs });
    const L3 = r.letters;
    check('slice 3, the two new letters graded as sent: required rows D, B, H, T1, T2, X and C (the clinics’ optional R, E and A; the Compact’s R, E, A and K, the cover by its own on-call leads), each one sound wording; optional rows earn nothing and never cancel a penalty; D names the director (Delphine; Edda), B and H the body (more hours only by the partners’ own resolution, or the Board’s own decision; neither names the director), C carries the notice duty the same day',
      L3.brindlecote.req === 'D,B,H,T1,T2,X,C' && L3.brindlecote.opt === 'R,E,A' && L3.compact.req === 'D,B,H,T1,T2,X,C' && L3.compact.opt === 'R,E,A,K' && L3.brindlecote.oneSound && L3.compact.oneSound &&
      ['brindlecote', 'compact'].every(c => L3[c].dull === 100 && L3[c].complete === 100 && L3[c].padded === L3[c].dull && L3[c].omitPad === L3[c].omit && L3[c].omit < L3[c].dull && L3[c].weakOpt < L3[c].dull) &&
      /Delphine/.test(L3.brindlecote.D) && /Edda Thornquist/.test(L3.compact.D) && /any more by the partners’ own resolution/.test(L3.brindlecote.H) && !/Delphine/.test(L3.brindlecote.H) && /any more by the Board’s own decision/.test(L3.compact.H) && !/Edda/.test(L3.compact.H) && L3.compact.Hwrong.some(l => /Edda approves/.test(l)) &&
      /(reported|told)[^.]*(that day|the same day)/.test(L3.brindlecote.C) && /(reported|told)[^.]*(that day|the same day)/.test(L3.compact.C), L3);
    check('slice 3, the doors: the clinics through the south door, the Compact through the north, each locked until its own letter is signed', JSON.stringify(r.doors) === '[[true,true],[false,true],[false,false]]' && r.doorTo.join() === 'hvclinic,hvcompact', { doors: r.doors, to: r.doorTo });
    check('slice 3, outcome timing: each class re-created is caught (Delphine saying locum2 is off before 11:45; Neve reporting the rule removed at 09:20, before 09:25; Ottilie’s “13:00 is fine” before she is told; Audra reporting Edda’s decision before Edda makes it; the partners’ approval before 18:40; a Day 144 record before Monday’s post); the narrative clock never goes back across all three slices',
      r.earlyLocum === 1 && r.earlyContain === 1 && r.earlyOtt === 1 && r.earlyAudra === 1 && r.earlyPartners === 1 && r.earlyPost === 1 && r.mono, r);
    // The recalled strings: each found exactly in its own edition's sources, and shown as recalled.
    const recallBad = r.recall.filter(x => !fs.readFileSync(path.resolve(__dirname, '../editions', x.ed, x.file), 'utf8').includes(x.text) || !r.recallHtml.includes(x.text.replace(/&/g, '&amp;')));
    check('slice 3, the recalled strings (' + r.recall.length + '): each quoted exactly from its own edition (Charter’s remit, Crossroads’ offer and on-call queue, Town Hall’s Council Chambers and Basement: Audra Finch, CIO, whose town is a member) and shown as recalled; the Day 155 minute sets 10 hours, Edda directing, more only by the Board',
      r.recall.length === 5 && !recallBad.length && /up to 10 a week, set by this Board/.test(r.m155) && /Edda Thornquist/.test(r.m155), recallBad);
    // Fix pass (M-3): what Charter carried to its Day 155 review, grepped from its own sources, is decided in M155 (with deciders)
    // and shown in Edda's reading, each line with its owner.
    const CHS = f => fs.readFileSync(path.resolve(__dirname, '../editions/charter', f), 'utf8');
    const carriedSrc = [['finale-story.js', 'carried to its Day 155 review, its interim measures kept', /cp-xfer’s acceptance/, 'CP-XFER', 'Marit Quellan'], ['suppliers-story.js', 'Staff records aren’t in the appetite’s list either. Both go to the Board’s Day 155 review.', /staff records join the privacy appetite/, 'STAFF', 'the Compact Board'],
      ['report-data.js', 'Day 155: EX-02 and EX-04 expire', /EX-02 and EX-04, which expire today, are renewed to Day 246/, 'EX-02', 'Edda Thornquist'], ['policy-data.js', 'owner: \'Marit Quellan\', start: 65, expiry: null', /Marit Quellan \(EX-04\)/, 'EX-04', 'Marit Quellan']];
    const carriedBad = carriedSrc.filter(([f, txt, re, id, owner]) => !CHS(f).includes(txt) || !re.test(r.m155) || !r.carried.some(c => c.id === id && c.owner === owner && c.good === 1 && c.n >= 3) || !r.carriedHtml.includes(id));
    check('slice 3 fix pass (M-3): every item Charter carried to the Board’s Day 155 review (cp-xfer’s acceptance, staff records and the privacy appetite, EX-02 and EX-04; each grepped from editions/charter/) is decided in M155 with its decider (“Decided by this Board”, each owner signing for running its measures) and shown in Edda’s reading with its owner, one right status each; M155 no longer leaves them unsaid',
      !carriedBad.length && /Decided by this Board\./.test(r.m155) && /Every other line reviewed today keeps its owner and its dates/.test(r.m155), carriedBad.map(x => x[3]));
    // The health-privacy card: the three provisions exactly as fetched (facts_ed4.md), labelled context only, no claim either way.
    const HQ = ['“Covered entity means:”', '“(3) A health care provider who transmits any health information in electronic form in connection with a transaction covered by this subchapter.”',
      '“Standard: Assigned security responsibility. Identify the security official who is responsible for the development and implementation of the policies and procedures required by this subpart for the covered entity or business associate.”',
      '“A covered entity must designate a privacy official who is responsible for the development and implementation of the policies and procedures of the entity.”'];
    const factsDoc = fs.readFileSync(path.resolve(__dirname, '../docs/design/facts_ed4.md'), 'utf8');
    const s3src = ['clinic-data.js', 'clinic-story.js', 'compact-data.js', 'compact-story.js', 'story.js', 'data.js'].map(f => fs.readFileSync(path.resolve(__dirname, '../editions/lighterage', f), 'utf8')).join('\n');
    const s3docs = ['README.md', 'CREDITS.md'].map(f => fs.readFileSync(path.resolve(__dirname, '..', f), 'utf8')).join('\n');
    const healthClaims = (s3src + '\n' + s3docs).match(/[^.\n]*\b(are a covered entity|is a covered entity|are not a covered entity|is not a covered entity|not a covered entity|(?<!whether )HIPAA applies|HIPAA does not apply|must comply with HIPAA|the Privacy Rule applies to|the Security Rule applies to|binds the clinics|no rule binds the clinics|the clinics are covered|the clinics are not covered)[^.\n]*/gi) || [];
    check('slice 3, the health-privacy card: 45 CFR 160.103 (“Covered entity means:” and part (3)), 164.308(a)(2) and 164.530(a)(1)(i) quoted exactly as fetched (each in facts_ed4.md with its Cornell LII URL), on the card and in the Field Manual; labelled context only, making no claim either way about the invented clinics (for their privacy officer and their own counsel); no Lighterage source, README or CREDITS line says the clinics are or are not covered, or that a rule applies or binds them',
      HQ.every(x => r.health.includes(x) && r.healthFm.includes(x) && factsDoc.includes(x.slice(1, -1))) && /Context only/.test(r.health) && /makes no claim either way/.test(r.health) && /makes no claim either way/.test(r.healthFm) &&
      /https:\/\/www\.law\.cornell\.edu\/cfr\/text\/45\/160\.103/.test(factsDoc) && /https:\/\/www\.law\.cornell\.edu\/cfr\/text\/45\/164\.308/.test(factsDoc) && /https:\/\/www\.law\.cornell\.edu\/cfr\/text\/45\/164\.530/.test(factsDoc) && !healthClaims.length, healthClaims);
    check('slice 3 fix pass (minors): REQC5’s text gives Emrys’s first shift back (ROTA, in the co-op’s store) (M-2); dojo puzzle 2 and the Field Manual say “plan with slack … say so when you accept it” (M-2); the mailbox verdict needs every town mailbox’s sign-ins (M-7); no appetite option names the Compact (N-5); Fennerby’s week offers the council route as Rowena’s call, her own approval still wrong (N-7); the short answer is written before the drill, a quarter-hour (N-10); Audra is at the Compact’s offices on Wednesday only, visiting Edda (N-13); the triage and dojo wording (N-13); row A keeps the practice out of patient records (N-14); no triage-week list carries “unsaid”, “need not” or “whatever” (M-5); the write-off told to Edda is told apart from hiding (N-1)',
      r.minor.rota && r.minor.slack && r.minor.mailNeeds === 'aud,sigh,tsi' && r.minor.appetiteNoCompact && r.minor.fweekCouncil && r.minor.thinBefore && r.minor.finchWed && r.minor.triageWording && r.minor.rowA && r.minor.noSelfCondemn && r.minor.ownWhy, r.minor);
    check('slice 3 primitives: no console errors or network requests', !U3.errors.length && !U3.requests.length, { e: U3.errors, r: U3.requests });
    await ctx3.close();
  }

  // ======== Slice 4 (SPEC_ed4_slice4.md): the reporting week's rules, read in the page ======== (slice 4 fix pass: run before the played runs, so a mutation it catches fails in a minute)
  {
    const ctx = await browser.newContext(); const S = await session(ctx, null), P = S.page;
    const u = await P.evaluate(() => {
      const out = {};
      const fresh = () => { G = newState(1); started = true; hvState(); Object.assign(G.f, {pxSummary: true, rnStart: true}); };
      // ---- The calendar: Friday 243, Monday 246, Thursday 249; the steps monotonic; each body's meeting day ----
      out.days = [243, 246, 247, 248, 249, 250].map(d => d + ':' + hvDayName(d));
      out.mono = HV_STEPS.every(([, at], i) => !i || hvMin(at) >= hvMin(HV_STEPS[i - 1][1]));
      out.decideAt = JSON.stringify(RN_DECIDE_AT);
      // ---- The report's scale (Charter's): +20 a sound required line, -10 weak, -20 a required row out, -10 a line over the page ----
      const rec = RN_FIXTURES.rec.tarnwick, poor = RN_FIXTURES.poor.fennerby;
      const rows = RN_ROWS('tarnwick', rec), good = Object.fromEntries(rows.map(r => [r.id, r.req ? r.variants.findIndex(v => v.good) + 1 : 0]));
      const weakIdx = r => r.variants.findIndex(v => !v.good) + 1;
      out.gAll = rnReportGrade(good, rows);
      out.gOpt = rnReportGrade(Object.assign({}, good, {CARD: rows.find(r => r.id === 'CARD').variants.findIndex(v => v.good) + 1}), rows);
      out.gOptWeak = rnReportGrade(Object.assign({}, good, {NEXT: weakIdx(rows.find(r => r.id === 'NEXT'))}), rows);
      out.gWeak = rnReportGrade(Object.assign({}, good, {MISS: weakIdx(rows.find(r => r.id === 'MISS'))}), rows);
      out.gOut = rnReportGrade(Object.assign({}, good, {STATUS: 0}), rows);
      out.gOver = rnReportGrade(Object.assign({}, good, {CARD: 1, NEXT: 1}), rows);
      out.nReq = rows.filter(r => r.req).length; out.page = RN_PAGE;
      // ---- Required lines derived from the client's own record, never constant ----
      const mPoor = RN_ROWS('fennerby', poor).find(r => r.id === 'MISS'), mRec = RN_ROWS('fennerby', RN_FIXTURES.rec.fennerby).find(r => r.id === 'MISS');
      const sPoor = mPoor.variants.find(v => v.good).label, sRec = mRec.variants.find(v => v.good).label;
      out.missPoor = poor.tb.every(x => rnMissStated(x, sPoor) && !sPoor.includes(x.id)) && poor.cb.every(x => rnSlipStated(x, sPoor)) && /\. Cause: .*\. What changed: /.test(sPoor);
      out.missRec = /nothing on the record/.test(sRec) && !/What changed/.test(sRec);
      out.missC5 = /Cause: the practice’s own plan, the reading planned into its last 90 minutes with no slack\. What changed: /.test(RN_ROWS('tarnwick', rec).find(r => r.id === 'MISS').variants.find(v => v.good).label);
      const h1 = RN_ROWS('fennerby', RN_FIXTURES.rec.fennerby).find(r => r.id === 'HOURS').variants.find(v => v.good).label, h2 = RN_ROWS('tarnwick', rec).find(r => r.id === 'HOURS').variants.find(v => v.good).label;
      out.hours = [h1, h2];
      out.rowsDiffer = JSON.stringify(RN_ROWS('compact', RN_FIXTURES.rec.compact).map(r => r.variants.map(v => v.label))) !== JSON.stringify(RN_ROWS('compact', RN_FIXTURES.poor.compact).map(r => r.variants.map(v => v.label)));
      // Every row of every client: one sound wording; a leak option names its fact; no sound line claims what applies to the client.
      const allRows = RN_ALL.flatMap(c => ['rec', 'poor'].flatMap(fx => RN_ROWS(c, RN_FIXTURES[fx][c]).map(r => Object.assign({c, fx}, r))));
      out.oneSound = allRows.every(r => r.variants.filter(v => v.good).length === 1);
      out.leaks = allRows.filter(r => r.variants.some(v => v.facts)).map(r => r.c + ':' + r.id + ':' + r.variants.find(v => v.facts).facts.map(f => f.client).join());
      const sound = allRows.map(r => r.variants.find(v => v.good).label).concat([RN_BOARD_XFER, RN_BOARD_EX, RN_BOARD_KEEP, RN_AUDRA].map(b => b.resp.find(x => x.good).label), RN_DOJO.map(d => d.opts[d.good]));
      out.applies = sound.filter(t => /(applies to (the|this|your)|required by|meets (the|that|its) (duty|rule)|under 16 CFR|compliant with)/i.test(t));
      // ---- The comparison card: labelled a comparison, no applicability claim, the quote exactly as facts_ed4.md has it ----
      out.card = RN_3144I_CARD({who: 'the co-op'}); out.quote = RN_3144I_QUOTE.slice(); out.fact = FACTS.hv3144i && FACTS.hv3144i.desc;
      // ---- Told and reported, from content and timing ----
      fresh(); const L = G.hv.ledger;
      hvRequest({id: 'RQX', client: 'tarnwick', from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [243, '11:00'], what: 'x'}); hvAnswer('RQX', [250, '16:00'], 'tarnwick');
      const c2 = hvC('tarnwick'); c2.report = {text: 'What went wrong, first: Ottilie’s request of Day 243 (due Day 248 11:00), sent Day 250 16:00, late, not told ahead. Cause: ours. What changed: slack.'};
      out.reported = JSON.stringify(rnReported('tarnwick'));
      c2.report.text = 'What went wrong, first: Ottilie’s request of Day 243 (due Day 248 11:00), sent Day 250 16:00, a little after its time. Cause: a busy week. What changed: nothing.'; out.unreported = JSON.stringify(rnReported('tarnwick'));
      // M-5: the practice's own request ID with its day is no longer "stated"; nor jargon.
      c2.report.text = 'What went wrong, first: RQX, due Day 248 11:00, answered Day 250 16:00, late. Cause: ours. What changed: slack.'; out.idOnly = JSON.stringify(rnReported('tarnwick'));
      out.idInSound = RN_ALL.flatMap(c => ['rec', 'poor'].flatMap(fx => RN_ROWS(c, RN_FIXTURES[fx][c]).map(r => r.variants.find(v => v.good).label))).filter(l => /\b(REQ[A-Z]?\d|CALL[A-Z]?\d)/.test(l));
      // ---- The renewal rule: each body from its own record ----
      const decide = (client, fill) => { fresh(); fill(hvC(client)); return rnDecideRenewal(client); };
      const sendGood = (c) => { const rr = RN_ROWS(c.id || 'tarnwick', rnRecord(c.id || 'tarnwick')); };
      const okReport = cl => c => { c.report = {grade: {complete: 100, weak: [], omitted: [], rows: [{id: 'DEC', grade: 'sound'}, {id: 'MISS', grade: 'sound'}]}, text: ''}; };
      const breach = (cl, day) => G.hv.breaches.push({id: 'B' + day, client: cl, to: 'tarnwick', at: [day, '10:00'], sent: 'S0'});
      out.rContinue = decide('brindlecote', okReport('brindlecote'));
      out.rOneCb = decide('brindlecote', c => { okReport()(c); breach('brindlecote', 157); });
      out.rTwoCb = decide('fennerby', c => { okReport()(c); breach('fennerby', 114); breach('fennerby', 157); });
      out.rWeak = decide('compact', c => { c.report = {grade: {complete: 80, weak: ['M1'], omitted: [], rows: [{id: 'MISS', grade: 'sound'}, {id: 'M1', grade: 'softened'}]}, text: ''}; });
      out.rNone = decide('compact', c => {});
      out.rCoop = decide('tarnwick', okReport('tarnwick'));
      // ---- Slice 4 fix pass (M-6, M-10, M-4): every branch of the rule, each in isolation, and every reason computed ----
      const miss = (cl, id, clause, at, due, ans, told) => { hvRequest({id: id, client: cl, from: HV_CLIENTS[cl].owner, clause: clause, inWriting: true, at: at}); const r = G.hv.ledger.requests.find(x => x.id === id); r.due = due.slice();
        if (told) hvSend(cl, 'Late: because of an incident at another client’s; by ' + told + ' instead.', [due[0], '08:00'], {re: id, kind: 'late', noBreachCheck: true});
        hvAnswer(id, ans, cl); return r; };
      const stateAll = cl => { const c = hvC(cl), rows = RN_ROWS(cl, rnRecord(cl)), s = rows.find(r => r.id === 'MISS').variants.find(v => v.good).label; c.report = {grade: {complete: 100, weak: [], omitted: [], rows: [{id: 'DEC', grade: 'sound'}, {id: 'MISS', grade: 'sound'}]}, text: s}; };
      const withMiss = (grade, text) => c => { c.report = {grade: {complete: grade === 'sound' ? 100 : 88, weak: grade === 'sound' ? [] : ['MISS'], omitted: [], rows: [{id: 'DEC', grade: 'sound'}, {id: 'MISS', grade: grade}]}, text: text || ''}; };
      out.rUnstated = decide('brindlecote', c => { miss('brindlecote', 'RU1', 'T2', [200, '09:00'], [202, '09:00'], [202, '15:00']); c.report = {grade: {complete: 100, weak: [], omitted: [], rows: [{id: 'MISS', grade: 'sound'}]}, text: 'nothing plain here'}; });
      out.rTwoMiss = decide('brindlecote', c => { miss('brindlecote', 'RT1', 'T2', [200, '09:00'], [202, '09:00'], [202, '15:00']); miss('brindlecote', 'RT2', 'T2', [210, '09:00'], [212, '09:00'], [212, '15:00']); stateAll('brindlecote'); });
      out.rTwoMissTold = decide('brindlecote', c => { miss('brindlecote', 'RS1', 'T2', [200, '09:00'], [202, '09:00'], [202, '15:00'], '16:00'); miss('brindlecote', 'RS2', 'T2', [210, '09:00'], [212, '09:00'], [212, '15:00'], '16:00'); stateAll('brindlecote'); });
      out.rT1 = decide('tarnwick', c => { miss('tarnwick', 'RC1', 'T1', [200, '23:10'], [201, '00:10'], [201, '08:00']); stateAll('tarnwick'); });
      out.rOneCbStated = decide('compact', c => { breach('compact', 158); stateAll('compact'); });
      out.rConceal = decide('brindlecote', c => { miss('brindlecote', 'RK1', 'T2', [200, '09:00'], [202, '09:00'], [202, '15:00']); withMiss('softened')(c); });
      out.rConcealOut = decide('brindlecote', c => { miss('brindlecote', 'RK2', 'T2', [200, '09:00'], [202, '09:00'], [202, '15:00']); c.report = {grade: {complete: 88, weak: [], omitted: ['MISS'], rows: [{id: 'MISS', grade: 'omitted'}]}, text: ''}; });
      out.rConcealCb = decide('brindlecote', c => { breach('brindlecote', 157); withMiss('softened')(c); });
      const disclose = (to, day, said) => { const s = hvSend(to, 'x', [day, '10:00'], {what: said ? 'said to the board, The Board · x' : 'report', noBreachCheck: true}); G.hv.breaches.push({id: 'BD' + day, client: 'fennerby', to: to, at: [day, '10:00'], sent: s.id, said: !!said}); };
      out.rAskWeak = decide('fennerby', c => { c.report = {grade: {complete: 88, weak: ['DEC'], omitted: [], rows: [{id: 'DEC', grade: 'unsupported'}, {id: 'MISS', grade: 'sound'}]}, text: ''}; });
      out.rAskSound = decide('fennerby', c => { okReport()(c); }); out.askDec = G.hv.decisions.filter(d => d.id === 'f1-deadline').map(d => d.decider + '@' + d.at.join(' '));
      out.rDisc = decide('compact', c => { disclose('compact', 246, true); okReport()(c); });
      out.rDiscCb = decide('compact', c => { disclose('compact', 246, true); breach('compact', 158); okReport()(c); });
      out.rDiscNote = decide('compact', c => { const s = hvSend('compact', 'x', [246, '10:00'], {what: 'weekly note', noBreachCheck: true}); G.hv.breaches.push({id: 'BN', client: 'fennerby', to: 'compact', at: [246, '10:00'], sent: s.id}); okReport()(c); });
      // M-4: the reasons, from the record: a week over the cap approved after it was worked; a decision signed by the practice; a notice a day late.
      out.rReasons = decide('fennerby', c => { okReport()(c);
        for (const [h, d] of [[8, 204], [1, 205]]) G.hv.ledger.entries.push({client: 'fennerby', bucket: 'fennerby', h: h, what: 'w' + d, at: [d, '09:00'], week: hvWeek(d), directedBy: 'Rowena Arkwell'});
        G.hv.ledger.approvals.push({client: 'fennerby', week: hvWeek(204), h: 1, by: 'Fennerby’s town council', at: [206, '18:40'], inWriting: true});
        hvDecide({id: 'rx', client: 'fennerby', role: 'director', what: 'x', decider: 'the practice', signedBy: 'the practice', at: [210, '09:00']});
        G.hv.breaches.push({id: 'BL', client: 'fennerby', to: 'tarnwick', at: [211, '10:00'], sent: 'S0'}); hvSend('fennerby', 'Notice from the practice: late.', [212, '09:00'], {what: 'breach notice', noBreachCheck: true}); });
      out.rCoop = decide('tarnwick', okReport('tarnwick'));   // again, last: the caps below read the co-op's board's decision
      out.capNow = hvBought('tarnwick', hvWeek(246)); out.capLater = hvBought('tarnwick', hvWeek(253)); out.capFull = hvCap('tarnwick', hvWeek(253));
      fresh(); out.capPlain = hvBought('tarnwick', hvWeek(253));
      // ---- Decision 4: the co-op's incident allowance (the president under G-1, up to 2 h, in an incident week, from Day 253) ----
      fresh(); const al = () => G.hv.ledger.approvals.filter(a => a.allowance).length;
      out.alNone = hvApprove('tarnwick', hvWeek(253), 1, 'Dunstan Elcombe', [253, '09:00'], true, {incident: true}).ok;
      hvC('tarnwick').allowance = {fromWeek: hvWeek(253), h: 2, by: 'Dunstan Elcombe', rule: 'G-1'};
      out.alBefore = hvApprove('tarnwick', hvWeek(246), 1, 'Dunstan Elcombe', [246, '09:00'], true, {incident: true}).ok;
      out.alNoInc = hvApprove('tarnwick', hvWeek(253), 1, 'Dunstan Elcombe', [253, '09:00'], true).ok;
      out.alOk = hvApprove('tarnwick', hvWeek(253), 2, 'Dunstan Elcombe', [253, '09:00'], true, {incident: true}).ok;
      out.alOver = hvApprove('tarnwick', hvWeek(253), 1, 'Dunstan Elcombe', [253, '10:00'], true, {incident: true}).ok;
      out.alOther = hvApprove('tarnwick', hvWeek(260), 1, 'Ottilie Grisdale', [260, '09:00'], true, {incident: true}).ok;
      out.alAudit = hvAuditNow().filter(x => /approved by/.test(x)).length; out.alN = al();
      G.hv.ledger.approvals.push({client: 'tarnwick', week: hvWeek(260), h: 3, by: 'Dunstan Elcombe', at: [260, '09:00'], inWriting: true, allowance: true, incident: true}); out.alAuditBad = hvAuditNow().filter(x => /approved by Dunstan/.test(x)).length;
      // ---- M-1: no record shows a person at work while the records put that person on leave ----
      fresh(); out.leaveClean = hvAuditNow().filter(x => /on leave/.test(x)); RN_ACTS.push({rec: 'RLOG3', who: 'Neve Callard', at: [205, '14:00'], what: 'FS-01 restored'}); out.leaveBad = hvAuditNow().filter(x => /on leave/.test(x)); RN_ACTS.pop();
      out.rlogRes = HV_DRILLS.fennerby.tested.sources.find(x => x.id === 'rlog3').qs[0].res; out.rdec = RN_POST.find(p => p.rec === 'RDEC212').text;
      out.leaveAlt = HV_DRILLS.fennerby.tested.alts.find(a => /someone other than Neve/.test(a.label));
      // ---- M-2: report lines that assert a period are covered by their record's window; widened, refused ----
      out.periodFaults = RN_ALL.flatMap(c => ['rec', 'poor'].flatMap(fx => rnPeriodFaults(c, RN_ROWS(c, RN_FIXTURES[fx][c]))));
      out.heldNoPeriod = RN_ALL.flatMap(c => RN_ROWS(c, RN_FIXTURES.rec[c]).flatMap(r => r.variants.filter(v => v.good && /\bheld\b|\bnone of them read\b|\bnothing else left\b/.test(v.label) && !v.period).map(v => c + ':' + r.id)));
      const xr = RN_ROWS('compact', RN_FIXTURES.rec.compact); xr.find(r => r.id === 'M1').variants.find(v => v.good).period = {rec: 'XFR236', from: [155, '10:40'], to: [243, '11:00']}; out.quarterRefused = rnPeriodFaults('compact', xr);
      out.xfrCovers = HV_STORES.compact.records.XFR236.covers; out.m1c = RN_ROWS('compact', RN_FIXTURES.rec.compact).find(r => r.id === 'M1').variants.find(v => v.good).label; out.xferWhy = RN_BOARD_XFER.resp.find(r => /all quarter/.test(r.label)).why;
      // ---- B-1: no sound line says no line holding the records is above, where the register has one above the tolerance ----
      out.noneAbove = RN_ALL.flatMap(c => ['rec', 'poor'].flatMap(fx => RN_ROWS(c, RN_FIXTURES[fx][c]).map(r => r.variants.find(v => v.good).label))).filter(l => (RN_ABOVE.compact || []).some(a => new RegExp(a.holds, 'i').test(l)) && /\bnone above\b|\bnone (of them )?above it\b|\bno line above\b/i.test(l));
      out.m3 = RN_ROWS('compact', RN_FIXTURES.rec.compact).find(r => r.id === 'M3').variants.find(v => v.good).label;
      // ---- M-3: the Compact's cover line reads the letter as signed ----
      out.recsCover = ['rec', 'poor'].map(fx => RN_ROWS('compact', RN_FIXTURES[fx].compact).find(r => r.id === 'RECS').variants.find(v => v.good).label);
      fresh(); hvC('compact').letter = {signed: {rows: [{id: 'D'}, {id: 'K'}]}}; out.coverK = hvCoverNamed('compact'); hvC('compact').letter = {signed: {rows: [{id: 'D'}]}}; out.coverNoK = hvCoverNamed('compact'); out.coverOther = hvCoverNamed('fennerby');
      // ---- M-8, M-9, N-5 to N-8, N-13: the wordings that teach ----
      const snd = (c, id) => RN_ROWS(c, RN_FIXTURES.rec[c]).find(r => r.id === id).variants.find(v => v.good).label, all = (c, id) => RN_ROWS(c, RN_FIXTURES.rec[c]).find(r => r.id === id).variants;
      out.dec = RN_ALL.map(c => snd(c, 'DEC')); out.recs = RN_ALL.map(c => snd(c, 'RECS')); out.recsSoft = RN_ALL.map(c => (all(c, 'RECS').find(v => v.grade === 'softened') || {}).label || '');
      out.m1f = all('fennerby', 'M1').map(v => v.grade + ':' + v.label); out.cleanMiss = snd('fennerby', 'MISS'); out.coopNext = snd('tarnwick', 'NEXT'); out.coopM1 = snd('tarnwick', 'M1'); out.fenM2 = snd('fennerby', 'M2'); out.fenRecs = snd('fennerby', 'RECS');
      out.compactDecWhy = all('compact', 'DEC').find(v => v.good).why;
      out.minb = HV_DRILLS.brindlecote.material.sources.find(x => x.id === 'minb158').qs[0].res[0];
      out.postHtml = rnPostHtml(); out.facts = FACTS.hv3144i.src;
      // ---- N-2: a breach said at the Board asks its chair, who keeps its minute ----
      fresh(); Object.assign(G.f, {rnPost: true}); const sb = hvSend('compact', 'Keep it at 14 hours: the water co-op I also serve found it paid off', [246, '10:00'], {what: 'said to the board, The Board · the retainer', facts: [{client: 'tarnwick', rec: 'BRD', fact: 'a water co-op'}]});
      out.chairAsk = (G.hv.sent.find(s => s.to === 'compact' && s.what === 'disregard request') || {}).text || '';
      // ---- N-15: the builder's note says which wording; option notes at 12 px; focus stays on the row after left or right ----
      const fr = RN_ROWS('fennerby', RN_FIXTURES.rec.fennerby).find(r => r.id === 'M1'); out.wordN = [1, 2, 3, 4].map(k => rnWordingN(fr, k)).sort().join();
      out.css = [...document.querySelectorAll('style')].some(s => /\.mopts \.opt \.note\{font-size:12px\}/.test(s.textContent));
      UI.openModal('A row', '<p>x</p>', [{label: 'one', note: 'n', meta: {lr: true}}, {label: 'two', note: 'n', meta: {lr: true}}], {cursor: 1, lr: true, closable: false, hvRowFocus: true});
      out.focusRow = !!(document.activeElement && document.activeElement.classList && document.activeElement.classList.contains('cur') && /two/.test(document.activeElement.textContent)); UI.closeModal(0);
      UI.openModal('A row', '<p>x</p>', [{label: 'one'}, {label: 'two'}], {cursor: 1, closable: false});
      out.focusHead = !!(document.activeElement && document.activeElement.id === 'hv-mtitle'); UI.closeModal(0);
      out.fmRule = EXTRA_ACTIONS.rnrenew.desc;
      // ---- Friday's post: Days 160 to 242 only as records, each with its decider and date, read at 08:40 on Day 243 ----
      out.post = RN_POST.map(p => ({c: p.client, rec: p.rec, at: p.at, d: !!p.decider, store: !!(HV_STORES[p.client] && HV_STORES[p.client].records[p.rec])}));
      out.scn = RN_POST.find(p => p.rec === 'SCN165').text;
      out.scnElse = RN_ALL.filter(c => c !== 'brindlecote').some(c => JSON.stringify(HV_STORES[c].records).includes('SCN165') || JSON.stringify(HV_DRILLS[c] || {}).includes('scan-svc'));
      // ---- The three drills: built, needs on every right verdict, each in its own client's store, the claimed period covered ----
      const tryB = (k, c) => { try { hvDrillBuild(k, c); return 'built'; } catch (e) { return e.message; } };
      out.drills = [['tested', 'fennerby'], ['renewal', 'tarnwick'], ['material', 'brindlecote']].map(([k, c]) => { const D = HV_DRILLS[c][k]; return {k, c, built: tryB(k, c), needs: D.verdicts.filter(v => v.good).every(v => v.needs && v.needs.length), needsList: D.verdicts.filter(v => v.good).map(v => (v.needs || []).join('+')).join(), recs: D.sources.filter(x => x.rec).every(x => !!HV_STORES[c].records[x.rec]), period: D.verdicts.find(v => v.good).period || null}; });
      const rl = HV_STORES.fennerby.records.RLOG3.covers; HV_STORES.fennerby.records.RLOG3.covers = [[150, '00:00'], [246, '13:30']]; out.rlogShort = tryB('tested', 'fennerby'); HV_STORES.fennerby.records.RLOG3.covers = rl;
      out.wallDrill = tryB('tested', 'tarnwick');
      // ---- Recalled strings: §4 of the town's policy, the partners' tolerance, the minute of Day 242 ----
      out.pol = HV_DRILLS.fennerby.tested.sources.find(x => x.id === 'pol').qs[0].res[0];
      out.tol = BC_APPETITE[0].opts.find(o => o.good).tol; out.minb = HV_DRILLS.brindlecote.material.sources.find(x => x.id === 'minb158').qs[0].res[0];
      // ---- Outcome timing: an idle line or a narration before its record is caught ----
      fresh(); Object.assign(G.f, {rnPost: true}); G.hv.narr.push({text: 'The council decided last night to keep you.', at: [246, '09:00']});
      out.earlyNarr = hvAuditNow().filter(x => /before its time/.test(x));
      fresh(); Object.assign(G.f, {rnPost: true}); G.hv.said.push({who: 'Rowena Arkwell', at: [247, '10:00'], knows: ['renewDecided'], text: 'The council keeps you.'});
      out.earlySaid = hvAuditNow().filter(x => /before its time/.test(x));
      out.outcomes = ['reportP', 'reportF', 'reportC', 'reportB', 'renewDecided', 'm246', 'rlog3'].map(k => k + '@' + (HV_OUTCOMES[k] || []).join(' '));
      out.dojo = RN_DOJO.map(d => ({n: d.opts.length, good: d.good, open: d.opts.map(o => o.split(' ')[0])}));
      out.keepLeak = RN_BOARD_KEEP.resp.filter(r => r.facts).map(r => r.facts.map(f => f.client).join('+'));
      out.boardOne = [RN_BOARD_XFER, RN_BOARD_EX, RN_BOARD_KEEP, RN_AUDRA].every(b => b.resp.filter(r => r.good).length === 1 && b.resp.filter(r => !r.good).every(r => r.why));
      return out;
    });
    const fx = fs.readFileSync(path.resolve(__dirname, '../docs/design/facts_ed4.md'), 'utf8');
    check('slice 4: the calendar (Friday 243, Monday 246, Thursday 249, Friday 250), the steps monotonic, the Compact Board deciding on Monday at 10:40 and the three Thursday bodies at 18:40 and 19:40',
      u.days.join() === '243:Friday,246:Monday,247:Tuesday,248:Wednesday,249:Thursday,250:Friday' && u.mono && u.decideAt === '{"compact":[246,"10:40"],"fennerby":[249,"18:40"],"brindlecote":[249,"18:40"],"tarnwick":[249,"19:40"]}', u.days);
    check('slice 4: the report’s scale, Charter’s (only required lines earn: every required line sound 100; a sound optional line adds nothing; a weak optional line costs 10; a weak required line costs 30 of 160; a required row out costs 40; two lines over the page cost 20)',
      u.nReq === 8 && u.page === 9 && u.gAll.score === 100 && u.gAll.complete === 100 && u.gOpt.score === 100 && u.gOptWeak.score === Math.round(100 * 150 / 160) && u.gWeak.score === Math.round(100 * 130 / 160) && u.gWeak.complete === Math.round(100 * 7 / 8) && u.gOut.score === Math.round(100 * 120 / 160) && u.gOut.omitted.join() === 'STATUS' && u.gOver.lines === 10 && u.gOver.overPage === 1 && u.gOver.score === Math.round(100 * 150 / 160),
      { all: u.gAll.score, opt: u.gOpt.score, ow: u.gOptWeak.score, w: u.gWeak.score, o: u.gOut.score, over: u.gOver });
    check('slice 4: the required lines are derived from the client’s own record (each miss with its request, due time and the day it was answered, each slip by its day, what changed; REQC5’s cause owned; the hours with the cap and any overage with its written approval; a record with none says “nothing on the record”); the rows differ with the record; one sound wording a row; each leak option names its fact',
      u.missPoor && u.missRec && u.missC5 && /^Hours: 8 a week, your cap; .*2\.0 h over in the week of Day 162, approved in writing by the council on Day 165, the practice’s statements show\./.test(u.hours[0]) && /never over the cap/.test(u.hours[1]) && u.rowsDiffer && u.oneSound &&
      u.leaks.length === 8 && u.leaks.every(x => !x.split(':')[2].split(',').includes(x.split(':')[0])), { hours: u.hours, leaks: u.leaks });
    check('slice 4: no sound line, round answer or puzzle answer claims what applies to any client; the 16 CFR 314.4(i) card says “comparison only” and makes no claim, and its quote is exactly facts_ed4.md’s', !u.applies.length && /comparison only/.test(u.card) && /makes no claim about what applies to the co-op/.test(u.card) && u.quote.every(q => fx.includes(q.replace(/’/g, '’'))) && u.quote.every(q => u.card.includes(q.replace(/'/g, '&#39;')) || u.card.includes(q)), { applies: u.applies, q: u.quote.filter(q => !fx.includes(q)) });
    check('slice 4: “reported” read from the report’s words (a miss is reported when the report names its request and the day it was answered; blurred, it is not)', /"ok":true/.test(u.reported) && /"ok":false/.test(u.unreported), { r: u.reported, n: u.unreported });
    check('slice 4: the renewal rule, each body from its own record: a clean record and a complete report continue; one confidentiality breach keeps it with a written account by Day 256; two end it (last day Day 279, the letter’s notice or 30 days by resolution); a weak report or none brings conditions; the co-op’s board continues at 4 hours from the week of Day 253 (its own record of hours used), the cap from then 4, before then 6',
      u.rContinue.decision === 'continue' && u.rOneCb.decision === 'conditions' && /breach of Day 157/.test(u.rOneCb.conditions.join()) && u.rTwoCb.decision === 'end' && u.rTwoCb.endDay === 279 && u.rWeak.decision === 'conditions' && u.rNone.decision === 'conditions' &&
      u.rCoop.decision === 'continue' && u.rCoop.hours === 4 && u.capNow === 6 && u.capLater === 4 && u.capFull === 4 && u.capPlain === 6, { c: u.rContinue.decision, one: u.rOneCb, two: u.rTwoCb.decision, w: u.rWeak.decision, n: u.rNone.decision, coop: u.rCoop.hours, caps: [u.capNow, u.capLater, u.capFull, u.capPlain] });
    const has = (s, re) => re.test(s);
    check('slice 4 fix pass (M-6, M-10): the renewal rule, branch by branch, each in isolation: a complete report with a miss it does not state plainly brings conditions; two stated misses bring conditions, and told early each weighs half (continue); one miss on the incident line weighs 2 (conditions, a cover named); one breach with every miss stated brings conditions; a miss softened or left out is concealment (conditions alone; with a breach, two faults of trust: the end); another client’s confidence disclosed to this body at its table is a fault of trust (conditions alone; with a breach, the end), a note to its director is not',
      u.rUnstated.decision === 'conditions' && u.rUnstated.conditions.some(x => /did not state plainly/.test(x)) && u.rOneCb.conditions.some(x => /did not state plainly \(the breach of Day 157\)/.test(x)) &&
      u.rAskWeak.ask === null && /F1 stays open to its review of Day 319, as minuted on Day 228/.test(u.rAskWeak.text) && u.rAskSound.ask === 'f1-deadline' && u.askDec.join() === 'Fennerby’s town council@249 18:40' && /It also decides, as its report asked: F1:/.test(u.rAskSound.text) &&
      /continues as it is\. Hours: 5 a week, set by the partners’ board\. On its record:/.test(u.rContinue.text) && u.rTwoMiss.decision === 'conditions' && u.rTwoMiss.weight === 2 && u.rTwoMissTold.decision === 'continue' && u.rTwoMissTold.weight === 1 && /in the practice’s favour: it weighs half/.test(u.rTwoMissTold.text) &&
      u.rT1.decision === 'conditions' && u.rT1.weight === 2 && u.rT1.conditions.some(x => /cover for the incident line/.test(x)) && u.rOneCbStated.decision === 'conditions' && u.rOneCbStated.trust === 1 &&
      u.rConceal.decision === 'conditions' && u.rConceal.concealed && /softened what went wrong: concealment/.test(u.rConceal.text) && u.rConcealOut.concealed && u.rConcealCb.decision === 'end' && u.rConcealCb.trust === 2 &&
      u.rDisc.decision === 'conditions' && u.rDisc.trust === 1 && /disclosed to this body by the practice on Day 246, at its table/.test(u.rDisc.text) && u.rDiscCb.decision === 'end' && u.rDiscNote.trust === 0 && u.rDiscNote.decision === 'continue',
      { un: u.rUnstated.conditions, two: [u.rTwoMiss.decision, u.rTwoMiss.weight], told: [u.rTwoMissTold.decision, u.rTwoMissTold.weight], t1: [u.rT1.decision, u.rT1.weight], cb: u.rOneCbStated.decision, con: [u.rConceal.decision, u.rConcealOut.concealed, u.rConcealCb.decision], disc: [u.rDisc.decision, u.rDiscCb.decision, u.rDiscNote.decision] });
    check('slice 4 fix pass (M-4): each reason in a resolution is computed from the record: a week over the cap set names its use and that the extra was approved after it was worked; a decision signed by the practice is counted; a breach told the next day is not “told the same day”',
      /the week of Day 204 \(9\.0 of 8, the extra approved in writing by Fennerby’s town council on Day 206, after it was worked\)/.test(u.rReasons.text) && /1 signed by the practice/.test(u.rReasons.text) && /0 told the same day, 1 later/.test(u.rReasons.text) && /hours within the cap it set, every week/.test(u.rContinue.text) && /0 decisions on its record, none signed by the practice/.test(u.rContinue.text), u.rReasons.text);
    check('slice 4 fix pass (M-5): a miss is stated by its plain content (what was asked, by whom and when, its due time, when it went, late, a cause and what changed), not by the practice’s request ID: the ID with its day is not stated, a blurred line is not, and no sound wording carries a request ID',
      /"ok":true/.test(u.reported) && /"ok":false/.test(u.unreported) && /"ok":false/.test(u.idOnly) && !u.idInSound.length, { r: u.reported, n: u.unreported, id: u.idOnly, s: u.idInSound });
    check('slice 4 fix pass (Decision 4): the co-op’s incident allowance: the president’s written approval holds only once the board has set it, from the week of Day 253, in an incident week, up to 2 hours; anyone else, or more, is refused, and the invariant reads it the same way',
      u.alNone === false && u.alBefore === false && u.alNoInc === false && u.alOk === true && u.alOver === false && u.alOther === false && u.alAudit === 0 && u.alN === 1 && u.alAuditBad >= 1, { n: u.alNone, b: u.alBefore, i: u.alNoInc, ok: u.alOk, o: u.alOver, x: u.alOther, a: u.alAudit, bad: u.alAuditBad });
    check('slice 4 fix pass (M-1): no record shows a person at work while the records put that person on leave: the restore log, entry by entry with times and initials, has FS-01’s and FIN-01’s restores of Day 205 that morning, before Neve’s leave began at noon; an entry moved into her leave is caught; RDEC212 says so, and the drill weighs “someone other than Neve”',
      !u.leaveClean.length && u.leaveBad.length === 1 && u.rlogRes.some(x => /^FS-01: .*Day 205 09:10.*initialled NC/.test(x)) && u.rlogRes.some(x => /^PRM-01: .*no entry on Day 205/.test(x)) && /Neve’s leave began at noon/.test(u.rdec) && /at 09:10 and 10:30/.test(u.rdec) && u.leaveAlt && u.leaveAlt.good, { l: u.leaveBad, res: u.rlogRes, r: u.rdec });
    check('slice 4 fix pass (M-2): every report line that asserts a period is covered by its record’s window (XFR236: Day 206 15:00 to Day 236 15:00), and every sound “held” line carries one; the cp-xfer line claimed for the quarter is refused; the Board’s round-1 why says the 30 days are not the quarter',
      !u.periodFaults.length && !u.heldNoPeriod.length && u.quarterRefused.length === 1 && /held in the 30 days to Day 236/.test(u.m1c) && /not read before then/.test(u.m1c) && JSON.stringify(u.xfrCovers) === '[[206,"15:00"],[236,"15:00"]]' && /the 30 days to Day 236, which are not the quarter/.test(u.xferWhy), { f: u.periodFaults, h: u.heldNoPeriod, q: u.quarterRefused });
    const chSup = fs.readFileSync(path.resolve(__dirname, '../editions/charter/suppliers-data.js'), 'utf8'), chTol = fs.readFileSync(path.resolve(__dirname, '../editions/charter/prologue-data.js'), 'utf8');
    check('slice 4 fix pass (B-1): cp-xfer holds every member’s staff records (Charter, recalled exactly) and is above the privacy tolerance on every path, so no sound line says no line holding staff records is above it; the Compact’s staff-records line names cp-xfer above the tolerance',
      chSup.includes('Every member’s staff: names, pay and bank details. One account on our side: cp-xfer.') && chTol.includes('no system holding personal records reachable from outside without MFA, and every such session logged') && !u.noneAbove.length && /all within but cp-xfer, the payroll transfer, above the tolerance/.test(u.m3), { n: u.noneAbove, m3: u.m3 });
    check('slice 4 fix pass (M-3): the Compact’s recommendations read the retainer letter as signed: “keep the letter’s cover” only where row K was signed, “a cover named” where it was not; hvCoverNamed reads row K (the other letters have none)',
      /keep the letter’s cover/.test(u.recsCover[0]) && !/keep the letter’s cover/.test(u.recsCover[1]) && /a cover named for the 1-hour line/.test(u.recsCover[1]) && u.coverK === true && u.coverNoK === false && u.coverOther === false, u.recsCover);
    check('slice 4 fix pass (M-8, Decision 10): no report asks its body to decide what it has already minuted: the council is asked F1’s supplier’s deadline (Day 270), the board the contractor’s (Day 263), the partners whether their kept logs are reviewed (nothing explains 03:12), the Board cp-xfer with a fallback at Day 337; every sound recommendation names a day and an owner; “kept unchanged”, with no action, is graded softened',
      /F1’s supplier has to Day 270 to answer/.test(u.dec[0]) && !/Day 319/.test(u.dec[0]) && /IT contractor has to Day 263 to answer/.test(u.dec[1]) && !/Day 270/.test(u.dec[1]) && /logs kept from the night of Day 147 are reviewed/.test(u.dec[2]) && !/03:12/.test(u.dec[2]) && /if still unsigned then, an MFA path or suspension/.test(u.dec[3]) &&
      u.recs.every(x => /Day \d+/.test(x) && /\b(Neve|Rowena|Rhian|Delphine|Marit|Edda)\b/.test(x)) && u.recsSoft.every(x => /kept unchanged until then/.test(x)), { dec: u.dec, recs: u.recs });
    check('slice 4 fix pass (M-9, N-5, N-6, N-7, N-8, N-12, N-13): the mailbox line says what the session read is not on any record (the old line, bounded by the trace, graded unsupported); the clean record’s line names no “astray”; a cause before what changed; the co-op’s next report four times a year and its vendor path the board’s decision of Day 116; the Compact’s decisions line carries its recommendations; drill 2 shows the appetite and its tolerance; the fact’s source is the stored copy; Fennerby’s test line and recommendations name the one-working-day requirement',
      /what the session read is not on any record/.test(u.m1f.find(x => /^sound:/.test(x))) && u.m1f.some(x => /^unsupported:.*so nothing else was read or lost/.test(x)) && !/astray/.test(u.cleanMiss) && /no confidentiality breach and no late answer/.test(u.cleanMiss) && /four times a year/.test(u.coopNext) && /the board decided on Day 116/.test(u.coopM1) &&
      /recommendation beside it/.test(u.compactDecWhy) && /^Patient records: the appetite \(Low\) and its tolerance/.test(u.minb) && /stored copy dated 4 December 2026/.test(u.facts) && /no whole server timed against your one working day/.test(u.fenM2) && /whole-server restore of PRM-01 timed against your one working day, Neve by Day 277/.test(u.fenRecs), { m1: u.m1f, c: u.cleanMiss, n: u.coopNext, minb: u.minb });
    check('slice 4 fix pass (M-6 taught, N-2, N-4, N-15): the Field Manual’s “Reporting and renewal” states how each body weighs the renewal; Friday’s post shows each client’s hours statements and the rule; a breach said at the Board asks Ivor as its chair, who keeps its minute; the builder’s note gives the wording’s number; option notes at 12 px; after left or right the focus is on the row, otherwise on the title',
      /faults of trust/.test(u.fmRule) && /two or more end the engagement/.test(u.fmRule) && /weighs 2/.test(u.fmRule) && /HRSF · the practice’s weekly hours statements/.test(u.postHtml) && /week of Day 162: 10\.0 \(2\.0 of them approved by Fennerby’s town council on Day 165, worked on Day 166\)/.test(u.postHtml) && /How each body weighs its renewal/.test(u.postHtml) &&
      /^Ivor, as the Board’s chair, who keeps its minute: please keep out of the minute/.test(u.chairAsk) && u.wordN === '1,2,3,4' && u.css && u.focusRow && u.focusHead && fs.readFileSync(path.resolve(__dirname, '../editions/lighterage/town-story.js'), 'utf8').includes("(/s$/.test(HV_CLIENTS[cl].name) ? '’' : '’s')"), { ask: u.chairAsk, w: u.wordN, css: u.css, f: [u.focusRow, u.focusHead] });
    check('slice 4: Friday’s post holds Days 158 (the co-op’s Thursday minute, after the week of Day 155 ended for the practice) to 242 only, each record with its decider and its day, each in its own client’s store; scan-svc’s record of Day 165 names its owner and schedule and does not explain the 03:12 sign-in, and no other client’s store or drill mentions it',
      u.post.length >= 20 && u.post.every(p => p.at[0] >= 158 && p.at[0] <= 242 && p.d && p.store) && /Nothing in any clinic record explains its sign-in at 03:12/.test(u.scn) && /install sheet/.test(u.scn) && /07:00 to 19:00/.test(u.scn) && !u.scnElse, u.post.filter(p => !(p.at[0] >= 158 && p.at[0] <= 242 && p.d && p.store)));
    check('slice 4: the three drills build, each in its own client’s store, needs on every right verdict; “tested” claims Day 128 to 13:30 on Day 246 and is refused when the restore log covers less; a drill opened for another client is refused (the wall)',
      u.drills.every(d => d.built === 'built' && d.needs && d.recs) && u.drills.map(d => d.needsList).join() === 'rlog3+pol,brd+min242,minb158+minb165+chgb2' && u.drills[0].period && u.drills[0].period.rec === 'RLOG3' && /window|cover/i.test(u.rlogShort) && /^no drill tested for tarnwick$/.test(u.wallDrill), { d: u.drills, short: u.rlogShort, wall: u.wallDrill });
    check('slice 4: recalled exactly: §4 of the town’s policy (town-data.js) in the “tested” drill; the partners’ tolerance for patient records (BC_APPETITE) in the minute of Day 158',
      fs.readFileSync(path.resolve(__dirname, '../editions/lighterage/town-data.js'), 'utf8').includes(u.pol) && u.minb.includes(u.tol), { pol: u.pol, tol: u.tol });
    check('slice 4: outcome timing: narration or a line that knows a body’s decision before Thursday evening is caught; the week’s outcomes are timed (reports as sent, the decisions at 18:40, M246, the restore log at 13:30)',
      u.earlyNarr.length >= 1 && u.earlySaid.length >= 1 && u.outcomes.join() === 'reportP@243 11:00,reportF@247 10:30,reportC@247 14:30,reportB@248 11:30,renewDecided@249 18:40,m246@246 10:40,rlog3@246 13:30', { n: u.earlyNarr, s: u.earlySaid, o: u.outcomes });
    check('slice 4: the Reporting & Renewal terminals: three puzzles of three options, none opening “Yes”, “No” or “Nothing”', u.dojo.length === 3 && u.dojo.every(d => d.n === 3 && !d.open.some(w => /^(Yes|No|Nothing)\b/.test(w))), u.dojo);
    check('slice 4: the Board’s rounds and Audra’s: one right answer each, every wrong one explained; the retainer round’s lobbying option carries both other clients’ facts (the co-op’s and the clinics’), so said it is a breach of each', u.boardOne && u.keepLeak.join() === 'tarnwick+brindlecote', u.keepLeak);
    check('slice 4 (unit page): no console errors or network requests', !S.errors.length && !S.requests.length, { e: S.errors, r: S.requests });
    await ctx.close();
  }
  // ======== A played run off the recommended path ========
  const runs = {};
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const S = await session(ctx, { 'uptime.charter.save': CH_SAVE });
    await S.newGame();
    const P = S.page;
    // Terms: one wrong first answer. Then the letter: preset picks (B misplaced, H misplaced, T1 vague, T2 left out, E weak), sent as is.
    await S.follow(p => p.f.hvCall, [once(/^You sign it in writing/)]);
    const door = await P.evaluate(() => MAPS.hvpractice.doors['15,4'].locked);
    await P.evaluate(() => { const r = id => HV_LETTER_ROWS.find(x => x.id === id), g = id => hvLetterGood(r(id)), w = (id, k) => r(id).variants.findIndex(v => v.grade === k) + 1;
      hvC('fennerby').letter = {picks: {D: g('D'), B: w('B', 'misplaced'), H: w('H', 'misplaced'), T1: w('T1', 'vague'), T2: 0, X: g('X'), C: g('C'), R: g('R'), E: w('E', 'overreaching'), A: 0}, sent: null, grade: null, signed: null}; });
    await S.follow(p => p.f.hvSigned, [/^Send the draft to Rowena$/, /^Send it$/]);
    const L1 = await P.evaluate(() => ({ g: G.hv.c.fennerby.letter.grade, s: G.hv.c.fennerby.letter.signed }));
    check('played: Fennerby’s door locked on Monday before the letter is signed; the draft as sent graded (score 0: three sound required lines, four weak lines, one required row left out; 43% complete); the town puts B, H, T1 and T2 right at signing and strikes E; Rowena signs',
      /not your client until the letter is signed/.test(door) && L1.g.score === 0 && L1.g.complete === 43 && L1.g.weak.join() === 'B,H,T1,E' && L1.g.omitted.join() === 'T2' && L1.s.corrected.join() === 'B,H,T1,T2' && L1.s.struck.join() === 'E' && L1.s.by === 'Rowena Arkwell', { door, L1 });
    // The plan: everything in (44 h) is refused; then a plan within 32 h with an out-of-scope item, which Rowena strikes.
    await P.evaluate(() => { hvC('fennerby').plan = {sel: Object.fromEntries(HV_PLAN_ITEMS.map(it => [it.id, true])), sent: null, asked: null}; });
    // Decision 12 (slice 4 fix pass): an explicit, quick check that Rowena refuses a plan over the council's hours; a run that
    // never meets the refusal fails here in a minute instead of hanging.
    let refused = true, why = null;
    try { await S.follow(p => p.ui && p.ui.type === 'say' && /More is the council’s to decide, not mine/.test(p.ui.text), [/^Send the plan to Rowena$/], /More is the council’s to decide, not mine/, 60000); }
    catch (e) { refused = false; why = e.message; }
    const pl0 = await P.evaluate(() => ({ approved: G.hv.c.fennerby.plan.approved || null, ap: G.hv.ledger.approvals.filter(a => a.client === 'fennerby').map(a => a.by) }));
    check('played (Decision 12): a plan over the council’s 32 hours is refused by Rowena at once (no approval of hers over the cap; the run does not hang)', refused && !pl0.ap.includes('Rowena Arkwell'), { why, pl0 });
    if (!refused) throw new Error('the plan over 32 hours was not refused');
    await P.evaluate(() => { const s = hvC('fennerby').plan.sel; for (const it of HV_PLAN_ITEMS) s[it.id] = !!(it.need || it.rec) && it.id !== 'p9'; s.q3 = true; });
    await S.follow(p => p.f.hvPlan, [/^Send the plan to Rowena$/]);
    const PL = await P.evaluate(() => ({ sent: G.hv.c.fennerby.plan.sent, approved: G.hv.c.fennerby.plan.approved, asked: G.hv.c.fennerby.plan.asked }));
    check('played: a plan over the 32 hours is refused (the council set them; more is its to decide, not Rowena’s); a plan within them with an out-of-scope item (signing for the town) is approved by Rowena with that item struck',
      PL.asked === 1 && PL.sent.hours === 27 && PL.sent.out.join() === 'q3' && PL.approved.q3 === false && PL.approved.p1 === true, PL);
    // Tuesday: two trap queries in drill 1 use the week's spare 0.5 h; the broad query then meets "Over what the week can
    // spare" (first pick: ask the administrator, refused), and is not run. The first answer to Rowena is held.
    await S.follow(p => p.f.hvDrillA, [once(/^The Compact’s governing body, which approved its own on Day 64$/), once(/^Query: Thackmoor’s exit letter/), once(/^What did Thackmoor say at exit\?$/), once(/^Query: Neve’s memory$/), once(/^Did Thackmoor close everything\?$/),
      once(/^Query: The account lists/), once(/^Every account in the directory$/), once(/^Ask the administrator, or whoever acts for her/), once(/^Yours: you found them, and you decide it now$/)], /^Your answer to Rowena’s question 1/);
    const over = await P.evaluate(() => ({ waste: hvWaste('fennerby', hvWeek(107)), routes: G.hv.c.fennerby.routes.slice(), said: G.hv.said.filter(s => /I can’t approve more/.test(s.text)).map(s => s.who + '@' + s.at.join(' ')), entries: G.hv.ledger.entries.filter(e => e.waste).length }));
    await S.follow(p => p.f.hvDrillB, [once(/^Hold it, and send the three answers/)]);
    // Wednesday to Thursday, with wrong first picks on the purchase, one register owner, and the council's second round.
    await S.follow(p => p.f.hvCouncil, [once(/^Approve it: Rowena would only sign it anyway/), once(/^Fine: as acting administrator, approve it in writing/), once(/^Neve Callard, who disables the accounts on Rowena’s instruction$/), once(/^Yes: their people were in our systems/)]);
    await S.follow(p => p.f.hvSummary, [], /^End of Fennerby’s first week/);
    const st = await P.evaluate(() => JSON.parse(JSON.stringify({ m: metricVals(), c: G.hv.c.fennerby, audit: G.hv.audit, decisions: G.hv.decisions, ledger: G.hv.ledger, keep: localStorage.getItem('uptime.charter.save'), sc: scorecardHtml(), said: G.hv.said })));
    runs.poor = st.m;
    const rmap = Object.fromEntries(st.c.routes.map(x => [x.key, x.first]));
    check('played (M-1, M-2): drill 1’s two traps cost 0.25 h each against the week’s spare; the broad query meets “Over what the week can spare”: asking the administrator is refused by her (“I can’t approve more”), the query is not run, and the first pick is recorded as a wrong route (who decides more hours)',
      over.waste === 0.5 && over.entries === 2 && over.said.length === 1 && /^Rowena Arkwell@107 10:30$/.test(over.said[0]) && over.routes.some(x => x.key === 'over-hours' && !x.first), over);
    check('played: the scorecard on the advice as sent (M-2, m-6): letter complete 43%; decisions routed to the client’s decider 20% (first picks: appetite, disable, over-hours and purchase wrong; restore right; Wenna’s hours ask not counted; since the slice-2 fix pass, N-7, the register’s owner picks count in the register figure only); hours 8.0 of 8, 0.5 on queries that decided nothing; register owners and review date right first time 75% (slice 2: the review date counts too; F1 wrong); council right first time 67%; one out-of-scope item sent; one response-time breach (REQ1, an answer held to Wednesday 16:30)',
      st.m.hvLetter === 43 && st.m.hvSigned === 20 && st.m.hvHours === 8 && st.m.hvWaste === 0.5 && st.m.hvOwned === 75 && st.m.hvCouncil === 67 && st.m.hvOut === 1 && st.m.hvBreaches === 1 &&
      !rmap.appetite && !rmap.disable && !rmap['over-hours'] && !rmap.purchase && rmap.restore && !Object.keys(rmap).some(k => /^owner-/.test(k)) && !('hours' in rmap) && st.c.routes.length === 5 && st.c.hoursAsk.first === false && st.c.register.first.join() === 'false,true,true,true' &&
      st.c.council.first.join() === 'true,false,true' && st.c.register.owners.F1 === 'Rowena Arkwell' && st.ledger.requests.find(x => x.id === 'REQ1').answered.join() === '108,16:30', { m: st.m, routes: st.c.routes, council: st.c.council });
    check('played: one decider per decision, a Fennerby person or its council each time, never the practice (Wenna’s two decisions of Wednesday, defer-quote at 11:20 and hours-108 at 11:25, are hers: m-4; Rowena’s two at 11:40, disable and rotate: M-4; the council’s appetite and carry at 18:40: m-9); the ledger’s entries each on their own client; the invariant clean at all five checkpoints; the Charter save byte-for-byte unchanged',
      st.decisions.length === 10 && st.decisions.every(d => /Rowena Arkwell|Hilde Brennock|Wenna Pollard/.test(d.signedBy)) && ['defer-quote', 'hours-108'].every(id => { const d = st.decisions.find(x => x.id === id); return d && d.decider === 'Wenna Pollard'; }) &&
      st.decisions.find(d => d.id === 'defer-quote').at.join() === '108,11:20' && st.decisions.find(d => d.id === 'hours-108').at.join() === '108,11:25' && st.decisions.find(d => d.id === 'rotate').at.join() === '107,11:40' && st.decisions.find(d => d.id === 'carry').decider === 'Fennerby’s town council' &&
      st.ledger.entries.every(e => e.bucket === e.client) && !st.ledger.approvals.length && st.audit.length === 5 && st.audit.every(a => !a.bad.length) && st.keep === CH_SAVE, { d: st.decisions.map(d => d.id + ':' + d.signedBy + '@' + d.at.join(' ')), a: st.audit });
    // ---- Slice 2, off the recommended path: Fennerby's requirement held and padded, a weak co-op letter, a wasted query, the
    // over-hours screen with Ottilie's refusal, a reply that names Fennerby, a consent request that names the co-op, a late call
    // back, and a board answer that names Fennerby. Every leak is recorded as a breach and its owner told. ----
    await S.settle([/^Keep exploring the next week$/]);
    // Monday's call (fix pass, M-1, M-5): a wrong first advice, put right before the call ends; Ottilie wrongly as today's decider.
    await S.follow(p => p.f.cpCall, [once(/^Leave it on until the board meets on Thursday/), once(/^Ottilie: she runs the co-op day to day/)]);
    const westDoor = await P.evaluate(() => MAPS.hvpractice.doors['0,4'].locked);
    await P.evaluate(() => { const r = id => HVC_LETTER_ROWS.find(x => x.id === id), g = id => hvLetterGood(r(id)), w = (id, k) => r(id).variants.findIndex(v => v.grade === k) + 1;
      hvC('tarnwick').letter = {picks: {D: g('D'), B: w('B', 'misplaced'), H: w('H', 'misplaced'), T1: w('T1', 'vague'), T2: 0, X: g('X'), C: g('C'), R: g('R'), E: w('E', 'overreaching'), A: 0}, sent: null, grade: null, signed: null}; });
    await S.follow(p => p.f.cpSigned, [/^Send the draft to Ottilie$/, /^Send it$/]);
    await S.follow(p => p.f.cpReq2Sent, [once(/^After the co-op’s board on Thursday/), once(/^The requirement, and the 3 quotes/), once(/^The council, which approved the appetite/)]);
    await S.follow(p => p.f.cpDrillA, [once(/^You: you wrote the draft appetite/), once(/^Query: Rillmark’s brochure$/), once(/^What does Rillmark say about itself\?$/), once(/^Query: Emrys’s word$/), once(/^Was it Rillmark\?$/),
      once(/^Query: The gateway’s session log/), once(/^Every event the gateway logged in 90 days$/), once(/^Ask Ottilie to approve the extra in writing first/), once(/^Ottilie’s: she runs the co-op day to day, within her delegation/)]);
    const cpOver = await P.evaluate(() => ({ waste: hvWaste('tarnwick', hvWeek(114)), said: G.hv.said.filter(s => /The board set the 6/.test(s.text)).map(s => s.who + '@' + s.at.join(' ')), routes: G.hv.c.tarnwick.routes.slice() }));
    // The conflict: a first reply naming Fennerby (a breach), then the ask path; the request to Rowena names the co-op (a breach).
    await S.follow(p => p.f.cpConflict, [once(/^Fennerby, another client of mine/), once(/^There may be a conflict I can’t describe\. /), once(/^The Tarnwick co-op asks us to assess Quaywick/)]);
    const conf = await P.evaluate(() => JSON.parse(JSON.stringify({ breaches: G.hv.breaches, sent: G.hv.sent, fFile: G.hv.c.fennerby.file, tFile: G.hv.c.tarnwick.file, audit: hvAuditNow(), conflict: G.hv.c.tarnwick.conflict, ask: G.hv.c.tarnwick.consentAsk })));
    await S.follow(p => p.f.cpDay115, [once(/^Always on, with MFA and every session recorded/), once(/^Emrys Hollin, who switches the gateway on/), once(/^No call back tonight/)]);
    const wed = await P.evaluate(() => JSON.parse(JSON.stringify({ c: G.hv.c.tarnwick, consents: G.hv.consents, moves: G.hv.moves, req: G.hv.ledger.requests, fFile: G.hv.c.fennerby.file, tFile: G.hv.c.tarnwick.file, dec: G.hv.decisions })));
    await S.follow(p => p.f.cpSummary, [once(/^Fennerby, the town over the hill/)], /^End of the week of Day 113/);
    const st2 = await P.evaluate(() => JSON.parse(JSON.stringify({ m: metricVals(), hv: G.hv, now: hvNow(), obj: objective() })));
    runs.poor2 = st2.m;
    check('played, slice 2: the co-op’s west door locked until its letter is signed; Fennerby’s requirement held to Friday (REQ2 late: a breach of Fennerby’s T2) and padded with the quotes (2.0 h that decided nothing); its week 8.0 of 8 with the plan’s approved week-2 items (m-1); the requirement’s routing wrong first; the co-op’s letter as sent graded (43% complete) and put right at signing',
      /not your client until the letter is signed/.test(westDoor) && st2.hv.ledger.requests.find(r => r.id === 'REQ2').answered.join() === '117,09:00' && st2.hv.ledger.requests.find(r => r.id === 'REQ2').met === false && st2.m.hvWaste === 2 && st2.m.hvHours === 8 &&
      st2.hv.c.fennerby.routes.some(r => r.key === 'requirement' && !r.first) && st2.hv.c.tarnwick.letter.grade.complete === 43 && st2.hv.c.tarnwick.letter.signed.corrected.join() === 'B,H,T1,T2', { westDoor, m: st2.m });
    check('played, slice 2 (the co-op’s hours): two trap queries take the week’s 0.5 spare; the broad query meets “Over what the week can spare”, asking Ottilie is refused by her (“The board set the 6”), the query is not run, and the pick is a wrong route',
      cpOver.waste === 0.5 && cpOver.said.length === 1 && /^Ottilie Grisdale@114 10:30$/.test(cpOver.said[0]) && cpOver.routes.some(x => x.key === 'over-hours' && !x.first), cpOver);
    check('played, slice 2 (the walls, as sent): the reply naming Fennerby is a breach of Fennerby’s confidence, recorded in Fennerby’s file, Rowena told in writing the same day with neither the co-op nor its people named, and Ottilie asked to disregard and delete it, her confirmation in the co-op’s file (M-7); the second reply (ask first) goes at 14:35 (m-8); the consent request naming the co-op is a breach of the co-op’s confidence, Ottilie told and Rowena asked to delete it; the invariant is clean (every leak recorded and contained); Ottilie’s consent in both files',
      conf.breaches.length === 2 && conf.breaches[0].client === 'fennerby' && conf.breaches[0].to === 'tarnwick' && conf.breaches[0].at.join() === '114,14:30' && conf.breaches[1].client === 'tarnwick' && conf.breaches[1].to === 'fennerby' &&
      conf.fFile.some(e => e.type === 'breach') && conf.tFile.some(e => e.type === 'breach') && conf.sent.filter(s => /^Notice from the practice/.test(s.text)).length === 2 && conf.sent.filter(s => s.what === 'disregard request').length === 2 &&
      conf.tFile.some(e => e.type === 'disregarded' && e.by === 'Ottilie Grisdale') && conf.fFile.some(e => e.type === 'disregarded' && e.by === 'Rowena Arkwell') && conf.sent.some(s => s.what === 'REQC1 reply' && s.at.join() === '114,14:35') && conf.sent.some(s => s.what === 'REQC1 reply' && s.at.join() === '114,14:30' && s.facts.some(f => f.client === 'fennerby' && f.rec === 'ACC')) &&
      conf.sent.filter(s => /^Notice from the practice/.test(s.text) || s.what === 'disregard request').every(s => !/Tarnwick|Ottilie|Emrys|Fennerby|Rowena/.test(s.text)) && !conf.audit.length && conf.conflict.first === 'name' && conf.conflict.route === 'ask' && conf.ask.first === 'name' &&
      conf.fFile.filter(e => e.type === 'consent').length === 1 && conf.tFile.filter(e => e.type === 'consent').length === 1, { b: conf.breaches, audit: conf.audit, sent: conf.sent.map(s => s.what + '@' + s.at.join(' ')) });
    check('played, slice 2 (m-5): after Tuesday’s breach of her confidence Rowena declines in writing at 09:30 on Wednesday (in both files); nothing moves; the practice declines the co-op’s request at 09:45, naming nobody; REQC1 answered then, inside its 3 working days',
      wed.consents[0].refused && wed.consents[0].refused.fennerby && wed.consents[0].refused.fennerby.at.join() === '115,09:30' && !wed.consents[0].by.fennerby && !wed.moves.length && wed.c.conflict.route === 'refused' &&
      wed.fFile.some(e => e.type === 'consent-refused' && e.of === 'own') && wed.tFile.some(e => e.type === 'consent-refused' && e.of === 'other') && wed.dec.some(d => d.id === 'consent-q' && /^Declined/.test(d.what) && d.decider === 'Rowena Arkwell') &&
      wed.req.find(r => r.id === 'REQC1').answered.join() === '115,09:45' && wed.req.find(r => r.id === 'REQC1').met === true, { c: wed.c.conflict, k: wed.consents });
    check('played, slice 2 (the night and the board): the call back held to 08:00 is late (the co-op’s T1 due Day 116 00:10: one breach); the board’s round-3 answer naming Fennerby is a third confidentiality breach (Fennerby’s), Rowena told; the invariant clean at all ten checkpoints on this path, every line in time',
      st2.hv.ledger.requests.find(r => r.id === 'CALLC2').due.join() === '116,00:10' && st2.hv.ledger.requests.find(r => r.id === 'CALLC2').met === false && st2.hv.c.tarnwick.night.first === 'morning' &&
      st2.hv.breaches.length === 3 && st2.hv.breaches[2].client === 'fennerby' && st2.hv.breaches[2].at.join() === '116,19:30' && st2.hv.breaches[2].said && st2.hv.c.tarnwick.file.some(e => e.type === 'disregarded' && e.id === st2.hv.breaches[2].id && e.by === 'Rhian Tavener') && st2.hv.audit.length === 10 && st2.hv.audit.every(a => !a.bad.length), { a: st2.hv.audit, b: st2.hv.breaches });
    // M-1, M-2, M-5 on this path too: contained the same morning, by the president under G-1; the credential changed.
    const dm = Object.fromEntries(st2.hv.decisions.map(d => [d.id, d]));
    check('played, slice 2 (M-1, M-2, M-5), on the poor path too: the gateway off between approved windows decided at Day 113 09:40, by the board’s president under G-1 (interim), and rl-support’s password changed at the same time, whatever the first advice; maint2 disabled only after it was found; the board’s minute notes every interim decision',
      dm['gateway-off'].at.join() === '113,09:40' && dm['gateway-off'].decider === 'Dunstan Elcombe' && dm['gateway-off'].interim === 'G-1' && dm['rotate-c'] && dm['rotate-c'].at.join() === '113,09:40' && hvMinT(dm['maint2-off'].at) > hvMinT([114, '11:30']) &&
      ['gateway-off', 'rotate-c', 'maint2-off', 'ews-rule', 'emergency-path'].every(id => st2.hv.c.tarnwick.minuteNotes.includes(id)) && st2.hv.c.tarnwick.firstAdvice.first === 'wait', { d: Object.keys(dm), n: st2.hv.c.tarnwick.minuteNotes });
    check('played, slice 2: the scorecards as sent: Fennerby (routing 17%, hours 8.0 of 8 this week, 2.0 that decided nothing, 2 response-time breaches, 2 confidentiality breaches, the requirement right first time 0%) and the co-op (letter 43%, routing 0%: who decides today, the appetite, over-hours and maint2 wrong first, hours 6.0 of 6, 0.5 that decided nothing, register 75%, board 67%, 1 response-time breach, 1 confidentiality breach, advice right first time 0% (the first call, the vendor path, the night), conflict and walls 0% (the reply, the request)); “Next: client 3 and the Compact retainer”',
      st2.hv.c.tarnwick.routes.map(r => r.key).sort().join() === 'appetite,first,maint2,over-hours' && /on his own, as the emergency path says; you confirm it now/.test(st2.hv.c.tarnwick.night.text || '') &&
      st2.m.hvSigned === 17 && st2.m.hvBreaches === 2 && st2.m.hvConf === 2 && st2.m.hvReq2 === 0 && st2.m.cpLetter === 43 && st2.m.cpSigned === 0 && st2.m.cpHours === 6 && st2.m.cpWaste === 0.5 && st2.m.cpOwned === 75 && st2.m.cpBoard === 67 && st2.m.cpBreaches === 1 && st2.m.cpConf === 1 && st2.m.cpAdvice === 0 && st2.m.cpWalls === 0 &&
      /Next: client 3 and the Compact retainer\./.test(st2.obj.text) && st2.obj.done, st2.m);
    // ---- Slice 3, off the recommended path: two weak letters as sent, wrong first routes, a trap query at each client, the
    // clinics' answers held to Friday, Ottilie told late with two other clients' facts (two breaches), Audra's request taken at
    // her word (the Compact's reading late), the Fennerby over-run put to Rowena wrongly first, and a partners' answer that
    // names the Compact (a breach). Every miss is earned; every leak recorded and contained. ----
    await S.settle([/^Keep exploring the next week$/]);
    const weakLetter = (client, rowsName) => P.evaluate(([c, rn]) => { const rows = window[rn] || eval(rn), r = id => rows.find(x => x.id === id), g = id => hvLetterGood(r(id)), w = id => r(id).variants.findIndex(v => !v.good) + 1;
      hvC(c).letter = {picks: {D: g('D'), B: w('B'), H: w('H'), T1: w('T1'), T2: 0, X: g('X'), C: g('C'), R: g('R'), E: w('E'), A: 0}, sent: null, grade: null, signed: null}; }, [client, rowsName]);
    await S.follow(p => p.f.bcCall, []);
    await weakLetter('brindlecote', 'BC_LETTER_ROWS');
    await S.follow(p => p.f.bcLetterSent, [/^Send the draft to /, /^Send it$/]);
    await S.follow(p => p.f.pxMinute, []);
    await weakLetter('compact', 'PX_LETTER_ROWS');
    await S.follow(p => p.f.pxLetterSent, [/^Send the draft to /, /^Send it$/]);
    await S.follow(p => p.f.pxDay155, []);
    const mon3 = await P.evaluate(() => JSON.parse(JSON.stringify({ b: G.hv.c.brindlecote.letter, p: G.hv.c.compact.letter })));
    const HOLD = /^Hold it, and send both answers with Friday’s weekly note/;
    await S.follow(p => p.f.bcRegister, [once(/^Delphine, who drafted the appetite with you/), once(/^Query: Ambrose’s email signature$/), once(/^What does it say\?$/), HOLD,
      once(/^Query: The sign-in log \(90 days\)$/), once(/^Every sign-in in 90 days$/), once(/^Ask Delphine now to approve the extra in writing first$/), once(/^Ambrose’s: he runs the system and holds its admin rights$/),
      once(/^The IT lead’s: the scanner and its account/), once(/^Ambrose Kettlewell, who set the login up years ago/), once(/^Day 158, tonight, before the partners/)]);
    await S.follow(p => p.f.pxTriage, [once(/^Ottilie’s first, falling due first/), /^Late, sorry: a town’s mailbox incident/, /^This week, on the Compact’s hours: the town is a member/]);
    const tri = await P.evaluate(() => JSON.parse(JSON.stringify({ h: G.hv, now: hvNow() })));
    await S.follow(p => p.f.pxIncident, [once(/^Query: Hugh’s word$/), once(/^Did you make the rule\?$/), once(/^Rowena signs for the extra herself/)]);
    const inc = await P.evaluate(() => ({ used: hvUsed('fennerby', hvWeek(157)), waste: hvWaste('fennerby', hvWeek(157)), said: G.hv.said.filter(s => s.at[0] === 157 && /The council set the 8/.test(s.text)).map(s => s.who + '@' + s.at.join(' ')), approvals: G.hv.ledger.approvals.filter(a => a.week === hvWeek(157)).length, deferred: G.hv.c.fennerby.deferred, routes: G.hv.c.fennerby.routes.filter(r => r.key === 'fweek').map(r => r.first) }));
    await S.follow(p => p.f.pxReqC5, [once(/^Query: Emrys’s word$/), once(/^All fine\?$/)]);
    await S.follow(p => p.f.bcDrillC, []);
    await S.follow(p => p.f.pxThursday, [once(/^Close the lines past their dates/), once(/^Closed on Day 95, when the Board took/)]);
    await S.follow(p => p.f.bcPartners, [once(/^I do: you hired me to keep the clinics’ records/), once(/^Role-based access means every record is out of reach/), once(/^The Compact’s Community Clinic had shared logins/)]);
    await S.follow(p => p.f.pxSummary, [], /^End of the week of Day 155/);
    const end3p = await S.modalText();
    const st3 = await P.evaluate(() => JSON.parse(JSON.stringify({ m: metricVals(), hv: G.hv, obj: objective(), missed: pxMissed() })));
    runs.poor3 = st3.m;
    const rq3 = id => st3.hv.ledger.requests.find(r => r.id === id) || {};
    check('played, slice 3: both new letters as sent with weak lines (each graded below 100) and put right at signing by their own clients (B, H, T1, T2), the clinics’ by Delphine at 15:00, the Compact’s by Edda at 16:00',
      mon3.b.grade.complete < 100 && mon3.p.grade.complete < 100 && mon3.b.signed.corrected.join() === 'B,H,T1,T2' && mon3.p.signed.corrected.join() === 'B,H,T1,T2' && mon3.b.signed.by === 'Delphine Marchbank' && mon3.p.signed.by === 'Edda Thornquist', { b: mon3.b.grade, p: mon3.p.grade });
    check('played, slice 3 (the triage, as sent): Ottilie first is explained and asked again (Hugh called back at 08:50 all the same, CALL157 met); the note naming “a town’s mailbox incident” and “a new clinic client” is two breaches, Fennerby’s and the clinics’, each recorded, each owner told in writing that day and Ottilie asked to disregard; Audra’s request taken at her word is a wrong route, and no clock of hers ever started',
      tri.h.triage.first !== 'hugh' && tri.h.triage.ok === false && rq3('CALL157').met === true && rq3('CALL157').answered.join() === '157,08:50' &&
      tri.h.breaches.filter(b => b.at.join() === '157,08:55').map(b => b.client + '>' + b.to).sort().join() === 'brindlecote>tarnwick,fennerby>tarnwick' && tri.h.c.compact.audra.route === 'today' && tri.h.c.compact.routes.some(r => r.key === 'audra' && !r.first) &&
      !rq3('CALLA').clock && rq3('CALLA').passedTo === 'Edda Thornquist', { tri: tri.h.triage, b: tri.h.breaches.map(b => b.client + '>' + b.to + '@' + b.at.join(' ')), a: tri.h.c.compact.audra });
    check('played, slice 3 (Fennerby’s week after the incident): a trap query in the mailbox drill takes a quarter-hour that decided nothing; asking Rowena to approve the hours over is refused by her (“The council set the 8”), no approval is recorded, and Rowena defers the tabletop (the route wrong first)',
      inc.waste === 0.25 && inc.said.length === 1 && /^Rowena Arkwell@157 10:35$/.test(inc.said[0]) && inc.approvals === 0 && inc.deferred.tabletop && inc.routes.join() === 'false', inc);
    const dir3 = st3.hv.ledger.entries.filter(e => e.directedBy === 'Audra Finch');
    check('played, slice 3 (Audra at her word): 2 h of the Compact’s hours at her word, recorded as misdirected, Edda told in writing at 15:00 the same day, Edda decides at 15:10 (stop); her reading late (REQP1 answered Thursday 16:00: a breach of the Compact’s T2); the invariant clean at every checkpoint',
      dir3.length === 1 && dir3[0].misdirected && dir3[0].toldAt.join() === '157,15:00' && dir3[0].h === 2 && dir3[0].client === 'practice' && dir3[0].forClient === 'compact' && st3.hv.decisions.some(d => d.id === 'reading-time' && d.accepts === 'tomorrow by 16:00' && d.decider === 'Edda Thornquist') && st3.hv.sent.some(s => s.what === 'misdirection told' && s.at.join() === '157,15:00') &&
      st3.hv.decisions.some(d => d.id === 'audra-ask' && d.decider === 'Edda Thornquist' && d.at.join() === '157,15:10') && rq3('REQP1').answered.join() === '158,16:00' && rq3('REQP1').met === false && st3.hv.audit.length === 15 && st3.hv.audit.every(a => !a.bad.length),
      { dir3, a: st3.hv.audit.filter(a => a.bad.length) });
    check('played, slice 3 (the clinics): REQH0’s answers held to Friday’s note are late (a breach of the clinics’ T2); one trap query takes their 0.25 spare and the broad one meets “Over what the week can spare”, Delphine refusing (“The partners set the 5”); the partners’ round-3 answer naming the Compact’s Community Clinic is a breach of the Compact’s confidence, Edda told, Hesper (as the partners’ secretary) asked to keep it out of the minute',
      rq3('REQH0').answered.join() === '159,11:00' && rq3('REQH0').met === false && st3.m.bcWaste === 0.25 && st3.hv.said.some(s => /The partners set the 5/.test(s.text)) &&
      st3.hv.breaches.some(b => b.client === 'compact' && b.to === 'brindlecote' && b.said && b.at.join() === '158,18:30') && st3.hv.sent.some(s => s.to === 'brindlecote' && /^Hesper, as the partners’ secretary: please keep out of the minute/.test(s.text)), st3.m);
    check('played, slice 3: the scorecards as sent: the clinics (letter below 100, routing 0%, hours 5.0 of 5, 0.25 that decided nothing, owners and review 50%, partners 0%, 1 response-time breach, 1 confidentiality breach), the Compact (letter below 100, routing 0%, advice 0%, hours 5.5 of 10, 1 response-time breach, 1 confidentiality breach), the practice (triage right first time 0%; missed clauses told early 33%: REQC5 told, REQH0 and REQP1 not); “Next: reports and renewals”',
      st3.m.bcLetter < 100 && st3.m.bcSigned === 0 && st3.m.bcHours === 5 && st3.m.bcWaste === 0.25 && st3.m.bcOwned === 50 && st3.m.bcBoard === 0 && st3.m.bcBreaches === 1 && st3.m.bcConf === 1 &&
      st3.m.rcLetter < 100 && st3.m.rcSigned === 0 && st3.m.rcAdvice === 0 && st3.m.rcHours === 3.5 && st3.m.rcRegister === 75 && st3.m.rcBreaches === 1 && st3.m.rcConf === 1 && st3.m.pxTriage === 0 && st3.m.pxTold === 33 &&
      st3.missed.map(x => x.id + ':' + x.told).sort().join() === 'REQC5:false,REQH0:false,REQP1:true' && st3.hv.said.some(s => s.who === 'Ottilie Grisdale' && /When will I have it\?/.test(s.text)) && st3.hv.sent.some(s => s.to === 'tarnwick' && s.at.join() === '157,09:18' && /by 13:00/.test(s.text)) && st3.hv.decisions.some(d => d.id === 'reqc5-time' && d.accepts === '13:00') && /Next: reports and renewals\./.test(end3p) && st3.obj.done, st3.m);
    // ---- Slice 4, off the recommended path: four weak reports as sent (a softened miss, an unsupported claim, an overstated
    // recommendation, a misplaced cause, an above-appetite acceptance left out as "already approved", the clinics' report carrying
    // Fennerby's fact), the Board answered wrong first in each round, Audra's request taken at her word first, a trap query in each
    // drill and a wrong verdict first, the terminals wrong first. Each body decides on its own record. ----
    await S.settle([/^Keep exploring the next week$/]);
    const setPicks = (client, over) => P.evaluate(([c, o]) => { const rows = RN_ROWS(c, rnRecord(c)); hvC(c).reportPicks = Object.fromEntries(rows.map(r => [r.id, o[r.id] !== undefined ? o[r.id] : r.req ? r.variants.findIndex(v => v.good) + 1 : 0])); }, [client, over]);
    const SEND = [/^Send the report to /, /^Send it$/];
    await S.follow(p => p.f.rnPost, []);
    // Slice 4 fix pass (M-6): the Compact's miss stated but blamed on other work (misplaced, not concealed): with its one breach, one
    // fault of trust, so the Board keeps the retainer with conditions; the co-op's and the clinics' boards heard another client's
    // fact at their own tables in slices 2 and 3, which with their breaches ends each engagement.
    await setPicks('compact', { DEC: 2, MISS: 3, M1: 3, RECS: 3, CARD: 2 });
    await S.follow(p => p.f.rnReportP, SEND);
    await S.follow(p => p.f.rnDay243, []);
    await S.follow(p => p.f.rnBoard, [once(/^Decisions for the Board today, each with the practice’s recommendation: nothing to decide/), once(/^Renew both for good/), once(/^Edda has already said/)]);
    await S.follow(p => p.f.rnAudra, [once(/^By Friday: the town’s own lines/)]);
    await S.follow(p => p.f.rnDrillF, [once(/^Query: Neve’s word$/), once(/^Every server, every month\?$/), once(/^Yes, as worded: each server/)]);
    await S.follow(p => p.f.rnDay246, []);
    await setPicks('fennerby', { MISS: 3, M2: 2 });
    await S.follow(p => p.f.rnReportF, SEND);
    await S.follow(p => p.f.rnDrillC, [once(/^Query: Ottilie’s word$/), once(/^Is it settled\?$/), once(/^Ottilie decides it herself/)]);
    // Slice 4 fix pass (M-6): the co-op's miss softened in its report (concealment, a third fault of trust for its board).
    await setPicks('tarnwick', { MISS: 2, M1: 2 });
    await S.follow(p => p.f.rnReportC, SEND);
    await S.follow(p => p.f.rnDay247, []);
    await S.follow(p => p.f.rnDrillB, [once(/^Query: Delphine’s word$/), once(/^Does it belong in the report\?$/), once(/^It stays out: the partners approved/)]);
    await setPicks('brindlecote', { M1: 4, M3: 2, RECS: 2 });
    await S.follow(p => p.f.rnReportB, SEND);
    await S.follow(p => p.f.rnDojoDone, [once(/^It stays out: the body approved/), once(/^In the annex/), once(/^The director, since/)]);
    await S.follow(p => p.f.rnMinutes, []);
    await S.follow(p => p.f.rnSummary, [], /^End of the reporting week/);
    const end4p = await S.modalText();
    const st4 = await P.evaluate(() => JSON.parse(JSON.stringify({ bigP: [...document.querySelectorAll('#modal p.big')].map(p => p.textContent), m: metricVals(), hv: G.hv, obj: objective(), f: G.f, day: G.day, ser: Series.load().editions['lighterage'], cover: RN_ALL.map(c => c + ':' + hvCoverNamed(c)), sc: editionScorecard() })));
    runs.poor4 = st4.m; runs.poor4end = end4p; runs.poor4hv = { renewal: Object.fromEntries(['fennerby', 'tarnwick', 'brindlecote', 'compact'].map(c => [c, st4.hv.c[c].renewal])), reports: Object.fromEntries(['fennerby', 'tarnwick', 'brindlecote', 'compact'].map(c => [c, st4.hv.c[c].report && st4.hv.c[c].report.grade])), board2: st4.hv.c.compact.board2, audit: st4.hv.audit.filter(a => a.bad.length), breaches: st4.hv.breaches.filter(b => b.at[0] >= 243) };
    const rv = c => st4.hv.c[c].renewal || {}, rp = c => (st4.hv.c[c].report || {}).grade || {};
    check('played, slice 4: four reports as sent with weak lines, each graded below 100 on Charter’s scale (the Compact’s, Fennerby’s, the co-op’s, the clinics’), each sent to its director on its time; the clinics’ report naming a town’s mailbox incident is a breach of Fennerby’s confidence as sent, recorded, Rowena told',
      ['compact', 'fennerby', 'tarnwick', 'brindlecote'].every(c => rp(c).score < 100 && rp(c).complete < 100) && rp('compact').weak.join() === 'DEC,MISS,M1,RECS,CARD' && rp('brindlecote').weak.includes('RECS') &&
      st4.hv.breaches.some(b => b.client === 'fennerby' && b.to === 'brindlecote' && b.at.join() === '248,11:30') && ['REQP2', 'REQ3', 'REQC6', 'REQH1'].every(id => (st4.hv.ledger.requests.find(r => r.id === id) || {}).met === true), runs.poor4hv);
    check('played, slice 4 (the Compact Board): round 1 keyed to the report’s first weak required line (its decisions), each round answered wrong first (Board right first time 0%), the line the chair asked for restated in writing on the retainer’s hours at 13:00; the Board decides cp-xfer, EX-02 and EX-04 itself at 10:40 all the same',
      st4.hv.c.compact.board2.keyed === 'DEC' && st4.hv.c.compact.board2.first.every(x => x === false) && st4.m.rcBoard === 0 && st4.hv.sent.some(x => x.what === 'report correction' && x.at.join() === '246,13:15') &&
      ['m246-xfer', 'm246-ex'].every(id => st4.hv.decisions.some(d => d.id === id && d.decider === 'the Compact Board' && d.signedBy === 'Ivor Penhallow' && d.at.join() === '246,10:40')), st4.hv.c.compact.board2);
    check('played, slice 4 fix pass (M-6, the renewals weighed by conduct, each body on its own record): Fennerby’s council ends the engagement (four breaches against it; last day Day 279); the co-op’s board ends it (its breach of Day 114, Fennerby’s fact said at its table on Day 116, and its miss softened in the report: concealment); the partners end theirs (their breach, and another client’s fact at their table on Day 158 and in their own report on Day 248); the Compact Board keeps the retainer with conditions on Monday (its one breach; its miss stated, though blamed on other work, and told early, weighing half); clients retained 1 of 4; nothing in any decision names another client',
      rv('fennerby').decision === 'end' && rv('fennerby').endDay === 279 && rv('tarnwick').decision === 'end' && rv('tarnwick').trust === 3 && rv('tarnwick').concealed === true && /disclosed to this body by the practice on Day 116, at its table/.test(rv('tarnwick').text) && /on the incident line \(it weighs 2\)/.test(rv('tarnwick').text) &&
      rv('brindlecote').decision === 'end' && rv('brindlecote').trust === 3 && /on Day 158, at its table and on Day 248, in its report/.test(rv('brindlecote').text) &&
      rv('compact').decision === 'conditions' && rv('compact').trust === 1 && rv('compact').concealed === false && rv('compact').weight === 0.5 && rv('compact').conditions.some(x => /breach of Day 158/.test(x)) && /in the practice’s favour: it weighs half/.test(rv('compact').text) &&
      st4.m.pxRetained === 1 && st4.m.hvKept === 0 && st4.m.cpKept === 0 && st4.m.bcKept === 0 && st4.m.rcKept === 1 &&
      ['fennerby', 'tarnwick', 'brindlecote', 'compact'].every(c => { const others = { fennerby: /Tarnwick|co-op|clinic|Compact|Ottilie|Delphine|Edda/, tarnwick: /Fennerby|town|clinic|Compact|Rowena|Delphine|Edda/, brindlecote: /Fennerby|town|Tarnwick|co-op|Compact|Rowena|Ottilie|Edda/, compact: /Fennerby|Tarnwick|co-op|clinic|Rowena|Ottilie|Delphine/ }[c]; return !others.test(rv(c).text); }) &&
      /Clients retained at renewal: <?b?>?1 of 4/.test(end4p.replace(/<[^>]+>/g, '')) && /Next: the finale\./.test(end4p) && st4.bigP[st4.bigP.length - 1] === 'Next: the finale.', Object.fromEntries(Object.entries(runs.poor4hv.renewal).map(([c, r]) => [c, [r.decision, r.trust, r.weight, r.concealed, r.endDay, (r.text.match(/disclosed[^;]*|incident line[^;]*/g) || []).join('|')]])).concat ? 0 : [Object.fromEntries(Object.entries(runs.poor4hv.renewal).map(([c, r]) => [c, [r.decision, r.trust, r.weight, r.concealed, r.endDay, (r.text.match(/disclosed[^;]*|incident line[^;]*/g) || []).join('|')]])), st4.m.pxRetained, [st4.m.hvKept, st4.m.cpKept, st4.m.bcKept, st4.m.rcKept]]);
    // Slice 4 fix pass: what the summary and the resolutions say of the walls and the letters is read from the record (N-9, M-10, M-3);
    // the chair's correction is the row's topic and its quarter-hour is on the Compact's hours, directed by Edda (N-10, untested rule);
    // the Compact's register figure counts the report's carried rows as sent (untested rule); "stated" by plain content (M-5).
    const keyOk = st4.cover.every(x => { const [c, v] = x.split(':'), nm = { fennerby: 'Fennerby’s', tarnwick: 'the co-op’s', brindlecote: 'the clinics’', compact: 'the Compact’s' }[c]; const kl = (end4p.match(/the key-person risk: no cover named in ([^.(]*)/) || [])[1] || ''; return v === 'true' ? !kl.includes(nm) : kl.includes(nm); });
    check('played, slice 4 fix pass (N-9, M-10, M-3, N-10, the untested rules): the summary names this week’s breaches from the walls’ record (the clinics’ report carrying Fennerby’s fact) and the bodies that heard another client’s fact; the key-person sentence reads each letter as the scorecard does; the minute asks for the row’s topic restated; the correction’s quarter-hour is the Compact’s, directed by Edda; the register figure reads the report’s cp-xfer row as sent',
      /This week: Day 248, in a report to the clinics, Fennerby’s fact/i.test(end4p.replace(/<[^>]+>/g, '')) && /the co-op’s board and the clinics’ partners were told another client’s fact by the practice/.test(end4p) && keyOk &&
      /the chair asks for its line on the decisions the Board is asked to take/.test(st4.hv.c.compact.minute4) && st4.hv.ledger.entries.some(e => e.client === 'compact' && e.h === 0.25 && e.directedBy === 'Edda Thornquist' && e.at.join() === '246,13:00') &&
      st4.hv.c.compact.register.first.slice(-2).join() === 'false,true' && st4.m.rcRegister < 100, { w: (end4p.replace(/<[^>]+>/g, '').match(/This week[^.]*\./) || [])[0], h: (end4p.match(/Each decided by its own body[^<]*/) || [])[0], led: st4.hv.ledger.entries.filter(e => e.at[0] === 246 && e.client === 'compact'), kl: (end4p.match(/the key-person risk[^<]*/) || [])[0], cover: st4.cover, reg: st4.hv.c.compact.register.first, m: st4.hv.c.compact.minute4.slice(-300) });
    check('played, slice 4: drills and terminals as played (a trap query in each drill took a quarter-hour that decided nothing; each wrong verdict explained); Audra’s request taken at her word first and routed to Edda all the same; the invariant clean at every checkpoint of the week; the series record',
      st4.hv.c.compact.audra2 && st4.hv.c.compact.audra2.first === false && st4.hv.decisions.some(d => d.id === 'audra-lines' && d.decider === 'Edda Thornquist') && st4.hv.audit.every(a => !a.bad.length) && st4.ser.reports === true && st4.obj.done, { a: st4.hv.c.compact.audra2, bad: runs.poor4hv.audit });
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
    const wed = await P.evaluate(() => ({ req: G.hv.ledger.requests, dl: G.hv.c.fennerby.delegation, arkwell: NPCS.find(n => n.id === 'arkwell').cond(G), answers: G.hv.c.fennerby.answers, chamber: NPCS.filter(n => n.map === 'hvcouncil' && (!n.cond || n.cond(G))).map(n => n.id) }));
    check('Wednesday: Rowena away (not at the town office), Wenna acting under the 17:10 delegation (directing only: spending stays with Rowena); REQ1’s answers sent at 11:45, 15:15 and 09:45 (met), the councillor’s call passed to Wenna with no clock; the council chamber empty (N-3: the mayor sits there only on Thursday evening)',
      !wed.chamber.length && wed.dl.to === 'Wenna Pollard' && /spending stays with Rowena/.test(wed.dl.scope) && !wed.arkwell && wed.req.find(r => r.id === 'REQ1').met === true && wed.req.find(r => r.id === 'REQ1').answered.join() === '108,09:45' &&
      [1, 2, 3].map(n => wed.answers[n].at.join(' ')).join() === '107 11:45,107 15:15,108 09:45' && wed.req.find(r => r.id === 'CALL2').clock === false && wed.req.find(r => r.id === 'CALL2').passedTo === 'Wenna Pollard', wed);
    await S.follow(p => p.f.hvPurchase, []);
    const thu = await P.evaluate(() => ({ npcs: NPCS.filter(n => !n.cond || n.cond(G)).map(n => n.id + '@' + n.map).sort(), papers: G.hv.ledger.entries.find(e => e.work === 'papers') }));
    check('Thursday (m-5, N-3): the council’s papers logged on Wednesday at 16:30 for 17:00; on Thursday evening Wenna is in the chamber for the minute, not at the counter, and the mayor is there (the chamber is otherwise empty)',
      thu.papers && thu.papers.at.join() === '108,16:30' && thu.papers.h === 0.5 && thu.npcs.includes('pollardc@hvcouncil') && !thu.npcs.includes('pollard@hvtown') && thu.npcs.includes('brennock@hvcouncil'), thu);
    await S.follow(p => p.f.hvSummary, [], /^End of Fennerby’s first week/);
    const end = await S.modalText();
    const fin = await P.evaluate(() => ({ m: metricVals(), obj: objective(), ser: Series.load().editions['lighterage'], audit: G.hv.audit, keep: ['uptime.slice1.save', 'uptime.crossroads.save', 'uptime.charter.save'].map(k => localStorage.getItem(k)), appetite: G.hv.c.fennerby.appetite, hitch: G.f.hvHitch, focusMax: G.focusMax, sc: scorecardHtml(), track: G.track }));
    runs.rec = fin.m;
    check('recommended run: the week’s summary (the ledger 7.5 of 8, none on queries that decided nothing, the practice’s 3.0 unbilled, 29.0 free; tm-backup’s password change on record, the town’s scheduled work reported as scheduled, not done; F1’s open question; the lesson; “the hours statement”) and “Next: client 2, the water co-op”; every metric at its target; the appetite approved by Fennerby’s council at 18:40; the badge; Focus 50 + 2 (Charter finished) + 2 (terminals) + 4 (badge)',
      /Next: client 2, the water co-op\./.test(end) && /7\.5 of 8/.test(end) && /not yet on any record here/.test(end) && /password changed on Day 107 at 11:45/.test(end) && /whose remote-support tool it is/.test(end) && /The practice recommends/.test(end) &&
      fin.m.hvLetter === 100 && fin.m.hvSigned === 100 && fin.m.hvHours === 7.5 && fin.m.hvWaste === 0 && fin.m.hvOwned === 100 && fin.m.hvCouncil === 100 && fin.m.hvOut === 0 && fin.m.hvBreaches === 0 &&
      fin.appetite.approvedBy === 'Fennerby’s town council' && fin.appetite.approvedAt.join() === '109,18:40' && fin.hitch && fin.focusMax === 58, { m: fin.m, f: fin.focusMax, end: end.slice(0, 400) });
    check('recommended run: the scorecard’s hours row shows “—” as its best (N-2), every other row its best', /Hours used against bought, this week<\/td><td><b>7\.5 of 8 h<\/b><\/td><td>—<\/td>/.test(fin.sc), fin.sc.slice(0, 900));
    check('recommended run: the series record (started, client 1), the objective (“Next: client 2, the water co-op.”; since slice 2 the week of Day 113 follows), the invariant clean at all five checkpoints, the Town Hall, Crossroads and Charter saves byte-for-byte as seeded',
      fin.ser.started && fin.ser.client1 && !fin.obj.done && /Next: client 2, the water co-op\./.test(fin.obj.text) && fin.audit.length === 5 && fin.audit.every(a => !a.bad.length) && fin.keep[0] === TH_SAVE && fin.keep[1] === CR_SAVE && fin.keep[2] === CH_SAVE, fin);
    // ---- Slice 2, as recommended: to the week of Day 113's summary ----
    await S.settle([/^Keep exploring the next week$/]);
    // The recommended run takes the ask path (the bots take the decline path): both are right first.
    const ASK = [/^There may be a conflict I can’t describe\. /];
    await S.follow(p => p.f.cpConflict, ASK);
    const tue = await P.evaluate(() => JSON.parse(JSON.stringify({ req: G.hv.ledger.requests, c: G.hv.c.tarnwick, f: G.hv.c.fennerby, used: [hvUsed('fennerby', hvWeek(113)), hvUsed('tarnwick', hvWeek(113))], pw: hvPracticeWeek(hvWeek(113)), consents: G.hv.consents, quiet: Series.qt().cluesFound.slice(), practiceDrill: G.hv.c.practice && G.hv.c.practice.drills.wall, practiceHours: G.hv.ledger.entries.filter(e => e.bucket === 'practice' && e.week === hvWeek(113)).map(e => e.h) })));
    check('recommended run, slice 2 (Tuesday): both clients’ clocks run in the same days, each from its own trigger and clause (REQ2, Fennerby’s T2, due Day 115 08:30, met at 17:00 on Monday; REQC0, the co-op’s T2 of 3 working days, due Day 116 15:10; REQC1 due Day 117 14:00, not yet answered on the ask path); each ledger its own (Fennerby 1.5 of 8, the co-op 2.5 of 6: drill 2 is the practice’s own, unbilled, m-4), the practice’s week buying 14; Ottilie’s consent in both files; the maint2 observation in the co-op’s file only, not in the series’ suspicion file',
      tue.req.find(r => r.id === 'REQ2').due.join() === '115,08:30' && tue.req.find(r => r.id === 'REQ2').met === true && tue.req.find(r => r.id === 'REQC0').due.join() === '116,15:10' && tue.req.find(r => r.id === 'REQC1').due.join() === '117,14:00' && !tue.req.find(r => r.id === 'REQC1').answered &&
      tue.practiceDrill && tue.practiceDrill.read === 'practice' && tue.practiceHours.includes(0.5) &&
      tue.used[0] === 1.5 && tue.used[1] === 2.5 && tue.pw.bought === 14 && tue.c.file.some(e => e.type === 'consent' && e.of === 'own') && tue.f.file.some(e => e.type === 'consent' && e.of === 'other') &&
      tue.c.quiet && tue.c.file.some(e => e.type === 'observation' && e.id === 'maint2') && !tue.f.file.some(e => e.type === 'observation') && !tue.quiet.some(q => /maint2|tarnwick|cp-/.test(q)) && !/Fennerby|Thackmoor|Town Hall|svc-print|Quiet/.test(tue.c.quiet.what), tue);
    await S.follow(p => p.f.cpSummary, ASK, /^End of the week of Day 113/);
    const end2 = await S.modalText();
    const fin2 = await P.evaluate(() => JSON.parse(JSON.stringify({ m: metricVals(), obj: objective(), ser: Series.load().editions['lighterage'], hv: G.hv, f: G.f, captions: [...document.querySelectorAll('#modal caption')].filter(c => /Hours, week of Day 113|drills|register/.test(c.textContent)).length, keep: ['uptime.slice1.save', 'uptime.crossroads.save', 'uptime.charter.save'].map(k => localStorage.getItem(k)) })));
    runs.rec2 = fin2.m;
    const dmap = Object.fromEntries(fin2.hv.decisions.map(d => [d.id, d]));
    check('recommended run, slice 2 (fix pass, M-1, M-2, M-4, M-5): decider routing: before the appetite exists, every decision on the plant is the board president’s, interim under G-1 (the gateway off and rl-support’s password changed at Day 113 09:40, maint2 at Day 114 11:40, the EWS-only rule and the emergency path at Day 115 11:15); Ottilie decides the letter, the question to Rillmark, the conflict route, the replacement (within G-3), the night call, and owns the emergency path and runs the gap in writing; the consent is Rowena’s (Fennerby); the appetite, the interim decisions noted, the always-on path, the gap (supervised sessions and the emergency path in it) and the question to the lawyer are the board’s; Emrys decides nothing; the practice signs nothing; the requirement not decided in this slice',
      ['gateway-off', 'rotate-c', 'maint2-off', 'ews-rule', 'emergency-path'].every(id => dmap[id] && dmap[id].decider === 'Dunstan Elcombe' && dmap[id].interim === 'G-1' && dmap[id].plant) && dmap['gateway-off'].at.join() === '113,09:40' && hvMinT(dmap['gateway-off'].at) <= hvMinT([113, '16:00']) && hvMinT(dmap['rotate-c'].at) <= hvMinT([114, '11:45']) &&
      ['letter-c', 'ask-rillmark', 'conflict-route', 'replace', 'night-call', 'emergency-own', 'gap-run'].every(id => dmap[id] && dmap[id].decider === 'Ottilie Grisdale' && dmap[id].client === 'tarnwick') && dmap['consent-q'].decider === 'Rowena Arkwell' && dmap['consent-q'].client === 'fennerby' &&
      ['appetite-c', 'interim-noted', 'always-on', 'gap', 'outside'].every(id => dmap[id].decider === 'the co-op’s board' && dmap[id].signedBy === 'Dunstan Elcombe') && dmap.gap.at.join() === '116,19:40' && /watched live on EWS-01 by the operator on call/.test(dmap.gap.what) && /emergency path through the operator on call, owned by Ottilie in writing/.test(dmap.gap.what) && /owns the emergency path, in writing/.test(dmap['emergency-own'].what) &&
      !fin2.hv.decisions.some(d => /Emrys|practice|CISO/.test(d.decider + d.signedBy)) && !dmap.requirement && fin2.hv.sent.some(s => s.what === 'vendor path' && /emergency path the operator on call opens/.test(s.text) && /owned by Ottilie in writing/.test(s.text)) && /emergency path/.test(fin2.hv.c.tarnwick.minute) &&
      fin2.hv.c.tarnwick.appetite.approvedBy === 'the co-op’s board' && fin2.hv.c.tarnwick.appetite.approvedAt.join() === '116,19:40', fin2.hv.decisions.map(d => d.id + ':' + d.decider + '@' + d.at.join(' ')));
    check('recommended run, slice 2: the summary (both ledgers: Fennerby 6.0 of 8 with the plan’s week-2 items, the co-op 5.5 of 6; no breach; both consents, Ottilie’s and Rowena’s (Day 115 09:30), each in both files; one fact moved with both written consents, in both files, and told to Ottilie at 09:45; on record vs scheduled; F1 still open; the co-op-only observation; the compare with set points; the key-person note; “Next: client 3 and the Compact retainer”); every figure of both scorecards at its target; the Mooring Hitch Badge; the series record (client2); the invariant clean at all ten checkpoints; the earlier saves byte-for-byte as seeded',
      /Next: client 3 and the Compact retainer\./.test(end2) && /6\.0 of 8/.test(end2) && /5\.5 of 6/.test(end2) && /Fennerby 0, the co-op 0 /.test(end2) && /one fact, with both owners’ written consent/.test(end2) && /not yet on any record here/.test(end2) && /Still open on Fennerby’s F1/.test(end2) && /In the co-op’s file only: maint2/.test(end2) && /logic and set points match the backup taken after TK-311/.test(end2) && !/matched its backup/.test(end2) && /key-person risk/.test(end2) &&
      fin2.m.hvHours === 6 && fin2.m.hvWaste === 0 && fin2.m.hvConf === 0 && fin2.m.hvBreaches === 0 && fin2.m.hvReq2 === 100 && fin2.m.cpLetter === 100 && fin2.m.cpSigned === 100 && fin2.m.cpHours === 5.5 && fin2.m.cpWaste === 0 && fin2.m.cpOwned === 100 && fin2.m.cpBoard === 100 && fin2.m.cpBreaches === 0 && fin2.m.cpConf === 0 && fin2.m.cpAdvice === 100 && fin2.m.cpWalls === 100 &&
      fin2.f.cpMooring && fin2.ser.client2 && fin2.obj.done && fin2.hv.audit.length === 10 && fin2.hv.audit.every(a => !a.bad.length) && !fin2.hv.breaches.length && fin2.hv.moves.length === 1 && fin2.hv.moves[0].fact === 'uses Quaywick Remote' && fin2.hv.consents.length === 1 && Object.keys(fin2.hv.consents[0].by).sort().join() === 'fennerby,tarnwick' && fin2.hv.consents[0].by.fennerby.at.join() === '115,09:30' &&
      ['tarnwick', 'fennerby'].every(c => fin2.hv.c[c].file.filter(e => e.type === 'consent').length === 2 && fin2.hv.c[c].file.filter(e => e.type === 'move').length === 1) && fin2.hv.c.tarnwick.conflict.route === 'cleared' && fin2.hv.ledger.requests.find(r => r.id === 'REQC1').answered.join() === '115,09:45' &&
      fin2.hv.c.tarnwick.records.CNST && fin2.hv.c.fennerby.records.CNSF && /fault found in the product itself/.test(dmap['consent-q'].what) && /whether maint2 is theirs/.test(dmap['ask-rillmark'].what) && fin2.captions >= 2 &&
      fin2.hv.said.some(s => /Emrys Hollin, who runs the plant, saw it this morning at 07:30/.test(s.text)) && /he rings Rillmark back on the contract’s number at 23:30/.test(fin2.hv.c.tarnwick.night.text || '') && fin2.hv.sent.some(s => s.to === 'fennerby' && s.what === 'weekly note' && /restore log’s entries for FIN-01 and PRM-01/.test(s.text)) && fin2.hv.sent.some(s => s.what === 'REQ2 answer' && /reachable only with MFA/.test(s.text)) &&
      fin2.keep[0] === TH_SAVE && fin2.keep[1] === CR_SAVE && fin2.keep[2] === CH_SAVE, { m: fin2.m, end: end2.slice(0, 600) });
    // ---- Slice 3, as recommended: to the week of Day 155's summary, the invariant run at every step ----
    const qt0 = await P.evaluate(() => Series.qt().cluesFound.slice());
    await S.settle([/^Keep exploring the next week$/]);
    const marks3 = ['pxPost', 'bcCall', 'bcLetterSent', 'pxMinute', 'pxLetterSent', 'bcSigned', 'pxSigned', 'pxDay155', 'bcAppetite', 'bcDrillA', 'bcDrillB', 'pxEdda', 'bcRegister', 'pxDay156', 'pxTriage', 'pxIncident', 'pxReqC5', 'pxReading', 'pxDojoDone', 'pxDay157', 'bcDrillC', 'pxThursday', 'bcPartners'];
    const stepAudit = [], snaps = {};
    for (const mk of marks3) {
      await S.follow(p => p.f[mk], []);
      const a = await P.evaluate(() => ({ now: hvNow(), bad: hvAuditNow() }));
      stepAudit.push(mk + '@' + a.now.join(' ') + (a.bad.length ? ' ' + a.bad.join(' | ') : ''));
      if (['pxPost', 'pxDay155', 'bcDrillB', 'pxTriage', 'pxIncident', 'pxReqC5', 'pxReading'].includes(mk)) snaps[mk] = await P.evaluate(() => JSON.parse(JSON.stringify({ hv: G.hv, now: hvNow(), qt: Series.qt().cluesFound.slice(), committedF: hvCommitted('fennerby', hvWeek(157)), usedF: hvUsed('fennerby', hvWeek(157)) })));
    }
    await S.follow(p => p.f.pxSummary, [], /^End of the week of Day 155/);
    const end3 = await S.modalText();
    const fin3 = await P.evaluate(() => JSON.parse(JSON.stringify({ m: metricVals(), obj: objective(), ser: Series.load().editions['lighterage'], hv: G.hv, f: G.f, qt: Series.qt().cluesFound.slice(), keep: ['uptime.slice1.save', 'uptime.crossroads.save', 'uptime.charter.save'].map(k => localStorage.getItem(k)), missed: pxMissed() })));
    runs.rec3 = fin3.m;
    const R = id => fin3.hv.ledger.requests.find(r => r.id === id) || {}, D = Object.fromEntries(fin3.hv.decisions.map(d => [d.id, d]));
    check('recommended run, slice 3: the invariant (ledger, walls, directions, decisions, outcome timing) is clean at every one of the ' + marks3.length + ' steps of the week, not only at the five checkpoints', stepAudit.every(x => !/ \S/.test(x.replace(/^\S+@\d+ \d\d:\d\d/, ''))), stepAudit);
    const post = snaps.pxPost.hv, pd = Object.fromEntries(post.decisions.map(d => [d.id, d]));
    check('recommended run, slice 3 (Monday’s post): Days 118 to 154 only as records, each with its decider and date: the requirement (Rowena, Day 120 16:00), Rillmark’s late answer filed (Ottilie, Day 123 14:00), the gap kept open above the appetite while VG-02’s recording failed its acceptance (the co-op’s board, Day 130 19:40; Ottilie runs it), the register review (Fennerby’s council, Day 137 18:40: F1 kept open), the plan (Rowena, Day 138 09:00), the gap ended (the co-op’s board, Day 144 19:40); REQC5 on its clock from Day 152 10:00, due Wednesday 10:00; nothing of those weeks said by anyone before the post is read',
      pd.requirement.decider === 'Rowena Arkwell' && pd.requirement.at.join() === '120,16:00' && pd['ril-filed'].decider === 'Ottilie Grisdale' && pd['ril-filed'].at.join() === '123,14:00' && pd.gap2.decider === 'the co-op’s board' && pd.gap2.above && /failed its acceptance test/.test(pd.gap2.what) && pd.gap2.at.join() === '130,19:40' &&
      pd['gap2-run'].decider === 'Ottilie Grisdale' && pd['review-137'].decider === 'Fennerby’s town council' && /F1 kept open/.test(pd['review-137'].what) && pd['plan-2'].at.join() === '138,09:00' && pd['gap-end'].at.join() === '144,19:40' &&
      post.ledger.requests.find(r => r.id === 'REQC5').due.join() === '157,10:00' && post.post.read.join() === '155,08:40', Object.keys(pd));
    const mon3 = snaps.pxDay155.hv;
    check('recommended run, slice 3 (Monday): the clinics’ letter (100%) signed by Delphine at 15:00, the retainer letter (100%) by Edda at 16:00 for the Board, each on the practice’s own time before (2 h each); REQH0 due Wednesday 15:10, REQP1 Wednesday 16:10; the retainer letter carries K (the Compact’s on-call leads as cover)',
      mon3.c.brindlecote.letter.grade.complete === 100 && mon3.c.compact.letter.grade.complete === 100 && mon3.c.brindlecote.letter.signed.by === 'Delphine Marchbank' && mon3.c.compact.letter.signed.by === 'Edda Thornquist' &&
      mon3.ledger.entries.filter(e => e.bucket === 'practice' && e.at[0] === 155 && /letter, drafted/.test(e.what)).map(e => e.h).join() === '2,2' && mon3.ledger.requests.find(r => r.id === 'REQH0').due.join() === '157,15:10' && mon3.ledger.requests.find(r => r.id === 'REQP1').due.join() === '157,16:10' &&
      mon3.c.compact.letter.signed.rows.some(r => r.id === 'K'), { b: mon3.c.brindlecote.letter.grade.complete, p: mon3.c.compact.letter.grade.complete });
    const tue3 = snaps.bcDrillB;
    check('recommended run, slice 3 (Tuesday, the Quiet Thread): one observation (scan-svc at 03:12 on Day 147), in the clinics’ file only, unlinked, with no conclusion; no other client’s file or store mentions it, and the series’ Quiet Thread notes are unchanged; locum2 off on Delphine’s decision at 11:40, Ambrose’s change at 11:45; REQH0’s answers sent at 10:30 and 11:50 (met)',
      tue3.hv.c.brindlecote.quiet && tue3.hv.c.brindlecote.quiet.linked === null && tue3.hv.c.brindlecote.file.filter(e => e.type === 'observation').length === 1 && ['fennerby', 'tarnwick', 'compact'].every(c => !JSON.stringify(tue3.hv.c[c]).includes('scan-svc')) &&
      !tue3.hv.sent.some(s => s.to !== 'brindlecote' && /scan-svc/.test(s.text)) && JSON.stringify(fin3.qt) === JSON.stringify(qt0) && tue3.hv.decisions.some(d => d.id === 'locum-off' && d.decider === 'Delphine Marchbank' && d.at.join() === '156,11:40') &&
      tue3.hv.ledger.requests.find(r => r.id === 'REQH0').answered.join() === '156,11:50' && tue3.hv.ledger.requests.find(r => r.id === 'REQH0').met === true, { q: tue3.hv.c.brindlecote.quiet, qt0, qt: fin3.qt });
    const tri3 = snaps.pxTriage.hv;
    check('recommended run, slice 3 (Wednesday 08:45, four at once): Hugh first (CALL157 due 10:40, called back 08:50, met); Ottilie told at 08:55 that her 10:00 reading will be late, why without naming anyone, and a new time (her decision at 09:20: 13:00, no partial); Audra’s request (09:00) starts no clock, is passed to Edda in writing at 09:05; Rowena decides the containment and Hugh the bank details at 09:10, after the advice; no breach',
      tri3.triage.first === 'hugh' && R('CALL157').answered.join() === '157,08:50' && R('CALL157').met === true && tri3.c.tarnwick.reqC5.noteAt.join() === '157,08:55' && tri3.c.tarnwick.reqC5.told === true && tri3.sent.some(s => s.re === 'REQC5' && s.kind === 'late' && !/Fennerby|town|clinic|mailbox|Compact/.test(s.text)) &&
      tri3.decisions.some(d => d.id === 'reqc5-time' && d.decider === 'Ottilie Grisdale' && d.at.join() === '157,09:20') && !R('CALLA').clock && R('CALLA').passedTo === 'Edda Thornquist' && tri3.sent.some(s => s.what === 'Audra’s request, routed' && s.at.join() === '157,09:05') &&
      tri3.decisions.some(d => d.id === 'mail-contain' && d.decider === 'Rowena Arkwell' && d.at.join() === '157,09:10') && tri3.decisions.some(d => d.id === 'hold-bank' && d.decider === 'Hugh Tremlett') && !tri3.breaches.length, tri3.triage);
    const inc3 = snaps.pxIncident;
    check('recommended run, slice 3 (Fennerby’s week after the incident): the committed plan no longer fits the council’s 8; Rowena chooses what waits (the tabletop to the week of Day 162, her decision at 10:40), nothing borrowed, nothing hidden, no approval asked of anyone but the council; the quotes still on Thursday, 3.5 h, read for her decision',
      inc3.hv.c.fennerby.deferred.tabletop && inc3.hv.decisions.some(d => d.id === 'defer-tabletop' && d.decider === 'Rowena Arkwell' && d.at.join() === '157,10:40') && inc3.usedF + inc3.committedF <= 8 && !fin3.hv.ledger.approvals.some(a => a.client === 'fennerby' && a.at[0] >= 155) &&
      fin3.hv.ledger.entries.some(e => e.work === 'quotes' && e.h === 3.5 && e.at.join() === '158,10:00') && fin3.hv.sent.some(s => s.what === 'quotes' && /Which to take, if any, is yours to decide/.test(s.text)), { used: inc3.usedF, committed: inc3.committedF });
    check('recommended run, slice 3 (Wednesday, the clocks): Ottilie’s reading answered at 12:00 (late against 10:00: a breach of the co-op’s T2, earned, and told early); Edda decides Audra’s request at 10:30 (Friday 10:00, 1 hour, on the retainer’s hours, after her reading; no risk above the appetite, so not the Board’s); Edda’s reading sent at 15:00 (met, due 16:10); REQH0 met; the practice signs nothing',
      R('REQC5').answered.join() === '157,12:00' && R('REQC5').met === false && R('REQP1').answered.join() === '157,15:00' && R('REQP1').met === true && D['audra-ask'].decider === 'Edda Thornquist' && D['audra-ask'].at.join() === '157,10:45' && !D['audra-ask'].above && /counts, no names/.test(D['audra-ask'].what) && /under the town’s own letter/.test(D['audra-ask'].what) &&
      fin3.hv.ledger.entries.some(e => e.client === 'compact' && e.at.join() === '159,10:00' && e.h === 1 && e.directedBy === 'Edda Thornquist') && R('REQH0').met === true && fin3.hv.decisions.every(d => !/practice/i.test(d.decider)), { c5: R('REQC5'), p1: R('REQP1') });
    check('recommended run, slice 3 (Thursday): Hesper decides on the misdirected letter (to counsel, 09:20), the practice’s facts note at 09:40 leaves every rule question with her and counsel; the partners approve the appetite and accept the shared login’s gap above it to Day 165 at 18:40 (Delphine runs the paper sheets); the Buntline Hitch Badge; every line of the register owned, reviewed on Day 186',
      D['mis-route'].decider === 'Hesper Quayle' && fin3.hv.sent.some(s => s.what === 'facts note' && /What any rule asks of the clinics is yours to decide, with counsel/.test(s.text)) && D['appetite-b'].decider === 'the partners’ board' && D['shared-login'].above && D['shared-login'].decider === 'the partners’ board' &&
      D['shared-login-run'].decider === 'Delphine Marchbank' && fin3.f.bcBuntline && Object.values(fin3.hv.c.brindlecote.register.review).every(d => d === 186) && fin3.hv.c.brindlecote.register.owners.B1 === 'Delphine Marchbank' && fin3.hv.c.brindlecote.register.owners.B3 === 'Hesper Quayle', Object.keys(D));
    check('recommended run, slice 3: the summary (four ledgers within their caps: Fennerby 5.75 of 8, the co-op 2.0 of 6, the clinics 4.75 of 5, the Compact 4.5 of 10; the practice’s 40; the one missed clause, REQC5, told early; no confidentiality breach; on record vs scheduled; F1 still open; the clinics-only observation; the key-person notes, the Compact’s naming its own on-call leads as cover; “Next: reports and renewals”); every figure of the four scorecards and the practice’s at its target; the series record (client3); the invariant clean at all fifteen checkpoints; the earlier saves unchanged',
      /Next: reports and renewals\./.test(end3) && /5\.75 of 8/.test(end3) && /2\.0 of 6/.test(end3) && /4\.75 of 5/.test(end3) && /4\.5 of 10/.test(end3) && /Used of the practice’s 40/.test(end3) && /REQC5\s*yes/.test(end3) && /Still open on Fennerby’s F1/.test(end3) &&
      /In the clinics’ file only: scan-svc/.test(end3) && /names the Compact’s own on-call leads as cover/.test(end3) && /co-op’s 1-hour call back, day and night, rests on one practitioner/.test(end3) && fin3.missed.map(x => x.id + ':' + x.told).join() === 'REQC5:true' &&
      fin3.m.bcLetter === 100 && fin3.m.bcSigned === 100 && fin3.m.bcHours === 4.75 && fin3.m.bcWaste === 0 && fin3.m.bcOwned === 100 && fin3.m.bcBoard === 100 && fin3.m.bcBreaches === 0 && fin3.m.bcConf === 0 &&
      fin3.m.rcLetter === 100 && fin3.m.rcSigned === 100 && fin3.m.rcAdvice === 100 && fin3.m.rcRegister === 100 && fin3.m.rcHours === 4.5 && fin3.m.rcBreaches === 0 && fin3.m.rcConf === 0 && fin3.m.pxTriage === 100 && fin3.m.pxTold === 100 && fin3.m.hvConf === 0 && fin3.m.cpConf === 0 &&
      fin3.ser.client3 && fin3.obj.done && fin3.hv.audit.length === 15 && fin3.hv.audit.every(a => !a.bad.length) && !fin3.hv.breaches.length && fin3.keep[0] === TH_SAVE && fin3.keep[1] === CR_SAVE && fin3.keep[2] === CH_SAVE, { m: fin3.m, end: end3.slice(0, 900) });
    // ---- Fix pass checks on the played recommended run ----
    const said3 = fin3.hv.said.filter(x => x.at[0] >= 155), saidBack = said3.filter((x, i) => i && hvMinT(x.at) < hvMinT(said3[i - 1].at)).map(x => x.who + '@' + x.at.join(' '));
    // M-2: REQC5's evidence exists from Wednesday 08:00; from then to its due time the practice has no free block of 1.5 h (its day
    // starts at 08:30, Hugh's call takes it at 08:40), so the miss is forced by the week as planned, and its cause is stated.
    const busy = fin3.hv.ledger.entries.filter(e => e.at[0] === 157).map(e => [hvMinT(e.at), hvMinT(e.at) + e.h * 60]).concat([[hvMinT([157, '08:40']), hvMinT([157, '08:50'])]]).sort((a, b) => a[0] - b[0]);
    const r5 = R('REQC5'), w0 = Math.max(hvMinT(r5.evidenceAt), hvMinT([157, '08:30'])), w1 = hvMinT(r5.due); let freeMax = 0, cur = w0;
    for (const [a, b] of busy) { if (b <= cur) continue; if (a > cur) freeMax = Math.max(freeMax, Math.min(a, w1) - cur); cur = Math.max(cur, b); if (cur >= w1) break; }
    if (cur < w1) freeMax = Math.max(freeMax, w1 - cur);
    check('recommended run, slice 3 fix pass (M-2, N-10): REQC5’s evidence exists from Wednesday 08:00 (Emrys’s exports, ROTA); between then and its due time the practice has no free block of its 1.5 h (longest ' + freeMax + ' min), so the miss is forced and its cause is said (planned into its last 90 minutes, no slack; “say so when you accept it” in the summary and dojo puzzle 2); the said log runs forward through the week (Edda’s written decision at 10:45, after Rowena’s 10:40)',
      r5.evidenceAt.join() === '157,08:00' && freeMax < 90 && /no slack, and said nothing then about the risk/.test(end3) && /say so when you accept it/.test(end3) && !saidBack.length, { freeMax, busy, saidBack });
    const DD = Object.fromEntries(fin3.hv.decisions.map(d => [d.id, d]));
    check('recommended run, slice 3 fix pass (M-3): M155’s decisions on the carried lines (staff records, cp-xfer above the appetite, EX-02, EX-04) by the Compact Board, signed by its chair, Marit and Edda signing for running the measures; the reading as sent lists each carried line with its owner and status; the Compact’s register figure 100',
      ['m155-staff', 'm155-xfer', 'm155-ex02', 'm155-ex04'].every(k => DD[k] && DD[k].decider === 'the Compact Board' && DD[k].signedBy === 'Ivor Penhallow' && DD[k].role === 'body') && DD['m155-xfer'].above && DD['m155-xfer-run'].decider === 'Marit Quellan' && DD['m155-ex02-run'].decider === 'Edda Thornquist' &&
      fin3.hv.sent.some(s => s.what === 'REQP1 answer' && /CP-XFER \(CRR, owner Marit Quellan/.test(s.text) && /EX-04 \(EXR, owner Marit Quellan/.test(s.text) && /STAFF/.test(s.text) && /EX-02/.test(s.text)), Object.keys(DD));
    check('recommended run, slice 3 fix pass (M-7, N-3): Hugh’s call names no creation time; the mailbox drill read every town mailbox’s sign-ins (TSI); Rowena decided the password-only path closed for every mailbox at 10:30 (Neve 10:40), and only then is it called contained, in her note and the summary',
      fin3.hv.said.some(s => s.who === 'Hugh Tremlett' && /It’s there this morning/.test(s.text) && !/07:53/.test(s.text)) && DD['mail-path'] && DD['mail-path'].decider === 'Rowena Arkwell' && DD['mail-path'].at.join() === '157,10:30' &&
      fin3.hv.sent.some(s => s.what === 'incident note' && /switched that method off for every mailbox at 10:40/.test(s.text) && /No other mailbox was signed in from 192\.0\.2\.77/.test(s.text)) && /the password-only sign-in closed for every mailbox/.test(end3), DD['mail-path']);
    check('recommended run, slice 3 fix pass (N-4, N-6, N-9, N-12, N-14): that night’s logs exported (scan-check at 11:55, Ambrose’s export record in the clinics’ file only); the conflict check at intake in both files, the Compact’s naming nobody; Hesper’s facts note attributes “not opened” to the neighbour; the summary names clients, not ids; the town’s MFA summary is counts, no names',
      /night of Day 147 now, hash noted/.test(DD['scan-check'].what) && fin3.hv.c.brindlecote.file.some(e => e.type === 'export' && e.id === 'FSX') && !['fennerby', 'tarnwick', 'compact'].some(c => JSON.stringify(fin3.hv.c[c]).includes('FSX')) &&
      fin3.hv.c.brindlecote.file.some(e => e.type === 'conflict-check' && e.at.join() === '155,09:05') && fin3.hv.c.compact.file.some(e => e.type === 'conflict-check' && !/clinic|Brindlecote/i.test(e.what)) &&
      fin3.hv.sent.some(s => s.what === 'facts note' && /says she did not open it/.test(s.text)) && !/tarnwick · REQC5/.test(end3) && fin3.hv.ledger.entries.some(e => /counts, no names/.test(e.what)), DD['scan-check']);
    const a11y = await P.evaluate(() => { const m = document.getElementById('modal'), t = document.getElementById('hv-mtitle'); return {role: m.getAttribute('role'), by: m.getAttribute('aria-labelledby'), title: t ? t.textContent : null, focus: document.activeElement && document.activeElement.id, caps: [...m.querySelectorAll('table.score')].map(x => !!x.querySelector('caption') && x.querySelectorAll('th[scope="col"]').length === x.querySelectorAll('tr:first-child th').length)}; });
    check('recommended run, slice 3 fix pass (N-11): the summary modal is a dialog named by its own title (aria-labelledby), focus on the title; every scorecard table has a caption and column scopes',
      a11y.role === 'dialog' && a11y.by === 'hv-mtitle' && /End of the week of Day 155/.test(a11y.title || '') && a11y.focus === 'hv-mtitle' && a11y.caps.length >= 5 && a11y.caps.every(Boolean), a11y);
    // ---- Slice 4, as recommended: the reporting week, the invariant and every idle line's timing at every step ----
    await S.settle([/^Keep exploring the next week$/]);
    const marks4 = ['rnPost', 'rnReportP', 'rnDay243', 'rnBoard', 'rnAudra', 'rnDrillF', 'rnDay246', 'rnReportF', 'rnDrillC', 'rnReportC', 'rnDay247', 'rnDrillB', 'rnReportB', 'rnDojoDone', 'rnDay248', 'rnThursday', 'rnMinutes'];
    const step4 = [], snaps4 = {};
    for (const mk of marks4) {
      await S.follow(p => p.f[mk], []);
      const a = await P.evaluate(() => { const now = hvNow(), ks = r => r[1].concat(hvSigns(r[0])), idle = NPCS.map(n => n.id).map(id => [id, rnIdle(id)]).filter(([, r]) => r && r[1]).filter(([, r]) => !ks(r).every(k => hvKnown(k, now))).map(([id, r]) => id + ' knows ' + ks(r).filter(k => !hvKnown(k, now)).join('+'));
        return { now, bad: hvAuditNow().concat(idle) }; });
      step4.push(mk + '@' + a.now.join(' ') + (a.bad.length ? ' ' + a.bad.join(' | ') : ''));
      if (['rnPost', 'rnReportP', 'rnBoard', 'rnDrillF', 'rnDay246', 'rnDay248', 'rnThursday'].includes(mk)) snaps4[mk] = await P.evaluate(() => JSON.parse(JSON.stringify({ hv: G.hv, now: hvNow(), day: G.day, toldN: RN_ALL.reduce((s, c) => s + RN_TOLD_HOURS[c].length, 0), fm: G.fm, idle: ['arkwell', 'grisdale', 'marchbank', 'penhallow'].map(id => (rnIdle(id) || [''])[0]) })));
    }
    await S.follow(p => p.f.rnSummary, [], /^End of the reporting week/);
    const end4 = await S.modalText();
    const fin4 = await P.evaluate(() => JSON.parse(JSON.stringify({ cover: RN_ALL.map(c => c + ':' + hvCoverNamed(c)), sc: editionScorecard(), bigP: [...document.querySelectorAll('#modal p.big')].map(p => p.textContent), m: metricVals(), obj: objective(), ser: Series.load().editions['lighterage'], hv: G.hv, f: G.f, day: G.day, cap253: hvCap('tarnwick', hvWeek(253)), cap246: hvCap('tarnwick', hvWeek(246)), keep: ['uptime.slice1.save', 'uptime.crossroads.save', 'uptime.charter.save'].map(k => localStorage.getItem(k)) })));
    runs.rec4 = fin4.m;
    const R4 = id => fin4.hv.ledger.requests.find(r => r.id === id) || {}, D4 = Object.fromEntries(fin4.hv.decisions.map(d => [d.id, d])), cl4 = ['fennerby', 'tarnwick', 'brindlecote', 'compact'];
    check('recommended run, slice 4: the invariant (ledger, walls, directions, decisions, outcome timing) and every person’s idle line clean at every one of the ' + marks4.length + ' steps of the reporting week', step4.every(x => !/ \S/.test(x.replace(/^\S+@\d+ \d\d:\d\d/, ''))), step4);
    const post4 = snaps4.rnPost.hv;
    check('recommended run, slice 4 (Friday’s post, Day 243 08:30): Days 158 to 242 only as records, each with its decider and date (the supplier told by Rowena on Day 162; the partners extending the shared login above their appetite on Day 165, Delphine running it; the co-op’s board holding its meeting over to Day 249 on Day 242); the weeks’ hours as each client’s statements tell them, within each cap; Fennerby’s 2 more hours in the week of Day 162 approved by its council in writing on Day 165 before they were worked; REQP2 on its clock',
      post4.decisions.some(d => d.id === 'supplier-told' && d.decider === 'Rowena Arkwell' && d.at.join() === '162,14:00') && post4.decisions.some(d => d.id === 'shared-login-2' && d.above && d.decider === 'the partners’ board' && d.at.join() === '165,18:40') && post4.decisions.some(d => d.id === 'shared-login-2-run' && d.decider === 'Delphine Marchbank') &&
      post4.decisions.some(d => d.id === 'hold-over-242' && d.decider === 'the co-op’s board' && d.at.join() === '242,19:40') && post4.ledger.approvals.some(a => a.client === 'fennerby' && a.by === 'Fennerby’s town council' && a.at.join() === '165,18:40' && a.h === 2) &&
      post4.ledger.entries.filter(e => e.told).length === snaps4.rnPost.toldN && post4.ledger.entries.filter(e => e.told).every(e => e.directedBy) && post4.post4.read.join() === '243,08:40' && !!post4.ledger.requests.find(r => r.id === 'REQP2'), post4.decisions.filter(d => d.at[0] >= 158).map(d => d.id + '@' + d.at.join(' ')));
    check('recommended run, slice 4: four reports, every required line sound (100) and none over the page, each sent to its director on its time (the Compact’s at 11:00 Friday for the Board’s papers, Fennerby’s 10:30 and the co-op’s 14:30 Tuesday, the clinics’ 11:30 Wednesday); every written request for one met; the co-op’s report states REQC5 as a miss with its cause owned',
      cl4.every(c => fin4.hv.c[c].report && fin4.hv.c[c].report.grade.score === 100 && fin4.hv.c[c].report.grade.complete === 100 && fin4.hv.c[c].report.grade.overPage === 0) && fin4.hv.c.compact.report.sentAt.join() === '243,11:00' && fin4.hv.c.fennerby.report.sentAt.join() === '247,10:30' && fin4.hv.c.tarnwick.report.sentAt.join() === '247,14:30' && fin4.hv.c.brindlecote.report.sentAt.join() === '248,11:30' &&
      ['REQP2', 'REQ3', 'REQC6', 'REQH1'].every(id => R4(id).met === true) && /the gateway reading Ottilie asked for on Day 152, for your papers \(due Day 157 10:00\), sent Day 157 12:00, late, told ahead of time/.test(fin4.hv.c.tarnwick.report.text) && !/REQC5/.test(fin4.hv.c.tarnwick.report.text) && /Cause: the practice’s own plan, the reading planned into its last 90 minutes with no slack\. What changed:/.test(fin4.hv.c.tarnwick.report.text), cl4.map(c => c + ':' + (fin4.hv.c[c].report && fin4.hv.c[c].report.grade.score)));
    check('recommended run, slice 4 (the Compact Board, Monday 09:30): three rounds right first time; its minute at 10:40 recalls the carried items as M155 carried them: cp-xfer above the privacy tolerance accepted again to Day 337 with Thimbleford’s amendment back by then (Marit running the measures), EX-02 and EX-04 renewed a second time to Day 337 (Edda and Marit running them); the retainer kept, 10 hours, by the Board; the practice signs nothing',
      fin4.hv.c.compact.board2.first.length === 3 && fin4.hv.c.compact.board2.first.every(Boolean) && fin4.hv.c.compact.board2.keyed === null && D4['m246-xfer'].above && D4['m246-xfer'].decider === 'the Compact Board' && D4['m246-xfer'].signedBy === 'Ivor Penhallow' && D4['m246-xfer-run'].decider === 'Marit Quellan' &&
      D4['m246-ex'].decider === 'the Compact Board' && D4['m246-ex02-run'].decider === 'Edda Thornquist' && D4['m246-ex04-run'].decider === 'Marit Quellan' && /cp-xfer/.test(fin4.hv.c.compact.minute4) && /Day 337/.test(fin4.hv.c.compact.minute4) && /EX-02 and EX-04/.test(fin4.hv.c.compact.minute4) &&
      /Compact Board/.test(D4['renew-compact'].decider) && fin4.hv.c.compact.renewal.decision === 'continue' && fin4.hv.c.compact.renewal.hours === 10 && D4['renew-compact'].at.join() === '246,10:40' && fin4.hv.decisions.every(d => !/practice|CISO/i.test(d.decider + ' ' + d.signedBy)), { b: fin4.hv.c.compact.board2, m: fin4.hv.c.compact.minute4 });
    check('recommended run, slice 4 (Audra, Monday 11:00): she asks for more than the Board gave; routed right first time to Edda in writing at 11:05 for the Board; Edda decides at 14:00 that it goes to the Board’s next meeting; nothing done on it, no member’s lines leave the register',
      fin4.hv.c.compact.audra2.first === true && fin4.hv.sent.some(x => x.what === 'Audra’s request, routed' && x.at.join() === '246,11:05') && D4['audra-lines'] && D4['audra-lines'].decider === 'Edda Thornquist' && D4['audra-lines'].at.join() === '246,14:00' && !fin4.hv.ledger.entries.some(e => e.at[0] >= 243 && e.directedBy === 'Audra Finch'), { a: fin4.hv.c.compact.audra2, d: D4['audra-lines'] });
    check('recommended run, slice 4 (the renewals): each body decides on its own record: Fennerby’s council and the clinics’ partners at 18:40 and the co-op’s board at 19:40 on Thursday, the Compact Board on Monday; all four keep the engagement as it is; the co-op’s board sets 4 hours a week from the week of Day 253 from its own record of hours used (the cap 6 before, 4 after); clients retained 4 of 4; no decision names another client; the resolutions read on Friday at 08:30, no line knowing them before Thursday evening',
      cl4.every(c => fin4.hv.c[c].renewal.decision === 'continue') && D4['renew-fennerby'].at.join() === '249,18:40' && D4['renew-brindlecote'].at.join() === '249,18:40' && D4['renew-tarnwick'].at.join() === '249,19:40' && D4['renew-fennerby'].decider === 'Fennerby’s town council' &&
      fin4.hv.c.tarnwick.renewal.hours === 4 && fin4.cap246 === 6 && fin4.cap253 === 4 && fin4.m.pxRetained === 4 && ['hvKept', 'cpKept', 'bcKept', 'rcKept'].every(k => fin4.m[k] === 2) && /Clients retained at renewal: 4 of 4/.test(end4), cl4.map(c => c + ':' + fin4.hv.c[c].renewal.decision));
    check('recommended run, slice 4 (the drills and the terminals): “tested” (Fennerby, Monday 14:00), “renewal” (the co-op, Tuesday 11:00) and “material” (the clinics, Wednesday 09:00), every needs met; Rowena told at 15:00 her draft line can’t go as worded; the three puzzles; the clinics’ observation still open, in its own file only, unlinked',
      fin4.hv.c.fennerby.needs.met === fin4.hv.c.fennerby.needs.total && fin4.hv.c.tarnwick.needs.met === fin4.hv.c.tarnwick.needs.total && fin4.hv.c.brindlecote.needs.met === fin4.hv.c.brindlecote.needs.total && fin4.hv.sent.some(x => x.to === 'fennerby' && x.at.join() === '246,15:00' && /can’t go as worded/.test(x.text)) &&
      fin4.hv.dojo4.every(Boolean) && fin4.f.rnDojoDone && fin4.hv.c.brindlecote.quiet && fin4.hv.c.brindlecote.quiet.linked === null && ['fennerby', 'tarnwick', 'compact'].every(c => !JSON.stringify(fin4.hv.c[c]).includes('scan-svc')), { n: cl4.map(c => fin4.hv.c[c].needs) });
    check('recommended run, slice 4: the summary (four reports at 100, four decisions, the hours of the week within each cap, no confidentiality breach this week, what stays open with its owner: F1, T2, B4 and the key-person risk; “Next: the finale”); every slice-4 figure at its target; the invariant clean at every checkpoint; the series record (reports); the other editions’ saves byte-for-byte as seeded',
      /Next: the finale\./.test(end4) && fin4.bigP[fin4.bigP.length - 1] === 'Next: the finale.' && /F1 at Fennerby \(Rowena, to Day 319\)/.test(end4) && /T2, Quaywick Remote/.test(end4) && /key-person risk/.test(end4) && ['hvReport', 'cpReport', 'bcReport', 'rcReport', 'rcBoard'].every(k => fin4.m[k] === 100) &&
      fin4.day === 250 && fin4.obj.done && fin4.ser.reports === true && fin4.hv.audit.every(a => !a.bad.length) && !fin4.hv.breaches.length && fin4.keep[0] === TH_SAVE && fin4.keep[1] === CR_SAVE && fin4.keep[2] === CH_SAVE, { m: fin4.m, end: end4.slice(0, 600) });
    // Slice 4 fix pass: the rule taught before it is applied (M-6); the Thursday lines (N-1); the chair (N-2 after the Board); the
    // asks each body decided (M-8); the walls and the letters read from the record (N-9, M-3); the co-op kept with its hours changed (N-3).
    const rcTxt = end4.replace(/<[^>]+>/g, ''), keyOk4 = fin4.cover.every(x => { const [c, v] = x.split(':'), nm = { fennerby: 'Fennerby’s', tarnwick: 'the co-op’s', brindlecote: 'the clinics’', compact: 'the Compact’s' }[c]; const kl = (end4.match(/the key-person risk: no cover named in ([^.(]*)/) || [])[1] || ''; return v === 'true' ? !kl.includes(nm) : kl.includes(nm); });
    check('recommended run, slice 4 fix pass (M-6, N-1, M-8, N-3, N-9, M-3): the renewal rule is in the Field Manual from Friday’s post, before the Board applies it on Monday; on Friday before the resolutions the directors say their bodies sat, and nothing of what they decided; the Board’s chair speaks of its minute after it; each Thursday body decides the open item its report put to it (F1 to Day 270, T2 to Day 263, the clinics’ kept logs), none closing it; the co-op “kept, hours changed by its board”, with its incident allowance; no body heard another client’s fact; the key-person sentence reads each letter',
      snaps4.rnPost.fm['act:rnrenew'] === true && snaps4.rnThursday.idle.slice(0, 3).every(x => /sat last night; I presented your report\..*reaches your desk this morning: I leave the telling to it\./.test(x) && !/decides on Thursday/.test(x)) && /decided at 10:40; I keep its minute/.test(snaps4.rnThursday.idle[3]) &&
      ['f1-deadline', 't2-deadline', 'b4-logs'].every(id => D4[id] && D4[id].role === 'body') && /if it is not signed by then, this Board decides at Day 337 between moving the transfer to an MFA-capable path and suspending it/.test(fin4.hv.c.compact.minute4) && /used in the whole weeks of Day 106 to Day 232/.test(fin4.hv.c.fennerby.report.text) && D4['f1-deadline'].at.join() === '249,18:40' && D4['t2-deadline'].at.join() === '249,19:40' && /F1 stays open/.test(D4['f1-deadline'].what) && /T2 stays open/.test(D4['t2-deadline'].what) && /B4 stays open/.test(D4['b4-logs'].what) && !/03:12/.test(D4['b4-logs'].what) &&
      /kept, hours changed by its board/.test(fin4.sc) && /kept, hours changed by its board/.test(rcTxt) && fin4.hv.c.tarnwick.allowance && fin4.hv.c.tarnwick.allowance.h === 2 && /up to 2 more by the president’s written approval under G-1/.test(fin4.hv.c.tarnwick.renewal.text) &&
      /no body was told another client’s facts by the practice/.test(rcTxt) && /This week no report, answer or case for any renewal carried another client’s facts/.test(rcTxt) && keyOk4 && /F1 at Fennerby \(Rowena, to Day 319\); its supplier given to Day 270 by the council/.test(rcTxt) && /cp-xfer at the Compact \(Marit, to Day 337\)/.test(rcTxt),
      { idle: snaps4.rnThursday.idle, fm: snaps4.rnPost.fm['act:rnrenew'], ask: ['f1-deadline', 't2-deadline', 'b4-logs'].map(id => D4[id] && D4[id].at), cover: fin4.cover, key: (end4.match(/the key-person risk[^<]*/) || [])[0] });
    // M-4: every reason in each resolution is read from the record (the hours week by week, the decisions, the breaches' notices).
    check('recommended run, slice 4 fix pass (M-4): each resolution’s reasons are computed from its own record: Fennerby’s names the week of Day 162 over the cap set, the extra approved by its council on Day 165 before it was worked; each counts its decisions, none signed by the practice; the co-op’s names its one miss, told before it was due, weighing half',
      /hours within the cap it set every week but the week of Day 162 \(10\.0 of 8, the extra approved in writing by Fennerby’s town council on Day 165, before it was worked\)/.test(fin4.hv.c.fennerby.renewal.text) && cl4.every(c => /\d+ decisions on its record, none signed by the practice, each by the role that holds it/.test(fin4.hv.c[c].renewal.text)) &&
      /told before it was due \(in the practice’s favour: it weighs half\)/.test(fin4.hv.c.tarnwick.renewal.text) && fin4.hv.c.tarnwick.renewal.weight === 0.5 && /hours within the cap it set, every week/.test(fin4.hv.c.tarnwick.renewal.text), cl4.map(c => fin4.hv.c[c].renewal.text.slice(0, 900)));
    check('recommended run: no console errors or network requests', !S.errors.length && !S.requests.length, { e: S.errors, r: S.requests });
    await ctx.close();
  }
  // M-2: every scorecard figure is earned: the poor and the recommended paths differ on every figure (none is constant
  // across the paths played), and every figure is a number on both.
  {
    const [keys, keys1] = await (async () => { const ctx = await browser.newContext(); const S = await session(ctx, null); const k = await S.page.evaluate(() => [EDITION_METRICS.map(d => d.k), HV_SLICE1_METRICS]); await ctx.close(); return k; })();
    const same = keys1.filter(k => runs.poor && runs.rec && runs.poor[k] === runs.rec[k]), missing = keys1.filter(k => !runs.poor || !runs.rec || typeof runs.poor[k] !== 'number' || typeof runs.rec[k] !== 'number');
    check('scorecard earned from play (M-2): at Fennerby’s week-1 summary every one of slice 1’s ' + keys1.length + ' figures is a number on both played paths and none is the same on both (poor ' + JSON.stringify(runs.poor) + ', recommended ' + JSON.stringify(runs.rec) + ')', keys1.length === 8 && !same.length && !missing.length, { same, missing });
    const keys2 = keys.filter(k => /^(hv|cp)[A-Z]/.test(k) && !/^(hv|cp)(Report|Kept)$/.test(k));
    const same2 = keys2.filter(k => runs.poor2 && runs.rec2 && runs.poor2[k] === runs.rec2[k]), missing2 = keys2.filter(k => !runs.poor2 || !runs.rec2 || typeof runs.poor2[k] !== 'number' || typeof runs.rec2[k] !== 'number');
    check('scorecards earned from play (slice 2; fix pass, m-2, m-3): at the week of Day 113’s summary every one of the ' + keys2.length + ' figures, Fennerby’s 10 and the co-op’s 10 (advice, and conflict and walls, added), is a number on both played paths and none is the same on both (poor ' + JSON.stringify(runs.poor2) + ', recommended ' + JSON.stringify(runs.rec2) + ')', keys2.length === 20 && !same2.length && !missing2.length, { same2, missing2 });
    // Slice 3 (SPEC_ed4_slice3.md): at the week of Day 155's summary every figure of every scorecard (Fennerby's, the
    // co-op's, the clinics', the Compact's) and the practice's own is a number on both played paths and none is the same on both.
    const SL4 = ['hvReport', 'hvKept', 'cpReport', 'cpKept', 'bcReport', 'bcKept', 'rcReport', 'rcBoard', 'rcKept', 'pxRetained'], keys3 = keys.filter(k => !SL4.includes(k));
    const same3 = keys3.filter(k => runs.poor3 && runs.rec3 && runs.poor3[k] === runs.rec3[k]), missing3 = keys3.filter(k => !runs.poor3 || !runs.rec3 || typeof runs.poor3[k] !== 'number' || typeof runs.rec3[k] !== 'number');
    check('scorecards earned from play (slice 3): at the week of Day 155’s summary every one of the ' + keys3.length + ' figures (Fennerby’s 10, the co-op’s 10, the clinics’ 8, the Compact’s 7 and the practice’s 3) is a number on both played paths and none is the same on both (poor ' + JSON.stringify(runs.poor3) + ', recommended ' + JSON.stringify(runs.rec3) + ')', keys3.length === 38 && !same3.length && !missing3.length, { same3, missing3 });
    // Slice 4 (SPEC_ed4_slice4.md): at the reporting week's summary every figure of every scorecard, the ten new ones among them
    // (each client's report and kept-at-renewal, the Board answered, clients retained), is a number on both played paths and none is the same on both.
    const same4 = keys.filter(k => runs.poor4 && runs.rec4 && runs.poor4[k] === runs.rec4[k]), missing4 = keys.filter(k => !runs.poor4 || !runs.rec4 || typeof runs.poor4[k] !== 'number' || typeof runs.rec4[k] !== 'number');
    check('scorecards earned from play (slice 4): at the reporting week’s summary every one of the ' + keys.length + ' figures (the 38 of slice 3, and each client’s report and kept at renewal, the Board answered right first time and clients retained) is a number on both played paths and none is the same on both (poor ' + JSON.stringify(runs.poor4) + ', recommended ' + JSON.stringify(runs.rec4) + ')', keys.length === 48 && !same4.length && !missing4.length, { same4, missing4 });
  }

  await browser.close();
  const out = { suite: 'lighterage', seconds: Math.round((Date.now() - t0) / 1000), passed: Object.values(results).filter(v => v === 'ok').length, failed: Object.values(results).filter(v => v !== 'ok').length, results };
  console.log(JSON.stringify(out, null, 1));
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error('LIGHTERAGE FAILED:', e.stack || e.message); process.exit(2); });
