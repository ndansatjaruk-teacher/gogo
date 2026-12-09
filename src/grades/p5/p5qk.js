/* =========================================================
   v421 แบบฝึกหัดเสริม ป.5 บทที่ 6 เส้นขนาน (ด่าน 621–628) · Q.addPlay · คำนำหน้า k5k · ชนิดเกม c5k* · ใช้ตัวช่วย k5* ของ p5qf.js
   k5kFig() เส้นตรงสองเส้น (ขนาน/ไม่ขนาน) กับเส้นตัดขวาง มุม 1–8 (P: 1 ซ้ายบน 2 ขวาบน 3 ขวาล่าง 4 ซ้ายล่าง · Q: 5–8) แตะมุมได้ ระบายสีได้
   621 c5kPerp  แตะทุกคู่ที่ตั้งฉาก (ไม้ฉากทาบ) → ⊥ อ่านว่า → 90°
   622 c5kPar   แตะทุกคู่ที่ขนาน → วัดระยะห่าง 3 จุดเท่ากัน → //
   623 c5kIn    แตะมุมภายในทั้ง 4 / มุมภายนอกทั้ง 4 → เส้นตัดขวางคือเส้นใด
   624 c5kAlt   แตะมุมแย้ง (รูปตัว Z) แล้วแตะมุมภายในบนข้างเดียวกัน (รูปตัว C) ของมุมที่กำหนด
   625 c5kSum   เส้นขนาน: แตะมุมภายในบนข้างเดียวกัน → 180° − a · ระดับยาก: รวมกันไม่ถึง 180° → ไม่ขนาน
   626 c5kAltEq เส้นขนาน: แตะมุมแย้ง → เท่ากัน · ระดับยาก: มุมตรงข้ามแล้วต่อด้วยมุมแย้ง
   627 c5kBuild สร้างเส้นขนานผ่านจุด P: แตะขีดบนไม้บรรทัดตั้งฉากสองอันให้ห่างเท่ากับ P
   628 c5kTurn  หมุนเส้นผ่าน P จนมุมแย้งเท่ากับมุมที่กำหนด แล้วกดเสร็จ
   ไฟล์นี้อยู่หลัง p5qp.js
   ========================================================= */
Object.assign(AD1_GEN, Object.fromEntries(['c5kPerp', 'c5kPar', 'c5kIn', 'c5kAlt', 'c5kSum', 'c5kAltEq', 'c5kBuild', 'c5kTurn'].map(k => [k, i => [i, 0, i % 3]])));
const k5kR = a => a * Math.PI / 180;
const k5kI = (p, d, q, e) => { const den = d[0] * e[1] - d[1] * e[0], t = ((q[0] - p[0]) * e[1] - (q[1] - p[1]) * e[0]) / den; return [p[0] + t * d[0], p[1] + t * d[1]]; };
const k5kSeg = (a, b, c = '#4A3F7A', w = 3.5, o = '') => `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${o}/>`;
const K5K_IN = [3, 4, 5, 6], K5K_ALT = { 3: 5, 5: 3, 4: 6, 6: 4 }, K5K_SAME = { 3: 6, 6: 3, 4: 5, 5: 4 }, K5K_VERT = { 1: 3, 3: 1, 2: 4, 4: 2, 5: 7, 7: 5, 6: 8, 8: 6 };
/* รูปเส้นตัดขวาง: o = { f1, f2 (องศาเอียงของเส้น), psi (ทิศเส้นตัดขวาง 55–125), xc, y1, y2, tap: [id], hl: { id: สี }, val: { id: ข้อความ }, num: true } */
function k5kFig(o) { const u1 = [Math.cos(k5kR(o.f1)), Math.sin(k5kR(o.f1))], u2 = [Math.cos(k5kR(o.f2)), Math.sin(k5kR(o.f2))], v = [Math.cos(k5kR(o.psi)), Math.sin(k5kR(o.psi))], cx = o.cx || 300;
  const P = k5kI([cx, o.y1], u1, [o.xc, (o.y1 + o.y2) / 2], v), Q = k5kI([cx, o.y2], u2, [o.xc, (o.y1 + o.y2) / 2], v), A = {}, L = o.len || 230;
  [[P, u1, 1], [Q, u2, 5]].forEach(([X, u, b]) => { const aR = Math.atan2(u[1], u[0]), aD = Math.atan2(v[1], v[0]), aL = aR + Math.PI, aU = aD + Math.PI; [[aL, aU], [aU, aR + 2 * Math.PI], [aR, aD], [aD, aL]].forEach(([a0, a1], i) => { A[b + i] = { X, a0, a1, deg: Math.round((a1 - a0) * 180 / Math.PI) }; }); });
  let s = k5kSeg([P[0] - L * u1[0], P[1] - L * u1[1]], [P[0] + L * u1[0], P[1] + L * u1[1]], o.c1 || '#7B5CD6') + k5kSeg([Q[0] - L * u2[0], Q[1] - L * u2[1]], [Q[0] + L * u2[0], Q[1] + L * u2[1]], o.c2 || '#2F9BB5') + k5kSeg([P[0] - 70 * v[0], P[1] - 70 * v[1]], [Q[0] + 70 * v[0], Q[1] + 70 * v[1]], '#E5487A', 3);
  if (o.names) s += ad1T(P[0] - L * u1[0] + 4, P[1] - L * u1[1] - 10, o.names[0], { s: 15, c: '#7B5CD6', a: 'start' }) + ad1T(Q[0] - L * u2[0] + 4, Q[1] - L * u2[1] - 10, o.names[1], { s: 15, c: '#2F9BB5', a: 'start' }) + ad1T(P[0] - 70 * v[0] + 14, P[1] - 70 * v[1] + 4, o.names[2], { s: 15, c: '#E5487A', a: 'start' });
  Object.entries(A).forEach(([id, w]) => { const R = 40, m = (w.a0 + w.a1) / 2, sec = r => `M${w.X[0].toFixed(1)} ${w.X[1].toFixed(1)} L${(w.X[0] + r * Math.cos(w.a0)).toFixed(1)} ${(w.X[1] + r * Math.sin(w.a0)).toFixed(1)} A${r} ${r} 0 0 1 ${(w.X[0] + r * Math.cos(w.a1)).toFixed(1)} ${(w.X[1] + r * Math.sin(w.a1)).toFixed(1)}Z`, hl = o.hl && o.hl[id];
    const body = (hl ? `<path class="${o.pop && o.pop == id ? 'k5-pop' : ''}" d="${sec(30)}" fill="${hl}" opacity=".7"/>` : '') + (o.num !== false ? `<circle cx="${(w.X[0] + 50 * Math.cos(m)).toFixed(1)}" cy="${(w.X[1] + 50 * Math.sin(m)).toFixed(1)}" r="11" fill="${hl ? '#fff' : '#F3EEFA'}" stroke="${hl || '#B5A8D8'}" stroke-width="2"/>` + ad1T((w.X[0] + 50 * Math.cos(m)).toFixed(1), (w.X[1] + 50 * Math.sin(m) + 5).toFixed(1), id, { s: 13, c: '#4A3F7A' }) : '');
    s += o.tap && o.tap.includes(+id) ? `<g data-t="a${id}" class="ad1-tap"><path d="${sec(R + 22)}" fill="transparent"/>${body}</g>` : body; });
  if (o.val) { const E = Object.entries(o.val); s += k5Card(452, 28, 136, 18 + E.length * 32, '#C9B4F2'); E.forEach(([id, t], q) => { s += `<rect x="466" y="${44 + q * 32}" width="16" height="16" rx="4" fill="${(o.hl && o.hl[id]) || '#ECE7F5'}"/>` + ad1T(490, 58 + q * 32, `มุม ${id} = ${t}`, { s: 16, c: '#2B2550', th: 1, a: 'start' }); }); }
  return { s, A, P, Q }; }
