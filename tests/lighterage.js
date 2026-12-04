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
      out.needs = Object.values(HV_DRILLS.fennerby).map(D => { const g = D.verdicts.find(v => v.good); const n = [].concat(g.needs || []);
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
      const PATHS = {rec: {when: 'now', route: 'ask', breach: false}, poor: {when: 'later', route: 'ask', breach: true}, decline: {when: 'now', route: 'decline', breach: false}};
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
          // Slice 2 fix pass (M-8): in week 2 no Fennerby person reports the restores done, logged or "by Friday".
          if (now[0] >= 113 && HV_CLIENTS.fennerby.people.includes(n.name) && /(restore|FIN-01|PRM-01)/.test(t) && /\b(by Friday|logged|restored)\b/.test(t)) bad.push(tag + ' ' + k + ' ' + n.id + ' reports the restores: ' + t);
          if (now[0] >= 113) out.week2Lines = (out.week2Lines || []).concat([tag + ':' + k + ':' + n.id + ':' + t]);
          // Slice 2: the walls, at every step: no client's person speaks another client's names.
          const own = Object.keys(HV_CLIENTS).find(id => HV_CLIENTS[id].people.includes(n.name));
          if (own) for (const id in HV_CLIENTS) if (id !== own && (hvNamesIn(t, id).length || hvFactsIn(t, id).filter(x => !hvMoveCovers(id, own, [x], [])).length)) bad.push(tag + ' ' + k + ' ' + n.id + ' speaks ' + id + '’s name or fact: ' + t);
        }
      }
      };
      walk(null, 'flags'); walk(PATHS.rec, 'rec'); walk(PATHS.poor, 'poor'); walk(PATHS.decline, 'decline');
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
      out.coopBuild = Object.keys(HV_DRILLS.tarnwick).map(k => try_(() => hvDrillBuild(k, 'tarnwick'))).join();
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
    check('the walls (slice 2): every co-op drill builds from the co-op’s own store; refused at build: a Fennerby record, a Fennerby person (Neve), “what Fennerby’s records showed”, and a co-op record in a Fennerby drill; a Fennerby drill result recorded under the co-op is caught',
      r.coopBuild === 'built,built' && /wall: record ACC is not in tarnwick’s store/.test(r.drillFact) && /wall: source a is neither a record in tarnwick’s store nor one of tarnwick’s people/.test(r.drillPerson) && /neither a record/.test(r.drillMemory) && /wall: record VGL is not in fennerby’s store/.test(r.drillReverse) && r.drillUnder === 1, r);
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
    check('Field Manual and edition: practice notes (game), no ATT&CK technique, no alert mix, its own save key, the three verified facts', fm.cat === 'Practice notes (game)' && fm.techs === 0 && fm.threats === 0 && fm.key === 'uptime.lighterage.save' && fm.facts.join() === 'hv3144a,hvgvrr,hvnice', fm);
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
    await S.follow(p => p.ui && p.ui.type === 'say' && /More is the council’s to decide, not mine/.test(p.ui.text), [/^Send the plan to Rowena$/], /More is the council’s to decide, not mine/);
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
    const fin2 = await P.evaluate(() => JSON.parse(JSON.stringify({ m: metricVals(), obj: objective(), ser: Series.load().editions['lighterage'], hv: G.hv, f: G.f, captions: document.querySelectorAll('#modal caption').length, keep: ['uptime.slice1.save', 'uptime.crossroads.save', 'uptime.charter.save'].map(k => localStorage.getItem(k)) })));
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
    check('recommended run: no console errors or network requests', !S.errors.length && !S.requests.length, { e: S.errors, r: S.requests });
    await ctx.close();
  }
  // M-2: every scorecard figure is earned: the poor and the recommended paths differ on every figure (none is constant
  // across the paths played), and every figure is a number on both.
  {
    const [keys, keys1] = await (async () => { const ctx = await browser.newContext(); const S = await session(ctx, null); const k = await S.page.evaluate(() => [EDITION_METRICS.map(d => d.k), HV_SLICE1_METRICS]); await ctx.close(); return k; })();
    const same = keys1.filter(k => runs.poor && runs.rec && runs.poor[k] === runs.rec[k]), missing = keys1.filter(k => !runs.poor || !runs.rec || typeof runs.poor[k] !== 'number' || typeof runs.rec[k] !== 'number');
    check('scorecard earned from play (M-2): at Fennerby’s week-1 summary every one of slice 1’s ' + keys1.length + ' figures is a number on both played paths and none is the same on both (poor ' + JSON.stringify(runs.poor) + ', recommended ' + JSON.stringify(runs.rec) + ')', keys1.length === 8 && !same.length && !missing.length, { same, missing });
    const same2 = keys.filter(k => runs.poor2 && runs.rec2 && runs.poor2[k] === runs.rec2[k]), missing2 = keys.filter(k => !runs.poor2 || !runs.rec2 || typeof runs.poor2[k] !== 'number' || typeof runs.rec2[k] !== 'number');
    check('scorecards earned from play (slice 2; fix pass, m-2, m-3): at the week of Day 113’s summary every one of the ' + keys.length + ' figures, Fennerby’s 10 and the co-op’s 10 (advice, and conflict and walls, added), is a number on both played paths and none is the same on both (poor ' + JSON.stringify(runs.poor2) + ', recommended ' + JSON.stringify(runs.rec2) + ')', keys.length === 20 && !same2.length && !missing2.length, { same2, missing2 });
  }

  await browser.close();
  const out = { suite: 'lighterage', seconds: Math.round((Date.now() - t0) / 1000), passed: Object.values(results).filter(v => v === 'ok').length, failed: Object.values(results).filter(v => v !== 'ok').length, results };
  console.log(JSON.stringify(out, null, 1));
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error('LIGHTERAGE FAILED:', e.stack || e.message); process.exit(2); });
