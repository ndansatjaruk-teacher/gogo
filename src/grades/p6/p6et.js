/* =========================================================
   v428 เกมภาพใหม่ ป.6 บทที่ 6 รูปสามเหลี่ยม (ด่าน 801–815) · คำนำหน้า k6t · ชนิดเกม c6t*
   แบบฝึกหัดเสริมท้ายด่านแบบ ป.1: ชุดเดียว 4 รอบ (ระดับ ง่าย → กลาง → กลาง → ยาก)
   บทนี้ไม่มีเกมเชาวน์เดิม จึงเล่นเกมใหม่ของด่านนั้น 4 รอบ (k6tAttach)
   801 c6tAng    ลานธงสามแบบ: แตะรูปสามเหลี่ยมตามชนิดของมุม (ยาก: มีมุม ? ต้องหาเอง)
   802 c6tSide   แตะด้านที่ยาวเท่ากัน → ชนิดตามด้าน (กลาง: ทศนิยม · ยาก: ซม. ปน มม.)
   803 c6tBoth   กระดาน 3 × 3 มุม × ด้าน: แตะช่องของรูป (ช่องที่เป็นไปไม่ได้มีกากบาท)
   804 c6tPart   ฐาน มุมยอด มุมที่ฐาน ด้านประกอบมุมยอด (กลาง/ยาก: รูปหมุน ฐานไม่อยู่ข้างล่าง)
   805 c6tHigh   ตามหาส่วนสูงจากเส้นประ/ด้าน (ยาก: ส่วนสูงอยู่นอกรูป)
   806 c6tSum    ฉีกมุมทั้งสามไปเรียงบนเส้นตรง → หามุมที่หายไป (หน้าจั่ว)
   807 c6tSSS    สร้างด้วยวงเวียน (ด้าน ด้าน ด้าน): แตะขั้นตอนตามลำดับ ส่วนโค้งตัดกันไหม
   808 c6tSAS    สร้างด้วยโปรแทรกเตอร์ (ด้าน มุม ด้าน) → ชนิดของรูปที่ได้
   809 c6tASA    สร้างจากด้าน 1 ด้านและมุม 2 มุม → มุมที่สาม / สร้างไม่ได้
   810 c6tPer    พาเยติเดินรอบภูเขา (ด้านต่อกัน) → ความยาวรอบรูป
   811 c6tRect   แตะมุมสร้างสี่เหลี่ยมผืนผ้าครอบรูปบนตาราง → พื้นที่ครึ่งหนึ่ง
   812 c6tForm   แตะฐานกับส่วนสูงที่คู่กัน → ½ × ฐาน × สูง
   813 c6tMiss   วางป้ายความยาวบนแถบรอบรูป หาด้านที่หายไป (มีป้ายส่วนสูงหลอก)
   814 c6tFlag   ธงราวเยติ: ระบายเฉพาะธงสามเหลี่ยม → พื้นที่รวม / ย้อนหาความสูง
   815 c6tGarden สวนสามเหลี่ยมมุมฉาก: แตะ 2 ด้านที่ตั้งฉาก → พื้นที่ รอบรูป ค่ารั้ว
   ไฟล์นี้อยู่หลัง p6ev.js · ใช้ t6ang / t6fromAngles / T6_A / T6_S ของ p6t.js
   ========================================================= */
const K6T_KINDS = ['c6tAng', 'c6tSide', 'c6tBoth', 'c6tPart', 'c6tHigh', 'c6tSum', 'c6tSSS', 'c6tSAS', 'c6tASA', 'c6tPer', 'c6tRect', 'c6tForm', 'c6tMiss', 'c6tFlag', 'c6tGarden'];
K6T_KINDS.forEach(k => [0, 1, 2].forEach(lv => { AD1_GAMES[k + lv] = (a, b, m, r) => AD1_GAMES[k](a, b, m, { ...r, lv }); AD1_GEN[k + lv] = i => [i, 0, lv]; }));

/* ---------- ตัวช่วยวาดรูปสามเหลี่ยม ---------- */
const k6tF = v => Math.round(v * 10) / 10;
const k6tN = v => k5eT(k6tF(v));
const k6tTx = (x, y, t, o = {}) => `<text x="${k6tF(x)}" y="${k6tF(y)}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 14}" font-weight="800" fill="${o.c || '#2B2550'}" stroke="#fff" stroke-width="${o.w == null ? 4 : o.w}" stroke-linejoin="round" paint-order="stroke"${o.th ? '' : ' style="font-family:var(--font-num)"'}>${t}</text>`;
const k6tU = (P, Q) => { const dx = Q[0] - P[0], dy = Q[1] - P[1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
const k6tG = P => [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
const k6tFit = (P, x, y, W, H) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys), k = Math.min(W / (b - a || 1), H / (d - c || 1));
  return P.map(([px, py]) => [x + (W - (b - a) * k) / 2 + (px - a) * k, y + (H - (d - c) * k) / 2 + (py - c) * k]); };
const k6tRot = (P, d) => { const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return P.map(([px, py]) => [px * c - py * s, px * s + py * c]); };
/* ด้าน a = BC (ฐาน) b = CA c = AB → [A, B, C] (y ลงล่าง) · ด้าน k = จุด k ถึงจุด k+1: 0 = AB, 1 = BC, 2 = CA */
const k6tSSS = (a, b, c) => { const x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x)); return [[x, -y], [0, 0], [a, 0]]; };
const k6tPoly = (P, f = '#E3F0FB', s = '#245A9C', w = 3, o = '') => `<path d="M${P.map(p => k6tF(p[0]) + ' ' + k6tF(p[1])).join(' L')}Z" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round"${o}/>`;
const k6tSeg = (A, B, c, w = 3, o = '') => `<path d="M${k6tF(A[0])} ${k6tF(A[1])} L${k6tF(B[0])} ${k6tF(B[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"${o}/>`;
const k6tHit = (id, A, B, cut = 22, w = 24) => { const u = k6tU(A, B), L = Math.hypot(B[0] - A[0], B[1] - A[1]), c = Math.min(cut, L / 3); return `<g data-t="${id}" class="ad1-tap">${k6tSeg([A[0] + u[0] * c, A[1] + u[1] * c], [B[0] - u[0] * c, B[1] - u[1] * c], '#fff', w, ' stroke-opacity=".01"')}</g>`; };
const k6tDot = (id, p, r = 22) => `<g data-t="${id}" class="ad1-tap"><circle cx="${k6tF(p[0])}" cy="${k6tF(p[1])}" r="${r}" fill="#fff" fill-opacity=".01"/></g>`;
/* มุมที่จุด i: เส้นโค้ง (หรือสี่เหลี่ยมมุมฉาก) + ป้ายขนาดมุม */
const k6tAng = (P, i, o = {}) => { const V = P[i], A = P[(i + 1) % 3], B = P[(i + 2) % 3], ua = k6tU(V, A), ub = k6tU(V, B), ang = t6ang(A, V, B), r = o.r || 20, c = o.c || '#E5487A', cr = ua[0] * ub[1] - ua[1] * ub[0];
  const pa = [V[0] + ua[0] * r, V[1] + ua[1] * r], pb = [V[0] + ub[0] * r, V[1] + ub[1] * r], M = p => `${k6tF(p[0])} ${k6tF(p[1])}`; let s = '';
  if (!o.noSq && Math.abs(ang - 90) < .6) { const q = o.fill ? r : 12; s += `<path d="${o.fill ? `M${M(V)} L` : 'M'}${M([V[0] + ua[0] * q, V[1] + ua[1] * q])} L${M([V[0] + (ua[0] + ub[0]) * q, V[1] + (ua[1] + ub[1]) * q])} L${M([V[0] + ub[0] * q, V[1] + ub[1] * q])}${o.fill ? 'Z' : ''}" fill="${o.fill || 'none'}" stroke="${c}" stroke-width="2.2"${o.a || ''}/>`; }
  else s += `<path d="${o.fill ? `M${M(V)} L` : 'M'}${M(pa)} A${r} ${r} 0 0 ${cr > 0 ? 1 : 0} ${M(pb)}${o.fill ? 'Z' : ''}" fill="${o.fill || 'none'}" stroke="${c}" stroke-width="2.2"${o.a || ''}/>`;
  if (o.t != null) { const bx = ua[0] + ub[0], by = ua[1] + ub[1], bl = Math.hypot(bx, by) || 1, d = Math.max(r + 14, Math.min(o.dmax || 44, 15 / Math.sin(Math.max(ang, 8) * Math.PI / 360))); s += k6tTx(V[0] + bx / bl * d, V[1] + by / bl * d + 5, o.t, { s: o.s || 13, c: o.tc || c }); }
  return s; };
const k6tTk = (A, B, n, c = '#E5487A') => { if (!n) return ''; const u = k6tU(A, B), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nr = [-u[1], u[0]]; let s = '';
  for (let j = 0; j < n; j++) { const o = (j - (n - 1) / 2) * 6, p = [m[0] + u[0] * o, m[1] + u[1] * o]; s += k6tSeg([p[0] - nr[0] * 7, p[1] - nr[1] * 7], [p[0] + nr[0] * 7, p[1] + nr[1] * 7], c, 2.4); } return s; };
/* ป้ายความยาวด้าน k วางนอกรูป */
const k6tSL = (P, k, t, o = {}) => { const A = P[k], B = P[(k + 1) % 3], G = o.G || k6tG(P), m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], u = k6tU(A, B); let nr = [-u[1], u[0]]; if (nr[0] * (m[0] - G[0]) + nr[1] * (m[1] - G[1]) < 0) nr = [-nr[0], -nr[1]];
  const d = (o.d || 14) + Math.abs(nr[0]) * String(t).length * 3.4; return k6tTx(m[0] + nr[0] * d, m[1] + nr[1] * d + 5, t, { s: o.s || 14, c: o.c || '#245A9C', th: o.th }); };
const k6tVL = (P, i, t, c = '#5B3FB8') => { const G = k6tG(P), u = k6tU(G, P[i]); return k6tTx(P[i][0] + u[0] * 19, P[i][1] + u[1] * 19 + 5, t, { s: 15, c }); };
const k6tOT = (ans, wr) => { const o = [ans]; wr.forEach(w => { if (w && !o.includes(w)) o.push(w); }); const O = shuffle(o.slice(0, 3)); return { ans, opts: O, cls: O.some(x => x.length > 18) ? 'k6t-long' : '' }; };
const k6tOI = (ans, wr) => k6bO(ans, wr.filter(w => Number.isInteger(w) && w > 0));
const k6tBtn = (id, x, y, w, h, txt, done, col = '#2F7BC0', s = 13.5) => `<g data-t="${id}" class="ad1-tap"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${done ? '#E6EEF6' : col}" stroke="${done ? '#B8C6D6' : 'none'}" stroke-width="2"/>${ad1T(x + w / 2, y + h / 2 + s * .36, (done && !/ไม่/.test(txt) ? '✓ ' : '') + txt, { s, c: done ? '#7890AC' : '#fff', th: 1 })}</g>`;
const K6T_NM = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['X', 'Y', 'Z']];
const K6T_AS = { acute: 'มุมแหลม', right: 'มุมฉาก', obtuse: 'มุมป้าน' }, K6T_SS = { equi: 'ด้านเท่า', iso: 'หน้าจั่ว', scal: 'ด้านไม่เท่า' };
const k6tTyA = A => A.some(a => Math.abs(a - 90) < .6) ? 'right' : A.some(a => a > 90) ? 'obtuse' : 'acute';
const k6tTyS = S => { const e = (x, y) => Math.abs(x - y) < .05, q = [e(S[0], S[1]), e(S[1], S[2]), e(S[2], S[0])]; return q.every(Boolean) ? 'equi' : q.some(Boolean) ? 'iso' : 'scal'; };
/* ชุดส่วนสูงลงตัว (ซม.): [สูง h, ระยะจุดยอดฐานซ้าย dl, ขวา dr] จากเท้าตั้งฉาก — ด้านเป็นจำนวนเต็มเสมอ (3-4-5, 5-12-13, 9-12-15 …) */
const K6T_IN = [[12, -5, 9], [4, -3, 3], [8, -6, 6], [8, -6, 15], [12, -9, 5], [12, -5, 16], [12, -9, 16]];
const K6T_OUT = [[12, 5, 16], [8, 6, 15], [12, 9, 16], [12, 5, 9]];
const k6tPy = set => { const [h, dl, dr] = set; return { h, dl, dr, l: Math.round(Math.hypot(dl, h)), r: Math.round(Math.hypot(dr, h)), b: dr - dl }; };
/* ส่วนโค้งของวงเวียน: จุดศูนย์กลาง (cx, cy) รัศมี r จากมุม a0 ถึง a1 (องศา วัดทวนเข็มจากแกนขวา; m = -1 สะท้อนซ้าย-ขวา) */
const k6tArcP = (cx, cy, r, a0, a1, m = 1, o = '') => { const P = t => [cx + m * r * Math.cos(t * Math.PI / 180), cy - r * Math.sin(t * Math.PI / 180)], p = P(a0), q = P(a1); return `<path d="M${k6tF(p[0])} ${k6tF(p[1])} A${k6tF(r)} ${k6tF(r)} 0 0 ${m > 0 ? 0 : 1} ${k6tF(q[0])} ${k6tF(q[1])}" fill="none" stroke="#7B61C9" stroke-width="2.5" stroke-dasharray="6 4"${o}/>`; };
/* โปรแทรกเตอร์ครึ่งวงกลมที่จุด (x, y) แสดงมุม a (m = -1 วัดจากซ้าย) */
const k6tProt = (x, y, a, m = 1, R = 52) => { let s = `<path d="M${x - R} ${y} A${R} ${R} 0 0 1 ${x + R} ${y}Z" fill="#FFF6D6" fill-opacity=".75" stroke="#C98612" stroke-width="1.5"/>`;
  for (let t = 0; t <= 180; t += 10) { const c = Math.cos(t * Math.PI / 180), sn = Math.sin(t * Math.PI / 180), q = t % 30 ? 6 : 10; s += `<path d="M${k6tF(x + c * R)} ${k6tF(y - sn * R)} L${k6tF(x + c * (R - q))} ${k6tF(y - sn * (R - q))}" stroke="#C98612" stroke-width="1.2"/>`; }
  const c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180); return s + k6tTx(x + m * c * (R + 12), y - sn * (R + 12) + 4, a + '°', { s: 12, c: '#C98612' }); };

