"""ม.2 บทที่ 8 ความเท่ากันทุกประการ (src/grades/m2/m2g.js เกม/บอส · m2gd.js หน้าสอน, v338): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: กระดาษลอกลาย (ลาก หมุน พลิก + รอบที่ทับไม่สนิท)
จับคู่จุดที่สมนัยกัน สร้างสามเหลี่ยม ด.ม.ด. ม.ด.ม. ด.ด.ด. (ลากจุด A ครบสองตำแหน่ง) ด.ด.ม. ได้สองรูป เติมเหตุผลการพิสูจน์ แตะจัดประเภท ชิป
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · ตัวเลือกไม่ซ้ำ มีอย่างน้อย 3 ตัวเลือก
    python3 tests/congruence_m2.py [--touch]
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
    for lid in range(8801, 8817):
        n = lid - 8800
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, s.filter(q => !qIsMatch(q)).every((q, i, t) => !i || qDiff(t[i - 1]) <= qDiff(q)) /* v458: จับคู่อยู่ท้ายเสมอ (matchLast) */]; }}); }})()")
        m = min(x[0] for x in g); res[f'game{n}'] = ('ok ' if m >= 10 and all(x[1] for x in g) else 'ERR ') + str(m)
    def pick():  # every card: try the buttons until the card turns green (wrong ones keep the page locked)
        n = pg.evaluate("document.querySelectorAll('#stage .pg-card').length")
        for i in range(n):
            pg.evaluate("(() => { const b = document.querySelector('#stage .rj1-nx'); if (b && getComputedStyle(b).visibility !== 'hidden') b.click(); })()"); pg.wait_for_timeout(120)  # v504: rjdPick ทีละการ์ด
            nb = pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].querySelectorAll('.pg-pick').length")
            for j in range(nb):
                if pg.evaluate(f"document.querySelectorAll('#stage .pg-card')[{i}].classList.contains('ok')"): break
                tap(f'.pg-card:nth-child({i + 1}) .pg-pick', j)
            if i == 0 and not locked(): raise Exception('unlocked after one card')
    for lid, word in ((8805, 'แตะเลือกสมบัติ'), (8810, 'แยก ม.ด.ม.'), (8812, 'แตะเลือกเงื่อนไข'), (8816, 'ถูกหรือผิด')): check(f'pick{lid - 8800}', lid, word, pick)
    for lid, word in ((8802, 'แขนยาวขึ้น'), (8806, 'ม.ม.ม. ไม่พอ')): check(f'chip{lid - 8800}', lid, word, chips)
    def trace():  # tracing paper: the wrong button first (stays locked), then flip / turn and drag onto the blue shape
        R = pg.evaluate("CGD_TR")
        for i, r in enumerate(R):
            if i == 0:
                tap('.cy-tabs .cy-tab', 2)
                if not locked() or pg.evaluate("document.querySelectorAll('#stage .tg-mi.ok').length"): raise Exception('"not congruent" accepted for a congruent pair')
            if r.get('k', 1) != 1: tap('.cy-tabs .cy-tab', 2)
            else:
                rot, flip = r['r0'], r['f0']
                if flip != r['tF']: tap('.cy-tabs .cy-tab', 1); flip = 1 - flip; rot = (4 - rot) % 4
                while rot != r['tR']: tap('.cy-tabs .cy-tab', 0); rot = (rot + 1) % 4
                drag((116, 146), (336, 150))
            pg.wait_for_timeout(500)
            if pg.evaluate("document.querySelectorAll('#stage .tg-mi.ok').length") != i + 1: raise Exception(f'round {i + 1} not solved')
            if i == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(1300)
    check('trace1', 8801, 'กระดาษลอกลาย', trace)
    def match():
        R = pg.evaluate("CGD_MA")
        for i, r in enumerate(R):
            if i == 0:
                wrong = [c for c in sorted(r['M']) if c != r['M'][0]][0]; pg.locator('#stage .pnd-line.ia .pnd-tile', has_text=wrong).first.click() if not TOUCH else pg.locator('#stage .pnd-line.ia .pnd-tile', has_text=wrong).first.tap(); pg.wait_for_timeout(150)
                if pg.evaluate("document.querySelectorAll('#stage .cgd-slot.ok').length"): raise Exception('wrong letter accepted')
            for c in r['M']: (pg.locator('#stage .pnd-line.ia .pnd-tile', has_text=c).first.click() if not TOUCH else pg.locator('#stage .pnd-line.ia .pnd-tile', has_text=c).first.tap()); pg.wait_for_timeout(150)
            if i == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(2400)
    check('match3', 8803, 'จับคู่จุด', match)
    def build(kind):
        s = pg.evaluate(f"(() => {{ const S = CGD_BUILD.{kind}.sol; return [cgdPx([2, 2.6]), cgdPx(S), cgdPx([S[0], -S[1]])]; }})()")
        drag(s[0], s[1])
        if not locked(): raise Exception('unlocked after one position')
        if pg.evaluate("document.querySelectorAll('#stage .tg-mi.ok').length") != 1: raise Exception('first position not found')
        drag(s[1], s[2])
    for lid, kind, word in ((8807, 'sas', 'แบบ ด.ม.ด.'), (8808, 'asa', 'แบบ ม.ด.ม.'), (8809, 'sss', 'แบบ ด.ด.ด.')): check(f'build{lid - 8800}', lid, word, lambda kind=kind: build(kind))
    def ssa():
        import math
        U = 28; Bx = 50 + 8 * U * math.cos(math.radians(40)); By = 290 - 8 * U * math.sin(math.radians(40)); d = math.sqrt((6 * U) ** 2 - (290 - By) ** 2)
        drag((400, 290), (Bx + d, 290))
        if not locked(): raise Exception('unlocked after one position')
        drag((Bx + d, 290), (Bx - d, 290))
    check('ssa6', 8806, 'ด.ด.ม. ไม่พอ', ssa)
    def proof(keys):
        for i, key in enumerate(keys):
            rows = pg.evaluate(f"CGD_PF.{key}.rows")
            for j, (_, k) in enumerate(rows):
                if i == 0 and j == 0:
                    tap('.cgd-rs .cgd-r', (k + 1) % 7)
                    if pg.evaluate("document.querySelectorAll('#stage .cgd-why.ok').length"): raise Exception('wrong reason accepted')
                tap('.cgd-rs .cgd-r', k)
            if pg.evaluate("document.querySelectorAll('#stage .cgd-why.ok').length") != len(rows): raise Exception('proof not complete')
            if i == 0 and not locked(): raise Exception('unlocked after one proof')
            pg.wait_for_timeout(2300)
    check('proof14a', 8814, 'เติมเหตุผล', lambda: proof(['bow', 'kite'])); check('proof14b', 8814, 'พิสูจน์อีกสองข้อ', lambda: proof(['iso', 'bowA']))
    # every game question mounts with a place to answer; choices are distinct and ≥ 3 (true/false aside)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 8801; id <= 8816; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 4; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); const ctx = { check: () => { } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) out.push(id + ' no answer ' + q.__kind);
        const o = [...bd.querySelectorAll('.opts .btn, .opts button')].map(b => b.textContent.trim()); if (o.length && q.__kind !== 'cgtf' && (o.length < 3 || new Set(o).size !== o.length)) out.push(id + ' opts ' + q.__kind + ' ' + o.join('|'));
        if (typeof q.a === 'number' && !(Number.isFinite(q.a) && q.a > 0)) out.push(id + ' answer ' + q.__kind + ' ' + q.a); bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
