"""ม.2 บทที่ 9 เส้นขนาน (src/grades/m2/m2k.js เกม/บอส · m2kd.js หน้าสอน, v339): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: แตะมุมตามตำแหน่ง/คู่มุม หมุนเส้นตัด
เอียงเส้น m (บทกลับ) วัดระยะห่าง ลากจุด E + เส้นช่วย ลากจุดยอดสามเหลี่ยม เติมเหตุผลการพิสูจน์ แตะจัดประเภท ชิป
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · ตัวเลือกไม่ซ้ำ มีอย่างน้อย 3 ตัวเลือก · ตารางคู่มุมถูกต้อง
    python3 tests/parallel_m2.py [--touch]
"""
import os, sys, pathlib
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
    def drag(a, b, sel='#stage .tg-board svg'):
        x0, y0 = scr(*a, sel); x1, y1 = scr(*b, sel)
        if TOUCH:  # touch drag via CDP
            cdp = ctx.new_cdp_session(pg)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x0, 'y': y0}]})
            for i in range(1, 9): cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x0 + (x1 - x0) * i / 8, 'y': y0 + (y1 - y0) * i / 8}]}); pg.wait_for_timeout(20)
            cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})
        else:
            pg.mouse.move(x0, y0); pg.mouse.down()
            for i in range(1, 9): pg.mouse.move(x0 + (x1 - x0) * i / 8, y0 + (y1 - y0) * i / 8); pg.wait_for_timeout(20)
            pg.mouse.up()
        pg.wait_for_timeout(450)
    def tapc(sel):  # tap the middle of an svg piece (a thin side) at its own spot on screen
        x, y = pg.evaluate(f"(() => {{ const e = document.querySelector('#stage {sel}'), b = e.getBBox(), s = e.ownerSVGElement, m = s.getScreenCTM(), q = s.createSVGPoint(); q.x = b.x + b.width / 2; q.y = b.y + b.height / 2; const r = q.matrixTransform(m); return [r.x, r.y]; }})()")
        if TOUCH: pg.touchscreen.tap(x, y)
        else: pg.mouse.click(x, y)
        pg.wait_for_timeout(200)
    def tap(sel, i=0):
        el = pg.locator(f'#stage {sel}').nth(i)
        if TOUCH: el.tap()
        else: el.click()
        pg.wait_for_timeout(200)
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
    for lid in range(8901, 8917):
        n = lid - 8900
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, s.filter(q => !qIsMatch(q)).every((q, i, t) => !i || qDiff(t[i - 1]) <= qDiff(q)) /* v458: จับคู่อยู่ท้ายเสมอ (matchLast) */]; }}); }})()")
        m = min(x[0] for x in g); res[f'game{n}'] = ('ok ' if m >= 10 and all(x[1] for x in g) else 'ERR ') + str(m)
    def pick():
        n = pg.evaluate("document.querySelectorAll('#stage .pg-card').length")
        for i in range(n):
            pg.evaluate("(() => { const b = document.querySelector('#stage .rj1-nx'); if (b && getComputedStyle(b).visibility !== 'hidden') b.click(); })()"); pg.wait_for_timeout(120)  # v504: rjdPick ทีละการ์ด
            nb = pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].querySelectorAll('.pg-pick').length")
            for j in range(nb):
                if pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].classList.contains('ok')"): break
                tap(f'.pg-card:nth-child({i + 1}) .pg-pick', j)
            if i == 0 and not locked(): raise Exception('unlocked after one card')
    for lid, word in ((8901, 'แตะเลือกชนิด'), (8902, 'ขนานหรือไม่ขนาน'), (8910, 'สรุป 5 คู่'), (8912, 'เท่ากันหรือรวม'), (8914, 'ไปข้างหน้าหรือบทกลับ')): check(f'pick{lid - 8900}', lid, word, pick)
    pos = lambda p: pg.evaluate(f"(() => {{ const G = lnGeo({{ th: 62 }}), a = G.at({p}), r = G.reg(a.I, a.al, 62, {p}), d = lnD((r[0] + r[1]) / 2); return [a.I[0] + d[0] * 40, a.I[1] + d[1] * 40]; }})()")
    def tapang(p):
        x, y = scr(*pos(p), '#stage .lnd-tap svg')
        if TOUCH: pg.touchscreen.tap(x, y)
        else: pg.mouse.click(x, y)
        pg.wait_for_timeout(180)
    def taps():
        for rnd in range(6):
            R = pg.evaluate("document.querySelector('#stage .lnd-tap').__lnd()")
            if not R.get('ans'): break
            if rnd == 0:
                wrong = [p for p in range(1, 9) if p not in R['ans'] and p != R.get('given')][0]; tapang(wrong)
                if pg.evaluate("document.querySelectorAll('#stage .tg-mi.ok').length"): raise Exception('wrong angle accepted')
            for p in R['ans']: tapang(p)
            if pg.evaluate("document.querySelectorAll('#stage .tg-mi.ok').length") != rnd + 1: raise Exception(f'round {rnd + 1} not solved')
            if rnd == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(1700)
    for lid, word in ((8904, 'แตะมุมตามตำแหน่ง'), (8905, 'แตะมุมภายใน'), (8906, 'แตะมุมสมนัย'), (8907, 'แตะมุมแย้งภายใน'), (8908, 'แตะมุมแย้งภายนอก'), (8909, 'แตะมุมภายในข้าง'), (8910, 'แตะมุมภายนอกข้าง')): check(f'tap{lid - 8900}', lid, word, taps)
    import math
    C = (210, 137)
    def turn(ths):
        cur = 60
        for i, th in enumerate(ths):
            a = (C[0] + math.cos(math.radians(cur)) * 122, C[1] - math.sin(math.radians(cur)) * 122); b = (C[0] + math.cos(math.radians(th)) * 122, C[1] - math.sin(math.radians(th)) * 122)
            drag(a, b); cur = th
            if i == 0 and not locked(): raise Exception('unlocked after one mission')
    for lid, ths in ((8906, [50, 120, 90]), (8907, [70, 120, 90]), (8908, [45, 135]), (8909, [70, 90]), (8910, [40, 80])): check(f'turn{lid - 8900}', lid, 'หมุนเส้นตัด', lambda ths=ths: turn(ths))
    def bend():
        Q = pg.evaluate("lnGeo({ th: 62 }).Q"); hp = lambda t: (Q[0] + math.cos(math.radians(t)) * 150, Q[1] - math.sin(math.radians(t)) * 150)
        drag(hp(9), hp(0))
        if not locked(): raise Exception('unlocked after one mission')
        drag(hp(0), hp(14))
    for lid, word in ((8906, 'ถ้า ℓ กับ m ไม่ขนาน'), (8914, 'ทำให้มุมแย้งภายในเท่ากัน'), (8914, 'ทำให้ภายในข้างเดียวกัน')): check(f'bend{lid - 8900}{word[:4]}', lid, word, bend)
    def dist(xs):
        cur = 210
        for i, x in enumerate(xs):
            drag((cur, 64), (x, 64)); cur = x
            if i == 0 and not locked(): raise Exception('unlocked after one mission')
    check('dist3a', 8903, 'วัดระยะห่าง', lambda: dist([100, 320])); check('dist3b', 8903, 'ถ้าเส้นไม่ขนาน', lambda: dist([311, 96]))
    def zig():
        tap('.cy-tabs .cy-tab', 0)
        if not locked(): raise Exception('unlocked after one mission')
        drag((250, 100), (168, 128))
    check('zig13', 8913, 'ลากจุด E', zig)
    def tri():
        drag((200, 70), (195, 75))  # v491: missions in order — ∠C = 90° first, then obtuse (+ ∠A = ∠B at x = 195)
        if not locked(): raise Exception('unlocked after one mission')
        drag((195, 75), (195, 150))
    check('tri16', 8916, 'ลากจุดยอด', tri)
    def proof(keys):
        for i, key in enumerate(keys):
            rows = pg.evaluate(f"LND_PF.{key}.rows")
            for j, (_, k) in enumerate(rows):
                if i == 0 and j == 0:
                    tap('.cgd-rs .cgd-r', (k + 1) % 7)
                    if pg.evaluate("document.querySelectorAll('#stage .cgd-why.ok').length"): raise Exception('wrong reason accepted')
                tap('.cgd-rs .cgd-r', k)
            if pg.evaluate("document.querySelectorAll('#stage .cgd-why.ok').length") != len(rows): raise Exception('proof not complete')
            if i == 0 and not locked(): raise Exception('unlocked after one proof')
            pg.wait_for_timeout(2300)
    check('proof15a', 8915, 'เติมเหตุผล (บทกลับ)', lambda: proof(['ae', 'ci'])); check('proof15b', 8915, 'เติมเหตุผลอีกสองข้อ', lambda: proof(['fw', 'pp']))
    # the angle tables: every pair kind sits where the textbook says (ℓ // m: equal or adding to 180°)
    bad = pg.evaluate("""(() => { const out = []; for (const th of [35, 62, 90, 128]) { const G = lnGeo({ th }); for (const k of Object.keys(LN_P)) LN_P[k].forEach(([p, q]) => { const a = G.val(p), b = G.val(q); if (Math.abs((LN_EQ[k] ? a - b : a + b - 180)) > 1e-6) out.push(k + p + q + '@' + th); if (Math.abs(a - lnVal(p, th)) > 1e-6) out.push('val' + p); }); } return out.slice(0, 4); })()""")
    res['angles'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 8901; id <= 8916; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 4; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); const ctx = { check: () => { } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) out.push(id + ' no answer ' + q.__kind);
        const o = [...bd.querySelectorAll('.opts .btn, .opts button')].map(b => b.textContent.trim()); if (o.length && q.__kind !== 'lntf' && (o.length < 3 || new Set(o).size !== o.length)) out.push(id + ' opts ' + q.__kind + ' ' + o.join('|'));
        if (typeof q.a === 'number' && !(Number.isFinite(q.a) && q.a > 0 && Number.isInteger(q.a))) out.push(id + ' answer ' + q.__kind + ' ' + q.a); bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
