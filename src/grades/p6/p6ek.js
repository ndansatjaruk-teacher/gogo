/* =========================================================
   v429 เกมภาพใหม่ ป.6 บทที่ 7 รูปหลายเหลี่ยม (ด่าน 821–832) · คำนำหน้า k6k · ชนิดเกม c6k*
   แบบฝึกหัดเสริมท้ายด่านแบบ ป.1: บทนี้ไม่มีเกมเชาวน์เดิม → เกมใหม่ชุดเดียว 4 รอบ ระดับ 0 1 1 2 (k6tAttach ของ p6et.js)
   821 c6kIs     ตลาดรูปทรง: แตะทุกรูปที่เป็นรูปหลายเหลี่ยม (รูปเปิด เส้นโค้ง ด้านตัดกัน = ไม่ใช่) → ชื่อรูป / เส้นทแยงมุม
   822 c6kMeas   วัดมุมทีละมุม → ผลบวกมุมภายใน (ยาก: มุมหนึ่งถูกหิมะบัง)
   823 c6kFan    ลากเส้นทแยงมุมจากจุดยอดเดียว → (n − 2) × 180° → มุมละกี่องศา
   824 c6kPer    คลี่เส้นรอบรูปลงไม้บรรทัด (มีเส้นทแยงมุมหลอก) → ความยาวรอบรูป
   825 c6kTrap   คางหมู: แตะด้านคู่ขนาน + ส่วนสูง → หมุนอีกรูปมาต่อเป็นสี่เหลี่ยมด้านขนาน
   826 c6kKite   ว่าว: แตะเส้นทแยงมุมทั้งสอง → ครึ่งหนึ่งของสี่เหลี่ยมผืนผ้าที่ล้อมรอบ
   827 c6kOrtho  แตะรูปที่เส้นทแยงมุมตัดกันเป็นมุมฉาก → ½ × ผลคูณเส้นทแยงมุม
   828 c6kSplit  สี่เหลี่ยม = สามเหลี่ยม 2 รูปบนเส้นทแยงมุม: แตะฐานร่วมกับส่วนสูงทั้งสอง
   829 c6kComp   รูปประกอบ (บ้าน รูปตัว L): แตะเส้นแบ่งที่ได้รูปที่หาพื้นที่ได้
   830 c6kRound  ล้อมรั้วหลายชั้น (เว้นประตู / ค่ารั้ว)
   831 c6kForm   เลือกสูตรให้ตรงกับรูป → พื้นที่ → ค่าใช้จ่าย (ยาก: ย้อนหาความยาว)
   832 c6kGrass  ปูหญ้าเว้นบ่อน้ำ/ทางเดิน: แตะส่วนที่ไม่ต้องปู → พื้นที่ที่เหลือ
   ไฟล์นี้อยู่หลัง p6et.js · ใช้ตัวช่วยวาด k6t* ของ p6et.js
   ========================================================= */
const K6K_KINDS = ['c6kIs', 'c6kMeas', 'c6kFan', 'c6kPer', 'c6kTrap', 'c6kKite', 'c6kOrtho', 'c6kSplit', 'c6kComp', 'c6kRound', 'c6kForm', 'c6kGrass'];
K6K_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));

/* ---------- ตัวช่วยรูปหลายเหลี่ยม ---------- */
const K6K_NM = { 3: 'รูปสามเหลี่ยม', 4: 'รูปสี่เหลี่ยม', 5: 'รูปห้าเหลี่ยม', 6: 'รูปหกเหลี่ยม', 7: 'รูปเจ็ดเหลี่ยม', 8: 'รูปแปดเหลี่ยม', 9: 'รูปเก้าเหลี่ยม', 10: 'รูปสิบเหลี่ยม', 11: 'รูปสิบเอ็ดเหลี่ยม', 12: 'รูปสิบสองเหลี่ยม' };
const K6K_PY = { 3: [4], 4: [3], 6: [8], 8: [6, 15], 12: [5, 9, 16] };
const k6kG = P => [P.reduce((s, p) => s + p[0], 0) / P.length, P.reduce((s, p) => s + p[1], 0) / P.length];
const k6kP = (P, i) => P[(i + P.length) % P.length];
const k6kReg = (n, r = 1, rot = -90) => range(0, n - 1).map(i => { const a = (rot + i * 360 / n) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; });
/* รูปนูนสุ่ม (มุมภายในอยู่ระหว่าง 55°–165°) */
const k6kConvex = n => { for (let t = 0; t < 200; t++) { const st = 360 / n, P = range(0, n - 1).map(i => { const a = (-90 + i * st + (Math.random() - .5) * st * .5) * Math.PI / 180, rr = .78 + Math.random() * .22; return [rr * Math.cos(a), rr * Math.sin(a)]; });
  const A = k6kAngs(P); if (A.every(v => v > 55 && v < 165) && P.every((p, i) => Math.hypot(p[0] - k6kP(P, i + 1)[0], p[1] - k6kP(P, i + 1)[1]) > .45)) return P; } return k6kReg(n); };
const k6kAngs = P => P.map((V, i) => t6ang(k6kP(P, i - 1), V, k6kP(P, i + 1)));
/* มุมภายในเป็นจำนวนเต็มรวม (n − 2) × 180 พอดี */
const k6kAngI = P => { const A = k6kAngs(P).map(Math.round), S = (P.length - 2) * 180, d = S - A.reduce((x, y) => x + y, 0); A[A.indexOf(Math.max(...A))] += d; return A; };
const k6kSL = (P, k, t, o = {}) => { const A = P[k], B = k6kP(P, k + 1), G = o.G || k6kG(P), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = k6tU(A, B); let nr = [-u[1], u[0]]; if (nr[0] * (m[0] - G[0]) + nr[1] * (m[1] - G[1]) < 0) nr = [-nr[0], -nr[1]];
  const d = (o.d || 14) + Math.abs(nr[0]) * String(t).length * 3.4; return k6tTx(m[0] + nr[0] * d, m[1] + nr[1] * d + 5, t, { s: o.s || 14, c: o.c || '#245A9C', th: o.th }); };
const k6kAng = (P, i, o) => k6tAng([P[i], k6kP(P, i + 1), k6kP(P, i - 1)], 0, o);
const k6kSq = (F, A, B, c = '#7B61C9', q = 11) => { const u = k6tU(F, A), v = k6tU(F, B); return `<path d="M${k6tF(F[0] + u[0] * q)} ${k6tF(F[1] + u[1] * q)} L${k6tF(F[0] + (u[0] + v[0]) * q)} ${k6tF(F[1] + (u[1] + v[1]) * q)} L${k6tF(F[0] + v[0] * q)} ${k6tF(F[1] + v[1] * q)}" fill="none" stroke="${c}" stroke-width="2"/>`; };
const k6kMid = (A, B, t, c = '#245A9C', dx = 0, dy = -8, s = 13) => k6tTx((A[0] + B[0]) / 2 + dx, (A[1] + B[1]) / 2 + dy, t, { s, c, th: 1 });
const k6kCs = c => k6tOI(c.ok[0], [c.ok[1], c.ok[0] * 2, c.ok[0] + 4]);
const k6kRegion = (id, P, f, s, o = '') => `<g data-t="${id}" class="ad1-tap">${k6tPoly(P, f, s, 2.5, o)}</g>`;

