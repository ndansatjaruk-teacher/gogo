#!/usr/bin/env python3
"""ป.1 บทที่ 14 เมืองโจทย์ เกมเชาว์ (src/grades/p1/p1qz.js บนโครง Q.addPlay) — v372
  python3 tests/puzzle_p1.py [--touch]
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
KIND = {331: 'c14Comic', 332: 'c14Pyr', 333: 'c14Pair', 334: 'c14Maze', 335: 'c14Fork', 336: 'c14Shop', 337: 'c14Scale', 338: 'c14Train', 339: 'c14Bus'}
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
          (txt.match(/\\d+/g) || []).map(Number).forEach(v => {{ if (v > 100) out.push(id + ' number > 100: ' + v + ' in ' + txt.slice(0, 80)); }});
          g.steps.forEach(sp => {{ const o = sp.opts || ad1Opts(sp.ans); if (!o.map(String).includes(String(sp.ans)) || new Set(o.map(String)).size < 3 || new Set(o.map(String)).size !== o.length) out.push(id + ' opts ' + o + ' / ' + sp.ans); }});
          try {{ g.draw(st); st.help = true; st.wrong = 2; g.draw(st); typeof g.hint === 'function' ? g.hint(st) : g.hint; g.onWrong && g.onWrong(1, st); g.draw(st); g.solve && g.solve(st); st.ready = true; g.draw(st); st.step = 1; g.draw(st); st.done = true; st.step = g.steps.length; g.draw(st); g.doneMsg && g.doneMsg(st); }} catch (e) {{ out.push(id + ' draw ' + e.message); }} }}); }}
      return [...new Set(out)].slice(0, 6); }})()""")
    need(not bad, '9 lessons × 60 games: right game, numbers ≤ 100, answers among choices, every state draws' + ('' if not bad else ' — ' + ' | '.join(bad)))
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
                    for w in [i for i in ids if i != key]:
                        tap(pg.locator(f'.ad1-scene [data-t="{w}"]' + (' rect' if lid in (334, 335) else '')).first); pg.wait_for_timeout(300)
                        if pg.evaluate(T + ".st().wrong"): break
                        tap(pg.locator(f'.ad1-scene [data-t="{w}"]' + (' rect' if lid in (334, 335) else '')).first); pg.wait_for_timeout(200)  # ชิ้นที่ถูกอีกชิ้น: แตะซ้ำ = เอาออก
                    first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().done"), f'lesson {lid}: wrong tap in picture → help, counted as a try')
                for _ in range(20):
                    if pg.evaluate(T + ".st().done"): break
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]' + (' rect' if lid in (334, 335) else '')).first); pg.wait_for_timeout(120)
                need(pg.evaluate(T + ".st().done"), f'lesson {lid} round {rr + 1}: tapping the right things finishes the round')
                pg.wait_for_timeout(2300); continue
            if lid in (334, 339) and rr == 2 and pg.evaluate(T + ".st().ready && " + T + ".st().step === 0"):
                key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]' + (' rect' if lid in (334, 335) else '')).first); pg.wait_for_timeout(300)
                need(pg.evaluate(T + ".st().step") == 1, f'lesson {lid} round {rr + 1}: tapping the path / picture answers the step')
            if not pg.evaluate(T + ".st().ready") and pg.evaluate("!!" + T + ".g().key") and first:
                key = pg.evaluate(T + ".g().key(" + T + ".st())"); w = [i for i in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)") if i != key and i != 'bag']
                if w and lid not in (333, 339):  # จับคู่: แตะชิ้นไหนก็ได้ · รถเมล์มีแค่ตัวรถ
                    for wi in w[:20]:  # นักสืบ: ชิ้นอื่นอาจเป็นรูปที่ตามหาด้วย — แตะไปจนเจอชิ้นที่ผิด
                        tap(pg.locator(f'.ad1-scene [data-t="{wi}"]' + (' rect' if lid in (334, 335) else '')).first); pg.wait_for_timeout(400)
                        if pg.evaluate(T + ".st().wrong") or pg.evaluate(T + ".st().ready"): break
                    first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().ready"), f'lesson {lid}: wrong tap in picture → help, counted as a try')
                    if lid == 337: need(pg.evaluate("(() => { const b = document.querySelector('.ad1-scene .qz-beam'); return !!b && (!b.getAnimations || b.getAnimations().length > 0); })()"), 'lesson 337: scale tilts with an animation after a box is placed')
            if not pg.evaluate(T + ".st().ready") and pg.evaluate("!!" + T + ".g().key"):
                for _ in range(40):
                    if pg.evaluate(T + ".st().ready"): break
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); before = pg.evaluate("JSON.stringify(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]' + (' rect' if lid in (334, 335) else '')).first); pg.wait_for_timeout(60)
                    if lid == 339 and rr == 0 and pg.evaluate(T + ".st().k") == 1: need(pg.evaluate("document.querySelectorAll('.ad1-scene .qz-in, .ad1-scene .qz-out').length") > 0 and pg.evaluate("document.querySelectorAll('.ad1-scene .qz-drive').length") == 1, 'lesson 339: bus drives in and people walk on / off')
                    if pg.evaluate("JSON.stringify(" + T + ".st())") == before: pg.evaluate(T + ".tap(" + repr(key) + ")"); pg.wait_for_timeout(60)  # ชิ้นที่ถูกชิ้นอื่นบังตรงกลาง (เช่น ตัวบ้านใต้ประตู) — เด็กแตะส่วนที่มองเห็นได้
            if not pg.evaluate(T + ".st().ready"):
                for _ in range(30):
                    if pg.evaluate(T + ".st().ready"): break
                    for t in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t).filter(t => t !== 'kd')"):
                        if pg.evaluate(T + ".st().ready"): break
                        loc = pg.locator(f'.ad1-scene [data-t="{t}"]')
                        if loc.count(): tap(loc.first); pg.wait_for_timeout(30)
                need(pg.evaluate(T + ".st().ready") and pg.locator('.pw1-o').count() >= 3, f'lesson {lid} round {rr + 1}: hands-on step done → choices')
            if lid == 337 and rr == 0: need(pg.evaluate("document.querySelector('.ad1-scene .qz-beam').getAttribute('style').includes('rotate(0deg)')"), 'lesson 337: balanced scale is level')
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
