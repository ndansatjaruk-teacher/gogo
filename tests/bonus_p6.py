#!/usr/bin/env python3
"""ป.6 บทที่ 1 ด่านพิเศษ 7201–7214 (p6hb.js ประกาศด่าน · p6eb.js เกม c6x*) + บทที่ 2 ด่านพิเศษ 7301–7312 (p6fb.js · p6ey.js เกม c6y*) — v424
  python3 tests/bonus_p6.py [--touch] [--ch 1|2] [--only 7205]
  ตรวจ: ด่านพิเศษอยู่ต่อท้ายด่าน 701–714 บนแผนที่ · แต่ละด่านมี 3 ข้อ (ง่าย กลาง ยาก) ข้อละ 2 รอบ · ตัวเลขไม่เกิน 1,000
        คำตอบอยู่ในตัวเลือก (≥ 3 ตัวเลือกไม่ซ้ำ) · วาดได้ทุกสถานะ · เล่นจริงครบทุกด่าน: แตะผิด = ช่วย + นับผิด
        ตอบผิด = ช่วย ข้อเดิม · พอดีจอ 1180×820 ไม่ต้องเลื่อน
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); ap.add_argument('--only', type=int); ap.add_argument('--ch', type=int, default=0); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
KIND1 = {7201: 'c6xRain', 7202: 'c6xPop', 7203: 'c6xLock', 7204: 'c6xLadder', 7205: 'c6xVennB', 7206: 'c6xFix', 7207: 'c6xGear', 7208: 'c6xTower', 7209: 'c6xSnowL', 7210: 'c6xArea', 7211: 'c6xTile', 7212: 'c6xCal', 7213: 'c6xGate', 7214: 'c6xClimb'}
KIND2 = {7301: 'c6yMul', 7302: 'c6yTank', 7303: 'c6yBreak', 7304: 'c6yStone', 7305: 'c6yRaft', 7306: 'c6yCake', 7307: 'c6yBrk', 7308: 'c6yDetect', 7309: 'c6yRace', 7310: 'c6yBag', 7311: 'c6yPizza', 7312: 'c6yFill'}
KIND = {**(KIND1 if a.ch != 2 else {}), **(KIND2 if a.ch != 1 else {})}
if a.only: KIND = {a.only: {**KIND1, **KIND2}[a.only]}
ANY = (7203,)  # ประตูรหัส: ใส่ลูกปัดจำนวนเฉพาะตัวใดก่อนก็ได้
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    o1 = pg.evaluate("CITIES.find(c => c.id === 24).lessons.map(L => L.id)"); o2 = pg.evaluate("CITIES.find(c => c.id === 25).lessons.map(L => L.id)")
    need(all(o1.index(b) == o1.index(b - 6500) + 1 for b in range(7201, 7215)) and all(o2.index(b) == o2.index(b - 6570) + 1 for b in range(7301, 7313)), 'map: every bonus level sits right after its lesson (701 → 7201 … 731 → 7301 …)')
    need(pg.evaluate("[7201, 7214, 7301, 7312].every(id => { const L = LESSONS.find(x => x.id === id); return L && L.bonus && L.noTeach && kindLabel(L).startsWith('ด่านพิเศษ'); })"), 'bonus levels: no teaching, labelled ด่านพิเศษ')
    bad = pg.evaluate(f"""(() => {{ const out = [], K = {KIND};
      for (const id in K) for (let t = 0; t < 60; t++) {{ const LL = LESSONS.find(x => x.id === +id), qs = gameFull(LL);
        if (qs.length !== 3 || qs.some(q => q.__kind !== 'addPlay' || q.__ad.length !== 2)) out.push(id + ' items ' + qs.length);
        qs.forEach((q, qi) => q.__ad.forEach(r => {{ if (r.kind !== K[id] + qi) out.push(id + ' kind ' + r.kind);
          const g = AD1_GAMES[r.kind](r.a, r.b, undefined, r), st = {{ step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }}; g.init && g.init(st);
          const txt = g.steps.map(sp => [sp.ans, ...(sp.opts || [])].join(' ')).join(' ') + ' ' + g.ask(st);
          (txt.replace(/\\d+\\.\\d\\d น\\./g, '').replace(/(\\d),(?=\\d{{3}})/g, '$1').match(/\\d+(\\.\\d+)?/g) || []).map(Number).forEach(v => {{ if (v > 1000 || v % 1) out.push(id + ' number ' + v + ' in ' + txt.slice(0, 90)); }});
          g.steps.forEach(sp => {{ const o = sp.opts || []; if (!o.map(String).includes(String(sp.ans)) || new Set(o.map(String)).size < 3 || new Set(o.map(String)).size !== o.length) out.push(id + ' opts ' + o + ' / ' + sp.ans); }});
          try {{ g.draw(st); st.help = true; st.wrong = 1; g.draw(st); g.hint(st); if (!g.ready) {{ for (let k = 0; k < 40 && !st.ready; k++) {{ const w = g.tap(g.key(st), st); if (w) throw new Error('key tap bad: ' + JSON.stringify(w)); }} if (!st.ready) out.push(id + ' key never finishes'); }}
            g.draw(st); g.steps.forEach((_, k) => {{ st.step = k; g.ask(st); g.hint(st); g.draw(st); g.onStep && g.onStep(st); }}); st.done = true; st.step = g.steps.length; g.draw(st); g.ask(st); g.doneMsg(st); }} catch (e) {{ out.push(id + ' ' + r.kind + ' ' + e.message); }} }}));
      }}
      return [...new Set(out)].slice(0, 8); }})()""")
    need(not bad, f'{len(KIND)} bonus levels × 60 games: 3 levels × 2 rounds, numbers sane, answers among choices, key taps finish, every state draws' + ('' if not bad else ' — ' + ' | '.join(bad)))
    T = "document.querySelector('.ad1').__test"
    fits = "(() => { const b = document.querySelector('.qbody'); return b.scrollHeight <= b.clientHeight + 2 && b.scrollWidth <= b.clientWidth + 2; })()"
    for lid, kind in KIND.items():
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(500)
        need(pg.evaluate("!!document.querySelector('.ad1')"), f'{lid}: picture game opens straight away')
        for item in range(3):
            if not pg.evaluate("!!document.querySelector('.ad1')"): need(False, f'{lid}: item {item + 1} missing'); break
            need(pg.evaluate(fits), f'{lid} item {item + 1}: fits 1180×820')
            firstTap = firstAns = True
            for rr in range(pg.evaluate(T + ".R.length")):
                if not pg.evaluate(T + ".st().ready") and pg.evaluate("!!" + T + ".g().key"):
                    if firstTap and lid not in ANY:
                        key = pg.evaluate(T + ".g().key(" + T + ".st())")
                        for w in [i for i in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)") if i != key][:30]:
                            if not pg.locator(f'.ad1-scene [data-t="{w}"]').count(): continue
                            tap(pg.locator(f'.ad1-scene [data-t="{w}"]').first); pg.wait_for_timeout(200)
                            if pg.evaluate(T + ".st().wrong") or pg.evaluate(T + ".st().ready"): break
                        need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().done"), f'{lid} item {item + 1}: wrong tap in picture → help, counted as a try')
                    firstTap = False
                    for _ in range(60):
                        if pg.evaluate(T + ".st().ready"): break
                        key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]').first); pg.wait_for_timeout(90)
                    need(pg.evaluate(T + ".st().ready") and pg.locator('.pw1-o').count() >= 3, f'{lid} item {item + 1} round {rr + 1}: picture part done → choices')
                for _ in range(pg.evaluate(T + ".g().steps.length")):
                    if pg.evaluate(T + ".st().done || " + T + ".st().step >= " + T + ".g().steps.length"): break
                    ans = str(pg.evaluate(T + ".g().steps[" + T + ".st().step].ans"))
                    if firstAns:
                        w = [b.get_attribute('data-v') for b in pg.locator('.pw1-o').all() if b.get_attribute('data-v') != ans][0]
                        tap(pg.locator(f'.pw1-o[data-v="{w}"]')); pg.wait_for_timeout(300); firstAns = False
                        need(pg.evaluate(T + ".st().help") and pg.locator('.pw1-o.bad').count() == 1, f'{lid} item {item + 1}: wrong answer → help, same step')
                    tap(pg.locator(f'.pw1-o[data-v="{ans}"]')); pg.wait_for_timeout(150)
                need(pg.evaluate(T + ".st().done"), f'{lid} item {item + 1} round {rr + 1}: finished')
                pg.wait_for_timeout(2200)
            pg.wait_for_timeout(600)
            pg.evaluate("window.__dbg.advance()"); pg.wait_for_timeout(500)
            if item < 2: need(pg.evaluate("!!document.querySelector('.ad1') && " + T + ".now() === 0 && !" + T + ".st().done"), f'{lid}: level {item + 2} starts fresh')
        pg.wait_for_timeout(800)
        need(pg.locator('.screen.result').count() == 1, f'{lid}: all 3 levels → result screen')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
