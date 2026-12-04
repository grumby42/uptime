// Door orientation: leave through a door on one wall and you arrive on the matching side of the next area,
// facing away from the door you came in by; go back through that door and you land beside the one you used.
//  - edge doors: the wall they sit in gives the exit direction (bottom wall = moving down, east wall = moving right...);
//    doors inside an outdoor map (building doors, the stairs) have exactly one walkable side, which gives it.
//  - arrival: facing the exit direction, one step past a door in the destination that leads back.
//  - round trip: that door's own exit direction is the opposite one and it lands on the tile you stepped from.
//  - every exit tile (E) is a real door, and nobody stands on an arrival tile.
// Usage: node doors.js   (UPTIME_FILE=file:///... to test another build; UPTIME_EDITION=crossroads for edition 2, =charter for edition 3, =lighterage for edition 4)
const { chromium } = require('playwright');
const path = require('path');
const FILE = process.env.UPTIME_FILE || 'file://' + path.resolve(__dirname, '../editions/' + (process.env.UPTIME_EDITION || 'town-hall') + '/index.html');
const CR = /crossroads/.test(FILE), CH = /charter/.test(FILE), HV = /lighterage/.test(FILE);
(async () => {
  const b = await chromium.launch(); const page = await (await b.newContext()).newPage(); const errs = [];
  page.on('pageerror', e => errs.push(e.message)); page.on('console', m => m.type() === 'error' && errs.push(m.text()));
  page.on('request', r => { if (!/^(file|data|blob):/.test(r.url())) errs.push('request ' + r.url()); });
  await page.goto(FILE); await page.waitForFunction(() => window.__UPTIME);
  const r = await page.evaluate(() => {
    const V = {up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0]}, OPP = {up: 'down', down: 'up', left: 'right', right: 'left'};
    const solidAt = (m, x, y) => { const rows = MAPS[m].rows; if (y < 0 || y >= rows.length || x < 0 || x >= rows[0].length) return true; const t = TILES[rows[y][x]]; return !t || !!t.solid; };
    const npcAt = (m, x, y) => NPCS.filter(n => n.map === m && n.x === x && n.y === y).map(n => n.id);
    function exitDir(m, x, y) {
      const rows = MAPS[m].rows, H = rows.length, W = rows[0].length;
      if (y === 0) return 'up'; if (y === H - 1) return 'down'; if (x === 0) return 'left'; if (x === W - 1) return 'right';
      const ds = MAPS[m].doors || {};
      const open = Object.keys(V).filter(d => { const nx = x - V[d][0], ny = y - V[d][1]; return !solidAt(m, nx, ny) && !ds[nx + ',' + ny]; });
      return open.length === 1 ? open[0] : 'ambiguous:' + open.join('/');
    }
    const pairs = [], bad = [];
    for (const m in MAPS) for (const k in (MAPS[m].doors || {})) {
      const d = MAPS[m].doors[k]; if (!d.to) continue;
      const [x, y] = k.split(',').map(Number);
      const ex = exitDir(m, x, y), id = m + ' ' + k + ' -> ' + d.to + ' ' + d.x + ',' + d.y + ' ' + d.dir;
      pairs.push(id + ' (exit ' + ex + ')');
      if (!V[ex]) { bad.push(id + ': exit side ' + ex); continue; }
      if (d.dir !== ex) bad.push(id + ': arrives facing ' + d.dir + ', should face ' + ex);
      const rx = d.x - V[ex][0], ry = d.y - V[ex][1], rk = rx + ',' + ry, R = (MAPS[d.to].doors || {})[rk];
      if (!R || R.to !== m) { bad.push(id + ': no door back to ' + m + ' at ' + d.to + ' ' + rk + ' (the matching wall)'); continue; }
      const rex = exitDir(d.to, rx, ry);
      if (rex !== OPP[ex]) bad.push(id + ': the door back (' + d.to + ' ' + rk + ') exits ' + rex + ', should exit ' + OPP[ex]);
      const ax = x - V[ex][0], ay = y - V[ex][1];
      if (R.x !== ax || R.y !== ay || R.dir !== OPP[ex]) bad.push(id + ': round trip lands at ' + R.x + ',' + R.y + ' ' + R.dir + ', should be ' + ax + ',' + ay + ' ' + OPP[ex]);
      if (solidAt(d.to, d.x, d.y) || (MAPS[d.to].doors || {})[d.x + ',' + d.y]) bad.push(id + ': arrival tile is not floor');
      if (npcAt(d.to, d.x, d.y).length) bad.push(id + ': someone stands on the arrival tile: ' + npcAt(d.to, d.x, d.y));
    }
    const orphans = [];
    for (const m in MAPS) MAPS[m].rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === 'E' && !(MAPS[m].doors || {})[x + ',' + y]) orphans.push(m + ' ' + x + ',' + y); }));
    return {pairs, bad, orphans};
  });
  // An old save standing on hub 1,10 (a wall since the door-orientation fix) loads onto the nearest floor tile.
  const mig = await page.evaluate(([CR, CH, HV]) => {
    const keep = G;
    if (HV) {  // Lighterage: an old save standing on the practice's hours ledger (2,1) loads onto the nearest floor tile.
      G = Object.assign(newState(7), {map: 'hvpractice', x: 2, y: 1});
      const was = tileDef('hvpractice', 2, 1).solid;
      G = decodeSave(encodeSave(G)); fixupState();
      const out = {was, x: G.x, y: G.y, solid: !!tileDef('hvpractice', G.x, G.y).solid, door: !!doorAt('hvpractice', G.x, G.y), blocked: blocked('hvpractice', G.x, G.y), ox: 2, oy: 1};
      G = keep; return out;
    }
    if (CH) {  // Charter: an old save standing on the risk register (3,1) loads onto the nearest floor tile.
      G = Object.assign(newState(7), {map: 'choffice', x: 3, y: 1});
      const was = tileDef('choffice', 3, 1).solid;
      G = decodeSave(encodeSave(G)); fixupState();
      const out = {was, x: G.x, y: G.y, solid: !!tileDef('choffice', G.x, G.y).solid, door: !!doorAt('choffice', G.x, G.y), blocked: blocked('choffice', G.x, G.y), ox: 3, oy: 1};
      G = keep; return out;
    }
    if (CR) {  // Crossroads: an old save standing on a Library shelf (1,1) loads onto the nearest floor tile.
      G = Object.assign(newState(7), {map: 'library', x: 1, y: 1, trackId: 'manager', f: {crRota: true, crGrowth: true, lbMet: true}});
      const was = tileDef('library', 1, 1).solid;
      G = decodeSave(encodeSave(G)); fixupState();
      const out = {was, x: G.x, y: G.y, solid: !!tileDef('library', G.x, G.y).solid, door: !!doorAt('library', G.x, G.y), blocked: blocked('library', G.x, G.y), ox: 1, oy: 1};
      G = keep; return out;
    }
    G = Object.assign(newState(7), {map: 'hub', x: 1, y: 10, f: {starter: 'ledger', portDone: true}});
    const was = tileDef('hub', 1, 10).solid;
    G = decodeSave(encodeSave(G)); fixupState();
    const out = {was, x: G.x, y: G.y, solid: !!tileDef('hub', G.x, G.y).solid, door: !!doorAt('hub', G.x, G.y), blocked: blocked('hub', G.x, G.y), ox: 1, oy: 10};
    G = keep; return out;
  }, [CR, CH, HV]);
  const mig2 = CR ? await page.evaluate(() => {
    const keep = G;
    G = Object.assign(newState(7), {map: 'school', x: 13, y: 2, trackId: 'dfir', f: {crRota: true, crGrowth: true, lbMet: true, lbSummary: true, sdMet: true}});
    const was = tileDef('school', 13, 2).solid;
    G = decodeSave(encodeSave(G)); fixupState();
    const out = {was, x: G.x, y: G.y, solid: !!tileDef('school', G.x, G.y).solid, door: !!doorAt('school', G.x, G.y), blocked: blocked('school', G.x, G.y)};
    G = keep; return out;
  }) : null;
  const mig3 = CR ? await page.evaluate(() => {
    const keep = G;
    G = Object.assign(newState(7), {map: 'clinic', x: 14, y: 1, trackId: 'manager', f: {crRota: true, crGrowth: true, lbMet: true, lbSummary: true, sdMet: true, sdSummary: true, cnMet: true}});
    const was = tileDef('clinic', 14, 1).solid;
    G = decodeSave(encodeSave(G)); fixupState();
    const out = {was, x: G.x, y: G.y, solid: !!tileDef('clinic', G.x, G.y).solid, door: !!doorAt('clinic', G.x, G.y), blocked: blocked('clinic', G.x, G.y)};
    G = keep; return out;
  }) : null;
  const mig4 = CR ? await page.evaluate(() => {
    const keep = G;
    G = Object.assign(newState(7), {map: 'dispatch', x: 21, y: 1, trackId: 'dfir', f: {crRota: true, crGrowth: true, lbMet: true, lbSummary: true, sdMet: true, sdSummary: true, cnMet: true, cnSummary: true, dpMet: true}});
    const was = tileDef('dispatch', 21, 1).solid;
    G = decodeSave(encodeSave(G)); fixupState();
    const out = {was, x: G.x, y: G.y, solid: !!tileDef('dispatch', G.x, G.y).solid, door: !!doorAt('dispatch', G.x, G.y), blocked: blocked('dispatch', G.x, G.y)};
    G = keep; return out;
  }) : null;
  const mig5 = CR ? await page.evaluate(() => {
    const keep = G;
    G = Object.assign(newState(7), {map: 'airport', x: 27, y: 1, trackId: 'manager', f: {crRota: true, crGrowth: true, lbMet: true, lbSummary: true, sdMet: true, sdSummary: true, cnMet: true, cnSummary: true, dpMet: true, dpSummary: true, apMet: true}});
    const was = tileDef('airport', 27, 1).solid;
    G = decodeSave(encodeSave(G)); fixupState();
    const out = {was, x: G.x, y: G.y, solid: !!tileDef('airport', G.x, G.y).solid, door: !!doorAt('airport', G.x, G.y), blocked: blocked('airport', G.x, G.y)};
    G = keep; return out;
  }) : null;
  await b.close();
  const results = [
    { name: HV ? 'Lighterage: an old save on the practice’s hours ledger (2,1) loads onto the nearest walkable floor tile' : CH ? 'Charter: an old save on the risk register (3,1) loads onto the nearest walkable floor tile' : CR ? 'old save on a wall tile (library 1,1) loads onto the nearest walkable floor tile' : 'old save on a now-wall tile (hub 1,10) loads onto the nearest walkable floor tile', ok: mig.was && !mig.solid && !mig.door && !mig.blocked && Math.abs(mig.x - mig.ox) + Math.abs(mig.y - mig.oy) <= 2, info: mig },
    { name: 'every door pair: exit wall matches the arrival side, facing away from the door', ok: r.bad.length === 0, info: r.bad },
    { name: 'every exit tile is a working door', ok: r.orphans.length === 0, info: r.orphans },
    HV ? { name: 'checked all Lighterage doors (the practice, Fennerby’s town office and its council chamber, since slice 2 the Tarnwick co-op, and since slice 3 the Brindlecote clinics (south) and the Compact’s offices (north): 10 one-way links, each with its matching door back)', ok: r.pairs.length === 10 && ['hvpractice', 'hvtown', 'hvcouncil', 'hvcoop', 'hvclinic', 'hvcompact'].every(m => r.pairs.some(x => x.startsWith(m + ' '))), info: r.pairs }
    : CH ? { name: 'checked all Charter doors (the Compact offices and the Compact Board room: 2 one-way links, each with its matching door back)', ok: r.pairs.length === 2 && ['choffice', 'chboard'].every(m => r.pairs.some(x => x.startsWith(m + ' '))), info: r.pairs }
    : CR ? { name: 'checked all Crossroads doors (war room, square, Library, Library Board, School District, School Board, Clinic, Clinic Board, Dispatch, Dispatch Board, Airport, Airport Board, the Compact operations room, the Compact Board: 26 one-way links)', ok: r.pairs.length === 26 && ['cwar', 'csquare', 'library', 'lboard', 'school', 'sboard', 'clinic', 'cnboard', 'dispatch', 'dpboard', 'airport', 'apboard', 'fnops', 'fnboard'].every(m => r.pairs.some(x => x.startsWith(m + ' '))), info: r.pairs }
       : { name: 'checked all doors (at least 38 one-way links, Water Plant and Council Chambers included)', ok: r.pairs.length >= 38 && r.pairs.some(x => /^water /.test(x)) && r.pairs.some(x => /^ptboard /.test(x)) && r.pairs.some(x => /^water 14,15 -> council /.test(x)) && r.pairs.some(x => /^council /.test(x)) && r.pairs.some(x => /^ccboard /.test(x)), info: r.pairs.length },
    CR ? { name: 'an old save standing on a School District cabinet (13,2) loads onto the nearest walkable floor tile', ok: mig2.was && !mig2.solid && !mig2.door && !mig2.blocked && Math.abs(mig2.x - 13) + Math.abs(mig2.y - 2) <= 2, info: mig2 } : null,
    CR ? { name: 'an old save standing on the Clinic’s server rack (14,1) loads onto the nearest walkable floor tile', ok: mig3.was && !mig3.solid && !mig3.door && !mig3.blocked && Math.abs(mig3.x - 14) + Math.abs(mig3.y - 1) <= 2, info: mig3 } : null,
    CR ? { name: 'an old save standing on Dispatch’s CAD rack (21,1) loads onto the nearest walkable floor tile', ok: mig4.was && !mig4.solid && !mig4.door && !mig4.blocked && Math.abs(mig4.x - 21) + Math.abs(mig4.y - 1) <= 2, info: mig4 } : null,
    CR ? { name: 'an old save standing on the Airport’s Plinthwise server (27,1) loads onto the nearest walkable floor tile', ok: mig5.was && !mig5.solid && !mig5.door && !mig5.blocked && Math.abs(mig5.x - 27) + Math.abs(mig5.y - 1) <= 2, info: mig5 } : null,
    { name: 'no console errors or network requests', ok: errs.length === 0, info: errs }].filter(Boolean);
  const failed = results.filter(x => !x.ok);
  console.log(JSON.stringify({ suite: 'doors', passed: results.length - failed.length, failed: failed.length, results: results.map(x => x.ok ? { name: x.name, ok: true } : x), doors: r.pairs }, null, 1));
  process.exit(failed.length ? 1 : 0);
})().catch(e => { console.error('DOORS FAILED:', e.message); process.exit(2); });
