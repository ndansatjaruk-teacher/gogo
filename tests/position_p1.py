#!/usr/bin/env python3
"""ป.1 บทที่ 8 เมืองตำแหน่ง แบบฝึกหัดเสริม (src/grades/p1/p1px.js บนโครง Q.addPlay) — v362
  python3 tests/position_p1.py [--touch]
  ตรวจ: เกมถูกชนิด · ตัวเลขในประโยค/คำตอบไม่เกิน 20 · คำตอบอยู่ในตัวเลือก (≥ 3 ตัวเลือกไม่ซ้ำ) · ทุกสถานะวาดได้ · พอดีจอ 1180×820
        เล่นจริง: แตะในภาพจนพร้อม (หาตัวที่ถูกล้อม) · จัดฉาก/แท่นรางวัล แตะผิด = ช่วย + นับผิด · แถวไอศกรีมแตะตัวในแถวตอบได้ · ตอบผิดแล้วมีตัวช่วย · เล่นครบทุกข้อ
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
KIND = {251: 'c8Place', 252: 'c8Queue', 253: 'c8Find', 254: 'c8Podium'}
TAPWIN = set()
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    bad = pg.evaluate(f"""(() => {{ const out = [], K = {KIND};
      for (const id in K) for (let t = 0; t < 60; t++) {{ const qs = gameFull(LESSONS.find(x => x.id === +id)), q = qs.find(q => q.__kind === 'addPlay'); if (!q) {{ out.push(id + ' no addPlay'); break; }}
        q.__ad.forEach(r => {{ if (!K[id].split(' ').includes(r.kind)) out.push(id + ' ' + r.kind);
          const g = AD1_GAMES[r.kind](r.a, r.b, undefined, r), st = {{ step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }}; g.init && g.init(st);
          const txt = g.steps.map(sp => [sp.ans, ...(sp.opts || [])].join(' ')).join(' ') + ' ' + (typeof g.ask === 'function' ? g.ask(st) : '');
          (txt.match(/\\d+/g) || []).map(Number).forEach(v => {{ if (v > 20) out.push(id + ' number > 20: ' + v + ' in ' + txt.slice(0, 80)); }});
          g.steps.forEach(sp => {{ const o = sp.opts || ad1Opts(sp.ans); if (!o.map(String).includes(String(sp.ans)) || new Set(o.map(String)).size < 3 || new Set(o.map(String)).size !== o.length) out.push(id + ' opts ' + o + ' / ' + sp.ans); }});
          try {{ g.draw(st); st.help = true; st.wrong = 2; g.draw(st); typeof g.hint === 'function' ? g.hint(st) : g.hint; g.onWrong && g.onWrong(1, st); g.draw(st); g.solve && g.solve(st); st.ready = true; g.draw(st); st.step = 1; g.draw(st); st.done = true; st.step = g.steps.length; g.draw(st); g.doneMsg && g.doneMsg(st); }} catch (e) {{ out.push(id + ' draw ' + e.message); }} }}); }}
      return [...new Set(out)].slice(0, 6); }})()""")
    need(not bad, '4 lessons × 60 games: right game, numbers ≤ 20, answers among choices, every state draws' + ('' if not bad else ' — ' + ' | '.join(bad)))
    T = "document.querySelector('.ad1').__test"
    def go(lid, skip=0):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        n = pg.evaluate("gameSet(LESSONS.find(L => L.id === %d)).length" % lid) + skip
        for _ in range(n): pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(40)
        pg.wait_for_timeout(400)
    fits = "(() => { const b = document.querySelector('.qbody'); return b.scrollHeight <= b.clientHeight + 2 && b.scrollWidth <= b.clientWidth + 2; })()"
    for lid, kind in KIND.items():
        go(lid); need(pg.evaluate("!!document.querySelector('.ad1')"), f'lesson {lid}: extra game shown after the lesson game')
        need(pg.evaluate(fits), f'lesson {lid}: fits 1180×820')
        first = True
        for rr in range(pg.evaluate(T + ".R.length")):
            if pg.evaluate(T + ".g().steps.length") == 0:
                if first:
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); ids = pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)")
                    w = [i for i in ids if i != key][0]; tap(pg.locator(f'.ad1-scene [data-t="{w}"]').first)
                    pg.wait_for_timeout(400); first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().done"), f'lesson {lid}: wrong tap in picture → help, counted as a try')
                for _ in range(20):
                    if pg.evaluate(T + ".st().done"): break
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]').first); pg.wait_for_timeout(120)
                need(pg.evaluate(T + ".st().done"), f'lesson {lid} round {rr + 1}: tapping the right things finishes the round')
                pg.wait_for_timeout(2300); continue
            if lid == 253 and rr == 0:
                key = pg.evaluate(T + ".g().key()"); w = [i for i in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)") if i != key][0]
                tap(pg.locator(f'.ad1-scene [data-t="{w}"]').first); pg.wait_for_timeout(400); first = False
                need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().ready"), 'lesson 253: tapping a wrong cell → help (which side does not match), counted as a try')
            if lid == 252:
                sp = pg.evaluate(T + ".g().steps[" + T + ".st().step]")
                if sp.get('pick'):
                    i = sp['opts'].index(sp['ans']); s0 = pg.evaluate(T + ".st().step")
                    tap(pg.locator(f'.ad1-scene [data-t="a{i}"]').first); pg.wait_for_timeout(300)
                    need(pg.evaluate(T + ".st().step") == s0 + 1, f'lesson 252 round {rr + 1}: tapping the right animal in the queue answers the step')
            if not pg.evaluate(T + ".st().ready") and pg.evaluate("!!" + T + ".g().key"):
                for _ in range(40):
                    if pg.evaluate(T + ".st().ready"): break
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]').first); pg.wait_for_timeout(60)
            if not pg.evaluate(T + ".st().ready"):
                for _ in range(30):
                    if pg.evaluate(T + ".st().ready"): break
                    for t in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t).filter(t => t !== 'kd')"):
                        if pg.evaluate(T + ".st().ready"): break
                        loc = pg.locator(f'.ad1-scene [data-t="{t}"]')
                        if loc.count(): tap(loc.first); pg.wait_for_timeout(30)
                need(pg.evaluate(T + ".st().ready") and pg.locator('.pw1-o').count() >= 3, f'lesson {lid} round {rr + 1}: hands-on step done → choices')
            for _ in range(pg.evaluate(T + ".g().steps.length")):
                if pg.evaluate(T + ".st().done || " + T + ".st().step >= " + T + ".g().steps.length"): break
                ans = str(pg.evaluate(T + ".g().steps[" + T + ".st().step].ans"))
                if first:
                    w = [b.get_attribute('data-v') for b in pg.locator('.pw1-o').all() if b.get_attribute('data-v') != ans][0]
                    tap(pg.locator(f'.pw1-o[data-v="{w}"]')); pg.wait_for_timeout(350); first = False
                    need(pg.evaluate(T + ".st().help") and pg.locator('.pw1-o.bad').count() == 1, f'lesson {lid}: wrong answer → help shown, same step')
                tap(pg.locator(f'.pw1-o[data-v="{ans}"]')); pg.wait_for_timeout(150)
            pg.wait_for_timeout(2300)
        need(pg.locator('.sheet').count() == 1, f'lesson {lid}: all rounds → finished')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
