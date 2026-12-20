"""ม.3 บทที่ 1 อสมการเชิงเส้นตัวแปรเดียว (src/grades/m3/m3i.js เกม/บอส · m3id.js หน้าสอน, v342): ทุกหน้าดูภาพเป็นกระดาน (ครบทุกจังหวะ)
ทำให้ดู (ดินสอครบทุกขั้น) ลองทำ (มีข้อจากเกม) ปลดล็อกปุ่มถัดไป · หน้าลงมือเอง: แตะจำนวนที่มากกว่า สร้างเส้นจำนวน (จุดแบ่ง → จุดโปร่ง/ทึบ → ทิศ)
อ่านเส้นจำนวน คูณจำนวนลบแล้วลำดับสลับ ลองแทนค่า เลือกขั้นตอนการแก้ แตะจัดประเภท — ตอบผิดต้องไม่ผ่าน และยังล็อกอยู่จนทำครบ
เกมทุกด่าน ≥ 10 ข้อ เรียงง่าย → ยาก · ทุกข้อมีที่ตอบ · ตัวเลือกไม่ซ้ำ ≥ 3 · คำตอบ “แก้อสมการ” ถูกจริง (แทนค่าตรวจทั้งสองฝั่งของจุดแบ่ง)
    python3 tests/inequality_m3.py [--touch]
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
    for lid in range(3101, 3119):
        n = lid - 3100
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
    for lid, word in ((3102, 'เติมเครื่องหมาย'), (3103, 'สมการหรืออสมการ'), (3104, 'ใช่หรือไม่ใช่'), (3117, 'คำนี้ใช้เครื่องหมาย')): check(f'pick{lid - 3100}', lid, word, pick)
    oks = lambda: pg.evaluate("document.querySelectorAll('#stage .tg-mi.ok').length")
    def after(rnd, wait, single=False):
        if oks() != rnd + 1: raise Exception(f'round {rnd + 1} not solved')
        if rnd == 0 and not single and not locked(): raise Exception('unlocked after one round')
        pg.wait_for_timeout(wait)
    def cmp_():
        for rnd in range(3):
            vs = pg.evaluate("[...document.querySelectorAll('#stage .iqd-c')].map(b => +b.dataset.v)"); big = max(vs)
            tap(f'.iqd-c[data-v="{min(vs)}"]')
            if oks() != rnd: raise Exception('smaller number accepted')
            tap(f'.iqd-c[data-v="{big}"]'); after(rnd, 2100)
    check('cmp1', 3101, 'แตะจำนวนที่มากกว่า', cmp_)
    def line():
        for rnd in range(4):
            a = pg.evaluate("JSON.parse(document.querySelector('#stage [data-ans]').dataset.ans)")
            tapc(f'.iqd-tk[data-v="{a["a"] + 1}"]')
            if pg.evaluate("document.querySelectorAll('#stage .iqd-ch').length"): raise Exception('wrong tick accepted')
            tapc(f'.iqd-tk[data-v="{a["a"]}"]')
            tap(f'.iqd-ch[data-k="{"o" if a["dot"] == "c" else "c"}"]')
            if pg.evaluate("document.querySelectorAll('#stage .iqd-dir').length"): raise Exception('wrong dot accepted')
            tap(f'.iqd-ch[data-k="{a["dot"]}"]')
            tap(f'.iqd-dir[data-k="{"l" if a["dir"] == "r" else "r"}"]')
            if oks() != rnd: raise Exception('wrong direction accepted')
            tap(f'.iqd-dir[data-k="{a["dir"]}"]'); after(rnd, 2600)
    check('line8', 3108, 'สร้างเส้นจำนวน', line)
    def read():
        for rnd in range(4):
            for j in range(4):
                if oks() > rnd: break
                if not pg.evaluate(f"document.querySelectorAll('#stage .iqd-sym')[{j}].disabled"): tap('.iqd-sym', j)
            after(rnd, 2200)
    check('read9', 3109, 'อ่านเส้นจำนวน', read)
    def flip():
        for rnd in range(4):
            tap('.iqd-go'); pg.wait_for_timeout(1200)
            ans = pg.evaluate("document.querySelector('#stage [data-ans]').dataset.ans")
            tap(f'.iqd-sym[data-op="{"<" if ans == ">" else ">"}"]')
            if oks() != rnd: raise Exception('wrong sign accepted')
            tap(f'.iqd-sym[data-op="{ans}"]'); after(rnd, 3000)
    check('flip13', 3113, 'คูณด้วยจำนวนลบ', flip)
    def test_():
        n = pg.evaluate("document.querySelectorAll('#stage .iqd-c').length")
        for j in range(n - 1): tap('.iqd-c:not([disabled])')
        if not locked(): raise Exception('unlocked before every value was tried')
        tap('.iqd-c:not([disabled])')
        if not pg.evaluate("document.querySelectorAll('#stage .iqd-fig circle').length >= " + str(n)): raise Exception('dots not drawn')
    for lid, word in ((3105, 'แตะลองแทนค่า'), (3106, 'ตรวจทีละจำนวน'), (3107, 'หาจุดที่เปลี่ยน'), (3110, 'ระหว่าง 2 กับ 3')): check(f'test{lid - 3100}', lid, word, test_)
    def solve():
        nr = pg.evaluate("document.querySelectorAll('#stage .tg-mi').length")
        for rnd in range(nr):
            for _ in range(20):
                if oks() > rnd: break
                tap('.iqd-op:not([disabled])')
                if nr == 1 and oks() == 0 and not locked(): raise Exception('unlocked before the last step')
            after(rnd, 2800, nr == 1)
    for lid, word in ((3111, 'เลือกขั้นตอน'), (3112, 'เลือกขั้นตอน'), (3113, 'เลือกขั้นตอน (จำนวนลบ)'), (3114, 'เลือกขั้นตอน (วงเล็บ)'), (3116, 'ตัวแปรทั้งสองข้าง')): check(f'solve{lid - 3100}', lid, word, solve)
    # every “แก้อสมการ …” answer really is the solution set: substitute on both sides of the boundary
    bad = pg.evaluate(r"""(() => { const out = []; const dec = s => s.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/ /g, ' ').replace(/−/g, '-');
      const ex = s => s.replace(/(\d|\))\s*(x|\()/g, '$1*$2').replace(/\)\s*(\d)/g, ')*$1').replace(/-\(/g, '-1*(').replace(/-x/g, '-1*x');
      const OPS = ['<=', '>=', '!=', '<', '>'], norm = s => s.replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '!=');
      const split = s => { s = norm(s); for (const o of OPS) { const i = s.indexOf(o); if (i >= 0) return [s.slice(0, i), o, s.slice(i + o.length)]; } return null; };
      const hold = (l, o, r) => o === '<' ? l < r - 1e-9 : o === '>' ? l > r + 1e-9 : o === '<=' ? l <= r + 1e-9 : o === '>=' ? l >= r - 1e-9 : Math.abs(l - r) > 1e-9;
      let n = 0; for (let id = 3111; id <= 3118; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 4; t++) L.game().forEach(q => { const m = dec(String(q.prompt || '')).match(/^แก้อสมการ ([^฀-๿□]+)$/); if (!m) return;
        const P = split(m[1]); if (!P) { out.push(id + ' parse ' + m[1]); return; } const fL = Function('x', 'return ' + ex(P[0])), fR = Function('x', 'return ' + ex(P[2]));
        const k = (() => { const bd = document.createElement('div'); document.body.append(bd); q.mount(bd, { check: () => { } }); const c = bd.querySelectorAll('.opts .opt').length; bd.remove(); return c; })();
        for (let i = 0; i < k; i++) { const bd = document.createElement('div'); document.body.append(bd); let ok = null; q.mount(bd, { check: v => { ok = v; } }); const b = bd.querySelectorAll('.opts .opt')[i], txt = dec(b.textContent.trim()); b.click(); bd.remove(); if (ok !== true) continue;
          n++; const A = split(txt); if (!A || A[0].trim() !== 'x') { out.push(id + ' answer ' + txt); continue; } const v = Function('return ' + A[2].replace(/(\d+)\/(\d+)/, '($1/$2)'))();
          [v - 10, v - 1.37, v - 0.3, v, v + 0.3, v + 1.37, v + 10].forEach(x => { if (x === v && !Number.isInteger(v)) return; const a = hold(fL(x), P[1], fR(x)), b2 = hold(x, A[1], v); if (a !== b2) out.push(id + ' ' + m[1] + ' ⇏ ' + txt + ' @' + x); }); } }); }
      return n < 30 ? ['only ' + n + ' checked'] : [...new Set(out)].slice(0, 4); })()""")
    res['solve'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    bad = pg.evaluate("""(() => { const out = []; for (let id = 3101; id <= 3118; id++) { const L = LESSONS.find(x => x.id === id); for (let t = 0; t < 4; t++) L.game().forEach(q => {
        const bd = document.createElement('div'); document.body.append(bd); try { q.mount(bd, { check: () => { } }); } catch (e) { out.push(id + ' mount ' + e.message); bd.remove(); return; }
        if (!bd.querySelector('.opts, .ans, .mi-ans, .rvl, .numpad, .np, input, button')) out.push(id + ' no answer ' + q.__kind);
        const o = [...bd.querySelectorAll('.opts .opt')].map(b => b.textContent.trim()); if (o.length && q.__kind !== 'iqtf' && (o.length < 3 || new Set(o).size !== o.length)) out.push(id + ' opts ' + q.__kind + ' ' + o.join('|'));
        const txt = bd.textContent + ' ' + String(q.prompt || ''); if (/NaN|undefined|Infinity|[^a-z]-\\d|\\+ −|&amp;/.test(txt)) out.push(id + ' text ' + q.__kind);
        if (typeof q.a === 'number' && !Number.isInteger(q.a)) out.push(id + ' answer ' + q.__kind + ' ' + q.a); bd.remove(); }); } return out.slice(0, 5); })()""")
    res['mount'] = 'ok' if not bad else 'ERR ' + '; '.join(bad)
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:10s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
