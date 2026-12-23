"""Old page -> assets/reviews.json (all 82) + counts. Texts come only from the old page; problem, flags and translations from notes*.txt."""
import re, html, json, collections, sys, pathlib
old, out = pathlib.Path(sys.argv[1]).read_text('utf8'), pathlib.Path(sys.argv[2])
full = old[old.index('<h2>Full dataset'):]
u = lambda x: html.unescape(re.sub(r'<br\s*/?>', '\n', x or '')).strip()
rows = []
for d, s, st, ti, tx, rp, tag in re.findall(r'<tr><td>(\d{4}-\d\d-\d\d)</td><td>([^<]+)</td>\s*<td class="st">(★+|—)</td><td><b>(.*?)</b><br><span class="txt">(.*?)</span><div class="reply"><b>.*?</b>(.*?)</div></td>\s*<td><span class="tag"[^>]*>(.*?)</span></td></tr>', full, re.S):
    play = s.startswith('PLAY')
    rows.append(dict(d=d, c='' if play else s.split()[1], s=0 if play else len(st), t=u(ti), x=u(tx), r=u(rp), tag=tag))
assert len(rows) == 82, len(rows)
play = [r for r in rows if not r['c']]; ios = [r for r in rows if r['c']]
ids = {id(r): i for i, r in enumerate(ios + play)}   # the numbers used in the notes: 0-78 App Store, 79-81 Google Play
notes = {}
for f in ('notes1.txt', 'notes2.txt'):
    cur = None
    for line in pathlib.Path(f).read_text('utf8').splitlines():
        m = re.match(r'#(\d+)\|(\w+)\|(\w*)\|(\w\w)$', line)
        if m: cur = notes[int(m[1])] = dict(p=m[2], f=m[3], l=m[4]); continue
        m = re.match(r'([TXREYQ]): (.*)$', line)
        if m: cur[m[1]] = m[2]
assert sorted(notes) == list(range(82)), set(range(82)) - set(notes)
def lang(t):
    if re.search('[\u0e00-\u0e7f]', t): return 'th'
    if re.search('[\u3040-\u30ff]', t): return 'ja'
    if re.search('[\u0400-\u04ff]', t): return 'ru'
    if re.search(r'\b(Ihre|Das tut uns)\b', t): return 'de'
    return 'en'
res = []
for r in rows:
    n = notes[ids[id(r)]]; rl = lang(r['r'])
    o = dict(d=r['d'], c=r['c'], s=r['s'], p=n['p'], f=n['f'], l=n['l'], rl=rl, t=r['t'], x=r['x'], r=r['r'], tag=r['tag'])
    if n['l'] != 'th': o['th'] = [n.get('T', ''), n['X']]
    if n['l'] != 'en': o['en'] = [n['E'], n['Y']]
    if rl != 'th': o['rth'] = n['R']
    if rl != 'en': o['ren'] = n['Q']
    if ('l' in n['f']) != (n['l'] != rl): print('language flag', ids[id(r)], n['l'], rl, r['t'])
    res.append(o)
res.sort(key=lambda o: o['d'], reverse=True)
out.write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), 'utf8')
C = collections.Counter
print('problems', C(o['p'] for o in res)); print('fixed claims', sum('f' in o['f'] for o in res), 'money', sum('m' in o['f'] for o in res), 'lang', sum('l' in o['f'] for o in res))
for p in ('start','login','delivery','refund','payment','search','other','happy'):
    g = [o for o in res if o['p'] == p]; print(p, len(g), 'newest', g[0]['d'], g[0]['c'], '| in 2026:', sum(o['d'] > '2026' for o in g), '| stars', dict(C(o['s'] for o in g)), '| tags', dict(C(o['tag'] for o in g)))
print('2024-06', [(o['s'], o['p']) for o in res if o['d'][:7] == '2024-06']); print('years', sorted(C(o['d'][:4] for o in res).items()))
print('fixed claims for problems named again in 2026', sum('f' in o['f'] and o['p'] in ('start','login','delivery','payment','search') for o in res)); print('bytes', out.stat().st_size)
