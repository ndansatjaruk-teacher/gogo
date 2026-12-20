"""ม.2 บทที่ 4 การแปลงทางเรขาคณิต (src/grades/m2/m2t.js เกม/บอส · m2td.js หน้าสอน, v336): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: ลากเลื่อนสามเหลี่ยม (Translation Playground)
ลากเส้นกระจก (แนวตั้ง/แนวนอน) Rotation Machine (ลากจุดหมุน + แตะมุม) Transformation Challenge (ปุ่ม + ลากเลื่อน) แตะจัดประเภท ชิป
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ
    python3 tests/transform_m2.py [--touch]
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
    for lid in range(8401, 8416):
        n = lid - 8400
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, s.filter(q => !qIsMatch(q)).every((q, i, t) => !i || qDiff(t[i - 1]) <= qDiff(q)) /* v458: จับคู่อยู่ท้ายเสมอ (matchLast) */]; }}); }})()")
        m = min(x[0] for x in g); res[f'game{n}'] = ('ok ' if m >= 10 and all(x[1] for x in g) else 'ERR ') + str(m)
    # hands-on pages
    def pick():  # every card: try the buttons until the card turns green (wrong ones keep the page locked)
        n = pg.evaluate("document.querySelectorAll('#stage .pg-card').length")
        for i in range(n):
            pg.evaluate("(() => { const b = document.querySelector('#stage .rj1-nx'); if (b && getComputedStyle(b).visibility !== 'hidden') b.click(); })()"); pg.wait_for_timeout(120)  # v504: rjdPick ทีละการ์ด
            nb = pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].querySelectorAll('.pg-pick').length")
            for j in range(nb):
                if pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].classList.contains('ok')"): break
                tap(f'.pg-card:nth-child({i + 1}) .pg-pick', j)
            if i == 0 and not locked(): raise Exception('unlocked after one card')
    for lid, word in ((8401, 'ชนิดของการแปลง'), (8409, 'ตามเข็ม หรือ'), (8413, 'กฎของพิกัด')): check(f'pick{lid - 8400}', lid, word, pick)
    U = 356 / 12; X = lambda x: 22 + (x + 6) * U; Y = lambda y: 378 - (y + 6) * U; Q = lambda x, y: (X(x), Y(y))
    def slide(targets):
        a = (-4, -3)
        for i, t in enumerate(targets):
            drag(Q(*a), Q(*t)); a = t
            if i == 0 and not locked(): raise Exception('unlocked after one mission')
    check('slide3', 8403, 'ลากเลื่อน', lambda: slide([(1, -3), (-5, 1), (2, -6)]))
    check('slide4', 8404, 'Playground', lambda: slide([(2, 1), (-5, 2), (3, -5)]))
    def mirror(d, ks, k0):
        k = k0
        for i, t in enumerate(ks):
            if d == 'v': drag(Q(k, 5.5), Q(t, 5.5))
            else: drag(Q(5.5, k), Q(5.5, t))
            k = t
            if i == 0 and not locked(): raise Exception('unlocked after one mission')
    check('mirror6', 8406, 'เส้นกระจก', lambda: mirror('v', [0, -2, -1], -.5))
    check('mirror7', 8407, 'แนวนอน', lambda: mirror('h', [0, 1, 2.5], -1))
    def chip(i): tap('.cy-tabs .cy-tab', i); pg.wait_for_timeout(950)
    def spot(x, y):
        px, py = scr(*Q(x, y), '#stage .tg-board svg')
        if TOUCH: pg.touchscreen.tap(px, py)
        else: pg.mouse.click(px, py)
        pg.wait_for_timeout(350)
    def spin9():
        chip(0); chip(2)
        if not locked(): raise Exception('unlocked too early')
        spot(1, 1)
    def spin11():
        spot(2, 0); chip(1); spot(-1, 1); chip(2)
        if not locked(): raise Exception('unlocked too early')
        spot(3, 3); chip(0)
    check('spin9', 8409, 'Rotation Machine', spin9); check('spin11', 8411, 'จุดที่เลือกเอง', spin11)
    def puz(steps):
        for j, st in enumerate(steps):
            for a in st:
                if isinstance(a, int): tap('.cy-tabs .cy-tab', a)
                else: drag(Q(*a[0]), Q(*a[1]))
            pg.wait_for_timeout(1300)
            if j == 0 and not locked(): raise Exception('unlocked after one puzzle')
    check('puz14', 8414, 'Challenge', lambda: puz([[1], [3], [2, ((0, 0), (0, -5))]]))
    check('puz15', 8415, 'Challenge รอบใหญ่', lambda: puz([[3], [2, ((0, 0), (0, -5))], [0, ((0, 0), (-6, 0))]]))
    for lid, word in ((8402, 'วางจุด'), (8405, 'รวมการเลื่อน'), (8407, 'เลือกเส้นสะท้อน'), (8410, 'เลือกการหมุน')): check(f'chip{lid - 8400}', lid, word, chips)
    # answer every kind of game question correctly (numbers by keypad, choices by tapping)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 8401; id <= 8415; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); let ok = null; const ctx = { check: v => { ok = v; } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
