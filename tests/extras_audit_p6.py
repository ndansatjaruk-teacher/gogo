#!/usr/bin/env python3
"""ตรวจเกมภาพในแบบฝึกหัดเสริม ป.6 ทุกด่าน (701–876) แบบสุ่มเล่นจำนวนมาก — v433 (ป.5 ด่าน 501–672: --grade 5, v434 · ป.4 ด่าน 401–498 และ 1421–1505: --grade 4, v436 · ป.3 ด่าน 101–118 และ 1201–1406: --grade 3, v437 · ป.2 ด่าน 41–88 และ 901–1043: --grade 2, v438 · ป.1 ด่าน 1–38 และ 201–339 (เฉพาะ Q.addPlay ใช้รอบจริงจาก L.extra()): --grade 1, v439 · --only เป็น regex ต่อท้าย ^ เช่น 'c2[A-Z]')
  python3 tests/extras_audit_p6.py [--n 12] [--only c6t] [--grade 1|2|3|4|5]
  ป.2–ป.5: ระดับ = รอบที่ 0/1/2 ของ AD1_GEN (เกม ป.5 ไม่มีชนิด <kind>0/1/2); เป้าผ่านถ้าจุดกลางของกลุ่ม หรือจุดกลางของชิ้นลูกชิ้นใดชิ้นหนึ่ง แตะโดนเป้านั้น (เส้น: จุด 25/50/75% ตามความยาว)
  ทุกชนิดเกม × 3 ระดับ × n ครั้ง (วาดลง SVG ขนาดจริง 600 × 340):
    · จุดกลางของเป้าแตะ (ชิ้นแรกของ data-t นั้น) ต้องแตะโดนเป้าเดียวกัน — ไม่ถูกป้าย/รูปอื่นบัง
    · ข้อความทุกบรรทัดอยู่ในกรอบภาพ · ไม่มี NaN / undefined / Infinity ในภาพ คำถาม ตัวช่วย ตัวเลือก
    · แตะเป้าที่ไม่ใช่คีย์ทุกเป้า (ทีละเป้า บนสถานะใหม่) ไม่ error · คีย์พาไปจนพร้อมตอบ · ตัวเลือกมีคำตอบและไม่ซ้ำ
    · ตอบครบทุกขั้นแล้ววาด/ข้อความจบได้
"""
import argparse, json, pathlib, sys
from playwright.sync_api import sync_playwright
ROOT = pathlib.Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('--n', type=int, default=12); ap.add_argument('--only', default=''); ap.add_argument('--grade', type=int, default=6); a = ap.parse_args()
JS = r"""([N, ONLY, GR]) => { const IN = GR === 1 ? (id => id <= 40 || (id >= 200 && id < 400)) : GR === 2 ? (id => (id >= 41 && id <= 88) || (id >= 901 && id <= 1043)) : GR === 3 ? (id => (id >= 101 && id <= 118) || (id >= 1201 && id <= 1410)) : GR === 4 ? (id => (id >= 401 && id <= 499) || (id >= 1421 && id <= 1509)) : GR === 5 ? (id => id >= 501 && id <= 699) : (id => id >= 701 && id <= 899); const out = [], kinds = new Set();
  const pool = {}; LESSONS.filter(L => IN(L.id) && L.extra).forEach(L => { for (let t = 0; t < (GR === 1 ? Math.max(3, N) : 1); t++) L.extra().forEach(q => q.__ad && q.__ad.forEach(r => { kinds.add(r.kind); (pool[r.kind] = pool[r.kind] || []).push(r); })); }); /* ป.1: บางด่านไม่ใช่ Q.addPlay (ไม่มี __ad) — ข้าม; ใช้รอบจริงจาก L.extra() */
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 600 340'); svg.setAttribute('width', '600'); svg.setAttribute('height', '340');
  svg.style.cssText = 'position:fixed;left:0;top:0;z-index:999999;background:#fff'; document.body.append(svg); const R = svg.getBoundingClientRect(); const css = document.createElement('style'); css.textContent = '*{animation:none!important;transition:none!important}'; document.head.append(css);
  const BAD = /NaN|undefined|Infinity|\[object/;
  const mk = (k, lv, t) => { const P = pool[k], r1 = GR === 1 ? P[(lv * N + t) % P.length] : null, v = r1 ? [r1.a, r1.b, r1.lv] : GR !== 6 && AD1_GEN[k] ? AD1_GEN[k](lv) : [t, 0, lv], g = AD1_GAMES[k](v[0], v[1], undefined, r1 ? { ...r1 } : { kind: k, a: v[0], b: v[1], lv: v[2] }), st = { step: 0, ready: g.ready, done: false, help: false, wrong: 0, pc: 0 }; g.init && g.init(st); return [g, st]; };
  const clone = st => JSON.parse(JSON.stringify(st));
  const check = (k, lv, g, st, tag) => { const s = g.draw(st); if (BAD.test(s)) out.push(`${k}${lv} ${tag}: NaN/undefined in picture`); svg.innerHTML = s; const msg = [];
    [...svg.querySelectorAll('text')].forEach(t => { if (!t.textContent.trim()) return; const b = t.getBoundingClientRect(); if (b.width && (b.left < R.left - 3 || b.right > R.right + 3 || b.top < R.top - 3 || b.bottom > R.bottom + 3)) msg.push(`text out of frame "${t.textContent.slice(0, 20)}"`); });
    const TB = [...svg.querySelectorAll('text')].filter(t => t.textContent.trim() && getComputedStyle(t).opacity !== '0' && !t.closest('[opacity="0"]') && !t.closest('.rh-drive'))  /* .rh-drive = รถที่กำลังขับออก (หายไปเอง) */.map(t => [t, t.getBoundingClientRect()]);
    for (let i = 0; i < TB.length; i++) for (let j = i + 1; j < TB.length; j++) { const [ta, a] = TB[i], [tb, b] = TB[j], w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 4 && h > 4 && w * h > .35 * Math.min(a.width * a.height, b.width * b.height)) msg.push(`text overlaps "${ta.textContent.slice(0, 14)}" / "${tb.textContent.slice(0, 14)}"`); }
    const seen = new Set(); [...svg.querySelectorAll('[data-t]')].forEach(el => { const id = el.dataset.t; if (seen.has(id)) return; seen.add(id); const b = el.getBoundingClientRect(); if (!b.width && !b.height) return;
      const at = q => { const x = q.left + q.width / 2, y = q.top + q.height / 2, hit = document.elementFromPoint(x, y), h = hit && hit.closest && hit.closest('[data-t]'); return [h && h.dataset.t === id, h ? h.dataset.t : (hit ? hit.tagName : 'nothing')]; };
      const along = c => { if (c.tagName !== 'path' || !c.getTotalLength) return false; const n = c.getTotalLength(), M = c.getScreenCTM(); return [.25, .5, .75].some(f => { const pt = c.getPointAtLength(n * f), x = M.a * pt.x + M.c * pt.y + M.e, y = M.b * pt.x + M.d * pt.y + M.f; return at({ left: x, top: y, width: 0, height: 0 })[0]; }); };
      const r0 = at(b); if (r0[0] || (GR !== 6 && [...el.children].some(c => { const q = c.getBoundingClientRect(); return (q.width || q.height) && (at(q)[0] || along(c)); }))) return; msg.push(`tap centre of ${id} hits ${r0[1]}`); });
    msg.forEach(m => out.push(`${k}${lv} ${tag}: ${m}`)); return [...seen]; };
  [...kinds].filter(k => !ONLY || new RegExp('^' + ONLY).test(k)).forEach(k => { for (let lv = 0; lv < 3; lv++) for (let t = 0; t < N; t++) { try {
    let [g, st] = mk(k, lv, t); const txt = () => [g.ask(st), typeof g.hint === 'function' ? g.hint(st) : g.hint].join(' '); if (BAD.test(txt())) out.push(`${k}${lv}: NaN/undefined in ask/hint "${txt().slice(0, 60)}"`);
    g.steps.forEach((sp, i) => { const o = (sp.opts || ad1Opts(sp.ans)).map(String); if (!o.includes(String(sp.ans))) out.push(`${k}${lv} step${i}: answer ${sp.ans} not in ${o}`); if (new Set(o).size !== o.length) out.push(`${k}${lv} step${i}: duplicate choices ${o}`); if (o.length < 2) out.push(`${k}${lv} step${i}: only ${o.length} choice`); if (o.some(x => BAD.test(x))) out.push(`${k}${lv} step${i}: bad choice ${o}`); });
    let guard = 0;
    while (!st.ready && !st.win && g.key && guard++ < 80) { const ids = check(k, lv, g, st, `tap${guard}`), key = g.key(st);
      if (key == null || !ids.includes(key)) { out.push(`${k}${lv}: key ${key} is not a tap target (${ids.slice(0, 6)})`); break; }
      if (guard < 4) ids.filter(id => id !== key).forEach(id => { const s2 = clone(st); try { g.tap(id, s2); g.draw(s2); txt(); } catch (e) { out.push(`${k}${lv}: wrong tap ${id} throws ${e.message}`); } });
      const before = JSON.stringify(st), w = g.tap(key, st); if (w && typeof w === 'object' && w.bad) { out.push(`${k}${lv}: key tap ${key} says wrong: ${w.bad}`); break; } if (JSON.stringify(st) === before && !st.ready) { out.push(`${k}${lv}: key tap ${key} changes nothing`); break; } }
    if (!st.ready && !st.win && g.key) out.push(`${k}${lv}: never ready`); if (st.win) { check(k, lv, g, st, 'win'); continue; } /* เกมแบบชนะในภาพ (st.win) ไม่มีขั้นตอบ */
    st.ready = true; check(k, lv, g, st, 'ready'); g.steps.forEach((_, i) => { st.step = i; if (i && g.onStep) { g.onStep(st); let q = 0; while (!st.ready && !st.win && g.key && q++ < 40) g.tap(g.key(st), st); st.ready = true; } /* engine: onStep only after a step is answered; interleaved games ask for a tap again */ check(k, lv, g, st, `step${i}`); if (BAD.test(txt())) out.push(`${k}${lv} step${i}: NaN/undefined in ask/hint`); });
    st.done = true; st.step = g.steps.length; check(k, lv, g, st, 'done'); const dm = (g.doneMsg ? g.doneMsg(st) : '') + g.ask(st); if (BAD.test(dm)) out.push(`${k}${lv}: NaN/undefined in done text`);
  } catch (e) { out.push(`${k}${lv}: throws ${e.message} @ ${String(e.stack).split("\n").slice(1, 3).join(" | ").slice(0, 160)}`); } } });
  svg.remove(); const cnt = {}; out.forEach(m => { const key = m.replace(/\d+(\.\d+)?/g, '#').replace(/"[^"]*"/g, '""'); cnt[key] = (cnt[key] || 0) + 1; });
  return { kinds: kinds.size, problems: Object.entries(cnt).sort((x, y) => y[1] - x[1]).map(([m, c]) => `×${c} ${out.find(o => o.replace(/\d+(\.\d+)?/g, '#').replace(/"[^"]*"/g, '""') === m)}`) }; }"""
with sync_playwright() as p:
    br = p.chromium.launch(); pg = br.new_page(viewport={'width': 1180, 'height': 820})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto((ROOT / 'dist' / 'index.html').as_uri()); pg.wait_for_timeout(1200)
    r = pg.evaluate(JS, [a.n, a.only, a.grade])
    print(f"{r['kinds']} kinds × 3 levels × {a.n}")
    for m in r['problems'][:80]: print('  ✗', m)
    if errs: print('  ✗ page error:', errs[0])
    br.close()
print('\n' + ('all good ✓' if not r['problems'] and not errs else f"{len(r['problems'])} problem kind(s)")); sys.exit(1 if r['problems'] or errs else 0)
