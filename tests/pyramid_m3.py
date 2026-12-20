"""ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม (src/grades/m3/m3pcs.js เกม/รูป/บอส · m3pcsd.js หน้าสอน, v367): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: หมุนพีระมิด/กรวยแล้วแตะดูส่วนประกอบ เปลี่ยนความสูงพีระมิด
คลี่/พับพีระมิด เททราย/น้ำ (พีระมิด → ปริซึม, กรวย → ทรงกระบอก, ทรงกลม + กรวย → ทรงกระบอก) เลือก r h ของกรวย คลี่กรวยเป็นภาค
ลากจุดบนทรงกลม ปอกเปลือกส้ม นับหน้า สัน จุดยอดบนรูป แตะจัดประเภท ชิป · เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · บอส 20 ข้อ
    python3 tests/pyramid_m3.py [--touch]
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
    btn = lambda i: tap('.pcs-side .cy-tab', i)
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
    for lid in range(3901, 3921):
        n = lid - 3900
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
    for lid, word in ((3902, 'ใช้ความสูง'), (3906, 'พื้นที่ผิว หรือ'), (3912, 'ใช้สูตรใด'), (3918, 'h r หรือ l'), (3918, 'หน่วยของคำตอบ')): check(f'pick{lid - 3900}{word[:4]}', lid, word, pick)
    for lid, word in ((3903, 'พื้นที่ฐาน'), (3903, 'รวมหน้าข้าง'), (3910, 'นับฐาน'), (3914, 'รัศมีเพิ่ม'), (3915, 'ทั้งลูก'), (3916, 'รัศมีเพิ่ม'), (3918, 'ขยายรัศมี')): check(f'chip{lid - 3900}{word[:4]}', lid, word, chips)
    rot = lambda: (drag((120, 160), (360, 180)), drag((360, 160), (120, 120)))
    def parts1():
        rot()
        for i in range(4, 9): btn(i)
        if not locked(): raise Exception('unlocked before trying other bases')
        btn(0); btn(2)
    check('parts1', 3901, 'หมุนพีระมิด', parts1)
    def count1():
        btn(4); btn(5)
        if not locked(): raise Exception('unlocked too early')
        btn(6); btn(0); rot()
    check('count1', 3901, 'นับหน้า สัน', count1)
    def height2():
        btn(0); btn(1)
        if not locked(): raise Exception('unlocked too early')
        btn(2); rot()
    check('height2', 3902, 'เปลี่ยนความสูง', height2)
    def fold4():
        drag((40, 282), (450, 282))
        if not pg.evaluate("document.querySelector('#stage .tg-mis').children[0].classList.contains('ok')"): raise Exception('not flat')
        btn(0); drag((40, 282), (450, 282))
        if not locked(): raise Exception('unlocked before folding back')
        drag((450, 282), (20, 282))
    check('fold4', 3904, 'คลี่และพับ', fold4)
    def pour(src, alt=True):
        def f():
            for _ in range(3): act(src)
            if not pg.evaluate("document.querySelector('#stage .tg-mis').children[1].classList.contains('ok')"): raise Exception('not full after 3 pours')
            act(src, 400)  # overflow: refused
            if alt: btn(1); [act(src) for _ in range(3)]
        return f
    check('pour5', 3905, 'พีระมิด → ปริซึม', pour('เททราย'))
    check('pour11', 3911, 'กรวย → ทรงกระบอก', pour('เทน้ำจากกรวย'))
    def pour16():
        act('ทรงกลม'); act('กรวย')
        if not locked(): raise Exception('unlocked too early')
        act('เทออก', 400); [act('กรวย') for _ in range(3)]
    check('pour16', 3916, 'ทรงกลมและกรวย', pour16)
    def cone7():
        rot()
        for i in range(0, 3): btn(i)
        if not locked(): raise Exception('unlocked too early')
        for i in range(3, 6): btn(i)
    check('cone7', 3907, 'หมุนกรวย', cone7)
    def tri8():
        btn(0); btn(4)   # r 3, h 4 → l 5
        btn(1); btn(6)   # r 5, h 12 → 13
        if not locked(): raise Exception('unlocked too early')
        btn(3); btn(7)   # r 8, h 15 → 17
    check('tri8', 3908, 'เลือก r และ h', tri8)
    def unroll9():
        for i in range(3):
            if i: btn(i)
            drag((40, 282), (450, 282))
            if i == 1 and not locked(): raise Exception('unlocked too early')
    check('unroll9', 3909, 'คลี่กรวย', unroll9)
    def sph13():
        P = lambda a: (200 + 120 * math.cos(a), 150 - 120 * math.sin(a))
        drag(None, None, path=[P(.6 + i * .4) for i in range(9)])          # A around the rim (3.2 rad)
        a = .6 + 8 * .4
        drag(None, None, path=[P(2.4 + (a - math.pi - 2.4 + 2 * math.pi) * i / 8) for i in range(9)] if False else [P(2.4 - (2.4 - (a - math.pi)) * i / 8) for i in range(9)])  # B opposite A
        if not locked(): raise Exception('unlocked after one diameter')
        drag(None, None, path=[P(a - i * .15) for i in range(9)])           # A moves: B stays — then B opposite again
        a2 = a - 8 * .15
        drag(None, None, path=[P(a - math.pi + (a2 - a) * i / 8) for i in range(9)])
    check('sph13', 3913, 'ลากจุด', sph13)
    def peel14():
        for _ in range(4): act('ปอก 4', 250)
        if not locked(): raise Exception('unlocked too early')
        btn(0)
        for _ in range(4): act('ปอก 4', 250)
    check('peel14', 3914, 'ปอกเปลือกส้ม', peel14)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 3901; id <= 3920; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); let ok = null; const ctx = { check: v => { ok = v; } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    nb = pg.evaluate("LESSONS.find(L => L.id === 3921).exam.length"); res['boss'] = ('ok ' if nb >= 20 else 'ERR ') + str(nb)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
