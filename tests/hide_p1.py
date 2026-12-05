#!/usr/bin/env python3
"""ป.1 แบบฝึกหัดเสริม “ตามหาเลขซ่อนในภาพ” (src/grades/p1/p1hd.js) — v350
  ด่าน 3 หาเลข 1, 2 · ด่าน 4 หาเลข 3, 4 · ด่าน 5 หาเลข 5, 0 — เลขหลอกปน, สุ่มใหม่ทุกครั้ง

  python3 tests/hide_p1.py [--touch] [--n 60]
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
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    print('lessons')
    for lid, t in [(3, [1, 2]), (4, [3, 4]), (5, [5, 0])]:
        q = pg.evaluate(f"(() => {{ const q = gameFull(LESSONS.find(L => L.id === {lid})).pop(); return [q.__kind, q.__hide.targets]; }})()")
        need(q == ['hideDigit', t], f'lesson {lid}: game ends with hideDigit {t}')
    print('scenes')
    bad = pg.evaluate(f"""(() => {{ const out = [], box = document.createElement('div'); box.style.cssText = 'position:fixed;left:-3000px;top:0'; document.body.append(box); const th = Object.keys(HD1_SCENES);
      for (let t = 0; t < {a.n}; t++) {{ const tg = [[1, 2], [3, 4], [5, 0]][t % 3], s = hd1Make(tg, th[t % th.length]);
        const tn = s.items.filter(i => i.t), dn = s.items.filter(i => !i.t);
        tg.forEach(d => {{ const n = tn.filter(i => i.d === d).length; if (n < 2 || n > 3) out.push(s.theme + ' ' + d + ' x' + n); }});
        if (tn.some(i => !tg.includes(i.d))) out.push('target mix-up'); if (dn.some(i => tg.includes(i.d))) out.push('decoy equals target'); if (dn.length < 4) out.push(s.theme + ' decoys ' + dn.length);
        box.innerHTML = `<svg viewBox="0 0 700 520" width="700" height="520">${{s.svg}}</svg>`;
        const bb = [...box.querySelectorAll('.hd1-d')].map(g => g.getBBox ? (() => {{ const r = g.getBoundingClientRect(), b = box.getBoundingClientRect(); return {{ x: r.left - b.left, y: r.top - b.top, w: r.width, h: r.height }}; }})() : 0);
        bb.forEach((A, i) => {{ if (A.x < -4 || A.y < -4 || A.x + A.w > 704 || A.y + A.h > 524) out.push(s.theme + ' digit off picture'); bb.forEach((B, j) => {{ if (j <= i) return; const ix = Math.max(0, Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x)), iy = Math.max(0, Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y)); if (ix * iy > .25 * Math.min(A.w * A.h, B.w * B.h)) out.push(s.theme + ' digits overlap ' + s.items[i].st + '/' + s.items[j].st); }}); }}); }}
      box.remove(); return [...new Set(out)].slice(0, 8); }})()""")
    need(not bad, f'{a.n} scenes: 2–3 of each target, ≥4 decoys, none overlap or leave the picture' + ('' if not bad else ' — ' + ' | '.join(bad)))
    s1 = pg.evaluate("JSON.stringify(hd1Make([1, 2]).items)"); s2 = pg.evaluate("JSON.stringify(hd1Make([1, 2]).items)"); need(s1 != s2, 'two games differ')
    print('play')
    def go(lid):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        for _ in range(40):
            if pg.evaluate("!!document.querySelector('.hd1')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(60)
        pg.wait_for_timeout(300)
    go(3)
    m = pg.evaluate("(() => { const b = document.querySelector('.qbody'); return { scroll: b.scrollHeight > b.clientHeight + 2, w: document.querySelector('.hd1-scene').getBoundingClientRect().width }; })()")
    need(not m['scroll'] and m['w'] >= 600, f'fits 1180×820, picture {m["w"]:.0f} px')
    it = pg.evaluate("window.__dbg.q.__hide.items")
    dec = next(i for i, x in enumerate(it) if not x['t']); tap(pg.locator(f'.hd1-d[data-n="{dec}"]')); pg.wait_for_timeout(200)
    need(pg.locator('.hd1-no').count() == 1 and pg.locator('.hd1-hearts .h').count() == 2, 'decoy tap → cross and one heart lost')
    tap(pg.locator('.hd1-mag')); pg.wait_for_timeout(150); need(pg.locator('.hd1-zoom').count() == 1 and pg.evaluate("document.querySelector('.hd1-mag').disabled"), 'magnifier circles an area once')
    for i, x in enumerate(it):
        if x['t']: tap(pg.locator(f'.hd1-d[data-n="{i}"]')); pg.wait_for_timeout(70)
    pg.wait_for_timeout(300); need(pg.locator('.hd1-ok').count() == sum(x['t'] for x in it) and pg.locator('.sheet').count() == 1, 'finding every target finishes the picture')
    go(5); it = pg.evaluate("window.__dbg.q.__hide.items"); decs = [i for i, x in enumerate(it) if not x['t']][:3]
    for i in decs: tap(pg.locator(f'.hd1-d[data-n="{i}"]')); pg.wait_for_timeout(250)
    pg.wait_for_timeout(300); need(pg.locator('.rv-sheet').count() == 1 and pg.locator('.hd1-ok').count() == sum(x['t'] for x in it), '3 decoys → every hidden digit is shown')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
