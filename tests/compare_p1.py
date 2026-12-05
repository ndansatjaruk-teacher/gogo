#!/usr/bin/env python3
"""ป.1 แบบฝึกหัดเสริม ด่าน 8 “ภารกิจล่าสมบัติ” (Q.treasureChest) · ด่าน 9 “นักล่าบอลลูนตัวเลข” (Q.balloonPop) — src/grades/p1/p1cm.js, v352

  python3 tests/compare_p1.py [--touch]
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
    print('data')
    for lid, kind in [(8, 'treasureChest'), (9, 'balloonPop')]:
        need(pg.evaluate(f"gameFull(LESSONS.find(L => L.id === {lid})).pop().__kind") == kind, f'lesson {lid} ends with {kind}')
    bad = pg.evaluate("""(() => { const out = []; for (let t = 0; t < 200; t++) { const R = Q.treasureChest({ rounds: 4 }).__tc;
        R.forEach((r, i) => { if (r.L === r.R || Math.min(r.L, r.R) < 1 || Math.max(r.L, r.R) > 10) out.push('chest ' + r.L + '/' + r.R); if (i && r.more === R[i - 1].more) out.push('not alternating'); });
        if (Math.abs(R[0].L - R[0].R) < Math.abs(R[3].L - R[3].R)) out.push('not easy → hard');
        Q.balloonPop({ rounds: 3 }).__bp.forEach(r => { const g = r.vals.filter(v => r.more ? v > r.t : v < r.t).length; if (g !== r.need || g < 2 || g > 3) out.push('need ' + g + '/' + r.need); if (r.vals.some(v => v < 0 || v > 10)) out.push('range'); if (new Set(r.vals).size !== r.vals.length) out.push('dup'); if (r.vals.length < 7) out.push('few ' + r.vals.length); }); }
      return [...new Set(out)].slice(0, 6); })()""")
    need(not bad, '200 games: chests differ, 1–10, more/less alternate, easy → hard · balloons 0–10, 2–3 right ones, no duplicates' + ('' if not bad else ' — ' + ' | '.join(bad)))
    need(pg.evaluate("JSON.stringify(Q.treasureChest().__tc)") != pg.evaluate("JSON.stringify(Q.treasureChest().__tc)"), 'two games differ')
    def go(lid, sel):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        for _ in range(40):
            if pg.evaluate(f"!!document.querySelector('{sel}')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(60)
        pg.wait_for_timeout(400)
    print('treasure chest')
    go(8, '.cm1')
    need(not pg.evaluate("(() => { const b = document.querySelector('.qbody'); return b.scrollHeight > b.clientHeight + 2; })()"), 'fits 1180×820')
    need(pg.locator('.cm1-chest.open').count() == 0, 'both chests start closed')
    tap(pg.locator('.cm1-chest').nth(0)); pg.wait_for_timeout(100); need(pg.locator('.cm1-chest.open').count() == 1, 'tap opens one chest')
    tap(pg.locator('.cm1-chest').nth(1)); pg.wait_for_timeout(100)
    need(pg.evaluate("[...document.querySelectorAll('.cm1-chest')].map(c => c.classList.contains('open')).join()") == 'false,true', 'opening the other chest closes the first')
    for rr in range(4):
        r = pg.evaluate("(() => { const T = document.querySelector('.cm1').__test; return T.R[T.now()]; })()")
        right = 0 if (r['L'] > r['R']) == r['more'] else 1
        if rr == 0:
            tap(pg.locator('.cm1-pick').nth(1 - right)); pg.wait_for_timeout(200); need(pg.locator('.cm1-chest.bad').count() == 1 and pg.evaluate("document.querySelector('.cm1').__test.now()") == 0, 'wrong chest → shake, same round')
        tap(pg.locator('.cm1-pick').nth(right)); pg.wait_for_timeout(1500)
    need(pg.locator('.sheet').count() == 1, '4 right chests finish the hunt')
    print('balloon pop')
    go(9, '.bp1')
    need(not pg.evaluate("(() => { const b = document.querySelector('.qbody'); return b.scrollHeight > b.clientHeight + 2; })()"), 'fits 1180×820')
    y0 = pg.evaluate("document.querySelector('.cm1').__test.B().map(b => b.y)"); pg.wait_for_timeout(600); y1 = pg.evaluate("document.querySelector('.cm1').__test.B().map(b => b.y)")
    need(all(b < a for a, b in zip(y0, y1)), 'balloons float up')
    pg.evaluate("document.querySelector('.cm1').__test.freeze(true)")
    for rr in range(3):
        r = pg.evaluate("(() => { const T = document.querySelector('.cm1').__test; return T.R[T.now()]; })()"); B = pg.evaluate("document.querySelector('.cm1').__test.B()")
        good = [i for i, b in enumerate(B) if (b['v'] > r['t'] if r['more'] else b['v'] < r['t'])]; wrong = [i for i, b in enumerate(B) if i not in good]
        if rr == 0:
            tap(pg.locator(f'.bp1-b[data-i="{wrong[0]}"]')); pg.wait_for_timeout(150); need(pg.locator(f'.bp1-b[data-i="{wrong[0]}"]').count() == 1 and 'ยังไม่ถูก' in pg.evaluate("document.querySelector('.stage-card').textContent"), 'wrong balloon stays, “try again” shown')
        for i in good: tap(pg.locator(f'.bp1-b[data-i="{i}"]')); pg.wait_for_timeout(120)
        if rr == 0: need(pg.locator('.bp1-burst').count() >= 1, 'popped balloon bursts into stars')
        pg.wait_for_timeout(1100); pg.evaluate("document.querySelector('.cm1') && document.querySelector('.cm1').__test.freeze(true)")
    need(pg.locator('.sheet').count() == 1, '3 rounds done → finished')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
