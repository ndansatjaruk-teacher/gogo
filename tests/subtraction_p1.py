#!/usr/bin/env python3
"""ป.1 บทที่ 3 เมืองลบเลข แบบฝึกหัดเสริม (src/grades/p1/p1sx.js บนโครง Q.addPlay) — v356
  python3 tests/subtraction_p1.py [--touch]
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
KIND = {31: 'sxApple', 32: 'sxCompare', 33: 'sxFact', 34: 'sxTreasure', 35: 'sxFrog', 36: 'sxRobot', 37: 'sxSit', 38: 'sxDetective'}
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    bad = pg.evaluate(f"""(() => {{ const out = [], K = {KIND};
      for (const id in K) for (let t = 0; t < 80; t++) {{ const q = gameFull(LESSONS.find(x => x.id === +id)).pop(); if (q.__kind !== 'addPlay') {{ out.push(id + ' kind'); break; }}
        q.__ad.forEach(r => {{ if (r.kind !== K[id]) out.push(id + ' ' + r.kind); const add = r.kind === 'sxSit' && r.lv === 2, fact = r.kind === 'sxFact';
          if (add || fact ? r.a + r.b > 10 : (r.a > 10 || r.b > r.a || r.b < 1)) out.push(id + ' nums ' + JSON.stringify(r));
          const g = AD1_GAMES[r.kind](r.a, r.b, undefined, r), st = {{ step: 0, ready: g.ready, done: false, help: false, wrong: 0 }}; g.init && g.init(st);
          g.steps.forEach(sp => {{ const o = sp.opts || ad1Opts(sp.ans); if (!o.map(String).includes(String(sp.ans)) || new Set(o.map(String)).size < 2 || (!sp.opts && o.length < 3)) out.push(id + ' opts ' + o + ' / ' + sp.ans); }});
          const ans = g.steps.map(s => s.ans).filter(v => typeof v === 'number'); if (ans.some(v => v < 0 || v > 10)) out.push(id + ' answer out of range ' + ans);
          try {{ g.draw(st); st.help = true; st.wrong = 2; g.draw(st); g.hint && (typeof g.hint === 'function' ? g.hint(st) : g.hint); st.done = true; st.step = g.steps.length; g.draw(st); }} catch (e) {{ out.push(id + ' draw ' + e.message); }} }}); }}
      return [...new Set(out)].slice(0, 6); }})()""")
    need(not bad, '8 lessons × 80 games: right game, numbers in range, answers among choices, every state draws' + ('' if not bad else ' — ' + ' | '.join(bad)))
    T = "document.querySelector('.ad1').__test"
    def go(lid):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        for _ in range(40):
            if pg.evaluate("!!document.querySelector('.ad1')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(50)
        pg.wait_for_timeout(400)
    for lid in KIND:
        go(lid); need(not pg.evaluate("(() => { const b = document.querySelector('.qbody'); return b.scrollHeight > b.clientHeight + 2 || b.scrollWidth > b.clientWidth + 2; })()"), f'lesson {lid}: fits 1180×820')
        first = True
        for rr in range(pg.evaluate(T + ".R.length")):
            if not pg.evaluate(T + ".st().ready"):
                for _ in range(30):
                    if pg.evaluate(T + ".st().ready"): break
                    ts = pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)")
                    for t in ts:
                        if pg.evaluate(T + ".st().ready"): break
                        tap(pg.locator(f'.ad1-scene [data-t="{t}"]').first); pg.wait_for_timeout(40)
                need(pg.evaluate(T + ".st().ready") and pg.locator('.pw1-o').count() >= 2, f'lesson {lid}: hands-on step done → choices')
            for _ in range(pg.evaluate(T + ".g().steps.length")):
                ans = str(pg.evaluate(T + ".g().steps[" + T + ".st().step].ans"))
                if first:
                    w = [b.get_attribute('data-v') for b in pg.locator('.pw1-o').all() if b.get_attribute('data-v') != ans][0]
                    tap(pg.locator(f'.pw1-o[data-v="{w}"]')); pg.wait_for_timeout(200); first = False
                    need(pg.evaluate(T + ".st().help") and pg.locator('.pw1-o.bad').count() == 1, f'lesson {lid}: wrong → help shown, same step')
                tap(pg.locator(f'.pw1-o[data-v="{ans}"]')); pg.wait_for_timeout(120)
            pg.wait_for_timeout(1700)
        need(pg.locator('.sheet').count() == 1, f'lesson {lid}: all rounds → finished')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
