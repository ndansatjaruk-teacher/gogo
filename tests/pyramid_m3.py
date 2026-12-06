"""ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม (src/grades/m3/m3pc.js เกม/บอส · m3pcd.js หน้าสอน, v367): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) · หน้าลงมือเอง: ลากความสูง/ครึ่งฐานหาความสูงเอียง คลี่พีระมิด คลี่ผิวข้างกรวย
เทน้ำ ⅓ / ⅔ ปอกเปลือกส้ม หมุนดูรูปทรงแล้วแตะชื่อ แตะจัดประเภท ชิป — ทำไม่ครบต้องยังล็อก ทำครบปลดล็อก · เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก
    python3 tests/pyramid_m3.py [--touch]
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
    for lid in range(3901, 3921):
        n = lid - 3900
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, s.every((q, i) => !i || qDiff(s[i - 1]) <= qDiff(q))]; }}); }})()")
        m = min(x[0] for x in g); res[f'game{n}'] = ('ok ' if m >= 10 and all(x[1] for x in g) else 'ERR ') + str(m)
        hands = pg.evaluate(f"LESSONS.find(L => L.id === {lid}).teach.filter(s => (s.t || '').includes('ลงมือเอง')).length")
        res[f'hands{n}'] = 'ok' if hands >= 1 else 'ERR no hands-on page'
    def pick():  # every card: try the buttons until the card turns green (wrong ones keep the page locked)
        n = pg.evaluate("document.querySelectorAll('#stage .pg-card').length")
        for i in range(n):
            nb = pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].querySelectorAll('.pg-pick').length")
            for j in range(nb):
                if pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].classList.contains('ok')"): break
                tap(f'.pg-card:nth-child({i + 1}) .pg-pick', j)
            if i == 0 and not locked(): raise Exception('unlocked after one card')
    for lid, word in ((3902, 'ใช้ h หรือ l'), (3904, 'ผิวข้าง หรือ ผิวทั้งหมด'), (3906, 'ทำอะไรก่อน'), (3910, 'ผิวข้าง หรือ ผิวทั้งหมด'), (3912, 'พื้นที่ หรือ ปริมาตร'), (3918, 'แตะเลือกสูตร'), (3918, 'ตาราง หรือ'), (3919, 'ทำอะไรก่อน'), (3920, 'พื้นที่ หรือ ปริมาตร')): check(f'pick{lid - 3900}{word[:4]}', lid, word, pick)
    for lid, word in ((3901, 'นับหน้า'), (3903, 'พื้นที่หน้าข้าง'), (3907, 'ชี้ส่วน'), (3913, 'รัศมีกับ'), (3914, 'รัศมีเพิ่ม'), (3915, 'พื้นที่ผิวจาก'), (3917, 'ปริมาตรทรงกลม')): check(f'chip{lid - 3900}', lid, word, chips)
    def spin():
        drag((150, 120), (260, 140), '#stage .s9-view svg')
        n = pg.evaluate("document.querySelectorAll('#stage .pycd-chip').length")
        for i in range(n):
            if i == n - 1 and not locked(): raise Exception('unlocked too early')
            tap('.pycd-chip', i)
    for lid, word in ((3901, 'หมุนดูพีระมิด'), (3907, 'หมุนดูกรวย'), (3913, 'หมุนดูทรงกลม')): check(f'spin{lid - 3900}', lid, word, spin)
    def slant(cone):
        def f():
            U, ox, oy = 26, 120, 262
            drag((ox, oy - 3 * U), (ox, oy - 4 * U)); drag((ox + 2 * U, oy), (ox + 3 * U, oy))   # h 4, s 3 → l 5
            if not locked(): raise Exception('unlocked after one mission')
            drag((ox, oy - 4 * U), (ox, oy - 8 * U)); drag((ox + 3 * U, oy), (ox + 6 * U, oy))   # h 8, s 6 → l 10
            drag((ox + 6 * U, oy), (ox + 12 * U, oy)); drag((ox, oy - 8 * U), (ox, oy - 5 * U))   # s 12, h 5 → l 13
        return f
    check('slant2', 3902, 'ลากหาความสูงเอียง', slant(0)); check('slant8', 3908, 'ลาก r กับ h', slant(1))
    def unfold():
        drag((410, 50), (410, 252))
        if not locked(): raise Exception('unlocked before folding back')
        drag((410, 250), (410, 46))
    check('unfold4', 3904, 'คลี่พีระมิด', unfold)
    def unroll():
        drag((440, 60), (440, 262))
        if not locked(): raise Exception('unlocked too early')
        drag((70 + 3 * 18, 270), (70 + 2 * 18, 270)); drag((440, 60), (440, 262))
    check('unroll9', 3909, 'คลี่ผิวข้างกรวย', unroll)
    def pour(sph):
        def f():
            if sph:
                drag((90, 110), (370, 150))
                if not locked(): raise Exception('unlocked after the sphere only')
                drag((90, 230), (370, 150))
            else:
                for _ in range(3):
                    drag((90, 110), (370, 150))
        return f
    check('pour5', 3905, 'เทน้ำพีระมิด', pour(0)); check('pour11', 3911, 'เทน้ำกรวย', pour(0)); check('pour16', 3916, 'เททรงกลม', pour(1))
    def peel():
        for i, (x, y) in enumerate(((250, 90), (370, 90), (250, 215), (370, 215))):
            if i == 3 and not locked(): raise Exception('unlocked too early')
            drag((x, y), (x + 2, y + 2))
    check('peel14', 3914, 'ปอกเปลือกส้ม', peel)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 3901; id <= 3920; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); const ctx = { check: v => {} }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    boss = pg.evaluate("(() => { const L = LESSONS.find(x => x.id === 3921); return [L.exam.length, L.exam.every(q => new Set(q.opts).size >= 3)]; })()")
    res['boss'] = 'ok' if boss[0] >= 20 and boss[1] else f'ERR {boss}'
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:12s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
