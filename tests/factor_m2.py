"""ม.2 บทที่ 11 การแยกตัวประกอบของพหุนามดีกรีสอง (src/grades/m2/m2f.js เกม/บอส · m2fd.js หน้าสอน, v341): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: แผ่นพีชคณิต ตารางคู่จำนวน ห.ร.ม. แยกพจน์กลาง
จัดพจน์/ลบวงเล็บ/ตารางคูณ (ของบทที่ 6) ชิปรูปพื้นที่ แตะจัดประเภท
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · ตัวเลือกไม่ซ้ำ ≥ 3 · ตัวเลือกที่ถูกกระจายกลับได้พหุนามโจทย์จริง
    python3 tests/factor_m2.py [--touch]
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
    for lid in range(9101, 9119):
        n = lid - 9100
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
    for lid, word in ((9105, 'อยู่ในรูปการแยก'), (9115, 'ใช่กำลังสองสมบูรณ์'), (9117, 'เลือกวิธีหลัก')): check(f'pick{lid - 9100}', lid, word, pick)
    for lid, word in ((9114, 'กำลังสองสมบูรณ์'), (9116, 'ตัดมุม')): check(f'chip{lid - 9100}', lid, word, chips)
    def taps(sel, wait):
        for rnd in range(4):
            n = pg.evaluate(f"document.querySelectorAll('#stage {sel}:not([disabled])').length")
            if not n: break
            for _ in range(n): pg.locator(f'#stage {sel}:not([disabled])').first.click() if not TOUCH else pg.locator(f'#stage {sel}:not([disabled])').first.tap(); pg.wait_for_timeout(150)
            if rnd == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(wait)
    def sort():
        while pg.evaluate("document.querySelectorAll('#stage .pnd-tiles .pnd-tile:not([disabled])').length"):
            k = pg.evaluate("document.querySelector('#stage .pnd-tiles .pnd-tile:not([disabled])').dataset.k"); bi = pg.evaluate(f"[...document.querySelectorAll('#stage .pnd-bin')].findIndex(b => b.dataset.k === {k!r})")
            pg.locator('#stage .pnd-tiles .pnd-tile:not([disabled])').first.click() if not TOUCH else pg.locator('#stage .pnd-tiles .pnd-tile:not([disabled])').first.tap(); pg.wait_for_timeout(150); tap('.pnd-bin', bi)
        pg.wait_for_timeout(1800)
    check('sort1', 9101, 'จัดพจน์', sort)
    check('minus2', 9102, 'ลบพหุนาม', lambda: taps('.pnd-line.ia .pnd-tile', 2000))
    check('box3', 9103, 'คูณทีละช่อง', lambda: taps('.pnd-cell', 2200)); check('box4', 9104, 'กระจายสองวงเล็บ', lambda: taps('.pnd-cell', 2200)); check('box11', 9111, 'ตรวจด้วยการกระจาย', lambda: taps('.pnd-cell', 2200))
    oks = lambda: pg.evaluate("document.querySelectorAll('#stage .tg-mi.ok').length")
    def until(sel, rounds, wait, pre=0):
        for rnd in range(rounds):
            nb = pg.evaluate(f"document.querySelectorAll('#stage {sel}').length")
            for j in range(nb):
                if oks() > rnd: break
                if pg.evaluate(f"document.querySelectorAll('#stage {sel}')[{j}].disabled"): continue
                tap(sel, j)
                if pre: pg.wait_for_timeout(pre)
            if oks() != rnd + 1: raise Exception(f'round {rnd + 1} not solved')
            if rnd == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(wait)
    def tiles():
        for rnd, (b, c) in enumerate(((5, 6), (8, 12), (7, 10))):
            labels = pg.evaluate("[...document.querySelectorAll('#stage .cy-tabs .cy-tab')].map(x => x.textContent)")
            right = [i for i, t in enumerate(labels) if sum(int(v) for v in t.split('×')) == b][0]; wrong = [i for i in range(len(labels)) if i != right][0]
            tap('.cy-tabs .cy-tab', wrong)
            if oks() != rnd: raise Exception('wrong pair accepted')
            tap('.cy-tabs .cy-tab', right)
            if oks() != rnd + 1: raise Exception('right pair not accepted')
            if rnd == 0 and not locked(): raise Exception('unlocked after one round')
            pg.wait_for_timeout(2400)
    check('tiles9', 9109, 'ต่อแผ่น', tiles)
    for lid, word, n in ((9110, 'ลองคู่จำนวน', 3), (9111, 'ลองคู่จำนวน', 3), (9112, 'หลายคู่', 2)): check(f'pairs{lid - 9100}', lid, word, lambda n=n: until('.fcd-grid .fcd-pr', n, 2800))
    for lid, word in ((9106, 'แตะตัวประกอบที่ซ้ำ'), (9107, 'หา ห.ร.ม.')): check(f'gcf{lid - 9100}', lid, word, lambda: until('.pnd-line.ia .fcd-f', 2, 2800))
    check('split13', 9113, 'แยกพจน์กลาง', lambda: until('.pnd-line.ia .pnd-tile', 2, 3000, 2400))
    # every right choice really multiplies back to the question's polynomial (spot check by substitution): find the right button by tapping each on a fresh copy
    bad = pg.evaluate(r"""(() => { const out = []; const val = (s, x) => { try { const e = s.replace(/\u00a0/g, ' ').replace(/−/g, '-').replace(/x²/g, '(x*x)').replace(/\)²/g, ')**2').replace(/x³/g, '(x*x*x)').replace(/(\d)\(/g, '$1*(').replace(/(\d|\))(x|\()/g, '$1*$2').replace(/\)\(/g, ')*(').replace(/x\(/g, 'x*(').replace(/\)(\d)/g, ')*$1').replace(/\)x/g, ')*x').replace(/-\(/g, '-1*(').replace(/(\d) \(/g, '$1*('); return Function('x', 'return ' + e)(x); } catch (_) { return NaN; } };
      let n = 0; for (let id = 9106; id <= 9117; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 3; t++) L.game().forEach(q => { const m = String(q.prompt || '').replace(/<[^>]+>/g, '').match(/^แยกตัวประกอบ (.+?)( ให้สมบูรณ์)?$/); if (!m) return; m[1] = m[1].replace(/\s*[\u0e00-\u0e7f].*$/, ''); if (/[a-wyz]/.test(m[1])) return;
        const k = (() => { const bd = document.createElement('div'); document.body.append(bd); q.mount(bd, { check: () => { } }); const c = bd.querySelectorAll('.opts .btn, .opts button').length; bd.remove(); return c; })();
        for (let i = 0; i < k; i++) { const bd = document.createElement('div'); document.body.append(bd); let ok = null; q.mount(bd, { check: v => { ok = v; } }); const b = bd.querySelectorAll('.opts .btn, .opts button')[i], txt = b.textContent.trim(); b.click(); bd.remove(); if (/[\u0e00-\u0e7f]/.test(txt)) continue;
          if (ok === true || ok === 1) { n++; [2, 3, -1.5].forEach(x => { const A = val(m[1], x), B = val(txt, x); if (!(Math.abs(A - B) < 1e-6)) out.push(id + ' ' + m[1] + ' ≠ ' + txt + ' @' + x + ' ' + A + '/' + B); }); } } }); } return n < 20 ? ['only ' + n + ' checked'] : [...new Set(out)].slice(0, 4); })()""")
    res['algebra'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 9101; id <= 9118; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 4; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); const ctx = { check: () => { } }; document.body.append(bd); try { q.mount(bd, ctx); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        const r = bd.querySelector('.rvl, .opts, .ans, .mi-ans'); if (!r) out.push(id + ' no answer ' + q.__kind);
        const o = [...bd.querySelectorAll('.opts .btn, .opts button')].map(b => b.textContent.trim()); if (o.length && q.__kind !== 'fctf' && (o.length < 3 || new Set(o).size !== o.length)) out.push(id + ' opts ' + q.__kind + ' ' + o.join('|'));
        if (typeof q.a === 'number' && !(Number.isFinite(q.a) && Number.isInteger(q.a))) out.push(id + ' answer ' + q.__kind + ' ' + q.a); bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
