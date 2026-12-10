/* =========================================================
   v417 (ผู้ใช้ขอ: ทำเกมเสริม ป.4 ที่เหลือ) แบบฝึกหัดเสริม ป.4 บทที่ 8 มุม (ด่าน 1461–1468) · Q.addPlay · คำนำหน้า q4a · ชนิดเกม c4a*
   1461 c4aGrid    แผนที่ทะเลทราย: แตะจุดตามตำแหน่ง (คอลัมน์, แถว) → จุดนี้อยู่ตำแหน่งใด
   1462 c4aLine    แตะรูปที่เป็นเส้นตรง / รังสี / ส่วนของเส้นตรง → ชื่อเรียก
   1463 c4aPart    แตะจุดยอดมุม แล้วแตะแขนทั้งสอง → ชื่อมุม (จุดยอดอยู่ตรงกลาง)
   1464 c4aRight   ใช้มุมฉากของการ์ดเทียบ: แตะทุกมุมฉาก / มุมตรง / มุมที่ใหญ่กว่ามุมฉาก
   1465 c4aSort    คัดมุมทีละมุม: แหลม ฉาก ป้าน ตรง กลับ
   1466 c4aMeasure ไม้โพรแทรกเตอร์: แตะตัวเลขของวงที่ฐานอยู่ที่ 0 (หลอกวงนอก/วงใน) → ขนาดมุม
   1467 c4aReflex  อ่านมุมเล็กด้วยโพรแทรกเตอร์ → มุมกลับ = 360° − มุมเล็ก
   1468 c4aBuild   หมุนแขนมุม +10° +5° +1° ให้ได้ขนาดพอดี (มุมกลับ: สร้าง 360° − มุมกลับ) → ชนิดมุม
   ไฟล์นี้อยู่หลัง p4qe.js
   ========================================================= */
const q4aP = (c, r, d) => [c[0] + r * Math.cos(d * Math.PI / 180), c[1] - r * Math.sin(d * Math.PI / 180)];
const q4aN = x => Math.round(x * 10) / 10;
const q4aRay = (V, d, L, col = '#2B2550', w = 4) => { const E = q4aP(V, L, d), a = q4aP(E, 12, d + 150), b = q4aP(E, 12, d - 150); return `<path d="M${q4aN(V[0])} ${q4aN(V[1])} L${q4aN(E[0])} ${q4aN(E[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${q4aN(a[0])} ${q4aN(a[1])} L${q4aN(E[0])} ${q4aN(E[1])} L${q4aN(b[0])} ${q4aN(b[1])}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`; };
const q4aArc = (V, d1, d2, r, col = '#E5487A', fill = 'none') => { const a = q4aP(V, r, d1), b = q4aP(V, r, d2), big = ((d2 - d1) % 360 + 360) % 360 > 180 ? 1 : 0; return `<path d="${fill !== 'none' ? `M${q4aN(V[0])} ${q4aN(V[1])} L` : 'M'}${q4aN(a[0])} ${q4aN(a[1])} A${r} ${r} 0 ${big} 0 ${q4aN(b[0])} ${q4aN(b[1])}${fill !== 'none' ? 'Z' : ''}" fill="${fill}" fill-opacity=".35" stroke="${col}" stroke-width="3"/>`; };
/* มุม: จุดยอด V แขนทิศ d1 กับ d1 + a (ทวนเข็ม) */
const q4aAng = (V, d1, a, L = 110, o = {}) => q4aRay(V, d1, L, o.col) + q4aRay(V, d1 + a, L, o.col) + (o.arc === false ? '' : q4aArc(V, d1, d1 + a, o.r || 26, o.ac || '#E5487A', o.fill || 'none')) + `<circle cx="${V[0]}" cy="${V[1]}" r="4.5" fill="#2B2550"/>`;
/* ไม้โพรแทรกเตอร์ (วงนอกนับทวนเข็มจากทิศ rot · วงในนับกลับ) */
const q4aProt = (c, R, rot = 0) => { let s = `<path d="M${q4aN(q4aP(c, R, rot)[0])} ${q4aN(q4aP(c, R, rot)[1])} A${R} ${R} 0 0 0 ${q4aN(q4aP(c, R, rot + 180)[0])} ${q4aN(q4aP(c, R, rot + 180)[1])}Z" fill="#FFECAA" fill-opacity=".6" stroke="#C29A3A" stroke-width="2"/>`;
  for (let k = 0; k <= 180; k += 5) { const L = k % 10 ? 6 : 12, a = q4aP(c, R, rot + k), b = q4aP(c, R - L, rot + k); s += `<path d="M${q4aN(a[0])} ${q4aN(a[1])} L${q4aN(b[0])} ${q4aN(b[1])}" stroke="#6B5320" stroke-width="${k % 10 ? 1 : 1.6}"/>`;
    if (k % 30 === 0) { const t = q4aP(c, R - 24, rot + k), u = q4aP(c, R - 44, rot + k); s += ad1T(q4aN(t[0]), q4aN(t[1]) + 5, k, { s: 12, c: '#1E5FA8' }) + ad1T(q4aN(u[0]), q4aN(u[1]) + 4, 180 - k, { s: 10, c: '#C2410C' }); } }
  return s + `<circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#C29A3A"/>`; };
