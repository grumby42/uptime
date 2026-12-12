# Runs muts-extra.json (strengthened or re-rebased twins of survivors) the way run.py does; results in results-extra.json.
import json, subprocess, shutil, os
M = os.path.dirname(os.path.abspath(__file__)); muts = json.load(open(M + '/muts-extra.json', encoding='utf-8'))
W = '/tmp/claude-0/-home-claude/421336b5-c366-50f1-a250-50a96efa96de/scratchpad/hv4f-extra'
res = json.load(open(M + '/results-extra.json')) if os.path.exists(M + '/results-extra.json') else []
done = {r[0] for r in res}
for m in muts:
    if m['name'] in done: continue
    if os.path.exists(W): shutil.rmtree(W)
    shutil.copytree('/home/claude/uptime', W, ignore=shutil.ignore_patterns('.git', 'out', 'docs'))
    os.makedirs(W + '/docs/design', exist_ok=True); shutil.copy('/home/claude/uptime/docs/design/facts_ed4.md', W + '/docs/design/facts_ed4.md')
    for f, a, b in m['edits']:
        t = open(W + '/' + f, encoding='utf-8').read(); assert t.count(a) == 1; open(W + '/' + f, 'w', encoding='utf-8').write(t.replace(a, b))
    if m['suite'] == 'lighterage':
        subprocess.run(['python3', 'tools/build.py', 'lighterage'], cwd=W, capture_output=True)
        r = subprocess.run(['node', 'tests/lighterage.js'], cwd=W, capture_output=True, text=True, env=dict(os.environ, UPTIME_OUT=W + '/out', UPTIME_FAILFAST='1'), timeout=1200)
        t = r.stdout; i0 = t.find('{')
        try: d = json.loads(t[i0:]); fails = [k for k, v in d['results'].items() if v != 'ok']
        except Exception: fails = ['CRASH ' + (r.stderr or t)[-300:]]
    else:
        r = subprocess.run(['node', 'tests/tells.js'], cwd=W, capture_output=True, text=True)
        fails = [l[:160] for l in r.stdout.split('\n') if l.startswith('FAIL ')] if r.returncode else []
    res.append([m['name'], len(fails), [x[:140] for x in fails]]); json.dump(res, open(M + '/results-extra.json', 'w'), indent=1, ensure_ascii=False)
shutil.rmtree(W, ignore_errors=True); print('done', len(res))
