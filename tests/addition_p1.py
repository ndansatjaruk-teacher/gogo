#!/usr/bin/env python3
"""ป.1 บทที่ 2 การบวก แบบฝึกหัดเสริม (src/grades/p1/p1ax.js, Q.addPlay) — v354
  python3 tests/addition_p1.py [--touch]
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
LES = {21: ['rvGather'], 22: ['chest', 'tower'], 23: ['rocket'], 24: ['towerMiss'], 25: ['towerSwap'], 26: ['fish', 'monkey'], 27: ['fish', 'monkey']}
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    bad = pg.evaluate(f"""(() => {{ const out = [], L = {LES};
      for (const id in L) for (let t = 0; t < 60; t++) {{ const q = gameFull(LESSONS.find(x => x.id === +id)).pop(); if (q.__kind !== 'addPlay') {{ out.push(id + ' kind'); break; }}
        q.__ad.forEach(r => {{ if (!L[id].includes(r.kind)) out.push(id + ' ' + r.kind); const g = AD1_GAMES[r.kind](r.a, r.b, id == 27 ? 'story' : id == 26 ? 'sent' : undefined, r);
          if (r.kind === 'towerMiss') {{ if (r.a > 10 || r.b >= r.a || r.b < 1) out.push('miss ' + r.a + '/' + r.b); }} else if (r.a + r.b > 10 || r.a < 0 || r.b < 0) out.push(id + ' sum ' + r.a + '+' + r.b);
          if (r.kind === 'rocket' && r.a + r.b !== 10) out.push('rocket');
          g.steps.forEach(sp => {{ const o = sp.opts || ad1Opts(sp.ans); if (!o.map(String).includes(String(sp.ans)) || new Set(o.map(String)).size < 3) out.push(id + ' opts ' + o); }}); }}); }}
      return [...new Set(out)].slice(0, 6); }})()""")
    need(not bad, '7 lessons × 60 games: right kinds, sums ≤ 10, rocket = 10, answer among ≥3 distinct choices' + ('' if not bad else ' — ' + ' | '.join(bad)))
    need(pg.evaluate("Q.addPlay({ kinds: ['chest', 'tower'], rounds: 4 }).__ad.some(r => r.b === 0)"), 'lesson 22 has an “add zero” round')
    def go(lid):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        for _ in range(40):
            if pg.evaluate("!!document.querySelector('.ad1')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(50)
        pg.wait_for_timeout(400)
    T = "document.querySelector('.ad1').__test"
    for lid in LES:
        go(lid); need(not pg.evaluate("(() => { const b = document.querySelector('.qbody'); return b.scrollHeight > b.clientHeight + 2 || b.scrollWidth > b.clientWidth + 2; })()"), f'lesson {lid}: fits 1180×820')
        n = pg.evaluate(T + ".R.length"); first = True
        for rr in range(n):
            st = pg.evaluate(T + ".st()")
            if not st['ready']:
                if pg.evaluate(T + ".R[" + T + ".now()].kind") == 'rvGather': # v396 เทรวมแล้วนับ: แตะภาชนะเล็กทั้งสองใบ (รอบ 1 แตะนับทุกชิ้นด้วย)
                    for _ in range(14):
                        if pg.evaluate(T + ".st().ready"): break
                        k = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'[data-t="{k}"]').first); pg.wait_for_timeout(120)
                elif pg.evaluate(T + ".R[" + T + ".now()].kind") == 'train': tap(pg.locator('[data-t="car"]'))
                else:
                    for _ in range(14):
                        if pg.evaluate(T + ".st().ready"): break
                        ids = pg.evaluate("[...document.querySelectorAll('[data-t]')].map(e => e.dataset.t)"); moved = False
                        for t in ids:
                            r = pg.evaluate(f"(() => {{ const T = {T}, g = T.g(), it = g.items[+'{t}'.slice(1)], R = T.R[T.now()]; return (it.k === 'c' ? R.a : R.b) > g.items.filter(x => x.m && x.k === it.k).length; }})()")
                            if r: tap(pg.locator(f'[data-t="{t}"]')); pg.wait_for_timeout(60); moved = True; break
                        if not moved: break
                pg.wait_for_timeout(150)
                need(pg.evaluate(T + ".st().ready") and pg.locator('.pw1-o').count() >= 3, f'lesson {lid}: combine step done → choices appear')
            steps = pg.evaluate(T + ".g().steps.length")
            for sidx in range(steps):
                ans = str(pg.evaluate(T + ".g().steps[" + T + ".st().step].ans"))
                if first:
                    w = [b.get_attribute('data-v') for b in pg.locator('.pw1-o').all() if b.get_attribute('data-v') != ans][0]
                    tap(pg.locator(f'.pw1-o[data-v="{w}"]')); pg.wait_for_timeout(200)
                    need(pg.locator('.ad1-tag').count() > 0 or lid == 27, f'lesson {lid}: wrong → counting tags appear')
                    if lid == 27: need(pg.evaluate("!!document.querySelector('.ad1-scene .ad1-tag, .ad1-scene path')"), 'lesson 27: wrong → picture help appears')
                    first = False
                tap(pg.locator(f'.pw1-o[data-v="{ans}"]')); pg.wait_for_timeout(150)
            pg.wait_for_timeout(1700)
        need(pg.locator('.sheet').count() == 1, f'lesson {lid}: all rounds → finished')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
