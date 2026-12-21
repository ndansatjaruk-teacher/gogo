"""ป.6 จัดเรียงหน้าสอนใหม่ทีละบท (v279 ขึ้นไป · src/grades/p6/p6*d.js): ทุกหน้าดูภาพเป็นกระดานครู (กดทีละขั้นจนครบ) ทำให้ดู (ดินสอทีละขั้นจนจบ)
ลองทำ (ข้อแบบเดียวกับเกม) ปลดล็อกปุ่มถัดไป · ไม่เหลือการ์ดรู้จัก ตัวอย่างตัวหนังสือ หรือหน้าปุ่ม + − / กดทีละขั้น · หน้าลงมือเอง (แตะชิป ลากระบาย
แตะเครื่องหมาย) ทำงาน · เกมแต่ละด่าน ≥ 8 ข้อ เรียงง่าย → ยาก (บทที่ 1 ใช้ tests/hcf_p6.py)
    python3 tests/reorg_p6.py --ch 2 [--touch]
    python3 tests/reorg_p6.py --p5 1 [--touch]   (ป.5 บทที่ 1)
    python3 tests/reorg_p6.py --p3 1 [--touch]   (ป.3 บทที่ 1)
"""
import os, sys, pathlib
from playwright.sync_api import sync_playwright
TOUCH = '--touch' in sys.argv
CH = int(sys.argv[sys.argv.index('--ch') + 1]) if '--ch' in sys.argv else 2
if '--p5' in sys.argv: CH = 50 + int(sys.argv[sys.argv.index('--p5') + 1])  # ป.5 บทที่ n (v288 ขึ้นไป · src/grades/p5/p5*d.js)
if '--p3' in sys.argv: CH = 30 + int(sys.argv[sys.argv.index('--p3') + 1])  # ป.3 บทที่ n (v296 ขึ้นไป · src/grades/p3/p3*d.js)
if '--p2' in sys.argv: CH = 60 + int(sys.argv[sys.argv.index('--p2') + 1])  # ป.2 บทที่ n (v309 ขึ้นไป · src/grades/p2/p2*d.js)
if '--p1' in sys.argv: CH = 80 + int(sys.argv[sys.argv.index('--p1') + 1])  # ป.1 บทที่ n (v320 ขึ้นไป · src/grades/p1/p1*d.js)
RANGE = {2: (731, 742), 3: (751, 760), 4: (771, 785), 5: (791, 795), 6: (801, 815), 7: (821, 832), 8: (841, 852), 9: (861, 868), 10: (871, 876), 51: (501, 530), 52: (541, 562), 53: (571, 582), 54: (591, 596), 55: (601, 614), 56: (621, 628), 57: (631, 650), 58: (661, 672), 31: (101, 106), 32: (111, 118), 33: (1201, 1211), 34: (1221, 1224), 35: (1341, 1345), 36: (1361, 1370), 37: (1381, 1389), 38: (1301, 1309), 39: (1321, 1331), 40: (1241, 1252), 41: (1261, 1270), 42: (1281, 1291), 43: (1401, 1406), 61: (41, 52), 62: (61, 73), 63: (81, 88), 64: (901, 910), 65: (921, 932), 66: (941, 952), 67: (961, 969), 68: (981, 989), 69: (1001, 1005), 70: (1021, 1025), 71: (1041, 1043), 81: (1, 13), 82: (21, 27), 83: (31, 38), 84: (201, 208), 85: (211, 219), 86: (231, 233), 87: (241, 247), 88: (251, 254), 89: (261, 268), 90: (271, 280), 91: (291, 298), 92: (301, 305), 93: (311, 319), 94: (331, 339)}
OLD = r"lrnBoard|dcWalk|dcStory|picWalk|simSteps|simStory|simFrac2|simImproper|simMixParts|simLine\(|simBar\(|simFracDec|simLongDiv|simPointShift|simShiftDiv|simFx|simPctOf|simPctGrid|simProfit|simDiscount|simRatioMix|simEqRatio|simRatioBar|simRule3\(|simSeqHop|simFigPat|simDiffs|simSeqMul|simBuild3|simPerim|simAreaRect|simConstruct|simPolyMake|simAngles7|simFan|simPolyPer|simTrap\(|simDiagQuad|simQuadSplit|simCircParts|simCompass|simRoll|simCircum|simSectors|simCircArea|simRing|simTank|picWalk|fWalk|fracBars|simHalf|simOfSet|simArea\(|simDecGrid|simDecArea|pvChart|gWalk|simRate\(|simQuadBuild|simParaArea|q5ex|simPrism5|simCuboid|simIso\(|simVolLayers|simFill|simUnitConv|v5ex|abacusMachine|hopStrip|compareStep|revealBtn|simColumn|simBarUnknown|miCards|rpWalk|simF3Cut|simF3Cmp|simF3Add|simK3Zero|simMul1|simMulLong|simK3Unk|d3demo|simL3Walk|simL3Guess|simW3Guess|simW2Units|w3demo|simV3Guess|simV3Spoon|simMnLedger|simX3Sense|skipDemo|blocksMachine|evenPairs|simBlocksAdd|simBlocksSub|p2blkSim|simFamily|colWalk|simMeterBuild|simCmpUnits|simP2Tools|simW2Tools|simW2Units|simW2Conv|simMtGroups|simMtArray|simMtZero|simMtTens|simDvGroup|simDvShare|simDvFam|simDvRem|simDvSense|simTkFist|simTkDate|simTkHours|simTkMins|simPour\(|simLiter|simPourCmp|addMachine\(|mergeDemo\(|countOn\(|countBack\(|frameMachine\(|bundleMachine\(|doublesDemo\(|makeTenSim\(|subCountOnDemo\(|countOnTap\(|threeDemo\(|vertSteps\(|sortToChart\(|tallyBuilder\(|tallyToChart\(|marbleLab\(|raceSim\(|busSim\(|rankSim\(|targetSim\(|stepper"
KEEP_OK = {69: ('simPolyMake',)}  # ป.2 บทที่ 9: simPolyMake เป็นหน้าลากจุด จึงคงไว้
if CH > 50: OLD = OLD.replace(r'simLine\(|', '').replace('simLongDiv|', '').replace(r'simRule3\(|', '')  # ป.5 คงหน้าลากบนเส้นจำนวน simLine
def run():
  with sync_playwright() as p:
    br = p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {})); ctx = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=TOUCH); pg = ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
    pg.goto((pathlib.Path(__file__).resolve().parent.parent / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(800); pg.evaluate("SET.mute = true; window.say = () => {}; window.__D1B_FAST = .1; 0")
    locked = lambda: pg.evaluate("!!document.querySelector('.btn.primary.waiting')")
    def open_(lid, k):
        li = pg.evaluate(f"LESSONS.findIndex(L=>L.id==={lid})")
        if isinstance(k, str): k = pg.evaluate(f"LESSONS[{li}].teach.findIndex(s => (s.t || '').includes('ลงมือเอง') && (s.t || '').replace(/<[^>]+>/g, '').includes({k!r}))")
        if k < 0: raise Exception('page not found')
        pg.evaluate(f"startTeach({li},{k})"); pg.wait_for_timeout(600)
    def tapq(sel, i=0):
        el = pg.locator(f'#stage {sel}').nth(i)
        if TOUCH: el.tap()
        else: el.click()
        pg.wait_for_timeout(150)
    def tapsvg(x, y, sel='#stage .tg-board svg'):
        r = pg.evaluate(f"(() => {{ const s = document.querySelector('{sel}'), m = s.getScreenCTM(), q = s.createSVGPoint(); q.x = {x}; q.y = {y}; const r = q.matrixTransform(m); return [r.x, r.y]; }})()")
        if TOUCH: pg.touchscreen.tap(*r)
        else: pg.mouse.click(*r)
        pg.wait_for_timeout(200)
    res = {}
    def check(name, lid, k, fn):
        try: open_(lid, k); l0 = locked(); fn()
        except Exception as e: res[name] = 'ERR ' + str(e)[:80]; return
        pg.wait_for_timeout(400); res[name] = ('ok' if (l0 and not locked()) else f'start_locked={l0} end_locked={locked()}')
    pages = lambda lid, word: pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return L.teach.map((s, i) => (s.t || '').replace(/<[^>]+>/g, '').startsWith('{word}') ? i : -1).filter(i => i >= 0); }})()")
    def see():
        if not pg.evaluate("!!document.querySelector('#stage .d1b')"): raise Exception('no board')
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
            tapq('.r4d-nx'); pg.wait_for_timeout(600)
        if pg.evaluate("!!document.querySelector('#stage .r4d-nx')"): raise Exception('steps not finished')
        for _ in range(30):  # v448: ทำให้ดูที่เป็นขั้นตอนการสร้าง (simLayers) มีปุ่ม “ขั้นต่อไป” ของตัวเอง
            b = pg.evaluate("(() => { const b = [...document.querySelectorAll('#stage button')].find(b => /ขั้นต่อไป|ขั้นที่/.test(b.textContent) && b.offsetParent && !b.disabled); if (b) { b.click(); return 1; } return 0; })()")
            if not b: break
            pg.wait_for_timeout(700)
    lo, hi = RANGE[CH]
    for lid in range(lo, hi + 1):
        n = lid - lo + 1
        old_re = '|'.join(x for x in OLD.split('|') if x not in KEEP_OK.get(CH, ()))  # sims kept on purpose in this chapter
        bad = pg.evaluate(f"LESSONS.find(L => L.id === {lid}).teach.filter(s => new RegExp({old_re!r}).test(String(s.v || ''))).length")
        res[f'old{n}'] = 'ok' if not bad else f'ERR {bad} old pages left'
        for k in pages(lid, 'ดูภาพ'): check(f'see{n}.{k}', lid, k, see)
        for k in pages(lid, 'ทำให้ดู'): check(f'show{n}.{k}', lid, k, show)
        for k in pages(lid, 'ลองทำ'):
            open_(lid, k); res[f'try{n}.{k}'] = 'ok' if pg.evaluate("!!document.querySelector('#stage .prac .qsim, #stage .cnsf')") else 'ERR no practice question'
        g = pg.evaluate(f"(() => {{ const L = LESSONS.find(L => L.id === {lid}); return [0, 1, 2, 3].map(() => {{ const s = gameSet(L); return [s.length, !!L.gameRaw || s.filter(q => !qIsMatch(q)).every((q, i, t) => !i || qDiff(t[i - 1]) <= qDiff(q)) /* v458: จับคู่อยู่ท้ายเสมอ (matchLast) */]; }}); }})()")
        m = min(x[0] for x in g)
        res[f'game{n}'] = ('ok ' if m >= 8 and all(x[1] for x in g) else 'ERR ') + str(m)
    def chips(best):  # a wrong chip keeps the page locked, the best one unlocks it
        vals = pg.evaluate("[...document.querySelectorAll('#stage .h6d-chips .h6-chip')].map(b => +b.dataset.v)")
        if best not in vals: raise Exception('no chips')
        tapq('.h6d-chips .h6-chip', vals.index([v for v in vals if v != best][0]))
        if not locked(): raise Exception('unlocked by a wrong chip')
        tapq('.h6d-chips .h6-chip', vals.index(best))
    if CH == 2:
        check('hand1', 731, 'ส่วนเท่ากัน', lambda: chips(12))
        def paint():  # 3 parts a bar: tap the 7th, 8th, then 5th part (7/3, 2 2/3, 5/3)
            for x, y in ((140, 167), (280, 167), (280, 103)): tapsvg(x, y)
        check('hand3', 733, 'ลากระบาย', paint)
        for lid in (737, 738, 739):
            try: open_(lid, {737: 'แตะเครื่องหมาย', 738: 'ไม่มีวงเล็บ', 739: 'วงเล็บซ้อน'}[lid]); res[f'kept{lid - 730}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .f6-op').length >= 2") else 'ERR no operators'
            except Exception as e: res[f'kept{lid - 730}'] = 'ERR ' + str(e)[:60]
    if CH == 3:
        check('hand1', 751, 'ตัวคูณ', lambda: chips(25))
        check('hand7', 757, '× หรือ ÷', lambda: chips(710))
        for lid in (754, 755, 756):
            try: open_(lid, 'จุด'); res[f'kept{lid - 750}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .dpt-gap').length >= 2") else 'ERR no gaps'
            except Exception as e: res[f'kept{lid - 750}'] = 'ERR ' + str(e)[:60]
        for lid in (758, 759, 760):
            try: open_(lid, 'ประโยคสัญลักษณ์'); res[f'kept{lid - 750}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .d6-pick').length >= 2") else 'ERR no choices'
            except Exception as e: res[f'kept{lid - 750}'] = 'ERR ' + str(e)[:60]
    if CH == 4:
        for lid, word, sel in ((772, 'ลองเลือกเอง', '.btn.info'), (776, 'ลองเลือกเอง', '.btn.info'), (773, 'วางแผน', '.d6-pick'), (777, 'วางแผน', '.d6-pick'), (778, 'วางแผน', '.d6-pick'), (779, 'วางแผน', '.d6-pick'), (783, 'แผนผัง', '.p6-pl'), (784, 'มาตราส่วน', '.p6-seg'), (785, 'เส้นทาง', '.p6-seg')):
            try: open_(lid, word); res[f'kept{lid - 770}'] = 'ok' if pg.evaluate(f"document.querySelectorAll('#stage {sel}').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 770}'] = 'ERR ' + str(e)[:60]
    if CH == 5:
        def three():  # three different figures: still locked after two, unlocked after the third
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        check('hand1', 791, 'รูปที่ n', three)
        check('hand5', 795, 'จำนวนโต๊ะ', three)
        try: open_(795, 'วางแผน')  # v476: หน้าวางแผนโจทย์ของด่านเดิม 794 ย้ายไปด่าน 10 (795); res['kept4'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .d6-pick').length >= 2") else 'ERR no choices'
        except Exception as e: res['kept4'] = 'ERR ' + str(e)[:60]
    if CH == 6:
        def side3():  # an impossible side keeps the page locked, a possible one too, both → unlocked
            vals = pg.evaluate("[...document.querySelectorAll('#stage .h6d-chips .h6-chip')].map(b => +b.dataset.v)")
            tapq('.h6d-chips .h6-chip', vals.index(2))
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', vals.index(5))
        check('hand7', 807, 'ด้านที่สาม', side3)
        for lid, word, sel in ((801, 'ลาก', '.t6-h'), (804, 'แตะ', '.t6-side'), (805, 'ส่วนสูง', '.t6-side'), (806, 'ฉีก', '.t6-h'), (812, 'ฐาน', '.t6-side'), (813, 'วางแผน', '.d6-pick'), (814, 'วางแผน', '.d6-pick')):
            try: open_(lid, word); res[f'kept{lid - 800}'] = 'ok' if pg.evaluate(f"document.querySelectorAll('#stage {sel}').length >= 2") else 'ERR nothing to drag or tap'
            except Exception as e: res[f'kept{lid - 800}'] = 'ERR ' + str(e)[:60]
    if CH == 7:
        def three():  # three different side counts: still locked after two, unlocked after the third
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        check('hand1', 821, 'จำนวนด้าน', three)
        check('hand3', 823, 'จำนวนด้าน', three)
        for lid, word, sel in ((821, 'รูปไหน', '.k7-card'), (829, '3 วิธี', '.btn'), (830, 'วางแผน', '.d6-pick'), (831, 'วางแผน', '.d6-pick'), (832, 'วางแผน', '.d6-pick')):
            try: open_(lid, word); res[f'kept{lid - 820}'] = 'ok' if pg.evaluate(f"document.querySelectorAll('#stage {sel}').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 820}'] = 'ERR ' + str(e)[:60]
    if CH == 8:
        def three():  # three different chips: still locked after two, unlocked after the third
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        for lid, word in ((841, 'รัศมี'), (843, 'กางวงเวียน'), (844, 'ขนาดล้อ'), (845, 'รัศมี'), (846, 'จำนวนชิ้น'), (847, 'รัศมี'), (848, 'วงเล็ก')): check(f'hand{lid - 840}', lid, word, three)
        for lid, word, sel in ((842, 'แตะเส้น', '.c8-hit'), (849, 'วางแผน', '.d6-pick'), (850, 'วางแผน', '.d6-pick'), (851, 'วางแผน', '.d6-pick'), (852, 'วางแผน', '.d6-pick')):
            try: open_(lid, word); res[f'kept{lid - 840}'] = 'ok' if pg.evaluate(f"document.querySelectorAll('#stage {sel}').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 840}'] = 'ERR ' + str(e)[:60]
    if CH == 9:
        def three():  # three different thicknesses: still locked after two, unlocked after the third
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        check('hand6', 866, 'ความหนา', three)
        for lid, word, sel in ((861, 'ปริซึม', '.s9-view'), (862, 'สิ่งของ', '.s9o-card'), (863, 'รูปคลี่ของพีระมิด', '.s9-view'), (864, 'พับ', '.s9-view'), (865, 'แบ่ง', '.s9-view'), (867, 'วางแผน', '.d6-pick'), (868, 'วางแผน', '.d6-pick')):
            try: open_(lid, word); res[f'kept{lid - 860}'] = 'ok' if pg.evaluate(f"document.querySelectorAll('#stage {sel}, #stage .btn.ia').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 860}'] = 'ERR ' + str(e)[:60]
    if CH == 10:
        for lid, word, sel in ((871, 'ลากจุด', '.pz-h'), (871, 'กะพริบ', '.pz-sec'), (872, 'เปรียบ', '.pz-sec'), (873, 'ทีละส่วน', '.pz-sec'), (874, '12,000', '.pz-sec'), (874, 'วางแผน', '.d6-pick'), (875, 'วางแผน', '.d6-pick'), (876, 'วางแผน', '.d6-pick')):
            try: open_(lid, word); res[f'kept{lid - 870}{sel}'] = 'ok' if pg.evaluate(f"document.querySelectorAll('#stage {sel}').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 870}{sel}'] = 'ERR ' + str(e)[:60]
    if CH == 51:
        def three():  # three different chips: still locked after two, unlocked after the third
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        for lid, word in ((501, 'เกินครึ่ง'), (511, 'ของ 15'), (514, 'ทับกัน')): check(f'hand{lid - 500}', lid, word, three)
        for lid in (503, 504, 506, 507, 512, 513, 517, 518, 519):
            try: open_(lid, ''); res[f'kept{lid - 500}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 500}'] = 'ERR ' + str(e)[:60]
    if CH == 52:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        for lid, word in ((541, 'จำนวนส่วน'), (551, 'ตัวคูณ')): check(f'hand{lid - 540}', lid, word, three)
        for lid in (541, 542, 543, 544, 545, 546, 547, 549, 550, 552, 553, 554, 555, 556, 557, 558, 559):
            try: open_(lid, '' if lid != 541 else 'คูณทั้ง'); res[f'kept{lid - 540}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 540}'] = 'ERR ' + str(e)[:60]
    if CH == 53:
        for lid in range(571, 583):
            try: open_(lid, ''); res[f'kept{lid - 570}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .gbar, #stage .gpt').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 570}'] = 'ERR ' + str(e)[:60]
    if CH == 54:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        check('hand1', 591, 'จำนวนสมุด', three)
        for lid in range(592, 597):
            try: open_(lid, ''); res[f'kept{lid - 590}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 590}'] = 'ERR ' + str(e)[:60]
    if CH == 55:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 3)
        for lid, word in ((601, 'จำนวนช่อง'), (602, 'ร้อยละของนักเรียน'), (607, 'ส่วนลด'), (609, 'ราคาขาย')): check(f'hand{lid - 600}', lid, word, three)
        for lid in (606, 612, 614):
            try: open_(lid, ''); res[f'kept{lid - 600}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 600}'] = 'ERR ' + str(e)[:60]
    if CH == 56:
        for lid in range(621, 629):
            try: open_(lid, ''); res[f'kept{lid - 620}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .g6h').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 620}'] = 'ERR ' + str(e)[:60]
    if CH == 57:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (634, 635, 636, 637, 638, 639, 641, 644): check(f'hand{lid - 630}', lid, 'แตะเลือก', three)
        for lid in (631, 640, 645, 646):
            try: open_(lid, ''); res[f'kept{lid - 630}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 630}'] = 'ERR ' + str(e)[:60]
    if CH == 58:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (662, 663, 664, 666, 667, 668, 669): check(f'hand{lid - 660}', lid, 'แตะเลือก', three)
        for lid in (661, 662, 665, 670):
            try: open_(lid, ''); res[f'kept{lid - 660}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 660}'] = 'ERR ' + str(e)[:60]
    if CH == 31:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (101, 102, 104, 106): check(f'hand{lid - 100}', lid, 'แตะเลือก', three)
        for lid in (103, 105):
            try: open_(lid, ''); res[f'kept{lid - 100}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 100}'] = 'ERR ' + str(e)[:60]
    if CH == 32:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (111, 112, 113, 114, 115, 116): check(f'hand{lid - 110}', lid, 'แตะ', three)
        for lid in (117, 118):
            try: open_(lid, ''); res[f'kept{lid - 110}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 110}'] = 'ERR ' + str(e)[:60]
    if CH == 34:
        for lid in (1221, 1222, 1223, 1224):
            try: open_(lid, ''); res[f'kept{lid - 1220}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .sy-cell').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1220}'] = 'ERR ' + str(e)[:60]
    if CH == 35:
        for lid in (1341, 1342, 1343, 1344, 1345):
            try: open_(lid, ''); res[f'kept{lid - 1340}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1340}'] = 'ERR ' + str(e)[:60]
    if CH == 36:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (1361, 1363, 1365, 1367, 1368): check(f'hand{lid - 1360}', lid, 'แตะเลือก', three)
    if CH == 37:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (1381, 1382, 1383, 1384, 1385, 1386, 1387, 1388): check(f'hand{lid - 1380}', lid, 'แตะ', three)
    if CH == 38:
        for lid in range(1301, 1310):
            try: open_(lid, ''); res[f'kept{lid - 1300}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .keypad button').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1300}'] = 'ERR ' + str(e)[:60]
    if CH == 39:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (1323, 1325, 1327): check(f'hand{lid - 1320}', lid, 'แตะ', three)
        for lid in (1321, 1322, 1324, 1326):
            try: open_(lid, ''); res[f'kept{lid - 1320}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .l3arr').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1320}'] = 'ERR ' + str(e)[:60]
    if CH == 40:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (1243, 1244, 1246): check(f'hand{lid - 1240}', lid, 'แตะ', three)
        for lid in (1241, 1242, 1245, 1247):
            try: open_(lid, ''); res[f'kept{lid - 1240}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .l3arr').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1240}'] = 'ERR ' + str(e)[:60]
    if CH == 41:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (1264, 1265, 1266): check(f'hand{lid - 1260}', lid, 'แตะ', three)
        for lid in (1261, 1262, 1263):
            try: open_(lid, ''); res[f'kept{lid - 1260}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1260}'] = 'ERR ' + str(e)[:60]
    if CH == 42:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (1284, 1291): check(f'hand{lid - 1280}', lid, 'แตะ', three)
        for lid in (1281, 1282, 1283, 1285, 1286):
            try: open_(lid, ''); res[f'kept{lid - 1280}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .mnb').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1280}'] = 'ERR ' + str(e)[:60]
    if CH == 43:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        check('hand2', 1402, 'แตะ', three)
        for lid in (1401, 1402, 1403, 1404, 1405, 1406):
            try: open_(lid, ''); res[f'kept{lid - 1400}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage .ncard, #stage .cards button, #stage .s2pool button').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1400}'] = 'ERR ' + str(e)[:60]
    if CH == 61:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (41, 42, 43, 45, 46, 49, 50, 51, 52): check(f'hand{lid - 40}', lid, 'แตะ', three)
        for lid in (44, 47, 48):
            try: open_(lid, ''); res[f'kept{lid - 40}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 3") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 40}'] = 'ERR ' + str(e)[:60]
    if CH == 62:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in range(61, 71): check(f'hand{lid - 60}', lid, 'แตะ', three)
        for lid in (71, 72, 73):
            try: open_(lid, ''); res[f'kept{lid - 60}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 3") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 60}'] = 'ERR ' + str(e)[:60]
    if CH == 63:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (82, 84): check(f'hand{lid - 80}', lid, 'แตะ', three)
        for lid in (81, 83, 85, 87, 88):
            try: open_(lid, ''); res[f'kept{lid - 80}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button, #stage [draggable], #stage svg').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 80}'] = 'ERR ' + str(e)[:60]
    if CH == 64:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (904, 906): check(f'hand{lid - 900}', lid, 'แตะ', three)
        for lid in (901, 902, 903, 905):
            try: open_(lid, ''); res[f'kept{lid - 900}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 900}'] = 'ERR ' + str(e)[:60]
    if CH == 65:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (921, 922, 923, 928): check(f'hand{lid - 920}', lid, 'แตะ', three)
        for lid in (924, 925, 926, 927):
            try: open_(lid, ''); res[f'kept{lid - 920}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 920}'] = 'ERR ' + str(e)[:60]
    if CH == 66:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (941, 942, 944, 946, 948, 949): check(f'hand{lid - 940}', lid, 'แตะ', three)
        for lid in (943, 945):
            try: open_(lid, ''); res[f'kept{lid - 940}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button, #stage .ct').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 940}'] = 'ERR ' + str(e)[:60]
    if CH == 67:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (963, 966, 967): check(f'hand{lid - 960}', lid, 'แตะ', three)
        for lid in (961, 962, 964, 965, 968):
            try: open_(lid, ''); res[f'kept{lid - 960}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 960}'] = 'ERR ' + str(e)[:60]
    if CH == 68:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (981, 982, 983, 986, 987): check(f'hand{lid - 980}', lid, 'แตะเลือก', three)
        for lid in (984, 985, 988, 989):
            try: open_(lid, ''); res[f'kept{lid - 980}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 980}'] = 'ERR ' + str(e)[:60]
    if CH == 69:
        for lid in (1001, 1002, 1003, 1004, 1005):
            try: open_(lid, ''); res[f'kept{lid - 1000}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button, #stage circle').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1000}'] = 'ERR ' + str(e)[:60]
    if CH == 70:
        for lid in (1021, 1022, 1023, 1024, 1025):
            try: open_(lid, ''); res[f'kept{lid - 1020}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1020}'] = 'ERR ' + str(e)[:60]
    if CH == 71:
        for lid in (1041, 1042, 1043):
            try: open_(lid, ''); res[f'kept{lid - 1040}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 2") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid - 1040}'] = 'ERR ' + str(e)[:60]
    if CH == 81:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (2, 9): check(f'hand{lid}', lid, 'แตะเลือก', three)
        for lid in (1, 3, 8, 10, 11):
            try: open_(lid, ''); res[f'kept{lid}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button, #stage canvas').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid}'] = 'ERR ' + str(e)[:60]
    if CH == 82:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        check('hand22', 22, 'แตะเลือก', three)
        for lid in (23, 24, 25):
            try: open_(lid, ''); res[f'kept{lid}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid}'] = 'ERR ' + str(e)[:60]
    if CH == 83:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        check('hand35', 35, 'แตะเลือก', three)
        for lid in (31, 32, 34, 35):
            try: open_(lid, ''); res[f'kept{lid}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid}'] = 'ERR ' + str(e)[:60]
    if CH == 84:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (201, 202, 204): check(f'hand{lid}', lid, 'แตะเลือก', three)
        for lid in (203, 205, 207, 208):
            try: open_(lid, ''); res[f'kept{lid}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button, #stage canvas').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid}'] = 'ERR ' + str(e)[:60]
    if CH == 85:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in (211, 212, 213, 215, 216): check(f'hand{lid}', lid, 'แตะเลือก', three)
        try: open_(214, ''); res['kept214'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 1") else 'ERR nothing to tap'
        except Exception as e: res['kept214'] = 'ERR ' + str(e)[:60]
    if CH == 88:
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        check('hand254', 254, 'แตะเลือก', three)
        for lid in (251, 253):
            try: open_(lid, ''); res[f'kept{lid}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid}'] = 'ERR ' + str(e)[:60]
    if CH in (86, 87):
        def three():
            tapq('.h6d-chips .h6-chip', 0); tapq('.h6d-chips .h6-chip', 1)
            if not locked(): raise Exception('unlocked too early')
            tapq('.h6d-chips .h6-chip', 2)
        for lid in ((233,) if CH == 86 else (241,)): check(f'hand{lid}', lid, 'แตะเลือก', three)
        for lid in ((231, 232) if CH == 86 else (241, 242, 244)):
            try: open_(lid, ''); res[f'kept{lid}'] = 'ok' if pg.evaluate("document.querySelectorAll('#stage .ia, #stage button').length >= 1") else 'ERR nothing to tap'
            except Exception as e: res[f'kept{lid}'] = 'ERR ' + str(e)[:60]
    res['jserr'] = 'ok' if not errs else 'ERR ' + errs[0]
    for k, v in res.items(): print(f'{k:9s} {v}')
    bad = [k for k, v in res.items() if not v.startswith('ok')]
    print(f'{len(res) - len(bad)} / {len(res)} pages work as intended' + (' ✓' if not bad else f' ✗ {bad}')); sys.exit(1 if bad else 0)
run()
