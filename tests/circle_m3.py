"""ม.3 บทที่ 8 วงกลม (src/grades/m3/m3cr.js เกม/รูป/บอส · m3crd.js หน้าสอน, v370): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) · หน้าลงมือเอง: ลากจุดบนวงกลม ลากปลายคอร์ด จำแนกเส้น มุมที่จุดศูนย์กลาง จุดยอดใน/บน/นอกวงกลม
2 เท่า ส่วนโค้งเดียวกัน ครึ่งวงกลม สี่เหลี่ยมแนบใน OM ⟂ คอร์ด คอร์ดสองเส้น (เท่ากัน / ใกล้กว่า) เส้นตรงกับวงกลม รัศมี ⟂ เส้นสัมผัส
เส้นสัมผัสจากจุดภายนอก มุมระหว่างเส้นสัมผัสกับคอร์ด — ภารกิจต้องครบก่อนปลดล็อก · เติมเหตุผลบทพิสูจน์ (เหตุผลผิดไม่ถูกนับ)
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · บอส 20 ข้อ
    python3 tests/circle_m3.py [--touch]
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
    for lid in range(3801, 3821):
        n = lid - 3800
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, s.filter(q => !qIsMatch(q)).every((q, i, t) => !i || qDiff(t[i - 1]) <= qDiff(q)) /* v458: จับคู่อยู่ท้ายเสมอ (matchLast) */]; }}); }})()")
        m = min(x[0] for x in g); res[f'game{n}'] = ('ok ' if m >= 10 and all(x[1] for x in g) else 'ERR ') + str(m)
    G = {'R': 118, 'cx': 165, 'cy': 155}
    def at(d, k=1, g=G): return (g['cx'] + g['R'] * k * math.cos(math.radians(d)), g['cy'] - g['R'] * k * math.sin(math.radians(d)))
    def arc(d0, d1, k=1, g=G): return drag(None, None, path=[at(d0 + (d1 - d0) * i / 8, k, g) for i in range(9)])
    def mv(a, b): return drag(a, b)
    def need_locked():
        if not locked(): raise Exception('unlocked too early')
    def rad1(): arc(40, 240); arc(160, 60); need_locked(); arc(240, 300); arc(60, 120)
    def chord2(): arc(320, 250); arc(250, 336); need_locked(); arc(336, 410)
    def sort3():
        act('เส้นผ่าน', 300)
        if pg.evaluate("document.querySelector('#stage .tg-mis .ok')"): raise Exception('wrong answer counted')
        for i, k in enumerate(['รัศมี', 'คอร์ด', 'เส้นผ่าน', 'คอร์ด', 'รัศมี', 'คอร์ด', 'รัศมี']):
            if i == 6: need_locked()
            act(k, 250)
    def cen4(): arc(300, 290); arc(290, 380); need_locked(); arc(20, 100)
    def vtx5():
        u0 = (165 - .2 * 118, 155 - .45 * 118); mv(u0, at(90)); need_locked(); mv(at(90), (165 - 1.25 * 118, 155 - .9 * 118))
    def twice6(): arc(100, 190); arc(320, 300); need_locked(); arc(190, 260)
    def same7(): arc(70, 10); arc(140, 200); arc(325, 335); need_locked(); arc(200, 270)
    def semi8(): arc(110, 170); arc(170, 20); arc(360, 330); need_locked(); arc(330, 360)
    def cyc9(): arc(60, 50); arc(150, 160); need_locked(); arc(230, 240)
    def bis11():
        p = lambda d: at(250, d / 10)
        mv(p(6), p(3)); mv(p(3), p(8)); need_locked(); mv(p(8), (165, 155))
    def two12():
        mv(at(80, .7), at(80, .3)); mv(at(260, .3), at(260, .5)); mv(at(80, .3), at(80, .5)); need_locked(); mv(at(80, .5), at(160, .5))
    def two13(): mv(at(260, .3), at(260, .2)); mv(at(80, .7), at(80, .1)); need_locked(); mv(at(260, .2), (165, 155))
    def line16(): mv(at(60, .6), at(60, .8)); mv(at(60, .8), at(60, 1)); need_locked(); mv(at(60, 1), at(60, 1.2))
    def tan17():
        g = {'R': 90, 'cx': 165, 'cy': 155}
        arc(120, 270, 1, g)
        T = lambda t: (165 + 90 * t / 6, 155 + 90)
        mv(T(4), T(2)); need_locked(); mv(T(2), T(8))
    def ext18():
        g = {'R': 90, 'cx': 165, 'cy': 155}
        drag(None, None, path=[at(20 + 120 * i / 8, 1.6 - .2 * i / 8, g) for i in range(9)]); mv(at(140, 1.4, g), at(140, 1.65, g)); need_locked(); mv(at(140, 1.65, g), at(140, 1.15, g))
    def tch19():
        g = {'R': 108, 'cx': 165, 'cy': 150}
        arc(150, 230, 1, g); arc(20, 40, 1, g); need_locked(); arc(230, 330, 1, g)
    for lid, word, fn in ((3801, 'ลากจุดบนวงกลม', rad1), (3802, 'ลากปลายคอร์ด', chord2), (3803, 'จำแนกเส้น', sort3), (3804, 'ลากจุดดูมุม', cen4), (3805, 'จุดยอดอยู่ที่ใด', vtx5), (3806, 'ลาก C ตาม', twice6),
                          (3807, 'ลาก C และ D', same7), (3808, 'ลาก C บน', semi8), (3809, 'ลากจุดยอด', cyc9), (3811, 'ลากจุด M', bis11), (3812, 'ลากคอร์ดสองเส้น', two12), (3813, 'เทียบคอร์ด', two13),
                          (3816, 'ลากเส้นตรง', line16), (3817, 'ลากจุดสัมผัส', tan17), (3818, 'ลากจุดภายนอก', ext18), (3819, 'มุมระหว่างเส้นสัมผัส', tch19)):
        check(f'lab{lid - 3800}', lid, word, fn)
    def proof(keys):
        def f():
            for i, k in enumerate(keys):
                rows = pg.evaluate(f"CRCD_PF[{k!r}].rows.map(r => r[1])")
                wrong = pg.evaluate(f"CRCD_PF[{k!r}].rs.find(x => x !== {rows[0]!r})")
                tap(f'.cgd-r[data-k="{wrong}"]')
                if pg.evaluate("document.querySelectorAll('#stage .cgd-why.ok').length"): raise Exception('wrong reason accepted')
                for r in rows: tap(f'.cgd-r[data-k="{r}"]')
                if i < len(keys) - 1: need_locked(); pg.wait_for_timeout(2200)
        return f
    for lid, word, keys in ((3810, 'เติมเหตุผลเรื่องมุม', ['semi', 'bow', 'iso']), (3815, 'เติมเหตุผลเรื่องคอร์ด', ['bis', 'mid', 'eq']), (3820, 'เติมเหตุผลเรื่องเส้นสัมผัส', ['tan2', 'tanIso', 'tch'])):
        check(f'proof{lid - 3800}', lid, word, proof(keys))
    bad = pg.evaluate("""(() => { const out = []; for (let id = 3801; id <= 3820; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); let ok = null; const ctx = { check: v => { ok = v; } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    nb = pg.evaluate("LESSONS.find(L => L.id === 3821).exam.length"); res['boss'] = ('ok ' if nb >= 20 else 'ERR ') + str(nb)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
