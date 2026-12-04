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
      G = newState(1); started = true; hvState();
      for (const [k] of HV_STEPS) {
        if (k !== 'start') G.f[k] = true;
        if (k === 'hvDay107') hvC('fennerby').delegation = {client: 'fennerby', day: 108, to: 'Wenna Pollard', by: 'Rowena Arkwell', at: [107, '17:10']};
        const now = hvNow(); nows.push(hvMin(now));
        const maps = new Set(['hvpractice']), q = ['hvpractice'];
        while (q.length) { const m = q.shift(); for (const d of Object.values(MAPS[m].doors || {})) if (d.to && !d.locked && !maps.has(d.to)) { maps.add(d.to); q.push(d.to); } }
        reach.push(k + ':' + [...maps].sort().join('+'));
        // Every person present at that step is checked, whether the player can reach the map yet or not (a line behind a
        // locked door must know nothing early either).
        for (const n of NPCS) {
          if (n.cond && !n.cond(G)) continue;
          const [t, kn] = hvIdle(n.id);
          if (!t) bad.push(k + ' ' + n.id + ' says nothing');
          for (const o of new Set(kn.concat(hvSigns(t)))) if (!hvKnown(o, now)) bad.push(k + ' ' + n.id + ' knows ' + o + ': ' + t);
        }
      }
      out.timing = bad; out.reach = reach; out.monotonic = nows.every((m, i) => !i || m >= nows[i - 1]);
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
    check('outcome timing (M-6): at every step the narrative clock only moves forward; walking to every person who can be met at that step (Fennerby reachable only once the letter is signed), no line knows an outcome before its time, by its tags or by its own words; a line re-created early is caught by its tag, and untagged lines whose words know the engagement, the statement or tm-backup’s new password early are caught by their words; the edges (18:30 and noon on Tuesday caught, the outcome’s own time not)',
      r.monotonic && !r.timing.length && r.reach[0] === 'start:hvpractice' && r.reach[3] === 'hvLetterSent:hvpractice' && r.reach[4] === 'hvSigned:hvcouncil+hvpractice+hvtown' && r.auditEarly === 1 &&
      r.auditWords.length === 3 && /Rowena Arkwell knew call1/.test(r.auditWords.join()) && /Hilde Brennock knew statementAsked/.test(r.auditWords.join()) && /Neve Callard knew rotated/.test(r.auditWords.join()) &&
      r.auditEdges.length === 2 && /knew approved at Day 109 18:30/.test(r.auditEdges.join()) && /knew delegation at Day 107 12:00/.test(r.auditEdges.join()), {timing: r.timing, reach: r.reach, words: r.auditWords, edges: r.auditEdges});
    check('the east door (M-6): locked before Rowena’s call (“No client to visit yet”) and after it until the letter is signed (“not your client until the letter is signed”), open once it is signed',
      /No client to visit yet/.test(r.door[0]) && /not your client until the letter is signed/.test(r.door[1]) && r.door[2] === undefined, r.door);
    check('a save from before the fix pass (Fennerby’s letter, routes, drills and needs at the top) is moved under Fennerby, its routes and drills marked as Fennerby’s', r.migrated.letter === 86 && r.migrated.routes === 'fennerby:disable' && r.migrated.read === 'fennerby' && !r.migrated.top.length, r.migrated);
  }
  {
    const crCode = CR_SAVE;
    const msg = await U.page.evaluate(c => { try { sameEdition(decodeSave(c)); return 'loaded'; } catch (e) { return e.message; } }, crCode);
    const msg2 = await U.page.evaluate(c => { try { sameEdition(decodeSave(c)); return 'loaded'; } catch (e) { return e.message; } }, CH_SAVE);
    check('import: a Crossroads or a Charter save code is refused by Lighterage', /another Uptime edition/.test(msg) && /another Uptime edition/.test(msg2), { msg, msg2 });
    const fm = await U.page.evaluate(() => { G = newState(1); hvState(); return { cat: EDITION.fmActionsCat, intro: EDITION.fmIntro, key: EDITION.saveKey, techs: Object.keys(TECH).length, threats: Object.keys(THREATS).length, facts: Object.keys(FACTS), f3144: FACTS.hv3144a.desc }; });
    check('Field Manual and edition: practice notes (game), no ATT&CK technique, no alert mix, its own save key, the three verified facts', fm.cat === 'Practice notes (game)' && fm.techs === 0 && fm.threats === 0 && fm.key === 'uptime.lighterage.save' && fm.facts.join() === 'hv3144a,hvgvrr,hvnice', fm);
    const card = await U.page.evaluate(() => HV_3144A_HTML);
    const Q1 = '“Designate a qualified individual responsible for overseeing and implementing your information security program and enforcing your information security program (for purposes of this part, “Qualified Individual”).”';
    check('the comparison card quotes 16 CFR 314.4(a) as fetched (its opening with the defined term in curly marks as on LII (N-1), “may be employed by”, “To the extent”, (1) to (3)) and is labelled as binding the financial institutions the FTC’s rule covers, not a town; the Field Manual entry matches; no straight quote marks left',
      /comparison only/.test(card) && /not a town/.test(card) && card.includes(Q1) && fm.f3144.includes(Q1) && !card.includes('"Qualified') && !fm.f3144.includes('"Qualified') &&
      card.includes('“The Qualified Individual may be employed by you, an affiliate, or a service provider.”') && card.includes('(1) Retain responsibility for compliance with this part;') && card.includes('(2) Designate a senior member of your personnel responsible for direction and oversight of the Qualified Individual; and') &&
      card.includes('(3) Require the service provider or affiliate to maintain an information security program that protects you in accordance with the requirements of this part.”'), card.slice(0, 300));
    // B-1: no Lighterage text makes a categorical legal claim about what binds a town.
    const src = fs.readdirSync(path.resolve(__dirname, '../editions/lighterage')).filter(f => f.endsWith('.js') || f === 'edition.json').map(f => fs.readFileSync(path.resolve(__dirname, '../editions/lighterage', f), 'utf8')).join('\n');
    const claims = (src.match(/[^.’']*\b(no US rule|no U\.S\. rule|no law\b|no rule binds|no statute|nothing binds|binds no town)[^.]*/gi) || []);
    const scoped = /the rule on this card binds certain financial institutions, not a town; what any law requires of Fennerby is for the town’s attorney/.test(src);
    check('no categorical legal claim (B-1): no Lighterage text says “no US rule”, “no law”, “no rule binds”, “no statute” or “nothing binds”; the narration before the card is scoped to the card’s rule and leaves the law to the town’s attorney', !claims.length && scoped, claims);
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
    await S.follow(p => p.f.hvSummary, []);
    const st = await P.evaluate(() => ({ m: metricVals(), c: G.hv.c.fennerby, audit: G.hv.audit, decisions: G.hv.decisions, ledger: G.hv.ledger, keep: localStorage.getItem('uptime.charter.save'), sc: scorecardHtml(), said: G.hv.said }));
    runs.poor = st.m;
    const rmap = Object.fromEntries(st.c.routes.map(x => [x.key, x.first]));
    check('played (M-1, M-2): drill 1’s two traps cost 0.25 h each against the week’s spare; the broad query meets “Over what the week can spare”: asking the administrator is refused by her (“I can’t approve more”), the query is not run, and the first pick is recorded as a wrong route (who decides more hours)',
      over.waste === 0.5 && over.entries === 2 && over.said.length === 1 && /^Rowena Arkwell@107 10:30$/.test(over.said[0]) && over.routes.some(x => x.key === 'over-hours' && !x.first), over);
    check('played: the scorecard on the advice as sent (M-2, m-6): letter complete 43%; decisions routed to the client’s decider 38% (first picks: appetite, disable, over-hours, purchase and F1 wrong; restore, F2 and F3 right; Wenna’s hours ask not counted); hours 8.0 of 8, 0.5 on queries that decided nothing; register owners right first time 67%; council right first time 67%; one out-of-scope item sent; one response-time breach (REQ1, an answer held to Wednesday 16:30)',
      st.m.hvLetter === 43 && st.m.hvSigned === 38 && st.m.hvHours === 8 && st.m.hvWaste === 0.5 && st.m.hvOwned === 67 && st.m.hvCouncil === 67 && st.m.hvOut === 1 && st.m.hvBreaches === 1 &&
      !rmap.appetite && !rmap.disable && !rmap['over-hours'] && !rmap.purchase && !rmap['owner-F1'] && rmap.restore && rmap['owner-F2'] && rmap['owner-F3'] && !('hours' in rmap) && st.c.routes.length === 8 && st.c.hoursAsk.first === false &&
      st.c.council.first.join() === 'true,false,true' && st.c.register.owners.F1 === 'Rowena Arkwell' && st.ledger.requests.find(x => x.id === 'REQ1').answered.join() === '108,16:30', { m: st.m, routes: st.c.routes, council: st.c.council });
    check('played: one decider per decision, a Fennerby person or its council each time, never the practice (Wenna’s two decisions of Wednesday, defer-quote at 11:20 and hours-108 at 11:25, are hers: m-4; Rowena’s two at 11:40, disable and rotate: M-4; the council’s appetite and carry at 18:40: m-9); the ledger’s entries each on their own client; the invariant clean at all five checkpoints; the Charter save byte-for-byte unchanged',
      st.decisions.length === 10 && st.decisions.every(d => /Rowena Arkwell|Hilde Brennock|Wenna Pollard/.test(d.signedBy)) && ['defer-quote', 'hours-108'].every(id => { const d = st.decisions.find(x => x.id === id); return d && d.decider === 'Wenna Pollard'; }) &&
      st.decisions.find(d => d.id === 'defer-quote').at.join() === '108,11:20' && st.decisions.find(d => d.id === 'hours-108').at.join() === '108,11:25' && st.decisions.find(d => d.id === 'rotate').at.join() === '107,11:40' && st.decisions.find(d => d.id === 'carry').decider === 'Fennerby’s town council' &&
      st.ledger.entries.every(e => e.bucket === e.client) && !st.ledger.approvals.length && st.audit.length === 5 && st.audit.every(a => !a.bad.length) && st.keep === CH_SAVE, { d: st.decisions.map(d => d.id + ':' + d.signedBy + '@' + d.at.join(' ')), a: st.audit });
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
    check('recommended run: the series record (started, client 1), the objective done (“Next: client 2, the water co-op.”), the invariant clean at all five checkpoints, the Town Hall, Crossroads and Charter saves byte-for-byte as seeded',
      fin.ser.started && fin.ser.client1 && fin.obj.done && /Next: client 2, the water co-op\./.test(fin.obj.text) && fin.audit.length === 5 && fin.audit.every(a => !a.bad.length) && fin.keep[0] === TH_SAVE && fin.keep[1] === CR_SAVE && fin.keep[2] === CH_SAVE, fin);
    check('recommended run: no console errors or network requests', !S.errors.length && !S.requests.length, { e: S.errors, r: S.requests });
    await ctx.close();
  }
  // M-2: every scorecard figure is earned: the poor and the recommended paths differ on every figure (none is constant
  // across the paths played), and every figure is a number on both.
  {
    const keys = await (async () => { const ctx = await browser.newContext(); const S = await session(ctx, null); const k = await S.page.evaluate(() => EDITION_METRICS.map(d => d.k)); await ctx.close(); return k; })();
    const same = keys.filter(k => runs.poor && runs.rec && runs.poor[k] === runs.rec[k]), missing = keys.filter(k => !runs.poor || !runs.rec || typeof runs.poor[k] !== 'number' || typeof runs.rec[k] !== 'number');
    check('scorecard earned from play (M-2): every one of the ' + keys.length + ' figures is a number on both played paths and none is the same on both (poor ' + JSON.stringify(runs.poor) + ', recommended ' + JSON.stringify(runs.rec) + ')', keys.length === 8 && !same.length && !missing.length, { same, missing });
  }

  await browser.close();
  const out = { suite: 'lighterage', seconds: Math.round((Date.now() - t0) / 1000), passed: Object.values(results).filter(v => v === 'ok').length, failed: Object.values(results).filter(v => v !== 'ok').length, results };
  console.log(JSON.stringify(out, null, 1));
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error('LIGHTERAGE FAILED:', e.stack || e.message); process.exit(2); });
