#!/usr/bin/env python3
"""ป.1 แบบฝึกหัดเสริม ส่วนย่อย ส่วนรวม (src/grades/p1/p1pw.js, Q.partWholePlay) — v353
  ด่าน 11: บ้านแมว ลูกอมในกำมือ ต้นไม้ตัวเลข (0–5) · ด่าน 12: รถ n ที่นั่ง หมาแอบกินคุกกี้ ต้นไม้ตัวเลข (6–10) · ไม่มีการบวก

  python3 tests/partwhole_p1.py [--touch]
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
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    for lid, lo, hi, kinds in [(11, 0, 5, ['house', 'fist', 'tree']), (12, 6, 10, ['bus', 'cookie', 'tree'])]:
        bad = pg.evaluate(f"""(() => {{ const out = []; for (let t = 0; t < 150; t++) {{ const q = gameFull(LESSONS.find(L => L.id === {lid})).pop(); if (q.__kind !== 'partWholePlay') {{ out.push('kind ' + q.__kind); break; }}
            const R = q.__pw; if (new Set(R.map(r => r.kind)).size < 3) out.push('not all games');
            R.forEach(r => {{ if (!{kinds}.includes(r.kind)) out.push('kind ' + r.kind); if (r.w < {max(lo, 1)} || r.w > {hi} || r.b < 0 || r.a < 0 || r.a + r.b !== r.w) out.push('numbers ' + JSON.stringify(r));
              const c = pw1Choices(r, {lo}, {hi}); if (c.length !== 4 || !c.includes(r.b) || new Set(c).size !== 4 || c.some(v => v < 0 || v > {hi})) out.push('choices ' + c);
              const g = PW1_GAMES[r.kind](r.w, r.a), txt = g.ask + g.hint + g.draw(false) + g.draw(true); if (/\\+|บวก/.test(txt)) out.push('addition in ' + r.kind); }}); }}
          return [...new Set(out)].slice(0, 6); }})()""")
        need(not bad, f'lesson {lid}: 150 games, 3 games each, wholes {max(lo,1)}–{hi}, 4 distinct choices, no “+”/บวก' + ('' if not bad else ' — ' + ' | '.join(bad)))
    def go(lid):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        for _ in range(40):
            if pg.evaluate("!!document.querySelector('.pw1')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(60)
        pg.wait_for_timeout(400)
    for lid in (11, 12):
        go(lid)
        need(not pg.evaluate("(() => { const b = document.querySelector('.qbody'); return b.scrollHeight > b.clientHeight + 2; })()"), f'lesson {lid}: fits 1180×820')
        for rr in range(4):
            r = pg.evaluate("(() => { const T = document.querySelector('.pw1').__test; return T.R[T.now()]; })()")
            if rr == 0:
                w = next(int(b.get_attribute('data-v')) for b in pg.locator('.pw1-o').all() if int(b.get_attribute('data-v')) != r['b'])
                tap(pg.locator(f'.pw1-o[data-v="{w}"]')); pg.wait_for_timeout(200); need(pg.locator('.pw1-o.bad').count() == 1 and pg.evaluate("document.querySelector('.pw1').__test.now()") == 0, 'wrong choice → shake, same round')
            tap(pg.locator(f'.pw1-o[data-v="{r["b"]}"]')); pg.wait_for_timeout(1700)
        need(pg.locator('.sheet').count() == 1, f'lesson {lid}: 4 rounds → finished')
    go(11)
    r = pg.evaluate("(() => { const T = document.querySelector('.pw1').__test; return T.R[T.now()]; })()")
    for w in [int(b.get_attribute('data-v')) for b in pg.locator('.pw1-o').all() if int(b.get_attribute('data-v')) != r['b']][:3]: tap(pg.locator(f'.pw1-o[data-v="{w}"]')); pg.wait_for_timeout(250)
    pg.wait_for_timeout(300); need(pg.locator('.rv-sheet').count() == 1 and pg.locator('.pw1-o.on').count() == 1, '3 wrong → answer shown')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
