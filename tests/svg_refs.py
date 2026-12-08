#!/usr/bin/env python3
"""ภาพเกมเสริมต้องไม่อ้าง filter / gradient / clip ที่ยังไม่มีในหน้า — v412
  python3 tests/svg_refs.py
  Safari (iPad) ไม่วาดของที่ใช้ filter:url(#id) เมื่อหา #id ไม่เจอ (Chrome วาดให้ จึงมองไม่เห็นปัญหาบนคอม)
  เคยเกิด: เงา #hfx-sh ของ .ad1-tap สร้างเมื่อมีเกม ป.1 เรียก sk1* ครั้งแรกเท่านั้น → เปิดเกมเสริม ป.2 ก่อน = ภาพว่าง แตะอะไรไม่ได้
  ตรวจ: เปิดหน้าใหม่ (ยังไม่เล่นอะไร) แล้ววาดทุกเกมเสริมทุกสถานะ · ทุก url(#…) ใน filter / clip-path / mask / fill / stroke (ที่ไม่มีสีสำรอง) ต้องมี id นั้นในหน้า
        · ไม่มี width/height/r ติดลบ
"""
import pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
JS = r"""(N) => { const out = {}, add = (k, m) => (out[k] = out[k] || new Set()).add(m);
  const host = document.createElement('div'); host.className = 'cm1 pw1 ad1'; host.style.cssText = 'position:fixed;left:0;top:0;width:600px;height:340px'; document.body.append(host);
  const refs = () => {
    let bad = null; host.querySelectorAll('svg *').forEach(e => { if (bad || e.closest('defs')) return; const cs = getComputedStyle(e);
      for (const k of ['filter', 'clipPath', 'mask', 'fill', 'stroke']) { const m = (cs[k] || '').match(/url\("?[^#)]*#([^")]+)"?\)\s*(\S*)/); if (m && !document.getElementById(m[1]) && !((k === 'fill' || k === 'stroke') && m[2])) { bad = '#' + m[1] + ' (' + k + ')'; return; } } }); return bad; };
  for (const sh of document.styleSheets) { let rs; try { rs = sh.cssRules; } catch (e) { continue; } for (const r of rs) { const m = r.cssText && r.cssText.match(/(filter|clip-path|mask):\s*url\("?#([^")]+)"?\)/); if (m && !document.getElementById(m[2])) add('CSS', `${r.selectorText} → #${m[2]} ยังไม่มีตอนเปิดเกม`); } }
  const Ls = LESSONS.filter(L => L.extra);
  for (const L of Ls) for (let t = 0; t < N; t++) { let qs; try { qs = L.extra(); } catch (e) { add(L.id, 'extra() ' + e.message); break; }
    for (const q of qs) { if (q.__kind !== 'addPlay') continue; for (const r of q.__ad) { const k = L.id + ' ' + r.kind; let g; try { g = AD1_GAMES[r.kind](r.a, r.b, L.id === 26 ? 'sent' : L.id === 27 ? 'story' : undefined, r); } catch (e) { continue; }
      const st = { step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }; try { g.init && g.init(st); } catch (e) {}
      const chk = w => { let s; try { s = g.draw(st); } catch (e) { return; } const m = s.match(/\b(width|height|r|rx|ry)="-[\d.]+"/); if (m) add(k, w + ' negative ' + m[0]);
        if (t === 0) { host.innerHTML = `<svg viewBox="0 0 600 340" class="pw1-scene ad1-scene">${p1Ink(s)}</svg>`; const b = refs(); if (b) add(k, w + ' missing ' + b); } };
      chk('start'); let n = 0; if (g.key && g.tap) while (!st.ready && n++ < 60) { try { const w = g.tap(g.key(st), st); if (w && typeof w === 'object') break; } catch (e) { break; } }
      try { g.solve && g.solve(st); } catch (e) {} st.ready = true; chk('ready'); st.done = true; st.step = g.steps.length; chk('done'); } } }
  host.remove(); return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, [...v].slice(0, 2)])); }"""
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1180, 'height': 820})
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1500)
    pg.evaluate('SET.mute = true; window.say = () => {}; 0')
    bad = pg.evaluate(JS, 8)
    br.close()
for k, v in bad.items(): print('  ✗', k, ' | '.join(v))
print('\n' + ('all good ✓' if not bad else f'{len(bad)} problem(s)')); sys.exit(1 if bad else 0)
