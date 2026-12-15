/* =========================================================
   ม.2 บทที่ 1 ทฤษฎีบทพีทาโกรัส — หน้าสอน (v332 · ผู้ใช้ขอ) · prefix pgd · วางท้าย order.txt (ใช้ h6dB r4dShow q5dChip g5dTry จาก ป.4–ป.6 และ tgScene จาก m3t.js)
   ประเด็นละหน้า: ① ดูภาพ (กระดานครู ทีละจังหวะ) → ลงมือเอง (ลากจุดบนรูป: สี่เหลี่ยมบนด้านโต/เล็กตาม · บันไดเลื่อน · บานพับเปิดมุม · แผนที่เดิน …
   ภาพ ตัวเลข สมการ เปลี่ยนพร้อมกัน ทำภารกิจครบจึงไปต่อ) → ② ทำให้ดู (ดินสอเขียนบนรูปและกระดาษทีละขั้น) → ③ ลองทำ (ข้อจากเกมของด่านนั้น)
   ========================================================= */
const pgdT = (x, y, t, col = H6C.ink, cls = 'r4d-tx', anc = 'middle') => h6dT(x, y, t, col, cls, anc);
const pgdAt = (x, y, s, k = 1) => `<g transform="translate(${a4n(x)} ${a4n(y)})${k !== 1 ? ` scale(${k})` : ''}">${s}</g>`;
const pgdTry = (L, title, maxDiff = 4) => g5dTry(L.id, () => { const qs = L.game().filter(q => (q.__diff ?? 5) <= maxDiff); return qs.length ? pick(qs) : null; }, title);
const pgdShow = (title, o) => r4dShow(title, o);
const pgdWrap = () => h('div', { class: 'colstack no-side tg-pg' }, h6wait());
const pgdC2 = n => { const r = pgRootV(n); return r != null ? pgN(r) : `√${pgN(n)} ≈ ${pgN(Math.round(Math.sqrt(n) * 100) / 100)}`; };
/* which handle the finger took: the nearest one when a new drag starts (no move for 300 ms), then keep it */
const pgdGrab = (st, p, hs) => { const now = performance.now(); if (st.h && now - (st.t || 0) < 300) return { h: st.h, t: now }; let best = null, bd = 1e9; Object.entries(hs).forEach(([k, q]) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < bd) { bd = d; best = k; } }); return { h: best, t: now }; };
const pgdHandle = (x, y, c = H6C.o) => `<circle cx="${a4n(x)}" cy="${a4n(y)}" r="19" fill="${c}" fill-opacity=".16"/><circle cx="${a4n(x)}" cy="${a4n(y)}" r="10" fill="${c}" stroke="#fff" stroke-width="2.6"/>`; /* v455: จุดลากเล็กลง (ลากตรงไหนของรูปก็ได้อยู่แล้ว) */
const pgdGridBg = (x0, y0, x1, y1, U) => { let s = ''; for (let x = x0; x <= x1 + .1; x += U) s += `<path d="M${a4n(x)} ${y0} V${y1}" stroke="#E3E8F2" stroke-width="1"/>`; for (let y = y0; y <= y1 + .1; y += U) s += `<path d="M${x0} ${a4n(y)} H${x1}" stroke="#E3E8F2" stroke-width="1"/>`; return s; };

/* ---------- ลงมือเอง: แตะด้านตรงข้ามมุมฉาก หลายรูปต่อกัน ---------- */
function pgdTapSeq(list) {
  const wrap = pgdWrap(), fig = h('div', { class: 'tg-board ia pg-tap' }), out = fNote2(); let i = 0, busy = false;
  const draw = (hl, bad) => { fig.innerHTML = pgTri({ ...list[i], tap: true, hl: hl ? [hl] : [], bad, auto: 280, pad: 44 }).svg.replace('class="tg-tri pg-tri"', 'class="tg-tri pg-tri pg-big"');
    fig.querySelectorAll('.pg-hit').forEach(p => p.onclick = e => { e.stopPropagation(); if (busy) return; const k = p.dataset.k;
      if (k !== 'c') { sfx.no(); draw(null, k); out.innerHTML = 'ด้านนี้ชนกับมุมฉาก เป็น<b>ด้านประกอบมุมฉาก</b> — ลองหาด้านที่อยู่ตรงข้ามมุมฉาก'; return; }
      draw('c'); sfx.pop(i + 3); i++; out.innerHTML = `ถูกต้อง! ด้านนี้อยู่ตรงข้ามมุมฉาก (${i}/${list.length})`;
      if (i === list.length) { sfx.ok(); out.innerHTML = `ครบ ${list.length} รูปแล้ว — หมุนหรือกลับด้านอย่างไร ด้านตรงข้ามมุมฉากก็คือด้านที่<b>ไม่แตะมุมฉาก</b>`; teachDone(wrap); return; }
      busy = true; setTimeout(() => { busy = false; draw(); }, 900); }); };
  draw(); out.innerHTML = `แตะ<b>ด้านตรงข้ามมุมฉาก</b> (รูปที่ 1/${list.length})`; wrap.append(h('div', { class: 'cap' }, 'หามุมฉากก่อน แล้วแตะด้านที่อยู่ตรงข้ามมุมนั้น'), fig, out); return wrap; }

/* ---------- ลงมือเอง: ลากจุด B (ซ้าย–ขวา) และจุด A (ขึ้น–ลง) — สี่เหลี่ยมจัตุรัสบนด้านทั้งสามโต/เล็กตาม ---------- */
function pgdSqSim() { const U = 20, O = [30 + 6 * U, 20 + 12 * U], W = 30 + 18 * U + 24, H = 20 + 18 * U + 16;
  return tgScene({ W, H, st: { a: 4, b: 1 }, cap: 'ลาก<b>จุดสีส้ม</b> เปลี่ยนความยาวด้านประกอบมุมฉาก แล้วดูพื้นที่ของสี่เหลี่ยมจัตุรัสทั้งสามรูป',
    svg: st => { const T = pgTri({ pts: { C: [0, 0], B: [st.a, 0], A: [0, st.b] }, org: O, scale: U, sq: true, grid: true, W, H });
      const ar = k => { const c = T.sqC(k), v = k === 'a' ? st.a * st.a : k === 'b' ? st.b * st.b : st.a * st.a + st.b * st.b; return pgTx(c[0], c[1] + 9, v, PGC.ink, 'pg-ar'); };
      return pgdGridBg(O[0] - 6 * U, O[1] - 12 * U, O[0] + 12 * U, O[1] + 6 * U, U) + T.inner + ar('a') + ar('b') + ar('c') + pgdHandle(T.S.B[0], T.S.B[1]) + pgdHandle(T.S.A[0], T.S.A[1]); },
    drag: (p, st) => { const g = pgdGrab(st, p, { B: [O[0] + st.a * U, O[1]], A: [O[0], O[1] - st.b * U] }), n = { ...st, ...g };
      if (g.h === 'B') n.a = Math.max(1, Math.min(6, Math.round((p[0] - O[0]) / U))); else n.b = Math.max(1, Math.min(6, Math.round((O[1] - p[1]) / U))); return n; },
    info: st => `${st.a}² + ${st.b}² = ${st.a * st.a} + ${st.b * st.b} = <b>${st.a * st.a + st.b * st.b}</b> = พื้นที่สี่เหลี่ยมบนด้านตรงข้ามมุมฉาก`,
    missions: [['รูปใหญ่มีพื้นที่ 13', st => st.a * st.a + st.b * st.b === 13], ['รูปใหญ่มีพื้นที่ 25', st => st.a * st.a + st.b * st.b === 25], ['ด้านประกอบมุมฉากยาวเท่ากัน', st => st.a === st.b]] }); }

/* ---------- ลงมือเอง: ลากจุดบนตาราง — ความยาวด้านตรงข้ามมุมฉาก c คำนวณสด ---------- */
function pgdHypSim() { const U = 26, O = [50, 268], W = 50 + 10 * U + 40, H = 314;
  return tgScene({ W, H, st: { a: 2, b: 2 }, cap: 'ลาก<b>จุดสีส้ม</b> บนตาราง (ช่องละ 1 หน่วย) ดูความยาวด้านตรงข้ามมุมฉาก',
    svg: st => { const T = pgTri({ pts: { C: [0, 0], B: [st.a, 0], A: [0, st.b] }, org: O, scale: U, W, H, lab: { a: String(st.a), b: String(st.b), c: 'c' }, col: true });
      return pgdGridBg(O[0], O[1] - 9 * U, O[0] + 10 * U, O[1], U) + T.inner + pgdHandle(T.S.B[0], T.S.B[1]) + pgdHandle(T.S.A[0], T.S.A[1]); },
    drag: (p, st) => { const g = pgdGrab(st, p, { B: [O[0] + st.a * U, O[1]], A: [O[0], O[1] - st.b * U] }), n = { ...st, ...g };
      if (g.h === 'B') n.a = Math.max(1, Math.min(10, Math.round((p[0] - O[0]) / U))); else n.b = Math.max(1, Math.min(9, Math.round((O[1] - p[1]) / U))); return n; },
    info: st => { const c2 = st.a * st.a + st.b * st.b; return `c² = ${st.a}² + ${st.b}² = ${c2}&emsp;→&emsp;c = <b>${pgdC2(c2)}</b>`; },
    missions: [['c = 5', st => st.a * st.a + st.b * st.b === 25], ['c = 10', st => st.a * st.a + st.b * st.b === 100], ['c ไม่เป็นจำนวนเต็ม', st => pgRootV(st.a * st.a + st.b * st.b) == null]] }); }

