#!/usr/bin/env python3
"""ป.1 แบบฝึกหัดเสริมท้ายเกม (src/grades/p1/p1sk.js) — v349b
  ด่าน 1 (id 1): “ส่องหา นับให้ครบ” Q.seekCount · ด่าน 2 (id 2): “บอลลูนหลากสี” Q.balloonCount (นับ 6–10, บอลลูนลอยไปมา)

  python3 tests/seek_p1.py [--touch] [--n 60]

Checks
  order      lessons 1 and 2 end their game with the extra picture (no separate bonus stage)
  balloons   counts 6–10, all different, answer buttons 6–10 only, every balloon floats, tags ride along with the balloon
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
    need(pg.evaluate("!LESSONS.some(L => L.id === 15)"), 'no separate bonus stage')
    for lid, kind in [(1, 'seekCount'), (2, 'balloonCount')]:
        ks = pg.evaluate(f"gameFull(LESSONS.find(L => L.id === {lid})).map(q => q.__kind || '')")
        need(ks[-1] == kind and ks.count(kind) == 1 and len(ks) >= 11, f'lesson {lid}: game ends with {kind} ({len(ks)} questions)')

    print('balloons')
    bb = pg.evaluate("""(() => { const out = []; for (let t = 0; t < 80; t++) { const s = sk1BalloonScene(6, 10, 3), v = Object.values(s.counts);
        if (v.some(x => x < 6 || x > 10)) out.push('count ' + v); if (new Set(v).size !== 3) out.push('same counts ' + v); if (s.items.length !== v.reduce((a, b) => a + b, 0)) out.push('items ' + s.items.length + ' vs ' + v); } return [...new Set(out)].slice(0, 6); })()""")
    need(not bb, '80 balloon scenes: 3 colours, 6–10 each, all different' + ('' if not bb else ' — ' + ' | '.join(bb)))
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
    sig = lambda lid: pg.evaluate("(() => { const q = gameFull(LESSONS.find(L => L.id === %d)).pop(); return q.__seek.tpl + JSON.stringify(q.__seek.counts) + q.__seek.items.map(i => i.k + Math.round(i.x)).join(); })()" % lid)
    need(sig(1) != sig(1) and sig(2) != sig(2), 'two games differ (lesson 1 and 2)')
    print('fit + play')
    def to_extra(lid):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(400)
        for _ in range(40):
            if pg.evaluate("!!document.querySelector('.sk1')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(100)
        pg.wait_for_timeout(300)
    to_extra(1)
    m = pg.evaluate("(() => { const b = document.querySelector('.qbody'), n = [...document.querySelectorAll('.sk1-n')].map(x => x.getBoundingClientRect()); return { scroll: b.scrollHeight > b.clientHeight + 2 || b.scrollWidth > b.clientWidth + 2, btn: Math.min(...n.map(r => Math.min(r.width, r.height))), sw: document.querySelector('.sk1-scene').getBoundingClientRect().width }; })()")
    need(not m['scroll'], 'no scroll at 1180×820'); need(m['btn'] >= 41.5, f"answer buttons ≥ 42 px ({m['btn']:.0f})"); need(m['sw'] >= 600, f"scene {m['sw']:.0f} px wide")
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
    to_extra(1)
    sc = pg.evaluate("window.__dbg.q.__seek"); k = sc['rows'][0]
    for t in range(3): tap(pg.locator(f'.sk1-row[data-k="{k}"] .sk1-n[data-v="{(sc["counts"][k] + 1 + t) % 6}"]')); pg.wait_for_timeout(250)
    pg.wait_for_timeout(400)
    need(pg.locator('.sk1-row.shown').count() >= 1 and pg.locator('.sk1-tag').count() == len(sc['items']) and pg.locator('.rv-sheet').count() == 1, '3 wrong → answers and every item shown')
    to_extra(2)
    m = pg.evaluate("(() => { const b = document.querySelector('.qbody'), n = [...document.querySelectorAll('.sk1-n')].map(x => x.getBoundingClientRect()); return { scroll: b.scrollHeight > b.clientHeight + 2, btn: Math.min(...n.map(r => Math.min(r.width, r.height))), vals: [...document.querySelectorAll('.sk1-row')[0].querySelectorAll('.sk1-n')].map(b => b.dataset.v).join() }; })()")
    need(not m["scroll"] and m["btn"] >= 41.5 and m["vals"] == "6,7,8,9,10", f"balloons: fits, answer buttons only 6–10, ≥ 42 px ({m})")
    sc = pg.evaluate("window.__dbg.q.__seek"); k = sc['rows'][0]; g = pg.locator(f'.sk1-it[data-k="{k}"]').first
    pos = lambda: pg.evaluate("[...document.querySelectorAll('.sk1-fl')].map(g => { const r = g.getBoundingClientRect(); return r.x + r.y; })")
    p0 = pos(); pg.wait_for_timeout(1300); p1 = pos()
    need(sum(abs(a - b) > .5 for a, b in zip(p0, p1)) >= len(p0) * .5, f'balloons float ({sum(abs(a - b) > .5 for a, b in zip(p0, p1))}/{len(p0)})')
    ns = pg.evaluate(f"[...document.querySelectorAll('.sk1-it[data-k=\"{k}\"]')].map(g => g.dataset.n)")  # a tapped balloon moves to the front, so tap by data-n
    for n in ns: tap(pg.locator(f'.sk1-it[data-n="{n}"]')); pg.wait_for_timeout(60)
    need(pg.locator(f'.sk1-it[data-k="{k}"] .sk1-tag').count() == sc['counts'][k], f"tapping every {k} tags {sc['counts'][k]} balloons (tags ride inside the balloon)")
    for kk in sc['rows']: tap(pg.locator(f'.sk1-row[data-k="{kk}"] .sk1-n[data-v="{sc["counts"][kk]}"]')); pg.wait_for_timeout(120)
    pg.wait_for_timeout(400); need(pg.locator('.sheet').count() == 1, 'right answers finish the balloon picture')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
    br.close()
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
