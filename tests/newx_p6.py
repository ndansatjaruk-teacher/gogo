#!/usr/bin/env python3
"""ป.6 เกมภาพใหม่ในแบบฝึกหัดเสริม (v424–v428): รูปสามเหลี่ยม c6t* (p6et.js, ด่าน 801–815) · รูปหลายเหลี่ยม c6k* (p6ek.js, ด่าน 821–832) · วงกลม c6o* (p6eo.js, ด่าน 841–852) · สามมิติ c6n* (p6en.js, ด่าน 861–868) · แผนภูมิรูปวงกลม c6c* (p6ec.js, ด่าน 871–876) — เกมใหม่ 4 รอบ · ห.ร.ม. ค.ร.น. c6x* (p6eb.js) · เศษส่วน c6y* (p6ey.js) · ทศนิยม c6z* (p6ez.js) · ร้อยละ c6w* (p6ew.js) · แบบรูป c6v* (p6ev.js)
  python3 tests/newx_p6.py
  ตรวจ: แบบฝึกหัดเสริมของด่าน 701–714 731–742 751–760 771–785 791–795 = ชุดเดียว 4 รอบ สลับ เกมเชาวน์เดิม / เกมใหม่ (แบบ ป.1)
        ไม่มีด่านพิเศษ 72xx 73xx เหลืออยู่ · เกมใหม่ทุกชนิดทุกระดับ × 40 ครั้ง: ตัวเลขไม่เกิน 10,000 ไม่ติดลบ
        คำตอบอยู่ในตัวเลือก (≥ 3 ตัวเลือกไม่ซ้ำ) · แตะตามคีย์จนจบ · วาดได้ทุกสถานะ
  การเล่นจริง (แตะผิด ตอบผิด พอดีจอ) อยู่ใน tests/hcf_p6x.py fraction_p6x.py decimal_p6x.py percent_p6x.py pattern_p6x.py
"""
import pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)
NEW = {**{700 + i: k for i, k in enumerate(['c6xRain', 'c6xPop', 'c6xLock', 'c6xLadder', 'c6xVennB', 'c6xFix', 'c6xGear', 'c6xTower', 'c6xSnowL', 'c6xArea', 'c6xTile', 'c6xCal', 'c6xGate', 'c6xClimb'], 1)},
       **{730 + i: k for i, k in enumerate(['c6yMul', 'c6yTank', 'c6yBreak', 'c6yStone', 'c6yRaft', 'c6yCake', 'c6yBrk', 'c6yDetect', 'c6yRace', 'c6yBag', 'c6yPizza', 'c6yFill'], 1)},
       **{750 + i: k for i, k in enumerate(['c6zGrid', 'c6zFrac', 'c6zSame', 'c6zCheck', 'c6zPoint', 'c6zBottle', 'c6zPrice', 'c6zBag', 'c6zTrip', 'c6zFill'], 1)},
       **{770 + i: k for i, k in enumerate(['c6wBatt', 'c6wSeed', 'c6wSort', 'c6wFill', 'c6wShop', 'c6wForm', 'c6wFill2', 'c6wBar', 'c6wFill3', 'c6wBead', 'c6wTable', 'c6wRecipe', 'c6wZoo', 'c6wShrink', 'c6wRoute'], 1)},
       **{790 + i: k for i, k in enumerate(['c6vOdd', 'c6vJump', 'c6vTree', 'c6vDots', 'c6vFence'], 1)},
       **{800 + i: k for i, k in enumerate(['c6tAng', 'c6tSide', 'c6tBoth', 'c6tPart', 'c6tHigh', 'c6tSum', 'c6tSSS', 'c6tSAS', 'c6tASA', 'c6tPer', 'c6tRect', 'c6tForm', 'c6tMiss', 'c6tFlag', 'c6tGarden'], 1)},
       **{820 + i: k for i, k in enumerate(['c6kIs', 'c6kMeas', 'c6kFan', 'c6kPer', 'c6kTrap', 'c6kKite', 'c6kOrtho', 'c6kSplit', 'c6kComp', 'c6kRound', 'c6kForm', 'c6kGrass'], 1)},
       **{840 + i: k for i, k in enumerate(['c6oPart', 'c6oName', 'c6oCon', 'c6oRoll', 'c6oCirc', 'c6oPizza', 'c6oArea', 'c6oShade', 'c6oWheel', 'c6oLawn', 'c6oTrack', 'c6oSemi'], 1)},
       **{860 + i: k for i, k in enumerate(['c6nSort', 'c6nRound', 'c6nNet', 'c6nCube', 'c6nSplit', 'c6nTank', 'c6nLayer', 'c6nPour'], 1)},
       **{870 + i: k for i, k in enumerate(['c6cPart', 'c6cRead', 'c6cCount', 'c6cAmt', 'c6cMiss', 'c6cTwo'], 1)}}