/* ---------- ลงมือเอง: บันไดยาว 10 ม. ลากเชิงบันได — ความสูงเปลี่ยนตาม (b² = 10² − a²) ---------- */
function pgdLadderSim() { const U = 26, G = 290, Wx = 330, W = 420, H = 320;
  return tgScene({ W, H, st: { a: 3 }, cap: 'ลาก<b>เชิงบันได</b> (จุดสีส้ม) เข้า–ออกจากกำแพง บันไดยาว 10 เมตรเสมอ',
    svg: st => { const b = Math.sqrt(100 - st.a * st.a), F = [Wx - st.a * U, G], T = [Wx, G - b * U];
      let s = `<path d="M10 ${G} H410" stroke="#B9A98A" stroke-width="4"/><rect x="${Wx}" y="20" width="40" height="${G - 20}" fill="#E7DDF6" stroke="#B7AED3" stroke-width="2"/>`;
      for (let x = 0; x <= 9; x++) s += `<path d="M${Wx - x * U} ${G} v8" stroke="#9C93BE" stroke-width="1.4"/>` + pgdT(Wx - x * U, G + 24, x, '#8E86B0', 'r4d-sm');
      s += `<path d="M${a4n(F[0])} ${G} L${a4n(T[0])} ${a4n(T[1])}" stroke="#B5462F" stroke-width="7" stroke-linecap="round"/><path d="M${Wx - 6} ${G} V${a4n(T[1])}" stroke="${PGC.a}" stroke-width="2.4" stroke-dasharray="6 5"/>` + pgRA(Wx, G, -1, -1);
      s += pgTx((F[0] + T[0]) / 2 - 14, (G + T[1]) / 2, '10', '#B5462F', 'tg-sv', 'end') + pgTx(Wx + 48, (G + T[1]) / 2 + 8, pgN(Math.round(b * 100) / 100), PGC.a, 'tg-sv', 'start') + pgTx((F[0] + Wx) / 2, G - 10, st.a, PGC.o) + pgdHandle(F[0], G);
      return s; },
    drag: (p, st) => ({ a: Math.max(1, Math.min(9, Math.round((Wx - p[0]) / U))) }),
    info: st => { const b2 = 100 - st.a * st.a; return `ความสูง² = 10² − ${st.a}² = 100 − ${st.a * st.a} = ${b2}&emsp;→&emsp;ความสูง = <b>${pgdC2(b2)}</b> ม.`; },
    missions: [['เชิงบันไดห่าง 6 ม.', st => st.a === 6], ['เชิงบันไดห่าง 8 ม.', st => st.a === 8], ['ความสูงไม่เป็นจำนวนเต็ม', st => pgRootV(100 - st.a * st.a) == null]] }); }

/* ---------- ลงมือเอง: บานพับ — ด้าน 3 กับ 4 คงที่ ลากเปิดมุม C แล้วเทียบ c² กับ 3² + 4² = 25 ---------- */
function pgdHingeSim() { const U = 46, O = [190, 250], W = 420, H = 300;
  return tgScene({ W, H, st: { d: 60 }, cap: 'ลาก<b>จุดสีส้ม</b> เปิด–หุบมุม C ด้าน CA ยาว 3 และ CB ยาว 4 เท่าเดิม',
    svg: st => { const r = st.d * Math.PI / 180, A = [O[0] + 3 * U * Math.cos(r), O[1] - 3 * U * Math.sin(r)], B = [O[0] + 4 * U, O[1]], c2 = 25 - 24 * Math.cos(r), kd = Math.abs(st.d - 90) < .1 ? 0 : st.d < 90 ? 1 : 2, col = [H6C.g, H6C.b, H6C.p][kd];
      let s = `<path d="M${O[0]} ${O[1]} L${a4n(B[0])} ${B[1]} L${a4n(A[0])} ${a4n(A[1])} Z" fill="${PGC.fill}" stroke="${PGC.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M${a4n(A[0])} ${a4n(A[1])} L${a4n(B[0])} ${B[1]}" stroke="${col}" stroke-width="6" stroke-linecap="round"/>`;
      s += kd === 0 ? `<path d="M${O[0] + 16} ${O[1]} V${O[1] - 16} H${O[0]}" fill="none" stroke="${PGC.ink}" stroke-width="2.2"/>` : `<path d="M${O[0] + 30} ${O[1]} A30 30 0 0 0 ${a4n(O[0] + 30 * Math.cos(r))} ${a4n(O[1] - 30 * Math.sin(r))}" fill="none" stroke="${col}" stroke-width="3"/>`;
      s += pgTx(O[0] + 44 * Math.cos(r / 2), O[1] - 44 * Math.sin(r / 2) + 8, st.d + '°', col, 'r4d-tx') + pgTx(O[0] - 16, O[1] + 22, 'C', '#3A2F6B', 'pg-nm') + pgTx(B[0] + 14, O[1] + 22, 'B', '#3A2F6B', 'pg-nm') + pgTx(A[0], A[1] - 22, 'A', '#3A2F6B', 'pg-nm');
      s += pgTx((O[0] + B[0]) / 2, O[1] + 30, '4') + pgTx((O[0] + A[0]) / 2 - 18 * Math.sin(r), (O[1] + A[1]) / 2 - 18 * Math.cos(r) + 6, '3') + pgTx((A[0] + B[0]) / 2 + 18, (A[1] + B[1]) / 2, 'c', col, 'tg-sv', 'start');
      return s + pgdHandle(A[0], A[1]); },
    drag: (p, st) => { let d = Math.atan2(O[1] - p[1], p[0] - O[0]) * 180 / Math.PI; if (d < 0) d += 360; d = Math.max(30, Math.min(150, Math.round(d / 5) * 5)); return { d }; },
    info: st => { const c2 = Math.round((25 - 24 * Math.cos(st.d * Math.PI / 180)) * 100) / 100, kd = Math.abs(st.d - 90) < .1 ? 0 : st.d < 90 ? 1 : 2;
      return `c² ≈ <b>${pgN(c2)}</b> ${['=', '<', '>'][kd]} 3² + 4² = 25&emsp;→&emsp;<b>${PG_CLS[kd]}</b>`; },
    missions: [['ทำมุมฉาก', st => st.d === 90], ['ทำมุมแหลม', st => st.d < 90], ['ทำมุมป้าน', st => st.d > 90]] }); }

/* ---------- ลงมือเอง: ลากมุมสี่เหลี่ยมผืนผ้า — เส้นทแยงมุมยาวเท่าใด ---------- */
function pgdRectSim() { const U = 26, O = [40, 262], W = 40 + 13 * U + 30, H = 290;
  return tgScene({ W, H, st: { w: 4, h: 2 }, cap: 'ลาก<b>มุมสีส้ม</b> เปลี่ยนความกว้างและความยาว ดูเส้นทแยงมุม',
    svg: st => { const x1 = O[0] + st.w * U, y1 = O[1] - st.h * U;
      return pgdGridBg(O[0], O[1] - 9 * U, O[0] + 13 * U, O[1], U) + `<rect x="${O[0]}" y="${a4n(y1)}" width="${st.w * U}" height="${st.h * U}" fill="${PGC.fill}" stroke="${PGC.ink}" stroke-width="3"/><path d="M${O[0]} ${O[1]} L${a4n(x1)} ${a4n(y1)}" stroke="${PGC.c}" stroke-width="4"/>` + pgRA(x1, O[1], -1, -1)
        + pgTx((O[0] + x1) / 2, O[1] - 10, st.w, PGC.ink, 'tg-sv') + pgTx(x1 + 10, (O[1] + y1) / 2 + 8, st.h, PGC.ink, 'tg-sv', 'start') + pgdHandle(x1, y1); },
    drag: (p, st) => ({ w: Math.max(1, Math.min(13, Math.round((p[0] - O[0]) / U))), h: Math.max(1, Math.min(9, Math.round((O[1] - p[1]) / U))) }),
    info: st => { const d2 = st.w * st.w + st.h * st.h; return `เส้นทแยงมุม² = ${st.w}² + ${st.h}² = ${d2}&emsp;→&emsp;เส้นทแยงมุม = <b>${pgdC2(d2)}</b>`; },
    missions: [['เส้นทแยงมุมยาว 5', st => st.w * st.w + st.h * st.h === 25], ['เส้นทแยงมุมยาว 10', st => st.w * st.w + st.h * st.h === 100], ['เส้นทแยงมุมยาว 13', st => st.w * st.w + st.h * st.h === 169]] }); }

/* ---------- ลงมือเอง: แผนที่ — ลากปลายทาง เทียบระยะที่เดินจริงกับระยะเส้นตรง ---------- */
function pgdWalkSim() { const U = 26, O = [44, 262], W = 44 + 13 * U + 34, H = 292;
  return tgScene({ W, H, st: { e: 2, n: 2 }, cap: 'ลาก<b>ธงปลายทาง</b> (ช่องละ 1 กม.) เดินไปทางตะวันออกก่อน แล้วเลี้ยวขึ้นเหนือ',
    svg: st => { const X = O[0] + st.e * U, Y = O[1] - st.n * U;
      return `<rect x="${O[0] - 20}" y="${O[1] - 9 * U - 14}" width="${13 * U + 40}" height="${9 * U + 34}" rx="12" fill="#F2F7EC"/>` + pgdGridBg(O[0], O[1] - 9 * U, O[0] + 13 * U, O[1], U)
        + `<path d="M${O[0]} ${O[1]} H${X} V${Y}" fill="none" stroke="${H6C.o}" stroke-width="5" stroke-linejoin="round"/><path d="M${O[0]} ${O[1]} L${X} ${Y}" stroke="${H6C.p}" stroke-width="3.4" stroke-dasharray="8 6"/>`
        + `<circle cx="${O[0]}" cy="${O[1]}" r="8" fill="${H6C.v}"/>` + pgTx((O[0] + X) / 2, O[1] + 24, st.e, H6C.o) + pgTx(X + 10, (O[1] + Y) / 2 + 8, st.n, H6C.o, 'tg-sv', 'start')
        + `<path d="M${X} ${Y} v-34 l20 8 l-20 8" fill="${H6C.p}" stroke="${H6C.p}" stroke-width="2.4" stroke-linejoin="round"/>` + pgdHandle(X, Y); },
    drag: (p, st) => ({ e: Math.max(1, Math.min(13, Math.round((p[0] - O[0]) / U))), n: Math.max(1, Math.min(9, Math.round((O[1] - p[1]) / U))) }),
    info: st => { const d2 = st.e * st.e + st.n * st.n; return `เดินจริง ${st.e} + ${st.n} = <b>${st.e + st.n}</b> กม.&emsp;ระยะเส้นตรง = ${pgdC2(d2)} กม.`; },
    missions: [['เส้นตรงยาว 5 กม.', st => st.e * st.e + st.n * st.n === 25], ['เส้นตรงยาว 13 กม.', st => st.e * st.e + st.n * st.n === 169], ['เดินจริง 14 กม. เส้นตรง 10 กม.', st => st.e + st.n === 14 && st.e * st.e + st.n * st.n === 100]] }); }

