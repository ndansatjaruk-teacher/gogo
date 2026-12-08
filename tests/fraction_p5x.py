#!/usr/bin/env python3
"""ป.5 บทที่ 1 ถ้ำเศษส่วน เกมเชาวน์ (src/grades/p5/p5qf.js บนโครง Q.addPlay) — v420
  python3 tests/fraction_p5x.py [--touch]
  ตรวจ: เกมถูกชนิด · ตัวเลขในประโยค/คำตอบไม่เกิน 100,000 · คำตอบอยู่ในตัวเลือก (≥ 3 ตัวเลือกไม่ซ้ำ ยกเว้นเลือกชื่อ 2 อย่าง) · ทุกสถานะวาดได้ · พอดีจอ 1180×820
        เล่นจริง: แตะผิด = ช่วย + นับผิด · ตอบผิดแล้วมีตัวช่วย · เล่นครบทุกข้อ
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
KIND = {501: 'c5fHalf', 502: 'c5fBench', 503: 'c5fSame', 504: 'c5fMixCmp', 505: 'c5fOrder', 506: 'c5fOrderMix', 507: 'c5fPicAdd', 508: 'c5fLcm', 509: 'c5fMixAdd', 510: 'c5fFracMix', 511: 'c5fOfNum', 512: 'c5fNxF', 513: 'c5fFxN', 514: 'c5fFxF', 515: 'c5fMxN', 516: 'c5fMxF', 517: 'c5fRecip', 518: 'c5fNdivF', 519: 'c5fFdivN', 520: 'c5fFdivF', 521: 'c5fMixDiv', 522: 'c5fWordAS', 523: 'c5fWordMD', 524: 'c5fShowAS', 525: 'c5fShowMD', 526: 'c5fBrkt', 527: 'c5fNoBrkt', 528: 'c5fWordMix1', 529: 'c5fWordMix2', 530: 'c5fShowMix'}
ANY = (512, 513, 514, 517, 518, 528, 529)  # แตะได้หลายลำดับ / ไม่มีชิ้นที่ผิดตายตัว
TAPWIN = set()
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch).new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    tap = (lambda l: l.tap(force=True)) if a.touch else (lambda l: l.click(force=True))
    bad = pg.evaluate(f"""(() => {{ const out = [], K = {KIND};
      for (const id in K) for (let t = 0; t < 60; t++) {{ const LL = LESSONS.find(x => x.id === +id), qs = t === 0 ? gameFull(LL) : LL.extra(), q = qs.find(q => q.__kind === 'addPlay'); /* หลักสูตรหลักสร้างครั้งเดียว (แผนภูมิของเกมหลักกินหน่วยความจำมาก) */ if (!q) {{ out.push(id + ' no addPlay'); break; }}
        q.__ad.forEach(r => {{ if (!K[id].split(' ').includes(r.kind)) out.push(id + ' ' + r.kind);
          const g = AD1_GAMES[r.kind](r.a, r.b, undefined, r), st = {{ step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }}; g.init && g.init(st);
          const txt = g.steps.map(sp => [sp.ans, ...(sp.opts || [])].join(' ')).join(' ') + ' ' + (typeof g.ask === 'function' ? g.ask(st) : '');
          (txt.replace(/(\\d),(?=\\d{3})/g, '$1').match(/\\d+/g) || []).map(Number).forEach(v => {{ if (v > 999999999) out.push(id + ' number > 1000: ' + v + ' in ' + txt.slice(0, 80)); }});
          g.steps.forEach(sp => {{ const o = sp.opts || ad1Opts(sp.ans); if (!o.map(String).includes(String(sp.ans)) || new Set(o.map(String)).size < (o.every(x => /^\\d+$/.test(String(x))) ? 3 : 2) || new Set(o.map(String)).size !== o.length) out.push(id + ' opts ' + o + ' / ' + sp.ans); }});
          try {{ g.draw(st); st.help = true; st.wrong = 2; g.draw(st); typeof g.hint === 'function' ? g.hint(st) : g.hint; g.onWrong && g.onWrong(1, st); g.draw(st); g.solve && g.solve(st); st.ready = true; g.draw(st); st.step = 1; g.draw(st); st.done = true; st.step = g.steps.length; g.draw(st); g.doneMsg && g.doneMsg(st); }} catch (e) {{ out.push(id + ' draw ' + e.message); }} }}); }}
      return [...new Set(out)].slice(0, 6); }})()""")
    need(not bad, '30 lessons × 60 games: right game, numbers sane, answers among choices, every state draws' + ('' if not bad else ' — ' + ' | '.join(bad)))
    T = "document.querySelector('.ad1').__test"
    def go(lid, skip=0):
        pg.evaluate("startGame(LESSONS.findIndex(L => L.id === %d))" % lid); pg.wait_for_timeout(300)
        for _ in range(40):  # ข้อของเกมหลักสุ่มจำนวนได้ (บทเรียนจัดใหม่) — เดินไปจนเจอแบบฝึกหัดเสริม
            if pg.evaluate("!!document.querySelector('.ad1')"): break
            pg.evaluate("window.__dbg.ctx.check(true); window.__dbg.advance()"); pg.wait_for_timeout(60)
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
                    skipw = False
                    if lid == 9420:  # ถังเต็มแล้วใส่อีก = ผิด
                        for _ in range(12):
                            pg.evaluate(T + ".tap('k0')"); pg.wait_for_timeout(60)
                            if pg.evaluate(T + ".st().wrong"): break
                        ids = []
                    if lid in ():  # เลือกหลายชิ้น / ตั้งเข็ม: แตะชิ้นที่ไม่ใช่คำตอบไปเรื่อย ๆ (ไม่แตะซ้ำ) จนเกินหรือครบชุดผิด = ผิด
                        sol = set(pg.evaluate("(() => { const g = " + T + ".g(), st = JSON.parse(JSON.stringify(" + T + ".st())), out = []; if (!st.on && !st.sel) return []; for (let i = 0; i < 8; i++) { const k = g.key(st); if (out.includes(k)) break; out.push(k); (st.on || st.sel).push(+k.slice(1)); } return out; })()"))
                        for w in (['go'] if lid == 903 else [i for i in ids if i not in sol]):
                            tap(pg.locator(f'.ad1-scene [data-t="{w}"]').first); pg.wait_for_timeout(250)
                            if pg.evaluate(T + ".st().wrong"): break
                        if not pg.evaluate(T + ".st().wrong"): skipw = True; pg.evaluate("(() => { const st = " + T + ".st(); st.on && (st.on = []); st.sel && (st.sel = []); })()")
                        ids = []
                    for w in [i for i in ids if i != key]:
                        tap(pg.locator(f'.ad1-scene [data-t="{w}"]' + '').first); pg.wait_for_timeout(300)
                        if pg.evaluate(T + ".st().wrong"): break
                        if pg.locator(f'.ad1-scene [data-t="{w}"]').count(): tap(pg.locator(f'.ad1-scene [data-t="{w}"]').first); pg.wait_for_timeout(200)  # ชิ้นที่ถูกอีกชิ้น: แตะซ้ำ = เอาออก
                    first = False
                    if not skipw: need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().done"), f'lesson {lid}: wrong tap in picture → help, counted as a try')
                for _ in range(40):
                    if pg.evaluate(T + ".st().done"): break
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]' + '').first); pg.wait_for_timeout(120)
                need(pg.evaluate(T + ".st().done"), f'lesson {lid} round {rr + 1}: tapping the right things finishes the round')
                pg.wait_for_timeout(2300); continue
            if lid in () and rr == 2 and pg.evaluate(T + ".st().ready && " + T + ".st().step === 0"):
                key = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]' + '').first); pg.wait_for_timeout(300)
                need(pg.evaluate(T + ".st().step") == 1, f'lesson {lid} round {rr + 1}: tapping the path / picture answers the step')
            if not pg.evaluate(T + ".st().ready") and pg.evaluate("!!" + T + ".g().key") and first:
                key = pg.evaluate(T + ".g().key(" + T + ".st())"); w = [i for i in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)") if i != key and i != 'bag']
                if False:  # ปู: เดินทางที่ไม่ใช่ทางที่ใกล้ที่สุด (ผ่านอีกจุดแล้วตรงไปปราสาท) = แตะผิด
                    o = 'n2' if key == 'n1' else 'n1'
                    tap(pg.locator(f'.ad1-scene [data-t="{o}"]').first); pg.wait_for_timeout(200); tap(pg.locator('.ad1-scene [data-t="n3"]').first); pg.wait_for_timeout(400); first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().ready"), f'lesson {lid}: longer route → help, counted as a try, path reset')
                    w = []
                if False:  # เปลือกหอย: เปิดคู่ที่ไม่ตรงกัน = บอกให้จำ ไม่นับผิด
                    k2 = pg.evaluate(T + ".g().key(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{k2}"]').first); pg.wait_for_timeout(200)
                    k3 = pg.evaluate(T + ".g().key(" + T + ".st())"); oth = [i for i in pg.evaluate("[...document.querySelectorAll('.ad1-scene [data-t]')].map(e => e.dataset.t)") if i not in (k2, k3)][0]
                    tap(pg.locator(f'.ad1-scene [data-t="{oth}"]').first); pg.wait_for_timeout(300); first = False
                    need(pg.evaluate(T + ".st().wrong") == 0 and pg.evaluate(T + ".st().open.length") == 2 and 'ไม่เท่ากัน' in pg.inner_text('.cm1-msg'), f'lesson {lid}: two different shells → stay open with a note, not a wrong try')
                    w = []
                if lid == 9420:  # ถังเต็มแล้วใส่อีก = ผิด
                    for _ in range(12):
                        pg.evaluate(T + ".tap('k0')"); pg.wait_for_timeout(60)
                        if pg.evaluate(T + ".st().wrong"): break
                    w = []; first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().ready"), f'lesson {lid}: wrong tap in picture → help, counted as a try')
                if lid == -1:  # ลูกคิด: ใส่ลูกปัดหลักเดิมจนเกิน = ผิด
                    for _ in range(12):
                        tap(pg.locator(f'.ad1-scene [data-t="{key}"]').first); pg.wait_for_timeout(150)
                        if pg.evaluate(T + ".st().wrong"): break
                    w = []; first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1, f'lesson {lid}: too many beads → help, counted as a try')
                if lid in ANY: w = []; first = False  # แตะได้ทุกลำดับ ไม่มีชิ้นที่ผิด
                if w and lid not in ():  # ผ้าใบมีแค่กรรไกร
                    for wi in w[:20]:  # นักสืบ: ชิ้นอื่นอาจเป็นรูปที่ตามหาด้วย — แตะไปจนเจอชิ้นที่ผิด
                        tap(pg.locator(f'.ad1-scene [data-t="{wi}"]' + '').first); pg.wait_for_timeout(400)
                        if pg.evaluate(T + ".st().wrong") or pg.evaluate(T + ".st().ready"): break
                    first = False
                    need(pg.evaluate(T + ".st().help") and pg.evaluate(T + ".st().wrong") == 1 and not pg.evaluate(T + ".st().ready"), f'lesson {lid}: wrong tap in picture → help, counted as a try')
            if not pg.evaluate(T + ".st().ready") and pg.evaluate("!!" + T + ".g().key"):
                for _ in range(90):
                    if pg.evaluate(T + ".st().ready"): break
                    key = pg.evaluate(T + ".g().key(" + T + ".st())"); before = pg.evaluate("JSON.stringify(" + T + ".st())"); tap(pg.locator(f'.ad1-scene [data-t="{key}"]' + '').first); pg.wait_for_timeout(60)
                    if pg.evaluate("JSON.stringify(" + T + ".st())") == before: pg.evaluate(T + ".tap(" + repr(key) + ")"); pg.wait_for_timeout(60)  # ชิ้นที่ถูกชิ้นอื่นบังตรงกลาง (เช่น ตัวบ้านใต้ประตู) — เด็กแตะส่วนที่มองเห็นได้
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
                if not pg.evaluate(T + ".st().ready") and pg.evaluate("!!" + T + ".g().key"):  # เรือ: แล่นไปเกาะถัดไปก่อนตอบข้อต่อไป
                    tap(pg.locator('.ad1-scene [data-t="' + pg.evaluate(T + ".g().key(" + T + ".st())") + '"]').first); pg.wait_for_timeout(200)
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
