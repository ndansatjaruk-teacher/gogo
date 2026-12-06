"""ม.3 บทที่ 9 พีระมิด กรวย และทรงกลม (src/grades/m3/m3pc.js เกม/บอส · m3pcd.js หน้าสอน, v367): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) · หน้าลงมือเอง (ห้องทดลอง 3 มิติ v368): ส่วนประกอบ สามเหลี่ยมในพีระมิด/กรวย คลี่รูปคลี่ คลี่ผิวข้างกรวย
เทน้ำ ⅓ (ฐานเท่ากัน สูงเท่ากัน / สูงครึ่งเดียว) ครึ่งทรงกลม + กรวย ลูกบาศก์ 3 ชิ้น ปอกเปลือกส้ม หาขนาดจากปริมาตร แตะจัดประเภท ชิป — ทำไม่ครบต้องยังล็อก ทำครบปลดล็อก · เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก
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
    # v368 ห้องทดลอง 3 มิติ (m3pcl.js): ปุ่มปรับขนาด (.pyl-st .pyl-p / .pyl-m) · ปุ่มทำงาน (.pyl-go .pyl-rs .pyl-tg .pyl-pc .pyl-ga .pyl-gb) · ลากภาพ = หมุน
    pg.evaluate("window.__PYL_FAST = 1; 0")
    def st(k, plus=True, n=1):
        for _ in range(n): tap(f'.pyl-st:nth-of-type({k + 1}) .pyl-{"p" if plus else "m"}'); pg.wait_for_timeout(60)
    def go(sel='.pyl-go', wait=500): tap(sel); pg.wait_for_timeout(wait)
    def must_lock(why):
        if not locked(): raise Exception('unlocked too early: ' + why)
    def turn(): drag((150, 175), (430, 190), '#stage .pyl-view svg')
    def parts(kind):
        def f():
            n = pg.evaluate("document.querySelectorAll('#stage .pyl-pc').length")
            for i in range(n): tap('.pyl-pc', i)
            must_lock('parts only')
            if kind == 'pyr': st(0, True, 2)
            else: turn()
        return f
    check('parts1', 3901, 'หมุนดูพีระมิด', parts('pyr')); check('parts7', 3907, 'หมุนดูกรวย', parts('cone')); check('parts13', 3913, 'หมุนดูทรงกลม', parts('sph'))
    def slant():
        st(0); st(1, False)            # (4, 3) → l = 5
        st(0, True, 2); st(1, True, 5)  # (6, 8) → l = 10
        must_lock('two missions')
        st(0, True, 2); st(1, False, 2) # (8, 6) → l = 10
    check('slant2', 3902, 'สามเหลี่ยมในพีระมิด', slant); check('slant8', 3908, 'สามเหลี่ยมในกรวย', slant)
    def fold():
        go(); st(0); go(); must_lock('not folded back'); go('.pyl-rs')
    check('fold4', 3904, 'คลี่พีระมิด', fold)
    def unroll():
        go(); must_lock('one radius'); st(0); go()
    check('unroll9', 3909, 'คลี่ผิวข้างกรวย', unroll)
    def pour():
        for _ in range(3): go(wait=700)
        st(0)
        for _ in range(3): go(wait=700)
        must_lock('half-height not tried'); go('.pyl-tg', 300)
        for _ in range(6): go(wait=700)
    check('pour5', 3905, 'เทน้ำพีระมิด', pour); check('pour11', 3911, 'เทน้ำกรวย', pour)
    def pour_sph():
        go('.pyl-ga', 800); go('.pyl-ga', 800); must_lock('cone not poured'); go('.pyl-gb', 800)
    check('pour16', 3916, 'เททรงกลม', pour_sph)
    def cube():
        go(wait=700)
        for i in range(3): tap('.pyl-pc', i)
        must_lock('not put back'); go('.pyl-rs', 700)
    check('cube5', 3905, 'ลูกบาศก์แบ่ง', cube)
    def peel():
        for i in range(4):
            if i == 3: must_lock('peel left')
            go(wait=250)
    check('peel14', 3914, 'ปอกเปลือกส้ม', peel)
    def target(kind):
        def f():
            if kind == 'pyr': st(0, True, 2); st(1, True, 2); must_lock('one way'); st(0, True, 2); st(1, False, 4)
            elif kind == 'cone': st(0); must_lock('one way'); st(0, False); st(1, True, 4)
            else: st(0, False); st(0); must_lock('r not found'); st(0, True, 3)
        return f
    def sphpyr():
        go(wait=600); st(0, True, 2); must_lock('not put back'); go('.pyl-rs', 600)
    check('sphpyr14', 3914, 'แบ่งทรงกลมเป็นพีระมิด', sphpyr)
    def recast():
        go(wait=900); must_lock('only 2r'); st(0); go(wait=900)
    check('recast17', 3917, 'หลอมลูกใหญ่', recast)
    check('target6', 3906, 'หาขนาดจากปริมาตร', target('pyr')); check('target12', 3912, 'หาขนาดกรวย', target('cone')); check('target17', 3917, 'รัศมี 2 เท่า', target('sph'))
    bad = pg.evaluate("""(() => { const out = []; for (let id = 3901; id <= 3920; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); const ctx = { check: v => {} }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    boss = pg.evaluate("(() => { const L = LESSONS.find(x => x.id === 3921); return [L.exam.length, L.exam.every(q => new Set(q.opts).size >= 3)]; })()")
    res['boss'] = 'ok' if boss[0] >= 25 and boss[1] else f'ERR {boss}'
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:12s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