/* ---------- ลงมือเอง: วางแผน — แตะสามเหลี่ยมที่หาได้ก่อน ---------- */
function pgdPlan() { const Qd = pgQuad(6, 8, 24, { AB: '6', BC: '8', CD: '24', AD: '?' }), S = Qd.S, f = p => `${a4n(p[0])} ${a4n(p[1])}`;
  const wrap = pgdWrap(), fig = h('div', { class: 'tg-board ia' }), out = fNote2(); let step = 0;
  const draw = bad => { let x = Qd.s;
    if (step >= 1) x += `<path d="M${f(S.A)} L${f(S.B)} L${f(S.C)} Z" fill="${H6C.b}" fill-opacity=".18"/>` + pgTx((S.A[0] + S.C[0]) / 2 + 14, (S.A[1] + S.C[1]) / 2 - 2, '10', H6C.v, 'tg-sv', 'start');
    if (step >= 2) x += `<path d="M${f(S.A)} L${f(S.C)} L${f(S.D)} Z" fill="${H6C.p}" fill-opacity=".16"/>` + pgTx((S.A[0] + S.D[0]) / 2, (S.A[1] + S.D[1]) / 2 - 16, '26', H6C.p, 'tg-sv');
    if (bad) x += `<path d="M${f(S[bad[0]])} L${f(S[bad[1]])} L${f(S[bad[2]])} Z" fill="${PGC.bad}" fill-opacity=".14"/>`;
    x += `<path class="pg-pl" data-t="1" d="M${f(S.A)} L${f(S.B)} L${f(S.C)} Z" fill="transparent"/><path class="pg-pl" data-t="2" d="M${f(S.A)} L${f(S.C)} L${f(S.D)} Z" fill="transparent"/>`;
    fig.innerHTML = `<svg viewBox="0 0 ${Qd.W} ${Qd.H}" class="tg-tri pg-tri pg-big" aria-hidden="true">${x}</svg>`;
    fig.querySelectorAll('.pg-pl').forEach(p => p.onclick = e => { e.stopPropagation(); const t = +p.dataset.t;
      if (step === 0 && t === 2) { sfx.no(); draw('ACD'); out.innerHTML = 'สามเหลี่ยม ACD ยังรู้แค่ CD ด้านเดียว ยังหาไม่ได้ — ลองหาสามเหลี่ยมที่รู้ 2 ด้าน'; return; }
      if (step === 0 && t === 1) { step = 1; sfx.pop(3); draw(); out.innerHTML = 'สามเหลี่ยม ABC รู้ 2 ด้าน: AC² = 6² + 8² = 100 → <b>AC = 10</b> — ต่อไปแตะสามเหลี่ยม ACD'; return; }
      if (step === 1 && t === 2) { step = 2; sfx.ok(); draw(); out.innerHTML = 'ตอนนี้ ACD รู้ AC = 10 และ CD = 24: AD² = 10² + 24² = 676 → <b>AD = 26</b> ✓ ใช้ทฤษฎีบท 2 ครั้ง'; teachDone(wrap); } }); };
  draw(); out.innerHTML = 'หา AD — แตะสามเหลี่ยมที่<b>หาได้ก่อน</b>'; wrap.append(h('div', { class: 'cap' }, 'มุม B และมุม ACD เป็นมุมฉาก จะหา AD ต้องเริ่มจากสามเหลี่ยมไหน'), fig, out); return wrap; }

/* ---------- ลงมือเอง: แยกโจทย์ — ใช้ทฤษฎีบท หรือ บทกลับ ---------- */
function pgdSort() { const C = [['สามเหลี่ยมมุมฉาก ด้านประกอบมุมฉากยาว 9 และ 12 ซม. หาด้านตรงข้ามมุมฉาก', 0], ['สามเหลี่ยมมีด้านยาว 7, 24, 25 ซม. เป็นสามเหลี่ยมมุมฉากหรือไม่', 1], ['บันไดยาว 13 ม. เชิงบันไดห่างกำแพง 5 ม. ปลายบันไดสูงเท่าใด', 0], ['ด้าน 6, 7, 9 เป็นสามเหลี่ยมชนิดใด (มุมแหลม มุมฉาก มุมป้าน)', 1]];
  const wrap = pgdWrap(), out = fNote2(), done = new Set(), box = h('div', { class: 'pg-sort' });
  C.forEach(([t, k], i) => { const card = h('div', { class: 'pg-card' }, h('div', { class: 'pg-ct', html: t })), row = h('div', { class: 'pg-cb' });
    ['ทฤษฎีบท', 'บทกลับ'].forEach((lb, j) => row.append(h('button', { class: 'btn pg-pick', onclick: e => { e.stopPropagation(); if (done.has(i)) return;
      if (j !== k) { sfx.no(); out.innerHTML = k ? 'โจทย์นี้รู้ครบ 3 ด้าน และถามว่าเป็นมุมฉากไหม → ใช้<b>บทกลับ</b>' : 'โจทย์นี้รู้ว่ามีมุมฉาก และต้องการหาความยาวด้าน → ใช้<b>ทฤษฎีบท</b>'; return; }
      done.add(i); card.classList.add('ok'); e.currentTarget.classList.add('on'); sfx.pop(done.size + 2); out.innerHTML = `ถูกต้อง (${done.size}/${C.length})`; if (done.size === C.length) { sfx.ok(); out.innerHTML = 'แยกได้ครบแล้ว: <b>รู้มุมฉาก → หาด้าน</b> ใช้ทฤษฎีบท · <b>รู้ 3 ด้าน → ถามมุมฉาก</b> ใช้บทกลับ'; teachDone(wrap); } } }, lb)));
    card.append(row); box.append(card); });
  out.innerHTML = 'แตะเลือกให้ครบทุกการ์ด'; wrap.append(h('div', { class: 'cap' }, 'โจทย์แต่ละข้อใช้ทฤษฎีบทพีทาโกรัส หรือบทกลับ'), box, out); return wrap; }

/* ---------- กระดานพิสูจน์ด้วยการจัดชิ้น (a = 2, b = 3) ---------- */
const pgdProof = () => { const u = 36, a = 2 * u, b = 3 * u, S = a + b, y0 = 18, xL = 20, xR = 242, P = (x, y) => `${a4n(x)} ${a4n(y)}`;
  const tri = (p, q, r, c = '#FFE7A8') => `<path d="M${P(...p)} L${P(...q)} L${P(...r)} Z" fill="${c}" stroke="${H6C.ink}" stroke-width="2" stroke-linejoin="round" data-pop="1"/>`;
  const TL = [xL, y0], TR = [xL + S, y0], BR = [xL + S, y0 + S], BL = [xL, y0 + S], E1 = [xL + a, y0], E2 = [xL + S, y0 + a], E3 = [xL + S - a, y0 + S], E4 = [xL, y0 + S - a];
  const frame = x => `<rect x="${x}" y="${y0}" width="${S}" height="${S}" fill="#fff" stroke="${H6C.ink}" stroke-width="2.6"/>`;
  const left4 = tri(TL, E1, E4) + tri(TR, E2, E1) + tri(BR, E3, E2) + tri(BL, E4, E3), mid = `<path d="M${P(...E1)} L${P(...E2)} L${P(...E3)} L${P(...E4)} Z" fill="${PGC.sc}" stroke="${H6C.p}" stroke-width="2.6" data-pop="1"/>` + pgdT(xL + S / 2, y0 + S / 2 + 9, 'c²', H6C.p, 'r4d-big');
  const r0 = xR, right4 = tri([r0 + a, y0], [r0 + S, y0], [r0 + a, y0 + a]) + tri([r0 + S, y0], [r0 + S, y0 + a], [r0 + a, y0 + a]) + tri([r0, y0 + a], [r0 + a, y0 + a], [r0, y0 + S]) + tri([r0 + a, y0 + a], [r0 + a, y0 + S], [r0, y0 + S]);
  const sqs = `<rect x="${r0}" y="${y0}" width="${a}" height="${a}" fill="${PGC.sa}" stroke="${H6C.b}" stroke-width="2.6" data-pop="1"/>` + pgdT(r0 + a / 2, y0 + a / 2 + 9, 'a²', H6C.b, 'r4d-big') + `<rect x="${r0 + a}" y="${y0 + a}" width="${b}" height="${b}" fill="${PGC.sb}" stroke="${H6C.g}" stroke-width="2.6" data-pop="1"/>` + pgdT(r0 + a + b / 2, y0 + a + b / 2 + 9, 'b²', H6C.g, 'r4d-big');
  return h6dB('พิสูจน์ด้วยการจัดชิ้น', [
    [frame(xL) + frame(xR), 'สี่เหลี่ยมจัตุรัส 2 รูป ยาวด้านละ <b>a + b</b> เท่ากัน (พื้นที่เท่ากัน)'],
    [left4, 'วางสามเหลี่ยมมุมฉาก (ด้าน a, b, c) 4 รูปที่มุมทั้งสี่ของรูปซ้าย'], [mid, 'ที่ว่างตรงกลางเป็นสี่เหลี่ยมจัตุรัสยาวด้านละ c มีพื้นที่ <b>c²</b>'],
    [right4, 'ย้ายสามเหลี่ยม 4 รูปเดิมไปวางใหม่ในรูปขวา'], [sqs, 'ที่ว่างเหลือสี่เหลี่ยมจัตุรัส 2 รูป พื้นที่ <b>a²</b> และ <b>b²</b>'],
    [pgdT(220, 228, 'ที่ว่างเท่ากัน → a² + b² = c²', H6C.p, 'r4d-big'), 'เอาชิ้นเดิมออกเท่ากัน ที่ว่างจึงเท่ากัน: <b>a² + b² = c²</b>']], 'ที่ว่างเท่ากัน จึงได้ a² + b² = c²', { W: 440, H: 240 }); };

/* =========================================================
   หน้าสอนของแต่ละด่าน
   ========================================================= */