Object.assign(AD1_GAMES, {
  /* 801 ลานธงสามแบบ: รูปสามเหลี่ยม 3 รูป แตะรูปที่เป็นชนิดที่ถาม */
  c6tAng: (_i, _b, _m, r) => { const lv = r.lv || 0, TY = shuffle(['acute', 'right', 'obtuse']), want = pick(TY), NM = ['ก', 'ข', 'ค'];
    const SET = { acute: lv === 1 ? [[88, 50, 42], [86, 47, 47], [84, 52, 44], [60, 60, 60]] : [[50, 60, 70], [60, 60, 60], [80, 50, 50], [45, 70, 65], [40, 75, 65], [72, 58, 50]], right: [[90, 30, 60], [90, 45, 45], [90, 35, 55], [90, 58, 32]], obtuse: lv === 1 ? [[92, 48, 40], [94, 43, 43], [96, 50, 34]] : [[100, 40, 40], [120, 30, 30], [110, 35, 35], [105, 45, 30], [115, 35, 30]] };
    const T = TY.map(ty => { const g = pick(SET[ty]).slice().sort((x, y) => y - x), A = lv ? shuffle(g) : [g[0], ...shuffle(g.slice(1))]; return { ty, A, hid: lv === 2 ? rnd(0, 2) : -1, P: k6tFit(t6fromAngles(A[1], A[2], 300, 300, 0), 0, 0, 132, 150) }; }), wi = TY.indexOf(want), W = T[wi];
    const kn = W.A.filter((_, k) => k !== W.hid), why = t => t.ty === 'acute' ? 'ทุกมุมเล็กกว่า 90°' : `มีมุม ${Math.max(...t.A)}° เป็น${K6T_AS[t.ty]}`;
    return { ready: false, init(st) { st.t = -1; },
      ask: st => st.done ? `${T6_A[want]} ${T6_AW[want]}` : !st.ready ? `แตะ${T6_A[want]}${lv === 2 ? ' — มุม ? หาได้จาก 180°' : ''}` : lv === 2 ? `รูป ${NM[wi]}: มุม ? มีขนาดกี่องศา` : `${T6_A[want]}มีมุมแหลมกี่มุม`,
      hint: st => !st.ready ? `${T6_A[want]}${T6_AW[want]} — ดูมุมที่ใหญ่ที่สุดของแต่ละรูป${lv === 2 ? ' (มุม ? = 180 − มุมที่รู้ทั้งสอง)' : ''}` : lv === 2 ? `180 − ${kn[0]} − ${kn[1]}` : want === 'acute' ? 'มุมแหลมทั้ง 3 มุม' : `มุม${K6T_AS[want]} 1 มุม อีก 2 มุมเป็นมุมแหลม`,
      draw(st) { let s = k6Bg(false); const J = k5J(st);
        T.forEach((t, k) => { const x0 = 30 + k * 186, ok = st.ready && k === wi, bad = !st.ready && st.t === k, P = t.P.map(([x, y]) => [x + x0 + 19, y + 118]);
          s += `<g data-t="p${k}" class="ad1-tap">${k5Card(x0, 66, 170, 248, ok ? '#1E9C70' : bad ? '#E5487A' : '#C9B4F2', ok ? '#EFFAF4' : bad ? '#FDEFF3' : '#fff')}</g>`;
          s += ad1T(x0 + 85, 94, `รูป ${NM[k]}`, { s: 16, c: '#5B3FB8', th: 1 }) + `<g class="${ok && J ? 'k5-pop' : ''}" pointer-events="none">` + k6tPoly(P, ok ? '#D9F2E7' : '#E3F0FB', ok ? '#1E9C70' : '#245A9C', 2.6);
          [0, 1, 2].forEach(i => { s += k6tAng(P, i, { r: 16, c: t.A[i] > 90 && (st.ready || lv < 2) ? '#E5487A' : t.A[i] === 90 ? '#C98612' : '#3D7CC9', t: i === t.hid && !(ok && st.step > 0) && !st.done ? '?' : t.A[i] + '°', s: 12 }); }); s += '</g>';
          if (ok || (st.done)) s += ad1T(x0 + 85, 300, K6T_AS[t.ty], { s: 15, c: ok ? '#1E9C70' : '#7890AC', th: 1 }); });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); st.t = k; k5Mk(st); if (k !== wi) return { bad: `รูป ${NM[k]} เป็น${T6_A[T[k].ty]} (${why(T[k])}) — ${T6_A[want]}${T6_AW[want]}` }; st.ready = true; sfx.pop && sfx.pop(6); },
      key: () => 'p' + wi, solve(st) { st.t = wi; st.ready = true; },
      steps: [lv === 2 ? k6tOI(W.A[W.hid], [kn[0] + kn[1], 180 - kn[0], W.A[W.hid] + 10]) : { ans: want === 'acute' ? '3' : '2', opts: shuffle(['1', '2', '3']) }],
      dots: () => [], doneMsg: () => `ถูกต้อง! รูป ${NM[wi]} มีมุม ${W.A.join('°, ')}° → ${T6_A[want]}` }; },

  /* 802 แตะด้านที่ยาวเท่ากัน */
  c6tSide: (_i, _b, _m, r) => { const lv = r.lv || 0, ty = pick(['equi', 'iso', 'iso', 'scal', 'scal']); let S;
    if (ty === 'equi') { const s = rnd(4, 9); S = [s, s, s]; } else if (ty === 'iso') { const a = rnd(4, 9); let b; do b = rnd(3, 2 * a - 2); while (b === a); S = shuffle([a, a, b]); } else S = shuffle(pick([[3, 4, 5], [4, 6, 7], [5, 7, 9], [6, 8, 9], [4, 5, 7], [5, 6, 8], [3, 5, 7], [6, 7, 9]]));
    if (lv === 1) S = S.map(v => v + .5);
    const MM = lv === 2 ? (() => { const E = [0, 1, 2].filter(k => S.filter(v => v === S[k]).length > 1), u = [0, 0, 0]; if (E.length) u[E[rnd(0, E.length - 1)]] = 1; else u[rnd(0, 2)] = 1; if (Math.random() < .4) { const o = [0, 1, 2].filter(k => !u[k] && !(E.length === 2 && E.includes(k))); if (o.length) u[pick(o)] = 1; } return u; })() : [0, 0, 0];
    const D = S.map((v, k) => MM[k] ? `${v * 10} มม.` : `${k6tN(v)} ซม.`), E = [0, 1, 2].filter(k => S.filter(v => v === S[k]).length > 1), P = k6tFit(k6tSSS(S[1], S[2], S[0]), 70, 92, 290, 190);
    return { ready: false, init(st) { st.t = -1; st.on = []; },
      ask: st => st.done ? `${T6_S[ty]} — ${T6_SW[ty]}` : !st.ready ? `แตะทุกด้านที่ยาวเท่ากัน${lv === 2 ? ' (ระวังหน่วย ซม. กับ มม.)' : ''} ถ้าไม่มีเลย แตะ “ไม่มีด้านเท่ากัน”` : 'รูปนี้เป็นรูปสามเหลี่ยมชนิดใด (ตามความยาวด้าน)',
      hint: st => !st.ready ? (lv === 2 ? `1 ซม. = 10 มม. → ด้านยาว ${S.map(k6tN).join(', ')} ซม.` : `ความยาวด้าน ${S.map(k6tN).join(', ')} ซม. — เทียบทีละคู่`) : T6_SW[ty],
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), G = k6tG(P);
        s += k6tPoly(P, st.ready ? '#D9F2E7' : '#E3F0FB', '#245A9C', 2.5);
        [0, 1, 2].forEach(k => { const A = P[k], B = P[(k + 1) % 3], on = st.on.includes(k) || (st.ready && E.includes(k)), bad = st.t === k && !on; if (on || bad) s += k6tSeg(A, B, on ? '#F08A24' : '#E5487A', 6, on && J && st.on[st.on.length - 1] === k ? ' class="k5-in"' : '');
          if (st.ready) s += k6tTk(A, B, E.includes(k) ? 1 : 0, '#E5487A'); s += k6tSL(P, k, D[k], { G, c: MM[k] ? '#C2410C' : '#245A9C', th: 1 }); if (!st.ready) s += k6tHit('s' + k, A, B); });
        ['A', 'B', 'C'].forEach((t, i) => { s += k6tVL(P, i, t); });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 96, st.done ? 'รูปนี้คือ' : 'แตะด้านที่', 15, '#5B3FB8') + k5Line(497, 124, st.done ? '' : 'ยาวเท่ากัน', 15, '#5B3FB8');
        if (st.ready && !st.done) s += k5Line(497, 160, E.length ? `ยาวเท่ากัน ${E.length} ด้าน` : 'ไม่มีด้านเท่ากัน', 15, '#1E9C70');
        else if (st.done) s += `<g class="${J ? 'k5-pop' : ''}">${k5Line(497, 136, T6_S[ty].replace('รูปสามเหลี่ยม', 'สามเหลี่ยม'), 16, '#1E9C70')}${k5Line(497, 168, T6_SW[ty], 13, '#2B2550')}</g>`;
        else { s += k5Line(497, 160, `เลือกแล้ว ${st.on.length} ด้าน`, 14, '#2B2550'); s += k6tBtn('none', 414, 236, 166, 54, 'ไม่มีด้านเท่ากัน', false, st.t === 'none' ? '#E5487A' : '#7B61C9', 15); }
        if (lv === 2) s += k5Line(497, 214, '1 ซม. = 10 มม.', 13, '#C2410C');
        return s; },
      tap(id, st) { if (st.ready) return; if (id === 'none') { st.t = 'none'; if (E.length) return { bad: lv === 2 ? 'ยังมีด้านที่ยาวเท่ากัน — เปลี่ยนเป็นหน่วยเดียวกันก่อน (1 ซม. = 10 มม.)' : 'ยังมีด้านที่ยาวเท่ากัน — เทียบความยาวทีละคู่' }; st.ready = true; k5Mk(st); return; }
        const k = +id.slice(1); if (st.on.includes(k)) { st.on = st.on.filter(x => x !== k); return; } st.t = k;
        if (!E.includes(k)) return { bad: `ด้าน ${D[k]} ไม่เท่ากับด้านอื่น${lv === 2 && MM[k] ? ` (${D[k]} = ${k6tN(S[k])} ซม.)` : ''}` };
        st.on.push(k); k5Mk(st); sfx.pop && sfx.pop(st.on.length + 3); if (st.on.length === E.length) st.ready = true; },
      key: st => E.length ? 's' + E.find(k => !st.on.includes(k)) : 'none', solve(st) { st.on = E.slice(); st.ready = true; },
      steps: [k6tOT(T6_S[ty], Object.values(T6_S).filter(v => v !== T6_S[ty]))],
      dots: () => [], doneMsg: () => `ถูกต้อง! ${S.map(k6tN).join(', ')} ซม. → ${T6_S[ty]}` }; },

  /* 803 กระดาน 3 × 3: ชนิดตามมุม × ชนิดตามด้าน */
  c6tBoth: (_i, _b, _m, r) => { const lv = r.lv || 0, RA = ['acute', 'right', 'obtuse'], CS = ['equi', 'iso', 'scal'];
    const C = pick([['acute', 'equi', [60, 60, 60]], ['acute', 'iso', [40, 70, 70]], ['acute', 'iso', [50, 65, 65]], ['acute', 'iso', [80, 50, 50]], ['acute', 'scal', [50, 60, 70]], ['acute', 'scal', [45, 60, 75]], ['right', 'iso', [90, 45, 45]], ['right', 'scal', [90, 30, 60]], ['right', 'scal', [90, 35, 55]],
      ['obtuse', 'iso', [120, 30, 30]], ['obtuse', 'iso', [100, 40, 40]], ['obtuse', 'scal', [110, 40, 30]], ['obtuse', 'scal', [100, 50, 30]], ['right', 'iso', [90, 45, 45]], ['obtuse', 'iso', [110, 35, 35]]]);
    const [ta, ts, A0] = C, A = lv ? shuffle(A0) : A0, P = k6tFit(t6fromAngles(A[1], A[2], 300, 300, 0), 52, 104, 214, 170), hid = lv === 2 ? rnd(0, 2) : -1, ri = RA.indexOf(ta), ci = CS.indexOf(ts), imp = (i, j) => j === 0 && i > 0;
    const TK = [0, 1, 2].map(k => { const opp = A[(k + 2) % 3]; return ts === 'scal' ? 0 : A.filter(v => v === opp).length > 1 || ts === 'equi' ? 1 : 0; });
    const iA = pick(['มุมฉาก + ด้านเท่า', 'มุมป้าน + ด้านเท่า']), S = [k6tOT(iA, shuffle(['มุมฉาก + หน้าจั่ว', 'มุมแหลม + ด้านเท่า', 'มุมป้าน + หน้าจั่ว', 'มุมป้าน + ด้านไม่เท่า']))];
    if (lv === 2) { const kn = A.filter((_, k) => k !== hid); S.unshift(k6tOI(A[hid], [kn[0] + kn[1], 180 - kn[0], A[hid] + 10])); }
    return { ready: false, init(st) { st.t = ''; },
      ask: st => st.done ? `รูปสามเหลี่ยม${K6T_AS[ta]}${K6T_SS[ts]}` : !st.ready ? 'รูปนี้เป็นชนิดใดทั้งตามมุมและตามด้าน — แตะช่องบนกระดาน' : st.step < S.length - 1 ? 'มุม ? มีขนาดกี่องศา' : 'แบบใดเป็นไปไม่ได้',
      hint: st => !st.ready ? `แถว = ชนิดตามมุม (มุมใหญ่สุด ${Math.max(...A)}°) · คอลัมน์ = ชนิดตามด้าน (มุมเท่ากัน → ด้านตรงข้ามยาวเท่ากัน)` : st.step < S.length - 1 ? `180 − ${A.filter((_, k) => k !== hid).join(' − ')}` : 'รูปสามเหลี่ยมด้านเท่ามีมุม 60° ทุกมุม จึงมีมุมฉากหรือมุมป้านไม่ได้',
      draw(st) { let s = k6Bg(false) + k6Left(258); const J = k5J(st);
        s += k6tPoly(P, '#E3F0FB', '#245A9C', 2.6); [0, 1, 2].forEach(i => { s += k6tAng(P, i, { r: 17, c: A[i] > 90 ? '#E5487A' : A[i] === 90 ? '#C98612' : '#3D7CC9', t: i === hid && st.step < S.length - 1 && !st.done ? '?' : A[i] + '°', s: 13 }); if (lv === 0 || st.ready) s += k6tTk(P[i], P[(i + 1) % 3], TK[i]); });
        s += k5Card(296, 62, 294, 252, '#C9B4F2', '#FBF8FF'); ['ด้านเท่า', 'หน้าจั่ว', 'ด้านไม่เท่า'].forEach((t, j) => { s += ad1T(402 + j * 62, 96, t, { s: 12, c: '#5B3FB8', th: 1 }); });
        ['มุมแหลม', 'มุมฉาก', 'มุมป้าน'].forEach((t, i) => { s += ad1T(336, 146 + i * 64, t, { s: 12.5, c: '#5B3FB8', th: 1 });
          for (let j = 0; j < 3; j++) { const x = 373 + j * 62, y = 110 + i * 64, ok = st.ready && i === ri && j === ci, bad = st.t === `c${i}${j}`, im = imp(i, j);
            s += `<g data-t="c${i}${j}" class="ad1-tap"><rect x="${x}" y="${y}" width="58" height="58" rx="10" fill="${ok ? '#D9F2E7' : bad ? '#FDEFF3' : im ? '#EEF0F4' : '#fff'}" stroke="${ok ? '#1E9C70' : bad ? '#E5487A' : '#C9D6E4'}" stroke-width="2"/>${im ? `<path d="M${x + 18} ${y + 18} l22 22 M${x + 40} ${y + 18} l-22 22" stroke="#B8C6D6" stroke-width="3"/>` : ''}</g>`;
            if (ok) s += `<g class="${J ? 'k5-pop' : ''}" pointer-events="none"><path d="M${x + 29} ${y + 12} L${x + 48} ${y + 46} L${x + 10} ${y + 46}Z" fill="#4FBF8A" stroke="#1E9C70" stroke-width="2"/></g>`; } });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id[1], j = +id[2]; st.t = id; k5Mk(st);
        if (imp(i, j)) return { bad: `เป็นไปไม่ได้ — รูปสามเหลี่ยมด้านเท่ามีมุม 60° ทุกมุม จึงไม่มี${K6T_AS[RA[i]]}` };
        if (i !== ri) return { bad: `แถว${K6T_AS[RA[i]]} ต้อง${T6_AW[RA[i]]} — รูปนี้มีมุม ${A.map(v => v + '°').join(' ')}` };
        if (j !== ci) return { bad: `คอลัมน์${K6T_SS[CS[j]]} ต้อง${T6_SW[CS[j]]} — ดูมุมที่เท่ากัน (มุมเท่ากัน ด้านตรงข้ามก็ยาวเท่ากัน)` };
        st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => `c${ri}${ci}`, solve(st) { st.t = `c${ri}${ci}`; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! มุม ${A.join('°, ')}° → รูปสามเหลี่ยม${K6T_AS[ta]}${K6T_SS[ts]}` }; },

  /* 804 ฐาน มุมยอด มุมที่ฐาน ด้านประกอบมุมยอด */
  c6tPart: (_i, _b, _m, r) => { const lv = r.lv || 0, [B, C] = pick([[60, 70], [50, 80], [65, 45], [70, 50], [55, 75], [45, 65], [75, 60]]), rot = lv ? pick([-120, -70, 60, 110, 180]) : 0;
    const P = k6tFit(k6tRot(t6fromAngles(B, C, 300, 300, 0), rot), 80, 104, 260, 172), L = shuffle(pick(K6T_NM)), sn = k => [L[k], L[(k + 1) % 3]].sort().join('');
    const TASK = lv === 2 ? ['apex', 'bases', 'sides'] : [pick(['apex', 'bases', 'sides'])], REQ = { apex: ['v0'], bases: ['v1', 'v2'], sides: ['s0', 's2'] }, ASK = { apex: 'แตะมุมยอด', bases: 'แตะมุมที่ฐานทั้งสองมุม', sides: 'แตะด้านประกอบมุมยอดทั้งสองด้าน' };
    const S = lv === 0 ? k6tOT(sn(1), [sn(0), sn(2)]) : lv === 1 ? k6tOT('มุม ' + L[0], ['มุม ' + L[1], 'มุม ' + L[2]]) : k6tOT(`${sn(0)} และ ${sn(2)}`, [`${sn(0)} และ ${sn(1)}`, `${sn(1)} และ ${sn(2)}`]);
    const BAD = { apex: { v: 'มุมนี้อยู่ที่ปลายฐาน เป็นมุมที่ฐาน — มุมยอดอยู่ตรงข้ามกับฐาน', s: 'แตะที่มุม (จุดยอด) ไม่ใช่ด้าน' }, bases: { v: 'มุมนี้อยู่ตรงข้ามฐาน เป็นมุมยอด — มุมที่ฐานอยู่ที่ปลายฐานทั้งสองข้าง', s: 'แตะที่มุม ไม่ใช่ด้าน' }, sides: { s: 'ด้านนี้คือฐาน — ด้านประกอบมุมยอดคือ 2 ด้านที่มาพบกันที่มุมยอด', v: 'แตะที่ด้าน (เส้น) ไม่ใช่มุม' } };
    return { ready: false, init(st) { st.t = ''; st.ph = 0; st.on = []; st.got = []; },
      ask: st => st.done ? `ฐาน ${sn(1)} · มุมยอด ${L[0]} · ด้านประกอบมุมยอด ${sn(0)} และ ${sn(2)}` : !st.ready ? `${ASK[TASK[st.ph]]} (ด้านสีฟ้าหนาคือฐาน)` : lv === 0 ? 'ด้านใดเป็นฐาน' : lv === 1 ? 'มุมยอดคือมุมใด' : 'ด้านประกอบมุมยอดคือข้อใด',
      hint: st => !st.ready ? { apex: 'มุมยอด = มุมที่อยู่ตรงข้ามกับฐาน', bases: 'มุมที่ฐาน = มุมที่ปลายทั้งสองข้างของฐาน', sides: 'ด้านประกอบมุมยอด = 2 ด้านที่เป็นแขนของมุมยอด' }[TASK[st.ph]] : 'ดูชื่อตัวอักษรที่มุมของรูป',
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), have = id => st.got.includes(id) || st.on.includes(id) || (st.ready && TASK.some(t => REQ[t].includes(id)));
        s += k6tPoly(P, '#F3F8FD', '#7890AC', 2.5) + k6tSeg(P[1], P[2], '#3D7CC9', 7) + k6tSL(P, 1, 'ฐาน', { c: '#245A9C', th: 1, d: 18 });
        [0, 2].forEach(k => { if (have('s' + k)) s += k6tSeg(P[k], P[(k + 1) % 3], '#1E9C70', 6, J && st.on.concat(st.got).slice(-1)[0] === 's' + k ? ' class="k5-in"' : ''); else if (st.t === 's' + k) s += k6tSeg(P[k], P[(k + 1) % 3], '#E5487A', 5); });
        if (st.t === 's1') s += k6tSeg(P[1], P[2], '#E5487A', 4);
        [0, 1, 2].forEach(i => { if (have('v' + i)) s += k6tAng(P, i, { r: 22, c: i ? '#F08A24' : '#E5487A', fill: i ? '#FDE7CC' : '#FCD7E3', noSq: 1 }); else if (st.t === 'v' + i) s += `<circle cx="${k6tF(P[i][0])}" cy="${k6tF(P[i][1])}" r="14" fill="none" stroke="#E5487A" stroke-width="3"/>`; s += k6tVL(P, i, L[i]); });
        if (!st.ready) { [0, 1, 2].forEach(k => { s += k6tHit('s' + k, P[k], P[(k + 1) % 3], 30); }); [0, 1, 2].forEach(i => { s += k6tDot('v' + i, P[i], 24); }); }
        const done = id => st.got.includes(id), rows = [['ฐาน', sn(1), true, 'ด้านสีฟ้า'], ['มุมยอด', 'มุม ' + L[0], done('v0')], ['มุมที่ฐาน', `มุม ${L[1]}, ${L[2]}`, done('v1') && done('v2')], ['ด้านประกอบ', `${sn(0)}, ${sn(2)}`, done('s0') && done('s2')]];
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF'); rows.forEach(([a, b, ok, pre], i) => { s += ad1T(416, 100 + i * 56, a, { s: 13, c: '#5B3FB8', a: 'start', th: 1 }) + ad1T(578, 124 + i * 56, st.done ? b : pre || (ok ? '✓ แตะแล้ว' : '?'), { s: 15, c: st.done || ok ? (i ? '#1E9C70' : '#245A9C') : pre ? '#3D7CC9' : '#B8C6D6', a: 'end', th: 1 }); });
        return s; },
      tap(id, st) { if (st.ready) return; const need = REQ[TASK[st.ph]]; if (st.on.includes(id)) return; st.t = id; if (!need.includes(id)) return { bad: BAD[TASK[st.ph]][id[0]] };
        st.on.push(id); k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === need.length) { st.got.push(...st.on); st.on = []; st.ph++; if (st.ph === TASK.length) st.ready = true; } },
      key: st => REQ[TASK[st.ph]].find(x => !st.on.includes(x)), solve(st) { st.got = TASK.flatMap(t => REQ[t]); st.on = []; st.ph = TASK.length; st.ready = true; },
      steps: [S], dots: () => [], doneMsg: () => `ถูกต้อง! ฐาน ${sn(1)} มุมยอด ${L[0]} มุมที่ฐาน ${L[1]} และ ${L[2]}` }; },

  /* 805 ตามหาส่วนสูง */
  c6tHigh: (_i, _b, _m, r) => { const lv = r.lv || 0, Y = k6tPy(pick(lv === 2 ? K6T_OUT : K6T_IN)), out = Y.dl > 0, mx = out ? (Y.dl + Y.dr) / 2 : Math.abs(Y.dl) > Y.dr ? Y.dl * .65 : Y.dr * .65, rot = lv === 1 ? pick([-32, 28, 180]) : 0;
    const Q = k6tFit(k6tRot([[0, -Y.h], [Y.dl, 0], [Y.dr, 0], [0, 0], [mx, 0]], rot), 70, 86, 460, 210), [Ap, Bv, Cv, F, M] = Q, T = [Ap, Bv, Cv], G = k6tG(T);
    const LBL = { h: Y.h, l: Y.l, r: Y.r }, SEG = { h: F, m: M, l: Bv, r: Cv };
    return { ready: false, init(st) { st.t = ''; },
      ask: st => st.done ? `ส่วนสูงยาว ${Y.h} ซม. ตั้งฉากกับฐาน` : !st.ready ? 'ส่วนสูงที่คู่กับฐาน (ด้านสีฟ้า) คือเส้นใด — แตะเส้นนั้น' : 'ส่วนสูงของรูปนี้ยาวกี่เซนติเมตร',
      hint: st => !st.ready ? `ส่วนสูง = เส้นที่ลากจากมุมยอดมาตั้งฉาก (90°) กับฐาน${out ? ' หรือแนวต่อของฐาน — อาจอยู่นอกรูปก็ได้' : ''}` : 'อ่านความยาวของเส้นที่ตั้งฉากกับฐาน ไม่ใช่ด้านของรูป',
      draw(st) { let s = k6Bg(false) + k5Card(30, 62, 540, 252, '#C9B4F2', '#fff'); const J = k5J(st);
        s += k6tPoly(T, '#E3F0FB', '#7890AC', 2.5) + k6tSeg(Bv, Cv, '#3D7CC9', 6) + k6tSL(T, 1, 'ฐาน', { G, th: 1, d: 18 });
        if (out) s += k6tSeg(Bv, F, '#3D7CC9', 2.2, ' stroke-dasharray="5 5"');
        ['m', 'h'].forEach(k => { const ok = st.ready && k === 'h', bad = st.t === k; s += k6tSeg(Ap, SEG[k], ok ? '#1E9C70' : bad ? '#E5487A' : '#7B61C9', ok ? 4.5 : 3, ` stroke-dasharray="8 5"${ok && J ? ' class="k5-in"' : ''}`); });
        ['l', 'r'].forEach(k => { if (st.t === k) s += k6tSeg(Ap, SEG[k], '#E5487A', 4.5); });
        if (st.ready) { const u = k6tU(F, Ap), v = k6tU(F, Bv[0] === F[0] && Bv[1] === F[1] ? Cv : Bv), q = 12; s += `<path d="M${k6tF(F[0] + u[0] * q)} ${k6tF(F[1] + u[1] * q)} L${k6tF(F[0] + (u[0] + v[0]) * q)} ${k6tF(F[1] + (u[1] + v[1]) * q)} L${k6tF(F[0] + v[0] * q)} ${k6tF(F[1] + v[1] * q)}" fill="none" stroke="#1E9C70" stroke-width="2.4"/>`;
          ['h', 'l', 'r'].forEach(k => { const B2 = SEG[k], m = [(Ap[0] + B2[0]) / 2, (Ap[1] + B2[1]) / 2], uu = k6tU(Ap, B2), sg = k === 'h' ? ((M[0] - F[0]) * -uu[1] + (M[1] - F[1]) * uu[0] > 0 ? -1 : 1) : (m[0] - G[0]) * -uu[1] + (m[1] - G[1]) * uu[0] > 0 ? 1 : -1, nr = [-uu[1] * sg, uu[0] * sg]; s += k6tTx(m[0] + nr[0] * 22, m[1] + nr[1] * 22 + 5, LBL[k] + ' ซม.', { s: 14, c: k === 'h' ? '#1E9C70' : '#245A9C', th: 1 }); }); }
        s += `<circle cx="${k6tF(Ap[0])}" cy="${k6tF(Ap[1])}" r="6" fill="#E5487A"/>`;
        if (!st.ready) ['l', 'r', 'm', 'h'].forEach(k => { s += k6tHit(k, Ap, SEG[k], 26, k === 'h' || k === 'm' ? 16 : 20); });
        return s; },
      tap(id, st) { if (st.ready) return; st.t = id; k5Mk(st); if (id === 'm') return { bad: `เส้นนี้ไม่ตั้งฉากกับฐาน — ส่วนสูงต้องทำมุม 90° กับฐาน${out ? ' (ส่วนสูงอาจอยู่นอกรูป)' : ''}` };
        if (id !== 'h') return { bad: 'นี่คือด้านของรูปสามเหลี่ยม ไม่ได้ตั้งฉากกับฐาน — หาเส้นที่ตั้งฉากกับฐาน' }; st.ready = true; sfx.pop && sfx.pop(7); },
      key: () => 'h', solve(st) { st.t = 'h'; st.ready = true; },
      steps: [k6tOI(Y.h, [Y.l, Y.r, Y.b])], dots: () => [], doneMsg: () => `ถูกต้อง! ส่วนสูงยาว ${Y.h} ซม. (ด้าน ${Y.l} ซม. และ ${Y.r} ซม. ไม่ใช่ส่วนสูง)` }; },

  /* 806 ฉีกมุมทั้งสามไปเรียงบนเส้นตรง */
  c6tSum: (_i, _b, _m, r) => { const lv = r.lv || 0; let A, hid;
    if (lv === 0) { let b, c; do { b = rnd(35, 85); c = rnd(30, 100); } while (180 - b - c < 25 || Math.abs(180 - b - c - 90) < 4); A = [180 - b - c, b, c]; hid = [rnd(0, 2)]; }
    else if (lv === 1) { const ap = pick([30, 40, 50, 70, 80, 100, 120]); A = [ap, (180 - ap) / 2, (180 - ap) / 2]; hid = [1, 2]; }
    else { const bs = pick([35, 40, 55, 65, 70, 75]); A = [180 - 2 * bs, bs, bs]; hid = [0]; }
    const P = k6tFit(t6fromAngles(A[1], A[2], 300, 300, 0), 56, 96, 312, 190), COL = ['#F7B7CC', '#FFD98A', '#A8D8F5'], x = hid[0], kn = A.filter((_, k) => !hid.includes(k));
    const S = lv === 0 ? k6tOI(A[x], [180 - kn[0], kn[0] + kn[1], A[x] + 10]) : lv === 1 ? k6tOI(A[1], [180 - A[0], A[0], A[1] + 10]) : k6tOI(A[0], [180 - A[1], 90 - A[1], A[0] + 10]);
    return { ready: false, init(st) { st.on = []; },
      ask: st => st.done ? `มุมทั้งสาม ${A.join('° + ')}° = 180°` : !st.ready ? 'แตะมุมทั้งสามของรูปสามเหลี่ยม ฉีกไปเรียงต่อกันบนเส้นตรง' : lv === 0 ? 'มุม ? มีขนาดกี่องศา' : lv === 1 ? `รูปสามเหลี่ยมหน้าจั่ว มุมยอด ${A[0]}° มุมที่ฐานแต่ละมุมกี่องศา` : `รูปสามเหลี่ยมหน้าจั่ว มุมที่ฐาน ${A[1]}° มุมยอดกี่องศา`,
      hint: st => !st.ready ? 'แตะมุมที่ยังอยู่ในรูปให้ครบ 3 มุม' : lv === 0 ? `180 − ${kn[0]} − ${kn[1]}` : lv === 1 ? `(180 − ${A[0]}) ÷ 2` : `180 − ${A[1]} − ${A[1]}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), lab = k => hid.includes(k) && !st.done && !(st.step > 0) ? '?' : A[k] + '°';
        s += k6tPoly(P, '#F3F8FD', '#245A9C', 2.6);
        [0, 1, 2].forEach(k => { const on = st.on.includes(k); s += on ? k6tAng(P, k, { r: 30, c: '#B8C6D6', fill: '#fff', a: ' stroke-dasharray="4 3"' }) : `<g data-t="c${k}" class="ad1-tap">${k6tAng(P, k, { r: 30, c: '#7B61C9', fill: COL[k], t: lab(k), tc: '#2B2550', s: 14 })}<circle cx="${k6tF(P[k][0])}" cy="${k6tF(P[k][1])}" r="30" fill="#fff" fill-opacity=".01"/></g>`; });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF') + k5Line(497, 92, 'เรียงมุมต่อกัน', 14, '#5B3FB8'); const cx = 497, cy = 236, R = 72;
        s += `<path d="M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="#C9D6E4" stroke-width="2" stroke-dasharray="5 4"/><path d="M414 ${cy} H580" stroke="#2B2550" stroke-width="3"/>`;
        let a0 = 0; st.on.forEach((k, n) => { const a1 = a0 + A[k], p = t => [cx + R * Math.cos(t * Math.PI / 180), cy - R * Math.sin(t * Math.PI / 180)], q0 = p(a0), q1 = p(a1), m = (a0 + a1) / 2, lp = [cx + 48 * Math.cos(m * Math.PI / 180), cy - 48 * Math.sin(m * Math.PI / 180)];
          s += `<g class="${J && n === st.on.length - 1 ? 'k5-pop' : ''}"><path d="M${cx} ${cy} L${k6tF(q0[0])} ${k6tF(q0[1])} A${R} ${R} 0 0 0 ${k6tF(q1[0])} ${k6tF(q1[1])}Z" fill="${COL[k]}" stroke="#7B61C9" stroke-width="2"/>${k6tTx(lp[0], lp[1] + 5, lab(k), { s: 13 })}</g>`; a0 = a1; });
        if (st.ready) s += k5Line(497, 274, 'รวมกันเป็นเส้นตรง', 13, '#1E9C70') + k5Line(497, 298, '= 180°', 16, '#1E9C70');
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (st.on.includes(k)) return; st.on.push(k); k5Mk(st); sfx.pop && sfx.pop(4 + st.on.length); if (st.on.length === 3) st.ready = true; },
      key: st => 'c' + [0, 1, 2].find(k => !st.on.includes(k)), solve(st) { st.on = [0, 1, 2]; st.ready = true; },
      steps: [S], onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${A.join(' + ')} = 180` }; },

  /* 807 สร้างด้วยวงเวียน: ด้าน ด้าน ด้าน */
  c6tSSS: (_i, _b, _m, r) => { const lv = r.lv || 0, GOOD = [[6, 5, 4], [7, 5, 4], [8, 6, 5], [6, 6, 5], [7, 7, 7], [8, 5, 5], [7, 6, 3], [9, 7, 6], [6, 4, 4]], BAD = [[8, 3, 4], [9, 4, 4], [10, 3, 5], [9, 2, 5], [8, 2, 5]], EQ = [[8, 3, 5], [9, 4, 5], [7, 3, 4], [10, 4, 6]], DEC = [[6.5, 4.5, 3], [7.5, 5, 3.5], [5.5, 4, 3.5]];
    const [c, a, b] = pick(lv === 0 ? GOOD : lv === 1 ? (Math.random() < .5 ? GOOD : BAD) : (Math.random() < .5 ? EQ : DEC)), ok = a + b > c + 1e-9, eq = Math.abs(a + b - c) < 1e-9, N = k6tN;
    const thB = ok ? Math.acos((a * a + c * c - b * b) / (2 * a * c)) : 0, k = ok ? Math.min(300 / c, 168 / (a * Math.sin(thB))) : 300 / c, Bx = 210 - c * k / 2, By = 278, Cx = Bx + c * k, Ap = [Bx + a * k * Math.cos(thB), By - a * k * Math.sin(thB)], ty = k6tTyS([c, a, b]);
    const ORD = ['base', 'arcB', 'arcC', 'join'], POS = shuffle([0, 1, 2, 3]), TXT = { base: `ลากฐาน BC ${N(c)} ซม.`, arcB: `กางวงเวียน ${N(a)} ซม. จาก B`, arcC: `กางวงเวียน ${N(b)} ซม. จาก C`, join: 'ลาก AB และ AC' };
    const S = [ok ? k6tOT(`ได้ เพราะ ${N(a)} + ${N(b)} มากกว่า ${N(c)}`, ['ไม่ได้ เพราะด้านยาวไม่เท่ากัน', `ไม่ได้ เพราะ ${N(c)} ยาวที่สุด`]) : k6tOT(`ไม่ได้ เพราะ ${N(a)} + ${N(b)} ${eq ? 'เท่ากับ' : 'น้อยกว่า'} ${N(c)}`, ['ได้ เพราะมีด้านครบ 3 ด้าน', `ได้ เพราะ ${N(c)} มากกว่า ${N(a)}`])];
    if (ok) S.push(k6tOT(T6_S[ty], Object.values(T6_S).filter(v => v !== T6_S[ty])));
    return { ready: false, init(st) { st.d = {}; st.t = ''; },
      ask: st => st.done ? (ok ? `สร้างได้ — ${T6_S[ty]}` : `สร้างไม่ได้ — ส่วนโค้งไม่ตัดกันเหนือฐาน`) : !st.ready ? `สร้าง △ABC ด้าน BC ${N(c)} · AB ${N(a)} · AC ${N(b)} ซม. — แตะปุ่มตามลำดับการสร้าง` : st.step === 0 ? 'สร้างรูปสามเหลี่ยมนี้ได้หรือไม่' : 'รูปที่ได้เป็นรูปสามเหลี่ยมชนิดใด (ตามความยาวด้าน)',
      hint: st => !st.ready ? 'ลากฐานก่อน → เขียนส่วนโค้งจากปลายฐานทั้งสอง → ลากด้านไปจุดที่ส่วนโค้งตัดกัน' : st.step === 0 ? `ด้านสั้นสองด้านรวมกัน ${N(a)} + ${N(b)} = ${N(a + b)} เทียบกับ ${N(c)}` : `ด้าน ${N(c)}, ${N(a)}, ${N(b)} ซม.`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), d = st.d;
        if (d.base) s += k6tSeg([Bx, By], [Cx, By], '#245A9C', 4, J && st.last === 'base' ? ' class="k5-growx"' : '') + k6tTx(Bx, By + 22, 'B', { s: 15, c: '#5B3FB8' }) + k6tTx(Cx, By + 22, 'C', { s: 15, c: '#5B3FB8' }) + k6tTx((Bx + Cx) / 2, By + 22, N(c) + ' ซม.', { s: 13, c: '#245A9C', th: 1 });
        const deg = thB * 180 / Math.PI, thC = ok ? Math.acos((b * b + c * c - a * a) / (2 * b * c)) * 180 / Math.PI : 0;
        if (d.arcB) s += k6tArcP(Bx, By, a * k, ok ? Math.max(0, deg - 22) : 0, ok ? deg + 22 : 75, 1, J && st.last === 'arcB' ? ' class="k5-in"' : '') + `<circle cx="${k6tF(Bx)}" cy="${By}" r="4" fill="#7B61C9"/>`;
        if (d.arcC) s += k6tArcP(Cx, By, b * k, ok ? Math.max(0, thC - 22) : 0, ok ? thC + 22 : 75, -1, J && st.last === 'arcC' ? ' class="k5-in"' : '') + `<circle cx="${k6tF(Cx)}" cy="${By}" r="4" fill="#7B61C9"/>`;
        if (d.arcB && d.arcC && ok) s += `<circle cx="${k6tF(Ap[0])}" cy="${k6tF(Ap[1])}" r="5" fill="#E5487A"/>` + k6tTx(Ap[0], Ap[1] - 12, 'A', { s: 15, c: '#E5487A' });
        if (d.arcB && d.arcC && !ok) s += k6tTx(210, 120, eq ? 'ส่วนโค้งพบกันบนฐาน' : 'ส่วนโค้งไม่ตัดกัน', { s: 15, c: '#E5487A', th: 1 }) + (eq ? `<circle cx="${k6tF(Bx + a * k)}" cy="${By}" r="5" fill="#E5487A"/>` : '');
        if (d.join) s += `<g class="${J && st.last === 'join' ? 'k5-in' : ''}">${k6tSeg([Bx, By], Ap, '#1E9C70', 3.5)}${k6tSeg([Cx, By], Ap, '#1E9C70', 3.5)}${k6tTx((Bx + Ap[0]) / 2 - 16, (By + Ap[1]) / 2, N(a), { s: 13, c: '#1E9C70' })}${k6tTx((Cx + Ap[0]) / 2 + 16, (By + Ap[1]) / 2, N(b), { s: 13, c: '#1E9C70' })}</g>`;
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF'); ORD.forEach((id, i) => { s += k6tBtn(id, 412, 72 + POS[i] * 59, 170, 50, st.ready && !d[id] ? 'ไม่มีจุด A ลากไม่ได้' : TXT[id], d[id] || st.ready, st.t === id ? '#E5487A' : '#2F7BC0', 13); });
        return s; },
      tap(id, st) { if (st.ready || st.d[id]) return; st.t = id; if (id !== 'base' && !st.d.base) return { bad: 'ต้องลากฐาน BC ก่อน แล้วจึงใช้วงเวียนที่ปลายฐาน' };
        if (id === 'join' && !(st.d.arcB && st.d.arcC)) return { bad: 'เขียนส่วนโค้งจาก B และจาก C ก่อน — จุดที่ส่วนโค้งตัดกันคือจุด A' };
        st.d[id] = true; st.last = id; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5); if (st.d.join || (st.d.arcB && st.d.arcC && !ok)) st.ready = true; },
      key: st => ORD.find(x => !st.d[x]), solve(st) { ORD.forEach(x => { if (ok || x !== 'join') st.d[x] = true; }); st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => ok ? `ถูกต้อง! ${N(a)} + ${N(b)} > ${N(c)} จึงสร้างได้` : `ถูกต้อง! ${N(a)} + ${N(b)} ${eq ? '=' : '<'} ${N(c)} ส่วนโค้งไม่ตัดกันเหนือฐาน จึงสร้างไม่ได้` }; },

  /* 808 สร้างด้วยโปรแทรกเตอร์: ด้าน มุม ด้าน */
  c6tSAS: (_i, _b, _m, r) => { const lv = r.lv || 0; let th, a, c, An;
    for (let t = 0; t < 80; t++) { th = lv === 2 ? pick([60, 90, 120]) : pick([40, 50, 60, 70, 90, 100, 110, 120]); a = rnd(4, 8); c = lv === 2 ? a : lv === 1 && Math.random() < .5 ? a : rnd(3, 7);
      const Ax = c * Math.cos(th * Math.PI / 180), Ay = c * Math.sin(th * Math.PI / 180), Pm = [[Ax, -Ay], [0, 0], [a, 0]]; An = [0, 1, 2].map(i => t6ang(Pm[(i + 2) % 3], Pm[i], Pm[(i + 1) % 3]));
      if (An.every(v => Math.abs(v - 90) < .6 || Math.abs(v - 90) >= 8) && An.every(v => v > 14) && (c * Math.sin(th * Math.PI / 180)) / (Math.max(a, a - Ax, Ax) - Math.min(0, Ax)) > .3) break; }
    const rd = th * Math.PI / 180, Pm = [[c * Math.cos(rd), -c * Math.sin(rd)], [0, 0], [a, 0]], xs = [0, a, Pm[0][0]], k = Math.min(290 / (Math.max(...xs) - Math.min(...xs)), 160 / (c * Math.sin(rd))), By = 282, Bx = 212 - (Math.max(...xs) + Math.min(...xs)) / 2 * k;
    const B = [Bx, By], C = [Bx + a * k, By], Ap = [Bx + Pm[0][0] * k, By + Pm[0][1] * k], b = Math.hypot(a - Pm[0][0], Pm[0][1]), tyA = k6tTyA(An), tyS = k6tTyS([a, b, c]);
    const ORD = ['base', 'ang', 'len', 'join'], POS = shuffle([0, 1, 2, 3]), TXT = { base: `ลากฐาน BC ${a} ซม.`, ang: `วัดมุม B ให้ได้ ${th}°`, len: `วัด BA ยาว ${c} ซม.`, join: 'ลาก AC' };
    const SA = k6tOT(T6_A[tyA], Object.values(T6_A).filter(v => v !== T6_A[tyA])), SS = k6tOT(T6_S[tyS], Object.values(T6_S).filter(v => v !== T6_S[tyS])), S = lv === 0 ? [SA] : lv === 1 ? [SS] : [SA, SS];
    return { ready: false, init(st) { st.d = {}; st.t = ''; },
      ask: st => st.done ? `${T6_A[tyA]} และเป็น${T6_S[tyS]}` : !st.ready ? `สร้าง △ABC: BC ${a} ซม. · มุม B ${th}° · BA ${c} ซม. — แตะปุ่มตามลำดับการสร้าง` : S[st.step] === SA ? 'รูปที่ได้เป็นรูปสามเหลี่ยมชนิดใด (ตามขนาดของมุม)' : 'รูปที่ได้เป็นรูปสามเหลี่ยมชนิดใด (ตามความยาวด้าน)',
      hint: st => !st.ready ? 'ลากฐาน → ใช้โปรแทรกเตอร์สร้างมุมที่ B → วัดความยาวบนแขนของมุมได้จุด A → ลาก AC' : S[st.step] === SA ? `มุมของรูปประมาณ ${An.map(v => Math.round(v) + '°').join(', ')}` : `ด้าน BC ${a} ซม. · BA ${c} ซม.${a === c ? ' ยาวเท่ากัน' : ''}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), d = st.d, an = cl => J && st.last === cl ? ' class="k5-in"' : '';
        if (d.base) s += k6tSeg(B, C, '#245A9C', 4, an('base')) + k6tTx(B[0], By + 22, 'B', { s: 15, c: '#5B3FB8' }) + k6tTx(C[0], By + 22, 'C', { s: 15, c: '#5B3FB8' }) + k6tTx((B[0] + C[0]) / 2, By + 22, a + ' ซม.', { s: 13, c: '#245A9C', th: 1 });
        if (d.ang) { const L = c * k + 34; s += (!d.join ? k6tProt(Bx, By, th) : '') + k6tSeg(B, [Bx + L * Math.cos(rd), By - L * Math.sin(rd)], '#7B61C9', 2.5, ' stroke-dasharray="7 5"' + (J && st.last === 'ang' ? ' class="k5-in"' : '')); }
        if (d.len) s += `<g${an('len')}><circle cx="${k6tF(Ap[0])}" cy="${k6tF(Ap[1])}" r="5" fill="#E5487A"/>${k6tTx(Ap[0] - 4, Ap[1] - 12, 'A', { s: 15, c: '#E5487A' })}</g>` + k6tSeg(B, Ap, '#1E9C70', 3.5) + k6tTx((Bx + Ap[0]) / 2 - 22, (By + Ap[1]) / 2, c + ' ซม.', { s: 13, c: '#1E9C70', th: 1 });
        if (d.join) s += k6tSeg(Ap, C, '#1E9C70', 3.5, an('join')) + k6tAng([Ap, B, C], 1, { r: 22, c: '#C98612', t: th + '°', s: 12 });
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF'); ORD.forEach((id, i) => { s += k6tBtn(id, 412, 72 + POS[i] * 59, 170, 50, TXT[id], d[id], st.t === id ? '#E5487A' : '#2F7BC0', 13.5); });
        return s; },
      tap(id, st) { if (st.ready || st.d[id]) return; st.t = id; const i = ORD.indexOf(id), miss = ORD.slice(0, i).find(x => !st.d[x]);
        if (miss) return { bad: { base: 'ต้องลากฐาน BC ก่อน', ang: 'ต้องสร้างมุม B ก่อน จึงรู้ทิศของด้าน BA', len: 'ยังไม่มีจุด A — วัดความยาว BA บนแขนของมุมก่อน' }[miss] };
        st.d[id] = true; st.last = id; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + i); if (id === 'join') st.ready = true; },
      key: st => ORD.find(x => !st.d[x]), solve(st) { ORD.forEach(x => { st.d[x] = true; }); st.ready = true; },
      steps: S, dots: () => [], doneMsg: () => `ถูกต้อง! มุม B ${th}° BC ${a} ซม. BA ${c} ซม. → ${T6_A[tyA]}${lv ? ` · ${T6_S[tyS]}` : ''}` }; },

  /* 809 สร้างจากด้าน 1 ด้านและมุม 2 มุม */
  c6tASA: (_i, _b, _m, r) => { const lv = r.lv || 0, imp = lv === 2 && Math.random() < .5, [be, ga] = pick(imp ? [[100, 85], [120, 70], [95, 95], [90, 90], [110, 75]] : [[40, 65], [50, 60], [35, 75], [45, 45], [60, 60], [30, 100], [110, 30], [55, 70], [40, 40]]), a = rnd(5, 8), al = 180 - be - ga, N = v => v;
    let B, C, Ap, k; if (!imp) { const AB = a * Math.sin(ga * Math.PI / 180) / Math.sin(al * Math.PI / 180), Ax = AB * Math.cos(be * Math.PI / 180), Ay = AB * Math.sin(be * Math.PI / 180), xs = [0, a, Ax]; k = Math.min(290 / (Math.max(...xs) - Math.min(...xs)), 170 / Ay); const Bx = 212 - (Math.max(...xs) + Math.min(...xs)) / 2 * k; B = [Bx, 282]; C = [Bx + a * k, 282]; Ap = [Bx + Ax * k, 282 - Ay * k]; }
    else { k = 200 / a; B = [112, 282]; C = [312, 282]; }
    const tyA = imp ? '' : k6tTyA([al, be, ga]), ORD = ['base', 'angB', 'angC', 'mark'], POS = shuffle([0, 1, 2, 3]), TXT = { base: `ลากฐาน BC ${a} ซม.`, angB: `สร้างมุม B = ${be}°`, angC: `สร้างมุม C = ${ga}°`, mark: 'จุดตัดของแขนมุม คือ A' };
    const S = []; if (lv === 2) S.push(imp ? k6tOT(`ไม่ได้ เพราะมุม B + มุม C = ${be + ga}° ไม่น้อยกว่า 180°`, ['ได้ เพราะมีฐานแล้ว', 'ได้ เพราะมีมุมครบ 2 มุม']) : k6tOT(`ได้ เพราะมุม B + มุม C = ${be + ga}° น้อยกว่า 180°`, ['ไม่ได้ เพราะมุม C ใหญ่เกินไป', 'ไม่ได้ เพราะไม่รู้ความยาว AB']));
    if (!imp) S.push(k6tOI(al, [be + ga, 180 - be, 90 - ga, al + 10])); if (lv === 1) S.push(k6tOT(T6_A[tyA], Object.values(T6_A).filter(v => v !== T6_A[tyA])));
    return { ready: false, init(st) { st.d = {}; st.t = ''; },
      ask: st => st.done ? (imp ? 'แขนของมุมไม่ตัดกัน จึงสร้างไม่ได้' : `มุม A = ${al}°`) : !st.ready ? `สร้าง △ABC: BC ${a} ซม. · มุม B ${be}° · มุม C ${ga}° — แตะปุ่มตามลำดับการสร้าง` : /ได้/.test(S[st.step].ans) ? 'สร้างรูปสามเหลี่ยมนี้ได้หรือไม่' : S[st.step].ans === String(al) ? 'มุม A มีขนาดกี่องศา' : 'รูปที่ได้เป็นรูปสามเหลี่ยมชนิดใด (ตามขนาดของมุม)',
      hint: st => !st.ready ? 'ลากฐาน → สร้างมุมที่ปลายฐานทั้งสอง → จุดที่แขนของมุมตัดกันคือ A' : /ได้/.test(S[st.step].ans) ? `${be} + ${ga} = ${be + ga} เทียบกับ 180` : S[st.step].ans === String(al) ? `180 − ${be} − ${ga}` : `มุม ${al}°, ${be}°, ${ga}°`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), d = st.d, an = cl => J && st.last === cl ? ' class="k5-in"' : '';
        if (d.base) s += k6tSeg(B, C, '#245A9C', 4, an('base')) + k6tTx(B[0], 304, 'B', { s: 15, c: '#5B3FB8' }) + k6tTx(C[0], 304, 'C', { s: 15, c: '#5B3FB8' }) + k6tTx((B[0] + C[0]) / 2, 304, a + ' ซม.', { s: 13, c: '#245A9C', th: 1 });
        const ray = (P0, ang, m, cl) => { const L = imp ? 170 : Math.hypot(Ap[0] - P0[0], Ap[1] - P0[1]) + 30; return k6tSeg(P0, [P0[0] + m * L * Math.cos(ang * Math.PI / 180), P0[1] - L * Math.sin(ang * Math.PI / 180)], '#7B61C9', 2.5, ' stroke-dasharray="7 5"' + an(cl)); };
        if (d.angB) s += (d.mark ? '' : k6tProt(B[0], B[1], be, 1, 40)) + ray(B, be, 1, 'angB'); if (d.angC) s += (d.mark ? '' : k6tProt(C[0], C[1], ga, -1, 40)) + ray(C, ga, -1, 'angC');
        if (imp && d.angB && d.angC) s += k6tTx(212, 110, be + ga === 180 ? 'แขนของมุมขนานกัน ไม่ตัดกัน' : 'แขนของมุมแยกออกจากกัน', { s: 15, c: '#E5487A', th: 1 });
        if (d.mark) s += `<g${an('mark')}>${k6tPoly([Ap, B, C], '#D9F2E7', '#1E9C70', 3)}${k6tAng([Ap, B, C], 0, { r: 18, c: '#E5487A', t: st.done || st.step > (lv === 2 ? 1 : 0) ? al + '°' : '?', s: 13 })}${k6tAng([Ap, B, C], 1, { r: 20, c: '#C98612', t: be + '°', s: 12 })}${k6tAng([Ap, B, C], 2, { r: 20, c: '#C98612', t: ga + '°', s: 12 })}${k6tTx(Ap[0], Ap[1] - 14, 'A', { s: 15, c: '#E5487A' })}</g>`;
        s += k5Card(404, 62, 186, 252, '#C9B4F2', '#FBF8FF'); ORD.forEach((id, i) => { s += k6tBtn(id, 412, 72 + POS[i] * 59, 170, 50, st.ready && !d[id] ? 'แขนมุมไม่ตัดกัน' : TXT[id], d[id] || st.ready, st.t === id ? '#E5487A' : '#2F7BC0', 13); });
        return s; },
      tap(id, st) { if (st.ready || st.d[id]) return; st.t = id; if (id !== 'base' && !st.d.base) return { bad: 'ต้องลากฐาน BC ก่อน แล้วจึงสร้างมุมที่ปลายฐาน' };
        if (id === 'mark' && !(st.d.angB && st.d.angC)) return { bad: 'สร้างมุม B และมุม C ก่อน — จุดที่แขนของมุมทั้งสองตัดกันคือ A' };
        st.d[id] = true; st.last = id; st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5); if (st.d.mark || (imp && st.d.angB && st.d.angC)) st.ready = true; },
      key: st => ORD.find(x => !st.d[x]), solve(st) { ORD.forEach(x => { if (!imp || x !== 'mark') st.d[x] = true; }); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => imp ? `ถูกต้อง! ${be}° + ${ga}° = ${be + ga}° ไม่น้อยกว่า 180° จึงสร้างไม่ได้` : `ถูกต้อง! มุม A = 180° − ${be}° − ${ga}° = ${al}°` }; },

  /* 810 พาเยติเดินรอบภูเขา */
  c6tPer: (_i, _b, _m, r) => { const lv = r.lv || 0; let S;
    if (lv === 1) { if (Math.random() < .3) { const s = rnd(5, 15); S = [s, s, s]; } else { const e = rnd(6, 15); let b; do b = rnd(4, 2 * e - 3); while (b === e); S = shuffle([e, e, b]); } }
    else for (let t = 0; t < 60; t++) { S = lv === 2 ? [0, 0, 0].map(() => rnd(30, 140) / 10) : [0, 0, 0].map(() => rnd(4, 18)); const q = S.slice().sort((x, y) => x - y); if (q[0] + q[1] > q[2] + 1 && new Set(S).size === 3) break; }
    const P = k6tFit(k6tSSS(S[1], S[2], S[0]), 66, 96, 296, 188), G = k6tG(P), tot = k6tF(S[0] + S[1] + S[2]), ty = k6tTyS(S), shown = [0, 1, 2].map(k => lv !== 1 || S.indexOf(S[k]) === k), hidSum = k6tF(S.filter((_, k) => shown[k]).reduce((x, y) => x + y, 0));
    const step = lv === 2 ? k5eO(k6tN(tot), [k6tN(tot + 1), k6tN(S[0] + S[1]), k6tN(tot * 2)]) : k6tOI(tot, [hidSum !== tot ? hidSum : tot - S[0], S[0] + S[1], tot + 2]);
    return { ready: false, init(st) { st.pos = 0; st.w = []; st.t = -1; },
      ask: st => st.done ? `ความยาวรอบรูป ${k6tN(tot)} ม.` : !st.ready ? 'พาเยติเดินรอบภูเขา — แตะด้านที่จะเดินต่อจากจุดที่ยืนอยู่ ให้ครบทุกด้าน' : 'เส้นทางรอบภูเขายาวรวมกี่เมตร (ความยาวรอบรูป)',
      hint: st => !st.ready ? 'เดินต่อจากจุดที่เยติยืน ไปตามด้านที่ยังไม่ได้เดิน' : lv === 1 ? `ขีดเหมือนกัน = ยาวเท่ากัน → ${S.join(' + ')}` : S.map(k6tN).join(' + '),
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        s += k6tPoly(P, '#DCEBFA', '#9CB4CC', 2.5) + `<path d="M${k6tF(P[0][0])} ${k6tF(P[0][1])} l-14 22 l28 0z" fill="#fff" opacity=".85"/>`;
        [0, 1, 2].forEach(k => { const A = P[k], B = P[(k + 1) % 3], w = st.w.includes(k); s += k6tSeg(A, B, w ? '#F08A24' : st.t === k ? '#E5487A' : '#C98A4B', w ? 6 : 4, w ? (J && st.w[st.w.length - 1] === k ? ' class="k5-in"' : '') : ' stroke-dasharray="9 6"');
          if (lv === 1) s += k6tTk(A, B, ty === 'scal' ? 0 : S.filter(v => v === S[k]).length > 1 ? 1 : 0, '#E5487A');
          s += k6tSL(P, k, shown[k] || w || st.ready ? `${k6tN(S[k])} ม.` : '', { G, c: shown[k] ? '#245A9C' : '#1E9C70', th: 1 }); if (!st.ready) s += k6tHit('s' + k, A, B); });
        s += `<circle cx="${k6tF(P[0][0])}" cy="${k6tF(P[0][1])}" r="7" fill="#E5487A"/>` + k6tTx(P[0][0] + 22, P[0][1] + 4, 'เริ่ม', { s: 12, c: '#E5487A', th: 1, a: 'start' });
        const Y = P[st.pos]; s += k6Yeti(k6tF(Y[0]), k6tF(Y[1] - 26), .55, '#FFFFFF', (J && st.w.length ? ' class="k5-in"' : ' class="p1-bob"') + ' pointer-events="none"');
        s += k6Panel(['เดินแล้ว', `${st.w.length} จาก 3 ด้าน`, st.ready ? 'ครบรอบแล้ว!' : '', st.ready && (st.step > 0 || st.done) ? `รวม ${k6tN(tot)} ม.` : ''], { c: ['', '', '#1E9C70', '#1E9C70'], gap: 36 });
        return s; },
      tap(id, st) { if (st.ready) return; const k = +id.slice(1); if (st.w.includes(k)) return; const e = [k, (k + 1) % 3]; st.t = k;
        if (!e.includes(st.pos)) return { bad: 'เยติต้องเดินต่อจากจุดที่ยืนอยู่ — แตะด้านที่ต่อจากตัวเยติ' };
        st.pos = e[0] === st.pos ? e[1] : e[0]; st.w.push(k); st.t = -1; k5Mk(st); sfx.pop && sfx.pop(4 + st.w.length); if (st.w.length === 3) st.ready = true; },
      key: st => 's' + [st.pos, (st.pos + 2) % 3].find(k => !st.w.includes(k)), solve(st) { st.w = [0, 1, 2]; st.pos = 0; st.ready = true; },
      steps: [step], onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${S.map(k6tN).join(' + ')} = ${k6tN(tot)} ม.` }; },

  /* 811 สร้างสี่เหลี่ยมผืนผ้าครอบรูปบนตาราง */
  c6tRect: (_i, _b, _m, r) => { const lv = r.lv || 0, u = 28; let b = rnd(4, 10), h = rnd(3, 7); if ((b * h) % 2 && lv < 2) b = b === 10 ? 9 : b + 1; if ((b * h) % 2 && lv < 2) h = h === 7 ? 6 : h + 1;
    const p = lv === 0 ? pick([0, b]) : rnd(1, b - 1), s0 = Math.floor((12 - b) / 2), X = i => 44 + (s0 + i) * u, Y = j => 272 - j * u, cm = lv === 2 ? 2 : 1;
    const need = [[0, h], [b, h]].filter(([i]) => i !== p), cand = [[0, h - 1], [b, h - 1], [-1, h], [b + 1, h], [p, h + 1], [b, h + 1], [0, h + 1]].filter(([i, j]) => j >= 0 && j <= 7 && s0 + i >= 0 && s0 + i <= 12 && !(i === p && j === h));
    const DOT = shuffle([...need, ...shuffle(cand.filter((c, i, A) => A.findIndex(d => d[0] === c[0] && d[1] === c[1]) === i)).slice(0, 4)]), RA = b * h * cm * cm, TA = RA / 2;
    const S = [k6tOI(RA, [b + h, 2 * (b + h) * cm, RA / 2, b * h * cm]), k6tOI(TA, [RA, TA + h * cm, b * h * cm * 2])];
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? `พื้นที่รูปสามเหลี่ยม = ½ × ${b * cm} × ${h * cm} = ${TA} ตร.ซม.` : !st.ready ? `สร้างสี่เหลี่ยมผืนผ้าครอบรูปสามเหลี่ยม — แตะจุดมุมที่ยังขาด ${need.length} จุด` : st.step === 0 ? 'สี่เหลี่ยมผืนผ้ามีพื้นที่กี่ตารางเซนติเมตร' : 'รูปสามเหลี่ยมมีพื้นที่กี่ตารางเซนติเมตร',
      hint: st => !st.ready ? 'มุมของสี่เหลี่ยมอยู่ตรงปลายฐาน และสูงเท่ากับยอดของรูปสามเหลี่ยม' : st.step === 0 ? `กว้าง ${b * cm} ซม. สูง ${h * cm} ซม. → ${b * cm} × ${h * cm}` : `รูปสามเหลี่ยมเป็นครึ่งหนึ่งของสี่เหลี่ยม → ${RA} ÷ 2`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st);
        for (let i = 0; i <= 12; i++) s += `<path d="M${44 + i * u} 76 V300" stroke="#E2EAF3" stroke-width="1"/>`; for (let j = 0; j <= 8; j++) s += `<path d="M44 ${76 + j * u} H380" stroke="#E2EAF3" stroke-width="1"/>`;
        const T = [[X(p), Y(h)], [X(0), Y(0)], [X(b), Y(0)]];
        if (st.ready) { s += `<rect class="${J && st.step === 0 ? 'k5-pop' : ''}" x="${X(0)}" y="${Y(h)}" width="${b * u}" height="${h * u}" fill="#FFF1DC" stroke="#F08A24" stroke-width="3" stroke-dasharray="8 5"/>`; if (p > 0 && p < b) s += `<path d="M${X(p)} ${Y(h)} V${Y(0)}" stroke="#F08A24" stroke-width="2" stroke-dasharray="5 4"/>`; }
        s += k6tPoly(T, st.ready ? '#B9E6CF' : '#CFE3F7', '#245A9C', 2.8);
        need.forEach(q => { if (st.on.some(o => o[0] === q[0] && o[1] === q[1]) && !st.ready) s += `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="7" fill="#F08A24"/>`; });
        if (!st.ready) DOT.forEach((q, i) => { const got = st.on.some(o => o[0] === q[0] && o[1] === q[1]); if (!got) s += `<g data-t="d${i}" class="ad1-tap"><circle cx="${X(q[0])}" cy="${Y(q[1])}" r="16" fill="#fff" fill-opacity=".01"/><circle cx="${X(q[0])}" cy="${Y(q[1])}" r="7" fill="${st.t === i ? '#E5487A' : '#fff'}" stroke="#7B61C9" stroke-width="2.5"/></g>`; });
        s += k6tTx((X(0) + X(b)) / 2, Y(0) + 22, `ฐาน ${b} ช่อง`, { s: 13, c: '#245A9C', th: 1 });
        const L = [lv === 2 ? '1 ช่อง ยาว 2 ซม.' : '1 ช่อง ยาว 1 ซม.', `ฐาน ${b * cm} ซม.`, `สูง ${h * cm} ซม.`, st.ready && (st.step > 0 || st.done) ? `สี่เหลี่ยม ${RA}` : '', st.done ? `สามเหลี่ยม ${TA}` : '']; s += k6Panel(L, { c: [lv === 2 ? '#C2410C' : '', '', '', '#F08A24', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1), q = DOT[i]; if (st.on.some(o => o[0] === q[0] && o[1] === q[1])) return; st.t = i;
        if (!need.some(n => n[0] === q[0] && n[1] === q[1])) return { bad: 'มุมของสี่เหลี่ยมผืนผ้าต้องอยู่ตรงปลายฐาน และสูงเท่ายอดของรูปสามเหลี่ยม' };
        st.on.push(q); st.t = -1; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === need.length) st.ready = true; },
      key: st => 'd' + DOT.findIndex(q => need.some(n => n[0] === q[0] && n[1] === q[1]) && !st.on.some(o => o[0] === q[0] && o[1] === q[1])), solve(st) { st.on = need.slice(); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${b * cm} × ${h * cm} = ${RA} → ครึ่งหนึ่ง = ${TA} ตร.ซม.` }; },

  /* 812 แตะฐานกับส่วนสูงที่คู่กัน แล้วใช้สูตร */
  c6tForm: (_i, _b, _m, r) => { const lv = r.lv || 0, Y = k6tPy(pick(lv === 2 ? K6T_OUT : K6T_IN)), out = Y.dl > 0, rot = lv === 1 ? pick([-30, 34, 180, 150]) : 0;
    const Q = k6tFit(k6tRot([[0, -Y.h], [Y.dl, 0], [Y.dr, 0], [0, 0]], rot), 60, 90, 320, 196), [Ap, Bv, Cv, F] = Q, T = [Ap, Bv, Cv], G = k6tG(T), A = Y.b * Y.h / 2, LEN = [Y.l, Y.b, Y.r];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `พื้นที่ = ½ × ${Y.b} × ${Y.h} = ${A} ตร.ซม.` : !st.ready ? 'จะหาพื้นที่ต้องใช้ฐานกับส่วนสูงที่คู่กัน — แตะฐาน และแตะส่วนสูง' : 'รูปสามเหลี่ยมนี้มีพื้นที่กี่ตารางเซนติเมตร',
      hint: st => !st.ready ? 'ส่วนสูง (เส้นประ) ตั้งฉากกับด้านใด ด้านนั้นคือฐาน' : `½ × ฐาน × สูง = ½ × ${Y.b} × ${Y.h}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready;
        s += k6tPoly(T, '#E3F0FB', '#245A9C', 2.6); if (out) s += k6tSeg(Bv, F, '#9CB4CC', 2, ' stroke-dasharray="5 5"');
        [0, 1, 2].forEach(k => { if (has('s' + k) && k === 1) s += k6tSeg(T[1], T[2], '#3D7CC9', 6, J && st.on.slice(-1)[0] === 's1' ? ' class="k5-in"' : ''); else if (st.t === 's' + k) s += k6tSeg(T[k], T[(k + 1) % 3], '#E5487A', 5); s += k6tSL(T, k, LEN[k] + ' ซม.', { G, th: 1, c: has('s1') && k === 1 ? '#3D7CC9' : '#245A9C' }); });
        s += k6tSeg(Ap, F, has('h') ? '#1E9C70' : st.t === 'h' ? '#E5487A' : '#7B61C9', has('h') ? 4.5 : 3, ' stroke-dasharray="8 5"');
        const u = k6tU(F, Ap), v = k6tU(F, out ? Cv : Bv), q = 11; s += `<path d="M${k6tF(F[0] + u[0] * q)} ${k6tF(F[1] + u[1] * q)} L${k6tF(F[0] + (u[0] + v[0]) * q)} ${k6tF(F[1] + (u[1] + v[1]) * q)} L${k6tF(F[0] + v[0] * q)} ${k6tF(F[1] + v[1] * q)}" fill="none" stroke="#7B61C9" stroke-width="2"/>`;
        const m = [(Ap[0] + F[0]) / 2, (Ap[1] + F[1]) / 2], w = [-u[1], u[0]], sg = (m[0] - G[0]) * w[0] + (m[1] - G[1]) * w[1] >= 0 || !out ? 1 : -1; s += k6tTx(m[0] + w[0] * 26 * sg, m[1] + w[1] * 26 * sg + 5, Y.h + ' ซม.', { s: 14, c: has('h') ? '#1E9C70' : '#7B61C9', th: 1 });
        if (!st.ready) { [0, 2, 1].forEach(k => { s += k6tHit('s' + k, T[k], T[(k + 1) % 3], 26, 20); }); s += k6tHit('h', Ap, F, 20, 16); }
        s += k6Panel(['พื้นที่สามเหลี่ยม', '= ½ × ฐาน × สูง', has('s1') ? `ฐาน = ${Y.b} ซม.` : 'ฐาน = ?', has('h') ? `สูง = ${Y.h} ซม.` : 'สูง = ?', st.done ? `= ${A} ตร.ซม.` : ''], { c: ['', '#5B3FB8', '#3D7CC9', '#1E9C70', '#1E9C70'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 's0' || id === 's2') return { bad: 'ด้านนี้ไม่ได้ตั้งฉากกับส่วนสูง (เส้นประ) — ฐานคือด้านที่ส่วนสูงลากมาตั้งฉาก' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === 2) st.ready = true; },
      key: st => ['s1', 'h'].find(x => !st.on.includes(x)), solve(st) { st.on = ['s1', 'h']; st.ready = true; },
      steps: [k6tOI(A, [Y.b * Y.h, Y.l * Y.h / 2, Y.b * Y.r / 2, Y.l * Y.r / 2, A + Y.h])], dots: () => [], doneMsg: () => `ถูกต้อง! ½ × ${Y.b} × ${Y.h} = ${A} ตร.ซม.` }; },

  /* 813 แถบรอบรูป หาด้านที่หายไป */
  c6tMiss: (_i, _b, _m, r) => { const lv = r.lv || 0; let S, kn, P0;
    if (lv === 0) { for (let t = 0; t < 60; t++) { S = [rnd(6, 20), rnd(6, 20), rnd(6, 20)]; const q = S.slice().sort((x, y) => x - y); if (q[0] + q[1] > q[2] + 1 && new Set(S).size === 3) break; } kn = [0, 1]; }
    else { const [e, b, h] = pick([[5, 6, 4], [10, 12, 8], [13, 10, 12], [15, 18, 12], [17, 16, 15], [13, 24, 5], [10, 16, 6], [15, 24, 9], [20, 24, 16], [20, 32, 12], [25, 14, 24]]); S = [e, b, e]; P0 = h; kn = lv === 1 ? [1] : [0, 2]; }
    const tot = S[0] + S[1] + S[2], hh = P0 || 0, unk = [0, 1, 2].filter(k => !kn.includes(k)), TAG = [...kn.map(k => ({ id: 't' + k, k, v: S[k] })), ...(lv ? [{ id: 'tx', v: hh, fake: 1 }] : [{ id: 'tp', v: tot, fake: 2 }])], POS = shuffle(range(0, TAG.length - 1));
    const P = k6tFit(k6tSSS(S[1], S[2], S[0]), 78, 84, 214, 136), G = k6tG(P), H0 = [(P[1][0] + P[2][0]) / 2, P[1][1]];
    const ST = lv === 0 ? [k6tOI(S[2], [tot - S[0], S[0] + S[1], S[2] + 2])] : lv === 1 ? [k6tOI(tot - S[1], [tot + S[1], tot - S[1] - hh, S[0]]), k6tOI(S[0], [tot - S[1], (tot - S[1]) * 2, S[0] + 2])] : [k6tOI(2 * S[0], [S[0], tot - S[0], 2 * S[0] + hh]), k6tOI(S[1], [tot - S[0], tot - 2 * S[0] - hh, S[1] + 2])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `ด้านที่หายไปยาว ${unk.map(k => S[k]).join(' ม. และ ')} ม.` : !st.ready ? `รั้วรอบสวนรูปสามเหลี่ยม${lv ? 'หน้าจั่ว' : ''}ยาวรวม ${tot} ม. — แตะป้ายความยาวด้านที่รู้ ไปวางบนแถบ` : lv === 0 ? 'ด้านที่หายไปยาวกี่เมตร' : lv === 1 ? (st.step === 0 ? 'ด้านที่ยาวเท่ากันสองด้าน รวมกันยาวกี่เมตร' : 'ด้านที่ยาวเท่ากันแต่ละด้านยาวกี่เมตร') : (st.step === 0 ? 'ด้านที่ยาวเท่ากันสองด้าน รวมกันยาวกี่เมตร' : 'ฐานยาวกี่เมตร'),
      hint: st => !st.ready ? (lv ? 'ส่วนสูงไม่ใช่ด้านของรูป ไม่นำมาคิดความยาวรอบรูป' : 'แตะป้ายด้านที่รู้ความยาว (ความยาวรอบรูปคือทั้งแถบ)') : lv === 0 ? `${tot} − ${S[0]} − ${S[1]}` : lv === 1 ? (st.step === 0 ? `${tot} − ${S[1]}` : `${tot - S[1]} ÷ 2`) : (st.step === 0 ? `${S[0]} + ${S[0]}` : `${tot} − ${2 * S[0]}`),
      draw(st) { let s = k6Bg(false) + k5Card(30, 62, 540, 252, '#C9B4F2', '#fff'); const J = k5J(st);
        s += k6tPoly(P, '#DDF1E4', '#2E8B57', 3); if (lv) { s += k6tSeg(P[0], H0, '#9B8BC9', 2, ' stroke-dasharray="5 4"') + k6tTx(P[0][0] + 6, P[0][1] + (H0[1] - P[0][1]) * .74 + 4, `สูง ${hh} ม.`, { s: 12, c: '#7B61C9', th: 1, a: 'start' }); s += k6tTk(P[0], P[1], 1) + k6tTk(P[2], P[0], 1); }
        [0, 1, 2].forEach(k => { s += k6tSL(P, k, kn.includes(k) || st.done || (lv === 1 && st.step > 1) ? `${S[k]} ม.` : '?', { G, c: kn.includes(k) ? '#245A9C' : '#E5487A', th: 1 }); });
        TAG.forEach((t, i) => { const x = 320 + (POS[i] % 2) * 124, y = 84 + Math.floor(POS[i] / 2) * 56, on = st.on.includes(t.id); if (!on) s += `<g data-t="${t.id}" class="ad1-tap">${qzTag(x + 54, y + 20, t.fake === 1 ? `สูง ${t.v} ม.` : t.fake ? `รอบรูป ${t.v} ม.` : `${t.v} ม.`, { s: 15, w: 108, th: 1, f: st.t === t.id ? '#FDEFF3' : '#fff', st: st.t === t.id ? '#E5487A' : '#9CC9F2', c: st.t === t.id ? '#E5487A' : '#245A9C' })}</g>`; });
        const X0 = 60, W = 480, y0 = 254; s += ad1T(X0 + W, y0 - 12, `ความยาวรอบรูป ${tot} ม.`, { s: 14, c: '#5B3FB8', th: 1, a: 'end' }) + `<rect x="${X0}" y="${y0}" width="${W}" height="36" rx="8" fill="#F3F8FD" stroke="#9CB4CC" stroke-width="2"/>`;
        let x = X0; st.on.forEach((id, n) => { const t = TAG.find(q => q.id === id), w = t.v / tot * W; s += `<g class="${J && n === st.on.length - 1 ? 'k5-growx' : ''}"><rect x="${k6tF(x)}" y="${y0}" width="${k6tF(w)}" height="36" fill="#A8D8F5" stroke="#3D7CC9" stroke-width="2"/>${ad1T(k6tF(x + w / 2), y0 + 24, t.v, { s: 15, c: '#245A9C' })}</g>`; x += w; });
        if (st.ready) { const rest = X0 + W - x, parts = lv === 1 ? 2 : 1; for (let q = 0; q < parts; q++) s += `<rect x="${k6tF(x + q * rest / parts)}" y="${y0}" width="${k6tF(rest / parts)}" height="36" fill="#FDE7CC" stroke="#F08A24" stroke-width="2"/>` + ad1T(k6tF(x + (q + .5) * rest / parts), y0 + 24, st.done ? S[unk[q]] : '?', { s: 15, c: '#C2410C' }); }
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 'tx') return { bad: 'ส่วนสูงไม่ใช่ด้านของรูปสามเหลี่ยม — ความยาวรอบรูปใช้เฉพาะด้านทั้งสาม' }; if (id === 'tp') return { bad: `${tot} ม. คือความยาวรอบรูปทั้งหมด (ทั้งแถบ) ไม่ใช่ด้านใดด้านหนึ่ง` };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === kn.length) st.ready = true; },
      key: st => TAG.find(t => !t.fake && !st.on.includes(t.id)).id, solve(st) { st.on = kn.map(k => 't' + k); st.ready = true; },
      steps: ST, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => `ถูกต้อง! ${S.join(' + ')} = ${tot} ม.` }; },

  /* 814 ธงราวเยติ */
  c6tFlag: (_i, _b, _m, r) => { const lv = r.lv || 0, n = rnd(3, 5), dn = rnd(1, 2); let b, h; do { b = pick([10, 12, 14, 16, 18, 20]); h = pick([8, 9, 10, 12, 15]); } while ((b * h) % 2);
    const one = b * h / 2, tot = n * one, X = tot + rnd(5, 30) * 10, FL = shuffle([...range(1, n).map(() => 0), ...range(1, dn).map(() => 1)]), C = ['#F7B7CC', '#FFD98A', '#A8D8F5', '#B9E6CF', '#D8C9F5', '#FFC9A8', '#C6E9F7'];
    const S = lv < 2 ? [k6tOI(one, [b * h, b + h, one + 10]), k6tOI(tot, [(n + dn) * one, n * b * h, tot + one])] : [k6tOI(one, [tot / (n + dn) === Math.round(tot / (n + dn)) ? tot / (n + dn) : one * 2, tot - n, one + 10]), k6tOI(h, [one / b === Math.round(one / b) ? one / b : h + 2, 2 * one, h * 2])];
    if (lv === 1) S.push(k6tOI(X - tot, [X - one, X + tot, X - tot + 10]));
    return { ready: false, init(st) { st.on = []; st.t = -1; },
      ask: st => st.done ? (lv === 2 ? `ธงสูง ${h} ซม.` : `ธงสามเหลี่ยม ${n} ผืน พื้นที่รวม ${fmt(tot)} ตร.ซม.`) : !st.ready ? 'แตะระบายสีธงรูปสามเหลี่ยมทุกผืน (นับไปด้วย)' : lv === 2 ? (st.step === 0 ? `ธงสามเหลี่ยม ${n} ผืนใช้ผ้ารวม ${fmt(tot)} ตร.ซม. — ธง 1 ผืนมีพื้นที่กี่ตารางเซนติเมตร` : `ธงฐาน ${b} ซม. มีพื้นที่ ${one} ตร.ซม. ธงสูงกี่เซนติเมตร`) : st.step === 0 ? 'ธง 1 ผืนมีพื้นที่กี่ตารางเซนติเมตร' : st.step === 1 ? 'ธงสามเหลี่ยมทั้งหมดมีพื้นที่รวมกี่ตารางเซนติเมตร' : `ผ้าผืนใหญ่ ${fmt(X)} ตร.ซม. ตัดธงแล้วเหลือผ้ากี่ตารางเซนติเมตร`,
      hint: st => !st.ready ? 'นับเฉพาะธงรูปสามเหลี่ยม ไม่นับธงสี่เหลี่ยม' : lv === 2 ? (st.step === 0 ? `${tot} ÷ ${n}` : `½ × ${b} × สูง = ${one} → สูง = ${one} × 2 ÷ ${b}`) : st.step === 0 ? `½ × ${b} × ${h}` : st.step === 1 ? `${one} × ${n}` : `${X} − ${tot}`,
      draw(st) { let s = k6Bg(false); const J = k5J(st), N = FL.length, gap = 520 / N;
        s += `<path d="M30 74 Q300 ${118} 570 74" stroke="#8A5A2B" stroke-width="3" fill="none"/>`;
        FL.forEach((sq, i) => { const cx = 40 + gap * (i + .5), t = (cx - 30) / 540, y = 74 + 2 * t * (1 - t) * 44 * 2 / 1, w = Math.min(64, gap - 10), on = st.on.includes(i), bad = st.t === i;
          const shape = sq ? `<rect x="${k6tF(cx - w / 2)}" y="${k6tF(y)}" width="${k6tF(w)}" height="${k6tF(w * .8)}" rx="3"` : `<path d="M${k6tF(cx - w / 2)} ${k6tF(y)} L${k6tF(cx + w / 2)} ${k6tF(y)} L${k6tF(cx)} ${k6tF(y + w * 1.05)}Z"`;
          s += `<g data-t="f${i}" class="ad1-tap"><g class="${on && J && st.on[st.on.length - 1] === i ? 'k5-pop' : ''}">${shape} fill="${on ? C[i % C.length] : bad ? '#FDEFF3' : '#fff'}" stroke="${bad ? '#E5487A' : '#7890AC'}" stroke-width="2.5"/></g></g>`; });
        s += k5Card(40, 186, 250, 128, '#C9B4F2', '#fff'); const T = [[165, 296], [70, 202], [260, 202]]; s += k6tPoly([[70, 202], [260, 202], [165, 296]], '#FFE7A8', '#C98612', 2.5) + k6tSeg([165, 202], [165, 296], '#7B61C9', 2, ' stroke-dasharray="5 4"') + k6tTx(165, 198, `ฐาน ${b} ซม.`, { s: 13, c: '#245A9C', th: 1 }) + k6tTx(172, 256, `สูง ${lv === 2 && !st.done ? '?' : h} ซม.`, { s: 13, c: '#7B61C9', th: 1, a: 'start' });
        s += k5Card(304, 186, 256, 128, '#C9B4F2', '#FBF8FF') + k5Line(432, 214, `ระบายแล้ว ${st.on.length} ผืน`, 15, '#5B3FB8') + (lv === 2 ? k5Line(432, 246, `ผ้ารวม ${fmt(tot)} ตร.ซม.`, 14, '#C2410C') : lv === 1 ? k5Line(432, 246, `ผ้าผืนใหญ่ ${fmt(X)} ตร.ซม.`, 14, '#C2410C') : '') + (st.step > 0 || st.done ? k5Line(432, 280, `1 ผืน = ${one} ตร.ซม.`, 14, '#1E9C70') : '');
        return s; },
      tap(id, st) { if (st.ready) return; const i = +id.slice(1); if (st.on.includes(i)) return; st.t = i; if (FL[i]) return { bad: 'ธงผืนนี้เป็นรูปสี่เหลี่ยม — นับเฉพาะธงรูปสามเหลี่ยม' };
        st.on.push(i); st.t = -1; k5Mk(st); sfx.pop && sfx.pop(3 + st.on.length); if (st.on.length === n) st.ready = true; },
      key: st => 'f' + FL.findIndex((sq, i) => !sq && !st.on.includes(i)), solve(st) { st.on = FL.map((sq, i) => sq ? -1 : i).filter(i => i >= 0); st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 2 ? `ถูกต้อง! ${fmt(tot)} ÷ ${n} = ${one} → สูง ${one} × 2 ÷ ${b} = ${h} ซม.` : `ถูกต้อง! ½ × ${b} × ${h} = ${one} ตร.ซม. × ${n} ผืน = ${fmt(tot)} ตร.ซม.` }; },

  /* 815 สวนสามเหลี่ยมมุมฉาก */
  c6tGarden: (_i, _b, _m, r) => { const lv = r.lv || 0, [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [9, 12, 15], [8, 15, 17], [12, 5, 13], [12, 9, 15], [4, 3, 5]]), fl = pick([1, -1]), rot = lv ? pick([0, 90, 180, -90]) : 0;
    const P = k6tFit(k6tRot([[0, 0], [fl * a, 0], [0, -b]], rot), 70, 96, 290, 184), G = k6tG(P), A = a * b / 2, per = a + b + c, q = pick([20, 25, 30, 40, 50]), LEN = [a, c, b];
    const S = lv === 0 ? [k6tOI(A, [a * b, a * c / 2 === Math.round(a * c / 2) ? a * c / 2 : A + a, per]), k6tOI(per, [a + b, A, per + c])] : lv === 1 ? [k6tOI(per, [a + b, A, per + c]), k6tOI(per * q, [A * q, (a + b) * q, per * q + q])] : [k6tOI(b, [A / a === Math.round(A / a) ? A / a : b + 2, A - a, 2 * A]), k6tOI(per, [a + c, A, per + b])];
    return { ready: false, init(st) { st.on = []; st.t = ''; },
      ask: st => st.done ? `พื้นที่ ${A} ตร.ม. · ยาวรอบรูป ${per} ม.` : !st.ready ? 'สวนรูปสามเหลี่ยมมุมฉาก — แตะ 2 ด้านที่ตั้งฉากกัน (ใช้เป็นฐานและส่วนสูงได้)' : lv === 0 ? (st.step === 0 ? 'สวนมีพื้นที่กี่ตารางเมตร' : 'ล้อมรั้วรอบสวน ต้องใช้รั้วยาวกี่เมตร') : lv === 1 ? (st.step === 0 ? 'ล้อมรั้วรอบสวน ต้องใช้รั้วยาวกี่เมตร' : `รั้วราคาเมตรละ ${q} บาท ต้องจ่ายกี่บาท`) : (st.step === 0 ? `สวนมีพื้นที่ ${A} ตร.ม. ด้าน ? ยาวกี่เมตร` : 'ล้อมรั้วรอบสวน ต้องใช้รั้วยาวกี่เมตร'),
      hint: st => !st.ready ? 'ด้านที่ตั้งฉากกันคือ 2 ด้านที่ประกอบมุมฉาก (สี่เหลี่ยมเล็กที่มุม)' : lv === 2 && st.step === 0 ? `½ × ${a} × ? = ${A} → ? = ${A} × 2 ÷ ${a}` : (lv === 0 && st.step === 0) ? `½ × ${a} × ${b}` : lv === 1 && st.step === 1 ? `${per} × ${q}` : `${a} + ${b} + ${c}`,
      draw(st) { let s = k6Bg(false) + k6Left(); const J = k5J(st), has = id => st.on.includes(id) || st.ready;
        s += k6tPoly(P, '#CDEFD9', '#2E8B57', 3) + k6tAng(P, 0, { c: '#C98612' });
        [[.22, .2], [.46, .16], [.16, .46], [.3, .32]].forEach(([u, v], t) => { const p = [P[0][0] + (P[1][0] - P[0][0]) * u + (P[2][0] - P[0][0]) * v, P[0][1] + (P[1][1] - P[0][1]) * u + (P[2][1] - P[0][1]) * v]; s += `<circle cx="${k6tF(p[0])}" cy="${k6tF(p[1])}" r="5" fill="${C6T_FLW[t]}"/>`; });
        [0, 1, 2].forEach(k => { if (has('s' + k) && k !== 1) s += k6tSeg(P[k], P[(k + 1) % 3], '#F08A24', 6, J && st.on.slice(-1)[0] === 's' + k ? ' class="k5-in"' : ''); else if (st.t === 's' + k) s += k6tSeg(P[k], P[(k + 1) % 3], '#E5487A', 5);
          s += k6tSL(P, k, lv === 2 && k === 2 && !(st.step > 0 || st.done) ? '? ม.' : LEN[k] + ' ม.', { G, th: 1, c: lv === 2 && k === 2 ? '#E5487A' : '#245A9C' }); if (!st.ready) s += k6tHit('s' + k, P[k], P[(k + 1) % 3], 24); });
        s += k6Panel(['ฐาน × สูง ÷ 2', has('s0') ? `ฐาน ${a} ม.` : 'ฐาน ?', has('s2') ? `สูง ${lv === 2 && !(st.step > 0 || st.done) ? '?' : b} ม.` : 'สูง ?', st.step > 0 || st.done ? (lv === 1 ? `รอบรูป ${per} ม.` : `พื้นที่ ${A} ตร.ม.`) : '', lv === 1 ? `รั้วเมตรละ ${q} บาท` : ''], { c: ['#5B3FB8', '#F08A24', '#F08A24', '#1E9C70', '#C2410C'], gap: 34 });
        return s; },
      tap(id, st) { if (st.ready || st.on.includes(id)) return; st.t = id; if (id === 's1') return { bad: 'ด้านนี้อยู่ตรงข้ามมุมฉาก (ยาวที่สุด) — ด้านที่ตั้งฉากกันคือ 2 ด้านที่ประกอบมุมฉาก' };
        st.on.push(id); st.t = ''; k5Mk(st); sfx.pop && sfx.pop(5 + st.on.length); if (st.on.length === 2) st.ready = true; },
      key: st => ['s0', 's2'].find(x => !st.on.includes(x)), solve(st) { st.on = ['s0', 's2']; st.ready = true; },
      steps: S, onStep(st) { k5Mk(st); }, dots: () => [], doneMsg: () => lv === 1 ? `ถูกต้อง! ${a} + ${b} + ${c} = ${per} ม. × ${q} = ${fmt(per * q)} บาท` : `ถูกต้อง! พื้นที่ ½ × ${a} × ${b} = ${A} ตร.ม. · รอบรูป ${per} ม.` }; }
});
const C6T_FLW = ['#E5487A', '#FFD84D', '#7B61C9', '#F08A24'];
k6Wrap(K6T_KINDS);

/* แนบเป็นแบบฝึกหัดเสริมท้ายด่าน: ชุดเดียว 4 รอบ ระดับ ง่าย → กลาง → กลาง → ยาก */
const k6tAttach = (rows, LL) => rows.forEach(([id, kind, title]) => { const L = LL.find(x => x.id === id); if (!L) return; AD1_GEN[kind] = i => [i, 0, [0, 1, 1, 2][i] == null ? 2 : [0, 1, 1, 2][i]]; L.extra = () => [Q.addPlay({ kinds: [kind], rounds: 4, title: 'เกมเชาวน์ ' + title })]; });
k6tAttach([[801, 'c6tAng', 'ลานธงสามแบบ'], [802, 'c6tSide', 'แตะด้านที่ยาวเท่ากัน'], [803, 'c6tBoth', 'กระดานมุมกับด้าน'], [804, 'c6tPart', 'ฐาน มุมยอด ด้านประกอบ'], [805, 'c6tHigh', 'ตามหาส่วนสูง'], [806, 'c6tSum', 'ฉีกมุมเรียงเส้นตรง'], [807, 'c6tSSS', 'สร้างด้วยวงเวียน'], [808, 'c6tSAS', 'สร้างด้วยโปรแทรกเตอร์'],
  [809, 'c6tASA', 'สร้างจากมุมสองมุม'], [810, 'c6tPer', 'พาเยติเดินรอบเขา'], [811, 'c6tRect', 'สี่เหลี่ยมครอบรูป'], [812, 'c6tForm', 'เลือกฐานและส่วนสูง'], [813, 'c6tMiss', 'แถบหาด้านที่หายไป'], [814, 'c6tFlag', 'ธงราวเยติ'], [815, 'c6tGarden', 'สวนสามเหลี่ยมมุมฉาก']], LESSONS_P6C6);