const k5kOpt = (ans, wr) => k5eO(String(ans), wr.map(String));

Object.assign(AD1_GAMES, {
  /* 621 / 622 คู่ที่ตั้งฉาก / ขนาน */
  c5kPerp: (_i, _b, _m, r) => k5kPairs('perp', r), c5kPar: (_i, _b, _m, r) => k5kPairs('par', r),

  /* 623 มุมภายใน / ภายนอก */
  c5kIn: (_i, _b, _m, r) => { const lv = r.lv || 0, want = lv === 1 ? 'out' : 'in', need = want === 'in' ? K5K_IN : [1, 2, 7, 8], par = lv !== 2, f1 = rnd(-12, 12), psi = rnd(60, 120), G = { f1, f2: par ? f1 : f1 + pick([-14, 14]), psi, xc: rnd(260, 340), y1: 110, y2: 236 }, names = shuffle(['AB', 'CD', 'EF']), word = want === 'in' ? 'มุมภายใน' : 'มุมภายนอก';
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `แตะ${word}ทั้ง 4 มุม (${st.u.length}/4)` : st.done ? `เส้นตัดขวางคือ ${names[2]}` : 'เส้นใดเป็นเส้นตัดขวาง',
      hint: st => !st.ready ? (want === 'in' ? 'มุมภายในอยู่ระหว่างเส้นสีม่วงกับเส้นสีฟ้า' : 'มุมภายนอกอยู่นอกช่วงระหว่างเส้นสีม่วงกับเส้นสีฟ้า') : 'เส้นที่ตัดผ่านเส้นตรงทั้งสองเส้น',
      draw(st) { let s = k5Bg(); const F = k5kFig({ ...G, names, tap: st.ready ? [] : range(1, 8).filter(i => !st.u.includes(i)), hl: Object.fromEntries(st.u.map(i => [i, want === 'in' ? '#F6C85F' : '#8FD19E'])), pop: k5J(st) ? st.u[st.u.length - 1] : 0 });
        s += (want === 'in' ? `<path d="M${(F.P[0] - 230 * Math.cos(k5kR(G.f1))).toFixed(1)} ${(F.P[1] - 230 * Math.sin(k5kR(G.f1))).toFixed(1)} L${(F.P[0] + 230 * Math.cos(k5kR(G.f1))).toFixed(1)} ${(F.P[1] + 230 * Math.sin(k5kR(G.f1))).toFixed(1)} L${(F.Q[0] + 230 * Math.cos(k5kR(G.f2))).toFixed(1)} ${(F.Q[1] + 230 * Math.sin(k5kR(G.f2))).toFixed(1)} L${(F.Q[0] - 230 * Math.cos(k5kR(G.f2))).toFixed(1)} ${(F.Q[1] - 230 * Math.sin(k5kR(G.f2))).toFixed(1)}Z" fill="#FFF8E1" opacity="${st.help ? .9 : 0}"/>` : '') + F.s;
        s += qzTag(520, 316, `${word} ${st.u.length}/4`, { s: 15, ...QZ_BLU, w: 150, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.u.includes(i)) return; if (!need.includes(i)) return { bad: `มุม ${i} เป็น${want === 'in' ? 'มุมภายนอก (อยู่นอกเส้นคู่)' : 'มุมภายใน (อยู่ระหว่างเส้นคู่)'}` }; st.u.push(i); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 3); if (st.u.length === 4) st.ready = true; },
      key: st => 'a' + need.find(i => !st.u.includes(i)), solve(st) { st.u = [...need]; st.ready = true; },
      steps: [k5kOpt(`เส้น ${names[2]}`, [`เส้น ${names[0]}`, `เส้น ${names[1]}`, 'ไม่มีเส้นตัดขวาง'])], dots: () => [], doneMsg: () => `ถูกต้อง! ${word}คือมุม ${need.join(', ')}` }; },

  /* 624 มุมแย้ง และมุมภายในบนข้างเดียวกัน */
  c5kAlt: (_i, _b, _m, r) => { const lv = r.lv || 0, k = pick(K5K_IN), f1 = rnd(-10, 10), G = { f1, f2: f1 + (lv === 2 ? pick([-10, 10]) : 0), psi: rnd(60, 120), xc: rnd(260, 340), y1: 106, y2: 236 }, a = K5K_ALT[k], b = K5K_SAME[k], ord = lv === 1 ? [b, a] : [a, b], NM = { [a]: 'มุมแย้ง', [b]: 'มุมภายในบนข้างเดียวกันของเส้นตัดขวาง' };
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `แตะ${NM[ord[st.u.length]]}กับมุม ${k}` : st.done ? `มุม ${k} กับมุม ${a} เป็นมุมแย้ง` : `มุม ${k} กับมุม ${a} เป็นมุมคู่ใด`,
      hint: st => !st.ready ? (ord[st.u.length] === a ? 'มุมแย้งอยู่ระหว่างเส้นคู่ คนละข้างของเส้นตัดขวาง (รูปตัว Z)' : 'อยู่ระหว่างเส้นคู่ ข้างเดียวกันของเส้นตัดขวาง (รูปตัว C)') : 'อยู่คนละข้างของเส้นตัดขวาง และอยู่ระหว่างเส้นคู่',
      draw(st) { let s = k5Bg(); const hl = { [k]: '#E5487A' }; st.u.forEach(i => { hl[i] = i === a ? '#F6C85F' : '#8FD19E'; }); const F = k5kFig({ ...G, tap: st.ready ? [] : range(1, 8).filter(i => i !== k && !st.u.includes(i)), hl, pop: k5J(st) ? st.u[st.u.length - 1] : 0 });
        s += F.s; if (st.u.includes(a)) { const A = F.A, m = i => [A[i].X[0] + 30 * Math.cos((A[i].a0 + A[i].a1) / 2), A[i].X[1] + 30 * Math.sin((A[i].a0 + A[i].a1) / 2)]; s += k5kSeg(m(k), m(a), '#E5A92E', 2.5, ' stroke-dasharray="5 4"'); }
        s += k5Card(430, 270, 160, 54, '#B59CF5') + ad1T(510, 292, st.u.includes(a) ? `มุมแย้ง ${k} กับ ${a}` : 'มุมแย้ง ?', { s: 13, c: '#A87A0C', th: 1 }) + ad1T(510, 314, st.u.includes(b) ? `ข้างเดียวกัน ${k} กับ ${b}` : 'ข้างเดียวกัน ?', { s: 13, c: '#1E9C70', th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), want = ord[st.u.length]; if (i !== want) return { bad: i === (want === a ? b : a) ? `มุม ${i} คือ${NM[i]} — ตอนนี้หา${NM[want]}` : `มุม ${i} ไม่ใช่${NM[want]}ของมุม ${k}` }; st.u.push(i); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 4); if (st.u.length === 2) st.ready = true; },
      key: st => 'a' + ord[st.u.length], solve(st) { st.u = [...ord]; st.ready = true; },
      steps: [k5kOpt('มุมแย้ง', ['มุมภายในบนข้างเดียวกันของเส้นตัดขวาง', 'มุมภายนอก', 'มุมตรงข้าม'])], dots: () => [], doneMsg: () => `ถูกต้อง! มุม ${k} กับ ${a} เป็นมุมแย้ง · มุม ${k} กับ ${b} อยู่บนข้างเดียวกันของเส้นตัดขวาง` }; },

  /* 625 มุมภายในบนข้างเดียวกันรวมกัน 180° */
  c5kSum: (_i, _b, _m, r) => { const lv = r.lv || 0, f1 = rnd(-8, 8), psi = 5 * rnd(12, 24), par = lv < 2 || rnd(0, 1), G = { f1, f2: par ? f1 : f1 + pick([-12, 12]), psi, xc: rnd(270, 330), y1: 106, y2: 236 }, k = pick(K5K_IN), b = K5K_SAME[k];
    const F0 = k5kFig(G), dk = F0.A[k].deg, db = F0.A[b].deg;
    if (lv === 2) return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? `มุม ${k} = ${dk}° — แตะมุมภายในบนข้างเดียวกันของเส้นตัดขวางกับมุม ${k}` : st.done ? (par ? 'ขนานกัน' : 'ไม่ขนานกัน') : `มุม ${k} + มุม ${b} = ${dk + db}° เส้นสีม่วงกับสีฟ้าขนานกันหรือไม่`,
      hint: st => !st.ready ? 'อยู่ระหว่างเส้นคู่ ข้างเดียวกันของเส้นตัดขวาง' : 'ถ้ามุมภายในบนข้างเดียวกันรวมกันได้ 180° เส้นคู่นั้นขนานกัน',
      draw(st) { const F = k5kFig({ ...G, tap: st.ready ? [] : range(1, 8).filter(i => i !== k), hl: { [k]: '#E5487A', ...(st.ready ? { [b]: '#8FD19E' } : {}) }, val: { [k]: `${dk}°`, ...(st.ready ? { [b]: `${db}°` } : {}) }, pop: k5J(st) ? b : 0 }); return k5Bg() + F.s + (st.ready ? qzTag(500, 306, `${dk}° + ${db}° = ${dk + db}°`, { s: 16, ...(dk + db === 180 ? QZ_GRN : QZ_RED), w: 180 }) : ''); },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== b) return { bad: `มุม ${i} ไม่ใช่มุมภายในบนข้างเดียวกันกับมุม ${k}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'a' + b, solve(st) { st.ready = true; },
      steps: [k5kOpt(par ? 'ขนานกัน เพราะรวมกันได้ 180°' : 'ไม่ขนานกัน เพราะรวมกันไม่ได้ 180°', [par ? 'ไม่ขนานกัน เพราะรวมกันไม่ได้ 180°' : 'ขนานกัน เพราะรวมกันได้ 180°', 'บอกไม่ได้', 'ขนานกัน เพราะมุมเท่ากัน'])], dots: () => [], doneMsg: () => `ถูกต้อง! ${dk}° + ${db}° = ${dk + db}° → ${par ? 'ขนานกัน' : 'ไม่ขนานกัน'}` };
    return { ready: false, init(st) {},
      ask: st => !st.ready ? `เส้นสีม่วง // เส้นสีฟ้า มุม ${k} = ${dk}° — แตะมุมภายในบนข้างเดียวกันของเส้นตัดขวางกับมุม ${k}` : st.done ? `มุม ${b} = ${db}°` : `มุม ${b} กี่องศา`,
      hint: st => !st.ready ? 'อยู่ระหว่างเส้นคู่ ข้างเดียวกันของเส้นตัดขวาง' : `เส้นขนาน → มุม ${k} + มุม ${b} = 180° → 180 − ${dk}`,
      draw(st) { const F = k5kFig({ ...G, tap: st.ready ? [] : range(1, 8).filter(i => i !== k), hl: { [k]: '#E5487A', ...(st.ready ? { [b]: '#8FD19E' } : {}) }, val: { [k]: `${dk}°`, ...(st.ready ? { [b]: st.done ? `${db}°` : '?' } : {}) }, pop: k5J(st) ? b : 0 }); return k5Bg() + F.s + qzTag(70, 300, '//', { s: 18, ...QZ_BLU, w: 50 }) + (st.ready ? qzTag(490, 306, `${dk}° + มุม ${b} = 180°`, { s: 15, ...QZ_GRN, w: 200 }) : ''); },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (i !== b) return { bad: i === K5K_ALT[k] ? `มุม ${i} เป็นมุมแย้ง ไม่ใช่มุมบนข้างเดียวกัน` : `มุม ${i} ไม่ใช่มุมภายในบนข้างเดียวกันกับมุม ${k}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(6); },
      key: () => 'a' + b, solve(st) { st.ready = true; },
      steps: [k5kOpt(`${db}°`, [`${dk}°`, `${360 - dk}°`, `${90 - (dk % 90) || 45}°`])], dots: () => [], doneMsg: () => `ถูกต้อง! 180° − ${dk}° = ${db}°` }; },

  /* 626 มุมแย้งเท่ากัน */
  c5kAltEq: (_i, _b, _m, r) => { const lv = r.lv || 0, f1 = rnd(-8, 8), G = { f1, f2: f1, psi: 5 * rnd(12, 24), xc: rnd(270, 330), y1: 106, y2: 236 }, F0 = k5kFig(G);
    const chain = lv === 2 ? (() => { const s0 = pick([1, 2]), v1 = K5K_VERT[s0]; return [s0, v1, K5K_ALT[v1]]; })() : (() => { const k = pick(K5K_IN); return [k, K5K_ALT[k]]; })(), k0 = chain[0], tgt = chain[chain.length - 1], d0 = F0.A[k0].deg, dt = F0.A[tgt].deg;
    return { ready: false, init(st) { st.u = []; },
      ask: st => !st.ready ? (lv === 2 ? (st.u.length === 0 ? `เส้นคู่ขนานกัน มุม ${k0} = ${d0}° — แตะมุมตรงข้ามของมุม ${k0} ก่อน` : `ต่อไป แตะมุมแย้งของมุม ${chain[1]}`) : `เส้นคู่ขนานกัน มุม ${k0} = ${d0}° — แตะมุมแย้งของมุม ${k0}`) : st.done ? `มุม ${tgt} = ${dt}°` : `มุม ${tgt} กี่องศา`,
      hint: st => !st.ready ? (lv === 2 && st.u.length === 0 ? 'มุมตรงข้ามคือมุมที่อยู่ตรงข้ามกันที่จุดตัดเดียวกัน' : 'มุมแย้ง: ระหว่างเส้นคู่ คนละข้างของเส้นตัดขวาง') : 'มุมตรงข้ามเท่ากัน และเส้นขนาน → มุมแย้งเท่ากัน',
      draw(st) { const hl = { [k0]: '#E5487A' }, val = { [k0]: `${d0}°` }; st.u.forEach((i, q) => { hl[i] = q === chain.length - 2 ? '#F6C85F' : '#8FD19E'; val[i] = i === tgt ? (st.done ? `${dt}°` : '?') : `${F0.A[i].deg}°`; });
        const F = k5kFig({ ...G, tap: st.ready ? [] : range(1, 8).filter(i => i !== k0 && !st.u.includes(i)), hl, val, pop: k5J(st) ? st.u[st.u.length - 1] : 0 }); return k5Bg() + F.s + qzTag(70, 300, '//', { s: 18, ...QZ_BLU, w: 50 }); },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), want = chain[st.u.length + 1]; if (i !== want) return { bad: lv === 2 && st.u.length === 0 ? `มุม ${i} ไม่ใช่มุมตรงข้ามของมุม ${k0}` : `มุม ${i} ไม่ใช่มุมแย้งของมุม ${chain[st.u.length]}` }; st.u.push(i); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 4); if (st.u.length === chain.length - 1) st.ready = true; },
      key: st => 'a' + chain[st.u.length + 1], solve(st) { st.u = chain.slice(1); st.ready = true; },
      steps: [k5kOpt(`${dt}°`, [`${180 - dt}°`, `${dt + 10}°`, `${Math.abs(90 - dt) || 30}°`])], dots: () => [], doneMsg: () => `ถูกต้อง! ${lv === 2 ? `มุม ${k0} = มุม ${chain[1]} (มุมตรงข้าม) = มุม ${tgt} (มุมแย้ง)` : `มุมแย้งเท่ากัน มุม ${tgt} = ${dt}°`}` }; },

  /* 627 สร้างเส้นขนานผ่านจุด P */
  c5kBuild: (_i, _b, _m, r) => { const lv = r.lv || 0, th = lv === 0 ? 0 : pick([-12, -8, 8, 12]), d = rnd(2, 5), U = 32, u = [Math.cos(k5kR(th)), Math.sin(k5kR(th))], n = [Math.sin(k5kR(th)), -Math.cos(k5kR(th))], O = [300, 262], at = (t, k) => [O[0] + t * u[0] + k * U * n[0], O[1] + t * u[1] + k * U * n[1]], RX = [-170, 170], pP = at(rnd(-40, 40), d);
    return { ready: false, init(st) { st.k = 0; },
      ask: st => !st.ready ? `สร้างเส้นผ่าน P ให้ขนานกับเส้น AB — จุด P ห่างจาก AB ${d} ซม. แตะขีดบนไม้บรรทัด${st.k ? 'อันขวา' : 'อันซ้าย'}ที่ห่าง ${d} ซม.` : st.done ? 'ได้เส้นขนาน' : st.step === 0 ? 'เส้นใหม่ห่างจากเส้น AB กี่เซนติเมตร' : 'เส้นใหม่กับเส้น AB สัมพันธ์กันอย่างไร',
      hint: st => !st.ready ? `นับขีดจากเส้น AB ขึ้นไป ${d} ขีด` : st.step === 0 ? 'ระยะห่างเท่ากันทุกจุด' : 'ระยะห่างเท่ากันทุกจุด → ขนานกัน',
      draw(st) { let s = k5Bg(); const J = k5J(st);
        s += k5kSeg(at(-250, 0), at(250, 0), '#2F9BB5', 4) + ad1T(...at(-240, -.7), 'A', { s: 16, c: '#2F9BB5' }) + ad1T(...at(240, -.7), 'B', { s: 16, c: '#2F9BB5' });
        RX.forEach((t, j) => { const b0 = at(t, 0), b1 = at(t, 7); s += `<path d="M${(b0[0] - 14 * u[0]).toFixed(1)} ${(b0[1] - 14 * u[1]).toFixed(1)} L${(b0[0] + 14 * u[0]).toFixed(1)} ${(b0[1] + 14 * u[1]).toFixed(1)} L${(b1[0] + 14 * u[0]).toFixed(1)} ${(b1[1] + 14 * u[1]).toFixed(1)} L${(b1[0] - 14 * u[0]).toFixed(1)} ${(b1[1] - 14 * u[1]).toFixed(1)}Z" fill="#FFF1C9" stroke="#C99A1E" stroke-width="2"/>`;
          for (let k = 1; k <= 6; k++) { const p = at(t, k), on = st.k > j && k === d; s += `<g${!st.ready && st.k === j ? ` data-t="t${j}_${k}" class="ad1-tap"` : ''}><circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="12" fill="${on ? '#E5487A' : 'transparent'}"/><path d="M${(p[0] - 12 * u[0]).toFixed(1)} ${(p[1] - 12 * u[1]).toFixed(1)} L${(p[0] + 12 * u[0]).toFixed(1)} ${(p[1] + 12 * u[1]).toFixed(1)}" stroke="#8A6410" stroke-width="2"/>${ad1T((p[0] + 22 * u[0]).toFixed(1), (p[1] + 22 * u[1] + 5).toFixed(1), k, { s: 12, c: '#8A6410' })}</g>`; } });
        s += `<circle cx="${pP[0].toFixed(1)}" cy="${pP[1].toFixed(1)}" r="7" fill="#7B5CD6"/>` + ad1T((pP[0] + 4).toFixed(1), (pP[1] - 14).toFixed(1), 'P', { s: 17, c: '#7B5CD6' });
        if (st.ready) s += `<g class="${J ? 'k5-growx' : ''}">${k5kSeg(at(-250, d), at(250, d), '#7B5CD6', 4)}</g>` + qzTag(...at(200, d + 1.1), '//', { s: 16, ...QZ_GRN, w: 46 });
        return s; },
      tap(id, st) { if (st.ready) return; const [j, k] = id.slice(1).split('_').map(Number); if (j !== st.k) return; if (k !== d) return { bad: `ขีด ${k} ห่าง ${k} ซม. — P ห่าง ${d} ซม.` }; st.k++; k5Mk(st); sfx.pop && sfx.pop(st.k + 4); if (st.k === 2) st.ready = true; },
      key: st => `t${st.k}_${d}`, solve(st) { st.k = 2; st.ready = true; },
      steps: [k5kOpt(`${d} เซนติเมตร`, [`${d + 1} เซนติเมตร`, `${d * 2} เซนติเมตร`, 'ไม่เท่ากันทุกจุด']), k5kOpt('ขนานกัน (//)', ['ตั้งฉากกัน (⊥)', 'ตัดกัน', 'ยาวเท่ากัน'])], dots: () => [], doneMsg: () => `ถูกต้อง! ระยะห่างเท่ากันทุกจุด ${d} ซม. → ขนานกับ AB` }; },

  /* 628 หมุนเส้นผ่าน P ให้มุมแย้งเท่ากัน */
  c5kTurn: (_i, _b, _m, r) => { const lv = r.lv || 0, a = 5 * rnd(9, 26), st0 = a + pick([-30, -20, 20, 30]), mode = lv === 2 ? 'same' : 'alt', tgt = a, show = mode === 'alt' ? a : 180 - a, Qp = [380, 250], len = 150, v = [Math.cos(k5kR(180 + a)), Math.sin(k5kR(180 + a))], Pp = [Qp[0] + len * v[0], Qp[1] + len * v[1]];
    const ang = cur => mode === 'alt' ? cur : 180 - cur;
    return { ready: false, init(st) { st.c = st0; },
      ask: st => !st.ready ? `หมุนเส้นผ่าน P จน${mode === 'alt' ? 'มุมแย้งเท่ากับ' : 'มุมภายในบนข้างเดียวกันรวมกับ'} ${a}° ${mode === 'alt' ? '' : 'ได้ 180°'} แล้วกดเสร็จ (ตอนนี้ ${ang(st.c)}°)` : st.done ? 'สร้างเส้นขนานได้แล้ว' : 'เพราะอะไรเส้นใหม่จึงขนานกับเส้นเดิม',
      hint: st => !st.ready ? `ต้องการมุมที่ P = ${show}° (ตอนนี้ ${ang(st.c)}°)` : mode === 'alt' ? 'มุมแย้งเท่ากัน → ขนานกัน' : 'มุมภายในบนข้างเดียวกันรวมกัน 180° → ขนานกัน',
      draw(st) { let s = k5Bg(); const w = [Math.cos(k5kR(a - st.c)), Math.sin(k5kR(a - st.c))];
        s += k5kSeg([60, Qp[1]], [560, Qp[1]], '#2F9BB5', 4) + k5kSeg([Qp[0] - 1.6 * len * v[0], Qp[1] - 1.6 * len * v[1]], [Qp[0] + 1.25 * len * v[0], Qp[1] + 1.25 * len * v[1]], '#E5487A', 3);
        s += `<path d="M${Qp[0] - 34} ${Qp[1]} A34 34 0 0 1 ${(Qp[0] + 34 * v[0]).toFixed(1)} ${(Qp[1] + 34 * v[1]).toFixed(1)}" fill="none" stroke="#2F9BB5" stroke-width="3"/>` + ad1T(Qp[0] - 58, Qp[1] - 12, `${a}°`, { s: 15, c: '#1F7C94' });
        s += `<g class="${k5J(st) ? 'k5-pop' : ''}">${k5kSeg([Pp[0] - 230 * w[0], Pp[1] - 230 * w[1]], [Pp[0] + 230 * w[0], Pp[1] + 230 * w[1]], st.ready ? '#1E9C70' : '#7B5CD6', 4)}</g>`;
        s += `<circle cx="${Pp[0].toFixed(1)}" cy="${Pp[1].toFixed(1)}" r="7" fill="#7B5CD6"/>` + ad1T(Pp[0] - 4, Pp[1] - 16, 'P', { s: 17, c: '#7B5CD6' }) + qzTag(Pp[0] + (mode === 'alt' ? 74 : -40), Pp[1] + (mode === 'alt' ? 30 : 48), `${ang(st.c)}°`, { s: 16, ...(st.c === tgt ? QZ_GRN : QZ_BLU), w: 64 });
        if (!st.ready) s += bvlBtn('ccw', 30, 30, 120, 50, '↺ 5°', '#7B5CD6', 19) + bvlBtn('cw', 160, 30, 120, 50, '↻ 5°', '#7B5CD6', 19) + bvlBtn('ok', 450, 30, 120, 50, 'เสร็จ', '#1E9C70', 19);
        else s += qzTag(500, 50, '// ขนานแล้ว', { s: 17, ...QZ_GRN, w: 150, th: 1 });
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'ok') { if (st.c !== tgt) return { bad: `มุมที่ P ยังไม่ถูก — ${mode === 'alt' ? `ต้องเท่ากับ ${a}°` : `รวมกับ ${a}° ต้องได้ 180°`}` }; st.ready = true; k5Mk(st); sfx.pop && sfx.pop(8); return; } st.c += id === 'ccw' ? 5 : -5; st.c = Math.max(5, Math.min(175, st.c)); k5Mk(st); sfx.pop && sfx.pop(3); },
      key: st => st.c === tgt ? 'ok' : st.c < tgt ? 'ccw' : 'cw', solve(st) { st.c = tgt; st.ready = true; },
      steps: [k5kOpt(mode === 'alt' ? 'มุมแย้งมีขนาดเท่ากัน' : 'มุมภายในบนข้างเดียวกันรวมกันได้ 180°', [mode === 'alt' ? 'มุมแย้งรวมกันได้ 180°' : 'มุมภายในบนข้างเดียวกันเท่ากัน', 'เส้นยาวเท่ากัน', 'มุมทุกมุมเป็นมุมฉาก'])], dots: () => [], doneMsg: () => `ถูกต้อง! ${mode === 'alt' ? `มุมแย้ง ${a}° เท่ากัน` : `${a}° + ${show}° = 180°`} → ขนานกัน` }; }
});

/* 621 / 622 สี่แผง แตะคู่ที่ตั้งฉาก / ขนาน */
function k5kPairs(kind, r) { const lv = r.lv || 0, nY = lv === 2 ? pick([1, 3]) : 2, Y = shuffle([...Array(nY).fill(1), ...Array(4 - nY).fill(0)]);
  const P = Y.map(y => { const f = rnd(0, 170); if (kind === 'perp') return { f, g: f + (y ? 90 : 90 + pick([-1, 1]) * rnd(lv ? 8 : 15, 25)), off: rnd(-14, 14), y }; return { f, g: f + (y ? 0 : pick([-1, 1]) * rnd(lv ? 5 : 9, 14)), d: rnd(26, 40), y }; }), need = P.map((p, i) => p.y ? i : -1).filter(i => i >= 0), NM = kind === 'perp' ? 'ตั้งฉาก' : 'ขนาน', d0 = rnd(2, 4);
  return { ready: false, init(st) { st.u = []; },
    ask: st => !st.ready ? `แตะทุกแผงที่เส้นตรงสองเส้น${NM}กัน (${st.u.length}/${need.length})` : st.done ? 'ถูกต้อง' : kind === 'perp' ? (st.step === 0 ? 'AB ⊥ CD อ่านว่าอย่างไร' : 'เส้นที่ตั้งฉากกันทำมุมกันกี่องศา') : (st.step === 0 ? 'ระยะห่างระหว่างเส้นขนานที่วัดแต่ละจุด เป็นอย่างไร' : 'AB // CD อ่านว่าอย่างไร'),
    hint: st => !st.ready ? (kind === 'perp' ? 'ทาบไม้ฉาก: ถ้ามุมที่ตัดกันเป็นมุมฉาก (90°) แสดงว่าตั้งฉาก' : 'เส้นขนานห่างกันเท่ากันตลอด ไม่มีวันตัดกัน') : kind === 'perp' ? 'ตั้งฉาก = ตัดกันเป็นมุมฉาก 90°' : 'เส้นขนานห่างเท่ากันทุกจุด',
    draw(st) { let s = k5Bg(); const J = k5J(st);
      P.forEach((p, i) => { const x = 22 + i * 142, y = 40, cx = x + 64, cy = y + 76, on = st.u.includes(i), dir = a => [Math.cos(k5kR(a)), Math.sin(k5kR(a))], u = dir(p.f), w = dir(p.g);
        s += `<g${on || st.ready ? '' : ` data-t="p${i}" class="ad1-tap"`}>${k5Card(x, y, 128, 152, on ? '#1E9C70' : '#B59CF5', on ? '#E3F6EE' : '#fff')}<clipPath id="k5kc${i}"><rect x="${x + 4}" y="${y + 4}" width="120" height="144" rx="12"/></clipPath><g clip-path="url(#k5kc${i})">`;
        if (kind === 'perp') { const c2 = [cx + p.off * u[0], cy + p.off * u[1]]; s += k5kSeg([cx - 70 * u[0], cy - 70 * u[1]], [cx + 70 * u[0], cy + 70 * u[1]], '#7B5CD6', 3.5) + k5kSeg([c2[0] - 70 * w[0], c2[1] - 70 * w[1]], [c2[0] + 70 * w[0], c2[1] + 70 * w[1]], '#2F9BB5', 3.5); if (on || (st.ready && p.y)) s += `<path d="M${(c2[0] + 14 * u[0]).toFixed(1)} ${(c2[1] + 14 * u[1]).toFixed(1)} l${(14 * w[0]).toFixed(1)} ${(14 * w[1]).toFixed(1)} l${(-14 * u[0]).toFixed(1)} ${(-14 * u[1]).toFixed(1)}" fill="none" stroke="#E5487A" stroke-width="2.5"/>`; }
        else { const nrm = [-u[1], u[0]], a1 = [cx - p.d / 2 * nrm[0], cy - p.d / 2 * nrm[1]], a2 = [cx + p.d / 2 * nrm[0], cy + p.d / 2 * nrm[1]]; s += k5kSeg([a1[0] - 70 * u[0], a1[1] - 70 * u[1]], [a1[0] + 70 * u[0], a1[1] + 70 * u[1]], '#7B5CD6', 3.5) + k5kSeg([a2[0] - 70 * w[0], a2[1] - 70 * w[1]], [a2[0] + 70 * w[0], a2[1] + 70 * w[1]], '#2F9BB5', 3.5); if (on) [-34, 0, 34].forEach(t => { s += k5kSeg([a1[0] + t * u[0], a1[1] + t * u[1]], [a1[0] + t * u[0] + p.d * nrm[0], a1[1] + t * u[1] + p.d * nrm[1]], '#E5A92E', 2, ' stroke-dasharray="3 3"'); }); }
        s += `</g>${on ? `<g class="${J && st.u[st.u.length - 1] === i ? 'k5-pop' : ''}">${qzBadge(x + 112, y + 16, '✓', '#1E9C70')}</g>` : ''}${ad1T(cx, y + 176, 'แผง ' + (i + 1), { s: 14, c: '#6A55D6', th: 1 })}</g>`; });
      if (st.ready) s += k5Card(60, 236, 480, 84, '#1E9C70', '#E3F6EE') + (kind === 'perp' ? ad1T(300, 274, 'AB ⊥ CD : เส้นตรงตัดกันเป็นมุมฉาก', { s: 19, c: '#1E6B50', th: 1 }) + ad1T(300, 304, 'ใช้ไม้ฉากหรือโพรแทรกเตอร์ตรวจได้', { s: 15, c: '#1E6B50', th: 1 }) : ad1T(300, 274, `วัดระยะห่าง 3 จุด ได้ ${d0} ซม. ${d0} ซม. ${d0} ซม.`, { s: 18, c: '#1E6B50', th: 1 }) + ad1T(300, 304, 'AB // CD : ไม่ตัดกัน ห่างเท่ากันตลอด', { s: 15, c: '#1E6B50', th: 1 }));
      return s; },
    tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.u.includes(i)) return; if (!P[i].y) return { bad: kind === 'perp' ? `แผง ${i + 1} มุมที่ตัดกันไม่ใช่มุมฉาก` : `แผง ${i + 1} เส้นค่อย ๆ ห่างขึ้นหรือแคบลง — ถ้าต่อไปจะตัดกัน` }; st.u.push(i); k5Mk(st); sfx.pop && sfx.pop(st.u.length + 3); if (st.u.length === need.length) st.ready = true; },
    key: st => 'p' + need.find(i => !st.u.includes(i)), solve(st) { st.u = [...need]; st.ready = true; },
    steps: kind === 'perp' ? [k5kOpt('AB ตั้งฉากกับ CD', ['AB ขนานกับ CD', 'AB ยาวเท่ากับ CD', 'AB ตัดกับ CD เป็นมุมแหลม']), k5kOpt('90 องศา', ['180 องศา', '45 องศา', '60 องศา'])] : [k5kOpt('เท่ากันทุกจุด', ['ไม่เท่ากัน', 'ห่างขึ้นเรื่อย ๆ', 'แคบลงเรื่อย ๆ']), k5kOpt('AB ขนานกับ CD', ['AB ตั้งฉากกับ CD', 'AB ตัดกับ CD', 'AB ยาวกว่า CD'])],
    dots: () => [], doneMsg: () => `ถูกต้อง! แผงที่${NM}คือแผง ${need.map(i => i + 1).join(', ')}` }; }

/* ด่าน 621–628 */
[[621, 'c5kPerp', 'ไม้ฉากหาเส้นตั้งฉาก'], [622, 'c5kPar', 'รางรถไฟเส้นขนาน'], [623, 'c5kIn', 'มุมภายใน มุมภายนอก'], [624, 'c5kAlt', 'ตัว Z ตัว C'], [625, 'c5kSum', 'รวมกัน 180 องศา'], [626, 'c5kAltEq', 'มุมแย้งเท่ากัน'], [627, 'c5kBuild', 'สร้างเส้นขนานผ่านจุด'], [628, 'c5kTurn', 'หมุนให้มุมแย้งเท่ากัน']]
  .forEach(([id, kind, title]) => { const L = LESSONS_P5C6.find(x => x.id === id); if (L) L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 3, title: 'เกมเชาวน์ ' + title })]; });
