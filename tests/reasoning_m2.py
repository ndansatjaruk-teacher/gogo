"""ม.2 บทที่ 10 การให้เหตุผลทางเรขาคณิต (src/grades/m2/m2h.js เกม/บอส · m2hd.js หน้าสอน, v340): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: ภาพลวงตา แตะขั้นตอนการสร้าง 5 แบบ
ลากจุด P (PA = PB) เรียงบทพิสูจน์ เติมเหตุผลสองคอลัมน์ ลากจุดยอดหน้าจั่ว ลากจุด D สี่เหลี่ยมด้านขนาน เส้นช่วย แตะจัดประเภท
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · ตัวเลือกไม่ซ้ำ มีอย่างน้อย 3 ตัวเลือก · จุดตัดของการสร้างถูกต้อง
    python3 tests/reasoning_m2.py [--touch]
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
    for lid in range(9001, 9019):
        n = lid - 9000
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
    for lid, word in ((9001, 'แตะเลือกชนิด'), (9002, 'อ่านถูกหรือผิด'), (9003, 'อุปนัยหรือนิรนัย'), (9004, 'บทกลับจริงหรือไม่'), (9010, 'กำหนดให้ หรือ'), (9011, 'จับคู่ข้อความ'), (9014, 'เลือกเครื่องมือ')): check(f'pick{lid - 9000}', lid, word, pick)
    def look():
        for r in range(3):
            tap('.cy-tabs .cy-tab', r % 3)
            if r == 0 and not locked(): raise Exception('unlocked after one picture')
            pg.wait_for_timeout(2500)
    check('look3', 9003, 'ตาหลอก', look)
    def card(text, sel='.grd-card'):
        i = pg.evaluate(f"[...document.querySelectorAll('#stage {sel}')].findIndex(b => b.textContent.trim() === {text!r})")
        if i < 0: raise Exception('card not found ' + text[:20])
        tap(sel, i)
    def build(kind):
        S = pg.evaluate(f"GR_STEP.{kind}"); fake = pg.evaluate(f"GRD_FAKE.{kind}")
        card(fake)
        if pg.evaluate("document.querySelectorAll('#stage .grd-list li').length"): raise Exception('measuring step accepted')
        card(S[1])
        if pg.evaluate("document.querySelectorAll('#stage .grd-list li').length"): raise Exception('step out of order accepted')
        for j, t in enumerate(S):
            card(t)
            if j == 0 and not locked(): raise Exception('unlocked after one step')
    for lid, kind, word in ((9006, 'cs', 'ยาวเท่ากัน'), (9006, 'pb', 'แบ่งครึ่งส่วน'), (9007, 'ab', 'แบ่งครึ่งมุม'), (9008, 'pp', 'ตั้งฉากที่จุดบน'), (9008, 'pe', 'ตั้งฉากจากจุดภายนอก')): check(f'build{lid - 9000}{kind}', lid, word, lambda kind=kind: build(kind))
    def equi():
        drag((150, 80), (210, 60))
        if not locked(): raise Exception('unlocked after one point')
        drag((210, 60), (210, 110)); drag((210, 110), (210, 160))
    check('equi9', 9009, 'ห่างจาก A และ B', equi)
    def sort(keys):
        for i, k in enumerate(keys):
            S = pg.evaluate(f"GR_SEQ.{k}")
            if i == 0:
                card(S[2])
                if pg.evaluate("document.querySelectorAll('#stage .grd-proof li').length"): raise Exception('line out of order accepted')
            for t in S: card(t)
            if i == 0 and not locked(): raise Exception('unlocked after one proof')
            pg.wait_for_timeout(2300)
    check('sort12', 9012, 'เรียงบทพิสูจน์', lambda: sort(['bow', 'kite']))
    def proof(keys):
        for i, key in enumerate(keys):
            rows = pg.evaluate(f"GRD_PF.{key}.rows")
            for j, (_, k) in enumerate(rows):
                if i == 0 and j == 0:
                    wrong = pg.evaluate(f"[...document.querySelectorAll('#stage .cgd-rs .cgd-r')].findIndex(b => b.dataset.k !== {k!r})"); tap('.cgd-rs .cgd-r', wrong)
                    if pg.evaluate("document.querySelectorAll('#stage .cgd-why.ok').length"): raise Exception('wrong reason accepted')
                idx = pg.evaluate(f"[...document.querySelectorAll('#stage .cgd-rs .cgd-r')].findIndex(b => b.dataset.k === {k!r})"); tap('.cgd-rs .cgd-r', idx)
            if pg.evaluate("document.querySelectorAll('#stage .cgd-why.ok').length") != len(rows): raise Exception('proof not complete')
            if i == 0 and len(keys) > 1 and not locked(): raise Exception('unlocked after one proof')
            pg.wait_for_timeout(2300)
    check('proof13', 9013, 'สองคอลัมน์', lambda: proof(['two1', 'two2'])); check('proof16', 9016, 'พิสูจน์เกี่ยวกับ', lambda: proof(['iso', 'bowp'])); check('proof18', 9018, 'ด้านตรงข้ามเท่ากัน', lambda: proof(['pg']))
    def iso():
        drag((150, 100), (210, 120))
        if not locked(): raise Exception('unlocked after one mission')
        drag((210, 120), (210, 63))
    check('iso15', 9015, 'ลากจุดยอด A', iso)
    def par():
        drag((140, 110), (70, 140))
        if not locked(): raise Exception('unlocked after one mission')
        drag((70, 140), (170, 101)); drag((170, 101), (70, 66))
    check('par18', 9018, 'ลากจุด D', par)
    def zig():
        tap('.cy-tabs .cy-tab', 0)
        if not locked(): raise Exception('unlocked after one mission')
        drag((250, 100), (168, 128))
    check('zig17', 9017, 'ลากจุด E', zig)
    # the compass pictures: the arcs really meet where the construction says
    bad = pg.evaluate("""(() => { const out = []; const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]); const A = [90, 160], B = [330, 160], [Q, P] = grX(A, 150, B, 150); if (Math.abs(P[0] - 210) > 1e-6 || Math.abs(Q[0] - 210) > 1e-6 || Math.abs(d(P, A) - 150) > 1e-6) out.push('pb');
      const X = [120, 210], Y = [300, 210], Z = grX(X, 140, Y, 140).sort((p, q) => p[1] - q[1])[0]; if (Math.abs(Z[0] - 210) > 1e-6) out.push('pp'); return out; })()""")
    res['geometry'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 9001; id <= 9018; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 4; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); const ctx = { check: () => { } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) out.push(id + ' no answer ' + q.__kind);
        const o = [...bd.querySelectorAll('.opts .btn, .opts button')].map(b => b.textContent.trim()); if (o.length && q.__kind !== 'grtf' && (o.length < 3 || new Set(o).size !== o.length)) out.push(id + ' opts ' + q.__kind + ' ' + o.join('|'));
        if (typeof q.a === 'number' && !(Number.isFinite(q.a) && q.a > 0 && Number.isInteger(q.a))) out.push(id + ' answer ' + q.__kind + ' ' + q.a); bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