Object.assign(AD1_GAMES, {
  /* 821 ตลาดรูปทรง: แตะทุกรูปที่เป็นรูปหลายเหลี่ยม */
  c6kIs: (_i, _b, _m, r) => { const lv = r.lv || 0, nP = rnd(3, 4), R = 40;
    const mkP = () => { const kind = lv === 0 ? 'reg' : pick(['irr', 'cav', 'irr']), n = kind === 'cav' ? pick([6, 8, 10]) : lv === 0 ? rnd(3, 8) : rnd(4, 9);
      const P = kind === 'reg' ? k6kReg(n, R, rnd(0, 3) * 15 - 90) : kind === 'cav' ? k6kReg(n, R, -90).map((p, i) => i % 2 ? [p[0] * .5, p[1] * .5] : p) : range(0, n - 1).map(i => { const a = (-90 + i * 360 / n + (Math.random() - .5) * 360 / n * .5) * Math.PI / 180, rr = R * (.7 + Math.random() * .3); return [rr * Math.cos(a), rr * Math.sin(a)]; });
      return { ok: 1, n, d: `M${P.map(p => k6tF(p[0]) + ' ' + k6tF(p[1])).join(' L')}Z` }; };
    const BAD = { open: () => { const n = rnd(4, 6), P = k6kReg(n, R, -90 + rnd(0, 2) * 20); return { why: 'รูปนี้ไม่ปิด มีช่องเปิด — รูปหลายเหลี่ยมต้องเป็นรูปปิด', d: `M${P.map(p => k6tF(p[0]) + ' ' + k6tF(p[1])).join(' L')}`, open: 1 }; },
      curve: () => pick([{ d: `M${-R} 0 A${R} ${R} 0 1 1 ${R} 0 A${R} ${R} 0 1 1 ${-R} 0Z` }, { d: `M${-R} 18 L${R} 18 A${R} ${R} 0 0 0 ${-R} 18Z` }, { d: `M${-R} -10 L${R} -10 L0 ${R}Z M${-R} -10 A${R} ${R * .7} 0 0 1 ${R} -10` }].map(x => ({ ...x, why: 'มีด้านเป็นเส้นโค้ง — ทุกด้านของรูปหลายเหลี่ยมต้องเป็นส่วนของเส้นตรง' }))),
      cross: () => pick([{ d: `M${-R} ${-R * .8} L${R} ${R * .8} L${R} ${-R * .8} L${-R} ${R * .8}Z` }, { d: `M${k6kReg(5, R).map((p, i, A) => A[(i * 2) % 5]).map(p => k6tF(p[0]) + ' ' + k6tF(p[1])).join(' L')}Z` }].map(x => ({ ...x, why: 'ด้านตัดกันเอง — ด้านของรูปหลายเหลี่ยมต้องไม่ตัดกัน' }))) };
    const T = shuffle([...range(1, nP).map(mkP), ...shuffle(['open', 'curve', 'cross', pick(['open', 'curve', 'cross'])]).slice(0, 6 - nP).map(k => ({ ok: 0, ...BAD[k]() }))]), ti = T.findIndex(t => t.ok), tg = T[ti];
    const S = lv < 2 ? k6tOT(K6K_NM[tg.n], [K6K_NM[tg.n + 1], K6K_NM[tg.n - 1] || K6K_NM[tg.n + 2]]) : k6tOI(tg.n - 3, [tg.n, tg.n - 2, tg.n - 1]);
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `รูป ★ คือ${K6K_NM[tg.n]} มี ${tg.n} ด้าน` : !st.ready ? 'แตะทุกรูปที่เป็นรูปหลายเหลี่ยม' : lv < 2 ? 'รูปที่มีดาว ★ ชื่อรูปอะไร' : `รูป ★ (${tg.n} ด้าน) จากจุดยอด 1 จุด ลากเส้นทแยงมุมได้กี่เส้น`,
      hint: st => !st.ready ? 'รูปหลายเหลี่ยม = รูปปิด ทุกด้านเป็นเส้นตรง และด้านไม่ตัดกัน' : lv < 2 ? 'นับจำนวนด้าน (หรือจำนวนมุม) ของรูป' : `ลากไปจุดยอดอื่นได้ทุกจุด ยกเว้นตัวเองและ 2 จุดที่อยู่ติดกัน → ${tg.n} − 3`,
      draw(st) { let s = k6Bg(false); const J = k5J(st);
        T.forEach((t, i) => { const x = 36 + (i % 3) * 180, y = 66 + Math.floor(i / 3) * 126, on = st.on.includes(i) || (st.ready && t.ok), bad = st.t === i && !on;
          s += `<g data-t="p${i}" class="ad1-tap">${k5Card(x, y, 168, 118, on ? '#1E9C70' : bad ? '#E5487A' : '#C9B4F2', on ? '#EFFAF4' : bad ? '#FDEFF3' : '#fff')}</g>`;
          s += `<g transform="translate(${x + 84} ${y + 60})" pointer-events="none"><g class="${on && J && st.on[st.on.length - 1] === i ? 'k5-pop' : ''}"><path d="${t.d}" fill="${t.open ? 'none' : on ? '#B9E6CF' : '#DCEBFA'}" stroke="${on ? '#1E9C70' : '#245A9C'}" stroke-width="3" stroke-linejoin="round"/></g></g>`;
          if (st.ready && i === ti) s += ad1T(x + 18, y + 26, '★', { s: 22, c: '#F0A400', th: 1 }); if (st.done && t.ok) s += ad1T(x + 84, y + 112, K6K_NM[t.n], { s: 12, c: '#1E9C70', th: 1 }); });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (!T[i].ok) return { bad: T[i].why };
        st.on.push(i); k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (T.every((t, k) => !t.ok || st.on.includes(k))) st.ready = true; },
      key: st => 'p' + T.findIndex((t, k) => t.ok && !st.on.includes(k)), solve(st) { st.on = T.map((t, k) => t.ok ? k : -1).filter(k => k >= 0); st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => `ถูกต้อง! รูปหลายเหลี่ยม ${nP} รูป · รูป ★ มี ${tg.n} ด้าน = ${K6K_NM[tg.n]}` }; },

  /* 822 วัดมุมทีละมุม */
  c6kMeas: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv === 1 ? 5 : lv === 2 ? pick([4, 5]) : 4, P = k6tFit(k6kConvex(n), 70, 92, 280, 196), A = k6kAngI(P), SUM = (n - 2) * 180, hid = lv === 2 ? rnd(0, n - 1) : -1, L = 'ABCDE'.slice(0, n).split('');
    const known = A.filter((_, i) => i !== hid), ks = known.reduce((x, y) => x + y, 0);
    const S = lv < 2 ? k6tOI(SUM, [SUM - 180, SUM + 180, SUM + 20]) : k6tOI(A[hid], [SUM - ks + 10, ks, 180 - A[hid] > 0 ? 180 - A[hid] : A[hid] + 20]);
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `มุมภายในรวม ${SUM}°` : !st.ready ? `แตะทุกมุมของ${K6K_NM[n]} เพื่อวัดขนาดมุมด้วยโปรแทรกเตอร์${lv === 2 ? ' (มุมที่ถูกหิมะบังวัดไม่ได้)' : ''}` : lv < 2 ? 'มุมภายในทั้งหมดรวมกันกี่องศา' : `มุมภายในของ${K6K_NM[n]}รวม ${SUM}° — มุม ${L[hid]} กี่องศา`,
      hint: st => !st.ready ? 'แตะที่มุมแต่ละมุม' : lv < 2 ? A.join(' + ') : `${SUM} − (${known.join(' + ')})`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), G = k6kG(P);
        s += k6tPoly(P, '#E3F0FB', '#245A9C', 2.6);
        P.forEach((V, i) => { const on = st.on.includes(i), u = k6tU(G, V);
          if (i === hid && !st.done) s += `<circle cx="${k6tF(V[0])}" cy="${k6tF(V[1])}" r="20" fill="#fff" stroke="#C9D6E4" stroke-width="2"/><path d="M${k6tF(V[0] - 14)} ${k6tF(V[1] + 4)} q7 -12 14 -4 q7 -10 14 4z" fill="#EAF3FB" stroke="#9CB4CC"/>` + k6tTx(V[0] - u[0] * 40, V[1] - u[1] * 40 + 5, '?', { s: 15, c: '#E5487A' });
          else if (on || (st.done && i === hid)) s += `<g class="${J && st.on[st.on.length - 1] === i ? 'k5-pop' : ''}">${k6kAng(P, i, { r: 20, c: '#E5487A', t: A[i] + '°', s: 13 })}</g>`;
          else s += `<circle cx="${k6tF(V[0])}" cy="${k6tF(V[1])}" r="9" fill="#FFD84D" stroke="#C98612" stroke-width="2" class="p1-bob"/>`;
          s += k6tTx(V[0] + u[0] * 18, V[1] + u[1] * 18 + 5, L[i], { s: 15, c: '#5B3FB8' }); if (!st.ready) s += k6tDot('v' + i, V, 24); });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 90, 'มุมที่วัดได้', 14, '#5B3FB8');
        P.forEach((_, i) => { const show = st.on.includes(i) || (st.done && i === hid); s += ad1T(430, 122 + i * 30, `มุม ${L[i]}`, { s: 14, c: '#2B2550', a: 'start', th: 1 }) + ad1T(566, 122 + i * 30, show ? A[i] + '°' : '?', { s: 15, c: show ? '#E5487A' : '#B8C6D6', a: 'end' }); });
        if (st.done) s += k5Line(497, 128 + n * 30, `รวม ${SUM}°`, 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (i === hid) return { bad: 'มุมนี้ถูกหิมะบัง วัดไม่ได้ — วัดมุมอื่นก่อน แล้วใช้ผลบวกของมุมภายในหา' };
        st.on.push(i); k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (st.on.length === n - (hid >= 0 ? 1 : 0)) st.ready = true; },
      key: st => 'v' + P.findIndex((_, i) => i !== hid && !st.on.includes(i)), solve(st) { st.on = P.map((_, i) => i).filter(i => i !== hid); st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => lv < 2 ? `ถูกต้อง! ${A.join(' + ')} = ${SUM}°` : `ถูกต้อง! ${SUM} − ${ks} = ${A[hid]}°` }; },

  /* 823 ลากเส้นทแยงมุมจากจุดยอดเดียว */
  c6kFan: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv === 0 ? pick([4, 5, 6]) : lv === 1 ? pick([5, 6, 8]) : pick([9, 10]), P = k6tFit(lv ? k6kReg(n, 1, -90 - 180 / n) : k6kConvex(n), 70, 84, 280, 210), SUM = (n - 2) * 180, each = SUM / n;
    const NEED = range(2, n - 2), S = lv === 0 ? [k6tOI(n - 2, [n, n - 1, n - 3]), k6tOI(SUM, [n * 180, (n - 1) * 180, (n - 3) * 180])] : [k6tOI(SUM, [n * 180, (n - 1) * 180, (n - 3) * 180]), k6tOI(each, [180 - each, 360 / n, each + 10])], COL = ['#FDE7CC', '#D9F2E7', '#DCEBFA', '#F3E1FB'];
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `${K6K_NM[n]}แบ่งได้ ${n - 2} รูปสามเหลี่ยม มุมภายในรวม ${fmt(SUM)}°` : !st.ready ? `ลากเส้นทแยงมุมจากจุดสีแดงของ${K6K_NM[n]} — แตะจุดยอดที่ลากไปได้ให้ครบ` : S[st.step].ans === String(n - 2) ? 'แบ่งได้รูปสามเหลี่ยมกี่รูป' : S[st.step].ans === String(SUM) ? 'ผลบวกของขนาดของมุมภายในกี่องศา' : `ถ้าเป็น${K6K_NM[n]}ด้านเท่ามุมเท่า มุมภายในแต่ละมุมกี่องศา`,
      hint: st => !st.ready ? 'ลากไปจุดยอดที่ไม่ติดกับจุดสีแดง (จุดที่ติดกันลากแล้วเป็นด้าน)' : S[st.step].ans === String(n - 2) ? `${n} − 2` : S[st.step].ans === String(SUM) ? `(${n} − 2) × 180` : `${fmt(SUM)} ÷ ${n}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), G = k6kG(P);
        if (st.ready) for (let k = 1; k < n - 1; k++) s += k6tPoly([P[0], P[k], P[k + 1]], COL[k % 4], 'none', 0);
        s += k6tPoly(P, st.ready ? 'none' : '#F3F8FD', '#245A9C', 2.8);
        st.on.forEach((k, j) => { s += k6tSeg(P[0], P[k], '#F08A24', 3, J && j === st.on.length - 1 ? ' class="k5-in"' : ''); });
        if (st.ready) for (let k = 1; k < n - 1; k++) { const g = k6kG([P[0], P[k], P[k + 1]]); s += k6tTx(g[0], g[1] + 5, k, { s: 14, c: '#C2410C' }); }
        P.forEach((V, i) => { const bad = st.t === i; s += `<circle cx="${k6tF(V[0])}" cy="${k6tF(V[1])}" r="${i ? 7 : 9}" fill="${i ? (st.on.includes(i) ? '#F08A24' : bad ? '#E5487A' : '#fff') : '#E5487A'}" stroke="${i ? '#7B61C9' : '#fff'}" stroke-width="2.5"/>`; if (i && !st.ready) s += k6tDot('v' + i, V, 20); });
        s += k6Panel([K6K_NM[n], `${n} ด้าน`, `เส้นทแยงมุม ${st.on.length} เส้น`, st.ready ? `สามเหลี่ยม ${st.step > 0 || st.done || lv ? n - 2 : '?'} รูป` : '', st.done ? `${n - 2} × 180° = ${fmt(SUM)}°` : ''], { c: ['', '', '#F08A24', '#C2410C', '#1E9C70'], gap: 34, s: [15, 14.5, 14.5, 14.5, 13] });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (!NEED.includes(i)) return { bad: 'จุดนี้อยู่ติดกับจุดสีแดง — ลากแล้วเป็นด้านของรูป ไม่ใช่เส้นทแยงมุม' };
        st.on.push(i); st.t = -1; k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (st.on.length === NEED.length) st.ready = true; },
      key: st => 'v' + NEED.find(k => !st.on.includes(k)), solve(st) { st.on = NEED.slice(); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! (${n} − 2) × 180° = ${fmt(SUM)}°${lv ? ` มุมละ ${fmt(SUM)} ÷ ${n} = ${each}°` : ''}` }; },

  /* 824 คลี่เส้นรอบรูปลงไม้บรรทัด */
  c6kPer: (_i, _b, _m, r) => { const lv = r.lv || 0, n = lv === 2 ? rnd(5, 8) : lv === 1 ? 5 : rnd(4, 5), P0 = lv === 2 ? k6kReg(n, 1, -90 - 180 / n) : k6kConvex(n), P = k6tFit(P0, 74, 78, 270, 150), sc = (lv === 1 ? 10 : 12) / Math.max(...P.map((p, i) => Math.hypot(p[0] - k6kP(P, i + 1)[0], p[1] - k6kP(P, i + 1)[1])));
    const reg = lv === 2, s0 = rnd(4, 12), LEN = P.map((p, i) => reg ? s0 : lv === 1 ? k6tF(Math.max(1.5, Math.hypot(p[0] - k6kP(P, i + 1)[0], p[1] - k6kP(P, i + 1)[1]) * sc)) : Math.max(2, Math.round(Math.hypot(p[0] - k6kP(P, i + 1)[0], p[1] - k6kP(P, i + 1)[1]) * sc))), tot = k6tF(LEN.reduce((x, y) => x + y, 0));
    const dj = Math.floor(n / 2), dg = Math.round(Math.hypot(P[0][0] - P[dj][0], P[0][1] - P[dj][1]) * sc * (reg ? s0 / (Math.hypot(P[0][0] - P[1][0], P[0][1] - P[1][1]) * sc) : 1)), G = k6kG(P);
    const step = lv === 1 ? k5eO(k6tN(tot), [k6tN(tot - LEN[0]), k6tN(tot + dg), k6tN(tot + 1)]) : k6tOI(tot, [tot - LEN[0], tot + dg, reg ? s0 * (n - 1) : tot + 2, reg ? s0 + n : tot + 10]);
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `ความยาวรอบรูป ${k6tN(tot)} ซม.` : !st.ready ? 'แตะทุกด้านของรูป คลี่เส้นรอบรูปลงไม้บรรทัด (เส้นประข้างในไม่ใช่ด้าน)' : 'รูปนี้ยาวรอบรูปกี่เซนติเมตร',
      hint: st => !st.ready ? 'เส้นรอบรูป = ด้านทุกด้าน ไม่รวมเส้นทแยงมุม' : reg ? `${K6K_NM[n]}ด้านเท่า: ${n} × ${s0}` : LEN.map(k6tN).join(' + '),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        s += k6tPoly(P, '#E3F0FB', '#245A9C', 2.6) + k6tSeg(P[0], P[dj], st.t === 'dg' ? '#E5487A' : '#9B8BC9', 2.2, ' stroke-dasharray="6 5"') + k6kMid(P[0], P[dj], `ทแยง ${dg} ซม.`, '#7B61C9', 0, 4, 12);
        P.forEach((p, i) => { const on = st.on.includes(i); if (on) s += k6tSeg(p, k6kP(P, i + 1), '#F08A24', 6); else if (st.t === 's' + i) s += k6tSeg(p, k6kP(P, i + 1), '#E5487A', 5); if (reg) s += k6tTk(p, k6kP(P, i + 1), 1); s += k6kSL(P, i, !reg || i === 0 ? `${k6tN(LEN[i])}` : '', { G, s: 13 }); });
        if (!st.ready) { P.forEach((p, i) => { s += k6tHit('s' + i, p, k6kP(P, i + 1), 18, 20); }); s += k6tHit('dg', P[0], P[dj], 30, 14); }
        const X0 = 48, W = 316, y = 274; s += `<rect x="${X0}" y="${y}" width="${W}" height="22" rx="4" fill="#FFF6D6" stroke="#C98612" stroke-width="1.5"/>`; for (let t = 0; t <= 20; t++) s += `<path d="M${k6tF(X0 + t * W / 20)} ${y} v${t % 5 ? 6 : 10}" stroke="#C98612" stroke-width="1"/>`;
        let x = X0; st.on.forEach((i, j) => { const w = LEN[i] / tot * W; s += `<g class="${J && j === st.on.length - 1 ? 'k5-growx' : ''}"><rect x="${k6tF(x)}" y="${y - 12}" width="${k6tF(w)}" height="8" rx="3" fill="${['#F08A24', '#3D7CC9'][j % 2]}"/></g>`; x += w; });
        s += k6Panel(['คลี่แล้ว', `${st.on.length} จาก ${n} ด้าน`, reg ? 'ขีดเหมือนกัน' : '', reg ? '= ยาวเท่ากัน' : '', st.done ? `รวม ${k6tN(tot)} ซม.` : ''], { c: ['', '', '#E5487A', '#E5487A', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; if (id === 'dg') return { bad: 'เส้นทแยงมุมอยู่ข้างในรูป ไม่ใช่เส้นรอบรูป' }; const i = +id.slice(1); if (st.on.includes(i)) return;
        st.on.push(i); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(3 + st.on.length); if (st.on.length === n) st.ready = true; },
      key: st => 's' + P.findIndex((_, i) => !st.on.includes(i)), solve(st) { st.on = P.map((_, i) => i); st.ready = true; },
      steps: [step], dots: () => [], doneMsg: () => `ถูกต้อง! ${reg ? `${n} × ${s0}` : LEN.map(k6tN).join(' + ')} = ${k6tN(tot)} ซม.` }; },

  /* 825 คางหมู: ด้านคู่ขนาน + ส่วนสูง → หมุนต่อเป็นสี่เหลี่ยมด้านขนาน */
  c6kTrap: (_i, _b, _m, r) => { const lv = r.lv || 0, h = pick(lv ? [8, 12, 12, 4] : [4, 8, 12]), OF = { 4: [3], 8: [6], 12: [5, 9] }[h], oL = pick(OF), oR = pick(OF); let a = rnd(Math.max(3, h / 2), lv ? h + 2 : h); if (((2 * a + oL + oR) * h) % 2) a++;
    const b = a + oL + oR, A = (a + b) * h / 2, L1 = Math.round(Math.hypot(oL, h)), L2 = Math.round(Math.hypot(oR, h)), C = [[0, 0], [b, 0], [oL + a, -h], [oL, -h]], M = [(C[1][0] + C[2][0]) / 2, (C[1][1] + C[2][1]) / 2], C2 = C.map(p => [2 * M[0] - p[0], 2 * M[1] - p[1]]);
    const all = k6tFit([...C, ...C2, [oL, 0]], 50, 96, 330, 168), Q = all.slice(0, 4), Q2 = all.slice(4, 8), F = all[8], LEN = [b, L2, a, L1], G = k6kG(Q);
    const S = lv < 2 ? [k6tOI(a + b, [a * b, b - a, a + b + h]), k6tOI(A, [(a + b) * h, a * b * h / 2 === Math.round(a * b * h / 2) ? a * b * h / 2 : A + h, (a + b + L1) * h / 2 === Math.round((a + b + L1) * h / 2) ? (a + b + L1) * h / 2 : A + 2])] : [k6tOI(a + b, [a * b, b - a, a + b + 2]), k6tOI(h, [2 * A / (a + b) / 2 === Math.round(A / (a + b)) ? A / (a + b) : h + 2, 2 * A - (a + b), L1])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `พื้นที่ = ½ × (${a} + ${b}) × ${h} = ${A} ตร.ซม.` : !st.ready ? 'แตะด้านคู่ขนานทั้งสอง และแตะความสูงของรูปสี่เหลี่ยมคางหมู' : st.step === 0 ? 'ด้านคู่ขนานยาวรวมกันกี่เซนติเมตร' : lv < 2 ? 'รูปสี่เหลี่ยมคางหมูมีพื้นที่กี่ตารางเซนติเมตร' : `คางหมูมีพื้นที่ ${A} ตร.ซม. สูงกี่เซนติเมตร`,
      hint: st => !st.ready ? 'ด้านคู่ขนาน = ด้านบนกับด้านล่าง · ความสูง = ระยะตั้งฉากระหว่างด้านคู่ขนาน (เส้นประ)' : st.step === 0 ? `${a} + ${b}` : lv < 2 ? `½ × ${a + b} × ${h}` : `½ × ${a + b} × สูง = ${A} → สูง = ${A} × 2 ÷ ${a + b}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready;
        if (st.ready) s += `<g class="${J && st.step === 0 && !st.done ? 'k5-in' : ''}">${k6tPoly(Q2, '#FFF1DC', '#F08A24', 2, ' stroke-dasharray="6 4"')}</g>`;
        s += k6tPoly(Q, '#E3F0FB', '#245A9C', 2.6);
        [0, 1, 2, 3].forEach(k => { if (has('s' + k) && (k === 0 || k === 2)) s += k6tSeg(Q[k], Q[(k + 1) % 4], '#3D7CC9', 6, J && st.on.slice(-1)[0] === 's' + k ? ' class="k5-in"' : ''); else if (st.t === 's' + k) s += k6tSeg(Q[k], Q[(k + 1) % 4], '#E5487A', 5); s += k6kSL(Q, k, `${LEN[k]} ซม.`, { G, th: 1, s: 13 }); });
        s += k6tSeg(Q[3], F, has('h') ? '#1E9C70' : st.t === 'h' ? '#E5487A' : '#7B61C9', has('h') ? 4 : 2.6, ' stroke-dasharray="7 5"') + k6kSq(F, Q[3], Q[1]) + k6tTx(F[0] + 8, (Q[3][1] + F[1]) / 2 + 5, lv === 2 && !st.done ? 'สูง ?' : `สูง ${h}`, { s: 13, c: has('h') ? '#1E9C70' : '#7B61C9', th: 1, a: 'start' });
        if (!st.ready) { [0, 1, 2, 3].forEach(k => { s += k6tHit('s' + k, Q[k], Q[(k + 1) % 4], 26, 18); }); s += k6tHit('h', Q[3], F, 14, 14); }
        s += k6Panel(['พื้นที่คางหมู', '½ × (บน + ล่าง)', '× สูง', has('s0') && has('s2') ? `บน + ล่าง = ${st.step > 0 || st.done ? a + b : '?'}` : '', lv === 2 ? `พื้นที่ ${A} ตร.ซม.` : st.done ? `= ${A} ตร.ซม.` : ''], { c: ['', '#5B3FB8', '#5B3FB8', '#3D7CC9', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 's1' || id === 's3') return { bad: 'ด้านเอียงไม่ขนานกับด้านใด และไม่ใช่ความสูง — ด้านคู่ขนานคือด้านบนกับด้านล่าง' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (st.on.length === 3) st.ready = true; },
      key: st => ['s0', 's2', 'h'].find(x => !st.on.includes(x)), solve(st) { st.on = ['s0', 's2', 'h']; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ½ × (${a} + ${b}) × ${h} = ${A} ตร.ซม.` }; },

  /* 826 ว่าว: เส้นทแยงมุมทั้งสอง → ครึ่งหนึ่งของสี่เหลี่ยมผืนผ้า */
  c6kKite: (_i, _b, _m, r) => { const lv = r.lv || 0, p = rnd(2, 6), rr = rnd(4, 8), q = rnd(p + 3, Math.min(14, p + 2 * rr + 2)), d1 = p + q, d2 = 2 * rr, A = d1 * d2 / 2;
    const K = k6tFit([[0, -p], [rr, 0], [0, q], [-rr, 0]], 110, 84, 200, 214), O = [K[0][0], K[1][1]], G = k6kG(K);
    const S = lv === 0 ? [k6tOI(d1 * d2, [d1 + d2, A, 2 * (d1 + d2)]), k6tOI(A, [d1 * d2, A + d1, d1 + d2])] : lv === 1 ? [k6tOI(d1, [q - p, p * q, d1 + rr]), k6tOI(A, [d1 * rr, d1 * d2, A + d2])] : [k6tOI(2 * A, [A, A + d1, 2 * A + 2]), k6tOI(d2, [rr, d2 + 4, A / d1 === Math.round(A / d1) && A / d1 !== d2 ? A / d1 : d2 + 2])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `พื้นที่ว่าว = ½ × ${d1} × ${d2} = ${A} ตร.ซม.` : !st.ready ? 'แตะเส้นทแยงมุมทั้งสองเส้นของว่าว' : lv === 0 ? (st.step === 0 ? 'สี่เหลี่ยมผืนผ้าที่ล้อมรอบว่าวมีพื้นที่กี่ตารางเซนติเมตร' : 'ว่าวมีพื้นที่กี่ตารางเซนติเมตร') : lv === 1 ? (st.step === 0 ? 'เส้นทแยงมุมแนวตั้งยาวทั้งหมดกี่เซนติเมตร' : 'ว่าวมีพื้นที่กี่ตารางเซนติเมตร') : (st.step === 0 ? `ว่าวมีพื้นที่ ${A} ตร.ซม. สี่เหลี่ยมผืนผ้าที่ล้อมรอบมีพื้นที่กี่ ตร.ซม.` : 'เส้นทแยงมุมแนวนอนยาวกี่เซนติเมตร'),
      hint: st => !st.ready ? 'เส้นทแยงมุม = เส้นที่ลากเชื่อมมุมตรงข้าม (เส้นประ)' : lv === 0 ? (st.step === 0 ? `${d1} × ${d2}` : `${d1 * d2} ÷ 2`) : lv === 1 ? (st.step === 0 ? `${p} + ${q}` : `½ × ${d1} × ${d2}`) : (st.step === 0 ? `ว่าวเป็นครึ่งหนึ่ง → ${A} × 2` : `${2 * A} ÷ ${d1}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready;
        if (st.ready) s += `<rect class="${J && st.step === 0 && !st.done ? 'k5-pop' : ''}" x="${k6tF(K[3][0])}" y="${k6tF(K[0][1])}" width="${k6tF(K[1][0] - K[3][0])}" height="${k6tF(K[2][1] - K[0][1])}" fill="#FFF1DC" stroke="#F08A24" stroke-width="2.5" stroke-dasharray="7 4"/>`;
        s += k6tPoly(K, '#F7C9D9', '#C2416C', 3) + `<path d="M${k6tF(K[2][0])} ${k6tF(K[2][1])} q-18 22 6 36 q20 12 -4 30" fill="none" stroke="#8A5A2B" stroke-width="2"/>`;
        [0, 1, 2, 3].forEach(k => { if (st.t === 's' + k) s += k6tSeg(K[k], K[(k + 1) % 4], '#E5487A', 5); });
        s += k6tSeg(K[0], K[2], has('d1') ? '#3D7CC9' : st.t === 'd1' ? '#E5487A' : '#7B61C9', has('d1') ? 4 : 2.4, ' stroke-dasharray="7 4"') + k6tSeg(K[3], K[1], has('d2') ? '#3D7CC9' : st.t === 'd2' ? '#E5487A' : '#7B61C9', has('d2') ? 4 : 2.4, ' stroke-dasharray="7 4"') + k6kSq(O, K[0], K[1], '#7B61C9', 9);
        if (lv === 1) s += k6tTx(O[0] + 6, (K[0][1] + O[1]) / 2 + 5, p, { s: 13, a: 'start' }) + k6tTx(O[0] + 6, (K[2][1] + O[1]) / 2 + 5, q, { s: 13, a: 'start' }) + k6tTx((K[3][0] + O[0]) / 2, O[1] - 8, rr, { s: 13 }) + k6tTx((K[1][0] + O[0]) / 2, O[1] - 8, rr, { s: 13 });
        else s += k6tTx(K[0][0] + 8, (K[0][1] + K[2][1]) / 2 + 30, `${d1} ซม.`, { s: 13, th: 1, a: 'start' }) + k6tTx((K[3][0] + K[1][0]) / 2 - 40, O[1] - 8, lv === 2 && !st.done ? '? ซม.' : `${d2} ซม.`, { s: 13, th: 1, c: lv === 2 ? '#E5487A' : '#245A9C' });
        if (!st.ready) { [0, 1, 2, 3].forEach(k => { s += k6tHit('s' + k, K[k], K[(k + 1) % 4], 20, 18); }); s += k6tHit('d1', K[0], K[2], 30, 16) + k6tHit('d2', K[3], K[1], 30, 16); }
        s += k6Panel(['พื้นที่ว่าว', '= ½ × ทแยง × ทแยง', has('d1') ? `แนวตั้ง ${lv === 1 && !(st.step > 0 || st.done) ? `${p} + ${q}` : d1} ซม.` : '', has('d2') ? `แนวนอน ${lv === 2 && !st.done ? '?' : d2} ซม.` : '', st.done ? `= ${A} ตร.ซม.` : lv === 2 ? `พื้นที่ ${A} ตร.ซม.` : ''], { c: ['', '#5B3FB8', '#3D7CC9', '#3D7CC9', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id[0] === 's') return { bad: 'นี่คือด้านของว่าว — พื้นที่ว่าวใช้เส้นทแยงมุม (เส้นที่เชื่อมมุมตรงข้าม)' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === 2) st.ready = true; },
      key: st => ['d1', 'd2'].find(x => !st.on.includes(x)), solve(st) { st.on = ['d1', 'd2']; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ½ × ${d1} × ${d2} = ${A} ตร.ซม.` }; },

  /* 827 รูปที่เส้นทแยงมุมตั้งฉากกัน */
  c6kOrtho: (_i, _b, _m, r) => { const lv = r.lv || 0, D = () => 2 * rnd(2, 7);
    const MK = { sq: () => { const d = D(); return { ok: 1, nm: 'รูปสี่เหลี่ยมจัตุรัส', d1: d, d2: d, P: [[0, -d / 2], [d / 2, 0], [0, d / 2], [-d / 2, 0]] }; }, rh: () => { let a = D(), b = D(); if (a === b) b += 2; return { ok: 1, nm: 'รูปสี่เหลี่ยมขนมเปียกปูน', d1: a, d2: b, P: [[0, -a / 2], [b / 2, 0], [0, a / 2], [-b / 2, 0]] }; },
      ki: () => { const p = rnd(2, 4), q = rnd(p + 3, 10), w = rnd(3, 6); return { ok: 1, nm: 'รูปว่าว', d1: p + q, d2: 2 * w, P: [[0, -p], [w, 0], [0, q], [-w, 0]] }; },
      re: () => { const w = rnd(9, 12), h = rnd(4, 6); return { ok: 0, nm: 'รูปสี่เหลี่ยมผืนผ้า', P: [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]] }; },
      pa: () => { const w = rnd(7, 9), h = rnd(4, 5), o = 3; return { ok: 0, nm: 'รูปสี่เหลี่ยมด้านขนาน', P: [[-w / 2 + o, -h / 2], [w / 2 + o, -h / 2], [w / 2 - o, h / 2], [-w / 2 - o, h / 2]] }; },
      tr: () => ({ ok: 0, nm: 'รูปสี่เหลี่ยมคางหมู', P: [[-3, -2.5], [3, -2.5], [6, 2.5], [-6, 2.5]] }) };
    const nOk = lv === 0 ? 2 : rnd(2, 3), okK = shuffle(lv === 2 ? ['sq', 'rh', 'ki'] : ['rh', 'ki', 'sq']).slice(0, nOk), T = shuffle([...okK.map(k => MK[k]()), ...shuffle(['re', 'pa', 'tr']).slice(0, 4 - nOk).map(k => MK[k]())]);
    const ti = lv === 2 ? (T.findIndex(t => t.nm === 'รูปสี่เหลี่ยมจัตุรัส') >= 0 ? T.findIndex(t => t.nm === 'รูปสี่เหลี่ยมจัตุรัส') : T.findIndex(t => t.ok)) : T.findIndex(t => t.ok), tg = T[ti], A = tg.d1 * tg.d2 / 2;
    T.forEach((t, i) => { t.Q = k6tFit(t.P, 30 + i * 136 + 14, 92, 108, 128); });
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `${tg.nm} พื้นที่ ½ × ${tg.d1} × ${tg.d2} = ${A} ตร.ซม.` : !st.ready ? 'แตะทุกรูปที่เส้นทแยงมุมตัดกันเป็นมุมฉาก' : `รูป ★ ${tg.nm}มีเส้นทแยงมุมยาว ${tg.d1} ซม.${tg.d1 === tg.d2 ? ' เท่ากันทั้งสองเส้น' : ` และ ${tg.d2} ซม.`} มีพื้นที่กี่ตารางเซนติเมตร`,
      hint: st => !st.ready ? 'จัตุรัส ขนมเปียกปูน และว่าว มีเส้นทแยงมุมตั้งฉากกัน · ผืนผ้า ด้านขนาน คางหมู ไม่ตั้งฉาก' : `½ × ${tg.d1} × ${tg.d2}`,
      draw(st) { let s = k6Bg(false); const J = k5J(st);
        T.forEach((t, i) => { const x = 30 + i * 136, on = st.on.includes(i) || (st.ready && t.ok), bad = st.t === i && !on, Q = t.Q;
          s += `<g data-t="p${i}" class="ad1-tap">${k5Card(x, 66, 128, 168, on ? '#1E9C70' : bad ? '#E5487A' : '#C9B4F2', on ? '#EFFAF4' : bad ? '#FDEFF3' : '#fff')}</g><g pointer-events="none" class="${on && J && st.on[st.on.length - 1] === i ? 'k5-pop' : ''}">`;
          s += k6tPoly(Q, on ? '#B9E6CF' : '#DCEBFA', on ? '#1E9C70' : '#245A9C', 2.5) + k6tSeg(Q[0], Q[2], '#7B61C9', 2, ' stroke-dasharray="5 4"') + k6tSeg(Q[1], Q[3], '#7B61C9', 2, ' stroke-dasharray="5 4"') + '</g>';
          if (st.ready && t.ok) { const O = [(Q[0][0] + Q[2][0]) / 2, (Q[1][1] + Q[3][1]) / 2]; s += k6kSq(O, Q[0], Q[1], '#1E9C70', 8); }
          if (st.ready && i === ti) s += ad1T(x + 16, 92, '★', { s: 22, c: '#F0A400', th: 1 });
          if (st.done) s += ad1T(x + 64, 226, t.nm.replace('รูปสี่เหลี่ยม', ''), { s: 12, c: t.ok ? '#1E9C70' : '#7890AC', th: 1 }); });
        s += k5Card(30, 246, 540, 68, '#C9B4F2', '#FBF8FF') + k5Line(300, 276, st.ready ? `รูป ★ เส้นทแยงมุม ${tg.d1} ซม.${tg.d1 === tg.d2 ? ' ยาวเท่ากัน' : ` และ ${tg.d2} ซม.`}` : 'เส้นทแยงมุมตั้งฉาก → พื้นที่ = ½ × ทแยง × ทแยง', 15, '#5B3FB8') + (st.done ? k5Line(300, 302, `½ × ${tg.d1} × ${tg.d2} = ${A} ตร.ซม.`, 15, '#1E9C70') : '');
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (!T[i].ok) return { bad: `${T[i].nm} — เส้นทแยงมุมไม่ได้ตัดกันเป็นมุมฉาก` };
        st.on.push(i); k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (T.every((t, k) => !t.ok || st.on.includes(k))) st.ready = true; },
      key: st => 'p' + T.findIndex((t, k) => t.ok && !st.on.includes(k)), solve(st) { st.on = T.map((t, k) => t.ok ? k : -1).filter(k => k >= 0); st.ready = true; },
      steps: [k6tOI(A, [tg.d1 * tg.d2, tg.d1 + tg.d2, A + tg.d1])], dots: () => [], doneMsg: () => `ถูกต้อง! ½ × ${tg.d1} × ${tg.d2} = ${A} ตร.ซม.` }; },

  /* 828 สี่เหลี่ยม = สามเหลี่ยม 2 รูปบนเส้นทแยงมุม */
  c6kSplit: (_i, _b, _m, r) => { const lv = r.lv || 0, d = pick([8, 10, 12, 14, 16, 18, 20]), h1 = rnd(3, 9), h2 = rnd(3, 9), x1 = rnd(2, Math.floor(d / 2) - 1), x2 = rnd(Math.ceil(d / 2) + 2, d - 2), T1 = d * h1 / 2, T2 = d * h2 / 2, A = T1 + T2;
    const all = k6tFit([[0, 0], [x1, -h1], [d, 0], [x2, h2], [x1, 0], [x2, 0]], 54, 88, 320, 206), Q = all.slice(0, 4), F1 = all[4], F2 = all[5], G = k6kG(Q);
    const S = lv === 0 ? [k6tOI(T1, [d * h1, T2, T1 + h1]), k6tOI(A, [d * (h1 + h2), T1, A + d])] : lv === 1 ? [k6tOI(h1 + h2, [h1 * h2, d + h1, h1 + h2 + 2]), k6tOI(A, [d * (h1 + h2), A + d, (d + h1 + h2) * 2])] : [k6tOI(T2, [A - h1, T1, A + T1]), k6tOI(h2, [T2 / d === Math.round(T2 / d) ? T2 / d : h2 + 2, h1, h2 + 1])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `พื้นที่ = ½ × ${d} × ${h1} + ½ × ${d} × ${h2} = ${A} ตร.ซม.` : !st.ready ? 'แบ่งรูปสี่เหลี่ยมเป็นสามเหลี่ยม 2 รูป — แตะฐานร่วม (เส้นทแยงมุม AC) และส่วนสูงทั้งสองเส้น' : lv === 0 ? (st.step === 0 ? 'สามเหลี่ยม ABC มีพื้นที่กี่ตารางเซนติเมตร' : 'รูปสี่เหลี่ยม ABCD มีพื้นที่กี่ตารางเซนติเมตร') : lv === 1 ? (st.step === 0 ? 'ส่วนสูงทั้งสองยาวรวมกันกี่เซนติเมตร' : 'รูปสี่เหลี่ยม ABCD มีพื้นที่กี่ตารางเซนติเมตร (½ × ฐาน × ผลบวกส่วนสูง)') : (st.step === 0 ? `ABCD มีพื้นที่ ${A} ตร.ซม. สามเหลี่ยม ACD มีพื้นที่กี่ตารางเซนติเมตร` : 'ส่วนสูงจาก D ยาวกี่เซนติเมตร'),
      hint: st => !st.ready ? 'ส่วนสูงต้องตั้งฉากกับฐาน AC (มีมุมฉาก)' : lv === 0 ? (st.step === 0 ? `½ × ${d} × ${h1}` : `${T1} + ½ × ${d} × ${h2}`) : lv === 1 ? (st.step === 0 ? `${h1} + ${h2}` : `½ × ${d} × ${h1 + h2}`) : (st.step === 0 ? `${A} − ½ × ${d} × ${h1}` : `½ × ${d} × สูง = ${T2} → ${T2} × 2 ÷ ${d}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready;
        if (st.ready) s += k6tPoly([Q[0], Q[1], Q[2]], '#DCEBFA', 'none', 0) + k6tPoly([Q[0], Q[3], Q[2]], '#FDE7CC', 'none', 0);
        s += k6tPoly(Q, 'none', '#245A9C', 2.6); [0, 1, 2, 3].forEach(k => { if (st.t === 's' + k) s += k6tSeg(Q[k], Q[(k + 1) % 4], '#E5487A', 5); });
        s += k6tSeg(Q[1], Q[3], st.t === 'bd' ? '#E5487A' : '#B8C6D6', 2, ' stroke-dasharray="4 4"') + k6tSeg(Q[0], Q[2], has('ac') ? '#3D7CC9' : st.t === 'ac' ? '#E5487A' : '#7890AC', has('ac') ? 5 : 2.6, has('ac') && J && st.on.slice(-1)[0] === 'ac' ? ' class="k5-in"' : '');
        [['h1', Q[1], F1, h1], ['h2', Q[3], F2, lv === 2 && !st.done ? '?' : h2]].forEach(([id, V, F, v]) => { s += k6tSeg(V, F, has(id) ? '#1E9C70' : st.t === id ? '#E5487A' : '#7B61C9', has(id) ? 4 : 2.4, ' stroke-dasharray="6 4"') + k6kSq(F, V, Q[2]) + k6tTx(F[0] + 6, (V[1] + F[1]) / 2 + 5, v, { s: 13, c: has(id) ? '#1E9C70' : '#7B61C9', a: 'start' }); });
        ['A', 'B', 'C', 'D'].forEach((t, i) => { const u = k6tU(G, Q[i]); s += k6tTx(Q[i][0] + u[0] * 16, Q[i][1] + u[1] * 16 + 5, t, { s: 14, c: '#5B3FB8' }); });
        s += k6tTx((Q[0][0] + Q[2][0]) / 2 - 30, Q[0][1] + 18, `AC = ${d} ซม.`, { s: 12, c: '#3D7CC9', th: 1 });
        if (!st.ready) { [0, 1, 2, 3].forEach(k => { s += k6tHit('s' + k, Q[k], Q[(k + 1) % 4], 22, 16); }); { const t0 = h1 / (h1 + h2), tb = t0 < .5 ? (t0 + 1) / 2 : t0 / 2; s += k6tDot('bd', [Q[1][0] + (Q[3][0] - Q[1][0]) * tb, Q[1][1] + (Q[3][1] - Q[1][1]) * tb], 10); } s += k6tHit('bd', Q[1], Q[3], 34, 12) + k6tHit('ac', Q[0], Q[2], 24, 14) + k6tHit('h1', Q[1], F1, 10, 14) + k6tHit('h2', Q[3], F2, 10, 14); }
        s += k6Panel(['△ABC + △ACD', 'ฐานร่วม AC', has('ac') ? `AC = ${d} ซม.` : '', st.done || (lv === 0 && st.step > 0) ? `△ABC = ${T1}` : '', st.done ? `รวม ${A} ตร.ซม.` : lv === 2 ? `รวม ${A} ตร.ซม.` : ''], { c: ['', '#5B3FB8', '#3D7CC9', '#245A9C', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 'bd') return { bad: 'BD เป็นเส้นทแยงมุมอีกเส้น ไม่ได้ตั้งฉากกับ AC — ส่วนสูงต้องตั้งฉากกับฐาน AC' }; if (id[0] === 's') return { bad: 'ด้านของรูปไม่ใช่ฐานร่วมและไม่ใช่ส่วนสูง — ฐานร่วมคือเส้นทแยงมุม AC' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (st.on.length === 3) st.ready = true; },
      key: st => ['ac', 'h1', 'h2'].find(x => !st.on.includes(x)), solve(st) { st.on = ['ac', 'h1', 'h2']; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${T1} + ${T2} = ${A} ตร.ซม.` }; },

  /* 829 รูปประกอบ: แตะเส้นแบ่ง */
  c6kComp: (_i, _b, _m, r) => { const lv = r.lv || 0, house = lv === 0, q = pick([10, 20, 25]); let P, CUT, PART, LBL, tot, nm;
    if (house) { const W = 2 * rnd(3, 7), H = rnd(4, 9), R = rnd(3, 6); nm = 'ผนังบ้าน'; P = [[0, 0], [W, 0], [W, -H], [W / 2, -H - R], [0, -H]]; tot = W * H + W * R / 2;
      CUT = [{ a: [0, -H], b: [W, -H], ok: [W * R / 2, W * H], why: '' }, { a: [0, 0], b: [W, -H], why: 'แบ่งแล้วได้รูปที่หาพื้นที่ยาก — แบ่งให้ได้สี่เหลี่ยมผืนผ้ากับสามเหลี่ยม' }, { a: [W / 2, -H - R], b: [0, 0], why: 'เส้นนี้ตัดผ่านผนังเฉียง ๆ ได้รูปที่หาพื้นที่ยาก' }];
      LBL = [[0, `${W}`], [1, `${H}`], [4, `${H}`]]; PART = ['หลังคา (สามเหลี่ยม)', 'ผนัง (สี่เหลี่ยมผืนผ้า)']; P.R = R; P.H = H; P.W = W; }
    else { const W = rnd(9, 16), H = rnd(7, 12), w = rnd(3, W - 4), h = rnd(2, H - 3); nm = 'ลาน'; P = [[0, 0], [W, 0], [W, -(H - h)], [W - w, -(H - h)], [W - w, -H], [0, -H]]; tot = W * H - w * h;
      CUT = [{ a: [W - w, -(H - h)], b: [W - w, 0], ok: [(W - w) * H, w * (H - h)] }, { a: [0, -(H - h)], b: [W - w, -(H - h)], ok: [(W - w) * h, W * (H - h)] }, { a: [W - w, 0], b: [W, -(H - h)], why: 'แบ่งแนวเฉียงได้รูปที่หาพื้นที่ยาก — แบ่งให้ได้สี่เหลี่ยมผืนผ้า 2 รูป' }];
      LBL = [[0, `${W}`], [1, `${H - h}`], [2, `${w}`], [3, `${h}`], [4, `${W - w}`], [5, `${H}`]]; PART = ['ส่วนสีฟ้า', 'ส่วนสีส้ม']; }
    const STP = [k6kCs(CUT.find(ct => ct.ok)), k6tOI(tot, [tot + 10, tot + 4, house ? P.W * (P.H + P.R) : tot + 6])]; if (lv === 2) STP.push(k6tOI(tot * q, [tot + q, tot * q + q, (tot + 1) * q * 2]));
    const all = k6tFit([...P, ...CUT.flatMap(c => [c.a, c.b]), ...(house ? [[P.W / 2, -P.H]] : [])], 70, 92, 280, 200), Q = all.slice(0, P.length), CC = CUT.map((c, i) => [all[P.length + 2 * i], all[P.length + 2 * i + 1]]), G = k6kG(Q), RF = house ? all[all.length - 1] : null;
    return { ready: false, init(st) { st.t = -1; st.c = -1; },
      ask: st => st.done ? `พื้นที่รวม ${tot} ตร.ม.` : !st.ready ? `แตะเส้นประที่แบ่ง${nm}เป็นรูปที่หาพื้นที่ได้ง่าย` : st.step === 0 ? `${PART[0]}มีพื้นที่กี่ตารางเมตร` : st.step === 1 ? `${nm}ทั้งหมดมีพื้นที่กี่ตารางเมตร` : `ทาสี/ปูพื้น ตร.ม. ละ ${q} บาท ต้องจ่ายกี่บาท`,
      hint: st => { const c = CUT[st.c] || CUT[0]; return !st.ready ? 'เลือกเส้นที่แบ่งแล้วได้สี่เหลี่ยมผืนผ้า (หรือสามเหลี่ยม)' : st.step === 0 ? (house ? `½ × ${P.W} × ${P.R}` : 'กว้าง × ยาว ของส่วนสีฟ้า') : st.step === 1 ? `${c.ok[0]} + ${c.ok[1]}` : `${tot} × ${q}`; },
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), c = st.c;
        s += k6tPoly(Q, st.ready ? '#FDE7CC' : '#E3F0FB', '#245A9C', 2.6);
        if (st.ready && house) s += k6tPoly([Q[4], Q[2], Q[3]], '#DCEBFA', '#245A9C', 2.6) + k6tSeg(Q[3], RF, '#7B61C9', 2, ' stroke-dasharray="5 4"') + k6tTx(RF[0] + 6, (Q[3][1] + RF[1]) / 2 + 5, P.R, { s: 13, c: '#7B61C9', a: 'start' });
        if (st.ready && !house) { const [a, b] = CC[c]; const vert = Math.abs(a[0] - b[0]) < 1; s += vert ? `<rect x="${k6tF(Q[0][0])}" y="${k6tF(Q[5][1])}" width="${k6tF(a[0] - Q[0][0])}" height="${k6tF(Q[0][1] - Q[5][1])}" fill="#DCEBFA" stroke="none"/>` : `<rect x="${k6tF(Q[5][0])}" y="${k6tF(Q[5][1])}" width="${k6tF(b[0] - Q[5][0])}" height="${k6tF(a[1] - Q[5][1])}" fill="#DCEBFA" stroke="none"/>`; s += k6tPoly(Q, 'none', '#245A9C', 2.6); }
        CUT.forEach((ct, i) => { const [a, b] = CC[i], on = st.ready && i === c, bad = st.t === i && !on; s += k6tSeg(a, b, on ? '#F08A24' : bad ? '#E5487A' : '#7B61C9', on ? 4 : 2.6, ' stroke-dasharray="8 5"' + (on && J ? ' class="k5-in"' : '')); if (!st.ready) s += k6tHit('c' + i, a, b, 16, 18); });
        LBL.forEach(([k, t]) => { s += k6kSL(Q, k, t, { G, s: 13 }); });
        s += k6Panel([house ? 'บ้าน = หลังคา + ผนัง' : 'รูปตัว L', 'หน่วยเป็นเมตร', st.ready && (st.step > 0 || st.done) ? `${PART[0].replace(/ \(.*\)/, '')} ${(CUT[c] || CUT[0]).ok[0]}` : '', st.ready && (st.step > 1 || st.done) ? `รวม ${tot} ตร.ม.` : '', lv === 2 ? `ตร.ม. ละ ${q} บาท` : ''], { c: ['', '#7890AC', '#245A9C', '#1E9C70', '#C2410C'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); st.t = i; k5Mk(st); if (!CUT[i].ok) return { bad: CUT[i].why }; st.c = i; STP[0] = k6kCs(CUT[i]); st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'c' + CUT.findIndex(ct => ct.ok), solve(st) { st.c = CUT.findIndex(ct => ct.ok); STP[0] = k6kCs(CUT[st.c]); st.ready = true; },
      steps: STP,
      onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! พื้นที่รวม ${tot} ตร.ม.${lv === 2 ? ` × ${q} = ${fmt(tot * q)} บาท` : ''}` }; },

  /* 830 ล้อมรั้วหลายชั้น */
  c6kRound: (_i, _b, _m, r) => { const lv = r.lv || 0, k = rnd(2, 4); let q = pick([20, 25, 30, 40, 50]), P0, LEN, g = 0, nm;
    if (lv === 1) { const L = rnd(8, 20), W = rnd(5, L - 2); g = rnd(1, 3); P0 = [[0, 0], [L, 0], [L, -W], [0, -W]]; LEN = [L, W, L, W]; nm = 'แปลงผักรูปสี่เหลี่ยมผืนผ้า'; }
    else if (lv === 2) { const n = rnd(5, 6), s0 = rnd(4, 9); P0 = k6kReg(n, 1, -90 - 180 / n); LEN = P0.map(() => s0); nm = `ลาน${K6K_NM[n]}ด้านเท่า`; }
    else { const n = 5; P0 = k6kConvex(n); const sc = 12 / Math.max(...P0.map((p, i) => Math.hypot(p[0] - k6kP(P0, i + 1)[0], p[1] - k6kP(P0, i + 1)[1]))); LEN = P0.map((p, i) => Math.max(3, Math.round(Math.hypot(p[0] - k6kP(P0, i + 1)[0], p[1] - k6kP(P0, i + 1)[1]) * sc))); nm = 'สวนรูปห้าเหลี่ยม'; }
    const P = k6tFit(P0, 110, 112, 200, 150), G = k6kG(P), per = LEN.reduce((x, y) => x + y, 0), FEN = (per - g) * k; if (per * k * q > 9000) q = pick([5, 10, 20].filter(x => per * k * x <= 9000)) || 5;
    const S = lv === 0 ? [k6tOI(per, [per - LEN[0], per + LEN[0], per + 5]), k6tOI(per * k, [per + k, per * (k + 1), per * k + LEN[0]])] : lv === 1 ? [k6tOI(per, [LEN[0] + LEN[1], LEN[0] * LEN[1], per + 2]), k6tOI(FEN, [per * k, (per + g) * k, per * k - g])] : [k6tOI(per * k, [per + k, LEN.length * k, per * k + LEN[0]]), k6tOI(per * k * q, [per * q, per * k + q, per * k * q + q])];
    return { ready: false, init(st) { st.k = 0; st.t = ''; },
      ask: st => st.done ? `ใช้รั้ว ${fmt(FEN)} ม.${lv === 2 ? ` ค่ารั้ว ${fmt(per * k * q)} บาท` : ''}` : !st.ready ? `ล้อมรั้ว${nm} ${k} ชั้น${g ? ` เว้นประตูกว้าง ${g} ม.` : ''} — แตะ “ล้อมเพิ่ม 1 ชั้น” ให้ครบ แล้วแตะ “เสร็จ”` : lv === 0 ? (st.step === 0 ? 'รั้ว 1 ชั้นยาวกี่เมตร' : `ล้อม ${k} ชั้น ใช้รั้วกี่เมตร`) : lv === 1 ? (st.step === 0 ? 'แปลงผักยาวรอบรูปกี่เมตร' : `ล้อม ${k} ชั้น เว้นประตู ${g} ม. ทุกชั้น ใช้รั้วกี่เมตร`) : (st.step === 0 ? `ล้อม ${k} ชั้น ใช้รั้วกี่เมตร` : `รั้วเมตรละ ${q} บาท ต้องจ่ายกี่บาท`),
      hint: st => !st.ready ? `ล้อมให้ครบ ${k} ชั้นพอดี` : lv === 0 ? (st.step === 0 ? LEN.join(' + ') : `${per} × ${k}`) : lv === 1 ? (st.step === 0 ? `(${LEN[0]} + ${LEN[1]}) × 2` : `(${per} − ${g}) × ${k}`) : (st.step === 0 ? `${LEN.length} × ${LEN[0]} × ${k}` : `${per * k} × ${q}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        s += k6tPoly(P, '#CDEFD9', '#2E8B57', 2.6); for (let j = 0; j < 7; j++) { const t = [(.3 + (j % 3) * .2), (.3 + Math.floor(j / 3) * .2)]; s += `<circle cx="${k6tF(G[0] + (t[0] - .5) * 110)}" cy="${k6tF(G[1] + (t[1] - .5) * 80)}" r="5" fill="#4FBF8A"/>`; }
        for (let j = 1; j <= st.k; j++) { const R = P.map(p => [G[0] + (p[0] - G[0]) * (1 + j * .12), G[1] + (p[1] - G[1]) * (1 + j * .12)]); s += `<g class="${J && j === st.k ? 'k5-pop' : ''}">${k6tPoly(R, 'none', '#8A5A2B', 2.5, ' stroke-dasharray="10 4"')}</g>`; if (g) { const a = R[0], b = R[1], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; s += `<rect x="${k6tF(m[0] - 9)}" y="${k6tF(m[1] - 4)}" width="18" height="8" fill="#fff"/>`; } }
        if (g) s += k6tTx((P[0][0] + P[1][0]) / 2, P[0][1] + 44, `ประตู ${g} ม.`, { s: 12, c: '#C2410C', th: 1 });
        P.forEach((_, i) => { s += k6kSL(P, i, lv === 2 && i ? '' : `${LEN[i]} ม.`, { G, th: 1, s: 13, d: 14 + 6 }); if (lv === 2) s += k6tTk(P[i], k6kP(P, i + 1), 1); });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, `ล้อมแล้ว ${st.k} ชั้น`, 15, st.k === k ? '#1E9C70' : '#5B3FB8') + k5Line(497, 120, `ต้องการ ${k} ชั้น`, 13, '#7890AC');
        if (!st.ready) s += k6tBtn('add', 414, 146, 166, 56, 'ล้อมเพิ่ม 1 ชั้น', false, st.t === 'add' ? '#E5487A' : '#8A5A2B', 15) + k6tBtn('ok', 414, 216, 166, 56, 'เสร็จ', false, st.t === 'ok' ? '#E5487A' : '#1E9C70', 16);
        else s += k5Line(497, 170, lv === 2 ? `เมตรละ ${q} บาท` : g ? `เว้นประตู ${g} ม.` : '', 14, '#C2410C') + (st.done ? k5Line(497, 220, `รั้ว ${fmt(FEN)} ม.`, 15, '#1E9C70') : '');
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; if (id === 'add') { if (st.k >= k) return { bad: `ล้อมครบ ${k} ชั้นแล้ว — แตะ “เสร็จ”` }; st.k++; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(4 + st.k); return; }
        if (st.k < k) return { bad: `ยังล้อมไม่ครบ ${k} ชั้น (ล้อมแล้ว ${st.k} ชั้น)` }; st.ready = true; st.t = ''; k5Mk(st); },
      key: st => st.k < k ? 'add' : 'ok', solve(st) { st.k = k; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 1 ? `ถูกต้อง! (${per} − ${g}) × ${k} = ${FEN} ม.` : `ถูกต้อง! ${per} × ${k} = ${per * k} ม.${lv === 2 ? ` × ${q} = ${fmt(per * k * q)} บาท` : ''}` }; },

  /* 831 เลือกสูตรให้ตรงกับรูป */
  c6kForm: (_i, _b, _m, r) => { const lv = r.lv || 0, kind = lv === 0 ? pick(['trap', 'rhom']) : pick(['trap', 'rhom', 'kite', 'tri', 'rect']); let q = pick([20, 25, 30, 40, 50]), F, A, P0, LB, nm, miss;
    const FM = { trap: '½ × (บน + ล่าง) × สูง', diag: '½ × ทแยง × ทแยง', tri: '½ × ฐาน × สูง', rect: 'กว้าง × ยาว' };
    if (kind === 'trap') { const h = 2 * rnd(2, 6), a = rnd(4, 12), b = a + rnd(3, 8); A = (a + b) * h / 2; P0 = [[0, 0], [b, 0], [b - 2, -h], [b - 2 - a, -h]]; LB = [[0, `${b} ม.`], [2, `${a} ม.`]]; F = 'trap'; nm = 'บ่อปลารูปสี่เหลี่ยมคางหมู'; miss = { v: h, t: 'สูง', calc: `${A} × 2 ÷ ${a + b}` }; P0.h = h; }
    else if (kind === 'rhom' || kind === 'kite') { const d1 = 2 * rnd(3, 9), d2 = 2 * rnd(2, 7); A = d1 * d2 / 2; P0 = kind === 'rhom' ? [[0, -d1 / 2], [d2 / 2, 0], [0, d1 / 2], [-d2 / 2, 0]] : [[0, -d1 * .3], [d2 / 2, 0], [0, d1 * .7], [-d2 / 2, 0]]; F = 'diag'; nm = kind === 'rhom' ? 'ป้ายรูปสี่เหลี่ยมขนมเปียกปูน' : 'แผ่นป้ายรูปว่าว'; LB = []; P0.d = [d1, d2]; miss = { v: d2, t: 'ทแยงแนวนอน', calc: `${A} × 2 ÷ ${d1}` }; }
    else if (kind === 'tri') { const b = 2 * rnd(3, 10), h = rnd(4, 12); A = b * h / 2; P0 = [[0, 0], [b, 0], [b * .35, -h]]; LB = [[0, `${b} ม.`]]; F = 'tri'; nm = 'แปลงดอกไม้รูปสามเหลี่ยม'; P0.h = h; miss = { v: h, t: 'สูง', calc: `${A} × 2 ÷ ${b}` }; }
    else { const L = rnd(6, 16), W = rnd(3, L - 1); A = L * W; P0 = [[0, 0], [L, 0], [L, -W], [0, -W]]; LB = [[0, `${L} ม.`], [1, `${W} ม.`]]; F = 'rect'; nm = 'ลานรูปสี่เหลี่ยมผืนผ้า'; miss = { v: W, t: 'กว้าง', calc: `${A} ÷ ${L}` }; }
    const P = k6tFit(P0, 80, 100, 260, 180), G = k6kG(P), ORD = shuffle(Object.keys(FM)); if (A * q > 9000) q = pick([5, 10, 20].filter(x => A * x <= 9000)) || 5; const C = A * q;
    const S = lv < 2 ? [k6tOI(A, [A * 2, A + 10, Math.round(A / 2) !== A / 2 ? A + 4 : A / 2]), k6tOI(C, [A + q, C + q, (A + 1) * q])] : [k6tOI(A, [C - q, A * 2, A + q]), k6tOI(miss.v, [miss.v * 2, miss.v + 2, A - miss.v > 0 ? A - miss.v : miss.v + 4])];
    return { ready: false, init(st) { st.t = ''; },
      ask: st => st.done ? `${nm} พื้นที่ ${A} ตร.ม.${lv < 2 ? ` ค่าใช้จ่าย ${fmt(C)} บาท` : ''}` : !st.ready ? `${nm} — แตะสูตรที่ใช้หาพื้นที่ของรูปนี้` : lv < 2 ? (st.step === 0 ? `${nm}มีพื้นที่กี่ตารางเมตร` : `ค่าตกแต่ง ตร.ม. ละ ${q} บาท ต้องจ่ายกี่บาท`) : (st.step === 0 ? `จ่ายค่าตกแต่งทั้งหมด ${fmt(C)} บาท (ตร.ม. ละ ${q} บาท) พื้นที่กี่ตารางเมตร` : `ความยาว “${miss.t}” ที่หายไปยาวกี่เมตร`),
      hint: st => !st.ready ? 'ดูชนิดของรูป: คางหมู / ทแยงมุมตั้งฉาก (ขนมเปียกปูน ว่าว) / สามเหลี่ยม / สี่เหลี่ยมผืนผ้า' : lv < 2 ? (st.step === 0 ? `ใช้สูตร ${FM[F]}` : `${A} × ${q}`) : (st.step === 0 ? `${fmt(C)} ÷ ${q}` : miss.calc),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), hide = lv === 2 && !st.done;
        s += k6tPoly(P, kind === 'trap' ? '#BFE3F7' : kind === 'tri' ? '#F7D9E6' : '#FFE7A8', '#245A9C', 2.6); LB.forEach(([k, t]) => { s += k6kSL(P, k, hide && kind === 'rect' && k === 1 ? '? ม.' : t, { G, th: 1, s: 13 }); });
        if (P0.h) { const top = kind === 'tri' ? P[2] : P[3], F0 = [top[0], P[0][1]]; s += k6tSeg(top, F0, '#7B61C9', 2.4, ' stroke-dasharray="6 4"') + k6kSq(F0, top, P[1]) + k6tTx(F0[0] + 6, (top[1] + F0[1]) / 2 + 5, hide ? 'สูง ?' : `สูง ${P0.h} ม.`, { s: 13, c: '#7B61C9', th: 1, a: 'start' }); }
        if (P0.d) { s += k6tSeg(P[0], P[2], '#7B61C9', 2.2, ' stroke-dasharray="6 4"') + k6tSeg(P[3], P[1], '#7B61C9', 2.2, ' stroke-dasharray="6 4"') + k6tTx(P[0][0] + 6, (P[0][1] + P[2][1]) / 2 + 26, `${P0.d[0]} ม.`, { s: 13, c: '#7B61C9', th: 1, a: 'start' }) + k6tTx((P[3][0] + P[1][0]) / 2 - 34, P[1][1] - 8, hide ? '? ม.' : `${P0.d[1]} ม.`, { s: 13, c: '#7B61C9', th: 1 }); }
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 86, 'สูตรพื้นที่', 14, '#5B3FB8');
        ORD.forEach((f, i) => { const on = st.ready && f === F; s += k6tBtn('f' + f, 410, 100 + i * 52, 174, 46, FM[f], false, on ? '#1E9C70' : st.t === 'f' + f ? '#E5487A' : st.ready ? '#B8C6D6' : '#2F7BC0', FM[f].length > 20 ? 10.5 : 13); });
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; k5Mk(st); const f = id.slice(1); if (f !== F) return { bad: { trap: 'สูตรนี้ใช้กับรูปสี่เหลี่ยมคางหมู (มีด้านคู่ขนาน)', diag: 'สูตรนี้ใช้กับรูปสี่เหลี่ยมที่เส้นทแยงมุมตั้งฉากกัน (ขนมเปียกปูน ว่าว)', tri: 'สูตรนี้ใช้กับรูปสามเหลี่ยม', rect: 'สูตรนี้ใช้กับรูปสี่เหลี่ยมผืนผ้า' }[f] + ' — ดูว่ารูปนี้เป็นรูปอะไร' };
        st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'f' + F, solve(st) { st.t = 'f' + F; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv < 2 ? `ถูกต้อง! พื้นที่ ${A} ตร.ม. × ${q} = ${fmt(C)} บาท` : `ถูกต้อง! ${fmt(C)} ÷ ${q} = ${A} ตร.ม. → ${miss.t} ${miss.v} ม.` }; },

  /* 832 ปูหญ้าเว้นบ่อน้ำ/ทางเดิน */
  c6kGrass: (_i, _b, _m, r) => { const lv = r.lv || 0, q = pick([20, 25, 30, 40]); let OUT, BIG, holes = [], gnm;
    if (lv < 2) { const L = rnd(14, 24), W = rnd(9, 14); OUT = [[0, 0], [L, 0], [L, -W], [0, -W]]; BIG = L * W; gnm = `สวนรูปสี่เหลี่ยมผืนผ้า กว้าง ${W} ม. ยาว ${L} ม.`; OUT.L = L; OUT.W = W;
      const d1 = 2 * rnd(2, Math.floor((W - 3) / 2)), d2 = 2 * rnd(2, Math.min(5, Math.floor(L / 6))), cx = L * .75, cy = -W * .42; holes.push({ id: 'h0', nm: 'บ่อน้ำ', A: d1 * d2 / 2, P: [[cx, cy - d1 / 2], [cx + d2 / 2, cy], [cx, cy + d1 / 2], [cx - d2 / 2, cy]], lab: `ทแยง ${d1} และ ${d2} ม.` });
      if (lv === 1) { const p = rnd(1, 2); holes.push({ id: 'h1', nm: 'ทางเดิน', A: L * p, P: [[0, -W + p], [L, -W + p], [L, -W], [0, -W]], lab: `ทางเดินกว้าง ${p} ม.` }); } }
    else { const h = rnd(8, 12), a = rnd(10, 14), b = a + 2 * rnd(2, 4); OUT = [[0, 0], [b, 0], [b - (b - a) / 2, -h], [(b - a) / 2, -h]]; BIG = (a + b) * h / 2; gnm = `สวนรูปคางหมู ด้านคู่ขนาน ${a} และ ${b} ม. สูง ${h} ม.`;
      const d1 = 2 * rnd(2, Math.floor((h - 2) / 2)), d2 = 2 * rnd(2, 3), cx = b * .7, cy = -h / 2; holes.push({ id: 'h0', nm: 'บ่อน้ำ', A: d1 * d2 / 2, P: [[cx, cy - d1 / 2], [cx + d2 / 2, cy], [cx, cy + d1 / 2], [cx - d2 / 2, cy]], lab: `ทแยง ${d1} และ ${d2} ม.` }); }
    const HA = holes.reduce((x, y) => x + y.A, 0), GR = BIG - HA, all = k6tFit([...OUT, ...holes.flatMap(hh => hh.P)], 56, 90, 320, 204), Q = all.slice(0, OUT.length); let k = OUT.length; holes.forEach(hh => { hh.Q = all.slice(k, k + 4); k += 4; });
    const S = lv < 2 ? [k6tOI(BIG, [BIG - HA, 2 * (OUT.L + OUT.W), BIG + HA]), k6tOI(GR, [BIG - holes[0].A !== GR ? BIG - holes[0].A : GR + 4, BIG, GR + 10])] : [k6tOI(GR, [BIG, BIG + HA, GR + 6]), k6tOI(GR * q, [GR + q, BIG * q <= 10000 ? BIG * q : GR * q + q, GR * q - q])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `ปูหญ้า ${GR} ตร.ม.` : !st.ready ? `${gnm} — แตะทุกส่วนที่ไม่ต้องปูหญ้า` : lv < 2 ? (st.step === 0 ? 'สวนทั้งหมดมีพื้นที่กี่ตารางเมตร' : 'ปูหญ้าได้กี่ตารางเมตร (ไม่ปูส่วนที่แตะ)') : (st.step === 0 ? 'ปูหญ้าได้กี่ตารางเมตร' : `ค่าหญ้า ตร.ม. ละ ${q} บาท ต้องจ่ายกี่บาท`),
      hint: st => !st.ready ? 'บ่อน้ำและทางเดินไม่ต้องปูหญ้า' : lv < 2 ? (st.step === 0 ? `${OUT.L} × ${OUT.W}` : `${BIG} − ${holes.map(hh => hh.A).join(' − ')}`) : (st.step === 0 ? `${BIG} − ${HA}` : `${GR} × ${q}`),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        s += k6tDot('g', [Q[0][0] + (Q[1][0] - Q[0][0]) * .22, Q[0][1] - 18], 10) + k6kRegion('g', Q, st.t === 'g' ? '#FDEFF3' : '#BDEBC9', st.t === 'g' ? '#E5487A' : '#2E8B57');
        holes.forEach(hh => { const on = st.on.includes(hh.id); s += `<g class="${on && J && st.on.slice(-1)[0] === hh.id ? 'k5-pop' : ''}">${k6kRegion(hh.id, hh.Q, on ? '#fff' : hh.nm === 'บ่อน้ำ' ? '#9CD3F5' : '#E8D3B0', on ? '#E5487A' : '#7890AC', on ? ' stroke-dasharray="6 4"' : '')}</g>`; if (hh.nm === 'บ่อน้ำ') s += k6tSeg(hh.Q[0], hh.Q[2], '#3D7CC9', 1.5, ' stroke-dasharray="4 3" pointer-events="none"') + k6tSeg(hh.Q[1], hh.Q[3], '#3D7CC9', 1.5, ' stroke-dasharray="4 3" pointer-events="none"'); });
        if (lv < 2) s += k6kSL(Q, 0, `${OUT.L} ม.`, { th: 1, s: 13 }) + k6kSL(Q, 3, `${OUT.W} ม.`, { th: 1, s: 13 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 90, 'ส่วนที่ไม่ปูหญ้า', 14, '#5B3FB8');
        holes.forEach((hh, i) => { s += k5Line(497, 124 + i * 50, (st.on.includes(hh.id) || st.ready ? '✓ ' : '') + hh.nm, 14, st.on.includes(hh.id) || st.ready ? '#E5487A' : '#B8C6D6') + k5Line(497, 146 + i * 50, hh.lab, 12, '#2B2550'); });
        if (st.done) s += k5Line(497, 280, `หญ้า ${GR} ตร.ม.`, 15, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 'g') return { bad: 'ส่วนสีเขียวต้องปูหญ้า — แตะส่วนที่ไม่ต้องปู (บ่อน้ำ ทางเดิน)' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === holes.length) st.ready = true; },
      key: st => holes.find(hh => !st.on.includes(hh.id)).id, solve(st) { st.on = holes.map(hh => hh.id); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${BIG} − ${HA} = ${GR} ตร.ม.${lv === 2 ? ` × ${q} = ${fmt(GR * q)} บาท` : ''}` }; }
});
k6Wrap(K6K_KINDS);
k6tAttach([[821, 'c6kIs', 'ตลาดรูปหลายเหลี่ยม'], [822, 'c6kMeas', 'วัดมุมทีละมุม'], [823, 'c6kFan', 'ลากเส้นทแยงมุมแบ่งสามเหลี่ยม'], [824, 'c6kPer', 'คลี่เส้นรอบรูป'], [825, 'c6kTrap', 'คางหมูหมุนต่อ'], [826, 'c6kKite', 'ว่าวลม'],
  [827, 'c6kOrtho', 'ทแยงมุมตั้งฉาก'], [828, 'c6kSplit', 'แบ่งเป็นสามเหลี่ยม 2 รูป'], [829, 'c6kComp', 'เส้นแบ่งรูปประกอบ'], [830, 'c6kRound', 'ล้อมรั้วหลายชั้น'], [831, 'c6kForm', 'เลือกสูตรพื้นที่'], [832, 'c6kGrass', 'ปูหญ้าเว้นบ่อน้ำ']], LESSONS_P6C7);
