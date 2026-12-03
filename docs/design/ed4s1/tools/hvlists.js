// Dump every Heaving Line graded list with lengths and ranks (a working tool for balancing; not a test).
const cp = require('child_process'), fs = require('fs'), path = require('path'), os = require('os');
const root = path.resolve(__dirname, '../../../..'), dump = path.join(os.tmpdir(), 'hvl-' + process.pid + '.json');
try { cp.execFileSync('node', [path.join(root, 'tests/tells.js'), '--dump=' + dump], {cwd: root, stdio: 'ignore'}); } catch (e) {}
const D = JSON.parse(fs.readFileSync(dump, 'utf8')); fs.unlinkSync(dump);
const re = process.argv[2] ? new RegExp(process.argv[2], 'i') : null;
let lg = 0, sh = 0, n = 0;
for (const L of D.hv) {
  const len = L.items.map(x => x.label.length), mx = Math.max(...len), mn = Math.min(...len);
  n++; const isL = L.items.some((x, i) => x.good && len[i] === mx), isS = L.items.filter(x => x.good).length === 1 && L.items.some((x, i) => x.good && len[i] === mn);
  if (isL) lg++; if (isS) sh++;
  if (re && !L.items.some(x => re.test(x.label))) continue;
  console.log('--', path.basename(L.file) + ':' + L.line, L.type, isL ? 'LONGEST' : '', isS ? 'SHORTEST' : '');
  for (const x of L.items) console.log('  ' + (x.good ? '*' : ' ') + String(x.label.length).padStart(4) + ' ' + x.label);
}
console.log('lists', n, 'longest-right', lg, 'shortest-right', sh);
