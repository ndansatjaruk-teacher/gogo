#!/usr/bin/env python3
"""ป.1 หน้าฝึกเขียน 4 ครั้ง (practicePad ใน src/engine/components.js) — v445

  python3 tests/write_gate_p1.py [--touch]

ผู้ใช้ขอ: ต้องเขียนถูกครบทั้ง 4 ครั้งก่อน จึงกด "ถัดไป" ได้
  pages   every ป.1 teach page with a practice pad is found (digit, Thai digit, word)
  lock    scribbling on the pad (many strokes) and pressing เสร็จแล้ว with a wrong answer keeps ถัดไป locked
  3 of 4  three right rounds still keep it locked
  4 of 4  the fourth right round unlocks ถัดไป
"""
import argparse, pathlib, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--touch', action='store_true'); a = ap.parse_args()
fails = []
def need(ok, msg):
    print(('  ✓ ' if ok else '  ✗ ') + msg)
    if not ok: fails.append(msg)

with sync_playwright() as p:
    br = p.chromium.launch(); ctx = br.new_context(viewport={'width': 1180, 'height': 820}, has_touch=a.touch); pg = ctx.new_page()
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    pg.evaluate('SET.mute = true; window.say = () => {}; window.confetti = () => {}; 0')
    pages = pg.evaluate("""() => { const out = []; LESSONS.forEach((L, li) => { const C = CITIES.find(c => c.id === L.city); if (!C || C.grade !== 1 || !L.teach) return;
      L.teach.forEach((s, i) => { if (/ฝึกเขียน|ฝึก 4 ครั้ง/.test(String(s.t))) out.push([L.id, li, i]); }); }); return out; }""")
    print('pages'); need(len(pages) >= 20, f'{len(pages)} practice pages in ป.1')
    sample = pages[::max(1, len(pages) // 8)][:8]
    for lid, li, i in sample:
        pg.evaluate(f"startTeach({li}, {i})"); pg.wait_for_timeout(700)
        if not pg.evaluate("!!document.querySelector('#stage .trace.practice')"):
            need(False, f'lesson {lid} page {i}: no practice pad'); continue
        st = lambda: pg.evaluate("(() => { const b = document.querySelector('.waiting'); return !!b; })()")
        box = pg.locator('#stage .trace.practice canvas').bounding_box()
        for k in range(4):  # scribble
            x, y = box['x'] + box['width'] * (.2 + .15 * k), box['y'] + box['height'] * .5
            pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + 30, y + 40, steps=4); pg.mouse.up()
        pg.wait_for_timeout(300)
        need(st(), f'lesson {lid} page {i}: scribbling keeps ถัดไป locked')
        pg.evaluate("window.__sT = scoreTrace; window.__fW = freeWriteCheck; scoreTrace = () => ({ pass: true, coverage: 1 }); freeWriteCheck = () => ({ ok: true }); 0")
        done = lambda: pg.locator('#stage .trace.practice .btn.primary').click()
        for r in range(3):
            done(); pg.wait_for_timeout(600)
            pg.mouse.move(box['x'] + 40, box['y'] + 40); pg.mouse.down(); pg.mouse.move(box['x'] + 80, box['y'] + 90, steps=3); pg.mouse.up()
        need(st(), f'lesson {lid} page {i}: 3 of 4 right → still locked')
        done(); pg.wait_for_timeout(700)
        need(not st(), f'lesson {lid} page {i}: 4 of 4 right → ถัดไป unlocked')
        pg.evaluate("scoreTrace = window.__sT; freeWriteCheck = window.__fW; 0")
    need(not errs, f'no page errors {errs[:2]}')
    br.close()
print('all good ✓' if not fails else f'{len(fails)} problem(s)'); sys.exit(1 if fails else 0)
