"""ม.2 บทที่ 6 พหุนาม (src/grades/m2/m2n.js เกม/บอส · m2nd.js หน้าสอน, v337): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: ลาก/แตะพจน์ใส่กล่องพจน์ที่คล้ายกัน
แตะเปิดวงเล็บหลังเครื่องหมายลบ โมเดลพื้นที่ (ลากขอบ) ตารางช่องคูณ แตะหารทีละพจน์ แตะจัดประเภท ชิป
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · เครื่องคิดพหุนามคำนวณถูก (สุ่มตรวจกับการแทนค่า)
    python3 tests/polynomial_m2.py [--touch]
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
    for lid in range(8601, 8619):
        n = lid - 8600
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
    for lid, word in ((8603, 'เอกนาม หรือ'), (8606, 'พหุนาม หรือ'), (8618, 'ผลที่ถูกต้อง')): check(f'pick{lid - 8600}', lid, word, pick)
    def sort(drag_first=False):
        for rnd in range(3):
            if not pg.evaluate("document.querySelectorAll('#stage .pnd-tiles .pnd-tile:not([disabled])').length"): break
            if rnd == 0:  # a wrong bin first: nothing moves
                k = pg.evaluate("document.querySelector('#stage .pnd-tiles .pnd-tile').dataset.k"); tap('.pnd-tiles .pnd-tile', 0)
                wrong = pg.evaluate(f"[...document.querySelectorAll('#stage .pnd-bin')].findIndex(b => b.dataset.k !== {k!r})"); tap('.pnd-bin', wrong)
                if pg.evaluate("document.querySelectorAll('#stage .pnd-in .pnd-tile').length"): raise Exception('wrong bin accepted')
            first = True
            while pg.evaluate("document.querySelectorAll('#stage .pnd-tiles .pnd-tile:not([disabled])').length"):
                k = pg.evaluate("document.querySelector('#stage .pnd-tiles .pnd-tile:not([disabled])').dataset.k"); bi = pg.evaluate(f"[...document.querySelectorAll('#stage .pnd-bin')].findIndex(b => b.dataset.k === {k!r})")
                if drag_first and first and not TOUCH:
                    t = pg.locator('#stage .pnd-tiles .pnd-tile:not([disabled])').first.bounding_box(); bb = pg.locator('#stage .pnd-bin').nth(bi).bounding_box()
                    pg.mouse.move(t['x'] + t['width'] / 2, t['y'] + t['height'] / 2); pg.mouse.down()
                    for j in range(1, 9): pg.mouse.move(t['x'] + t['width'] / 2 + (bb['x'] + bb['width'] / 2 - t['x'] - t['width'] / 2) * j / 8, t['y'] + t['height'] / 2 + (bb['y'] + bb['height'] / 2 - t['y'] - t['height'] / 2) * j / 8); pg.wait_for_timeout(20)
                    pg.mouse.up(); pg.wait_for_timeout(250)
                else:
                    pg.locator('#stage .pnd-tiles .pnd-tile:not([disabled])').first.click() if not TOUCH else pg.locator('#stage .pnd-tiles .pnd-tile:not([disabled])').first.tap(); pg.wait_for_timeout(150); tap('.pnd-bin', bi)
                first = False
            if rnd == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(1800)
    check('sort4', 8604, 'ลากพจน์', lambda: sort(True)); check('sort5', 8605, 'รวมพจน์', sort); check('sort8', 8608, 'สองพหุนาม', sort)
    def taps(sel, wait):
        for rnd in range(4):
            n = pg.evaluate(f"document.querySelectorAll('#stage {sel}:not([disabled])').length")
            if not n: break
            for _ in range(n): pg.locator(f'#stage {sel}:not([disabled])').first.click() if not TOUCH else pg.locator(f'#stage {sel}:not([disabled])').first.tap(); pg.wait_for_timeout(150)
            if rnd == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(wait)
    check('minus9', 8609, 'เปิดวงเล็บ', lambda: taps('.pnd-line.ia .pnd-tile', 2000))
    check('box14', 8614, 'ตารางช่องคูณ', lambda: taps('.pnd-cell', 2200)); check('box15', 8615, 'ตารางช่องหลาย', lambda: taps('.pnd-cell', 2200))
    check('div17', 8617, 'หารทีละพจน์', lambda: taps('.pnd-line.ia .pnd-tile', 2400))
    def area():
        drag((195, 266), (195, 326))
        if not locked(): raise Exception('unlocked after one mission')
        drag((195, 326), (195, 356)); drag((320, 201), (350, 201))
    check('area14', 8614, 'โมเดลพื้นที่', area)
    for lid, word in ((8601, 'แทนค่า'), (8602, 'คูณเลขยกกำลัง'), (8607, 'ดีกรีของพหุนาม'), (8610, 'รูปที่ n'), (8612, 'คิดเลขเร็ว'), (8613, 'คูณกระจาย'), (8616, 'ตัด x')): check(f'chip{lid - 8600}', lid, word, chips)
    # the polynomial engine: products / quotients agree with substitution
    bad = pg.evaluate("""(() => { const out = []; for (let t = 0; t < 300; t++) { const r = () => pnSimp([pnX(pnNz(-6, 6), pnR(0, 3)), pnX(pnNz(-6, 6), pnR(0, 2)), pnM(pnNz(-6, 6), { y: pnR(0, 2) })]), P = r(), Q = r(), v = { x: pnR(-3, 3), y: pnR(-3, 3) };
      if (Math.abs(pnVal(pnMul(P, Q), v) - pnVal(P, v) * pnVal(Q, v)) > 1e-6) out.push('mul ' + pnStr(P) + ' ' + pnStr(Q)); if (Math.abs(pnVal(pnSub(P, Q), v) - (pnVal(P, v) - pnVal(Q, v))) > 1e-6) out.push('sub');
      const d = pnX(pnNz(-4, 4), 1); if (v.x && Math.abs(pnVal(pnDiv(pnMul(P, d), d), v) - pnVal(P, v)) > 1e-6) out.push('div'); } return out.slice(0, 3); })()""")
    res['engine'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    # answer every kind of game question correctly (numbers by keypad, choices by tapping)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 8601; id <= 8618; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); let ok = null; const ctx = { check: v => { ok = v; } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
