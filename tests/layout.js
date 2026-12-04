// Layout check, at phone portrait 360x800 and 412x915, phone landscape 800x360 and desktop 1280x800:
//  - every pad button and the screen fit inside the viewport; no horizontal scroll
//  - the HUD is its own band: it never overlaps the map, and the objective is never cut off (wraps instead),
//    even for the longest objective in the edition
//  - with a modal open (menu, drill) the touch controls stay visible and tappable, the modal sits clear of them,
//    and the pad's D-pad / A / B drive the modal
//  - battle: alert card, tool card and both sprites never overlap each other and stay on the screen; the choice panel
//    never covers any of them, and every option and note in it is fully visible or reachable by scrolling it
//  - scorecard / summary table: numbers and targets never wrap, the table never overflows its page
//  - the current objective's door carries a marker
//  - modal share, both editions (portrait, landscape 800x360 and 844x390, desktop): a long body keeps at least 30% of the box
//    beside six long options, and a lone Back button under a long body is never squeezed or scrolled away
// Usage: node layout.js   (UPTIME_FILE=file:///... to test another build; UPTIME_PALETTE=contrast|light|... and UPTIME_TEXT=large)
const { chromium } = require('playwright');
const path = require('path');
const FILE = process.env.UPTIME_FILE || 'file://' + path.resolve(__dirname, '../editions/town-hall/index.html');
const OUT = process.env.UPTIME_OUT || __dirname + '/out';
require('fs').mkdirSync(OUT, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SETTINGS_INIT = process.env.UPTIME_PALETTE || process.env.UPTIME_TEXT ? JSON.stringify({ v: 1, palette: process.env.UPTIME_PALETTE || 'classic', textSize: process.env.UPTIME_TEXT || 'normal' }) : null;
// The longest objective text in the edition is read from the page itself: every string literal returned as an
// objective by objective() and the districts' xxObjective() functions (computed, not hand-copied).
let LONG = null;
const longestObjective = p => p.evaluate(() => {
  const fns = Object.getOwnPropertyNames(window).filter(n => /^(objective|[a-z]{2}Objective)$/.test(n) && typeof window[n] === 'function');
  const re = /(?:\bat\(|\btext:\s*)(['"])((?:(?!\1)[^\\]|\\.)*)\1/g, all = [];
  for (const n of fns) { const src = window[n].toString(); let m; while ((m = re.exec(src))) all.push(m[2].replace(/\\(.)/g, '$1')); }
  all.sort((a, b) => b.length - a.length);
  return { fns, n: all.length, longest: all[0] };
});
const results = []; const check = (name, ok, info) => results.push({ name, ok: !!ok, info: ok ? undefined : info });

async function freeOnMap(p) {
  for (let i = 0; i < 400; i++) {
    const q = await p.evaluate(() => __UPTIME.peek());
    if (!q.ui && q.party && q.party.length && !q.busy) return;
    if (!q.ui) { if (!q.busy && q.started && !q.party.length) await p.evaluate(() => { G.dir = 'right'; interact(); }); await sleep(30); continue; }
    if (q.ui.type === 'say') await p.evaluate(() => UI.handle('a'));
    else { const g = q.ui.options.findIndex(o => o.meta && o.meta.good); await p.evaluate(i => { const m = UI.modal || UI.choice; m.cursor = i; UI.handle('a'); }, g < 0 ? 0 : g); }
    await sleep(20);
  }
  throw new Error('intro never finished');
}
const overlap = (a, b) => a.left < b.right - 0.5 && b.left < a.right - 0.5 && a.top < b.bottom - 0.5 && b.top < a.bottom - 0.5;

(async () => {
  const b = await chromium.launch(); const res = {};
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phone412: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    // UPTIME_PALETTE=<id> / UPTIME_TEXT=large: run the whole layout check under a palette and text size (engine/settings.js)
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [], reqs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) reqs.push(r.url()); });
    await p.goto(FILE); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
    await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); });
    await sleep(450);
    await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
    await freeOnMap(p);
    await p.evaluate(() => __UPTIME.turbo(false)); await sleep(300);
    if (!LONG) {
      const lo = await longestObjective(p); LONG = lo.longest;
      check('longest objective found from the edition’s objective functions (' + lo.fns.length + ' functions, ' + lo.n + ' texts): ' + LONG.length + ' chars', lo.fns.length >= 7 && lo.n >= 60 && LONG.length > 60, lo);
    }
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const r = {};
    const fits = () => p.evaluate(() => {
      const W = innerWidth, H = innerHeight, out = [];
      document.querySelectorAll('[data-btn], #screen, #hud').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.left < -0.5 || r.right > W + 0.5 || r.top < -0.5 || r.bottom > H + 0.5)) out.push(e.dataset.btn || e.id); });
      return { offscreen: out, scrollW: document.documentElement.scrollWidth, W };
    });
    const hudCheck = () => p.evaluate(() => {
      const hud = document.getElementById('hud'), sc = document.getElementById('screen'), ob = hud.querySelector('.obj'), st = hud.querySelector('.st');
      const h = hud.getBoundingClientRect(), s = sc.getBoundingClientRect(), cs = getComputedStyle(ob);
      const lh = parseFloat(getComputedStyle(hud).lineHeight) || 15;
      return { hudBottom: Math.round(h.bottom), screenTop: Math.round(s.top), overlap: h.bottom > s.top + 0.5 && h.top < s.bottom,
        visible: getComputedStyle(hud).visibility !== 'hidden' && h.height > 0,
        truncated: ob.scrollWidth > ob.clientWidth + 1 || ob.scrollHeight > ob.clientHeight + 1 || st.scrollWidth > st.clientWidth + 1 || (cs.textOverflow === 'ellipsis' && cs.whiteSpace === 'nowrap'),
        objLines: Math.round(ob.getBoundingClientRect().height / lh), text: ob.textContent };
    });
    // 1. map: fits, HUD band, marker
    Object.assign(r, await fits());
    r.hud = await hudCheck();
    check(name + ': nothing off-screen, no horizontal scroll', !r.offscreen.length && r.scrollW <= r.W, r);
    check(name + ': HUD band sits above the map, not over it', r.hud.visible && !r.hud.overlap, r.hud);
    check(name + ': objective not truncated', !r.hud.truncated, r.hud);
    await p.screenshot({ path: OUT + '/layout-' + name + '.png' });
    await p.evaluate(t => { window.__realObjective = objective; objective = () => ({ text: t, map: 'desk', x: 1, y: 1 }); }, LONG);
    await sleep(150);
    r.hudLong = await hudCheck();
    check(name + ': longest objective wraps in full, no overlap', !r.hudLong.truncated && !r.hudLong.overlap && r.hudLong.text.includes(LONG.slice(-12)) && r.hudLong.objLines <= 3, r.hudLong);
    await p.evaluate(() => { objective = window.__realObjective; });
    await p.evaluate(() => { G.map = 'hub'; G.x = 14; G.y = 7; }); await sleep(150);
    r.marker = await p.evaluate(() => __UPTIME.peek().marker);
    check(name + ': the objective’s door carries a marker (hub → Front Desk door 4,6)', r.marker && r.marker.x === 4 && r.marker.y === 6, r.marker);
    // Council Chambers (the finale's map): with the Council Board as the objective, the marker sits on the west-wall door.
    await p.evaluate(() => { window.__realObjective = objective; objective = () => ({ text: 'Take the Council Board challenge.', map: 'ccboard', x: 8, y: 2 }); G.map = 'council'; G.x = 14; G.y = 6; }); await sleep(150);
    r.ccMarker = await p.evaluate(() => __UPTIME.peek().marker); r.ccHud = await hudCheck();
    check(name + ': Council Chambers: the objective’s door carries a marker (west wall 0,7 → Council Board), HUD clear of the map', r.ccMarker && r.ccMarker.x === 0 && r.ccMarker.y === 7 && !r.ccHud.overlap && !r.ccHud.truncated, { m: r.ccMarker, h: r.ccHud });
    await p.evaluate(() => { objective = window.__realObjective; });
    await p.evaluate(() => { G.map = 'desk'; G.x = 9; G.y = 8; }); await sleep(100);
    // 2. modal open: controls visible and working
    await p.evaluate(() => { run(startMenu); }); await sleep(500);
    r.modal = await p.evaluate(() => {
      const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad');
      const btns = [...document.querySelectorAll('[data-btn]')].map(e => { const q = e.getBoundingClientRect(); const top = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2);
        return { b: e.dataset.btn, shown: q.width > 0 && getComputedStyle(e).visibility !== 'hidden' && !!top && (top === e || e.contains(top)) }; });
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      return { padShown: getComputedStyle(pad).display !== 'none', btns, boxBottom: Math.round(box.bottom), boxTop: Math.round(box.top), padTop: Math.round(padTop), H: innerHeight, cursor: UI.modal && UI.modal.cursor };
    });
    if (touch) {
      check(name + ': touch controls stay visible and tappable with a modal open', r.modal.padShown && r.modal.btns.every(x => x.shown), r.modal);
      if (portrait) check(name + ': the modal sits above the controls', r.modal.boxBottom <= r.modal.padTop + 0.5 && r.modal.boxTop >= 0, r.modal);
      await sleep(400);
      await p.tap('[data-btn="down"]'); await sleep(120);
      const c1 = await p.evaluate(() => UI.modal && UI.modal.cursor);
      await p.tap('[data-btn="b"]'); await sleep(150);
      const closed = await p.evaluate(() => !UI.modal);
      check(name + ': the pad drives the modal (D-pad moves, B closes)', c1 === (r.modal.cursor + 1) && closed, { before: r.modal.cursor, after: c1, closed });
    } else {
      check(name + ': the modal fits the window', r.modal.boxTop >= 0 && r.modal.boxBottom <= r.modal.H, r.modal);
      await p.keyboard.press('x'); await sleep(150);
    }
    // 3. drill: same checks while a long modal is open
    if (touch) {
      await p.evaluate(() => { run(() => doDrill(Object.values(MR_DRILLS)[0])); }); await sleep(400);
      await p.evaluate(() => UI.handle('a')); await sleep(300);
      r.drill = await p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad').getBoundingClientRect();
        const ok = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
        const o = [...document.querySelectorAll('#mopts .opt')].map(e => e.getBoundingClientRect()); let optsOverlap = false;
        for (let i = 1; i < o.length; i++) if (o[i].top < o[i - 1].bottom - 0.5) optsOverlap = true;
        const mb = document.getElementById('mbody').getBoundingClientRect();
        return { ok, optsOverlap, bodyH: Math.round(mb.height), boxBottom: Math.round(box.bottom), padTop: Math.round(pad.top) }; });
      check(name + ': drill modal: controls visible, modal clear of them, options never overlap, body still shown', r.drill.ok && !r.drill.optsOverlap && r.drill.bodyH >= 40 && (!portrait || r.drill.boxBottom <= r.drill.padTop + 0.5), r.drill);
      await p.screenshot({ path: OUT + '/layout-' + name + '-drill.png' });
      await c.close();
      // fresh page for the battle (the drill can't be abandoned)
    }
    let q = p;
    if (touch) {
      const c2 = await b.newContext(opt); q = await c2.newPage();
      q.on('pageerror', e => errs.push(e.message)); q.on('console', m => m.type() === 'error' && errs.push(m.text()));
      q.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) reqs.push(r.url()); });
      await q.goto(FILE); await q.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
      await q.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(450);
      await q.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
      await freeOnMap(q); await q.evaluate(() => __UPTIME.turbo(false)); await sleep(200);
    }
    // 4. battle: boxes and sprites never overlap
    await q.evaluate(() => { G.party.push({ id: 'lantern', lvl: 3, xp: 0, tuned: false }); run(async () => { await doBattle(Object.assign(genAlert('mal'), { title: 'Remote desktop sign-in from overseas, then a new local administrator account' })); }); });
    await sleep(500); await q.evaluate(() => UI.handle('a')); await sleep(300); await q.evaluate(() => UI.handle('a')); await sleep(400);
    r.battle = await q.evaluate(() => {
      const sc = document.getElementById('screen').getBoundingClientRect(), k = sc.width / VW;
      const L = BATTLE_LAYOUT, R = (o, bob) => ({ left: sc.left + o.x * k, top: sc.top + (o.y - bob) * k, right: sc.left + (o.x + o.w) * k, bottom: sc.top + (o.y + o.h + bob) * k });
      const box = id => { const e = document.getElementById(id).getBoundingClientRect(); return { left: e.left, top: e.top, right: e.right, bottom: e.bottom }; };
      const items = { card: box('bcard'), tool: box('btool'), enemy: R(L.enemy, 1), toolSprite: R(L.tool, 0) };
      const inside = Object.entries(items).filter(([, v]) => v.left < sc.left - 0.5 || v.right > sc.right + 0.5 || v.top < sc.top - 0.5 || v.bottom > sc.bottom + 0.5).map(([k]) => k);
      return { items, inside, screen: { top: sc.top, bottom: sc.bottom, h: sc.height }, vh: VH };
    });
    const names = Object.keys(r.battle.items), clash = [];
    for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) if (overlap(r.battle.items[names[i]], r.battle.items[names[j]])) clash.push(names[i] + '/' + names[j]);
    check(name + ': battle: alert card, tool card and sprites never overlap, all on screen', !clash.length && !r.battle.inside.length && r.battle.vh === 180, { clash, offscreen: r.battle.inside, battle: r.battle });
    // The choice panel: never over the sprites or the cards; every option and its note fully visible, or reachable by
    // scrolling the panel; nothing hidden under the on-screen controls; the panel itself on screen.
    r.bpanel = await q.evaluate(() => {
      const panel = document.getElementById('panel'), pr = panel.getBoundingClientRect();
      const opts = [...panel.querySelectorAll('#popts .opt')], bad = [];
      const scrolls = panel.scrollHeight > panel.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(panel).overflowY);
      for (const o of opts) {
        o.scrollIntoView({ block: 'nearest' });
        const pc = panel.getBoundingClientRect(), r = o.getBoundingClientRect();
        const note = o.querySelector('.note'), nr = note ? note.getBoundingClientRect() : r;
        const inside = x => x.top >= pc.top - 0.5 && x.bottom <= pc.top + panel.clientHeight + 3.5 && x.left >= pc.left - 0.5 && x.right <= pc.right + 0.5 && x.bottom <= innerHeight + 0.5 && x.top >= -0.5;
        const pts = [[r.left + 12, (r.top + r.bottom) / 2], [r.right - 6, (r.top + r.bottom) / 2], [nr.left + 4, (nr.top + nr.bottom) / 2]];
        const covered = pts.some(([x, y]) => { const t = document.elementFromPoint(x, y); return !t || !(t === o || o.contains(t) || t === panel || t.id === 'popts'); });
        if (!inside(r) || !inside(nr) || covered) bad.push({ label: o.textContent, r: [r.top, r.bottom].map(Math.round), note: [nr.top, nr.bottom].map(Math.round), panel: [pc.top, pc.top + panel.clientHeight].map(Math.round), covered });
      }
      panel.scrollTop = 0;
      return { n: opts.length, labels: opts.map(o => o.textContent), bad, scrolls, rect: { left: pr.left, top: pr.top, right: pr.right, bottom: pr.bottom }, onScreen: pr.top >= -0.5 && pr.bottom <= innerHeight + 0.5 && pr.left >= -0.5 && pr.right <= innerWidth + 0.5 };
    });
    const pclash = Object.entries(r.battle.items).filter(([, v]) => overlap(v, r.bpanel.rect)).map(([k]) => k);
    check(name + ': battle: the choice panel never covers the sprites or the cards, and sits on screen', !pclash.length && r.bpanel.onScreen && r.bpanel.n >= 6, { pclash, panel: r.bpanel.rect, n: r.bpanel.n });
    check(name + ': battle: every option and note in the choice panel is fully visible (or reachable by scrolling it), none under the controls', !r.bpanel.bad.length, { bad: r.bpanel.bad, scrolls: r.bpanel.scrolls });
    check(name + ': battle: the action menu fits its panel without scrolling (nothing clipped at the bottom)', !r.bpanel.scrolls, r.bpanel);
    await q.screenshot({ path: OUT + '/layout-' + name + '-battle.png' });
    const fitsB = await q.evaluate(() => { const H = innerHeight, W = innerWidth; return [...document.querySelectorAll('[data-btn], #screen')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.top < -0.5 || r.bottom > H + 0.5 || r.left < -0.5 || r.right > W + 0.5); }).map(e => e.dataset.btn || e.id); });
    check(name + ': battle: nothing off-screen', !fitsB.length, fitsB);
    // 5. scorecard: no wrapped numbers or targets, no overflow
    await q.evaluate(() => { B = null; bhud(); G.f.directive = true; G.track.esc = { best: 100, worst: 0 }; G.m.esc = 3; G.m.escOk = 2; UI.choice = null; UI.mode = null; UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); });
    await sleep(300);
    r.score = await q.evaluate(() => {
      const t = document.querySelector('#modal table.sc'), mb = document.getElementById('mbody');
      const wrapped = [...t.querySelectorAll('td+td, th+th')].filter(td => { const lh = parseFloat(getComputedStyle(td).lineHeight) || 16; const range = document.createRange(); range.selectNodeContents(td); return range.getBoundingClientRect().height > lh * 1.5 || td.scrollWidth > td.clientWidth + 1; }).map(td => td.textContent);
      return { wrapped, overflow: mb.scrollWidth > mb.clientWidth + 1 || t.getBoundingClientRect().right > mb.getBoundingClientRect().right + 0.5 };
    });
    check(name + ': scorecard: numbers and targets on one line, no overflow', !r.score.wrapped.length && !r.score.overflow, r.score);
    await q.screenshot({ path: OUT + '/layout-' + name + '-score.png' });
    check(name + ': no console errors or network requests', !errs.length && !reqs.length, { errs, reqs });
    res[name] = r;
    await q.context().close().catch(() => {});
  }
  // Crossroads (edition 2): HUD band, the longest objective, modals above the pad, the rota and report modals and the
  // scorecard, at phone portrait, phone landscape and desktop. Crossroads has no battles, so no battle checks here.
  const CRF = 'file://' + path.resolve(__dirname, '../editions/crossroads/index.html');
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    await p.goto(CRF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
    await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(450);
    await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
    for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
    await p.evaluate(() => __UPTIME.turbo(false)); await sleep(250);
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const hud = () => p.evaluate(() => { const hud = document.getElementById('hud'), sc = document.getElementById('screen'), ob = hud.querySelector('.obj'), st = hud.querySelector('.st');
      const h = hud.getBoundingClientRect(), s = sc.getBoundingClientRect(), lh = parseFloat(getComputedStyle(hud).lineHeight) || 15;
      return { overlap: h.bottom > s.top + 0.5 && h.top < s.bottom, truncated: ob.scrollWidth > ob.clientWidth + 1 || ob.scrollHeight > ob.clientHeight + 1 || st.scrollWidth > st.clientWidth + 1, lines: Math.round(ob.getBoundingClientRect().height / lh), sw: document.documentElement.scrollWidth, W: innerWidth }; });
    const h0 = await hud();
    check('Crossroads ' + name + ': HUD band clear of the map, nothing truncated, no horizontal scroll', !h0.overlap && !h0.truncated && h0.sw <= h0.W, h0);
    const lo = await p.evaluate(() => { const re = /(?:\bat\(|\btext:\s*)(['"])((?:(?!\1)[^\\]|\\.)*)\1/g, all = []; for (const f of [objective, lbObjective, sdObjective, cnObjective, dpObjective, apObjective, fnObjective]) { const src = f.toString(); let m; while ((m = re.exec(src))) all.push(m[2]); } all.sort((a, b) => b.length - a.length); return all[0]; });
    await p.evaluate(t => { window.__ro = objective; objective = () => ({ text: t, map: 'cwar', x: 1, y: 1 }); }, lo); await sleep(150);
    const h1 = await hud();
    check('Crossroads ' + name + ': the longest objective (' + lo.length + ' chars) wraps in full, at most 3 lines', !h1.truncated && !h1.overlap && h1.lines <= 3, h1);
    await p.evaluate(() => { objective = window.__ro; });
    const modalFit = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const t = mb.querySelector('table'); const wrapped = t ? [...t.querySelectorAll('td+td, th+th')].filter(td => { const lh = parseFloat(getComputedStyle(td).lineHeight) || 16; const rg = document.createRange(); rg.selectNodeContents(td); return rg.getBoundingClientRect().height > lh * 1.5 || td.scrollWidth > td.clientWidth + 1; }).map(td => td.textContent) : [];
      return { top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1, wrapped }; });
    const fits = (m) => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow;
    await p.evaluate(() => { G.cr.rota = { assign: ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae'], stats: rotaStats(CR_ROTA, ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae']) }; G.cr.ex = { run: 1, actions: 3, closed: 3 }; G.cr.activate = 15; G.cr.aar = { total: 3, onTime: 3 }; G.trackId = 'manager'; track(); UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); }); await sleep(250);
    const sc = await modalFit();
    check('Crossroads ' + name + ': scorecard modal fits, table numbers and targets on one line', fits(sc) && !sc.wrapped.length, sc);
    await p.evaluate(() => UI.closeModal(-1)); await sleep(100);
    await p.evaluate(() => { run(() => doRota(CR_ROTA)); }); await sleep(300);
    const ro = await modalFit();
    check('Crossroads ' + name + ': rota modal (week table and seven leads) fits above the controls, no overflow', fits(ro), ro);
    await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-rota.png' });
    await p.evaluate(() => UI.closeModal(0)); await sleep(150);
    for (let i = 0; i < 12; i++) { const open = await p.evaluate(() => !!UI.modal); if (!open) break; await p.evaluate(() => UI.closeModal(0)); await sleep(60); }
    await p.evaluate(() => { run(() => doReport(LB_REPORT_PC)); }); await sleep(250);
    await p.evaluate(() => UI.closeModal(0)); await sleep(250);
    const rp = await modalFit();
    check('Crossroads ' + name + ': report finding modal (claim and the four wording options) fits above the controls', fits(rp) && /Finding 1 of 6/.test(await p.textContent('#modal')), rp);
    await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-report.png' });
    check('Crossroads ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Crossroads, School District (slice 2): the week-2 rota (two carried nights above seven), the inventory's modals, a drill
  // hub and an SCH-01 finding, at phone portrait, phone landscape and desktop: each fits above the controls, nothing
  // overflows sideways, and the body keeps at least 30% of the box (or shows whole) beside the options, so the evidence
  // the player must read is never cut to a line or two on a landscape phone.
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    land844: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const fresh = async () => {
      await p.goto(CRF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
      await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(300);
      await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
      for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
      await p.evaluate(() => { __UPTIME.turbo(false); G.trackId = 'manager'; G.cr.rota = { assign: ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae'], stats: rotaStats(CR_ROTA, ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae']) }; Object.assign(G.f, { lbSummary: true, lbBookmark: true, sdMet: true, sdNotice: true }); });
      await sleep(150);
    };
    const measure = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const first = mo.querySelector('.opt'), fr = first ? first.getBoundingClientRect() : null, or = mo.getBoundingClientRect();
      return { title: document.querySelector('#modal .mhead').textContent.slice(0, 40), top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1,
        box: Math.round(box.height), body: Math.round(mb.getBoundingClientRect().height), bodyAll: mb.scrollHeight <= mb.clientHeight + 1, firstRow: !fr || (fr.top >= or.top - 0.5 && fr.bottom <= or.bottom + 0.5) }; });
    const ok = m => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow && (m.bodyAll || m.body >= 0.3 * m.box) && m.firstRow;
    const shots = {};
    await fresh();
    await p.evaluate(() => { run(() => doRota(SD_ROTA, ['bea', 'ruth'])); }); await sleep(300);
    shots.rota = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-rota2.png' });
    // Review of slice 2, N2: "Leave this night uncovered" is pinned last (the cursor never opens on it) and its note
    // follows the district's threshold (07:00).
    const unc = await p.evaluate(() => { const m = UI.modal, o = [...document.querySelectorAll('#mopts .opt')]; return { last: /Leave this night uncovered/.test(o[o.length - 1].textContent) && /07:00/.test(o[o.length - 1].textContent), cursorOff: !/uncovered/.test(o[m.cursor] ? o[m.cursor].textContent : '') }; });
    check('Crossroads School District ' + name + ': the week-2 rota pins “Leave this night uncovered” last, with the district’s 07:00, and the cursor doesn’t open on it', unc.last && unc.cursorOff, unc);
    await fresh();
    await p.evaluate(() => { run(sdInventory); }); await sleep(250);
    shots.invSource = await measure();
    await p.evaluate(() => { const m = UI.modal; m.cursor = m.items.findIndex(o => o.meta && o.meta.good); UI.handle('a'); }); await sleep(250);
    shots.invTable = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-inventory.png' });
    await p.evaluate(() => UI.handle('a')); await sleep(250);
    shots.invOwner = await measure();
    await fresh();
    await p.evaluate(() => { run(() => doDrill(SD_DRILLS.tokendate)); }); await sleep(250);
    await p.evaluate(() => UI.handle('a')); await sleep(250);
    shots.drillHub = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-sddrill.png' });
    await fresh();
    await p.evaluate(() => { run(() => doReport(SD_REPORT_1)); }); await sleep(250);
    await p.evaluate(() => UI.closeModal(0)); await sleep(250);
    shots.finding = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-sch01.png' });
    for (const [k, m] of Object.entries(shots)) check('Crossroads School District ' + name + ': ' + k + ' (' + m.title.trim() + ') fits above the controls, body at least 30% of the box or whole, a full option row shown', ok(m), m);
    check('Crossroads School District ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Crossroads, Community Clinic (slice 3): the downtime decision, the weekend plan (with the week-2 rota's table), the AAR's
  // factor cards, a drill hub and a CLN-01 finding, at phone portrait, two landscape phones and desktop: each fits above the
  // controls, nothing overflows sideways, and the body keeps at least 30% of the box (or shows whole).
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    land844: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const fresh = async () => {
      await p.goto(CRF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
      await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(300);
      await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
      for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
      await p.evaluate(() => { __UPTIME.turbo(false); G.trackId = 'manager'; G.cr.rota = { assign: ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae'], stats: rotaStats(CR_ROTA, ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae']) };
        const a = ['beatriz', 'rae', 'bea', 'ruth', 'paz', 'odile', 'magda', 'bea', 'ruth']; G.cr.sd = { rota: { assign: a, stats: rotaStats(SD_ROTA, a) } };
        Object.assign(G.f, { lbSummary: true, lbBookmark: true, sdMet: true, sdSummary: true, sdSlate: true, cnMet: true, cnDowntime: true, cnDrillA: true, cnDrillB: true, cnDrillC: true }); G.map = 'clinic'; G.x = 4; G.y = 12; });
      await sleep(150);
    };
    const measure = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const first = mo.querySelector('.opt'), fr = first ? first.getBoundingClientRect() : null, or = mo.getBoundingClientRect();
      return { title: document.querySelector('#modal .mhead').textContent.slice(0, 40), top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1,
        box: Math.round(box.height), body: Math.round(mb.getBoundingClientRect().height), bodyAll: mb.scrollHeight <= mb.clientHeight + 1, firstRow: !fr || (fr.top >= or.top - 0.5 && fr.bottom <= or.bottom + 0.5) }; });
    const ok = m => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow && (m.bodyAll || m.body >= 0.3 * m.box) && m.firstRow;
    const shots = {};
    await fresh();
    await p.evaluate(() => { G.f.cnDowntime = false; run(cnDowntimeTask); }); await sleep(250);
    for (let i = 0; i < 10 && await p.evaluate(() => UI.mode === 'say'); i++) { await p.evaluate(() => UI.handle('a')); await sleep(60); }
    shots.downtime = await measure();
    await fresh();
    await p.evaluate(() => { run(cnStaffing); }); await sleep(250);
    for (let i = 0; i < 10 && await p.evaluate(() => UI.mode === 'say'); i++) { await p.evaluate(() => UI.handle('a')); await sleep(60); }
    shots.weekend = await measure();
    await p.evaluate(() => { const m = UI.modal; m.cursor = m.items.findIndex(o => o.meta && o.meta.good); UI.handle('a'); }); await sleep(300);
    shots.weekendPlan = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-weekend.png' });
    check('Crossroads Clinic ' + name + ': the weekend plan shows the week-2 rota’s table with Nights 12 to 14', await p.evaluate(() => /Night 12 \(Friday to Saturday\)/.test(document.getElementById('mbody').textContent) && !!document.querySelector('#mbody table.rota')), shots.weekendPlan);
    await fresh();
    await p.evaluate(() => { G.f.cnNight13 = true; G.cr.aar = { total: 3, onTime: 3 }; G.cr.cn = null; run(cnAar); }); await sleep(250);
    for (let i = 0; i < 10 && await p.evaluate(() => UI.mode === 'say'); i++) { await p.evaluate(() => UI.handle('a')); await sleep(60); }
    shots.aarCards = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-aar.png' });
    await fresh();
    await p.evaluate(() => { run(() => doDrill(CN_DRILLS.views)); }); await sleep(250);
    await p.evaluate(() => UI.handle('a')); await sleep(250);
    shots.drillHub = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-cndrill.png' });
    await fresh();
    await p.evaluate(() => { run(() => doReport(CN_REPORT_1)); }); await sleep(250);
    await p.evaluate(() => UI.closeModal(0)); await sleep(250);
    shots.finding = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-cln01.png' });
    for (const [k, m] of Object.entries(shots)) check('Crossroads Clinic ' + name + ': ' + k + ' (' + m.title.trim() + ') fits above the controls, body at least 30% of the box or whole, a full option row shown', ok(m), m);
    check('Crossroads Clinic ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Crossroads, Fire & EMS Dispatch (slice 4): the backup center's pack (cards), the 24-hour plan (with the week-3 rota's
  // table), the AAR's factor cards, a drill hub and a DSP-01 finding, at phone portrait, two landscape phones and desktop:
  // each fits above the controls, nothing overflows sideways, and the body keeps at least 30% of the box (or shows whole).
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    land844: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const fresh = async () => {
      await p.goto(CRF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
      await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(300);
      await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
      for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
      await p.evaluate(() => { __UPTIME.turbo(false); G.trackId = 'manager'; G.cr.rota = { assign: ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae'], stats: rotaStats(CR_ROTA, ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae']) };
        const a = ['beatriz', 'rae', 'bea', 'ruth', 'paz', 'odile', 'magda', 'bea', 'ruth']; G.cr.sd = { rota: { assign: a, stats: rotaStats(SD_ROTA, a) } };
        const w3 = ['ruth', 'paz', 'magda', 'bea', 'odile', 'beatriz', 'rae', 'magda', 'bea']; dpC().rota = { assign: w3, stats: rotaStats(DP_ROTA, w3) }; dpC().n15 = { n14: 'ruth', n15: 'paz' };
        Object.assign(G.f, { lbSummary: true, lbBookmark: true, sdMet: true, sdSummary: true, sdSlate: true, cnMet: true, cnSummary: true, cnPulse: true, dpMet: true, dpDrillA: true, dpDrillB: true, dpRota: true, dpNight16: true, dpCardsDrill: true }); G.map = 'dispatch'; G.x = 9; G.y = 8; });
      await sleep(150);
    };
    const measure = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const first = mo.querySelector('.opt'), fr = first ? first.getBoundingClientRect() : null, or = mo.getBoundingClientRect();
      return { title: document.querySelector('#modal .mhead').textContent.slice(0, 40), top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1,
        box: Math.round(box.height), body: Math.round(mb.getBoundingClientRect().height), bodyAll: mb.scrollHeight <= mb.clientHeight + 1, firstRow: !fr || (fr.top >= or.top - 0.5 && fr.bottom <= or.bottom + 0.5) }; });
    const ok = m => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow && (m.bodyAll || m.body >= 0.3 * m.box) && m.firstRow;
    const shots = {};
    const skipSays = async () => { for (let i = 0; i < 10 && await p.evaluate(() => UI.mode === 'say'); i++) { await p.evaluate(() => UI.handle('a')); await sleep(60); } };
    await fresh();
    await p.evaluate(() => { run(dpBackup); }); await sleep(250); await skipSays();
    shots.backupPack = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-dppack.png' });
    await fresh();
    await p.evaluate(() => { G.cr.dp.boss = { first: [], w1: 0 }; run(dpPlan24); }); await sleep(250); await skipSays();
    shots.plan24 = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-dpplan.png' });
    check('Crossroads Dispatch ' + name + ': the 24-hour plan shows Night 18 and the week-3 rota’s table', await p.evaluate(() => /Night 18 \(Thursday to Friday\)/.test(document.getElementById('mbody').textContent) && !!document.querySelector('#mbody table.rota')), shots.plan24);
    await fresh();
    await p.evaluate(() => { G.f.dpDrillC = true; G.cr.aar = { total: 6, onTime: 6 }; run(dpAar); }); await sleep(250); await skipSays();
    shots.aarCards = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-dpaar.png' });
    await fresh();
    await p.evaluate(() => { run(() => doDrill(DP_DRILLS.vendordfir)); }); await sleep(250);
    await p.evaluate(() => UI.handle('a')); await sleep(250);
    shots.drillHub = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-dpdrill.png' });
    await fresh();
    await p.evaluate(() => { run(() => doReport(DP_REPORT_1)); }); await sleep(250);
    await p.evaluate(() => UI.closeModal(0)); await sleep(250);
    shots.finding = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-dsp01.png' });
    for (const [k, m] of Object.entries(shots)) check('Crossroads Dispatch ' + name + ': ' + k + ' (' + m.title.trim() + ') fits above the controls, body at least 30% of the box or whole, a full option row shown', ok(m), m);
    check('Crossroads Dispatch ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Crossroads, the Regional Airport (slice 5): who owns what (cards), the weekend plan (with the week-4 rota's table), the
  // AAR's factor cards, a drill hub and an AIR-01 finding, at phone portrait, two landscape phones and desktop: each fits
  // above the controls, nothing overflows sideways, and the body keeps at least 30% of the box (or shows whole).
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    land844: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const fresh = async () => {
      await p.goto(CRF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
      await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(300);
      await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
      for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
      await p.evaluate(() => { __UPTIME.turbo(false); G.trackId = 'manager'; G.cr.rota = { assign: ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae'], stats: rotaStats(CR_ROTA, ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae']) };
        const a = ['beatriz', 'rae', 'bea', 'ruth', 'paz', 'odile', 'magda', 'bea', 'ruth']; G.cr.sd = { rota: { assign: a, stats: rotaStats(SD_ROTA, a) } };
        const w3 = ['ruth', 'paz', 'magda', 'bea', 'odile', 'beatriz', 'rae', 'magda', 'bea']; dpC().rota = { assign: w3, stats: rotaStats(DP_ROTA, w3) }; dpC().n15 = { n14: 'ruth', n15: 'paz' };
        const w4 = ['magda', 'bea', 'ruth', 'paz', 'odile', 'beatriz', 'rae', 'magda', 'bea']; apC().rota = { assign: w4, stats: rotaStats(AP_ROTA, w4) };
        Object.assign(G.f, { lbSummary: true, lbBookmark: true, sdMet: true, sdSummary: true, sdSlate: true, cnMet: true, cnSummary: true, cnPulse: true, dpMet: true, dpSummary: true, dpRelay: true, apMet: true, apDrillA: true, apDrillB: true }); G.map = 'airport'; G.x = 22; G.y = 12; });
      await sleep(150);
    };
    const measure = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const first = mo.querySelector('.opt'), fr = first ? first.getBoundingClientRect() : null, or = mo.getBoundingClientRect();
      return { title: document.querySelector('#modal .mhead').textContent.slice(0, 40), top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1,
        box: Math.round(box.height), body: Math.round(mb.getBoundingClientRect().height), bodyAll: mb.scrollHeight <= mb.clientHeight + 1, firstRow: !fr || (fr.top >= or.top - 0.5 && fr.bottom <= or.bottom + 0.5) }; });
    const ok = m => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow && (m.bodyAll || m.body >= 0.3 * m.box) && m.firstRow;
    const shots = {};
    const skipSays = async () => { for (let i = 0; i < 10 && await p.evaluate(() => UI.mode === 'say'); i++) { await p.evaluate(() => UI.handle('a')); await sleep(60); } };
    await fresh();
    await p.evaluate(() => { run(apOwnersTask); }); await sleep(250); await skipSays();
    shots.owners = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-apowners.png' });
    await fresh();
    await p.evaluate(() => { apC().boss = { first: [] }; run(apPlanWeekend); }); await sleep(250); await skipSays();
    shots.weekend = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-apweekend.png' });
    check('Crossroads Airport ' + name + ': the weekend plan shows Night 27 and the week-4 rota’s table', await p.evaluate(() => /Night 27 \(Saturday to Sunday\)/.test(document.getElementById('mbody').textContent) && !!document.querySelector('#mbody table.rota')), shots.weekend);
    await fresh();
    await p.evaluate(() => { G.f.apNight28 = true; G.cr.aar = { total: 9, onTime: 9 }; run(apAar); }); await sleep(250); await skipSays();
    shots.aarCards = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-apaar.png' });
    await fresh();
    await p.evaluate(() => { run(() => doDrill(AP_DRILLS.lastdfir)); }); await sleep(250);
    await p.evaluate(() => UI.handle('a')); await sleep(250);
    shots.drillHub = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-apdrill.png' });
    await fresh();
    await p.evaluate(() => { run(() => doReport(AP_REPORT_1)); }); await sleep(250);
    await p.evaluate(() => UI.closeModal(0)); await sleep(250);
    shots.finding = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-air01.png' });
    for (const [k, m] of Object.entries(shots)) check('Crossroads Airport ' + name + ': ' + k + ' (' + m.title.trim() + ') fits above the controls, body at least 30% of the box or whole, a full option row shown', ok(m), m);
    check('Crossroads Airport ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Crossroads, the finale (slice 6): the AAR's factor cards and the roadmap's cards, the letters-and-stores modal, a drill
  // hub and a CMP-01 finding, the report under challenge, the suspicion file laid out and the edition ending, at phone
  // portrait, two landscape phones and desktop: each fits above the controls, nothing overflows sideways, and the body keeps
  // at least 30% of the box (or shows whole).
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    land844: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const fresh = async (track) => {
      await p.goto(CRF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
      await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(300);
      await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
      for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
      await p.evaluate(t => { __UPTIME.turbo(false); G.trackId = t; G.cr.rota = { assign: ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae'], stats: rotaStats(CR_ROTA, ['bea', 'ruth', 'paz', 'odile', 'magda', 'beatriz', 'rae']) };
        const w4 = ['magda', 'bea', 'ruth', 'paz', 'odile', 'beatriz', 'rae', 'magda', 'bea']; apC().rota = { assign: w4, stats: rotaStats(AP_ROTA, w4) };
        fnC().rota = rotaAuto(FN_ROTA, fnPre(), SD_ROTA_ORDER);
        Object.assign(G.f, { lbSummary: true, lbBookmark: true, sdMet: true, sdSummary: true, sdSlate: true, cnMet: true, cnSummary: true, cnPulse: true, dpMet: true, dpSummary: true, dpRelay: true, apMet: true, apSummary: true, apWindsock: true, fnMet: true });
        G.day = 34; G.map = 'fnops'; G.x = 4; G.y = 12; }, track);
      await sleep(150);
    };
    const measure = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const first = mo.querySelector('.opt'), fr = first ? first.getBoundingClientRect() : null, or = mo.getBoundingClientRect();
      return { title: document.querySelector('#modal .mhead').textContent.slice(0, 40), top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1,
        box: Math.round(box.height), body: Math.round(mb.getBoundingClientRect().height), bodyAll: mb.scrollHeight <= mb.clientHeight + 1, firstRow: !fr || (fr.top >= or.top - 0.5 && fr.bottom <= or.bottom + 0.5) }; });
    const ok = m => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow && (m.bodyAll || m.body >= 0.3 * m.box) && m.firstRow;
    const shots = {};
    const skipSays = async () => { for (let i = 0; i < 10 && await p.evaluate(() => UI.mode === 'say'); i++) { await p.evaluate(() => UI.handle('a')); await sleep(60); } };
    await fresh('manager');
    await p.evaluate(() => { G.f.fnNight35 = true; G.cr.aar = { total: 12, onTime: 12 }; run(fnAar); }); await sleep(250); await skipSays();
    shots.aarCards = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-fnaar.png' });
    await fresh('manager');
    await p.evaluate(() => { G.f.fnAar = true; run(fnRoadmap); }); await sleep(250); await skipSays();
    shots.roadmap = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-fnroadmap.png' });
    await fresh('dfir');
    await p.evaluate(() => { run(fnStoresTask); }); await sleep(250); await skipSays();
    shots.stores = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-fnstores.png' });
    await fresh('dfir');
    await p.evaluate(() => { run(() => doDrill(FN_DRILLS.fnsigndfir)); }); await sleep(250);
    await p.evaluate(() => UI.handle('a')); await sleep(250);
    shots.drillHub = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-fndrill.png' });
    await fresh('dfir');
    await p.evaluate(() => { run(() => doReport(FN_REPORT_CMP)); }); await sleep(250);
    await p.evaluate(() => UI.closeModal(0)); await sleep(250);
    shots.finding = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-cmp01.png' });
    await fresh('dfir');
    await p.evaluate(() => { G.f.fnNight35 = true; G.day = 36; run(fnChallengeTask); }); await sleep(250); await skipSays();
    shots.challenge = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-fnchallenge.png' });
    await fresh('manager');
    await p.evaluate(() => { ['lb-rdp', 'sd-probe', 'cn-folders', 'dp-conns', 'ap-accounts'].forEach(id => { const q = Series.qt(); if (!q.cluesFound.includes(id)) q.cluesFound.push(id); }); G.f.fnNight34 = true; run(fnRaeFile); }); await sleep(250); await skipSays();
    shots.qtFile = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-fnfile.png' });
    await fresh('dfir');
    await p.evaluate(() => { G.f.fnBoard = true; G.f.fnCompass = true; G.f.fnSummary = true; G.day = 36; run(fnSummary); }); await sleep(300); await skipSays();
    shots.ending = await measure(); await p.screenshot({ path: OUT + '/layout-crossroads-' + name + '-fnending.png' });
    for (const [k, m] of Object.entries(shots)) check('Crossroads finale ' + name + ': ' + k + ' (' + m.title.trim() + ') fits above the controls, body at least 30% of the box or whole, a full option row shown', ok(m), m);
    check('Crossroads finale ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Charter (edition 3): the HUD band and the longest objective; the scorecard, the appetite builder, the allocation page and
  // the Board's decision fit above the controls with no sideways overflow, at phone portrait, phone landscape and desktop;
  // then the Suppliers pages, the Policy pages (the scorecard's policy rows, the exception register, the intake, the
  // policy library and its debrief), the Board report's pages (the scorecard's report rows, the editor, its longest
  // section, the page as it stands and the debrief), and the finale's (the scorecard's finale rows, the packet editor, the
  // packet as it stands, its debrief, the clock with the comparison card, the decision log, the edition's end).
  const CHF = 'file://' + path.resolve(__dirname, '../editions/charter/index.html');
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    await p.goto(CHF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
    await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(450);
    await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
    for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
    await p.evaluate(() => __UPTIME.turbo(false)); await sleep(250);
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const hud = () => p.evaluate(() => { const hud = document.getElementById('hud'), sc = document.getElementById('screen'), ob = hud.querySelector('.obj'), st = hud.querySelector('.st');
      const h = hud.getBoundingClientRect(), s = sc.getBoundingClientRect(), lh = parseFloat(getComputedStyle(hud).lineHeight) || 15;
      return { overlap: h.bottom > s.top + 0.5 && h.top < s.bottom, truncated: ob.scrollWidth > ob.clientWidth + 1 || ob.scrollHeight > ob.clientHeight + 1 || st.scrollWidth > st.clientWidth + 1, lines: Math.round(ob.getBoundingClientRect().height / lh), sw: document.documentElement.scrollWidth, W: innerWidth }; });
    const h0 = await hud();
    check('Charter ' + name + ': HUD band clear of the map, nothing truncated, no horizontal scroll', !h0.overlap && !h0.truncated && h0.sw <= h0.W, h0);
    const lo = await p.evaluate(() => { const re = /(?:\bat\(|\btext:\s*)(['"])((?:(?!\1)[^\\]|\\.)*)\1/g, all = []; const src = objective.toString(); let m; while ((m = re.exec(src))) all.push(m[2]); all.sort((a, b) => b.length - a.length); return all[0]; });
    await p.evaluate(t => { window.__ro = objective; objective = () => ({ text: t, map: 'choffice', x: 1, y: 1 }); }, lo); await sleep(150);
    const h1 = await hud();
    check('Charter ' + name + ': the longest objective (' + lo.length + ' chars) wraps in full, at most 3 lines', !h1.truncated && !h1.overlap && h1.lines <= 3, h1);
    await p.evaluate(() => { objective = window.__ro; });
    const modalFit = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const wrapped = [...mb.querySelectorAll('table')].flatMap(t => [...t.querySelectorAll('td+td, th+th')].filter(td => { const lh = parseFloat(getComputedStyle(td).lineHeight) || 16; const rg = document.createRange(); rg.selectNodeContents(td); return rg.getBoundingClientRect().height > lh * 1.5 || td.scrollWidth > td.clientWidth + 1; }).map(td => td.textContent));
      return { top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1 || mo.scrollWidth > mo.clientWidth + 1, wrapped }; });
    const fits = m => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow;
    await p.evaluate(() => { G.ch.sent = Object.fromEntries(CH_LINES.map(l => [l.id, l.rec])); G.f.chBudgetBrief = true; chRegisterInit(); track(); UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); }); await sleep(250);
    const sc = await modalFit();
    check('Charter ' + name + ': scorecard modal fits, table numbers and targets on one line', fits(sc) && !sc.wrapped.length, sc);
    await p.evaluate(() => UI.closeModal(-1)); await sleep(100);
    await p.evaluate(() => { run(() => chAppetiteBuild(CH_APPETITE)); }); await sleep(300);
    const ap = await modalFit();
    check('Charter ' + name + ': the appetite builder fits above the controls, no overflow', fits(ap), ap);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-appetite.png' });
    await p.evaluate(() => UI.closeModal(0)); await sleep(150);
    for (let i = 0; i < 12; i++) { const open = await p.evaluate(() => !!(UI.modal || UI.mode)); if (!open) break; await p.evaluate(() => { if (UI.modal) UI.closeModal(0); else UI.handle('a'); }); await sleep(60); }
    await p.evaluate(() => { G.ch.alloc = null; run(() => chAllocate()); }); await sleep(300);
    const al = await modalFit();
    check('Charter ' + name + ': the allocation page (six lines, the summary, Send) fits above the controls, no overflow', fits(al) && !al.wrapped.length, al);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-allocation.png' });
    await p.evaluate(() => { UI.modal = null; UI.modalEl.classList.remove('show'); UI.modalEl.innerHTML = ''; }); await sleep(100);
    await p.evaluate(() => { const d = chBoardDecide(Object.fromEntries(CH_LINES.map(l => [l.id, l.rec]))); const acc = chAboveAppetite(d.final).map(l => chAcceptance(l, d.final, 'the Board', 67));
      UI.openModal('The Board’s decision', chAllocTable(d.final) + chAllocSummary(d.final) + chAcceptHtml(acc), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const bd = await modalFit();
    check('Charter ' + name + ': the Board’s decision (final allocation and the acceptances) fits, tables on one line', fits(bd) && !bd.wrapped.length, bd);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-decision.png' });
    // Suppliers (slice 2): the scorecard with its six rows, the tiering page, the clause plan, a contract's clauses, the
    // must-haves left out and the incident's timeline.
    const shut = () => p.evaluate(() => { UI.modal = null; UI.modalEl.classList.remove('show'); UI.modalEl.innerHTML = ''; });
    await shut(); await sleep(100);
    await p.evaluate(() => { G.f.chSupStart = true; const s = chSup(); s.sent = Object.fromEntries(CH_SUPPLIERS.map(x => [x.id, chTierRule(x)])); s.planSent = Object.fromEntries(CH_SUP_CONTRACTS.map(k => [k.id, chPlanRec(k.id)])); track(); UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); }); await sleep(250);
    const sc2 = await modalFit();
    check('Charter ' + name + ': the scorecard with the three supplier rows fits, table numbers and targets on one line', fits(sc2) && !sc2.wrapped.length, sc2);
    await shut(); await sleep(100);
    await p.evaluate(() => { G.ch.sup.tiers = null; run(() => chTierEdit()); }); await sleep(300);
    const ti = await modalFit();
    check('Charter ' + name + ': the supplier tiering page (eight suppliers, the rule, Send) fits above the controls, no overflow', fits(ti), ti);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-tiers.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { G.ch.sup.plan = null; run(() => chPlanEdit()); }); await sleep(300);
    const pl = await modalFit();
    check('Charter ' + name + ': the clause plan (four contracts, the envelope, Send) fits above the controls, no overflow', fits(pl), pl);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-plan.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { run(() => chPlanContract(CH_SUP_CONTRACTS[0])); }); await sleep(300);
    const kc = await modalFit();
    check('Charter ' + name + ': a contract’s clauses (Thimbleford’s six, the goodwill and envelope line) fit above the controls, no overflow', fits(kc), kc);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-clauses.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('15:00: must-haves left out', chClauseAcceptHtml([chClauseAccept('inkmere', 'C1', 73), chClauseAccept('thimbleford', 'C3', 73)]), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const ca = await modalFit();
    check('Charter ' + name + ': the must-haves left out (owner-signed acceptances) fit, table on one line', fits(ca) && !ca.wrapped.length, ca);
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The Compact’s timeline, beside Contract A', chSupTimelineHtml(), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const tl = await modalFit();
    check('Charter ' + name + ': the incident timeline (three columns, the hours lost) fits above the controls, no sideways overflow', fits(tl), tl);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-timeline.png' });
    // Policy (slice 3): the scorecard with its three policy rows, the exception register (its table and every entry, the
    // town's quoted), the intake editor, the policy library and the library's debrief.
    await shut(); await sleep(100);
    await p.evaluate(() => { G.f.chPolStart = true; const q = chPol(); chExcInit(); q.drills.polvalid = {verdictOk: true}; q.intakeSent = Object.fromEntries(Object.keys(CH_POL_INTAKE).map(id => [id, chIntakeRight(id)])); q.libSent = Object.fromEntries(CH_POL_DOCS.map(d => [d.id, d.bot])); track(); UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); }); await sleep(250);
    const sc3 = await modalFit();
    check('Charter ' + name + ': the scorecard with the three policy rows fits, table numbers and targets on one line', fits(sc3) && !sc3.wrapped.length, sc3);
    await shut(); await sleep(100);
    await p.evaluate(() => { chPolLibEntry(); UI.openModal('The exception register', chExcRegisterHtml(), [{ label: 'Back', meta: { back: true } }], { closable: false, cls: 'drill' }); }); await sleep(250);
    const rg = await modalFit();
    check('Charter ' + name + ': the exception register (its table on one line per cell, every entry) fits above the controls, no sideways overflow', fits(rg) && !rg.wrapped.length, rg);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-register.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { G.ch.pol.intake = null; run(() => chExcIntakeEdit()); }); await sleep(300);
    const ik = await modalFit();
    check('Charter ' + name + ': the register’s intake (three rows, the rule, Send) fits above the controls, no overflow', fits(ik), ik);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-intake.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { G.ch.pol.lib = null; run(() => chPolLibEdit()); }); await sleep(300);
    const lb = await modalFit();
    check('Charter ' + name + ': the policy library (six documents, Send) fits above the controls, no overflow', fits(lb), lb);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-library.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The policy library you sent', chPolLibHtml(Object.assign(Object.fromEntries(CH_POL_DOCS.map(d => [d.id, d.bot])), {'STD-2': 'when'})), [{ label: 'Into the Board papers', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const ld = await modalFit();
    check('Charter ' + name + ': the library’s debrief table fits, cells on one line', fits(ld) && !ld.wrapped.length, ld);
    // The Board report (slice 4): the scorecard with its three report rows, the editor's page, the longest section (every
    // row in, filled from the records), the page as it stands with every line and the annex, and the debrief's table.
    await shut(); await sleep(100);
    await p.evaluate(() => { G.f.chRepStart = true; if (!G.ch.final) { G.ch.final = Object.fromEntries(CH_LINES.map(l => [l.id, 0])); G.ch.decision = {override: true, cut: ['R2', 'R3'], restored: [], persuaded: false}; }
      const sp = chSup(); if (!sp.planSent) sp.planSent = chPlanAll(); const r = chRep(); r.picks = Object.fromEntries(chRepRows().map(x => [x.id, chRepGood(x)])); r.sent = {picks: Object.assign({}, r.picks), at: CH_REP_SENT_AT.slice()}; r.grade = chRepGrade(r.sent.picks); track(); UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); }); await sleep(250);
    const sc4 = await modalFit();
    check('Charter ' + name + ': the scorecard with the three report rows fits, table numbers and targets on one line', fits(sc4) && !sc4.wrapped.length, sc4);
    await shut(); await sleep(100);
    await p.evaluate(() => { run(() => chRepEdit()); }); await sleep(300);
    const re = await modalFit();
    check('Charter ' + name + ': the report’s page (six sections, Read, Send) fits above the controls, no overflow', fits(re), re);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-report.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { const secs = CH_REP_SECTIONS.map(s => [s, chRepRows().filter(r => r.sec === s.id).reduce((n, r) => n + chRepLineText(r, chRepGood(r), chRepFacts()).length, 0)]); secs.sort((a, b) => b[1] - a[1]); run(() => chRepSection(secs[0][0])); }); await sleep(300);
    const rs = await modalFit();
    check('Charter ' + name + ': the report’s longest section (every line in, filled from the records) fits above the controls, no overflow', fits(rs), rs);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-report-section.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The page as it stands', chRepPageHtml(G.ch.rep.picks), [{ label: 'Back to the sections', meta: { back: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const rpg = await modalFit();
    check('Charter ' + name + ': the page as it stands (every line, the annex) fits above the controls, no sideways overflow', fits(rpg), rpg);
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The report you sent', chRepDebriefHtml(G.ch.rep.grade), [{ label: 'Into the Board papers', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const rdb = await modalFit();
    check('Charter ' + name + ': the report’s debrief table fits, cells on one line', fits(rdb) && !rdb.wrapped.length, rdb);
    // The finale (slice 5): the scorecard with its four finale rows, the packet editor, the packet as it stands (every row in),
    // its debrief table, the clock with the comparison card, the decision log's table, and the edition's end tables.
    await shut(); await sleep(100);
    await p.evaluate(() => { G.f.chFinStart = true; G.f.chFinLog = true; G.f.chFinDetermine = true; G.f.chFinMembers = true; G.f.chHeavingLine = true; const fin = chFin();
      for (const P of CH_FIN_PACKETS) { const picks = chFinPicks(P.id); for (const r of P.rows) picks[r.id] = chFinRowGood(r); fin.packets[P.id].sent = {picks: Object.assign({}, picks), at: chAt(P.due[0], P.due[1]) - 30, due: chAt(P.due[0], P.due[1]), onTime: true, to: 'Noor and the chair'}; fin.packets[P.id].grade = chFinGrade(P.id, picks); }
      fin.route = {first: [true, true, true, true, true, false], picks: []}; track(); UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); }); await sleep(250);
    const sc5 = await modalFit();
    check('Charter ' + name + ': the scorecard with the four finale rows fits, table numbers and targets on one line', fits(sc5) && !sc5.wrapped.length, sc5);
    await shut(); await sleep(100);
    await p.evaluate(() => { run(() => chFinEdit('P1')); }); await sleep(300);
    const pe = await modalFit();
    check('Charter ' + name + ': the facts packet editor (packet 1, every row in its supported wording, Read, Send) fits above the controls, no overflow', fits(pe), pe);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-packet.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The packet as it stands', chFinPacketHtml('P1', G.ch.fin.packets.P1.picks), [{ label: 'Back to the rows', meta: { back: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const pp = await modalFit();
    check('Charter ' + name + ': the packet as it stands (every row, the records) fits above the controls, no sideways overflow', fits(pp), pp);
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('Facts packet 1, as sent', chFinDebriefHtml(G.ch.fin.packets.P1.grade, G.ch.fin.packets.P1.sent), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const pd = await modalFit();
    check('Charter ' + name + ': the packet’s debrief table fits, cells on one line', fits(pd) && !pd.wrapped.length, pd);
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The disclosure clock', chFinClockHtml(chAt(94, '09:00')) + CH_FIN_SEC_HTML, [{ label: 'Packet 3', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const ck = await modalFit();
    check('Charter ' + name + ': the clock (four rules, the comparison card) fits above the controls, its table cells on one line', fits(ck) && !ck.wrapped.length, ck);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-clock.png' });
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The decision log, as recorded', chFinRouteHtml(), [{ label: 'Pin it to the incident page', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const rt = await modalFit();
    check('Charter ' + name + ': the decision log fits above the controls, no sideways overflow', fits(rt), rt);
    await shut(); await sleep(100);
    await p.evaluate(() => { UI.openModal('The end of Charter', chFinEditionRows() + chFinRegisterHtml(), [{ label: 'Keep exploring the Compact offices', meta: { good: true } }, { label: 'Credits' }, { label: 'Title screen' }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const en = await modalFit();
    check('Charter ' + name + ': the edition’s end (districts and badges, the register today and on the plan) fits, table cells on one line', fits(en) && !en.wrapped.length, en);
    await p.screenshot({ path: OUT + '/layout-charter-' + name + '-end.png' });
    check('Charter ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Lighterage (edition 4): the HUD band and the longest objective (the prologue's and Fennerby's); the scorecard, the
  // comparison card, the letter editor, the letter as it stands, the letter's debrief at its longest, the plan, the
  // appetite with its whole draft, the register, the hours ledger with a full week, the council's resolution and the
  // week's summary fit above the controls with no sideways overflow, at phone portrait, phone landscape and desktop.
  const HVF = 'file://' + path.resolve(__dirname, '../editions/lighterage/index.html');
  for (const [name, opt] of Object.entries({
    phone360: { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    phoneLand: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
    desktop: { viewport: { width: 1280, height: 800 } } })) {
    const c = await b.newContext(opt);
    if (SETTINGS_INIT) await c.addInitScript(v => { try { localStorage.setItem('uptime.settings', v); } catch (e) {} }, SETTINGS_INIT);
    const p = await c.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
    await p.goto(HVF); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
    await p.evaluate(() => { __UPTIME.seed(5); __UPTIME.turbo(true); }); await sleep(450);
    await p.evaluate(() => { [...document.querySelectorAll('#mopts .opt')].find(e => /New game/.test(e.textContent)).click(); });
    for (let i = 0; i < 300; i++) { const q = await p.evaluate(() => __UPTIME.peek()); if (!q.ui && !q.busy && q.started) break; if (q.ui) await p.evaluate(() => { if (UI.mode === 'say') UI.handle('a'); else { const m = UI.modal || UI.choice; const g = m.items.findIndex(o => o.meta && o.meta.good); m.cursor = g < 0 ? 0 : g; UI.handle('a'); } }); await sleep(15); }
    await p.evaluate(() => __UPTIME.turbo(false)); await sleep(250);
    const touch = !!opt.hasTouch, portrait = opt.viewport.height > opt.viewport.width;
    const hud = () => p.evaluate(() => { const hud = document.getElementById('hud'), sc = document.getElementById('screen'), ob = hud.querySelector('.obj'), st = hud.querySelector('.st');
      const h = hud.getBoundingClientRect(), s = sc.getBoundingClientRect(), lh = parseFloat(getComputedStyle(hud).lineHeight) || 15;
      return { overlap: h.bottom > s.top + 0.5 && h.top < s.bottom, truncated: ob.scrollWidth > ob.clientWidth + 1 || ob.scrollHeight > ob.clientHeight + 1 || st.scrollWidth > st.clientWidth + 1, lines: Math.round(ob.getBoundingClientRect().height / lh), sw: document.documentElement.scrollWidth, W: innerWidth }; });
    const h0 = await hud();
    check('Lighterage ' + name + ': HUD band clear of the map, nothing truncated, no horizontal scroll', !h0.overlap && !h0.truncated && h0.sw <= h0.W, h0);
    const lo = await p.evaluate(() => { const re = /(?:\bat\(|\btext:\s*)(['"])((?:(?!\1)[^\\]|\\.)*)\1/g, all = []; const src = objective.toString() + hvObjective.toString() + cpObjective.toString(); let m; while ((m = re.exec(src))) all.push(m[2]); all.sort((a, b) => b.length - a.length); return all[0]; });
    await p.evaluate(t => { window.__ro = objective; objective = () => ({ text: t, map: 'hvpractice', x: 1, y: 1 }); }, lo); await sleep(150);
    const h1 = await hud();
    check('Lighterage ' + name + ': the longest objective (' + lo.length + ' chars) wraps in full, at most 3 lines', lo.length > 60 && !h1.truncated && !h1.overlap && h1.lines <= 3, h1);
    await p.evaluate(() => { objective = window.__ro; });
    const modalFit = () => p.evaluate(() => { const box = document.querySelector('#modal .mbox').getBoundingClientRect(), pad = document.getElementById('pad'), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
      const padTop = pad.getBoundingClientRect().height ? pad.getBoundingClientRect().top : innerHeight;
      const btnsOk = [...document.querySelectorAll('[data-btn]')].every(e => { const q = e.getBoundingClientRect(); if (!q.width) return true; const t = document.elementFromPoint(q.left + q.width / 2, q.top + q.height / 2); return t && (t === e || e.contains(t)); });
      const wrapped = [...mb.querySelectorAll('table')].flatMap(t => [...t.querySelectorAll('td+td, th+th')].filter(td => { const lh = parseFloat(getComputedStyle(td).lineHeight) || 16; const rg = document.createRange(); rg.selectNodeContents(td); return rg.getBoundingClientRect().height > lh * 1.5 || td.scrollWidth > td.clientWidth + 1; }).map(td => td.textContent));
      return { title: document.querySelector('#modal .mbox').textContent.slice(0, 40), top: Math.round(box.top), bottom: Math.round(box.bottom), padTop: Math.round(padTop), H: innerHeight, btnsOk, overflow: mb.scrollWidth > mb.clientWidth + 1 || mo.scrollWidth > mo.clientWidth + 1, wrapped }; });
    const fits = m => m.top >= 0 && (touch && portrait ? m.bottom <= m.padTop + 0.5 : m.bottom <= m.H + 0.5) && (!touch || m.btnsOk) && !m.overflow;
    const drop = () => p.evaluate(() => { UI.modal = null; UI.mode = null; UI.modalEl.classList.remove('show'); UI.modalEl.innerHTML = ''; });
    const shot = n => p.screenshot({ path: OUT + '/layout-lighterage-' + name + '-' + n + '.png' });
    // The state after Monday: the letter sent with every line sound, signed, the plan sent; then the week filled in.
    await p.evaluate(() => {
      const h = hvC('fennerby'), f = G.f, picks = Object.fromEntries(HV_LETTER_ROWS.map(r => [r.id, hvLetterRec(r)]));
      hvLetterPicks(); h.letter.picks = Object.assign({}, picks); h.letter.sent = { picks, at: [106, '12:00'] }; h.letter.grade = hvLetterGrade(picks); h.letter.signed = hvLetterSigned(picks);
      f.hvTerms = f.hvCall = f.hvLetterSent = f.hvSigned = f.hvLetterSigned = true;
      hvLog({ client: 'practice', h: 2, what: 'Fennerby’s engagement letter, drafted (before signature)', at: [106, '10:00'] });
      hvRequest({ id: 'REQ1', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [106, '15:10'], what: 'Three questions' });
      hvRequest({ id: 'REQ2', client: 'fennerby', from: 'Morwenna Bly', clause: 'T2', inWriting: true, at: [108, '11:00'], what: 'A quote' });
      hvAnswer('REQ1', [108, '15:10'], 'fennerby'); hvAnswer('REQ2', [108, '12:00'], 'fennerby');
      h.plan = { sel: {}, sent: { sel: {}, hours: 27, out: ['q3'], missing: [] } }; h.register = { owners: {}, review: {}, first: [false, true, true, true] }; h.council = { first: [true, false, true] }; h.routes = [{ client: 'fennerby', key: 'disable', first: true }];
      hvLog({ client: 'fennerby', h: 0.5, what: 'Drill query that decided nothing (a wall of rows): the account lists', at: [107, '10:30'], waste: true });
      [[106, '15:30', 1, 'The first-30-days plan'], [107, '09:00', 1.5, 'The town’s appetite statement, drafted with Rowena'], [107, '10:30', 1.5, 'Thackmoor’s access, from the town’s records'], [107, '14:00', 1, 'The backup claim, from the town’s records'], [108, '09:00', 1, 'Who directs the practice'], [108, '14:00', 0.5, 'The town’s first risk register'], [108, '16:30', 0.5, 'The council’s papers'], [109, '18:00', 1, 'The council’s session']].forEach(([d, t, hh, w]) => hvLog({ client: 'fennerby', h: hh, what: w, at: [d, t] }));
      G.day = 109; track();
    });
    await p.evaluate(() => { UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back' }]); }); await sleep(250);
    const sc = await modalFit();
    check('Lighterage ' + name + ': scorecard modal fits, table numbers and targets on one line', fits(sc) && !sc.wrapped.length, sc);
    await drop();
    await p.evaluate(() => { UI.openModal('A comparison card', HV_3144A_HTML, [{ label: 'Back to the letter', meta: { back: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const cd = await modalFit();
    check('Lighterage ' + name + ': the comparison card (16 CFR 314.4(a)) fits above the controls, no sideways overflow', fits(cd) && !cd.wrapped.length, cd);
    await shot('card'); await drop();
    await p.evaluate(() => { run(hvLetterEdit); }); await sleep(300);
    const le = await modalFit();
    check('Lighterage ' + name + ': the letter editor (every line, the card, Read, Send) fits above the controls, no overflow', fits(le) && /engagement letter/i.test(le.title), le);
    await shot('letter'); await drop();
    await p.evaluate(() => { UI.openModal('The letter as it stands', hvLetterHtml(hvC('fennerby').letter.picks), [{ label: 'Back to the letter', meta: { back: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const ls = await modalFit();
    check('Lighterage ' + name + ': the letter as it stands (every line) fits above the controls, no sideways overflow', fits(ls), ls);
    await drop();
    await p.evaluate(() => { // the longest debrief: every row in its longest unsound wording (or left out where it has none)
      const picks = Object.fromEntries(HV_LETTER_ROWS.map(r => { let best = 0, len = -1; r.variants.forEach((v, i) => { if (!v.good && v.label.length > len) { len = v.label.length; best = i + 1; } }); return [r.id, best]; }));
      UI.openModal('The draft, as sent (12:00)', hvLetterDebriefHtml(hvLetterGrade(picks)), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const ld = await modalFit();
    check('Lighterage ' + name + ': the letter’s debrief at its longest (every line unsound) fits, table cells on one line', fits(ld) && !ld.wrapped.length, ld);
    await shot('letter-debrief'); await drop();
    await p.evaluate(() => { run(hvPlanEdit); }); await sleep(300);
    const pl = await modalFit();
    check('Lighterage ' + name + ': the first-30-days plan (every item, Send) fits above the controls, no overflow', fits(pl) && /30 days/.test(pl.title), pl);
    await shot('plan'); await drop();
    await p.evaluate(() => {
      const ap = { levels: {}, tol: {} }; for (const c of HV_APPETITE) { const g = c.opts.find(o => o.good); ap.levels[c.id] = g.level; ap.tol[c.id] = g.tol; }
      const c = HV_APPETITE.slice().sort((a, b) => (b.intro + b.ask + b.opts.map(o => o.label).join('')).length - (a.intro + a.ask + a.opts.map(o => o.label).join('')).length)[0];
      hvC('fennerby').appetite = Object.assign(ap, { first: [], approvedBy: 'Fennerby’s town council', approvedAt: [109, '18:40'] });
      UI.openModal('Fennerby’s appetite · ' + c.name, '<p>' + esc(c.intro) + '</p><p><b>' + esc(c.ask) + '</b></p>' + hvAppetiteHtml(ap), c.opts.map(o => ({ label: o.label, meta: { good: !!o.good } })), { closable: false, cls: 'drill' }); }); await sleep(250);
    const ap = await modalFit();
    check('Lighterage ' + name + ': the appetite (its longest category, the whole draft) fits above the controls, table cells on one line', fits(ap) && !ap.wrapped.length, ap);
    await shot('appetite'); await drop();
    await p.evaluate(() => { const r = hvRegisterInit(); for (const q of HV_OWNERS) r.owners[q.line] = q.resp.find(x => x.good).owner; for (const l of HV_REG_LINES) r.review[l.id] = HV_REVIEW_DAY; run(hvRegisterView); }); await sleep(300);
    const rg = await modalFit();
    check('Lighterage ' + name + ': the register (every line, its owner and review date) fits above the controls, table cells on one line', fits(rg) && !rg.wrapped.length, rg);
    await shot('register'); await drop();
    // The screen for a query the week cannot spare (fix pass, M-1, M-2): the bot's recommended path never meets it.
    await p.evaluate(() => { UI.openModal('Over what the week can spare', '<p>This query would take 0.5 h. Fennerby’s week: 4.0 of 8.0 h used, and the week’s committed work still to come needs 4.0 h (the register, the papers, the council’s session and the rest). The 8 are the council’s cap, set by its resolution. (game)</p>', HV_OVER.map(o => ({ label: o.label, meta: { good: !!o.good } })), { closable: false, cls: 'drill' }); }); await sleep(250);
    const ov = await modalFit();
    check('Lighterage ' + name + ': the over-hours screen (every option) fits above the controls, no overflow', fits(ov) && /Over what the week can spare/.test(ov.title), ov);
    await shot('over-hours'); await drop();
    await p.evaluate(() => { run(hvLedgerView); }); await sleep(300);
    const lg = await modalFit();
    check('Lighterage ' + name + ': the hours ledger (a full week, the requests and their clocks) fits above the controls, table cells on one line', fits(lg) && !lg.wrapped.length && /hours ledger/.test(lg.title), lg);
    await shot('ledger'); await drop();
    await p.evaluate(() => { const h = hvC('fennerby'); UI.openModal('The council’s resolution (18:40)', '<p>Fennerby’s town council resolves: it approves the town’s risk-appetite statement below; it notes the register, an owner and a review date (Day 137) on every line; it notes F2 and F3 above its appetite and carries them to Day 137, their owners running the interim measures (Rowena Arkwell: the restores of FIN-01 and PRM-01 by Day 110; Hugh Tremlett: a call-back on every change of bank details); it notes the engagement letter signed by the administrator on Day 106. Signed: Hilde Brennock, mayor. Minute: Wenna Pollard, clerk. (game)</p>' + hvAppetiteHtml(h.appetite) + hvRegisterHtml(), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const rs = await modalFit();
    check('Lighterage ' + name + ': the council’s resolution (the statement and the register) fits above the controls, table cells on one line', fits(rs) && !rs.wrapped.length, rs);
    await shot('resolution'); await drop();
    await p.evaluate(() => { const h = hvState(); h.terms = { first: [true, true, true, true] }; hvC('fennerby').council = { first: [true, true, true] }; G.f.hvCouncil = true; G.f.hvPurchase = true; G.day = 110; run(hvSummary); }); await sleep(400);
    const su = await modalFit();
    check('Lighterage ' + name + ': the week’s summary (the drills, the ledger, the scorecard) fits above the controls, table cells on one line', fits(su) && !su.wrapped.length && /first week/.test(su.title), su);
    await shot('summary'); await drop();
    // Slice 2: the co-op's screens, with both clients engaged in the week of Day 113.
    await p.evaluate(() => {
      const f = G.f, c = hvC('tarnwick'), picks = Object.fromEntries(HVC_LETTER_ROWS.map(r => [r.id, hvLetterRec(r)]));
      f.hvSummary = f.cpStart = f.cpReq2 = f.cpCall = f.cpLetterSent = f.cpSigned = true; G.day = 115;
      hvLetterPicks('tarnwick'); c.letter.picks = Object.assign({}, picks); c.letter.sent = { picks, at: [113, '12:00'] }; c.letter.grade = hvLetterGrade(picks, HVC_LETTER_ROWS); c.letter.signed = hvLetterSigned(picks, 'tarnwick');
      const r = cpRegisterInit(); for (const q of HVC_OWNERS) r.owners[q.line] = q.resp.find(x => x.good).owner; for (const l of HVC_REG_LINES) r.review[l.id] = HVC_REVIEW_DAY; r.first = [true, true, true, true];
      const ap = { levels: {}, tol: {}, first: [] }; for (const a of HVC_APPETITE) { const g = a.opts.find(o => o.good); ap.levels[a.id] = g.level; ap.tol[a.id] = g.tol; } c.appetite = ap;
      hvRequest({ id: 'REQ2', client: 'fennerby', from: 'Rowena Arkwell', clause: 'T2', inWriting: true, at: [113, '08:30'] }); hvAnswer('REQ2', [113, '17:00'], 'fennerby');
      hvRequest({ id: 'REQC0', client: 'tarnwick', from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [113, '15:10'] }); hvRequest({ id: 'REQC1', client: 'tarnwick', from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [114, '14:00'] }); hvAnswer('REQC1', [114, '14:30'], 'tarnwick');
      hvRequest({ id: 'CALLC2', client: 'tarnwick', from: 'Emrys Hollin', clause: 'T1', at: [115, '23:10'] });
      hvLog({ client: 'practice', h: 2, what: 'The co-op’s engagement letter, drafted (before signature)', at: [113, '10:00'] });
      [[113, '15:30', 'fennerby', 1.5, 'Fennerby’s backup requirement, drafted for Rowena'], [114, '09:00', 'tarnwick', 1, 'The co-op’s appetite statement, drafted with Ottilie'], [114, '10:30', 'tarnwick', 1, 'Drill: was Sunday’s vendor session approved?'], [114, '14:00', 'tarnwick', 0.5, 'Drill: may the practice use what it knows elsewhere?'], [115, '09:00', 'tarnwick', 0.5, 'Drill: who decides the always-on path?'], [115, '11:00', 'tarnwick', 0.5, 'The plant vendor’s path: the practice’s recommendation'], [115, '14:00', 'tarnwick', 0.5, 'The co-op’s first risk register']].forEach(([d, t, cl, hh, w]) => hvLog({ client: cl, h: hh, what: w, at: [d, t] }));
      hvLog({ client: 'tarnwick', h: 0.25, what: 'Drill query that decided nothing (a trap): Rillmark’s brochure', at: [114, '10:30'], waste: true });
      G.f.cpMooring = true; track();
    });
    await p.evaluate(() => { run(() => hvLetterEdit('tarnwick')); }); await sleep(300);
    const cle = await modalFit();
    check('Lighterage ' + name + ': the co-op’s letter editor (every line, the card, Read, Send) fits above the controls, no overflow', fits(cle) && /engagement letter/i.test(cle.title), cle);
    await shot('coop-letter'); await drop();
    for (const [n, html, opts] of [['coop-card', 'HVC_3144A_HTML()', null], ['recall', 'HVC_RECALL_HTML()', null], ['conflict', "'<p><b>What goes to Ottilie, in writing?</b> The first reply goes as you send it. (game)</p>'", 'HVC_REPLY'], ['consent', "'<p><b>Fennerby uses Quaywick Remote. What do you write to Rowena?</b></p>'", 'HVC_CONSENT_ASK'], ['path', "'<p><b>What does the practice recommend for the plant vendor’s path?</b></p>'", 'HVC_PATH'], ['first', "'<p><b>09:05: your first advice to Ottilie, on the call (the practice’s own time):</b></p>'", 'HVC_FIRST'], ['night', "'<p><b>23:10: Emrys on the co-op’s incident line (clause T1: a call back within 1 hour). What do you do?</b></p>'", 'HVC_NIGHT'], ['coop-over', "'<p>This query would take 0.5 h. The co-op’s week: 4.0 of 6.0 h used, and the week’s committed work still to come needs 2.0 h (the register, the papers, the board’s session and the rest). The 6 are the board’s cap, set by its resolution. (game)</p>'", 'HVC_OVER']]) {
      await p.evaluate(([html, opts]) => { const body = eval(html), items = opts ? eval(opts).map(o => ({ label: o.label, meta: { good: !!o.good } })) : [{ label: 'Continue', meta: { good: true } }]; UI.openModal('Slice 2 · ' + 'layout', body, items, { closable: false, cls: opts ? 'drill' : 'summary' }); }, [html, opts]); await sleep(250);
      const m = await modalFit();
      check('Lighterage ' + name + ': the co-op’s ' + n + ' screen (every option) fits above the controls, no sideways overflow', fits(m) && !m.wrapped.length, m);
      await shot(n); await drop();
    }
    await p.evaluate(() => { run(cpRegisterView); }); await sleep(300);
    const crg = await modalFit();
    check('Lighterage ' + name + ': the co-op’s register (every line, its owner, review date and appetite) fits above the controls, table cells on one line', fits(crg) && !crg.wrapped.length, crg);
    await shot('coop-register'); await drop();
    await p.evaluate(() => { run(hvLedgerView); }); await sleep(300);
    const lg2 = await modalFit();
    check('Lighterage ' + name + ': the hours ledger with two clients (both weeks, every clock, soonest first) fits above the controls, table cells on one line', fits(lg2) && !lg2.wrapped.length && /hours ledger/.test(lg2.title), lg2);
    await shot('ledger-two'); await drop();
    await p.evaluate(() => { UI.openModal('Scorecard', scorecardHtml(), [{ label: 'Back', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const sc2 = await modalFit();
    check('Lighterage ' + name + ': the scorecards for both clients fit above the controls, table numbers and targets on one line', fits(sc2) && !sc2.wrapped.length, sc2);
    await shot('scorecard-two'); await drop();
    await p.evaluate(() => { const h = hvC('tarnwick'); UI.openModal('The board’s resolution (19:40)', cpResolutionHtml(h), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const brs = await modalFit();
    check('Lighterage ' + name + ': the board’s resolution (the statement and the register) fits above the controls, table cells on one line', fits(brs) && !brs.wrapped.length, brs);
    await shot('board-resolution'); await drop();
    await p.evaluate(() => { const c = hvC('tarnwick'); c.council = { first: [true, true, true] }; c.conflict = { first: 'ask', ok: true, route: 'cleared' }; c.advice = [true, true, true]; c.walls = [true, true]; c.minuteNotes = ['gateway-off']; c.quiet = { what: 'maint2: a local account on VG-01, created in 2020 by an account no longer on the list; no sign-in in the 90 days kept; no owner in any co-op record; disabled on Ottilie’s decision. Not explained.' }; hvC('fennerby').req2 = { when: 'now' }; G.f.cpBoard = G.f.cpSummary = true; G.day = 117; run(cpSummary); }); await sleep(400);
    const su2 = await modalFit();
    check('Lighterage ' + name + ': the week of Day 113’s summary (drills, both ledgers, the walls, both scorecards) fits above the controls, table cells on one line', fits(su2) && !su2.wrapped.length && /Day 113/.test(su2.title), su2);
    await shot('summary-two'); await drop();
    // Slice 3: the clinics' and the Compact's screens, and the triage week, with four clients engaged in the week of Day 155.
    await p.evaluate(() => {
      const f = G.f; Object.assign(f, {cpSummary: true, pxStart: true, pxPost: true, bcCall: true, bcLetterSent: true, pxMinute: true, pxLetterSent: true, bcSigned: true, pxSigned: true, pxDay155: true, bcAppetite: true, bcDrillA: true, bcDrillB: true, pxEdda: true, bcRegister: true, pxDay156: true, pxTriage: true});
      G.day = 157;
      for (const [id, rows, at] of [['brindlecote', BC_LETTER_ROWS, [155, '11:30']], ['compact', PX_LETTER_ROWS, [155, '14:00']]]) { const c = hvC(id), picks = Object.fromEntries(rows.map(r => [r.id, hvLetterRec(r)]));
        hvLetterPicks(id); c.letter.picks = Object.assign({}, picks); c.letter.sent = { picks, at }; c.letter.grade = hvLetterGrade(picks, rows); c.letter.signed = hvLetterSigned(picks, id); }
      const b = hvC('brindlecote'), r = bcRegisterInit(); for (const q of BC_OWNERS) r.owners[q.line] = q.resp.find(x => x.good).owner; for (const l of BC_REG_LINES) r.review[l.id] = BC_REVIEW_DAY; r.first = [true, true, true, true];
      const ap = { levels: {}, tol: {}, first: [] }; for (const a of BC_APPETITE) { const g = a.opts.find(o => o.good); ap.levels[a.id] = g.level; ap.tol[a.id] = g.tol; } b.appetite = ap;
      b.quiet = { what: 'scan-svc: the scanning service’s account signed in to the file server at 03:12 on Day 147, a Sunday, when no scan job runs; no owner in any clinic record. Not explained.', at: [156, '11:50'], linked: null };
      hvRequest({ id: 'REQC5', client: 'tarnwick', from: 'Ottilie Grisdale', clause: 'T2', inWriting: true, at: [152, '10:00'], what: 'The reading of VG-02’s first four weeks, for the board’s papers' });
      hvRequest({ id: 'REQH0', client: 'brindlecote', from: 'Delphine Marchbank', clause: 'T2', inWriting: true, at: [155, '15:10'], what: 'Two questions' });
      hvRequest({ id: 'REQP1', client: 'compact', from: 'Edda Thornquist', clause: 'T2', inWriting: true, at: [155, '16:10'], what: 'The first reading of the registers' });
      hvRequest({ id: 'CALL157', client: 'fennerby', from: 'Hugh Tremlett', clause: 'T1', at: [157, '08:40'], what: 'The incident line: a forwarding rule in his mailbox, and a bank-change email before the 11:00 run' });
      hvLog({ client: 'practice', h: 2, what: 'The clinics’ engagement letter, drafted (before signature)', at: [155, '09:30'] }); hvLog({ client: 'practice', h: 2, what: 'The Compact’s retainer letter, drafted (before signature)', at: [155, '12:00'] });
      [[156, '09:00', 'brindlecote', 1, 'The clinics’ appetite statement, drafted with Delphine'], [156, '10:00', 'brindlecote', 0.5, 'Drill: who is the clinics’ security official?'], [156, '10:45', 'brindlecote', 0.75, 'Drill: can anyone outside the clinics’ staff open patient records?'],
        [156, '13:00', 'compact', 1, 'Edda’s reading (REQP1): the registers, handed over at her desk'], [156, '14:30', 'brindlecote', 0.5, 'The clinics’ first risk register'], [157, '08:50', 'fennerby', 0.25, 'The incident line: a call back to Hugh']].forEach(([d, t, c, h, w]) => hvLog({ client: c, h, what: w, at: [d, t] }));
      hvState().triage = { first: 'hugh', ok: true, at: [157, '08:45'], picks: [true, true, true, true] }; hvC('tarnwick').reqC5 = { first: 'tell', ok: true, toldAt: [157, '08:55'] }; hvC('compact').audra = { first: 'edda', route: 'edda', at: [157, '09:00'] };
      track();
    });
    for (const id of ['brindlecote', 'compact']) {
      await p.evaluate(id => { run(() => hvLetterEdit(id)); }, id); await sleep(300);
      const m = await modalFit();
      check('Lighterage ' + name + ': the ' + id + ' letter editor (every line, Read, Send) fits above the controls, no overflow', fits(m) && /letter/i.test(m.title), m);
      await shot(id + '-letter'); await drop();
    }
    for (const [n, html, opts] of [['health-card', 'BC_HEALTH_HTML', null], ['px-recall', 'PX_RECALL_HTML()', null], ['m155', "'<p>' + esc(PX_M155) + '</p>'", null], ['post', 'pxPostHtml()', null],
      ['clocks', "pxClocksHtml([157, '08:45'])", 'PX_TRIAGE'], ['note', "'<p><b>Her reading (REQC5) is due at 10:00. What goes to her now?</b></p>'", 'PX_NOTE'], ['audra', "'<p><b>09:00: your answer to Audra:</b></p>'", 'PX_AUDRA'],
      ['fweek', "'<p>Fennerby’s week: 2.0 of 8 h used; Rowena’s planned work still to come needs 6.5 h (the quotes on Thursday, the tabletop on Friday, the note). Over by 0.5 h. The 8 are the council’s cap, set by its resolution. (game)</p>'", 'PX_FWEEK'],
      ['reading', "'<p>The minute asks for a first written reading of every open line against the Board’s tolerances, through Edda. (game)</p>'", 'PX_READING'], ['bc-answer', "'<p><b>Your answer to Delphine’s question 1 of 2: how does it go?</b></p>'", 'BC_ANSWER_SEND'],
      ['bc-over', "'<p>This query would take 0.5 h. The clinics’ week: 2.5 of 5.0 h used, and the week’s committed work still to come needs 2.5 h. The 5 are the partners’ cap, set by their resolution. (game)</p>'", 'BC_OVER'],
      ['bc-appetite', "'<p><b>' + esc(BC_APPETITE[0].ask) + '</b></p>'", 'BC_APPETITE[0].opts'], ['bc-route', "'<p><b>The draft is done. Who approves the clinics’ risk-appetite statement?</b></p>'", 'BC_APPETITE_ROUTE'],
      ['bc-partners3', "'<p><b>' + esc(BC_PARTNERS_SPECS()[2].ask) + '</b></p>'", 'BC_PARTNERS_SPECS()[2].resp'], ['bc-scan', "'<p><b>' + esc(BC_ROUTES.scan.ask) + '</b></p>'", 'BC_ROUTES.scan.resp'],
      ['dojo3', "'<p><b>' + esc(PX_DOJO[2].q) + '</b></p>'", 'PX_DOJO[2].opts.map(o => ({label: o}))']]) {
      await p.evaluate(([html, opts]) => { const body = eval(html), items = opts ? eval(opts).map(o => ({ label: o.label, meta: { good: !!o.good } })) : [{ label: 'Continue', meta: { good: true } }]; UI.openModal('Slice 3 · layout', body, items, { closable: false, cls: opts ? 'drill' : 'summary' }); }, [html, opts]); await sleep(250);
      const m = await modalFit();
      check('Lighterage ' + name + ': the slice-3 ' + n + ' screen (every option) fits above the controls, no sideways overflow', fits(m) && !m.wrapped.length, m);
      await shot(n); await drop();
    }
    await p.evaluate(() => { run(bcRegisterView); }); await sleep(300);
    const brg = await modalFit();
    check('Lighterage ' + name + ': the clinics’ register (every line, its owner, review date and appetite) fits above the controls, table cells on one line', fits(brg) && !brg.wrapped.length, brg);
    await shot('clinic-register'); await drop();
    await p.evaluate(() => { UI.openModal('The partners’ resolution (18:40)', bcResolutionHtml(hvC('brindlecote')), [{ label: 'Continue', meta: { good: true } }], { closable: false, cls: 'summary' }); }); await sleep(250);
    const prs = await modalFit();
    check('Lighterage ' + name + ': the partners’ resolution (the statement and the register) fits above the controls, table cells on one line', fits(prs) && !prs.wrapped.length, prs);
    await shot('partners-resolution'); await drop();
    await p.evaluate(() => { run(hvLedgerView); }); await sleep(300);
    const lg4 = await modalFit();
    check('Lighterage ' + name + ': the hours ledger with four clients (every week, every clock, soonest first) fits above the controls, table cells on one line', fits(lg4) && !lg4.wrapped.length && /hours ledger/.test(lg4.title), lg4);
    await shot('ledger-four'); await drop();
    await p.evaluate(() => { G.f.pxIncident = G.f.pxReqC5 = G.f.pxReading = G.f.pxDojoDone = G.f.pxDay157 = G.f.bcDrillC = G.f.pxThursday = G.f.bcPartners = true; const b = hvC('brindlecote'); b.council = { first: [true, true, true] }; b.answers = { 1: { k: 'send', at: [156, '10:30'] }, 2: { k: 'send', at: [156, '11:50'] } };
      hvC('compact').advice = [true]; hvC('compact').reading = { first: 'read', sentAt: [157, '15:00'] }; G.day = 159; run(pxSummary); }); await sleep(400);
    const su3 = await modalFit();
    check('Lighterage ' + name + ': the week of Day 155’s summary (the clocks, four ledgers, the walls, four scorecards and the practice’s) fits above the controls, table cells on one line', fits(su3) && !su3.wrapped.length && /Day 155/.test(su3.title), su3);
    await shot('summary-three'); await drop();
    check('Lighterage ' + name + ': no console errors or network requests', !errs.length, errs);
    await c.close();
  }
  // Modal share (review of Crossroads slice 1, B6), both editions: a long body with six long options, and a long body
  // with a lone Back button, at phone portrait, phone landscape (two sizes) and desktop. The body keeps at least 30% of
  // the box (or shows whole); the options show at least one full row (or show whole); a lone Back button is never
  // squeezed or scrolled away.
  for (const [ed, file] of [['Town Hall', FILE], ['Crossroads', 'file://' + path.resolve(__dirname, '../editions/crossroads/index.html')], ['Charter', 'file://' + path.resolve(__dirname, '../editions/charter/index.html')], ['Lighterage', 'file://' + path.resolve(__dirname, '../editions/lighterage/index.html')]]) {
    for (const [name, opt] of Object.entries({
      phone360x640: { viewport: { width: 360, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      phone390x844: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      land800x360: { viewport: { width: 800, height: 360 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      land844x390: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
      desktop: { viewport: { width: 1280, height: 800 } } })) {
      const c = await b.newContext(opt); const p = await c.newPage(); const errs = [];
      p.on('pageerror', e => errs.push(e.message)); p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
      await p.goto(file); await p.waitForFunction(() => window.__UPTIME && __UPTIME.peek().ui);
      const probe = (nOpts) => p.evaluate(async (nOpts) => {
        UI.modal = null;   // set the title menu aside without answering it (its handler would read the answer)
        const body = '<pre class="art">' + Array.from({ length: 14 }, (_, i) => 'line ' + i + ' of an artefact with some width').join('\n') + '</pre><p>' + 'A paragraph of context the player has to read. '.repeat(10) + '</p>';
        const items = nOpts === 1 ? [{ label: 'Back', meta: { back: true } }] : Array.from({ length: nOpts }, (_, i) => ({ label: 'Option ' + i + ': a reasonably long answer label that wraps onto a second line on a phone', meta: {} }));
        UI.openModal('Probe', body, items, { closable: false, cls: 'drill' });
        await new Promise(r => setTimeout(r, 150));
        const r = e => e.getBoundingClientRect(), box = r(document.querySelector('#modal .mbox')), mb = document.getElementById('mbody'), mo = document.getElementById('mopts');
        const first = mo.querySelector('.opt'), fr = r(first), or = r(mo);
        const out = { box: Math.round(box.height), body: Math.round(r(mb).height), bodyAll: mb.scrollHeight <= mb.clientHeight + 1, opts: Math.round(or.height), optsAll: mo.scrollHeight <= mo.clientHeight + 1,
          firstRowShown: fr.top >= or.top - 0.5 && fr.bottom <= or.bottom + 0.5, inView: box.top >= -0.5 && box.bottom <= innerHeight + 0.5 };
        UI.closeModal(-1);
        return out;
      }, nOpts);
      const many = await probe(6), lone = await probe(1);
      check(ed + ' ' + name + ': a long body keeps at least 30% of the modal next to six long options, and a full option row shows', (many.bodyAll || many.body >= 0.3 * many.box) && (many.optsAll || many.firstRowShown) && many.inView, many);
      check(ed + ' ' + name + ': a lone Back button under a long body is shown whole, not squeezed or scrolled', lone.optsAll && lone.firstRowShown && lone.inView, lone);
      check(ed + ' ' + name + ': modal probes raise no errors or requests', !errs.length, errs);
      await c.close();
    }
  }
  // Series menu (repo root index.html): fits a phone, no network, and its link opens the built edition.
  {
    const c = await b.newContext({ viewport: { width: 360, height: 800 }, isMobile: true, hasTouch: true }); const p = await c.newPage(); const errs = [], reqs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    p.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) reqs.push(r.url()); });
    await p.goto('file://' + path.resolve(__dirname, '../index.html'));
    const scrollW = await p.evaluate(() => document.documentElement.scrollWidth);
    await p.screenshot({ path: OUT + '/layout-menu.png' });
    await p.click('a.ed'); await p.waitForFunction(() => window.__UPTIME && window.__UPTIME.peek().ui, null, { timeout: 5000 });
    const opens = /editions\/town-hall\/index\.html$/.test(p.url());
    check('series menu: fits a phone, opens the edition, no errors or requests', scrollW <= 360 && opens && !errs.length && !reqs.length, { scrollW, opens, errs, reqs });
    await p.goto('file://' + path.resolve(__dirname, '../index.html'));
    await p.click('a.ed[href*="crossroads"]'); await p.waitForFunction(() => window.__UPTIME && window.__UPTIME.peek().ui, null, { timeout: 5000 });
    const opens2 = /editions\/crossroads\/index\.html$/.test(p.url()) && await p.evaluate(() => EDITION.id === 'crossroads');
    check('series menu: the Crossroads entry opens the Crossroads edition', opens2 && !errs.length && !reqs.length, { opens2, errs, reqs });
    await p.goto('file://' + path.resolve(__dirname, '../index.html'));
    await p.click('a.ed[href*="charter"]'); await p.waitForFunction(() => window.__UPTIME && window.__UPTIME.peek().ui, null, { timeout: 5000 });
    const opens3 = /editions\/charter\/index\.html$/.test(p.url()) && await p.evaluate(() => EDITION.id === 'charter');
    check('series menu: the Charter entry opens the Charter edition', opens3 && !errs.length && !reqs.length, { opens3, errs, reqs });
    await p.goto('file://' + path.resolve(__dirname, '../index.html'));
    await p.click('a.ed[href*="lighterage"]'); await p.waitForFunction(() => window.__UPTIME && window.__UPTIME.peek().ui, null, { timeout: 5000 });
    const opens4 = /editions\/lighterage\/index\.html$/.test(p.url()) && await p.evaluate(() => EDITION.id === 'lighterage');
    check('series menu: the Lighterage entry opens the Lighterage edition', opens4 && !errs.length && !reqs.length, { opens4, errs, reqs });
    await c.close();
  }
  await b.close();
  const failed = results.filter(x => !x.ok);
  console.log(JSON.stringify({ suite: 'layout', palette: process.env.UPTIME_PALETTE || 'classic', text: process.env.UPTIME_TEXT || 'normal', passed: results.length - failed.length, failed: failed.length, results }, null, 1));
  process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error('LAYOUT FAILED:', e.message); process.exit(2); });
