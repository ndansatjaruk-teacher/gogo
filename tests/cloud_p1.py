#!/usr/bin/env python3
"""ป.1 แบบฝึกหัดเสริม “เมฆกินกระดาน” (src/grades/p1/p1cw.js, Q.cloudWrite) — v351
  ด่าน 6 เขียน 6, 7 · ด่าน 7 เขียน 8, 9, 10 — ฮินดูอารบิก / ไทย / ตัวหนังสือ, จับเวลา, เมฆปิดกระดาน

  python3 tests/cloud_p1.py [--touch]
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    for lid, nums, n in [(6, [6, 7], 6), (7, [8, 9, 10], 7)]:
        r = pg.evaluate(f"(() => {{ const q = gameFull(LESSONS.find(L => L.id === {lid})).pop(); return [q.__kind, q.__cw]; }})()")
        need(r[0] == 'cloudWrite' and len(r[1]) == n and all(x['n'] in nums for x in r[1]) and len({x['ask'] for x in r[1]}) == 3 and all(x['from'] != x['ask'] for x in r[1]), f'lesson {lid}: {n} rounds of {nums}, all three forms, cue ≠ answer form')
    s = [pg.evaluate("JSON.stringify(Q.cloudWrite({ nums: [8, 9, 10], rounds: 7 }).__cw)") for _ in range(3)]; need(len(set(s)) > 1, 'rounds differ between games')
    def go(lid):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        for _ in range(40):
            if pg.evaluate("!!document.querySelector('.cw1')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(60)
        pg.wait_for_timeout(500)
    go(6)
    m = pg.evaluate("(() => { const b = document.querySelector('.qbody'), r = document.querySelector('.cw1-board').getBoundingClientRect(); return { scroll: b.scrollHeight > b.clientHeight + 2, w: r.width, h: r.height }; })()")
    need(not m['scroll'] and m['w'] >= 500 and m['h'] >= 280, f"fits 1180×820, board {m['w']:.0f}×{m['h']:.0f}")
    f0 = pg.evaluate("+document.querySelector('.cw1-fog rect').getAttribute('opacity')")
    pg.evaluate("document.querySelector('.cw1').__test.setP(.6)"); pg.wait_for_timeout(150)
    f1 = pg.evaluate("+document.querySelector('.cw1-fog rect').getAttribute('opacity')"); need(f1 > f0 + .3, f'cloud thickens with time ({f0:.2f} → {f1:.2f})')
    # real handwriting of the Arabic digit via its stroke model, when the round asks for one
    ok = pg.evaluate("""(() => { const T = document.querySelector('.cw1').__test, r = T.R[T.now()], c = document.querySelector('.cw1-pad').getBoundingClientRect();
        const f = digitXf(c.width, c.height, r.n > 9 ? .62 : .74); const d = String(r.n);
        T.pad.strokes = digitModel(d).map(s => ({ pts: s.map(f).map(([x, y]) => ({ x, y })), color: '#2B2550' }));
        return [r.ask, freeWriteCheck(T.pad.strokes, d, 'digit').ok, freeWriteCheck(T.pad.strokes, String(r.n === 6 ? 7 : 6), 'digit').ok]; })()""")
    need(ok[1] and not ok[2], f'handwritten digit model is read correctly (and not as another digit) {ok}')
    k0 = pg.evaluate("document.querySelector('.cw1').__test.now()"); pg.evaluate("document.querySelector('.cw1').__test.win()"); pg.wait_for_timeout(900)
    need(pg.evaluate("document.querySelector('.cw1').__test.now()") == k0 + 1 and pg.evaluate("+document.querySelector('.cw1-fog rect').getAttribute('opacity')") < .2, 'right answer → cloud clears, next round')
    pg.evaluate("document.querySelector('.cw1').__test.setP(1.01)"); pg.wait_for_timeout(300)
    need(pg.locator('.cw1-hearts .h').count() == 2 and pg.locator('.cw1-ref.on').count() == 1, 'cloud covers all → heart lost, answer shown')
    pg.wait_for_timeout(2000); need(pg.locator('.cw1-ref.on').count() == 0 and pg.evaluate("document.querySelector('.cw1').__test.now()") == k0 + 1, 'then the same round starts again')
    for _ in range(10):
        if pg.locator('.sheet').count(): break
        pg.evaluate("document.querySelector('.cw1').__test.win()"); pg.wait_for_timeout(750)
    need(pg.locator('.sheet').count() == 1, 'finishing every round finishes the exercise')
    go(7)
    for _ in range(3): pg.evaluate("document.querySelector('.cw1').__test.setP(1.01)"); pg.wait_for_timeout(2100)
    need(pg.locator('.rv-sheet').count() == 1, '3 hearts lost → answer shown, game moves on')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
