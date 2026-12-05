#!/usr/bin/env python3
"""ป.1 ด่านพิเศษ “ส่องหา นับให้ครบ” (src/grades/p1/p1sk.js, lesson id 15) — v349

  python3 tests/seek_p1.py [--touch] [--n 60]

Checks
  order      lesson 15 sits right after lesson 1 in เมืองตัวเลข and is a bonus without teach pages
  scenes     n random scenes from every template: counts 0–5, each row's count = items of that kind in the
             picture, at least one hidden item, one 0-row in most games, items never cover each other badly
  random     two games in a row are not the same pictures (no copying a friend's answers)
  fit        1180×820: no scroll, answer buttons ≥ 42 px, scene ≥ 600 px wide
  play       tap items → numbered tags (tap again removes) · right answers finish the scene ·
             2 wrong on a row → hidden items of that kind glow · 3 wrong → the answer is shown
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); ap.add_argument('--n', type=int, default=60); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)

with sync_playwright() as p:
    br = p.chromium.launch(); ctx = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch); pg = ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda loc: loc.tap(force=True)) if a.touch else (lambda loc: loc.click(force=True))

    print('order')
    ids = pg.evaluate("LESSONS.filter(L => L.city === 1).map(L => L.id)")
    need(ids[:3] == [1, 15, 2], f'lesson 15 right after lesson 1 ({ids[:4]})')
    L = pg.evaluate("(() => { const L = LESSONS.find(x => x.id === 15); return { bonus: !!L.bonus, teach: (L.teach || []).length, noTeach: !!L.noTeach }; })()")
    need(L['bonus'] and L['noTeach'] and L['teach'] == 0, 'bonus stage, no teach pages')

    print('scenes')
    bad = pg.evaluate(f"""(() => {{ const out = [], box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-3000px;top:0;width:700px;height:520px'; document.body.append(box);
      let zero = 0, hidN = 0;
      for (let t = 0; t < {a.n}; t++) {{ const tpl = Object.keys(SK1_TPL)[t % 3], s = sk1Make(tpl, 5);
        box.innerHTML = `<svg viewBox="0 0 700 520" width="700" height="520">${{s.svg}}</svg>`;
        const rows = s.rows; if (rows.length < 4 || rows.length > 5) out.push(`${{tpl}}: ${{rows.length}} rows`);
        rows.forEach(k => {{ const n = s.items.filter(x => x.k === k).length; if (n !== s.counts[k]) out.push(`${{tpl}} ${{k}}: count ${{s.counts[k]}} ≠ items ${{n}}`); if (s.counts[k] < 0 || s.counts[k] > 5) out.push(`${{tpl}} ${{k}}: ${{s.counts[k]}} out of 0–5`); }});
        if (Object.values(s.counts).includes(0)) zero++; if (s.items.some(x => x.w)) hidN++;
        if (!s.items.some(x => !x.w)) out.push(`${{tpl}}: nothing in plain sight`);
        const bb = [...box.querySelectorAll('.sk1-it')].map(g => {{ const b = g.getBBox(); return {{ x: b.x, y: b.y, w: b.width, h: b.height }}; }}); /* bbox in the scene's space (child transforms included) */
        bb.forEach((A, i) => bb.forEach((B, j) => {{ if (j <= i) return; const ix = Math.max(0, Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x)), iy = Math.max(0, Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y)), sm = Math.min(A.w * A.h, B.w * B.h);
          if (ix * iy > .3 * sm) out.push(`${{tpl}}: ${{s.items[i].k}} covers ${{s.items[j].k}} (${{Math.round(ix * iy / sm * 100)}}%)`); }})); }}
      box.remove(); return {{ out: [...new Set(out)].slice(0, 12), zero, hidN }}; }})()""")
    need(not bad['out'], f'{a.n} scenes: rows, counts and spacing ok' + ('' if not bad['out'] else ' — ' + ' | '.join(bad['out'])))
    need(bad['hidN'] >= a.n * .9, f"hidden items in {bad['hidN']}/{a.n} scenes")
    need(a.n * .35 <= bad['zero'] <= a.n * .9, f"a 0-row in {bad['zero']}/{a.n} scenes")

    print('random')
    li = pg.evaluate("LESSONS.findIndex(L => L.id === 15)")
    sig = lambda: pg.evaluate("gameSet(LESSONS[%d]).map(q => q.__seek.tpl + JSON.stringify(q.__seek.counts) + q.__seek.items.map(i => i.k + i.x).join()).join('|')" % li)
    s1, s2 = sig(), sig(); need(s1 != s2, 'two games differ')
    need(pg.evaluate("gameSet(LESSONS[%d]).map(q => q.__seek.tpl).sort().join()" % li) == 'park,school,street', 'one scene of each template per game')

    print('fit + play')
    pg.evaluate(f"startGame({li})"); pg.wait_for_timeout(700)
    m = pg.evaluate("(() => { const b = document.querySelector('.qbody'), n = [...document.querySelectorAll('.sk1-n')].map(x => x.getBoundingClientRect()); return { scroll: b.scrollHeight > b.clientHeight + 2 || b.scrollWidth > b.clientWidth + 2, btn: Math.min(...n.map(r => Math.min(r.width, r.height))), sw: document.querySelector('.sk1-scene').getBoundingClientRect().width }; })()")
    need(not m['scroll'], 'no scroll at 1180×820'); need(m['btn'] >= 42, f"answer buttons ≥ 42 px ({m['btn']:.0f})"); need(m['sw'] >= 600, f"scene {m['sw']:.0f} px wide")
    sc = pg.evaluate("window.__dbg.q.__seek"); rows, cnt = sc['rows'], sc['counts']
    k0 = next(k for k in rows if cnt[k] >= 2)
    its = pg.locator(f'.sk1-it[data-k="{k0}"]')
    for i in range(its.count()): tap(its.nth(i)); pg.wait_for_timeout(60)
    need(pg.locator('.sk1-tag').count() == cnt[k0], f'tapping every {k0} shows {cnt[k0]} tags')
    tap(its.nth(0)); pg.wait_for_timeout(60)
    need(pg.locator('.sk1-tag').count() == cnt[k0] - 1 and pg.evaluate("Math.max(...[...document.querySelectorAll('.sk1-tag text')].map(t => +t.textContent))") == cnt[k0] - 1, 'tap again removes a tag and renumbers')
    hk = next((k for k in rows if any(i['k'] == k and i['w'] for i in sc['items'])), None)
    if hk:
        w = (cnt[hk] + 1) % 6
        for _ in range(2): tap(pg.locator(f'.sk1-row[data-k="{hk}"] .sk1-n[data-v="{w}"]')); pg.wait_for_timeout(200)
        need(pg.locator(f'.sk1-it.hid.peek[data-k="{hk}"]').count() > 0, f'2 wrong on {hk} → hidden ones glow')
        need('แอบอยู่' in pg.evaluate("document.querySelector('.stage-card').textContent"), 'hint says where they hide')
    for k in rows: tap(pg.locator(f'.sk1-row[data-k="{k}"] .sk1-n[data-v="{cnt[k]}"]')); pg.wait_for_timeout(120)
    pg.wait_for_timeout(400); need(pg.locator('.sheet').count() == 1, 'right answers finish the scene')
    pg.evaluate("window.__dbg.advance()"); pg.wait_for_timeout(600)
    sc = pg.evaluate("window.__dbg.q.__seek"); k = sc['rows'][0]
    for t in range(3): tap(pg.locator(f'.sk1-row[data-k="{k}"] .sk1-n[data-v="{(sc["counts"][k] + 1 + t) % 6}"]')); pg.wait_for_timeout(250)
    pg.wait_for_timeout(400)
    need(pg.locator('.sk1-row.shown').count() >= 1 and pg.locator('.sk1-tag').count() == len(sc['items']) and pg.locator('.rv-sheet').count() == 1, '3 wrong → answers and every item shown')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
    br.close()
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
