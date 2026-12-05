# Lighterage slice 4 fix pass: the mutation runner (as slice 4's own, docs/design/ed4s4/mut/run.py). Each mutation (muts.json: name, edits [[file, old, new], ...], suite) is
# applied to a copy of the repo; the suite is run (tests/lighterage.js with UPTIME_FAILFAST=1 after a Lighterage build, or
# tests/tells.js, which reads the sources); a mutation is caught when the suite fails or crashes. Usage: run.py worker workers
import json, subprocess, shutil, os, sys
M = os.path.dirname(os.path.abspath(__file__)); muts = json.load(open(M + '/muts.json', encoding='utf-8'))
w = int(sys.argv[1]); N = int(sys.argv[2]); W = '/tmp/claude-0/-home-claude/421336b5-c366-50f1-a250-50a96efa96de/scratchpad/hv4f-mut-w%d' % w
if os.path.exists(W): shutil.rmtree(W)
shutil.copytree('/home/claude/uptime', W, ignore=shutil.ignore_patterns('.git', 'out', 'docs'))
# Slice 3: the suite reads docs/design/facts_ed4.md (the health card's quotes against the facts file); copy it alone.
os.makedirs(W + '/docs/design', exist_ok=True); shutil.copy('/home/claude/uptime/docs/design/facts_ed4.md', W + '/docs/design/facts_ed4.md')
# Resume (a worker stopped at the 2-hour limit of a background task is started again): results already written are kept.
res = json.load(open(M + '/results-%d.json' % w)) if os.path.exists(M + '/results-%d.json' % w) else []
done = {r[0] for r in res}
for i, m in enumerate(muts):
    if i % N != w or m['name'] in done: continue
    name, edits, suite = m['name'], m['edits'], m.get('suite', 'lighterage')
    origs = {}; ok = True
    for f, a, b in edits:
        p = W + '/' + f
        if p not in origs: origs[p] = open(p, encoding='utf-8').read()
        cur = open(p, encoding='utf-8').read()
        if cur.count(a) != 1: ok = False; break
        open(p, 'w', encoding='utf-8').write(cur.replace(a, b))
    if not ok:
        res.append([name, 'ANCHOR MISSING', []])
    else:
        if suite == 'lighterage':
            subprocess.run(['python3', 'tools/build.py', 'lighterage'], cwd=W, capture_output=True)
            # Slice 4: a 20-minute cap per run (the whole suite takes about 8): a mutation that hangs the played runs fails the suite.
            try:
                r = subprocess.run(['node', 'tests/lighterage.js'], cwd=W, capture_output=True, text=True, env=dict(os.environ, UPTIME_OUT=W + '/out', UPTIME_FAILFAST='1'), timeout=1200)
            except subprocess.TimeoutExpired:
                subprocess.run(['pkill', '-f', W + '/'], capture_output=True)
                res.append([name, 1, ['TIMEOUT after 1200 s (the suite hung)']])
                for p, o in origs.items(): open(p, 'w', encoding='utf-8').write(o)
                json.dump(res, open(M + '/results-%d.json' % w, 'w'), indent=1, ensure_ascii=False)
                continue
            t = r.stdout; i0 = t.find('{')
            try: d = json.loads(t[i0:]); fails = [k for k, v in d['results'].items() if v != 'ok']
            except Exception: fails = ['CRASH ' + (r.stderr or t)[-300:]]
        else:
            r = subprocess.run(['node', 'tests/tells.js'], cwd=W, capture_output=True, text=True)
            fails = [l[:160] for l in r.stdout.split('\n') if l.startswith('FAIL ')] if r.returncode else []
            if r.returncode and not fails: fails = ['EXIT %d %s' % (r.returncode, (r.stderr or '')[-200:])]
        res.append([name, len(fails), [x[:140] for x in fails]])
    for p, o in origs.items(): open(p, 'w', encoding='utf-8').write(o)
    json.dump(res, open(M + '/results-%d.json' % w, 'w'), indent=1, ensure_ascii=False)
print('done', w, len(res))
