#!/usr/bin/env python3
"""ป.1 บทที่ 4 จำนวน 11–20 แบบฝึกหัดเสริม (src/grades/p1/p1tx.js บนโครง Q.addPlay + Q.cakeWrite) — v357
  python3 tests/numbers_p1.py [--touch]
  ตรวจ: เกมถูกชนิด ตัวเลขอยู่ใน 11–20 · คำตอบอยู่ในตัวเลือก · ทุกสถานะวาดได้ · พอดีจอ 1180×820
        เล่นจริง: แตะของในภาพจนพร้อม (ไข่ ลานจอด ดินสอ) · เกมแตะตอบในภาพ (บ้าน โบกี้) แตะผิด = ช่วย + นับผิด · ตอบผิดแล้วมีตัวช่วย · เล่นครบทุกข้อ
        เค้กวันเกิด: เขียนถูก (จำลอง) → ข้อถัดไป · ส่งคำตอบผิด = นับผิด
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
KIND = {201: 'c4Hen', 202: 'c4Park', 203: 'c4Mail', 204: 'c4Pencil', 205: 'c4Race', 206: 'c4Croc', 207: 'c4Train', 208: 'c4Coral'}
TAPWIN = {'c4Mail', 'c4Train'}
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    bad = pg.evaluate(f"""(() => {{ const out = [], K = {KIND};
      for (const id in K) for (let t = 0; t < 60; t++) {{ const qs = gameFull(LESSONS.find(x => x.id === +id)), q = qs.find(q => q.__kind === 'addPlay' && q.__ad[0].kind.startsWith('c4')); if (!q) {{ out.push(id + ' no addPlay'); break; }}
        if (+id === 203 && !qs.some(q => q.__kind === 'cakeWrite')) out.push('203 no cake');
        q.__ad.forEach(r => {{ if (r.kind !== K[id]) out.push(id + ' ' + r.kind);
          const g = AD1_GAMES[r.kind](r.a, r.b, undefined, r), st = {{ step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }}; g.init && g.init(st);
          const nums = r.kind === 'c4Train' ? [] : r.kind === 'c4Coral' ? [r.a] : [r.a, r.b].filter(v => v); if (nums.some(v => v < 11 || v > 20)) out.push(id + ' nums ' + JSON.stringify(r));
          if (r.kind === 'c4Coral' && (r.b < 1 || r.b > 10 || r.a - r.b < 1 || r.a - r.b > 10)) out.push(id + ' parts ' + JSON.stringify(r));
          g.steps.forEach(sp => {{ const o = sp.opts || ad1Opts(sp.ans); if (!o.map(String).includes(String(sp.ans)) || new Set(o.map(String)).size < 3) out.push(id + ' opts ' + o + ' / ' + sp.ans);
            o.forEach(v => {{ if (typeof v === 'number' && (v < 0 || v > 20)) out.push(id + ' opt out of range ' + v); }}); }});
          if (TAP.has(r.kind) !== !g.steps.length) out.push(id + ' tap/steps mismatch');
          try {{ g.draw(st); st.help = true; st.wrong = 2; g.draw(st); typeof g.hint === 'function' ? g.hint(st) : g.hint; g.solve && g.solve(st); st.ready = true; g.draw(st); st.done = true; st.step = g.steps.length; g.draw(st); g.doneMsg && g.doneMsg(st); }} catch (e) {{ out.push(id + ' draw ' + e.message); }} }}); }}
      return [...new Set(out)].slice(0, 6); }})()""".replace('TAP.has', "new Set(['c4Mail','c4Train']).has"))
    need(not bad, '8 lessons × 60 games: right game, numbers 11–20, answers among choices, every state draws' + ('' if not bad else ' — ' + ' | '.join(bad)))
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
            if kind in TAPWIN:
                if first:
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); ids = pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)")
                    w = [i for i in ids if i != key][0]; tap(pg.locator(f'.ad1-scene [data-t="{w}"]').first); pg.wait_for_timeout(400); first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().done"), f'lesson {lid}: wrong tap in picture → help, counted as a try')
                for _ in range(8):
                    if pg.evaluate(T + ".st().done"): break
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]').first); pg.wait_for_timeout(120)
                need(pg.evaluate(T + ".st().done"), f'lesson {lid} round {rr + 1}: tapping the right things finishes the round')
                pg.wait_for_timeout(2300); continue
            if not pg.evaluate(T + ".st().ready"):
                for _ in range(4):
                    if pg.evaluate(T + ".st().ready"): break
                    for t in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)"):
                        if pg.evaluate(T + ".st().ready"): break
                        tap(pg.locator(f'.ad1-scene [data-t="{t}"]').first); pg.wait_for_timeout(30)
                need(pg.evaluate(T + ".st().ready") and pg.locator('.pw1-o').count() >= 3, f'lesson {lid} round {rr + 1}: hands-on step done → choices')
            for _ in range(pg.evaluate(T + ".g().steps.length")):
                ans = str(pg.evaluate(T + ".g().steps[" + T + ".st().step].ans"))
                if first:
                    w = [b.get_attribute('data-v') for b in pg.locator('.pw1-o').all() if b.get_attribute('data-v') != ans][0]
                    tap(pg.locator(f'.pw1-o[data-v="{w}"]')); pg.wait_for_timeout(350); first = False
                    need(pg.evaluate(T + ".st().help") and pg.locator('.pw1-o.bad').count() == 1, f'lesson {lid}: wrong answer → help shown, same step')
                tap(pg.locator(f'.pw1-o[data-v="{ans}"]')); pg.wait_for_timeout(150)
            pg.wait_for_timeout(2300)
        if lid != 203: need(pg.locator('.sheet').count() == 1, f'lesson {lid}: all rounds → finished')
    # 203 ต่อ: เค้กวันเกิด
    go(203, 1); C = "document.querySelector('.tx1-cake').__test"
    need(pg.evaluate("!!document.querySelector('.tx1-cake')"), 'lesson 203: cake writing comes after the mail game'); need(pg.evaluate(fits), 'lesson 203 cake: fits 1180×820')
    R = pg.evaluate(C + ".R"); need(all(11 <= r['n'] <= 20 and r['ask'] != r['from'] for r in R), 'cake: ages 11–20, asked form differs from shown form')
    box = pg.locator('.tx1-cake canvas').bounding_box(); pg.mouse.move(box['x'] + 40, box['y'] + 40); pg.mouse.down(); pg.mouse.move(box['x'] + 90, box['y'] + 60, steps=6); pg.mouse.up()
    pg.locator('.tx1-cake .btn.primary').click(force=True); pg.wait_for_timeout(600)
    need(pg.locator('.cw1-msg').inner_text().startswith(('ยังไม่', 'อ่านได้')), 'cake: scribble + send → "try again" (counted as a try)')
    for _ in R: pg.evaluate(C + ".win()"); pg.wait_for_timeout(1700)
    need(pg.locator('.sheet').count() == 1, 'cake: all rounds written → lesson finished')
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
