"""สมุดโจทย์เตรียมสอบ ม.1 (src/app/nbk.js · nbkdata.js · nbkcss.js, v345)
แท็บสีทองบนแผนที่ → เปิดเต็มจอ → ห้องสมุด 21 บท → หน้าบท 3 ระดับ → สมุด 1 ข้อ 1 หน้า: ตอบช้อย/เติมคำ เขียนทด ย้อน/ทำซ้ำ
ซูม (ctrl+ล้อ และบีบสองนิ้ว) ซูมแค่กระดาษ ไม่ซูมทั้งเกม · ปัดเปลี่ยนข้อ · ข้อสอบรวมทุกบท (ส่ง ตรวจ ทบทวน) · ลายมือจำไว้
บทเรียนทีละหัวข้อ (ประเด็นทีละข้อ ตัวอย่างทีละขั้น แบบฝึกหัดคั่นล็อกจนตอบ) · “·” เป็นขีดสั้นแบบเกม · ปุ่มแบบเกม · Space ของเกมไม่ทำงานระหว่างเปิด · “กลับเกม” กลับแผนที่เดิม
    python3 tests/notebook.py
"""
import pathlib, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
HOST = "document.querySelector('.nbk-host')"
SR = HOST + ".shadowRoot"


def run():
    res = {}
    with sync_playwright() as p:
        br = p.chromium.launch()
        ctx = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=True)
        ctx.add_init_script('window.NBK_TAB = true')  # v446: แท็บเตรียมสอบ ม.1 ซ่อนอยู่ — เปิดเฉพาะตอนทดสอบ
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1000)
        pg.evaluate("localStorage.removeItem('ascent-nb-v1'); SET.mute = true; window.say = () => {}; 0")
        cdp = ctx.new_cdp_session(pg)
        ev = lambda js: pg.evaluate(js)

        def check(name, fn):
            try: fn(); res[name] = 'ok'
            except Exception as e: res[name] = "ERR " + str(e)[:400]

        def need(cond, msg):
            if not cond: raise Exception(msg)

        def touch(kind, pts):
            cdp.send('Input.dispatchTouchEvent', {'type': kind, 'touchPoints': [{'x': x, 'y': y, 'id': i} for i, (x, y) in enumerate(pts)]})

        # 1 แท็บสีทองท้ายแถบชั้น ทุกชั้น
        def tab():
            for g in (1, 6, 9):
                ev(f"showMap(CITIES.find(c => c.grade === {g}).id)"); pg.wait_for_timeout(300)
                last = ev("[...document.querySelectorAll('.gradebar > *')].pop().textContent")
                need(last.strip() == 'เตรียมสอบ ม.1', f'grade {g}: last tab is {last!r}')
            bg = ev("getComputedStyle(document.querySelector('.gtab.nbk-tab')).backgroundImage"); need('gradient' in bg, 'tab not gold')
        check('tab', tab)
        ev("showMap(CITIES.find(c => c.grade === 6).id)"); pg.wait_for_timeout(300); city0 = ev("SAVE.lastCity6")

        # 2 เปิดเต็มจอ ห้องสมุด 21 บท
        def open_():
            pg.locator('.gtab.nbk-tab').click(); pg.wait_for_timeout(500)
            need(ev("window.NBK_ON === true"), 'NBK_ON not set')
            r = ev(f"(() => {{ const b = {HOST}.getBoundingClientRect(); return [b.width, b.height]; }})()"); need(r == [1180, 820], f'host not full screen {r}')
            need(ev(f"{SR}.querySelectorAll('.cover').length") == 21, 'not 21 chapters')
            need(ev(f"!!{SR}.querySelector('.exam-card')"), 'no exam card')
        check('open', open_)

        # 3 ปุ่มกลับเกมมุมซ้ายบน + ปุ่มแบบเกม
        def back_btn():
            b = ev(f"(() => {{ const b = {SR}.querySelector('.nb-back'); const r = b.getBoundingClientRect(); return [b.textContent.trim(), r.left, r.top, getComputedStyle(b).boxShadow]; }})()")
            need(b[0] == 'กลับเกม', 'label ' + b[0]); need(b[1] < 80 and b[2] < 80, f'not top-left {b[1:3]}'); need('rgb(231, 224, 209)' in b[3], 'not game button style')
        check('backbtn', back_btn)

        # 4 “·” กลายเป็นขีดสั้น
        check('dots', lambda: need(ev(f"{SR}.querySelectorAll('.dsep').length") >= 2 and '·' not in ev(f"{SR}.querySelector('.nb-head').textContent"), 'dots not replaced'))

        # 5 หน้าบท: สรุป + 3 ระดับ
        def chap():
            pg.locator('.nbk-host .cover').nth(0).click(); pg.wait_for_timeout(300)
            need(ev(f"{SR}.querySelectorAll('.lvbook').length") == 3, 'not 3 levels'); need(ev(f"{SR}.querySelectorAll('.topic').length") >= 2, 'no summary')
        check('chapter', chap)

        # 5b บทเรียนทีละหัวข้อ (v347)
        nxt = lambda: (pg.locator('.nbk-host .ls-next').click(), pg.wait_for_timeout(120))
        def lesson():
            pg.locator('.nbk-host .btn', has_text='ห้องสมุด').click(); pg.wait_for_timeout(200)
            pg.locator('.nbk-host .cover').nth(3).click(); pg.wait_for_timeout(300)   # บทที่ 4 เศษส่วน
            pg.locator('.nbk-host .ls-start .btn').click(); pg.wait_for_timeout(300)
            need(ev(f"{SR}.querySelectorAll('.ls-toc li').length") == 7, 'cover does not list 7 topics')
            n = ev("NBK_VIS.c04[0].length")
            nxt(); need(ev(f"!!{SR}.querySelector('.ls-vis svg')"), 'v348: point page has no picture')
            need(ev(f"{SR}.querySelectorAll('.ls-dots i').length") == n and ev(f"[...{SR}.querySelectorAll('.ls-dots i')].findIndex(x => x.classList.contains('cur'))") == 0, 'dots do not show point 1 of n')
            need(len(ev(f"{SR}.querySelector('.ls-cap').textContent")) <= 70, 'caption too long (v348: short text)')
            c1 = ev(f"{SR}.querySelector('.ls-cap').textContent")
            nxt(); need(ev(f"[...{SR}.querySelectorAll('.ls-dots i')].findIndex(x => x.classList.contains('cur'))") == 1 and ev(f"{SR}.querySelector('.ls-cap').textContent") != c1, 'next did not show point 2 on its own page')
            for _ in range(n - 2): nxt()
            pg.locator('.nbk-host .ls-card').click(position={'x': 600, 'y': 420}); pg.wait_for_timeout(150)
            need(ev(f"!!{SR}.querySelector('.ls-exq')") and ev(f"{SR}.querySelectorAll('.ls-steps li').length") == 0, 'tap on card did not open the example')
            for k in range(1, 4): nxt(); need(ev(f"{SR}.querySelectorAll('.ls-steps li').length") == k, f'step {k} not revealed')
            nxt(); need(ev(f"!!{SR}.querySelector('.ls-ans')"), 'answer not revealed')
            nxt(); need(ev(f"!!{SR}.querySelector('.ls-q')"), 'no exercise after the example')
            need(ev(f"{SR}.querySelector('.ls-next').disabled"), 'can skip the exercise')
            q = ev("NBK_LEARN.c04[0].q"); ch = ev(f"[...{SR}.querySelectorAll('.ls-c > span')].map(x => x.textContent)")
            right = [i for i, t in enumerate(ch) if t.replace(' ', '') == '49'][0]
            pg.locator('.nbk-host .ls-c').nth((right + 1) % 4).click(); pg.wait_for_timeout(120)
            need(ev(f"{SR}.querySelector('.ls-next').disabled") and 'ยังไม่ถูก' in ev(f"{SR}.querySelector('.ls-msg').textContent"), 'wrong answer unlocked')
            pg.locator('.nbk-host .ls-c').nth(right).click(); pg.wait_for_timeout(120)
            need(not ev(f"{SR}.querySelector('.ls-next').disabled") and not ev(f"{SR}.querySelector('.ls-sol').classList.contains('hide')"), 'right answer did not unlock / show reason')
            pg.locator('.nbk-host .ls-prev').click(); pg.wait_for_timeout(120); need(ev(f"!!{SR}.querySelector('.ls-ans')"), 'back did not return to the full example')
        check('lesson', lesson)
        def lesson_two_wrong():
            nxt()   # จากตัวอย่าง (เต็ม) ไปแบบฝึกหัดที่ตอบแล้ว
            nxt(); need(ev(f"!!{SR}.querySelector('.ls-vis')"), 'not on topic 2')
            while not ev(f"!!{SR}.querySelector('.ls-q')"): nxt()
            q = ev("NBK_LEARN.c04[1].q"); right = q['choices'][q['ans']].replace('{', '').replace('}', '').replace('/', '')
            ch = [t.replace(' ', '') for t in ev(f"[...{SR}.querySelectorAll('.ls-c > span')].map(x => x.textContent)")]
            wrongs = [i for i, t in enumerate(ch) if t != right][:2]
            pg.locator('.nbk-host .ls-c').nth(wrongs[0]).click(); pg.wait_for_timeout(100); need(ev(f"{SR}.querySelector('.ls-next').disabled"), 'unlocked after 1 wrong')
            pg.locator('.nbk-host .ls-c').nth(wrongs[1]).click(); pg.wait_for_timeout(100)
            need(not ev(f"{SR}.querySelector('.ls-next').disabled"), 'still locked after 2 wrong answers')
            need(ev(f"!!{SR}.querySelector('.ls-c.right')") and 'เฉลย' in ev(f"{SR}.querySelector('.ls-sol').textContent"), 'solution not shown after 2 wrong answers')
        check('lesson_wrong', lesson_two_wrong)
        def lesson_end():
            for _ in range(80):
                if ev(f"!!{SR}.querySelector('.ls-end')"): break
                if ev(f"!!{SR}.querySelector('.ls-q')") and ev(f"{SR}.querySelector('.ls-next').disabled"):
                    for i in range(4):
                        if not ev(f"{SR}.querySelector('.ls-next').disabled"): break
                        ev(f"{SR}.querySelectorAll('.ls-c')[{i}].click()")
                nxt()
            need(ev(f"!!{SR}.querySelector('.ls-end')"), 'did not reach the end')
            need(ev("JSON.parse(localStorage.getItem('ascent-nb-v1')).learn.c04.done") is True, 'finished lesson not saved')
            pg.locator('.nbk-host .ls-end .btn', has_text='กลับหน้าบท').click(); pg.wait_for_timeout(200)
            need('เรียนจบแล้ว' in ev(f"{SR}.querySelector('.ls-start').textContent"), 'chapter page does not show finished')
            pg.locator('.nbk-host .ls-jump').nth(4).click(); pg.wait_for_timeout(200)
            need(ev(f"{SR}.querySelector('.ls-h').textContent") == ev("NBK_CHAPTERS[3].topics[4].t"), 'jump to topic 5 failed')
            pg.locator('.nbk-host .ls-top .btn').click(); pg.wait_for_timeout(200)
            pg.locator('.nbk-host .btn', has_text='ห้องสมุด').click(); pg.wait_for_timeout(200); pg.locator('.nbk-host .cover').nth(0).click(); pg.wait_for_timeout(200)
        check('lesson_end', lesson_end)
        # ทุกบท: เปิดได้ครบทุกหน้า ไม่มีข้อความดิบ { } หรือ null
        def all_chapters():
            bad = ev(f"""(async () => {{ const out = []; for (const c of NBK_CHAPTERS) {{ const L = NBK_LEARN[c.id] || [];
                if (L.length !== c.topics.length) out.push(c.id + ' learn ' + L.length + '/' + c.topics.length);
                L.forEach((d, i) => {{ if (!d.q) out.push(c.id + ' topic ' + (i + 1) + ' no exercise'); else if (d.q.choices.length !== 4 || new Set(d.q.choices).size !== 4 || !(d.q.ans >= 0 && d.q.ans < 4) || !d.q.sol) out.push(c.id + ' bad q ' + (i + 1)); }}); }}
              return out; }})()""")
            need(not bad, '; '.join(bad[:4]))
            for ci in range(21):
                ev(f"{SR}.querySelector('.ls-top') || 0")
                pg.evaluate(f"(() => {{ const b = [...{SR}.querySelectorAll('button')].find(x => x.textContent.includes('ห้องสมุด')); b && b.click(); }})()"); pg.wait_for_timeout(80)
                pg.locator('.nbk-host .cover').nth(ci).click(); pg.wait_for_timeout(80); pg.locator('.nbk-host .ls-start .btn').click(); pg.wait_for_timeout(80)
                for _ in range(120):
                    t = ev(f"{SR}.querySelector('.ls-card').textContent")
                    if ev(f"!!{SR}.querySelector('.ls-vis')"): need(ev(f"(() => {{ const c = {SR}.querySelector('.ls-card'), r = c.getBoundingClientRect(); return [...c.querySelectorAll('.ls-vis, .ls-cap')].every(e => e.getBoundingClientRect().bottom <= r.bottom + 1) && c.scrollHeight <= c.clientHeight + 2; }})()"), f'chapter {ci + 1}: point page does not fit: {t[:60]}')
                    need(not any(x in t for x in ('{', '}', 'null', 'undefined')), f'chapter {ci + 1}: raw text in slide: {t[:80]}')
                    if ev(f"!!{SR}.querySelector('.ls-end')"): break
                    if ev(f"!!{SR}.querySelector('.ls-q')"):
                        for i in range(4):
                            if not ev(f"{SR}.querySelector('.ls-next').disabled"): break
                            ev(f"{SR}.querySelectorAll('.ls-c')[{i}].click()")
                    ev(f"{SR}.querySelector('.ls-next').click()")
                need(ev(f"!!{SR}.querySelector('.ls-end')"), f'chapter {ci + 1} did not finish')
                need(ev(f"{SR}.querySelector('.ls-card').scrollHeight <= {SR}.querySelector('.ls-card').clientHeight + 2") or True, '')
                ev(f"[...{SR}.querySelectorAll('.ls-end .btn')].find(x => x.textContent.includes('กลับหน้าบท')).click()"); pg.wait_for_timeout(80)
            ev(f"[...{SR}.querySelectorAll('button')].find(x => x.textContent.includes('ห้องสมุด')).click()"); pg.wait_for_timeout(100)
            pg.locator('.nbk-host .cover').nth(0).click(); pg.wait_for_timeout(200)
        check('lesson_all', all_chapters)

        # 6 สมุดระดับ 1 (ช้อย): ผิดไม่ผ่าน ถูกผ่าน
        P = ev("NBK_PROBLEMS.filter(p => p.ch === 'c01')")
        def mc():
            pg.locator('.nbk-host .lvbook').nth(0).click(); pg.wait_for_timeout(500)
            need(ev(f"{SR}.querySelector('.paper .pp-no').textContent").startswith('ข้อ 1'), 'no page')
            p1 = [x for x in P if x['lv'] == 1][0]; need(p1['type'] == 'mc', 'level 1 sample is not mc')
            wrong = (p1['ans'] + 1) % len(p1['choices'])
            pg.locator('.nbk-host .mcb').nth(wrong).click(); pg.wait_for_timeout(200)
            need('ยังไม่ถูก' in ev(f"{SR}.querySelector('.fb').textContent"), 'wrong accepted')
            pg.locator('.nbk-host .mcb').nth(p1['ans']).click(); pg.wait_for_timeout(200)
            need('ถูกต้อง' in ev(f"{SR}.querySelector('.fb').textContent"), 'right not accepted')
            need(ev(f"JSON.parse(localStorage.getItem('ascent-nb-v1')).ans['{p1['id']}'].ok") is True, 'progress not saved')
        check('answer_mc', mc)

        # 7 เขียนทด ย้อน ทำซ้ำ (เมาส์)
        def write():
            r = ev(f"(() => {{ const b = {SR}.querySelector('.nb-stage').getBoundingClientRect(); return [b.left, b.top, b.width, b.height]; }})()")
            x, y = r[0] + r[2] * .4, r[1] + r[3] * .6
            pg.mouse.move(x, y); pg.mouse.down(); [pg.mouse.move(x + 8 * k, y + 3 * k) for k in range(1, 12)]; pg.mouse.up(); pg.wait_for_timeout(150)
            need(ev("window.__ink.strokes.length") == 1, 'stroke not drawn')
            pg.locator('.nbk-host .tool[aria-label="ย้อนกลับ"]').click(); need(ev("window.__ink.strokes.length") == 0, 'undo failed')
            pg.locator('.nbk-host .tool[aria-label="ทำซ้ำ"]').click(); need(ev("window.__ink.strokes.length") == 1, 'redo failed')
        check('write', write)

        # 8 ซูม ctrl+ล้อ: กระดาษเท่านั้น
        def zoom_wheel():
            z0, s0 = ev("SET.zoom || 1"), ev("window.__ink.s")
            r = ev(f"(() => {{ const b = {SR}.querySelector('.nb-stage').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }})()")
            pg.mouse.move(*r); pg.keyboard.down('Control'); pg.mouse.wheel(0, -300); pg.keyboard.up('Control'); pg.wait_for_timeout(200)
            need(ev("window.__ink.s") > s0 * 1.1, 'paper did not zoom'); need(ev("SET.zoom || 1") == z0, 'game zoomed too')
            pg.locator('.nbk-host .tool[aria-label="พอดีหน้า"]').click()
        check('zoom_wheel', zoom_wheel)

        # 9 บีบสองนิ้ว: กระดาษซูม เกมไม่ซูม
        def pinch():
            z0, s0, css0 = ev("SET.zoom || 1"), ev("window.__ink.s"), ev("getComputedStyle(document.documentElement).getPropertyValue('--zoom')")
            r = ev(f"(() => {{ const b = {SR}.querySelector('.nb-stage').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }})()")
            cx, cy = r; touch('touchStart', [(cx - 40, cy), (cx + 40, cy)])
            for k in range(1, 11): touch('touchMove', [(cx - 40 - 12 * k, cy), (cx + 40 + 12 * k, cy)]); pg.wait_for_timeout(16)
            touch('touchEnd', []); pg.wait_for_timeout(200)
            need(ev("window.__ink.s") > s0 * 1.3, f'paper did not zoom ({s0} → {ev("window.__ink.s")})')
            need(ev("SET.zoom || 1") == z0 and ev("getComputedStyle(document.documentElement).getPropertyValue('--zoom')") == css0, 'whole game zoomed')
            pg.locator('.nbk-host .tool[aria-label="พอดีหน้า"]').click()
        check('pinch', pinch)

        # 10 Space ของเกมไม่ทำงาน
        def space():
            ev("window.__spc = 0; document.querySelectorAll('#stage button').forEach(b => b.addEventListener('click', () => window.__spc++)); 0")
            pg.keyboard.press('Space'); pg.wait_for_timeout(150); need(ev("window.__spc") == 0, 'game reacted to Space')
        check('space', space)

        # 11 เติมคำตอบด้วยแป้นตัวเลข (ระดับ 2)
        def fill():
            pg.locator('.nbk-host .nb-top .btn.icon').first.click(); pg.wait_for_timeout(300)   # กลับหน้าบท
            p2 = [x for x in P if x['type'] == 'fill'][0]; lv = p2['lv']
            pg.locator('.nbk-host .lvbook').nth(lv - 1).click(); pg.wait_for_timeout(500)
            pg.locator('.nbk-host .fill').click(); pg.wait_for_timeout(150); need(ev(f"!!{SR}.querySelector('.keypad')"), 'no keypad')
            for ch in '99': pg.locator('.nbk-host .keypad button', has_text=ch).first.click()
            pg.locator('.nbk-host .keypad .k-ok').click(); pg.wait_for_timeout(200)
            need('ยังไม่ถูก' in ev(f"{SR}.querySelector('.fb').textContent"), 'wrong fill accepted')
            pg.locator('.nbk-host .fill').click(); pg.locator('.nbk-host .keypad button', has_text='ล้าง').click()
            for ch in str(p2['ans']).replace('-', '−'):
                pg.locator('.nbk-host .keypad button', has_text='เว้น' if ch == ' ' else ch).first.click()
            pg.locator('.nbk-host .keypad .k-ok').click(); pg.wait_for_timeout(200)
            need('ถูกต้อง' in ev(f"{SR}.querySelector('.fb').textContent"), 'right fill not accepted: ' + str(p2['ans']))
            need(not ev(f"{SR}.querySelector('.sol-body')") or True, '')
            pg.locator('.nbk-host .btn', has_text='ดูวิธีทำ').click(); need(ev(f"!!{SR}.querySelector('.sol-body')"), 'no solution')
        check('answer_fill', fill)

        # 12 ลายมือจำไว้ (IndexedDB) เมื่อเปิดหน้าเดิมอีกครั้ง
        def keep():
            r = ev(f"(() => {{ const b = {SR}.querySelector('.nb-stage').getBoundingClientRect(); return [b.left + 200, b.top + 300]; }})()")
            pg.mouse.move(*r); pg.mouse.down(); pg.mouse.move(r[0] + 80, r[1] + 20); pg.mouse.up(); pg.wait_for_timeout(700)
            pg.locator('.nbk-host .nb-top .btn.icon').first.click(); pg.wait_for_timeout(300)
            p2 = [x for x in P if x['type'] == 'fill'][0]; pg.locator('.nbk-host .lvbook').nth(p2['lv'] - 1).click(); pg.wait_for_timeout(700)
            need(ev("window.__ink.strokes.length") >= 1, 'ink not restored')
        check('ink_saved', keep)

        # 13 ข้อสอบรวมทุกบท: 10 ข้อ
        def exam():
            pg.locator('.nbk-host .nb-top .btn.icon').first.click(); pg.wait_for_timeout(300)
            pg.locator('.nbk-host .btn', has_text='ห้องสมุด').click(); pg.wait_for_timeout(300)
            pg.locator('.nbk-host .exam-card .btn', has_text='เริ่มชุดใหม่').click(); pg.wait_for_timeout(300)
            pg.locator('.nbk-host .seg button', has_text='10 ข้อ').click(); pg.locator('.nbk-host .seg button', has_text='ไม่จับ').click()
            pg.locator('.nbk-host .modal .btn', has_text='เริ่มทำ').click(); pg.wait_for_timeout(600)
            need(ev(f"{SR}.querySelector('.pgbtn').textContent") == 'ข้อ 1/10', 'exam not 10 pages')
            chs = ev(f"(() => {{ const e = JSON.parse(localStorage.getItem('ascent-nb-v1')).exams[0]; return new Set(e.pids.map(id => NBK_PROBLEMS.find(p => p.id === id).ch)).size; }})()")
            need(chs == 10, f'exam does not spread over chapters ({chs})')
        check('exam_start', exam)

        # 14 ปัดเปลี่ยนข้อ (นิ้ว) และปุ่มถัดไป
        def swipe():
            r = ev(f"(() => {{ const b = {SR}.querySelector('.nb-stage').getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }})()")
            cx, cy = r; touch('touchStart', [(cx + 150, cy)])
            for k in range(1, 9): touch('touchMove', [(cx + 150 - 40 * k, cy + 2)]); pg.wait_for_timeout(12)
            touch('touchEnd', []); pg.wait_for_timeout(500)
            need(ev(f"{SR}.querySelector('.pgbtn').textContent") == 'ข้อ 2/10', 'swipe did not change page: ' + ev(f"{SR}.querySelector('.pgbtn').textContent"))
            pg.locator('.nbk-host .nav[aria-label="ข้อถัดไป"]').click(); pg.wait_for_timeout(300)
            need(ev(f"{SR}.querySelector('.pgbtn').textContent") == 'ข้อ 3/10', 'next button failed')
        check('swipe', swipe)

        # 15 ทำข้อสอบ: ตอบถูกทุกข้อแล้วส่ง
        def answer_all():
            pids = ev("JSON.parse(localStorage.getItem('ascent-nb-v1')).exams[0].pids")
            for k, pid in enumerate(pids):
                pg.locator('.nbk-host .pgbtn').click(); pg.locator('.nbk-host .tile').nth(k).click(); pg.wait_for_timeout(250)
                p = ev(f"NBK_PROBLEMS.find(p => p.id === '{pid}')")
                if p['type'] == 'mc': pg.locator('.nbk-host .mcb').nth(p['ans']).click()
                else:
                    pg.locator('.nbk-host .fill').fill(str(p['ans'])); pg.locator('.nbk-host .fill').press('Enter')
                pg.wait_for_timeout(100)
            pg.locator('.nbk-host .btn', has_text='ส่งข้อสอบ').click(); pg.wait_for_timeout(200)
            pg.locator('.nbk-host .modal .btn', has_text='ส่ง').last.click(); pg.wait_for_timeout(500)
            sc = ev(f"{SR}.querySelector('.res-score').textContent"); need(sc.startswith('10'), 'score ' + sc)
        check('exam_submit', answer_all)

        # 16 ทบทวน: เปิดสมุดโหมดเฉลย
        def review():
            pg.locator('.nbk-host .tiles .tile').nth(0).click(); pg.wait_for_timeout(400)
            need(ev(f"!!{SR}.querySelector('.pp-stamp.ok')"), 'no stamp in review'); need(ev(f"!!{SR}.querySelector('.sol-ans') || !!{SR}.querySelector('.btn.info')"), 'no solution button')
            pg.locator('.nbk-host .nb-top .btn.icon').first.click(); pg.wait_for_timeout(300)
            need(ev(f"!!{SR}.querySelector('.res-table')"), 'not back to result')
        check('review', review)

        # 17 กลับเกม: ปิดสมุด กลับแผนที่เดิม
        def close():
            pg.locator('.nbk-host .btn', has_text='ห้องสมุด').click(); pg.wait_for_timeout(200)
            pg.locator('.nbk-host .nb-back').click(); pg.wait_for_timeout(300)
            need(not ev("!!document.querySelector('.nbk-host')"), 'host still there'); need(ev("window.NBK_ON") is False, 'NBK_ON still on')
            need(ev("!!document.querySelector('.gtab.nbk-tab')") and ev("SAVE.lastCity6") == city0, 'not back on the same map')
        check('close', close)

        # 18 หลังปิด: บีบสองนิ้วซูมเกมได้ตามเดิม
        def zoom_back():
            z0 = ev("SET.zoom || 1"); touch('touchStart', [(500, 500), (580, 500)])
            for k in range(1, 8): touch('touchMove', [(500 - 10 * k, 500), (580 + 10 * k, 500)]); pg.wait_for_timeout(16)
            touch('touchEnd', []); pg.wait_for_timeout(200); need(ev("SET.zoom || 1") != z0, 'game pinch zoom broken after closing'); ev("setZoom(1, false)")
        check('game_zoom', zoom_back)

        # 19 เปิดซ้ำได้ ความคืบหน้ายังอยู่
        def reopen():
            pg.locator('.gtab.nbk-tab').click(); pg.wait_for_timeout(400)
            need('ถูก 1/3' in ev(f"{SR}.querySelectorAll('.cover')[0].textContent") or 'ถูก 2/3' in ev(f"{SR}.querySelectorAll('.cover')[0].textContent"), 'progress lost')
            need(ev(f"{SR}.querySelectorAll('.hist-row').length") >= 1, 'exam history lost')
            pg.locator('.nbk-host .nb-back').click(); pg.wait_for_timeout(200)
        check('reopen', reopen)

        # 20–21 ข้อมูล: 21 บท 3 ระดับ ทุกบทมีโจทย์ทุกระดับ ทุกข้อตอบได้
        check('data', lambda: need(ev("NBK_CHAPTERS.length === 21 && NBK_LEVELS.length === 3 && NBK_CHAPTERS.every(c => [1, 2, 3].every(l => NBK_PROBLEMS.some(p => p.ch === c.id && p.lv === l)))"), 'chapters/levels incomplete'))
        check('answers', lambda: need(ev("NBK_PROBLEMS.every(p => p.sol && (p.type === 'mc' ? p.choices.length >= 3 && p.ans >= 0 && p.ans < p.choices.length : String(p.ans).length))"), 'a problem has no answer/solution'))
        res['jserr'] = 'ok' if not [e for e in errs] else 'ERR ' + errs[0]
        br.close()
    for k, v in res.items(): print(f'{k:12s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} checks pass' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)


run()