SOLO = list(range(801, 816)) + list(range(821, 833)) + list(range(841, 853)) + list(range(861, 869)) + list(range(871, 877))  # v428 บทที่ 6 รูปสามเหลี่ยม: ไม่มีเกมเชาวน์เดิม → เกมใหม่ 4 รอบ ระดับ 0 1 1 2
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1180, 'height': 820})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    need(not pg.evaluate("LESSONS.some(L => L.id >= 7201 && L.id <= 7399)"), 'no separate ด่านพิเศษ 72xx / 73xx left (extras live at the end of each lesson, like ป.1)')
    bad = pg.evaluate(f"""(() => {{ const out = [], N = {NEW}, SOLO = {SOLO};
      for (const id in N) {{ const L = LESSONS.find(x => x.id === +id); if (!L || !L.extra) {{ out.push(id + ' no extra'); continue; }} const x = L.extra(); const ks = x[0].__ad.map(r => r.kind);
        if (SOLO.includes(+id) ? (x.length !== 1 || ks.join() !== [N[id], N[id], N[id], N[id]].join() || x[0].__ad.map(r => r.lv).join() !== '0,1,1,2') : (x.length !== 1 || ks.length !== 4 || ks[1] !== N[id] || ks[3] !== N[id] || ks[0] !== ks[2] || ks[0] === N[id] || !/ และ/.test(x[0].prompt))) out.push(id + ' extra ' + ks.join(',') + ' ' + x[0].prompt);
        for (let lv = 0; lv < 3; lv++) for (let t = 0; t < 40; t++) {{ const k = N[id] + lv, g = AD1_GAMES[k](t, 0, undefined, {{ kind: k, a: t, b: 0, lv }}), st = {{ step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }};
          try {{ g.init && g.init(st); const txt = g.steps.map(sp => [sp.ans, ...(sp.opts || [])].join(' ')).join(' ') + ' ' + g.ask(st);
            (txt.replace(/\\d+\\.\\d\\d น\\./g, '').replace(/(\\d),(?=\\d{{3}})/g, '$1').match(/-?\\d+(\\.\\d+)?/g) || []).map(Number).forEach(v => {{ if (v > 10000 || v < 0) out.push(id + ' lv' + lv + ' number ' + v + ' in ' + txt.slice(0, 90)); }});
            g.steps.forEach(sp => {{ const o = (sp.opts || []).map(String); if (!o.includes(String(sp.ans)) || new Set(o).size < 3 || new Set(o).size !== o.length) out.push(id + ' lv' + lv + ' opts ' + o + ' / ' + sp.ans); }});
            g.draw(st); st.help = true; st.wrong = 1; g.draw(st); g.hint(st);
            if (!g.ready) {{ for (let q = 0; q < 60 && !st.ready; q++) {{ const w = g.tap(g.key(st), st); if (w && typeof w === 'object') throw new Error('key tap bad: ' + JSON.stringify(w)); }} if (!st.ready) out.push(id + ' lv' + lv + ' key never finishes'); }}
            g.draw(st); g.steps.forEach((_, q) => {{ st.step = q; g.ask(st); g.hint(st); g.draw(st); g.onStep && g.onStep(st); }}); st.done = true; st.step = g.steps.length; g.draw(st); g.ask(st); g.doneMsg(st);
          }} catch (e) {{ out.push(id + ' lv' + lv + ' ' + e.message); }} }} }}
      return [...new Set(out)].slice(0, 10); }})()""")
    need(not bad, f'{len(NEW)} lessons: extra = old + new game × 4 rounds; new games × 3 levels × 40: numbers sane, answers among choices, key taps finish, every state draws' + ('' if not bad else ' — ' + ' | '.join(bad)))
    need(not errs, 'no page errors' + ('' if not errs else ': ' + errs[0]))
print('\n' + ('all good ✓' if not fails else f'{len(fails)} problem(s)')); sys.exit(1 if fails else 0)
