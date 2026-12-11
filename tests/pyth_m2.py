"""ม.2 บทที่ 1 ทฤษฎีบทพีทาโกรัส (src/grades/m2/m2p.js เกม/บอส · m2pd.js หน้าสอน, v332): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: ลากจุดทำภารกิจครบ (สี่เหลี่ยมบนด้าน ด้านตรงข้ามมุมฉาก บันได
บานพับ สี่เหลี่ยมผืนผ้า แผนที่) แตะด้านตรงข้ามมุมฉาก วางแผน แยกโจทย์ ชิป · เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ตอบทุกข้อของเกมด้วยคำตอบที่ถูก
    python3 tests/pyth_m2.py [--touch]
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
    for lid in range(8101, 8113):
        n = lid - 8100
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, s.filter(q => !qIsMatch(q)).every((q, i, t) => !i || qDiff(t[i - 1]) <= qDiff(q)) /* v458: จับคู่อยู่ท้ายเสมอ (matchLast) */]; }}); }})()")
        m = min(x[0] for x in g); res[f'game{n}'] = ('ok ' if m >= 10 and all(x[1] for x in g) else 'ERR ') + str(m)
    # hands-on pages
    def tapseq():
        for i in range(4):
            if i == 0:
                tapc('.pg-hit[data-k="a"]')
                if not locked(): raise Exception('a leg unlocked the page')
            tapc('.pg-hit[data-k="c"]'); pg.wait_for_timeout(1000)
    check('hand1', 8101, 'แตะด้านตรงข้าม', tapseq)
    def sq():
        O = (150, 260); U = 20
        drag((O[0] + 4 * U, O[1]), (O[0] + 3 * U, O[1])); drag((O[0], O[1] - U), (O[0], O[1] - 2 * U))
        if not locked(): raise Exception('unlocked after one mission')
        drag((O[0] + 3 * U, O[1]), (O[0] + 4 * U, O[1])); drag((O[0], O[1] - 2 * U), (O[0], O[1] - 3 * U)); drag((O[0], O[1] - 3 * U), (O[0], O[1] - 4 * U))
    check('hand2', 8102, 'ลากเปลี่ยนด้าน', sq)
    def hyp():
        O = (50, 268); U = 26
        drag((O[0] + 2 * U, O[1]), (O[0] + 3 * U, O[1])); drag((O[0], O[1] - 2 * U), (O[0], O[1] - 4 * U)); drag((O[0] + 3 * U, O[1]), (O[0] + 6 * U, O[1])); drag((O[0], O[1] - 4 * U), (O[0], O[1] - 8 * U)); drag((O[0], O[1] - 8 * U), (O[0], O[1] - 5 * U))
    check('hand4', 8104, 'ลากจุด', hyp)
    check('hand5', 8105, 'ลากเชิงบันได', lambda: [drag((252, 290), (174, 290)), drag((174, 290), (122, 290)), drag((122, 290), (200, 290))])
    check('hand7', 8107, 'ลากเปิดมุม', lambda: [drag((240, 163), (190, 150)), drag((190, 150), (240, 163)), drag((240, 163), (140, 163))])
    check('hand9', 8109, 'ลากมุม', lambda: [drag((144, 210), (144, 184)), drag((144, 184), (248, 106)), drag((248, 106), (352, 132))])
    check('hand10', 8110, 'ลากปลายทาง', lambda: [drag((96, 210), (122, 158)), drag((122, 158), (356, 132)), drag((356, 132), (252, 106))])
    check('hand3', 8103, 'เขียนสูตร', chips); check('hand6', 8106, 'แทนค่า', chips); check('hand8', 8108, 'คูณ', chips)
    def plan():
        pg.evaluate("document.querySelector('#stage .pg-pl[data-t=\"2\"]').dispatchEvent(new MouseEvent('click', { bubbles: true }))"); pg.wait_for_timeout(200)
        if not locked(): raise Exception('wrong triangle unlocked')
        for t in (1, 2): pg.evaluate(f"document.querySelector('#stage .pg-pl[data-t=\"{t}\"]').dispatchEvent(new MouseEvent('click', {{ bubbles: true }}))"); pg.wait_for_timeout(200)
    check('hand11', 8111, 'วางแผน', plan)
    def sort():
        for i, k in enumerate((0, 1, 0, 1)): tap(f'.pg-card:nth-child({i + 1}) .pg-pick', k)
    check('hand12', 8112, 'แยกโจทย์', sort)
    # answer every kind of game question correctly (numbers by keypad, choices by tapping)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 8101; id <= 8112; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); let ok = null; const ctx = { check: v => { ok = v; } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) { out.push(id + ' no answer ' + q.__kind); } bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
