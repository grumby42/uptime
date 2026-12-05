// Uptime Town Hall — Playwright playthrough bot + checks.
// Plays from New game through the Front Desk, the Mail Room, Clerks' Row, Market Square, Records Hall, the IT Basement, the Server Room, the Water Plant
// and Council Chambers to the edition ending using real inputs:
//   desktop: keyboard (arrows, Z, X, Enter, Shift); phone: taps on the on-screen pad and on menu options.
// Usage: node bot.js desktop|phone [outdir]   (UPTIME_FILE=file:///... to test another build)
// Also checks: no Quiet Thread technique ever shows up as an ordinary alert, and the series save
// (quietThread) survives the mid-game reload.
// Crossroads (edition 2): UPTIME_FILE=.../editions/crossroads/index.html (or UPTIME_EDITION=crossroads) plays the
// prologue, the Public Library, the School District, the Community Clinic, Fire & EMS Dispatch, the Regional Airport and the
// finale (the Compact-wide incident) to the edition ending, on one track: TRACK=manager (default) or TRACK=dfir. It checks the
// track lock in the series save, a save/reload mid-Library, mid-district, mid-Clinic, mid-Dispatch, mid-Airport and
// mid-finale, the Airport's summary and the ending; then it starts New Game+ from the ending and plays its prologue to the
// offers: the first track shows as taken, the other is taken on the second save slot, and the first save and the Town Hall
// save are left byte-for-byte as they were. The run is capped at 45 minutes (the Town Hall phone run needs about 26).
// Charter (edition 3): UPTIME_EDITION=charter plays the prologue (the appointment, the remit, the risk-appetite statement,
// the register's owners) and Budget (three drills, the allocation, the directive, the terminals, the Board's budget round)
// to the week's summary, with a save/reload mid-Budget, then District 2, Suppliers (the drills, the tiering, Thimbleford's
// notice, the directive, the clause plan, the terminals, the Supplier round) to its summary, with a save/reload
// mid-Suppliers, then District 3, Policy (the drills, the exception register's intake, the consultation, the replies,
// the directive, the policy library, the terminals, the Policy round) to its summary, with a save/reload mid-Policy, then
// District 4, the Board report (the drills, the quarter's records, the directive, the terminals, the report sent as
// recommended, the members' questions) to its summary, with a save/reload mid-report, then the finale (the incident log,
// containment, the drills, the three facts packets sent as recommended and on time, the members' call, the decision log,
// the directive, Noor's determination, the clock, the chair's statement, the terminals, the Board's debrief) to the
// edition's end, with a save/reload mid-finale; it checks the series record, the acceptances, the supplier, policy, report
// and finale scorecards, the register and the invariant at all ten checkpoints. CHSEND=late (Charter slice 5 fix pass)
// sends packet 1 held, packet 2 through Edda and packet 3 held; CHSEND=via sends packet 1 through the chair, packet 2
// held and packet 3 through Ada: every row still as recommended, so the run checks the late and misrouted paths to the
// edition's end (the Board's questions on the packets' times and routes, the chair's citation, no Noor or chair line
// on a packet before it reached them).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const FILE = process.env.UPTIME_FILE || 'file://' + path.resolve(__dirname, '../editions/' + (process.env.UPTIME_EDITION || 'town-hall') + '/index.html');
const CH = /charter/.test(FILE);
const HV = /lighterage/.test(FILE);
const CR = /crossroads/.test(FILE), TRACK = process.env.TRACK === 'dfir' ? 'dfir' : 'manager';
const MODE = process.argv[2] || 'desktop';
const GAMER = process.env.GAMER === '1';
const CHSEND = process.env.CHSEND === 'late' ? {P1: 'held', P2: 'via', P3: 'held'} : process.env.CHSEND === 'via' ? {P1: 'via', P2: 'held', P3: 'via'} : null;
const OUT = process.argv[3] || process.env.UPTIME_OUT || __dirname + '/out';
fs.mkdirSync(OUT, { recursive: true });
const KEY = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', a: 'z', b: 'x', start: 'Enter', select: 'Shift' };
const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch();
  const phone = MODE === 'phone';
  const ctx = await browser.newContext(phone
    ? { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
    : { viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errors = [], requests = [];
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('request', r => { if (!r.url().startsWith('file://') && !r.url().startsWith('data:') && !r.url().startsWith('blob:')) requests.push(r.url()); });
  // UPTIME_HIGHLIGHT_LOG=path: record every answer list the game opens (tests/highlight.js reads it).
  if (process.env.UPTIME_HIGHLIGHT_LOG) {
    const logPath = process.env.UPTIME_HIGHLIGHT_LOG; fs.writeFileSync(logPath, '');
    await page.exposeFunction('__hlLog', rec => fs.appendFileSync(logPath, JSON.stringify(rec) + '\n'));
    await page.addInitScript(() => {
      window.addEventListener('DOMContentLoaded', () => {
        const pinned = it => !!(it.pin || it.done || (it.meta && (it.meta.back || it.meta.done || it.meta.decide || it.meta.ai)));
        for (const kind of ['openModal', 'choose']) {
          const orig = UI[kind].bind(UI);
          UI[kind] = function (...args) {
            const items = kind === 'openModal' ? args[2] : args[1], o = (kind === 'openModal' ? args[3] : args[2]) || {};
            const pr = orig(...args);
            const st = kind === 'openModal' ? UI.modal : UI.choice;
            const cur = st.items[st.cursor] || {};
            window.__hlLog({kind, title: String(args[0] || '').slice(0, 80), shuffle: !!o.shuffle, nav: o.nav === undefined ? null : o.nav, cursorOpt: o.cursor !== undefined,
              items: items.map(it => ({label: it.label, good: !!(it.meta && it.meta.good), pin: pinned(it), dis: !!it.disabled, verdict: !!(it.meta && it.meta.verdict), back: !!(it.meta && it.meta.back)})),
              cursorLabel: cur.label, cursorGood: !!(cur.meta && cur.meta.good), cursorPinned: pinned(cur)});
            return pr;
          };
        }
      });
    });
  }
  // UPTIME_MODAL_LOG=path: record every graded modal the game opens (title, body, items, options), once each, as JSON lines
  // (tests/modalfit.js replays them at five viewports and fails if an option is ever clipped or off-screen).
  if (process.env.UPTIME_MODAL_LOG) {
    const logPath = process.env.UPTIME_MODAL_LOG; fs.writeFileSync(logPath, '');
    await page.exposeFunction('__mdLog', rec => fs.appendFileSync(logPath, JSON.stringify(rec) + '\n'));
    await page.addInitScript(() => {
      window.addEventListener('DOMContentLoaded', () => {
        const seen = new Set(), orig = UI.openModal.bind(UI);
        const pinned = it => !!(it.pin || it.done || (it.meta && (it.meta.back || it.meta.done || it.meta.decide || it.meta.ai)));
        UI.openModal = function (title, body, items, o) {
          try {
            const free = (items || []).filter(it => !pinned(it)), good = free.filter(it => it.meta && it.meta.good);
            if (good.length && good.length < free.length) {
              const key = title + '\u0001' + body + '\u0001' + items.map(it => it.label).join('\u0001');
              if (!seen.has(key)) {
                seen.add(key); o = o || {};
                window.__mdLog({title: String(title), body: String(body), o: {shuffle: !!o.shuffle, multi: o.multi || 0, cls: o.cls || '', closable: o.closable !== false, cursor: o.cursor === undefined ? null : o.cursor, lr: !!o.lr},
                  items: items.map(it => ({label: it.label, note: it.note || '', disabled: !!it.disabled, done: !!it.done, pin: !!it.pin,
                    meta: {good: !!(it.meta && it.meta.good), back: !!(it.meta && it.meta.back), done: !!(it.meta && it.meta.done), decide: !!(it.meta && it.meta.decide), ai: !!(it.meta && it.meta.ai), lr: !!(it.meta && it.meta.lr)}}))});
              }
            }
          } catch (e) {}
          return orig(title, body, items, o);
        };
      });
    });
  }
  await page.goto(FILE);
  await page.waitForFunction(() => window.__UPTIME && window.__UPTIME.peek().ui);
  await page.evaluate(() => { __UPTIME.seed(20261027); __UPTIME.turbo(true); });
  const peek = () => page.evaluate(() => __UPTIME.peek());
  const shot = name => page.screenshot({ path: `${OUT}/${MODE}-${name}.png` });

  async function press(btn) {
    if (phone) await page.tap(`[data-btn="${btn}"]`);
    else await page.keyboard.press(KEY[btn]);
  }
  async function pick(p, idx) {
    const u = p.ui;
    if (phone) {
      await sleep(370); // a person can't tap faster than the UI's ghost-click guard either
      const sel = u.type === 'modal' ? `#mopts [data-i="${idx}"]` : `#popts [data-i="${idx}"]`;
      await page.tap(sel); return;
    }
    let cur = u.cursor, guard = 0;
    while (cur !== idx && guard++ < 20) {
      await press(u.type === 'modal' ? 'down' : 'right');
      const q = await peek(); if (!q.ui || q.ui.type !== u.type) return; cur = q.ui.cursor;
    }
    await press('a');
  }
  let escTried = false;
  const stats = { battles: 0, says: 0, steps: 0, shots: {}, alertTechs: {} };
  const QT_TECHS = await page.evaluate(() => Object.keys(QT_TECH));
  function chooseIndex(p) {
    const u = p.ui, o = u.options;
    const en = i => o[i] && !o[i].disabled;
    const find = f => o.findIndex((x, i) => en(i) && f(x.meta || {}, x));
    if (p.battle && GAMER && !p.battle.story) {
      const c = find(m => m.kind === 'close'); if (c >= 0) return c;
      const v = find(m => m.verdict === 'fp'); if (v >= 0) return v;
      return 0;
    }
    if (p.battle) {
      const b = p.battle;
      if (find(m => m.kind === 'close') >= 0) {
        stats.battles++;
        const esc = find(m => m.kind === 'escalate');
        if (esc >= 0 && b.kind === 'mal' && b.ev >= 50 && !escTried) { escTried = true; return esc; }
        if (b.ev < 70) {
          let best = -1, bs = -1;
          o.forEach((x, i) => { const m = x.meta || {}; if (en(i) && m.kind === 'ability' && m.type === 'inv') { const s = m.eff * 10 - m.cost; if (s > bs) { bs = s; best = i; } } });
          if (best >= 0) return best;
        }
        return find(m => m.kind === 'close');
      }
      if (find(m => m.verdict) >= 0) return find(m => m.verdict === b.kind);
      if (find(m => m.good !== undefined) >= 0 && o.some(x => x.meta && x.meta.back)) return find(m => m.good === true);
      if (find(m => m.idx !== undefined) >= 0) return o.length - 1;
    }
    if (CR && o.some(x => x.meta && x.meta.track)) return find(m => m.track === TRACK);
    // Charter's allocation editor is not graded line by line: meta.bot marks the next step to the recommended allocation.
    if (CH && CHSEND && o.some(x => x.meta && x.meta.send)) { const pk = o.find(x => x.meta && x.meta.packet).meta.packet; return find(m => m.send === CHSEND[pk]); }
    if (CH || HV) { const bt = find(m => m.bot === true); if (bt >= 0) return bt; }
    if (o.some(x => x.meta && x.meta.k === 'new')) {
      const want = p.__wantContinue ? 'cont' : 'new';
      return find(m => m.k === want);
    }
    const g = find(m => m.good === true); if (g >= 0) return g;
    return find(() => true);
  }
  async function handleUI(p) {
    const u = p.ui;
    if (u.type === 'say') { stats.says++; if (phone) { await sleep(370); await page.tap('#panel'); } else await press('a'); return; }
    if (u.type === 'modal' && u.multi) {
      const goods = u.options.map((x, i) => x.meta && x.meta.good ? i : -1).filter(i => i >= 0);
      const todo = goods.filter(i => !u.sel.includes(i));
      if (todo.length && u.sel.length < u.multi) return pick(p, todo[0]);
      return pick(p, u.options.findIndex(x => x.done));
    }
    return pick(p, chooseIndex(p));
  }
  function bfs(p, gx, gy, goalIsTile) {
    const H = p.solid.length, W = p.solid[0].length;
    const doorSet = new Set(Object.keys(p.doors || {}));
    const ok = (x, y) => x >= 0 && y >= 0 && x < W && y < H && (!p.solid[y][x]) &&
      (!(doorSet.has(x + ',' + y)) || (x === gx && y === gy)) && !(p.map === 'hub' && y >= 11 && gy < 11 && !(p.f.vexDone));
    const goals = goalIsTile ? [[gx, gy]] : Object.values(DIR).map(([dx, dy]) => [gx + dx, gy + dy]).filter(([x, y]) => ok(x, y));
    const key = (x, y) => x + ',' + y;
    const prev = new Map([[key(p.x, p.y), null]]);
    const q = [[p.x, p.y]];
    while (q.length) {
      const [x, y] = q.shift();
      if (goals.some(([a, b]) => a === x && b === y)) {
        const path = []; let k = key(x, y);
        while (prev.get(k)) { const [d, pk] = prev.get(k); path.unshift(d); k = pk; }
        return { path, end: [x, y] };
      }
      for (const [d, [dx, dy]] of Object.entries(DIR)) {
        const nx = x + dx, ny = y + dy, nk = key(nx, ny);
        if (prev.has(nk) || !ok(nx, ny)) continue;
        prev.set(nk, [d, key(x, y)]); q.push([nx, ny]);
      }
    }
    return null;
  }
  // Next door to take toward another map: breadth-first search over the maps' unlocked doors.
  async function nextDoor(from, to) {
    const doors = await page.evaluate(() => Object.fromEntries(Object.entries(MAPS).map(([k, v]) => [k, Object.entries(v.doors || {}).filter(([, d]) => d.to && !d.locked).map(([xy, d]) => [xy, d.to])])));
    const prev = new Map([[from, null]]), q = [from];
    while (q.length) {
      const m = q.shift();
      if (m === to) { let k = m, hop = null; while (prev.get(k)) { hop = prev.get(k); k = hop[0]; } return hop[1].split(',').map(Number); }
      for (const [xy, t] of doors[m] || []) if (!prev.has(t)) { prev.set(t, [m, xy]); q.push(t); }
    }
    throw new Error('no door route ' + from + ' -> ' + to);
  }
  async function navigate(p) {
    let o = p.objective;
    // Worm containment: no laptop is coloured, so find the spreading ones from the fleet-search evidence, as a player would.
    if (p.map === 'clerks' && p.f.crContain && !p.f.crContained) {
      const t = await page.evaluate(() => { const r = crFleetRows().find(x => /different laptop addresses/.test(x.text) && !crIsolated(x.h)); return r ? crHostXY(r.h) : null; });
      if (t) o = { map: 'clerks', x: t.x, y: t.y };
    }
    let gx, gy, tile = false;
    if (p.map !== o.map) { tile = true; [gx, gy] = await nextDoor(p.map, o.map); }
    else { gx = o.x; gy = o.y; tile = !!o.step; }
    const r = bfs(p, gx, gy, tile);
    if (!r) throw new Error('no path to ' + JSON.stringify(o) + ' from ' + p.map + ' ' + p.x + ',' + p.y);
    if (r.path.length === 0) {
      if (tile) { await press(p.dir); return; }
      const d = Object.entries(DIR).find(([, [dx, dy]]) => p.x + dx === gx && p.y + dy === gy)[0];
      if (p.dir !== d) { await press(d); await sleep(30); }
      await press('a'); return;
    }
    const d = r.path[0];
    const before = [p.map, p.x, p.y].join();
    await press(d); stats.steps++;
    for (let i = 0; i < 60; i++) {
      await sleep(15);
      const q = await peek();
      if (q.ui || q.busy || [q.map, q.x, q.y].join() !== before) break;
    }
  }

  const t0 = Date.now();
  let savedCheckRn = null, savedCheckHv = null, savedCheckHv2 = null, savedCheckCp = null, savedCheckBc = null, savedCheckPx = null, savedCheckCh = null, savedCheckChSup = null, savedCheckChPol = null, savedCheckChRep = null, savedCheckChFin = null, savedCheckCr = null, savedCheckSd = null, savedCheckCn = null, savedCheckDp = null, savedCheckAp = null, savedCheckFn = null, savedCheck = null, savedCheckMail = null, savedCheckClerks = null, savedCheckMarket = null, savedCheckRecords = null, savedCheckBasement = null, savedCheckServer = null, savedCheckWater = null, savedCheckCouncil = null, iter = 0, lastProgress = Date.now(), lastSig = '';
  // Save from the Start menu, reload the page, Continue, and compare the state (plus the export-code round trip).
  async function saveReload() {
    const before = await peek();
    const waitK = async k => { for (let i = 0; i < 100; i++) { const q = await peek(); if (q.ui && q.ui.type === 'modal') { const j = q.ui.options.findIndex(x => x.meta && x.meta.k === k); if (j >= 0) return [q, j]; } await sleep(20); } throw new Error('menu option ' + k + ' never appeared: ' + JSON.stringify((await peek()).ui)); };
    const waitTitle = async t => { for (let i = 0; i < 100; i++) { const q = await peek(); const h = await page.textContent('#modal'); if (q.ui && q.ui.type === 'modal' && h.includes(t)) return q; await sleep(20); } throw new Error('modal ' + t + ' never appeared'); };
    const tag = before.map === 'hub' ? '' : '-' + before.map;
    await press('start');
    let [q, j] = await waitK('score'); await pick(q, j);
    q = await waitTitle('Now'); await shot('scorecard' + tag); await pick(q, 0);
    [q, j] = await waitK('fm'); await pick(q, j);
    q = await waitTitle('complete'); await shot('fieldmanual' + tag); await pick(q, 0);
    [q, j] = await waitK('save'); await pick(q, j);
    q = await waitTitle('Saved'); await pick(q, 0);
    [q, j] = await waitK('close'); await pick(q, j);
    const code = await page.evaluate(() => encodeSave(__UPTIME.state()));
    await page.reload();
    await page.waitForFunction(() => window.__UPTIME && window.__UPTIME.peek().ui);
    await page.evaluate(() => __UPTIME.turbo(true));
    [q, j] = await waitK('cont'); await pick(q, j);
    await sleep(100);
    const after = await peek();
    const same = ['map', 'x', 'y', 'day', 'rank', 'queue', 'mfa'].every(k => JSON.stringify(before[k]) === JSON.stringify(after[k])) &&
      JSON.stringify(before.f) === JSON.stringify(after.f) && JSON.stringify(before.party) === JSON.stringify(after.party) &&
      JSON.stringify(before.qt) === JSON.stringify(after.qt) && JSON.stringify(before.extra) === JSON.stringify(after.extra) &&
      JSON.stringify(before.metrics) === JSON.stringify(after.metrics);
    const decoded = await page.evaluate(c => { try { const g = decodeSave(c); return g.day; } catch (e) { return 'ERR ' + e.message; } }, code);
    return { restored: same, exportRoundTrip: decoded === before.day, day: before.day, map: before.map, x: before.x, y: before.y };
  }
  await shot('title');
  while (true) {
    if (++iter > 60000 || Date.now() - t0 > 45 * 60 * 1000) throw new Error('bot timed out at iteration ' + iter);
    const p = await peek();
    const sig = JSON.stringify([p.map, p.x, p.y, p.ui && p.ui.type, p.ui && (p.ui.text || '').slice(0, 30), p.ui && p.ui.options && p.ui.options.map(o => o.label).join('|').slice(0, 80), p.ui && p.ui.sel, p.objective && p.objective.text, p.battle && p.battle.ev, p.battle && p.battle.dwell]);
    if (sig !== lastSig) { lastSig = sig; lastProgress = Date.now(); }
    if (p.battle && !p.battle.story) stats.alertTechs[p.battle.tech] = (stats.alertTechs[p.battle.tech] || 0) + 1;
    else if (Date.now() - lastProgress > 15000) throw new Error('stuck: ' + sig);
    if (p.extra && p.extra.ccSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) break;
    if (CR && p.extra && p.extra.crSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) break;
    if (CH && p.extra && p.extra.chFinSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) break;
    if (HV && p.extra && p.extra.hvSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) break;
    if (HV && p.map === 'hvpractice' && !p.ui && !stats.shots.hvpractice && p.started && p.f.hvTerms) { stats.shots.hvpractice = 1; await shot('hv-practice'); }
    if (HV && p.map === 'hvtown' && !p.ui && !stats.shots.hvtown && p.started) { stats.shots.hvtown = 1; await shot('hv-town'); }
    if (HV && p.map === 'hvcouncil' && !p.ui && !stats.shots.hvcouncil && p.started) { stats.shots.hvcouncil = 1; await shot('hv-council'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.letter && /^The engagement letter · Fennerby/.test(await page.textContent('#modal .mhead'))) { stats.shots.letter = 1; await shot('hv-letter'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.card && /^Before you draft/.test(await page.textContent('#modal .mhead'))) { stats.shots.card = 1; await shot('hv-card'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.plan && /^The first 30 days · Fennerby/.test(await page.textContent('#modal .mhead'))) { stats.shots.plan = 1; await shot('hv-plan'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.resolution && /^The council’s resolution/.test(await page.textContent('#modal .mhead'))) { stats.shots.resolution = 1; await shot('hv-resolution'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.hvend && /^End of Fennerby’s first week/.test(await page.textContent('#modal .mhead'))) { stats.shots.hvend = 1; await shot('hv-end'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.report && /^The report · /.test(await page.textContent('#modal .mhead'))) { stats.shots.report = 1; await shot('hv-report'); }
    if (CH && p.map === 'choffice' && !p.ui && !stats.shots.charter && p.started && p.f.chBudgetBrief) { stats.shots.charter = 1; await shot('charter-office'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.alloc && /Budget · next year/.test(await page.textContent('#modal .mhead'))) { stats.shots.alloc = 1; await shot('charter-allocation'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.appetite && /^Risk appetite ·/.test(await page.textContent('#modal .mhead'))) { stats.shots.appetite = 1; await shot('charter-appetite'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.tiers && /^The supplier register · tiers/.test(await page.textContent('#modal .mhead'))) { stats.shots.tiers = 1; await shot('charter-tiers'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.plan && /^Clause plan ·/.test(await page.textContent('#modal .mhead'))) { stats.shots.plan = 1; await shot('charter-plan'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.timeline && /^The Compact’s timeline/.test(await page.textContent('#modal .mhead'))) { stats.shots.timeline = 1; await shot('charter-timeline'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.intake && /^The exception register · intake/.test(await page.textContent('#modal .mhead'))) { stats.shots.intake = 1; await shot('charter-intake'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.library && /^The policy library · review dates/.test(await page.textContent('#modal .mhead'))) { stats.shots.library = 1; await shot('charter-library'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.report && /^The report · the page/.test(await page.textContent('#modal .mhead'))) { stats.shots.report = 1; await shot('charter-report'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.reportSec && /^The report · Risks against appetite/.test(await page.textContent('#modal .mhead'))) { stats.shots.reportSec = 1; await shot('charter-report-section'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.reportSent && /^Send the report\?/.test(await page.textContent('#modal .mhead'))) { stats.shots.reportSent = 1; await shot('charter-report-send'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.packet && /^Facts packet 1 ·/.test(await page.textContent('#modal .mhead'))) { stats.shots.packet = 1; await shot('charter-packet'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.clock && /^The disclosure clock/.test(await page.textContent('#modal .mhead'))) { stats.shots.clock = 1; await shot('charter-clock'); }
    if (CH && p.ui && p.ui.type === 'modal' && !stats.shots.end && /^The end of Charter/.test(await page.textContent('#modal .mhead'))) { stats.shots.end = 1; await shot('charter-end'); }
    if (CR && p.map === 'library' && !p.ui && !stats.shots.library && p.started && p.f.lbMet) { stats.shots.library = 1; await shot('library-' + TRACK); }
    if (CR && p.map === 'school' && !p.ui && !stats.shots.school && p.started && p.f.sdMet) { stats.shots.school = 1; await shot('school-' + TRACK); }
    if (CR && p.map === 'clinic' && !p.ui && !stats.shots.clinic && p.started && p.f.cnMet) { stats.shots.clinic = 1; await shot('clinic-' + TRACK); }
    if (CR && p.map === 'dispatch' && !p.ui && !stats.shots.dispatch && p.started && p.f.dpMet) { stats.shots.dispatch = 1; await shot('dispatch-' + TRACK); }
    if (CR && p.map === 'airport' && !p.ui && !stats.shots.airport && p.started && p.f.apMet) { stats.shots.airport = 1; await shot('airport-' + TRACK); }
    if (CR && p.map === 'fnops' && !p.ui && !stats.shots.finale && p.started && p.f.fnMet) { stats.shots.finale = 1; await shot('finale-' + TRACK); }
    if (CR && p.extra && p.extra.apSummary && !stats.apSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.apSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-airport-' + TRACK); }
    if (CR && p.extra && p.extra.dpSummary && !stats.dpSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.dpSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-dispatch-' + TRACK); }
    if (CR && p.extra && p.extra.cnSummary && !stats.cnSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.cnSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-clinic-' + TRACK); }
    if (CR && p.extra && p.extra.sdSummary && !stats.sdSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.sdSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-school-' + TRACK); }
    if (CR && p.extra && p.extra.lbSummary && !stats.lbSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.lbSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-library-' + TRACK); }
    if (CR && p.ui && p.ui.type === 'modal' && !stats.shots.rota && /On-call rota ·/.test(await page.textContent('#modal'))) { stats.shots.rota = 1; await shot('rota'); }
    if (CR && p.ui && p.ui.type === 'modal' && !stats.shots.report && /^Finding /.test(await page.textContent('#modal .mhead'))) { stats.shots.report = 1; await shot('report'); }
    if (p.extra && p.extra.wtSummary && !stats.wtSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.wtSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-water'); }
    if (p.map === 'council' && !p.ui && !stats.shots.council && p.started && p.f.ccPlan) { stats.shots.council = 1; await shot('council'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.delegate && /Delegate ·/.test(await page.textContent('#modal'))) { stats.shots.delegate = 1; await shot('delegate'); }
    if (p.extra && p.extra.svSummary && !stats.svSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.svSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-server'); }
    if (p.map === 'water' && !p.ui && !stats.shots.water && p.started && p.f.wtInv) { stats.shots.water = 1; await shot('water'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.zones && /Conduits ·/.test(await page.textContent('#modal'))) { stats.shots.zones = 1; await shot('zones'); }
    if (p.extra && p.extra.bmSummary && !stats.bmSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.bmSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-basement'); }
    if (p.map === 'server' && !p.ui && !stats.shots.server && p.started && p.f.svPriv) { stats.shots.server = 1; await shot('server'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.tiering && /Tiering ·/.test(await page.textContent('#modal'))) { stats.shots.tiering = 1; await shot('tiering'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.finding && /Assessment finding/.test(await page.textContent('#modal'))) { stats.shots.finding = 1; await shot('assessment-finding'); }
    if (p.extra && p.extra.rhSummary && !stats.rhSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.rhSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-records'); }
    if (p.map === 'basement' && !p.ui && !stats.shots.basement && p.started && p.f.bmCover) { stats.shots.basement = 1; await shot('basement'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.tuning && /Rule tuning ·/.test(await page.textContent('#modal'))) { stats.shots.tuning = 1; await shot('rule-tuning'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.suspicion && /Suspicion file/.test(await page.textContent('#modal'))) { stats.shots.suspicion = 1; await shot('suspicion-file'); }
    if (p.extra && p.extra.mkSummary && !stats.mkSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.mkSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-market'); }
    if (p.map === 'records' && !p.ui && !stats.shots.records && p.started && p.f.rhTest) { stats.shots.records = 1; await shot('records'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.restore && /Restore order ·/.test(await page.textContent('#modal'))) { stats.shots.restore = 1; await shot('restore-order'); }
    if (p.extra && p.extra.crSummary && !stats.crSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.crSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-clerks'); }
    if (p.map === 'market' && !p.ui && !stats.shots.market && p.started && p.f.mkInv) { stats.shots.market = 1; await shot('market'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.waf && /WAF rule review ·/.test(await page.textContent('#modal'))) { stats.shots.waf = 1; await shot('waf-review'); }
    if (p.extra && p.extra.mrSummary && !stats.mrSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.mrSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-mailroom'); }
    if (p.map === 'clerks' && !p.ui && !stats.shots.clerks && p.started && p.f.crTriage) { stats.shots.clerks = 1; await shot('clerks'); }
    if (p.map === 'clerks' && !p.ui && !stats.shots.contain && p.f.crContain && !p.f.crContained) { stats.shots.contain = 1; await shot('clerks-containment'); }
    if (p.ui && p.ui.type === 'modal' && !stats.shots.triage && /Patch Tuesday triage/.test(await page.textContent('#modal'))) { stats.shots.triage = 1; await shot('patch-triage'); }
    if (p.summary && !stats.fdSummary && p.ui && p.ui.type === 'modal' && p.ui.options[0].label.startsWith('Keep exploring')) { stats.fdSummary = { day: p.day, fm: p.fm, seconds: Math.round((Date.now() - t0) / 1000) }; await shot('summary-frontdesk'); }
    if (p.map === 'mail' && p.ui && p.ui.type === 'modal' && !stats.shots['drill'] && /Drill ·/.test(await page.textContent('#modal'))) { stats.shots.drill = 1; await shot('drill'); }
    if (p.map === 'mail' && !p.ui && !stats.shots.mail && p.started) { stats.shots.mail = 1; await shot('mailroom'); }
    // screenshots at notable moments
    if (p.battle && !stats.shots.battle && p.ui && p.ui.type === 'choice') { stats.shots.battle = 1; await shot('battle'); }
    if (p.started && p.map === 'hub' && !p.ui && !stats.shots.hub) { stats.shots.hub = 1; await shot('hub'); }
    if (p.started && p.map === 'desk' && p.ui && p.ui.type === 'say' && !stats.shots.dialog) { stats.shots.dialog = 1; await shot('dialog'); }
    if (p.ui && p.ui.type === 'modal' && /Morning briefing/.test(await page.textContent('#modal')) && !stats.shots.brief) { stats.shots.brief = 1; await shot('briefing'); }
    if (GAMER && p.m && p.m.surfaced > 0) { console.log(JSON.stringify({gamer: true, missed: p.m.missed, surfaced: p.m.surfaced, acc: p.metrics.acc, day: p.day, errors, requests})); process.exit(errors.length ? 1 : 0); }
    if (p.ui) { await handleUI(p); continue; }
    if (GAMER && p.started && !p.busy && !p.moving && p.party.length && p.queue > 0 && p.focus > 4) { await press('select'); await sleep(30); continue; }
    if (!p.started || p.busy || p.moving) { await sleep(15); continue; }
    // In the Mail Room, work a few alerts from the queue so the Mail Room templates and home-threat mix get played.
    if (p.map === 'mail' && p.f.mrMet && p.queue > 0 && p.focus > 12 && (stats.mailQueue || 0) < 8) { stats.mailQueue = (stats.mailQueue || 0) + 1; await press('select'); await sleep(30); continue; }
    // Same in Clerks' Row, so its endpoint alert templates get played.
    if (p.map === 'clerks' && p.f.crMet && !p.f.crContain && p.queue > 0 && p.focus > 12 && (stats.clerksQueue || 0) < 8) { stats.clerksQueue = (stats.clerksQueue || 0) + 1; await press('select'); await sleep(30); continue; }
    if (!savedCheckClerks && p.map === 'clerks' && p.f.crDrill1 && !p.f.crException) { savedCheckClerks = await saveReload(); continue; }
    // Same in Market Square, so its web alert templates get played.
    if (p.map === 'market' && p.f.mkMet && !p.f.mkBoss && p.queue > 0 && p.focus > 12 && (stats.marketQueue || 0) < 8) { stats.marketQueue = (stats.marketQueue || 0) + 1; await press('select'); await sleep(30); continue; }
    if (!savedCheckMarket && p.map === 'market' && p.f.mkDrill1 && !p.f.mkWafBlock) { savedCheckMarket = await saveReload(); continue; }
    // Same in Records Hall, once the fieldwork is done, so its backup and ransomware templates get played.
    if (p.map === 'records' && p.f.rhCreds && !p.f.rhBoss && p.queue > 0 && p.focus > 12 && (stats.recordsQueue || 0) < 8) { stats.recordsQueue = (stats.recordsQueue || 0) + 1; await press('select'); await sleep(30); continue; }
    if (!savedCheckRecords && p.map === 'records' && p.f.rhDrill1 && !p.f.rhDirective) { savedCheckRecords = await saveReload(); continue; }
    // Same in the IT Basement, once the fieldwork is done, so its logging and boundary templates get played.
    if (p.map === 'basement' && p.f.bmTune && !p.f.bmBoss && p.queue > 0 && p.focus > 12 && (stats.basementQueue || 0) < 8) { stats.basementQueue = (stats.basementQueue || 0) + 1; await press('select'); await sleep(30); continue; }
    if (!savedCheckBasement && p.map === 'basement' && p.f.bmDrill1 && !p.f.bmDirective) { savedCheckBasement = await saveReload(); continue; }
    // Same in the Server Room, once the fieldwork is done, so its identity-infrastructure templates get played.
    if (p.map === 'server' && p.f.svTier && !p.f.svBoss && p.queue > 0 && p.focus > 12 && (stats.serverQueue || 0) < 8) { stats.serverQueue = (stats.serverQueue || 0) + 1; await press('select'); await sleep(30); continue; }
    if (!savedCheckServer && p.map === 'server' && p.f.svDrill1 && !p.f.svDirective) { savedCheckServer = await saveReload(); continue; }
    // Same at the Water Plant, once the fieldwork is done, so its plant (OT) templates get played.
    if (p.map === 'water' && p.f.wtMon && !p.f.wtBoss && p.queue > 0 && p.focus > 12 && (stats.waterQueue || 0) < 8) { stats.waterQueue = (stats.waterQueue || 0) + 1; await press('select'); await sleep(30); continue; }
    if (!savedCheckWater && p.map === 'water' && p.f.wtDrill1 && !p.f.wtDrill2) { savedCheckWater = await saveReload(); continue; }
    if (!savedCheckCouncil && p.map === 'council' && p.f.ccDrill1 && !p.f.ccDirective) { savedCheckCouncil = await saveReload(); continue; }
    if (CR && !savedCheckCr && p.map === 'library' && p.f.lbDrillA && !p.f.lbDirective) { savedCheckCr = await saveReload(); continue; }
    if (CR && !savedCheckSd && p.map === 'school' && p.f.sdDrillB && !p.f.sdDirective) { savedCheckSd = await saveReload(); continue; }
    if (CR && !savedCheckCn && p.map === 'clinic' && p.f.cnDrillA && !p.f.cnDrillB) { savedCheckCn = await saveReload(); continue; }
    if (CR && !savedCheckDp && p.map === 'dispatch' && p.f.dpDrillA && !p.f.dpDrillB) { savedCheckDp = await saveReload(); continue; }
    if (CR && !savedCheckAp && p.map === 'airport' && p.f.apDrillA && !p.f.apDrillB) { savedCheckAp = await saveReload(); continue; }
    if (CR && !savedCheckFn && p.map === 'fnops' && p.f.fnDrillB && !p.f.fnDrillC) { savedCheckFn = await saveReload(); continue; }
    if (HV && !savedCheckHv && p.map === 'hvtown' && p.f.hvDrillA && !p.f.hvDrillB) { savedCheckHv = await saveReload(); continue; }
    if (HV && !savedCheckHv2 && p.map === 'hvtown' && p.f.hvDrillC && !p.f.hvDirective) { savedCheckHv2 = await saveReload(); continue; }
    if (HV && !savedCheckCp && p.map === 'hvcoop' && p.f.cpDrillA && !p.f.cpConflict) { savedCheckCp = await saveReload(); continue; }
    if (HV && p.map === 'hvcoop' && !p.ui && !stats.shots.hvcoop && p.started) { stats.shots.hvcoop = 1; await shot('hv-coop'); }
    // Slice 3: a save and reload in the clinics (between Tuesday's drills) and at the practice on Wednesday (after the triage).
    if (HV && !savedCheckBc && p.map === 'hvclinic' && p.f.bcDrillA && !p.f.bcDrillB) { savedCheckBc = await saveReload(); continue; }
    if (HV && !savedCheckPx && p.map === 'hvpractice' && p.f.pxTriage && !p.f.pxIncident) { savedCheckPx = await saveReload(); continue; }
    // Slice 4: a save and reload at the practice on Tuesday of the reporting week (Fennerby's report sent, the co-op's drill to come).
    if (HV && !savedCheckRn && p.map === 'hvpractice' && p.f.rnReportF && !p.f.rnDrillC) { savedCheckRn = await saveReload(); continue; }
    if (HV && p.map === 'hvclinic' && !p.ui && !stats.shots.hvclinic && p.started) { stats.shots.hvclinic = 1; await shot('hv-clinic'); }
    if (HV && p.map === 'hvcompact' && !p.ui && !stats.shots.hvcompact && p.started) { stats.shots.hvcompact = 1; await shot('hv-compact'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.triage && /^Wednesday 08:45: four at once/.test(await page.textContent('#modal .mhead'))) { stats.shots.triage = 1; await shot('hv-triage'); }
    if (HV && p.ui && p.ui.type === 'modal' && !stats.shots.hvend3 && /^End of the week of Day 155/.test(await page.textContent('#modal .mhead'))) { stats.shots.hvend3 = 1; await shot('hv-end3'); }
    if (CH && !savedCheckCh && p.map === 'choffice' && p.f.chDrillA && !p.f.chDrillB) { savedCheckCh = await saveReload(); continue; }
    if (CH && !savedCheckChSup && p.map === 'choffice' && p.f.chSupDrillA && !p.f.chSupTier) { savedCheckChSup = await saveReload(); continue; }
    if (CH && !savedCheckChPol && p.map === 'choffice' && p.f.chPolRegister && !p.f.chPolConsult) { savedCheckChPol = await saveReload(); continue; }
    if (CH && !savedCheckChRep && p.map === 'choffice' && p.f.chRepDrillA && !p.f.chRepDrillB) { savedCheckChRep = await saveReload(); continue; }
    if (CH && !savedCheckChFin && p.map === 'choffice' && p.f.chFinDrillA && !p.f.chFinDrillB) { savedCheckChFin = await saveReload(); continue; }
    // mid-game save/reload check (once, on Day 2 in the hub, idle)
    if (!savedCheckMail && p.map === 'mail' && p.f.mrDrill1 && !p.f.mrReport) { savedCheckMail = await saveReload(); continue; }
    if (!savedCheck && p.day >= 2 && p.map === 'hub' && p.f.vexDone) { savedCheck = await saveReload(); continue; }
    await navigate(p);
  }
  await sleep(100);
  await shot('summary');
  const fin = await peek();
  const hscroll = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  const quietInAlerts = Object.keys(stats.alertTechs).filter(t => QT_TECHS.includes(t));
  if (HV) {
    // Lighterage (edition 4), slices 1 to 4: the prologue, client 1 (Fennerby), client 2 (the Tarnwick co-op), client 3 (the
    // Brindlecote clinics) and the Compact retainer, through the triage week and the reporting week to its summary, as recommended.
    const ser = await page.evaluate(() => JSON.parse(localStorage.getItem('uptime.series') || '{}'));
    await shot('summary-lighterage');
    const hvAll = fin.extra && fin.extra.hv, hv = hvAll && Object.assign({}, hvAll.c && hvAll.c.fennerby, {ledger: hvAll.ledger, decisions: hvAll.decisions, audit: hvAll.audit, dojo: hvAll.dojo}), cp = hvAll && hvAll.c && hvAll.c.tarnwick;
    const hvRes = { edition: 'lighterage', mode: MODE, finished: true, seconds: Math.round((Date.now() - t0) / 1000), iterations: iter, errors, requests, saveReloadTuesday: savedCheckHv, saveReloadWednesday: savedCheckHv2, saveReloadCoop: savedCheckCp, saveReloadClinics: savedCheckBc, saveReloadTriage: savedCheckPx,
      letter: hv && hv.letter && { grade: hv.letter.grade && { score: hv.letter.grade.score, complete: hv.letter.grade.complete, weak: hv.letter.grade.weak, omitted: hv.letter.grade.omitted }, corrected: hv.letter.signed && hv.letter.signed.corrected },
      plan: hv && hv.plan && hv.plan.sent, ledger: hv && hv.ledger, routes: hv && hv.routes, decisions: hv && hv.decisions && hv.decisions.map(d => d.id + ':' + d.signedBy + '@' + d.at.join(' ')), needs: hv && hv.needs, council: hv && hv.council, appetite: hv && hv.appetite, register: hv && hv.register, audit: hv && hv.audit, dojo: hv && hv.dojo,
      coop: cp && { letter: cp.letter && cp.letter.grade && cp.letter.grade.score, routes: cp.routes, needs: cp.needs, council: cp.council, conflict: cp.conflict, consentAsk: cp.consentAsk, night: cp.night, file: cp.file, quiet: cp.quiet, firstAdvice: cp.firstAdvice, minuteNotes: cp.minuteNotes },
      practiceDrill: hvAll && hvAll.c && hvAll.c.practice && hvAll.c.practice.drills,
      clinics: hvAll && hvAll.c && hvAll.c.brindlecote && (b => ({ letter: b.letter && b.letter.grade && b.letter.grade.score, routes: b.routes, needs: b.needs, council: b.council, answers: b.answers, quiet: b.quiet, register: b.register, appetite: b.appetite }))(hvAll.c.brindlecote),
      compact: hvAll && hvAll.c && hvAll.c.compact && (x => ({ letter: x.letter && x.letter.grade && x.letter.grade.score, routes: x.routes, audra: x.audra, reading: x.reading, advice: x.advice }))(hvAll.c.compact),
      triage: hvAll && hvAll.triage, dojo3: hvAll && hvAll.dojo3, dojo4: hvAll && hvAll.dojo4,
      reports: hvAll && Object.fromEntries(['fennerby', 'tarnwick', 'brindlecote', 'compact'].map(c => [c, hvAll.c[c].report && { complete: hvAll.c[c].report.grade.complete, score: hvAll.c[c].report.grade.score, sentAt: hvAll.c[c].report.sentAt, renewal: hvAll.c[c].renewal && hvAll.c[c].renewal.decision, hours: hvAll.c[c].renewal && hvAll.c[c].renewal.hours }])),
      board2: hvAll && hvAll.c.compact.board2 && hvAll.c.compact.board2.first, audra2: hvAll && hvAll.c.compact.audra2,
      drills4: hvAll && Object.fromEntries([['tested', 'fennerby'], ['renewal', 'tarnwick'], ['material', 'brindlecote']].map(([d, c]) => [d, !!(hvAll.c[c].drills && hvAll.c[c].drills[d] && hvAll.c[c].drills[d].done !== false)])), saveReloadReports: savedCheckRn,
      walls: hvAll && { sent: hvAll.sent.length, breaches: hvAll.breaches, consents: hvAll.consents, moves: hvAll.moves },
      noHorizontalScroll: hscroll.sw <= hscroll.iw, hscroll, seriesLighterage: ser.editions && ser.editions['lighterage'],
      final: { day: fin.day, rank: fin.rank, fm: fin.fm, metrics: fin.metrics, objective: fin.objective }, stats };
    console.log(JSON.stringify(hvRes, null, 1));
    await browser.close();
    function bcOk(b) { return !!b && b.letter === 100 && b.routes.length === 3 && b.routes.every(r => r.first) && b.needs.met === 4 && b.needs.total === 4 && b.council.first.every(Boolean) && [1, 2].every(n => b.answers[n] && b.answers[n].k === 'send') && b.quiet && b.quiet.linked === null && /^scan-svc/.test(b.quiet.what) && b.appetite.approvedBy === 'the partners’ board' && b.register.first.every(Boolean); }
    const usedW = (c, w) => hv ? hv.ledger.entries.filter(e => e.bucket === c && e.week === w).reduce((s, e) => s + e.h, 0) : -1;
    // Fix pass (review_lighterage1.md): the recommended week 1 is 7.5 of the 8 hours (no query that decided nothing), seven
    // routes (Wenna's hours ask is not a client decision), each of REQ1's answers sent as it was ready, no approval of extra hours.
    // Slice 2 (as fixed, review_lighterage2.md): Fennerby's week 2 is 6.0 of 8 (its requirement, its note and the plan's approved
    // week-2 items), five routes (the register's owner picks count in the register figure only, N-7); the co-op's week 5.5 of 6,
    // three routes all right first time (who decides today, the appetite, maint2), both its drills' needs met and the practice's
    // own conflict check run on the practice's time; the bot takes the decline path (a conflict cited, nobody named): no consent
    // asked, nothing moved, no breach; the gateway off and rl-support's password changed at Day 113 09:40 by the president
    // under G-1, each interim decision noted in the board's minute; every clock met; the invariant clean at all ten checkpoints.
    const hvOk = hv && hv.letter.grade.score === 100 && hv.letter.grade.complete === 100 && !hv.letter.signed.corrected.length && hv.plan.sent && !hv.plan.sent.out.length && hv.plan.sent.hours <= 32 &&
      Math.abs(usedW('fennerby', 15) - 7.5) < 1e-9 && Math.abs(usedW('fennerby', 16) - 6) < 1e-9 && Math.abs(usedW('tarnwick', 16) - 5.5) < 1e-9 && !hv.ledger.entries.some(e => e.waste) && hv.ledger.approvals.length === 1 && hv.ledger.approvals[0].by === 'Fennerby’s town council' && hv.ledger.approvals[0].at.join() === '165,18:40' && hv.ledger.entries.every(e => e.bucket === e.client) && hv.routes.length === 6 && hv.routes.every(r => r.first) && hv.needs.met === 5 && hv.needs.total === 5 &&
      [1, 2, 3].every(n => hv.answers[n] && hv.answers[n].k === 'send') && hv.hoursAsk && hv.hoursAsk.first &&
      hv.council.first.every(Boolean) && hv.appetite.approvedBy === 'Fennerby’s town council' && hv.audit.length === 22 && hv.audit.every(a => !a.bad.length) && hv.dojo.every(Boolean) &&
      hv.decisions.every(d => !/practice|CISO/.test(d.signedBy)) && hv.ledger.requests.filter(r => r.clock && r.id !== 'REQC5').every(r => r.met) && hvAll.c.tarnwick.reqC5 && hvAll.c.tarnwick.reqC5.noteAt && hvAll.c.tarnwick.reqC5.noteAt.join() === '157,08:55' && hvAll.c.tarnwick.reqC5.told === true &&
      cp && cp.letter.grade.score === 100 && cp.routes.length === 3 && cp.routes.every(r => r.first) && cp.needs.met === 4 && cp.needs.total === 4 && cp.council.first.every(Boolean) && cp.conflict.first === 'decline' && cp.conflict.route === 'decline' && !cp.consentAsk && cp.night.first === 'now' && cp.firstAdvice && cp.firstAdvice.ok &&
      hvAll.c.practice && hvAll.c.practice.drills.wall && hvAll.c.practice.drills.wall.read === 'practice' && hv.ledger.requests.find(r => r.id === 'REQC1' && r.client === 'tarnwick').answered.join() === '114,14:30' &&
      hvAll.decisions.some(d => d.id === 'gateway-off' && d.at.join() === '113,09:40' && d.decider === 'Dunstan Elcombe' && d.interim === 'G-1') && hvAll.decisions.some(d => d.id === 'rotate-c') && ['gateway-off', 'rotate-c', 'maint2-off', 'ews-rule', 'emergency-path'].every(id => (cp.minuteNotes || []).includes(id)) &&
      cp.appetite.approvedBy === 'the co-op’s board' && hvAll.breaches.length === 0 && hvAll.moves.length === 0 && hvAll.consents.length === 0 && hvAll.dojo2.every(Boolean) &&
      ['tarnwick', 'fennerby'].every(c => hvAll.c[c].file.filter(e => e.type === 'consent').length === 0) && cp.quiet && !cp.quiet.linked &&
      fin.metrics.hvLetter === 100 && fin.metrics.hvSigned === 100 && fin.metrics.hvHours === 3 && fin.metrics.hvWaste === 0 && fin.metrics.hvOwned === 100 && fin.metrics.hvCouncil === 100 && fin.metrics.hvOut === 0 && fin.metrics.hvBreaches === 0 && fin.metrics.hvConf === 0 && fin.metrics.hvReq2 === 100 &&
      fin.metrics.cpLetter === 100 && fin.metrics.cpSigned === 100 && fin.metrics.cpHours === 2.5 && fin.metrics.cpWaste === 0 && fin.metrics.cpOwned === 100 && fin.metrics.cpBoard === 100 && fin.metrics.cpBreaches === 1 && fin.metrics.cpConf === 0 && fin.metrics.cpAdvice === 100 && fin.metrics.cpWalls === 100 &&
      fin.f.hvHitch && fin.f.cpMooring && fin.objective.done && /Next: the finale\./.test(fin.objective.text) &&
      // Slice 3 (SPEC_ed4_slice3.md), as recommended: both new letters 100 and signed as sent; every clinics' route right first
      // time and all three drills' needs met; the partners right first time; one observation in the clinics' file, unlinked;
      // Hugh first, Ottilie told early (read from the note: fix pass M-4), Audra routed to Edda (who decided at 10:45, fix pass N-10), the carried lines read right (M-3), Edda's reading right first time; the
      // dojo's three; every slice-3 figure at its target; the Buntline Hitch Badge; the series record (client3).
      bcOk(hvRes.clinics) && hvRes.compact && hvRes.compact.letter === 100 && hvRes.compact.routes.length === 2 && hvRes.compact.routes.every(r => r.first) && hvRes.compact.audra.route === 'edda' && hvRes.compact.audra.decidedAt.join() === '157,10:45' && hvRes.compact.advice.join() === 'true' &&
      hvRes.triage && hvRes.triage.first === 'hugh' && hvRes.triage.picks.every(Boolean) && hvRes.dojo3 && hvRes.dojo3.every(Boolean) && fin.f.bcBuntline &&
      ['bcLetter', 'bcSigned', 'bcOwned', 'bcBoard', 'rcLetter', 'rcSigned', 'rcAdvice', 'rcRegister', 'pxTriage', 'pxTold'].every(k => fin.metrics[k] === 100) && ['bcWaste', 'bcBreaches', 'bcConf', 'rcBreaches', 'rcConf'].every(k => fin.metrics[k] === 0) && fin.metrics.bcHours === 2.25 && fin.metrics.rcHours === 1.5 &&
      // Slice 4 (SPEC_ed4_slice4.md), as recommended: four reports, every required line sound and sent on its time; the Board's three
      // rounds and Audra's routing right first time; the three drills' needs met; the terminals; every body keeps the engagement as it
      // is (the co-op at 4 hours from the week of Day 253, from its own record); the Compact's held-back figures earned; the series record.
      ['hvReport', 'cpReport', 'bcReport', 'rcReport', 'rcBoard'].every(k => fin.metrics[k] === 100) && ['hvKept', 'cpKept', 'bcKept', 'rcKept'].every(k => fin.metrics[k] === 2) && fin.metrics.pxRetained === 4 &&
      hvRes.reports && ['fennerby', 'tarnwick', 'brindlecote', 'compact'].every(c => hvRes.reports[c] && hvRes.reports[c].complete === 100 && hvRes.reports[c].score === 100 && hvRes.reports[c].renewal === 'continue') && hvRes.reports.tarnwick.hours === 4 &&
      hvRes.board2 && hvRes.board2.every(Boolean) && hvRes.dojo4 && hvRes.dojo4.every(Boolean) && hvAll.c.practice.drills && ['tested', 'renewal', 'material'].every(d => hvRes.drills4[d]) &&
      hvAll.ledger.requests.filter(r => ['REQP2', 'REQ3', 'REQC6', 'REQH1'].includes(r.id)).length === 4 && hvAll.ledger.requests.filter(r => ['REQP2', 'REQ3', 'REQC6', 'REQH1'].includes(r.id)).every(r => r.met);
    process.exit(errors.length || requests.length || !hvOk || !savedCheckHv || !savedCheckHv.restored || !savedCheckHv.exportRoundTrip || !savedCheckHv2 || !savedCheckHv2.restored || !savedCheckHv2.exportRoundTrip || !savedCheckCp || !savedCheckCp.restored || !savedCheckCp.exportRoundTrip || !savedCheckBc || !savedCheckBc.restored || !savedCheckBc.exportRoundTrip || !savedCheckPx || !savedCheckPx.restored || !savedCheckPx.exportRoundTrip || !savedCheckRn || !savedCheckRn.restored || !savedCheckRn.exportRoundTrip || !ser.editions || !ser.editions['lighterage'] || ser.editions['lighterage'].client1 !== true || ser.editions['lighterage'].client2 !== true || ser.editions['lighterage'].client3 !== true || ser.editions['lighterage'].reports !== true || !hvRes.noHorizontalScroll ? 1 : 0);
  }
  if (CH) {
    const ser = await page.evaluate(() => JSON.parse(localStorage.getItem('uptime.series') || '{}'));
    await shot('summary-charter');
    const ch = fin.extra && fin.extra.ch;
    const sup = ch && ch.sup, pol = ch && ch.pol;
    const chRes = { edition: 'charter', mode: MODE, finished: true, seconds: Math.round((Date.now() - t0) / 1000), iterations: iter, errors, requests, saveReloadBudget: savedCheckCh, saveReloadSuppliers: savedCheckChSup, saveReloadPolicy: savedCheckChPol, saveReloadReport: savedCheckChRep, saveReloadFinale: savedCheckChFin,
      suppliers: sup && { tiers: sup.sent, plan: sup.planSent, accept: sup.accept.map(a => a.line + ':' + a.signedBy), needs: sup.needs, incident: sup.incident.first, board: sup.board && sup.board.first, dojo: sup.dojo },
      policy: pol && { intake: pol.intakeSent, library: pol.libSent, register: pol.exc.map(e => e.id + ':' + (e.seed ? 'seed' : e.closed ? 'closed' : 'open') + ':' + (e.seed ? '' : e.owner)), needs: pol.needs, consult: pol.consult, directive: pol.directive && pol.directive.first, board: pol.board && pol.board.first, dojo: pol.dojo, minute: pol.minute && pol.minute.text },
      report: ch && ch.rep && { sent: ch.rep.sent && ch.rep.sent.picks, grade: ch.rep.grade && { lines: ch.rep.grade.lines, score: ch.rep.grade.score, claims: ch.rep.grade.claims, required: ch.rep.grade.required, decide: ch.rep.grade.decide, weak: ch.rep.grade.weak, omitted: ch.rep.grade.omitted }, needs: ch.rep.needs, directive: ch.rep.directive, board: ch.rep.board, dojo: ch.rep.dojo, minute: ch.rep.minute },
      finale: ch && ch.fin && { chsend: process.env.CHSEND || 'recommended', packets: Object.fromEntries(Object.entries(ch.fin.packets).map(([k, x]) => [k, x.sent && { at: x.sent.at, chair: x.sent.chair, kind: x.sent.kind, due: x.sent.due, onTime: x.sent.onTime, score: x.grade.score, claims: x.grade.claims, required: x.grade.required }])), route: ch.fin.route, needs: ch.fin.needs, directive: ch.fin.directive, board: ch.fin.board, dojo: ch.fin.dojo, minute: ch.fin.minute, statement: ch.fin.statement, determination: ch.fin.determination, openItem: ch.fin.openItem, issues: ch.fin.issues },
      noHorizontalScroll: hscroll.sw <= hscroll.iw, hscroll, seriesCharter: ser.editions && ser.editions.charter, audit: ch && ch.audit,
      final: { day: fin.day, rank: fin.rank, fm: fin.fm, metrics: fin.metrics, objective: fin.objective, override: ch && ch.decision, accept: ch && ch.accept.map(a => a.line + ':' + a.signedBy), needs: ch && ch.needs, sent: ch && ch.sent, final: ch && ch.final }, stats };
    console.log(JSON.stringify(chRes, null, 1));
    await browser.close();
    // The systemic invariant (Charter slice-3 review; slice 4 adds the report's minute and district end, the finale its
    // minute and the edition's end): ten checkpoints (five minutes, five district ends), none with a finding.
    const audOk = ch && Array.isArray(ch.audit) && ch.audit.length === 10 && ch.audit.every(a => !a.bad.length);
    const accOk = audOk && ch && ch.accept.length >= 1 && ch.accept.every(a => a.signedBy === a.owner && a.signedBy !== 'CISO') && sup && sup.accept.every(a => a.signedBy === a.owner);
    const supOk = sup && sup.sent && sup.planSent && fin.metrics.chSupTier === 100 && fin.metrics.chSupCrit === 100 && fin.metrics.chSupNotify === 100 && fin.metrics.chSupMust === 100 && fin.f.chHawser;
    const polOk = pol && pol.intakeSent && pol.libSent && fin.metrics.chPolExc === 100 && fin.metrics.chPolExp === 100 && fin.metrics.chPolRev === 100 && fin.f.chSheetBend && pol.exc.some(e => e.id === 'EX-05') && pol.exc.filter(e => !e.seed).every(e => e.owner && e.owner !== 'the CISO');
    const rep = ch && ch.rep;
    const repOk = rep && rep.sent && rep.grade && fin.metrics.chRepClaims === 100 && fin.metrics.chRepRequired === 100 && fin.metrics.chRepDecide === 100 && rep.grade.score === 100 && !rep.grade.weak.length && !rep.grade.omitted.length && rep.grade.lines <= 10 && fin.f.chRollingHitch && rep.needs.met === 3 && !!rep.minute;
    // The finale: the three packets sent as recommended, on time and fully supported, every decision routed at the first
    // pick, the drills supported, the statement the chair's, the minute, the badge, the series record of the edition's end.
    const chf = ch && ch.fin, fp = chf ? ['P1', 'P2', 'P3'].map(k => chf.packets[k]) : [];
    // CHSEND: the packets go as planned (held or through someone), each late; the rows still score 100; the Board asks
    // about each packet's time and route (no "Who heard first"); the chair's citation names what was late; Noor's
    // determination rests on the packets that had reached her; a held packet 3 leaves the chair working from Noor's and
    // Edda's facts.
    const sendOk = !CHSEND ? fp.every(x => x && x.sent && x.sent.onTime && x.sent.kind === 'rec') && fin.metrics.chFinOnTime === 100 && !(chf.issues || []).length && chf.board.asked.includes('Who heard first') :
      ['P1', 'P2', 'P3'].every(k => chf.packets[k].sent.kind === CHSEND[k] && !chf.packets[k].sent.onTime) && fin.metrics.chFinOnTime === 0 && (chf.issues || []).length >= 3 &&
      chf.board.asked.join() === 'Packet 1, ' + (CHSEND.P1 === 'held' ? 'held' : 'through the chair') + ',Packet 2, ' + (CHSEND.P2 === 'held' ? 'held' : 'through Edda') + ',Packet 3, ' + (CHSEND.P3 === 'held' ? 'held' : 'through Ada') &&
      chf.determination.packets.join() === 'P1' && chf.statement.from === (CHSEND.P3 === 'held' ? 'Noor’s and Edda’s facts' : 'packet 3') && !/on time, and counsel first/.test(chf.minute);
    const finOk = !!chf && sendOk && fp.every(x => x && x.sent && x.grade.score === 100 && x.grade.claims === 100) && chf.needs.met === 3 && chf.route && chf.route.first.every(Boolean) &&
      !!chf.minute && chf.statement && chf.statement.by === 'Ivor Penhallow' && chf.dojo.every(Boolean) && fin.f.chHeavingLine &&
      fin.metrics.chFinClaims === 100 && fin.metrics.chFinRequired === 100 && fin.metrics.chFinRouted === 100 && !!fin.extra.chFinSummary && !!fin.extra.chRepSummary;
    process.exit(errors.length || requests.length || !finOk || !savedCheckChFin || !savedCheckChFin.restored || !savedCheckChFin.exportRoundTrip || ser.editions.charter.finale !== true || ser.editions.charter.editionComplete !== true || !savedCheckChRep || !savedCheckChRep.restored || !savedCheckChRep.exportRoundTrip || ser.editions.charter.report !== true || !repOk || !savedCheckCh || !savedCheckCh.restored || !savedCheckCh.exportRoundTrip || !savedCheckChSup || !savedCheckChSup.restored || !savedCheckChSup.exportRoundTrip || !savedCheckChPol || !savedCheckChPol.restored || !savedCheckChPol.exportRoundTrip || !fin.objective.done || !fin.extra.chSummary || !fin.extra.chSupSummary || !fin.extra.chPolSummary || !ser.editions || !ser.editions.charter || ser.editions.charter.budget !== true || ser.editions.charter.suppliers !== true || ser.editions.charter.policy !== true || !accOk || !supOk || !polOk || !chRes.noHorizontalScroll ? 1 : 0);
  }
  if (CR) {
    const ser = await page.evaluate(() => JSON.parse(localStorage.getItem('uptime.series') || '{}'));
    await shot('ending-' + TRACK);
    // New Game+ from the ending: a fresh save on the other track in the second slot; the first save and Town Hall's untouched.
    const ng = { other: TRACK === 'manager' ? 'dfir' : 'manager' };
    try {
      const waitLabel = async re => { for (let i = 0; i < 400; i++) { const q = await peek(); if (q.ui && q.ui.options && q.ui.options.some(o => re.test(o.label) && !o.disabled)) return q; await sleep(20); } throw new Error('no option ' + re); };
      let q = await waitLabel(/^New Game\+: the other track/);
      await pick(q, q.ui.options.findIndex(o => /^New Game\+: the other track/.test(o.label)));
      q = await waitLabel(/^Start New Game\+$/);
      ng.mainBefore = await page.evaluate(() => localStorage.getItem('uptime.crossroads.save'));
      ng.thBefore = await page.evaluate(() => localStorage.getItem('uptime.slice1.save'));
      await pick(q, q.ui.options.findIndex(o => /^Start New Game\+$/.test(o.label)));
      for (let n = 0; n < 6000 && !ng.done; n++) {
        if (Date.now() - t0 > 45 * 60 * 1000) throw new Error('New Game+ timed out');
        const p = await peek();
        if (p.ui && p.ui.options && p.ui.options.some(o => o.meta && o.meta.track)) {
          ng.offers = p.ui.options.map(o => ({ label: o.label, track: o.meta && o.meta.track, disabled: !!o.disabled }));
          await pick(p, p.ui.options.findIndex(o => o.meta && o.meta.track === ng.other)); continue;
        }
        if (p.ui) { if (ng.offers && p.ui.type === 'modal' && /^Night 1$/.test((await page.textContent('#modal .mhead')).trim())) await shot('ngplus-night1-' + TRACK); await handleUI(p); continue; }
        if (!p.started || p.busy || p.moving) { await sleep(15); continue; }
        if (ng.offers && p.extra && p.extra.track === ng.other) { ng.done = true; break; }
        await navigate(p);
      }
      await sleep(150);
      const st = await page.evaluate(() => ({ main: localStorage.getItem('uptime.crossroads.save'), th: localStorage.getItem('uptime.slice1.save'), ngSave: localStorage.getItem('uptime.crossroads.ngplus.save'), ser: JSON.parse(localStorage.getItem('uptime.series') || '{}').editions.crossroads, slot: crSlot, ngPlus: G.ngPlus, track: G.trackId }));
      ng.mainUnchanged = st.main === ng.mainBefore && !!st.main; ng.thUnchanged = st.th === ng.thBefore; ng.ngSave = !!st.ngSave; ng.slot = st.slot; ng.track = st.track;
      ng.seriesTrack = st.ser.track; ng.ngTrack = st.ser.ngTrack;
      ng.offersOk = !!ng.offers && ng.offers.find(o => o.track === TRACK).disabled && !ng.offers.find(o => o.track === ng.other).disabled;
      ng.ok = ng.done && ng.offersOk && ng.mainUnchanged && ng.thUnchanged && ng.ngSave && st.slot === 'ngplus' && st.ngPlus === true && st.track === ng.other && st.ser.track === TRACK && st.ser.ngTrack === ng.other;
      delete ng.mainBefore; delete ng.thBefore;
    } catch (e) { ng.error = e.message; ng.ok = false; }
    const crRes = { edition: 'crossroads', track: TRACK, mode: MODE, finished: true, seconds: Math.round((Date.now() - t0) / 1000), iterations: iter, errors, requests,
      saveReloadLibrary: savedCheckCr, saveReloadSchool: savedCheckSd, saveReloadClinic: savedCheckCn, saveReloadDispatch: savedCheckDp, saveReloadAirport: savedCheckAp, saveReloadFinale: savedCheckFn, newGamePlus: ng, noHorizontalScroll: hscroll.sw <= hscroll.iw, hscroll, quietTechInAlertMix: quietInAlerts,
      seriesCrossroads: ser.editions && ser.editions.crossroads, final: { day: fin.day, rank: fin.rank, fm: fin.fm, metrics: fin.metrics, qt: fin.qt, cr: fin.extra && fin.extra.cr, objective: fin.objective }, stats };
    console.log(JSON.stringify(crRes, null, 1));
    await browser.close();
    const lockOk = crRes.seriesCrossroads && crRes.seriesCrossroads.track === TRACK && crRes.seriesCrossroads.library === true && crRes.seriesCrossroads.school === true && crRes.seriesCrossroads.clinic === true && crRes.seriesCrossroads.dispatch === true && crRes.seriesCrossroads.airport === true && crRes.seriesCrossroads.finale === true && crRes.seriesCrossroads.ngPlus === true;
    process.exit(errors.length || requests.length || !savedCheckCr || !savedCheckCr.restored || !savedCheckCr.exportRoundTrip || !savedCheckSd || !savedCheckSd.restored || !savedCheckSd.exportRoundTrip || !savedCheckCn || !savedCheckCn.restored || !savedCheckCn.exportRoundTrip || !savedCheckDp || !savedCheckDp.restored || !savedCheckDp.exportRoundTrip || !savedCheckAp || !savedCheckAp.restored || !savedCheckAp.exportRoundTrip || !savedCheckFn || !savedCheckFn.restored || !savedCheckFn.exportRoundTrip || !ng.ok || !stats.apSummary || !stats.lbSummary || !stats.sdSummary || !stats.cnSummary || !stats.dpSummary || !fin.objective.done || !fin.extra.crSummary || !lockOk || fin.extra.track !== TRACK || quietInAlerts.length || !crRes.noHorizontalScroll ? 1 : 0);
  }
  const result = {
    quietTechInAlertMix: quietInAlerts,
    mode: MODE, finished: true, seconds: Math.round((Date.now() - t0) / 1000), iterations: iter,
    errors, requests, saveReload: savedCheck, saveReloadMailRoom: savedCheckMail, saveReloadClerks: savedCheckClerks, saveReloadMarket: savedCheckMarket, saveReloadRecords: savedCheckRecords, saveReloadBasement: savedCheckBasement, saveReloadServer: savedCheckServer, saveReloadWater: savedCheckWater, saveReloadCouncil: savedCheckCouncil, noHorizontalScroll: hscroll.sw <= hscroll.iw, hscroll,
    final: { day: fin.day, rank: fin.rank, fm: fin.fm, metrics: fin.metrics, party: fin.party, m: fin.m, mfa: fin.mfa, insider: fin.f.insider, cards: fin.f.cards, mrCards: fin.f.mrCards, mr: fin.extra && fin.extra.mr, crCards: fin.f.crCards, cr: fin.extra && fin.extra.cr, mkCards: fin.f.mkCards, mk: fin.extra && fin.extra.mk, rhCards: fin.f.rhCards, rh: fin.extra && fin.extra.rh, bmCards: fin.f.bmCards, bm: fin.extra && fin.extra.bm, svCards: fin.f.svCards, sv: fin.extra && fin.extra.sv, wtCards: fin.f.wtCards, wt: fin.extra && fin.extra.wt, cc: fin.extra && fin.extra.cc, objective: fin.objective },
    stats
  };
  console.log(JSON.stringify(result, null, 1));
  await browser.close();
  process.exit(errors.length || requests.length || !savedCheck || !savedCheck.restored || !savedCheckMail || !savedCheckMail.restored || !savedCheckMail.exportRoundTrip || !savedCheckClerks || !savedCheckClerks.restored || !savedCheckClerks.exportRoundTrip || !savedCheckMarket || !savedCheckMarket.restored || !savedCheckMarket.exportRoundTrip || !savedCheckRecords || !savedCheckRecords.restored || !savedCheckRecords.exportRoundTrip || !savedCheckBasement || !savedCheckBasement.restored || !savedCheckBasement.exportRoundTrip || !savedCheckServer || !savedCheckServer.restored || !savedCheckServer.exportRoundTrip || !savedCheckWater || !savedCheckWater.restored || !savedCheckWater.exportRoundTrip || !savedCheckCouncil || !savedCheckCouncil.restored || !savedCheckCouncil.exportRoundTrip || !fin.objective.done || !fin.f.ccSummary || quietInAlerts.length ? 1 : 0);
})().catch(async e => { console.error('BOT FAILED:', e.message); process.exit(2); });