const q4aKind = a => a < 90 ? 'มุมแหลม' : a === 90 ? 'มุมฉาก' : a < 180 ? 'มุมป้าน' : a === 180 ? 'มุมตรง' : 'มุมกลับ';
const q4aO = (ans, wr) => ({ ans, opts: shuffle([ans, ...[...new Set(wr)].filter(w => w && w !== ans)].slice(0, 3)), wide: true });
const Q4A_L = ['A', 'B', 'C', 'D', 'E', 'F', 'K', 'M', 'N', 'P', 'Q', 'R', 'S', 'T'];

Object.assign(AD1_GEN, Object.fromEntries(['c4aGrid', 'c4aLine', 'c4aPart', 'c4aRight', 'c4aSort', 'c4aMeasure', 'c4aReflex', 'c4aBuild'].map(k => [k, i => [i, 0, i % 3]])));

Object.assign(AD1_GAMES, {
  /* 1461 จุดบนตาราง */
  c4aGrid(_i, _b, _m, r) { const lv = r.lv || 0, C = ['A', 'B', 'C', 'D', 'E', 'F', 'G'], NC = 7, NR = 5, T = []; while (T.length < (lv === 2 ? 3 : 2)) { const p = [rnd(0, NC - 1), rnd(0, NR - 1)]; if (!T.some(q => q[0] === p[0] && q[1] === p[1])) T.push(p); }
    const tag = ([c, rr]) => `(${C[c]}, ${rr + 1})`, PN = ['บ่อน้ำ', 'ต้นอินทผลัม', 'กระโจม']; let Q; do { Q = [rnd(0, NC - 1), rnd(0, NR - 1)]; } while (T.some(([c, rr]) => rr === Q[1] && Math.abs(c - Q[0]) <= 1)); /* v436: P ไม่ทับหมุดและป้ายชื่อหมุด */ const X = c => 90 + c * 70, Y = rr => 270 - rr * 52;
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `ปักหมุด${PN[st.k]}ที่ตำแหน่ง ${tag(T[st.k])} — แตะจุดบนตาราง (คอลัมน์ ก่อน แล้วแถว)` : st.done ? `จุด P อยู่ที่ ${tag(Q)}` : 'จุด P (สีม่วง) อยู่ที่ตำแหน่งใด',
      hint: st => !st.ready ? `ไล่ไปทางขวาถึงคอลัมน์ ${C[T[st.k][0]]} แล้วขึ้นไปถึงแถว ${T[st.k][1] + 1}` : 'บอกตัวอักษรของคอลัมน์ก่อน แล้วบอกเลขแถว',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>`;
        for (let c = 0; c < NC; c++) s += `<path d="M${X(c)} ${Y(0)} V${Y(NR - 1)}" stroke="#E0C690" stroke-width="2"/>` + ad1T(X(c), 304, C[c], { s: 17, c: '#6B3E12' });
        for (let rr = 0; rr < NR; rr++) s += `<path d="M${X(0)} ${Y(rr)} H${X(NC - 1)}" stroke="#E0C690" stroke-width="2"/>` + ad1T(56, Y(rr) + 6, rr + 1, { s: 17, c: '#6B3E12' });
        for (let c = 0; c < NC; c++) for (let rr = 0; rr < NR; rr++) s += `<g${st.ready ? '' : ` data-t="g${c}_${rr}" class="ad1-tap"`}><circle cx="${X(c)}" cy="${Y(rr)}" r="16" fill="#FFFFFF00"/><circle cx="${X(c)}" cy="${Y(rr)}" r="5" fill="#C9B07A"/></g>`;
        T.slice(0, st.k).forEach(([c, rr], i) => { s += `<circle pointer-events="none" cx=""${X(c)}" cy="${Y(rr)}" r="13" fill="${Q4_COL[i]}" stroke="#2B2550" stroke-width="2"/>` + ad1T(X(c), Y(rr) - 20, PN[i], { s: 12, c: '#2B2550', th: 1 }); });
        if (st.ready) s += `<circle cx="${X(Q[0])}" cy="${Y(Q[1])}" r="12" fill="#7C5CE0" stroke="#fff" stroke-width="2"/>` + ad1T(X(Q[0]) + 18, Y(Q[1]) - 12, 'P', { s: 18, c: '#7C5CE0' });
        return s; },
      tap(id, st) { if (st.ready) return; const [c, rr] = id.slice(1).split('_').map(Number), [tc, tr] = T[st.k]; if (c !== tc || rr !== tr) return { bad: `จุดที่แตะอยู่ที่ (${C[c]}, ${rr + 1}) — ต้องการ ${tag(T[st.k])}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === T.length) st.ready = true; },
      key: st => `g${T[st.k][0]}_${T[st.k][1]}`, solve(st) { st.k = T.length; st.ready = true; },
      steps: [q4aO(tag(Q), [`(${Q[1] + 1}, ${C[Q[0]]})`, `(${C[Math.min(NC - 1, Q[0] + 1)]}, ${Q[1] + 1})`, `(${C[Q[0]]}, ${Q[1] + 2 > NR ? Q[1] : Q[1] + 2})`])],
      dots: () => [], doneMsg: () => `ถูกต้อง! จุด P อยู่ที่ ${tag(Q)}` }; },

  /* 1462 เส้นตรง รังสี ส่วนของเส้นตรง */
  c4aLine(_i, _b, _m, r) { const lv = r.lv || 0, want = ['ray', 'seg', 'line'][lv], NM = { line: 'เส้นตรง', ray: 'รังสี', seg: 'ส่วนของเส้นตรง' }; let K; do { K = range(1, 6).map(() => pick(['line', 'ray', 'seg'])); } while (K.filter(k => k === want).length < 2 || K.filter(k => k !== want).length < 2);
    const LT = shuffle(Q4A_L.slice()).slice(0, 12), T = K.map((k, i) => k === want ? i : -1).filter(i => i >= 0);
    const fig = (k, x, y, ang, a, b) => { const A = q4aP([x, y], 52, ang + 180), B = q4aP([x, y], 52, ang); let s = `<path d="M${q4aN(A[0])} ${q4aN(A[1])} L${q4aN(B[0])} ${q4aN(B[1])}" stroke="#2B2550" stroke-width="4"/>`;
      if (k !== 'seg') s += q4aRay(A, ang, 104 + 8).replace(/^<path[^>]*\/>/, ''); if (k === 'line') s += q4aRay(B, ang + 180, 104 + 8).replace(/^<path[^>]*\/>/, '');
      return s + `<circle cx="${q4aN(A[0])}" cy="${q4aN(A[1])}" r="5" fill="#C2185B"/><circle cx="${q4aN(B[0])}" cy="${q4aN(B[1])}" r="5" fill="#C2185B"/>` + ad1T(A[0], A[1] + 24, a, { s: 15, c: '#C2185B' }) + ad1T(B[0], B[1] + 24, b, { s: 15, c: '#C2185B' }); };
    const AN = K.map(() => pick([0, 15, -15, 30])), q = T[0];
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะ${NM[want]}ทุกรูป (${st.on.length}/${T.length})` : st.done ? `${NM[want]} ${LT[q * 2]}${LT[q * 2 + 1]}` : `รูปที่มีขอบสีเขียวเรียกว่าอะไร`,
      hint: () => 'เส้นตรง: ลูกศรสองข้าง · รังสี: ลูกศรข้างเดียว · ส่วนของเส้นตรง: มีจุดปลายสองข้าง ไม่มีลูกศร',
      draw(st) { let s = q4Bg({ cactus: false }); K.forEach((k, j) => { const x = 20 + (j % 3) * 190, y = 18 + Math.floor(j / 3) * 154, on = st.on.includes(j) || (st.ready && j === q);
          s += j3Card(st.ready ? '' : 'c' + j, x, y, 176, 140, on, fig(k, x + 88, y + 62, AN[j], LT[j * 2], LT[j * 2 + 1])); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (K[j] !== want) return { bad: `รูปนี้เป็น${NM[K[j]]}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === T.length) st.ready = true; },
      key: st => 'c' + T.find(j => !st.on.includes(j)), solve(st) { st.on = T.slice(); st.ready = true; },
      steps: [q4aO(NM[want], Object.values(NM))], dots: () => [], doneMsg: () => `ถูกต้อง! ${NM[want]} ${want === 'line' ? 'มีลูกศรสองข้าง' : want === 'ray' ? 'มีจุดเริ่มต้น ลูกศรข้างเดียว' : 'มีจุดปลายสองข้าง'}` }; },

  /* 1463 ส่วนประกอบของมุม */
  c4aPart(_i, _b, _m, r) { const lv = r.lv || 0, L3 = shuffle(Q4A_L.slice()).slice(0, 3), [A, B, C] = L3, V = [lv === 2 ? 380 : 220, 230], d1 = pick([0, 10, 20, 180, 170]), a = rnd(4, 15) * 10 * (d1 >= 170 ? -1 : 1);
    const E1 = q4aP(V, 150, d1), E2 = q4aP(V, 150, d1 + a), S = [['v', 'จุดยอดมุม'], ['a1', `แขนของมุม ${B}${A}`], ['a2', `แขนของมุม ${B}${C}`]];
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `แตะ${S[st.k][1]}` : st.done ? `∠${A}${B}${C} หรือ ∠${C}${B}${A}` : 'มุมนี้เขียนชื่อได้อย่างไร',
      hint: st => !st.ready ? (st.k === 0 ? 'จุดยอดมุมคือจุดที่แขนสองเส้นมาพบกัน' : 'แขนของมุมคือรังสีที่ออกจากจุดยอดมุม') : `จุดยอดมุม ${B} ต้องอยู่ตรงกลางชื่อ`,
      draw(st) { let s = q4Bg({ cactus: false }), hit = (id, p1, p2) => `<path data-t="${id}" class="ad1-tap" d="M${q4aN(p1[0])} ${q4aN(p1[1])} L${q4aN(p2[0])} ${q4aN(p2[1])}" stroke="#FFFFFF01" stroke-width="30" stroke-linecap="round"/>`;
        s += q4aRay(V, d1, 160, st.k > 1 ? '#1E9C70' : '#2B2550', 5) + q4aRay(V, d1 + a, 160, st.k > 2 ? '#1E9C70' : '#2B2550', 5) + q4aArc(V, Math.min(d1, d1 + a), Math.max(d1, d1 + a), 34);
        [[A, E1], [C, E2]].forEach(([n, P]) => { s += `<circle cx="${q4aN(P[0])}" cy="${q4aN(P[1])}" r="6" fill="#C2185B"/>` + ad1T(P[0], P[1] - 14, n, { s: 22, c: '#C2185B' }); });
        s += `<circle cx="${V[0]}" cy="${V[1]}" r="${st.k > 0 ? 11 : 7}" fill="${st.k > 0 ? '#1E9C70' : '#2B2550'}"/>` + ad1T(V[0], V[1] + 34, B, { s: 22, c: '#2B2550' });
        if (!st.ready) s += hit('a1', q4aP(V, 40, d1), q4aP(V, 160, d1)) + hit('a2', q4aP(V, 40, d1 + a), q4aP(V, 160, d1 + a)) + `<circle data-t="v" class="ad1-tap" cx="${V[0]}" cy="${V[1]}" r="22" fill="#FFFFFF01"/>`;
        S.slice(0, st.k).forEach(([_, t], i) => { s += qzTag(lv === 2 ? 130 : 470, 60 + i * 40, t, { s: 14, ...QZ_GRN, w: 200, th: 1 }); }); return s; },
      tap(id, st) { if (st.ready) return; if (id !== S[st.k][0]) return { bad: st.k === 0 ? 'นี่คือแขนของมุม — จุดยอดมุมคือจุดที่แขนมาพบกัน' : `ตอนนี้แตะ${S[st.k][1]}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === 3) st.ready = true; },
      key: st => S[st.k][0], solve(st) { st.k = 3; st.ready = true; },
      steps: [q4aO(`∠${A}${B}${C}`, [`∠${B}${A}${C}`, `∠${A}${C}${B}`, `∠${B}${C}${A}`])], dots: () => [], doneMsg: () => `ถูกต้อง! ชื่อมุมต้องมีจุดยอด ${B} อยู่ตรงกลาง: ∠${A}${B}${C}` }; },

  /* 1464 มุมฉาก มุมตรง */
  c4aRight(_i, _b, _m, r) { const lv = r.lv || 0, test = [a => a === 90, a => a === 180, a => a > 90 && a < 180][lv], NM = ['มุมฉาก', 'มุมตรง', 'มุมที่ใหญ่กว่ามุมฉากแต่เล็กกว่ามุมตรง'][lv]; let A;
    do { A = range(1, 6).map(() => pick([30, 45, 60, 80, 90, 90, 100, 120, 135, 150, 180, 180])); } while (A.filter(test).length < 2 || A.filter(a => !test(a)).length < 2);
    const D = A.map(() => rnd(0, 3) * 15), T = A.map((a, i) => test(a) ? i : -1).filter(i => i >= 0);
    return { ready: false, init(st) { st.on = []; },
      ask: st => !st.ready ? `แตะ${NM}ทุกรูป (${st.on.length}/${T.length}) — เทียบกับมุมของการ์ดสีส้ม` : st.done ? (lv === 0 ? 'มุมฉากมีขนาด 90°' : lv === 1 ? 'มุมตรงมีขนาด 180°' : 'เรียกว่ามุมป้าน') : lv === 2 ? 'มุมแบบนี้เรียกว่าอะไร' : `${NM}มีขนาดกี่องศา`,
      hint: () => lv === 0 ? 'มุมฉากเข้าพอดีกับมุมการ์ด' : lv === 1 ? 'มุมตรงแขนทั้งสองเป็นเส้นตรงเดียวกัน' : 'ใหญ่กว่ามุมการ์ด แต่ยังไม่เป็นเส้นตรง',
      draw(st) { let s = q4Bg({ cactus: false }); A.forEach((a, j) => { const x = 20 + (j % 3) * 190, y = 18 + Math.floor(j / 3) * 154, on = st.on.includes(j) || (st.ready && T.includes(j)), d1 = D[j] % 90 && a > 150 ? 0 : D[j], P = [[0, 0], q4aP([0, 0], 66, d1), q4aP([0, 0], 66, d1 + a)], cx = (Math.min(...P.map(p => p[0])) + Math.max(...P.map(p => p[0]))) / 2, cy = (Math.min(...P.map(p => p[1])) + Math.max(...P.map(p => p[1]))) / 2, V = [x + 88 - cx, y + 74 - cy];
          s += j3Card(st.ready ? '' : 'c' + j, x, y, 176, 140, on, (on && a === 90 ? `<rect x="${V[0]}" y="${V[1] - 22}" width="22" height="22" fill="#FFC24C" fill-opacity=".6" transform="rotate(${-D[j]} ${V[0]} ${V[1]})"/>` : '') + q4aAng(V, d1, a, 66, { r: 20 })); });
        return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1); if (st.on.includes(j)) return; if (!test(A[j])) return { bad: `มุมนี้${A[j] < 90 ? 'เล็กกว่ามุมฉาก' : A[j] === 90 ? 'เป็นมุมฉากพอดี' : A[j] === 180 ? 'เป็นมุมตรง' : 'ใหญ่กว่ามุมฉาก'}` }; st.on.push(j); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === T.length) st.ready = true; },
      key: st => 'c' + T.find(j => !st.on.includes(j)), solve(st) { st.on = T.slice(); st.ready = true; },
      steps: [lv === 2 ? q4aO('มุมป้าน', ['มุมแหลม', 'มุมกลับ', 'มุมตรง']) : { ans: lv === 0 ? '90°' : '180°', opts: ['45°', '90°', '180°', '360°'] }], dots: () => [], doneMsg: () => `ถูกต้อง! ${lv === 0 ? 'มุมฉาก = 90°' : lv === 1 ? 'มุมตรง = 180°' : 'มากกว่า 90° แต่น้อยกว่า 180° คือมุมป้าน'}` }; },

  /* 1465 คัดมุม */
  c4aSort(_i, _b, _m, r) { const lv = r.lv || 0, A = shuffle([rnd(2, 8) * 10, 90, rnd(10, 17) * 10, 180, rnd(20, 34) * 10]).slice(0, lv === 0 ? 4 : 5), K = ['มุมแหลม', 'มุมฉาก', 'มุมป้าน', 'มุมตรง', 'มุมกลับ'], D0 = A.map(() => rnd(0, 2) * 20);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `มุมที่ ${st.k + 1}/${A.length} เป็นมุมชนิดใด — แตะป้าย` : st.done ? 'มุมกลับใหญ่กว่า 180° แต่น้อยกว่า 360°' : 'มุมกลับมีขนาดอยู่ระหว่างเท่าใด',
      hint: st => !st.ready ? 'เทียบกับมุมฉาก (90°) และมุมตรง (180°)' : 'มุมกลับใหญ่กว่ามุมตรง',
      draw(st) { let s = q4Bg({ cactus: false }); const a = A[Math.min(st.k, A.length - 1)], V = [300, 170];
        if (!st.ready) s += q4aAng(V, D0[st.k], a, 120, { r: 34, fill: '#F49AC1' }) + ad1T(300, 40, `มุมที่ ${st.k + 1}`, { s: 18, c: '#6B3E12', th: 1 });
        else s += ad1T(300, 150, 'คัดครบแล้ว!', { s: 30, c: '#1E9C70', th: 1 });
        if (!st.ready) K.forEach((k, j) => { s += bvlBtn('k' + j, 14 + j * 116, 282, 108, 44, k, ['#2F7BC0', '#1E9C70', '#E5A92E', '#7C5CE0', '#C2185B'][j], 16); });
        A.slice(0, st.k).forEach((x, i) => { s += qzTag(54 + i * 0, 70 + i * 34, `${i + 1}. ${q4aKind(x)}`, { s: 13, ...QZ_GRN, w: 100, th: 1 }); }); return s; },
      tap(id, st) { if (st.ready) return; const j = +id.slice(1), a = A[st.k]; if (K[j] !== q4aKind(a)) return { bad: `มุมนี้ไม่ใช่${K[j]} — ${a < 90 ? 'เล็กกว่ามุมฉาก' : a === 90 ? 'พอดีมุมฉาก' : a < 180 ? 'ใหญ่กว่ามุมฉากแต่ยังไม่ถึงมุมตรง' : a === 180 ? 'แขนเป็นเส้นตรง' : 'ใหญ่กว่ามุมตรง'}` }; st.k++; sfx.pop && sfx.pop(st.k + 3); if (st.k === A.length) st.ready = true; },
      key: st => 'k' + K.indexOf(q4aKind(A[st.k])), solve(st) { st.k = A.length; st.ready = true; },
      steps: [q4aO('มากกว่า 180° แต่น้อยกว่า 360°', ['มากกว่า 90° แต่น้อยกว่า 180°', 'มากกว่า 0° แต่น้อยกว่า 90°'])], dots: () => [], doneMsg: () => `ถูกต้อง! ${A.map(q4aKind).join(' · ')}` }; },

  /* 1466 วัดขนาดมุม */
  c4aMeasure(_i, _b, _m, r) { const lv = r.lv || 0, a = lv === 0 ? rnd(3, 8) * 10 : lv === 1 ? rnd(19, 34) * 5 : rnd(4, 16) * 10, left = lv === 2, V = [300, 282], R = 180, base = left ? 180 : 0, arm = left ? 180 - a : a, inner = left, ch = shuffle([a, 180 - a]), L3 = shuffle(Q4A_L.slice()).slice(0, 3);
    return { ready: false, init(st) { st.p = null; },
      ask: st => !st.ready ? `วัด ∠${L3.join('')} — แขน ${L3[1]}${L3[0]} ทับเลข 0 ของวง${inner ? 'ใน (สีส้ม)' : 'นอก (สีน้ำเงิน)'} แตะตัวเลขที่แขนอีกข้างชี้` : st.done ? `∠${L3.join('')} = ${a}°` : `∠${L3.join('')} มีขนาดกี่องศา`,
      hint: st => !st.ready ? `เริ่มนับจาก 0 ของวงเดียวกับแขนฐาน (วง${inner ? 'ใน' : 'นอก'})` : `มุม${a < 90 ? 'แหลม เล็กกว่า 90°' : a > 90 ? 'ป้าน ใหญ่กว่า 90°' : 'ฉาก'}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>` + q4aProt(V, R, 0) + q4aRay(V, base, R + 40, '#2B2550', 4) + q4aRay(V, arm, R + 40, '#C2185B', 4);
        const E0 = q4aP(V, R + 22, base), E1 = q4aP(V, R + 62, arm); s += ad1T(E0[0], E0[1] - 8, L3[0], { s: 20 }) + ad1T(E1[0], E1[1] + 7, L3[2], { s: 20, c: '#C2185B' }) + ad1T(V[0], V[1] + 30, L3[1], { s: 20 });
        const P = q4aP(V, R + 30, arm), ta = arm * Math.PI / 180; ch.forEach((v, j) => { const sg = j ? 1 : -1, x = P[0] + sg * 40 * Math.sin(ta), y = Math.max(30, P[1] + sg * 40 * Math.cos(ta)); /* v436: ป้ายตัวเลขอยู่นอกวง ไม่ทับสเกล 60/140 */ s += `<g${st.ready ? '' : ` data-t="n${v}" class="ad1-tap"`}><rect x="${x - 30}" y="${y - 20}" width="60" height="36" rx="10" fill="${v === a ? (st.ready ? '#D9F2E7' : '#FFFDF6') : '#FFFDF6'}" stroke="${(v === a) === !inner ? '#1E5FA8' : '#C2410C'}" stroke-width="2.5"/>${ad1T(x, y + 6, v, { s: 18, c: (v === a) === !inner ? '#1E5FA8' : '#C2410C' })}</g>`; });
        return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== a) return { bad: `${v} อ่านจากวง${inner ? 'นอก' : 'ใน'} แต่แขนฐานอยู่ที่ 0 ของวง${inner ? 'ใน' : 'นอก'}` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'n' + a, solve(st) { st.ready = true; },
      steps: [{ ans: `${a}°`, opts: [...new Set([a, 180 - a, a + 10, Math.abs(a - 10)])].slice(0, 4).sort((x, y) => x - y).map(v => `${v}°`) }], dots: () => [], doneMsg: () => `ถูกต้อง! ∠${L3.join('')} = ${a}° (${q4aKind(a)})` }; },

  /* 1467 มุมกลับ */
  c4aReflex(_i, _b, _m, r) { const lv = r.lv || 0, a = lv === 0 ? rnd(3, 8) * 10 : lv === 1 ? rnd(10, 17) * 10 : rnd(9, 34) * 5, V = [300, 220], R = 170, ch = shuffle([a, 180 - a]);
    return { ready: false, init(st) { },
      ask: st => !st.ready ? 'วัดมุมเล็ก (สีชมพู) ก่อน — แตะตัวเลขที่อ่านจากวงที่แขนฐานอยู่ที่ 0' : st.done ? `มุมกลับ = 360° − ${a}° = ${360 - a}°` : 'มุมกลับ (สีม่วง) มีขนาดกี่องศา',
      hint: st => !st.ready ? 'แขนฐานทับ 0 ของวงนอก (สีน้ำเงิน)' : `มุมรอบจุด = 360° → 360 − ${a}`,
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>` + (st.ready ? q4aArc(V, a, 360, 46, '#7C5CE0', '#C9B4F2') : '') + q4aProt(V, R, 0) + q4aRay(V, 0, R + 30) + q4aRay(V, a, R + 30, '#C2185B') + q4aArc(V, 0, a, 30, '#E5487A', '#F49AC1');
        const P = q4aP(V, R + 34, a), ta = a * Math.PI / 180; ch.forEach((v, j) => { const sg = j ? 1 : -1, x = P[0] + sg * 34 * Math.sin(ta), y = Math.max(30, P[1] + sg * 34 * Math.cos(ta)); /* v436: ป้ายตัวเลขอยู่นอกวงโพรแทรกเตอร์ ไม่ทับสเกล */ s += `<g${st.ready ? '' : ` data-t="n${v}" class="ad1-tap"`}><rect x="${x - 30}" y="${y - 20}" width="60" height="36" rx="10" fill="#FFFDF6" stroke="${v === a ? '#1E5FA8' : '#C2410C'}" stroke-width="2.5"/>${ad1T(x, y + 6, v, { s: 18, c: v === a ? '#1E5FA8' : '#C2410C' })}</g>`; });
        if (st.ready) s += qzTag(470, 300, `มุมเล็ก ${a}°`, { s: 16, ...QZ_RED, w: 130 }); return s; },
      tap(id, st) { if (st.ready) return; const v = +id.slice(1); if (v !== a) return { bad: `${v} อ่านจากวงใน แต่แขนฐานอยู่ที่ 0 ของวงนอก` }; st.ready = true; sfx.pop && sfx.pop(5); },
      key: () => 'n' + a, solve(st) { st.ready = true; },
      steps: [{ ans: `${360 - a}°`, opts: [...new Set([360 - a, 180 - a, 180 + a, 360 - a + 10])].sort((x, y) => x - y).map(v => `${v}°`) }], dots: () => [], doneMsg: () => `ถูกต้อง! 360° − ${a}° = ${360 - a}°` }; },

  /* 1468 สร้างมุม */
  c4aBuild(_i, _b, _m, r) { const lv = r.lv || 0, T = lv === 0 ? rnd(3, 8) * 10 + pick([0, 5]) : lv === 1 ? rnd(95, 170) : rnd(190, 340), tgt = T > 180 ? 360 - T : T, V = [300, 250], R = 190, CH = [10, 5, 1];
    return { ready: false, init(st) { st.a = 0; st.J = []; },
      ask: st => !st.ready ? (T > 180 ? `สร้างมุมกลับ ${T}° — สร้างมุมเล็ก 360° − ${T}° = ${tgt}° ก่อน (ตอนนี้ ${st.a}°)` : `สร้างมุม ${T}° — หมุนแขนจาก 0 ของวงนอกไปทวนเข็ม (ตอนนี้ ${st.a}°)`) : st.done ? `${T}° เป็น${q4aKind(T)}` : `มุม ${T}° เป็นมุมชนิดใด`,
      hint: st => !st.ready ? `เหลืออีก ${tgt - st.a}° — กด +10° ก่อน แล้วค่อย +5° +1°` : 'เทียบกับ 90° และ 180°',
      draw(st) { let s = `<rect width="600" height="340" fill="#FFF8EA"/>` + q4aProt(V, R, 0) + q4aRay(V, 0, R + 30) + q4aRay(V, st.a, R + 30, '#C2185B') + (st.a ? q4aArc(V, 0, st.a, 30, '#E5487A', '#F49AC1') : '');
        if (st.ready && T > 180) s += q4aArc(V, st.a, 360, 44, '#7C5CE0', '#C9B4F2');
        s += qzTag(90, 30, `${st.a}°`, { s: 22, ...QZ_BLU, w: 100 });
        if (!st.ready) { CH.forEach((c, j) => { s += bvlBtn('j' + c, 400 + j * 66, 290, 60, 40, `+${c}°`, ['#2F7BC0', '#1E9C70', '#E5A92E'][j], 16); }); s += bvlBtn('u', 330, 290, 62, 40, 'ถอย', '#8C84A8', 15); }
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'u') { const j = st.J.pop(); if (j) st.a -= j; return; } const c = +id.slice(1); if (st.a + c > tgt) return { bad: `หมุนอีก ${c}° จะเกิน ${tgt}° — ใช้ปุ่มที่เล็กลง` }; st.a += c; st.J.push(c); sfx.pop && sfx.pop(st.J.length % 8 + 1); if (st.a === tgt) st.ready = true; },
      key: st => 'j' + CH.find(c => tgt - st.a >= c), solve(st) { st.a = tgt; st.ready = true; },
      steps: [q4aO(q4aKind(T), ['มุมแหลม', 'มุมป้าน', 'มุมกลับ', 'มุมตรง'])], dots: () => [], doneMsg: () => `ถูกต้อง! ${T > 180 ? `สร้างมุม ${tgt}° แล้วมุมกลับด้านนอกคือ ${T}°` : `สร้างมุม ${T}° ได้แล้ว`}` }; }
});

/* ด่าน 1461–1468 */
[[1461, 'c4aGrid', 'แผนที่ทะเลทราย'], [1462, 'c4aLine', 'เส้นตรง รังสี'], [1463, 'c4aPart', 'ส่วนประกอบของมุม'], [1464, 'c4aRight', 'เทียบมุมฉาก'], [1465, 'c4aSort', 'คัดมุม'], [1466, 'c4aMeasure', 'อ่านโพรแทรกเตอร์'], [1467, 'c4aReflex', 'มุมกลับ'], [1468, 'c4aBuild', 'หมุนสร้างมุม']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P4C8.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