const PGD_TEACH = {
  8101: L => { const T = pgTri({ a: 4, b: 3, W: 400, H: 240, pad: 52, right: false }), mini = [{ a: 4, b: 3, rot: 90 }, { a: 3, b: 4, rot: 200, flip: 1 }, { a: 4, b: 2.4, rot: 152 }].map(o => pgTri({ ...o, W: 130, H: 170, pad: 22 })),
      M = (i, s) => pgdAt(6 + i * 134, 30, s), T2 = pgTri({ a: 4, b: 3, names: ['P', 'R', 'Q'], rot: 152, W: 360, H: 240, pad: 46 });
    return [
      h6dB('สามเหลี่ยมมุมฉาก', [[T.ra(H6C.o, 18) + pgdT(T.S.C[0] - 30, T.S.C[1] - 22, '90°', H6C.o), 'มุมนี้เป็น<b>มุมฉาก</b> (90°) สามเหลี่ยมที่มีมุมฉาก เรียกว่า<b>สามเหลี่ยมมุมฉาก</b>'],
        [T.side('a', H6C.b) + T.side('b', H6C.b), 'สองด้านที่ชนกันเป็นมุมฉาก เรียกว่า<b>ด้านประกอบมุมฉาก</b>'],
        [T.side('c', H6C.p) + pgdT(T.mid('c', 30)[0] - 6, T.mid('c', 30)[1], 'ด้านตรงข้ามมุมฉาก', H6C.p, 'pg-lb', 'start'), 'ด้านที่อยู่ตรงข้ามมุมฉาก เรียกว่า<b>ด้านตรงข้ามมุมฉาก</b>'],
        [pgdT(T.mid('a', 30)[0], T.mid('a', 30)[1] + 6, 'ด้านประกอบมุมฉาก', H6C.b, 'pg-lb'), 'ด้านตรงข้ามมุมฉาก<b>ยาวที่สุด</b>เสมอ เพราะอยู่ตรงข้ามมุมที่ใหญ่ที่สุด']], 'หามุมฉากก่อน แล้วดูด้านที่อยู่ตรงข้าม', { W: 400, H: 240, fig: T.inner }),
      h6dB('หมุนรูปก็ยังหาได้', [[mini.map((t, i) => M(i, `<path d="M${t.S.A} L${t.S.B} L${t.S.C} Z" fill="${PGC.fill}" stroke="${H6C.ink}" stroke-width="3" stroke-linejoin="round"/>`)).join(''), 'สามเหลี่ยมมุมฉาก 3 รูป หมุนไปคนละทาง'],
        ...mini.map((t, i) => [M(i, t.ra(H6C.o) + t.side('c', H6C.p)), `รูปที่ ${i + 1}: หามุมฉาก แล้วด้าน<b>ที่ไม่แตะมุมฉาก</b>คือด้านตรงข้ามมุมฉาก`])], 'ด้านตรงข้ามมุมฉาก = ด้านที่ไม่แตะมุมฉาก', { W: 400, H: 220 }),
      h6dOld('แตะด้านตรงข้ามมุมฉาก', el => el.append(pgdTapSeq([{ a: 4, b: 3, rot: 180 }, { a: 3, b: 4, rot: 62 }, { a: 5, b: 2.4, rot: 205, flip: 1 }, { a: 2.4, b: 4, rot: 300 }]))),
      pgdShow('บอกชื่อด้านทั้งสาม', { W: 360, H: 240, fig: T2.inner, q: 'สามเหลี่ยม PQR มีมุม Q เป็นมุมฉาก ด้านใดเป็นด้านตรงข้ามมุมฉาก',
        steps: [{ ink: T2.ra(H6C.o, 18), w: 'มุม Q = 90°', n: 'หามุมฉากก่อน' }, { ink: T2.side('c', H6C.p), w: 'ด้านตรงข้ามมุมฉาก คือ PR', n: 'ด้านที่ไม่มี Q', ans: 1 }, { ink: T2.side('a', H6C.b) + T2.side('b', H6C.b), w: 'ด้านประกอบมุมฉาก คือ PQ และ QR', n: 'มี Q ทั้งสองด้าน' }], fin: 'ด้านตรงข้ามมุมฉากไม่มีชื่อจุดยอดของมุมฉาก', say: 'ด้านตรงข้ามมุมฉากไม่มีชื่อจุดยอดของมุมฉาก' }),
      pgdTry(L, 'หาด้านตรงข้ามมุมฉาก', 3)]; },

  8102: L => { const g = (x, y, n, u, col, fill) => { let s = `<rect x="${x}" y="${y}" width="${n * u}" height="${n * u}" fill="${fill}" stroke="${col}" stroke-width="2.4" data-pop="1"/>`; for (let i = 1; i < n; i++) s += `<path d="M${x + i * u} ${y} v${n * u} M${x} ${y + i * u} h${n * u}" stroke="${col}" stroke-width=".9" opacity=".6" data-pop="1"/>`; return s; };
      const T = pgTri({ a: 4, b: 3, sq: true, grid: true, W: 400, H: 300, pad: 14 }), T2 = pgTri({ a: 8, b: 6, sq: true, W: 360, H: 270, pad: 12, sqLab: { a: '64', b: '36', c: '?' } });
    return [
      h6dB('พื้นที่สี่เหลี่ยมจัตุรัส', [[g(40, 70, 3, 30, H6C.b, PGC.sa), 'สี่เหลี่ยมจัตุรัสยาวด้านละ 3 มีช่อง 3 × 3'], [pgdT(85, 195, '3 × 3 = 9 = 3²', H6C.b), 'พื้นที่ = 9 เขียนเป็น <b>3²</b> (3 ยกกำลังสอง)'],
        [g(200, 40, 4, 30, H6C.g, PGC.sb), 'ยาวด้านละ 4 มีช่อง 4 × 4'], [pgdT(260, 195, '4 × 4 = 16 = 4²', H6C.g), 'พื้นที่ = 16 = <b>4²</b>'], [pgdT(200, 228, 'พื้นที่ = ด้าน × ด้าน = ด้าน²', H6C.p, 'r4d-big'), 'พื้นที่สี่เหลี่ยมจัตุรัส = <b>ด้าน²</b>']], 'พื้นที่สี่เหลี่ยมจัตุรัส = ด้าน × ด้าน', { W: 400, H: 240 }),
      h6dB('สี่เหลี่ยมบนด้านทั้งสาม', [[pgTx(T.sqC('b')[0], T.sqC('b')[1] + 9, '9', PGC.ink, 'pg-ar'), 'สร้างสี่เหลี่ยมจัตุรัสบนด้านยาว 3 ได้ <b>9</b> ช่อง'], [pgTx(T.sqC('a')[0], T.sqC('a')[1] + 9, '16', PGC.ink, 'pg-ar'), 'บนด้านยาว 4 ได้ <b>16</b> ช่อง'],
        [pgTx(T.sqC('c')[0], T.sqC('c')[1] + 9, '25', PGC.ink, 'pg-ar'), 'บนด้านตรงข้ามมุมฉาก (ยาว 5) ได้ <b>25</b> ช่อง'], [pgdT(330, 268, '9 + 16 = 25', H6C.p, 'r4d-big'), 'สองรูปเล็กรวมกัน <b>เท่ากับ</b>รูปใหญ่พอดี']], 'พื้นที่บนด้านตรงข้ามมุมฉาก = ผลบวกพื้นที่บนด้านประกอบมุมฉาก', { W: 400, H: 300, fig: T.inner }),
      h6dOld('ลากเปลี่ยนด้าน ดูพื้นที่', el => el.append(pgdSqSim())),
      pgdShow('พื้นที่รูปใหญ่และความยาวด้าน', { W: 360, H: 270, fig: T2.inner, q: 'สี่เหลี่ยมบนด้านประกอบมุมฉากมีพื้นที่ 36 และ 64 ตร.หน่วย ด้านตรงข้ามมุมฉากยาวเท่าใด',
        steps: [{ w: 'พื้นที่รูปใหญ่ = 36 + 64', n: 'รวมสองรูปเล็ก' }, { ink: pgTx(T2.sqC('c')[0], T2.sqC('c')[1] + 9, '100', H6C.p, 'pg-ar'), w: '= 100', wa: 1, n: '', off: ['.pg-unk'] }, { ink: T2.side('c', H6C.p), w: 'ด้านตรงข้ามมุมฉาก = 10', n: 'เพราะ 10 × 10 = 100', ans: 1 }], fin: 'รวมพื้นที่ แล้วหาด้านที่ยกกำลังสองได้พื้นที่นั้น', say: 'รวมพื้นที่ แล้วหาด้านที่ยกกำลังสองได้พื้นที่นั้น' }),
      pgdTry(L, 'พื้นที่บนด้าน')]; },

  8103: L => { const T = pgTri({ a: 4, b: 3, sq: true, W: 400, H: 300, pad: 14, lab: { a: 'a', b: 'b', c: 'c' }, labCol: true }), nm = ['D', 'F', 'E'], T2 = pgTri({ a: 12, b: 9, names: nm, lab: { a: '12', b: '9', c: '15' }, W: 360, H: 240, pad: 44, rot: 180 });
      const chip = [{ nm: ['A', 'B', 'C'], rot: 0, a: 4, b: 3 }, { nm: ['P', 'R', 'Q'], rot: 152, a: 4, b: 3 }, { nm: ['K', 'L', 'M'], rot: 250, a: 3, b: 4.2 }], cs = x => x + '²';
    return [
      h6dB('จากพื้นที่สู่สูตร', [[pgTx(T.sqC('a')[0], T.sqC('a')[1] + 9, 'a²', H6C.b, 'pg-ar'), 'สี่เหลี่ยมบนด้าน a มีพื้นที่ <b>a²</b>'], [pgTx(T.sqC('b')[0], T.sqC('b')[1] + 9, 'b²', H6C.g, 'pg-ar'), 'บนด้าน b มีพื้นที่ <b>b²</b>'],
        [pgTx(T.sqC('c')[0], T.sqC('c')[1] + 9, 'c²', H6C.p, 'pg-ar'), 'บนด้านตรงข้ามมุมฉาก c มีพื้นที่ <b>c²</b>'], [pgdT(330, 268, 'a² + b² = c²', H6C.p, 'r4d-big'), '<b>ทฤษฎีบทพีทาโกรัส</b>: a² + b² = c² เมื่อ c เป็นด้านตรงข้ามมุมฉาก']], 'a² + b² = c² (c = ด้านตรงข้ามมุมฉาก)', { W: 400, H: 300, fig: T.inner }),
      pgdProof(),
      h6dB('ยกกำลังสอง และด้านที่ยาวที่สุด', [[pgdT(200, 46, '5² = 5 × 5 = 25', H6C.b, 'r4d-big'), '<b>ยกกำลังสอง</b> คือคูณตัวเอง 2 ตัว'], [pgdT(200, 90, '5² ≠ 5 × 2', H6C.p, 'r4d-big'), 'ระวัง: 5² ไม่ใช่ 5 × 2 = 10'],
        [pgdT(200, 150, 'c² = a² + b²  มากกว่า a² และ b²', H6C.ink, 'r4d-tx'), 'c² ได้จาก a² บวกกับ b² ซึ่งเป็นบวก จึงมากกว่าทั้งคู่'], [pgdT(200, 196, 'c ยาวกว่า a และ b', H6C.p, 'r4d-big'), 'ด้านตรงข้ามมุมฉากจึง<b>ยาวที่สุด</b>เสมอ']], 'c² มากกว่า a² และ b² → c ยาวที่สุด', { W: 400, H: 220 }),
      q5dChip('เขียนสูตรตามชื่อด้าน', 'แตะเลือกสามเหลี่ยม ดูว่าสูตรเขียนอย่างไร (ดูให้ครบ 3 รูป)', [0, 1, 2], i => `△${chip[i].nm.slice().sort().join('')}`, i => { if (i == null) return { s: pgdT(200, 110, 'แตะชื่อสามเหลี่ยมด้านล่าง', '#8E86B0'), H: 220 };
        const o = chip[i], t = pgTri({ a: o.a, b: o.b, rot: o.rot, names: o.nm, W: 220, H: 220, pad: 40, hl: ['c'] }), e = `${cs(pgSN(o.nm, 'c'))} = ${cs(pgSN(o.nm, 'a'))} + ${cs(pgSN(o.nm, 'b'))}`;
        return { s: t.inner + pgdT(310, 104, `มุมฉากที่ ${o.nm[2]}`, H6C.o) + pgdT(310, 140, e, H6C.p, 'r4d-tx'), H: 220, note: `ด้านตรงข้ามมุมฉาก <b>${pgSN(o.nm, 'c')}</b> อยู่ข้างเดียว: <b>${e}</b>` }; }),
      pgdShow('เขียนสูตรแล้วตรวจด้วยตัวเลข', { W: 360, H: 240, fig: T2.inner, q: 'สามเหลี่ยม DEF มีมุม E เป็นมุมฉาก เขียนทฤษฎีบทพีทาโกรัส แล้วตรวจด้วยความยาวในรูป',
        steps: [{ ink: T2.side('c', H6C.p), w: 'ด้านตรงข้ามมุมฉาก = DF', n: 'ไม่มี E' }, { w: 'DF² = DE² + EF²', n: '', ans: 1 }, { w: '15² = 9² + 12²', n: 'แทนความยาว' }, { w: '225 = 81 + 144 ✓', n: 'เป็นจริง' }], fin: 'ด้านตรงข้ามมุมฉากยกกำลังสองอยู่ข้างเดียว', say: 'ด้านตรงข้ามมุมฉากยกกำลังสองอยู่ข้างเดียว' }),
      pgdTry(L, 'เขียนทฤษฎีบทพีทาโกรัส')]; },

  8104: L => { const T = pgTri({ a: 8, b: 6, lab: { a: '8', b: '6', c: '?' }, W: 230, H: 240, pad: 38 }), T2 = pgTri({ a: 15, b: 8, lab: { a: '15', b: '8', c: '?' }, W: 360, H: 220, pad: 40 }), T3 = pgTri({ a: 1.2, b: 0.9, lab: { a: '1.2', b: '0.9', c: '?' }, W: 360, H: 230, pad: 42, rot: 180 });
      const nl = (v, x0, x1, y) => { const X = t => x0 + (t - 5) * (x1 - x0) / 3; let s = `<path d="M${x0 - 8} ${y} H${x1 + 8}" stroke="${H6C.ink}" stroke-width="2.4"/>`; for (let t = 5; t <= 8; t++) s += `<path d="M${X(t)} ${y - 8} v16" stroke="${H6C.ink}" stroke-width="2"/>` + pgdT(X(t), y + 28, t); return { s, dot: `<circle cx="${a4n(X(v))}" cy="${y}" r="7" fill="${H6C.p}"/>` + pgdT(X(v), y - 16, '√41 ≈ 6.4', H6C.p) }; }, N = nl(Math.sqrt(41), 90, 330, 168);
    return [
      h6dB('ขั้นตอนหาด้านตรงข้ามมุมฉาก', [[pgdT(325, 46, 'c² = a² + b²', H6C.p, 'r4d-big'), 'เขียนสูตรก่อน c คือด้านตรงข้ามมุมฉาก'], [pgdT(325, 92, 'c² = 6² + 8²'), 'แทนความยาวด้านประกอบมุมฉาก'], [pgdT(325, 132, 'c² = 36 + 64 = 100'), 'ยกกำลังสอง แล้วบวก'],
        [pgdT(325, 182, 'c = 10', H6C.g, 'r4d-big'), 'หาจำนวนที่ยกกำลังสองได้ 100 คือ <b>10</b>']], 'เขียนสูตร → แทนค่า → บวก → หาจำนวนที่ยกกำลังสองได้ผลรวม', { W: 440, H: 240, fig: T.inner }),
      h6dB('ถ้าผลรวมไม่ใช่กำลังสองพอดี', [[pgdT(210, 44, 'ด้านประกอบมุมฉาก 4 กับ 5: c² = 16 + 25 = 41'), 'ไม่มีจำนวนเต็มใดยกกำลังสองได้ 41'], [pgdT(210, 92, '6² = 36 < 41 < 49 = 7²', H6C.b), 'c จึงอยู่ระหว่าง 6 กับ 7'],
        [N.s + N.dot, 'บนเส้นจำนวน c อยู่ระหว่าง 6 กับ 7 ใกล้ 6 มากกว่า'], [pgdT(210, 226, 'c = √41 (อ่านว่า รากที่สองของ 41)', H6C.p, 'r4d-tx'), 'เขียนคำตอบเป็น <b>√41</b> คือจำนวนบวกที่ยกกำลังสองได้ 41']], 'c² = 41 → c = √41', { W: 420, H: 240 }),
      h6dOld('ลากจุด ดูความยาวด้านตรงข้ามมุมฉาก', el => el.append(pgdHypSim())),
      pgdShow('หาด้านตรงข้ามมุมฉาก', { W: 360, H: 220, fig: T2.inner, q: 'ด้านประกอบมุมฉากยาว 8 และ 15 ซม. หาความยาวด้านตรงข้ามมุมฉาก',
        steps: [{ w: 'c² = 8² + 15²', n: 'แทนค่าในสูตร' }, { w: 'c² = 64 + 225 = 289', n: 'ยกกำลังสอง แล้วบวก' }, { ink: pgTx(T2.mid('c')[0], T2.mid('c')[1] + 8, '17', H6C.g), w: 'c = 17 ซม.', n: 'เพราะ 17² = 289', ans: 1, off: ['.pg-unk'] }], fin: 'ตอบ 17 เซนติเมตร', say: 'ด้านตรงข้ามมุมฉากยาว 17 เซนติเมตร' }),
      pgdShow('ด้านเป็นทศนิยม', { W: 360, H: 230, fig: T3.inner, q: 'ด้านประกอบมุมฉากยาว 0.9 และ 1.2 เมตร หาความยาวด้านตรงข้ามมุมฉาก',
        steps: [{ w: 'c² = 0.9² + 1.2²', n: '' }, { w: 'c² = 0.81 + 1.44 = 2.25', n: '0.9 × 0.9 = 0.81' }, { ink: pgTx(T3.mid('c')[0], T3.mid('c')[1] + 8, '1.5', H6C.g), w: 'c = 1.5 ม.', n: '1.5 × 1.5 = 2.25', ans: 1, off: ['.pg-unk'] }], fin: 'ทศนิยมก็ใช้สูตรเดียวกัน', say: 'ทศนิยมก็ใช้สูตรเดียวกัน' }),
      pgdTry(L, 'หาด้านตรงข้ามมุมฉาก')]; },

  8105: L => { const T = pgTri({ a: 5, b: 12, lab: { a: '5', b: '?', c: '13' }, W: 220, H: 260, pad: 38 }), T2 = pgTri({ a: 0.7, b: 2.4, lab: { a: '0.7', b: '?', c: '2.5' }, W: 300, H: 260, pad: 40 }), T3 = pgTri({ a: 15, b: 20, lab: { a: '15', b: '?', c: '25' }, W: 330, H: 250, pad: 42, rot: 90 });
    return [
      h6dB('ย้ายข้าง หาด้านประกอบมุมฉาก', [[pgdT(320, 44, 'c² = a² + b²', H6C.ink, 'r4d-big'), 'เริ่มจากทฤษฎีบทเดิม'], [pgdT(320, 90, 'b² = c² − a²', H6C.p, 'r4d-big'), 'ย้าย a² ไป<b>ลบ</b>ออกจาก c²'], [pgdT(320, 136, 'b² = 13² − 5²'), 'แทนค่า'],
        [pgdT(320, 176, 'b² = 169 − 25 = 144'), ''], [pgdT(320, 224, 'b = 12', H6C.g, 'r4d-big'), '<b>b = 12</b> เพราะ 12² = 144']], 'หาด้านประกอบมุมฉาก: ลบ ไม่ใช่บวก', { W: 440, H: 260, fig: T.inner }),
      h6dB('ตรวจว่าคำตอบสมเหตุสมผล', [[pgdT(210, 50, 'ถ้าบวกผิด: b² = 13² + 5² = 194', H6C.bad), 'ถ้าเผลอบวกแทนลบ'], [pgdT(210, 100, 'b = √194 ≈ 13.9 ยาวกว่า 13', H6C.bad), 'ได้ด้านประกอบมุมฉากยาวกว่าด้านตรงข้ามมุมฉาก'],
        [pgdT(210, 160, 'เป็นไปไม่ได้ เพราะด้านตรงข้ามมุมฉากยาวที่สุด', H6C.ink), 'คำตอบนี้จึง<b>ผิด</b>'], [pgdT(210, 210, 'ด้านประกอบมุมฉากต้องสั้นกว่าด้านตรงข้ามมุมฉาก', H6C.g), 'ตรวจคำตอบทุกครั้ง: ต้องสั้นกว่าด้านตรงข้ามมุมฉาก']], 'คำตอบต้องสั้นกว่าด้านตรงข้ามมุมฉาก', { W: 420, H: 230 }),
      h6dOld('ลากเชิงบันได ดูความสูง', el => el.append(pgdLadderSim())),
      pgdShow('หาด้านประกอบมุมฉาก', { W: 330, H: 250, fig: T3.inner, q: 'ด้านตรงข้ามมุมฉากยาว 25 หน่วย ด้านประกอบมุมฉากยาว 15 หน่วย หาอีกด้าน',
        steps: [{ w: 'b² = 25² − 15²', n: 'ลบออกจากด้านตรงข้ามมุมฉาก' }, { w: 'b² = 625 − 225 = 400', n: '' }, { ink: pgTx(T3.mid('b')[0], T3.mid('b')[1] + 8, '20', H6C.g), w: 'b = 20', n: '20 < 25 ✓ สมเหตุสมผล', ans: 1, off: ['.pg-unk'] }], fin: 'ตอบ 20 หน่วย', say: 'อีกด้านยาว 20 หน่วย' }),
      pgdShow('ทศนิยม', { W: 300, H: 260, fig: T2.inner, q: 'ด้านตรงข้ามมุมฉากยาว 2.5 ม. ด้านประกอบมุมฉากยาว 0.7 ม. หาอีกด้าน',
        steps: [{ w: 'b² = 2.5² − 0.7²', n: '' }, { w: 'b² = 6.25 − 0.49 = 5.76', n: '' }, { ink: pgTx(T2.mid('b')[0], T2.mid('b')[1] + 8, '2.4', H6C.g), w: 'b = 2.4 ม.', n: '2.4 × 2.4 = 5.76', ans: 1, off: ['.pg-unk'] }], fin: '2.4 < 2.5 สมเหตุสมผล', say: 'อีกด้านยาว 2.4 เมตร' }),
      pgdTry(L, 'หาด้านประกอบมุมฉาก')]; },

  8106: L => { const T = pgTri({ a: 3, b: 4, lab: { a: '3x', b: '4x', c: '20' }, W: 210, H: 250, pad: 40 }), T2 = pgTri({ a: 1, b: 1, lab: { a: 'x', b: 'x', c: '√72' }, W: 300, H: 240, pad: 44 }), T3 = pgTri({ a: 12, b: 5, lab: { a: 'x + 7', b: 'x', c: '13' }, W: 340, H: 220, pad: 42 });
    return [
      h6dB('ด้านเป็นตัวแปร', [[pgdT(320, 40, '(3x)² + (4x)² = 20²', H6C.ink, 'r4d-tx'), 'ตั้งสมการจากทฤษฎีบท'], [pgdT(320, 82, '9x² + 16x² = 400', H6C.b), '(3x)² = 3x × 3x = <b>9x²</b> ไม่ใช่ 3x²'], [pgdT(320, 122, '25x² = 400'), 'รวมพจน์ที่มี x²'],
        [pgdT(320, 162, 'x² = 16'), 'หารด้วย 25 ทั้งสองข้าง'], [pgdT(320, 210, 'x = 4', H6C.g, 'r4d-big'), '<b>x = 4</b> (ความยาวต้องเป็นบวก) ด้านจึงยาว 12 และ 16']], 'ยกกำลังสองทั้งตัว (3x)² = 9x²', { W: 440, H: 250, fig: T.inner }),
      q5dChip('ลองแทนค่า x', 'สามเหลี่ยมมีด้าน 3x และ 4x แตะเลือกค่า x ดูความยาวทุกด้าน (ลองให้ครบ 3 ค่า)', [2, 3, 4, 5], x => `x = ${x}`, x => { if (x == null) return { s: pgdT(200, 110, 'แตะค่า x ด้านล่าง', '#8E86B0'), H: 220 };
        const t = pgTri({ a: 3, b: 4, lab: { a: String(3 * x), b: String(4 * x), c: String(5 * x) }, W: 200, H: 220, pad: 38, hl: x === 4 ? ['c'] : [] });
        return { s: t.inner + pgdT(300, 80, `${3 * x}² + ${4 * x}² = ${25 * x * x}`, H6C.ink) + pgdT(300, 124, `= ${5 * x}²`, H6C.p, 'r4d-big') + (x === 4 ? pgdT(300, 168, 'ด้านตรงข้ามมุมฉาก = 20 พอดี', H6C.g) : ''), H: 220, note: x === 4 ? 'x = 4 ทำให้ด้านตรงข้ามมุมฉากยาว 20 ตรงกับโจทย์' : `x = ${x} ด้านตรงข้ามมุมฉากยาว ${5 * x}` }; }),
      pgdShow('ด้านประกอบมุมฉากยาวเท่ากัน', { W: 300, H: 240, fig: T2.inner, q: 'ด้านประกอบมุมฉากยาว x เท่ากัน ด้านตรงข้ามมุมฉากยาว √72 หาค่า x',
        steps: [{ w: 'x² + x² = (√72)²', n: '' }, { w: '2x² = 72', n: '(√72)² = 72' }, { w: 'x² = 36', n: 'หารด้วย 2' }, { w: 'x = 6', n: 'เพราะ 6² = 36', ans: 1 }], fin: 'x = 6', say: 'x เท่ากับ 6' }),
      pgdShow('ตรวจคำตอบโดยแทนค่า', { W: 340, H: 220, fig: T3.inner, q: 'ด้านประกอบมุมฉากยาว x และ x + 7 ด้านตรงข้ามมุมฉากยาว 13 ค่า x เป็นเท่าใด',
        steps: [{ w: 'ต้องได้ x² + (x + 7)² = 169', n: '13² = 169' }, { w: 'ลอง x = 4: 16 + 121 = 137 ✗', n: 'น้อยไป' }, { w: 'ลอง x = 5: 25 + 144 = 169 ✓', n: 'พอดี', ans: 1 }], fin: 'x = 5 ด้านยาว 5, 12, 13', say: 'x เท่ากับ 5' }),
      pgdTry(L, 'หาค่า x')]; },

  8107: L => { const T = pgTri3(5, 12, 13, { lab: { a: '5', b: '12', c: '13' }, W: 220, H: 230, pad: 38, right: false }), tri = (s, i, col) => { const t = pgTri3(s[0], s[1], s[2], { W: 130, H: 120, pad: 18, right: false }); return pgdAt(4 + i * 136, 20, `<path d="M${t.S.A} L${t.S.B} L${t.S.C} Z" fill="${PGC.fill}" stroke="${col}" stroke-width="3" stroke-linejoin="round"/>`); };
      const T2 = pgTri3(8, 15, 17, { lab: { a: '8', b: '15', c: '17' }, W: 340, H: 220, pad: 40, right: false }), T3 = pgTri3(6, 7, 9, { lab: { a: '6', b: '7', c: '9' }, W: 320, H: 220, pad: 40, right: false });
    return [
      h6dB('บทกลับของทฤษฎีบทพีทาโกรัส', [[pgdT(330, 46, 'ด้านยาวที่สุด 13', H6C.p), 'สามเหลี่ยมนี้ยังไม่รู้ว่ามีมุมฉากหรือไม่ ดูด้านที่ยาวที่สุดก่อน'], [pgdT(330, 92, '5² + 12² = 25 + 144 = 169'), 'รวมกำลังสองของอีกสองด้าน'], [pgdT(330, 136, '13² = 169 เท่ากัน', H6C.g), 'เท่ากับ 13² พอดี'],
        [T.ra(H6C.o, 18) + pgdT(330, 196, 'จึงเป็นสามเหลี่ยมมุมฉาก', H6C.g, 'r4d-tx'), '<b>บทกลับ</b>: ถ้า c² = a² + b² (c ยาวที่สุด) สามเหลี่ยมนั้นมีมุมฉาก อยู่ตรงข้ามด้าน c']], 'ด้านยาวสุด² = ผลบวกกำลังสองอีกสองด้าน → มุมฉาก', { W: 440, H: 230, fig: T.inner }),
      h6dB('มุมแหลม มุมฉาก มุมป้าน', [[tri([5, 6, 7], 0, H6C.b) + pgdT(70, 162, '7² = 49 < 61', H6C.b, 'r4d-sm') + pgdT(70, 186, 'มุมแหลม', H6C.b), 'ด้าน 5, 6, 7: 49 <b>น้อยกว่า</b> 25 + 36 = 61 → <b>สามเหลี่ยมมุมแหลม</b>'],
        [tri([6, 8, 10], 1, H6C.g) + pgdT(206, 162, '10² = 100 = 100', H6C.g, 'r4d-sm') + pgdT(206, 186, 'มุมฉาก', H6C.g), 'ด้าน 6, 8, 10: 100 <b>เท่ากับ</b> 36 + 64 → <b>สามเหลี่ยมมุมฉาก</b>'],
        [tri([4, 5, 8], 2, H6C.p) + pgdT(342, 162, '8² = 64 > 41', H6C.p, 'r4d-sm') + pgdT(342, 186, 'มุมป้าน', H6C.p), 'ด้าน 4, 5, 8: 64 <b>มากกว่า</b> 16 + 25 = 41 → <b>สามเหลี่ยมมุมป้าน</b>']], 'เทียบ c² กับ a² + b²: น้อยกว่า = แหลม · เท่ากัน = ฉาก · มากกว่า = ป้าน', { W: 410, H: 210 }),
      h6dOld('ลากเปิดมุม เทียบ c² กับ 25', el => el.append(pgdHingeSim())),
      pgdShow('ตรวจสามเหลี่ยมมุมฉาก', { W: 340, H: 220, fig: T2.inner, q: 'สามเหลี่ยมมีด้านยาว 8, 15 และ 17 หน่วย เป็นสามเหลี่ยมมุมฉากหรือไม่',
        steps: [{ w: 'ด้านยาวที่สุด = 17', n: '' }, { w: '8² + 15² = 64 + 225 = 289', n: '' }, { w: '17² = 289 เท่ากัน', n: '' }, { ink: T2.ra(H6C.o, 18), w: 'เป็นสามเหลี่ยมมุมฉาก', n: 'มุมฉากอยู่ตรงข้ามด้าน 17', ans: 1 }], fin: 'ใช้บทกลับของทฤษฎีบทพีทาโกรัส', say: 'เป็นสามเหลี่ยมมุมฉาก' }),
      pgdShow('จำแนกชนิด', { W: 320, H: 220, fig: T3.inner, q: 'สามเหลี่ยมมีด้านยาว 6, 7 และ 9 หน่วย เป็นสามเหลี่ยมชนิดใด',
        steps: [{ w: '9² = 81', n: 'ด้านยาวที่สุด' }, { w: '6² + 7² = 36 + 49 = 85', n: '' }, { w: '81 < 85', n: 'น้อยกว่า' }, { w: 'สามเหลี่ยมมุมแหลม', n: '', ans: 1 }], fin: 'c² < a² + b² → มุมแหลม', say: 'เป็นสามเหลี่ยมมุมแหลม' }),
      pgdTry(L, 'ตรวจชนิดของสามเหลี่ยม')]; },

  8108: L => { const nest = [1, 2, 3].map(k => pgTri({ pts: { C: [0, 0], B: [4 * k, 0], A: [0, 3 * k] }, org: [40, 200], scale: 13, W: 400, H: 220, right: k === 1 })), cols = [H6C.b, H6C.g, H6C.p];
      const T2 = pgTri({ a: 21, b: 20, lab: { a: '21', b: '20', c: '29' }, W: 320, H: 230, pad: 40 }), T3 = pgTri({ a: 20, b: 15, lab: { a: '20', b: '15', c: '?' }, W: 320, H: 230, pad: 40 });
    return [
      h6dB('ชุดจำนวนพีทาโกรัส', [[pgdT(200, 40, 'จำนวนเต็มบวก a, b, c ที่ a² + b² = c²', H6C.ink), '<b>ชุดจำนวนพีทาโกรัส</b> คือจำนวนเต็มบวก 3 จำนวน ที่ทำให้ a² + b² = c²'],
        [pgdT(200, 84, '(3, 4, 5): 9 + 16 = 25', H6C.b), 'ชุดที่เล็กที่สุด (3, 4, 5)'], [pgdT(200, 120, '(5, 12, 13): 25 + 144 = 169', H6C.g), ''], [pgdT(200, 156, '(8, 15, 17): 64 + 225 = 289', H6C.p), ''], [pgdT(200, 192, '(7, 24, 25): 49 + 576 = 625', H6C.o), 'จำชุดเหล่านี้ไว้ จะหาด้านได้เร็วขึ้น']], 'จำ (3, 4, 5) (5, 12, 13) (8, 15, 17) (7, 24, 25)', { W: 400, H: 210 }),
      h6dB('คูณทั้งชุดด้วยจำนวนเดียวกัน', [...nest.map((t, i) => [`<path d="M${t.S.A} L${t.S.B} L${t.S.C} Z" fill="none" stroke="${cols[i]}" stroke-width="3" stroke-linejoin="round"/>` + pgdT(290, 70 + i * 42, `(${[3, 4, 5].map(x => x * (i + 1)).join(', ')})`, cols[i]),
        i ? `คูณด้วย ${i + 1}: (${[3, 4, 5].map(x => x * (i + 1)).join(', ')}) รูปร่างเหมือนเดิม แค่ใหญ่ขึ้น` : 'สามเหลี่ยม (3, 4, 5)']), [pgdT(290, 196, '(3k)² + (4k)² = (5k)²', H6C.p, 'r4d-tx'), 'คูณทุกจำนวนด้วย k ยังเป็นชุดจำนวนพีทาโกรัส']], 'ชุดจำนวนพีทาโกรัส × k ก็ยังเป็นชุดจำนวนพีทาโกรัส', { W: 400, H: 220 }),
      q5dChip('คูณ (3, 4, 5) ด้วย k', 'แตะเลือกค่า k ดูชุดจำนวนใหม่ (ลองให้ครบ 3 ค่า)', [1, 2, 3, 4, 5], k => `k = ${k}`, k => { if (k == null) return { s: pgdT(200, 110, 'แตะค่า k ด้านล่าง', '#8E86B0'), H: 220 };
        const t = pgTri({ pts: { C: [0, 0], B: [4 * k, 0], A: [0, 3 * k] }, org: [30, 200], scale: 9, W: 400, H: 220, lab: { a: String(4 * k), b: String(3 * k), c: String(5 * k) } });
        return { s: t.inner + pgdT(300, 80, `${3 * k}² + ${4 * k}²`, H6C.ink) + pgdT(300, 116, `= ${9 * k * k} + ${16 * k * k} = ${25 * k * k}`) + pgdT(300, 156, `= ${5 * k}²`, H6C.p, 'r4d-big'), H: 220, note: `(${3 * k}, ${4 * k}, ${5 * k}) เป็นชุดจำนวนพีทาโกรัส` }; }),
      pgdShow('ตรวจชุดจำนวน', { W: 320, H: 230, fig: T2.inner, q: '(20, 21, 29) เป็นชุดจำนวนพีทาโกรัสหรือไม่',
        steps: [{ w: '20² + 21² = 400 + 441 = 841', n: '' }, { w: '29² = 841', n: 'เท่ากัน' }, { w: 'เป็นชุดจำนวนพีทาโกรัส', n: 'จำนวนเต็มบวกทั้งสาม', ans: 1 }], fin: 'ตรวจด้วย a² + b² = c²', say: 'เป็นชุดจำนวนพีทาโกรัส' }),
      pgdShow('ใช้ชุดจำนวนหาด้านเร็ว', { W: 320, H: 230, fig: T3.inner, q: 'ด้านประกอบมุมฉากยาว 15 และ 20 หน่วย ด้านตรงข้ามมุมฉากยาวเท่าใด',
        steps: [{ w: '15 = 3 × 5 และ 20 = 4 × 5', n: 'หาร 5 ลงตัวทั้งคู่' }, { w: '(3, 4, 5) × 5 = (15, 20, 25)', n: '' }, { ink: pgTx(T3.mid('c')[0], T3.mid('c')[1] + 8, '25', H6C.g), w: 'ด้านตรงข้ามมุมฉาก = 25', n: 'ไม่ต้องยกกำลังสองตัวเลขใหญ่', ans: 1, off: ['.pg-unk'] }], fin: 'ตอบ 25 หน่วย', say: 'ด้านตรงข้ามมุมฉากยาว 25 หน่วย' }),
      pgdTry(L, 'ชุดจำนวนพีทาโกรัส')]; },

  8109: L => { const R = (x, y, w, hh, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="${PGC.fill}" stroke="${H6C.ink}" stroke-width="3"/>` + extra;
      const iso = (() => { const A = [200, 30], B = [100, 210], C = [300, 210], D = [200, 210], f = p => `${p[0]} ${p[1]}`; return { fig: `<path d="M${f(A)} L${f(B)} L${f(C)} Z" fill="${PGC.fill}" stroke="${H6C.ink}" stroke-width="3" stroke-linejoin="round"/>` + pgdT(140, 116, '13', H6C.ink, 'r4d-big', 'end') + pgdT(260, 116, '13', H6C.ink, 'r4d-big', 'start') + pgdT(200, 238, '10'), A, D }; })();
      const rh = (() => { const c = [170, 120], P = [[50, 120], [170, 30], [290, 120], [170, 210]], f = p => `${p[0]} ${p[1]}`; return `<path d="M${P.map(f).join(' L')} Z" fill="${PGC.fill}" stroke="${H6C.ink}" stroke-width="3" stroke-linejoin="round"/><path d="M50 120 H290 M170 30 V210" stroke="${H6C.v}" stroke-width="2.4" stroke-dasharray="7 5"/>` + pgdT(110, 112, '6', H6C.v) + pgdT(180, 172, '8', H6C.v, 'r4d-tx', 'start'); })();
      const tz = `<path d="M60 50 H180 L300 200 H60 Z" fill="${PGC.fill}" stroke="${H6C.ink}" stroke-width="3" stroke-linejoin="round"/>` + pgdT(120, 40, '6') + pgdT(180, 228, '14') + pgdT(250, 118, '10', H6C.ink, 'r4d-tx', 'start') + pgdT(48, 130, '?', H6C.p, 'r4d-big', 'end');
    return [
      h6dB('เส้นทแยงมุมของสี่เหลี่ยมผืนผ้า', [[R(60, 50, 240, 150) + pgdT(180, 226, '8') + pgdT(316, 132, '6', H6C.ink, 'r4d-tx', 'start'), 'สี่เหลี่ยมผืนผ้ายาว 8 กว้าง 6'], [`<path d="M60 200 L300 50" stroke="${H6C.p}" stroke-width="4"/>`, 'ลากเส้นทแยงมุม แบ่งเป็นสามเหลี่ยมมุมฉาก 2 รูป'],
        [`<path d="M60 200 L300 50 L300 200 Z" fill="${H6C.y}" opacity=".7"/>` + pgRA(300, 200, -1, -1), 'เส้นทแยงมุมคือด้านตรงข้ามมุมฉากของสามเหลี่ยมนี้'], [pgdT(180, 34, 'd² = 8² + 6² = 100 → d = 10', H6C.p, 'r4d-tx'), 'd² = 64 + 36 = 100 เส้นทแยงมุมยาว <b>10</b>']], 'เส้นทแยงมุม² = กว้าง² + ยาว²', { W: 380, H: 240 }),
      h6dB('ส่วนสูงของสามเหลี่ยมหน้าจั่ว', [[iso.fig, 'สามเหลี่ยมหน้าจั่ว ด้านยาว 13, 13 ฐานยาว 10'], [`<path d="M200 30 V210" stroke="${H6C.v}" stroke-width="3" stroke-dasharray="7 5"/>` + `<path d="M212 210 V198 H200" fill="none" stroke="${H6C.ink}" stroke-width="2"/>`, 'ลากส่วนสูงจากยอดตั้งฉากกับฐาน'],
        [pgdT(150, 230, '5', H6C.o) + pgdT(250, 230, '5', H6C.o), 'ส่วนสูงแบ่งฐานเป็นครึ่ง: <b>5 กับ 5</b>'], [pgdT(330, 60, 'h² = 13² − 5²', H6C.ink) + pgdT(330, 96, '= 144', H6C.ink) + pgdT(330, 136, 'h = 12', H6C.p, 'r4d-big'), 'สูง² = 169 − 25 = 144 สูง <b>12</b>']], 'แบ่งรูปให้เป็นสามเหลี่ยมมุมฉากก่อน', { W: 400, H: 250 }),
      h6dOld('ลากมุม ดูเส้นทแยงมุม', el => el.append(pgdRectSim())),
      pgdShow('ด้านของสี่เหลี่ยมขนมเปียกปูน', { W: 340, H: 240, fig: rh, q: 'สี่เหลี่ยมขนมเปียกปูนมีเส้นทแยงมุมยาว 12 และ 16 ซม. แต่ละด้านยาวเท่าใด',
        steps: [{ w: 'เส้นทแยงมุมแบ่งครึ่ง: 6 และ 8', n: 'และตั้งฉากกัน' }, { ink: `<path d="M170 120 L290 120 L170 30 Z" fill="${H6C.y}" opacity=".6"/>`, w: 'ด้าน² = 6² + 8² = 100', n: 'สามเหลี่ยมมุมฉาก 1 ใน 4 รูป' }, { ink: pgdT(244, 66, '10', H6C.g, 'r4d-big'), w: 'ด้านยาว 10 ซม.', n: '', ans: 1 }], fin: 'ทุกด้านยาว 10 ซม.', say: 'แต่ละด้านยาว 10 เซนติเมตร' }),
      pgdShow('ความสูงของสี่เหลี่ยมคางหมู', { W: 340, H: 240, fig: tz, q: 'สี่เหลี่ยมคางหมูมุมฉาก ด้านคู่ขนานยาว 6 และ 14 ซม. ด้านเอียงยาว 10 ซม. สูงเท่าใด',
        steps: [{ ink: `<path d="M180 50 V200" stroke="${H6C.v}" stroke-width="2.6" stroke-dasharray="7 5"/>`, w: 'ลากส่วนสูง ได้สามเหลี่ยมมุมฉาก', n: '' }, { ink: pgdT(240, 222, '8', H6C.o), w: 'ฐานสามเหลี่ยม = 14 − 6 = 8', n: '' }, { w: 'สูง² = 10² − 8² = 36', n: '' }, { w: 'สูง 6 ซม.', n: '', ans: 1 }], fin: 'ตอบ 6 เซนติเมตร', say: 'สูง 6 เซนติเมตร' }),
      pgdTry(L, 'พีทาโกรัสกับรูปเรขาคณิต')]; },

  8110: L => { const walk = pgScn('walk', { dv: 6, hv: 8, d: '6 กม.', h: '8 กม.', L: '' }).replace(/^<svg[^>]*>|<\/svg>$/g, ''), lad = pgScn('ladder', { dv: 3, hv: 4, L: '5 ม.', d: '3 ม.', h: '' }).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      const tv = pgScn('tv', { dv: 24, hv: 18, d: '24 นิ้ว', h: '18 นิ้ว', L: '' }).replace(/^<svg[^>]*>|<\/svg>$/g, ''), kite = pgScn('kite', { dv: 30, hv: 40, L: '50 ม.', d: '30 ม.', h: '' }).replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return [
      h6dB('เดินตามทิศ กับระยะเส้นตรง', [[`<path d="M70 236 H209.5 V50" fill="none" stroke="${H6C.o}" stroke-width="7" stroke-linejoin="round" opacity=".8"/>`, 'เดินตามเส้นสีส้ม: ตะวันออก 6 แล้วเหนือ 8 ทิศทั้งสองตั้งฉากกัน'], [pgdT(112, 110, '? = 10 กม.', H6C.p, 'r4d-big'), 'ระยะเส้นตรง² = 6² + 8² = 100 → <b>10 กม.</b>'],
        [pgdT(290, 270, 'เดินจริง 14 กม. ส่วนเส้นตรง 10 กม.', H6C.ink, 'r4d-sm'), 'เส้นตรงสั้นกว่าทางที่เดินจริง 4 กม.']], 'ทิศตั้งฉากกัน → ใช้ทฤษฎีบทพีทาโกรัสหาระยะเส้นตรง', { W: 440, H: 282, fig: walk }),
      h6dB('บันไดพาดกำแพง', [[pgdT(100, 40, 'บันได = ด้านตรงข้ามมุมฉาก', H6C.p, 'r4d-sm'), 'บันไดพาดกำแพง พื้นกับกำแพงตั้งฉากกัน บันไดจึงเป็นด้านตรงข้ามมุมฉาก'], [pgdT(100, 80, 'สูง² = 5² − 3² = 16', H6C.ink), 'หาความสูง: ลบ เพราะหาด้านประกอบมุมฉาก'], [pgdT(100, 120, 'สูง 4 ม.', H6C.g, 'r4d-big'), 'ปลายบันไดสูงจากพื้น <b>4 เมตร</b>']], 'วาดรูปหาด้านตรงข้ามมุมฉากก่อนเสมอ', { W: 440, H: 282, fig: lad }),
      h6dOld('ลากปลายทาง เทียบระยะ', el => el.append(pgdWalkSim())),
      pgdShow('ขนาดจอโทรทัศน์', { W: 440, H: 282, fig: tv, q: 'จอกว้าง 24 นิ้ว สูง 18 นิ้ว ขนาดจอวัดตามเส้นทแยงมุม จอนี้มีขนาดกี่นิ้ว',
        steps: [{ w: 'จอ² = 24² + 18²', n: 'เส้นทแยงมุม' }, { w: '= 576 + 324 = 900', n: '' }, { ink: pgdT(210, 120, '30 นิ้ว', H6C.p, 'r4d-big'), w: 'จอขนาด 30 นิ้ว', n: '30² = 900', ans: 1 }], fin: 'ตอบ 30 นิ้ว', say: 'จอขนาด 30 นิ้ว' }),
      pgdShow('ความสูงของว่าว', { W: 440, H: 282, fig: kite, q: 'เชือกว่าวยาว 50 ม. ว่าวอยู่ห่างจากมือในแนวราบ 30 ม. ว่าวสูงกว่ามือกี่เมตร',
        steps: [{ w: 'เชือก = ด้านตรงข้ามมุมฉาก', n: '' }, { w: 'สูง² = 50² − 30² = 1,600', n: '2,500 − 900' }, { w: 'สูง 40 ม.', n: '(3, 4, 5) × 10', ans: 1 }], fin: 'ตอบ 40 เมตร', say: 'ว่าวสูงกว่ามือ 40 เมตร' }),
      pgdTry(L, 'โจทย์ระยะทาง')]; },

  8111: L => { const sh = pgShare({ bd: 5, dc: 9, ad: 12, lab: { AB: '13', AD: '12', AC: '15' } }), f = p => `${a4n(p[0])} ${a4n(p[1])}`, tree = pgScn('tree', { dv: 9, hv: 12, upv: 3, up: '3 ม.', L: '15 ม.', d: '9 ม.', h: '' }).replace(/^<svg[^>]*>|<\/svg>$/g, '');
    return [
      h6dB('สองสามเหลี่ยมใช้ด้านร่วม', [[`<path d="M${f(sh.A)} L${f(sh.B)} L${f(sh.D)} Z" fill="${H6C.b}" fill-opacity=".16"/>`, 'AD ตั้งฉากกับ BC แบ่งเป็นสามเหลี่ยมมุมฉาก 2 รูปที่ใช้ AD ร่วมกัน'], [pgTx((sh.B[0] + sh.D[0]) / 2, sh.B[1] + 30, '5', H6C.b), 'สามเหลี่ยม ABD: BD² = 13² − 12² = 25 → <b>BD = 5</b>'],
        [`<path d="M${f(sh.A)} L${f(sh.D)} L${f(sh.C)} Z" fill="${H6C.p}" fill-opacity=".14"/>` + pgTx((sh.D[0] + sh.C[0]) / 2, sh.B[1] + 30, '9', H6C.p), 'สามเหลี่ยม ADC: DC² = 15² − 12² = 81 → <b>DC = 9</b>'], [pgdT(200, 274, 'BC = 5 + 9 = 14', H6C.g, 'r4d-big'), 'BC = BD + DC = <b>14</b>']], 'ใช้ทฤษฎีบท 2 ครั้ง แล้วนำผลมารวมกัน', { W: 400, H: 286, fig: sh.s }),
      h6dOld('วางแผนว่าหาอะไรก่อน', el => el.append(pgdPlan())),
      pgdShow('พื้นที่จากด้านร่วม', { W: 400, H: 250, fig: sh.s, q: 'จากรูป หาพื้นที่ของสามเหลี่ยม ABC',
        steps: [{ w: 'BD² = 13² − 12² = 25 → BD = 5', n: '' }, { w: 'DC² = 15² − 12² = 81 → DC = 9', n: '' }, { w: 'BC = 5 + 9 = 14', n: 'ฐาน' }, { w: 'พื้นที่ = ½ × 14 × 12 = 84', n: 'AD เป็นส่วนสูง', ans: 1 }], fin: 'ตอบ 84 ตารางหน่วย', say: 'พื้นที่ 84 ตารางหน่วย' }),
      pgdShow('ต้นไม้กับเชือก', { W: 440, H: 282, fig: tree, q: 'ผูกเชือกที่ต่ำกว่ายอดไม้ 3 ม. ดึงเชือกยาว 15 ม. ไปผูกหลักที่ห่างโคนต้น 9 ม. ต้นไม้สูงเท่าใด',
        steps: [{ w: 'ถึงจุดผูก² = 15² − 9² = 144', n: 'ขั้นที่ 1' }, { w: 'ถึงจุดผูก = 12 ม.', n: '' }, { w: 'ต้นไม้สูง = 12 + 3 = 15 ม.', n: 'ขั้นที่ 2: บวกส่วนบน', ans: 1 }], fin: 'อย่าลืมส่วนที่อยู่เหนือจุดผูก', say: 'ต้นไม้สูง 15 เมตร' }),
      pgdTry(L, 'โจทย์หลายขั้นตอน', 6)]; },

  8112: L => [
    h6dB('ทฤษฎีบท หรือ บทกลับ', [[`<rect x="14" y="14" width="190" height="200" rx="14" fill="${PGC.sa}"/>` + pgdT(109, 46, 'ทฤษฎีบทพีทาโกรัส', H6C.b) + pgdT(109, 92, 'รู้: มีมุมฉาก', H6C.ink, 'r4d-sm') + pgdT(109, 124, 'ถาม: ความยาวด้าน', H6C.ink, 'r4d-sm') + pgdT(109, 176, 'c² = a² + b²', H6C.b, 'r4d-big'), 'รู้ว่ามีมุมฉาก และต้องการหาความยาวด้าน → ใช้<b>ทฤษฎีบท</b>'],
      [`<rect x="216" y="14" width="190" height="200" rx="14" fill="${PGC.sc}"/>` + pgdT(311, 46, 'บทกลับ', H6C.p) + pgdT(311, 92, 'รู้: ความยาวครบ 3 ด้าน', H6C.ink, 'r4d-sm') + pgdT(311, 124, 'ถาม: มีมุมฉากไหม', H6C.ink, 'r4d-sm') + pgdT(311, 176, 'เทียบ c² กับ a² + b²', H6C.p, 'r4d-tx'), 'รู้ครบ 3 ด้าน และถามว่าเป็นมุมฉากไหม → ใช้<b>บทกลับ</b>'],
      [pgdT(210, 238, 'ไม่รู้ว่ามีมุมฉาก และไม่รู้ 3 ด้าน → ใช้ไม่ได้', H6C.bad, 'r4d-sm'), 'ถ้าไม่รู้ว่ามีมุมฉาก จะใช้ a² + b² = c² หาด้านไม่ได้']], 'ดูว่าโจทย์ให้อะไร และถามอะไร', { W: 420, H: 250 }),
    h6dOld('แยกโจทย์ ทฤษฎีบท หรือ บทกลับ', el => el.append(pgdSort())),
    pgdShow('ใช้ทั้งสองอย่างในข้อเดียว', { W: 340, H: 230, fig: pgTri3(9, 12, 15, { lab: { a: '9', b: '12', c: '15' }, W: 340, H: 230, pad: 40, right: false }).inner, q: 'สามเหลี่ยมมีด้านยาว 9, 12 และ 15 ซม. มีพื้นที่เท่าใด',
      steps: [{ w: '9² + 12² = 81 + 144 = 225 = 15²', n: 'บทกลับ' }, { ink: pgTri3(9, 12, 15, { W: 340, H: 230, pad: 40, right: false }).ra(H6C.o, 18), w: 'เป็นสามเหลี่ยมมุมฉาก', n: 'มุมฉากระหว่างด้าน 9 กับ 12' }, { w: 'พื้นที่ = ½ × 9 × 12 = 54 ตร.ซม.', n: 'ด้านประกอบมุมฉากเป็นฐานและสูง', ans: 1 }], fin: 'ตรวจมุมฉากก่อน แล้วจึงใช้หาพื้นที่', say: 'พื้นที่ 54 ตารางเซนติเมตร' }),
    pgdTry(L, 'พิชิตโจทย์', 5)]
};
LESSONS_M2C1.forEach(L => { const f = PGD_TEACH[L.id]; if (!f || L.boss) return; L.teach = f(L).filter(Boolean); L.__pracDone = 1; L.learned = true; });
