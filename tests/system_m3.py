"""ม.3 บทที่ 7 ระบบสมการเชิงเส้นสองตัวแปร (src/grades/m3/m3sy.js เกม/กราฟ/บอส · m3syd.js หน้าสอน, v371): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) · ลงมือเอง: แตะค่า x วางจุด (ตาราง → เส้นตรง) · ลากจุด P ดูว่าจริงในสมการใด · ลากเส้นที่สอง ตัด/ขนาน/ทับ
ตาชั่งสมการ บวก/ลบให้ y หายไป (เลือกผิดไม่ถูกนับ) · เลือกขั้นตอนทีละขั้น (แทนค่า กำจัด ตั้งสมการจากโจทย์) — ภารกิจต้องครบก่อนปลดล็อก
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · บอส 20 ข้อ
    python3 tests/system_m3.py [--touch]
"""
import os, sys, math, pathlib
from playwright.sync_api import sync_playwright
TOUCH = '--touch' in sys.argv
def run():
  with sync_playwright() as p:
    br = p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {})); ctx = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=TOUCH); pg = ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
    pg.goto((pathlib.Path(__file__).resolve().parent.parent / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(800); pg.evaluate("SET.mute = true; window.say = () => {}; window.__D1B_FAST = .1; 0")
    locked = lambda: pg.evaluate("!!document.querySelector('.btn.primary.waiting')")
    def open_(lid, k):
        li = pg.evaluate(f"LESSONS.findIndex(L=>L.id==={lid})")
        if isinstance(k, str): k = pg.evaluate(f"LESSONS[{li}].teach.findIndex(s => (s.t || '').includes('ลงมือเอง') && (s.t || '').replace(/<[^>]+>/g, '').includes({k!r}))")
        if k < 0: raise Exception('page not found')
        pg.evaluate(f"startTeach({li},{k})"); pg.wait_for_timeout(600)
    def scr(x, y, sel):
        return pg.evaluate(f"(() => {{ const s = document.querySelector('{sel}'), m = s.getScreenCTM(), q = s.createSVGPoint(); q.x = {x}; q.y = {y}; const r = q.matrixTransform(m); return [r.x, r.y]; }})()")
    def drag(a, b, sel='#stage .tg-board svg', path=None):
        pts = path or [(a[0] + (b[0] - a[0]) * i / 8, a[1] + (b[1] - a[1]) * i / 8) for i in range(9)]
        P = [scr(x, y, sel) for x, y in pts]
        if TOUCH:
            cdp = ctx.new_cdp_session(pg)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': P[0][0], 'y': P[0][1]}]})
            for x, y in P[1:]: cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x, 'y': y}]}); pg.wait_for_timeout(30)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        else:
            pg.mouse.move(*P[0]); pg.mouse.down()
            for x, y in P[1:]: pg.mouse.move(x, y); pg.wait_for_timeout(30)
            pg.mouse.up()
        pg.wait_for_timeout(450)
    def tap(sel, i=0):
        el = pg.locator(f'#stage {sel}').nth(i)
        if TOUCH: el.tap()
        else: el.click()
        pg.wait_for_timeout(220)
    def act(txt, wait=2150):
        el = pg.locator('#stage .pcs-side .pcs-act', has_text=txt).first
        if TOUCH: el.tap()
        else: el.click()
        pg.wait_for_timeout(wait)
    res = {}
    def check(name, lid, k, fn):
        try: open_(lid, k); l0 = locked(); fn()
        except Exception as e: res[name] = 'ERR ' + str(e)[:90]; return
        pg.wait_for_timeout(400); res[name] = ('ok' if (l0 and not locked()) else f'ERR start_locked={l0} end_locked={locked()}')
    pages = lambda lid, word: pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return L.teach.map((s, i) => (s.t || '').replace(/<[^>]+>/g, '').startsWith('{word}') ? i : -1).filter(i => i >= 0); }})()")
    def see():
        nb = pg.evaluate("document.querySelectorAll('#stage .d1b-dots i').length")
        if nb < 2: raise Exception('board has fewer than 2 steps')
        for j in range(nb * 2 + 2):
            if not pg.evaluate("!!document.querySelector('#stage .d1b.ia')"): break
            if j % 2 and TOUCH: pg.locator('#stage .d1b-bd').tap()
            elif j % 2: pg.evaluate("document.querySelector('#stage .d1b-bd').dispatchEvent(new MouseEvent('click', { bubbles: true }))")
            else: pg.keyboard.press('Space')
            pg.wait_for_timeout(160)
        pg.wait_for_timeout(500)
        if pg.evaluate("document.querySelectorAll('#stage .d1b-dots i.on').length") != nb: raise Exception('not every step was shown')
    def show():
        for _ in range(40):
            if not pg.evaluate("!!document.querySelector('#stage .r4d-nx')"): break
            pg.evaluate("(() => { const b = document.querySelector('#stage .r4d-nx'); if (b) b.click(); })()"); pg.wait_for_timeout(600)
        if pg.evaluate("!!document.querySelector('#stage .r4d-nx')"): raise Exception('steps not finished')
    def chips():
        tap('.h6d-chips .h6-chip', 0); tap('.h6d-chips .h6-chip', 1)
        if not locked(): raise Exception('unlocked too early')
        tap('.h6d-chips .h6-chip', 2)
    for lid in range(3701, 3717):
        n = lid - 3700
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, s.filter(q => !qIsMatch(q)).every((q, i, t) => !i || qDiff(t[i - 1]) <= qDiff(q)) /* v458: จับคู่อยู่ท้ายเสมอ (matchLast) */]; }}); }})()")
        m = min(x[0] for x in g); res[f'game{n}'] = ('ok ' if m >= 10 and all(x[1] for x in g) else 'ERR ') + str(m)
    U = 266 / 11
    at = lambda x, y: (22 + (x + 4) * U, 288 - (y + 4) * U)
    mv = lambda a, b: drag(at(*a), at(*b))
    def need_locked():
        if not locked(): raise Exception('unlocked too early')
    btn = lambda i: tap('.pcs-side .cy-tab', i)
    def table3():
        for i in (4, 5, 6): btn(i)
        need_locked(); btn(7); btn(8); need_locked(); btn(1)
        for i in (4, 5, 6): btn(i)
    def check5(): mv((0, 1), (1, 4)); mv((1, 4), (4, 3)); need_locked(); mv((4, 3), (3, 2))
    def lines6(): mv((4, 6), (2, 3)); mv((2, 3), (3, 1)); need_locked(); mv((0, -2), (0, 1)); mv((3, 1), (3, 4))
    def elim11():
        act('ลบสมการ', 300)
        if pg.evaluate("document.querySelector('#stage .tg-mis .ok')"): raise Exception('wrong operation counted')
        act('บวกสมการ', 300); act('ระบบถัดไป', 300); act('ลบสมการ', 300); act('ระบบถัดไป', 300); act('บวกสมการ', 300); act('ระบบถัดไป', 300); need_locked(); act('ลบสมการ', 300)
    def steps():
        for t in range(3):
            if not pg.evaluate("!!document.querySelector('#stage .lsyd-st .cgd-r')"): break
            for _ in range(12):
                nc = pg.evaluate("document.querySelectorAll('#stage .lsyd-st .cgd-r').length")
                if not nc: break
                n0 = pg.evaluate("document.querySelectorAll('#stage .lsyd-ol li').length"); adv = False
                for i in range(nc):
                    tap('.lsyd-st .cgd-r', i)
                    if pg.evaluate("document.querySelectorAll('#stage .lsyd-ol li').length") > n0 or not pg.evaluate("document.querySelectorAll('#stage .lsyd-st .cgd-r').length"): adv = True; break
                if not adv: raise Exception('no chip advanced the step')
            pg.wait_for_timeout(2200)
    for lid, word, fn in ((3703, 'วางจุดจากตาราง', table3), (3705, 'ลากจุด P', check5), (3707, 'ลากจุด P', check5), (3706, 'ลากเส้นที่สอง', lines6), (3711, 'ตาชั่งสมการ', elim11),
                          (3709, 'เลือกขั้นตอนวิธีแทนค่า', steps), (3712, 'เลือกขั้นตอนวิธีกำจัด', steps), (3715, 'ตั้งสมการทีละขั้น', steps)):
        check(f'lab{lid - 3700}', lid, word, fn)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 3701; id <= 3716; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); let ok = null; const ctx = { check: v => { ok = v; } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    nb = pg.evaluate("LESSONS.find(L => L.id === 3717).exam.length"); res['boss'] = ('ok ' if nb >= 20 else 'ERR ') + str(nb)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
